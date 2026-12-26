// The harbours of the 3D map (src/world/port.js and the places in the packed map): the quay stands at the sea, nothing stands on something else, and the ships keep off the shore.
import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";import {gunzipSync} from "node:zlib";
import {harbour,place,berths,berthOf,dockers,shipOf,TILE} from "../src/world/port.js";import {rand} from "../src/world/town.js";
// the packed map: plan and ground (read as in src/world/index.js)
const raw=gunzipSync(readFileSync(new URL("../assets/models/denmark-2.bin",import.meta.url))),hl=raw.readUInt32LE(0),H=JSON.parse(raw.subarray(4,4+hl).toString()),M=H.map,A={};
{let off=4+hl;for(const a of H.arrays){const n=a.len;if(a.k==="i"){const o=new Uint16Array(n);let s=0;for(let i=0;i<n;i++){const v=raw[off+i]|raw[off+n+i]<<8|raw[off+2*n+i]<<16;s+=v>>>1^-(v&1);o[i]=s}off+=3*n;A[a.n]=o;continue}
  const by=a.k==="s"?2:1,o=new(a.k==="s"?Int16Array:a.k==="b"?Int8Array:Uint8Array)(n*a.c);for(let c=0;c<a.c;c++){let s=0;for(let i=0;i<n;i++){const v=by===2?raw[off+i]|raw[off+n+i]<<8:raw[off+i];s+=v>>>1^-(v&1);o[i*a.c+c]=s}off+=n*by}A[a.n]=o}assert.equal(off,raw.length)}
const cells=new Map(),near=(x,y)=>Math.floor(x/2)*1e4+Math.floor(y/2);
for(const q of["dk","nb"]){const P=A[q+".P"],I=A[q+".I"],S=[450/32767,450/32767,8/32767];for(let t=0;t<I.length;t+=3){const p=[0,1,2].map(j=>[0,1,2].map(k=>P[3*I[t+j]+k]*S[k])),X=p.map(v=>v[0]),Y=p.map(v=>v[1]);for(let x=Math.floor(Math.min(...X)/2);x<=Math.floor(Math.max(...X)/2);x++)for(let y=Math.floor(Math.min(...Y)/2);y<=Math.floor(Math.max(...Y)/2);y++){const k=x*1e4+y;(cells.get(k)||cells.set(k,[]).get(k)).push(p)}}}
// height of the ground, or null at sea
const ground=(x,y)=>{for(const[a,b,c]of cells.get(near(x,y))||[]){const D=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(!D)continue;const l=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/D,m=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/D,n=1-l-m;if(l>=0&&m>=0&&n>=0)return l*a[2]+m*b[2]+n*c[2]}return null};
const T=M.towns,ports=T.map((t,i)=>[t,i]).filter(([t])=>t.kai),grid=(x0,x1,y0,y1,d,f)=>{for(let x=x0;x<=x1+1e-9;x+=d)for(let y=y0;y<=y1+1e-9;y+=d)f(x,y)};
const area=o=>({age:3,k:{},ride:2,rail:1,cars:1,hearth:.3,hearthd:.32,stack:1,stackd:.12,net:"",burn:{},...o});

test("ten towns at the sea have a harbour, and no old quay is left",()=>{
  assert.deepEqual(ports.map(([t])=>t.id),["aalborg","aarhus","esbjerg","kolding","sonderborg","odense","kalundborg","nykobing","copenhagen","ronne"]);for(const t of T)for(const k of["quay","moor","crane","ware","store","jetty","front"])assert.equal(t[k],undefined);
});
test("water lies in front of the whole quay, land behind it, and the ground under it stays below its top",()=>{
  for(const[t]of ports){const K=t.kai,h=K.L*TILE/2,d=K.D*TILE;let dry=0,n=0;grid(-h,h,-1.15,-.1,.15,(x,y)=>assert.equal(ground(...place(K,x,y)),null,`${t.id}: land in front at ${x.toFixed(1)}, ${y.toFixed(1)}`));
    grid(-h+.05,h-.05,d+.05,d+.25,.1,(x,y)=>{n++;if(ground(...place(K,x,y))!==null)dry++});assert.ok(dry/n>.85,`${t.id}: ${(dry/n).toFixed(2)} of the back on land`);
    grid(-h,h,0,d,.1,(x,y)=>{const g=ground(...place(K,x,y));assert.ok(g===null||g<K.p[2]/100+.03,`${t.id}: the ground looks out, ${g}`)})}
});
test("no quay stands on houses, roads or railways",()=>{
  for(const[t]of ports){const K=t.kai,h=K.L*TILE/2,d=K.D*TILE,inside=(X,Y,m)=>{const x=X-K.p[0]/100,y=Y-K.p[1]/100,c=Math.cos(K.a/1000),s=Math.sin(K.a/1000),u=x*c+y*s,v=-x*s+y*c;return Math.abs(u)<h-m&&v>m&&v<d-m};
    for(const o of T){const c=Math.cos(o.a/1000),s=Math.sin(o.a/1000);for(const b of o.b)for(const[e,x,y]of[[0,-1,-1],[1,1,-1],[2,1,1],[3,-1,1]])if(b[4]>>e&1)grid(.1,1.5,.1,1.5,.2,(u,v)=>{const p=u*x,q=v*y;assert.ok(!inside(b[0]/100+p*c-q*s,b[1]/100+p*s+q*c,.06),`${t.id}: on a block of ${o.id}`)})}
    for(const w of M.ways)for(const p of w.p)assert.ok(!inside(p[0]/100,p[1]/100,-.25),`${t.id}: on the way ${w.a} to ${w.b}`)}
});
test("ships keep off the shore on their whole way and end at the free berth",()=>{
  assert.equal(M.port.length,9);
  for(const q of M.port){const K=T[q.t].kai,P=q.p.map(p=>[p[0]/100,p[1]/100]),b=berthOf(K);assert.ok(Math.hypot(P[0][0]-b[0],P[0][1]-b[1])<.1,`${q.t}: begins at the berth`);
    for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]),n=Math.ceil(l/.3);for(let j=0;j<=n;j++){const x=P[i-1][0]+(P[i][0]-P[i-1][0])*j/n,y=P[i-1][1]+(P[i][1]-P[i-1][1])*j/n;for(const[u,v]of[[0,0],[.2,0],[-.2,0],[0,.2],[0,-.2]])assert.equal(ground(x+u,y+v),null,`${T[q.t].id}: shore at ${x.toFixed(1)}, ${y.toFixed(1)}`)}}}
});
test("in every time everything has its own place on the quay",()=>{
  // half length and half width of the things, as they are drawn at size 1
  const S={ware:[.60,.42],crane1:[.14,.12],crane2:[.37,.33],boxes:[.50,.31],goods:[.48,.24],coalheap:[.60,.35],tanks:[.76,.58],oiltanks:[.76,.58],greentanks:[.70,.46],windparts:[.82,.42],cart:[.21,.06],lorry:[.20,.06],floodlight:[.02,.02]};
  for(const[t,i]of ports)for(let d=0;d<20;d++)for(const o of[{},{k:{coal:[1,1,0]},hearthd:.66},{k:{sea:[1],efuel:[1,1,0]},ride:5},{age:0,ride:0,stack:0}]){
    const K=t.kai,h=K.L*TILE/2,L=[],keys=new Set(),v=area({age:Math.min(6,1+(d>>1)),...o});harbour(t,v,{t:d,green:o.ride===5?.5:0},i,(key,m,x,y,z,s,a)=>{assert.ok(!keys.has(key),`${key} twice`);keys.add(key);for(const q of[x,y,z,s,a])assert.ok(Number.isFinite(q),key);L.push([m,x,y,s])},rand,false);
    if(!v.age){assert.ok(L.some(q=>q[0]==="jetty")&&!L.some(q=>q[0]==="kai"));continue}
    assert.equal(L.filter(q=>q[0]==="kai").length,K.L);assert.equal(L.filter(q=>q[0]==="apron"&&q[3]===1).length,K.L*(K.D-1));
    const c=Math.cos(K.a/1000),s=Math.sin(K.a/1000),on=L.filter(q=>S[q[0]]).map(([m,x,y,k])=>{const X=x-K.p[0]/100,Y=y-K.p[1]/100;return[m,X*c+Y*s,-X*s+Y*c,S[m][0]*k,S[m][1]*k]});assert.ok(on.length>4);
    for(const[m,x,y,a,b]of on)assert.ok(Math.abs(x)+a<h+.12&&y-b>-.05&&y+b<K.D*TILE+.12,`${t.id} ${d}: ${m} reaches over the edge (${x.toFixed(2)}, ${y.toFixed(2)})`);
    for(let p=0;p<on.length;p++)for(let q=0;q<p;q++){const[m,x,y,a,b]=on[p],[n,X,Y,A1,B1]=on[q];assert.ok(Math.abs(x-X)>a+A1-.07||Math.abs(y-Y)>b+B1-.07,`${t.id} ${d}: ${m} stands on ${n} (${x.toFixed(2)}, ${y.toFixed(2)} and ${X.toFixed(2)}, ${Y.toFixed(2)})`)}
    const what=new Set(on.map(q=>q[0]));assert.equal(what.has("coalheap"),!!o.k?.coal,`${t.id} ${d}: coal`);if(d>12&&K.L>3)assert.equal(what.has("windparts"),!!o.k?.sea,`${t.id} ${d}: parts of wind turbines`);if(o.ride===5)assert.ok((what.has("greentanks")||K.L<4)&&!what.has("tanks")&&!what.has("oiltanks"),`${t.id} ${d}: tanks`);if(d<12)assert.ok(!what.has("boxes")&&!what.has("crane2"));
    for(const w of dockers(t,v,i,d,rand,false))assert.ok(Math.abs((w.at[0]-K.p[0]/100)*c+(w.at[1]-K.p[1]/100)*s)<h)}
});
test("the ship that stays leaves room for the one that comes",()=>{for(const[t]of ports){const B=berths(t.kai);assert.equal(B.length,t.kai.L>5?2:1);if(B.length>1)assert.ok(Math.abs(B[0]-B[1])>3)}});
test("no containers before the 1970s, no sails after 1880, green ships only with fuel from wind and sun",()=>{for(let t=0;t<21;t++)for(let r=.02;r<1;r+=.07){const m=shipOf(t,r,0);assert.ok(t<12?m!=="cargo":m==="cargo");assert.equal(m==="sailship",t<3);assert.equal(shipOf(t,r,1),t<12?m:"greenship")}});
