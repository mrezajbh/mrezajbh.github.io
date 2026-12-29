// The technology tree: every technology stands at the decade from which pioneers can have it, and the line below it ends where everybody has it.
// What a technology needs, what it leads to and which pieces it opens is read from the rules (engine.js); nothing is added here. Loaded when the window is opened.
import * as E from "./engine.js";
import * as B from "./pieces.js";
import * as W from "./names.js";
import * as H from "./how.js";
import {ic} from "./icons.js";
import {esc} from "./fmt.js";
import {listing} from "./join.js";
import {pic,short} from "./dock.js";
import {g,N,K,KINDS,TECH,TI,REQ} from "./state.js";
const year=t=>1850+10*t;
export const LANES=[["Fuels and steam","work",["steam","coal","oil","gas"]],["Power","power",["power","wind","cable","nuclear","hvdc","sun","sea","battery"]],["Homes","homes",["net","hp","ins1","ins2","geo","solheat","ins3"]],["Travel and work","travel",["rail","etrain","cars","ecar","ework","elorry"]],["Land","land",["biogas","acid","wet","feed","char"]],["Power-to-X","ptx",["electro","ammonia","ccs","h2st","efuel","dac","soec"]],["Plasma","plasma",["arc","pyro","split"]]];
const ALLP=[...KINDS.map((_,k)=>"k"+k),...["h","w","r","i","f"].flatMap(k=>REQ[k].map((_,v)=>k+v))].map(B.parse),FAR=[...E.PNEED[K.abroad],TI.hvdc];
// the pieces that a technology opens, those that need the least first
export const opens=i=>i===TI.hvdc?[ALLP[K.abroad]]:ALLP.filter(p=>B.wants(p).includes(i)).sort((x,y)=>B.wants(x).length-B.wants(y).length);
// what every one of its pieces needs beside it, and of that only the nearest: wind at sea needs wind turbines, and those need electricity
const all=i=>{const l=(i===TI.hvdc?[FAR]:opens(i).map(B.wants)).map(x=>x.filter(j=>j!==i));return l.length?l[0].filter(j=>l.every(x=>x.includes(j))):[]};
export const needs=i=>{const l=all(i);return l.filter(j=>!l.some(m=>m!==j&&all(m).includes(j)))};
export const leads=i=>TECH.map((_,j)=>j).filter(j=>j!==i&&needs(j).includes(i));
const now=()=>Math.min(N-1,g.S.t),plan=()=>g.phase==="plan"&&!!g.P,known=()=>plan()?g.last.known:E.knows(g.S,now()),name=i=>W.TECHS[TECH[i][0]];
const state=(i,k=known())=>plan()&&g.P.pio===i?"mine":k[i]?"known":E.pioneers(g.S,now()).includes(i)?"can":"later";
// ---------- where each technology stands: its lane, and in the lane the first row that is free from its first decade to the end of its line
const HIGH=34,ROW=41,HEAD=25,TOP=29;
function layout(D,wide){
  const c=document.createElement("canvas").getContext("2d");c.font=`600 13.5px ${getComputedStyle(document.body).fontFamily}`;const at=[],bands=[];let y=TOP;
  for(const[n,icon,ids]of LANES){const rows=[],y0=y;y+=HEAD;for(const i of ids.map(x=>TI[x]).sort((a,b)=>TECH[a][1]-TECH[b][1])){const[,a,b]=TECH[i],w=Math.ceil(c.measureText(name(i)).width)+83,x=a*D+4;let r=rows.findIndex(e=>e<=x);if(r<0)r=rows.push(0)-1;rows[r]=Math.max(x+w,b*D+4)+9;at[i]={x,y:y+r*ROW,w}}y+=rows.length*ROW+6;bands.push([n,icon,y0,y-y0])}
  return{at,bands,h:y,w:Math.max(wide,N*D+40,...at.map(p=>p.x+p.w+14))};
}
let sel=-1,L=null,D=58;
// the line from what is needed to what needs it: down (or up) from the first and into the left side of the second
function wire(a,b,cls){
  const p=L.at[a],q=L.at[b],y1=q.y+HIGH/2,down=y1>p.y+HIGH/2,s=down?1:-1,r=9;
  if(q.x-p.x<36){const x=Math.min(p.x,q.x)-9,y0=p.y+HIGH/2;return`<path class="${cls}" d="M${p.x} ${y0}H${x+r}Q${x} ${y0} ${x} ${y0+s*r}V${y1-s*r}Q${x} ${y1} ${x+r} ${y1}H${q.x}"/>`}
  const x=p.x+20,y0=down?p.y+HIGH:p.y;return Math.abs(y1-(p.y+HIGH/2))<4?`<path class="${cls}" d="M${p.x+p.w} ${y1}H${q.x}"/>`:`<path class="${cls}" d="M${x} ${y0}V${y1-s*r}Q${x} ${y1} ${x+r} ${y1}H${q.x}"/>`;
}
const SAY={mine:"your pioneer of this decade",known:/*t*/"known",can:"pioneers can have it now",later:"not yet"},TAKE="Take it to the map";
const node=(i,k)=>{const p=L.at[i],[,a,b]=TECH[i],s=state(i,k);return`<button type="button" class="gt-n ${s}" style="left:${p.x}px;top:${p.y}px;width:${p.w}px;--e:${(b-a)*D}px" data-do="tech" data-v="${i}" data-f="tn${i}" tabindex="${i===sel?0:-1}" aria-pressed="${i===sel}" aria-label="${esc(name(i))}: ${SAY[s]}. For pioneers from the ${year(a)}s, for everyone from the ${year(b)}s">${pic(B.sign(i))}<b>${esc(name(i))}</b>${s==="known"||s==="mine"?ic("check",15):""}</button>`};
const step=i=>`<button type="button" class="gt-c ${state(i)==="later"||state(i)==="can"?"no":""}" data-do="tech" data-v="${i}" data-f="tc${i}">${known()[i]?ic("check",14):""}${esc(name(i))}</button>`;
// what stands below the tree: the technology that was chosen
function detail(i){
  const[id,a,b]=TECH[i],s=state(i),t=now(),k=known(),miss=needs(i).filter(j=>!k[j]),O=opens(i),lead=leads(i),free=p=>k[i]&&plan()&&g.view==="map"&&B.known(p);
  const when=s==="mine"?`Your pioneer of the ${year(t)}s.`:s==="known"?t<b?`Your pioneers brought it. Everybody has it from the ${year(b)}s.`:`Everybody has it since the ${year(b)}s.${g.S.pio[i]?" Here pioneers brought it earlier.":""}`:s==="can"?`Pioneers can have it now, everybody from the ${year(b)}s.`:`Pioneers can have it from the ${year(a)}s, everybody from the ${year(b)}s.`;
  return`<div class="gt-a"><h3>${esc(name(i))}</h3><p>${when}${miss.length&&s!=="known"&&s!=="later"?(l=>miss.length>1?` It opens nothing before ${l} are there.`:` It opens nothing before ${l} is there.`)(listing(miss.map(j=>esc(name(j).replace(/^(?!CO)./,c=>c.toLowerCase()))),"&")):""}</p><div class="r">${plan()&&(s==="can"||s==="mine")?`<button type="button" class="${s==="can"?"btn":"g-b"}" data-do="pioneer" data-v="${i}" data-f="tpio">${s==="can"?`Make it the pioneer of the ${year(t)}s`:"Take it back"}</button>`:""}<button type="button" class="g-b" data-do="how" data-v="${H.TEC[id]}" data-f="thow">How it works</button>${H.TRY[id]?`<button type="button" class="g-b" data-do="lab" data-v="${H.TRY[id]}" data-f="tlab">Do the experiment</button>`:""}</div></div>
<div class="gt-l">${needs(i).length?`<p><span class="nd">Its pieces also need</span>${needs(i).map(step).join("")}</p>`:'<p><span class="nd">Its pieces also need</span><i>nothing else</i></p>'}${lead.length?`<p><span class="ld">Needed for</span>${lead.slice(0,lead.length>5?4:5).map(step).join("")}${lead.length>5?`<i>and ${lead.length-4} more</i>`:""}</p>`:""}</div>
<div class="gt-o"><p>What it opens${O.length>4?`: ${O.length} pieces, among them`:""}</p><div>${O.slice(0,4).map(p=>`<${free(p)?`button type="button" data-do="fetch" data-v="${p.id}" data-f="tf${p.id}" title="${TAKE}"`:"span"} class="gt-p">${pic(p)}<b>${esc(short(p))}</b></${free(p)?"button":"span"}>`).join("")}</div></div>`;
}
export function tree(i=sel){
  const wide=innerWidth<760?innerWidth:Math.min(1320,innerWidth-24)-42;D=Math.max(52,Math.floor((wide-250)/17));L=layout(D,wide);const t=now(),k=known(),P=E.pioneers(g.S,t);sel=i>=0?i:plan()&&g.P.pio>=0?g.P.pio:P.length?P[0]:TI.power;
  return`<h2 tabindex="-1" data-f="head">Technology tree</h2><p class="g-hint">Choose one pioneer in each decade. Its technology comes at once, before everybody has it.</p>
<ul class="gt-k"><li class="can">Pioneers can have it now</li><li class="known">${ic("check",14)}Known</li><li class="later">Later</li><li class="line">From the first pioneers until everybody has it</li><li><a href="game.html#technologies" target="_blank" rel="noopener">Years and sources</a></li></ul>
<div class="gt-w"><div class="gt-t" role="group" aria-label="${k.filter(Boolean).length} of ${TECH.length} technologies are known in the ${year(t)}s" style="width:${L.w}px;height:${L.h}px;--d:${D}px">${L.bands.map(([n,icon,y,h])=>`<div class="gt-b" style="top:${y}px;height:${h}px"><span>${ic(icon,17)}${n}</span></div>`).join("")}<div class="gt-x">${Array.from({length:N+1},(_,j)=>`<i style="left:${j*D}px"${j%5?"":' class="y"'}>${j%5?"":year(j)}</i>`).join("")}<b style="left:${t*D}px">${year(t)}s</b></div><div class="gt-now" style="left:${t*D}px"></div><svg width="${L.w}" height="${L.h}" aria-hidden="true"></svg>${LANES.map(([n,,ids])=>`<div role="group" aria-label="${n}">${ids.map(x=>TI[x]).sort((a,b)=>TECH[a][1]-TECH[b][1]).map(i=>node(i,k)).join("")}</div>`).join("")}</div></div><div class="gt-d" role="status">${detail(sel)}</div>`;
}
const wires=e=>{e.querySelector(".gt-t>svg").innerHTML=needs(sel).map(j=>wire(j,sel,"nd")).join("")+leads(sel).map(j=>wire(sel,j,"ld")).join("");const up=new Set(needs(sel)),dn=new Set(leads(sel));for(const b of e.querySelectorAll(".gt-n")){const i=+b.dataset.v;b.classList.toggle("nd",up.has(i));b.classList.toggle("ld",dn.has(i));b.setAttribute("aria-pressed",i===sel);b.tabIndex=i===sel?0:-1}};
// the chosen one comes into view; first: the window was just opened, so the present decade stands in the middle
function look(e,first){const w=e.querySelector(".gt-w"),p=L.at[sel],x=p.x+p.w/2,y=p.y;if(first){w.scrollLeft=Math.max(p.x+p.w+12-w.clientWidth,Math.min(p.x-12,now()*D-w.clientWidth*.55));w.scrollTop=y-w.clientHeight*.5;return}const l=w.scrollLeft,o=w.scrollTop;w.scrollTo({left:p.x-16<l||p.x+p.w+16>l+w.clientWidth?x-w.clientWidth/2:l,top:y-34<o||y+ROW>o+w.clientHeight?y-w.clientHeight/2:o,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
export function mount(e,again){
  wires(e);const w=e.querySelector(".gt-w");if(again){w.scrollLeft=again[0];w.scrollTop=again[1]}else look(e,true);
  // arrow keys: to the next one in time (left, right) or to the nearest one above or below
  w.addEventListener("keydown",k=>{const b=k.target.closest(".gt-n"),d={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[k.key];if(!b||!d)return;k.preventDefault();k.stopPropagation();const p=L.at[+b.dataset.v];let n=-1,m=1e9;L.at.forEach((q,i)=>{const dx=(q.x-p.x)*d[0],dy=(q.y-p.y)*d[1];if(d[0]?dx<=0||Math.abs(q.y-p.y)>ROW*2.5:dy<=0)return;const v=d[0]?dx+3*Math.abs(q.y-p.y):dy*3+Math.abs(q.x-p.x);if(v<m){m=v;n=i}});if(n>=0){pick(e,n);e.querySelector(`[data-f="tn${n}"]`).focus({preventScroll:true})}});
}
export function pick(e,i){sel=i;wires(e);e.querySelector(".gt-d").innerHTML=detail(i);look(e)}
export const chosen=()=>sel;
