import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {kit} from "../src/world/kit.js";
import {rand} from "../src/world/town.js";
import {bodyOf,trafficModels} from "../src/world/transit.js";
import {shippingModels} from "../src/world/shipping.js";
import {fleetOf,lanesOf,FLEET} from "../src/world/drive.js";
import {harbour,quayActivity,berths,dockers} from "../src/world/port.js";
import {WORK,SERVE} from "../src/world/folk.js";

const raw=gunzipSync(readFileSync(new URL("../assets/models/denmark-2.bin",import.meta.url)));
const header=JSON.parse(raw.subarray(4,4+raw.readUInt32LE(0)).toString());
const map=header.map;
const ports=map.towns.map((t,i)=>[t.kai,i]).filter(([K])=>K?.L>5);
const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,`${a} vs ${b}`);

test("the traffic and harbour meshes fit the shared palette and the street lanes",()=>{
  // The decoration API copies existing indices. Only the new vertices matter here.
  const H=structuredClone(header),I=new Uint16Array(H.arrays.find(a=>a.n==="m.I").len);
  const k=kit(H,{"m.P":[],"m.I":I});
  trafficModels(k);
  shippingModels(k);
  assert.deepEqual(H.pal,header.pal);
  assert.ok(k.P.length/3<6500);
  assert.ok(k.P.every(Number.isFinite)&&k.N.every(Number.isFinite));
  assert.ok(k.C.every(c=>H.pal[c]));
  assert.ok(k.I.every(i=>i>=0&&i<k.P.length/3));
  for(const name of ["sailship","steamship","ferry","greenship","cargo"])
    assert.ok(H.models[name].i[1]>header.models[name].i[1],name);
  for(const name of ["saloon","estate","towerTruck","boxTruck","tankTruck"]){
    const [start,count]=H.models[name].i;
    const [scale,len]=FLEET[name.endsWith("Truck")?"lorry":"car"];
    const indices=k.I.slice(start-I.length,start-I.length+count);
    assert.ok(indices.length&&indices.some(i=>k.K[i]===17)&&indices.some(i=>k.K[i]===13));
    for(const i of indices){
      const [x,y,z]=k.P.slice(i*3,i*3+3).map(v=>v*scale*8/32767);
      assert.ok(Math.abs(x)<len/2&&Math.abs(y)<.145&&z>=0,name);
    }
  }
});

test("road freight reflects the town without changing the route, fuel or speed",()=>{
  assert.equal(bodyOf("car",9,{},.35),"oldcar");
  assert.equal(bodyOf("lorry",11,{efuel:[1]},.35),"lorry");
  assert.equal(bodyOf("lorry",17,{},.35),"boxTruck");
  assert.equal(bodyOf("lorry",17,{ammonia:[1]},.35),"tankTruck");
  assert.equal(bodyOf("lorry",17,{efuel:[1]},.35),"tankTruck");
  assert.equal(bodyOf("lorry",17,{sea:[1]},.35),"towerTruck");
  const fleet=k=>map.towns.flatMap((tw,i)=>fleetOf(lanesOf(tw,tw.b.length,()=>true),i,17,4,false,{k}));
  const plain=fleet({}),wind=fleet({sea:[1]}),fuel=fleet({ammonia:[1]});
  const travel=V=>V.map(({id,k,s,f,smoke,len,size})=>[id,k,s,f,smoke,len,size]);
  assert.deepEqual(travel(plain),travel(wind));
  assert.deepEqual(travel(plain),travel(fuel));
  for(const m of ["saloon","estate","boxTruck"])assert.ok(plain.some(v=>v.model===m),m);
  assert.ok(wind.some(v=>v.model==="towerTruck"&&v.smoke));
  assert.ok(fuel.filter(v=>v.model==="tankTruck").length>plain.filter(v=>v.model==="tankTruck").length);
});

const state=(green=0,t=16,age=5)=>({t,green,areas:map.towns.map(()=>({age,k:{},ride:4}))});
test("workers repair the wooden pier and handle cargo after the harbour grows",()=>{
  for(const [i,town] of map.towns.entries())if(town.kai){
    const pier=dockers(town,{age:0},i,0,rand,true);
    assert.ok(pier.length&&pier.every(w=>w.act===WORK));
    const quay=dockers(town,{age:5},i,16,rand,true);
    assert.ok(quay.some(w=>w.act===SERVE));
  }
});
const activity=(K,i,view,time,still=false,d=8,small=false)=>{
  const cur={x:K.p[0]/100,y:K.p[1]/100,d},draw=[];
  quayActivity(map,view,time,cur,still,small,(m,x,y,z,s,a,c,j)=>{
    if(i===j)draw.push({m,x,y,z,s,a,c});
  },rand);
  return draw;
};

test("the crane only runs close to a working modern berth and honours reduced motion",()=>{
  const [K,i]=ports[0],view=state();
  assert.ok(activity(K,i,view,0).length);
  assert.deepEqual(activity(K,i,view,1,true),activity(K,i,view,11,true));
  assert.deepEqual(activity(K,i,state(0,11),1),[]);
  assert.deepEqual(activity(K,i,state(0,17,2),1),[]);
  assert.deepEqual(activity(K,i,view,1,false,110),[]);
  assert.deepEqual(activity(K,i,view,1,false,70,true),[]);
  const j=map.towns.findIndex(t=>t.kai?.L===3);
  assert.deepEqual(activity(map.towns[j].kai,j,view,3),[]);
  quayActivity(map,view,1,{x:1e4,y:1e4,d:8},false,false,()=>assert.fail("off screen"),rand);
});

test("the lift clears the quay and returns to the correct bay on either hull",()=>{
  for(const [K,i] of ports)for(const green of [0,1]){
    const view=state(green),items=[];
    harbour(map.towns[i],view.areas[i],view,i,(key,m,x,y,z,s,a)=>items.push({key,m,x,y,z,s,a}),rand,false);
    const ship=items.find(v=>v.key==="moor"+i);
    const angle=K.a/1000,c=Math.cos(angle),s=Math.sin(angle);
    const local=({x,y})=>[(x-K.p[0]/100)*c+(y-K.p[1]/100)*s,(y-K.p[1]/100)*c-(x-K.p[0]/100)*s];
    const bay=berths(K)[1]+Math.cos(ship.a-angle)*(green?.22:-.18);
    assert.ok(items.some(v=>v.m==="crane2"&&Math.abs(local(v)[0]-bay)<.001));
    for(let n=0;n<=32;n++){
      const [trolley,box,...cables]=activity(K,i,view,64-i*3.71+n/2);
      const [x,y]=local(box);
      close(x,bay);close(trolley.x,box.x);close(trolley.y,box.y);
      assert.equal(cables.length,2);
      for(const rope of cables){
        close(rope.z+rope.s,trolley.z);
        close(rope.z,box.z+.14);
        assert.ok(rope.s>0);
      }
      if(n===0||n===32){close(y,-.58);close(box.z,.4)}
      if(n===16){close(y,.425);close(box.z,K.p[2]/100+.034)}
      if(y>-.5&&y<.38)assert.ok(box.z>K.p[2]/100+.2);
    }
  }
});
