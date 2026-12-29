import{$D,$P}from"../i18n.js";// What one sees of the missions: the list of the three with plasma, of the twelve through two centuries and of the five questions of science, the words of the one who asks, the strip that shows how far one is, and the end with its stars. The rules and the texts stand in missions.js,
// the game that runs behind in play.js. What the browser remembers: the stars of each mission.
import * as F from "./cast.js";
import * as D from "./hud.js";
import * as Q from "./missions.js";
import {NEWS} from "./news.js";
import {ic} from "./icons.js";
import {star} from "./faces.js";
import {esc,mt,sig} from "./fmt.js";
import {listing} from "./join.js";
import {AREA} from "./state.js";
import {held} from "./storms.js";
import {WORLDS} from "./worlds.js";
const KEY="game1-missions",PATH="../assets/img/game/moments/",{MISSIONS,QUESTIONS,PLASMAS,BY}=Q,ALL=[...PLASMAS,...MISSIONS,...QUESTIONS],MOST=3*ALL.length;
export const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"{}");return Object.fromEntries(ALL.filter(m=>[1,2,3].includes(x[m.id])).map(m=>[m.id,x[m.id]]))}catch(e){return{}}};
export const tally=()=>Object.values(read()).reduce((a,b)=>a+b,0);
// the best result of a mission stays. Gives what the player is called before and after it
export function keep(id,n){const x=read(),was=tally();if(n>(x[id]||0)){x[id]=n;try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}}return{was:Q.rank(was),now:Q.rank(tally()),stars:tally()}}
export const NOW=x=>x.who==="mayor"?[x.home,x.from]:x.who,GIVER={treasurer:"أمينة الخزانة",engineer:"المهندس",forester:"الحراجي"},giver=x=>x.who==="mayor"?`عمدة ${$D(AREA[x.home])}`:GIVER[x.who];
const photo=(id,lazy)=>`<picture><source type="image/avif" srcset="${PATH}${id}.avif"><img src="${PATH}${id}.webp" width="960" height="480" alt="" decoding="async"${lazy?' loading="lazy"':""}></picture>`;
const but=(d,v,t,cls="g-b")=>`<button type="button" class="${cls}" data-do="${d}" data-v="${v}" data-f="${d}${v}">${$D(t)}</button>`,links=s=>listing(s.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${$D(esc(n))}</a>`));
const row=(n,cls="",of=3)=>`<span class="g-3s ${cls}" role="img" aria-label="${$D(n)} من ${$D(of)} نجمة">${[0,1,2].map(i=>star(i<n)).join("")}</span>`;
export const span=x=>`${$D(Q.start(x))} إلى ${$D(Q.ends(x))}`;
// two storm floods that really happened: the player defends the coast (flood.js)
const COAST=[["1872","flood","13 نوفمبر 1872",10,2,"سبعة أماكن، وثلاث فِرق. بحر البلطيق يرتفع حتى 3.8 أمتار."],["2023","surge","20 أكتوبر 2023",7,17,"أربعة أماكن، وفريقان. أعلى ماء في أوبنرو: 2.16 متر."]];
const coasts=()=>{const got=held();return`<h3 class="g-msh">دافع عن الساحل</h3><p>فيضانا عاصفة حدثا فعلًا. فِرقك ترفع السدود بينما يصعد الماء إلى الارتفاعات التي قيست.</p><ol class="g-mis">${COAST.map(([id,pic,day,a,t,x])=>`<li><button type="button" class="${got[id]?"got":""}" data-do="flood" data-v="${id}" data-f="fl${id}"><i class="ph">${$D(photo(pic,true))}${$D(F.face([a,t],"sad"))}</i><span class="yr">${$D(day)}</span><b>${id==="1872"?"بحر البلطيق يعود":"ليلة الأنبوب الطويل"}</b><span class="am">${$D(x)}</span>${$D(row(got[id]||0))}</button></li>`).join("")}</ol>`};
// ---------- the list: a card for each, and what the player is called by now
export function list(now=""){
  const got=read(),n=tally(),next=Q.RANKS.find(r=>r[0]>n),first=MISSIONS.find(x=>!got[x.id]),one=[...MISSIONS,...ALL].find(x=>!got[x.id]),card=x=>`<li><button type="button" class="${got[x.id]?"got":x===(first||one)?"nx":""}${x.id===now?" on":""}" data-do="mission" data-v="${x.id}" data-f="ms${x.id}"><i class="ph">${$D(photo(Q.pic(x),true))}${$D(F.face(NOW(x),"calm"))}</i><span class="yr">${$D(span(x))}${x.hard?"<em>صعبة</em>":""}</span><b>${$D(x.t)}</b><span class="am">${$D(x.aim)}</span>${$D(row(got[x.id]||0))}</button></li>`;
  return`<h2 tabindex="-1" data-f="head">المهمات</h2><p>أحدٌ ما يطلب مساعدتك. هدف واحد، وبضع سنوات، وبضع دقائق. كلما أُنجز أبكر، زادت النجوم.</p>
<div class="g-mrk">${$D(F.whole("",n?"glad":"calm"))}<div><b>${n?$D(Q.rank(n)):"مهمتك الأولى تنتظر"}</b><span>${$D(n)} من ${$P(MOST,"نجمة واحدة|نجمتين|# نجوم|# نجمة")}${next&&n?`،‏ ${$D(next[0]-n)} أخرى حتى ${$D(next[1])}`:""}</span><i class="g-mbr" style="--p:${(n/MOST).toFixed(3)}"></i></div></div>
<h3 class="g-msh">ثلاث مهام بالبلازما</h3><p>واحدة لكل غاز: الهواء في 1910، والميثان في 2020، وCO₂ في 2030. أرقام المحطات تأتي من أوراق علمية.</p><ol class="g-mis">${PLASMAS.map(card).join("")}</ol>
<h3 class="g-msh">خمسة أسئلة من العلم</h3><p>أربع تُلعب في عالم يأتي من ورقة بحثية، وواحدة مع قانون المناخ. الأدوات ترافقك وأنت تبني.</p><ol class="g-mis">${QUESTIONS.map(card).join("")}</ol>
<h3 class="g-msh">اثنتا عشرة مهمة عبر قرنين</h3><ol class="g-mis">${MISSIONS.map(card).join("")}</ol>${$D(coasts())}
<p class="g-hint">الصور رسوم توضيحية. المهام ومَن يطلبها والنجوم قواعد من هذه اللعبة. بجانب كل واحدة شيء حدث فعلًا، أو ما وجدته ورقة علمية، مع مصدره: تقرؤه في النهاية. النجوم تبقى في هذا المتصفح.</p>`;
}
// ---------- one mission while it runs. v: {x, m: how far it is, a: how far it will be with all that is ordered, years: that have passed, end: "" while it runs, "won" or "lost", stars}
const big=x=>x>=100?Math.round(x).toLocaleString("en-US"):sig(x,x<10?2:3),amount=(x,v)=>x.u==="towns"||x.u==="prices"?String(v):x.u==="Mt"?mt(v):x.u.startsWith("%")?String(Math.floor(v+1e-6)):x.u==="km²"?String(Math.round(v)):big(v);
// "3 of 5 towns", or for a number that must go down "124 TWh, aim 90"
// The units "%power", "%fuel" and "joined" of missions.js are names for the program: their words stand here, each in a whole text
const also=(u,v,g)=>u==="%power"?`${$D(v)}% من الكهرباء، الهدف ${$D(g)}%`:u==="%fuel"?`${$D(v)}% من الوقود، الهدف ${$D(g)}%`:`${$D(v)} من ${$P(g,"بلدة واحدة|بلدتين|# بلدات|# بلدة")} موصولة`;
export const far=(x,m)=>x.less?`⁨${$D(amount(x,m.have))} ${$D(x.u)}⁩، الهدف ${$D(amount(x,m.need))}`:x.also&&m.have>=m.need-1e-9?also(x.also.u,x.also.u.startsWith("%")?(Math.floor(10*m.and)/10).toFixed(1):m.and,x.also.goal):x.u.startsWith("%")?`${$D(amount(x,m.have))}% من ${$D(Math.ceil(m.need))}%`:x.u==="towns"?`${$D(amount(x,m.have))} من ${$P(amount(x,m.need),"بلدة واحدة|بلدتين|# بلدات|# بلدة")}`:x.u==="prices"?`${$D(amount(x,m.have))} من ${$P(amount(x,m.need),"سعر واحد|سعرين|# أسعار|# سعرًا")}`:`${$D(amount(x,m.have))} من ⁨${$D(amount(x,m.need))} ${$D(x.u)}⁩`;
const pc=f=>(100*Math.max(0,Math.min(1,f))).toFixed(0)+"%";
// the strip: it is drawn once, then only its words and widths change (tell)
export const strip=x=>D.act("brief",`${$D(F.face(NOW(x),"calm"))}<span class="tx"><b>${$D(x.s)}</b><i class="lv-qb"><i class="ah"></i><i class="on"></i></i><small><span data-q="far"></span><u data-q="ah"></u></small></span><span class="st">${[0,1,2].map(()=>star(true)).join("")}<small data-q="till"></small></span>`,"lv-qs",`المهمة: ${$D(x.aim)}. انقر لتقرأها من جديد`);
export function tell(box,v){
  const e=box.querySelector(".lv-qs");if(!e)return;const put=(n,t)=>{const y=e.querySelector(`[data-q="${n}"]`);if(y.textContent!==t)y.textContent=$D(t)},{x,m,a}=v,n=v.end?v.stars:x.steps?v.step:Q.stars(x,v.years);
  put("far",far(x,m));put("ah",!m.done&&a.f>m.f+.005?a.done?"كل ذلك طُلب":`${x.less?$D(amount(x,a.have)):(x.also&&a.have>=a.need-1e-9?(x.also.u.startsWith("%")?`${$D((Math.floor(10*a.and)/10).toFixed(1))}%`:$D(a.and)):($D(amount(x,a.have)+(x.u.startsWith("%")?"%":""))))} مع أوامرك`:"");put("till",v.end==="won"?"done":`حتى ${$D(Q.until(x,v.years,v.step))}`);
  e.querySelector(".on").style.width=pc(m.f);e.querySelector(".ah").style.width=pc(Math.max(a.f,m.f));e.classList.toggle("hurry",!v.end&&Q.until(x,v.years,v.step)-Q.start(x)-v.years<1);[...e.querySelectorAll(".st .g-star")].forEach((s,i)=>s.classList.toggle("on",i<n));
}
const head=(x,mood,when,stars="")=>`<div class="ph">${$D(photo(Q.pic(x)))}<i class="il">رسم توضيحي</i><div class="fs">${x.who==="mayor"?$D(F.face(NOW(x),mood,"","fg-big")):$D(F.whole(x.who,mood))}</div></div>${$D(stars)}<p class="wh">${$D(when)}</p>`;
const said=(x,t)=>`<p class="lv-qt">“${$D(t)}” <small>${$D(giver(x))}</small></p>`;
// what is asked for: before it begins, and when one taps the strip
export function brief(v){
  const{x,m}=v,[p,q]=x.y,s=Q.start(x),i=v.years>0||v.begun;
  return`<div class="lv-mo lv-qw">${$D(head(x,"calm",`<b>${$D(span(x))}</b> ${x.few?`${$D(esc(AREA[x.home]))} وجارتان`:(x.world?`العالم “${$D(WORLDS[x.world].name)}”`:"الدنمارك كلها")}`))}<h2 tabindex="-1" data-f="head">${$D(x.t)}</h2>${$D(said(x,x.says))}
<div class="lv-qa"><p><span>هدفك</span><b>${$D(x.aim)}</b></p><ol>${x.steps?x.steps.map(([y,k],j)=>`<li>${$D(row(j+1))}<span>⁨−${$D(Math.round(100-100*k))}%⁩ في ${$D(s+y)}</span></li>`).join(""):[[3,s+p],[2,s+q],[1,s+x.years]].map(([n,y])=>`<li${i&&v.years>y-s?' class="no"':""}>${$D(row(n))}<span>قبل ${$D(y)}</span></li>`).join("")}</ol></div>${x.world!==undefined&&v.row?`<div class="lv-qg in">${$D(v.row)}</div>`:""}
${i?`<p class="lv-qh">حتى الآن: <b>${$D(far(x,m))}</b>.</p>`:""}
<div class="lv-qr">${i?$D(D.act("shut1",`${$D(ic("play",18))}تابِع`,"g-b lv-b1")):$D(D.act("start1",`${$D(ic("play",18))}ابدأ`,"g-b lv-b1"))}${i?$D(but("mission",x.id,"من البداية")):""}${$D(but("missions","","كل المهام","g-lnk"))}</div>${i?`<h3 class="lv-qi">ما الذي يساعد</h3><ul class="lv-ql">${x.help.map(h=>`<li>${$D(h[0])}</li>`).join("")}</ul>`:""}</div>`;
}
const LOST=f=>f>=.75?"قريب جدًّا! مرة أخرى، وننالها.":f>=.35?"نحن في الطريق، لكن السنوات مضت أسرع من اللازم. لنحاول مرة أخرى.":"يا للأسف، انتهت السنوات. ما زلت أؤمن بك. هل نبدأ من جديد؟";
// the end. more: {was, now: what the player is called, stars: all together, saved: another game waits}
export function finish(v,more){
  const{x,m,stars:n}=v,e=Q.event(x),own=[PLASMAS,QUESTIONS,MISSIONS].find(l=>l.includes(x)),rest=own===MISSIONS?[...PLASMAS,...QUESTIONS]:own===PLASMAS?[...MISSIONS,...QUESTIONS]:[...MISSIONS,...PLASMAS],next=[...own.slice(x.i+1),...own.slice(0,x.i),...rest].find(y=>y!==x&&!read()[y.id]),k=x.n&&NEWS[x.n[0]][x.n[1]],won=v.end==="won",up=won&&more.was!==more.now;
  return`<div class="lv-mo lv-qw end">${$D(head(x,won?"glad":"calm",`<b>${$D(x.t)}</b> <span>${x.steps?(won?(n===1?"خطوة واحدة في وقتها":`${$P(n,"خطوة واحدة في وقتها|خطوتان في وقتهما|# خطوات في وقتها|# خطوة في وقتها")}`):"الخطوة الأولى جاءت متأخرة"):(won?$D((k=>k===1?`أُنجزت في ${$D(Math.floor(Q.start(x)+v.years+1e-6))}، بعد سنة واحدة`:`أُنجزت في ${$D(Math.floor(Q.start(x)+v.years+1e-6))}، بعد ${$P(k,"سنة واحدة|سنتين|# سنوات|# سنة")}`)(Math.max(1,Math.ceil(v.years-1e-6)))):`${$P(x.years,"سنة واحدة انتهت|سنتان انتهتا|# سنوات انتهت|# سنة انتهت")}`)}</span>`,row(n,"big")))}<h2 tabindex="-1" data-f="head">${won?$D(["نجمة واحدة","نجمتان","ثلاث نجوم"][n-1]):"ليس هذه المرة"}</h2>${$D(said(x,won?x.steps&&n<x.steps.length?x.some:x.glad:LOST(m.f)))}
${won?"":`<p class="lv-qh">بلغتَ ${$D(far(x,m))}.${n?"":` نصيحة: ${$D(x.help[0][0])}`}</p>`}${up?`<p class="lv-qu">${$D(D.tok("laurel"))}<span>لقبك الجديد: <b>${$D(more.now)}</b>. لديك ${$D(more.stars)} من ${$P(MOST,"نجمة واحدة|نجمتين|# نجوم|# نجمة")}.</span></p>`:""}
<div class="lv-qf"><h3>${x.world!==undefined?"ما يقوله البحث":"ما حدث فعلًا"}</h3><p><b>${$D(e.y)}. ${$D(e.t)}.</b> ${$D(e.x)} <span class="sr">المصدر: ${$D(links(e.s))}</span></p>${x.world!==undefined?`<p>${$D(D.act("paper",`${$D(ic("grow",18))}المخطط والقانون الذي خلفه`,"g-b lv-qp"))}</p>`:""}${x.why?`<p><b>ما تُظهره هذه المهمة.</b> ${$D(x.why[0])} <span class="sr">المصدر: ${$D(links(x.why[1]))}</span></p>`:""}${k?`<p>${$D(esc(k[0]))} <span class="sr"><a href="${k[1]}" target="_blank" rel="noopener">المصدر</a></span></p>`:""}</div>
<div class="lv-qr">${won&&next?$D(but("mission",next.id,`${$D(ic("play",18))}التالية: ${$D(next.t)}`,"g-b lv-b1")):""}${$D(but("mission",x.id,won?n<3?"مرة أخرى، لثلاث نجوم":"مرة أخرى":`${$D(ic("play",18))}حاول من جديد`,won&&next?"g-b":"g-b lv-b1"))}${$D(D.act("free","واصل اللعب من هنا","g-b"))}${$D(but("missions","","كل المهام","g-lnk"))}</div>${more.saved?"<p class=\"g-hint\">إذا واصلت اللعب من هنا، أخذت هذه اللعبة مكان التي تركتها.</p>":""}</div>`;
}
export{BY};
/* made by a program from /assets/js/game/quest.js, sha256 600868a9290a1a66 */
