// Home page: a model plant that ties MJ's research to its resources and uses, with twelve stops.
// The model, its light and the maps are made in Blender (path-traced, day and night) and packed into
// assets/models/plant.bin and assets/img/plant/*.webp; this file draws them. Units 01 and 02 are MJ's own CAD, 09 has the
// dimensions of that CAD. Everything else is illustrative and not to scale.
// Bundled by esbuild into assets/js/plant.js (see README).
import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";

/* Stops that have a calculator in the process bench (src/bench): stop key -> bench unit. */
const BENCH={dbd:"dbd",mw:"mw",pem:"pem",col:"cc",hx:"mw",farm:"dbd",power:"plant",fuel:"plant",site:"plant"};
/* Texts of the stops: facts only from the site data (CV, projects, code), the design files, cited papers and stoichiometry. */
const UNITS=[
 {k:"dbd",n:"DBD plasma reactor",kick:"Plasma · SDU and PSI",
  t:"Operates dielectric barrier discharge (DBD) plasma reactors in the Power-to-X Lab at CIM, SDU Energy Systems, and ran neutron-imaging experiments on a plasma DBD reactor at the ICON beamline, Paul Scherrer Institute. At Shiraz University: non-thermal plasma (DBD) CO2 splitting experiments.",
  m:"CAD: quartz tube and GL14 ports from my tubular DBD design. Electrodes and discharge are illustrative.",
  links:[["Open the CAD","design-tubular-dbd.html"],["Neutron imaging","project-neutron-imaging-psi.html"]]},
 {k:"mw",n:"Microwave plasma reactor",kick:"Plasma · reactor design",
  t:"Project: dual-injection microwave plasma reactor for CO₂-to-syngas and green methanol precursors. The CAD shows my three-pass microwave catalytic reactor concept: up through a quartz microwave plasma tube, down through a sealed annular catalyst bed, then up a counter-currently cooled outer annulus.",
  m:"CAD: three-pass microwave reactor, rev 2.0, cut open; only some of the catalyst pellets are drawn. Waveguide run, generator and plasma glow are illustrative.",
  links:[["Open the CAD","design-three-pass-mw.html"],["Project","project-microwave-plasma-reactor.html"]]},
 {k:"pem",n:"PEM electrolyzer stack",kick:"Hydrogen · models",
  t:"PEM water electrolysis: an electrolyzer model with adaptive mesh refinement and a Jacobian-free Newton–Krylov solver (Python), a hydrogen and oxygen crossover and supersaturation model for the membrane (Julia), and MLP and LSTM models trained on a 5,000-point simulated electrolyzer dataset. At Koç University: an AI-based safety model for electrolysis systems.",
  m:"Illustrative model, not to scale.",
  links:[["Hydrogen work","research.html#h2"]]},
 {k:"tank",n:"Hydrogen storage tank",kick:"Hydrogen safety · Koç University",
  t:"Python consequence model for hydrogen-vessel ruptures: fireball size and duration, thermal-radiation footprint, blast-wave decay and fragment trajectories. Developed in a doctoral position at Koç University, in the ProSafe Doctoral Network for Improved Process Safety.",
  m:"Illustrative model, not to scale.",
  links:[["Project","project-hydrogen-tank-explosion.html"]]},
 {k:"col",n:"CO₂ capture column",kick:"CO₂ capture · models",
  t:"Physics-informed machine learning for CO₂ capture in amines, validated leave-one-DOI-out on the ccs-98 amine benchmark (98 molecules); an equilibrium model of CO₂ solubility in MDEA/PZ blends; and a CO₂ capture cost calculator with sensitivity analysis.",
  m:"Illustrative model, not to scale, cut open to show the packed beds.",
  links:[["Project","project-pinn-co2-amines.html"],["CO₂ work","research.html#co2"]]},
 {k:"hx",n:"Heat-recovery exchanger",kick:"Process and techno-economics",
  t:"Rapid cooling and heat recovery for electrified CO₂-to-CO conversion at SDU-CIM, and energy, exergy, economic and environmental (4E) assessments, including a plasma CO₂-to-methanol cogeneration system with heat recovery. Code: the aspen-energy-exergy Python package for Aspen Plus results.",
  m:"Illustrative shell-and-tube model, cut open to show the tube bundle.",
  links:[["Project","project-co2-to-co-heat-recovery.html"],["aspen-energy-exergy","project-aspen-energy-exergy.html"]]},
 {k:"farm",n:"Electrified farm",kick:"Concept · agriculture",
  t:"My paper on a geothermal-driven polygeneration system combines PEM electrolysis with non-thermal plasma ammonia synthesis (baseline levelized cost of ammonia about 7.6 $/kg). Plasma nitrogen fixation is reviewed by Patil et al. (2015), and plasma-activated water for food and agriculture by Thirumdas et al. (2018). A hydrogen fuel cell (H₂ + ½O₂ → H₂O) has water as its only product: 18.015 / 2.016 = 8.94 kg of water per kg of H₂.",
  m:"Concept scene, illustrative and not to scale: greenhouses with grow lights, a plasma unit, an ammonia tank and a fuel-cell tractor.",
  links:[["Ammonia paper","project-geothermal-plasma-ammonia.html"],["Patil 2015","https://doi.org/10.1016/j.cattod.2015.05.005"],["Thirumdas 2018","https://doi.org/10.1016/j.tifs.2018.05.007"],["PEM fuel cell paper","project-pemfc-ceo2-tic.html"]]},
 {k:"water",n:"Plasma water treatment",kick:"Concept · water",
  t:"Plasma in contact with water makes reactive species that attack contaminants and can mineralize them. Foster (2017) sees a role for plasma in removing micropollutants from drinking water and from wastewater meant for reuse; reviews by Locke et al. (2006) and Jiang et al. (2014). Water electrolysis consumes water: by stoichiometry (H₂O → H₂ + ½O₂), at least 18.015 / 2.016 = 8.94 kg per kg of H₂.",
  m:"Concept scene, illustrative and not to scale: clarifier, plasma treatment tower and clean-water tank.",
  links:[["Foster 2017","https://doi.org/10.1063/1.4977921"],["Locke 2006","https://doi.org/10.1021/ie050981u"],["Jiang 2014","https://doi.org/10.1016/j.cej.2013.09.090"]]},
 {k:"cat",n:"Catalyst bed design",kick:"Catalysis · electrified reactor",
  t:"From my three-pass microwave reactor CAD: a sealed annular catalyst bed (effective radii 40–63 mm, 23 mm radial thickness, 196 mm high) filled with ring pellets (as drawn: 7.2 mm outer diameter, about 2.9 mm bore, 8.0 mm long), held by retainers with 72 × Ø7.5 mm holes; design void fraction 0.42. The 2020 plasma catalysis roadmap (Bogaerts et al.) names the key challenge: cost-effective, highly active and stable catalysts made for the plasma environment. An electrical heating scheme for a metal tube reactor makes heating and catalyst use more uniform (Wismann et al. 2019).",
  m:"Bed and pellet shapes from my CAD, enlarged and cut open. Fewer pellets are drawn than the bed holds.",
  links:[["Open the CAD","design-three-pass-mw.html"],["Roadmap 2020","https://doi.org/10.1088/1361-6463/ab9048"],["Wismann 2019","https://doi.org/10.1126/science.aaw8775"]]},
 {k:"power",n:"Wind, solar and wave power",kick:"Concept · renewable power",
  t:"Electricity from onshore and offshore wind, solar fields and wave energy converters runs along the teal lines to the site substation, and from there in the floor trench to the electrolyzer and the plasma reactors. By the standard enthalpy of formation of liquid water, −285.83 kJ/mol (CODATA value in the NIST Chemistry WebBook), splitting water into hydrogen and oxygen takes up 285.83 / 2.016 = 141.8 MJ, or 39.4 kWh, per kg of H₂. Making chemicals with electricity is discussed by Van Geem, Galvita and Marin (2019).",
  m:"Illustrative, not to scale: turbines, offshore substation, solar tables, buoys and attenuators are simplified.",
  links:[["Van Geem 2019","https://doi.org/10.1126/science.aax5179"],["NIST WebBook: water","https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2"],["Research","research.html"]]},
 {k:"fuel",n:"Fuels and chemicals",kick:"Concept · Power-to-X products",
  t:"Where the products leave the site: storage tanks and a loading bay. My 4E paper assesses a non-thermal plasma reverse water gas shift reactor with heat recovery, integrated in a cogeneration system that makes 0.27 kg/s of methanol, and my microwave reactor project targets CO₂-to-syngas and green methanol precursors. By stoichiometry (CO₂ + 3H₂ → CH₃OH + H₂O), one kg of methanol takes at least 44.009 / 32.042 = 1.37 kg of CO₂ and 6.048 / 32.042 = 0.19 kg of H₂. Ammonia (N₂ + 3H₂ → 2NH₃) takes 6.048 / 34.062 = 0.18 kg of H₂ per kg.",
  m:"Concept scene, illustrative and not to scale: three storage tanks in a bund, a loading bay and a tanker truck.",
  links:[["Methanol paper","project-plasma-co2-methanol.html"],["Microwave reactor","project-microwave-plasma-reactor.html"],["Ammonia paper","project-geothermal-plasma-ammonia.html"]]},
 {k:"site",n:"Integrated plant site",kick:"Concept · integration",
  t:"How the scene ties the technology to its resources and uses: each line colour is one flow. Power-to-X demonstration projects in Europe are reviewed by Wulf, Zapp and Schreiber (2020).",
  legend:[["#34e0d0","Electricity","from wind, solar and wave power to the substation, then to the electrolyzer and the plasma reactors"],
   ["#4ea3ff","Water","from the treatment plant to the electrolyzer and the heat exchanger, and to the farm"],
   ["#b9dcff","Hydrogen","from the electrolyzer to the storage tank"],
   ["#e8ecef","CO₂","from the capture column to the plasma reactors"],
   ["#ffb347","Products","from the plasma reactors to the fuel terminal"],
   ["#4fd67a","Ammonia","from storage to the farm"]],
  m:"Concept scene, illustrative and not to scale. Not a real plant layout.",
  links:[["Wulf 2020","https://doi.org/10.3389/fenrg.2020.00191"],["Research","research.html"]]}
];

/* ---------- views: target, distance, azimuth and elevation (degrees); z is up, the front of the model faces -y ---------- */
const FRAME=10/7,FOV=15.6;                    // the posters and the home view share this frame
const HOME={t:[-.15,-.35,.35],d:74.5,az:-30,el:33};
const VIEWS={dbd:[[-4.35,-5.0,.95],19,-24,25],mw:[[-.1,-5.1,1.6],20,-32,17],pem:[[-4.7,-1.5,.95],17.5,-32,30],tank:[[-2.7,-1.7,1.6],17,-30,20],col:[[-.75,-1.25,2.4],24,-34,16],
 hx:[[2.2,-1.75,1.25],16,-26,30],farm:[[8.7,.4,.35],34,-32,31],water:[[-9.3,-4.8,.75],25,-30,28],cat:[[2.7,-5.5,1.2],15.5,-28,19],power:[[1.0,4.3,2.3],52,-30,21],fuel:[[8.7,-5.1,.6],29,-28,27],site:[[-.15,-.2,.35],80,-30,46]};
const rad=Math.PI/180,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const reduce=matchMedia("(prefers-reduced-motion: reduce)"),darkOS=matchMedia("(prefers-color-scheme: dark)");
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==="dark":darkOS.matches};
const asset=p=>new URL("../"+p,import.meta.url).href;

/* ---------- the packed model ---------- */
async function readModel(){
 const r=await fetch(asset("models/plant.bin"));if(!r.ok||!r.body)throw new Error("model "+r.status);
 const buf=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),hl=new DataView(buf).getUint32(0,true);
 const H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),A={};let off=4+hl;
 for(const a of H.arrays){const n=a.len,by=a.bits/8,u=new Uint8Array(buf,off,n*a.c*by);off+=n*a.c*by;
  if(a.raw){const I=new Uint32Array(n);let hw=0;for(let i=0;i<n;i++){const x=hw-(u[i]|u[n+i]<<8|u[2*n+i]<<16);I[i]=x;if(x===hw)hw++}A[a.n]=I;continue}   // indices: distance to the highest index so far
  const o=new (by===2?Int16Array:Uint8Array)(n*a.c);                                                                                              // others: byte planes of zigzag deltas
  for(let c=0;c<a.c;c++){let s=0;const b=c*by*n;for(let i=0;i<n;i++){const z=by===2?u[b+i]|u[b+n+i]<<8:u[b+i];s+=z&1?-(z+1>>1):z>>1;o[i*a.c+c]=s}}
  A[a.n]=o}
 return {H,A}}

/* ---------- shaders ---------- */
const COMMON=`
uniform float uMix,uT,uAz,uSel,uHi;uniform vec3 uSun,uMoon;
vec3 oct(vec2 e){vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return normalize(n);}
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float strip(float a,float c,float w,float s){return smoothstep(w+s,max(0.,w-s),abs(mod(a-c+3.14159,6.28318)-3.14159));}
/* what a surface mirrors: a studio with tall strip lights and dark flags that follow the camera half way, g = roughness */
vec3 studio(vec3 r,float g){
 float a=atan(r.x,-r.y)-uAz,z=r.z,s=.06+g*.75,v=smoothstep(-1.02,-.7+s*.4,z)*smoothstep(1.,.5,z);
 float b=mix(.42,.62,smoothstep(-.6,.1,z))+.42*smoothstep(-s,.5+s,z);
 b=mix(b,.07,(1.-.65*g)*v*strip(a,-1.62,.26,s));b=mix(b,.06,(1.-.65*g)*v*strip(a,.42,.24,s));b=mix(b,.1,(.8-.6*g)*v*strip(a,2.1,.24,s));
 float l=v*(2.7*strip(a,-.86,.34,s)+1.5*strip(a,1.12,.18,s)+1.2*strip(a,-2.6,.4,s));
 vec3 day=(b+l*(1.-.45*g))*mix(vec3(.94,.97,1.),vec3(1.,.97,.93),clamp(l,0.,1.));
 day+=vec3(1.,.95,.86)*mix(6.,.5,sqrt(g))*pow(max(dot(r,uSun),0.),mix(220.,5.,sqrt(g)));
 vec3 night=vec3(.020,.032,.062)+vec3(.05,.08,.15)*smoothstep(-.2,.9,z)+v*(vec3(.34,.44,.62)*strip(a,-.86,.2,s)+vec3(.42,.30,.18)*strip(a,1.12,.12,s)+vec3(.24,.12,.42)*strip(a,-2.6,.35,s));
 night+=vec3(.55,.7,1.)*mix(1.2,.12,sqrt(g))*pow(max(dot(r,uMoon),0.),mix(160.,5.,sqrt(g)));
 return mix(day,night,uMix);}
vec3 focus(vec3 c,float st){float o=abs(st-uSel)<.5?0.:uHi;float l=dot(c,vec3(.3,.55,.15));return mix(c,mix(vec3(l)*.85+.07,vec3(l)*.5,uMix),mix(.2,.36,uMix)*o);}`;
const FINISH=`
gl_FragColor.rgb*=mix(.99,1.55,uMix);
#include <tonemapping_fragment>
#include <colorspace_fragment>
{vec3 c=gl_FragColor.rgb/max(gl_FragColor.a,1e-4);c=mix(c,c*c*(3.-2.*c),mix(.9,.62,uMix));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.24),0.,1.);gl_FragColor.rgb=c*gl_FragColor.a;}`;
const VERT=`
uniform float uSc;uniform sampler2D uPal;attribute vec3 aM;
#ifdef BAKED
attribute vec3 aD,aL;varying vec3 vL;uniform float uDS,uNS;
#endif
#ifdef NRM
attribute vec2 aN;varying vec3 vN;
#endif
#ifdef ROTOR
uniform vec4 uHub[8];uniform vec3 uAxis;
#endif
#ifdef FLOW
attribute float aU;varying float vU;
#endif
varying vec3 vP,vC;varying vec4 vM;varying float vS;
${COMMON}
void main(){
 int i=int(aM.x+.5);vec4 a=texelFetch(uPal,ivec2(i,0),0);vM=texelFetch(uPal,ivec2(i,1),0);vC=a.rgb;vS=aM.y;vec3 p=position*uSc;
#ifdef NRM
 vN=oct(aN);
#endif
#ifdef BAKED
 vM.w=a.w;vL=mix(aD*aD*uDS,aL*aL*uNS,uMix);
 if(aM.z>.5){float k=aM.z;p.z+=.045*sin(uT*1.3+p.x*1.1+p.y*.7);}   /* buoys and floats ride the waves */
#endif
#ifdef ROTOR
 vec4 h=uHub[int(aM.z+.5)];float t=h.w,c=cos(t),s=sin(t);vec3 q=p-h.xyz;p=h.xyz+q*c+cross(uAxis,q)*s+uAxis*dot(uAxis,q)*(1.-c);vN=vN*c+cross(uAxis,vN)*s+uAxis*dot(uAxis,vN)*(1.-c);
#endif
#ifdef FLOW
 vU=aU*327.67;
#endif
 vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const HEAD=`varying vec3 vP,vC;varying vec4 vM;varying float vS;${COMMON}`;
const FRAG={
solid:`${HEAD}varying vec3 vL,vN;
void main(){vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.),V=normalize(cameraPosition-vP);float nv=max(dot(N,V),0.),g=vM.x,l=dot(vL,vec3(.33)),o=clamp(l/mix(.62,.12,uMix),0.,1.15);
 vec3 R=reflect(-V,N),e=studio(R,g);float F=.04+.96*pow(1.-nv,5.);
 vec3 d=vC*vL+e*o*F*(1.-g*.75)*(.55+vM.y),m=vC*(e*(.12+.88*o)+vL*.22)*(1.+.35*F);
 gl_FragColor=vec4(focus(mix(d,m,vM.w),vS),1.);${FINISH}}`,
rotor:`${HEAD}varying vec3 vN;
void main(){vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.);
 vec3 L=mix(vec3(.86,.93,1.)*(.27+.19*N.z)+vec3(1.06,1.01,.93)*max(dot(N,uSun),0.),vec3(.034,.058,.116)*(.7+.5*N.z)+vec3(.09,.115,.165)*max(dot(N,uMoon),0.),uMix);gl_FragColor=vec4(focus(vC*L,vS),1.);${FINISH}}`,
flat:`${HEAD}uniform sampler2D uD,uN;uniform vec4 uBox;uniform float uDS,uNS;
void main(){vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);vec3 a=texture2D(uD,uv).rgb,b=texture2D(uN,uv).rgb,L=mix(a*a*uDS,b*b*uNS,uMix);
 float r=vM.x>.86?.86+.28*mix(noise(vP.xy*5.),noise(vP.xy*23.),.55):.97+.06*noise(vP.xy*9.);
 vec3 V=normalize(cameraPosition-vP);float F=pow(1.-max(V.z,0.),5.);gl_FragColor=vec4(focus(vC*L*r+studio(reflect(-V,vec3(0.,0.,1.)),.7)*F*.12,vS),1.);${FINISH}}`,
sea:`${HEAD}uniform sampler2D uD,uN,uSea;uniform vec4 uBox;uniform float uDS,uNS;
void main(){vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy),q=vP.xy;vec3 a=texture2D(uD,uv).rgb,b=texture2D(uN,uv).rgb,L=mix(a*a*uDS,b*b*uNS,uMix);float s=texture2D(uSea,uv).r,c=s*s*9.;
 vec2 g=vec2(0.);g+=.05*cos(dot(q,vec2(1.7,.9))*1.5+uT*.9)*vec2(1.7,.9);g+=.045*cos(dot(q,vec2(-.8,1.9))*2.1+uT*1.1)*vec2(-.8,1.9);g+=.028*cos(dot(q,vec2(2.9,-1.3))*2.6-uT*1.4)*vec2(2.9,-1.3);
 float n1=noise(q*3.1+vec2(uT*.35,-uT*.2)),n2=noise(q*9.7-vec2(uT*.4,uT*.3));g+=vec2(n1-.5,n2-.5)*.22;g*=smoothstep(.0,1.4,c)*.8+.2;
 vec3 N=normalize(vec3(-g*.62,1.)),V=normalize(cameraPosition-vP),R=reflect(-V,N);float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);
 vec3 w=mix(vec3(.09,.40,.44),vec3(.012,.125,.215),smoothstep(.0,2.8,c+n1*.4));w*=.92+.16*n1;
 vec3 sky=mix(mix(vec3(.80,.89,.96),vec3(.36,.56,.76),smoothstep(0.,.9,R.z)),mix(vec3(.05,.075,.12),vec3(.012,.02,.04),smoothstep(0.,.8,R.z)),uMix);vec3 col=w*(L+.05)+sky*F;col+=mix(vec3(1.,.95,.86)*2.2,vec3(.5,.62,.9)*.5,uMix)*pow(max(dot(R,mix(uSun,uMoon,uMix)),0.),90.)*clamp(L.g*1.3,0.,1.);
 float f=smoothstep(.30,.0,abs(fract(c*1.15-uT*.10+n1*.35)-.5))*smoothstep(1.15,.15,c)*smoothstep(.02,.12,c)*(.4+.6*n2)+smoothstep(.16,.03,c)*.55;col=mix(col,vec3(.93)*L,clamp(f,0.,1.)*.75);
 gl_FragColor=vec4(focus(col,vS),1.);${FINISH}}`,
flow:`${HEAD}varying float vU;uniform float uFl;
void main(){float p=fract(vU*.42-uT*.42),k=smoothstep(0.,.55,p)*smoothstep(1.,.93,p);vec3 c=mix(vC*(.62+.30*k)+vec3(.16)*k*k,vC*(.34+.62*k)+vec3(.10)*k*k,uMix);
 gl_FragColor=vec4(mix(focus(c,vS),c*1.15,uFl),1.);${FINISH}}`,
glow:`${HEAD}void main(){float f=vM.z>2.5?1.+.10*sin(uT*21.+vP.x*9.)*sin(uT*6.3+vP.z*4.):1.;vec3 c=vC*mix(.62+.14*vM.z,.5+.45*vM.z,uMix)*f;gl_FragColor=vec4(focus(c,vS),1.);${FINISH}}`,
glass:`${HEAD}varying vec3 vN;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);if(dot(N,V)<0.)N=-N;float f=pow(1.-max(dot(N,V),0.),2.2),a=vC.r;float k=mix(.07,.62,f)*a;gl_FragColor=vec4(studio(reflect(-V,N),.04),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 float al=clamp(k*.8+.02+vM.x,0.,1.);gl_FragColor=vec4(gl_FragColor.rgb*k,al*(1.-.35*uMix));}`};
const FLOOR=`varying vec2 vUv;uniform sampler2D uF;uniform float uMix;void main(){vec2 e=smoothstep(vec2(0.),vec2(.12),vUv)*smoothstep(vec2(1.),vec2(.88),vUv);vec3 t=texture2D(uF,vUv).rgb;gl_FragColor=vec4(0.,0.,0.,mix(t.r*.62,t.g*.75,uMix)*e.x*e.y);}`;
const HALOV=`attribute vec4 aC;attribute float aR;varying vec4 vC;uniform float uH,uMix;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=aR*uH/-m.z;vC=aC;}`;
const HALOF=`varying vec4 vC;uniform float uMix;void main(){float d=length(gl_PointCoord-.5)*2.,k=pow(max(0.,1.-d),2.6);float s=mix(vC.w,1.,uMix);gl_FragColor=vec4(vC.rgb*k*s*.5,k*s*.10);}`;

/* ---------- scene ---------- */
function build({H,A},maps,renderer){
 const S=new THREE.Scene(),U={uMix:{value:isDark()?1:0},uT:{value:0},uAz:{value:0},uSel:{value:-1},uHi:{value:0},uFl:{value:0},uSc:{value:H.sc},uDS:{value:H.ds},uNS:{value:H.ns},uBox:{value:new THREE.Vector4(...H.box)},
  uSun:{value:new THREE.Vector3(-.7068,-.2296,.6691)},uMoon:{value:new THREE.Vector3(.6958,.3700,.6157)},uD:{value:maps.day},uN:{value:maps.night},uSea:{value:maps.sea},uF:{value:maps.floor},uH:{value:1}};
 const n=H.pal.length,P=new Float32Array(n*8);                                    // palette: colour, metal | roughness, coat, glow, metal
 H.pal.forEach((d,i)=>{const g=d.cls==="glow",c=d.cls==="glass"?[d.name.startsWith("greenhouse")?.62:1,0,0]:d.col;P.set([...c,d.metal||0],i*4);P.set([d.cls==="glass"?(d.name.startsWith("cab")?.45:0):(d.rough??1),d.coat||0,g?d.s:0,0],(n+i)*4)});
 const T=new THREE.DataTexture(P,n,2,THREE.RGBAFormat,THREE.FloatType);T.needsUpdate=true;U.uPal={value:T};
 const hubs=H.rot.map(r=>new THREE.Vector4(r[0],r[1],r[2],0));while(hubs.length<8)hubs.push(new THREE.Vector4());U.uHub={value:hubs};U.uAxis={value:new THREE.Vector3(...H.rot[0].slice(3,6))};
 const part=(g,frag,def,opt={})=>{const q=new THREE.BufferGeometry(),B=(a,c,nm)=>new THREE.BufferAttribute(a,c,nm);q.setIndex(B(A[g+".I"],1));q.setAttribute("position",B(A[g+".P"],3,true));q.setAttribute("aM",B(A[g+".M"],3));
  if(def.NRM)q.setAttribute("aN",B(new Int8Array(A[g+".N"].buffer),2,true));if(def.BAKED){q.setAttribute("aD",B(A[g+".D"],3,true));q.setAttribute("aL",B(A[g+".L"],3,true))}if(def.FLOW)q.setAttribute("aU",B(A[g+".U"],1,true));
  const m=new THREE.ShaderMaterial({uniforms:U,vertexShader:VERT,fragmentShader:FRAG[frag],defines:def,side:THREE.DoubleSide,...opt}),o=new THREE.Mesh(q,m);o.frustumCulled=false;S.add(o);return o};
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(H.floor[2]-H.floor[0],H.floor[3]-H.floor[1]),new THREE.ShaderMaterial({uniforms:U,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:FLOOR,transparent:true,depthWrite:false}));
 floor.position.set((H.floor[0]+H.floor[2])/2,(H.floor[1]+H.floor[3])/2,H.zb-.01);floor.renderOrder=-1;S.add(floor);
 part("solid","solid",{BAKED:1,NRM:1});part("rotor","rotor",{ROTOR:1,NRM:1});part("flat","flat",{});part("sea","sea",{});part("flow","flow",{FLOW:1});part("glow","glow",{});
 const pm={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor};
 part("glass","glass",{NRM:1},pm).renderOrder=2;
 const L=H.lamps||[],hp=new Float32Array(L.length*3),hc=new Float32Array(L.length*4),hr=new Float32Array(L.length);L.forEach(([p,e,c],i)=>{hp.set(p,i*3);const vi=c[2]>c[0]&&c[1]<.5;hc.set([...c,vi?.3:0],i*4);hr[i]=vi?2.6:.55+.16*e});
 const hq=new THREE.BufferGeometry();hq.setAttribute("position",new THREE.BufferAttribute(hp,3));hq.setAttribute("aC",new THREE.BufferAttribute(hc,4));hq.setAttribute("aR",new THREE.BufferAttribute(hr,1));
 const halo=new THREE.Points(hq,new THREE.ShaderMaterial({uniforms:U,vertexShader:HALOV,fragmentShader:HALOF,...pm}));halo.frustumCulled=false;halo.renderOrder=3;S.add(halo);
 return {scene:S,U,hubs}}

/* ---------- mount ---------- */
export async function mountPlant(host){
 const stage=host.querySelector("#stage"),dock=host.querySelector("#dock"),info=host.querySelector("#pinfo"),$=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 let view=null,cur=null,stopTour=()=>{};                                           // view = the 3D scene once it is there; cur = the open stop; stopTour ends a running tour
 /* the texts work without the 3D scene */
 const show=(k,focusIt,auto)=>{if(!auto)stopTour();cur=k;dock.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));host.classList.toggle("sel",!!k);view&&view.go(k);
  if(!k){info.hidden=true;return}
  const i=UNITS.findIndex(u=>u.k===k),d=UNITS[i];info.hidden=false;info.textContent="";const h=$("h2","",d.n);h.tabIndex=-1;
  info.append($("p","no",`Stop ${i+1} of ${UNITS.length}`),h,$("p","k",d.kick),$("p","t",d.t));
  if(d.legend){const u=$("ul","lg");for(const [c,n,t] of d.legend){const l=$("li"),s=$("span");const q=$("i");q.style.setProperty("--c",c);s.append($("b","",n)," "+t);l.append(q,s);u.append(l)}info.append(u)}
  info.append($("p","cadnote",d.m));const ln=$("p","ln");
  if(BENCH[k]&&document.getElementById("bench")){const a=$("a","","Run the numbers ↓");a.href="#bench";a.dataset.bench=BENCH[k];ln.append(a)}   // opens this unit in the process bench below
  for(const [t,u] of d.links){const a=$("a","",t+" →");a.href=u;ln.append(a)}
  const nx=$("div","nxt"),bt=(t,l,f)=>{const b=$("button","nav-b",t);b.type="button";if(l)b.setAttribute("aria-label",l);b.onclick=f;nx.append(b)};
  bt("←","Previous stop",()=>show(UNITS[(i+UNITS.length-1)%UNITS.length].k));bt("→","Next stop",()=>show(UNITS[(i+1)%UNITS.length].k));bt("Close","",()=>show(null));info.append(ln,nx);
  const b=dock.querySelector(`[data-k="${k}"]`);if(b){const o=b.closest("ol"),r=b.getBoundingClientRect(),q=o.getBoundingClientRect();if(r.left<q.left+20||r.right>q.right-20)o.scrollTo({left:o.scrollLeft+r.left-q.left-60,behavior:reduce.matches?"auto":"smooth"})}
  if(focusIt)h.focus({preventScroll:true})};
 dock.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b)show(b.dataset.k===cur?null:b.dataset.k)});
 addEventListener("lab:select",ev=>{if(UNITS.some(u=>u.k===ev.detail))show(ev.detail)});                                                              // "Show in the 3D scene" in the process bench
 host.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&cur)show(null)});
 if(!("DecompressionStream" in window)||navigator.connection?.saveData){host.classList.add("noscene");return {show}}
 let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"})}catch{host.classList.add("noscene");return {show}}
 const tl=new THREE.TextureLoader(),tex=u=>tl.loadAsync(asset("img/plant/"+u)).then(t=>{t.colorSpace=THREE.NoColorSpace;t.anisotropy=4;return t});
 let data,maps;try{const [m,day,night,sea,floor]=await Promise.all([readModel(),tex("light-day.webp"),tex("light-night.webp"),tex("sea.webp"),tex("floor.webp")]);data=m;maps={day,night,sea,floor}}catch(e){console.warn(e);renderer.dispose();host.classList.add("noscene");return {show}}
 renderer.toneMapping=THREE.AgXToneMapping;renderer.setClearColor(0,0);
 const cv=renderer.domElement;cv.setAttribute("role","img");cv.setAttribute("aria-label","Interactive 3D model of a Power-to-X plant. Drag to turn it.");
 const W=build(data,maps,renderer),{U}=W,cam=new THREE.PerspectiveCamera(FOV,1,4,400);cam.up.set(0,0,1);
 let dpr=Math.min(devicePixelRatio||1,2),w=1,h=1;
 const sph=(v,o={})=>{const t=new THREE.Vector3(...v.t),a=v.az*rad,e=v.el*rad;return{t,p:new THREE.Vector3(Math.sin(a)*Math.cos(e),-Math.cos(a)*Math.cos(e),Math.sin(e)).multiplyScalar(v.d).add(t),v}};
 const V=k=>{const v=VIEWS[k];return v?{t:v[0],d:v[1],az:v[2],el:v[3]}:HOME};
 /* the camera is kept as target, distance, azimuth and elevation; the controls write into it while the visitor drags */
 const at={t:new THREE.Vector3(...HOME.t),d:HOME.d,az:HOME.az,el:HOME.el};const place=()=>{const s=sph({t:at.t.toArray(),d:at.d,az:at.az,el:at.el});cam.position.copy(s.p);ctl.target.copy(at.t);cam.lookAt(at.t)};
 const ctl=new OrbitControls(cam,cv);ctl.enablePan=ctl.enableZoom=false;ctl.enableDamping=true;ctl.dampingFactor=.07;ctl.rotateSpeed=.55;ctl.minPolarAngle=22*rad;ctl.maxPolarAngle=84*rad;cv.style.touchAction="pan-y";
 let tw=null,hi=0,hiTo=0,mix=U.uMix.value,mixTo=mix,fl=0,flTo=0,held=false,visible=false,dirty=3,last=0,idle=0;
 ctl.addEventListener("start",()=>{held=true;tw=null;host.classList.add("held");stopTour()});ctl.addEventListener("end",()=>{held=false});ctl.addEventListener("change",()=>{dirty=2});
 const readCam=()=>{const o=cam.position.clone().sub(ctl.target);at.d=o.length();at.el=Math.asin(o.z/at.d)/rad;at.az=Math.atan2(o.x,-o.y)/rad;at.t.copy(ctl.target)};
 const go=k=>{readCam();const b=V(k),s={t:at.t.clone(),d:at.d,az:at.az,el:at.el},da=((b.az-s.az+540)%360)-180;hiTo=k&&k!=="site"?1:0;flTo=k==="site"?1:0;if(k)U.uSel.value=data.H.stn.indexOf(k);
  const e={t:new THREE.Vector3(...b.t),d:b.d,az:s.az+da,el:b.el};if(reduce.matches){Object.assign(at,{d:e.d,az:e.az,el:e.el});at.t.copy(e.t);place();hi=hiTo;fl=flTo;dirty=3;return}
  tw={s,e,t0:performance.now(),ms:k&&cur?1150:1250};dirty=3};
 const size=()=>{const r=stage.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);cam.aspect=w/h;
  const k=FRAME/cam.aspect,z=innerWidth<=1000?Math.min(1,k):Math.max(1,k);cam.fov=2*Math.atan(Math.tan(FOV*rad/2)*z)/rad;cam.updateProjectionMatrix();U.uH.value=h*dpr/(2*Math.tan(cam.fov*rad/2));dirty=3};   // like object-fit: contain (cover on narrow screens), so that poster and scene match
 /* number pins */
 const box=$("div","pins");box.setAttribute("aria-hidden","true");const pins=UNITS.filter(u=>u.k!=="site").map(u=>{const b=$("button","pin",String(UNITS.indexOf(u)+1));b.type="button";b.tabIndex=-1;b.append($("b","",u.n));b.onclick=()=>show(u.k===cur?null:u.k);box.append(b);return{b,k:u.k,p:new THREE.Vector3(...data.H.anch[u.k])}});
 /* a switch for the turning rotors, the waves and the flows, and a hint that goes after the first drag */
 let still=false;const bar=$("div","ctl"),pause=$("button","still");pause.type="button";bar.append($("span","","Concept model, not to scale"),$("span","dr","Drag to turn"),pause);
 const setStill=v=>{still=v;pause.setAttribute("aria-label",v?"Play the animation":"Pause the animation");pause.title=v?"Play":"Pause";pause.innerHTML=`<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">${v?'<path d="M4 2.2v11.6L13.5 8z"/>':'<path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/>'}</svg>`};setStill(false);pause.onclick=()=>{setStill(!still);dirty=3};
 /* a guided tour: the camera flies from stop to stop until the visitor does something. A bar under the text of a stop shows how long
    the stop stays; the animation of that bar is the clock, so the tour waits while the pointer or the focus is on the text */
 const TOUR=8,tourB=$("button","tour");tourB.type="button";let touring=false;
 const tourSet=()=>{tourB.setAttribute("aria-pressed",touring);tourB.setAttribute("aria-label",touring?"Stop the tour":"Play a tour of the twelve stops");tourB.title=touring?"Stop the tour":"Tour of the twelve stops";
  tourB.innerHTML=`<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">${touring?'<path d="M3.5 3.5h9v9h-9z"/>':'<path d="M4 2.2v11.6L13.5 8z"/>'}</svg><b>${touring?"Stop":"Tour"}</b>`;
  host.classList.toggle("touring",touring);info.setAttribute("aria-live",touring?"off":"polite")};
 const tourStep=(i,left)=>{if(!touring)return;if(!left||reduce.matches){touring=false;tourSet();info.querySelector(".tbar")?.remove();show(null,false,true);return}
  show(UNITS[i%UNITS.length].k,false,true);const b=$("i","tbar");b.style.animationDuration=TOUR+"s";b.addEventListener("animationend",()=>tourStep(i+1,left-1),{once:true});info.append(b)};
 stopTour=()=>{if(!touring)return;touring=false;tourSet();info.querySelector(".tbar")?.remove()};
 tourB.onclick=()=>{if(touring){stopTour();return}touring=true;tourSet();tourStep(cur?UNITS.findIndex(u=>u.k===cur)+1:0,UNITS.length)};
 tourSet();if(!reduce.matches)bar.insertBefore(tourB,pause);
 document.addEventListener("visibilitychange",()=>{if(document.hidden)stopTour()});
 /* the model follows the pointer a little while no stop is open: fx and fy are a small turn of the camera about its target, in degrees */
 const LOOK=[5.5,2.4],keep=new THREE.Vector3();let fx=0,fy=0,fxTo=0,fyTo=0;
 host.addEventListener("pointermove",ev=>{if(ev.pointerType!=="mouse"||reduce.matches)return;const r=stage.getBoundingClientRect();
  fxTo=-Math.max(-1,Math.min(1,(ev.clientX-r.left)/r.width*2-1))*LOOK[0];fyTo=Math.max(-1,Math.min(1,(ev.clientY-r.top)/r.height*2-1))*LOOK[1];dirty=Math.max(dirty,2)},{passive:true});
 host.addEventListener("pointerleave",()=>{fxTo=fyTo=0;dirty=Math.max(dirty,2)});
 const q=new THREE.Vector3();const place2=()=>{const top=innerWidth>1000?84:16;for(const p of pins){q.copy(p.p).project(cam);const x=(q.x*.5+.5)*w,y=(-q.y*.5+.5)*h,out=x<16||x>w-16||y<top||y>h-16;p.b.style.translate=`${x.toFixed(1)}px ${y.toFixed(1)}px`;p.b.classList.toggle("on",p.k===cur);p.b.style.visibility=out||p.k===cur?"hidden":""}};
 const draw=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;let move=false;
  if(tw){const k=Math.min(1,(now-tw.t0)/tw.ms),e=ease(k);at.t.lerpVectors(tw.s.t,tw.e.t,e);at.d=Math.exp(Math.log(tw.s.d)*(1-e)+Math.log(tw.e.d)*e);at.az=tw.s.az+(tw.e.az-tw.s.az)*e;at.el=tw.s.el+(tw.e.el-tw.s.el)*e;place();if(k>=1)tw=null;move=true}
  else if(ctl.update())move=true;
  const s=reduce.matches?1:Math.min(1,dt*4.2);if(Math.abs(hi-hiTo)>.002){hi+=(hiTo-hi)*s;move=true}else hi=hiTo;if(Math.abs(fl-flTo)>.002){fl+=(flTo-fl)*s;move=true}else fl=flTo;if(Math.abs(mix-mixTo)>.002){mix+=(mixTo-mix)*s;move=true}else mix=mixTo;
  // the turn towards the pointer: eased, applied to the camera for this picture only and taken back after it, so that the
  // controls and the flights never see it. It rests while a stop is open, the visitor drags or the camera flies, and it
  // stays as it is while the visitor has paused the model
  const rest=cur||held||tw,gx=rest?0:still?fx:fxTo,gy=rest?0:still?fy:fyTo,fs=Math.min(1,dt*3.4);
  if(Math.abs(fx-gx)>.004||Math.abs(fy-gy)>.004){fx+=(gx-fx)*fs;fy+=(gy-fy)*fs;move=true}else{fx=gx;fy=gy}
  const turned=fx!==0||fy!==0,t=ctl.target;
  if(turned){keep.copy(cam.position);const v=cam.position.sub(t),d=v.length(),el=Math.min(86*rad,Math.max(6*rad,Math.asin(v.z/d)+fy*rad)),az=Math.atan2(v.x,-v.y)+fx*rad;
   cam.position.set(Math.sin(az)*Math.cos(el),-Math.cos(az)*Math.cos(el),Math.sin(el)).multiplyScalar(d).add(t);cam.lookAt(t)}
  U.uHi.value=hi;U.uFl.value=fl;U.uMix.value=mix;const o=cam.position;U.uAz.value=(Math.atan2(o.x-t.x,-(o.y-t.y))+HOME.az*rad)/2;
  if(!reduce.matches&&!still){U.uT.value+=dt;W.hubs.forEach((b,i)=>{if(data.H.rot[i])b.w-=dt*.85*data.H.rot[i][6]})}
  renderer.render(W.scene,cam);place2();
  if(turned){cam.position.copy(keep);cam.lookAt(t)}
  return move};
 let slow=[],n=0;
 const loop=now=>{if(!visible||document.hidden){raf=0;return}raf=requestAnimationFrame(loop);n++;
  if(!held&&!tw&&dirty<=0){if(reduce.matches||still)return;if(n%2)return}                                                                                    // at rest: half the frame rate, or nothing with reduced motion
  if(draw(now))dirty=2;else dirty--;
  if(slow&&n>30){slow.push(now);if(slow.length>40){const d=slow.slice(1).map((t,i)=>t-slow[i]).sort((a,b)=>a-b)[20];if(d>45&&dpr>1){dpr=Math.max(1,dpr-.5);size();slow=[]}else slow=null}}};
 let raf=0;const wake=()=>{if(visible&&!document.hidden&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
 new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;if(!visible)stopTour();wake()},{rootMargin:"80px"}).observe(stage);document.addEventListener("visibilitychange",wake);
 const theme=()=>{mixTo=isDark()?1:0;dirty=3;wake()};addEventListener("themechange",theme);darkOS.addEventListener("change",theme);
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();host.classList.remove("live")});cv.addEventListener("webglcontextrestored",()=>{host.classList.add("live");dirty=3;wake()});
 stage.append(cv,box,bar);place();size();new ResizeObserver(()=>{size();wake()}).observe(stage);
 view={go:k=>{go(k);wake()}};if(cur)view.go(cur);
 await renderer.compileAsync?.(W.scene,cam);draw(performance.now());host.classList.add("live");wake();
 return {show,cam,ctl,at,U,renderer,place,readCam,draw,size,VIEWS,HOME}}
