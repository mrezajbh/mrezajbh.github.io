import{$D,$P,$Z}from"../i18n.js";// What comes after the last decade: can Denmark save itself, and does the plan hold in a bad year? The rules stand in follow.js and trials.js.
import {N} from "./engine.js";
import {EVENTS,YEARS} from "./trials.js";
import {GROUPS,FUTURES,warm} from "./follow.js";
import {split} from "./code.js";
import * as W from "./names.js";
import {sig,pct} from "./fmt.js";
import {listing,signed} from "./join.js";
const deg=(x,d=2)=>`${$D(x.toFixed(d).replace("-","−"))} °C`,fine=x=>Math.abs(x)<.0005?"0 °C":Math.abs(x)<.0995?`${$D(sig(x,2))} °C`:deg(x);
const tell=(who,g)=>Math.abs(g)<.0005?`${$D(who)} ændrer Jordens opvarmning med mindre end 0,⁠001 °C.`:g>0?`${$D(who)} tager ${$D(fine(g))} af Jordens opvarmning.`:`${$D(who)} lægger ${$D(fine(-g))} til Jordens opvarmning.`;
// ---------- who follows
export function question(el,s,from,whose="dit Danmark"){
  const none=warm(s,from,null),world=GROUPS[GROUPS.length-1],R=[{name:"Ingen",share:0,...none},...GROUPS.map(w=>({name:w.name,share:w.real[17]/world.real[17],...warm(s,from,w)}))],dk=R[1],all=R[R.length-1];
  const top=Math.max(4.5,Math.ceil(Math.max(...R.map(r=>r.late))*2)/2),low=Math.min(1,Math.floor(Math.min(...R.map(r=>r.late))*2)/2),at=x=>(100*(x-low)/(top-low)).toFixed(2)+"%",gone=r=>none.late-r.late;
  const lines=FUTURES.map(f=>`<i style="left:${at(f.deg)}"></i>`).join(""),share=x=>x>=.995?"alle gasserne":`${$D(pct(x,x<.01?1:0))} af gasserne`;
  el.innerHTML=$Z(`<h3>Kan Danmark redde sig selv?</h3>
<p>${from?`Antag, at andre lever som ${$D(whose)} fra ${$D(1850+10*from)}'erne og frem`:`Antag, at andre havde levet som ${$D(whose)} siden 1850`}. Hele resten af verden gør, hvad den virkelig gjorde, og den beholder gasserne fra 2023. Hvor varm er Jorden ved århundredets slutning?</p>
<table class="g-fol"><caption class="vh">Opvarmning ved århundredets slutning, efter hvem der følger med</caption><thead><tr><th scope="col">Hvem der følger<small>og udleder i dag</small></th><td aria-hidden="true"><div class="tr">${FUTURES.map(f=>f.deg>low+.75*(top-low)?`<span class="r" style="right:${(100*(top-f.deg)/(top-low)).toFixed(2)}%"><b>${$D(f.deg.toFixed(1))}</b>${$D(f.name)}</span>`:`<span style="left:${at(f.deg)}"><b>${$D(f.deg.toFixed(1))}</b>${$D(f.name)}</span>`).join("")}</div></td><th scope="col">Opvarmning</th></tr></thead><tbody>${R.map((r,i)=>`<tr><th scope="row">${$D(r.name)}${i?`<small>${$D(share(r.share))}</small>`:""}</th><td aria-hidden="true"><div class="tr">${$D(lines)}${gone(r)>.02?`<u style="left:${at(r.late)};width:${(100*gone(r)/(top-low)).toFixed(2)}%"></u>`:""}<b style="left:${at(r.late)}"${i?"":' class="no"'}></b></div></td><td><strong>${$D(deg(r.late))}</strong>${i?`<small>${$D(signed(Math.abs(gone(r))<.0005?"":gone(r)>0?"−":"+",fine(Math.abs(gone(r)))))}</small>`:""}</td></tr>`).join("")}</tbody></table>
<p class="g-hint g-fn">De tre linjer er klimapanelets fremtider: ${$D(listing(FUTURES.map(f=>`${f.deg.toFixed(1)} ${f.name}`)))}.</p>
<p class="g-say"><b>${$D(tell("Danmark alene",gone(dk)))} ${$D(tell("Alle sammen",gone(all)))}</b> ${gone(all)>.0005?"Danmark kan ikke redde sig selv alene. Det kan gå forrest, og det kan fortælle det til de andre.":"Med disse valg bør ingen følge efter."}</p>
<details class="g-tab g-dmi"><summary>Hvad opvarmningen betyder for Danmark</summary><div><table><caption class="vh">Danmark ved århundredets slutning i tre fremtider</caption><thead><tr><th scope="col">Danmark i 2071 til 2100</th>${FUTURES.map(f=>`<th scope="col">${$D(f.name)}, ${$D(deg(f.deg,1))}</th>`).join("")}</tr></thead><tbody>${[
  ["Varmere end i 1981 til 2010",f=>signed("+",deg(f.temp,1))],["Havet ved kysten",f=>`+${$D(f.sea[0])} til ${$D(f.sea[1])} cm`],["Stormfloder, der kom én gang på 20 år",f=>`${$D(f.surge[0])} til ${$D(f.surge[1])} gange`],["Skybrud",f=>`+${f.burst}%`],["Regn om vinteren",f=>`+${sig(f.rain,3)}%`],["Dage med hedebølge om året (var 2)",f=>f.heat]].map(([n,f])=>`<tr><th scope="row">${$D(n)}</th>${FUTURES.map(x=>`<td>${$D(f(x))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
<p>Fremtiderne er klimapanelets (<a href="https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf" rel="noopener" target="_blank">IPCC 2021</a>). Hvad de betyder for Danmark, er beregnet af <a href="https://download.dmi.dk/Research_Projects/klimaatlas/v2025a/kommune_reports/DMI_Klimaatlas_v2025a_Denmark-report.pdf" rel="noopener" target="_blank">Danmarks Meteorologiske Institut</a>.</p></details>`);
  return{none,rows:R};
}
// ---------- the stress test: eight things that go wrong, alone and together
const STEPS=[.005,.01,.03,.1],cls=r=>{const x=1-r.low;let i=0;while(i<4&&x>=STEPS[i])i++;return i},NAMES=["Ethvert behov er dækket","Op til 1% mangler","1 til 3%","3 til 10%","Mere end 10%"];
const gray=i=>i^i>>1,mask=(row,col)=>gray(row)|gray(col)<<4,many=n=>`${$D(n.toLocaleString("en-US"))} af ${$D(YEARS)}`;
const missing=r=>r.miss>5e-5?`strøm til ${$D(sig(r.miss*365,2))} dage mangler`:r.low<.995?`${$D(W.NEED[r.what])}: ${$D(pct(1-r.low,1))} mangler`:"";
const money=(r,z)=>{const d=r.cost-z.cost;return Math.abs(d)<.5?"":`${d>0?"+":"−"}${sig(Math.abs(d),2)} €`};
const names=m=>m?listing(EVENTS.filter((_,i)=>m>>i&1).map(e=>e.name.toLowerCase().replace(/^(co)/,"CO"))):"et normalt år";
// Every year is computed away from the page. f(m,result) hears each one, end() the last; the answer stops it.
function compute(text,f,end){
  let on=true;const stop=()=>{on=false;w&&w.terminate()};let w=null;
  const here=async()=>{const{years}=await import("./trials.js");const L=years(text);let t=performance.now();for(const[m,r]of L){if(!on)return;f(m,r);if(performance.now()-t>12){await new Promise(r=>setTimeout(r,4));t=performance.now()}}on&&end()};
  try{w=new Worker(new URL("./trial-worker.js",import.meta.url),{type:"module"});w.onmessage=e=>{if(!on)return;for(const[m,r]of e.data.list)f(m,r);if(e.data.end){end();w.terminate()}};w.onerror=()=>{if(on){w.terminate();w=null;here()}};w.postMessage(text)}catch(e){here()}
  return stop;
}
export const promise=el=>{el.innerHTML="<h3>Stresstest</h3><p class=\"g-hint\">Det sidste årti spilles igen i 256 år, så snart du kommer hertil.</p>"};
const KEPT=new Map();        // finished tests of this visit
export function stress(el,text,o={}){
  const Y=[],S=22,L=4*13+2,T=4*13+2,side=16*S,wide=L+side+16,high=T+side+18,cells=[];
  const mark=(a,b,k,up)=>up?`<path d="M${L+a*S+3},${7+k*13}H${L+b*S-3}"/>`:`<path d="M${7+k*13},${T+a*S+3}V${T+b*S-3}"/>`;
  let br="";for(const up of[0,1])for(let k=0;k<4;k++){const bit=3-k;let a=-1;for(let i=0;i<=16;i++){const on=i<16&&gray(i)>>bit&1;if(on&&a<0)a=i;if(!on&&a>=0){br+=mark(a,i,k,up);a=-1}}br+=up?`<text x="${L+side+6}" y="${11+k*13}">${$D(bit+5)}</text>`:`<text x="${7+k*13}" y="${T+side+14}" text-anchor="middle">${$D(bit+1)}</text>`}
  let sq="";for(let r=0;r<16;r++)for(let c=0;c<16;c++){const m=mask(r,c);cells[m]=[r,c];sq+=`<rect data-m="${m}" x="${L+c*S+1}" y="${T+r*S+1}" width="${S-2}" height="${S-2}" rx="3"/>`}
  el.innerHTML=$Z(`<h3>Stresstest</h3>
<p>${o.mine===false?"Planen":"Din plan"} for 2040'erne spilles ${$D(YEARS)} gange: én gang i et normalt år og derefter i enhver blanding af otte ting, der virkelig skete. Anlæggene, boligerne og togene forbliver de samme.</p>
<p class="g-score g-sts"><b>…</b><span aria-live="polite">Årene bliver beregnet.</span></p>
<div class="g-pair"><table class="g-evs"><caption class="vh">De otte hændelser, alene og i alle deres blandinger</caption><thead><tr><th scope="col">Hvad der går galt</th><th scope="col">Alene<small>omkostning for hver person</small></th><th scope="col">År med den, der holder</th></tr></thead><tbody>${EVENTS.map((e,i)=>`<tr><th scope="row"><i>${$D(i+1)}</i>${$D(e.name)}<small>${$D(e.was)}</small></th><td data-l="Alene"></td><td data-l="År med den, der holder"></td></tr>`).join("")}</tbody></table>
<figure class="g-fld"><figcaption>Alle ${$D(YEARS)} år</figcaption><div class="g-cv"><svg viewBox="0 0 ${wide} ${high}" role="img" tabindex="0" aria-label="Hvert kvadrat er ét år. Bjælkerne med tal viser, hvilke af de otte hændelser der sker i dets række og kolonne. Tabellen nedenfor indeholder værdierne."><g class="br">${$D(br)}</g><g class="sq">${$D(sq)}</g><rect class="cur" x="0" y="0" width="${S}" height="${S}" rx="4" visibility="hidden"/></svg><div class="g-tt" hidden></div></div>
<ul class="g-key">${NAMES.map((n,i)=>`<li><i class="t${i}"></i>${$D(n)}</li>`).join("")}</ul></figure></div>
<details class="g-tab"><summary>Tabel over alle år</summary><div></div></details>`);
  const svg=el.querySelector("svg"),tt=el.querySelector(".g-tt"),cur=el.querySelector(".cur"),rect=[];for(const x of svg.querySelectorAll("rect[data-m]"))rect[+x.dataset.m]=x;
  const rows=[...el.querySelectorAll(".g-evs tbody tr")];let at=-1;
  function tip(m){
    at=m;if(m<0||!Y[m]){tt.hidden=true;cur.setAttribute("visibility","hidden");return}
    const r=Y[m],[a,b]=cells[m];cur.setAttribute("x",L+b*S);cur.setAttribute("y",T+a*S);cur.setAttribute("visibility","visible");
    tt.innerHTML=$Z(`<b>${m?$D(listing(EVENTS.filter((_,i)=>m>>i&1).map(e=>e.name))):"Et normalt år"}</b><span><i class="t${cls(r)}"></i>${r.holds?"Ethvert behov er dækket":$D(missing(r))}</span>${m?`<small>${$D(money(r,Y[0]))||"0 €"} om året for hver person</small>`:""}`);tt.hidden=false;
    const box=svg.getBoundingClientRect(),k=box.width/wide,x=(L+b*S+S/2)*k,y=(T+a*S)*k;tt.style.left=Math.max(0,Math.min(box.width-tt.offsetWidth,x-tt.offsetWidth/2))+"px";tt.style.top=(y-tt.offsetHeight-8<0?y+S*k+8:y-tt.offsetHeight-8)+"px";
  }
  const over=e=>{const x=e.target.closest("rect[data-m]");tip(x?+x.dataset.m:-1)};svg.addEventListener("pointermove",over);svg.addEventListener("pointerdown",over);svg.addEventListener("pointerleave",()=>tip(-1));svg.addEventListener("blur",()=>tip(-1));
  svg.addEventListener("keydown",e=>{const d={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key];if(!d)return;e.preventDefault();const[a,b]=at<0?[0,0]:cells[at].map((v,i)=>(v+d[i]+16)%16);tip(mask(a,b))});
  el.querySelector("details").addEventListener("toggle",e=>{const box=e.target.querySelector("div");if(e.target.open&&!box.childElementCount&&Y.filter(Boolean).length===YEARS)box.innerHTML=$Z(`<table><thead><tr><th scope="col">Året</th><th scope="col">Det behov, der er dækket dårligst</th><th scope="col">Manglende strøm</th><th scope="col">Omkostning for hver person</th></tr></thead><tbody>${Y.map((r,m)=>`<tr><th scope="row">${$D(names(m))}</th><td>${$D(pct(r.low,1))}</td><td>${$D(pct(r.miss,1))}</td><td>${m?($D(money(r,Y[0]))||"0 €"):""}</td></tr>`).join("")}</tbody></table>`)});
  const got=(m,r)=>{Y[m]=r;rect[m].setAttribute("class","t"+cls(r));const i=Math.log2(m);if(Number.isInteger(i)){const td=rows[i].children[1];td.innerHTML=$Z(`${r.holds?`<b class="up">Holder</b>`:`<b class="dn">Svigter</b>`} <span>${$D(money(r,Y[0]))}</span>${r.holds?"":`<small>${$D(missing(r))}</small>`}`)}};
  const end=()=>{
    const ok=Y.filter(r=>r.holds).length;EVENTS.forEach((e,i)=>{const c=Y.filter((r,m)=>m>>i&1&&r.holds).length;rows[i].children[2].textContent=$Z(`${$D(c)} af ${$D(YEARS/2)}`)});
    const hurts=EVENTS.map((e,i)=>[e,Y.filter((r,m)=>m>>i&1&&!r.holds).length-Y.filter((r,m)=>!(m>>i&1)&&!r.holds).length]).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>0).slice(0,2).map(x=>x[0].name.toLowerCase());
    const p=el.querySelector(".g-sts");p.innerHTML=$Z(`<b>${$D(many(ok))}</b><span>år holder: hver by har den varme, det lys, det arbejde og de rejser, den har brug for. ${ok===YEARS?"Intet bryder denne plan.":(Y[0].holds?`Det, der skader den mest: ${$D(listing(hurts,"and"))}.`:"Selv i et normalt år mangler der noget.")}${o.beside?` ${$D(o.beside)}`:""}</span>`);el.dataset.done=ok;if(o.end)o.end(ok);
  };
  const old=KEPT.get(text);if(old){old.forEach((r,m)=>got(m,r));end();return()=>{}}
  return compute(text,got,()=>{KEPT.set(text,Y.slice());end()});
}
/* made by a program from /assets/js/game/after.js, sha256 237c8f627395cc28 */
