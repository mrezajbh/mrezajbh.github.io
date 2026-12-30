import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the first steps. Six things, one at a time, each done once by the player's own hand; nothing is locked. The line says what to do, the place to tap glows.
// Level 2 has steps of its own (second2), and they keep a distance: one new thing at a time. Who has never seen level 1 learns region, station, clock and price there too.
// teacher(P,hud,ui): begin() at the start of a game, again() when a saved one goes on, on(event,x) hears what the player does, line() gives the message of the running step, on_ tells whether one runs, hush whether other messages wait, learning whether there is one message a year at most, due whether a step only waits for a quiet moment (the rivals let it go first). Who has finished or skipped it once is never asked again.
import * as R from "./rules.js";
import {town,matters} from "./hud.js";
import {sheet,el} from "./kit.js";
import {TEACH} from "./cards.js";
import {TEACH2} from "./cards-mol.js";
const KEYS={1:"game-one-known",2:"game-one-2-known"},read=l=>{try{return localStorage.getItem(KEYS[l])||""}catch{return""}},write=(l,v)=>{try{localStorage.setItem(KEYS[l],v)}catch{}},known=l=>read(l)==="1",know=l=>write(l,"1");

export function teacher(P,hud,ui){
  const A=first1(P,hud,ui),B=second2(P,hud,ui),t=()=>P.S&&P.S.mol?B:A,only=()=>{(t()===A?B:A).stop();return t()};
  return{get on_(){return t().on_},get hush(){return!!t().hush},get learning(){return!!t().learning},get due(){return!!t().due},line:()=>t().line(),begin:()=>only().begin(),again(){const x=only();x.again?x.again():x.stop()},on:(e,x)=>t().on(e,x)}}

// ---------- level 1
function first1(P,hud,ui){
  let i=-1,shown=false,t0=0,glow=null,slow=0;
  const q=s=>document.querySelector(s),home=()=>P.S.co[P.me].home;
  // where the first station pays best: at home, or in a region next door
  const spot=()=>{const b=ui.best();return b?b.r:home()},first=()=>spot()===home()?`<span>${$D(TEACH[0])}</span>`:`<span>Frie husstande venter i ${$D(town(spot()))}. Tryk på området på brættet.</span>`;
  // say: the line on the board; tip: a line inside the sheet; at: the place that glows; done: which event ends the step
  // a price only counts where somebody else can be chosen
  const rivalry=()=>P.S.h[P.me].some((h,r)=>h>.05&&[0,1,2,3].some(c=>c!==P.me&&P.S.h[c][r]>.04));
  const STEP=[
    {say:first,region:1,done:e=>e==="region"||e==="order"},
    {say:first,tip:`<p class="o1-tip">${$D(TEACH[1])}</p>`,at:()=>q(".o1-sheet .o1-list .o1-card:not([aria-disabled])"),done:e=>e==="order"},
    {say:first,tip:`<p class="o1-tip">De gyldne rammer foroven viser, hvad der ændrer sig.</p>`,at:()=>q(".o1-sheet .o1-yes"),done:e=>e==="give"},
    {say:()=>`<span>${$D(TEACH[2])}</span>`,at:()=>q(".o1-run"),done:e=>e==="run"},
    {after:2,pass:3,say:()=>`<span>${$D(TEACH[3])}</span>`,done:()=>false},
    {after:3,say:()=>`<span>${$D(TEACH[5])}</span>`,at:()=>q('.o1-tabs [data-to="goals"]'),done:e=>e==="goals"},
    {after:1,when:rivalry,say:()=>`<span>${$D(TEACH[4])}</span>`,at:()=>q('.o1-tabs [data-to="price"]'),done:e=>e==="price"}];
  const quiet=()=>{hud.forget("teach");glow&&glow.classList.remove("o1-glow");glow=null;clearTimeout(slow);P.board&&T.lit&&P.board.mark(null);T.lit=false};
  const ready=()=>i>=0&&(!STEP[i].after||P.S.y>=t0+STEP[i].after)&&(!STEP[i].when||STEP[i].when());
  function show(){quiet();if(i<0||!ready())return;shown=true;const s=STEP[i];
    if(!sheet.id)hud.say({id:"teach",html:s.say(),icon:"hand",p:2.8,...(s.region?{r:spot()}:{}),act:{html:`<span>Spring over</span>`,fn:skip},ms:6e5});
    if(s.region&&P.board&&!sheet.id){P.board.mark({regions:R.NAMES.map((_,r)=>({r,text:"",off:r!==spot()&&r!==home()}))});T.lit=true}
    if(s.tip&&sheet.el&&!sheet.el.querySelector(".o1-tip")){sheet.el.querySelector(".o1-sb").prepend(el(s.tip))}
    glow=s.at?s.at():null;if(glow){glow.classList.add("o1-glow");if(sheet.el&&sheet.el.contains(glow))glow.scrollIntoView({block:"nearest"})}}
  const next=()=>{i++;shown=false;t0=P.S.y;if(i>=STEP.length)return end();show()};
  function end(){quiet();i=-1;know(1);hud.say(P.sound.is()?{icon:"check",html:`<span>Du kan det grundlæggende. Held og lykke.</span>`,p:2.4}:{icon:"loud",html:`<span>Du kan det grundlæggende. Vil du have musik?</span>`,act:{html:`<span>Lyd til</span>`,fn:()=>P.noise()},ms:9000,p:2.4})}
  function skip(){quiet();i=-1;know(1);hud.idle()}
  const T={lit:false,get on_(){return i>=0&&ready()},line(){return{id:"teach",html:STEP[i].say(),icon:"hand",act:{html:`<span>Spring over</span>`,fn:skip},ms:6e5}},
    begin(){quiet();i=-1;if(known(1))return hud.idle();i=0;shown=false;t0=P.S.y;show()},
    on(e,x){if(i<0)return;const s=STEP[i];if(e==="year"){if(s.pass&&P.S.y>=t0+s.after+s.pass)next();else if(s.after&&!shown&&ready())show();return}
      if(ready()&&s.done(e,x)||s.after&&s.done(e,x)){if(i===0&&e==="order")i=1;next();if(i>=0&&STEP[i].at&&sheet.id)show();return}
      // the sheet was opened again or closed: show the hint of the running step where it belongs
      if(e==="region"&&i===2){i=1}
      show()},
    closed(){if(i===1||i===2){i=0}if(i>=0)show()},
    stop(){if(i>=0){quiet();i=-1}}};
  hud.root.addEventListener("o1:sheet",e=>{if(!e.detail.id)setTimeout(()=>{if(i>=0&&!sheet.id&&!P.busy)T.closed()},60)});
  return T}

// ---------- level 2: one new thing at a time
// A step comes when its moment is there (when), when nothing new has happened for some seconds of the running clock (gap), and while the homes have light. It goes when the player has done it, also without being asked, or it gives way after a while (stay). basic: only for who has never seen level 1
function second2(P,hud,ui){
  let L=[],cur=null,sec=0,quietFrom=0,since=0,calm=0,glow=null,lit=false,basic=false,looked=false;
  const q=s=>document.querySelector(s),tab=x=>()=>q(`.o1-tabs [data-to="${x}"]`),home=()=>P.S.co[P.me].home,saw=()=>read(2).split(","),
    works=()=>P.S.plants.some(p=>p.c===P.me&&R.KIND[p.k].good),light=()=>{const a=P.now&&P.now.acc[P.me];return!a||!(a.need>0)||a.cover>=.97||sec-quietFrom>8},open=n=>{const m=matters(P.S,1)[0];return!m||m.n>=n},
    rivalry=()=>P.S.h[P.me].some((h,r)=>h>.05&&[0,1,2,3].some(c=>c!==P.me&&P.S.h[c][r]>.04)),contest=()=>{const m=matters(P.S,1)[0];return!!m&&m.type==="race"&&m.n<=3},
    first=()=>!!P.S.done.m1891,
    // the works that would earn the most today, of those that the player may build; "" while power or prices let none run
    pays=()=>{let b="",v=0;for(const k of["am","ar","me","pl"])if(R.knows(P.S,P.me,k)&&P.S.y<R.KIND[k].to){const x=P.pays(k,true);if(x>v){v=x;b=k}}return b},can=r=>Object.keys(R.KIND).some(k=>!R.KIND[k].mol&&P.ask({k,r}).ok);
  // where to build first: where own homes lack power, or else where most homes can be won
  const place=()=>{const r=P.lack();if(r>=0&&can(r))return{r,lack:true};const b=ui.best();return{r:b?b.r:home(),lack:false}};
  // the first order must not send a beginner into debt: is there anything to build at this place that the company can pay?
  const pay=()=>{const r=place().r;return Object.keys(R.KIND).some(k=>{const a=!R.KIND[k].mol&&P.ask({k,r});return a&&a.ok&&a.cost<=P.S.co[P.me].money})};
  const where=()=>{const p=place();return p.lack?p.r===home()?`<span>${$D(TEACH2[1])}</span>`:`<span>Husstande i ${$D(town(p.r))} skal have strøm. Tryk på ${$D(town(p.r))}, og byg.</span>`:`<span>Frie husstande venter i ${$D(town(p.r))}. Tryk på ${$D(town(p.r))}, og byg.</span>`};
  const BUILD={id:"build",say:where,region:1,done:e=>e==="give",inside:{region:[`<p class="o1-tip">${$D(TEACH[1])}</p>`,".o1-sheet .o1-list .o1-card:not([aria-disabled])"],order:[`<p class="o1-tip">De gyldne rammer foroven viser, hvad der ændrer sig.</p>`,".o1-sheet .o1-yes"]}},
    CLOCK={id:"clock",over:()=>P.run,say:()=>first()?`<span>${$D(TEACH[2])}</span>`:`<span>${$D(TEACH2[0])}</span>`,at:()=>q(".o1-run"),done:e=>e==="run"},
    HOMES={id:"homes",gap:5,stay:18,when:()=>first()&&open(2),say:where,region:1,done:e=>e==="give"},
    LAB={id:"lab",gap:4,stay:12,when:()=>first()&&contest(),say:()=>`<span>Laboratoriebogen hjælper dig i den næste dyst.</span>`,at:tab("lab"),done:e=>e==="lab"},
    CROWNS={id:"crowns",gap:6,stay:16,when:()=>first()&&open(2)&&light(),say:()=>`<span>${$D(TEACH2[4])}</span>`,at:()=>q(".o1-three"),done:e=>e==="goals"},
    PRICE={id:"price",gap:7,stay:14,when:()=>first()&&open(2)&&light()&&rivalry(),say:()=>`<span>${$D(TEACH[4])}</span>`,at:tab("price"),done:e=>e==="price"},
    WORKS={id:"works",gap:5,stay:20,when:()=>P.S.y>=1905&&open(2)&&(works()||!!pays()),say:()=>`<span>En fabrik ville tjene penge nu. Tryk på Byg for at se den.</span>`,at:tab("build"),done:(e,x)=>works()||e==="yard"||e==="give"&&!!x&&!!x.k&&!!R.KIND[x.k].mol,inside:{build:[`<p class="o1-tip">Tryk på en fabrik for at se, hvor den betaler sig.</p>`,()=>`.o1-sheet .o1-w-kind[data-v="${pays()}"]:not([aria-disabled])`]}},
    GOODS={id:"goods",gap:5,stay:14,when:()=>works()&&open(2)&&light(),say:()=>`<span>${$D(TEACH2[3])}</span>`,at:tab("race"),done:e=>works()&&(e==="goods"||e==="race"||e==="work")},
    MUSIC={id:"music",gap:7,when:()=>P.S.y>1893&&open(3)&&light(),music:1,done:()=>false};
  // who has chosen once whether there is sound is not asked again
  const chose=()=>{try{return localStorage.getItem("game-one-sound")!==null}catch{return true}};
  const list=()=>[LAB,GOODS,WORKS,CROWNS,...(basic?[PRICE]:[]),...(chose()?[]:[MUSIC])].filter(s=>!saw().includes(s.id));
  const message=()=>({id:"teach",html:cur.say(),icon:"hand",p:2.8,...(cur.region?{r:place().r}:{}),act:{html:`<span>Spring over</span>`,fn:skip},ms:6e5});
  const quiet=()=>{hud.forget("teach");glow&&glow.classList.remove("o1-glow");glow=null;P.board&&lit&&P.board.mark(null);lit=false};
  const shine=e=>{glow&&glow.classList.remove("o1-glow");glow=e;if(e){e.classList.add("o1-glow");if(sheet.el&&sheet.el.contains(e))e.scrollIntoView({block:"nearest"})}};
  function show(s){quiet();cur=s;since=sec;looked=false;
    if(s.music){hud.say({icon:"loud",html:`<span>Vil du have musik?</span>`,act:{html:`<span>Lyd til</span>`,fn:()=>P.noise()},ms:9000,p:2.4});return finish(s)}
    if(sheet.id)return;hud.say(message());
    if(s.region&&P.board){const t=place().r;P.board.mark({regions:R.NAMES.map((_,r)=>({r,text:"",off:r!==t}))});lit=true}
    shine(s.at?s.at():null)}
  // the hint inside a sheet: a line, and the card or button that glows
  function within([tip,at]){const e=sheet.el;if(!e||e.querySelector(".o1-tip"))return;const t=e.querySelector(typeof at==="string"?at:at());if(!t)return;const shop=e.querySelector(".o1-w-shop"),b=e.querySelector(".o1-sb");if(shop&&t.classList.contains("o1-w-kind")){shop.after(el(tip));b.scrollTop=shop.offsetTop-b.offsetTop-6}else b.prepend(el(tip));shine(t)}
  function pick(){if(cur||P.busy||sheet.id||sec<calm)return;const s=L.find(s=>sec-quietFrom>=(s.gap||0)&&(!s.when||s.when()));if(!s)return;if(s.over&&s.over())return finish(s);show(s)}
  function finish(s){L=L.filter(x=>x!==s);if(s.gap)write(2,[...new Set([...saw().filter(Boolean),s.id])].join(","));if(basic&&!L.some(x=>x===BUILD||x===CLOCK||x===PRICE)){basic=false;know(1)}
    if(cur===s){cur=null;quiet();quietFrom=sec}if(!L.length)know(2);else if(!L[0].gap)pick()}
  function skip(){cur=null;L=[];quiet();know(2);hud.idle()}
  const T={get on_(){return!!cur},get learning(){return!!L.length&&P.S.y<1920},get due(){return!cur&&T.learning&&L.some(s=>s.when&&s.when())},get hush(){return!!L.length&&!first()&&P.S.y<1892},line:message,
    begin(){T.stop();if(known(2))return hud.idle();basic=!known(1);sec=quietFrom=calm=0;L=basic?[...(P.S.works.some(w=>w.c===P.me)||!pay()?[]:[BUILD]),CLOCK,...list()]:[CLOCK,...(saw().includes("homes")?[]:[HOMES]),...list()];show(L[0])},
    // a saved game goes on: what belongs to its first years is over
    again(){if(P.S.y<1891)return T.begin();T.stop();if(known(2))return;basic=!known(1);sec=quietFrom=calm=0;L=list().filter(s=>P.S.y<1915||s===WORKS||s===GOODS);if(P.S.y>1950&&works())L=[]},
    on(e,x){if(!L.length)return;
      if(e==="year"){sec+=2.2/P.speed;if(cur&&(cur.stay&&sec-since>=cur.stay||cur.over&&cur.over()))finish(cur);pick();return}
      // a rival speaks, or something weighty has happened: that is the one new thing now
      if(e==="talk"||e==="news"){calm=Math.max(calm,sec+(e==="talk"?6:3));return}
      // after a scene the step that ran comes back when the player has had time to look around
      if(e==="scene"){quietFrom=sec;const s=cur;if(s){if(s.gap&&sec-since>5)return finish(s);cur=null;quiet();if(!s.gap&&P.S.y<1891)show(s);else if(!s.gap)quietFrom=sec-2}return}
      const s=cur;for(const x1 of L.slice())if(x1.done(e,x))finish(x1);
      // who opens Build alone gets the hint about works there too
      if(!cur&&!s&&e==="build"&&L.includes(WORKS)&&P.S.y>=1905&&pays())return within(WORKS.inside.build);
      if(!cur||cur!==s)return;
      if(cur.inside&&cur.inside[e]){looked=true;within(cur.inside[e])}},
    closed(){if(!L.length)return;quietFrom=Math.max(quietFrom,sec-2);if(!cur)return;if(cur===WORKS&&looked)return finish(cur);show(cur)},
    stop(){if(cur)quiet();cur=null;L=[]}};
  hud.root.addEventListener("o1:sheet",e=>{if(!e.detail.id)setTimeout(()=>{if(L.length&&P.S&&P.S.mol&&!sheet.id&&!P.busy)T.closed()},60)});
  return T}
/* made by a program from /assets/js/game/one/teach.js, sha256 f0cbba0f9d5be94a */
