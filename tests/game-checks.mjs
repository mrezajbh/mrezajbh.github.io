// Checks of the game "Mill to Molecule" (assets/js/game): its numbers against statistics, its balances, and saved games against played ones.
import fs from "node:fs";
import {G} from "../assets/js/game/data.js";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import {GROUPS} from "../assets/js/game/follow.js";
import {randomPlan} from "../tools/game/random.mjs";
import {fairDifference, stopped} from "./climate-checks.mjs";
const ref = JSON.parse(fs.readFileSync(new URL("./data/game-denmark.json", import.meta.url)));
export const GAMES = 60;
function random(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const num = v => Math.round(v).toLocaleString("en-US"), pct = (v, d = 0) => (100 * v).toFixed(d) + "%", sum = v => v.reduce((a, b) => a + b, 0);

// the real Denmark's choices, decade by decade. Peat is left out where the statistics of CO2 leave it out: outside the two wars.
// The game has no oil fields, no refineries and sells no power on balance: their CO2 (ref, from the energy statistics) is taken off the statistics of CO2.
export function realPath() {
  let s = E.start(); const rows = [];
  while (s.t <= L.LASTREAL) { s = E.step(s, L.history(s)); const R = s.last, x = R.co2, t = R.t;
    const y = 1850 + 10 * t, out = (ref.ownFuelMt[y] || 0) + (ref.coalForPowerSoldMt[y] || 0);
    rows.push({t, year: y, game: x.coal + x.oil + x.gas + (t === 6 || t === 9 ? x.peat : 0) - R.flights, real: G.real[t] - G.cement[t] - out, out, all: x.net, wind: R.power.wind + R.power.sea, R}); }
  return {rows, s};
}
let games = null;
export function played() {
  if (games) return games; games = [];
  for (let n = 0; n < GAMES; n++) { const rnd = random(100 + n), T = [], steps = []; let s = E.start();
    while (s.t < E.N) { const P = randomPlan(s, rnd), helped = rnd() < .2; T.push(C.encodeTurn(s, P, helped)); const was = s; s = E.step(s, P); steps.push([was, s, P]); }
    games.push({text: C.join(T), s, steps}); }
  return games;
}
export function gameChecks() {
  const {rows} = realPath(), from = rows.filter(r => r.year >= 1860), g = 10 * sum(from.map(r => r.game)), r = 10 * sum(from.map(q => q.real));
  const late = rows.filter(q => q.year >= 1870), off = late.map(q => q.game / q.real - 1), worst = Math.max(...off.map(Math.abs)), near = off.filter(x => Math.abs(x) <= .08).length, at = late[off.findIndex(x => Math.abs(x) === worst)].year;
  const wind = Object.entries(ref.windPowerTWh).map(([y, v]) => [y, rows.find(q => q.year === +y).wind, v]), dw = Math.max(...wind.map(([, a, b]) => Math.abs(a - b)));
  const gases = Object.entries(ref.allGasesMt).map(([y, v]) => [y, rows.find(q => q.year === +y).all, v]), dg = Math.max(...gases.map(([, a, b]) => Math.abs(a / b - 1))), left = 10 * sum(from.map(q => q.out));
  const P = played(); let bal = 0, nb = 0, wrong = 0, below = 0;
  for (const x of P) { const q = C.replay(x.text); if (q.deg !== x.s.deg || q.wel !== x.s.wel || q.co2.some((v, i) => v !== x.s.co2[i]) || q.clock.some((v, i) => v !== x.s.clock[i])) wrong++;
    for (const [, s] of x.steps) { const R = s.last, p = R.power, t = R.t; let bat = 0; for (let a = 0; a < E.A; a++) for (let b = 0; b <= t; b++) bat += s.built[(L.K.battery * E.A + a) * E.N + b];
      if (bat || !R.el) continue; nb++; const made = p.water + p.nuclear + p.wind + p.sea + p.sun + p.wood + p.h2 + p.gas + p.oil + p.coal + p.imp, used = R.el - p.miss + p.cur + p.exp + sum(R.grid.map(o => o.ez)); bal = Math.max(bal, Math.abs(made - used) / R.el); }
  }
  const hours = Math.max(...[["wind", 1000], ["wind", 3400], ["sea", 3067], ["sea", 4900], ["sun", 1343], ["sun", 1515]].flatMap(([k, h]) => [0, 1].map(e => Math.abs(sum([...E.shape(k, e, h)]) * 3 / h - 1))));
  const earth = sum(GROUPS[GROUPS.length - 1].real.slice(0, 17));      // decades of the 1850s to the 2010s
  const fair = fairDifference(), end = stopped(), sign = x => (x < 0 ? "−" : x > 0 ? "+" : "") + Math.abs(x).toFixed(2);
  return [
    {id: "history", what: "CO2 of 1860 to 2029 with the choices of the real Denmark", against: `the emissions of Denmark from fuels (Our World in Data with the Global Carbon Budget, without cement), less ${num(left)} million tonnes that the game leaves out: the own fuel of oil and gas fields and refineries, and coal for power sold abroad (Danish Energy Agency)`, href: "https://github.com/owid/co2-data",
      value: Math.abs(g / r - 1), limit: .03, result: `${num(g)} million tonnes in the game, ${num(r)} in reality (${g < r ? "−" : "+"}${pct(Math.abs(g / r - 1), 1)})`},
    {id: "decades", what: "CO2 of each decade from the 1870s to the 2020s, the same choices", against: "the same data", value: worst, limit: .2,
      result: `${near} of ${late.length} decades within 8%; the largest difference is ${pct(worst)} in the ${at}s`},
    {id: "gases", what: "All greenhouse gases of the 1990s to the 2020s, with land and forest, the same choices", against: "the official inventory of Denmark (Aarhus University). The game takes its gases of farms, waste and land from it, but not the CO2 of fuels", href: "https://envs.au.dk/fileadmin/envs/Emission_inventories/GHG/GHG_table.htm", value: dg, limit: .1,
      result: gases.map(([y, a, b]) => `${a.toFixed(1)} against ${b.toFixed(1)} (${y}s)`).join(", ") + " Mt CO2e a year"},
    {id: "earth", what: "Warming until 2020 by the greenhouse gases of all countries, with the equation of the game", against: "the assessment for the mean of 2015 to 2024: 1.51 °C, with a range of 1.0 to 2.0 °C (Forster et al. 2025, table 6)", href: "https://doi.org/10.5194/essd-17-2641-2025", value: Math.abs(earth - 1.51), limit: .5, result: `${earth.toFixed(2)} °C`},
    {id: "fair", what: "The climate model of the Earth window, on a made path of all gases up and down", against: `the Python package of the model, fair 2.2.5 (Leach et al. 2021), with the same parameters: ${fair.sets} of the 500 sets, ${fair.years} years between 1799 and 2199`, href: "https://doi.org/10.5194/gmd-14-3007-2021",
      value: fair.t, limit: 3e-4, result: `at most ${fair.t.toFixed(5)} °C and ${fair.ppm.toFixed(3)} ppm of CO2 apart`},
    {id: "stop", what: "How the warming goes on in 50 years after CO2 stops at 3,667 billion tonnes, mean of 500 calculated Earths", against: "18 climate models: between −0.36 and 0.29 °C, mean −0.07 °C (MacDougall et al. 2020)", href: "https://doi.org/10.5194/bg-17-2987-2020",
      value: Math.abs(end.mean + .07), limit: .2, result: `${sign(end.mean)} °C, 90 of 100 between ${sign(end.low)} and ${sign(end.high)} °C`},
    {id: "tcre", what: "Warming for each 1,000 billion tonnes of CO2 in the same runs, middle of 500", against: "the assessment of the IPCC (2021): 0.45 °C, likely 0.27 to 0.63 °C", href: "https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/",
      value: Math.abs(end.tcre[1] - .45), limit: .18, result: `${end.tcre[1].toFixed(2)} °C, two of three between ${end.tcre[0].toFixed(2)} and ${end.tcre[2].toFixed(2)} °C`},
    {id: "wind", what: "Wind power in the 2000s and 2010s, with the turbines of the real Denmark", against: "the energy statistics of the Danish Energy Agency", href: "https://ens.dk/en/analyses-and-statistics/annual-and-monthly-statistics", value: dw, limit: 1.5,
      result: wind.map(([y, a, b]) => `${a.toFixed(1)} against ${b.toFixed(1)} TWh a year in the ${y}s`).join(", ")},
    {id: "balance", what: "Power from all sources against its use, hydrogen and surplus", against: `cables abroad included; the balance must close: ${num(nb)} decades of ${GAMES} random games`, value: bal, limit: 1e-9, result: `largest error ${bal.toExponential(1).replace("e-", " · 10^-").replace("e+", " · 10^")} of the need`},
    {id: "hours", what: "Hours at full power of the stretched wind and sun curves of 2025", against: "the hours in the data sheets, for wind on land, at sea and sun in both parts of the country", value: hours, limit: 1e-6, result: `within ${hours.toExponential(1).replace("e-", " · 10^-")}`},
    {id: "replay", what: "Games saved as a text and played again", against: `the same ${GAMES} random games as they were played`, value: wrong, limit: 0, result: wrong ? `${wrong} games differ` : "no difference in any number"},
  ];
}
