import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {kit} from '../src/world/kit.js';
import {FLEET,vehicles,streetBody,wheelPhase,drive,lanesOf,fleetOf} from '../src/world/drive.js';
import {docks} from '../src/world/port.js';

const bytes=gunzipSync(readFileSync(new URL('../assets/models/denmark-2.bin',import.meta.url)));
const H=JSON.parse(bytes.subarray(4,4+bytes.readUInt32LE(0)));
const indexCount=H.arrays.find(a=>a.n==='m.I').len;
const k=kit(H,{'m.P':[],'m.I':new Uint16Array(indexCount)});
vehicles(k);
docks(k);
function vertices(m){
  const [offset,n]=H.models[m].i;
  return new Set(k.I.slice(offset-indexCount,offset-indexCount+n));
}
const near={x:15,y:25,d:4};
const cases={car:['saloon','estate'],oldcar:['oldcar'],lorry:['boxTruck','tankTruck','towerTruck'],bus:['bus']};

test('street meshes keep their lane, tire contact and packed material tags',()=>{
  const used=new Set();
  for(const [kind,models] of Object.entries(cases))for(const model of models){
    const m=streetBody({k:kind,model,p:[14,21]},near);
    assert.notEqual(m,model);
    const ids=vertices(m),[scale,length]=FLEET[kind],tags=new Set(),centres=new Set();
    assert.ok(ids.size>0);
    for(const i of ids){
      used.add(i);
      const [x,y,z]=k.P.slice(3*i,3*i+3).map(u=>8*u/32767);
      assert.ok(Math.abs(x)*scale<=length/2&&Math.abs(y)*scale<.145&&z>=0,m);
      const [a,r]=k.U.slice(2*i,2*i+2);
      tags.add(k.K[i]);
      assert.ok(H.pal[k.C[i]]);
      assert.ok(k.N.slice(2*i,2*i+2).every(Number.isFinite));
      if(r){
        assert.ok([25,26].includes(k.K[i]));
        assert.ok(Math.hypot(x-a*.01,z-r*.01)<=r*.01+.0002);
        if(z===0)centres.add(a*Math.sign(y)+','+Math.sign(y));
      }
    }
    for(const t of [9,24,25,26,31])assert.ok(tags.has(t),m+' lacks material '+t);
    assert.equal(centres.size,kind==='lorry'?6:4);
  }
  assert.ok(used.size<17000);
});

test('detail stays local and keeps carts, old lorries and cyclists in their era',()=>{
  for(const m of ['cart','lorry','bike','bikeb','boxbike'])assert.equal(streetBody({k:m,p:[15,25]},near),m);
  for(const group of Object.values(cases))for(const model of group){
    assert.equal(streetBody({model,p:[15,25]},{...near,d:60}),model);
    assert.equal(streetBody({model,p:[30,25]},near),model);
  }
});

test('wheel movement follows distance, including stops and reduced motion',()=>{
  const V=H.map.towns.flatMap((t,i)=>fleetOf(lanesOf(t,t.b.length,()=>true),i,17,4,false));
  const first=V.find(v=>v.k==='car');
  const phase=wheelPhase(first);
  drive([first],0,[]);
  assert.equal(wheelPhase(first),phase);
  drive([first],.1,[],()=>true);
  assert.equal(wheelPhase(first),phase);
  const start=first.way;
  drive([first],.1,[]);
  assert.ok(first.way>start);
  const turn=(wheelPhase(first)-phase+1)%1;
  assert.ok(Math.abs(turn-(first.way-start)/(.04*Math.PI*first.size))<1e-10);
  for(const [kind,models] of Object.entries(cases)){
    const r=kind==='lorry'||kind==='bus'?.03:.02,size=FLEET[kind][0];
    for(const model of models){
      const v={k:kind,model,way:Math.PI*r*size/2,size};
      assert.ok(Math.abs(wheelPhase(v)-.25)<1e-10);
    }
  }
});

test('only the scanner bar turns around the ship mast, clearing the funnel',()=>{
  for(const [m,pivot,roof] of [['cargo',-.95,.68],['greenship',-.95,.68],['ferry',.18,.58]]){
    const blade=[...vertices(m)].filter(i=>k.K[i]===33);
    assert.ok(blade.length>0);
    for(const i of blade){
      assert.equal(k.U[i*2],Math.round(pivot*100));
      assert.equal(k.U[i*2+1],0);
      const [x,y,z]=k.P.slice(3*i,3*i+3).map(u=>u*8/32767);
      assert.ok(Math.hypot(x-pivot,y)<.094);
      assert.ok(z>roof+.16&&z<roof+.19);
    }
  }
  for(const m of ['sailship','steamship','motorship'])assert.ok(![...vertices(m)].some(i=>k.K[i]===33));
});
