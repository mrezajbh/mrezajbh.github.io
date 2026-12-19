// Home page 3D lab, part 2: the Power-to-X world around the lab deck. Illustrative scenery, not to scale:
// a dawn sky over the sea, a coastal landscape with fields, onshore and offshore wind, solar fields and wave energy
// converters, glowing power, water and ammonia lines into the lab, and two concept stations, 07 farm and
// 08 water purification. The station texts and their sources are in lab.js (UNITS).
// Layout is in view-aligned metres: u to the right of the home view, d toward the viewer (negative d = behind the lab).
import * as THREE from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import {buildYard,YARD,FLOW,batch,TR} from "./site.js";

const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
 const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const fbm=(x,y)=>{let s=0,a=0.5,f=1;for(let i=0;i<4;i++){s+=a*vnoise(x*f,y*f);f*=2.03;a*=0.5}return s};
// piecewise-linear lookup through sorted [x,y] points
const lerpPts=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const [x0,y0]=P[i-1],[x1,y1]=P[i];return y0+(y1-y0)*(x-x0)/(x1-x0)}return P[P.length-1][1]};
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647; // repeatable layout

export const SEA=-1.2;                 // sea level; the plain around the deck sits at -0.6
export const FARM={u:-50,d:-90},WATER={u:4,d:-66};

const SKY=`
uniform vec3 sunDir;
vec3 skyCol(vec3 d){d=normalize(d);float h=d.y;
 vec3 zen=vec3(.008,.022,.05),mid=vec3(.03,.09,.15),hor=vec3(.18,.235,.27);
 vec3 c=mix(hor,mid,smoothstep(0.,.16,h));c=mix(c,zen,smoothstep(.14,.62,h));
 float s=max(dot(d,sunDir),0.);
 c+=vec3(1.,.5,.22)*(pow(s,4.)*.3+pow(s,40.)*.8)*(1.-smoothstep(.0,.4,h))+vec3(1.,.72,.45)*pow(s,1400.)*5.;
 c+=vec3(.05,.22,.16)*smoothstep(.02,.12,h)*(1.-smoothstep(.12,.3,h))*.3;   // faint green band above the glow
 return mix(c,hor*.55,smoothstep(0.,-.12,h));}`;
// aerial perspective: distant things fade into the sky colour of their own direction, so the horizon has no seam
const FOG=`
uniform float fogD;
vec3 fogIt(vec3 c,vec3 wp){vec3 vd=wp-cameraPosition;float f=1.-exp(-fogD*fogD*dot(vd,vd));return mix(c,skyCol(vec3(vd.x,length(vd.xz)*.02,vd.z))*.92,f);}`;

// Scenery shading, separate from the studio lights on the lab: sky and ground ambient, a low dawn sun.
// Works for plain, vertex-coloured and instanced meshes. Defines: FIELD (crop rows), CELLS (solar modules), GLASS.
const WV=`varying vec3 vN;varying vec3 vW;varying vec3 vL;
#ifdef FIELD
attribute float fs;varying float vS;
#endif
#include <common>
#include <color_pars_vertex>
void main(){
 #include <color_vertex>
 vec4 p=vec4(position,1.);vec3 n=normal;vL=position;
 #ifdef FIELD
 vS=fs;
 #endif
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;n=transpose(inverse(mat3(instanceMatrix)))*n;
 #endif
 vec4 w=modelMatrix*p;vW=w.xyz;vN=normalize(transpose(inverse(mat3(modelMatrix)))*n);
 gl_Position=projectionMatrix*viewMatrix*w;
}`;
const WF=`uniform vec3 col;uniform vec3 emi;uniform float spec;uniform float op;
varying vec3 vN;varying vec3 vW;varying vec3 vL;
#ifdef FIELD
varying float vS;
#endif
#include <common>
#include <color_pars_fragment>
${SKY}
${FOG}
#ifdef PAVE
float pvn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 o=vec2(1.,0.);
 #define PH(q) fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453)
 return mix(mix(PH(i),PH(i+o.xy),f.x),mix(PH(i+o.yx),PH(i+o.xx),f.x),f.y);}
#endif
float gridL(vec2 p){vec2 w=max(fwidth(p),vec2(1e-4));vec2 q=abs(fract(p-.5)-.5)/w;return (1.-min(min(q.x,q.y),1.))*(1.-smoothstep(.2,.6,max(w.x,w.y)));}
void main(){
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
 vec3 a=col;
 #if defined(USE_COLOR)||defined(USE_INSTANCING_COLOR)
 a*=vColor.rgb;
 #endif
 #ifdef PAVE
 {vec2 pp=vW.xz;float fwp=clamp(max(fwidth(pp.x),fwidth(pp.y))*9.,0.,1.);a*=mix(.84+.32*pvn(pp*9.),1.,fwp)*(.9+.2*pvn(pp*.7));}
 #endif
 #ifdef FIELD
 float st=.5+.5*sin(vS*6.2832);st=mix(st,.5,clamp(fwidth(vS)*1.2,0.,1.));a*=mix(.7,1.12,st);
 #endif
 vec3 v=normalize(vW-cameraPosition);
 vec3 sunC=vec3(1.35,.85,.55);
 vec3 L=mix(vec3(.04,.045,.04),vec3(.16,.24,.30),.5+.5*n.y)+sunC*max(dot(n,sunDir),0.)+vec3(.30,.34,.36)*max(dot(n,normalize(vec3(.55,.6,.6))),0.)*.55;
 vec3 c=a*L+emi+sunC*spec*pow(max(dot(n,normalize(sunDir-v)),0.),60.);
 float al=1.;
 #ifdef CELLS
 if(gl_FrontFacing){float g=gridL(vL.xy*vec2(.952,.571));
  vec3 r=reflect(v,n);float fr=.05+.95*pow(1.-max(dot(-v,n),0.),5.);
  c=mix(vec3(.02,.04,.085),vec3(.5,.55,.6),g*.6)*L*.8+skyCol(r)*(.22+.75*fr)+sunC*pow(max(dot(r,sunDir),0.),400.)*4.;}
 #endif
 #ifdef GLASS
 {vec3 r=reflect(v,n);r.y=abs(r.y);float fr=.08+.92*pow(1.-abs(dot(v,n)),4.);
  c=mix(a*.3,skyCol(r),fr)+sunC*pow(max(dot(r,sunDir),0.),160.)*2.;al=op+fr*.3;}
 #endif
 c=fogIt(c,vW);
 gl_FragColor=vec4(c,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
// point lights seen from afar (aviation lights, buoy lamps, station lamps): fixed pixel size, optional blink
const LV=`attribute vec3 lc;attribute vec2 lb;uniform float t;uniform float px;uniform float fogD;varying vec3 vC;varying float vA;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;float d=-mv.z;
 float f=fract(t*lb.x+lb.y);float b=lb.x>0.?smoothstep(0.,.05,f)*(1.-smoothstep(.25,.42,f)):1.;
 vA=b*exp(-fogD*fogD*d*d*.5);vC=lc;gl_PointSize=px*(lb.x>0.?8.:5.)*(.7+.3*b);}`;
const LF=`varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=pow(1.-r,2.2);gl_FragColor=vec4(vC*a*vA,1.);}`;

export function buildWorld({scene,AZ,small,glowMat}){
 const root=new THREE.Group();root.name="world";root.userData.noAO=true;scene.add(root);
 const cA=Math.cos(AZ),sA=Math.sin(AZ);
 const X=(u,d)=>u*cA+d*sA, Z=(u,d)=>-u*sA+d*cA;          // view-aligned -> world
 const W=(u,y,d)=>new THREE.Vector3(X(u,d),y,Z(u,d));
 const C={u:-2.4,d:-0.6},R=14;                              // deck centre and radius
 const deckW=W(C.u,0,C.d);
 const sunDir=W(0.45,0,-1).normalize();sunDir.y=0.07;sunDir.normalize();
 const SUN={value:sunDir},FOGD={value:0.00055},TT={value:0},PX={value:1};
 const anims=[],UPV=new THREE.Vector3(0,1,0),ZV=new THREE.Vector3(0,0,1);
 const M4=new THREE.Matrix4(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),s3=new THREE.Vector3(),p3=new THREE.Vector3();
 function wmat(c,{emi=0,spec=0,vc=false,defs={},op=1,po=0}={}){
  const m=new THREE.ShaderMaterial({vertexColors:vc,defines:defs,vertexShader:WV,fragmentShader:WF,
   uniforms:{col:{value:new THREE.Color(c)},emi:{value:new THREE.Color(emi)},spec:{value:spec},op:{value:op},sunDir:SUN,fogD:FOGD}});
  if(defs.GLASS){m.transparent=true;m.depthWrite=false;m.side=THREE.DoubleSide}
  if(defs.FIELD){m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-4}
  if(po){m.polygonOffset=true;m.polygonOffsetFactor=po;m.polygonOffsetUnits=po*2}
  return m}
 const mesh=(g,m)=>new THREE.Mesh(g,m);
 const inst=(geo,mat,n)=>{const im=new THREE.InstancedMesh(geo,mat,n);im.frustumCulled=false;return im};
 // an object in a view-aligned frame: local x runs along u, local z along d (toward the viewer)
 const place=(o,u,y,d,rot=0)=>{o.position.copy(W(u,y,d));o.rotation.y=AZ+rot;return o};
 const yawQ=new THREE.Quaternion().setFromAxisAngle(UPV,AZ);

 /* ---------- sky dome ---------- */
 const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{sunDir:SUN},
  vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
  fragmentShader:SKY+`varying vec3 vD;void main(){gl_FragColor=vec4(skyCol(vD),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const sky=mesh(new THREE.SphereGeometry(3000,48,24),skyMat);sky.frustumCulled=false;sky.renderOrder=-10;root.add(sky);

 /* ---------- terrain: plain around the deck, fields, hills to the far left, the sea behind and to the right ---------- */
 const coastPts=[[-900,-2650],[-816,-2390],[-408,-1190],[-204,-590],[-102,-290],[-61,-170],[-41,-120],[0,-88],[40,-68],[100,-58],[220,-52],[900,-46]];
 const pads=[[FARM.u,FARM.d,22,18,-0.6],[WATER.u,WATER.d,13,10,-0.6]]; // flat ground under the stations: u, d, half sizes, height
 function landHeight(u,d){
  const r=Math.hypot(u-C.u,d-C.d);
  let h=Math.max(-0.98,-0.6+(fbm(u*0.011+5,d*0.011)-0.45)*3.2*smooth(44,150,r));   // kept above sea level inland
  h+=smooth(-150,-380,u)*smooth(-200,-520,d)*(5+fbm(u*0.005+9,d*0.005+2)*30);         // hills, far left
  const c=lerpPts(coastPts,u)+(fbm(u*0.018+1,3.1)-0.5)*(8+28*smooth(40,220,Math.abs(u))), s=c-d; // s>0: seaward of the shore
  const t=smooth(-28,6,s);h=h*(1-t)+(SEA-0.35-5.5*smooth(0,140,s))*t;
  for(const [pu,pd,hu,hd,ph] of pads){const k=smooth(1.45,1,Math.max(Math.abs(u-pu)/hu,Math.abs(d-pd)/hd));if(k>0)h=h*(1-k)+ph*k}
  return {h,s,r}}
 // field patchwork on the plain: rotated grid of plots with hedges between them
 const fieldCol=[0x587f3c,0x7b8c45,0x8a7650,0x4c733d,0x96924f,0x3f653a].map(c=>new THREE.Color(c));
 function plot(u,d){const fu=u*0.94+d*0.34,fd=-u*0.34+d*0.94,a=fu/72,b=fd/48;const i=Math.floor(a),j=Math.floor(b);
  const e=Math.min(a-i,1-(a-i),(b-j)*1.5,(1-(b-j))*1.5);return {c:fieldCol[Math.floor(hash(i,j)*6)],e,id:hash(i+7,j+3)}}
 const rings=small?84:120,segs=small?200:320,R0=R+1.5,R1=2800;
 const pos=[],col=[],idx=[];
 const cG1=new THREE.Color(0x35603e),cG2=new THREE.Color(0x4a6a3a),cSand=new THREE.Color(0xa3906a),cRock=new THREE.Color(0x56605a),cWet=new THREE.Color(0x4a5550),cHedge=new THREE.Color(0x26452c),tmp=new THREE.Color();
 for(let i=0;i<=rings;i++){const rr=R0*Math.pow(R1/R0,i/rings);
  for(let j=0;j<segs;j++){const a=j/segs*Math.PI*2;const u=C.u+Math.cos(a)*rr,d=C.d+Math.sin(a)*rr;const {h,s,r}=landHeight(u,d);
   pos.push(X(u,d),h,Z(u,d));
   tmp.copy(cG1).lerp(cG2,fbm(u*0.03,d*0.03));
   const f=smooth(40,70,r)*(1-smooth(-34,-20,s))*(1-smooth(3,8,h))*(1-smooth(60,140,u));    // plain, away from the deck, shore and hills
   if(f>0){const p=plot(u,d);if(p.id>0.18)tmp.lerp(p.c,0.85*f);tmp.lerp(cHedge,f*(1-smooth(0.02,0.06,p.e))*0.8)}
   if(h>4)tmp.lerp(cRock,smooth(4,30,h)*0.6);
   tmp.lerp(cSand,smooth(-34,-14,s)*(1-smooth(-2,4,s)));if(s>-2)tmp.lerp(cWet,smooth(-2,6,s));
   col.push(tmp.r,tmp.g,tmp.b)}}
 for(let i=0;i<rings;i++)for(let j=0;j<segs;j++){const a=i*segs+j,b=i*segs+(j+1)%segs,c=a+segs,d=b+segs;idx.push(a,b,c,b,d,c)}
 const tg=new THREE.BufferGeometry();tg.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));tg.setAttribute("color",new THREE.Float32BufferAttribute(col,3));tg.setIndex(idx);tg.computeVertexNormals();
 root.add(mesh(tg,wmat(0xffffff,{vc:true})));
 // ground between the deck edge and the first terrain ring
 const apron=mesh(new THREE.RingGeometry(R-0.2,R0+0.4,96,1),wmat(0x2c4c34));apron.rotation.x=-Math.PI/2;apron.position.set(deckW.x,-0.6,deckW.z);root.add(apron);

 /* ---------- sea ---------- */
 const seaMat=new THREE.ShaderMaterial({uniforms:{t:TT,sunDir:SUN,fogD:FOGD,deep:{value:new THREE.Color().setRGB(.012,.04,.055)}},
  vertexShader:`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:SKY+FOG+`uniform float t;uniform vec3 deep;varying vec3 vW;
   void main(){vec2 p=vW.xz;float a=t*.55;
    p+=vec2(sin(p.y*.021+a*.13)+sin(p.y*.0067+1.7),cos(p.x*.017-a*.11)+cos(p.x*.0059+.6))*11.;   // slow warp, so the swell does not line up in a grid
    float hf=1.-smoothstep(120.,700.,distance(vW,cameraPosition));                                // ripples fade out with distance
    vec3 n=normalize(vec3(.05*cos(p.x*.09+a)+.035*cos(p.y*.13-a*1.3)+.028*cos(dot(p,vec2(.047,.081))+a*.9)+hf*(.02*cos((p.x+p.y)*.31+a*2.1)+.012*cos((p.x-p.y)*.71-a*2.7)),1.,
                          .045*cos(p.y*.1+a*.8)+.03*cos((p.x-p.y)*.19-a*1.6)+.026*cos(dot(p,vec2(-.066,.039))-a*.7)+hf*.015*cos((p.x*.7+p.y)*.53+a*2.4)));
    vec3 v=normalize(vW-cameraPosition),r=reflect(v,n);r.y=abs(r.y);
    float fr=.02+.98*pow(1.-max(dot(-v,n),0.),5.);
    vec3 c=mix(deep,skyCol(r),fr)+vec3(1.,.62,.32)*pow(max(dot(r,sunDir),0.),220.)*2.4;
    gl_FragColor=vec4(fogIt(c,vW),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});
 const sea=mesh(new THREE.PlaneGeometry(6000,6000,1,1),seaMat);sea.rotation.x=-Math.PI/2;sea.position.y=SEA;root.add(sea);

 /* ---------- deck: the lab stands on a raised platform with a lit edge ---------- */
 const deck=mesh(new THREE.CylinderGeometry(R,R+0.25,0.6,128,1,false),new THREE.MeshStandardMaterial({color:0x0b1218,roughness:0.9,metalness:0.1}));
 deck.position.set(deckW.x,-0.3,deckW.z);deck.receiveShadow=true;deck.userData.deck=true;scene.add(deck); // not in the world group: it takes shadows and AO
 const rim=mesh(new THREE.TorusGeometry(R+0.02,0.035,8,192),glowMat(0x5fd4e8,0.75,1.25));rim.rotation.x=Math.PI/2;rim.position.set(deckW.x,0.01,deckW.z);rim.userData.noAO=true;rim.userData.glow=true;scene.add(rim);
 const rim2=mesh(new THREE.TorusGeometry(R+0.26,0.02,6,192),glowMat(0x5fd4e8,0.4,0.9));rim2.rotation.x=Math.PI/2;rim2.position.set(deckW.x,-0.56,deckW.z);rim2.userData.glow=true;root.add(rim2);

 /* ---------- lamps seen from afar ---------- */
 const lampList=[];
 const lamp=(p,c,k=4,rate=0,ph=0)=>{lampList.push([p,new THREE.Color(c).multiplyScalar(k),rate,ph])};
 function lampPoints(list){const n=list.length,P=new Float32Array(n*3),Cc=new Float32Array(n*3),B=new Float32Array(n*2);
  list.forEach(([p,c,rate,ph],i)=>{P.set([p.x,p.y,p.z],i*3);Cc.set([c.r,c.g,c.b],i*3);B.set([rate,ph],i*2)});
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(P,3));g.setAttribute("lc",new THREE.BufferAttribute(Cc,3));g.setAttribute("lb",new THREE.BufferAttribute(B,2));
  const pts=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:TT,px:PX,fogD:FOGD},vertexShader:LV,fragmentShader:LF}));
  pts.frustumCulled=false;return pts}

 /* ---------- 10 · power: onshore and offshore wind, solar fields, wave energy ---------- */
 const power=new THREE.Group();power.name="power";root.add(power);
 // wind turbines (instanced): tower, transition piece offshore, nacelle, spinner, three blades
 const TB=[];const upwind=W(0,0,-1).sub(W(0,0,0)).normalize(); // wind from the sea; rotors face it
 function turbine(u,d,big){const L=landHeight(u,d);const off=L.s>-4;const H=big?58:46,Lb=big?38:28;
  const y0=off?SEA+10:L.h-0.5;const ax=upwind.clone().applyAxisAngle(UPV,(rnd()-.5)*0.3);
  const q=new THREE.Quaternion().setFromUnitVectors(ZV,ax);const base=W(u,y0,d);const top=base.clone().add(new THREE.Vector3(0,H,0));
  const hub=top.clone().add(new THREE.Vector3(0,0.025*H,0)).addScaledVector(ax,0.13*H);
  TB.push({u,d,base,top,H,Lb,q,ax,hub,off,w:1.05+rnd()*0.4,ph:rnd()*6.28})}
 [[-180,-1060],[20,-1040],[220,-1080],[-290,-1300],[-80,-1320],[130,-1290],[340,-1330],[-170,-1560],[40,-1580],[250,-1550]].forEach(([u,d])=>turbine(u,d,true));
 [[-520,-1100],[-650,-1250],[-790,-1160],[-620,-1420],[-880,-1380],[-470,-1240]].forEach(([u,d])=>turbine(u,d,false));
 const bladeGeo=(()=>{const st=[[0,.045,.022,0],[.07,.085,.024,.012],[.25,.074,.017,.02],[.6,.046,.01,.03],[1,.014,.004,.044]];const P=[],I=[];
  for(const [y,c,t,sw] of st)P.push(c*.3-sw*.3,y,0, -sw*.3,y,t, -c*.7-sw,y,0, -sw*.3,y,-t);
  for(let i=0;i<st.length-1;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;I.push(a,b,a+4,b,b+4,a+4)}
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g})();
 const white=wmat(0xe4e9ec,{spec:0.25});
 const towerGeo=new THREE.CylinderGeometry(0.55,1,1,14,1,true);towerGeo.translate(0,0.5,0);
 const towers=inst(towerGeo,white,TB.length),nac=inst(new RoundedBoxGeometry(1,1,1,3,0.24),white,TB.length),spin=inst(new THREE.SphereGeometry(1,14,10),white,TB.length),blades=inst(bladeGeo,white,TB.length*3);
 const offs=TB.filter(t=>t.off);
 const tpGeo=new THREE.CylinderGeometry(1,1,1,16);tpGeo.translate(0,0.5,0);
 const tps=inst(tpGeo,wmat(0xe0b020,{spec:0.2}),offs.length),plat=inst(new THREE.CylinderGeometry(1,1,1,16),wmat(0x3b444c),offs.length);
 TB.forEach((t,k)=>{const rb=t.H*0.034;
  towers.setMatrixAt(k,M4.compose(t.base,q1.identity(),s3.set(rb,t.H,rb)));
  nac.setMatrixAt(k,M4.compose(p3.copy(t.top).add(new THREE.Vector3(0,0.025*t.H,0)).addScaledVector(t.ax,0.02*t.H),t.q,s3.set(0.06*t.H,0.062*t.H,0.2*t.H)));
  spin.setMatrixAt(k,M4.compose(t.hub,t.q,s3.set(0.034*t.H,0.034*t.H,0.05*t.H)));
  lamp(p3.copy(t.top).add(new THREE.Vector3(0,0.06*t.H,0)).clone(),0xff2a1a,5,0.5,0)});
 offs.forEach((t,k)=>{const rb=t.H*0.034*1.15;tps.setMatrixAt(k,M4.compose(W(t.u,SEA-1.5,t.d),q1.identity(),s3.set(rb,11.5,rb)));
  plat.setMatrixAt(k,M4.compose(W(t.u,SEA+7.5,t.d),q1.identity(),s3.set(rb*2.3,0.5,rb*2.3)))});
 const spinBlades=t=>{TB.forEach((tb,k)=>{for(let i=0;i<3;i++){q1.setFromAxisAngle(ZV,tb.ph+t*tb.w+i*2.0944);q2.copy(tb.q).multiply(q1);blades.setMatrixAt(k*3+i,M4.compose(tb.hub,q2,s3.setScalar(tb.Lb)))}});blades.instanceMatrix.needsUpdate=true};
 spinBlades(0);anims.push(spinBlades);
 power.add(towers,nac,spin,blades,tps,plat);
 // offshore substation: jacket, topside with helideck and crane. The turbine strings meet here and the export cable leaves for the shore.
 const OSS={u:120,d:-1180};
 {const b=batch(),YL=0xe0b020,y0=SEA,top=SEA+17,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  const strut=(a,c,r)=>{const A=V3(...a),B=V3(...c);b.add(new THREE.CylinderGeometry(r,r,A.distanceTo(B),8),new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5),new THREE.Quaternion().setFromUnitVectors(UPV,B.clone().sub(A).normalize()),V3(1,1,1)),YL)};
  for(const sx of[-11,11])for(const sz of[-8,8])b.add(new THREE.CylinderGeometry(0.85,1.05,23,12),TR(sx,y0+5.5,sz),YL);
  for(const sz of[-8,8]){strut([-11,y0+1,sz],[11,y0+15,sz],0.3);strut([11,y0+1,sz],[-11,y0+15,sz],0.3)}
  for(const sx of[-11,11]){strut([sx,y0+1,-8],[sx,y0+15,8],0.3);strut([sx,y0+1,8],[sx,y0+15,-8],0.3)}
  b.add(new THREE.BoxGeometry(30,1.2,22),TR(0,top+0.6,0),0x59636b);
  b.add(new RoundedBoxGeometry(27,9,19,2,0.5),TR(0,top+5.7,0),0xd4dadf);
  b.add(new THREE.BoxGeometry(27.2,0.5,3.2),TR(0,top+6.6,9.52),0x2c3a45);                 // window band, landward side
  b.add(new THREE.BoxGeometry(30.6,0.5,22.6),TR(0,top+10.45,0),0x59636b);
  b.add(new RoundedBoxGeometry(12,4.4,9,2,0.4),TR(-6,top+12.9,-4),0xc5ccd1);
  b.add(new THREE.CylinderGeometry(7.5,7.5,0.5,8),TR(12,top+14.3,7,0,Math.PI/8),0x2f5a4a);    // helideck
  for(const [x,z] of[[8,3],[16,3],[8,11],[16,11]])strut([x,top+10.7,z],[12,top+14.1,7],0.22);
  b.add(new THREE.CylinderGeometry(0.9,1,6,10),TR(9,top+13.7,-8),YL);b.add(new THREE.BoxGeometry(1,1,15),TR(9,top+18.6,-1.6,-0.3),YL);   // crane
  for(const sx of[-15.2,15.2])b.add(new THREE.BoxGeometry(0.12,1.1,22.6),TR(sx,top+11.2,0),0x8f9aa1);
  for(const sz of[-11.2,11.2])b.add(new THREE.BoxGeometry(30.6,1.1,0.12),TR(0,top+11.2,sz),0x8f9aa1);
  const m=b.build(wmat(0xffffff,{vc:true,spec:0.25}));place(m,OSS.u,0,OSS.d,0.25);m.frustumCulled=false;power.add(m);m.updateMatrixWorld(true);
  lamp(m.localToWorld(V3(9,top+24,-1)),0xff2a1a,5,0.5,0.6);
  for(const [x,z] of[[-15,-11],[15,-11],[-15,11],[15,11]])lamp(m.localToWorld(V3(x,top+11.6,z)),0xffe9c4,3)}

 // solar fields: tables of 8 x 2 modules (8.4 m x 3.5 m), tilted toward the viewer
 const pvGeo=new THREE.PlaneGeometry(8.4,3.5);
 const PV=[];
 function solarField(u0,d0,cols,rows,du,dd,yaw=0.12){for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const u=u0+i*du,d=d0-j*dd;const L=landHeight(u,d);if(L.s>-8||L.h>6)continue;PV.push([u,d,L.h+1.5,yaw])}}
 solarField(-34,-28,1,3,9.4,6.2,0.22);                                 // next to the lab
 solarField(-150,-170,5,6,9.6,7,0.12);solarField(-215,-250,7,8,9.6,7,0.12);solarField(-330,-330,6,7,9.6,7.5,0.12); // on the plain
 const pvs=inst(pvGeo,wmat(0xffffff,{defs:{CELLS:1}}),PV.length);
 // table structure: backsheet, frame, purlins and rafters lie in the panel plane; posts, braces and footings stand upright
 const TILT=-1.13,ALU=0xaab3b9,GALV=0x87919a;
 const rackA=batch(),rackB=batch();
 {const bs=new THREE.BoxGeometry(8.4,3.5,0.045);bs.setIndex(Array.from(bs.index.array).filter((_,i)=>i<24||i>=30));   // no front face: the cells are drawn there
  rackA.add(bs,TR(0,0,-0.0235),ALU);
  for(const y of[-0.95,0.95])rackA.add(new THREE.BoxGeometry(8.4,0.08,0.1),TR(0,y,-0.096),GALV);
  for(const x of[-2.5,2.5]){rackA.add(new THREE.BoxGeometry(0.08,3.2,0.12),TR(x,0,-0.206),GALV);
   rackB.add(new THREE.BoxGeometry(0.13,1.62,0.13),TR(x,-1.0,-0.085),GALV);
   rackB.add(new THREE.BoxGeometry(0.07,1.58,0.07),TR(x,-0.402,-0.537,-0.609),GALV);
   rackB.add(new THREE.BoxGeometry(0.06,0.95,0.06),TR(x,-0.754,0.367,1.26),GALV);
   rackB.add(new THREE.BoxGeometry(0.42,0.14,0.42),TR(x,-1.45,-0.085),0x8d9499)}}
 const rackM=wmat(0xffffff,{vc:true,spec:0.15});
 const racks=inst(rackA.geo(),rackM,PV.length),posts=inst(rackB.geo(),rackM,PV.length);
 PV.forEach(([u,d,y,yaw],k)=>{const p=W(u,y,d);q1.setFromEuler(new THREE.Euler(TILT,AZ+yaw,0,"YXZ"));M4.compose(p,q1,s3.set(1,1,1));pvs.setMatrixAt(k,M4);racks.setMatrixAt(k,M4);
  q1.setFromEuler(new THREE.Euler(0,AZ+yaw,0,"YXZ"));posts.setMatrixAt(k,M4.compose(p,q1,s3.set(1,1,1)))});
 power.add(pvs,racks,posts);

 // wave energy: point-absorber buoys and two hinged attenuators
 const BU=[[-6,-128],[14,-122],[34,-140],[-18,-160],[4,-172],[26,-188],[50,-166],[-32,-198]].filter(([u,d])=>landHeight(u,d).s>6);
 const buoyGeo=new THREE.CylinderGeometry(2.3,1.9,2.4,18);buoyGeo.translate(0,0.4,0);
 const mastGeo=new THREE.CylinderGeometry(0.18,0.5,3,8);mastGeo.translate(0,2.8,0);
 const buoys=inst(buoyGeo,wmat(0xf2b31c,{spec:0.3}),BU.length),masts=inst(mastGeo,wmat(0x30363c),BU.length);
 const bLamps=lampPoints(BU.map(()=>[new THREE.Vector3(),new THREE.Color(0xffd27a).multiplyScalar(4),0.33,0.5]));
 const ATT=[{u:6,d:-206,a:0.22},{u:72,d:-236,a:0.32}].filter(a=>landHeight(a.u,a.d).s>10);
 const NS=6,segL=21;const capGeo=new THREE.CapsuleGeometry(1.7,segL-3.4,4,14);capGeo.rotateX(Math.PI/2);
 const segs3=inst(capGeo,wmat(0xc8372b,{spec:0.35}),ATT.length*NS);
 const waves=t=>{
  BU.forEach(([u,d],k)=>{const y=SEA+0.35*Math.sin(t*1.15+k*1.7);q1.setFromEuler(new THREE.Euler(0.06*Math.sin(t*0.9+k),0,0.06*Math.cos(t*1.1+k*2)));
   const p=W(u,y,d);buoys.setMatrixAt(k,M4.compose(p,q1,s3.set(1,1,1)));masts.setMatrixAt(k,M4);
   bLamps.geometry.attributes.position.setXYZ(k,p.x,p.y+4.6,p.z)});
  buoys.instanceMatrix.needsUpdate=true;masts.instanceMatrix.needsUpdate=true;bLamps.geometry.attributes.position.needsUpdate=true;
  ATT.forEach((a,j)=>{const du=Math.sin(a.a),dd=-Math.cos(a.a);
   for(let i=0;i<NS;i++){const s=i*(segL+1.6),ph=s*0.075-t*0.95;const y=SEA+0.25+0.55*Math.sin(ph);
    q1.setFromAxisAngle(UPV,AZ+Math.PI-a.a);q2.setFromAxisAngle(new THREE.Vector3(1,0,0),-0.55*0.075*Math.cos(ph)*6);q1.multiply(q2);
    segs3.setMatrixAt(j*NS+i,M4.compose(W(a.u+du*s,y,a.d+dd*s),q1,s3.set(1,1,1)))}});
  segs3.instanceMatrix.needsUpdate=true};
 waves(0);anims.push(waves);
 power.add(buoys,masts,segs3,bLamps);

 /* ---------- energy, water and ammonia lines into the lab (glowing pulses run toward where the flow goes) ---------- */
 const cableMat=(c,k,len)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  uniforms:{t:TT,c:{value:new THREE.Color(c).multiplyScalar(k)},len:{value:len},fogD:FOGD},
  vertexShader:`varying vec2 vU;varying float vD;varying vec3 vN;varying vec3 vV;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vV=cameraPosition-w.xyz;vD=length(vV);vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform float t;uniform vec3 c;uniform float len;uniform float fogD;varying vec2 vU;varying float vD;varying vec3 vN;varying vec3 vV;
   void main(){float f=fract(vU.x*len-t*.45);float p=smoothstep(.0,.45,f)*(1.-smoothstep(.45,.55,f));
    float core=abs(dot(normalize(vN),normalize(vV)));core=.22+.78*core*core;      // bright core, soft edge: reads as a glowing line, not a flat band
    gl_FragColor=vec4(c*(.2+1.25*p)*core*exp(-fogD*fogD*vD*vD*.6),1.);}`});
 const edge=(u,d)=>{const a=Math.atan2(d-C.d,u-C.u);return [C.u+Math.cos(a)*(R+0.4),C.d+Math.sin(a)*(R+0.4)]};
 function line(pts,c,k=1.25,lift=0.3){
  const c2=new THREE.CatmullRomCurve3(pts.map(([u,d])=>new THREE.Vector3(u,0,d)),false,"centripetal");
  const n=Math.max(8,Math.round(c2.getLength()/5));const P=[];
  for(let i=0;i<=n;i++){const p=c2.getPointAt(i/n);const L=landHeight(p.x,p.z);P.push(W(p.x,Math.max(L.h,SEA)+lift,p.z))}
  const cv=new THREE.CatmullRomCurve3(P,false,"centripetal"),len=cv.getLength(),sg=Math.min(500,Math.max(24,Math.round(len/2.5)));
  const g=new THREE.TubeGeometry(cv,sg,1,5,false),pa=g.attributes.position,ctr=new THREE.Vector3();
  for(let i=0;i<=sg;i++){cv.getPointAt(i/sg,ctr);const r=0.06+0.0028*ctr.distanceTo(deckW);
   for(let j=0;j<=5;j++){const k=i*6+j;p3.fromBufferAttribute(pa,k).sub(ctr).multiplyScalar(r).add(ctr);pa.setXYZ(k,p3.x,p3.y,p3.z)}}
  const m=mesh(g,cableMat(c,k,len/22));m.renderOrder=3;m.frustumCulled=false;root.add(m);return m}
 const TEAL=FLOW.power,BLUE=FLOW.water,GREEN=FLOW.nh3;
 const UD=(x,z)=>[x*cA-z*sA,x*sA+z*cA];                    // world -> view-aligned
 // power: offshore wind and wave energy come ashore next to the water station, onshore wind and solar come from the left;
 // all three run into the cable sealing ends of the site substation
 const [sx,sz]=YARD.sealing;
 line([[OSS.u-4,OSS.d+13],[70,-820],[32,-520],[26,-200],[26,-100],[22,-66],UD(sx-0.1,sz-24),UD(sx-0.1,sz-7),UD(sx-0.1,sz-1)],TEAL);
 // the two wave attenuators feed into the export cable
 for(const pts of[[[72,-238],[46,-226],[28,-214]],[[6,-208],[16,-204],[26,-200]]])if(landHeight(pts[0][0],pts[0][1]).s>10)line(pts,TEAL,0.8);
 // turbine strings to the offshore substation
 line([[-180,-1060],[20,-1040],[OSS.u-16,OSS.d+4]],TEAL,0.8);
 line([[-290,-1300],[-80,-1320],[130,-1290],[OSS.u+3,OSS.d-13]],TEAL,0.8);
 line([[-170,-1560],[40,-1580],[250,-1550],[340,-1330],[220,-1080],[OSS.u+16,OSS.d+6]],TEAL,0.8);
 line([[-520,-1100],[-330,-600],[-200,-300],[-130,-150],[-92,-72],[-50,-53],UD(sx-3,sz-21),UD(sx-0.5,sz-7.5),UD(sx-0.5,sz-1)],TEAL);
 line([[-30,-37],[-12,-46],UD(sx-1.5,sz-18),UD(sx-0.9,sz-8),UD(sx-0.9,sz-1)],TEAL);
 // clean water: water station to the site's water intake (electrolyzer feed) and to the farm (irrigation)
 const [wx,wz]=YARD.diTank;
 line([[WATER.u-1,WATER.d+7],[9,-44],UD(wx,wz-5.5),UD(wx,wz-1.35)],BLUE);
 line([[WATER.u-9,WATER.d+2],[-20,-70],[-40,-84],[FARM.u+25,FARM.d+9]],BLUE);
 // green ammonia: from product storage to the farm
 const [nx,nz]=YARD.nh3;
 line([UD(nx,nz),UD(nx-2.6,nz-1.2),[-26,-50],[-36,-66],[FARM.u+24,FARM.d-2],[FARM.u+19,FARM.d-6]],GREEN);


 /* ---------- roads from the site to the farm and to the water plant: ribbons that follow the ground ---------- */
 {const P=[],Cc=[],I=[],asph=new THREE.Color(0x2b3138),ln=new THREE.Color(0xaeb6ba);
  const strip=(pts,w,c,lift)=>{const cv=new THREE.CatmullRomCurve3(pts.map(([u,d])=>new THREE.Vector3(u,0,d)),false,"centripetal"),n=Math.round(cv.getLength()/2),base=P.length/3,p=new THREE.Vector3(),t=new THREE.Vector3();
   for(let i=0;i<=n;i++){cv.getPointAt(i/n,p);cv.getTangentAt(i/n,t);const nu=-t.z*w/2,nd=t.x*w/2;
    for(const s of[1,-1]){const u=p.x+nu*s,d=p.z+nd*s;P.push(X(u,d),landHeight(u,d).h+lift,Z(u,d));Cc.push(c.r,c.g,c.b)}}
   for(let i=0;i<n;i++){const a=base+i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}};
  const farmRoad=[UD(-25.15,-14.4),UD(-26.5,-16.4),[-22,-41],[-34,-48],[-46,-50.5],[-50.5,-56],[-50.5,-71.5]],waterRoad=[UD(-8.4,-18.8),UD(-8.4,-29),[14,-40],[9,-52],[5,-56.5]];
  for(const r of[farmRoad,waterRoad])strip(r,3.4,asph,0.05);
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("color",new THREE.Float32BufferAttribute(Cc,3));g.setIndex(I);g.computeVertexNormals();
  root.add(mesh(g,wmat(0xffffff,{vc:true,defs:{PAVE:1},po:-2})));
  P.length=Cc.length=I.length=0;for(const r of[farmRoad,waterRoad])strip(r,0.1,ln,0.07);
  const g2=new THREE.BufferGeometry();g2.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g2.setAttribute("color",new THREE.Float32BufferAttribute(Cc,3));g2.setIndex(I);g2.computeVertexNormals();
  root.add(mesh(g2,wmat(0xffffff,{vc:true,po:-4})))}

 /* ---------- the yard around the platform (site.js): ring road, substation, water intake, product storage ---------- */
 const yard=buildYard({root,wmat,glowMat,lamp,C:deckW,R,TT,anims,wind:[-upwind.x,-upwind.z]});   // the wind blows in from the sea

 /* ---------- 07 · farm: greenhouses with grow lights, plasma unit, ammonia tank, fuel-cell tractor ---------- */
 const farm=new THREE.Group();farm.name="farm";place(farm,FARM.u,-0.6,FARM.d);root.add(farm);farm.updateMatrixWorld(true);
 const glassM=wmat(0x9fd8c8,{defs:{GLASS:1},op:0.07}),frameM=new THREE.LineBasicMaterial({color:0xa9b8c0,transparent:true,opacity:0.3});
 const plantM=wmat(0xffffff,{}),leafCols=[0x3f8f45,0x4d9e4a,0x2f7a3d,0x5aa852];
 for(const gx of[-13.5,-4.5,4.5]){const Wd=8,He=3.6,Hr=5.3,L=22;const g=new THREE.Group();g.position.set(gx,0,-2);farm.add(g);
  const sh=new THREE.Shape();sh.moveTo(-Wd/2,0);sh.lineTo(Wd/2,0);sh.lineTo(Wd/2,He);sh.lineTo(0,Hr);sh.lineTo(-Wd/2,He);sh.lineTo(-Wd/2,0);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false});geo.translate(0,0,-L/2);
  const gl=mesh(geo,glassM);gl.renderOrder=4;g.add(gl);
  const F=[];for(let z=-L/2;z<=L/2+0.01;z+=3){F.push(-Wd/2,0,z,-Wd/2,He,z, -Wd/2,He,z,0,Hr,z, 0,Hr,z,Wd/2,He,z, Wd/2,He,z,Wd/2,0,z)}
  F.push(-Wd/2,He,-L/2,-Wd/2,He,L/2, Wd/2,He,-L/2,Wd/2,He,L/2, 0,Hr,-L/2,0,Hr,L/2, -Wd/2,0,L/2,Wd/2,0,L/2);
  for(const x of[-2,2])F.push(x,0,L/2,x,He+(Hr-He)*(1-Math.abs(x)/(Wd/2)),L/2);
  const fg=new THREE.BufferGeometry();fg.setAttribute("position",new THREE.Float32BufferAttribute(F,3));g.add(new THREE.LineSegments(fg,frameM));
  const rows=inst(new THREE.BoxGeometry(0.9,0.75,L-2),plantM,4);for(let i=0;i<4;i++){rows.setMatrixAt(i,M4.makeTranslation(-2.7+i*1.8,0.38,0));rows.setColorAt(i,new THREE.Color(leafCols[i]))}g.add(rows);
  const lt=glowMat(0xc56bff,0.95,2.6);for(let i=0;i<3;i++){const bar=mesh(new THREE.BoxGeometry(0.22,0.08,L-2.5),lt);bar.position.set(-1.8+i*1.8,He-0.35,0);bar.userData.glow=true;g.add(bar)}
  const spill=mesh(new THREE.PlaneGeometry(Wd-0.6,L-0.6),glowMat(0x9b4dff,0.22,1));spill.rotation.x=-Math.PI/2;spill.position.y=0.05;g.add(spill)}
 // ammonia tank (sphere on legs, green band) and the plasma unit that feeds the greenhouses
 const tankW=wmat(0xe6ebee,{spec:0.4});
 {const g=new THREE.Group();g.position.set(14.5,0,-8);farm.add(g);const Rs=2.8,yc=4.4;
  g.add(at(mesh(new THREE.SphereGeometry(Rs,32,20),tankW),[0,yc,0]));
  g.add(at(mesh(new THREE.CylinderGeometry(Rs+0.03,Rs+0.03,0.7,40,1,true),wmat(0x2fae5a)),[0,yc,0]));
  const lg=inst(new THREE.CylinderGeometry(0.16,0.16,yc,8),wmat(0x5b656d),6);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;lg.setMatrixAt(i,M4.makeTranslation(Math.cos(a)*Rs*0.8,yc/2,Math.sin(a)*Rs*0.8))}g.add(lg);
  lamp(farm.localToWorld(new THREE.Vector3(14.5,yc+Rs+0.4,-8)),0xffe2b0,3)}
 {const g=new THREE.Group();g.position.set(13.5,0,6);farm.add(g);
  g.add(at(mesh(new THREE.BoxGeometry(9,2.6,2.5),wmat(0xd9dee2,{spec:0.3})),[0,1.3,0]));
  const win=mesh(new THREE.PlaneGeometry(6,0.5),glowMat(0xb46bff,0.95,3));win.position.set(0,1.75,1.26);win.userData.glow=true;g.add(win);
  for(let i=0;i<3;i++){const x=-2.6+i*2.6;g.add(at(mesh(new THREE.CylinderGeometry(0.32,0.32,2.2,16),glassM),[x,3.7,0]));
   const core=mesh(new THREE.CylinderGeometry(0.11,0.11,2.0,10),glowMat(0xc98bff,1,3.2));core.position.set(x,3.7,0);core.userData.glow=true;g.add(core);
   g.add(at(mesh(new THREE.CylinderGeometry(0.42,0.42,0.25,16),wmat(0x59636b)),[x,2.72,0]),at(mesh(new THREE.CylinderGeometry(0.42,0.42,0.25,16),wmat(0x59636b)),[x,4.9,0]))}
  // irrigation main from the plasma unit along the greenhouse fronts
  const pm=wmat(0x6f8fa0,{spec:0.3});const p1=mesh(new THREE.CylinderGeometry(0.16,0.16,27,10),pm);p1.rotation.z=Math.PI/2;p1.position.set(-4.5,0.5,9.6);farm.add(p1)}
 // fuel-cell tractor on the lane in front of the greenhouses
 const tractor=new THREE.Group();farm.add(tractor);
 {const gr=wmat(0x2f9a4a,{spec:0.5}),dk=wmat(0x1d2328),tyre=wmat(0x15181b);
  tractor.add(at(mesh(new THREE.BoxGeometry(3.0,0.9,1.3),gr),[0.2,1.15,0]),at(mesh(new THREE.BoxGeometry(1.6,0.12,1.5),gr),[-0.75,2.95,0]),at(mesh(new THREE.BoxGeometry(1.4,0.5,1.3),dk),[-0.75,1.75,0]));
  tractor.add(at(mesh(new THREE.BoxGeometry(1.5,0.95,1.4),wmat(0x9fd8e8,{defs:{GLASS:1},op:0.25})),[-0.75,2.45,0]));
  const h2=mesh(new THREE.CylinderGeometry(0.32,0.32,1.5,14),tankW);h2.rotation.z=Math.PI/2;h2.position.set(0.75,1.95,0);tractor.add(h2);
  const band=mesh(new THREE.CylinderGeometry(0.335,0.335,0.25,14),wmat(0x4ea3ff));band.rotation.z=Math.PI/2;band.position.set(0.75,1.95,0);tractor.add(band);
  for(const [x,r] of[[-0.85,0.78],[1.15,0.48]])for(const z of[-0.78,0.78]){const w=mesh(new THREE.CylinderGeometry(r,r,0.42,16),tyre);w.rotation.x=Math.PI/2;w.position.set(x,r,z);tractor.add(w)}
  for(const z of[-0.45,0.45]){const hl=mesh(new THREE.SphereGeometry(0.1,8,6),glowMat(0xfff1cc,1,4));hl.position.set(1.72,1.2,z);hl.userData.glow=true;tractor.add(hl)}}
 const lane={u0:-48,u1:-28,d:-57};   // along the rows of the field in front of the farm
 anims.push(t=>{const L=lane.u1-lane.u0,s=(t*2.4)%(2*L),fw=s<L,u=fw?lane.u0+s:lane.u1-(s-L),d=lane.d+(fw?0:2.4);
  tractor.position.set(u-FARM.u,landHeight(u,d).h+0.6,d-FARM.d);tractor.rotation.y=fw?0:Math.PI});

 /* ---------- 08 · water purification: clarifier, plasma treatment tower, clean-water tank, hall with solar roof ---------- */
 const water=new THREE.Group();water.name="water";place(water,WATER.u,-0.6,WATER.d);root.add(water);water.updateMatrixWorld(true);
 const concrete=wmat(0x9aa3a6),steelW=wmat(0x7b8790,{spec:0.4});
 {const g=new THREE.Group();g.position.set(-6.5,0,-0.5);water.add(g);const Rc=4;   // clarifier with a turning scraper bridge
  g.add(at(mesh(new THREE.CylinderGeometry(Rc,Rc,1.6,48,1,true),concrete),[0,0.8,0]),at(mesh(new THREE.RingGeometry(Rc-0.22,Rc+0.04,48),concrete),[0,1.6,0],[-Math.PI/2,0,0]));
  const wt=mesh(new THREE.CircleGeometry(Rc-0.18,48),wmat(0x1b4a5c,{spec:1.2}));wt.rotation.x=-Math.PI/2;wt.position.y=1.38;g.add(wt);
  g.add(at(mesh(new THREE.CylinderGeometry(0.42,0.42,2.1,16),concrete),[0,1.05,0]));
  const br=new THREE.Group();br.position.y=1.85;g.add(br);
  br.add(at(mesh(new THREE.BoxGeometry(Rc,0.3,0.8),steelW),[Rc/2,0,0]),at(mesh(new THREE.BoxGeometry(0.06,0.55,0.06),steelW),[Rc-0.2,0.4,0.35]));
  anims.push(t=>{br.rotation.y=t*0.12})}
 {const g=new THREE.Group();g.position.set(1.2,0,-3);water.add(g);const Ht=6.6,Rt=1.2;  // plasma treatment tower with pulsing discharge rings
  g.add(at(mesh(new THREE.BoxGeometry(3.4,0.5,3.4),concrete),[0,0.25,0]),at(mesh(new THREE.CylinderGeometry(Rt,Rt,Ht,32),wmat(0xdfe5e8,{spec:0.4})),[0,0.5+Ht/2,0]),at(mesh(new THREE.ConeGeometry(Rt*1.04,0.8,32),steelW),[0,0.5+Ht+0.4,0]));
  const rings=[];for(let i=0;i<4;i++){const r=mesh(new THREE.TorusGeometry(Rt+0.06,0.1,8,40),glowMat(0xb56cff,1,3));r.rotation.x=Math.PI/2;r.position.y=1.4+i*1.5;r.userData.glow=true;g.add(r);rings.push(r)}
  const slit=mesh(new THREE.PlaneGeometry(0.32,Ht-1.1),glowMat(0xc58cff,0.9,2.2));slit.position.set(0,0.5+Ht/2,Rt+0.02);slit.userData.glow=true;g.add(slit);
  anims.push(t=>{rings.forEach((r,i)=>{r.material.opacity=0.45+0.55*Math.max(0,Math.sin(t*2.4-i*0.9))})});
  lamp(water.localToWorld(new THREE.Vector3(1.2,0.5+Ht+1.1,-3)),0xff3020,4,0.5,0.25)}
 {const g=new THREE.Group();g.position.set(6.6,0,0);water.add(g);const Rw=2.1,Hw=4;  // clean-water tank
  g.add(at(mesh(new THREE.CylinderGeometry(Rw,Rw,Hw,32),wmat(0xe8edf0,{spec:0.4})),[0,Hw/2,0]),at(mesh(new THREE.CylinderGeometry(Rw+0.02,Rw+0.02,0.5,32,1,true),wmat(0x2f7fd8)),[0,Hw*0.66,0]),at(mesh(new THREE.ConeGeometry(Rw+0.05,0.7,32),steelW),[0,Hw+0.35,0]))}
 {const g=new THREE.Group();g.position.set(1,0,4.6);water.add(g);  // control hall with a solar roof
  g.add(at(mesh(new THREE.BoxGeometry(6.5,3,4),wmat(0xc9d0d4)),[0,1.5,0]));
  g.add(at(mesh(new THREE.PlaneGeometry(1.6,2.2),wmat(0x3a454e)),[-1.6,1.1,2.01]));
  const win=mesh(new THREE.PlaneGeometry(2.6,0.55),glowMat(0xffe0a8,0.8,1.6));win.position.set(1.3,2.0,2.01);win.userData.glow=true;g.add(win);
  const roof=inst(new THREE.PlaneGeometry(3,1.75),wmat(0xffffff,{defs:{CELLS:1}}),4);
  for(let i=0;i<4;i++){q1.setFromEuler(new THREE.Euler(-1.25,0,0));roof.setMatrixAt(i,M4.compose(p3.set(-1.55+(i%2)*3.1,3.35,-0.95+Math.floor(i/2)*1.9),q1,s3.set(1,1,1)))}g.add(roof)}
 {const pm=wmat(0x4e7fa8,{spec:0.4});const pp=(a,b,r=0.18)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B);const m=mesh(new THREE.CylinderGeometry(r,r,L,10),pm);m.position.copy(A).add(B).multiplyScalar(0.5);m.quaternion.setFromUnitVectors(UPV,B.clone().sub(A).normalize());water.add(m)};
  pp([-2.6,0.9,-1.4],[0,0.9,-3]);pp([2.4,0.9,-3],[4.7,0.9,-0.6]);pp([-6.5,0.4,-4.4],[-6.5,0.4,-13])}

 /* ---------- trees: windbreaks around the farm, copses on the plain, conifers on the hills ---------- */
 const TS=[];const tree=(u,d,s,kind=0)=>{const L=landHeight(u,d);if(L.s>-10||L.r<R+8)return;for(const [pu,pd,hu,hd] of pads)if(Math.abs(u-pu)<hu*0.95&&Math.abs(d-pd)<hd*0.95)return;TS.push([u,d,L.h,s,L.h>5,kind,rnd()*6.283])};
 for(let u=-108;u<=-14;u+=3.4)tree(u+rnd()*1.2,FARM.d-29+rnd()*1.5,0.75+rnd()*0.5,rnd()<0.75?1:0);
 for(let d=-38;d>=-104;d-=3.4)tree(FARM.u-33+rnd()*1.2,d,0.75+rnd()*0.5,rnd()<0.75?1:0);
 for(let d=-50;d>=-80;d-=3.6)tree(WATER.u+19+rnd(),d,0.7+rnd()*0.4,1);
 for(let i=0;i<(small?260:620);i++){const u=-60-rnd()*760,d=-40-rnd()*1100,L=landHeight(u,d);
  if(L.h>5){if(rnd()<0.75)tree(u,d,0.9+rnd()*0.8,0)}else{const p=plot(u,d);if(p.e<0.05||rnd()<0.08)tree(u,d,0.7+rnd()*0.6,rnd()<0.7?1:0)}}
 // two kinds, each a foliage mesh tinted per tree: conifers in three tiers, broadleaf trees with a lumpy crown; one trunk mesh for both
 const vshade=(g,f)=>{const p=g.attributes.position,a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const v=f(p.getX(i),p.getY(i),p.getZ(i));a[i*3]=a[i*3+1]=a[i*3+2]=v}g.setAttribute("color",new THREE.BufferAttribute(a,3));return g};
 const tier=(r,y0,y1,rot)=>{const g=new THREE.ConeGeometry(r,y1-y0,small?7:10,1,true);g.rotateY(rot);g.translate(0,(y0+y1)/2,0);return vshade(g,(x,y)=>0.5+0.62*(y-y0)/(y1-y0))};
 const coniferGeo=mergeGeometries([tier(1,0.13,0.6,0),tier(0.77,0.36,0.81,0.5),tier(0.52,0.58,1,1.1)]);
 const crownGeo=(()=>{const g=new THREE.IcosahedronGeometry(1,small?1:2),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=0.8+0.36*vnoise(x*2.1+y*1.7+7,z*2.1-y*1.3+3);p.setXYZ(i,x*k,y*k,z*k)}
  vshade(g,(x,y)=>0.58+0.5*Math.min(1,Math.max(0,(y+1)/1.7)));g.scale(1,0.4,1);g.translate(0,0.62,0);return g})();
 const trunkGeo=new THREE.CylinderGeometry(0.72,1,1,6,1,true);trunkGeo.translate(0,0.5,0);
 const CN=TS.filter(t=>!t[5]),BL=TS.filter(t=>t[5]);
 const leafM=wmat(0xffffff,{vc:true}),conifers=inst(coniferGeo,leafM,CN.length),crowns=inst(crownGeo,leafM,BL.length),trunks=inst(trunkGeo,wmat(0x4a3b2c),TS.length);
 const tcC=[0x2d5a35,0x376b3b,0x24502f,0x40703a].map(c=>new THREE.Color(c)),tcB=[0x4f8a3c,0x5e9645,0x437a38,0x6a9d48].map(c=>new THREE.Color(c));
 let nt=0;
 CN.forEach(([u,d,h,s,hill,,yaw],k)=>{const r=(hill?1.55:1.9)*s,ht=(hill?8.2:7)*s,p=W(u,h-0.25,d);q1.setFromAxisAngle(UPV,yaw);
  conifers.setMatrixAt(k,M4.compose(p,q1,s3.set(r,ht,r)));conifers.setColorAt(k,tcC[k%4]);trunks.setMatrixAt(nt++,M4.compose(p,q1,s3.set(0.11*s,ht*0.2,0.11*s)))});
 BL.forEach(([u,d,h,s,,,yaw],k)=>{const r=2.45*s,ht=6.3*s,p=W(u,h-0.25,d);q1.setFromAxisAngle(UPV,yaw);
  crowns.setMatrixAt(k,M4.compose(p,q1,s3.set(r,ht,r)));crowns.setColorAt(k,tcB[k%4]);trunks.setMatrixAt(nt++,M4.compose(p,q1,s3.set(0.2*s,ht*0.36,0.2*s)))});
 root.add(conifers,crowns,trunks);

 /* ---------- crop fields around the farm (rows drawn by the FIELD shader) ---------- */
 {const FD=[[-38,-58,22,14,0x5e8b3f,1.3],[-62,-62,20,16,0x9e9b4f,1.4],[-20,-48,12,10,0x6d9a44,1.2],[-125,-70,30,36,0x86944b,1.6],[-130,-125,34,30,0x725f41,2.2],[-170,-90,36,44,0x587a39,1.5]];
  const P=[],Cc=[],S=[],I=[];const c=new THREE.Color();
  for(const [u0,d0,w,l,cc,per] of FD){const corners=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>landHeight(u0+a*w/2,d0+b*l/2));if(corners.some(L=>L.s>-6))continue;
   const nu=Math.ceil(w/3),nd=Math.ceil(l/3),base=P.length/3;
   for(let j=0;j<=nd;j++)for(let i=0;i<=nu;i++){const x=-w/2+w*i/nu,z=-l/2+l*j/nd,u=u0+x,d=d0+z;const L=landHeight(u,d);P.push(X(u,d),L.h+0.08,Z(u,d));
    c.set(cc).multiplyScalar(0.9+0.2*fbm(u*0.2,d*0.2));Cc.push(c.r,c.g,c.b);S.push(x/per)}
   for(let j=0;j<nd;j++)for(let i=0;i<nu;i++){const a=base+j*(nu+1)+i,b=a+1,e=a+nu+1,f=e+1;I.push(a,e,b,b,e,f)}}
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("color",new THREE.Float32BufferAttribute(Cc,3));g.setAttribute("fs",new THREE.Float32BufferAttribute(S,1));g.setIndex(I);g.computeVertexNormals();
  root.add(mesh(g,wmat(0xffffff,{vc:true,defs:{FIELD:1}})))}

 /* ---------- lamps ---------- */
 root.add(lampPoints(lampList));

 function at(o,p,r){if(p)o.position.set(...p);if(r)o.rotation.set(...r);return o}
 farm.updateMatrixWorld(true);water.updateMatrixWorld(true);
 const stations={
  farm:{group:farm,label:farm.localToWorld(new THREE.Vector3(-4,9.5,-2)),focus:{t:farm.localToWorld(new THREE.Vector3(5,2.5,-1)),d:58,el:0.32}},
  water:{group:water,label:water.localToWorld(new THREE.Vector3(1,8.6,-3)),focus:{t:water.localToWorld(new THREE.Vector3(1,2.5,0)),d:38,el:0.3}},
  power:{group:power,label:W(-190,108,-1300),focus:{t:W(20,40,-1150),d:560,el:0.12}},
  fuel:{group:yard.groups.fuel,label:new THREE.Vector3(YARD.label[0],4.6,YARD.label[1]),focus:{t:new THREE.Vector3(YARD.focus[0],0.9,YARD.focus[1]),d:34,el:0.3}},
  // overview of the whole site: no tag, not clickable in the scene; always seen from the home direction, with the platform,
  // the farm and the water plant in view (side: metres the view moves left to clear the panel, narrow: step back on upright screens)
  site:{group:yard.groups.site,label:null,nopick:true,focus:{t:W(-22,0,-25),d:96,el:0.5,az:AZ,side:30,narrow:1.75}}};
 return {root,deck,C,R,W,X,Z,sunDir,landHeight,stations,pick:[[yard.groups.power,"power"],[yard.groups.water,"water"]],
  setPixelRatio(d){PX.value=d},
  update(t){TT.value=t;for(const f of anims)f(t)}};
}
