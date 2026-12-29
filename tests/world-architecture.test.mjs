import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {architectureModels,createArchitecture} from '../src/world/architecture.js';
import {kit} from '../src/world/kit.js';
import {compose} from '../src/world/town.js';
import {look} from '../assets/js/game/look.js';
import {start} from '../assets/js/game/engine.js';

const raw=gunzipSync(readFileSync(new URL('../assets/models/denmark-2.bin',import.meta.url)));
const header=JSON.parse(raw.subarray(4,4+raw.readUInt32LE(0)));
const {map,pal}=header;
map.hub=Object.fromEntries(Object.entries(header.models).filter(([,m])=>m.hub).map(([k,m])=>[k,m.hub]));
const h={models:{}},k=kit(h,{'m.P':[],'m.I':[]});
architectureModels(k);
const part=name=>{
  const [offset,count]=h.models[name].i;
  return k.I.slice(offset,offset+count);
};

test('street details are separate from the aerial meshes and stay within the local vertex budget',()=>{
  const treeVertices=new Set([...part('archtree1'),...part('archtree2')]);
  assert.ok(k.C.length-treeVertices.size<25000);
  assert.ok(treeVertices.size<19000);
  assert.ok(k.P.every(q=>Number.isFinite(q)&&Math.abs(q)<=32767));
  assert.ok(k.N.every(q=>Number.isFinite(q)&&Math.abs(q)<=127));
  assert.ok(k.C.every(c=>pal[c]));
  assert.ok(k.I.every(i=>i<k.C.length&&i>=0));
  for(const name of Object.keys(h.models)){
    assert.ok(name.startsWith('arch'));
    assert.ok(name==='archkerb'||name.slice(4) in header.models);
    const ids=part(name);
    assert.ok(ids.length>0&&ids.length%3===0);
    for(let i=0;i<ids.length;i+=3){
      const [a,b,c]=ids.slice(i,i+3);
      const diff=(v,j)=>k.P[v*3+j]-k.P[a*3+j];
      assert.ok([0,1,2].some(j=>diff(b,j)*diff(c,(j+1)%3)!==diff(c,j)*diff(b,(j+1)%3)),name);
    }
  }
  for(const [name,materials] of [['archrow3',[24,26,27,28]],['archkerb',[26,28]],['archmarket',[27]],['archtowersea',[26]]]){
    const used=new Set(part(name).map(i=>k.K[i]));
    for(const m of materials)assert.ok(used.has(m));
  }
});

function render(scene,cur,opts={}){
  const out=[];
  scene.draw({cur,T:0,small:false,high:true,emit:(...args)=>out.push(args),...opts});
  return out;
}

test('market crates follow the exact position and orientation of the stall across ages and towns',()=>{
  const scene=createArchitecture(),view=look(start(),0);
  for(const age of [0,2,6]){
    for(const area of view.areas)area.age=age;
    const {out,plots}=compose(map,view,false);
    scene.set(out.map(p=>({...p,t0:-9,t1:0})),plots.map(p=>({...p,t0:-9})));
    for(const stall of out.filter(p=>p.m==='market')){
      const draw=render(scene,{x:stall.x,y:stall.y,d:2});
      assert.ok(draw.every(([m])=>m in h.models));
      const details=draw.find(([m])=>m==='archmarket');
      assert.deepEqual(details.slice(1,6),[stall.x,stall.y,stall.z,stall.s,stall.a]);
      assert.equal(details[10],stall.t);
      assert.equal(draw.some(([m])=>m==='archkerb'),age>=2);
      assert.deepEqual(draw,render(scene,{x:stall.x,y:stall.y,d:2},{T:100}));
    }
  }
});

test('the bench, parked cycles and lamp fit the scale of the market visitors',()=>{
  const view=look(start(),0);
  view.t=17;
  for(const a of view.areas)a.age=5;
  const {out}=compose(map,view,false);
  const scale=m=>out.find(p=>p.m===m).s,h=scale('market')*.90*.50;
  assert.ok(scale('bike')*.458<h*.9);
  assert.ok(scale('parkseat')*.187<h*.45);
  assert.ok(scale('lantern')>h*1.8&&scale('lantern')<h*4);
});

test('details respect construction, retirement and camera distance',()=>{
  const scene=createArchitecture(),cur={x:0,y:0,d:5};
  const p={m:'towersea',x:0,y:0,z:0,s:1,a:0,t:13,seed:.3,t0:-9,t1:0};
  scene.set([p,{...p,t0:1e9},{...p,t1:4},{...p,t0:1},{...p,x:200}],[]);
  assert.equal(render(scene,cur).length,1);
  assert.equal(render(scene,cur,{T:2}).length,2);
  assert.deepEqual(render(scene,{...cur,d:90}),[]);
  scene.set(Array.from({length:80},(_,i)=>({...p,x:(80-i)/80})),[]);
  for(const [options,n] of [[{},36],[{high:false},10],[{small:true},16]]){
    const draw=render(scene,cur,options);
    assert.equal(draw.length,n);
    assert.deepEqual(draw.map(r=>r[1]),Array.from({length:n},(_,i)=>(i+1)/80));
  }
  scene.set([],[]);
  assert.deepEqual(render(scene,cur),[]);
});

test('street trees add seasonal leaves and tapered branches only near the camera',()=>{
  for(const name of ['archtree1','archtree2']){
    const ids=part(name),leaves=ids.filter(i=>k.K[i]===15);
    assert.ok(ids.some(i=>k.K[i]===27));
    assert.ok(leaves.length>3000&&leaves.every(i=>[36,37,38].includes(k.C[i])));
    assert.ok(leaves.some(i=>k.P[i*3+2]*8/32767>.51));
  }
  const trees=Array.from({length:20},(_,i)=>({m:i%2?'tree2':'tree1',x:i/5,y:0,
    z:.225,s:.93,a:.5,t:5,t0:-9,t1:0,seed:i/20}));
  const scene=createArchitecture(),cur={x:0,y:0,d:2};
  scene.set(trees,[]);
  const details=render(scene,cur);
  assert.equal(details.length,10);
  assert.deepEqual(render(scene,cur,{T:30}),details);
  assert.deepEqual(details[0].slice(0,6),['archtree1',0,0,.225,.93,.5]);
  assert.equal(render(scene,cur,{small:true}).length,5);
  assert.equal(render(scene,cur,{high:false}).length,3);
  assert.deepEqual(render(scene,{...cur,d:20}),[]);
  assert.deepEqual(render(scene,{...cur,x:25}),[]);
});
