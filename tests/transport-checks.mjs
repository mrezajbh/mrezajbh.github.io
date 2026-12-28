// The checks of the two transport tools: heat in a GPU chip (src/tools/chip.js) and, with the same finite elements (src/tools/fem.js),
// the benchmarks T3 and T4 of NAFEMS. Each check compares the model with something outside it: an exact solution, a published
// target or my Python code of the same model (assets/code/gpu-chip-heat-fem.py, numbers in tests/data/chip-python.json).
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {mesh, stiffness, nodal, side, exchange, solver, stepper} from "../src/tools/fem.js";
import {A100, COLS, ROWS, BLOCKS, pattern, plate, powerMap, load, steady, dieMean, series} from "../src/tools/chip.js";

const json = f => JSON.parse(fs.readFileSync(fileURLToPath(new URL(f, import.meta.url)), "utf8"));
const sci = v => { if (v === 0) return "0"; const e = Math.floor(Math.log10(v)), m = (v / 10 ** e).toFixed(1); return e > -4 ? String(+v.toPrecision(2)) : `${m} · 10^${e}`; };
function random(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const worst = (a, b) => a.reduce((t, x, i) => Math.max(t, Math.abs(x - b[i])), 0);
const nodes = p => [Array.from({length: p.m.nx + 1}, (_, i) => i * p.m.hx), Array.from({length: p.m.ny + 1}, (_, j) => j * p.m.hy)];

// NAFEMS T4: a plate of 0.6 m × 1.0 m with k = 52 W/(m K); 100 °C at the lower edge, insulated on the left, exchange with
// 750 W/(m² K) to 0 °C on the right and at the top. The temperature at the point (0.6 m, 0.2 m).
export function nafemsT4(nx, ny) {
  const m = mesh(0.6, 1.0, nx, ny), d = new Float64Array(m.n), f = new Float64Array(m.n);
  exchange(m, "right", 750, 0, d, f); exchange(m, "top", 750, 0, d, f);
  return solver(m, stiffness(m, 52), d, side(m, "bottom"))(f, new Float64Array(m.n).fill(100))[(ny / 5) * (nx + 1) + nx];
}
// NAFEMS T3: a bar of 0.1 m with k = 35.0 W/(m K), c = 440.5 J/(kg K) and ρ = 7200 kg/m³, at 0 °C at the start; one end stays
// at 0 °C, the other follows 100 sin(πt/40) °C. The temperature at 0.08 m after 32 s.
export function nafemsT3(nx, dt, theta = 1) {
  const m = mesh(0.1, 0.01, nx, 2), zero = new Float64Array(m.n), end = side(m, "right");
  const step = stepper(m, stiffness(m, 35), zero, nodal(m, 7200 * 440.5), dt, theta, [...side(m, "left"), ...end]);
  let u = zero;
  for (let s = 1; s <= Math.round(32 / dt); s++) { const held = new Float64Array(m.n); for (const k of end) held[k] = 100 * Math.sin(Math.PI * s * dt / 40); u = step(u, zero, held); }
  return u[(nx + 1) + nx * 8 / 10];
}
// the same bar by separation of variables
export function exactT3(x = 0.08, t = 32, terms = 2000) {
  const L = 0.1, alpha = 35 / (7200 * 440.5), w = Math.PI / 40; let sum = 100 * x / L * Math.sin(w * t);
  for (let n = 1; n <= terms; n++) { const lam = alpha * (n * Math.PI / L) ** 2, c = 2 * (n % 2 ? 1 : -1) / (n * Math.PI);
    sum += -100 * w * c * (lam * Math.cos(w * t) + w * Math.sin(w * t) - lam * Math.exp(-lam * t)) / (lam * lam + w * w) * Math.sin(n * Math.PI * x / L); }
  return sum;
}
const T4 = "https://doc.comsol.com/6.4/doc/com.comsol.help.models.mph.heat_convection_2d/heat_convection_2d.html", T3 = "https://docs.software.vt.edu/abaqusv2025/English/SIMACAEBMKRefMap/simabmk-c-t3.htm";

export function chipChecks() {
  const ref = json("./data/chip-python.json"), rnd = random(41), share = A100.share / 100;
  // 1. uniform power: every node at q / h
  const P = plate(A100), all = powerMap(P, A100.power, share, pattern("all")), uAll = steady(P, all.block), flat = A100.power * A100.resistance;
  const uniform = uAll.reduce((t, x) => Math.max(t, Math.abs(x - flat)), 0);
  // 2. the opening case against the exact series, on three meshes
  const cases = [[3, 4], [6, 8], [12, 16]].map(cells => { const p = plate(A100, cells), pm = powerMap(p, A100.power, share, pattern("half")), u = steady(p, pm.block), [xs, ys] = nodes(p), ex = series(p, pm.block, xs, ys, 960);
    return {p, pm, u, err: worst(u, ex), rise: Math.max(...ex)}; });
  const open = cases[1], order = Math.log2(cases[1].err / cases[2].err);
  // 3. a hard case: a small hot group on a thin die under a strong cooler
  const hardIn = {...A100, thickness: 0.1, resistance: 0.02}, Ph = plate(hardIn), hm = powerMap(Ph, A100.power, share, pattern("centre")), uh = steady(Ph, hm.block), [hx, hy] = nodes(Ph), exh = series(Ph, hm.block, hx, hy, 1920);
  const hard = worst(uh, exh);
  // 4. the warming of the opening case: backward Euler with the time step of the page against the exact series in time
  const dt = P.time / 100, f = load(P, open.pm.block), step = stepper(P.m, P.K, P.sink, P.capacity, dt), [xs, ys] = nodes(P); let u = new Float64Array(P.m.n), warm = 0, atTau = null; const times = [];
  for (let s = 1; s <= 400; s++) { u = step(u, f); if ([50, 100, 200, 400].includes(s)) { const e = worst(u, series(P, open.pm.block, xs, ys, 240, s * dt)); warm = Math.max(warm, e); times.push(e); if (s === 100) atTau = Float64Array.from(u); } }
  // 5. random dies: energy balance, and no temperature outside the range that the equation allows
  let balance = 0, bounds = 0, n = 0;
  for (; n < 300; n++) {
    const v = {...A100, thickness: 0.1 + 0.7 * rnd(), k: 80 + 80 * rnd(), resistance: 10 ** (-2 + 2 * rnd())}, p = plate(v, [3, 4]), working = Uint8Array.from({length: BLOCKS}, () => (rnd() < 0.5 ? 1 : 0));
    const pm = powerMap(p, 50 + 450 * rnd(), rnd(), working), x = steady(p, pm.block), top = Math.max(...pm.block) / p.h, low = Math.min(...pm.block) / p.h;
    balance = Math.max(balance, Math.abs(dieMean(p, x) / (pm.now * v.resistance) - 1));
    for (const t of x) bounds = Math.max(bounds, (t - top) / top, (low - t) / top);
  }
  // 6. the Python code of the same model
  const py = Math.max(worst(ref.nodes.map(i => open.u[i]), ref.opening), worst(ref.nodes.map(i => atTau[i]), ref.warm), worst(ref.nodes.map(i => uh[i]), ref.hard),
    ...ref.t4.map(([nx, ny, T]) => Math.abs(nafemsT4(nx, ny) - T)), ...ref.t3.map(([nx, d, th, T]) => Math.abs(nafemsT3(nx, d, th) - T)));
  const t4 = [[30, 50], [60, 100]].map(([nx, ny]) => nafemsT4(nx, ny)), t3 = nafemsT3(40, 0.0625), t3x = exactT3();
  return [
    {id: "series", what: "Temperature field of the opening case, at all 5,329 nodes", against: "the exact solution for a plate with insulated edges, a double cosine series with 960 terms in each direction",
      value: open.err, limit: 0.05, result: `largest difference ${open.err.toFixed(3)} K of a rise of ${open.rise.toFixed(1)} K; ${cases[2].err.toFixed(3)} K with twice as many cells in each direction`, extra: {errors: cases.map(c => c.err), order, nodes: P.m.n}},
    {id: "hard", what: "A small hot group on a thin die: 12 multiprocessors in the middle, die of 0.1 mm, cooler of 0.02 K per W", against: "the same exact series, with 1,920 terms in each direction",
      value: hard, limit: 0.3, result: `largest difference ${hard.toFixed(2)} K of a rise of ${Math.max(...exh).toFixed(1)} K; the spreading length there is ${(1000 * Ph.length).toFixed(2)} mm, little more than a cell of ${(1000 * Ph.m.hx).toFixed(2)} mm`, extra: {length: Ph.length}},
    {id: "uniform", what: "All 108 multiprocessors working: the power is even over the die", against: "the temperature that the equation then gives everywhere, the coolant plus power times resistance", value: uniform, limit: 1e-9, result: `largest difference ${sci(uniform)} K`},
    {id: "warming", what: "Warming of the opening case after the power is switched on, with the time step of the page", against: "the exact series in time, after 0.5, 1, 2 and 4 time constants",
      value: warm, limit: 0.2, result: `largest difference ${warm.toFixed(3)} K; the time steps are backward Euler, one hundredth of the time constant each`, extra: {times}},
    {id: "balance", what: "Mean temperature of the die", against: `the coolant plus the power released times the resistance, in ${n} random dies with random multiprocessors working`, value: balance, limit: 1e-10, result: `largest difference ${sci(balance)} of the rise: all the heat released reaches the coolant`},
    {id: "bounds", what: "Hottest and coolest point", against: "the range that the power map allows: from a die that releases everywhere what its weakest block releases to a die that releases everywhere what its strongest block releases; the same random dies", value: Math.max(0, bounds), limit: 1e-9,
      result: bounds <= 1e-12 ? "never outside this range" : `outside by ${sci(bounds)} of the range`},
    {id: "t4", what: "The finite elements of this page on NAFEMS benchmark T4: steady conduction in a plate with exchange at two edges", against: "the target of the benchmark, 18.25 °C at the point (0.6 m, 0.2 m)", href: T4,
      value: Math.abs(t4[0] - 18.25), limit: 0.05, result: `${t4[0].toFixed(2)} °C with 30 × 50 cells, ${t4[1].toFixed(2)} °C with 60 × 100 cells`, extra: {t4}},
    {id: "t3", what: "The time steps of this page on NAFEMS benchmark T3: a bar whose end follows a sine in time", against: "the target of the benchmark, 36.60 °C at 0.08 m after 32 s", href: T3,
      value: Math.abs(t3 - 36.6), limit: 0.1, result: `${t3.toFixed(2)} °C with 40 cells and steps of 1/16 s; separation of variables gives ${t3x.toFixed(2)} °C`, extra: {t3, exact: t3x}},
    {id: "python", what: "The version in the browser", against: `my Python code of the same model (${ref.program.replace("gpu-chip-heat-fem.py with ", "")}, SciPy): the opening case, its warming, the hard case and both benchmarks`, href: "assets/code/gpu-chip-heat-fem.py",
      value: py, limit: 1e-8, result: `largest difference ${sci(py)} K`},
  ];
}
