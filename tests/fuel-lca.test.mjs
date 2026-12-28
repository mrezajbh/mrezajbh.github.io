import test from "node:test";
import assert from "node:assert/strict";
import {fuelLCA, fossilLCA} from "../assets/js/game/fuel-lca.js";

const input = (...values) => ({flows:["hydrogen","ammonia","efuel","power"]
  .map((key,i) => ({key, value:values[i], unit:"TWh"}))});
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-10, a+" vs "+b);

test("JRC factors include combustion once and treat each use of the oil pool as an alternative", () => {
  const flows = ["coal","gas","peat","oil"].map((key,i) => ({key, value:i+1, unit:"TWh"}));
  const f = fossilLCA({flows});
  assert.deepEqual(f.map(x=>x.twh),[1,2,3,4,4,4]);
  [0.392,0.522,1.164,1.36,1.396,1.332].forEach((x,i) => near(f[i].full,x));
  [0.342,0.404,1.149,1.072,1.072,1].forEach((x,i) => near(f[i].direct,x));
  assert.equal(fossilLCA({flows:flows.slice(1)}),null);
  flows[2].unit = "GWh";
  assert.equal(fossilLCA({flows}),null);
});

test("one TWh per carrier uses 3.6 billion MJ, on the main-fuel basis in both years", () => {
  const data = input(1,1,1,1), before = structuredClone(data);
  const {fuels, trade} = fuelLCA(data);
  assert.deepEqual(data, before);
  const expected = [[282.73,36.77],[280.97,35.25],[394.15,43.23]];
  fuels.forEach(({cases}, k) => {
    assert.deepEqual(cases.map(c=>c.year),[2022,2050]);
    cases.forEach((c,i) => {
      near(c.intensity,expected[k][i]);
      near(c.total, expected[k][i] * 3.6e9 / 1e12);
    });
  });
  assert.equal(trade.nordic,0.0278);
  assert.equal(trade.continental,0.648);
});

test("compare gross output separately, never combine a feedstock with products or infer missing energy", () => {
  const p = fuelLCA(input(3,0,2,4));
  near(p.fuels[0].cases[0].total, 3 * 282.73 * .0036);
  near(p.fuels[1].cases[1].total, 0);
  near(p.fuels[2].cases[1].total, 2 * 43.23 * .0036);
  near(p.trade.continental, 4 * .648);
  assert.ok(!("total" in p));
  for (const x of [undefined, null, NaN, -1, Infinity]) assert.equal(fuelLCA(input(1,2,x,0)), null);
  const wrong = input(1,2,3,4);
  wrong.flows[0].unit = "GWh";
  assert.equal(fuelLCA(wrong),null);
});

test("both reference methods reject malformed, absent or ambiguous energy flows", () => {
  const fossil = ["coal","gas","peat","oil"].map(key => ({key, value:1, unit:"TWh"}));
  for (const [assess, flows] of [[fuelLCA,input(1,2,3,4).flows],[fossilLCA,fossil]]) {
    for (const data of [null, {}, {flows:null}, {flows:[null,...flows]}, {flows:[...flows,{}]}]) {
      assert.equal(assess(data),null);
    }
    for (const row of flows) {
      const rest = flows.filter(x => x !== row);
      assert.equal(assess({flows:rest}),null);
      for (const unit of ["TWh","GWh"]) {
        assert.equal(assess({flows:[...flows,{...row,unit,value:42}]}),null);
      }
      for (const value of [undefined,null,"1",NaN,-1,Infinity]) {
        assert.equal(assess({flows:[...rest,{...row,value}]}),null);
      }
    }
    const extra = {key:"retired",value:null,unit:"GW"};
    assert.deepEqual(assess({flows:[extra,...flows]}),assess({flows}));
  }
});

test("reject nonfinite totals while preserving large representable results", () => {
  assert.equal(fuelLCA(input(Number.MAX_VALUE,0,0,0)),null);
  const large = fuelLCA(input(1e307,0,0,Number.MAX_VALUE));
  near(large.fuels[0].cases[0].total / 1e307,1.017828);
  assert.ok(Number.isFinite(large.trade.continental));
  const flows = ["coal","gas","peat","oil"].map(key => ({key, value:Number.MAX_VALUE, unit:"TWh"}));
  assert.ok(fossilLCA({flows}).every(x => Number.isFinite(x.full) && Number.isFinite(x.direct)));
});
