// Run with: npm test
// 1. Every check of tests/checks.mjs stays within its limit, and the numbers that the pages show
//    (assets/data/checks.json) are the numbers of this run.
// 2. The reaction systems of the page converge over their whole range of inputs.
// 3. Inputs without an answer are refused.
// 4. The cost data of the page "Levelized cost" are complete, and its formula behaves as it must.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {allChecks} from "./checks.mjs";
import {equilibrium, reaction} from "../src/tools/equilibrium.js";
import {SYSTEMS} from "../src/tools/equilibrium-ui.js";
import {annuity, levelized, fromTable} from "../src/tools/cost.js";

const stored = JSON.parse(fs.readFileSync(new URL("../assets/data/checks.json", import.meta.url), "utf8"));
const fresh = allChecks();

for (const [tool, list] of Object.entries(fresh)) for (const c of list) {
  test(`${tool}: ${c.what}, compared with ${c.against}`, () => {
    assert.ok(c.value <= c.limit, `${c.value} is over the limit ${c.limit}`);
    const s = (stored[tool] || []).find(x => x.id === c.id);
    assert.ok(s, "missing in assets/data/checks.json: run npm run checks");
    if (c.limit < 1e-6) assert.ok(s.value <= c.limit);            // rounding noise: both runs must be below the limit
    else { assert.ok(Math.abs(s.value - c.value) <= 1e-9 * Math.max(1, Math.abs(c.value)), "assets/data/checks.json is out of date: run npm run checks"); assert.equal(s.result, c.result); }
  });
}
test("assets/data/checks.json holds no check that no longer exists", () => {
  for (const [tool, list] of Object.entries(stored)) for (const s of list) assert.ok((fresh[tool] || []).some(c => c.id === s.id), `${tool}/${s.id}`);
});

test("reaction equilibrium: all 12 systems of the page converge from the lowest to the highest temperature, pressure and feed", () => {
  let states = 0;
  for (const sys of SYSTEMS.flatMap(g => g[1])) {
    const [lo, hi] = sys.T, ratios = sys.feed.length > 1 ? [sys.feed[1][2], sys.feed[1][1], sys.feed[1][3]] : [null];
    for (const ratio of ratios) for (const p of [0.01, 1, 30, 300]) for (let i = 0; i <= 20; i++) {
      const T = lo + (hi - lo) * i / 20, feed = Object.fromEntries(sys.feed.map(([k, n], j) => [k, j === 1 ? ratio : n]));
      const r = equilibrium({T, p, feed, species: sys.species}); states++;
      assert.ok(r.converged, `${sys.id} at ${T} K, ${p} bar, ratio ${ratio}`);
      for (const k of r.species) assert.ok(r.n[k] >= 0 && Number.isFinite(r.n[k]), `${sys.id}: amount of ${k}`);
    }
  }
  assert.ok(states > 2000);
});

test("reaction equilibrium: an equilibrium constant follows from the amounts at equilibrium", () => {
  // water-gas shift at 1,000 K: K = n(CO2) n(H2) / (n(CO) n(H2O)), whatever the pressure
  for (const p of [0.1, 1, 50]) {
    const r = equilibrium({T: 1000, p, feed: {CO: 1, H2O: 2}, species: ["CO", "H2O", "CO2", "H2"]});
    const K = r.n.CO2 * r.n.H2 / (r.n.CO * r.n.H2O);
    assert.ok(Math.abs(K / reaction({CO: -1, H2O: -1, CO2: 1, H2: 1}, 1000).K - 1) < 1e-9);
  }
});

test("reaction equilibrium: inputs without an answer are refused", () => {
  assert.throws(() => equilibrium({T: 100, p: 1, feed: {CO2: 1}, species: ["CO"]}), RangeError);
  assert.throws(() => equilibrium({T: 1000, p: 0, feed: {CO2: 1}, species: ["CO"]}), RangeError);
  assert.throws(() => equilibrium({T: 1000, p: 1, feed: {}, species: ["CO"]}), RangeError);
  assert.throws(() => equilibrium({T: 1000, p: 1, feed: {CO2: 1}, species: ["Xe"]}), RangeError);
  assert.throws(() => equilibrium({T: 1000, p: 1, feed: {CO2: 1}, species: ["CO", "C(gr)"]}), RangeError);   // the balances fix every amount
});

const COST = JSON.parse(fs.readFileSync(new URL("../assets/data/levelized-cost.json", import.meta.url), "utf8"));

test("levelized cost: the cost data hold a number for every year, and each value names its source", () => {
  assert.deepEqual(COST.years, [2020, 2025, 2030, 2035, 2040, 2045, 2050]);
  for (const [id, tech] of Object.entries(COST.tech)) {
    for (const row of ["investment", "FOM", "lifetime"]) assert.ok(tech[row], `${id} has no ${row}`);
    assert.ok(tech.makes === "hydrogen" ? tech.efficiency : tech.hours, `${id}: efficiency or full-load hours`);
    for (const row of ["investment", "FOM", "VOM", "lifetime", "efficiency", "hours"]) if (tech[row]) {
      assert.equal(tech[row].values.length, COST.years.length, `${id} ${row}`);
      for (const v of tech[row].values) assert.ok(Number.isFinite(v) && v > 0, `${id} ${row}: ${v}`);
      assert.ok(tech[row].source.length > 5, `${id} ${row} names no source`);
    }
  }
});

test("levelized cost: the parts add up, and cost times output is the cost of a year", () => {
  for (const tech of Object.values(COST.tech)) COST.years.forEach((_, i) => {
    for (const rate of [0, 0.03, 0.07, 0.12]) for (const price of [0, 40]) {
      const x = {...fromTable(tech, i), rate, price}; if (!x.hours) x.hours = 4000;
      const c = levelized(x), close = (a, b) => assert.ok(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), `${a} against ${b}`);
      close(c.capital + c.fixed + c.variable + c.input, c.total);
      close((c.capital + c.fixed) * c.output, c.yearly);                                   // EUR per MWh times MWh per kW and year
      close(c.annuity, annuity(rate, x.lifetime));
    }
  });
});

test("levelized cost: more full-load hours never cost more, and a higher rate never costs less", () => {
  const x = fromTable(COST.tech.wind, 2);
  let last = Infinity; for (let h = 500; h <= 8760; h += 20) { const c = levelized({...x, rate: 0.07, hours: h}).total; assert.ok(c < last); last = c; }
  last = 0; for (let r = 0; r <= 0.2; r += 0.0025) { const c = levelized({...x, rate: r}).total; assert.ok(c > last); last = c; }
  assert.ok(Math.abs(annuity(1e-12, 20) - 0.05) < 1e-12, "a rate close to zero gives 1 / lifetime");
});

test("levelized cost: inputs without an answer are refused", () => {
  const x = {...fromTable(COST.tech.wind, 2), rate: 0.07};
  for (const bad of [{hours: 0}, {hours: 9000}, {lifetime: 0}, {lifetime: NaN}, {rate: -1}, {rate: Infinity}, {investment: -1}, {efficiency: 0}, {price: -5}, {fom: NaN}])
    assert.throws(() => levelized({...x, ...bad}), RangeError, JSON.stringify(bad));
});
