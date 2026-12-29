import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { look, memory } from '../tools/i18n/pages.mjs';

const base = new URL('../game-results/', import.meta.url);
const read = path => readFileSync(new URL(path,base),'utf8');
function csv(path) {
  // Published rows cannot contain embedded newlines. This handles quoted commas and escaped quotes.
  const lines=read(path).replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);
  const fields=line=>Array.from((line+',').matchAll(/(?:"((?:[^"]|"")*)"|([^,]*)),/g), m=>m[1]===undefined?m[2]:m[1].replace(/""/g,'"'));
  const keys=fields(lines.shift());
  return lines.map(line=>{const values=fields(line);assert.equal(values.length,keys.length,path);return Object.fromEntries(keys.map((k,i)=>[k,values[i]]))});
}
test('publication retains every labelled scenario and period and reconciles the national ledger',()=>{
  const runs=csv('runs.csv'), rows=csv('expanded70.csv'), units=csv('units70.csv');
  assert.equal(runs.length,70);assert.equal(rows.length,1470);assert.equal(units.length,184);
  assert.deepEqual(Object.keys(rows[0]),units.map(r=>r.field));
  const groups=new Map();
  const ledger=['fuel','imports','cement','other','land','credits'];
  for(const row of rows){
    const key=row.id+'|'+row.plan;
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(row);
    const total=ledger.reduce((v,k)=>v+Number(row['national_'+k+'_mt']),0);
    assert.ok(Math.abs(total-Number(row.net_mt))<1e-8,key);
  }
  assert.equal(groups.size,70);
  for(const g of groups.values()){
    const whole=g.filter(r=>r.period==='full');assert.equal(whole.length,1);
    const decades=g.filter(r=>r.period==='decade');
    assert.deepEqual(decades.map(r=>Number(r.start)),Array.from({length:20},(_,i)=>1850+10*i));
    assert.ok(Math.abs(Number(whole[0].net_mt)-decades.reduce((v,r)=>v+Number(r.net_mt),0))<1e-8);
  }
});
test('all 72 published game render derivatives match their checksums and paper links resolve',()=>{
  const manifest=JSON.parse(read('render-manifest.json')), html=read('index.html');
  assert.equal(manifest.length,72);assert.equal(new Set(manifest.map(r=>r.file)).size,72);
  for(const r of manifest){
    assert.equal(createHash('sha256').update(readFileSync(new URL(r.file,base))).digest('hex'),r.sha256);
    assert.ok(html.includes('src="'+r.file+'"'),r.file);
  }
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const target=match[1];
    if(/^(?:https?:|#)/.test(target))continue;
    // Root game and Posts pages are owned by the page builder.
    assert.ok(existsSync(new URL(target,base)),target);
  }
  assert.ok(readFileSync(new URL('paper.pdf',base)).subarray(0,5).toString()==='%PDF-');
});

test('the project post connects Posts to the working paper, files and game',()=>{
  // The publisher builds the three post pages only after the source merges.
  const slug='mill-to-molecule-results';
  const posts=JSON.parse(read('../posts/posts.json')).posts.filter(p=>p.slug===slug);
  assert.equal(posts.length,1);
  const [post]=posts;
  assert.equal(post.type,'project');
  assert.equal(post.date,'2026-12-28');
  // The publisher builds this alt text only when the close-up image is available.
  const translations=memory(), caption='Illustration, close-up: '+post.title;
  for(const lang of ['da','ar']){
    const alt=look(translations,lang,caption,'post-'+slug+'.html');
    assert.ok(alt && alt!==caption && alt.includes(look(translations,lang,post.title)),lang+' close-up');
  }
  const paper='https://mrezajbh.dk/game-results/';
  const links=new Set([...post.sources,...post.related].map(([,href])=>href));
  for(const href of [paper,paper+'paper.pdf',paper+'#data','game.html']){
    assert.ok(links.has(href),href);
  }
  const html=read('index.html');
  assert.match(html,/<link\b[^>]*href="\.\.\/assets\/css\/site\.css"/);
  assert.match(html,/<a\b[^>]*href="\.\.\/posts\.html"/);
  assert.match(html,/<section\b[^>]*id="data"/);
});
