import test from 'node:test';
import assert from 'node:assert/strict';
import {kit} from '../src/world/kit.js';
import {createIndustry,industryModels} from '../src/world/industry.js';
import {HANDS,STAND,WALK,WORK} from '../src/world/folk.js';

const plant=(m,opts={})=>Object.freeze({m,t:0,x:0,y:0,z:.12,s:1,a:0,seed:.678,t0:-9,t1:0,...opts});
const view=(t=19,light=1,coal=.65)=>({t,areas:[{light,burn:{coal}}]});
function scene(items,v=view()){
  const industry=createIndustry({HANDS,STAND,WALK,WORK});
  const set=(plants,state)=>industry.set(new Map(Object.entries(plants)),state);
  set(items,v);
  const draw=(options={})=>{
    const models=[],people=[],shadows=[];
    industry.draw({cur:{x:0,y:0,d:10},T:0,small:false,still:false,high:true,
      emit:(...p)=>models.push(p),crowd:{add:(...p)=>people.push(p)},blob:(...p)=>shadows.push(p),...options});
    return {models,people,shadows};
  };
  return {draw,set};
}

test('industrial meshes share a compact palette and a single indexed wheel',()=>{
  const H={models:{},pal:[...Array(58),'#5fd08a','#4f9788','#c8743c']};
  const A=Object.fromEntries(['P','N','K','C','S','U','I'].map(k=>['m.'+k,[]]));
  const k=kit(H,A);
  industryModels(k);
  for(const a of [k.P,k.N,k.S,k.I])assert.ok(a.every(Number.isFinite));
  k.done();
  const n=A['m.P'].length/3;
  assert.ok(n>1000&&n<10000);
  assert.equal(H.pal.length,61);
  assert.ok(A['m.C'].every(c=>c<H.pal.length));
  assert.ok(A['m.I'].every(i=>i<n));
  const indices=name=>{const [i,count]=H.models[name].i;return A['m.I'].slice(i,i+count)};
  for(const name of Object.keys(H.models))assert.ok(indices(name).length>0);
  assert.deepEqual(indices('indWheel'),indices('indStop'));
});

test('steam yoke follows the rotating pin, stalls with the plant and holds a single reduced-motion pose',()=>{
  const p={'coal0.0':plant('power1')},s=scene(p,view(4));
  for(const T of [0,.5,1.8,12]){
    const {models,people}=s.draw({T});
    const [base,wheel,yoke]=models;
    assert.equal(base[0],'indSteam');
    assert.equal(wheel[0],'indWheel');
    assert.equal(people[0][0],'crew0');
    const w=2.75*T+Math.floor(wheel[11]*255)*40/255;
    assert.ok(Math.abs((yoke[1]-wheel[1])/wheel[4]-.137*Math.cos(w))<1e-6);
  }
  assert.deepEqual(s.draw({still:true}),s.draw({still:true,T:8}));
  s.set(p,view(4,1,0));
  assert.equal(s.draw().models[1][0],'indStop');
  assert.deepEqual(s.draw().models,s.draw({T:8}).models);
});

test('installed plants follow local heading, town supply, operator shifts and retirement',()=>{
  const p={'ammonia0.3':plant('ammonia',{a:Math.PI/2,seed:0})},s=scene(p);
  const a=s.draw(),b=s.draw({T:2});
  assert.deepEqual(a.models.map(m=>m[0]),['indProcess','indFan']);
  assert.ok(a.models[0][1]>0&&Math.abs(a.models[0][2])<1e-6);
  assert.notEqual(a.models[1][5],b.models[1][5]);
  assert.equal(a.people[0][6],WORK);
  assert.equal(b.people[0][6],WALK);
  assert.ok(a.people[0][2]<b.people[0][2]);
  assert.equal(a.shadows.length,a.people.length);
  assert.deepEqual(a.people.map(p=>p[0]),['crew1','crew2']);
  s.set(p,view(19,0));
  assert.deepEqual(s.draw().models,s.draw({T:2}).models);
  s.set({},view());
  assert.deepEqual(s.draw(),{models:[],people:[],shadows:[]});
});

test('mill decks and electrical yards stay local, respect build dates and cap busy districts',()=>{
  const s=scene({mill0:plant('mill'),wm0:plant('watermill',{t0:2}),pv0:plant('solar',{t0:1e9}),
    p0:plant('battery'),ot0:plant('towersea',{t:13}),wt0:plant('tower',{t1:1})},view(0,0));
  assert.deepEqual(s.draw().models.map(m=>m[0]),['indMill']);
  assert.equal(s.draw({T:3}).models.length,2);
  assert.equal(s.draw({cur:{x:0,y:0,d:150}}).models.length,0);
  s.set(Object.fromEntries(Array.from({length:25},(_,i)=>['pv0.'+i,plant('solar',{x:(24-i)/5})])),view());
  assert.equal(s.draw({small:true}).models.length,5);
  const low=s.draw({high:false,crowd:null});
  assert.deepEqual(low.models.map(m=>m[0]),Array(3).fill('indPower'));
  assert.deepEqual(low.models.map(m=>m[1]),[0,.2,.4]);
});
