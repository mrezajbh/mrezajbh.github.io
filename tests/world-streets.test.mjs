import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {start} from '../assets/js/game/engine.js';
import {look} from '../assets/js/game/look.js';
import {compose} from '../src/world/town.js';
import {streetModels} from '../src/world/streets.js';
import {kit} from '../src/world/kit.js';
import {walkers,placeOf,SERVE,WALK,WORK,STAND} from '../src/world/folk.js';
import {FOLKV} from '../src/world/shaders.js';

const packed=gunzipSync(readFileSync(new URL('../assets/models/denmark-2.bin',import.meta.url)));
const {map,models,pal}=JSON.parse(packed.subarray(4,4+packed.readUInt32LE(0)));
map.hub=Object.fromEntries(Object.entries(models).filter(([,m])=>m.hub).map(([k,m])=>[k,m.hub]));

test('the market and shop fronts share the packed palette, normals and vertex budget',()=>{
  // Start the atlas at zero and inspect only the new vertices, including
  // the details appended to existing buildings.
  const h={models:Object.fromEntries(Object.keys(models).map(n=>[n,{i:[0,0]}]))};
  const k=kit(h,{'m.P':[],'m.I':[]});
  streetModels(k);
  assert.ok(k.P.length/3<5000);
  assert.ok(k.P.every(q=>Number.isFinite(q)&&Math.abs(q)<=32767));
  assert.ok(k.N.every(q=>Number.isFinite(q)&&Math.abs(q)<128));
  assert.ok(k.C.every(c=>Number.isInteger(c)&&c>=0&&c<pal.length));
  assert.ok(k.I.every(i=>i>=0&&i<k.P.length/3));
  assert.equal(k.P.length/3,k.C.length);
  for(const name of ['market','flowers','row2','row3','office','church2','house1']){
    const [offset,length]=h.models[name].i;
    assert.ok(length>0&&length%3===0);
    const indices=k.I.slice(offset,offset+length);
    if(name!=='flowers')assert.ok(indices.some(i=>k.K[i]===13),name+' has a light');
    if(name==='market')assert.ok(indices.some(i=>k.K[i]===9),'local canvas colour');
  }
});

test('a job at a fixed location has short breaks and keeps both feet on the quay',()=>{
  for(const act of [WORK,SERVE]){
    const worker={at:[2,3,.6,-1],act,phase:.42};
    const steps=Array.from({length:24},(_,i)=>placeOf(worker,i));
    for(const step of steps)assert.deepEqual(step.slice(0,3),worker.at.slice(0,3));
    assert.deepEqual(new Set(steps.map(p=>p[6])),new Set([STAND,act]));
    assert.deepEqual(steps[0],placeOf(worker,0));
  }
});

const local=(x,y,p)=>{
  const c=Math.cos(p.a),s=Math.sin(p.a);
  return [((x-p.x)*c+(y-p.y)*s)/p.s,((y-p.y)*c-(x-p.x)*s)/p.s];
};
test('customers and vendors face each other across the counter in every town, era and display size',()=>{
  assert.ok(FOLKV.includes('act=='+SERVE));
  for(const small of [true,false])for(const [age,t] of [[0,0],[6,20]]){
    const scene=look(start(),0);
    scene.t=t;
    for(const a of scene.areas)a.age=age;
    const out=compose(map,scene,small).out;
    map.towns.forEach((town,i)=>{
      const square=out.filter(p=>p.t===i);
      const stall=square.find(p=>p.m==='market');
      assert.ok(stall,town.id);
      assert.equal(square.some(p=>p.m==='statue'),age>=4);
      const actors=walkers(town,scene.areas[i],i,small,t).filter(w=>w.job);
      assert.equal(actors.length,small?2:4);
      for(const w of actors){
        const q=placeOf(w,16),next=placeOf(w,17);
        assert.deepEqual(placeOf(w,16),q,'a frozen clock freezes the action');
        assert.deepEqual(next.slice(0,3),q.slice(0,3));
        assert.notEqual(q[3],next[3]);
        assert.ok(q.every(Number.isFinite));
        const [u,v]=local(q[0],q[1],stall);
        assert.ok(Math.abs(u)<.49&&Math.abs(v)>.2&&Math.abs(v)<.4);
        assert.ok(v*Math.sin(q[3]-stall.a)<0);
        const [x,y]=local(q[0],q[1],{x:town.b[0][0]/100,y:town.b[0][1]/100,a:town.a/1000,s:1});
        assert.ok(Math.max(Math.abs(x),Math.abs(y))<1.10);
        if(!(town.b[0][4]&1))assert.ok(x>0||y>0,'clear of the water');
        if(w.job==='serve'){
          assert.equal(q[6],SERVE);
          assert.ok(v>0&&w.k*.53<stall.s*.565,'clear of the awning');
          assert.ok((t===0?['farmer','woman0']:['old3','woman3']).includes(w.m));
        }else assert.ok(v<0&&[SERVE,STAND].includes(q[6]));
      }
      assert.equal(walkers(town,scene.areas[i],i,small,t,()=>false).some(w=>w.job),false);
    });
  }
});

test('pedestrians round a corner in both directions without snapping or changing their schedule',()=>{
  const w={p:[[0,0,0],[1,0,0],[1,1,0]],L:[0,1,2],len:2,rest:1,v:1,phase:0};
  assert.equal(placeOf(w,0),null);
  assert.equal(placeOf(w,3.5),null);
  for(const t of [2,5]){
    const a=placeOf(w,t-1e-4),b=placeOf(w,t),c=placeOf(w,t+1e-4);
    assert.ok(Math.abs(a[3]-c[3])<.001);
    assert.ok(Math.hypot(a[0]-c[0],a[1]-c[1])<.0003);
    assert.ok(Math.abs(b[3]-Math.PI*(t===2?.25:1.25))<1e-8);
    assert.equal(b[5],1);
    assert.equal(b[6],WALK);
  }
  assert.deepEqual(placeOf(w,2).slice(0,3),placeOf(w,5).slice(0,3));
});
