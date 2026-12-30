import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the page. Holds the state, runs the clock, takes orders, saves, plays the moments one after the other and tells the news.
import * as R from "./rules.js";
import * as C from "./council.js";
import * as G from "./game.js";
import {sheet,ic,still,pct,esc} from "./kit.js";
import {KINDS,CO,WHY} from "./cards.js";
import {sound} from "./sound.js";
import {hud as makeHud,town,cash,matters} from "./hud.js";
import {sheets as makeSheets,pic} from "./sheets.js";
import {teacher} from "./teach.js";
import * as flat from "./flat.js";
let scenes=null;                                                     // scenes.js, or a stand-in that lets the computer answer

const KEY="game-one",YEAR=2200,HOLD=2600,query=new URLSearchParams(location.search);
const read=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},write=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}},drop=k=>{try{localStorage.removeItem(k)}catch{}};
const P={S:null,me:0,ms:[],board:null,sound,run:false,speed:Math.min(3,Math.max(1,+read(KEY+"-speed","1")||1)),acc:0,hold:0,busy:true,done:false,undo:null,focus:null,pick:null};
let hud,ui,teach,raf=0,last=0;
export const play=P;                                                 // for tests

// ---------- saving: after every order and every year; the moments that wait are saved too
P.save=()=>{if(!P.S||P.demo)return;P.saved=write(KEY,JSON.stringify({v:1,S:P.S,ms:P.ms}));if(!P.saved&&!P.warned&&hud){P.warned=true;hud.say({icon:"warn",bad:1,html:`<span>Denne browser gemmer ikke dit spil. Kopiér spilkoden.</span>`,go:"menu",p:3})}};
const parse=t=>{try{const x=JSON.parse(t);return x&&x.S&&x.S.v===R.VERSION&&Array.isArray(x.S.co)&&x.S.co.length===4?x:null}catch{return null}};
const pack=async(b,way)=>{const s=new Blob([b]).stream().pipeThrough(way);return new Uint8Array(await new Response(s).arrayBuffer())},b64=a=>{let s="";for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
P.code=async()=>{const t=new TextEncoder().encode(JSON.stringify({v:1,S:P.S,ms:P.ms}));try{return"OD1z"+b64(await pack(t,new CompressionStream("deflate-raw")))}catch{return"OD1p"+b64(t)}};
P.load=async t=>{t=String(t).replace(/\s+/g,"");let x=null;try{const a=Uint8Array.from(atob(t.slice(4)),c=>c.charCodeAt(0));x=t.startsWith("OD1z")?await pack(a,new DecompressionStream("deflate-raw")):t.startsWith("OD1p")?a:null;x=x&&parse(new TextDecoder().decode(x))}catch{}
  if(!x)return false;sheet.close();P.S=books(x.S);P.ms=x.ms||[];P.done=false;P.run=false;P.undo=null;P.save();fresh();hud.say({icon:"check",html:`<span>Spillet fra ${$D(P.S.y)} er indlæst.</span>`,p:2});go();return true};

// ---------- the clock: 2.2 seconds a year; it stands while anything is open, for a moment after an order, and when the page is hidden
const stands=()=>!P.run||P.busy||!!sheet.id||document.hidden;
function frame(t){raf=0;const dt=Math.min(250,Math.max(0,t-last));last=t;if(stands())return;if(t>=P.hold){P.acc+=dt*P.speed/YEAR;if(P.acc>=1){P.acc=0;hud.turn(0);year()}else hud.turn(P.acc)}wake()}
function wake(){if(raf||stands())return;last=performance.now();raf=requestAnimationFrame(frame)}
// the books as things stand: this year counted ahead on a copy; the top bar, the books and every order speak of the same numbers
const look=()=>{const S=P.S;P.now=R.year(R.copy(S),true).last;return P.now};
// before the first year is counted the books show what it would bring
const books=S=>{if(!S.last)S.last=R.year(R.copy(S),true).last;return S};
const digest=S=>({lead:R.NAMES.map((_,r)=>flat.leader(S,r).c),first:G.table(S)[0].c,used:S.used/R.limit(S),plan:S.co.map(o=>o.plan&&o.plan.y)});
function year(){const S=P.S,b=digest(S);P.undo=null;hud.forget("order");P.ms=G.tick(S,P.me);look();P.save();P.board&&P.board.set(S);hud.draw();fx("year");mood();news(b);voices(b);teach.on("year",S.y);if(P.ms.length||G.over(S)||S.news.some(n=>n[0]==="broke"&&n[1].c===P.me))moments()}

// ---------- the moments: one after the other, the clock stands
const waits=m=>m.type==="sign"?!P.S.done[m.id]:!P.S.done["m"+m.y];
const ctx=()=>({S:P.S,me:P.me,get board(){return P.board},sound,saved:P.old?P.old.S:false,save:P.save,pickRegion});
// if a screen fails, the computer answers, so that a game never hangs
const auto=m=>{const S=P.S,w=[0,1,2,3].map(c=>c);if(m.type==="sign")G.answerSign(S,m,P.me,C.way(S,P.me,m.id));else if(m.type==="draft"){if(G.draftStep(S,m,P.me)>=0)G.draftStep(S,m,P.me,"money")}else if(m.type==="lot")G.answerLot(S,m,P.me,0);else if(m.type==="law")G.answerLaw(S,m,P.me,m.think[P.me]>0);else G.answerWeek(S,m,P.me,0);return w};
async function moments(){P.busy=true;hud.clear();hud.silence();sheet.id&&sheet.close();
  if(P.S.news.some(n=>n[0]==="broke"&&n[1].c===P.me)&&P.fell!==P.S.y){P.fell=P.S.y;try{await scenes.broke(ctx())}catch(e){console.warn(e)}}
  while(P.ms.length){const m=P.ms[0];if(waits(m)){const b=digest(P.S);try{await scenes.scene(m,ctx())}catch(e){console.warn("scene",m.type,e)}if(waits(m))auto(m);P.ms.shift();P.changed();news(b,true)}else P.ms.shift()}
  if(G.over(P.S))return finish();P.busy=false;hud.draw();mood();hud.idle();wake()}
async function finish(){P.busy=true;P.run=false;P.done=true;hud.mode();let x="look";try{x=await scenes.end(ctx(),G.over(P.S))}catch(e){console.warn(e)}
  if(x==="again")return begin({homes:P.S.co.map(o=>o.home),level:P.S.level});if(x==="new")return title(true);P.busy=false;hud.draw();P.focus=null;aim();hud.idle()}

// ---------- start, go on, begin anew
async function title(anew){P.busy=true;P.run=false;hud.clear();let old=anew===true?null:parse(read(KEY,""));const put=!old&&anew!==true&&P.before();if(put)old=put;P.old=old&&(old.S.y>R.Y0||old.S.works.length)?old:null;P.demo=!P.old;P.S=books(P.old?P.old.S:G.begin({seed:7,level:1}));P.ms=P.old?P.old.ms||[]:[];P.done=false;paint();let x;try{x=await scenes.start(ctx())}catch(e){console.warn(e);x=P.old?"resume":{}}
  P.choose=null;if(x==="resume"&&P.old){P.demo=false;if(put){P.save();drop(KEY+"-last")}fresh();return go()}begin(x==="resume"||!x?{}:x)}
function begin(o={}){P.choose=null;aside();const seed=o.seed??(Date.now()%2147480000+1);P.demo=false;P.S=books(G.begin({seed,homes:o.homes||[8,11,4,0],level:o.level??1}));P.ms=[];P.done=false;P.run=false;P.undo=null;P.fell=0;P.save();try{navigator.storage?.persist?.().catch(()=>{})}catch{}fresh();P.busy=false;teach.begin()}
// a new game puts the one before aside; the menu brings it back, and the two change places
const aside=()=>{const t=read(KEY,""),x=parse(t);if(x&&!G.over(x.S)&&(x.S.y>R.Y0||x.S.works.length))write(KEY+"-last",t)};
P.anew=()=>{aside();drop(KEY);P.old=null;title(true)};
P.before=()=>parse(read(KEY+"-last",""));
P.swap=()=>{const x=P.before();if(!x)return;P.save();const t=read(KEY,"");sheet.close();P.S=books(x.S);P.ms=x.ms||[];P.done=false;P.run=false;P.undo=null;if(G.over(JSON.parse(t).S))drop(KEY+"-last");else write(KEY+"-last",t);P.save();fresh();hud.say({icon:"check",html:`<span>Du er tilbage i ${$D(P.S.y)}.</span>`,p:2});go()};
const paint=()=>{look();P.board&&P.board.set(P.S,{quiet:true});hud.draw()};
function fresh(){P.acc=0;P.voice={y:P.S.y-3};hud.silence();hud.turn(0);P.board&&P.board.night(0);paint();P.focus=null;aim(0);sound.scene("play");mood()}
function go(){if(P.ms.some(waits)||G.over(P.S))return moments();P.busy=false;hud.draw();hud.idle();wake()}

// ---------- orders
P.ask=o=>o.court!==undefined?R.mayCourt(P.S,P.me,o.court):G.ask(P.S,P.me,o);
P.give=(o,wait)=>{const S=P.S,copy=JSON.stringify(S),y=S.y;let ok;const w={...o};if(!w.over)delete w.over;
  if(wait)ok=G.wait(S,P.me,w);else if(o.close!==undefined)ok=R.close(S,P.me,o.close);else if(o.court!==undefined)ok=R.court(S,P.me,o.court).ok;else ok=G.order(S,P.me,o).ok;
  if(!ok)return P.nope(sheet.el&&sheet.el.querySelector(".o1-yes"));
  const yes=sheet.el&&sheet.el.querySelector(".o1-yes"),from=yes&&yes.getBoundingClientRect(),paid=P.S.co[P.me].money;P.undo={copy,y};P.acc=0;P.hold=performance.now()+HOLD;hud.turn(0);sheet.close();P.changed();fx("order");if(o.close===undefined&&o.court===undefined)hud.fly(ic(o.l!==undefined?"mast":o.k,26),from,wait?".o1-slot.wait:last-child":".o1-slot[data-r]");const spent=JSON.parse(copy).co[P.me].money-paid;if(spent>0)hud.float(`−${$D(cash(spent))}`);
  const site=!wait&&S.works.filter(x=>x.c===P.me).at(-1),html=wait?`<span>Det er i kø og starter af sig selv.</span>`:o.close!==undefined?`<span>Værket er lukket.</span>`:o.court!==undefined?`<span>Din kampagne i ${$D(esc(town(o.court)))} begynder.</span>`:o.l!==undefined?`<span>Ledningen er klar i ${$D(site.ready)}.</span>`:`<span>${$D(KINDS[o.k].name)}: klar i ${$D(site.ready)}.</span>`;
  hud.say({id:"order",icon:wait?"clock":o.l!==undefined?"mast":o.k||"check",html,r:o.r??o.court,act:{html:`<span>Fortryd</span>`,fn:back},ms:5000,p:3});teach.on("give",o);wake()};
function back(){const u=P.undo;if(!u||P.S.y!==u.y||P.busy)return;P.undo=null;P.S=books(JSON.parse(u.copy));P.changed();fx("undo");hud.say({id:"order",icon:"undo",html:`<span>Det er fortrudt.</span>`,p:3})}
P.changed=()=>{P.save();look();P.board&&P.board.set(P.S);hud.draw()};
P.lever=x=>{R.price(P.S,P.me,x);P.changed();fx("bid",{pitch:2*x});teach.on("lever",x)};
// what the top bar and the board show while an order is being looked at
P.preview=(o,after)=>{P.after=after||null;hud.draw(P.after||undefined);if(o!==undefined&&P.board)P.board.ghost(o&&o.court===undefined?{c:P.me,...o,over:o.over||undefined}:null)};
P.unpick=()=>{P.pick=null;P.board&&P.board.mark(null)};
P.nope=(b,text,r)=>{fx("nope");if(b&&!still()&&b.animate)b.animate([{transform:"none"},{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}],{duration:200});if(text)hud.say({id:"order",icon:"info",html:text,r,p:3})};
P.tell=(e,x)=>teach.on(e,x);

// ---------- taps
const AT={build:"build",price:"price",race:"race",goals:"goals",co2:"goals",menu:"menu"};
P.go=(what,x)=>{if(what==="run"||what==="over")return P.toggle();if(P.busy)return;if(P.done&&(what==="build"||what==="price"||what==="line"))return P.toggle();fx("tap");if(AT[what]&&sheet.id===AT[what]&&!(what==="race"&&x!==undefined))return sheet.close();if(what==="region")ui.region(x);else if(what==="build")ui.build();else if(what==="price")ui.price();else if(what==="race")ui.race(x);else if(what==="goals")ui.goals();else if(what==="co2")ui.goals("co2");else if(what==="menu")ui.menu();else if(what==="line")ui.line(x);else ui.books(what)};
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
    if(t==="ready"&&x.c===me)L.push({p:2,s:"done",icon:x.what==="line"?"mast":x.k,r:x.r,html:x.what==="line"?`<span>Din nye ledning fører strøm.</span>`:`<span>${$D(KINDS[x.k].name)} i ${$D(town(x.r))} er i drift nu.</span>`});
    else if(t==="took"&&x.from===me)L.push({p:3,s:"lost",who:x.c,r:x.r,bad:1,html:`<span>${$D(n(x.c))} erstatter dit gamle værk i ${$D(town(x.r))}.</span>`,q:"took"});
    else if(t==="begun"&&x.c===me)L.push({p:2,s:"build",icon:x.l!==undefined?"mast":x.k,r:x.r,html:x.l!==undefined?`<span>Arbejdet på din ledning begynder.</span>`:`<span>Arbejdet begynder: ${$D(KINDS[x.k].name)}, ${$D(town(x.r))}.</span>`});
    else if(t==="late"&&x.c===me)L.push({p:3,s:"nope",icon:"info",r:x.r,bad:1,html:x.l!==undefined?`<span>Din ledning i køen kan ikke længere bygges.</span>`:`<span>${$D(KINDS[x.k].name)}, ${$D(town(x.r))}: ikke længere muligt.</span>`});
    else if(t==="coal")L.push({p:2,icon:"co",html:`<span>De sidste kulkraftværker lukker.</span>`});
    else if(t==="broke"&&x.c!==me)L.push({p:2,who:x.c,html:`<span>${$D(n(x.c))} er gået konkurs og begynder igen.</span>`});
    else if(t==="again"&&x.c===me)L.push({p:3,icon:"money",html:`<span>Rådet giver dig penge til at begynde igen.</span>`,go:"build"})}
  const now=digest(S);now.lead.forEach((c,r)=>{if(c===b.lead[r])return;if(c===me){L.push({p:2.2,s:"won",who:me,r,html:`<span>Du fører nu i ${$D(town(r))}.</span>`});P.board&&P.board.fx("won",{r,c:me})}else if(b.lead[r]===me&&c>=0){L.push({p:2.5,s:"lost",who:c,r,bad:1,html:`<span>${$D(n(c))} fører nu i ${$D(town(r))}.</span>`});P.board&&P.board.fx("lost",{r,c:me})}});
  if(!scene)for(const w of S.works)if(w.c!==me&&w.y0===S.y&&w.what==="plant"&&(S.h[me][w.r]>.1||S.plants.some(p=>p.c===me&&p.r===w.r)))L.push({p:.8,who:w.c,r:w.r,html:`<span>${$D(n(w.c))} bygger i ${$D(town(w.r))}.</span>`});
  L.sort((p,q)=>q.p-p.p);const seen=new Set();let k=0;for(const m of L){if(k>1||seen.has(m.r))continue;seen.add(m.r);if(!k&&m.s)fx(m.s);hud.say(m);k++}
  if(!L.length)hud.idle()}
// what the rivals say: only when something happened between them and the player, and not more often than every six years; the weightiest first
function voices(b){const S=P.S,me=P.me,t=S.last,L=[],near=r=>r!==undefined&&(S.h[me][r]>.1||S.plants.some(p=>p.c===me&&p.r===r)),v=P.voice??={y:-99};if(teach.on_||sheet.id)return;
  for(const[k,x]of S.news){if(k==="took"&&x.from===me)L.push([9,x.c,"took"]);else if(k==="broke"&&x.c!==me)L.push([8,x.c,"broke"])}
  const u=S.used/R.limit(S);for(const g of[.6,.8,.92])if(b.used<g&&u>=g)L.push([7,[3,1,2][[.6,.8,.92].indexOf(g)],"co2"]);
  const now=G.table(S)[0].c;if(S.y>1892&&now!==b.first){if(now!==me)L.push([4,now,"lead"]);else L.push([5,b.first,"trail"])}
  for(const c of[1,2,3]){const p=S.co[c].plan;if(p&&p.y!==b.plan[c]&&p.k!==undefined&&near(p.r))L.push([2+c*.1,c,"plan"]);if(t.acc[c].dark>.03&&R.homesOf(S,c)>.05)L.push([3,c,"dark"])}
  L.sort((p,q)=>q[0]-p[0]);const x=L[0];if(!x||x[0]<7&&(S.y-v.y<6||v[x[2]+x[1]]>S.y-25))return;if(hud.speak(x[1],x[2])){v.y=S.y;v[x[2]+x[1]]=S.y}}
// the region where the most homes of the player sit in the dark on the hardest evening; before lines join the regions every one needs power of its own
const lack=()=>{const L=P.now,me=P.me;let b=0,v=-1;for(let r=0;r<R.NR;r++){const x=L.own[me][r]*L.dark[me][r]+1e-6*L.own[me][r]*(L.room[me][r]<0?1:0);if(x>v){v=x;b=r}}return b};
// what the company needs most, when there is no news
P.advice=()=>{const S=P.S,me=P.me,o=S.co[me],a=P.now&&P.now.acc[me];if(sheet.id)return null;if(P.done)return{icon:"flag",html:`<span>Spillet er slut. Tryk for at se resultatet.</span>`,go:"over"};if(teach.on_)return teach.line();if(!a)return null;const free=R.crews(S.y,o)-R.busy(S,me);
  if(a.need>0&&a.cover<.995){const r=lack(),coming=S.works.some(w=>w.c===me&&(w.what==="line"||P.now.g[w.r]===P.now.g[r]));return coming?{icon:"power",bad:1,html:`<span>Husstande i ${$D(town(r))} mangler strøm. Hjælpen er på vej.</span>`,r}:{icon:"power",bad:1,html:`<span>Husstande i ${$D(town(r))} mangler strøm. Byg dér.</span>`,r}}
  if(o.money<-.8*R.credit(S,me))return{icon:"money",bad:1,html:`<span>Du skylder næsten så meget, som du må.</span>`,go:"money"};
  const pace=P.now.acc.reduce((s,a)=>s+a.co2-a.saved,0),out=pace>1e-6?Math.round(S.y+(R.limit(S)-S.used)/pace):9999;if(S.used>.6*R.limit(S)&&out<=S.y+15&&out<R.Y1)return{icon:"warn",bad:1,html:`<span>Med det nuværende tempo er CO2-kontoen tom i ${$D(out)}.</span>`,go:"co2"};
  if(free>0&&o.money>.9*Math.max(a.homes,R.bill(S)*R.RULE.small))return{icon:"money",html:`<span>Ledige penge går til dine ejere. Byg i stedet.</span>`,go:"build"};
  const n=matters(S,1)[0];if(n&&n.n===1)return{icon:n.type==="week"?"crown":"clock",html:n.type==="week"?`<span>Næste år: den hårdeste uge.</span>`:n.type==="law"?`<span>Næste år: afstemning om en lov.</span>`:n.type==="lot"?`<span>Næste år: en auktion.</span>`:`<span>Næste år: tre opfindelser.</span>`,go:"goals"};
  if(free>0&&!o.queue.length&&ui.able()){const b=P.run?null:ui.best();return b&&b.v>.1?{icon:b.k,html:`<span>Et godt næste skridt: ${$D(KINDS[b.k].name)}, ${$D(town(b.r))}.</span>`,r:b.r}:{icon:"crew",html:`<span>Et hold er ledigt. Tryk for at bygge.</span>`,go:"build"}}
  if(!P.run)return{icon:"play",html:`<span>Uret står stille. Tryk på start.</span>`,go:"run"};return null};
// the name of a region for the buttons on the board
const label=r=>{const S=P.S;if(!S)return town(r);const l=flat.leader(S,r),h=pct(S.h[P.me][r]);return(l.c<0?`<span>${$D(town(r))}. Ingen fører. Frie husstande ${$D(pct(R.free(S,r)))}.</span>`:l.c===P.me?`<span>${$D(town(r))}. Du fører med ${$D(h)}.</span>`:`<span>${$D(town(r))}. ${$D(CO[S.co[l.c].style].name)} fører med ${$D(pct(l.share))}. Du har ${$D(h)}.</span>`).replace(/<[^>]+>/g,"")};

// ---------- the board follows the sheet: what bars and sheets cover stays free of regions
const layout=()=>innerHeight<=500&&innerWidth>=600?"side":innerWidth>=900?"wide":"phone";
// in a language that runs from right to left the bars and sheets stand on the other side of the board
const turn=p=>document.documentElement.dir==="rtl"?{...p,left:p.right,right:p.left}:p;
function pads(){const l=layout(),e=sheet.el,b=hud.board.getBoundingClientRect(),w=e&&sheet.id&&!sheet.id.startsWith("sc-")?e.getBoundingClientRect():null,p=l==="wide"?{top:86,bottom:104,left:12,right:12}:l==="side"?{top:4,bottom:4,left:w?0:268,right:0}:{top:0,bottom:54,left:0,right:0};
  if(!w)return turn(p);const z=e.dataset.size;if(z==="strip"||l==="phone"){if(z!=="tall"&&z!=="full")p.bottom=Math.max(l==="wide"?104:0,Math.round(b.bottom-(innerHeight-w.height)))+(z==="strip"&&l!=="wide"?6:0)}else p.right=Math.round(w.width)+12;return turn(p)}
const aim=ms=>P.board&&P.board.go(P.focus,{...pads(),...(ms===undefined?{}:{ms})});
function follow(e){const{id,size}=e.detail;hud.root.dataset.sheet=id?size:"";if(id)hud.silence();if(id&&hud.now&&(hud.now.idle||size==="strip"))hud.clear();if(!id&&!P.busy)setTimeout(()=>{if(!sheet.id&&!P.busy)hud.idle()},320);if(!id){P.focus=null;if(P.after!==undefined)P.preview(null);fx("close")}if(id.startsWith("sc-"))return;aim();wake()}

async function boot(){
  if(read(KEY+"-big","0")==="1")document.documentElement.classList.add("o1-big");
  hud=makeHud(P);ui=makeSheets(P);teach=teacher(P,hud,ui);P.hud=hud;P.ui=ui;P.teach=teach;
  hud.root.addEventListener("o1:sheet",follow);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)P.save();else wake()});addEventListener("pagehide",P.save);
  let rs=0;addEventListener("resize",()=>{clearTimeout(rs);rs=setTimeout(()=>aim(0),120)});
  addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||P.busy)return;const k=e.key.toLowerCase(),b=e.target.closest&&e.target.closest("button,a,summary");
    if(k===" "&&!b||k==="p"){e.preventDefault();P.toggle()}else if("1234".includes(k)&&k.length===1)P.go(["build","price","race","goals"][k-1]);else if(k==="u"){if(P.undo)back()}else if(k==="m")P.go("menu");else if(k==="+")P.setSpeed(Math.min(3,P.speed+1));else if(k==="-")P.setSpeed(Math.max(1,P.speed-1))});
  const opt={me:P.me,still:still(),onpick:picked,names:label};
  const ready=(async()=>{let B=null;if(!query.has("flat"))try{const c=document.createElement("canvas").getContext("webgl2");if(c){c.getExtension("WEBGL_lose_context")?.loseContext();B=await(await import("./board.js")).board(hud.board,opt)}}catch(e){console.warn("board",e);hud.board.replaceChildren()}
    P.board=B||await flat.board(hud.board,opt);P.board.set(P.S||G.begin({seed:7,level:1}),{quiet:true});P.focus=null;aim(0)})();
  await loadScenes();title();await ready}
async function loadScenes(){try{scenes=await import("./scenes.js")}catch(e){console.warn("stand-in for the scenes",String(e).slice(0,120));scenes={async scene(){},async start(c){return c.saved?"resume":{}},async broke(){},async end(){return"look"}}}}
boot();
/* made by a program from /assets/js/game/one/main.js, sha256 3102d19a0ca1bb9d */
