// The page "What the games teach": notes on hover for the strips and planes, the chart of the best game, and the games of the visitors.
// The numbers are in assets/data/game-lessons.json (computer players) and assets/data/game-players.json (visitors, written once a day).
import {columns} from "./charts.js";
const q=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>[...e.querySelectorAll(s)],get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.json()});
const n=x=>x.toLocaleString("en-US"),f1=(x,k=1)=>x.toFixed(k).replace("-","−"),mt=x=>Math.abs(x)<.05?"0":f1(x);
let lessons=null;const data=()=>lessons=lessons||get("assets/data/game-lessons.json");

// ---------- one note for all strips and planes
const tip=document.createElement("div");tip.className="g-tt gl-tt";tip.hidden=true;document.body.append(tip);
const show=(html,x,y)=>{if(!html){tip.hidden=true;return}tip.innerHTML=html;tip.hidden=false;const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(6,Math.min(innerWidth-w-6,x-w/2))+"px";tip.style.top=(y-h-14<4?y+18:y-h-14)+"px"};
const hide=()=>show("");addEventListener("scroll",hide,{passive:true});
for(const s of all(".gl-s")){
  const v=s.dataset.v.split(","),name=s.closest(".gl-r").querySelector("b").textContent,who=s.getAttribute("aria-label").split(":")[0];
  const on=e=>{const r=s.getBoundingClientRect(),i=Math.floor((e.clientX-r.left)/r.width*20);if(i<0||i>19)return hide();
    show(`<b>${1850+10*i} to ${1859+10*i}</b><span>${name}: ${v[i]===""?"not known yet":s.dataset.k==="store"?f1(+v[i])+" t a person":Math.round(100*v[i])+"%"}</span><small>${who}</small>`,r.left+(i+.5)*r.width/20,r.top)};
  s.addEventListener("pointermove",on);s.addEventListener("pointerdown",on);s.addEventListener("pointerleave",hide);
}
for(const f of all(".gl-p")){
  const svg=q("svg",f);let cells=null;
  svg.addEventListener("pointerenter",async()=>{if(cells)return;const P=(await data()).full.plane;cells={P,m:new Map(P[f.dataset.p].map(([x,y,c])=>[x+","+y,c]))}});
  const on=e=>{if(!cells)return;const r=svg.getBoundingClientRect(),k=400/r.width,x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k,{x:X,y:Y}=cells.P,i=Math.floor((x-42)/350*X.n),j=Math.floor((292-y)/280*Y.n),c=cells.m.get(i+","+j);
    if(!c)return hide();const a=100*(X.from+i*X.step),b=Y.from+j*Y.step;show(`<b>${n(c)} game${c>1?"s":""}</b><span>Living standard ${f1(a,1)} to ${f1(a+100*X.step,1)}%</span><span>Warming ${f1(b)} to ${f1(b+Y.step)} °C</span>`,e.clientX,e.clientY)};
  svg.addEventListener("pointermove",on);svg.addEventListener("pointerdown",on);svg.addEventListener("pointerleave",hide);
}
// ---------- the best game against the real Denmark
data().then(J=>{const c=q("#gl-c");if(c)columns(c,{x:Array.from({length:20},(_,t)=>1850+10*t),you:J.full.best.co2,real:J.real.co2,unit:"Mt a year",f:mt,name:["Best game","The real Denmark"]})}).catch(()=>{});

// ---------- the games of the visitors
const GOAL=["All 13 towns reach the life of today","A living standard like the real Danes","No CO₂ left in the 2040s","Less than 1.5 °C"];
get("assets/data/game-players.json").then(P=>{
  const v=q("#gl-v");q("#gl-n").textContent=n(P.games);if(!P.games)return;
  const top=Math.max(...P.warm.n),day=new Date(P.made+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}),first=Object.entries(P.first).map(([y,c])=>`${n(c)} from ${y}`).join(", ");
  const last=P.warm.n.reduce((m,c,i)=>c?i:m,0),bins=P.warm.n.slice(0,Math.max(last+1,10));
  v.innerHTML=`<p>${n(P.games)} saved game${P.games>1?"s":""} until ${day} (${first}). Each one was played again from its text.</p>
<div class="gl-two"><div><h3>Goals reached</h3><ul class="gl-g">${GOAL.map((g,i)=>`<li><span>${g}</span><b>${n(P.goals[i])} of ${n(P.games)}</b></li>`).join("")}<li><span>All four goals</span><b>${n(P.goals[4])} of ${n(P.games)}</b></li></ul></div>
<div><h3>Warming at the end</h3><div class="gl-w" role="img" aria-label="Games by warming: ${bins.map((c,i)=>`${i*P.warm.step} to ${(i+1)*P.warm.step} °C ${c}`).join(", ")}">${bins.map((c,i)=>`<i style="height:${c?Math.max(3,100*c/top):0}%"></i>`).join("")}</div><div class="gl-wx" aria-hidden="true">${bins.map((_,i)=>`<span>${i%2?"":(i*P.warm.step).toFixed(1)}</span>`).join("")}</div><p class="note">°C, if the whole world lived so</p></div></div>
<h3>The greenest games</h3><ol class="gl-o">${P.best.slice(0,5).map(b=>`<li><b>${b.deg.toFixed(2)} °C</b><span>living standard ${f1(100*b.wel,1)}%, ${b.cities} of 13 towns, ${mt(b.net)} Mt of CO₂ a year in the 2040s, own choices from ${b.first}</span><a href="game.html#g=${b.g}">Open</a></li>`).join("")}</ol>`;
  for(const s of all(".gl-w i",v))s.addEventListener("pointerenter",e=>{const i=[...s.parentElement.children].indexOf(s),r=s.getBoundingClientRect();show(`<b>${n(P.warm.n[i])} game${P.warm.n[i]===1?"":"s"}</b><span>${i*P.warm.step} to ${(i+1)*P.warm.step} °C</span>`,r.left+r.width/2,r.top)}),s.addEventListener("pointerleave",hide);
  if(P.model||P.common)more(P,v);
}).catch(()=>{});
// with enough games: what the greenest quarter does differently, and what a model learned from the visitors' games alone
function more(P,v){
  const val=(x,u)=>u==="%"?Math.round(100*x)+"%":f1(x);
  if(P.common)v.insertAdjacentHTML("beforeend",`<h3>What the greenest quarter does differently</h3><div class="lc-tw"><table class="lc-t"><thead><tr><th scope="col">Choice</th><th scope="col">Time</th><th scope="col">Greenest quarter</th><th scope="col">All that did well</th></tr></thead><tbody>${P.common.map(c=>`<tr><th scope="row">${c.name}</th><td>${c.era}</td><td>${val(c.top,c.unit)}</td><td>${val(c.all,c.unit)}</td></tr>`).join("")}</tbody></table></div>`);
  if(P.model)v.insertAdjacentHTML("beforeend",`<h3>What the model learned from them</h3><p>It explains ${Math.round(100*P.model.r2)}% of the differences in warming, in ${n(P.model.test)} games it had not seen.</p><div class="lc-tw"><table class="gl-h"><thead><tr><th scope="col">Choices</th>${P.model.eras.map(e=>`<th scope="col">${e}</th>`).join("")}</tr></thead><tbody>${P.model.fields.map((f,i)=>`<tr><th scope="row">${f}</th>${P.model.worth[i].map(x=>x===null?'<td class="n">not known yet</td>':`<td>${(100*Math.max(0,x)).toFixed(1)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
}
