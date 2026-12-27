import test from "node:test";
import assert from "node:assert/strict";
import {municipalities,DISTRICTS} from "../assets/js/game/cities.js";
import {createLive} from "../assets/js/game/live.js";
import {start,copy,A} from "../assets/js/game/engine.js";
import {K} from "../assets/js/game/policy.js";

const home=8, neighbour=6, outsider=1;
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-7, `${actual} ≠ ${expected}`);
const wire=value=>JSON.parse(JSON.stringify(value));
function game(saved,S=start(),checkpoint=null) {
  const c=municipalities(saved), finished=[];
  const L=createLive({S,checkpoint,home,towns:[home,neighbour,9],habit:0,productivity:c.productivity,
    on:event=>{ if(event==="turn") c.renew(L); }});
  const sync=()=>c.tick(L,(a,d,n)=>finished.push([a,d.key,n]));
  sync();
  // Keep the same update order as live play and use short frames even across an accounting boundary.
  function run(years) {
    for(let left=years;left>1e-8;left-=.1) { L.tick(Math.min(left,.1)); sync(); }
  }
  return {c,L,run,sync,finished};
}

test("towns build independently, spend once, and refund only unfinished work",()=>{
  const {c,L,run,sync,finished}=game();
  assert.deepEqual(DISTRICTS.map(d=>[d.key,d.cost,d.time]),[["homes",30,1.6],["services",40,2.2],["parks",24,1.2]]);
  assert.equal(c.labour,75);
  assert.equal(c.start(L,outsider,0),false);
  assert.ok(c.start(L,home,0));
  assert.equal(c.start(L,home,2),false);
  assert.ok(c.start(L,neighbour,1));
  assert.equal(c.labour,5);
  assert.equal(c.start(L,9,2),false);
  assert.equal(c.orders(),2);
  assert.equal(L.orders.length,0);
  run(.8);
  close(c.town(home).project.work,.5);
  close(c.town(neighbour).project.work,.8/2.2);
  const earned=c.labour;
  assert.ok(earned>5);
  sync();
  assert.equal(c.labour,earned);
  assert.ok(c.cancel(home));
  close(c.labour,earned+15);
  assert.equal(c.cancel(home),false);
  run(1.4);
  assert.deepEqual(finished,[[neighbour,"services",1]]);
  assert.equal(c.orders(),0);
  assert.equal(c.town(home).districts,0);
  run(.2);
  assert.equal(finished.length,1);
});

test("three per kind, six per town, with housing and parks helping different jobs",()=>{
  const {c,L,run}=game({labour:180});
  const town=c.town(home), forest={k:"n",v:K.forest}, mill={k:"n",v:K.windmill};
  const baseline=c.report(L,home);
  for(const v of [0,0,0,2,2,2]) {
    assert.ok(c.start(L,home,v));
    run(DISTRICTS[v].time);
    if(town.districts===3) {
      assert.equal(c.start(L,home,0),false);
      close(L.years(forest,home),2/1.3);
    }
  }
  assert.deepEqual(town.order,["homes","homes","homes","parks","parks","parks"]);
  assert.equal(c.start(L,home,1),false);
  close(L.years(forest,home),2/1.75);
  close(L.years({k:"n",v:K.wet},home),2/1.75);
  close(L.years(mill,home),2/1.3);
  close(L.years(mill,neighbour),2);
  close(L.years({k:"join"},home),2);
  const report=c.report(L,home);
  assert.ok(report.housing>baseline.housing && report.environment>baseline.environment);
  assert.ok(report.score>baseline.score);
  assert.ok(report.pop>0 && report.access>=0 && report.access<=1);
});

test("parks soften heat damage locally without changing national climate results",()=>{
  const warm=start();
  warm.deg=1.75;
  const cool=game(), hot=game(undefined,warm);
  const exposure=(x,a)=>x.c.report(x.L,a).environment;
  for(const x of [cool,hot]) {
    const net=x.L.rate().last.co2.net;
    assert.ok(x.c.start(x.L,home,2));
    x.run(1.2);
    close(x.L.rate().last.co2.net,net);
  }
  const loss=a=>exposure(cool,a)-exposure(hot,a);
  assert.ok(loss(home)>0 && loss(home)<loss(neighbour));
  assert.ok(hot.c.flow(hot.L)<cool.c.flow(cool.L));
});

test("services boost library research only after construction, and available labour is capped",()=>{
  const {c,L,run}=game({labour:180}), ref=game();
  assert.ok(L.library.i>=0);
  assert.ok(c.start(L,home,1));
  run(2.2); ref.run(2.2);
  close(L.library.p,ref.L.library.p);
  run(.5); ref.run(.5);
  close(L.library.p-ref.L.library.p,.5*.012);
  assert.ok(c.report(L,home).services>ref.c.report(ref.L,home).services);
  assert.ok(c.flow(L)>ref.c.flow(ref.L));
  run(6);
  assert.equal(c.labour,180);
});

test("a park and a standing growth order survive the 1860 accounting boundary",()=>{
  const {c,L,run,finished}=game();
  c.growth(L,home,0);
  run(9.4);
  assert.ok(c.start(L,home,2));
  run(.9);
  assert.equal(L.S.t,1);
  close(L.year,1860.3);
  close(c.town(home).project.work,.75);
  assert.equal(L.P.d[home],0);
  run(.3);
  assert.deepEqual(finished,[[home,"parks",1]]);
  assert.equal(c.town(home).project,null);
});

test("a mid-build checkpoint resumes at the same instant, with no free labour or repeated completions",()=>{
  const left=game(), {c,L,run}=left;
  c.growth(L,neighbour,2);
  assert.ok(c.start(L,home,0));
  run(1.6);
  assert.ok(c.start(L,home,1));
  run(.65);
  const saved=c.save(), data=wire(saved), right=game(data,copy(L.S),wire(L.checkpoint()));
  assert.deepEqual(wire(right.c.save()),data);
  assert.equal(right.L.P.d[neighbour],2);
  run(2); right.run(2);
  assert.deepEqual(wire(right.c.save()),wire(c.save()));
  assert.deepEqual(right.finished,[[home,"services",1]]);
  close(right.L.library.p,L.library.p);
  assert.deepEqual(wire(saved),data);
});

test("malformed city data cannot grant extra districts, instant construction or invalid actions",()=>{
  const bad={labour:Infinity,year:-100,towns:{
    [home]:{order:["homes","homes","homes","homes","unknown","parks"],pace:9,project:{v:0,work:.4}},
    [neighbour]:{project:{v:1,work:-1}},9:{project:{v:3,work:Infinity}}
  }};
  const {c,L}=game(bad);
  assert.equal(c.labour,75);
  assert.deepEqual(c.town(home).order,["homes","homes","homes","parks"]);
  assert.equal(c.town(home).project,null);
  assert.equal(c.town(home).pace,null);
  assert.equal(c.town(neighbour).project.work,0);
  assert.equal(c.town(9).project,null);
  for(const v of [NaN,-1,3,.5,"length","0"])assert.equal(c.start(L,home,v),false);
  for(const a of [-1,A,undefined,"length","8"])assert.equal(c.start(L,a,1),false);
  assert.equal(c.labour,75);
  assert.equal(c.orders(),1);
});
