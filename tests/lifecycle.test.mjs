import test from "node:test";
import assert from "node:assert/strict";
import {G} from "../assets/js/game/data.js";
import {WORLDS} from "../assets/js/game/worlds.js";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import {lifeCycle} from "../assets/js/game/lifecycle.js";
import {inventoryMarkup, inventoryPeriods} from "../assets/js/game/lifecycle-view.js";

const sum = (items, read) => items.reduce((x, item) => x + read(item), 0);
const near = (x, y) => assert.ok(Math.abs(x-y) <= 1e-9 * Math.max(1, Math.abs(y)), `${x} vs ${y}`);
const value = (items, key) => items.find(i => i.key === key).value;
const flow = (report, key) => value(report.flows, key);

// Generate a game locally from the historical policy plus late-game builds.
// These are test moves, not observations or proposed emission factors.
const turns = [];
let state = E.start();
while (state.t < E.N) {
  const plan = L.history(state);
  if (state.t >= L.LASTREAL) {
    for (const [k, amount] of Object.entries({sea:6, wind:4, sun:6, electro:4, efuel:1, ammonia:0.1, biogas:0.6, forest:25})) {
      L.add(plan, L.K[k], L.ALL, amount, state.t, L.people(state.t));
    }
  }
  turns.push(C.encodeTurn(state, plan));
  state = E.step(state, plan);
}
const states = [];
const end = C.replay(C.join(turns), s => states.push(s));

test("the signed rows reconcile with both the engine net and the independent gas breakdown", () => {
  for (const s of states) {
    const report = lifeCycle(s), r = s.last, g = r.gases;
    near(sum(report.rows, x => x.value), report.net);
    near(report.annualNet, s.log[r.t].net);
    near(report.annualNet, g.co2 + g.fgas + (g.ch4 * E.GWP.ch4 + g.n2o * E.GWP.n2o) / 1000);
    near(value(report.rows, "imports"), 10 * (r.co2.abroad + r.co2.fertiliser));
    near(flow(report, "power"), 10 * sum(r.grid, x => Math.max(0, x.imp - x.exp)));
    near(flow(report, "ch4"), 10 * g.ch4);
    near(flow(report, "n2o"), 10 * g.n2o);
    near(report.perPerson, r.co2.net / r.pop);
  }
  const last = lifeCycle(end);
  assert.ok(value(last.rows, "land") < 0 && value(last.rows, "credits") < 0);
  for (const k of ["hydrogen", "efuel", "ammonia"]) assert.ok(flow(last, k) > 0);
});

test("period totals and service ratios weight each denominator and use the correct time basis", () => {
  const report = lifeCycle(states);
  assert.deepEqual([report.start, report.end, report.years], [1850, 2050, 200]);
  near(report.net, 10 * sum(end.log, x => x.net));
  near(report.millionPersonYears, 10 * sum(states, s => sum(s.last.area, a => a.people)));
  near(report.perPerson, report.net / report.millionPersonYears);
  near(value(report.sustainability, "cost"), end.paid / report.millionPersonYears);
  near(value(report.sustainability, "miss"), 100 * sum(states, s => s.last.power.miss) / sum(states, s => s.last.el));
  const areas = states.flatMap(s => s.last.area);
  near(value(report.sustainability, "heat"), 100 * sum(areas, a => a.cover.heat * a.need.useful) / sum(areas, a => a.need.useful));
  assert.equal(value(lifeCycle(states[0]).sustainability, "miss"), null);
  assert.ok(report.gaps.length > 0);
});

test("capacity changes match the engine fleet, including expiries and early closures", () => {
  const kinds = ["turbine","wind","sea","sun","coal","oilst","gasst","woodst","h2st","nuclear"];
  let previous = E.start(), fleet = 0, closed = 0, expired = 0;
  for (const state of states) {
    const t = state.last.t, report = lifeCycle(state, previous);
    const opening = sum(kinds, k => L.total(previous, L.K[k], t));
    const remaining = sum(kinds, k => L.total(state, L.K[k], t));
    expired += fleet - opening;
    closed += opening + flow(report, "added") - remaining;
    near(fleet + flow(report, "added") - flow(report, "retired"), remaining);
    previous = state;
    fleet = remaining;
  }
  const report = lifeCycle(states);
  assert.ok(expired > 0 && closed > 0);
  near(flow(report, "retired"), expired + closed);
  near(flow(report, "added") - flow(report, "retired"), fleet);
  assert.equal(flow(lifeCycle(end), "retired"), null);
  const a = lifeCycle(states.slice(0, 15)), b = lifeCycle(states.slice(15), states[14]);
  for (const f of report.flows) near(f.value, flow(a, f.key) + flow(b, f.key));
});

test("the fuel inventory respects the operating budget without scaling every emissions category", () => {
  const prior = states[states.length - 2], plan = E.plan(prior);
  plan.n[L.K.coal * E.A] = 4000;
  const s = C.replay(C.join([...turns.slice(0, -1), C.encodeTurn(prior, plan)]));
  const report = lifeCycle(s);
  assert.ok(s.last.f < 1 && s.last.fuel.oil > 0 && s.last.co2.farms > 0);
  for (const k of ["coal", "oil", "gas", "peat"]) near(flow(report, k) * G.co2[k], 10 * s.last.co2[k]);
  near(sum(report.rows, x => x.value), 10 * s.last.co2.net);
});

test("reject empty, discontinuous, reversed or mixed-world sequences and leave the active world alone", () => {
  assert.equal(lifeCycle(E.start()), null);
  assert.equal(lifeCycle([]), null);
  assert.equal(lifeCycle([states[0], states[2]]), null);
  assert.equal(lifeCycle([states[1], states[0]]), null);
  assert.equal(lifeCycle(states[3], states[1]), null);
  const copy = structuredClone(states), marks = E.result(end);
  const before = lifeCycle(states);
  const other = [];
  C.replay(C.join(turns, 3), s => other.push(s));
  try {
    assert.equal(lifeCycle([states[0], other[1]]), null);
    assert.deepEqual(lifeCycle(states), before);
    near(lifeCycle(other).net, 10 * sum(other, s => s.last.co2.net));
    assert.equal(E.world(), 3);
    assert.deepEqual(states, copy);
    assert.deepEqual(E.result(end), marks);
  } finally { E.enter(0); }
});

test("generator additions and retirements split the fleet exactly once, with scalar lives in every world", () => {
  const report = lifeCycle(states);
  const kinds = report.generators.map(g => g.kind);
  assert.deepEqual([...kinds].sort(), ["coal","gasst","h2st","nuclear","oilst","sea","sun","turbine","wind","woodst"]);
  near(sum(report.generators, g => g.added), flow(report, "added"));
  near(sum(report.generators, g => g.retired), flow(report, "retired"));
  assert.ok(lifeCycle(end).generators.every(g => g.retired === null));
  for (const g of report.generators) {
    const k = L.K[g.kind];
    // Aggregating a vintage only after its build turn would miss early closures.
    const built = sum(states, s => sum(L.ALL, a => E.lives(s, k, a, s.last.t, s.last.t)));
    near(g.added, built);
    near(g.added - g.retired, L.total(end, k, end.last.t));
  }
  const lives = kinds.map(k => G.plant[k].life);
  assert.ok(lives.every(x => Number.isInteger(x) && x > 0));
  const active = E.world();
  try {
    for (let world = 0; world < WORLDS.length; world++) {
      E.enter(world);
      assert.deepEqual(kinds.map(k => G.plant[k].life), lives);
      assert.deepEqual(lifeCycle(states).generators, report.generators);
      assert.equal(E.world(), world);
    }
  } finally { E.enter(active); }
});


test("the end screen checks the entire period, leaves other worlds intact and rejects a different game", () => {
  const active = E.world(), code = C.join(turns), snapshot = structuredClone(end);
  try {
    E.enter(3);
    const periods = inventoryPeriods(code, end);
    assert.equal(periods.length, 21);
    assert.deepEqual(periods[0], lifeCycle(states));
    for (let i=0; i<E.N; i++) assert.deepEqual(periods[i+1],lifeCycle(states[i],states[i-1]));
    for (const change of [{paid:end.paid+1}, {built:end.built.slice(1)}, {co2:end.co2.slice(1)}, {world:1}]) {
      assert.deepEqual(inventoryPeriods(code,{...end,...change}),[]);
    }
    assert.throws(() => inventoryPeriods("v2w5.bad", end));
    assert.equal(E.world(),3);
    assert.deepEqual(end,snapshot);
  } finally { E.enter(active); }
});

test("each language has readable rows, distinguishes no demand and keeps a small shortfall visible", () => {
  const report = lifeCycle(states);
  report.sustainability[0].value = null;
  report.sustainability[1].value = 99.9987;
  for (const [lang, heading] of [["en","Greenhouse gas balance"],["da-DK","Drivhusgasbalance"],["ar","رصيد غازات الدفيئة"]]) {
    const html = inventoryMarkup(report,lang);
    assert.ok(html.includes(heading));
    const [main, after] = html.split('<section class="g-impact"');
    const [references, flows] = after.split("</section>");
    const count = part => (part.match(/scope="row"/g)||[]).length;
    assert.equal(count(main),11);
    assert.equal(count(flows),12);
    assert.equal(count(references),142);
    assert.equal((references.match(/<details/g)||[]).length,10);
    for (const source of ["10.1016/j.rser.2013.08.013", "80580.pdf", "10.1016/j.dib.2019.01.032", "LCA_0708_correction.pdf", "10.2760/014585", "10.1016/j.rser.2025.116219"]) {
      assert.ok(references.includes(source));
    }
    for (const unit of ["mg NOₓ/kWh", "mg SO₂/kWh", "kt NOₓ", "kt SO₂"]) assert.ok(references.includes(unit));
    assert.ok(references.includes(({en:"Electricity and air emissions", "da-DK":"El og udledning til luften", ar:"الكهرباء والانبعاثات الهوائية"})[lang]));
    assert.ok(references.includes("&lt;5") && references.includes("g CO₂e/MJ"));
    assert.ok(html.includes("—") && html.includes("&lt;"));
    assert.doesNotMatch(html,/undefined|NaN|Infinity/);
  }
});

test("the selected plan is compared with the same period in the original game", () => {
  const own = lifeCycle(end), other = structuredClone(own);
  other.net += 4;
  other.sustainability[0].value = 9;
  own.sustainability[0].value = 3;
  other.power.nrel.impacts[0].intensity = null;
  const html = inventoryMarkup(other, "en", own);
  const delta = html.split("</table>")[0];
  assert.match(delta, /Selected plan minus your game/);
  assert.ok(delta.includes("+4 Mt CO₂e"));
  assert.ok(delta.includes("+6 percentage points"));
  assert.ok(delta.includes("—"));
  assert.doesNotMatch(inventoryMarkup(other, "en", lifeCycle(states[0])), /Selected plan minus/);
  assert.doesNotMatch(inventoryMarkup(own, "en", own), /Selected plan minus/);
});
