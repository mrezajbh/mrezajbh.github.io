import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {yardModels,yards,assignCrews,buildHeight,construction,locations} from '../src/world/buildings.js';
import {kit} from '../src/world/kit.js';
import {figures,sizeOf} from '../src/world/folk.js';
import {things} from '../src/world/things.js';
import {vehicles} from '../src/world/drive.js';
import {docks} from '../src/world/port.js';
import {flames} from '../src/world/plasma.js';
import {districtModels,prepareTown} from '../src/world/districts.js';
import {industryModels} from '../src/world/industry.js';
import {compose} from '../src/world/town.js';
import {look} from '../assets/js/game/look.js';
import {start} from '../assets/js/game/engine.js';
import {MODELV,MODELF,MODELDEPTHF,DEPTHF} from '../src/world/shaders.js';
import {scenario} from '../assets/js/game/campaign.js';
import {start as begin} from '../assets/js/game/begin.js';
import {createLive} from '../assets/js/game/live.js';
import {g,era} from '../assets/js/game/state.js';
import * as B from '../assets/js/game/pieces.js';

// Read just the model channels of the actual map. Each component is
// separately delta-coded, with a third byte for indices.
const raw=gunzipSync(readFileSync(new URL('../assets/models/denmark-2.bin',import.meta.url)));
let offset=4+raw.readUInt32LE(0);
const H=JSON.parse(raw.subarray(4,offset)),A={},map=H.map;
for(const {n,len,c,k} of H.arrays){
  const bytes=k==='i'?3:k==='s'?2:1;
  if(!n.startsWith('m.')){offset+=len*c*bytes;continue}
  const Type=k==='i'?Uint16Array:k==='s'?Int16Array:k==='b'?Int8Array:Uint8Array;
  const array=A[n]=new Type(c*len);
  for(let channel=0;channel<c;channel++){
    let sum=0;
    for(let i=0;i<len;i++){
      let v=raw[offset+i];
      if(bytes>1)v|=raw[offset+i+len]<<8;
      if(bytes>2)v|=raw[offset+i+2*len]<<16;
      sum+=(v>>>1)^-(v&1);
      array[i*c+channel]=sum;
    }
    offset+=len*bytes;
  }
}
map.hub=Object.fromEntries(Object.entries(H.models).filter(([,m])=>m.hub).map(([k,m])=>[k,m.hub]));
const packed=A['m.I'],atlas=kit(H,A);
for(const add of [figures,things,vehicles,docks,flames,districtModels,industryModels,yardModels])add(atlas);
atlas.done();
const dims=m=>sizeOf(H,A,m);
const preview=p=>({...p,t0:1e9,t1:-2});
const installed=p=>({...p,t0:-9,t1:0});
const crew=(site,progress=.5)=>({state:'work',site,progress});
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,`${x} ≠ ${y}`);

test('the full map widens element indices without wrapping the last crane or changing packed indices',()=>{
  const indices=A['m.I'],n=A['m.P'].length/3;
  assert.ok(packed instanceof Uint16Array);
  assert.ok(n>65536&&indices instanceof Uint32Array);
  assert.ok(packed.every((v,i)=>indices[i]===v));
  assert.ok(atlas.I.every((v,i)=>indices[packed.length+i]===v&&v<n));
  assert.ok(A['m.C'].every(c=>c<H.pal.length)&&H.pal.length<=128);
  assert.ok(atlas.P.every(n=>Number.isFinite(n)&&Math.abs(n)<=32767));
  assert.ok(atlas.N.every(n=>Number.isFinite(n)&&Math.abs(n)<=127));
  for(const name of ['siteMast','siteBoom','siteWire','siteLoad','siteStage','siteBarge','siteStock']){
    const [offset,length]=H.models[name].i;
    assert.ok(length>0&&length%3===0);
    assert.ok(indices.subarray(offset,offset+length).every(i=>i>65535),name);
  }
  const empty=Object.fromEntries(Object.keys(A).map(k=>[k,[]]));
  const small=kit({models:{}},empty);
  yardModels(small);
  small.done();
  assert.ok(empty['m.I'] instanceof Uint16Array);
  assert.deepEqual([...empty['m.I']],small.I);
});

function planned(small=false){
  const view=look(start(),0);
  Object.assign(view.areas[0].k,{windmill:2,watermill:1,wind:[.75],sea:[1],forest:2,wet:1});
  const items=new Map(compose(map,view,small).out.map(p=>[p.key,preview(p)]));
  return yards(items,dims).filter(s=>s.town===0);
}

test('masts, separate rotors and trees on one plot all finish below the same cut',()=>{
  for(const small of [true,false]){
    const sites=planned(small);
    assert.deepEqual(sites.map(s=>s.kind).sort(),
      ['forest','forest','sea','watermill','wet','wind','windmill','windmill']);
    const team=sites.map(s=>crew(s.id,1));
    assignCrews(sites,team);
    const seen=new Set();
    for(const s of sites){
      assert.ok(s.job);
      assert.equal(s.meshes.length,s.kind==='forest'?(small?9:19):s.kind==='wet'?1:2);
      for(const m of s.meshes){
        assert.ok(!seen.has(m.key));
        seen.add(m.key);
        const top=m.z+dims(m.m)[0]*m.s;
        assert.ok(top<=buildHeight(s)+1e-6,m.key+' extends above a completed site');
      }
    }
  }
});

test('one live solar order advances a preview with the real crew clock and leaves installed panels alone',()=>{
  const L=createLive({...begin(scenario),habit:0,age:era,on:()=>{}});
  Object.assign(g,{S:L.S,P:L.P,R:L.all,last:L.all.last,join:L.joined,guest:()=>''});
  const a=5,p=B.parse('k9');
  assert.ok(B.can(p,a));
  assert.ok(L.change(P=>B.put(P,p,a),p));
  const b=L.today(),future=look({...L.all,clock:b.clock},b.t-1,L.all.last);
  const items=new Map(compose(map,look(b,b.t-1,b.last),false).out.map(q=>[q.key,installed(q)]));
  for(const q of compose(map,future,false).out)if(!items.has(q.key))items.set(q.key,preview(q));
  const panels=yards(items,dims).filter(s=>s.kind==='sun'&&s.town===a);
  const old=panels.find(s=>s.plant.t0<0),next=panels.find(s=>s.plant.t0>0);
  assert.ok(old&&next);
  const stop=team=>locations(map,items,panels,team,()=>assert.fail('wrong site')).find(q=>q.key===next.key);
  assert.equal(stop([]).state,'planned');
  assert.equal(buildHeight(next),0);
  const cuts=[];
  for(let n=0;n<40;n++){
    L.tick(.1);
    const c=L.crews.find(c=>c.state==='work'&&c.job?.a===a);
    if(!c)break;
    const progress=(L.year-c.t0)/(c.t1-c.t0);
    const q=stop([crew('pv'+c.at+'.',progress)]);
    assert.equal(q.state,'building');
    near(q.progress,progress);
    assert.equal(buildHeight(old),0);
    cuts.push(buildHeight(next));
  }
  assert.ok(cuts.length>5&&cuts.every((v,i)=>v>0&&(!i||v>cuts[i-1])));
  const done=L.today();
  const finished=compose(map,look(done,done.t-1,done.last),false).out.find(q=>q.key===next.key);
  assert.ok(finished);
  items.set(next.key,installed(finished));
  const sites=yards(items,dims);
  const q=locations(map,items,sites,[],()=>[]).find(q=>q.key===next.key);
  assert.equal(q.state,'built');
  assert.equal(buildHeight(sites.find(s=>s.key===next.key)),0);
});

test('only working crews claim previews in their own town and cancellation restores a blueprint',()=>{
  const keys=['pv10.0','pv1.0','pv1.1','pv1.2'];
  const items=new Map(keys.map(key=>[key,(key==='pv1.0'?installed:preview)({key,m:'solar',s:1,z:.27})]));
  const sites=yards(items,dims);
  const team=[crew('pv1.',-.5),crew('pv1.',1.2),{...crew('pv10.'),state:'go'}];
  assignCrews(sites,team);
  const [ten,built,first,second]=sites;
  assert.equal(ten.job,null);
  assert.equal(built.job,null);
  assert.equal(first.job,team[0]);
  assert.equal(second.job,team[1]);
  assert.ok(buildHeight(first)>.27&&buildHeight(first)<buildHeight(second));
  near(buildHeight(second),.27+second.height);
  assignCrews(sites,null);
  assert.ok(sites.every(s=>buildHeight(s)===0));
});

test('district work includes its fixtures and follows the project even without a dispatched crew',()=>{
  const m=structuredClone(map),view=look(start(),0);
  prepareTown(m,m.towns[0],()=>1);
  view.areas[0].districts=['services','parks'];
  const items=new Map(compose(m,view,false).out.map(p=>[p.key,preview(p)]));
  const project={work:.1},key='district0.services1';
  const sites=yards(items,dims,new Map([[key,{town:0,kind:'services',project}]]));
  assignCrews(sites,[]);
  const s=sites.find(s=>s.key===key);
  assert.ok(s.meshes.length>2);
  assert.ok(s.parts.every(p=>p.key.startsWith('trim'+key)));
  const h=buildHeight(s);
  project.work=.9;
  assert.ok(buildHeight(s)>h);
  project.work=1;
  near(buildHeight(s),Math.max(...s.meshes.map(m=>m.z+dims(m.m)[0]*m.s)));
});

function draw(sites,options={}){
  const models=[],people=[];
  const {x,y}=sites[0].plant;
  construction({sites,cur:{x,y,d:16},T:1,era:17,small:false,still:false,
    emit:(...v)=>models.push(v),worker:(...v)=>people.push(v),...options});
  return {models,people};
}

test('rigging stays attached while moving, the sea crew stays on deck and reduced motion freezes the lift',()=>{
  const sites=planned(),sea=sites.find(s=>s.sea),land=sites.find(s=>s.kind==='wind');
  assignCrews(sites,[crew(sea.id),crew(land.id)]);
  const at=t=>draw([sea],{T:t});
  assert.notDeepEqual(at(0),at(2));
  assert.deepEqual(draw([sea],{still:true,T:8}),draw([sea],{still:true,T:0}));
  for(const t of [0,.5,2,6]){
    const {models,people}=at(t);
    const mesh=name=>models.find(q=>q[0]===name);
    const barge=mesh('siteBarge'),wire=mesh('siteWire'),load=mesh('siteSpool'),boom=mesh('siteBoom');
    near(wire[1],load[1]);near(wire[2],load[2]);near(wire[3]-wire[4],load[3]);
    near(wire[1],boom[1]+1.48*boom[4]*Math.cos(boom[5]));
    near(wire[2],boom[2]+1.48*boom[4]*Math.sin(boom[5]));
    assert.ok(people.length>=3);
    for(const [x,y,z] of people){
      const dx=x-barge[1],dy=y-barge[2],a=barge[5];
      assert.ok(Math.abs(dx*Math.cos(a)+dy*Math.sin(a))<=1.28);
      assert.ok(Math.abs(dy*Math.cos(a)-dx*Math.sin(a))<=.48);
      near(z,.20);
    }
  }
  const early=draw([land],{era:0});
  assert.ok(early.models.some(m=>m[0]==='siteStage'));
  assert.ok(!early.models.some(m=>m[0]==='siteMast'));
  for(const small of [true,false]){
    const {models}=draw(Array(9).fill(land),{small});
    assert.equal(models.filter(m=>m[0]==='siteMast').length,small?3:6);
  }
  const {x,y}=land.plant;
  assert.deepEqual(draw([land],{cur:{x,y,d:150}}),{models:[],people:[]});
});

test('the shader distinguishes untouched previews, the outline above the cut and installed material',()=>{
  assert.match(MODELV,/in float iBuild;/);
  assert.match(MODELV,/out float vCut;/);
  assert.match(MODELF,/in float vCut;/);
  assert.match(MODELV,/vCut=vG>\.5&&iBuild>0\.\?iP\.z\+p\.z\*iP\.w-iBuild:-100\./);
  assert.ok(MODELV.indexOf('vCut=vG')<MODELV.indexOf('p*=(big==1'));
  assert.match(MODELV,/if\(vG>\.5\)w=0\./);
  assert.match(MODELF,/vCut>0\.[\s\S]*?discard;[\s\S]*?vCut<=-90\./);
  assert.match(MODELDEPTHF,/flat in float vG;/);
  assert.match(MODELDEPTHF,/in float vCut;/);
  assert.match(MODELDEPTHF,/vG>\.5&&\(vCut>0\.\|\|vCut<=-90\.\)\)discard;/);
  assert.doesNotMatch(DEPTHF,/vCut/,'terrain still has its own depth pass');
});
