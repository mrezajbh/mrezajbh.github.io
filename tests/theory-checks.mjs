// Checks of the page of the theory (assets/js/theory) for the table on game-theory.html; tests/checks.mjs stores them with the others.
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {gas, balance, per100, field, Swarm} from "../assets/js/theory/electron.js";
import {dG, FORM, S as entropy} from "../assets/js/theory/gibbs.js";
import {RACE, share} from "../assets/js/theory/limits.js";
import {calm} from "../assets/js/theory/dilemma.js";
import * as T from "../assets/js/theory/tree.js";
const json = p => JSON.parse(fs.readFileSync(fileURLToPath(new URL(p, import.meta.url)), "utf8"));
export const CROSS = json("../assets/data/electrons.json"), DATA = json("../assets/data/theory.json"), BEST = json("../assets/data/game-plasma.json").with.g;
export const MIX = {N2: {N2: 1}, air: {N2: .79, O2: .21}, O2: {O2: 1}};
const pct = (x, k = 1) => `${(100 * x).toFixed(k)}%`;
// speeds computed for nitrogen against the measured ones: relative differences, one for each field
export const speeds = () => { const g = gas(CROSS, MIX.N2); return DATA.measured.map(([td, w]) => [td, balance(g, td, {n: 300, T: 293}).drift / w - 1]); };
// the field (Td) at which an electron in air is caught as often as it makes a new one
export const evens = mix => { const g = gas(CROSS, mix); let a = 60, b = 250; for (let i = 0; i < 24; i++) { const m = (a + b) / 2, r = balance(g, m, {n: 300}); r.made > r.caught ? b = m : a = m; } return (a + b) / 2; };
// the same electrons one by one, with dice. push: how many times more often than in the real gas an electron bounces without losing energy
export const thrown = (name, td, looks = 9e6, push = 1) => {
  const C = structuredClone(CROSS); for (const k in MIX[name]) C[k].all = [C[k].all[0], C[k].all[1].map(x => x * push)];
  const g = gas(C, MIX[name]), s = new Swarm(g, td, {n: 300, seed: 5}); for (let i = 0; i < 1500; i++) s.run(2); s.clear(); while (s.look < looks) s.run(20);
  return {dice: s.read(), sum: balance(g, td, {n: 500})};
};
// every equation of "Open a number" in all decades of two Denmarks
export function equations() {
  let n = 0, worst = 0, decades = 0;
  const walk = x => { if (!x.how) return; n++; worst = Math.max(worst, Math.abs(T.together(x) - x.v) / Math.max(1e-9, Math.abs(x.v))); for (const y of x.p) walk(Array.isArray(y) ? y[1] : y); };
  for (const g of [null, BEST]) for (const c of T.decades(g)) { decades++; for (const k in T.ROOTS) { const x = T.ROOTS[k].f(c); worst = Math.max(worst, Math.abs(x.v - T.ROOTS[k].v(c)) / Math.max(1e-9, Math.abs(x.v))); walk(x); } }
  return {n, worst, decades};
}
export function theoryChecks() {
  const v = speeds(), top = Math.max(...v.map(x => Math.abs(x[1]))), mean = v.reduce((a, x) => a + Math.abs(x[1]), 0) / v.length;
  const o = gas(CROSS, MIX.O2), py = json("data/electrons.json").rows.map(([td, m, w, s, q]) => { const r = balance(o, td, {n: 400}); return [r.mean / m - 1, r.drift / w - 1, per100(o, r, 3) / s - 1, r.made / r.caught / q - 1]; }), far = Math.max(...py.map(r => Math.max(...r.slice(0, 3).map(Math.abs))));
  const real = thrown("N2", 100, 6e6), often = thrown("N2", 100 * Math.sqrt(30), 2e7, 30), off = x => [x.dice.mean / x.sum.mean - 1, x.dice.drift / x.sum.drift - 1], dice = Math.max(...off(often).map(Math.abs));
  const kv = field(evens(MIX.air)) / 1e5, hi = Math.max(...RACE.flatMap(m => DATA.race[m.id].filter(x => x != null).map(x => share(m, x)))), eq = equations();
  // liquid water from the heat of formation and the entropy that NIST prints, with the entropies of the two gases
  const nist = 285.83 + 298.15 * (69.95 - entropy("H2", 298.15) - entropy("O2", 298.15) / 2) / 1000, w = Math.abs(dG(FORM.water));
  const c90 = calm(.9), c50 = calm(.5), c10 = calm(.1), wrong = c90.found.filter(x => { const s = x.reduce((a, b) => a + b, 0); return !(s === 0 || s === 120 && Math.max(...x) <= 36); }).length + Math.abs(c50.found.length - 2) + Math.abs(c10.found.length - 1);
  return [
    {id: "speed", what: `Speed of electrons in nitrogen, ${v[0][0]} to ${v[v.length - 1][0]} Td`, against: `${v.length} speeds measured by Casey et al. (2019), table I`, href: "https://arxiv.org/pdf/1904.06671", value: top, limit: .1, result: `mean difference ${pct(mean)}, largest ${pct(top)}. The authors say that programs of this kind come out a little above their values.`},
    {id: "air", what: "Field at which air makes as many electrons as it catches", against: "28.7 kV/cm at 1 atm, after Morrow and Lowke in Cai et al. (2018)", href: "https://par.nsf.gov/servlets/purl/10095068", value: Math.abs(kv / 28.7 - 1), limit: .03, result: `${kv.toFixed(1)} kV/cm at 20 °C`},
    {id: "python", what: "Energy, speed and splitting of electrons in oxygen, 20 to 300 Td", against: "a second program of my own, written separately in Python", value: far, limit: .005, result: `largest difference ${pct(far, 2)} in ${py.length} fields`},
    {id: "dice", what: "The balance of all electrons in nitrogen, which has two terms", against: "300 electrons that fly one by one, with dice (Skullerud 1968)", href: "https://doi.org/10.1088/0022-3727/1/11/423", value: dice, limit: .025, result: `with 30 times as many bounces, where two terms are exact, energy and speed agree within ${pct(dice)}, the noise of the dice. In the real gas at 100 Td the energy of the balance is ${pct(off(real)[0], 0)} lower: the price of having only two terms.`},
    {id: "water", what: "Least work to split a mol of water", against: "heat of formation and entropy of liquid water in the NIST Chemistry WebBook", href: "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2", value: Math.abs(w - nist), limit: .02, result: `${w.toFixed(2)} kJ`},
    {id: "limits", what: "All machines in all decades", against: "their limit of nature: none may pass it", value: hi, limit: 1, result: `the best comes to ${pct(hi, 0)} of its limit`},
    {id: "calm", what: "States of the game of six in which nobody gains by changing alone", against: "Milinski et al. (2008): with 90% danger every way that fills the pot exactly and asks nobody for more than €36", href: "https://doi.org/10.1073/pnas.0709546105", value: wrong, limit: 0, result: `all ${c90.ways.toLocaleString("en-US")} ways tried: ${c90.found.length.toLocaleString("en-US")} at 90%, ${c50.found.length} at 50%, ${c10.found.length} at 10%, each with the empty pot`},
    {id: "tree", what: "The equations of “Open a number”", against: `the engine of the game, in ${eq.decades} decades of the real Denmark and of the best game`, value: eq.worst, limit: 1e-9, result: `${eq.n} equations, largest difference ${eq.worst.toExponential(0)} of the value`},
  ];
}
