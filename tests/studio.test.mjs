import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DESIGNS} from '../assets/js/designs.js';
import {watchPlant} from '../assets/js/studio.js';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');

test('the studio presents each CAD assembly once and defers the other seven images',()=>{
  const models=DESIGNS.map(d=>d.id).sort();
  for(const lang of ['','ar/','da/']){
    const html=read(lang+'index.html');
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    const art=html.match(/<div class="studio-art"[^>]*>([\s\S]*?)<\/div>/)[1];
    const plates=[...art.matchAll(/<a class="assembly" href="design-([a-z0-9-]+)\.html#viewer"><img ([^>]+)>/g)];
    assert.deepEqual(plates.map(m=>m[1]).sort(),models);
    assert.equal(art.split('<template')[0].match(/<img /g).length,1);
    assert.equal(art.match(/fetchpriority="high"/g).length,1);
    for(const [,id,attrs] of plates){
      assert.ok(read(lang+'design-'+id+'.html').includes('id="viewer"'));
      assert.ok(attrs.includes(id+'-960.webp 960w'));
      assert.ok(attrs.includes(id+'-1920.webp 1920w'));
      assert.match(attrs,/alt="[^"]+"/);
    }
    assert.ok(html.includes('assets/js/studio.js'));
    assert.ok(html.includes('id="hero"')&&html.includes('id="bench"'));
    assert.ok(html.indexOf('id="hero"')>html.indexOf('id="studio"'));
  }
});

test('studio icons and drawer controls reference real destinations',()=>{
  const sprite=read('assets/img/studio/lucide.svg');
  for(const [,name] of read('index.html').matchAll(/<use href="assets\/img\/studio\/lucide.svg#([^"]+)"/g)){
    assert.ok(sprite.includes('id="'+name+'"'),name);
  }
  assert.ok(read('assets/js/navigation.js').includes('index.html#hero'));
});

function plant(small){
  const events=new EventTarget(), launch=new EventTarget(), dock=new EventTarget();
  let fire, imports=0, scrolls=0;
  Object.assign(events,{
    navigator:{}, innerHeight:720, matchMedia:()=>({matches:small}),
    requestAnimationFrame:fn=>fn(),
    IntersectionObserver:class{
      constructor(cb){fire=cb}
      observe(){}
      disconnect(){}
    }
  });
  const selected=[];
  const host={
    querySelector:key=>key==='#dock'?dock:launch,
    getBoundingClientRect:()=>({top:-400}),
    scrollIntoView:()=>scrolls++
  };
  launch.hidden=true;
  const load=async()=>{
    imports++;
    return {mountPlant(el){
      assert.equal(el,host);
      events.addEventListener('lab:select',e=>selected.push(e.detail));
    }};
  };
  watchPlant(host,load,events);
  return {launch,selected,imports:()=>imports,scrolls:()=>scrolls,
    choose:key=>events.dispatchEvent(new CustomEvent('lab:select',{detail:key})),
    approach:()=>fire([{isIntersecting:true}])};
}
test('a lab event on a phone loads the viewer and selects the latest requested stop',async()=>{
  const app=plant(true);
  assert.equal(app.launch.hidden,false);
  assert.equal(app.imports(),0);
  app.choose('dbd');
  app.choose('pem');
  await Promise.resolve();
  assert.equal(app.imports(),1);
  assert.equal(app.launch.hidden,true);
  assert.deepEqual(app.selected,['pem']);
  assert.ok(app.scrolls()>0);
  app.choose('power');
  assert.deepEqual(app.selected,['pem','power']);
});
test('desktop starts the plant once when it comes near the screen',async()=>{
  const app=plant(false);
  assert.equal(app.imports(),0);
  app.approach();
  app.approach();
  await Promise.resolve();
  assert.equal(app.imports(),1);
  assert.equal(app.scrolls(),0);
});
