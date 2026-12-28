import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { powerLCA } from "../assets/js/game/power-lca.js";
import { fossilLCA } from "../assets/js/game/fuel-lca.js";
import { emissionLCA } from "../assets/js/game/emission-lca.js";
import { inventoryPeriods } from "../assets/js/game/lifecycle-view.js";

const near = (a,b) => assert.ok(Number.isFinite(a) && Math.abs(a-b) < 1e-9, a+" vs "+b);
// Turconi et al. Table 2, electricity rows, converted to g CO2e and mg NOx, SO2 per kWh.
const rates = {
  coal:[660,1050,300,3900,30,6700], gas:[380,1000,200,3800,10,320],
  oil:[530,900,500,1500,850,8000], nuclear:[3,35,10,40,3,38],
  wood:[8.5,130,80,1700,30,940], water:[2,20,4,60,1,30],
  sun:[13,190,150,400,120,290], wind:[3,41,20,110,20,90], sea:[3,41,20,110,20,90]
};
function power(key) {
  const primary = Object.fromEntries(Object.keys(rates).map(k => [k, k===key ? 0.1 : 0]));
  return powerLCA({t:1,last:{t:0,power:{...primary,h2:2,imp:3,cur:0.01}}});
}
const fossil = fossilLCA({flows:["coal","gas","peat","oil"]
  .map((key,i) => ({key, value:i+1, unit:"TWh"}))});

test("one TWh per primary source excludes imports and hydrogen, before curtailment", () => {
  for (const [key,expected] of Object.entries(rates)) {
    const {electricity} = emissionLCA(power(key), fossil);
    assert.deepEqual(electricity.map(r=>r.key), ["climate","nox","so2"]);
    electricity.forEach((r,i) => {
      near(r.lowRate,expected[2*i]); near(r.highRate,expected[2*i+1]);
      near(r.low,expected[2*i]/1000); near(r.high,expected[2*i+1]/1000);
    });
  }
});

test("zero generation leaves ranges undefined while JRC counts one oil use per case", () => {
  const {electricity,fuels} = emissionLCA(power(), [...fossil].reverse());
  for (const r of electricity) assert.deepEqual([r.low,r.high,r.lowRate,r.highRate],[null,null,null,null]);
  assert.deepEqual(fuels.map(r=>r.key), ["heating","diesel","petrol"]);
  // JRC Table 4, coal 1, gas 2, peat 3, oil 4 TWh. Units are Mt CO2e.
  const totals = [[2.967,.471,3.438],[2.967,.507,3.474],[2.895,.515,3.410]];
  fuels.forEach((r,i) => {
    near(r.twh,10);
    [r.direct,r.supply,r.full].forEach((value,j) => near(value,totals[i][j]));
  });
});

test("reject invalid generation, duplicate fuel rows and inconsistent comparisons", () => {
  const p = power("coal");
  const change = (i,patch) => fossil.map((row,j) => i===j ? {...row,...patch} : row);
  const max = Number.MAX_VALUE;
  for (const input of [null, {}, {...p,total:2}, {...p,generation:{coal:1}},
    {...p,generation:{...p.generation,other:1}}, {total:max,generation:{...p.generation,coal:max}}])
    assert.equal(emissionLCA(input,fossil),null);
  for (const input of [null, [], fossil.slice(1), [...fossil,fossil[0]], change(0,{key:"peat"}),
    change(4,{twh:5}), change(1,{full:0}), fossil.map(r=>({...r,twh:max}))])
    assert.equal(emissionLCA(p,input),null);
  for (const value of [-1, Infinity, NaN, "1", null, undefined]) {
    assert.equal(emissionLCA({...p,generation:{...p.generation,coal:value}},fossil),null);
    for (const k of ["direct","full","twh"]) assert.equal(emissionLCA(p,change(3,{[k]:value})),null);
  }
});

test("both published plans in 14 worlds give weighted rates and additive totals across 20 decades", () => {
  const read = name => JSON.parse(readFileSync(new URL("../assets/data/game-"+name+".json",import.meta.url),"utf8"));
  const robust = read("robust");
  for (const plans of [read("worlds").worlds,[...robust.late.worlds,...robust.later.worlds]]) {
    assert.equal(plans.length,14);
    for (const [world,plan] of plans.entries()) {
      const periods = inventoryPeriods(plan.g,null,world);
      assert.equal(periods.length,21);
      const [all,...decades] = periods.map(({power:p,fossil:f}) => {
        const result = emissionLCA(p,f);
        for (const [i,row] of result.electricity.entries()) {
          for (const [j,key] of ["low","high"].entries()) {
            const amount = Object.entries(p.generation).reduce((s,[k,twh]) => s+twh*rates[k][2*i+j],0);
            if (!p.total) assert.deepEqual([row[key],row[key+"Rate"]],[null,null]);
            else { near(row[key],amount/1000); near(row[key+"Rate"],amount/p.total); }
          }
        }
        for (const row of result.fuels) near(row.direct+row.supply,row.full);
        return result;
      });
      for (const [group,keys] of [["electricity",["low","high"]],["fuels",["twh","direct","supply","full"]]]) {
        all[group].forEach((row,i) => {
          for (const key of keys) near(row[key],decades.reduce((sum,d) => sum+(d[group][i][key] ?? 0),0));
        });
      }
    }
  }
});
