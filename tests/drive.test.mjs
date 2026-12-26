// The vehicles in the streets of the 3D map (src/world/drive.js): they drive in their lanes, follow the way a town travels, and do not run into each other.
import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";import {gunzipSync} from "node:zlib";
import {lanesOf,fleetOf,drive,FLEET} from "../src/world/drive.js";import {blocksOf} from "../src/world/town.js";
const raw=gunzipSync(readFileSync(new URL("../assets/models/denmark-2.bin",import.meta.url))),T=JSON.parse(raw.subarray(4,4+raw.readUInt32LE(0)).toString()).map.towns,all=()=>true;
const town=(i,t,ride,age=Math.min(6,t>>1))=>{const n=blocksOf(T[i],{age,grown:.8}),arcs=lanesOf(T[i],n,all);return{n,arcs,V:fleetOf(arcs,i,t,ride,true)}};

test("every lane lies in the street of its own block, with the houses at the right side",()=>{
  for(const[i,tw]of T.entries()){const{n,arcs}=town(i,18,5,6);assert.ok(arcs.length>=4&&arcs.length%4===0,`town ${i} has streets`);
    for(const a of arcs){const x=a.A.x+a.d[0]*1.525+a.r[0]*.145,y=a.A.y+a.d[1]*1.525+a.r[1]*.145,c=Math.cos(tw.a/1000),s=Math.sin(tw.a/1000),m=Math.min(...tw.b.slice(0,n).map(b=>{const dx=x-b[0]/100,dy=y-b[1]/100;return Math.max(Math.abs(dx*c+dy*s),Math.abs(dy*c-dx*s))}));assert.ok(m>1.30&&m<1.45,`town ${i}: ${m}`);
      assert.ok(tw.b.slice(0,n).some(b=>Math.hypot(a.A.x+a.d[0]*1.525+a.r[0]*1.525-b[0]/100,a.A.y+a.d[1]*1.525+a.r[1]*1.525-b[1]/100)<.06),"a block at the right side")}}
});
test("what drives follows the way the town travels",()=>{
  const kinds=(t,ride)=>{const o={};for(let i=0;i<13;i++)for(const v of town(i,t,ride).V){(o[v.k]??=[]).push(v);assert.ok(FLEET[v.k])}return o};
  assert.deepEqual(Object.keys(kinds(1,0)),["cart"]);
  const steam=kinds(6,1);assert.deepEqual(Object.keys(steam).sort(),["bike","bikeb","cart"]);
  const petrol=kinds(9,2);assert.ok(petrol.oldcar&&!petrol.car&&!petrol.boxbike);for(const k of["oldcar","lorry","bus"])assert.ok(petrol[k].every(v=>v.smoke),k);for(const k of["bike","bikeb"])assert.ok(petrol[k].every(v=>!v.smoke));
  const mixed=kinds(17,4);assert.ok(mixed.car.every(v=>!v.smoke)&&mixed.lorry.every(v=>v.smoke));
  const clean=kinds(18,5);assert.ok(clean.boxbike);for(const l of Object.values(clean))assert.ok(l.every(v=>!v.smoke));
});
test("nobody runs into another, and nobody stands still for long",()=>{
  const wide=v=>v.k.includes("bike")?.12:.28,inside=(A,B)=>{const c=Math.cos(A.p[2]),n=Math.sin(A.p[2]);for(const f of[-.5,0,.5])for(const g of[-.5,.5]){const x=A.p[0]+c*f*A.len*.9-n*g*wide(A)*.9-B.p[0],y=A.p[1]+n*f*A.len*.9+c*g*wide(A)*.9-B.p[1],C=Math.cos(B.p[2]),D=Math.sin(B.p[2]);if(Math.abs(x*C+y*D)<B.len*.45&&Math.abs(y*C-x*D)<wide(B)*.45)return true}return false};
  for(const[i,t,ride]of[[8,0,0],[4,6,1],[11,14,3],[11,18,5],[0,9,2]]){const{V}=town(i,t,ride);let hit=0,n=0;const still=V.map(()=>0),way=V.map(v=>v.way);
    for(let s=0;s<30*90;s++){drive(V,1/30,[],null);if(s%10)continue;for(let a=0;a<V.length;a++){still[a]=V[a].now<.02?still[a]+1/3:0;assert.ok(still[a]<16,`town ${i}: ${V[a].k} stands ${still[a].toFixed(0)} s`);for(let b=a+1;b<V.length;b++){n++;if(inside(V[a],V[b])||inside(V[b],V[a]))hit++}}}
    assert.ok(hit/n<.002,`town ${i}: ${hit} of ${n}`);V.forEach((v,j)=>assert.ok(v.way-way[j]>.35*90*v.f,`town ${i}: ${v.k} moves on`))}
});
test("a vehicle waits for people in front of it, but not for ever, and for its rider who talks",()=>{
  const{V}=town(8,0,0),v=V[0];for(let s=0;s<60;s++)drive([v],1/30,[],null);const at=()=>[{},v.p[0]+Math.cos(v.p[2])*(v.len/2+.2),v.p[1]+Math.sin(v.p[2])*(v.len/2+.2),0,1],one=at(),w0=v.way;for(let s=0;s<45;s++)drive([v],1/30,[one],null);
  assert.ok(v.now<.02&&v.way-w0<.25,"it waits");for(let s=0;s<150;s++)drive([v],1/30,[one],null);assert.ok(v.way-w0>.3,"and drives on after a while");
  for(let s=0;s<60;s++)drive([v],1/30,[],x=>x===v);assert.equal(v.now,0);
});
