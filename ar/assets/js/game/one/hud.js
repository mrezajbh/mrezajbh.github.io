import{$D,$P}from"../../i18n.js";// One Denmark: what always stays on the screen: top bar, race of the four companies, CO2 account, message line, dock; in level 2 also the strip of the three crowns and the tab of the laboratory.
// hud(P) builds it once; draw() brings it up to date and touches only what has changed. P is the play object of main.js.
import * as R from "./rules.js";
import * as C from "./council.js";
import * as G from "./game.js";
import * as M from "./mol.js";
import {emblem,ic,num,plus,pct,el,still,good} from "./kit.js";
import {CO,KINDS,SAY} from "./cards.js";
import * as T2 from "./cards-mol.js";

export const town=r=>R.NAMES[r];
// name and line of a kind of either level
export const kind=k=>KINDS[k]||T2.KINDS2[k]||{name:k,line:""};
// million euros in the smallest space; thousands of millions from ten thousand on
// in a page that reads from right to left a sign needs a mark, or it is drawn behind its number
export const lr=()=>document.documentElement.dir==="rtl"?"\u200e":"";
// between the parts of a list, and between a value and the value that it turns into
export const sep=()=>document.documentElement.lang==="ar"?"\u060c ":", ",to=()=>document.documentElement.dir==="rtl"?"\u2190":"\u2192";
export const cash=x=>(x<0?lr():"")+(Math.abs(x)>=1e4?`${$D(num(x/1000,3))} مليار`:num(x,2));
export const cashPlus=x=>(x>0?lr()+"+":"")+cash(x);
export const share=x=>x>0&&x<.01?"<1%":pct(x);
// who leads a region: the largest share, from an eighth of the homes on; -1: nobody
export const leader=(S,r)=>{let b=-1;for(let c=0;c<R.NC;c++)if(S.h[c][r]>=.125&&(b<0||S.h[c][r]>S.h[b][r]))b=c;return b};
// the next special matter: {y, type, n (years from now)}
export const matters=(S,n=9)=>{const A=C.agenda(S);return Object.keys(A).map(Number).filter(y=>y>S.y||y===S.y&&!S.done["m"+y]).slice(0,n).map(y=>({y,type:A[y],n:y-S.y}))};
export const MARK={draft:"research",lot:"gavel",law:"bill",week:"crown",race:"flask",tender:"drop"};
const LONG={draft:n=>n>1?`<small>اختراعات بعد ${$P(n,"سنة|سنتين|# سنوات|# سنة")}</small>`:`<small>اختراعات في السنة القادمة</small>`,lot:n=>n>1?`<small>مزاد بعد ${$P(n,"سنة|سنتين|# سنوات|# سنة")}</small>`:`<small>مزاد في السنة القادمة</small>`,
  law:n=>n>1?`<small>قانون بعد ${$P(n,"سنة|سنتين|# سنوات|# سنة")}</small>`:`<small>قانون في السنة القادمة</small>`,week:n=>n>1?`<small>أصعب أسبوع بعد ${$P(n,"سنة|سنتين|# سنوات|# سنة")}</small>`:`<small>أصعب أسبوع في السنة القادمة</small>`,
  race:n=>n>1?`<small>مسابقة بعد ${$P(n,"سنة|سنتين|# سنوات|# سنة")}</small>`:`<small>مسابقة في السنة القادمة</small>`,tender:n=>n>1?`<small>دعم الوقود بعد ${$P(n,"سنة|سنتين|# سنوات|# سنة")}</small>`:`<small>دعم الوقود في السنة القادمة</small>`};
const SHORT={draft:y=>`<small>اختراعات في ${$D(y)}</small>`,lot:y=>`<small>مزاد في ${$D(y)}</small>`,law:y=>`<small>قانون في ${$D(y)}</small>`,week:y=>`<small>تيجان في ${$D(y)}</small>`,race:y=>`<small>مسابقة في ${$D(y)}</small>`,tender:y=>`<small>دعم الوقود في ${$D(y)}</small>`};
// level 2: the three crowns. lead: nobody yet, the player, somebody else (n: who, p: how far the player is on the way to that)
const CROWNS={energy:{none:`<span class="vh">الطاقة: لا متصدّر بعد.</span>`,me:`<span class="vh">الطاقة: أنت المتصدّر.</span>`,other:(n,p)=>`<span class="vh">الطاقة: شركة ${$D(n)} تتصدّر. ولديك ${$D(p)} من ذلك.</span>`,near:n=>`<span class="vh">الطاقة: شركة ${$D(n)} تتصدّر. وأنت خلفها مباشرة.</span>`,name:`<em aria-hidden="true">الطاقة</em>`},
  tech:{none:`<span class="vh">التقنية: لا متصدّر بعد.</span>`,me:`<span class="vh">التقنية: أنت المتصدّر.</span>`,other:(n,p)=>`<span class="vh">التقنية: شركة ${$D(n)} تتصدّر. ولديك ${$D(p)} من ذلك.</span>`,near:n=>`<span class="vh">التقنية: شركة ${$D(n)} تتصدّر. وأنت خلفها مباشرة.</span>`,name:`<em aria-hidden="true">التقنية</em>`},
  goods:{none:`<span class="vh">الازدهار: لا متصدّر بعد.</span>`,me:`<span class="vh">الازدهار: أنت المتصدّر.</span>`,other:(n,p)=>`<span class="vh">الازدهار: شركة ${$D(n)} تتصدّر. ولديك ${$D(p)} من ذلك.</span>`,near:n=>`<span class="vh">الازدهار: شركة ${$D(n)} تتصدّر. وأنت خلفها مباشرة.</span>`,name:`<em aria-hidden="true">الازدهار</em>`}};
const put=(e,html)=>{if(e.__h!==html){e.__h=html;e.innerHTML=$D(html)}},attr=(e,k,v)=>{if(e.getAttribute(k)!==v)e.setAttribute(k,v)};
const RING='<svg class="o1-ring" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27.500" pathLength="1"/></svg>';

export function hud(P){
  const root=document.getElementById("o1");
  const top=el(`<header class="o1-top">
    <button type="button" class="o1-year" data-to="goals"><span class="vh">الأهداف. نحن في سنة</span><b></b><span class="o1-nl"></span><span class="o1-ns"></span><span class="o1-ni"></span></button>
    <button type="button" class="o1-chip o1-cm" data-to="money"></button><button type="button" class="o1-chip o1-cp" data-to="power"></button><button type="button" class="o1-chip o1-ct" data-to="trust"></button>
    <button type="button" class="o1-i o1-mb" data-to="menu" aria-label="القائمة">${$D(ic("menu",22))}</button></header>`);
  const race=el(`<div class="o1-race" role="group" aria-label="سباق الشركات الأربع"></div>`),chips=[0,1,2,3].map(c=>{const b=el(`<button type="button" class="o1-rc" data-to="race" data-co="${c}"></button>`);race.append($D(b));return b});
  const co2=el(`<div class="o1-co2"><i></i><span class="vh"></span></div>`);race.append($D(co2));
  const board=el(`<section class="o1-board" aria-label="اللوحة"></section>`);
  const over=el(`<div class="o1-over"><button type="button" class="o1-acc" data-to="co2"></button></div>`);
  const line=el(`<div class="o1-line" hidden><button type="button" class="o1-msg"></button><button type="button" class="o1-act" hidden></button></div>`),live=el(`<p class="vh" aria-live="polite"></p>`),talk=el(`<button type="button" class="o1-talk" data-to="race" hidden></button>`);
  const dock=el(`<footer class="o1-dock"><div class="o1-crews" role="group" aria-label="فِرق البناء لديك"></div><button type="button" class="o1-speed"></button><button type="button" class="o1-run">${$D(RING)}<span></span></button>
    <nav class="o1-tabs" aria-label="الأوامر"><button type="button" data-to="build">${$D(ic("crew",24))}<span>ابنِ</span></button><button type="button" data-to="price">${$D(ic("tag",24))}<span>السعر</span></button><button type="button" data-to="lab" hidden>${$D(ic("flask",24))}<span>المختبر</span></button><button type="button" data-to="race">${$D(ic("race",24))}<span>الشركات</span></button><button type="button" data-to="goals">${$D(ic("crown",24))}<span>الأهداف</span></button></nav></footer>`);
  const three=el(`<div class="o1-three" role="group" aria-label="التيجان الثلاثة" hidden></div>`),lab=dock.querySelector('[data-to="lab"]');
  root.replaceChildren($D(top),$D(race),$D(board),$D(over),$D(dock));over.prepend($D(three));over.append($D(line),$D(live),$D(talk));
  const [year,cm,cp,ct]=[".o1-year",".o1-cm",".o1-cp",".o1-ct"].map(q=>top.querySelector(q)),crews=dock.querySelector(".o1-crews"),run=dock.querySelector(".o1-run"),speed=dock.querySelector(".o1-speed"),ring=run.querySelector("circle"),acc=over.querySelector(".o1-acc");

  // ---------- numbers. after: {money, cover, trust} while an order is being looked at
  // money and trust alone: after the hardest week they change before the crowns are given
  function purse(after){
    const S=P.S,o=S.co[P.me],a=P.now&&P.now.acc[P.me],mo=after&&after.money!==undefined?after.money:o.money,tr=after&&after.trust!==undefined?after.trust:o.trust,diff=after&&after.money!==undefined?after.money-o.money:a?a.profit:0;
    put(cm,`<span class="vh">المال بملايين اليورو، والتغيّر هذه السنة</span><b>${$D(ic("money",16))}${$D(cash(mo))}</b><small class="${diff<0?"o1-down":""}">${$D(cashPlus(diff))}</small>`);cm.classList.toggle("bad",mo<-.75*R.credit(S,P.me));cm.classList.toggle("next",!!after&&after.money!==undefined);if(S.mol){const n=cash(mo).length;cm.classList.toggle("long",n>4);cm.classList.toggle("wide",n>5)}
    put(ct,`<b>${$D(ic("hand",16))}${$D(Math.round(tr))}</b><small>ثقة</small>`);ct.classList.toggle("bad",tr<20);ct.classList.toggle("next",!!after&&after.trust!==undefined&&Math.round(after.trust)!==Math.round(o.trust))}
  function draw(after){
    const S=P.S,a=P.now&&P.now.acc[P.me],m=matters(S,1)[0];
    const Y=[...year.children].slice(1);put(Y[0],String(S.y));
    if(m){put(Y[1],LONG[m.type](m.n));put(Y[2],SHORT[m.type](m.y));put(Y[3],`${$D(ic(MARK[m.type],15))}<small>${$D(m.y)}</small>`)}else for(const i of[1,2,3])put(Y[i],"");
    purse(after);const co=after&&after.cover!==undefined?after.cover:a?a.cover:2,none=!a||a.need<=0;
    const off=Math.round(100*(co-1)),low=!none&&co<.995;
    put(cp,none&&!after?`<span class="vh">الكهرباء</span><b>${$D(ic("power",16))}0</b><small>المنازل</small>`:low?`<span class="vh">الكهرباء في أصعب مساء</span><b>${$D(ic("power",16))}${$D(Math.max(1,-off))}%</b><small>نقص</small>`:`<span class="vh">الكهرباء في أصعب مساء</span><b>${$D(ic("power",16))}${off>=300?"300":$D(Math.max(0,off))}%</b><small>فائض</small>`);cp.classList.toggle("bad",low);cp.classList.toggle("long",off>=100);cp.classList.toggle("next",!!after&&after.cover!==undefined);
    G.table(S).forEach((t,i)=>{const b=chips[t.c],q=S.co[t.c],h=share(t.homes);b.style.setProperty("--i",i);b.classList.toggle("me",t.c===P.me);b.classList.toggle("lead",i===0);
      put(b,`<span class="o1-re">${$D(emblem(q,24))}</span><em>${$D(CO[q.style].short)}</em><span>${t.c===P.me?`<span class="vh">أنت، المركز ${$D(i+1)}، النقاط</span>`:`<span class="vh">${$D(CO[q.style].name)}، المركز ${$D(i+1)}، النقاط</span>`}<b>${$D(ic("crown",15))}${$D(t.points)}</b><span class="vh">المنازل</span><small>${$D(h)}</small></span>`);});
    const u=S.used/R.limit(S);co2.firstChild.style.width=Math.min(100,100*u)+"%";co2.dataset.lv=acc.dataset.lv=u>=.85?"bad":u>=.6?"warn":"";put(co2.lastChild,`<span>رصيد CO2 المشترك: استُهلك ${$D(Math.round(S.used))} من أصل ${$D(num(R.limit(S)))} مليون طن</span>`);
    put(acc,S.used<.5?`<span>رصيد CO2: كامل</span>`:`<span>رصيد CO2: استُهلك ${$D(pct(u))}</span>`);
    const two=!!S.mol;attr(root,"data-level",two?"2":"1");if(three.hidden===two)three.hidden=lab.hidden=!two;if(two){crowns();dot()}
    slots();mode()}
  // ---------- level 2: the race for each of the three crowns. At the end of a track stands who would get the crown today; the bar is how far the player is. A small sign on the crown: who has it, and cannot win it next time
  let cells=null;function crowns(){const S=P.S,me=P.me,a=M.standing(S);if(!cells)cells=["energy","tech","goods"].map(k=>{const e=el(`<button type="button" data-to="goals" data-k="${k}"></button>`);three.append($D(e));return[k,e]});for(const[k,e]of cells){const n=a.next[k],h=a.held[k],w=CROWNS[k],v=a[me][k],top=n>=0?a[n][k]:0,p=n<0||top<=0?0:Math.min(1,v/top);
      // while the player leads, the next one behind is shown on the track
      let b=-1;if(n===me)for(let c=0;c<R.NC;c++)if(c!==me&&a[c][k]>0&&(b<0||a[c][k]>a[b][k]))b=c;const q=b>=0?Math.min(1,a[b][k]/top):0;
      attr(e,"class",`o1-t3c${n===me?" me":n<0?" none":""}${h===me?" mine":""}`);put(e,`${$D(good(k,30))}${h>=0?`<i class="o1-has">${$D(emblem(S.co[h],11))}</i>`:""}<span class="o1-tk">${$D(w.name)}<span class="o1-bar"><i style="width:${n<0?0:Math.max(4,Math.round(100*p))}%"></i>${b>=0?`<u style="inset-inline-start:min(${Math.round(100*q)}%,100% - 7px)">${$D(emblem(S.co[b],12))}</u>`:""}</span></span>${n<0?`<i class="o1-end"></i>`:`<i class="o1-end">${$D(emblem(S.co[n],17))}</i>`}${n<0?$D(w.none):(n===me?$D(w.me):(p>=.995?$D(w.near(CO[S.co[n].style].name)):$D(w.other(CO[S.co[n].style].name,pct(p)))))}`)}}
  // a dot at the laboratory: something new stands in the lab book (its file is fetched when a game of level 2 is drawn for the first time)
  let news=null,asked=false;const dot=()=>{if(!asked){asked=true;import("./book-view.js").then(m=>{news=m.fresh;P.S&&P.S.mol&&dot()},()=>{})}let on=false;try{on=!!(news&&news(P.S))}catch{}lab.classList.toggle("dot",on);const v=lab.querySelector(".vh");if(on&&!v)lab.append(el(`<span class="vh">شيء جديد</span>`));else if(!on&&v)v.remove()},read=()=>{setTimeout(dot,500)};
  // ---------- crews and orders in line
  function slots(){const S=P.S,o=S.co[P.me],w=S.works.filter(x=>x.c===P.me),n=Math.max(R.crews(S.y,o),w.length),l=[];
    for(let i=0;i<n;i++){const x=w[i];if(!x){l.push(`<button type="button" class="o1-slot free" data-to="build" aria-label="فريق متاح: ابنِ شيئًا">${$D(ic("plus",22))}</button>`);continue}
      const p=Math.min(1,(S.y-x.y0)/Math.max(1,x.ready-x.y0)),name=x.what==="line"?`<span class="vh">خط كهرباء، يكتمل البناء في</span>`:`<span class="vh">${$D(kind(x.k).name)} في ${$D(town(x.r))}، يكتمل البناء في</span>`;
      l.push(`<button type="button" class="o1-slot" data-r="${x.r}" style="--p:${p.toFixed(3)}">${$D(RING)}${$D(name)}${$D(ic(x.what==="line"?"mast":x.k,24))}<small>${$D(x.ready)}</small></button>`)}
    o.queue.forEach((q,i)=>l.push(`<button type="button" class="o1-slot wait" data-q="${i}">${q.l!==undefined?`<span class="vh">خط كهرباء في الانتظار</span>`:`<span class="vh">${$D(kind(q.k).name)} في الانتظار</span>`}${$D(ic(q.l!==undefined?"mast":q.k,22))}<small>${$D(i+1)}</small></button>`));
    put(crews,l.join(""))}
  function mode(){root.classList.toggle("done",!!P.done);run.classList.toggle("on",P.run);put(run.querySelector("span"),ic(P.done?"flag":P.run?"pause":"play",28)+(P.done?`<span class="vh">أظهر النتيجة</span>`:P.run?`<span class="vh">أوقف السنوات</span>`:`<span class="vh">دع السنوات تسير</span>`));attr(run,"aria-pressed",String(P.run));put(speed,`<span class="vh">السرعة</span><b>⁦${$D(P.speed)}x⁩</b>`)}
  const turn=x=>{ring.style.strokeDashoffset=String(1-x)};turn(0);

  // ---------- the message line: one message at a time. m: {who (company), icon, html, r (region) or go (a sheet), act:{html,fn}, p (weight 0 to 3), ms (then the act goes away)}
  let now=null,t0=0,wait=[],timer=0,gone=0;
  const HOLD=2600;
  function show(m){now=m;t0=performance.now();clearTimeout(timer);clearTimeout(gone);const s=line.querySelector(".o1-msg"),b=line.querySelector(".o1-act");line.hidden=!m;if(!m)return;
    s.innerHTML=`${m.who!==undefined?emblem(P.S.co[m.who],20):m.icon?ic(m.icon,20):""}${m.html}`;s.classList.toggle("bad",!!m.bad);b.hidden=!m.act;if(m.act)b.innerHTML=$D(m.act.html);live.textContent=$D(s.textContent);
    line.classList.remove("in");void line.offsetWidth;line.classList.add("in");
    if(m.act&&m.ms)gone=setTimeout(()=>{if(now===m){m.act=null;b.hidden=true}},m.ms);
    timer=setTimeout(next,m.act?m.ms||HOLD:HOLD)}
  // level 2: what waited for more than two years is no news any more
  const old=()=>{if(P.S&&P.S.mol)wait=wait.filter(m=>m.id==="teach"||m.y===undefined||P.S.y-m.y<3)};
  function next(){old();if(wait.length)show(wait.shift());else if(now&&now.p<=0)idle()}
  const young=()=>now&&!now.idle&&performance.now()-t0<(now.act?now.ms||HOLD:HOLD);
  function say(m){m.p??=1;m.y=P.S&&P.S.y;if(m.id)wait=wait.filter(x=>x.id!==m.id);if(!young()||m.p>now.p||m.id&&m.id===now.id)return show(m);wait.push(m);wait.sort((a,b)=>b.p-a.p);wait.length=Math.min(wait.length,3)}
  // nothing new: what the company needs most, or nothing at all
  function idle(){if(young())return;const a=P.advice&&P.advice();if(a){a.idle=1;a.p=0;if(now&&now.idle&&now.html===a.html)return;show(a)}else show(null)}
  const clear=()=>{wait=[];show(null)},forget=id=>{wait=wait.filter(m=>m.id!==id);old();if(now&&now.id===id){now=null;wait.length?show(wait.shift()):idle()}};
  line.querySelector(".o1-msg").addEventListener("click",()=>{if(!now)return;if(now.r!==undefined)P.go("region",now.r);else if(now.go)P.go(now.go,now.x)});
  line.querySelector(".o1-act").addEventListener("click",()=>{const m=now;if(m&&m.act){const f=m.act.fn;m.act=null;show(null);f()}});

  // ---------- a rival says something: the face, the words and a small arrow to its place in the race. k: the moment (cards.js, SAY)
  let hush=0;
  function speak(c,k){const S=P.S,q=S.co[c],l=SAY[q.style]?.[k]||T2.SAY2?.[q.style]?.[k];if(!l||!l.length||P.busy)return false;const t=l[(S.seed+S.y+c)%l.length],chip=chips[c].getBoundingClientRect(),b=over.getBoundingClientRect();clearTimeout(hush);
    talk.innerHTML=`<img src="../assets/img/game/cast/who-${q.style}.webp" alt="" width="58" height="66"><span><b>${$D(CO[q.style].name)}</b><q>${$D(t)}</q></span>`;talk.style.setProperty("--c",`var(--o1-${q.style})`);talk.hidden=false;const w=talk.offsetWidth,x=chip.left+chip.width/2-b.left,s=Math.max(8,Math.min(b.width-w-8,x-w/2));talk.style.left=s+"px";talk.style.setProperty("--x",Math.max(18,Math.min(w-18,x-s))+"px");
    talk.classList.remove("in");void talk.offsetWidth;talk.classList.add("in");live.textContent=$D(talk.textContent);hush=setTimeout(()=>{talk.hidden=true},Math.max(3600,1600+55*t.length));return true}
  const silence=()=>{clearTimeout(hush);talk.hidden=true};

  // ---------- small movements that answer an order: the piece flies into its slot, the money leaves its chip
  function fly(icon,from,to){if(still()||!from)return;const t=[...dock.querySelectorAll(to)].at(-1);if(!t||!t.animate)return;t.scrollIntoView({block:"nearest",inline:"nearest"});const b=t.getBoundingClientRect(),e=el(`<span class="o1-fly" aria-hidden="true">${$D(icon)}</span>`),x=r=>`translate(${(r.left+r.width/2-26).toFixed(0)}px,${(r.top+r.height/2-26).toFixed(0)}px)`;root.append($D(e));t.style.opacity=0;
    e.animate([{transform:x(from)+" scale(1.500)",opacity:.3},{transform:x(from)+" scale(1.500)",opacity:1,offset:.12},{transform:x(b)+" scale(1)",opacity:1}],{duration:380,easing:"cubic-bezier(.4,.1,.3,1)"}).finished.catch(()=>{}).then(()=>{e.remove();t.style.opacity="";t.animate([{transform:"scale(1.140)"},{transform:"none"}],{duration:160,easing:"ease-out"})})}
  function float(text,good){if(still())return;const b=cm.getBoundingClientRect(),e=el(`<span class="o1-float ${good?"o1-up":"o1-down"}" aria-hidden="true">${$D(text)}</span>`);root.append($D(e));e.style.left=b.left+"px";e.style.top=b.bottom+"px";e.style.minWidth=b.width+"px";e.animate([{transform:"translateY(-10px)",opacity:0},{transform:"none",opacity:1,offset:.2},{transform:"translateY(4px)",opacity:1,offset:.75},{transform:"translateY(10px)",opacity:0}],{duration:1100,easing:"ease-out"}).finished.catch(()=>{}).then(()=>e.remove())}

  // ---------- taps
  root.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!b.isConnected||b.closest(".o1-sheet"))return;      // (a button that its sheet has redrawn meanwhile stands nowhere)
    if(b===run)return P.toggle();if(b===speed)return P.faster();
    if(b.dataset.r!==undefined)return P.go("region",+b.dataset.r);if(b.dataset.q!==undefined)return P.go("line",+b.dataset.q);
    if(b.dataset.to)P.go(b.dataset.to,b.dataset.co!==undefined?+b.dataset.co:b.dataset.k)});
  return{root,top,race,board,over,dock,run,line,three,read,draw,purse,slots,mode,turn,say,clear,forget,idle,fly,float,speak,silence,get now(){return now}}}
/* made by a program from /assets/js/game/one/hud.js, sha256 f7b64af3853bddfe */
