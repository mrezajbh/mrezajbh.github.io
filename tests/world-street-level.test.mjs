import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {streetLens,siteLens,eyeOffset,eyeBlend,eyeZ,elevation,optics,steer,slide} from '../src/world/foot.js';
import {finishes} from '../src/world/finish.js';
import {construction} from '../src/world/buildings.js';
import {MODELV} from '../src/world/shaders.js';
import {SURFACE} from '../src/world/materials.js';
import {cameraPose,visits} from '../assets/js/game/site-visit.js';
import * as D from '../assets/js/game/hud.js';
import {esc} from '../assets/js/game/fmt.js';

const read=path=>readFileSync(new URL('../'+path,import.meta.url));
const data=gunzipSync(read('assets/models/denmark-2.bin'));
const {map}=JSON.parse(data.subarray(4,4+data.readUInt32LE(0)));
function checkPose(p){
  const {x,y,z,eye}=p.deck;
  const [dx,dy]=eyeOffset(p);
  assert.ok([p.el,p.az,x,y,z,eye].every(Number.isFinite));
  assert.ok(Math.hypot(p.x+dx-x,p.y+dy-y)<1e-8);
  assert.equal(eyeZ(x,y,p.deck,()=>-1),z+eye);
  assert.equal(eyeBlend(p.d),1);
  assert.deepEqual(cameraPose({lens:p},true),cameraPose({lens:p},false));
}

test('the camera turns about its feet in every street and quay, including early settlements',()=>{
  for(const t of map.towns){
    for(const n of [1,Math.ceil(t.b.length/2),t.b.length]){
      const p=streetLens(t,n);
      checkPose(p);
      const {x,y}=p.deck;
      // Leave space between the eye and the facades in every orientation.
      const distance=Math.min(...t.b.slice(0,n).map(([X,Y])=>Math.hypot(x-X/100,y-Y/100)));
      assert.ok(distance>1.3);
      for(const delta of [30,-180,360]){
        steer(p,delta,delta);
        checkPose(p);
        assert.ok(p.el>=-67&&p.el<=74);
      }
    }
    if(t.kai?.p)checkPose(siteLens(t,{kind:'harbour'}));
  }
});

test('street camera widens the view, clears the ground and preserves aerial orbit controls',()=>{
  assert.equal(elevation(1),0);
  assert.equal(elevation(330),53);
  assert.equal(optics(40,false).fov,27);
  assert.ok(optics(1,true).fov>optics(1,false).fov);
  assert.ok(optics(.36,false).near<.02);
  const p={az:0,el:26,d:40,x:0,y:0};
  steer(p,90,-40);
  assert.deepEqual([p.x,p.y,p.el],[0,0,22]);
  p.d=.88;
  slide(p,0,50,640);
  assert.ok(p.x>0&&Math.abs(p.y)<1e-10);
  const deck={x:0,y:0,z:5,eye:.2};
  assert.ok(eyeZ(1,0,deck,()=>1)<5.2);
  assert.ok(Math.abs(eyeZ(4,0,deck,()=>1)-eyeZ(4,0,null,()=>1))<1e-10);
});

test('market, operating plant, construction, open sea and crew visits have stable lenses',()=>{
  const p={x:40,y:18,z:1,s:.87,a:1.75};
  const shots=[{kind:'market'},{kind:'coal'},{kind:'wind',state:'building'},{kind:'sea'},{kind:'sea',state:'building'}]
    .map(s=>siteLens(null,s,p,[0,1.3,.52]));
  shots.push(siteLens(null,{kind:'crew',x:10,y:15,z:1}));
  shots.forEach(checkPose);
  assert.equal(new Set(shots.map(s=>s.x)).size,shots.length);
  assert.match(MODELV,/g\*=smoothstep\(iP\.z,iP\.z\+.*iBuild\);\s*vCut=-1\.;/);
});

test('offshore crew and crane stay in view at the wider construction stop',()=>{
  const site={plant:{x:4,y:3,z:0,s:1,a:2},kind:'sea',sea:true,state:'building',job:{progress:.5},r:1,height:5};
  const cur=siteLens(null,site,site.plant),parts=[];
  let workers=0;
  construction({sites:[site],cur,T:2,era:17,small:true,still:false,emit:m=>parts.push(m),worker:()=>workers++});
  for(const name of ['siteMast','siteBarge','siteWire','siteBoom','siteSpool'])assert.ok(parts.includes(name));
  assert.ok(workers>=2);
});

test('visit mode is local to the picker and available in all editions with a 3D map',()=>{
  for(const [lang,title] of [['en','Street level'],['da','Gadeplan'],['ar','مستوى الشارع']]){
    const tour=visits({lang,D,AREA:['Quay'],PLANT:{},DISTRICTS:[],esc});
    const hooks={locations:()=>[]};
    tour.prepare(hooks,[true],0);
    assert.ok(!tour.show().includes('visitview'));
    tour.prepare({...hooks,eyeStop:()=>streetLens(map.towns[0])},[true],0);
    assert.ok(tour.show().includes(title));
    assert.match(tour.show(),/visitview:1[^>]*aria-pressed="true"/);
    assert.equal(tour.stop(0).kind,'walk');
    checkPose(tour.stop(0).lens);
    tour.view(0);
    assert.deepEqual(tour.stop(0),{kind:'streets',town:0});
    assert.match(tour.show(),/visitview:0[^>]*aria-pressed="true"/);
    tour.view(1);
    assert.ok(tour.stop(0).lens);
    assert.match(read((lang==='en'?'':lang+'/')+'assets/js/game/play.js').toString(),/visitview\(v\).*tour.view/);
  }
});

test('packed surface tags preserve authored channels and classify glass, tyres, steel and cargo',()=>{
  const models={car:{i:[0,5]},boxes:{i:[5,1]},coal:{i:[6,2]},cloud:{i:[8,1]}};
  const K=new Uint8Array([0,0,0,0,13,0,0,0,0]);
  const A={'m.I':[0,1,2,3,4,5,6,7,8],'m.P':[],'m.K':K,'m.C':[32,34,11,0,0,0,9,24,11]};
  for(let i=0;i<2;i++){
    finishes({models},A);
    assert.deepEqual([...K],[24,25,26,23,13,32,28,24,0]);
  }
});

test('the optional material sheets and sky are local, correctly sized and budgeted together',()=>{
  const source=read('src/world/index.js').toString();
  let bytes=0;
  for(const name of ['colour','relief','sky']){
    const path='img/game/world/'+name+'.webp',b=read('assets/'+path);
    assert.ok(source.includes(path));
    const header=b.toString('ascii',8,16);
    assert.match(header,/^WEBPVP8[ X]$/);
    const size=i=>header.endsWith('X')?b.readUIntLE(24+i*3,3)+1:b.readUInt16LE(26+i*2)&16383;
    assert.equal(size(0),2048);
    assert.equal(size(1),name==='sky'?512:2048);
    bytes+=b.length;
  }
  assert.ok(bytes<1300000);
  assert.match(SURFACE,/textureGrad\(uRelief/);
  assert.match(SURFACE,/textureGrad\(uColour/);
  assert.match(SURFACE,/if\(uScans</);
});
