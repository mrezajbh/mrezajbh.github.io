// Run with: npm test
// 1. Every check of tests/checks.mjs stays within its limit, and the numbers that the pages show
//    (assets/data/checks.json) are the numbers of this run.
// 2. The reaction systems of the page converge over their whole range of inputs.
// 3. Inputs without an answer are refused.
// 4. The cost data of the page "Levelized cost" are complete, and its formula behaves as it must.
// 5. The page "Gas compression" gives a result or a reason for every setting of its sliders, and obeys the second law.
// 6. The limit of the methanol chart of literature.html behaves as an equilibrium must, and refuses conditions without an answer.
// 7. The data of the e-methanol plant explorer are complete, and the helpers of the year chart that both plant explorers draw with
//    give the dates and paths they must.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {allChecks} from "./checks.mjs";
import {equilibrium, reaction} from "../src/tools/equilibrium.js";
import {SYSTEMS} from "../src/tools/equilibrium-ui.js";
import {annuity, levelized, synthesis, ammoniaNeeds, methanolNeeds, boilerHeat, capture, chain, methanolChain, fromTable, hoursAxis, SPAN, LHV_H2} from "../src/tools/cost.js";
import {gas, compressor} from "../src/tools/gas.js";
import {limit as methanolLimit, lnK as methanolLnK} from "../assets/js/methanol-limit.js";
import {dayName, line, area, band, steps, START, MONTH} from "../src/tools/ui.js";
import {NAME as METHANOL_PARTS, USE as METHANOL_USE} from "../src/tools/methanol-plant-ui.js";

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
    const has = {electricity: "hours", hydrogen: "efficiency", heat: "efficiency", ammonia: "needs", methanol: "needs", co2: "needs"}[tech.makes];
    assert.ok(has && tech[has], `${id}: efficiency, amounts taken in or full-load hours`);
    for (const [name, need] of Object.entries(tech.needs || {})) {
      assert.equal(need.values.length, COST.years.length, `${id} ${name}`);
      for (const v of need.values) assert.ok(Number.isFinite(v) && v > 0, `${id} ${name}: ${v}`);
      assert.ok(need.source.length > 5, `${id} ${name} names no source`);
    }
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
  const plant = {...fromTable(COST.tech.ammonia, 2), rate: 0.07, hours: 4000};
  for (const bad of [{amount: -1, price: 100}, {amount: 1, price: -1}, {amount: NaN, price: 100}, {amount: 1, price: Infinity}, {amount: 1}])
    assert.throws(() => synthesis({...plant, inputs: {hydrogen: bad}}), RangeError, JSON.stringify(bad));
});

// the slider of the full-load hours goes from 500 to 8,760 in steps of 10
test("levelized cost: the chart of cost against hours never asks for more hours than a year has, wherever the slider stands", () => {
  for (const [id, span] of Object.entries(SPAN)) for (let hours = 500; hours <= 8760; hours += 10) {
    const {lo, hi, xs} = hoursAxis(span, hours);
    assert.ok(lo > 0 && lo <= hours && hours <= hi && hi <= 8760, `${id} at ${hours} hours: ${lo} to ${hi}`);
    assert.equal(xs.length, 61); assert.equal(xs[0], lo); assert.equal(xs[60], hi);
    for (let i = 1; i < xs.length; i++) assert.ok(xs[i] > xs[i - 1], `${id} at ${hours} hours: the hours do not rise at step ${i}`);
    assert.ok(Number.isFinite(levelized({...fromTable(COST.tech.wind, 2), rate: 0.07, hours: hi}).total), `${id} at ${hours} hours`);
  }
  // every plant of the list has a span (the boiler and the capture unit are steps of the methanol chain and have no chart)
  assert.deepEqual(Object.keys(SPAN).sort(), Object.keys(COST.tech).filter(k => ["electricity", "hydrogen", "ammonia", "methanol"].includes(COST.tech[k].makes)).sort());
});

const SOURCES = Object.keys(COST.tech).filter(k => COST.tech[k].makes === "electricity");
const near = (a, b, what = "") => assert.ok(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), `${what} ${a} against ${b}`);

test("levelized cost: ammonia costs what its plant, its hydrogen and its electricity cost, and each step of the chain is the page of that step", () => {
  assert.deepEqual(SOURCES, ["wind", "offshore", "pv", "pv-tracking"]);
  for (const source of SOURCES) COST.years.forEach((_, i) => { for (const rate of [0, 0.07, 0.12]) for (const asu of [true, false]) {
    const c = chain(COST, source, i, rate, asu), S = fromTable(COST.tech[source], i), E = fromTable(COST.tech.electrolysis, i), A = fromTable(COST.tech.ammonia, i), n = ammoniaNeeds(COST.tech.ammonia, i, asu);
    near(c.power.total, levelized({...S, rate}).total, "electricity");
    near(c.hydrogen.total, levelized({...E, rate, hours: S.hours, price: c.power.total}).total, "hydrogen");
    near(c.ammonia.inputs.hydrogen, n.hydrogen * c.hydrogen.total, "hydrogen for the plant");
    near(c.ammonia.inputs.electricity, n.electricity * c.power.total, "electricity for the plant");
    near(c.ammonia.total, c.ammonia.capital + c.ammonia.fixed + c.ammonia.variable + c.ammonia.inputs.hydrogen + c.ammonia.inputs.electricity, "parts");
    near(c.ammonia.capital, A.investment * n.markup * annuity(rate, A.lifetime) / (S.hours / 1000), "investment per MWh");
    near(c.from.electricity + c.from.electrolyzer + c.from.plant, c.ammonia.total, "where it comes from");
    near(c.electricity, n.hydrogen / E.efficiency + n.electricity, "electricity of the chain");
    near(c.from.electricity, c.electricity * c.power.total, "cost of that electricity");
  } });
  const plant = {...fromTable(COST.tech.ammonia, 2), rate: 0.07, hours: 4000}, alone = levelized(plant), none = synthesis(plant);
  near(none.total, alone.total, "a plant that buys nothing"); assert.equal(none.input, 0);
});

test("levelized cost: the amounts that the ammonia plant takes in are those of its data sheet, and no energy appears from nowhere", () => {
  const S = COST.sheet103, row = start => S.rows[Object.keys(S.rows).find(k => k.startsWith(start))];
  assert.deepEqual(S.years, [2020, 2030, 2040, 2050]);
  COST.years.forEach((y, i) => {
    const n = ammoniaNeeds(COST.tech.ammonia, i), bare = ammoniaNeeds(COST.tech.ammonia, i, false), j = S.years.indexOf(y);
    if (j >= 0) {
      near(n.hydrogen * row("Ammonia Output")[j], row("Hydrogen Consumption, [MWh")[j], "hydrogen");
      near(n.synthesis * row("Ammonia Output")[j], row("Electricity Consumption")[j], "electricity");
      near(n.markup, row("Specific investment mark-up")[j], "factor"); near(n.nitrogen, row("N2 Consumption")[j], "nitrogen"); near(3.6 * n.tonne, row("Specific energy content")[j], "energy in a tonne");
      near(row("Hydrogen Consumption, [MWh")[j] + row("Electricity Consumption")[j], 1, "the shares of what goes in");
    }
    assert.ok(n.hydrogen + n.synthesis > 1, "more energy goes in than the ammonia holds");
    assert.ok(n.air > 0 && bare.air === 0 && bare.markup === 1 && n.markup > 1, "the air separation unit adds electricity and investment");
    near(n.electricity, n.synthesis + n.air, "electricity at the plant"); near(bare.electricity, bare.synthesis, "electricity without the unit");
    near(n.air * n.tonne, COST.tech.ammonia.needs.asu.values[i] * n.nitrogen, "electricity of the unit per tonne of ammonia");
  });
  // the rise of prices that brings the data sheets to the money of the cost data
  const P = COST.prices, since = y => { let f = 1; for (let k = y + 1; k <= P.to; k++) f *= 1 + P.percent[k] / 100; return f; };
  near(since(2015), P.since[2015], "since 2015"); near(since(2020), P.since[2020], "since 2020"); assert.ok(since(2015) > since(2020) && since(2020) > 1);
});

test("levelized cost: a dearer input, a dearer plant or fewer hours never make ammonia cheaper", () => {
  const i = 2, n = ammoniaNeeds(COST.tech.ammonia, i), A = {...fromTable(COST.tech.ammonia, i), rate: 0.07};
  const at = (hydrogen, electricity, hours = 4000, investment = A.investment) => synthesis({...A, investment, hours, inputs: {hydrogen: {amount: n.hydrogen, price: hydrogen}, electricity: {amount: n.electricity, price: electricity}}}).total;
  let last = -Infinity; for (let p = 0; p <= 400; p += 10) { const c = at(p, 40); assert.ok(c > last); last = c; }
  last = -Infinity; for (let p = 0; p <= 200; p += 5) { const c = at(150, p); assert.ok(c > last); last = c; }
  last = Infinity; for (let h = 500; h <= 8760; h += 20) { const c = at(150, 40, h); assert.ok(c < last); last = c; }
  last = -Infinity; for (let k = 500; k <= 4000; k += 100) { const c = at(150, 40, 4000, k); assert.ok(c > last); last = c; }
  for (const source of SOURCES) COST.years.forEach((_, y) => assert.ok(chain(COST, source, y, 0.07, true).ammonia.total > chain(COST, source, y, 0.07, false).ammonia.total, "the air separation unit costs something"));
});

test("levelized cost: methanol costs what its plant, its hydrogen, its CO2, its electricity and its steam cost, and each step of the chain is the page of that step", () => {
  const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
  for (const source of SOURCES) COST.years.forEach((_, i) => { for (const rate of [0, 0.07, 0.12]) {
    const c = methanolChain(COST, source, i, rate), S = fromTable(COST.tech[source], i), E = fromTable(COST.tech.electrolysis, i), M = fromTable(COST.tech.methanol, i), n = methanolNeeds(COST.tech.methanol, i);
    const B = fromTable(COST.tech.boiler, i), C = fromTable(COST.tech.dac, i), need = k => COST.tech.dac.needs[k].values[i];
    near(c.power.total, levelized({...S, rate}).total, "electricity");
    near(c.hydrogen.total, levelized({...E, rate, hours: S.hours, price: c.power.total}).total, "hydrogen");
    const heat = boilerHeat(COST.tech.boiler, i, rate, S.hours, c.power.total), co2 = capture(COST, i, rate, S.hours, c.power.total);
    near(c.heat.total, heat.total, "steam"); near(c.co2.total, co2.total, "CO2");
    // boiler and capture unit written out: per MWh of heat and per tonne of CO2
    near(heat.total, B.investment * (annuity(rate, B.lifetime) + B.fom) / (S.hours / 1000) + B.vom + c.power.total / B.efficiency, "boiler written out");
    near(co2.total, C.investment * (annuity(rate, C.lifetime) + C.fom) / S.hours + (need("electricity") + need("compression")) * c.power.total + need("heat") * heat.total, "capture unit written out");
    near(co2.power, need("electricity") + need("compression") + need("heat") / B.efficiency, "electricity of the capture unit");
    for (const [k, price] of [["hydrogen", c.hydrogen.total], ["co2", co2.total], ["electricity", c.power.total], ["steam", heat.total]]) near(c.methanol.inputs[k], n[k] * price, k);
    near(c.methanol.total, c.methanol.capital + c.methanol.fixed + c.methanol.variable + sum(c.methanol.inputs), "parts");
    near(c.methanol.capital, M.investment * annuity(rate, M.lifetime) / (S.hours / 1000), "investment per MWh");
    near(sum(c.from), c.methanol.total, "where it comes from");
    near(c.electricity, n.hydrogen / E.efficiency + n.electricity + n.steam / B.efficiency + n.co2 * co2.power, "electricity of the chain");
    near(c.from.electricity, c.electricity * c.power.total, "cost of that electricity");
  } });
});

test("levelized cost: the amounts that the methanol plant and the capture unit take in are those of their data sheets", () => {
  const S = COST.sheet98, row = start => S.rows[Object.keys(S.rows).find(k => k.startsWith(start))], C = COST.sheet403, crow = start => C.rows[Object.keys(C.rows).find(k => k.startsWith(start))];
  assert.deepEqual(S.years, [2020, 2025, 2030, 2040, 2050]); assert.deepEqual(C.years, S.years); assert.deepEqual(COST.sheet310.years, [2020, 2030, 2040, 2050]);
  COST.years.forEach((y, i) => {
    const n = methanolNeeds(COST.tech.methanol, i), j = S.years.indexOf(y), need = k => COST.tech.dac.needs[k].values[i];
    if (j >= 0) {
      near(n.hydrogen * n.tonne, row("Hydrogen [MWh")[j], "hydrogen"); near(n.co2 * n.tonne, row("CO2 [ton")[j], "CO2"); near(n.electricity * n.tonne, row("Electricity [MWh")[j], "electricity");
      near(n.steam * n.tonne, row("Net steam")[j], "steam"); near(3.6 * n.tonne, row("Specific energy content")[j], "energy in a tonne");
      near(row("Methanol [MWh/MWh")[j] + row("District heating")[j] + row("Heat loss")[j], 1, "the shares of what comes out");
      near(need("heat"), crow("C1) Heat input")[j], "heat of the capture unit"); near(need("electricity"), crow("C2) Eletricity input")[j], "electricity of the capture unit"); near(need("compression"), crow("CO₂ compression")[j], "compressor");
    }
    assert.ok(n.hydrogen > 1, "the hydrogen alone holds more energy than the methanol");
    assert.ok(need("heat") > need("electricity") + need("compression"), "the capture unit takes more heat than electricity");
  });
  near(COST.prices.since[2019], COST.prices.since[2020] * (1 + COST.prices.percent[2020] / 100), "since 2019");
});

test("levelized cost: a dearer input, a dearer plant or fewer hours never make methanol cheaper, and the prices that the page works out stay on their sliders", () => {
  const i = 2, n = methanolNeeds(COST.tech.methanol, i), M = {...fromTable(COST.tech.methanol, i), rate: 0.07};
  const at = ({h = 150, c = 300, e = 40, s = 45, hours = 4000, investment = M.investment} = {}) => synthesis({...M, investment, hours, inputs: {hydrogen: {amount: n.hydrogen, price: h}, co2: {amount: n.co2, price: c}, electricity: {amount: n.electricity, price: e}, steam: {amount: n.steam, price: s}}}).total;
  let last = -Infinity; for (let p = 0; p <= 400; p += 10) { const c = at({h: p}); assert.ok(c > last); last = c; }
  last = -Infinity; for (let p = 0; p <= 2000; p += 50) { const c = at({c: p}); assert.ok(c > last); last = c; }
  last = -Infinity; for (let p = 0; p <= 200; p += 5) { const c = at({e: p}); assert.ok(c > last); last = c; }
  last = -Infinity; for (let p = 0; p <= 200; p += 5) { const c = at({s: p}); assert.ok(c > last); last = c; }
  last = Infinity; for (let h = 500; h <= 8760; h += 20) { const c = at({hours: h}); assert.ok(c < last); last = c; }
  last = -Infinity; for (let k = 500; k <= 4000; k += 100) { const c = at({investment: k}); assert.ok(c > last); last = c; }
  // dearer electricity makes CO2 and steam dearer, and so do fewer hours
  let co2 = -Infinity, heat = -Infinity; for (let p = 0; p <= 200; p += 5) { const c = capture(COST, i, 0.07, 4000, p); assert.ok(c.total > co2 && c.heat.total > heat); co2 = c.total; heat = c.heat.total; }
  co2 = Infinity; for (let h = 500; h <= 8760; h += 20) { const c = capture(COST, i, 0.07, h, 40).total; assert.ok(c < co2); co2 = c; }
  // where the sliders of the prices of CO2 (up to 3,000 EUR per tonne) and of hydrogen (up to 30 EUR per kg) start, for every source and year and at both ends of the discount rate
  for (const source of SOURCES) COST.years.forEach((_, y) => { for (const rate of [0, 0.07, 0.15]) {
    const c = methanolChain(COST, source, y, rate); assert.ok(c.co2.total > 0 && c.co2.total < 3000, `CO2 at ${c.co2.total}`); assert.ok(c.hydrogen.total * LHV_H2 / 1000 < 30, "hydrogen");
  } });
});

const EOS = JSON.parse(fs.readFileSync(new URL("../assets/data/gas-eos.json", import.meta.url), "utf8")).gases;

test("gas compression: every setting of the sliders gives a result or a reason", () => {
  let runs = 0, results = 0;
  for (const [k, g] of Object.entries(EOS)) {
    const G = gas(g);
    for (const p1 of [1, 20, 500]) for (const ratio of [1.01, 3, 50, 1000]) for (const T1 of [273.15, 300.15, 373.15]) for (const Tcool of [273.15, 313.15, 373.15]) for (const N of [1, 3, 8]) for (const eta of [0.4, 0.8, 1]) {
      const p2 = Math.min(1000, p1 * ratio), c = compressor(G, {p1: p1 * 1e5, p2: p2 * 1e5, T1, Tcool, stages: N, eta}), at = `${k}: ${p1} to ${p2} bar, ${T1} K, coolers ${Tcool} K, ${N} stages, efficiency ${eta}`;
      runs++;
      if (c.error) {                                                   // only two reasons, and a liquid only for the gas with a critical temperature above 0 °C
        assert.ok(c.error === "hot" || (c.error === "liquid" && k === "carbon-dioxide" && c.vapourPressure > 0), at);
        continue;
      }
      results++;
      assert.equal(c.rows.length, N, at);
      assert.ok(c.work > 0 && c.heat >= 0 && c.work >= c.least - 1e-9 * c.work, at);       // equal, up to rounding, for one stage without losses and without cooling
      for (const r of c.rows) {
        for (const x of [r.work, r.heat, r.out.rho, r.inlet.Z, r.isentropic.T]) assert.ok(Number.isFinite(x), at);
        assert.ok(r.out.T <= g.Tmax && r.out.T >= r.isentropic.T - 1e-9, at);
        assert.ok(r.out.s >= r.inlet.s - 1e-9 * g.R, "the entropy fell in a stage, " + at);
      }
    }
  }
  assert.ok(runs === 6 * 972 && results > 2500, `${results} results in ${runs} runs`);
});

test("gas compression: carbon dioxide is refused where it would be a liquid, and computed above its critical temperature", () => {
  const G = gas(EOS["carbon-dioxide"]);
  assert.equal(G.state(293.15, 70e5), null);                          // at 20 °C the vapour pressure is 57.3 bar
  assert.ok(G.state(293.15, 50e5).rho > 0);
  assert.ok(G.state(313.15, 150e5).rho > 0);                          // above 31 °C there is one fluid at every pressure
  const cold = compressor(G, {p1: 1e5, p2: 150e5, T1: 300.15, Tcool: 298.15, stages: 4, eta: 0.8});
  assert.equal(cold.error, "liquid"); assert.equal(cold.stage, 4);
  assert.ok(Math.abs(cold.vapourPressure / 1e5 - 64.3) < 0.1);
  assert.equal(compressor(G, {p1: 1e5, p2: 150e5, T1: 300.15, Tcool: 313.15, stages: 4, eta: 0.8}).error, undefined);
});

test("gas compression: without losses, more stages need less work and never less than the least work", () => {
  for (const [k, g] of Object.entries(EOS)) {
    const G = gas(g); let last = Infinity;
    for (let N = 2; N <= 8; N++) {
      const c = compressor(G, {p1: 1e5, p2: 20e5, T1: 313.15, Tcool: 313.15, stages: N, eta: 1});    // 20 bar: two stages stay under 500 K, the limit for carbon monoxide
      assert.ok(!c.error && c.work < last && c.work > c.least, `${k}, ${N} stages`); last = c.work;
    }
  }
});

test("gas compression: inputs without an answer are refused", () => {
  const G = gas(EOS.hydrogen), ok = {p1: 20e5, p2: 350e5, T1: 300, Tcool: 300, stages: 3, eta: 0.56};
  assert.ok(compressor(G, ok).work > 0);
  for (const bad of [{p2: 20e5}, {p2: 10e5}, {p1: 0}, {p2: 2e8}, {T1: 200}, {Tcool: 1200}, {T1: NaN}, {stages: 0}, {stages: 2.5}, {eta: 0}, {eta: 1.2}, {eta: NaN}])
    assert.throws(() => compressor(G, {...ok, ...bad}), RangeError, JSON.stringify(bad));
});

const MEOH = JSON.parse(fs.readFileSync(new URL("../assets/data/co2-methanol.json", import.meta.url), "utf8")).thermo;

test("methanol limit: the mixture at the limit fulfils the law of mass action, and the yield lies between nothing and all", () => {
  for (let t = -70; t <= 720; t += 10) for (const p of [0.01, 0.4, 1, 10, 50, 100, 300, 1000]) for (const h of [0.5, 1, 2, 3, 4, 10, 50]) {
    const T = t + 273.15, x = methanolLimit(MEOH, T, p, h), n = 1 + h - 2 * x, top = Math.min(1, h / 3);
    assert.ok(x >= 0 && x <= top, `${t} °C, ${p} bar, ${h}: ${x}`);
    if (x < 1e-9 || top - x < 1e-9 * top) continue;                 // at an end of the range the quotient cannot be formed
    const lnQ = 2 * Math.log(x / n) - Math.log((1 - x) / n) - 3 * Math.log((h - 3 * x) / n) + 2 * Math.log(MEOH.P0 / p);
    assert.ok(Math.abs(lnQ - methanolLnK(MEOH, T)) < 1e-6, `${t} °C, ${p} bar, ${h}: ln Q ${lnQ}, ln K ${methanolLnK(MEOH, T)}`);
  }
});

test("methanol limit: more pressure and more hydrogen never lower it, a higher temperature never raises it", () => {
  const ts = [], ps = [0.4, 1, 3, 10, 30, 50, 80, 100, 300], hs = [1, 2, 3, 4, 6, 10];
  for (let t = -70; t <= 720; t += 10) ts.push(t);
  const f = (t, p, h) => methanolLimit(MEOH, t + 273.15, p, h);
  for (const p of ps) for (const h of hs) for (let i = 1; i < ts.length; i++) assert.ok(f(ts[i], p, h) <= f(ts[i - 1], p, h), `temperature: ${ts[i]} °C, ${p} bar, ${h}`);
  for (const t of ts) for (const h of hs) for (let i = 1; i < ps.length; i++) assert.ok(f(t, ps[i], h) >= f(t, ps[i - 1], h), `pressure: ${t} °C, ${ps[i]} bar, ${h}`);
  for (const t of ts) for (const p of ps) for (let i = 1; i < hs.length; i++) assert.ok(f(t, p, hs[i]) >= f(t, p, hs[i - 1]), `hydrogen: ${t} °C, ${p} bar, ${hs[i]}`);
});

test("methanol limit: conditions without an answer are refused", () => {
  for (const [T, p, h] of [[MEOH.T[0] - 0.01, 50, 3], [MEOH.T[1] + 0.01, 50, 3], [500, 0, 3], [500, -1, 3], [500, 50, 0], [500, 50, -3], [NaN, 50, 3], [500, NaN, 3], [500, 50, NaN], [undefined, 50, 3]])
    assert.ok(Number.isNaN(methanolLimit(MEOH, T, p, h)), `${T} K, ${p} bar, ${h}`);
  assert.ok(methanolLimit(MEOH, MEOH.T[0], 50, 3) > 0 && methanolLimit(MEOH, MEOH.T[1], 50, 3) >= 0);
});

const read = path => JSON.parse(fs.readFileSync(new URL(path, import.meta.url), "utf8"));

test("e-methanol plant explorer: every run has its year in daily figures, and the page names every part and use of the data", () => {
  const A = read("../assets/data/e-methanol-plant.json"), at = k => A.parts.indexOf(k);
  const keys = ["battery", "below", "charge", "cotank", "discharge", "electrolyzer", "h2tank", "methanol", "plasma", "sun", "synthesis", "unused", "wind"];
  assert.deepEqual(Object.keys(METHANOL_PARTS).sort(), [...A.parts].sort());
  let runs = 0;
  for (const s of A.sets) for (const d of A.days) {
    const r = A.runs[s.id][d], Y = read(`../assets/data/e-methanol-plant/${s.id}-${d}.json`), run = `${s.id}, ${d} days`; runs++;
    assert.deepEqual(Object.keys(Y).sort(), keys, run);
    for (const k of keys) assert.equal(Y[k].length, 365, `${run}: ${k}`);
    for (const [k] of METHANOL_USE) assert.ok(r.use[k] >= 0, `${run}: ${k}`);
    assert.equal(r.sizes.length, A.parts.length, run); assert.equal(r.parts.length, A.parts.length, run); assert.equal(r.invest.length, A.parts.length, run);
    for (let i = 0; i < 365; i++) {
      assert.ok(Y.methanol[i] >= 0 && Y.methanol[i] <= A.full + 0.05 && Y.below[i] >= 0 && Y.below[i] <= 24, `${run}, day ${i}`);
      // a tank and the battery stay between empty and full; the levels are stored rounded
      for (const k of ["h2tank", "cotank", "battery"]) assert.ok(Y[k][i][0] >= 0 && Y[k][i][0] <= Y[k][i][1] && Y[k][i][1] <= r.sizes[at(k)] + 0.5, `${run}, day ${i}: ${k}`);
    }
  }
  assert.equal(runs, A.sets.length * A.days.length);
});

test("e-methanol plant explorer: the first set of runs is my model, and the what-if sets follow with rising efficiency and falling electricity", () => {
  const A = read("../assets/data/e-methanol-plant.json"), [own, ...others] = A.sets;
  assert.equal(own.efficiency, undefined);
  assert.ok(others.length > 0 && others.every(s => s.efficiency > 0 && s.efficiency <= 1));
  for (let i = 1; i < others.length; i++) assert.ok(others[i].efficiency > others[i - 1].efficiency && others[i].energy < others[i - 1].energy, others[i].id);
  assert.ok(own.energy > others[0].energy);
  assert.ok(A.days.includes(30), "the page opens with 30 days");
});

test("plant explorers: a day of the year gets its date, and the paths of the year chart are those of their points", () => {
  assert.deepEqual([0, 30, 31, 58, 59, 364].map(d => dayName(d, 2018)), ["1 Jan 2018", "31 Jan 2018", "1 Feb 2018", "28 Feb 2018", "1 Mar 2018", "31 Dec 2018"]);
  assert.equal(START.length, 13); assert.equal(START[12], 365); assert.equal(MONTH.length, 12);
  const pts = [[0, 5], [10, 2], [20, 8]];
  assert.equal(line(pts), "0.0,5.0L10.0,2.0L20.0,8.0");
  assert.equal(area(pts, 10), "M0.0,10L0.0,5.0L10.0,2.0L20.0,8.0L20.0,10Z");
  assert.equal(band(pts, [[0, 9], [10, 9], [20, 9]]), "M0.0,5.0L10.0,2.0L20.0,8.0L20.0,9.0L10.0,9.0L0.0,9.0Z");
  assert.equal(steps([[5, 2]], 10, 4), "M3.00,10V2.0h4.00V10Z");
});
