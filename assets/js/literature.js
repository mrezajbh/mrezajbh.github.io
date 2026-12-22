// Literature and data: the page literature.html, and the block "Key papers / Data" of a project page.
// Papers, topics and datasets come from library.js, the published CO2 plasma results from assets/data/co2-plasma.json.
import {SITE} from "./data.js";
import {PAPERS,DATA,TOPICS,AS_OF} from "./library.js";
import {e,col,formulas,regroup,calm,ARR} from "./site.js";
const {TOP,SHORT,projects}=SITE;
const ORDER=["plasma","h2","co2","proc","energy","other"];
const num=v=>v.toLocaleString("en-US");
const day=(([y,m,d])=>`${d} ${["January","February","March","April","May","June","July","August","September","October","November","December"][m-1]} ${y}`)(AS_OF.split("-").map(Number));
const many=(n,w)=>`${num(n)} ${w}${n===1?"":"s"}`;
// a paper: [DOI, title, authors, journal, year, volume, pages, citations, Creative Commons licence or ""]
const meta=p=>`${e(p[2])} · <i>${e(p[3])}</i>${p[5]?` ${e(p[5])}`:""}${p[6]?`, ${e(p[6])}`:""} (${e(p[4])})${p[8]?`&ensp;<b class="oa">Open access, ${e(p[8])}</b>`:""}`;
const host=u=>new URL(u).hostname.replace("www.","");
const topicName=t=>e(t[1]);

/* ---------- project page: key papers and datasets on the topics of the project ---------- */
export function projectBlock(el,id){
 const T=TOPICS.filter(t=>t[5].includes(id));if(!T.length)return;
 const each=T.length===1?5:T.length===2?3:2,seen=new Set(),sets=[...new Set(T.flatMap(t=>t[4]))];
 const group=t=>{const L=t[3].filter(i=>!seen.has(i)).slice(0,each);if(!L.length)return"";L.forEach(i=>seen.add(i));
  return `<h3 class="tpk"><a href="literature.html#${e(t[0])}">${topicName(t)}</a><small>${L.length<t[3].length?`${L.length} of ${t[3].length} papers`:many(L.length,"paper")}</small></h3>
  <ul class="outs refs">${L.map(i=>PAPERS[i]).map(p=>`<li><a href="https://doi.org/${e(p[0])}"><span><b>${e(p[1])}</b><small>${meta(p)}</small></span><span class="ct">${many(p[7],"citation")}</span></a></li>`).join("")}</ul>`};
 el.innerHTML=`<section class="sect"><h2>Key papers</h2><div>${T.map(group).join("")}
  <p class="note">Background reading on the ${T.length>1?"topics":"topic"} of this project, most cited first. It is not the reference list of the work. Records and citation counts: Crossref, ${day}.</p></div></section>
 ${sets.length?`<section class="sect"><h2>Data</h2><div><ul class="outs refs">${sets.map(k=>[k,DATA[k]]).map(([,d])=>`<li><a href="${e(d[4])}"><span><b>${e(d[0])}</b><small>${e(d[2])}. ${e(d[1])}${d[3]?`, ${e(d[3])}`:""}</small></span><span>${e(host(d[4]))}</span></a></li>`).join("")}</ul></div></section>`:""}`;
 formulas(el);
}

/* ---------- the page: numbers of the lede, topics with their papers, datasets ---------- */
const papersOf=T=>[...new Set(T.flatMap(t=>t[3]))];
function topicCard(t){
 const J=t[5].map(id=>projects.find(p=>p.id===id)).filter(Boolean);
 return `<section class="tp" id="${e(t[0])}" data-t="${t[2]}"><h3>${topicName(t)}</h3>
 <ol>${t[3].map(i=>[i,PAPERS[i]]).map(([i,p])=>`<li data-p="${i}"><a href="https://doi.org/${e(p[0])}">${e(p[1])}</a><span class="by">${meta(p)}</span><span class="ct">${many(p[7],"citation")}</span></li>`).join("")}</ol>
 <dl>${t[4].length?`<div><dt>Data</dt><dd>${t[4].map(k=>`<a href="#d-${k}">${e(DATA[k][0].split(",")[0])}</a>`).join("")}</dd></div>`:""}
 ${J.length?`<div><dt>${J.length>1?"Projects":"Project"}</dt><dd>${J.map(p=>`<a href="project-${e(p.id)}.html">${e(p.title)}</a>`).join("")}</dd></div>`:""}</dl></section>`}
function lists(){
 const box=document.getElementById("topics"),dl=document.getElementById("datasets");
 if(!box.querySelector(".tp"))box.innerHTML=ORDER.map(th=>[th,TOPICS.filter(t=>t[2]===th)]).filter(([,T])=>T.length).map(([th,T])=>`<div class="tps" data-t="${th}" style="--c:${col(th)}"><h3 class="tps-h"><i></i>${e(TOP[th][0])}<small>${many(T.length,"topic")}, ${many(papersOf(T).length,"paper")}</small></h3><div class="tpg">${T.map(topicCard).join("")}</div></div>`).join("");
 let g="";if(!dl.querySelector("li"))dl.innerHTML=Object.entries(DATA).map(([k,d])=>{const head=d[5]===g?"":`<li class="gh"><h3>${e(g=d[5])}</h3></li>`,T=TOPICS.filter(t=>t[4].includes(k)),u=USED[k];
  return head+`<li id="d-${k}"${u?' class="on"':""}><h4><a href="${e(d[4])}">${e(d[0])}</a></h4><p class="ow">${e(d[1])}</p><p>${e(d[2])}.</p>${d[3]?`<p class="li">${e(d[3])}</p>`:""}${u?`<p class="us">Used on this website: ${u}</p>`:""}<p class="to">${T.map(t=>`<a href="#${e(t[0])}">${topicName(t)}</a>`).join("")}</p></li>`}).join("");
}
// datasets whose values this website shows
const USED={pioneer:'the chart above and the calculators for <a href="index.html?unit=mw#bench">microwave plasma</a> and <a href="index.html?unit=ga#bench">gliding arcs</a>',ecsim:'the <a href="index.html?unit=fc#bench">fuel cell calculator</a>',turbines:'the <a href="index.html?unit=plant#bench">wind calculator</a>'};

/* ---------- papers by year: one sheet per paper, in the colour of its theme ---------- */
const themeOf=i=>TOPICS.find(t=>t[3].includes(i))[2];
function shelf(el){
 const Y=PAPERS.map(p=>+p[4]),y0=Math.min(...Y),y1=Math.max(...Y),n=y1-y0+1,stack={};
 const L=PAPERS.map((p,i)=>i).sort((a,b)=>Y[a]-Y[b]||ORDER.indexOf(themeOf(a))-ORDER.indexOf(themeOf(b))||PAPERS[b][7]-PAPERS[a][7]);
 for(const i of L)stack[Y[i]]=(stack[Y[i]]||0)+1;const top=Math.max(...Object.values(stack)),k={};
 el.style.cssText=`--n:${n};--top:${top}`;
 el.innerHTML=L.map(i=>{const y=Y[i],s=k[y]=(k[y]??-1)+1;return `<button type="button" tabindex="-1" data-p="${i}" style="--x:${y-y0};--y:${s};--c:${col(themeOf(i))}" aria-label="${e(PAPERS[i][4])}: ${e(PAPERS[i][1])}"></button>`}).join("")
  +Array.from({length:n},(_,j)=>y0+j).filter(y=>y%10===0||y===y1).map(y=>`<span style="--x:${y-y0}"${y===y1?' class="z"':y%20||y1-y<10?' class="x"':""}>${y}</span>`).join("");   // .x: left out where the years stand close
 const card=document.createElement("div");card.className="wall-card sh-card";card.hidden=true;el.append(card);
 const show=b=>{const i=+b.dataset.p,p=PAPERS[i],th=themeOf(i);card.innerHTML=`<p class="tag" style="--c:${col(th)}"><i></i>${e(SHORT[th])}</p><h3>${e(p[1])}</h3><p>${meta(p)}</p><p>${many(p[7],"citation")}</p>`;formulas(card);card.hidden=false;
  const r=b.getBoundingClientRect(),q=el.getBoundingClientRect(),w=card.offsetWidth,h=card.offsetHeight,x=r.left-q.left+r.width/2-w/2;
  card.style.left=Math.max(0,Math.min(q.width-w,x))+"px";const up=r.top-q.top-h-10;card.style.top=(up>-140?up:r.bottom-q.top+10)+"px"};
 el.addEventListener("pointerover",ev=>{const b=ev.target.closest("button");if(b&&ev.pointerType==="mouse")show(b);else card.hidden=true});
 el.addEventListener("pointerleave",()=>{card.hidden=true});
 el.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const li=[...document.querySelectorAll(`#topics li[data-p="${b.dataset.p}"]`)].find(x=>x.offsetParent);if(!li)return;card.hidden=true;
  li.scrollIntoView({block:"center",behavior:calm()?"auto":"smooth"});li.classList.remove("hit");void li.offsetWidth;li.classList.add("hit")});
}

/* ---------- small windows: a topic is folded to its name, and opens on a tap, by a link to it or by a search ---------- */
const slim=matchMedia("screen and (max-width:860px)");   // a printed page shows every paper
const unfold=(c,on,auto)=>{const b=c.querySelector("h3 button");if(!b)return;c.classList.toggle("open",on);c.classList.toggle("auto",on&&!!auto);b.setAttribute("aria-expanded",on)};
function folds(){
 for(const c of document.querySelectorAll("#topics .tp")){const h=c.querySelector("h3"),b=h.querySelector("button");
  if(slim.matches&&!b){const x=document.createElement("button"),s=document.createElement("small"),n=c.querySelectorAll("li").length;x.type="button";x.append(...h.childNodes);x.innerHTML=`<span>${x.innerHTML}</span>`;s.textContent=many(n,"paper");x.append(s);h.append(x);c.classList.add("fold");unfold(c,false)}
  else if(!slim.matches&&b){h.append(...b.querySelector("span").childNodes);b.remove();c.classList.remove("fold","open","auto")}}
}
const reach=h=>{const x=h?document.getElementById(h):null;if(x?.matches(".tp"))unfold(x,true);return x};

/* ---------- search and theme filter ---------- */
const SUB={"₀":0,"₁":1,"₂":2,"₃":3,"₄":4,"₅":5,"₆":6,"₇":7,"₈":8,"₉":9};
const plain=s=>String(s).replace(/[₀-₉]/g,c=>SUB[c]).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[–—]/g,"-").replace(/ø/g,"o").toLowerCase();
function finder(){
 const bar=document.getElementById("lt-chips"),q=document.getElementById("lt-q"),out=document.getElementById("lt-n"),none=document.getElementById("lt-none"),oa=document.getElementById("lt-o"),sh=document.getElementById("shelf");
 const themes=[...document.querySelectorAll("#topics .tps")],cards=[...document.querySelectorAll("#topics .tp")],T=cards.map(c=>TOPICS.find(t=>t[0]===c.id));
 const hay=PAPERS.map(p=>plain([p[1],p[2],p[3],p[4],p[0]].join(" "))),names=T.map(t=>plain(t[1]+" "+TOP[t[2]][0]));
 const ks=["all",...ORDER.filter(t=>TOPICS.some(x=>x[2]===t))];
 bar.innerHTML=ks.map(t=>`<button class="chip" type="button" data-t="${t}" aria-pressed="${t==="all"}"${t==="all"?"":` style="--c:${col(t)}"`}>${t==="all"?"All":`<i></i>${e(SHORT[t])}`} <small>${papersOf(TOPICS.filter(x=>t==="all"||x[2]===t)).length}</small></button>`).join("");formulas(bar);
 let theme="all",open=false;
 const apply=()=>{const w=plain(q.value).split(/\s+/).filter(Boolean),on=new Set();let nt=0;
  cards.forEach((c,k)=>{const t=T[k],okT=theme==="all"||t[2]===theme,byName=w.length>0&&w.every(x=>names[k].includes(x));let any=false;
   for(const li of c.querySelectorAll("li")){const i=+li.dataset.p,ok=okT&&(!open||PAPERS[i][8]!=="")&&(byName||w.every(x=>hay[i].includes(x)||names[k].includes(x)));li.hidden=!ok;if(ok){any=true;on.add(i)}}
   c.hidden=!any;if(any)nt++});
  // the counts beside the names follow the filter
  for(const c of cards){const s=c.querySelector("h3 small");if(s)s.textContent=many(c.querySelectorAll("li:not([hidden])").length,"paper")}
  for(const x of themes){const V=[...x.querySelectorAll(".tp")].filter(c=>!c.hidden);x.hidden=!V.length;x.querySelector(".tps-h small").textContent=`${many(V.length,"topic")}, ${many(new Set(V.flatMap(c=>[...c.querySelectorAll("li:not([hidden])")].map(l=>l.dataset.p))).size,"paper")}`}
  sh?.querySelectorAll("button").forEach(b=>b.classList.toggle("off",!on.has(+b.dataset.p)));
  out.textContent=`${many(on.size,"paper")} in ${many(nt,"topic")}`;none.hidden=nt>0;
  cards.forEach(c=>{if(w.length&&nt<13&&!c.hidden){if(!c.classList.contains("open"))unfold(c,true,true)}else if(c.classList.contains("auto"))unfold(c,false)});
  bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===theme));oa.setAttribute("aria-pressed",open)};
 const url=()=>{const u=new URLSearchParams();if(theme!=="all")u.set("theme",theme);if(open)u.set("open","1");if(q.value.trim())u.set("q",q.value.trim());history.replaceState(null,"",location.pathname+(u.size?"?"+u:""))};
 bar.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;theme=b.dataset.t;regroup(cards,apply);url()});
 oa.addEventListener("click",()=>{open=!open;regroup(cards,apply);url()});
 let tm=0;q.addEventListener("input",()=>{clearTimeout(tm);tm=setTimeout(()=>{apply();url()},110)});
 q.form.addEventListener("submit",ev=>{ev.preventDefault();q.blur()});
 none.querySelector("button").addEventListener("click",()=>{q.value="";theme="all";open=false;apply();url();q.focus()});
 const u=new URLSearchParams(location.search);if(ks.includes(u.get("theme")))theme=u.get("theme");if(u.get("q"))q.value=u.get("q");open=u.has("open");apply();
}

/* ---------- chart: published results of CO2 plasmas, energy efficiency against conversion, both on logarithmic scales ---------- */
const TYPES=[["dbd","Dielectric barrier","dbd","dbd"],["mw","Microwave","microwave","mw"],["gda","Gliding arc","gliding-arc","ga"],["nrp","Nanosecond pulsed"],["rf","Radio frequency"],["corona","Corona"],["spark","Spark"],["other","Other"]];
const EV=2.93;                                                          // eV per molecule: standard enthalpy of CO2 splitting, 283 kJ/mol
const sig=(v,n=3)=>{const d=Math.max(0,n-1-Math.floor(Math.log10(Math.abs(v))));return (+v.toPrecision(n)).toLocaleString("en-US",{maximumFractionDigits:Math.min(d,6)})};
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const NS="http://www.w3.org/2000/svg";
const S=(t,a={},...k)=>{const x=document.createElementNS(NS,t);for(const n in a)if(a[n]!=null)x.setAttribute(n,a[n]);x.append(...k);return x};
function chart(el,D){
 const all=TYPES.flatMap(([k])=>[...D[k].p.map(p=>[p[0],p[1],k,0]),...D[k].c.map(p=>[p[0],p[1],k,1])]),count=k=>D[k].p.length+D[k].c.length;
 let type=null,cat="all",hot=null;
 el.innerHTML=`<div class="lc-p"><svg class="lc-svg" role="img" tabindex="0" aria-label="Scatter chart of ${num(all.length)} published results of CO₂ plasmas: energy efficiency against conversion, both on logarithmic scales. Use the arrow keys to go through the results; the table below sums them up."></svg><div class="b-tt" hidden></div></div>
 <div class="lc-s"><div class="lc-l" role="group" aria-label="Plasma type"><button type="button" data-k="" aria-pressed="true"><i class="all"></i><span>All plasma types</span><b>${num(all.length)}</b></button>${TYPES.map(([k,n])=>`<button type="button" data-k="${k}" class="k-${k}" aria-pressed="false"><i></i><span>${n}</span><b>${num(count(k))}</b></button>`).join("")}</div>
 <div class="lc-c" role="group" aria-label="Catalyst"><button type="button" data-c="all" aria-pressed="true">All</button><button type="button" data-c="0" aria-pressed="false"><i></i>Plasma only</button><button type="button" data-c="1" aria-pressed="false"><i class="h"></i>With a catalyst</button></div>
 <div class="lc-r" aria-live="polite"></div></div>`;
 const svg=el.querySelector("svg"),tt=el.querySelector(".b-tt"),read=el.querySelector(".lc-r"),box=svg.parentElement;
 const active=()=>all.filter(p=>(!type||p[2]===type)&&(cat==="all"||p[3]===+cat));
 let W=0,H=0,x0,x1,y0,y1,sx,sy,mark,guide,groups;
 const lg=Math.log10;
 function draw(){
  W=Math.round(box.clientWidth-parseFloat(getComputedStyle(box).paddingLeft)*2);if(W<200)return;const small=W<620;H=Math.round(small?Math.max(380,W*1.12):Math.min(660,Math.max(480,W*.72)));
  x0=44;x1=W-58;y1=small?54:56;y0=H-46;sx=v=>x0+(lg(v)+1)/3*(x1-x0);sy=v=>y0-(lg(v)+1)/3*(y0-y1);
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.setAttribute("width",W);svg.setAttribute("height",H);svg.replaceChildren();
  svg.append(S("clipPath",{id:"lc-clip"},S("rect",{x:x0,y:y1,width:x1-x0,height:y0-y1})),S("clipPath",{id:"lc-clip2"},S("rect",{x:x0-5,y:y1-5,width:x1-x0+10,height:y0-y1+10})));
  const g=S("g",{class:"gr"});for(const v of [.1,1,10,100]){g.append(S("line",{x1:x0,x2:x1,y1:sy(v),y2:sy(v),class:v===.1?"ax":null}),S("text",{x:x0-9,y:sy(v),dy:".32em","text-anchor":"end"},String(v)));
   g.append(S("line",{x1:sx(v),x2:sx(v),y1,y2:y0,class:v===.1?"ax":null}),S("text",{x:v===100?x1:sx(v),y:y0+19,"text-anchor":v===100?"end":"middle"},String(v)))}
  g.append(S("text",{class:"at",x:0,y:14},"Energy efficiency (%)"),S("text",{class:"at",x:(x0+x1)/2,y:H-5,"text-anchor":"middle"},"CO₂ conversion (%)"));svg.append(g);
  // lines of the same energy input per CO2 molecule fed: efficiency = conversion x 2.93 eV / energy input; their values stand outside the plot, where each line leaves it
  const L=S("g",{class:"iso"}),I=S("g",{"clip-path":"url(#lc-clip)"});L.append(I);
  for(const s of [.01,.1,1,10,100,1000]){const f=v=>v*EV/s,top=100/EV*s<100;I.append(S("line",{x1:sx(.1),y1:sy(f(.1)),x2:sx(100),y2:sy(f(100))}));
   L.append(top?S("text",{x:sx(100/EV*s),y:y1-8,"text-anchor":"middle"},num(s)+" eV"):S("text",{x:x1+7,y:sy(f(100)),dy:".32em"},num(s)+" eV"))}
  L.append(S("text",{class:"at",x:W,y:14,"text-anchor":"end"},small?"Input per CO₂ molecule":"Energy input per CO₂ molecule (sloped lines)"));
  svg.append(L);
  const refs=S("g",{class:"refs"});refs.append(S("line",{class:"tg",x1:x0,x2:x1,y1:sy(60),y2:sy(60)}));
  refs.append(S("path",{id:"lc-th",class:"th","clip-path":"url(#lc-clip)",d:"M"+D.thermal.map(([a,b])=>sx(a).toFixed(1)+","+sy(b).toFixed(1)).join("L")}));
  groups=S("g",{"clip-path":"url(#lc-clip2)"});const r=small?2.7:3.5;
  for(const [k] of [...TYPES].reverse())for(const c of [1,0]){const G=S("g",{class:`ps k-${k}${c?" h":""}`,"data-k":k,"data-c":c});for(const [x,y] of c?D[k].c:D[k].p)G.append(S("circle",{cx:sx(x).toFixed(1),cy:sy(y).toFixed(1),r:c?r-.2:r}));groups.append(G)}
  svg.append(groups,refs);
  svg.append(S("text",{class:"rl",x:x0+8,y:sy(60)-7},"Efficiency target, 60%"),S("text",{class:"rl",dy:"-7"},Object.assign(S("textPath",{href:"#lc-th",startOffset:small?"2%":"3%"}),{textContent:small?"Thermal splitting":"Thermal splitting at 1 bar, no CO lost on cooling"})));
  guide=S("path",{class:"gu",visibility:"hidden"});mark=S("circle",{class:"on",r:r+3.5,visibility:"hidden"});svg.append(guide,mark);tone();if(hot)point(hot);
 }
 const tone=()=>{el.dataset.type=type||"";groups.querySelectorAll(".ps").forEach(g=>{const on=(!type||g.dataset.k===type)&&(cat==="all"||g.dataset.c===cat);g.classList.toggle("off",!on)});if(type)groups.append(...groups.querySelectorAll(`[data-k="${type}"]`))};
 const nm=k=>TYPES.find(t=>t[0]===k)[1];
 function say(){const A=active(),t=TYPES.find(x=>x[0]===type);if(!A.length){read.innerHTML="<p>No result of this kind in the figure.</p>";return}
  const c=A.map(p=>p[0]),f=A.map(p=>p[1]),w=A.filter(p=>p[3]).length;
  read.innerHTML=`<p><b>${t?e(t[1]):"All plasma types"}${cat==="0"?", plasma only":cat==="1"?", with a catalyst":""}</b>${many(A.length,"result")}${cat==="all"?`, ${num(w)} with a catalyst`:""}</p>
  <dl><div><dt>Median<br>conversion</dt><dd>${sig(median(c),2)}%</dd></div><div><dt>Median<br>efficiency</dt><dd>${sig(median(f),2)}%</dd></div></dl>${t&&t[2]?`<p class="lk"><a href="#${t[2]}">Key papers</a><a href="index.html?unit=${t[3]}#bench">Calculator</a></p>`:""}`;formulas(read)}
 const off=()=>{hot=null;mark?.setAttribute("visibility","hidden");guide?.setAttribute("visibility","hidden");tt.hidden=true};
 function point(p){hot=p;const x=sx(p[0]),y=sy(p[1]);mark.setAttribute("cx",x);mark.setAttribute("cy",y);mark.setAttribute("class",`on k-${p[2]}`);guide.setAttribute("d",`M${x0},${y}H${x}V${y0}`);for(const o of [mark,guide])o.setAttribute("visibility","visible");
  tt.innerHTML=`<div class="r k-${p[2]}"><i class="sc${p[3]?" h":""}"></i><b>${e(nm(p[2]))}</b>${p[3]?"<span>with a catalyst</span>":""}</div><div class="r"><b>${sig(p[0])}%</b><span>CO₂ converted</span></div><div class="r"><b>${sig(p[1])}%</b><span>energy efficiency</span></div><div class="r"><b>${sig(EV*p[0]/p[1],2)} eV</b><span>energy input per CO₂ molecule</span></div>`;
  tt.hidden=false;tt.style.left="0px";const R=svg.getBoundingClientRect(),Q=box.getBoundingClientRect(),k=R.width/W,w=tt.offsetWidth,h=tt.offsetHeight,X=x*k+R.left-Q.left,Y=y*k+R.top-Q.top;
  tt.style.left=Math.max(4,X+16+w<=box.clientWidth-4?X+16:X-16-w)+"px";tt.style.top=Math.max(4,Math.min(box.clientHeight-h-4,Y-h/2))+"px"}
 const near=ev=>{const r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*W,y=(ev.clientY-r.top)/r.height*H;let best=null,d=(ev.pointerType==="mouse"?20:30)**2;for(const p of active()){const q=(sx(p[0])-x)**2+(sy(p[1])-y)**2;if(q<d){d=q;best=p}}best?best!==hot&&point(best):off()};
 svg.addEventListener("pointermove",near);svg.addEventListener("pointerdown",near);svg.addEventListener("pointerleave",ev=>{if(ev.pointerType==="mouse")off()});svg.addEventListener("blur",off);
 svg.addEventListener("keydown",ev=>{const A=active().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),i=A.indexOf(hot),to={ArrowRight:i+1,ArrowUp:i+1,ArrowLeft:i-1,ArrowDown:i-1,PageDown:i+25,PageUp:i-25,Home:0,End:A.length-1}[ev.key];
  if(to!=null&&A.length){ev.preventDefault();point(A[Math.max(0,Math.min(A.length-1,to))])}else if(ev.key==="Escape")off()});
 el.addEventListener("click",ev=>{const b=ev.target.closest(".lc-s button");if(!b)return;if(b.dataset.c)cat=b.dataset.c;else type=b.dataset.k&&b.dataset.k!==type?b.dataset.k:null;off();
  el.querySelectorAll(".lc-l button").forEach(x=>x.setAttribute("aria-pressed",(x.dataset.k||null)===type));el.querySelectorAll(".lc-c button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.c===cat));tone();say()});
 draw();say();let w0=box.clientWidth;new ResizeObserver(()=>{if(box.clientWidth!==w0){w0=box.clientWidth;off();draw()}}).observe(box);
}
// the same numbers as a table, one line per plasma type
function sums(el,D){
 const rows=[...TYPES.map(([k,n])=>[n,D[k].p,D[k].c]),["All plasma types",TYPES.flatMap(([k])=>D[k].p),TYPES.flatMap(([k])=>D[k].c)]];
 el.innerHTML=`<table class="lc-t"><caption class="vh">Published results by plasma type</caption><thead><tr><th scope="col">Plasma</th><th scope="col">Results</th><th scope="col">With a catalyst</th><th scope="col">Conversion, median</th><th scope="col">Conversion, highest</th><th scope="col">Efficiency, median</th><th scope="col">Efficiency, highest</th></tr></thead><tbody>${rows.map(([n,p,c])=>{const A=[...p,...c],x=A.map(q=>q[0]),y=A.map(q=>q[1]);return `<tr><th scope="row">${n}</th><td>${num(A.length)}</td><td>${num(c.length)}</td><td>${sig(median(x),2)}%</td><td>${sig(Math.max(...x),2)}%</td><td>${sig(median(y),2)}%</td><td>${sig(Math.max(...y),2)}%</td></tr>`}).join("")}</tbody></table>`;
}

export function mountPage(){
 const $=id=>document.getElementById(id);
 lists();for(const x of [$("topics"),$("datasets")])formulas(x);
 const sh=$("shelf");if(sh)shelf(sh);folds();slim.addEventListener("change",folds);finder();
 $("topics").addEventListener("click",ev=>{const b=ev.target.closest(".fold h3 button");if(b){const c=b.closest(".tp");unfold(c,!c.classList.contains("open"))}});
 addEventListener("hashchange",()=>reach(location.hash.slice(1)));
 const dt=$("lc-sums").closest("details");let was=false;addEventListener("beforeprint",()=>{was=dt.open;dt.open=true});addEventListener("afterprint",()=>{dt.open=was});
 // a link to one topic or dataset: its place is known only now
 const x=reach(location.hash.slice(1));if(x){x.scrollIntoView();x.classList.add("hit")}
 return fetch("assets/data/co2-plasma.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(D=>{const t=$("lc-sums");if(!t.firstElementChild)sums(t,D);chart($("lchart"),D)}).catch(err=>{console.warn(err);$("lchart").classList.add("none")});
}
