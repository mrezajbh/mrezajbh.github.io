import{$D,$P,$Z}from"../i18n.js";// Strips: how far a choice went, one square for each decade. The game puts them under the map when it is over; the page "What the games teach"
// has its own in the HTML and takes the notes from here.
import {listing} from "./join.js";
const YEARS=Array.from({length:20},(_,t)=>1850+10*t),full=k=>k==="store"?1.5:1;
const ROWS=[["Boliger",[["net","Fjernvarme"],["hp","Varmepumper, egne eller i nettet","Varmepumper"],["ins","Varme sparet ved isolering"]]],
 ["Arbejde",[["motor","Elmotorer til alt arbejde"],["clean","Fabriksvarme fra strøm eller træ"]]],
 ["Rejser",[["rail","Eltog"],["ecar","Elbiler"],["lorry","Ellastbiler"]]],
 ["Landbrug",[["farm","Ren gylle, bedre foder, marker dyrket med omhu","Ren gylle"],["half","Halvdelen af husdyrene"]]],
 ["Strøm",[["fire","Fra kul, olie og gas"],["nuke","Fra reaktorer","Reaktorer"],["land","Fra vind på land","Vind på land"],["sea","Fra vind til havs","Vind til havs"],["sun","Fra solen","Solen"]]],
 ["Power-to-X",[["nh3","Grøn ammoniak til gødning og skibe"],["efuel","E-brændstoffer til skibe, fly og maskiner","E-brændstoffer til skibe"]]],
 ["CO₂ fjernet",[["trees","Ny skov, på den jord, der er tilbage til den","Ny skov"],["wet","Tørvejorde gjort våde igen"],["char","Halm lavet til biokul"],["store","CO₂ ned i jorden, fuldt = 1,5 ton pr. person","CO₂ ned i jorden"]]]];
const value=(k,x)=>k==="store"?`${$D(x.toFixed(1).replace("-","−"))} t pr. person`:Math.round(100*x)+"%";
const strip=(k,v,who)=>`<span class="gl-s" role="img" aria-label="${who}: ${listing(v.map((x,t)=>x===null?"":`${$D(YEARS[t])}'erne ${$D(value(k,x))}`).filter(Boolean))}" data-k="${k}" data-v="${v.map(x=>x===null?"":+x.toPrecision(3)).join(",")}">${v.map(x=>{if(x===null)return'<i class="n"></i>';const y=x/full(k);return y<.005?"<i></i>":`<i class="q${Math.min(5,Math.floor(y*5-1e-9)+1)}"></i>`}).join("")}</span>`;
const axis=`<span class="gl-x" aria-hidden="true">${[1850,1900,1950,2000].map(y=>`<em>${$D(y)}</em>`).join("")}</span>`;
// two games side by side: a and b as {id: [value of the 1850s, ...]}. A row that one of them does not have (games from before the second rules) is left out
export const table=(a,b,A,B)=>`<div class="gl-t"><div class="gl-r hd"><b></b><span>${$D(A)}${$D(axis)}</span><span>${$D(B)}${$D(axis)}</span></div>${ROWS.filter(([,L])=>L.some(([k])=>a[k]&&b[k])).map(([g,L])=>`<h3>${$D(g)}</h3>${L.filter(([k])=>a[k]&&b[k]).map(([k,t])=>`<div class="gl-r"><b>${$D(t)}</b>${$D(strip(k,a[k],A))}${$D(strip(k,b[k],B))}</div>`).join("")}`).join("")}</div>
<p class="gl-key"><span><i></i>ingen</span>${[20,40,60,80,100].map((v,i)=>`<span><i class="q${i+1}"></i>${i?`${$D(v)}%`:`op til ${$D(v)}%`}</span>`).join("")}<span><i class="n"></i>endnu ikke kendt</span></p>`;
// where b was ahead of a: the first decade in which a choice covers half of the need, or half of the power. Game a began in decade t0; there = 0: b had it before
export function ahead(a,b,t0=0){
  const half=(v,k)=>v.findIndex(x=>x!==null&&x/full(k)>=.5),L=[];
  for(const[,rows]of ROWS)for(const[k,t,short]of rows){if(k==="fire"||!a[k]||!b[k])continue;const i=half(b[k],k),j=half(a[k],k),from=Math.max(i,t0);if(i>=0&&(j<0||j>from))L.push({name:short||t,there:i<t0?0:YEARS[i],here:j<0?0:YEARS[j],lag:(j<0?21:j)-from})}
  return L.sort((p,q)=>q.lag-p.lag);
}
// one note for all strips of a page
let tip=null;
export function show(html,x,y){
  if(!tip){if(!html)return;tip=document.createElement("div");tip.className="g-tt gl-tt";document.body.append($Z($D(tip)));addEventListener("scroll",()=>show(""),{passive:true})}
  tip.hidden=!html;if(!html)return;tip.innerHTML=$Z($D(html));const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(6,Math.min(innerWidth-w-6,x-w/2))+"px";tip.style.top=(y-h-14<4?y+18:y-h-14)+"px";
}
export const hide=()=>show("");
export function notes(root=document){
  for(const s of root.querySelectorAll(".gl-s")){
    const v=s.dataset.v.split(","),name=s.closest(".gl-r").querySelector("b").textContent,who=s.getAttribute("aria-label").split(":")[0];
    const on=e=>{const r=s.getBoundingClientRect(),i=Math.floor((e.clientX-r.left)/r.width*20);if(i<0||i>19)return hide();
      show(`<b>${$D(YEARS[i])} til ${$D(YEARS[i]+9)}</b><span>${$D(name)}: ${v[i]===""?"endnu ikke kendt":$D(value(s.dataset.k,+v[i]))}</span><small>${$D(who)}</small>`,r.left+(i+.5)*r.width/20,r.top)};
    s.addEventListener("pointermove",on);s.addEventListener("pointerdown",on);s.addEventListener("pointerleave",hide);
  }
}
/* made by a program from /assets/js/game/strips.js, sha256 1e0085966725905d */
