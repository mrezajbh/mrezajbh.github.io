import{$D,$P}from"./i18n.js";// Literature and data: the page literature.html, and the block "Key papers / Data" of a project page.
// Papers, topics and datasets come from library.js; the charts of the page are in charts.js.
import {SITE} from "./data.js";
import {PAPERS,DATA,TOPICS,AS_OF} from "./library.js";
import {e,col,formulas,regroup,calm,ARR,UNIT_PAGE,themeHead} from "./site.js";
const {TOP,SHORT,projects}=SITE;
const ORDER=["plasma","h2","co2","proc","energy","other"];
// the project whose picture stands at the head of each theme (others than on the research page)
const HEAD={plasma:"co2-decomposition-dbd-plasma",h2:"pem-fuel-cell-temperature-simulator",co2:"co2-capture-cost-model",proc:"steel-green-hydrogen-biomass",energy:"renewable-ammonia-denmark-tea",other:"heat-exchanger-cfd-fluent"};
const count=(T,P)=>`${many(T,"موضوع واحد|موضوعان|# مواضيع|# موضوعًا")}, ${many(P,"ورقة واحدة|ورقتان|# أوراق|# ورقة")}`;
const num=v=>v.toLocaleString("en-US");
const day=(([y,m,d])=>`${d} ${["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][m-1]} ${y}`)(AS_OF.split("-").map(Number));
const many=(n,w)=>`${$P(num(n),w)}`;
// a paper: [DOI, title, authors, journal, year, volume, pages, citations, Creative Commons licence or "", free copy: [address, repository], 1 (free at the publisher) or ""]
const free=p=>p[8]!==""||p[9]!=="",copy=p=>Array.isArray(p[9])?`نسخة مجانية،‏ ${$D(e(p[9][1]))}`:"";
const oa=(p,link)=>p[8]?`<b class="oa">وصول مفتوح،‏ ${$D(e(p[8]))}</b>`:p[9]===1?"<b class=\"oa\">مجاني لدى الناشر</b>":!copy(p)?"":link?`<a class="oa" href="${e(p[9][0])}">${$D(copy(p))}</a>`:`<b class="oa">${$D(copy(p))}</b>`;
const meta=(p,mark=oa(p))=>`${$D(e(p[2]))} · <i>${$D(e(p[3]))}</i>${p[5]?` ${$D(e(p[5]))}`:""}${p[6]?`, ${$D(e(p[6]))}`:""} (${$D(e(p[4]))})${mark?`&ensp;${$D(mark)}`:""}`;
const host=u=>/zenodo/.test(u)?"zenodo.org":/dryad/.test(u)?"datadryad.org":new URL(u).hostname.replace("www.","");   // where a DOI of a data archive leads
const brief=n=>n.length<40?n:n.split(",")[0];                               // a long name without its addition
const topicName=t=>e(t[1]);

// charts of the page and the topics they belong to
const CHARTS={"x-plasma":["نتائج منشورة لبلازما CO₂","كفاءة الطاقة مقابل التحويل",["plasma-co2","dbd","microwave","gliding-arc","plasma-catalysis","dry-reforming"]],"x-methanol":["نتائج منشورة لمحفّزات الميثانول","المردود مقابل درجة الحرارة، مع الحد عند الاتزان",["methanol"]],"x-year":["سنة من طاقة الرياح والشمس","كل ساعة من عام 2025 في غرب الدنمارك، مقابل استهلاك الكهرباء",["wind-solar","power-to-x"]]};
const chartsOf=T=>Object.entries(CHARTS).filter(([,c])=>T.some(t=>c[2].includes(t[0])));
/* ---------- project page: key papers and datasets on the topics of the project ---------- */
export function projectBlock(el,id){
 const T=TOPICS.filter(t=>t[5].includes(id));if(!T.length)return;
 const each=T.length===1?5:T.length===2?3:2,seen=new Set(),most=Math.max(...T.map(t=>t[4].length)),all=[...new Set(Array.from({length:most},(_,i)=>T.map(t=>t[4][i])).flat().filter(Boolean))],sets=all.slice(0,6);   // the first dataset of every topic, then the second ones
 const group=t=>{const L=t[3].filter(i=>!seen.has(i)).slice(0,each);if(!L.length)return"";L.forEach(i=>seen.add(i));
  return `<h3 class="tpk"><a href="../literature.html#${e(t[0])}">${$D(topicName(t))}</a><small>${L.length<t[3].length?`${$D(L.length)} من ${$P(t[3].length,"ورقة واحدة|ورقتين|# أوراق|# ورقة")}`:$D(many(L.length,"ورقة واحدة|ورقتان|# أوراق|# ورقة"))}</small></h3>
  <ul class="outs refs">${L.map(i=>PAPERS[i]).map(p=>`<li${copy(p)?' class="fc"':""}><a href="https://doi.org/${e(p[0])}"><span><b>${$D(e(p[1]))}</b><small>${$D(meta(p,copy(p)?"":oa(p)))}</small></span><span class="ct">${$D(many(p[7],"اقتباس واحد|اقتباسان|# اقتباسات|# اقتباسًا"))}</span></a>${copy(p)?`<a class="fr" href="${e(p[9][0])}">${$D(copy(p))}</a>`:""}</li>`).join("")}</ul>`};
 el.innerHTML=`<section class="sect"><h2>أوراق أساسية</h2><div>${T.map(group).join("")}
  <p class="note">قراءة تمهيدية في موضوع هذا المشروع، الأكثر اقتباسًا أولًا. وهي ليست قائمة مراجع العمل. السجلات وأعداد الاقتباسات: Crossref،‏ ${$D(day)}.</p></div></section>
 ${sets.length?`<section class="sect"><h2>بيانات</h2><div><ul class="outs refs">${chartsOf(T).map(([k,c])=>`<li><a href="../literature.html#${k}"><span><b>${$D(e(c[0]))}</b><small>${$D(e(c[1]))}. مخطط تفاعلي على هذا الموقع</small></span><span>فتح المخطط</span></a></li>`).join("")}${sets.map(k=>[k,DATA[k]]).map(([,d])=>`<li><a href="${e(d[4])}"><span><b>${$D(e(d[0]))}</b><small>${$D(e(d[2]))}. ${$D(e(d[1]))}${d[3]?`, ${$D(e(d[3]))}`:""}</small></span><span>${$D(e(host(d[4])))}</span></a></li>`).join("")}</ul>${all.length>sets.length?`<p class="note"><a href="../literature.html#data">${$D(many(all.length-sets.length,"مجموعة بيانات أخرى|مجموعتا بيانات أخريان|# مجموعات بيانات أخرى|# مجموعة بيانات أخرى"))} حول هذه المواضيع</a></p>`:""}</div></section>`:""}`;
 formulas(el);
}

/* ---------- the page: numbers of the lede, topics with their papers, datasets ---------- */
const papersOf=T=>[...new Set(T.flatMap(t=>t[3]))];
function topicCard(t){
 const J=t[5].map(id=>projects.find(p=>p.id===id)).filter(Boolean);
 return `<section class="tp" id="${e(t[0])}" data-t="${t[2]}"><h3>${$D(topicName(t))}</h3>
 <ol>${t[3].map(i=>[i,PAPERS[i]]).map(([i,p])=>`<li data-p="${i}"><a href="https://doi.org/${e(p[0])}">${$D(e(p[1]))}</a><span class="by">${$D(meta(p,oa(p,true)))}</span><span class="ct">${$D(many(p[7],"اقتباس واحد|اقتباسان|# اقتباسات|# اقتباسًا"))}</span></li>`).join("")}</ol>
 <dl>${chartsOf([t]).map(([k,c])=>`<div><dt>مخطط</dt><dd><a href="#${k}">${$D(e(c[0]))}</a></dd></div>`).join("")}${t[4].length?`<div><dt>بيانات</dt><dd>${t[4].map(k=>`<a href="#d-${k}">${$D(e(brief(DATA[k][0])))}</a>`).join("")}</dd></div>`:""}
 ${J.length?`<div><dt>${J.length>1?"المشاريع":"مشروع"}</dt><dd>${J.map(p=>`<a href="project-${e(p.id)}.html">${$D(e(p.title))}</a>`).join("")}</dd></div>`:""}</dl></section>`}
function lists(){
 const box=document.getElementById("topics"),dl=document.getElementById("datasets");
 if(!box.querySelector(".tp"))box.innerHTML=$D(ORDER.map(th=>[th,TOPICS.filter(t=>t[2]===th)]).filter(([,T])=>T.length).map(([th,T])=>`<div class="tps" data-t="${th}" style="--c:${col(th)}">${$D(themeHead(th,HEAD[th],count(T.length,papersOf(T).length),{h:"h3",cls:" tps-h",sizes:"(max-width:860px) 100vw, 440px"}))}<div class="tpg">${T.map(topicCard).join("")}</div></div>`).join(""));
 let g="";if(!dl.querySelector("li"))dl.innerHTML=$D(Object.entries(DATA).map(([k,d])=>{const head=d[5]===g?"":`<li class="gh"><h3>${$D(e(g=d[5]))}</h3></li>`,T=TOPICS.filter(t=>t[4].includes(k)),u=USED[k];
  return `${head}<li id="d-${k}"${u?' class="on"':""}><h4><a href="${e(d[4])}">${$D(e(d[0]))}</a></h4><p class="ow">${$D(e(d[1]))}</p><p>${$D(e(d[2]))}.</p>${d[3]||d[6]?`<p class="li">${[d[3]?e(d[3]):"",d[6]?`المقالة: <a href="https://doi.org/${e(d[6][0])}">${$D(e(d[6][1]))}</a>`:""].filter(Boolean).join(" · ")}</p>`:""}${u?`<p class="us">تُستخدم على هذا الموقع: ${$D(u)}</p>`:""}<p class="to">${T.map(t=>`<a href="#${e(t[0])}">${$D(topicName(t))}</a>`).join("")}</p></li>`}).join(""));
}
// datasets whose values this website shows
const BENCH=(u,t)=>`<a href="${UNIT_PAGE[u]}">${$D(t)}</a>`;
const USED={pioneer:`<a href="#x-plasma">مخطط نتائج بلازما CO₂</a>، وحاسبتا ${$D(BENCH("mw","بلازما الميكروويف"))} و${$D(BENCH("ga","القوس المنزلق"))}`,wolf:BENCH("mw","حاسبة بلازما الميكروويف"),sun:BENCH("dbd","حاسبة الأمونيا"),feng:BENCH("dbd","حاسبة الأمونيا"),vodlan:BENCH("dbd","حاسبة الأمونيا"),
 themecat:"<a href=\"#x-methanol\">مخطط محفّزات الميثانول</a>",ecsim:BENCH("fc","حاسبة خلية الوقود"),brundiers:BENCH("pem","حاسبة المحلّل الكهربائي"),turbines:BENCH("plant","حاسبة الرياح"),energidata:`<a href="#x-year">خريطة عام 2025</a>, ${$D(BENCH("plant","حاسبة الرياح"))}`};

/* ---------- papers by year: one sheet per paper, in the colour of its theme ---------- */
const themeOf=i=>TOPICS.find(t=>t[3].includes(i))[2];
function shelf(el){
 const Y=PAPERS.map(p=>+p[4]),y0=Math.min(...Y),y1=Math.max(...Y),n=y1-y0+1,stack={};
 const L=PAPERS.map((p,i)=>i).sort((a,b)=>Y[a]-Y[b]||ORDER.indexOf(themeOf(a))-ORDER.indexOf(themeOf(b))||PAPERS[b][7]-PAPERS[a][7]);
 for(const i of L)stack[Y[i]]=(stack[Y[i]]||0)+1;const top=Math.max(...Object.values(stack)),k={};
 el.style.cssText=`--n:${n};--top:${top}`;
 el.innerHTML=L.map(i=>{const y=Y[i],s=k[y]=(k[y]??-1)+1;return `<button type="button" tabindex="-1" data-p="${i}" style="--x:${y-y0};--y:${s};--c:${col(themeOf(i))}" aria-label="${e(PAPERS[i][4])}: ${e(PAPERS[i][1])}"></button>`}).join("")
  +Array.from({length:n},(_,j)=>y0+j).filter(y=>y%10===0||y===y1).map(y=>`<span style="--x:${y-y0}"${y===y1?' class="z"':y%20||y1-y<10?' class="x"':""}>${$D(y)}</span>`).join("");   // .x: left out where the years stand close
 const card=document.createElement("div");card.className="wall-card sh-card";card.hidden=true;el.append($D(card));
 const show=b=>{const i=+b.dataset.p,p=PAPERS[i],th=themeOf(i);card.innerHTML=`<p class="tag" style="--c:${col(th)}"><i></i>${$D(e(SHORT[th]))}</p><h3>${$D(e(p[1]))}</h3><p>${$D(meta(p))}</p><p>${$D(many(p[7],"اقتباس واحد|اقتباسان|# اقتباسات|# اقتباسًا"))}</p>`;formulas(card);card.hidden=false;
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
  if(slim.matches&&!b){const x=document.createElement("button"),s=document.createElement("small"),n=c.querySelectorAll("li").length;x.type="button";x.append(...[...h.childNodes].map(v=>$D(v)));x.innerHTML=`<span>${$D(x.innerHTML)}</span>`;s.textContent=$D(many(n,"ورقة واحدة|ورقتان|# أوراق|# ورقة"));x.append($D(s));h.append($D(x));c.classList.add("fold");unfold(c,false)}
  else if(!slim.matches&&b){h.append(...[...b.querySelector("span").childNodes].map(v=>$D(v)));b.remove();c.classList.remove("fold","open","auto")}}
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
 bar.innerHTML=$D(ks.map(t=>`<button class="chip" type="button" data-t="${t}" aria-pressed="${t==="all"}"${t==="all"?"":` style="--c:${col(t)}"`}>${t==="all"?"الكل":`<i></i>${$D(e(SHORT[t]))}`} <small>${$D(papersOf(TOPICS.filter(x=>t==="all"||x[2]===t)).length)}</small></button>`).join(""));formulas(bar);
 let theme="all",open=false;
 const apply=()=>{const w=plain(q.value).split(/\s+/).filter(Boolean),on=new Set();let nt=0;
  cards.forEach((c,k)=>{const t=T[k],okT=theme==="all"||t[2]===theme,byName=w.length>0&&w.every(x=>names[k].includes(x));let any=false;
   for(const li of c.querySelectorAll("li")){const i=+li.dataset.p,ok=okT&&(!open||free(PAPERS[i]))&&(byName||w.every(x=>hay[i].includes(x)||names[k].includes(x)));li.hidden=!ok;if(ok){any=true;on.add(i)}}
   c.hidden=!any;if(any)nt++});
  // the counts beside the names follow the filter
  for(const c of cards){const s=c.querySelector("h3 small");if(s)s.textContent=$D(many(c.querySelectorAll("li:not([hidden])").length,"ورقة واحدة|ورقتان|# أوراق|# ورقة"))}
  for(const x of themes){const V=[...x.querySelectorAll(".tp")].filter(c=>!c.hidden);x.hidden=!V.length;x.querySelector(".tps-h p").textContent=$D(count(V.length,new Set(V.flatMap(c=>[...c.querySelectorAll("li:not([hidden])")].map(l=>l.dataset.p))).size))}
  sh?.querySelectorAll("button").forEach(b=>b.classList.toggle("off",!on.has(+b.dataset.p)));
  out.textContent=`${$D(many(on.size,"ورقة واحدة|ورقتان|# أوراق|# ورقة"))} في ${$D(many(nt,"موضوع واحد|موضوعان|# مواضيع|# موضوعًا"))}`;none.hidden=nt>0;
  cards.forEach(c=>{if(w.length&&nt<13&&!c.hidden){if(!c.classList.contains("open"))unfold(c,true,true)}else if(c.classList.contains("auto"))unfold(c,false)});
  bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===theme));oa.setAttribute("aria-pressed",open)};
 // the address keeps what else stands in it: the chart that is open, and a result that the visitor added to a chart
 const url=()=>{const u=new URLSearchParams(location.search);for(const k of ["theme","open","q"])u.delete(k);if(theme!=="all")u.set("theme",theme);if(open)u.set("open","1");if(q.value.trim())u.set("q",q.value.trim());const t=u.toString();history.replaceState(null,"",location.pathname+(t?"?"+t:"")+(/^#x-/.test(location.hash)?location.hash:""))};
 bar.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;theme=b.dataset.t;regroup(cards,apply);url()});
 oa.addEventListener("click",()=>{open=!open;regroup(cards,apply);url()});
 let tm=0;q.addEventListener("input",()=>{clearTimeout(tm);tm=setTimeout(()=>{apply();url()},110)});
 q.form.addEventListener("submit",ev=>{ev.preventDefault();q.blur()});
 none.querySelector("button").addEventListener("click",()=>{q.value="";theme="all";open=false;apply();url();q.focus()});
 const u=new URLSearchParams(location.search);if(ks.includes(u.get("theme")))theme=u.get("theme");if(u.get("q"))q.value=u.get("q");open=u.has("open");apply();
}

/* ---------- the charts share one place: one tab for each, and a chart is loaded when its tab is first opened ---------- */
function tabs(){
 const list=document.getElementById("xt"),T=[...list.children],P=T.map(t=>document.getElementById(t.hash.slice(1)));
 list.setAttribute("role","tablist");T.forEach((t,i)=>{t.setAttribute("role","tab");t.setAttribute("aria-controls",P[i].id);P[i].setAttribute("role","tabpanel");P[i].setAttribute("aria-labelledby",t.id)});
 const open=id=>{const k=P.findIndex(p=>p.id===id);if(k<0)return false;T.forEach((t,i)=>{const on=i===k;t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1;P[i].classList.toggle("on",on)});
  const c=P[k].querySelector(".lc");if(!c.dataset.on){c.dataset.on=1;import("./charts.js").then(m=>m.load(c))}return true};
 const pick=t=>{open(t.hash.slice(1));history.replaceState(null,"",location.pathname+location.search+t.hash)};
 list.addEventListener("click",ev=>{const t=ev.target.closest("a");if(!t||ev.metaKey||ev.ctrlKey)return;ev.preventDefault();pick(t)});
 list.addEventListener("keydown",ev=>{const i=T.indexOf(document.activeElement),to={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:T.length-1}[ev.key];if(i<0||(to==null&&ev.key!==" "))return;ev.preventDefault();const t=T[((to??i)+T.length)%T.length];t.focus();pick(t)});
 return open;
}

export function mountPage(){
 const $=id=>document.getElementById(id),open=tabs(),bar=$("xt");
 lists();for(const x of [$("topics"),$("datasets")])formulas(x);
 const sh=$("shelf");if(sh)shelf(sh);folds();slim.addEventListener("change",folds);finder();
 $("topics").addEventListener("click",ev=>{const b=ev.target.closest(".fold h3 button");if(b){const c=b.closest(".tp");unfold(c,!c.classList.contains("open"))}});
 addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(open(h))bar.scrollIntoView();else reach(h)});
 // a printed page shows the numbers of the chart that is open
 let was=[];addEventListener("beforeprint",()=>{was=[...document.querySelectorAll(".cpn.on details:not([open])")];for(const d of was)d.open=true});addEventListener("afterprint",()=>{for(const d of was)d.open=false});
 // a link to one chart, topic or dataset: its place is known only now
 const h=location.hash.slice(1);if(open(h))bar.scrollIntoView();else{open("x-plasma");const x=reach(h);if(x){x.scrollIntoView();x.classList.add("hit")}}
}
/* made by a program from /assets/js/literature.js, sha256 07d273fdf124efa7 */
