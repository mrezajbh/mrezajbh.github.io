// CO₂ into a layer of ionic liquid: a square piece of liquid in cross-section. The gas lies on its upper side, the three other
// sides are walls. CO₂ diffuses in the liquid and enters through the parts of the upper side that are open to the gas:
//
//   ∂C/∂t = D ∇²C in the liquid,      −D ∂C/∂n = k (C − C*) at an open part,      no flux at the walls and the covered parts
//
// D is the diffusivity of CO₂ in the liquid, k the mass transfer coefficient at the surface and C* the concentration in the
// liquid that is in equilibrium with the gas. The condition at the surface is that of Crank, The Mathematics of Diffusion
// (1975), section 4.3.6. The equation is linear, so the model works with the saturation c = C / C*, from 0 to 1; the liquid
// holds no CO₂ at the start. The model is my notebook of 2024, corrected in December 2026; the page tool-co2-ionic-liquid.html
// lists what was corrected. The field is solved with the finite elements of fem.js: linear triangles for the diffusion, the
// capacity of every cell in quarters at its corners. With the whole surface open the field depends on the depth alone and has
// an exact solution, a series (sheet, uptake).
import {mesh, stiffness, quarters, exchange, stepper, mean} from "./fem.js";

export const PARTS = 12;                                     // equal parts of the upper side, each open to the gas or covered
// The values of the notebook of 2024, which names no source for them: diffusivity (10⁻⁹ m²/s), mass transfer coefficient (µm/s),
// side of the square (mm), end of the run (s) and the concentration in equilibrium with the gas (mol/m³).
export const NOTEBOOK = {D: 1.5, k: 25, side: 0.7, time: 60, ceq: 0.04};
export const STEPS = 600;                                    // time steps for the time shown

// which parts of the surface are open, counted from the left
export const PATTERNS = {
  middle: p => p >= 4 && p <= 7,
  all: () => true,
  left: p => p < PARTS / 2,
  alternate: p => p % 2 === 0,
  one: p => p === 5,
};
export const pattern = name => Uint8Array.from({length: PARTS}, (_, p) => (PATTERNS[name](p) ? 1 : 0));
// a surface as text for the address of the page: the name of a pattern or three hexadecimal digits, and back
export function toText(open) {
  for (const k of Object.keys(PATTERNS)) if (pattern(k).every((x, i) => x === open[i])) return k;
  let s = ""; for (let i = 0; i < PARTS; i += 4) s += (open[i] * 8 + open[i + 1] * 4 + open[i + 2] * 2 + open[i + 3]).toString(16);
  return s;
}
export function fromText(s) {
  if (Object.hasOwn(PATTERNS, s)) return pattern(s);
  if (!/^[0-9a-f]{3}$/.test(s || "")) return null;
  return Uint8Array.from({length: PARTS}, (_, i) => (parseInt(s[i >> 2], 16) >> (3 - i % 4)) & 1);
}

// The square of liquid: mesh and matrices. v: D (10⁻⁹ m²/s), k (µm/s), side (mm); cells: cells along a part of the surface.
export function layer(v, cells = 6) {
  const side = v.side * 1e-3, D = v.D * 1e-9, k = v.k * 1e-6, m = mesh(side, side, PARTS * cells, PARTS * cells);
  return {m, K: stiffness(m, D), capacity: quarters(m, 1), cells, side, D, k, biot: k * side / D, time: side * side / D};
}
// The exchange through the open parts of the surface with a gas at the saturation 1: what it adds to the diagonal and to the load.
// "right" is a mass transfer coefficient (m/s) at the right wall; one check uses it, the page never.
export function surface(L, open, right = 0) {
  const d = new Float64Array(L.m.n), f = new Float64Array(L.m.n);
  for (let p = 0; p < PARTS; p++) if (open[p]) exchange(L.m, "top", L.k, 1, d, f, p / PARTS, (p + 1) / PARTS);
  if (right) exchange(L.m, "right", right, 1, d, f);
  return {d, f};
}
// the uptake by backward Euler: step(u) is the field one time step later
export function absorb(L, S, dt) {
  const step = stepper(L.m, L.K, S.d, L.capacity, dt);
  return u => step(u, S.f);
}
export const saturation = (L, u) => mean(L.m, u);            // mean of the field over the liquid
// what crosses the surface per second and per metre of the third direction, divided by C*
export const inflow = (S, u) => { let s = 0; for (let i = 0; i < u.length; i++) s += S.f[i] - S.d[i] * u[i]; return s; };
// mean of the field over every zone of a grid of PARTS × PARTS zones (trapezoidal rule); zone r · PARTS + c, r from the bottom
export function zoneMeans(L, u) {
  const {nx} = L.m, c = L.cells, out = new Float64Array(PARTS * PARTS);
  for (let z = 0; z < PARTS * PARTS; z++) {
    const i0 = (z % PARTS) * c, j0 = Math.floor(z / PARTS) * c; let sum = 0;
    for (let j = 0; j <= c; j++) for (let i = 0; i <= c; i++) sum += u[(j0 + j) * (nx + 1) + i0 + i] * (i % c ? 1 : 0.5) * (j % c ? 1 : 0.5);
    out[z] = sum / (c * c);
  }
  return out;
}

// ---- exact solutions for a surface that is open everywhere (Crank 1975, section 4.3.6) ----
// The first positive roots of β tan β = Bi. The n-th root lies between (n − 1) π and (n − 1/2) π; it is found by bisection.
const kept = new Map();
export function roots(biot, count = 400) {
  const key = biot + "/" + count; if (kept.has(key)) return kept.get(key);
  const out = new Float64Array(count), f = b => b * Math.sin(b) - biot * Math.cos(b);
  for (let n = 0; n < count; n++) {
    let lo = n * Math.PI, hi = lo + Math.PI / 2; const below = f(lo) > 0;
    for (let i = 0; i < 200; i++) { const mid = 0.5 * (lo + hi); if (mid === lo || mid === hi) break; if ((f(mid) > 0) === below) lo = mid; else hi = mid; }
    out[n] = 0.5 * (lo + hi);
  }
  if (kept.size > 40) kept.clear();
  kept.set(key, out);
  return out;
}
// Saturation at the heights s (shares of the thickness: 0 at the wall, 1 at the surface) after the time Fo = D t / L²:
//   c = 1 − Σ 2 sin β / (β + sin β cos β) · cos(β s) · exp(−β² Fo)
export function sheet(biot, fourier, s, terms = 400) {
  const out = new Float64Array(s.length); if (!(fourier > 0)) return out;
  const b = roots(biot, terms);
  for (let n = 0; n < terms; n++) {
    const e = Math.exp(-b[n] * b[n] * fourier); if (e < 1e-18) break;
    const a = 2 * Math.sin(b[n]) / (b[n] + Math.sin(b[n]) * Math.cos(b[n])) * e;
    for (let i = 0; i < s.length; i++) out[i] += a * Math.cos(b[n] * s[i]);
  }
  return out.map(x => 1 - x);
}
// Mean saturation of the layer after the time Fo (the uptake as a share of the final uptake):
//   1 − Σ 2 sin² β / (β (β + sin β cos β)) · exp(−β² Fo)
export function uptake(biot, fourier, terms = 400) {
  if (!(fourier > 0)) return 0;
  const b = roots(biot, terms); let sum = 0;
  for (let n = 0; n < terms; n++) { const e = Math.exp(-b[n] * b[n] * fourier); if (e < 1e-18) break; sum += 2 * Math.sin(b[n]) ** 2 / (b[n] * (b[n] + Math.sin(b[n]) * Math.cos(b[n]))) * e; }
  return 1 - sum;
}
// The same without a resistance at the surface, which is then at equilibrium from the start (Crank 1975, equation 4.18):
//   1 − Σ 8 / ((2n + 1)² π²) · exp(−(2n + 1)² π² Fo / 4)
export function uptakeFree(fourier, terms = 400) {
  if (!(fourier > 0)) return 0;
  let sum = 0;
  for (let n = 0; n < terms; n++) { const q = (2 * n + 1) ** 2, e = Math.exp(-q * Math.PI * Math.PI * fourier / 4); if (e < 1e-18) break; sum += 8 / (q * Math.PI * Math.PI) * e; }
  return 1 - sum;
}
// the time Fo at which the exact uptake reaches a share: the uptake rises with the time, so bisection finds it
export function timeTo(biot, share) {
  let lo = 0, hi = 1; while (uptake(biot, hi) < share && hi < 1e12) hi *= 2;
  for (let i = 0; i < 200; i++) { const mid = 0.5 * (lo + hi); if (mid === lo || mid === hi) break; if (uptake(biot, mid) < share) lo = mid; else hi = mid; }
  return 0.5 * (lo + hi);
}
