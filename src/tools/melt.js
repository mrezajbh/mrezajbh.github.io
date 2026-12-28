// Melting of a phase change material that the sun heats from above: a square block in cross-section. The upper side takes up
// sunlight where it is lit and loses heat to the surroundings everywhere; the three other sides are insulated.
//
//   ∂H/∂t = ∇·(k ∇T) in the block,      k ∂T/∂n = q − h (T − Ta) at a lit part of the upper side,  −h (T − Ta) at a shaded part
//
// H is the heat held by a volume of the material, counted from the solid at the melting temperature Tm (the enthalpy). It ties
// the temperature to the heat of melting L:
//
//   T = Tm + H / (ρ c) for H ≤ 0 (solid),    T = Tm for 0 ≤ H ≤ ρ L (melting),    T = Tm + (H − ρ L) / (ρ c) for H ≥ ρ L (liquid)
//
// This is the enthalpy method (Crowley, Int. J. Heat Mass Transfer 21, 215 (1978); Alexiades and Solomon, Mathematical Modeling
// of Melting and Freezing Processes (1993), chapter 4): the melting front is not followed, it is where H passes ρ L / 2.
// The case is that of my notebook "pcm solar": a block of paraffin wax of 2 cm, heated at its upper side. The notebook stops
// before the melting is in it; the page tool-pcm-solar-melting.html lists what was missing and what was corrected.
// The block is cut into the cells of fem.js and the equations are those of its linear triangles with the capacity of every
// cell in quarters at its corners: on this mesh each node exchanges heat with its four neighbours only. The time steps are
// explicit, so that every step only needs the temperatures of the step before: H(new) = H + Δt · (heat that flows to the node)
// ÷ (volume of the node). A step is stable while Δt ≤ ρ c (cell)² ÷ (4 k), a little less at the upper side.
import {sheet} from "./absorb.js";

export const PARTS = 12;                                     // equal parts of the upper side, each lit or shaded
export const CELLS = 36;                                     // cells along a side of the block
export const FRAMES = 120;                                   // fields that a run keeps after the start
export const SAFETY = 0.9;                                   // share of the largest stable time step that is used
export const CAP = 30;                                       // longest run in units of side² ÷ diffusivity
// The values of my notebook for paraffin wax and its surroundings, which names no source for them: conductivity (W/(m K)),
// density (kg/m³), specific heat (J/(kg K)), melting temperature (K), heat of melting (kJ/kg), surroundings and start (K),
// loss coefficient at the upper side (W/(m² K)) and side of the block (mm).
export const NOTEBOOK = {k: 0.25, rho: 900, cp: 2100, tm: 320, lf: 180, ta: 300, loss: 25, side: 20};

// which parts of the upper side are lit, counted from the left
export const PATTERNS = {
  wide: p => p >= 2 && p < 10,
  all: () => true,
  left: p => p < PARTS / 2,
  alternate: p => p % 2 === 0,
  middle: p => p >= PARTS / 3 && p < 2 * PARTS / 3,
};
export const pattern = name => Uint8Array.from({length: PARTS}, (_, p) => (PATTERNS[name](p) ? 1 : 0));
// a pattern of light as text for the address of the page: the name of a pattern or three hexadecimal digits, and back
export function toText(lit) {
  for (const name of Object.keys(PATTERNS)) if (pattern(name).every((x, p) => x === lit[p])) return name;
  let bits = 0; for (let p = 0; p < PARTS; p++) if (lit[p]) bits |= 1 << p;
  return bits.toString(16).padStart(3, "0");
}
export function fromText(s) {
  if (Object.hasOwn(PATTERNS, s)) return pattern(s);
  if (!/^[0-9a-f]{3}$/.test(s || "")) return null;
  const bits = parseInt(s, 16);
  return Uint8Array.from({length: PARTS}, (_, p) => (bits >> p) & 1);
}

// The block. v: sun (W/m² taken up by a lit part), loss (W/(m² K)), side (mm), tm (K), lf (kJ/kg).
// o: cells along the side; wide and deep, the cells of a block that is not square (the checks use columns); k, rho, cp, ta.
export function block(v, o = {}) {
  const cells = o.cells ?? CELLS, nx = o.wide ?? cells, nz = o.deep ?? cells, side = v.side / 1000, h = side / cells;
  const k = o.k ?? NOTEBOOK.k, rho = o.rho ?? NOTEBOOK.rho, cp = o.cp ?? NOTEBOOK.cp, ta = o.ta ?? NOTEBOOK.ta, rc = rho * cp, lf = 1000 * v.lf;
  return {nx, nz, h, k, rc, rl: rho * lf, side, ta, tm: v.tm, sun: v.sun, loss: v.loss, n: (nx + 1) * (nz + 1), w: nx + 1, cells,
    alpha: k / rc,                                           // thermal diffusivity, m²/s
    time: side * side * rc / k,                              // side² ÷ diffusivity, s
    biot: v.loss * side / k,
    top: ta + v.sun / v.loss,                                // the temperature at which a lit surface loses all it takes up
    stefan: cp * (ta + v.sun / v.loss - v.tm) / lf,          // heat that warms the melt from Tm to that temperature, over L
    cold: cp * (v.tm - ta) / lf,                             // heat that warms the solid from the start to Tm, over L
    limit: rc * h * h / (4 * k)};                            // largest stable time step inside the block, s
}

/* A run. lit: for every part of the upper side 1 or 0, or null for a side that is lit everywhere. o: fixed (K), a temperature
   at which the upper side is held instead (the checks against Neumann's solution use it); start (K), the temperature at the
   start; frames. The run advances by advance(count) and is read with frame(). All heats are per metre of the third direction. */
export function melting(B, lit, time, o = {}) {
  const {nx, nz, h, k, rc, rl, n, w, ta, tm} = B, fixed = o.fixed ?? null, frames = o.frames ?? FRAMES, start = o.start ?? ta;
  const most = SAFETY * B.limit / (fixed == null ? 1 + B.loss * h / (2 * k) : 1);
  const per = Math.max(1, Math.ceil(time / frames / most)), steps = per * frames, dt = time / steps;
  const heat = t => (t > tm ? rl + rc * (t - tm) : rc * (t - tm)), e0 = heat(start);
  const H = new Float64Array(n).fill(e0), T = new Float64Array(n), add = new Float64Array(n), irc = 1 / rc, kdt = k * dt / (h * h), top = nz * w;
  if (fixed != null) for (let i = 0; i <= nx; i++) H[top + i] = heat(fixed);
  // sunlight and loss at the upper side: half of every edge of a cell goes to each of its two nodes
  const sunw = new Float64Array(w), lossw = new Float64Array(w);
  for (let c = 0; c < nx; c++) {
    const on = lit ? lit[Math.min(PARTS - 1, Math.floor(c * PARTS / nx))] : 1;
    sunw[c] += on * B.sun * h / 2; sunw[c + 1] += on * B.sun * h / 2; lossw[c] += B.loss * h / 2; lossw[c + 1] += B.loss * h / 2;
  }
  const power = sunw.reduce((a, b) => a + b, 0);            // sunlight taken up, W per metre
  const above = e => (e < 0 ? e * irc : e > rl ? (e - rl) * irc : 0);          // temperature above Tm for an enthalpy
  // a node on a side of the block: a link that runs along the side is half as wide, and so is the node
  const edge = (i, j) => {
    const wx = i === 0 || i === nx ? 0.5 : 1, wz = j === 0 || j === nz ? 0.5 : 1, p = j * w + i, t = T[p];
    let q = 0;
    if (i < nx) q += wz * (T[p + 1] - t);
    if (i > 0) q += wz * (T[p - 1] - t);
    if (j < nz) q += wx * (T[p + w] - t);
    if (j > 0) q += wx * (T[p - w] - t);
    add[p] = kdt * q / (wx * wz);
  };
  let done = 0, lost = 0, first = null, all = null;
  function advance(count) {
    for (let i = 0; i < n; i++) T[i] = above(H[i]);              // the enthalpies may have been set from outside (a check does)
    for (let s = 0; s < count && done < steps; s++) {
      // conduction to the four neighbours, inside the block and on its sides
      for (let j = 1; j < nz; j++) for (let p = j * w + 1, e = j * w + nx; p < e; p++) add[p] = kdt * (T[p + 1] + T[p - 1] + T[p + w] + T[p - w] - 4 * T[p]);
      for (let i = 0; i <= nx; i++) { edge(i, 0); edge(i, nz); }
      for (let j = 1; j < nz; j++) { edge(0, j); edge(nx, j); }
      if (fixed == null) {
        let out = 0;
        for (let i = 0; i <= nx; i++) {
          const leaves = lossw[i] * (T[top + i] + tm - ta);
          out += leaves; add[top + i] += dt * (sunw[i] - leaves) / (h * h * 0.5 * (i === 0 || i === nx ? 0.5 : 1));
        }
        lost += dt * out;
      } else for (let i = 0; i <= nx; i++) add[top + i] = 0;
      let solid = 0, wet = 0;
      for (let i = 0; i < n; i++) { const e = (H[i] += add[i]); T[i] = e < 0 ? e * irc : e > rl ? (e - rl) * irc : 0; if (e < rl) solid++; if (e > 0) wet++; }
      done++;
      if (first == null && wet) first = done * dt;
      if (all == null && !solid) all = done * dt;
    }
    return done < steps;
  }
  // the state now: temperatures (K), the heat of melting taken up as a share (below 0 in the solid, above 1 in the melt, cut
  // at −1 and 2; the front is where it passes 1/2) and the sums over the block
  function frame() {
    const temp = new Float64Array(n), share = new Float64Array(n);
    let vol = 0, liquid = 0, held = 0, hi = -Infinity, lo = Infinity, surface = -Infinity;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const p = j * w + i, e = H[p], t = tm + above(e), wgt = (i === 0 || i === nx ? 0.5 : 1) * (j === 0 || j === nz ? 0.5 : 1);
      temp[p] = t; share[p] = Math.max(-1, Math.min(2, e / rl));
      vol += wgt; liquid += wgt * Math.max(0, Math.min(1, e / rl)); held += wgt * (e - e0);
      if (t > hi) hi = t; if (t < lo) lo = t; if (j === nz && t > surface) surface = t;
    }
    const latent = liquid * h * h * rl, stored = held * h * h;
    return {t: done * dt, temp, share, melted: liquid / vol, latent, sensible: stored - latent, stored, lost, taken: power * done * dt, hi, lo, surface};
  }
  return {dt, per, steps, frames, power, advance, frame, H, get done() { return done; }, get first() { return first; }, get all() { return all; }, get lost() { return lost; }};
}
// a whole run at once: the frames after every "per" steps, the start included
export function runAll(B, lit, time, o = {}) {
  const r = melting(B, lit, time, o), out = [r.frame()];
  while (r.done < r.steps) { r.advance(r.per); out.push(r.frame()); }
  return {frames: out, dt: r.dt, steps: r.steps, first: r.first, all: r.all, power: r.power};
}

// mean temperature (K) and melted share of every zone of a grid of PARTS × PARTS zones; zone r · PARTS + c, r from the bottom
export function zoneMeans(B, f) {
  const c = B.nx / PARTS, r = B.nz / PARTS, temp = new Float64Array(PARTS * PARTS), melted = new Float64Array(PARTS * PARTS);
  for (let zr = 0; zr < PARTS; zr++) for (let zc = 0; zc < PARTS; zc++) {
    let st = 0, sm = 0, sw = 0;
    for (let j = 0; j <= r; j++) for (let i = 0; i <= c; i++) {
      const p = (zr * r + j) * B.w + zc * c + i, wgt = (i === 0 || i === c ? 0.5 : 1) * (j === 0 || j === r ? 0.5 : 1);
      st += wgt * f.temp[p]; sm += wgt * Math.max(0, Math.min(1, f.share[p])); sw += wgt;
    }
    temp[zr * PARTS + zc] = st / sw; melted[zr * PARTS + zc] = sm / sw;
  }
  return {temp, melted};
}
// The melting front of a frame as a line for the map: pieces of straight lines [x1, y1, x2, y2] in shares of the block (x from
// the left, y from the bottom). The method keeps no front: a node is solid, melted or in between, and a front that runs
// across the mesh would be drawn as a stair. So the melted share of every node (0 to 1) is first averaged with its
// neighbours (weights 1, 2, 1 in both directions, mirrored at the sides), and the line is drawn where this average passes
// one half; along the edges of a cell it is taken as linear. The numbers of the page do not use this line.
export function front(B, share, level = 0.5) {
  const {nx, nz, w} = B, f = Float64Array.from(share, x => Math.max(0, Math.min(1, x))), g = new Float64Array(f.length), s = new Float64Array(f.length), out = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) g[j * w + i] = (f[j * w + (i ? i - 1 : Math.min(1, nx))] + 2 * f[j * w + i] + f[j * w + (i < nx ? i + 1 : Math.max(0, nx - 1))]) / 4;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) s[j * w + i] = (g[(j ? j - 1 : Math.min(1, nz)) * w + i] + 2 * g[j * w + i] + g[(j < nz ? j + 1 : Math.max(0, nz - 1)) * w + i]) / 4;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const p = j * w + i, v = [s[p] - level, s[p + 1] - level, s[p + w + 1] - level, s[p + w] - level];
    const at = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], cut = [];
    for (let e = 0; e < 4; e++) {
      const a = v[e], b = v[(e + 1) % 4];
      if ((a < 0) !== (b < 0)) { const t = a / (a - b), [x0, y0] = at[e], [x1, y1] = at[(e + 1) % 4]; cut.push([(x0 + t * (x1 - x0)) / nx, (y0 + t * (y1 - y0)) / nz]); }
    }
    if (cut.length === 2) out.push([...cut[0], ...cut[1]]);
    else if (cut.length === 4) {                             // a saddle: the middle of the cell decides which corners belong together
      const mid = (v[0] + v[1] + v[2] + v[3]) / 4, pair = (mid < 0) === (v[0] < 0) ? [[0, 1], [2, 3]] : [[0, 3], [1, 2]];
      for (const [a, b] of pair) out.push([...cut[a], ...cut[b]]);
    }
  }
  return out;
}

// ---- exact solutions ----
// The error function: its power series below 2, above it the continued fraction of its complement.
export function erfc(x) {
  if (x < 0) return 2 - erfc(-x);
  if (x < 2) return 1 - erf(x);
  let f = 0; for (let n = 120; n >= 1; n--) f = n / 2 / (x + f);
  return Math.exp(-x * x) / Math.sqrt(Math.PI) / (x + f);
}
export function erf(x) {
  if (x < 0) return -erf(-x);
  if (x >= 2) return 1 - erfc(x);
  let term = x, sum = x;
  for (let n = 1; n < 200 && Math.abs(term) > 1e-17 * Math.abs(sum); n++) { term *= -x * x / n; sum += term / (2 * n + 1); }
  return 2 / Math.sqrt(Math.PI) * sum;
}
// Neumann's solution for a deep layer whose face is held at a temperature from the time 0 on (Carslaw and Jaeger 1959; here in
// the form of Tarzia, arXiv:1406.0552, equations 10 to 17, turned from freezing to melting and with the same properties in
// both phases): the front lies at 2 λ √(α t) below the face, and λ is the root of
//   near · exp(−λ²) / erf λ − far · exp(−λ²) / erfc λ = λ √π
// near = c (T face − Tm) / L for the melt between the face and the front, far = c (Tm − T start) / L for the solid behind it.
export function neumann(near, far = 0) {
  const g = x => near * Math.exp(-x * x) / erf(x) - (far ? far * Math.exp(-x * x) / erfc(x) : 0) - x * Math.sqrt(Math.PI);
  let lo = 1e-12, hi = 1; while (g(hi) > 0) hi *= 2;       // g falls from +∞ to −∞
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (g(mid) > 0) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
// its temperature x metres below the face after t seconds
export function neumannAt(x, t, {face, tm, start, alpha, lam}) {
  const z = x / (2 * Math.sqrt(alpha * t));
  return z < lam ? face - (face - tm) * erf(z) / erf(lam) : start === tm ? tm : start + (tm - start) * erfc(z) / erfc(lam);
}
// When melting begins if the whole upper side is lit: until then the block only conducts heat, and the temperature of its
// surface follows the exact series of Crank (1975, section 4.3.6; absorb.js) with the surroundings at Ta + q / h. Seconds, or
// null if the surface cannot reach the melting temperature. The surface warms steadily, so bisection finds the time.
export function meltStart(B) {
  const need = (B.tm - B.ta) / (B.top - B.ta);
  if (!(need > 0 && need < 1)) return need <= 0 ? 0 : null;
  const at = fo => sheet(B.biot, fo, [1], 2000)[0];
  let lo = 0, hi = 1e-3; while (at(hi) < need) { lo = hi; hi *= 2; }
  for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (at(mid) < need) lo = mid; else hi = mid; }
  return (lo + hi) / 2 * B.time;
}
