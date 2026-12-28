// Run from a checkout of mrezajbh/mrezajbh.github.io at d07561cbd623654c3386adc6f07e7ff18207761f.
// node game-results/model70.mjs | python3 game-results/expand70.py rebuilt
// Node.js 22+ with no additional packages. Reads only game modules and public plan catalogues.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const load = name => import(pathToFileURL(resolve("assets/js/game", name+".js")));
const E = await load("engine"), C = await load("code"), { WORLDS } = await load("worlds");
const { history } = await load("policy"), { lifeCycle } = await load("lifecycle");
const { years, YEARS } = await load("trials");
const read = name => JSON.parse(readFileSync("assets/data/game-"+name+".json","utf8"));
const J = read("robust"), early = read("worlds");
const tailored = [...J.late.worlds,...J.later.worlds], common = [...J.late.one.plans,...J.later.plans];
assert.equal(J.v,C.VERSION);
assert.equal(early.v,C.VERSION);
assert.deepEqual(early.worlds.map(w=>w.id), WORLDS.map(w=>w.id));
assert.deepEqual([...J.ids,...J.later.ids], WORLDS.map(w=>w.id));
assert.equal(YEARS,256);
const rows = [], comparison = [], units = {
  id:"world identifier", world:"English world name", plan:"strategy identifier",
  catalog:"public plan source or policy", period:"full or decade", start:"first calendar year",
  end:"last calendar year inclusive", years:"years"
};
const snake = key => key.replace(/[A-Z]/g, c => "_" + c.toLowerCase());

function summarize(states, previous, meta, outcome) {
  const x = lifeCycle(states, previous), p = x.power;
  const row = {...meta, period:outcome ? "full":"decade", start:x.start, end:x.end-1, years:x.years};
  function put(key, value, unit) {
    assert(value === null || typeof value === "boolean" || Number.isFinite(value), key);
    if (units[key]) assert.equal(units[key], unit);
    units[key] = unit;
    row[key] = value;
  }
  put("net_mt",x.net,"Mt CO₂e");
  put("annual_net_mt",x.annualNet,"Mt CO₂e/year");
  put("per_person_t",x.perPerson,"t CO₂e/person/year");
  for (const a of x.rows) put("national_"+a.key+"_mt",a.value,a.unit);
  const service = Object.fromEntries(x.sustainability.map(a=>[a.key,a.value]));
  put("cost_eur",service.cost,"2025 EUR/person/year");
  put("heat_pct",service.heat,"% of useful heat need met");
  put("gap_pct",service.miss,"% of grid demand unmet before budget limits");
  put("power_twh",p.total,"TWh");
  for (const [k,v] of Object.entries(p.generation)) put(k+"_twh",v,"TWh");
  put("hydrogen_power_twh",p.hydrogen,"TWh");
  put("imports_twh",p.imports,"TWh");
  put("exports_twh",states.reduce((a,s)=>a+10*s.last.power.exp,0),"TWh");
  put("curtailed_twh",p.curtailed,"TWh");
  put("demand_twh",states.reduce((a,s)=>a+10*s.last.el,0),"TWh");
  for (const ref of ["nrel","denmark","unece","thermal","ccs"]) {
    const m = p[ref];
    put(ref+"_twh",m.covered,"TWh");
    put(ref+"_pct",m.coverage,"% of primary domestic generation covered");
    for (const a of m.impacts) {
      if (a.key === "climate") {
        const g = a.intensity === null ? null : a.intensity*(ref === "denmark" ? 1000 : 1);
        put(ref+"_g_kwh",g,"g CO₂e/kWh covered");
        put(ref+"_climate_mt",a.value,a.totalUnit);
      } else put(ref+"_"+snake(a.key),a.value,a.totalUnit);
    }
  }
  const trade = x.products.trade;
  put("net_imports_twh",trade.netImports,"TWh");
  for (const k of ["nordic","continental"]) put(k+"_imports_mt",trade[k],"Mt CO₂e");
  for (const f of x.products.fuels) {
    put(f.key+"_twh",f.twh,"TWh");
    for (const c of f.cases) put(f.key+"_"+c.year+"_mt",c.total,"Mt CO₂e");
  }
  for (const f of x.fossil) {
    put("jrc_"+f.key+"_twh",f.twh,"TWh");
    for (const k of ["direct","full"]) put("jrc_"+f.key+"_"+k+"_mt",f[k],"Mt CO₂e");
  }
  put("warming_c",x.warming ?? null,"°C");
  put("goals",outcome?.stars ?? null,"goals out of 4");
  put("towns",outcome?.cities ?? null,"towns out of 13");
  put("living_pct",outcome ? 100*outcome.wel : null,"% of reference");
  ["towns","living","net","warming"].forEach((key,i)=>put("goal_"+key,x.goals?.[i] ?? null,"boolean"));
  put("stress_pass",outcome?.passes ?? null,"stress combinations passed");
  put("stress_total",outcome?.tested ?? null,"stress combinations tested");
  rows.push(row);
}


for (const [w,world] of WORLDS.entries()) {
  let s = E.start(w);
  const turns = [];
  while (s.t < E.N) {
    const plan = history(s);
    turns.push(C.encodeTurn(s,plan,true));
    s = E.step(s,plan);
  }
  const prefix = turns.slice(0,17);
  const fixed = C.join([...prefix,...C.split(common[0].g).turns.slice(17)],w);
  for (const [plan,catalog,text] of [
    ["fixed","policy.js + game-robust.json",fixed], ["late","game-robust.json",tailored[w].g],
    ["robust","game-robust.json",common[w].g], ["history","policy.js",C.join(turns,w)],
    ["early","game-worlds.json",early.worlds[w].g]
  ]) {
    if (plan!=="early") assert.deepEqual(C.split(text).turns.slice(0,17), prefix);
    const states = [], end = C.replay(text,x=>states.push(x)), outcome = E.result(end);
    assert.equal(end.world,w); assert.equal(states.length,20);
    const trials = new Map(years(text));
    assert.equal(trials.size,YEARS);
    const cases = [...trials.values()];
    assert(cases.every(r=>[r.low,r.miss,r.cost,r.bill,r.net].every(Number.isFinite)));
    outcome.passes = cases.filter(r=>r.holds).length;
    outcome.tested = YEARS;
    const meta = {id:world.id,world:world.name,plan,catalog};
    summarize(states,null,meta,outcome);
    states.forEach((state,i)=>summarize([state],states[i-1],meta,null));
    // Additional 30-year totals for cross-checking the earlier, narrower export.
    const late = lifeCycle(states.slice(17), states[16]);
    comparison.push({...meta,net:late.net,perPerson:late.perPerson,
      cost:late.sustainability.find(x=>x.key==="cost").value,
      ...Object.fromEntries([...late.rows,...late.flows].map(x=>[x.key,x.value]))});
  }
}
assert.equal(rows.length,1470);
assert.equal(Object.keys(units).length,124);
console.log(JSON.stringify({version:C.VERSION, units, rows, comparison}));
