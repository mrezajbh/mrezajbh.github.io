import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {campus} from '../src/plant-campus.js';

const data=gunzipSync(readFileSync(new URL('../assets/models/plant-2.bin',import.meta.url)));
const header=JSON.parse(data.toString('utf8',4,4+data.readUInt32LE(0)));
const model=structuredClone(header);
const {extension,water}=campus(model);
const [platform,storage,compute,cooling,harbor,crew]=extension;
const parts={platform,storage,compute,cooling,harbor,crew,water};
const stops={platform:'site',storage:'power',compute:'power',cooling:'hx',harbor:'fuel',crew:'pem',water:'site'};
const near=(a,b)=>Math.abs(a-b)<.001;

function bounds({P},include=()=>true){
  const lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x);
  for(let i=0;i<P.length;i+=3){
    const x=P[i]*header.sc,y=P[i+1]*header.sc,z=P[i+2]*header.sc;
    if(!include(x,y,z))continue;
    lo[0]=Math.min(lo[0],x);lo[1]=Math.min(lo[1],y);lo[2]=Math.min(lo[2],z);
    hi[0]=Math.max(hi[0],x);hi[1]=Math.max(hi[1],y);hi[2]=Math.max(hi[2],z);
  }
  assert.ok(lo.every(Number.isFinite),'No vertices in the expected area');
  return {lo,hi};
}

test('campus preserves the packed plant and appends valid materials',()=>{
  assert.equal(extension.length,6);
  assert.deepEqual({...model,pal:model.pal.slice(0,header.pal.length)},header);
  const extra=model.pal.slice(header.pal.length);
  assert.ok(extra.some(m=>m.cls==='glow'));
  for(const material of extra){
    assert.ok(['solid','glow'].includes(material.cls));
    assert.equal(material.col.length,3);
    assert.ok([...material.col,material.metal,material.rough].every(v=>v>=0&&v<=1));
  }
});

for(const [name,{P,N,M,D,L}] of Object.entries(parts)){
  test(name+' has complete triangles, matching normals and valid lighting and stop attributes',()=>{
    const count=P.length/3,stop=header.stn.indexOf(stops[name]);
    assert.ok(stop>=0);
    assert.ok(P instanceof Float32Array&&P.length>0&&P.length%9===0&&P.every(Number.isFinite));
    assert.ok(N instanceof Int8Array&&N.length===count*2);
    assert.ok(M instanceof Uint16Array&&M.length===count*2);
    for(const light of [D,L])assert.ok(light instanceof Uint8Array&&light.length===P.length&&light.some(v=>v>0));
    assert.notDeepEqual(D,L);
    for(let i=0,j=0;i<P.length;i+=9,j+=6){
      assert.ok(model.pal[M[j]]&&M[j]===M[j+2]&&M[j]===M[j+4],'material must be constant across a triangle');
      assert.ok(M[j+1]===stop&&M[j+3]===stop&&M[j+5]===stop,'incorrect stop assignment');
      // Decode the octahedral normal used by the plant shader and check it
      // against the winding of the triangle after conversion to Float32.
      const a=P[i+3]-P[i],b=P[i+4]-P[i+1],c=P[i+5]-P[i+2];
      const d=P[i+6]-P[i],e=P[i+7]-P[i+1],f=P[i+8]-P[i+2];
      const nx=b*f-c*e,ny=c*d-a*f,nz=a*e-b*d;
      const area=Math.hypot(nx,ny,nz);
      assert.ok(area>0,'collapsed triangle');
      let x=N[j]/127,y=N[j+1]/127;
      const z=1-Math.abs(x)-Math.abs(y);
      if(z<0)[x,y]=[(1-Math.abs(y))*(x<0?-1:1),(1-Math.abs(x))*(y<0?-1:1)];
      assert.ok((nx*x+ny*y+nz*z)>.999*area*Math.hypot(x,y,z),'normal does not follow the face');
    }
  });
}

test('storage and compute fit the eastern platform, with the coolers on the roof',()=>{
  const base=bounds(platform),yard=bounds(storage),hall=bounds(compute),roof=bounds(cooling);
  assert.ok(near(base.lo[2],header.zb));
  for(const {lo,hi} of [yard,hall,roof]){
    assert.ok(lo[0]>=header.box[2]&&hi[0]<=base.hi[0]);
    assert.ok(lo[1]>=header.box[1]&&hi[1]<=base.hi[1]);
    assert.ok(hi[0]-lo[0]>2&&hi[1]-lo[1]>2);
  }
  assert.ok(near(yard.lo[2],0)&&near(hall.lo[2],0));
  assert.ok(hall.hi[1]<yard.lo[1]);
  assert.ok(near(hall.hi[2],roof.lo[2])&&roof.hi[2]>hall.hi[2]);
  // Match supply and return by their actual roof penetrations, without
  // fixing their coordinates or the number of segments around each pipe.
  const ports=({P,M})=>{
    const points=new Map();
    for(let i=0;i<P.length;i+=3)if(near(P[i+2]*header.sc,roof.lo[2])){
      const xy=[P[i],P[i+1]].map(v=>Math.round(v*header.sc*1000)).join(',');
      const color=model.pal[M[i/3*2]].col.join(',');
      points.set(xy+' '+color,color);
    }
    return points;
  };
  const inside=ports(compute),outside=ports(cooling);
  const joined=new Set([...inside.keys()].filter(k=>outside.has(k)).map(k=>inside.get(k)));
  assert.ok(joined.size>=2,'both coolant lines must meet the rooftop equipment');
});

test('the three hulls cross the waterline in separate berths within the new basin',()=>{
  const sea=bounds(water),dock=bounds(harbor),base=bounds(platform);
  assert.ok(near(sea.lo[2],header.zs)&&near(sea.hi[2],header.zs));
  assert.ok(near(sea.hi[1],header.box[1]));
  assert.ok(Math.abs(sea.lo[1]-base.lo[1])<.01);
  assert.ok(near(sea.lo[0],header.box[0])&&near(sea.hi[0],base.hi[0]));
  assert.ok(dock.lo[0]>=sea.lo[0]-.01&&dock.hi[0]<=sea.hi[0]+.01);
  assert.ok(dock.lo[1]>sea.lo[1]&&near(dock.hi[1],sea.hi[1]));
  const berths=[(x,y)=>x<0&&y<-10,(x,y)=>x>1&&y<-10&&y>-12.4,(x,y)=>x>1&&y<-12.4];
  for(const berth of berths){
    const {lo,hi}=bounds(harbor,berth);
    assert.ok(lo[2]<header.zs&&hi[2]>0);
    assert.ok(hi[0]-lo[0]>5&&hi[1]-lo[1]>1);
  }
});
