// The living map of the game "Mill to Molecule": Denmark as a 3D model with sea, light and weather.
// The land follows the height data (drawn 20 times too high), the towns, plants, lines and ships are drawings of the state of the game.
// Bundled by esbuild into assets/js/game/world.js (see README). Data: assets/models/denmark-2.bin, assets/img/game/world/*.
import {WebGLRenderer,Scene,PerspectiveCamera,Matrix4,Vector2,Vector3,Vector4,BufferGeometry,InstancedBufferGeometry,BufferAttribute,InstancedBufferAttribute,DynamicDrawUsage,RawShaderMaterial,GLSL3,Mesh,LineSegments,Texture,DataTexture,WebGLRenderTarget,DepthTexture,RedFormat,RGBAFormat,FloatType,UnsignedByteType,UnsignedShortType,NearestFilter,LinearFilter,LinearMipmapLinearFilter,RepeatWrapping,LessEqualCompare,LinearSRGBColorSpace,NoColorSpace,CustomBlending,OneFactor,OneMinusSrcAlphaFactor,DoubleSide,FrontSide,Sphere} from "three";
import * as S from "./shaders.js";
import {compose,rand,CARS,WHITE} from "./town.js";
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
const DAY={sun:[-.52,.36,.80],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.90]},NIGHT={sun:[-.42,.40,.86],sunC:[.13,.17,.30],sky:[.052,.078,.155],gnd:[.028,.032,.050],haze:[.030,.050,.095]};
const CC=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];                    // the clouds: place and size

export async function createWorld(canvas,o={}){
  const small=!!o.small,[{H,A},mask,base,sea]=await Promise.all([readMap(),picture("mask"),picture("base"),picture("sea")]);
  const R=new WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance",stencil:false});R.outputColorSpace=LinearSRGBColorSpace;R.autoClear=true;R.setClearColor(0x9fc4d6,1);R.info.autoReset=true;R.sortObjects=true;
  const gl=R.getContext(),map={...H.map,hub:{}};for(const k in H.models)if(H.models[k].hub)map.hub[k]=H.models[k].hub;map.ccs=[[-118,96],[-150,30],[-96,150]];
  const v3=a=>new Vector3(...a),U={uT:{value:0},uMix:{value:o.night?1:0},uPx:{value:1},uSun:{value:v3(DAY.sun).normalize()},uSunC:{value:v3(DAY.sunC)},uSkyC:{value:v3(DAY.sky)},uGndC:{value:v3(DAY.gnd)},uHaze:{value:v3(DAY.haze)},uEye:{value:new Vector3()},uFog:{value:new Vector2(300,900)},uShF:{value:new Matrix4()},uShN:{value:new Matrix4()},uShP:{value:new Vector4(1/2048,0,.0009,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:CC.map(()=>new Vector4())},uVP:{value:new Matrix4()},uLight:{value:new Float32Array(14)},uRight:{value:new Vector3()},uUp:{value:new Vector3()},uWind:{value:new Vector2(.94,-.34)},
    uScale:{value:new Vector3(450,450,8)},uBox:{value:new Vector4(-190,-172,200,205)},uBoxS:{value:new Vector4(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uTown:{value:map.towns.map(t=>new Vector4(t.c[0]/100,t.c[1]/100,4,0))},uFrame:{value:new Vector4(...map.frame.map(x=>x/100))},uWay:{value:Array.from({length:15},()=>new Vector4())},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1}};
  const tex=(im,f,mip,gen)=>{const t=new Texture(im);t.format=f;t.flipY=false;t.colorSpace=NoColorSpace;t.minFilter=mip?LinearMipmapLinearFilter:LinearFilter;t.magFilter=LinearFilter;t.generateMipmaps=!!mip;t.anisotropy=small?2:4;t.needsUpdate=true;return t};
  U.uMask={value:tex(mask,RedFormat,true)};U.uBase={value:tex(base,RGBAFormat,true)};U.uSea={value:tex(sea,RedFormat,false)};
  const P=new Float32Array(64*4);H.pal.forEach((h,i)=>P.set([...lin(h),1],i*4));const pt=new DataTexture(P,64,1,RGBAFormat,FloatType);pt.needsUpdate=true;U.uPal={value:pt};
  const all=new Sphere(new Vector3(),1e5),scene=new Scene(),cast=new Scene(),mat=(v,f,p={})=>new RawShaderMaterial({glslVersion:GLSL3,uniforms:U,vertexShader:v,fragmentShader:f,...p}),pm={transparent:true,depthWrite:false,blending:CustomBlending,blendSrc:OneFactor,blendDst:OneMinusSrcAlphaFactor};
  const mesh=(g,m,ord=0,C=Mesh,to=scene)=>{g.boundingSphere=all;const x=new C(g,m);x.frustumCulled=false;x.renderOrder=ord;x.matrixAutoUpdate=false;to.add(x);return x};
  // pictures made once: fields, tree tops and noise; waves
  const bake=(f,n)=>{const t=new WebGLRenderTarget(n,n,{format:RGBAFormat,type:UnsignedByteType,minFilter:LinearMipmapLinearFilter,magFilter:LinearFilter,wrapS:RepeatWrapping,wrapT:RepeatWrapping,generateMipmaps:true,depthBuffer:false});t.texture.anisotropy=small?2:4;t.texture.colorSpace=NoColorSpace;const g=new BufferGeometry();g.setAttribute("position",new BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const s=new Scene();mesh(g,mat(S.FULLV,f,{depthTest:false,depthWrite:false,uniforms:{}}),0,Mesh,s);R.setRenderTarget(t);R.render(s,cam);R.setRenderTarget(null);return t.texture};
  const cam=new PerspectiveCamera(27,1,1,4000);cam.up.set(0,0,1);
  U.uTile={value:bake(S.TILEF,1024)};U.uWave={value:bake(S.WAVEF,512)};
  const SW=512,SH=Math.round(512*377/390),selD=new Uint8Array(SW*SH),selT=new DataTexture(selD,SW,SH,RedFormat,UnsignedByteType);selT.minFilter=selT.magFilter=LinearFilter;selT.unpackAlignment=1;selT.needsUpdate=true;U.uSelT={value:selT};
  // ---------- land, coast, sea
  const n16=(a,c)=>new BufferAttribute(a,c,true),i8=(a,c)=>new BufferAttribute(a,c,true);
  const depthM=(def,v,uni)=>new RawShaderMaterial({glslVersion:GLSL3,uniforms:{...U,uVP:DV,...uni},vertexShader:v,fragmentShader:S.DEPTHF,defines:def,side:DoubleSide,colorWrite:false}),DV={value:new Matrix4()};
  for(const[n,q]of[["dk",0],["nb",1]]){
    const g=new BufferGeometry();g.setIndex(new BufferAttribute(A[n+".I"],1));g.setAttribute("position",n16(A[n+".P"],3));g.setAttribute("aN",i8(A[n+".N"],2));g.setAttribute("aS",n16(A[n+".S"],1));const def=q?{QUIET:1}:{};mesh(g,mat(S.LANDV,S.LANDF,{defines:def}),1);if(!q)mesh(g,depthM({},S.LANDV),0,Mesh,cast);
    // the walls of the coast
    const E=A[n+".E"],p=A[n+".P"],m=E.length/2,W=new Float32Array(m*12),N=new Float32Array(m*12),I=new Uint32Array(m*6),s=[450/32767,450/32767,8/32767];
    for(let e=0;e<m;e++){const a=E[2*e]*3,b=E[2*e+1]*3,x0=p[a]*s[0],y0=p[a+1]*s[1],z0=p[a+2]*s[2],x1=p[b]*s[0],y1=p[b+1]*s[1],z1=p[b+2]*s[2],l=Math.hypot(x1-x0,y1-y0)||1,nx=(y1-y0)/l,ny=(x0-x1)/l;W.set([x0,y0,z0,x1,y1,z1,x1,y1,-.3,x0,y0,-.3],e*12);for(let i=0;i<4;i++)N.set([nx,ny,.12],e*12+i*3);I.set([e*4,e*4+2,e*4+1,e*4,e*4+3,e*4+2],e*6)}
    const w=new BufferGeometry();w.setIndex(new BufferAttribute(I,1));w.setAttribute("position",new BufferAttribute(W,3));w.setAttribute("aW",new BufferAttribute(N,3));const Uw={...U,uScale:{value:new Vector3(1,1,1)}};mesh(w,new RawShaderMaterial({glslVersion:GLSL3,uniforms:Uw,vertexShader:S.LANDV.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:S.LANDF,defines:{...def,WALL:1},side:DoubleSide}),1);
    if(!q)mesh(w,new RawShaderMaterial({glslVersion:GLSL3,uniforms:{...Uw,uVP:DV},vertexShader:S.LANDV.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:S.DEPTHF,defines:{WALL:1},side:DoubleSide,colorWrite:false}),0,Mesh,cast);
  }
  {const g=new BufferGeometry(),r=2600;g.setAttribute("position",new BufferAttribute(new Float32Array([-r,-r,0,r,-r,0,r,r,0,-r,r,0]),3));g.setIndex([0,1,2,0,2,3]);mesh(g,mat(S.SEAV,S.SEAF),2)}
  // ---------- models that stand on the map many times: one list for each kind
  const MP=n16(A["m.P"],3),MN=i8(A["m.N"],2),MC=new BufferAttribute(A["m.C"],1),MK=new BufferAttribute(A["m.K"],1),MS=n16(A["m.S"],1),MU=new BufferAttribute(A["m.U"],2),MI=A["m.I"];
  const SPIN={sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},FL=new Set(["sailship","steamship","cargo","greenship","ferry","fishing"]),mats={};
  const matOf=n=>{const k=SPIN[n]?n:FL.has(n)?"float":"solid";return mats[k]||(mats[k]=[k==="solid"?{}:k==="float"?{FLOATS:1}:{ROTOR:SPIN[n],...(n==="wheel"?{WHEEL:1}:{})}].map(d=>[mat(S.MODELV,S.MODELF,{defines:d,side:DoubleSide}),depthM(d,S.MODELV)])[0])};
  const lists={};
  function list(n,cap,dyn){
    const h=H.models[n],g=new InstancedBufferGeometry();g.setIndex(new BufferAttribute(MI.subarray(h.i[0],h.i[0]+h.i[1]),1));g.setAttribute("position",MP);g.setAttribute("aN",MN);g.setAttribute("aC",MC);g.setAttribute("aK",MK);g.setAttribute("aS",MS);g.setAttribute("aU",MU);
    const at=(k,a,c,norm)=>{const b=new InstancedBufferAttribute(a,c,norm);b.setUsage(DynamicDrawUsage);g.setAttribute(k,b);return b},l={n,cap,g,P:at("iP",new Float32Array(cap*4),4),R:at("iR",new Float32Array(cap*4),4),A:at("iA",new Uint8Array(cap*4),4,true),B:at("iB",new Uint8Array(cap*4),4,true),c:0};
    const[m,d]=n==="cloud"?[mat(S.MODELV,S.CLOUDF,pm),null]:matOf(n);l.m=mesh(g,m,n==="cloud"?9:0);if(d&&!FL.has(n)&&!dyn)l.d=mesh(g,d,0,Mesh,cast);g.instanceCount=0;return lists[n]=l;
  }
  const BIG=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char"]);
  const push=(l,x,y,z,s,a,t0,t1,CA,CB,t,seed)=>{if(BIG.has(l.n))t+=32;const i=l.c++;l.P.array.set([x,y,z,s],i*4);l.R.array.set([Math.cos(a),Math.sin(a),t0,t1],i*4);l.A.array.set([CA[0]*255,CA[1]*255,CA[2]*255,seed*255],i*4);l.B.array.set([CB[0]*255,CB[1]*255,CB[2]*255,t],i*4)};
  const SHARED=["position","aN","aC","aK","aS","aU"],drop=l=>{scene.remove(l.m);l.d&&cast.remove(l.d);l.g.setIndex(null);for(const k of SHARED)l.g.deleteAttribute(k);l.g.dispose()};      // the points of the models are shared: only the list itself goes
  const flush=l=>{l.g.instanceCount=l.c;for(const k of["P","R","A","B"])l[k].needsUpdate=true;l.m.visible=l.c>0;if(l.d)l.d.visible=l.c>0};
  const quad=()=>{const g=new InstancedBufferGeometry();g.setAttribute("position",new BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);return g};
  const inst=(g,k,cap,c,norm)=>{const b=new InstancedBufferAttribute(norm?new Uint8Array(cap*c):new Float32Array(cap*c),c,!!norm);b.setUsage(DynamicDrawUsage);g.setAttribute(k,b);return b};
  // streets and yards: a quarter of a block each; the inner corner of the quarter lies in the middle of the block
  const plotG=new InstancedBufferGeometry();plotG.setAttribute("position",new BufferAttribute(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3));plotG.setIndex([0,1,2,0,2,3]);
  const PC=1400,pP=inst(plotG,"iP",PC,4),pR=inst(plotG,"iR",PC,4),pA=inst(plotG,"iA",PC,4,true);mesh(plotG,mat(S.PLOTV,S.PLOTF,{...pm}),3);
  // ---------- railways, roads, wires
  {const V=[],W=[],I=[];map.ways.forEach((w,i)=>{const Q=w.p;for(const[off,hw,kind]of[[0,.30,0],[.78,.27,1]]){let o0=-1,u=0;for(let k=0;k<Q.length;k++){const a=Q[Math.max(0,k-1)],b=Q[Math.min(Q.length-1,k+1)],p=Q[k];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;if(k)u+=Math.hypot(p[0]-Q[k-1][0],p[1]-Q[k-1][1])/100;const x=p[0]/100-dy*off,y=p[1]/100+dx*off,z=p[2]/100+(p[3]?.10:.045),n=V.length/3,wt=p[3]?3:0;V.push(x+dy*hw,y-dx*hw,z,x-dy*hw,y+dx*hw,z);W.push(u,-1,i,kind+wt*0,u,1,i,kind+wt*0);if(o0>=0&&!(p[3]&&Q[k-1][3]&&false))I.push(o0,n,n+1,o0,n+1,o0+1);o0=n}}});
    const g=new BufferGeometry();g.setAttribute("position",new BufferAttribute(new Float32Array(V),3));g.setAttribute("aW",new BufferAttribute(new Float32Array(W),4));g.setIndex(I);mesh(g,mat(S.WAYV,S.WAYF,{...pm,side:DoubleSide}),4)}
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
  const glG=quad(),GC=260,glS=inst(glG,"iS",GC,4);mesh(glG,mat(S.GLOWV,S.GLOWF,{...pm,depthTest:false}),7);glG.instanceCount=0;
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
  let near=null,farT=-9,dirty=2;shadow(rtN,0,0,40,60,U.uShN.value);
  function shadows(force){
    if(dirty>1||force){shadow(rtF,-17,18,212,330,U.uShF.value);U.uShP.value.w=212*2/nF*1.4;farT=U.uT.value}
    const want=cur.d<190?{x:cur.x,y:cur.y,h:clamp(cur.d*.44,13,62)}:null;
    if(!want){U.uShP.value.y=0;near=null}
    else if(force||dirty||!near||Math.hypot(want.x-near.x,want.y-near.y)>near.h*.16||Math.abs(want.h/near.h-1)>.22){near=want;shadow(rtN,near.x,near.y,near.h,60,U.uShN.value);U.uShP.value.set(1/nN,near.h*2/nN*1.6,.0011,U.uShP.value.w)}
    dirty=0;
  }
  // ---------- the state: what stands, what comes, what goes
  const items=new Map(),plotI=new Map();let dying=[],src=[],glows=[],view=null,moving=[];
  function set(v,sec=0){
    const now=U.uT.value,c=compose(map,v,small),seen=new Set(),life=k=>sec?now+.1+rand(k.length*31+k.charCodeAt(k.length-1)*7+k.charCodeAt(1)*13+k.charCodeAt(k.length>>1)*17,5)*sec:-9;
    for(const x of c.out){seen.add(x.key);const y=items.get(x.key);if(y&&y.m===x.m&&Math.hypot(y.x-x.x,y.y-x.y)<.02){y.s=x.s;y.a=x.a;y.A=x.A;y.B=x.B;continue}const t0=life(x.key);if(y){y.t1=sec?t0:.001;dying.push(y)}items.set(x.key,{...x,t0,t1:0})}
    for(const[k,y]of items)if(!seen.has(k)){if(sec){y.t1=life(k);dying.push(y)}items.delete(k)}
    dying=sec?dying.filter(y=>y.t1>now-1):[];
    const ps=new Set();for(const p of c.plots){ps.add(p.key);const y=plotI.get(p.key);if(y)Object.assign(y,p);else plotI.set(p.key,{...p,t0:sec?life(p.key)*1-.1:-9})}for(const k of plotI.keys())if(!ps.has(k))plotI.delete(k);
    view=v;src=c.smoke;glows=c.glow;
    v.areas.forEach((a,i)=>{U.uLight.value[i]=a.light;const t=map.towns[i],n=Math.max(2,Math.round(t.b.length*[.28,.42,.56,.70,.86,.95,1][a.age]));let r=0;for(let k=0;k<Math.min(n,t.b.length);k++)r=Math.max(r,Math.hypot(t.b[k][0]-t.c[0],t.b[k][1]-t.c[1])/100);U.uTown.value[i].z=r+1.5;U.uTown.value[i].w=clamp((a.age-1)/3,0,.8)});U.uLight.value[13]=.7;
    map.ways.forEach((w,i)=>{const a=v.areas[w.a],b=v.areas[w.b];U.uWay.value[i].set(a.rail&&b.rail?1:0,a.cars&&b.cars?2:1,0,1)});
    for(let i=0;i<32;i++){U.uLink.value[i]=v.links[i]?1:0;U.uFlow.value[i]=v.flows[i]||0}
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
      for(const x of L){push(l,x.x,x.y,x.z,x.s,x.a,x.t0,x.t1,x.A,x.B,x.t,x.seed);until=Math.max(until,x.t0+1.2,x.t1+.6)}flush(l)}
    for(const n in lists){const l=lists[n];if(l.g&&!by[n]&&n!=="cloud"&&!l.dyn){l.c=0;flush(l)}}
    let i=0;for(const p of plotI.values()){if(i>=PC)break;pP.array.set([p.x-(p.s*0),p.y,p.z,p.s],i*4);pR.array.set([Math.cos(p.a),Math.sin(p.a),p.t0,0],i*4);pA.array.set([p.age,p.zone,p.seed*255,p.t],i*4);i++}
    // the quarter is drawn around the middle of the block: its inner corner
    plotG.instanceCount=i;pP.needsUpdate=pR.needsUpdate=pA.needsUpdate=true;
    // smoke
    i=0;const N=small?8:12;for(const s of src){const h=s.m?(H.models[s.m].smoke||(s.m==="workshop"?[[.30,.40,1.36,.07]]:[])):[[0,0,0,s.r]];for(const q of h){const c=Math.cos(s.a||0),n=Math.sin(s.a||0),k=s.s||1,x=s.x+(q[0]*c-q[1]*n)*k,y=s.y+(q[0]*n+q[1]*c)*k,z=s.z+q[2]*k,r=rand(i,9);for(let j=0;j<N&&i<SC;j++){smS.array.set([x,y,z,q[3]*k*1.7],i*4);smQ.array.set([Math.min(1,s.p),s.d||0,j/N,r],i*4);i++}}}
    smG.instanceCount=i;smS.needsUpdate=smQ.needsUpdate=true;
    i=0;for(const q of glows){if(i>=GC)break;glS.array.set(q,i*4);i++}glG.instanceCount=i;glS.needsUpdate=true;
  }
  // ---------- ships, trains, cars and carts: they run along their ways
  const path=(Q,z)=>{const L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1])/100);return{Q,L,len:L[L.length-1],z}},lanes=map.lanes.map(q=>path(q)),ports=map.port.map(q=>path(q.p)),rails=map.ways.map(w=>path(w.p,1));
  const spot=(p,s,off=0)=>{const L=p.L;s=clamp(s,0,p.len-.001);let a=0,b=L.length-1;while(b-a>1){const m=a+b>>1;if(L[m]<=s)a=m;else b=m}const q=p.Q[a],r=p.Q[a+1],f=(s-L[a])/(L[a+1]-L[a]||1),dx=r[0]-q[0],dy=r[1]-q[1],l=Math.hypot(dx,dy)||1;return[(q[0]+dx*f)/100-dy/l*off,(q[1]+dy*f)/100+dx/l*off,p.z?lerp(q[2],r[2],f)/100+.05:0,Math.atan2(dy,dx),q[3]]};
  function traffic(){
    moving=[];const t=view.t,ship=j=>t<3?"sailship":t<10?"steamship":rand(j*7+t,3)<view.green?"greenship":"cargo";
    lanes.forEach((p,i)=>{const n=Math.max(1,Math.round(p.len/(t<3?95:t<10?75:58)));for(let j=0;j<n;j++)moving.push({m:ship(i*31+j),p,s:p.len*(j+rand(i,j))/n,v:(rand(i,j+50)<.5?1:-1)*(t<3?.9:1.35),k:1.15,o:.9,sea:1})});
    ports.forEach((p,i)=>{moving.push({m:i%3===1&&t>3?"ferry":t<3?"sailship":t<10?"steamship":"ferry",p,s:p.len*rand(i,8),v:1.1,k:.95,back:1,sea:1,o:.4});if(i%2===0)moving.push({m:t<8?"sailship":"fishing",p,s:p.len*rand(i,18),v:.7,k:t<8?.75:1.05,back:1,sea:1,o:-1})});
    rails.forEach((p,i)=>{const w=map.ways[i],a=view.areas[w.a],b=view.areas[w.b];
      if(a.rail&&b.rail){const steam=a.rail===1||b.rail===1;const n=p.len>60?2:1;for(let j=0;j<n;j++)moving.push({m:steam?"loco":"etrain",p,s:p.len*(j+rand(i,4))/n,v:(j?-1:1)*(steam?2.1:3.4),k:1.35,back:1,train:steam?4:2,rail:1})}
      const cars=a.cars&&b.cars,n=Math.round(p.len/(cars?7.5:17)*(small?.6:1));for(let j=0;j<n;j++){const d=rand(i,j+30)<.5?1:-1;moving.push({m:cars?(rand(i,j)<.25?"lorry":"car"):"cart",p,s:p.len*rand(i,j+7),v:d*(cars?2.2+rand(i,j+9):.42),k:cars?1.7:1.9,back:1,o:.78+(d>0?-.12:.12),c:CARS[Math.floor(rand(i,j+2)*8)],road:1})}
    });
    const cnt={};for(const x of moving){cnt[x.m]=(cnt[x.m]||0)+(x.train&&x.m!=="etrain"?1:x.train||1);if(x.m==="loco")cnt.wagon=(cnt.wagon||0)+x.train-1}
    for(const n in cnt)if(!lists["$"+n]||lists["$"+n].cap<cnt[n]){const keep=lists[n],old=lists["$"+n];if(old)drop(old);const l=list(n,cnt[n]+24,true);l.dyn=true;lists["$"+n]=l;if(keep)lists[n]=keep;else delete lists[n]}
  }
  const wag=[[.70,.25,.18],[.92,.86,.70],[.24,.40,.30],[.70,.25,.18]];
  function run(dt){
    for(const n in lists)if(lists[n].dyn)lists[n].c=0;const near2=cur.d<150;
    for(const x of moving){
      x.s+=x.v*dt;const L=x.p.len;if(x.back){if(x.s>L){x.s=L;x.v=-Math.abs(x.v)}if(x.s<0){x.s=0;x.v=Math.abs(x.v)}}else x.s=(x.s+L)%L;
      if(x.road&&!near2)continue;const l=lists["$"+x.m];if(!l)continue;const d=x.v<0?-1:1,edge=x.sea&&!x.back?clamp(Math.min(x.s,L-x.s)/6,0,1):1,q=spot(x.p,x.s,(x.o||0)*(x.road?1:d));if(q[4]&&x.road)continue;
      if(x.sea){const f=spot(x.p,x.s+d*1.2,(x.o||0)*d);x.yaw=turn(x.yaw??Math.atan2(f[1]-q[1],f[0]-q[0]),Math.atan2(f[1]-q[1],f[0]-q[0]),dt*1.2);push(l,q[0],q[1],0,x.k*edge,x.yaw,-9,0,WHITE,WHITE,13,rand(l.c,1));continue}
      push(l,q[0],q[1],q[2],x.k,q[3]+(d<0?Math.PI:0),-9,0,x.c||WHITE,WHITE,13,.5);
      if(x.train){const wl=lists["$"+(x.m==="loco"?"wagon":"etrain")],st=x.m==="loco"?.60:1.2;for(let j=1;j<x.train;j++){const r=spot(x.p,x.s-d*j*st*x.k,0);wl&&push(wl,r[0],r[1],r[2],x.k,r[3]+(d<0?Math.PI:0)+(x.m==="etrain"?Math.PI:0),-9,0,x.m==="loco"?wag[j%4]:WHITE,WHITE,13,.5)}}
    }
    for(const n in lists)if(lists[n].dyn)flush(lists[n]);
  }
  const turn=(a,b,k)=>{let d=(b-a+Math.PI*3)%(Math.PI*2)-Math.PI;return a+d*Math.min(1,k)};
  // ---------- choice of an area: a soft mask of its outline
  let sel=-1,selGoal=0;
  function outline(i){
    const f=new Float32Array(SW*SH),B=[-190,-172,200,205];for(const p of map.areas[i])for(let r=0;r<SH;r++){const y=B[3]-(r+.5)/SH*377,X=[];for(let a=0,n=p.length/2,b=n-1;a<n;b=a++){const y0=p[2*b+1]/10,y1=p[2*a+1]/10;if((y0>y)!==(y1>y))X.push((p[2*b]+(p[2*a]-p[2*b])*(y-y0)/(y1-y0))/10)}X.sort((a,b)=>a-b);for(let k=0;k+1<X.length;k+=2){const x0=(X[k]+190)/390*SW,x1=(X[k+1]+190)/390*SW;for(let c=Math.max(0,Math.floor(x0));c<=Math.min(SW-1,Math.floor(x1));c++)f[r*SW+c]=Math.max(f[r*SW+c],Math.min(c+1,x1)-Math.max(c,x0))}}
    const h=new Float32Array(SW*SH);for(let n=0;n<2;n++){for(let r=0;r<SH;r++)for(let c=0;c<SW;c++){const i=r*SW+c;h[i]=(f[r*SW+Math.max(0,c-1)]+f[i]*2+f[r*SW+Math.min(SW-1,c+1)])/4}for(let r=0;r<SH;r++)for(let c=0;c<SW;c++){const i=r*SW+c;f[i]=(h[Math.max(0,r-1)*SW+c]+h[i]*2+h[Math.min(SH-1,r+1)*SW+c])/4}}
    for(let i=0;i<f.length;i++)selD[i]=f[i]*255;selT.needsUpdate=true;
  }
  const inArea=(x,y)=>{x*=10;y*=10;for(let i=0;i<13;i++)for(const p of map.areas[i]){let c=false;for(let a=0,n=p.length/2,b=n-1;a<n;b=a++)if((p[2*a+1]>y)!==(p[2*b+1]>y)&&x<(p[2*b]-p[2*a])*(y-p[2*a+1])/(p[2*b+1]-p[2*a+1])+p[2*a])c=!c;if(c)return i}return-1};
  // ---------- camera: a place on the ground, distance, direction, height; it glides to its goal
  let W=2,Ht=2,pad={l:0,r:0,t:0,b:0},off=[0,0];// the whole country with the frame of Bornholm fits into the free part of the canvas
  const EDGE=[...map.areas.flatMap(a=>a.flatMap(p=>{const o=[];for(let i=0;i<p.length;i+=16)o.push([p[i]/10,p[i+1]/10]);return o})),[U.uFrame.value.x,U.uFrame.value.y],[U.uFrame.value.x,U.uFrame.value.w],[U.uFrame.value.z,U.uFrame.value.y],[U.uFrame.value.z,U.uFrame.value.w]];
  let homeKey="",homeV=null;
  function HOME(){
    const key=[W,Ht,pad.l,pad.r,pad.t,pad.b].join();if(key===homeKey)return{...homeV};const fw=Math.max(120,W-pad.l-pad.r)*.965,fh=Math.max(120,Ht-pad.t-pad.b)*.955,el=53,F=Ht/(2*Math.tan(cam.fov*Math.PI/360)),se=Math.sin(el*Math.PI/180),ce=Math.cos(el*Math.PI/180);let x=-13,y=14,d=700;
    for(let n=0;n<14;n++){let u0=9,u1=-9,v0=9,v1=-9;for(const[X,Y]of EDGE){const q=d+ce*(Y-y),u=(X-x)/q,v=se*(Y-y)/q;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}x+=(u0+u1)/2*d;y+=(v0+v1)/2*d/se;d*=Math.max((u1-u0)*F/fw,(v1-v0)*F/fh)}
    homeKey=key;homeV={x,y,d,az:0,el};return{...homeV}
  }
  const cur={x:-13,y:14,d:800,az:0,el:53},goal={...cur};let fly=null;
  const elOf=d=>lerp(33,53,sm(45,330,d));
  const home=now=>{Object.assign(goal,HOME());if(now){Object.assign(cur,goal)}sel=-1;selGoal=0;ask()};
  function visit(i,k=1,now=false,more){const t=map.towns[i],fw=Math.max(120,W-pad.l-pad.r),fh=Math.max(120,Ht-pad.t-pad.b),tan=Math.tan(cam.fov*Math.PI/360),r=Math.max(t.R/100,7)+4;const d=Math.max(2.15*r*Ht/(2*tan)/fw,2.0*r*.62*Ht/(2*tan)/fh)*k;Object.assign(goal,{x:t.c[0]/100,y:t.c[1]/100,d,az:0,el:elOf(d)-3},more);if(now)Object.assign(cur,goal);ask()}
  function limit(){const h=HOME();goal.d=clamp(goal.d,22,h.d*1.12);const f=1-clamp(goal.d/h.d,0,1);goal.x=clamp(goal.x,lerp(h.x,-185,f**.6),lerp(h.x,185,f**.6));goal.y=clamp(goal.y,lerp(h.y,-165,f**.6),lerp(h.y,195,f**.6))}
  function place(){
    const a=cur.az*Math.PI/180,e=cur.el*Math.PI/180,x=cur.x-Math.sin(a)*Math.cos(e)*cur.d,y=cur.y-Math.cos(a)*Math.cos(e)*cur.d,z=Math.sin(e)*cur.d+1;cam.position.set(x,y,z);cam.up.set(0,0,1);cam.lookAt(cur.x,cur.y,1);cam.near=Math.max(.5,cur.d*.06);cam.far=cur.d*9+500;cam.aspect=W/Ht;
    cam.setViewOffset(W,Ht,off[0],off[1],W,Ht);cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();U.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);U.uEye.value.copy(cam.position);U.uFog.value.set(cur.d*1.25+20,cur.d*4.2+260);
    const m=cam.matrixWorld.elements;U.uRight.value.set(m[0],m[1],m[2]);U.uUp.value.set(m[4],m[5],m[6]);
  }
  const ray=new Vector3();function ground(px,py,z=.62){ray.set(px/W*2-1,1-py/Ht*2,.5).unproject(cam).sub(cam.position);const t=(z-cam.position.z)/ray.z;return t>0?[cam.position.x+ray.x*t,cam.position.y+ray.y*t]:null}
  // ---------- pointer, wheel, fingers, keys
  const ptr=new Map();let moved=0,pinch=null,free=false;
  const rel=e=>{const b=canvas.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  const down=e=>{if(!free)return;canvas.setPointerCapture?.(e.pointerId);ptr.set(e.pointerId,rel(e));moved=0;pinch=null;fly=null;canvas.classList.add("drag")};
  const move=e=>{
    const p=rel(e);if(!ptr.has(e.pointerId)){if(e.pointerType==="mouse"&&o.onHover){const g=ground(...p);o.onHover(g?inArea(...g):-1)}return}
    const q=ptr.get(e.pointerId);
    if(ptr.size===1){const dx=p[0]-q[0],dy=p[1]-q[1];moved+=Math.abs(dx)+Math.abs(dy);if(moved<5&&e.pointerType!=="mouse"){return}
      if(e.buttons&2||e.shiftKey){goal.az=clamp(goal.az+dx*.25,-70,70);goal.el=clamp(goal.el+dy*.18,22,74);cur.az=goal.az;cur.el=goal.el}
      else{const a=ground(...q),b=ground(...p);if(a&&b){goal.x+=a[0]-b[0];goal.y+=a[1]-b[1];limit();cur.x=goal.x;cur.y=goal.y}}
      ptr.set(e.pointerId,p)}
    else if(ptr.size===2){const other=[...ptr].find(([k])=>k!==e.pointerId)[1],D=Math.hypot(p[0]-other[0],p[1]-other[1]),D0=Math.hypot(q[0]-other[0],q[1]-other[1])||1,an=Math.atan2(p[1]-other[1],p[0]-other[0]),a0=Math.atan2(q[1]-other[1],q[0]-other[0]);moved+=9;const c=[(p[0]+other[0])/2,(p[1]+other[1])/2],g=ground(...c);zoom(D0/D,g,true);let da=(an-a0)*180/Math.PI;if(da>180)da-=360;if(da<-180)da+=360;goal.az=clamp(goal.az+da*.8,-70,70);cur.az=goal.az;ptr.set(e.pointerId,p)}
    ask()};
  function zoom(f,g,now){const d0=goal.d;goal.d*=f;limit();const k=1-goal.d/d0;if(g&&k>0){goal.x+=(g[0]-goal.x)*k;goal.y+=(g[1]-goal.y)*k}limit();if(Math.abs(goal.az)<71)goal.el=elOf(goal.d);if(now)Object.assign(cur,goal);ask()}
  const up=e=>{if(!ptr.has(e.pointerId))return;const p=rel(e);ptr.delete(e.pointerId);canvas.classList.remove("drag");if(moved<6&&free&&o.onPick){const g=ground(...p);if(g){let best=-1,bd=1e9;map.towns.forEach((t,i)=>{const d=Math.hypot(g[0]-t.c[0]/100,g[1]-t.c[1]/100-1)/(t.R/100);if(d<bd){bd=d;best=i}});o.onPick(bd<1.15?best:inArea(...g))}}};
  const wheel=e=>{if(!free)return;e.preventDefault();zoom(Math.exp(clamp(e.deltaY,-120,120)*(e.ctrlKey?.006:.0016)),ground(...rel(e)))};
  canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",e=>{ptr.delete(e.pointerId);canvas.classList.remove("drag")});canvas.addEventListener("pointerleave",()=>o.onHover&&o.onHover(-1));canvas.addEventListener("wheel",wheel,{passive:false});canvas.addEventListener("contextmenu",e=>free&&e.preventDefault());
  // ---------- pictures: every frame while something moves, one picture at rest when the visitor wants no motion
  let ratio=1,raf=0,last=0,slow=0,quick=0,alive=true,still=!!o.still,night=o.night?1:0,nightGoal=night,swing=null,stopped=false;
  const mixC=(a,b,k,to)=>to.set(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k));
  function sky(){let k=night;if(swing){const f=(U.uT.value-swing.t)/swing.d;if(f>=1)swing=null;else{const b=sm(.18,.42,f)*(1-sm(.66,.92,f));k=night<.5?b*.92:1-b}}
    U.uMix.value=k;mixC(DAY.sunC,NIGHT.sunC,sm(0,.8,k),U.uSunC.value);mixC(DAY.sky,NIGHT.sky,k,U.uSkyC.value);mixC(DAY.gnd,NIGHT.gnd,k,U.uGndC.value);mixC(DAY.haze,NIGHT.haze,k,U.uHaze.value);if(k>.02&&k<.98){const d=Math.sin(k*Math.PI);U.uSunC.value.multiply(new Vector3(1+.10*d,1-.18*d,1-.42*d));U.uHaze.value.multiply(new Vector3(1+.30*d,1-.02*d,1-.18*d))}}
  function draw(dt){
    U.uT.value+=dt;const T=U.uT.value,k=1-Math.exp(-dt*(o.glide||4.2));
    if(still){Object.assign(cur,goal);night=nightGoal}
    cur.d*=Math.exp(Math.log(goal.d/cur.d)*k);cur.x=lerp(cur.x,goal.x,k);cur.y=lerp(cur.y,goal.y,k);cur.az=lerp(cur.az,goal.az,k);cur.el=lerp(cur.el,goal.el,k);{const f=still?1:k,x=(pad.r-pad.l)/2,y=(pad.b-pad.t)/2;off=[lerp(off[0],x,f),lerp(off[1],y,f)]}night=Math.abs(nightGoal-night)<.004?nightGoal:lerp(night,nightGoal,1-Math.exp(-dt*3));U.uSel.value=lerp(U.uSel.value,selGoal,still?1:1-Math.exp(-dt*7));sky();
    CC.forEach((c,i)=>{const x=((c[0]+T*.42*(1+.2*i%3)+230)%470)-230;cl.P.array[i*4]=x;U.uCloud.value[i].set(x,c[1],c[2]*1.05,U.uCl.value*(1-U.uMix.value*.6))});cl.P.needsUpdate=true;U.uFar.value=.95*sm(150,460,cur.d);U.uCl.value=sm(170,420,cur.d)*(view&&view.clouds===0?0:.93);cl.m.visible=U.uCl.value>.01;
    if(view)run(still?0:dt);place();
    if(T<until&&!still){if(!dirty&&((T*30|0)%4===0))dirty=1;if(T-farT>.35)dirty=2}else if(until&&T>=until){until=0;dirty=2;const b=dying.length;dying=[];if(b)rebuild()}
    shadows();R.render(scene,cam);o.onFrame&&o.onFrame(api);
  }
  function frame(t){
    raf=0;if(stopped||!alive)return;const dt=last?Math.min(.05,(t-last)/1000):.016;
    if(last&&!still){const ms=t-last;if(ms>27)slow++;else if(ms<20)quick++;if(slow+quick>=50){const top=Math.min(devicePixelRatio||1,small?2:2);if(slow>24&&ratio>.8){ratio=Math.max(.8,ratio*.84);R.setPixelRatio(ratio);R.setSize(W,Ht,false)}else if(slow>24&&ms>90&&(frame.bad=(frame.bad||0)+1)>1){still=true;swing=null;o.onSlow&&o.onSlow()}else if(slow<3&&ratio<top&&!frame.max){ratio=Math.min(top,ratio*1.12);R.setPixelRatio(ratio);R.setSize(W,Ht,false);frame.n=(frame.n||0)+1;if(frame.n>4)frame.max=1}slow=quick=0}}
    last=t;draw(still?0:dt);if(!still)raf=requestAnimationFrame(frame);
  }
  function ask(){if(!raf&&alive&&!stopped&&!manual)raf=requestAnimationFrame(frame)}let manual=!!o.manual;
  const size=()=>{const b=canvas.getBoundingClientRect();W=Math.max(2,Math.round(b.width));Ht=Math.max(2,Math.round(b.height));R.setPixelRatio(ratio);R.setSize(W,Ht,false);ask()};
  ratio=o.ratio||Math.min(devicePixelRatio||1,small?1.75:1.5);size();new ResizeObserver(()=>{size();limit()}).observe(canvas);
  document.addEventListener("visibilitychange",()=>{alive=!document.hidden;last=0;if(alive)ask()});
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();stopped=true;o.onLost&&o.onLost()});
  const v=new Vector3();
  const api={map,set,home,visit,zoom,cur,goal,info:()=>R.info.render,get ratio(){return ratio},
    size,pad(p,now){pad={...pad,...p};if(now)off=[(pad.r-pad.l)/2,(pad.b-pad.t)/2];ask()},free(x){free=x;canvas.style.touchAction=x?"none":""},still(x){still=x;last=0;ask()},stop(x){stopped=x;last=0;if(!x)ask()},
    night(x,now){nightGoal=x?1:0;if(now)night=nightGoal;ask()},swing(d){swing=d&&!still?{t:U.uT.value,d}:null},
    select(i){if(i>=0){if(i!==sel)outline(i);selGoal=1}else selGoal=0;sel=i;ask()},
    clouds(x){U.uCl.value=x},
    town(i){const t=map.towns[i],a=view?view.areas[i].age:0;v.set(t.c[0]/100,t.c[1]/100+2.2,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][a]).project(cam);return[(v.x*.5+.5)*W,(.5-v.y*.5)*Ht,v.z<1]},
    project(x,y,z){v.set(x,y,z).project(cam);return[(v.x*.5+.5)*W,(.5-v.y*.5)*Ht]},
    step(dt,n=1){for(let i=0;i<n;i++)draw(dt)},get puffs(){return smG.instanceCount},smS,smQ,renderer:R,U};
  if(DEBUG)api.put=out=>{view=view||{links:[],t:0,areas:[]};view={...view,links:[]};items.clear();plotI.clear();src=[];glows=[];moving=[];out.forEach((x,i)=>items.set("d"+i,{key:"d"+i,z:0,s:1,a:0,A:WHITE,B:WHITE,t:13,seed:.5,t0:-9,t1:0,...x}));for(const x of out)if(x.smoke)src.push({m:x.m,x:x.x,y:x.y,z:0,a:x.a||0,s:x.s||1,p:x.smoke,d:x.dark||0});rebuild()},api.models=H.models;
  home(true);return api;
}
