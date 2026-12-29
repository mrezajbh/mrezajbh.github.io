import{$D,$P}from"../i18n.js";// The page "What the games teach": notes on hover for the strips and planes, the chart of the best game, and the games of the visitors.
// The numbers are in assets/data/game-lessons.json (computer players) and assets/data/game-players.json (visitors, written once a day).
import {columns} from "./charts.js";
import {hide,notes,show} from "./strips.js";
import {listing} from "./join.js";
const q=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>[...e.querySelectorAll(s)],get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.json()});
const n=x=>x.toLocaleString("en-US"),f1=(x,k=1)=>x.toFixed(k).replace("-","−"),mt=x=>Math.abs(x)<.05?"0":f1(x);
let lessons=null;const data=()=>lessons=lessons||get("../assets/data/game-lessons.json");
const LANG=document.documentElement.lang||"en";   // the date of the visitors' games is written as the language of the page writes it

notes();
for(const f of all(".gl-p")){
  const svg=q("svg",f);let cells=null;
  svg.addEventListener("pointerenter",async()=>{if(cells)return;const P=(await data()).full.plane;cells={P,m:new Map(P[f.dataset.p].map(([x,y,c])=>[x+","+y,c]))}});
  const on=e=>{if(!cells)return;const r=svg.getBoundingClientRect(),k=400/r.width,x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k,{x:X,y:Y}=cells.P,i=Math.floor((x-42)/350*X.n),j=Math.floor((292-y)/280*Y.n),c=cells.m.get(i+","+j);
    if(!c)return hide();const a=100*(X.from+i*X.step),b=Y.from+j*Y.step;show(`<b>${$P(n(c),"لعبة واحدة|لعبتان|# ألعاب|# لعبة")}</b><span>مستوى المعيشة من ${$D(f1(a,1))} إلى ${$D(f1(a+100*X.step,1))}%</span><span>الاحترار من ${$D(f1(b))} إلى ⁨${$D(f1(b+Y.step))} °C⁩</span>`,e.clientX,e.clientY)};
  svg.addEventListener("pointermove",on);svg.addEventListener("pointerdown",on);svg.addEventListener("pointerleave",hide);
}
// ---------- the best game against the real Denmark
data().then(J=>{const c=q("#gl-c");if(c)columns(c,{x:Array.from({length:20},(_,t)=>1850+10*t),you:J.full.best.co2,real:J.real.co2,unit:"Mt في السنة",f:mt,name:["أفضل لعبة","بالخيارات الحقيقية"]})}).catch(()=>{});

// ---------- the games of the visitors
const GOAL=["كل البلدات الـ 13 تبلغ حياة اليوم","مستوى معيشة مثل الدنماركيين الحقيقيين","لا غاز دفيئة متبقٍّ في عقد 2040","أقل من ⁨1.5 °C⁩"];
get("../assets/data/game-players.json").then(P=>{
  const v=q("#gl-v");q("#gl-n").textContent=$D(n(P.games));if(!P.games)return;
  const top=Math.max(...P.warm.n),day=new Date(P.made+"T12:00:00Z").toLocaleDateString(LANG==="en"?"en-GB":LANG+"-u-nu-latn",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}),first=Object.entries(P.first).map(([y,c])=>`${$D(n(c))} من ${$D(y)}`).reduce((a,b)=>`${a}، ${b}`);
  const last=P.warm.n.reduce((m,c,i)=>c?i:m,0),bins=P.warm.n.slice(0,Math.max(last+1,10));
  v.innerHTML=`<p>${$P(n(P.games),"لعبة محفوظة واحدة|لعبتان محفوظتان|# ألعاب محفوظة|# لعبة محفوظة")} حتى ⁨${$D(day)} (${$D(first)})⁩. وكل واحدة منها لُعبت من جديد من نصها.</p>
<div class="gl-two"><div><h3>الأهداف المبلوغة</h3><ul class="gl-g">${GOAL.map((g,i)=>`<li><span>${$D(g)}</span><b>${$D(n(P.goals[i]))} من ${$D(n(P.games))}</b></li>`).join("")}<li><span>الأهداف الأربعة كلها</span><b>${$D(n(P.goals[4]))} من ${$D(n(P.games))}</b></li></ul></div>
<div><h3>الاحترار في النهاية</h3><div class="gl-w" role="img" aria-label="الألعاب بحسب الاحترار: ${$D(listing(bins.map((c,i)=>`من ${$D(i*P.warm.step)} إلى ⁨${$D((i+1)*P.warm.step)} °C⁩: ${$D(c)}`)))}">${bins.map((c,i)=>`<i style="height:${c?Math.max(3,100*c/top):0}%"></i>`).join("")}</div><div class="gl-wx" aria-hidden="true">${bins.map((_,i)=>`<span>${i%2?"":$D((i*P.warm.step).toFixed(1))}</span>`).join("")}</div><p class="note">⁦°C⁩، لو عاش العالم كله هكذا</p></div></div>
<h3>الألعاب الأكثر خضرة</h3><ol class="gl-o">${P.best.slice(0,5).map(b=>`<li><b>⁦${$D(b.deg.toFixed(2))} °C⁩</b><span>مستوى المعيشة ${$D(f1(100*b.wel,1))}%،‏ ${$D(b.cities)} من 13 بلدة،‏ ⁨${$D(mt(b.net))} Mt⁩ من غازات الدفيئة في السنة في عقد 2040، خيارات خاصة من ${$D(b.first)}</span><a href="game.html#g=${b.g}">افتح</a></li>`).join("")}</ol>`;
  for(const s of all(".gl-w i",v))s.addEventListener("pointerenter",e=>{const i=[...s.parentElement.children].indexOf(s),r=s.getBoundingClientRect();show(`<b>${$P(n(P.warm.n[i]),"لعبة واحدة|لعبتان|# ألعاب|# لعبة")}</b><span>من ${$D(i*P.warm.step)} إلى ⁨${$D((i+1)*P.warm.step)} °C⁩</span>`,r.left+r.width/2,r.top)}),s.addEventListener("pointerleave",hide);
  if(P.model||P.common)more(P,v);
}).catch(()=>{});
// with enough games: what the greenest quarter does differently, and what a model learned from the visitors' games alone
function more(P,v){
  const val=(x,u)=>u==="%"?Math.round(100*x)+"%":f1(x);
  if(P.common)v.insertAdjacentHTML("beforeend",`<h3>ما يفعله الربع الأكثر خضرة بشكل مختلف</h3><div class="lc-tw"><table class="lc-t"><thead><tr><th scope="col">الخيار</th><th scope="col">الزمن</th><th scope="col">الربع الأكثر خضرة</th><th scope="col">كل التي أبلت حسنًا</th></tr></thead><tbody>${P.common.map(c=>`<tr><th scope="row">${$D(c.name)}</th><td>${$D(c.era)}</td><td>${$D(val(c.top,c.unit))}</td><td>${$D(val(c.all,c.unit))}</td></tr>`).join("")}</tbody></table></div>`);
  if(P.model)v.insertAdjacentHTML("beforeend",`<h3>ما تعلّمه النموذج منها</h3><p>يفسّر ${$D(Math.round(100*P.model.r2))}% من الفروق في الاحترار، في ${$D(n(P.model.test))} لعبة لم يكن قد رآها.</p><div class="lc-tw"><table class="gl-h"><thead><tr><th scope="col">الخيارات</th>${P.model.eras.map(e=>`<th scope="col">${$D(e)}</th>`).join("")}</tr></thead><tbody>${P.model.fields.map((f,i)=>`<tr><th scope="row">${$D(f)}</th>${P.model.worth[i].map(x=>x===null?"<td class=\"n\">غير معروف بعد</td>":`<td>${$D((100*Math.max(0,x)).toFixed(1))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
}
/* made by a program from /assets/js/game/lessons.js, sha256 8d5762ed79857a4e */
