// CAD viewer and home 3D lab. Loads MJ's real assemblies (GLB converted from STEP, names + colours kept).
// Bundle: see README (esbuild → assets/js/cad.js).
import * as THREE from "three";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import {CSS2DRenderer,CSS2DObject} from "three/examples/jsm/renderers/CSS2DRenderer.js";

const BG=0x070b10,CAD=0x5fd4e8,ACC=0xff8a4c;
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

/* ---------------- stage: renderer, scene, lights, floor, render-on-demand loop ---------------- */
function stage(host,{mini=false,shadows=true,shiftX=0,pool=false}={}){
 const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(devicePixelRatio,mini?1.5:2));
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.localClippingEnabled=true;
 renderer.shadowMap.enabled=shadows;renderer.shadowMap.type=THREE.PCFShadowMap;
 renderer.domElement.className="c3d";host.prepend(renderer.domElement);
 const labels=new CSS2DRenderer();labels.domElement.className="lbls";host.appendChild(labels.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(BG);
 const pmrem=new THREE.PMREMGenerator(renderer);
 scene.environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.75;
 scene.add(new THREE.HemisphereLight(0xc4e2ff,0x0a0f14,0.55));
 const key=new THREE.DirectionalLight(0xffffff,2.1);key.castShadow=shadows;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-0.0004;key.shadow.normalBias=0.02;if(pool)key.shadow.radius=3; // softer shadow edge in the viewer (three 0.187 PCF takes the radius in texels)
 scene.add(key,key.target);
 const rim=new THREE.DirectionalLight(CAD,0.8);scene.add(rim);
 const fill=new THREE.DirectionalLight(ACC,0.28);scene.add(fill);
 const camera=new THREE.PerspectiveCamera(34,1,0.005,400);
 // viewer only: a weak light that travels with the camera, so that faces turned to the viewer (and the inside of a section cut) are never left dark by the side key
 if(pool){const head=new THREE.DirectionalLight(0xffffff,0.55);head.position.set(0,0,0);head.target.position.set(0,0,-1);camera.add(head,head.target);scene.add(camera);key.intensity=1.95}
 const controls=new OrbitControls(camera,renderer.domElement);
 controls.enableDamping=true;controls.dampingFactor=0.08;controls.zoomToCursor=true;
 // blueprint floor: shader grid with radial fade, scaled to the model
 const fu={c:{value:new THREE.Color(CAD)},s:{value:0.05},r:{value:3}};
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:fu,
  vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:`uniform vec3 c;uniform float s,r;varying vec3 w;float g(vec2 p,float k){vec2 q=abs(fract(p/k-.5)-.5)/fwidth(p/k);return 1.-min(min(q.x,q.y),1.);}
  void main(){float d=length(w.xz);float f=smoothstep(r,r*.12,d);float a=g(w.xz,s)*.16+g(w.xz,s*5.)*.36;gl_FragColor=vec4(c,a*f);}`}));
 floor.rotation.x=-Math.PI/2;floor.renderOrder=-1;scene.add(floor);
 const catcher=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShadowMaterial({opacity:pool?0.52:0.42}));
 catcher.rotation.x=-Math.PI/2;catcher.position.y=0.0005;catcher.receiveShadow=true;catcher.userData.op=catcher.material.opacity;scene.add(catcher);
 // light pool: a soft lit patch of floor under the model, so that the shadow it casts shows against the dark background
 let poolMesh=null;const pu={c:{value:new THREE.Vector3(0.082,0.141,0.192)},r:{value:1}};
 if(pool){poolMesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:pu,
   vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
   fragmentShader:`uniform vec3 c;uniform float r;varying vec3 w;void main(){float k=1.-smoothstep(0.,r,length(w.xz));gl_FragColor=vec4(c,k*k*.9);}`}));
  poolMesh.rotation.x=-Math.PI/2;poolMesh.position.y=-0.0002;poolMesh.renderOrder=-2;scene.add(poolMesh)}
 function setScale(R,grid,az=null){ // R = scene radius in metres; az = azimuth of the opening camera view, when the lights should be set around it
  floor.scale.setScalar(R*8);fu.s.value=grid;fu.r.value=R*3.2;catcher.scale.setScalar(R*6);if(poolMesh){poolMesh.scale.setScalar(R*6);pu.r.value=R*2.3}
  key.position.set(R*1.4,R*2.6,R*1.8);key.target.position.set(0,0,0);
  Object.assign(key.shadow.camera,{left:-R*1.6,right:R*1.6,top:R*1.6,bottom:-R*1.6,near:R*0.2,far:R*8});key.shadow.camera.updateProjectionMatrix();
  rim.position.set(-R*2,R*1.2,-R*2);fill.position.set(-R*1.2,R*0.6,R*2.2);
  if(az!==null){ // key from the upper left of the opening view, so the shadow falls to the right of the model where it can be seen; fill from the right, rim from behind
   const at=(l,a,r,y)=>l.position.set(Math.sin(a)*r*R,y*R,Math.cos(a)*r*R);
   at(key,az-0.9,2.28,2.6);at(fill,az+1.0,2.5,0.6);at(rim,az+Math.PI-0.7,2.83,1.2)}
  camera.near=R/400;camera.far=R*60;camera.updateProjectionMatrix();
  scene.fog=new THREE.Fog(BG,R*4,R*14);controls.maxDistance=R*7;controls.minDistance=R*0.05;
 }
 let dirty=true;const ticks=new Set(),post=new Set();const req=()=>{dirty=true};
 controls.addEventListener("change",req);
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);labels.setSize(w,h);camera.aspect=w/h;
  const sh=typeof shiftX==="function"?shiftX(w,h):shiftX;const [sx,sy,zm=1]=Array.isArray(sh)?sh:[sh||0,0]; // shift the picture right (sx) and up (sy), as fractions of the view, and scale it (zm)
  camera.zoom=zm;if(sx||sy)camera.setViewOffset(w,h,-w*sx,h*sy,w,h);else camera.clearViewOffset();camera.updateProjectionMatrix();req()}
 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 let visible=true;const io=new IntersectionObserver(([en])=>{visible=en.isIntersecting;if(visible)req()});io.observe(host);
 renderer.setAnimationLoop(t=>{
  if(!visible||document.hidden)return;
  let busy=controls.update();
  for(const f of ticks)if(f(t)===false)ticks.delete(f);else busy=true;
  if(busy||dirty){renderer.render(scene,camera);labels.render(scene,camera);for(const f of post)f();dirty=false}
 });
 function shot(name){renderer.render(scene,camera);renderer.domElement.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name+".png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},"image/png")}
 function dispose(){renderer.setAnimationLoop(null);ro.disconnect();io.disconnect();renderer.dispose();renderer.domElement.remove();labels.domElement.remove()}
 return {renderer,scene,camera,controls,labels,req,ticks,post,setScale,shot,dispose,floor,catcher,resize};
}

/* ---------------- model preparation: materials, parts, edges, explode, section caps ---------------- */
const rx=s=>s?new RegExp(s,"i"):null;
const capOn={value:0};
function capify(mat,col){ // back faces of a cut solid are drawn as a hatched cap
 const cap=col.clone().convertLinearToSRGB().multiplyScalar(0.8);
 mat.onBeforeCompile=sh=>{sh.uniforms.uCap={value:cap};sh.uniforms.uCapOn=capOn;
  sh.fragmentShader="uniform vec3 uCap;uniform float uCapOn;\n"+sh.fragmentShader.replace("#include <dithering_fragment>",
  "#include <dithering_fragment>\nif(uCapOn>.5&&!gl_FrontFacing){float h=step(.5,fract((gl_FragCoord.x+gl_FragCoord.y)/7.));gl_FragColor=vec4(mix(uCap,uCap*1.3,h*.6),1.);}")};
 mat.customProgramCacheKey=()=>"cap1";
}
function prepare(root,cfg={}){
 const G=rx(cfg.glass),GH=rx(cfg.ghost),SC=rx(cfg.screen);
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
  const hsl={};col.getHSL(hsl);
  let kind="solid";if(G&&G.test(nm))kind="glass";else if(GH&&GH.test(nm))kind="ghost";else if(SC&&SC.test(nm))kind="screen";
  let m;
  if(kind==="glass")m=new THREE.MeshPhysicalMaterial({color:0xd6f1ff,metalness:0,roughness:0.06,transparent:true,opacity:0.2,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:1.6,clearcoat:1});
  else if(kind==="ghost")m=new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:0.45,transparent:true,opacity:0.3,depthWrite:false,side:THREE.DoubleSide,roughness:0.8});
  else if(kind==="screen")m=new THREE.MeshStandardMaterial({color:col,transparent:true,opacity:0.16,depthWrite:false,side:THREE.DoubleSide,metalness:0.4,roughness:0.5});
  else{const metal=hsl.s<0.22&&hsl.l>0.06&&hsl.l<0.8;m=new THREE.MeshStandardMaterial({color:col,metalness:metal?0.55:0.04,roughness:metal?0.36:0.6});capify(m,col)}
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
 return {root,box,parts:[...parts.values()],meshes,size:box.getSize(V()),center:ctr};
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
 const {mini=false,url=null,cfg:cfgIn=null,ui=null,onReady=null,thumb=false}=opts;
 if(!webglOK()){host.classList.add("noscene");return null}
 const cfg=Object.assign({title:design.title},design.model||{},cfgIn||{});
 const S=stage(host,{mini,shadows:!mini||thumb,pool:true});
 const {scene,camera,controls,req,ticks}=S;
 controls.autoRotate=!reduce&&!thumb;controls.autoRotateSpeed=mini?0.8:0.55;
 if(mini&&!fine){controls.enableZoom=false;S.renderer.domElement.style.touchAction="pan-y"}
 const edgeMat=new THREE.LineBasicMaterial({color:0x0b1319,transparent:true,opacity:0.5});
 const edgeGlass=new THREE.LineBasicMaterial({color:CAD,transparent:true,opacity:0.35});
 const plane=new THREE.Plane(V(-1,0,0),0);
 let M=null,R=1,selected=null,hovered=null,explodeT=0,explodeTo=0,xray=false,section=null,secAxis="x",secT=1,tw=null;
 const groupNotes=new THREE.Group(),groupDims=new THREE.Group();scene.add(groupNotes,groupDims);
 const api={};

 host.classList.add("loading");
 const prog=host.querySelector(".v-load");
 loadGLB(url||cfg.glb,g=>{
  M=prepare(g.scene,cfg);scene.add(M.root);
  R=Math.max(M.size.x,M.size.y,M.size.z)*0.5||1;
  const grid=Math.pow(10,Math.floor(Math.log10(R*2)))/10;
  const v0=cfg.view||[1,0.62,1.15];
  S.setScale(R*1.3,grid,Math.atan2(v0[0],v0[2]));
  for(const [label,re,on] of (cfg.layers||[]))if(!on)setLayer(re,false);
  frame("iso",false);
  edgesFor(M,edgeMat,edgeGlass,req);
  buildNotes();buildDims();groupNotes.visible=!!opts.notes;groupDims.visible=false;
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
  const f=thumb?0.84:mini?0.88:0.84,tv=Math.tan(THREE.MathUtils.degToRad(camera.fov)/2)*f,th=tv*camera.aspect;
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
 function tick(now){let busy=false;
  if(tw){const k=Math.min(1,(now-tw.s)/tw.d),e=ease(k);camera.position.lerpVectors(tw.p0,tw.p1,e);controls.target.lerpVectors(tw.t0,tw.t1,e);if(k>=1)tw=null;else busy=true}
  if(Math.abs(explodeT-explodeTo)>0.0005){explodeT+=(explodeTo-explodeT)*(reduce?1:0.14);applyExplode();busy=true}
  return busy;}
 function applyExplode(){for(const P of M.parts){const n=P.node;n.position.copy(n.userData.rest).addScaledVector(n.userData.ex,explodeT)}
  M.root.updateMatrixWorld(true);placeNotes();req()}

 /* appearance */
 function paint(){if(!M)return;
  for(const m of M.meshes){const mat=m.material,u=mat.userData,P=m.userData.part;
   const isSel=selected&&P===selected.node,isHov=hovered&&P===hovered.node;
   if(xray&&u.kind==="solid"&&!isSel){mat.transparent=true;mat.opacity=0.1;mat.depthWrite=false}
   else{mat.transparent=u.tr;mat.opacity=u.op;mat.depthWrite=u.dw}
   if(isSel){mat.emissive.set(ACC);mat.emissiveIntensity=0.42}else if(isHov){mat.emissive.set(CAD);mat.emissiveIntensity=0.3}else{mat.emissive.copy(u.em);mat.emissiveIntensity=u.ei}
  }
  edgeMat.opacity=xray?0.85:0.5;edgeMat.color.set(xray?CAD:0x0b1319);
  S.catcher.material.opacity=S.catcher.userData.op*(xray?0.3:1); // a see-through model casts a faint shadow
  req();
 }
 function setSection(on){section=on;capOn.value=on?1:0;
  for(const m of M.meshes){const mat=m.material;mat.clippingPlanes=on?[plane]:null;mat.clipShadows=true;if(mat.userData.kind==="solid")mat.side=on?THREE.DoubleSide:THREE.FrontSide;mat.needsUpdate=true}
  edgeMat.clippingPlanes=edgeGlass.clippingPlanes=on?[plane]:null;edgeMat.needsUpdate=edgeGlass.needsUpdate=true;
  updPlane();req()}
 function updPlane(){if(!M)return;const b=M.box,ax=secAxis;const n={x:V(-1,0,0),y:V(0,-1,0),z:V(0,0,-1)}[ax];
  const lo=b.min[ax],hi=b.max[ax];const k=lo+(hi-lo)*secT;plane.normal.copy(n);plane.constant=k;req()}
 function setLayer(re,on){const r=new RegExp(re,"i");for(const P of M.parts)if(r.test(P.name))P.node.visible=on;placeNotes();req()}

 /* notes (pinned labels) and dimensions */
 function buildNotes(){for(const [re,text] of (cfg.notes||[])){const r=new RegExp(re,"i");const P=M.parts.find(p=>r.test(p.name));if(!P)continue;
  const el=document.createElement("div");el.className="note3d";el.innerHTML=`<i></i><span>${esc(text)}</span>`;
  const o=new CSS2DObject(el);o.center.set(0.5,1);o.userData.P=P;groupNotes.add(o)}placeNotes()}
 function placeNotes(){for(const o of groupNotes.children){const P=o.userData.P;const bb=new THREE.Box3();for(const m of P.meshes)bb.expandByObject(m);
  o.position.copy(bb.getCenter(V()));o.position.y=bb.max.y;o.visible=shown(P.node)}}
 function declutter(){ // lift overlapping note labels on longer stems; anchors stay on the parts
  if(!groupNotes.visible)return;
  const its=[];for(const o of groupNotes.children){const el=o.element;if(!o.visible||el.style.display==="none")continue;
   const r=el.getBoundingClientRect();if(!r.width)continue;const st=parseFloat(el.style.getPropertyValue("--st"))||18;its.push({el,x0:r.left,x1:r.right,yb:r.bottom,h:r.height-st,st0:st})}
  its.sort((a,b)=>b.yb-a.yb);const done=[];
  for(const it of its){let st=18;
   for(let k=0;k<12;k++){let hit=false;for(const p of done){const top=it.yb-st-it.h,bot=it.yb-st;if(it.x0<p.x1+6&&it.x1>p.x0-6&&top<p.bot+4&&bot>p.top-4){st=it.yb-(p.top-4);hit=true}}if(!hit)break}
   if(Math.abs(st-it.st0)>0.5)it.el.style.setProperty("--st",st.toFixed(1)+"px");done.push({x0:it.x0,x1:it.x1,top:it.yb-st-it.h,bot:it.yb-st})}
 }
 S.post.add(declutter);
 function buildDims(){const b=M.box,s=M.size,mm=v=>(v*1000).toFixed(v*1000<100?1:0);
  const mat=new THREE.LineBasicMaterial({color:CAD,transparent:true,opacity:0.8});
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
 if(!thumb){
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
  edges(on){for(const m of M.meshes)if(m.userData.edges)m.userData.edges.visible=on;req()},
  notes(on){groupNotes.visible=on;req()},
  dims(on){groupDims.visible=on;req()},
  rotate(on){controls.autoRotate=on;req()},
  layer(re,on){setLayer(re,on)},
  hide(p,on){p.node.visible=on;placeNotes();req()},
  isolate(p){for(const P of M.parts)P.node.visible=!p||P===p;placeNotes();req()},
  showAll(){for(const P of M.parts)P.node.visible=true;for(const [l,re,on] of (cfg.layers||[]))if(!on)setLayer(re,false);placeNotes();req()},
  hover(p){hovered=p;paint()},
  shot(){S.shot(design.id)},
  dispose(){S.dispose()},
  stage:S
 });
 return api;
}

/* ---------------- viewer UI (toolbar + part tree + info), used on design pages ---------------- */
export function mountCadPage(host,design,opts={}){
 const tb=host.querySelector(".v-tools"),tree=host.querySelector(".v-tree"),info=host.querySelector(".v-info"),stageEl=host.querySelector(".v-stage");
 let api=null,rows=new Map();
 const roomy=()=>(host.querySelector(".v-stage")||host).clientWidth>=600; // pinned notes start hidden on narrow screens
 const defOn=t=>t==="edges"||(t==="notes"&&(cur.notes||[]).length>0&&roomy())||(t==="rotate"&&!reduce); // toolbar state at load and after Reset
 const ui={
  select(p){rows.forEach((r,P)=>r.classList.toggle("sel",P===p));
   if(!p){info.hidden=true;return}
   const s=p.box.getSize(V()),mm=v=>(v*1000).toFixed(1);
   info.hidden=false;info.innerHTML=`<div class="vi-h"><b></b><button type="button" class="x" aria-label="Clear selection">×</button></div><p class="mono">Bounding box ${mm(s.x)} × ${mm(s.z)} × ${mm(s.y)} mm</p><div class="vi-b"><button type="button" data-a="focus">Focus</button><button type="button" data-a="isolate">Isolate</button><button type="button" data-a="hide">Hide</button><button type="button" data-a="all">Show all</button></div>`;
   info.querySelector("b").textContent=p.name;
   const r=rows.get(p);if(r){const d=r.closest("details");if(d)d.open=true;r.scrollIntoView({block:"nearest"})}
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
  if(t==="reset"){api.showAll();api.select(null);api.explode(0);ex.value=0;api.xray(false);api.section(false);sec.checked=false;secAt.disabled=secAx.disabled=true;
   tb.querySelectorAll("button[aria-pressed][data-t]").forEach(x=>{const on=defOn(x.dataset.t);x.setAttribute("aria-pressed",on);({edges:api.edges,notes:api.notes,dims:api.dims,rotate:api.rotate}[x.dataset.t]||(()=>{}))(on)});buildLayers(cur);syncEyes();api.fit();return}
  const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);
  ({xray:api.xray,edges:api.edges,notes:api.notes,dims:api.dims,rotate:api.rotate}[t]||(()=>{}))(on)});
 ex.addEventListener("input",()=>api&&api.explode(ex.value/100*1.2));
 sec.addEventListener("change",()=>{if(!api)return;api.section(sec.checked);secAt.disabled=secAx.disabled=!sec.checked});
 secAt.addEventListener("input",()=>api&&api.sectionAt(secAt.value/100));
 secAx.addEventListener("change",()=>api&&api.sectionAxis(secAx.value));
 // versions
 let cur=Object.assign({},design.model);
 function load(url,cfgExtra){if(api){api.dispose();api=null}
  info.hidden=true;tree.querySelector("ul").innerHTML=`<li class="muted mono" style="padding:8px">Loading parts…</li>`;
  stageEl.querySelectorAll(".lbls,.c3d").forEach(n=>n.remove());
  if(!stageEl.querySelector(".v-load"))stageEl.insertAdjacentHTML("beforeend",`<div class="v-load"><span>Loading CAD</span></div>`);
  cur=Object.assign({},design.model,{glb:url},cfgExtra||{});if(url!==design.model.glb){if(!(cfgExtra&&cfgExtra.notes))cur.notes=[];if(!(cfgExtra&&cfgExtra.view))cur.view=null}
  ex.value=0;sec.checked=false;secAt.disabled=secAx.disabled=true;secAt.value=100;
  tb.querySelectorAll("button[data-t]").forEach(x=>{if(x.hasAttribute("aria-pressed"))x.setAttribute("aria-pressed",defOn(x.dataset.t))});
  tb.querySelector("[data-t=notes]").disabled=!(cur.notes||[]).length;
  buildLayers(cur);
  api=mountViewer(stageEl,design,{url,cfg:cur,ui,notes:defOn("notes"),onReady:(a,M)=>{buildTree(M);opts.onReady&&opts.onReady(a,M)}});
  return api}
 load(design.model.glb);
 const fsb=host.querySelector("[data-t=full]");if(fsb&&!document.fullscreenEnabled)fsb.hidden=true; // e.g. iPhone Safari: no element full screen
 const vs=host.querySelector(".v-versions");
 if(vs&&design.versions){vs.innerHTML=design.versions.map(([l,u],i)=>`<button type="button" class="tg" data-v="${i}" aria-pressed="${i===0}">${esc(l)}</button>`).join("");vs.hidden=false;
  vs.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;vs.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));const v=design.versions[+b.dataset.v];load(v[1],+b.dataset.v===0?null:v[2])})}
 document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&api)api.select(null)});
 return {get api(){return api}};
}

/* ---------------- home page: a carousel of real designs on turntables ---------------- */
// The front plinth carries one design, slowly turning; the others wait around the ring and fade into the fog.
export function mountLab(host,hud,designs,opts={}){
 if(!webglOK()){host.classList.add("noscene");return null}
 const small=matchMedia("(max-width:760px)").matches;
 const list=designs.filter(d=>d.model&&d.model.lite).slice(0,small?5:8);
 const N=list.length,RAD=small?5.4:6.6,UNIT=2.1;
 const home=()=>small?{p:V(0,3.4,RAD+10.2),t:V(0,0.9,RAD)}:{p:V(0,3.0,RAD+8.4),t:V(0,0.95,RAD)};
 // Where the front plinth sits in the header. The style sheet sets the layout (--lay): the plinth stands beside the text on wide screens and above it on
 // narrower ones and on phones. Here the free space between the site menu, the text and the panel is measured, and the plinth with the tallest model it can
 // carry (UNIT high) and that model's name tag is scaled and shifted to fit into it. Sizes on screen are taken from the opening camera view.
 const hdrEl=document.getElementById("hdr"),pc=new THREE.PerspectiveCamera(34,1,0.1,200),pv=V(),TAG=32;let bandTop=0;
 function place(w,h){
  const lay=getComputedStyle(host).getPropertyValue("--lay").trim()||"beside";
  const hm=home();pc.position.copy(hm.p);pc.lookAt(hm.t);pc.updateMatrixWorld();
  const py=(x,y,z)=>-pv.set(x,y,z).project(pc).y/2;   // height on screen below the view centre, as a fraction of the header height (zoom 1)
  const rim=py(0,0,RAD+UNIT*0.66),top=py(0,0.12+UNIT+0.14,RAD),half=pv.set(UNIT*0.66,0,RAD).project(pc).x/2; // front edge of the plinth, name tag of the tallest model, half width of the plinth
  const hr=host.getBoundingClientRect(),rel=el=>{const r=el.getBoundingClientRect();return {l:r.left-hr.left,r:r.right-hr.left,t:r.top-hr.top,b:r.bottom-hr.top}};
  const rg=document.createRange(),ink=el=>{rg.selectNodeContents(el);return rel(rg)};   // the extent of the words themselves: a title's box is wider than its lines
  const eb=host.querySelector(".ov .eyebrow"),h1=host.querySelector(".ov h1"),ld=host.querySelector(".ov .lede"),tg=hud.querySelector(".toggle");
  if(!eb||!h1||!ld)return [0,0,1];
  const txR=Math.max(ink(h1).r,ink(ld).r),txT=rel(eb).t,pn=rel(hud),menu=(hdrEl?hdrEl.offsetHeight:0)+8;
  let x0,x1,y0,y1;
  if(lay==="beside"){x0=txR+24;x1=pn.l-24;y0=menu;y1=h-24}          // between the text and the panel
  else if(lay==="stack"){x0=12;x1=pn.l-16;y0=menu;y1=txT-12}          // above the text, left of the panel
  else{x0=8;x1=w-8;y0=tg?rel(tg).b+23:menu;y1=txT-12}                // phone: between the "Explore in 3D" bar and the text
  const z=Math.max(0.5,Math.min(lay==="beside"?1.1:1.2,(x1-x0)/(2*half*h),(y1-y0-TAG)/((rim-top)*h)));
  const eh=z*(rim-top)*h+TAG;                                          // height of plinth, tallest model and name tag
  const ry=lay==="beside"?Math.max(y0+eh,(y0+y1+eh)/2-0.1*h):y1-Math.max(0,y1-y0-eh)*0.4; // where the front edge of the plinth goes
  const cx=lay==="beside"?Math.min((x0+x1)/2,x0+520):(x0+x1)/2;        // middle of the free space; on very wide screens it stays near the text
  bandTop=y0;host.dataset.fit=[lay,z.toFixed(3),Math.round(x0),Math.round(x1),Math.round(y0),Math.round(y1),Math.round(ry),Math.round(eh),Math.round(2*z*half*h),Math.round(cx)].join(" "); // read by the layout test (tools/lab/fit.mjs)
  return [cx/w-0.5,0.5+z*rim-ry/h,z];
 }
 const S=stage(host,{shadows:!small,shiftX:place});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>S.resize());   // the text block changes size when the web fonts arrive
 const {scene,camera,controls,req,ticks}=S;
 S.setScale(RAD*1.3,0.25);
 const h0=home(),dist=h0.p.distanceTo(h0.t);camera.position.copy(h0.p);controls.target.copy(h0.t);
 scene.fog=new THREE.Fog(BG,dist+0.9,dist+RAD*1.25);
 controls.autoRotate=false;controls.enablePan=false;controls.maxPolarAngle=Math.PI*0.47;controls.minDistance=dist*0.45;controls.maxDistance=dist*2.2;
 if(!fine){controls.enableZoom=false;S.renderer.domElement.style.touchAction="pan-y"} // keep page scroll on touch
 const edgeMat=new THREE.LineBasicMaterial({color:0x0b1319,transparent:true,opacity:0.45}),edgeGlass=new THREE.LineBasicMaterial({color:CAD,transparent:true,opacity:0.3});
 const ringMat=new THREE.MeshBasicMaterial({color:CAD,transparent:true,opacity:0.45,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
 const ringSel=ringMat.clone();ringSel.color.set(ACC);ringSel.opacity=0.95;
 const plMat=new THREE.MeshStandardMaterial({color:0x101a22,metalness:0.6,roughness:0.42});
 const carousel=new THREE.Group();scene.add(carousel);
 const phiOf=d=>{const v=(d.model&&d.model.view)||[1,0.62,1.15];return -Math.atan2(v[0],v[2])}; // turn the model's preferred 3/4 view to the camera
 const slots=list.map((d,i)=>{
  const a=i/N*Math.PI*2;const g=new THREE.Group();g.position.set(Math.sin(a)*RAD,0,Math.cos(a)*RAD);g.rotation.y=a;g.userData.slot=i;carousel.add(g);
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(UNIT*0.62,UNIT*0.66,0.12,64),plMat);pl.position.y=0.06;pl.receiveShadow=true;g.add(pl);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(UNIT*0.645,0.008,8,128),ringMat);ring.rotation.x=Math.PI/2;ring.position.y=0.121;g.add(ring);
  const turn=new THREE.Group();turn.position.y=0.12;turn.rotation.y=phiOf(d);g.add(turn);
  const el=document.createElement("a");el.className="lab-lbl";el.href=`design-${encodeURIComponent(d.id)}.html`;
  el.innerHTML=`<small>${String(i+1).padStart(2,"0")}</small><span>${esc(d.nick||d.title.split(",")[0])}</span><b>Open in 3D →</b>`;
  const lb=new CSS2DObject(el);lb.center.set(0.5,1);lb.position.set(0,UNIT*1.05,0);lb.visible=false;g.add(lb);
  return {d,g,a,el,lb,ring,turn,phi:phiOf(d),model:null,M:null,k:1,ex:0,exTo:0,tr:""};
 });
 let sel=0,rot=0,rotTo=0,xr=false,exOn=false,playing=!reduce,lastUser=-1e9,lastMove=performance.now(),tw=null;
 // load: the front design first, then outwards around the ring
 const order=slots.map((s,i)=>i).sort((x,y)=>Math.min(x,N-x)-Math.min(y,N-y)||x-y);
 let qi=0;const next=()=>{if(qi>=order.length)return;const s=slots[order[qi++]];
  loadGLB(s.d.model.lite,gl=>{const M=prepare(gl.scene,s.d.model);const sz=Math.max(M.size.x,M.size.y,M.size.z);const k=UNIT/sz;
   for(const [l,re,on] of (s.d.model.layers||[]))if(!on){const r=new RegExp(re,"i");for(const P of M.parts)if(r.test(P.name))P.node.visible=false}
   const w=new THREE.Group();w.add(M.root);w.scale.setScalar(k);s.turn.add(w);s.model=w;s.M=M;s.k=k;
   s.lb.position.y=0.12+M.size.y*k+0.14;
   edgesFor(M,edgeMat,edgeGlass,req);
   if(xr&&slots[sel]===s)setX(true);
   if(!reduce){w.scale.setScalar(k*0.001);const t0=performance.now();ticks.add(now=>{const e=ease(Math.min(1,(now-t0)/900));w.scale.setScalar(k*Math.max(0.001,e));return e<1})}
   req();next()},undefined,()=>next())};
 next();next();
 // HUD
 const info=hud.querySelector(".info"),ul=hud.querySelector("ul"),tools=hud.querySelector(".tools"),cnt=hud.querySelector(".ttl span:last-child");
 if(cnt)cnt.textContent=`${list.length} designs`;
 ul.innerHTML=list.map((d,i)=>`<li><button type="button" data-i="${i}" aria-pressed="false" style="--c:${(opts.families&&opts.families[d.family]||[,"#5fd4e8"])[1]}"><i></i>${esc(d.nick||d.title.split(",")[0])}<small>${String(i+1).padStart(2,"0")}</small></button></li>`).join("");
 const playBtn=tools.querySelector("[data-m=play]");
 function setPlay(on){playing=on&&!reduce;if(playBtn){playBtn.textContent=playing?"Pause":"Play";playBtn.setAttribute("aria-label",playing?"Pause the tour":"Play the tour");playBtn.hidden=reduce}lastMove=performance.now();ticks.add(tk)}
 function select(i,auto=false){
  if(!auto)lastUser=performance.now();
  sel=((i%N)+N)%N;lastMove=performance.now();
  ul.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-pressed",j===sel));
  slots.forEach((s,j)=>{const on=j===sel;s.lb.visible=on;s.el.classList.toggle("on",on);s.ring.material=on?ringSel:ringMat;s.exTo=on&&exOn?0.9:0;if(on)s.turn.rotation.y=s.phi});
  let dTh=(-slots[sel].a-rotTo)%(Math.PI*2);if(dTh>Math.PI)dTh-=Math.PI*2;if(dTh<-Math.PI)dTh+=Math.PI*2;rotTo+=dTh; // shortest way round
  setX(xr);
  if(camera.position.distanceTo(home().p)>0.05&&!auto){const h=home();fly(h.p,h.t)}
  const d=slots[sel].d;info.hidden=false;
  const env=d.envelope?`${d.envelope.join(" × ")} mm`:"";
  info.innerHTML=`<h3></h3><p class="k"></p><p class="t"></p><a href="design-${encodeURIComponent(d.id)}.html"></a>`;
  info.querySelector("h3").textContent=d.title;info.querySelector(".k").textContent=[d.kind,env&&`envelope ${env}`].filter(Boolean).join(" · ");info.querySelector(".t").textContent=d.short;info.querySelector("a").textContent=opts.link||"Open in the CAD lab →";
  ticks.add(tk);req();
 }
 function fly(p,t){if(reduce){camera.position.copy(p);controls.target.copy(t);req();return}tw={p0:camera.position.clone(),t0:controls.target.clone(),p1:p,t1:t,s:performance.now(),d:1000};ticks.add(tk)}
 let last=performance.now();
 function tk(now){let busy=false;const dt=Math.min(0.05,(now-last)/1000);last=now;
  if(tw){const k=Math.min(1,(now-tw.s)/tw.d),e=ease(k);camera.position.lerpVectors(tw.p0,tw.p1,e);controls.target.lerpVectors(tw.t0,tw.t1,e);if(k>=1)tw=null;else busy=true}
  if(Math.abs(rotTo-rot)>0.0004){rot+=(rotTo-rot)*(reduce?1:Math.min(1,dt*4.2));carousel.rotation.y=rot;busy=true}else if(rot!==rotTo){rot=rotTo;carousel.rotation.y=rot}
  for(const s of slots){if(!s.M||Math.abs(s.ex-s.exTo)<0.0005)continue;s.ex+=(s.exTo-s.ex)*(reduce?1:0.12);for(const P of s.M.parts){const n=P.node;n.position.copy(n.userData.rest).addScaledVector(n.userData.ex,s.ex)}busy=true}
  if(playing){const f=slots[sel];if(f.model)f.turn.rotation.y+=dt*0.2;busy=true;
   if(now-lastMove>8000&&now-lastUser>15000&&!exOn)select(sel+1,true)}
  return busy||playing}
 ul.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b)select(+b.dataset.i)});
 function setX(on){xr=on;for(const [j,s] of slots.entries()){if(!s.M)continue;const x=on&&j===sel;for(const m of s.M.meshes){const u=m.material.userData;if(u.kind!=="solid")continue;m.material.transparent=x||u.tr;m.material.opacity=x?0.12:u.op;m.material.depthWrite=!x}}
  edgeMat.color.set(on?CAD:0x0b1319);edgeMat.opacity=on?0.8:0.45;req()}
 tools.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const m=b.dataset.m;lastUser=performance.now();
  if(m==="play")return setPlay(!playing);
  if(m==="reset"){tools.querySelectorAll("button[aria-pressed]").forEach(x=>x.setAttribute("aria-pressed","false"));exOn=false;slots.forEach(s=>s.exTo=0);setX(false);slots[sel].turn.rotation.y=slots[sel].phi;const h=home();fly(h.p,h.t);ticks.add(tk);return}
  const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);
  if(m==="explode"){exOn=on;slots.forEach((s,j)=>s.exTo=on&&j===sel?0.9:0);ticks.add(tk)}if(m==="xray")setX(on)});
 hud.addEventListener("pointerenter",()=>{lastUser=performance.now()});hud.addEventListener("focusin",()=>{lastUser=performance.now()});
 // pick models in the scene: a click on a waiting design brings it to the front
 const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();let down=null;
 const cv=S.renderer.domElement;
 cv.addEventListener("pointerdown",e=>{down=[e.clientX,e.clientY];lastUser=performance.now()});
 cv.addEventListener("pointerup",e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
  const r=cv.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ptr,camera);
  const h=ray.intersectObjects(slots.map(s=>s.g),true).find(h=>!h.object.userData.isEdge&&shown(h.object)&&h.object.type==="Mesh");
  if(h){let o=h.object;while(o&&o.userData.slot===undefined)o=o.parent;if(o&&o.userData.slot!==sel)select(o.userData.slot)}});
 // the name tag of the front design never slides under the site menu (or, on phones, the bar): when the visitor zooms or orbits it there, it is held at the top of the free space
 const lp=V();
 S.post.add(()=>{const s=slots[sel];if(!s.lb.visible)return;const lh=s.el.offsetHeight;if(!lh)return;
  s.lb.getWorldPosition(lp).project(camera);const dy=bandTop-((0.5-lp.y*0.5)*host.clientHeight-lh);
  const t=dy>0.5?`0 ${dy.toFixed(1)}px`:"";if(t!==s.tr){s.tr=t;s.el.style.translate=t}});   // written only when it changes
 const tg=hud.querySelector(".toggle"),body=hud.querySelector(".body");
 if(tg){const mq=matchMedia("(max-width:760px)");const set=o=>{tg.setAttribute("aria-expanded",o);body.hidden=!o};set(!mq.matches);tg.addEventListener("click",()=>set(body.hidden))}
 setPlay(playing);select(0,true);
 return {select,stage:S};
}
