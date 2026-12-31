import{$D,$P}from"../../i18n.js";// The main game: the hardest week on the page. First a window: what comes, what may happen, and a reserve. Then the week itself above the living map: 56 steps of three hours with the real light, wind and use of power of that week, four lamps, one line that
// says what happens and why, and two orders for the player. Then a window: who sat in the dark, what it cost, and what would have helped. All numbers come from week.js; every "what if" is that week, reckoned once more with one thing changed.
import {RULE,WHO} from "../../../../../assets/js/game/four/rules.js";
import * as WK from "./week.js";
import * as E from "../engine.js";
import * as W from "../names.js";
import {ic} from "../icons.js";
import {face} from "../cast.js";
import {esc,pct,plus,sig} from "../fmt.js";
import {listing} from "../join.js";
import {light} from "../week.js";
import {dates,weekday} from "../../../../../assets/js/game/one/days.js";
import * as Y from "./say.js";
import {sum} from "./market.js";
import {token,pic,eur,sized} from "./hud.js";
const CO=[0,1,2,3],R=RULE.week,{STEPS,DAY,HOURS}=WK,f1=v=>Math.round(v*10)/10;
// homes that sit in the dark for less than this part of the week (five minutes) count as lit, in the rules and here
const lit=d=>d<R.lit,name=h=>esc(W.PLANT[E.KINDS[h.k]][1]);
// ---------- the week as a drawing: the need of the player's homes (white line), what the own stations give (orange), what is missing (hatched). One axis; the words stand in the key above it and in the sentences below it
export function graph({w,h,q,need,have,more=null,low=null,run=false}){
  const B=17,H=h-B,most=Math.max(...need),top=Math.min(1.9*most,Math.max(1.12*most,1.04*Math.max(...have),1.04*Math.max(...(more||[0])))),X=i=>f1(i/(STEPS-1)*w),V=v=>f1(H-Math.min(v,top)/top*(H-3)),line=a=>a.map((v,i)=>`${i?"L":"M"}${X(i)} ${V(v)}`).join(""),area=(a,b)=>a.length?`${(line(a))+([...b.keys()].reverse().map(i=>`L${X(i)} ${V(b[i])}`).join(""))}Z`:"",zero=a=>a.map(()=>0),step=w/(STEPS-1);
  let nights="",days="";for(let i=0,a=-1;i<=STEPS;i++){const n=i<STEPS&&light(q.w*3+i*3+1.5)<.5;if(n&&a<0)a=i;else if(!n&&a>=0){const l=Math.max(0,X(a)-step/2),r=Math.min(w,X(i-1)+step/2);nights+=`<rect x="${f1(l)}" y="0" width="${f1(r-l)}" height="${H}"/>`;a=-1}}for(let d=0;d<7;d++)days+=`<text x="${f1((d+.5)*w/7)}" y="${h-3}" text-anchor="middle">${$D(weekday(q.w,d*8+4))}</text>`;
  const missing=(a,n)=>area(n,a.map((v,i)=>Math.min(v,n[i]))),full=more||have;
  return{svg:`<svg class="wk-g" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><defs><pattern id="wk-hx" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" class="h1"/><rect width="2" height="6" class="h2"/></pattern></defs><g class="nt">${$D(nights)}</g>${run?`<path class="pl gh" d="${line(have)}"/><path class="nl gh" d="${line(need)}"/><g class="lv"></g>`:`<path class="pw" d="${area(have,zero(have))}"/>${more?`<path class="ex" d="${area(more,have)}"/>`:""}<path class="ms" d="${missing(full,need)}"/>${low?`<path class="lo" d="${line(low)}"/>`:""}<path class="pl" d="${line(full)}"/><path class="nl" d="${line(need)}"/>`}<line x1="0" x2="${w}" y1="${H}" y2="${H}" class="ax"/><g class="tx">${$D(days)}</g></svg>`,
    // the part of the week that is over. s: the steps of week.js; hits: the player's own stations that failed; orders: the orders of the player
    live(s,hits,orders){const n=s.map(x=>x.need[0]),a=s.map(x=>WK.gives(x,0)),i=s.length;return`${hits.filter(h=>h.from<i).map(h=>`<rect class="hb" x="${X(h.from)}" y="0" width="${f1(X(Math.min(i-1,h.from+DAY))-X(h.from))}" height="${H}"/>`).join("")}<path class="pw" d="${area(a,zero(a))}"/><path class="ms" d="${missing(a,n)}"/><path class="pl" d="${line(a)}"/><path class="nl" d="${line(n)}"/>${s.map((x,j)=>x.lost[0]>R.lit*x.need[0]?`<rect class="dk" x="${f1(X(j)-step/2)}" y="${H-5}" width="${f1(step+.4)}" height="5"/>`:"").join("")}${orders.map(([k,o])=>`<rect class="od" x="${X(o)}" y="${k==="hot"?4:0}" width="${f1(Math.max(0,X(Math.min(i-1,o+DAY))-X(o)))}" height="3" rx="1.5"/>`).join("")}<line class="cu" x1="${X(i-1)}" x2="${X(i-1)}" y1="0" y2="${H}"/>`}};
}
export function createRoom(X){
  let D=null,of=null,x=0,seen={},S=null,T=null,el=null,G=null,at=0,part=0,last=0,mapAt=0,raf=0,speed=1,hold=false,queue=[],said=0,flags={},signs="",old=null;
  // the week that is open now. Its books are counted once: nothing in the country moves while the clock stands still
  const ready=()=>{const o=X.L.Z.week.open;if(!o)return null;if(!D||of!==X.L||D.y!==o.y){D=WK.prepare(X.L,o.y);of=X.L;x=0;seen={}}return D};
  // what a reserve costs, and whether the bank still lends that much
  const cost=v=>WK.reserveCost(D,0,v),can=v=>!v||X.L.co[0].money-cost(v)>=-X.L.credit(0);
  // the worst that may come, in one sentence; rounded up, so that the week is not worse than it says
  const worst=o=>{
    const town=o.a>=0?esc(Y.AREA[o.a]):"",m=Math.ceil(o.dark*12.5)*5,h=sig(Math.ceil(o.dark*2.08)/2,3);
    if(o.dark>=.08)return`<div class="wk-s bad">${$D(ic("power",20))}${m<60?(o.alone?`<p>قد يبقى كل منزل من منازلك في الظلام مدة تصل إلى <b>${$P(m,"دقيقة واحدة|دقيقتين|# دقائق|# دقيقة")}</b>، وخاصة في ${$D(town)}، حيث لا يمر أي خط.</p>`:`<p>قد يبقى كل منزل من منازلك في الظلام مدة تصل إلى <b>${$P(m,"دقيقة واحدة|دقيقتين|# دقائق|# دقيقة")}</b>، وخاصة في ${$D(town)}.</p>`):(o.alone?`<p>قد يبقى كل منزل من منازلك في الظلام مدة تصل إلى <b>${$D(h)} ساعة</b>، وخاصة في ${$D(town)}، حيث لا يمر أي خط.</p>`:`<p>قد يبقى كل منزل من منازلك في الظلام مدة تصل إلى <b>${$D(h)} ساعة</b>، وخاصة في ${$D(town)}.</p>`)}</div>`;
    return o.short>.002?`<div class="wk-s warn">${$D(ic("power",20))}<p>أضواؤك لا تنطفئ، لكنك تقترض <b>${$D(pct(o.short,o.short<.0995?1:0))}</b> من كهربائك في أسوأ الساعات.</p></div>`:`<div class="wk-s good">${$D(ic("check",20))}<p>أضواؤك لا تنطفئ، مهما تعطّل.</p></div>`;
  };
  const width=()=>Math.min(innerWidth,560)-34;
  // ---------- the window before the week
  const place=h=>listing([name(h),esc(Y.AREA[h.a]),sized(h.k,h.gw)]);
  function before(){
    const q=ready();if(!q)return"";const own=q.hits.filter(h=>h.c===0),F=WK.forecast(q,0),o=seen[x]??=WK.outlook(q,0,x,true,1),g=graph({w:width(),h:innerHeight<600?92:116,q,need:F.need,have:F.have,more:x?WK.forecast(q,0,x).have:null,low:F.low});
    return`<div class="bd"><p class="ld">قبل أن يجتمع المجلس يمرّ أسبوع حقيقي على كل المحطات: الرياح والشمس واستهلاك الكهرباء في ${$D(dates(q.w))}.</p>
      <ul class="wk-k"><li><i class="n"></i>حاجتك</li><li><i class="p"></i>كهرباؤك</li><li><i class="m"></i>النقص</li>${F.low?"<li><i class=\"l\"></i>إن تعطلت</li>":""}</ul>${$D(g.svg)}
      <p class="wk-f">${own.length>1?`ستتعطل أكبر محطتين لديك ليوم واحد، ولا أحد يعرف متى: <b>${$D(place(own[0]))}</b>، و<b>${$D(place(own[1]))}</b>.`:(own.length?`ستتعطل أكبر محطة لديك ليوم واحد، ولا أحد يعرف متى: <b>${$D(place(own[0]))}</b>.`:"ليس لديك محطة يمكن أن تتعطل. تعيش على الرياح والشمس وما يقرضك إياه الآخرون.")}</p>${$D(worst(o))}
      <h3 class="wk-q${x?" on":""}">هل تستأجر احتياطيًّا لهذا الأسبوع؟</h3><div class="wk-r" role="group" aria-label="الاحتياطي">${R.ways.map((v,i)=>`<button type="button" data-do="wkres" data-v="${v}" data-f="rv${i}" aria-pressed="${v===x}" ${can(v)?"":"disabled"}><b>${v?$D(plus(v,y=>pct(y))):"لا شيء"}</b><small>${v?$D(eur(cost(v))):"0 €"}</small></button>`).join("")}</div>${o.dark>=.08?"<p class=\"nt\">لا يبلغ الأمر هذا السوء إلا إذا تعطلت المحطات الكبيرة لكل الشركات في الساعات نفسها ولم يستأجر أحد غيرك احتياطيًّا.</p>":""}
      <p class="nt">إذا نقصتك الكهرباء، فإنك تقترضها من الآخرين في شبكتك وتدفع ثمنها. وإذا لم يكن لدى أحد فائض، بقيت منازل في الظلام وغادرك بعضها. والمنازل المظلمة تُحسب عليك أيضًا حين يمنح المجلس تاج الكهرباء الأكثر أمانًا.</p>
      ${q.hits.some(h=>h.c)?`<h3>ما سيتعطل لدى الآخرين</h3><ul class="st wk-x">${q.hits.filter(h=>h.c).map(h=>`<li>${$D(pic({k:"n",v:h.k}))}<span><b>${$D(name(h))}</b>${$D(listing([esc(Y.SHORT[h.a]),sized(h.k,h.gw)]))}</span>${$D(token(h.c,14))}</li>`).join("")}</ul>`:""}</div>
      <footer><button type="button" class="m4-b" data-do="wkgo" data-f="go">ليبدأ الأسبوع</button><button type="button" class="m4-b alt" data-do="wkteam" data-f="team">دع فريقي يقوم بذلك</button></footer>`;
  }
  // what the account says years before: which week would come, and what would happen today
  function ahead(){
    const L=X.L,y=WK.YEARS.find(y=>y-.9>L.year);if(!y||L.Z.week.open)return"";const q=WK.prepare(L,y),own=q.hits.filter(h=>h.c===0),o=WK.outlook(q,0,0,true,1);
    return`<h3>أصعب أسبوع يأتي في ${$D(y-1)}</h3><p>${own.length>1?`ستتعطل أكبر محطتين لديك ليوم واحد: <b>${$D(place(own[0]))}</b>، و<b>${$D(place(own[1]))}</b>.`:(own.length?`ستتعطل أكبر محطة لديك ليوم واحد: <b>${$D(place(own[0]))}</b>.`:"ليس لديك محطة يمكن أن تتعطل.")} لو جاء الأسبوع اليوم:</p>${$D(worst(o))}<p class="nt">تفيد زيادة المحطات، ومحطة كبيرة ثانية، والكابلات إلى بلدات أخرى، والبطاريات.</p>`;
  }
  // ---------- the week itself
  // the other companies choose their reserve in the same moment
  const begin=(mine)=>{const L=X.L,q=ready();S=WK.start(q,CO.map(c=>c===0?mine:WK.reserveOf(L,q,c,L.skill()[c])));T=null;old=L.now().acc.map(a=>a.homes);return S};
  // the computer does it: a reserve as good as it can, unless the player has chosen one, and the orders as soon as they are needed
  function team(){const L=X.L,q=ready();if(!q)return null;begin(x||WK.reserveOf(L,q,0,L.skill()[0]));const k=L.skill();while(S.i<STEPS){for(const c of CO)WK.think(S,c,k[c]);WK.step(S)}return end()}
  function end(){
    const L=X.L,s=S;D=null;S=null;if(!s||of!==L||!L.Z.week.open)return null;const r=L.survive(s);if(!r)return null;T={...r,S:s,was:old,now:L.now().acc.map(a=>a.homes)};return T;
  }
  const TEXT={begin:"يبدأ الأسبوع.",ok:"كل الأضواء مضاءة.",borrow:"تقترض كهرباء من الآخرين.",back:"المحطة تعمل من جديد.",empty:"بطارياتك فارغة.",save:"توفّر منازلك عُشر كهربائها ليوم واحد.",hot:"تعمل محطاتك التي تحرق الوقود فوق قدرتها الاسمية ليوم واحد.",none:"لا فائض كهرباء لدى أحد في شبكتك."};
  const wind=(()=>{let a=null;return i=>{a||(a=[0,1].map(e=>E.shape("wind",e,3500)));const h=((i%2920)+2920)%2920;return(a[0][h]+a[1][h])/2}})();
  const tell=(t,first)=>{if(first)queue=[];if(queue.includes(t))return;queue.push(t);if(queue.length>3)queue.splice(0,queue.length-3)};
  function speak(now){if(!el||!queue.length||now-said<(queue.length>1?900:1500)/Math.min(2,speed))return;said=now;const p=el.querySelector(".wk-l"),t=queue.shift();if(p.dataset.t===t)return;p.dataset.t=t;p.innerHTML=`<span>${$D(t)}</span>`}
  // what the step that is over brought: the words, the sounds and the signs on the map
  function news(s){
    const q=S.D,i=s.i,mine=S.hits.filter(h=>h.c===0),stop=S.hits.filter(h=>h.from===i),run=S.hits.filter(h=>h.from+DAY===i),dark=c=>s.lost[c]>R.lit*s.need[c],own=dark(0);
    for(const h of stop){const at=listing([name(h),sized(h.k,h.gw)]),t=esc(Y.AREA[h.a]);if(h.c===0){tell(`محطتك في <b>${$D(t)}</b> تتوقف: ${$D(at)}.`,!flags.stop);flags.stop=true;X.stage.mark(h.a)}else if(q.P.some(g=>g.L.includes(h.a)&&g.part[0]>.002))tell(h.c===1?`يفقد المهندس محطة في <b>${$D(t)}</b>: ${$D(at)}.`:h.c===2?`تفقد أمينة الخزانة محطة في <b>${$D(t)}</b>: ${$D(at)}.`:`يفقد الحراجي محطة في <b>${$D(t)}</b>: ${$D(at)}.`);X.stage.pop(h.a,`${token(h.c,15)}${ic("power",18)}`,"m4-pop wk-off")}
    if(stop.length)X.sound.play(stop.some(h=>h.c===0)?"burst":"hit");
    if(run.some(h=>h.c===0)){tell(TEXT.back);X.sound.play("star");X.stage.mark(-1)}
    CO.forEach(c=>{if(dark(c)&&!flags["d"+c]){flags["d"+c]=true;if(c===0){tell("بعض منازلك في الظلام.",!stop.length);tell(TEXT.none)}else tell(c===1?"لدى المهندس منازل في الظلام.":c===2?"لدى أمينة الخزانة منازل في الظلام.":"لدى الحراجي منازل في الظلام.");X.sound.play("no")}});
    if(!own&&s.owe[0]>.02*s.need[0]&&(flags.b===undefined||i-flags.b>12)){flags.b=i;tell(TEXT.borrow)}
    const full=4*sum(q.P.map(g=>g.bat[0]));if(full>.01*q.peak[0]&&s.store<.03*full&&!flags.empty&&i>2){flags.empty=true;tell(TEXT.empty)}
    // at midnight: what the wind of the coming day gives, for a company that counts on it
    if(i%DAY===0&&q.air[1]>.15*q.peak[0]){const a=sum(Array.from(q.air[0].slice(i,i+DAY)))/DAY/q.air[1];if(a<.13)tell(`لا تكاد تهبّ رياح اليوم: توربيناتك تعطي ${$D(pct(a))} مما تستطيع.`);else if(a>.6)tell(`يوم عاصف بالرياح: توربيناتك تعطي ${$D(pct(a))} مما تستطيع.`)}
    else if(i%16===9&&CO.every(c=>!dark(c))&&s.owe[0]<.005*s.need[0]&&!mine.some(h=>i>=h.from&&i<h.from+DAY))tell(TEXT.ok);
  }
  const lamp=(s,c)=>{const g=s&&s.need[c]>0?s.owe[c]/s.need[c]:0,d=s&&s.lost[c]>R.lit*s.need[c],k=d?"dark":g>.005?"short":"ok";return[k,k==="dark"?/*t*/"مظلمة":k==="short"?`−${pct(Math.max(.01,g))}`:/*t*/"بخير"]};
  const left=o=>R.times-S.orders[0].filter(z=>z[0]===o).length;
  function orders(){
    const q=S.D,s=S.steps[S.steps.length-1],need=s?s.need[0]:q.peak[0],fire=sum(q.P.map(g=>g.fire[0])),L=[["save","دعوة إلى التوفير",plus(R.save,y=>pct(y)),`${"ثقة"} ${plus(-R.ask,sig)}`],...(fire>1e-6?[["hot","تحميل زائد للمحطات",plus(R.hot*fire/need,y=>pct(y)),eur(R.price*(X.L.co[0].size||0))]]:[])];
    return L.map(([o,n,g,p])=>{const on=WK.runs(S,0,o),z=S.orders[0].filter(z=>z[0]===o).pop();return`<button type="button" data-do="wkorder" data-v="${o}" data-f="wo${o}" aria-pressed="${on}" style="--p:${on?((S.i-z[1])/DAY).toFixed(2):0}" ${on||left(o)>0?"":"disabled"}><b>${$D(n)}</b><small><em>${$D(g)}</em> · ${$D(p)}</small><i aria-hidden="true">⁨${$D(left(o))}×⁩</i></button>`}).join("")}
  function draw(){
    if(!el)return;const s=S.steps[S.steps.length-1],i=Math.max(0,S.i-1),set=(k,h)=>{const e=el.querySelector(k);if(e.dataset.h!==h){e.dataset.h=h;const f=e.contains(document.activeElement)?document.activeElement.dataset.f:null;e.innerHTML=$D(h);if(f)e.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true})}};
    set(".wk-c",`<b>${$D(weekday(S.D.w,i,true))}</b><span>${$D(String((S.D.w+i)%8*3).padStart(2,"0"))}:00</span>`);set(".wk-p",CO.map(c=>{const[k,t]=lamp(s,c);return`<li class="${k} c${c}"><span class="vh">${$D(Y.BRIEF[WHO[c]])}</span>${$D(token(c,15))}<b>${$D(t)}</b></li>`}).join(""));
    set(".wk-o",orders());if(s)el.querySelector(".lv").innerHTML=$D(G.live(S.steps,S.hits.filter(h=>h.c===0),S.orders[0]));
    const d=s?s.lit.map(v=>v<.985?1:0).join(""):"";if(d!==signs){signs=d;X.stage.below([...d].map(v=>+v?`<span class="m4-al">${$D(ic("power",12))}</span>`:""))}
  }
  function map(){if(!S)return;const i=S.i-1+part,h=S.D.w+i,f=wind(Math.floor(h)),s=S.steps[S.steps.length-1];X.stage.hour({dark:1-light(h*3),wind:X.calm()?1:.12+1.9*f,lit:s?s.lit.map(v=>Math.max(0,1-3*(1-v))):null});if(X.sound.gale)X.sound.gale(hold?0:.45*f)}
  // one step of three hours: first the orders of the other companies, then the power
  function step(){const k=X.L.skill();for(const c of [1,2,3])WK.think(S,c,k[c]);news(WK.step(S))}
  const slow=()=>{const s=S.steps[S.steps.length-1];return s&&(s.hit.includes(0)||s.lost[0]>R.lit*s.need[0])};
  function frame(now){
    if(!el)return;raf=requestAnimationFrame(frame);const dt=Math.min(240,Math.max(0,now-last));last=now;speak(now);if(document.hidden||hold||X.calm())return;
    part+=dt/1000*speed/(slow()?.95:.45);if(part>=1){part-=1;if(part>1)part=0;if(S.i>=STEPS){finish();return}step();draw()}if(now-mapAt>90){mapAt=now;map()}
  }
  // without motion the week goes on day by day, when the player says so
  function day(){if(!S)return;if(S.i>=STEPS){finish();return}queue=[];do{step()}while(S.i%DAY);const p=el.querySelector(".wk-l");p.innerHTML=`<span>${queue.slice(0,3).join(" ")||$D(TEXT.ok)}</span>`;p.dataset.t="";queue=[];draw();map();const b=el.querySelector("[data-do=wkday]");if(S.i>=STEPS&&b)b.textContent="تابِع"}
  function play(){
    if(!ready())return;begin(x);const calm=X.calm(),q=S.D,F=WK.forecast(q,0,x);part=0;speed=1;hold=false;queue=[];flags={};signs="";said=0;
    el=document.createElement("section");el.className=calm?"m4-week still":"m4-week";el.setAttribute("aria-label","أصعب أسبوع");X.app.append($D(el));X.app.classList.add("wk");
    const w=Math.round(el.clientWidth-24),h=innerHeight<600?74:innerWidth<760?98:120;G=graph({w,h,q,need:F.need,have:F.have,run:true});
    el.innerHTML=`<div class="wk-h"><div class="wk-c"></div>${calm?"<button type=\"button\" class=\"m4-b\" data-do=\"wkday\" data-f=\"wd\">اليوم التالي</button>":`<button type="button" class="m4-ib" data-do="wkhold" data-f="wh" aria-label="أوقف الساعة" aria-pressed="false"><span class="g-ps"></span></button><button type="button" class="m4-ib" data-do="wkfast" data-f="wf" aria-label="أربعة أضعاف السرعة" aria-pressed="false"><span class="g-ar">▸▸</span></button>`}</div><ul class="wk-p"></ul>${$D(G.svg)}<p class="wk-l" role="status"></p><div class="wk-o"></div>`;
    draw();tell(TEXT.begin);X.pads();X.stage.home();map();last=performance.now();if(calm){el.querySelector(".wk-l").innerHTML=$D(TEXT.begin);queue=[]}raf=requestAnimationFrame(frame);(el.querySelector(calm?"[data-f=wd]":"[data-f=wh]"))?.focus({preventScroll:true});X.sound.play("call");
  }
  function close(){cancelAnimationFrame(raf);el?.remove();el=null;X.app.classList.remove("wk");X.stage.hour(null);X.stage.mark(X.sel>=0?X.sel:-1);X.stage.below([]);if(X.sound.gale)X.sound.gale(0);X.pads()}
  function finish(){const L=X.L;close();const r=end();if(r&&X.L===L)X.over(r)}
  // ---------- the window after it
  const mins=d=>Math.round(d*HOURS*60),long=d=>{const h=d*HOURS;return h*60<1.5?"بقي كل منزل من منازلك في الظلام <b>دقيقة واحدة</b>.":mins(d)<60?`بقي كل منزل من منازلك في الظلام <b>${$P(mins(d),"دقيقة واحدة|دقيقتين|# دقائق|# دقيقة")}</b>.`:sig(h,2)==="1"?"بقي كل منزل من منازلك في الظلام <b>ساعة واحدة</b>.":`بقي كل منزل من منازلك في الظلام <b>${$D(sig(h,2))} ساعة</b>.`};
  // what helped, or what would have helped: the same week reckoned again
  function why(){
    const s=T.S,d=T.dark[0],own=s.hits.filter(h=>h.c===0),l=[];
    if(!lit(d)){
      const p=WK.where(s,0),r=R.ways.find(v=>v>s.reserve[0]&&lit(WK.again(s,0,{reserve:v}))),b=own.length&&lit(WK.again(s,0,{second:true}));
      if(p.alone)l.push(`معظمها في ${$D(esc(Y.AREA[p.a]))}، ولا يمر أي خط هناك.`);
      if(b)l.push(own.length>1?"بمحطتين إضافيتين بحجم اللتين تعطلتا كانت أضواؤك ستبقى مضاءة.":"بمحطة ثانية بحجم المحطة التي تعطلت كانت أضواؤك ستبقى مضاءة.");
      if(r)l.push(`كان احتياطي بنسبة ${$D(pct(r))} مقابل ${$D(eur(WK.reserveCost(s.D,0,r)))} سيكفي.`);
      if(!b&&!r)l.push("لم يكن احتياطي ولا محطة إضافية ليكفيا. منازلك تحتاج إلى كهرباء أكثر بكثير مما تعطيه محطاتك.");
    }else{
      const a=s.reserve[0]>0?WK.again(s,0,{reserve:0}):0,o=s.orders[0].length?WK.again(s,0,{orders:false}):0;
      if(!lit(a))l.push(mins(a)<60?`كان احتياطيك يستحق ثمنه. فلولاه لبقي كل منزل من منازلك في الظلام ${$P(mins(a),"دقيقة واحدة|دقيقتين|# دقائق|# دقيقة")}.`:`كان احتياطيك يستحق ثمنه. فلولاه لبقي كل منزل من منازلك في الظلام ${$D(sig(a*HOURS,2))} ساعة.`);else if(s.reserve[0]>0)l.push("كانت أضواؤك ستبقى مضاءة حتى من دون الاحتياطي.");
      if(!lit(o))l.push("لولا أوامرك لبقيت بعض منازلك في الظلام.");
      l.push(T.short[0]>.0005?"اقترضتَ كهرباء من الآخرين في أسوأ الساعات.":"كانت كهرباؤك تكفيك في كل ساعة.");
    }return l;
  }
  function after(){
    if(!T)return"";const L=X.L,s=T.S,row=(n,v,b)=>`<tr><th scope="row">${$D(n)}</th><td class="${b?"dn":""}">${$D(v)}</td></tr>`,hot=s.orders[0].filter(o=>o[0]==="hot").length,sad=[1,2,3].reduce((b,c)=>T.dark[c]>(b?T.dark[b]:R.lit)?c:b,0),tr=Math.round(T.trust[0]),dh=T.now[0]-T.was[0],y=T.y-1;
    return`<div class="bd"><p class="ld">${lit(T.dark[0])?"لم يبقَ أي منزل لك في الظلام.":$D(long(T.dark[0]))}</p>${why().map(t=>`<p>${$D(t)}</p>`).join("")}<h3>كم بقي كل منزل في الظلام</h3><ul class="rs4 wk-e">${CO.map(c=>`<li class="c${c}${lit(T.dark[c])?" win":""}">${$D(face(WHO[c],lit(T.dark[c])?"glad":"sad"))}<b>${lit(T.dark[c])?"0":(mins(T.dark[c])<60?`⁦${$D(mins(T.dark[c]))} min⁩`:`⁦${$D(sig(T.dark[c]*HOURS,2))} h⁩`)}</b><span>${$D(Y.BRIEF[WHO[c]])}</span></li>`).join("")}</ul>${sad?`<p class="qt c${sad}">${$D(face(WHO[sad],"sad"))}<span>${$D(Y.quote(sad,"dark",L.year))}</span></p>`:""}
      <h3>لشركتك</h3><table class="ac"><tbody>${T.rent[0]>0?$D(row("احتياطيك",plus(-T.rent[0],eur),true)):""}${Math.abs(T.paid[0])>=.05?$D(row(T.paid[0]>0?"كهرباء أقرضتَها":"كهرباء اقترضتَها",plus(T.paid[0],eur),T.paid[0]<0)):""}${hot?$D(row("محطات حُمّلت فوق طاقتها",plus(-hot*R.price*(L.co[0].size||0),eur),true)):""}${$D(row("ثقة منازلك",tr?plus(tr,sig):"0",tr<0))}${Math.abs(dh)>=.0005?$D(row("حصتك من كل المنازل",plus(dh,v=>pct(v,1)),dh<0)):""}</tbody></table></div><footer><button type="button" class="m4-b" data-do="onward" data-f="go">تابِع</button></footer>`;
  }
  const DO={
    wkres(v){x=+v;X.sound.play("coin");X.sheets.again()},wkgo(){X.sheets.shut();play()},wkteam(){const r=team();if(r)X.over(r)},
    wkhold(){hold=!hold;const b=el.querySelector("[data-f=wh]");b.setAttribute("aria-pressed",hold);X.sound.play("tap")},wkfast(){speed=speed>1?1:4;el.querySelector("[data-f=wf]").setAttribute("aria-pressed",speed>1);hold=false;el.querySelector("[data-f=wh]").setAttribute("aria-pressed",false);X.sound.play("tap")},
    wkorder(o){if(!S||!WK.order(S,0,o)){X.sound.play("no");return}tell(TEXT[o],true);said=0;X.sound.play("put");draw();if(X.calm())el.querySelector(".wk-l").innerHTML=$D(TEXT[o])},wkday(){day()}};
  addEventListener("keydown",e=>{if(el&&e.key===" "&&!/^(BUTTON|A)$/.test(document.activeElement?.tagName||"")){e.preventDefault();X.calm()?DO.wkday():DO.wkhold()}});
  return{DO,before,after,ahead,get open_(){return!!el},get el(){return el},get result(){return T},stop(){if(el)close();S=null;D=null}};
}
/* made by a program from /assets/js/game/four/weekroom.js, sha256 27c1bb14e8f727ee */
