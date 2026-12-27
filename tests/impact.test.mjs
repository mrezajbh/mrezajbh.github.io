import test from "node:test";
import assert from "node:assert/strict";
import {impact,applyImpact} from "../assets/js/game/impact.js";
import {start} from "../assets/js/game/begin.js";
import {createLive} from "../assets/js/game/live.js";
import {era,past,g,K} from "../assets/js/game/state.js";
import {A,N} from "../assets/js/game/engine.js";
import {WID} from "../assets/js/game/worlds.js";

past();
const open=(from=0,world=0)=>createLive({S:start({from,world}).S,habit:0,age:era});
const board=(L,k)=>impact(L,k,g.path);
const offers=html=>Array.from(html.matchAll(/data-v="impact:(\w+):(\d+)"/g),m=>[m[1],+m[2]])
  .filter(([type])=>type!=="priority" && type!=="town");

test("the three meters compare actual orders, without changing the player's game",()=>{
  for(const [from,world] of [[0,0],[12,0],[17,WID.learn],[17,WID.limit],[17,WID.amoc],[19,0]]) {
    const L=open(from,world), before=JSON.stringify(L.P);
    for (const kind of ["life","heat","co2"]) {
      const html=board(L,kind);
      assert.match(html,/With orders/);
      assert.match(html,/aria-current="true"/);
      assert.match(html,/class="ia-bars"/);
      assert.doesNotMatch(html,/undefined|NaN|Infinity/);
      assert.ok(offers(html).length>0);
      for (const [,a] of offers(html)) assert.equal(L.joined[a],1);
    }
    assert.equal(JSON.stringify(L.P),before);
    assert.equal(L.orders.length,0);
    assert.equal(L.habit,0);
  }
});

test("an order repairs a real shortage and enters the crew queue before delivery",()=>{
  const L=open(), [type,a]=offers(board(L,"life")).find(([t])=>t==="mend");
  const view=()=>L.rate(false).last.area[a].cover.work;
  const original=view();
  assert.ok(original<1);
  assert.equal(applyImpact(L,type,a),true);
  assert.equal(L.orders.length,1);
  assert.equal(view(),original);
  assert.ok(L.rate(true).last.area[a].cover.work>original);
  assert.equal(applyImpact(L,type,a),false);
  L.tick(7);
  assert.ok(view()>original);
});

test("farm and forest choices change the model at different times",()=>{
  const L=open(), [type,a]=offers(board(L,"co2")).find(([t])=>t==="forest");
  const current=L.rate(true).last;
  assert.equal(applyImpact(L,type,a),true);
  assert.ok(L.P.n[K.forest*A+a]>0);
  assert.equal(L.rate(true).last.co2.forest,current.co2.forest);
  assert.equal(applyImpact(L,type,a),false);
  const [farm,town]=offers(board(L,"heat")).find(([t])=>t==="farms");
  const before=L.rate(true).last;
  assert.equal(applyImpact(L,farm,town),true);
  assert.equal(L.P.f[town],1);
  assert.ok(L.rate(true).last.co2.farms<before.co2.farms);
  assert.ok(L.rate(true).last.warm.ch4<before.warm.ch4);
});

test("later towns can invest in efficient homes and switch to lower-emission power",()=>{
  for (const type of ["insulate","solar"]) {
    const L=open(17),[,a]=offers(board(L,"co2")).find(([t])=>t===type);
    const original=L.rate(true).last;
    assert.equal(applyImpact(L,type,a),true);
    const result=L.rate(true).last;
    assert.ok(result.co2.net<original.co2.net);
    if(type==="solar") assert.ok(L.P.n[K.sun*A+a]>0);
    else assert.ok(result.area[a].need.useful<original.area[a].need.useful);
  }
});

test("only supported policies and projects in active towns can be applied",()=>{
  const L=open(), outside=Array.from(L.joined).indexOf(0);
  assert.equal(applyImpact(L,"priority",2),true);
  assert.equal(L.habit,2);
  for(const [type,a] of [["priority",3],["forest",outside],["farms",-1],["insulate",8],["unknown",8]]) {
    assert.equal(applyImpact(L,type,a),false);
  }
  assert.equal(L.orders.length,0);
  const final=open(N-1);
  final.tick(10);
  assert.equal(board(final,"life"),"");
  assert.equal(applyImpact(final,"priority",2),false);
});
