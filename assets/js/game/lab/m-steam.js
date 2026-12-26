// The steam engine: a boiler with its fire, a cylinder that is cut open, piston, crosshead, crank and flywheel, a governor, and Watt's condenser, which slides in when it is wanted.
// The piston follows from the crank and the rod; the steam in the cylinder is as dense as the pressure of the moment (bench.js, physics.js).
import {at,rx,ry,rz,size,chain,curve,link} from "./rig.js";
import {bench,fresh,lying,dial,hand,bolts,seeds,clamp} from "./parts.js";
import {pushing} from "./physics.js";
const PI=Math.PI,Z=1.02,X0=-1.16,X1=-.16,RI=.265,RO=.315,ARM=.4,ROD=.84,XC=1.12,GAP=.99,HIDE=size(0),YW=.42;       // cylinder from X0 to X1; crank at XC; GAP = piston to crosshead
export const cam={x:-.02,y:0,z:1.22,half:1.52,wide:2.75,d:10.5,az:-15,el:10},box={x:0,y:0,r:2.75,h:3};
const S0=seeds(64);
export function make(k){
  bench(k);
  // the bed of the engine
  k.use("stone",0).on(at(.05,.1,0),()=>k.box(2.9,1.05,.16,.02));k.use("green");k.on(at(.02,0,.16),()=>k.box(2.72,.34,.10,.02));for(const x of[-.98,-.34])k.on(at(x,0,.26),()=>k.box(.16,.30,Z-RO-.24,.02));
  // boiler: brick below, a riveted shell above, the fire behind its door
  const B=-1.93,Y=.12;k.use("brick").on(at(B,Y,0),()=>k.box(.98,.98,.62,.015));k.use("iron").on(at(B,Y,.62),()=>k.cyl(.47,.05,{n:40}));k.use("green").on(at(B,Y,.66),()=>k.lathe([[.41,0],[.41,.92],[.395,1.0],[.34,1.10],[.24,1.17],[.10,1.20],[0,1.205]],44));
  k.use("brass");for(const z of[.70,1.12,1.55])k.on(at(B,Y,z),()=>k.ring(.405,.424,.035,{n:44}));k.use("iron");for(const z of[.80,1.02,1.24,1.46])for(let i=0;i<22;i++){const a=PI+PI*(i+.5)/22;k.on(at(B+.412*Math.cos(a),Y+.412*Math.sin(a),z),()=>k.ball(.012,6))}
  k.on(at(B,Y-.49,.10),()=>{k.box(.46,.05,.42,.01)});k.use("glow").on(at(B,Y-.518,.16),()=>k.box(.32,.006,.28,0));k.use("iron");for(let i=0;i<5;i++)k.on(at(B-.13+i*.065,Y-.53,.15),()=>k.box(.018,.014,.30,.003));k.use("brass").rod([B+.19,Y-.53,.31],[B+.19,Y-.56,.31],.018);
  k.use("iron").pipe(curve([[B-.12,Y+.30,1.2],[B-.12,Y+.46,1.4],[B-.12,Y+.46,3.3]],8),.095,16);k.use("brass").on(at(B+.14,Y-.12,1.80),()=>k.lathe([[.05,0],[.05,.05],[.025,.07],[.025,.14],[.045,.16],[.0,.2]],16));dial(k,B-.02,Y-.44,1.36,.135,9);
  // water glass at the boiler
  k.use("brass");for(const z of[.86,1.16])k.rod([B+.27,Y-.30,z],[B+.27,Y-.40,z],.016);k.use("glass").rod([B+.27,Y-.40,.86],[B+.27,Y-.40,1.17],.022);k.use("water").rod([B+.27,Y-.40,.87],[B+.27,Y-.40,1.04],.015);
  // steam pipe to the chest with the valve
  k.use("copper").pipe(curve([[B,Y,1.86],[B,Y,2.04],[B+.16,Y,2.14],[-.86,.14,2.14],[-.68,.14,2.05],[-.66,.12,1.62]],8),.05,14);k.use("brass");for(const x of[-1.5,-1.05])k.on(chain(at(x,Y+.01,2.14),ry(PI/2)),()=>k.ring(.045,.075,.03,{n:20}));
  k.use("green").on(at(-.66,.12,1.34),()=>k.box(.66,.30,.28,.025));k.use("brass").on(at(-.66,.12,1.61),()=>k.cyl(.09,.03,{n:20}));k.use("steel").rod([-.33,.05,1.47],[-.12,.05,1.47],.014);
  // the cylinder: its far half stands, the near half is glass; the faces of the cut are red
  k.use("green");lying(k,X0,X1,0,Z,[[RI,0],[RO,0],[RO,X1-X0],[RI,X1-X0],[RI,0]],44,1);k.use("steel");lying(k,X0,X1,0,Z,[[RI-.002,.0],[RI-.002,X1-X0]],44,1);k.use("glass");lying(k,X0+.02,X1-.02,0,Z,[[RI+.02,0],[RI+.02,X1-X0-.04]],30,-1);k.use("red");for(const s of[-1,1])k.bar([X0,-.004,Z+s*(RI+RO)/2],[X1,-.004,Z+s*(RI+RO)/2],.010,RO-RI,.001);
  for(const[x,d]of[[X0-.05,-1],[X1,1]]){k.use("green");lying(k,x,x+.05,0,Z,[[0,0],[.37,0],[.38,.01],[.38,.04],[.37,.05],[0,.05]],44);k.use("steel");bolts(k,d<0?x:x+.05,0,Z,.345,14,.022,d)}k.use("brass");lying(k,X1+.05,X1+.13,0,Z,[[.05,0],[.085,0],[.085,.05],[.055,.08],[.03,.08]],24);
  // the bars that guide the crosshead
  k.use("steel");for(const s of[-1,1])k.bar([X1+.06,0,Z+s*.115],[.80,0,Z+s*.115],.07,.028,.004);k.use("green").on(at(.80,0,.26),()=>k.box(.07,.2,Z-.05,.012));
  // bearings of the crank
  for(const y of[.17,.70]){k.use("green").on(at(XC,y,.16),()=>k.box(.40,.13,.10,.012));k.bar([XC-.13,y,.24],[XC-.05,y,Z-.05],.09,.10,.01);k.bar([XC+.13,y,.24],[XC+.05,y,Z-.05],.09,.10,.01);k.use("brass").on(chain(at(XC,y+.055,Z),rx(PI/2)),()=>k.ring(.045,.095,.11,{n:24}))}
  // governor on its post
  k.use("iron").on(at(.33,.50,.16),()=>k.lathe([[.10,0],[.10,.04],[.045,.09],[.035,1.10],[.05,1.13],[0,1.13]],20));
  // node 1: piston, rod, crosshead (moved along x)
  k.use("steel",1);lying(k,-.06,.06,0,0,[[0,0],[RI-.012,0],[RI-.006,.006],[RI-.006,.114],[RI-.012,.12],[0,.12]],40);k.use("brass");for(const x of[-.03,.03])lying(k,x-.008,x+.008,0,0,[[RI-.02,0],[RI-.002,0],[RI-.002,.016],[RI-.02,.016]],40);k.use("steel").rod([.05,0,0],[GAP,0,0],.026);k.use("brass").on(at(GAP,0,-.095),()=>k.box(.15,.09,.19,.012));k.use("steel").rod([GAP,-.10,0],[GAP,.07,0],.032);
  // node 2: connecting rod, from the crosshead to the pin
  k.use("steel",2).on(chain(at(0,-.055,0),rx(PI/2)),()=>k.plate(link(ROD,.055,.075,9),.035,.005));k.use("brass");for(const[x,r]of[[0,.045],[ROD,.06]])k.on(chain(at(x,-.05,0),rx(PI/2)),()=>k.ring(r*.5,r,.05,{n:20}));
  // node 3: crank, axle, flywheel
  k.use("steel",3).rod([0,.06,0],[0,.86,0],.042);k.use("red").on(chain(at(0,.075,0),rx(PI/2)),()=>k.plate([...link(ARM,.10,.075,9)],.06,.008));k.use("steel").rod([ARM,-.10,0],[ARM,.04,0],.034);
  k.use("red").on(chain(at(0,YW,0),rx(PI/2)),()=>k.wheel(.74,{w:.13,t:.10,spokes:6,hub:.12,sw:.045,hw:.18,n:72}));k.use("steel").on(chain(at(0,YW+.066,0),rx(PI/2)),()=>k.ring(.736,.746,.132,{n:72,b:.002}));
  // node 4: the condenser in its tub of cold water
  k.use("oak",4);for(let i=0;i<20;i++){const a=2*PI*i/20;k.on(chain(at(-.66+.42*Math.cos(a),-.70+.24*Math.sin(a),0),rz(Math.atan2(.42*Math.sin(a),.24*Math.cos(a)))),()=>k.box(.03,.125,.42,.006))}k.use("iron");for(const z of[.07,.33]){const P=Array.from({length:41},(_,i)=>[-.66+.44*Math.cos(2*PI*i/40),-.70+.26*Math.sin(2*PI*i/40),z]);k.pipe(P,.012,5,false)}
  k.use("water");k.sheet(Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>[-.66+(i-1)*.36,-.70+(j-1)*.17,.37,i*.4,.1])));k.use("copper").on(at(-.66,-.70,.12),()=>k.lathe([[0,0],[.12,0],[.15,.03],[.15,.38],[.12,.44],[.05,.47],[.05,.5]],28));k.pipe(curve([[-.66,-.70,.60],[-.66,-.70,.74],[-.66,-.56,.80],[-.66,-.30,.80]],8),.048,14);k.use("brass").on(at(-.66,-.70,.58),()=>k.ring(.045,.08,.03,{n:20}));
  // node 5: the pipe into the open air
  k.use("copper",5).pipe(curve([[-.40,.24,1.42],[-.40,.40,1.46],[-.36,.46,1.62],[-.36,.46,2.42]],8),.046,14);k.use("brass").on(at(-.36,.46,2.40),()=>k.ring(.044,.066,.05,{n:20}));
}
export const state=()=>({puffs:[],t:0,on:0,was:0,cold:0});
export function run(rig,M,S,dt){
  const L=fresh(rig.live),e=S.e,a=S.a,c=Math.cos(a),s=Math.sin(a);M.t+=dt;rig.t=M.t;
  // the pin goes round, the rod follows, the piston is where the rod lets it be
  const px=XC-ARM*c,pz=Z+ARM*s,cx=px-Math.sqrt(ROD*ROD-(pz-Z)**2),xp=cx-GAP;rig.node(1,at(xp,0,Z));rig.node(2,chain(at(cx,0,Z),ry(-Math.atan2(pz-Z,px-cx))));rig.node(3,chain(at(XC,0,Z),ry(a+PI)));
  M.cold+=((S.cold?1:0)-M.cold)*Math.min(1,dt*5);rig.node(4,M.cold>.01?at(0,-1.1*(1-M.cold)**2,0):HIDE);rig.node(5,at());
  // fire: the more steam, the brighter
  const f=.55+.45*clamp(e.steam/1600,0,1),fl=.9+.1*Math.sin(M.t*13)+.08*Math.sin(M.t*23+1);rig.glow(1,1,.10,.010,1.15*f*fl);
  // the hand of the gauge, the governor
  hand(L,-1.95,-.32-.02,1.36,.135,-2.2+4.4*clamp(S.p/10,0,1));const g=M.t*7*S.n,sp=.10+.17*S.n,h=1.72-.14*S.n;L.use("brass",0);L.rod([.33,.50,1.27],[.33,.50,1.93],.016);for(const q of[0,PI]){const x=.33+sp*Math.cos(g+q)*1.2,y=.50+sp*Math.sin(g+q)*1.2;L.on(at(x,y,h-.05),()=>L.ball(.062,14));L.rod([.33,.50,1.88],[x,y,h-.05],.010);L.rod([.33+.5*(x-.33),.50+.5*(y-.50),(h+1.83)/2],[.33,.50,1.52+.18*S.n],.007)}L.on(at(.33,.50,1.49+.18*S.n),()=>L.cyl(.04,.05,{n:14}));L.on(at(.33,.50,1.92),()=>L.ball(.03,10));
  // steam: left and right of the piston. On the way out the left side pushes, on the way back the right one
  const D=[],push=pushing(S.p,S.c,S.out?S.x:1-S.x),A=S.out?push:e.back,B=S.out?e.back:push,fill=(x0,x1,p,o)=>{const l=x1-x0;if(l<.02)return;const n=Math.round(10+26*Math.min(1,l/.8)),al=clamp(.05+.075*p,.05,.62);for(let i=0;i<n;i++){const q=S0[(i+o)%64],w=(q[3]+M.t*(.18+.25*q[2]))%1,r=RI*.72*Math.sqrt(q[1]),b=2*PI*(q[2]+M.t*.05);D.push({x:x0+.04+(l-.08)*((q[0]+.04*Math.sin(M.t*2+i))%1),y:-.02+r*Math.cos(b)*.7,z:Z+r*Math.sin(b),s:.10+.06*q[1],a:al*Math.sin(PI*w),b:1,k:0})}};
  fill(X0+.01,xp-.06,A,0);fill(xp+.06,X1-.01,B,31);
  // each stroke ends with a puff: into the air, or quietly into the condenser
  if(S.out!==M.was){M.was=S.out;if(!S.cold){const n=Math.round(4+3.2*e.end);for(let i=0;i<n;i++)M.puffs.push({x:-.36,y:.46,z:2.45,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.2,vz:1.0+.35*e.end*Math.random(),t:0,s:.05})}}
  for(const p of M.puffs){p.t+=dt;p.x+=(p.vx+.22*p.t)*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz*=1-1.1*dt;p.s+=.22*dt}M.puffs=M.puffs.filter(p=>p.t<1.7).slice(-90);for(const p of M.puffs)D.push({x:p.x,y:p.y,z:p.z,s:p.s,a:.5*(1-p.t/1.7)**1.4,b:1,k:0});
  if(M.cold>.9)for(let i=0;i<10;i++){const q=S0[i],w=(q[0]+M.t*.7)%1;D.push({x:-.66+.30*(q[1]-.5)*1.6,y:-.86,z:.10+.27*w,s:.012+.012*q[2],a:.8,k:2})}
  rig.dots=D;
}
