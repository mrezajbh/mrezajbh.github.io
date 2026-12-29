import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {chapters,cameraBetween,frameAt} from '../assets/js/plant-tour.js';

const file=name=>new URL('../'+name,import.meta.url);
test('all tour cameras land on their still positions and point to existing research stops',()=>{
  assert.deepEqual(chapters.map(c=>c[0]),['overview','wind','solar','hydrogen','fuel']);
  const pages=['','da/','ar/'].map(folder=>readFileSync(file(folder+'index.html'),'utf8'));
  chapters.forEach(([key,pose,stop],i)=>{
    assert.deepEqual(frameAt(i),pose);
    for(const html of pages)assert.ok(html.includes('data-k="'+stop+'"'),stop);
    for(const mode of ['day','night']){
      const path=(i?'tour-'+key+'-':'')+mode+'.webp';
      assert.ok(existsSync(file('assets/img/plant/'+path)),path);
    }
  });
  assert.deepEqual(frameAt(-1),chapters[0][1]);
  assert.deepEqual(frameAt(100),chapters.at(-1)[1]);
});

test('scrubbing is reversible, continuous and always above the floor',()=>{
  for(let i=1;i<chapters.length;i++){
    const a=chapters[i-1][1],b=chapters[i][1];
    for(let n=0;n<=100;n++){
      const p=frameAt(i-1+n/100),q=cameraBetween(b,a,1-n/100);
      assert.ok(p.every((v,k)=>Number.isFinite(v)&&Math.abs(v-q[k])<1e-8));
      assert.ok(p[2]>0 && p[3]>=Math.min(a[3],b[3])-.0001 && p[5]>0 && p[5]<68);
    }
  }
});

test('camera returns via the short arc after the visitor orbits beyond 180 degrees',()=>{
  const a=[0,0,1,20,179,25],b=[0,0,1,20,-179,25];
  assert.equal(cameraBetween(a,b,.5)[4],180);
  assert.deepEqual(cameraBetween(a,b,1),b);
  assert.deepEqual(cameraBetween(a,b,0),a);
});
