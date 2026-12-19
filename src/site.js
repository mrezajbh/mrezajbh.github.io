// Home page 3D lab, part 3: the plant site. Illustrative, not to scale.
// buildPlatform: the surface under the units, drawn as a plant platform (sealed concrete slab with joints, plinths,
// painted walkways, trench covers, railing, light masts) and the flow lines in the floor that tie the units together.
// buildYard: the yard around the platform (ring road, substation and water intake, product storage and loading),
// where the power, water and product lines of the landscape (world.js) meet the platform.
// Everything is laid out in world coordinates, on the same axes as the units.
import * as THREE from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";

/* flow colours, shared with the lines of the landscape */
export const FLOW={power:0x34e0d0,water:0x4ea3ff,h2:0xb9dcff,co2:0xe8ecef,product:0xffb347,nh3:0x4fd67a};

/* ---------- helpers ---------- */
const M4=()=>new THREE.Matrix4();
export const TR=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>M4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,"YXZ")),new THREE.Vector3(sx,sy,sz));
// many static parts merged into one mesh: add(geometry, matrix, colour); shade(y0,h) darkens colours toward the ground
export function batch(){const parts=[];
 return {n:0,
  add(g,m,c=0xffffff,shade=null){g=g.index?g.toNonIndexed():g.clone();for(const k of Object.keys(g.attributes))if(k!=="position"&&k!=="normal")g.deleteAttribute(k);
   if(m)g.applyMatrix4(m);const col=new THREE.Color(c),pa=g.attributes.position,n=pa.count,a=new Float32Array(n*3);
   for(let i=0;i<n;i++){let s=1;if(shade){const t=Math.min(1,Math.max(0,(pa.getY(i)-shade[0])/shade[1]));s=0.58+0.42*t*(2-t)}a[i*3]=col.r*s;a[i*3+1]=col.g*s;a[i*3+2]=col.b*s}
   g.setAttribute("color",new THREE.BufferAttribute(a,3));parts.push(g);this.n++;return this},
  geo(){return mergeGeometries(parts,false)},
  build(mat){return parts.length?new THREE.Mesh(this.geo(),mat):null}}}
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
const cylG=(r,h,s=16,r2=r)=>new THREE.CylinderGeometry(r2,r,h,s);
// flat ribbons with mitred corners for the flow lines: points [[x,z],...] in flow direction
function ribbons(){const P=[],U=[],Cc=[],I=[];
 return {add(pts,c,w=0.05,y=0.02){const col=new THREE.Color(c),n=pts.length,base=P.length/3;let dist=0;
   const dirOf=(a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z)||1;return [x/l,z/l]};
   for(let i=0;i<n;i++){const a=i>0?dirOf(pts[i-1],pts[i]):null,b=i<n-1?dirOf(pts[i],pts[i+1]):null;
    let t=a&&b?[a[0]+b[0],a[1]+b[1]]:(a||b);const tl=Math.hypot(t[0],t[1])||1;t=[t[0]/tl,t[1]/tl];
    const ml=a&&b?1/Math.max(0.35,a[0]*t[0]+a[1]*t[1]):1,nx=-t[1]*w/2*ml,nz=t[0]*w/2*ml;
    if(i>0)dist+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    const yy=pts[i][2]!==undefined?pts[i][2]:y;
    P.push(pts[i][0]+nx,yy,pts[i][1]+nz,pts[i][0]-nx,yy,pts[i][1]-nz);U.push(dist,0,dist,1);Cc.push(col.r,col.g,col.b,col.r,col.g,col.b)}
   for(let i=0;i<n-1;i++){const a=base+i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}return this},
  build(T,k=1){const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(U,2));g.setAttribute("color",new THREE.Float32BufferAttribute(Cc,3));g.setIndex(I);
   const m=new THREE.Mesh(g,new THREE.ShaderMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,toneMapped:false,uniforms:{t:T,k:{value:k}},
    vertexShader:`varying vec2 vU;varying vec3 vC;void main(){vU=uv;vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float t;uniform float k;varying vec2 vU;varying vec3 vC;
     void main(){float f=fract(vU.x*.42-t*.55);float p=smoothstep(0.,.5,f)*(1.-smoothstep(.5,.6,f));float e=smoothstep(0.,.45,1.-abs(vU.y-.5)*2.);
      gl_FragColor=vec4(vC*(.3+1.7*p)*e*k,1.);}`}));
   m.userData.glow=true;m.userData.noAO=true;m.renderOrder=3;m.frustumCulled=false;return m}}}

/* ================= the platform under the units ================= */
export function buildPlatform({scene,world,units,bays,M,glowMat,T,small}){
 const R=world.R,C=world.W(world.C.u,0,world.C.d);                  // deck centre in world coordinates
 const inDeck=(x,z,r=R)=>Math.hypot(x-C.x,z-C.z)<r;

 /* --- floor paint, drawn as masks: red = white paint, green = yellow paint, blue = walkway coating, white = trench cover --- */
 const S=small?1024:2048,cv=document.createElement("canvas");cv.width=cv.height=S;const x=cv.getContext("2d");
 const WHITE="#f00",YEL="#0f0",WALK="#00f",GRATE="#fff";
 const k=S/(2*R);
 // trenches (x0,z0,x1,z1,width): the main run behind the units, the entry from the substation side, one branch per unit
 const TZ=-7,EX=-6;
 const trenches=[[-13.2,TZ,6.6,TZ,0.9],[EX,-12.3,EX,TZ,0.9],[-11.9,TZ,-11.9,-1.52,0.5],[-9.3,TZ,-9.3,-3.99,0.5],[-4.9,TZ,-4.9,-2.9,0.5],[-2.3,TZ,-2.3,-3.42,0.5],[0.95,TZ,0.95,0.2,0.5],[5.0,TZ,5.0,-0.98,0.5]];
 const walks=[[-20,3.0,14,4.2],[-20,-5.9,14,-4.95],[-7.35,-4.95,-6.35,3.0],[7.1,-4.95,8.1,3.0]];        // x0,z0,x1,z1
 const stencil=(s,px,pz,h,c=WHITE,align="left")=>{x.save();x.translate(px,pz);x.scale(h/100,h/100);x.fillStyle=c;x.font="700 100px 'JetBrains Mono',ui-monospace,Menlo,monospace";x.textAlign=align;x.textBaseline="middle";x.fillText(s,0,0);x.restore()};
 const arrow=(px,pz,len,rot,c=WHITE)=>{x.save();x.translate(px,pz);x.rotate(rot);x.fillStyle=c;x.beginPath();x.moveTo(0,-0.07);x.lineTo(len-0.28,-0.07);x.lineTo(len-0.28,-0.2);x.lineTo(len,0);x.lineTo(len-0.28,0.2);x.lineTo(len-0.28,0.07);x.lineTo(0,0.07);x.closePath();x.fill();x.restore()};
 function paint(){
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation="source-over";x.fillStyle="#000";x.fillRect(0,0,S,S);
  x.setTransform(k,0,0,k,(R-C.x)*k,(R-C.z)*k);
  const ring=(r,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.setLineDash([]);x.beginPath();x.arc(C.x,C.z,r,0,Math.PI*2);x.stroke()};
  // walkways: perimeter ring and straight runs, coated green with white edge lines
  x.save();x.beginPath();x.arc(C.x,C.z,12.9,0,Math.PI*2);x.clip();
  x.fillStyle=WHITE;for(const [a,b,c,d] of walks)x.fillRect(a-0.055,b-0.055,c-a+0.11,d-b+0.11);x.restore();
  ring(12.875,0.96,WHITE);ring(12.875,0.85,WALK);
  x.save();x.beginPath();x.arc(C.x,C.z,12.9,0,Math.PI*2);x.clip();x.fillStyle=WALK;for(const [a,b,c,d] of walks)x.fillRect(a,b,c-a,d-b);x.restore();
  ring(13.43,0.1,YEL);
  // hazard marking around each plinth
  for(const [key,w,d,cx,cz] of bays){const u=units[key];x.save();x.translate(u.g.position.x,u.g.position.z);x.rotate(-u.g.rotation.y);
   x.strokeStyle=YEL;x.lineWidth=0.06;x.setLineDash([0.3,0.2]);x.strokeRect(cx-w/2-0.36,cz-d/2-0.36,w+0.72,d+0.72);x.restore()}
  x.setLineDash([]);
  // trench covers
  x.fillStyle=GRATE;for(const [a,b,c,d,w] of trenches){const x0=Math.min(a,c),z0=Math.min(b,d);x.fillRect(x0-(a===c?w/2:0),z0-(b===d?w/2:0),Math.abs(c-a)+(a===c?w:0),Math.abs(d-b)+(b===d?w:0))}
  // stencils: what comes in, what goes out
  stencil("POWER + WATER IN",EX+0.75,-10.6,0.34);arrow(EX-0.75,-11.6,1.5,Math.PI/2);
  stencil("PRODUCTS OUT",-12.6,TZ-0.95,0.34);arrow(-10.4,TZ-0.72,1.5,Math.PI);
  stencil("H\u2082",-11.5,-5.35,0.3);stencil("CO\u2082",-4.5,-4.4,0.3);stencil("H\u2082O",5.42,-4.4,0.3);stencil("H\u2082",5.42,-3.2,0.3);
 }
 paint();
 const tex=new THREE.CanvasTexture(cv);tex.flipY=false;tex.colorSpace=THREE.NoColorSpace;tex.anisotropy=8;tex.wrapS=tex.wrapT=THREE.ClampToEdgeWrapping;
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{paint();tex.needsUpdate=true});

 /* --- slab: sealed concrete in 3 m bays with joints, worn paint, steel trench covers --- */
 const slab=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85,metalness:0});
 slab.onBeforeCompile=sh=>{sh.uniforms.paintMap={value:tex};sh.uniforms.dc={value:new THREE.Vector3(C.x,R,C.z)};
  sh.vertexShader="varying vec3 vWp;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;");
  sh.fragmentShader=`varying vec3 vWp;uniform sampler2D paintMap;uniform vec3 dc;float sRough=.85;float sMetal=0.;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
`+sh.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{vec2 p=vWp.xz,q=p-dc.xz;float top=step(-.01,vWp.y);
 float n1=vn(p*.9)*.6+vn(p*2.7)*.4,n2=vn(p*9.),n3=vn(p*47.);
 vec2 g=(p+vec2(.35,.8))/3.;vec2 id=floor(g),f=fract(g);float jd=min(min(f.x,1.-f.x),min(f.y,1.-f.y))*3.;
 float aa=fwidth(jd);float joint=(1.-smoothstep(.007,.007+aa*1.3,jd))*(1.-smoothstep(.012,.06,aa))*top;
 vec3 col=mix(vec3(.015,.020,.027),vec3(.029,.036,.045),h21(id+3.7)*.5+n1*.5);
 col*=(.86+.22*n2)*(.93+.14*n3);
 col=mix(col,vec3(.005,.007,.010),joint*.85);
 vec3 mk=texture2D(paintMap,q/(2.*dc.y)+.5).rgb;vec3 fw=max(fwidth(mk)*.75,vec3(.015));vec3 b=smoothstep(.5-fw,.5+fw,mk)*top;
 float wW=b.r*(1.-b.g)*(1.-b.b),wY=(1.-b.r)*b.g*(1.-b.b),wG=(1.-b.r)*(1.-b.g)*b.b,wS=b.r*b.g*b.b;
 float wear=.68+.32*smoothstep(.3,.62,n2*.55+n3*.45);
 col=mix(col,vec3(.27,.30,.31),wW*wear);
 col=mix(col,vec3(.40,.235,.018),wY*wear);
 col=mix(col,vec3(.009,.043,.036)*(.9+.2*n3),wG*.9);
 float gb=(p.x+p.y)/.07;float bars=.5+.5*sin(gb*6.2832);bars=mix(bars,.5,clamp(fwidth(gb)*2.,0.,1.));
 col=mix(col,mix(vec3(.003,.004,.006),vec3(.045,.055,.065),bars),wS);
 sRough=mix(.88-.2*smoothstep(.55,.9,n1),.6,max(wW,wY)*.6);sRough=mix(sRough,.45,wS);sMetal=wS*.6;
 col=mix(vec3(.03,.036,.044),col,top);
 diffuseColor.rgb=col;}`)
   .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=sRough;")
   .replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\nmetalnessFactor=sMetal;")};
 slab.customProgramCacheKey=()=>"slab1";
 world.deck.material.dispose();world.deck.material=slab;

 /* --- plinths: a raised pad under each unit (part of the unit, so it can be picked) --- */
 const plinthM=new THREE.MeshStandardMaterial({color:0x545d64,roughness:0.82,metalness:0.05});
 for(const [key,w,d,cx,cz] of bays){const u=units[key],h=key==="pem"?0.056:0.05;
  const m=new THREE.Mesh(new RoundedBoxGeometry(w+0.24,h,d+0.24,2,0.018),plinthM);m.position.set(cx,h/2,cz);m.receiveShadow=true;u.g.add(m);
  if(u.bay)u.bay.parent.position.y=h+0.004}

 /* --- fittings: railing round the edge, light masts, risers where the lines enter and leave --- */
 const steel=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,metalness:0.75,roughness:0.42});
 const fit=batch();
 // railing round the edge, open at two stairs: one at the end of the front walkway, one on the substation side
 const NP=64,rr=R-0.3,stairs=[2.959,4.28],gap=0.062,TAU=Math.PI*2;
 const inGap=a=>stairs.some(s=>Math.abs(Math.atan2(Math.sin(a-s),Math.cos(a-s)))<gap);
 const post=a=>fit.add(cylG(0.02,1.06,8),TR(C.x+Math.cos(a)*rr,0.53,C.z+Math.sin(a)*rr),0x5e6972);
 for(let i=0;i<NP;i++){const a=i/NP*TAU;if(!inGap(a))post(a)}
 stairs.forEach((s,i)=>{const e=stairs[(i+1)%stairs.length],a0=s+gap,arc=((e-gap-a0)%TAU+TAU)%TAU;post(a0);post(e-gap);   // rails run from one opening to the next
  for(const [y,tb] of[[1.06,0.026],[0.56,0.016]])fit.add(new THREE.TorusGeometry(rr,tb,6,Math.round(160*arc/TAU),arc),TR(C.x,y,C.z,Math.PI/2,0,a0),0x6a757e)});
 for(const a of stairs){const P=(r,y,z,g,c,rz=0)=>fit.add(g,TR(C.x+Math.cos(a)*r-Math.sin(a)*z,y,C.z+Math.sin(a)*r+Math.cos(a)*z,0,-a,rz),c);   // r outward, z along the edge
  P(R+0.02,-0.012,0,box(0.5,0.03,1.5),0x4f5960);                                                    // top landing plate over the edge
  for(let i=0;i<3;i++)P(R+0.39+i*0.3,-0.15*(i+1)-0.018,0,box(0.3,0.035,1.3),0x6a757e);               // grating treads
  for(const z of[-0.67,0.67]){P(R+0.7,-0.345,z,box(1.2,0.16,0.035),0x4f5960,-0.52);                  // stringers
   P(R+0.24,0.5,z,cylG(0.02,1.0,8),0x5e6972);P(R+1.16,-0.1,z,cylG(0.02,1.0,8),0x5e6972);             // handrail posts and rails
   P(R+0.7,0.7,z,cylG(0.022,1.1,8),0x6a757e,Math.PI/2-0.58);P(R+0.7,0.25,z,cylG(0.014,1.1,8),0x6a757e,Math.PI/2-0.58);
   P(R-0.03,0.53,z,cylG(0.02,1.06,8),0x5e6972)}}
 const glowBars=[];
 const masts=[2.69,3.56,4.57,5.3].map(a=>[C.x+Math.cos(a)*(R-0.85),C.z+Math.sin(a)*(R-0.85),a]);
 for(const [mx,mz,a] of masts){const H=6.2;
  fit.add(box(0.34,0.04,0.34),TR(mx,0.02,mz,0,-a),0x59636b);fit.add(cylG(0.075,H,10,0.045),TR(mx,H/2,mz),0x7f8a93);
  fit.add(box(1.25,0.05,0.14),TR(mx-Math.cos(a)*0.5,H,mz-Math.sin(a)*0.5,0,-a),0x6d7780);
  const bar=new THREE.Mesh(new THREE.PlaneGeometry(0.8,0.09),glowMat(0xfff0d6,0.95,2.6));bar.position.set(mx-Math.cos(a)*0.62,H-0.03,mz-Math.sin(a)*0.62);bar.rotation.set(Math.PI/2,0,a);bar.userData.glow=true;bar.userData.noAO=true;glowBars.push(bar)}
 // riser cabinets at the edge: the lines step down here to the yard
 for(const [px,pz,ry,fc] of[[EX,-12.55,0,FLOW.power],[-13.45,TZ,Math.PI/2,FLOW.product]]){
  const L=(lx,ly,lz)=>[px+lx*Math.cos(ry)+lz*Math.sin(ry),ly,pz-lx*Math.sin(ry)+lz*Math.cos(ry)];   // cabinet coordinates: x along it, -z faces the yard
  fit.add(box(1.5,0.05,0.5),TR(px,0.025,pz,0,ry),0x39434c);fit.add(box(1.46,0.84,0.46),TR(px,0.47,pz,0,ry),0x6f7a82);fit.add(box(1.58,0.05,0.58),TR(px,0.915,pz,0,ry),0x4a545c);
  for(const s of[-0.365,0.365]){fit.add(box(0.69,0.72,0.02),TR(...L(s,0.47,-0.24),0,ry),0x8f9aa1);fit.add(box(0.02,0.12,0.03),TR(...L(s*0.12,0.5,-0.255),0,ry),0x39434c)}
  const led=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.035),glowMat(fc,0.95,2.4));led.position.set(...L(0,0.87,-0.236));led.rotation.y=ry+Math.PI;led.userData.glow=true;led.userData.noAO=true;glowBars.push(led)}
 const fm=fit.build(steel);fm.castShadow=true;fm.receiveShadow=true;scene.add(fm);glowBars.forEach(b=>scene.add(b));

 /* --- flow lines in the trench covers: electricity and water in, hydrogen, CO2 and products between the units and out --- */
 const fl=ribbons(),w=0.05,y=0.012;
 const zE=TZ-0.3,zW=TZ-0.18,zH=TZ-0.06,zC=TZ+0.06,zP=TZ+0.18;
 // electricity: in from the substation, to the microwave generator, the DBD supply and the electrolyzer stack
 fl.add([[EX-0.12,-12.3],[EX-0.12,zE],[4.88,zE],[4.88,-1.0]],FLOW.power,w,y);
 fl.add([[-2.42,zE],[-2.42,-3.44]],FLOW.power,w,y);fl.add([[0.83,zE],[0.83,0.18]],FLOW.power,w,y);
 // water: in from the water intake, to the electrolyzer (feed) and the heat exchanger (cooling)
 fl.add([[EX+0.12,-12.3],[EX+0.12,zW],[5.0,zW],[5.0,-1.0]],FLOW.water,w,y);
 fl.add([[EX+0.12,zW],[-9.36,zW],[-9.36,-4.01]],FLOW.water,w,y);
 // hydrogen: electrolyzer to the storage tank
 fl.add([[5.12,-1.0],[5.12,zH],[-11.9,zH],[-11.9,-1.54]],FLOW.h2,w,y);
 // CO2: capture column to the microwave plasma reactor
 fl.add([[-4.9,-2.92],[-4.9,zC],[-2.18,zC],[-2.18,-3.44]],FLOW.co2,w,y);
 // products: from the plasma reactors and the heat exchanger out to storage
 fl.add([[1.07,0.18],[1.07,zP],[-13.2,zP]],FLOW.product,w,y);
 fl.add([[-2.06,-3.44],[-2.06,zP]],FLOW.product,w,y);fl.add([[-9.24,-4.01],[-9.24,zP]],FLOW.product,w,y);
 const flows=fl.build(T,1.15);scene.add(flows);
 return {flows,inDeck,EX,TZ,C}}

/* ================= the yard around the platform ================= */
// Low buildings only (about 3 m), so the farm and the water plant stay in view behind them.
// Behind the platform as seen from the home view: product storage and loading on the left, substation and water intake on the right.
export const YARD={kiosk:[-16.6,-19.6],sealing:[-24.4,-19.6],diTank:[-12.4,-25.2],nh3:[-35.3,-12.5],focus:[-29.6,-9],label:[-30.5,-9.5]};
export function buildYard({root,wmat,glowMat,lamp,C,R,TT,anims=[],wind=[0,1],EX=-6,TZ=-7}){
 const Y0=-0.6,sh=[Y0,1.6];
 // four groups: product storage (stop 11), substation (picked as stop 10), water intake (picked as stop 08), and the rest of the site
 const groups={fuel:new THREE.Group(),power:new THREE.Group(),water:new THREE.Group(),site:new THREE.Group()},bt={};let cur="site";
 for(const k in groups){groups[k].name="yard-"+k;root.add(groups[k]);bt[k]=[batch(),batch()]}
 const base=batch(),gnd=batch(),mrk=batch();
 const A=(g,x,y,z,c,o={})=>bt[cur][o.gloss?1:0].add(g,TR(x,Y0+y,z,o.rx||0,o.ry||0,o.rz||0),c,o.flat?null:sh);
 const flat=(b,x0,z0,x1,z1,y,c)=>b.add(new THREE.PlaneGeometry(Math.abs(x1-x0),Math.abs(z1-z0)),TR((x0+x1)/2,Y0+y,(z0+z1)/2,-Math.PI/2),c);
 const ringG=(b,r0,r1,y,c,seg=128)=>b.add(new THREE.RingGeometry(r0,r1,seg),TR(C.x,Y0+y,C.z,-Math.PI/2),c);
 const CONC=0x7d858a,ASPH=0x2b3138,GRAV=0x55595a,STEEL=0x5b666f,GALV=0x8f9aa1,DARK=0x2a3138,WHITE=0xe6ebee,LINE=0xaeb6ba;
 const glow=(g,x,y,z,c,k=2.5,o=0.95,ry=0)=>{const m=new THREE.Mesh(g,glowMat(c,o,k));m.position.set(x,Y0+y,z);m.rotation.y=ry;m.userData.glow=true;groups[cur].add(m);return m};
 const ladder=(x,z,y0,y1,along="x")=>{const h=y1-y0;for(const s of[-0.22,0.22])A(box(0.04,h,0.04),x+(along==="x"?s:0),y0+h/2,z+(along==="z"?s:0),STEEL);
  for(let y=y0+0.3;y<y1;y+=0.3)A(box(along==="x"?0.44:0.03,0.03,along==="z"?0.44:0.03),x,y,z,STEEL)};
 const bushing=(x,y,z,h,r=0.07,c=0x7a4a32)=>{A(cylG(r,h,10),x,y+h/2,z,c,{gloss:1,flat:1});for(let i=0;i<5;i++)A(cylG(r*1.9,0.035,12,r*1.5),x,y+h*(0.14+i*0.17),z,c,{gloss:1,flat:1});A(cylG(r*0.6,0.14,8),x,y+h+0.07,z,0xaab4bb,{gloss:1,flat:1})};
 const mast=(x,z,H,ax,az,c=0xffe9c4)=>{A(cylG(0.07,H,8,0.04),x,H/2,z,STEEL);A(box(ax?0.9:0.12,0.05,az?0.9:0.12),x+ax*0.4,H,z+az*0.4,STEEL);lamp(new THREE.Vector3(x+ax*0.6,Y0+H-0.05,z+az*0.6),c,3.2)};

 /* --- ground: gravel strip, ring road with markings, pads, trench covers --- */
 flat(base,-37.2,-28.8,-9.8,5.2,0.015,0x3f4547);                   // sealed gravel under the whole yard behind the platform
 ringG(gnd,R+0.2,16.8,0.02,GRAV);ringG(gnd,16.8,20.8,0.03,ASPH);
 ringG(mrk,16.98,17.08,0.045,LINE);ringG(mrk,20.52,20.62,0.045,LINE);
 for(let i=0;i<54;i++){const a=i/54*Math.PI*2;mrk.add(new THREE.PlaneGeometry(1.15,0.11),TR(C.x+Math.cos(a)*18.8,Y0+0.045,C.z+Math.sin(a)*18.8,-Math.PI/2,-a+Math.PI/2),LINE)}
 flat(gnd,-35.8,-14.6,-27,-3.4,0.03,0x5a6166);                // product pad
 flat(gnd,-27,-14.6,-23.3,3.6,0.03,ASPH);flat(gnd,-27,-1.6,-21.4,3.6,0.03,ASPH);   // loading lane and its link to the ring road
 flat(mrk,-26.85,-14.4,-26.75,3.4,0.045,LINE);flat(mrk,-23.55,-14.4,-23.45,-1.7,0.045,LINE);
 for(let z=-13;z<-5;z+=1.6)flat(mrk,-26.7,z,-23.5,z+0.12,0.045,0xd9a520);    // loading bay hatching
 flat(gnd,-26.1,-27.6,-10.2,-17.5,0.03,0x62655f);             // substation and water intake pad (gravel)
 flat(mrk,-25.0,-21.4,-15.8,-17.9,0.04,0x6f777c);flat(mrk,-14.8,-26.9,-10.6,-20.4,0.04,0x6f777c);   // concrete under the transformers and the water skid
 const cover=0x20262b;
 flat(mrk,-16.2,-19.95,EX+0.45,-19.05,0.05,cover);flat(mrk,EX-0.45,-19.95,EX+0.45,-12.55,0.05,cover);   // power and water corridor
 flat(mrk,-28.2,TZ-0.45,-14.1,TZ+0.45,0.05,cover);                                                  // product corridor
 // ring road lights and a few masts
 for(const a of[0.35,1.05,1.75,2.45,3.02,5.3,5.95]){const x=C.x+Math.cos(a)*21.5,z=C.z+Math.sin(a)*21.5;mast(x,z,6.4,-Math.cos(a),-Math.sin(a))}
 for(let i=0;i<60;i++){const a=i/60*Math.PI*2;if(i%2)lamp(new THREE.Vector3(C.x+Math.cos(a)*20.75,Y0+0.12,C.z+Math.sin(a)*20.75),0x9fe8ff,0.9)}

 /* --- substation: cable sealing ends, busbars, two transformers, switchgear house, feeder kiosk --- */
 cur="power";
 {const z0=-19.6,bz=[-0.45,0,0.45],by=3.25;
  for(const dz of bz){A(cylG(0.035,7.6,8),-20.6,by,z0+dz,0xb9c2c9,{rz:Math.PI/2,gloss:1,flat:1});bushing(-24.4,1.9,z0+dz,1.3,0.06);A(cylG(0.09,1.9,8),-24.4,0.95,z0+dz,DARK)}
  A(box(0.5,0.12,1.5),-24.4,1.9,z0,GALV);for(const s of[-0.6,0.6])A(box(0.1,1.9,0.1),-24.4,0.95,z0+s,GALV);
  for(const px of[-23.4,-17.2]){for(const s of[-0.85,0.85])A(box(0.12,2.85,0.12),px,1.425,z0+s,GALV);A(box(0.14,0.14,1.9),px,2.85,z0,GALV);for(const dz of bz)bushing(px,2.92,z0+dz,0.24,0.04,0x8a8f93)}
  for(const tx of[-22.0,-18.7]){
   A(box(2.9,0.25,2.3),tx,0.125,z0,CONC);A(box(2.0,1.7,1.25),tx,1.1,z0,0xaab4b8,{gloss:1});A(box(2.12,0.08,1.37),tx,1.99,z0,0x7d888e);
   for(const s of[-1,1]){for(let i=0;i<7;i++)A(box(1.5,1.2,0.03),tx,1.0,z0+s*(0.76+i*0.075),0xb4bec3,{gloss:1});A(cylG(0.05,0.62,8),tx,1.68,z0+s*0.95,0x9aa5ab,{rx:Math.PI/2});A(cylG(0.05,0.62,8),tx,0.42,z0+s*0.95,0x9aa5ab,{rx:Math.PI/2})}
   A(cylG(0.24,1.25,14),tx+0.78,2.62,z0,0xaab4b8,{rx:Math.PI/2,gloss:1});for(const s of[-0.4,0.4])A(box(0.06,0.42,0.06),tx+0.78,2.2,z0+s,STEEL);
   bz.forEach((dz,i)=>{const bx=tx-0.55+i*0.3;bushing(bx,2.03,z0+dz,0.95);A(cylG(0.016,by-3.1,6),bx,(by+3.1)/2,z0+dz,0xb9c2c9,{flat:1})});
   A(box(0.5,0.7,0.16),tx-0.4,1.0,z0+0.72,0x39434c);glow(new THREE.PlaneGeometry(0.12,0.05),tx-0.4,1.2,z0+0.805,0x48ff9a,4)}
  // switchgear house on a steel frame, behind the transformers
  const hx=-20.0,hz=-24.5;A(box(7.0,2.5,2.4),hx,0.4+1.25,hz,0xd4dadf,{gloss:1});A(box(7.2,0.1,2.6),hx,2.95,hz,0x48535b);
  for(const sx of[-3.2,-1.1,1.1,3.2])for(const sz of[-1,1])A(box(0.14,0.4,0.14),hx+sx,0.2,hz+sz,STEEL);
  A(box(0.95,1.9,0.05),hx-2.2,1.5,hz+1.22,0x39434c);A(box(1.3,0.7,0.5),hx+2.6,2.2,hz+1.45,0x9aa3a9);A(box(1.2,0.06,0.9),hx-2.2,0.4,hz+1.6,STEEL);
  glow(new THREE.PlaneGeometry(2.6,0.09),hx+0.4,2.55,hz+1.215,FLOW.power,2.2);
  for(const tx of[-22.0,-18.7])A(box(0.32,0.08,3.4),tx,0.5,-22.6,0x8f9aa1);    // cable trays from the transformers to the switchgear
  // feeder kiosk: here the power line to the platform starts
  A(box(1.3,1.6,0.9),YARD.kiosk[0],0.8,YARD.kiosk[1],0x39434c,{gloss:1});A(box(1.4,0.06,1.0),YARD.kiosk[0],1.63,YARD.kiosk[1],0x59636b);glow(new THREE.PlaneGeometry(0.9,0.07),YARD.kiosk[0],1.25,YARD.kiosk[1]+0.455,FLOW.power,2.6);
  // fence and lightning masts
  const fx0=-25.8,fx1=-15.6,fz0=-26.3,fz1=-18.0,post=(x,z)=>A(box(0.06,1.9,0.06),x,0.95,z,0x4a545c);
  for(let x=fx0;x<=fx1+0.01;x+=(fx1-fx0)/4){post(x,fz0);if(x<fx0+0.1||x>-19)post(x,fz1)}for(let z=fz0;z<=fz1+0.01;z+=(fz1-fz0)/4){post(fx0,z);post(fx1,z)}
  for(const y of[0.5,1.15,1.8]){A(box(fx1-fx0,0.025,0.025),(fx0+fx1)/2,y,fz0,0x4a545c,{flat:1});for(const x of[fx0,fx1])A(box(0.025,0.025,fz1-fz0),x,y,(fz0+fz1)/2,0x4a545c,{flat:1})}
  for(const [x,z] of[[fx0+0.4,fz0+0.4],[fx1-0.4,fz0+0.4]]){A(cylG(0.06,9,8,0.02),x,4.5,z,0x8f9aa1);lamp(new THREE.Vector3(x,Y0+9.1,z),0xff2a1a,3.5,0.5,0.3)}}

 /* --- water intake: clean-water tank, filters, pump skid --- */
 cur="water";
 {const [tx,tz]=YARD.diTank,Rw=1.25,Hw=2.5;
  A(cylG(Rw,Hw,28),tx,Hw/2,tz,WHITE,{gloss:1});A(new THREE.CylinderGeometry(Rw+0.015,Rw+0.015,0.34,28,1,true),tx,Hw*0.68,tz,0x2f7fd8,{flat:1});A(new THREE.ConeGeometry(Rw+0.04,0.32,28),tx,Hw+0.16,tz,0x9aa5ad);
  ladder(tx+Rw+0.06,tz,0.2,Hw+0.2,"z");
  for(const fx of[-13.7,-12.8]){A(cylG(0.34,1.45,16),fx,1.1,-22.6,0x4e7fa8,{gloss:1});A(new THREE.SphereGeometry(0.34,16,8),fx,1.82,-22.6,0x4e7fa8,{gloss:1,flat:1});for(let i=0;i<3;i++){const a=i*2.094;A(box(0.05,0.4,0.05),fx+Math.cos(a)*0.28,0.2,-22.6+Math.sin(a)*0.28,STEEL)}}
  A(box(2.6,0.12,1.1),-12.3,0.06,-21.2,0x39434c);
  for(const px of[-13.0,-11.7]){A(cylG(0.2,0.62,14),px,0.42,-21.2,0x2f6fa8,{rz:Math.PI/2,gloss:1});A(cylG(0.25,0.2,14),px+0.45,0.42,-21.2,0x7b8790,{rz:Math.PI/2,gloss:1});A(cylG(0.065,0.6,8),px+0.45,0.75,-21.2,0x7b8790)}
  A(cylG(0.085,2.4,10),-12.2,1.05,-21.2,0x4e7fa8,{rz:Math.PI/2,gloss:1});A(cylG(0.085,1.5,10),-11.0,1.05,-20.45,0x4e7fa8,{rx:Math.PI/2,gloss:1});
  A(cylG(0.075,1.7,10),tx,0.5,tz+Rw+0.85,0x4e7fa8,{rx:Math.PI/2,gloss:1});A(cylG(0.075,1.2,10),-13.25,0.5,-23.2,0x4e7fa8,{rx:Math.PI/2,gloss:1})}

 /* --- product storage: three bullet tanks in a bund, manifold, loading island with a tanker --- */
 cur="fuel";
 {const cx=-32.0,ya=1.65,Rb=1.0,Lb=5.2,zs=[[-12.5,0x2fae5a],[-10.1,0xe09a2a],[-7.7,0xe09a2a]];
  for(const [bx0,bz0,bx1,bz1] of[[-35.5,-13.95,-28.5,-13.77],[-35.5,-6.43,-28.5,-6.25],[-35.5,-13.95,-35.32,-6.25],[-28.68,-13.95,-28.5,-6.25]])A(box(bx1-bx0,0.5,bz1-bz0),(bx0+bx1)/2,0.25,(bz0+bz1)/2,CONC);
  flat(mrk,-35.32,-13.77,-28.68,-6.43,0.04,0x4a5156);
  for(const [z,band] of zs){
   A(cylG(Rb,Lb,28),cx,ya,z,WHITE,{rz:Math.PI/2,gloss:1,flat:1});
   for(const s of[-1,1]){const h=new THREE.SphereGeometry(Rb,28,12);h.scale(0.5,1,1);A(h,cx+s*Lb/2,ya,z,WHITE,{gloss:1,flat:1});A(box(0.3,ya-Rb*0.55,1.65),cx+s*1.6,(ya-Rb*0.55)/2,z,CONC)}
   A(new THREE.CylinderGeometry(Rb+0.012,Rb+0.012,0.5,28,1,true),cx+1.2,ya,z,band,{rz:Math.PI/2,flat:1});
   A(cylG(0.3,0.26,14),cx-1.2,ya+Rb+0.1,z,0x9aa5ad,{gloss:1});A(cylG(0.05,0.45,8),cx+0.4,ya+Rb+0.2,z,0xc7402f);
   A(cylG(0.07,1.35,10),-28.75,0.55,z,0x8f9aa1,{rz:Math.PI/2,gloss:1});A(box(0.16,0.22,0.16),-28.9,0.55,z,0xc7402f)}
  A(cylG(0.09,6.2,10),-28.1,0.55,-10.1,0x8f9aa1,{rx:Math.PI/2,gloss:1});
  // walkway over the tanks with handrails and a ladder
  const wy=ya+Rb+0.32;A(box(1.0,0.05,6.6),cx,wy,-10.1,0x48535b);ladder(cx,-6.75,0,wy,"x");
  for(const s of[-0.5,0.5]){for(let z=-13.4;z<=-6.8;z+=1.1)A(box(0.035,1.0,0.035),cx+s,wy+0.5,z,0x8f9aa1,{flat:1});for(const y of[0.5,1.0])A(box(0.03,0.03,6.6),cx+s,wy+y,-10.1,0x8f9aa1,{flat:1})}
  // pump skid
  A(box(2.2,0.12,1.0),-30.2,0.06,-5.0,0x39434c);for(const px of[-30.8,-29.7]){A(cylG(0.19,0.6,14),px,0.4,-5.0,0xe09a2a,{rz:Math.PI/2,gloss:1});A(cylG(0.24,0.18,14),px+0.42,0.4,-5.0,0x7b8790,{rz:Math.PI/2,gloss:1})}
  // loading island: arm, meter cabinet, bollards
  A(box(0.9,0.16,4.6),-27.5,0.08,-10.0,CONC);A(cylG(0.09,2.9,10),-27.5,1.45,-10.0,0x8f9aa1,{gloss:1});A(cylG(0.07,2.1,10),-26.5,2.9,-10.0,0x8f9aa1,{rz:Math.PI/2,gloss:1});A(cylG(0.045,0.5,8),-25.5,2.66,-10.0,DARK);
  A(box(0.5,1.3,0.7),-27.5,0.8,-8.5,0x39434c,{gloss:1});glow(new THREE.PlaneGeometry(0.4,0.06),-27.24,1.2,-8.5,FLOW.product,2.6,0.95,Math.PI/2);
  for(const z of[-12.1,-7.9])A(cylG(0.08,0.9,8),-27.2,0.45,z,0xe0b020);
  mast(-27.6,-4.3,6.2,1,0);mast(-35.2,-14.2,6.2,1,0);
  // wind sock by the loading bay: it swings about the wind direction
  {const px=-27.7,pz=-15.4,H=6.4;A(cylG(0.055,H,8,0.035),px,H/2,pz,0x9aa5ad);A(box(0.3,0.03,0.3),px,0.015,pz,CONC);
   const g=new THREE.CylinderGeometry(0.085,0.21,1.35,14,5,true);g.rotateZ(Math.PI/2);g.translate(0.72,0,0);   // wide mouth at the pole, tail along +x
   const pa=g.attributes.position,col=new Float32Array(pa.count*3),o=new THREE.Color(0xff6a1f),w=new THREE.Color(0xf2f4f5);
   for(let i=0;i<pa.count;i++){const c=Math.floor((pa.getX(i)-0.045)/0.27+0.001)%2?w:o;col.set([c.r,c.g,c.b],i*3)}
   g.setAttribute("color",new THREE.BufferAttribute(col,3));
   const sm=wmat(0xffffff,{vc:true});sm.side=THREE.DoubleSide;const sock=new THREE.Mesh(g,sm);sock.position.set(px,Y0+H-0.25,pz);groups.fuel.add(sock);
   const ring=new THREE.Mesh(new THREE.TorusGeometry(0.21,0.012,6,18),wmat(0x9aa5ad));ring.rotation.y=Math.PI/2;ring.position.x=0.05;sock.add(ring);
   const a0=Math.atan2(-wind[1],wind[0]);   // rotation about y that turns +x into the wind direction
   anims.push(tt=>{sock.rotation.set(0,a0+0.22*Math.sin(tt*0.7)+0.08*Math.sin(tt*1.9+1),-0.16+0.05*Math.sin(tt*2.3))})}
  // tanker truck in the loading bay (cab toward the ring road)
  const tk=-25.1,T0=(g,x,y,z,c,o)=>A(g,tk+x,y,z,c,o);
  T0(box(0.95,0.3,9.0),0,0.78,-9.3,DARK);
  T0(new RoundedBoxGeometry(2.3,2.0,1.9,3,0.14),0,1.95,-5.55,0x1f8f8a,{gloss:1,flat:1});T0(box(2.1,0.85,0.04),0,2.3,-4.585,0x0c1217,{gloss:1,flat:1});T0(box(2.32,0.3,2.0),0,0.85,-5.5,0x2a3138);
  for(const hy of[1.79,2.31])T0(cylG(0.2,1.75,12),0,hy,-6.78,WHITE,{rz:Math.PI/2,gloss:1,flat:1});   // hydrogen cylinders behind the cab
  T0(new THREE.CylinderGeometry(0.205,0.205,0.25,12,1,true),0,2.29,-6.78,FLOW.water,{rz:Math.PI/2,flat:1});
  T0(cylG(1.0,5.9,26),0,2.05,-10.6,WHITE,{rx:Math.PI/2,gloss:1,flat:1});for(const s of[-1,1]){const h=new THREE.SphereGeometry(1.0,26,12);h.scale(1,1,0.42);T0(h,0,2.05,-10.6+s*2.95,WHITE,{gloss:1,flat:1})}
  T0(new THREE.CylinderGeometry(1.012,1.012,0.55,26,1,true),0,2.05,-9.2,0xe09a2a,{rx:Math.PI/2,flat:1});T0(box(0.5,0.05,5.4),0,3.08,-10.6,0x48535b);T0(cylG(0.24,0.18,12),0,3.12,-10.0,0x9aa5ad);
  for(const z of[-5.5,-7.75,-12.1,-13.25])for(const s of[-1,1])T0(cylG(0.5,0.34,18),s*0.98,0.5,z,0x101316,{rz:Math.PI/2,flat:1});
  T0(box(2.3,0.14,0.12),0,0.62,-13.92,0x2a3138);
  for(const s of[-0.8,0.8]){glow(new THREE.SphereGeometry(0.09,8,6),tk+s,1.15,-4.58,0xfff1cc,4);lamp(new THREE.Vector3(tk+s,Y0+1.15,-4.5),0xfff1cc,2.2)}}

 /* --- ground meshes and structures --- */
 root.add(base.build(wmat(0xffffff,{vc:true,defs:{PAVE:1},po:-1})),gnd.build(wmat(0xffffff,{vc:true,defs:{PAVE:1},po:-2})),mrk.build(wmat(0xffffff,{vc:true,po:-4})));
 const matte=wmat(0xffffff,{vc:true,spec:0.06}),shiny=wmat(0xffffff,{vc:true,spec:0.5});
 for(const k in groups){const a=bt[k][0].build(matte),b=bt[k][1].build(shiny);a&&groups[k].add(a);b&&groups[k].add(b)}

 /* --- flow lines in the yard: power and water to the platform, products from it --- */
 const fl=ribbons(),y=Y0+0.09,w=0.07;
 fl.add([[YARD.kiosk[0]+0.6,-19.62],[EX-0.12,-19.62],[EX-0.12,-12.72]],FLOW.power,w,y);
 fl.add([[-11.0,-19.75],[-11.0,-19.38],[EX+0.12,-19.38],[EX+0.12,-12.72]],FLOW.water,w,y);
 fl.add([[-14.2,TZ+0.18],[-28.1,TZ+0.18]],FLOW.product,w,y);
 root.add(fl.build(TT,1.1));
 return {groups}}
