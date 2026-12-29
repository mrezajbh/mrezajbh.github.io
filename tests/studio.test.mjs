import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DESIGNS} from '../assets/js/designs.js';
import {studio,watchPlant} from '../assets/js/studio.js';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');

test('the profile opens on the first CAD assembly and defers the rest of the gallery',()=>{
  const models=DESIGNS.map(d=>d.id).sort();
  for(const lang of ['','ar/','da/']){
    const html=read(lang+'index.html');
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    const art=html.match(/<div class="studio-art"[^>]*>([\s\S]*?)<\/div>/)[1];
    const plates=[...art.matchAll(/<a class="assembly" href="design-([a-z0-9-]+)\.html#viewer"><img ([^>]+)>/g)];
    assert.deepEqual(plates.map(m=>m[1]).sort(),models);
    const [opening,deferred]=art.split('<template id="plates">');
    assert.equal(plates[0][1],'mrgap-five-node');
    assert.equal(opening.match(/<img /g).length,1);
    assert.ok(opening.includes(plates[0][0])&&opening.includes('loading="lazy"'));
    assert.equal(deferred.match(/<img /g).length,models.length-1);
    assert.doesNotMatch(art,/href="#hero"|img\/plant\//);
    const caption=html.match(/<div class="studio-caption"[^>]*>([\s\S]*?)<\/div>/)[1];
    assert.ok(caption.includes('<b>01</b> / '+String(models.length).padStart(2,'0')));
    assert.ok(caption.includes('href="design-'+plates[0][1]+'.html#viewer"'));
    assert.ok(caption.includes('<span>'+plates[0][2].match(/alt="([^"]+)"/)[1]+'</span>'));
    assert.equal(html.match(/<img [^>]+fetchpriority="high"/g).length,1);
    assert.match(html,/<div class="ps-art"><img [^>]+plant\/campus-day-800\.webp[^>]+fetchpriority="high"/);
    for(const [,id,attrs] of plates){
      assert.ok(read(lang+'design-'+id+'.html').includes('id="viewer"'));
      assert.ok(attrs.includes(id+'-960.webp 960w'));
      assert.ok(attrs.includes(id+'-1920.webp 1920w'));
      assert.match(attrs,/alt="[^"]+"/);
    }
    assert.ok(html.includes('assets/js/studio.js'));
    assert.ok(html.match(/<nav [^>]+id="nav"[^>]*>([\s\S]*?)<\/nav>/)[1].includes('href="index.html#hero"'));
    assert.ok(html.includes('id="plant-story"')&&html.includes('id="hero"')&&html.includes('id="bench"'));
    assert.ok(html.indexOf('id="hero"')>html.indexOf('id="studio"'));
  }
});

test('studio icons and drawer controls reference real destinations',()=>{
  const sprite=read('assets/img/studio/lucide.svg');
  for(const [,name] of read('index.html').matchAll(/<use href="assets\/img\/studio\/lucide.svg#([^"]+)"/g)){
    assert.ok(sprite.includes('id="'+name+'"'),name);
  }
  // Generated navigation retains the static research viewer destination. The
  // enhanced link goes to the opening tour, before the profile section.
  assert.ok(read('assets/js/navigation.js').includes('index.html#plant-story'));
});

test('failed renders keep the visible slide, link and direction of the next gallery step',async()=>{
  const [previous,next]=[{},{}], caption={}, count={}, visits=[];
  let busy, image, failed=true;
  const slides=['A','B','C'].map(alt=>({
    querySelector:()=>({alt}),getAttribute:()=>alt+'.html'
  }));
  const active={cloneNode:()=>slides[0],querySelector:()=>image};
  const label={querySelector:()=>caption};
  const stage=Object.assign(new EventTarget(),{
    querySelector:()=>active,setAttribute:()=>busy=true,removeAttribute:()=>busy=false
  });
  const updates=[];
  stage.addEventListener('studio:slide',e=>updates.push([e.detail,active.href,image.alt,busy]));
  const arrows=Object.assign(new EventTarget(),{querySelectorAll:()=>[previous,next]});
  const nodes={'#assembly':stage,'#plates':{content:{querySelectorAll:()=>slides.slice(1)}},
    '.studio-arrows':arrows,'.studio-caption a':label,'.studio-count b':count};
  const replaceWith=img=>image=img;
  image={alt:'A',replaceWith};
  studio({
    documentElement:{dir:'ltr'},querySelector:q=>nodes[q],
    importNode:({alt})=>({alt,replaceWith,removeAttribute(){},async decode(){
      visits.push(alt);
      if(failed&&alt==='C')throw Error('offline');
    }})
  });
  await next.onclick();
  await next.onclick();
  assert.deepEqual(visits,['B','C','C']);
  assert.deepEqual(updates,[['B.html','B.html','B',false]]);
  assert.equal(busy,false);
  assert.deepEqual([image.alt,caption.textContent,count.textContent,label.href,active.href],
    ['B','B','02','B.html','B.html']);
  failed=false;
  await next.onclick();
  assert.deepEqual([image.alt,count.textContent],['C','03']);
  await next.onclick();
  assert.deepEqual(updates.at(-1),['A.html','A.html','A',false]);
});

function plant(small,saveData=false,effectiveType){
  const events=new EventTarget(), launch=new EventTarget(), dock=new EventTarget();
  const frames=[], doc={body:{matches:()=>false}};
  doc.activeElement=doc.body;
  const control=selector=>({
    isConnected:true,closest:()=>null,matches:q=>q===selector,focus(){doc.activeElement=this},
    getBoundingClientRect:()=>({bottom:410})
  });
  const bench=control('#bench .b-acts button:focus-visible'), intro=control();
  const info=Object.assign(new EventTarget(),{
    hidden:true,querySelector:()=>info.heading,querySelectorAll:()=>info.buttons,
    show(){
      this.hidden=false;
      this.heading=control();
      this.buttons=Array.from({length:3},()=>control('.nav-b'));
    }
  });
  let fire, imports=0, scrolls=0;
  Object.assign(events,{
    navigator:{connection:{saveData,effectiveType}}, innerHeight:720, matchMedia:()=>({matches:small}),
    requestAnimationFrame:fn=>frames.push(fn),
    IntersectionObserver:class{
      constructor(cb){fire=cb}
      observe(){}
      disconnect(){}
    }
  });
  const selected=[];
  const route=control(), stop=control('.mj-stop:focus-visible,#dock [data-k]:focus-visible');
  const host=Object.assign(new EventTarget(),{
    ownerDocument:doc,
    querySelector:key=>({'#dock':dock,'#pinfo':info,'.intro .btn':intro,'.start-plant':launch,
      '.mj-route select,#dock [data-k]':route})[key],
    getBoundingClientRect:()=>({top:-400}),
    scrollIntoView:()=>scrolls++
  });
  launch.hidden=true;
  const load=async()=>{
    imports++;
    return {mountPlant(el){
      assert.equal(el,host);
      events.addEventListener('lab:select',e=>{selected.push(e.detail);info.show()});
    }};
  };
  watchPlant(host,load,events);
  return {launch,selected,info,bench,doc,intro,route,stop,dock,frame:()=>frames.splice(0).forEach(fn=>fn()),
    imports:()=>imports,scrolls:()=>scrolls,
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
  app.frame();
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

test('slow connections defer the 3D plant until a visitor requests it',()=>{
  for(const type of ['slow-2g','2g','3g']){
    const app=plant(false,false,type);
    assert.equal(app.launch.hidden,false);
    assert.equal(app.imports(),0);
    app.launch.dispatchEvent(new Event('click'));
    assert.equal(app.imports(),1);
    assert.equal(app.launch.hidden,true);
  }
  const normal=plant(false,false,'4g');
  normal.approach();
  assert.equal(normal.imports(),1);
  assert.equal(plant(false,true,'3g').launch.hidden,true);
});

test('a keyboard launch moves from the hidden start button to the plant controls',()=>{
  const app=plant(true);
  app.doc.activeElement=app.launch;
  app.launch.dispatchEvent(Object.assign(new Event('click'),{detail:0}));
  assert.equal(app.imports(),1);
  assert.equal(app.launch.hidden,true);
  assert.equal(app.doc.activeElement,app.route);
});

test('a keyboard jump from the bench survives deferred loading, stepping, close and Escape',async()=>{
  const app=plant(true),{doc,info,bench}=app;
  const navigate=(index,escape=false)=>{
    const from=info.buttons[index];
    from.focus();
    const e=new Event(escape?'keydown':'click');
    Object.defineProperty(e,'target',{value:from});
    Object.assign(e,{detail:0,key:escape?'Escape':''});
    info.dispatchEvent(e);
    // The viewer's listener now hides the panel or replaces its controls.
    doc.activeElement=doc.body;
    if(index===2||escape)info.hidden=true;
    else info.show();
    app.frame();
  };
  bench.focus();
  app.choose('pem');
  await Promise.resolve();
  app.frame();
  assert.equal(doc.activeElement,info.heading);
  for(const index of [1,0]){
    navigate(index);
    assert.equal(doc.activeElement,info.buttons[index]);
  }
  navigate(2);
  assert.equal(doc.activeElement,bench);
  app.choose('power');
  app.frame();
  assert.equal(doc.activeElement,info.heading);
  navigate(0,true);
  assert.equal(doc.activeElement,bench);
});

test('guided route and expanded dock transfer keyboard focus to the selected stop',async()=>{
  const app=plant(true),{stop,doc,info,dock}=app;
  stop.focus();
  app.choose('pem');
  await Promise.resolve();
  app.frame();
  assert.equal(doc.activeElement,info.heading);
  const select=()=>{
    stop.focus();
    const click=new Event('click');
    Object.defineProperty(click,'target',{value:{closest:()=>stop}});
    Object.assign(click,{detail:0});
    dock.dispatchEvent(click);
  };
  select();
  info.show();
  app.frame();
  assert.equal(doc.activeElement,info.heading);
  select();
  info.hidden=true;
  app.frame();
  assert.equal(doc.activeElement,stop);
});

test('a delayed plant selection respects a new focus target and Data Saver defers all imports',async()=>{
  const app=plant(false,true);
  assert.equal(app.launch.hidden,true);
  assert.equal(app.imports(),0);
  app.bench.focus();
  app.choose('dbd');
  app.intro.focus();
  await Promise.resolve();
  app.frame();
  assert.deepEqual(app.selected,['dbd']);
  assert.equal(app.doc.activeElement,app.intro);
});
