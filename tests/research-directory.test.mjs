import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as search from '../assets/js/search.js';
import {directoryAddress,directoryResults,projectRecord} from '../assets/js/research-directory.js';

for(const [prefix,q] of [['','Neutron imaging'],['da/','Neutronbilleder'],['ar/','التَّصْوِير النيوتروني']]){
  const {SITE:site}=await import('../'+prefix+'assets/js/data.js');
  const matcher=await import('../'+prefix+'assets/js/search.js');
  const records=site.projects.map(p=>projectRecord(p,site,matcher));
  const ids=state=>{
    const {shown}=directoryResults(records,state,matcher);
    return site.projects.filter((_,i)=>shown[i]).map(p=>p.id);
  };
  test((prefix||'en/')+'projects use the local text, existing links and chemical notation',()=>{
    const html=readFileSync(new URL('../'+prefix+'projects.html',import.meta.url),'utf8');
    const links=[...html.matchAll(/class="pc rv" href="project-([\w-]+)\.html"/g)].map(m=>m[1]);
    assert.deepEqual(ids({}),links);
    assert.ok(ids({q,category:'plasma'}).includes('neutron-imaging-psi'));
    assert.deepEqual(ids({q:'CO₂'}),ids({q:'co2'}));
    assert.ok(ids({q:'CO₂ ٢٠٢٦ 73,33',code:true}).includes('plasma-co2-methanol'));
    assert.deepEqual(ids({q:'co2 noSuchResearchTerm'}),[]);
  });
  test((prefix||'en/')+'code filter includes repository and downloadable sources, independent of translated labels',()=>{
    const withCode=site.projects.filter(p=>p.outputs.some(([,url])=>new URL(url).hostname==='github.com'||url.endsWith('.py')));
    assert.deepEqual(ids({code:true}),withCode.map(p=>p.id));
    assert.ok(ids({code:true}).includes('gpu-heat-transfer-fem'));
    assert.ok(ids({code:true}).includes('plasma-co2-methanol'));
    const state={code:true,q:'CO2'};
    const {counts}=directoryResults(records,{...state,category:'plasma'},matcher);
    assert.equal(counts.get('all'),ids(state).length);
    for(const category of Object.keys(site.SHORT)){
      assert.equal(counts.get(category)||0,ids({...state,category}).length);
    }
  });
}

test('posts preserve the original order and show counts for all matching types',()=>{
  const posts=[
    {category:'code',text:'analysis of plasma'},
    {category:'project',text:'reactor'},
    {category:'article',text:'plasma'},
    {category:'article',text:'plasma design'}
  ];
  const {shown,counts}=directoryResults(posts,{category:'article',q:'Plasma'},search);
  assert.deepEqual(shown,[false,false,true,true]);
  assert.deepEqual(counts,new Map([['all',3],['code',1],['article',2]]));
});

test('directory links keep language, hash and unrelated state, with native theme and type keys',()=>{
  for(const [page,key] of [['posts','type'],['projects','theme']]){
    const base=new URL('https://example.org/ar/'+page+'.html?keep=1#main');
    const q='اختبار + CO₂ & 2026';
    const url=new URL(directoryAddress(base,page,{category:'example',q,code:true,list:true}),base);
    assert.equal(url.searchParams.get(key),'example');
    assert.equal(url.searchParams.get('q'),q);
    assert.equal(url.searchParams.get('view'),'list');
    assert.equal(url.searchParams.get('code'),page==='projects'?'1':null);
    const cleared=directoryAddress(url,page,{category:'all',q:'  ',code:false,list:false});
    assert.equal(cleared,base.pathname+base.search+base.hash);
  }
});
