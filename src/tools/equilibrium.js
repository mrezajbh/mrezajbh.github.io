// Chemical equilibrium of an ideal gas mixture with pure solid phases, at a given temperature and pressure.
//
// The Gibbs energy G = sum of n_i mu_i is minimised over the amounts n_i under the element balances.
// Gas: mu_i/RT = g_i(T) + ln(p/p_ref) + ln(n_i/N), with N the gas total.
// Pure solid: mu_i/RT = g_i(T) + v_i (p - p_ref)/RT, with v_i the molar volume of the solid.
// The search runs over the extents of independent formation reactions, so every step keeps the element
// balances. No number in this file is fitted: all of them come from thermo.js.
import {SPECIES} from "./thermo.js";

export const R = 8.314462618;   // J/(mol K)
export const P_REF = 1.01325;   // bar: the reference pressure of the data is 1 atm
export const T_MIN = 300, T_MAX = 3000;   // K, inside the range of every species in thermo.js

const co = (s, T) => (T < s.T[1] ? s.lo : s.hi);
export const cpR = (name, T) => { const a = co(SPECIES[name], T); return a[0] + T * (a[1] + T * (a[2] + T * (a[3] + T * a[4]))); };
export const hRT = (name, T) => { const a = co(SPECIES[name], T); return a[0] + T * (a[1] / 2 + T * (a[2] / 3 + T * (a[3] / 4 + T * a[4] / 5))) + a[5] / T; };
export const sR = (name, T) => { const a = co(SPECIES[name], T); return a[0] * Math.log(T) + T * (a[1] + T * (a[2] / 2 + T * (a[3] / 3 + T * a[4] / 4))) + a[6]; };
export const gRT = (name, T) => hRT(name, T) - sR(name, T);

// Standard properties of a reaction, e.g. {CO2: -1, CO: 1, O2: 0.5}. dH and dG in kJ/mol, dS in J/(mol K).
// K is the equilibrium constant on activities (gas: partial pressure over 1 atm, solid: 1).
// Kp = K p_ref^dn is the same constant with partial pressures in bar; dn counts the gas species only.
export function reaction(nu, T) {
  let h = 0, s = 0, dn = 0;
  for (const [k, v] of Object.entries(nu)) { h += v * hRT(k, T); s += v * sR(k, T); if (!SPECIES[k].solid) dn += v; }
  const lnK = s - h;
  return {dH: h * R * T / 1000, dS: s * R, dG: (h - s) * R * T / 1000, lnK, K: Math.exp(lnK), dn, Kp: Math.exp(lnK + dn * Math.log(P_REF))};
}

// Solves the square system M x = r by elimination with row pivoting. Returns null if M is singular.
function solve(M, r) {
  const n = r.length, a = M.map((row, i) => [...row, r[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let i = c + 1; i < n; i++) if (Math.abs(a[i][c]) > Math.abs(a[p][c])) p = i;
    if (!(Math.abs(a[p][c]) > 1e-300)) return null;
    [a[c], a[p]] = [a[p], a[c]];
    for (let i = c + 1; i < n; i++) {
      const f = a[i][c] / a[c][c];
      if (f) for (let j = c; j <= n; j++) a[i][j] -= f * a[c][j];
    }
  }
  const x = new Array(n);
  for (let i = n - 1; i >= 0; i--) { let s = a[i][n]; for (let j = i + 1; j < n; j++) s -= a[i][j] * x[j]; x[i] = s / a[i][i]; }
  return x.every(Number.isFinite) ? x : null;
}

// Rows of `rows` (taken in the given order) that are linearly independent, at most `rank` of them.
function independent(rows, order, rank) {
  const kept = [], echelon = [];
  for (const i of order) {
    const v = [...rows[i]];
    for (const e of echelon) { const f = v[e.lead] / e.v[e.lead]; if (f) for (let j = 0; j < v.length; j++) v[j] -= f * e.v[j]; }
    let lead = -1, big = 1e-9;
    for (let j = 0; j < v.length; j++) if (Math.abs(v[j]) > big) { big = Math.abs(v[j]); lead = j; }
    if (lead < 0) continue;
    echelon.push({v, lead}); kept.push(i);
    if (kept.length === rank) break;
  }
  return kept;
}

// A point inside the region allowed by the element balances: the analytic centre, by Newton's method
// from an infeasible start (S. Boyd and L. Vandenberghe, Convex Optimization, Cambridge University Press 2004,
// chapter 10, doi:10.1017/CBO9780511804441).
// Every amount is counted in units of the largest value that the balances allow it, so that a trace in the
// feed is as well conditioned as a main component. Returns null if the balances leave no room.
function centre(A0, b0) {
  const S = A0.length, E = b0.length;
  const u = A0.map(row => Math.min(...row.map((a, j) => (a > 0 ? b0[j] / a : Infinity))));
  const A = A0.map((row, i) => row.map((a, j) => a * u[i] / b0[j])), b = new Array(E).fill(1);
  let n = new Array(S).fill(1 / S), w = new Array(E).fill(0);
  const res = (n, w) => {
    const rd = n.map((x, i) => -1 / x + A[i].reduce((t, a, j) => t + a * w[j], 0));
    const rp = b.map((bj, j) => n.reduce((t, x, i) => t + A[i][j] * x, 0) - bj);
    return {rd, rp, norm: Math.hypot(...rd, ...rp)};
  };
  let r = res(n, w);
  for (let it = 0; it < 200 && r.norm > 1e-11; it++) {
    const D = n.map(x => x * x);
    const M = b.map((_, j) => b.map((_, k) => A.reduce((t, row, i) => t + row[j] * D[i] * row[k], 0)));
    const rhs = b.map((_, j) => r.rp[j] - A.reduce((t, row, i) => t + row[j] * D[i] * r.rd[i], 0));
    const dw = solve(M, rhs);
    if (!dw) break;
    const dn = n.map((_, i) => -D[i] * (r.rd[i] + A[i].reduce((t, a, j) => t + a * dw[j], 0)));
    let t = 1, next;
    while (n.some((x, i) => x + t * dn[i] <= 0)) t /= 2;
    for (;;) {
      const n2 = n.map((x, i) => x + t * dn[i]), w2 = w.map((x, j) => x + t * dw[j]);
      next = res(n2, w2);
      if (next.norm <= (1 - 0.01 * t) * r.norm || t < 1e-12) { n = n2; w = w2; break; }
      t /= 2;
    }
    r = next;
  }
  return r.norm < 1e-8 && n.every(x => x > 1e-7) ? n.map((x, i) => x * u[i]) : null;
}

// Equilibrium at T (K) and p (bar). feed: {species: moles}. species: the species that may exist at equilibrium
// (the species of the feed are always among them). Returns the amounts for the given feed.
export function equilibrium({T, p, feed, species}) {
  if (!(T >= 200 && T <= 3500)) throw new RangeError("temperature outside the range of the data (200 to 3500 K)");
  if (!(p > 0)) throw new RangeError("pressure must be positive");
  const fed = Object.keys(feed).filter(k => feed[k] > 0);
  if (!fed.length) throw new RangeError("the feed is empty");
  for (const k of [...fed, ...species]) if (!SPECIES[k]) throw new RangeError(`no data for ${k}`);
  const total = fed.reduce((t, k) => t + feed[k], 0);
  const elements = [...new Set(fed.flatMap(k => Object.keys(SPECIES[k].el)))];
  const names = [...new Set([...fed, ...species])].filter(k => Object.keys(SPECIES[k].el).every(e => elements.includes(e)));
  const S = names.length, solid = names.map(k => !!SPECIES[k].solid);
  const full = names.map(k => elements.map(e => SPECIES[k].el[e] || 0));
  // elements whose balances are independent of each other for this set of species
  const cols = independent(elements.map((_, j) => full.map(row => row[j])), elements.map((_, j) => j), elements.length);
  const A = full.map(row => cols.map(j => row[j])), E = cols.length;
  const b = cols.map(j => fed.reduce((t, k) => t + (feed[k] / total) * (SPECIES[k].el[elements[j]] || 0), 0));
  const g = names.map((k, i) => gRT(k, T) + (solid[i] ? SPECIES[k].M / 1000 / SPECIES[k].rho * (p - P_REF) * 1e5 / (R * T) : Math.log(p / P_REF)));

  let n = centre(A, b);
  if (!n) throw new RangeError("the element balances fix the amounts of these species: there is no equilibrium to compute");
  const gasTotal = n => n.reduce((t, x, i) => t + (solid[i] ? 0 : x), 0);
  const mu = (n, N) => n.map((x, i) => g[i] + (solid[i] ? 0 : Math.log(x / N)));
  const gibbs = n => { const N = gasTotal(n); return n.reduce((t, x, i) => t + (x > 0 ? x * (g[i] + (solid[i] ? 0 : Math.log(x / N))) : 0), 0); };

  let iterations = 0, converged = false, worst = Infinity;
  for (; iterations < 400; iterations++) {
    const N = gasTotal(n), m = mu(n, N);
    const order = names.map((_, i) => i).filter(i => n[i] > 0).sort((x, y) => n[y] - n[x]);
    const basis = independent(A, order, E);
    if (basis.length < E) throw new Error("the species do not span the elements of the feed");
    const B = basis.map(i => A[i]), inB = new Set(basis);
    // formation reaction of species k from the basis species: formula_k = sum_j nu[j] formula_basis_j
    const nuOf = k => solve(B[0].map((_, c) => B.map(row => row[c])), A[k]);
    const act = [], nu = [], d = [];
    for (let k = 0; k < S; k++) {
      if (inB.has(k)) continue;
      const v = nuOf(k), dk = (solid[k] ? g[k] : m[k]) - v.reduce((t, x, j) => t + x * m[basis[j]], 0);
      if (solid[k] && n[k] <= 0 && dk >= 0) continue;        // a solid that does not form
      act.push(k); nu.push(v); d.push(dk);
    }
    // traces below 1e-12 of the total are lost in the rounding of the element balances: they do not count
    const all = n.reduce((t, x) => t + x, 0), counts = k => solid[k] || n[k] > 1e-12 * all;
    worst = d.reduce((t, x, a) => (counts(act[a]) ? Math.max(t, Math.abs(x)) : t), 0);
    if (worst < 1e-10 && (d.every(x => Math.abs(x) < 1e-6) || iterations > 60)) { converged = true; break; }
    const dv = act.map((k, a) => (solid[k] ? 0 : 1) - nu[a].reduce((t, x, j) => t + (solid[basis[j]] ? 0 : x), 0));
    const H = act.map((k, a) => act.map((l, c) =>
      (a === c && !solid[k] ? 1 / n[k] : 0) + basis.reduce((t, i, j) => t + (solid[i] ? 0 : nu[a][j] * nu[c][j] / n[i]), 0) - dv[a] * dv[c] / N));
    const scale = H.map((row, a) => 1 / Math.sqrt(Math.max(row[a], 1e-300)));
    let step = solve(H.map((row, a) => row.map((x, c) => x * scale[a] * scale[c])), d.map((x, a) => -x * scale[a]));
    step = step && step.map((x, a) => x * scale[a]);
    const change = step => act.map((k, a) => solid[k] ? Math.max(-n[k], step[a]) : n[k] * Math.expm1(Math.min(5, step[a] / n[k])));
    let delta = step && change(step);
    if (!delta || !(delta.reduce((t, x, a) => t + x * d[a], 0) < 0)) delta = change(d.map((x, a) => -x / Math.max(H[a][a], 1e-300)));
    const slope = delta.reduce((t, x, a) => t + x * d[a], 0), G0 = gibbs(n);
    let t = 1, moved = false;
    for (let tries = 0; tries < 80; tries++, t /= 2) {
      const n2 = [...n];
      act.forEach((k, a) => { n2[k] += t * delta[a]; });
      basis.forEach((i, j) => { n2[i] -= t * act.reduce((s, _, a) => s + nu[a][j] * delta[a], 0); });
      if (basis.some(i => (solid[i] ? n2[i] < 0 : n2[i] < 0.2 * n[i]))) continue;
      // a step whose gain is below the rounding of G cannot be tested: it is taken as it is
      if (-t * slope < 1e-13 * (Math.abs(G0) + 1) || gibbs(n2) <= G0 + 1e-4 * t * slope) { n = n2.map((x, i) => (solid[i] ? Math.max(x, 0) : Math.max(x, 1e-290))); moved = true; break; }
    }
    if (!moved) break;       // no smaller Gibbs energy can be found in double precision
  }
  const N = gasTotal(n), amounts = {}, x = {};
  names.forEach((k, i) => { amounts[k] = n[i] * total; if (!solid[i]) x[k] = n[i] / N; });
  return {n: amounts, x, gasMoles: N * total, T, p, iterations, converged: converged || worst < 1e-8, residual: worst, elements, species: names};
}
