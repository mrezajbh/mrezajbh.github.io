import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';

const read=(path,encoding)=>readFileSync(new URL('../'+path,import.meta.url),encoding);
const source=read('src/plant.js','utf8');

// Check the frame itself and its alpha channel, including lossless encodings.
function plate(name,width=1600){
  const b=read('assets/img/plant/'+name+'.webp'),size=[width,width*7/10];
  assert.equal(b.toString('ascii',0,4)+b.toString('ascii',8,12),'RIFFWEBP',name);
  assert.equal(b.readUInt32LE(4)+8,b.length,name);
  const chunks=new Map();
  for(let i=12;i<b.length;){
    const n=b.readUInt32LE(i+4);
    assert.ok(i+8+n<=b.length,name);
    chunks.set(b.toString('ascii',i,i+4),b.subarray(i+8,i+8+n));
    i+=8+n+(n&1);
  }
  const canvas=chunks.get('VP8X'),lossless=chunks.get('VP8L');
  if(canvas){
    assert.ok(canvas[0]&0x10,name+' must declare alpha');
    assert.deepEqual([canvas.readUIntLE(4,3)+1,canvas.readUIntLE(7,3)+1],size,name);
  }
  if(lossless){
    const bits=lossless.readUInt32LE(1);
    assert.ok(bits&0x10000000,name+' needs transparency');
    assert.deepEqual([(bits&0x3fff)+1,((bits>>>14)&0x3fff)+1],size,name);
  }else{
    const frame=chunks.get('VP8 ');
    assert.ok(canvas&&frame&&chunks.get('ALPH')?.length,name+' needs a frame with alpha');
    assert.deepEqual([frame.readUInt16LE(6)&0x3fff,frame.readUInt16LE(8)&0x3fff],size,name);
  }
}

for(const light of ['day','night']){
  test('plant overview keeps both transparent sizes at '+light,()=>{
    plate(light);plate(light+'-800',800);
  });
  test('plant close-ups keep the transparent 10:7 frame at '+light,()=>{
    for(const view of ['wind','solar','hydrogen','fuel'])plate('tour-'+view+'-'+light);
  });
}

test('the overview retains the original wind and solar installation and camera',()=>{
  assert.match(source,/asset\(["']models\/plant-2\.bin["']\)/);
  const data=gunzipSync(read('assets/models/plant-2.bin'));
  const {parts}=JSON.parse(data.toString('utf8',4,4+data.readUInt32LE(0)));
  const copies=k=>parts.find(p=>p.k===k).c[1];
  assert.deepEqual(['tower_land','tower_sea','rotor','pv'].map(copies),[3,4,7,15]);
  const home=source.match(/\bHOME\s*=\s*\{[^}]+\}/)[0];
  assert.deepEqual(home.match(/-?[\d.]+/g).map(Number),[-.15,-.35,.35,74.5,-30,33]);
});

test('all three viewers ship the current shaders and the live camera presentation hook',()=>{
  const compact=s=>s.replace(/\s+/g,'');
  const shaders=[...source.matchAll(/const\s+(COMMON|SKINS|SOLID)\s*=\s*`([^`]+)`/g)];
  assert.equal(shaders.length,3);
  for(const lang of ['','da/','ar/']){
    const path=lang+'assets/js/plant.js',js=compact(read(path,'utf8'));
    for(const [,name,body] of shaders)assert.ok(js.includes(compact(body)),path+' needs the current '+name+' shader');
    assert.ok(js.includes('models/plant-2.bin'),path);
    assert.ok(js.includes('present:')&&js.includes('.userData.presenting='),path);
  }
});
