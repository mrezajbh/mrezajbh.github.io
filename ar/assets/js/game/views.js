import{$D,$P}from"../i18n.js";// What the panel of the game shows in each phase: letter, council, plan, report, end. Only words and buttons; the actions stand in ui.js.
import {sound} from "../../../../assets/js/game/sound.js";
import {G} from "./data.js";
import * as E from "./engine.js";
import * as L from "./policy.js";
import * as W from "./names.js";
import {NEWS,war} from "./news.js";
import {STORY,LAST,options,letterOf} from "./story.js";
import {WORLDS} from "./worlds.js";
import {ic} from "./icons.js";
import {ageOf,green} from "./look.js";
import * as H from "./how.js";
import * as B from "./pieces.js";
import {pic as small} from "./dock.js";
import {decodeTurn} from "./code.js";
import {said} from "./mates.js";
import * as F from "./cast.js";
import * as M from "./faces.js";
import {check,count,aims,ROLES} from "./goals.js";
import {MEDALS,KEYS,FINAL,cabinet,before} from "./medals.js";
import {esc,sig,eur,pow,mt,pct,plus,dec,sum,amount,nice} from "./fmt.js";
import {listing,signed} from "./join.js";
import {g,N,A,KINDS,NK,TECH,TI,REQ,K,ALL,AREA,copyP,people,trial,open,scope,may,effect,stops,grows,halts,REAL,bill,AGES,era} from "./state.js";
const LAWS=NEWS[18][0][1],year=t=>1850+10*t,low=s=>s.replace(/^(?!Power-|CO)./,c=>c.toLowerCase());
const shot=(n,alt,cls="")=>`<picture class="${cls}"><source type="image/avif" srcset="../assets/img/game/chest/${n}.avif"><img src="../assets/img/game/chest/${n}.webp" alt="${esc(alt)}" width="1120" height="840" decoding="async"></picture>`;
// ---------- the bar: decade and the state of the country
export const MEAN={money:"المال المخصص للطاقة في هذه السنوات العشر. يستطيع بلد أن ينفق 11% من دخله على الطاقة ويظل ينمو. وما يتبقى يبقى مع الناس.",co2:"كل غازات الدفيئة في سنة، محسوبة على أنها CO₂: الوقود والإسمنت والمزارع والنفايات والترب، ناقص ما تمتصه الغابات الجديدة وما يُخزَّن في باطن الأرض. الهدف: لا شيء متبقٍّ في عقد 2040.",heat:"احترار الأرض منذ 1850 لو أطلق كل إنسان في العالم ما يطلقه إنسان في دنماركك. الهدف: أقل من ⁨1.5 °C⁩.",life:"الدخل الذي يتبقى بعد فاتورة الطاقة، إلى جانب دخل الدنماركيين الحقيقيين، منذ 1850. الهدف: 99% أو أكثر.",town:"البلدات التي تعيش بقدر ما يسمح به زمنها. الهدف: البلدات الـ 13 كلها تبلغ حياة اليوم."};
export function bar(o){                                                // o: the Denmark that is visited (below)
  const own=!o,S=own?g.S:o.S,plan=g.phase==="plan"||(g.phase==="council"&&g.R),R=plan?g.last:S.last,s=plan?g.R:S,t=Math.min(N-1,g.phase==="report"||g.phase==="run"||g.phase==="end"?g.S.t-1:g.S.t),behind=[...S.clock].filter(c=>c<Math.min(2020,1850+10*S.t)-.05).length;
  const m=(k,n,v,bad,part)=>`<button type="button" class="g-m${bad?" bad":""}" data-do="why" data-v="${k}" data-f="m${k}"${own?"":" disabled"}>${$D(ic(k,18))}<span>${$D(n)}</span><b>${$D(v)}</b>${part===undefined?"":`<i class="g-ln"><i style="width:${(100*Math.min(1,Math.max(0,part))).toFixed(1)}%"></i></i>`}</button>`,w=s.ref?s.wel/s.ref:1;
  const know=plan||["report","run","end"].includes(g.phase)?R.known:E.knows(g.S,g.S.t),tl=M.tally();
  return`<button type="button" class="g-ib" data-do="close" data-f="close" aria-label="غادر اللعبة. تبقى كما هي.">${$D(ic("close"))}</button>
${own?`<span class="g-me" aria-hidden="true">${$D(F.face("",tl.of&&g.phase==="report"?count(g.stars.at(-1)||{})>1?"glad":"sad":"calm"))}</span>`:""}<div class="g-now"><b>عقد ${$D(year(t))}</b><span>${o?$D(whose(g.seen)):(s.world?$D(WORLDS[s.world].name):$D(AGES[era(t,know)]))}</span></div>
${own&&tl.of?`<button type="button" class="g-stb" data-do="stars" data-f="stars" aria-label="${$D(tl.n)} من ${$P(tl.of,"نجمة واحدة|نجمتين|# نجوم|# نجمة")} حتى الآن. ما هي؟" title="النجوم">${$D(M.star(1))}<b>${$D(tl.n)}</b></button>`:""}
<div class="g-ms" role="group" aria-label="حالة البلاد">${$D(m("money",METER.money,R?pct(R.ask/R.purse):"0%",R&&R.ask>R.purse*1.0001,R?R.ask/R.purse:0))}${$D(m("co2",METER.co2,R?`⁦${$D(mt(R.co2.net))} Mt⁩`:"⁦0 Mt⁩"))}${$D(m("heat",METER.heat,`⁦${$D(sig(s.deg,2))} °C⁩`,s.deg>1.5,s.deg/1.5))}${$D(m("life",METER.life,pct(w,w>.995&&w<1.005?0:1),w<.99))}${$D(m("town",METER.town,`${$D(A-behind)} من ${$D(A)}`,behind))}</div>
<button type="button" class="g-ib" data-do="chest" data-f="chest" aria-label="افتح الصندوق: الرسائل حتى الآن" title="الصندوق"${g.mode==="story"?"":" hidden"}>${$D(ic("chest"))}</button><button type="button" class="g-ib" data-do="menu" data-f="menu" aria-label="القائمة" title="القائمة">${$D(ic("menu"))}</button>`;
}
const counts=t=>g.watch||g.shown||!!g.turns[t]&&g.turns[t][0]!=="~";
export const time=()=>`${Array.from({length:N},(_,i)=>`<li class="${i<g.S.t?"done":i===g.S.t&&g.phase!=="end"?"now":""}"${i===g.S.t&&g.phase!=="end"?' aria-current="step"':""}><span>${i%5===0?$D(year(i)):""}</span>${i<g.S.t&&counts(i)?`<i class="g-dts">${ROLES.map(w=>`<i class="${w}${g.stars[i]&&g.stars[i][w]?" on":""}"></i>`).join("")}</i>`:""}<i class="vh">${$D(dec(i))}${i<g.S.t?`، لُعب${counts(i)&&g.stars[i]?`،‏ ${$D(count(g.stars[i]))} من 3 نجوم`:""}`:""}</i></li>`).join("")}<li class="e" aria-hidden="true"><span>2050</span></li>`;
const METER={money:"الميزانية المستعملة",co2:"غازات الدفيئة في السنة",heat:"الاحترار",life:"مستوى المعيشة",town:"بلدات في موعدها"};
// a result of the own game, opened equation by equation on the page of the theory (what: warm, bill or wel there)
const opened=(what,say="افتح هذا الرقم، معادلة بعد معادلة")=>what&&g.turns.length&&!g.watch&&!g.shown?`<a class="g-b g-opn" href="game-theory.html?who=own${what==="warm"?"":"&amp;what="+what}&amp;decade=${1850+10*(Math.min(g.turns.length,N)-1)}#open" target="_blank" rel="noopener">${$D(say)}</a>`:"";
export const why=k=>`<h2 tabindex="-1" data-f="head">${$D(METER[k])}</h2><p>${$D(MEAN[k])}</p><div class="g-chs"></div>${$D(opened({money:"bill",heat:"warm",co2:"warm",life:"wel"}[k]))}${k==="co2"?$D(H.chips(()=>1,"co2","methane","out")):""}${k==="heat"?`<button type="button" class="g-b g-erb" data-do="earth" data-f="earth1">${$D(ic("world",20))}<span>شاهد الكرة الأرضية لهذه اللعبة</span></button><p class="g-hint">هذا الرقم يحسب CO₂ بخط مستقيم. الكرة الأرضية في اللعبة تُحسب بنموذج مناخي: كيف تمتص المحيطات والغابات CO₂، وكيف يتلاشى الميثان، وما مدى اليقين الممكن.</p>`:""}`;
// the year whose life each town has reached
export const clocks=()=>`<table class="g-clk"><thead><tr><th scope="col">بلدة</th><th scope="col">تعيش مثل الدنمارك في</th></tr></thead><tbody>${ALL.map(a=>[AREA[a],g.S.clock[a]]).sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0])).map(([n,c])=>`<tr><th scope="row">${$D(n)}</th><td><i style="width:${((c-1850)/(E.LAST-1850)*100).toFixed(1)}%"></i><b>${$D(Math.floor(c))}</b></td></tr>`).join("")}</tbody></table>`;
// a town that was clicked while no plan is open
export function tip(a,s=g.S){const t=Math.min(N-1,s.t);return`<b>${$D(esc(AREA[a]))}</b> تعيش مثل الدنمارك في <b>${$D(Math.floor(s.clock[a]))}</b>. ${$D((+(E.PEOPLE[a][t]*1e6).toPrecision(2)).toLocaleString("en-US"))} نسمة. المنازل: ${$D(low(W.HEAT[s.h[a]]))}. العمل: ${$D(low(W.WORK[s.w[a]]))}. التنقّل: ${$D(low(W.TRAVEL[s.r[a]]))}. المزارع: ${$D(low(W.FARM[s.f[a]]))}.`}
// ---------- the letter of the decade
const written=(t,s)=>{const x=letterOf(s,t);return`<div class="g-txt">${x.opened&&t?`<p>${$D(esc(x.opened))}</p>`:""}<p>${$D(esc(x.said))}</p><p class="g-sig">${$D(x.who)}</p></div>`};
// the thing from the chest, and in front of it the person who has put it there
const thing=(t,x)=>`<figure class="g-obj g-wr">${$D(shot(x.pic,x.thing))}${$D(F.writer(t))}<figcaption><b>${$D(x.who)}</b><span>${$D(x.role)}، عقد ${$D(year(t))}</span><small>${$D(x.thing)} · ‏رسم توضيحي</small></figcaption></figure>`;
const truth=(t,s)=>{const x=letterOf(s,t);return`<details class="g-true"><summary>${x.dream?"رسالة متخيَّلة. ما هو معروف اليوم":(x.other?"رسالة من عالم آخر. ما حدث فعلًا":"ما هو صحيح فيها")}</summary><ul>${x.true.map(([a,u])=>`<li>${$D(esc(a))} <a href="${u}" rel="noopener" target="_blank">المصدر</a></li>`).join("")}</ul><p>الأسرة مختلَقة.</p></details>`};
// the picture of the next letter, loaded while the ten years pass
export const early=t=>{const d=document.createElement("div");d.innerHTML=$D(shot((t<N?STORY[t]:LAST).pic,""));return d};
export function letter(){
  const t=g.S.t,x=letterOf(g.S),O=options(g.S);
  return`<div class="g-body g-let"><h2 class="vh" tabindex="-1" data-f="head">رسالة عقد ${$D(year(t))}</h2>${$D(thing(t,x))}
${$D(written(t,g.S))}${$D(truth(t,g.S))}
<h3 class="g-ask">${$D(esc(x.ask))}</h3><div class="g-picks">${O.map((o,i)=>o.no?`<div class="g-pick no"><b>${$D(esc(o.n))}</b><span>${$D(esc(o.no))}</span></div>`:`<button type="button" class="g-pick" data-do="pick" data-v="${i}" data-f="pick${i}"><b>${$D(esc(o.n))}</b><span>${$D(esc(o.s))}</span>${$D(ic("next",20))}</button>`).join("")}</div></div>`;
}
// ---------- what a plan does, in a few lines
const PRE={h:"المنازل",w:"العمل",r:"التنقّل",i:"الجدران",f:"المزارع"},IC={h:"homes",w:"work",r:"travel",i:"walls",f:"land"},NAME={h:W.HEAT,w:W.WORK,r:W.TRAVEL,f:W.FARM,i:W.INSUL.map((x,i)=>i?`العزل،‏ ${$D(low(x))}`:"كما بُنيت")};
const where=L1=>L1.length===A?"":L1.length>2?` في ${$P(L1.length,"منطقة واحدة|منطقتين|# مناطق|# منطقة")}`:` في ${$D(listing(L1.map(a=>AREA[a]),"&"))}`;
export function gist(S,P,most=5){
  const o=[],t=S.t,p=people(t),all=sum(p);
  for(const k of["h","w","r","i","f"]){const c={};for(const a of ALL)if(P[k][a]!==S[k][a])(c[P[k][a]]=c[P[k][a]]||[]).push(a);
    const l=Object.entries(c).map(([v,L1])=>[+v,L1,sum(L1.map(a=>p[a]))/all]).sort((x,y)=>y[2]-x[2]);if(l.length)o.push([IC[k],`${PRE[k]}: ${low(NAME[k][l[0][0]])}${where(l[0][1])}`,.5+l[0][2]])}
  const L1=[...P.link].filter(Boolean).length,L0=[...S.link].filter(Boolean).length;if(L1!==L0)o.push(["power",L1>L0?`${$P(L1-L0,"كابل جديد واحد بين المناطق|كابلان جديدان بين المناطق|# كابلات جديدة بين المناطق|# كابلًا جديدًا بين المناطق")}`:`${$P(L0-L1,"كابل واحد أقل|كابلان أقل|# كابلات أقل|# كابلًا أقل")}`,.8]);
  const B=[];for(let k=0;k<NK;k++){let gw=0,shut=0,eu=0;for(const a of ALL){const x=P.n[k*A+a]*E.unitOf(k,a,t);if(x>0){gw+=x;eu+=E.price(k,t,x,a)+10*(k===K.wet?E.upkeep(k,t,x,a):0)}else shut-=x}if(gw>1e-9)B.push([k,gw,eu]);if(shut>1e-9&&!gw)B.push([k,-shut,0])}
  const cost=sum(B.map(x=>x[2]))||1;B.sort((x,y)=>y[2]-x[2]);for(const[k,gw,c]of B.slice(0,3)){const n=KINDS[k],m=W.PLANT[n][0].toLowerCase().replace("co₂","CO₂");o.push([["forest","wet","char","biogas"].includes(n)?"land":["solheat","geo"].includes(n)?"homes":["electro","soec","efuel","ammonia","h2st","capture","dac"].includes(n)?"ptx":["arc","pyro","split"].includes(n)?"plasma":"power",gw<0?`إغلاق ${$D(amount(k,-gw))} من ${$D(m)}`:n==="forest"?`${$D(amount(k,gw))} من الغابات الجديدة`:`${$D(amount(k,gw))} من ${$D(m)}`,.35+1.2*c/cost])}
  o.sort((x,y)=>y[2]-x[2]);const r=o.slice(0,P.pio>=0?most-1:most);if(P.pio>=0)r.push(["research",`تقنية رائدة: ${$D(low(W.TECHS[TECH[P.pio][0]]))}`]);
  if(!r.length)r.push(["check","كل شيء يبقى كما هو"]);return r;
}
// ---------- the council
export const WHO={treasurer:["أمينة الخزانة","أصغر فاتورة طاقة في عشرين سنة."],engineer:["المهندس","غاز دفيئة أقل، وحياة جيدة كحياة الدنماركيين الحقيقيين."],forester:["الحراجي","أقل غاز دفيئة في عشرين سنة، مهما كلّف."],own:["خطتك الخاصة","غيّرتها أنت."]};
// whole texts about the three advisers, so that every language can write them in its own way. STARS: who gives a star, by treasurer 1 + engineer 2 + forester 4
const STARS=["","نجوم من أمينة الخزانة","نجوم من المهندس","نجوم من أمينة الخزانة والمهندس","نجوم من الحراجي","نجوم من أمينة الخزانة والحراجي","نجوم من المهندس والحراجي","نجوم من أمينة الخزانة والمهندس والحراجي"],
  SAME={treasurer:"الخطة المقترحة هي نفسها خطة أمينة الخزانة.",engineer:"الخطة المقترحة هي نفسها خطة المهندس.",forester:"الخطة المقترحة هي نفسها خطة الحراجي."},
  LETPLAY={treasurer:"دع أمينة الخزانة تواصل اللعب وحدها",engineer:"دع المهندس يواصل اللعب وحده",forester:"دع الحراجي يواصل اللعب وحده"},
  PLAYS={treasurer:y=>`أمينة الخزانة تلعب عقد ${$D(y)}`,engineer:y=>`المهندس يلعب عقد ${$D(y)}`,forester:y=>`الحراجي يلعب عقد ${$D(y)}`},
  WHOSE={treasurer:"دنمارك أمينة الخزانة",engineer:"دنمارك المهندس",forester:"دنمارك الحراجي"},
  WATCH={treasurer:"شاهد أمينة الخزانة",engineer:"شاهد المهندس",forester:"شاهد الحراجي"},
  PLAYED={treasurer:y=>`أمينة الخزانة، أحد وكلاء الذكاء الاصطناعي الثلاثة، لعبت هذه اللعبة من ${$D(y)} إلى 2050.`,engineer:y=>`المهندس، أحد وكلاء الذكاء الاصطناعي الثلاثة، لعب هذه اللعبة من ${$D(y)} إلى 2050.`,forester:y=>`الحراجي، أحد وكلاء الذكاء الاصطناعي الثلاثة، لعب هذه اللعبة من ${$D(y)} إلى 2050.`},
  TIER={bronze:"برونز",silver:"فضة",gold:"ذهب"};
// towns that stop growing, as whole sentences. l: the towns, need: what is missing, more: a sentence behind it
const stopsL=(l,need,more)=>l.length===A?`كل البلدات تتوقف عن النمو: لا يوجد ما يكفي من ${$D(need)}.${$D(more)}`:l.length>3?`${$P(l.length,"بلدة واحدة تتوقف عن النمو|بلدتان تتوقفان عن النمو|# بلدات تتوقف عن النمو|# بلدة تتوقف عن النمو")}: لا يوجد ما يكفي من ${$D(need)}.${$D(more)}`:l.length>1?`تتوقف ${$D(listing(l.map(a=>AREA[a])))} عن النمو: لا يوجد ما يكفي من ${$D(need)}.${$D(more)}`:`تتوقف ${$D(AREA[l[0]])} عن النمو: لا يوجد ما يكفي من ${$D(need)}.${$D(more)}`,
  stopsS=l=>l.length===A?"كل البلدات تتوقف عن النمو":l.length>1?`${$P(l.length,"بلدة واحدة تتوقف عن النمو|بلدتان تتوقفان عن النمو|# بلدات تتوقف عن النمو|# بلدة تتوقف عن النمو")}`:`تتوقف ${$D(AREA[l[0]])} عن النمو`;
const met=c=>STARS[ROLES.reduce((n,w,i)=>n+(c[w]?1<<i:0),0)];
// what a plan wins: a star for each goal that it reaches, and how the three look at it
const wins=c=>`<span class="g-wins" role="img" aria-label="${count(c)?met(c):"لا نجمة"}">${ROLES.map(w=>`<i class="g-win">${$D(F.face(w,c[w]?"glad":"sad"))}${$D(M.star(c[w]))}</i>`).join("")}<b>${$D(count(c))} من 3 نجوم</b></span>`;
export function council(){
  const t=g.S.t,o=g.mode==="story"&&g.opt>=0?options(g.S)[g.opt]:null,seen=[];
  const card=who=>{
    const x=who==="own"?{plan:g.mine,fine:true,done:true}:g.adv[g.opt]&&g.adv[g.opt][who],on=g.who===who,[n,say]=WHO[who];
    if(!x||(!x.done&&!(g.ready&&x.fine)))return`<div class="g-plan wait" aria-busy="true"><span class="g-who2">${$D(F.face(who==="own"?"":who,"think","","fg-big"))}</span><div class="t"><b>${$D(n)}</b><i>${$D(say)}</i></div><p class="g-think">قيد الحساب</p></div>`;
    const Z=x.Z||(x.Z=trial(x.plan)),R=x.R||(x.R=Z.last),c=x.c||(x.c=check(Z,g.path)),S=g.S.last,co=S?R.co2.net-S.co2.net:0,gr=A-stops(R),key=JSON.stringify([R.ask.toFixed(1),R.co2.net.toFixed(3)]),same=seen.find(y=>y[1]===key);seen.push([who,key]);
    return`<button type="button" class="g-plan${on?" on":""}" aria-pressed="${on}" data-do="take" data-v="${who}" data-f="w${who}"><span class="g-who2">${$D(F.face(who==="own"?"":who,on?"glad":"calm","","fg-big"))}</span><span class="t"><b>${$D(n)}</b><i>${same?$D(SAME[same[0]]):$D(say)}</i></span>
${same?"":`<span class="g-gist">${gist(g.S,x.plan).map(([i,s])=>`<span>${$D(ic(i,17))}${$D(esc(s))}</span>`).join("")}</span>`}
<span class="g-num"><span><em>الميزانية</em><b class="${R.ask>R.purse*1.0001?"dn":""}">${$D(pct(R.ask/R.purse))}</b></span><span><em>الغازات في السنة</em><b>⁦${$D(mt(R.co2.net))} Mt⁩</b>${S&&Math.abs(co)>.0005?`<u class="${co>0?"up":"do"}">${$D(plus(co,mt))}</u>`:""}</span><span><em>بلدات تنمو</em><b class="${gr<A?"dn":""}">${$D(gr)} من ${$D(A)}</b></span></span>${same?"":$D(wins(c))}</button>`;
  };
  return`<div class="g-body g-cou">${o?`<div class="g-chosen"><span>${$D(esc(letterOf(g.S).ask))}</span><b>${$D(esc(o.n))}</b><button type="button" class="g-lnk" data-do="unpick" data-f="unpick">غيِّر</button></div>`:""}
<h2 tabindex="-1" data-f="head">${o?"ثلاث خطط له":`ثلاث خطط لعقد ${$D(year(t))}`}</h2>${war(t)?`<p class="g-warn">${$D(war(t))}</p>`:""}
${g.view==="map"?`<p class="g-hint">اختر واحدة، فتحطّ قطعها على خريطتك. وهناك ما زلت تستطيع تغيير كل شيء.</p>`:""}<div class="g-plans">${["treasurer","engineer","forester"].map(card).join("")}${g.mine?$D(card("own")):""}</div>
<button type="button" class="g-b g-wide" data-do="detail" data-f="detail">${$D(ic("own",19))}${g.who?"غيِّر هذه الخطة بنفسك":"ضع خطتك الخاصة"}</button></div>
${g.who||g.view==="list"?`<div class="g-foot"><button type="button" class="btn g-play" data-do="play" data-f="play"${g.who?"":" disabled"}>${g.who?`العب عقد ${$D(year(t))}`:"اختر خطة"}</button></div>`:""}`;
}
// ---------- the plan in detail
const TABS=[["homes","المنازل"],["work","العمل"],["travel","التنقّل"],["land","الأرض"],["power","الكهرباء"],["ptx","Power-to-X"],["plasma","البلازما"],["research","الأبحاث"],["grow","النمو"]];
const MILLS=["windmill","watermill"].map(k=>K[k]),FIRES=["coal","gasst","oilst","woodst"].map(k=>K[k]),CLEAN=["wind","sea","sun","nuclear","turbine"].map(k=>K[k]),CALM=["battery","abroad"].map(k=>K[k]),
  PTX=["electro","soec","efuel","ammonia","h2st","capture","dac"].map(k=>K[k]),TORCH=["split","pyro","arc"].map(k=>K[k]),LAND=["biogas","forest","wet","char"].map(k=>K[k]),PIPES=["solheat","geo"].map(k=>K[k]);
const WAY={h:0,w:9,r:16,i:22,f:27},way=(k,i)=>`<i class="g-way" style="--x:${(WAY[k]+i)%8};--y:${WAY[k]+i>>3}"></i>`;
const most=k=>{const c={};for(const a of scope())c[g.P[k][a]]=(c[g.P[k][a]]||0)+1;return c};
function choice(key,names){
  const know=g.last.known,c=most(key),n=scope().length,o=[],later=[];
  names.forEach((x,i)=>{
    if(key==="i"&&scope().some(a=>i<g.S.i[a]))return;
    const need=REQ[key][i].filter(j=>!know[j]);if(need.length){later.push([x,need]);return}
    const on=c[i]===n,P=copyP(g.P);for(const a of scope())P[key][a]=i;const part=c[i]&&!on?`<em>${$D(c[i])} من ${$P(n,"بلدة واحدة|بلدتين|# بلدات|# بلدة")}</em>`:"";
    o.push(`<button type="button" role="radio" aria-checked="${on}" class="g-opt wy${on?" on":c[i]?" part":""}" data-do="set" data-k="${key}" data-v="${i}" data-f="${key}${i}">${$D(way(key,i))}<span class="n">${$D(x)}${$D(part)}</span><span class="fx">${on?(key==="i"&&i?`الحاجة إلى الحرارة أقل بـ ${$D(pct(1-G.ins[i]))}`:"مختار"):$D(effect(P))}</span></button>`);
  });
  return`<div class="g-opts" role="radiogroup">${o.join("")}</div>${$D(soon(later))}`;
}
// what is not known yet, by the decade in which it becomes common; pioneers can have most of it earlier (tab Research)
const soon=L1=>!L1.length?"":`<p class="g-later">يأتي لاحقًا: ${$D(listing(L1.map(([x,l])=>[x,Math.max(...l.map(j=>TECH[j][2]))]).sort((a,b)=>a[1]-b[1]).map(([x,c])=>`${$D(x)} (عقد ${$D(year(c))})`)))}. الروّاد يمكن أن يكونوا أبكر.</p>`;
export function stepOf(k){
  const t=g.S.t;if(g.at>=0)return E.unitOf(k,g.at,t);
  const U=(k===K.abroad?ALL.filter(a=>may(k,a)):ALL).map(a=>E.unitOf(k,a,t)),u=Math.min(...U),big=sum(U);return k===K.nuclear?Math.max(u,.2):Math.max(u,nice(big));       // one reactor at a time, in the 1950s four small ones
}
function plant(k){
  const n=KINDS[k],t=g.S.t,L0=scope(),stands=sum(L0.map(a=>E.standing(g.S,k,a,t))),adds=sum(L0.map(a=>E.standing(g.R,k,a,t)-E.standing(g.S,k,a,t))),asked=sum(L0.map(a=>g.P.n[k*A+a]*E.unitOf(k,a,t)));
  const lim=E.POT[0][n]!==undefined&&n!=="windmill"?sum(L0.map(a=>may(k,a)?E.POT[a][n]:0)):null,room=lim===null?null:Math.max(0,lim-stands-Math.max(0,adds)),st=stepOf(k),P=copyP(g.P);
  if((lim!==null&&lim<=1e-9)||L0.every(a=>E.unitOf(k,a,t)<=0))return"";
  L.change(g.S,P,k,L0,st);const can=room===null||room>1e-9;
  return`<li class="g-pl"><i class="g-tok k-${n}" style="--i:${k}" aria-hidden="true"></i><div class="t"><b>${$D(W.PLANT[n][0])}</b><span>${stands>1e-9?`القائم: ${$D(amount(k,stands))}`:"لا شيء بعد"}${room!==null?` · متّسع لـ ${$D(amount(k,room))}`:""}</span><span class="fx">${can?`${$D(amount(k,st))} إضافية: ${$D(effect(P))}`:"لا متّسع للمزيد"}</span><details><summary>ماذا يفعل</summary>${$D(W.PLANT[n][2])} <button type="button" class="g-how" data-do="how" data-v="${H.PLANT[n]}" data-f="how${k}">كيف يعمل</button></details></div>
<div class="s"><button type="button" data-do="less" data-k="${k}" data-f="l${k}" aria-label="أقل: ${$D(W.PLANT[n][0])}"${stands<=1e-9&&asked<=1e-9?" disabled":""}>−</button><output class="${asked>1e-9?"up":asked<-1e-9?"dn":""}">${asked>1e-9?$D(signed("+",amount(k,asked))):(asked<-1e-9?$D(signed("−",amount(k,-asked))):"0")}</output><button type="button" data-do="more" data-k="${k}" data-f="m${k}" aria-label="أكثر: ${$D(W.PLANT[n][0])}"${can?"":" disabled"}>+</button></div></li>`;
}
// lists of plants, each under its heading, and below them what comes later
function plants(...groups){
  const know=g.last.known,later=[],html=groups.map(([head,list])=>{const on=[];for(const k of list){if(open(k,know)||sum(scope().map(a=>E.standing(g.S,k,a,g.S.t)))>1e-9)on.push(plant(k));else if(scope().some(a=>E.unitOf(k,a,g.S.t)>0)){const m=scope().map(a=>E.NEEDOF(k,a).filter(i=>!know[i])).sort((x,y)=>x.length-y.length)[0];if(m.length)later.push([W.PLANT[KINDS[k]][0],m])}}return on.length?`${head?`<h3>${$D(head)}</h3>`:""}<ul class="g-pls">${on.join("")}</ul>`:""});
  return html.join("")+soon(later);
}
function cables(){
  if(!g.last.known[TI.power])return"";
  const on=[...g.P.link].filter(Boolean).length;
  if(g.at<0){const P=copyP(g.P);P.link.fill(on===P.link.length?0:1);return`<div class="g-cab"><div><b>الكابلات بين المناطق</b><span>بُني ${$D(on)} من ${$D(g.P.link.length)}. المناطق الموصولة تتقاسم كهرباءها.</span><span class="fx">${on===P.link.length?"من دون كابلات":"كل الكابلات"}: ${$D(effect(P))}</span></div><button type="button" class="g-b" data-do="cables" data-f="cab">${on===P.link.length?"أزِل":"صِل الكل"}</button></div>`}
  const l=G.links.map((x,i)=>[x,i]).filter(([x])=>x[0]===g.at||x[1]===g.at);
  return`<div class="g-cab col"><b>كابلات من ${$D(AREA[g.at])}</b><div class="g-lk">${l.map(([x,i])=>{const to=AREA[x[0]===g.at?x[1]:x[0]];return`<button type="button" class="g-chip" aria-pressed="${!!g.P.link[i]}" data-do="link" data-v="${i}" data-f="k${i}">${$D(to)}<small>⁦${$D(x[2])} km⁩</small></button>`}).join("")}</div></div>`;
}
// what a technology opens: every choice and plant that needs it
const gives=i=>{const l=[...KINDS.map((k,n)=>E.PNEED[n].includes(i)?W.PLANT[k][0]:""),...[["h",W.HEAT],["w",W.WORK],["r",W.TRAVEL],["i",W.INSUL],["f",W.FARM]].flatMap(([k,names])=>names.map((x,j)=>REQ[k][j].includes(i)?x:""))].filter(Boolean);if(i===TI.hvdc)l.unshift("كابلات طويلة إلى النرويج وألمانيا وبريطانيا العظمى");return listing(l.slice(0,3))+(l.length>3?" وغيرها":"")};
function research(){
  const t=g.S.t,l=E.pioneers(g.S,t);
  return`<p class="g-hint">تقنية رائدة واحدة في كل عقد. الروّاد يدفعون ثمن المحطات الأولى؛ ومن دونهم تأتي التقنية حين صارت شائعة. <button type="button" class="g-lnk" data-do="tree" data-v="" data-f="tree">شجرة التقنيات</button></p><div class="g-opts" role="radiogroup"><button type="button" role="radio" aria-checked="${g.P.pio<0}" class="g-opt${g.P.pio<0?" on":""}" data-do="pio" data-v="-1" data-f="p-1"><span class="n">لا شيء</span></button>${l.map(i=>`<button type="button" role="radio" aria-checked="${g.P.pio===i}" class="g-opt${g.P.pio===i?" on":""}" data-do="pio" data-v="${i}" data-f="p${i}"><span class="n">${$D(W.TECHS[TECH[i][0]])}</span><span class="fx">${$D(gives(i))}. للجميع من عقد ${$D(year(TECH[i][2]))}</span></button>`).join("")}</div>`;
}
function growth(){
  const c=most("d"),n=scope().length,mean=sum(scope().map(a=>g.S.clock[a]))/n;
  return`<p class="g-hint">الخطوة تقدّم البلدة عشر سنوات في الحياة: ضوء ودفء وعمل وتنقّل أكثر، وحاجة إلى طاقة أكثر. الخطوة الأولى تدفعها البلدة. وكل سنة تزيد على ذلك تكلّف من مال الطاقة، ولا تستطيع بلدة أن تسبق زمنها بأكثر من عشر سنوات.</p><div class="g-opts" role="radiogroup">${W.GROW.map((x,i)=>{if(i===3&&!c[3]&&scope().every(a=>g.S.clock[a]>year(g.S.t)-.1))return"";const on=c[i]===n,P=copyP(g.P);for(const a of scope())P.d[a]=i;const r=trial(P).last,to=sum(scope().map(a=>r.area[a].to))/n;return`<button type="button" role="radio" aria-checked="${on}" class="g-opt${on?" on":c[i]?" part":""}" data-do="set" data-k="d" data-v="${i}" data-f="d${i}"><span class="n">${$D(x)}${c[i]&&!on?`<em>${$D(c[i])} من ${$P(n,"بلدة واحدة|بلدتين|# بلدات|# بلدة")}</em>`:""}</span><span class="fx">حياة عام ${$D(Math.floor(mean))} تصير ⁨${$D(Math.floor(to))}${on?"":` · ${$D(effect(P))}`}⁩</span></button>`}).join("")}</div>`;
}
// what goes wrong with this plan: [weight, words, buttons, the same in a few words]
function troubles(){
  const R=g.last,o=[],miss=sum(R.grid.map(x=>x.miss)),need=sum(R.grid.map(x=>x.need)),t=g.S.t,w=R.war;
  if(w&&w.cov<.995)o.push(["bad",`الوقود شحيح. الخطة تحتاج إلى ⁨${$D(sig(w.want,2))} TWh⁩ في السنة، والسفن تجلب ${$D(sig(w.allow,2))}، والخشب والخُثّ والفحم البني تضيف ${$D(sig(w.extra,2))}. وينقص ${$D(pct(1-w.cov))}. توربينات الرياح والعزل والخشب توفّر الوقود القادم من الخارج.`,"",`الوقود شحيح: ينقص ${$D(pct(1-w.cov))}`]);
  if(R.ask>R.purse*1.0001)o.push(["bad",`هذه الخطة تكلّف ${$D(eur(R.ask))}، لكن لا يوجد سوى ${$D(eur(R.purse))}. جزء من الحاجات لن يُغطّى.`,"",`أغلى من اللازم: ${$D(pct(R.ask/R.purse))} من الميزانية`]);
  if(need>0&&miss>need*5e-4){const know=R.known,f=[["coal","الفحم"],["oilst","النفط"],["gasst","الغاز"],["woodst","الخشب"]].filter(([k])=>open(K[k],know));o.push(["bad",`الكهرباء ناقصة: ${$D(pct(miss/need,miss/need<.1?1:0))} من الحاجة. غطِّ الباقي بمحطات تحرق`,f.map(([k,x])=>`<button type="button" class="g-chip" data-do="fill" data-v="${k}" data-f="f${k}">${$D(x)}</button>`).join(""),`الكهرباء ناقصة: ${$D(pct(miss/need,miss/need<.1?1:0))}`])}
  if(R.wood<.97)o.push(["warn",`لا يوجد ما يكفي من الخشب والقش. المحطات التي تحرقه تعمل بـ ${$D(pct(R.wood))} من قدرتها، ومحطات أخرى تتولى الأمر.`,"","خشب وقش أقل من اللازم"]);
  const by={};R.area.forEach((r,a)=>{if(r.asked>r.from+.01&&r.to<r.asked-.05&&!(miss>need*5e-4&&["light","work","boil","heat"].includes(r.stop)&&R.ask<=R.purse))(by[r.stop]=by[r.stop]||[]).push(a)});
  const milled=(by.work||[]).filter(a=>g.P.w[a]===0),more=milled.some(a=>R.area[a].need.mill<E.MILL*E.PEOPLE[a][t]*.999);   // can more mills help, or is the work too much for mills?
  for(const k in by)o.push(["warn",stopsL(by[k],W.NEED[k],k==="work"&&milled.length&&!more?" الطواحين لا تستطيع أكثر. خذ محركات بخارية أو محركات كهربائية.":""),k==="work"&&more?`<button type="button" class="g-chip" data-do="mills" data-f="mills">ابنِ طواحين هواء لذلك</button>`:`<button type="button" class="g-chip" data-do="tab" data-v="${{heat:"homes",light:"power",work:"work",boil:"work",travel:"travel",ships:"ptx"}[k]}">انظر إليه</button>`,stopsS(by[k])]);
  if(war(t)&&!(w&&w.cov<.995))o.push(["info",war(t)]);
  if(war(t+1))o.push(["info",`أنت تعرف ما يأتي في عقد ${$D(year(t+1))}. ${$D(war(t+1))}`]);
  if(t<N-1&&g.P.pio<0){                      // the next decade needs travel that horses cannot give: which pioneer opens a way?
    const k=E.knows(g.R,t+1);if(!REQ.r.some((l,i)=>i&&l.every(j=>k[j])))for(const j of E.pioneers(g.S,t))if(REQ.r.some((l,i)=>i&&l.every(x=>k[x]||x===j))){o.unshift(["info",`في عقد ${$D(year(t+1))} لن تكفي الخيل وحدها للتنقّل، وستتوقف البلدات. تقنية رائدة تستطيع تغيير ذلك.`,`<button type="button" class="g-chip" data-do="pio" data-v="${j}" data-f="hp">تقنية رائدة: ${$D(W.TECHS[TECH[j][0]])}</button>`]);break}
  }
  if(!o.length)o.push(["ok","كل الحاجات مغطّاة. يمكنك أن تلعب العقد، أو أن تجعله أرخص أو أنظف أولًا."]);
  return o;
}
// on small screens the map says in a few words what is wrong; a tap opens the sheet
export const note=()=>{const x=troubles().find(x=>x[3]);return x?`<i class="${x[0]}"></i>${$D(x[3])}`:""};
function advice(){
  const o=troubles();return`<div class="g-adv">${o.slice(0,3).map(([c,x,b])=>`<div class="${c}"><p>${$D(x)}</p>${b?`<div class="r">${$D(b)}</div>`:""}</div>`).join("")}</div>`;
}
// how many different plans the decade allows: every known choice in 13 areas, plants in whole units as far as the money reaches, cables and pioneers
function plansCount(){
  const know=g.last.known,t=g.S.t,ok=k=>REQ[k].filter(l=>l.every(i=>know[i])).length;let e=A*Math.log10(ok("h")*ok("w")*ok("r")*ok("i")*ok("f")*3);
  for(let k=0;k<NK;k++)if(open(k,know))for(const a of ALL){const u=E.unitOf(k,a,t),l=E.POT[a][KINDS[k]];if(u>0&&l!==0&&E.NEEDOF(k,a).every(i=>know[i]))e+=Math.log10(1+Math.floor(Math.min(g.last.purse/Math.max(1e-9,E.price(k,t,u,a)),l===undefined?1e9:l/u)))}
  if(know[TI.power])e+=G.links.length*Math.log10(2);return Math.floor(e+Math.log10(1+E.pioneers(g.S,t).length));
}
// what the mayor of a town thinks of the plan: [mood, words]
function chief(a){
  const r=g.last.area[a],w=(g.wish||[]).find(x=>x.a===a);if(halts(a))return["sad",`“لا نستطيع أن ننمو: لا يوجد ما يكفي من ⁨${$D(W.NEED[r.stop])}.”⁩`];
  if(w)return["calm",`“نودّ ⁨${/^\d/.test(w.text)?$D(esc(w.text)):$D(low(esc(w.text)))}.”⁩`];return r.to-r.from>=9.95?["glad","“متقدمون عشر سنوات في الحياة. هذا جيد لنا.”"]:r.to>=E.LAST-.05?["glad","“نعيش مثل اليوم.”"]:["calm",r.to>r.from+.01?`“ننمو، من ${$D(Math.floor(r.from))} إلى ⁨${$D(Math.floor(r.to))}.”⁩`:"“ننتظر في هذه السنوات العشر.”"];
}
function town(){
  const a=g.at,ma=a<0||g.view!=="map"?"":chief(a);if(a<0)return g.view==="map"?"":`<p class="g-hint">اختياراتك تذهب إلى المناطق الـ 13 كلها. انقر على بلدة في الخريطة لتخطط لها وحدها.</p>`;
  const s=g.S,p=E.POT[a],x=G.areas[a],res=[["الرياح البرية",pow(p.wind)],p.sea>0&&["الرياح البحرية",pow(p.sea)],["الشمس",pow(p.sun)],["الغاز الحيوي",pow(p.biogas)],["التيارات",pow(p.turbine)],p.abroad>0&&["كابلات إلى الخارج",pow(p.abroad)],["أرض للغابة",`⁦${$D(sig(p.forest,2))} km²⁩`],["ترب الخُثّ المجفَّفة",`⁦${$D(sig(p.wet,2))} km²⁩`],["قش للفحم الحيوي",amount(K.char,p.char)],["صخر دافئ في الأسفل",x.geo?/*t*/"نعم":"غير معروف"]].filter(Boolean);
  return`<div class="g-place${ma?" g-md":""}">${ma?$D(F.face([a,s.t],ma[0],"","big")):""}<h2>${$D(esc(AREA[a]))}</h2>${ma?`<p class="g-q">${$D(ma[1])}</p>`:""}<p>تعيش مثل الدنمارك في <b>${$D(Math.floor(s.clock[a]))}</b>. ${$D((+(E.PEOPLE[a][Math.min(N-1,s.t)]*1e6).toPrecision(2)).toLocaleString("en-US"))} نسمة،‏ ⁨${$D(x.km2.toLocaleString("en-US"))} km²⁩.</p><details class="g-res"><summary>الموارد الطبيعية</summary><dl>${res.map(([k,v])=>`<div><dt>${$D(k)}</dt><dd>${$D(v)}</dd></div>`).join("")}</dl></details></div>`;
}
export const plan=()=>g.view==="list"?lists():table();
// ---------- the plan on the map: what goes wrong, who helps, and what is planned. The pieces lie in the build bar (dock.js)
const amt=x=>x.p.k==="n"?signed(x.gw<0?"−":"+",amount(x.p.v,Math.abs(x.gw))):x.links?signed(x.off?"−":"+",String(x.links.length)):"";
const placed=x=>{const n=x.areas.length;return x.p.k==="link"?"":x.p.k==="crew"?`إلى ${$D(listing(x.areas.map(a=>AREA[a])))}`:!n?"":g.at>=0?"":n===A?"في كل البلدات":n>3?`في ${$P(n,"بلدة واحدة|بلدتين|# بلدات|# بلدة")}`:`في ${$D(listing(x.areas.map(a=>AREA[a])))}`};
function planned(){
  const L1=B.list(g.at),h=g.at<0?`المخطط لعقد ${$D(year(g.S.t))}`:`المخطط في ${$D(esc(AREA[g.at]))}`;
  return`<section class="g-got"><h3>${$D(h)}</h3>${L1.length?`<ul>${L1.map(x=>{const shut=x.gw<0,n=x.p.k==="n",nm=x.p.k==="crew"?"بنّاؤون أُرسلوا":x.p.k==="link"?"كابلات بين البلدات":B.nameOf(x.p);return`<li>${$D(small(x.p))}<div><b>${shut?"إغلاق: ":""}${$D(esc(nm))}</b><span>${[amt(x),placed(x)].filter(Boolean).join(" ")||"&nbsp;"}</span></div>${n&&!shut?`<button type="button" class="g-sq" data-do="less" data-k="${x.p.v}" data-f="gl${x.p.id}" aria-label="أقل: ${$D(esc(nm))}">${$D(ic("minus",17))}</button><button type="button" class="g-sq" data-do="more" data-k="${x.p.v}" data-f="gm${x.p.id}" aria-label="أكثر: ${$D(esc(nm))}">${$D(ic("plus",17))}</button>`:""}<button type="button" class="g-sq x" data-do="drop" data-v="${x.p.id}" data-s="${shut?1:0}" data-f="gx${x.p.id}${shut?"s":""}" aria-label="استرجع: ${$D(esc(nm))}">${$D(ic("close",17))}</button></li>`}).join("")}</ul>`:`<p class="g-hint">${g.at<0?"لا شيء بعد. المحطات القديمة تُغلق حين ينتهي عمرها، وكل ما عداها يبقى كما هو.":"لا شيء بعد في هذه البلدة."}</p>`}</section>`;
}
function builders(){
  const l=B.idle(),b=B.busy();if(!b.length||g.at>=0)return"";
  return`<section class="g-crew"><h3>البنّاؤون</h3><p class="g-hint">${l.length?`${$D(l.length)} من ${$P(A,"فريق واحد|فريقين|# فِرق|# فريقًا")} ليس لديها جديد تصنعه: ⁨${$D(listing([...new Set(l)].slice(0,4).map(a=>AREA[a])))}${new Set(l).size>4?" وغيرها":""}⁩. فريقان يُجهزان الأشياء الجديدة لبلدة في نصف الوقت.`:"الفِرق الـ 13 كلها لديها أشياء جديدة تصنعها."}</p>${l.length?`<button type="button" class="g-b" data-do="foreman" data-f="foreman">${$D(ic("crew",18))}أرسلها إلى حيث تفيد أكثر</button>`:""}</section>`;
}
function table(){
  const t=g.S.t,story=g.mode==="story",n=B.count(g.P);
  return`<div class="g-body g-mp"><h2 class="vh" tabindex="-1" data-f="head">خطة عقد ${$D(year(t))}</h2>${g.at>=0?$D(town()):""}${g.auto?"":$D(advice())}${$D(help())}${$D(planned())}${g.auto?"":$D(builders())}
${g.auto?"":`<p class="g-links"><button type="button" class="g-lnk" data-do="view" data-v="list" data-f="list">كل عناصر التحكم في قائمة</button>${n?`<button type="button" class="g-lnk" data-do="reset" data-f="reset">امسح الخطة</button>`:""}${t<=L.LASTREAL?`<button type="button" class="g-lnk" data-do="real" data-f="real">خطّط له كما فعلت الدنمارك</button>`:""}<button type="button" class="g-lnk" data-do="ask" data-f="council">${story?"عودة إلى المجلس":"اسأل المجلس"}</button></p>`}</div>
<div class="g-foot"><button type="button" class="g-b sq" data-do="undo" data-f="undo" aria-label="تراجع" title="تراجع"${g.undo.length?"":" disabled"}>${$D(ic("undo",20))}</button><button type="button" class="g-b sq ph" data-do="mates" data-f="mates" aria-label="وكلاء الذكاء الاصطناعي: دع أحدهم يقوم بنقلة">${$D(ic("agent",22))}</button><button type="button" class="g-b sq ph" data-do="sheet" data-f="sheet" aria-label="الخطة: ${$P(n,"تغيير واحد|تغييران|# تغييرات|# تغييرًا")}">${$D(ic("list",20))}${n?`<i>${$D(n)}</i>`:""}</button><button type="button" class="btn g-play" data-do="play" data-f="play">العب عقد ${$D(year(t))}</button></div>`;
}
// the agents: each makes one move on the map when it is asked; the mayors say what would help their towns
const AIM={treasurer:"أصغر فاتورة",engineer:"غاز أقل، حياة جيدة",forester:"أقل غاز"};
export const wanted=()=>(g.wish||[]).filter(x=>g.at<0||x.a===g.at).map(x=>`<li>${$D(F.face([x.a,g.S.t]))}<div><b>${$D(esc(AREA[x.a]))}</b><span>${$D(esc(x.text))}</span><span>${$D(said(x))}</span></div><button type="button" class="g-b" data-do="wish" data-v="${x.a}" data-f="wish${x.a}">افعلها</button></li>`).join("");
// one of the three: its goal, where the plan stands, and a star when the goal is reached
const goal=(w,f)=>{const x=M.goals(),l=M.liked(w);return`<div class="g-mt" data-w="${w}"><button type="button" class="g-agb" data-do="agent" data-v="${w}" data-f="ag${f}${w}"><span class="g-hd">${$D(F.face(w,M.mood(w)))}${x?$D(M.star(x.met[w])):""}${$D(M.thumb(l))}</span><b>${$D(WHO[w][0])}</b>${x?`<span>${$D(x.aims[w][0])}</span><em class="${x.met[w]?"ok":"no"}">${$D(x.aims[w][2])}</em><span>${$D(x.aims[w][1])}</span>`:`<span>${$D(AIM[w])}</span>`}</button><button type="button" class="g-lp" data-do="auto" data-v="${w}" data-f="lp${f}${w}" aria-label="${LETPLAY[w]}">${$D(ic("play",14))}دعه يلعب</button></div>`};
const team=(f="")=>`<div class="r">${ROLES.map(w=>goal(w,f)).join("")}</div>`;
export const mates=()=>`<button type="button" class="g-bx" data-do="hush" data-f="hush" aria-label="إغلاق">${$D(ic("close",18))}</button><b>مستشاروك، ثلاثة وكلاء ذكاء اصطناعي</b><span class="wy">انقر على أحدهم، فيقوم بنقلة.</span><div class="g-ag">${$D(team("p"))}</div>`;
// on small screens their faces stand on the map; a tap opens all three
export const heads=()=>{const x=M.goals();return x?`<button type="button" data-do="mates" data-f="heads" aria-label="مستشاروك الثلاثة: تحقق ${$D(count(x.met))} من 3 أهداف. افتحهم">${ROLES.map(w=>`<i class="g-hd" data-w="${w}">${$D(F.face(w,M.mood(w)))}${$D(M.star(x.met[w]))}${$D(M.thumb(M.liked(w)))}</i>`).join("")}</button>`:""};
// while one of them plays on by itself: what it looks for
const mind=()=>`<section class="g-ag"><h3>${$D(PLAYS[g.auto](year(g.S.t)))}</h3>${$D(team("m"))}<p class="g-hint"><b>الهدف:</b> ${$D(low(WHO[g.auto][1]))} يجب أن تواصل البلدات النمو، وأن تبقى الخطة ضمن الميزانية. رئيس العمّال يرسل البنّائين.</p></section>`;
const help=()=>g.auto?mind():`<section class="g-ag"><h3>مستشاروك، ثلاثة وكلاء ذكاء اصطناعي</h3>${$D(team())}<p class="g-hint">كل واحد منهم يعطي نجمة حين يتحقق هدفه. انقر على أحدهم، فيقوم بنقلة. و“دعه يلعب” يسلّم اللعبة إلى أن تتولى الأمر من جديد.</p><h3 class="g-wh"${wanted()?"":" hidden"}>العُمد يطلبون</h3><ul class="g-wish">${$D(wanted())}</ul></section>`;
function lists(){
  const how=(...l)=>H.chips(x=>g.last.known[TI[x]],...l);
  const t=g.S.t,slow="المنازل والمحركات والسيارات تتغير واحدًا بعد الآخر على مدى السنوات العشر. ولذلك يظهر نصف الأثر في هذا العقد وكله في العقد التالي.",story=g.mode==="story";
  const bodies={homes:()=>`<h3>الحرارة</h3>${$D(choice("h",W.HEAT))}<h3>العزل</h3>${$D(choice("i",W.INSUL))}${$D(plants(["حرارة للأنابيب",PIPES]))}<p class="g-hint">حرارة الشمس وحرارة الأرض لا تصلان إلا إلى المنازل التي فيها تدفئة مناطق. ${$D(slow)}</p>${$D(how("stove","insulation ins1","heatpump hp","network net","chp net"))}`,land:()=>`<h3>الأبقار والخنازير والحقول</h3>${$D(choice("f",W.FARM))}<p class="g-hint">الحيوانات تطلق الميثان، والحقول المسمَّدة أكسيد النيتروز. الحمض في خزان الروث السائل يزيل ${$D(pct(G.farm.acid))} من غازات الروث السائل، والعلف ${$D(pct(G.farm.feed))} من ميثان الحيوانات، والتسميد المتأني ${$D(pct(G.farm.field))} من أكسيد النيتروز الصادر عن الحقول.</p>${$D(plants(["ما تعطيه الأرض",LAND]))}${$D(how("cow","slurry","field"))}`,work:()=>`<h3>المزارع والمصانع</h3>${$D(choice("w",W.WORK))}<p class="g-hint">${$D(slow)}</p>${$D(how("engine steam","motor power"))}`,travel:()=>`<h3>التنقّل والنقل</h3>${$D(choice("r",W.TRAVEL))}<p class="g-hint">${$D(slow)}</p>${$D(how("train rail","motorcar cars","ecar ecar","ships efuel"))}`,power:()=>{const M=["الطواحين",MILLS],F=["محطات تحرق",FIRES],C=["كهرباء بلا نار",CLEAN],D=["لساعات بلا رياح ولا شمس",CALM];return `${(plants(...(t<5?[M,F,C,D]:t<12?[F,C,D,M]:[C,F,D,M])))+(cables())}<p class="g-hint">المحطات تُبنى واحدة بعد الأخرى. في عقدها الأول يعمل نصف الجديدة منها، وبعد ذلك كلها.</p>${$D(how("cables power","dc cable","chp net"))}`},ptx:()=>`<p class="g-hint">تصنع Power-to-X الهيدروجين من الكهرباء، والوقود والسماد من الهيدروجين. في عقدها الأول يعمل نصف المحطات الجديدة.</p>${$D(plants(["",PTX]))}${$D(how("storage ccs","plasma efuel"))}`,plasma:()=>`<p class="g-hint">لهب كهربائي يكسر جزيئات لا يكاد شيء آخر يكسرها: نيتروجين الهواء، والميثان، وCO₂. كل CO يوفّر على محطات الوقود هيدروجينًا واحدًا. وبلازما CO₂ اليوم تحتاج لذلك إلى كهرباء أكثر من محلّل كهربائي.</p>${$D(plants(["",TORCH]))}${$D(how("plasma split","pyro pyro","arc arc"))}`,research,grow:growth};
  return`<div class="g-top"><label class="g-sel"><span class="vh">خطة من أجل</span><select data-do="scope" data-f="scope"><option value="-1">الدنمارك كلها</option>${AREA.map((n,i)=>`<option value="${i}"${g.at===i?" selected":""}>${$D(esc(n))}</option>`).join("")}</select></label><button type="button" class="g-b sq" data-do="undo" data-f="undo" aria-label="تراجع" title="تراجع"${g.undo.length?"":" disabled"}>${$D(ic("undo"))}</button><button type="button" class="g-b" data-do="reset" data-f="reset" title="استرجع كل ما خُطط لهذا العقد">امسح</button>${t<=L.LASTREAL?`<button type="button" class="g-b" data-do="real" data-f="real" title="خطّط لهذا العقد كما فعلت الدنمارك الحقيقية">كما فعلت الدنمارك</button>`:""}<button type="button" class="g-b" data-do="ask" data-f="council">${story?"عودة إلى المجلس":"اسأل المجلس"}</button><button type="button" class="g-b" data-do="view" data-v="map" data-f="map">${$D(ic("hand",17))}قطع على الخريطة</button></div>
<div class="g-body">${$D(town())}${$D(advice())}<div class="g-tabs" role="tablist" aria-label="أجزاء الخطة">${TABS.map(([k,n])=>`<button type="button" role="tab" id="tab-${k}" aria-selected="${g.tab===k}" aria-controls="g-tabp" tabindex="${g.tab===k?0:-1}" data-do="tab" data-v="${k}" data-f="tab${k}"${k==="research"&&g.P.pio<0&&E.pioneers(g.S,t).length?' class="dot"':""}>${$D(ic(k))}<span>${$D(n)}</span></button>`).join("")}</div>
<div class="g-tabp" id="g-tabp" role="tabpanel" aria-labelledby="tab-${g.tab}">${$D(bodies[g.tab]())}</div><p class="g-count">نحو ⁨10<sup>${$D(plansCount())}</sup>⁩ خطة مختلفة ممكنة في هذا العقد.</p></div>
<div class="g-foot"><button type="button" class="btn g-play" data-do="play" data-f="play">العب عقد ${$D(year(t))}</button></div>`;
}
export const TABKEYS=TABS.map(x=>x[0]);
// ---------- a visit: while a report is open the page can show the Denmark of an agent in the race, or the real one, in place of the player's
export const whose=w=>w==="real"?g.S.t>18?"الدنمارك بالخيارات الحقيقية":"الدنمارك الحقيقية":w?WHOSE[w]:"دنماركك";
// the players whose Denmark can be visited; ready(w): has this one played the decade?
export const doors=ready=>["","treasurer","engineer","forester",...(g.S.world?[]:["real"])].map(k=>`<button type="button" data-do="see" data-v="${k}" data-f="sm${k}" aria-pressed="${k===g.seen}"${ready(k)?"":" disabled"} aria-label="${whose(k)}" title="${whose(k)}">${$D(F.face(k))}</button>`).join("");
const built=o=>`<div class="g-new"><h3>الجديد في هذه السنوات العشر</h3><div class="g-gist">${gist(o.was,o.x?decodeTurn(o.was,o.x):L.history(o.was),6).map(([i,s])=>`<span>${$D(ic(i,17))}${$D(esc(s))}</span>`).join("")}</div></div>`;
// ---------- the race: three agents play the same decades beside the player, each with its own goal. The flag stands at 0 °C: who has warmed the Earth least is ahead
export function race(end){
  const r=g.race;if(!r)return"";const t=g.S.t-1,own=M.tally(),rows=[{n:end?"دنماركك":"أنت",k:"",deg:g.S.deg,w:g.S.wel/g.S.ref,s:own.n,me:1},...ROLES.map(w=>{const y=r[w].log[t-r.from];return{n:WHO[w][0],k:w,deg:y&&y[0],w:y&&y[1],s:sum(r[w].log.slice(0,t-r.from+1).map(x=>x[2]))}})];
  if(!g.S.world&&g.degs.length>t)rows.push({n:t>17?"الخيارات الحقيقية":"الدنمارك الحقيقية",k:"real",deg:g.degs[t],w:1,s:sum(g.rstars.slice(r.from,t+1))});rows.sort((x,y)=>(x.deg??9)-(y.deg??9));const top=Math.max(...rows.map(x=>x.deg||0))||1,goal=top>1.6?(1-1.5/top).toFixed(3):0;
  return`<section class="g-race"><h3>${end?"السباق":"السباق حتى الآن"}</h3><p class="g-hint">ثلاثة وكلاء ذكاء اصطناعي يلعبون بجانبك، بالقواعد نفسها والمال نفسه. العلَم يقف عند ⁨0 °C⁩: كلما قلّ الاحترار، كان التقدّم أبعد.${goal?" الخط المنقّط يقف عند ⁨1.5 °C⁩.":""} انقر على اسم لتزور تلك الدنمارك.${t>17&&!g.S.world?" الخيارات الحقيقية: ما فعلته الدنمارك حتى عقد 2020، ولا تغيير بعد ذلك.":""}</p>
<ol${goal?` class="g-gl" style="--m:${goal}"`:""}>${rows.map((x,i)=>{const on=x.deg!==undefined,m=!on?"think":i===0?"glad":"calm";return`<li${x.me?' class="me"':""}><div>${x.me?`<b>${$D(x.n)}</b>`:`<button type="button" class="g-rb" data-do="see" data-v="${x.k}" data-f="see${x.k}" aria-pressed="${g.seen===x.k}"${on?"":" disabled"} title="زُر هذه الدنمارك">${$D(x.n)}${$D(ic("eye",17))}</button>`}<span>${on?`<b>⁦${$D(x.deg.toFixed(x.deg<.1?3:2))} °C⁩</b> · ${$D(x.s)} ${$D(M.star(1))}<i class="vh">نجوم</i>`:"قيد التفكير"}</span>${on?`<span>مستوى المعيشة ${$D(pct(x.w,1))}</span>`:""}</div><div class="g-lane" aria-hidden="true"><i data-w="${x.k||"me"}" style="--p:${on?(1-x.deg/top).toFixed(3):0}">${$D(F.stand(x.k,m))}</i></div></li>`}).join("")}</ol>${end&&!g.seen?`<p class="r">${ROLES.map(w=>`<button type="button" class="g-b" data-do="rival" data-v="${w}" data-f="rv${w}">${$D(WATCH[w])}</button>`).join("")}</p>`:""}</section>`;
}
// the figures walk from where they stood in the last report to where they stand now
const stood={};
export function walk(root,calm){for(const e of root.querySelectorAll(".g-lane>i")){const k=e.dataset.w,s=e.style,to=s.getPropertyValue("--p"),from=stood[k];stood[k]=to;if(calm||from===undefined||from===to)continue;s.transition="none";s.setProperty("--p",from);e.offsetWidth;s.transition="";s.setProperty("--p",to);e.classList.add("g-step")}}
export const rest=()=>{for(const k in stood)delete stood[k]};
// ---------- report of a decade
const sources=R=>listing(Object.entries(R.co2).filter(([k,x])=>k!=="net"&&x>.0005).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([k,x])=>`${low(W.GAS[k])} ${mt(x)}`))||/*t*/"لا شيء";
const pic=(n,dark)=>`<picture><source type="image/avif" srcset="../assets/img/game/town${n}${dark?"n":""}.avif"><img src="../assets/img/game/town${n}${dark?"n":""}.webp" alt="" width="1280" height="858" decoding="async"></picture>`;
const voice=(w,ok,text)=>`<li>${$D(F.face(w,ok?"glad":"sad","","fg-big"))}<div><b>${$D(WHO[w][0])}</b><p>${$D(text)}</p></div>${$D(M.star(ok))}</li>`;
// what the stars that were missed ask for
const missed=(c,m)=>`لم يتحقق: ${$D(listing(ROLES.filter(w=>!c[w]).map(w=>listing([low(m[w][0]),m[w][1]])),";"))}.`;
export function report(dark,o){
  const s=o?o.S:g.S,R=s.last,t=R.t,grown=R.area.filter(r=>r.to-r.from>=9.95||r.to>=E.LAST-.05).length,less=R.area.filter(r=>r.asked>r.from+.01&&r.to<r.asked-.05),re=REAL(t),st=check(s,g.path),am=aims(s,g.path),tec=i=>`<button type="button" class="g-lnk" data-do="how" data-v="${H.TEC[TECH[i][0]]}" data-f="new${i}">${$D(W.TECHS[TECH[i][0]])}</button>`,new1=TECH.map((x,i)=>i).filter(i=>TECH[i][2]===t+1&&!s.pio[i]).map(tec),pi=TECH.map((x,i)=>i).filter(i=>TECH[i][1]===t+1&&TECH[i][2]>t+1).map(tec),news=NEWS[t]||[],main=Math.max(...ALL.map(a=>ageOf(s,a)));
  return`<div class="g-body g-rep"><figure class="g-big">${$D(pic(main,dark))}</figure><h2 tabindex="-1" data-f="head">${o?$D(listing([whose(g.seen),dec(t)])):$D(dec(t))}</h2>
${o?"":$D(fresh())}<ul class="g-vo">${$D(voice("engineer",st.engineer,less.length?`${$D(less.length)} من ${$P(A,"بلدة واحدة|بلدتين|# بلدات|# بلدة")} لم تستطع أن تنمو كما خُطط: ${$D(listing([...new Set(less.map(r=>W.NEED[r.stop]))]))}.`:R.area.every(r=>r.to>=E.LAST-.05)?`البلدات الـ 13 كلها تعيش مثل الدنمارك في ${$D(E.LAST)}، آخر سنة فيها بيانات.`:grown===A?"البلدات الـ 13 كلها متقدمة عشر سنوات في الحياة.":`${$D(grown)} من ${$P(A,"بلدة واحدة|بلدتين|# بلدات|# بلدة")} متقدمة عشر سنوات في الحياة.`))}
${$D(voice("forester",st.forester,`غازات الدفيئة: <b>⁨${$D(mt(R.co2.net))} Mt⁩ في السنة</b>${re!==null&&g.seen!=="real"?`، ومع الخيارات الحقيقية ${$D(mt(re))}`:""}. أكبر المصادر: ${$D(sources(R))}.`))}${$D(voice("treasurer",st.treasurer,`الطاقة أخذت <b>${$D(pct(R.share,1))}</b> من الدخل${t<E.BILL.length&&g.seen!=="real"?`، ومع الخيارات الحقيقية ${$D(pct(bill(t),1))}`:""}. مستوى المعيشة يقف عند <b>${$D(am.treasurer[2])}</b>.`))}</ul>${counts(t)&&!o?`<p class="g-won">${$D(M.three(st))}<span><b>${$D(count(st))} من 3 نجوم</b> لهذا العقد${count(st)<3?`. ${$D(missed(st,am,t))}`:""}</span></p>`:""}<ul class="g-facts">${R.co2.stored<-.0005?`<li>ذهب إلى باطن الأرض ⁨${$D(mt(-R.co2.stored))} Mt⁩ من CO₂ في السنة.</li>`:""}${R.power.nuclear>.0005?`<li>المفاعلات أعطت ${$D(pct(R.power.nuclear/Object.entries(R.power).reduce((c,[k,x])=>["cur","miss","exp","imp"].includes(k)?c:c+x,0)))} من الكهرباء المصنوعة في الدنمارك.</li>`:""}${R.power.imp+R.power.exp>.02*R.el?`<li>كهرباء من الخارج: ⁨${$D(sig(R.power.imp,2))} TWh⁩ في السنة، والمباع: ⁨${$D(sig(R.power.exp,2))} TWh⁩.</li>`:""}${R.fuel.efuel>.0005?`<li>الوقود الإلكتروني أعطى ⁨${$D(sig(R.fuel.efuel,2))} TWh⁩ في السنة.</li>`:""}${war(t)?`<li>${$D(war(t))}</li>`:""}</ul>
${o?$D(built(o)):""}${g.watch?"":$D(race(g.phase==="end"))}${news.length&&(!o||g.seen==="real")?`<div class="g-news"><h3>في الدنمارك الحقيقية</h3>${news.map(([x,u])=>`<p>${$D(x)} <a href="${u}" rel="noopener" target="_blank">المصدر</a></p>`).join("")}</div>`:""}
${!o&&(new1.length||pi.length)?`<div class="g-new"><h3>الجديد من ${$D(year(t+1))}</h3>${new1.length?`<p><b>للجميع:</b> ${$D(listing(new1))}.</p>`:""}${pi.length?`<p><b>للروّاد:</b> ${$D(listing(pi))}.</p>`:""}<p><button type="button" class="g-lnk" data-do="tree" data-v="" data-f="tree">افتح شجرة التقنيات</button></p></div>`:""}
${g.watch||o?"":`<button type="button" class="g-lnk" data-do="back" data-f="back">العب هذا العقد من جديد</button>`}</div>
<div class="g-foot">${o?`<button type="button" class="btn g-play" data-do="see" data-v="" data-f="play">عودة إلى دنماركك</button>`:(g.watch?`<button type="button" class="g-b" data-do="over" data-f="over">تولَّ الأمر من هنا</button>`:`<button type="button" class="btn g-play" data-do="next" data-f="play">${g.mode==="story"?`افتح رسالة عقد ${$D(year(t+1))}`:`خطّط لعقد ${$D(year(t+1))}`}</button>`)}</div>`;
}
// ---------- while the ten years pass
export const run=()=>`<div class="g-body g-run"><div class="g-men" aria-hidden="true">${$D(F.builder(0))}${$D(F.stand("foreman","glad"))}${$D(F.builder(1,"glad"))}${$D(F.builder(2))}</div><h2 tabindex="-1" data-f="head">${$D(dec(g.S.t-1))}</h2><p>تمرّ عشر سنوات.</p>${g.was&&g.P?`<div class="g-gist">${gist(g.was,g.P,6).map(([i,x],n)=>`<span style="--n:${n}">${$D(ic(i,17))}${$D(esc(x))}</span>`).join("")}</div>`:""}<i class="g-ln"><i></i></i></div><div class="g-foot"><button type="button" class="g-b g-wide" data-do="skip" data-f="play">تخطَّ</button></div>`;
// ---------- the end
const GOAL=["كل البلدات الـ 13 تبلغ حياة اليوم","مستوى معيشة مثل الدنماركيين الحقيقيين","لا غاز دفيئة متبقٍّ في عقد 2040","أقل من ⁨1.5 °C⁩ لو عاش العالم كله هكذا"];
export function ending(app,dark){
  const r=E.result(g.S),n0=g.turns.findIndex(x=>x[0]!=="~"),hands=Object.keys(g.hand).map(Number).sort((a,b)=>a-b),aided=n0<0?0:g.turns.slice(n0).filter(x=>x[0]==="~").length,lost=n0>0&&g.degs[n0-1]>=1.5,world=g.S.world,best=world?"":n0===0?app.dataset.best:n0===17?app.dataset.late:"",v=[`${$D(r.cities)} من ${$D(A)}`,pct(r.wel,1),`⁨${$D(mt(r.net))} Mt⁩ في السنة`,`⁦${$D(r.deg.toFixed(2))} °C⁩`],story=g.mode==="story"&&!g.shown&&n0===0,clock=g.turns.some(x=>/^~?r/.test(x)),tl=M.tally();
  return`<div class="g-body g-end">${story?`<figure class="g-obj g-wr">${$D(shot("scoop","مغرفة حبوب"))}${$D(F.writer(19))}<figcaption><b>ألما</b><span>الصندوق مفتوح</span><small>رسم توضيحي</small></figcaption></figure><div class="g-txt"><p>${$D(esc(LAST.text(r,g.S)))}</p><p class="g-sig">ألما<span>2050، رسالة متخيَّلة</span></p></div>`:`<figure class="g-big">${$D(pic(green(g.S,E.PEOPLE.reduce((b,p,a)=>p[N-1]>E.PEOPLE[b][N-1]?a:b,0))?6:5,dark))}</figure>`}
<h2 tabindex="-1" data-f="head">الدنمارك،‏ ⁨2050${world?`: ${$D(low(WORLDS[world].name))}`:""}⁩</h2>${g.early1?`<p class="g-warn">هذه اللعبة حُفظت بقواعد الإصدار الأول. لُعبت اختياراتها من جديد بقواعد اليوم، ولذلك تغيّرت أرقامها.</p>`:""}<p class="g-score"><b>⁦${$D(r.deg.toFixed(2))} °C⁩</b><span>${g.shown?"من الاحترار لو عاش العالم كله مثل هذه الدنمارك.":"من الاحترار لو عاش العالم كله مثل دنماركك."} وبخيارات الدنمارك الحقيقية حتى عقد 2020 ومن دون تغيير بعد ذلك: ⁨${$D((world?g.realIn:g.real).toFixed(2))} °C⁩${world?` في هذا العالم، و⁨${$D(g.real.toFixed(2))} °C⁩ في عالمنا`:""}.<i class="g-bst"></i>${best&&!g.shown?` أفضل لعبة للاعبين الحاسوبيين من ${n0?2020:1850}: ⁨${$D(best)} °C⁩.`:""}</span></p>
${n0<0&&hands.length?`<p class="g-warn">${new Set(hands.map(t=>g.hand[t])).size>1?`وكلاء الذكاء الاصطناعي لعبوا هذه اللعبة من ${$D(year(hands[0]))} إلى 2050.`:$D(PLAYED[g.hand[hands[0]]](year(hands[0])))}${hands[0]?" وقبل ذلك هو تاريخ الدنمارك الحقيقية.":""}</p>`:(aided&&!g.shown?`<p class="g-warn">${clock?`أعطيت أوامر في ${$D(N-n0-aided)} من هذه العقود الـ ${$D(N-n0)}. وفي البقية عملت الفِرق وحدها.`:`لعبت بنفسك ${$D(N-n0-aided)} من هذه العقود الـ ${$D(N-n0)}. والبقية لعبها وكيل، أو كما فعلت الدنمارك.`}</p>`:"")}
${tl.of?`<p class="g-won">${$D(M.three({treasurer:1,engineer:1,forester:1}))}<span><b>${$D(tl.n)} من ${$D(tl.of)} نجمة</b> ${g.shown?"في هذه اللعبة":"عن العقود التي لعبتها"}. <button type="button" class="g-lnk" data-do="stars" data-f="stars2">عقدًا بعد عقد</button></span></p>`:""}${g.shown?"":$D(honours())}
<ul class="g-goals">${GOAL.map((x,i)=>`<li class="${r.marks[i]?"yes":"no"}"><b>${r.marks[i]?"تحقّق":(i===3&&lost?"ضاع قبل أن تأتي":"لم يتحقق")}</b> ${$D(x)} <span>${$D(v[i])}</span></li>`).join("")}</ul>
<div class="g-save">${g.shown?"":(aided*2>N-n0?`<p>${clock?"الفِرق عملت وحدها في معظم هذه اللعبة":"وكيل لعب معظم هذه اللعبة"}، ولذلك لا تُحتسب ضمن ألعاب اللاعبين. العب واحدة بنفسك، فتستطيع أن تساعد البحث.</p>`:(g.sent?`<p class="ok">حُفظت. شكرًا: لعبتك الآن جزء من البيانات المفتوحة. تُقرأ خلال يوم.</p>`:`<p><b>أعطِ هذه اللعبة للبحث.</b> تُحفظ اختياراتك فقط، من دون اسم. تُدرَّب نماذج على الألعاب لمعرفة أي الاستراتيجيات تنجح.</p><button type="button" class="btn" data-do="send" data-f="send">احفظ لعبتي</button>`))}</div>
${g.shown?"":$D(race(true))}<section class="g-af g-who"></section><section class="g-af g-trl"></section>
${story?`<section class="g-kin"><h3>أسرة الطاحونة، من 1850 إلى 2050</h3><div aria-hidden="true">${STORY.map((x,t)=>F.kin(t)).join("")}</div><p class="g-hint">عشرون رسالة كتبها ${$P(new Set(STORY.map(x=>x.who)).size,"شخص واحد|شخصان|# أشخاص|# شخصًا")}. الأسرة مختلَقة.</p></section>`:""}<div class="g-charts"></div>
<div class="g-start"><button type="button" class="g-b" data-do="earth" data-f="earth2">${$D(ic("world",18))}الكرة الأرضية لهذه اللعبة</button><button type="button" class="g-b" data-do="control" data-v="" data-f="con2">${$D(ic("power",18))}شغّل أسبوعًا صعبًا منها</button><button type="button" class="g-b" data-do="card" data-f="card">اصنع بطاقة بريدية</button><button type="button" class="g-b" data-do="copy" data-f="copy">انسخ رابطًا لهذه اللعبة</button><button type="button" class="g-b" data-do="board" data-f="board">ضع ألعابي جنبًا إلى جنب</button><button type="button" class="g-b" data-do="worlds" data-f="worlds">جرّب الخطة في عالم آخر</button>${$D(opened("warm","افتح أرقامها، وصولًا إلى الأوراق العلمية"))}<button type="button" class="g-b" data-do="film">شاهدها من 1850</button><a class="g-b" href="game-lessons.html">ماذا تعلّمنا الألعاب</a><button type="button" class="g-b" data-do="again">العب لعبة جديدة</button></div></div>`;
}
// ---------- the chest: all letters so far; the menu
export function chest(){
  const n=Math.min(N,g.S.t+(g.phase==="letter"||g.phase==="council"||g.phase==="plan"?1:0));
  return`<h2 tabindex="-1" data-f="head">صندوق الطاحونة</h2><p>${n?`فيه ${$D(n)} من 20 رسالة.`:"ما زال فارغًا."} انقر على شيء لتقرأ رسالته من جديد.</p><ul class="g-things">${STORY.map((x,t)=>t<n?`<li><button type="button" data-do="read" data-v="${t}" data-f="r${t}"><i class="g-tp">${$D(shot(x.pic,""))}${$D(F.kin(t))}</i><b>${$D(x.thing)}</b><span>${$D(x.who)}، عقد ${$D(year(t))}</span></button></li>`:`<li class="no"><span>عقد ${$D(year(t))}</span></li>`).join("")}</ul>`;
}
export function old(t){
  let s=E.start(g.S.world);for(let i=0;i<t;i++)s=E.step(s,g.read(s,g.turns[i]));const x=letterOf(s,t),o=g.said[t];
  return`<button type="button" class="g-lnk" data-do="chest" data-f="chest2">عودة إلى الصندوق</button>${$D(thing(t,x))}${$D(written(t,s))}${$D(truth(t,s))}<p class="g-ask2"><b>${$D(esc(x.ask))}</b> ${o!==undefined&&o>=0?`اخترتَ: ${$D(low((options(s)[o]||{n:/*t*/"لا شيء"}).n))}.`:""}</p>`;
}
const START=[[0,1850],[5,1900],[10,1950],[14,1990],[17,2020]];
// the eight figures that a player can be
export const figures=()=>Array.from({length:F.YOURS},(_,n)=>`<button type="button" role="radio" aria-checked="${n===F.mine()}" tabindex="${n===F.mine()?0:-1}" data-do="figure" data-v="${n}" data-f="fg${n}" aria-label="الشخصية ${$D(n+1)} من ${$D(F.YOURS)}"><i class="g-face you">${$D(F.tiny(n))}</i></button>`).join("");
export const loud=()=>`${ic(sound.on?"loud":"mute",18)}${sound.on?"الصوت يعمل":"الصوت متوقف"}`;
export const menu=(still,high,city)=>`<h2 tabindex="-1" data-f="head">القائمة</h2><div class="g-start"><div class="g-ysel">${$D(F.whole("","calm"))}<div><h3 id="g-ys">شخصيتك</h3><div class="g-yous" role="radiogroup" aria-labelledby="g-ys">${$D(figures())}</div></div></div>
${sound.can?`<button type="button" class="g-b g-snd" data-do="sound" data-f="snd">${$D(loud())}</button>`:""}
${city?`<button type="button" class="g-b" data-do="lv" data-v="cities">وسّع البلدات</button>`:""}
${still||high===undefined?"":`<button type="button" class="g-b" data-do="graphics" data-f="quality" aria-pressed="${high}" title="بدّل بين الظلال الكاملة والانعكاسات وتفاصيل السطوح أو عرض ثلاثي الأبعاد أخف">رسوم ثلاثية الأبعاد · ‏${high?"تفاصيل عالية":"الأداء"}</button>`}
<button type="button" class="g-b" data-do="medals" data-f="medals3">${$D(ic("medal",18))}ميدالياتك: ${$D(owned())} من ${$D(KEYS.length)}</button>
<button type="button" class="g-b" data-do="missions" data-f="mmis">المهمات، وخمسة أسئلة من العلم</button>
<button type="button" class="g-b" data-do="lab" data-v="" data-f="mlab">المختبر: ثلاث عشرة تجربة بيديك</button>
<button type="button" class="g-b" data-do="control" data-v="" data-f="mcon">غرفة التحكم: شغّل أسبوعًا صعبًا للدنمارك</button>
<button type="button" class="g-b" data-do="earth" data-f="mear">الكرة الأرضية لدنماركك، والبحر على الخريطة</button>
<button type="button" class="g-b" data-do="live" data-v="0">لعبة جديدة في الزمن الحقيقي من 1850</button>
<button type="button" class="g-b" data-do="mode" data-v="${g.mode==="story"?"engineer":"story"}"${g.phase==="end"||g.mode==="live"?" hidden":""}>${g.mode==="story"?"تابِع في وضع المهندس: كل عناصر التحكم، بلا رسائل":"تابِع في وضع القصة: رسالة وثلاث خطط في كل عقد"}</button>
<button type="button" class="g-b" data-do="story">قصة جديدة من 1850</button><button type="button" class="g-b" data-do="worlds">لعبة جديدة في واحد من أربعة عشر عالمًا</button><h3>لعبة جديدة في وضع المهندس</h3><div class="r">${START.map(([t,y])=>`<button type="button" class="g-b" data-do="start" data-v="${t}">${$D(y)}</button>`).join("")}</div><p class="g-hint">البداية المتأخرة تستلم الدنمارك الحقيقية لتلك السنة. من 2020 تكون اللعبة قصيرة، ثلاثة عقود، لكن الماضي يُحتسب: الهدف الأخير يكون بعيد المنال عندئذ.</p>
<h3>تفرّج من 1850 إلى 2050</h3><div class="r duo"><button type="button" class="g-b" data-do="watch">الدنمارك الحقيقية</button>${["treasurer","engineer","forester"].map(w=>`<button type="button" class="g-b" data-do="demo" data-v="${w}">${$D(WHO[w][0])}</button>`).join("")}</div><p class="g-hint">شاهد كيف جرى الأمر فعلًا، أو كيف يلعب وكيل ذكاء اصطناعي. يمكنك تولّي الأمر في أي وقت.</p>
<button type="button" class="g-b" data-do="board">ألعابي جنبًا إلى جنب</button><button type="button" class="g-b" data-do="tree" data-v="">شجرة التقنيات</button><button type="button" class="g-b" data-do="how" data-v="">كتاب التقنيات</button><button type="button" class="g-b" data-do="desk" data-v="">مكتب المهندس: ثماني تجارب</button><a class="g-b" href="game-theory.html" target="_blank" rel="noopener">النظرية وراء اللعبة</a><button type="button" class="g-b" data-do="still">${still?"استعمل الخريطة الحية ثلاثية الأبعاد":"استعمل خريطة ساكنة، للأجهزة البطيئة"}</button></div>`;
// ---------- the medals: what is new after a decade, what a game has won, and the cabinet with all of them
export const owned=()=>Object.keys(cabinet()).length;
const medal=k=>{const i=KEYS.indexOf(k);return`<i class="g-mdl" style="--i:${i%5};--j:${Math.floor(i/5)}"></i>`},named=k=>MEDALS[KEYS.indexOf(k)];
export const won1=k=>`${$D(medal(k))}<span><b>ميدالية جديدة: ${$D(named(k)[2])}.</b> ${$D(named(k)[3])}</span>`;
const fresh=()=>g.fresh.length?`<div class="g-mwon">${g.fresh.map((k,n)=>`<p style="--n:${n}">${$D(medal(k))}<span><b>ميدالية جديدة: ${$D(named(k)[2])}</b>${$D(named(k)[3])}</span></p>`).join("")}<button type="button" class="g-lnk" data-do="medals" data-f="medals">خزانة عرضك: ${$D(owned())} من ${$D(KEYS.length)}</button></div>`:"";
export const honours=()=>{const l=KEYS.filter(k=>g.won[k]!==undefined);return`<section class="g-mrow"><h3>${l.length?(l.length===1?"ميدالية واحدة في هذه اللعبة":`${$P(l.length,"ميدالية واحدة في هذه اللعبة|ميداليتان في هذه اللعبة|# ميداليات في هذه اللعبة|# ميدالية في هذه اللعبة")}`):"لا ميدالية في هذه اللعبة"}</h3>${l.length?`<ul>${l.map((k,n)=>`<li style="--n:${n}"${g.fresh.includes(k)?' class="new"':""}>${$D(medal(k))}<b>${$D(named(k)[2])}</b>${g.fresh.includes(k)?"<span>جديدة</span>":""}</li>`).join("")}</ul>`:""}<button type="button" class="g-lnk" data-do="medals" data-f="medals">خزانة عرضك: ${$D(owned())} من ${$D(KEYS.length)}</button></section>`};
export function medals(){
  const c=cabinet(),n=owned(),b=before(g.rfacts);
  return`<h2 tabindex="-1" data-f="head">${n?`${$D(n)} من ${$P(KEYS.length,"ميدالية واحدة|ميداليتين|# ميداليات|# ميدالية")}`:`${$P(KEYS.length,"ميدالية واحدة للفوز بها|ميداليتان للفوز بهما|# ميداليات للفوز بها|# ميدالية للفوز بها")}`}</h2><p>للعقود التي تخطط لها بنفسك، وللألعاب التي تلعب فيها نصف العقود على الأقل. خزانة العرض تبقى في هذا المتصفح.</p><div class="g-mds">${["bronze","silver","gold"].map(m=>`<h3>${$D(TIER[m])}</h3><ul>${MEDALS.filter(x=>x[1]===m).map(([k,,name,rule])=>{const x=c[k];return`<li${x?"":' class="no"'}>${$D(medal(k))}<b>${$D(name)}</b><span>${$D(rule)}</span><em>${x?(FINAL.includes(k)?`رُبحت في لعبة انتهت عند ⁨${$D((+x[1]).toFixed(2))} °C⁩`:`رُبحت في عقد ${$D(year(x[0]))}`):"لم تُربح بعد"}</em></li>`}).join("")}</ul>`).join("")}</div><p class="g-hint">الميداليات قاعدة من هذه الصفحة؛ لا تغيّر أي رقم في اللعبة. “أبكر مما في الدنمارك الحقيقية” تعني أبكر مما في هذه اللعبة بالخيارات الحقيقية: كابلات بين كل البلدات في عقد ${$D(year(b.net))}، ونصف الكهرباء من الرياح في عقد ${$D(year(b.wind))}، وكل البلدات عند حياة عام 2024 في عقد ${$D(year(b.towns))}.</p>`;
}
// ---------- the stars: what they are, and which the player has
export function stars(){
  const tl=M.tally(),l=g.stars.map((c,t)=>[t,c]).filter(([t])=>counts(t)),say={treasurer:"مستوى المعيشة 99% على الأقل من مستوى الدنماركيين الحقيقيين منذ 1850.",engineer:"البلدات الـ 13 كلها تعيش بقدر ما يسمح به زمنها.",forester:"غاز دفيئة أقل من الدنمارك الحقيقية في العقد نفسه. ثم كما يطلب قانون المناخ: في عقد 2020 أقل بـ 70% مما في عقد 1990، وفي عقد 2030 نصف ذلك، وفي عقد 2040 لا يتبقى شيء."};
  return`<h2 tabindex="-1" data-f="head">${tl.of?`${$D(tl.n)} من ${$D(tl.of)} نجمة`:"ثلاث نجوم في كل عقد"}</h2><p>كل واحد من المستشارين الثلاثة يعطي نجمة عن عقد يتحقق فيه هدفه.</p><ul class="g-vo">${ROLES.map(w=>`<li>${$D(F.face(w,"calm","","fg-big"))}<div><b>${$D(WHO[w][0])}</b><p>${$D(say[w])}</p></div></li>`).join("")}</ul><p class="g-hint">النجوم قاعدة من هذه الصفحة؛ لا تغيّر أي رقم في اللعبة. قانون المناخ الدنماركي يطلب أقل بـ 70% في 2030 مما في 1990، وألّا يخرج أكثر مما يدخل بحلول 2050. <a href="${LAWS}" rel="noopener" target="_blank">المصدر</a></p>${l.length?`<table class="g-stt"><thead><tr><th scope="col">العقد</th>${ROLES.map(w=>`<th scope="col">${$D(WHO[w][0])}</th>`).join("")}</tr></thead><tbody>${l.map(([t,c])=>`<tr><th scope="row">عقد ${$D(year(t))}</th>${ROLES.map(w=>`<td>${$D(M.star(c[w]))}<i class="vh">${c[w]?"نجمة":"لا نجمة"}</i></td>`).join("")}</tr>`).join("")}</tbody></table>`:""}`;
}
/* made by a program from /assets/js/game/views.js, sha256 e5c71195b76c0f61 */
