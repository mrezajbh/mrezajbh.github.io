import test from "node:test";
import assert from "node:assert/strict";
import {A,N,start as initial,step} from "../assets/js/game/engine.js";
import {history,K} from "../assets/js/game/policy.js";
import {MAP} from "../assets/js/game/map.js";
import {createLive,joinedAt,near} from "../assets/js/game/live.js";
import {start} from "../assets/js/game/begin.js";
import {era} from "../assets/js/game/state.js";
import {atlasView,atlasPieces,crewArc,createFlat} from "../assets/js/game/flat.js";

test("the chart fits each starting network, its neighbours, and every individual town",()=>{
  const all=MAP.areas.map((_,a)=>a);
  assert.deepEqual(atlasView(all),{x:0,y:0,z:1});
  assert.deepEqual(atlasView(),atlasView(all));
  for(const a of all){
    const mine=joinedAt(a),fringe=[...new Set([...mine,...mine.flatMap(near)])];
    for(const group of [[a],mine,fringe]){
      const {x,y,z}=atlasView(group,group.length===1);
      assert.ok(z>=1&&z<4);
      assert.ok(x<=0&&y<=0&&x+z*MAP.w>=MAP.w-1e-8&&y+z*MAP.h>=MAP.h-1e-8);
      for(const i of group){
        const [u,v]=MAP.areas[i].town;
        assert.ok(x+u*z>0&&x+u*z<MAP.w&&y+v*z>0&&y+v*z<MAP.h);
      }
    }
  }
});

test("crew route markers follow the journey in either direction and stop at both towns",()=>{
  for(const [a,b] of MAP.areas.flatMap((_,i)=>near(i).map(j=>[i,j]))){
    const from=crewArc(a,b,-.2),to=crewArc(a,b,1.3);
    assert.deepEqual([from.x,from.y],MAP.areas[a].town);
    assert.deepEqual([to.x,to.y],MAP.areas[b].town);
    const mid=crewArc(a,b,.5),reverse=crewArc(b,a,.5);
    assert.ok(Math.abs(mid.x-reverse.x)<1e-8&&Math.abs(mid.y-reverse.y)<1e-8);
    assert.ok(mid.y<(from.y+to.y)/2);
  }
});

test("an order appears beside the current windmill and disappears on completion or cancellation",()=>{
  const home=8;
  const game=()=>createLive({...start({home,from:0}),home,habit:0,age:era});
  for(const cancel of [true,false]){
    const L=game(),pictures=()=>atlasPieces(L.today(),L.S.t,home,L.all);
    const before=pictures().find(x=>x.n==="windmill");
    const id=L.change(p=>p.n[K.windmill*A+home]++,{k:"n",v:K.windmill}).id;
    const queued=pictures().filter(x=>x.n==="windmill");
    assert.equal(queued.length,2);
    assert.equal(queued.filter(x=>x.queued).length,1);
    assert.deepEqual(queued.find(x=>!x.queued).p,before.p);
    assert.notDeepEqual(queued.find(x=>x.queued).p,before.p);
    if(cancel)L.cancel(id);
    else for(let i=0;i<70;i++)L.tick(.1,1);
    assert.ok(!pictures().some(x=>x.queued));
    const after=pictures().find(x=>x.n==="windmill");
    if(cancel)assert.deepEqual(after,before);
    else assert.ok(after.x>before.x);
  }
});

test("every historical decade uses distinct supplied slots for plants and leaves the simulation unchanged",()=>{
  let s=initial();
  for(let t=0;t<N;t++){
    const prev=s;
    s=step(prev,history(prev));
    const snapshot=s.built.slice();
    for(let i=0;i<A;i++){
      const m=MAP.areas[i],pieces=atlasPieces(s,t,i,null,prev,true);
      assert.equal(new Set(pieces.map(x=>x.p)).size,pieces.length);
      for(const {n,p,x} of pieces){
        assert.ok((n==="sea"?m.sea:m.land).includes(p));
        assert.ok(Number.isFinite(x)&&x>0);
      }
    }
    assert.deepEqual(s.built,snapshot);
  }
});

// Match stage.js's map calls without needing WebGL, a timer, or a headless browser.
function fixture(){
  const item=()=>({
    dataset:{},style:{setProperty(key,v){this[key]=v}},
    classList:Object.assign(new Set(),{toggle(name,on){if(on)this.add(name);else this.delete(name)}}),
    events:{},addEventListener(key,fn){this.events[key]=fn}
  });
  const root=item(),paths=MAP.areas.map(item),towns=MAP.areas.map(item),lines=MAP.links.map(item);
  const world=item(),traffic=item(),map=item(),tokens=item();
  root.querySelector=s=>({".g-world":world,".ga-traffic":traffic,".g-map":map,".g-tokens":tokens})[s];
  root.querySelectorAll=s=>({".ar path":paths,".ln path":lines,".g-town":towns,".ga-traffic circle":[]})[s];
  const picks=[];
  const api=createFlat(root,{calm:true,onPick:(...args)=>picks.push(args)});
  return {api,root,map,towns,paths,traffic,world,picks};
}

test("the guide scrolls freely, resized maps pan at their current scale, and a drag never selects a town",()=>{
  const {root,world,api,picks}=fixture();
  let blocked=0,captured;
  const wheel={deltaY:-1,clientX:500,clientY:375,preventDefault(){blocked++}};
  root.getBoundingClientRect=()=>({left:0,top:0});
  const size=width=>{world.getBoundingClientRect=()=>({left:0,top:0,width,height:.75*width})};
  root.setPointerCapture=id=>{captured=id};
  size(1000);
  root.events.wheel(wheel);
  assert.equal(blocked,0);
  assert.equal(api.strayed,false);
  api.free(true);
  root.events.wheel({...wheel,ctrlKey:true});
  assert.equal(blocked,0);
  root.events.wheel(wheel);
  assert.equal(blocked,1);
  assert.equal(api.strayed,true);
  const click={clientX:110,clientY:115,target:{closest:()=>({dataset:{a:"8"}})},preventDefault(){}};
  const press={clientX:100,clientY:115,pointerId:6,isPrimary:true};
  for(const width of [1000,500]){
    api.select(8);
    api.pad({t:20,b:40});
    size(width);
    const offset=()=>Number(world.style.transform.match(/translate\(([^%]+)/)[1]);
    const old=offset();
    root.events.pointerdown(press);
    root.events.pointermove({...press,clientX:110});
    assert.equal(captured,6);
    assert.ok(Math.abs((offset()-old)-100*10*2.5/width)<1e-8);
    root.events.pointerup(press);
    root.events.click(click);
    assert.deepEqual(picks,[]);
  }
  root.events.pointerdown(press);
  root.events.pointermove({...press,clientX:101});
  root.events.pointerup(press);
  root.events.click(click);
  assert.deepEqual(picks,[[8,110,115]]);
  api.free(false);
  root.events.wheel(wheel);
  assert.equal(blocked,1);
});

test("the still board keeps focus, construction, claimed land and map layers independent under reduced motion",()=>{
  const {api,root,map,towns,paths,traffic,world}=fixture();
  const owned=new Uint8Array(A);owned[0]=1;
  api.realm(owned);
  api.show({s:initial(),t:0,town:a=>a===0?{order:["parks","homes"]}:null});
  assert.match(towns[0].innerHTML,/--d:2.*--d:0/);
  assert.ok(paths[0].classList.has("ga-mine")&&paths[1].classList.has("ga-far"));
  api.select(0);
  assert.equal(world.style.transition,"none");
  api.paint(Array.from(owned,x=>x?1:-1));
  assert.ok(paths[0].classList.has("can")&&paths[1].classList.has("not"));
  api.paint(null);
  assert.ok(paths[0].classList.has("on")&&!paths[0].classList.has("can"));
  api.crews([{state:"work",b:0},{state:"go",a:0,b:1,f:.5}]);
  assert.ok(towns[0].classList.has("ga-work"));
  assert.match(traffic.innerHTML,/<path/);
  api.crews(null);
  assert.ok(!towns[0].classList.has("ga-work"));
  assert.equal(traffic.innerHTML,"");
  api.night(true);
  assert.ok(root.classList.has("nt")&&root.classList.has("ga-calm"));
  assert.match(map.innerHTML,/mapn-1200/);
  api.realm(null);
  api.home();
  api.zoom(.72);
  assert.ok(api.strayed);
  api.home();
  assert.ok(!api.strayed&&!paths[0].classList.has("on")&&!paths[1].classList.has("ga-far"));
});
