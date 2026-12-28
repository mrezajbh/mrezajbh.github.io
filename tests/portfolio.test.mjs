import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SITE} from '../assets/js/data.js';
import * as matcher from '../assets/js/search.js';
import {records, citation, bib, ris, listHash, readList, matchingPapers, researchIndex, answer} from '../assets/js/research-records.js';
import {capture, csvRuns, comparisonLink, readBaseline, displayValue} from '../assets/js/lab-view.js';
import {csv} from '../assets/js/file-utils.js';
import {groupNavigation} from '../assets/js/navigation.js';
import {enhance} from '../assets/js/portfolio.js';

const papers=records(SITE);
const text=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('each publication has one stable link, a citation and a distinct BibTeX key',()=>{
  assert.equal(papers.length,SITE.pubs.length+SITE.pre.length);
  assert.ok(papers.length>=16);
  assert.equal(new Set(papers.map(p=>p.slug)).size,papers.length);
  assert.equal(new Set(papers.map(p=>bib(p).split(',')[0])).size,papers.length);
  for(const p of papers){
    assert.match(p.slug,/^paper-[a-zA-Z0-9-]+$/);
    assert.ok(citation(p).includes(p.title) && citation(p).endsWith(p.url));
    assert.ok(bib(p).includes('doi = {'+p.doi+'}'));
    assert.match(bib(p),p.type==='Article'?/^@article/:/^@misc/);
    if(p.project)assert.ok(p.project.outputs.some(([,url])=>url===p.url));
  }
});

test('both correction tables come from their own project records, keeping the original DOI',()=>{
  for(const [suffix,project] of [['5184752','e-methanol-denmark-optimization'],['5166467','renewable-ammonia-denmark-tea']]){
    const p=papers.find(p=>p.doi==='10.2139/ssrn.'+suffix);
    assert.equal(p.project.id,project);
    assert.ok(p.correction.rows.length>1);
    assert.ok(p.correction.rows.every(r=>r.length===3));
    assert.ok(p.project.sections.some(s=>s.t===p.correction));
  }
});

test('research results link to the matching sources and decline unrelated queries',async()=>{
  for(const [folder,example] of [['','Neutron imaging'],['da/','Neutronbilleder'],['ar/','التصوير النيوتروني']]){
    const {SITE:site}=await import('../'+folder+'assets/js/data.js');
    const index=researchIndex(site,records(site),matcher);
    const [hit]=answer(index,example,matcher);
    assert.equal(hit.url,'project-neutron-imaging-psi.html');
    assert.ok(hit.excerpt.length>20);
    assert.deepEqual(answer(index,'zxqwertyxyz',matcher),[]);
    assert.deepEqual(answer(index,'',matcher),[]);
  }
  const index=researchIndex(SITE,papers,matcher);
  assert.equal(answer(index,'Ammonia corrections',matcher)[0].url,'project-renewable-ammonia-denmark-tea.html');
  assert.equal(answer(index,'CO₂ to methanol',matcher)[0].url,'project-plasma-co2-methanol.html');
});

test('a shared run keeps visible raw parameters and exports the model results for all three languages',async()=>{
  for(const lang of ['','da/','ar/']){
    const {UNITS}=await import('../'+lang+'assets/js/bench.js');
    assert.ok(UNITS.length>=7);
    for(const unit of UNITS){
      const inputs=unit.groups.flatMap(g=>g.inputs);
      const values=Object.fromEntries(inputs.map(i=>[i.id,i.def]));
      const run=capture(unit,values,'https://mrezajbh.dk/'+lang+'?ignore=1');
      const url=new URL(run.href);
      assert.equal(url.pathname,'/'+lang+'index.html');
      assert.equal(url.hash,'#bench');
      assert.equal(url.searchParams.get('unit'),unit.id);
      assert.ok(!url.searchParams.has('ignore'));
      for(const i of inputs)assert.equal(url.searchParams.get(i.id),i.when&&!i.when(values)?null:String(values[i.id]));
      const tiles=unit.run(values).tiles, results=run.rows.filter(([k])=>k==='Result');
      assert.equal(results.length,tiles.length);
      for(const [i,tile] of tiles.entries()){
        assert.equal(results[i][1],tile.l);
        assert.equal(String(results[i][2]).replaceAll(',',''),String(tile.v).replaceAll(',',''));
      }
      const parameter=inputs.find(i=>!i.opts&&!i.when&&i.def!==i.min);
      if(parameter){
        const current=capture(unit,{...values,[parameter.id]:parameter.min},run.href);
        const file=csvRuns(current,run);
        assert.notEqual(current.href,run.href);
        assert.ok(file.includes(run.href)&&file.includes(current.href));
        assert.match(file,/"Baseline","Source"/);
        assert.match(file,/"Current","Result"/);
      }
    }
  }
});

test('spreadsheet exports escape quotes and formulas, preserving numbers and Unicode',()=>{
  assert.equal(csv([['CO₂','a,"b"',' =1+1',-3]]),`\uFEFF"CO₂","a,""b""","' =1+1","-3"\r\n`);
});

test('all homepages include the navigation, lab and research entry points',()=>{
  assert.equal(typeof groupNavigation,'function');
  assert.equal(typeof enhance,'function');
  for(const lang of ['','da/','ar/']){
    const page=text(lang+'index.html'),js=text(lang+'assets/js/site.js');
    for(const id of ['selected','ask','ask-ui','bench','bench-app'])assert.ok(page.includes('id="'+id+'"'));
    for(const module of ['navigation.js','portfolio.js'])assert.ok(js.includes(module));
    assert.ok(page.includes('portfolio.css')&&page.includes('lab-view.js'));
    assert.match(js,/groupNavigation\(nv,NAV,cur,lang,menu\)/);
  }
});

test('both runs survive a shared link, including conditional parameters and numeric radio values',async()=>{
  for(const lang of ['','da/','ar/']){
    const {UNITS}=await import('../'+lang+'assets/js/bench.js');
    for(const u of UNITS){
      const fields=u.groups.flatMap(g=>g.inputs);
      const defaults=Object.fromEntries(fields.map(f=>[f.id,f.def]));
      const home='https://mrezajbh.dk/'+lang;
      const initial=capture(u,defaults,home);
      assert.equal(readBaseline(u,initial.href),null);
      for(const field of fields){
        const alternatives=field.opts?field.opts.map(([value])=>value):[field.min,field.max];
        for(const value of alternatives){
          const changed=capture(u,{...defaults,[field.id]:value},home);
          const href=comparisonLink(initial,changed);
          const restored=readBaseline(u,href);
          assert.deepEqual(restored,changed,u.id+' / '+field.id);
          const url=new URL(href);
          for(const key of [...url.searchParams.keys()])if(key.startsWith('base.'))url.searchParams.delete(key);
          assert.equal(url.href,initial.href);
          assert.ok(csvRuns(initial,changed).includes(href));
        }
      }
    }
  }
});

test('reject incomplete, duplicate, off-step or out-of-range baseline inputs',async()=>{
  const {UNITS}=await import('../assets/js/bench.js');
  const run=u=>capture(u,Object.fromEntries(u.groups.flatMap(g=>g.inputs).map(f=>[f.id,f.def])),'https://mrezajbh.dk/');
  const dbd=UNITS.find(u=>u.id==='dbd'),ga=UNITS.find(u=>u.id==='ga');
  const a=run(dbd),b=run(ga),href=comparisonLink(a,a);
  assert.throws(()=>comparisonLink(a,b));
  assert.equal(readBaseline(ga,href),null);
  for(const value of ['','NaN','Infinity','-1','1.05','99',null]){
    const link=new URL(href);
    if(value===null)link.searchParams.delete('base.d');
    else link.searchParams.set('base.d',value);
    assert.equal(readBaseline(dbd,link.href),null);
  }
  const link=new URL(href);
  link.searchParams.append('base.d','2');
  assert.equal(readBaseline(dbd,link.href),null);
  const choice=new URL(comparisonLink(b,b));
  choice.searchParams.set('base.geo','unknown');
  assert.equal(readBaseline(ga,choice.href),null);
});

test('reference exports keep every author, source and DOI consistent across translations',async()=>{
  const all=papers.map(ris).join('');
  assert.equal((all.match(/^TY  - /gm)||[]).length,papers.length);
  assert.equal((all.match(/^ER  -/gm)||[]).length,papers.length);
  for(const p of papers){
    const item=ris(p);
    assert.ok(item.includes('DO  - '+p.doi+'\r\n'));
    assert.equal((item.match(/^AU  - /gm)||[]).length,p.authors.split(', ').length);
    assert.match(item,p.type==='Article'?/^TY  - JOUR/:/^TY  - UNPB/);
    if(p.volume.includes('–'))assert.match(item,/\r\nEP  - \d+/);
    if(p.correction)assert.ok(item.includes('M3  - Preprint'));
  }
  assert.match(all,/AU  - Jahanbakhsh, M.R.\r\n/);
  for(const lang of ['da','ar']){
    const local=records((await import('../'+lang+'/assets/js/data.js')).SITE);
    for(const p of local){
      const original=papers.find(r=>r.doi===p.doi);
      assert.equal(ris(p),ris(original));
      assert.equal(bib(p),bib(original));
      assert.equal(citation(p),citation(original));
      assert.equal(p.correction?.rows.length,original.correction?.rows.length);
    }
  }
});

test('filters round trip as fragments and accept DOI links, translated text and combined selections',async()=>{
  for(const lang of ['','da/','ar/']){
    const site=(await import('../'+lang+'assets/js/data.js')).SITE,local=records(site);
    const select=state=>matchingPapers(local,readList(listHash(state),local),matcher.plain);
    const chosen=select({type:'corrected'});
    assert.deepEqual(chosen.map(p=>p.doi),papers.filter(p=>p.correction).map(p=>p.doi));
    for(const p of chosen){
      assert.deepEqual(select({q:p.url,topic:p.theme,type:'corrected'}),[p]);
      assert.deepEqual(select({q:'doi: '+p.doi}),[p]);
      assert.deepEqual(select({q:p.url,type:'Article'}),[]);
      assert.ok(select({q:p.project.title}).includes(p));
    }
  }
  const params={q:'CO₂ + H₂ & ميثانول',type:'Article',topic:'plasma'};
  assert.deepEqual(readList(listHash(params),papers),params);
  assert.deepEqual(readList('#papers?type=bad&topic=bad',papers),{q:'',type:'',topic:''});
  assert.equal(listHash({q:' '}),'');
});

test('Danish comparison cells keep significant zeros while links and exports use decimal points',()=>{
  const row=['Result','Elektrisk felt','50.0','kV/cm'];
  assert.equal(displayValue(row,'da'),'50,0 kV/cm');
  assert.equal(displayValue(row,'en'),'50.0 kV/cm');
  assert.equal(displayValue(row,'ar'),'50.0 kV/cm');
  assert.equal(displayValue(undefined,'da'),'—');
  assert.equal(row[2],'50.0');
});
