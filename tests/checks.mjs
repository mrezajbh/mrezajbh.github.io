// The numbers of the "Checks" table of every tool page. Each check compares a model of src/tools with
// something outside it: another program, a published table or a balance that must close.
//   node tests/checks.mjs            prints the checks
//   node tests/checks.mjs --write    stores them in assets/data/checks.json, from where the pages take them
// tests/*.test.mjs fail if a value is over its limit or if the stored file no longer matches.
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {equilibrium, reaction, gRT, R, P_REF} from "../src/tools/equilibrium.js";
import {SPECIES} from "../src/tools/thermo.js";
import {annuity, levelized, fromTable, LHV_H2} from "../src/tools/cost.js";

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
  return [
    {id: "pypsa", what: "Annuity factor", against: `the ${PYPSA.length} examples in the documentation of PyPSA`, href: "https://github.com/PyPSA/PyPSA/blob/master/pypsa/costs.py", value: miss, limit: 0, result: miss ? `${miss} examples differ` : `the same in all printed digits (${PYPSA.map(([r, n]) => annuity(r, n).toFixed(4)).join(", ")})`},
    {id: "worth", what: "Payments of the annuity, discounted to today", against: `the investment, for ${num(pairs)} pairs of rate (0.5 to 15%) and lifetime (5 to 60 years)`, value: worth, limit: 1e-12, result: `largest difference ${sci(worth)} of the investment`},
    {id: "crf", what: "Annuity factor", against: "the capital recovery factor as the National Laboratory of the Rockies writes it, same pairs", href: "https://www.nlr.gov/analysis/tech-lcoe-documentation", value: crf, limit: 1e-12, result: `largest difference ${sci(crf)}`},
    {id: "wind", what: "Yearly cost of wind turbines per MW, with the rate of interest of my ammonia model", against: `that model, a linear program in Python with the same cost data: ${windRuns} runs`, href: "tool-ammonia-plant.html", value: wind, limit: 2e-4, result: `largest difference ${pct(wind, 3)}`},
    {id: "cell", what: "Yearly cost of electrolyzers per MW, same rate", against: `the same model: ${cellRuns} runs with the electrolyzer cost of the cost data`, href: "tool-ammonia-plant.html", value: cell, limit: 2e-4, result: `largest difference ${pct(cell, 3)}`},
    {id: "lhv", what: `Lower heating value of hydrogen, ${LHV_H2.toFixed(2)} kWh per kg from the thermodynamic data of this site`, against: `electricity per kg times hydrogen output in data sheet 86 of the Danish Energy Agency, ${S.years.length} years: ${sheet[0].toFixed(2)} kWh per kg`, value: lhv, limit: 2e-3, result: `${pct(lhv)} apart`, extra: {site: LHV_H2, sheet: sheet[0]}},
    {id: "mean", what: "Years between two years of a data sheet (2025, 2035, 2045)", against: `the mean of the neighbouring years, ${filled} values of investment, variable cost and lifetime in the cost data`, value: mean, limit: 1e-4, result: `largest difference ${sci(mean)}: the cost data fill these years with the mean, and so does this page for the full-load hours`},
  ];
}

export const allChecks = () => ({"reaction-equilibrium": equilibriumChecks(), "ammonia-plant": plantChecks(), "levelized-cost": costChecks()});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = allChecks();
  for (const [tool, list] of Object.entries(all)) for (const c of list) console.log(tool.padEnd(22), c.id.padEnd(10), String(c.value).padEnd(24), "limit", c.limit, "|", c.what, "|", c.against, "|", c.result);
  if (process.argv.includes("--write")) { fs.writeFileSync(here("../assets/data/checks.json"), JSON.stringify(all, null, 1) + "\n"); console.log("written assets/data/checks.json"); }
}
