import{$D,$P,$Z}from"../../i18n.js";// The main game of "Mill to Molecule": four companies on one Denmark, on the living 3D map, by the clock. This module starts the page, lets the time run, moves crews and borders, and passes on every click.
// The rules stand in live.js, rules.js, council.js and market.js, the rivals in minds.js, the words in say.js.
import {createStage} from "../stage.js";
import {sound} from "../../../../../assets/js/game/sound.js";
import * as E from "../engine.js";
import {G} from "../data.js";
import {ic,star as mark} from "../icons.js";
import {esc,pct} from "../fmt.js";
import {listing} from "../join.js";
import * as F from "../cast.js";
import {createFour} from "./live.js";
import {RULE,WHO,AGES} from "../../../../../assets/js/game/four/rules.js";
import {mind} from "./minds.js";
import {mindOf} from "./habits.js";
import {far} from "../live.js";
import * as V from "./advice.js";
import * as Y from "./say.js";
import {createHud,token,pic,deg,shot,strip,per,pace} from "./hud.js";
import {createShelf,yrs} from "./shelf.js";
import {createSheets} from "./sheets.js";
import {createLab} from "./labroom.js";
import * as CT from "./contest.js";
import {createScene} from "./scene.js";
import * as MC from "./machine.js";
import {createWorkshop} from "./workshop.js";
import * as WK from "./week.js";
import {createRoom} from "./weekroom.js";
import * as FL from "./flood.js";
import {createStorm} from "./storm.js";
import * as GM from "./games.js";
import {createLetters,seal} from "./letters.js";
import {MOMENTS} from "../moments.js";
const {A,N,KINDS,NK,TI}=E,ALL=[...Array(A).keys()],CO=[0,1,2,3],SEC=6,KEY="game-four",OLD="game-four-old",app=document.getElementById("m4"),root=document.documentElement;
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,small=()=>innerWidth<760,get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const dark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches,flat=(()=>{try{return localStorage.getItem("game1-map")==="still"}catch(e){return false}})();
// how developed the country is: 0 water and wind, 1 steam, 2 electricity, 3 oil, 4 oil and gas, 5 wind and sun, 6 Power-to-X
const era=(t,k)=>k[TI.efuel]&&k[TI.electro]&&t>=15?6:t>=14?5:t>=12?4:t>=10?3:k[TI.power]?2:k[TI.steam]&&t>=1?1:0;
const poster=app.querySelector(".g-poster");
app.innerHTML=`<div class="g-stage"><div class="g-flat"></div><canvas class="g-canvas" hidden aria-hidden="true"></canvas><div class="g-names"></div></div><div class="m4-load"><b>Mill to Molecule</b><span>Kortet bliver tegnet …</span></div><p class="vh" id="m4-say" aria-live="polite"></p>`;if(poster)app.firstElementChild.prepend($Z($D(poster)));
const X={app,small,calm,L:null,run:false,speed:1,sel:-1,auto:false,hold:false,log:[],hist:[],air:[],insea:false,sound,up:import.meta.url.replace(/\/(?:(?:da|ar)\/)?assets\/js\/game\/four\/[^/]*$/,"/"),first:null};
// how the team of the player thinks (team.js); it stays in this browser and holds for every game
const TEAM="game-four-team";let think=mindOf(get(TEAM)?.h);X.habits={get:()=>get(TEAM),set(v){set(TEAM,v);think=mindOf(v.h)}};
let shelf,hud,sheets,seen="",works="",minds=[],atCrew=0,atHud=0,atMap=0,atTag=0,last=0,stuck=0,full=false,tags=[],lesson=null,told=new Set(get("game-four-told")||[]);
const stage=X.stage=createStage(app.querySelector(".g-stage"),{calm,night:dark(),flat,onPick:(i,x,y)=>X.down?X.down.tap(x,y):pick(i),onHover:i=>shelf&&shelf.hover(i),onHero(){},onFolk:x=>folk(x),onLive(){app.classList.add("ready");if(X.down&&(!stage.map||stage.map.flat))X.down.back();X.pads();if(X.L){world(true);walk();marks()}}});
X.letters=createLetters(X);const shop=X.shop=createWorkshop(X);hud=X.hud=createHud(X);shelf=X.shelf=createShelf(X);shelf.el.prepend($Z($D(hud.crews)));sheets=X.sheets=createSheets(X);const lab=X.lab=createLab(X),scene=X.scene=createScene(X),room=X.week=createRoom(X),storm=X.storm=createStorm(X);
const say=X.say=t=>{app.querySelector("#m4-say").textContent=$Z($D(t.replace(/<[^>]*>/g,"")))};
// the free part of the map between the bar and the shelf
// what stands beside the map or below it: the map keeps clear of it. A window stands on the left, in Arabic on the right; a bubble beside the map moves it only where Denmark reaches it
let padAt="";X.pads=()=>{if(X.storm?.open_||X.insea)return;const r=hud.height,d=shelf.el.getBoundingClientRect(),e=X.week?.open_?X.week.el:null,q=X.pre&&sheets?sheets.dlg.getBoundingClientRect():e?{top:innerHeight-e.offsetHeight,left:e.offsetLeft,right:e.offsetLeft+e.offsetWidth}:null,side=q=>q.left+q.right>innerWidth?{l:0,r:Math.round(innerWidth-q.left)}:{l:Math.round(q.right),r:0},
    b=shelf.bub.hidden?null:shelf.bub.getBoundingClientRect(),by=!!b&&Math.abs(b.left+b.right-innerWidth)>80,o={l:0,r:0,t:Math.round(r+4),b:Math.round(innerHeight-d.top+(b&&!by&&innerWidth<960?150:0)+4)},land=.57*(innerHeight-o.t-o.b),w=by?side(b):null;if(w&&innerWidth/2-land<Math.max(w.l,w.r)-24)Object.assign(o,w);
    const p=!q?o:small()?{l:0,r:0,t:6,b:Math.round(innerHeight-q.top)}:{...side(q),t:10,b:10},k=Object.values(p).join();if(k===padAt)return;padAt=k;app.style.setProperty("--dock",`${Math.round(innerHeight-d.top)}px`);stage.pad(p)};
addEventListener("resize",()=>{padAt="";X.pads();hud.fresh();shelf.draw(true)});
// ---------- one game
const strong=a=>[11,4,8,0].filter(x=>x!==a);let seed0=Math.floor(Math.random()*2147480000)+1;
// a new game, or a saved one; it does not run yet
function make(save,home,level,plan){
  const s=save?save.g:null,seed=s?s.Z?.seed||1:seed0,rest=strong(home).slice(0,3),z=seed%6,order=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]][z];minds=[];X.L=null;X.air=save&&save.air||[];tide?.back();
  X.L=createFour({...(s?{save:s}:{seed,level,homes:[home,...order.map(i=>rest[i])],...(plan?{world:plan.world}:{}),...(plan&&plan.game>=0?{game:plan.game}:{})}),contest:CT,machine:MC,week:WK,flood:FL,era,on,minds:(api,c)=>{if(api.early)mind(api,c);else if(c||api.self)minds.push(c);else if(X.auto&&X.L.co[0].crews.some(w=>w.state==="idle"))minds.push(0)}});
  X.log=save?save.log||[]:[];X.hist=save?save.hist||[]:[];X.auto=!!(save&&save.auto);if(save)X.hold=!!save.hold;X.free="";X.held=false;X.sel=-1;X.ended=false;app.classList.remove("team");X.game=save;minds=[];room.stop();storm.stop();jobs=[];seen=works="";X.id=save&&save.id||Math.random().toString(36).slice(2);X.n=save&&save.n||0;X.dirty=!save;X.lost=false;X.given=!!(save&&save.given);V.stale();lab.start(save&&save.lab);
}
// behind the first page: the map of the game that would begin, or of the saved one
X.preview=(save,home,level)=>{const k=save?"s"+save.y:home+"."+level;app.classList.remove("on","over");app.classList.add("pre");X.run=false;if(X.pre!==k){X.pre=k;make(save,home,level);world(true);walk();names();marks()}stage.free(true);requestAnimationFrame(()=>{padAt="";X.pads();stage.home()})};
function begin(save,plan){
  if(plan||!X.pre||(save||null)!==(X.game||null))make(save,sheets.home,sheets.level,plan);X.pre="";seed0=Math.floor(Math.random()*2147480000)+1;
  hud.hush();hud.fresh();stage.free(true);app.classList.remove("over","pre");sheets.shut();if(X.L.early){film(()=>play(null));return}play(save);
}
function play(save){
  const L=X.L,Z=L.Z,g=Z.game;app.classList.add("on");app.classList.toggle("team",L.self);jobs=[];
  if(!save){note(0,g&&g.i?`Du leder dit selskab fra ${$D(Math.floor(L.year))}.`:`Du begynder i ${$D(Y.AREA[L.co[0].home])}.`);if(!X.hist.length)mark1()}hud.draw();shelf.show("ideas");world(true);names();marks();padAt="";X.pads();stage.home();if(save&&save.end){X.run=false;over();return}X.run=!L.wait&&Z.chest.open<0;
  X.novice=!save&&!g&&!L.self&&!L.wait&&Z.chest.open>=0&&!told.has("sent");app.classList.toggle("nov",X.novice);
  if(L.wait){X.run0=true;if(save||!g)council()}else if(X.novice){X.run0=true;teach("start",true);if(X.keys)shelf.first()}else if(Z.chest.open>=0){X.run0=true;if(save||!g)letter()}else if(Z.chem.open){X.run=false;X.run0=true;contest()}else if(Z.mach.open&&Z.mach.open.done){X.run=false;X.run0=true;made(Z.mach.open.id)}else if(Z.week.open){X.run=false;X.run0=true;week()}else if(Z.flood.open){X.run=false;X.run0=true;flood()}else if(X.keys)shelf.first();if(!save){if(Z.chest.open<0&&(!g||!g.i))teach("start");if(g){teach("star");X.run=false;sheets.go("brief")}}
}
// the years before a short game (games.js): the computer leads all four companies, the years fly by, and the map shows what they build. Then the council of the first year waits for the player
function film(then){
  const L=X.L,box=document.createElement("div"),all=L.Z.game.from-1850;let t=-1;app.querySelector(".m4-film")?.remove();box.className="m4-film";box.innerHTML=`<b></b><i></i><span>Computeren spiller årene før for alle fire selskaber.</span>`;app.append($Z($D(box)));app.classList.add("film");padAt="";X.pads();stage.home();say("Computeren spiller årene før for alle fire selskaber.");
  const show=()=>{box.firstChild.textContent=$Z($D(Math.floor(L.year)));box.children[1].style.setProperty("--p",Math.min(1,(L.year-1850)/all).toFixed(3))};show();
  const step=()=>{if(X.L!==L){box.remove();return}const t0=performance.now();do L.tick(2.5);while(L.early&&calm()&&performance.now()-t0<80);show();if(L.t!==t){t=L.t;world(true);names()}if(L.early)requestAnimationFrame(step);else{app.classList.remove("film");box.remove();then()}};requestAnimationFrame(step);
}
// while the team plays, the news say what the windows would have said
const news=(c,t)=>{note(c,t);if(X.L.self)hud.tell(t,c>=0?{who:c,big:1}:{big:1,pic:`<span class="tk">${$D(ic("power",20))}</span>`})};
const note=(c,t)=>{X.log.push([X.L?Math.floor(X.L.year):1850,c,t]);if(X.log.length>240)X.log.splice(0,60)};
const mark1=()=>{const L=X.L,B=L.now();X.hist.push({y:Math.round(L.year),homes:CO.map(c=>+B.acc[c].homes.toFixed(4)),points:L.co.map(p=>p.points),deg:+L.deg.toFixed(3)})};
// one game is saved in this browser. id: which game it is, n: how often it was saved. When another window has gone on with the same game, this one does not write over it
function keep(){
  const L=X.L;if(!L||X.pre||X.lost||!X.dirty&&!X.ended)return;const s=get(KEY);if(s&&s.id===X.id&&s.n>X.n){X.lost=true;X.run=false;hud.draw();hud.tell("Dette spil fortsætter i et andet vindue. Indlæs siden igen for at fortsætte derfra.",{who:0,big:1,now:1});return}
  X.dirty=false;const ok=set(KEY,{v:1,id:X.id,n:++X.n,y:L.year,g:L.save(),log:X.log.slice(-120),hist:X.hist,air:X.air,auto:X.auto,hold:X.hold,lab:lab.save(),...(X.ended?{end:1}:{}),...(X.given?{given:1}:{})});
  if(ok)full=false;else if(!full){full=true;hud.tell("Denne browser kan ikke gemme spillet nu. Det fortsætter, men det går tabt, når du lukker siden.",{who:0,big:1,now:1})}
}
const good=s=>s&&s.v===1&&s.g&&s.y>1850.2?s:null;X.saved=()=>good(get(KEY));
// a new game does not delete the one before it: that one is put aside, and the first page offers it
X.older=()=>good(get(OLD));const aside=()=>{const s=X.saved();set(KEY,null);if(s&&!s.end)set(OLD,s)};X.unsave=()=>set(KEY,null);
document.addEventListener("visibilitychange",()=>{if(document.hidden)keep()});addEventListener("pagehide",keep);
// what has to happen before the clock goes on: 1 save, 2 council, 3 the clock goes on, 4 the end, 5 a contest, 6 the hardest week, 7 a storm, 8 a short game is over, 9 a machine. Several can come at the same moment: they wait for each other, the heaviest comes first
const FIRST=[4,8,9,5,6,7,2,3,1];let jobs=[];const call=b=>{if(!jobs.includes(b))jobs.push(b)};
// ---------- what happens in the game
const name=c=>Y.NAME[WHO[c]],town=a=>Y.AREA[a];
// the stars of the short games, kept in this browser: for each age which of the three a player has
X.stars=()=>{const l=get("game-four-stars");return Array.isArray(l)?l:[]};const star=(i,j)=>{const l=X.stars();for(let k=0;k<GM.SHORT.length;k++)l[k]=l[k]|0;l[i]|=1<<j;set("game-four-stars",l)};
function on(e,d){
  if(e==="turn")X.air.push(per(d.S.last));
  const L=X.L;if(L&&L.early){if(e==="year"){if(d.y%2===0)mark1()}else if(e==="mark")note(d.c[0],`${Y.MARK[d.k][0]}: ${listing(d.c.map(name),"and")}.`);return}
  if(L&&L.self&&["contest","week","flood","council"].includes(e))return;               // while the team plays the computer answers
  if(e==="year"){if(d.y%2===0&&L)mark1();if(d.y%5===0)call(1);V.stale();const w=L&&WK.YEARS.indexOf(d.y+5);if(w>=0)soon(d.y+4);const mc=L&&shop.open();if(mc&&!L.self&&d.y===mc.till-1)hud.tell(`<b>Der er et år tilbage ved maskinen.</b> ${$D(shop.name(mc.id))}. Derefter går dine ingeniører derhen alene.`,{pic:shop.thumb(mc.id),act:["machine",""],big:1,soon:1});if(d.y%10===7&&L&&!L.self)due();else if(d.y%10===2&&L&&!L.self)limit();return}if(!L)return;
  if(e==="lead"){
    names();if(d.c===0){sound.play("star");const t=`Du fører nu i ${$D(town(d.a))}.`;note(0,t);hud.tell(t,{who:0,a:d.a,big:1});say(t);teach("town")}
    else if(d.was===0){sound.play("no");const t=d.c<0?`Du fører ikke længere i ${$D(town(d.a))}.`:d.c===1?`Nu fører ingeniøren i ${$D(town(d.a))}, og ikke du.`:d.c===2?`Nu fører kassereren i ${$D(town(d.a))}, og ikke du.`:`Nu fører skovfogeden i ${$D(town(d.a))}, og ikke du.`;note(d.c,t);hud.tell(t,{who:d.c,a:d.a,big:1,mood:"glad"});say(t)}
    else if(d.c>0){const t=d.c===1?`Ingeniøren fører i ${$D(town(d.a))}.`:d.c===2?`Kassereren fører i ${$D(town(d.a))}.`:`Skovfogeden fører i ${$D(town(d.a))}.`;note(d.c,t);if(d.was>=0||L.year<1900)hud.tell(t,{who:d.c,a:d.a})}
  }else if(e==="known"){const i=Y.techOf(d.i);if(d.c===0){sound.play("learn");const t=`Dit bibliotek kender nu dette: ${$D(i)}.`;note(0,t);hud.tell(t,{who:0,big:1});say(t);shelf.draw(true)}else{const t=d.c===1?`Ingeniøren kender dette: ${$D(i)}.`:d.c===2?`Kassereren kender dette: ${$D(i)}.`:`Skovfogeden kender dette: ${$D(i)}.`;note(d.c,t)}}
  else if(e==="common"){if(d.c===0)hud.tell(`Nu kender alle dette: ${$D(Y.techOf(d.i))}. Dit bibliotek er ledigt igen.`,{who:0})}
  else if(e==="begin"){const j=d.j;if(j.c===0){sound.play("knock")}else if(["n","land","link"].includes(j.p.k))pop(j.a,j.c,j.p)}
  else if(e==="done"){const j=d.j;if(j.c===0){sound.play("done");pop(j.a,0,j.p);const t=j.p.k==="join"?`Dit kontor i ${$D(town(j.a))} er åbent.`:j.p.k==="land"?`Skatten i ${$D(town(j.a))} er din: ${$D(Y.nameOf(j.p))}.`:`Klar i ${$D(town(j.a))}: ${$D(Y.nameOf(j.p))}.`;note(0,t);say(t);if(j.p.k==="land"||j.p.k==="join")hud.tell(t,{who:0,a:j.a});if(L.co[0].crews.filter(w=>w.state==="idle").length)teach("sent")}else if(j.p.k==="land"){const t=j.c===1?`Ingeniøren har skatten i ${$D(town(j.a))}: ${$D(Y.nameOf(j.p))}.`:j.c===2?`Kassereren har skatten i ${$D(town(j.a))}: ${$D(Y.nameOf(j.p))}.`:`Skovfogeden har skatten i ${$D(town(j.a))}: ${$D(Y.nameOf(j.p))}.`;note(j.c,t);if(L.co[0].on[j.a])hud.tell(t,{who:j.c,a:j.a,mood:"glad"})}else if(j.p.k==="join"){const t=j.c===1?`Ingeniøren åbner et kontor i ${$D(town(j.a))}.`:j.c===2?`Kassereren åbner et kontor i ${$D(town(j.a))}.`:`Skovfogeden åbner et kontor i ${$D(town(j.a))}.`;note(j.c,t);if(L.lead[j.a]===0)hud.tell(`${t} ${Y.quote(j.c,"plan",L.year)}`,{who:j.c,a:j.a,mood:"glad"})}}
  else if(e==="late"){if(d.j.c===0){sound.play("no");const t=`${listing([town(d.j.a),Y.nameOf(d.j.p)])}: ${Y.WHY[d.why]||""}`;note(0,t);hud.tell(t,{who:0,a:d.j.a})}}
  else if(e==="mark"){const c=d.c[0],mine=d.c.includes(0),m=Y.MARK[d.k][0],t=`${$D(m)}: ${$D(listing(d.c.map(name),"and"))}, 2 point.`;note(mine?0:c,t);hud.tell(`<b>${$D(m)}</b> ${$D(listing(d.c.map(name),"and"))}, 2 point`,{who:mine?0:c,big:1,mood:"glad"});if(mine)sound.play("gold");say(t);marks()}
  else if(e==="moment"){const m=MOMENTS[d.k],mine=L.co[0].on[d.a];hud.tell(`<b>${$D(m.y)}: ${$D(m.t)}</b> ${$D(town(d.a))}`,{pic:shot(d.k),act:["moment",d.k],big:mine,soon:mine});if(mine)sound.play("moment")}
  else if(e==="visit"){const m=MOMENTS[d.k];if(d.c&&L.co[0].on[d.a]){const t=d.c===1?"Ingeniøren var der først.":d.c===2?"Kassereren var der først.":"Skovfogeden var der først.";note(d.c,`${m.t}: ${t}`);hud.tell(`<b>${$D(m.t)}</b> ${$D(t)}`,{who:d.c,mood:"glad"})}else if(!d.c)note(0,`${listing([m.t,town(d.a)])}.`)}
  else if(e==="broke"){const t=d.c===0?"Du er gået konkurs. Rådet har solgt halvdelen af dine værker, og du begynder igen uden gæld.":d.c===1?"Ingeniøren er gået konkurs og begynder igen.":d.c===2?"Kassereren er gået konkurs og begynder igen.":"Skovfogeden er gået konkurs og begynder igen.";note(d.c,t);hud.tell(d.c?`${t} ${Y.quote(d.c,"broke",L.year)}`:t,{who:d.c,big:1,mood:"sad"});if(!d.c)sound.play("no")}
  else if(e==="hire"){if(d.c===0)hud.tell(`Et ekstra hold arbejder for dig i ${$D(RULE.extra[0])} år.`,{who:0,now:1})}
  else if(e==="contest"){X.run0=X.run;X.run=false;call(5)}
  else if(e==="result"){const w=d.x.win,t=d.x.tie>=0?Y.SHARED:w<0?Y.NOBODY:Y.WINS[w];news(w,`${Y.CONTEST[d.id]}: ${t}.`)}
  else if(e==="prize"){note(d.c,Y.PATENT[d.way][d.c])}
  else if(e==="machine"){if(!L.self){const q=L.Z.mach.open,t=`${$D(shop.name(d.id))}: en dyst indtil ${$D(q.till)}.`;note(-1,t);sound.play("call");hud.tell(`<b>${$D(t)}</b> Den, der får mest ud af maskinen, vinder patentet.`,{pic:shop.thumb(d.id),act:["machine",""],big:1,soon:1});say(t)}}
  else if(e==="made"){const w=d.x.win,t=d.x.tie>=0?Y.SHARED:w<0?Y.NOBODY:Y.WINS[w];note(w,`${shop.name(d.id)}: ${t}.`);if(!X.atWork&&!L.Z.mach.open.ask){hud.tell(`<b>${L.self?$D(shop.name(d.id)):"Dine ingeniører var ved maskinen."}</b> ${$D(t)}.`,{pic:shop.thumb(d.id),act:["made",d.id],big:1});sound.play("horn")}else if(!X.atWork){X.run0=X.run;X.run=false;call(9)}}
  else if(e==="patent"){note(d.c,Y.MADE[d.way][d.c])}
  else if(e==="week"){X.run0=X.run;X.run=false;call(6)}
  else if(e==="flood"){X.run0=X.run;X.run=false;call(7)}
  else if(e==="calm")news(-1,`Stormfloden i ${$D(d.y)}. ${$D(d.held)} af ${$D(d.of)} steder holdt stand.`)
  else if(e==="weekend"){const n=CO.filter(c=>d.dark[c]>=RULE.week.lit);news(-1,n.length?`Den hårdeste uge i ${$D(d.y-1)}. I mørke: ${$D(listing(n.map(c=>Y.BRIEF[WHO[c]]),"and"))}.`:`Den hårdeste uge i ${$D(d.y-1)}. Ingen husstand var i mørke.`)}
  else if(e==="crowns"){for(const k in d.won)note(d.won[k],`${d.year}: ${Y.CROWN[k][0]}`)}
  else if(e==="council"){X.run0=X.run;X.run=false;call(2)}
  else if(e==="kept"){const w=d.w,n=Y.VOW[w.k][0],s=X.letters.seals(w.p);if(d.c===0){sound.play("gold");const t=`Du holdt dit løfte: ${$D(n)}. ${$D(s)}.`;note(0,t);say(t);hud.tell(`<b>Du holdt dit løfte.</b> ${$D(n)}, ${$D(s)}`,{pic:`<span class="tk go">${$D(seal())}</span>`,act:["said",""],big:1})}else note(d.c,d.c===1?`Ingeniøren holdt sit løfte: ${$D(n)}. ${$D(s)}.`:d.c===2?`Kassereren holdt sit løfte: ${$D(n)}. ${$D(s)}.`:`Skovfogeden holdt sit løfte: ${$D(n)}. ${$D(s)}.`)}
  else if(e==="judge"){for(const[c,w]of d)if(!w.kept){const n=Y.VOW[w.k][0];note(c,c===0?`Du holdt ikke dit løfte: ${$D(n)}.`:c===1?`Ingeniøren holdt ikke sit løfte: ${$D(n)}.`:c===2?`Kassereren holdt ikke sit løfte: ${$D(n)}.`:`Skovfogeden holdt ikke sit løfte: ${$D(n)}.`)}}
  else if(e==="law"){V.stale()}
  else if(e==="go"){if(!L.self)call(3)}
  else if(e==="goal"){const g=L.Z.game,[n,t]=Y.STAR[d.k];note(0,`${n}. ${t}`);if(!g.team)star(g.i,d.i);sound.play("gold");hud.tell(`<b>${$D(n)}</b> ${$D(t)}`,{pic:`<span class="tk go">${$D(mark(1))}</span>`,big:1,act:["race",""]});say(`${n}. ${t}`)}
  else if(e==="till"){X.run=false;call(8)}
  else if(e==="hot"){X.run=false;call(4)}
  else if(e==="end"){X.run=false;call(4)}
}
// the question that the game waits for now, as a function that opens its window; null: none
const open4=()=>{const L=X.L;if(!L||X.pre||X.ended||L.self||L.early||L.Z.game?.done)return null;const Z=L.Z;return L.wait?council:Z.chest.open>=0?letter:Z.chem.open?contest:Z.mach.open&&Z.mach.open.done?()=>made(Z.mach.open.id):Z.week.open?week:Z.flood.open?flood:null};
// the letter of the chest comes before the law and the plans, and after the crowns
const letter=()=>{X.novice=false;app.classList.remove("nov");sound.play("call");sheets.go("letter")};
const council=()=>{const w=X.L.wait;if(!w)return;if(X.L.Z.chest.open>=0&&!w.crowns){letter();return}sound.play(w.crowns?"age":"call");sheets.go("council",w.crowns?"crowns":w.law&&!w.voted?"law":"plans")};
// a contest for a reaction: the clock stops, and the player chooses who makes the trials: the player by hand (scene.js), or the chemists, who play like a calm rival
const contest=()=>{const z=X.L.Z.chem.open;if(!z)return;X.hand=false;sound.play("call");if(z.done){sheets.go("patent",z.id);return}X.away=true;scene.tell().then(()=>{X.away=false;if(X.L.Z.chem.open===z)sheets.go("contest",z.id)}).catch(()=>{X.away=false;send()})};
function send(){const L=X.L,z=L.Z.chem.open;if(!z||z.done)return;const k=L.skill(),id=z.id;L.settle(CT.finish(L,z.m||CT.begin(L,id,k),k),true);keep();sound.play(L.Z.chem.won[id].c.includes(0)?"gold":"horn");X.hand=false;sheets.go("patent",id)}
async function trial(){const L=X.L,z=L.Z.chem.open;if(!z||z.done)return;sheets.shut();const r=await scene.play();if(X.L!==L)return;if(L.Z.chem.open===z&&!z.done){send();return}X.hand=!!r;if(L.Z.chem.open)sheets.go("patent",z.id);else onward()}
// a contest at a machine: the player works at it (labroom.js), or the engineers do. made: the window with the results, and the patent for whoever has won
const made=id=>{const z=X.L.Z.mach;if(!z.log[id])return;if(z.open&&z.open.done)sound.play("gold");sheets.go("made",id)};
async function work(){const L=X.L,q=shop.open();if(!q)return;X.run0=X.run;const ok=await lab.contest({id:q.id,secs:shop.secs(),r:L.rivals(),done(top){if(X.L!==L||L.Z.mach.open!==q||q.done)return null;X.atWork=true;const x=L.craft(top);X.atWork=false;keep();if(x)sound.play([x.win,x.tie].includes(0)?"gold":"horn");return x}});if(!ok&&X.L===L)engineers()}
function engineers(){const L=X.L,q=shop.open();if(!q)return;X.run0=X.run;X.atWork=true;const x=L.craft();X.atWork=false;if(!x)return;keep();sound.play([x.win,x.tie].includes(0)?"gold":"horn");sheets.go("made",q.id)}
// the window of the machine was closed in the middle of the work: what was reached counts
shop.leave=id=>{V.stale();atEnd=id;call(9)};let atEnd="";
// the hardest week: the clock stops, first a window, then the week above the map (weekroom.js), then a window with what it left behind
const week=()=>{const o=X.L.Z.week.open;if(!o)return;sound.play("age");sheets.go("week",o.y)};
// four years before: time enough for a crew to build something
const soon=y=>{const t=`I ${$D(y)} kommer den hårdeste uge. Din konto viser, hvad der ville ske i dag.`;note(-1,t);hud.tell(`<b>I ${$D(y)} kommer den hårdeste uge.</b> Din konto viser, hvad der ville ske i dag.`,{pic:`<span class="tk">${$D(ic("power",20))}</span>`,act:["books",""],big:1});say(t)};
// three years before the next letter: what is still missing for the word of the player
const due=()=>{const w=X.L.Z.chest.now[0];if(!w||w.i<0||w.kept)return;const t=`${$D(X.letters.vow(w))} Indtil nu: ${$D(w.done)} af ${$D(w.n)}.`;hud.tell(`<b>Der er tre år tilbage til dit løfte.</b> ${$D(t)}`,{pic:`<span class="tk go">${$D(seal())}</span>`,act:["said",""],big:1,soon:1});say(`Der er tre år tilbage til dit løfte. ${$D(t)}`)};
// two years after each council: the year in which the limit would be reached, when that is before the end
const limit=()=>{const y=pace(X.L);if(!y||X.L.Z.over)return;const t=`I dagens tempo når opvarmningen grænsen i ${$D(y)}.`;note(-1,t);hud.tell(`<b>${$D(t)}</b> Her ser du, hvad der sparer mest CO₂.`,{pic:`<span class="tk">${$D(ic("heat",20))}</span>`,act:["warm",""],big:1});say(t)};
X.over=r=>{keep();sound.play(r.dark[0]<RULE.week.lit?"gold":"horn");sheets.go("weekend",r.y)};
// a storm flood: the crews of all four companies on the living map (storm.js). Who leaves it to the team sees only what it left behind
async function flood(){const L=X.L;if(!L.Z.flood.open)return;hud.hush();X.away=true;let r;try{r=await storm.play()}finally{X.away=false}if(!r||X.L!==L)return;padAt="";X.pads();stage.home();if(r.hand)onward();else{sound.play("horn");sheets.go("calm",r.x)}}
function onward(){sheets.shut();V.stale();X.L.flag();X.run=X.run0!==false;hud.fresh();shelf.draw(true);names();keep();X.awake();const e=document.activeElement;if(!e||e===document.body||!e.getClientRects().length)(app.querySelector(".m4-ck [aria-pressed=true]")||app.querySelector(".m4-ck button"))?.focus({preventScroll:true})}
function pop(a,c,p){if(stage.pop)stage.pop(a,`${token(c,15)}${pic(p)}`,"m4-pop")}
// the sea rises on the living map (../sea.js): the clock stands still, and everything else is out of sight until the player goes back. d: the warming whose mark is shown, own: {m, words} what is written below it, then: the window after it
let tide=null;X.sea=async(d,own,then)=>{
  if(tide||X.insea)return;const L=X.L;X.insea=true;sheets.shut();hud.hush();try{const w=await sheets.warming();if(X.L!==L)throw new Error("gone");tide=await w.sea(d,own,()=>{tide=null;X.insea=false;padAt="";X.pads();stage.home();X.awake();if(X.L===L)sheets.go(then)})}catch(e){console.warn("sea",e);tide=null;X.insea=false;X.awake();hud.tell("Siden kom ikke frem. Prøv igen.",{who:0,now:1})}
};
// down into the streets of a town (street.js): the clock stands still, and the bars make room until the player goes back. A tap on a person in the street is answered on the whole map too
let way=null;const street=()=>way=way||import("./street.js").then(m=>m.createStreet(X)).catch(e=>{way=null;throw e}),late0=e=>{console.warn("street",e);hud.tell("Siden kom ikke frem. Prøv igen.",{who:0,now:1})};
X.street=async a=>{
  if(X.insea||X.pre||jobs.length||X.L.wait&&!X.ended||!stage.map||stage.map.flat)return;X.insea=true;shelf.disarm();sheets.shut();hud.hush();const L=X.L;
  try{const s=await street();if(X.L!==L||!X.insea)return;X.down=s;s.open(a,b=>{X.down=null;X.insea=false;padAt="";X.pads();stage.home();choose(b);X.awake();if(X.keys)app.querySelector('.m4-here [data-f="street"]')?.focus({preventScroll:true})})}catch(e){X.down=null;X.insea=false;X.awake();late0(e)}
};
// the module comes as soon as a town is chosen or people can be seen, so that the first answer does not have to wait for it
let fetched=false;const early0=()=>{if(!fetched&&stage.map&&!stage.map.flat){fetched=true;street().catch(()=>{})}};
const folk=x=>{if(!X.L||X.pre)return;if(shelf.busy){pick(x.a);return}street().then(s=>s.talk(x)).catch(late0)};
// ---------- the map: what stands, what is being built, whose land it is, and the crews on their way
const ahead=B=>{const L=X.L,t=L.t,J=L.Z.run.filter(r=>r.job.state==="work"&&r.job.p.k==="n");if(!J.length)return null;const b=B.n.built.slice();for(const r of J)b[(r.job.p.v*A+r.job.a)*N+t]+=r.job.gw;return{...B.n,built:b,clock:B.clock,last:B.n.last}};
// whose station it is: what each company has of a kind in a town (the rings of the 3D map), and the sign of a building site there
const whose=(k,a)=>{const i=KINDS.indexOf(k);return i<0||!X.L?null:X.L.now().C.map(C=>C[i*A+a])},SITE={wind:"wt",sea:"ot",sun:"pv",forest:"wo",windmill:"mill",watermill:"wm",turbine:"hy",biogas:"bio"},siteOf=(p,a)=>p.k==="n"?`${SITE[KINDS[p.v]]||KINDS[p.v]}${a}.`:"";
// housing, schools and parks stand in the town too, and so does one that a crew is building
const LOT=["homes","services","parks"],lotsOf=a=>({order:X.L.Z.lots[a].map(([v])=>LOT[v])}),lotJobs=()=>X.L.co.flatMap(p=>p.crews.filter(w=>w.state==="work"&&w.job.p.k==="dist").map(w=>({town:w.at,kind:LOT[w.job.p.v],project:{co:p.c,get work(){return Math.min(1,Math.max(0,(X.L.year-w.t0)/Math.max(1e-6,w.t1-w.t0)))}}})));
function world(force){
  const L=X.L;if(!L||!stage.map)return;const B=L.now(),run=L.Z.run,D=lotJobs(),k=[L.t,Math.floor(L.year/2.5),run.length,run.filter(r=>r.job.state==="done").length,L.Z.lots.map(l=>l.length).join(""),...D.map(d=>d.town+d.kind)].join();if(k!==seen||force){seen=k;if(stage.map.owners)stage.map.owners(whose);stage.today({...B.n,clock:B.clock},ahead(B),L.t,force?0:.9,[],lotsOf,D)}
  const w=L.lead.join();if(w!==works||force){works=w;if(stage.map.four)stage.map.four([...L.lead],!!force);else land()}
}
const ROAD=(a,b)=>{const L=X.L;return Math.min(L.S.r[a],L.S.r[b])>=2?2:Math.min(L.S.r[a],L.S.r[b])===1?1:0};
function walk(){
  const L=X.L,T=L.year;if(!stage.map?.crews)return;const o=[];for(const p of L.co)for(const w of p.crews){if(p.c&&w.state==="idle")continue;const f=Math.min(1,Math.max(0,(T-w.t0)/Math.max(1e-6,w.t1-w.t0)));o.push({id:p.c*10+w.id,co:p.c,a:w.state==="go"?w.from:w.at,b:w.state==="go"?w.to:w.at,f:w.state==="go"?f:1,progress:w.state==="work"?f:0,state:w.state,kind:w.state==="go"?ROAD(w.from,w.to):0,site:w.state==="work"&&w.job?siteOf(w.job.p,w.at):""})}
  stage.map.crews(o);
  if(stage.flat){const g=o.filter(c=>c.state==="go"&&c.a!==c.b),e=app.querySelectorAll(".ga-traffic>*");g.forEach((c,i)=>{for(const x of[e[2*i],e[2*i+1]])if(x&&x.dataset.co!==String(c.co))x.dataset.co=c.co})}
}
// the still map: the land in the colour of the company that leads it
function land(){app.querySelectorAll(".g-flat .ar path").forEach(p=>{p.dataset.co=X.L.lead[+p.dataset.a]})}
function marks(){const L=X.L;if(!stage.map?.marks)return;stage.map.marks(Object.entries(L.Z.marks).filter(([,z])=>z.c.includes(0)).map(([k,z])=>({a:L.co[0].home,k:Y.STONE[k]||k,first:true})))}
// below the name of a town: the homes of each company, and what is missing there
function names(){
  const L=X.L;if(!L)return;const B=L.now();
  stage.below(ALL.map(a=>{const s=V.lacks(L,a,B),g=B.P[B.gridOf[a]],dark=g&&L.share[0][a]>.02&&g.dark[0]>.02;return`${dark?`<span class="m4-al">${$D(ic("power",12))}</span>`:""}${s&&L.lead[a]===0?`<span class="m4-al lk">${$D(ic(s==="heat"?"heat":s==="travel"?"car":"grow",12))}</span>`:""}`}));
  stage.names(ALL.map(a=>({out:!L.co[0].on[a],say:`${$D(Y.AREA[a])}: ${L.lead[a]<0?"ingen fører":$D(Y.LEADS[L.lead[a]])}. ${$D(pct(L.share[0][a]))} af husstandene er dine.`})));
  [...stage.names0.children].forEach((b,a)=>{const l=L.lead[a],c=`m4-l${l}`;if(tags[a]!==c){if(tags[a])b.classList.remove(tags[a]);b.classList.add(c);tags[a]=c;const n=b.firstChild,h=(l>=0?token(l,11):"")+esc(Y.SHORT[a]);n.innerHTML=$Z($D(h))}b.firstChild.style.setProperty("--s",strip(CO.map(c=>L.share[c][a])));b.classList.toggle("m4-sel",a===X.sel)});
}
// ---------- the clock
function frame(now){
  requestAnimationFrame(frame);const dt=Math.min(.12,(now-last)/1000);last=now;const L=X.L;if(!L||document.hidden)return;
  if(minds.length&&!L.wait&&!L.early){const c=minds.shift();if(c)mind(L,c);else mind(L,0,L.self?2:0,think);if(!c)V.stale()}
  else if(X.run&&!sheets.open&&!L.wait&&!X.ended&&!L.early){X.dirty=true;L.tick(dt/SEC*X.speed*(shelf.busy?.25:1));if(X.hold&&!L.self&&!L.wait)hold()}
  const b=jobs.length?FIRST.find(b=>jobs.includes(b)&&(!sheets.open||[1,3,4,8].includes(b))):0;if(b){jobs.splice(jobs.indexOf(b),1);if(b===1)keep();else if(b===2&&L.wait&&!X.ended){names();world();council()}else if(b===3){V.stale();sheets.shut();X.run=X.run0!==false;hud.fresh();shelf.draw(true);names();keep();if(!L.Z.game)teach("crowns");if(L.Z.chest.now[0]&&L.Z.chest.now[0].i>=0)teach("word");if(X.keys)shelf.first()}else if(b===4)over();else if(b===5&&!X.ended)contest();else if(b===6&&!X.ended)week();else if(b===7&&!X.ended)flood();else if(b===8)till();else if(b===9&&!X.ended){const q=L.Z.mach.open,id=q&&q.ask?q.id:atEnd;atEnd="";if(id)made(id)}}
  // the game waits for an answer and no window asks for it: the Back button of a phone closes every window, and a file can be lost on the way
  if(!jobs.length&&!sheets.open&&!X.novice&&!X.away&&open4()){if(!stuck)stuck=now;else if(now-stuck>2500){stuck=0;open4()()}}else stuck=0;
  if(now-atCrew>60){atCrew=now;walk()}if(now-atHud>240){atHud=now;hud.draw()}if(now-atMap>650){atMap=now;world();if(!fetched&&stage.map?.cur?.d<70)early0()}if(now-atTag>1500&&!room.open_&&!storm.open_&&!X.insea){atTag=now;names();if(!shelf.busy)shelf.draw();else shelf.refresh();lessons()}
}
// the clock waits whenever a crew of the player becomes free, and goes on when each has an order, also one that waits for money
function hold(){const w=X.L.co[0].crews.filter(w=>w.state==="idle").map(w=>w.id),k=w.join();if(w.some(i=>!X.free.split(",").includes(String(i)))&&w.length>queued()){X.run=false;X.held=true;hud.draw()}X.free=k}
const queued=()=>X.L.co[0].orders.reduce((n,o)=>n+o.jobs.filter(j=>j.state==="wait").length,0);
// the end of a short game: first the four crowns, then who won, and the stars
function till(){const L=X.L,g=L.Z.game;app.classList.add("over");app.classList.remove("team");hud.hush();if(g.got[0]&&!g.team)star(g.i,0);world(true);names();mark1();keep();if(L.wait&&L.wait.crowns)council();else sheets.go("end")}
function over(){X.ended=true;const g=X.L.Z.game;if(g&&g.got[0]&&!g.team)star(g.i,0);app.classList.remove("team");X.run=false;app.classList.add("over");hud.hush();world(true);const lost=X.L.Z.over,won=!lost&&X.L.co.every(p=>p.points<=X.L.co[0].points);if(!X.game?.end){sound.play(won?"hands":"horn");mark1()}sheets.go("end");keep()}
X.keep=keep;X.awake=()=>{last=performance.now();hud.draw();shelf.draw(true)};
// ---------- the first steps: one thing at a time, once in this browser
// Whoever has never sent a crew in this browser sees the map and the two crews first. The clock stands still, the foreman's word stays, and the letter of 1850 comes when both crews have work, or when somebody sets the clock going
function ready(){const L=X.L;app.classList.remove("nov");setTimeout(()=>{if(X.L===L&&!X.ended&&L.Z.chest.open>=0&&!sheets.open)letter()},1900)}
function teach(k,stay=false){if(told.has(k)&&!stay||!X.L)return;const t=Y.TEACH[k];if(!t)return;told.add(k);set("game-four-told",[...told]);hud.tell(t,{big:1,stay,pic:`<i class="lv-t hat"></i>`,...(k==="hot"?{act:["warm",""]}:k==="owners"?{act:["books",""]}:{})});say(t)}
function lessons(){const L=X.L;if(!L||L.wait||X.pre||X.ended||sheets.open)return;if(L.choices(0).length&&L.co[0].lib.i<0&&L.year>1851.5)teach("lib");else if(L.deg>L.Z.lim-1.6)teach("hot");else if(L.year>1856)teach("rival");if((L.co[0].acc?.owners||0)<-.02*(L.co[0].size||1)&&L.year>1851.1)teach("owners");const w0=L.co[0].crews.find(w=>w.state==="idle"&&L.year-(w.t1||1850)>1.6);if(w0&&!X.hold&&!X.auto&&!L.self&&!told.has("hold")&&told.has("sent")&&X.run){told.add("hold");set("game-four-told",[...told]);hud.tell(Y.TEACH.hold,{big:1,pic:`<i class="lv-t hat"></i>`,act:["hold",""]});say(Y.TEACH.hold)}if(!told.has("spare")&&L.year>1990&&L.know(0)[TI.electro]&&V.molecules(L).cur>.5)teach("spare");const c=told.has("lib")&&lab.news();if(!told.has("street")&&L.year>1862&&stage.map&&!stage.map.flat)teach("street");if(c)hud.tell(`<b>Laboratoriet er klar.</b> ${$D(c[3])}`,{pic:'<i class="lv-t flask"></i>',act:["lab",c[0]],big:1})}
// ---------- hands
X.done=(p,a,o,w)=>{const t=w?`Et hold går til ${$D(town(a))}: ${$D(Y.nameOf(p))}.`:`Dette venter på et hold: ${$D(Y.nameOf(p))}, ${$D(town(a))}.`;hud.tell(t,{who:0,undo:o.jobs[0].id});say(t);hud.draw();walk();if(!told.has("sent"))teach("sent",X.novice);if(X.novice&&X.L.co[0].crews.filter(w=>w.state==="idle").length<=queued()){X.novice=false;ready()}if(X.held&&X.L.co[0].crews.filter(w=>w.state==="idle").length<=queued()){X.held=false;X.run=true;hud.draw()}};
function pick(i){if(!X.L||performance.now()-sheets.since<350)return;if(X.pre){if(i>=0&&!X.game){sheets.pickHome(i);sound.play("tap")}return}if(shelf.tap(i))return;if(i<0){choose(-1);return}choose(i===X.sel?-1:i)}
function choose(a){X.sel=a;if(a>=0){early0();stage.mark(a);sound.play("tap")}else stage.mark(-1);[...stage.names0.children].forEach((b,i)=>b.classList.toggle("m4-sel",i===a));shelf.draw(true)}
const SP=[0,1,2,4],job=id=>{for(const o of X.L.co[0].orders)for(const j of o.jobs)if(j.id===+id)return j;return null};
const DO={...shelf.DO,...room.DO,
  area(v){pick(+v)},unsel(){choose(-1)},street(v){X.street(+v)},town(v){sheets.go("town",+v)},race(){sheets.shut();sheets.go("race")},books(){sheets.shut();sheets.go("books")},queue(){sheets.shut();sheets.go("queue")},menu(){sheets.go("menu")},log(){sheets.shut();sheets.go("log")},rules(){sheets.shut();sheets.go("rules")},shut(){if(lab.open_)lab.shut();else sheets.shut()},
  speed(v){const q=open4();if(q){q();return}if(X.L.wait){sheets.go("end");return}v=+v;X.held=false;if(!v)X.run=!X.run;else{X.run=true;X.speed=v}hud.draw();sound.play("tap")},
  idle(){shelf.disarm();shelf.show("ideas")},hire(){sheets.go("queue")},hire2(){if(X.L.hire(0)){sound.play("coin");sheets.again();hud.draw()}},
  job(v){const j=job(v);if(j){choose(j.a);hud.tell(`${listing([Y.nameOf(j.p),town(j.a)])}: ${j.state==="go"?"holdet er på vej":`klar om ${$D(yrs(Math.max(.1,(j.t1||X.L.year)-X.L.year)))}`}.`,{who:0,a:j.a,now:1})}},
  drop(v){const j=job(v);if(j&&X.L.drop(j)){sound.play("tap");V.stale();if(sheets.open)sheets.again();else hud.quiet();hud.draw();shelf.draw(true)}else if(!sheets.open)hud.tell("Det er for sent: Holdet er begyndt.",{who:0,now:1})},
  trial(){trial()},chem(){send()},onward(){onward()},patent(v){if(X.L.prize(0,v)){sound.play(v==="sell"?"coin":v==="share"?"heart":"learn");onward();hud.tell(Y.PATENT[v][0],{who:0,big:1,now:1})}},
  machine(){if(shop.open()){sheets.shut();sheets.go("machine","")}},work(){work()},engineers(){engineers()},handin(){lab.handin()},made(v){lab.shut();made(v)},benchout(){lab.shut();onward()},owns(v){if(X.L.patent(0,v)){sound.play(v==="sell"?"coin":v==="share"?"heart":"learn");onward();hud.tell(Y.MADE[v][0],{who:0,big:1,now:1})}},
  end(){sheets.go("end")},moment(v){sheets.shut();sheets.go("moment",+v)},visit(v){const[k,w]=v.split(".");if(X.L.visit(0,+k,w)){sound.play(w==="learn"?"learn":w==="money"?"coin":"heart");V.stale();X.L.flag();sheets.shut();hud.draw();hud.tell(`<b>${$D(MOMENTS[k].t)}</b> ${w==="learn"?"Dit bibliotek er en tredjedel af en teknologi længere fremme.":(w==="money"?"God forretning!":"Folk husker dig.")}`,{pic:shot(+k),now:1})}},lab(v){lab.open(v||"")},how(v){sheets.go("how",v||"")},warm(){sheets.go("warm")},earth(){sheets.go("earth")},sea(){X.sea(X.L.Z.lim,{words:"grænsen"},"warm")},
  // one of the orders that save the most gas (warming.js): it goes into the hand, and the map shows the town
  save(v){const[k,a]=v.split("@"),o={p:V.pieceOf(k),a:+a};sheets.shut();if(X.down)X.down.back();shelf.disarm();shelf.arm(o.p,o.a);if(X.keys)shelf.bub.querySelector('[data-f="go"]')?.focus({preventScroll:true})},back(){sheets.back()},outlab(){lab.shut()},news(v){if(v!==undefined){choose(+v)}hud.next()},heard(v){if(v!==undefined)choose(+v);hud.quiet()},price(v){const p=X.L.co[0];X.L.price(0,p.price+ +v);X.L.flag();V.stale();sheets.again();hud.draw();sound.play("coin")},
  step(v){if(!X.L.Z.game?.done&&v!=="crowns"&&X.L.Z.chest.open>=0){letter();return}sheets.go(X.L.Z.game?.done&&v!=="crowns"?"end":"council",v)},
  // your word: one of the three promises, or none. Then the council goes on
  word(v){const L=X.L;if(!L.word(+v))return;sound.play(+v<0?"tap":"star");keep();if(L.wait){sheets.go("council","law");return}X.run0=true;onward();teach("start");if(+v>=0)teach("word")},said(){sheets.shut();sheets.go("read",X.L.t)},read(v){sheets.go("read",+v)},chest(){sheets.shut();sheets.go("chest")},unfold(v,b){const p=app.querySelector("#m4-pp");if(!p)return;p.classList.add("all");b.remove();p.tabIndex=-1;p.focus({preventScroll:true})},vote(v){X.L.vote(+v);sound.play("knock");sheets.go("council","law")},plan(v){if(X.L.pick(v))sound.play("star")},
  play(){aside();begin()},short(){sheets.go("short");sheets.then(()=>{if(X.pre)sheets.go("start")})},age(v){sheets.pickAge(+v);sound.play("tap")},off(){if(X.L.wait)council();else if(X.L.Z.chest.open>=0)letter();else{sheets.shut();X.run=true;hud.draw()}},go(){aside();begin(null,{...sheets.plan})},older(){const s=X.saved(),o=X.older();if(!o)return;set(KEY,o);set(OLD,s&&!s.end?s:null);begin(o)},
  beyond(){const L=X.L;if(!L.Z.game?.done||L.t>=N)return;L.wait.crowns=null;app.classList.remove("over");sheets.shut();X.run0=true;L.beyond();app.classList.toggle("team",L.self);if(L.self)X.run=true;hud.fresh();shelf.draw(true);keep();if(X.keys&&!sheets.open)shelf.first()},
  habits(){sheets.go("habits")},team(){sheets.shut();minds=[];X.held=false;X.novice=false;app.classList.remove("nov");X.L.hand(true);shelf.disarm();choose(-1);app.classList.add("team");X.run=true;hud.hush();hud.draw();padAt="";X.pads();say("Dit team leder nu dit selskab.");if(X.keys)shelf.el.querySelector(".m4-tm button").focus({preventScroll:true})},lead(){X.L.hand(false);minds=[];app.classList.remove("team");X.free="";V.stale();hud.draw();shelf.draw(true);padAt="";X.pads();keep();if(X.keys)shelf.first()},hold(){X.hold=!X.hold;X.held=false;X.free="";if(sheets.open)sheets.again();else{hud.next();hud.tell(X.hold?"Uret venter nu, hver gang et af dine hold er ledigt.":"Uret går nu videre.",{who:0,now:1})}if(!X.hold&&!X.L.wait)X.run=true;keep()},resume(){begin(X.game||X.saved())},fresh(){sheets.fresh(true)},figure(){F.choose((F.mine()+1)%F.YOURS);sheets.again();sound.play("tap")},again(){const e=X.ended;keep();X.run=false;sheets.shut();if(e)sheets.fresh(true);else sheets.fresh(false)},
  sound(){sound.set?sound.set(!sound.on):sound.toggle();sheets.again()},night(){stage.night(!stage.dark);app.classList.toggle("nt",stage.dark);sheets.again()}};
app.addEventListener("click",e=>{const u=e.target.closest("[data-do]");if(!u||!app.contains(u)||u.disabled||/^(INPUT|SELECT)$/.test(u.tagName))return;const f=DO[u.dataset.do];if(f){e.stopPropagation();f(u.dataset.v,u)}});
app.addEventListener("change",e=>{const k=e.target.dataset.do;if(k==="against")shop.clock=e.target.value==="1";else if(k==="free"){const v=+e.target.value;X.hold=v===1;X.auto=v===2;X.free="";X.held=false;sound.play("tap")}else if(k==="world")sheets.pickWorld(+e.target.value);else if(k==="home")sheets.pickHome(+e.target.value);else if(k==="level")sheets.pickLevel(+e.target.value)});
addEventListener("keydown",()=>{X.keys=true},true);addEventListener("pointerdown",()=>{X.keys=false},true);for(const e of["click","keydown","pointerup"])app.addEventListener(e,()=>{X.dirty=true},true);
addEventListener("keydown",e=>{if(!X.L||X.pre||sheets.open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="Escape"){if(shelf.armed)shelf.disarm();else if(X.sel>=0)choose(-1)}else if(e.key===" "&&!/^(BUTTON|INPUT|A)$/.test(document.activeElement?.tagName||"")){DO.speed(0);e.preventDefault()}else if(/^[123]$/.test(e.key))DO.speed(SP[+e.key])});
app.classList.toggle("nt",dark());requestAnimationFrame(frame);X.go=begin;window.m4=X;X.begin=(s)=>{sheets.shut();X.pre="";make(s,8,1);X.pre="x";X.game=s;begin(s)};
stage.live().then(()=>{app.classList.add("ready");sheets.go("start");if(location.hash==="#short")DO.short()});
/* made by a program from /assets/js/game/four/main.js, sha256 8e6e6d59926a54f8 */
