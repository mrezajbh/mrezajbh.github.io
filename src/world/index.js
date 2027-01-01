// The living map of the game "Mill to Molecule": Denmark as a 3D model with sea, light and weather.
// The land follows the height data (drawn 20 times too high), the towns, plants, lines and ships are drawings of the state of the game.
// Bundled by esbuild into assets/js/game/world.js (see README). Data: assets/models/denmark-2.bin, assets/img/game/world/*.
import {WebGLRenderer,Scene,PerspectiveCamera,Matrix4,Vector2,Vector3,Vector4,BufferGeometry,InstancedBufferGeometry,BufferAttribute,InstancedBufferAttribute,DynamicDrawUsage,RawShaderMaterial,GLSL3,Mesh,LineSegments,Texture,DataTexture,WebGLRenderTarget,DepthTexture,RedFormat,RGFormat,RGBAFormat,FloatType,UnsignedByteType,UnsignedShortType,NearestFilter,LinearFilter,LinearMipmapLinearFilter,RepeatWrapping,LessEqualCompare,LinearSRGBColorSpace,NoColorSpace,CustomBlending,OneFactor,OneMinusSrcAlphaFactor,DoubleSide,FrontSide,Sphere} from "three";
import * as S from "./shaders.js";
import {compose,rand,blocksOf,CARS,WHITE} from "./town.js";
import {prepareTown,districtModels} from "./districts.js";
import {kit} from "./kit.js";
import {figures,sizeOf,walkers,placeOf,anybody,HANDS} from "./folk.js";
import {createCrowd,createHero,STAND,WALK,WORK,CHEER,DIG,WAVE,RIDE,CYCLE} from "./crowd.js";
import {finishes} from "./finish.js";
import {streetLens,siteLens,steer,slide,optics,eyeBlend,eyeOffset,eyeZ,makeWay,elevation as elOf} from "./foot.js";
import {architectureModels,createArchitecture} from "./architecture.js";
import {vehicles,lanesOf,fleetOf,drive,streetBody,wheelPhase} from "./drive.js";
import {bodyOf} from "./transit.js";
import {industryModels,createIndustry,SITES} from "./industry.js";
import {yards,assignCrews,yardModels,construction,buildHeight,locations} from "./buildings.js";
import {ownersOf,writeOwners} from "./owners.js";
import {docks,shipOf,dockers,quayActivity} from "./port.js";
import {flames} from "./plasma.js";
import {things,STATUE} from "./things.js";
import {seasonOf,SUMMER} from "./season.js";
import {createRealm,createRoutes,RW,RH} from "./realm.js";
import {createRise} from "./rise.js";
import {createOcclusion} from "./occlusion.js";
import {createReflections} from "./reflections.js";
import {PLANT,wakeOf,writeSites} from "./effects.js";
const FOUR=[[255,106,43],[115,150,242],[255,228,92],[134,232,204]];      // the colours of the four companies of the main game: you, engineer, treasurer, forester (assets/js/game/four)
const asset=p=>new URL("../../"+p,import.meta.url).href;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};

async function readMap(){
  const r=await fetch(asset("models/denmark-2.bin"));if(!r.ok||!r.body)throw new Error("map "+r.status);
  const buf=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),hl=new DataView(buf).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),A={};let off=4+hl,t0=performance.now();
  const rest=async()=>{if(performance.now()-t0>9){await new Promise(f=>setTimeout(f));t0=performance.now()}};     // unpacked in short turns, so that the page stays quick meanwhile
  for(const a of H.arrays){await rest();const n=a.len,by=a.k==="i"?3:a.k==="s"?2:1;
    if(a.k==="i"){const x=new Uint8Array(buf,off,n),y=new Uint8Array(buf,off+n,n),z=new Uint8Array(buf,off+2*n,n),o=new Uint16Array(n);off+=3*n;let s=0;for(let i=0;i<n;i++){const v=x[i]|y[i]<<8|z[i]<<16;s+=v>>>1^-(v&1);o[i]=s}A[a.n]=o;continue}
    const o=new(a.k==="s"?Int16Array:a.k==="b"?Int8Array:Uint8Array)(n*a.c);
    for(let c=0;c<a.c;c++){let s=0,j=c;const x=new Uint8Array(buf,off,n),y=by===2?new Uint8Array(buf,off+n,n):null;off+=n*by;for(let i=0;i<n;i++,j+=a.c){const v=y?x[i]|y[i]<<8:x[i];s+=v>>>1^-(v&1);o[j]=s}}
    A[a.n]=o}
  return{H,A};
}
// pictures: AVIF, or WebP where the browser cannot read AVIF
async function picture(name){
  for(const e of["avif","webp"]){try{const im=new Image();im.decoding="async";im.src=asset(`img/game/world/${name}.${e}`);await im.decode();return im}catch(_){}}
  throw new Error("picture "+name);
}
const lin=h=>{const f=i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2);return[f(1),f(3),f(5)]};
// sun by day, moon by night: direction, colours of the light and of the air
const DAY={sun:[-.55,-.50,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.90]},NIGHT={sun:[-.46,-.44,.77],sunC:[.13,.17,.30],sky:[.052,.078,.155],gnd:[.028,.032,.050],haze:[.030,.050,.095]};
// towns seen from afar: how far their picture moves away from the coast (km, east and north), and how much larger it is drawn (found by a search for the place where most of it lies on land)
const SWELL=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]];
const CC=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];                    // the clouds: place and size

export async function createWorld(canvas,o={}){
  const small=!!o.small,[{H,A},mask,base,sea]=await Promise.all([readMap(),picture("mask"),picture("base"),picture("sea")]);{const I=A["m.I"],t=H.models.townhall.i[0]+54;I.fill(I[t],t,t+12);finishes(H,A);const k=kit(H,A);figures(k);things(k);vehicles(k);docks(k);flames(k);districtModels(k);industryModels(k);yardModels(k);architectureModels(k);k.done()}      // (four triangles of the town hall stood out of its roof: they are left out)
  const R=new WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance",stencil:false});R.outputColorSpace=LinearSRGBColorSpace;R.autoClear=true;R.setClearColor(0x9fc4d6,1);R.info.autoReset=true;R.sortObjects=true;
  const gl=R.getContext(),map={...H.map,hub:{}};for(const k in H.models)if(H.models[k].hub)map.hub[k]=H.models[k].hub;map.ccs=[[-118,96],[-150,30],[-96,150]];
  const lamp0=new Float32Array(13),lampK=new Float32Array(13).fill(1),lampG=new Float32Array(13).fill(1);          // the light of each town, and the part of it that burns in this hour
  const v3=a=>new Vector3(...a),U={uQuality:{value:o.high===false?0:1},uT:{value:0},uGo:{value:0},uMix:{value:o.night?1:0},uPx:{value:1},uSun:{value:v3(DAY.sun).normalize()},uSunC:{value:v3(DAY.sunC)},uSkyC:{value:v3(DAY.sky)},uGndC:{value:v3(DAY.gnd)},uHaze:{value:v3(DAY.haze)},uEye:{value:new Vector3()},uFog:{value:new Vector2(300,900)},uShF:{value:new Matrix4()},uShN:{value:new Matrix4()},uShP:{value:new Vector4(1/2048,0,.0009,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:CC.map(()=>new Vector4())},uVP:{value:new Matrix4()},uLight:{value:new Float32Array(14)},uRight:{value:new Vector3()},uUp:{value:new Vector3()},uWind:{value:new Vector2(.94,-.34)},
    uScale:{value:new Vector3(450,450,8)},uBox:{value:new Vector4(-190,-172,200,205)},uBoxS:{value:new Vector4(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uRs:{value:new Vector4()},uTown:{value:map.towns.map(t=>new Vector4(t.c[0]/100,t.c[1]/100,4,0))},uSwell:{value:SWELL.map(v3)},uNear:{value:1},uFrame:{value:new Vector4(...map.frame.map(x=>x/100))},uWay:{value:Array.from({length:15},()=>new Vector4())},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uOld:{value:0},uRealK:{value:1},uYa:{value:new Vector4()},uYb:{value:new Vector2()},uFl:{value:new Vector4(0,0,0,100)},uFk:{value:new Vector2()}};
  U.uStill={value:o.still?1:0};
  const tex=(im,f,mip,gen)=>{const t=new Texture(im);t.format=f;t.flipY=false;t.colorSpace=NoColorSpace;t.minFilter=mip?LinearMipmapLinearFilter:LinearFilter;t.magFilter=LinearFilter;t.generateMipmaps=!!mip;t.anisotropy=small?1:2;t.needsUpdate=true;return t};
  U.uMask={value:tex(mask,RedFormat,true)};U.uBase={value:tex(base,RGBAFormat,true)};U.uSea={value:tex(sea,RedFormat,false)};
  // Begin with the existing analytical surfaces. Only request the texture
  // sheets when the visitor approaches a town. Keep fallback rendering
  // usable on a failed or partial connection and wake still frames on load.
  U.uColour={value:null};U.uRelief={value:null};U.uDome={value:null};
  U.uScans={value:0};U.uSkyReady={value:0};U.uLens={value:new Matrix4()};
  let sheets;
  async function loadSheet(path){
    const im=new Image();im.decoding="async";im.src=asset(path);
    await im.decode();const t=tex(im,RGBAFormat,true);
    t.anisotropy=small?2:4;return t;
  }
  function loadDetail(){
    return sheets??=Promise.all([
      Promise.all([loadSheet("img/game/world/colour.webp"),loadSheet("img/game/world/relief.webp")]).then(([a,b])=>{
        U.uColour.value=a;U.uRelief.value=b;U.uScans.value=1;ask();
      },()=>{}),
      loadSheet("img/game/world/sky.webp").then(t=>{
        t.wrapS=RepeatWrapping;U.uDome.value=t;U.uSkyReady.value=1;ask();
      },()=>{})
    ]);
  }
  const P=new Float32Array(128*4);H.pal.forEach((h,i)=>P.set([...lin(h),1],i*4));const pt=new DataTexture(P,128,1,RGBAFormat,FloatType);pt.needsUpdate=true;U.uPal={value:pt};
  const all=new Sphere(new Vector3(),1e5),scene=new Scene(),cast=new Scene(),mat=(v,f,p={})=>new RawShaderMaterial({glslVersion:GLSL3,uniforms:U,vertexShader:v,fragmentShader:f,...p}),pm={transparent:true,depthWrite:false,blending:CustomBlending,blendSrc:OneFactor,blendDst:OneMinusSrcAlphaFactor};
  const mesh=(g,m,ord=0,C=Mesh,to=scene)=>{g.boundingSphere=all;const x=new C(g,m);x.frustumCulled=false;x.renderOrder=ord;x.matrixAutoUpdate=false;to.add(x);return x};
  // pictures made once: fields, tree tops and noise; waves
  const bake=(f,n)=>{const t=new WebGLRenderTarget(n,n,{format:RGBAFormat,type:UnsignedByteType,minFilter:LinearMipmapLinearFilter,magFilter:LinearFilter,wrapS:RepeatWrapping,wrapT:RepeatWrapping,generateMipmaps:true,depthBuffer:false});t.texture.anisotropy=small?1:2;t.texture.colorSpace=NoColorSpace;const g=new BufferGeometry();g.setAttribute("position",new BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const s=new Scene();mesh(g,mat(S.FULLV,f,{depthTest:false,depthWrite:false,uniforms:{}}),0,Mesh,s);R.setRenderTarget(t);R.render(s,cam);R.setRenderTarget(null);return t.texture};
  const own=(v,f,u)=>mat(v,f,{side:DoubleSide,uniforms:{...U,...u}});
  const cam=new PerspectiveCamera(27,1,1,4000);cam.up.set(0,0,1);
  U.uSurface={value:bake(S.DETAILF,512)};
  const skyGeometry=new BufferGeometry();
  skyGeometry.setAttribute("position",new BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  const dome=mesh(skyGeometry,mat(S.FULLV,S.SKYF,{depthWrite:false,depthTest:false}),-2);
  dome.visible=false;
  U.uTile={value:bake(S.TILEF,1024)};U.uWave={value:bake(S.WAVEF,512)};U.uCrown={value:bake(S.CROWNF,512)};U.uCoast={value:null};U.uHigh={value:null};
  const SW=512,SH=Math.round(512*377/390),selD=new Uint8Array(SW*SH),selT=new DataTexture(selD,SW,SH,RedFormat,UnsignedByteType);selT.minFilter=selT.magFilter=LinearFilter;selT.unpackAlignment=1;selT.needsUpdate=true;U.uSelT={value:selT};
  const AW=1024,AH=990,areaD=new Uint8Array(AW*AH),areaT=new DataTexture(areaD,AW,AH,RedFormat,UnsignedByteType);areaT.minFilter=areaT.magFilter=NearestFilter;areaT.unpackAlignment=1;U.uAreaT={value:areaT};let areaOn=false;
  const realmD=new Uint8Array(RW*RH*2),realmT=new DataTexture(realmD,RW,RH,RGFormat,UnsignedByteType);realmT.minFilter=realmT.magFilter=LinearFilter;realmT.unpackAlignment=1;realmT.needsUpdate=true;U.uRealT={value:realmT};U.uRealG={value:0};U.uOldT={value:new DataTexture(new Uint8Array(4),1,1)};const fourD=new Uint8Array(RW*RH*8),fourT=new DataTexture(fourD,RW,RH*2,RGBAFormat,UnsignedByteType);fourT.minFilter=fourT.magFilter=LinearFilter;fourT.needsUpdate=true;U.uFourT={value:fourT};U.uFour={value:0};U.uFourK={value:1};U.uFourC={value:FOUR.map(c=>new Vector3(...c.map(x=>Math.pow(x/255,2.2)*1.25)))};U.uOldT.value.needsUpdate=true;
  function areaMap(){                                               // which area each point of the map belongs to; drawn once, when it is first needed
    if(areaOn)return;areaOn=true;map.areas.forEach((L,i)=>{for(const p of L)for(let r=0;r<AH;r++){const y=205-(r+.5)/AH*377,X=[];for(let a=0,n=p.length/2,b=n-1;a<n;b=a++){const y0=p[2*b+1]/10,y1=p[2*a+1]/10;if((y0>y)!==(y1>y))X.push((p[2*b]+(p[2*a]-p[2*b])*(y-y0)/(y1-y0))/10)}X.sort((a,b)=>a-b);
      for(let k=0;k+1<X.length;k+=2)for(let c=Math.max(0,Math.ceil((X[k]+190)/390*AW-.5));c<=Math.min(AW-1,Math.floor((X[k+1]+190)/390*AW-.5));c++)areaD[r*AW+c]=i+1}});areaT.needsUpdate=true}
  // ---------- land, coast, sea
  const n16=(a,c)=>new BufferAttribute(a,c,true),i8=(a,c)=>new BufferAttribute(a,c,true);
  const depthM=(def,v,uni)=>new RawShaderMaterial({glslVersion:GLSL3,uniforms:{...U,uVP:DV,...uni},vertexShader:v,fragmentShader:v===S.MODELV?S.MODELDEPTHF:S.DEPTHF,defines:def,side:DoubleSide,colorWrite:false}),DV={value:new Matrix4()};
  const above=new Scene(),shore=[];                          // shore: what changes when the sea rises (rise.js)
  for(const[n,q]of[["dk",0],["nb",1]]){
    const g=new BufferGeometry();g.setIndex(new BufferAttribute(A[n+".I"],1));g.setAttribute("position",n16(A[n+".P"],3));g.setAttribute("aN",i8(A[n+".N"],2));g.setAttribute("aS",n16(A[n+".S"],1));const def=q?{QUIET:1}:{};{const m=mesh(g,mat(S.LANDV,S.LANDF,{defines:def}),1);if(!q)shore.push(m)}mesh(g,mat(S.COASTV,S.COASTF,{depthTest:false,depthWrite:false,side:DoubleSide}),0,Mesh,above);if(!q)mesh(g,depthM({},S.LANDV),0,Mesh,cast);
    // the walls of the coast
    const E=A[n+".E"],p=A[n+".P"],m=E.length/2,W=new Float32Array(m*12),N=new Float32Array(m*12),I=new Uint32Array(m*6),s=[450/32767,450/32767,8/32767];
    for(let e=0;e<m;e++){const a=E[2*e]*3,b=E[2*e+1]*3,x0=p[a]*s[0],y0=p[a+1]*s[1],z0=p[a+2]*s[2],x1=p[b]*s[0],y1=p[b+1]*s[1],z1=p[b+2]*s[2],l=Math.hypot(x1-x0,y1-y0)||1,nx=(y1-y0)/l,ny=(x0-x1)/l;W.set([x0,y0,z0,x1,y1,z1,x1,y1,-.3,x0,y0,-.3],e*12);for(let i=0;i<4;i++)N.set([nx,ny,.12],e*12+i*3);I.set([e*4,e*4+2,e*4+1,e*4,e*4+3,e*4+2],e*6)}
    const w=new BufferGeometry();w.setIndex(new BufferAttribute(I,1));w.setAttribute("position",new BufferAttribute(W,3));w.setAttribute("aW",new BufferAttribute(N,3));const Uw={...U,uScale:{value:new Vector3(1,1,1)}};const cliff=mesh(w,new RawShaderMaterial({glslVersion:GLSL3,uniforms:Uw,vertexShader:S.LANDV.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:S.LANDF,defines:{...def,WALL:1},side:DoubleSide}),1);if(!q)shore.push(cliff);
    if(!q)mesh(w,new RawShaderMaterial({glslVersion:GLSL3,uniforms:{...Uw,uVP:DV},vertexShader:S.LANDV.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:S.DEPTHF,defines:{WALL:1},side:DoubleSide,colorWrite:false}),0,Mesh,cast);
  }
  // all land drawn once from above: where it is and how high, and made soft for the beaches
  let landT=null,landD=null;const dry=(x,y)=>{const w=1024,h=990,B=U.uBox.value;if(!landD){landD=new Uint8Array(w*h*4);R.setRenderTarget(landT);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,landD);R.setRenderTarget(null)}const c=Math.floor((x-B.x)/(B.z-B.x)*w),r=Math.floor((B.w-y)/(B.w-B.y)*h);return c>=0&&r>=0&&c<w&&r<h&&landD[4*(r*w+c)]>127},dryWay=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.3);for(let i=0;i<=n;i++)if(!dry(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true};
  {const to=f=>{const t=new WebGLRenderTarget(1024,990,{format:f,type:UnsignedByteType,minFilter:LinearFilter,magFilter:LinearFilter,depthBuffer:false});t.texture.colorSpace=NoColorSpace;return t},c=to(RGFormat),a=to(RedFormat),b=to(RedFormat),g=new BufferGeometry();g.setAttribute("position",new BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
    const u={uIn:{value:null},uStep:{value:new Vector2()}},s=new Scene();mesh(g,mat(S.FULLV,S.SOFTF,{depthTest:false,depthWrite:false,uniforms:u}),0,Mesh,s);R.setClearColor(0,1);R.setRenderTarget(c);R.clear();R.render(above,cam);for(const[i,t,x,y]of[[c,b,1/1024,0],[b,a,0,1/990]]){u.uIn.value=i.texture;u.uStep.value.set(x,y);R.setRenderTarget(t);R.render(s,cam)}R.setRenderTarget(null);R.setClearColor(0x9fc4d6,1);U.uCoast.value=a.texture;U.uHigh.value=c.texture;landT=c;b.dispose()}
  const mirror=createReflections(R,U,small),composite=createOcclusion(R,small);let water;
  {const g=new BufferGeometry(),r=2600;g.setAttribute("position",new BufferAttribute(new Float32Array([-r,-r,0,r,-r,0,r,r,0,-r,r,0]),3));g.setIndex([0,1,2,0,2,3]);water=mesh(g,mat(S.SEAV,S.SEAF,{uniforms:{...U,...mirror.uniforms}}),2);shore.push(water)}
  // ---------- models that stand on the map many times: one list for each kind
  const MP=n16(A["m.P"],3),MN=i8(A["m.N"],2),MC=new BufferAttribute(A["m.C"],1),MK=new BufferAttribute(A["m.K"],1),MS=n16(A["m.S"],1),MU=new BufferAttribute(A["m.U"],2),MI=A["m.I"];
  const SPIN={indWheel:"2.75",sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},FL=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),COLD=new Set(["snowman","fir"]),mats={};          // what is there only while snow lies
  const matOf=(n,dyn)=>{const k=SPIN[n]?n:FL.has(n)?"float":COLD.has(n)?"cold":dyn?"moves":"solid";return mats[k]||(mats[k]=[k==="solid"?{}:k==="float"?{FLOATS:1}:k==="cold"?{WINTER:1,MOVES:1}:k==="moves"?{MOVES:1}:{ROTOR:SPIN[n],...(n==="wheel"?{WHEEL:1}:n==="indWheel"?{COG:1}:{})}].map(d=>[mat(S.MODELV,S.MODELF,{defines:d,side:DoubleSide}),depthM(d,S.MODELV)])[0])};
  const lists={};
  function list(n,cap,dyn){
    const h=H.models[n],g=new InstancedBufferGeometry();g.setIndex(new BufferAttribute(MI.subarray(h.i[0],h.i[0]+h.i[1]),1));g.setAttribute("position",MP);g.setAttribute("aN",MN);g.setAttribute("aC",MC);g.setAttribute("aK",MK);g.setAttribute("aS",MS);g.setAttribute("aU",MU);
    const at=(k,a,c,norm)=>{const b=new InstancedBufferAttribute(a,c,norm);b.setUsage(DynamicDrawUsage);g.setAttribute(k,b);return b},l={n,cap,g,cut:at("iBuild",new Float32Array(cap),1),P:at("iP",new Float32Array(cap*4),4),R:at("iR",new Float32Array(cap*4),4),A:at("iA",new Uint8Array(cap*4),4,true),B:at("iB",new Uint8Array(cap*4),4,true),c:0};
    const[m,d]=n==="cloud"?[mat(S.MODELV,S.CLOUDF,pm),null]:matOf(n,dyn);l.m=mesh(g,m,n==="cloud"?9:0);if(d&&(!FL.has(n)&&!dyn||/^(arch|street|ind|site)/.test(n)))l.d=mesh(g,d,0,Mesh,cast);g.instanceCount=0;return lists[n]=l;
  }
  const BIG=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char","arc","pyro","split"]);
  const push=(l,x,y,z,s,a,t0,t1,CA,CB,t,seed)=>{if(l.c>=l.cap)return;if(BIG.has(l.n))t+=32;const i=l.c++;l.P.array.set([x,y,z,s],i*4);l.R.array.set([Math.cos(a),Math.sin(a),t0,t1],i*4);l.A.array.set([CA[0]*255,CA[1]*255,CA[2]*255,seed*255],i*4);l.B.array.set([CB[0]*255,CB[1]*255,CB[2]*255,t],i*4)};
  const SHARED=["position","aN","aC","aK","aS","aU"],drop=l=>{scene.remove(l.m);l.d&&cast.remove(l.d);l.g.setIndex(null);for(const k of SHARED)l.g.deleteAttribute(k);l.g.dispose()};      // the points of the models are shared: only the list itself goes
  const flush=l=>{l.g.instanceCount=l.c;for(const k of["P","R","A","B"])l[k].needsUpdate=true;l.m.visible=l.c>0;if(l.d)l.d.visible=l.c>0};
  const quad=()=>{const g=new InstancedBufferGeometry();g.setAttribute("position",new BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);return g};
  const inst=(g,k,cap,c,norm)=>{const b=new InstancedBufferAttribute(norm?new Uint8Array(cap*c):new Float32Array(cap*c),c,!!norm);b.setUsage(DynamicDrawUsage);g.setAttribute(k,b);return b};
  // streets and yards: a quarter of a block each; the inner corner of the quarter lies in the middle of the block
  const plotG=new InstancedBufferGeometry();plotG.setAttribute("position",new BufferAttribute(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3));plotG.setIndex([0,1,2,0,2,3]);
  const PC=1800,pP=inst(plotG,"iP",PC,4),pR=inst(plotG,"iR",PC,4),pA=inst(plotG,"iA",PC,4,true);shore.push(mesh(plotG,mat(S.PLOTV,S.PLOTF,{...pm}),3));
  // ---------- railways, roads, wires
  // a road goes on to the middle of the town; what lies inside the town is left out, so that it reaches the last houses of a small village, too
  {const V=[],W=[],I=[];map.ways.forEach((w,i)=>{const into=(p,t)=>{const c=map.towns[t].c,n=Math.ceil(Math.hypot(c[0]-p[0],c[1]-p[1])/60);return Array.from({length:n},(_,j)=>[lerp(p[0],c[0],(j+1)/n),lerp(p[1],c[1],(j+1)/n),p[2],0])},N0=w.p.length,A0=into(w.p[0],w.a).reverse(),long=[...A0,...w.p,...into(w.p[N0-1],w.b)];for(const[off,hw,kind]of[[0,.30,0],[.78,.27,1]]){const Q=kind?long:w.p,tag=k=>!kind?0:k<=A0.length?16*(w.a+1):k>=A0.length+N0-1?16*(w.b+1):0;let o0=-1,u=0;for(let k=0;k<Q.length;k++){const a=Q[Math.max(0,k-1)],b=Q[Math.min(Q.length-1,k+1)],p=Q[k];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;if(k)u+=Math.hypot(p[0]-Q[k-1][0],p[1]-Q[k-1][1])/100;const x=p[0]/100-dy*off,y=p[1]/100+dx*off,z=p[2]/100+(p[3]?.10:.045),n=V.length/3,wt=p[3]?3:0;V.push(x+dy*hw,y-dx*hw,z,x-dy*hw,y+dx*hw,z);W.push(u,-1,i+tag(k),kind,u,1,i+tag(k),kind);if(o0>=0&&!(p[3]&&Q[k-1][3]&&false))I.push(o0,n,n+1,o0,n+1,o0+1);o0=n}}});
    const g=new BufferGeometry();g.setAttribute("position",new BufferAttribute(new Float32Array(V),3));g.setAttribute("aW",new BufferAttribute(new Float32Array(W),4));g.setIndex(I);shore.push(mesh(g,mat(S.WAYV,S.WAYF,{...pm,side:DoubleSide}),4))}
  const masts=[];
  {const L=[],LI=[],F=[],FA=[],FI=[];map.cables.forEach((c,i)=>{let u=0;for(const[ground,...p]of c.s){const land=ground===1,Q=p.map(q=>[q[0]/100,q[1]/100,q[2]/100]);
      const rib=(a,b,za,zb,e0,e1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=land?.22:.34,nx=dy/l*w,ny=-dx/l*w,n=F.length/3;F.push(a[0]+nx,a[1]+ny,za,a[0]-nx,a[1]-ny,za,b[0]+nx,b[1]+ny,zb,b[0]-nx,b[1]-ny,zb);FA.push(u,-1,i,e0,u,1,i,e0,u+l,-1,i,e1,u+l,1,i,e1);FI.push(n,n+2,n+3,n,n+3,n+1);u+=l};
      if(land){Q.forEach((q,k)=>{const a=Q[Math.max(0,k-1)],b=Q[Math.min(Q.length-1,k+1)];masts.push([i,q[0],q[1],q[2],Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2])});
        for(let k=1;k<Q.length;k++){const a=Q[k-1],b=Q[k],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,n=6;for(const s of[-.34,.34]){const px=-dy/l*s,py=dx/l*s;for(let j=0;j<n;j++){const f=j/n,g=(j+1)/n,h=x=>lerp(a[2],b[2],x)+.93-4*.30*x*(1-x);L.push(a[0]+dx*f+px,a[1]+dy*f+py,h(f),a[0]+dx*g+px,a[1]+dy*g+py,h(g));LI.push(i,i)}}
          for(let j=0;j<4;j++){const f=j/4,g=(j+1)/4,h=x=>lerp(a[2],b[2],x)+1.0-4*.30*x*(1-x),q0=[a[0]+dx*f,a[1]+dy*f],q1=[a[0]+dx*g,a[1]+dy*g];rib(q0,q1,h(f),h(g),1,1)}}}
      else{const a=Q[0],b=Q[1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/4)),out=ground===2||(c.e&&c.s.indexOf(c.s.find(q=>q[1]===p[0]))>0);for(let j=0;j<n;j++){const f=j/n,g=(j+1)/n;rib([lerp(a[0],b[0],f),lerp(a[1],b[1],f)],[lerp(a[0],b[0],g),lerp(a[1],b[1],g)],.06,.06,out?1-f:1,out?1-g:1)}}
    }});
    const g=new BufferGeometry();g.setAttribute("position",new BufferAttribute(new Float32Array(L),3));g.setAttribute("aL",new BufferAttribute(new Float32Array(LI),1));mesh(g,mat(S.WIREV,S.WIREF,pm),5,LineSegments);
    const f=new BufferGeometry();f.setAttribute("position",new BufferAttribute(new Float32Array(F),3));f.setAttribute("aF",new BufferAttribute(new Float32Array(FA),4));f.setIndex(FI);mesh(f,mat(S.FLOWV,S.FLOWF,{...pm,side:DoubleSide}),6)}
  const smG=quad(),SC=small?1300:3600,smS=inst(smG,"iS",SC,4),smQ=inst(smG,"iQ",SC,4);mesh(smG,mat(S.SMOKEV,S.SMOKEF,pm),8);smG.instanceCount=0;
  const blG=quad(),BC=320,blS=inst(blG,"iS",BC,4);mesh(blG,mat(S.BLOBV,S.BLOBF,pm),4.5);blG.instanceCount=0;let blobs=0;const blob=(x,y,z,r)=>{if(blobs<BC)blS.array.set([x,y,z,r],4*blobs++)};
  const glG=quad(),GC=420,glS=inst(glG,"iS",GC,4);mesh(glG,mat(S.GLOWV,S.GLOWF,{...pm,depthTest:false}),7);glG.instanceCount=0;
  // Fixed instance buffers. Hide an empty batch entirely and omit both
  // from reflections and shadows. The actual buildings still cast shadows.
  const sitesG=quad(),siteP=inst(sitesG,"iS",160,4),siteT=inst(sitesG,"iQ",160,4);
  const siteM=mesh(sitesG,mat(S.SITEV,S.SITEF,pm),6.5);
  let siteEnd=0;
  // the main game: a ring around each station in the colour and the shape of its company (owners.js). whose(kind, town): what each company has there
  const net=n=>{const g=new InstancedBufferGeometry(),V=[],I=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){V.push(2*i/n-1,2*j/n-1,0);if(i<n&&j<n){const k=j*(n+1)+i;I.push(k,k+1,k+n+2,k,k+n+2,k+n+1)}}g.setAttribute("position",new BufferAttribute(new Float32Array(V),3));g.setIndex(I);return g};
  const ownG=net(small?8:12),OC=small?700:1000,ownP=inst(ownG,"iS",OC,4),ownQ=inst(ownG,"iQ",OC,4),ownM=mesh(ownG,mat(S.OWNV,S.OWNF,pm),6.3);let whose=null;ownG.instanceCount=0;ownM.visible=false;shore.push(ownM);
  const wakeG=quad(),wakeP=inst(wakeG,"iS",64,4),wakeT=inst(wakeG,"iQ",64,4);
  const wakeM=mesh(wakeG,mat(S.WAKEV,S.WAKEF,pm),2.5);
  siteM.visible=wakeM.visible=false;
  // what falls from the sky
  const FC=small?300:520,flG=quad(),flS=inst(flG,"iS",FC,4);for(let i=0;i<FC;i++)flS.array.set([rand(i,61),rand(i,62),rand(i,63),rand(i,64)],i*4);flS.needsUpdate=true;flG.instanceCount=FC;const flM=mesh(flG,mat(S.FALLV,S.FALLF,{...pm,depthTest:false}),10);flM.visible=false;
  // trees of the woods: they stand there from the beginning
  const TR=map.trees,nT=TR.length/4;
  for(const[k,m]of["tree1","tree2","pine"].entries()){const L=[];for(let i=0;i<nT;i++)if(TR[4*i+3]===k&&(!small||i%2===0))L.push(i);list("woods"+k in lists?m:m,L.length+1500);lists["w"+k]={m,L}}
  // clouds
  const cl=list("cloud",CC.length);CC.forEach((c,i)=>push(cl,c[0],c[1],small?17:18,c[2]/4,rand(i,3)*.5-.25,-9,0,WHITE,WHITE,13,rand(i,1)));flush(cl);
  // ---------- shadow maps: the whole country, and the place in view
  const shadowMap=n=>{const t=new WebGLRenderTarget(n,n,{format:RedFormat,type:UnsignedByteType,minFilter:NearestFilter,magFilter:NearestFilter,depthBuffer:true,stencilBuffer:false,generateMipmaps:false});t.depthTexture=new DepthTexture(n,n,UnsignedShortType);t.depthTexture.compareFunction=LessEqualCompare;t.depthTexture.minFilter=t.depthTexture.magFilter=LinearFilter;return t};
  const nF=small?2048:4096,nN=2048,rtF=shadowMap(nF),rtN=shadowMap(nN);U.uMapF.value=rtF.depthTexture;U.uMapN.value=rtN.depthTexture;
  const e1=new Vector3(),e2=new Vector3(),w=new Vector3();
  function shadow(rt,cx,cy,half,deep,M){
    w.copy(U.uSun.value);e1.crossVectors(new Vector3(0,0,1),w).normalize();e2.crossVectors(w,e1);const c=new Vector3(cx,cy,1),hv=half*(half>100?.86:.80);
    const n=new Matrix4().set(e1.x/half,e1.y/half,e1.z/half,-c.dot(e1)/half, e2.x/hv,e2.y/hv,e2.z/hv,-c.dot(e2)/hv, -w.x/deep,-w.y/deep,-w.z/deep,c.dot(w)/deep, 0,0,0,1);DV.value.copy(n);
    M.copy(new Matrix4().set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(n));R.setRenderTarget(rt);R.clear();R.render(cast,cam);R.setRenderTarget(null);
  }
  let near=null,farT=-9,dirty=2,liftTime=-1;shadow(rtN,0,0,40,60,U.uShN.value);
  function shadows(force){
    if(dirty>1||force){shadow(rtF,-17,18,212,330,U.uShF.value);U.uShP.value.w=212*2/nF*1.4;farT=U.uT.value}
    if(cur.d<18&&U.uT.value-(near?.time??-1)>.055)dirty=Math.max(dirty,1);
    const want=cur.d<190?{x:cur.x,y:cur.y,h:clamp(cur.d*.61+2,4.6,62),time:U.uT.value}:null;
    if(!want){U.uShP.value.y=0;near=null}
    else if(force||dirty||!near||Math.hypot(want.x-near.x,want.y-near.y)>near.h*.16||Math.abs(want.h/near.h-1)>.22){near=want;shadow(rtN,near.x,near.y,near.h,60,U.uShN.value);U.uShP.value.set(1/nN,near.h*2/nN*1.35,lerp(.000084,.0011,sm(6,25,near.h)),U.uShP.value.w)}
    dirty=0;
  }
  // ---------- the state: what stands, what comes, what goes
  const items=new Map(),plotI=new Map();let dying=[],src=[],glows=[],view=null,moving=[];
  // plan: what the state before did not have stands as a light copy until a state without plan is set. more: a second look whose plants stand as light copies beside those of v (the game by the clock). pace: for each area the part of the time after which its new things stand
  let fixed=new Set(),sites3=[];
  const architecture=createArchitecture();
  const industry=createIndustry({HANDS,STAND,WALK,WORK});
  function set(v,sec=0,plan=false,more=null,projects=[]){
    const districts=new Map();
    for(const {town,kind,project} of projects){
      const land=v.areas[town],lots=land.districts||[];
      land.districts=[...lots,kind];
      const no=land.districts.filter(k=>k===kind).length;
      districts.set('district'+town+'.'+kind+no,{town,kind,project});
    }
    v.areas.forEach((a,i)=>{
      if(!a.districts?.length||map.towns[i].core)return;
      prepareTown(map,map.towns[i],(x,y)=>{
        if(!dry(x,y))return 0;
        const B=U.uBox.value,col=Math.floor((x-B.x)/(B.z-B.x)*1024),row=Math.floor((B.w-y)/(B.w-B.y)*990);
        return landD[4*(row*1024+col)+1]*8/255;
      });
    });
    const now=U.uT.value,c=compose(map,v,small),seen=new Set(),life=k=>{if(!sec)return-9;const r=rand(k.length*31+k.charCodeAt(k.length-1)*7+k.charCodeAt(1)*13+k.charCodeAt(k.length>>1)*17,5),m=v.pace&&PLANT.exec(k);return now+.1+(m&&m[1]!=="ccs"?v.pace[+m[2]]*(.15+.85*r):r)*sec};
    for(const x of c.out){seen.add(x.key);const y=items.get(x.key);
      if(districts.size&&/^(?:trim)?district/.test(x.key)&&[...districts.keys()].some(k=>x.key.startsWith(k)||x.key.startsWith("trim"+k))){
        items.set(x.key,{...x,t0:1e9,t1:-2});continue;
      }
      if(y&&y.m===x.m&&Math.hypot(y.x-x.x,y.y-x.y)<.02){y.s=x.s;y.a=x.a;y.A=x.A;y.B=x.B;if(!plan&&y.t1<0){const built=y.cut&&y.cut.attr.array[y.cut.at]>0;y.t0=built?now-.75:life(x.key);if(built||!sec)y.t1=0}continue}
      if(plan&&PLANT.test(x.key)&&!fixed.has(x.key)){if(y){y.t1=.001;dying.push(y)}items.set(x.key,{...x,t0:1e9,t1:-(sec?now+2:2)});continue}
      const t0=life(x.key);if(y){y.t1=sec?t0:.001;dying.push(y)}items.set(x.key,{...x,t0,t1:0})}
    if(!plan)fixed=new Set(seen);
    if(more)for(const x of compose(map,more,small).out)if(PLANT.test(x.key)&&!seen.has(x.key)){seen.add(x.key);const y=items.get(x.key);if(y&&y.t1<0){y.x=x.x;y.y=x.y;y.z=x.z;y.s=x.s;continue}if(y){y.t1=.001;dying.push(y)}items.set(x.key,{...x,t0:1e9,t1:-(sec?now+2:2)})}
    for(const[k,y]of items)if(!seen.has(k)){if(sec){if(y.t1<0)y.t0=-9;y.t1=y.t1<0||plan?now+.02:life(k);dying.push(y)}items.delete(k)}
    works=plan||sec||more?sites():[];
    dying=sec?dying.filter(y=>y.t1>now-1):[];
    const ps=new Set();for(const p of c.plots){ps.add(p.key);const y=plotI.get(p.key);if(y)Object.assign(y,p);else plotI.set(p.key,{...p,t0:sec?life(p.key)*1-.1:-9})}for(const k of plotI.keys())if(!ps.has(k))plotI.delete(k);
    view=v;src=c.smoke;glows=c.glow;
    v.areas.forEach((a,i)=>{lamp0[i]=a.light;U.uLight.value[i]=a.light*lampK[i];const t=map.towns[i],n=a.districts?.length?blocksOf(t,a):Math.max(2,Math.round((t.core||t.b.length)*[.28,.42,.56,.70,.86,.95,1][a.age]));let r=0;for(let k=0;k<Math.min(n,t.b.length);k++)r=Math.max(r,Math.hypot(t.b[k][0]-t.c[0],t.b[k][1]-t.c[1])/100);U.uTown.value[i].z=r+1.5;U.uTown.value[i].w=clamp((a.age-1)/3,0,.8)});U.uLight.value[13]=.7;
    map.ways.forEach((w,i)=>{const a=v.areas[w.a],b=v.areas[w.b];U.uWay.value[i].set(a.rail&&b.rail?1:0,a.cars&&b.cars?2:1,0,1)});
    for(let i=0;i<32;i++){U.uLink.value[i]=v.links[i]?1:0;U.uFlow.value[i]=v.flows[i]||0}
    sites3=yards(items,dims,districts);industry.set(items,v);architecture.set(items,plotI);
    rebuild();traffic();dirty=2;ask();
  }
  let until=0;
  function rebuild(){
    const by={};for(const x of items.values())(by[x.m]=by[x.m]||[]).push(x);for(const x of dying)(by[x.m]=by[x.m]||[]).push(x);
    masts.forEach(([l,x,y,z,a])=>{if(view.links[l])(by[view.t<8?"pole":"pylon"]=by[view.t<8?"pole":"pylon"]||[]).push({x,y,z,s:view.t<8?1.5:1,a,t0:-9,t1:0,A:WHITE,B:WHITE,t:13,seed:.5})});
    ["w0","w1","w2"].forEach(k=>{const{m,L}=lists[k];by[m]=by[m]||[]});
    for(const n in by){let l=lists[n];const L=by[n],extra=n==="tree1"?lists.w0.L:n==="tree2"?lists.w1.L:n==="pine"?lists.w2.L:null,need=L.length+(extra?extra.length:0);
      if(!l||l.cap<need){if(l&&l.g)drop(l);l=list(n,Math.ceil(need*1.5)+8)}l.c=0;
      if(extra)for(const i of extra)push(l,TR[4*i]/100,TR[4*i+1]/100,TR[4*i+2]/100-.03,1.25+.75*rand(i,2),0,-9,0,WHITE,WHITE,13,rand(i,3));
      for(const x of L){if(x.t0>=1e8){x.cut={attr:l.cut,at:l.c};l.cut.array[l.c]=0;l.cut.needsUpdate=true}push(l,x.x,x.y,x.z,x.s,x.a,x.t0,x.t1,x.A,x.B,x.t,x.seed);until=Math.max(until,x.t0<1e8?x.t0+1.2:-x.t1,x.t1+.6)}flush(l)}
    for(const n in lists){const l=lists[n];if(l.g&&!by[n]&&n!=="cloud"&&!l.dyn){l.c=0;flush(l)}}
    let i=0;for(const p of plotI.values()){if(i>=PC)break;pP.array.set([p.x-(p.s*0),p.y,p.z,p.s],i*4);pR.array.set([Math.cos(p.a),Math.sin(p.a),p.t0,0],i*4);pA.array.set([p.age,p.zone,p.seed*255,p.t],i*4);i++}
    // the quarter is drawn around the middle of the block: its inner corner
    plotG.instanceCount=i;pP.needsUpdate=pR.needsUpdate=pA.needsUpdate=true;
    // smoke
    i=0;const N=small?8:12;for(const s of src){const h=s.m?(H.models[s.m].smoke||(s.m==="workshop"?[[.30,.40,1.36,.07]]:[])):[[0,0,0,s.r]];for(const q of h){const c=Math.cos(s.a||0),n=Math.sin(s.a||0),k=s.s||1,x=s.x+(q[0]*c-q[1]*n)*k,y=s.y+(q[0]*n+q[1]*c)*k,z=s.z+q[2]*k,r=rand(i,9);for(let j=0;j<N&&i<SC;j++){smS.array.set([x,y,z,q[3]*k*1.7],i*4);smQ.array.set([Math.min(1,s.p),s.d||0,j/N,(s.i??13)+Math.min(.999,r)],i*4);i++}}}
    smG.instanceCount=i;smS.needsUpdate=smQ.needsUpdate=true;
    i=0;for(const q of glows){if(i>=GC)break;glS.array.set(q,i*4);i++}glG.instanceCount=i;glS.needsUpdate=true;
    const marks=writeSites(items,dims,U.uT.value,siteP.array,siteT.array);
    siteEnd=marks.end;sitesG.instanceCount=marks.count;
    if(marks.count)siteP.needsUpdate=siteT.needsUpdate=true;
    if(whose||ownM.visible){if(whose)ownersOf(sites3,whose);const n=whose?writeOwners(sites3,dims,ownP.array,ownQ.array):0;ownG.instanceCount=n;ownM.visible=n>0;if(n)ownP.needsUpdate=ownQ.needsUpdate=true}
  }
  // ---------- ships, trains, cars and carts: they run along their ways
  const path=(Q,z)=>{const L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1])/100);return{Q,L,len:L[L.length-1],z}},lanes=map.lanes.map(q=>path(q)),ports=map.port.map(q=>path(q.p)),rails=map.ways.map(w=>path(w.p,1));
  const spot=(p,s,off=0)=>{const L=p.L;s=clamp(s,0,p.len-.001);let a=0,b=L.length-1;while(b-a>1){const m=a+b>>1;if(L[m]<=s)a=m;else b=m}const q=p.Q[a],r=p.Q[a+1],f=(s-L[a])/(L[a+1]-L[a]||1),dx=r[0]-q[0],dy=r[1]-q[1],l=Math.hypot(dx,dy)||1;return[(q[0]+dx*f)/100-dy/l*off,(q[1]+dy*f)/100+dx/l*off,p.z?lerp(q[2],r[2],f)/100+.05:0,Math.atan2(dy,dx),q[3]]};
  function traffic(){
    moving=[];const t=view.t,ship=j=>shipOf(t,rand(j*7+t,3),view.green);
    lanes.forEach((p,i)=>{const n=Math.max(1,Math.round(p.len/(t<3?95:t<10?75:58)));for(let j=0;j<n;j++)moving.push({m:ship(i*31+j),p,s:p.len*(j+rand(i,j))/n,v:(rand(i,j+50)<.5?1:-1)*(t<3?.9:1.35),k:1.15,o:.9,sea:1})});
    ports.forEach((p,i)=>{const K=map.towns[map.port[i].t].kai;moving.push({m:t>3&&(i%3===1||t>11&&(i%3===0||K.L<6))?"ferry":shipOf(t,rand(i*7+t,5),view.green),p,s:p.len*rand(i,8)*rand(i,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:K.a/1000});if(i%2===0)moving.push({m:t<8?"sailship":"fishing",p,s:p.len*rand(i,18),v:.7,k:t<8?.75:1.05,back:1,sea:1,o:-1,s0:6})});
    rails.forEach((p,i)=>{const w=map.ways[i],a=view.areas[w.a],b=view.areas[w.b];
      if(a.rail&&b.rail){const steam=a.rail===1||b.rail===1;const n=p.len>60?2:1;for(let j=0;j<n;j++)moving.push({m:steam?"loco":"etrain",p,s:p.len*(j+rand(i,4))/n,v:(j?-1:1)*(steam?2.1:3.4),k:1.35,back:1,train:steam?4:2,rail:1})}
      const cars=a.cars&&b.cars,n=Math.round(p.len/(cars?7.5:17)*(small?.6:1));for(let j=0;j<n;j++){const d=rand(i,j+30)<.5?1:-1;moving.push({m:cars?bodyOf(rand(i,j)<.25?"lorry":"car",view.t,a.k,rand(i,j+21)):"cart",p,s:p.len*rand(i,j+7),v:d*(cars?2.2+rand(i,j+9):.42),k:cars?1.7:1.9,back:1,o:.78+(d>0?-.12:.12),c:CARS[Math.floor(rand(i,j+2)*8)],road:1})}
    });
    const cnt={};for(const x of moving){cnt[x.m]=(cnt[x.m]||0)+(x.train&&x.m!=="etrain"?1:x.train||1);if(x.m==="loco")cnt.wagon=(cnt.wagon||0)+x.train-1}
    for(const n in cnt)if(!lists["$"+n]||lists["$"+n].cap<cnt[n]){const keep=lists[n],old=lists["$"+n];if(old)drop(old);const l=list(n,cnt[n]+24,true);l.dyn=true;lists["$"+n]=l;if(keep)lists[n]=keep;else delete lists[n]}
  }
  const wag=[[.70,.25,.18],[.92,.86,.70],[.24,.40,.30],[.70,.25,.18]];
  const aside=x=>(x.o||0)*(x.quay?clamp((x.s-2)/6,0,1):1);                 // at the quay a ship keeps to its line exactly
  function run(dt){
    blobs=0;if(crowd)crowd.clear();for(const n in lists)if(lists[n].dyn)lists[n].c=0;const near2=cur.d<150;
    let wakes=0;
    siteM.visible=U.uT.value<siteEnd;
    for(const x of moving){
      const L=x.p.len,low=x.s0||0;if(x.rest>0)x.rest-=dt;else x.s+=x.v*dt*(x.quay?clamp(.16+x.s/5,0,1):1);if(x.back){if(x.s>L){x.s=L;x.v=-Math.abs(x.v)}if(x.s<low){x.s=low;x.v=Math.abs(x.v);if(x.quay)x.rest=9+7*rand(x.p.Q.length,1)}}else x.s=(x.s+L)%L;
      if(x.road&&!near2)continue;const l=lists["$"+x.m];if(!l)continue;const d=x.v<0?-1:1,edge=x.sea&&!x.back?clamp(Math.min(x.s,L-x.s)/6,0,1):1,q=spot(x.p,x.s,aside(x)*(x.road?1:d));if(q[4]&&x.road)continue;
      if(x.sea){const astern=x.quay&&d>0&&x.s<4.2?-1:1,e=astern*d,f=spot(x.p,x.s+e*1.2>0?x.s+e*1.2:x.s+1.2,aside(x)*d);let g=x.s+e*1.2>0?Math.atan2(f[1]-q[1],f[0]-q[0]):Math.atan2(q[1]-f[1],q[0]-f[0]);if(x.quay&&x.s<1.4&&x.yaw!==undefined)g=Math.cos(x.yaw-x.lie)<0?x.lie+Math.PI:x.lie;x.yaw=turn(x.yaw??g,g,dt*1.2);push(l,q[0],q[1],0,x.k*edge,x.yaw,-9,0,WHITE,WHITE,13,rand(l.c,1));
        if(!still&&U.uQuality.value&&wakes<wakeP.count){
          const w=wakeOf(x,q,edge,dims(x.m)[1],U.uFar.value,spot);
          if(w){
            wakeP.array.set([q[0],q[1],w.x,w.y],wakes*4);
            wakeT.array.set([w.hull,w.span,w.bend,w.strength],wakes*4);
            wakes++;
          }
        }
        continue;
      }
      push(l,q[0],q[1],q[2],x.road?x.k*lerp(1.5,1,sm(34,110,cur.d)):x.k,q[3]+(d<0?Math.PI:0),-9,0,x.c||WHITE,WHITE,13,.5);
      if(x.train){const wl=lists["$"+(x.m==="loco"?"wagon":"etrain")],st=x.m==="loco"?.60:1.2;for(let j=1;j<x.train;j++){const r=spot(x.p,x.s-d*j*st*x.k,0);wl&&push(wl,r[0],r[1],r[2],x.k,r[3]+(d<0?Math.PI:0)+(x.m==="etrain"?Math.PI:0),-9,0,x.m==="loco"?wag[j%4]:WHITE,WHITE,13,.5)}}
    }
    wakeG.instanceCount=wakes;wakeM.visible=wakes>0;
    if(wakes)wakeP.needsUpdate=wakeT.needsUpdate=true;
    if(cur.d<95)quayActivity(map,view,U.uT.value,cur,still,small,
      (m,x,y,z,s,a,c,i)=>push(dyn(m,32),x,y,z,s,a,-9,0,c,WHITE,i,.5),rand);
    // Keep progress driven by the crew clock even when the visual clock
    // is still. Update just the buffers that contain a changing lift.
    assignCrews(sites3,team);
    for(const s of sites3){
      const h=buildHeight(s);
      for(const m of s.meshes)if(m.cut&&m.t0>=1e8){
        const {attr,at}=m.cut;
        if(Math.abs(attr.array[at]-h)>.001||(h===0&&attr.array[at]!==0)){
          attr.array[at]=h;attr.needsUpdate=true;
          if(still||U.uT.value-liftTime>.28){
            liftTime=U.uT.value;
            dirty=Math.max(dirty,U.uT.value-farT>1||still?2:1);
          }
        }
      }
    }
    if(cur.d<150){
      fetchCrowd();
      const K=HANDS(view.t),emit=(name,...args)=>push(dyn(name,48),...args);
      construction({sites:sites3,cur,T:U.uT.value,era:view.t,emit,small,still,
        worker:(x,y,z,a,job,f)=>{
          if(!crowd)return;
          const i=job==="work"?0:job==="dig"?1:2;
          crowd.add(K[i],x,y,z+.016,lerp(.227,.46,sm(4,17,cur.d)),a,[WORK,DIG,WALK][i],f);
          blob(x,y,z+.02,lerp(.063,.13,sm(4,17,cur.d)));
        }});
      industry.draw({cur,T:U.uT.value,small,still,high:U.uQuality.value,crowd,blob,emit});
      architecture.draw({cur,T:U.uT.value,small,high:U.uQuality.value,emit});
    }
    people(dt);marksNow();crewsNow();heroesNow(dt);carry(dt);if(crowd)crowd.flush();for(const n in lists)if(lists[n].dyn)flush(lists[n]);blG.instanceCount=blobs;blS.needsUpdate=true;
  }
  const turn=(a,b,k)=>{let d=(b-a+Math.PI*3)%(Math.PI*2)-Math.PI;return a+d*Math.min(1,k)};
  // ---------- people: who walks in the town in view, and the builders and cranes beside what is planned. The figures are fetched when the map is near enough for them, or when there are crews
  let folk=[],folkKey="",fleet=[],fleetKey="",calmK=1,works=[],crowd=null,crowdAsked=false;const joy=new Float32Array(13).fill(-9);
  const fetchCrowd=()=>{if(crowdAsked||!o.figure)return;crowdAsked=true;o.figure("folk").then(F=>{crowd=createCrowd(F,{mesh,own,small,cast:(g,m)=>
      mesh(g,depthM({},S.FOLKV,{...m.uniforms,uVP:DV}),0,Mesh,cast)});ask()}).catch(()=>{})};
  const dyn=(n,cap)=>{const k="$"+n;if(lists[k])return lists[k];const keep=lists[n],l=list(n,cap,true);l.dyn=true;lists[k]=l;if(keep)lists[n]=keep;else delete lists[n];return l};
  const manHigh=()=>lerp(.212,clamp(.60*cur.d/40,.50,1.15),sm(4,23,cur.d));                  // how tall people are drawn: door height up close, enlarged for the overview
  // a crew: three builders of their time, h tall
  function trio(x,y,z,h,yaw,act,f,shade=1){if(!crowd)return;const K=HANDS(view?view.t:0),c=Math.cos(yaw),n=Math.sin(yaw),w=.46*h;for(let i=0;i<3;i++){const u=i?-.30*h:.18*h,v=i?(i===1?-w:w):0,X=x+u*c-v*n,Y=y+u*n+v*c;crowd.add(K[i],X,Y,z,h*(i===1?.96:1),yaw+(act===STAND?(i-1)*.18:0),act,f+i*1.9);if(shade)blob(X,Y,z,.24*h)}}
  function sites(){const o=[],has={};for(const[k,x]of items){if(!(x.t1<0)||x.m==="blades"||x.m==="vanes"||x.m==="sails"||x.m==="wheel")continue;const m=PLANT.exec(k);if(!m||m[1]==="wo"&&!k.endsWith(".0")||m[1]==="ccs"||m[1][0]==="o"&&m[1]!=="oilst")continue;const q=m[1]+m[2];if((has[q]=(has[q]||0)+1)>2)continue;o.push({x:x.x,y:x.y,z:x.z,a:+m[2],k,tree:m[1]==="wo"||m[1]==="wet",n:o.length})}return o}
  // somebody in the street who was tapped stops, looks at the visitor and waves; near3: who can be seen now [person, x, y, z, height]
  let asked=null,town3=-1;const near3=[];
  const heeds=(w,T,q)=>{if(!asked||asked.w!==w||!q)return q;if(T<asked.t1){const p=asked.q;return[p[0],p[1],p[2],Math.atan2(cam.position.y-p[1],cam.position.x-p[0]),1,0,T<asked.t0+1.5?WAVE:STAND]}if(w.phase!==undefined&&!w.stay)w.phase-=asked.t1-asked.t0;asked=null;return w.stay?q:placeOf(w,T)||q};
  function hitFolk(px,py){let b=null,bd=1;if(cur.d>70)return b;for(const n of near3){const[,x,y,z,h]=n,[X,Y]=api.project(x,y,z+h*.5),r=h/2/(2*Math.tan(cam.fov*Math.PI/360)/Ht*Math.hypot(cam.position.x-x,cam.position.y-y,cam.position.z-z)),d=Math.max(Math.abs(px-X)/Math.max(15,r*.7),Math.abs(py-Y)/Math.max(20,r*1.15));if(d<bd){bd=d;b=n}}return b}
  function askFolk(n){const T=U.uT.value,[w,x,y,z]=n;if(asked&&asked.w!==w&&!asked.w.stay&&asked.w.phase!==undefined)asked.w.phase-=Math.min(T,asked.t1)-asked.t0;asked={w,q:[x,y,z],h:n[4],t0:T,t1:T+7};ask();return{a:town3,m:w.m,ride:w.ride,w}}
  // a moment in a town (kind 1: something to celebrate, 2: people who need help): its people come and stand around the place of the persons
  let feast=null;
  function setFeast(i,kind=1){
    if(!(i>=0)){if(feast&&!feast.t1)feast.t1=U.uT.value;ask();return}if(!view||feast&&feast.i===i&&!feast.t1)return;
    // the free places around the persons, on the squares and in the streets; the best ones are near, behind the persons and not behind a house
    const c=spotOf(i,0),t=map.towns[i],B=t.b.slice(0,blocksOf(t,view.areas[i])),ca=Math.cos(t.a/1000),sa=Math.sin(t.a/1000),S=spots(i).slice(0,4),L=[],P=[],F=[],most=small?18:26,far=(l,x,y,r)=>l.every(q=>Math.hypot(q[0]-x,q[1]-y)>r);
    for(let n=0,v=-3;v<=4.4;v+=.38)for(let u=-4.4;u<=4.4;u+=.38,n++){const x=c[0]+u+.2*(rand(n,51)-.5),y=c[1]+v+.2*(rand(n,52)-.5),r=Math.hypot(x-c[0],y-c[1]);if(r<1.05||r>4.6||!dry(x,y))continue;let s=r+(v<0?-1.1*v:0),ok=true;
      for(const b of B){const dx=x-b[0]/100,dy=y-b[1]/100;if(Math.max(Math.abs(dx*ca+dy*sa),Math.abs(dy*ca-dx*sa))<1.24){ok=false;break}if(Math.abs(dx)<1.5&&dy>0&&dy<3.6)s+=(3.6-dy)*.7}if(ok&&far(S,x,y,.55))L.push([x,y,s])}
    L.sort((a,b)=>a[2]-b[2]);if(kind!==2)for(const[x,y]of L){if(F.length>4)break;const d=Math.hypot(x-c[0],y-c[1]);if(d>1.5&&y>c[1]-.4&&far(F,x,y,1.35))F.push([x,y,high(x,y)])}
    for(const[x,y]of L){if(P.length>=most)break;if(!far(P,x,y,.5)||!far(F,x,y,.36))continue;const j=P.length,a=Math.atan2(y-c[1],x-c[0]);P.push(Object.assign([x,y],anybody(view.t,j+37*i,view.areas[i].age),{stay:true,x,y,z:high(x,y)+.03,a:a+Math.PI,far:[x+1.9*Math.cos(a),y+1.9*Math.sin(a)],act:kind===2?STAND:[CHEER,WAVE,STAND,CHEER,WAVE][j%5],late:.9*rand(j,53)}))}
    feast={i,P,F,t0:U.uT.value};ask();
  }
  function feastNow(T,h,b){
    if(!feast)return;const F=feast,out=F.t1?clamp((T-F.t1)/1.8,0,1):0;if(out>=1){feast=null;return}if(F.i!==b)return;
    for(const w of F.P){const e=clamp((T-F.t0-w.late)/1.7,0,1);if(e<=0)continue;const f=still?1:out?1-out:e,go=f<1&&f>0;let q=[lerp(w.far[0],w.x,f),lerp(w.far[1],w.y,f),w.z,w.a+(out?Math.PI:0),1,0,go?WALK:w.act];q=heeds(w,T,q);const H=h*1.06*w.k*clamp(f*4,.2,1);near3.push([w,q[0],q[1],q[2],H]);crowd.add(w.m,q[0],q[1],q[2],H,q[3],q[6],q[6]===WALK?T*7+w.phase:q[6]===CHEER?T*6+w.phase:T*4.4+w.phase,w.c,b);blob(q[0],q[1],q[2],.24*H)}
    const s=h*1.12;F.F.forEach((p,i)=>{const e=(still?1:clamp((T-F.t0-.12*i)/.5,0,1))*(1-out);if(e>0)push(dyn("dannebrog",10),p[0],p[1],p[2]-(1-e)*2.8*s,s,.22*Math.sin(T*1.7+i*1.3)+.10*Math.sin(T*4.1+i),-9,0,WHITE,WHITE,13,.5)});
  }
  // who stands in the street at the height of the eyes is a guest: vehicles and walkers go around the visitor
  const passes=(x,y,a,half,long)=>cur.d<1.6?makeWay([cam.position.x,cam.position.y],x,y,a,half,long):null;
  // what drives in the streets (drive.js); it stays away while the town celebrates or mourns
  const lane=n=>{const k="st$"+n;if(lists[k])return lists[k];const keep=lists[n],l=list(n,n==="puff"?208:60,true);l.dyn=true;lists[k]=l;if(keep)lists[n]=keep;else delete lists[n];return l};
  function wheels(dt,T,h,b){
    const away=feast&&feast.i===b&&!feast.t1;calmK=still?away?0:1:calmK+((away?0:1)-calmK)*(1-Math.exp(-dt*2.6));if(!fleet.length)return;
    drive(fleet,still?0:dt,near3.filter(n=>n[5]===WALK),v=>!!asked&&asked.w===v.who&&T<asked.t1);const seen=(1-sm(78,116,cur.d))*calmK;if(seen<.02)return;
    for(const v of fleet){
      const[x,y,a]=passes(v.p[0],v.p[1],v.p[2],v.k.includes("bike")?.05:v.k==="cart"?.19:.155,v.len/2)||v.p,z=v.z+.023+.022*sm(4,16,cur.d),c=Math.cos(a),n=Math.sin(a),e=seen*(still?1:v.big),w=v.who||(v.who=Object.assign(anybody(view.t,v.id,view.areas[b].age),{stay:true,ride:v.k==='bikeb'?'bike':v.k}));let H=h*w.k*e;
      if(v.k.includes("bike")){const box=v.k==="boxbike",back=box?.165:.09;H=h*(.95+.10*(w.phase/9))*e;push(lane(v.k),x,y,z,H,a,-9,0,v.c,WHITE,b,.5);crowd.add(w.m,x-c*back*H,y-n*back*H,z,H,a,CYCLE,v.way*3.1/H,w.c,b);blob(x,y,z-.02,-.27*H);near3.push([w,x,y,z+.10,H,CYCLE]);
        if(box)crowd.add(v.id%2?"girl0":"boy3",x+c*.27*H,y+n*.27*H,z+.13*H,H*.60,a,RIDE,0,v.c,b);continue}
      const s=v.size*e;push(lane(streetBody(v,cur)),x,y,z,s,a,-9,0,v.c,WHITE,b,wheelPhase(v));for(const o of v.len>.8?[-.27,.27]:[0])blob(x+c*o*v.len,y+n*o*v.len,z-.02*sm(4,16,cur.d),-(v.len>.8?.30:.32)*e);
      if(v.k==="cart"){crowd.add(w.m,x-c*.062*s,y-n*.062*s,z+.093*s,H*.96,a,RIDE,0,w.c,b);near3.push([w,x-c*.062*s,y-n*.062*s,z+.06*s,H,RIDE])}
      if(v.smoke&&cur.d>9&&cur.d<72)for(let j=0;j<4;j++){const t=((still?.2:T*.8)+j/4+v.id*.37)%1,o=v.len*.5+.015+t*(.06+.20*v.now),g=(v.k==="lorry"||v.k==="bus"?.40:.56)+.26*t;push(lane("puff"),x-c*o+.02*Math.sin(t*9+v.id),y-n*o+.02*Math.cos(t*8+v.id),z+.05+.17*t,(.024+.040*t)*Math.min(1,(1-t)*2.4)*e,0,-9,0,[g,g*.985,g*.96],WHITE,b,.5)}
    }
  }
  function people(dt){
    near3.length=0;town3=-1;if(cur.d>150)return;fetchCrowd();if(!crowd)return;const T=U.uT.value;let b=-1,bd=1e9;map.towns.forEach((t,i)=>{const d=Math.hypot(cur.x-t.c[0]/100,cur.y-t.c[1]/100)/(t.R/100);if(d<bd){bd=d;b=i}});
    const v=view.areas[b],key=bd<2.2?[b,v.age,view.t,blocksOf(map.towns[b],v),v.k.coal?1:0,v.districts].join():"";if(key!==folkKey){folkKey=key;folk=key?[...walkers(map.towns[b],v,b,small,view.t,dry,dryWay),...dockers(map.towns[b],v,b,view.t,rand,small)]:[]}
    {const n=key?blocksOf(map.towns[b],v):0,k=key?[b,n,view.t,v.ride||0,!!v.k.ammonia,!!v.k.efuel,!!v.k.sea].join():"";if(k!==fleetKey){fleetKey=k;fleet=k?fleetOf(lanesOf(map.towns[b],n,dry),b,view.t,v.ride||0,small,v):[]}}
    const h=manHigh();if(folk.length){const glad=T<joy[b];town3=b;for(const w of folk){let q=heeds(w,T,placeOf(w,T));if(!q)continue;const way=q[6]===WALK&&passes(q[0],q[1],q[3],.06,.03);if(way)q=[way[0],way[1],q[2],way[2],...q.slice(4)];const H=(w.job==="serve"||w.job==="buy"?.50:w.job?Math.min(h,.53):h)*w.k*clamp(q[4],.2,1);near3.push([w,q[0],q[1],q[2],H,q[6]]);crowd.add(w.m,q[0],q[1],q[2],H,q[3],glad?CHEER:q[6],glad?T*7+w.phase:q[6]===WALK?q[5]*7.6/h:T*(q[6]===WAVE?5:4)+w.phase,w.c,b);blob(q[0],q[1],q[2],.24*H)}}town3=b;wheels(dt,T,h,b);feastNow(T,h,b);
    if(team)return; // live crews use timed lifts, not planning figurines
    let n=0;for(const s of works){if(n>8)break;const x=items.get(s.k);if(!x||x.t0<T)continue;if(Math.hypot(s.x-cur.x,s.y-cur.y)>cur.d*.5)continue;n++;const g=rand(s.n,3)*6.28;if(!s.tree)push(dyn("crane",24),s.x+1.25*Math.cos(g),s.y+1.25*Math.sin(g),s.z,1.15,T*.22+g,-9,0,WHITE,WHITE,13,.5);
      const K=HANDS(view.t);for(let j=0;j<5;j++){const a=g+.9+j*1.13+.10*Math.sin(T*.3+j*2.1),r=1.05+.28*rand(s.n*7+j,4),X=s.x+r*Math.cos(a),Y=s.y+r*Math.sin(a);crowd.add(K[(s.n+j)%3],X,Y,s.z+.02,h*1.05,a+Math.PI+.25*(rand(j,s.n)-.5),s.tree||j%3===2?DIG:WORK,T*(4.6+rand(j,5))+j*2.2);blob(X,Y,s.z+.02,.25*h)}}
  }
  // ---------- what a hand carries over the map: a model as large as a game piece, and a ring on the ground below it
  const PIECE={u0:[["court"]],u1:[["infirmary"]],u2:[["garden"],["tree1",-.82,.88,.06,1.32],["tree1",.82,.88,.06,1.32],["tree2",.82,-.88,.06,.8],["tree2",-.82,-.88,.06,.8]],flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]};
  let held=null;
  function hold(kind,t){
    if(kind==="crew"){fetchCrowd();held={P:[],crew:true,big:1.18,w:1,x:cur.x,y:cur.y,gx:0,gy:0,k:0,on:false,new:true,to:null,yaw:-1.32};ask();return true}
    const P=(kind==="wind"?t>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:PIECE[kind]||[[kind]]).map(([m,x=0,y=0,z=0,s=1])=>({m,x,y,z,s}));if(P.some(p=>!H.models[p.m])){held=null;return false}
    let h=0,w=0;for(const p of P){const[a,b]=sizeOf(H,A,p.m);h=Math.max(h,p.z+a*p.s);w=Math.max(w,Math.hypot(p.x,p.y)+b*p.s)}const seen=new Map();for(const p of P)seen.set(p.m,(seen.get(p.m)||0)+1);for(const[m,n]of seen)if(!lists["h$"+m]){const keep=lists[m],l=list(m,n+4,true);l.dyn=true;lists["h$"+m]=l;if(keep)lists[m]=keep;else delete lists[m]}
    held={P,big:Math.max(h,w*1.25),w:h>w*3?1.45:1,x:cur.x,y:cur.y,gx:0,gy:0,k:0,on:false,new:true,to:null,yaw:.5};ask();return true;
  }
  function carry(dt){
    const h=held;if(!h)return;const T=U.uT.value,quick=still?1:1-Math.exp(-dt*26);h.k+=((h.on?1:0)-h.k)*(still?1:1-Math.exp(-dt*15));if(h.on){h.x=lerp(h.x,h.gx,quick);h.y=lerp(h.y,h.gy,quick)}
    const px=.48*Math.hypot(cam.position.x-h.x,cam.position.y-h.y,cam.position.z)/Ht,yaw=h.yaw+(still?0:.22*Math.sin(T*1.4));let s=(small?64:78)*h.w*px/h.big*Math.max(.001,h.k),x=h.x,y=h.y,z=.7+s*h.big*(still?.12:.12+.03*Math.sin(T*5)),r=px*(small?17:21)*h.k;
    if(h.to){h.p=Math.min(1,(h.p||0)+(still?1:dt*3.2));const e=h.p*h.p*(3-2*h.p);x=lerp(x,h.to.x,e);y=lerp(y,h.to.y,e);z=lerp(z,h.to.z,h.p*h.p);s=lerp(s,h.to.s,e);r*=1-e;if(h.p>=1){held=null;return}}
    else if(!h.on&&h.k<.02&&h.end){held=null;return}
    const c=Math.cos(yaw),n=Math.sin(yaw);for(const p of h.P){const l=lists["h$"+p.m];if(l&&l.c<l.cap)push(l,x+(p.x*c-p.y*n)*s,y+(p.x*n+p.y*c)*s,z+p.z*s,s*p.s,yaw,-9,0,WHITE,WHITE,13,.5)}
    if(h.crew)trio(x,y,z,s*1.05,yaw,WAVE,T*5,0);
    if(r>.05)push(dyn("ring",2),x,y,.95,r,0,-9,0,WHITE,WHITE,13,.5);blob(x,y,.7,s*h.big*.34);
  }
  // ---------- the game by the clock: the realm of the player, and its crews as pieces that are seen from afar
  let field=null,realGoal=0,oldGoal=0,inks=null,realKey="",ahead=["",null],routes=null,team=null;
  const plan13=J=>Array.from(J,x=>x?1:0).join("");
  function fieldOf(J){const k=plan13(J);if(ahead[0]!==k){areaMap();field=field||createRealm(areaD,AW,AH,A["nb.P"],A["nb.I"]);ahead=[k,field(J)]}return ahead[1]}
  function realm(J,now){                                           // J: for each town whether it belongs to the player; null: the border goes away
    if(!J){realGoal=oldGoal=0;realKey="";if(now)U.uReal.value=U.uOld.value=0;ask();return}const k=plan13(J);if(k===realKey)return;const f=fieldOf(J),first=!realKey||now;U.uRealG.value=[...realKey].some((x,i)=>x==="1"&&k[i]==="0")?1:0;realKey=k;
    for(let i=0;i<f.length;i++){realmD[2*i]=first?f[i]:realmD[2*i+1];realmD[2*i+1]=f[i]}realmT.needsUpdate=true;U.uRealK.value=first?1:0;realGoal=1;oldGoal=J.every?.(x=>x)?0:1;if(now){U.uReal.value=1;U.uOld.value=oldGoal}
    inks=inks||picture("old").then(im=>{const t=tex(im,RedFormat,true);U.uOldT.value.dispose();U.uOldT.value=t;ask()},()=>{});ask();                        // the drawings on the old map come when they are needed
  }
  // the main game: four companies on one land. lead[a]: the company that leads town a (0 to 3) or -1; only the land of those that change is worked out again. Where nobody leads lies the old map
  let fourKey="",fourGoal=0;const fourK=["","","",""],fourF=[];
  function four(lead,now){
    if(!lead){fourGoal=0;fourKey="";if(now)U.uFour.value=0;realm(null,now);ask();return}const k=Array.from(lead).join();if(k===fourKey)return;const first=!fourKey||now;fourKey=k;areaMap();field=field||createRealm(areaD,AW,AH,A["nb.P"],A["nb.I"]);const n=RW*RH*4;if(!first)fourD.copyWithin(0,n);
    for(let c=0;c<4;c++){const J=Array.from(lead,x=>x===c),j=plan13(J);if(fourK[c]!==j){fourK[c]=j;fourF[c]=field(J)}const f=fourF[c];for(let i=0,o=n+c;i<f.length;i++,o+=4)fourD[o]=f[i]}
    if(first)fourD.copyWithin(0,n);fourT.needsUpdate=true;U.uFourK.value=first?1:0;fourGoal=1;realm(Array.from(lead,x=>x>=0),now);realGoal=0;if(now){U.uFour.value=1;U.uReal.value=0}ask();
  }
  const midOf=i=>{const t=map.towns[i].c,w=SWELL[i],f=U.uFar.value;return[t[0]/100+w[0]*f,t[1]/100+w[1]*f,1+w[2]*f]};     // the middle of a town as it is drawn, and how much larger
  const TALL={},dims=m=>TALL[m]=TALL[m]||sizeOf(H,A,m);
  // where the crews of a town stand: on its own land, outside its houses, seen from afar and from near
  const SIDE=[],sideOf=i=>{if(SIDE[i]!==undefined)return SIDE[i];const t=map.towns[i],R=U.uTown.value[i].z-1.5;let b=-1.2,best=-1;for(const w of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(const f of[1]){let n=0;for(const[k,d]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])if(inArea(t.c[0]/100+(R*k+d)*Math.cos(w),t.c[1]/100+(R*k+d)*Math.sin(w))===i)n+=f;if(n>best){best=n;b=w}}return SIDE[i]=b};
  // the height of the ground at a place, from the nearest point of the land model
  const HIGH=new Map(),high=(x,y)=>{const k=Math.round(x*2)*2048+Math.round(y*2);let z=HIGH.get(k);if(z===undefined){const p=A["dk.P"],a=x*32767/450,b=y*32767/450;let best=1e18,v=0;for(let i=0;i<p.length;i+=3){const d=(p[i]-a)**2+(p[i+1]-b)**2;if(d<best){best=d;v=i}}z=best<(3*32767/450)**2?p[v+2]*8/32767:0;HIGH.set(k,z)}return z};
  // the landmarks: a golden figure (silver, when an adviser was there first) on a stone beside a town, on the other side than the crews. It is seen from afar and turns a little
  let stones=[];const PLACE={},METAL=[[1,.74,.24],[.72,.79,.90]],RIM=[.24,.15,.07],placeOfMark=i=>{if(PLACE[i]!==undefined)return PLACE[i];const t=map.towns[i],R=U.uTown.value[i].z-1.5,o=sideOf(i);let b=-2.5,best=-1;for(const w of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(w-o),Math.cos(w-o)))<.75)continue;let n=0;for(const[k,d]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])if(inArea(t.c[0]/100+SWELL[i][0]+(R*k+d)*Math.cos(w),t.c[1]/100+SWELL[i][1]+(R*k+d)*Math.sin(w))===i)n++;if(n>best){best=n;b=w}}return PLACE[i]=b};
  function marksNow(){
    if(!stones.length)return;const T=U.uT.value,n={},tan=2*Math.tan(cam.fov*Math.PI/360)/Ht,E=cam.matrixWorld.elements,line=(small?1:1.4)*clamp(U.uFar.value*1.6-.4,0,1);      // from afar a dark line around each figure lifts it off the fields
    for(const s of stones){const L=STATUE[s.k];if(!L)continue;const j=n[s.a]=(n[s.a]??-1)+1,w=placeOfMark(s.a),M=midOf(s.a),R=(U.uTown.value[s.a].z-1.5)*M[2],d=Math.hypot(cam.position.x-M[0],cam.position.y-M[1],cam.position.z),k=Math.max(1.05,(small?31:47)*tan*d/1.76),r=R*1.06+.9*k+.7*(1-U.uFar.value),x=M[0]+r*Math.cos(w)-j*1.45*k*Math.sin(w),y=M[1]+r*Math.sin(w)+j*1.45*k*Math.cos(w);
      let h=0,b=0;for(const[m,X=0,Y=0,Z=0]of L){const q=dims(m);h=Math.max(h,Z+q[0]);b=Math.max(b,Math.hypot(X,Y)+q[1])}const z=high(x,y),f=Math.min(1.45/h,.86/b),a=lerp(.55,.16,U.uFar.value)+(still?0:.30*Math.sin(T*.55+s.a)),c=Math.cos(a),e=Math.sin(a);
      blob(x,y,z,.78*k);push(dyn("plinth",16),x,y,z,k,0,-9,0,WHITE,WHITE,13,.5);for(const[m,X=0,Y=0,Z=0]of L){const px=x+(X*c-Y*e)*f*k,py=y+(X*e+Y*c)*f*k,pz=z+(.31+Z*f)*k,g=f*k/(BIG.has(m)?1+U.uFar.value:1);push(dyn(m,60),px,py,pz,g,a,-9,0,METAL[s.first?0:1],WHITE,77,.5);
        if(line>0)for(const u of[-1,1])for(const v of[-1,1]){const o=line*tan*d,D=.22*k,at=i=>o*(u*E[i]+v*E[4+i])-D*E[8+i];push(dyn(m,60),px+at(0),py+at(1),pz+at(2),g,a,-9,0,RIM,WHITE,205,.5)}}}
  }
  const token=(c,x,y,z,k)=>push(dyn("co"+c,40),x,y,z,k,0,-9,0,FOUR[c].map(v=>v/255),WHITE,13,.5);
  function crewsNow(){
    if(!team)return;fetchCrowd();const T=U.uT.value,at={},tan=2*Math.tan(cam.fov*Math.PI/360)/Ht;
    for(const c of team){
      if(c.state==="go"&&c.a!==c.b){
        const R=(routes=routes||createRoutes(map,path))(c.a,c.b);let s=clamp(c.f,0,1)*R.len,leg=R.L[R.L.length-1];for(const l of R.L){if(s<=l.p.len){leg=l;break}s-=l.p.len}
        const q=spot(leg.p,leg.back?leg.p.len-s:s,0),wet=leg.sea||q[4],m=wet?view.t<3?"sailship":"steamship":c.kind===2?"lorry":c.kind===1?"loco":"cart",u=tan*Math.hypot(cam.position.x-q[0],cam.position.y-q[1],cam.position.z),k=Math.max(wet?1:c.kind===1?1.35:1.8,(wet?small?26:32:c.kind===1?small?17:22:small?25:32)*u/(2*dims(m)[1]));
        if(c.co>=0)token(c.co,q[0],q[1],wet?.04:q[2]+.03,dims(m)[1]*k*(wet?.95:1.05));
        if(!wet)blob(q[0],q[1],q[2],dims(m)[1]*k*.95);const yaw=c.yaw=turn(c.yaw??q[3]+(leg.back?Math.PI:0),q[3]+(leg.back?Math.PI:0),.14);push(dyn(m,40),q[0],q[1],wet?0:q[2],k,yaw,-9,0,m==="lorry"?CARS[6]:WHITE,WHITE,13,.5);
        let on=[q[0],q[1],(wet?.55:.8)*dims(m)[0]*k+(wet?0:q[2])];if(m==="loco"){const r=spot(leg.p,(leg.back?leg.p.len-s:s)-(leg.back?-1:1)*.66*k,0);push(dyn("wagon",80),r[0],r[1],r[2],k,yaw,-9,0,wag[c.id%2],WHITE,13,.5);on=[r[0],r[1],r[2]+.8*dims("wagon")[0]*k]}
        trio(on[0],on[1],on[2],(small?16:20)*u,-1.45,STAND,T*4+c.id,0);          // the builders ride on it
        continue}
      if(c.state==="work"&&c.site&&cur.d<150&&sites3.some(s=>s.job===c))continue;      // seen from near, this crew stands at its building site
      if(c.state==="work"&&cur.d<150){const l=spots(c.a),n=at[c.a+"w"]=(at[c.a+"w"]??0)+1,p=l[Math.min(l.length-1,n+1)];trio(p[0],p[1],p[2],manHigh()*1.05,2.2,WORK,T*4.8+c.id*2);continue}      // new stoves, motors, walls: work in the houses, seen in the streets
      const t=map.towns[c.a],n=at[c.a]=(at[c.a]??-1)+1,w=sideOf(c.a)+Math.ceil(n/2)*(c.co>=0?.8:.62)*(n%2?-1:1),lone=c.co>0&&cur.d>=150,TW=U.uTown.value[c.a],MM=midOf(c.a),r=(TW.z-1.5)*MM[2]+.6+n*.4,x=MM[0]+r*Math.cos(w),y=MM[1]+r*Math.sin(w),z=high(x,y),u=tan*Math.hypot(cam.position.x-x,cam.position.y-y,cam.position.z);
      if(c.state==="work"){const h=dims("crane")[0],k=Math.max(1.3,(lone?small?23:31:small?32:42)*u/h);blob(x,y,z,.34*k);push(dyn("crane",40),x,y,z,k,T*.45+c.id*2,-9,0,WHITE,WHITE,13,.5)}
      if(c.co>=0)token(c.co,x+(c.state==="work"?.25:0),y-(c.state==="work"?.15:0),z+.02,(lone?small?9:13:c.state==="work"?small?13:18:small?11:15)*u);if(lone)continue;      // from afar the crews of the others are a crane on their token
      const k=Math.max(manHigh(),(c.state==="work"?small?27:34:small?22:28)*u*sm(4,23,cur.d)),q=c.state==="work"?.8*k:0;trio(x+q,y-q*.4,z,k,-1.45+(c.state==="work"?.9:0),c.state==="work"?WORK:STAND,T*(c.state==="work"?4.8:4)+c.id*2);
    }
  }
  // ---------- the persons of the game on the map: they stand on a free place in the middle of a town, look at the player and walk to other towns. From afar they are drawn larger
  // places in a town where a person can be seen from the south: on land, beside the houses, with nothing high in front
  const SPOTS={};
  function spots(i){
    const v=view&&view.areas[i],t=map.towns[i],n=v?blocksOf(t,v):4,key=n+"";if(SPOTS[i]&&SPOTS[i].key===key)return SPOTS[i].l;const c=t.c,B=t.b.slice(0,n).map(b=>[b[0]/100,b[1]/100]),L=[],cx=c[0]/100,cy=c[1]/100;
    for(let y=-7;y<=5;y+=.45)for(let x=-7;x<=7;x+=.45){const X=cx+x,Y=cy+y;let ok=dry(X,Y)&&dry(X-.5,Y)&&dry(X+.5,Y)&&dry(X,Y-.4),s=Math.hypot(x,y*1.15);if(!ok)continue;for(const[a,b]of B){const dx=Math.abs(X-a),dy=Y-b;if(Math.max(dx,Math.abs(dy))<1.62){ok=false;break}if(dx<1.7&&dy>0&&dy<4.6)s+=(4.6-dy)*1.1}if(ok)L.push([s,X,Y])}
    L.sort((a,b)=>a[0]-b[0]);const o=[];for(const[,X,Y]of L){if(o.every(q=>Math.hypot(q[0]-X,q[1]-Y)>1.15))o.push([X,Y,high(X,Y)+.03]);if(o.length>5)break}if(!o.length)o.push([cx,cy,c[2]/100]);SPOTS[i]={key,l:o};return o;
  }
  const spotOf=(i,k)=>{const l=spots(i);return l[Math.min(l.length-1,k)]},heroes=new Map;let cast13=[];
  const wayOf=(a,b,f)=>{const R=(routes=routes||createRoutes(map,path))(a,b);let s=clamp(f,0,1)*R.len,leg=R.L[R.L.length-1];for(const l of R.L){if(s<=l.p.len){leg=l;break}s-=l.p.len}const q=spot(leg.p,leg.back?leg.p.len-s:s,0);return{q,yaw:q[3]+(leg.back?Math.PI:0),wet:leg.sea||q[4]}};
  function heroesNow(dt){
    if(!cast13.length)return;const T=U.uT.value,tan=2*Math.tan(cam.fov*Math.PI/360)/Ht,F=U.uFar.value;
    for(const c of cast13){
      let h=heroes.get(c.id);if(!h||h.P!==c.P){h&&h.gone();h=createHero(c.P,{mesh,own,scene});h.ready();heroes.set(c.id,h)}const px=(small?58:80)*(c.big||1);let x,y,z,yaw,k,wet=false,going=false;
      const size=(x,y,z)=>lerp(.235,Math.max(1.22,px*lerp(1,1.15,F)*tan*Math.hypot(cam.position.x-x,cam.position.y-y,cam.position.z-z)),sm(3.2,22,cur.d));
      if(c.b!==undefined&&c.b!==c.a){const w=wayOf(c.a,c.b,c.f);[x,y,z]=w.q;wet=!!w.wet;yaw=w.yaw;going=true;k=size(x,y,z);
        // from the place in the first town to the road, and from the road to the place in the next
        const p=spotOf(c.a,c.k||0),q=spotOf(c.b,c.k||0),e=clamp(c.f*14,0,1),g=clamp((1-c.f)*14,0,1);if(e<1){x=lerp(p[0],x,e);y=lerp(p[1],y,e);z=lerp(p[2],z,e)}if(g<1){x=lerp(q[0],x,g);y=lerp(q[1],y,g);z=lerp(q[2],z,g)}
        if(wet){const m=view.t<3?"sailship":view.t<10?"steamship":"ferry",s=Math.max(1.2,k*.95/dims(m)[0]);push(dyn(m,40),x,y,0,s,yaw,-9,0,WHITE,WHITE,13,.5);z=.42*dims(m)[0]*s}}
      else{const p=spotOf(c.a,c.k||0),w=[-2.15,-2.75,-1.55,2.7][c.k||0],M=midOf(c.a),R=(U.uTown.value[c.a].z-1.5)*M[2];k=size(p[0],p[1],p[2]);const X=M[0]+(R+.35*k)*Math.cos(w),Y=M[1]+(R+.35*k)*Math.sin(w);x=lerp(p[0],X,F);y=lerp(p[1],Y,F);z=lerp(p[2],high(X,Y),F);yaw=Math.atan2(cam.position.y-y,cam.position.x-x)+(c.turn||0)}
      h.yaw=h.yaw===undefined||still?yaw:turn(h.yaw,yaw,dt*(going?4:6));c.P.walk=going&&!wet?7.5:0;c.P.run(dt,still);if(c.light)c.light(c.a);h.at=[x,y,z,k];h.show(x,y,z,k,h.yaw,c.a,still);if(!wet)blob(x,y,z,.30*k);
      if(c.ring){const r=.42*k;push(dyn("ring",6),x,y,z+.03,r*(1+.05*Math.sin(T*3)),0,-9,0,WHITE,WHITE,13,.5)}
    }
  }
  function setHeroes(L){cast13=L||[];const on=new Set(cast13.map(c=>c.id));for(const[id,h]of heroes)if(!on.has(id)){h.gone();heroes.delete(id)}ask()}
  // the person below a point of the screen
  function hit(px,py){let b=null,bd=1;for(const[id,h]of heroes){if(!h.at)continue;const[x,y,z,k]=h.at,[X,Y]=api.project(x,y,z+k*.5),r=k/2/(2*Math.tan(cam.fov*Math.PI/360)/Ht*Math.hypot(cam.position.x-x,cam.position.y-y,cam.position.z-z)),d=Math.max(Math.abs(px-X)/Math.max(18,r*.62),Math.abs(py-Y)/Math.max(24,r*1.1));if(d<bd){bd=d;b=id}}return b}
  // ---------- choice of an area: a soft mask of its outline
  let sel=-1,selGoal=0,paintGoal=0;
  function outline(i){
    const f=new Float32Array(SW*SH),B=[-190,-172,200,205];for(const p of map.areas[i])for(let r=0;r<SH;r++){const y=B[3]-(r+.5)/SH*377,X=[];for(let a=0,n=p.length/2,b=n-1;a<n;b=a++){const y0=p[2*b+1]/10,y1=p[2*a+1]/10;if((y0>y)!==(y1>y))X.push((p[2*b]+(p[2*a]-p[2*b])*(y-y0)/(y1-y0))/10)}X.sort((a,b)=>a-b);for(let k=0;k+1<X.length;k+=2){const x0=(X[k]+190)/390*SW,x1=(X[k+1]+190)/390*SW;for(let c=Math.max(0,Math.floor(x0));c<=Math.min(SW-1,Math.floor(x1));c++)f[r*SW+c]=Math.max(f[r*SW+c],Math.min(c+1,x1)-Math.max(c,x0))}}
    const h=new Float32Array(SW*SH);for(let n=0;n<2;n++){for(let r=0;r<SH;r++)for(let c=0;c<SW;c++){const i=r*SW+c;h[i]=(f[r*SW+Math.max(0,c-1)]+f[i]*2+f[r*SW+Math.min(SW-1,c+1)])/4}for(let r=0;r<SH;r++)for(let c=0;c<SW;c++){const i=r*SW+c;f[i]=(h[Math.max(0,r-1)*SW+c]+h[i]*2+h[Math.min(SH-1,r+1)*SW+c])/4}}
    for(let i=0;i<f.length;i++)selD[i]=f[i]*255;selT.needsUpdate=true;
  }
  const inArea=(x,y)=>{x*=10;y*=10;for(let i=0;i<13;i++)for(const p of map.areas[i]){let c=false;for(let a=0,n=p.length/2,b=n-1;a<n;b=a++)if((p[2*a+1]>y)!==(p[2*b+1]>y)&&x<(p[2*b]-p[2*a])*(y-p[2*a+1])/(p[2*b+1]-p[2*a+1])+p[2*a])c=!c;if(c)return i}return-1};
  // the area a thing belongs to that is let go at (x, y): the one below it, or the nearest of the allowed ones within reach (for the sea and the edges of the coast)
  function nearest(x,y,ok,reach=9){const i=inArea(x,y);if(i>=0&&(!ok||ok[i]))return i;let b=-1,bd=reach*10;x*=10;y*=10;for(let a=0;a<13;a++){if(ok&&!ok[a])continue;for(const p of map.areas[a])for(let q=0;q<p.length;q+=4){const d=Math.hypot(p[q]-x,p[q+1]-y);if(d<bd){bd=d;b=a}}for(const o of map.towns[a].s.O){const d=Math.hypot(o[0]/10-x,o[1]/10-y)*.8;if(d<bd){bd=d;b=a}}}return b>=0?b:i}
  // ---------- camera: a place on the ground, distance, direction, height; it glides to its goal
  let W=2,Ht=2,pad={l:0,r:0,t:0,b:0},off=[0,0];// the whole country with the frame of Bornholm fits into the free part of the canvas
  const EDGE=[...map.areas.flatMap(a=>a.flatMap(p=>{const o=[];for(let i=0;i<p.length;i+=16)o.push([p[i]/10,p[i+1]/10]);return o})),[U.uFrame.value.x,U.uFrame.value.y],[U.uFrame.value.x,U.uFrame.value.w],[U.uFrame.value.z,U.uFrame.value.y],[U.uFrame.value.z,U.uFrame.value.w]];
  let homeKey="",homeV=null;
  function HOME(){
    const key=[W,Ht,pad.l,pad.r,pad.t,pad.b].join();if(key===homeKey)return{...homeV};const fw=Math.max(120,W-pad.l-pad.r)*.965,fh=Math.max(120,Ht-pad.t-pad.b)*.955,el=53,F=Ht/(2*Math.tan(27*Math.PI/360)),se=Math.sin(el*Math.PI/180),ce=Math.cos(el*Math.PI/180);let x=-13,y=14,d=700;
    for(let n=0;n<14;n++){let u0=9,u1=-9,v0=9,v1=-9;for(const[X,Y]of EDGE){const q=d+ce*(Y-y),u=(X-x)/q,v=se*(Y-y)/q;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}x+=(u0+u1)/2*d;y+=(v0+v1)/2*d/se;d*=Math.max((u1-u0)*F/fw,(v1-v0)*F/fh)}
    homeKey=key;homeV={x,y,d,az:0,el};return{...homeV}
  }
  const cur={x:-13,y:14,d:800,az:0,el:53},goal={...cur};let fly=null;
  let deck=null;
  // the towns of a list (or points [x, y]) fill the free part of the window
  function frameOf(L){
    const Q=L.flatMap(i=>Array.isArray(i)?[i]:map.areas[i].flatMap(p=>{const o=[];for(let j=0;j<p.length;j+=16)o.push([p[j]/10,p[j+1]/10]);return o})),fw=Math.max(120,W-pad.l-pad.r)*.94,fh=Math.max(120,Ht-pad.t-pad.b)*.90,F=Ht/(2*Math.tan(27*Math.PI/360));let x=0,y=0,d=300,el=50;
    for(const[X,Y]of Q){x+=X/Q.length;y+=Y/Q.length}
    for(let n=0;n<14;n++){el=elOf(d);const se=Math.sin(el*Math.PI/180),ce=Math.cos(el*Math.PI/180);let u0=9,u1=-9,v0=9,v1=-9;for(const[X,Y]of Q){const q=Math.max(20,d+ce*(Y-y)),u=(X-x)/q,v=se*(Y-y)/q;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}x+=(u0+u1)/2*d;y+=(v0+v1)/2*d/se;d*=Math.max((u1-u0)*F/fw,(v1-v0)*F/fh)}
    const h=HOME();return d>h.d*.96?h:{x,y,d:Math.max(60,d),az:0,el};
  }
  let pace=0,paceTo=0;                                            // a flight begins softly and runs at its own speed (glide)
  let strayed=false;                                             // the visitor has moved the map since the last home or visit
  const home=now=>{strayed=false;deck=null;Object.assign(goal,HOME());if(now){Object.assign(cur,goal)}sel=-1;selGoal=0;ask()};
  function visit(i,k=1,now=false,more){strayed=false;const t=map.towns[i],fw=Math.max(120,W-pad.l-pad.r),fh=Math.max(120,Ht-pad.t-pad.b),tan=Math.tan(27*Math.PI/360),r=Math.max(t.R/100,7)+4;const d=Math.max(2.15*r*Ht/(2*tan)/fw,2.0*r*.62*Ht/(2*tan)/fh)*k;Object.assign(goal,{x:t.c[0]/100,y:t.c[1]/100,d,az:0,el:elOf(d)-3},more);if(now)Object.assign(cur,goal);ask()}
  function limit(){const h=HOME();goal.d=clamp(goal.d,.36,h.d*1.12);const f=1-clamp(goal.d/h.d,0,1);goal.x=clamp(goal.x,lerp(h.x,-185,f**.6),lerp(h.x,185,f**.6));goal.y=clamp(goal.y,lerp(h.y,-165,f**.6),lerp(h.y,195,f**.6))}
  function place(){
    const e=cur.el*Math.PI/180,[dx,dy]=eyeOffset(cur),x=cur.x+dx,y=cur.y+dy;
    const b=eyeBlend(cur.d),h=Math.sin(e)*cur.d,lens=optics(cur.d,W<Ht);
    const z=b?lerp(1+h,eyeZ(x,y,deck,high),b):1+h;
    cam.position.set(x,y,z);cam.up.set(0,0,1);cam.lookAt(cur.x,cur.y,z-h);
    cam.fov=lens.fov;cam.near=lens.near;cam.far=cur.d*9+500;U.uNear.value=cam.near;cam.aspect=W/Ht;
    cam.setViewOffset(W,Ht,off[0],off[1],W,Ht);cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();U.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);U.uEye.value.copy(cam.position);U.uFog.value.set(lerp(cur.d*1.25+20,3,b),lerp(cur.d*4.2+260,54,b));
    U.uPx.value=2*Math.tan(cam.fov*Math.PI/360)/Ht;
    dome.visible=cur.d<42;
    if(dome.visible){
      loadDetail();
      U.uLens.value.copy(cam.matrixWorld).setPosition(0,0,0).multiply(cam.projectionMatrixInverse);
    }
    const m=cam.matrixWorld.elements;U.uRight.value.set(m[0],m[1],m[2]);U.uUp.value.set(m[4],m[5],m[6]);
  }
  const ray=new Vector3();function ground(px,py,z=.62){ray.set(px/W*2-1,1-py/Ht*2,.5).unproject(cam).sub(cam.position);if(cur.d<3)z=cam.position.z-.2;
    const t=(z-cam.position.z)/ray.z;return t>0&&(cur.d>=3||t<6)?[cam.position.x+ray.x*t,cam.position.y+ray.y*t]:null}
  // ---------- pointer, wheel, fingers, keys
  const ptr=new Map();let moved=0,pinch=null,free=false;
  const rel=e=>{const b=canvas.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  const down=e=>{if(!free)return;canvas.setPointerCapture?.(e.pointerId);ptr.set(e.pointerId,rel(e));moved=0;pinch=null;fly=null;paceTo=0;canvas.classList.add("drag")};
  const move=e=>{
    const p=rel(e);if(!ptr.has(e.pointerId)){if(e.pointerType==="mouse"&&o.onHover){const g=ground(...p);o.onHover(g?inArea(...g):-1,...p)}return}
    const q=ptr.get(e.pointerId);
    if(ptr.size===1){const dx=p[0]-q[0],dy=p[1]-q[1];moved+=Math.abs(dx)+Math.abs(dy);if(moved<5&&e.pointerType!=="mouse"){return}
      if(e.buttons&2||e.shiftKey){steer(goal,dx*.25,dy*.18);cur.az=goal.az;cur.el=goal.el;if(goal.d<6.6){cur.x=goal.x;cur.y=goal.y}}
      else if(goal.d<4){slide(goal,dx,dy,Ht);limit();cur.x=goal.x;cur.y=goal.y}
      else{const a=ground(...q),b=ground(...p);if(a&&b){goal.x+=a[0]-b[0];goal.y+=a[1]-b[1];limit();cur.x=goal.x;cur.y=goal.y}}
      ptr.set(e.pointerId,p)}
    else if(ptr.size===2){const other=[...ptr].find(([k])=>k!==e.pointerId)[1],D=Math.hypot(p[0]-other[0],p[1]-other[1]),D0=Math.hypot(q[0]-other[0],q[1]-other[1])||1,an=Math.atan2(p[1]-other[1],p[0]-other[0]),a0=Math.atan2(q[1]-other[1],q[0]-other[0]);moved+=9;const c=[(p[0]+other[0])/2,(p[1]+other[1])/2],g=ground(...c);zoom(D0/D,g,true);let da=(an-a0)*180/Math.PI;if(da>180)da-=360;if(da<-180)da+=360;steer(goal,da*.8,0);Object.assign(cur,goal);ptr.set(e.pointerId,p)}
    if(moved>=5)strayed=true;ask()};
  function zoom(f,g,now){const d0=goal.d;goal.d*=f;limit();const k=1-goal.d/d0;if(g&&k>0&&d0>4){goal.x+=(g[0]-goal.x)*k;goal.y+=(g[1]-goal.y)*k}
    // Preserve the visitor's pitch when walking at eye height.
    if(d0>1.05||goal.d>1.05)goal.el=elOf(goal.d);
    if(goal.d>6.6)deck=null;
    limit();if(now)Object.assign(cur,goal);strayed=true;ask()}
  const up=e=>{if(!ptr.has(e.pointerId))return;const p=rel(e);ptr.delete(e.pointerId);canvas.classList.remove("drag");if(moved<6&&free&&o.onHero){const w=hit(...p);if(w){o.onHero(w);return}}if(moved<6&&free&&o.onFolk){const n=hitFolk(...p);if(n){o.onFolk(askFolk(n));return}}if(moved<6&&free&&o.onPick){const g=ground(...p);if(g){let best=-1,bd=1e9;map.towns.forEach((t,i)=>{const m=midOf(i),d=Math.hypot(g[0]-m[0],g[1]-m[1]-1)/(t.R/100);if(d<bd){bd=d;best=i}});o.onPick(bd<1.15?best:inArea(...g),...p)}}};
  const wheel=e=>{if(!free)return;e.preventDefault();zoom(Math.exp(clamp(e.deltaY,-120,120)*(e.ctrlKey?.006:.0016)),ground(...rel(e)))};
  canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",e=>{ptr.delete(e.pointerId);canvas.classList.remove("drag")});canvas.addEventListener("pointerleave",()=>o.onHover&&o.onHover(-1));canvas.addEventListener("wheel",wheel,{passive:false});canvas.addEventListener("contextmenu",e=>free&&e.preventDefault());
  // ---------- pictures: every frame while something moves, one picture at rest when the visitor wants no motion
  let ratio=1,raf=0,last=0,slow=0,quick=0,alive=true,still=!!o.still,night=o.night?1:0,nightGoal=night,swing=null,stopped=false;
  // an hour of the control room: how dark it is, how fast the rotors turn, which towns have light
  let gust=1,gustGoal=1;
  const mixC=(a,b,k,to)=>to.set(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k));
  function sky(){let k=night;if(swing){const f=(U.uT.value-swing.t)/swing.d;if(f>=1)swing=null;else{const b=sm(.18,.42,f)*(1-sm(.66,.92,f));k=night<.5?b*.92:1-b}}
    U.uMix.value=k;mixC(DAY.sunC,NIGHT.sunC,sm(0,.8,k),U.uSunC.value);mixC(DAY.sky,NIGHT.sky,k,U.uSkyC.value);mixC(DAY.gnd,NIGHT.gnd,k,U.uGndC.value);
    const street=1-sm(3,14,cur.d);
    U.uSkyC.value.multiplyScalar(1-.22*street*(1-k));
    U.uGndC.value.multiplyScalar(1-.30*street*(1-k));mixC(DAY.haze,NIGHT.haze,k,U.uHaze.value);if(k>.02&&k<.98){const d=Math.sin(k*Math.PI);U.uSunC.value.multiply(new Vector3(1+.10*d,1-.18*d,1-.42*d));U.uHaze.value.multiply(new Vector3(1+.30*d,1-.02*d,1-.18*d))}}
  // the season glides to its goal; the light of winter is colder, and the snow lights things from below
  let year=SUMMER,yearGoal=SUMMER,round=null,cold=false;
  function seasons(dt){if(round){const f=(U.uT.value-round.t)/round.d;yearGoal=f<1?seasonOf((.36+f)%1,cold):SUMMER;if(f>=1)round=null}
    if(year!==yearGoal){const k=still?1:1-Math.exp(-dt*(round?9:2.2));let far=0;year=year.map((x,i)=>{const d=yearGoal[i]-x;far=Math.max(far,Math.abs(d));return x+d*k});if(far<.002||still)year=yearGoal}
    const[a,b,c,w,f,snow,leaf,ice]=year;U.uYa.value.set(a,b,c,w);U.uYb.value.set(f,ice);if(w>0){const d=1-U.uMix.value;U.uSunC.value.multiply(new Vector3(1-.13*w,1-.07*w,1+.03*w));U.uGndC.value.multiplyScalar(1+.75*w);U.uSkyC.value.multiply(new Vector3(1-.06*w*d,1-.02*w*d,1+.03*w*d))}
    const dry1=leaf*.30*clamp((95-cur.d)/40,0,1),fall=still?0:Math.max(snow*(cur.d>200?.7:1),dry1);flM.visible=fall>.01;if(fall>.01){U.uFk.value.set(fall,snow>=dry1?0:1);U.uFl.value.set(cur.x,cur.y,0,clamp(cur.d*1.35,16,470))}}
  function draw(dt){
    U.uStill.value=still?1:0;
    if(paceTo){pace+=(paceTo-pace)*(1-Math.exp(-dt*2.2));if(Math.abs(Math.log(goal.d/cur.d))<.012&&Math.hypot(goal.x-cur.x,goal.y-cur.y)<cur.d*.01)paceTo=0}
    U.uT.value+=dt;const T=U.uT.value,k=1-Math.exp(-dt*(paceTo?pace:4.2));
    if(still){Object.assign(cur,goal);night=nightGoal}
    const rise=paceTo?.42*Math.hypot(goal.x-cur.x,goal.y-cur.y):0;cur.d*=Math.exp(Math.log((goal.d+rise)/cur.d)*k);     // on the way to another town the camera rises
    cur.x=lerp(cur.x,goal.x,k);cur.y=lerp(cur.y,goal.y,k);cur.az=goal.az+(1-k)*Math.atan2(Math.sin((cur.az-goal.az)*Math.PI/180),Math.cos((cur.az-goal.az)*Math.PI/180))*180/Math.PI;cur.el=lerp(cur.el,rise>1?elOf(goal.d+rise):goal.el,k);{const f=still?1:k,x=(pad.r-pad.l)/2,y=(pad.b-pad.t)/2;off=[lerp(off[0],x,f),lerp(off[1],y,f)]}night=Math.abs(nightGoal-night)<.004?nightGoal:lerp(night,nightGoal,1-Math.exp(-dt*3));U.uSel.value=lerp(U.uSel.value,selGoal,still?1:1-Math.exp(-dt*7));U.uPaint.value=lerp(U.uPaint.value,paintGoal,still?1:1-Math.exp(-dt*11));if(U.uPaint.value<.004&&!paintGoal)U.uPaint.value=0;tide.step(dt,still);U.uReal.value=lerp(U.uReal.value,tide.on?0:realGoal,still?1:1-Math.exp(-dt*2.4));if(U.uReal.value<.004&&!realGoal)U.uReal.value=0;U.uOld.value=lerp(U.uOld.value,oldGoal,still?1:1-Math.exp(-dt*(realGoal&&!oldGoal?.7:2.4)));if(U.uOld.value<.004&&!oldGoal)U.uOld.value=0;U.uRealK.value=still?1:Math.min(1,U.uRealK.value+dt/1.7);U.uFourK.value=still?1:Math.min(1,U.uFourK.value+dt/1.7);U.uFour.value=lerp(U.uFour.value,tide.on?0:fourGoal,still?1:1-Math.exp(-dt*2.4));if(U.uFour.value<.004&&!fourGoal)U.uFour.value=0;sky();seasons(dt);gust=lerp(gust,gustGoal,1-Math.exp(-dt*3));U.uGo.value+=dt*(gust-1);for(let i=0;i<13;i++)if(lampK[i]!==lampG[i]){const g=lampG[i];lampK[i]=still||Math.abs(lampK[i]-g)<.01?g:lerp(lampK[i],g,1-Math.exp(-dt*9));U.uLight.value[i]=lamp0[i]*lampK[i]}
    CC.forEach((c,i)=>{const x=((c[0]+T*.42*(1+.2*i%3)+230)%470)-230;cl.P.array[i*4]=x;U.uCloud.value[i].set(x,c[1],c[2]*1.05,U.uCl.value*(1-U.uMix.value*.6))});cl.P.needsUpdate=true;U.uFar.value=.95*sm(150,460,cur.d);U.uCl.value=sm(170,420,cur.d)*(view&&view.clouds===0?0:.93);cl.m.visible=U.uCl.value>.01;
    place();if(view)run(still?0:dt);
    if(T<until&&!still){if(!dirty&&((T*30|0)%4===0))dirty=1;if(T-farT>.35)dirty=2}else if(until&&T>=until){until=0;dirty=2;const b=dying.length;dying=[];if(b)rebuild()}
    shadows();mirror.render(scene,cam,water,cur.d,still||!dt);composite(scene,cam,cur.d,U.uQuality.value);o.onFrame&&o.onFrame(api);
  }
  function frame(t){
    raf=0;if(stopped||!alive)return;const dt=last?Math.min(.05,(t-last)/1000):.016;
    if(last&&!still){const ms=t-last;if(ms>27)slow++;else if(ms<20)quick++;if(slow+quick>=50){const top=Math.min(devicePixelRatio||1,small?2:2);if(slow>24&&ratio>.8){ratio=Math.max(.8,ratio*.84);R.setPixelRatio(ratio);R.setSize(W,Ht,false)}else if(slow>24&&ms>75){
      // A crowded street should keep moving even when reflections or AO
      // cannot keep up. Never change the visitor’s reduced-motion choice.
      if(U.uQuality.value){U.uQuality.value=0;dirty=2}
      else if(ratio>.65){ratio=.65;R.setPixelRatio(ratio);R.setSize(W,Ht,false)}
    }else if(slow<3&&ratio<top&&!frame.max){ratio=Math.min(top,ratio*1.12);R.setPixelRatio(ratio);R.setSize(W,Ht,false);frame.n=(frame.n||0)+1;if(frame.n>4)frame.max=1}slow=quick=0}}
    last=t;draw(still?0:dt);if(!still)raf=requestAnimationFrame(frame);
  }
  function ask(){if(!raf&&alive&&!stopped&&!manual)raf=requestAnimationFrame(frame)}let manual=!!o.manual;
  const size=()=>{const b=canvas.getBoundingClientRect();W=Math.max(2,Math.round(b.width));Ht=Math.max(2,Math.round(b.height));R.setPixelRatio(ratio);R.setSize(W,Ht,false);ask()};
  ratio=o.ratio||Math.min(devicePixelRatio||1,small?1.75:1.5);size();new ResizeObserver(()=>{size();limit()}).observe(canvas);
  document.addEventListener("visibilitychange",()=>{alive=!document.hidden;last=0;if(alive)ask()});
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();stopped=true;o.onLost&&o.onLost()});
  const v=new Vector3(),tide=createRise({R,U,cam,picture,texture:im=>tex(im,RedFormat,true),meshes:shore,ask});
  const STEEP=()=>view?view.t>9?8:view.t>4?5:0:0;                    // over higher houses the camera looks down more steeply, into the streets
  // how far a place is from the camera; 0 when a house or a plant stands between (for the signs above the people of the main game)
  let walls=null;
  function sees(x,y,z){
    if(!walls||walls.of!==view||walls.a!==town3){const L=[];for(const p of items.values())if(p.t===town3&&p.t0<1e8){const[h,r]=dims(p.m);if(h*p.s>.3&&r*p.s>.25)L.push([p.x,p.y,p.z+h*p.s*.88,r*p.s*.72])}walls={of:view,a:town3,L}}
    const c=cam.position,dx=x-c.x,dy=y-c.y,l=dx*dx+dy*dy||1;
    for(const[X,Y,Z,r]of walls.L){const t=((X-c.x)*dx+(Y-c.y)*dy)/l;if(t>0&&t<1&&(c.x+dx*t-X)**2+(c.y+dy*t-Y)**2<r*r&&c.z+(z-c.z)*t<Z)return 0}
    return Math.sqrt(l+(z-c.z)**2);
  }
  const api={map,loadDetail,sees,get high(){return !!U.uQuality.value},quality(high){U.uQuality.value=high?1:0;dirty=2;ask()},set,home,visit,zoom,cur,goal,info:()=>R.info.render,get strayed(){return strayed},get ratio(){return ratio},
    size,pad(p,now){pad={...pad,...p};if(now)off=[(pad.r-pad.l)/2,(pad.b-pad.t)/2];ask()},free(x){free=x;canvas.style.touchAction=x?"none":""},still(x){still=x;last=0;ask()},stop(x){stopped=x;last=0;if(!x)ask()},
    // the time of the year, 0 to 1 from the first day of spring; below zero: summer (season.js)
    // round(d): from summer once through the year in d seconds. c: the long winter with ice on the sea
    round(d,c){cold=!!c;round=d&&!still?{t:U.uT.value,d}:null;if(!round)yearGoal=SUMMER;ask()},season(x,now,c){round=null;cold=!!c;yearGoal=seasonOf(x,cold);if(now)year=yearGoal;if(year!==yearGoal||now)ask()},get year(){return year},
    // the sea that rises: rise.to(metres, {at, cells}) (rise.js)
    rise:tide,
    hour(x){gustGoal=x?x.wind:1;for(let i=0;i<13;i++)lampG[i]=x&&x.lit?x.lit[i]:1;if(x)nightGoal=x.dark;ask()},
    night(x,now){nightGoal=x?1:0;if(now)night=nightGoal;ask()},swing(d){swing=d&&!still?{t:U.uT.value,d}:null},
    select(i){if(i>=0){if(i!==sel)outline(i);selGoal=1}else selGoal=0;sel=i;ask()},
    clouds(x){U.uCl.value=x},
    // while something is carried: which areas can have it and how well it stands there (levels 0 to 1, below zero: not possible), and the one below the hand
    paint(L){if(L){areaMap();U.uLev.value.set(L);U.uHov.value=-1}paintGoal=L?1:0;ask()},hover(i){U.uHov.value=i;ask()},
    at(px,py,ok,reach){const g=ground(px,py);return g?{a:nearest(g[0],g[1],ok,reach),x:g[0],y:g[1]}:{a:-1}},
    hold,holdAt(px,py){if(!held)return;const g=ground(px,py);held.on=!!g;if(g){held.gx=g[0];held.gy=g[1];if(held.new){held.x=g[0];held.y=g[1];held.new=false}}ask()},
    // the hand opens: the thing goes to the place that begins with key (of the last set), or to the town, or it is put back
    letGo(a,key){if(!held)return;held.end=true;if(a===undefined||a<0){held.on=false;ask();return}let t=null;if(key)for(const[k,x]of items)if(k.startsWith(key)&&x.t1<0){t=x;if(!held.first)break}const c=midOf(a);held.to=t?{x:t.x,y:t.y,z:t.z,s:t.s}:{x:c[0],y:c[1],z:1,s:.4};ask()},
    heroes:setHeroes,heroAt(id){const h=heroes.get(id);if(!h||!h.at)return null;const[x,y,z,k]=h.at,a=api.project(x,y,z),b=api.project(x,y,z+k);return[b[0],b[1],a[1]-b[1],x,y,z,k]},hit,
    // into the streets of a town: the camera comes down in front of the place where the persons stand
    street(i,now=false,d=0,more){strayed=false;d=d||clamp(28*Ht/844,17,31);const p=spotOf(i,0);Object.assign(goal,{x:p[0],y:p[1]+1.4,d,az:0,el:elOf(d)+STEEP()},more);if(now)Object.assign(cur,goal);sel=-1;selGoal=0;ask()},spots,
    // a flight with its own speed; the camera to a place on the ground; the first thing whose key begins with these letters
    glide(k){pace=0;paceTo=k},look(x,y,d,more){strayed=false;deck=more?.deck||null;Object.assign(goal,{x,y,d,az:0,el:elOf(d)},more);if(d<42)loadDetail();ask()},find(k){let b=null;for(const[n,x]of items)if(n.startsWith(k)&&x.m!=="blades"&&x.m!=="vanes"&&x.m!=="sails"&&x.m!=="wheel"&&(!b||x.t1<0)){b=x;if(x.t1<0)break}return b&&[b.x,b.y,b.z]},
    locations:()=>locations(map,items,sites3,team,spotOf),
    eyeStop(s){
      const t=map.towns[s.town],p=items.get(s.key);
      return s.kind==="streets"?streetLens(t,blocksOf(t,view.areas[s.town])):siteLens(t,s,p,SITES[p?.m]);
    },
    realm,four,owners(f){whose=f},prepare:J=>{fieldOf(J)},crews(L){team=L;if(!L||still)ask()},
    // the landmarks that stand: [{a: town, k: key (marks.js), first: gold or silver}]
    marks(L){stones=L||[];ask()},frame(L,now){strayed=false;Object.assign(goal,frameOf(L));if(now)Object.assign(cur,goal);sel=-1;selGoal=0;ask()},
    // who was tapped in the street: the place above the head on the screen while the person listens; for scripts: the persons that can be seen
    folkAt(){if(!asked||U.uT.value>asked.t1)return null;const q=asked.q;return api.project(q[0],q[1],q[2]+asked.h*1.12)},get near(){return near3},askFolk,feast:setFeast,
    // the people of a town are glad for some seconds
    cheer(i,s=5){joy[i]=U.uT.value+s;ask()},get folk(){return folk.length},get crowd(){return crowd},get works(){return works.length},
    // where the name of a town stands on the screen: above its roofs, or (low) at its southern edge
    town(i,low){const m=midOf(i),a=view?view.areas[i].age:0;low?v.set(m[0],m[1]-3.4-U.uFar.value*(U.uTown.value[i].z-1.5)*.9,.4):v.set(m[0],m[1]+2.2+U.uFar.value*(U.uTown.value[i].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][a]*(1+U.uFar.value));v.project(cam);return[(v.x*.5+.5)*W,(.5-v.y*.5)*Ht,v.z<1]},
    project(x,y,z){v.set(x,y,z).project(cam);if(Math.abs(v.z)>1)return[-1e5,-1e5];return[(v.x*.5+.5)*W,(.5-v.y*.5)*Ht]},
    step(dt,n=1){for(let i=0;i<n;i++)draw(dt)},get puffs(){return smG.instanceCount},smS,smQ,renderer:R,U};
  if(DEBUG)api.reach=n=>{const[a,c]=H.models[n].i,I=A["m.I"],P=A["m.P"],o=[0,0,0];for(let i=a;i<a+c;i++)for(let k=0;k<3;k++)o[k]=Math.max(o[k],Math.abs(P[I[i]*3+k])*8/32767);return o};      // how far a model reaches from its middle
  if(DEBUG)api.items=()=>items,api.moving=()=>moving,api.blobs=()=>Array.from({length:blG.instanceCount},(_,i)=>Array.from(blS.array.slice(4*i,4*i+4))),api.fleet=()=>fleet;
  if(DEBUG)api.heldInfo=()=>held&&{k:held.k,on:held.on,x:held.x,y:held.y,big:held.big,P:held.P.map(q=>[q.m,!!lists['h$'+q.m],lists['h$'+q.m]?.c,lists['h$'+q.m]?.cap,lists['h$'+q.m]?.m.visible])};
  if(DEBUG)api.put=out=>{view={...view,links:[]};items.clear();plotI.clear();src=[];glows=[];moving=[];out.forEach((x,i)=>items.set("d"+i,{key:"d"+i,z:0,s:1,a:0,A:WHITE,B:WHITE,t:13,seed:.5,t0:-9,t1:0,...x}));for(const x of out)if(x.smoke)src.push({m:x.m,x:x.x,y:x.y,z:0,a:x.a||0,s:x.s||1,p:x.smoke,d:x.dark||0});rebuild()},api.models=H.models,api.scene=scene;
  home(true);return api;
}
