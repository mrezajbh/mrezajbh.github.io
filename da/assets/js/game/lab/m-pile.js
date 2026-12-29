// The first reactor of Denmark, cut open: a ball of steel with a solution of uranium salt in a pile of graphite bars, a cooling coil, a control plate that slides in from the side and two safety plates on magnets above.
// The bubbles rise as the power does. The ball is drawn larger than it was, and the thick wall of concrete around the pile is left out.
import {at,rx,ry,chain,curve} from "../../../../../assets/js/game/lab/rig.js";
import {bench,fresh,dial,hand,seeds,clamp} from "../../../../../assets/js/game/lab/parts.js";
import {AIM} from "./e-pile.js";
const PI=Math.PI,CX=-.22,CY=.02,CZ=.98,R=.36,DX=1.02,DY=-.62,B=.155;
export const cam={x:.36,y:0,z:1.06,half:1.38,wide:2.42,d:10.5,az:-19,el:15},box={x:0,y:0,r:2.75,h:2.9};
export function make(k){
  bench(k);
  // the bars, layer by layer, crosswise; the corner towards the viewer is left out. "black" is dyed to the grey of graphite
  k.use("black",0);const x0=-1.30,nx=13,ny=8,nz=11,y0=-.62;
  for(let l=0;l<nz;l++){const z=.02+l*B,open=l>=2;if(l%2){for(let i=0;i<nx;i++){const x=x0+B*(i+.5),cut=open&&x>-.80,a=cut?CY+.02:y0,b=y0+ny*B;const hole=Math.hypot(x-CX,z+B/2-CZ)<R+.02,c=hole?Math.max(a,CY+Math.sqrt(Math.max(0,(R+.02)**2-(x-CX)**2-Math.max(0,Math.abs(z+B/2-CZ)-B/2)**2))):a;if(b-c>.03)k.on(at(x,(c+b)/2,z),()=>k.box(B-.008,b-c,B-.008,.008))}}
    else for(let j=0;j<ny;j++){const y=y0+B*(j+.5),cut=open&&y<CY+.02,b=cut?-.80:x0+nx*B,q=(R+.02)**2-Math.max(0,Math.abs(y-CY)-B/2)**2-Math.max(0,Math.abs(z+B/2-CZ)-B/2)**2;const P=cut||q<=0?[[x0,b]]:[[x0,CX-Math.sqrt(q)],[CX+Math.sqrt(q),b]];for(const[a,e]of P)if(e-a>.04)k.on(at((a+e)/2,y,z),()=>k.box(e-a,B-.008,B-.008,.008))}}
  // the ball: the half away from the viewer, its rim, the solution in it, the coil, the neck with the pipe for the gases
  const arc=(r,n,a,b)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return[Math.max(.001,r*Math.cos(t)),r*Math.sin(t)]});
  k.use("steel").on(at(CX,CY,CZ),()=>{k.lathe(arc(R,16,-PI/2,PI/2-.16),40,0,PI);k.lathe(arc(R-.022,16,-PI/2,PI/2-.16),40,0,PI);k.on(rx(PI/2),()=>k.ring(R-.024,R+.012,.022,{n:56}));k.on(at(0,0,R-.02),()=>k.lathe([[.050,0],[.050,.34],[.075,.34],[.075,.37],[0,.37]],20))});
  k.use("copper").on(at(CX,CY+.05,CZ-.14),()=>k.pipe(Array.from({length:81},(_,i)=>{const a=2*PI*4*i/80,r=.17+.03*Math.sin(PI*i/80);return[r*Math.cos(a),r*.8*Math.sin(a),.26*i/80]}),.013,8));k.pipe([[CX+.17,CY+.05,CZ-.14],[CX+.24,CY+.08,CZ+.05],[CX+.10,CY+.03,CZ+.30],[CX+.03,CY,CZ+.40]],.012,8);
  k.use("sea").on(at(CX,CY,CZ),()=>k.lathe([...arc(R-.026,18,-PI/2,.42),[0,(R-.026)*Math.sin(.42)]],36));
  k.use("steel").pipe(curve([[CX,CY,CZ+.66],[CX,CY+.02,CZ+.82],[CX+.12,CY+.16,CZ+.92],[CX+.34,CY+.28,CZ+.92]],8),.024,10);k.on(at(CX+.50,CY+.30,1.74),()=>k.lathe([[0,0],[.15,.02],[.155,.05],[.155,.34],[.13,.40],[0,.42]],30));k.use("brass").on(at(CX+.50,CY+.30,1.94),()=>k.ring(.150,.166,.03,{n:32}));
  // the rails of the control plate, its box with the chain wheel
  k.use("iron");for(const y of[-.115,.115])k.on(at(.75,CY-.17+y,CZ+R+.035),()=>k.box(1.26,.016,.05,.003));k.use("green").on(at(1.36,CY-.17,.0),()=>k.box(.34,.36,1.24,.02));k.use("steel").on(at(1.36,CY-.17,1.24),()=>k.box(.30,.30,.05,.008));
  // the magnets above the safety plates
  for(const s of[-1,1]){const x=CX+s*(R+.12);k.use("iron").on(at(x,CY-.17,2.16),()=>k.box(.20,.22,.09,.012));k.use("copper").on(at(x,CY-.17,2.10),()=>k.ring(.030,.085,.06,{n:24}));k.use("steel").rod([x,CY-.17,2.24],[x,CY+.45,2.24],.014);k.rod([x,CY+.45,2.24],[x,CY+.45,1.70],.014)}
  // two meters: power, and how fast it grows
  k.use("green").on(at(DX,DY,0),()=>k.box(.66,.20,.12,.014));k.use("steel");for(const s of[-1,1])k.rod([DX+s*.17,DY,.1],[DX+s*.17,DY,.40],.018);for(const s of[-1,1])dial(k,DX+s*.175,DY-.02,.53,.165,s<0?10:7);
  // node 1: the control plate with its handle; node 2: the two safety plates; node 3: the chain wheel
  k.use("blue",1).on(at(.52,0,0),()=>k.box(1.04,.20,.030,.004));k.use("steel").rod([1.04,0,.015],[1.40,0,.015],.016);k.use("brass");for(let i=0;i<4;i++)k.on(at(.10+i*.27,0,.029),()=>k.cyl(.018,.010,{n:12}));
  k.use("red",2);for(const s of[-1,1])k.on(at(s*(R+.12),0,-.62),()=>k.box(.030,.24,.62,.004));k.use("steel");for(const s of[-1,1])k.on(at(s*(R+.12),0,0),()=>k.box(.10,.12,.025,.004));
  k.use("brass",3).on(rx(PI/2),()=>k.wheel(.15,{w:.035,t:.028,spokes:5,hub:.03,sw:.012,n:36}));
}
const Q=seeds(90,4);
export const state=()=>({t:0,n:0,g:0,z:0});
export function run(rig,M,S,dt){
  const L=fresh(rig.live);M.t+=dt;rig.t=M.t;rig.dye("black",.040,.043,.048);rig.dye("sea",.62,.60,.10);
  const z=S.z,down=S.drop?Math.min(1,S.drop*1.6):0,fall=down*down;rig.node(1,at(CX-R-.05+z*.86,CY-.17,CZ+R+.045));rig.node(2,at(CX,CY-.17,2.10-.76*fall));rig.node(3,chain(at(1.36,CY-.17-.20,1.08),ry(-z*14)));
  // the bubbles: as many as the power makes, a few always
  const kw=S.n/1000,n=Math.min(84,Math.round(4+34*Math.sqrt(kw))),D=[];for(let i=0;i<n;i++){const q=Q[i],w=(q[0]+M.t*(.55+.5*q[1]))%1,a=6.28*q[2],h=-.27+.40*w,r=Math.min(.26*Math.sqrt(q[3]),Math.sqrt(Math.max(0,.31**2-h*h)));D.push({x:CX+r*Math.cos(a),y:CY+r*Math.sin(a)*.8,z:CZ+h,s:.007+.010*q[1]*(.6+w),a:.95,k:2})}
  const ok=S.run&&Math.abs(S.n/AIM.to-1)<=AIM.band,bad=S.drop>0;D.push({x:DX,y:DY-.115,z:.62,s:bad?.11:.085,a:bad?1.2*(.55+.45*Math.sin(M.t*16)):ok?1.1:S.run?.35:.12,b:bad?-.6:-.9,c:0,k:bad?3:4});rig.dots=D;L.use("iron",0).rod([DX,DY-.09,.10],[DX,DY-.09,.60],.010);
  M.n+=(clamp((Math.log10(Math.max(1,S.n))-1)/2.5,0,1)-M.n)*Math.min(1,dt*8);M.g+=(clamp(S.w*AIM.period,-.2,1)-M.g)*Math.min(1,dt*8);hand(L,DX-.175,DY-.02,.53,.165,-2.2+4.4*M.n);hand(L,DX+.175,DY-.02,.53,.165,-2.2+4.4*clamp(.15+.85*M.g,0,1));
}
/* made by a program from /assets/js/game/lab/m-pile.js, sha256 9c0748c4d670a977 */
