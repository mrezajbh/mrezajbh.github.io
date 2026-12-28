// Run with: npm test
// The finite elements of the transport tools (src/tools/fem.js) and the models of the pages "Heat in a GPU chip" (src/tools/chip.js),
// "CO₂ into an ionic liquid" (src/tools/absorb.js) and "Melting a phase change material in the sun" (src/tools/melt.js): what the
// pages promise beyond the numbers of their "Checks" tables, which tests/tools.test.mjs holds to their limits.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {mesh, stiffness, nodal, side, exchange, solver, stepper, times, mean} from "../src/tools/fem.js";
import {A100, COLS, ROWS, BLOCKS, PATTERNS, pattern, toText, fromText, plate, powerMap, load, steady, warming, blockMeans, dieMean, series} from "../src/tools/chip.js";
import {nafemsT3, exactT3} from "./transport-checks.mjs";
import * as ab from "../src/tools/absorb.js";
import * as me from "../src/tools/melt.js";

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

// ---- CO₂ into an ionic liquid ----
const liquid = ab.layer(ab.NOTEBOOK, 2), fourier = t => liquid.D * t / liquid.side ** 2;
const parts = () => Uint8Array.from({length: ab.PARTS}, () => (rnd() < 0.5 ? 1 : 0));
const gasIn = (L, open, time, steps) => { const step = ab.absorb(L, ab.surface(L, open), time / steps); let u = new Float64Array(L.m.n); for (let k = 0; k < steps; k++) u = step(u); return u; };

test("CO₂ into a liquid: every pattern of the surface and every own choice survives the address of the page", () => {
  for (const k of Object.keys(ab.PATTERNS)) { assert.equal(ab.toText(ab.pattern(k)), k); assert.deepEqual(ab.fromText(k), ab.pattern(k)); }
  for (let i = 0; i < 200; i++) { const open = parts(); assert.deepEqual(ab.fromText(ab.toText(open)), open); }
  for (const bad of ["", "zzz", "12", "1234", "FFF", undefined]) assert.equal(ab.fromText(bad), null);
});

test("CO₂ into a liquid: the n-th root of β tan β = Bi lies between (n − 1) π and (n − 1/2) π, and every root rises with the Biot number", () => {
  let before = null;
  for (const bi of [0.001, 0.03, 1, 11.7, 300, 1e5]) {
    const r = ab.roots(bi, 50);
    r.forEach((x, n) => { assert.ok(x > n * Math.PI && x < n * Math.PI + Math.PI / 2, `root ${n + 1} for Bi ${bi}: ${x}`); if (before) assert.ok(x > before[n]); });
    before = Array.from(r);
  }
});

test("CO₂ into a liquid: the exact uptake starts at 0, rises with the time towards 1 and is slower with a resistance at the surface", () => {
  for (const bi of [0.05, 1, 11.7, 500]) {
    let last = 0; assert.equal(ab.uptake(bi, 0), 0);
    for (const f of [1e-4, 1e-3, 0.01, 0.1, 0.5, 2, 10, 100, 2000]) { const x = ab.uptake(bi, f); assert.ok((x > last || x === 1) && x <= 1, `Bi ${bi}, Fo ${f}: ${x}`); assert.ok(x < ab.uptakeFree(f) || ab.uptakeFree(f) === 1); last = x; }
    assert.ok(Math.abs(ab.uptake(bi, 4000 / Math.min(1, bi)) - 1) < 1e-9);
    for (const share of [0.1, 0.5, 0.9, 0.99]) assert.ok(Math.abs(ab.uptake(bi, ab.timeTo(bi, share)) - share) < 1e-10);
  }
});

test("CO₂ into a liquid: the exact series fulfils the condition at the surface, the sealed wall and the equation of diffusion", () => {
  const h = 1e-4, at = (bi, f, x) => ab.sheet(bi, f, [x])[0];
  for (const bi of [0.3, 11.7, 80]) for (const f of [0.02, 0.2, 1]) {
    const slope = x => (at(bi, f, x + h) - at(bi, f, x - h)) / (2 * h);
    assert.ok(Math.abs(slope(1) - bi * (1 - at(bi, f, 1))) < 2e-5 * bi, `surface, Bi ${bi}, Fo ${f}`);          // ∂c/∂s = Bi (1 − c) at the surface
    assert.ok(Math.abs(slope(0)) < 1e-9, `wall, Bi ${bi}, Fo ${f}`);
    for (const x of [0.2, 0.6, 0.9]) {
      const inTime = (at(bi, f + 1e-5, x) - at(bi, f - 1e-5, x)) / 2e-5, inSpace = (at(bi, f, x + h) - 2 * at(bi, f, x) + at(bi, f, x - h)) / (h * h);
      assert.ok(Math.abs(inTime - inSpace) < 2e-4 * Math.max(1, Math.abs(inSpace)), `equation, Bi ${bi}, Fo ${f}, s ${x}: ${inTime} against ${inSpace}`);
    }
  }
});

test("CO₂ into a liquid: with the whole surface open the finite elements give one value along every row of nodes, and the series of the depth", () => {
  const u = gasIn(liquid, ab.pattern("all"), 60, 600), w = liquid.m.nx + 1, s = Array.from({length: liquid.m.ny + 1}, (_, j) => j / liquid.m.ny), exact = ab.sheet(liquid.biot, fourier(60), s);
  u.forEach((x, k) => { assert.ok(Math.abs(x - u[Math.floor(k / w) * w]) < 1e-12); assert.ok(Math.abs(x - exact[Math.floor(k / w)]) < 0.004, `row ${Math.floor(k / w)}: ${x} against ${exact[Math.floor(k / w)]}`); });
});

test("CO₂ into a liquid: into the empty liquid the gas enters at the rate k × open length, and a covered surface lets nothing in", () => {
  for (let i = 0; i < 20; i++) {
    const open = parts(), S = ab.surface(liquid, open), n = open.reduce((t, x) => t + x, 0);
    assert.ok(Math.abs(ab.inflow(S, new Float64Array(liquid.m.n)) - liquid.k * liquid.side * n / ab.PARTS) < 1e-18);
    assert.ok(Math.abs(ab.inflow(S, new Float64Array(liquid.m.n).fill(1))) < 1e-18);                  // nothing enters a liquid at equilibrium
  }
  assert.ok(gasIn(liquid, new Uint8Array(ab.PARTS), 60, 30).every(x => x === 0));
});

test("CO₂ into a liquid: more open surface never means less CO₂ anywhere, and the means of the zones give the mean of the liquid", () => {
  for (let i = 0; i < 6; i++) {
    const open = parts(), more = Uint8Array.from(open, x => (x || rnd() < 0.4 ? 1 : 0)), a = gasIn(liquid, open, 40, 40), b = gasIn(liquid, more, 40, 40);
    a.forEach((x, k) => assert.ok(b[k] >= x - 1e-13));
    const z = ab.zoneMeans(liquid, b); assert.ok(Math.abs(z.reduce((t, x) => t + x, 0) / z.length - ab.saturation(liquid, b)) < 1e-13);
  }
});

test("CO₂ into a liquid: the page opens with the values of the notebook of 2024", () => {
  assert.deepEqual(ab.NOTEBOOK, {D: 1.5, k: 25, side: 0.7, time: 60, ceq: 0.04});
  const L = ab.layer(ab.NOTEBOOK); assert.ok(Math.abs(L.D - 1.5e-9) < 1e-24 && Math.abs(L.k - 2.5e-5) < 1e-20 && Math.abs(L.side - 7e-4) < 1e-18);
  assert.equal(L.m.n, 73 * 73); assert.equal(ab.STEPS, 600);
});

// ---- melting a phase change material in the sun ----
const wax = {sun: 1000, loss: me.NOTEBOOK.loss, side: me.NOTEBOOK.side, tm: me.NOTEBOOK.tm, lf: me.NOTEBOOK.lf}, small = me.block(wax, {cells: 12});
const light = () => Uint8Array.from({length: me.PARTS}, () => (rnd() < 0.5 ? 1 : 0));

test("melting: every pattern of light and every own choice survives the address of the page", () => {
  for (const k of Object.keys(me.PATTERNS)) { assert.equal(me.toText(me.pattern(k)), k); assert.deepEqual(me.fromText(k), me.pattern(k)); }
  for (let i = 0; i < 40; i++) { const lit = light(); assert.deepEqual(me.fromText(me.toText(lit)), lit); }
  for (const bad of ["", "zz", "12345", "own", null, undefined]) assert.equal(me.fromText(bad), null);
  assert.equal(me.pattern("wide").reduce((a, b) => a + b, 0), 8); assert.equal(me.pattern("middle").reduce((a, b) => a + b, 0), 4);
});

test("melting: the page opens with the values of the notebook, and the numbers of the block follow from them", () => {
  assert.deepEqual(me.NOTEBOOK, {k: 0.25, rho: 900, cp: 2100, tm: 320, lf: 180, ta: 300, loss: 25, side: 20});
  const B = me.block(wax);
  assert.equal(B.n, 37 * 37); assert.equal(me.CELLS % me.PARTS, 0);
  assert.ok(Math.abs(B.biot - 2) < 1e-12 && Math.abs(B.top - 340) < 1e-12 && Math.abs(B.stefan - 2100 * 20 / 180000) < 1e-12 && Math.abs(B.cold - B.stefan) < 1e-12);
  assert.ok(Math.abs(B.time - 0.02 ** 2 * 900 * 2100 / 0.25) < 1e-9 && Math.abs(B.alpha - 0.25 / (900 * 2100)) < 1e-20);
});

test("melting: the enthalpy gives the temperature: the solid below the melting temperature, the melt above it, and nothing warms while it melts", () => {
  const r = me.melting(small, null, 10), rc = small.rc, rl = small.rl;
  r.H.fill(-5 * rc); assert.ok(Math.abs(r.frame().hi - 315) < 1e-12 && r.frame().melted === 0);
  r.H.fill(0.3 * rl); { const f = r.frame(); assert.ok(f.hi === 320 && f.lo === 320 && Math.abs(f.melted - 0.3) < 1e-12 && Math.abs(f.share[5] - 0.3) < 1e-12); }
  r.H.fill(rl + 7 * rc); { const f = r.frame(); assert.ok(Math.abs(f.lo - 327) < 1e-12 && f.melted === 1); }
  // the heat of melting of the whole block, per metre of the third direction
  r.H.fill(rl); assert.ok(Math.abs(r.frame().latent / (900 * 180000 * 0.02 * 0.02) - 1) < 1e-12);
});

test("melting: the time step stays below the largest stable one, and the longest run of the page stays below 200,000 steps", () => {
  for (let i = 0; i < 30; i++) {
    const v = {sun: 100 + 1900 * rnd(), loss: 2 + 48 * rnd(), side: 5 + 35 * rnd(), tm: 320, lf: 180}, B = me.block(v), t = B.time * 10 ** (-2 + 3.4 * rnd()), r = me.melting(B, light(), Math.min(t, me.CAP * B.time));
    assert.ok(r.dt <= me.SAFETY * B.limit / (1 + v.loss * B.h / (2 * B.k)) * (1 + 1e-12)); assert.ok(r.steps % me.FRAMES === 0 && r.steps <= 200000, `${r.steps} steps`);
  }
});

test("melting: nothing melts if a lit surface cannot reach the melting temperature, and the exact start of the melting says so", () => {
  const B = me.block({...wax, sun: 400}, {cells: 12});                             // 300 K + 400 / 25 = 316 K, below 320 K
  const r = me.runAll(B, me.pattern("all"), 20 * B.time, {frames: 12});
  assert.equal(r.first, null); assert.equal(r.all, null); assert.equal(me.meltStart(B), null);
  assert.ok(r.frames.every(f => f.melted === 0 && f.hi <= B.top));
  assert.ok(Math.abs(r.frames.at(-1).lo - B.top) < 1e-6);                          // in the end the whole block is at that temperature
  assert.ok(me.meltStart(me.block({...wax, sun: 501})) > me.meltStart(me.block(wax)));
});

test("melting: with the whole side lit every column of the block is the same, and one column gives it", () => {
  const all = me.runAll(small, me.pattern("all"), 3 * 3600, {frames: 6}), col = me.runAll(me.block(wax, {cells: 12, wide: 1}), null, 3 * 3600, {frames: 6});
  assert.equal(all.steps, col.steps); assert.equal(all.first, col.first);
  all.frames.forEach((f, i) => { assert.ok(Math.abs(f.melted - col.frames[i].melted) < 1e-12); f.temp.forEach((x, k) => assert.ok(Math.abs(x - col.frames[i].temp[Math.floor(k / small.w) * 2]) < 1e-9)); });
});

test("melting: more light never makes a place colder or less melted, and the melted share never falls", () => {
  for (let i = 0; i < 5; i++) {
    const lit = light(), more = Uint8Array.from(lit, x => (x || rnd() < 0.4 ? 1 : 0)), a = me.runAll(small, lit, 2 * 3600, {frames: 8}), b = me.runAll(small, more, 2 * 3600, {frames: 8});
    a.frames.forEach((f, k) => { f.temp.forEach((x, n) => assert.ok(b.frames[k].temp[n] >= x - 1e-9)); f.share.forEach((x, n) => assert.ok(b.frames[k].share[n] >= x - 1e-12)); if (k) assert.ok(f.melted >= a.frames[k - 1].melted); });
    const z = me.zoneMeans(small, b.frames.at(-1)); assert.ok(Math.abs(z.melted.reduce((t, x) => t + x, 0) / z.melted.length - b.frames.at(-1).melted) < 1e-12);
  }
});

test("melting: the error function, its complement and Neumann's coefficient", () => {
  for (const x of [0, 0.01, 0.4, 1.3, 1.999, 2, 2.001, 2.5, 4.2, 6]) {
    assert.ok(Math.abs(me.erf(x) + me.erfc(x) - 1) < 1e-15); assert.ok(Math.abs(me.erf(-x) + me.erf(x)) < 1e-16); assert.ok(Math.abs(me.erfc(-x) - 2 + me.erfc(x)) < 1e-15);
    // the slope is 2 exp(−x²) / √π; far out it is taken from the complement, which is small there while erf is close to 1
    if (x) { const h = 1e-5, f = x < 1.5 ? me.erf : y => -me.erfc(y); assert.ok(Math.abs((f(x + h) - f(x - h)) / (2 * h) / (2 / Math.sqrt(Math.PI) * Math.exp(-x * x)) - 1) < 1e-5, `slope of erf at ${x}`); }
  }
  assert.ok(Math.abs(me.erfc(1.9999999) / me.erfc(2.0000001) - 1) < 1e-6);          // the series and the continued fraction meet at 2
  // a small Stefan number: erf λ ≈ 2 λ / √π, so that 2 λ² ≈ St
  for (const st of [1e-4, 1e-3]) assert.ok(Math.abs(me.neumann(st) / Math.sqrt(st / 2) - 1) < st);
  let last = 0; for (const st of [0.01, 0.1, 0.2333, 1, 5]) { const lam = me.neumann(st); assert.ok(lam > last); assert.ok(me.neumann(st, 0.5) < lam && me.neumann(st, 2) < me.neumann(st, 0.5)); last = lam; }
  // the temperatures of Neumann's solution: the face, the front and far away
  const o = {face: 340, tm: 320, start: 300, alpha: 1.3e-7, lam: me.neumann(0.2333, 0.2333)}, s = 2 * o.lam * Math.sqrt(o.alpha * 1000);
  assert.equal(me.neumannAt(0, 1000, o), 340); assert.ok(Math.abs(me.neumannAt(s * (1 - 1e-9), 1000, o) - 320) < 1e-6 && Math.abs(me.neumannAt(s * (1 + 1e-9), 1000, o) - 320) < 1e-6); assert.ok(Math.abs(me.neumannAt(1, 1000, o) - 300) < 1e-12);
});

test("melting: the line of the front lies at the melted depth of a flat melt, to within a twentieth of a cell", () => {
  const B = me.block(wax, {cells: 12});
  for (const [row, part] of [[9, 0], [9, 0.25], [9, 0.5], [9, 0.75], [9, 1], [4, 0.6]]) {
    // the rows above "row" are melted, the row itself in part: a node holds half a cell above and half below its height
    const share = Float64Array.from({length: B.n}, (_, k) => { const j = Math.floor(k / B.w); return j > row ? 1 : j === row ? part : 0; }), want = (row + 0.5 - part) / B.nz, line = me.front(B, share);
    assert.equal(line.length, B.nx);
    for (const [x1, y1, x2, y2] of line) { assert.ok(Math.abs(y1 - want) < 0.05 / B.nz && Math.abs(y2 - want) < 0.05 / B.nz, `row ${row}, part ${part}: ${y1} against ${want}`); assert.ok(Math.abs(Math.abs(x2 - x1) - 1 / B.nx) < 1e-12); }
  }
  assert.equal(me.front(B, new Float64Array(B.n)).length, 0); assert.equal(me.front(B, new Float64Array(B.n).fill(1)).length, 0);
});
