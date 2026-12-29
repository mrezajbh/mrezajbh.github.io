import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {citationSelection} from '../assets/js/citation-selection.js';
import {records,bib,ris,matchingPapers} from '../assets/js/research-records.js';
import {plain} from '../assets/js/search.js';

// Use the site's rendered DOI order and exercise the attached button handlers
// without a browser dependency or writing files to the downloads folder.
function fixture(t,lang,urls){
  let refresh,focused;
  const controls=[],downloads=[],original=[];
  function node(){
    const el={
      children:[],setAttribute(name,value){this[name]=value},focus(){focused=this},
      append(...items){this.children.push(...items)},prepend(child){this.first=child},
      before(){},after(){},remove(){}
    };
    controls.push(el);
    return el;
  }
  const control=cls=>controls.find(c=>c.className===cls);
  const header=node(),bar=node(),search=node(),buttons={bib:node(),ris:node()};
  header.querySelector=q=>q==='input[type=search]'?search:null;
  bar.closest=()=>header;
  bar.querySelector=q=>({
    '.cs-all':control('mj-link cs-all'),'[data-format=bib]':buttons.bib,'[data-format=ris]':buttons.ris
  })[q];
  for(const key in buttons)buttons[key].onclick=()=>original.push(key);
  const rows=urls.map(href=>{
    const year=node(),row={hidden:false,querySelector:()=>year};
    return {href,closest:()=>row,row,box:()=>year.children[0].first};
  });
  globalThis.document={
    documentElement:{lang},head:node(),createElement:node,querySelector:()=>bar,querySelectorAll:()=>rows
  };
  globalThis.MutationObserver=class{constructor(fn){refresh=fn}observe(){}};
  t.after(()=>{delete globalThis.document;delete globalThis.MutationObserver});
  const download=(...args)=>downloads.push(args);
  function filter(matches){
    const visible=new Set(matches.map(p=>p.url));
    for(const entry of rows)entry.row.hidden=!visible.has(entry.href);
    // The existing filters set these buttons before the observer runs.
    buttons.bib.disabled=buttons.ris.disabled=!matches.length;
    refresh();
  }
  return {control,download,downloads,buttons,original,rows,filter,search,focused:()=>focused};
}

for(const lang of ['en','da','ar'])test('publication choices survive filtering and export once in '+lang,async t=>{
  const folder=lang==='en'?'':lang+'/';
  const {SITE}=await import('../'+folder+'assets/js/data.js');
  const papers=records(SITE);
  const page=readFileSync(new URL('../'+folder+'publications.html',import.meta.url),'utf8');
  const urls=[...page.matchAll(/<div class="row rv"><span class="yr">.*?<span class="vn">.*?href="(https:\/\/doi.org\/[^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(urls,papers.map(p=>p.url));
  const {rows,control,filter,buttons,download,downloads,original,search,focused}=fixture(t,lang,urls);
  citationSelection(papers,download);
  citationSelection(papers,download);
  const all=control('mj-link cs-all'),clear=control('mj-link cs-clear'),tray=control('cs-tray');
  assert.equal(tray.hidden,true);
  const box=rows[0].box();
  assert.ok(box['aria-label'].includes(papers[0].title));
  assert.ok(box['aria-label'].startsWith({en:'Select',da:'Vælg',ar:'تحديد'}[lang]));
  box.checked=true;box.onchange();
  assert.equal(tray.hidden,false);
  control('cs-jump').onclick();
  assert.equal(focused(),buttons.bib);
  const corrected=matchingPapers(papers,{type:'corrected'},plain);
  filter(corrected);
  all.onclick();
  const expected=[papers[0],...corrected];
  assert.deepEqual(rows.filter(r=>r.box().checked).map(r=>r.href),expected.map(p=>p.url));
  assert.match(control('cs-count').textContent,/3.*1/);
  all.onclick();
  assert.deepEqual(rows.filter(r=>r.box().checked).map(r=>r.href),[papers[0].url]);
  all.onclick();
  filter([]);
  assert.ok(all.disabled&&!buttons.bib.disabled&&!buttons.ris.disabled);
  buttons.bib.onclick();buttons.ris.onclick();
  assert.deepEqual(original,[]);
  assert.deepEqual(downloads,[
    [expected.map(bib).join('\n'),'selected-publications.bib','application/x-bibtex'],
    [expected.map(ris).join(''),'selected-publications.ris','application/x-research-info-systems']
  ]);
  clear.onclick({detail:0});
  assert.equal(focused(),search);
  assert.ok(tray.hidden&&buttons.bib.disabled&&buttons.ris.disabled);
  assert.ok(rows.every(r=>!r.box().checked));
  filter(papers);
  buttons.bib.onclick();buttons.ris.onclick();
  assert.deepEqual(original,['bib','ris']);
  assert.equal(downloads.length,2);
});
