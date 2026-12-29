import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {createCampaign,deadlines,scenario,targets} from '../assets/js/game/campaign.js';
import {panel,strip} from '../assets/js/game/campaign-view.js';
import {start} from '../assets/js/game/begin.js';
import {createLive} from '../assets/js/game/live.js';
import {decodeTurn} from '../assets/js/game/code.js';
import {step} from '../assets/js/game/engine.js';
import {g,era} from '../assets/js/game/state.js';
import * as B from '../assets/js/game/pieces.js';

const langs=['en','da','ar'];

// Play through the same pieces, work queue, clock and state as the build bar.
// No invented capacities or accelerated completion of orders.
function game(){
  const initial=start(scenario),turns=[];
  const L=createLive({...initial,habit:0,age:era,on:(name,d)=>{if(name==='turn')turns.push(d.text)}});
  const run=createCampaign();
  function order(id,a=-1){
    Object.assign(g,{S:L.S,P:L.P,R:L.all,last:L.all.last,join:L.joined,guest:()=>''});
    const p=B.parse(id);
    assert.ok(a<0?B.canAll(p):B.can(p,a),id);
    assert.ok(L.change(P=>B.put(P,p,a),p),id);
  }
  function wait(){
    for(let i=0;i<200;i++){
      L.tick(.1);
      const event=run.update(L);
      if(event)return event;
    }
    assert.fail('deadline did not resolve');
  }
  function replay(){
    let s=initial.S;
    for(const text of turns)s=step(s,decodeTurn(s,text));
    assert.deepEqual(s.last,L.S.last);
    return turns.length;
  }
  return {L,run,order,wait,replay};
}

function render(run){
  const words=new Set();
  for(const lang of langs){
    const view=panel(run,lang), hud=strip(run,lang);
    assert.doesNotMatch(view+hud,/undefined|NaN|Infinity/);
    assert.match(view,/<h2 tabindex="-1" data-f="head">/);
    assert.match(hud,/data-v="brief"/);
    assert.match(view,/data-do="close"/);
    for(const id of run.options)assert.ok(view.includes('data-v="route:'+id+'"'));
    if(run.result)assert.match(view,/data-do="campaign"/);
    if(!run.choice&&!run.result)assert.match(view,/data-v="shut1"/);
    words.add(view.match(/<h2[^>]+>(.*?)<\/h2>/)[1]);
  }
  assert.equal(words.size,langs.length);
}

for(const power of ['sea','sun'])for(const customer of ['homes','hydrogen']){
  test('Power the coast • '+power+' / '+customer+' can qualify with real construction',()=>{
    const {L,run,order,wait,replay}=game(), fleet=customer==='hydrogen';
    const crews=L.crews.length,baseline=L.rate().last.co2.net;
    assert.equal(run.year,L.year);
    assert.ok(!run.choose('fleet',L));
    render(run);
    assert.ok(run.choose(power,L));
    assert.ok(!run.choose(power,L));
    render(run);
    assert.equal(run.shelf,'power');
    order(run.piece);
    assert.equal(run.update(L),undefined);
    assert.equal(run.rows[0].have,0);
    assert.ok(run.rows[0].planned>=targets[power]);
    assert.equal(wait(),'next');
    assert.equal(run.stage,2);
    assert.ok(run.year<=deadlines[0]);
    assert.equal(L.crews.length,crews+(power==='sea'?1:0));
    assert.equal(run.update(L),undefined);
    render(run);
    assert.ok(!run.choose(power,L));
    assert.ok(run.choose(customer,L));
    assert.equal(run.shelf,fleet?'ptx':'homes');
    order(run.piece);
    order('k8'); // balance additional loads with offshore wind
    assert.equal(wait(),'next');
    assert.ok(run.year<=deadlines[1]);
    assert.equal(run.stage,3);
    const final=fleet?'fleet':'roads';
    assert.deepEqual(run.options,[final]);
    const preview=run.rows.map(r=>r.have);
    render(run);
    assert.ok(!run.choose(fleet?'roads':'fleet',L));
    assert.ok(run.choose(final,L));
    assert.deepEqual(run.rows.map(r=>r.have),preview);
    assert.equal(run.shelf,fleet?'ptx':'travel');
    order(run.piece);
    order('k8');
    if(fleet){order('k12');order('k14')}
    assert.equal(wait(),'won');
    assert.ok(run.year<=deadlines[2]);
    assert.deepEqual(run.log.map(e=>e.id),[power,customer,final]);
    assert.ok(run.rows.every(r=>r.done));
    const R=L.rate().last;
    if(fleet){
      assert.ok(R.fuel.ships-R.fuel.efuel>=targets.fleet);
      assert.ok(R.fuel.ammonia>=targets.fleet);
      assert.ok(replay()>0,'regular live turns should replay across the 2030 boundary');
    }else{
      assert.ok(R.co2.net<=baseline*(1-targets.cut/100));
      const {h,r}=L.stand();
      assert.ok(h.filter((v,a)=>[4,8].includes(v)&&r[a]>=4).length>=targets.roads);
    }
    assert.ok(!run.choose('sea',L));
    assert.equal(run.update(L),undefined);
    render(run);
  });
}

test('the first deadline requires finished work at different sites, not duplicate or cancelled orders',()=>{
  const {L,run,order,wait}=game();
  run.choose('sun',L);
  order('k9');
  assert.ok(L.cancel(L.orders[0].id));
  order('k9',5);order('k9',5);
  run.update(L);
  assert.equal(run.rows[0].planned,1);
  assert.equal(wait(),'lost');
  assert.equal(run.rows[0].have,1);
  assert.ok(!run.choose('homes',L));
  assert.equal(run.log.length,0);
  render(run);
});

test('each checkpoint is timed and the chosen reward is awarded exactly once',()=>{
  const {L,run,order,wait}=game();
  const advance=L.advance;
  const years=[];
  L.advance=n=>{years.push(n);advance(n)};
  run.choose('sun',L);
  order('k9');
  assert.equal(wait(),'next');
  run.update(L);
  assert.deepEqual(years,[1]);
  run.choose('hydrogen',L);
  assert.equal(wait(),'lost');
  assert.ok(run.year>=deadlines[1]-1e-6);
  assert.equal(run.log.length,1);
});

test('one emergency order finishes active jobs through the clock without also funding later stages',()=>{
  const {L,run,order}=game();
  assert.equal(run.assist('advance',L),false);
  run.choose('sea',L);
  assert.ok(!run.assist('invalid',L));
  assert.ok(!run.assist('rush',L));
  assert.match(panel(run),/data-v="assist:rush"[^>]+disabled/);
  order('k8');
  L.tick(.8);
  run.update(L);
  assert.ok(run.working>=targets.sea);
  assert.ok(run.assist('rush',L));
  assert.equal(run.aid,'rush');
  assert.equal(run.rows[0].have,0);
  L.tick(.1);
  assert.equal(run.update(L),'next');
  run.choose('homes',L);
  assert.ok(!run.assist('advance',L));
  for(const lang of langs)assert.doesNotMatch(panel(run,lang),/data-v="assist:/);
});

test('taking the cash advance precludes rushing a build and leaves the clock unchanged',()=>{
  const {L,run,order}=game();
  run.choose('sun',L);
  const {money,year}=L;
  assert.ok(run.canAdvance);
  assert.ok(run.assist('advance',L));
  assert.ok(L.money>money);
  assert.equal(L.year,year);
  order('k9');
  L.tick(.3);
  assert.ok(run.working>0);
  assert.ok(!run.assist('rush',L));
  assert.ok(!run.assist('advance',L));
  assert.equal(run.aid,'advance');
});

test('heat pumps and cars alone do not excuse low power coverage or missing emissions cuts',()=>{
  const {L,run,order,wait}=game();
  for(const id of ['sun','homes']){
    run.choose(id,L);
    order(run.piece);
    assert.equal(wait(),'next');
  }
  run.choose('roads',L);
  order(run.piece);
  assert.equal(wait(),'lost');
  assert.ok(run.rows[0].done);
  assert.ok(run.rows.some(r=>!r.done));
  assert.equal(run.log.length,2);
});

test('the four choice cards use local art and label each illustration',()=>{
  const file=new URL('../assets/css/game-campaign.css',import.meta.url);
  const pictures=[...readFileSync(file,'utf8').matchAll(/url\(([^)]+)\)/g)];
  assert.equal(pictures.length,4);
  for(const [,path] of pictures)assert.ok(existsSync(new URL(path,file)));
  for(const lang of langs){
    const html=panel(createCampaign(),lang);
    assert.equal((html.match(/<small>(Illustration|رسم توضيحي)<\/small>/g)||[]).length,2);
  }
});
