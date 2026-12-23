// The highest yield of methanol that CO2 + 3 H2 = CH3OH + H2O alone allows, for ideal gases.
// It is the extent of reaction at which the reaction quotient reaches the equilibrium constant.
// th is the object "thermo" of assets/data/co2-methanol.json: for each of the four species the seven coefficients
// of its NASA polynomial from 200 to 1000 K, and the standard pressure P0 in bar.
// The lines of the methanol chart of literature.html come from the same polynomials.
const NU = {CO2: -1, H2: -3, CH3OH: 1, H2O: 1};

// standard Gibbs energy of a species over RT: enthalpy over RT minus entropy over R
export function gRT(a, T) {
  const h = a[0] + a[1] * T / 2 + a[2] * T ** 2 / 3 + a[3] * T ** 3 / 4 + a[4] * T ** 4 / 5 + a[5] / T;
  const s = a[0] * Math.log(T) + a[1] * T + a[2] * T ** 2 / 2 + a[3] * T ** 3 / 3 + a[4] * T ** 4 / 4 + a[6];
  return h - s;
}

// natural logarithm of the equilibrium constant of the reaction at T (K), with the standard pressure P0
export const lnK = (th, T) => -Object.entries(NU).reduce((g, [k, nu]) => g + nu * gRT(th.sp[k], T), 0);

// T in K, p in bar, h: mol of H2 per mol of CO2 in the feed.
// Returns mol of methanol per mol of CO2 fed, or NaN outside the range of the polynomials.
export function limit(th, T, p, h) {
  if (!(T >= th.T[0] && T <= th.T[1] && p > 0 && h > 0)) return NaN;
  const K = Math.exp(lnK(th, T));
  let lo = 0, hi = Math.min(1, h / 3);
  for (let i = 0; i < 80; i++) {
    const x = (lo + hi) / 2, n = 1 + h - 2 * x;             // n: mol of gas per mol of CO2 fed at the extent x
    const Q = (x / n) ** 2 / ((1 - x) / n * ((h - 3 * x) / n) ** 3) * (th.P0 / p) ** 2;
    if (Q < K) lo = x; else hi = x;
  }
  return lo;
}
