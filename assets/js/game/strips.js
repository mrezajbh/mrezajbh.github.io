// Strips: how far a choice went, one square for each decade. The game puts them under the map when it is over; the page "What the games teach"
// has its own in the HTML and takes the notes from here.
import {listing} from "./join.js";
const YEARS=Array.from({length:20},(_,t)=>1850+10*t),full=k=>k==="store"?1.5:1;
const ROWS=[["Homes",[["net","District heating"],["hp","Heat pumps, own or in the network","Heat pumps"],["ins","Heat saved by insulation"]]],
 ["Work",[["motor","Electric motors for all work"],["clean","Factory heat from power or wood"]]],
 ["Travel",[["rail","Electric trains"],["ecar","Electric cars"],["lorry","Electric lorries"]]],
 ["Farms",[["farm","Clean slurry, better feed, careful fields","Clean slurry"],["half","Half the animals"]]],
 ["Power",[["fire","From coal, oil and gas"],["nuke","From reactors","Reactors"],["land","From wind on land","Wind on land"],["sea","From wind at sea","Wind at sea"],["sun","From the sun","The sun"]]],
 ["Power-to-X",[["nh3","Green ammonia for fertiliser and ships"],["efuel","E-fuels for ships, planes and machines","E-fuels for ships"]]],
 ["CO₂ taken out",[["trees","New forest, on the land left for it","New forest"],["wet","Peat soils made wet again"],["char","Straw turned into biochar"],["store","CO₂ into the ground, full = 1.5 tonnes a person","CO₂ into the ground"]]]];
const value=(k,x)=>k==="store"?x.toFixed(1).replace("-","−")+" t a person":Math.round(100*x)+"%";
const strip=(k,v,who)=>`<span class="gl-s" role="img" aria-label="${who}: ${listing(v.map((x,t)=>x===null?"":`${YEARS[t]}s ${value(k,x)}`).filter(Boolean))}" data-k="${k}" data-v="${v.map(x=>x===null?"":+x.toPrecision(3)).join(",")}">${v.map(x=>{if(x===null)return'<i class="n"></i>';const y=x/full(k);return y<.005?"<i></i>":`<i class="q${Math.min(5,Math.floor(y*5-1e-9)+1)}"></i>`}).join("")}</span>`;
const axis=`<span class="gl-x" aria-hidden="true">${[1850,1900,1950,2000].map(y=>`<em>${y}</em>`).join("")}</span>`;
// two games side by side: a and b as {id: [value of the 1850s, ...]}. A row that one of them does not have (games from before the second rules) is left out
export const table=(a,b,A,B)=>`<div class="gl-t"><div class="gl-r hd"><b></b><span>${A}${axis}</span><span>${B}${axis}</span></div>${ROWS.filter(([,L])=>L.some(([k])=>a[k]&&b[k])).map(([g,L])=>`<h3>${g}</h3>${L.filter(([k])=>a[k]&&b[k]).map(([k,t])=>`<div class="gl-r"><b>${t}</b>${strip(k,a[k],A)}${strip(k,b[k],B)}</div>`).join("")}`).join("")}</div>
<p class="gl-key"><span><i></i>none</span>${[20,40,60,80,100].map((v,i)=>`<span><i class="q${i+1}"></i>${i?`${v}%`:`up to ${v}%`}</span>`).join("")}<span><i class="n"></i>not known yet</span></p>`;
// where b was ahead of a: the first decade in which a choice covers half of the need, or half of the power. Game a began in decade t0; there = 0: b had it before
export function ahead(a,b,t0=0){
  const half=(v,k)=>v.findIndex(x=>x!==null&&x/full(k)>=.5),L=[];
  for(const[,rows]of ROWS)for(const[k,t,short]of rows){if(k==="fire"||!a[k]||!b[k])continue;const i=half(b[k],k),j=half(a[k],k),from=Math.max(i,t0);if(i>=0&&(j<0||j>from))L.push({name:short||t,there:i<t0?0:YEARS[i],here:j<0?0:YEARS[j],lag:(j<0?21:j)-from})}
  return L.sort((p,q)=>q.lag-p.lag);
}
// one note for all strips of a page
let tip=null;
export function show(html,x,y){
  if(!tip){if(!html)return;tip=document.createElement("div");tip.className="g-tt gl-tt";document.body.append(tip);addEventListener("scroll",()=>show(""),{passive:true})}
  tip.hidden=!html;if(!html)return;tip.innerHTML=html;const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(6,Math.min(innerWidth-w-6,x-w/2))+"px";tip.style.top=(y-h-14<4?y+18:y-h-14)+"px";
}
export const hide=()=>show("");
export function notes(root=document){
  for(const s of root.querySelectorAll(".gl-s")){
    const v=s.dataset.v.split(","),name=s.closest(".gl-r").querySelector("b").textContent,who=s.getAttribute("aria-label").split(":")[0];
    const on=e=>{const r=s.getBoundingClientRect(),i=Math.floor((e.clientX-r.left)/r.width*20);if(i<0||i>19)return hide();
      show(`<b>${YEARS[i]} to ${YEARS[i]+9}</b><span>${name}: ${v[i]===""?"not known yet":value(s.dataset.k,+v[i])}</span><small>${who}</small>`,r.left+(i+.5)*r.width/20,r.top)};
    s.addEventListener("pointermove",on);s.addEventListener("pointerdown",on);s.addEventListener("pointerleave",hide);
  }
}
