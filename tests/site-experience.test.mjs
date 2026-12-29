import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {catalogueTotals, editionRoot, scopedResults} from '../assets/js/search-scope.js';
import {prepare, find, words} from '../assets/js/search.js';
import {sections} from '../assets/js/reading.js';
import {collaborationText} from '../assets/js/portfolio.js';

const root = new URL('../',import.meta.url);
const read = file=>readFileSync(new URL(file,root),'utf8');
for (const lang of ['en','da','ar']) {
  const folder=lang==='en'?'':lang+'/';
  test(lang+' search keeps links inside its own edition and respects explicit English fallbacks',()=>{
    const moduleURL = new URL(folder+'assets/js/search.js',root);
    const base=editionRoot(moduleURL);
    assert.equal(base.href,new URL(folder,root).href);
    const source=readFileSync(moduleURL,'utf8');
    assert.match(source,/editionRoot\(import.meta.url\)/);
    assert.match(source,/catalogueTotals\(index\)/);
    const entries=JSON.parse(read(folder+'assets/data/search.json')).entries;
    for (const {u} of entries) {
      const target=new URL(u,base);
      assert.ok(existsSync(target),target.href);
      assert.ok(target.href.startsWith(base.href) || target.href === new URL('game.html',root).href);
    }
    const totals=catalogueTotals(entries.map(e=>({kind:e.k,url:e.u})));
    assert.equal(totals.tools,entries.filter(e=>e.k==='Tool').length);
    assert.equal(totals.topics,entries.filter(e=>e.k==='Papers').length);
    assert.ok(totals.tools>0 && totals.topics>0);
  });

  test(lang+' provides an independent collaboration draft for each topic',()=>{
    const w=collaborationText(lang), drafts=w.topics.map(([,topic,detail])=>{
      const body=w.draft(topic,detail);
      assert.ok(body.includes(topic) && body.includes(detail));
      return body;
    });
    assert.equal(new Set(drafts).size,3);
    if(lang!=='en')assert.notEqual(w.copy,collaborationText('en').copy);
  });

  test(lang+' paper and dataset shortcuts point to real page anchors',()=>{
    for (const page of ['literature','publications']){
      const html=read(folder+page+'.html');
      const list=sections(page,{querySelector:selector=>html.includes('id="'+selector.slice(1)+'"')?selector:null},lang);
      assert.deepEqual(list.map(i=>i.target),page==='literature'?['#charts','#papers','#data']:['#pubs','#pre','#models','#code']);
      assert.ok(list.every(i=>i.name));
    }
  });
}

test('category browsing is uncapped and applies before ranking a typed query',()=>{
  const data=JSON.parse(read('assets/data/search.json'));
  const index=prepare(data);
  const browse=kind=>scopedResults(index,kind,'',0,find).results;
  assert.equal(browse('').length,0);
  const projects=browse('Project');
  assert.ok(projects.length>40);
  assert.equal(projects.length,index.filter(e=>e.kind==='Project').length);
  assert.ok(projects.every(r=>r.entry.url===r.url));
  const q='CO₂';
  const scoped=scopedResults(index,'Tool',q,words(q).length,find);
  assert.ok(scoped.results.length);
  assert.deepEqual(scoped,find(index.filter(e=>e.kind==='Tool'),q));
});

test('reading navigation retains existing anchors and skips hidden headings',()=>{
  const headings=['Model','Key figures','CO2 tests','Data'].map((textContent,i)=>({
    textContent,id:i===0?'model':'',closest:()=>i===1
  }));
  const list=sections('project',{querySelectorAll:()=>headings},'en');
  assert.deepEqual(list.map(item=>item.name),['Model','CO₂ tests','Data']);
  assert.deepEqual(list.map(item=>item.target.id||item.anchor),['model','section-2','section-3']);
});
