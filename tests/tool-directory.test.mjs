import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {filterTools,siblingTools,toolHash,toolRecord,toolState} from '../assets/js/tool-directory.js';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const plain=s=>s.replace(/<[^>]+>/g,'').trim();
const languages=['en','da','ar'];
const prefix=lang=>lang==='en'?'':lang+'/';
function entries(lang){
  const html=read(prefix(lang)+'tools.html');
  const records=[];
  for(const [,topic,heading,block] of html.matchAll(/<section class="tsec" id="([^"]+)"><h2>(.*?)<\/h2>([\s\S]*?)<\/section>/g)){
    for(const [card] of block.matchAll(/<li class="tcard[\s\S]*?<\/li>/g)){
      const kind=plain(card.match(/<p class="k">(.*?)<\/p>/)[1]);
      const href=card.match(/<h3><a href="([^"]+)"/)[1];
      const copy=[...card.matchAll(/<(?:p|h3)\b[^>]*>(.*?)<\/(?:p|h3)>/g)].map(m=>plain(m[1]));
      records.push({...toolRecord(lang,topic,kind,[plain(heading),topic,...copy].join(' ')),href});
    }
  }
  return records;
}

test('all tool cards have a field, a stable type and a live local destination in each language',()=>{
  const en=entries('en');
  assert.ok(en.length>=24);
  assert.ok(new Set(en.map(r=>r.topic)).size>=7);
  const keys=items=>items.map(({topic,kind,href})=>[topic,kind,href]);
  for(const lang of languages){
    const data=entries(lang);
    assert.deepEqual(keys(data),keys(en));
    assert.deepEqual(filterTools(data,{}),data);
    for(const {href,kind} of data){
      assert.ok(['calculator','model','chart','results'].includes(kind));
      const [file,id]=href.split('#');
      const page=read(prefix(lang)+file);
      if(id)assert.ok(page.includes('id="'+id+'"'),href);
      if(!file.startsWith('tool-'))continue;
      assert.ok(page.includes('data-page="tool" data-id="'+file.slice(5,-5)+'"'));
      assert.ok(page.includes('class="tl-up" href="tools.html"'));
      for(const section of ['checks','limits','sources'])assert.ok(page.includes('id="'+section+'"><h2>'));
      assert.ok(siblingTools(data,href).length,href);
    }
  }
});

test('field, type and full-text filters combine across languages, formulas and checks',()=>{
  const en=entries('en');
  for(const lang of languages){
    const data=entries(lang);
    const find=state=>filterTools(data,state).map(item=>item.href);
    assert.deepEqual(find({topic:'plasma',kind:'chart'}),['literature.html#x-plasma']);
    assert.deepEqual(find({q:'NAFEMS',kind:'model'}),['tool-gpu-chip-heat.html']);
    assert.deepEqual(find({q:'CO₂'}),find({q:'co2'}));
    assert.ok(find({q:'co2'}).includes('tool-co2-ionic-liquid.html'));
    assert.deepEqual(find({q:'CO₂',topic:'water',kind:'chart'}),[]);
  }
  for(const [lang,q] of [['en','electrolyser'],['da','elektrolysør'],['ar','محلل كهربائي']])
    assert.ok(filterTools(entries(lang),{q}).some(t=>t.href==='tool-pem-electrolyzer.html'));
  assert.deepEqual(filterTools(en,{q:'Cantera compressor'}),[]);
});

test('tool filters survive link sharing, and section anchors and invalid filters show the full directory',()=>{
  const state={q:'CO₂ + H₂ & ميثانول',topic:'energy',kind:'calculator',list:true};
  const empty={q:'',topic:'',kind:'',list:false};
  for(const lang of languages){
    const data=entries(lang);
    assert.deepEqual(toolState(toolHash(state),data),state);
    for(const hash of ['#plasma','#find?field=bad&type=bad&view=bad',''])
      assert.deepEqual(toolState(hash,data),empty);
  }
  assert.equal(toolHash(empty),'');
});

test('related links stay in the current group, omit the active tool and reject external destinations',()=>{
  const current='tool-pem-electrolyzer.html',records=entries('en');
  records.push({topic:'h2',href:'https://example.org/'},{topic:'h2',href:'../tool-test.html'});
  const peers=siblingTools(records,current).map(r=>r.href);
  assert.ok(peers.includes('tool-pem-fuel-cell.html'));
  assert.ok(peers.includes('project-pem-fuel-cell-model.html#water-diffusion'));
  assert.ok(peers.every(href=>href!==current&&!href.startsWith('http')&&!href.includes('..')));
  assert.deepEqual(siblingTools(records,'missing.html'),[]);
});
