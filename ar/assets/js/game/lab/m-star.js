// The ring of ITER as a model on the bench, cut open in front: the vessel, the coils that hold the plasma, the column that drives the current, and a person drawn to the same scale. The threads of light run along the lines of
// the magnetic field: three times round the long way while once round the short way. When the plasma is cold it glows from edge to edge; a hot one is clear inside and shines mostly in what no eye sees. Colours, threads and sparks
// are a picture, not a measurement. The heating comes in through the pipe on the right.
import {at,rz,chain} from "../../../../../assets/js/game/lab/rig.js";
import {bench,fresh,seeds,clamp} from "../../../../../assets/js/game/lab/parts.js";
import {RING,LIMIT} from "./e-star.js";
const PI=Math.PI,X=-.24,Y=.20,Z=1.20,K=.155,R=RING.R*K,A=RING.a*K,EL=1.72,A0=-PI/6-.12,A1=PI*7/6+.12;        // one metre is 0.155 on the bench; the cut lies in front, 260 degrees remain
export const cam={x:.02,y:0,z:1.14,half:1.42,wide:2.42,d:10.5,az:-14,el:14},box={x:0,y:0,r:2.8,h:2.9};
// the outline of a D: the angle t runs round the short way; g: how far outside the plasma, in metres of the machine
const dee=(t,g=0)=>{const a=A+g*K;return[R+a*Math.cos(t+.42*Math.sin(t)),EL*a*Math.sin(t)]},spin=(r,f)=>[X+r*Math.cos(f),Y+r*Math.sin(f)];
const shell=(g1,g2,n=30)=>{const P=[];for(let i=0;i<=n;i++)P.push(dee(-PI+2*PI*i/n,g1));for(let i=n;i>=0;i--)P.push(dee(-PI+2*PI*i/n,g2));P.push(P[0]);return P};
export function make(k){
  bench(k);const turned=(P,n)=>k.on(at(X,Y,Z),()=>k.lathe(P,n,A0,A1));
  // the plinth and the lower ring of the cryostat
  k.use("iron",0).on(at(X,Y,0),()=>k.cyl(1.58,.07,{n:64,b:.012}));k.use("grey").on(at(X,Y,.07),()=>k.lathe([[1.46,0],[1.50,0],[1.50,.10],[1.46,.10],[1.46,0]],60,A0,A1));
  for(let i=0;i<9;i++){const a=A0+.1+(A1-A0-.2)*i/8,[x,y]=spin(1.02,a);k.use("iron").on(chain(at(x,y,.07),rz(a)),()=>k.box(.13,.09,.36,.01))}
  // the wall that faces the plasma, the vessel around it; the ends of the cut
  k.use("copper");turned(shell(.22,.42),72);k.use("steel");turned(shell(.46,.95),72);
  for(const a of[A0,A1])for(const[m,g1,g2]of[["steel",.46,.95],["copper",.22,.42]]){k.use(m);const P=[];for(let i=0;i<=36;i++)P.push([dee(-PI+2*PI*i/36,g1),dee(-PI+2*PI*i/36,g2)]);const w=a===A0?1:-1,n=[Math.sin(a)*w,-Math.cos(a)*w,0],e=.002;
    let old=null;for(const[p,q]of P){const v=[p,q].map(([r,z])=>{const[x,y]=spin(r,a);return k.pt([x+n[0]*e,y+n[1]*e,Z+z],n,[r*3,z*3,0])});if(old){a===A0?k.quad(old[0],old[1],v[1],v[0]):k.quad(old[1],old[0],v[0],v[1])}old=v}}
  // the coils that stand around the ring like the letter D: 18 in the machine, the ones in the cut left out
  for(let i=0;i<18;i++){const a=2*PI*(i+.5)/18-PI/2,b=((a-A0)%(2*PI)+2*PI)%(2*PI);if(b>A1-A0+.02)continue;const P=[];for(let j=0;j<=34;j++){const[r,z]=dee(-PI+2*PI*j/34,1.75),[x,y]=spin(r+.02,a);P.push([x,y,Z+z*.98])}k.use("blue").pipe(P,.062,6,false);k.use("steel");for(const j of[10,24]){const p=P[j];k.on(at(p[0],p[1],p[2]),()=>k.ball(.075,10))}}
  // the ring coils outside, the column in the middle
  for(const[r,z,w]of[[1.02,1.02,.10],[1.44,.56,.11],[1.50,-.52,.11],[1.06,-.98,.10]]){k.use("brass");turned([[r-w/2,z-w/2],[r+w/2,z-w/2],[r+w/2,z+w/2],[r-w/2,z+w/2],[r-w/2,z-w/2]],60);for(const a of[A0,A1]){const[x,y]=spin(r,a);k.on(chain(at(x,y,Z+z-w/2),rz(a)),()=>k.box(w,.012,w,.001))}}
  for(let i=0;i<6;i++)k.use("copper").on(at(X,Y,Z-.96+.32*i),()=>k.cyl(.215,.295,{n:36,b:.02}));k.use("steel").on(at(X,Y,Z-1.05),()=>k.cyl(.10,2.12,{n:24}));k.use("iron").on(at(X,Y,Z+.965),()=>k.cyl(.23,.05,{n:36}));
  // the pipe of the heating, from the box on the right through the wall
  const hx=X+R+A+.10;k.use("cream").rod([hx+.10,Y-.02,Z+.02],[hx+.62,Y-.02,Z+.02],.105);k.use("iron");for(const x of[hx+.12,hx+.58])k.rod([x,Y-.02,Z+.02],[x+.035,Y-.02,Z+.02],.145);k.use("green").on(at(hx+.86,Y-.02,Z-.24),()=>k.box(.50,.52,.52,.02));for(const s of[-1,1])for(const t of[-1,1])k.use("iron").rod([hx+.86+s*.18,Y-.02+t*.18,0],[hx+.86+s*.18,Y-.02+t*.18,Z-.24],.026);
  for(let i=0;i<4;i++)k.use("iron").on(at(hx+.70+.105*i,Y-.29,Z-.16),()=>k.box(.05,.03,.36,.004));
  // a person, 1.8 metres tall
  const px=.92,py=-.74,h=1.8*K;k.use("red").on(at(px,py,0),()=>k.lathe([[0,0],[.030,0],[.036,h*.10],[.044,h*.44],[.050,h*.66],[.036,h*.80],[.016,h*.845],[0,h*.845]],20));k.use("pine").on(at(px,py,h*.915),()=>k.ball(h*.088,16));
}
const N=90,Q=seeds(N,6);
export const state=()=>({t:0,a:0,l:0,h:0,flash:0,heat:0});
const mixc=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export function run(rig,M,S,dt){
  const L=fresh(rig.live),m=S.m,T=S.run?m.T:S.dark?0:1.2,warm=clamp(T/9,0,1.25),lit=S.dark?0:S.run?1:.55;M.t+=dt;rig.t=M.t;rig.tone=[.52,.51,.57];M.l+=(lit-M.l)*Math.min(1,dt*(S.dark?14:3));M.h+=(warm-M.h)*Math.min(1,dt*5);M.heat+=((S.run||!S.done?S.heat/LIMIT.top:0)-M.heat)*Math.min(1,dt*6);
  if(S.dark&&S.dark<.06)M.flash=1;M.flash*=Math.exp(-dt*5);M.a+=dt*(.35+.5*M.h);const D=[],h=M.h,l=M.l,extra=clamp(S.extra/45,0,1);
  // pink while it is cold, then paler and brighter
  const c=mixc([1,.30,.62],[1,.74,.95],clamp(h,0,1)),B=(c[1]-.42)/.4,C=(c[2]-.12)/.6;rig.glow(1,1,.45+.15*h,.80,(1.5+1.5*h)*(1-.5*extra)+4*M.flash);rig.glow(2,1,.72,.95,(1.9+1.7*h)*(1-.5*extra)+5*M.flash);rig.glow(3,1,.62,.25,3.2);
  if(l>.03){for(let i=0;i<4;i++){const P=[],w=A*(1.02+.012*Math.sin(M.t*3+i));for(let j=0;j<=96;j++){const t=2*PI*j/96,v=t+PI*i/2,f=3*t+M.a,r=R+w*Math.cos(v+.42*Math.sin(v));P.push([X+r*Math.cos(f),Y+r*Math.sin(f),Z+EL*w*Math.sin(v)])}L.use(i?"glow":"glow2",0).pipe(P,(.0036+.0016*h)*l,4,false)}
    // the body of the plasma: soft lights round the ring, in the middle and near the edge
    for(let i=0;i<84;i++){const q=Q[i%N],f=2*PI*i/84+M.a*.4,t=6.283*q[0]+M.t*(.6+q[1]),e=i%3?.72:0,r=R+A*e*Math.cos(t),near=Math.max(0,-Math.sin(f)),w=.42+1.05*near*near;D.push({x:X+r*Math.cos(f),y:Y+r*Math.sin(f),z:Z+EL*A*e*Math.sin(t),s:i%3?.40:.62,a:w*(i%3?.26-.04*h:.22+.12*h)*l*(1-.45*extra)*(1+.10*Math.sin(M.t*(6+4*q[2])+6*q[3])),b:B,c:C,k:3})}
    // what leaves with the neutrons: straight out in all directions, as many as the fusion power
    const n=S.run?clamp(m.F/600,0,1.3):0;for(let i=0;i<30;i++){const q=Q[60+i];if(q[4]>n)continue;const g=(M.t*(.9+.7*q[1])+q[0])%1,f=6.283*q[2]+Math.floor(M.t*(.9+.7*q[1])+q[0])*2.4,v=(q[3]-.5)*1.5,r=R+g*.62;D.push({x:X+r*Math.cos(f),y:Y+r*Math.sin(f),z:Z+(r-R)*v,s:.028,a:.85*Math.min(1,g*6,(1-g)*3),b:1.1,c:1.2,k:3})}}
  // the beam of the heating in its pipe
  if(M.heat>.02){const hx=X+R+A;L.use("glow3",0).rod([hx-.05,Y-.02,Z+.02],[hx+.21,Y-.02,Z+.02],.010+.030*M.heat);for(let i=0;i<8;i++)D.push({x:hx+.18-.10*i,y:Y-.03,z:Z+.02,s:.10+.05*M.heat,a:.34*M.heat*(1-i*.09),b:.6,c:.3,k:3})}
  // a flake of the wall on its way down, and where it burns
  if(S.fall||extra>.04){const f=-PI/2+(S.pulse%2?.47:-.50),[x,y]=spin(R+A*.6,f),top=EL*A+.42,z=S.fall?Z+top-(top-EL*A*.45)*S.fall*S.fall:Z+EL*A*.4;for(let i=0;i<(S.fall?5:1);i++)D.push({x,y,z:z+.07*i,s:(.085+.02*Math.sin(M.t*40))*(1-.15*i),a:S.fall?1-.2*i:.9*extra,b:.95-.2*i,c:.35-.1*i,k:3});D.push({x,y,z,s:S.fall?.30:.80,a:S.fall?.60:.85*extra,b:.10,c:-.15,k:3})}
  if(M.flash>.02)D.push({x:X,y:Y-R,z:Z,s:2.4,a:.8*M.flash,b:1,c:1.3,k:3});rig.dots=D;
}
/* made by a program from /assets/js/game/lab/m-star.js, sha256 cd11ab60dedc89af */
