import{$D,$P,$Z}from"./i18n.js";// Shared layout (header, footer, menu, reveal) and page renderers. Content comes from data.js.
import {SITE} from "./data.js";
import {DESIGNS,FAMILIES} from "./designs.js";
import {PICS,NEAR} from "../../../assets/js/pics.js";
import {APART} from "./apart-data.js";
import "./search.js";   // the search: opened by the button in the header, by "/" and by Ctrl+K
const {TOP,SHORT,jobs,pubs,pre,code,profile,education,skills,courses,languages,projects}=SITE;

const e=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=s=>document.querySelector(s);
const MON=["jan.","feb.","marts","april","maj","juni","juli","aug.","sept.","okt.","nov.","dec."];
const fmt=d=>{const[y,m]=d.split("-").map(Number);return MON[m-1]+" "+y};
const bold=a=>e(a).replace(/(M\.\s?(?:R\.\s?)?Jahanbakhsh)/g,"<b>$1</b>");
// a title in which a short word with hyphens stays on one line (class nb, not on phones), an article with its noun and a number with its unit
const whole=s=>e(s).replace(/[\w₂]+(?:-[\w₂]+)+/g,m=>m.length<=18?`<span class="nb">${$D(m)}</span>`:m).replace(/\b(an?|the) /gi,"$1\u00a0").replace(/(\d) (?=(?:GHz|L\/min|kW|MW|kPa|bar|°C)(?!\w))/g,"$1\u00a0");
const col=t=>TOP[t]?`var(--t-${t})`:"var(--t-other)";
const page=document.body.dataset.page;
// project or CAD design -> its calculator (a unit of the process bench, which has a page of its own)
const BENCH_OF={"plasma-co2-methanol":"plant","geothermal-plasma-ammonia":"dbd","microwave-plasma-reactor":"mw","multilayer-dbd-module":"dbd","pemfc-ceo2-tic":"fc","co2-to-co-heat-recovery":"ga","pinn-co2-amines":"cc",
 "pem-electrolyzer-ohmic-overpotential":"pem","electrolyzer-simulation-python":"pem","pem-electrolyzer-gas-crossover-julia":"pem","pem-electrolyzer-dataset-neural-networks":"pem",
 "pem-fuel-cell-model":"fc","pem-fuel-cell-temperature-simulator":"fc","fuel-cell-stack-correlations-review":"fc",
 "e-methanol-denmark-optimization":"plant","renewable-ammonia-denmark-tea":"plant","ammonia-plasma-cracking-energy-balance":"plant","plasma-experimental-factors-toolkit":"dbd",
 "co2-capture-cost-model":"cc","amine-co2-equilibrium-python":"cc","co2-absorption-amines-hysys":"cc",
 "three-pass-mw":"mw","mw-co2-plasma":"mw","reverse-vortex-gap":"ga","mrgap-five-node":"ga","planar-1lmin":"ga","planar-rev-b":"ga","tubular-dbd":"dbd","dbd-module-rev2":"dbd"};
const BENCH_N={plant:"Vind og sol til brændstof",pem:"PEM-elektrolysør",fc:"PEM-brændselscelle",mw:"Mikrobølgeplasma",ga:"Glidende lysbue",dbd:"DBD-plasma",cc:"CO₂-fangst"};
/* research theme -> its section of the Tools page */
const TOOLS_AT={plasma:"plasma",h2:"h2",co2:"co2",proc:"reactions",energy:"energy"};
/* the page of each calculator (the same names as in src/bench/units.js) */
export const UNIT_PAGE={plant:"../tool-wind-solar-fuel.html",pem:"../tool-pem-electrolyzer.html",fc:"../tool-pem-fuel-cell.html",mw:"../tool-microwave-plasma-co2.html",ga:"../tool-gliding-arc-co2.html",dbd:"../tool-dbd-plasma-ammonia.html",cc:"../tool-co2-capture-minimum-work.html"};
/* the tools that belong to a project: links above the way to its calculator */
const EQ="../tool-reaction-equilibrium.html?s=";
const TOOL_OF={"e-methanol-denmark-optimization":[["../tool-e-methanol-plant.html","Udforsk anlægget: pris, størrelser og året","Udforsk e-methanolanlægget"],["../tool-levelized-cost.html?t=methanol","Udjævnet omkostning for methanol af brint og CO2, med offentliggjorte omkostninger"]],
 "compressor-power-capex-python":[["../tool-gas-compression.html","Gaskompression med tilstandsligninger for reelle gasser","Gaskompression"]],"renewable-ammonia-denmark-tea":[["../tool-ammonia-plant.html","Udforsk anlægget: pris, størrelser og året","Udforsk ammoniakanlægget"],[EQ+"ammonia","Ligevægten i ammoniaksyntesen"],["../tool-levelized-cost.html?t=ammonia","Udjævnet omkostning for ammoniak med offentliggjorte omkostninger, trin for trin"]],"ammonia-plasma-cracking-energy-balance":[[EQ+"cracking","Ligevægten i ammoniakspaltning"]],
 "plasma-co2-methanol":[[EQ+"methanol","Ligevægten for methanol af CO2"]],"co2-to-co-heat-recovery":[[EQ+"co2","Ligevægten i spaltning af CO2"]],"solar-co2-decomposition-reactor":[[EQ+"co2","Ligevægten i spaltning af CO2"]],
 "microwave-plasma-reactor":[[EQ+"dry","Ligevægten i reformering af methan og CO2"]],"methane-partial-oxidation-hydrogen-co2":[[EQ+"partial","Ligevægten i partiel oxidation af methan"]],"autothermal-reforming-carbon-capture-hysys":[[EQ+"steam","Ligevægten i dampreformering"]]};
const toolLinks=id=>TOOL_OF[id]?`<section class="tlk"><h2>Værktøjer til dette projekt</h2><p class="btns">${TOOL_OF[id].map(([h,t])=>`<a class="btn" href="${h}">${$D(t)} ${$D(ARR)}</a>`).join("")}</p></section>`:"";
/* the way to the calculator of a project or design: a still of the unit at work; the planar gliding arcs open with planar blades */
const PLANAR=["planar-1lmin","planar-rev-b"];
const benchCard=id=>{const u=BENCH_OF[id];if(!u)return"";const flat=PLANAR.includes(id),n=`../assets/img/bench/run/${u==="ga"?(flat?"ga-flat":"ga-gap"):u}`;
 return `<section class="bn"><a href="${UNIT_PAGE[u]}${flat?"?geo=flat":""}"><picture><source media="(max-width:720px)" type="image/avif" srcset="${n}-m.avif"><source media="(max-width:720px)" srcset="${n}-m.webp"><source type="image/avif" srcset="${n}-s.avif 1280w, ${n}.avif 2560w" sizes="(max-width:1360px) 102vw, 1400px"><img src="${n}-s.webp" alt="" width="1280" height="500" loading="lazy" decoding="async"></picture><div class="t"><p>Beregner</p><h2>Regn på det: ${$D(e(BENCH_N[u]))}</h2><span class="btn">Åbn beregneren ${$D(ARR)}</span></div><span class="what">Illustration</span></a></section>`};
/* ---------- chemical formulas: the number stands low; the text itself stays "CO2" for search, copying and screen readers ---------- */
const FORM=/\b(CO|CeO|HCO|CH|CuCl|NH|H|O|N)([2-4])(?=O?(?!\w))/;
function formulas(root){
 const W=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>FORM.test(n.data)&&!n.parentElement.closest("script,style,svg,sub,code,pre,textarea,option")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}),L=[];while(W.nextNode())L.push(W.currentNode);
 for(let n of L){if(/flex|grid/.test(getComputedStyle(n.parentElement).display)){const w=document.createElement("span");n.replaceWith(w);w.append($Z($D(n)))}   // one piece in a row
  for(let m;m=FORM.exec(n.data);){const d=n.splitText(m.index+m[1].length),s=document.createElement("sub");n=d.splitText(1);s.textContent=$Z($D(d.data));d.replaceWith(s)}}
}

/* ---------- another choice or order of cards: those that stay travel to their new place, new ones fade in ---------- */
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function regroup(cards,change,{time=540,lag=0}={}){
 const H=innerHeight,near=q=>q&&q.bottom>-H*.4&&q.top<H*1.4,A=cards.map(c=>c.hidden?null:c.getBoundingClientRect());change();
 if(calm()||!cards[0]||!cards[0].animate)return;
 cards.forEach((c,n)=>{if(c.hidden)return;const a=A[n],z=c.getBoundingClientRect();c.classList.add("in");if(!near(z))return;
  c.animate(near(a)?[{transform:`translate(${a.x-z.x}px,${a.y-z.y}px)`},{transform:"none"}]:[{opacity:0,transform:"translateY(22px)"},{opacity:1,transform:"none"}],{duration:time,delay:n*lag,easing:"cubic-bezier(.35,.4,.1,1)",fill:"backwards"})});
}

let io;
document.documentElement.classList.remove("no-js");

/* ---------- header and footer ---------- */
const NAV=[["index.html","Forside","home"],["research.html","Forskning","research"],["projects.html","Projekter","projects"],["../tools.html","Værktøjer","tools"],["../game.html","Spil","game"],["publications.html","Publikationer","publications"],["../literature.html","Litteratur","literature"],["designs.html","CAD-lab","designs"],["../posts.html","Indlæg","posts"],["about.html","Om mig","about"],["contact.html","Kontakt","contact"],["cv.html","CV","cv"]];
const cur=page==="project"?"projects":page==="design"?"designs":page==="post"?"posts":page==="tool"?"tools":page;
const hdr=$("#hdr"),root=document.documentElement;
/* languages: the English page is the original, da/ and ar/ hold its Danish and Arabic versions. A page names its versions in its head
   (link rel="alternate" hreflang), and the switch in the header offers them, each under its own name for itself */
const LANGS=[["en","English"],["da","Dansk"],["ar","العربية"]],lang=root.lang||"en",up=lang==="en"?"":"../";
const file=(document.querySelector('link[rel="canonical"]')?.getAttribute("href")||"").split("/").pop()||"index.html";
const vers=LANGS.filter(([l])=>document.querySelector(`link[rel="alternate"][hreflang="${l}"]:not([type])`));
const langLinks=vers.length<2?"":vers.map(([l,n])=>`<a href="${up}${l==="en"?"":l+"/"}${file}" hreflang="${l}" lang="${l}"${l===lang?' aria-current="true"':""}>${$D(n)}</a>`).join("");
/* motion: MO is true unless the visitor asks for reduced motion (then nothing below moves and no extra element is made).
   m-live tells the style sheet that this script runs, so parts that wait for it need not be shown without it. After six seconds
   the style sheet has shown them on its own: a script that starts later (m-late) leaves them shown and moves nothing either */
const LATE=performance.now()>6e3,MO=!calm()&&!LATE;root.classList.add("m-live");if(LATE)root.classList.add("m-late");if(MO)root.classList.add("m-on");
/* a chart draws in from the left when it first comes into view. Every chart says "chart:new" on its box when it is made;
   the box gets the class dw, then on, and the style sheet opens the chart */
if(MO&&"IntersectionObserver" in window){const known=new WeakSet;
 document.addEventListener("chart:new",ev=>{const box=ev.target;if(known.has(box))return;known.add(box);box.classList.add("dw");
  new IntersectionObserver((es,o)=>{if(!es.some(x=>x.isIntersecting))return;o.disconnect();box.classList.add("on");setTimeout(()=>box.classList.remove("dw","on"),1600)},{rootMargin:"0px 0px -12% 0px"}).observe(box)})}
hdr.innerHTML=$Z(`<div class="in">
 <a class="logo" href="index.html" aria-label="${$D(e(profile.name))}, forside"><img src="../assets/img/favicon.svg" alt="" width="36" height="36"><span class="fn">${$D(e(profile.name))}</span><span class="sn">M. Jahanbakhsh</span></a>
 <nav class="nav" id="nav" aria-label="Hovedmenu">${NAV.map(([h,l,k])=>`<a href="${h}"${k==="home"?' class="home"':""}${k===cur?' aria-current="page"':""}>${$D(l)}</a>`).join("")}${langLinks?`<span class="nav-l">${$D(langLinks)}</span>`:""}</nav>
 <button class="srch" type="button" data-search aria-haspopup="dialog" aria-keyshortcuts="/ Control+K" aria-label="Søg på dette websted" title="Søg (tryk på /)"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.7" cy="8.7" r="5.5"/><path d="m12.8 12.8 4.6 4.6"/></svg></button>
 ${langLinks?`<details class="lng"><summary aria-label="Sprog" title="Sprog"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.6"/><path d="M2.6 10h14.8M10 2.4c4.6 4.6 4.6 10.6 0 15.2M10 2.4c-4.6 4.6-4.6 10.6 0 15.2"/></svg><span>${$D(lang.toUpperCase())}</span></summary><div class="lng-m">${$D(langLinks)}</div></details>`:""}
 <button class="mode" type="button" aria-label="Skift mellem lys og mørk"><svg class="moon" viewBox="0 0 20 20" aria-hidden="true"><path d="M16.6 12.2A7 7 0 0 1 7.8 3.4a7 7 0 1 0 8.8 8.8Z"/></svg><svg class="sun" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4"/></svg></button>
 <button class="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
</div>`);
const mb=$(".menu"),nv=$("#nav");
const menu=o=>{mb.setAttribute("aria-expanded",o);nv.classList.toggle("open",o);hdr.classList.toggle("menu-open",o)};
mb.addEventListener("click",()=>menu(mb.getAttribute("aria-expanded")!=="true"));
nv.addEventListener("click",ev=>{if(ev.target.closest("a"))menu(false)});
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&nv.classList.contains("open")){menu(false);mb.focus()}});
/* one mark for the whole menu: it stands under the page that is open, travels to the entry under the pointer or the keyboard focus,
   and goes back. On a page change the browser moves it from the old entry to the new one (view transition "navi") */
if(MO){const ind=document.createElement("i");ind.className="nav-i";ind.setAttribute("aria-hidden","true");nv.append($Z($D(ind)));
 const here=nv.querySelector("[aria-current]");let at;
 const put=(a,jump)=>{if(a===at&&!jump)return;at=a;
  if(!a||!a.offsetParent||getComputedStyle(nv).position==="fixed"){ind.classList.remove("on");return}
  if(jump||!ind.classList.contains("on")){ind.style.transition="none";requestAnimationFrame(()=>requestAnimationFrame(()=>ind.style.transition=""))}   // no travel from nowhere
  const gap=parseFloat(getComputedStyle(a).paddingLeft);ind.style.width=a.offsetWidth-2*gap+"px";ind.style.translate=a.offsetLeft+gap+"px 0";ind.classList.add("on")};
 nv.addEventListener("pointerover",ev=>{const a=ev.target.closest("a");if(a&&ev.pointerType==="mouse")put(a)});
 nv.addEventListener("pointerleave",()=>put(here));
 nv.addEventListener("focusin",ev=>{const a=ev.target.closest("a");if(a&&a.matches(":focus-visible"))put(a)});
 nv.addEventListener("focusout",()=>put(here));
 put(here,true);new ResizeObserver(()=>put(at,true)).observe(nv);document.fonts?.ready.then(()=>put(at,true))}
/* a change of language keeps the place and the inputs of the page (they stand in its address) and is remembered in this browser. A visitor
   who asked for another language, here or in the settings of the browser, is offered it once; no page changes by itself */
{const box=$(".lng"),choose=l=>{try{localStorage.setItem("lang",l)}catch{}},links=a=>a.addEventListener("click",()=>{a.search=location.search;a.hash=location.hash;choose(a.hreflang)});
 document.querySelectorAll(".lng-m a,.nav-l a").forEach(links);
 if(box){document.addEventListener("click",ev=>{if(box.open&&!box.contains(ev.target))box.open=false});
  box.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&box.open){box.open=false;box.querySelector("summary").focus()}})}
 let want;try{want=localStorage.getItem("lang")}catch{}
 want=want||(navigator.languages||[navigator.language||""]).map(x=>x.slice(0,2).toLowerCase()).find(x=>LANGS.some(([l])=>l===x));
 const v=vers.find(([l])=>l===want),HINT={en:["This page is also in English.","Switch to English","Close this note"],da:["Denne side findes også på dansk.","Skift til dansk","Luk"],ar:["هذه الصفحة متوفرة بالعربية أيضًا.","التبديل إلى العربية","إغلاق"]};
 if(v&&want!==lang&&page!=="game"&&!navigator.webdriver)addEventListener("load",()=>setTimeout(()=>{const d=document.createElement("div"),[t,go,x]=HINT[want];d.className="lng-h";d.lang=want;d.dir=want==="ar"?"rtl":"ltr";
  d.innerHTML=$Z(`<p>${$D(t)}</p><a class="btn pri" href="${up}${want==="en"?"":want+"/"}${file}" hreflang="${want}">${$D(go)}</a><button type="button" aria-label="${x}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg></button>`);
  links(d.querySelector("a"));d.querySelector("button").addEventListener("click",()=>{choose(lang);d.remove()});document.body.append($Z($D(d)))},1200))}
// light or dark: the visitor's system decides until the switch is used; the choice stays in this browser only
const darkNow=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
$(".mode").addEventListener("click",ev=>{const t=darkNow()?"light":"dark",set=()=>{root.dataset.theme=t;try{localStorage.setItem("theme",t)}catch{}
  tint();dispatchEvent(new CustomEvent("themechange",{detail:t}))};
 if(!MO||!document.startViewTransition||root.classList.contains("m-theme"))return set();
 // the new look opens as a circle from the switch
 const r=ev.currentTarget.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)));
 root.classList.add("m-theme");const vt=document.startViewTransition(set);
 vt.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:620,easing:"cubic-bezier(.3,.1,.25,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{});
 vt.finished.finally(()=>root.classList.remove("m-theme"))});
const tint=()=>document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.content=darkNow()?"#0f1114":"#f3f4f6");   // the colour of a phone's browser bar follows the choice too
if(root.dataset.theme)tint();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(!root.dataset.theme)dispatchEvent(new CustomEvent("themechange",{detail:darkNow()?"dark":"light"}))});
const onScroll=()=>hdr.classList.toggle("scrolled",scrollY>24);
addEventListener("scroll",onScroll,{passive:true});onScroll();

$("#ftr").innerHTML=$Z(`<div class="wrap in">
 <div><b>${$D(e(profile.name))}</b><br>${$D(e(profile.role))}<br>${$D(e(profile.location))}</div>
 <nav aria-label="Sidefod">${NAV.map(([h,l])=>`<a href="${h}">${$D(l)}</a>`).join("")}</nav>
 <nav aria-label="Profiler">${profile.links.map(([k,,u])=>`<a href="${e(u)}" rel="me noopener">${$D(e(k))}</a>`).join("")}</nav>
 <div class="fine">© ${$D(new Date().getFullYear())} ${$D(e(profile.name))}. CAD-modellerne er konverteret fra de originale STEP-samlinger; alle andre renderede billeder er illustrationer. Renderet med Blender, levende 3D med three.js.${lang==="en"?"":` <span class="tr-n">Oversat fra engelsk med AI. <a href="${up}${file}" hreflang="en">Den engelske side</a> er originalen.</span>`}</div>
</div>`);

/* ---------- shared pieces ---------- */
const themeCount=t=>pubs.filter(p=>p[7]===t).length+pre.filter(p=>p[5]===t).length+code.filter(c=>c[4]===t).length;
/* width of a drawing sheet on a design page: alone, two beside each other, or as many as fit (see .renders in site.css) */
const sheetSizes=n=>n===1?"(max-width:980px) 92vw, 900px":n===2||n===4?"(max-width:799px) 92vw, (max-width:1370px) 45vw, 620px":"(max-width:799px) 92vw, (max-width:1240px) 45vw, 400px";
const ARR='<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
/* a studio picture: AVIF in up to four widths, so that it is sharp on every screen, and WebP for older browsers.
   Projects: assets/img/pj (a/<id>-<width>.avif, <id>.webp, s/<id>.webp), CAD designs: assets/img/cad (a, shot, thumbs).
   PICS holds the backdrop colours, so the frame has the right colour before the picture loads */
const PIC_W=[600,900,1200,2000];
// the widths in which the pictures stand, measured on the page: the browser chooses the file by them (card in a list, large card of the home page, head of a page, picture of a row, card of a design)
const W_CARD="(max-width:735px) 92vw, (max-width:1125px) 46vw, 410px",W_BIG="(max-width:845px) 92vw, (max-width:1285px) 46vw, 410px",W_HEAD="(max-width:860px) 100vw, (max-width:1185px) 86vw, (max-width:1535px) 1014px, (max-width:1788px) 66vw, 1180px",W_ROW="(max-width:560px) 92vw, (max-width:860px) 200px, 300px",W_DES="(max-width:602px) 92vw, (max-width:925px) 46vw, (max-width:1255px) 30vw, 300px";
const pic=(dir,id,o={})=>{const n=e(id),cad=dir==="cad",z=` sizes="${o.sizes||W_CARD}"`,a=`../assets/img/${dir}/a/${n}-`,big=`../assets/img/${cad?"cad/shot":"pj"}/${n}.webp`,small=`../assets/img/${cad?"cad/thumbs":"pj/s"}/${n}.webp`,sw=cad?800:600;
 return `<picture><source type="image/avif" srcset="${o.thumb?`${a}600.avif`:PIC_W.map(w=>`${a}${w}.avif ${w}w`).join(", ")}"${o.thumb?"":z}><img${o.cls?` class="${o.cls}"`:""} src="${o.thumb?small:big}"${o.thumb?"":` srcset="${small} ${sw}w, ${big} 1200w"${z}`} alt="${e(o.alt||"")}" width="${o.thumb?sw:1200}" height="${o.thumb?sw*3/4:900}"${o.now?' fetchpriority="high"':o.soon?"":' loading="lazy"'} decoding="async"></picture>`};
const pjImg=(id,o)=>pic("pj",id,o),pjT=(id,o={})=>pic("pj",id,{thumb:true,...o});
const kOf=id=>PICS[id]?`--k:${PICS[id][1]}`:"";
// the label on the picture of a page head opens the whole picture (without this script the link opens the file); f: its file without the ending, full: the largest one
const EXP=`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.6 2.5h3.9v3.9M13.5 2.5 9.4 6.6M6.4 13.5H2.5V9.6M2.5 13.5l4.1-4.1"/></svg>`;
const seeAll=(label,f,full,cap)=>`<a class="what" href="${f}.webp" data-full="${full}" data-cap="${e(cap)}">${$D(label)}<span class="vh">: vis hele billedet</span>${$D(EXP)}</a>`;
const sideFig=(id,cap)=>`<figure class="bfig rv"><a href="../assets/img/pj/${e(id)}.webp" data-full="../assets/img/pj/a/${e(id)}-2000.avif"><span class="pic" style="${kOf(id)}">${$D(pjImg(id,{alt:`Illustration: ${$D(cap)}`,sizes:"(max-width:860px) 92vw, 410px"}))}</span></a><figcaption>Illustration: ${$D(e(cap))}</figcaption></figure>`;
// the second picture of a project, wide: its scene from close by, between the work and the background reading
const nearFig=(p,own)=>{const b=`../assets/img/pj/n/${e(p.id)}`,l=own?"Rendering af min CAD-model, nærbillede":"Illustration, nærbillede";return NEAR[p.id]?`<div class="wrap"><figure class="near rv" style="--k:${NEAR[p.id]}"><a href="${b}.webp" data-full="${b}-2560.avif" data-cap="${l}: ${e(p.title)}"><picture><source type="image/avif" srcset="${b}-700.avif 700w, ${b}-1200.avif 1200w, ${b}-1800.avif 1800w, ${b}-2560.avif 2560w" sizes="(max-width:700px) 150vw, (max-width:1380px) 94vw, 1290px"><img src="${b}.webp" alt="${l}: ${e(p.title)}" width="1200" height="600" loading="lazy" decoding="async"></picture><span class="what">${$D(l)}<span class="vh">: vis hele billedet</span>${$D(EXP)}</span></a></figure></div>`:""};
// the same picture cut to the shape of another frame; sizes: the width of the whole picture there (its height fills the frame), not the width of the frame
const nearPic=(id,sizes)=>{const b=`../assets/img/pj/n/${e(id)}`;return `<picture><source type="image/avif" srcset="${[700,1200,1800].map(w=>`${b}-${w}.avif ${w}w`).join(", ")}" sizes="${sizes}"><img src="${b}.webp" alt="" width="1200" height="600" loading="lazy" decoding="async"></picture>`};
const projCard=(p,o={})=>`<a class="pc rv" href="project-${e(p.id)}.html" style="--c:${col(p.theme)}">
 <span class="pic" style="${kOf(p.id)}">${$D(pjImg(p.id,o))}</span>
 <span class="tag"><i></i>${$D(e(SHORT[p.theme]))}${p.year?` · ${$D(e(p.year))}`:""}</span>
 <h3>${$D(whole(p.title))}</h3><p>${$D(e(p.summary))}</p>${p.card||p.results[0]?`<span class="res">${$D(e(p.card||p.results[0]))}</span>`:""}</a>`;
const famC=f=>`var(--f-${f},var(--t-other))`;
const envTxt=d=>d.envelope?d.envelope.join(" × ")+" mm":"";
const dCard=d=>`<a class="dcard rv" href="design-${e(d.id)}.html" style="--c:${famC(d.family)}">
 <span class="pic" style="--k:${(PICS["cad-"+d.id]||["","#c9ced4"])[1]}">${$D(pic("cad",d.id,{alt:`Rendering af CAD-modellen ${$D(d.title)}`,sizes:W_DES}))}<picture><source type="image/avif" srcset="../assets/img/cad/apart/a/${e(d.id)}-600.avif 600w, ../assets/img/cad/apart/a/${e(d.id)}-900.avif 900w" sizes="${W_DES}"><img class="ap" src="../assets/img/cad/apart/${e(d.id)}.webp" alt="" width="800" height="600" loading="lazy" decoding="async"></picture></span>
 <span class="tag"><i></i>${$D(e(FAMILIES[d.family][0]))} · ${$D(e(d.year))}</span>
 <h3>${$D(whole(d.title))}</h3><p>${$D(e(d.short))}</p>
 <span class="kind">${$D(e(d.kind))}</span>
 <span class="meta"><span>${d.versions?`${$D(d.versions.length)} versioner`:`${$D(d.parts)} dele`}</span>${d.envelope?`<span>${$D(e(envTxt(d)))}</span>`:""}</span></a>`;
/* the tools of a paper or code release: those of the project that lists it, the same as on the project page.
   ROW_TOOL: a model that runs on the project page itself. NO_ROW_TOOL: rows that carry no tool link. */
const ROW_TOOL={"pem-electrolyzer-dataset-neural-networks":["project-pem-electrolyzer-dataset-neural-networks.html#network","Netværk til elektrolysestak"]};
const NO_ROW_TOOL=[];
const toolsOf=j=>{if(!j||NO_ROW_TOOL.includes(j.id))return [];const u=BENCH_OF[j.id],t=ROW_TOOL[j.id]||(TOOL_OF[j.id]||[]).map(([h,l,n])=>[h,n||l])[0];
 return [...(t?[[t[0],`Værktøj: ${$D(t[1])}`]]:[]),...(u?[[UNIT_PAGE[u]+(PLANAR.includes(j.id)?"?geo=flat":""),`Beregner: ${$D(BENCH_N[u])}`]]:[])]};
const toolLink=j=>toolsOf(j).map(([h,t])=>`<a class="pj" href="${h}">${$D(e(t))}</a>`).join("");
// a paper's project page, where a project lists that DOI among its outputs
const listedIn=u=>projects.find(x=>x.outputs.some(o=>o[1]===u)),projOf=doi=>listedIn("https://doi.org/"+doi);
// works with a picture of their own, because they have no project page or share it with another work: address -> name of the picture in assets/img/pj
const DOI="https://doi.org/",GH="https://github.com/mrezajbh/",OWN={[DOI+"10.2139/ssrn.4778877"]:"co2-hydrogen-sequence-model",[GH+"mrezajbh/blob/main/o2amiveMEA"]:"mea-ion-speciation",[GH+"mrezajbh/blob/main/pem_electrolyzer_complete.py"]:"pem-electrolyzer-adaptive-mesh",
 [DOI+"10.1021/acs.energyfuels.0c02116"]:"co2-splitting-dbd-open-gap",[DOI+"10.1016/j.jcou.2020.101398"]:"co2-splitting-foam-packing",[GH+"IPOM_IJHE"]:"equipment-cost-ipom-process",[GH+"ECM_plama_ammonia"]:"plasma-ammonia-equipment-sizing",[GH+"ECM_methanol"]:"plasma-methanol-cogeneration-code",[GH+"mrezajbh/blob/main/README_v3.md"]:"price-responsive-market-clearing"};
const picOf=u=>OWN[u]||(listedIn(u)||{}).id;
const projLink=j=>j?`<a class="pj" href="project-${e(j.id)}.html">Projekt: ${$D(e(j.title))}</a>`:"";
// near: the second picture of the project, where the first one already stands on the card above
const rowPic=(id,to,near)=>id?`<a class="pic" href="${e(to)}" tabindex="-1" aria-hidden="true" style="${kOf(id)}">${near&&NEAR[id]?$D(nearPic(id,"(max-width:560px) 123vw, (max-width:860px) 300px, 450px")):$D(pjImg(id,{sizes:W_ROW}))}</a>`:"";
const refRow=(yr,ti,au,vn,kr,doi,near)=>{const j=projOf(doi),u="https://doi.org/"+doi;return `<div class="row rv"><span class="yr">${$D(e(yr))}</span><div><span class="ti">${$D(e(ti).replace(/\w+–\w+/g,`<span class="nb">$&</span>`))}</span><span class="au">${$D(bold(au))}</span><span class="vn">${$D(vn)}<a href="https://doi.org/${e(doi)}">doi:${$D(e(doi))}</a></span>${kr?`<span class="kr">${$D(e(kr))}</span>`:""}${j?`<span class="lks">${$D(projLink(j))}${$D(toolLink(j))}</span>`:""}</div>${$D(rowPic(picOf(u),j?`project-${j.id}.html`:u,near))}</div>`};
const pubRow=(p,near)=>refRow(p[4],p[0],p[1],`<i>${$D(e(p[2]))}</i><span>${$D(e(p[3]))}</span>`,p[8],p[5],near);
const preRow=(p,near)=>refRow(p[2],p[0],p[1],"<i>SSRN</i>",p[6],p[3],near);
// a code release with the picture of the project that lists it or with its own, else a tile in the colour of its theme with the language
const codeItem=(c,th)=>{const j=listedIn(c[5]),id=picOf(c[5]),K=PICS[FACE[c[4]]]||[];return `<li class="rv">${id?`<span class="pic" style="${kOf(id)}">${$D(pjT(id))}</span>`:`<span class="pic tx" style="--k0:${K[0]};--k1:${K[1]};--k2:${K[2]}" aria-hidden="true">${$D(e(c[2]))}</span>`}
 <div><h3><a href="${e(c[5])}">${$D(e(c[0]))}</a></h3><p class="d">${$D(fmt(c[1]))}${th?` · ${$D(e(SHORT[c[4]]))}`:""} · ${$D(e(c[2]))}</p><p>${$D(e(c[3]))}</p>${j?`<span class="lks"><a class="pj" href="project-${e(j.id)}.html">Projektside</a>${$D(toolLink(j))}</span>`:""}</div></li>`};
// a project's output -> its full reference from the publication, preprint and code lists (matched by the link)
const outRef=u=>{
 const a=pubs.find(x=>"https://doi.org/"+x[5]===u);if(a)return [a[0],`${bold(a[1])} · ${e(a[2])} ${e(a[3])} (${e(a[4])})`];
 const s=pre.find(x=>"https://doi.org/"+x[3]===u);if(s)return [s[0],`${$D(bold(s[1]))} · SSRN-preprint (${$D(e(s[2]))})`];
 const c=code.find(x=>x[5]===u);if(c)return [c[0],`Kode · ${$D(e(c[2]))} · ${$D(e(c[3]))}`];
 return null};
// a LinkedIn post among the outputs is [headline, address, month]
const isPost=u=>/^https:\/\/www\.linkedin\.com\/posts\//.test(u);
const postRef=(l,u,d)=>isPost(u)?[l,`LinkedIn-opslag${d?` · ${$D(e(d))}`:""}`]:null;
const stats=()=>`<div class="stats rv" style="--n:${profile.stats.length}">${profile.stats.map(([b,s])=>`<div><b>${$D(e(b))}</b><span>${$D(e(s))}</span></div>`).join("")}</div>`;

/* ---------- research output: one picture for each article, preprint and code release, stacked by year, theme or kind ---------- */
const KIND={art:["Tidsskriftsartikel","Tidsskriftsartikler"],pre:["SSRN-preprint","Preprints på SSRN"],cd:["Udgivet kode","Udgivne koder"]};
function output(el,by){
 const order=["plasma","h2","co2","proc","energy","other"];
 const items=[...pubs.map(p=>({t:p[7],y:String(p[4]),d:p[6],k:"art",n:p[0],s:p[2],u:"https://doi.org/"+p[5]})),...pre.map(p=>({t:p[5],y:String(p[2]),d:p[4],k:"pre",n:p[0],s:"SSRN",u:"https://doi.org/"+p[3]})),...code.map(c=>({t:c[4],y:c[1].slice(0,4),d:c[1],k:"cd",n:c[0],s:c[2],u:c[5]}))]   // papers stand in the year they are cited with
  .sort((a,b)=>order.indexOf(a.t)-order.indexOf(b.t)||(a.d<b.d?-1:a.d>b.d?1:0));
 const all=items.map(i=>+i.y),years=[];for(let y=Math.min(...all);y<=Math.max(...all);y++)years.push(String(y));
 const sets={year:years.map(y=>[y,items.filter(i=>i.y===y)]),
  theme:order.filter(t=>items.some(i=>i.t===t)).map(t=>[SHORT[t],items.filter(i=>i.t===t),t]),
  kind:Object.keys(KIND).map(k=>[KIND[k][1],items.filter(i=>i.k===k).sort((a,b)=>order.indexOf(a.t)-order.indexOf(b.t)||(a.d<b.d?-1:1))])};
 items.forEach((i,n)=>{const j=listedIn(i.u),K=PICS[FACE[i.t]]||[],a=document.createElement("a");i.id=picOf(i.u);i.el=a;a.className="wt"+(i.id?"":" tx");a.dataset.i=n;a.tabIndex=-1;a.setAttribute("aria-label",`${KIND[i.k][0]}, ${i.y}: ${i.n}`);a.href=j?`project-${j.id}.html`:i.u;
  a.innerHTML=$Z(`${i.id?pjT(i.id,{soon:true}):`<span>${$D(e(i.s))}</span>`}<i class="m ${i.k}"></i>`);if(!i.id)a.style.cssText=`--k0:${K[0]};--k1:${K[1]};--k2:${K[2]}`});
 const top=Math.max(...sets.year.map(g=>g[1].length)),wall=document.createElement("div");wall.className="wall";
 const put=k=>{wall.style.cssText=`--n:${sets[k].length};--r1:${top};--r2:${Math.ceil(top/2)}`;
  wall.replaceChildren(...[...sets[k].map(([l,list,t])=>{const g=document.createElement("div");g.className="g"+(list.length?"":" nil");g.innerHTML=$Z(`<b>${$D(list.length)}</b><div class="st"></div><span class="wl">${t?`<i style="background:${col(t)}"></i>`:""}${$D(e(l))}</span>`);g.children[1].append(...[...list.map(i=>i.el)].map(v=>$Z($D(v))));return g})].map(v=>$Z($D(v))));formulas(wall)};
 put("year");
 const card=document.createElement("div");card.className="wall-card";card.hidden=true;el.replaceChildren($Z($D(wall)),$Z($D(card)));
 // other grouping: every picture travels to its new place
 by.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||b.getAttribute("aria-pressed")==="true")return;by.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));card.hidden=true;
  regroup(items.map(i=>i.el),()=>put(b.dataset.by),{time:680,lag:7})});
 // the item under the pointer
 el.addEventListener("pointerover",ev=>{const a=ev.target.closest(".wt");if(!a||ev.pointerType!=="mouse"){card.hidden=true;return}const i=items[a.dataset.i];
  card.innerHTML=$Z(`${i.id?pjT(i.id,{soon:true}):""}<p>${$D(e(KIND[i.k][0]))} · ${$D(e(i.k==="cd"?fmt(i.d):i.y))}</p><h3>${$D(whole(e(i.n)))}</h3>${i.k==="art"?`<p><i>${$D(e(i.s))}</i></p>`:(i.k==="cd"?`<p>${$D(e(i.s))}</p>`:"")}`);formulas(card);card.hidden=false;
  const r=a.getBoundingClientRect(),b=el.getBoundingClientRect(),w=card.offsetWidth,h=card.offsetHeight,x=r.right-b.left+12;card.style.left=(x+w<=b.width?x:r.left-b.left-w-12)+"px";card.style.top=Math.max(0,Math.min(b.height-h,r.top-b.top+r.height/2-h/2))+"px"});
 el.addEventListener("pointerleave",()=>{card.hidden=true});
 return items.length;
}

/* ---------- project page: a key figure with its number set large; the wording stays as it is ---------- */
const UNIT="%|×|-årig|(?: (?:wt%|°C|gange|års|kg/s|kg/kWh|kg/h|kg|€/MWh|\\$/kg|USD/ton|M\\$|kJ/kg H₂|kJ/kg|kWh/kg H₂|kWh|kW|MWh|MW|W cm⁻²|mol cm⁻² s⁻¹|L|K|kPa)(?![\\w/]))",
 NUM=new RegExp(`([>≈]?\\d[\\d,.]*(?:–\\d[\\d,.]*)?(?: × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?)(${UNIT})?`),
 LEAD=["3,⁠775 €/MWh","1.⁠164 kW","Otte trin"];   // the figure to show large where it is not the first number of the line
const fig=r=>{const w=LEAD.find(x=>r.includes(x)),at=w?r.indexOf(w):0,m=NUM.exec(r.slice(at));if(!m&&!w)return `<span>${$D(e(r))}</span>`;
 const i=w?at:m.index,big=m&&(!w||m.index===0)?[m[1],m[2]||""]:[w,""],a=r.slice(0,i).trim(),t=r.slice(i+big[0].length+big[1].length),c=/^[,:;]?/.exec(t)[0],b=t.slice(c.length).trim(),u=/^ /.test(big[1])?big[1].trim():"",low=u&&(big[0]+big[1]).length>17;   // low: a long unit stands below the number
 return `${a?`<span>${$D(e(a))} </span>`:""}<strong>${$D(e(big[0]))}${low?"":(u?` <small>${$D(e(u))}${$D(c)}</small>`:($D(e(big[1])+c)))}</strong>${b||low?`<span> ${low?`<b>${$D(e(u))}${$D(c)}</b> `:""}${$D(e(b))}</span>`:""}`};

/* ---------- About page: the places on the map; positions printed by the picture script (map_pack.py) ---------- */
const ROUTE=[["Sirjan","edu",2,"",[.749,.872],[.806,.847],"e lo","s"],["Shiraz","edu",1,"",[.701,.875],[.726,.83],"w","w"],["Isfahan","xp",3,"",[.681,.78],[.719,.751],"e up","u"],["Istanbul","xp",1,"",[.385,.514],[.328,.448],"w","r"],["Sønderborg","xp",0,"",[.2835,.101],[.283,.122],"w","e"],["Paul Scherrer Institut","xp",0,"Neutronbilleder",[.213,.249],[.143,.204],"w","x"]];

/* ---------- CAD page: the model taken apart while scrolling (src/apart.js adds the movement) ---------- */
const apart=(d,dk)=>{const a=APART[d.id];if(!a)return "";const pic=`../assets/apart/${e(d.id)}/`,last=String(a.n-1).padStart(2,"0");
 return `<section class="apart${dk?" dk":""}" id="apart" aria-labelledby="apart-h" style="--bg:${a.bg}"><div class="ap-in">
   <div class="wrap ap-hd"><h2 id="apart-h">Skilt ad</h2><p>${a.what?`${$D(e(a.what))} `:""}<span class="ap-go">Rul for at skille delene ad. </span>Navne og størrelser kommer fra CAD-filerne og hovedmålene nedenfor.</p></div>
   <div class="ap-pan"><picture><source type="image/avif" srcset="${pic}${last}-1200.avif 1200w, ${pic}${last}-2000.avif 2000w, ${pic}end-2880.avif 2880w" sizes="100vw"><img class="ap-still" src="${pic}end.webp" width="${a.w}" height="${a.h}" alt="CAD-modellen ${$D(e(d.title))} skilt ad, med delenes navne" loading="lazy" decoding="async"></picture>
   <div class="ap-l"><ul>${a.lab.map(([n,q,t,s],i)=>`<li class="${s}" style="--i:${i}"><b>${$D(e(n))}${q>1?` <i>× ${$D(q)}</i>`:""}</b>${t?`<span>${$D(e(t))}</span>`:""}</li>`).join("")}</ul></div></div>
  </div></section>
  `};

/* ---------- CAD page pieces: flow-area chart and continuity calculators (values and relations from the design notes) ---------- */
function flowChart(d){
 const max=12,ticks=[0,2,4,6,8,10,12],F=d.flow,x=v=>(v/max*100).toFixed(2)+"%";
 const lab=new Set([0,F.length-1]); // the two nozzles carry the story: label only those
 return `<h2 class="h-s">Nominelle strømningsarealer langs gassens vej</h2>
 <figure class="fchart">
  <figcaption class="fc-sub">Hastighed i forhold til kernen på 68 mm indvendig diameter ved samme volumenstrøm, fra designets strømningskontrol, i rutens rækkefølge. Geometriske screeningsværdier: de virkelige hastigheder ændrer sig med temperatur, tryk, sammensætning og reaktion.</figcaption>
  <div class="fc-reflab" aria-hidden="true"><span></span><span class="fc-rl" style="--x:${x(1)}"><span>kerne = 1,00</span></span></div>
  <div class="fc-plot" role="list">
   ${F.map(([n,a,r],i)=>{const w=r/max*100;return `<div class="fc-row" role="listitem" tabindex="0" data-i="${i}" aria-label="${$D(e(n))}: ${$D(r.toFixed(2))} gange kernehastigheden, strømningsareal ${$D(a.toLocaleString("en-US"))} kvadratmillimeter"><span class="fc-n">${$D(e(n))}</span><span class="fc-t"><i style="--w:${w.toFixed(2)}%"></i><span class="ref" style="--x:${x(1)}"></span>${lab.has(i)?`<b class="${w>70?"in":""}" style="--w:${w.toFixed(2)}%">${$D(r.toFixed(2))}×</b>`:""}</span></div>`}).join("")}
  </div>
  <div class="fc-axis" aria-hidden="true"><span></span><span class="fc-ticks">${ticks.map(t=>`<b style="--x:${x(t)}">${$D(t)}</b>`).join("")}</span></div>
  <p class="fc-at">Hastighed / kernehastighed</p>
  <div class="fc-tip" role="status" hidden></div>
  <details class="fc-tbl"><summary>Vis som tabel</summary><table class="facts"><thead><tr><th scope="col">Snit</th><th scope="col">Strømningsareal (mm²)</th><th scope="col">Hastighed / kerne</th></tr></thead><tbody>${F.map(([n,a,r])=>`<tr><th scope="row">${$D(e(n))}</th><td class="num">${$D(a.toLocaleString("en-US"))}</td><td class="num">${$D(r.toFixed(2))}</td></tr>`).join("")}</tbody></table></details>
 </figure>`;
}
function wireFlow(){
 const fig=document.querySelector(".fchart"),tip=fig.querySelector(".fc-tip"),F=document.body._flow;
 const show=row=>{if(!row){tip.hidden=true;fig.querySelectorAll(".fc-row").forEach(r=>r.classList.remove("on"));return}
  fig.querySelectorAll(".fc-row").forEach(r=>r.classList.toggle("on",r===row));
  const [n,a,r]=F[+row.dataset.i];tip.hidden=false;tip.innerHTML="<b></b><span></span>";tip.querySelector("b").textContent=$Z(`${$D(r.toFixed(2))}× kernehastighed`);tip.querySelector("span").textContent=$Z(`${$D(n)} · strømningsareal ${$D(a.toLocaleString("en-US"))} mm²`);
  const rr=row.getBoundingClientRect(),fr=fig.getBoundingClientRect();tip.style.top=(rr.bottom-fr.top+4)+"px";};
 fig.addEventListener("pointerover",ev=>show(ev.target.closest(".fc-row")));
 fig.addEventListener("pointerleave",()=>show(null));
 fig.addEventListener("focusin",ev=>show(ev.target.closest(".fc-row")));
 fig.addEventListener("focusout",()=>show(null));
}
const CALC={
 planar:{title:"Beregner for strømning og energi",
  note:"Bruger sammenhængene i designnoterne til rev. B: middelhastigheden for kold gas v = Q / A (kontinuitet) og det specifikke energiinput SEI = 60 · P / Q (J/L, P i W, Q i L/min). Ved 1 L/min giver 100 W 6 kJ/L. Det er regneeksempler, ikke foreslåede driftsindstillinger.",
  inputs:[["q","Gasstrøm Q","L/min",0.2,5,0.1,1],["p","Udladningseffekt P","W",10,500,10,100]],
  out:v=>[["Tilgangsspalte 3 × 3 mm",(v.q/(0.06*9)).toFixed(2),"m/s"],["Hals 3,5 × 3 mm",(v.q/(0.06*10.5)).toFixed(2),"m/s"],["Bratkølingsboringer 3 × Ø2 mm",(v.q/(0.06*3*Math.PI)).toFixed(2),"m/s"],["Koldt ophold i boringerne (0,⁠283 mL)",(0.283*60/v.q).toFixed(1),"ms"],["SEI",(60*v.p/v.q/1000).toFixed(2),"kJ/L"]]},
 vortex:{title:"Beregner for strålehastighed",
  note:"Middelhastigheden i indløbet for de seks tangentielle stråler på Ø1.60 mm, v = Q / (6 · π · 0,8² mm²), for kold gas ved den angivne strøm. Kildestudiet brugte 10–22 Ln/min; ved 1 L/min når strålerne omkring en tiendedel af hastigheden ved 10 L/min.",
  inputs:[["q","Gasstrøm Q","L/min",0.5,25,0.5,10]],
  out:v=>[["Strålernes middelhastighed",(v.q/(0.06*6*Math.PI*0.64)).toFixed(1),"m/s"],["Udløbsboring Ø7.08 mm",(v.q/(0.06*Math.PI*3.54*3.54)).toFixed(2),"m/s"],["Forhold til 10 L/min",(v.q/10).toFixed(2),"×"]]}
};
function calcBlock(k){const c=CALC[k];
 return `<h2 class="h-s">${$D(e(c.title))}</h2><div class="calc" data-k="${k}"><div class="c-in">${c.inputs.map(([id,l,u,mi,ma,st,v])=>`<label><span>${$D(e(l))} <bdi dir="ltr"><b data-o="${id}">${$D(v)}</b> ${$D(e(u))}</bdi></span><input type="range" data-i="${id}" min="${mi}" max="${ma}" step="${st}" value="${v}"></label>`).join("")}</div><div class="c-out" aria-live="polite"></div><p class="c-note">${$D(e(c.note))}</p></div>`}
function wireCalc(k){const c=CALC[k],el=document.querySelector(".calc");
 const run=()=>{const v={};el.querySelectorAll("input").forEach(x=>{v[x.dataset.i]=+x.value;el.querySelector(`[data-o=${x.dataset.i}]`).textContent=$Z($D(x.value))});
  el.querySelector(".c-out").innerHTML=$Z($D(c.out(v).map(([l,n,u])=>`<div><span>${$D(e(l))}</span><b>${$D(e(n))}<small> ${$D(e(u))}</small></b></div>`).join("")))};
 el.addEventListener("input",run);run()}

/* ---------- pages ---------- */
// the picture of each theme (home tiles, heads of the research page)
const FACE={plasma:"plasma-co2-methanol",h2:"pem-electrolyzer-gas-crossover-julia",co2:"co2-absorption-amines-hysys",proc:"methane-partial-oxidation-hydrogen-co2",energy:"e-methanol-denmark-optimization"};
// the bands of the research page: second pictures that stand nowhere else on that page
const BAND={plasma:"co2-decomposition-dbd-plasma",h2:"pem-electrolyzer-gas-crossover-julia",co2:"co2-absorption-amines-hysys",proc:"plastic-gasification-midrex",energy:"microgrid-milp-fuel-cells"};
// the head of a theme: its picture on the backdrop colour, its name and one line below it (research page, literature page)
const themeHead=(t,id,line,{h="h2",cls="",near=false,sizes="(max-width:860px) 92vw, (max-width:1285px) 60vw, 760px"}={})=>{const K=PICS[id]||[];
 return `<header class="band area-hd${cls}" style="--k0:${K[0]};--k1:${K[1]};--k2:${K[2]}"><div class="shot">${near&&NEAR[id]?$D(nearPic(id,"(max-width:860px) 138vw, (max-width:1285px) 63vw, 810px")):$D(pjImg(id,{sizes}))}</div><div class="in"><div class="txt"><${$D(h)}>${$D(e(TOP[t][0]))}</${$D(h)}><p>${$D(line)}</p></div></div></header>`};
const sect=(h,b,fig="")=>`<section class="sect">${fig?`<div class="sh"><h2>${$D(h)}</h2>${$D(fig)}</div>`:`<h2>${$D(h)}</h2>`}<div>${$D(b)}</div></section>`;
const soon=(x,f)=>"IntersectionObserver" in window?new IntersectionObserver((q,o)=>{if(q.some(z=>z.isIntersecting)){o.disconnect();f()}},{rootMargin:"500px 0px"}).observe(x):f();   // f runs once, shortly before x comes into view
const R={
 home(){
  $("#stats").innerHTML=$Z($D(stats()));
  $("#themes").innerHTML=$Z($D(Object.keys(FACE).map((t,i)=>`<a class="tile rv" href="research.html#${t}" style="${kOf(FACE[t])}">${$D(pjImg(FACE[t],{sizes:i<2?"(max-width:620px) 104vw, (max-width:1000px) 92vw, (max-width:1400px) 54vw, 740px":"(max-width:620px) 104vw, (max-width:1000px) 62vw, (max-width:1400px) 44vw, 575px"}))}<h3>${$D(e(TOP[t][0]))}</h3><span>${$D(themeCount(t))} arbejder: artikler, preprints og kode</span></a>`).join("")));
  $("#featured").innerHTML=$Z($D(projects.filter(p=>p.outputs.some(o=>!isPost(o[1]))).slice(0,3).map(p=>projCard(p,{sizes:W_BIG})).join("")));
  const il=$("#ilinks");if(il)il.innerHTML=$Z($D(profile.links.map(([k,v,u])=>`<li><a href="${e(u)}" rel="me noopener">${$D(e(k))}</a></li>`).join("")));
  const cl=$("#ctalinks");if(cl)cl.innerHTML=$Z($D([...profile.links,...(profile.chat||[])].map(([k,v,u,a])=>`<li><a href="${e(u)}" rel="${a?"":"me "}noopener"><b>${$D(e(k))}</b><span>${$D(e(v))}</span></a></li>`).join("")));
  $("#latest").innerHTML=$Z($D([...pubs].sort((a,b)=>a[6]<b[6]?1:-1).slice(0,3).map(p=>pubRow(p,true)).join("")));
 },
 about(){
  // map: place, list and entry it belongs to, own text if the entry's title does not fit, pin on the wide and on the tall picture (shares of width and height), side of the name on each
  $("#places").innerHTML=$Z($D(ROUTE.map(([n,l,i,own,w,t,sw,st],k)=>{const [title,when]=l==="edu"?[education[i][0],education[i][2]]:[jobs[i].t,jobs[i].w];
   return `<li class="${sw} m${st}${own?" x":""}" style="--x:${w[0]};--y:${w[1]};--mx:${t[0]};--my:${t[1]};--i:${k}"><a href="#${l}-${i}"><b>${$D(e(n))}</b><span>${$D(e(own||title))}</span>${own?"":`<small>${$D(e(when))}</small>`}</a></li>`}).join("")));
  const rt=$("#route");if("IntersectionObserver" in window)new IntersectionObserver((q,o)=>{if(q.some(x=>x.isIntersecting)){o.disconnect();rt.classList.add("in")}},{threshold:.25}).observe(rt);else rt.classList.add("in");
  $("#summary").innerHTML=$Z($D(profile.summary.map(t=>`<p class="sum">${$D(e(t))}</p>`).join("")));
  $("#facts").innerHTML=$Z($D([["Stilling","Ph.d.-stipendiat, SDU"],["Sted",profile.location],...languages.map(([l,v])=>[l,v])].map(([k,v])=>`<li><span>${$D(e(k))}</span><span>${$D(e(v))}</span></li>`).join("")));
  $("#xp").innerHTML=$Z($D(jobs.map((j,i)=>`<li class="rv" id="xp-${i}"><span class="when">${$D(e(j.w))}</span><div><h3>${$D(e(j.t))}</h3><div class="org">${$D(e(j.o))}</div>${j.b.length?`<ul>${j.b.map(x=>`<li>${$D(e(x))}</li>`).join("")}</ul>`:""}</div></li>`).join("")));
  $("#edu").innerHTML=$Z($D(education.map(([d,o,w],i)=>`<li class="rv" id="edu-${i}"><span class="when">${$D(e(w))}</span><div><h3>${$D(e(d))}</h3><div class="org">${$D(e(o))}</div></div></li>`).join("")));
  $("#skills").innerHTML=$Z(`${skills.map(([h,l])=>`<div class="rv"><h3>${$D(e(h))}</h3><div class="chips">${l.map(s=>`<span class="chip">${$D(e(s))}</span>`).join("")}</div></div>`).join("")}<p class="note">Bestod LinkedIns kompetencetest i Machine Learning.</p>`);
  $("#courses").innerHTML=$Z($D(courses.map(([c,s])=>`<li><span>${$D(e(c))}</span><span>${$D(e(s))}</span></li>`).join("")));
 },
 research(){
  const total=output($("#wall"),$("#wallby"));
  $("#walllead").textContent=$Z(`Hvert billede er én artikel, ét preprint eller én kode, ${$D(total)} i alt. Billederne er illustrationer.`);
  $("#areas").innerHTML=$Z($D(Object.keys(FACE).map(t=>{
   const P=pubs.filter(p=>p[7]===t),S=pre.filter(p=>p[5]===t),C=code.filter(c=>c[4]===t),J=projects.filter(p=>p.theme===t);
   return `<section id="${t}" class="area" style="--c:${col(t)}">
   ${$D(themeHead(t,BAND[t],[[P,"artikel|artikler"],[S,"preprint|preprints"],[C,"udgivet kode|udgivne koder"]].filter(([l])=>l.length).map(([l,w])=>`${l.length} ${$P(l.length,w)}`).join(", "),{near:true}))}
   ${J.length?`<div class="cards">${J.slice(0,3).map(p=>projCard(p)).join("")}</div><p class="more-pj btns">${J.length>3?`<a class="btn" href="projects.html?theme=${t}">Alle ${$D(J.length)} projekter i dette tema</a>`:""}<a class="btn" href="../literature.html?theme=${t}#papers">Nøgleartikler i dette tema</a>${TOOLS_AT[t]?`<a class="btn" href="../tools.html#${TOOLS_AT[t]}">Værktøjer i dette tema</a>`:""}</p>`:""}
   ${P.length+S.length?`<div class="rows">${P.map(p=>pubRow(p,true)).join("")}${S.map(p=>preRow(p,true)).join("")}</div>`:""}
   ${C.length?`<ul class="code">${C.map(c=>codeItem(c)).join("")}</ul>`:""}</section>`}).join("")));
 },
 projects(){
  const bar=$("#filter"),grid=$("#grid");
  const ts=["all",...Object.keys(SHORT).filter(t=>projects.some(p=>p.theme===t))];
  bar.innerHTML=$Z($D(ts.map(t=>`<button class="chip" data-t="${t}" aria-pressed="${t==="all"}"${t==="all"?"":` style="--c:${col(t)}"`}>${t==="all"?"Alle":`<i></i>${$D(e(SHORT[t]))}`} <small>${t==="all"?$D(projects.length):$D(projects.filter(p=>p.theme===t).length)}</small></button>`).join("")));
  grid.innerHTML=$Z($D(projects.map(p=>projCard(p)).join("")));const cards=[...grid.children];
  const show=t=>{cards.forEach((c,i)=>c.hidden=!(t==="all"||projects[i].theme===t));bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t))};
  bar.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b){regroup(cards,()=>show(b.dataset.t));history.replaceState(null,"",b.dataset.t==="all"?"projects.html":"projects.html?theme="+b.dataset.t)}});
  const q=new URLSearchParams(location.search).get("theme");show(ts.includes(q)?q:"all");
 },
 project(){
  const sid=document.body.dataset.id,id=sid||new URLSearchParams(location.search).get("id");const i=projects.findIndex(p=>p.id===id);const p=projects[i];
  if(p&&!sid){location.replace(`project-${encodeURIComponent(p.id)}.html`);return}
  if(!p){$("#pd").innerHTML=`<div class="page-hd"><div class="wrap"><h1>Projektet blev ikke fundet</h1><p class="lede"><a href="projects.html">Se alle projekter</a></p></div></div>`;return}
  document.title=$Z(`${$D(p.title)} · Mohammadreza Jahanbakhsh`);
  document.querySelector('meta[name=description]')?.setAttribute("content",p.summary);
  const prev=projects[(i-1+projects.length)%projects.length],next=projects[(i+1)%projects.length];
  const dz=DESIGNS.find(x=>x.project===p.id);
  const K=PICS[p.id]||[],own=dz||p.id==="multilayer-dbd-module";
  // models of mine that run on this page (#mdl, from the page itself) stand between the key figures and the text
  const mdl=$("#mdl"),keys=p.results.length?`<h2 class="vh">Hovedtal</h2><ul class="figs">${p.results.map(r=>`<li class="rv">${$D(fig(r[0].toUpperCase()+r.slice(1)))}</li>`).join("")}</ul>`:"",text=`
   ${p.sections.map(s=>sect(e(s.h),`<div class="prose">${(s.p||[]).map(x=>`<p>${$D(e(x))}</p>`).join("")}${s.l?`<ul>${s.l.map(x=>`<li>${$D(e(x))}</li>`).join("")}</ul>`:""}${s.t?`<div class="lc-tw" tabindex="0" role="region" aria-label="${e(s.h)}"><table class="lc-t"><thead><tr>${s.t.head.map(x=>x?`<th scope="col">${$D(e(x))}</th>`:"<td></td>").join("")}</tr></thead><tbody>${s.t.rows.map(([h,...v])=>`<tr><th scope="row">${$D(e(h))}</th>${v.map(x=>`<td>${$D(e(x))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}${s.img?`<figure><img src="${e(s.img)}" alt="${e(s.cap||"")}" loading="lazy"><figcaption>${$D(e(s.cap||""))}</figcaption></figure>`:""}</div>`,s.pic?sideFig(...s.pic):"")).join("")}
   ${p.outputs.length?sect("Arbejder",`<ul class="outs refs">${p.outputs.map(([l,u,d])=>{const r=outRef(u)||postRef(l,u,d);return `<li><a href="${e(u)}"><span>${r?`<b>${$D(e(r[0]))}</b><small>${$D(r[1])}</small>`:`<b>${$D(e(l))}</b>`}</span><span>${$D(e(new URL(u).hostname.replace("www.","")))}</span></a></li>`}).join("")}</ul>`,p.outputs.filter(o=>OWN[o[1]]&&!p.sections.some(s=>s.pic)).map(o=>sideFig(OWN[o[1]],(code.find(c=>c[5]===o[1])||[o[0]])[0])).join("")):""}
   ${p.posted&&!p.outputs.some(o=>isPost(o[1]))?sect(`LinkedIn-opslag${/ and /.test(p.posted)?"s":""}`,`<p class="muted">Lagt op af ${$D(e(profile.name))} i ${$D(e(p.posted))}.</p>`):""}`;
  $("#pd").innerHTML=$Z(`<header class="band" style="--k0:${K[0]};--k1:${K[1]};--k2:${K[2]}">
   <div class="shot">${$D(pjImg(p.id,{now:true,sizes:W_HEAD,alt:(own?"Rendering af min CAD-model: ":"Illustration: ")+p.title}))}</div>
   <div class="wrap in"><div class="txt">
    <p class="trail"><a href="projects.html">Projekter</a><span aria-hidden="true">/</span><a href="${FACE[p.theme]?"research.html#":"projects.html?theme="}${e(p.theme)}">${$D(e(SHORT[p.theme]))}</a></p>
    <h1>${$D(whole(p.title))}</h1><p class="lede">${$D(e(p.summary))}</p>
    <p class="tag"><i></i>${$D(e(TOP[p.theme][0]))}${p.year?` · ${$D(e(p.year))}`:""}</p>
    ${dz?`<div class="btns"><a class="btn pri" href="design-${e(dz.id)}.html">Åbn modellen i 3D ${$D(ARR)}</a></div>`:(mdl?`<div class="btns"><a class="btn pri" href="#mdl">${$D(e(mdl.dataset.go))}</a></div>`:"")}
   </div>${$D((l=>seeAll(l,`../assets/img/pj/${e(p.id)}`,`../assets/img/pj/a/${e(p.id)}-2000.avif`,l+": "+p.title))(own?"Rendering af min CAD-model":"Illustration"))}</div></header>
  ${mdl?(keys&&`<div class="wrap sec pd-body">${$D(keys)}</div>`):`<div class="wrap sec pd-body">${$D(keys)}${$D(text)}</div>${$D(nearFig(p,own))}`}`);
  if(mdl)$("#pd2").innerHTML=$Z(`<div class="wrap pd-body">${$D(text)}</div>${$D(nearFig(p,own))}`);
  hdr.classList.add("over");
  const pg=$("#pg"),pgA=(x,l)=>`<a href="project-${e(x.id)}.html"><span class="pic" style="${kOf(x.id)}">${$D(pjT(x.id))}</span><span><small>${$D(l)}</small><b>${$D(whole(x.title))}</b></span></a>`;
  mdl?.querySelectorAll("[data-model]").forEach(x=>soon(x,()=>import("./models.js").then(m=>m.load(x))));
  const lb=$("#lib");if(lb&&!lb.firstElementChild)import("./literature.js").then(m=>m.projectBlock(lb,p.id));   // key papers and datasets: stored in the page, written here only where they are missing
  if(pg)pg.innerHTML=$Z(`${toolLinks(p.id)}${benchCard(p.id)}<nav class="pager" aria-label="Flere projekter">${$D(pgA(prev,"Forrige projekt"))}${$D(pgA(next,"Næste projekt"))}</nav>`);
 },
 designs(){
  const bar=$("#dfilter"),grid=$("#dgrid");
  const fs=["all",...Object.keys(FAMILIES).filter(f=>DESIGNS.some(d=>d.family===f))];
  bar.innerHTML=$Z($D(fs.map(f=>`<button class="chip" data-f="${f}" aria-pressed="${f==="all"}"${f==="all"?"":` style="--c:${famC(f)}"`}>${f==="all"?"Alle design":`<i></i>${$D(e(FAMILIES[f][0]))}`} <small>${f==="all"?$D(DESIGNS.length):$D(DESIGNS.filter(d=>d.family===f).length)}</small></button>`).join("")));
  grid.innerHTML=$Z($D(DESIGNS.map(dCard).join("")));const cards=[...grid.children];
  const show=f=>{cards.forEach((c,i)=>c.hidden=!(f==="all"||DESIGNS[i].family===f));bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f))};
  bar.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b)regroup(cards,()=>show(b.dataset.f))});
 },
 design(){
  const sid=document.body.dataset.id,id=sid||new URLSearchParams(location.search).get("id");const i=DESIGNS.findIndex(d=>d.id===id);const d=DESIGNS[i];
  if(d&&!sid){location.replace(`design-${encodeURIComponent(d.id)}.html`);return}
  if(!d){$("#dd").innerHTML=`<div class="page-hd"><div class="wrap"><h1>Designet blev ikke fundet</h1><p class="lede"><a href="designs.html">Se alle design</a></p></div></div>`;return}
  document.title=$Z(`${$D(d.title)} · CAD-lab · Mohammadreza Jahanbakhsh`);
  document.querySelector('meta[name=description]')?.setAttribute("content",d.short);
  const prev=DESIGNS[(i-1+DESIGNS.length)%DESIGNS.length],next=DESIGNS[(i+1)%DESIGNS.length];
  const proj=d.project&&projects.find(p=>p.id===d.project);
  const lit={dbd:["dbd","dielektriske barriereudladninger"],gad:["gliding-arc","plasma i glidende lysbue"],mw:["microwave","mikrobølgeplasma"]}[d.family];
  const recon=/^Reconstruction|after a published|rebuild of a published/i.test(d.kind);
  const K=PICS["cad-"+d.id]||[],dk=d.id==="tubular-dbd";   // the two printed ports stand on a blue backdrop, the others in the grey studio
  $("#dd").innerHTML=$Z(`<header class="band d-hd${dk?" dk":""}" style="--k0:${K[0]};--k1:${K[1]};--k2:${K[2]};--c:${famC(d.family)}">
   <div class="shot">${$D(pic("cad",d.id,{now:true,sizes:W_HEAD,alt:`Rendering af CAD-modellen ${$D(d.title)}`}))}</div>
   <div class="wrap in"><div class="txt">
    <p class="trail"><a href="designs.html">CAD-lab</a><span aria-hidden="true">/</span><span>${$D(e(FAMILIES[d.family][0]))}</span></p>
    <h1>${$D(whole(d.title))}</h1><p class="lede">${$D(e(d.short))}</p>
    <p class="d-meta"><span class="tag"><i></i>${$D(e(d.kind))}</span>${d.versions?`<span class="tag">${$D(d.versions.length)} versioner</span>`:`<span class="tag">${$D(d.parts)} dele</span>`}${d.envelope?`<span class="tag">${$D(e(envTxt(d)))}</span>`:""}</p>
    <div class="btns"><a class="btn pri" href="#viewer">Åbn i 3D ${$D(ARR)}</a></div>
   </div>${$D(seeAll("Rendering af min CAD-model",`../assets/img/cad/shot/${e(d.id)}`,`../assets/img/cad/a/${e(d.id)}-2000.avif`,`Rendering af min CAD-model: ${$D(d.title)}`))}</div></header>
  ${$D(apart(d,dk))}<section class="cadv sec" id="viewer" aria-label="Interaktiv CAD-model"><div class="wrap">
   <div class="v-wrap" id="vwrap">
    <div class="v-versions" role="group" aria-label="Designets versioner" hidden></div>
    <div class="v-tools" role="toolbar" aria-label="CAD-værktøjer">
     <div class="tg-g" aria-label="Vinkler"><button type="button" data-t="view:iso">Iso</button><button type="button" data-t="view:front">Front</button><button type="button" data-t="view:side">Side</button><button type="button" data-t="view:top">Top</button></div>
     <label class="rng"><span>Skil ad</span><input type="range" data-c="explode" min="0" max="100" value="0"></label>
     <div class="sec-g"><label class="sw"><input type="checkbox" data-c="section"><span>Snit</span></label><select data-c="axis" disabled aria-label="Snittets akse"><option value="x">X</option><option value="y">Y</option><option value="z">Z</option></select><input type="range" data-c="secat" min="0" max="100" value="50" disabled aria-label="Snittets placering"></div>
     <div class="tg-g"><button type="button" data-t="xray" aria-pressed="false">Røntgen</button><button type="button" data-t="edges" aria-pressed="false">Kanter</button><button type="button" data-t="notes" aria-pressed="false">Noter</button><button type="button" data-t="dims" aria-pressed="false">Mål</button><button type="button" data-t="rotate" aria-pressed="false">Drej</button></div>
    </div>
    <div class="v-stage"><div class="v-load"><span>Henter CAD</span></div><div class="v-ovl" role="group" aria-label="Handlinger for visningen"><button type="button" data-t="reset" title="Nulstil model og vinkel">Nulstil</button><button type="button" data-t="shot" title="Gem den viste vinkel som PNG-billede">Gem PNG</button><button type="button" data-t="full" title="Vis modellen i fuld skærm">Fuld skærm</button></div></div>
    <aside class="v-side" aria-label="Dele og lag">
     <div class="v-info" hidden aria-live="polite"></div>
     <div class="v-layers" hidden><div class="v-th"><b>Lag</b><span class="v-sub">vis eller skjul</span></div><div class="v-lb" role="group" aria-label="Lag"></div></div>
     <div class="v-tree"><div class="v-th"><b>Dele</b><span class="v-count"></span></div><input type="search" placeholder="Find en del" aria-label="Find en del"><ul></ul></div>
    </aside>
   </div>
   <p class="v-hint">Træk for at dreje · højretræk eller to fingre for at flytte · rul for at zoome · klik på en del for at vælge den · dobbeltklik for at fokusere</p><p class="v-hint">Overfladerne skiller delene fra hinanden. Hvor designet fastlægger et materiale, nævner designnoterne det.</p>
  </div></section>
  ${d.details?`<section class="wrap sec" aria-labelledby="cu-h"><div class="sec-hd"><div><h2 id="cu-h">Nærbilleder</h2><p>Renderinger af min CAD-model. ${d.details.some(([,c])=>/\bcut\b/i.test(c))?"Snitfladerne er orange. ":""}Dele foran er skjult, hvor et billede viser det indre.</p></div></div><div class="renders cu">${d.details.map(([n,c],i)=>{const b=`../assets/img/cad/c/${e(d.id)}-${e(n)}`;
   return `<figure class="rv"><a href="${b}.webp" data-full="${b}-2000.avif"><picture><source type="image/avif" srcset="${[600,900,1200,2000].map(w=>`${b}-${w}.avif ${w}w`).join(", ")}" sizes="${i?"(max-width:799px) 92vw, (max-width:1370px) 28vw, 384px":"(max-width:799px) 92vw, (max-width:1000px) 760px, (max-width:1400px) 70vw, 950px"}"><img src="${b}.webp" alt="${e(c)}" width="1200" height="900" loading="lazy" decoding="async"></picture></a><figcaption>${$D(e(c))}</figcaption></figure>`}).join("")}</div></section>`:""}
  <div class="wrap sec d-body">
   <div class="d-cols">
    <div><h2 class="h-s first">Hovedmål</h2><table class="facts"><tbody>${d.facts.map(([k,v])=>`<tr><th scope="row">${$D(e(k))}</th><td>${$D(e(v))}</td></tr>`).join("")}</tbody></table></div>
    <div><h2 class="h-s first">Designnoter</h2><div class="prose">${d.notes.map(n=>`<p>${$D(e(n))}</p>`).join("")}</div><p class="status"><b>Status</b>${$D(e(d.status))}</p></div>
   </div>
   ${d.flow?$D(flowChart(d)):""}
   ${d.calc?$D(calcBlock(d.calc)):""}
   ${d.sources.length?`<h2 class="h-s">${recon?"Kilde til rekonstruktionen":"Kilder"}</h2><ol class="srcs">${d.sources.map(([t,u])=>`<li><a href="${e(u)}">${$D(e(t))}</a></li>`).join("")}</ol>`:""}
   ${d.renders.length?`<h2 class="h-s">Ark fra designpakken</h2><div class="renders n${d.renders.length}">${d.renders.map(([f,c,w,h,g])=>{const b=`../assets/img/cad/${e(d.id)}/${e(f.slice(0,-5))}`,s=[700,1200].filter(x=>x<w*.65).concat(w);      // a sheet at the size of the original file; g: colour of its ground, for the box around it
    return `<figure class="rv"><a href="${b}.webp" data-full="${b}-${w}.avif"><picture><source type="image/avif" srcset="${s.map(x=>`${b}-${x}.avif ${x}w`).join(", ")}" sizes="${sheetSizes(d.renders.length)}"><img src="${b}.webp" alt="${e(c)}" width="${w}" height="${h}"${g?` style="background:${g}"`:""} loading="lazy" decoding="async"></picture></a><figcaption>${$D(e(c))}</figcaption></figure>`}).join("")}</div>`:""}
   ${d.videos?`<h2 class="h-s">Klip til præsentation</h2><div class="vids">${d.videos.map(([v,po,c,w,h])=>`<figure class="rv"><video width="${w}" height="${h}" poster="${e(po)}" muted loop playsinline preload="none" controls><source src="${e(v.slice(0,-4))}.av1.mp4" type='video/mp4; codecs="av01.0.08M.10"'><source src="${e(v)}" type="video/mp4"></video><figcaption>${$D(e(c))}</figcaption></figure>`).join("")}</div>`:""}
   <div class="d-end">${$D(sect("Filer",`<ul class="outs"><li><a href="${e(d.model.glb)}" download><span>3D-webmodel af dette design (glTF binær, åbnes i alle glTF-fremvisere)</span><span>Hent .glb</span></a></li>${proj?`<li><a href="project-${e(proj.id)}.html"><span>Relateret projekt: ${$D(e(proj.title))}</span><span>Åbn projektet</span></a></li>`:""}${lit?`<li><a href="../literature.html#${lit[0]}"><span>Nøgleartikler om ${$D(lit[1])}</span><span>Åbn listen</span></a></li>`:""}</ul>`))}</div>
  </div>`);
  hdr.classList.add("over");if(!dk)hdr.classList.add("ink");
  const pg=$("#pg"),pgA=(x,l)=>`<a href="design-${e(x.id)}.html"><span class="pic">${$D(pic("cad",x.id,{thumb:true}))}</span><span><small>${$D(l)}</small><b>${$D(whole(x.title))}</b></span></a>`;
  if(pg)pg.innerHTML=$Z(`${benchCard(d.id)}<nav class="pager" aria-label="Flere design">${$D(pgA(prev,"Forrige design"))}${$D(pgA(next,"Næste design"))}</nav>`);
  if(APART[d.id])import("./apart.js").then(m=>m.mountApart($("#apart"),d.id,APART[d.id])).catch(err=>console.warn(err));
  import("./cad.js").then(m=>m.mountCadPage($("#vwrap"),d)).catch(err=>{console.warn(err);$("#vwrap").classList.add("noscene")});
  if(d.flow){document.body._flow=d.flow;wireFlow()}
  if(d.calc)wireCalc(d.calc);
  const vids=document.querySelectorAll(".vids video");
  if(vids.length&&"IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const vo=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.preload="auto";en.target.play().catch(()=>{})}else en.target.pause()}),{threshold:0.4});vids.forEach(v=>vo.observe(v))}
 },
 posts(){ // the list is static HTML written by tools/publish_posts.py; this only adds the type filter
  const bar=$("#pfilter"),cards=[...document.querySelectorAll("#plist [data-type]")];
  if(!bar)return;if(cards.length<2){bar.remove();return}
  const ts=[...bar.querySelectorAll("button")].map(b=>b.dataset.t);   // the buttons are written with the list (tools/publish_posts.py)
  // the first post of the list is shown large, whatever the filter
  const lead=c=>{cards.forEach(x=>x.classList.toggle("lead",x===c));if(c)c.querySelectorAll(".pic [sizes]").forEach(x=>x.sizes="(max-width:860px) 92vw, (max-width:1380px) 53vw, 716px")};
  const show=t=>{cards.forEach(c=>c.hidden=!(t==="all"||c.dataset.type===t));lead(cards.find(c=>!c.hidden));bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));reveal()};
  bar.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b){regroup(cards,()=>show(b.dataset.t));history.replaceState(null,"",b.dataset.t==="all"?"../posts.html":`../posts.html?type=${b.dataset.t}`)}});
  const q=new URLSearchParams(location.search).get("type");if(ts.includes(q))show(q);
 },
 literature(){import("./literature.js").then(m=>m.mountPage())},
 publications(){
  $("#pubs").innerHTML=$Z($D(pubs.map(p=>pubRow(p)).join("")));
  $("#pre").innerHTML=$Z($D(pre.map(p=>preRow(p)).join("")));
  const by={};code.forEach(c=>{(by[c[1].slice(0,4)]??=[]).push(c)});
  $("#code").innerHTML=$Z($D(Object.keys(by).sort().reverse().map(y=>`<div class="cy">${$D(y)}</div><ul class="code">${by[y].map(c=>codeItem(c,true)).join("")}</ul>`).join("")));
 },
 contact(){
  $("#links").innerHTML=$Z($D([...profile.links,...(profile.chat||[])].map(([k,v,u,a])=>`<a class="rv" href="${e(u)}" rel="${a?"":"me "}noopener"><span class="k">${$D(e(k))}</span><span class="v">${$D(e(v))}</span><span class="arr">${$D(e(a||"Åbn profil"))}</span></a>`).join("")));
 }
};
R[page]?.();
/* a page head that this script has written sets in like the static ones, but only if nothing has been painted yet */
const FRESH=MO&&!performance.getEntriesByType("paint").length&&performance.now()<2500;if(FRESH)root.classList.add("m-go");

/* ---------- a card's picture grows into the header of the page it opens (cross-document view transition) ---------- */
document.addEventListener("click",ev=>{const a=ev.target.closest('a[href^="project-"],a[href^="design-"],a[href^="post-"]');if(!a||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey)return;
 const im=(a.closest(".row,.code li")||a).querySelector(".pic img");if(!im)return;
 document.querySelectorAll('[style*="view-transition-name"]').forEach(x=>x.style.viewTransitionName="");
 const sh=$(".band>.shot");if(sh)sh.style.viewTransitionName="none";im.style.viewTransitionName="shot"});

/* ---------- the pictures of a gallery open full screen (without this script the link opens the file) ---------- */
let lb=null;
function openPics(links,first){
 const thumb=a=>a.querySelector("img")||a.closest(".band,.tl-hd").querySelector(".shot img"),im0=thumb(first);
 if(!lb){
  lb=document.createElement("dialog");lb.className="lb";lb.setAttribute("aria-label","Billede i fuld skærm");
  lb.innerHTML=$Z(`<div class="lb-i"><img alt=""></div><div class="lb-b"><p aria-live="polite"></p><div><button type="button" data-d="-1" aria-label="Forrige billede">${$D(ARR)}</button><button type="button" data-d="1" aria-label="Næste billede">${$D(ARR)}</button><button type="button" data-d="0">Luk</button></div></div>`);
  document.body.append($Z($D(lb)));
  const box=lb.querySelector(".lb-i"),im=box.firstChild;
  lb.addEventListener("click",ev=>{const b=ev.target.closest("[data-d]");if(b)return +b.dataset.d?lb.go(+b.dataset.d):lb.shut();
   if(ev.target===im){                                                          // a click enlarges the picture to its full size, at the point clicked
    if(!box.classList.contains("z")&&im.naturalWidth<=im.clientWidth)return;
    const r=im.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
    if(box.classList.toggle("z"))box.scrollTo(x*im.offsetWidth-box.clientWidth/2,y*im.offsetHeight-box.clientHeight/2)}
   else if(ev.target===box)lb.shut()});
  lb.addEventListener("keydown",ev=>{const d={ArrowRight:1,ArrowLeft:-1}[ev.key];if(d&&!box.classList.contains("z")){ev.preventDefault();lb.go(d)}});
  lb.addEventListener("cancel",ev=>{ev.preventDefault();lb.shut()});
  let x0=null;box.addEventListener("touchstart",ev=>{x0=ev.touches.length===1&&!box.classList.contains("z")?ev.touches[0].clientX:null},{passive:true});
  box.addEventListener("touchend",ev=>{if(x0===null)return;const dx=ev.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)lb.go(dx<0?1:-1)},{passive:true});
 }
 const box=lb.querySelector(".lb-i"),im=box.firstChild,n=links.length;let i=links.indexOf(first);
 // the thumbnail grows into the full picture and goes back into the one that is open
 const move=(t,f)=>{if(calm()||!document.startViewTransition)return f();
  im.style.viewTransitionName=lb.open?"":"none";if(!lb.open)t.style.viewTransitionName="lbi";
  document.startViewTransition(()=>{f();im.style.viewTransitionName=lb.open?"":"none";t.style.viewTransitionName=lb.open?"":"lbi"}).finished.finally(()=>{t.style.viewTransitionName=""})};
 const file=a=>a.dataset.full&&/\.avif$/.test(im0.currentSrc)?a.dataset.full:a.href;      // the largest picture, where the browser shows AVIF
 const set=k=>{i=(k+n)%n;const a=links[i],t=thumb(a);box.classList.remove("z");im.src=file(a);im.alt=t.alt;
  lb.querySelector("p").innerHTML=$Z(`${e(a.dataset.cap||a.closest("figure").querySelector("figcaption").textContent)}${n>1?`<small>${$D(i+1)} af ${$D(n)}</small>`:""}`);formulas(lb.querySelector("p"));
  if(n>1)for(const d of [1,-1])new Image().src=file(links[(i+d+n)%n])};
 lb.go=d=>{if(n>1)set(i+d)};
 lb.shut=()=>move(thumb(links[i]),()=>lb.close());
 lb.querySelectorAll('[data-d="1"],[data-d="-1"]').forEach(b=>b.hidden=n<2);
 set(i);im.decode().catch(()=>{}).then(()=>move(im0,()=>{lb.showModal();lb.querySelector('[data-d="0"]').focus({focusVisible:false})}));
}
document.addEventListener("click",ev=>{const a=ev.target.closest(".renders a,.bfig a,.near a,a.what");if(!a||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||!window.HTMLDialogElement)return;
 ev.preventDefault();const g=a.closest(".renders");openPics(g?[...g.querySelectorAll("a")]:[a],a)});

/* ---------- the game on the home page: the line between the map of 1850 and the map of 2050 ---------- */
const gmp=$(".gm-p");if(gmp)gmp.querySelector("input").addEventListener("input",e=>{gmp.classList.add("gm-d");gmp.style.setProperty("--gmx",e.target.value+"%")});

/* ---------- chemical formulas in everything written above ---------- */
if(page!=="cv")formulas(document.body);

/* ---------- reveal on scroll ---------- */
let first=MO;   // true until the first parts have been shown
function reveal(){
 const els=[...document.querySelectorAll(".rv:not(.in)")];
 if(!("IntersectionObserver" in window)){els.forEach(x=>x.classList.add("in"));return}
 // section headings rise from behind a line: those below the window, and all of them when nothing has been painted yet
 if(MO){const hs=[...document.querySelectorAll("main h2:not(.vh,.rh)")].filter(h=>!h.closest(".rv,.band,.bn,[hidden]")),top=hs.map(h=>h.getBoundingClientRect().top);   // read all places first, then write
  hs.forEach((h,i)=>{if(FRESH||top[i]>innerHeight){h.classList.add("rh");els.push(h)}})}
 const up=x=>{x.classList.add("in");if(x.classList.contains("rh"))setTimeout(()=>x.classList.remove("rh","in"),1e3)};   // by the clock, not at "transitionend": a heading whose panel closes on the way gets no such event
 // parts that reach the window together come one after another. The parts that stand in the window when the page opens are shown
 // at once and only settle in turn (class m-at, their turn in --d): the browser then counts the first screen as shown without delay
 io??=new IntersectionObserver(es=>{const on=es.filter(en=>en.isIntersecting).map(en=>en.target),step=MO?Math.min(70,420/on.length):0,open=first;first=false;
  on.forEach((x,i)=>{io.unobserve(x);
   if(open&&!x.classList.contains("rh")){x.style.setProperty("--d",i*step+"ms");x.classList.add("m-at","in");setTimeout(()=>{x.classList.remove("m-at");x.style.removeProperty("--d")},1500+i*step)}
   else step&&i?setTimeout(up,i*step,x):up(x)})},{rootMargin:"0px 0px -8% 0px"});
 els.forEach(x=>io.observe(x));
}
/* ---------- a card under the pointer: the place of the pointer goes into --mx and --my (0 to 1), the style sheet does the rest ---------- */
if(MO&&matchMedia("(hover:hover) and (pointer:fine)").matches){
 let card=null,px=0,py=0,tick=0,rest=0;
 // while the pointer rests on a project card (or the keyboard reaches it), the card shows the scene from close by; the picture is fetched then, not before
 const closer=c=>{const id=(/^project-(.+)\.html$/.exec(c.getAttribute("href")||"")||[])[1],p=c.querySelector(".pic");
  if(!NEAR[id]||!p||p.querySelector(".ap")||(navigator.connection||{}).saveData)return;
  p.insertAdjacentHTML("beforeend",$Z(nearPic(id,"620px")));const i=p.lastElementChild.querySelector("img");i.className="ap";i.loading="eager";i.decode().then(()=>i.classList.add("ok"),()=>0)};
 document.addEventListener("focusin",ev=>{if(ev.target.matches(".pc:focus-visible"))closer(ev.target)});
 const off=()=>{if(card){card.classList.remove("ptr");card.style.removeProperty("--mx");card.style.removeProperty("--my");card=null}};
 document.addEventListener("pointermove",ev=>{const c=ev.pointerType==="mouse"&&ev.target.closest?ev.target.closest(".pc,.pcard,.dcard,.tile,.tcard"):null;
  if(c!==card){off();card=c;if(c){c.classList.add("ptr");clearTimeout(rest);if(c.matches(".pc"))rest=setTimeout(()=>card===c&&closer(c),90)}}
  if(!c)return;px=ev.clientX;py=ev.clientY;
  tick||=requestAnimationFrame(()=>{tick=0;if(!card)return;const r=card.getBoundingClientRect();if(!r.width||!r.height)return;
   card.style.setProperty("--mx",Math.min(1,Math.max(0,(px-r.left)/r.width)).toFixed(3));card.style.setProperty("--my",Math.min(1,Math.max(0,(py-r.top)/r.height)).toFixed(3))})},{passive:true});
 document.documentElement.addEventListener("pointerleave",off);addEventListener("blur",off);addEventListener("scroll",off,{passive:true});
}
reveal();
export {e,col,formulas,regroup,calm,ARR,themeHead};   // for literature.js
/* made by a program from /assets/js/site.js, sha256 30c9e1a255cc2368 */
