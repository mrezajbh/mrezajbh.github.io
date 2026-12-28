// Heat in a GPU die: the thin plate of silicon in plan view. Heat is released on the face by the circuits and leaves through the
// same face to a cooler; the four edges are insulated. Averaged over the thickness d, per square metre of face:
//
//   ρ c d ∂T/∂t = d k ∇²T + q(x, y) − h (T − Tc)
//
// q is the power map (W/m²), h the heat transfer coefficient from the face to the coolant at Tc. A cooler with the thermal
// resistance R (K/W) on a die of the area A has h = 1 / (R A). The model is my notebook of 2024, corrected in December 2026;
// the page tool-gpu-chip-heat.html lists what was corrected. The field is solved with the finite elements of fem.js and can be
// compared at every point with the exact solution, a double cosine series (series).
import {mesh, stiffness, nodal, solver, stepper, mean} from "./fem.js";

export const COLS = 12, ROWS = 9, BLOCKS = COLS * ROWS;      // 108 streaming multiprocessors; no published map of their places on the die was found
// Values with a source (the page names them): NVIDIA for the die of the A100, the NSM archive of the Ioffe Institute for silicon,
// Huang et al. (2008) for the thickness of a die and the resistance of a cooler. The share is the value of the notebook.
export const A100 = {area: 826, power: 400, share: 70, k: 130, rho: 2329, c: 700, thickness: 0.5, resistance: 0.1, coolant: 25};

// which multiprocessors work: block r · COLS + c, with the row r counted from the lower edge
export const PATTERNS = {
  half: (r, c) => c < COLS / 2,
  all: () => true,
  checker: (r, c) => (r + c) % 2 === 0,
  centre: (r, c) => c >= 4 && c <= 7 && r >= 3 && r <= 5,
  none: () => false,
};
export const pattern = name => Uint8Array.from({length: BLOCKS}, (_, b) => (PATTERNS[name](Math.floor(b / COLS), b % COLS) ? 1 : 0));
// a pattern as text for the address of the page: the name of a pattern or 27 hexadecimal digits, and back
export function toText(working) {
  for (const k of Object.keys(PATTERNS)) if (pattern(k).every((x, i) => x === working[i])) return k;
  let s = ""; for (let i = 0; i < BLOCKS; i += 4) s += (working[i] * 8 + working[i + 1] * 4 + working[i + 2] * 2 + working[i + 3]).toString(16);
  return s;
}
export function fromText(s) {
  if (Object.hasOwn(PATTERNS, s)) return pattern(s);
  if (!/^[0-9a-f]{27}$/.test(s || "")) return null;
  return Uint8Array.from({length: BLOCKS}, (_, i) => (parseInt(s[i >> 2], 16) >> (3 - i % 4)) & 1);
}

// The plate: mesh, matrices and the factorized steady problem. v: area (mm²), thickness (mm), k (W/(m K)), rho, c,
// resistance (K/W); cells: cells across a block, [along x, along y].
export function plate(v, cells = [6, 8]) {
  const area = v.area * 1e-6, a = Math.sqrt(area), d = v.thickness * 1e-3, h = 1 / (v.resistance * area);
  const m = mesh(a, a, COLS * cells[0], ROWS * cells[1]), K = stiffness(m, v.k * d), sink = nodal(m, h), capacity = nodal(m, v.rho * v.c * d);
  return {m, K, sink, capacity, cells, area, a, d, h, kd: v.k * d, cd: v.rho * v.c * d, solve: solver(m, K, sink),
    length: Math.sqrt(v.k * d / h), time: v.rho * v.c * d / h, biot: h * d / v.k};
}
// The power map: every working multiprocessor releases share · power / 108, the rest of the power is spread evenly over the die
// and stays on. Returns the heat per area of every block (W/m²) and the power released now (W).
export function powerMap(p, power, share, working) {
  const on = working.reduce((t, x) => t + x, 0), base = (1 - share) * power / p.area, one = share * power / BLOCKS / (p.area / BLOCKS);
  return {block: Float64Array.from(working, x => base + x * one), now: (1 - share) * power + share * power * on / BLOCKS, on};
}
// the load of the finite elements for a power map: the heat of every cell is that of its block
export function load(p, block) {
  const {nx, ny} = p.m, q = new Float64Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) q[j * nx + i] = block[Math.floor(j / p.cells[1]) * COLS + Math.floor(i / p.cells[0])];
  return nodal(p.m, q);
}
// steady state: the rise of the temperature above the coolant at every node
export const steady = (p, block) => p.solve(load(p, block));
// the warming of the die after the power is switched on: step(u) is the state one time step later
export function warming(p, block, dt, theta = 1) {
  const f = load(p, block), step = stepper(p.m, p.K, p.sink, p.capacity, dt, theta);
  return u => step(u, f);
}
// mean of the field over every block (trapezoidal rule), and over the die
export function blockMeans(p, u) {
  const {nx} = p.m, [cx, cy] = p.cells, out = new Float64Array(BLOCKS);
  for (let b = 0; b < BLOCKS; b++) {
    const i0 = (b % COLS) * cx, j0 = Math.floor(b / COLS) * cy; let sum = 0;
    for (let j = 0; j <= cy; j++) for (let i = 0; i <= cx; i++) sum += u[(j0 + j) * (nx + 1) + i0 + i] * (i % cx ? 1 : 0.5) * (j % cy ? 1 : 0.5);
    out[b] = sum / (cx * cy);
  }
  return out;
}
export const dieMean = (p, u) => mean(p.m, u);

// The exact solution for the rectangle with insulated edges and a power map of blocks: with cos-modes m, n ≥ 0,
//   T − Tc = Σ Q_mn cos(mπx/a) cos(nπy/b) (1 − exp(−t/τ_mn)) / λ_mn,   λ_mn = h + k d π² (m²/a² + n²/b²),   τ_mn = ρ c d / λ_mn,
// where Q_mn is the cosine coefficient of the power map. Without a time it is the steady state. Returns the rise on the grid ys × xs.
export function series(p, block, xs, ys, terms = 240, time = null) {
  const a = p.a, N = terms + 1, pi = Math.PI;
  const integrals = count => {                                // integral of cos(m π s / a) over every block, for all m
    const out = new Float64Array(N * count);
    for (let k = 0; k < count; k++) { const s0 = a * k / count, s1 = a * (k + 1) / count; out[k] = s1 - s0;
      for (let m = 1; m < N; m++) out[m * count + k] = (Math.sin(m * pi * s1 / a) - Math.sin(m * pi * s0 / a)) * a / (m * pi); }
    return out;
  };
  const ix = integrals(COLS), iy = integrals(ROWS), rowsBy = new Float64Array(ROWS * N), amp = new Float64Array(N * N);
  for (let r = 0; r < ROWS; r++) for (let m = 0; m < N; m++) { let s = 0; for (let c = 0; c < COLS; c++) s += block[r * COLS + c] * ix[m * COLS + c]; rowsBy[r * N + m] = s; }
  for (let n = 0; n < N; n++) for (let m = 0; m < N; m++) {
    let s = 0; for (let r = 0; r < ROWS; r++) s += iy[n * ROWS + r] * rowsBy[r * N + m];
    const lam = p.h + p.kd * pi * pi * (m * m + n * n) / (a * a);
    amp[n * N + m] = (m ? 2 : 1) * (n ? 2 : 1) / (a * a) * s / lam * (time == null ? 1 : 1 - Math.exp(-lam * time / p.cd));
  }
  const out = new Float64Array(ys.length * xs.length), cosx = new Float64Array(xs.length * N), by = new Float64Array(N);
  xs.forEach((x, i) => { for (let m = 0; m < N; m++) cosx[i * N + m] = Math.cos(m * pi * x / a); });
  ys.forEach((y, j) => {
    by.fill(0);
    for (let n = 0; n < N; n++) { const c = Math.cos(n * pi * y / a); for (let m = 0; m < N; m++) by[m] += amp[n * N + m] * c; }
    for (let i = 0; i < xs.length; i++) { let s = 0; for (let m = 0; m < N; m++) s += by[m] * cosx[i * N + m]; out[j * xs.length + i] = s; }
  });
  return out;
}
