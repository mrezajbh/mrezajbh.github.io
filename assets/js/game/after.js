// What comes after the last decade: can Denmark save itself, and does the plan hold in a bad year? The rules stand in follow.js and trials.js.
import {N} from "./engine.js";
import {EVENTS,YEARS} from "./trials.js";
import {GROUPS,FUTURES,warm} from "./follow.js";
import {split} from "./code.js";
import * as W from "./names.js";
import {sig,pct} from "./fmt.js";
import {listing,signed} from "./join.js";
const deg=(x,d=2)=>x.toFixed(d).replace("-","−")+" °C",fine=x=>Math.abs(x)<.0005?"0 °C":Math.abs(x)<.0995?sig(x,2)+" °C":deg(x);
const tell=(who,g)=>Math.abs(g)<.0005?`${who} changes the warming of the Earth by less than 0.001 °C.`:g>0?`${who} takes ${fine(g)} off the warming of the Earth.`:`${who} adds ${fine(-g)} to the warming of the Earth.`;
// ---------- who follows
export function question(el,s,from,whose="your Denmark"){
  const none=warm(s,from,null),world=GROUPS[GROUPS.length-1],R=[{name:"Nobody",share:0,...none},...GROUPS.map(w=>({name:w.name,share:w.real[17]/world.real[17],...warm(s,from,w)}))],dk=R[1],all=R[R.length-1];
  const top=Math.max(4.5,Math.ceil(Math.max(...R.map(r=>r.late))*2)/2),low=Math.min(1,Math.floor(Math.min(...R.map(r=>r.late))*2)/2),at=x=>(100*(x-low)/(top-low)).toFixed(2)+"%",gone=r=>none.late-r.late;
  const lines=FUTURES.map(f=>`<i style="left:${at(f.deg)}"></i>`).join(""),share=x=>x>=.995?"all of the gases":`${pct(x,x<.01?1:0)} of the gases`;
  el.innerHTML=`<h3>Can Denmark save itself?</h3>
<p>${from?`Suppose others live like ${whose} from the ${1850+10*from}s on`:`Suppose others had lived like ${whose} since 1850`}. All the rest of the world does what it really did, and it keeps the gases of 2023. How warm is the Earth at the end of the century?</p>
<table class="g-fol"><caption class="vh">Warming at the end of the century, by who follows</caption><thead><tr><th scope="col">Who follows<small>and gives off today</small></th><td aria-hidden="true"><div class="tr">${FUTURES.map(f=>f.deg>low+.75*(top-low)?`<span class="r" style="right:${(100*(top-f.deg)/(top-low)).toFixed(2)}%"><b>${f.deg.toFixed(1)}</b>${f.name}</span>`:`<span style="left:${at(f.deg)}"><b>${f.deg.toFixed(1)}</b>${f.name}</span>`).join("")}</div></td><th scope="col">Warming</th></tr></thead><tbody>${R.map((r,i)=>`<tr><th scope="row">${r.name}${i?`<small>${share(r.share)}</small>`:""}</th><td aria-hidden="true"><div class="tr">${lines}${gone(r)>.02?`<u style="left:${at(r.late)};width:${(100*gone(r)/(top-low)).toFixed(2)}%"></u>`:""}<b style="left:${at(r.late)}"${i?"":' class="no"'}></b></div></td><td><strong>${deg(r.late)}</strong>${i?`<small>${signed(Math.abs(gone(r))<.0005?"":gone(r)>0?"−":"+",fine(Math.abs(gone(r))))}</small>`:""}</td></tr>`).join("")}</tbody></table>
<p class="g-hint g-fn">The three lines are futures of the climate panel: ${listing(FUTURES.map(f=>`${f.deg.toFixed(1)} ${f.name}`))}.</p>
<p class="g-say"><b>${tell("Alone, Denmark",gone(dk))} ${tell("Everyone together",gone(all))}</b> ${gone(all)>.0005?"Denmark cannot save itself alone. It can go first, and it can tell the others.":"With these choices nobody should follow."}</p>
<details class="g-tab g-dmi"><summary>What the warming means for Denmark</summary><div><table><caption class="vh">Denmark at the end of the century in three futures</caption><thead><tr><th scope="col">Denmark in 2071 to 2100</th>${FUTURES.map(f=>`<th scope="col">${f.name}, ${deg(f.deg,1)}</th>`).join("")}</tr></thead><tbody>${[
  ["Warmer than in 1981 to 2010",f=>signed("+",deg(f.temp,1))],["Sea at the coast",f=>`+${f.sea[0]} to ${f.sea[1]} cm`],["Storm surges that came once in 20 years",f=>`${f.surge[0]} to ${f.surge[1]} times`],["Cloudbursts",f=>`+${f.burst}%`],["Rain in winter",f=>`+${sig(f.rain,3)}%`],["Days of heatwave a year (were 2)",f=>f.heat]].map(([n,f])=>`<tr><th scope="row">${n}</th>${FUTURES.map(x=>`<td>${f(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
<p>The futures are those of the climate panel (<a href="https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf" rel="noopener" target="_blank">IPCC 2021</a>). What they mean for Denmark was computed by the <a href="https://download.dmi.dk/Research_Projects/klimaatlas/v2025a/kommune_reports/DMI_Klimaatlas_v2025a_Denmark-report.pdf" rel="noopener" target="_blank">Danish Meteorological Institute</a>.</p></details>`;
  return{none,rows:R};
}
// ---------- the stress test: eight things that go wrong, alone and together
const STEPS=[.005,.01,.03,.1],cls=r=>{const x=1-r.low;let i=0;while(i<4&&x>=STEPS[i])i++;return i},NAMES=["Every need is covered","Up to 1% is missing","1 to 3%","3 to 10%","More than 10%"];
const gray=i=>i^i>>1,mask=(row,col)=>gray(row)|gray(col)<<4,many=n=>`${n.toLocaleString("en-US")} of ${YEARS}`;
const missing=r=>r.miss>5e-5?`power of ${sig(r.miss*365,2)} days is missing`:r.low<.995?`${pct(1-r.low,1)} of the ${W.NEED[r.what]} is missing`:"";
const money=(r,z)=>{const d=r.cost-z.cost;return Math.abs(d)<.5?"":`${d>0?"+":"−"}${sig(Math.abs(d),2)} €`};
const names=m=>m?listing(EVENTS.filter((_,i)=>m>>i&1).map(e=>e.name.toLowerCase().replace(/^(co)/,"CO"))):"a normal year";
// Every year is computed away from the page. f(m,result) hears each one, end() the last; the answer stops it.
function compute(text,f,end){
  let on=true;const stop=()=>{on=false;w&&w.terminate()};let w=null;
  const here=async()=>{const{years}=await import("./trials.js");const L=years(text);let t=performance.now();for(const[m,r]of L){if(!on)return;f(m,r);if(performance.now()-t>12){await new Promise(r=>setTimeout(r,4));t=performance.now()}}on&&end()};
  try{w=new Worker(new URL("./trial-worker.js",import.meta.url),{type:"module"});w.onmessage=e=>{if(!on)return;for(const[m,r]of e.data.list)f(m,r);if(e.data.end){end();w.terminate()}};w.onerror=()=>{if(on){w.terminate();w=null;here()}};w.postMessage(text)}catch(e){here()}
  return stop;
}
export const promise=el=>{el.innerHTML='<h3>Stress test</h3><p class="g-hint">The last decade is played again in 256 years as soon as you come here.</p>'};
const KEPT=new Map();        // finished tests of this visit
export function stress(el,text,o={}){
  const Y=[],S=22,L=4*13+2,T=4*13+2,side=16*S,wide=L+side+16,high=T+side+18,cells=[];
  const mark=(a,b,k,up)=>up?`<path d="M${L+a*S+3},${7+k*13}H${L+b*S-3}"/>`:`<path d="M${7+k*13},${T+a*S+3}V${T+b*S-3}"/>`;
  let br="";for(const up of[0,1])for(let k=0;k<4;k++){const bit=3-k;let a=-1;for(let i=0;i<=16;i++){const on=i<16&&gray(i)>>bit&1;if(on&&a<0)a=i;if(!on&&a>=0){br+=mark(a,i,k,up);a=-1}}br+=up?`<text x="${L+side+6}" y="${11+k*13}">${bit+5}</text>`:`<text x="${7+k*13}" y="${T+side+14}" text-anchor="middle">${bit+1}</text>`}
  let sq="";for(let r=0;r<16;r++)for(let c=0;c<16;c++){const m=mask(r,c);cells[m]=[r,c];sq+=`<rect data-m="${m}" x="${L+c*S+1}" y="${T+r*S+1}" width="${S-2}" height="${S-2}" rx="3"/>`}
  el.innerHTML=`<h3>Stress test</h3>
<p>${o.mine===false?"The plan":"Your plan"} for the 2040s is played ${YEARS} times: once in a normal year, and then in every mix of eight things that really happened. The plants, homes and trains stay the same.</p>
<p class="g-score g-sts"><b>…</b><span aria-live="polite">The years are being computed.</span></p>
<div class="g-pair"><table class="g-evs"><caption class="vh">The eight events, alone and in all their mixes</caption><thead><tr><th scope="col">What goes wrong</th><th scope="col">On its own<small>cost for each person</small></th><th scope="col">Years with it that hold</th></tr></thead><tbody>${EVENTS.map((e,i)=>`<tr><th scope="row"><i>${i+1}</i>${e.name}<small>${e.was}</small></th><td data-l="On its own"></td><td data-l="Years with it that hold"></td></tr>`).join("")}</tbody></table>
<figure class="g-fld"><figcaption>All ${YEARS} years</figcaption><div class="g-cv"><svg viewBox="0 0 ${wide} ${high}" role="img" tabindex="0" aria-label="Every square is one year. The bars with numbers show which of the eight events happen in its row and column. The table below holds the values."><g class="br">${br}</g><g class="sq">${sq}</g><rect class="cur" x="0" y="0" width="${S}" height="${S}" rx="4" visibility="hidden"/></svg><div class="g-tt" hidden></div></div>
<ul class="g-key">${NAMES.map((n,i)=>`<li><i class="t${i}"></i>${n}</li>`).join("")}</ul></figure></div>
<details class="g-tab"><summary>Table of all years</summary><div></div></details>`;
  const svg=el.querySelector("svg"),tt=el.querySelector(".g-tt"),cur=el.querySelector(".cur"),rect=[];for(const x of svg.querySelectorAll("rect[data-m]"))rect[+x.dataset.m]=x;
  const rows=[...el.querySelectorAll(".g-evs tbody tr")];let at=-1;
  function tip(m){
    at=m;if(m<0||!Y[m]){tt.hidden=true;cur.setAttribute("visibility","hidden");return}
    const r=Y[m],[a,b]=cells[m];cur.setAttribute("x",L+b*S);cur.setAttribute("y",T+a*S);cur.setAttribute("visibility","visible");
    tt.innerHTML=`<b>${m?listing(EVENTS.filter((_,i)=>m>>i&1).map(e=>e.name)):"A normal year"}</b><span><i class="t${cls(r)}"></i>${r.holds?"Every need is covered":missing(r)}</span>${m?`<small>${money(r,Y[0])||"0 €"} a year for each person</small>`:""}`;tt.hidden=false;
    const box=svg.getBoundingClientRect(),k=box.width/wide,x=(L+b*S+S/2)*k,y=(T+a*S)*k;tt.style.left=Math.max(0,Math.min(box.width-tt.offsetWidth,x-tt.offsetWidth/2))+"px";tt.style.top=(y-tt.offsetHeight-8<0?y+S*k+8:y-tt.offsetHeight-8)+"px";
  }
  const over=e=>{const x=e.target.closest("rect[data-m]");tip(x?+x.dataset.m:-1)};svg.addEventListener("pointermove",over);svg.addEventListener("pointerdown",over);svg.addEventListener("pointerleave",()=>tip(-1));svg.addEventListener("blur",()=>tip(-1));
  svg.addEventListener("keydown",e=>{const d={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key];if(!d)return;e.preventDefault();const[a,b]=at<0?[0,0]:cells[at].map((v,i)=>(v+d[i]+16)%16);tip(mask(a,b))});
  el.querySelector("details").addEventListener("toggle",e=>{const box=e.target.querySelector("div");if(e.target.open&&!box.childElementCount&&Y.filter(Boolean).length===YEARS)box.innerHTML=`<table><thead><tr><th scope="col">The year</th><th scope="col">Need that is covered worst</th><th scope="col">Power missing</th><th scope="col">Cost for each person</th></tr></thead><tbody>${Y.map((r,m)=>`<tr><th scope="row">${names(m)}</th><td>${pct(r.low,1)}</td><td>${pct(r.miss,1)}</td><td>${m?money(r,Y[0])||"0 €":""}</td></tr>`).join("")}</tbody></table>`});
  const got=(m,r)=>{Y[m]=r;rect[m].setAttribute("class","t"+cls(r));const i=Math.log2(m);if(Number.isInteger(i)){const td=rows[i].children[1];td.innerHTML=`${r.holds?`<b class="up">Holds</b>`:`<b class="dn">Fails</b>`} <span>${money(r,Y[0])}</span>${r.holds?"":`<small>${missing(r)}</small>`}`}};
  const end=()=>{
    const ok=Y.filter(r=>r.holds).length;EVENTS.forEach((e,i)=>{const c=Y.filter((r,m)=>m>>i&1&&r.holds).length;rows[i].children[2].textContent=`${c} of ${YEARS/2}`});
    const hurts=EVENTS.map((e,i)=>[e,Y.filter((r,m)=>m>>i&1&&!r.holds).length-Y.filter((r,m)=>!(m>>i&1)&&!r.holds).length]).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>0).slice(0,2).map(x=>x[0].name.toLowerCase());
    const p=el.querySelector(".g-sts");p.innerHTML=`<b>${many(ok)}</b><span>years hold: every town has the heat, light, work and travel it needs. ${ok===YEARS?"Nothing breaks this plan.":Y[0].holds?`What hurts it most: ${listing(hurts,"and")}.`:"Even in a normal year something is missing."}${o.beside?" "+o.beside:""}</span>`;el.dataset.done=ok;if(o.end)o.end(ok);
  };
  const old=KEPT.get(text);if(old){old.forEach((r,m)=>got(m,r));end();return()=>{}}
  return compute(text,got,()=>{KEPT.set(text,Y.slice());end()});
}
