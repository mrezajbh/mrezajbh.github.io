import{$D,$P,$Z}from"../i18n.js";// Living figures: a place of the page that shows a person of the game (cast.js, class g-act) gets the moving figure of that person (actor.js) as soon as it is there. Until then, and where
// the browser cannot draw it or the visitor asks for less motion, the picture stays. Nothing is loaded before a place is in view.
import * as A from "./actor.js";
import {mine} from "./cast.js";
// the same cameras as those of the pictures, so nothing jumps when the figure takes the place of its picture
const VIEW={bust:{z:-.17,half:1.898,el:5,az:-17,d:17.4},full:{z:-1.78,half:3.513,el:7,az:-17,d:32.2},group:{z:-2.02,half:3.30,el:6,az:0},wide:{z:-1.93,half:3.39,el:6,az:0}};
// where the persons of a group stand: x, y (towards the viewer below zero), turn
const STAND=[[[0,0,0]],[[-1.5,0,10],[1.5,0,-10]],[[-3,.5,14],[0,-.4,0],[3,.5,-14]],[[-3.95,.7,14],[-1.30,-.9,4],[1.45,.2,-5],[4.05,.8,-14]],[[-4.65,.4,16],[-2.30,1.5,8],[0,-1,0],[2.35,.9,-6],[4.70,.4,-16]]];
let on=()=>false,calm=()=>false,raf=0,wait=0,last=0,odd=0,seen=0,px=0,py=0,top=null;const places=new Map,persons=new Map;
const who=n=>n==="you"?"you"+(mine()+1):n,show=e=>{const r=e.getBoundingClientRect();return r.width>7&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth?r:null};
// The figures may not slow the page down. When the page draws fewer than 40 pictures a second, they stand still for a moment, and the clock shows whether it was them. If so, they are drawn
// with fewer pixels and less often (levels 1 and 2), and in the end the pictures take their place again (level 3). For tests, localStorage "game1-act" = "1" keeps them at level 0.
const SHARP=[2.5,1.6,1];let level=0,n1=0,sum=0,pass=3,busy=0,test=false,quiet=0,fixed=false;try{fixed=localStorage.getItem("game1-act")==="1"}catch{}
function meter(ms,t){
  if(fixed||level>2)return;if(pass>0){pass--;return}n1++;sum+=ms;const a=sum/n1;
  if(!test){if(n1<6||n1<24&&sum<700)return;n1=sum=0;if(a<25||t<quiet)return;busy=a;test=true;pass=2;return}
  if(n1<4||n1<14&&sum<400)return;n1=sum=0;test=false;pass=4;const cost=busy-a;if(cost>30)level=3;else if(cost>6)level++;else quiet=t+15000;if(level>2)look(top);
}
// o: on() says whether living figures are wanted, calm() whether everything stands still
export function start(root,o){
  top=root;on=()=>level<3&&o.on();calm=o.calm;let q=0;const ask=()=>{q||=requestAnimationFrame(()=>{q=0;look(root)})};new MutationObserver(ask).observe(root,{childList:true,subtree:true});
  const at=e=>{px=e.clientX;py=e.clientY;seen=performance.now()+(e.pointerType==="touch"?2600:4200)};addEventListener("pointermove",at,{passive:true});addEventListener("pointerdown",at,{passive:true});addEventListener("scroll",ask,{passive:true});ask();
}
function look(root){
  if(!on()){for(const[e,p]of places){p.c?.remove();e.classList.remove("on")}places.clear();return}
  for(const e of root.querySelectorAll(".g-act")){const names=(innerWidth>759&&e.dataset.wide||e.dataset.act).split(",").map(who).join();const p=places.get(e);if(p){if(p.names!==names)add(e,names,p);continue}if(show(e))add(e,names)}
  if(places.size&&!raf)raf=requestAnimationFrame(tick);
}
async function add(e,names,old){
  const p=old||{e,c:null,P:null};p.names=names;places.set(e,p);if(!A.can())return;
  try{
    const l=names.split(","),H=await Promise.all(l.map(A.figure));if(p.names!==names||!places.has(e))return;const S=STAND[l.length-1],m=e.dataset.mood||"calm",tag=e.dataset.key||(l.length>1?"group":l[0]);
    // the same person in a new place goes on with what they were doing
    p.P=l.map((n,i)=>{const k=tag+":"+n;let q=persons.get(k);if(!q){q=new A.Person(H[i],{mood:m});persons.set(k,q)}else q.feel(m);[q.x,q.y,q.yaw]=S[i];q.look=[0,0];q.key=k;return q});
    if(old&&p.c)for(const q of p.P)if(q.H.name.startsWith("you")){q.feel("glad",1900);q.hop()}
    if(e.dataset.say){p.P[0].talk(+e.dataset.say);delete e.dataset.say}
    if(!p.c){p.c=document.createElement("canvas");p.c.className="g-acv";e.append($Z($D(p.c)));p.c.addEventListener("click",x=>poke(p,x))}if(!raf)raf=requestAnimationFrame(tick);
  }catch(x){places.set(e,{e,names})}
}
// a tap on a figure: it is glad for a moment
function poke(p,x){const r=p.c.getBoundingClientRect(),u=(x.clientX-r.left)/r.width,q=p.P[p.P.length===1?0:Math.min(p.P.length-1,Math.floor(u*p.P.length))];q.feel("glad",1700);q.talk(700);q.hop()}
// speaks; false when the figure is not there (yet), then the picture moves its mouth
export function say(e,ms){const h=e?.closest?.(".g-act"),p=places.get(h);if(h&&!p?.P)h.dataset.say=ms;if(!p?.P||!h.classList.contains("on"))return false;p.P[0].talk(ms);return true}
export function feel(e,m,ms){const p=places.get(e?.closest?.(".g-act")||e);if(!p)return false;if(!ms)p.e.dataset.mood=m;for(const q of p.P||[])q.feel(m,ms);return !!p.P}
export const person=(k,n)=>persons.get(k+":"+who(n));
function tick(t){
  raf=0;const gap=t-last,dt=Math.min(.1,Math.max(0,gap)/1000);last=t;let n=0;const skip=test||level>0&&(odd=(odd+1)%(level+1))>0;
  for(const[e,p]of places){
    if(!e.isConnected){places.delete(e);continue}if(!p.c)continue;const r=show(p.c);if(!r)continue;n++;
    const V=VIEW[p.P?.length>4?"wide":e.dataset.view]||VIEW.bust,k=Math.min(devicePixelRatio||1,SHARP[level]||1),w=Math.round(r.width*k),h=Math.round(r.height*k);if(p.c.width!==w||p.c.height!==h){p.c.width=w;p.c.height=h}
    const u=2*V.half/r.height,m=t<seen;for(const q of p.P){const x=r.left+r.width/2+q.x*Math.cos(V.az*Math.PI/180)/u,y=r.top+r.height/2+V.z/u;q.lookTo=m?[Math.max(-34,Math.min(34,(px-x)*.16))-V.az*.4,Math.max(-16,Math.min(16,(y-py)*.09))]:[-V.az*.45,0];q.run(dt,calm())}
    if(skip&&e.classList.contains("on"))continue;if(!A.draw(p.c,p.P,V,calm())){e.classList.remove("on");continue}if(!e.classList.contains("on"))e.classList.add("on");
  }
  if(n&&gap<400)meter(gap,t);if(!places.size)return;if(n)raf=requestAnimationFrame(tick);else{clearTimeout(wait);wait=setTimeout(()=>{if(!raf)raf=requestAnimationFrame(tick)},300)}
}
/* made by a program from /assets/js/game/act.js, sha256 14b7fa4036183188 */
