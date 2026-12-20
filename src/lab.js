// Home page 3D lab: MJ's research shown as six lab units on a plant platform (site.js) in a Power-to-X landscape (world.js),
// with six concept stops: 07 farm, 08 water treatment, 09 catalyst design, 10 wind, solar and wave power, 11 fuel terminal
// and 12, an overview of the whole site with its power, water, gas and product lines.
// Bundled by esbuild into assets/js/lab.js (see README).
// Units 01 and 02 load MJ's own CAD, converted from the original STEP files; 09 draws the catalyst bed and ring
// pellet with the dimensions in that CAD. Electrodes, plasma glow, waveguide run and generator are illustrative,
// like units 03-06, which are procedural models, and the platform, yard and landscape (not to scale, not real equipment).
import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {CSS2DRenderer,CSS2DObject} from "three/addons/renderers/CSS2DRenderer.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/addons/libs/meshopt_decoder.module.js";
import {EffectComposer} from "three/addons/postprocessing/EffectComposer.js";
import {RenderPass} from "three/addons/postprocessing/RenderPass.js";
import {GTAOPass} from "three/addons/postprocessing/GTAOPass.js";
import {UnrealBloomPass} from "three/addons/postprocessing/UnrealBloomPass.js";
import {OutputPass} from "three/addons/postprocessing/OutputPass.js";
import {buildWorld} from "./world.js";
import {buildPlatform} from "./site.js";

/* Stops that have a calculator in the process bench (src/bench): stop key -> bench unit. */
const BENCH={dbd:"dbd",mw:"mw",pem:"pem",col:"cc",hx:"mw",farm:"dbd",power:"plant",fuel:"plant",site:"plant"};
/* Unit texts: facts only from the site data (CV, projects, code), the design files, cited papers and stoichiometry. */
export const UNITS=[
 {k:"dbd",n:"DBD plasma reactor",c:"#ff7a3d",kick:"Plasma · SDU and PSI",
  t:"Operates dielectric barrier discharge (DBD) plasma reactors in the Power-to-X Lab at CIM, SDU Energy Systems, and ran neutron-imaging experiments on a plasma DBD reactor at the ICON beamline, Paul Scherrer Institute. At Shiraz University: non-thermal plasma (DBD) CO2 splitting experiments.",
  m:"CAD: quartz tube and GL14 ports from my tubular DBD design. Electrodes and discharge are illustrative.",
  links:[["Open the CAD","design-tubular-dbd.html"],["Neutron imaging","project-neutron-imaging-psi.html"]]},
 {k:"mw",n:"Microwave plasma reactor",c:"#ffb347",kick:"Plasma · reactor design",
  t:"Project: dual-injection microwave plasma reactor for CO₂-to-syngas and green methanol precursors. The CAD shows my three-pass microwave catalytic reactor concept: up through a quartz microwave plasma tube, down through a sealed annular catalyst bed, then up a counter-currently cooled outer annulus.",
  m:"CAD: three-pass microwave reactor, rev 2.0 (catalyst pellets left out). Waveguide run, generator and plasma glow are illustrative.",
  links:[["Open the CAD","design-three-pass-mw.html"],["Project","project-microwave-plasma-reactor.html"]]},
 {k:"pem",n:"PEM electrolyzer stack",c:"#4ea3ff",kick:"Hydrogen · models",
  t:"PEM water electrolysis: an electrolyzer model with adaptive mesh refinement and a Jacobian-free Newton–Krylov solver (Python), a hydrogen and oxygen crossover and supersaturation model for the membrane (Julia), and MLP and LSTM models trained on a 5,000-point simulated electrolyzer dataset. At Koç University: an AI-based safety model for electrolysis systems.",
  m:"Illustrative model, not to scale.",
  links:[["Hydrogen work","research.html#h2"]]},
 {k:"tank",n:"Hydrogen storage tank",c:"#9fd0ff",kick:"Hydrogen safety · Koç University",
  t:"Python consequence model for hydrogen-vessel ruptures: fireball size and duration, thermal-radiation footprint, blast-wave decay and fragment trajectories. Developed in a doctoral position at Koç University, in the ProSafe Doctoral Network for Improved Process Safety.",
  m:"Illustrative model, not to scale.",
  links:[["Project","project-hydrogen-tank-explosion.html"]]},
 {k:"col",n:"CO₂ capture column",c:"#2fd3c4",kick:"CO₂ capture · models",
  t:"Physics-informed machine learning for CO₂ capture in amines, validated leave-one-DOI-out on the ccs-98 amine benchmark (98 molecules); an equilibrium model of CO₂ solubility in MDEA/PZ blends; and a CO₂ capture cost calculator with sensitivity analysis.",
  m:"Illustrative model, not to scale. X-ray shows the packed beds.",
  links:[["Project","project-pinn-co2-amines.html"],["CO₂ work","research.html#co2"]]},
 {k:"hx",n:"Heat-recovery exchanger",c:"#a08bff",kick:"Process and techno-economics",
  t:"Rapid cooling and heat recovery for electrified CO₂-to-CO conversion at SDU-CIM, and energy, exergy, economic and environmental (4E) assessments, including a plasma CO₂-to-methanol cogeneration system with heat recovery. Code: the aspen-energy-exergy Python package for Aspen Plus results.",
  m:"Illustrative shell-and-tube model. X-ray shows the tube bundle.",
  links:[["Project","project-co2-to-co-heat-recovery.html"],["aspen-energy-exergy","project-aspen-energy-exergy.html"]]},
 {k:"farm",n:"Electrified farm",sn:"Farm",c:"#7bd88f",kick:"Concept · agriculture",station:true,
  t:"My paper on a geothermal-driven polygeneration system combines PEM electrolysis with non-thermal plasma ammonia synthesis (baseline levelized cost of ammonia about 7.6 $/kg). Plasma nitrogen fixation is reviewed by Patil et al. (2015), and plasma-activated water for food and agriculture by Thirumdas et al. (2018). A hydrogen fuel cell (H₂ + ½O₂ → H₂O) has water as its only product: 18.015 / 2.016 = 8.94 kg of water per kg of H₂.",
  m:"Concept scene, illustrative and not to scale: greenhouses with grow lights, a plasma unit, an ammonia tank and a fuel-cell tractor.",
  links:[["Ammonia paper","project-geothermal-plasma-ammonia.html"],["Patil 2015","https://doi.org/10.1016/j.cattod.2015.05.005"],["Thirumdas 2018","https://doi.org/10.1016/j.tifs.2018.05.007"],["PEM fuel cell paper","project-pemfc-ceo2-tic.html"]]},
 {k:"water",n:"Plasma water treatment",sn:"Water plant",c:"#ff8fd0",kick:"Concept · water",station:true,
  t:"Plasma in contact with water makes reactive species that attack contaminants and can mineralize them. Foster (2017) sees a role for plasma in removing micropollutants from drinking water and from wastewater meant for reuse; reviews by Locke et al. (2006) and Jiang et al. (2014). Water electrolysis consumes water: by stoichiometry (H₂O → H₂ + ½O₂), at least 18.015 / 2.016 = 8.94 kg per kg of H₂.",
  m:"Concept scene, illustrative and not to scale: clarifier, plasma treatment tower and clean-water tank.",
  links:[["Foster 2017","https://doi.org/10.1063/1.4977921"],["Locke 2006","https://doi.org/10.1021/ie050981u"],["Jiang 2014","https://doi.org/10.1016/j.cej.2013.09.090"]]},
 {k:"cat",n:"Catalyst bed design",sn:"Catalyst",c:"#5fe8d0",kick:"Catalysis · electrified reactor",
  t:"From my three-pass microwave reactor CAD: a sealed annular catalyst bed (effective radii 40–63 mm, 23 mm radial thickness, 196 mm high) filled with ring pellets (as drawn: 7.2 mm outer diameter, about 2.9 mm bore, 8.0 mm long), held by retainers with 72 × Ø7.5 mm holes; design void fraction 0.42. The 2020 plasma catalysis roadmap (Bogaerts et al.) names the key challenge: cost-effective, highly active and stable catalysts made for the plasma environment. An electrical heating scheme for a metal tube reactor makes heating and catalyst use more uniform (Wismann et al. 2019).",
  m:"Hologram: bed and pellet shapes from my CAD, enlarged. Fewer pellets are drawn than the bed holds.",
  links:[["Open the CAD","design-three-pass-mw.html"],["Roadmap 2020","https://doi.org/10.1088/1361-6463/ab9048"],["Wismann 2019","https://doi.org/10.1126/science.aaw8775"]]},
 {k:"power",n:"Wind, solar and wave power",sn:"Green power",c:"#f5d547",kick:"Concept · renewable power",station:true,
  t:"Electricity from onshore and offshore wind, solar fields and wave energy converters runs along the teal lines to the site substation, and from there in the floor trench to the electrolyzer and the plasma reactors. By the standard enthalpy of formation of liquid water, −285.83 kJ/mol (CODATA value in the NIST Chemistry WebBook), splitting water into hydrogen and oxygen takes up 285.83 / 2.016 = 141.8 MJ, or 39.4 kWh, per kg of H₂. Making chemicals with electricity is discussed by Van Geem, Galvita and Marin (2019).",
  m:"Illustrative, not to scale: turbines, offshore substation, solar tables, buoys and attenuators are simplified.",
  links:[["Van Geem 2019","https://doi.org/10.1126/science.aax5179"],["NIST WebBook: water","https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2"],["Research","research.html"]]},
 {k:"fuel",n:"Fuels and chemicals",sn:"Fuel terminal",c:"#ffb347",kick:"Concept · Power-to-X products",station:true,
  t:"Where the products leave the site: storage tanks and a loading bay. My 4E paper assesses a non-thermal plasma reverse water gas shift reactor with heat recovery, integrated in a cogeneration system that makes 0.27 kg/s of methanol, and my microwave reactor project targets CO₂-to-syngas and green methanol precursors. By stoichiometry (CO₂ + 3H₂ → CH₃OH + H₂O), one kg of methanol takes at least 44.009 / 32.042 = 1.37 kg of CO₂ and 6.048 / 32.042 = 0.19 kg of H₂. Ammonia (N₂ + 3H₂ → 2NH₃) takes 6.048 / 34.062 = 0.18 kg of H₂ per kg.",
  m:"Concept scene, illustrative and not to scale: three storage tanks in a bund, a loading bay and a tanker truck.",
  links:[["Methanol paper","project-plasma-co2-methanol.html"],["Microwave reactor","project-microwave-plasma-reactor.html"],["Ammonia paper","project-geothermal-plasma-ammonia.html"]]},
 {k:"site",n:"Integrated plant site",sn:"Plant site",c:"#e8ecef",kick:"Concept · integration",station:true,
  t:"How the scene ties the technology to its resources and uses: each line colour is one flow. Power-to-X demonstration projects in Europe are reviewed by Wulf, Zapp and Schreiber (2020).",
  legend:[["#34e0d0","Electricity","from wind, solar and wave power to the substation, then to the electrolyzer and the plasma reactors"],
   ["#4ea3ff","Water","from the treatment plant to the water intake, the electrolyzer and the heat exchanger, and to the farm"],
   ["#b9dcff","Hydrogen","from the electrolyzer to the storage tank"],
   ["#e8ecef","CO₂","from the capture column to the microwave reactor"],
   ["#ffb347","Products","from the plasma reactors to the fuel terminal"],
   ["#4fd67a","Ammonia","from storage to the farm"]],
  m:"Concept scene, illustrative and not to scale. Not a real plant layout.",
  links:[["Wulf 2020","https://doi.org/10.3389/fenrg.2020.00191"],["Research","research.html"]]}
];

const BG=0x070b10,CAD=0x5fd4e8,ACC=0xff8a4c,EDGE=0x0b1319;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(pointer:fine)").matches;
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const UP=V(0,1,0);
const AZ=0.72; // azimuth of the home view
const EL=0.30,FOV=48,DK=0.69; // home view: camera elevation (rad), vertical field of view (deg), distance scale (low and wide, so the horizon shows)
// unit spots in view-aligned metres: u to the right of the home view, d toward the viewer
const spot=(u,d)=>[u*Math.cos(AZ)+d*Math.sin(AZ),0,-u*Math.sin(AZ)+d*Math.cos(AZ)];
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function webglOK(){try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch{return false}}
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const loadGLB=(url,ok,fail,tries=3)=>loader.load(url,ok,undefined,e=>tries>1?setTimeout(()=>loadGLB(url,ok,fail,tries-1),1500):fail&&fail(e)); // the CDN can answer 503 just after a deploy

/* ---------- geometry helpers ---------- */
// Lathe profile [[r,y],...] with short extra segments at each corner, so edges stay crisp under smooth shading.
function lathe(pts,seg=48){const e=0.0015,out=[],P=pts.map(([r,y])=>new THREE.Vector2(r,y));
 for(let i=0;i<P.length;i++){const p=P[i];
  if(i>0){const d=p.clone().sub(P[i-1]),L=d.length();if(L>4*e)out.push(p.clone().addScaledVector(d,-e/L))}
  out.push(p.clone());
  if(i<P.length-1){const d=P[i+1].clone().sub(p),L=d.length();if(L>4*e)out.push(p.clone().addScaledVector(d,e/L))}}
 return new THREE.LatheGeometry(out,seg)}
const sleeve=(rO,rI,h,seg=48)=>lathe([[rI,0],[rO,0],[rO,h],[rI,h],[rI,0]],seg);         // hollow cylinder, y 0..h
const head=(R,H,seg=48,n=12)=>{const p=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;p.push([R*Math.cos(a),H*Math.sin(a)])}return lathe(p,seg)}; // 2:1 elliptical head, y 0..H
const flangeGeo=(rB,rO,t,rRF=0,tRF=0,seg=48)=>lathe(rRF?[[rB,0],[rO,0],[rO,t],[rRF,t],[rRF,t+tRF],[rB,t+tRF],[rB,0]]:[[rB,0],[rO,0],[rO,t],[rB,t],[rB,0]],seg);
const cyl=(r,h,seg=40)=>new THREE.CylinderGeometry(r,r,h,seg);
const rbox=(w,h,d,r=0.03)=>new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2-1e-4,h/2-1e-4,d/2-1e-4));
const QY=dir=>new THREE.Quaternion().setFromUnitVectors(UP,dir.clone().normalize());

export function mountHomeLab(host,hud){
 if(!webglOK()){host.classList.add("noscene");return null}
 const small=innerWidth<760||!fine;
 const hi=!small&&(navigator.hardwareConcurrency||4)>=4;

 /* ---------- renderer, scene, camera ---------- */
 const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:"high-performance"});
 let dpr=Math.min(devicePixelRatio||1,small?1.5:1.75);renderer.setPixelRatio(dpr);
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.shadowMap.autoUpdate=false; // the lab stands still: redraw shadows only when parts move
 renderer.domElement.className="c3d";renderer.domElement.setAttribute("aria-hidden","true");host.prepend(renderer.domElement);
 const labels=new CSS2DRenderer();labels.domElement.className="lbls";labels.domElement.setAttribute("aria-hidden","true");host.appendChild(labels.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(BG);
 const pmrem=new THREE.PMREMGenerator(renderer);
 scene.environment=pmrem.fromScene(new RoomEnvironment(),0.06).texture;scene.environmentIntensity=0.55;
 const camera=new THREE.PerspectiveCamera(FOV,1,0.15,4000);
 const controls=new OrbitControls(camera,renderer.domElement);
 controls.enableDamping=true;controls.dampingFactor=0.06;controls.minDistance=4;controls.maxDistance=30;
 controls.maxPolarAngle=Math.PI*0.47;controls.enablePan=false;controls.autoRotate=!reduce;controls.autoRotateSpeed=0.2;
 if(!fine){controls.enableZoom=false;renderer.domElement.style.touchAction="pan-y"} // keep page scroll on touch

 /* ---------- lights ---------- */
 scene.add(new THREE.HemisphereLight(0xc4e2ff,0x0b0f14,0.42));
 const key=new THREE.DirectionalLight(0xfff3e6,2.5);key.position.set(4,12,7);key.target.position.set(-3,0,-1);key.castShadow=true;
 key.shadow.mapSize.set(small?1024:2048,small?1024:2048);
 Object.assign(key.shadow.camera,{left:-13.5,right:13.5,top:12,bottom:-12,near:2,far:40});
 key.shadow.bias=-0.0003;key.shadow.normalBias=0.025;key.shadow.radius=2;scene.add(key,key.target);
 const rim=new THREE.DirectionalLight(CAD,0.85);rim.position.set(-9,5,-8);scene.add(rim);
 const fill=new THREE.DirectionalLight(ACC,0.32);fill.position.set(-8,3,9);scene.add(fill);

 /* ---------- ground: the plant platform (site.js) in a Power-to-X landscape (world.js) ---------- */
 const world=buildWorld({scene,AZ,T:null,small,glowMat:(c,o=1,k=2)=>{const m=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});m.color.multiplyScalar(k);return m}});
 /* ---------- materials ---------- */
 const phys=o=>new THREE.MeshPhysicalMaterial(o);
 const M={
  ss:phys({color:0xc6ced6,metalness:1,roughness:0.34}),
  ssDark:phys({color:0x7c8791,metalness:1,roughness:0.4}),
  steel:new THREE.MeshStandardMaterial({color:0x2c353e,metalness:0.7,roughness:0.5}),
  frame:new THREE.MeshStandardMaterial({color:0x3a444e,metalness:0.55,roughness:0.42}),
  alu:phys({color:0xc9d0d6,metalness:0.75,roughness:0.5}),
  copper:phys({color:0xd48b5c,metalness:1,roughness:0.26}),
  ptfe:phys({color:0xeeeeea,metalness:0,roughness:0.5}),
  rubber:new THREE.MeshStandardMaterial({color:0x15181c,roughness:0.85}),
  bolt:new THREE.MeshStandardMaterial({color:0x9aa4ad,metalness:0.9,roughness:0.35,flatShading:true}),
  yellow:phys({color:0xf0ad1c,roughness:0.45,clearcoat:0.5}),
  grate:new THREE.MeshStandardMaterial({color:0x2f3840,metalness:0.6,roughness:0.55}),
  glass:phys({color:0xdaf3ff,metalness:0,roughness:0.05,transparent:true,opacity:0.22,depthWrite:false,side:THREE.DoubleSide,clearcoat:1,envMapIntensity:1.6}),
  panel:new THREE.MeshStandardMaterial({color:0x10171d,metalness:0.3,roughness:0.6}),
 };
 const paint=(c,r=0.42)=>phys({color:c,metalness:0.12,roughness:r,clearcoat:0.65,clearcoatRoughness:0.28});
 const glowMat=(c,o=1,k=2)=>{const m=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});m.color.multiplyScalar(k);return m};
 const T={value:0};

 /* ---------- unit and part bookkeeping ---------- */
 const units={},xrMeshes=[],explodeParts=[],noAO=o=>{o.userData.noAO=true;return o};
 function unit(k,pos,rotY=0){const g=new THREE.Group();g.position.set(...pos);g.rotation.y=rotY;g.userData.key=k;scene.add(g);
  const em=new THREE.LineBasicMaterial({color:EDGE,transparent:true,opacity:0.42});
  return units[k]={k,g,anim:[],em,def:UNITS.find(u=>u.k===k)}}
 // add a mesh or group to a unit (or to a sub-group): o = object, opts: p position, r rotation, q quaternion, ex explode offset, edges, inner (stays solid in X-ray)
 function put(u,o,{p=[0,0,0],r=null,q=null,s=null,ex=null,edges=false,inner=false,to=null,shadow=true}={}){
  o.position.set(...p);if(r)o.rotation.set(...r);if(q)o.quaternion.copy(q);if(s)o.scale.set(...(Array.isArray(s)?s:[s,s,s]));
  (to||u.g).add(o);
  o.traverse(m=>{if(!m.isMesh)return;m.castShadow=shadow&&!m.material.transparent;m.receiveShadow=!m.material.transparent;
   if(!inner&&!m.material.transparent&&!m.userData.glow)xrMeshes.push(m);
   if(edges&&!m.isInstancedMesh&&!m.material.transparent){const l=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,30),u.em);l.raycast=()=>{};m.add(l)}});
  if(ex){o.userData.home=o.position.clone();o.userData.ex=V(...ex);explodeParts.push(o)}
  return o}
 const mesh=(g,m)=>new THREE.Mesh(g,m);
 const at=(o,p,r)=>{if(p)o.position.set(...p);if(r)o.rotation.set(...r);return o}; // Object3D.position and .rotation are read-only properties
 // instanced copies of one geometry from a list of matrices
 function inst(geo,mat,mats){const im=new THREE.InstancedMesh(geo,mat,mats.length);mats.forEach((m,i)=>im.setMatrixAt(i,m));im.instanceMatrix.needsUpdate=true;return im}
 const mtx=(p,q=new THREE.Quaternion(),s=V(1,1,1))=>new THREE.Matrix4().compose(V(...p),q,s);
 // bolt circle in a flange frame (axis +Y): n hex bolts with nuts
 function boltRing(n,R,y,size=0.02,len=0.05,a0=0){const ms=[];for(let i=0;i<n;i++){const a=a0+i/n*Math.PI*2;ms.push(mtx([Math.cos(a)*R,y,Math.sin(a)*R]))}
  return inst(cyl(size,len,6),M.bolt,ms)}
 // flanged nozzle along +Y from the origin: pipe stub, weld neck, flange with bolts, blind or open
 function nozzle(r,len,{rf=r*2.1,t=r*0.45,n=8,mat=M.ss,blind=false}={}){const g=new THREE.Group();
  const neck=mesh(lathe([[r*0.82,0],[r,0],[r,len-t*1.6],[r*1.35,len-t],[r*0.82,len-t],[r*0.82,0]],32),mat);g.add(neck);
  const f=mesh(flangeGeo(r*0.82,rf,t,rf*0.72,t*0.18,40),mat);f.position.y=len-t;g.add(f);
  const f2=mesh(blind?cyl(rf,t*0.9,40):flangeGeo(r*0.82,rf,t*0.9,0,0,40),blind?M.ssDark:mat);f2.position.y=blind?len+t*0.18+t*0.45:len+t*0.18;g.add(f2);
  const b=boltRing(n,rf*0.8,len+t*0.18,Math.max(0.008,t*0.32),t*3,Math.PI/n);g.add(b);
  return g}
 // pipe through points, with rounded bends and an animated flow glow
 const flowMats=[];
 function flowMat(c){const m=new THREE.MeshStandardMaterial({color:0x8c98a3,metalness:0.85,roughness:0.32});
  m.userData.u={t:T,fc:{value:new THREE.Color(c)},len:{value:1}};
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,m.userData.u);
   sh.vertexShader="varying vec2 vF;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvF=uv;");
   sh.fragmentShader="uniform float t;uniform vec3 fc;uniform float len;varying vec2 vF;\n"+sh.fragmentShader.replace("#include <emissivemap_fragment>",
    "#include <emissivemap_fragment>\nfloat fp=fract(vF.x*len-t*0.55);float pulse=smoothstep(0.82,0.9,fp)*(1.-smoothstep(0.9,0.98,fp));totalEmissiveRadiance+=fc*pulse*2.0;")};
  m.customProgramCacheKey=()=>"flow1";flowMats.push(m);return m}
 function pipe(pts,c,r=0.05,{flanges=true}={}){
  const P=pts.map(p=>V(...p)),path=new THREE.CurvePath();let cur=P[0].clone();
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];
   if(i<P.length-1){const nx=P[i+1];const d1=b.clone().sub(a),d2=nx.clone().sub(b);const rr=Math.min(r*3.2,d1.length()/2.2,d2.length()/2.2);
    const p1=b.clone().addScaledVector(d1.normalize(),-rr),p2=b.clone().addScaledVector(d2.normalize(),rr);
    path.add(new THREE.LineCurve3(cur,p1));path.add(new THREE.QuadraticBezierCurve3(p1,b.clone(),p2));cur=p2}
   else path.add(new THREE.LineCurve3(cur,b))}
  const L=path.getLength();const m=flowMat(c);m.userData.u.len.value=Math.max(1,L/1.4);
  const g=new THREE.Group();const tm=mesh(new THREE.TubeGeometry(path,Math.max(48,Math.round(L*26)),r,14),m);tm.castShadow=true;g.add(tm);
  if(flanges)for(const [pt,dir] of [[P[0],P[1].clone().sub(P[0])],[P[P.length-1],P[P.length-2].clone().sub(P[P.length-1])]]){
   const f=mesh(cyl(r*1.9,r*0.7,24),M.ss);f.position.copy(pt).addScaledVector(dir.normalize(),r*0.35);f.quaternion.copy(QY(dir));f.castShadow=true;g.add(f)}
  scene.add(g);return g}
 // pipe support: post with a cross arm at height h
 function support(x,z,h,ry=0,w=0.5){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;
  const post=mesh(new THREE.BoxGeometry(0.1,h,0.1),M.frame);post.position.y=h/2;g.add(post);
  const arm=mesh(new THREE.BoxGeometry(w,0.06,0.12),M.frame);arm.position.y=h-0.03;g.add(arm);
  const base=mesh(new THREE.BoxGeometry(0.28,0.03,0.28),M.steel);base.position.y=0.015;g.add(base);
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});scene.add(g);return g}

 /* ================= 01 · DBD plasma reactor on a lab rig (CAD: tube-port layout) ================= */
 {const u=unit("dbd",spot(0.2,1.8),0.3);const g=u.g;
  // aluminium profile bench
  const W=3.6,D=1.0,H=0.86,p=0.07;
  for(const sx of[-1,1])for(const sz of[-1,1])put(u,mesh(rbox(p,H,p,0.008),M.alu),{p:[sx*(W/2-p),H/2,sz*(D/2-p)],ex:[sx*0.3,-0.4,sz*0.3]});
  for(const sz of[-1,1])put(u,mesh(rbox(W,p,p,0.008),M.alu),{p:[0,H-p/2,sz*(D/2-p)],ex:[0,-0.3,sz*0.4]});
  for(const sx of[-1,1])put(u,mesh(rbox(p,p,D,0.008),M.alu),{p:[sx*(W/2-p),H-p/2,0],ex:[sx*0.4,-0.3,0]});
  for(const sz of[-1,1])put(u,mesh(rbox(W,p*0.8,p*0.8,0.008),M.alu),{p:[0,0.16,sz*(D/2-p)],ex:[0,-0.4,sz*0.5]});
  const top=put(u,mesh(rbox(W+0.06,0.035,D+0.06,0.012),M.panel),{p:[0,H+0.017,0],ex:[0,-0.15,0],edges:true});
  // two tube clamps on posts
  const ax=1.34; // tube axis height
  for(const x of[-0.62,0.85]){const cl=new THREE.Group();
   cl.add(at(mesh(cyl(0.025,ax-H-0.06,16),M.ss),[0,(ax-H-0.06)/2+H+0.035,0]));
   cl.add(at(mesh(new THREE.BoxGeometry(0.16,0.05,0.12),M.ssDark),[0,H+0.06,0]));
   const ring=mesh(new THREE.TorusGeometry(0.085,0.018,10,32),M.ptfe);ring.position.y=ax;ring.rotation.y=Math.PI/2;cl.add(ring);
   put(u,cl,{p:[x,0,0],ex:[0,0.25,0]})}
  // HV power supply (illustrative) with its lead to the outer electrode
  const ps=new THREE.Group();
  ps.add(at(mesh(rbox(0.62,0.34,0.46,0.03),paint(0x252e37,0.5)),[0,0.17,0]));
  const face=mesh(new THREE.PlaneGeometry(0.5,0.22),M.panel);face.position.set(0,0.18,0.231);ps.add(face);
  const disp=mesh(new THREE.PlaneGeometry(0.2,0.07),glowMat(0x5fd4e8,0.9,3));disp.position.set(-0.1,0.22,0.233);disp.userData.glow=true;ps.add(disp);
  for(let i=0;i<3;i++){const kn=mesh(cyl(0.022,0.03,20),M.ssDark);kn.rotation.x=Math.PI/2;kn.position.set(0.06+i*0.065,0.16,0.245);ps.add(kn)}
  const led=mesh(new THREE.SphereGeometry(0.012,12,8),glowMat(0xff7a3d,1,5));led.position.set(0.2,0.25,0.235);led.userData.glow=true;ps.add(led);
  put(u,ps,{p:[-1.15,H+0.035,-0.15],ex:[-0.5,0.3,-0.4],edges:true});
  const lead=new THREE.CatmullRomCurve3([V(-0.92,H+0.3,-0.1),V(-0.55,H+0.55,-0.08),V(-0.2,ax+0.25,0),V(0.05,ax+0.07,0)]);
  put(u,mesh(new THREE.TubeGeometry(lead,40,0.012,8),phys({color:0xd23b2a,roughness:0.5,clearcoat:0.4})),{ex:[0,0.4,0]});
  // CAD: inserted tube-port layout from the tubular DBD design (metres; tube axis along x)
  const cadG=new THREE.Group();cadG.position.set(-0.04,ax,0);g.add(cadG);
  const K=5.5;cadG.scale.setScalar(K); // shown 5.5 times larger than built
  const tubeX0=-0.04,tubeX1=0.34,cx=(tubeX0+tubeX1)/2;cadG.position.x=-cx*K;
  // illustrative electrodes, as in the design presentation: inner 6 mm rod, outer mesh over the active zone
  const rod=mesh(cyl(0.003,0.43,16),M.copper);rod.rotation.z=Math.PI/2;rod.position.x=0.12;cadG.add(rod);rod.castShadow=true;
  const meshTex=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d");x.strokeStyle="#c9d3db";x.lineWidth=6;
   for(let i=0;i<=64;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i,64);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(64,i);x.stroke()}
   const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(36,10);t.colorSpace=THREE.SRGBColorSpace;return t})();
  const outer=mesh(new THREE.CylinderGeometry(0.0097,0.0097,0.22,40,1,true),new THREE.MeshStandardMaterial({color:0xffffff,map:meshTex,alphaMap:meshTex,transparent:true,alphaTest:0.4,metalness:0.8,roughness:0.35,side:THREE.DoubleSide}));
  outer.rotation.z=Math.PI/2;outer.position.x=0.15;cadG.add(outer);
  for(const x of[0.04,0.26]){const b=mesh(new THREE.TorusGeometry(0.0099,0.0012,8,32),M.copper);b.rotation.y=Math.PI/2;b.position.x=x;cadG.add(b)}
  // micro-discharges in the gap between rod and tube wall
  const N=small?60:110,fp=new Float32Array(N*6),fc=new Float32Array(N*6);
  const fg=new THREE.BufferGeometry();fg.setAttribute("position",new THREE.BufferAttribute(fp,3));fg.setAttribute("color",new THREE.BufferAttribute(fc,3));
  const fil=new THREE.LineSegments(fg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));fil.frustumCulled=false;cadG.add(fil);
  const haze=mesh(new THREE.CylinderGeometry(0.0078,0.0078,0.21,32,1,true),glowMat(0x9b6bff,0.16,1.4));haze.rotation.z=Math.PI/2;haze.position.x=0.15;haze.userData.glow=true;noAO(haze);cadG.add(haze);
  const pl=new THREE.PointLight(0xa880ff,1.6,2.4,1.6);pl.position.set(0.15,0,0.02);cadG.add(pl);
  const col=new THREE.Color();
  u.anim.push(()=>{for(let i=0;i<N;i++){const a=Math.random()*Math.PI*2,x=0.045+Math.random()*0.21,j=i*6,r0=0.0032,r1=0.0076;
    fp[j]=x;fp[j+1]=Math.cos(a)*r0;fp[j+2]=Math.sin(a)*r0;fp[j+3]=x+(Math.random()-.5)*0.004;fp[j+4]=Math.cos(a)*r1;fp[j+5]=Math.sin(a)*r1;
    const on=Math.random()<0.45?0.5+Math.random()*0.8:0;col.setRGB(0.75*on,0.32*on,1.9*on);fc.set([col.r*1.2,col.g*1.2,col.b*1.2,col.r*0.6,col.g*0.6,col.b*0.6],j)}
   fg.attributes.position.needsUpdate=true;fg.attributes.color.needsUpdate=true;haze.material.opacity=0.1+Math.random()*0.05;pl.intensity=0.9+Math.random()*0.5});
  u.cadGroup=cadG;u.loadCAD={url:"assets/models/lite/tubular-dbd-ports.glb",glass:/^Tube[ _]/,inner:/^Tube[ _]/}; // GLTFLoader turns spaces in names into _
 }

 /* ================= 02 · Microwave plasma reactor (CAD: three-pass microwave reactor) ================= */
 {const u=unit("mw",spot(0.6,-2.6),Math.PI);const g=u.g;
  const K=5.2,sk=0.14;
  put(u,mesh(rbox(1.7,sk,1.5,0.03),M.steel),{p:[0.35,sk/2,0],edges:true,ex:[0,-0.3,0]});
  const cadG=new THREE.Group();cadG.scale.setScalar(K);cadG.position.set(0,sk+0.088*K,0);g.add(cadG);
  // illustrative microwave chain from the WR-340 connection flange: straight waveguide, 3-stub tuner, generator head
  const wy=sk+0.088*K+0.09*K,wx0=0.258*K,wh=0.054*K,wd=0.096*K;
  const wg=new THREE.Group();
  wg.add(at(mesh(rbox(0.7,wh,wd,0.01),paint(0x8b949d,0.35)),[wx0+0.35,0,0]));
  for(let i=0;i<3;i++){const s=mesh(cyl(0.045,0.2,20),M.ss);s.position.set(wx0+0.16+i*0.19,wh/2+0.1,0);wg.add(s);
   const kn=mesh(cyl(0.06,0.04,24),M.ssDark);kn.position.set(wx0+0.16+i*0.19,wh/2+0.22,0);wg.add(kn)}
  for(const x of[wx0+0.01,wx0+0.69]){const f=mesh(rbox(0.04,wh+0.1,wd+0.1,0.008),M.ssDark);f.position.x=x;wg.add(f)}
  put(u,wg,{p:[0,wy,0],ex:[0.6,0,0],edges:true});
  const gen=new THREE.Group();
  gen.add(at(mesh(rbox(0.7,1.15,0.75,0.04),paint(0x2b343d,0.45)),[0,0.575,0]));
  const fins=[];for(let i=0;i<9;i++)fins.push(mtx([0.36,0.3+i*0.07,0]));gen.add(inst(new THREE.BoxGeometry(0.03,0.02,0.6),M.alu,fins));
  const sc=mesh(new THREE.PlaneGeometry(0.28,0.12),glowMat(0xffb347,0.85,3));sc.position.set(-0.05,0.9,0.377);sc.userData.glow=true;gen.add(sc);
  for(let i=0;i<2;i++){const lamp=mesh(new THREE.SphereGeometry(0.018,12,8),glowMat(i?0x5fd4e8:0x48ff9a,1,5));lamp.position.set(0.18+i*0.07,0.9,0.38);lamp.userData.glow=true;gen.add(lamp)}
  put(u,gen,{p:[wx0+1.05,sk,0],ex:[1.0,0,0],edges:true});
  // plasma glow in the microwave plasma zone (inside the quartz tube); seen through the viewport and in X-ray
  const pm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,uniforms:{t:T},
   vertexShader:`varying vec3 n;varying vec3 v;varying float h;uniform float t;void main(){h=position.y;vec3 p=position;p.xz*=1.+.12*sin(t*9.+position.y*60.);vec4 mv=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`varying vec3 n;varying vec3 v;varying float h;uniform float t;void main(){float c=pow(abs(dot(n,v)),2.5);float f=pow(1.-abs(dot(n,v)),1.5);vec3 a=mix(vec3(.75,.25,1.),vec3(1.,.85,1.),c);float fl=.85+.15*sin(t*31.+h*90.);gl_FragColor=vec4(a*(f*.8+c*1.9)*fl*1.5,1.);}`});
  const plume=mesh(new THREE.SphereGeometry(0.03,32,24),pm);plume.scale.set(0.9,1.6,0.9);plume.position.set(0,0.088,0);plume.userData.glow=true;noAO(plume);cadG.add(plume);
  const pl=new THREE.PointLight(0xc070ff,1.2,1.6,1.8);pl.position.set(0,0.09,0.16);cadG.add(pl);
  u.anim.push(t=>{pl.intensity=1+Math.sin(t*23)*0.2+Math.random()*0.3;plume.scale.y=1.6+Math.sin(t*7)*0.1});
  u.cadGroup=cadG;u.loadCAD={url:"assets/models/hero/three-pass-mw.glb",glass:/QUARTZ|SAPPHIRE/,inner:/QUARTZ|CATALYST|RETAINER|DISTRIBUTOR|SLEEVE|FLOW_GUIDE|TURNAROUND|SAPPHIRE|BAFFLE/,
   hide:/^R0\d_/,glow:/SAPPHIRE_WINDOW/};
 }

 /* ================= 03 · PEM electrolyzer stack (illustrative) ================= */
 {const u=unit("pem",spot(3.0,3.6));
  const sk=0.16,cy=sk+0.12+0.55; // skid top, stack axis height
  put(u,mesh(rbox(2.5,sk,1.45,0.03),M.steel),{p:[0,sk/2,0],edges:true,ex:[0,-0.35,0]});
  for(const sz of[-1,1])put(u,mesh(new THREE.BoxGeometry(2.5,0.08,0.1),M.frame),{p:[0,0.04,sz*0.6],ex:[0,-0.45,0]});
  // end plates, insulation, current collectors
  const ep=paint(0x2a5fa8,0.38);
  for(const s of[-1,1]){
   put(u,mesh(rbox(0.16,1.08,1.08,0.035),ep),{p:[s*0.86,cy,0],edges:true,ex:[s*1.0,0,0]});
   put(u,mesh(rbox(0.05,0.98,0.98,0.012),M.ptfe),{p:[s*0.755,cy,0],ex:[s*0.8,0,0]});
   const cc=new THREE.Group();cc.add(mesh(new THREE.BoxGeometry(0.03,0.92,0.92),M.copper));
   const tab=mesh(rbox(0.03,0.34,0.16,0.01),M.copper);tab.position.set(0,0.6,0.3);cc.add(tab);
   const lug=mesh(cyl(0.035,0.06,16),M.ssDark);lug.rotation.z=Math.PI/2;lug.position.set(0,0.72,0.3);cc.add(lug);
   put(u,cc,{p:[s*0.715,cy,0],ex:[s*0.65,0.1,0]});
   const cab=new THREE.CatmullRomCurve3([V(s*0.72,cy+0.72,0.3),V(s*0.78,cy+0.95,0.42),V(s*1.05,cy+0.6,0.62),V(s*1.12,sk+0.05,0.62)]);
   put(u,mesh(new THREE.TubeGeometry(cab,32,0.028,10),s>0?phys({color:0xb52a22,roughness:0.55,clearcoat:0.3}):M.rubber),{ex:[s*0.7,0.2,0]})}
  // cells: bipolar plates and membrane frames
  const n=small?20:28,pitch=1.3/(n-1),pl=[],gk=[];
  for(let i=0;i<n;i++){const x=-0.65+i*pitch;pl.push(mtx([x,cy,0]));gk.push(mtx([x+pitch/2,cy,0]))}gk.pop();
  const cells=new THREE.Group();
  cells.add(inst(rbox(pitch*0.62,0.9,0.9,0.008),phys({color:0x8c959e,metalness:0.85,roughness:0.42}),pl));
  cells.add(inst(rbox(pitch*0.38,0.93,0.93,0.006),phys({color:0x23292f,roughness:0.75}),gk));
  put(u,cells,{ex:[0,0,0]});
  // tie rods with nuts and disc-spring stacks
  const rods=[],nuts=[],spr=[];const rp=[[0.5,0.3],[0.5,-0.3],[-0.5,0.3],[-0.5,-0.3],[0.3,0.5],[-0.3,0.5],[0.3,-0.5],[-0.3,-0.5]];
  for(const[yy,zz]of rp){rods.push(mtx([0,cy+yy,zz],new THREE.Quaternion().setFromAxisAngle(V(0,0,1),Math.PI/2)));
   for(const s of[-1,1])nuts.push(mtx([s*0.98,cy+yy,zz],new THREE.Quaternion().setFromAxisAngle(V(0,0,1),Math.PI/2)));
   for(let k=0;k<4;k++)spr.push(mtx([1.01+k*0.025,cy+yy,zz],new THREE.Quaternion().setFromAxisAngle(V(0,0,1),Math.PI/2)))}
  const tie=new THREE.Group();tie.add(inst(cyl(0.022,2.22,12),M.ss,rods));tie.add(inst(cyl(0.045,0.06,6),M.bolt,nuts));
  tie.add(inst(new THREE.CylinderGeometry(0.03,0.05,0.018,20),M.ssDark,spr));put(u,tie,{ex:[0,0.55,0]});
  // ports on the positive end plate and gas-liquid separators behind the stack
  const ports=[[cy+0.32,0.28,"o"],[cy+0.32,-0.28,"h"],[cy-0.34,0,"w"]];
  for(const[y,z]of ports){const nz=nozzle(0.045,0.2,{rf:0.085,n:6});put(u,nz,{p:[0.94,y,z],q:QY(V(1,0,0)),ex:[1.2,0,0]})}
  const sep=(z,band)=>{const sg=new THREE.Group();const H=1.55,R=0.2;
   for(let i=0;i<3;i++){const a=i/3*Math.PI*2+0.5;const leg=mesh(cyl(0.025,0.42,12),M.frame);leg.position.set(Math.cos(a)*R*0.8,0.21,Math.sin(a)*R*0.8);sg.add(leg)}
   const sh=mesh(cyl(R,H,40),M.ss);sh.position.y=0.42+H/2;sg.add(sh);
   const top=mesh(head(R,R/2),M.ss);top.position.y=0.42+H;sg.add(top);const bot=mesh(head(R,R/2),M.ss);bot.position.y=0.42;bot.rotation.x=Math.PI;sg.add(bot);
   const bd=mesh(sleeve(R+0.006,R-0.001,0.1),paint(band,0.4));bd.position.y=0.42+H*0.72;sg.add(bd);
   const lg=mesh(cyl(0.022,H*0.7,16),M.glass);lg.position.set(R+0.07,0.42+H*0.45,0);sg.add(lg);
   for(const y of[0.42+H*0.1,0.42+H*0.8]){const st=mesh(cyl(0.012,0.08,10),M.ss);st.rotation.z=Math.PI/2;st.position.set(R+0.035,y,0);sg.add(st)}
   const pv=nozzle(0.03,0.16,{rf:0.055,n:4});pv.position.set(0,0.42+H+R/2-0.02,0);sg.add(pv);
   return sg};
  put(u,sep(-0.95,0xd94a3a),{p:[0.35,sk,-0.95],edges:true,ex:[0,0.5,-0.8]});
  put(u,sep(-0.95,0x4ea3ff),{p:[-0.35,sk,-0.95],edges:true,ex:[0,0.5,-0.8]});
  // hydrogen and oxygen bubbles rising in the level gauges
  const B=small?30:60,bp=new Float32Array(B*3),seed=Float32Array.from({length:B},Math.random);
  const bg=new THREE.BufferGeometry();bg.setAttribute("position",new THREE.BufferAttribute(bp,3));
  const bub=new THREE.Points(bg,new THREE.PointsMaterial({color:0xcfe9ff,size:0.03,transparent:true,opacity:0.9,depthWrite:false}));bub.frustumCulled=false;u.g.add(bub);
  u.anim.push(t=>{for(let i=0;i<B;i++){const s=seed[i],ph=(t*0.3+s)%1,x=i%2?0.35:-0.35;bp[i*3]=x+0.27+Math.sin(t*3+s*30)*0.006;bp[i*3+1]=sk+0.42+0.2+ph*0.95;bp[i*3+2]=-0.95+Math.cos(t*2+s*20)*0.006}bg.attributes.position.needsUpdate=true});
  // stack outlets to the separators
  u.pipes=[[[[1.14,cy+0.32,0.28],[1.3,cy+0.32,0.28],[1.3,cy+0.32,-0.6],[0.35,cy+0.32,-0.6],[0.35,cy+0.32,-0.74]],0xd94a3a],   // oxygen side
   [[[1.14,cy+0.32,-0.28],[1.2,cy+0.32,-0.28],[1.2,1.75,-0.28],[-0.35,1.75,-0.28],[-0.35,1.75,-0.74]],0x4ea3ff]];        // hydrogen side
 }

 /* ================= 04 · Hydrogen storage tank (illustrative) ================= */
 {const u=unit("tank",spot(-8.6,-8.2));
  const R=0.62,L=2.0,cy=1.15;
  const shell=new THREE.Group();const tp=paint(0xb7c0c8,0.42);
  const cylm=mesh(cyl(R,L,64),tp);cylm.rotation.z=Math.PI/2;shell.add(cylm);
  for(const s of[-1,1]){const h=mesh(head(R,R/2,64,16),tp);h.rotation.z=-s*Math.PI/2;h.position.x=s*L/2;shell.add(h)}
  for(const x of[-L/2+0.04,-L/6,L/6,L/2-0.04]){const seam=mesh(new THREE.TorusGeometry(R+0.002,0.006,6,96),M.ss);seam.rotation.y=Math.PI/2;seam.position.x=x;shell.add(seam)}
  const band=mesh(sleeve(R+0.008,R-0.001,0.22,64),paint(0x2f7fd8,0.4));band.rotation.z=Math.PI/2;band.position.x=0.11;shell.add(band);
  put(u,shell,{p:[0,cy,0],edges:false,ex:[0,0.6,0]});
  // saddles
  for(const s of[-1,1]){const sg=new THREE.Group();
   const shp=new THREE.Shape();const w=R*1.5,h0=cy-R*0.55;shp.moveTo(-w/2,0);shp.lineTo(w/2,0);shp.lineTo(w/2,h0);
   shp.absarc(0,cy,R+0.01,-Math.PI/2+0.86,-Math.PI/2-0.86,true);shp.lineTo(-w/2,h0);shp.lineTo(-w/2,0);
   const web=mesh(new THREE.ExtrudeGeometry(shp,{depth:0.04,bevelEnabled:false,curveSegments:24}),paint(0x39434d,0.5));web.position.z=-0.02;sg.add(web);
   for(const dz of[-0.16,0.16]){const rib=mesh(new THREE.BoxGeometry(0.04,h0*0.75,0.3),paint(0x39434d,0.5));rib.position.set(0,h0*0.38,dz/2);sg.add(rib)}
   const bp=mesh(rbox(w+0.1,0.04,0.42,0.01),M.steel);bp.position.y=0.02;sg.add(bp);
   sg.add(inst(cyl(0.018,0.06,6),M.bolt,[[-w/2,0.05,-0.15],[-w/2,0.05,0.15],[w/2,0.05,-0.15],[w/2,0.05,0.15]].map(p=>mtx(p))));
   put(u,sg,{p:[s*L*0.3,0,0],r:[0,Math.PI/2,0],ex:[s*0.5,-0.4,0]})}
  // top nozzles: manway with davit, relief valve with vent, gauge
  const top=cy+R;
  put(u,nozzle(0.2,0.22,{rf:0.3,n:16,blind:true}),{p:[-0.45,top-0.06,0],ex:[0,0.9,0],edges:true});
  const dav=new THREE.CatmullRomCurve3([V(-0.76,top-0.1,0),V(-0.76,top+0.55,0),V(-0.65,top+0.72,0),V(-0.45,top+0.72,0)]);
  put(u,mesh(new THREE.TubeGeometry(dav,24,0.022,10),M.yellow),{ex:[0,0.9,0]});
  const psv=new THREE.Group();psv.add(nozzle(0.05,0.18,{rf:0.09,n:6}));
  const body=mesh(cyl(0.07,0.22,20),paint(0xc23b2b,0.4));body.position.y=0.33;psv.add(body);
  const bon=mesh(new THREE.CylinderGeometry(0.035,0.06,0.2,16),paint(0xc23b2b,0.4));bon.position.y=0.54;psv.add(bon);
  const vent=mesh(cyl(0.03,1.1,16),M.ss);vent.position.set(0.12,0.85,0);psv.add(vent);
  const vb=mesh(cyl(0.03,0.14,12),M.ss);vb.rotation.z=Math.PI/2;vb.position.set(0.06,0.33,0);psv.add(vb);
  put(u,psv,{p:[0.42,top-0.05,0],ex:[0,1.1,0]});
  const gauge=new THREE.Group();gauge.add(nozzle(0.025,0.12,{rf:0.045,n:4}));
  const dial=mesh(cyl(0.075,0.04,32),M.ss);dial.rotation.x=Math.PI/2;dial.position.y=0.24;gauge.add(dial);
  const fc=mesh(new THREE.CircleGeometry(0.066,32),new THREE.MeshStandardMaterial({color:0xf4f4f0,roughness:0.4}));fc.position.set(0,0.24,0.021);gauge.add(fc);
  const nd=mesh(new THREE.BoxGeometry(0.006,0.05,0.002),new THREE.MeshBasicMaterial({color:0xc0392b}));nd.position.set(0,0.24,0.024);nd.geometry.translate(0,0.022,0);gauge.add(nd);
  put(u,gauge,{p:[0.05,top-0.04,0.18],ex:[0,0.8,0.3]});
  u.anim.push(t=>{nd.rotation.z=-0.7+Math.sin(t*0.7)*0.04});
  put(u,nozzle(0.06,0.3,{rf:0.11,n:8}),{p:[L/2+R/2-0.05,cy,0],q:QY(V(1,0,0)),ex:[0.5,0,0]});
  u.inlet=V(L/2+R/2+0.29,cy,0); // H2 inlet flange (unit local)
 }

 /* ================= 05 · CO2 capture column (illustrative) ================= */
 {const u=unit("col",spot(-2.6,-3.9));
  const R=0.52,sk=0.7,H=3.3,y0=sk,y1=sk+H;const cp=paint(0x2a8d86,0.4);
  // skirt with access opening and anchor bolts
  const skirt=new THREE.Group();skirt.add(at(mesh(sleeve(R+0.02,R-0.02,sk,48),M.steel)));
  const op=mesh(new THREE.CylinderGeometry(R+0.025,R+0.025,0.42,24,1,true,-0.35,0.7),new THREE.MeshBasicMaterial({color:0x05080b,side:THREE.DoubleSide}));op.position.y=0.4;skirt.add(op);
  skirt.add(at(mesh(sleeve(R+0.14,R-0.02,0.05,48),M.steel)));
  skirt.add(boltRing(12,R+0.08,0.08,0.02,0.06));
  put(u,skirt,{ex:[0,-0.5,0],edges:true});
  // shell courses, heads, weld seams
  const shell=new THREE.Group();
  shell.add(at(mesh(cyl(R,H,64),cp),[0,y0+H/2,0]));
  shell.add(at(mesh(head(R,R/2,64,16),cp),[0,y1,0]));
  const bh=mesh(head(R,R/2,64,16),cp);bh.position.y=y0;bh.rotation.x=Math.PI;shell.add(bh);
  for(const y of[y0+1.1,y0+2.2])shell.add(at(mesh(new THREE.TorusGeometry(R+0.002,0.007,6,96),M.ssDark),[0,y,0],[Math.PI/2,0,0]));
  put(u,shell,{ex:[0,0,0],edges:true});
  // nozzles and manways
  const noz=(y,a,r,len,o={})=>{const d=V(Math.cos(a),0,Math.sin(a));const n=nozzle(r,len,o);put(u,n,{p:[d.x*(R-0.02),y,d.z*(R-0.02)],q:QY(d),ex:[d.x*0.6,0,d.z*0.6]});return d};
  noz(y0+0.45,0.6,0.09,0.32);                 // gas inlet
  noz(y1-0.4,2.4,0.06,0.28);                  // liquid inlet
  noz(y0+0.2,3.6,0.06,0.28);                 // liquid outlet
  noz(y0+1.45,1.5,0.22,0.22,{rf:0.31,n:16,blind:true}); // manway
  noz(y0+2.7,4.2,0.2,0.22,{rf:0.29,n:16,blind:true}); // manway
  put(u,nozzle(0.08,0.32,{rf:0.15,n:8}),{p:[0,y1+R/2-0.04,0],ex:[0,0.8,0]}); // gas outlet at the top
  // platforms with grating, toe plates and handrails
  const plat=(y,a0,a1)=>{const g=new THREE.Group();const r0=R+0.05,r1=R+0.85;
   g.add(at(mesh(new THREE.RingGeometry(r0,r1,48,1,a0,a1-a0),M.grate),null,[-Math.PI/2,0,0]));
   const th=mesh(new THREE.CylinderGeometry(r1,r1,0.1,48,1,true,Math.PI/2-a1,a1-a0),M.yellow);th.position.y=0.05;g.add(th);
   const posts=[];for(let i=0;i<=8;i++){const a=a0+(a1-a0)*i/8;posts.push(mtx([Math.cos(a)*(r1-0.03),0.5,-Math.sin(a)*(r1-0.03)]))}
   g.add(inst(cyl(0.02,1.0,8),M.yellow,posts));
   for(const yy of[0.55,1.0]){const rail=mesh(new THREE.TorusGeometry(r1-0.03,0.02,8,48,a1-a0),M.yellow);rail.rotation.x=Math.PI/2;rail.rotation.z=-a0;rail.position.y=yy;rail.scale.z=-1;g.add(rail)}
   const br=[];for(let i=0;i<10;i++){const a=a0+(a1-a0)*(i+0.5)/10;br.push(mtx([Math.cos(a)*(r0+r1)/2,-0.1,-Math.sin(a)*(r0+r1)/2],new THREE.Quaternion().setFromAxisAngle(UP,a)))}
   g.add(inst(new THREE.BoxGeometry(0.8,0.1,0.05),M.steel,br));
   g.position.y=y;return g};
  put(u,plat(y0+1.75,-0.4,3.6),{ex:[0,0.2,0]});put(u,plat(y1-0.15,0.6,4.6),{ex:[0,0.4,0]});
  // caged ladder
  const lad=new THREE.Group();const la=-0.9,lr=R+0.42,lh=y1+0.85,lx=Math.cos(la)*lr,lz=-Math.sin(la)*lr;
  const rs=[];for(const s of[-1,1])rs.push(mtx([s*0.22,lh/2,0]));lad.add(inst(cyl(0.022,lh,10),M.yellow,rs));
  const rg=[];for(let y=0.3;y<lh;y+=0.3)rg.push(mtx([0,y,0],new THREE.Quaternion().setFromAxisAngle(V(0,0,1),Math.PI/2)));lad.add(inst(cyl(0.014,0.44,8),M.yellow,rg));
  const hs=y0+1.1,hp=[];for(let y=hs;y<lh;y+=0.7)hp.push(mtx([0,y,0.28],new THREE.Quaternion().setFromAxisAngle(V(1,0,0),Math.PI/2)));
  lad.add(inst(new THREE.TorusGeometry(0.36,0.016,6,24,Math.PI),M.yellow,hp));
  const cb=[];for(let i=0;i<5;i++){const a=Math.PI*(i+0.5)/5;cb.push(mtx([Math.cos(a)*0.36,(lh+hs)/2,0.28+Math.sin(a)*0.36]))}lad.add(inst(cyl(0.012,lh-hs,6),M.yellow,cb));
  put(u,lad,{p:[lx,0,lz],r:[0,la+Math.PI/2,0],ex:[0.5,0,0.5]});
  // internals, seen in X-ray: two structured packing beds, distributor, demister, support grids
  const packTex=(()=>{const c=document.createElement("canvas");c.width=128;c.height=128;const x=c.getContext("2d");x.fillStyle="#7d8c96";x.fillRect(0,0,128,128);x.strokeStyle="#c9d4da";x.lineWidth=3;
   for(let i=-128;i<256;i+=12){x.beginPath();x.moveTo(i,0);x.lineTo(i+64,128);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,3);t.colorSpace=THREE.SRGBColorSpace;return t})();
  const pk=new THREE.MeshStandardMaterial({map:packTex,metalness:0.6,roughness:0.5});
  for(const [yb,h] of[[y0+0.65,0.95],[y0+1.9,0.9]]){put(u,mesh(cyl(R-0.04,h,40),pk),{p:[0,yb+h/2,0],inner:true,shadow:false});
   put(u,mesh(cyl(R-0.03,0.04,40),M.grate),{p:[0,yb-0.02,0],inner:true,shadow:false})}
  put(u,mesh(cyl(R-0.04,0.12,40),new THREE.MeshStandardMaterial({color:0x9aa5ad,roughness:0.9,wireframe:true})),{p:[0,y1-0.25,0],inner:true,shadow:false});
  const dist=new THREE.Group();for(let i=-2;i<=2;i++){const tr=mesh(new THREE.BoxGeometry(0.06,0.08,2*Math.sqrt(Math.max(0.01,(R-0.06)**2-(i*0.18)**2))),M.ss);tr.position.x=i*0.18;dist.add(tr)}
  put(u,dist,{p:[0,y1-0.4,0],inner:true,shadow:false});
  // rising gas and falling solvent, visible in X-ray
  const G=small?80:160,gp=new Float32Array(G*3),gs=Float32Array.from({length:G},Math.random);
  const gg=new THREE.BufferGeometry();gg.setAttribute("position",new THREE.BufferAttribute(gp,3));
  const gas=new THREE.Points(gg,new THREE.PointsMaterial({color:0x6ff2e4,size:0.045,transparent:true,opacity:0.9,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));
  gas.frustumCulled=false;gas.visible=false;u.g.add(gas);u.xrOnly=[gas];
  u.anim.push(t=>{if(!gas.visible)return;for(let i=0;i<G;i++){const s=gs[i],down=i%3===0,ph=(t*(down?0.12:0.09)+s)%1,y=down?y1-0.3-ph*(H-0.6):y0+0.3+ph*(H-0.6),a=s*40+t*0.3,r=(R-0.1)*Math.sqrt((s*7.3)%1);
   gp[i*3]=Math.cos(a)*r;gp[i*3+1]=y;gp[i*3+2]=Math.sin(a)*r}gg.attributes.position.needsUpdate=true});
  u.gasTop=V(0,y1+R/2+0.3,0);u.gasIn=V(Math.cos(0.6)*(R+0.34),y0+0.45,Math.sin(0.6)*(R+0.34));
 }

 /* ================= 06 · Heat-recovery exchanger (illustrative shell and tube) ================= */
 {const u=unit("hx",spot(-5.0,-8.6));
  const R=0.34,L=1.9,cy=1.0;const sp=paint(0x8d96a0,0.36),hp=paint(0x6c4fd0,0.4);
  const sh=new THREE.Group();
  const sc=mesh(cyl(R,L,48),sp);sc.rotation.z=Math.PI/2;sh.add(sc);
  for(const s of[-1,1]){const f=mesh(flangeGeo(R-0.02,R+0.1,0.07,0,0,48),M.ssDark);f.rotation.z=-s*Math.PI/2;f.position.x=s*(L/2);sh.add(f);
   const b=boltRing(20,R+0.065,0.08,0.016,0.11);b.rotation.z=-s*Math.PI/2;b.position.x=s*L/2;sh.add(b)}
  put(u,sh,{p:[0,cy,0],edges:true,ex:[0,0.5,0]});
  // channel head (tube side) and rear bonnet
  const ch=new THREE.Group();const c1=mesh(cyl(R,0.5,48),hp);c1.rotation.z=Math.PI/2;c1.position.x=0.25;ch.add(c1);
  const cf=mesh(flangeGeo(0.0,R+0.1,0.07,0,0,48),M.ssDark);cf.rotation.z=-Math.PI/2;cf.position.x=0.5;ch.add(cf);
  const cb=boltRing(20,R+0.065,0.0,0.016,0.11);cb.rotation.z=-Math.PI/2;cb.position.x=0.535;ch.add(cb);
  put(u,ch,{p:[L/2+0.07,cy,0],ex:[0.8,0,0],edges:true});
  const bon=mesh(head(R,R*0.5,48,14),hp);put(u,bon,{p:[-L/2-0.07,cy,0],r:[0,0,Math.PI/2],ex:[-0.8,0,0],edges:true});
  // nozzles: shell side top and bottom, tube side on the channel
  put(u,nozzle(0.07,0.26,{rf:0.13,n:8}),{p:[-L/2+0.4,cy+R-0.02,0],ex:[0,0.5,0]});
  put(u,nozzle(0.07,0.26,{rf:0.13,n:8}),{p:[L/2-0.4,cy-R+0.02,0],r:[Math.PI,0,0],ex:[0,-0.3,0]});
  put(u,nozzle(0.07,0.24,{rf:0.13,n:8}),{p:[L/2+0.32,cy+R-0.02,0],ex:[0.8,0.4,0]});
  put(u,nozzle(0.07,0.24,{rf:0.13,n:8}),{p:[L/2+0.32,cy,R-0.02],r:[Math.PI/2,0,0],ex:[0.8,0,0.4]});
  // saddles
  for(const s of[-1,1]){const sg=new THREE.Group();const shp=new THREE.Shape();const w=R*1.6,h0=cy-R*0.55;
   shp.moveTo(-w/2,0);shp.lineTo(w/2,0);shp.lineTo(w/2,h0);shp.absarc(0,cy,R+0.01,-Math.PI/2+0.9,-Math.PI/2-0.9,true);shp.lineTo(-w/2,h0);shp.lineTo(-w/2,0);
   const web=mesh(new THREE.ExtrudeGeometry(shp,{depth:0.035,bevelEnabled:false,curveSegments:20}),paint(0x39434d,0.5));web.position.z=-0.0175;sg.add(web);
   const bp=mesh(rbox(w+0.08,0.035,0.3,0.01),M.steel);bp.position.y=0.018;sg.add(bp);
   put(u,sg,{p:[s*L*0.32,0,0],r:[0,Math.PI/2,0],ex:[0,-0.4,0]})}
  // tube bundle, baffles and tubesheets, seen in X-ray
  const tubes=[];const tq=new THREE.Quaternion().setFromAxisAngle(V(0,0,1),Math.PI/2);
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){const y=i*0.052,z=j*0.052+(i%2?0.026:0);if(y*y+z*z<(R-0.06)**2)tubes.push(mtx([0,cy+y,z],tq))}
  const bundle=new THREE.Group();bundle.add(inst(cyl(0.013,L,8),M.copper,tubes));
  for(let k=0;k<5;k++){const b=mesh(new THREE.CylinderGeometry(R-0.015,R-0.015,0.012,40,1,false,k%2?0.5:Math.PI+0.5,Math.PI*1.5),M.ssDark);b.rotation.z=Math.PI/2;b.position.set(-L/2+0.32+k*0.315,cy,0);bundle.add(b)}
  for(const s of[-1,1]){const ts=mesh(cyl(R-0.005,0.04,48),M.ss);ts.rotation.z=Math.PI/2;ts.position.set(s*(L/2-0.02),cy,0);bundle.add(ts)}
  put(u,bundle,{inner:true,shadow:false});
  u.tubeIn=V(L/2+0.32,cy+R+0.22,0);u.tubeOut=V(L/2+0.32,cy,R+0.2);u.shellIn=V(-L/2+0.4,cy+R+0.24,0);
 }

 /* ================= 09 · Catalyst bed design: hologram with the dimensions of the three-pass reactor CAD ================= */
 {const u=unit("cat",spot(2.3,-3.1));const g=u.g;
  const holo=(c,o=1)=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,toneMapped:false,uniforms:{t:T,c:{value:new THREE.Color(c)},o:{value:o}},
   vertexShader:`varying vec3 vN;varying vec3 vV;varying float vY;void main(){vec4 p=vec4(position,1.);vec3 n=normal;
    #ifdef USE_INSTANCING
    p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
    #endif
    vec4 w=modelMatrix*p;vY=w.y;vec4 mv=viewMatrix*w;vV=-mv.xyz;vN=normalize(mat3(viewMatrix)*mat3(modelMatrix)*n);gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`uniform float t;uniform vec3 c;uniform float o;varying vec3 vN;varying vec3 vV;varying float vY;
    void main(){float f=1.-abs(dot(normalize(vN),normalize(vV)));float s=.78+.22*sin(vY*140.-t*5.);float w=fract(vY*.42-t*.22);float sw=smoothstep(0.,.05,w)*(1.-smoothstep(.05,.1,w));
     gl_FragColor=vec4(c*((.16+1.5*f*f)*s+sw*.9)*o,1.);}`});m.userData.glow=true;return m};
  // pedestal: steel plinth with a lit ring and a projector lens
  put(u,mesh(lathe([[0,0],[0.62,0],[0.62,0.1],[0.5,0.16],[0,0.16]],64),M.steel),{edges:true});
  const ring=mesh(new THREE.TorusGeometry(0.56,0.01,8,72),glowMat(0x5fe8d0,0.9,3));ring.rotation.x=Math.PI/2;ring.position.y=0.105;ring.userData.glow=true;noAO(ring);g.add(ring);
  const lens=mesh(new THREE.CircleGeometry(0.16,32),glowMat(0x5fe8d0,0.8,2.5));lens.rotation.x=-Math.PI/2;lens.position.y=0.163;lens.userData.glow=true;noAO(lens);g.add(lens);
  // the annular bed from the CAD (effective radii 40-63 mm, 196 mm high), drawn 7 times larger and cut open
  const K=7,r0=0.040*K,r1=0.063*K,hb=0.196*K,yb=0.32;const bed=new THREE.Group();bed.position.y=yb;g.add(bed);noAO(bed);
  const cut=Math.PI*1.45,a0=AZ+(Math.PI*2-cut)/2;  // leave the side toward the home view open
  const wallM=holo(0x5fe8d0,0.55);
  for(const r of[r0,r1])bed.add(mesh(new THREE.CylinderGeometry(r,r,hb,64,1,true,a0,cut),wallM));
  for(const y of[-hb/2,hb/2]){const rg=mesh(new THREE.RingGeometry(r0,r1,64,1,a0-Math.PI/2,cut),holo(0x5fe8d0,0.9));rg.rotation.x=-Math.PI/2;rg.position.y=y;bed.add(rg)}
  for(const a of[a0,a0+cut]){const cs=mesh(new THREE.PlaneGeometry(r1-r0,hb),holo(0x9ff7e8,0.35));cs.position.set(Math.sin(a)*(r0+r1)/2,0,Math.cos(a)*(r0+r1)/2);cs.rotation.y=a+Math.PI/2;bed.add(cs)}
  bed.children.forEach(m=>{m.renderOrder=5});
  // ring pellets in the bed: outer diameter 7.2 mm, bore about 2.9 mm, length 8.0 mm, as drawn in the CAD
  const pel=(k)=>lathe([[0.00145*k,-0.004*k],[0.0036*k,-0.004*k],[0.0036*k,0.004*k],[0.00145*k,0.004*k],[0.00145*k,-0.004*k]],20);
  const pg=pel(K);const NP=small?140:300,pm=[];let tries=0;
  while(pm.length<NP&&tries<6000){tries++;const a=a0+Math.random()*cut,r=r0+0.026+Math.random()*(r1-r0-0.052),y=-hb/2+0.03+Math.random()*(hb-0.06);
   pm.push(mtx([Math.sin(a)*r,y,Math.cos(a)*r],new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random()*6.3,Math.random()*6.3,0))))}
  const pels=inst(pg,holo(0x9ff7e8,0.75),pm);pels.renderOrder=6;bed.add(pels);
  // one ring pellet enlarged 60 times above the bed, turning slowly
  const big=mesh(pel(60),holo(0xb8fff2,1));big.position.y=yb+hb/2+0.62;big.rotation.z=0.5;big.renderOrder=6;g.add(big);noAO(big);
  u.anim.push(t=>{bed.rotation.y=Math.sin(t*0.25)*0.35;big.rotation.y=t*0.5;big.rotation.x=Math.sin(t*0.4)*0.3});
  const pl=new THREE.PointLight(0x5fe8d0,0.8,2.6,1.8);pl.position.set(0,0.9,0.3);g.add(pl);
 }

 /* ---------- unit bays painted on the floor: [unit, width, depth, centre x, centre z] in unit coordinates ---------- */
 const bayMat=new THREE.MeshBasicMaterial({color:CAD,transparent:true,opacity:0.3,depthWrite:false});
 const bays=[["dbd",4.0,1.6,0,0],["mw",3.7,1.9,1.05,0],["pem",3.0,2.7,0,-0.25],["tank",3.3,1.8,0.15,0],["col",3.1,3.1,0,0],["hx",3.3,1.4,0.15,0],["cat",1.6,1.6,0,0]];
 function numTex(s,c){const cv=document.createElement("canvas");cv.width=256;cv.height=128;const x=cv.getContext("2d");x.fillStyle=c;x.font="700 92px 'JetBrains Mono',ui-monospace,monospace";x.textBaseline="middle";x.fillText(s,8,68);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
 const bayNums=[];
 bays.forEach(([k,w,d,cx,cz])=>{const u=units[k];const i=UNITS.indexOf(u.def);const sh=new THREE.Shape(),r=0.18,hw=w/2,hd=d/2;
  sh.moveTo(-hw+r,-hd);sh.lineTo(hw-r,-hd);sh.quadraticCurveTo(hw,-hd,hw,-hd+r);sh.lineTo(hw,hd-r);sh.quadraticCurveTo(hw,hd,hw-r,hd);sh.lineTo(-hw+r,hd);sh.quadraticCurveTo(-hw,hd,-hw,hd-r);sh.lineTo(-hw,-hd+r);sh.quadraticCurveTo(-hw,-hd,-hw+r,-hd);
  sh.holes.push(new THREE.Path(sh.getPoints(8).map(p=>new THREE.Vector2(p.x*(1-0.022/hw),p.y*(1-0.022/hd)))));
  const bg=new THREE.Group();bg.position.set(cx,0.006,cz);u.g.add(bg); // floor paint moves with its unit
  const m=mesh(new THREE.ShapeGeometry(sh,8),bayMat.clone());m.rotation.x=-Math.PI/2;noAO(m);m.renderOrder=2;bg.add(m);u.bay=m;
  const nm=mesh(new THREE.PlaneGeometry(0.62,0.31),new THREE.MeshBasicMaterial({map:numTex(String(i+1).padStart(2,"0"),u.def.c),transparent:true,opacity:0.85,depthWrite:false}));
  nm.rotation.x=-Math.PI/2;nm.position.set(-hw+0.42,0.001,hd-0.25);noAO(nm);nm.renderOrder=2;bg.add(nm);bayNums.push([nm,i,u])});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>bayNums.forEach(([m,i,u])=>{m.material.map.dispose();m.material.map=numTex(String(i+1).padStart(2,"0"),u.def.c);m.material.needsUpdate=true}));

 /* ---------- the plant platform under the units: slab, plinths, walkways, trench covers, flow lines (site.js) ---------- */
 const site=buildPlatform({scene,world,units,bays,M,glowMat,T,small});

 /* ---------- pipes (illustrative): microwave reactor product to the heat-recovery exchanger, electrolyzer hydrogen to the tank ---------- */
 scene.updateMatrixWorld(true);
 const W=(k,v)=>units[k].g.localToWorld(v.clone());
 const A=v=>[v.x,v.y,v.z];
 {const o=W("mw",V(0,0.14+0.088*5.2+0.502*5.2+0.04,0)),i=W("hx",units.hx.tubeIn),h=3.55;
  pipe([A(o),[o.x,h,o.z],[i.x,h,o.z],[i.x,h,i.z],A(i)],0xff8a4c,0.055);
  support((o.x+i.x)/2,o.z,h-0.06,0,0.5)}
 for(const [path,c] of units.pem.pipes)pipe(path.map(p=>A(W("pem",V(...p)))),c,0.035); // stack outlets to the gas-liquid separators
 // cooling water to and from the exchanger shell, and the gas line into the column, run down into a floor trench
 {const a=W("hx",units.hx.shellIn),b=W("hx",V(1.9/2-0.4,1.0-0.34-0.24,0));
  pipe([A(a),[a.x,1.95,a.z],[a.x-0.9,1.95,a.z],[a.x-0.9,-0.2,a.z]],0x7fd7ff,0.04);
  pipe([A(b),[b.x,0.22,b.z],[b.x,0.22,b.z+0.9],[b.x,-0.2,b.z+0.9]],0x7fd7ff,0.04)}
 {const c=units.col,a=W("col",c.gasIn),d=W("col",V(Math.cos(0.6)*(0.52+1.1),0,Math.sin(0.6)*(0.52+1.1)));
  pipe([A(a),[d.x,a.y,d.z],[d.x,-0.2,d.z]],0x2fd3c4,0.06)}
 {const p=(x,y,z)=>A(W("dbd",V(x,y,z)));  // thin lab tubing on the DBD rig, from the inserted tube ends of the CAD
  pipe([p(-1.078,1.34,-0.39),p(-1.078,1.34,-0.64),p(-1.078,0.6,-0.64),p(-1.95,0.6,-0.64),p(-1.95,-0.2,-0.64)],0xff7a3d,0.016,{flanges:false});
  pipe([p(1.51,1.34,0),p(1.98,1.34,0),p(1.98,-0.2,0)],0xff7a3d,0.016,{flanges:false})}
 for(const k of Object.keys(units))units[k].g.updateMatrixWorld(true);

 /* ---------- concept stops in the landscape (world.js): 07 farm, 08 water treatment, 10 power ---------- */
 for(const [k,s] of Object.entries(world.stations)){s.group.userData.key=k;units[k]={k,g:s.group,anim:[],em:new THREE.LineBasicMaterial(),def:UNITS.find(x=>x.k===k),station:s}}

 /* ---------- labels (always shown, stronger on hover or selection; click to open the unit) ---------- */
 for(const u of Object.values(units)){const d=document.createElement("button");d.type="button";d.className="label3d lab3d";d.style.setProperty("--c",u.def.c);d.tabIndex=-1;
  d.innerHTML=`<b>${String(UNITS.indexOf(u.def)+1).padStart(2,"0")}</b>`;d.append(" "+u.def.n);
  const o=new CSS2DObject(d);u.label=d;u.lblObj=o;
  if(u.station){if(u.station.label){o.position.copy(u.station.label);scene.add(o)}}   // the site overview has no tag
  else{const b=new THREE.Box3().setFromObject(u.g);o.position.set(0,b.max.y-u.g.position.y+0.35,0);u.g.add(o)}
  d.addEventListener("click",()=>api.select(selected===u.k?null:u.k))}

 /* ---------- CAD models (lazy) ---------- */
 function fitLabel(u){if(u.station)return;const v=u.lblObj.visible;u.lblObj.visible=false;const b=new THREE.Box3();u.g.updateMatrixWorld(true);
  u.g.traverse(o=>{if(o.isMesh&&o.visible&&!o.userData.glow)b.expandByObject(o)});u.lblObj.visible=v;if(!b.isEmpty())u.lblObj.position.y=b.max.y-u.g.position.y+0.35}
 const caps=[];
 function loadCAD(u){const c=u.loadCAD;if(!c)return;
  loadGLB(c.url,gl=>{const root=gl.scene;const parts=[];
   root.traverse(o=>{if(!o.isMesh)return;let p=o;while(p.parent&&p.parent!==root)p=p.parent;const name=(o.name||p.name||"")+"";
    if(c.hide&&c.hide.test(name)){o.visible=false;return}
    const src=o.material,col=(src.color||new THREE.Color(0x9aa6b0)).clone();const hsl={};col.getHSL(hsl);let m;
    if(c.glass&&c.glass.test(name))m=phys({color:0xdaf3ff,metalness:0,roughness:0.05,transparent:true,opacity:0.24,depthWrite:false,side:THREE.DoubleSide,clearcoat:1,envMapIntensity:1.7});
    else if(c.glow&&c.glow.test(name)){m=new THREE.MeshBasicMaterial({color:0xd78bff,toneMapped:false});m.color.multiplyScalar(4);o.userData.glow=true}
    else{const metal=hsl.s<0.25&&hsl.l>0.05&&hsl.l<0.85;m=phys(metal?{color:col.clone().lerp(new THREE.Color(0xd5dce2),0.35),metalness:1,roughness:0.38}:{color:col,metalness:0.05,roughness:0.5,clearcoat:0.4})}
    if(src.dispose)src.dispose();o.material=m;o.castShadow=!m.transparent;o.receiveShadow=!m.transparent;
    if(m.transparent||o.userData.glow){noAO(o)}else if(!(c.inner&&c.inner.test(name)))xrMeshes.push(o);
    if(!m.transparent&&!o.userData.glow&&o.geometry.attributes.position.count<20000){const l=new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry,32),u.em);l.raycast=()=>{};o.add(l)}
    parts.push(o)});
   // explode: each part away from the model centre
   const box=new THREE.Box3().setFromObject(root),ctr=box.getCenter(V());
   let top=root;while(top.children.length===1&&!top.children[0].isMesh)top=top.children[0]; // parts sit under one assembly node in some files
   for(const o of top.children){const b=new THREE.Box3().setFromObject(o);if(b.isEmpty())continue;const pc=b.getCenter(V());o.userData.home=o.position.clone();o.userData.ex=pc.sub(ctr).multiplyScalar(1.1);explodeParts.push(o)}
   u.cadGroup.add(root);renderer.shadowMap.needsUpdate=true;
   if(xray)setXray(true);
   if(!reduce){u.cadGroup.userData.k=u.cadGroup.scale.x;const k=u.cadGroup.userData.k,t0=performance.now();u.cadGroup.scale.setScalar(k*0.001);
    caps.push(now=>{const e=ease(Math.min(1,(now-t0)/900));u.cadGroup.scale.setScalar(k*Math.max(0.001,e));if(e>=1)fitLabel(u);return e<1})}
   else fitLabel(u);
  },()=>{})}

 /* ---------- camera framing ---------- */
 const target=V();
 const size=()=>{const c=renderer.domElement;return [c.clientWidth||host.clientWidth,c.clientHeight||host.clientHeight]}; // the canvas is shorter than the header on phones
 // distance, view offset (fractions of the view: right, up) and look-at spot (view-aligned u, d) for this viewport
 function framing(){const [w,h]=size(),a=w/Math.max(1,h);
  if(w<=760)return {d:(a<0.6?23:a<0.85?19.5:18)*DK,sx:0,sy:-0.04,t:[0.6,-0.6],el:0.2};    // phone: the canvas sits above the text; centre on units 01-03 and 05, with a lower camera so the wind, sea and farm show above the lab
  if(a<1.05)return {d:(a<0.8?26:22)*DK,sx:0,sy:0.1,t:[0.6,-0.6]};              // tablet upright: lab in the upper half, name below
  // landscape: name bottom left, panel top right. Squarer windows step back so the lab's width still fits, and move it less to the right.
  const k=Math.max(0,1.45-a);let d=a>1.9?16.5:a>1.45?17.6:17.6*Math.pow(1.45/a,1.1),sx=0.1-0.12*k,sy=(h<800?-0.075:-0.045)+0.12*k;
  if(w<=1100){d*=1.08;sx+=0.02;sy+=0.04}                                       // narrow desktop: the name takes more of the width, so the lab sits higher and further right
  return {d:d*DK,sx,sy,t:[0,0]}}
 function homeCam(){const {d,t,el:fe}=framing(),el=fe||EL,p=spot(t[0],t[1]);target.set(p[0],1.2,p[2]);
  return V(target.x+Math.sin(AZ)*Math.cos(el)*d,target.y+Math.sin(el)*d,target.z+Math.cos(AZ)*Math.cos(el)*d)}
 camera.position.copy(homeCam()).sub(target).multiplyScalar(reduce?1:1.55).add(target);controls.target.copy(target);
 let tw=null;
 // fly the camera; maxD = zoom limit to set on arrival (far stops raise it on departure, so the flight back is not clamped)
 function flyTo(pos,tgt,dur=1.2,maxD=0){if(reduce){camera.position.copy(pos);controls.target.copy(tgt);if(maxD)controls.maxDistance=maxD;return}tw={p0:camera.position.clone(),t0:controls.target.clone(),p1:pos,t1:tgt,s:performance.now(),d:dur*1000,maxD}}
 if(!reduce)flyTo(homeCam(),target,2.6);

 /* ---------- modes: explode, X-ray ---------- */
 let explode=reduce?0:1.25,explodeTo=0,xray=false;
 const xrCache=new Map();
 function xrMat(m){let x=xrCache.get(m);if(!x){x=m.clone();x.transparent=true;x.opacity=0.1;x.depthWrite=false;xrCache.set(m,x)}return x}
 function setXray(on){xray=on;for(const o of xrMeshes){if(on){if(!o.userData.orig){o.userData.orig=o.material;o.material=xrMat(o.material)}}else if(o.userData.orig){o.material=o.userData.orig;delete o.userData.orig}
   o.castShadow=!on}
  for(const u of Object.values(units)){for(const o of u.xrOnly||[])o.visible=on}
  highlight();if(gtao)gtao.enabled=!on&&aoOK;renderer.shadowMap.needsUpdate=true}

 /* ---------- hover and select ---------- */
 const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();let hovered=null,selected=null,lastMove=0;
 const pickables=Object.values(units).filter(u=>!(u.station&&u.station.nopick)).map(u=>u.g);for(const [g,k] of world.pick){g.userData.key=k;pickables.push(g)}  // the substation opens stop 10, the water intake stop 08
 function pick(ev){const r=renderer.domElement.getBoundingClientRect();ptr.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);
  camera.updateMatrixWorld();ray.setFromCamera(ptr,camera);
  const hit=ray.intersectObjects(pickables,true).find(h=>h.object.visible&&(h.object.isMesh||h.object.isInstancedMesh));let o=hit&&hit.object;while(o&&!o.userData.key)o=o.parent;return o?o.userData.key:null}
 function highlight(){for(const u of Object.values(units)){const on=u.k===hovered||u.k===selected;u.label.classList.toggle("on",on);
   u.em.color.set(on?u.def.c:(xray?CAD:EDGE));u.em.opacity=on?0.95:(xray?0.75:0.42);if(u.bay)u.bay.material.opacity=on?0.75:0.32}
  renderer.domElement.style.cursor=hovered?"pointer":""}
 const api={};
 api.select=k=>{selected=k;highlight();controls.autoRotate=!reduce&&!k;host.classList.toggle("sel",!!k);
  if(k){const u=units[k];const dir=camera.position.clone().sub(controls.target).setY(0).normalize();
   if(u.station){const f=u.station.focus,[w,h]=size(),up=w<=760||w/h<1.05;  // stops out in the landscape
    const dr=f.az===undefined?dir:V(Math.sin(f.az),0,Math.cos(f.az)),d=f.d*(up?f.narrow||1:f.side?Math.pow(Math.max(1,1.45*h/w),0.6):1),t=f.t.clone();  // squarer windows step back
    if(f.side&&!up)t.addScaledVector(V(dr.z,0,-dr.x),f.side);                 // on wide screens the panel covers the right: move the view left
    controls.maxDistance=Math.max(30,d*1.5);
    flyTo(t.clone().addScaledVector(dr,d*Math.cos(f.el)).setY(t.y+d*Math.sin(f.el)),t,2)}
   else{const b=new THREE.Box3().setFromObject(u.g);const c=b.getCenter(V());const sz=b.getSize(V());const d=Math.max(5.5,Math.max(sz.x,sz.y,sz.z)*2.5);
    const t=c.clone().setY(c.y-sz.y*0.1); // aim a little low so the unit sits above the name
    flyTo(t.clone().addScaledVector(dir,d).setY(t.y+d*0.4),t,1.2,30)}}
  else flyTo(homeCam(),target,1.6,30);
  onSelect&&onSelect(k)};
 api.reset=()=>{api.select(null);explodeTo=0;setXray(false)};
 api.explode=on=>{explodeTo=on?1:0};
 api.xray=on=>setXray(on);
 api.look=(az,el,d,x=0,y=1.2,z=0)=>{tw=null;controls.autoRotate=false;controls.maxDistance=Math.max(30,d*1.2);controls.target.set(x,y,z);camera.position.set(x+Math.sin(az)*Math.cos(el)*d,y+Math.sin(el)*d,z+Math.cos(az)*Math.cos(el)*d);controls.update()}; // for checks in the browser console
 api.info=()=>{renderer.info.autoReset=false;renderer.info.reset();renderer.render(scene,camera);const r={...renderer.info.render,gtao:!!(gtao&&gtao.enabled),dpr};renderer.info.autoReset=true;return r}; // for checks in the browser console
  const cv=renderer.domElement;
 cv.addEventListener("pointermove",ev=>{if(!fine)return;const n=performance.now();if(n-lastMove<45)return;lastMove=n;const k=pick(ev);if(k!==hovered){hovered=k;highlight()}});
 cv.addEventListener("pointerleave",()=>{hovered=null;highlight()});
 let down=null;cv.addEventListener("pointerdown",ev=>{down=[ev.clientX,ev.clientY]});
 cv.addEventListener("pointerup",ev=>{if(!down||Math.hypot(ev.clientX-down[0],ev.clientY-down[1])>6)return;const k=pick(ev);if(k||selected)api.select(k&&k!==selected?k:null)});
 controls.addEventListener("start",()=>{if(tw&&tw.maxD&&camera.position.distanceTo(controls.target)<=tw.maxD)controls.maxDistance=tw.maxD;tw=null});

 /* ---------- post-processing: MSAA, ambient occlusion, bloom ---------- */
 const rt=new THREE.WebGLRenderTarget(2,2,{type:THREE.HalfFloatType,samples:small?0:4});
 const composer=new EffectComposer(renderer,rt);composer.setPixelRatio(dpr);
 composer.addPass(new RenderPass(scene,camera));
 let gtao=null,aoOK=hi;
 if(hi){gtao=new GTAOPass(scene,camera,2,2);gtao.output=GTAOPass.OUTPUT.Default;gtao.blendIntensity=0.85;
  gtao.updateGtaoMaterial({radius:0.6,distanceExponent:1.5,thickness:1.4,scale:1,samples:12});
  gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:10});
  const ov=gtao._overrideVisibility.bind(gtao); // also leave glows, glass and floor paint out of the occlusion pass
  gtao._overrideVisibility=function(){ov();scene.traverse(o=>{if((o.userData.noAO||(o.isMesh&&o.material&&o.material.transparent))&&o.visible){o.visible=false;this._visibilityCache.push(o)}})};
  composer.addPass(gtao)}
 const bloom=new UnrealBloomPass(new THREE.Vector2(256,256),0.55,0.4,1.5);composer.addPass(bloom);
 composer.addPass(new OutputPass());

 function resize(){const [w,h]=size();if(!w||!h)return;world.setPixelRatio(dpr);renderer.setSize(w,h,false);composer.setSize(w,h);labels.setSize(w,h);
  bloom.resolution.set(w/2,h/2);camera.aspect=w/h;const {sx,sy}=framing();if(sx||sy)camera.setViewOffset(w,h,-w*sx,h*sy,w,h);else camera.clearViewOffset();camera.updateProjectionMatrix()}
 /* name tags stay inside the view, below the site header and clear of the control panel */
 const deckMid=world.W(world.C.u,0,world.C.d);
 const hudBox=hud&&(hud.querySelector(".box")||hud),pv=V();let hudR=null,txtR=null,topMin=70;
 const txtEls=[host.querySelector(".ov .eyebrow"),host.querySelector(".ov h1")].filter(Boolean),rng=document.createRange();
 function measureTags(){const c=host.getBoundingClientRect();
  topMin=Math.max(4,(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr"))||64)+6-(c.top+scrollY));
  for(const u of Object.values(units)){u.lw=u.label.offsetWidth;u.lh=u.label.offsetHeight}
  const b=hudBox&&hudBox.getBoundingClientRect();hudR=b&&b.width&&b.height?[b.left-c.left-8,b.top-c.top-6,b.right-c.left+8,b.bottom-c.top+6]:null;
  txtR=null;for(const e of txtEls){rng.selectNodeContents(e);const r=rng.getBoundingClientRect();if(!r.width)continue;const q=[r.left-c.left-6,r.top-c.top-4,r.right-c.left+6,r.bottom-c.top+4];
   txtR=txtR?[Math.min(txtR[0],q[0]),Math.min(txtR[1],q[1]),Math.max(txtR[2],q[2]),Math.max(txtR[3],q[3])]:q}}
 function placeLabels(){const [w,h]=size(),far=camera.position.distanceTo(deckMid)>62;
  for(const u of Object.values(units)){const el=u.label;if(!u.lblObj.visible||!el.isConnected)continue;
   if(!u.lw){u.lw=el.offsetWidth;u.lh=el.offsetHeight;if(!u.lw)continue}
   pv.setFromMatrixPosition(u.lblObj.matrixWorld).project(camera);
   const x=(pv.x*.5+.5)*w,y=(-pv.y*.5+.5)*h,l=x-u.lw/2,t=y-u.lh/2;let dx=0,dy=0,behind=false;
   if(x<0||x>w||(far&&!u.station))behind=true;                                    // anchor off to the side, or a unit seen from far out: hide the tag
   else if(y>=0&&y<=h){                                                           // only tags of units in view
    if(l<6)dx=6-l;else if(l+u.lw>w-6)dx=w-6-l-u.lw;
    if(t<topMin)dy=topMin-t;
    if(hudR){const L=l+dx,T=t+dy,need=L+u.lw-hudR[0];if(need>0&&L<hudR[2]&&T+u.lh>hudR[1]&&T<hudR[3]){if(need<=u.lw*0.6)dx-=need;else behind=true}}
    if(txtR&&!selected){const L=l+dx,T=t+dy;if(L<txtR[2]&&L+u.lw>txtR[0]&&T<txtR[3]&&T+u.lh>txtR[1]){const up=T+u.lh-txtR[1];if(up<=40&&T-up>=topMin)dy-=up;else behind=true}}} // keep tags off the name // slide left of the panel; hide the tag when the unit itself is behind it
   const v=dx||dy?`${dx.toFixed(1)}px ${dy.toFixed(1)}px`:"";if(el.style.translate!==v)el.style.translate=v;
   const vis=behind?"hidden":"";if(el.style.visibility!==vis)el.style.visibility=vis}}
 if(hudBox)new ResizeObserver(measureTags).observe(hudBox);
 document.fonts&&document.fonts.ready.then(measureTags);
 const ro=new ResizeObserver(()=>{resize();measureTags()});ro.observe(host);ro.observe(renderer.domElement);resize();measureTags();
 let visible=true;new IntersectionObserver(([en])=>{visible=en.isIntersecting}).observe(host);

 /* ---------- loop, with a quality step-down on slow devices ---------- */
 let last=performance.now(),frame=0,slow=0,samples=[],moving=true;
 Object.values(units).forEach(u=>u.loadCAD&&setTimeout(()=>loadCAD(u),u.k==="dbd"?150:450));
 renderer.setAnimationLoop(()=>{
  if(!visible||document.hidden){last=performance.now();return}
  const now=performance.now(),dt=Math.min((now-last)/1000,0.05);last=now;T.value+=dt;frame++;
  if(tw){const k=Math.min(1,(now-tw.s)/tw.d),e=ease(k);camera.position.lerpVectors(tw.p0,tw.p1,e);controls.target.lerpVectors(tw.t0,tw.t1,e);if(k>=1){if(tw.maxD)controls.maxDistance=tw.maxD;tw=null}}
  if(Math.abs(explode-explodeTo)>0.001){explode+=(explodeTo-explode)*(reduce?1:Math.min(1,dt*(explode>1?1.5:3.6)));for(const o of explodeParts)o.position.copy(o.userData.home).addScaledVector(o.userData.ex,explode);moving=true}
  else if(moving){moving=false;for(const u of Object.values(units))fitLabel(u)} // name tags follow the parts once they settle
  if(moving||caps.length||frame<4)renderer.shadowMap.needsUpdate=true;
  for(let i=caps.length-1;i>=0;i--)if(caps[i](now)===false)caps.splice(i,1);
  if(!reduce||frame%6===0){for(const u of Object.values(units))for(const f of u.anim)f(T.value);if(!reduce||frame<7)world.update(T.value)}
  if(controls.autoRotate){const az=controls.getAzimuthalAngle();if(az>AZ+0.38)controls.autoRotateSpeed=0.2;else if(az<AZ-0.38)controls.autoRotateSpeed=-0.2} // sway about the home view
  controls.update();composer.render();labels.render(scene,camera);placeLabels();
  if(frame>90&&frame<400){samples.push(dt);if(samples.length===60){const s=samples.slice().sort((a,b)=>a-b)[30];samples=[];
    if(s>0.03&&gtao&&gtao.enabled){gtao.enabled=false;aoOK=false}else if(s>0.036&&dpr>1){dpr=1;renderer.setPixelRatio(1);composer.setPixelRatio(1);resize()}}}
 });

 /* ---------- HUD ---------- */
 let onSelect=null;
 if(hud){const info=hud.querySelector(".info"),list=hud.querySelector("ul"),tools=hud.querySelector(".tools");
  const show=k=>{list.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
   if(!k){info.hidden=true;return}const d=UNITS.find(u=>u.k===k);info.hidden=false;info.textContent="";
   const h=document.createElement("h3");h.textContent=d.n;const kk=document.createElement("p");kk.className="k";kk.textContent=d.kick;
   const t=document.createElement("p");t.className="t";t.textContent=d.t;const m=document.createElement("p");m.className="cadnote";m.textContent=d.m;
   let lg=null;if(d.legend){lg=document.createElement("ul");lg.className="lg";   // flow legend: colour, name, route
    for(const [c,nm,tx] of d.legend){const li=document.createElement("li"),i=document.createElement("i"),s=document.createElement("span"),b=document.createElement("b");i.style.setProperty("--c",c);b.textContent=nm;s.append(b," "+tx);li.append(i,s);lg.appendChild(li)}}
   const ls=document.createElement("p");ls.className="ln";
   if(BENCH[k]&&document.getElementById("bench")){const a=document.createElement("a");a.href="#bench";a.dataset.bench=BENCH[k];a.textContent="Run the numbers ↓";ls.appendChild(a)}   // opens this unit in the process bench below
   for(const[l,href]of d.links){const a=document.createElement("a");a.href=href;a.textContent=l+" →";ls.appendChild(a)}
   info.append(h,kk,t,...(lg?[lg]:[]),m,ls)};
  onSelect=show;
  list.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b)api.select(b.getAttribute("aria-pressed")==="true"?null:b.dataset.k)});
  tools.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const m=b.dataset.m;
   if(m==="reset"){api.reset();tools.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"));return}
   const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);api[m](on)});
  const tg=hud.querySelector(".toggle"),body=hud.querySelector(".body");
  if(tg){const mq=matchMedia("(max-width:760px),(max-width:1100px) and (orientation:portrait)");const set=o=>{tg.setAttribute("aria-expanded",o);body.hidden=!o};set(!mq.matches);tg.addEventListener("click",()=>set(body.hidden))}}
 addEventListener("lab:select",ev=>{if(units[ev.detail])api.select(ev.detail)});   // "Show in the 3D scene" in the process bench
 return api;
}
