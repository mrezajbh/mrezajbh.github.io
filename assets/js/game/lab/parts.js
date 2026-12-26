// Parts that several machines of the laboratory share: the bench, a dial with its hand, bolts, a cut wall. Units as in rig.js.
import {at,rx,rz,chain,along,circle} from "./rig.js";
const PI=Math.PI;
export const bench=k=>{k.use("bench",0).on(at(0,0,-.16),()=>k.box(6.4,2.6,.16,.02));k.use("dark").on(at(0,-1.16,-.42),()=>k.box(6.2,.10,.27,.01))};
// what moves is built anew for every picture
export const fresh=L=>{L.v.length=L.i.length=L.j.length=0;L.count=0;L.m=[1,0,0,0,0,1,0,0,0,0,1,0];return L};
// something turned on a lathe that lies along x, from x0 to x1; half: 1 = only the half away from the viewer, -1 = only the half towards the viewer
export const lying=(k,x0,x1,y,z,P,n=40,half=0)=>k.on(along([x0,y,z],[x1,y,z]),()=>k.lathe(P,n,half<0?PI:0,half>0?PI:2*PI));
// a dial that looks at the viewer: ring of brass, white face, marks; its hand is drawn by hand()
export function dial(k,x,y,z,r,marks=9,from=-2.2,to=2.2){k.on(chain(at(x,y,z),rx(PI/2)),()=>{k.use("brass").ring(r*.86,r,r*.34,{n:40});k.use("white").on(at(0,0,r*.05),()=>k.cyl(r*.88,r*.06,{n:36,b:.001}));k.use("black");for(let i=0;i<marks;i++){const a=PI/2-(from+(to-from)*i/(marks-1));k.on(chain(rz(a),at(r*.70,0,r*.11)),()=>k.box(r*(i%2?.09:.16),r*.035,r*.012,0))}})}
export function hand(L,x,y,z,r,a,mat="red"){L.use(mat,0);const s=Math.sin(a),c=Math.cos(a);L.bar([x-s*r*.2,y-r*.16,z-c*r*.2],[x+s*r*.72,y-r*.16,z+c*r*.72],r*.06,r*.02,0);L.use("brass").on(chain(at(x,y-r*.12,z),rx(PI/2)),()=>L.cyl(r*.08,r*.08,{n:12}))}
// n bolts on a circle in a plane across x
export const bolts=(k,x,y,z,r,n,s=.018,d=1)=>{for(let i=0;i<n;i++){const a=2*PI*(i+.5)/n;k.rod([x,y+r*Math.cos(a),z+r*Math.sin(a)],[x+d*s*1.1,y+r*Math.cos(a),z+r*Math.sin(a)],s*.62)}};
export const seeds=(n,m=4)=>{let r=987654321;return Array.from({length:n},()=>Array.from({length:m},()=>(r=(r*1103515245+12345)&0x7fffffff)/0x7fffffff))};
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),soft=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export{circle};
