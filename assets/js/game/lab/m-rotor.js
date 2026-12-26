// The wind tunnel: a channel of glass and wood, a fan at its end, a rotor with three blades whose turn and speed one sets, and threads of smoke. The smoke follows from the theory of momentum:
// a rotor that takes the share cp from the wind slows it down, so the threads run apart behind it and their puffs crowd together.
import {at,rx,rz,chain} from "./rig.js";
import {bench,fresh,lying,hand,dial,clamp} from "./parts.js";
import {cp,CP} from "./physics.js";
const PI=Math.PI,R=.86,ZC=1.24,A0=-2.95,M0=-1.42,A1=1.55,H=.98,D=1.02,TURN=.36,DX=.62,DY=-.86,SL=-.50,SR=1.95;    // a tube from A0 to its mouth M0, the rotor at 0, the smoke is seen up to A1; the axis is turned a little towards the viewer
const T=chain(at(.40,.05,0),rz(TURN));
export const cam={x:.04,y:0,z:1.20,half:1.42,wide:2.5,d:10.5,az:-20,el:8},box={x:0,y:0,r:2.75,h:2.9};
// a blade from hub to tip: chord and twist become smaller, as on every rotor since Askov. Drawn, not computed
const ROOT=.09,blade=k=>{const N=12,P=[];for(let i=0;i<=N;i++){const s=i/N,r=ROOT+(R-ROOT)*s,c=s<.12?.045+s*.55:.111-.078*(s-.12)/.88,tw=(s<.12?.30:.30*(1-(s-.12)/.88)**1.6),th=c*(s<.12?.42:.20-.07*s);const row=[];for(let j=0;j<=14;j++){const a=2*PI*j/14,x=Math.cos(a),y=Math.sin(a)*(.62+.38*Math.max(0,x))*(1);let u=c*(x*.5-.18),v=th*.5*y;row.push([v*Math.cos(tw)-u*Math.sin(tw),u*Math.cos(tw)+v*Math.sin(tw),r])}P.push(row)}
  const I=P.map((row,i)=>row.map((p,j)=>{const a=P[Math.max(0,i-1)][j],b=P[Math.min(N,i+1)][j],c=row[(j+13)%14],d=row[(j+1)%14],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];return k.pt(p,[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]])}));
  for(let i=0;i<N;i++)for(let j=0;j<14;j++)k.quad(I[i][j],I[i][j+1],I[i+1][j+1],I[i+1][j]);const m=k.pt([P[N][0][0]*.5+P[N][7][0]*.5,P[N][0][1]*.5+P[N][7][1]*.5,R+.004],[0,0,1]);for(let j=0;j<14;j++)k.tri(m,I[N][j],I[N][j+1])};
export function make(k){
  bench(k);
  k.on(T,()=>{
    // the tube of the wind: staves with hoops, a fan at its far end. Poul la Cour's rotors stood at the mouth of such a tube
    k.use("oak",0);for(let i=0;i<30;i++)k.on(chain(at(A0,0,ZC),rx(2*PI*i/30)),()=>k.on(at((M0-A0)/2,0,H),()=>k.box(M0-A0,.196,.045,.006)));k.use("iron");for(const x of[A0+.06,A0+.62,M0-.62])lying(k,x,x+.05,0,ZC,[[H+.043,0],[H+.062,0],[H+.062,.05],[H+.043,.05]],56);
    k.use("brass");lying(k,M0-.03,M0+.03,0,ZC,[[H-.02,0],[H+.06,0],[H+.07,.02],[H+.06,.06],[H-.02,.06],[H-.02,0]],56);lying(k,A0-.03,A0+.03,0,ZC,[[H-.02,0],[H+.06,0],[H+.06,.06],[H-.02,.06],[H-.02,0]],56);
    k.use("dark");for(const x of[A0+.35,M0-.30])for(const y of[-1,1])k.bar([x,y*.62,0],[x,y*.40,ZC-H*.86],.11,.09);k.use("iron");for(const a of[0,PI/2])k.on(chain(at(A0+.02,0,ZC),rx(a)),()=>k.on(at(0,0,-H),()=>k.box(.03,.05,H*2,.004)));
    // a black screen, so that the smoke is seen
    k.use("oak");for(const x of[SL,SR])k.on(at(x,D,0),()=>k.box(.06,.06,2.36,.008));k.bar([SL,D,2.34],[SR,D,2.34],.06,.06);k.bar([SL,D,.22],[SR,D,.22],.06,.06);k.use("black").on(at((SL+SR)/2,D+.01,.22),()=>k.box(SR-SL,.02,2.12,.002));
    // the stand of the rotor, and the dial that shows what the brake measures
    k.use("steel").on(at(.13,0,0),()=>k.lathe([[.17,0],[.17,.025],[.05,.07],[.030,ZC-.05],[0,ZC-.05]],22));k.use("white");lying(k,-.02,.34,0,ZC,[[0,0],[.066,0],[.070,.02],[.070,.24],[.045,.33],[0,.355]],24);
  });
  k.use("green").on(at(DX,DY,0),()=>k.box(.30,.16,.10,.012));k.use("steel").rod([DX,DY,.08],[DX,DY,.34],.02);dial(k,DX,DY-.02,.44,.16,11);
  // node 1: hub; nodes 2 to 4: the blades; node 5: the fan
  k.use("white",1);lying(k,-.17,0,0,0,[[0,0],[.03,.012],[.055,.05],[.066,.11],[.066,.17],[0,.17]],24);for(const n of[2,3,4]){k.use("cream",n);blade(k);k.use("steel").on(at(0,0,.055),()=>k.cyl(.020,.05,{n:12}))}
  k.use("red",5);lying(k,-.07,.07,0,0,[[0,0],[.10,.01],[.13,.05],[.13,.14],[0,.14]],20);for(let i=0;i<6;i++)k.on(rx(i*PI/3),()=>k.on(chain(at(0,0,.10),rz(.75)),()=>k.box(.014,.26,H*.82,.004)));
}
export const state=()=>({t:0,fan:0,a:0,c:0,s:Array.from({length:7*46},(_,i)=>({n:i%7,x:(i-i%7)/322}))});
const START=M0-.02,END=A1;
// from the share of the wind's power back to the slowing of the wind: 4a(1-a)^2 = cp, the smaller root
const slowing=c=>{let a=0,b=1/3;for(let i=0;i<24;i++){const m=(a+b)/2;4*m*(1-m)**2<c?a=m:b=m}return a};
export function run(rig,M,S,dt){
  fresh(rig.live);M.t+=dt;rig.t=M.t;const l=S.l1,b=S.b1,c=clamp(cp(l,b),0,CP.max),ax=slowing(c),W=1.15;M.a+=l*W/R*.55*dt;M.fan+=9*dt;
  const hub=chain(T,at(-.02,0,ZC),rx(M.a));rig.node(1,hub);[2,3,4].forEach((n,i)=>rig.node(n,chain(hub,rx(i*2*PI/3),rz(-(b*PI/180)-.10),at(-.085,0,0))));rig.node(5,chain(T,at(A0+.16,0,ZC),rx(M.fan)));hand(rig.live,DX,DY-.02,.44,.16,-2.2+4.4*clamp((M.c+=((S.c||0)-M.c)*Math.min(1,dt*5))/.6,0,1));
  // seven threads of smoke in one plane through the axis; speed and distance from the axis from the theory of momentum
  const D1=[],w=x=>1-ax*(1+x/Math.hypot(x,R));
  for(const p of M.s){const x=START+(END-START)*p.x,v=w(x);p.x+=v*W*dt/(END-START);if(p.x>1){p.x-=1}const q=(p.n-3)/3,r0=q*R*1.18,grow=Math.sqrt(1/Math.max(.2,w(x))),r=Math.abs(q)<=.86?r0*grow:r0*(1+(grow-1)*.72),in1=Math.abs(r0)<R*1.0,sw=in1&&x>0?.10*c/Math.max(1.5,l)*8*Math.min(1,x*2):0;
    const dir=.62,y=r*Math.cos(dir+sw),z=ZC+r*Math.sin(dir+sw),f=x>0&&in1?Math.max(.35,1-.35*x):1;D1.push({X:x,y,z,s:.036+(x>0&&in1?.020*x:0),a:.5*f*Math.min(1,(1-p.x)*8,p.x*14),b:1,k:0})}
  rig.dots=D1.map(p=>({x:T[0]*p.X+T[1]*p.y+T[3],y:T[4]*p.X+T[5]*p.y+T[7],z:p.z,s:p.s*(1+.0),a:p.a,b:1,k:0}));
}
