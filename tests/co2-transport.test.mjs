import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {co2Row} from "../assets/js/theory/co2.js";
import {readCO2,createTransport} from "./reference/co2_swarm.mjs";
const data=JSON.parse(fs.readFileSync(new URL("../assets/data/co2-transport.json",import.meta.url),"utf8"));
test("CO2 transport uses nine solved fields at 300 K and is not raw LXCat data",()=>{
  assert.equal(data.temperature_K,300);
  assert.equal(data.grid_cells,640);
  assert.match(data.input_sha256,/^[a-f0-9]{64}$/);
  assert.deepEqual(data.rows.map(r=>r.td),[20,30,40,50,60,70,80,90,100]);
  for(const r of data.rows){
    assert.ok(r.mean_eV>0&&r.drift_km_s>0);
    const p=[r.vibration_pct,r.excitation_pct,r.modeled_dissociative_excitation_pct];
    assert.ok(p.every(v=>Number.isFinite(v)&&v>=0&&v<=100));
    // Grid roundoff can produce a very small total-energy excess.
    assert.ok(p.reduce((a,b)=>a+b,0)<=100.1);
    assert.ok(r.F.length>20);
    assert.ok(r.F.every(([e,f],i)=>e>0&&f>0&&(!i||e>r.F[i-1][0])));
    assert.equal("cross_sections" in r,false);
  }
  assert.equal(co2Row(data,50).td,50);
  assert.equal(co2Row(data,5).td,20);
  assert.equal(co2Row(data,800).td,100);
});
test("50 Td benchmark is consistent with the published swarm graph, not reactor yield",()=>{
  const r=co2Row(data,50);
  // Approximate visual interval of Fig. 2.2 (b), thesis p. 38; not digitized data.
  assert.ok(r.drift_km_s>=95&&r.drift_km_s<=115);
  assert.ok(r.mean_eV>1.9&&r.mean_eV<2.1);
  assert.ok(r.vibration_pct>90&&r.vibration_pct<96);
  // Fig. 2.3(b) has F of order 10^-2 at 5 eV and 10^-4 at 10 eV.
  const at=x=>r.F.reduce((a,b)=>Math.abs(a[0]-x)<=Math.abs(b[0]-x)?a:b)[1];
  assert.ok(at(5)>0.003&&at(5)<0.03);
  assert.ok(at(10)>0.00005&&at(10)<0.0005);
});
test("incomplete or non-IST-Lisbon inputs cannot enter the generator",()=>{
  assert.throws(()=>readCO2("arbitrary"));
  assert.throws(()=>readCO2("IST-Lisbon database\nELASTIC\nCO2\n--------------------------------\n0 0\n1 1e-20\n--------------------------------"));
});
test("optional full-source reproduction equals stored derived outputs",{skip:!process.env.CO2_LXCAT},()=>{
  const actual=createTransport(fs.readFileSync(process.env.CO2_LXCAT,"utf8"));
  assert.deepEqual(actual,data);
});
