// One Denmark: what always stays on the screen: top bar, race of the four companies, CO2 account, message line, dock.
// hud(P) builds it once; draw() brings it up to date and touches only what has changed. P is the play object of main.js.
import * as R from "./rules.js";
import * as C from "./council.js";
import * as G from "./game.js";
import {emblem,ic,num,plus,pct,el,still} from "./kit.js";
import {CO,KINDS,SAY} from "./cards.js";

export const town=r=>R.NAMES[r];
// million euros in the smallest space; thousands of millions from ten thousand on
// in a page that reads from right to left a sign needs a mark, or it is drawn behind its number
export const lr=()=>document.documentElement.dir==="rtl"?"\u200e":"";
// between the parts of a list, and between a value and the value that it turns into
export const sep=()=>document.documentElement.lang==="ar"?"\u060c ":", ",to=()=>document.documentElement.dir==="rtl"?"\u2190":"\u2192";
export const cash=x=>(x<0?lr():"")+(Math.abs(x)>=1e4?`${num(x/1000,3)} bn`:num(x,2));
export const cashPlus=x=>(x>0?lr()+"+":"")+cash(x);
export const share=x=>x>0&&x<.01?"<1%":pct(x);
// who leads a region: the largest share, from an eighth of the homes on; -1: nobody
export const leader=(S,r)=>{let b=-1;for(let c=0;c<R.NC;c++)if(S.h[c][r]>=.125&&(b<0||S.h[c][r]>S.h[b][r]))b=c;return b};
// the next special matter: {y, type, n (years from now)}
export const matters=(S,n=9)=>Object.keys(C.AGENDA).map(Number).filter(y=>y>S.y||y===S.y&&!S.done["m"+y]).slice(0,n).map(y=>({y,type:C.AGENDA[y],n:y-S.y}));
export const MARK={draft:"research",lot:"gavel",law:"bill",week:"crown"};
const LONG={draft:n=>n>1?`<small>Inventions in ${n} years</small>`:`<small>Inventions next year</small>`,lot:n=>n>1?`<small>An auction in ${n} years</small>`:`<small>An auction next year</small>`,
  law:n=>n>1?`<small>A law in ${n} years</small>`:`<small>A law next year</small>`,week:n=>n>1?`<small>Hardest week in ${n} years</small>`:`<small>Hardest week next year</small>`};
const SHORT={draft:y=>`<small>Inventions in ${y}</small>`,lot:y=>`<small>Auction in ${y}</small>`,law:y=>`<small>A law in ${y}</small>`,week:y=>`<small>Crowns in ${y}</small>`};
const put=(e,html)=>{if(e.__h!==html){e.__h=html;e.innerHTML=html}},attr=(e,k,v)=>{if(e.getAttribute(k)!==v)e.setAttribute(k,v)};
const RING='<svg class="o1-ring" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27.500" pathLength="1"/></svg>';

export function hud(P){
  const root=document.getElementById("o1");
  const top=el(`<header class="o1-top">
    <button type="button" class="o1-year" data-to="goals"><span class="vh">Goals. The year is</span><b></b><span class="o1-nl"></span><span class="o1-ns"></span><span class="o1-ni"></span></button>
    <button type="button" class="o1-chip o1-cm" data-to="money"></button><button type="button" class="o1-chip o1-cp" data-to="power"></button><button type="button" class="o1-chip o1-ct" data-to="trust"></button>
    <button type="button" class="o1-i o1-mb" data-to="menu" aria-label="Menu">${ic("menu",22)}</button></header>`);
  const race=el(`<div class="o1-race" role="group" aria-label="The race of the four companies"></div>`),chips=[0,1,2,3].map(c=>{const b=el(`<button type="button" class="o1-rc" data-to="race" data-co="${c}"></button>`);race.append(b);return b});
  const co2=el(`<div class="o1-co2"><i></i><span class="vh"></span></div>`);race.append(co2);
  const board=el(`<section class="o1-board" aria-label="The board"></section>`);
  const over=el(`<div class="o1-over"><button type="button" class="o1-acc" data-to="co2"></button></div>`);
  const line=el(`<div class="o1-line" hidden><button type="button" class="o1-msg"></button><button type="button" class="o1-act" hidden></button></div>`),live=el(`<p class="vh" aria-live="polite"></p>`),talk=el(`<button type="button" class="o1-talk" data-to="race" hidden></button>`);
  const dock=el(`<footer class="o1-dock"><div class="o1-crews" role="group" aria-label="Your building crews"></div><button type="button" class="o1-speed"></button><button type="button" class="o1-run">${RING}<span></span></button>
    <nav class="o1-tabs" aria-label="Orders"><button type="button" data-to="build">${ic("crew",24)}<span>Build</span></button><button type="button" data-to="price">${ic("tag",24)}<span>Price</span></button><button type="button" data-to="race">${ic("race",24)}<span>Companies</span></button><button type="button" data-to="goals">${ic("crown",24)}<span>Goals</span></button></nav></footer>`);
  root.replaceChildren(top,race,board,over,dock);over.append(line,live,talk);
  const [year,cm,cp,ct]=[".o1-year",".o1-cm",".o1-cp",".o1-ct"].map(q=>top.querySelector(q)),crews=dock.querySelector(".o1-crews"),run=dock.querySelector(".o1-run"),speed=dock.querySelector(".o1-speed"),ring=run.querySelector("circle"),acc=over.querySelector(".o1-acc");

  // ---------- numbers. after: {money, cover, trust} while an order is being looked at
  function draw(after){
    const S=P.S,o=S.co[P.me],a=P.now&&P.now.acc[P.me],m=matters(S,1)[0];
    const Y=[...year.children].slice(1);put(Y[0],String(S.y));
    if(m){put(Y[1],LONG[m.type](m.n));put(Y[2],SHORT[m.type](m.y));put(Y[3],`${ic(MARK[m.type],15)}<small>${m.y}</small>`)}else for(const i of[1,2,3])put(Y[i],"");
    const mo=after&&after.money!==undefined?after.money:o.money,co=after&&after.cover!==undefined?after.cover:a?a.cover:2,tr=after&&after.trust!==undefined?after.trust:o.trust,none=!a||a.need<=0;
    const diff=after&&after.money!==undefined?after.money-o.money:a?a.profit:0;
    put(cm,`<span class="vh">Money in million euros, and the change this year</span><b>${ic("money",16)}${cash(mo)}</b><small class="${diff<0?"o1-down":""}">${cashPlus(diff)}</small>`);cm.classList.toggle("bad",mo<-.75*R.credit(S,P.me));cm.classList.toggle("next",!!after&&after.money!==undefined);
    const off=Math.round(100*(co-1)),low=!none&&co<.995;
    put(cp,none&&!after?`<span class="vh">Power</span><b>${ic("power",16)}0</b><small>homes</small>`:low?`<span class="vh">Power on the hardest evening</span><b>${ic("power",16)}${Math.max(1,-off)}%</b><small>short</small>`:`<span class="vh">Power on the hardest evening</span><b>${ic("power",16)}${off>=300?"300":Math.max(0,off)}%</b><small>spare</small>`);cp.classList.toggle("bad",low);cp.classList.toggle("long",off>=100);cp.classList.toggle("next",!!after&&after.cover!==undefined);
    put(ct,`<b>${ic("hand",16)}${Math.round(tr)}</b><small>trust</small>`);ct.classList.toggle("bad",tr<20);ct.classList.toggle("next",!!after&&after.trust!==undefined&&Math.round(after.trust)!==Math.round(o.trust));
    G.table(S).forEach((t,i)=>{const b=chips[t.c],q=S.co[t.c],h=share(t.homes);b.style.setProperty("--i",i);b.classList.toggle("me",t.c===P.me);b.classList.toggle("lead",i===0);
      put(b,`<span class="o1-re">${emblem(q,24)}</span><em>${CO[q.style].short}</em><span>${t.c===P.me?`<span class="vh">You, place ${i+1}, points</span>`:`<span class="vh">${CO[q.style].name}, place ${i+1}, points</span>`}<b>${ic("crown",15)}${t.points}</b><span class="vh">homes</span><small>${h}</small></span>`);});
    const u=S.used/R.limit(S);co2.firstChild.style.width=Math.min(100,100*u)+"%";co2.dataset.lv=acc.dataset.lv=u>=.85?"bad":u>=.6?"warn":"";put(co2.lastChild,`<span>The common CO2 account: ${Math.round(S.used)} of ${num(R.limit(S))} million tonnes are used</span>`);
    put(acc,S.used<.5?`<span>CO2 account: full</span>`:`<span>CO2 account: ${pct(u)} used</span>`);
    slots();mode()}
  // ---------- crews and orders in line
  function slots(){const S=P.S,o=S.co[P.me],w=S.works.filter(x=>x.c===P.me),n=Math.max(R.crews(S.y,o),w.length),l=[];
    for(let i=0;i<n;i++){const x=w[i];if(!x){l.push(`<button type="button" class="o1-slot free" data-to="build" aria-label="A free crew: build something">${ic("plus",22)}</button>`);continue}
      const p=Math.min(1,(S.y-x.y0)/Math.max(1,x.ready-x.y0)),name=x.what==="line"?`<span class="vh">Power line, ready in</span>`:`<span class="vh">${KINDS[x.k].name} in ${town(x.r)}, ready in</span>`;
      l.push(`<button type="button" class="o1-slot" data-r="${x.r}" style="--p:${p.toFixed(3)}">${RING}${name}${ic(x.what==="line"?"mast":x.k,24)}<small>${x.ready}</small></button>`)}
    o.queue.forEach((q,i)=>l.push(`<button type="button" class="o1-slot wait" data-q="${i}">${q.l!==undefined?`<span class="vh">A power line in line</span>`:`<span class="vh">${KINDS[q.k].name} in line</span>`}${ic(q.l!==undefined?"mast":q.k,22)}<small>${i+1}</small></button>`));
    put(crews,l.join(""))}
  function mode(){root.classList.toggle("done",!!P.done);run.classList.toggle("on",P.run);put(run.querySelector("span"),ic(P.done?"flag":P.run?"pause":"play",28)+(P.done?`<span class="vh">Show the result</span>`:P.run?`<span class="vh">Stop the years</span>`:`<span class="vh">Let the years run</span>`));attr(run,"aria-pressed",String(P.run));put(speed,`<span class="vh">Speed</span><b>${P.speed}x</b>`)}
  const turn=x=>{ring.style.strokeDashoffset=String(1-x)};turn(0);

  // ---------- the message line: one message at a time. m: {who (company), icon, html, r (region) or go (a sheet), act:{html,fn}, p (weight 0 to 3), ms (then the act goes away)}
  let now=null,t0=0,wait=[],timer=0,gone=0;
  const HOLD=2600;
  function show(m){now=m;t0=performance.now();clearTimeout(timer);clearTimeout(gone);const s=line.querySelector(".o1-msg"),b=line.querySelector(".o1-act");line.hidden=!m;if(!m)return;
    s.innerHTML=`${m.who!==undefined?emblem(P.S.co[m.who],20):m.icon?ic(m.icon,20):""}${m.html}`;s.classList.toggle("bad",!!m.bad);b.hidden=!m.act;if(m.act)b.innerHTML=m.act.html;live.textContent=s.textContent;
    line.classList.remove("in");void line.offsetWidth;line.classList.add("in");
    if(m.act&&m.ms)gone=setTimeout(()=>{if(now===m){m.act=null;b.hidden=true}},m.ms);
    timer=setTimeout(next,m.act?m.ms||HOLD:HOLD)}
  function next(){if(wait.length)show(wait.shift());else if(now&&now.p<=0)idle()}
  const young=()=>now&&!now.idle&&performance.now()-t0<(now.act?now.ms||HOLD:HOLD);
  function say(m){m.p??=1;if(m.id)wait=wait.filter(x=>x.id!==m.id);if(!young()||m.p>now.p||m.id&&m.id===now.id)return show(m);wait.push(m);wait.sort((a,b)=>b.p-a.p);wait.length=Math.min(wait.length,3)}
  // nothing new: what the company needs most, or nothing at all
  function idle(){if(young())return;const a=P.advice&&P.advice();if(a){a.idle=1;a.p=0;if(now&&now.idle&&now.html===a.html)return;show(a)}else show(null)}
  const clear=()=>{wait=[];show(null)},forget=id=>{wait=wait.filter(m=>m.id!==id);if(now&&now.id===id){now=null;wait.length?show(wait.shift()):idle()}};
  line.querySelector(".o1-msg").addEventListener("click",()=>{if(!now)return;if(now.r!==undefined)P.go("region",now.r);else if(now.go)P.go(now.go)});
  line.querySelector(".o1-act").addEventListener("click",()=>{const m=now;if(m&&m.act){const f=m.act.fn;m.act=null;show(null);f()}});

  // ---------- a rival says something: the face, the words and a small arrow to its place in the race. k: the moment (cards.js, SAY)
  let hush=0;
  function speak(c,k){const S=P.S,q=S.co[c],l=SAY[q.style]?.[k];if(!l||!l.length||P.busy)return false;const t=l[(S.seed+S.y+c)%l.length],chip=chips[c].getBoundingClientRect(),b=over.getBoundingClientRect();clearTimeout(hush);
    talk.innerHTML=`<img src="assets/img/game/cast/who-${q.style}.webp" alt="" width="58" height="66"><span><b>${CO[q.style].name}</b><q>${t}</q></span>`;talk.style.setProperty("--c",`var(--o1-${q.style})`);talk.hidden=false;const w=talk.offsetWidth,x=chip.left+chip.width/2-b.left,s=Math.max(8,Math.min(b.width-w-8,x-w/2));talk.style.left=s+"px";talk.style.setProperty("--x",Math.max(18,Math.min(w-18,x-s))+"px");
    talk.classList.remove("in");void talk.offsetWidth;talk.classList.add("in");live.textContent=talk.textContent;hush=setTimeout(()=>{talk.hidden=true},Math.max(3600,1600+55*t.length));return true}
  const silence=()=>{clearTimeout(hush);talk.hidden=true};

  // ---------- small movements that answer an order: the piece flies into its slot, the money leaves its chip
  function fly(icon,from,to){if(still()||!from)return;const t=[...dock.querySelectorAll(to)].at(-1);if(!t||!t.animate)return;t.scrollIntoView({block:"nearest",inline:"nearest"});const b=t.getBoundingClientRect(),e=el(`<span class="o1-fly" aria-hidden="true">${icon}</span>`),x=r=>`translate(${(r.left+r.width/2-26).toFixed(0)}px,${(r.top+r.height/2-26).toFixed(0)}px)`;root.append(e);t.style.opacity=0;
    e.animate([{transform:x(from)+" scale(1.500)",opacity:.3},{transform:x(from)+" scale(1.500)",opacity:1,offset:.12},{transform:x(b)+" scale(1)",opacity:1}],{duration:380,easing:"cubic-bezier(.4,.1,.3,1)"}).finished.catch(()=>{}).then(()=>{e.remove();t.style.opacity="";t.animate([{transform:"scale(1.140)"},{transform:"none"}],{duration:160,easing:"ease-out"})})}
  function float(text,good){if(still())return;const b=cm.getBoundingClientRect(),e=el(`<span class="o1-float ${good?"o1-up":"o1-down"}" aria-hidden="true">${text}</span>`);root.append(e);e.style.left=b.left+"px";e.style.top=b.bottom+"px";e.style.minWidth=b.width+"px";e.animate([{transform:"translateY(-10px)",opacity:0},{transform:"none",opacity:1,offset:.2},{transform:"translateY(4px)",opacity:1,offset:.75},{transform:"translateY(10px)",opacity:0}],{duration:1100,easing:"ease-out"}).finished.catch(()=>{}).then(()=>e.remove())}

  // ---------- taps
  root.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.closest(".o1-sheet"))return;
    if(b===run)return P.toggle();if(b===speed)return P.faster();
    if(b.dataset.r!==undefined)return P.go("region",+b.dataset.r);if(b.dataset.q!==undefined)return P.go("line",+b.dataset.q);
    if(b.dataset.to)P.go(b.dataset.to,b.dataset.co!==undefined?+b.dataset.co:undefined)});
  return{root,top,race,board,over,dock,run,line,draw,slots,mode,turn,say,clear,forget,idle,fly,float,speak,silence,get now(){return now}}}
