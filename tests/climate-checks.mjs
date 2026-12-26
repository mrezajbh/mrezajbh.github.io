// Checks of the climate model of the game (assets/js/game/climate.js): against the Python package fair, and against two results of climate science that it was not made for. Used by game-checks.mjs and climate.test.mjs
import {readFileSync} from "node:fs";
import * as C from "../assets/js/game/climate.js";
const read = p => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8"));
let S = null;
export const sets = () => S = S || C.unpack(read("../assets/data/game-climate.json"));
// the largest difference to the Python package, on a made path up and down (tests/reference/fair_climate.py), ten sets of parameters, 41 years
export function fairDifference() {
  const R = read("./data/climate-fair.json"), Y = Array.from({length: R.years.at(-1) - 1749}, (_, i) => 1750 + i), em = {}, out = {};
  for (const g of ["co2", "ch4", "n2o", "f"]) { const a = R.at_start[g], b = R.most[g], c = R.then[g]; em[g] = Y.map(y => y <= 2025 ? a + (b - a) * ((y - 1750) / 275) ** 2 : y <= 2100 ? b + (c - b) * (y - 2025) / 75 : y <= 2150 ? c : a); }
  R.sets.forEach((k, j) => { const o = C.run(sets()[k], em); for (const q of ["t", "ppm", "ch4", "n2o", "up"]) R.years.forEach((y, i) => { out[q] = Math.max(out[q] || 0, Math.abs(o[q][y - 1750] - R[q][i][j])); }); });
  return {...out, sets: R.sets.length, years: R.years.length};
}
// CO2 alone, the same amount each year for 100 years until 1,000 billion tonnes of carbon are given off (3,667 billion tonnes of CO2), then nothing: how the warming goes on, and how much it was
export function stopped() {
  const n = 160, all = 3667, e = {co2: Array.from({length: n}, (_, i) => i < 100 ? all / 100 : 0), ch4: Array(n).fill(26.62406681), n2o: Array(n).fill(.999096312), f: Array(n).fill(0)};
  const z = sets().map(p => { const o = C.run(p, e); return [o.t[99], o.t[149] - o.t[99]]; }), d = z.map(x => x[1]);
  return {mean: d.reduce((a, b) => a + b, 0) / d.length, low: C.share(d, .05), high: C.share(d, .95), tcre: [.17, .5, .83].map(q => C.share(z.map(x => x[0] / (all / 1000)), q))};
}
