import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the page. Holds the state, runs the clock, takes orders, saves, plays the moments one after the other and tells the news.
import * as R from "./rules.js";
import * as C from "./council.js";
import * as G from "./game.js";
import * as M from "./mol.js";                                       // level 2 hangs its rules into rules.js; a game without S.mol never asks them
import {CONTEST,GOOD} from "./race.js";
import {sheet,ic,el,still,pct,esc} from "./kit.js";
import {KINDS,CO,WHY} from "./cards.js";
import * as T2 from "./cards-mol.js";
import {sound} from "./sound.js";
import {hud as makeHud,town,cash,matters,kind} from "./hud.js";
import {sheets as makeSheets,pic} from "./sheets.js";
import {teacher} from "./teach.js";
import * as flat from "./flat.js";
let scenes=null;                                                     // scenes.js, or a stand-in that lets the computer answer

const KEY="game-one",YEAR=2200,HOLD=2600,query=new URLSearchParams(location.search);
const read=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},write=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}},drop=k=>{try{localStorage.removeItem(k)}catch{}};
// the two levels: 1 "Light" (1850 to 2050) and 2 "Molecules" (1890 to 2050; all that is new stands in S.mol). Each keeps its own game and the one that was put aside; speed, text size and sound are shared
const keyOf=l=>l===2?KEY+"-2":KEY,levelOf=S=>S&&S.mol?2:1,lv=()=>levelOf(P.S),FROM={1:R.Y0,2:1890};
const P={S:null,me:0,ms:[],board:null,sound,run:false,speed:Math.min(3,Math.max(1,+read(KEY+"-speed","1")||1)),acc:0,hold:0,busy:true,done:false,undo:null,focus:null,pick:null};
let hud,ui,teach,raf=0,last=0;
export const play=P;                                                 // for tests

// ---------- saving: after every order and every year; the moments that wait are saved too
let text="";const other=()=>!P.demo&&!!P.S&&read(keyOf(lv()),"")!==text;
P.save=()=>{if(!P.S||P.demo)return;const t=JSON.stringify({v:1,S:P.S,ms:P.ms});P.saved=write(keyOf(lv()),t);if(P.saved)text=t;if(!P.saved&&!P.warned&&hud){P.warned=true;hud.say({icon:"warn",bad:1,html:`<span>Denne browser gemmer ikke dit spil. Kopiér spilkoden.</span>`,go:"menu",p:3})}};
const parse=t=>{try{const x=JSON.parse(t);return x&&x.S&&x.S.v===R.VERSION&&Array.isArray(x.S.co)&&x.S.co.length===4?x:null}catch{return null}};
const pack=async(b,way)=>{const s=new Blob([b]).stream().pipeThrough(way);return new Uint8Array(await new Response(s).arrayBuffer())},b64=a=>{let s="";for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
P.code=async()=>{const t=new TextEncoder().encode(JSON.stringify({v:1,S:P.S,ms:P.ms}));try{return"OD1z"+b64(await pack(t,new CompressionStream("deflate-raw")))}catch{return"OD1p"+b64(t)}};
P.load=async t=>{t=String(t).replace(/\s+/g,"");let x=null;try{const a=Uint8Array.from(atob(t.slice(4)),c=>c.charCodeAt(0));x=t.startsWith("OD1z")?await pack(a,new DecompressionStream("deflate-raw")):t.startsWith("OD1p")?a:null;x=x&&parse(new TextDecoder().decode(x))}catch{}
  if(!x)return false;sheet.close();P.save();aside(levelOf(x.S));P.S=books(x.S);P.ms=x.ms||[];P.done=false;P.run=false;P.undo=null;P.save();fresh();hud.clear();hud.say({icon:"check",html:`<span>Spillet fra ${$D(P.S.y)} er indlæst.</span>`,p:2});go();return true};

// ---------- the clock: 2.2 seconds a year; it stands while anything is open, for a moment after an order, and when the page is hidden
const stands=()=>!P.run||P.busy||!!sheet.id||document.hidden;
function frame(t){raf=0;const dt=Math.min(250,Math.max(0,t-last));last=t;if(stands())return;if(t>=P.hold){P.acc+=dt*P.speed/YEAR;if(P.acc>=1){P.acc=0;hud.turn(0);year()}else hud.turn(P.acc)}wake()}
function wake(){if(raf||stands())return;last=performance.now();raf=requestAnimationFrame(frame)}
// the books as things stand: this year counted ahead on a copy; the top bar, the books and every order speak of the same numbers
const look=()=>{const S=P.S;P.now=R.year(R.copy(S),true).last;return P.now};
// before the first year is counted the books show what it would bring
const books=S=>{if(!S.last)S.last=R.year(R.copy(S),true).last;return S};
const digest=S=>({lead:R.NAMES.map((_,r)=>flat.leader(S,r).c),first:G.table(S)[0].c,used:S.used/R.limit(S),plan:S.co.map(o=>o.plan&&o.plan.y),...(S.mol?{price:S.last&&S.last.mol?S.last.mol.price.bread:0,crown:{...M.standing(S).next},goods:M.standing(S)[P.me].goods,fee:S.last?S.last.acc[P.me].fee||0:0,why:whys(S)}:{})});
const whys=S=>{const o={},L=S.last&&S.last.mol;if(L)for(const id in L.works)if(L.works[id].c===P.me)o[id]=L.works[id].why;return o};
function year(){const S=P.S,b=digest(S);P.undo=null;hud.forget("order");P.ms=G.tick(S,P.me);look();P.save();P.board&&P.board.set(S);hud.draw();fx("year");mood();news(b);voices(b);teach.on("year",S.y);if(P.ms.length||G.over(S)||S.news.some(n=>n[0]==="broke"&&n[1].c===P.me))moments()}

// ---------- the moments: one after the other, the clock stands
// (a contest that was closed while its results turned over is booked already, but the player has not seen who won: it goes on there)
const waits=m=>m.type==="sign"?!P.S.done[m.id]:!P.S.done["m"+m.y]||m.type==="race"&&m.booked===1&&!m.seen;
const ctx=o=>({S:P.S,me:P.me,P,get board(){return P.board},sound,saved:P.old?P.old.S:false,save:P.save,pickRegion,...o});
// if a screen fails, the computer answers, so that a game never hangs
const auto=m=>{const S=P.S,w=[0,1,2,3].map(c=>c);if(m.claim&&!m.calls)G.answerClaim(S,m,P.me,null);if(m.type==="race")G.answerRace(S,m,P.me);else if(m.type==="tender")G.answerTender(S,m,P.me,null);else if(m.type==="sign")G.answerSign(S,m,P.me,C.way(S,P.me,m.id));else if(m.type==="draft"){if(G.draftStep(S,m,P.me)>=0)G.draftStep(S,m,P.me,"money")}else if(m.type==="lot")G.answerLot(S,m,P.me,0);else if(m.type==="law")G.answerLaw(S,m,P.me,m.think[P.me]>0);else G.answerWeek(S,m,P.me,0);return w};
async function moments(){P.busy=true;hud.clear();hud.silence();sheet.id&&sheet.close();
  if(P.S.news.some(n=>n[0]==="broke"&&n[1].c===P.me)&&P.fell!==P.S.y){P.fell=P.S.y;try{await scenes.broke(ctx())}catch(e){console.warn(e)}}
  while(P.ms.length){const m=P.ms[0];if(waits(m)){const b=digest(P.S);try{await scenes.scene(m,ctx())}catch(e){console.warn("scene",m.type,e)}m.seen=1;if(waits(m))auto(m);P.ms.shift();P.changed();news(b,true)}else P.ms.shift()}
  if(G.over(P.S))return finish();P.busy=false;hud.draw();mood();if(P.S.mol)teach.on("scene");hud.idle();wake()}
async function finish(){P.busy=true;P.run=false;P.done=true;hud.mode();let x="look";try{x=await scenes.end(ctx(),G.over(P.S))}catch(e){console.warn(e)}
  if(x==="again")return begin({mol:!!P.S.mol,homes:P.S.co.map(o=>o.home),level:P.S.level});if(x==="new")return title({anew:lv(),level:lv()});if(x==="other")return title({level:3-lv()});P.busy=false;hud.draw();P.focus=null;aim();hud.idle()}

// ---------- start, go on, begin anew
// what is kept of a level: the game that runs, or, when there is none, the one that was put aside
const kept=l=>{const k=keyOf(l),ok=x=>x&&levelOf(x.S)===l&&(x.S.y>FROM[l]||x.S.works.length)?x:null,x=ok(parse(read(k,"")))||(l===2?ok(parse(read(KEY,""))):null);if(x)return x;const y=ok(parse(read(k+"-last","")));return y?{...y,put:1}:null};
// the board and the bars behind the first screen: a game that nobody plays and that is never saved
const demo=l=>{P.demo=true;P.S=books(G.begin(l===2?{mol:true,seed:7,homes:[8],level:1}:{seed:7,level:1}));P.ms=[];paint()};
// anew: the level of which no saved game is offered, because a new one is wanted; level: whose page opens at once (0: the choice of the two)
async function title({anew=0,level=0}={}){P.busy=true;P.run=false;P.done=false;hud.clear();const old={1:anew===1?null:kept(1),2:anew===2?null:kept(2)};P.old=old[1];demo(level||1);let x;
  try{x=await scenes.start(ctx({saves:{1:old[1]&&old[1].S,2:old[2]&&old[2].S},want:level,demo}))}catch(e){console.warn(e)}
  P.choose=null;if(!x)x=old[level||1]?{resume:level||1}:{mol:level===2};const l=x==="resume"?1:x.resume,k=l&&old[l];
  if(k){P.demo=false;P.S=books(k.S);P.ms=k.ms||[];if(k.put){P.save();drop(keyOf(l)+"-last")}fresh();teach.again();return go()}begin(l?{mol:l===2}:x)}
function begin(o={}){P.choose=null;aside(o.mol?2:1);const seed=o.seed??(Date.now()%2147480000+1);P.demo=false;P.S=books(G.begin(o.mol?{mol:true,seed,homes:o.homes||[8],level:o.level??1}:{seed,homes:o.homes||[8,11,4,0],level:o.level??1}));P.ms=[];P.done=false;P.run=false;P.undo=null;P.fell=0;P.save();try{navigator.storage?.persist?.().catch(()=>{})}catch{}fresh();P.busy=false;teach.begin()}
// a new game puts the one before of the same level aside; the menu brings it back, and the two change places
const aside=(l=lv())=>{const k=keyOf(l),t=read(k,""),x=parse(t);if(x&&levelOf(x.S)===l&&!G.over(x.S)&&(x.S.y>FROM[l]||x.S.works.length))write(k+"-last",t)};
P.anew=()=>{const l=lv();aside(l);drop(keyOf(l));P.old=null;title({anew:l,level:l})};
// the other level: this game stays as it is, the first screen opens the page of the other one
P.other=()=>{P.save();sheet.close();title({level:3-lv()})};
P.before=()=>parse(read(keyOf(lv())+"-last",""));
P.swap=()=>{const x=P.before(),K=keyOf(lv());if(!x)return;P.save();const t=read(K,"");sheet.close();P.S=books(x.S);P.ms=x.ms||[];P.done=false;P.run=false;P.undo=null;if(G.over(JSON.parse(t).S))drop(K+"-last");else write(K+"-last",t);P.save();fresh();hud.say({icon:"check",html:`<span>Du er tilbage i ${$D(P.S.y)}.</span>`,p:2});go()};
const paint=()=>{look();P.board&&P.board.set(P.S,{quiet:true});hud.draw()};
function fresh(){text=read(keyOf(lv()),"");P.acc=0;P.voice={y:P.S.y-3};P.told={};guess={};hud.silence();hud.turn(0);P.board&&P.board.night(0);paint();P.focus=null;aim(0);sound.scene("play");if(P.S.mol){scenes&&scenes.warm&&scenes.warm();try{sound.level(2)}catch{}}mood()}
function go(){if(P.ms.some(waits)||G.over(P.S))return moments();P.busy=false;hud.draw();hud.idle();wake()}

// ---------- orders
// o.refit: the id of an own ammonia works that gets its hydrogen from another source (o.src)
P.ask=o=>o.court!==undefined?R.mayCourt(P.S,P.me,o.court):o.refit!==undefined?M.refit(R.copy(P.S),P.me,o.refit,o.src):G.ask(P.S,P.me,o);
P.give=(o,wait)=>{const S=P.S,copy=JSON.stringify(S),y=S.y,shut=o.close!==undefined&&!!(R.KIND[(S.plants.find(p=>p.id===o.close)||{}).k]||{}).mol;let ok;const w={...o};if(!w.over)delete w.over;
  if(wait)ok=G.wait(S,P.me,w);else if(o.close!==undefined)ok=R.close(S,P.me,o.close);else if(o.court!==undefined)ok=R.court(S,P.me,o.court).ok;else if(o.refit!==undefined)ok=M.refit(S,P.me,o.refit,o.src).ok;else ok=G.order(S,P.me,o).ok;
  if(!ok)return P.nope(sheet.el&&sheet.el.querySelector(".o1-yes"));
  const yes=sheet.el&&sheet.el.querySelector(".o1-yes"),from=yes&&yes.getBoundingClientRect(),paid=P.S.co[P.me].money;P.undo={copy,y};P.acc=0;P.hold=performance.now()+HOLD;hud.turn(0);sheet.close();P.changed();fx("order");if(o.close===undefined&&o.court===undefined&&o.refit===undefined)hud.fly(ic(o.l!==undefined?"mast":o.k,26),from,wait?".o1-slot.wait:last-child":".o1-slot[data-r]");const spent=JSON.parse(copy).co[P.me].money-paid;if(spent>0)hud.float(`−${$D(cash(spent))}`);
  const site=!wait&&S.works.filter(x=>x.c===P.me).at(-1),html=wait?`<span>Det er i kø og starter af sig selv.</span>`:o.close!==undefined?(shut?`<span>Fabrikken er lukket.</span>`:`<span>Værket er lukket.</span>`):o.court!==undefined?`<span>Din kampagne i ${$D(esc(town(o.court)))} begynder.</span>`:o.refit!==undefined?(o.src==="gas"?`<span>Din fabrik står stille i år, derefter bruger den naturgas.</span>`:o.src==="water"?`<span>Din fabrik står stille i år, derefter bruger den vand.</span>`:`<span>Din fabrik står stille i år, derefter bruger den koks.</span>`):o.l!==undefined?`<span>Ledningen er klar i ${$D(site.ready)}.</span>`:`<span>${$D(kind(o.k).name)}: klar i ${$D(site.ready)}.</span>`;
  hud.say({id:"order",icon:wait?"clock":o.refit!==undefined?"flask":o.l!==undefined?"mast":o.k||"check",html,r:o.r??o.court,act:{html:`<span>Fortryd</span>`,fn:back},ms:5000,p:3});teach.on("give",o);wake()};
function back(){const u=P.undo;if(!u||P.S.y!==u.y||P.busy)return;P.undo=null;P.S=books(JSON.parse(u.copy));P.changed();fx("undo");hud.say({id:"order",icon:"undo",html:`<span>Det er fortrudt.</span>`,p:3})}
P.changed=()=>{P.save();look();P.board&&P.board.set(P.S);hud.draw()};
P.lever=x=>{R.price(P.S,P.me,x);P.changed();fx("bid",{pitch:2*x});teach.on("lever",x)};
// what the top bar and the board show while an order is being looked at
P.preview=(o,after)=>{P.after=after||null;hud.draw(P.after||undefined);if(o!==undefined&&P.board)P.board.ghost(o&&o.court===undefined&&o.refit===undefined&&o.close===undefined?{c:P.me,...o,over:o.over||undefined}:null)};
P.unpick=()=>{P.pick=null;P.board&&P.board.mark(null)};
P.nope=(b,text,r)=>{fx("nope");if(b&&!still()&&b.animate)b.animate([{transform:"none"},{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}],{duration:200});if(text)hud.say({id:"order",icon:"info",html:text,r,p:3})};
P.tell=(e,x)=>teach.on(e,x);
// what a works of this kind would earn in its best region today; 0 while it would stand still everywhere. may: only where the player may build it now
P.pays=(k,may)=>{let v=0;for(let r=0;r<R.NR;r++){if(may&&!P.ask({k,r}).ok)continue;const x=M.card(P.S,P.me,k,r,M.source(P.S,P.me,k,r));if(x.amount>0&&x.profit>v)v=x.profit}return v};

// ---------- taps
const AT={build:"build",price:"price",race:"race",goals:"goals",co2:"goals",menu:"menu",lab:"lab"};
// a page that stands in a file of its own is fetched when it is wanted for the first time
const page=async(file,name,x)=>{try{const m=await import(file);if(P.busy)return;await m[name](P,x)}catch(e){console.warn(file,e);hud.say({icon:"info",html:`<span>Siden kan ikke åbnes lige nu. Prøv igen.</span>`,p:2})}};
// a tap on one of the three crowns: the goals open at this crown
const CR=["energy","tech","goods"],crown=x=>{const n=CR.indexOf(x);if(n>=0)requestAnimationFrame(()=>{const b=sheet.el&&sheet.el.querySelector(".o1-sb"),c=b&&b.querySelectorAll(".o1-w-goal")[n];if(c){b.scrollTop=n?c.offsetTop-b.offsetTop-8:0;c.classList.add("o1-here")}})};
const ROUTE={region:x=>ui.region(x),build:()=>ui.build(),price:()=>ui.price(),race:x=>ui.race(x),goals:x=>{ui.goals();crown(x)},co2:()=>ui.goals("co2"),menu:()=>ui.menu(),line:x=>ui.line(x),
  lab:x=>{if(!P.S.mol)return;hud.read();page("./book-view.js","openLab",x);P.tell("lab",x)},work:x=>page("./works-view.js","openWork",x),goods:()=>{ui.goods?ui.goods():ui.race(0,"goods");P.tell("goods")},yard:x=>ui.yard?ui.yard(x):ui.region(x)};
P.go=(what,x)=>{if(what==="run"||what==="over")return P.toggle();if(P.busy)return;if(P.done&&(what==="build"||what==="price"||what==="line"))return P.toggle();fx("tap");if(AT[what]&&sheet.id===AT[what]&&!((what==="race"||what==="lab"||CR.includes(x))&&x!==undefined))return sheet.close();ROUTE[what]?ROUTE[what](x):ui.books(what)};
P.toggle=()=>{if(P.done)return finish();if(P.busy)return;P.run=!P.run;P.hold=0;fx("tap");if(sheet.id){sheet.close()}hud.mode();mood();teach.on(P.run?"run":"stop");hud.idle();wake()};
P.setSpeed=x=>{P.speed=x;write(KEY+"-speed",x);hud.mode();mood()};P.faster=()=>{P.setSpeed(P.speed%3+1);fx("tap")};
P.big=x=>{const e=document.documentElement;if(x!==undefined){e.classList.toggle("o1-big",x);write(KEY+"-big",x?"1":"0");dispatchEvent(new Event("resize"))}return e.classList.contains("o1-big")};
P.noise=async()=>{if(sound.is())sound.off();else{const p=sound.on();mood();await Promise.race([p,new Promise(d=>setTimeout(d,300))])}};
P.fx=(n,o)=>fx(n,o);
const fx=(n,o)=>{try{sound.fx(n,o)}catch{}};
function mood(){const S=P.S,a=P.now&&P.now.acc[P.me],o=S.co[P.me];if(!a)return;try{sound.mood({worry:Math.min(1,Math.max(0,(a.need>0?1-a.cover:0)*2.5,(S.used/R.limit(S)-.6)*2,o.money<0?-o.money/R.credit(S,P.me)*.6:0)),pace:P.run?.3+.2*P.speed:.2,age:R.age(S.y)})}catch{}}
function picked(r){if(P.choose)return r>=0&&P.choose(r);if(P.busy)return;if(P.pick)return P.pick(r);if(r<0){if(sheet.id)sheet.close();else{P.focus=null;aim()}return}fx("tap");ui.region(r)}
// for the choice of the home region in the start scene: the next region that is tapped on the board
const pickRegion=()=>new Promise(done=>{P.choose=r=>{P.choose=null;done(r)}});

// ---------- news of the year: at most two, the weightiest first
function news(b,scene){const S=P.S,me=P.me,L=[],n=c=>CO[S.co[c].style].name;
  if(!scene)for(const[t,x]of S.news){
    if(t==="ready"&&x.c===me)L.push({p:2,s:"done",icon:x.what==="line"?"mast":x.k,r:x.r,html:x.what==="line"?`<span>Din nye ledning fører strøm.</span>`:`<span>${$D(kind(x.k).name)} i ${$D(town(x.r))} er i drift nu.</span>`,...(R.KIND[x.k]&&R.KIND[x.k].mol?{s:"works"}:{})});
    else if(t==="took"&&x.from===me)L.push({p:3,s:"lost",who:x.c,r:x.r,bad:1,html:R.KIND[x.k]&&R.KIND[x.k].mol?`<span>${$D(n(x.c))} erstatter din gamle fabrik i ${$D(town(x.r))}.</span>`:`<span>${$D(n(x.c))} erstatter dit gamle værk i ${$D(town(x.r))}.</span>`,q:"took"});
    else if(t==="begun"&&x.c===me)L.push({p:2,s:"build",icon:x.l!==undefined?"mast":x.k,r:x.r,html:x.l!==undefined?`<span>Arbejdet på din ledning begynder.</span>`:`<span>Arbejdet begynder: ${$D(kind(x.k).name)}, ${$D(town(x.r))}.</span>`});
    else if(t==="late"&&x.c===me)L.push({p:3,s:"nope",icon:"info",r:x.r,bad:1,html:x.l!==undefined?`<span>Din ledning i køen kan ikke længere bygges.</span>`:`<span>${$D(kind(x.k).name)}, ${$D(town(x.r))}: ikke længere muligt.</span>`});
    else if(t==="coal")L.push({p:2,icon:"co",html:`<span>De sidste kulkraftværker lukker.</span>`});
    else if(t==="broke"&&x.c!==me)L.push({p:2,who:x.c,html:`<span>${$D(n(x.c))} er gået konkurs og begynder igen.</span>`});
    else if(t==="again"&&x.c===me)L.push({p:3,icon:"money",html:`<span>Rådet giver dig penge til at begynde igen.</span>`,go:"build"})}
  const now=digest(S);now.lead.forEach((c,r)=>{if(c===b.lead[r])return;if(c===me){L.push({p:2.2,s:"won",who:me,r,html:`<span>Du fører nu i ${$D(town(r))}.</span>`});P.board&&P.board.fx("won",{r,c:me})}else if(b.lead[r]===me&&c>=0){L.push({p:2.5,s:"lost",who:c,r,bad:1,html:`<span>${$D(n(c))} fører nu i ${$D(town(r))}.</span>`});P.board&&P.board.fx("lost",{r,c:me})}});
  if(!scene)for(const w of S.works)if(w.c!==me&&w.y0===S.y&&w.what==="plant"&&(S.h[me][w.r]>.1||S.plants.some(p=>p.c===me&&p.r===w.r)))L.push({p:.8,who:w.c,r:w.r,html:`<span>${$D(n(w.c))} bygger i ${$D(town(w.r))}.</span>`});
  if(S.mol)news2(b,now,scene,L,n);
  L.sort((p,q)=>q.p-p.p);const seen=new Set();let k=0;const k0=L[0]&&L[0].s;for(const m of L){const id=m.q2??m.r;if(k>(teach.learning?0:1)||seen.has(id)||teach.hush&&m.p<2)continue;seen.add(id);if(!k&&m.s)fx(m.s);hud.say(m);k++}
  if(S.mol&&!k0&&now.goods-b.goods>.08)fx("goods",{gain:.5});      // the own goods jump: heard, not told
  if(S.mol&&k){P.said=S.y;if(L[0].p>=2.4)teach.on("news")}         // the next first step waits until this is read
  if(!L.length)hud.idle()}
// level 2: works, prices, recipes and crowns. The same thing is not told again for some years (P.told)
const tell=(id,n)=>{const t=P.told??={};if(t[id]!==undefined&&P.S.y-t[id]<n)return false;t[id]=P.S.y;return true};
const STANDS={dear:(k,t)=>`<span>${$D(k)} i ${$D(t)} står stille: Strømmen er for dyr.</span>`,load:(k,t)=>`<span>${$D(k)} i ${$D(t)} står stille: Der er for lidt strøm til overs.</span>`,price:(k,t)=>`<span>${$D(k)} i ${$D(t)} står stille: Varerne er for billige.</span>`,law:(k,t)=>`<span>${$D(k)} i ${$D(t)} står stille: Koks er ikke længere tilladt.</span>`};
const LEADS={energy:`<span>Du fører nu i Energi.</span>`,tech:`<span>Du fører nu i Teknologi.</span>`,goods:`<span>Du fører nu i Velstand.</span>`},LOSES={energy:n=>`<span>${$D(n)} fører nu i Energi.</span>`,tech:n=>`<span>${$D(n)} fører nu i Teknologi.</span>`,goods:n=>`<span>${$D(n)} fører nu i Velstand.</span>`};
function news2(b,now,scene,L,n){const S=P.S,me=P.me,B=S.last&&S.last.mol,R2=T2.REACTION;
  if(scene){                                                          // after a contest: what may be built now
    const id=CONTEST[S.y];if(id&&S.mol.last&&S.mol.last.y===S.y&&tell("kind"+S.y,1)){const k=Object.keys(R.KIND).find(k=>R.KIND[k].mol&&R.KIND[k].from===S.y&&R.knows(S,me,k)),w=S.plants.find(p=>p.c===me&&p.k==="am"&&p.src!=="gas");
      if(k)L.push({p:2.6,q2:"kind",s:"done",icon:k,html:k==="hy"||P.pays(k)>0?`<span>Nyt: ${$D(kind(k).name)}. Tryk, og se, hvad det kan.</span>`:`<span>Nyt: ${$D(kind(k).name)}. I dag er strømmen for dyr til det.</span>`,go:"build"});
      else if(id==="gas")L.push({p:2.6,q2:"kind",icon:"flask",html:w?`<span>Din ammoniakfabrik kan nu bruge naturgas.</span>`:`<span>Ammoniakfabrikker kan nu bruge naturgas.</span>`,...(w?{go:"work",x:w.id}:{go:"build"})});
      else if(id==="water"&&S.co[me].inv.la)L.push({p:2.6,q2:"kind",icon:"la",html:`<span>Din præmie: Du må bygge tidlige vindmøller.</span>`,go:"build"})}
  }else{
    for(const[t,x]of S.news){
      if(t==="free")L.push({p:2.1,q2:"free"+x.id,icon:"seal",html:`<span>${$D(R2[x.id])}: Patentet er udløbet, opskriften er fri.</span>`,go:"lab",x:x.id});
      else if(t==="refit"&&x.c!==me&&tell("src"+x.c+x.src,30))L.push({p:1.4,who:x.c,r:x.r,html:x.src==="gas"?`<span>${$D(n(x.c))} laver nu brint af naturgas.</span>`:x.src==="water"?`<span>${$D(n(x.c))} laver nu brint af vand.</span>`:`<span>${$D(n(x.c))} laver nu brint af koks.</span>`})}
    if(B)for(const id in now.why){const w=B.works[id],was=b.why[id];if(!was||was===now.why[id])continue;
      if(STANDS[w.why]&&!STANDS[was]&&tell("dear"+id,8))L.push({p:2.4,s:"nope",icon:w.k,bad:1,q2:"w"+id,html:STANDS[w.why](kind(w.k).name,town(w.r)),go:"work",x:+id});
      else if(STANDS[was]&&!STANDS[w.why]&&w.why!=="rest"&&tell("runs"+id,8))L.push({p:1.5,icon:w.k,q2:"w"+id,html:`<span>${$D(kind(w.k).name)} i ${$D(town(w.r))} kører igen.</span>`,go:"work",x:+id})}
    const own=S.plants.some(p=>p.c===me&&R.KIND[p.k].good==="bread"),q=b.price?now.price/b.price:1;
    if(S.y>1905&&q>1.3&&tell("price",5))L.push({p:own?2.3:1.3,q2:"price",icon:"wheat",html:`<span>Prisen på gødning stiger hurtigt.</span>`,go:"goods"});else if(S.y>1905&&q<.75&&tell("price",5))L.push({p:own?2.3:1.2,q2:"price",icon:"wheat",html:`<span>Prisen på gødning falder.</span>`,go:"goods"});
    if(now.fee>1e-6&&!(b.fee>1e-6)&&tell("fee",20))L.push({p:2.2,s:"coin",icon:"seal",q2:"fee",html:`<span>Andre bruger din opskrift og betaler dig for den.</span>`,go:"goods"})}
  for(const k in LEADS){const a=b.crown&&b.crown[k],c=now.crown[k];if(a===c||c<0||S.y<1892)continue;if(c===me&&tell("c"+k,6))L.push({p:2.15,s:"won",q2:"c"+k,icon:k==="energy"?"power":k==="tech"?"flask":"wheat",html:LEADS[k],go:"goals"});else if(a===me&&tell("c"+k,6))L.push({p:2.45,s:"lost",q2:"c"+k,who:c,bad:1,html:LOSES[k](n(c)),go:"goals"})}}
// what the rivals say: only when something happened between them and the player, and not more often than every six years; the weightiest first
function voices(b){const S=P.S,me=P.me,t=S.last,L=[],near=r=>r!==undefined&&(S.h[me][r]>.1||S.plants.some(p=>p.c===me&&p.r===r)),v=P.voice??={y:-99};if(teach.on_||teach.hush||sheet.id||S.mol&&P.ms.length)return;
  for(const[k,x]of S.news){if(k==="took"&&x.from===me)L.push([9,x.c,"took"]);else if(k==="broke"&&x.c!==me)L.push([8,x.c,"broke"])}
  if(S.mol)said2(b,L);
  const u=S.used/R.limit(S);for(const g of[.6,.8,.92])if(b.used<g&&u>=g)L.push([7,[3,1,2][[.6,.8,.92].indexOf(g)],"co2"]);
  const now=G.table(S)[0].c;if(S.y>1892&&now!==b.first){if(now!==me)L.push([4,now,"lead"]);else L.push([5,b.first,"trail"])}
  for(const c of[1,2,3]){const p=S.co[c].plan;if(p&&p.y!==b.plan[c]&&p.k!==undefined&&near(p.r))L.push([2+c*.1,c,"plan"]);if(t.acc[c].dark>.03&&R.homesOf(S,c)>.05)L.push([3,c,"dark"])}
  L.sort((p,q)=>q[0]-p[0]);const x=S.mol?L.find(x=>!(v[x[2]+x[1]]>S.y-15)):L[0];if(!x||x[0]<7&&(S.y-v.y<6||v[x[2]+x[1]]>S.y-25)||S.mol&&x[0]===9&&S.y-v.y<4||x[0]<9&&(teach.due||teach.learning&&P.said===S.y))return;if(hud.speak(x[1],x[2])){v.y=S.y;v[x[2]+x[1]]=S.y;if(S.mol)teach.on("talk")}}
// level 2: who is good at the reaction of the next contest, who takes the lead in goods, who pays the player for a recipe, who changes the source of hydrogen
function said2(b,L){const S=P.S,me=P.me,m=matters(S,1)[0],c=M.standing(S).next.goods;if(m&&m.type==="race"&&m.n===1){const id=CONTEST[m.y],r=[1,2,3].filter(c=>(GOOD[S.co[c].style]||{})[id]===2);if(r.length)L.push([6,r[(S.seed+S.y)%r.length],"race"])}
  if(b.crown&&c>=0&&c!==me&&b.crown.goods!==c)L.push([4.5,c,"goods"]);for(const[k,x]of S.news)if(k==="refit"&&x.c!==me)L.push([5,x.c,"refit"]);if(S.last.acc[me].fee>1e-6&&!(b.fee>1e-6)){const p=[1,2,3].filter(c=>S.last.acc[c].fee<0);if(p.length)L.push([5.5,p[0],"licence"])}}
// the region where the most homes of the player sit in the dark on the hardest evening; before lines join the regions every one needs power of its own
const lack=()=>{const L=P.now,me=P.me;let b=0,v=-1;for(let r=0;r<R.NR;r++){const x=L.own[me][r]*L.dark[me][r]+1e-6*L.own[me][r]*(L.room[me][r]<0?1:0);if(x>v){v=x;b=r}}return b};
P.lack=()=>{const a=P.now&&P.now.acc[P.me];return a&&a.need>0&&a.cover<.995?lack():-1};
// what the company needs most, when there is no news
P.advice=()=>{const S=P.S,me=P.me,o=S.co[me],a=P.now&&P.now.acc[me];if(sheet.id)return null;if(P.done)return{icon:"flag",html:`<span>Spillet er slut. Tryk for at se resultatet.</span>`,go:"over"};if(teach.on_)return teach.line();if(teach.hush)return null;if(!a)return null;const free=R.crews(S.y,o)-R.busy(S,me);
  if(a.need>0&&a.cover<.995){const r=lack(),coming=S.works.some(w=>w.c===me&&(w.what==="line"||P.now.g[w.r]===P.now.g[r]));return coming?{icon:"power",bad:1,html:`<span>Husstande i ${$D(town(r))} mangler strøm. Hjælpen er på vej.</span>`,r}:{icon:"power",bad:1,html:`<span>Husstande i ${$D(town(r))} mangler strøm. Byg dér.</span>`,r}}
  if(o.money<-.8*R.credit(S,me))return{icon:"money",bad:1,html:`<span>Du skylder næsten så meget, som du må.</span>`,go:"money"};
  const pace=P.now.acc.reduce((s,a)=>s+a.co2-a.saved,0),out=pace>1e-6?Math.round(S.y+(R.limit(S)-S.used)/pace):9999;if(S.used>.6*R.limit(S)&&out<=S.y+15&&out<R.Y1)return{icon:"warn",bad:1,html:`<span>Med det nuværende tempo er CO2-kontoen tom i ${$D(out)}.</span>`,go:"co2"};
  if(free>0&&o.money>.9*Math.max(a.homes,R.bill(S)*R.RULE.small))return{icon:"money",html:`<span>Ledige penge går til dine ejere. Byg i stedet.</span>`,go:"build"};
  const n=matters(S,1)[0];if(S.mol){const x=advice2(n,free);if(x)return x}if(n&&n.n===1)return{icon:n.type==="week"?"crown":"clock",html:n.type==="week"?`<span>Næste år: den hårdeste uge.</span>`:n.type==="tender"?`<span>Næste år: støtte til grønt brændstof.</span>`:n.type==="law"?`<span>Næste år: afstemning om en lov.</span>`:n.type==="lot"?`<span>Næste år: en auktion.</span>`:`<span>Næste år: tre opfindelser.</span>`,go:"goals"};
  if(free>0&&!o.queue.length&&ui.able()){const b=P.run?null:ui.best();return b&&b.v>.1?{icon:b.k,html:`<span>Et godt næste skridt: ${$D(kind(b.k).name)}, ${$D(town(b.r))}.</span>`,r:b.r}:{icon:"crew",html:`<span>Et hold er ledigt. Tryk for at bygge.</span>`,go:"build"}}
  if(!P.run)return{icon:"play",html:`<span>Uret står stille. Tryk på start.</span>`,go:"run"};return null};
// level 2: a contest that comes, a works that never runs, spare power that could make something, and how much of its fertiliser Denmark makes itself
let guess={};
const yards=()=>{const S=P.S,me=P.me,key=S.y+"/"+S.plants.length+"/"+S.works.length+"/"+S.seed;if(guess.key===key)return guess.x;let b=null;const mine=P.now.g,on=r=>S.plants.some(p=>p.c===me&&!R.KIND[p.k].mol&&mine[p.r]===mine[r]);
  for(const k of["am","me","pl","ar"])if(R.knows(S,me,k)&&S.y<R.KIND[k].to)for(let r=0;r<R.NR;r++){if(!on(r)||R.taken(S,r).c.length||S.works.some(w=>w.c===me&&w.r===r&&w.k===k))continue;const a=R.may(S,me,k,r);if(!a.ok)continue;const c=M.card(S,me,k,r,M.source(S,me,k,r)),v=c.profit/c.cost;if(v>.05&&(!b||v>b.v))b={k,r,v}}guess={key,x:b};return b};
function advice2(n,free){const S=P.S,me=P.me,B=P.now.mol;
  if(n&&n.type==="race"&&n.n<=2)return{icon:"flask",html:n.n===1?`<span>Dyst næste år: ${$D(T2.REACTION[CONTEST[n.y]])}.</span>`:`<span>Dyst om to år: ${$D(T2.REACTION[CONTEST[n.y]])}.</span>`,go:"lab",x:CONTEST[n.y]};
  if(B)for(const id in B.works){const w=B.works[id];if(w.c===me&&STANDS[w.why])return{icon:w.k,bad:1,html:STANDS[w.why](kind(w.k).name,town(w.r)),go:"work",x:+id}}
  if(free>0&&!S.co[me].queue.length&&!P.run){const x=yards();if(x)return{icon:x.k,html:R.KIND[x.k].good==="fuel"?`<span>Strøm til overs kan blive til brændstof i ${$D(town(x.r))}.</span>`:`<span>Strøm til overs kan blive til gødning i ${$D(town(x.r))}.</span>`,go:"yard",x:x.r}}
  if(B&&S.y>1914&&!P.run&&!S.plants.some(p=>p.c===me&&R.KIND[p.k].good)){const q=R.sum(B.home.bread)/B.need.bread;if(q<.7&&S.y%3===0)return{icon:"wheat",html:`<span>Danmark laver selv ${$D(pct(q))} af sin gødning.</span>`,go:"goods"}}return null}
// the name of a region for the buttons on the board
const label=r=>{const S=P.S;if(!S)return town(r);const l=flat.leader(S,r),h=pct(S.h[P.me][r]);return(l.c<0?`<span>${$D(town(r))}. Ingen fører. Frie husstande ${$D(pct(R.free(S,r)))}.</span>`:l.c===P.me?`<span>${$D(town(r))}. Du fører med ${$D(h)}.</span>`:`<span>${$D(town(r))}. ${$D(CO[S.co[l.c].style].name)} fører med ${$D(pct(l.share))}. Du har ${$D(h)}.</span>`).replace(/<[^>]+>/g,"")};

// ---------- the board follows the sheet: what bars and sheets cover stays free of regions
const layout=()=>innerHeight<=500&&innerWidth>=600?"side":innerWidth>=900?"wide":"phone";
// in a language that runs from right to left the bars and sheets stand on the other side of the board
const turn=p=>document.documentElement.dir==="rtl"?{...p,left:p.right,right:p.left}:p;
function pads(){const l=layout(),e=sheet.el,b=hud.board.getBoundingClientRect(),w=e&&sheet.id&&!sheet.id.startsWith("sc-")?e.getBoundingClientRect():null,crowns=P.S&&P.S.mol?parseFloat(getComputedStyle(hud.three).getPropertyValue("--h"))||0:0,p=l==="wide"?{top:86,bottom:104,left:12,right:12}:l==="side"?{top:4,bottom:4,left:w?0:268,right:0}:{top:crowns,bottom:54,left:0,right:0};      // crowns: the strip of level 2 on the upper edge of the board
  if(!w)return turn(p);const z=e.dataset.size;if(z==="strip"||l==="phone"){if(z!=="tall"&&z!=="full")p.bottom=Math.max(l==="wide"?104:0,Math.round(b.bottom-(innerHeight-w.height)))+(z==="strip"&&l!=="wide"?6:0)}else p.right=Math.round(w.width)+12;return turn(p)}
const aim=ms=>P.board&&P.board.go(P.focus,{...pads(),...(ms===undefined?{}:{ms})});
function follow(e){const{id,size}=e.detail;hud.root.dataset.sheet=id?size:"";if(id)hud.silence();if(id&&hud.now&&(hud.now.idle||size==="strip"))hud.clear();if(!id&&!P.busy)setTimeout(()=>{if(!sheet.id&&!P.busy)hud.idle()},320);if(!id){P.focus=null;if(P.after!==undefined)P.preview(null);fx("close")}if(id.startsWith("sc-"))return;aim();wake()}

// the way to the other level stands in the menu, after the games of this one
function beside(e){if(e.detail.id!=="menu"||!sheet.el)return;const at=sheet.el.querySelector('[data-a="swap"]')||sheet.el.querySelector('[data-a="new"]');if(!at||sheet.el.querySelector('[data-a="other"]'))return;const l=3-lv(),k=kept(l),line=k?`<small>Fortsæt i ${$D(k.S.y)}. Dette spil forbliver gemt.</small>`:l===2?`<small>1890 til 2050. Dette spil forbliver gemt.</small>`:`<small>1850 til 2050. Dette spil forbliver gemt.</small>`;
  const b=el(l===2?`<button type="button" class="o1-card o1-one" data-a="other"><span class="o1-pic">${$D(ic("flask",26))}</span><b>Niveau 2: Molekyler</b>${$D(line)}</button>`:`<button type="button" class="o1-card o1-one" data-a="other"><span class="o1-pic">${$D(ic("la",26))}</span><b>Niveau 1: Lys</b>${$D(line)}</button>`);b.addEventListener("click",()=>{if(P.busy)return;fx("tap");P.other()});at.after(b)}

async function boot(){
  if(read(KEY+"-big","0")==="1")document.documentElement.classList.add("o1-big");
  hud=makeHud(P);ui=makeSheets(P);teach=teacher(P,hud,ui);P.hud=hud;P.ui=ui;P.teach=teach;
  hud.root.addEventListener("o1:sheet",follow);hud.root.addEventListener("o1:sheet",beside);
  const keep=()=>{if(!other())P.save()};document.addEventListener("visibilitychange",()=>{if(document.hidden)keep();else if(other()){P.demo=true;location.reload()}else wake()});addEventListener("pagehide",keep);
  let rs=0;addEventListener("resize",()=>{clearTimeout(rs);rs=setTimeout(()=>aim(0),120)});
  addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||P.busy)return;const k=e.key.toLowerCase(),b=e.target.closest&&e.target.closest("button,a,summary"),tabs=P.S&&P.S.mol?["build","price","lab","race","goals"]:["build","price","race","goals"];
    if(k===" "&&!b||k==="p"){e.preventDefault();P.toggle()}else if("12345".includes(k)&&k.length===1){if(tabs[k-1])P.go(tabs[k-1])}else if(k==="u"){if(P.undo)back()}else if(k==="m")P.go("menu");else if(k==="+")P.setSpeed(Math.min(3,P.speed+1));else if(k==="-")P.setSpeed(Math.max(1,P.speed-1))});
  const opt={me:P.me,still:still(),onpick:picked,names:label};
  const ready=(async()=>{let B=null;if(!query.has("flat"))try{const c=document.createElement("canvas").getContext("webgl2");if(c){c.getExtension("WEBGL_lose_context")?.loseContext();B=await(await import("./board.js")).board(hud.board,opt)}}catch(e){console.warn("board",e);hud.board.replaceChildren()}
    P.board=B||await flat.board(hud.board,opt);P.board.set(P.S||G.begin({seed:7,level:1}),{quiet:true});P.focus=null;aim(0)})();
  await loadScenes();title({level:query.get("level")==="2"?2:query.get("level")==="1"?1:0});await ready}
async function loadScenes(){try{scenes=await import("./scenes.js")}catch(e){console.warn("stand-in for the scenes",String(e).slice(0,120));scenes={async scene(){},async start(c){return c.saved?"resume":{}},async broke(){},async end(){return"look"}}}}
boot();
/* made by a program from /assets/js/game/one/main.js, sha256 1e9e9a200fceac28 */
