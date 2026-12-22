// CAD viewer of the design pages. Loads MJ's real assemblies (GLB converted from STEP, part names kept) into a light studio.
// Bundle: see README (esbuild → assets/js/cad.js).
import * as THREE from "three";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";
import {CSS2DRenderer,CSS2DObject} from "three/examples/jsm/renderers/CSS2DRenderer.js";

const INK=0x14171c,CAD=0x2f7dff,ACC=0xff4f22;   // edges, hover, selection and cut faces
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(pointer:fine)").matches;
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function webglOK(){try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch{return false}}

const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const loadGLB=(url,ok,prog,fail,tries=3)=>loader.load(url,ok,prog,e=>tries>1?setTimeout(()=>loadGLB(url,ok,prog,fail,tries-1),1500):fail&&fail(e)); // retry: the CDN can answer 503 just after a deploy
const shown=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
const nameOf=o=>o.userData&&o.userData.name;
const visBox=list=>{const b=new THREE.Box3();for(const m of list)if(shown(m))b.expandByObject(m);return b};
const GENERIC=/^(Open CASCADE STEP translator|\(Unsaved\))/;

/* ---------------- materials by part name (the same rules as the pictures of the designs); first match wins ---------------- */
const MATS={steel:[0xd4d8dd,1,.24],satin:[0xbcc1c8,1,.4],iron:[0x4c5058,.8,.45],dark:[0x23272d,0,.45],white:[0xe2e4e7,0,.38],bone:[0xe2d9c6,0,.5],rubber:[0x1b1d21,0,.7],copper:[0xe39163,1,.3],brass:[0xf0cd86,1,.27],
 red:[0xd93a1f,0,.32],blue:[0x1f5fd0,0,.32],paint:[0xd3d8df,0,.4],pellet:[0xffb03d,0,.5],orange:[0xff4f22,0,.45]};
const COMMON=[["quartz seal|quartz face seal|gasket|face seal|packing|o-ring|plate seal","rubber"],["ceramic|alumina","white"],["hv conductor","red"],["return conductor","blue"],["ptfe|insulat|dielectric","white"],["magnet|copper|cu nozzle","copper"],["ground","satin"]];
const LOOK={
 "planar-rev-b":[["electrode","copper"],["frame","white"],["water","blue"]],
 "dbd-module-rev2":[["dielectric|sleeve","white"],["ptfe|spacer","bone"],["endplate","satin"],["hv","copper"],["gnd","steel"]],
 "mrgap-five-node":[["restraint","steel"],["cathode cup|anode body","copper"],["compression pad|separator","white"]],
 "planar-1lmin":[["electrode","copper"]],
 "reverse-vortex-gap":[["cathode","steel"],["swirl","white"],["anode","copper"],["collar","satin"]],
 "three-pass-mw":[["^34_|pellet","pellet"],["waveguide|wr340","brass"],["alumina","white"],["clamp_frame","steel"],["retainer|sleeve","satin"]],
 "mw-co2-plasma":[["baseplate","satin"],["removable sheet","paint"],["waveguide|wr340|circulator|coupler|tuner","brass"],["resonator","copper"],["generator|analyzer cabinet|sheet panel|front kick","paint"],["frame","satin"],["dummy|cooler|coolant","blue"],["potting","bone"],["fibers","orange"],["pump|filter","dark"]]};
const lookOf=id=>{const T=[...(LOOK[id]||[]),...COMMON].map(([r,m])=>[new RegExp(r,"i"),MATS[m]]);return n=>(T.find(t=>t[0].test(n))||[0,MATS.steel])[1]};

/* ---------------- studio for the reflections: a grey room with tall strip lights and black flags, so that round metal shows
   bright and dark bands from every height; angle 0 = the opening view ---------------- */
function studioEnv(renderer){
 const sc=new THREE.Scene();sc.add(new THREE.Mesh(new THREE.SphereGeometry(20,64,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
  vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:`varying vec3 d;float s(float a,float c,float w){return smoothstep(w,w*.5,abs(mod(a-c+3.14159,6.28318)-3.14159));}
  void main(){vec3 n=normalize(d);float a=atan(n.x,n.z),y=n.y,v=smoothstep(-1.,-.55,y)*smoothstep(1.,.6,y);
   float b=mix(.62,.5,smoothstep(-1.,.2,y))+.25*smoothstep(.2,1.,y);
   b=mix(b,.09,.92*v*s(a,-1.62,.3));b=mix(b,.07,.92*v*s(a,.42,.26));b=mix(b,.12,.8*v*s(a,2.1,.24));
   b+=v*(3.1*s(a,-.86,.4)+1.9*s(a,1.12,.2)+1.5*s(a,-2.6,.42)+.9*s(a,1.72,.12))+1.9*smoothstep(.62,.95,y);
   gl_FragColor=vec4(b*vec3(1.,.985,.965),1.);}`})));
 const g=new THREE.PMREMGenerator(renderer),t=g.fromScene(sc,.012).texture;g.dispose();return t}
function backdrop(){ // the studio wall and floor: light in the middle, darker towards the corners
 const c=document.createElement("canvas");c.width=192;c.height=128;const x=c.getContext("2d"),d=x.createImageData(192,128);
 for(let j=0;j<128;j++)for(let i=0;i<192;i++){const u=i/191-.5,v=j/127-.5,q=Math.min(1,Math.hypot(u*1.25,(v-.06)*1.45)/.95),k=1-.24*q*q*(3-2*q)-.05*Math.max(0,-v),n=(j*192+i)*4,r=(i*37+j*101)%7/7;d.data[n]=224*k+r;d.data[n+1]=227*k+r;d.data[n+2]=231*k+r;d.data[n+3]=255}
 x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}

/* ---------------- stage. While something moves, one quick picture per frame. At rest the same view is drawn up to 64 times with
   the main light shifted over a disc and one light from a changing direction of the sky, and the pictures are averaged: soft
   shadows, shade in corners and gaps, smooth edges. ---------------- */
const N=64,U={skyW:V(0,1,0),capW:V(1,0,0),capK:0,ao:{value:0},sky:{value:V(0,1,0)},up:{value:V(0,1,0)},capN:{value:V(1,0,0)},capD:{value:0},eps:{value:0},km:{value:new THREE.Matrix4()},sm:{value:new THREE.Matrix4()},pm:{value:new THREE.Matrix4()}};
const SHADOW=i=>`getShadow(directionalShadowMap[${i}],directionalLightShadows[${i}].shadowMapSize,directionalLightShadows[${i}].shadowIntensity,directionalLightShadows[${i}].shadowBias,directionalLightShadows[${i}].shadowRadius,`;
const QUAD="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
function stage(host){
 const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:"high-performance"});
 const float=renderer.extensions.has("EXT_color_buffer_float")||renderer.extensions.has("EXT_color_buffer_half_float");
 renderer.toneMapping=THREE.NoToneMapping;renderer.localClippingEnabled=true;renderer.autoClear=true;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
 renderer.domElement.className="c3d";host.prepend(renderer.domElement);
 const labels=new CSS2DRenderer();labels.domElement.className="lbls";host.appendChild(labels.domElement);
 const scene=new THREE.Scene();scene.background=backdrop();
 scene.environment=studioEnv(renderer);scene.environmentIntensity=.8;
 const key=new THREE.DirectionalLight(0xfff6ec,2.1),sky=new THREE.DirectionalLight(0xffffff,0);   // sky gives no light of its own: its shadow map weighs the light of the studio
 for(const [l,q] of [[key,2048],[sky,1024]]){l.castShadow=true;l.shadow.mapSize.set(q,q);l.shadow.autoUpdate=false;scene.add(l,l.target)}
 const rim=new THREE.DirectionalLight(0xffffff,.8);scene.add(rim);
 const camera=new THREE.PerspectiveCamera(34,1,0.005,400);
 const head=new THREE.DirectionalLight(0xffffff,.3);head.target.position.set(0,0,-1);camera.add(head,head.target);scene.add(camera);   // weak light from the viewer, so that no face is left black
 const controls=new OrbitControls(camera,renderer.domElement);
 controls.enableDamping=true;controls.dampingFactor=0.08;controls.zoomToCursor=true;
 // floor grid, shown with the dimensions; its spacing is scaled to the model
 const fu={c:{value:new THREE.Color(INK)},s:{value:0.05},r:{value:3}};
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:fu,
  vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:`uniform vec3 c;uniform float s,r;varying vec3 w;float g(vec2 p,float k){vec2 q=abs(fract(p/k-.5)-.5)/fwidth(p/k);return 1.-min(min(q.x,q.y),1.);}
  void main(){float d=length(w.xz);float f=smoothstep(r,r*.12,d);float a=g(w.xz,s)*.1+g(w.xz,s*5.)*.22;gl_FragColor=vec4(c,a*f);}`}));
 floor.rotation.x=-Math.PI/2;floor.renderOrder=-1;floor.visible=false;scene.add(floor);
 // the floor itself only darkens what stands behind it: shadow of the main light, and at rest the shade under the model
 const cu={r:{value:1},f:{value:1}},cm=new THREE.ShadowMaterial();cm.blending=THREE.CustomBlending;cm.blendSrc=THREE.DstColorFactor;cm.blendDst=THREE.ZeroFactor;cm.depthWrite=false;
 cm.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uAO:U.ao,uSkyY:cu.y={value:1},uR:cu.r,uF:cu.f});
  sh.vertexShader=sh.vertexShader.replace("void main() {","varying vec2 vW;\nvoid main() {").replace("#include <fog_vertex>","#include <fog_vertex>\nvW=(modelMatrix*vec4(position,1.)).xz;");
  sh.fragmentShader=sh.fragmentShader.replace("void main() {","uniform float uAO,uSkyY,uR,uF;varying vec2 vW;\nvoid main() {").replace(/gl_FragColor = vec4\( color[^;]*;/,
  `float k=${SHADOW(0)}vDirectionalShadowCoord[0]),d=length(vW)/uR,s=1.-.5*exp(-d*d*3.2);
   if(uAO>.5)s=mix(1.,${SHADOW(1)}vDirectionalShadowCoord[1]),smoothstep(.08,.34,uSkyY))*uSkyY*2.;   // light from near the horizon draws no long streaks
   gl_FragColor=vec4(vec3(mix(1.,k*.46+s*.54,uF*smoothstep(3.3,1.6,d))),1.);`)};
 const catcher=new THREE.Mesh(new THREE.PlaneGeometry(1,1),cm);catcher.rotation.x=-Math.PI/2;catcher.position.y=-1e-4;catcher.receiveShadow=true;catcher.renderOrder=-2;scene.add(catcher);
 let R0=1,H0=1,AZ=0;
 function setScale(R,h,grid,az){ // R = scene radius, h = height of the model in metres; az = azimuth of the opening camera view: the lights are set around it
  R0=R;H0=h;AZ=az;U.eps.value=R*.0005;floor.scale.setScalar(R*8);fu.s.value=grid;fu.r.value=R*3.2;catcher.scale.setScalar(R*8);cu.r.value=R;
  for(const [l,k,b] of [[key,1.75,.0025],[sky,1.95,.006]]){Object.assign(l.shadow.camera,{left:-R*k,right:R*k,top:R*k,bottom:-R*k,near:R*.05,far:R*9});l.shadow.camera.updateProjectionMatrix();l.shadow.normalBias=R*b;l.shadow.bias=-.0003;l.target.position.set(0,h*.45,0)}
  rim.position.set(Math.sin(az+Math.PI-.7)*2.8*R,1.3*R,Math.cos(az+Math.PI-.7)*2.8*R);
  camera.near=R/400;camera.far=R*60;camera.updateProjectionMatrix();
  scene.environmentRotation.y=az;controls.maxDistance=R*7;controls.minDistance=R*0.05;
 }
 const frac=x=>x-Math.floor(x),t0=V(),d0=V(),e1=V(),e2=V();
 function lights(i){ // i<0: the lights of the quick picture; otherwise the i-th shifted pair
  d0.set(Math.sin(AZ-.9)*.66,.75,Math.cos(AZ-.9)*.66).normalize();e1.set(d0.z,0,-d0.x).normalize();e2.crossVectors(d0,e1);   // main light from the upper left of the opening view, so the shadow falls to the right
  if(i>=0){const r=.13*Math.sqrt(frac(.5+i*.7548777)),a=6.28319*frac(.5+i*.5698403);d0.addScaledVector(e1,r*Math.cos(a)).addScaledVector(e2,r*Math.sin(a)).normalize()}
  key.position.copy(d0).multiplyScalar(R0*4.2);key.position.y+=H0*.45;key.shadow.radius=i<0?3.5:1.2;
  const y=i<0?1:.03+.97*frac(.31+i*.6180340),p=6.28319*frac(.17+i*.7548777+i*.0137),q=Math.sqrt(1-y*y);U.skyW.set(Math.sin(p)*q,y,Math.cos(p)*q);
  sky.position.copy(U.skyW).multiplyScalar(R0*4.2);sky.position.y+=H0*.45;sky.shadow.radius=6;if(cu.y)cu.y.value=y;
  key.shadow.needsUpdate=true;sky.shadow.needsUpdate=i>=0||!sky.shadow.map;
 }
 // pictures: quick (multisampled), one sample, two averages
 const type=float?THREE.HalfFloatType:THREE.UnsignedByteType,rt=(o={})=>new THREE.WebGLRenderTarget(4,4,{type,generateMipmaps:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,...o});
 const Q=rt({samples:4}),C=rt(),A=[rt({depthBuffer:false}),rt({depthBuffer:false})];
 const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),geo=new THREE.PlaneGeometry(2,2),pass=(u,f)=>{const m=new THREE.ShaderMaterial({uniforms:u,vertexShader:QUAD,fragmentShader:"varying vec2 u;"+f,depthTest:false,depthWrite:false,toneMapped:false}),q=new THREE.Mesh(geo,m);q.frustumCulled=false;const sc=new THREE.Scene();sc.add(q);return sc};
 const au={a:{value:null},b:{value:null},k:{value:1}},avg=pass(au,"uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,u),texture2D(b,u),k);}");
 const ou={a:{value:Q.texture},b:{value:null},m:{value:0}},out=pass(ou,`uniform sampler2D a,b;uniform float m;
  vec3 tone(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.72)return c;float d=.28,n=1.-d*d/(p+d-.72);c*=n/p;return mix(vec3(n),c,1./(.15*(p-n)+1.));}
  void main(){vec3 c=tone(max(vec3(0.),mix(texture2D(a,u).rgb,texture2D(b,u).rgb,m)));c=mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
   c=mix(c,c*c*(3.-2.*c),.22);gl_FragColor=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}`);
 let W=0,H=0,n=N,still=false,begun=0,last=0,batch=1,dirty=true,fresh=true,moved=true;const ticks=new Set(),post=new Set();const req=()=>{dirty=fresh=true};   // fresh: the model has changed, so the shadow must be drawn again
 function draw(to){U.up.value.set(0,1,0).transformDirection(camera.matrixWorldInverse);U.sky.value.copy(U.skyW).transformDirection(camera.matrixWorldInverse);U.capN.value.copy(U.capW).transformDirection(camera.matrixWorldInverse);
  U.capD.value=U.capK+t0.setFromMatrixPosition(camera.matrixWorldInverse).dot(U.capN.value);U.km.value=key.shadow.matrix;U.sm.value=sky.shadow.matrix;U.pm.value=camera.projectionMatrix;renderer.setRenderTarget(to);renderer.render(scene,camera)}
 function quick(){U.ao.value=0;if(fresh||n){lights(-1);fresh=false}n=0;camera.updateMatrixWorld();draw(Q)}
 function sample(){U.ao.value=1;lights(n);camera.setViewOffset(W,H,frac(.5+n*.7548777)-.5,frac(.5+n*.5698403)-.5,W,H);draw(C);camera.clearViewOffset();
  au.a.value=A[0].texture;au.b.value=C.texture;au.k.value=1/(n+1);renderer.setRenderTarget(A[1]);renderer.render(avg,cam);A.reverse();n++}
 function show(){const t=Math.min(1,Math.max(0,(n-5)/24));ou.b.value=A[0].texture;ou.m.value=n<2?0:t*t*(3-2*t);renderer.setRenderTarget(null);renderer.render(out,cam)}
 controls.addEventListener("change",()=>{dirty=true});
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;const pr=Math.min(devicePixelRatio,2,Math.sqrt(3.4e6/(w*h)));
  renderer.setPixelRatio(pr);renderer.setSize(w,h,false);labels.setSize(w,h);W=renderer.domElement.width;H=renderer.domElement.height;for(const t of [Q,C,...A])t.setSize(W,H);camera.aspect=w/h;camera.updateProjectionMatrix();req()}
 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 let visible=true;const io=new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;if(visible)req()});io.observe(host);
 renderer.setAnimationLoop(t=>{
  if(!visible||document.hidden)return;
  let busy=controls.update();
  for(const f of ticks)if(f(t)===false)ticks.delete(f);else busy=true;
  if(busy||dirty){dirty=false;still=false;delete host.dataset.still;quick();show();labels.render(scene,camera);moved=true}
  else if(!still&&float){const t1=performance.now();if(!n){begun=t1;batch=1}else batch=t-last<21?Math.min(6,batch+1):Math.max(1,batch-1);   // as many samples as the graphics card takes without falling behind the screen
   for(let k=0;k<batch&&n<N&&(!k||performance.now()-t1<8);k++)sample();show();still=n>=N||(n>=24&&performance.now()-begun>6000);if(still)host.dataset.still="1"}
  if(moved){moved=false;for(const f of post)if(f())moved=true}
  last=t;
 });
 renderer.domElement.addEventListener("webglcontextrestored",req);
 function shot(name){if(n<2)quick();show();renderer.domElement.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name+".png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},"image/png")}
 function dispose(){renderer.setAnimationLoop(null);ro.disconnect();io.disconnect();for(const t of [Q,C,...A])t.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();labels.domElement.remove()}   // the graphics memory is free again at once, not at the next garbage collection
 return {renderer,scene,camera,controls,labels,req,ticks,post,setScale,shot,dispose,floor,shade:cu.f,resize,wake(){moved=true}};
}

/* ---------------- model preparation: materials, parts, edges, explode, section caps ---------------- */
const rx=s=>s?new RegExp(s,"i"):null;
function finish(mat,cap){ // light of the studio weighed by the changing light from the sky; cut faces of solids are painted orange
 const C=new THREE.Color(.78,.07,.008);   // comes out as the orange of the site under the studio light
 mat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uAO:U.ao,uSky:U.sky,uUp:U.up,uCapN:U.capN,uCapD:U.capD,uEps:U.eps,uKM:U.km,uSM:U.sm,uPM:U.pm,uCap:{value:C}});
  sh.fragmentShader=("uniform float uAO,uCapD,uEps;uniform vec3 uSky,uUp,uCapN,uCap;uniform mat4 uKM,uSM,uPM;\n"+sh.fragmentShader)
  .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec4 kP=vec4(0.),sP=vec4(0.);
  #if NUM_DIR_LIGHT_SHADOWS > 1
  kP=vDirectionalShadowCoord[0];sP=vDirectionalShadowCoord[1];
  #endif
  ${cap?`#ifdef CUT
  gl_FragDepth=gl_FragCoord.z;
  if(!gl_FrontFacing){normal=uCapN;diffuseColor.rgb=uCap;metalnessFactor=0.;roughnessFactor=.8;   // a back face seen through the cut: light it as the cut face in the plane of the cut; a little nearer than a part that touches it
   vec3 r=-vViewPosition;r*=uCapD/dot(r,uCapN);vec4 w=vec4((vec4(r-viewMatrix[3].xyz,0.)*viewMatrix).xyz,1.),q=uPM*vec4(-vViewPosition*(1.-uEps/length(vViewPosition)),1.);kP=uKM*w;sP=uSM*w;gl_FragDepth=q.z/q.w*.5+.5;}
  #endif`:""}`)
  .replace("#include <lights_fragment_begin>",THREE.ShaderChunk.lights_fragment_begin.replace(/vDirectionalShadowCoord\[ i \]/g,"(UNROLLED_LOOP_INDEX==0?kP:sP)"))
  .replace("#include <aomap_fragment>",`#include <aomap_fragment>
  {float a=.86;
  #if NUM_DIR_LIGHT_SHADOWS > 1
  if(uAO>.5)a=(receiveShadow?${SHADOW(1)}sP):1.)*max(0.,dot(geometryNormal,uSky))*2.+.4*(1.-dot(geometryNormal,uUp));
  #endif
  reflectedLight.indirectDiffuse*=a;reflectedLight.indirectSpecular*=mix(1.,a,.85);}`)};
 mat.customProgramCacheKey=()=>cap?"solid":"other";
}
function prepare(root,cfg={}){
 const G=rx(cfg.glass),GH=rx(cfg.ghost),SC=rx(cfg.screen),look=lookOf(cfg.id);
 root.updateMatrixWorld(true);
 const b0=new THREE.Box3().setFromObject(root);const c0=b0.getCenter(V());
 root.position.sub(V(c0.x,b0.min.y,c0.z));root.updateMatrixWorld(true);
 const box=new THREE.Box3().setFromObject(root);
 const parts=new Map(),meshes=[];let gi=0;
 root.traverse(o=>{
  if(!o.isMesh)return;
  let p=o;while(p&&!nameOf(p))p=p.parent;if(!p||p===root.parent)p=o;
  let nm=nameOf(p)||"Part";if(GENERIC.test(nm))nm=cfg.title?`${cfg.title} · part ${++gi}`:`Part ${++gi}`;
  p.userData.label=nm;
  if(!parts.has(p))parts.set(p,{node:p,name:nm,meshes:[]});parts.get(p).meshes.push(o);
  const src=o.material;const col=(src.color||new THREE.Color(0x9aa6b0)).clone();
  let kind="solid";if(G&&G.test(nm))kind="glass";else if(GH&&GH.test(nm))kind="ghost";else if(SC&&SC.test(nm))kind="screen";
  let m;
  if(kind==="glass")m=new THREE.MeshPhysicalMaterial({color:0xdfeaf2,metalness:0,roughness:0.03,transparent:true,opacity:0.13,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:1.3,clearcoat:1});
  else if(kind==="ghost")m=new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:0.2,transparent:true,opacity:0.38,depthWrite:false,side:THREE.DoubleSide,roughness:0.8});
  else if(kind==="screen")m=new THREE.MeshStandardMaterial({color:col,transparent:true,opacity:0.16,depthWrite:false,side:THREE.DoubleSide,metalness:0.4,roughness:0.5});
  else{const [c,me,ro]=look(nm);m=new THREE.MeshStandardMaterial({color:c,metalness:me,roughness:ro});finish(m,true)}
  m.userData={kind,op:m.opacity,tr:m.transparent,dw:m.depthWrite,em:m.emissive.clone(),ei:m.emissiveIntensity};
  if(src.dispose)src.dispose();
  o.material=m;o.castShadow=kind==="solid";o.receiveShadow=kind==="solid";
  o.userData.part=p;meshes.push(o);
 });
 // explode vectors (local to each part's parent) from the assembly centre
 const ctr=box.getCenter(V());
 for(const P of parts.values()){
  const bb=new THREE.Box3();for(const m of P.meshes)bb.expandByObject(m);
  P.box=bb;P.center=bb.getCenter(V());
  const n=P.node;n.userData.rest=n.position.clone();
  const par=n.parent;const a=par.worldToLocal(P.center.clone()),d=par.worldToLocal(P.center.clone().add(P.center.clone().sub(ctr)));
  n.userData.ex=d.sub(a);
 }
 return {root,y0:root.position.y,box,parts:[...parts.values()],meshes,size:box.getSize(V()),center:ctr};
}
function edgesFor(model,mat,glassMat,done){ // build CAD edge lines in idle slices
 const list=model.meshes.slice();let i=0;
 const step=dl=>{const t0=performance.now();
  while(i<list.length&&performance.now()-t0<(dl&&dl.timeRemaining?Math.max(4,dl.timeRemaining()-1):8)){
   const m=list[i++];if(m.userData.edges)continue;
   const k=m.material.userData.kind;if(k==="screen")continue;
   const g=new THREE.EdgesGeometry(m.geometry,26);const l=new THREE.LineSegments(g,k==="solid"?mat:glassMat);
   l.raycast=()=>{};l.userData.isEdge=true;m.add(l);m.userData.edges=l;
  }
  if(i<list.length)(window.requestIdleCallback||setTimeout)(step);else done&&done();
 };
 step();
}

/* ---------------- single-design viewer ---------------- */
export function mountViewer(host,design,opts={}){
 const {url=null,cfg:cfgIn=null,ui=null,onReady=null}=opts;
 if(!webglOK()){host.classList.add("noscene");return null}
 const cfg=Object.assign({title:design.title,id:design.id},design.model||{},cfgIn||{});
 const S=stage(host);
 const {scene,camera,controls,req,ticks}=S;
 controls.autoRotateSpeed=0.55;
 const edgeMat=new THREE.LineBasicMaterial({color:INK,transparent:true,opacity:0.34});
 const edgeGlass=new THREE.LineBasicMaterial({color:0x5b7690,transparent:true,opacity:0.45});
 const plane=new THREE.Plane(V(-1,0,0),0);
 let M=null,R=1,grid=.01,azim=0,selected=null,hovered=null,explodeT=0,explodeTo=0,xray=false,section=null,secAxis="x",secT=.5,edges=false,tw=null;
 const groupDims=new THREE.Group();scene.add(groupDims);
 const api={};

 host.classList.add("loading");
 const prog=host.querySelector(".v-load");
 loadGLB(url||cfg.glb,g=>{
  M=prepare(g.scene,cfg);scene.add(M.root);
  R=Math.max(M.size.x,M.size.y,M.size.z)*0.5||1;
  grid=Math.pow(10,Math.floor(Math.log10(R*2)))/10;const v0=cfg.view||[1,0.62,1.15];azim=Math.atan2(v0[0],v0[2]);
  S.setScale(R*1.3,M.size.y,grid,azim);
  for(const [label,re,on] of (cfg.layers||[]))if(!on)setLayer(re,false);
  frame("iso",false);swing();
  edgesFor(M,edgeMat,edgeGlass,()=>{showEdges()});
  buildNotes();buildDims();groupDims.visible=false;
  host.classList.remove("loading");if(prog)prog.remove();
  req();onReady&&onReady(api,M);
 },ev=>{if(prog&&ev.total)prog.style.setProperty("--p",(ev.loaded/ev.total*100).toFixed(0)+"%")},
 err=>{host.classList.remove("loading");host.classList.add("noscene");console.warn(err)});

 /* camera */
 function frame(view="iso",anim=true,part=null){ // fit the visible box to the frustum for this direction, outline centred
  const pts=[],bb=new THREE.Box3(); // corners of every visible mesh box: a tight fit for spread-out layouts
  for(const m of (part?part.meshes:M.meshes)){if(!shown(m))continue;bb.setFromObject(m);if(bb.isEmpty())continue;for(let i=0;i<8;i++)pts.push(V(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z))}
  if(!pts.length)return;
  const dirs={iso:V(1,0.62,1.15),front:V(0,0.08,1),back:V(0,0.08,-1),side:V(1,0.08,0),top:V(0,1,0.0004)};
  const dir=(Array.isArray(view)?V(...view):view==="iso"&&cfg.view?V(...cfg.view):(dirs[view]||dirs.iso)).clone().normalize();
  const m=new THREE.Matrix4().lookAt(dir,V(),camera.up);const rt=V().setFromMatrixColumn(m,0),up=V().setFromMatrixColumn(m,1);
  const f=0.84,tv=Math.tan(THREE.MathUtils.degToRad(camera.fov)/2)*f,th=tv*camera.aspect;
  const c=new THREE.Box3().setFromPoints(pts).getCenter(V()),p=V();let d=0;
  for(let it=0;it<5;it++){
   d=0;for(const q of pts){p.subVectors(q,c);const z=p.dot(dir);d=Math.max(d,z+Math.abs(p.dot(rt))/th,z+Math.abs(p.dot(up))/tv)}
   let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
   for(const q of pts){p.subVectors(q,c);const k=d-p.dot(dir),x=p.dot(rt)/(k*th),y=p.dot(up)/(k*tv);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
   const cx=(x0+x1)/2,cy=(y0+y1)/2;if(Math.abs(cx)<0.004&&Math.abs(cy)<0.004)break;
   c.addScaledVector(rt,cx*d*th).addScaledVector(up,cy*d*tv);
  }
  fly(c.clone().addScaledVector(dir,d),c,anim);
 }
 function fly(p,t,anim=true){if(!anim||reduce){camera.position.copy(p);controls.target.copy(t);controls.update();req();return}
  tw={p0:camera.position.clone(),t0:controls.target.clone(),p1:p,t1:t,s:performance.now(),d:900};ticks.add(tick)}
 function swing(){ // the first look: the camera comes round to the opening view, once the viewer is on the screen
  if(reduce)return;const p=camera.position.clone(),t=controls.target.clone(),o=p.clone().sub(t).applyAxisAngle(camera.up,-.62).multiplyScalar(1.12).add(t);tw={p0:o,t0:t.clone(),p1:p,t1:t,s:null,d:1500,arc:true};camera.position.copy(o);ticks.add(tick)}
 function tick(now){let busy=false;
  if(tw){if(tw.s===null)tw.s=now;const k=Math.min(1,(now-tw.s)/tw.d),e=tw.arc?1-Math.pow(1-k,3):ease(k);
   if(tw.arc){camera.position.copy(tw.p1).sub(tw.t1).applyAxisAngle(camera.up,-.62*(1-e)).multiplyScalar(1+.12*(1-e)).add(tw.t1)}else camera.position.lerpVectors(tw.p0,tw.p1,e);
   controls.target.lerpVectors(tw.t0,tw.t1,e);if(k>=1)tw=null;else busy=true}
  if(Math.abs(explodeT-explodeTo)>0.0005){const t0=explodeT;explodeT+=(explodeTo-explodeT)*(reduce?1:0.14);if(Math.abs(explodeT-explodeTo)<=0.0005)explodeT=explodeTo;applyExplode(t0);busy=true}
  return busy;}
 function spread(t){const b=new THREE.Box3(),v=V(),q=V();for(const P of M.parts){if(!shown(P.node))continue;v.subVectors(P.center,M.center).multiplyScalar(t);b.expandByPoint(q.copy(P.box.min).add(v));b.expandByPoint(q.copy(P.box.max).add(v))}
  if(b.isEmpty())b.copy(M.box);b.lift=-Math.min(0,b.min.y);b.translate(v.set(0,b.lift,0));return b}   // the lowest part stays on the floor
 function applyExplode(t0){const a=spread(t0),b=spread(explodeT),k=b.getSize(V()).length()/a.getSize(V()).length();
  for(const P of M.parts){const n=P.node;n.position.copy(n.userData.rest).addScaledVector(n.userData.ex,explodeT)}
  M.root.position.y=M.y0+b.lift;M.root.updateMatrixWorld(true);
  const s=b.getSize(V()),r=Math.max(s.x,s.y,s.z,R*2)/2;S.setScale(r*1.3,s.y,grid,azim);
  const o=camera.position.clone().sub(controls.target).multiplyScalar(k);controls.target.sub(a.getCenter(V())).multiplyScalar(k).add(b.getCenter(V()));camera.position.copy(controls.target).add(o);   // the view grows with the model
  placeNotes();req()}

 /* appearance */
 function paint(){if(!M)return;
  for(const m of M.meshes){const mat=m.material,u=mat.userData,P=m.userData.part;
   const isSel=selected&&P===selected.node,isHov=hovered&&P===hovered.node;
   if(xray&&u.kind==="solid"&&!isSel){mat.transparent=true;mat.opacity=0.1;mat.depthWrite=false}
   else{mat.transparent=u.tr;mat.opacity=u.op;mat.depthWrite=u.dw}
   if(isSel){mat.emissive.set(ACC);mat.emissiveIntensity=0.55}else if(isHov){mat.emissive.set(CAD);mat.emissiveIntensity=0.22}else{mat.emissive.copy(u.em);mat.emissiveIntensity=u.ei}
  }
  edgeMat.opacity=xray?0.6:0.34;edgeMat.color.set(xray?0x24405e:INK);showEdges();
  S.shade.value=xray?.3:1; // a see-through model casts a faint shadow
  req();
 }
 function showEdges(){for(const m of M.meshes)if(m.userData.edges)m.userData.edges.visible=edges||xray;req()}
 function setSection(on){section=on;
  for(const m of M.meshes){const mat=m.material;mat.clippingPlanes=on?[plane]:null;mat.clipShadows=true;if(mat.userData.kind==="solid"){mat.side=on?THREE.DoubleSide:THREE.FrontSide;if(on)mat.defines.CUT="";else delete mat.defines.CUT}mat.needsUpdate=true}
  edgeMat.clippingPlanes=edgeGlass.clippingPlanes=on?[plane]:null;edgeMat.needsUpdate=edgeGlass.needsUpdate=true;
  updPlane();req()}
 function updPlane(){if(!M)return;const b=M.box,ax=secAxis;const n={x:V(-1,0,0),y:V(0,-1,0),z:V(0,0,-1)}[ax];
  const lo=b.min[ax],hi=b.max[ax];const k=lo+(hi-lo)*secT;plane.normal.copy(n);plane.constant=k;U.capW.copy(n).negate();U.capK=k;req()}
 function setLayer(re,on){const r=new RegExp(re,"i");for(const P of M.parts)if(r.test(P.name))P.node.visible=on;placeNotes();req()}

 /* notes: names beside the model, each with a line to its part */
 const over=document.createElement("div");over.className="calls";over.innerHTML=`<svg aria-hidden="true"></svg>`;host.appendChild(over);
 let calls=[],notesOn=!!opts.notes;const q3=V();
 function buildNotes(){for(const [re,text] of (cfg.notes||[])){const r=new RegExp(re,"i"),P=M.parts.find(p=>r.test(p.name));if(!P)continue;
   const el=document.createElement("span"),[a,...b]=text.split(" · ").map(t=>t.replace(/ (×|\/) /g,"\u00a0$1\u00a0").replace(/(\d) (mm|GHz|OD|ID)\b/g,"$1\u00a0$2").replace(/\b(OD|ID) (?=\d)/g,"$1\u00a0"));   // numbers stay with their units
   el.innerHTML=`<b>${esc(a)}</b>${b.length?` <i>${esc(b.join(" · "))}</i>`:""}`;over.appendChild(el);
   const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.innerHTML="<path/><circle r='4'/>";over.firstChild.appendChild(g);calls.push({P,el,g,p:V(),side:0,y:null})}placeNotes()}
 function placeNotes(){if(calls.length)for(const P of M.parts){P.now=(P.now||new THREE.Box3()).makeEmpty();for(const m of P.meshes)P.now.expandByObject(m)}for(const c of calls){c.b=c.P.now;c.b.getCenter(c.p)}S.wake()}
 function layNotes(){ // called after each picture; true while a name still glides to its place
  const w=host.clientWidth,h=host.clientHeight,on=notesOn&&M,slim=w<600,rim=slim?10:18;over.hidden=!on;if(!on)return false;let go=false;
  for(const c of calls){const d=section?plane.distanceToPoint(q3.copy(c.p)):0,cut=section&&c.b.min[secAxis]>=plane.constant;   // the middle of the part is cut away: point at the cut face; the whole part is cut away: no name
   q3.copy(c.p);if(d<0)q3.addScaledVector(plane.normal,-d);q3.project(camera);c.x=(q3.x*.5+.5)*w;c.t=(-q3.y*.5+.5)*h;c.on=shown(c.P.node)&&!cut&&q3.z<1&&c.x>8&&c.x<w-8&&c.t>8&&c.t<h-8;c.el.hidden=!c.on;c.g.style.display=c.on?"":"none"}
  const L=calls.filter(c=>c.on);
  if(L.some(c=>!c.side)){const o=[...L].sort((a,b)=>a.x-b.x);o.forEach((c,k)=>c.side=k<o.length/2?-1:1)}   // first view: half of the names on each side
  for(const c of L){const s=c.x>w*.62?1:c.x<w*.38?-1:c.side;if(s!==c.side){c.side=s;c.y=null}}
  const seen=[];if(L.length)for(const P of M.parts){if(!shown(P.node)||P.now.isEmpty()||section&&P.now.min[secAxis]>=plane.constant)continue;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;   // where the parts stand on the screen
   for(let i=0;i<8;i++){q3.set(i&1?P.now.max.x:P.now.min.x,i&2?P.now.max.y:P.now.min.y,i&4?P.now.max.z:P.now.min.z).project(camera);const x=(q3.x*.5+.5)*w,y=(-q3.y*.5+.5)*h;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}seen.push([x0+9,x1-9,y0+5,y1-5])}
  for(const side of [-1,1]){const G=L.filter(c=>c.side===side).sort((a,b)=>a.t-b.t),top=side>0||slim?66:18,gap=slim?8:12;if(!G.length)continue;let hh=0,ww=0;for(const c of G){c.h=c.el.offsetHeight;c.w=c.el.offsetWidth;hh=Math.max(hh,c.h);ww=Math.max(ww,c.w)}
   const end=h-rim-hh,xa=side<0?rim:w-rim-ww,xb=xa+ww,wall=seen.filter(s=>s[1]>xa&&s[0]<xb).map(s=>[s[2]-hh,s[3]]),slot=[];   // heights at which a name would cover the model
   for(const c of G){const want=Math.max(top,Math.min(end,c.t-hh/2)),rows=slot.map(y=>[y-hh-gap,y+hh+gap]);let y=null;
    for(const B of [[...wall,...rows],rows]){const f=v=>v>=top&&v<=end&&!B.some(r=>v>r[0]&&v<r[1]);let best=1e9;for(const v of [want,...B.flat()])if(f(v)&&Math.abs(v-want)<best){best=Math.abs(v-want);y=v}
     if(y!==null&&best>0&&c.g1!=null&&f(c.g1)&&Math.abs(c.g1-want)<best*1.3+20)y=c.g1;if(y!==null)break}   // a name that had to give way stays where it is as long as that place is free
    slot.push(y===null?want:y)}
   slot.sort((a,b)=>a-b);G.forEach((c,k)=>{c.g1=slot[k];c.g0=slot[k]+(hh-c.h)/2});
   for(const c of G){if(c.y===null||reduce)c.y=c.g0;else{const d=c.g0-c.y;if(Math.abs(d)>.6){c.y+=d*.25;go=true}else c.y=c.g0}
    const x=side<0?rim:w-rim-c.w,e=side<0?x+c.w+7:x-7,m=c.y+c.h/2,k=e+side*(slim?-6:-22);c.el.style.transform=`translate(${x.toFixed(1)}px,${c.y.toFixed(1)}px)`;
    const own=c.x>x-10&&c.x<x+c.w+10&&c.t>c.y-10&&c.t<c.y+c.h+10;c.el.style.opacity=own?0:1;c.g.style.display=own?"none":"";   // very close views: a name that would hide its own part
    c.g.firstChild.setAttribute("d",`M${e.toFixed(1)} ${m.toFixed(1)}H${k.toFixed(1)}L${c.x.toFixed(1)} ${c.t.toFixed(1)}`);c.g.lastChild.setAttribute("cx",c.x.toFixed(1));c.g.lastChild.setAttribute("cy",c.t.toFixed(1))}}
  return go}
 S.post.add(layNotes);
 function buildDims(){const b=M.box,s=M.size,mm=v=>(v*1000).toFixed(v*1000<100?1:0);
  const mat=new THREE.LineBasicMaterial({color:INK});
  const off=R*0.08;const y0=0.0008;
  const segs=[[V(b.min.x,y0,b.max.z+off),V(b.max.x,y0,b.max.z+off),`W ${mm(s.x)} mm`],[V(b.max.x+off,y0,b.min.z),V(b.max.x+off,y0,b.max.z),`D ${mm(s.z)} mm`],[V(b.max.x+off,0,b.max.z+off),V(b.max.x+off,b.max.y,b.max.z+off),`H ${mm(s.y)} mm`]];
  for(const [a,c,t] of segs){const g=new THREE.BufferGeometry().setFromPoints([a,c]);groupDims.add(new THREE.Line(g,mat));
   const el=document.createElement("div");el.className="dim3d";el.textContent=t;const o=new CSS2DObject(el);o.position.copy(a.clone().lerp(c,0.5));groupDims.add(o)}}

 /* picking */
 const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();
 function pick(ev){if(!M)return null;const r=S.renderer.domElement.getBoundingClientRect();ptr.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);
  ray.setFromCamera(ptr,camera);const hits=ray.intersectObjects(M.meshes.filter(m=>shown(m)),false);
  for(const h of hits){if(section&&plane.distanceToPoint(h.point)<0)continue;if(xray&&h.object.material.userData.kind!=="solid"&&h.object.material.userData.kind!=="glass")continue;
   return M.parts.find(p=>p.node===h.object.userData.part)||null}return null}
 let raf=0,down=null;
 const cv=S.renderer.domElement;
 {
  cv.addEventListener("pointermove",ev=>{if(raf||!fine)return;raf=requestAnimationFrame(()=>{raf=0;const p=pick(ev);if(p!==hovered){hovered=p;cv.style.cursor=p?"pointer":"";paint();ui&&ui.hover&&ui.hover(p)}})});
  cv.addEventListener("pointerleave",()=>{if(hovered){hovered=null;paint()}});
  cv.addEventListener("pointerdown",ev=>{down=[ev.clientX,ev.clientY];controls.autoRotate=false});
  cv.addEventListener("pointerup",ev=>{if(!down||Math.hypot(ev.clientX-down[0],ev.clientY-down[1])>5)return;api.select(pick(ev))});
  cv.addEventListener("dblclick",ev=>{const p=pick(ev);if(p)frame("iso",true,p)});
 }

 /* public api */
 Object.defineProperty(api,"model",{get:()=>M}); // a getter: Object.assign would copy the value (null before load)
 Object.assign(api,{
  select(p){selected=p||null;paint();ui&&ui.select&&ui.select(selected)},
  focus(p){if(p)frame("iso",true,p)},
  view(v){frame(v)},
  fit(){frame("iso")},
  explode(t){explodeTo=t;ticks.add(tick);req()},
  xray(on){xray=on;paint()},
  section(on){setSection(on)},
  sectionAxis(a){secAxis=a;updPlane()},
  sectionAt(t){secT=t;updPlane()},
  edges(on){edges=on;showEdges()},
  notes(on){notesOn=on;S.wake()},
  dims(on){groupDims.visible=S.floor.visible=on;req()},
  rotate(on){controls.autoRotate=on;req()},
  layer(re,on){setLayer(re,on)},
  hide(p,on){p.node.visible=on;placeNotes();req()},
  isolate(p){for(const P of M.parts)P.node.visible=!p||P===p;placeNotes();req()},
  showAll(){for(const P of M.parts)P.node.visible=true;for(const [l,re,on] of (cfg.layers||[]))if(!on)setLayer(re,false);placeNotes();req()},
  hover(p){hovered=p;paint()},
  shot(){S.shot(design.id)},
  dispose(){over.remove();S.dispose()},
  stage:S
 });
 return api;
}

/* ---------------- viewer UI (toolbar + part tree + info), used on design pages ---------------- */
export function mountCadPage(host,design,opts={}){
 const tb=host.querySelector(".v-tools"),tree=host.querySelector(".v-tree"),info=host.querySelector(".v-info"),stageEl=host.querySelector(".v-stage");
 let api=null,rows=new Map();
 const roomy=()=>(host.querySelector(".v-stage")||host).clientWidth>=600; // pinned notes start hidden on narrow screens
 const defOn=t=>t==="notes"&&(cur.notes||[]).length>0&&roomy(); // toolbar state at load and after Reset
 const ui={
  select(p){rows.forEach((r,P)=>r.classList.toggle("sel",P===p));
   if(!p){info.hidden=true;return}
   const s=p.box.getSize(V()),mm=v=>(v*1000).toFixed(1);
   info.hidden=false;info.innerHTML=`<div class="vi-h"><b></b><button type="button" class="x" aria-label="Clear selection">×</button></div><p>Bounding box ${mm(s.x)} × ${mm(s.z)} × ${mm(s.y)} mm</p><div class="vi-b"><button type="button" data-a="focus">Focus</button><button type="button" data-a="isolate">Isolate</button><button type="button" data-a="hide">Hide</button><button type="button" data-a="all">Show all</button></div>`;
   info.querySelector("b").textContent=p.name;
   const r=rows.get(p);if(r){const d=r.closest("details");if(d)d.open=true;const u=tree.querySelector("ul"),a=r.getBoundingClientRect(),b=u.getBoundingClientRect();if(a.top<b.top)u.scrollTop+=a.top-b.top;else if(a.bottom>b.bottom)u.scrollTop+=a.bottom-b.bottom}   // moves the list only, never the page
  },
  hover(p){rows.forEach((r,P)=>r.classList.toggle("hov",P===p))}
 };
 info.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!api)return;const sel=[...rows.keys()].find(P=>rows.get(P).classList.contains("sel"));
  if(b.classList.contains("x"))return api.select(null);
  const a=b.dataset.a;if(a==="focus")api.focus(sel);if(a==="isolate")api.isolate(sel);if(a==="hide"&&sel){api.hide(sel,false);syncEyes()}if(a==="all"){api.showAll();syncEyes()}});
 function syncEyes(){rows.forEach((r,P)=>r.querySelector(".eye").setAttribute("aria-pressed",P.node.visible))}
 function buildTree(M){rows=new Map();
  // nested list from the scene graph of named nodes
  const partSet=new Set(M.parts.map(p=>p.node));const byNode=new Map(M.parts.map(p=>[p.node,p]));
  function kids(o){const out=[];for(const c of o.children){if(c.userData.isEdge)continue;if(partSet.has(c)||nameOf(c))out.push(c);else out.push(...kids(c))}return out}
  function hasPart(o){if(partSet.has(o))return true;return o.children.some(hasPart)}
  function li(o,depth){if(!hasPart(o))return"";
   if(partSet.has(o)){const P=byNode.get(o);return `<li class="pt" data-i="${M.parts.indexOf(P)}"><button type="button" class="eye" aria-pressed="true" aria-label="Show or hide ${esc(P.name)}"></button><button type="button" class="nm">${esc(P.name)}</button></li>`}
   const ks=kids(o);const n=ks.reduce((a,k)=>a+(partSet.has(k)?1:0),0);
   const label=o.userData.label||nameOf(o)||"Assembly";
   return `<li class="grp"><details${depth<1?" open":""}><summary><button type="button" class="eye" aria-pressed="true" aria-label="Show or hide group"></button><span>${esc(GENERIC.test(label)?design.title:label)}</span><small>${ks.length}</small></summary><ul>${ks.map(k=>li(k,depth+1)).join("")}</ul></details></li>`}
  let top=kids(M.root);if(top.length===1&&!partSet.has(top[0]))top=kids(top[0]);
  tree.querySelector("ul").innerHTML=top.map(k=>li(k,0)).join("");
  tree.querySelectorAll("li.pt").forEach(r=>rows.set(M.parts[+r.dataset.i],r));
  tree.querySelector(".v-count").textContent=`${M.parts.length} parts`;
  syncEyes(); // parts on layers that start hidden show a hollow eye
 }
 tree.addEventListener("click",ev=>{if(!api)return;const r=ev.target.closest("li.pt"),g=ev.target.closest("li.grp");
  if(ev.target.closest(".eye")){ev.preventDefault();const b=ev.target.closest(".eye");const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);
   if(r&&b.parentElement===r){api.hide(api.model.parts[+r.dataset.i],on)}else if(g){g.querySelectorAll("li.pt").forEach(x=>{api.hide(api.model.parts[+x.dataset.i],on);x.querySelector(".eye").setAttribute("aria-pressed",on)});g.querySelectorAll(".eye").forEach(x=>x.setAttribute("aria-pressed",on))}return}
  if(r&&ev.target.closest(".nm"))api.select(api.model.parts[+r.dataset.i])});
 tree.addEventListener("pointerover",ev=>{if(!api||!fine)return;const r=ev.target.closest("li.pt");api.hover(r?api.model.parts[+r.dataset.i]:null)});
 tree.addEventListener("pointerleave",()=>api&&api.hover(null));
 const q=tree.querySelector("input");
 q&&q.addEventListener("input",()=>{const s=q.value.trim().toLowerCase();tree.querySelectorAll("li.pt").forEach(r=>{r.hidden=s&&!r.textContent.toLowerCase().includes(s)});
  tree.querySelectorAll("li.grp").forEach(g=>{const any=[...g.querySelectorAll("li.pt")].some(r=>!r.hidden);g.hidden=!any;if(s)g.querySelector("details").open=true})});
 // layers
 const layBox=host.querySelector(".v-layers"),lay=layBox.querySelector(".v-lb");
 function buildLayers(cfg){lay.innerHTML=(cfg.layers||[]).map(([l,re,on],i)=>`<button type="button" class="tg" data-l="${i}" aria-pressed="${on}">${esc(l)}</button>`).join("");layBox.hidden=!(cfg.layers||[]).length}
 lay.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!api)return;const L=cur.layers[+b.dataset.l];const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);api.layer(L[1],on);syncEyes()});
 // toolbar
 const ex=tb.querySelector("[data-c=explode]"),sec=tb.querySelector("[data-c=section]"),secAt=tb.querySelector("[data-c=secat]"),secAx=tb.querySelector("[data-c=axis]");
 host.addEventListener("click",ev=>{const b=ev.target.closest("button[data-t]");if(!b||!api)return;const t=b.dataset.t;
  if(t.startsWith("view:"))return api.view(t.slice(5));
  if(t==="shot")return api.shot();
  if(t==="full"){const el=host;(document.fullscreenElement?document.exitFullscreen():el.requestFullscreen&&el.requestFullscreen());return}
  if(t==="reset"){api.showAll();api.select(null);api.explode(0);ex.value=0;api.xray(false);openCut();
   tb.querySelectorAll("button[aria-pressed][data-t]").forEach(x=>{const on=defOn(x.dataset.t);x.setAttribute("aria-pressed",on);({edges:api.edges,notes:api.notes,dims:api.dims,rotate:api.rotate}[x.dataset.t]||(()=>{}))(on)});buildLayers(cur);syncEyes();api.fit();return}
  const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);
  ({xray:api.xray,edges:api.edges,notes:api.notes,dims:api.dims,rotate:api.rotate}[t]||(()=>{}))(on)});
 ex.addEventListener("input",()=>api&&api.explode(ex.value/100*1.2));
 sec.addEventListener("change",()=>{if(!api)return;api.section(sec.checked);secAt.disabled=secAx.disabled=!sec.checked});
 secAt.addEventListener("input",()=>api&&api.sectionAt(secAt.value/100));
 secAx.addEventListener("change",()=>api&&api.sectionAxis(secAx.value));
 function openCut(){const on=!!cur.cut;sec.checked=on;secAt.disabled=secAx.disabled=!on;secAt.value=50;secAx.value=cur.cut||"x";api.sectionAxis(secAx.value);api.sectionAt(.5);api.section(on)}   // closed reactors open with a cut through the middle
 // versions
 let cur=Object.assign({},design.model);
 function load(url,cfgExtra){if(api){api.dispose();api=null}
  info.hidden=true;tree.querySelector("ul").innerHTML=`<li class="muted mono" style="padding:8px">Loading parts…</li>`;
  stageEl.querySelectorAll(".lbls,.c3d,.calls").forEach(n=>n.remove());
  if(!stageEl.querySelector(".v-load"))stageEl.insertAdjacentHTML("beforeend",`<div class="v-load"><span>Loading CAD</span></div>`);
  cur=Object.assign({},design.model,{glb:url},cfgExtra||{});if(url!==design.model.glb){if(!(cfgExtra&&cfgExtra.notes))cur.notes=[];if(!(cfgExtra&&cfgExtra.view))cur.view=null;cur.cut=(cfgExtra||{}).cut}
  ex.value=0;sec.checked=false;secAt.disabled=secAx.disabled=true;secAt.value=50;
  tb.querySelectorAll("button[data-t]").forEach(x=>{if(x.hasAttribute("aria-pressed"))x.setAttribute("aria-pressed",defOn(x.dataset.t))});
  tb.querySelector("[data-t=notes]").disabled=!(cur.notes||[]).length;secAx.value=cur.cut||"x";
  buildLayers(cur);
  api=mountViewer(stageEl,design,{url,cfg:cur,ui,notes:defOn("notes"),onReady:(a,M)=>{buildTree(M);openCut();opts.onReady&&opts.onReady(a,M)}});
  return api}
 load(design.model.glb);
 const fsb=host.querySelector("[data-t=full]");if(fsb&&!document.fullscreenEnabled)fsb.hidden=true; // e.g. iPhone Safari: no element full screen
 const vs=host.querySelector(".v-versions");
 if(vs&&design.versions){vs.innerHTML=design.versions.map(([l,u],i)=>`<button type="button" class="tg" data-v="${i}" aria-pressed="${i===0}">${esc(l)}</button>`).join("");vs.hidden=false;
  vs.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;vs.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));const v=design.versions[+b.dataset.v];load(v[1],+b.dataset.v===0?null:v[2])})}
 document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&api)api.select(null)});
 return {get api(){return api}};
}
