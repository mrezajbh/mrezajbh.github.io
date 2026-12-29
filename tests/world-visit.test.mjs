import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {visits,cameraPose} from "../assets/js/game/site-visit.js";
import {createStage} from "../assets/js/game/stage.js";
import {yards,locations} from "../src/world/buildings.js";

const edition=async lang=>{
  const base=new URL("../"+(lang==="en"?"":lang+"/")+"assets/js/game/",import.meta.url);
  const load=name=>import(new URL(name+".js",base));
  const [D,{AREA},{DISTRICTS},{PLANT},{esc},{createStreet}]=await Promise.all(
    ["hud","state","cities","names","fmt","street"].map(load));
  return {lang,base,D,AREA,DISTRICTS,PLANT,esc,createStreet};
};
const en=await edition("en");
const joined=(...towns)=>Uint8Array.from(en.AREA,(_,i)=>Number(towns.includes(i)));

// Drive the picker from world locations, including a working crew outside
// the town being viewed and an unjoined town the menu must never expose.
function scene(){
  const towns=en.AREA.map((_,i)=>({c:[80*i,50*i]}));
  towns[0].kai={a:2250,p:[200,-300,65]};
  const items=new Map();
  function add(t,key,m,t0=0){
    const i=items.size;
    items.set(key,{t,key,m,s:1,x:2*i,y:-i,z:.6,a:i*.78,t0});
  }
  add(0,"wt0.0","tower");
  add(0,"wt0.1","tower",1e9);
  add(0,"market0","market");
  add(0,"district0.homes1","homes");
  add(11,"pv11.0","solar",1e9);
  add(11,"ammonia11.0","ammonia");
  add(2,"nuclear2.0","nuclear",1e9);
  const map={towns},sites=yards(items,()=>[1.9,.76]);
  const team=[{id:1,state:"work",a:11,site:"pv11.",progress:.415},
    {id:2,state:"work",a:2,site:"nuclear2.",progress:.98}];
  return {map,team,locations:()=>locations(map,items,sites,team,()=>[1,2,.7])};
}

const controls=(tour,html=tour.show())=>Array.from(html.matchAll(/data-v="visit:(\d+)"/g),m=>tour.stop(+m[1]));
test("the menu follows joined towns, keeps active work visible and refreshes on reopen",()=>{
  const world=scene(),tour=visits(en);
  tour.prepare(world,joined(0,11),2);
  assert.ok(tour.show().includes("<strong>"+en.AREA[0]+"</strong>"));
  const places=controls(tour);
  assert.deepEqual(places.map(s=>s.kind).sort(),["harbour","homes","market","streets","sun","wind","wind"]);
  assert.deepEqual(places.filter(s=>s.kind==="wind").map(s=>s.no),[1,2]);
  assert.match(tour.show(),/· 1<\/bdi>/);
  assert.match(tour.show(),/· 2<\/bdi>/);
  assert.equal(places.find(s=>s.kind==="sun").town,11);
  assert.ok(!places.some(s=>s.town===2));
  assert.equal(tour.stop(-1),undefined);
  assert.equal(tour.stop(1000),undefined);
  for(const d of [-1,1]){
    tour.step(d);
    assert.ok(tour.show().includes("<strong>"+en.AREA[11]+"</strong>"));
    assert.deepEqual(controls(tour).map(s=>s.kind).sort(),["ammonia","streets","sun"]);
    tour.step(d);
    assert.deepEqual(controls(tour),places);
  }
  world.team[0].progress=.875;
  tour.prepare(world,joined(11),11);
  assert.match(tour.show(),/87%/);
  assert.doesNotMatch(tour.show(),/visitstep|41%|98%/);
  assert.ok(controls(tour).every(s=>s.town===11));
  tour.prepare({locations:()=>[]},joined(4),4);
  assert.deepEqual(controls(tour),[{kind:"streets",town:4}]);
});

test("shared visit controls use each edition's town, plant, district and navigation labels",async()=>{
  for(const [lang,title,prev,next,planned,market,harbour] of [
    ["en","Visit sites","Previous town","Next town","Planned","Market square","Harbour"],
    ["da","Besøg steder","Forrige by","Næste by","Planlagt","Torvet","Havnen"],
    ["ar","زيارة المواقع","البلدة السابقة","البلدة التالية","مخطط له","ساحة السوق","الميناء"]
  ]){
    const options=await edition(lang),tour=visits(options);
    assert.match(tour.button,/data-do="lv" data-v="visits"/);
    assert.ok(tour.button.includes('aria-label="'+title+' (V)"'));
    tour.prepare(scene(),joined(0,11),0);
    const html=tour.show();
    for(const word of [title,market,harbour,planned,options.AREA[11],options.PLANT.wind[1],
      options.PLANT.sun[1],options.DISTRICTS.find(d=>d.key==="homes").name])
      assert.ok(html.includes(word),lang+" "+word);
    for(const [d,label] of [[-1,prev],[1,next]]){
      const button=html.split("<button").find(b=>b.includes('data-v="visitstep:'+d+'"'));
      assert.ok(button?.includes('aria-label="'+label+'"'));
    }
    assert.match(html,/<bdi>41%<\/bdi>/);
    assert.match(html,/tabindex="-1" data-f="head"/);
    tour.step(1);
    assert.ok(tour.show().includes(options.PLANT.ammonia[1]));
    for(const [file,fn] of [["play","visits"],["street","cameraPose"]]){
      const source=readFileSync(new URL(file+".js",options.base),"utf8");
      const path=source.match(/from ["']([^"']*site-visit\.js)["']/)?.[1];
      assert.ok(path,lang+" "+file);
      const shared=await import(new URL(path,options.base));
      assert.equal(shared[fn],fn==="visits"?visits:cameraPose);
    }
  }
});

test("the picker escapes labels while keeping their actions intact",()=>{
  const label='A & B <test> "label"';
  const tour=visits({...en,AREA:[label],PLANT:{wind:["",label]},DISTRICTS:[{key:"homes",name:label}]});
  tour.prepare(scene(),joined(0),0);
  assert.ok(!tour.show().includes(label));
  assert.equal(tour.show().split(en.esc(label)).length-1,4);
  assert.equal(controls(tour).length,6);
});

test("the world sightline crosses the site at its own height in both orientations",()=>{
  const stops=scene().locations();
  for(const z of [-.3,1,3.8])stops.push({x:1,y:-2,z,az:90,el:30,d:18});
  for(const stop of stops){
    const wide=cameraPose(stop,false),tall=cameraPose(stop,true);
    assert.ok(tall[2]>wide[2]);
    assert.equal(wide[2],stop.d);
    for(const [x,y,d,{az,el}] of [wide,tall]){
      assert.equal(az,stop.az);
      assert.equal(el,stop.el);
      // Reconstruct the camera in src/world/index.js and intersect its
      // viewing ray with the horizontal plane through the selected object.
      const a=az*Math.PI/180,e=el*Math.PI/180,h=d*Math.cos(e);
      const eye=[x-h*Math.sin(a),y-h*Math.cos(a),1+d*Math.sin(e)];
      const t=(stop.z-eye[2])/(1-eye[2]);
      assert.ok(t>0);
      assert.ok(Math.hypot(eye[0]+t*(x-eye[0])-stop.x,eye[1]+t*(y-eye[1])-stop.y)<1e-8);
    }
  }
});

test("selecting a job moves the street view, respects reduced motion and can return to streets",t=>{
  const original=globalThis.document;
  t.after(()=>{if(original===undefined)delete globalThis.document;else globalThis.document=original});
  globalThis.document={createElement:()=>({hidden:true,setAttribute(){},contains(){return false}})};
  for(const calm of [false,true]){
    const world=scene(),tour=visits(en),game={joined:joined(0,11),orders:[],S:{t:17},lacks:()=>[]};
    tour.prepare(world,game.joined,0);
    const stops=controls(tour),job=stops.find(s=>s.kind==="sun");
    const calls=[],moves=[];
    const stage={
      map:{...world,goal:{x:0,y:0,d:18},glide:()=>calls.push("glide"),find:()=>[1,2,.6]},
      lookAt:(...pose)=>calls.push(pose),street:a=>calls.push("street"+a)
    };
    const street=en.createStreet({app:{classList:{toggle(){}}},stage,game:()=>game,calm:()=>calm,
      hidden:()=>false,moved:a=>moves.push(a)});
    stage.map.flat=true;
    street.inspect(job,true);
    stage.map.flat=false;
    street.inspect(world.locations().find(s=>s.town===2),true);
    assert.deepEqual(calls,[]);
    street.inspect(job,true);
    assert.equal(street.at,job.town);
    assert.ok(street.el.innerHTML.includes(en.AREA[11]));
    street.look(job.town,job.key);
    street.watch([]);
    assert.deepEqual(calls,[cameraPose(job,true),...(calm?[]:["glide"])]);
    street.inspect(stops.find(s=>s.kind==="streets"),false);
    assert.equal(calls.at(-1),"street0");
    assert.equal(street.here,0);
    street.leave();
    assert.deepEqual(moves,[11,0,-1]);
  }
});

test("pending site and street views fall back to the full chart when 3D is unavailable",async()=>{
  const node=()=>({
    style:{setProperty(k,v){this[k]=v}},
    classList:{toggle(){},add(){},remove(){}},
    firstChild:{offsetWidth:50,offsetHeight:16},
    getBoundingClientRect:()=>({left:0,top:0,width:20,height:20}),
    addEventListener(){},querySelector:()=>({offsetWidth:0,offsetHeight:0})
  });
  for(const mode of ["site","street"]){
    const root=node(),flat=node(),world=node(),labels=node();
    labels.children=en.AREA.map(node);
    flat.querySelector=s=>s===".g-world"?world:node();
    flat.querySelectorAll=()=>en.AREA.map(node);
    root.querySelector=s=>s===".g-flat"?flat:s===".g-names"?labels:node();
    const stage=createStage(root,{flat:true,calm:()=>true});
    if(mode==="site")stage.lookAt(...cameraPose(scene().locations()[0],true));
    else stage.street(0);
    await stage.live();
    assert.ok(stage.flat);
    stage.pad({t:44,b:80});
    assert.equal(world.style["--z"],1);
    assert.equal(stage.map.locations,undefined);
  }
});
