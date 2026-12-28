// Run with: npm test
// The finite elements of the two transport tools (src/tools/fem.js) and the model of the page "Heat in a GPU chip" (src/tools/chip.js):
// what the page promises beyond the numbers of its "Checks" table, which tests/tools.test.mjs holds to their limits.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {mesh, stiffness, nodal, side, exchange, solver, stepper, times, mean} from "../src/tools/fem.js";
import {A100, COLS, ROWS, BLOCKS, PATTERNS, pattern, toText, fromText, plate, powerMap, load, steady, warming, blockMeans, dieMean, series} from "../src/tools/chip.js";
import {nafemsT3, exactT3} from "./transport-checks.mjs";

function random(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = random(7), share = A100.share / 100, P = plate(A100, [3, 4]);
const some = () => Uint8Array.from({length: BLOCKS}, () => (rnd() < 0.5 ? 1 : 0));
const close = (a, b, tol, what) => a.forEach((x, i) => assert.ok(Math.abs(x - b[i]) <= tol, `${what}: ${x} against ${b[i]} at ${i}`));

test("finite elements: the stiffness matrix has no effect on a constant field, and a linear field has the flux of its slope", () => {
  const m = mesh(2, 1, 8, 6), K = stiffness(m, 3), zero = new Float64Array(m.n);
  for (const x of times(m, K, zero, new Float64Array(m.n).fill(5))) assert.ok(Math.abs(x) < 1e-12);
  // u = x between a held left side at 0 and a held right side at 2: the solution is the straight line
  const held = new Float64Array(m.n); for (const k of side(m, "right")) held[k] = 2;
  const u = solver(m, K, zero, [...side(m, "left"), ...side(m, "right")])(zero, held);
  u.forEach((x, k) => assert.ok(Math.abs(x - (k % (m.nx + 1)) * m.hx) < 1e-12));
});
test("finite elements: what is placed at the nodes adds up to the integral over the rectangle, and an exchanging side to its length", () => {
  const m = mesh(0.3, 0.2, 6, 4), q = Float64Array.from({length: 24}, (_, i) => i + 1);
  assert.ok(Math.abs(nodal(m, q).reduce((t, x) => t + x, 0) - q.reduce((t, x) => t + x, 0) * m.hx * m.hy) < 1e-14);
  assert.ok(Math.abs(nodal(m, 7).reduce((t, x) => t + x, 0) - 7 * 0.06) < 1e-14);
  for (const [name, length] of [["bottom", 0.3], ["top", 0.3], ["left", 0.2], ["right", 0.2]]) { const d = new Float64Array(m.n), f = new Float64Array(m.n); exchange(m, name, 4, 10, d, f);
    assert.ok(Math.abs(d.reduce((t, x) => t + x, 0) - 4 * length) < 1e-14); assert.ok(Math.abs(f.reduce((t, x) => t + x, 0) - 40 * length) < 1e-13); }
  const d = new Float64Array(m.n), f = new Float64Array(m.n); exchange(m, "top", 1, 1, d, f, 1 / 3, 2 / 3);
  assert.ok(Math.abs(d.reduce((t, x) => t + x, 0) - 0.1) < 1e-14, "a part of a side");
  assert.ok(Math.abs(mean(m, Float64Array.from({length: m.n}, (_, k) => (k % 7) * m.hx)) - 0.15) < 1e-14, "the mean of u = x");
});
test("finite elements: Crank–Nicolson is of second order in time and backward Euler of first order (NAFEMS T3 against separation of variables)", () => {
  const exact = exactT3(), err = (dt, theta) => Math.abs(nafemsT3(160, dt, theta) - exact);
  assert.ok(Math.abs(exact - 36.6) < 0.005, "the series gives the target of the benchmark");
  const be = [err(1, 1), err(0.5, 1)], cn = [nafemsT3(160, 2, 0.5) - nafemsT3(160, 1, 0.5), nafemsT3(160, 1, 0.5) - nafemsT3(160, 0.5, 0.5)];
  assert.ok(Math.abs(Math.log2(be[0] / be[1]) - 1) < 0.15, `backward Euler: ${be}`);
  assert.ok(Math.abs(Math.log2(cn[0] / cn[1]) - 2) < 0.2, `Crank–Nicolson: ${cn}`);
});
test("chip: a pattern of multiprocessors survives the address of the page, and other texts are refused", () => {
  for (const k of Object.keys(PATTERNS)) { assert.equal(toText(pattern(k)), k); assert.deepEqual(fromText(k), pattern(k)); }
  assert.deepEqual([pattern("half"), pattern("all"), pattern("checker"), pattern("centre"), pattern("none")].map(w => w.reduce((t, x) => t + x, 0)), [54, 108, 54, 12, 0]);
  for (let i = 0; i < 200; i++) { const w = some(), s = toText(w); assert.match(s, /^[0-9a-f]{27}$/); assert.deepEqual(fromText(s), w); }
  for (const bad of ["", "ALL", "toString", "constructor", "f".repeat(26), "f".repeat(28), "g".repeat(27), null, undefined]) assert.equal(fromText(bad), null);
});
test("chip: the power map adds up to the power released, and all 108 working give the power at full load", () => {
  for (let i = 0; i < 100; i++) { const w = some(), power = 50 + 450 * rnd(), s = rnd(), pm = powerMap(P, power, s, w);
    assert.ok(Math.abs(pm.block.reduce((t, x) => t + x, 0) * P.area / BLOCKS - pm.now) < 1e-10 * power);
    assert.ok(Math.abs(load(P, pm.block).reduce((t, x) => t + x, 0) - pm.now) < 1e-10 * power);
    assert.ok(Math.abs(pm.now - ((1 - s) * power + s * power * pm.on / BLOCKS)) < 1e-12 * power); }
  assert.equal(powerMap(P, 400, 0.7, pattern("all")).now, 400);
  assert.ok(Math.abs(powerMap(P, 400, 0.7, pattern("none")).now - 120) < 1e-12);
});
test("chip: a mirrored pattern gives the mirrored field, and two patterns add up", () => {
  const w = some(), flipX = Uint8Array.from(w, (_, b) => w[Math.floor(b / COLS) * COLS + COLS - 1 - b % COLS]), flipY = Uint8Array.from(w, (_, b) => w[(ROWS - 1 - Math.floor(b / COLS)) * COLS + b % COLS]);
  const f = x => steady(P, powerMap(P, 400, share, x).block), u = f(w), {nx, ny} = P.m, at = (i, j) => j * (nx + 1) + i;
  const ux = f(flipX), uy = f(flipY);
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { assert.ok(Math.abs(ux[at(nx - i, j)] - u[at(i, j)]) < 1e-9); assert.ok(Math.abs(uy[at(i, ny - j)] - u[at(i, j)]) < 1e-9); }
  // the equation is linear: field(a or b) + field(none) = field(a) + field(b) for two patterns without a common block
  const a = some(), b = Uint8Array.from(a, x => (x ? 0 : rnd() < 0.5 ? 1 : 0)), both = Uint8Array.from(a, (x, i) => x | b[i]), ua = f(a), ub = f(b), u0 = f(pattern("none")), uab = f(both);
  close(Array.from(uab, (x, i) => x + u0[i]), Array.from(ua, (x, i) => x + ub[i]), 1e-9, "superposition");
});
test("chip: the warming ends at the steady state, never passes it and never falls below the coolant", () => {
  const pm = powerMap(P, 400, share, pattern("centre")), end = steady(P, pm.block), step = warming(P, pm.block, P.time / 20);
  let u = new Float64Array(P.m.n), before = u;
  for (let s = 0; s < 600; s++) { u = step(u); for (let i = 0; i < u.length; i++) { assert.ok(u[i] >= before[i] - 1e-12, "every point only warms"); assert.ok(u[i] <= end[i] + 1e-9, "no point passes its steady value"); } before = u; }
  close(u, end, 1e-6, "after 30 time constants");
  assert.ok(Math.abs(dieMean(P, end) - pm.now * A100.resistance) < 1e-10);
});
test("chip: the block means and the exact series belong to the same field", () => {
  const p = plate(A100), pm = powerMap(p, 400, share, pattern("checker")), u = steady(p, pm.block), m = blockMeans(p, u);
  assert.ok(Math.abs(m.reduce((t, x) => t + x, 0) / BLOCKS - dieMean(p, u)) < 1e-10, "the mean of the block means is the mean of the die");
  const xs = [p.a / 4, p.a / 2], ys = [p.a / 3], s240 = series(p, pm.block, xs, ys, 240), s960 = series(p, pm.block, xs, ys, 960);
  close(s240, s960, 1e-3, "240 terms, as on the page, against 960");
  assert.ok(Math.abs(series(p, pm.block, xs, ys, 240, 1e9)[0] - s240[0]) < 1e-12 && series(p, pm.block, xs, ys, 240, 0)[0] === 0, "the series in time starts at the coolant and ends at the steady state");
});
test("chip: the code to download is the code that wrote the reference numbers, and it names its sources", () => {
  const code = fs.readFileSync(new URL("../assets/code/gpu-chip-heat-fem.py", import.meta.url), "utf8");
  for (const s of ["DIE_AREA = 826e-6", "POWER = 400.0", "K_SI = 130.0", "RHO_SI = 2329.0", "C_SI = 700.0", "THICKNESS = 0.5e-3", "RESISTANCE = 0.10", "def reference()", "NAFEMS"]) assert.ok(code.includes(s), s);
  assert.deepEqual([A100.area, A100.power, A100.k, A100.rho, A100.c, A100.thickness, A100.resistance, A100.share, A100.coolant], [826, 400, 130, 2329, 700, 0.5, 0.1, 70, 25]);
});
