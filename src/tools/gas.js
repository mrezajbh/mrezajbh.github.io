// The model of the page "Gas compression".
// Properties of pure gases from their reference equations of state. Such an equation gives the Helmholtz energy
// a(T, rho) = R T (alpha0 + alphar) with tau = Tr / T and delta = rho / rhor: alpha0 is the ideal gas, alphar the rest.
// Every other property is a derivative of alpha. The derivatives are written out below (plain calculus) and
// tests/checks.mjs compares the results with the program CoolProp.
// The coefficients come from assets/data/gas-eos.json (tests/reference/coolprop_gases.py copies them from CoolProp).
// Units: K, Pa, mol/m3, J/mol and J/(mol K) for a gas; J/kg for the compressor.
const {log: LN, exp: EXP, abs: ABS} = Math;

// g: one gas of gas-eos.json. ideal = true leaves alphar out: the ideal gas with the same heat capacity.
export function gas(g, ideal = false) {
  const {R, M, Tr, rhor, Tc} = g, H = {};
  // alpha0, alphar and their derivatives by tau (t) and delta (d) at a temperature and a density
  function helm(T, rho) {
    const tau = Tr / T, del = rho / rhor, lt = LN(tau), ld = LN(del);
    let a0 = ld + g.lead[0] + g.lead[1] * tau + g.logtau * lt, a0t = g.lead[1] + g.logtau / tau, a0tt = -g.logtau / (tau * tau);
    for (const [n, t] of g.pe) { const e = EXP(-t * tau), u = 1 - e; a0 += n * LN(u); a0t += n * t * e / u; a0tt -= n * t * t * e / (u * u); }
    for (const [n, t] of g.pw) { const f = n * EXP(t * lt); a0 += f; a0t += t * f / tau; a0tt += t * (t - 1) * f / (tau * tau); }
    let ar = 0, ad = 0, at = 0, add = 0, adt = 0, att = 0;
    if (!ideal) {
      // n delta^d tau^t exp(-delta^l), without the exponential where l = 0. k = d - l delta^l.
      for (const [n, d, t, l] of g.power) {
        let f = n * EXP(d * ld + t * lt), k = d, x = 0;
        if (l) { const dl = EXP(l * ld); f *= EXP(-dl); k = d - l * dl; x = l * l * dl; }
        ar += f; ad += f * k / del; at += f * t / tau;
        add += f * (k * (k - 1) - x) / (del * del); adt += f * k * t / (del * tau); att += f * t * (t - 1) / (tau * tau);
      }
      // n delta^d tau^t exp(-eta (delta - epsilon)^2 - beta (tau - gamma)^2)
      for (const [n, d, t, eta, eps, beta, gam] of g.gauss) {
        const f = n * EXP(d * ld + t * lt - eta * (del - eps) ** 2 - beta * (tau - gam) ** 2), a = d / del - 2 * eta * (del - eps), b = t / tau - 2 * beta * (tau - gam);
        ar += f; ad += f * a; at += f * b;
        add += f * (a * a - d / (del * del) - 2 * eta); adt += f * a * b; att += f * (b * b - t / (tau * tau) - 2 * beta);
      }
      // n delta D^b psi with psi = exp(-C (delta - 1)^2 - D (tau - 1)^2), D = theta^2 + B ((delta - 1)^2)^a and
      // theta = (1 - tau) + A ((delta - 1)^2)^(1 / (2 beta)): the terms for the critical region of carbon dioxide
      for (const [n, a, b, beta, A, B, C, D] of g.nonan) {
        const d1 = del - 1, t1 = tau - 1, d2 = d1 * d1, m = 1 / (2 * beta) - 1;
        const wm = d2 > 0 ? d2 ** m : 0, wa = d2 > 0 ? d2 ** (a - 1) : 0;                 // (d1^2)^m and (d1^2)^(a - 1)
        const th = -t1 + A * wm * d2, Dl = th * th + B * wa * d2;
        if (!(Dl > 0)) continue;                                                           // the critical point itself, where the term is 0
        const thd = A / beta * d1 * wm;                                                    // d theta / d delta
        const Dd = 2 * th * thd + 2 * a * B * d1 * wa, Dt = -2 * th;
        const Ddd = 2 * thd * thd + 2 * th * A / beta * (1 / beta - 1) * wm + 2 * a * B * (2 * a - 1) * wa, Ddt = -2 * thd, Dtt = 2;
        const P = Dl ** b, P1 = b * P / Dl, P2 = (b - 1) * P1 / Dl;                        // D^b, b D^(b-1), b (b-1) D^(b-2)
        const Pd = P1 * Dd, Pt = P1 * Dt, Pdd = P1 * Ddd + P2 * Dd * Dd, Pdt = P1 * Ddt + P2 * Dd * Dt, Ptt = P1 * Dtt + P2 * Dt * Dt;
        const psi = EXP(-C * d2 - D * t1 * t1), sd = -2 * C * d1 * psi, st = -2 * D * t1 * psi;
        const sdd = 2 * C * (2 * C * d2 - 1) * psi, sdt = 4 * C * D * d1 * t1 * psi, stt = 2 * D * (2 * D * t1 * t1 - 1) * psi;
        const Q = P * psi, Qd = Pd * psi + P * sd, Qt = Pt * psi + P * st;
        const Qdd = Pdd * psi + 2 * Pd * sd + P * sdd, Qdt = Pdt * psi + Pd * st + Pt * sd + P * sdt, Qtt = Ptt * psi + 2 * Pt * st + P * stt;
        ar += n * del * Q; ad += n * (Q + del * Qd); at += n * del * Qt;
        add += n * (2 * Qd + del * Qdd); adt += n * (Qt + del * Qdt); att += n * del * Qtt;
      }
    }
    H.a0 = a0; H.a0t = a0t; H.a0tt = a0tt; H.ar = ar; H.ad = ad; H.at = at; H.add = add; H.adt = adt; H.att = att;
    return H;
  }
  // every property at the temperature and the density that helm was last called with
  function props(T, rho) {
    const tau = Tr / T, del = rho / rhor, Z = 1 + del * H.ad;
    const dpdrho = R * T * (1 + 2 * del * H.ad + del * del * H.add), dpdT = rho * R * (Z - del * tau * H.adt), cv = -R * tau * tau * (H.a0tt + H.att);
    return {T, rho, p: rho * R * T * Z, Z, h: R * T * (1 + tau * (H.a0t + H.at) + del * H.ad), s: R * (tau * (H.a0t + H.at) - H.a0 - H.ar),
      cv, cp: cv + T * dpdT * dpdT / (rho * rho * dpdrho), dpdrho};
  }
  const at = (T, rho) => { helm(T, rho); return props(T, rho); };
  // below the critical temperature: the vapour pressure and the density of the saturated vapour (short equations, carbon dioxide only)
  const short = (a, T) => a.value * EXP(a.Tr / T * a.n.reduce((sum, n, i) => sum + n * (1 - T / a.Tr) ** a.t[i], 0));
  const vapourPressure = T => (g.sat && T < Tc ? short(g.sat.ps, T) : null);

  // The gas at a temperature and a pressure. Above the critical temperature the pressure rises with the density along the whole
  // isotherm, so there is one answer. Below it the gas exists only under the vapour pressure: null is returned where a liquid would form.
  // Newton's method, kept between a density that gives too little pressure and one that gives too much.
  function state(T, p, guess) {
    let lo = 0, hi = Infinity;
    if (!ideal && T < Tc) { if (!g.sat || p > 0.999 * short(g.sat.ps, T)) return null; hi = 1.001 * short(g.sat.rhov, T); }
    let rho = guess > lo && guess < hi ? guess : Math.min(p / (R * T), 0.9 * hi);
    for (let i = 0; i < 200; i++) {
      helm(T, rho);
      const del = rho / rhor, f = rho * R * T * (1 + del * H.ad) - p, slope = R * T * (1 + 2 * del * H.ad + del * del * H.add);
      if (ABS(f) <= 1e-13 * p) return props(T, rho);
      if (f > 0) hi = rho; else lo = rho;
      let next = slope > 0 ? rho - f / slope : NaN;
      if (!(next > lo && next < hi)) next = hi === Infinity ? 2 * rho : (lo + hi) / 2;
      if (ABS(next - rho) <= 4e-16 * rho) break;
      rho = next;
    }
    return at(T, rho);
  }
  // The temperature at which the entropy (key "s") or the enthalpy (key "h") has a given value at the pressure p. Both rise with the
  // temperature at constant pressure (their slopes are cp / T and cp), so Newton's step is kept between a temperature that is too low
  // and one that is too high. lo: a temperature known to be too low. null if the answer lies above the range of the equation of state.
  function findT(p, key, value, T0, lo) {
    let hi = Infinity, T = Math.min(Math.max(T0, lo), g.Tmax), rho, last;
    for (let i = 0; i < 200; i++) {
      const st = state(T, p, rho && rho * last / T); let next = NaN;      // the density of the last step, at the new temperature as for an ideal gas
      if (!st) lo = T;                                                     // a liquid: the temperature looked for is higher
      else {
        const f = st[key] - value; rho = st.rho; last = T;
        next = T - f / (key === "s" ? st.cp / T : st.cp);
        if (ABS(next - T) <= 1e-12 * T && next <= g.Tmax) return state(next, p, rho * T / next) || st;   // the steps square their error: this one ends at the rounding
        if (f > 0) hi = T; else lo = T;
      }
      if (!(next > lo && next < hi)) next = hi === Infinity ? 1.2 * lo : (lo + hi) / 2;
      if (next > g.Tmax) { if (lo >= g.Tmax) return null; next = g.Tmax; }
      T = next;
    }
    return state(T, p, rho && rho * last / T);
  }
  return {g, R, M, ideal, at, state, findT, vapourPressure};
}

// One stage: the gas enters in the state "inlet" and leaves at the pressure p2. eta: isentropic efficiency of the stage.
// First the outlet with the entropy of the inlet, then the real outlet: the work is the isentropic work divided by eta.
export function stage(G, inlet, p2, eta) {
  const first = inlet.T * (p2 / inlet.p) ** (G.R / inlet.cp);     // where the search starts: an ideal gas with the heat capacity of the inlet
  const same = G.findT(p2, "s", inlet.s, first, inlet.T);
  if (!same) return null;
  const h2 = inlet.h + (same.h - inlet.h) / eta, out = eta === 1 ? same : G.findT(p2, "h", h2, inlet.T + (same.T - inlet.T) / eta, same.T);
  return out && {isentropic: same, out, work: (out.h - inlet.h) / G.M};
}

// A compressor of N stages with the same pressure ratio. After every stage a cooler brings the gas to the temperature Tcool
// at the pressure of the stage, if the gas is hotter than that. Pressures in Pa, temperatures in K.
// Returns the stages, the work and the heat given off per kg, and the least work that the second law allows between the same inlet
// and delivered states when heat can only be given off at Tcool: (h2 - h1) - Tcool (s2 - s1).
// Where a liquid would form, or a stage would leave the range of the equation of state, {error: "liquid" or "hot"} says so.
export const T_LOW = 273.15;      // K: the page and its checks start at 0 °C
export function compressor(G, {p1, p2, T1, Tcool, stages: N, eta}) {
  if (!(p1 > 0 && p2 > p1 && p2 <= G.g.pmax)) throw new RangeError("pressures: the outlet above the inlet, and at most the highest pressure of the equation of state");
  if (!(T1 >= T_LOW && T1 <= G.g.Tmax && Tcool >= T_LOW && Tcool <= G.g.Tmax)) throw new RangeError("temperatures: from 273.15 K to the upper temperature of the equation of state");
  if (!(Number.isInteger(N) && N >= 1)) throw new RangeError("stages: a whole number from 1");
  if (!(eta > 0 && eta <= 1)) throw new RangeError("isentropic efficiency: above 0 and at most 1");
  const ratio = (p2 / p1) ** (1 / N), rows = [];
  let now = G.state(T1, p1);
  if (!now) return {error: "liquid", T: T1, p: p1, stage: 0, vapourPressure: G.vapourPressure(T1)};
  const first = now; let work = 0, heat = 0;
  for (let k = 1; k <= N; k++) {
    const p = k === N ? p2 : p1 * ratio ** k, s = stage(G, now, p, eta);
    if (!s) return {error: "hot", stage: k, limit: G.g.Tmax};
    let cooled = s.out;
    if (s.out.T > Tcool) { cooled = G.state(Tcool, p, s.out.rho); if (!cooled) return {error: "liquid", T: Tcool, p, stage: k, vapourPressure: G.vapourPressure(Tcool)}; }
    const q = (s.out.h - cooled.h) / G.M;
    rows.push({inlet: now, isentropic: s.isentropic, out: s.out, cooled, work: s.work, heat: q});
    work += s.work; heat += q; now = cooled;
  }
  return {rows, ratio, work, heat, first, last: now, least: ((now.h - first.h) - Tcool * (now.s - first.s)) / G.M};
}
