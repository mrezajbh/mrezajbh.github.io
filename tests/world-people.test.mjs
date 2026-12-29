import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {figure} from '../assets/js/game/actor.js';
import {tailor,FIT,FABRIC} from '../src/world/people.js';
import {sculpt} from '../src/world/sculpt.js';
import {FOLKV,HEROV,FOLKF,HEROF} from '../src/world/shaders.js';

const original=globalThis.fetch;
let pack;
try{
  globalThis.fetch=async path=>new Response(await readFile(new URL('../'+path,import.meta.url)));
  pack=await figure('folk');
}finally{
  globalThis.fetch=original;
}
const originalBytes=pack.points.slice(),originalIndices=pack.idx.slice();
const dressed=tailor(pack),pos=new Uint16Array(dressed.points.buffer);
const coord=(i,d)=>pack.lo[d]+pos[i*8+d]*pack.span/8191;
const vertices=k=>{
  const [offset,length]=dressed.at[k];
  return [...new Set(dressed.idx.subarray(offset,offset+length))];
};
const tag=i=>dressed.points[16*i+11];
const bone=i=>pack.bones[dressed.points[16*i+12]];

test('street tailoring preserves the source pack, rig and figure inventory',()=>{
  assert.deepEqual(pack.points,originalBytes);
  assert.deepEqual(pack.idx,originalIndices);
  assert.deepEqual(Object.keys(dressed.at),Object.keys(pack.at));
  assert.equal(dressed.points.length,dressed.n*16);
  assert.equal(dressed.idx.length,dressed.m);
  assert.deepEqual(tailor(pack).points,dressed.points);
  let at=0;
  for(const [name,start,count] of dressed.chunks){
    assert.equal(start,at);
    assert.deepEqual(dressed.at[name],[start,count]);
    assert.equal(count%3,0);
    assert.ok(count>0);
    at+=count;
  }
  assert.equal(at,dressed.m);
  assert.ok(dressed.idx.every(i=>i<dressed.n));
});

test('every figure has a continuous face and grounded shoes on separate foot bones',()=>{
  for(const k of Object.keys(pack.at)){
    const ids=vertices(k);
    const face=ids.filter(i=>tag(i)===32);
    assert.equal(face.length,141,k+' face island');
    assert.ok(face.every(i=>bone(i)==='head'));
    for(const side of ['footR','footL']){
      const shoe=ids.filter(i=>bone(i)===side);
      assert.ok(shoe.length>=64&&shoe.every(i=>tag(i)===128),k+' '+side);
      assert.ok(Math.max(...shoe.map(i=>coord(i,1)))-Math.min(...shoe.map(i=>coord(i,1)))>.8);
      assert.ok(Math.abs(Math.min(...shoe.map(i=>coord(i,2)))+4.91)<.001);
      assert.ok(shoe.every(i=>pos[8*i+2]<=8191&&dressed.points[i*16+14]===255));
    }
  }
});

test('hard hats, high visibility vests, overalls and complete hem survive both mesh levels',()=>{
  const fine=sculpt(dressed,true);
  assert.ok(fine.idx.every(i=>i<fine.n));
  for(const [name,material] of [['crew1',96],['crew1',160],['crew2',96],['crew2',160],['worker1',224],['woman2',64]]){
    const [offset,n]=fine.ranges.get(dressed.at[name][0]);
    assert.ok(vertices(name).filter(i=>tag(i)===material).length>20,name);
    assert.ok(fine.idx.subarray(offset,offset+n).some(i=>fine.points[16*i+11]===material));
  }
  const hem=vertices('girl0').filter(i=>coord(i,2)<-3.4&&coord(i,2)>-4.1);
  assert.ok(hem.some(i=>coord(i,0)<-.5)&&hem.some(i=>coord(i,0)>.5));
});

test('body proportions, bind-space fabric and facial marks are shared across world passes',()=>{
  for(const shader of [FOLKV,HEROV])assert.ok(shader.includes(FIT));
  assert.equal(FOLKF,HEROF);
  assert.ok(FOLKF.includes(FABRIC));
  assert.match(FOLKF,/attire\(vRest,vP,N/);
  assert.match(FOLKF,/swatch\(11,/);
  assert.match(FOLKF,/complexion\(vC,vRest/);
  assert.doesNotMatch(FIT+FABRIC,/\buT\b/);
});
