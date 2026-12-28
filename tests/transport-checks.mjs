// The checks of the three transport tools: heat in a GPU chip (src/tools/chip.js), CO₂ into an ionic liquid (src/tools/absorb.js),
// melting a phase change material in the sun (src/tools/melt.js) and, with the same finite elements (src/tools/fem.js), the
// benchmarks T3 and T4 of NAFEMS. Each check compares the model with something outside it: an exact solution, a published target
// or my Python code of the same model (assets/code/gpu-chip-heat-fem.py, co2-ionic-liquid-fem.py and pcm-solar-melting.py,
// numbers in tests/data/chip-python.json, absorb-python.json and melt-python.json).
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {mesh, stiffness, nodal, side, exchange, solver, stepper} from "../src/tools/fem.js";
import {A100, COLS, ROWS, BLOCKS, pattern, plate, powerMap, load, steady, dieMean, series} from "../src/tools/chip.js";
import {PARTS, NOTEBOOK, STEPS, pattern as open, layer, surface, absorb, saturation, inflow, roots, sheet, uptake, uptakeFree} from "../src/tools/absorb.js";
import {times} from "../src/tools/fem.js";
import * as M from "../src/tools/melt.js";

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

// ---- CO₂ into an ionic liquid ----
export function absorbChecks() {
  const ref = json("./data/absorb-python.json"), rnd = random(43), L = layer(NOTEBOOK), dt = NOTEBOOK.time / STEPS, fo = t => L.D * t / L.side ** 2, w = L.m.nx + 1;
  const s = Array.from({length: L.m.ny + 1}, (_, j) => j / L.m.ny), pc = (x, n = 2) => (100 * x).toFixed(n);
  const march = (S, keepAt = []) => { const step = absorb(L, S, dt), kept = {}; let u = new Float64Array(L.m.n); for (let n = 1; n <= STEPS; n++) { u = step(u); if (keepAt.includes(n)) kept[n] = Float64Array.from(u); } return {u, kept}; };
  // 1. the whole surface open: the field depends on the depth alone and has the exact series
  const at = [60, 150, 300, 600], whole = march(surface(L, open("all")), [1, 10, ...at]);
  const apart = n => { const ex = sheet(L.biot, fo(n * dt), s); return whole.kept[n].reduce((e, x, k) => Math.max(e, Math.abs(x - ex[Math.floor(k / w)])), 0); };
  const errs = at.map(apart), early = [apart(1), apart(10)];     // the gas arrives all at once, so the first time steps are the least exact
  const meanEnd = saturation(L, whole.u), exactEnd = uptake(L.biot, fo(NOTEBOOK.time));
  // 2. surface and right wall open: the exact field is a product of two series
  const both = march(surface(L, open("all"), L.k / 4)).u, ey = sheet(L.biot, fo(NOTEBOOK.time), s), ex = sheet(L.biot / 4, fo(NOTEBOOK.time), s);
  const product = both.reduce((e, x, k) => Math.max(e, Math.abs(x - (1 - (1 - ey[Math.floor(k / w)]) * (1 - ex[k % w])))), 0);
  // 3. the roots and the series themselves
  let rootErr = 0; for (const b of [0.01, 0.1, 1, L.biot, 100, 1e4]) for (const r of roots(b, 400)) rootErr = Math.max(rootErr, Math.abs(r * Math.sin(r) - b * Math.cos(r)) / Math.hypot(r, b));
  let sum = 0; for (const r of roots(L.biot, 20000)) sum += 2 * Math.sin(r) ** 2 / (r * (r + Math.sin(r) * Math.cos(r)));
  let free = 0; for (const f of [0.001, 0.01, 0.05, 0.2, 0.5, 1, 2]) free = Math.max(free, Math.abs(uptake(1e9, f) - uptakeFree(f)));
  // 4. random liquids with random open parts: the balance of CO₂, the range of the saturation, no fall in time
  let balance = 0, range = 0, fall = 0, n = 0;
  for (; n < 60; n++) {
    const Lr = layer({D: 10 ** (-1.3 + 1.9 * rnd()), k: 10 ** (-1 + 4 * rnd()), side: 10 ** (-1 + 1.3 * rnd())}, 3), parts = Uint8Array.from({length: PARTS}, () => (rnd() < 0.5 ? 1 : 0));
    if (!parts.some(x => x)) parts[Math.floor(PARTS * rnd())] = 1;
    const S = surface(Lr, parts), d = Lr.time * 10 ** (-2 + 2.5 * rnd()) / 60, step = absorb(Lr, S, d);
    let u = new Float64Array(Lr.m.n), entered = 0, held = 0;
    for (let k = 0; k < 60; k++) { const next = step(u); entered += d * inflow(S, next); for (let i = 0; i < u.length; i++) { range = Math.max(range, -next[i], next[i] - 1); fall = Math.max(fall, u[i] - next[i]); } u = next; }
    for (let i = 0; i < u.length; i++) held += Lr.capacity[i] * u[i];
    balance = Math.max(balance, Math.abs(entered / held - 1));
  }
  // 5. the mirror image
  const Lm = layer(NOTEBOOK, 3), wm = Lm.m.nx + 1, run = parts => { const step = absorb(Lm, surface(Lm, parts), NOTEBOOK.time / 120); let u = new Float64Array(Lm.m.n); for (let k = 0; k < 120; k++) u = step(u); return u; };
  const a = run(open("left")), b = run(Uint8Array.from({length: PARTS}, (_, p) => (p >= PARTS / 2 ? 1 : 0))), mirror = a.reduce((e, x, k) => Math.max(e, Math.abs(x - b[Math.floor(k / wm) * wm + Lm.m.nx - k % wm])), 0);
  // 6. the Python code of the same model
  const first = march(surface(L, open("middle")), [STEPS / 2]);
  const py = Math.max(worst(ref.nodes.map(i => first.u[i]), ref.opening), worst(ref.nodes.map(i => first.kept[STEPS / 2][i]), ref.half), worst(ref.nodes.map(i => whole.u[i]), ref.all),
    worst(Array.from(roots(L.biot, 8)), ref.roots), ...ref.uptake.map(([f, x]) => Math.abs(uptake(L.biot, f) - x)), Math.abs(product - ref.product));
  return [
    {id: "sheet", what: `Saturation with the whole surface open, at all ${L.m.n.toLocaleString("en-US")} nodes, with the values of the opening case`, against: "the exact series of Crank for a layer with a resistance at its surface (section 4.3.6), with 400 terms, after 6, 15, 30 and 60 s",
      value: Math.max(...errs), limit: 0.005, result: `largest difference ${pc(Math.max(...errs))}% of the equilibrium, after 6 s; ${pc(errs[3])}% after 60 s. Earlier it is larger: ${pc(early[0], 1)}% after the first of the ${STEPS} time steps of the page and ${pc(early[1])}% after 1 s`, extra: {errors: errs, nodes: L.m.n, first: early[0], tenth: early[1]}},
    {id: "uptake", what: "Mean saturation of the same layer after 60 s", against: "the uptake by the same exact series", value: Math.abs(meanEnd - exactEnd), limit: 0.003,
      result: `${pc(meanEnd)}% against ${pc(exactEnd)}%`, extra: {fem: meanEnd, exact: exactEnd}},
    {id: "product", what: "Surface and right wall open at once, the wall with a quarter of the mass transfer coefficient", against: "the product of two exact series, one over the depth and one over the width, at all nodes after 60 s",
      value: product, limit: 0.005, result: `largest difference ${pc(product)}% of the equilibrium`},
    {id: "roots", what: "The first 400 roots of β tan β = Bi, for Biot numbers from 0.01 to 10,000", against: "the equation itself: how far each root is from fulfilling it, as an angle",
      value: rootErr, limit: 1e-12, result: `at most ${sci(rootErr)} rad; the coefficients of the uptake add up to 1 to within ${sci(Math.abs(sum - 1))}`, extra: {sum: sum - 1}},
    {id: "free", what: "The exact series for a Biot number of one billion", against: "the series of Crank for a sheet whose surface is at equilibrium from the start (equation 4.18), at seven times",
      value: free, limit: 1e-8, result: `largest difference ${sci(free)} of the equilibrium`},
    {id: "balance", what: "CO₂ in the liquid at the end", against: `the CO₂ that crossed the surface, added up over the time steps, in ${n} random liquids with random open parts`, value: balance, limit: 1e-9,
      result: `largest difference ${sci(balance)} of the amount`},
    {id: "bounds", what: "Every value of the saturation at every time step", against: "the range that the equation allows: not below the empty liquid, not above the equilibrium, and never falling; the same random liquids", value: Math.max(range, fall), limit: 1e-12,
      result: Math.max(range, fall) <= 0 ? "never outside this range, never falling" : `outside by at most ${sci(Math.max(range, fall))}`},
    {id: "mirror", what: "The left half of the surface open", against: "the mirror image of the field with the right half open", value: mirror, limit: 1e-12, result: `largest difference ${sci(mirror)} of the equilibrium`},
    {id: "python", what: "The version in the browser", against: `my Python code of the same model (${ref.program.replace("co2-ionic-liquid-fem.py with ", "")}, SciPy): the opening case after 30 and 60 s, the whole surface open, the roots and the uptake`, href: "assets/code/co2-ionic-liquid-fem.py",
      value: py, limit: 1e-9, result: `largest difference ${sci(py)} of the equilibrium`},
  ];
}

// ---- melting a phase change material in the sun ----
export function meltChecks() {
  const ref = json("./data/melt-python.json"), rnd = random(47), N = M.NOTEBOOK, V = {sun: 1000, loss: N.loss, side: N.side, tm: N.tm, lf: N.lf}, B = M.block(V), side = B.side;
  const pc = (x, n = 2) => (100 * x).toFixed(n), cp = N.cp, lf = 1000 * N.lf, face = N.tm + 20;
  // 1. a column whose upper side is held 20 K above the melting temperature, against Neumann's solution
  const column = (start, deep) => {
    const lam = M.neumann(cp * (face - N.tm) / lf, cp * (N.tm - start) / lf), time = (0.9 * side / (2 * lam)) ** 2 / B.alpha, C = M.block(V, {wide: 1, deep: deep * M.CELLS});
    const r = M.runAll(C, null, time, {fixed: face, start, frames: 90}), depth = deep * side, end = r.frames.at(-1);
    let f = 0; r.frames.forEach((fr, i) => { if (i >= 9) f = Math.max(f, Math.abs(fr.melted * depth - 2 * lam * Math.sqrt(B.alpha * fr.t))); });
    let t = 0; for (let j = 0; j <= C.nz; j++) t = Math.max(t, Math.abs(end.temp[j * C.w] - M.neumannAt((C.nz - j) * C.h, time, {face, tm: N.tm, start, alpha: B.alpha, lam})));
    return {lam, front: f, field: t, time};
  };
  const one = column(N.tm, 1), two = column(N.ta, 12);
  // 2. Neumann's solution itself: the heat that reaches the front through the melt, minus the heat that leaves into the solid,
  //    against the heat of melting that the moving front takes up. The slopes are taken from the temperatures by differences.
  let stefan = 0;
  for (const [near, far] of [[0.05, 0], [cp * 20 / lf, 0], [cp * 20 / lf, cp * 20 / lf], [1, 0.5], [3, 2]]) {
    const lam = M.neumann(near, far), alpha = 1e-7, t = 1000, s = 2 * lam * Math.sqrt(alpha * t), o = {face: 1 + near, tm: 1, start: 1 - far, alpha, lam}, d = 1e-5 * s;
    const slope = (a, b) => (M.neumannAt(b, t, o) - M.neumannAt(a, t, o)) / (b - a), into = -slope(s - 2 * d, s - d) * 2.5 + slope(s - 3 * d, s - 2 * d) * 1.5, out = -slope(s + d, s + 2 * d) * 2.5 + slope(s + 2 * d, s + 3 * d) * 1.5;   // slopes at the front itself, from the two differences next to it
    stefan = Math.max(stefan, Math.abs(alpha * (into - out) / (lam * Math.sqrt(alpha / t)) - 1));     // with c = 1 and L = 1: α (slopes) = speed of the front
  }
  // 3. the whole side lit and the melting temperature out of reach: the exact series of the conduction
  const hot = M.block({...V, tm: 400}), cold = M.runAll(hot, M.pattern("all"), 3600), s = Array.from({length: hot.nz + 1}, (_, j) => j / hot.nz);
  let series = 0;
  for (const i of [1, 2, 5, 10, 30, 60, 120]) { const ex = sheet(hot.biot, hot.alpha * cold.frames[i].t / side ** 2, s); cold.frames[i].temp.forEach((x, k) => { series = Math.max(series, Math.abs(x - hot.ta - (hot.top - hot.ta) * ex[Math.floor(k / hot.w)]) / (hot.top - hot.ta)); }); }
  const whole = M.runAll(M.block(V, {wide: 1}), null, 5 * 3600), begin = M.meltStart(B);
  // 4. random blocks with random lit parts: the balance of the heat, the range of the temperature, no fall in time
  let balance = 0, range = 0, fall = 0, n = 0;
  for (; n < 30; n++) {
    const v = {sun: 100 + 1900 * rnd(), loss: 2 + 48 * rnd(), side: 5 + 35 * rnd(), tm: 305 + 40 * rnd(), lf: 100 + 160 * rnd()}, Br = M.block(v, {cells: 12}), parts = Uint8Array.from({length: M.PARTS}, () => (rnd() < 0.5 ? 1 : 0));
    if (!parts.some(x => x)) parts[Math.floor(M.PARTS * rnd())] = 1;
    const r = M.runAll(Br, parts, Br.time * 10 ** (-1 + 1.7 * rnd()), {frames: 24}), end = r.frames.at(-1);
    balance = Math.max(balance, Math.abs((end.taken - end.lost - end.stored) / end.taken));
    r.frames.forEach((f, i) => { range = Math.max(range, f.hi - Br.top, Br.ta - f.lo); if (i) f.temp.forEach((x, k) => { fall = Math.max(fall, r.frames[i - 1].temp[k] - x); }); });
  }
  // 5. the mirror image
  const lit = M.runAll(B, M.pattern("left"), 3600).frames.at(-1).temp, other = M.runAll(B, Uint8Array.from({length: M.PARTS}, (_, p) => (p >= M.PARTS / 2 ? 1 : 0)), 3600).frames.at(-1).temp;
  const mirror = lit.reduce((e, x, k) => Math.max(e, Math.abs(x - other[Math.floor(k / B.w) * B.w + B.nx - k % B.w])), 0);
  // 6. one time step of the page against the matrices of fem.js: a random solid block, half of its upper side lit
  const m = mesh(side, side, B.nx, B.nz), K = stiffness(m, B.k), d = new Float64Array(m.n), f = new Float64Array(m.n), parts = M.pattern("left");
  exchange(m, "top", B.loss, B.ta, d, f);
  for (let c = 0; c < B.nx; c++) if (parts[Math.floor(c * M.PARTS / B.nx)]) for (const k of [B.nz * B.w + c, B.nz * B.w + c + 1]) f[k] += B.sun * B.h / 2;
  const one1 = M.melting(B, parts, 100), T = Float64Array.from({length: m.n}, () => B.ta + (B.tm - B.ta) * rnd()), before = Float64Array.from(T, t => B.rc * (t - B.tm));
  one1.H.set(before); one1.advance(1);
  const KT = times(m, K, d, T); let kernel = 0, scale = 0;
  for (let k = 0; k < m.n; k++) { const i = k % B.w, j = Math.floor(k / B.w), vol = B.h * B.h * (i % B.nx ? 1 : 0.5) * (j % B.nz ? 1 : 0.5), flow = (one1.H[k] - before[k]) * vol / one1.dt, want = f[k] - KT[k]; kernel = Math.max(kernel, Math.abs(flow - want)); scale = Math.max(scale, Math.abs(want)); }
  // 7. the Python code of the same model
  const open5 = M.runAll(B, M.pattern("wide"), 5 * 3600), end = open5.frames.at(-1), at = a => ref.nodes.map(i => a[i]);
  const py = Math.max(worst(at(end.temp), ref.opening), worst(at(open5.frames[M.FRAMES / 2].temp), ref.half), worst(at(Float64Array.from(end.share, x => Math.max(0, Math.min(1, x)))), ref.share),
    worst(ref.melted.map((_, i) => open5.frames[12 * i].melted), ref.melted), Math.abs(end.stored / ref.stored - 1), Math.abs(end.lost / ref.lost - 1), Math.abs(open5.first - ref.first), Math.abs(whole.frames.at(-1).melted - ref.whole.melted),
    Math.abs(whole.first - ref.whole.first), Math.abs(whole.all - ref.whole.all), Math.abs(begin - ref.start), Math.abs(one.lam - ref.lam[0]), Math.abs(two.lam - ref.lam[1]), Math.abs(one.front - ref.front[0]), Math.abs(two.front - ref.front[1]),
    Math.abs(two.field - ref.field), ...ref.erf.map(([x, a, b]) => Math.max(Math.abs(M.erf(x) - a), Math.abs(M.erfc(x) / b - 1))));
  return [
    {id: "front", what: `Melting front in a column of ${M.CELLS} cells whose upper side is held 20 K above the melting temperature, the solid at the melting temperature at the start`, against: "the exact solution of Neumann (source 2), while the front crosses nine tenths of the 20 mm",
      value: one.front / side, limit: 0.003, result: `largest distance ${(1000 * one.front).toFixed(3)} mm, ${pc(one.front / side)}% of the side; coefficient of the front λ = ${one.lam.toFixed(4)}`, extra: {lam: one.lam, mm: 1000 * one.front}},
    {id: "front2", what: "The same with the solid 20 K below the melting temperature at the start, in a column twelve sides deep", against: "the exact solution of Neumann for two phases, front and temperatures",
      value: two.front / side, limit: 0.003, result: `largest distance of the front ${(1000 * two.front).toFixed(3)} mm, ${pc(two.front / side)}% of the side; largest difference of the temperatures at the end ${two.field.toFixed(2)} K of the 40 K between the face and the start; λ = ${two.lam.toFixed(4)}`, extra: {lam: two.lam, mm: 1000 * two.front, field: two.field}},
    {id: "neumann", what: "The exact solution as this page writes it, for five pairs of Stefan numbers", against: "the balance at its front: the heat that arrives through the melt minus the heat that leaves into the solid must be the heat of melting that the moving front takes up",
      value: stefan, limit: 1e-6, result: `largest difference ${sci(stefan)} of that heat`},
    {id: "sheet", what: `Warming with the whole side lit and the melting temperature out of reach, at all ${B.n.toLocaleString("en-US")} nodes`, against: "the exact series of Crank for a layer with a resistance at its surface (source 4, section 4.3.6), with 400 terms, at seven times in the first hour",
      value: series, limit: 0.002, result: `largest difference ${pc(series, 3)}% of the final rise of ${(B.top - B.ta).toFixed(0)} K`},
    {id: "start", what: "Time at which the melting begins with the whole side lit", against: "the time at which the surface of the same exact series reaches the melting temperature",
      value: Math.abs(whole.first - begin), limit: 2, result: `${whole.first.toFixed(1)} s against ${begin.toFixed(1)} s; the time steps are ${whole.dt.toFixed(2)} s`, extra: {run: whole.first, exact: begin, all: whole.all}},
    {id: "balance", what: "Heat stored in the block at the end", against: `the sunlight taken up minus the heat given back, added up over the time steps, in ${n} random blocks with random lit parts`, value: balance, limit: 1e-10,
      result: `largest difference ${sci(balance)} of the sunlight taken up`},
    {id: "bounds", what: "Every temperature in every kept field", against: "the range that the equations allow: not below the surroundings, not above the temperature at which a lit surface gives back all it takes up, and never falling; the same random blocks", value: Math.max(0, range, fall), limit: 1e-9,
      result: Math.max(range, fall) <= 0 ? "never outside this range, never falling" : `outside by at most ${sci(Math.max(range, fall))} K`},
    {id: "mirror", what: "The left half of the upper side lit", against: "the mirror image of the field with the right half lit, after one hour", value: mirror, limit: 1e-9, result: mirror === 0 ? "no difference" : `largest difference ${sci(mirror)} K`},
    {id: "kernel", what: "The heat that a time step of this page moves to every node", against: "the matrices of the finite elements that the pages on the chip and on CO₂ use and that were run on the NAFEMS benchmarks T3 and T4, for a random field of temperatures", value: kernel / scale, limit: 1e-10,
      result: `largest difference ${sci(kernel / scale)} of the largest flow`},
    {id: "python", what: "The version in the browser", against: `my Python code of the same model (${ref.program.replace("pcm-solar-melting.py with ", "")}, SciPy): the opening case after 2.5 and 5 h, the whole side lit, the start of the melting and the two columns`, href: "assets/code/pcm-solar-melting.py",
      value: py, limit: 1e-7, result: `largest difference ${sci(py)}: temperatures in K, times in s, the other numbers as shares`, extra: {steps: open5.steps, dt: open5.dt, melted: end.melted, first: open5.first, nodes: B.n}},
  ];
}
