import{$D,$P,$Z}from"../i18n.js";// The still map, for browsers that cannot draw the 3D map: one picture of Denmark with small pictures of towns and plants on it. Same calls as the 3D map (stage.js).
import {G} from "./data.js";
import * as E from "./engine.js";
import {MAP} from "../../../../assets/js/game/map.js";
import {ageOf} from "./look.js";
const {A,KINDS,NK}=E,SLOT={coal:0,woodst:1,gasst:2,oilst:3,electro:4,battery:5,h2st:6,efuel:7,ammonia:8,capture:9,dac:10,turbine:11,watermill:12,windmill:13,biogas:14,sun:15,wind:16,forest:18,nuclear:1,abroad:5,solheat:8,geo:9,soec:4,char:14,wet:18,arc:3,pyro:7,split:10};
const BIG={coal:.05,oilst:.05,gasst:.05,woodst:.05,electro:.05,battery:.05,h2st:.05,efuel:.02,ammonia:.02,capture:5,dac:5,turbine:.001,watermill:.0003,windmill:.001,biogas:.02,sun:.1,wind:.1,sea:.2,forest:60,nuclear:.05,abroad:.2,solheat:.02,geo:.02,soec:.05,char:.02,wet:15,arc:.002,pyro:.02,split:.05};
function cable([x,y,u,v],i){
  const far=G.links[i].indexOf(A-1);if(far===0||far===1){if(!far)[x,y,u,v]=[u,v,x,y];u=MAP.inset[0]+MAP.inset[2]*(x>u-80?.42:.2);v=MAP.inset[1]+MAP.inset[3]+2}
  return`<path data-l="${i}"${far>=0&&far<2?' class="sea"':""} d="M${x},${y-8} Q${(x+u)/2},${(y+v)/2-8-Math.hypot(x-u,y-v)*.09} ${u},${v-(far>=0&&far<2?0:8)}"/>`;
}
export function createFlat(el,o){
  const q=s=>el.querySelector(s);let sel=-1,near=-1,night=!!o.night,z=1,tick=0;
  const base=()=>{const d=night?"n":"";q(".g-map").innerHTML=$Z(`<picture><source type="image/avif" srcset="../assets/img/game/map${d}-1200.avif 1200w, ../assets/img/game/map${d}-2400.avif 2400w" sizes="100vw"><img src="../assets/img/game/map${d}-1200.webp" alt="" width="2400" height="1800" decoding="async"></picture>`);el.classList.toggle("nt",night)};
  el.innerHTML=$Z(`<div class="g-fit"><div class="g-world"><div class="g-map"></div><svg class="g-svg" viewBox="0 0 1000 750" aria-hidden="true"><g class="ar">${MAP.areas.map((a,i)=>`<path data-a="${i}" d="${a.path.map(p=>"M"+p.map((v,j)=>v+(j%2?" ":",")).join("")+"Z").join("")}"/>`).join("")}</g><g class="ln">${MAP.links.map((l,i)=>cable(l,i)).join("")}</g></svg><div class="g-tokens"></div><div class="g-towns">${MAP.areas.map((a,i)=>`<i class="g-town" data-a="${i}" style="left:${a.town[0]/10}%;top:${a.town[1]/7.5}%"></i>`).join("")}</div></div></div>`);
  el.hidden=false;base();const w=q(".g-world");
  w.addEventListener("transitionend",e=>{if(e.target===w&&o.onFrame)o.onFrame(api)});       // the names stand right also when a slow device starts the movement late
  const rel=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},paths=()=>el.querySelectorAll(".ar path");
  el.addEventListener("click",e=>{const p=e.target.closest("[data-a]");o.onPick&&o.onPick(p?+p.dataset.a:-1,...rel(e))});
  el.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"&&o.onHover){const p=e.target.closest("[data-a]");o.onHover(p?+p.dataset.a:-1,...rel(e))}});
  function zoom(){
    if(near<0){w.style.transform="";w.style.setProperty("--z",1);z=1}else{const a=MAP.areas[near],[x0,y0,x1,y1]=a.box,cx=(x0+x1)/2,cy=(y0+y1)/2,cl=(v,m)=>Math.min(0,Math.max(m*(1-z),v));z=Math.max(1.45,Math.min(2.5,.62*1000/(x1-x0+60),.62*750/(y1-y0+60)));w.style.setProperty("--z",z);w.style.transform=`translate(${(cl(500-cx*z,1000)/10).toFixed(2)}%,${(cl(375-cy*z,750)/7.5).toFixed(2)}%) scale(${z.toFixed(3)})`}
    clearInterval(tick);const end=performance.now()+(o.calm?0:680);tick=setInterval(()=>{o.onFrame&&o.onFrame(api);if(performance.now()>end)clearInterval(tick)},30);o.onFrame&&o.onFrame(api);
  }
  const api={flat:true,
    show({s,t,before}){
      const H=[];for(let a=0;a<A;a++){const m=MAP.areas[a],L=[];for(let k=0;k<NK;k++){const n=KINDS[k],c=E.standing(s,k,a,t);if(c<=1e-9)continue;const was=before?E.standing(before,k,a,t):c;L.push([n,c/BIG[n],c>was+1e-9])}L.sort((x,y)=>y[1]-x[1]);const used=new Set();let land=0;
        for(const[n,x,add]of L){const count=n==="sea"?Math.min(m.sea.length,1+Math.floor(Math.log2(1+x))):n==="wind"||n==="forest"?(x>4?2:1):1;for(let i=0;i<count;i++){let p;if(n==="sea")p=m.sea[i];else{if(land>=(sel===a?12:7))break;land++;let j=SLOT[n]+i;for(let q=0;q<m.land.length&&used.has(j);q++)j=(j+1)%m.land.length;used.add(j);p=m.land[j]}if(p)H.push(`<i class="g-tok k-${n}${add?" add":""}${x<.35?" sm":""}" style="left:${p[0]/10}%;top:${p[1]/7.5}%;--i:${KINDS.indexOf(n)}"></i>`)}}}
      q(".g-tokens").innerHTML=$Z($D(H.join("")));const most=Math.max(...E.PEOPLE.map(p=>p[t]));
      el.querySelectorAll(".g-town").forEach((b,a)=>{b.style.setProperty("--a",ageOf(before||s,a));b.style.setProperty("--k",(.8+.5*Math.sqrt(E.PEOPLE[a][t]/most)).toFixed(3))});
      el.querySelectorAll(".ln path").forEach((p,l)=>p.classList.toggle("on",!!s.link[l]));o.onFrame&&o.onFrame(api)},
    // mark: a town is chosen, and the map stays where it is
    mark(i){sel=i;paths().forEach((p,a)=>{p.classList.toggle("on",i===a);p.classList.remove("off")})},
    select(i){sel=near=i;el.querySelectorAll(".ar path").forEach((p,a)=>{p.classList.toggle("on",i===a);p.classList.toggle("off",i>=0&&i!==a)});zoom()},
    home(){sel=near=-1;el.querySelectorAll(".ar path").forEach(p=>p.classList.remove("on","off"));zoom()},visit(i){sel=near=i;zoom()},zoom(){},free(){},swing(){},
    // while a piece is carried: the areas that can have it, the brighter the better (from 2 to 3: a layer of the map, which is stronger), and the one below the hand (or the nearest that can have it, for the sea)
    paint(L){paths().forEach((p,a)=>{const v=L?L[a]:-1;p.classList.toggle("can",v>=0);p.classList.toggle("not",!!L&&v<0);p.style.setProperty("--lv",v>=2?(.12+.76*(v-2)).toFixed(3):(.18+.55*Math.max(0,v)).toFixed(3))})},
    hover(i){paths().forEach((p,a)=>p.classList.toggle("over",a===i))},
    at(px,py,ok){
      const r=el.getBoundingClientRect(),h=document.elementsFromPoint(px+r.left,py+r.top).find(e=>e.matches&&e.matches(".ar path")),i=h?+h.dataset.a:-1;if(i>=0&&(!ok||ok[i]))return{a:i};
      const b=w.getBoundingClientRect(),x=(px+r.left-b.left)/b.width*1000,y=(py+r.top-b.top)/b.height*750;let n=-1,bd=45;
      MAP.areas.forEach((m,a)=>{if(ok&&!ok[a])return;for(const q of[m.town,...m.sea]){const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;n=a}}});return{a:n>=0?n:i}},
    pad(p){for(const k in p)el.style.setProperty("--p"+k,p[k]+"px");o.onFrame&&o.onFrame(api)},night(x){if(x!==night){night=x;base()}},
    town(i,low){const b=el.querySelectorAll(".g-town")[i].getBoundingClientRect(),r=el.getBoundingClientRect();return[b.left+b.width/2-r.left,b.top+b.height*(low?.86:.12)-r.top,true]}};
  return api;
}
/* made by a program from /assets/js/game/flat.js, sha256 c57fca1c7f196cc4 */
