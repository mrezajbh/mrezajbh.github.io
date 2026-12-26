// The ammonia reactor, lying and cut open: three beds of grains, coolers between them, a thermometer at each entrance, and at the end a cold glass in which the ammonia drips.
// The lengths of the beds are those of the reactor in the paper (7.5, 22.1 and 46.4 litres). The light of the grains shows their temperature, it is not what one would see.
import {at,curve} from "./rig.js";
import {bench,fresh,lying,bolts,seeds,clamp} from "./parts.js";
const PI=Math.PI,Z=1.08,Y=.12,RI=.50,RO=.60,X0=-2.06,COOL=.27,LEN=1.86,V=[.0075,.0221,.0464],SUM=.076;
// where the beds begin and end
const BED=(()=>{let x=X0+.10+COOL;return V.map(v=>{const a=x,b=x+LEN*v/SUM;x=b+COOL;return[a,b]})})(),X1=BED[2][1]+.16;
export const cam={x:.0,y:0,z:1.17,half:1.48,wide:2.4,d:10.5,az:-13,el:10},box={x:0,y:0,r:2.75,h:2.8};
export function make(k){
  bench(k);
  for(const x of[X0+.35,X1-.35]){k.use("green",0).on(at(x,Y,0),()=>k.box(.24,.96,.10,.012));k.on(at(x,Y+.05,.08),()=>k.box(.14,.80,Z-RO-.02,.012))}
  // the thick wall: far half of steel, cut faces red
  k.use("grey");lying(k,X0,X1,Y,Z,[[RI,0],[RO,0],[RO,X1-X0],[RI,X1-X0],[RI,0]],52,1);k.use("steel");lying(k,X0,X1,Y,Z,[[RI-.003,0],[RI-.003,X1-X0]],52,1);k.use("red");for(const s of[-1,1])k.bar([X0,Y-.004,Z+s*(RI+RO)/2],[X1,Y-.004,Z+s*(RI+RO)/2],.012,RO-RI,.001);
  for(const[x,d]of[[X0-.12,-1],[X1,1]]){k.use("grey");lying(k,x,x+.12,Y,Z,[[0,0],[.68,0],[.70,.02],[.70,.10],[.68,.12],[0,.12]],52);k.use("steel");bolts(k,d<0?x:x+.12,Y,Z,.64,16,.036,d)}
  // grates and grains
  const g=.041,Q=seeds(900,3);let n=0;BED.forEach(([a,b],i)=>{k.use(["glow","glow2","glow3"][i]).on(at((a+b)/2,Y+.10,Z-RI+.015),()=>k.box(b-a,.01,2*RI-.03,0));k.use("steel");for(const x of[a,b])lying(k,x-.010,x+.010,Y,Z,[[RI-.06,0],[RI-.004,0],[RI-.004,.02],[RI-.06,.02],[RI-.06,0]],40,1);k.use("iron");for(const x of[a,b])for(let j=-5;j<6;j++)k.on(at(x,Y+.03,Z+j*.085),()=>k.box(.014,.10,.012,0));
    k.use("iron");const m=Math.max(2,Math.round((b-a-.02)/(2*g*.90)));for(let r=0;;r++){const z=Z-RI+.045+r*g*1.70;if(z>Z+RI-.05)break;for(let j=0;j<m;j++){const q=Q[n++%900],x=a+.012+(b-a-.024)*(j+.5+(r%2?.25:-.25))/m,h=Math.abs(z-Z);if(h>RI-.05)continue;k.on(at(x+(q[0]-.5)*.012,Y+.02+q[1]*.035,z+(q[2]-.5)*.012),()=>k.ball(g*(.88+.22*q[2]),8))}}});
  // coolers: a coil of copper before each bed, its two ends come out above
  [X0+.10,BED[0][1],BED[1][1]].forEach((x,i)=>{const P=[];for(let t=0;t<=66;t++){const a=t/66*2*PI*4.5;P.push([x+.045+(COOL-.09)*t/66,Y+.10+.17*Math.cos(a),Z+(RI-.10)*Math.sin(a)])}k.use("copper").pipe([[x+.045,Y+.27,Z+RO+.22],[x+.045,Y+.27,Z+.1],...P,[x+COOL-.045,Y+.27,Z+.1],[x+COOL-.045,Y+.27,Z+RO+.22]],.017,8)});
  // the way in, the way out, the cold glass
  k.use("steel").pipe(curve([[X0-.55,Y,Z],[X0-.30,Y,Z],[X0-.10,Y,Z]],6),.065,16);k.pipe(curve([[X1+.10,Y,Z],[X1+.26,Y,Z],[X1+.33,Y-.05,Z-.06],[X1+.34,Y-.14,Z-.22]],8),.045,14);
  const G=X1+.34,H=Y-.14;k.use("glass").on(at(G,H,.05),()=>k.lathe([[0,.02],[.20,0],[.24,.04],[.24,.42],[.20,.52],[.08,.60],[.08,.78]],30));k.use("brass").on(at(G,H,.80),()=>k.ring(.04,.10,.05,{n:24}));k.use("dark").on(at(G,H,0),()=>k.cyl(.27,.05,{n:30}));
  // three thermometers
  THERM.forEach(x=>{k.use("oak").on(at(x,Y-.02,Z+RO+.0),()=>k.box(.10,.025,.86,.006));k.use("glass").rod([x,Y-.05,Z+RO+.06],[x,Y-.05,Z+RO+.82],.017);k.use("white").on(at(x,Y-.036,Z+RO+.05),()=>k.box(.050,.004,.77,0));k.use("black");for(let i=0;i<9;i++)k.on(at(x+.020,Y-.039,Z+RO+.10+i*.085),()=>k.box(i%2?.012:.02,.002,.005,0));k.use("red").on(at(x,Y-.05,Z+RO+.045),()=>k.ball(.030,12))});
}
const THERM=BED.map(b=>b[0]-.02),S0=seeds(90);
export const state=()=>({t:0,drops:[],lev:0});
// colour of the light of a temperature in °C
const hot=T=>{const x=clamp((T-330)/200,0,1.15);return[1,.02+.11*x*x,.003+.012*x*x*x,.05+1.35*x**1.7]};
export function run(rig,M,S,dt){
  const L=fresh(rig.live),D=[];M.t+=dt;rig.t=M.t;const T=S.R,O=S.o.lines;
  O.forEach((l,i)=>{const a=l[0][0]-273.15,b=l[40][0]-273.15,h=hot((a+2*b)/3);rig.glow(1+i,h[0],h[1],h[2],h[3]*(.96+.04*Math.sin(M.t*3+i)));
    // within a bed it becomes hotter along the way
    const[x0,x1]=BED[i],n=Math.max(3,Math.round((x1-x0)*13));for(let j=0;j<n;j++)for(const v of[-.30,0,.30]){const u=(j+.5)/n,t=l[Math.round(u*40)][0]-273.15,c=hot(t);D.push({x:x0+(x1-x0)*u,y:Y-.02,z:Z+v,s:.21,a:.30*c[3],b:clamp((t-400)/160,0,1),c:0,k:3})}});
  // thermometers
  L.use("red",0);THERM.forEach((x,i)=>L.rod([x,Y-.05,Z+RO+.05],[x,Y-.05,Z+RO+.07+.72*clamp((T[i]-300)/250,0,1)],.010));
  // the gas on its way, faster where it is free
  for(let i=0;i<46;i++){const q=S0[i],u=(q[0]+M.t*.16)%1,x=X0-.2+(X1-X0+.3)*u,r=RI*.8*Math.sqrt(q[1]),b=6.283*q[2];D.push({x,y:Y-.06,z:Z+r*Math.sin(b)*Math.min(1,(u*8)),s:.030,a:.30,b:1,k:0})}
  // ammonia drips into the cold glass; the more there is in the gas, the faster
  const G=X1+.34,H=Y-.14,y=S.ok===false?0:S.o.y,rate=26*Math.max(0,y-.04);M.lev=(M.lev+dt*rate*.0045)%1;const lv=.06+.36*M.lev;L.use("water").on(at(G,H,.07),()=>L.cyl(.225,lv,{n:26,b:.01}));
  if(Math.random()<rate*dt*3)M.drops.push({x:G+(Math.random()-.5)*.03,y:H,z:.78,v:0});for(const d of M.drops){d.v-=9.8*dt*.5;d.z+=d.v*dt}M.drops=M.drops.filter(d=>d.z>.08+lv);for(const d of M.drops)D.push({x:d.x,y:d.y,z:d.z,s:.017,a:.9,k:1});
  rig.dots=D;
}
