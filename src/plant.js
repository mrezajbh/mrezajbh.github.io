// Home page: a model plant that ties MJ's research to its resources and uses, with twelve stops.
// The model is made in Blender and packed into assets/models/plant-2.bin: one merged mesh of the buildings and units, and parts that stand
// on the site more than once (trees, valves, flange joints, solar tables ...). The soft light of the sky, of the lamps and of neighbouring
// surfaces is path-traced there for day and night and stored with the model (ground: assets/img/plant/ground-*.webp). This file adds the
// sun or the moon with a shadow map, the shadows of the turning blades, the water, and the fine structure of the surfaces.
// Units 01 and 02 are MJ's own CAD, 09 has the dimensions of that CAD. Everything else is illustrative and not to scale.
// Bundled by esbuild into assets/js/plant.js (see README).
import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {campus} from "./plant-campus.js";

/* Stops that have a calculator in the process bench (src/bench): stop key -> bench unit. */
const BENCH={dbd:"dbd",mw:"mw",pem:"pem",col:"cc",hx:"mw",farm:"dbd",power:"plant",fuel:"plant",site:"plant"};
/* Texts of the stops: facts only from the site data (CV, projects, code), the design files, cited papers and stoichiometry. */
const UNITS=[
 {k:"dbd",n:"DBD plasma reactor",kick:"Plasma · SDU and PSI",
  t:"Operates dielectric barrier discharge (DBD) plasma reactors in the Power-to-X Lab at CIM, SDU Energy Systems, and ran neutron-imaging experiments on a plasma DBD reactor at the ICON beamline, Paul Scherrer Institute. At Shiraz University: non-thermal plasma (DBD) CO2 splitting experiments.",
  m:"CAD: quartz tube and GL14 ports from my tubular DBD design. Electrodes and discharge are illustrative.",
  links:[["Open the CAD","design-tubular-dbd.html"],["Neutron imaging","project-neutron-imaging-psi.html"]]},
 {k:"mw",n:"Microwave plasma reactor",kick:"Plasma · reactor design",
  t:"Project: dual-injection microwave plasma reactor for CO₂-to-syngas and green methanol precursors. The CAD shows my three-pass microwave catalytic reactor concept: up through a quartz microwave plasma tube, down through a sealed annular catalyst bed, then up an outer annulus cooled by a jacket.",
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
 const r=await fetch(asset("models/plant-2.bin"));if(!r.ok||!r.body)throw new Error("model "+r.status);
 const buf=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),hl=new DataView(buf).getUint32(0,true);
 const H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),A={};let off=4+hl,t0=performance.now();
 const rest=async()=>{if(performance.now()-t0>9){await new Promise(f=>setTimeout(f));t0=performance.now()}};                                          // unpacked in short turns, so that the page stays quick meanwhile
 for(const a of H.arrays){await rest();const n=a.len,k=a.c,by=a.bits/8;let p=off;const plane=()=>new Uint8Array(buf,(p+=n)-n,n);off+=n*k*by;
  if(a.raw){const I=new Uint32Array(n),x=plane(),y=plane(),z=plane();let hw=0;for(let i=0;i<n;i++){const v=hw-(x[i]|y[i]<<8|z[i]<<16);I[i]=v;if(v===hw)hw++}A[a.n]=I;continue}   // indices: distance to the highest index so far
  const o=new (by===2?Int16Array:Uint8Array)(n*k);                                                                                               // others: byte planes of zigzag deltas
  for(let c=0;c<k;c++){let s=0,j=c;const x=plane();
   if(by===2){const y=plane();for(let i=0;i<n;i++,j+=k){const z=x[i]|y[i]<<8;s+=z>>>1^-(z&1);o[j]=s}}else for(let i=0;i<n;i++,j+=k){const z=x[i];s+=z>>>1^-(z&1);o[j]=s}
   await rest()}
  A[a.n]=o}
 return {H,A}}

/* ---------- shaders ---------- */
/* surfaces with a structure of their own, drawn by the shader: material name -> pattern */
const SKIN={grass:1,grass2:1,road:2,roadv:2,conc:3,pad:3,wallc:4,path:5,sand:6,soil:7,gravel:8,cell:9,grate:10,tread:11,pack1:12,pack2:13,leaf:14,leaf2:14,leaf3:14,crop:14,mesh:15,basin:16,earth:17,clay:17,rock:18,steel:19,satin:19,liner:19,alu:19,copper:19,bark:20,birch:20,wood:20,cast:21,iron:21,roof:21,tower:22,hub:22,white:23,zinc:23,kerb:23};
const COMMON=`
uniform float uMix,uT,uAz,uSel,uHi;uniform vec3 uSun,uMoon,uLd,uLc;
vec3 oct(vec2 e){vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return normalize(n);}
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float strip(float a,float c,float w,float s){return smoothstep(w+s,max(0.,w-s),abs(mod(a-c+3.14159,6.28318)-3.14159));}
/* A broad coastal horizon and soft flags in the metal. Blur reflections
   with surface roughness instead of putting a fixed white stripe on every pipe. */
vec3 studio(vec3 r,float g){
 float a=atan(r.x,-r.y)-uAz,z=r.z,s=.04+g*.78,v=1.-smoothstep(.38,1.,abs(z));
 float h=smoothstep(-.06-s,.05+s,z),zen=smoothstep(.04,.9,z);
 vec3 sky=mix(vec3(1.38,1.54,1.69),vec3(.41,.70,1.06),zen);
 vec3 day=mix(vec3(.22,.235,.245),sky,h);
 float key=strip(a,-.96,.28,s),fill=strip(a,1.18,.16,s),back=strip(a,-2.46,.31,s);
 float flags=strip(a,-1.61,.22,s)+strip(a,.42,.28,s);
 day*=1.-v*(.68-.45*g)*flags;
 day+=v*(1.-.60*g)*(key*vec3(2.4,2.13,1.78)+fill*vec3(.86,1.2,1.6)+back*vec3(.7,.82,.96));
 vec3 night=mix(vec3(.014,.02,.036),vec3(.076,.14,.26),h);
 night+=v*(1.-.52*g)*(key*vec3(.38,.60,.92)+fill*vec3(.73,.41,.145)+back*vec3(.18,.28,.53));
 return mix(day,night,uMix);}
/* the sun or the moon itself in a glossy surface */
vec3 spark(vec3 r,float g){float q=sqrt(g),k=max(dot(r,uLd),0.);return uLc*mix(5.6,.42,q)*pow(k,mix(240.,5.,q));}
vec3 focus(vec3 c,float st){float o=abs(st-uSel)<.5?0.:uHi;float l=dot(c,vec3(.3,.55,.15));return mix(c,mix(vec3(l)*.85+.07,vec3(l)*.5,uMix),mix(.2,.36,uMix)*o);}`;
/* sunlight: one shadow map of everything that stands still, and the shadows of the turning blades worked out point by point */
const SHADE=`
uniform sampler2DShadow uSh;uniform mat4 uShM;uniform vec3 uShT;uniform vec4 uHub[8],uRot[8];uniform float uQ;
float sunny(vec3 p,vec3 N){
 float nl=clamp(dot(N,uLd),0.,1.);vec3 u=(uShM*vec4(p+N*uShT.y*(1.1+2.4*(1.-nl)),1.)).xyz;
 if(u.x<.002||u.y<.002||u.x>.998||u.y>.998)return 1.;u.z=min(u.z-uShT.z,.9999);
 if(uQ<.5)return texture(uSh,u);
 vec2 e=vec2(1.25,.46)*uShT.x;return .25*(texture(uSh,vec3(u.xy+e,u.z))+texture(uSh,vec3(u.xy-e,u.z))+texture(uSh,vec3(u.xy+vec2(-e.y,e.x),u.z))+texture(uSh,vec3(u.xy+vec2(e.y,-e.x),u.z)));}
float blades(vec3 p){
 if(uQ<.5)return 1.;float s=1.;
 for(int i=0;i<8;i++){vec4 h=uHub[i],r=uRot[i];if(r.z<=0.)continue;float t=dot(h.xyz-p,vec3(r.xy,0.))/dot(uLd,vec3(r.xy,0.));if(t<.12)continue;
  vec3 q=p+uLd*t-h.xyz;float l=length(q)/r.z;if(l>1.)continue;
  float b=mod(atan(dot(q,vec3(r.y,-r.x,0.)),q.z)-h.w+1.0472,2.0944)-1.0472,w=r.z*(l<.17?mix(.014,.034,l/.17):.034*(1.-.80*l)),e=.010+t*.009;
  s*=1.-smoothstep(w+e,w-e,abs(sin(b))*l*r.z)*min(1.,w*1.6/e);}
 return s;}
float lit(vec3 p,vec3 N){float s=sunny(p,N);return s>.004?s*blades(p):0.;}`;
/* fine structure of the surfaces. px = size of a pixel on the surface: a pattern fades out before it gets too fine for the screen */
const SKINS=`
float fade(float px,float s){return smoothstep(s*.55,s*.18,px);}
float fbm(vec2 p){return noise(p)*.5+noise(p*2.03+7.1)*.3+noise(p*4.1+3.7)*.2;}
vec2 cells(vec2 p){vec2 i=floor(p),f=fract(p);float m=9.,h=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(x,y),r=o+vec2(hash(i+o),hash(i+o+17.3))-f;float d=dot(r,r);if(d<m){m=d;h=hash(i+o+5.7);}}return vec2(sqrt(m),h);}
float line(float x,float w,float px){float d=abs(fract(x)-.5);d=.5-d;float e=max(w,px*.75);return smoothstep(e,e*.35,d)*min(1.,w/px*1.3+.0);}
void skin(float k,vec3 p,vec3 q,float px,inout vec3 C,inout vec3 N,inout float g,inout float hole){
 if(k<1.5){float a=fbm(p.xy*1.1),b=noise(p.xy*5.3+3.),f=fade(px,.045),c=noise(p.xy*vec2(47.,39.)),d=noise(p.yx*vec2(97.,113.));
  C*=mix(vec3(.34,.55,.57),vec3(.85,.85,.77),a);
  C*=.94+.08*sin(p.x*11.+b*.8)*fade(px,.4);
  C*=.86+.25*noise(p.xy*24.)+.09*noise(p.xy*52.)*fade(px,.043);
  C=mix(C,C*vec3(1.24,1.09,.77),smoothstep(.54,.91,b)*.64);C*=mix(1.,.56+.56*c+.32*d,f);N=normalize(N+vec3(c-.5,d-.5,0.)*.9*f);}
 else if(k<2.5){float a=fbm(p.xy*.8),f=fade(px,.035),c=noise(p.xy*62.),d=noise(p.xy*131.);
  C*=vec3(.60,.66,.72)*(.76+.4*a);C*=mix(1.,.59+.54*c+.28*d,f);N=normalize(N+vec3(c-.5,d-.5,0.)*.35*f);}
 else if(k<3.5){vec2 s=(p.xy-vec2(-6.6,-6.55))/vec2(1.07,1.0143);float l=max(line(s.x,.006,px/1.07),line(s.y,.006,px/1.01)),f=fade(px,.028);
  C*=.82+.14*hash(floor(s));C*=.82+.32*fbm(p.xy*1.6);C*=mix(1.,.86+.28*noise(p.xy*88.),f);C*=1.-.52*l;}
 else if(k<4.5){float u=dot(p.xy,vec2(-N.y,N.x)),l=line(u/1.2,.006,px/1.2),f=fade(px,.02);vec2 h=vec2(fract(u/.6)-.5,0.)*.6;C*=.93+.12*fbm(vec2(u*1.8,p.z*5.));C*=mix(1.,.95+.1*noise(vec2(u,p.z)*90.),f);C*=1.-.35*l;}
 else if(k<5.5){float f=fade(px,.03);vec2 c=cells(p.xy*34.);C*=.90+.18*fbm(p.xy*2.2);C*=mix(1.,.74+.42*c.y-.25*smoothstep(.30,.75,c.x),f);}
 else if(k<6.5){float f=fade(px,.03),r=sin((p.x*.7+p.y)*38.+5.*noise(p.xy*2.6)),c=noise(p.xy*120.);C*=.90+.18*fbm(p.xy*1.7);C*=mix(1.,.97+.045*r+.08*(c-.5),f);N=normalize(N+vec3(.7,1.,0.)*cos((p.x*.7+p.y)*38.+5.*noise(p.xy*2.6))*.10*fade(px,.08));}
 else if(k<7.5){float f=fade(px,.04);vec2 c=cells(p.xy*26.);C*=.78+.36*fbm(p.xy*5.);C*=mix(1.,.72+.5*c.y-.35*smoothstep(.3,.8,c.x),f);N=normalize(N+vec3(noise(p.xy*31.)-.5,noise(p.yx*29.)-.5,0.)*.8*f);}
 else if(k<8.5){float f=fade(px,.05);vec2 c=cells(p.xy*21.);C*=.92+.14*fbm(p.xy*2.);C*=mix(1.,.62+.62*c.y-.45*smoothstep(.28,.72,c.x),f);}
 else if(k<9.5){vec2 m=vec2(q.x/.24+.5,(q.y*.866+(q.z-.37)*.5)/.41);vec2 i=floor(m),s=(fract(m)-.5)/vec2(.925,.945)+.5,c=s*vec2(6.,10.);float w=px/.037,l=max(line(c.x,.055,w),line(c.y,.055,w)),b=line(c.x*3.+.5,.05,w*3.)*fade(px,.014);
  /* Module glass, silicon cells and three busbars. Fade the sub-cell
     detail before it aliases as the camera travels towards the array. */
  C*=vec3(.66,1.36,1.1)*(.92+.16*hash(i+floor(p.xy*.47)));
  C*=.98+.26*(hash(floor(c)+i*13.)-.5)*fade(px,.037);
  float frame=max(line(m.x,.014,px/.24),line(m.y,.011,px/.41));
  C=mix(C,vec3(.33,.51,.68),clamp(l*.27+b*.38+frame*.86,0.,1.));
  g=.13+.05*hash(i);}
 else if(k<10.5){if(abs(N.z)<.6)return;float a=max(line(p.x/.034,.17,px/.034),line(p.y/.105,.075,px/.105));
#ifndef PLAIN
  if(px<.011)hole=1.-step(.5,a);else
#endif
  C*=.62;C*=.9+.2*noise(p.xy*7.);}
 else if(k<11.5){if(abs(N.z)<.6)return;vec2 s=p.xy/.052;vec2 i=floor(s),f=fract(s)-.5;float o=mod(i.x+i.y,2.)<.5?1.:-1.;vec2 r=vec2(f.x+o*f.y,f.y-o*f.x)*.7071;float d=smoothstep(.12,.05,abs(r.y))*smoothstep(.46,.34,abs(r.x)),a=fade(px,.03);N=normalize(N+vec3(vec2(-o,1.)*sign(r.y)*d*.38*a,0.));C*=1.+.12*d*a;g=mix(g,.3,d*a);C*=.92+.14*fbm(p.xy*3.);}
 else if(k<13.5){vec2 t=vec2(-N.y,N.x);float u=abs(N.z)>.9?p.x+p.y:dot(p.xy,t),o=k<12.5?1.:-1.,s=sin((u*o*.9+p.z)*92.),f=fade(px,.05);C*=mix(.88,.70+.40*(s*.5+.5),f);N=normalize(N+vec3(t*o*.7,.7)*cos((u*o*.9+p.z)*92.)*.55*f);}
 else if(k<14.5){float h=hash(floor(q.xy*23.)+floor(q.z*19.));C*=vec3(.56,.82,.83)*(.75+.48*h);C=mix(C,C*vec3(1.35,1.1,.6),step(.86,h)*.55);}
 else if(k<16.5){float a=uT*.5;vec2 s=p.xy*9.;N=normalize(N+vec3(noise(s+a)+.5*noise(s*2.7-a)-.75,noise(s.yx-a+4.)+.5*noise(s.yx*2.7+a)-.75,0.)*.10);}
 else if(k<17.5){float u=p.x+p.y,f=fade(px,.03);C*=.80+.34*noise(vec2(u*1.4,p.z*22.));C*=.90+.2*noise(vec2(u*9.,p.z*31.));vec2 c=cells(vec2(u,p.z)*27.);C=mix(C,C*1.45,step(.80,c.y)*smoothstep(.34,.22,c.x)*f);}
 else if(k<18.5){float f=fade(px,.02);C*=.78+.40*noise(q.xy*3.1+q.z*2.3);C*=mix(1.,.86+.28*noise(p.xy*61.+p.z*47.),f);}
 else if(k<19.5){float f=fade(px,.021),grain=noise(vec2(p.z*135.,(p.x+p.y)*3.))-.5,h=fbm(p.xy*2.+p.z*3.)-.5;
  g=clamp(g+grain*.21*f+h*.12,.08,1.);C*=.98+grain*.16*f+h*.07;}
 else if(k<20.5){float f=fade(px,.02);C*=mix(1.,.66+.6*noise(vec2(atan(q.y,q.x)*7.,q.z*11.)),f);}
 else if(k<21.5){C*=.85+.27*fbm(p.xy*4.+p.z*5.);}
 else if(k<22.5){float finish=fbm(q.xy*3.1+q.z*6.);C*=.96+.06*finish;g=.25+.09*finish;}
 else if(k<23.5){vec2 t=vec2(dot(p.xy,vec2(.72,.69)),p.z);
  float paint=fbm(t*vec2(16.,1.5))-.5;
  C*=.93+paint*.11+.08*(noise(t*125.)-.5)*fade(px,.023);
  g=clamp(g+paint*.14,.12,.87);}}`;
const FINISH=`
gl_FragColor.rgb*=mix(.95,1.76,uMix);
#include <tonemapping_fragment>
#include <colorspace_fragment>
{vec3 c=gl_FragColor.rgb/max(gl_FragColor.a,1e-4);c=mix(c,c*c*(3.-2.*c),mix(.74,.50,uMix));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.12),0.,1.);gl_FragColor.rgb=c*gl_FragColor.a;}`;
/* one vertex shader for all: BAKED = the merged buildings with light on their points, COPY = parts that stand on the site more than once */
const VERT=`
uniform float uSc;uniform sampler2D uPal;
#ifdef COPY
attribute float aM,aO;attribute vec3 iP;attribute vec2 iK;attribute vec4 iQ;attribute vec3 iM;attribute vec4 iA,iB,iC,iD;uniform vec4 uSpin[8];
vec3 turn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
#else
attribute vec2 aM;
#endif
uniform float uDS,uNS;
#ifdef BAKED
attribute vec3 aD,aL;
#endif
#if defined(BAKED)||defined(COPY)
centroid varying vec3 vL;
vec3 tone(float l,vec2 c){float a=c.x*6.-3.,b=c.y*4.5-1.5;return max(vec3(0.),l*vec3(1.+a*.5-b*.3333,1.+b*.6667,1.-a*.5-b*.3333));}
#endif
#ifdef NRM
attribute vec2 aN;centroid varying vec3 vN;
#endif
#ifdef FLOW
attribute float aU;varying float vU;
#endif
varying vec3 vP,vC,vQ;varying vec4 vM;varying float vS;
${COMMON}
void main(){
#ifdef COPY
 int i=int(aM+.5);float st=iM.y;if(iM.x<254.5&&i==PTINT)i=int(iM.x+.5);
#else
 int i=int(aM.x+.5);float st=aM.y;
#endif
 vec4 a=texelFetch(uPal,ivec2(i,0),0);vM=texelFetch(uPal,ivec2(i,1),0);vC=a.rgb;vS=st;vec3 p;
#ifdef NRM
 vN=oct(aN);
#endif
#ifdef COPY
 vec3 q=position*iK.y;vQ=q;
 if(iK.x<0.){float w=uT*1.25+iP.x*31.+iP.y*23.,k=q.z*q.z;q.xy+=vec2(sin(w)+.5*sin(w*2.3+q.x*5.),cos(w*.83)+.5*sin(w*1.9+q.y*5.))*.011*k;}   /* leaves move in the wind */
 int s=int(iM.z);
 if(s>=100){float t=uSpin[s-100].x,c=cos(t),e=sin(t);q=vec3(q.x*c+q.z*e,q.y,q.z*c-q.x*e);vN=vec3(vN.x*c+vN.z*e,vN.y,vN.z*c-vN.x*e);}
 p=iP*uSc+turn(iQ,q)*abs(iK.x);vN=turn(iQ,vN);
 if(s>0&&s<100)p.z+=.045*sin(uT*1.3+iP.x*uSc*1.1+iP.y*uSc*.7);                                                                                   /* buoys and floats ride the waves */
 vec3 w2=vN*vN;vec4 A=iA*iA*uDS,B=iC*iC*uNS;vec2 A2=iB.xy*iB.xy*uDS,B2=iD.xy*iD.xy*uNS;
 float ld=dot(w2,vec3(vN.x>0.?A.x:A.y,vN.y>0.?A.z:A.w,vN.z>0.?A2.x:A2.y)),ln=dot(w2,vec3(vN.x>0.?B.x:B.y,vN.y>0.?B.z:B.w,vN.z>0.?B2.x:B2.y));
 vL=mix(tone(ld,iB.zw),tone(ln,iD.zw),uMix)*aO*aO;
#else
 p=position*uSc;vQ=p;
#endif
#ifdef BAKED
 vL=mix(tone(aD.x*aD.x*uDS,aD.yz),tone(aL.x*aL.x*uNS,aL.yz),uMix);
#endif
#ifdef FLOW
 vU=aU*327.67;
#endif
 vP=p;
#ifdef DEPTH
 gl_Position=uShP*vec4(p,1.);
#else
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#endif
}`;
const HEAD=`varying vec3 vP,vC,vQ;varying vec4 vM;varying float vS;${COMMON}`;
/* light on a solid surface: the soft light it got in Blender, the sun with its shadows, and what it mirrors */
const SOLID=`
vec4 solid(vec3 C,vec4 M,vec3 N,vec3 V,vec3 soft,float hole){
 float g=M.x,met=M.w>.5?1.:M.w,nv=clamp(dot(N,V),0.,1.),l=dot(soft,vec3(.3333)),o=clamp(l/mix(.40,.075,uMix),0.,1.15);
 soft*=mix(vec3(.54,.65,.82)*(.73+.32*o),vec3(.88,.96,1.06),uMix);
 float lf=floor(vM.z+.5)==-14.?1.:0.,nl=dot(N,uLd),sh=nl>0.||lf>.5?lit(vP,N):0.;vec3 sun=uLc*sh*(lf>.5?.12+.80*max(nl,0.)+.30*max(-nl,0.):max(nl,0.));
 vec3 R=reflect(-V,N),env=studio(R,g),glint=spark(R,g)*sh,e=env*o+glint;float F=.04+.96*pow(1.-nv,5.);
 vec3 d=C*(soft+sun)+e*F*(1.-g*.75)*(.55+M.y)*(1.-lf),k=env*(.065+mix(.69,.75,uMix)*o),m=C*(k/(1.+.16*k)+glint+(soft+sun)*.19)*(1.+.35*F);
 if(abs(M.z+9.)<.5){
  float band=R.x*.85-R.z*.42+vP.x*.17-vP.y*.12;
  vec3 sky=mix(vec3(.10,.24,.50),vec3(.80,.95,1.),smoothstep(-.62,.49,band));
  sky+=vec3(.92,1.1,1.4)*exp(-17.*band*band);
  d=C*(soft+sun)+(.065+.55*pow(1.-nv,4.))*(sky*mix(1.,.21,uMix)+glint)*o;
  met=.05;
 }
 if(abs(M.z+22.)<.5){
  float rim=pow(1.-nv,2.)*.43+.12+.28*max(N.z,0.);
  d+=mix(vec3(.08,.14,.20),vec3(.11,.23,.42),uMix)*rim;
 }
 return vec4(mix(d,m,met),1.);}`;
const FRAG={
solid:`${HEAD}${SHADE}${SKINS}centroid varying vec3 vL,vN;${SOLID}
void main(){
 if(vM.z>.5){float f=vM.z>2.5?1.+.10*sin(uT*21.+vP.x*9.)*sin(uT*6.3+vP.z*4.):1.;vec3 c=vC*mix(.62+.14*vM.z,.5+.45*vM.z,uMix)*f;gl_FragColor=vec4(focus(c,vS),1.);${FINISH}return;}
 vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.),V=normalize(cameraPosition-vP),C=vC;vec4 M=vM;float px=length(fwidth(vP)),hole=0.,k=-vM.z;
 if(k>.5)skin(k,vP,vQ,px,C,N,M.x,hole);
#ifndef PLAIN
 if(hole>.5)discard;
#endif
 gl_FragColor=vec4(focus(solid(C,M,N,V,vL*mix(.88,1.,uMix),0.).rgb,vS),1.);${FINISH}}`,
depth:`varying vec3 vP,vC,vQ;varying vec4 vM;void main(){if(abs(vM.z+10.)<.5){vec2 d=abs(fract(vP.xy/vec2(.034,.105))-.5);if(max(d.x-.33,d.y-.425)<0.)discard;}gl_FragColor=vec4(1.);}`,
flat:`${HEAD}${SHADE}${SKINS}uniform sampler2D uD,uN;uniform vec4 uBox;uniform float uNS;
void main(){vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);vec3 a=texture2D(uD,uv).rgb,b=texture2D(uN,uv).rgb,N=vec3(0.,0.,1.),C=vC;float g=vM.x,h=0.,px=length(fwidth(vP.xy)),k=-vM.z;
 if(k>.5)skin(k,vP,vP,px,C,N,g,h);else C*=.97+.06*noise(vP.xy*9.);
 vec3 L=mix(a*a*vec3(.52,.63,.77),b*b*uNS,uMix)+uLc*max(dot(N,uLd),0.)*lit(vP,vec3(0.,0.,1.));
 vec3 V=normalize(cameraPosition-vP);float F=pow(1.-max(V.z,0.),5.);gl_FragColor=vec4(focus(C*L+studio(reflect(-V,N),.7)*F*.12,vS),1.);${FINISH}}`,
sea:`${HEAD}${SHADE}${SKINS}uniform sampler2D uD,uN,uSea;uniform vec4 uBox;uniform float uNS;
void main(){vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy),q=vP.xy;vec3 a=texture2D(uD,uv).rgb,b=texture2D(uN,uv).rgb;float s=texture2D(uSea,uv).r,c=s*s*9.,px=length(fwidth(q));
 if(q.y < -8.75){c=(-8.75-q.y)*1.8;a=vec3(.69,.78,.9);b=vec3(.136,.17,.225);}
 float sh=lit(vP,vec3(0.,0.,1.));vec3 L=mix(a*a,b*b*uNS,uMix)+uLc*uLd.z*sh;
 float n1=noise(q*1.3+vec2(uT*.20,-uT*.13)),n2=noise(q*9.7-vec2(uT*.4,uT*.3));vec2 g=vec2(0.),d=vec2(.88,.47);float wa=.115,wf=1.7;
 for(int i=0;i<10;i++){float k=fade(px,2.4/wf);if(k<.01)break;float h=dot(d,q)*wf+uT*1.15*sqrt(wf)+1.2*sin(dot(vec2(-d.y,d.x),q)*wf*.41+float(i)*2.1+n1*1.5),e=exp(sin(h)-1.)*cos(h);g+=d*e*wa*k;wa*=.985;wf*=1.50;d=mat2(.70,.71,-.71,.70)*d;}
 g*=smoothstep(.0,1.2,c)*.72+.28;
 vec3 N=normalize(vec3(-g*.80,1.)),V=normalize(cameraPosition-vP),R=reflect(-V,N);R.z=abs(R.z);float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);
 vec3 w=mix(vec3(.065,.48,.43),vec3(.003,.071,.116),smoothstep(.0,3.8,c+n1*.32));w*=.84+.19*n1+.14*(g.x+g.y);
 float ca=1.-abs(noise(q*5.2+vec2(uT*.4,0.)+n1)-noise(q*6.1-vec2(0.,uT*.35)))*2.;w+=vec3(.10,.17,.15)*pow(max(ca,0.),9.)*smoothstep(1.5,.1,c)*fade(px,.16)*(.4+.6*sh)*(1.-uMix*.8);   /* light on the bed near the shore */
 vec3 sky=mix(mix(vec3(.88,.92,.94),vec3(.28,.55,.80),smoothstep(0.,.8,R.z)),mix(vec3(.08,.135,.23),vec3(.012,.028,.064),smoothstep(0.,.8,R.z)),uMix);
 vec3 col=w*(L+.032)+sky*F;
 float spec=max(dot(R,uLd),0.);col+=uLc*(.32*pow(spec,26.)+4.8*pow(spec,280.))*sh;
#ifndef PLAIN
 /* Intersect the reflected ray with each tower's vertical axis. This
    uses the real hub positions without a second scene render. */
 if(uQ>.5){
  vec2 dir=R.xy;float den=max(dot(dir,dir),.001),a=0.;
  for(int j=0;j<8;j++){
   vec3 tower=uHub[j].xyz-vP;
   float t=dot(tower.xy,dir)/den;
   if(t<=0.||t*R.z>tower.z||uRot[j].z<=0.)continue;
   float dist=length(tower.xy-t*dir),blur=.055+t*.04+px;
   a=max(a,(1.-smoothstep(.012,blur,dist))*.095/blur);
  }
  col+=mix(vec3(.75,.85,.96),vec3(.16,.28,.46),uMix)*a*(.10+F*.75);
 }
#endif
 float f=smoothstep(.30,.0,abs(fract(c*1.15-uT*.10+n1*.35)-.5))*smoothstep(1.15,.15,c)*smoothstep(.02,.12,c)*(.4+.6*n2)+smoothstep(.16,.03,c)*.55;f*=mix(1.,.62+.75*noise(q*41.+uT*.3),fade(px,.04));col=mix(col,vec3(.93)*L,clamp(f,0.,1.)*.75);
 gl_FragColor=vec4(focus(col,vS),1.);${FINISH}}`,
flow:`${HEAD}varying float vU;uniform float uFl;
void main(){float p=fract(vU*.42-uT*.42),k=smoothstep(0.,.55,p)*smoothstep(1.,.93,p);vec3 c=mix(vC*(.62+.30*k)+vec3(.16)*k*k,vC*(.34+.62*k)+vec3(.10)*k*k,uMix);
 gl_FragColor=vec4(mix(focus(c,vS),c*1.15,uFl),1.);${FINISH}}`,
/* glass, and the wire mesh of the fences */
glass:`${HEAD}${SHADE}${SKINS}centroid varying vec3 vN;
#ifdef COPY
centroid varying vec3 vL;
#endif
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);if(dot(N,V)<0.)N=-N;
#ifdef COPY
 if(vM.z<-14.5&&vM.z>-15.5){float px=length(fwidth(vP)),u=dot(vP.xy,vec2(-N.y,N.x)),r=px/.036,al=max(line((u+vP.z)/.036,.07,r),line((u-vP.z)/.036,.07,r));vec3 c=focus(vC*(vL+uLc*.5*sunny(vP,N)),vS);gl_FragColor=vec4(c,1.);${FINISH}gl_FragColor*=clamp(al,0.,1.);return;}
#endif
 float f=pow(1.-max(dot(N,V),0.),2.2),a=vC.r;float k=mix(.07,.62,f)*a;vec3 R=reflect(-V,N);gl_FragColor=vec4(studio(R,.04)+spark(R,.03)*sunny(vP,N),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 float al=clamp(k*.8+.02+vM.x,0.,1.);gl_FragColor=vec4(gl_FragColor.rgb*k,al*(1.-.35*uMix));}`};
const FLOORV=`varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const FLOOR=`varying vec2 vUv;varying vec3 vP;uniform sampler2D uF;${COMMON}${SHADE}void main(){vec2 e=smoothstep(vec2(0.),vec2(.12),vUv)*smoothstep(vec2(1.),vec2(.88),vUv);vec3 t=texture2D(uF,vUv).rgb;float s=1.-lit(vP,vec3(0.,0.,1.));
 s*=clamp(uLc.g/mix(1.01,.14,step(.5,uMix)),0.,1.)*smoothstep(2.6,.2,length(max(abs(vP.xy)-vec2(12.,8.5),0.)));gl_FragColor=vec4(0.,0.,0.,mix((t.r*.40+s*.62)*.62,(t.g*.45+s*.45)*.75,uMix)*e.x*e.y);}`;
const HALOV=`attribute vec4 aC;attribute float aR;varying vec4 vC;uniform float uH,uMix;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=aR*uH/-m.z;vC=aC;}`;
const HALOF=`varying vec4 vC;uniform float uMix;void main(){float d=length(gl_PointCoord-.5)*2.,k=pow(max(0.,1.-d),3.7);float s=mix(vC.w,1.,uMix);gl_FragColor=vec4(vC.rgb*k*s*.62,k*s*.45);}`;

/* ---------- scene ---------- */
const DAY=[1.35,1.17,.975],NIGHT=[.135,.19,.305]; // warm direct sunlight and cool moonlight over the baked indirect light
function build({H,A},maps,renderer,small){
 const S=new THREE.Scene(),v3=a=>new THREE.Vector3(...a),U={uMix:{value:isDark()?1:0},uT:{value:0},uAz:{value:0},uSel:{value:-1},uHi:{value:0},uFl:{value:0},uSc:{value:H.sc},uDS:{value:H.ds},uNS:{value:H.ns},uBox:{value:new THREE.Vector4(...H.box)},
  uSun:{value:v3([-.7068,-.2296,.6691])},uMoon:{value:v3([.6958,.3700,.6157])},uLd:{value:v3([-.7068,-.2296,.6691])},uLc:{value:v3(DAY)},uD:{value:maps.day},uN:{value:maps.night},uSea:{value:maps.sea},uF:{value:maps.floor},uH:{value:1},uQ:{value:1},
  uSh:{value:null},uShM:{value:new THREE.Matrix4()},uShP:{value:new THREE.Matrix4()},uShT:{value:new THREE.Vector3()}};
 /* palette: colour, metal | roughness, coat, light (> 0) or pattern (< 0), metal */
 const {extension,water}=campus(H);
 const n=H.pal.length,P=new Float32Array(n*8);let tint=-1;
 H.pal.forEach((d,i)=>{if(d.name==="tint")tint=i;const g=d.cls==="glow",gl=d.cls==="glass",c=gl?[d.name.startsWith("greenhouse")?.62:1,0,0]:d.col;P.set([...c,d.metal||0],i*4);P.set([gl?(d.name==="glasscab"?.45:0):(d.rough??1),d.coat||0,g?Math.max(d.s,.6):-(SKIN[d.name]||0),gl?0:d.metal||0],(n+i)*4)});
 const T=new THREE.DataTexture(P,n,2,THREE.RGBAFormat,THREE.FloatType);T.needsUpdate=true;U.uPal={value:T};
 const BA=(a,c,nm)=>new THREE.BufferAttribute(a,c,nm),i8=a=>new Int8Array(a.buffer,a.byteOffset,a.length),mat=(v,frag,def,opt={})=>new THREE.ShaderMaterial({uniforms:U,vertexShader:v,fragmentShader:FRAG[frag],defines:small?{...def,PLAIN:1}:def,side:THREE.DoubleSide,...opt});
 const pm={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor};
 const all=new THREE.Sphere(new THREE.Vector3(),20),add=(g,m,o=0)=>{g.boundingSphere=all;const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=o;S.add(x);return x},cast=[];
 const part=(g,frag,def,opt,o)=>{const q=new THREE.BufferGeometry();q.setIndex(BA(A[g+".I"],1));q.setAttribute("position",BA(A[g+".P"],3,true));q.setAttribute("aM",BA(A[g+".M"],2));
  if(def.NRM)q.setAttribute("aN",BA(i8(A[g+".N"]),2,true));if(def.BAKED){q.setAttribute("aD",BA(A[g+".D"],3,true));q.setAttribute("aL",BA(A[g+".L"],3,true))}if(def.FLOW)q.setAttribute("aU",BA(A[g+".U"],1,true));
  return add(q,mat(VERT,frag,def,opt),o)};
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(H.floor[2]-H.floor[0],H.floor[3]-H.floor[1]),new THREE.ShaderMaterial({uniforms:U,vertexShader:FLOORV,fragmentShader:FLOOR,transparent:true,depthWrite:false}));
 floor.position.set((H.floor[0]+H.floor[2])/2,(H.floor[1]+H.floor[3])/2,H.zb-.01);floor.renderOrder=-1;S.add(floor);
 cast.push(part("solid","solid",{BAKED:1,NRM:1}),part("flat","flat",{}));part("sea","sea",{});part("flow","flow",{FLOW:1});part("glass","glass",{NRM:1},pm,2);
 // The extension shares the plant's palette, light, water and shadow map.
 for(const a of [...extension,water]){
  const q=new THREE.BufferGeometry();
  for(const [name,array,k] of [["position",a.P,3],["aM",a.M,2],["aN",a.N,2],["aD",a.D,3],["aL",a.L,3]])
   q.setAttribute(name,BA(array,k,name!=="aM"&&name!=="position"));
  const m=new THREE.Mesh(q,a===water?mat(VERT,"sea",{}):mat(VERT,"solid",{BAKED:1,NRM:1}));
  // Coordinates stored in the normalized vertex buffer expand in the shader.
  q.computeBoundingSphere();q.boundingSphere.center.multiplyScalar(H.sc);q.boundingSphere.radius*=H.sc;S.add(m);
  if(a!==water)cast.push(m);
 }
 /* parts that stand on the site more than once: one mesh each, drawn as often as it stands there */
 const spin=H.spin.slice(0,8),cm=A["copy.M"].slice();spin.forEach(([i],k)=>{cm[i*3+2]=100+k});U.uSpin={value:spin.map(s=>new THREE.Vector4(s[1],s[2],0,0))};while(U.uSpin.value.length<8)U.uSpin.value.push(new THREE.Vector4());
 const pos=BA(A["part.P"],3,true),nor=BA(i8(A["part.N"]),2,true),am=BA(A["part.M"],1),ao=BA(A["part.O"],1,true),K16=new Uint16Array(A["copy.K"].buffer,A["copy.K"].byteOffset,A["copy.K"].length),def={COPY:1,NRM:1,PTINT:tint},mS=mat(VERT,"solid",def),mG=mat(VERT,"glass",def,pm),fine=[];
 H.parts.forEach((q,t)=>{if(small&&q.fine)return;const [c0,cn]=q.c,geo=(I,o)=>{const g=new THREE.InstancedBufferGeometry();g.setIndex(BA(I,1));g.setAttribute("position",pos);g.setAttribute("aN",nor);g.setAttribute("aM",am);g.setAttribute("aO",ao);g.instanceCount=cn;
   const at=(nm,a,c,k,norm)=>g.setAttribute(nm,new THREE.InstancedBufferAttribute(a.slice(c0*k,(c0+cn)*k),c,norm));at("iP",A["copy.P"],3,3,true);at("iQ",A["copy.Q"],4,4,true);at("iM",cm,3,3,false);
   const kk=new Float32Array(cn*2);for(let i=0;i<cn;i++){const s=K16[c0+i]/65535*2;kk[2*i]=q.grow?-s:s;kk[2*i+1]=q.s}g.setAttribute("iK",new THREE.InstancedBufferAttribute(kk,2));
   for(const [src,a,b] of [["copy.D","iA","iB"],["copy.E","iC","iD"]]){const x=new Uint8Array(cn*4),y=new Uint8Array(cn*4),z=A[src];for(let i=0;i<cn;i++)for(let j=0;j<4;j++){x[4*i+j]=z[(c0+i)*8+j];y[4*i+j]=z[(c0+i)*8+4+j]}g.setAttribute(a,new THREE.InstancedBufferAttribute(x,4,true));g.setAttribute(b,new THREE.InstancedBufferAttribute(y,4,true))}
   return add(g,o?mG:mS,o?2:0)};
  const J=A["part.I"+t],I=new Uint32Array(J.length);for(let i=0;i<J.length;i++)I[i]=J[i]+q.v[0];
  const m=geo(I.subarray(0,q.i[1]),0);if(q.fine)fine.push(m);else if(!q.spin)cast.push(m);if(q.i[2])geo(I.subarray(q.i[1]),1)});
 /* turning rotors: centre, world direction of the axis and radius, for the shadows of their blades */
 const hubs=[],rots=[],Q=new THREE.Quaternion(),X=new THREE.Vector3();spin.forEach(([i,a])=>{Q.fromArray(Array.from(A["copy.Q"].slice(i*4,i*4+4),x=>x/32767)).normalize();X.set(0,1,0).applyQuaternion(Q);const k=K16[i]/65535*2,p=A["copy.P"];
  hubs.push(new THREE.Vector4(p[i*3]/32767*H.sc,p[i*3+1]/32767*H.sc,p[i*3+2]/32767*H.sc,a));rots.push(new THREE.Vector4(X.x,X.y,k*H.rr,1))});while(hubs.length<8){hubs.push(new THREE.Vector4());rots.push(new THREE.Vector4())}
 U.uHub={value:hubs};U.uRot={value:rots};
 /* shadow map: everything that stands still, seen from the sun or from the moon */
 const z=small?2048:4096,rt=new THREE.WebGLRenderTarget(z,z,{format:THREE.RedFormat,type:THREE.UnsignedByteType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true,stencilBuffer:false,generateMipmaps:false});
 rt.depthTexture=new THREE.DepthTexture(z,z,THREE.UnsignedShortType);rt.depthTexture.compareFunction=THREE.LessEqualCompare;rt.depthTexture.minFilter=rt.depthTexture.magFilter=THREE.LinearFilter;U.uSh.value=rt.depthTexture;
 const DU={uShP:U.uShP,uPal:U.uPal,uSc:U.uSc,uT:U.uT,uSpin:U.uSpin},dm=d=>new THREE.ShaderMaterial({uniforms:{...U},vertexShader:VERT.replace("uniform float uSc;","uniform float uSc;uniform mat4 uShP;"),fragmentShader:FRAG.depth,defines:{...d,DEPTH:1},side:THREE.DoubleSide,colorWrite:false}),dA=dm({}),dB=dm({COPY:1,NRM:1,PTINT:tint}),SS=new THREE.Scene(),dc=new THREE.Camera();
 for(const c of cast){const m=new THREE.Mesh(c.geometry,c.material===mS?dB:dA);m.frustumCulled=false;SS.add(m)}
 let lit=-1;const shadow=()=>{const night=U.uMix.value>=.5?1:0;const m=U.uMix.value,k=night?Math.max(0,m*2-1):Math.max(0,1-2*m),s=k*k*(3-2*k),c=night?NIGHT:DAY;U.uLc.value.set(c[0]*s,c[1]*s,c[2]*s);if(lit===night)return;lit=night;
  const d=(night?U.uMoon:U.uSun).value;U.uLd.value.copy(d);const f=new THREE.Vector3().crossVectors(new THREE.Vector3(0,0,1),d).normalize(),g=new THREE.Vector3().crossVectors(d,f),b=[1e9,1e9,1e9,-1e9,-1e9,-1e9],q=new THREE.Vector3();
  for(const x of [H.box[0],18.25])for(const y of [-15.25,H.box[3]])for(const zz of [H.zb,4.7]){q.set(x,y,zz);[q.dot(f),q.dot(g),q.dot(d)].forEach((v,i)=>{b[i]=Math.min(b[i],v);b[i+3]=Math.max(b[i+3],v)})}
  for(const h of hubs){if(!h.x&&!h.y)continue;q.set(h.x,h.y,h.z+.4);[q.dot(f),q.dot(g),q.dot(d)].forEach((v,i)=>{b[i]=Math.min(b[i],v-.3);b[i+3]=Math.max(b[i+3],v+.3)})}
  const w=Math.max(b[3]-b[0],b[4]-b[1])*1.01,cx=(b[0]+b[3])/2,cy=(b[1]+b[4])/2,n0=b[5]+.5,dz=b[5]-b[2]+1;                                       // light space: right, up, towards the light
  U.uShP.value.set(2*f.x/w,2*f.y/w,2*f.z/w,-2*cx/w, 2*g.x/w,2*g.y/w,2*g.z/w,-2*cy/w, -2*d.x/dz,-2*d.y/dz,-2*d.z/dz,2*n0/dz-1, 0,0,0,1);
  U.uShM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(U.uShP.value);U.uShT.value.set(1/z,w/z,.006/dz);
  const o=renderer.getRenderTarget();U.uSh.value=null;renderer.setRenderTarget(rt);renderer.clear();renderer.render(SS,dc);renderer.setRenderTarget(o);U.uSh.value=rt.depthTexture};
 const L=(H.lamps||[]).concat((H.beacons||[]).map(p=>[p,.8,[1,.16,.10]])),hp=new Float32Array(L.length*3),hc=new Float32Array(L.length*4),hr=new Float32Array(L.length);L.forEach(([p,e,c],i)=>{hp.set(p,i*3);const vi=c[2]>c[0]&&c[1]<.5;hc.set([...c,vi?.3:0],i*4);hr[i]=vi?2.6:.55+.16*e});
 const hq=new THREE.BufferGeometry();hq.setAttribute("position",new THREE.BufferAttribute(hp,3));hq.setAttribute("aC",new THREE.BufferAttribute(hc,4));hq.setAttribute("aR",new THREE.BufferAttribute(hr,1));
 const halo=new THREE.Points(hq,new THREE.ShaderMaterial({uniforms:U,vertexShader:HALOV,fragmentShader:HALOF,...pm}));halo.frustumCulled=false;halo.renderOrder=3;S.add(halo);
 const turn=dt=>spin.forEach((s,i)=>{const a=hubs[i].w-=dt*.85*s[2];U.uSpin.value[i].x=a});spin.forEach((s,i)=>{U.uSpin.value[i].x=s[1]});
 return {scene:S,U,hubs,turn,shadow,ready:()=>Promise.all([renderer.compileAsync(S,new THREE.PerspectiveCamera()),renderer.compileAsync(SS,dc)]),near:d=>{const v=d<44;for(const m of fine)m.visible=v},again:()=>{lit=-1}}}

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
 let data,maps;try{const [m,day,night,sea,floor]=await Promise.all([readModel(),tex("ground-day.webp"),tex("ground-night.webp"),tex("shore.webp"),tex("shade.webp")]);data=m;maps={day,night,sea,floor}}catch(e){console.warn(e);renderer.dispose();host.classList.add("noscene");return {show}}
 renderer.toneMapping=THREE.AgXToneMapping;renderer.setClearColor(0,0);
 const cv=renderer.domElement;cv.setAttribute("role","img");cv.setAttribute("aria-label","Interactive 3D model of a Power-to-X plant. Drag to turn it.");
 const W=build(data,maps,renderer,innerWidth<=760||Math.min(screen.width,screen.height)<=500),{U}=W,cam=new THREE.PerspectiveCamera(FOV,1,4,400);cam.up.set(0,0,1);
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
  const k=FRAME/cam.aspect,z=innerWidth<=1000&&!stage.closest(".plant-story")?Math.min(1,k):Math.max(1,k);cam.fov=2*Math.atan(Math.tan(FOV*rad/2)*z)/rad;cam.updateProjectionMatrix();U.uH.value=h*dpr/(2*Math.tan(cam.fov*rad/2));dirty=3};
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
  if(tw){const k=Math.min(1,(now-tw.t0)/tw.ms),e=ease(k);at.t.lerpVectors(tw.s.t,tw.e.t,e);at.d=Math.exp(Math.log(tw.s.d)*(1-e)+Math.log(tw.e.d)*e);at.az=tw.s.az+(tw.e.az-tw.s.az)*e;at.el=tw.s.el+(tw.e.el-tw.s.el)*e;place();if(k>=1){tw=null;probe=!soft;times=[]}move=true}
  else if(ctl.enabled&&ctl.update())move=true;
  // Keep the near plane in front of the camera when it descends to crew level.
  const near=Math.min(4,at.d*.57);
  if(cam.near!==near){cam.near=near;cam.updateProjectionMatrix()}
  const s=reduce.matches?1:Math.min(1,dt*4.2);if(Math.abs(hi-hiTo)>.002){hi+=(hiTo-hi)*s;move=true}else hi=hiTo;if(Math.abs(fl-flTo)>.002){fl+=(flTo-fl)*s;move=true}else fl=flTo;if(Math.abs(mix-mixTo)>.002){mix+=(mixTo-mix)*s;move=true}else mix=mixTo;
  // the turn towards the pointer: eased, applied to the camera for this picture only and taken back after it, so that the
  // controls and the flights never see it. It rests while a stop is open, the visitor drags or the camera flies, and it
  // stays as it is while the visitor has paused the model
  const rest=cur||held||tw||cam.userData.presenting,gx=rest?0:still?fx:fxTo,gy=rest?0:still?fy:fyTo,fs=Math.min(1,dt*3.4);
  if(Math.abs(fx-gx)>.004||Math.abs(fy-gy)>.004){fx+=(gx-fx)*fs;fy+=(gy-fy)*fs;move=true}else{fx=gx;fy=gy}
  const turned=fx!==0||fy!==0,t=ctl.target;
  if(turned){keep.copy(cam.position);const v=cam.position.sub(t),d=v.length(),el=Math.min(86*rad,Math.max(6*rad,Math.asin(v.z/d)+fy*rad)),az=Math.atan2(v.x,-v.y)+fx*rad;
   cam.position.set(Math.sin(az)*Math.cos(el),-Math.cos(az)*Math.cos(el),Math.sin(el)).multiplyScalar(d).add(t);cam.lookAt(t)}
  U.uHi.value=hi;U.uFl.value=fl;U.uMix.value=mix;const o=cam.position;U.uAz.value=(Math.atan2(o.x-t.x,-(o.y-t.y))+HOME.az*rad)/2;
  if(!reduce.matches&&!still){U.uT.value+=dt;W.turn(dt)}
  W.shadow();W.near(at.d);clock(()=>renderer.render(W.scene,cam));if(!cam.userData.presenting)place2();
  if(turned){cam.position.copy(keep);cam.lookAt(t)}
  return move};
 /* The page must stay quick. Where the browser allows it the graphics unit times the pictures itself (after the start and after each
    flight); elsewhere the gaps between the pictures count. A picture that takes too long gets simpler shadows first, then fewer pixels.
    If that does not help, the model stands still until the visitor presses play. So it does from the start where the browser says
    that it has no graphics unit and draws in software. */
 const gl=renderer.getContext(),soft=/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||gl.RENDERER)),tq=gl.getExtension("EXT_disjoint_timer_query_webgl2"),lighter=()=>{if(U.uQ.value)U.uQ.value=0;else if(dpr>1){dpr=Math.max(1,dpr-.5);size()}else return false;dirty=2;return true};
 let slow=soft?null:[],n=0,t0=performance.now(),asked=null,times=[],probe=!soft;
 const clock=f=>{if(asked&&gl.getQueryParameter(asked,gl.QUERY_RESULT_AVAILABLE)){const ms=gl.getQueryParameter(asked,gl.QUERY_RESULT)/1e6;if(!gl.getParameter(tq.GPU_DISJOINT_EXT))times.push(ms);gl.deleteQuery(asked);asked=null;
   if(times.length>8){const m=times.sort((x,y)=>x-y)[4];times=[];probe=m>10.5&&lighter()}}
  if(!tq||!probe||asked||n<12){f();return}
  asked=gl.createQuery();gl.beginQuery(tq.TIME_ELAPSED_EXT,asked);f();gl.endQuery(tq.TIME_ELAPSED_EXT)};
 const loop=now=>{if(!visible||document.hidden){raf=0;return}raf=requestAnimationFrame(loop);n++;
  if(!held&&!tw&&dirty<=0){if(reduce.matches||still)return;if(n%2)return}                                                                                    // at rest: half the frame rate, or nothing with reduced motion
  if(draw(now))dirty=2;else dirty--;
  if(slow&&(n>30||now-t0>1200)){slow.push(now);if(slow.length>(slow[1]-slow[0]>150?5:40)){const g=slow.slice(1).map((t,i)=>t-slow[i]).sort((a,b)=>a-b),d=g[g.length>>1],more=d>40&&lighter();slow=more?[]:null;
   if(d>150){while(lighter());if((!more||d>250)&&!still){setStill(true);slow=null}}}}};
 let raf=0;const wake=()=>{if(visible&&!document.hidden&&!raf){last=performance.now();if(!n)t0=last;raf=requestAnimationFrame(loop)}};
 new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;if(!visible)stopTour();wake()},{rootMargin:"80px"}).observe(stage);document.addEventListener("visibilitychange",wake);
 const theme=()=>{mixTo=isDark()?1:0;dirty=3;wake()};addEventListener("themechange",theme);darkOS.addEventListener("change",theme);
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();host.classList.remove("live")});cv.addEventListener("webglcontextrestored",()=>{W.again();asked=null;host.classList.add("live");dirty=3;wake()});
 stage.append(cv,box,bar);place();size();new ResizeObserver(()=>{size();wake()}).observe(stage);
 view={go:k=>{go(k);wake()}};if(cur)view.go(cur);if(soft){while(lighter());setStill(true)}
 await W.ready();draw(performance.now());host.classList.add("live");wake();
 // Keep one WebGL context. The presentation borrows the live camera and returns it
 // with the visitor's original pose and the website's light preference.
 return {show,cam,ctl,at,U,renderer,place,readCam,draw,size,VIEWS,HOME,
  present:(pose,night)=>{
   cam.userData.presenting=pose!=null;
   mixTo=night==null?(isDark()?1:0):Number(night);
   if(pose){
    tw=null;fx=fy=fxTo=fyTo=0;hi=hiTo=fl=flTo=0;
    at.t.fromArray(pose);at.d=pose[3];at.az=pose[4];at.el=pose[5];place();
   }
   dirty=3;wake();
  }}}
