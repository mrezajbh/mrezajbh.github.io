// Illustrative procedural 3D models for project pages without CAD (not to scale). Bundled by esbuild into assets/js/proc3d.js (see README).
// All geometry is procedural and illustrative (not to scale, not a reproduction of real equipment).
import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {CSS2DRenderer,CSS2DObject} from "three/addons/renderers/CSS2DRenderer.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {EffectComposer} from "three/addons/postprocessing/EffectComposer.js";
import {RenderPass} from "three/addons/postprocessing/RenderPass.js";
import {UnrealBloomPass} from "three/addons/postprocessing/UnrealBloomPass.js";
import {OutputPass} from "three/addons/postprocessing/OutputPass.js";

// Component descriptions use only facts from MJ's resume.
export const COMPONENTS={
 dbd:{name:"DBD plasma reactor",theme:"plasma",color:0xff7a3d,css:"#ff7a3d",
  text:"Dielectric barrier discharge (DBD) plasma reactors, operated in the Power-to-X Lab at CIM, SDU Energy Systems, and imaged with cold neutrons at the Paul Scherrer Institute.",link:"projects.html?theme=plasma"},
 mw:{name:"Microwave plasma torch",theme:"plasma",color:0xffa14a,css:"#ffa14a",
  text:"Microwave plasma: a dual-injection microwave plasma reactor for CO₂-to-syngas and green methanol precursors, funded by the SDU Climate Cluster.",link:"project.html?id=microwave-plasma-reactor"},
 pem:{name:"PEM electrolyzer stack",theme:"h2",color:0x4ea3ff,css:"#4ea3ff",
  text:"PEM electrolysis and fuel cells: electrolyzer and crossover models, and ML-optimized CeO2–TiC/Nafion PEMFC membranes.",link:"projects.html?theme=h2"},
 col:{name:"CO₂ capture column",theme:"co2",color:0x2fd3c4,css:"#2fd3c4",
  text:"CO₂ capture and utilization: amine solubility, adsorbent and capture-cost models, and electrified CO₂-to-CO conversion.",link:"projects.html?theme=co2"}
};

const CAD=0x5fd4e8;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

function webglOK(){try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch{return false}}

export function mountScene(host,opts={}){
 const {focus=null,mini=false,hud=null}=opts;
 if(!webglOK()){host.classList.add("noscene");return null}

 /* renderer */
 const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(devicePixelRatio,mini?1.5:1.75));
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.shadowMap.enabled=!mini;renderer.shadowMap.type=THREE.PCFShadowMap;
 host.prepend(renderer.domElement);
 renderer.domElement.setAttribute("aria-hidden","true");

 const labels=new CSS2DRenderer();
 Object.assign(labels.domElement.style,{position:"absolute",inset:"0",pointerEvents:"none"});
 host.appendChild(labels.domElement);

 const scene=new THREE.Scene();
 scene.background=new THREE.Color(0x070b10);
 scene.fog=new THREE.Fog(0x070b10,mini?9:14,mini?20:34);
 const pmrem=new THREE.PMREMGenerator(renderer);
 scene.environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture;
 scene.environmentIntensity=0.55;

 const camera=new THREE.PerspectiveCamera(mini?32:34,1,0.05,100);
 const controls=new OrbitControls(camera,renderer.domElement);
 controls.enableDamping=true;controls.dampingFactor=0.06;
 controls.minDistance=mini?2.2:3;controls.maxDistance=mini?9:18;
 controls.maxPolarAngle=Math.PI*0.48;controls.enablePan=!mini;
 controls.autoRotate=!reduce;controls.autoRotateSpeed=mini?0.9:0.45;
 if(!mini)controls.enableZoom=matchMedia("(pointer:fine)").matches; // keep page scroll on touch

 /* lights */
 scene.add(new THREE.HemisphereLight(0x9fd8ff,0x0a0f14,0.55));
 const key=new THREE.DirectionalLight(0xffffff,1.5);key.position.set(5,9,4);key.castShadow=true;
 key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-8,right:8,top:8,bottom:-8});key.shadow.bias=-0.0005;scene.add(key);
 const rim=new THREE.DirectionalLight(CAD,0.9);rim.position.set(-6,3,-6);scene.add(rim);

 /* shared materials */
 const T={value:0};
 const steel=new THREE.MeshStandardMaterial({color:0x9aa7b2,metalness:0.85,roughness:0.32});
 const darkSteel=new THREE.MeshStandardMaterial({color:0x2a343d,metalness:0.7,roughness:0.45});
 const paint=c=>new THREE.MeshStandardMaterial({color:c,metalness:0.35,roughness:0.5});
 const glass=new THREE.MeshPhysicalMaterial({color:0xcfefff,metalness:0,roughness:0.05,transmission:0.92,thickness:0.08,ior:1.46,transparent:true,opacity:0.55,depthWrite:false});
 const copper=new THREE.MeshStandardMaterial({color:0xc87533,metalness:0.9,roughness:0.3});
 const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});

 /* blueprint floor: shader grid with radial fade */
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{c:{value:new THREE.Color(CAD)},fogC:{value:new THREE.Color(0x070b10)}},
  vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:`uniform vec3 c;varying vec3 w;float g(vec2 p,float s){vec2 q=abs(fract(p/s-.5)-.5)/fwidth(p/s);return 1.-min(min(q.x,q.y),1.);}
  void main(){float d=length(w.xz);float f=smoothstep(16.,2.,d);float a=g(w.xz,.5)*.18+g(w.xz,2.5)*.4;gl_FragColor=vec4(c,a*f);}`}));
 floor.rotation.x=-Math.PI/2;floor.position.y=-0.001;scene.add(floor);
 const shadowCatcher=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:0.45}));
 shadowCatcher.rotation.x=-Math.PI/2;shadowCatcher.receiveShadow=true;scene.add(shadowCatcher);

 /* helpers: every mesh gets CAD edge lines; parts store explode offsets */
 const edgeMats=[];
 function part(group,geo,mat,pos=[0,0,0],rot=[0,0,0],explode=[0,0,0],edges=true){
  const m=new THREE.Mesh(geo,mat);m.position.set(...pos);m.rotation.set(...rot);m.castShadow=!mini;m.receiveShadow=!mini;
  if(edges&&mat.blending!==THREE.AdditiveBlending){const em=new THREE.LineBasicMaterial({color:CAD,transparent:true,opacity:0.22});edgeMats.push(em);m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,28),em))}
  m.userData.home=m.position.clone();m.userData.ex=new THREE.Vector3(...explode);
  group.add(m);return m;
 }
 const comps={};
 function comp(k,pos){const g=new THREE.Group();g.position.set(...pos);g.userData.key=k;scene.add(g);comps[k]={group:g,anim:[],edgeMats:[]};return g}

 /* ---------- DBD coaxial reactor (horizontal) ---------- */
 {const g=comp("dbd",[-2.4,0,0.9]);const L=2.4,y=0.95;
  for(const x of[-0.85,0.85]){part(g,new THREE.BoxGeometry(0.12,y-0.12,0.5),darkSteel,[x,(y-0.12)/2,0],[0,0,0],[0,-0.35,0]);part(g,new THREE.BoxGeometry(0.5,0.06,0.6),darkSteel,[x,0.03,0],[0,0,0],[0,-0.45,0])}
  part(g,new THREE.CylinderGeometry(0.26,0.26,L,48,1,true),glass,[0,y,0],[0,0,Math.PI/2],[0,0.55,0],false);
  part(g,new THREE.CylinderGeometry(0.275,0.275,L*0.62,32,1,true),new THREE.MeshStandardMaterial({color:0xb7c4cf,metalness:0.9,roughness:0.4,wireframe:true}),[0,y,0],[0,0,Math.PI/2],[0,0.95,0],false);
  part(g,new THREE.CylinderGeometry(0.06,0.06,L+0.5,24),steel,[0,y,0],[0,0,Math.PI/2],[0,0,0]);
  for(const s of[-1,1]){part(g,new THREE.CylinderGeometry(0.36,0.36,0.14,40),steel,[s*(L/2+0.05),y,0],[0,0,Math.PI/2],[s*0.7,0,0]);
   part(g,new THREE.CylinderGeometry(0.06,0.06,0.5,16),steel,[s*(L/2+0.05),y+0.4,0],[0,0,0],[s*0.7,0.3,0])}
  part(g,new THREE.TorusGeometry(0.18,0.025,10,40,Math.PI),copper,[0,y+0.3,0],[0,Math.PI/2,0],[0,1.2,0]);
  // micro-discharge filaments in the gap
  const N=90,pos=new Float32Array(N*6),colr=new Float32Array(N*6);
  const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));geo.setAttribute("color",new THREE.BufferAttribute(colr,3));
  const fil=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
  fil.position.y=y;fil.userData.home=fil.position.clone();fil.userData.ex=new THREE.Vector3(0,0.55,0);g.add(fil);
  const haze=part(g,new THREE.CylinderGeometry(0.2,0.2,L*0.6,32,1,true),glow(0x9b7bff,0.10),[0,y,0],[0,0,Math.PI/2],[0,0.55,0],false);
  const pl=new THREE.PointLight(0xb08cff,2.5,3);pl.position.set(0,y,0);g.add(pl);
  const c=new THREE.Color();
  comps.dbd.anim.push(t=>{for(let i=0;i<N;i++){const a=Math.random()*Math.PI*2,x=(Math.random()-.5)*L*0.6,r0=0.07,r1=0.25,j=i*6;
    pos[j]=x;pos[j+1]=Math.cos(a)*r0;pos[j+2]=Math.sin(a)*r0;pos[j+3]=x+(Math.random()-.5)*0.03;pos[j+4]=Math.cos(a)*r1;pos[j+5]=Math.sin(a)*r1;
    const on=Math.random()<0.55?Math.random():0;c.setRGB(0.75*on+0.25*on,0.6*on,1.4*on);colr.set([c.r*1.6,c.g*1.6,c.b*1.6,c.r,c.g,c.b],j)}
   geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;
   haze.material.opacity=0.08+Math.random()*0.05;pl.intensity=2+Math.random()*1.4});
 }

 /* ---------- Microwave plasma torch ---------- */
 {const g=comp("mw",[0.5,0,-1.5]);const wy=1.1;
  part(g,new THREE.BoxGeometry(2.4,0.34,0.7),paint(0x9aa3ad),[-0.5,wy,0],[0,0,0],[-0.6,0,0]);
  part(g,new THREE.BoxGeometry(0.7,0.7,0.7),paint(0x39434d),[-1.9,wy,0],[0,0,0],[-1.2,0,0]);
  part(g,new THREE.BoxGeometry(0.5,0.12,0.5),darkSteel,[-1.9,wy+0.41,0],[0,0,0],[-1.2,0.3,0]);
  for(const x of[-1.2,-0.9,-0.6])part(g,new THREE.CylinderGeometry(0.05,0.05,0.35,16),steel,[x,wy+0.34,0],[0,0,0],[0,0.4,0]);
  part(g,new THREE.BoxGeometry(0.2,0.34,0.7),darkSteel,[0.8,wy,0],[0,0,0],[0.5,0,0]);
  part(g,new THREE.CylinderGeometry(0.13,0.13,2.1,40,1,true),glass,[0,wy+0.1,0],[0,0,0],[0,0.9,0],false);
  for(const s of[-1,1])part(g,new THREE.CylinderGeometry(0.2,0.2,0.12,32),steel,[0,wy+s*0.95+0.1,0],[0,0,0],[0,s*1.1+0.9,0]);
  for(const a of[0,Math.PI])part(g,new THREE.CylinderGeometry(0.035,0.035,0.45,12),copper,[Math.cos(a)*0.2,wy+1.15,Math.sin(a)*0.2],[0,0,Math.PI/2],[0,1.4,0]);
  for(const x of[-1.5,0.5])part(g,new THREE.BoxGeometry(0.12,wy-0.17,0.12),darkSteel,[x,(wy-0.17)/2,0],[0,0,0],[0,-0.4,0]);
  const plumeMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,uniforms:{t:T},
   vertexShader:`varying vec3 n;varying vec3 v;varying float h;uniform float t;void main(){h=position.y;vec3 p=position;p.xz*=1.+.12*sin(t*9.+position.y*14.);vec4 mv=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`varying vec3 n;varying vec3 v;varying float h;uniform float t;void main(){float f=pow(1.-abs(dot(n,v)),1.6);float core=pow(abs(dot(n,v)),3.);vec3 c=mix(vec3(1.,.42,.12),vec3(1.,.92,.75),core);float fl=.85+.15*sin(t*31.+h*40.);gl_FragColor=vec4(c*(f*.9+core*1.6)*fl,1.);}`});
  const plume=part(g,new THREE.SphereGeometry(0.1,32,24),plumeMat,[0,wy+0.35,0],[0,0,0],[0,0.9,0],false);plume.scale.set(1,4.2,1);
  const pl=new THREE.PointLight(0xff8a4c,3,4);pl.position.set(0,wy+0.4,0);g.add(pl);
  comps.mw.anim.push(t=>{pl.intensity=2.6+Math.sin(t*23)*0.4+Math.random()*0.5;plume.scale.y=4.2+Math.sin(t*7)*0.25});
 }

 /* ---------- PEM electrolyzer stack ---------- */
 {const g=comp("pem",[2.7,0,0.9]);const y=0.75,n=16;
  for(const s of[-1,1])part(g,new THREE.BoxGeometry(0.16,1.05,1.05),paint(0x2d5e9e),[s*0.78,y,0],[0,0,0],[s*0.9,0,0]);
  for(let i=0;i<n;i++){const x=-0.66+i*(1.32/(n-1));part(g,new THREE.BoxGeometry(0.05,0.92,0.92),i%2?paint(0x1b2530):steel,[x,y,0],[0,0,0],[(x)*1.6,0,0],i%4===0)}
  for(const[yy,zz]of[[0.42,0.42],[0.42,-0.42],[-0.42,0.42],[-0.42,-0.42]])part(g,new THREE.CylinderGeometry(0.03,0.03,1.85,12),steel,[0,y+yy,zz],[0,0,Math.PI/2],[0,yy*0.8,zz*0.8]);
  const ports=[[0.25,0xffffff],[-0.25,0x9fd3ff]];
  for(const[z]of ports)part(g,new THREE.CylinderGeometry(0.06,0.06,0.5,16),steel,[0.95,y+0.7,z],[0,0,0],[1.2,0.6,0]);
  part(g,new THREE.BoxGeometry(1.9,0.18,1.3),darkSteel,[0,0.09,0],[0,0,0],[0,-0.4,0]);
  // rising gas bubbles above the ports (H2 / O2)
  const B=120,bp=new Float32Array(B*3),seed=new Float32Array(B);for(let i=0;i<B;i++)seed[i]=Math.random();
  const bg=new THREE.BufferGeometry();bg.setAttribute("position",new THREE.BufferAttribute(bp,3));
  const bubbles=new THREE.Points(bg,new THREE.PointsMaterial({color:0xbfe3ff,size:0.035,transparent:true,opacity:0.8,depthWrite:false,blending:THREE.AdditiveBlending}));
  bubbles.userData.home=new THREE.Vector3();bubbles.userData.ex=new THREE.Vector3(1.2,0.6,0);g.add(bubbles);
  comps.pem.anim.push(t=>{for(let i=0;i<B;i++){const s=seed[i],ph=(t*0.35+s)%1,z=i%2?0.25:-0.25;bp[i*3]=0.95+Math.sin(t*3+s*30)*0.04*ph;bp[i*3+1]=y+0.95+ph*1.3;bp[i*3+2]=z+Math.cos(t*2+s*20)*0.04*ph}bg.attributes.position.needsUpdate=true});
 }

 /* ---------- CO2 capture column ---------- */
 {const g=comp("col",[-0.9,0,-3.4]);const H=2.9;
  part(g,new THREE.CylinderGeometry(0.42,0.42,H,48),paint(0x2a8f88),[0,H/2+0.15,0],[0,0,0],[0,0,0]);
  part(g,new THREE.SphereGeometry(0.42,48,16,0,Math.PI*2,0,Math.PI/2),paint(0x2a8f88),[0,H+0.15,0],[0,0,0],[0,0.8,0]);
  for(const yy of[0.9,1.9,2.7])part(g,new THREE.TorusGeometry(0.43,0.03,8,48),steel,[0,yy,0],[Math.PI/2,0,0],[0,0,0]);
  part(g,new THREE.CylinderGeometry(0.16,0.16,0.42,24,1,true),glass,[0,1.4,0.36],[Math.PI/2,0,0],[0,0,0.6],false);
  part(g,new THREE.CylinderGeometry(0.06,0.06,0.6,16),steel,[0,H+0.85,0],[0,0,0],[0,1.2,0]);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;part(g,new THREE.CylinderGeometry(0.04,0.05,0.5,10),darkSteel,[Math.cos(a)*0.38,0.12,Math.sin(a)*0.38],[0,0,0],[Math.cos(a)*0.3,-0.3,Math.sin(a)*0.3])}
  // ladder
  for(const s of[-1,1])part(g,new THREE.CylinderGeometry(0.015,0.015,H-0.3,6),steel,[0.5,H/2+0.2,s*0.13],[0,0,0],[0.5,0,0],false);
  for(let i=0;i<12;i++)part(g,new THREE.CylinderGeometry(0.012,0.012,0.26,6),steel,[0.5,0.5+i*0.22,0],[Math.PI/2,0,0],[0.5,0,0],false);
 }

 /* ---------- process piping with animated flow (orthogonal runs with elbow joints) ---------- */
 const flowMat=c=>new THREE.ShaderMaterial({uniforms:{t:T,c:{value:new THREE.Color(c)}},toneMapped:false,
  vertexShader:`varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float t;uniform vec3 c;varying vec2 u;varying vec3 n;void main(){float s=smoothstep(.93,.97,fract(u.x*u.y*0.+u.x*LEN-t*.9));float l=.45+.55*max(n.y,0.)+.2*max(n.x,0.);vec3 b=vec3(.2,.25,.3)*l;gl_FragColor=vec4(mix(b,c*2.4,s),1.);}`});
 const pipes=new THREE.Group();scene.add(pipes);
 const elbow=new THREE.SphereGeometry(0.062,16,12);
 function pipe(pts,c){const path=new THREE.CurvePath();const V=pts.map(p=>new THREE.Vector3(...p));let len=0;
  for(let i=0;i<V.length-1;i++){path.add(new THREE.LineCurve3(V[i],V[i+1]));len+=V[i].distanceTo(V[i+1])}
  const m=flowMat(c);m.fragmentShader=m.fragmentShader.replace("LEN",(len*2.2).toFixed(1));
  const mesh=new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(40,Math.round(len*30)),0.045,12),m);mesh.castShadow=!mini;pipes.add(mesh);
  for(const v of V.slice(1,-1)){const j=new THREE.Mesh(elbow,steel);j.position.copy(v);pipes.add(j)}}
 if(!mini){
  pipe([[3.65,1.72,1.15],[3.65,2.05,1.15],[3.65,2.05,2.15],[-3.95,2.05,2.15],[-3.95,0.95,2.15],[-3.95,0.95,0.9],[-3.78,0.95,0.9]],0x4ea3ff); // H2 to DBD inlet
  pipe([[-1.02,0.95,0.9],[-0.55,0.95,0.9],[-0.55,0.32,0.9],[-0.55,0.32,-1.5],[0.25,0.32,-1.5]],0xff7a3d);  // DBD outlet to torch
  pipe([[-0.9,3.95,-3.4],[-0.9,4.15,-3.4],[0.5,4.15,-3.4],[0.5,4.15,-1.5],[0.5,2.3,-1.5]],0x2fd3c4);  // CO2 to microwave torch
  pipe([[-0.45,0.4,-3.4],[2.7,0.4,-3.4],[2.7,0.4,0.22]],0x2fd3c4);
 }

 /* labels */
 for(const[k,c]of Object.entries(comps)){const d=document.createElement("div");d.className="label3d";d.style.setProperty("--c",COMPONENTS[k].css);d.textContent=COMPONENTS[k].name;
  const o=new CSS2DObject(d);const b=new THREE.Box3().setFromObject(c.group);o.position.set(0,b.max.y-c.group.position.y+0.35,0);c.group.add(o);c.label=d;
  c.center=b.getCenter(new THREE.Vector3());c.size=b.getSize(new THREE.Vector3()).length();
  c.group.traverse(o=>{if(o.isLineSegments&&o.material.color&&!o.material.vertexColors)c.edgeMats.push(o.material)})}

 /* mini mode: show only the focus component */
 if(mini&&focus&&comps[focus]){for(const[k,c]of Object.entries(comps))c.group.visible=k===focus;comps[focus].group.position.set(0,0,0);
  const b=new THREE.Box3().setFromObject(comps[focus].group);comps[focus].center=b.getCenter(new THREE.Vector3());comps[focus].size=b.getSize(new THREE.Vector3()).length();comps[focus].label.style.display="none"}

 /* camera framing */
 const homeTarget=new THREE.Vector3(-1.4,1.1,-0.6);
 const homeCam=()=>{const a=host.clientWidth/Math.max(1,host.clientHeight);const d=a<0.8?20:a<1.2?16:14;return new THREE.Vector3(d*0.62,d*0.42,d*0.72)};
 function frameMini(){const c=comps[focus];const d=c.size*1.25+1;camera.position.copy(c.center).add(new THREE.Vector3(d*0.7,d*0.45,d*0.8));controls.target.copy(c.center)}
 if(mini&&comps[focus])frameMini();else{camera.position.copy(homeCam()).multiplyScalar(reduce?1:1.6);controls.target.copy(homeTarget)}

 /* camera tween */
 let tw=null;
 function flyTo(pos,target,dur=1.1){if(reduce){camera.position.copy(pos);controls.target.copy(target);return}tw={p0:camera.position.clone(),t0:controls.target.clone(),p1:pos,t1:target,s:performance.now(),d:dur*1000}}
 const ease=x=>1-Math.pow(1-x,3);
 if(!mini&&!reduce)flyTo(homeCam(),homeTarget,2.4);

 /* modes: explode and x-ray */
 let explode=0,explodeTo=0,xray=false;
 const allParts=[];scene.traverse(o=>{if(o.userData.ex)allParts.push(o)});
 if(!reduce&&!mini){explode=1.6}// intro: parts assemble
 function setXray(on){xray=on;scene.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial&&!o.material.wireframe){o.material.transparent=on||o.material===glass;o.material.opacity=on?0.12:(o.material===glass?0.55:1);o.material.depthWrite=!on;o.material.needsUpdate=true}});
  for(const m of edgeMats){m.opacity=on?0.85:0.22}}

 /* hover and select */
 const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();let hovered=null,selected=null,lastMove=0;
 const pickables=Object.values(comps).map(c=>c.group);
 function pick(ev){const r=renderer.domElement.getBoundingClientRect();ptr.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);ray.setFromCamera(ptr,camera);
  const hit=ray.intersectObjects(pickables,true).find(h=>h.object.visible);let o=hit?.object;while(o&&!o.userData.key)o=o.parent;return o?.userData.key||null}
 function highlight(){for(const[k,c]of Object.entries(comps)){const on=k===hovered||k===selected;c.label.classList.toggle("on",on||(mini?false:false));
  for(const m of c.edgeMats){m.color.setHex(on?COMPONENTS[k].color:CAD);m.opacity=on?0.9:(xray?0.85:0.22)}}
  renderer.domElement.style.cursor=hovered?"pointer":""}
 const api={};
 api.select=k=>{selected=k;highlight();controls.autoRotate=!reduce&&!k;
  if(k){const c=comps[k];const dir=camera.position.clone().sub(controls.target).normalize();const d=Math.max(5.6,c.size*2);
   const wc=new THREE.Box3().setFromObject(c.group).getCenter(new THREE.Vector3());const right=new THREE.Vector3().crossVectors(dir,new THREE.Vector3(0,1,0)).normalize();
   const wide=host.clientWidth>760;const tgt=wc.clone().addScaledVector(right,wide?d*0.07:0);flyTo(tgt.clone().add(dir.multiplyScalar(d)).setY(tgt.y+d*0.38),tgt)}
  else flyTo(homeCam(),homeTarget);
  opts.onSelect?.(k)};
 api.reset=()=>{api.select(null);explodeTo=0;setXray(false);opts.onMode?.({explode:false,xray:false})};
 api.explode=on=>{explodeTo=on?1:0};
 api.xray=on=>setXray(on);
 if(!mini){
  renderer.domElement.addEventListener("pointermove",ev=>{const n=performance.now();if(n-lastMove<40)return;lastMove=n;const k=pick(ev);if(k!==hovered){hovered=k;highlight()}});
  renderer.domElement.addEventListener("pointerleave",()=>{hovered=null;highlight()});
  let down=null;renderer.domElement.addEventListener("pointerdown",ev=>{down=[ev.clientX,ev.clientY]});
  renderer.domElement.addEventListener("pointerup",ev=>{if(!down||Math.hypot(ev.clientX-down[0],ev.clientY-down[1])>6)return;const k=pick(ev);if(k||selected)api.select(k&&k!==selected?k:null)});
  controls.addEventListener("start",()=>{tw=null});
 }

 /* resize, visibility, loop */
 let composer=null;
 composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));
 const bloom=new UnrealBloomPass(new THREE.Vector2(256,256),0.85,0.55,0.82);composer.addPass(bloom);composer.addPass(new OutputPass());
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);labels.setSize(w,h);composer.setSize(w,h);bloom.resolution.set(w/2,h/2);camera.aspect=w/h;camera.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(host);resize();
 let visible=true;new IntersectionObserver(([en])=>{visible=en.isIntersecting}).observe(host);
 let last=performance.now(),frame=0;
 renderer.setAnimationLoop(()=>{
  if(!visible||document.hidden)return;
  const now=performance.now(),dt=Math.min((now-last)/1000,0.05);last=now;T.value+=dt;frame++;
  if(tw){const k=Math.min(1,(performance.now()-tw.s)/tw.d),e=ease(k);camera.position.lerpVectors(tw.p0,tw.p1,e);controls.target.lerpVectors(tw.t0,tw.t1,e);if(k>=1)tw=null}
  if(Math.abs(explode-explodeTo)>0.001){explode+=(explodeTo-explode)*(reduce?1:Math.min(1,dt*(explode>1?1.6:4)));for(const o of allParts)o.position.copy(o.userData.home).addScaledVector(o.userData.ex,explode)}
  if(!reduce||frame%6===0)for(const c of Object.values(comps))if(c.group.visible)for(const f of c.anim)f(T.value);
  controls.update();composer.render();labels.render(scene,camera);
 });
 return api;
}

/* HUD wiring for the home page */
export function mountHome(host,hud){
 let api;
 const info=hud.querySelector(".info"),list=hud.querySelector("ul"),tools=hud.querySelector(".tools");
 list.innerHTML=Object.entries(COMPONENTS).map(([k,c],i)=>`<li><button type="button" data-k="${k}" aria-pressed="false" style="--c:${c.css}"><i></i>${c.name}<small>0${i+1}</small></button></li>`).join("");
 const show=k=>{list.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
  if(!k){info.hidden=true;return}const c=COMPONENTS[k];info.hidden=false;
  info.innerHTML=`<h3></h3><p></p><a></a>`;info.querySelector("h3").textContent=c.name;info.querySelector("p").textContent=c.text;const a=info.querySelector("a");a.href=c.link;a.textContent="See related work →"};
 api=mountScene(host,{hud,onSelect:show});
 if(!api)return;
 list.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b)api.select(b.getAttribute("aria-pressed")==="true"?null:b.dataset.k)});
 tools.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const m=b.dataset.m;
  if(m==="reset"){api.reset();tools.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"));return}
  const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);api[m](on)});
 const tg=hud.querySelector(".toggle"),body=hud.querySelector(".body");
 if(tg){const mq=matchMedia("(max-width:760px)");const set=o=>{tg.setAttribute("aria-expanded",o);body.hidden=!o};set(!mq.matches);tg.addEventListener("click",()=>set(body.hidden))}
}
