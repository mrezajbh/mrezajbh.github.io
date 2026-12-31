import{$D,$P,$Z}from"../i18n.js";// The page of the game "Mill to Molecule": opens the game over the whole window, follows the clicks, plays the decades and moves the map.
// What the panel shows stands in views.js, the map in stage.js, the council in council.js, the story in story.js, the rules in engine.js.
import {sound} from "../../../../assets/js/game/sound.js";
import {G} from "./data.js";
import * as E from "./engine.js";
import * as L from "./policy.js";
import * as C from "./code.js";
import * as W from "./names.js";
import {launch} from "../../../../assets/js/game/launch.js";
import * as Store from "./store.js";
import * as V from "./views.js";
import {WORLDS,icy} from "./worlds.js";
import {options,letterOf} from "./story.js";
import {createStage,can3d} from "./stage.js";
import {ask,hurry,quiet} from "./ask.js";
import {make,keep} from "./council.js";
import * as B from "./pieces.js";
import * as F from "./cast.js";
import * as M from "./faces.js";
import {check,count} from "./goals.js";
import * as Medal from "./medals.js";
import {createDock,pic,short} from "./dock.js";
import {createMates} from "./mates.js";
import {createPilot} from "./pilot.js";
import {createCoach} from "./coach.js";
import {createLayers} from "./layers.js";
import {think} from "./think.js";
import {columns,stack,curves} from "./charts.js";
import {sig,mt,pct,dec,sum,amount} from "./fmt.js";
import {listing} from "./join.js";
import {ic} from "./icons.js";
import {entry,bench} from "./how.js";
import {g,N,A,K,ALL,AREA,TI,copyP,open,scope,calc,past,halts,REAL,bill} from "./state.js";
const root=document.documentElement,app=document.getElementById("g-app"),q=(s,e=app)=>e.querySelector(s),Q=s=>[...app.querySelectorAll(s)];
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,dark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches,small=()=>innerWidth<760&&!app.classList.contains("lie");
const year=t=>1850+10*t,story=()=>g.mode==="story",say=x=>{q("#g-say").textContent=$Z($D(x))},panelEl=q(".g-panel"),box=q(".g-pc"),dlg=q(".g-dlg");
try{if(localStorage.getItem("game1-view")==="list")g.view="list"}catch(e){}
const plain=()=>{try{return localStorage.getItem("game1-map")==="still"}catch(e){return false}};
const stage=createStage(q(".g-stage"),{calm,night:dark(),flat:plain(),onPick:(i,x,y)=>{if(!dock.tap(i,x,y))touch(i)},onHover:(i,x,y)=>dock.hover(i,x,y),onHero:id=>clock&&clock.hero(id),onFolk:x=>clock&&clock.folk(x),onLive:()=>{if(app.dataset.phase==="sea")return;pads();if(inside)world(0)}});
let clock=null;                                                    // the game by the clock while it runs (play.js)
const onMap=()=>g.phase==="plan"&&g.view==="map",dock=createDock({app,stage,small,calm,live:()=>clock&&clock.L?clock:null,say:x=>say(x),change:(f,p,a)=>clock?clock.change(f,p,a):change(f),ready:()=>clock?clock.ready():onMap()&&!busy,placed:p=>clock?clock.placed(p):coach.see(p.k==="crew"?"crew":"change"),onTake:()=>{if(clock)return;if(g.auto){pilot.stop(true);mates.stop();save();panel()}if(small())lift("peek")},onShelf:()=>signs(),onWords:x=>{if(x!==low){low=x;app.classList.toggle("wds",x);if(small())pads(true)}}});
const note1=document.createElement("button");note1.type="button";note1.className="g-note";note1.dataset.do="sheet";note1.dataset.f="note";note1.hidden=true;app.append($Z($D(note1)));
const heads=document.createElement("div");heads.className="g-heads";heads.hidden=true;app.append($Z($D(heads)));
const doors=document.createElement("div");doors.className="g-see";doors.setAttribute("role","group");doors.setAttribute("aria-label","Hvis Danmark siden viser");doors.hidden=true;app.append($Z($D(doors)));
let inside=false,sheet="half",asked=-1,later=0,press=false,film=0,busy=0,low=false;

// the agents that play beside the player
const mates=createMates({dock,stage,app,small,calm,teach:()=>coach.see("plan"),say:x=>say(x),on:onMap,lift:x=>lift(x),change:f=>change(f),draw:sec=>draw(sec),set:P=>{g.P=P;calc()},busy:x=>x===undefined?busy:busy=x,council:who=>own(who).then(x=>x.plan),heard:()=>{signs();const u=q(".g-wish",box);if(u){u.innerHTML=$Z($D(V.wanted()));q(".g-wh",box).hidden=!u.innerHTML}}});
// the foreman shows a new player the first steps
const coach=createCoach({app,dock,say:x=>say(x),t:()=>g.S.t,on:()=>onMap()&&!busy&&!g.auto&&!dlg.open&&!dock.armed,known:()=>{try{return +localStorage.getItem("game1-hand")>2}catch(e){return true}},idle:()=>g.turns.length>0&&B.idle().length>0&&B.idle().length<A,people:()=>DO.shelf("people")});
// one of them plays on by itself, decade after decade, until the player takes over
const pilot=createPilot({panel:panelEl,mates,own:who=>own(who),play:()=>play(),land:()=>land(),next:()=>next(),draw:sec=>draw(sec),on:onMap,calm,small,say:x=>say(x),
  stopped:()=>{clearTimeout(g.timer);save();if(g.phase==="plan"){draw(.3);mates.wishes();dock.words("<b>Du spiller igen</b><span class=\"wy\">Det, der ligger på kortet, bliver der. Ændr, hvad du vil, eller spil årtiet.</span>",6000)}else{dock.gone();if(g.phase==="report"){if(small())lift("half");panel()}}}});
// the layers of the map: people, needs, plants, wind and room, of the plan or of the Denmark that is shown
const layers=createLayers({stage,close:ic("close",18),words:(h,ms,end)=>dock.words(h,ms,end),hush:()=>dock.gone(),signs:()=>signs(),moved:()=>{app.classList.toggle("lyr",!!layers.on);if(layers.on)app.classList.remove("opn");pads(small())},say:x=>say(x),x:()=>{if(g.phase==="plan"||clock)return{now:g.S,S:g.R,R:g.last,t:g.S.t};const S=other()?.S||g.S;return{now:S,S,R:S.last,t:Math.max(0,S.t-1)}}});
// ---------- the picture of the state: bar, line of time, panel, map
function bar(){const f=focused(q(".g-bar"));q(".g-bar").innerHTML=$Z($D(V.bar(other())));q(".g-time").innerHTML=$Z($D(V.time()));refocus(q(".g-bar"),f)}
const focused=el=>el.contains(document.activeElement)?document.activeElement.dataset.f:null,refocus=(el,f)=>f&&el.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true});
const SHOW={letter:V.letter,council:V.council,plan:V.plan,run:V.run,report:()=>V.report(dark()),end:()=>V.ending(app,dark())};
let shownAs="";
function panel(){
  if(!SHOW[g.phase])return;const f=focused(box),o=other(),as=g.phase+g.S.t+g.tab+g.seen,at=q(".g-body",box)?.scrollTop||0;
  box.innerHTML=$Z($D(o?V.report(dark(),o):SHOW[g.phase]()));app.dataset.phase=g.phase;
  const tb=q(".g-tabs",box),on=tb&&tb.querySelector("[aria-selected=true]");if(tb&&tb.scrollWidth>tb.clientWidth+1)tb.scrollLeft=on.offsetLeft-(tb.clientWidth-on.offsetWidth)/2;   // narrow windows: the open tab stays in view
  if(as===shownAs)q(".g-body",box).scrollTop=at;shownAs=as;refocus(box,f);V.walk(box,calm());if(g.phase==="end"&&!o)charts();
}
// a visit: while a report or the end is open, bar, panel and map show the Denmark of an agent in the race, or the real one: {S: the state, was: the state ten years before, x: its choices}
const visits=()=>g.race&&!g.watch&&!g.shown&&["report","end"].includes(g.phase),ready=w=>!w||w==="real"||g.race[w].S.t===g.S.t&&!!g.race[w].was;let real=null,left=0;
function other(){
  const w=g.seen;if(!w||!visits()||!ready(w))return null;if(w!=="real"){const x=g.race[w];return{S:x.S,was:x.was,x:x.T.at(-1)}}
  if(real?.S.t!==g.S.t){let s=E.start(),b=s;while(s.t<g.S.t){b=s;s=E.step(s,L.history(s))}real={S:s,was:b}}return real;
}
function see(w){
  if(!visits()||!ready(w)||w===g.seen)return;const b=q(".g-body",box);if(!g.seen)left=b.scrollTop;g.seen=w;if(small())lift(w?"peek":"half",true);draw(1.1);pads();
  q(".g-body",box).scrollTop=w?0:left;say(w?`${$D(V.whose(w))}. ${$D(mt(other().S.last.co2.net))} millioner ton drivhusgasser om året.`:"Dit Danmark.");
}
function gates(){const on=!!visits();doors.hidden=!on;app.classList.toggle("seen",on&&!!g.seen);if(!on)return;const f=focused(doors);doors.innerHTML=$Z($D(V.doors(ready)));refocus(doors,f)}
function world(sec=.9){
  const o=other();if(o){stage.show({s:o.S,t:o.S.t-1,R:o.S.last},sec);stage.names(ALL.map(a=>({say:`${$D(AREA[a])}: lever som Danmark i ${$D(Math.floor(o.S.clock[a]))}`})));return}
  const plan=!!g.R&&(g.phase==="plan"||g.phase==="council"),S=g.S,t=S.t;
  stage.show(plan?{s:g.R,t,R:g.last,before:S}:{s:S,t:Math.max(0,t-1),R:S.last,crews:sec>1.9?g.crews:null},sec);
  stage.names(ALL.map(a=>{const r=plan?g.last.area[a]:null,stop=!!r&&r.asked>r.from+.01&&r.to<r.asked-.05;return{stop,say:`${$D(AREA[a])}: lever som Danmark i ${$D(Math.floor(S.clock[a]))}${stop?`, dens vækst stopper: ${$D(W.NEED[r.stop])}`:""}`}}));
}
// below the names while one plans: the builders of a town, and small pictures of what is new there, plants first; both can be dragged to another town (dock.js)
const sign=x=>`<i class="g-pp${x.gw<0?" shut":""}" data-p="${x.p.id}"${x.gw<0?' data-s="1"':""} title="${x.gw<0?"Lukker: ":""}${short(x.p)}${x.p.k==="n"?", "+amount(x.p.v,Math.abs(x.gw)):""}">${/^[nhwrif]$/.test(x.p.k)?$D(pic(x.p)):`<i class="g-bg">${$D(ic(B.iconOf(x.p),13))}</i>`}</i>`;
function signs(){
  if(layers.on){layers.again();return}if(clock){clock.signs();return}
  if(!onMap()){stage.below(null);return}const men=dock.tab==="people",idle=new Set(B.idle()),want=new Set((!g.auto&&g.wish||[]).map(x=>x.a)),many=ALL.filter(halts).length,halt=a=>many<=A/2&&halts(a);      // when most towns stop, the country lacks something: then the words beside the map say it
  stage.below(ALL.map(a=>{const c=g.P.crew?g.P.crew[a]:1,l=B.list(a).filter(x=>x.p.k!=="crew").sort((x,y)=>(y.p.k==="n")-(x.p.k==="n")),m=small()?2:3,off=!c&&!idle.has(a)&&B.busy().includes(a);
    return(men||c!==1?`<i class="g-cr${idle.has(a)?" idle":""}${c?"":" none"}${off?" off":""}">${$D(ic("crew",men?18:14))}${c===1?"":$D(c)}</i>`:"")+(halt(a)||want.has(a)?`<i class="g-may${halt(a)?" halt":""}">${$D(F.face([a,g.S.t],halt(a)?"sad":"calm"))}</i>`:"")+(l.length?`<i class="g-bs">${l.slice(0,m).map(sign).join("")}${l.length>m?`<b>+${$D(l.length-m)}</b>`:""}</i>`:"")}),men);
}
q(".g-names").addEventListener("click",e=>{if(onMap()&&!busy&&!dock.armed&&e.target.closest(".g-may")&&mates.ask(+e.target.closest(".g-nm").dataset.v)){e.stopPropagation();e.preventDefault()}},true);
function draw(sec){bar();panel();world(sec);gates();tip();app.dataset.view=g.view;dock.settle(box);if(onMap())dock.draw();signs();const n=onMap()?V.note():"";note1.hidden=!n;note1.innerHTML=$Z($D(n));const f=focused(heads);heads.innerHTML=$Z($D(onMap()&&!g.auto?V.heads():""));heads.hidden=!heads.innerHTML;refocus(heads,f)}
// a new page of the panel: from its first line, with the heading in focus
function turnTo(phase,sec){if(phase!=="plan"){dock.hide();mates.stop();waits.length=0}g.phase=phase;g.seen="";tipOf=-1;draw(sec);pads();const b=q(".g-body",box);if(b)b.scrollTop=0;if(!document.activeElement?.closest(".g-pil"))q('[data-f="head"]',box)?.focus({preventScroll:true});q(".g-out").hidden=phase!=="plan"||g.at<0}
// ---------- the free part of the map, and the sheet of small screens
const PEEK=232;                                                   // height of the sheet that holds the build bar and the button to play (game.css: --peek)
function pads(soft){
  if(clock&&inside){clock.pads(soft);return}
  const w=app.clientWidth,h=app.clientHeight;
  if(!inside){stage.pad(w>=760?{l:Math.min(w*.42,660),r:w*.01,t:14,b:26}:{l:0,r:0,t:10,b:h*.46});return}
  const t=q(".g-bar").offsetHeight+10;
  if(small())stage.pad({l:0,r:0,t:t+4+(low&&onMap()?layers.on?Math.max(h<=700?0:152,q(".g-bub").offsetHeight+8):84:0)+(g.seen?52:0),b:sheet==="peek"?onMap()?PEEK:g.phase==="run"?190:116:Math.round(h*(g.phase==="letter"?.62:.54))},soft===true);
  else{const line=q(".g-time");stage.pad({l:layers.on&&w>1100?324:0,r:panelEl.offsetWidth+22,t:onMap()?line.offsetTop+line.offsetHeight+4:t,b:onMap()?dock.el.offsetHeight+18+(layers.on&&w<=1100?q(".g-bub").offsetHeight+48:0):46})}
}
function lift(x,quietly){if(x===sheet&&app.dataset.sheet===x)return;sheet=x;app.dataset.sheet=x;if(small()&&x!=="full"&&!quietly)pads()}
{const grip=q(".g-grip");let d=null;
  grip.addEventListener("pointerdown",e=>{d={y:e.clientY,h:panelEl.offsetHeight,m:0,l:e.clientY,t:e.timeStamp,v:0};grip.setPointerCapture(e.pointerId);panelEl.style.transition="none"});
  grip.addEventListener("pointermove",e=>{if(!d)return;const dy=d.y-e.clientY;d.m=Math.max(d.m,Math.abs(dy));d.v=.7*d.v+.3*(d.l-e.clientY)/Math.max(1,e.timeStamp-d.t);d.l=e.clientY;d.t=e.timeStamp;panelEl.style.height=Math.max(96,Math.min(app.clientHeight-q(".g-bar").offsetHeight-8,d.h+dy))+"px"});
  const end=e=>{if(!d)return;const h=panelEl.offsetHeight/app.clientHeight+d.v*.22,m=d.m;d=null;panelEl.style.transition="";panelEl.style.height="";if(m<6)lift({peek:"half",half:"full",full:"half"}[sheet]);else lift(h<.32?"peek":h<.72?"half":"full")};
  grip.addEventListener("pointerup",end);grip.addEventListener("pointercancel",end);grip.addEventListener("click",e=>{if(!e.detail)lift({peek:"half",half:"full",full:"peek"}[sheet])});
  box.addEventListener("scroll",e=>{if(sheet==="half"&&small()&&e.target.classList?.contains("g-body")&&e.target.scrollTop>26)lift("full")},true)}
// ---------- into the game and out of it
const others=()=>[...document.body.children].flatMap(e=>e.contains(app)?[...e.querySelectorAll(":scope .sec")]:[e]).filter(e=>!e.contains(app)&&!/^(SCRIPT|STYLE|LINK)$/.test(e.tagName));
function enter(){
  if(inside)return;inside=true;film++;root.classList.add("gm-play");app.classList.add("play");for(const e of others())e.inert=true;if(!(history.state&&history.state.gm))history.pushState({gm:1},"");
  past();stage.free(true);stage.live();
}
function leave(){
  if(!inside)return;if(coast){coast.back();return}if(room1){room1.back();return}if(seas){const x=seas;seas=null;x.back();return}inside=false;halt1();clearTimeout(g.timer);g.watch=0;pilot.stop(true);mates.stop();quiet();if(dlg.open)dlg.close();root.classList.remove("gm-play");app.classList.remove("play");for(const e of others())e.inert=false;delete app.dataset.phase;
  g.phase="intro";box.innerHTML="";stage.free(false);stage.home();pads();hero();scrollTo({top:0,behavior:"instant"});if(/^#(g=|world-|mission-|campaign|lab|earth|flood|control)/.test(location.hash))history.replaceState(null,"",location.pathname);q(".g-hero .btn:not([hidden])")?.focus({preventScroll:true});
}
if(history.state&&history.state.gm)history.replaceState(null,"");
addEventListener("popstate",()=>{if(inside&&!(history.state&&history.state.gm))leave()});
// ---------- the decades
const text=()=>C.join(g.turns,g.S.world);
const save=()=>{if(!g.watch&&!g.shown&&!(g.auto&&g.turns.every(x=>x[0]==="~")))Store.keep(g.S.t<N&&g.turns.length?{g:text(),m:g.mode,o:g.said.map(x=>x<0||x===undefined?"x":x).join("")}:null)};
function step(P,helped,option=-1){g.turns.push(C.encodeTurn(g.S,P,helped));g.said.push(option);go(P);save();race()}
// ten years: the crews are looked at before, the rest after them
const go=P=>{const hands=!!P.crew&&!B.idle(P).length,s=g.S=E.step(g.S,P);g.power.push(s.last.power);g.gas.push(s.last.co2);g.stars.push(check(s,g.path));g.facts.push(Medal.facts(s,g.path,hands))};
// the medals of this game, and which of them are new in the cabinet. Who watches, or looks at the game of another, wins none
function medals(){
  g.fresh=[];if(g.watch||g.shown)return;const mine=t=>!!g.turns[t]&&g.turns[t][0]!=="~",end=g.S.t>=N;
  g.won=Medal.won(g.facts,mine,g.rfacts);if(end)Object.assign(g.won,Medal.finals({F:g.facts,own:mine,mode:g.mode,world:g.S.world,deg:g.S.deg,real:g.realIn,rivals:RIVALS.map(w=>g.race&&g.race[w].S.t>=N?g.race[w].S.deg:undefined)}));g.fresh=Medal.keep(g.won,end?g.S.deg:null);
}
// the game by the clock comes with its own modules and style sheet, only when somebody plays it
let kit=null;const halt1=()=>{const c=clock;clock=null;c&&c.stop()};
const bring=()=>kit=kit||Promise.all([import("./play.js"),...["live","cities","impact"].map(name=>new Promise(ok=>{const l=document.createElement("link");l.rel="stylesheet";l.href=`../assets/css/${name}.css`;l.onload=l.onerror=ok;document.head.append($Z($D(l)))}))]).then(x=>x[0]).catch(e=>{kit=null;throw e});
async function live(x){
  shut();wipe({mode:"live"});g.view="map";g.phase=app.dataset.phase="live";enter();box.innerHTML="";note1.hidden=heads.hidden=doors.hidden=q(".g-out").hidden=true;app.classList.remove("seen");tipOf=-1;dock.hide();mates.stop();waits.length=0;stage.home();const my=++film;let P;try{P=await bring()}catch(e){say("Siden kom ikke frem.");leave();return}if(!inside||my!==film)return;
  clock=P.createPlay({app,stage,dock,small,calm,dlg,shut,show,dark:x=>{stage.night(x);nightButton()},say:x=>say(x),sound:()=>DO.sound(),lab:v=>lab(v),flood:(id,x)=>flood(id,x),control:(w,x)=>control(w,x),amount,medals,medal:k=>V.won1(k),why:v=>DO.why(v),chart:(k,el)=>k==="power"&&g.power.length&&powerChart(el),finish:()=>{halt1();finish()},saved:()=>!!Store.load(),council:who=>{if(asked!==g.S.t)council([g.opt]);return own(who).then(x=>x.plan)},
    save:l=>Store.keep(g.S.t<N&&(g.turns.length||l.save.checkpoint)?{g:text(),m:"live",o:"",l}:null)});clock.open(x);
}
const wipe=o=>{dock.disarm();halt1();clearTimeout(g.timer);quiet();Object.assign(g,{S:E.start(o.world||0),P:null,R:null,last:null,turns:[],said:[],power:[],gas:[],stars:[],facts:[],won:{},fresh:[],was:null,early1:false,race:null,wish:[],at:-1,tab:"homes",watch:0,sent:false,shown:false,script:null,opt:-1,who:"",mine:null,adv:{},auto:"",hand:{},...o});asked=-1;V.rest();M.calmDown();pilot.show()};
g.read=(s,x)=>C.decodeTurn(s,x);
function begin(to,mode,world=0,auto=""){wipe({mode,world,auto});enter();while(g.S.t<to)step(L.history(g.S),true);next()}
function next(){
  const ahead=g.auto&&asked===g.S.t;                                    // the agents have been thinking since the last decade ended
  stage.home();Object.assign(g,{at:-1,P:null,R:null,last:null,opt:-1,who:"",mine:null,adv:ahead?g.adv:{},undo:[],helped:false,own:false});if(!ahead)asked=-1;
  if(g.auto){fresh();if(!ahead)council([-1]);toPlan();pilot.turn();return}
  if(story()){const x=letterOf(g.S);if(x.at!==undefined&&!calm())stage.visit(x.at,x.near||1.6);council(options(g.S).map((o,i)=>o.no?-1:i).filter(i=>i>=0));lift("half");turnTo("letter",.9);F.speak(q(".g-wr .g-fg",box),2800);F.load("team","teams","mayor"+F.times(g.S.t)+"s","stand");say(`Brevet fra ${$D(year(g.S.t))}'erne.`)}else{fresh();council([-1]);toPlan();first()}
}
const toPlan=()=>{lift(g.view==="map"?"peek":"half");dock.fresh();turnTo("plan");if(g.view==="map"&&!g.auto){mates.wishes();if(!g.adv[g.opt])council([g.opt])}};
const first=()=>coach.see("plan");                                       // the foreman shows how it goes
function fresh(){g.P=E.plan(g.S);g.undo=[];g.helped=false;g.own=false;calc();if(g.tab==="ptx"&&!V.PTX.some(k=>open(k,g.last.known)))g.tab="homes"}
// ---------- the race: three agents play the decades that the player has played, one after the other, each in its own game
const RIVALS=["treasurer","engineer","forester"];
function race(){
  if(g.watch||g.shown||!g.turns.length)return;const n0=g.turns.findIndex(x=>x[0]!=="~");if(n0<0)return;
  if(!g.race){let s=E.start(g.S.world);for(let i=0;i<n0;i++)s=E.step(s,C.decodeTurn(s,g.turns[i]));const r=g.race={from:n0};for(const w of RIVALS)r[w]={S:s,T:[],log:[],on:false}}
  for(const w of RIVALS)run(g.race,w);
}
async function run(r,w){
  const x=r[w];if(x.on)return;x.on=true;while(g.race===r&&x.S.t<g.S.t){const y=await think("race:"+w,{s:x.S,who:w});if(g.race!==r)return;x.was=x.S;x.S=y.S;x.T.push(y.x);x.log.push([y.S.deg,y.S.wel/y.S.ref,count(check(y.S,g.path))]);if(["report","end"].includes(g.phase)&&x.S.t===g.S.t){ranked();gates()}}x.on=false;if(g.race===r&&g.phase==="end")honours();
}
// the agents may still be playing when the game ends: the medal for the race comes when all three are home
function honours(){const old=g.fresh;medals();g.fresh=[...new Set([...old,...g.fresh])];const e=q(".g-mrow",box);if(e){const f=focused(e);e.outerHTML=$Z($D(V.honours()));refocus(box,f)}}
function ranked(){const e=q(".g-race",box);if(e){const d=document.createElement("div");d.innerHTML=$Z($D(V.race(g.phase==="end")));const f=focused(e);e.replaceWith(d.firstChild);refocus(box,f);V.walk(box,calm())}}
// ---------- the council calculates away from the page
function council(list){g.adv={};asked=g.S.t;ask(g.S,list,hear)}
function hear(m){
  const o=g.adv[m.i]=g.adv[m.i]||{},x=o[m.who];if(x&&(x.taken||x.done))return;o[m.who]={plan:m.plan,fine:m.fine,done:m.done,tried:m.tried};
  for(let i=waits.length-1;i>=0;i--){const P=waits[i][0]();if(P)waits.splice(i,1)[0][1](P)}if(g.phase==="council"&&g.opt===m.i)soon();
}
// the plan of a member of the council for this decade, as soon as it is found
const waits=[];
const own=who=>new Promise(ok=>{const have=()=>{const x=g.adv[g.opt]?.[who];return x&&(x.done||x.taken)?x:null},P=have();if(P)return ok(P);waits.push([have,ok]);if(asked!==g.S.t||!g.adv[g.opt])council([g.opt])});
const soon=()=>{if(later)return;later=setTimeout(()=>{later=0;if(g.phase!=="council")return;if(press){soon();return}panel()},140)};
function toCouncil(){g.ready=false;turnTo("council");setTimeout(()=>{g.ready=true;if(g.phase==="council")soon()},1300)}
function takePlan(P){g.P=copyP(P);g.helped=false;g.undo=[];calc()}
// ---------- a decade passes
function play(){
  if(!g.P||g.phase==="run")return;const was=g.S;coach.see("play");quiet();g.crews=g.P.crew||null;step(g.P,g.helped,story()?g.opt:-1);medals();if(g.auto&&g.S.t<N){g.opt=-1;council([-1])}else if(story())g.early=V.early(g.S.t);pass(was);
}
function pass(was){
  g.at=-1;g.R=null;g.was=was;stage.home();clearTimeout(g.timer);const R=g.S.last;
  if(calm()||g.watch||g.auto&&pilot.quick){land(was);return}
  lift("peek");turnTo("run",2.3);stage.swing(3.3);stage.round(3.3,icy(was));stage.rise(ALL.map(a=>Math.round(g.S.clock[a]-was.clock[a])));g.timer=setTimeout(()=>land(was),stage.flat?1500:3500);
  say(`${$D(dec(R.t))}: ti år går.`);
}
function land(){
  clearTimeout(g.timer);stage.swing(0);stage.round(0);if(g.S.t>=N){finish();return}
  lift(g.auto&&small()?"peek":"half",g.watch);turnTo("report",g.watch||g.auto&&pilot.quick?1.6:.3);const R=g.S.last;say(`${$D(dec(R.t))} spillet. ${$D(mt(R.co2.net))} millioner ton drivhusgasser om året.`);if(!g.watch&&!pilot.quick)R.area.forEach((r,a)=>{const on=r.to-r.from>=9.95||r.to>=E.LAST-.05,no=r.asked>r.from+.01&&r.to<r.asked-.05;if(on||no)setTimeout(()=>g.phase==="report"&&!g.seen&&stage.pop(a,F.face([a,R.t],on?"glad":"sad"),"fc"),calm()?0:120*((a*5)%13))});if(g.watch)g.timer=setTimeout(auto,calm()?4200:3400);else if(g.auto)pilot.landed();
}
function finish(){
  const r=E.result(g.S);g.at=-1;if(g.auto){if(g.turns.every(x=>x[0]==="~"))g.shown=true;pilot.stop(true);dock.gone()}if(!g.shown&&!g.watch)Store.done({g:text(),deg:+r.deg.toFixed(3),stars:r.stars,at:Date.now()});if(g.watch){g.watch=0;g.shown=true}lift("full");turnTo("end",.6);say("Spillet er slut.");
}
// the real Denmark, or a finished game, decade by decade
function watch(script,world=0){wipe({mode:"engineer",script,world,watch:1});enter();stage.home();auto()}
function auto(){if(!g.watch)return;const x=g.script&&g.script[g.S.t],P=x?C.decodeTurn(g.S,x):L.history(g.S);g.crews=P.crew||null;step(P,x?x[0]==="~":true);pass(g.S)}
function resume(text,show,o){
  const{version,world,turns:T}=C.split(text);wipe({mode:o&&o.m||"engineer",shown:!!show,early1:version<C.VERSION,world});past();   // a game of the first edition: its choices are played with the rules of today
  T.forEach((x,i)=>{const P=C.decodeTurn(g.S,x,version);g.turns.push(version<C.VERSION?C.encodeTurn(g.S,P,P.helped):x);g.said.push(o&&o.o&&/\d/.test(o.o[i])?+o.o[i]:-1);go(P)});enter();race();if(g.S.t>=N){medals();finish()}else next();
}
// ---------- the plan by hand
function change(f,kept){g.undo.push([copyP(g.P),g.helped]);if(g.undo.length>60)g.undo.shift();const b=M.base();f(g.P);if(!kept)g.helped=false;g.own=true;calc();M.react(b);draw();if(onMap()&&!g.auto)mates.wishes()}
function pick(i){g.at=i;q(".g-out").hidden=i<0;i<0?stage.home():stage.select(i);if(i>=0&&small()&&sheet==="full")lift("half");draw()}
let tipOf=-1;
function touch(i){                                              // a click on the map: plan the town alone, or just say how it lives
  if(seas||coast||room1)return;
  if(clock){clock.touch(i);return}
  if(dock.armed){dock.tap(i);return}if(onMap()&&(busy||g.auto))return;
  if(g.phase==="plan"){pick(i<0||i===g.at?-1:i);return}
  tipOf=i===tipOf?-1:i;if(tipOf>=0)stage.select(i);else stage.home();tip();
}
function tip(){const e=q(".g-tip"),on=tipOf>=0&&inside&&g.phase!=="plan";e.hidden=!on;if(on)e.innerHTML=$Z($D(V.tip(tipOf,other()?.S)))}
// ---------- charts, and what a number means
const T20=Array.from({length:N},(_,t)=>year(t)),fig=(el,cap)=>{const f=document.createElement("figure");f.className="g-ch";f.innerHTML=$Z(`<figcaption>${$D(cap)}</figcaption>`);el.append($Z($D(f)));return f};
const GAS=[["Landbrug","p0",x=>x.farms],["Jorde og gamle skove","p1",x=>x.land],["Naturgas","p4",x=>x.gas],["Kul og tørv","p5",x=>x.coal+x.peat],["Cement, affald og det, der kommer fra udlandet","p3",x=>x.cement+x.waste+x.abroad+x.fertiliser],["Olie","p6",x=>x.oil],["Optaget af skove og jorde, eller lagret","pn",x=>x.forest+x.char+x.wet+x.stored+(x.carbon||0)]];
const co2Chart=el=>stack(fig(el,"Drivhusgasser, millioner ton om året regnet som CO₂"),{x:T20,names:GAS,rows:g.gas.map(x=>GAS.map(n=>n[2](x))),real:T20.map((_,t)=>REAL(t)),unit:"Mt om året",f:mt,label:"Stablede søjler med hvert årtis drivhusgasser efter kilde, og en linje ved summen med Danmarks virkelige valg. Tabellen nedenfor indeholder værdierne.",none:"Intet årti spillet endnu."});
const powerChart=el=>{const S=[["Træ og halm","p0",p=>p.wood],["Vind","p1",p=>p.wind+p.sea],["Kernekraft","p7",p=>p.nuclear],["Sol","p2",p=>p.sun],["Vandløb, brint og fra udlandet","p3",p=>p.water+p.h2+p.imp],["Olie","p6",p=>p.oil],["Kul","p5",p=>p.coal],["Gas","p4",p=>p.gas]];stack(fig(el,"Strøm efter kilde, TWh om året"),{x:T20,names:S,rows:g.power.map(p=>S.map(x=>x[2](p))),unit:"TWh",f:x=>sig(x,2)})};
const WHY={
  money:el=>columns(fig(el,"Brugt budget, %"),{x:T20,you:g.S.log.map(l=>100*l.cost/l.purse),real:T20.map((_,t)=>t<E.BILL.length?100*bill(t)/E.LAW:null),unit:"% af budgettet",f:x=>sig(x,2)}),
  co2:el=>{co2Chart(el);powerChart(el)},
  heat:el=>{let c=0;columns(fig(el,"Opvarmning siden 1850, °C"),{x:T20,you:g.S.log.map(l=>c+=l.deg),real:T20.map((_,t)=>t<=L.LASTREAL?g.degs[t]:null),unit:"°C",f:x=>x.toFixed(2)})},
  life:el=>columns(fig(el,"Indkomst tilbage efter energiregningen, mere eller mindre end de virkelige danskeres, %"),{x:T20,you:g.S.log.map(l=>100*(l.wel-1)),real:T20.map(()=>null),unit:"% af de virkelige danskere",f:x=>(x>0?"+":"")+x.toFixed(1).replace("-","−")}),
  town:el=>el.insertAdjacentHTML("beforeend",$Z(V.clocks()))};
function charts(){const el=q(".g-charts",box);if(!el||el.childElementCount)return;co2Chart(el);powerChart(el);beside(el);beyond()}
// who follows, and the stress test: loaded and computed when the end page is open and one scrolls to them
let trial=null;
async function beyond(){
  trial&&trial();trial=null;const who=q(".g-who",box),trl=q(".g-trl",box),T=text(),w=g.S.world,n0=g.turns.findIndex(x=>x[0]!=="~");
  import("./lifecycle-view.js").then(({mountInventory})=>{
    if(g.phase==="end"&&who.isConnected&&text()===T)mountInventory(who,T,g.S);
  }).catch(e=>console.warn(e));
  const M=await import("./after.js"),B=await import("./worldpage.js").then(x=>x.best()).then(x=>x[w]).catch(()=>null);
  if(g.phase!=="end"||!who.isConnected||text()!==T)return;M.question(who,g.S,Math.max(0,n0),g.shown?"dette Danmark":"dit Danmark");
  if(w&&B&&!g.shown){const e=q(".g-bst",box);if(e)e.textContent=$Z(` Computerspillernes bedste spil i denne verden: ${$D(B.deg.toFixed(2))} °C.`)}
  const go=()=>{trial=M.stress(trl,T,{beside:B?`Computerspillernes bedste spil holder i ${$D(B.holds)}, Danmarks virkelige valg i ${$D(B.realHolds)}.`:"",mine:!g.shown,end:n=>{if(!g.shown)Store.mark(T,{holds:n})}})};
  const see=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){see.disconnect();if(trl.isConnected)go()}},{root:q(".g-body",box),rootMargin:"200px"});M.promise(trl);see.observe(trl);
}
// the choices of the finished game beside those of the best game of the computer players (or, for that game itself, beside the real Denmark)
async function beside(el){
  const T=g.turns.slice(),n0=T.findIndex(x=>x[0]!=="~"),late=n0>=17;let F,Z,J;
  const w=g.S.world;try{[F,Z,J]=await Promise.all([import("./shares.js"),import("./strips.js"),lessons()]);if(w){const B=(await(await import("./worldpage.js")).best())[w];J={...J,late:null,full:{best:{g:B.g,strip:B.strip}}}}}catch(e){return}
  if(g.phase!=="end"||text()!==C.join(T,w)||!el.isConnected||el.querySelector(".g-cmp"))return;
  const top=(late&&J.late||J.full).best,same=top.g===C.join(T,w),a=F.decades(s=>C.decodeTurn(s,T[s.t]),w),b=same?J.real.strip:top.strip,A1=n0<0?"Det virkelige Danmark":g.shown?"Dette spil":"Dit Danmark",B1=same?"Det virkelige Danmark":w?"Bedste spil her":`Bedste spil fra ${late&&J.late?2020:1850}`,D=same?[]:Z.ahead(a,b,Math.max(0,n0)).slice(0,4);
  const f=document.createElement("figure");f.className="g-ch g-cmp";f.innerHTML=$Z(`<figcaption>Valg for valg ved siden af ${same?"det virkelige Danmark":"computerspillernes bedste spil"}</figcaption>${D.length?`<p>Det bedste spil var tidligere her: ${$D(listing(D.map(x=>`${x.name.replace(/^(?!Power|CO)./,c=>c.toLowerCase())} ${x.there?`i ${$D(x.there)}'erne`:`før ${$D(year(n0))}`} (${n0<0?"Danmark":g.shown?"dette spil":/*t*/"du"}: ${x.here?`${$D(x.here)}'erne`:/*t*/"aldrig"})`)))}. Der tælles det årti, hvor et valg når halvdelen af sin skala.</p>`:""}${$D(Z.table(a,b,A1,B1))}<p>Andel af behovet eller af den lavede strøm. <a href="game-lessons.html">Hvad spillene lærer os</a></p>`);
  el.append($Z($D(f)));Z.notes(f);
}
let lessonsOf=null;const lessons=()=>lessonsOf=lessonsOf||fetch("../assets/data/game-lessons.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
// ---------- small windows over the game: chest, letters read again, menu, what a number means
function show(html,cls){
  dlg.className="g-dlg d-"+cls;q(".g-dc",dlg).innerHTML=$Z($D(html));if(!dlg.open)dlg.showModal();q(".g-dc",dlg).scrollTop=0;q('[data-f="head"]',dlg)?.focus({preventScroll:true});
}
let bookN=0,back="";                                               // back: the way from the book to the technology tree, when one came from there
async function how(id){
  if(dlg.classList.contains("d-tree"))back=`<button type="button" class="g-lnk" data-do="tree" data-v="${q('.gt-n[aria-pressed=true]',dlg)?.dataset.v??""}" data-f="hback">Tilbage til teknologitræet</button>`;
  const n=++bookN,late=setTimeout(()=>n===bookN&&show("<h2 tabindex=\"-1\" data-f=\"head\">Teknologibogen</h2><p>Åbner bogen.</p>","how"),250);
  try{const h=await entry(id);if(n===bookN)show(back+h,"how")}catch(e){if(n===bookN)show("<h2 tabindex=\"-1\" data-f=\"head\">Teknologibogen</h2><p>Siden kom ikke frem. <a href=\"game-book.html\" target=\"_blank\" rel=\"noopener\">Åbn den her</a>.</p>","how")}clearTimeout(late);
}
async function desk(id){
  const n=++bookN,head="<h2 tabindex=\"-1\" data-f=\"head\">Ingeniørens bord</h2>",late=setTimeout(()=>n===bookN&&show(`${$D(head)}<p>Et øjeblik.</p>`,"desk"),250);
  try{const b=await bench(id);if(n===bookN){show(b.html,"desk");b.put(dlg);q('[data-f="head"]',dlg)?.focus({preventScroll:true})}}catch(e){if(n===bookN)show(`${$D(head)}<p>Siden kom ikke frem. <a href="game-desk.html" target="_blank" rel="noopener">Åbn den her</a>.</p>`,"desk")}clearTimeout(late);
}
// a window that is filled in two steps: at once, and again when the results of the computer players have arrived
function room(cls,f){const n=++bookN;f((h,again)=>{if(n!==bookN)return;if(!again)return show(h,cls);const b=q(".g-dc",dlg),y=b.scrollTop,x=focused(b);b.innerHTML=$Z($D(h));b.scrollTop=y;refocus(b,x)})}
// the laboratory: the shelf with the experiments, or one of them (lab/lab.js). The map behind stands still meanwhile. What a new star brings in the game by the clock says play.js
let labs=null,trying=null;
async function lab(id){
  const n=++bookN;labs=labs||import("./lab/lab.js").then(async m=>{await m.ready();return m});
  try{const m=await labs;if(n!==bookN)return;trying?.gone();trying=null;if(!m.X[id]){show(m.list(),"labs");return}show(m.page(id),"lab");stage.stop(true);
    trying=m.begin(q(".la-w",dlg),id,{calm,plain:()=>false,won:(i,k)=>clock?clock.learned(i,k):0,brings:k=>clock?clock.brings(k):"",go:lab,back:clock?"Tilbage til spillet":"Luk",end:()=>{if(!dlg.open||!q(".la-w",dlg))stage.stop(false)}});
  }catch(e){console.warn(e);labs=null;if(n===bookN)show("<h2 tabindex=\"-1\" data-f=\"head\">Laboratoriet</h2><p>Det kom ikke frem. Prøv igen.</p>","how")}
}
// the Earth of the game: all people live like the Danes of this game (earth.js). The sea on the map: sea.js
const sheets={},styles=n=>sheets[n]=sheets[n]||new Promise(ok=>{const l=document.createElement("link");l.rel="stylesheet";l.href=`../assets/css/${n}.css`;l.onload=l.onerror=ok;document.head.append($Z($D(l)))});
let earths=null;
async function earth(){
  const n=++bookN,late=setTimeout(()=>n===bookN&&show("<h2 tabindex=\"-1\" data-f=\"head\">Dit Danmarks Jord</h2><p>Et øjeblik: Jorden beregnes 500 gange.</p>","earth"),200);earths=earths||Promise.all([import("./earth.js"),styles("earth")]).then(async([m])=>{await m.load();return m});
  try{const m=await earths,left=!inside&&!clock&&Store.load(),T=inside||clock?text():left&&C.split(left.g).turns.length?left.g:"",who=!T?"real":inside&&g.shown?"it":"you";if(n!==bookN)return;trying?.gone();trying=null;show(m.page(who,T,!stage.flat),"earth");stage.stop(true);
    trying=m.begin(q(".er",dlg),{text:T||m.danes(),who,calm,src:"../assets/img/game/globe",sea:(x,m)=>sea(x,{m,words:who==="you"?"din Jord":"denne Jord"}),coast:m=>flood("1872",{own:{m,words:who==="you"?"din Jord":"denne Jord"},sea:m,back:()=>earth()})});const end=trying;trying={gone(){end.gone();stage.stop(false)}};
  }catch(e){console.warn(e);earths=null;if(n===bookN)show("<h2 tabindex=\"-1\" data-f=\"head\">Dit Danmarks Jord</h2><p>Det kom ikke frem. Prøv igen.</p>","how")}clearTimeout(late);
}
// the sea on the map (sea.js): all other things of the game are out of sight and its clock stands still, until one goes back. Without a game the map shows the real Denmark of a decade
let seas=null,coast=null,room1=null,hours=null;
const under=t=>{if(!inside){enter();app.dataset.phase="sea";let s=E.start(0);while(s.t<=t)s=E.step(s,L.history(s));stage.show({s,t:s.t-1,R:s.last},0)}app.classList.add("insea")},up=was=>{app.classList.remove("insea");if(!was)leave();else if(clock){clock.whole();pads()}else{pads();stage.home()}};
async function sea(deg=null,tide=null){
  if(seas||coast||room1)return;const was=inside,again=dlg.open;shut();let M;try{[M]=await Promise.all([import("./sea.js"),styles("earth")])}catch(e){say("Siden kom ikke frem.");return}if(seas)return;
  under(L.LASTREAL);const pad=({r,b})=>stage.pad({l:0,r,t:16,b},true);
  seas=M.openSea({app,stage,calm,deg,tide,say,pad,play:(id,own)=>flood(id,{own}),see:l=>l?stage.frame(l):stage.home(),back(){seas=null;up(was);if(again)earth()}});
  const m=await stage.live();if(!seas)return;if(m.flat){seas.back();show("<h2 tabindex=\"-1\" data-f=\"head\">Havet på kortet</h2><p>Det kræver det levende kort i 3D, som denne browser ikke viser.</p>","how");return}
  seas.pad();stage.home();setTimeout(()=>seas&&!coast&&seas.first(),calm()?0:700);
}
// a storm flood of the past comes, and the player defends the coast (flood.js). x: {own: the sea of the player's Earth, ask, home, won: what it brings in the game by the clock, back}
async function flood(id,x={}){
  if(coast||room1)return;const was=inside;shut();let M;try{[M]=await Promise.all([import("./flood.js"),styles("earth")])}catch(e){say("Siden kom ikke frem.");return}if(coast||!M.PLAYS[id])return;
  under(id==="1872"?2:L.LASTREAL);if(seas)seas.hide(true);stage.stop(false);
  coast=M.openFlood({app,stage,id,calm,say,own:x.own||null,sea:x.sea||0,ask:x.ask,won:x.won,home:x.home,pass:x.pass,pad:({r,b})=>stage.pad({l:10,r:r+10,t:Math.min(96,app.clientHeight*.13),b},true),see:l=>stage.frame(l),back(r){coast=null;if(seas)seas.hide(false);else up(was);x.back&&x.back(r)}});await stage.live();
}
// the control room (control.js): a hard week of 2025, hour by hour, over the Denmark of the player, the best one that was found, or the real one (lands.js).
// week: hard or wild. x: {ask, home, pass, won: what it brings in the game by the clock, back, own: only the player's Denmark, and only while this says that nothing else is going on}
async function control(week="",x={}){
  if(seas||coast||room1)return;const was=inside;if(!x.own)shut();let M,N,J;
  try{hours=hours||fetch("../assets/data/game-hours.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});[M,N,J]=await Promise.all([import("./control.js"),import("./lands.js"),hours,styles("earth"),styles("control")])}catch(e){hours=null;say("Siden kom ikke frem.");return}if(seas||coast||room1)return;
  // the player's own Denmark: the plan that is open in the game by the clock, or the last decade of a game
  const L1=clock&&clock.L,left=!inside&&(Store.load()||Store.mine()[0]),T=L1?"":inside?g.turns.length?text():"":left?left.g:"";let own=null;
  try{if(L1&&!clock.over)own=L1.S.t>=N.FIRST?N.grid(L1.S,L1.P):null;else if(T&&C.split(T).turns.length>N.FIRST)own=N.played(T)}catch(e){console.warn(e)}if(!N.fit(own))own=null;if(x.own){if(!own)return"no";if(!x.own())return"later"}
  const Y=t=>`Danmark i ${$D(year(t))}'erne`,all=[...(own?[{id:"you",n:inside&&!L1&&g.shown?"Dette Danmark":"Dit Danmark",s:`${$D(year(own.t))}'erne`,make:()=>own}]:[]),...(was&&own?[]:[{id:"best",n:"Bedste plan fundet",s:Y(19),make:()=>N.played(N.BEST)},{id:"real",n:"Det virkelige",s:Y(N.TODAY),make:()=>N.real()}])];
  if(!inside){enter();app.dataset.phase="sea"}app.classList.add("insea");stage.stop(false);
  room1=M.openControl({app,stage,calm,say,J,lands:all,week,people:t=>E.PEOPLE.map(p=>p[t]),ask:x.ask,won:x.won,home:x.home,pass:x.pass,pad:({r,b})=>{stage.pad({l:6,r:r+6,t:Math.min(70,app.clientHeight*.08),b},true);stage.home()},
    show(d){if(!(was&&own))stage.show({s:d.S,t:d.t,R:d.S.last},0)},season:h=>{if(!clock)stage.season(((h/24-78)/365+1)%1)},
    back(r){room1=null;if(!clock)stage.season(-1);if(was&&!own)clock?clock.paint():world(0);up(was);x.back&&x.back(r)}});await stage.live();if(room1){stage.home();room1.again()}
}
dlg.addEventListener("close",()=>{bookN++;back="";if(trying){trying.gone();trying=null;q(".g-dc",dlg).innerHTML=""}if(/^#(world-|lab|earth)/.test(location.hash))history.replaceState(null,"",location.pathname)});  // the same link opens the page of the world or the experiment again
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
const shut=()=>{if(dlg.open)dlg.close()};
// ---------- what the buttons do
const DO={
  story:v=>{shut();begin(0,"story",+v||0)},start:(v,b)=>{shut();begin(+v,"engineer",+b.dataset.w||0)},
  worlds:()=>room("worlds",put=>import("./worldpage.js").then(m=>m.gallery(put))),world:v=>room("world",put=>import("./worldpage.js").then(m=>m.page(+v,put))),
  board:()=>{show("<h2 tabindex=\"-1\" data-f=\"head\">Spil side om side</h2><div class=\"g-bd\"><p class=\"g-hint\">Et øjeblik.</p></div>","board");import("./board.js").then(m=>m.board(q(".g-bd",dlg),g.phase==="end"&&!g.shown?text():null))},
  card:()=>{const s=g.S,from=Math.max(0,g.turns.findIndex(x=>x[0]!=="~"));show("<h2 tabindex=\"-1\" data-f=\"head\">Et postkort af dette spil</h2><div class=\"g-postb\"></div>","card");import("./card.js").then(m=>m.card(q(".g-postb",dlg),{s,from,mine:!g.shown,tally:M.tally(),medals:g.shown?[]:Medal.KEYS.flatMap((k,i)=>g.won[k]===undefined?[]:[i]),figure:F.mine(),you:g.gas.map(x=>x.net),path:g.path,real:s.world?g.realIn:g.real,dark:stage.dark,is3d:!stage.flat,photo:stage.photo}))},
  // the game by the clock: live = a new game from a decade; lv = everything that its bars and windows do
  live:(v,b)=>live({from:+v||0,world:+(b&&b.dataset.w)||0}),lv:v=>clock&&clock.act(v),
  // the missions: the list of them (quest.js), and one of them by its name
  earth:()=>earth(),sea:()=>sea(),flood:v=>flood(v),control:v=>control(v),lab:v=>lab(v),missions:()=>room("mis",put=>import("./quest.js").then(m=>put(m.list(clock&&clock.mission)))),mission:v=>live({mission:v}),campaign:()=>live({campaign:true}),
  resume:()=>{const k=Store.load();k.m==="live"&&k.l?live({save:k}):resume(k.g,false,k)},watch:()=>{shut();watch(null)},film:()=>watch(g.turns.slice(),g.S.world),
  close:()=>{if(history.state&&history.state.gm)history.back();else leave()},shut,
  sound:()=>{sound.set(!sound.on);soundButton();const b=q(".g-snd",dlg);if(b)b.innerHTML=$Z($D(V.loud()));say(sound.on?"Lyd til.":"Lyd fra.")},graphics(){const high=!stage.map.high;stage.map.quality(high);try{localStorage.setItem("game1-detail",high?"high":"low")}catch{}const el=q('[data-do="graphics"]',dlg);el.textContent=$Z(`3D-grafik · ${high?"Høj detalje":"Ydelse"}`);el.setAttribute("aria-pressed",high);say(el.textContent)},
  menu:()=>show(V.menu(plain(),stage.map?.high,clock&&!clock.mission&&!clock.over&&clock.L),"menu"),chest:()=>show(V.chest(),"chest"),how,desk,read:v=>show(V.old(+v),"read"),why:v=>{show(V.why(v),"why");const el=q(".g-chs",dlg);if(g.S.log.length||v==="town")WHY[v](el)},
  mode:v=>{shut();g.mode=v;g.said.length=g.turns.length;save();next()},still:()=>{try{plain()?localStorage.removeItem("game1-map"):localStorage.setItem("game1-map","still")}catch(e){}location.reload()},
  night:()=>{stage.night(!stage.dark);nightButton();if(clock)clock.night(stage.dark)},near:()=>stage.zoom(.72),far:()=>stage.zoom(1.38),whole:()=>{if(clock){clock.whole();return}tipOf=-1;if(g.phase==="plan"&&g.at>=0)pick(-1);else{stage.home();tip()}},
  pick:v=>{g.opt=+v;g.who="";g.mine=null;hurry(+v);if(small())lift("full");stage.home();toCouncil();say(`Du valgte: ${$D(options(g.S)[g.opt].n)}.`)},
  unpick:()=>{g.P=g.R=g.last=null;g.who="";g.mine=null;turnTo("letter");const a=q(".g-ask",box);a&&a.scrollIntoView({block:"start"});q(`[data-f="pick${g.opt}"]`,box)?.focus({preventScroll:true})},
  // a plan of the council is laid out on the map; with the list of controls it is taken as before
  take:v=>{const x=v==="own"?{plan:g.mine}:g.adv[g.opt][v];x.taken=true;g.who=v;g.own=false;if(g.view==="list"){takePlan(x.plan);draw(1.1);say(`${$D(V.WHO[v][0])}: plan valgt.`);return}takePlan(E.plan(g.S));toPlan();mates.lay(x.plan,v)},
  // auto: an agent plays on from here; demo: it plays a new game from 1850
  auto:v=>{g.view="map";pilot.go(v)},demo:v=>{shut();g.view="map";begin(0,"engineer",0,v)},halt:()=>pilot.stop(),quick:()=>pilot.faster(),
  layers:()=>{if(clock?!clock.L:!g.S.t&&g.phase!=="plan")return;dock.disarm();if(small()&&!clock&&g.phase!=="plan"&&!layers.on)lift("peek");layers.toggle()},layer:v=>layers.show(v),
  figure:v=>{F.choose(+v);yous();if(inside){bar();if(g.phase!=="plan")panel()}say(`Figur ${$D(+v+1)} er din.`)},mates:()=>dock.words(V.mates()),coach:v=>coach.go(v),stars:()=>show(V.stars(),"stars"),medals:()=>{past();show(V.medals(),"medals")},hush:()=>dock.gone(),agent:v=>mates.move(v),
  rival:v=>{const r=g.race,x=r&&r[v];if(!x||x.S.t<N)return;const T=g.turns.slice(0,r.from).map(y=>y[0]==="~"?y:"~"+y),w=g.S.world;watch([...T,...x.T],w)},
  see,
  // the technology tree: tech = one is looked at, pioneer = it is chosen for this decade, fetch = one of its pieces goes to the map
  tree:v=>room("tree",put=>import("./tree.js").then(m=>{put(m.tree(v===undefined||v===""?-1:+v));m.mount(q(".g-dc",dlg))})),tech:v=>import("./tree.js").then(m=>m.pick(q(".g-dc",dlg),+v)),
  pioneer:v=>{change(P=>{P.pio=P.pio===+v?-1:+v});const e=q(".g-dc",dlg),w=q(".gt-w",e),at=[w.scrollLeft,w.scrollTop],f=focused(e);import("./tree.js").then(m=>{e.innerHTML=$Z($D(m.tree(+v)));m.mount(e,at);refocus(e,f);say(g.P.pio<0?"Ingen pioner.":`${B.nameOf(B.parse("p"+v))}.`)})},
  fetch:v=>{shut();lift(small()?"peek":sheet);dock.fetch(v)},
  foreman:()=>mates.foreman(),wish:v=>mates.wish(+v),
  view:v=>{g.view=v;try{v==="list"?localStorage.setItem("game1-view","list"):localStorage.removeItem("game1-view")}catch(e){}dock.hide();toPlan()},sheet:()=>lift(sheet==="peek"?"half":"peek"),
  drop:(v,b)=>change(P=>B.takeBack(P,v,g.at,b.dataset.s==="1")),
  detail:()=>{if(!g.P){const x=g.opt>=0?options(g.S)[g.opt].fix:null;if(g.mine)takePlan(g.mine);else if(x)takePlan(make(g.S,keep(g.S),x).plan);else fresh()}g.own=g.who==="own";toPlan();first()},
  ask:()=>{dock.disarm();g.at=-1;stage.home();g.mine=g.own?copyP(g.P):null;g.who=g.own?"own":g.who;if(!g.own&&!g.who)g.P=g.R=g.last=null;if(asked!==g.S.t){g.opt=-1;council([-1])}toCouncil()},
  play,skip:()=>land(),next:()=>next(),over:()=>{g.watch=0;clearTimeout(g.timer);g.said=g.turns.map(()=>-1);save();next()},
  back:()=>{const T=g.turns.slice(0,-1),o=g.said.slice(0,-1),m=g.mode,world=g.S.world;let s=E.start(world);const pw=[],gs=[],st=g.stars.slice(0,-1);T.forEach(x=>{s=E.step(s,C.decodeTurn(s,x));pw.push(s.last.power);gs.push(s.last.co2)});wipe({mode:m,world,turns:T,said:o,power:pw,gas:gs,stars:st,S:s});save();race();next()},
  area:v=>touch(+v),scope:v=>pick(+v),
  tab:v=>{if(onMap()){dock.DO.shelf(v);if(small())lift("peek");return}g.tab=v;panel();const b=q(".g-body",box),up=q("#g-tabp").getBoundingClientRect().top-q(".g-tabs").getBoundingClientRect().bottom;if(up<0)b.scrollTop+=up-6},
  set:(v,b)=>change(P=>{for(const a of scope())P[b.dataset.k][a]=+v}),
  more:(v,b)=>change(P=>L.change(g.S,P,+b.dataset.k,scope(),V.stepOf(+b.dataset.k))),
  less:(v,b)=>change(P=>L.change(g.S,P,+b.dataset.k,scope(),-V.stepOf(+b.dataset.k))),
  cables:()=>change(P=>{const all=[...P.link].every(Boolean);P.link.fill(all?0:1)}),link:v=>change(P=>{P.link[+v]^=1}),
  pio:v=>change(P=>{P.pio=+v}),fill:v=>change(P=>{L.fill(g.S,P,[[K[v],1]],3)},true),mills:()=>change(P=>{L.mills(g.S,P)},true),
  real:()=>{change(P=>{Object.assign(P,L.history(g.S));delete P.crew},true);g.helped=true;panel()},reset:()=>change(P=>{Object.assign(P,E.plan(g.S));delete P.crew}),
  undo:()=>{if(clock){clock.undo();return}const u=g.undo.pop();dock.gone();if(u){const b=M.base();[g.P,g.helped]=u;calc();M.react(b);dock.fresh();draw()}},
  again:()=>DO.menu(),
  async send(v,b){b.disabled=true;b.textContent="Gemmer";try{await Store.send(text());g.sent=true;panel();say("Gemt.")}catch(e){b.disabled=false;b.textContent="Prøv igen";say("Spillet kunne ikke gemmes. Prøv igen senere.")}},
  async copy(v,b){const u=`${(location.origin)+(location.pathname)}#g=${$D(text())}`;try{await navigator.clipboard.writeText(u);b.textContent="Link kopieret"}catch(e){history.replaceState(history.state,"","#g="+text());b.textContent="Linket står i adresselinjen"}}
};
for(const k in dock.DO){if(k in DO)throw new Error("Two actions are called "+k);DO[k]=dock.DO[k]}
const FREE=new Set(["sound","figure","stars","over","area","why","night","near","far","whole","close","menu","shut"]);       // these do not stop a film
app.addEventListener("click",e=>{const b=e.target.closest("[data-do]");if(!b||b.tagName==="SELECT"||b.disabled)return;if(b.dataset.do!=="sound")sound.play("tap",90);const n=b.dataset.do;if(!FREE.has(n)){if(g.watch){g.watch=0;clearTimeout(g.timer)}if(n!=="quick"&&n!=="halt")pilot.stop()}DO[n](b.dataset.v,b)});
app.addEventListener("change",e=>{const b=e.target.closest("select[data-do]");if(b)DO[b.dataset.do](b.value,b)});
app.addEventListener("pointerdown",()=>{press=true});for(const n of["pointerup","pointercancel"])addEventListener(n,()=>setTimeout(()=>{press=false},60));
app.addEventListener("keydown",e=>{
  if(clock&&inside&&clock.key(e))return;const t=e.target.closest('[role="tab"]'),r=e.target.closest('[role="radio"]'),d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
  if(e.key==="Escape"&&inside&&!dlg.open){if(g.auto)pilot.stop();else if(dock.armed)dock.DO.unarm();else if(g.seen)see("");else if(g.phase==="plan"&&g.at>=0)pick(-1);else if(tipOf>=0)touch(tipOf);return}if(!d||!(t||r))return;e.preventDefault();
  if(t&&t.dataset.do==="shelf"){const l=B.TABKEYS,n=l[(l.indexOf(dock.tab)+d+l.length)%l.length];DO.shelf(n);q(`[data-f="sh${n}"]`)?.focus()}else if(t){const i=V.TABKEYS.indexOf(g.tab),n=V.TABKEYS[(i+d+V.TABKEYS.length)%V.TABKEYS.length];DO.tab(n);q(`[data-f="tab${n}"]`)?.focus()}else{const o=r.parentElement,l=o.children,n=([...l].indexOf(r)+d+l.length)%l.length;if(r.dataset.do==="figure")DO.figure(n);l[n].focus()}
});
addEventListener("keydown",e=>{if(clock&&inside&&!seas&&!coast&&!room1&&e.target===document.body)clock.key(e)});          // after a touch of the map nothing has the focus
const soundButton=()=>{const b=q('.g-mapb [data-do="sound"]');if(!b)return;b.hidden=!sound.can;b.innerHTML=$Z($D(ic(sound.on?"loud":"mute",20)));b.setAttribute("aria-pressed",sound.on);b.setAttribute("aria-label",$Z(b.title=$Z(sound.on?"Slå lyden fra":"Slå lyden til")))};
const nightButton=()=>{app.classList.toggle("dim",stage.dark);const b=q('.g-mapb [data-do="night"]');b.innerHTML=$Z($D(ic(stage.dark?"sun":"moon",20)));b.setAttribute("aria-label",$Z(stage.dark?"Vis kortet om dagen":"Vis kortet om natten"));b.title=$Z($D(b.getAttribute("aria-label")))};
const theme=()=>{if(clock)return;stage.night(dark());nightButton();if(inside)panel()};addEventListener("themechange",theme);matchMedia("(prefers-color-scheme: dark)").addEventListener("change",theme);
new ResizeObserver(()=>pads()).observe(app);
F.alive(app,calm);
// the persons that move come after everything else on the page: not on a slow or dear line, not with a still map, not when the visitor asks for less motion
const moving=()=>!calm()&&!plain()&&!navigator.connection?.saveData;if(moving())(document.readyState==="complete"?Promise.resolve():new Promise(ok=>addEventListener("load",ok,{once:true}))).then(()=>rest(350)).then(()=>idle()).then(()=>import("./act.js")).then(x=>{x.start(app,{on:moving,calm});F.enliven(x)}).catch(()=>{});

// the figures one can be, on the first page and in the menu
const yous=()=>{for(const e of Q(".g-yous")){const f=focused(e);e.innerHTML=$Z($D(V.figures()));refocus(e,f)}};
// a mission with plasma or a question of science on the first page: the first one that has no star yet, then the first one that has less than three
function teaser(){
  const e=q(".g-nq[data-q]");if(!e)return;let S={};try{S=JSON.parse(localStorage.getItem("game1-missions")||"{}")||{}}catch(x){}
  const L=JSON.parse(e.dataset.q),i=Math.max(0,[1,3].map(n=>L.findIndex(([id])=>!(S[id]>=n))).find(n=>n>=0)??0),[id,name,pic,kind]=L[i];
  if(id!==e.dataset.v){const p=`../assets/img/game/moments/${pic}-s`;e.dataset.v=id;e.querySelector("source").srcset=p+".avif";e.querySelector("img").src=p+".webp";e.querySelector("b").textContent=$Z($D(name));e.querySelector("small").textContent=$Z($D(kind))}
}
// ---------- before the game: the buttons know a game that was left, and on large screens the best game of the computer players passes over the map
function hero(){
  q(".g-eng").open=false;  const k=Store.load(),n=k&&k.g?C.split(k.g).turns.length:0,b=q('.g-hero [data-do="resume"]');const liveYear=k?.m==="live"&&k.l?.year;b.hidden=!(liveYear||n);if(liveYear||n)b.textContent=$Z(`Fortsæt i ${$D(liveYear)||`${$D(year(n))}'erne`}${C.split(k.g).world?`: ${$D(WORLDS[C.split(k.g).world].name)}`:""}`);q('.g-hero [data-do="live"]').classList.toggle("pri",!n);yous();for(const[k,d,name]of[["game1-missions","missions","Missioner"],["game1-lab","lab","Laboratorium"]]){let n=0;try{for(const x of Object.values(JSON.parse(localStorage.getItem(k)||"{}")))n+=+x||0}catch(e){}const b=q(`.g-hero [data-do="${d}"]`);if(b)b.innerHTML=$Z($D(n?`${$D(name)} <em>${$D(n)} ★<span class="vh">${n===1?"stjerne":"stjerner"}</span></em>`:name))}const m=V.owned(),e=q(".g-hero .g-myl");if(e){e.hidden=!m;e.textContent=$Z(`Dine medaljer: ${$D(m)} af ${$D(Medal.KEYS.length)}`)}teaser();showBest();
}
const rest=ms=>new Promise(r=>setTimeout(r,ms)),idle=()=>new Promise(r=>"requestIdleCallback"in window?requestIdleCallback(r,{timeout:4000}):setTimeout(r,1500));
async function showBest(){
  const my=++film;if(small()||calm()||plain()||navigator.connection?.saveData)return;await rest(900);await idle();if(my!==film||!can3d())return;
  const S=[];try{const J=await lessons();let s=E.start();const B=C.split(J.full.best.g);for(const x of B.turns){s=E.step(s,C.decodeTurn(s,x,B.version));S.push(s);await rest(8)}}catch(e){return}
  if(my!==film)return;stage.show({s:S[19],t:19,R:S[19].last},0);stage.view(10,1.25,{el:23,az:14});await stage.live();if(stage.flat)return;pads();const cap=q(".g-cap");cap.dataset.y=decadeOf(2040);await rest(5200);if(my!==film)return;stage.home();
  for(const t of[0,2,4,6,8,10,12,14,16,17,18,19]){while(document.hidden||away){await rest(600);if(my!==film)return}if(my!==film)return;stage.show({s:S[t],t,R:S[t].last},1.7);cap.dataset.y=decadeOf(year(t));await rest(t===19?5200:2900)}
}
const decadeOf=y=>`${$D(y)}'erne`;   // the caption's decade, as a text of its own
let away=false;new IntersectionObserver(e=>{away=!e[0].isIntersecting;if(!inside)stage.stop(away)}).observe(app);

// ---------- the chart beside "What the games teach": the gases of the best games and of the real Denmark, drawn when it comes near
{const el=document.querySelector(".g-tw");if(el)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const[real,late,full]=JSON.parse(el.dataset.y);
  curves(el,{x:real.map((_,t)=>year(t)),unit:"millioner ton CO₂e om året",f:mt,label:"Linjer efter årti: drivhusgasserne med de virkelige valg, i det bedste spil fra 2020 og i det bedste spil fra 1850. Tabellen nedenfor indeholder værdierne.",rows:[{name:"De virkelige valg",tag:"de virkelige valg",cls:"re",v:real,at:[11,79,"end"]},{name:"Bedste spil fra 2020",tag:"fra 2020",cls:"p3",v:late,from:16,at:[16,40,"end"]},{name:"Bedste spil fra 1850",tag:"fra 1850",cls:"c1",v:full,at:[12,14,"middle"]}]})},{rootMargin:"400px"}).observe(el)}

// ---------- start
nightButton();soundButton();lift("half",true);pads();hero();launch(app);app.classList.add("ready");
// a link that carries a game opens it and shows its end: game.html#g=…
const toGame=()=>{const m=/^#g=([A-Za-z0-9_.~-]+)$/.exec(location.hash);if(m&&!inside)try{resume(m[1],true)}catch(e){console.warn(e);leave()}};addEventListener("hashchange",toGame);toGame();
// a link to a world opens its page: game.html#world-alone
const toWorld=()=>{const x=/^#world-([a-z]+)$/.exec(location.hash),w=x?WORLDS.findIndex(y=>y.id===x[1]):-1;if(w>=0&&!inside)DO.world(w)};addEventListener("hashchange",toWorld);toWorld();
// a link to the laboratory, to one experiment or to the Earth: game.html#lab, game.html#lab-steam, game.html#earth
// a link to a mission opens it: game.html#mission-rails
const toLab=()=>{const x=/^#lab(?:-([a-z]+))?$/.exec(location.hash);if(x&&!inside)lab(x[1]||"");else if(location.hash==="#earth"&&!inside)earth();else{const y=/^#flood-(1872|2023)$/.exec(location.hash);if(y&&!inside)flood(y[1]);const z=/^#control(?:-(hard|wild))?$/.exec(location.hash);if(z&&!inside)control(z[1])}};addEventListener("hashchange",toLab);toLab();
const toMission=()=>{if(!inside&&location.hash==="#campaign"){DO.campaign();return}const x=/^#mission-([a-z]+)$/.exec(location.hash);if(x&&!inside)import("./missions.js").then(m=>{if(m.BY[x[1]]&&!inside)DO.mission(x[1])}).catch(()=>{})};addEventListener("hashchange",toMission);toMission();
/* made by a program from /assets/js/game/ui.js, sha256 1ac1f4c2601ced03 */
