// The unfinished local game keeps the clock and the work between two completed turns.
import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../assets/js/game/engine.js";
import {decodeTurn} from "../assets/js/game/code.js";
import {K} from "../assets/js/game/policy.js";
import {era} from "../assets/js/game/state.js";
import {createLive} from "../assets/js/game/live.js";
import {createTeam} from "../assets/js/game/team.js";
import {createParty} from "../assets/js/game/party.js";
import {BYID} from "../assets/js/game/moments.js";

const json=x=>JSON.parse(JSON.stringify(x));
const game=(o={})=>createLive({S:E.start(),age:era,habit:0,...o});
const restore=(L,o={})=>game({...L.save(),S:L.S,checkpoint:json(L.checkpoint()),...o});
const mill=(L,a=8)=>L.change(P=>P.n[K.windmill*E.A+a]++);
function same(L,R){
  assert.equal(R.year,L.year);
  assert.equal(R.money,L.money);
  assert.deepEqual(R.library,L.library);
  assert.deepEqual(R.P,L.P);
  assert.deepEqual(R.save(),L.save());
  assert.deepEqual(json(R.checkpoint()),json(L.checkpoint()));
}

test("the first year resumes with its unfinished work, crews on the road and unfilled orders",()=>{
  const L=game();
  L.change(P=>P.d[8]=0);
  mill(L);L.dig(8);L.join(3);L.join(4);L.gift("money");L.boost(.13);L.advance(1);
  L.tick(.3);
  assert.equal(L.S.t,0);
  assert.ok(L.crews.some(c=>c.state==="go")&&L.crews.some(c=>c.state==="work"));
  assert.ok(L.orders.some(o=>o.jobs.some(j=>j.state==="wait")));
  const R=restore(L);
  same(L,R);
  for(const c of R.crews)if(c.job){
    const o=R.orders.find(o=>o.id===c.job.o.id);
    assert.equal(c.job.o,o);
    assert.ok(o.jobs.includes(c.job));
  }
  for(const l of [L,R]){l.tick(3);l.halt([8],.5)}
  same(L,R);
  assert.ok(R.land[8]&&R.count===5);
  assert.ok(R.works.some(x=>x.job.state==="work"));
  const F=restore(R);
  assert.equal(F.works[0].job,F.orders[0].jobs[0]);
  F.rush();F.tick(.1);
  assert.equal(F.orders.length,0);
  assert.equal(R.orders.length,1); // No references shared between games.
  same(F,restore(F));             // Even a finished order still affects the energy calculation.
});

test("a crew booked across 1860 completes its original order exactly once",()=>{
  const turns=[],on=(e,d)=>{if(e==="turn")turns.push(d.text)};
  const L=game({on});
  L.tick(9);mill(L);L.tick(1.25);
  assert.equal(turns.length,1);
  assert.equal(L.orders[0].jobs[0].booked,true);
  const S=E.start(),done=[];
  const R=restore(L,{S:E.step(S,decodeTurn(S,turns[0])),on:(e,d)=>{if(e==="done")done.push(d.j.id)}});
  same(L,R);
  const job=R.orders[0].jobs[0];
  for(const l of [L,R])l.tick(2);
  same(L,R);
  assert.deepEqual(done,[job.id]);
  assert.equal(R.orders.length,0);
  assert.equal(R.works.length,0);
});

test("resuming between automatic decisions gives the same orders, treasury and turn text as continuous play",()=>{
  for(const world of [0,10,11]){
    const a=[],b=[],on=list=>(e,d)=>{if(e==="turn")list.push(d.text)};
    const L=game({S:E.start(world),habit:1,on:on(a)});
    let S=E.start(world),R=game({S,habit:1,on:on(b)}),searches=0;
    for(let i=0;i<230;i++){
      for(const l of [L,R]){
        if(i===20)mill(l);
        if(i===30)l.join(4);
        if(i===86)l.dig(6);
        if(i===105){l.gift("school");l.boost(.4)}
        l.tick(.1,1);
      }
      if(b.length>S.t)S=E.step(S,decodeTurn(S,b[S.t]));
      if(R.checkpoint().search)searches++;
      R=restore(R,{S,on:on(b)});
      if(i%20===0)same(L,R);
    }
    assert.ok(searches>0);
    assert.equal(a.length,2);
    assert.deepEqual(a,b);
    same(L,R);
  }
});

test("incompatible or incomplete local checkpoints fall back to the existing turn save",()=>{
  const L=game();L.dig(8);L.tick(.2);
  const x=json(L.checkpoint()),from=L.save(),ordinary=game(from);
  for(const checkpoint of [null,{}, {...x,v:0},{...x,t:1},{...x,world:1},{...x,base:{}},{...x,orders:[]}]){
    same(ordinary,game({...from,checkpoint}));
  }
});

test("local productivity changes construction time only when a crew starts",()=>{
  let speed=1.6;
  const productivity=a=>a===8?speed:1,L=game({productivity});
  L.dig(8);L.dig(6);L.tick(.1);
  const duration=(l,a)=>l.crews.find(c=>c.at===a).job.years;
  assert.equal(duration(L,8),1.25);
  assert.equal(duration(L,6),2);
  speed=2;
  const R=restore(L,{productivity});
  assert.equal(duration(R,8),1.25);
  R.tick(1.25);
  assert.ok(R.land[8]&&!R.land[6]);
  assert.equal(R.years({k:"n",v:K.windmill},8),1);
  assert.equal(R.years({k:"join"},8),2);
  speed=3;
  assert.equal(R.years({k:"n",v:K.windmill},8),1); // The shared replay format has a one-year minimum.
});

test("a local save keeps both legs of a journey, adviser bonuses and a collected moment",()=>{
  const T=createTeam({home:8,how:()=>2});
  T.join("engineer");T.join("forester");
  T.take(BYID.gas,"hearts",1854);
  T.go("you",3,1859);T.go("you",4,1859.2);T.go("engineer",6,1859.5);
  T.tick(1860.25);
  const plain=T.save(),snapshot=json(T.save(true));
  assert.deepEqual(Object.keys(plain),["team","seen","hearts"]);
  assert.deepEqual(plain.team,[["you",4],["engineer",6],["forester",8]]);
  const R=createTeam({home:8,how:()=>2,save:snapshot});
  assert.deepEqual(R.list,T.list);
  assert.deepEqual(R.seen,T.seen);
  assert.equal(R.hearts,6);
  assert.deepEqual(R.here(8).map(x=>x.id),["forester"]);
  assert.equal(R.here(6).length,0);
  assert.deepEqual(R.end("you"),{a:4,y:1863});
  for(const time of [1861,1861.5,1862.5,1863]){
    assert.deepEqual(R.tick(time),T.tick(time));
    assert.deepEqual(R.list,T.list);
  }
  assert.equal(R.here(4)[0].id,"you");
  assert.equal(R.here(6)[0].id,"engineer");
  assert.deepEqual(R.save(),plain);
  assert.equal(snapshot.routes[0].f,.625);
});

test("a waiting heart survives a reload and is collected only once",()=>{
  // The party creates two empty elements at startup. No renderer or sound is needed for an offscreen town.
  const before=globalThis.document;
  globalThis.document={createElement:()=>({addEventListener(){},setAttribute(){}})};
  try{
    const make=()=>createParty({app:{querySelector:()=>null,getBoundingClientRect:()=>({})},
      stage:{town:()=>[0,0]},street:{at:-1},fresh(){},did(){},road:()=>0});
    const first=make(),T=first.begin(8,1850);
    first.thank(6);T.thank(4);T.go("you",3,1851);T.tick(1851.1);
    const state=json(first.save(true));
    const second=make(),R=second.begin(8,1850,state);
    assert.equal(second.waits,true);
    assert.deepEqual(second.list,first.list);
    assert.deepEqual(second.save(),first.save());
    assert.ok(second.collect(6));
    assert.equal(R.hearts,5);
    assert.equal(second.collect(6),false);
    assert.equal(second.waits,false);
    assert.equal(first.waits,true);
    assert.equal(T.hearts,4);
  }finally{if(before===undefined)delete globalThis.document;else globalThis.document=before}
});
