// The main game: the hardest week on the page. First a window: what comes, what may happen, and a reserve. Then the week itself above the living map: 56 steps of three hours with the real light, wind and use of power of that week, four lamps, one line that
// says what happens and why, and two orders for the player. Then a window: who sat in the dark, what it cost, and what would have helped. All numbers come from week.js; every "what if" is that week, reckoned once more with one thing changed.
import {RULE,WHO} from "./rules.js";
import * as WK from "./week.js";
import * as E from "../engine.js";
import * as W from "../names.js";
import {ic} from "../icons.js";
import {face} from "../cast.js";
import {esc,pct,plus,sig} from "../fmt.js";
import {listing} from "../join.js";
import {light} from "../week.js";
import {dates,weekday} from "../one/days.js";
import * as Y from "./say.js";
import {sum} from "./market.js";
import {token,pic,eur,sized} from "./hud.js";
const CO=[0,1,2,3],R=RULE.week,{STEPS,DAY,HOURS}=WK,f1=v=>Math.round(v*10)/10;
// homes that sit in the dark for less than this part of the week (five minutes) count as lit, in the rules and here
const lit=d=>d<R.lit,name=h=>esc(W.PLANT[E.KINDS[h.k]][1]);
// ---------- the week as a drawing: the need of the player's homes (white line), what the own stations give (orange), what is missing (hatched). One axis; the words stand in the key above it and in the sentences below it
export function graph({w,h,q,need,have,more=null,low=null,run=false}){
  const B=17,H=h-B,most=Math.max(...need),top=Math.min(1.9*most,Math.max(1.12*most,1.04*Math.max(...have),1.04*Math.max(...(more||[0])))),X=i=>f1(i/(STEPS-1)*w),V=v=>f1(H-Math.min(v,top)/top*(H-3)),line=a=>a.map((v,i)=>`${i?"L":"M"}${X(i)} ${V(v)}`).join(""),area=(a,b)=>a.length?line(a)+[...b.keys()].reverse().map(i=>`L${X(i)} ${V(b[i])}`).join("")+"Z":"",zero=a=>a.map(()=>0),step=w/(STEPS-1);
  let nights="",days="";for(let i=0,a=-1;i<=STEPS;i++){const n=i<STEPS&&light(q.w*3+i*3+1.5)<.5;if(n&&a<0)a=i;else if(!n&&a>=0){const l=Math.max(0,X(a)-step/2),r=Math.min(w,X(i-1)+step/2);nights+=`<rect x="${f1(l)}" y="0" width="${f1(r-l)}" height="${H}"/>`;a=-1}}for(let d=0;d<7;d++)days+=`<text x="${f1((d+.5)*w/7)}" y="${h-3}" text-anchor="middle">${weekday(q.w,d*8+4)}</text>`;
  const missing=(a,n)=>area(n,a.map((v,i)=>Math.min(v,n[i]))),full=more||have;
  return{svg:`<svg class="wk-g" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><defs><pattern id="wk-hx" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" class="h1"/><rect width="2" height="6" class="h2"/></pattern></defs><g class="nt">${nights}</g>${run?`<path class="pl gh" d="${line(have)}"/><path class="nl gh" d="${line(need)}"/><g class="lv"></g>`:`<path class="pw" d="${area(have,zero(have))}"/>${more?`<path class="ex" d="${area(more,have)}"/>`:""}<path class="ms" d="${missing(full,need)}"/>${low?`<path class="lo" d="${line(low)}"/>`:""}<path class="pl" d="${line(full)}"/><path class="nl" d="${line(need)}"/>`}<line x1="0" x2="${w}" y1="${H}" y2="${H}" class="ax"/><g class="tx">${days}</g></svg>`,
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
    if(o.dark>=.08)return`<div class="wk-s bad">${ic("power",20)}${m<60?o.alone?`<p>Your homes may be dark for up to <b>${m} minutes</b> each, most of all in ${town}, where no line leads.</p>`:`<p>Your homes may be dark for up to <b>${m} minutes</b> each, most of all in ${town}.</p>`:o.alone?`<p>Your homes may be dark for up to <b>${h} hours</b> each, most of all in ${town}, where no line leads.</p>`:`<p>Your homes may be dark for up to <b>${h} hours</b> each, most of all in ${town}.</p>`}</div>`;
    return o.short>.002?`<div class="wk-s warn">${ic("power",20)}<p>Your lights stay on, but in the worst hours you borrow <b>${pct(o.short,o.short<.0995?1:0)}</b> of your power.</p></div>`:`<div class="wk-s good">${ic("check",20)}<p>Your lights stay on, whatever fails.</p></div>`;
  };
  const width=()=>Math.min(innerWidth,560)-34;
  // ---------- the window before the week
  const place=h=>listing([name(h),esc(Y.AREA[h.a]),sized(h.k,h.gw)]);
  function before(){
    const q=ready();if(!q)return"";const own=q.hits.filter(h=>h.c===0),F=WK.forecast(q,0),o=seen[x]??=WK.outlook(q,0,x,true,1),g=graph({w:width(),h:innerHeight<600?92:116,q,need:F.need,have:F.have,more:x?WK.forecast(q,0,x).have:null,low:F.low});
    return`<div class="bd"><p class="ld">Before the council meets, a real week comes over all stations: the wind, the sun and the use of power of ${dates(q.w)}.</p>
      <ul class="wk-k"><li><i class="n"></i>Your need</li><li><i class="p"></i>Your power</li><li><i class="m"></i>Missing</li>${F.low?'<li><i class="l"></i>If it fails</li>':""}</ul>${g.svg}
      <p class="wk-f">${own.length>1?`Your two largest stations will fail for a day, and nobody knows when: <b>${place(own[0])}</b>, and <b>${place(own[1])}</b>.`:own.length?`Your largest station will fail for a day, and nobody knows when: <b>${place(own[0])}</b>.`:"You have no station that could fail. You live on the wind, the sun and what the others lend you."}</p>${worst(o)}
      <h3 class="wk-q${x?" on":""}">Rent a reserve for this week?</h3><div class="wk-r" role="group" aria-label="Reserve">${R.ways.map((v,i)=>`<button type="button" data-do="wkres" data-v="${v}" data-f="rv${i}" aria-pressed="${v===x}" ${can(v)?"":"disabled"}><b>${v?plus(v,y=>pct(y)):/*t*/"None"}</b><small>${v?eur(cost(v)):"0 €"}</small></button>`).join("")}</div>${o.dark>=.08?'<p class="nt">It gets this bad only if the large stations of all companies fail in the same hours and nobody else rents a reserve.</p>':""}
      <p class="nt">If you lack power, you borrow it from the others in your grid and pay for it. If nobody has any to spare, homes go dark, and some of them leave you. Dark homes also count against you when the council gives the crown for the safest power.</p>
      ${q.hits.some(h=>h.c)?`<h3>What will fail for the others</h3><ul class="st wk-x">${q.hits.filter(h=>h.c).map(h=>`<li>${pic({k:"n",v:h.k})}<span><b>${name(h)}</b>${listing([esc(Y.SHORT[h.a]),sized(h.k,h.gw)])}</span>${token(h.c,14)}</li>`).join("")}</ul>`:""}</div>
      <footer><button type="button" class="m4-b" data-do="wkgo" data-f="go">Let the week begin</button><button type="button" class="m4-b alt" data-do="wkteam" data-f="team">Let my team do it</button></footer>`;
  }
  // what the account says years before: which week would come, and what would happen today
  function ahead(){
    const L=X.L,y=WK.YEARS.find(y=>y-.9>L.year);if(!y||L.Z.week.open)return"";const q=WK.prepare(L,y),own=q.hits.filter(h=>h.c===0),o=WK.outlook(q,0,0,true,1);
    return`<h3>The hardest week comes in ${y-1}</h3><p>${own.length>1?`Your two largest stations will fail for a day: <b>${place(own[0])}</b>, and <b>${place(own[1])}</b>.`:own.length?`Your largest station will fail for a day: <b>${place(own[0])}</b>.`:"You have no station that could fail."} If the week came today:</p>${worst(o)}<p class="nt">More stations, a second large one, cables to other towns and batteries help.</p>`;
  }
  // ---------- the week itself
  // the other companies choose their reserve in the same moment
  const begin=(mine)=>{const L=X.L,q=ready();S=WK.start(q,CO.map(c=>c===0?mine:WK.reserveOf(L,q,c,L.skill()[c])));T=null;old=L.now().acc.map(a=>a.homes);return S};
  // the computer does it: a reserve as good as it can, unless the player has chosen one, and the orders as soon as they are needed
  function team(){const L=X.L,q=ready();if(!q)return null;begin(x||WK.reserveOf(L,q,0,L.skill()[0]));const k=L.skill();while(S.i<STEPS){for(const c of CO)WK.think(S,c,k[c]);WK.step(S)}return end()}
  function end(){
    const L=X.L,s=S;D=null;S=null;if(!s||of!==L||!L.Z.week.open)return null;const r=L.survive(s);if(!r)return null;T={...r,S:s,was:old,now:L.now().acc.map(a=>a.homes)};return T;
  }
  const TEXT={begin:"The week begins.",ok:"All lights are on.",borrow:"You borrow power from the others.",back:"The station runs again.",empty:"Your batteries are empty.",save:"Your homes save a tenth of their power for a day.",hot:"Your stations with a fire run above their rated power for a day.",none:"Nobody in your grid has any power to spare."};
  const wind=(()=>{let a=null;return i=>{a||(a=[0,1].map(e=>E.shape("wind",e,3500)));const h=((i%2920)+2920)%2920;return(a[0][h]+a[1][h])/2}})();
  const tell=(t,first)=>{if(first)queue=[];if(queue.includes(t))return;queue.push(t);if(queue.length>3)queue.splice(0,queue.length-3)};
  function speak(now){if(!el||!queue.length||now-said<(queue.length>1?900:1500)/Math.min(2,speed))return;said=now;const p=el.querySelector(".wk-l"),t=queue.shift();if(p.dataset.t===t)return;p.dataset.t=t;p.innerHTML=`<span>${t}</span>`}
  // what the step that is over brought: the words, the sounds and the signs on the map
  function news(s){
    const q=S.D,i=s.i,mine=S.hits.filter(h=>h.c===0),stop=S.hits.filter(h=>h.from===i),run=S.hits.filter(h=>h.from+DAY===i),dark=c=>s.lost[c]>R.lit*s.need[c],own=dark(0);
    for(const h of stop){const at=listing([name(h),sized(h.k,h.gw)]),t=esc(Y.AREA[h.a]);if(h.c===0){tell(`Your station in <b>${t}</b> stops: ${at}.`,!flags.stop);flags.stop=true;X.stage.mark(h.a)}else if(q.P.some(g=>g.L.includes(h.a)&&g.part[0]>.002))tell(h.c===1?`The engineer loses a station in <b>${t}</b>: ${at}.`:h.c===2?`The treasurer loses a station in <b>${t}</b>: ${at}.`:`The forester loses a station in <b>${t}</b>: ${at}.`);X.stage.pop(h.a,`${token(h.c,15)}${ic("power",18)}`,"m4-pop wk-off")}
    if(stop.length)X.sound.play(stop.some(h=>h.c===0)?"burst":"hit");
    if(run.some(h=>h.c===0)){tell(TEXT.back);X.sound.play("star");X.stage.mark(-1)}
    CO.forEach(c=>{if(dark(c)&&!flags["d"+c]){flags["d"+c]=true;if(c===0){tell("Some of your homes are dark.",!stop.length);tell(TEXT.none)}else tell(c===1?"The engineer has homes in the dark.":c===2?"The treasurer has homes in the dark.":"The forester has homes in the dark.");X.sound.play("no")}});
    if(!own&&s.owe[0]>.02*s.need[0]&&(flags.b===undefined||i-flags.b>12)){flags.b=i;tell(TEXT.borrow)}
    const full=4*sum(q.P.map(g=>g.bat[0]));if(full>.01*q.peak[0]&&s.store<.03*full&&!flags.empty&&i>2){flags.empty=true;tell(TEXT.empty)}
    // at midnight: what the wind of the coming day gives, for a company that counts on it
    if(i%DAY===0&&q.air[1]>.15*q.peak[0]){const a=sum(Array.from(q.air[0].slice(i,i+DAY)))/DAY/q.air[1];if(a<.13)tell(`Hardly any wind today: your turbines give ${pct(a)} of what they could.`);else if(a>.6)tell(`A windy day: your turbines give ${pct(a)} of what they could.`)}
    else if(i%16===9&&CO.every(c=>!dark(c))&&s.owe[0]<.005*s.need[0]&&!mine.some(h=>i>=h.from&&i<h.from+DAY))tell(TEXT.ok);
  }
  const lamp=(s,c)=>{const g=s&&s.need[c]>0?s.owe[c]/s.need[c]:0,d=s&&s.lost[c]>R.lit*s.need[c],k=d?"dark":g>.005?"short":"ok";return[k,k==="dark"?/*t*/"dark":k==="short"?`−${pct(Math.max(.01,g))}`:/*t*/"ok"]};
  const left=o=>R.times-S.orders[0].filter(z=>z[0]===o).length;
  function orders(){
    const q=S.D,s=S.steps[S.steps.length-1],need=s?s.need[0]:q.peak[0],fire=sum(q.P.map(g=>g.fire[0])),L=[["save","Ask homes to save",plus(R.save,y=>pct(y)),`${/*t*/"trust"} ${plus(-R.ask,sig)}`],...(fire>1e-6?[["hot","Overload the stations",plus(R.hot*fire/need,y=>pct(y)),eur(R.price*(X.L.co[0].size||0))]]:[])];
    return L.map(([o,n,g,p])=>{const on=WK.runs(S,0,o),z=S.orders[0].filter(z=>z[0]===o).pop();return`<button type="button" data-do="wkorder" data-v="${o}" data-f="wo${o}" aria-pressed="${on}" style="--p:${on?((S.i-z[1])/DAY).toFixed(2):0}" ${on||left(o)>0?"":"disabled"}><b>${n}</b><small><em>${g}</em> · ${p}</small><i aria-hidden="true">${left(o)}×</i></button>`}).join("")}
  function draw(){
    if(!el)return;const s=S.steps[S.steps.length-1],i=Math.max(0,S.i-1),set=(k,h)=>{const e=el.querySelector(k);if(e.dataset.h!==h){e.dataset.h=h;const f=e.contains(document.activeElement)?document.activeElement.dataset.f:null;e.innerHTML=h;if(f)e.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true})}};
    set(".wk-c",`<b>${weekday(S.D.w,i,true)}</b><span>${String((S.D.w+i)%8*3).padStart(2,"0")}:00</span>`);set(".wk-p",CO.map(c=>{const[k,t]=lamp(s,c);return`<li class="${k} c${c}"><span class="vh">${Y.BRIEF[WHO[c]]}</span>${token(c,15)}<b>${t}</b></li>`}).join(""));
    set(".wk-o",orders());if(s)el.querySelector(".lv").innerHTML=G.live(S.steps,S.hits.filter(h=>h.c===0),S.orders[0]);
    const d=s?s.lit.map(v=>v<.985?1:0).join(""):"";if(d!==signs){signs=d;X.stage.below([...d].map(v=>+v?`<span class="m4-al">${ic("power",12)}</span>`:""))}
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
  function day(){if(!S)return;if(S.i>=STEPS){finish();return}queue=[];do{step()}while(S.i%DAY);const p=el.querySelector(".wk-l");p.innerHTML=`<span>${queue.slice(0,3).join(" ")||TEXT.ok}</span>`;p.dataset.t="";queue=[];draw();map();const b=el.querySelector("[data-do=wkday]");if(S.i>=STEPS&&b)b.textContent="Go on"}
  function play(){
    if(!ready())return;begin(x);const calm=X.calm(),q=S.D,F=WK.forecast(q,0,x);part=0;speed=1;hold=false;queue=[];flags={};signs="";said=0;
    el=document.createElement("section");el.className=calm?"m4-week still":"m4-week";el.setAttribute("aria-label","The hardest week");X.app.append(el);X.app.classList.add("wk");
    const w=Math.round(el.clientWidth-24),h=innerHeight<600?74:innerWidth<760?98:120;G=graph({w,h,q,need:F.need,have:F.have,run:true});
    el.innerHTML=`<div class="wk-h"><div class="wk-c"></div>${calm?'<button type="button" class="m4-b" data-do="wkday" data-f="wd">Next day</button>':`<button type="button" class="m4-ib" data-do="wkhold" data-f="wh" aria-label="Stop the clock" aria-pressed="false"><span class="g-ps"></span></button><button type="button" class="m4-ib" data-do="wkfast" data-f="wf" aria-label="Four times as fast" aria-pressed="false"><span class="g-ar">▸▸</span></button>`}</div><ul class="wk-p"></ul>${G.svg}<p class="wk-l" role="status"></p><div class="wk-o"></div>`;
    draw();tell(TEXT.begin);X.pads();X.stage.home();map();last=performance.now();if(calm){el.querySelector(".wk-l").innerHTML=TEXT.begin;queue=[]}raf=requestAnimationFrame(frame);(el.querySelector(calm?"[data-f=wd]":"[data-f=wh]"))?.focus({preventScroll:true});X.sound.play("call");
  }
  function close(){cancelAnimationFrame(raf);el?.remove();el=null;X.app.classList.remove("wk");X.stage.hour(null);X.stage.mark(X.sel>=0?X.sel:-1);X.stage.below([]);if(X.sound.gale)X.sound.gale(0);X.pads()}
  function finish(){const L=X.L;close();const r=end();if(r&&X.L===L)X.over(r)}
  // ---------- the window after it
  const mins=d=>Math.round(d*HOURS*60),long=d=>{const h=d*HOURS;return h*60<1.5?"Each of your homes was dark for <b>one minute</b>.":mins(d)<60?`Each of your homes was dark for <b>${mins(d)} minutes</b>.`:sig(h,2)==="1"?"Each of your homes was dark for <b>one hour</b>.":`Each of your homes was dark for <b>${sig(h,2)} hours</b>.`};
  // what helped, or what would have helped: the same week reckoned again
  function why(){
    const s=T.S,d=T.dark[0],own=s.hits.filter(h=>h.c===0),l=[];
    if(!lit(d)){
      const p=WK.where(s,0),r=R.ways.find(v=>v>s.reserve[0]&&lit(WK.again(s,0,{reserve:v}))),b=own.length&&lit(WK.again(s,0,{second:true}));
      if(p.alone)l.push(`Most of them live in ${esc(Y.AREA[p.a])}, and no line leads there.`);
      if(b)l.push(own.length>1?"With two more stations as large as those that failed, your lights would have stayed on.":"With a second station as large as the one that failed, your lights would have stayed on.");
      if(r)l.push(`A reserve of ${pct(r)} for ${eur(WK.reserveCost(s.D,0,r))} would have been enough.`);
      if(!b&&!r)l.push("Neither a reserve nor one more station would have been enough. Your homes need much more power than your stations give.");
    }else{
      const a=s.reserve[0]>0?WK.again(s,0,{reserve:0}):0,o=s.orders[0].length?WK.again(s,0,{orders:false}):0;
      if(!lit(a))l.push(mins(a)<60?`Your reserve was worth it. Without it each of your homes would have been dark for ${mins(a)} minutes.`:`Your reserve was worth it. Without it each of your homes would have been dark for ${sig(a*HOURS,2)} hours.`);else if(s.reserve[0]>0)l.push("Without the reserve your lights would have stayed on too.");
      if(!lit(o))l.push("Without your orders some of your homes would have been dark.");
      l.push(T.short[0]>.0005?"You borrowed power from the others in the worst hours.":"You had enough power of your own in every hour.");
    }return l;
  }
  function after(){
    if(!T)return"";const L=X.L,s=T.S,row=(n,v,b)=>`<tr><th scope="row">${n}</th><td class="${b?"dn":""}">${v}</td></tr>`,hot=s.orders[0].filter(o=>o[0]==="hot").length,sad=[1,2,3].reduce((b,c)=>T.dark[c]>(b?T.dark[b]:R.lit)?c:b,0),tr=Math.round(T.trust[0]),dh=T.now[0]-T.was[0],y=T.y-1;
    return`<div class="bd"><p class="ld">${lit(T.dark[0])?"No home of yours was dark.":long(T.dark[0])}</p>${why().map(t=>`<p>${t}</p>`).join("")}<h3>How long each home was dark</h3><ul class="rs4 wk-e">${CO.map(c=>`<li class="c${c}${lit(T.dark[c])?" win":""}">${face(WHO[c],lit(T.dark[c])?"glad":"sad")}<b>${lit(T.dark[c])?"0":mins(T.dark[c])<60?`${mins(T.dark[c])} min`:`${sig(T.dark[c]*HOURS,2)} h`}</b><span>${Y.BRIEF[WHO[c]]}</span></li>`).join("")}</ul>${sad?`<p class="qt c${sad}">${face(WHO[sad],"sad")}<span>${Y.quote(sad,"dark",L.year)}</span></p>`:""}
      <h3>For your company</h3><table class="ac"><tbody>${T.rent[0]>0?row("Your reserve",plus(-T.rent[0],eur),true):""}${Math.abs(T.paid[0])>=.05?row(T.paid[0]>0?"Power that you lent":"Power that you borrowed",plus(T.paid[0],eur),T.paid[0]<0):""}${hot?row("Overloaded stations",plus(-hot*R.price*(L.co[0].size||0),eur),true):""}${row("Trust of your homes",tr?plus(tr,sig):"0",tr<0)}${Math.abs(dh)>=.0005?row("Your part of all homes",plus(dh,v=>pct(v,1)),dh<0):""}</tbody></table></div><footer><button type="button" class="m4-b" data-do="onward" data-f="go">Go on</button></footer>`;
  }
  const DO={
    wkres(v){x=+v;X.sound.play("coin");X.sheets.again()},wkgo(){X.sheets.shut();play()},wkteam(){const r=team();if(r)X.over(r)},
    wkhold(){hold=!hold;const b=el.querySelector("[data-f=wh]");b.setAttribute("aria-pressed",hold);X.sound.play("tap")},wkfast(){speed=speed>1?1:4;el.querySelector("[data-f=wf]").setAttribute("aria-pressed",speed>1);hold=false;el.querySelector("[data-f=wh]").setAttribute("aria-pressed",false);X.sound.play("tap")},
    wkorder(o){if(!S||!WK.order(S,0,o)){X.sound.play("no");return}tell(TEXT[o],true);said=0;X.sound.play("put");draw();if(X.calm())el.querySelector(".wk-l").innerHTML=TEXT[o]},wkday(){day()}};
  addEventListener("keydown",e=>{if(el&&e.key===" "&&!/^(BUTTON|A)$/.test(document.activeElement?.tagName||"")){e.preventDefault();X.calm()?DO.wkday():DO.wkhold()}});
  return{DO,before,after,ahead,get open_(){return!!el},get el(){return el},get result(){return T},stop(){if(el)close();S=null;D=null}};
}
