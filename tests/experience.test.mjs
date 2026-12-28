import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fromTable,chain,methanolChain,LHV_H2} from '../src/tools/cost.js';
import {defaults} from '../src/bench/units.js';
import {MWP,PEMX} from '../src/bench/measured.js';
import {supply,budget,reference} from '../assets/js/plant-budget.js';
import {section,benchURL,designs} from '../assets/js/operation.js';
import {quantities} from '../assets/js/gas-balance.js';
import {processSteps,studies,picture} from '../assets/js/evidence.js';
import * as matcher from '../assets/js/search.js';
import {records,answer,researchIndex,passages} from '../assets/js/research-records.js';
import {SITE} from '../assets/js/data.js';
const json=name=>JSON.parse(readFileSync(new URL('../assets/data/'+name+'.json',import.meta.url)));
const D=json('levelized-cost');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+' vs '+b);
const example={year:2030,mw:40,sec:52,prod:'meoh',...reference(D,2030)};
test('budget agrees with the checked PyPSA chains at table efficiency for every year',()=>{
  D.years.forEach((year,i)=>{
    const sec=LHV_H2/fromTable(D.tech.electrolysis,i).efficiency;
    for(const prod of ['meoh','nh3']){
      const c=(prod==='meoh'?methanolChain:chain)(D,'wind',i,.07);
      const b=budget(D,{...example,year,sec,prod,...reference(D,year)});
      close(b.cost,(c.methanol||c.ammonia).total*c.needs.tonne);
      close(b.specific,c.electricity*c.needs.tonne);
      close(b.hydrogen*sec/1000,b.electrolyzer);
      close(b.auxiliary+b.electrolyzer,b.mw);
      close((b.capital+b.opex)/b.annual,b.cost);
      close(b.feed,b.daily/24*(prod==='meoh'?c.needs.co2*c.needs.tonne:c.needs.nitrogen));
    }
  });
});
test('target, power, price and electricity-only emissions retain units at boundaries',()=>{
  const base=budget(D,example);
  const x=budget(D,{...example,target:base.daily/2,carbon:23});
  close(x.unused,example.mw/2);close(x.annual,base.annual/2);
  close(x.investment,base.investment/2);close(x.emissions,23*x.specific);
  assert.equal(base.emissions,null);assert.equal(budget(D,{...example,carbon:0}).emissions,0);
  close(budget(D,{...example,price:example.price+1}).cost-base.cost,base.specific);
  const empty=budget(D,{...example,mw:0,target:30});
  assert.equal(empty.shortfall,30);assert.equal(empty.cost,null);assert.equal(empty.annual,0);
  for(const bad of [{target:-1},{hours:0},{hours:8761},{sec:0},{year:2001},{price:Infinity},{carbon:NaN}]){
    assert.throws(()=>budget(D,{...example,...bad}),RangeError);
  }
});
test('supply follows real unit inputs in each language, including the custom rotor',async()=>{
  for(const lang of ['','da/','ar/']){
    const {UNITS}=await import('../'+lang+'assets/js/bench.js');
    const unit=UNITS.find(u=>u.id==='plant'),v=defaults(unit);
    for(const tb of ['own',v.tb]){
      close(supply(unit,{...v,tb,n:0}),v.A*v.G*v.eta/10000);
      close(supply(unit,{...v,tb,n:0,A:0}),0);
      close(supply(unit,{...v,tb,n:2,G:0}),2*supply(unit,{...v,tb,n:1,G:0}));
    }
  }
});
test('all CAD designs have distinct gas and discharge illustrations and model links',async()=>{
  const {DESIGNS}=await import('../assets/js/designs.js');
  const views=new Set();
  for(const d of DESIGNS){
    const [unit,shape]=designs[d.id],svg=section(shape);
    assert.ok(svg.includes('mj-arc')&&svg.includes('mj-dots')&&!svg.includes('NaN'));
    views.add(svg);
    const url=new URL(benchURL(d.id,unit==='dbd'?{V:4,d:2}:{Q:12}),'https://mrezajbh.dk/');
    assert.equal(url.hash,'#bench');assert.equal(url.searchParams.get('unit'),unit);
    if(unit==='ga')assert.equal(url.searchParams.get('geo'),d.id.startsWith('planar')?'flat':'gap');
    assert.equal(+url.searchParams.get(unit==='dbd'?'V':'Q'),unit==='dbd'?4:12);
  }
  assert.equal(views.size,DESIGNS.length);
});
test('DBD field, nominal residence, inlet split, and AC energy are independent of reaction kinetics',()=>{
  const a=quantities({V:10,d:2,P:100,Q:6,f:20,fraction:30,volume:10});
  close(a.field,50);close(a.sei,1);close(a.ev,24.5*1000/96485.33212);
  close(a.period,50);close(a.perCycle,5);close(a.residence,100);close(a.co2,1.8);close(a.ar,4.2);
  for(const x of Object.values(quantities({})))assert.equal(x,null);
  assert.equal(quantities({Q:5,fraction:0}).co2,0);
  for(const bad of [{Q:0},{P:NaN},{fraction:101},{f:-2}])assert.throws(()=>quantities(bad),RangeError);
});
test('every current article and preprint has a distinct diagram and illustration',async()=>{
  for(const lang of ['en','da','ar']){
    const {SITE:site}=await import('../'+(lang==='en'?'':lang+'/')+'assets/js/data.js');
    const ps=records(site),imgs=new Set();
    for(const p of ps){
      assert.equal(processSteps(p.doi,lang).filter(Boolean).length,3);
      assert.ok(picture(p));imgs.add(picture(p));
    }
    assert.equal(imgs.size,ps.length);
  }
});
test('saved-run selectors reproduce each model JSON record and its bound',()=>{
  let count=0;
  for(const me of [true,false]){
    const d=json(me?'e-methanol-plant':'ammonia-plant');
    for(const s of studies(d,me)){
      assert.equal(s.values.length,d.days.length);
      assert.deepEqual(s.proof,d.days.map(day=>d.runs[s.id][day].proved??null));
      for(const [x,y,lower,output,capex] of s.values){
        const r=d.runs[s.id][x];
        assert.deepEqual([y,lower,output,capex],[r.cost,r.bound,me?r.methanol:r.ammonia,r.capex]);
        assert.ok(y>0&&lower>0&&lower<=y+.001&&output>0&&capex>0);
        count++;
      }
    }
  }
  assert.equal(count,80);
});
test('measured series have numeric axes and traceable source records',()=>{
  for(const [x,points] of [...MWP,...PEMX.pol]){
    assert.ok(x>0&&points.length>1);
    assert.ok(points.every(row=>row.every(Number.isFinite)));
  }
});
test('documentation and repository answers are source-linked and suppress empty matches',()=>{
  const index=researchIndex(SITE,records(SITE),matcher);
  const full=matcher.prepare(json('search'));
  assert.ok(answer(index,'simulated data points',matcher).some(h=>h.url.endsWith('/electrolyzermlp#readme')&&h.excerpt.includes('5,000')));
  assert.ok(answer(index,'BOLSIG hydrogen yield',matcher).some(h=>h.url.endsWith('/Plasma#readme')));
  assert.ok(passages(full,'gliding arc',matcher).some(h=>h.url.startsWith('tool-gliding-arc')));
  assert.deepEqual(passages(full,'xzqwewf',matcher),[]);
});
test('shared comparisons restore two independently priced runs and export both cost estimates',async()=>{
  const {capture,comparisonLink,readBaseline,csvRuns}=await import('../assets/js/lab-view.js');
  const {withBudget}=await import('../assets/js/plant-budget.js');
  const unit=(await import('../assets/js/bench.js')).UNITS.find(u=>u.id==='plant');
  const run=capture(unit,defaults(unit),'https://mrezajbh.dk/index.html');
  const fields={hours:'Hours',year:'Year',price:'Price',target:'Target',carbon:'Factor'};
  const priceRun=price=>withBudget(run,D,unit,new URLSearchParams('ptx.year=2030&ptx.price='+price+'&ptx.hours=3600&ptx.carbon=0'),'en',fields);
  const a=priceRun(0),b=priceRun(45),href=comparisonLink(b,a);
  const p=new URL(href).searchParams;
  const restored=withBudget(readBaseline(unit,href),D,unit,p,'en',fields,'base.');
  assert.deepEqual(restored.rows,a.rows);
  const cost=x=>x.rows.find(r=>r[1].endsWith('Levelized cost'))[2];
  assert.ok(cost(b)>cost(a));assert.equal(p.get('base.ptx.price'),'0');assert.equal(p.get('ptx.price'),'45');
  assert.equal(csvRuns(b,restored).split('Plant · Levelized cost').length,3);
  p.append('ptx.price','999');
  assert.equal(withBudget(run,D,unit,p,'en',fields),run);
});
test('the plant address follows the saved baseline after replacement and clearing',async()=>{
  const {capture,comparisonLink,benchAddress,readBaseline}=await import('../assets/js/lab-view.js');
  const {withBudget}=await import('../assets/js/plant-budget.js');
  const fields={hours:'Hours',year:'Year',price:'Price',target:'Target',carbon:'Factor'};
  for(const lang of ['','da/','ar/']){
    const unit=(await import('../'+lang+'assets/js/bench.js')).UNITS.find(u=>u.id==='plant');
    const run=(v,price)=>{
      const current=capture(unit,{...defaults(unit),v},'https://mrezajbh.dk/'+lang);
      const p=new URLSearchParams('ptx.year=2030&ptx.hours=3600&ptx.price='+price);
      return withBudget(current,D,unit,p,lang.slice(0,2)||'en',fields);
    };
    const old=run(7,0),saved=run(9,45),current=run(11,45);
    const opened=comparisonLink(saved,old);
    const replaced=benchAddress(current,saved,opened);
    assert.equal(replaced,comparisonLink(current,saved));
    const restored=withBudget(readBaseline(unit,replaced),D,unit,new URL(replaced).searchParams,lang.slice(0,2)||'en',fields,'base.');
    assert.deepEqual(restored.rows,saved.rows);
    assert.equal(benchAddress(current,null,replaced),current.href);
    assert.equal(benchAddress(current,saved,current.href.split('#')[0]),replaced.split('#')[0]);
    assert.equal(benchAddress(current,saved,'https://mrezajbh.dk/#operations'),null);
  }
});
