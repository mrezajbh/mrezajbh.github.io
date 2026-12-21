// Shared layout (header, footer, menu, reveal) and page renderers. Content comes from data.js.
import {SITE} from "./data.js";
import {DESIGNS,FAMILIES} from "./designs.js";
const {TOP,SHORT,jobs,pubs,pre,code,profile,education,skills,courses,languages,projects}=SITE;

const e=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=s=>document.querySelector(s);
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmt=d=>{const[y,m]=d.split("-").map(Number);return MON[m-1]+" "+y};
const bold=a=>e(a).replace(/(M\.\s?(?:R\.\s?)?Jahanbakhsh)/g,"<b>$1</b>");
const col=t=>TOP[t]?TOP[t][1]:"var(--cad)";
const page=document.body.dataset.page;
// project or CAD design -> its unit in the process bench on the home page
const BENCH_OF={"plasma-co2-methanol":"plant","geothermal-plasma-ammonia":"dbd","microwave-plasma-reactor":"mw","multilayer-dbd-module":"dbd","pemfc-ceo2-tic":"fc","co2-to-co-heat-recovery":"ga","pinn-co2-amines":"cc",
 "pem-electrolyzer-ohmic-overpotential":"pem","electrolyzer-simulation-python":"pem","pem-electrolyzer-gas-crossover-julia":"pem","pem-electrolyzer-dataset-neural-networks":"pem",
 "pem-fuel-cell-model":"fc","pem-fuel-cell-temperature-simulator":"fc","fuel-cell-stack-correlations-review":"fc",
 "e-methanol-denmark-optimization":"plant","renewable-ammonia-denmark-tea":"plant","ammonia-plasma-cracking-energy-balance":"plant","plasma-experimental-factors-toolkit":"dbd",
 "co2-capture-cost-model":"cc","amine-co2-equilibrium-python":"cc","co2-absorption-amines-hysys":"cc",
 "three-pass-mw":"mw","mw-co2-plasma":"mw","reverse-vortex-gap":"ga","mrgap-five-node":"ga","planar-1lmin":"ga","planar-rev-b":"ga","tubular-dbd":"dbd","dbd-module-rev2":"dbd"};
const BENCH_N={plant:"Wind and solar to fuel",pem:"PEM electrolyzer",fc:"PEM fuel cell",mw:"Microwave plasma",ga:"Gliding arc",dbd:"DBD plasma",cc:"CO₂ capture"};
const benchRow=(id,cls,first)=>BENCH_OF[id]?`<h2 class="mono${cls?" "+cls:""}"${cls?"":` style="font-size:22px;margin:${first?0:48}px 0 16px"`}>Process bench</h2><ul class="outs"><li><a href="index.html?unit=${BENCH_OF[id]}#bench"><span>Run the numbers: ${e(BENCH_N[BENCH_OF[id]])}</span><span>calculator →</span></a></li></ul>`:"";
let io;
document.documentElement.classList.remove("no-js");

/* ---------- header and footer ---------- */
const NAV=[["index.html","Home","home"],["about.html","About","about"],["research.html","Research","research"],["projects.html","Projects","projects"],["designs.html","CAD lab","designs"],["publications.html","Publications","publications"],["posts.html","Posts","posts"],["contact.html","Contact","contact"]];
const cur=page==="project"?"projects":page==="design"?"designs":page==="post"?"posts":page;
$("#hdr").innerHTML=`<div class="in">
 <a class="logo" href="index.html" aria-label="Home"><span class="mk">MRJ</span><span class="nm">M. Jahanbakhsh<small>PLASMA · H2 · CO2</small></span></a>
 <button class="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
 <nav class="nav" id="nav" aria-label="Main">${NAV.map(([h,l,k])=>`<a href="${h}"${k===cur?' aria-current="page"':""}>${l}</a>`).join("")}<a class="cv" href="cv.html">CV</a></nav>
</div>`;
const mb=$(".menu"),nv=$("#nav");
mb.addEventListener("click",()=>{const o=mb.getAttribute("aria-expanded")!=="true";mb.setAttribute("aria-expanded",o);nv.classList.toggle("open",o)});
nv.addEventListener("click",ev=>{if(ev.target.closest("a")){mb.setAttribute("aria-expanded","false");nv.classList.remove("open")}});
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&nv.classList.contains("open")){mb.setAttribute("aria-expanded","false");nv.classList.remove("open");mb.focus()}});

$("#ftr").innerHTML=`<div class="wrap in">
 <div><b style="color:var(--ink)">${e(profile.name)}</b><br>${e(profile.role)}<br>${e(profile.location)}</div>
 <nav aria-label="Footer">${NAV.map(([h,l])=>`<a href="${h}">${l}</a>`).join("")}<a href="cv.html">CV</a></nav>
 <nav aria-label="Profiles">${profile.links.map(([k,,u])=>`<a href="${e(u)}" rel="me noopener">${e(k)}</a>`).join("")}</nav>
 <div class="mono" style="flex-basis:100%">© ${new Date().getFullYear()} ${e(profile.name)} · CAD models converted from the original STEP assemblies · 3D built with three.js</div>
</div>`;

/* ---------- shared pieces ---------- */
const themeCount=t=>pubs.filter(p=>p[7]===t).length+pre.filter(p=>p[5]===t).length+code.filter(c=>c[4]===t).length;
const projCard=p=>`<a class="card frame pc rv" href="project-${e(p.id)}.html" style="--c:${col(p.theme)}">
 <span class="tag"><i></i>${e(SHORT[p.theme])}${p.year?` · ${e(p.year)}`:""}</span>
 <h3>${e(p.title)}</h3><p>${e(p.summary)}</p>
 ${p.results[0]?`<span class="res">${e(p.results[0])}</span>`:""}
 <span class="foot"><span>${p.outputs.length?`${p.outputs.length} output${p.outputs.length>1?"s":""}`:"Project"}</span><span class="go">Open →</span></span></a>`;
const famC=f=>(FAMILIES[f]||["",""])[1];
const envTxt=d=>d.envelope?d.envelope.join(" × ")+" mm":"";
const dCard=d=>`<a class="card frame dcard rv" href="design-${e(d.id)}.html" style="--c:${famC(d.family)}">
 <span class="th"><img src="assets/img/cad/thumbs/${e(d.id)}.webp" alt="3D view of the ${e(d.title)} CAD model" width="800" height="600" loading="lazy"></span>
 <span class="tag"><i></i>${e(FAMILIES[d.family][0])} · ${e(d.year)}</span>
 <h3>${e(d.title)}</h3><p>${e(d.short)}</p>
 <span class="kind">${e(d.kind)}</span>
 <span class="foot"><span class="meta"><span>${d.versions?`${d.versions.length} versions`:`${d.parts} parts`}</span>${d.envelope?`<span>${e(envTxt(d))}</span>`:""}</span><span class="go">Open in 3D →</span></span></a>`;
// a paper's project page, where a project lists that DOI among its outputs
const projLink=doi=>{const j=projects.find(x=>x.outputs.some(o=>o[1]==="https://doi.org/"+doi));return j?`<a class="pj" href="project-${e(j.id)}.html">Project: ${e(j.title)} →</a>`:""};
const pubRow=p=>`<div class="row rv"><span class="yr">${e(p[4])}</span><div><span class="ti">${e(p[0])}</span><span class="au">${bold(p[1])}</span><span class="vn"><i>${e(p[2])}</i><span>${e(p[3])}</span><a href="https://doi.org/${e(p[5])}">doi:${e(p[5])}</a></span>${p[8]?`<span class="kr">${e(p[8])}</span>`:""}${projLink(p[5])}</div></div>`;
const preRow=p=>`<div class="row rv"><span class="yr">${e(p[2])}</span><div><span class="ti">${e(p[0])}</span><span class="au">${bold(p[1])}</span><span class="vn"><i>SSRN</i><a href="https://doi.org/${e(p[3])}">doi:${e(p[3])}</a></span>${p[6]?`<span class="kr">${e(p[6])}</span>`:""}${projLink(p[3])}</div></div>`;
// a project's output -> its full reference from the publication, preprint and code lists (matched by the link)
const outRef=u=>{
 const a=pubs.find(x=>"https://doi.org/"+x[5]===u);if(a)return [a[0],`${bold(a[1])} · ${e(a[2])} ${e(a[3])} (${e(a[4])})`];
 const s=pre.find(x=>"https://doi.org/"+x[3]===u);if(s)return [s[0],`${bold(s[1])} · SSRN preprint (${e(s[2])})`];
 const c=code.find(x=>x[5]===u);if(c)return [c[0],`Code · ${e(c[2])} · ${e(c[3])}`];
 return null};
// a LinkedIn post among the outputs is [headline, address, month]
const isPost=u=>/^https:\/\/www\.linkedin\.com\/posts\//.test(u);
const postRef=(l,u,d)=>isPost(u)?[l,"LinkedIn post"+(d?" · "+e(d):"")]:null;
const stats=()=>`<div class="stats rv" style="--n:${profile.stats.length}">${profile.stats.map(([b,s])=>`<div><b>${e(b)}</b><span>${e(s)}</span></div>`).join("")}</div>`;

function timeline(el){
 const T0=Date.UTC(2020,0,1),T1=Date.UTC(2027,0,1);
 const pos=d=>{const[y,m,dd]=d.split("-").map(Number);return (Date.UTC(y,m-1,dd)-T0)/(T1-T0)*100};
 const items=[...pubs.map(p=>({t:p[7],d:p[6],k:"art",n:p[2]+": "+p[0]})),...pre.map(p=>({t:p[5],d:p[4],k:"pre",n:"SSRN: "+p[0]})),...code.map(c=>({t:c[4],d:c[1],k:"cd",n:"Code: "+c[0]}))];
 const order=["plasma","h2","co2","proc","energy","other"],yrs=[2020,2021,2022,2023,2024,2025,2026,2027];
 const lanes=order.filter(t=>items.some(i=>i.t===t)).map(t=>{const its=items.filter(i=>i.t===t).sort((a,b)=>a.d<b.d?-1:1);const placed=[];
  const marks=its.map(i=>{const x=pos(i.d);let lv=0;while(placed.some(p=>p.lv===lv&&Math.abs(p.x-x)<1.7))lv++;placed.push({x,lv});const off=[0,-13,13,-6,6][lv%5];
   return `<i class="m ${i.k}" style="left:${x.toFixed(2)}%;top:calc(50% + ${off}px);background:${col(t)}" title="${e(fmt(i.d)+" · "+i.n)}"></i>`}).join("");
  return `<div class="lane"><div class="nm"><i style="background:${col(t)}"></i>${e(SHORT[t])}</div><div class="trk">${yrs.map(y=>`<span class="yl" style="left:${pos(y+"-01-01")}%"></span>`).join("")}${marks}</div><div class="n">${its.length}</div></div>`}).join("");
 const per={};items.forEach(i=>{const y=i.d.slice(0,4);per[y]=(per[y]||0)+1});
 el.innerHTML=lanes+`<div class="axis"><div></div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${pos(y+"-07-01").toFixed(2)}%">${y}</span>`).join("")}</div><div></div></div><div class="axis tot"><div class="nm">Items per year</div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${pos(y+"-07-01").toFixed(2)}%"><b>${per[y]||0}</b></span>`).join("")}</div><div class="n">${items.length}</div></div>`;
 return {per,total:items.length};
}

/* ---------- CAD page pieces: flow-area chart and continuity calculators (values and relations from the design notes) ---------- */
function flowChart(d){
 const max=12,ticks=[0,2,4,6,8,10,12],F=d.flow,x=v=>(v/max*100).toFixed(2)+"%";
 const lab=new Set([0,F.length-1]); // the two nozzles carry the story: label only those
 return `<h2 class="mono h-s">Nominal flow areas along the gas route</h2>
 <figure class="fchart">
  <figcaption class="fc-sub">Velocity relative to the 68 mm-ID core at equal volumetric flow, from the design’s flow-stream check, in route order. Geometric screening values: real velocities change with temperature, pressure, composition and reaction.</figcaption>
  <div class="fc-reflab" aria-hidden="true"><span></span><span class="fc-rl" style="--x:${x(1)}"><span>core = 1.00</span></span></div>
  <div class="fc-plot" role="list">
   ${F.map(([n,a,r],i)=>{const w=r/max*100;return `<div class="fc-row" role="listitem" tabindex="0" data-i="${i}" aria-label="${e(n)}: ${r.toFixed(2)} times core velocity, flow area ${a.toLocaleString("en-US")} square millimetres"><span class="fc-n">${e(n)}</span><span class="fc-t"><i style="--w:${w.toFixed(2)}%"></i><span class="ref" style="--x:${x(1)}"></span>${lab.has(i)?`<b class="${w>70?"in":""}" style="--w:${w.toFixed(2)}%">${r.toFixed(2)}×</b>`:""}</span></div>`}).join("")}
  </div>
  <div class="fc-axis" aria-hidden="true"><span></span><span class="fc-ticks">${ticks.map(t=>`<b style="--x:${x(t)}">${t}</b>`).join("")}</span></div>
  <p class="fc-at mono">Velocity / core velocity</p>
  <div class="fc-tip" role="status" hidden></div>
  <details class="fc-tbl"><summary>Show as table</summary><table class="facts"><thead><tr><th scope="col">Section</th><th scope="col">Flow area (mm²)</th><th scope="col">Velocity / core</th></tr></thead><tbody>${F.map(([n,a,r])=>`<tr><th scope="row">${e(n)}</th><td class="num">${a.toLocaleString("en-US")}</td><td class="num">${r.toFixed(2)}</td></tr>`).join("")}</tbody></table></details>
 </figure>`;
}
function wireFlow(){
 const fig=document.querySelector(".fchart"),tip=fig.querySelector(".fc-tip"),F=document.body._flow;
 const show=row=>{if(!row){tip.hidden=true;fig.querySelectorAll(".fc-row").forEach(r=>r.classList.remove("on"));return}
  fig.querySelectorAll(".fc-row").forEach(r=>r.classList.toggle("on",r===row));
  const [n,a,r]=F[+row.dataset.i];tip.hidden=false;tip.innerHTML="<b></b><span></span>";tip.querySelector("b").textContent=r.toFixed(2)+"× core velocity";tip.querySelector("span").textContent=n+" · flow area "+a.toLocaleString("en-US")+" mm²";
  const rr=row.getBoundingClientRect(),fr=fig.getBoundingClientRect();tip.style.top=(rr.bottom-fr.top+4)+"px";};
 fig.addEventListener("pointerover",ev=>show(ev.target.closest(".fc-row")));
 fig.addEventListener("pointerleave",()=>show(null));
 fig.addEventListener("focusin",ev=>show(ev.target.closest(".fc-row")));
 fig.addEventListener("focusout",()=>show(null));
}
const CALC={
 planar:{title:"Flow and energy calculator",
  note:"Uses the relations in the Rev B design notes: mean cold-gas velocity v = Q / A (continuity) and specific energy input SEI = 60 · P / Q (J/L, P in W, Q in L/min). At 1 L/min, 100 W gives 6 kJ/L. These are accounting examples, not suggested operating settings.",
  inputs:[["q","Gas flow Q","L/min",0.2,5,0.1,1],["p","Discharge power P","W",10,500,10,100]],
  out:v=>[["Feed slot 3 × 3 mm",(v.q/(0.06*9)).toFixed(2),"m/s"],["Throat 3.5 × 3 mm",(v.q/(0.06*10.5)).toFixed(2),"m/s"],["Quench bores 3 × Ø2 mm",(v.q/(0.06*3*Math.PI)).toFixed(2),"m/s"],["Cold hold-up in the bores (0.283 mL)",(0.283*60/v.q).toFixed(1),"ms"],["SEI",(60*v.p/v.q/1000).toFixed(2),"kJ/L"]]},
 vortex:{title:"Jet velocity calculator",
  note:"Mean inlet velocity of the six Ø1.60 mm tangential jets, v = Q / (6 · π · 0.8² mm²), for cold gas at the stated flow. The source study used 10–22 Ln/min; at 1 L/min the jets reach about one tenth of the 10 L/min velocity.",
  inputs:[["q","Gas flow Q","L/min",0.5,25,0.5,10]],
  out:v=>[["Mean jet velocity",(v.q/(0.06*6*Math.PI*0.64)).toFixed(1),"m/s"],["Outlet bore Ø7.08 mm",(v.q/(0.06*Math.PI*3.54*3.54)).toFixed(2),"m/s"],["Ratio to 10 L/min",(v.q/10).toFixed(2),"×"]]}
};
function calcBlock(k){const c=CALC[k];
 return `<h2 class="mono h-s">${e(c.title)}</h2><div class="calc" data-k="${k}"><div class="c-in">${c.inputs.map(([id,l,u,mi,ma,st,v])=>`<label><span>${e(l)} <b data-o="${id}">${v}</b> ${e(u)}</span><input type="range" data-i="${id}" min="${mi}" max="${ma}" step="${st}" value="${v}"></label>`).join("")}</div><div class="c-out" aria-live="polite"></div><p class="c-note">${e(c.note)}</p></div>`}
function wireCalc(k){const c=CALC[k],el=document.querySelector(".calc");
 const run=()=>{const v={};el.querySelectorAll("input").forEach(x=>{v[x.dataset.i]=+x.value;el.querySelector(`[data-o=${x.dataset.i}]`).textContent=x.value});
  el.querySelector(".c-out").innerHTML=c.out(v).map(([l,n,u])=>`<div><span>${e(l)}</span><b>${e(n)}<small> ${e(u)}</small></b></div>`).join("")};
 el.addEventListener("input",run);run()}

/* ---------- pages ---------- */
const R={
 home(){
  $("#stats").innerHTML=stats();
  $("#themes").innerHTML=["plasma","h2","co2","proc","energy"].map(t=>`<a class="card frame theme rv" href="research.html#${t}" style="--c:${col(t)}"><span class="tag"><i></i>${e(SHORT[t])}</span><h3>${e(TOP[t][0])}</h3><span class="count">${themeCount(t)} outputs · articles, preprints, code</span></a>`).join("");
  $("#featured").innerHTML=projects.filter(p=>p.outputs.some(o=>!isPost(o[1]))).slice(0,3).map(projCard).join("");
  const ct=$("#cadthumbs");if(ct)ct.innerHTML=["dbd-module-rev2","three-pass-mw","mrgap-five-node","planar-rev-b"].map(id=>DESIGNS.find(d=>d.id===id)).filter(Boolean).map(d=>`<img src="assets/img/cad/thumbs/${e(d.id)}.webp" alt="" width="800" height="600" loading="lazy">`).join("");
  const il=$("#ilinks");if(il)il.innerHTML=profile.links.map(([k,v,u])=>`<li><a href="${e(u)}" rel="me noopener">${e(k)}</a></li>`).join("");
  const cl=$("#ctalinks");if(cl)cl.innerHTML=[...profile.links,...(profile.chat||[])].map(([k,v,u,a])=>`<li><a href="${e(u)}" rel="${a?"":"me "}noopener"><b>${e(k)}</b><span>${e(v)}</span><i aria-hidden="true">↗</i></a></li>`).join("");
  const it=$("#intro"); // gentle 3D parallax of the blueprint floor and the photo frame
  if(it&&matchMedia("(pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let raf=0;
   it.addEventListener("pointermove",ev=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=it.getBoundingClientRect();it.style.setProperty("--mx",((ev.clientX-r.left)/r.width*2-1).toFixed(3));it.style.setProperty("--my",((ev.clientY-r.top)/r.height*2-1).toFixed(3))})});
   it.addEventListener("pointerleave",()=>{it.style.setProperty("--mx",0);it.style.setProperty("--my",0)})}
  $("#latest").innerHTML=[...pubs].sort((a,b)=>a[6]<b[6]?1:-1).slice(0,3).map(pubRow).join("");
 },
 about(){
  $("#summary").textContent=profile.summary;
  $("#facts").innerHTML=[["Role","PhD Fellow, SDU"],["Location",profile.location],...languages.map(([l,v])=>[l,v])].map(([k,v])=>`<li><span>${e(k)}</span><span>${e(v)}</span></li>`).join("");
  $("#xp").innerHTML=jobs.map(j=>`<li class="rv"><span class="when">${e(j.w)}</span><h3>${e(j.t)}</h3><div class="org">${e(j.o)}</div>${j.b.length?`<ul>${j.b.map(x=>`<li>${e(x)}</li>`).join("")}</ul>`:""}</li>`).join("");
  $("#edu").innerHTML=education.map(([d,o,w])=>`<li class="rv"><span class="when">${e(w)}</span><h3>${e(d)}</h3><div class="org">${e(o)}</div></li>`).join("");
  $("#skills").innerHTML=skills.map(([h,l])=>`<div class="rv" style="margin:0 0 28px"><h3 style="font-size:16px;margin:0 0 12px" class="mono">${e(h)}</h3><div class="chips">${l.map(s=>`<span class="chip">${e(s)}</span>`).join("")}</div></div>`).join("")+`<p class="muted" style="font-size:14px">Passed the LinkedIn Skill Assessment in Machine Learning.</p>`;
  $("#courses").innerHTML=courses.map(([c,s])=>`<li><span>${e(c)}</span><span>${e(s)}</span></li>`).join("");
 },
 research(){
  const {per,total}=timeline($("#tl"));
  $("#tllead").textContent=`${total} items, placed by date and grouped by research theme: ${per["2020"]||0} in 2020, ${per["2024"]||0} in 2024, ${per["2025"]||0} in 2025 and ${per["2026"]||0} in 2026.`;
  $("#areas").innerHTML=["plasma","h2","co2","proc","energy"].map((t,i)=>{
   const P=pubs.filter(p=>p[7]===t),S=pre.filter(p=>p[5]===t),C=code.filter(c=>c[4]===t),J=projects.filter(p=>p.theme===t);
   return `<section id="${t}" class="sec tight" style="--c:${col(t)}"><div class="sec-hd"><div><span class="num">0${i+1} / ${e(SHORT[t]).toUpperCase()}</span><h2>${e(TOP[t][0])}</h2></div><span class="tag"><i></i>${P.length} article${P.length===1?"":"s"} · ${S.length} preprint${S.length===1?"":"s"} · ${C.length} code</span></div>
   ${J.length?`<div class="cards" style="margin-bottom:${J.length>3?14:28}px">${J.slice(0,3).map(projCard).join("")}</div>${J.length>3?`<p class="more-pj"><a href="projects.html?theme=${t}">All ${J.length} projects in this theme →</a></p>`:""}`:""}
   <div class="rows">${P.map(pubRow).join("")}${S.map(preRow).join("")}</div>
   ${C.length?`<ul class="code" style="margin-top:28px">${C.map(c=>`<li class="rv" style="--c:${col(t)}"><div class="h"><a href="${e(c[5])}">${e(c[0])}</a><span class="d">${fmt(c[1])}</span><span class="lg">${e(c[2])}</span></div><p>${e(c[3])}</p></li>`).join("")}</ul>`:""}</section>`}).join("");
 },
 projects(){
  const bar=$("#filter"),grid=$("#grid");
  const ts=["all",...Object.keys(SHORT).filter(t=>projects.some(p=>p.theme===t))];
  bar.innerHTML=ts.map(t=>`<button class="chip" data-t="${t}" aria-pressed="${t==="all"}">${t==="all"?"All":e(SHORT[t])} <span class="mono muted">${t==="all"?projects.length:projects.filter(p=>p.theme===t).length}</span></button>`).join("");
  const show=t=>{grid.innerHTML=projects.filter(p=>t==="all"||p.theme===t).map(projCard).join("");bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));reveal()};
  bar.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b){show(b.dataset.t);history.replaceState(null,"",b.dataset.t==="all"?"projects.html":"projects.html?theme="+b.dataset.t)}});
  const q=new URLSearchParams(location.search).get("theme");show(ts.includes(q)?q:"all");
 },
 project(){
  const sid=document.body.dataset.id,id=sid||new URLSearchParams(location.search).get("id");const i=projects.findIndex(p=>p.id===id);const p=projects[i];
  if(p&&!sid){location.replace(`project-${encodeURIComponent(p.id)}.html`);return}
  if(!p){$("#pd").innerHTML=`<div class="page-hd"><div class="wrap"><h1>Project not found</h1><p class="lede"><a href="projects.html">See all projects</a></p></div></div>`;return}
  document.title=p.title+" · Mohammadreza Jahanbakhsh";
  document.querySelector('meta[name=description]')?.setAttribute("content",p.summary);
  const prev=projects[(i-1+projects.length)%projects.length],next=projects[(i+1)%projects.length];
  const dz=DESIGNS.find(x=>x.project===p.id);
  $("#pd").innerHTML=`<header class="page-hd grid-fade" style="--c:${col(p.theme)}"><div class="wrap pd-hd">
   <div><p class="eyebrow"><a href="projects.html" style="text-decoration:none">Projects</a> / <a href="research.html#${e(p.theme)}" style="text-decoration:none">${e(SHORT[p.theme])}</a></p><h1 style="font-size:clamp(32px,4.6vw,54px)">${e(p.title)}</h1><p class="lede">${e(p.summary)}</p>
   <p style="margin-top:20px"><span class="tag"><i></i>${e(TOP[p.theme][0])}${p.year?` · ${e(p.year)}`:""}</span></p></div>
   ${dz?`<div><div class="pd-view" id="pdview"><span class="cap">CAD model · drag to rotate</span></div><a class="pd-open mono" href="design-${e(dz.id)}.html">Open in the CAD lab →</a></div>`:p.model&&p.model!=="none"?`<div class="pd-view" id="pdview"><span class="cap">Illustrative 3D model · drag to rotate</span></div>`:""}
  </div></header>
  <div class="wrap sec">
   ${p.results.length?`<h2 style="font-size:22px;margin:0 0 16px" class="mono">Key figures</h2><ul class="results">${p.results.map(r=>`<li class="rv">${e(r)}</li>`).join("")}</ul>`:""}
   ${p.sections.length?`<div class="prose${p.results.length?"":" first"}"${p.results.length?` style="margin-top:24px"`:""}>${p.sections.map(s=>`<h2>${e(s.h)}</h2>${(s.p||[]).map(x=>`<p>${e(x)}</p>`).join("")}${s.l?`<ul>${s.l.map(x=>`<li>${e(x)}</li>`).join("")}</ul>`:""}${s.img?`<figure><img src="${e(s.img)}" alt="${e(s.cap||"")}" loading="lazy"><figcaption>${e(s.cap||"")}</figcaption></figure>`:""}`).join("")}</div>`:""}
   ${p.outputs.length?`<h2 style="font-size:22px;margin:48px 0 16px" class="mono">Outputs</h2><ul class="outs refs">${p.outputs.map(([l,u,d])=>{const r=outRef(u)||postRef(l,u,d);return `<li><a href="${e(u)}"><span>${r?`<b>${e(r[0])}</b><small>${r[1]}</small>`:e(l)}</span><span>${e(new URL(u).hostname.replace("www.",""))} ↗</span></a></li>`}).join("")}</ul>`:""}
   ${p.posted&&!p.outputs.some(o=>isPost(o[1]))?`<h2 style="font-size:22px;margin:${p.results.length||p.sections.length||p.outputs.length?48:0}px 0 16px" class="mono">LinkedIn post${/ and /.test(p.posted)?"s":""}</h2><p class="muted" style="margin:0">Posted by ${e(profile.name)} in ${e(p.posted)}.</p>`:""}${benchRow(p.id,"",!p.results.length&&!p.sections.length&&!p.outputs.length&&!p.posted)}
  </div>`;
  const pg=$("#pg");if(pg)pg.innerHTML=`<nav class="pager" aria-label="More projects"><a href="project-${e(prev.id)}.html"><small>← Previous</small><b>${e(prev.title)}</b></a><a href="project-${e(next.id)}.html" style="text-align:right"><small>Next →</small><b>${e(next.title)}</b></a></nav>`;
  if(dz)import("./cad.js").then(m=>m.mountViewer($("#pdview"),dz,{mini:true})).catch(()=>{});
  else if(p.model&&p.model!=="none")import("./proc3d.js").then(m=>m.mountScene($("#pdview"),{focus:p.model,mini:true})).catch(()=>{});
 },
 designs(){
  const bar=$("#dfilter"),grid=$("#dgrid");
  const fs=["all",...Object.keys(FAMILIES).filter(f=>DESIGNS.some(d=>d.family===f))];
  bar.innerHTML=fs.map(f=>`<button class="chip" data-f="${f}" aria-pressed="${f==="all"}">${f==="all"?"All designs":e(FAMILIES[f][0])} <span class="mono muted">${f==="all"?DESIGNS.length:DESIGNS.filter(d=>d.family===f).length}</span></button>`).join("");
  const show=f=>{grid.innerHTML=DESIGNS.filter(d=>f==="all"||d.family===f).map(dCard).join("");bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f));reveal()};
  bar.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b)show(b.dataset.f)});
  show("all");
 },
 design(){
  const sid=document.body.dataset.id,id=sid||new URLSearchParams(location.search).get("id");const i=DESIGNS.findIndex(d=>d.id===id);const d=DESIGNS[i];
  if(d&&!sid){location.replace(`design-${encodeURIComponent(d.id)}.html`);return}
  if(!d){$("#dd").innerHTML=`<div class="page-hd"><div class="wrap"><h1>Design not found</h1><p class="lede"><a href="designs.html">See all designs</a></p></div></div>`;return}
  document.title=d.title+" · CAD lab · Mohammadreza Jahanbakhsh";
  document.querySelector('meta[name=description]')?.setAttribute("content",d.short);
  const prev=DESIGNS[(i-1+DESIGNS.length)%DESIGNS.length],next=DESIGNS[(i+1)%DESIGNS.length];
  const proj=d.project&&projects.find(p=>p.id===d.project);
  const recon=/^Reconstruction|after a published|rebuild of a published/i.test(d.kind);
  $("#dd").innerHTML=`<header class="page-hd grid-fade d-hd" style="--c:${famC(d.family)}"><div class="wrap">
   <p class="eyebrow"><a href="designs.html" style="text-decoration:none">CAD lab</a> / ${e(FAMILIES[d.family][0])}</p>
   <h1>${e(d.title)}</h1>
   <p class="lede">${e(d.short)}</p>
   <p class="d-meta"><span class="tag"><i></i>${e(d.kind)}</span>${d.versions?`<span class="tag">${d.versions.length} versions</span>`:`<span class="tag">${d.parts} parts</span>`}${d.envelope?`<span class="tag">${e(envTxt(d))}</span>`:""}</p>
  </div></header>
  <section class="cadv" aria-label="Interactive CAD model"><div class="wrap">
   <div class="v-wrap" id="vwrap">
    <div class="v-versions" role="group" aria-label="Design versions" hidden></div>
    <div class="v-tools" role="toolbar" aria-label="CAD tools">
     <div class="tg-g" aria-label="Views"><button type="button" data-t="view:iso">Iso</button><button type="button" data-t="view:front">Front</button><button type="button" data-t="view:side">Side</button><button type="button" data-t="view:top">Top</button></div>
     <label class="rng"><span>Explode</span><input type="range" data-c="explode" min="0" max="100" value="0"></label>
     <div class="sec-g"><label class="sw"><input type="checkbox" data-c="section"><span>Section</span></label><select data-c="axis" disabled aria-label="Section axis"><option value="x">X</option><option value="y">Y</option><option value="z">Z</option></select><input type="range" data-c="secat" min="0" max="100" value="100" disabled aria-label="Section position"></div>
     <div class="tg-g"><button type="button" data-t="xray" aria-pressed="false">X-ray</button><button type="button" data-t="edges" aria-pressed="true">Edges</button><button type="button" data-t="notes" aria-pressed="false">Notes</button><button type="button" data-t="dims" aria-pressed="false">Dimensions</button><button type="button" data-t="rotate" aria-pressed="true">Spin</button></div>
    </div>
    <div class="v-stage"><div class="v-load"><span>Loading CAD</span></div><div class="v-ovl" role="group" aria-label="View actions"><button type="button" data-t="reset" title="Reset the model and the view">Reset</button><button type="button" data-t="shot" title="Save the current view as a PNG image">Save PNG</button><button type="button" data-t="full" title="Show the viewer in full screen">Full screen</button></div></div>
    <aside class="v-side" aria-label="Parts and layers">
     <div class="v-info" hidden aria-live="polite"></div>
     <div class="v-layers" hidden><div class="v-th"><b>Layers</b><span class="mono v-sub">show or hide</span></div><div class="v-lb" role="group" aria-label="Layers"></div></div>
     <div class="v-tree"><div class="v-th"><b>Parts</b><span class="v-count mono"></span></div><input type="search" placeholder="Find a part" aria-label="Find a part"><ul></ul></div>
    </aside>
   </div>
   <p class="v-hint mono">Drag to orbit · right-drag or two fingers to pan · scroll to zoom · click a part to select it · double-click to focus</p>
  </div></section>
  <div class="wrap sec d-body">
   <div class="d-cols">
    <div><h2 class="mono h-s">Key dimensions</h2><table class="facts"><tbody>${d.facts.map(([k,v])=>`<tr><th scope="row">${e(k)}</th><td>${e(v)}</td></tr>`).join("")}</tbody></table></div>
    <div><h2 class="mono h-s">Design notes</h2><div class="prose">${d.notes.map(n=>`<p>${e(n)}</p>`).join("")}</div><p class="status"><b>Status</b>${e(d.status)}</p></div>
   </div>
   ${d.flow?flowChart(d):""}
   ${d.calc?calcBlock(d.calc):""}
   ${d.sources.length?`<h2 class="mono h-s">${recon?"Source of the reconstruction":"Sources"}</h2><ol class="srcs">${d.sources.map(([t,u])=>`<li><a href="${e(u)}">${e(t)}</a></li>`).join("")}</ol>`:""}
   ${d.renders.length?`<h2 class="mono h-s">Renders from the design package</h2><div class="renders">${d.renders.map(([f,c])=>`<figure class="rv"><a href="assets/img/cad/${e(d.id)}/${e(f)}"><img src="assets/img/cad/${e(d.id)}/${e(f)}" alt="${e(c)}" loading="lazy"></a><figcaption>${e(c)}</figcaption></figure>`).join("")}</div>`:""}
   ${d.videos?`<h2 class="mono h-s">Presentation clips</h2><div class="vids">${d.videos.map(([v,po,c])=>`<figure class="rv"><video src="${e(v)}" poster="${e(po)}" muted loop playsinline preload="none" controls></video><figcaption>${e(c)}</figcaption></figure>`).join("")}</div>`:""}
   ${benchRow(d.id,"h-s")}
   <h2 class="mono h-s">Files</h2>
   <ul class="outs"><li><a href="${e(d.model.glb)}" download><span>Web 3D model of this design (glTF binary, opens in any glTF viewer)</span><span>.glb ↓</span></a></li>${proj?`<li><a href="project-${e(proj.id)}.html"><span>Related project: ${e(proj.title)}</span><span>project →</span></a></li>`:""}</ul>
  </div>`;
  const pg=$("#pg");if(pg)pg.innerHTML=`<nav class="pager" aria-label="More designs"><a href="design-${e(prev.id)}.html"><small>← Previous</small><b>${e(prev.title)}</b></a><a href="design-${e(next.id)}.html" style="text-align:right"><small>Next →</small><b>${e(next.title)}</b></a></nav>`;
  import("./cad.js").then(m=>m.mountCadPage($("#vwrap"),d)).catch(err=>{console.warn(err);$("#vwrap").classList.add("noscene")});
  if(d.flow){document.body._flow=d.flow;wireFlow()}
  if(d.calc)wireCalc(d.calc);
  const vids=document.querySelectorAll(".vids video");
  if(vids.length&&"IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const vo=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.preload="auto";en.target.play().catch(()=>{})}else en.target.pause()}),{threshold:0.4});vids.forEach(v=>vo.observe(v))}
 },
 posts(){ // the list is static HTML written by tools/publish_posts.py; this only adds the type filter
  const bar=$("#pfilter"),cards=[...document.querySelectorAll("#plist [data-type]")];
  if(!bar)return;if(cards.length<2){bar.remove();return}
  const T={article:"Journal articles",preprint:"Preprints",code:"Code",design:"CAD designs",project:"Projects"};
  const n=t=>cards.filter(c=>t==="all"||c.dataset.type===t).length;
  const ts=["all",...Object.keys(T).filter(t=>n(t))];
  bar.innerHTML=ts.map(t=>`<button class="chip" type="button" data-t="${t}" aria-pressed="${t==="all"}">${t==="all"?"All":e(T[t])} <span class="mono muted">${n(t)}</span></button>`).join("");
  const show=t=>{cards.forEach(c=>c.hidden=!(t==="all"||c.dataset.type===t));bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));reveal()};
  bar.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b){show(b.dataset.t);history.replaceState(null,"",b.dataset.t==="all"?"posts.html":"posts.html?type="+b.dataset.t)}});
  const q=new URLSearchParams(location.search).get("type");if(ts.includes(q))show(q);
 },
 publications(){
  $("#pubs").innerHTML=pubs.map(pubRow).join("");
  $("#pre").innerHTML=pre.map(preRow).join("");
  const by={};code.forEach(c=>{(by[c[1].slice(0,4)]??=[]).push(c)});
  $("#code").innerHTML=Object.keys(by).sort().reverse().map(y=>`<div class="cy">${y}</div><ul class="code">${by[y].map(c=>`<li class="rv" style="--c:${col(c[4])}"><div class="h"><a href="${e(c[5])}">${e(c[0])}</a><span class="d">${fmt(c[1])} · ${e(SHORT[c[4]])}</span><span class="lg">${e(c[2])}</span></div><p>${e(c[3])}</p></li>`).join("")}</ul>`).join("");
 },
 contact(){
  $("#links").innerHTML=[...profile.links,...(profile.chat||[])].map(([k,v,u,a])=>`<a class="card frame rv" href="${e(u)}" rel="${a?"":"me "}noopener"><span class="k">${e(k)}</span><span class="v">${e(v)}</span><span class="arr">${e(a||"Open profile")} ↗</span></a>`).join("");
 }
};
R[page]?.();

/* ---------- reveal on scroll ---------- */
function reveal(){
 const els=document.querySelectorAll(".rv:not(.in)");
 if(!("IntersectionObserver" in window)){els.forEach(x=>x.classList.add("in"));return}
 io??=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{rootMargin:"0px 0px -8% 0px"});
 els.forEach(x=>io.observe(x));
}
reveal();
