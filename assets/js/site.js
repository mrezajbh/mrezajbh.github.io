// Shared layout (header, footer, menu, reveal) and page renderers. Content comes from data.js.
import {SITE} from "./data.js";
const {TOP,SHORT,jobs,grants,pubs,pre,code,profile,education,skills,courses,languages,projects}=SITE;

const e=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=s=>document.querySelector(s);
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmt=d=>{const[y,m]=d.split("-").map(Number);return MON[m-1]+" "+y};
const bold=a=>e(a).replace(/(M\.\s?(?:R\.\s?)?Jahanbakhsh)/g,"<b>$1</b>");
const col=t=>TOP[t]?TOP[t][1]:"var(--cad)";
const page=document.body.dataset.page;
let io;
document.documentElement.classList.remove("no-js");

/* ---------- header and footer ---------- */
const NAV=[["index.html","Home","home"],["about.html","About","about"],["research.html","Research","research"],["projects.html","Projects","projects"],["publications.html","Publications","publications"],["contact.html","Contact","contact"]];
const cur=page==="project"?"projects":page;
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
 <div class="mono" style="flex-basis:100%">© ${new Date().getFullYear()} ${e(profile.name)} · 3D scene built with three.js · illustrative models, not to scale</div>
</div>`;

/* ---------- shared pieces ---------- */
const themeCount=t=>pubs.filter(p=>p[7]===t).length+pre.filter(p=>p[5]===t).length+code.filter(c=>c[4]===t).length+grants.filter(g=>g[5]===t).length;
const projCard=p=>`<a class="card frame pc rv" href="project.html?id=${e(p.id)}" style="--c:${col(p.theme)}">
 <span class="tag"><i></i>${e(SHORT[p.theme])}${p.year?` · ${e(p.year)}`:""}</span>
 <h3>${e(p.title)}</h3><p>${e(p.summary)}</p>
 ${p.results[0]?`<span class="res">${e(p.results[0])}</span>`:""}
 <span class="foot"><span>${p.outputs.length?`${p.outputs.length} output${p.outputs.length>1?"s":""}`:"Project"}</span><span class="go">Open →</span></span></a>`;
const pubRow=p=>`<div class="row rv"><span class="yr">${e(p[4])}</span><div><span class="ti">${e(p[0])}</span><span class="au">${bold(p[1])}</span><span class="vn"><i>${e(p[2])}</i><span>${e(p[3])}</span><a href="https://doi.org/${e(p[5])}">doi:${e(p[5])}</a></span>${p[8]?`<span class="kr">${e(p[8])}</span>`:""}</div></div>`;
const preRow=p=>`<div class="row rv"><span class="yr">${e(p[2])}</span><div><span class="ti">${e(p[0])}</span><span class="au">${bold(p[1])}</span><span class="vn"><i>SSRN</i><a href="https://doi.org/${e(p[3])}">doi:${e(p[3])}</a></span>${p[6]?`<span class="kr">${e(p[6])}</span>`:""}</div></div>`;
const stats=()=>`<div class="stats rv">${profile.stats.map(([b,s])=>`<div><b>${e(b)}</b><span>${e(s)}</span></div>`).join("")}</div>`;

function timeline(el){
 const T0=Date.UTC(2020,0,1),T1=Date.UTC(2027,0,1);
 const pos=d=>{const[y,m,dd]=d.split("-").map(Number);return (Date.UTC(y,m-1,dd)-T0)/(T1-T0)*100};
 const items=[...pubs.map(p=>({t:p[7],d:p[6],k:"art",n:p[2]+": "+p[0]})),...pre.map(p=>({t:p[5],d:p[4],k:"pre",n:"SSRN: "+p[0]})),...code.map(c=>({t:c[4],d:c[1],k:"cd",n:"Code: "+c[0]})),...grants.map(g=>({t:g[5],d:g[4],k:"grant",n:"Grant: "+g[0]}))];
 const order=["plasma","h2","co2","proc","energy","other"],yrs=[2020,2021,2022,2023,2024,2025,2026,2027];
 const lanes=order.map(t=>{const its=items.filter(i=>i.t===t).sort((a,b)=>a.d<b.d?-1:1);const placed=[];
  const marks=its.map(i=>{const x=pos(i.d);let lv=0;while(placed.some(p=>p.lv===lv&&Math.abs(p.x-x)<1.7))lv++;placed.push({x,lv});const off=[0,-13,13,-6,6][lv%5];
   return `<i class="m ${i.k}" style="left:${x.toFixed(2)}%;top:calc(50% + ${off}px);background:${col(t)}" title="${e(fmt(i.d)+" · "+i.n)}"></i>`}).join("");
  return `<div class="lane"><div class="nm"><i style="background:${col(t)}"></i>${e(SHORT[t])}</div><div class="trk">${yrs.map(y=>`<span class="yl" style="left:${pos(y+"-01-01")}%"></span>`).join("")}${marks}</div><div class="n">${its.length}</div></div>`}).join("");
 const per={};items.forEach(i=>{const y=i.d.slice(0,4);per[y]=(per[y]||0)+1});
 el.innerHTML=lanes+`<div class="axis"><div></div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${pos(y+"-07-01").toFixed(2)}%">${y}</span>`).join("")}</div><div></div></div><div class="axis tot"><div class="nm">Items per year</div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${pos(y+"-07-01").toFixed(2)}%"><b>${per[y]||0}</b></span>`).join("")}</div><div class="n">${items.length}</div></div>`;
 return {per,total:items.length};
}

/* ---------- pages ---------- */
const R={
 home(){
  $("#stats").innerHTML=stats();
  $("#themes").innerHTML=["plasma","h2","co2","proc","energy"].map(t=>`<a class="card frame theme rv" href="research.html#${t}" style="--c:${col(t)}"><span class="tag"><i></i>${e(SHORT[t])}</span><h3>${e(TOP[t][0])}</h3><span class="count">${themeCount(t)} outputs · articles, preprints, code, grants</span></a>`).join("");
  $("#featured").innerHTML=projects.slice(0,3).map(projCard).join("");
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
  $("#grants").innerHTML=grants.map(g=>`<div class="grant rv"><b>${e(g[0])}</b><span class="amt">DKK ${g[2].toLocaleString("en-US")}</span><span class="meta">${e(g[1])} · ${e(g[3])}</span><span class="bar"><i style="--w:${g[2]/150000}"></i></span></div>`).join("");
  $("#areas").innerHTML=["plasma","h2","co2","proc","energy"].map((t,i)=>{
   const P=pubs.filter(p=>p[7]===t),S=pre.filter(p=>p[5]===t),C=code.filter(c=>c[4]===t),G=grants.filter(g=>g[5]===t),J=projects.filter(p=>p.theme===t);
   return `<section id="${t}" class="sec${i?" tight":""}" style="--c:${col(t)}"><div class="sec-hd"><div><span class="num">0${i+1} / ${e(SHORT[t]).toUpperCase()}</span><h2>${e(TOP[t][0])}</h2></div><span class="tag"><i></i>${P.length} articles · ${S.length} preprints · ${C.length} code · ${G.length} grants</span></div>
   ${J.length?`<div class="cards" style="margin-bottom:28px">${J.map(projCard).join("")}</div>`:""}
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
  const id=new URLSearchParams(location.search).get("id");const i=projects.findIndex(p=>p.id===id);const p=projects[i];
  if(!p){$("#pd").innerHTML=`<div class="page-hd"><div class="wrap"><h1>Project not found</h1><p class="lede"><a href="projects.html">See all projects</a></p></div></div>`;return}
  document.title=p.title+" · Mohammadreza Jahanbakhsh";
  document.querySelector('meta[name=description]')?.setAttribute("content",p.summary);
  const prev=projects[(i-1+projects.length)%projects.length],next=projects[(i+1)%projects.length];
  $("#pd").innerHTML=`<header class="page-hd grid-fade" style="--c:${col(p.theme)}"><div class="wrap pd-hd">
   <div><p class="eyebrow"><a href="projects.html" style="text-decoration:none">Projects</a> / ${e(SHORT[p.theme])}</p><h1 style="font-size:clamp(32px,4.6vw,54px)">${e(p.title)}</h1><p class="lede">${e(p.summary)}</p>
   <p style="margin-top:20px"><span class="tag"><i></i>${e(TOP[p.theme][0])}${p.year?` · ${e(p.year)}`:""}</span></p></div>
   ${p.model&&p.model!=="none"?`<div class="pd-view" id="pdview"><span class="cap">Illustrative 3D model · drag to rotate</span></div>`:""}
  </div></header>
  <div class="wrap sec">
   ${p.results.length?`<h2 style="font-size:22px;margin:0 0 16px" class="mono">Key figures</h2><ul class="results">${p.results.map(r=>`<li class="rv">${e(r)}</li>`).join("")}</ul>`:""}
   ${p.sections.length?`<div class="prose" style="margin-top:24px">${p.sections.map(s=>`<h2>${e(s.h)}</h2>${(s.p||[]).map(x=>`<p>${e(x)}</p>`).join("")}${s.img?`<figure><img src="${e(s.img)}" alt="${e(s.cap||"")}" loading="lazy"><figcaption>${e(s.cap||"")}</figcaption></figure>`:""}`).join("")}</div>`:""}
   ${p.outputs.length?`<h2 style="font-size:22px;margin:48px 0 16px" class="mono">Outputs</h2><ul class="outs">${p.outputs.map(([l,u])=>`<li><a href="${e(u)}"><span>${e(l)}</span><span>${e(new URL(u).hostname.replace("www.",""))} ↗</span></a></li>`).join("")}</ul>`:""}
   <nav class="pager" aria-label="More projects"><a href="project.html?id=${e(prev.id)}"><small>← Previous</small><b>${e(prev.title)}</b></a><a href="project.html?id=${e(next.id)}" style="text-align:right"><small>Next →</small><b>${e(next.title)}</b></a></nav>
  </div>`;
  if(p.model&&p.model!=="none")import("./scene.js").then(m=>m.mountScene($("#pdview"),{focus:p.model,mini:true})).catch(()=>{});
 },
 publications(){
  $("#pubs").innerHTML=pubs.map(pubRow).join("");
  $("#pre").innerHTML=pre.map(preRow).join("");
  const by={};code.forEach(c=>{(by[c[1].slice(0,4)]??=[]).push(c)});
  $("#code").innerHTML=Object.keys(by).sort().reverse().map(y=>`<div class="cy">${y}</div><ul class="code">${by[y].map(c=>`<li class="rv" style="--c:${col(c[4])}"><div class="h"><a href="${e(c[5])}">${e(c[0])}</a><span class="d">${fmt(c[1])} · ${e(SHORT[c[4]])}</span><span class="lg">${e(c[2])}</span></div><p>${e(c[3])}</p></li>`).join("")}</ul>`).join("");
 },
 contact(){
  $("#links").innerHTML=profile.links.map(([k,v,u])=>`<a class="card frame rv" href="${e(u)}" rel="me noopener"><span class="k">${e(k)}</span><span class="v">${e(v)}</span><span class="arr">Open profile ↗</span></a>`).join("");
 }
};
R[page]?.();

/* ---------- reveal on scroll ---------- */
function reveal(){
 const els=document.querySelectorAll(".rv:not(.in),.grant:not(.in)");
 if(!("IntersectionObserver" in window)){els.forEach(x=>x.classList.add("in"));return}
 io??=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{rootMargin:"0px 0px -8% 0px"});
 els.forEach(x=>io.observe(x));
}
reveal();
