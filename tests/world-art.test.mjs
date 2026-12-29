import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {compose} from '../src/world/town.js';
import {look} from '../assets/js/game/look.js';
import {start} from '../assets/js/game/engine.js';
import {writeSites,wakeOf} from '../src/world/effects.js';
import {DRAWN} from '../src/world/old.js';
import * as S from '../src/world/shaders.js';

const packed=gunzipSync(readFileSync(new URL('../assets/models/denmark-2.bin',import.meta.url)));
const {map,models}=JSON.parse(packed.subarray(4,4+packed.readUInt32LE(0)));
map.hub=Object.fromEntries(Object.entries(models).filter(([,m])=>m.hub).map(([k,m])=>[k,m.hub]));

test('one cyan footprint per plant or forest, without extra rings around blades, trees or mill wheels',()=>{
  const scene=look(start(),0);
  Object.assign(scene.areas[0].k,{windmill:2,watermill:1,wind:[.75],sea:[1],forest:1});
  for(const small of [true,false]){
    const items=new Map(compose(map,scene,small).out
      .filter(p=>/^(?:mill|mills|wm|wmw|w[bt]|o[bt]|wo)0\./.test(p.key))
      .map(p=>[p.key,Object.freeze({...p,t0:1e9,t1:-2})]));
    assert.ok(items.size>12);
    const pos=new Float32Array(400),time=new Float32Array(400);
    const {count}=writeSites(items,()=>[1,1],14,pos,time);
    assert.equal(count,6);
    for(let i=0;i<count;i++){
      assert.equal(time[i*4+2],1);
      assert.ok(pos[i*4+3]>0);
      assert.ok(time[i*4+1]===0||time[i*4+1]===13);
    }
    assert.ok(time.every(Number.isFinite)&&pos.every(Number.isFinite));
  }
});

test('completion ripples expire on the model clock and never survive retirement',()=>{
  const plant={x:1,y:2,z:3,t:0,s:1,m:'solar',seed:.6,t0:10,t1:0};
  const items=new Map([['pv0.0',plant],['pv0.1',{...plant,t1:11}],['tree0',plant]]);
  const pos=new Float32Array(12),time=new Float32Array(12);
  const at=t=>writeSites(items,()=>[1,1],t,pos,time);
  assert.deepEqual(at(10),{count:1,end:11.2});
  assert.equal(time[2],0);
  assert.deepEqual(at(12),{count:0,end:0});
  assert.equal(writeSites(items,()=>[1,1],10,new Float32Array(),time).count,0);
});

const route=(_,s)=>[s,0];
const ship=Object.freeze({s:10,p:{len:20},k:1,yaw:0,v:1});
test('foam trails follow the route and fade out at the dock and the map edges',()=>{
  const wake=(data,edge=1,fn=route)=>wakeOf({...ship,...data},[10,0],edge,1,0,fn);
  assert.equal(wake({rest:2}),undefined);
  assert.equal(wake({v:0}),undefined);
  assert.equal(wake({},0),undefined);
  assert.equal(wake({s:0}),undefined);
  assert.equal(wake({s:20,v:-1}),undefined);
  assert.equal(wake({s:6,s0:6}),undefined);
  assert.ok(wake({s:1}).span<=1&&wake({s:19,v:-1}).span<=1);
  assert.equal(wake({}).bend,0);
  assert.ok(wake({},1,()=>[6,1]).bend>0);
  assert.ok(wake({},1,()=>[6,-1]).bend<0);
  assert.ok(wake({v:-1,yaw:Math.PI}).x<0);
  const reversing=wake({quay:true,s:2,yaw:Math.PI});
  assert.ok(reversing.x>0&&reversing.strength<wake({}).strength);
});

test('the nautical rules meet the compass and construction marks use the same map transforms as the model',()=>{
  assert.equal(DRAWN[0][3],1);
  assert.match(S.SEAF,/q-INKS\[0\]\.xy/);
  assert.match(S.SITEV,/swell\(iS.xy,town\)/);
  assert.match(S.SITEV,/age>=1\.2\|\|uStill/);
  assert.match(S.MODELV,/uStill>\.5&&vG>\.5/);
  assert.match(S.WAKEF,/1\.-out1\(vP.xy\)/);
  const bundle=readFileSync(new URL('../assets/js/game/world.js',import.meta.url),'utf8');
  for(const key of ['vec3 chart(','flat out vec3 vWake','flat out vec3 vSite'])assert.ok(bundle.includes(key),key);
});
