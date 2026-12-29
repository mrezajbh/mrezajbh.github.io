// Ten stacks for hydrogen on two rails, a wind turbine that turns with the wind of the week, and a gasholder whose bell rises with the hydrogen. In the glass above each stack the bubbles rise as
// fast as its current makes gas; the lamp in front is green when it runs, yellow while it warms up, red at the alarm.
import {at,rx,ry,rz,size,chain,curve} from "../../../../../assets/js/game/lab/rig.js";
import {bench,fresh,lying,seeds,clamp} from "../../../../../assets/js/game/lab/parts.js";
import {WEEKBEST} from "./bench.js";
const PI=Math.PI,PLACE=Array.from({length:10},(_,i)=>[-.98+.50*(i%5),i<5?-.42:.34]),GX=-1.86,GY=.02,WX=.62,WY=.98,WZ=2.02;
export const cam={x:-.10,y:0,z:1.12,half:1.42,wide:2.4,d:10.5,az:-16,el:17},box={x:0,y:0,r:2.75,h:2.9};
export function make(k){
  bench(k);
  for(const y of[-.42,.34]){k.use("iron",0);for(const s of[-1,1])k.on(at(.02,y+s*.13,.16),()=>k.box(2.56,.05,.06,.006));for(const x of[-1.1,.02,1.14])k.on(at(x,y,0),()=>k.box(.08,.36,.16,.008));k.use("steel").pipe([[-1.46,y+.22,.80],[1.22,y+.22,.80]],.026,12)}
  // a stack: plates between two heavy ends, held by four rods; above it the glass where gas and water part
  for(const[x,y]of PLACE)k.on(at(x,y,.22),()=>{k.use("green");for(const s of[-1,1])k.on(at(s*.165,0,0),()=>k.box(.045,.34,.40,.010));for(let i=0;i<9;i++){k.use(i%2?"white":"steel").on(at(-.128+i*.032,0,.03),()=>k.box(.024,.29,.34,.003))}k.use("steel");for(const a of[-1,1])for(const z of[.045,.355])k.rod([-.205,a*.145,z],[.205,a*.145,z],.011);
    k.use("glass").on(at(0,.02,.40),()=>k.lathe([[.045,0],[.062,.02],[.062,.27],[.045,.31]],18));k.use("water").on(at(0,.02,.41),()=>k.cyl(.054,.19,{n:16,b:.002}));k.use("brass").on(at(0,.02,.70),()=>k.ring(.018,.055,.03,{n:16}));k.use("steel").pipe(curve([[0,.02,.73],[0,.03,.80],[0,.12,.82],[0,.20,.60]].map(p=>p),6),.012,8);k.use("black").on(at(-.165,-.176,.34),()=>k.box(.034,.012,.034,.002))});
  // pipes to the gasholder: a tank with water and a bell between its guides
  k.use("steel").pipe(curve([[-1.40,-.20,.80],[-1.52,-.18,.80],[-1.60,-.10,.62],[-1.62,-.06,.40]],8),.026,12);k.pipe(curve([[-1.40,.56,.80],[-1.52,.50,.80],[-1.60,.34,.62],[-1.62,.24,.40]],8),.026,12);
  k.use("iron").on(at(GX,GY,0),()=>k.lathe([[.43,0],[.43,.66],[.405,.66],[.405,.04],[0,.04]],44));k.use("water").on(at(GX,GY,.60),()=>k.lathe([[0,0],[.40,0]],36));k.use("brass").on(at(GX,GY,.64),()=>k.ring(.40,.445,.03,{n:44}));k.use("iron");for(let i=0;i<5;i++){const a=PI*.2+2*PI*i/5;k.rod([GX+.46*Math.cos(a),GY+.46*Math.sin(a),0],[GX+.46*Math.cos(a),GY+.46*Math.sin(a),1.74],.016)}k.on(at(GX,GY,1.70),()=>k.ring(.445,.475,.03,{n:44}));
  // the wind turbine
  k.use("white").on(at(WX,WY,0),()=>k.lathe([[.13,0],[.13,.025],[.055,.05],[.032,WZ],[0,WZ]],22));lying(k,WX-.11,WX+.20,WY,WZ+.02,[[0,0],[.045,.008],[.05,.20],[.035,.28],[0,.31]],20);
  k.use("white",1);k.on(ry(-PI/2),()=>k.lathe([[.05,-.02],[.05,.03],[.03,.08],[0,.095]],18));for(let i=0;i<3;i++)k.on(rx(2*PI*i/3),()=>k.on(at(-.02,0,.03),()=>k.on(size(.42,1,1),()=>k.lathe([[.026,0],[.024,.06],[.048,.16],[.034,.40],[.014,.66],[0,.70]],14))));
  // node 2: the bell
  k.use("red",2).lathe([[.385,0],[.385,.56],[.35,.59],[.20,.625],[0,.635]],44);k.use("cream").on(at(0,0,.26),()=>k.ring(.383,.389,.05,{n:44}));k.use("red");for(let i=0;i<5;i++){const a=PI*.2+2*PI*i/5;k.rod([.37*Math.cos(a),.37*Math.sin(a),.54],[.45*Math.cos(a),.45*Math.sin(a),.54],.014)}
}
const B=seeds(120);
export const state=()=>({t:0,a:0,h:0,on:Array(10).fill(0),y:-.32});
export function run(rig,M,S,dt){
  fresh(rig.live);M.t+=dt;rig.t=M.t;M.a+=(.4+7*Math.sqrt(S.w))*dt*(S.w>.02?1:.15);rig.node(1,chain(at(WX-.13,WY,WZ+.02),rz(-.0),rx(M.a)));const bob=clamp(S.h2/WEEKBEST.h2,0,1);M.h+=(bob-M.h)*Math.min(1,dt*3);rig.node(2,at(GX,GY,.10+1.0*M.h));
  const D=[];for(let i=0;i<10;i++){const[x,y]=PLACE[i],run=S.run?i<S.on.length:i<S.n,cold=S.run&&run&&S.on[i]>0,l=S.run?Math.min(1,S.load||0):.45;M.on[i]+=((run&&!cold?l:0)-M.on[i])*Math.min(1,dt*6);const n=Math.round(12*M.on[i]+(M.on[i]>.03?1:0));
    for(let j=0;j<n;j++){const q=B[(i*12+j)%120],w=(q[0]+M.t*(.8+.5*q[1]))%1,b=6.283*q[2];D.push({x:x+.040*q[3]*Math.cos(b),y:y+.02+.040*q[3]*Math.sin(b)-.02,z:.64+.18*w,s:.007+.007*q[1]*(1+w),a:.95,k:2})}
    const al=S.alarm>0,lx=x-.165,ly=y-.19,lz=.58;if(al||run){D.push({x:lx,y:ly,z:lz,s:al?.10:.075,a:al?1.3*(.5+.5*Math.sin(M.t*18)):.95,b:al?-.6:cold?.9:-.9,c:0,k:al?3:cold?3:4})}}
  rig.dots=D;
}
/* made by a program from /assets/js/game/lab/m-cells.js, sha256 23a72c5dfd348db1 */
