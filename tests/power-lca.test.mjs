import test from "node:test";
import assert from "node:assert/strict";
import {powerLCA, importImpacts} from "../assets/js/game/power-lca.js";
import * as E from "../assets/js/game/engine.js";
import * as C from "../assets/js/game/code.js";
import * as L from "../assets/js/game/policy.js";

const kinds = ["water","nuclear","wind","sea","sun","wood","gas","oil","coal"];
const state = (rates, t=0) => ({t:t+1, world:0, last:{t, power:{
  ...Object.fromEntries(kinds.map(k => [k,0])), h2:0, imp:0, cur:0, ...rates
}}});
const near = (a,b) => assert.ok(Number.isFinite(a) && Math.abs(a-b) < 1e-10 * Math.max(1, Math.abs(b)), a+" vs "+b);
const impact = (method, key) => method.impacts.find(i => i.key === key);

test("one TWh from each NREL technology uses full-life medians, never a sum of stages", () => {
  const full = [21,13,13,13,43,52,486,840,1001];
  for (const [j,key] of kinds.entries()) {
    const {nrel} = powerLCA(state({[key]:0.1}));
    near(nrel.coverage, 100);
    near(nrel.impacts[0].intensity, full[j]);
    near(nrel.impacts[0].value, full[j]/1000);
  }
  const {nrel} = powerLCA(state({coal:1}));
  assert.deepEqual(nrel.rows.find(r => r.key === "coal").stages, ["<5","1010","10","<5"]);
  assert.deepEqual(nrel.rows.find(r => r.key === "wood").stages, ["NR","—","NR","NR"]);
  assert.deepEqual(nrel.rows.find(r => r.key === "sun").stages, ["~28","—","~10","~5"]);
});

test("Danish Table 1 covers seven columns and preserves all eighteen midpoint units", () => {
  const {denmark:d} = powerLCA(state({wood:0.1, nuclear:0.9}));
  near(d.covered,1);
  near(d.coverage,10);
  assert.equal(d.rows.length,7);
  const biomass = [0.0145,8.67e-5,0.0016,0.00324,0.00108,0.00177,7.82e-5,0.00125,0.0556,
    5.4e-4,0.111,0.00513,2.06e-5,0.0214,0.062,3.87e-5,9.41e-8,2.31];
  assert.deepEqual(d.impacts.map(i => i.intensity), biomass);
  assert.equal(impact(d,"climate").unit,"kg CO₂e/kWh");
  near(impact(d,"climate").value, 0.0556);
  near(impact(d,"transform").value,0.0206);
  near(impact(d,"urban").value,21.4);
  near(impact(d,"agriculture").value,2310);
  near(impact(d,"water").value,0.062);
  assert.equal(impact(d,"water").totalUnit,"km³");
  const wind = powerLCA(state({wind:0.1,sea:0.2})).denmark;
  near(impact(wind,"climate").value,0.0126 + 2*0.0158);
});

test("Table 1 exchange columns apply separately to net imports in Danish period units", () => {
  const {impacts} = powerLCA(state({})).denmark;
  const results = importImpacts(2.5);
  // Totals for 1 TWh after converting land transformation and occupation to km² and km²·yr.
  const expected = {
    continental:[.169,.00021,.00096,.129,.0139,.00071,.0000176,.0132,.648,
      .00036,.499,.0122,.041,2.71,2.22,.00085,3.79e-8,60.4],
    nordic:[.0073,.00000399,.0000813,.0104,.00029,.0000645,.00000138,.00027,.0278,
      .0000521,.0073,.00279,.0159,.27,1.32,.00000717,3.46e-9,9.68]
  };
  for (const [grid,values] of Object.entries(expected)) {
    assert.equal(results[grid].length,18);
    results[grid].forEach(({key,value,totalUnit},i) => {
      assert.deepEqual([key,totalUnit], [impacts[i].key,impacts[i].totalUnit]);
      near(value / values[i],2.5);
    });
  }
});

test("zero net imports give zero impacts and invalid or overflowing amounts fail closed", () => {
  for (const rows of Object.values(importImpacts(0))) {
    assert.equal(rows.length,18);
    assert.ok(rows.every(row => row.value === 0));
  }
  for (const value of [undefined,null,"1",-1,Infinity,NaN,Number.MAX_VALUE,1e307])
    assert.equal(importImpacts(value),null);
});

test("small Danish factors retain the printed exponents in the image of Table 1", () => {
  const factor = (source, key) => impact(powerLCA(state({[source]:0.1})).denmark,key).intensity;
  assert.equal(factor("oil","landTox"),9.42e-5);
  assert.equal(factor("gas","landTox"),2.02e-6);
  assert.equal(factor("gas","transform"),1.40e-4);
  assert.equal(factor("wind","urban"),1.05e-3);
  assert.equal(factor("gas","freshwater"),6.43e-6);
});

test("UNECE Table 13 scales five distinct units, with stand-alone coal and gas CCS sensitivity", () => {
  const {unece:u,ccs} = powerLCA(state({sun:0.1,coal:0.2,gas:0.1,water:0.6}));
  near(u.coverage,40);
  near(ccs.coverage,30);
  assert.deepEqual(u.impacts.map(i => i.totalUnit),["Mt CO₂e","t P eq","billion points","million m³","kg Sb eq"]);
  [2.467,1028,6.9,7.58,5780].forEach((x,i) => near(u.impacts[i].value,x));
  [0.87,1404,7.04,12.2,1870].forEach((x,i) => near(ccs.impacts[i].value,x));
  near(u.impacts[0].intensity,2467/4);
  near(ccs.impacts[0].intensity,870/3);
  near(u.covered,4);
  near(powerLCA(state({sun:0.1,coal:0.2,gas:0.1})).thermal.impacts[0].value, 2.43);
  assert.deepEqual(ccs.rows.map(r => r.key),["coal","gas"]);
});

test("generation weights are applied once before curtailment, excluding imports and hydrogen regeneration", () => {
  const r = powerLCA([state({coal:1,cur:0.1,h2:0.2,imp:0.3}),state({wind:3},1)]);
  assert.deepEqual([r.total,r.curtailed,r.hydrogen,r.imports],[40,1,2,3]);
  near(r.nrel.impacts[0].intensity,(1001+3*13)/4);
  near(r.nrel.impacts[0].value,10.4);
  near(r.ccs.coverage,25);
  assert.equal(r.nrel.rows.length,9);
  assert.equal(r.unece.rows.length,6);
});

test("unrepresented sources stay unquantified, missing or nonfinite inputs fail closed", () => {
  const zero = powerLCA(state({imp:4,h2:1}));
  for (const method of [zero.nrel,zero.unece,zero.denmark,zero.ccs]) {
    assert.equal(method.coverage,null);
    assert.ok(method.impacts.every(x => x.value === null && x.intensity === null));
  }
  const {denmark,unece} = powerLCA(state({water:2}));
  for (const method of [denmark,unece]) {
    assert.equal(method.coverage,0);
    assert.ok(method.impacts.every(x => x.value == null && x.intensity == null));
  }
  for (const x of [undefined,null,NaN,Infinity,-1,"1",Number.MAX_VALUE,1e305]) {
    assert.equal(powerLCA(state({coal:x})),null);
  }
  for (const x of [[],null,E.start(),[state({}),state({},2)],[state({}),{...state({},1),world:1}]]) {
    assert.equal(powerLCA(x),null);
  }
});

test("a real encoded game reconciles period totals without changing the engine or replay", () => {
  const turns = [], states = [];
  let s = E.start();
  while (s.t < E.N) {
    const p = L.history(s);
    turns.push(C.encodeTurn(s,p));
    s = E.step(s,p);
  }
  const final = C.replay(C.join(turns), x => states.push(x));
  const copy = structuredClone(states), scores = E.result(final), world = E.world();
  const r = powerLCA(states);
  for (const k of kinds) near(r.generation[k], 10 * states.reduce((n,x) => n+x.last.power[k],0));
  const periods = states.map(x => powerLCA(x));
  for (const key of ["nrel","denmark","unece","ccs"]) {
    for (const [j,impact] of r[key].impacts.entries()) {
      near(impact.value,periods.reduce((n,p) => n+(p[key].impacts[j].value ?? 0),0));
    }
  }
  assert.deepEqual(states,copy);
  assert.deepEqual(E.result(final),scores);
  assert.equal(E.world(),world);
});
