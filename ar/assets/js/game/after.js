import{$D,$P}from"../i18n.js";// What comes after the last decade: can Denmark save itself, and does the plan hold in a bad year? The rules stand in follow.js and trials.js.
import {N} from "./engine.js";
import {EVENTS,YEARS} from "./trials.js";
import {GROUPS,FUTURES,warm} from "./follow.js";
import {split} from "./code.js";
import * as W from "./names.js";
import {sig,pct} from "./fmt.js";
import {listing,signed} from "./join.js";
const deg=(x,d=2)=>`⁦${$D(x.toFixed(d).replace("-","−"))} °C⁩`,fine=x=>Math.abs(x)<.0005?"⁦0 °C⁩":Math.abs(x)<.0995?`⁦${$D(sig(x,2))} °C⁩`:deg(x);
const tell=(who,g)=>Math.abs(g)<.0005?`${$D(who)}: يتغيّر احترار الأرض بأقل من ⁨0.001 °C⁩.`:g>0?`${$D(who)}: ينقص احترار الأرض بمقدار ${$D(fine(g))}.`:`${$D(who)}: يزيد احترار الأرض بمقدار ${$D(fine(-g))}.`;
// ---------- who follows
export function question(el,s,from,whose="دنماركك"){
  const none=warm(s,from,null),world=GROUPS[GROUPS.length-1],R=[{name:"لا أحد",share:0,...none},...GROUPS.map(w=>({name:w.name,share:w.real[17]/world.real[17],...warm(s,from,w)}))],dk=R[1],all=R[R.length-1];
  const top=Math.max(4.5,Math.ceil(Math.max(...R.map(r=>r.late))*2)/2),low=Math.min(1,Math.floor(Math.min(...R.map(r=>r.late))*2)/2),at=x=>(100*(x-low)/(top-low)).toFixed(2)+"%",gone=r=>none.late-r.late;
  const lines=FUTURES.map(f=>`<i style="left:${at(f.deg)}"></i>`).join(""),share=x=>x>=.995?"كل الغازات":`${$D(pct(x,x<.01?1:0))} من الغازات`;
  el.innerHTML=`<h3>هل تستطيع الدنمارك أن تنقذ نفسها؟</h3>
<p>${from?`افترض أن الآخرين يعيشون مثل ${$D(whose)} من عقد ${$D(1850+10*from)} فصاعدًا`:`افترض أن الآخرين عاشوا مثل ${$D(whose)} منذ 1850`}. كل بقية العالم تفعل ما فعلته حقًّا، وتُبقي على غازات 2023. كم تكون الأرض دافئة في نهاية القرن؟</p>
<table class="g-fol"><caption class="vh">الاحترار في نهاية القرن، بحسب مَن يتبع</caption><thead><tr><th scope="col">مَن يتبع<small>وما يُطلقه اليوم</small></th><td aria-hidden="true"><div class="tr">${FUTURES.map(f=>f.deg>low+.75*(top-low)?`<span class="r" style="right:${(100*(top-f.deg)/(top-low)).toFixed(2)}%"><b>${$D(f.deg.toFixed(1))}</b>${$D(f.name)}</span>`:`<span style="left:${at(f.deg)}"><b>${$D(f.deg.toFixed(1))}</b>${$D(f.name)}</span>`).join("")}</div></td><th scope="col">الاحترار</th></tr></thead><tbody>${R.map((r,i)=>`<tr><th scope="row">${$D(r.name)}${i?`<small>${$D(share(r.share))}</small>`:""}</th><td aria-hidden="true"><div class="tr">${$D(lines)}${gone(r)>.02?`<u style="left:${at(r.late)};width:${(100*gone(r)/(top-low)).toFixed(2)}%"></u>`:""}<b style="left:${at(r.late)}"${i?"":' class="no"'}></b></div></td><td><strong>${$D(deg(r.late))}</strong>${i?`<small>${$D(signed(Math.abs(gone(r))<.0005?"":gone(r)>0?"−":"+",fine(Math.abs(gone(r)))))}</small>`:""}</td></tr>`).join("")}</tbody></table>
<p class="g-hint g-fn">الخطوط الثلاثة مستقبلات هيئة المناخ: ${$D(listing(FUTURES.map(f=>`${f.deg.toFixed(1)} ${f.name}`)))}.</p>
<p class="g-say"><b>${$D(tell("الدنمارك وحدها",gone(dk)))} ${$D(tell("الجميع معًا",gone(all)))}</b> ${gone(all)>.0005?"الدنمارك لا تستطيع أن تنقذ نفسها وحدها. تستطيع أن تسير في المقدمة، وتستطيع أن تخبر الآخرين.":"مع هذه الخيارات لا ينبغي لأحد أن يتبع."}</p>
<details class="g-tab g-dmi"><summary>ماذا يعني الاحترار للدنمارك</summary><div><table><caption class="vh">الدنمارك في نهاية القرن في ثلاثة مستقبلات</caption><thead><tr><th scope="col">الدنمارك في 2071 إلى 2100</th>${FUTURES.map(f=>`<th scope="col">${$D(f.name)}, ${$D(deg(f.deg,1))}</th>`).join("")}</tr></thead><tbody>${[
  ["أدفأ مما في 1981 إلى 2010",f=>signed("+",deg(f.temp,1))],["البحر عند الساحل",f=>`⁨+${$D(f.sea[0])}⁩ إلى ⁨${$D(f.sea[1])} cm⁩`],["فيضانات عواصف كانت تأتي مرة كل 20 سنة",f=>`عدد المرات: ${$D(f.surge[0])} إلى ${$D(f.surge[1])}`],["الأمطار الغزيرة المفاجئة",f=>`+${f.burst}%`],["المطر في الشتاء",f=>`+${sig(f.rain,3)}%`],["أيام موجة الحر في السنة (كانت 2)",f=>f.heat]].map(([n,f])=>`<tr><th scope="row">${$D(n)}</th>${FUTURES.map(x=>`<td>${$D(f(x))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
<p>المستقبلات هي مستقبلات هيئة المناخ (⁨<a href="https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf" rel="noopener" target="_blank">IPCC 2021</a>⁩). وما تعنيه للدنمارك حسبه <a href="https://download.dmi.dk/Research_Projects/klimaatlas/v2025a/kommune_reports/DMI_Klimaatlas_v2025a_Denmark-report.pdf" rel="noopener" target="_blank">المعهد الدنماركي للأرصاد الجوية</a>.</p></details>`;
  return{none,rows:R};
}
// ---------- the stress test: eight things that go wrong, alone and together
const STEPS=[.005,.01,.03,.1],cls=r=>{const x=1-r.low;let i=0;while(i<4&&x>=STEPS[i])i++;return i},NAMES=["كل حاجة مغطاة","ينقص حتى 1%","1 إلى 3%","3 إلى 10%","أكثر من 10%"];
const gray=i=>i^i>>1,mask=(row,col)=>gray(row)|gray(col)<<4,many=n=>`${$D(n.toLocaleString("en-US"))} من ${$D(YEARS)}`;
const missing=r=>r.miss>5e-5?`${$P(sig(r.miss*365,2),"كهرباء يوم واحد ناقصة|كهرباء يومين ناقصة|كهرباء # أيام ناقصة|كهرباء # يومًا ناقصة")}`:r.low<.995?`${$D(W.NEED[r.what])}: ينقص ${$D(pct(1-r.low,1))}`:"";
const money=(r,z)=>{const d=r.cost-z.cost;return Math.abs(d)<.5?"":`${d>0?"+":"−"}${sig(Math.abs(d),2)} €`};
const names=m=>m?listing(EVENTS.filter((_,i)=>m>>i&1).map(e=>e.name.toLowerCase().replace(/^(co)/,"CO"))):"سنة عادية";
// Every year is computed away from the page. f(m,result) hears each one, end() the last; the answer stops it.
function compute(text,f,end){
  let on=true;const stop=()=>{on=false;w&&w.terminate()};let w=null;
  const here=async()=>{const{years}=await import("./trials.js");const L=years(text);let t=performance.now();for(const[m,r]of L){if(!on)return;f(m,r);if(performance.now()-t>12){await new Promise(r=>setTimeout(r,4));t=performance.now()}}on&&end()};
  try{w=new Worker(new URL("./trial-worker.js",import.meta.url),{type:"module"});w.onmessage=e=>{if(!on)return;for(const[m,r]of e.data.list)f(m,r);if(e.data.end){end();w.terminate()}};w.onerror=()=>{if(on){w.terminate();w=null;here()}};w.postMessage(text)}catch(e){here()}
  return stop;
}
export const promise=el=>{el.innerHTML="<h3>اختبار الإجهاد</h3><p class=\"g-hint\">العقد الأخير يُلعب من جديد في 256 سنة حالما تأتي إلى هنا.</p>"};
const KEPT=new Map();        // finished tests of this visit
export function stress(el,text,o={}){
  const Y=[],S=22,L=4*13+2,T=4*13+2,side=16*S,wide=L+side+16,high=T+side+18,cells=[];
  const mark=(a,b,k,up)=>up?`<path d="M${L+a*S+3},${7+k*13}H${L+b*S-3}"/>`:`<path d="M${7+k*13},${T+a*S+3}V${T+b*S-3}"/>`;
  let br="";for(const up of[0,1])for(let k=0;k<4;k++){const bit=3-k;let a=-1;for(let i=0;i<=16;i++){const on=i<16&&gray(i)>>bit&1;if(on&&a<0)a=i;if(!on&&a>=0){br+=mark(a,i,k,up);a=-1}}br+=up?`<text x="${L+side+6}" y="${11+k*13}">${$D(bit+5)}</text>`:`<text x="${7+k*13}" y="${T+side+14}" text-anchor="middle">${$D(bit+1)}</text>`}
  let sq="";for(let r=0;r<16;r++)for(let c=0;c<16;c++){const m=mask(r,c);cells[m]=[r,c];sq+=`<rect data-m="${m}" x="${L+c*S+1}" y="${T+r*S+1}" width="${S-2}" height="${S-2}" rx="3"/>`}
  el.innerHTML=`<h3>اختبار الإجهاد</h3>
<p>${o.mine===false?"الخطة":"خطتك"} لعقد 2040 تُلعب ${$D(YEARS)} مرة: مرة في سنة عادية، ثم في كل تركيبة من ثمانية أشياء حدثت حقًّا. المحطات والمنازل والقطارات تبقى كما هي.</p>
<p class="g-score g-sts"><b>…</b><span aria-live="polite">يجري حساب السنوات.</span></p>
<div class="g-pair"><table class="g-evs"><caption class="vh">الأحداث الثمانية، منفردة وفي كل تركيباتها</caption><thead><tr><th scope="col">ما يسوء</th><th scope="col">وحده<small>التكلفة لكل شخص</small></th><th scope="col">السنوات التي تصمد معه</th></tr></thead><tbody>${EVENTS.map((e,i)=>`<tr><th scope="row"><i>${$D(i+1)}</i>${$D(e.name)}<small>${$D(e.was)}</small></th><td data-l="وحده"></td><td data-l="السنوات التي تصمد معه"></td></tr>`).join("")}</tbody></table>
<figure class="g-fld"><figcaption>كل السنوات الـ ${$D(YEARS)}</figcaption><div class="g-cv"><svg viewBox="0 0 ${wide} ${high}" role="img" tabindex="0" aria-label="كل مربع سنة واحدة. الأشرطة ذات الأرقام تُظهر أيّ الأحداث الثمانية يقع في صفه وعموده. والجدول في الأسفل يحوي القيم."><g class="br">${$D(br)}</g><g class="sq">${$D(sq)}</g><rect class="cur" x="0" y="0" width="${S}" height="${S}" rx="4" visibility="hidden"/></svg><div class="g-tt" hidden></div></div>
<ul class="g-key">${NAMES.map((n,i)=>`<li><i class="t${i}"></i>${$D(n)}</li>`).join("")}</ul></figure></div>
<details class="g-tab"><summary>جدول كل السنوات</summary><div></div></details>`;
  const svg=el.querySelector("svg"),tt=el.querySelector(".g-tt"),cur=el.querySelector(".cur"),rect=[];for(const x of svg.querySelectorAll("rect[data-m]"))rect[+x.dataset.m]=x;
  const rows=[...el.querySelectorAll(".g-evs tbody tr")];let at=-1;
  function tip(m){
    at=m;if(m<0||!Y[m]){tt.hidden=true;cur.setAttribute("visibility","hidden");return}
    const r=Y[m],[a,b]=cells[m];cur.setAttribute("x",L+b*S);cur.setAttribute("y",T+a*S);cur.setAttribute("visibility","visible");
    tt.innerHTML=`<b>${m?$D(listing(EVENTS.filter((_,i)=>m>>i&1).map(e=>e.name))):"سنة عادية"}</b><span><i class="t${cls(r)}"></i>${r.holds?"كل حاجة مغطاة":$D(missing(r))}</span>${m?`<small>${$D(money(r,Y[0]))||"0 €"} في السنة لكل شخص</small>`:""}`;tt.hidden=false;
    const box=svg.getBoundingClientRect(),k=box.width/wide,x=(L+b*S+S/2)*k,y=(T+a*S)*k;tt.style.left=Math.max(0,Math.min(box.width-tt.offsetWidth,x-tt.offsetWidth/2))+"px";tt.style.top=(y-tt.offsetHeight-8<0?y+S*k+8:y-tt.offsetHeight-8)+"px";
  }
  const over=e=>{const x=e.target.closest("rect[data-m]");tip(x?+x.dataset.m:-1)};svg.addEventListener("pointermove",over);svg.addEventListener("pointerdown",over);svg.addEventListener("pointerleave",()=>tip(-1));svg.addEventListener("blur",()=>tip(-1));
  svg.addEventListener("keydown",e=>{const d={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key];if(!d)return;e.preventDefault();const[a,b]=at<0?[0,0]:cells[at].map((v,i)=>(v+d[i]+16)%16);tip(mask(a,b))});
  el.querySelector("details").addEventListener("toggle",e=>{const box=e.target.querySelector("div");if(e.target.open&&!box.childElementCount&&Y.filter(Boolean).length===YEARS)box.innerHTML=`<table><thead><tr><th scope="col">السنة</th><th scope="col">الحاجة الأسوأ تغطية</th><th scope="col">الكهرباء الناقصة</th><th scope="col">التكلفة لكل شخص</th></tr></thead><tbody>${Y.map((r,m)=>`<tr><th scope="row">${$D(names(m))}</th><td>${$D(pct(r.low,1))}</td><td>${$D(pct(r.miss,1))}</td><td>${m?($D(money(r,Y[0]))||"0 €"):""}</td></tr>`).join("")}</tbody></table>`});
  const got=(m,r)=>{Y[m]=r;rect[m].setAttribute("class","t"+cls(r));const i=Math.log2(m);if(Number.isInteger(i)){const td=rows[i].children[1];td.innerHTML=`${r.holds?`<b class="up">تصمد</b>`:`<b class="dn">تفشل</b>`} <span>${$D(money(r,Y[0]))}</span>${r.holds?"":`<small>${$D(missing(r))}</small>`}`}};
  const end=()=>{
    const ok=Y.filter(r=>r.holds).length;EVENTS.forEach((e,i)=>{const c=Y.filter((r,m)=>m>>i&1&&r.holds).length;rows[i].children[2].textContent=`${$D(c)} من ${$D(YEARS/2)}`});
    const hurts=EVENTS.map((e,i)=>[e,Y.filter((r,m)=>m>>i&1&&!r.holds).length-Y.filter((r,m)=>!(m>>i&1)&&!r.holds).length]).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>0).slice(0,2).map(x=>x[0].name.toLowerCase());
    const p=el.querySelector(".g-sts");p.innerHTML=`<b>${$D(many(ok))}</b><span>سنة تصمد: لكل بلدة ما تحتاجه من حرارة وضوء وعمل وتنقّل. ⁨${ok===YEARS?"لا شيء يكسر هذه الخطة.":(Y[0].holds?`أكثر ما يضرّها: ${$D(listing(hurts,"and"))}.`:"حتى في سنة عادية ينقص شيء.")}${o.beside?` ${$D(o.beside)}`:""}⁩</span>`;el.dataset.done=ok;if(o.end)o.end(ok);
  };
  const old=KEPT.get(text);if(old){old.forEach((r,m)=>got(m,r));end();return()=>{}}
  return compute(text,got,()=>{KEPT.set(text,Y.slice());end()});
}
/* made by a program from /assets/js/game/after.js, sha256 237c8f627395cc28 */
