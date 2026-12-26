// The power grid on a table: a steam turbine that is cut open, heavy wheels on its axle, a generator, a dial with fifty in the middle, and a small town with lamps in its windows.
// The three rounds have three, two and one heavy wheel on the axle: that is how much swing the machines have (5, 3 and 1.5 seconds). The axle turns with the frequency, slowed down so that one can see it.
import {at,rx,rz,size,chain,curve} from "./rig.js";
import {bench,fresh,lying,clamp} from "./parts.js";
const PI=Math.PI,Z=.98,Y=.30,HIDE=size(0),TX=.62,TY=-.55,DX=.10,DY=.62,DZ=2.12,DR=.44;
export const cam={x:.02,y:0,z:1.22,half:1.52,wide:2.35,d:10.5,az:-14,el:11},box={x:0,y:0,r:2.75,h:3};
// the houses: x, y, width, depth, height, wall, roof, turn, lamps of which evening
const TOWN=[[-.42,.22,.34,.26,.30,"cream","red",.06,0],[-.02,.34,.28,.26,.42,"brick","dark",-.04,1],[.36,.20,.40,.26,.28,"white","red",.03,2],[.76,.30,.28,.26,.40,"cream","dark",-.05,3],[-.62,-.16,.26,.24,.24,"brick","red",.10,2],[-.24,-.16,.36,.24,.28,"white","dark",-.03,4],[.18,-.20,.26,.24,.36,"cream","red",.05,3],[.54,-.18,.34,.24,.24,"brick","dark",0,0],[.92,-.14,.28,.24,.30,"white","red",.07,1]];
const LAMP=["glow","glow2","glow3","glow4","glow5"];
export function make(k){
  bench(k);
  k.use("stone",0).on(at(-.98,Y,0),()=>k.box(2.66,.78,.14,.02));k.use("green").on(at(-.98,Y,.14),()=>k.box(2.52,.42,.10,.015));
  // the casing of the turbine: its far half, wider towards the end as the steam expands; the cut is red
  const x0=-2.16,x1=-1.30,P=[[.18,0],[.22,0],[.24,.10],[.40,.78],[.42,.86],[.37,.86],[.35,.78],[.19,.10],[.18,0]];k.use("green");lying(k,x0,x1,Y,Z,P,44,1);k.use("red");for(const s of[-1,1])k.bar([x0+.08,Y-.004,Z+s*.215],[x1-.06,Y-.004,Z+s*.385],.010,.045,.001);k.use("green");for(const x of[x0+.10,x1-.12])k.on(at(x,Y+.05,.24),()=>k.box(.10,.24,Z-.24-(x<-1.8?.20:.36),.012));
  k.use("copper").pipe(curve([[x0+.10,Y+.06,Z+.20],[x0+.10,Y+.06,1.62],[x0+.02,Y+.06,1.76],[x0-.6,Y+.06,1.78]],8),.062,14);k.use("brass").on(at(x0+.10,Y+.06,1.30),()=>k.ring(.06,.10,.05,{n:20}));
  // generator: iron ring with windings of copper, its far half
  k.use("blue");lying(k,-.30,.34,Y,Z,[[.40,0],[.46,0],[.47,.02],[.47,.62],[.46,.64],[.40,.64],[.40,0]],44,1);k.use("red");for(const s of[-1,1])k.bar([-.30,Y-.004,Z+s*.435],[.34,Y-.004,Z+s*.435],.010,.07,.001);k.use("copper");for(let i=0;i<13;i++){const a=PI*(i+.5)/13;k.on(chain(at(.02,Y,Z),rx(a-PI/2)),()=>k.on(at(0,0,.335),()=>k.box(.72,.050,.055,.012)))}for(const x of[-.20,.24])k.use("blue").on(at(x,Y+.02,.24),()=>k.box(.10,.42,.34,.012));
  for(const x of[-1.20,-.42,.46]){k.use("green").on(at(x,Y,.24),()=>k.lathe([[.12,0],[.12,.03],[.055,.08],[.05,Z-.24-.07],[.0,Z-.24-.07]],16));k.use("brass");lying(k,x-.05,x+.05,Y,Z,[[.04,0],[.085,0],[.085,.10],[.04,.10]],22)}
  // wires over two poles to the town
  k.use("dark");for(const[x,y]of[[.74,.26],[1.02,-.02]]){k.rod([x,y,0],[x,y,1.24],.022);k.bar([x-.13,y-.02,1.14],[x+.13,y-.02,1.14],.03,.03)}k.use("black");for(const s of[-1,1]){k.pipe(curve([[.34,Y,Z+.30],[.52,Y-.02,1.10],[.74+s*.11,.26,1.18]],7),.008,5,false);k.pipe(curve([[.74+s*.11,.26,1.18],[.88+s*.11,.12,1.10],[1.02+s*.11,-.02,1.18]],7),.008,5,false)}
  // the town on its board
  k.use("felt").on(at(TX+.16,TY+.05,0),()=>k.box(2.0,.92,.035,.01));k.use("stone").on(at(TX+.16,TY+.05,.03),()=>k.box(1.96,.09,.008,.001));
  for(const[x,y,w,d,h,m,r,t,g]of TOWN)k.on(chain(at(TX+x,TY+y,.035),rz(t)),()=>{k.use(m==="brick"?"brick":m).box(w,d,h,.004);k.use(r);const e=.03,b=h,q=h+.6*d;for(const s of[-1,1]){const A=[[-w/2-e,s*(d/2+e),b-.02],[w/2+e,s*(d/2+e),b-.02],[w/2+e,0,q],[-w/2-e,0,q]],n=[0,s*.6,.5];const I=A.map((p,i)=>k.pt(p,n,[p[0],p[1],p[2]]));k.quad(...I)}k.use(m==="brick"?"brick":m);for(const s of[-1,1]){const n=[s,0,0],I=[[s*w/2,-d/2,b],[s*w/2,d/2,b],[s*w/2,0,q-.015]].map(p=>k.pt(p,n));k.tri(...I)}
      k.use(LAMP[g]);const N=Math.max(2,Math.round(w/.10)),R=h>.34?2:1;for(let i=0;i<N;i++)for(let j=0;j<R;j++)k.on(at(-w/2+w*(i+.5)/N,-d/2-.002,.075+j*.15),()=>k.box(.045,.004,.075,0));for(const z of R>1?[.075,.225]:[.075])k.on(at(-w/2-.002,0,z),()=>k.box(.004,.05,.075,0))});
  // the dial: green from 49 to 51, red where the power stations leave
  k.use("green").on(at(DX,DY,0),()=>k.lathe([[.16,0],[.16,.03],[.04,.09],[.032,DZ-DR],[0,DZ-DR]],20));k.on(chain(at(DX,DY,DZ),rx(PI/2)),()=>{k.use("brass").ring(DR*.90,DR*1.03,.13,{n:64});k.use("white").on(at(0,0,.03),()=>k.cyl(DR*.92,.02,{n:56,b:.001}));const arc=(a,b,r0,r1,m)=>{k.use(m);const n=18,I=[];for(let i=0;i<=n;i++){const t=PI/2-(a+(b-a)*i/n);I.push([k.pt([r0*Math.cos(t),r0*Math.sin(t),.054],[0,0,1]),k.pt([r1*Math.cos(t),r1*Math.sin(t),.054],[0,0,1])]);if(i)k.quad(I[i-1][0],I[i-1][1],I[i][1],I[i][0])}};
    arc(ang(49),ang(51),DR*.62,DR*.80,"felt");arc(ang(47),ang(47.5),DR*.62,DR*.80,"red");arc(ang(52.5),ang(53),DR*.62,DR*.80,"red");k.use("black");for(let f=47;f<=53;f+=.5)k.on(chain(rz(PI/2-ang(f)),at(DR*.80,0,.05)),()=>k.box(DR*(f%1?.07:.13),DR*(f===50?.05:.022),.006,0))});
  // node 1: axle and rotors; nodes 2 to 4: the heavy wheels; nodes 5 to 7: wind turbines, their rotors 8 to 10
  k.use("steel",1);lying(k,-2.24,.56,0,0,[[0,0],[.035,0],[.035,2.80],[0,2.80]],18);for(let i=0;i<6;i++){const x=-2.02+i*.125,r=.165+i*.030;k.use("steel");lying(k,x-.016,x+.016,0,0,[[0,0],[r*.55,0],[r*.55,.032],[0,.032]],28);for(let j=0;j<22;j++)k.on(rx(2*PI*j/22),()=>k.on(chain(at(x,0,r*.54),rz(.6)),()=>k.box(.006,r*.17,r*.50,0)))}
  k.use("iron");lying(k,-.24,.28,0,0,[[0,0],[.26,0],[.27,.01],[.27,.51],[.26,.52],[0,.52]],36);k.use("copper");for(let i=0;i<6;i++)k.on(rx(i*PI/3),()=>k.on(at(.02,0,.262),()=>k.box(.48,.075,.03,.008)));
  for(let i=0;i<3;i++){const x=-1.04+i*.19;k.use(["red","red","red"][i],2+i);lying(k,x-.055,x+.055,0,0,[[.36,0],[.50,0],[.51,.01],[.51,.10],[.50,.11],[.36,.11],[.36,0]],56);lying(k,x-.03,x+.03,0,0,[[0,0],[.10,0],[.10,.06],[0,.06]],20);for(let j=0;j<5;j++)k.on(rx(2*PI*j/5),()=>k.on(at(x,0,.08),()=>k.box(.035,.075,.30,.006)));k.use("white").on(rx(.3),()=>k.on(at(x,0,.505),()=>k.box(.112,.06,.012,.002)))}
  for(let i=0;i<3;i++){const[x,y,h]=MILL[i];k.use("white",5+i).on(at(x,y,0),()=>k.lathe([[.07,0],[.07,.02],[.032,.04],[.018,h],[0,h]],16));lying(k,x-.05,x+.13,y,h+.012,[[0,0],[.028,.005],[.03,.12],[0,.14]],14);k.use("white",8+i);k.on(at(0,0,0),()=>k.ball(.03,10));for(let j=0;j<3;j++)k.on(rx(2*PI*j/3),()=>k.on(at(0,0,.02),()=>k.lathe([[.012,0],[.018,.07],[.004,.40],[0,.40]],6)))}
}
const ang=f=>(f-50)*.72,MILL=[[.86,.92,1.72],[1.28,.72,1.50],[1.62,.98,1.80]];
export const state=()=>({t:0,a:0,w:0,s:[0,0,0]});
export function run(rig,M,S,dt){
  const L=fresh(rig.live),f=S.f;M.t+=dt;rig.t=M.t;M.a+=2*PI*.85*f/50*dt;const T=chain(at(0,Y,Z),rx(-M.a));rig.node(1,T);const n=3-S.r;for(let i=0;i<3;i++){M.s[i]+=((i<n?1:0)-M.s[i])*Math.min(1,dt*5);rig.node(2+i,M.s[i]>.02?chain(T,size(1,M.s[i],M.s[i])):HIDE)}
  // wind turbines come with rounds two and three
  M.w+=dt;const m=[1,2,2][0]&&[0,1,3][S.r];for(let i=0;i<3;i++){const on=i<m;rig.node(5+i,on?at():HIDE);rig.node(8+i,on?chain(at(MILL[i][0]-.075,MILL[i][1],MILL[i][2]+.012),rx(M.w*(2.2+.3*i)+i)):HIDE)}
  // the hand of the dial
  const a=clamp(ang(f),-2.35,2.35),s=Math.sin(a),c=Math.cos(a),y=DY-.075;L.use("red",0).bar([DX-s*DR*.18,y,DZ-c*DR*.18],[DX+s*DR*.74,y,DZ+c*DR*.74],.026,.012,0);L.use("brass").on(chain(at(DX,y+.01,DZ),rx(PI/2)),()=>L.cyl(.036,.03,{n:16}));
  // the valve of the steam: a hand wheel that turns with the lever, and the steam behind it
  const v=(S.lever-.4)/.6;L.use("red").on(chain(at(-2.06,Y-.10,1.42),rx(PI/2),rz(v*5)),()=>{L.ring(.085,.105,.018,{n:22});for(let i=0;i<4;i++)L.on(rz(i*PI/2),()=>L.on(at(.045,0,.003),()=>L.box(.09,.014,.012,0)))});L.use("steel").rod([-2.06,Y-.09,1.42],[-2.06,Y+.02,1.42],.012);
  const D=[],q=S.dark?0:S.pm;for(let i=0;i<34;i++){const u=(i/34+M.t*(.35+.5*q))%1,b=i*2.4+M.t*3,r=(.10+.16*u)*(i%3+1)/3;D.push({x:-2.06+.70*u,y:Y-.03-.05*Math.abs(Math.cos(b)),z:Z+r*Math.sin(b),s:.05+.05*u,a:clamp(.42*q*(1-u*.7),0,.5),b:1,k:0})}
    // the lamps: with the load more windows are lit; at low frequency they fade, and in the dark they are out
  const lit=clamp((S.load-.52)/.075,.6,5),g=clamp((f-46.6)/2.4,0,1)*(S.f<49&&S.run?.72+.28*Math.sin(M.t*31):1);for(let i=0;i<5;i++)rig.glow(1+i,1,.42,.10,.03+1.7*g*clamp(lit-i+.6,0,1));
  // a glow around the lit houses; the evening in the workshop
  for(const[x,y,,d,,,,,j]of TOWN){const l=g*clamp(lit-j+.6,0,1);if(l>.05)D.push({x:TX+x,y:TY+y-d/2-.03,z:.15,s:.20,a:.34*l,b:.4,c:0,k:3})}rig.dots=D;rig.tone=[.46,.50,.66];
}
