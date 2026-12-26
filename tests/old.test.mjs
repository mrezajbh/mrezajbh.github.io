// The old map of the game by the clock (src/world/old.js, functions OLD, wash and veil in src/world/shaders.js): what does not belong to the player yet lies on paper, and the drawings lie on its sea.
import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";import {gunzipSync} from "node:zlib";
import {DRAWN,PICTURES} from "../src/world/old.js";import * as S from "../src/world/shaders.js";
const file=p=>readFileSync(new URL("../"+p,import.meta.url));
// the packed map: points and triangles of the land, Denmark and its neighbours (read as in src/world/index.js)
const raw=gunzipSync(file("assets/models/denmark-2.bin")),hl=raw.readUInt32LE(0),H=JSON.parse(raw.subarray(4,4+hl).toString()),A={};
{let off=4+hl;for(const a of H.arrays){const n=a.len;if(a.k==="i"){const o=new Uint16Array(n);let s=0;for(let i=0;i<n;i++){const v=raw[off+i]|raw[off+n+i]<<8|raw[off+2*n+i]<<16;s+=v>>>1^-(v&1);o[i]=s}off+=3*n;A[a.n]=o;continue}
  const by=a.k==="s"?2:1,o=new(a.k==="s"?Int16Array:a.k==="b"?Int8Array:Uint8Array)(n*a.c);for(let c=0;c<a.c;c++){let s=0;for(let i=0;i<n;i++){const v=by===2?raw[off+i]|raw[off+n+i]<<8:raw[off+i];s+=v>>>1^-(v&1);o[i*a.c+c]=s}off+=n*by}A[a.n]=o}}
const k=450/32767,land=(x,y)=>{for(const q of["dk","nb"]){const P=A[q+".P"],I=A[q+".I"];for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ax=P[a]*k,ay=P[a+1]*k,bx=P[b]*k,by=P[b+1]*k,cx=P[c]*k,cy=P[c+1]*k,D=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(!D)continue;
  const l=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/D,m=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/D;if(l>=0&&m>=0&&l+m<=1)return q}}return""};

test("every drawing lies on the sea, away from the coasts, and none on another",()=>{
  for(const[x,y,h,n]of DRAWN)for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)assert.equal(land(x+i*h*.235,y+j*h*.235),"",`${PICTURES[Math.abs(n)-1]} at ${x}, ${y}: land at ${i}, ${j}`);
  DRAWN.forEach(([x,y,h],i)=>{for(const[u,v,g]of DRAWN.slice(i+1))assert.ok(Math.max(Math.abs(x-u),Math.abs(y-v))>h+g,`${x}, ${y} and ${u}, ${v}`)});
  const F=H.map.frame.map(v=>v/100);for(const[x,y,h]of DRAWN)assert.ok(x+h<F[0]||x-h>F[2]||y+h<F[1]||y-h>F[3],"on the small map of Bornholm");
});
test("there is one compass rose, never turned: north is up on this map",()=>{
  const R=DRAWN.filter(d=>Math.abs(d[3])===1);assert.equal(R.length,1);assert.equal(R[0][3],1);assert.ok(DRAWN.every(d=>Number.isInteger(d[3])&&d[3]&&Math.abs(d[3])<=PICTURES.length));
  // Aalborg lies north of Odense, Copenhagen east of it
  const T=Object.fromEntries(H.map.towns.map(t=>[t.id,t.c]));assert.ok(T.aalborg[1]>T.odense[1]);assert.ok(T.copenhagen[0]>T.odense[0]);
});
test("the picture has four cells side by side",()=>{
  const w=file("assets/img/game/world/old.webp");assert.equal(w.toString("latin1",8,12),"WEBP");assert.equal(w.toString("latin1",12,16),"VP8 ");const W=w.readUInt16LE(26)&16383,h=w.readUInt16LE(28)&16383;assert.equal(W,h*PICTURES.length);
  const a=file("assets/img/game/world/old.avif"),i=a.indexOf("ispe");assert.deepEqual([a.readUInt32BE(i+8),a.readUInt32BE(i+12)],[W,h]);assert.ok(a.length<4e4);
});
test("land, sea and what stands on them use the same old map, and it goes away when every town has joined",()=>{
  for(const n of["LANDF","SEAF","MODELF","FOLKF","PLOTF","WAYF"])assert.match(S[n],/out1\(|veil\(/,n);assert.match(S.SEAF,new RegExp(`INKS\\[${DRAWN.length}\\]`));for(const[x,y,h,n]of DRAWN)assert.ok(S.SEAF.includes(`vec4(${[x,y,h,n].map(v=>v.toFixed(1))})`));
  assert.match(S.HEAD,/float out1\(vec2 p\)\{if\(uOld<=0\.\)return 0\.;/);assert.match(file("src/world/index.js").toString(),/oldGoal=J\.every\?\.\(x=>x\)\?0:1/);
});
