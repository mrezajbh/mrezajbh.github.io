// Run with: npm test
// 1. Every check of tests/checks.mjs stays within its limit, and the numbers that the pages show
//    (assets/data/checks.json) are the numbers of this run.
// 2. The reaction systems of the page converge over their whole range of inputs.
// 3. Inputs without an answer are refused.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {allChecks} from "./checks.mjs";
import {equilibrium, reaction} from "../src/tools/equilibrium.js";
import {SYSTEMS} from "../src/tools/equilibrium-ui.js";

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
