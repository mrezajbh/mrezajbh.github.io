// Run from a checkout of mrezajbh/mrezajbh.github.io at d07561cbd623654c3386adc6f07e7ff18207761f.
// node game-results/reproduce70.mjs > rebuilt/runs.csv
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
const J = read("robust"), early = read("worlds").worlds;
const tailored = [...J.late.worlds,...J.later.worlds], common = [...J.late.one.plans,...J.later.plans];
assert.deepEqual([...J.ids,...J.later.ids], WORLDS.map(x=>x.id));
assert.equal(YEARS,256);
const round = v => Math.round(v*1e8)/1e8;
const rows = [];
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
  for (const [label,text] of [
    ["Fixed orders from 2020",fixed], ["Tailored plan from 2020",tailored[w].g],
    ["Published robust policy",common[w].g], ["Historical policy continued",C.join(turns,w)],
    ["Tailored plan from 1850",early[w].g]
  ]) {
    const states = [];
    const final = C.replay(text,x=>states.push(x));
    assert.equal(final.world,w); assert.equal(final.t,20);
    const r = E.result(final), last = lifeCycle(final,states[18]), late = lifeCycle(states.slice(17),states[16]);
    const trials = new Map(years(text));
    assert.equal(trials.size,YEARS);
    const passes = [...trials.values()].filter(x=>x.holds).length;
    if (!rows.length) rows.push(["World","Strategy","2040s_net_Mt_CO2e_per_year","2040s_power_gap_pct",
      "2040s_heat_covered_pct","Towns_at_target","Living_standard_pct","Simulated_global_warming_degC",
      "Goals_met","Stress_cases_held_of_256","2020_2049_net_Mt_CO2e","2020_2049_t_CO2e_per_person_year",
      "2020_2049_EUR2025_per_person_year", ...late.rows.map(x=>"2020_2049_"+x.key+"_Mt_CO2e"),
      ...late.flows.map(x=>"2020_2049_"+x.key+"_"+x.unit)]);
    const service = (p,key) => round(p.sustainability.find(x=>x.key===key).value);
    rows.push([world.name,label,r.net,service(last,"miss"),service(last,"heat"),r.cities,100*r.wel,
      r.deg,r.stars,passes,round(late.net),round(late.perPerson),service(late,"cost"),
      ...late.rows.map(x=>round(x.value)),...late.flows.map(x=>round(x.value))]);
  }
}
assert.equal(rows.length,71);
process.stdout.write('\ufeff'+rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n'));
