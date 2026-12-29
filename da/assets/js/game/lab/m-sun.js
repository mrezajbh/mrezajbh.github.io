// Light on a layered cell: a lamp like the sun, a lens, and a solar cell of one or two layers that drives a small Ferris wheel, like the toy that the first silicon cells turned in 1954. The colour of each layer is the light that it lets through; the wheel turns as fast as the power allows.
import {at,rx,ry,size,chain,curve} from "../../../../../assets/js/game/lab/rig.js";
import {bench,fresh,dial,hand,seeds,clamp} from "../../../../../assets/js/game/lab/parts.js";
import {LIMITS,light,NM} from "./e-sun.js";
const PI=Math.PI,LX=-1.62,LZ=1.46,CX=.02,CZ=.66,TILT=.62,DX=.62,DY=-.62,MX=1.02,MY=.62,MZ=1.12,WR=.66;
export const cam={x:.30,y:0,z:1.02,half:1.26,wide:2.30,d:10.5,az:-20,el:17},box={x:0,y:0,r:2.75,h:2.6};
const aim=chain(at(CX,0,CZ),ry(-TILT));                                                      // the cell leans towards the lamp
export function make(k){
  bench(k);
  // the lamp: a case of brass and black on a stand, its lens looks at the cell
  const dx=CX-LX,dz=CZ-LZ,l=Math.hypot(dx,dz),dir=[dx/l,0,dz/l],a=Math.atan2(dir[0],dir[2]);
  k.use("iron",0).on(at(LX,0,0),()=>k.lathe([[.34,0],[.34,.03],[.10,.07],[.045,.12],[.045,LZ-.24],[0,LZ-.24]],32));k.use("brass").on(at(LX,0,LZ-.27),()=>k.box(.10,.52,.05,.008));for(const s of[-1,1])k.on(at(LX,s*.245,LZ-.24),()=>k.box(.07,.03,.30,.008));
  k.on(chain(at(LX,0,LZ),ry(a)),()=>{k.use("black").lathe([[0,-.42],[.15,-.40],[.21,-.30],[.21,.06],[.19,.10],[0,.10]],36);for(let i=0;i<5;i++)k.on(at(0,0,-.32+i*.075),()=>k.ring(.205,.232,.018,{n:36}));k.use("brass").on(at(0,0,.08),()=>k.ring(.14,.20,.16,{n:36}));k.on(at(0,0,.22),()=>k.ring(.150,.215,.035,{n:36}));k.use("glow").on(at(0,0,.115),()=>k.cyl(.138,.012,{n:28,b:.002}));k.use("glass").on(at(0,0,.20),()=>k.lathe([[.001,.05],[.08,.040],[.145,.0]],28))});
  k.use("black").pipe(curve([[LX-.36,.02,LZ+.22],[LX-.56,.12,LZ+.05],[LX-.60,.26,.5],[LX-.42,.40,.06],[LX-.2,.6,.02]],8),.018,8);
  // the table of the cell: a frame that leans, on two posts
  k.use("dark").on(at(CX,0,0),()=>k.box(1.02,.96,.05,.012));k.use("steel");for(const y of[-.36,.36]){k.rod([CX-.30,y,.04],[CX-.30,y,.60],.020);k.rod([CX+.32,y,.04],[CX+.32,y,.98],.020)}
  k.on(aim,()=>{k.use("oak");for(const s of[-1,1]){k.on(at(0,s*.425,-.05),()=>k.box(.90,.06,.07,.01));k.on(at(s*.42,0,-.05),()=>k.box(.06,.80,.07,.01))}
    // the lower layer: a dark plate with silver fingers under it; its colour is set while it runs
    k.use("steel").on(at(0,0,-.022),()=>k.box(.78,.78,.012,.002));k.use("red").on(at(0,0,-.008),()=>k.box(.76,.76,.034,.004));k.use("steel");for(let i=0;i<9;i++)k.on(at(-.34+i*.085,0,.0265),()=>k.box(.007,.74,.004,0));for(const s of[-1,1])k.on(at(0,s*.20,.0265),()=>k.box(.74,.016,.005,0))});
  // wires to the wheel and the meters
  k.use("copper").pipe(curve([[CX+.36,-.30,.86],[CX+.55,-.42,.55],[DX,DY+.12,.18],[DX,DY+.06,.10]],8),.010,7);k.pipe(curve([[CX+.38,.26,.88],[CX+.68,.30,.5],[MX-.32,.18,.16],[MX-.12,MY,.22]],8),.010,7);
  k.use("green").on(at(DX,DY,0),()=>k.box(.36,.20,.12,.014));k.use("steel").rod([DX,DY,.1],[DX,DY,.42],.022);dial(k,DX,DY-.02,.56,.19,11);
  // the Ferris wheel: a frame on both sides, the motor at its foot
  k.use("dark").on(at(MX,MY,0),()=>k.box(.98,.56,.05,.012));k.use("green");for(const s of[-1,1]){for(const d of[-1,1])k.bar([MX+d*.30,MY+s*.18,.05],[MX,MY+s*.18,MZ+.02],.045,.028,.006);k.on(at(MX,MY+s*.18,MZ-.03),()=>k.box(.10,.034,.07,.008))}k.use("iron").on(at(MX+.02,MY-.02,.05),()=>k.box(.20,.13,.14,.02));k.use("copper").on(chain(at(MX+.02,MY-.095,.12),rx(PI/2)),()=>k.ring(.022,.050,.02,{n:20}));
  // node 1: the wheel; node 2: the upper layer
  k.use("cream",1);for(const s of[-1,1])k.on(chain(at(0,s*.085,0),rx(PI/2)),()=>k.wheel(WR,{w:.018,t:.022,spokes:8,hub:.05,sw:.010,n:56}));k.use("brass",1);for(let i=0;i<8;i++){const a=i*PI/4;k.rod([WR*Math.cos(a),-.10,WR*Math.sin(a)],[WR*Math.cos(a),.10,WR*Math.sin(a)],.010)}k.rod([0,-.17,0],[0,.17,0],.022);
  k.use("blue",2).on(at(0,0,0),()=>k.box(.76,.76,.030,.004));k.use("brass");for(const s of[-1,1])k.on(at(0,s*.388,.002),()=>k.box(.76,.022,.030,.003));k.use("steel");for(let i=0;i<7;i++)k.on(at(-.33+i*.11,0,.0305),()=>k.box(.006,.74,.004,0));
}
// ---------- the colour of a layer: the visible light above its wavelength goes through it and comes back from below. Three broad eyes, red, green and blue, look at the light of the sun
const EYES=[[602,38],[549,42],[450,24]],FULL=EYES.map(([m,s])=>{let q=0;for(let l=385;l<775;l+=10)q+=light(l)*Math.exp(-.5*((l-m)/s)**2);return q});
export const colour=eV=>{const g=NM/eV;return EYES.map(([m,s],i)=>{let q=0;for(let l=385;l<775;l+=10)if(l>g-6)q+=light(l)*Math.exp(-.5*((l-m)/s)**2)*Math.min(1,(l-g+6)/12);return q/FULL[i]})};
const Q=seeds(60,4);
export const state=()=>({n:0,t:0});
export function run(rig,M,S,dt){
  const L=fresh(rig.live);M.t+=dt;rig.t=M.t;rig.glow(0,1,.93,.78,3.2);const low=colour(S.a1||S.a),up=colour(S.b1||S.b),lid=S.lid||0;
  rig.dye("red",.018+.62*low[0],.020+.60*low[1],.034+.62*low[2]);rig.dye("blue",.030+.66*up[0],.024+.62*up[1],.030+.60*up[2]);
  rig.node(2,chain(aim,at((1-lid)*.05,(1-lid)*.9,.085+(1-lid)*.75),rx((1-lid)*.5),size(lid>.01?1:.001)));rig.node(1,chain(at(MX,MY,MZ),ry(S.spin||0)));
  // the gondolas hang down wherever the wheel is; each second one is of another colour
  for(let i=0;i<8;i++){const a=i*PI/4-(S.spin||0),x=MX+WR*Math.cos(a),z=MZ+WR*Math.sin(a),w=.10*Math.sin(M.t*1.7+i)*Math.min(1,.2+(S.P||0)*2);L.on(chain(at(x,MY,z),ry(w)),()=>{L.use(i%2?"cream":"copper",0).on(at(0,0,-.135),()=>L.box(.115,.135,.055,.010));L.use("steel");for(const s of[-1,1])L.bar([s*.045,0,-.085],[0,0,.0],.006,.006,0);L.use(i%2?"copper":"cream").on(at(0,0,-.048),()=>L.box(.125,.145,.012,.004))})}
  // the beam: a cone of haze, brighter dust in it
  rig.mist=[1,.95,.80,.17];const dx=CX-LX,dz=CZ-LZ,l=Math.hypot(dx,dz),a=Math.atan2(dx,dz);L.use("steam",0).on(chain(at(LX,0,LZ),ry(a)),()=>L.lathe([[.15,.25],[.33,l-.06]],30));
  const D=[];for(let i=0;i<60;i++){const q=Q[i],g=(q[0]+M.t*(.05+.05*q[1]))%1,z=.28+(l-.36)*g,r=(.13+.17*g)*Math.sqrt(q[2]),w=6.28*q[3]+M.t*.2;const px=r*Math.cos(w),py=r*Math.sin(w);D.push({x:LX+Math.cos(a)*px+Math.sin(a)*z,y:py,z:LZ-Math.sin(a)*px+Math.cos(a)*z,s:.008+.006*q[1],a:.55*Math.sin(PI*g),b:.9,c:.9,k:3})}
  D.push({x:LX+dx/l*.26,y:0,z:LZ+dz/l*.26,s:.42,a:.55,b:1,c:.9,k:3});rig.dots=D;
  M.n+=((S.o.share/LIMITS[1])-M.n)*Math.min(1,dt*5);hand(L,DX,DY-.02,.56,.19,-2.2+4.4*clamp(M.n,0,1));
}
/* made by a program from /assets/js/game/lab/m-sun.js, sha256 b363e0abacf2b7c4 */
