import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {memory} from '../tools/i18n/pages.mjs';
import {localize} from '../tools/plant/build.mjs';

const source=readFileSync(new URL('../src/plant.js',import.meta.url),'utf8');
const translations=memory();
const stops=source.match(/const UNITS\s*=\s*(\[[\s\S]*?\]);/)[1];
const keys=[...stops.matchAll(/\bk:"([^"]+)"/g)].map(m=>m[1]);
const links=[...stops.matchAll(/"((?:https:\/\/|[\w-]+\.html)[^"]*)"/g)].map(m=>m[1]);

for(const [lang,name,previous,of] of [
  ['da','DBD-plasmareaktor','Forrige stop',' af '],
  ['ar','مفاعل بلازما DBD','المحطة السابقة',' من ']
])test('plant build preserves station keys, links and shared assets in '+lang,()=>{
  const result=localize(source,lang,translations);
  const units=JSON.parse(result.match(/const UNITS=(\[[\s\S]*?\]);/)[1]);
  assert.equal(units.length,12);
  assert.deepEqual(units.map(u=>u.k),keys);
  assert.deepEqual(units.flatMap(u=>u.links.map(([,href])=>href)),links);
  assert.deepEqual(units.find(u=>u.k==='site').legend.map(([color])=>color),stops.match(/#[a-f0-9]{6}/g));
  assert.equal(units.find(u=>u.k==='dbd').n,name);
  assert.ok(result.includes(previous));
  assert.ok(result.includes('(i+1)+"'+of+'"+UNITS.length'));
  const base=result.match(/new URL\("\.\.\/"\+p,new URL\("([^"]+)",import\.meta\.url\)\)/)[1];
  const entry=new URL(base,'https://example.org/'+lang+'/assets/js/plant.js');
  for(const path of ['models/plant-2.bin','img/plant/ground-day.webp','img/plant/shore.webp'])
    assert.equal(new URL('../'+path,entry).pathname,'/assets/'+path);
});

test('a new plant label without a translation fails the build',()=>{
  const changed=source.replace('DBD plasma reactor','Untranslated station name');
  assert.throws(()=>localize(changed,'da',translations),/Missing da translation.*Untranslated station name/);
});
