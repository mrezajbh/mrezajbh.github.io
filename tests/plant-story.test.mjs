import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {views,stories,sceneImage,sceneCount,neighboring,bookmarks,plantStory} from '../assets/js/plant-story.js';
import {route,flight,cameraBetween,progressAt} from '../assets/js/plant-tour.js';

test('all ten Blender views have responsive coverage, valid dimensions and distinct files',()=>{
  assert.deepEqual(views,['coast','wind','solar','storage','datacenter','cooling','crew','road','port','bunkering']);
  const unique=new Set();
  for(const [index,name] of views.entries()){
    for(const width of [960,1600,2400]){
      const url=new URL(sceneImage(index,width));
      assert.ok(url.pathname.endsWith('/assets/img/plant/story/'+name+'-'+width+'.webp'));
      const bytes=readFileSync(url);
      assert.ok(bytes.length<=670_000,name+' exceeds the image budget');
      assert.equal(bytes.toString('ascii',0,4),'RIFF');
      assert.equal(bytes.readUInt32LE(4)+8,bytes.length);
      assert.equal(bytes.toString('ascii',8,16),'WEBPVP8 ');
      assert.equal(bytes.readUInt16LE(26)&16383,width);
      assert.equal(bytes.readUInt16LE(28)&16383,width*9/16);
      unique.add(bytes.toString('base64',30,100));
    }
  }
  assert.equal(unique.size,3*views.length);
  assert.throws(()=>sceneImage(-1,960),RangeError);
  assert.throws(()=>sceneImage(views.length,2400),RangeError);
  assert.throws(()=>sceneImage(3,300),RangeError);
});

test('each stop has a distinct camera pose, a stable bookmark and circular manual navigation',()=>{
  assert.equal(route.length,views.length);
  assert.equal(new Set(route.map(p=>p.join(','))).size,views.length);
  for(let i=0;i<views.length;i++){
    assert.equal(route[i].length,6);
    const pose=flight(i);
    assert.deepEqual(pose,route[i]);
    assert.notEqual(pose,route[i],'the viewer must not mutate a route marker');
    assert.equal(neighboring(neighboring(i,1),-1),i);
  }
  assert.deepEqual(flight(-1),route[0]);
  assert.deepEqual(flight(route.length),route.at(-1));
  assert.equal(neighboring(views.length-1,1),0);
  assert.equal(neighboring(0,-1),views.length-1);
  assert.equal(new Set(bookmarks).size,views.length);
  assert.ok(!bookmarks.includes('#plant-tour'));
  assert.deepEqual(bookmarks,['#plant-story','#plant-wind','#plant-solar','#plant-batteries',
    '#plant-datacenter','#plant-cooling','#plant-operators','#plant-transport','#plant-shipping','#plant-bunkering']);
  assert.equal(sceneCount(0),'01 / 10');
  assert.equal(sceneCount(9),'10 / 10');
});

test('scroll position is reversible for different sticky headers and viewport sizes',()=>{
  const end=route.length-1;
  for(const [header,travel] of [[0,900],[73,5703],[48.5,3100]]){
    const at=i=>progressAt(header-travel*i/end,header,travel);
    assert.equal(at(-1),0);
    assert.equal(at(end+1),end);
    const forward=Array.from({length:8*end+1},(_,n)=>flight(at(n/8)));
    for(let n=8*end;n>=0;n--){
      assert.ok(Math.abs(at(n/8)-n/8)<1e-10);
      assert.deepEqual(flight(at(n/8)),forward[n]);
    }
  }
  assert.equal(progressAt(0,0,0),0);
  assert.ok(Number.isFinite(progressAt(-100,0,0)));
});

test('the camera interpolates continuously with clearance over the server aisle and pipe rack',()=>{
  const aisle=views.indexOf('datacenter');
  for(let i=0;i<route.length-1;i++){
    const a=route[i],b=route[i+1];
    for(const t of [.001,.125,.25,.5,.75,.875,.999]){
      const pose=flight(i+t),eased=t*t*t*(t*(6*t-15)+10);
      const direct=cameraBetween(a,b,eased);
      assert.ok(pose.every(Number.isFinite)&&pose[3]>0&&pose[5]>0&&pose[5]<90);
      for(let j=0;j<5;j++)assert.ok(Math.abs(pose[j]-direct[j])<1e-8);
      if(i===aisle-1||i===aisle||i===views.indexOf('crew'))assert.ok(pose[5]>direct[5]);
      else assert.ok(Math.abs(pose[5]-direct[5])<1e-8);
    }
    for(const p of [i,i+1]){
      const left=flight(p-1e-6),right=flight(p+1e-6);
      assert.ok(left.every((x,j)=>Math.abs(x-right[j])<1e-6));
    }
  }
});

test('one live stage, a skip link and localized manual and fallback controls are available across languages',()=>{
  for(const [locale,tag,skip] of [['en','Illustration','Skip tour'],['da','Illustration','Spring turen over'],['ar','رسم توضيحي','تخطّ الجولة']]){
    const src=new URL('../'+(locale==='en'?'':locale+'/')+'index.html',import.meta.url);
    const page=readFileSync(src,'utf8');
    assert.ok(page.indexOf('id="plant-story"')>0&&page.indexOf('id="plant-story"')<page.indexOf('id="profile"'));
    assert.ok(page.includes('class="ps-tag">'+tag+'</span>'));
    assert.equal(page.match(/id="stage"/g).length,1);
    assert.ok(page.indexOf('id="stage"')>page.indexOf('id="hero"'));
    const opening=page.slice(page.indexOf('id="plant-story"'),page.indexOf('id="profile"'));
    assert.ok(opening.includes('class="ps-skip" href="#profile">'+skip+'</a>'));
    assert.equal(opening.match(/<img /g).length,1);
    assert.doesNotMatch(opening,/plant\/story\/|ps-live|<canvas|<video/);
    assert.ok(page.includes('assets/css/plant-story.css'));
    const w=stories[locale];
    assert.equal(w.shots.length,views.length);
    assert.equal(new Set(w.shots.map(s=>s[0])).size,views.length);
    for(const [i,[name,title,copy,alt]] of w.shots.entries()){
      assert.ok(name && alt && (!i||title&&copy));
    }
    for(const key of ['scroll','again','step','manual','loading','fallback','dismiss','jump','prev','next']){
      assert.ok(w[key]?.trim(),locale+' '+key);
      if(locale!=='en')assert.notEqual(w[key],stories.en[key]);
    }
  }
});

// A frame advances only when the fixture delivers a scroll event. The poster
// and stage are distinct objects so moving the live viewer is observable.
async function tour(t,{saveData=false,reduced=false,rtl=false,offline=false,compact=false,hash='',pending}={}){
  const frames=[],poses=[],nodes=[],window=new EventTarget(),location={hash};
  const width=Object.assign(new EventTarget(),{matches:compact});
  let loads=0,top=0,track=900;
  const node=()=>Object.assign(new EventTarget(),{
    dataset:{},style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},
    append(...children){for(const child of children)child.parentElement=this},
    replaceWith(other){other.parentElement=this.parentElement;this.parentElement=null},
    setAttribute(k,v){this[k]=v},prepend(...children){this.append(...children)},
    focus(){document.activeElement=this},replaceChildren(){},scrollIntoView(){}
  });
  function createElement(tag){
    const el=node();
    nodes.push(el);
    if(tag==='dialog')Object.assign(el,{open:false,showModal(){this.open=true},close(){this.open=false}});
    return el;
  }
  const host=node(),research=node(),stage=node(),poster=node(),art=node();
  research.append(stage);
  research.querySelector=q=>q==='#stage'?stage:null;
  poster.src='campus-day-800.webp';
  art.querySelector=q=>q==='img'?poster:null;
  const frame=node(),elements={'.ps-art':art,'.ps-frame':frame};
  frame.offsetHeight=600;
  const classes=new Set();
  host.classList={add:k=>classes.add(k),remove:k=>classes.delete(k),
    toggle:(k,v)=>v?classes.add(k):classes.delete(k)};
  Object.defineProperty(host,'offsetHeight',{get:()=>frame.offsetHeight+(classes.has('ps-track')?track:0)});
  host.getBoundingClientRect=()=>({top,bottom:top+host.offsetHeight});
  host.querySelector=q=>q==='.ps-strip'?null:(elements[q]??=node());
  const skip=node(),profile=node();
  profile.getBoundingClientRect=()=>({top:top+host.offsetHeight});
  host.querySelectorAll=q=>q==='a[href="#profile"]'?[skip]:[];
  const moves=[];
  window.scrollTo=opts=>{moves.push(opts);top=-opts.top;globalThis.scrollY=opts.top};
  const globals={
    window,location,scrollY:0,innerHeight:600,navigator:{connection:{saveData}},
    document:{documentElement:{lang:rtl?'ar':'en',dir:rtl?'rtl':'ltr'},
      createComment:node,createElement,createElementNS:node,getElementById:id=>id==='profile'?profile:null},
    getComputedStyle:()=>({top:'0px'}),history:{replaceState:(_,__,hash)=>location.hash=hash},
    matchMedia:q=>q.includes('max-width')?width:Object.assign(new EventTarget(),{matches:reduced&&q.includes('reduced-motion')}),
    requestAnimationFrame:f=>frames.push(f)
  };
  for(const [key,value] of Object.entries(globals)){
    const old=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true,writable:true});
    t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key]});
  }
  plantStory(host,research,async()=>{
    loads++;
    if(pending)await pending;
    if(offline)throw Error('offline');
    return {size(){},present:p=>poses.push(p)};
  });
  await Promise.resolve();
  await Promise.resolve();
  return {stage,poster,host,research,art,location,poses,moves,classes,loads:()=>loads,
    skip:()=>skip.dispatchEvent(new Event('click')),
    find:name=>nodes.filter(n=>n.className===name),
    compact(matches){width.matches=matches;width.dispatchEvent(new Event('change'))},
    resize(travel){track=travel;window.dispatchEvent(new Event('resize'));frames.splice(0).forEach(f=>f())},
    scroll(px){top=-px;globalThis.scrollY=px;window.dispatchEvent(new Event('scroll'));frames.splice(0).forEach(f=>f())},
    key(key){host.dispatchEvent(Object.assign(new Event('keydown'),{key}))}};
}

test('a direct link below the tour expands the track only on returning to the model',async t=>{
  const app=await tour(t,{hash:'#bench'});
  assert.equal(app.host.offsetHeight,600);
  app.scroll(2500);
  app.scroll(600);
  assert.equal(app.moves.length,0);
  app.scroll(500);
  assert.deepEqual(app.moves,[{top:1400,behavior:'instant'}]);
  assert.equal(app.host.offsetHeight,1500);
  app.scroll(1400);
  assert.equal(app.host.dataset.view,views.at(-1));
  assert.equal(app.location.hash,'#bench');
});

test('a skip during loading keeps the profile at the header when the 3D model fails',async t=>{
  let finish;
  const pending=new Promise(resolve=>{finish=resolve});
  const app=await tour(t,{pending,offline:true});
  const notified=[];
  window.addEventListener('site:locationchange',()=>notified.push(app.location.hash));
  app.skip();
  assert.equal(app.moves.at(-1).top,1500);
  finish();
  await new Promise(setImmediate);
  assert.ok(app.classes.has('ps-fallback'));
  assert.equal(app.host.offsetHeight,600);
  assert.equal(app.moves.at(-1).top,600);
  assert.deepEqual(notified,['#profile']);
});

test('a linked profile keeps its position when WebGL is unavailable',async t=>{
  let finish;
  const pending=new Promise(resolve=>{finish=resolve});
  const app=await tour(t,{hash:'#profile',pending,offline:true});
  app.scroll(210);
  finish();
  await new Promise(setImmediate);
  app.scroll(600);app.scroll(500);
  assert.ok(app.classes.has('ps-fallback'));
  assert.equal(app.poster.src,'campus-day-800.webp');
  assert.equal(app.moves.length,0);
  assert.equal(app.host.offsetHeight,600);
});

test('a viewport rotation keeps the camera at the same point during a flight only',async t=>{
  const app=await tour(t);
  app.scroll(385);
  const pose=app.poses.at(-1);
  app.resize(540);
  assert.deepEqual(app.moves,[{top:231,behavior:'instant'}]);
  assert.deepEqual(app.poses.at(-1),pose);
  app.scroll(1300);
  app.resize(1000);
  assert.equal(app.moves.length,1);
});

test('the compact scene picker preserves the chosen chapter and focus across layout changes',async t=>{
  const app=await tour(t,{compact:true,saveData:true});
  const notified=[];
  window.addEventListener('site:locationchange',()=>notified.push(app.location.hash));
  const [dialog]=app.find('ps-menu'),[choose]=app.find('ps-choose'),[strip]=app.find('ps-strip');
  const tabs=app.find('ps-tab');
  assert.equal(tabs.length,views.length);
  assert.equal(strip.parentElement,dialog);
  choose.onclick();
  assert.equal(document.activeElement,tabs[0]);
  tabs.at(-1).onclick();
  assert.equal(dialog.open,false);
  assert.equal(app.location.hash,bookmarks.at(-1));
  assert.deepEqual(notified,[bookmarks.at(-1)]);
  choose.onclick();
  assert.equal(document.activeElement,tabs.at(-1));
  app.compact(false);
  assert.equal(dialog.open,false);
  assert.equal(strip.parentElement,app.find('ps-bar')[0]);
  assert.equal(choose.hidden,true);
  assert.equal(document.activeElement,tabs.at(-1));
  app.compact(true);
  assert.equal(document.activeElement,choose);
  assert.equal(app.host.dataset.view,views.at(-1));
  assert.equal(notified.length,1);
});

test('scrolling moves one live camera both ways and returns the same stage to research',async t=>{
  const app=await tour(t);
  assert.equal(app.stage.parentElement,app.art);
  for(const px of [0,95,320,460,900,320,95,0]){
    app.scroll(px);
    assert.deepEqual(app.poses.at(-1),flight(progressAt(-px,0,900)));
    assert.equal(app.host.dataset.view,views[Math.round(progressAt(-px,0,900))]);
    assert.equal(app.poster.src,'campus-day-800.webp');
  }
  app.scroll(1700);
  assert.equal(app.stage.parentElement,app.research);
  assert.equal(app.poses.at(-1),null);
  app.scroll(800);
  assert.equal(app.stage.parentElement,app.art);
  assert.deepEqual(app.poses.at(-1),flight(8));
  assert.equal(app.loads(),1);
});

test('reduced motion waits for a manual choice and the Arabic arrows follow reading direction',async t=>{
  const app=await tour(t,{reduced:true,rtl:true});
  app.scroll(235);
  assert.deepEqual(app.poses.at(-1),route[0]);
  app.key('ArrowLeft');
  assert.deepEqual(app.poses.at(-1),route[1]);
  assert.equal(app.location.hash,bookmarks[1]);
  app.key('ArrowRight');
  assert.deepEqual(app.poses.at(-1),route[0]);
});

for(const reason of ['saveData','offline']){
  test(reason+' retains manual illustrated navigation without moving the research stage',async t=>{
    const app=await tour(t,{[reason]:true});
    app.scroll(450);
    assert.equal(app.poster.src,'campus-day-800.webp');
    app.key('ArrowLeft');
    assert.equal(app.poster.src,sceneImage(views.length-1,960));
    assert.equal(app.poster.alt,stories.en.shots.at(-1)[3]);
    app.key('ArrowRight');
    assert.equal(app.poster.src,'campus-day-800.webp');
    assert.equal(app.stage.parentElement,app.research);
    assert.equal(app.loads(),reason==='saveData'?0:1);
  });
}

test('the encoder and the Blender renderer cover every illustrated extension',()=>{
  const source=name=>readFileSync(new URL('../tools/plant/blender/'+name+'.py',import.meta.url),'utf8');
  const list=(name,key)=>[...source(name).match(new RegExp(key+' = \\(([^)]+)\\)'))[1].matchAll(/'([a-z]+)'/g)].map(m=>m[1]);
  assert.deepEqual(list('encode','VIEWS'),views);
  const extra=list('render','STANDALONE');
  assert.deepEqual(extra,['storage','datacenter','cooling','bunkering']);
  for(const name of extra){
    assert.match(source(name),/def build\(\):/);
    assert.match(source(name),/VIEW = \(\(/);
  }
});
