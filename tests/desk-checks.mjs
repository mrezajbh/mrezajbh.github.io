// Checks of the engineer's desk (src/desk/math.js) for the table on game-desk.html; tests/checks.mjs stores them with the others.
import * as M from "../src/desk/math.js";
export function deskChecks() {
  const a = Array.from({length: 5001}, (_, i) => i / 10000), best = a.reduce((b, x) => (M.wind({v: 8, D: 100, a: x}).cp > M.wind({v: 8, D: 100, a: b}).cp ? x : b), 0), top = M.wind({v: 8, D: 100, a: best}).cp;
  // [steam °C, cold end °C, limit of Carnot, engine at full power] as printed for three stations
  const st = [[565, 25, .64, .40], [300, 25, .48, .28], [250, 80, .33, .178]], off = Math.max(...st.flatMap(([hot, cold, c, f]) => { const e = M.engine({hot, cold}); return [Math.abs(e.carnot - c), Math.abs(e.full - f)]; }));
  const steam = M.cell({T: 800, U: 1.3}), house = M.air({x: 4e-4, take: .5, good: 1}).mol, hess = Math.abs(M.DH.co2 - M.DH.h2 - M.DH.shift);
  return [
    {id: "betz", what: "The most that a rotor can take from the wind", against: "the limit of Betz, 16/27, where the air leaves with a third of its speed", href: "https://arxiv.org/pdf/2201.00181", value: Math.abs(top - 16 / 27), limit: 1e-7, result: `${(100 * top).toFixed(2)}% at ${best.toFixed(3)}, searched in 5,001 steps`},
    {id: "engines", what: "Limit of Carnot and engine at full power for three stations", against: "the values printed for West Thurrock, CANDU and Larderello after Curzon and Ahlborn", href: "https://en.wikipedia.org/wiki/Endoreversible_thermodynamics", value: off, limit: .0051, result: `largest difference ${(100 * off).toFixed(1)} points; the values are printed with two digits`},
    {id: "neutral", what: "Neutral voltage of steam electrolysis at 800 °C", against: "1.29 V in Hauch et al. (2020)", href: "https://doi.org/10.1126/science.aba6118", value: Math.abs(steam.neutral - 1.29), limit: .005, result: `${steam.neutral.toFixed(3)} V`},
    {id: "least", what: "Fall of the least voltage from water at 25 °C to steam at 800 °C", against: "20 to 30% in Hauch et al. (2020)", href: "https://doi.org/10.1126/science.aba6118", value: Math.abs(1 - steam.least / M.cell({T: 25, U: 1.3}).least - .25), limit: .05, result: `${(100 * (1 - steam.least / M.cell({T: 25, U: 1.3}).least)).toFixed(1)}%`},
    {id: "house", what: "Least work to take half of the CO2 out of air with 400 ppm", against: "about 20 kJ for each mol in House et al. (2011)", href: "https://doi.org/10.1073/pnas.1012253108", value: Math.abs(house - 20), limit: .1, result: `${house.toFixed(1)} kJ for each mol`},
    {id: "hess", what: "Two ways from CO2 to CO", against: "the law of Hess: splitting CO2 takes the same heat as splitting steam and the reverse shift reaction together", value: hess, limit: 1e-9, result: `${M.DH.co2.toFixed(1)} = ${M.DH.h2.toFixed(1)} + ${M.DH.shift.toFixed(1)} kJ for each mol`},
  ];
}
