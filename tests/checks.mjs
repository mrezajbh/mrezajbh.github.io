// The numbers of the "Checks" table of every tool page, and of the limit lines of the methanol chart of literature.html.
// Each check compares a model of src/tools, src/bench or assets/js/methanol-limit.js with something outside it:
// another program, a published table or a balance that must close.
//   node tests/checks.mjs            prints the checks
//   node tests/checks.mjs --write    stores them in assets/data/checks.json, from where the pages take them
// tests/*.test.mjs fail if a value is over its limit or if the stored file no longer matches.
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {equilibrium, reaction, gRT, R, P_REF} from "../src/tools/equilibrium.js";
import {SPECIES} from "../src/tools/thermo.js";
import {annuity, levelized, synthesis, fromTable, chain, ammoniaNeeds, methanolNeeds, methanolChain, LHV_H2, LHV_NH3} from "../src/tools/cost.js";
import {gas, stage, compressor} from "../src/tools/gas.js";
import {limit as methanolLimit} from "../assets/js/methanol-limit.js";
import * as B from "../src/bench/models.js";
import {DH_REV} from "../src/bench/units.js";
import {TURB, DK1} from "../src/bench/measured.js";
import {gameChecks} from "./game-checks.mjs";
import {deskChecks} from "./desk-checks.mjs";
import {theoryChecks} from "./theory-checks.mjs";
import {chipChecks, absorbChecks, meltChecks} from "./transport-checks.mjs";

const here = f => fileURLToPath(new URL(f, import.meta.url));
const json = f => JSON.parse(fs.readFileSync(here(f), "utf8"));
const sci = v => { if (v === 0) return "0"; const e = Math.floor(Math.log10(v)), m = (v / 10 ** e).toFixed(1); return e > -4 ? String(+v.toPrecision(2)) : `${m} · 10^${e}`; };
const num = v => v.toLocaleString("en-US");

// a seeded random number generator (mulberry32), so that every run draws the same numbers
function random(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function gibbs(names, n, T, p) {
  const N = names.reduce((t, k, i) => t + (SPECIES[k].solid ? 0 : n[i]), 0);
  return names.reduce((t, k, i) => { const s = SPECIES[k]; if (!(n[i] > 0)) return t;
    const g = gRT(k, T) + (s.solid ? s.M / 1000 / s.rho * (p - P_REF) * 1e5 / (R * T) : Math.log(p / P_REF) + Math.log(n[i] / N)); return t + n[i] * g; }, 0);
}

export function equilibriumChecks() {
  const ref = json("./data/equilibrium-cantera.json"), janaf = json("./data/janaf.json"), rnd = random(11);
  let worst = 0, balance = 0, lower = 0, tried = 0, failed = 0;
  for (const [system, T, p, feed, nRef] of ref.states) {
    const species = ref.systems[system], r = equilibrium({T, p, feed, species});
    if (!r.converged) failed++;
    const total = nRef.reduce((a, b) => a + b, 0);
    species.forEach((k, i) => { worst = Math.max(worst, Math.abs(r.n[k] - nRef[i]) / total); });
    // element balance of the result against the feed
    for (const el of r.elements) {
      const inn = Object.entries(feed).reduce((t, [k, v]) => t + v * (SPECIES[k].el[el] || 0), 0);
      const out = r.species.reduce((t, k) => t + r.n[k] * (SPECIES[k].el[el] || 0), 0);
      balance = Math.max(balance, Math.abs(out - inn) / inn);
    }
    // the Gibbs energy of neighbours that keep the element balances: a step along a reaction between species that are present
    const names = r.species.filter(k => r.n[k] > 1e-9 * total), n = names.map(k => r.n[k]), G = gibbs(names, n, T, p);
    for (let trial = 0; trial < 20 && names.length > r.elements.length; trial++) {
      const d = nullVector(names, r.elements, rnd); if (!d) break;
      const reach = Math.min(...d.map((x, i) => (x < 0 ? -n[i] / x : Infinity)));
      for (const sign of [1, -1]) { const back = sign < 0 ? Math.min(...d.map((x, i) => (x > 0 ? n[i] / x : Infinity))) : reach;
        const n2 = n.map((x, i) => x + sign * 0.01 * back * d[i]); tried++;
        if (gibbs(names, n2, T, p) < G - 1e-12 * Math.abs(G)) lower++; }
    }
  }
  const kf = {CO2: {"C(gr)": -1, O2: -1, CO2: 1}, CO: {"C(gr)": -1, O2: -0.5, CO: 1}, H2O: {H2: -1, O2: -0.5, H2O: 1}, NH3: {N2: -0.5, H2: -1.5, NH3: 1}, CH4: {"C(gr)": -1, H2: -2, CH4: 1}};
  const dev = (k, rows) => rows.reduce((m, [T, , , log]) => { const r = reaction(kf[k], T); return Math.max(m, Math.abs((r.lnK + r.dn * Math.log(P_REF / janaf.pressure_bar)) / Math.LN10 - log)); }, 0);
  const four = ["CO2", "CO", "H2O", "NH3"], rows = k => janaf.species[k].rows;
  const dFour = Math.max(...four.map(k => dev(k, rows(k)))), dLow = dev("CH4", rows("CH4").filter(r => r[0] <= 1000)), dHigh = dev("CH4", rows("CH4"));
  const Ts = ref.states.map(s => s[1]), ps = ref.states.map(s => s[2]);
  const meoh = equilibrium({T: 523.15, p: 70, feed: {CO2: 1, H2: 3}, species: ["CO2", "H2", "CH3OH", "H2O"]}), tool = 100 * (1 - meoh.n.CO2);
  return [
    {id: "cantera", what: "Amounts at equilibrium", against: `Cantera ${ref.cantera} with the same data: ${num(ref.states.length)} states of ${Object.keys(ref.systems).length} systems, ${Math.round(Math.min(...Ts) / 100) * 100} to ${num(Math.round(Math.max(...Ts) / 100) * 100)} K, ${+Math.min(...ps).toPrecision(1)} to ${+Math.max(...ps).toPrecision(1)} bar`,
      href: "https://cantera.org", value: worst, limit: 1e-8, result: `largest difference ${sci(worst)} mol per mol of mixture`, extra: {states: ref.states.length, notConverged: failed}},
    {id: "elements", what: "Element balance", against: "atoms in the feed, in the same states", value: balance, limit: 1e-10, result: `largest error ${sci(balance)} of the amount of an element`},
    {id: "gibbs", what: "Minimum of the Gibbs energy", against: `${num(tried)} neighbouring mixtures that keep the element balances`, value: lower, limit: 0, result: lower ? `${lower} of them have a lower Gibbs energy` : "none has a lower Gibbs energy"},
    {id: "janaf", what: "Formation constants of CO2, CO, H2O and NH3", against: "NIST-JANAF tables, 298 to 3,000 K (NH3 to 2,000 K)", href: "https://janaf.nist.gov", value: dFour, limit: 0.01, result: `log10 K within ${dFour.toFixed(3)}`},
    {id: "janaf-ch4", what: "Formation constant of CH4", against: "NIST-JANAF table, 298 to 3,000 K", href: janaf.species.CH4.table, value: dHigh, limit: 0.12, result: `log10 K within ${dLow.toFixed(3)} up to 1,000 K and within ${dHigh.toFixed(2)} up to 3,000 K`, extra: {to1000K: dLow}},
    {id: "cui", what: "Methanol from CO2 alone at 250 °C, 70 bar and 3 H2 per CO2", against: "Cui and Kær (2019), with a real-gas equation: 26% conversion", href: "https://doi.org/10.1021/acs.iecr.9b01312", value: Math.abs(tool - 26), limit: 1, result: `${tool.toFixed(1)}% conversion with ideal gases`, extra: {tool}},
  ];
}

// The plant explorer shows stored runs of my ammonia sizing model (Python, on GitHub). Its checks compare the stored
// numbers with the published notebook and with each other.
const NOTEBOOK = {first: {30: [791.74, 772.04], 5: [834.70, 814.78]}, p692: {30: [1133.75, 1085.76]}, p1886: {30: [1396.49, 1377.19]}};   // cost and lower bound per tonne in Untitled104.ipynb
export function plantChecks() {
  const A = json("../assets/data/ammonia-plant.json"), runs = A.sets.flatMap(s => A.days.map(d => [s.id, d, A.runs[s.id][d]]));
  let book = 0, cases = 0, ratio = 0, parts = 0, daily = 0, broken = 0, rises = 0, steps = 0, dearer = 0, worst = null;
  for (const [s, byDay] of Object.entries(NOTEBOOK)) for (const [d, [cost, bound]] of Object.entries(byDay)) { cases++; book = Math.max(book, Math.abs(A.runs[s][d].cost - cost), Math.abs(A.runs[s][d].bound - bound)); }
  for (const [s, d, r] of runs) {
    ratio = Math.max(ratio, Math.abs(1e6 * r.yearly / r.ammonia / r.cost - 1));
    parts = Math.max(parts, Math.abs(r.parts.reduce((a, b) => a + b, 0) / r.yearly - 1));
    const year = json(`../assets/data/ammonia-plant/${s}-${d}.json`);
    daily = Math.max(daily, Math.abs(year.ammonia.reduce((a, b) => a + b, 0) / r.ammonia - 1));
    if (r.bound > r.cost || r.ammonia < r.minimum - 1 || r.minimum !== 1500 * (365 - d) || r.below > 24 * d || year.ammonia.some(v => v > 1500) || year.ammonia.filter(v => v < 1500).length > d) broken++;
  }
  // a plant that keeps the rules with fewer days below full output keeps them with more days too
  for (const s of A.sets) A.days.slice(1).forEach((d, i) => { const a = A.runs[s.id][A.days[i]], b = A.runs[s.id][d]; steps++;
    if (b.bound > a.bound) rises++;
    if (b.cost > a.cost) { dearer++; if (!worst || b.cost / a.cost > worst.ratio) worst = {ratio: b.cost / a.cost, set: s, days: [A.days[i], d], cost: [a.cost, b.cost]}; } });
  const n = runs.length;
  return [
    {id: "notebook", what: `Cost and lower bound of the ${cases} cases that are also in my notebook`, against: "the corrected notebook on GitHub", href: "https://github.com/mrezajbh/mrezajbh/blob/main/Untitled104.ipynb", value: book, limit: 0.01, result: `the same to the cent per tonne (largest difference ${book.toFixed(3)})`},
    {id: "ratio", what: "Cost per tonne", against: `yearly cost divided by the ammonia of the year, in all ${n} runs`, value: ratio, limit: 1e-5, result: `largest difference ${sci(ratio)} of the cost`},
    {id: "parts", what: "Parts of the cost", against: `their sum against the yearly cost, in all ${n} runs`, value: parts, limit: 1e-5, result: `largest difference ${sci(parts)} of the cost`},
    {id: "rules", what: "Rules of a run", against: `lower bound below the cost, ammonia of the year above the amount asked, never more than 1,500 t a day, not more days below full output than allowed: all ${n} runs`, value: broken, limit: 0, result: broken ? `${broken} runs break a rule` : "no run breaks a rule"},
    {id: "bound", what: "Lower bound with more days below full output", against: `the lower bound with fewer days, ${steps} steps`, value: rises, limit: 0, result: rises ? `it rises in ${rises} steps` : "it never rises"},
    {id: "steps", what: "Plant found with more days below full output", against: `the plant found with fewer days, which keeps the same rules: ${steps} steps`, value: worst ? 100 * (worst.ratio - 1) : 0, limit: 1,
      result: worst ? `cheaper in ${steps - dearer} steps; in ${dearer}, ${(100 * (worst.ratio - 1)).toFixed(2)}% dearer (${worst.set.note}: ${num(+worst.cost[1].toFixed(1))} with ${worst.days[1]} days, ${num(+worst.cost[0].toFixed(1))} with ${worst.days[0]})` : `cheaper in all ${steps} steps`},
    {id: "daily", what: "The year in daily sums", against: `ammonia of the 365 days against the ammonia of the year, in all ${n} runs`, value: daily, limit: 1e-3, result: `largest difference ${sci(daily)}`},
  ];
}

// The e-methanol plant explorer shows stored runs of my corrected sizing program (Python, on GitHub): the program as it is, and a
// what-if in which the plasma units take less electricity per tonne of CO. Its checks compare the stored numbers with the result
// files of that repository, with each other, with the reaction of the synthesis and with the heat of the splitting of CO2.
export function methanolPlantChecks() {
  const A = json("../assets/data/e-methanol-plant.json"), G = json("./data/e-methanol-github.json"), sum = a => a.reduce((t, v) => t + v, 0);
  const runs = A.sets.flatMap(s => A.days.map(d => [s, d, A.runs[s.id][d]])), n = runs.length, own = A.sets[0], what = A.sets.slice(1);
  // the run of the program as it is with the days of the result files, figure by figure, to the digits that the page stores
  const mine = A.runs[own.id][G.days], half = digits => 0.5 * 10 ** -digits + 1e-9;
  const pairs = [[mine.cost, G.cost, 3], [mine.bound, G.bound, 3], [mine.capex, G.capex, 3], [mine.yearly, G.yearly, 3], [mine.methanol, G.methanol, 1], [mine.below, G.below, 0], [mine.hydrogen, G.hydrogen, 1], [mine.co, G.co, 1],
    [mine.use.unused, G.unused / 1000, 1], ...G.sizes.map((v, i) => [mine.sizes[i], v, 1]), ...G.invest.map((v, i) => [mine.invest[i], v, 3])];
  const figures = pairs.length + 1, differ = pairs.filter(([a, b, digits]) => !(Math.abs(a - b) <= half(digits))).length + (Math.abs(mine.wind + mine.sun - G.power / 1000) <= 0.1 + 1e-9 ? 0 : 1);
  // CO + 2 H2 -> CH3OH: tonnes of hydrogen and of CO in a tonne of methanol, from the molar masses of the thermodynamic data of this website
  const need = {hydrogen: 2 * SPECIES.H2.M / SPECIES.CH3OH.M, co: SPECIES.CO.M / SPECIES.CH3OH.M};
  // CO2 -> CO + 1/2 O2 at 25 °C: the heat of the reaction in kJ/mol from the same data, and in MWh per tonne of CO (kJ/mol over g/mol is GJ/t)
  const dH = reaction({CO2: -1, CO: 1, O2: 0.5}, 298.15).dH, split = dH / SPECIES.CO.M / 3.6, janaf = JANAF_CO2().dH;
  let ratio = 0, parts = 0, broken = 0, rises = 0, dearer = 0, steps = 0, gap = null, daily = 0, energy = 0, power = 0, mass = 0, days = 0, plasma = 0, basis = Math.abs(A.split.energy / split - 1), worse = 0, pairsOfSets = 0;
  for (const [s, d, r] of runs) {
    const y = json(`../assets/data/e-methanol-plant/${s.id}-${d}.json`);
    ratio = Math.max(ratio, Math.abs(1e6 * r.yearly / r.methanol / r.cost - 1));
    parts = Math.max(parts, Math.abs(sum(r.parts) / r.yearly - 1), Math.abs(sum(r.invest) / r.capex - 1));
    daily = Math.max(daily, Math.abs(sum(y.methanol) / r.methanol - 1));
    // every day: what wind, sun and the battery give against what the plant, the battery and the part not used take. The stored sums are whole MWh.
    y.wind.forEach((_, i) => { days++; energy = Math.max(energy, Math.abs(y.wind[i] + y.sun[i] + y.discharge[i] - y.electrolyzer[i] - y.plasma[i] - y.synthesis[i] - y.charge[i] - y.unused[i])); });
    power = Math.max(power, Math.abs(sum(Object.values(r.use)) / (r.wind + r.sun) - 1));
    mass = Math.max(mass, Math.abs(r.hydrogen / r.methanol / need.hydrogen - 1), Math.abs(r.co / r.methanol / need.co - 1));
    plasma = Math.max(plasma, Math.abs(1000 * r.use.plasma / r.co / s.energy - 1));     // electricity of the plasma units over the CO of the year, against the electricity per tonne of the set
    if (r.bound > r.cost || r.methanol < r.minimum - 0.05 || r.minimum !== A.full * (365 - d) || r.allowed !== 24 * d || r.below > r.allowed || sum(y.below) !== r.below || y.methanol.some(v => v > A.full + 0.05)) broken++;
    if (!gap || (r.cost - r.bound) / r.cost > gap.share) gap = {eur: r.cost - r.bound, share: (r.cost - r.bound) / r.cost, days: d, set: s};
  }
  // a plant that keeps the rules with fewer days below full output keeps them with more days too
  for (const s of A.sets) A.days.slice(1).forEach((d, i) => { const a = A.runs[s.id][A.days[i]], b = A.runs[s.id][d]; steps++; if (b.bound > a.bound) rises++; if (b.cost > a.cost) dearer++; });
  // the what-if: each set takes the heat of the reaction over its efficiency, and a plant that runs with more electricity per tonne of CO runs with less too
  for (const s of what) basis = Math.max(basis, Math.abs(s.energy * s.efficiency / split - 1));
  A.sets.slice(1).forEach((s, i) => { for (const d of A.days) { pairsOfSets++; if (!(s.energy < A.sets[i].energy) || A.runs[s.id][d].cost > A.runs[A.sets[i].id][d].cost) worse++; } });
  const kg = v => (1000 * v).toFixed(1), name = s => (s === own ? "my model" : `${Math.round(100 * s.efficiency)}% efficiency`);
  return [
    {id: "github", what: `Cost, lower bound, investment, sizes, methanol, hydrogen, CO, hours and electricity of the run of my model with ${G.days} days`, against: "the result files of the corrected model on GitHub", href: G.source, value: differ, limit: 0,
      result: differ ? `${differ} of ${figures} figures differ` : `all ${figures} figures the same, to the digits that this page stores (cost ${num(mine.cost)} EUR per tonne)`},
    {id: "ratio", what: "Cost per tonne", against: `yearly cost divided by the methanol of the year, in all ${n} runs`, value: ratio, limit: 1e-5, result: `largest difference ${sci(ratio)} of the cost`},
    {id: "parts", what: "Parts of the cost and of the investment", against: `their sums against the yearly cost and the investment, in all ${n} runs`, value: parts, limit: 1e-5, result: `largest difference ${sci(parts)}`},
    {id: "rules", what: "Rules of a run", against: `lower bound not above the cost, methanol of the year not below the amount asked, never more than ${num(A.full)} t a day, not more hours below full output than allowed: all ${n} runs`, value: broken, limit: 0, result: broken ? `${broken} runs break a rule` : "no run breaks a rule"},
    {id: "gap", what: "Cost of the plant found", against: `the cost that no plant can go below under the same rules, in all ${n} runs`, value: 100 * gap.share, limit: 0.5, result: `at most ${(100 * gap.share).toFixed(2)}% above it (${gap.eur.toFixed(2)} EUR per tonne, ${name(gap.set)} with ${gap.days} days)`,
      extra: {eur: gap.eur, percent: 100 * gap.share, days: gap.days, own: A.days.reduce((m, d) => Math.max(m, A.runs[own.id][d].cost - A.runs[own.id][d].bound), 0)}},
    {id: "bound", what: "Lower bound with more days below full output", against: `the lower bound with fewer days, ${steps} steps`, value: rises, limit: 0, result: rises ? `it rises in ${rises} steps` : "it never rises"},
    {id: "steps", what: "Plant found with more days below full output", against: `the plant found with fewer days, which keeps the same rules: ${steps} steps`, value: dearer, limit: 0, result: dearer ? `dearer in ${dearer} steps` : `cheaper in all ${steps} steps`},
    {id: "mass", what: "Hydrogen and CO made per tonne of methanol", against: "the reaction CO + 2 H2 → CH3OH, from molar masses", value: 100 * mass, limit: 1,
      result: `${kg(mine.hydrogen / mine.methanol)} kg of hydrogen and ${kg(mine.co / mine.methanol)} kg of CO in the runs; the reaction takes ${kg(need.hydrogen)} and ${kg(need.co)} kg (largest difference ${(100 * mass).toFixed(2)}%)`,
      extra: {hydrogen: 100 * (mine.hydrogen / mine.methanol / need.hydrogen - 1), co: 100 * (mine.co / mine.methanol / need.co - 1)}},
    {id: "split", what: `Heat of the reaction CO2 → CO + ½ O2 at 25 °C from the thermodynamic data of this website, ${dH.toFixed(2)} kJ/mol or ${split.toFixed(3)} MWh per tonne of CO`, against: `NIST-JANAF enthalpies of formation of CO and CO2: ${janaf.toFixed(3)} kJ/mol`, href: "https://janaf.nist.gov",
      value: Math.abs(dH - janaf), limit: 0.05, result: `${Math.abs(dH - janaf).toFixed(3)} kJ/mol apart`, extra: {kJ: dH, MWh: split, own: 100 * split / own.energy, ownEnergy: own.energy}},
    {id: "whatif", what: `Electricity of the plasma units per tonne of CO in the ${what.length} settings of the what-if`, against: "that heat of reaction divided by the energy efficiency of the setting", value: basis, limit: 1e-9, result: `largest difference ${sci(basis)}`},
    {id: "plasma", what: "Electricity of the plasma units over the CO of the year", against: `the electricity per tonne of CO of the setting (${own.energy} MWh in my model), in all ${n} runs`, value: plasma, limit: 1e-4, result: `largest difference ${sci(plasma)}`},
    {id: "better", what: "Cost with less electricity per tonne of CO", against: `the cost with more, same days: ${pairsOfSets} pairs of runs. A plant that runs with more runs with less too`, value: worse, limit: 0, result: worse ? `dearer in ${worse} pairs` : `cheaper in all ${pairsOfSets} pairs`},
    {id: "power", what: "Electricity of the year by use", against: `wind and sun of the year, in all ${n} runs`, value: power, limit: 1e-4, result: `largest difference ${sci(power)}`},
    {id: "energy", what: "Electricity of each day", against: `what the plant, the battery and the part not used take on that day: ${num(days)} days in ${n} runs`, value: energy, limit: 4, result: `largest difference ${energy} MWh (the daily sums are stored as whole MWh)`},
    {id: "daily", what: "The year in daily sums", against: `methanol of the 365 days against the methanol of the year, in all ${n} runs`, value: daily, limit: 1e-3, result: `largest difference ${sci(daily)}`},
  ];
}

// a random vector d with (element matrix)^T d = 0: a combination of reactions between the named species
function nullVector(names, elements, rnd) {
  const A = names.map(k => elements.map(e => SPECIES[k].el[e] || 0)), d = names.map(() => rnd() - 0.5), E = elements.length;
  // subtract the part of d that changes the element amounts: d - A (A^T A)^-1 A^T d, by Gram-Schmidt on the columns of A
  const cols = []; for (let j = 0; j < E; j++) { let c = A.map(r => r[j]); for (const q of cols) { const f = dot(c, q); c = c.map((x, i) => x - f * q[i]); } const l = Math.sqrt(dot(c, c)); if (l > 1e-9) cols.push(c.map(x => x / l)); }
  let out = d; for (const q of cols) { const f = dot(out, q); out = out.map((x, i) => x - f * q[i]); }
  return Math.sqrt(dot(out, out)) > 1e-6 ? out : null;
}
const dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0);

/* ---------- the page "Levelized cost" ---------- */
// the examples in the documentation of pypsa.costs.annuity: rate, lifetime and the digits printed there
const PYPSA = [[0.07, 25, "0.0858"], [0, 20, "0.05"], [-0.02, 20, "0.040"]];
const NOTEBOOK_RATE = 0.075;   // the rate of interest of my ammonia notebook, whose runs with published costs use the same cost table
// Danish Energy Agency and Energinet, "Technology Data – Renewable fuels", version 0014, chapter "Ammonia from Hydrogen and
// Air Capture", as distributed with the cost data (docu/technology_data_for_renewable_fuels.pdf):
//   table 1 on page 244: electricity of a green ammonia plant, 9,900 kWh per tonne of ammonia with an electrolysis unit of 65%
//   the example of the section "Datasheet" on page 251: 82.3 MW of ammonia, for which the air separation unit takes 3.3 MW
const CATALOGUE = {efficiency: 0.65, kWhPerTonne: 9900, ammoniaMW: 82.3, airMW: 3.3};
const MASS = 0.98;   // note B of data sheet 103: 98% of the hydrogen and the nitrogen end up in the ammonia
// The same catalogue, chapter "Methanol from Hydrogen and Carbon Dioxide", table 2 on pages 210 and 211, "A calculation example
// of a methanol plant with a capacity of 300 ton-methanol/day": 5,000 full-load hours, CO2 at 100 EUR per tonne, hydrogen at
// 5,000 EUR per tonne with a lower heating value of 120.0 MJ per kg, electricity at 100 and steam at 60 EUR per MWh. `year`
// holds the yearly figures that the table prints: methanol in MWh, the investment in EUR, the others in EUR a year.
const EXAMPLE = {tonnesPerDay: 300, hours: 5000, co2: 100, hydrogen: 5000, lhv: 120.0, electricity: 100, steam: 60,
  year: {methanol: 345486, investment: 93e6, fixed: 2.7e6, co2: 8.75e6, hydrogen: 60e6, electricity: 625e3, steam: 2.175e6}};
// the years of the cost data from the years of a data sheet: a year between two of them is the mean of its neighbours
const allYears = (years, sheetYears, values) => years.map(y => { const at = v => values[sheetYears.indexOf(v)]; return sheetYears.includes(y) ? at(y) : (at(y - 5) + at(y + 5)) / 2; });

export function costChecks() {
  const D = json("../assets/data/levelized-cost.json"), A = json("../assets/data/ammonia-plant.json"), at = y => D.years.indexOf(y);
  const miss = PYPSA.filter(([r, n, digits]) => !annuity(r, n).toFixed(12).startsWith(digits)).length;
  // the payments of an annuity, discounted to today, are worth the investment; and the factor as the National Laboratory of the Rockies writes it
  let worth = 0, crf = 0, pairs = 0;
  for (let r = 0.005; r < 0.1501; r += 0.005) for (let n = 5; n <= 60; n++) {
    const a = annuity(r, n); let pv = 0; for (let t = 1; t <= n; t++) pv += a / (1 + r) ** t;
    worth = Math.max(worth, Math.abs(pv - 1)); crf = Math.max(crf, Math.abs(r * (1 + r) ** n / ((1 + r) ** n - 1) / a - 1)); pairs++;
  }
  // the cost table fills the years between two years of a data sheet with the mean of the neighbours
  let mean = 0, filled = 0;
  for (const [k, rows] of [["wind", ["investment", "VOM", "lifetime"]], ["pv", ["investment", "lifetime"]], ["pv-tracking", ["investment", "lifetime"]]]) for (const row of rows) for (const y of [2025, 2035, 2045]) {
    const v = D.tech[k][row].values; mean = Math.max(mean, Math.abs((v[at(y - 5)] + v[at(y + 5)]) / 2 / v[at(y)] - 1)); filled++;
  }
  // the heating value of hydrogen behind the efficiency of the electrolysis: electricity per kg times the hydrogen output of the data sheet
  const S = D.sheet86, sheet = S.years.map((_, i) => S.electricity_kwh_per_kg[i] * S.hydrogen_output_percent[i] / 100), lhv = Math.max(...sheet.map(v => Math.abs(LHV_H2 / v - 1)));
  // my ammonia model, a linear program in Python, with the same cost table for 2030: yearly cost of a part divided by its size
  let wind = 0, cell = 0, windRuns = 0, cellRuns = 0;
  const W = fromTable(D.tech.wind, at(2030)), E = fromTable(D.tech.electrolysis, at(2030));
  for (const s of ["p692", "p1886"]) for (const d of A.days) {
    const r = A.runs[s][d], year = json(`../assets/data/ammonia-plant/${s}-${d}.json`), hours = year.wind.reduce((a, b) => a + b, 0) / r.sizes[0];
    const here = levelized({...W, rate: NOTEBOOK_RATE, hours}).yearly + W.vom * hours / 1000;       // EUR per kW and year, with the variable cost on all wind power
    wind = Math.max(wind, Math.abs(here / (1000 * r.parts[0] / r.sizes[0]) - 1)); windRuns++;
    if (s === "p1886") { cell = Math.max(cell, Math.abs(levelized({...E, rate: NOTEBOOK_RATE, hours: 8760}).yearly / (1000 * r.parts[2] / r.sizes[2]) - 1)); cellRuns++; }
  }
  const pct = (v, n = 2) => (100 * v).toFixed(n) + "%";
  // wind at sea and ammonia: the rows of the cost data from the data sheets, in money of 2025 with the yearly rise of prices of Eurostat
  const P = D.prices, since = y => { let f = 1; for (let k = y + 1; k <= P.to; k++) f *= 1 + P.percent[k] / 100; return f; };
  const S21 = D.sheet21, S103 = D.sheet103, r21 = k => allYears(D.years, S21.years, S21.rows[Object.keys(S21.rows).find(n => n.includes(k))]), r103 = k => allYears(D.years, S103.years, S103.rows[Object.keys(S103.rows).find(n => n.startsWith(k))]);
  const total = r21("(*total) [M€"), install = r21("installation: grid connection"), fixed21 = r21("Fixed O&M"), invest = r103("Specific investment [M€ /MW"), fixed103 = r103("Fixed O&M"), variable = r103("Variable O&M");
  const mine = [...D.years.flatMap((_, i) => [[1000 * (total[i] - install[i]) * since(S21.money), S21.table.investment.values[i]], [100 * fixed21[i] / (1e6 * (total[i] - install[i])), S21.table.FOM.values[i]],
    [1000 * invest[i] * since(S103.money), D.tech.ammonia.investment.values[i]], [variable[i] * since(S103.money), D.tech.ammonia.VOM.values[i]], [100 * fixed103[i] / (1000 * invest[i]), D.tech.ammonia.FOM.values[i]]])];
  const rows = mine.filter(([a, b]) => !(Math.abs(a - b) <= 0.5e-4 + 1e-9 * Math.abs(b))).length;       // the cost data print four digits after the point
  // the air separation unit: the factor of the data sheet on the investment of the plant, and the row of the cost data per tonne of nitrogen an hour
  const N = D.tech.ammonia.needs, n = D.years.map((_, i) => ammoniaNeeds(D.tech.ammonia, i));
  const unit = Math.max(...D.years.map((_, i) => Math.abs((n[i].markup - 1) * D.tech.ammonia.investment.values[i] / (S103.asu.investment.values[i] * n[i].nitrogen / n[i].tonne / 1000) - 1)));
  // electricity of the whole plant per tonne of ammonia with the electrolysis unit of the catalogue, and the air separation unit of its example
  const i30 = at(2030), kWh = 1000 * (n[i30].hydrogen / CATALOGUE.efficiency + n[i30].electricity) * n[i30].tonne, airMW = CATALOGUE.ammoniaMW * n[i30].air;
  // hydrogen and nitrogen per tonne of ammonia: three H2 and one N2 for two NH3
  const M = SPECIES, h2kg = 1000 * n[i30].hydrogen * n[i30].tonne / LHV_H2, h2ideal = 1000 * 3 * M.H2.M / (2 * M.NH3.M) / MASS, n2ideal = M.N2.M / (2 * M.NH3.M) / MASS;
  const mass = Math.max(Math.abs(h2kg / h2ideal - 1), Math.abs(n[i30].nitrogen / n2ideal - 1));
  // the cost of ammonia as the sum of where it comes from
  let sum = 0, chains = 0; const sources = Object.keys(D.tech).filter(k => D.tech[k].makes === "electricity");
  for (const s of sources) for (const [i] of D.years.entries()) for (const asu of [true, false]) for (const rate of [0.03, 0.07, 0.11]) {
    const c = chain(D, s, i, rate, asu); sum = Math.max(sum, Math.abs((c.from.electricity + c.from.electrolyzer + c.from.plant) / c.ammonia.total - 1)); chains++;
  }
  const gj = N.energy.values[i30], heat = 3.6 * LHV_NH3;
  // methanol, direct air capture and the electric boiler: the rows of the cost data from data sheets 98, 403.a and 310.1
  const S98 = D.sheet98, S403 = D.sheet403, S310 = D.sheet310, rowOf = (S, k) => allYears(D.years, S.years, S.rows[Object.keys(S.rows).find(n => n.startsWith(k))]);
  const m = {inv: rowOf(S98, "Specific investment"), fixed: rowOf(S98, "Fixed O&M"), life: rowOf(S98, "Technical lifetime")}, d = {inv: rowOf(S403, "Specific investment"), fixed: rowOf(S403, "Fixed O&M"), life: rowOf(S403, "Technical lifetime")};
  const b = {inv: rowOf(S310, "Nominal investment"), fixed: rowOf(S310, "Fixed O&M"), vom: rowOf(S310, "Variable O&M"), eff: rowOf(S310, "Total efficiency"), life: rowOf(S310, "Technical lifetime")};
  const Me = D.tech.methanol, Da = D.tech.dac, Bo = D.tech.boiler;
  const mine2 = D.years.flatMap((_, i) => [[1000 * m.inv[i] * since(S98.money), Me.investment.values[i]], [100 * m.fixed[i] / (1000 * m.inv[i]), Me.FOM.values[i]], [m.life[i], Me.lifetime.values[i]],
    [1e6 * d.inv[i] * since(S403.money), Da.investment.values[i]], [100 * d.fixed[i] / d.inv[i], Da.FOM.values[i]], [d.life[i], Da.lifetime.values[i]],
    [1000 * b.inv[i] * since(S310.money), Bo.investment.values[i]], [100 * b.fixed[i] / (1e6 * b.inv[i]), Bo.FOM.values[i]], [b.vom[i] * since(S310.money), Bo.VOM.values[i]], [b.eff[i] / 100, Bo.efficiency.values[i]], [b.life[i], Bo.lifetime.values[i]]]);
  const rows2 = mine2.filter(([a, c]) => !(Math.abs(a - c) <= 0.5e-4 + 1e-9 * Math.abs(c))).length;
  // the calculation example of the catalogue with the amounts of this page: the plant of 2020, in the money of the data sheet
  const j20 = at(2020), q = methanolNeeds(Me, j20), X = EXAMPLE, kW = 1000 * X.tonnesPerDay / 24 * q.tonne, MWh = kW * X.hours / 1000;
  const ex = synthesis({investment: 1000 * m.inv[j20], fom: m.fixed[j20] / (1000 * m.inv[j20]), lifetime: m.life[j20], rate: 0.07, hours: X.hours,
    inputs: {hydrogen: {amount: q.hydrogen, price: X.hydrogen / (X.lhv / 3.6)}, co2: {amount: q.co2, price: X.co2}, electricity: {amount: q.electricity, price: X.electricity}, steam: {amount: q.steam, price: X.steam}}});
  const here = {methanol: MWh, investment: 1000 * m.inv[j20] * kW, fixed: ex.fixed * MWh, co2: ex.inputs.co2 * MWh, hydrogen: ex.inputs.hydrogen * MWh, electricity: ex.inputs.electricity * MWh, steam: ex.inputs.steam * MWh};
  const example = Math.max(...Object.keys(X.year).map(k => Math.abs(here[k] / X.year[k] - 1)));
  // hydrogen and CO2 per tonne of methanol: three H2 and one CO2 for one CH3OH and one H2O
  const q30 = methanolNeeds(Me, i30), mh2 = 1000 * q30.hydrogen * q30.tonne / LHV_H2, mh2ideal = 1000 * 3 * M.H2.M / M.CH3OH.M, mco2 = 1000 * q30.co2 * q30.tonne, mco2ideal = 1000 * M.CO2.M / M.CH3OH.M;
  const more = Math.max(mh2 / mh2ideal - 1, mco2 / mco2ideal - 1), less = Math.min(mh2 / mh2ideal - 1, mco2 / mco2ideal - 1);
  // the share of the energy that leaves as methanol, from the amounts of the page and in the row of the data sheet
  const outShare = 1 / (q30.hydrogen + q30.electricity + q30.steam), sheetShare = S98.rows[Object.keys(S98.rows).find(n => n.startsWith("Methanol [MWh/MWh"))][S98.years.indexOf(2030)];
  // the energy in a tonne of liquid methanol: burning the vapour (thermodynamic data of this site) less the heat of evaporation (CoolProp)
  const V = json("./data/methanol-coolprop.json"), vapour = -reaction({CH3OH: -1, O2: -1.5, CO2: 1, H2O: 2}, V.T).dH, liquid = (vapour - V.evaporation_kJ_per_mol) / M.CH3OH.M, mgj = Me.needs.energy.values[i30];
  // the cost of methanol as the sum of where it comes from
  let sum2 = 0, chains2 = 0;
  for (const s of sources) for (const [i] of D.years.entries()) for (const rate of [0.03, 0.07, 0.11]) {
    const c = methanolChain(D, s, i, rate); sum2 = Math.max(sum2, Math.abs(Object.values(c.from).reduce((a, v) => a + v, 0) / c.methanol.total - 1)); chains2++;
  }
  return [
    {id: "pypsa", what: "Annuity factor", against: `the ${PYPSA.length} examples in the documentation of PyPSA`, href: "https://github.com/PyPSA/PyPSA/blob/master/pypsa/costs.py", value: miss, limit: 0, result: miss ? `${miss} examples differ` : `the same in all printed digits (${PYPSA.map(([r, n]) => annuity(r, n).toFixed(4)).join(", ")})`},
    {id: "worth", what: "Payments of the annuity, discounted to today", against: `the investment, for ${num(pairs)} pairs of rate (0.5 to 15%) and lifetime (5 to 60 years)`, value: worth, limit: 1e-12, result: `largest difference ${sci(worth)} of the investment`},
    {id: "crf", what: "Annuity factor", against: "the capital recovery factor as the National Laboratory of the Rockies writes it, same pairs", href: "https://www.nlr.gov/analysis/tech-lcoe-documentation", value: crf, limit: 1e-12, result: `largest difference ${sci(crf)}`},
    {id: "wind", what: "Yearly cost of wind turbines per MW, with the rate of interest of my ammonia model", against: `that model, a linear program in Python with the same cost data: ${windRuns} runs`, href: "tool-ammonia-plant.html", value: wind, limit: 2e-4, result: `largest difference ${pct(wind, 3)}`},
    {id: "cell", what: "Yearly cost of electrolyzers per MW, same rate", against: `the same model: ${cellRuns} runs with the electrolyzer cost of the cost data`, href: "tool-ammonia-plant.html", value: cell, limit: 2e-4, result: `largest difference ${pct(cell, 3)}`},
    {id: "lhv", what: `Lower heating value of hydrogen, ${LHV_H2.toFixed(2)} kWh per kg from the thermodynamic data of this site`, against: `electricity per kg times hydrogen output in data sheet 86 of the Danish Energy Agency, ${S.years.length} years: ${sheet[0].toFixed(2)} kWh per kg`, value: lhv, limit: 2e-3, result: `${pct(lhv)} apart`, extra: {site: LHV_H2, sheet: sheet[0]}},
    {id: "mean", what: "Years between two years of a data sheet (2025, 2035, 2045)", against: `the mean of the neighbouring years, ${filled} values of investment, variable cost and lifetime in the cost data`, value: mean, limit: 1e-4, result: `largest difference ${sci(mean)}: the cost data fill these years with the mean, and so does this page for the full-load hours`},
    {id: "sheets", what: "Wind at sea and the ammonia plant: investment and operation from data sheets 21 and 103 of the Danish Energy Agency, in money of 2025 with the yearly rise of prices of Eurostat", against: `the rows of the cost data, ${mine.length} values; for wind at sea without the installation of the grid connection, as the cost data count it`, href: "https://github.com/PyPSA/technology-data/tree/v0.16.0/outputs", value: rows, limit: 0, result: rows ? `${rows} values differ` : `the same in all digits that the cost data print (one euro of 2015 is ${since(2015).toFixed(4)} of 2025, one of 2020 is ${since(2020).toFixed(4)})`, extra: {values: mine.length, f15: since(2015), f20: since(2020)}},
    {id: "asu", what: `Investment of the air separation unit as the factor of the data sheet, ${pct(N.markup.values[i30] - 1, 0)} of the ammonia plant`, against: `the row "air separation unit" of the cost data, per tonne of nitrogen an hour, ${D.years.length} years`, href: "https://github.com/PyPSA/technology-data/tree/v0.16.0/outputs", value: unit, limit: 5e-3, result: `${pct(unit)} apart: the data sheet rounds the size of its plant in tonnes a day`},
    {id: "power", what: `Electricity per tonne of ammonia with an electrolysis unit of ${pct(CATALOGUE.efficiency, 0)}`, against: `table 1 of the ammonia chapter of the catalogue of the Danish Energy Agency: ${num(CATALOGUE.kWhPerTonne)} kWh per tonne`, value: Math.abs(kWh / CATALOGUE.kWhPerTonne - 1), limit: 1e-2, result: `${num(Math.round(kWh))} kWh per tonne, ${pct(Math.abs(kWh / CATALOGUE.kWhPerTonne - 1))} apart`, extra: {page: kWh, catalogue: CATALOGUE.kWhPerTonne}},
    {id: "air", what: `Electricity of the air separation unit for ${CATALOGUE.ammoniaMW} MW of ammonia`, against: `the example of the same chapter: ${CATALOGUE.airMW} MW`, value: Math.abs(airMW / CATALOGUE.airMW - 1), limit: 2e-2, result: `${airMW.toFixed(2)} MW, ${pct(Math.abs(airMW / CATALOGUE.airMW - 1))} apart`, extra: {page: airMW, catalogue: CATALOGUE.airMW}},
    {id: "mass", what: "Hydrogen and nitrogen per tonne of ammonia in the data sheet", against: `three H2 and one N2 for two NH3, with the ${pct(MASS, 0)} that the data sheet assumes: ${h2ideal.toFixed(1)} kg of hydrogen and ${(1000 * n2ideal).toFixed(0)} kg of nitrogen`, value: mass, limit: 5e-3, result: `${h2kg.toFixed(1)} kg and ${(1000 * n[i30].nitrogen).toFixed(0)} kg, at most ${pct(mass)} apart`, extra: {hydrogen: h2kg, nitrogen: 1000 * n[i30].nitrogen}},
    {id: "heat", what: `Energy in a tonne of ammonia as the data sheet counts it, ${gj} GJ`, against: `the heat of NH3 + ¾ O2 → ½ N2 + 1½ H2O (gas) at 25 °C from the thermodynamic data of this site: ${heat.toFixed(2)} GJ`, href: "tool-reaction-equilibrium.html", value: Math.abs(gj / heat - 1), limit: 2e-2, result: `${pct(Math.abs(gj / heat - 1), 1)} apart; the page keeps the figure of the data sheet, because the costs of the data sheet are counted with it`, extra: {sheet: gj, site: heat}},
    {id: "sheets-methanol", what: `Methanol plant, direct air capture and electric boiler: investment, operation, efficiency and lifetime from data sheets 98, 403.a and 310.1 of the Danish Energy Agency, in money of ${P.to}`, against: `the rows of the cost data, ${mine2.length} values`, href: "https://github.com/PyPSA/technology-data/tree/v0.16.0/outputs", value: rows2, limit: 0, result: rows2 ? `${rows2} values differ` : `the same in all digits that the cost data print (one euro of ${S310.money} is ${since(S310.money).toFixed(4)} of ${P.to})`, extra: {values: mine2.length, f19: since(S310.money)}},
    {id: "methanol-example", what: `A methanol plant of ${X.tonnesPerDay} tonnes a day in ${num(X.hours)} full-load hours: methanol of a year, investment, fixed cost, and the cost of the CO2, the hydrogen, the electricity and the steam of a year`, against: "the calculation example of the methanol chapter of the catalogue of the Danish Energy Agency (table 2), with its prices", value: example, limit: 1e-4, result: `${Object.keys(X.year).length} figures, largest difference ${sci(example)}: ${num(Math.round(here.methanol))} MWh of methanol and ${num(Math.round(here.hydrogen / 1e3) / 1e3)} million EUR for hydrogen a year, where the table prints ${num(X.year.methanol)} and ${num(X.year.hydrogen / 1e6)}`, extra: {page: here, catalogue: X.year}},
    {id: "methanol-mass", what: "Hydrogen and CO2 per tonne of methanol in the data sheet", against: `three H2 and one CO2 for one CH3OH and one H2O: ${mh2ideal.toFixed(1)} kg of hydrogen and ${num(Math.round(mco2ideal))} kg of CO2`, value: less < 0 ? 1 : more, limit: 3e-2, result: `${mh2.toFixed(1)} kg and ${num(Math.round(mco2))} kg: ${pct(mh2 / mh2ideal - 1, 1)} and ${pct(mco2 / mco2ideal - 1, 1)} more than the reaction takes. For the CO2, the data sheet gives the by-products that form as the reason`, extra: {hydrogen: mh2, co2: mco2, hydrogenIdeal: mh2ideal, co2Ideal: mco2ideal}},
    {id: "methanol-energy", what: "Share of the energy of hydrogen, electricity and steam that leaves as methanol, from the amounts per tonne", against: `the row of the data sheet for that share, ${pct(sheetShare, 0)}`, value: Math.abs(outShare / sheetShare - 1), limit: 5e-3, result: `${pct(outShare, 1)}, ${pct(Math.abs(outShare / sheetShare - 1))} apart`, extra: {page: outShare, sheet: sheetShare}},
    {id: "methanol-heat", what: `Energy in a tonne of methanol as the data sheet counts it, ${mgj} GJ`, against: `the heat of CH3OH + 1½ O2 → CO2 + 2 H2O (gas) at 25 °C from the thermodynamic data of this site, less the heat of evaporation of methanol at 25 °C from CoolProp ${V.coolprop}: ${liquid.toFixed(2)} GJ`, href: "tool-reaction-equilibrium.html", value: Math.abs(mgj / liquid - 1), limit: 5e-3, result: `${pct(Math.abs(mgj / liquid - 1))} apart; the page keeps the figure of the data sheet`, extra: {sheet: mgj, site: liquid, vapour: vapour / M.CH3OH.M, evaporation: V.evaporation_kJ_per_mol}},
    {id: "methanol-chain", what: "Cost of methanol", against: `the sum of where it comes from (electricity, electrolyzer, capture unit, boiler, methanol plant), for ${num(chains2)} chains: ${sources.length} sources, ${D.years.length} years, three discount rates`, value: sum2, limit: 1e-12, result: `largest difference ${sci(sum2)}`},
    {id: "chain", what: "Cost of ammonia", against: `the sum of where it comes from (electricity, electrolyzer, ammonia plant), for ${num(chains)} chains: ${sources.length} sources, ${D.years.length} years, three discount rates, with and without the air separation unit`, value: sum, limit: 1e-12, result: `largest difference ${sci(sum)}`},
  ];
}

/* ---------- the pages of the seven calculators of the process bench (src/bench) ---------- */
const JANAF_CO2 = () => { const J = json("./data/janaf.json"), at = (k, T) => J.species[k].rows.find(r => r[0] === T); return {J, dH: at("CO", 298.15)[1] - at("CO2", 298.15)[1]}; };   // kJ/mol for CO2 -> CO + 1/2 O2
const REVIEW = "https://doi.org/10.1039/C6CS00066E", CODATA = "https://physics.nist.gov/cuu/pdf/all_2018.pdf";
const between = (rnd, lo, hi) => lo + (hi - lo) * rnd();

export function microwaveChecks() {
  const ref = json("./data/co2-cantera.json"), {J, dH} = JANAF_CO2();
  let eq = 0, rate = 0, rest = 0, long = 0, stays = 0;
  for (const [T, p, a, b] of ref.equilibrium) { const e = B.co2Equilibrium(T, p); eq = Math.max(eq, Math.abs(e.a - a), Math.abs(e.b - b)); }
  for (const [T, p, a, b, wa, wb, ta, tb] of ref.rates) { const r = B.rates(a, b, T, p); rate = Math.max(rate, Math.abs(r.da - wa) / ta, Math.abs(r.db - wb) / tb); }
  // at equilibrium every reaction runs as fast forwards as backwards
  const hot = ref.equilibrium.filter(s => s[0] >= 1500);
  for (const [T, p] of hot) { const e = B.co2Equilibrium(T, p), r = B.rates(e.a, e.b, T, p), c = {CO: e.CO / r.V, O: e.O / r.V, O2: e.O2 / r.V};
    rest = Math.max(rest, Math.abs(r.r1) / (r.k1 * c.CO * c.O), Math.abs(r.r2) / (r.k2 * c.CO * c.O2), Math.abs(r.r3) / (r.k3 * c.O * c.O)); }
  // a long stay in the hot zone ends at equilibrium
  for (const T of [2000, 2500, 3000, 3500, 4000, 4500, 5000]) for (const p of [0.1, 0.3, 1]) { const r = B.co2Reactor({T, p, tau: 1000, q: 1e6}); long = Math.max(long, Math.abs(r.xHot - r.xEq)); stays++; }
  // the thermal benchmark of the review: K, % converted and % efficiency when no CO is lost on cooling
  const BENCH = [[2000, 1.5, 4.4], [3500, 80, 47]], mine = BENCH.map(([T]) => { const t = B.thermalLimit(T, 1); return [100 * t.x, 100 * t.eff]; });
  const bench = Math.max(...BENCH.flatMap(([, x, e], i) => [Math.abs(mine[i][0] - x), Math.abs(mine[i][1] - e)]));
  const rows = J.species.CO.rows.map(([T, , , k], i) => [T, k - J.species.CO2.rows[i][3]]);
  const logK = Math.max(...rows.map(([T, k]) => Math.abs(Math.log10(B.Kp1(T)) - 0.5 * Math.log10(J.pressure_bar) - k)));
  const Ts = ref.equilibrium.map(s => s[0]), ps = ref.equilibrium.map(s => s[1]), rT = ref.rates.map(s => s[0]);
  return [
    {id: "cantera", what: "CO and oxygen atoms at equilibrium", against: `${ref.program} with the same data: ${ref.equilibrium.length} states, ${num(Math.min(...Ts))} to ${num(Math.max(...Ts))} K, ${Math.min(...ps)} to ${Math.max(...ps)} bar`, href: "https://cantera.org",
      value: eq, limit: 1e-10, result: `largest difference ${sci(eq)} mol per mol of CO2 fed`},
    {id: "rates", what: "Net rates at which CO and oxygen atoms form", against: `${ref.program} with the three reactions of GRI-Mech 3.0: ${ref.rates.length} mixtures away from equilibrium, ${num(Math.round(Math.min(...rT) / 100) * 100)} to ${num(Math.round(Math.max(...rT) / 100) * 100)} K`, href: "https://cantera.org",
      value: rate, limit: 1e-8, result: `largest difference ${sci(rate)} of the turnover of the species`},
    {id: "rest", what: "Net rate of each reaction in the equilibrium mixture", against: `zero, in ${hot.length} states from 1,500 K: at equilibrium every reaction runs as fast forwards as backwards`, value: rest, limit: 1e-9, result: `largest net rate ${sci(rest)} of the forward rate`},
    {id: "long", what: "Conversion after 1,000 s in the hot zone, far longer than any stay the page offers", against: `the equilibrium conversion, ${stays} cases from 2,000 to 5,000 K and 0.1 to 1 bar`, value: long, limit: 1e-9, result: `largest difference ${sci(long)}`},
    {id: "review", what: `Conversion and efficiency without loss on cooling, at ${num(BENCH[0][0])} and ${num(BENCH[1][0])} K and 1 bar`, against: `the thermal benchmark of Snoeckx and Bogaerts (2017): ${BENCH.map(([, x, e]) => `${x}% and ${e}%`).join(", ")}`, href: REVIEW,
      value: bench, limit: 0.5, result: `${mine.map(([x, e], i) => `${x.toFixed(i ? 0 : 1)}% and ${e.toFixed(i ? 0 : 1)}%`).join(", ")}: within ${bench.toFixed(1)} percentage points`, extra: {mine}},
    {id: "janaf", what: "Equilibrium constant of CO2 = CO + 1/2 O2", against: "NIST-JANAF tables of CO and CO2, 298 to 3,000 K", href: "https://janaf.nist.gov", value: logK, limit: 0.01, result: `log10 K within ${logK.toFixed(3)}`},
    {id: "enthalpy", what: `Reaction enthalpy at 298.15 K from the polynomials, ${B.DH_CO2.toFixed(2)} kJ/mol`, against: `NIST-JANAF enthalpies of formation of CO and CO2: ${dH.toFixed(3)} kJ/mol`, href: "https://janaf.nist.gov", value: Math.abs(B.DH_CO2 - dH), limit: 0.05, result: `${Math.abs(B.DH_CO2 - dH).toFixed(2)} kJ/mol apart`},
  ];
}

export function fuelCellChecks() {
  const ref = json("./data/opem-amphlett.json"), rnd = random(5);
  let cell = 0, terms = 0;
  for (const [c, pH2, pO2, lambda, j, nernst, act, ohm, , v] of ref.rows) { const r = B.pemfc({j, T: c + 273.15, pH2, pO2, lambda});
    cell = Math.max(cell, Math.abs(r.V - v)); terms = Math.max(terms, Math.abs(r.En - nernst), Math.abs(r.act - act), Math.abs(r.ohm - ohm)); }
  const col = i => ref.rows.map(r => r[i]), span = i => `${Math.min(...col(i))} to ${Math.max(...col(i))}`;
  // a stack: electricity plus heat against the enthalpy of the hydrogen that reacts, and mass in against mass out
  let energy = 0, mass = 0, runs = 0;
  for (; runs < 1000; runs++) { const s = B.fcStack({V: between(rnd, 0.3, 1.1), j: between(rnd, 0.02, 1.4), cells: 1 + Math.floor(200 * rnd())});
    energy = Math.max(energy, Math.abs((s.P + s.heat) / (s.h2 / B.MW.H2 / 3.6 * B.DH_H2O_LIQ) - 1));             // kW over mol/s times kJ/mol
    const o2 = s.h2 * B.STO.o2PerH2; mass = Math.max(mass, Math.abs((s.h2Feed + o2) / (s.h2o + s.h2Feed - s.h2) - 1)); }
  return [
    {id: "opem", what: "Cell voltage", against: `${ref.program}, the program this model was taken from: ${num(ref.rows.length)} states, ${span(0)} °C, ${span(1)} atm of hydrogen, ${span(2)} atm of oxygen, λ from ${span(3)}, ${span(4)} A/cm²`, href: "https://doi.org/10.21105/joss.00676",
      value: cell, limit: 1e-6, result: `largest difference ${(1e6 * cell).toFixed(2)} µV, all of it in the concentration loss: there OPEM holds 96,484.6 C/mol and 8.31447 J/(mol K), this page 96,485.33 and 8.31446`},
    {id: "terms", what: "Nernst voltage, activation loss and ohmic loss, each alone", against: `${ref.program}, the same states`, href: "https://doi.org/10.21105/joss.00676", value: terms, limit: 1e-12, result: `largest difference ${sci(terms)} V`},
    {id: "energy", what: "Electricity plus heat of the stack", against: `the enthalpy of the hydrogen that reacts, ${B.DH_H2O_LIQ} kJ/mol (NIST), in ${num(runs)} random stacks`, href: "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2",
      value: energy, limit: 1e-3, result: `${(100 * energy).toFixed(2)}% apart: the model counts the heat from ${B.AMPH.HHV} V, the enthalpy gives ${B.V_TN.toFixed(3)} V`},
    {id: "mass", what: "Hydrogen and oxygen in", against: "water and unreacted hydrogen out, the same stacks", value: mass, limit: 1e-12, result: `largest difference ${sci(mass)} of the mass`},
  ];
}

export function electrolyzerChecks() {
  const rnd = random(3), U = Tc => B.pemwe({j: 1, Tc}).U, mV = v => (1000 * v).toFixed(0);
  // cell voltages measured at 1 A/cm2: mean and standard deviation of five laboratories (Bender et al. 2019), and one 5 cm2 cell (Beigzadeh Arough et al. 2025)
  const BENDER = {60: [1.787, 0.010], 80: [1.709, 0.006]}, AROUGH = {60: 1.786, 80: 1.766};
  const dB = [60, 80].map(t => U(t) - BENDER[t][0]), dA = [60, 80].map(t => U(t) - AROUGH[t]);
  let use = 0, energy = 0, mass = 0, runs = 0;
  for (; runs < 1000; runs++) { const Tc = rnd() < 0.5 ? 60 : 80, j = between(rnd, 0.05, 2), r = B.pemwe({j, Tc}), s = B.stack({U: r.U, j, area_cm2: between(rnd, 25, 2000), cells: 1 + Math.floor(200 * rnd())});
    use = Math.max(use, Math.abs(s.P / s.h2 / r.sec - 1)); energy = Math.max(energy, Math.abs((s.heat + s.h2 * B.H2_HHV) / s.P - 1)); mass = Math.max(mass, Math.abs((s.h2 + s.o2) / s.h2o - 1)); }
  // vapour pressure of water in atm after Springer et al. (1991) as listed by Dickinson and Smith (2020), equation 18: the form in the membrane model of this site (assets/js/models.js)
  const springer = t => 10 ** (-2.1794 + 0.02953 * t - 9.1837e-5 * t * t + 1.4454e-7 * t ** 3), vap = Math.max(...[60, 80].map(t => Math.abs(B.psatAtm(t) / springer(t) - 1)));
  return [
    {id: "bender", what: "Cell voltage at 1 A/cm², 60 and 80 °C", against: `the mean of five laboratories, Bender et al. (2019): ${BENDER[60][0]} ± ${BENDER[60][1].toFixed(3)} V and ${BENDER[80][0]} ± ${BENDER[80][1].toFixed(3)} V`, href: "https://doi.org/10.1016/j.ijhydene.2019.02.074",
      value: Math.max(...dB.map(Math.abs)), limit: 0.08, result: `${U(60).toFixed(3)} V and ${U(80).toFixed(3)} V: ${mV(dB[0])} and ${mV(dB[1])} mV above the means, more than the spread between the laboratories`, extra: {model: [U(60), U(80)]}},
    {id: "arough", what: "The same two voltages", against: `one cell of 5 cm², Beigzadeh Arough et al. (2025): ${AROUGH[60]} V and ${AROUGH[80]} V`, href: "https://doi.org/10.3390/en18092217",
      value: Math.max(...dA.map(Math.abs)), limit: 0.08, result: `${mV(dA[0])} and ${mV(dA[1])} mV above that cell`},
    {id: "vapour", what: "Vapour pressure of water at 60 and 80 °C, Antoine equation of the source", against: "the formula of Springer et al. (1991) as listed by Dickinson and Smith (2020)", href: "https://doi.org/10.3390/membranes10110310",
      value: vap, limit: 2e-3, result: `${B.psatAtm(60).toFixed(4)} and ${B.psatAtm(80).toFixed(4)} atm: within ${(100 * vap).toFixed(2)}%`},
    {id: "use", what: "Energy use of the cell, volts times 26.59 kWh/kg", against: `stack power over hydrogen flow, ${num(runs)} random stacks`, value: use, limit: 1e-12, result: `largest difference ${sci(use)}`},
    {id: "energy", what: "Electricity into the stack", against: `heat plus the higher heating value of the hydrogen, ${B.H2_HHV.toFixed(2)} kWh/kg from the enthalpy of water (NIST), the same stacks`, value: energy, limit: 1e-12, result: `largest difference ${sci(energy)}`},
    {id: "mass", what: "Water in", against: "hydrogen and oxygen out, the same stacks", value: mass, limit: 1e-12, result: `largest difference ${sci(mass)} of the mass`},
  ];
}

export function captureChecks() {
  const rnd = random(13), T = 298.15, RT = B.R * T / 1000, o = {purity: 0.99, T};
  // House et al. 2011: air from 400 ppm down to 200 ppm, product of 99% CO2
  let lo = 0.3, hi = 0.7; for (let i = 0; i < 60; i++) { const c = (lo + hi) / 2; if (B.minWork({y: 4e-4, capture: c, ...o}).yB > 2e-4) lo = c; else hi = c; }
  const house = B.minWork({y: 4e-4, capture: (lo + hi) / 2, ...o}).perMol;
  // the first trace of pure CO2 costs RT ln(1/y)
  const ys = [4e-4, 1e-3, 0.01, 0.04, 0.12, 0.3], dilute = Math.max(...ys.map(y => Math.abs(B.minWork({y, capture: 1e-7, purity: 1 - 1e-12, T}).perMol / (RT * Math.log(1 / y)) - 1)));
  // the same work written species by species, and its sign
  let parts = 0, negative = 0, leaner = 0, runs = 0; const ln = x => (x > 0 ? Math.log(x) : 0);
  for (; runs < 5000; runs++) { const y = 10 ** between(rnd, Math.log10(4e-4), Math.log10(0.3)), capture = between(rnd, 0.5, 0.99), purity = between(rnd, 0.9, 0.999), t = between(rnd, 273.15, 333.15);
    const w = B.minWork({y, capture, purity, T: t}), co2C = y * capture, restC = co2C * (1 - purity) / purity, co2B = y - co2C, restB = 1 - y - restC, nB = co2B + restB;
    const sum = co2B * ln(co2B / nB) + restB * ln(restB / nB) + co2C * ln(purity) + restC * ln(1 - purity) - y * ln(y) - (1 - y) * ln(1 - y);
    parts = Math.max(parts, Math.abs(B.R * t * sum / co2C / 1000 / w.perMol - 1)); if (!(w.perMol > 0)) negative++;
    if (!(B.minWork({y: y * 0.9, capture, purity, T: t}).perMol > w.perMol)) leaner++; }
  return [
    {id: "house", what: "Air from 400 ppm down to 200 ppm of CO2, product of 99% CO2, 25 °C", against: "House et al. (2011): about 20 kJ per mol of CO2", href: "https://doi.org/10.1073/pnas.1012253108", value: Math.abs(house - 20), limit: 0.5, result: `${house.toFixed(1)} kJ/mol`, extra: {house}},
    {id: "air", what: "That work at a second-law efficiency of 5%", against: "400 kJ/mol, the estimate of House et al. (2011) for capture from air", href: "https://doi.org/10.1073/pnas.1012253108", value: Math.abs(house / 0.05 / 400 - 1), limit: 0.01, result: `${(house / 0.05).toFixed(0)} kJ/mol`},
    {id: "dilute", what: "Work for a first trace of pure CO2", against: `RT ln(1/y), the limit of the formula, for ${100 * ys[0]}% to ${100 * ys[ys.length - 1]}% CO2 in the gas`, value: dilute, limit: 1e-5, result: `largest difference ${sci(dilute)}`},
    {id: "species", what: "The work of the formula", against: `the same Gibbs energy written species by species for the three streams, ${num(runs)} random cases`, value: parts, limit: 1e-9, result: `largest difference ${sci(parts)}`},
    {id: "sign", what: "Sign and trend of the work", against: "never negative (Jensen's inequality), and more work for a leaner gas: the same cases", value: negative + leaner, limit: 0, result: negative + leaner ? `${negative} cases negative, ${leaner} against the trend` : "positive in every case, and higher with 10% less CO2 in the gas in every case"},
  ];
}

export function glidingArcChecks() {
  const rnd = random(17), {dH} = JANAF_CO2(), viaF = B.kjmolToEv(B.VM), ideal = B.R * 298.15 / 101325 * 1000;   // eV per molecule for 1 kJ/L; L/mol at 25 °C and 1 atm
  let balance = 0, runs = 0;
  for (; runs < 1000; runs++) { const P_W = between(rnd, 100, 2000), Q_Lmin = between(rnd, 1, 40), x = (rnd() < 0.5 ? 0.2 : 0.4) * rnd(), m = B.plasmaMetrics({P_W, Q_Lmin, x, dH: DH_REV});
    const co = m.nIn * x * B.MW.CO / 1000, stored = co * 1000 / B.MW.CO * DH_REV / 3600;       // kg/h of CO; kW stored in it
    if (x > 0) balance = Math.max(balance, Math.abs(stored / (P_W / 1000) / m.eff - 1)); }
  return [
    {id: "ev", what: `${B.EV_PER_KJL.toFixed(3)} eV per molecule for 1 kJ/L, the factor of the review`, against: `the same from the Faraday constant and ${B.VM} L/mol: ${viaF.toFixed(4)} eV`, href: REVIEW, value: Math.abs(B.EV_PER_KJL / viaF - 1), limit: 1e-3, result: `${(100 * Math.abs(B.EV_PER_KJL / viaF - 1)).toFixed(2)}% apart`},
    {id: "volume", what: `${B.VM} L/mol, the molar volume behind that factor`, against: `an ideal gas at 25 °C and 1 atm with the gas constant of CODATA: ${ideal.toFixed(3)} L/mol`, href: CODATA, value: Math.abs(B.VM / ideal - 1), limit: 2e-3, result: `${(100 * Math.abs(B.VM / ideal - 1)).toFixed(2)}% apart`},
    {id: "enthalpy", what: `${DH_REV} kJ/mol, the reaction enthalpy of the review`, against: `NIST-JANAF enthalpies of formation of CO and CO2: ${dH.toFixed(3)} kJ/mol`, href: "https://janaf.nist.gov", value: Math.abs(DH_REV - dH), limit: 0.05, result: `${Math.abs(DH_REV - dH).toFixed(3)} kJ/mol apart`},
    {id: "balance", what: "Energy efficiency", against: `the energy stored in the CO produced over the plasma power, ${num(runs)} random settings`, value: balance, limit: 1e-12, result: `largest difference ${sci(balance)}`},
  ];
}

export function dbdChecks() {
  const rnd = random(19), J = json("./data/janaf.json"), f298 = k => J.species[k].rows.find(r => r[0] === 298.15)[1];
  // the design basis as it is written in my code (ECM_plama_ammonia, Untitled2.ipynb): feed, conversion, energy input, and the results stated there
  const CODE = {feed_NLmin: 24904, X: 0.10, sei_kJL: 15, ammonia: 56.8, energy: 109.7, hydrogen: 50.0, lhv: 5.17};
  const a = B.dbdAmmonia(CODE), basis = Math.max(Math.abs(a.mNH3 / CODE.ammonia - 1), Math.abs(a.ec / CODE.energy - 1), Math.abs(a.nH2 / CODE.hydrogen - 1));
  // CODATA 2018: Loschmidt constant and molar volume of an ideal gas at 273.15 K and 101.325 kPa
  const LOSCHMIDT = 2.686780111e25, VOLUME = 22.41396954, N = B.reducedField({V_kV: 10, gap_mm: 2, p_kPa: 101.325, T: 273.15}).N;
  const lhv = (1.5 * -f298("H2O") + f298("NH3")) / B.MW.NH3 / 3.6;       // NH3 + 3/4 O2 -> 1/2 N2 + 3/2 H2O(g), kWh/kg
  let mass = 0, energy = 0, runs = 0;
  for (; runs < 1000; runs++) { const feed_NLmin = between(rnd, 1000, 50000), sei_kJL = between(rnd, 1, 50), X = between(rnd, 0.01, 0.3), r = B.dbdAmmonia({feed_NLmin, sei_kJL, X});
    const gas = r.nH2 * B.MW.H2 + r.nN2 * B.MW.N2; mass = Math.max(mass, Math.abs((r.mNH3 + (1 - X) * gas) / gas - 1));
    energy = Math.max(energy, Math.abs(sei_kJL * B.NL * 1000 / (3600 * 0.5 * X * B.MW.NH3) / r.ec - 1)); }
  return [
    {id: "basis", what: `Ammonia, energy per kg and hydrogen feed at the design basis: ${num(CODE.feed_NLmin)} NL/min, ${100 * CODE.X}% conversion, ${CODE.sei_kJL} kJ/L`, against: `the results written in my code: ${CODE.ammonia} kg/h, ${CODE.energy} kWh/kg and ${CODE.hydrogen.toFixed(1)} kmol/h`, href: "https://github.com/mrezajbh/ECM_plama_ammonia",
      value: basis, limit: 1e-3, result: `${a.mNH3.toFixed(2)} kg/h, ${a.ec.toFixed(2)} kWh/kg and ${a.nH2.toFixed(2)} kmol/h: the same in the digits of the code`, extra: {ammonia: a.mNH3, energy: a.ec, hydrogen: a.nH2}},
    {id: "loschmidt", what: "Number density of the gas at 0 °C and 101.325 kPa", against: "the Loschmidt constant of CODATA 2018, 2.686 780 111 · 10^25 per m³", href: CODATA, value: Math.abs(N / LOSCHMIDT - 1), limit: 1e-9, result: "the same in all ten digits"},
    {id: "litre", what: `${B.NL} L/mol for a normal litre`, against: `the molar volume of an ideal gas at 0 °C and 101.325 kPa of CODATA 2018, ${VOLUME} L/mol`, href: CODATA, value: Math.abs(B.NL / VOLUME - 1), limit: 1e-5, result: `${sci(Math.abs(B.NL / VOLUME - 1))} apart`},
    {id: "heat", what: `Heating value of ammonia in my code, ${CODE.lhv} kWh/kg`, against: `NIST-JANAF enthalpies of formation of ammonia and water vapour: ${lhv.toFixed(3)} kWh/kg`, href: "https://janaf.nist.gov", value: Math.abs(CODE.lhv / lhv - 1), limit: 1e-3, result: `${(100 * Math.abs(CODE.lhv / lhv - 1)).toFixed(2)}% apart`},
    {id: "mass", what: "Hydrogen and nitrogen in", against: `ammonia out plus gas to recycle, ${num(runs)} random settings`, value: mass, limit: 1e-12, result: `largest difference ${sci(mass)} of the mass`},
    {id: "energy", what: "Energy per kg of ammonia, plasma power over ammonia flow", against: "the direct formula of the chart, energy input times molar volume over the ammonia made per mol of feed: the same settings", value: energy, limit: 1e-12, result: `largest difference ${sci(energy)}`},
  ];
}

export function windSolarChecks() {
  // rotor diameter in m and rated power in kW as the specification files of the archive give them (turbine-models 0.2.2)
  const SPEC = {iea34: ["IEA 3.4 MW", 130, 3370], dtu10: ["DTU 10 MW", 178.3, 10000], iea15: ["IEA 15 MW", 240, 15000]};
  // Betz: the share 4a(1 - a)^2 of the wind's power, a the fraction by which the rotor slows the wind; its largest value by golden-section search
  let lo = 0, hi = 0.5; const f = a => 4 * a * (1 - a) ** 2, g = (Math.sqrt(5) - 1) / 2;
  for (let i = 0; i < 200; i++) { const x1 = hi - g * (hi - lo), x2 = lo + g * (hi - lo); if (f(x1) < f(x2)) lo = x1; else hi = x2; }
  const betz = Math.abs(f((lo + hi) / 2) - B.BETZ);
  let top = 0, where = "", rated = 0; const peaks = {};
  for (const [k, [name, D, kW]] of Object.entries(SPEC)) { peaks[k] = 1000 * Math.max(...TURB[k].map(p => p[1])); rated = Math.max(rated, Math.abs(peaks[k] / kW - 1));
    for (const [v, MW] of TURB[k]) { const share = MW / B.windPower({v, D, cp: 1}); if (share > top) { top = share; where = `${name} at ${v} m/s`; } } }
  // the year in Western Denmark, counted again from the hourly values
  const W = json("../assets/data/west-denmark-2025.json"), net = W.wind.map((w, i) => w + W.solar[i] - W.use[i]), TWh = a => a.reduce((x, y) => x + y, 0) / 1e6;
  const again = {over: net.filter(x => x > 0).length, surplus: TWh(net.map(x => Math.max(0, x))), wind: TWh(W.wind), solar: TWh(W.solar), use: TWh(W.use)};
  const year = Math.max(again.over === DK1.over && net.length === DK1.hours ? 0 : 1, ...["surplus", "wind", "solar", "use"].map(k => Math.abs(DK1[k] / again[k] - 1)));
  const S = B.STO, mass = Math.max(Math.abs(S.h2oPerH2 - S.o2PerH2 - 1), Math.abs(S.h2PerMeOH + S.co2PerMeOH - 1 - B.MW.H2O / B.MW.CH3OH), Math.abs(S.h2PerNH3 + S.n2PerNH3 - 1));
  return [
    {id: "betz", what: "The Betz limit, 16/27", against: "the largest value of 4a(1 − a)², the share of the wind's power that a rotor can take when it slows the wind by the fraction a (Betz 1920)", href: "https://doi.org/10.1260/0309-524X.37.4.441", value: betz, limit: 1e-12, result: `${f((lo + hi) / 2).toFixed(6)} at a = ${((lo + hi) / 2).toFixed(4)}`},
    {id: "curves", what: "Largest share of the wind's power in the three published power curves", against: `the Betz limit, ${(100 * B.BETZ).toFixed(1)}%`, value: top, limit: B.BETZ, result: `${(100 * top).toFixed(1)}%, ${where}`, extra: {where}},
    {id: "rated", what: "Highest power of each published curve", against: `the rated power in the archive's own specification: ${Object.values(SPEC).map(s => num(s[2])).join(", ")} kW`, href: "https://doi.org/10.11578/dc.20210112.1", value: rated, limit: 0.07,
      result: `${Object.keys(SPEC).map(k => num(Math.round(peaks[k]))).join(", ")} kW: the curve of the ${SPEC.dtu10[0]} turbine rises ${(100 * (peaks.dtu10 / SPEC.dtu10[2] - 1)).toFixed(1)}% above its rating`, extra: {peaks}},
    {id: "year", what: `The year 2025 in Western Denmark: ${num(DK1.over)} hours with a surplus, ${DK1.surplus} TWh of surplus, ${DK1.wind} TWh of wind, ${DK1.solar} TWh of solar power and ${DK1.use} TWh of consumption`, against: `the ${num(net.length)} hourly values of Energinet, counted again`, href: "https://www.energidataservice.dk/tso-electricity/productionconsumptionsettlement",
      value: year, limit: 5e-4, result: `the same hours, and the sums within ${sci(year)}`, extra: again},
    {id: "mass", what: "Mass in and mass out of electrolysis, methanol synthesis and ammonia synthesis", against: "the mass ratios of the page, from the molar masses", value: mass, limit: 1e-12, result: `largest difference ${sci(mass)} kg per kg`},
  ];
}

// The page "Gas compression": the model against CoolProp, which evaluates the same equations of state with its own code,
// against a record of the US Department of Energy, against the closed formula for an ideal gas, and against the second law.
const DOE = "https://www.hydrogen.energy.gov/pdfs/9013_energy_requirements_for_hydrogen_gas_compression.pdf", COOLPROP = "https://doi.org/10.1021/ie4033999";
const RECORD = [1.05, 1.15, 1.35, 1.47, 1.02];   // kWh/kg at 300 K: from 20 bar to 350, 440, 700 and 880 bar, and from 1 atm to 20 bar (record 9013; its introduction says 1.36 for 700 bar)
export function gasChecks() {
  const eos = json("../assets/data/gas-eos.json").gases, ref = json("./data/gas-coolprop.json"), rnd = random(23), keys = Object.keys(eos);
  let rho = 0, hs = 0, nStates = 0, work = 0, temp = 0, nStages = 0, tw = 0, tq = 0, nTrains = 0, vap = 0, nVap = 0;
  for (const k of keys) {
    const G = gas(eos[k]), r = ref.gases[k];
    for (const [T, p, d, h, sm] of r.states) { const st = G.state(T, p); nStates++;
      rho = Math.max(rho, Math.abs(st.rho / d - 1)); hs = Math.max(hs, Math.abs(st.h - h) / (G.R * T), Math.abs(st.s - sm) / G.R); }
    for (const [T1, p1, p2, eta, T2s, T2, w] of r.stages) { const x = stage(G, G.state(T1, p1), p2, eta); nStages++;
      work = Math.max(work, Math.abs(x.work / w - 1)); temp = Math.max(temp, Math.abs(x.isentropic.T - T2s), Math.abs(x.out.T - T2)); }
    for (const [T1, Tcool, p1, p2, N, eta, w, q] of r.trains) { const c = compressor(G, {p1, p2, T1, Tcool, stages: N, eta}); nTrains++;
      tw = Math.max(tw, Math.abs(c.work / w - 1)); tq = Math.max(tq, Math.abs(c.heat - q) / w); }
    for (const [T, ps] of r.saturation || []) { vap = Math.max(vap, Math.abs(G.vapourPressure(T) / ps - 1)); nVap++; }
  }
  // work of compression at a constant 300 K: (h2 - h1) - T (s2 - s1)
  const H = gas(eos.hydrogen), iso = ref.isothermal_hydrogen.map(([T, p1, p2]) => { const a = H.state(T, p1), b = H.state(T, p2); return ((b.h - a.h) - T * (b.s - a.s)) / H.M / 3.6e6; });
  const doe = Math.max(...iso.map((w, i) => Math.abs(w / RECORD[i] - 1)));
  // the station of the record: 20 to 440 bar at 300 K with its isentropic efficiency of 56% and its motor efficiency of 92%. The record gives no number of stages.
  const station = [2, 3, 4, 5, 8].map(N => [N, compressor(H, {p1: 2e6, p2: 4.4e7, T1: 300, Tcool: 300, stages: N, eta: 0.56}).work / 3.6e6 / 0.92]);
  // argon is an ideal gas of single atoms once the residual part of its equation is left out: cp = 5/2 R, so the work of a stage has a closed formula
  const A = gas(eos.argon, true); let closed = 0, nIdeal = 0;
  for (; nIdeal < 1000; nIdeal++) { const T1 = between(rnd, 273.15, 373.15), p1 = 1e5 * 10 ** between(rnd, 0, 2.5), ratio = between(rnd, 1.1, 3), eta = between(rnd, 0.7, 1);   // the outlet stays under 700 K, the limit for argon
    const x = stage(A, A.state(T1, p1), p1 * ratio, eta), cp = 2.5 * A.R; closed = Math.max(closed, Math.abs(x.work / (cp * T1 * (ratio ** (A.R / cp) - 1) / eta / A.M) - 1)); }
  // random compressors over the whole range of the sliders: the second law and the energy balance
  let below = -Infinity, closest = Infinity, balance = 0, ran = 0, tried = 0;
  for (const k of keys) { const G = gas(eos[k]);
    for (let i = 0; i < 500; i++) { const p1 = 10 ** between(rnd, 0, Math.log10(500)), p2 = p1 * 10 ** between(rnd, 0.03, Math.log10(1000 / p1));
      const c = compressor(G, {p1: p1 * 1e5, p2: p2 * 1e5, T1: between(rnd, 273.15, 373.15), Tcool: between(rnd, 273.15, 373.15), stages: 1 + Math.floor(8 * rnd()), eta: between(rnd, 0.4, 1)}); tried++;
      if (c.error) continue; ran++;
      below = Math.max(below, (c.least - c.work) / c.work); if (c.least > 0) closest = Math.min(closest, c.work / c.least - 1);
      balance = Math.max(balance, Math.abs((c.work - c.heat) - (c.last.h - c.first.h) / G.M) / c.work); } }
  return [
    {id: "states", what: "Density, enthalpy and entropy of the six gases", against: `${ref.program} with the same equations of state: ${num(nStates)} states between 0 °C and the upper temperature of each equation, 0.1 to 1,000 bar`, href: COOLPROP,
      value: Math.max(rho, hs), limit: 1e-9, result: `largest difference ${sci(rho)} of the density, ${sci(hs)} of the enthalpy over RT and of the entropy over R`, extra: {states: nStates, stages: nStages, trains: nTrains}},
    {id: "stages", what: "Work and outlet temperature of one stage", against: `${ref.program}: ${num(nStages)} stages from 0 to 60 °C and 1 to 350 bar at the inlet, pressure ratios 1.5 to 4, isentropic efficiency 100% and 75%`, href: COOLPROP,
      value: work, limit: 1e-7, result: `work within ${sci(work)}, outlet temperature within ${sci(temp)} K`},
    {id: "trains", what: "Work and heat of whole compressors with coolers", against: `the same chain of stages and coolers computed with ${ref.program} alone: ${num(nTrains)} compressors of 2, 3 and 5 stages, up to 1,000 bar`, href: COOLPROP,
      value: Math.max(tw, tq), limit: 1e-7, result: `work within ${sci(tw)}, heat within ${sci(tq)} of the work`},
    {id: "doe", what: "Least work to compress hydrogen at a constant 300 K", against: `record 9013 of the hydrogen program of the US Department of Energy (2009): ${RECORD.slice(0, 4).join(", ")} kWh/kg from 20 bar to 350, 440, 700 and 880 bar, and ${RECORD[4]} from 1 atm to 20 bar`, href: DOE,
      value: doe, limit: 0.02, result: `${iso.map(w => w.toFixed(3)).join(", ")} kWh/kg: up to ${(100 * doe).toFixed(1)}% above the record, which gives three digits`, extra: {work: iso, record: RECORD, station}},
    {id: "ideal", what: "Work of a stage for argon without the residual part of its equation", against: `the closed formula for an ideal gas with cp = 5/2 R, in ${num(nIdeal)} random stages`, value: closed, limit: 1e-12, result: `largest difference ${sci(closed)}`},
    {id: "second-law", what: "Work at the shaft", against: `the least work that the second law allows, in ${num(ran)} random compressors of the six gases over the whole range of the sliders`, value: Math.max(0, below), limit: 1e-9,
      result: `never below it; the closest of them needs ${(100 * closest).toFixed(1)}% more`, extra: {tried, ran}},
    {id: "balance", what: "Work at the shaft minus the heat taken away", against: "the enthalpy that the gas gains between the inlet and the delivery, the same compressors", value: balance, limit: 1e-12, result: `largest difference ${sci(balance)} of the work`},
    {id: "vapour", what: "Vapour pressure of carbon dioxide from the short equation", against: `${ref.program}, which finds it from the equation of state: ${nVap} temperatures from 0 to 30.35 °C`, href: COOLPROP,
      value: vap, limit: 2e-5, result: `within ${(100 * vap).toFixed(4)}%`},
  ];
}

/* ---------- the limit of the methanol chart of literature.html: the highest yield at equilibrium ---------- */
// a table file with quoted fields
function csv(text) {
  const rows = []; let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
export function methanolLimitChecks() {
  const D = json("../assets/data/co2-methanol.json"), ref = json("data/methanol-limit.json"), th = D.thermo;
  const Ts = ref.states.map(s => s[0]), ps = ref.states.map(s => s[1]), hs = ref.states.map(s => s[2]);
  const worst = Math.max(...ref.states.map(([t, p, h, y]) => Math.abs(methanolLimit(th, t + 273.15, p, h) - y)));
  // the lines of the chart are stored with four digits
  const lines = Object.entries(D.limit).flatMap(([p, L]) => L.map(([t, v]) => Math.abs(100 * methanolLimit(th, t + 273.15, +p, 3) - v) / v));
  // the table file gives the limit of every published result with three digits, for its own temperature, pressure and gas mixture
  const [head, ...rows] = csv(fs.readFileSync(here("../assets/data/co2-methanol.csv"), "utf8")), col = k => head.indexOf(k);
  const [cT, cp, ch, cl] = ["temperature_K", "pressure_bar", "H2_per_CO2", "thermodynamic_limit_percent"].map(col);
  const file = rows.map(r => Math.abs(100 * methanolLimit(th, +r[cT], +r[cp], +r[ch]) - r[cl]) / r[cl]);
  const table = Math.max(...file);
  return [
    {id: "cantera", what: "Highest yield of methanol at equilibrium", against: `${ref.program}, whose equilibrium solver finds the mixture of CO2, H2, CH3OH and H2O: ${num(ref.states.length)} states, ${Math.min(...Ts)} to ${Math.max(...Ts)} °C, ${Math.min(...ps)} to ${Math.max(...ps)} bar, ${Math.min(...hs)} to ${Math.max(...hs)} H2 per CO2`,
      href: "https://cantera.org", value: worst, limit: 1e-9, result: `largest difference ${sci(worst)} mol of methanol per mol of CO2 fed`, extra: {states: ref.states.length}},
    {id: "lines", what: "The lines of the chart", against: `the same limit, computed again for their ${num(lines.length)} points`, value: Math.max(...lines), limit: 5e-4, result: `within ${sci(Math.max(...lines))} of the value; the lines are stored with four digits`, extra: {points: lines.length}},
    {id: "table", what: "The limit of every published result in the table file", against: `the same limit for its own temperature, pressure and gas mixture, ${num(file.length)} results`, value: table, limit: 5.1e-3, result: `within ${sci(table)} of the value; the file gives three digits`, extra: {results: file.length}},
  ];
}

export const allChecks = () => ({"reaction-equilibrium": equilibriumChecks(), "ammonia-plant": plantChecks(), "e-methanol-plant": methanolPlantChecks(), "levelized-cost": costChecks(), "gas-compression": gasChecks(), "gpu-chip-heat": chipChecks(), "co2-ionic-liquid": absorbChecks(), "pcm-solar-melting": meltChecks(), "methanol-limit": methanolLimitChecks(),
  "wind-solar-fuel": windSolarChecks(), "pem-electrolyzer": electrolyzerChecks(), "pem-fuel-cell": fuelCellChecks(), "microwave-plasma-co2": microwaveChecks(),
  "gliding-arc-co2": glidingArcChecks(), "dbd-plasma-ammonia": dbdChecks(), "co2-capture-minimum-work": captureChecks(), "game": gameChecks(), "desk": deskChecks(), "theory": theoryChecks()});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = allChecks();
  for (const [tool, list] of Object.entries(all)) for (const c of list) console.log(tool.padEnd(22), c.id.padEnd(10), String(c.value).padEnd(24), "limit", c.limit, "|", c.what, "|", c.against, "|", c.result);
  if (process.argv.includes("--write")) { fs.writeFileSync(here("../assets/data/checks.json"), JSON.stringify(all, null, 1) + "\n"); console.log("written assets/data/checks.json"); }
}
