import{$D,$P,$Z}from"../i18n.js";// The game by the clock on the page: runs the years, moves the crews on the map, fills the bars and windows (hud.js) and takes what the player does. The rules stand in live.js, the engine in engine.js.
import {municipalities,DISTRICTS} from "./cities.js";
import {cityCard,portfolio} from "./city-view.js";
import {impact,applyImpact} from "./impact.js";
import {sound} from "../../../../assets/js/game/sound.js";
import {G} from "./data.js";
import * as E from "./engine.js";
import * as B from "./pieces.js";
import * as W from "./names.js";
import * as F from "./cast.js";
import * as D from "./hud.js";
import * as RV from "./denmarks.js";
import * as M from "./marks.js";
import * as C from "./code.js";
import {createLive,near,far,joinedAt,TOWNS} from "./live.js";
import {GIFTS,LAND,helps} from "./land.js";
import {apply} from "./agents.js";
import {think} from "./think.js";
import {told} from "./mates.js";
import {past,start} from "./begin.js";
import {check,count,limit,life,aims,onTime,ROLES} from "./goals.js";
import {facts} from "./medals.js";
import {NEWS,war} from "./news.js";
import {look,many} from "./look.js";
import {pic,short} from "./dock.js";
import * as CP from "../../../../assets/js/game/campaign-view.js";
import {visits} from "../../../../assets/js/game/site-visit.js";
import {planner,dispatch} from "../../../../assets/js/game/dispatch.js";
import {createStreet} from "./street.js";
import {createTroupe} from "./troupe.js";
import {createParty} from "./party.js";
import * as MS from "./missions.js";
import * as QU from "./quest.js";
import * as GA from "./gauge.js";
import {icy} from "./worlds.js";
import {BYID} from "./moments.js";
import {createCalls,SHARE} from "./lab/calls.js";
import {star} from "./faces.js";
import {ic} from "./icons.js";
import {esc,eur,mt,pct,plus,sig,sum,size as sizeOf} from "./fmt.js";
import {listing} from "./join.js";
import {g,A,N,K,KINDS,ALL,AREA,AGES,TECH,TI,copyP,era,past as reals} from "./state.js";
// whole sentences about the three advisers, so that every language can write them in its own way; and EN: a small first letter for a title inside a sentence is an English rule
const WASTHERE={treasurer:(y,m)=>`Kassereren var der i ${$D(y)}${$D(m)}.`,engineer:(y,m)=>`Ingeniøren var der i ${$D(y)}${$D(m)}.`,forester:(y,m)=>`Skovfogeden var der i ${$D(y)}${$D(m)}.`},
  CAME={treasurer:"Kassereren slutter sig til dit team. Tryk på ansigtet ved kanten og så på den by, der skal gås til.",engineer:"Ingeniøren slutter sig til dit team. Tryk på ansigtet ved kanten og så på den by, der skal gås til.",forester:"Skovfogeden slutter sig til dit team. Tryk på ansigtet ved kanten og så på den by, der skal gås til."},
  EN=typeof document==="undefined"||(document.documentElement.lang||"en").slice(0,2)==="en";
const SEC=6,SLOW=.25,SPEED="game1-speed",NIGHT="game1-night",TIPS="game1-steps",OFF="off";       // seconds for a year at normal speed; how much slower while a piece is in the hand
const TOLD=new Set([0,1,2,3,4,5,9,10,13,14,15,17,18]);                    // decades whose news is told by a moment (moments.js)
const make=(cls,html="",tag="div")=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=$Z($D(html));return e},put=(e,x)=>{if(e&&e.textContent!==x)e.textContent=$Z($D(x))},html=(e,x)=>{if(e.dataset.h!==x){e.dataset.h=x;e.innerHTML=$Z($D(x));return true}return false};
const get=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}},keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  const LEVEL="game1-level",level0=()=>{const v=get(LEVEL,"1");return v==="0"?0:v==="2"?2:1};          // how strong the advisers play in a new game (rivals.js): steady, until the player chooses
// o: app, stage, dock, small, calm, say, show, shut, dlg, chart, save, medals, finish, council (asks for the plan of an adviser), signs of the page (ui.js)
export function createPlay(o){
  const{app,stage,dock,small,calm,say,dlg}=o,all=make("lv-all"),top=make("lv-top",D.bar(),"header"),side=make("lv-side",'<div class="lv-al"></div><div class="lv lv-aim"></div><div class="lv lv-or"></div>'),card=make("lv lv-card","","section"),tools=make("lv-tools"),note=make("lv lv-note"),cer=make("lv-cer"),cue=make("g-cue");
  top.setAttribute("aria-label","Spillets tilstand");card.setAttribute("aria-label","By");card.hidden=note.hidden=cer.hidden=cue.hidden=true;cue.setAttribute("aria-hidden","true");const bub=app.querySelector(".g-bub"),street=createStreet({app,stage,calm,game:()=>L&&!over?L:null,hidden:()=>pick>=0,guest:a=>team.here(a),calls:a=>team.calls(a),moved:a=>{if(small()&&!card.hidden&&a!==g.at)see(-1);if(a>=0)team.collect(a);pads();dock.fresh()}}),troupe=createTroupe(stage);
  const team=createParty({app,stage,street,troupe,dock,dlg,small,calm,say,L:()=>over?null:L,still:()=>!!mis||!!L&&L.year<rest,tell:(...x)=>tell(...x),joy:a=>joy(a),fill:(e,x)=>fill(e,x),free:()=>running()&&!dock.busy&&!dock.armed&&!pressed&&card.hidden&&cer.hidden&&dueAt===Infinity,win:k=>win(k),refill:()=>refill(),shut:()=>shut1(),see:a=>{if(!card.hidden)see(a)},whole:()=>whole(),fresh:()=>{textAt=0;signs()},did:n=>did(n),road:(a,b)=>L?ROAD(a,b):0,aim:w=>{const x=D.wish(w,goals2(L.S.deg+(L.all.deg-L.S.deg)*L.y/10));return x}});
  all.append($Z($D(top)),$Z($D(side)),$Z($D(card)),$Z($D(tools)),$Z($D(street.el)),$Z($D(team.el)),$Z($D(team.sp)),$Z($D(note)),$Z($D(cer)),$Z($D(cue)));app.append($Z($D(all)));app.classList.add("live");
  const lies=()=>app.classList.contains("lie"),lay=()=>{const on=innerHeight<480&&innerWidth>=560;if(on!==lies())app.classList.toggle("lie",on);if(!on)app.classList.remove("opn")};lay();   // a phone on its side has its own layout
  // on a phone that lies on its side a tap on a tab opens its shelf, and the same tab closes it
  const flip=e=>{const b=lies()&&e.target.closest('[data-do="shelf"]');if(!b)return;const open=app.classList.contains("opn")&&dock.tab===b.dataset.v&&!dock.armed;if(!card.hidden)see(-1);app.classList.toggle("opn",!open)};dock.el.addEventListener("click",flip,true);
  const T=n=>top.querySelector(`[data-k="${n}"]`),[alerts,aim,list]=side.children,most1=()=>lies()?3:small()?4:6;
  let cities=null,lastSaved=0;
  let L=null,m=null,marks={},spots={},rival={},speed=+get(SPEED,1)||1,paused=false,pick=-1,raf=0,last=0,textAt=0,mapAt=0,slowAt=0,cheap="",deep="",drawn=-1,seenRev=-1,age=0,over=false,late=null,pressed=false,winId="",mendOf="",mendIs=null,mis=null,rest=0,dear=-1,tipAt=0,news=-1,worker=null,gone=false,met={},starAt={},most=0,fits=0,due=0,dueAt=Infinity,first=false,calls=null,rung="";
  // ---------- the state for the rest of the page: what is planned and what stands (state.js)
  function sync(){if(L.rev===seenRev&&g.S===L.S)return false;seenRev=L.rev;g.S=L.S;g.P=L.P;g.R=L.all;g.last=L.all.last;return true}
  const now=()=>L.year,running=()=>!!L&&!over&&!mis?.run?.choice&&!mis?.end&&!paused&&!dlg.open&&!app.classList.contains("insea")&&stage.map;
  const no=a=>L.joined[a]?"Denne by hører allerede til dit Danmark.":L.orders.some(o=>o.p.k==="join"&&o.jobs.some(j=>j.a===a))?"Et hold er på vej derhen.":L.room()<=0?L.count+L.orders.filter(o=>o.p.k==="join").length>=A?"Alle byer hører til dit Danmark.":`Dit Danmark har plads til ${$D(TOWNS[age])} byer i denne tidsalder. Den næste tidsalder bringer flere.`:L.canJoin(a)?"":"Den ligger ikke ved siden af en af dine byer.";
  // ---------- the start: the first town is chosen on the map
  // the map of this game begins by day, whatever the colours of the page are; the button with the moon changes it, and the browser remembers that
  const lamp=stage.dark;o.dark(get(NIGHT,"0")==="1");
  function open(x){                                                       // x: {from, world} a new game, or {save: a game that was left}
    m={home:8,from:x.from||0,world:x.world||0,id:Date.now()%1e9,level:level0()};app.dataset.phase=g.phase="live";F.load("team","teams","mayor0s","stand");stage.home();dock.gone();
    if(x.campaign)return quest(CP.scenario);
    if(x.mission)return quest(MS.BY[x.mission]);if(x.save)return again(x.save);if(m.from){const s=begin();whole(true);return s}
    pick=8;g.S=start(m).S;app.classList.add("pick");stage.season(.09);stage.below(ALL.map(a=>`<i class="lv-gf">${$D(D.gem(a))}</i>`));stage.show({s:g.S,t:0,R:null},0);html(tools,"");choose(8);stage.live().then(()=>{if(pick>=0)choose(pick)});requestAnimationFrame(loop);
  }
  function choose(a){
    pick=a;const J=new Uint8Array(A);for(const b of joinedAt(a))J[b]=1;html(card,D.first(a,m.level??2));card.hidden=false;stage.map?.realm?.(J);stage.mark(a);if(small())stage.below(ALL.map(b=>J[b]?`<i class="lv-gf">${$D(D.gem(b))}</i>`:""));stage.names(ALL.map(b=>({out:!J[b],say:`${AREA[b]}${b===a?", din første by":J[b]?", ved siden af din første by":""}`})));pads();say(`${$D(AREA[a])}. Dit Danmark begynder her og i ${$D(listing(joinedAt(a).slice(1).map(b=>AREA[b]),"&"))}.`);
  }
  function begin(save){
    m.home=pick>=0?pick:m.home;pick=-1;app.classList.remove("pick");card.hidden=true;stage.mark(-1);const st=start(m);if(m.world)reals();if(!save&&m.from){for(const t of past(m.from,m.world).T)g.turns.push(t),g.said.push(-1)}
    if(!save&&m.from){let s=E.start(m.world);for(const t of g.turns){s=E.step(s,C.decodeTurn(s,t));log(s)}}
    create(save?save.S:st.S,save||(mis?{towns:MS.towns(mis.x),marks:mis.x.more,habit:0}:undefined));
  }
  // ---------- a mission: one aim and a few years. The one who asks speaks first; the clock stands still until the player gives the first order
  function quest(x){
    MS.path(g.path);mis={x,years:0,begun:false,wait:false,end:"",stars:0,key:"",m:null,a:null,was:null,had:new Set,steps:hints(x),step:0,log:[]};app.classList.toggle("qsc",GA.has(x));m.home=x.home;m.from=x.from;m.world=x.world||0;app.classList.add("mis");
    if(x===CP.scenario){mis.run=CP.createCampaign();app.classList.add("coast-run");const exit=top.querySelector(".lv-x");exit.setAttribute("aria-label",$Z(exit.title=$Z($D(CP.exitLabel()))))}
    begin();paused=true;if(x.who!=="mayor")team.join(x.who);whole(true);text();win("brief");
  }
  // how far it is, and how far it will be with everything that is ordered: worked out again only when something was finished or ordered
  function campaignStep(){
    const event=mis.run.update(L);
    if(!event)return;
    if(event==="won"||event==="lost")mis.end=event;
    paused=true;mis.wait=false;hush();dock.disarm();dock.gone();
    if(!card.hidden)see(-1);
    text();sound.play(event==="won"?"gold":"star");win(mis.end?"finish":"brief");
  }
  function judge(){
    const{x}=mis,V=L.view(),key=[L.S.t,L.rev,L.count,L.works.filter(w=>w.job.state==="done").length].join();mis.years=Math.min(x.years,Math.max(0,L.year-MS.start(x)));if(mis.key===key)return;mis.key=key;mis.was=mis.was||MS.measure(x,V);const f=mis.m?mis.m.f:0;mis.m=MS.measure(x,V,mis.was,mis.step);if(mis.log.at(-1)?.[1]!==mis.m.have)mis.log.push([mis.years,mis.m.have]);
    // a law with several dates: a step that is reached in time is a star, and the next one begins
    if(x.steps&&mis.m.done&&mis.step<x.steps.length&&mis.begun){mis.step++;if(mis.step<x.steps.length){sound.play("star");tell(`${$D(D.tok("laurel"))}<span><b>Trinnet for ${$D(MS.start(x)+x.steps[mis.step-1][0])} er nået, i ${$D(year())}.</b> Det næste: ${$D(Math.round(100-100*x.steps[mis.step][1]))}% mindre i ${$D(MS.start(x)+x.steps[mis.step][0])}.</span>`,5200,"gold");mis.m=MS.measure(x,V,mis.was,mis.step);if(mis.m.done){mis.key="";return judge()}}}
    mis.a=mis.m.done?mis.m:MS.measure(x,L.view(true),mis.was,mis.step);
    if(mis.begun&&f<.5&&mis.m.f>=.5&&!mis.m.done)tell(`${$D(F.face(QU.NOW(x),"glad"))}<span><b>Halvdelen er gjort.</b> ${$D(QU.far(x,mis.m))}, og det er kun ${$D(year())}.</span>`,3400,"gold");
  }
  function ending(how){
    const{x}=mis,won=how==="won";mis.end=how;paused=true;mis.stars=won?MS.stars(x,mis.years,mis.step):0;const e=MS.event(x);mis.more={...won?QU.keep(x.id,mis.stars):{was:"",now:""},saved:!!o.saved()};if(won)team.found(e.id);hush();dock.disarm();dock.gone();cue.hidden=true;if(!card.hidden)see(-1);street.leave();whole();text();
    if(won){sound.play("gold");ALL.filter(a=>L.joined[a]).forEach((a,i)=>setTimeout(()=>{if(!gone&&L)joy(a)},calm()?0:140*i))}setTimeout(()=>{if(!gone&&mis&&mis.end&&!dlg.open)win("finish")},calm()?300:won?2700:900);
  }
  // the player goes on with this Denmark as in any other game: what stands already is no landmark any more, the advisers begin to play, and moments call
  function free(){
    if(!mis||mis.run)return;mis=null;enableCities();rest=L.year+1.5;app.classList.remove("mis","qsc");hush();shut1();for(const k of M.reached(M.facts(L.S,L.joined,L.stand(),null),marks))marks[k]=0;L.habit=1;delete aim.dataset.h;age=Math.max(age,era(L.S.t,L.now.last.known));cheap=deep="";ask();paused=false;text();pads();dock.fresh();tell(`${$D(D.tok("flag"))}<span><b>Dit Danmark fortsætter.</b> Rådgiverne og deres mål er tilbage, og det er vartegnene og de byer, der kalder, også.</span>`,5200);
  }
  // what the one who asks says while one plays: one thing after the other, each until it is done
  const idOf=p=>p.k==="n"?"k"+p.v:p.k==="join"||p.k==="link"?p.k:p.k+p.v,hints=x=>x.help.map(([words,shelf,id,after,again],i)=>["m"+i,()=>{let text=words;
    const know=L.now.last.known,lib=L.library;if(i&&!mis.had.has("m"+(i-1))||after&&!know[TI[after]])return null;
    if(again){const n=L.count+L.orders.reduce((n,o)=>n+(o.p.k==="join"?o.jobs.length:0),0);if(n>=x.goal)return false;if(n>MS.towns(x).length)text=again}else if(shelf==="library"?id?lib.i===TI[id]||know[TI[id]]:lib.i>=0&&!lib.auto:id&&(L.orders.some(o=>idOf(o.p)===id)||L.works.some(w=>idOf(w.job.p)===id)))return false;
    return{text:text+(mis.wait?" <i class=\"lv-qk\">Uret starter med din første ordre.</i>":""),ring:shelf==="library"?'.lv-tb[data-v="library"]':id?`.g-card[data-v="${id}"]`:"",tab:shelf==="library"?"":shelf,on:"Forstået"};
  }]);
  const log=s=>{g.power.push(s.last.power);g.gas.push(s.last.co2);g.stars.push(check(s,g.path));g.facts.push(facts(s,g.path,false))};
  function create(S,v){
    rest=0;came=v?.came||{};cities=municipalities(v?.cities);calls=createCalls(TI,v&&v.lab);rung="";team.begin(m.home,1850+10*m.from,v&&v.team||null);L=createLive({S,home:m.home,towns:v?v.towns:null,marks:v?v.marks:0,library:v?v.library:null,ahead:v&&v.ahead||0,waiting:v?v.waiting:[],land:v&&v.land||[],gifts:v&&v.gifts||null,habit:v&&v.habit!==undefined?v.habit:1,age:era,help:a=>team.here(a),productivity:cities.productivity,checkpoint:v?.checkpoint,on:hear});for(const k of M.old(L.S,L.joined))if(marks[k]===undefined)marks[k]=0;for(const k of M.KEYS.filter(k=>marks[k]>0&&spots[k]===undefined).sort((a,b)=>marks[a]-marks[b]))spots[k]=M.spot(spots,L.joined,m.home);
    enableCities();cities.tick(L,finishedDistrict);
    g.join=L.joined;g.guest=no;g.walk=(id,a)=>team.stay(id,a);g.calls=a=>team.calls(a);age=v&&v.age!==undefined?v.age:era(L.S.t,L.now.last.known);g.at=-1;met={};base0={};made={};due=v&&v.due!==undefined?v.due:!v&&m.from?1:0;first=!v&&!!m.from;dueAt=due?performance.now()+1600:Infinity;for(const w of ROLES)rival[w]={log:[],marks:{},told:{},on:false,was:v&&v.foes&&v.foes[w]||null};ask();sync();dock.shelf(mis?mis.x.shelf:first1()?"power":"people");dock.fresh();street.leave();street.here=m.home;frameAll(false);realm(true);repaint(true);troupe.show(team.list);if(!due)descend(700);if(!raf)raf=requestAnimationFrame(loop);tipAt=performance.now()+900;last=performance.now();
    const mine=L;stage.live().then(x=>{if(!x||gone||L!==mine)return;realm(true);if(x.flat){repaint(true);return}if(street.at<0)frameAll(true);repaint(true);troupe.show(team.list);if(!due&&street.at<0)descend(900)});              // the 3D map can come later than the game
    say(`${$D(year())}. Uret går.`);
  }
  // after a look at the whole country the camera goes down to the player's own figure, which is glad to see them
  let falls=0;const descend=ms=>{clearTimeout(falls);falls=setTimeout(()=>{if(!L||gone||over||dlg.open||mis&&(!mis.begun||!mis.x.few)||stage.map?.strayed||street.at>=0||!street.enter(team.list[0]?.a??m.home,true))return;setTimeout(()=>troupe.feel("you","glad",3200),calm()?0:1500)},ms)};
  // a new game from 1850: the first step is a windmill for the first town, when it has more work than its mills can do
  const first1=()=>!mis&&L.S.t===0&&!gotit("mill")&&L.mends(m.home)?.list.some(x=>x.what.some(w=>w.id==="k"+K.windmill));
  function again(k){                                                      // resume the live clock, including local construction and travel
    const x=k.l,world=C.split(k.g).world;m={home:x.home,from:x.from,world,id:x.id,level:x.level};marks=x.marks||{};spots=x.spots||{};let s=E.start(world);for(const t of C.split(k.g).turns.slice(0,x.turnCount)){g.turns.push(t);g.said.push(-1);s=E.step(s,C.decodeTurn(s,t));log(s)}if(world)reals();
    app.classList.remove("pick");create(s,{...x.save,habit:x.habit,foes:x.foes});paused=true;repaint(true);tell(`${$D(D.tok("book"))}<span><b>Velkommen tilbage til ${$D(year())}.</b> Uret står stille. Tryk på knappen eller mellemrumstasten, når du er klar.</span>`,9000);
  }
  const year=()=>Math.floor(Math.min(2049,now())+1e-6);
  // ---------- the clock
  function loop(t){
    if(gone)return;raf=requestAnimationFrame(loop);const dt=Math.min(.1,Math.max(0,t-last)/1000);last=t;if(!L||over)return;
    if(running()){
      const step=dt*speed*(dock.busy||dock.armed?SLOW:1)/SEC;
      L.tick(mis?.run?Math.min(step,Math.max(0,mis.run.deadline-L.year)):step,1);
      if(over)return;team.tick(L.year);if(!mis)cities.tick(L,finishedDistrict)}
    if(mis?.run)campaignStep();
    else if(mis&&!mis.end){judge();const S=mis.x.steps;if(S?mis.step>=S.length:mis.m.done)ending("won");else if(mis.years>=(S?S[mis.step][0]:mis.x.years)-1e-6)ending(S&&mis.step?"won":"lost")}{const ice=icy(L.S);stage.season((L.y/10+(ice?.84:.09))%1,ice)}team.frame(t);
    if(!mis&&t-lastSaved>3500)persist();
    if(sync()){textAt=0;mapAt=Math.min(mapAt,t-900)}
    if(!calm()||t-slowAt>900){slowAt=t;crews();stones()}if(t-textAt>240){textAt=t;text()}if(t-mapAt>1200){mapAt=t;picture()}if(tips&&t>tipAt)hint(t);if(t>dueAt&&due>0&&!dlg.open&&!dock.busy&&!dock.armed&&!pressed){dueAt=Infinity;win("gifts")}
    if(running()&&!dock.busy&&!dock.armed&&!pressed&&dueAt===Infinity){surge();lever(t)}
  }
  // ---------- the storm floods of 1872 and 2023 come on their day (flood.js): the clock stands still, and the player can defend the coast. Rules of the game: each place that holds brings a heart;
  // where a dike breaks, everything that is in work in that town waits for half a year. Who lets the storm pass is hit everywhere, as it was in those days
  const SURGE=[["1872",1872.87,10,[6,7,8,9,10,11]],["2023",2023.8,7,[7,10]]];let came={};
  function surge(){
    if(mis||over||get("game1-storms","1")==="0")return;const Y=now(),x=SURGE.find(([id,y])=>!came[id]&&Y>=y&&Y<y+1.5);if(!x)return;const[id,,a,all]=x,l=L;came[id]=true;if(!card.hidden)see(-1);street.leave();hush();sound.play("call");
    const hit=r=>(r?r.lost:all).filter(b=>l.joined[b]),and=T=>listing(T.map(b=>AREA[b]),"and"),waits=H=>H.some(b=>l.crews.some(c=>c.state==="work"&&c.at===b))?` Det, der er i arbejde i ${$D(and(H.filter(b=>l.crews.some(c=>c.state==="work"&&c.at===b))))}, venter et halvt år.`:"";
    o.flood(id,{pass:"Lad den passere",home:"Tilbage til dit spil",ask:`<p class="df-sp">${$D(F.face([a,L.S.t],"sad"))}<span>“Havet kommer! Send os dine hold.”<small>Borgmesteren i ${$D(AREA[a])}</small></span></p>`,
      won:r=>r.held?`${$D(D.tok("heart"))}<span>${r.held>1?`<b>${$D(r.held)} hjerter</b> fra de steder, du reddede.`:`<b>${$D(r.held)} hjerte</b> fra det sted, du reddede.`}${$D(waits(hit(r)))}</span>`:`<span>Kysten står under vand.${$D(waits(hit(r)))}</span>`,
      back(r){if(gone||over||L!==l)return;const H=hit(r),n=l.halt(H,.5);textAt=0;pads();if(r&&r.held)setTimeout(()=>{if(!gone&&L===l)team.give(a,r.held)},calm()?0:500);
        tell(r?`${$D(D.tok(r.held?"heart":"cloud"))}<span><b>${r.held===r.of?"Hele kysten holdt.":`${$D(r.held)} af ${$D(r.of)} steder holdt.`}</b>${n?` ${$P(n,"# arbejde i de oversvømmede byer venter|# arbejder i de oversvømmede byer venter")} et halvt år.`:" Uret går igen."}</span>`:`${$D(D.tok("cloud"))}<span><b>Stormen er gået over.</b> ${n?`${$P(n,"# arbejde på de oversvømmede kyster venter|# arbejder på de oversvømmede kyster venter")} et halvt år.`:"Dine byer begynder at rydde op."}</span>`,4200,r&&r.stars?"gold":"")}});
  }
  // two hard weeks (control.js) for a Denmark that has electrolysers: the clock stands still, and the player can run the country by hand, with the hours of the real year 2025. The first one comes when
  // a new year has begun, the other eight years later or more. Rule of the game: each star brings two hearts, as thanks for the light
  const WEEKS={hard:"En hård uge er på vej, en virkelig fra året 2025. Strøm er knap her og dyr i udlandet.",wild:"En vild uge er på vej, en virkelig fra året 2025. Vind og sol stiger og falder hele tiden."},THANKS=2,CELLS=2;let leverAt=0;
  const cells=()=>[K.electro,K.soec,K.split].reduce((x,k)=>x+ALL.reduce((y,a)=>y+E.standing(L.S,k,a,L.S.t)+Math.max(0,L.P.n[k*A+a])*E.unitOf(k,a,L.S.t),0),0);        // GW that take power
  function lever(t){
    if(t-leverAt<600)return;leverAt=t;const Y=now(),f=Y%1,l=L;if(mis||over||Y<2025||f<.1||f>.75||get("game1-storms","1")==="0"||app.classList.contains("insea"))return;
    const id=!came.hard?"hard":!came.wild&&Y>=came.hard+8&&f>=.27?"wild":"";if(!id||cells()<CELLS)return;came[id]=Y;
    o.control(id,{own:()=>running()&&!dock.busy&&!dock.armed&&!pressed,pass:"Overlad det til autopiloten",home:"Tilbage til dit spil",ask:`<p class="df-sp cr-sp">${$D(F.face("engineer","talk"))}<span>“${$D(WEEKS[id])} Tag håndtaget, og hold lyset tændt.”<small>Din ingeniør</small></span></p>`,
      won:r=>r.stars?`${$D(D.tok("heart"))}<span><b>${$D(r.stars*THANKS)} hjerter</b> fra byer, der aldrig sad i mørke.</span>`:"<span>Ingen hjerter denne gang. Autopiloten kører årets andre uger.</span>",
      back(r){if(gone||over||L!==l)return;textAt=0;pads();if(r&&r.stars){setTimeout(()=>{if(!gone&&L===l)team.give(11,r.stars*THANKS)},calm()?0:500);tell(`${$D(D.tok("heart"))}<span><b>En uge, der blev kørt godt.</b> ${r.saved>.05?`Du sparede ${$D(r.saved.toFixed(1))} millioner € i forhold til autopiloten. `:""}Lyset blev ved med at være tændt.</span>`,4600,"gold")}}}).then(r=>{if(r==="later"&&!gone&&L===l)came[id]=0});
  }
  const ROAD=(a,b)=>{const r=Math.min(L.S.r[a],L.S.r[b]);return r>=2?2:r};
  function crews(){if(!stage.map?.crews)return;const Y=now();stage.map.crews(L.crews.map(c=>({id:c.id,a:c.state==="work"?c.at:c.from,progress:c.state==="work"?Math.min(1,Math.max(0,(Y-c.t0)/Math.max(1e-6,c.t1-c.t0))):0,b:c.state==="go"?c.to:c.at,f:c.state==="go"?Math.min(1,(Y-c.t0)/Math.max(1e-6,c.t1-c.t0)):1,state:c.state==="wait"?"idle":c.state,kind:c.state==="go"?ROAD(c.from,c.to):0,site:c.job&&c.job.p.k==="n"?`${(dock.key(c.job.p))+(c.job.a)}.`:""})))}
  // gold for a landmark that the player reached first, silver when an adviser was there before
  const early=(w,k)=>{const r=rival[w],y=r.marks[k]??r.was?.marks?.[k];return y>0&&y<marks[k]-1e-9};
  function stones(){if(stage.map?.marks)stage.map.marks(Object.keys(spots).map(k=>({a:spots[k],k,first:!ROLES.some(w=>early(w,k))})))}
  const realm=x=>{if(stage.map?.realm)stage.map.realm(L.joined,x)};
  // every piece that the player builds stands on the map as a thing of its own, however small it is: how many of a kind stood in a town before, how many were built since, how many are ordered
  let base0={},made={},ahead={};
  function pieces(b){ahead={};for(const x of L.orders)for(const j of x.jobs)if(j.p.k==="n"&&j.state!=="done"){const q=j.p.v*A+j.a;ahead[q]=(ahead[q]||0)+1;base0[q]??=many(look(b,b.t-1,b.last),j.a,KINDS[j.p.v])}return Object.values(ahead).join()}
  // the towns and plants on the map are drawn again only when something that one can see has changed
  const seen=v=>JSON.stringify([v.t,v.links,v.store,v.areas.map(a=>[a.age,a.k,a.rail,a.cars,a.net,Math.round(a.light*4),Math.round(a.hearth*4),a.stack>0])]);
  function picture(force){
    if(!stage.map)return;const D1=L.works.filter(x=>x.job.state==="done").length,k=[L.S.t,L.rev,D1,Math.floor(L.y/2.5)].join();if(k===cheap&&!force)return;cheap=k;const b=L.today(),x=L.orders.length?L.all:null,d=pieces(b)+Object.values(made).join()+seen(look(b,b.t-1,b.last))+(x?seen(look({...x,clock:b.clock},b.t-1,x.last)):"");if(d===deep&&!force)return;deep=d;stage.today(b,x,b.t-1,force?0:.9,[(k,a)=>base0[k*A+a]+(made[k*A+a]||0)||0,(k,a)=>base0[k*A+a]+(made[k*A+a]||0)+(ahead[k*A+a]||0)||0],mis?undefined:cities.town,mis?[]:ALL.flatMap(town=>{
      const project=cities.town(town).project;
      return project?[{town,kind:DISTRICTS[project.v].key,project}]:[];
    }));
  }
  // ---------- the bars
  const fill=(e,x)=>{if(pressed&&e.childElementCount||e.dataset.h===x)return false;const f=e.contains(document.activeElement)?document.activeElement.dataset.f:null;html(e,x);if(f)e.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true});return true};
  const share=R=>{let need=0,miss=0;for(const x of R.grid)if(x.L.some(a=>L.joined[a])){need+=x.need;miss+=x.miss}return[need,need>0?1-miss/need:1]};
  function text(){
    if(mis&&mis.wait&&!mis.run?.choice&&(L.orders.length||L.library.i>=0&&!L.library.auto)){mis.wait=paused=false;tipAt=Math.max(tipAt,performance.now()+1200)}
    const current=L.rate(),R=current.last,Y=now(),f=L.y/10,[need,cover]=share(R),idle=L.crews.filter(c=>c.state==="idle").length,deg=L.S.deg+(L.now.deg-L.S.deg)*f,w=life(current),l=limit(L.S.t,g.path),bad=(k,x)=>T(k).parentNode.classList.toggle("bad",!!x);
    put(T("year"),String(year()));put(T("age"),AGES[age]);top.style.setProperty("--p",(Y%1).toFixed(3));put(T("money"),eur(Math.max(0,L.money)));bad("money",R.short>1e-6||L.orders.some(o=>o.jobs.some(j=>j.poor)));put(T("crews"),`${$D(idle)} af ${$D(L.crews.length)}`);put(T("power"),need>1e-9?pct(cover,cover>.995&&cover<.9995?1:0):/*t*/"ingen");bad("power",need>1e-9&&cover<.995);
    put(T("co2"),`${$D(mt(R.co2.net))} Mt`);bad("co2",R.co2.net>Math.max(0,l)*1.004+.02);put(T("heat"),`${deg<.1?$D(deg.toFixed(3)):$D(deg.toFixed(2))} °C`);bad("heat",deg>1.5);put(T("life"),pct(w,w>.995&&w<1.005?0:1));bad("life",w<.99-1e-9);
    for(const b of top.querySelectorAll('[data-v^="speed:"]'))b.setAttribute("aria-pressed",!paused&&b.dataset.v==="speed:"+speed);app.classList.toggle("paused",paused);const pz=top.querySelector(".pz"),is=paused?"play":"pause";if(pz.dataset.i!==is){pz.dataset.i=is;pz.innerHTML=$Z($D(ic(is,20)));pz.setAttribute("aria-label",$Z(pz.title=$Z(paused?"Lad uret gå (mellemrumstasten)":"Stop uret (mellemrumstasten)")))}put(top.querySelector(".cyc"),speed+"×");
    top.querySelector(".lv-age .lv-em").style.setProperty("--i",age);if(!mis)html(top.querySelector(".lv-rk"),D.ranks(rows()));
    goals1(deg);
    // the crews and their orders
    const O=L.orders,free=!O.length;const list1=()=>fill(list,`<h2><span>${free?"Ingen ordrer":(O.length===1?"Én ordre":`${$D(O.length)} ordrer`)}</span><b>${$D(O.length)}</b>${$D(D.act("why:crews",D.tok("hat"),"lv-hb1","Hvad dine hold gør"))}</h2>${free?`<p>${L.habit?"Hold uden ordrer udbedrer, hvad dine byer mangler.":"Dine hold hviler."}</p>`:$D(D.orders(O,most))}`);if(list1()||++fits>5)fit(list1);
    for(const e of all.querySelectorAll("[data-o]")){const x=O.find(o=>o.id===+e.dataset.o);if(!x)continue;put(e.querySelector("[data-s]"),`${D.where(x)}: ${D.state(x,Y,true)}`);e.querySelector(".lv-p i").style.width=(100*D.part(x,Y)).toFixed(0)+"%"}
    if(dlg.open)for(const e of dlg.querySelectorAll("[data-o]")){const x=O.find(o=>o.id===+e.dataset.o);if(x){put(e.querySelector("[data-s]"),`${D.where(x)}: ${D.state(x,Y)}`);e.querySelector(".lv-p i").style.width=(100*D.part(x,Y)).toFixed(0)+"%"}}
    const bell=bells();
    visitBtn.hidden=over||!stage.map?.locations;
    if(!visitBtn.hidden){const n=L.crews.filter(c=>c.state==="work").length+(mis?0:ALL.filter(a=>cities.town(a).project).length),b=visitBtn.querySelector("b");b.hidden=!n;put(b,String(n))}
    button.hidden=!!mis||over;const badge=button.querySelector("b");badge.hidden=!bell.length;put(badge,String(bell.length));
    fill(alerts,(due>0&&dueAt===Infinity&&!dlg.open?D.act("gifts",`${$D(F.face("engineer","glad"))}<i class="lv-n1">${$D(D.tok("laurel"))}</i>`,"lv-a1 gift","Rådet har stadig en gave til dig"):"")+lab1()+team.alerts(small()&&!lies()?3:2)+bell.slice(0,most1()).map(x=>D.act("town:"+x.a,`${F.face([x.a,L.S.t],"sad")}${need1(x.kind)}`,"lv-a1",`${$D(AREA[x.a])}: ikke nok ${$D(W.NEED[x.kind])}`)).join("")+(bell.length>most1()?`<span>+${$D(bell.length-most1())}</span>`:""));
    if(sound.on)sound.near(street.at>=0&&street.deep&&running(),{night:stage.dark,work:L.works.some(x=>x.job.state==="work"&&x.job.a===street.at),ride:L.S.r[street.at],t:L.S.t,cold:icy(L.S)?L.y>7.6||L.y<2.4:L.y>7.4||L.y<.4});team.age(alerts,Y);const lib=L.library,can=L.choices().length,won=M.KEYS.filter(k=>marks[k]>0).length;fill(tools,`${D.act("library",`${$D(D.tok("book"))}<i class="lv-ring"></i><span>Bibliotek<small>${lib.i<0?(can?"Vælg, hvad der skal læres":"Intet nyt nu"):$D(esc(W.TECHS[TECH[lib.i][0]]))}</small></span>`,"lv-tb"+(lib.i<0&&can?" call":""),lib.i<0?can?"Bibliotek: vælg, hvad der skal læres":"Bibliotek":`Bibliotek: ${$D(W.TECHS[TECH[lib.i][0]])}`)}${D.act("lab",`${$D(D.tok("flask"))}<span>Laboratorium</span>`,"lv-tb"+(rung?" call":""),"Laboratoriet: eksperimenter med dine egne hænder")}${D.act("marks",`${$D(D.tok("laurel"))}<b>${$D(won)}</b><span>Vartegn</span>`,"lv-tb",`Vartegn: ${$D(won)} af 14`)}${D.act("aims",`${$D(D.tok("plan"))}<b>${$D(ROLES.reduce((n,w)=>n+(met[w]?1:0),0))}</b><span>Mål</span>`,"lv-tb lv-t3",`Mål: ${$D(ROLES.reduce((n,w)=>n+(met[w]?1:0),0))} af 3 stjerner, som tingene står`)}${team.tools()}`);tools.style.setProperty("--p",lib.i<0?0:lib.p.toFixed(3));team.ring(tools);
    if(drawn!==seenRev||Y-late>.5){drawn=seenRev;late=Y;signs(bell);if(!pressed)dock.draw()}bar2(bell);if(!card.hidden)town();foes();what(Y);street.watch(bell);team.watch(Y);
  }
  // the experiment that the engineer has ready: said once, then a face at the side
  function lab1(){
    const x=mis?null:calls.now(L);if(!x){rung="";return""}if(rung!==x[0]){rung=x[0];if(gotit("lab"))tell(`${$D(F.face("engineer","glad"))}<span><b>Ingeniøren kalder.</b> ${$D(x[3])} Tryk på kolben.</span>`,5600,"gold")}
    return D.act("lab:"+x[0],`${$D(F.face("engineer","glad"))}<i class="lv-n1">${$D(D.tok("flask"))}</i>`,"lv-a1 gift",`Ingeniøren har et eksperiment klar: ${$D(x[3])}`);
  }
  // the aims of these ten years, as things stand with all that is ordered; the nearest landmark; and when 1.5 °C comes if everything goes on as now
  function goals2(deg){
    const on=check(L.all,g.path),t=performance.now(),rate=(L.all.deg-L.S.deg)/10,y=deg<1.5&&rate>1e-6?now()+(1.5-deg)/rate:9999,f=M.facts(L.S,L.joined,L.stand(),L.all.last);let best=null;
    for(const w of ROLES){if(on[w]&&!met[w]&&met.t===L.S.t)starAt[w]=t;met[w]=on[w]}met.t=L.S.t;
    for(const[k,id,name]of M.MARKS){if(marks[k]!==undefined)continue;const[have,need,u]=M.PART[k](f);if(!(need>0))continue;const r=Math.min(1,have/need);if(!best||r>best.r+1e-9){const w=ROLES.filter(w=>rival[w].marks[k]>0).sort((p,q)=>rival[p].marks[k]-rival[q].marks[k])[0];best={r,k,id,name,have,need,u,who:w||"",year:w?Math.floor(rival[w].marks[k]):0}}}
    return{t:L.S.t,left:10-L.y,on,x:aims(L.all,g.path),fresh:Object.fromEntries(ROLES.map(w=>[w,t-(starAt[w]??-1e9)<1200])),next:best,doom:y<2050?Math.floor(y):0};
  }
  const goals1=deg=>{
    if(mis?.run){fill(aim,CP.strip(mis.run));return}
    if(mis){if(!mis.m)judge();if(fill(aim,QU.strip(mis.x)+(GA.has(mis.x)?D.act("paper",'<span data-q="row"></span>',"lv-qg","Instrumentet: tryk for diagrammet, loven bag det og artiklen"):"")))most=5;QU.tell(aim,mis);const r=aim.querySelector('[data-q="row"]');if(r){const h=GA.row(L,mis);if(r.dataset.h!==h){r.dataset.h=h;html(r,h);r.closest(".lv-qg").setAttribute("aria-label",$Z(`Instrumenter. ${$D(GA.spoken(L,mis))}. Tryk for diagrammet, loven bag det og artiklen`))}}return}if(fill(aim,D.aims(goals2(deg),Math.floor(cities.labour))))most=5};
  // the towns that lack something. In a mission only those call that have to do with its aim
  const bells=()=>{const b=mis?mis.x.bell:true;return b?L.lacks().filter(x=>b===true||x.kind===b):[]};
  // as many orders stand in the list as the column at the left has room for above the build bar
  const fit=again=>{fits=0;if(!most){most=5;again()}const b=Math.min(dock.el.getBoundingClientRect().top,tools.getBoundingClientRect().top)-8;if(small()||!(b>0))return;while(most>1&&list.getBoundingClientRect().bottom>b){most--;again()}};
  const need1=k=>`<i class="lv-n1">${k==="light"?$D(D.tok("bolt")):$D(pic({k:{heat:"h",boil:"w",work:"w",travel:"r"}[k]||"h",v:{heat:1,boil:1,work:1,travel:1}[k]||1}))}</i>`;
  const bar2=bell=>{const S=new Set(bell.map(x=>x.a)),c=L.now.clock;stage.names(ALL.map(a=>{const y=Math.floor(L.S.clock[a]+(c[a]-L.S.clock[a])*L.y/10);return{stop:S.has(a),out:!L.joined[a],say:(L.joined[a]?`${$D(AREA[a])}: lever som Danmark i ${$D(y)}${S.has(a)?", den mangler noget":""}`:`${$D(AREA[a])}: endnu ikke en del af dit Danmark`)+(team.calls(a)?". Et øjeblik kalder her":"")}}))};
  // below the names: what is being built there, a mayor who misses something, and a flag where a town can be invited
  function signs(bell=L&&bells()){
    if(!L){stage.below(null);return}const sad=new Set(bell.map(x=>x.a)),W1=new Map;for(const o of L.orders)for(const j of o.jobs)if(j.state==="work"||j.state==="go"){if(!W1.has(j.a))W1.set(j.a,[]);W1.get(j.a).push(j)}
    stage.below(ALL.map(a=>{const project=cities?.town(a).project,w=W1.get(a)||[],n=lies()?1:small()?2:3,x=team.under(a);return x+(project?`<i class="g-bs"><i class="g-pp">${$D(pic({k:"u",v:project.v}))}</i></i>`:"")+(!L.joined[a]?w.length?`<i class="lv-fl go">${$D(D.tok("flag"))}</i>`:no(a)?"":`<i class="lv-fl">${$D(D.tok("flag"))}</i>`:(sad.has(a)&&!w.length?`<i class="g-may halt">${$D(F.face([a,L.S.t],"sad"))}</i>`:"")+(!mis&&L.canDig(a)&&!(small()&&(sad.has(a)||w.length||x))?`<i class="lv-gf">${$D(D.gem(a))}</i>`:"")+(w.length?`<i class="g-bs">${w.slice(0,n).map(j=>`<i class="g-pp">${$D(pic(j.p))}</i>`).join("")}${w.length>n?`<b>+${$D(w.length-n)}</b>`:""}</i>`:""))}));
  }
  // ---------- the points: the player and the three agents
  function ask(){                                                         // the agents play ahead of the player, two decades at most
    if(mis)return;const t=()=>L.S.t-m.from;for(const w of ROLES){const r=rival[w];if(r.on||r.log.length>=Math.min(N-m.from,t()+2))continue;r.on=true;send({who:w,home:m.home,from:m.from,world:m.world,id:m.id,level:m.level})}
  }
  // how strong the advisers play can be chosen before the first town and in the first ten years: their games then begin again
  const canSet=()=>!mis&&!over&&(!L||L.S.t===m.from);
  // the Denmark of an adviser can be seen (denmarks.js) once it has played the ten years that the player has just ended. mineT: [the game, the turn, the player's towns at that turn]
  let denW="",mineT=[-1,-1,0];const played=w=>ROLES.includes(w)&&!!L&&L.S.t>m.from&&rival[w].log.length>=L.S.t-m.from;
  function strength(v){
    if(!canSet()||![0,1,2].includes(v)||v===(m.level??2))return;m.level=v;keep(LEVEL,v);
    if(L){m.id=(m.id+1)%1e9;here.splice(1);for(const w of ROLES)rival[w]={log:[],marks:{},told:{},on:false,was:null};ask();save()}else if(pick>=0)choose(pick);
    refill();
  }
  const got=(w,x)=>{if(gone||!L)return;const r=rival[w];r.on=false;if(!x)return;r.log.push(x);r.marks=x.marks;ask();if(over)last1()};
  function send(q){
    if(worker===null)try{worker=new Worker(new URL("./rivals-worker.js",import.meta.url),{type:"module"});worker.onmessage=e=>{if(e.data.id===m.id)got(e.data.who,e.data.out)};worker.onerror=()=>{const w=worker;worker="page";w.terminate?.();for(const r of ROLES)if(rival[r]){rival[r].on=false;rival[r].log=[]}ask()}}catch(e){worker="page"}
    if(worker!=="page"){worker.postMessage(q);return}here.push(q);if(here.length===1)alone();
  }
  const here=[];async function alone(){const{live}=await import("./rivals.js");while(here.length&&!gone){const q=here[0],f=live(q);let r;for(;;){const s=[g.S,g.P,g.R,g.last];r=f.next();[g.S,g.P,g.R,g.last]=s;if(r.done||gone)break;await new Promise(ok=>setTimeout(ok,0))}here.shift();if(q.id===m.id)got(q.who,r.value)}}
  function rows(){
    const Y=now()+1e-6,t=L.S.t-m.from,seen=x=>Object.fromEntries(Object.entries(x).filter(([,y])=>y>0&&y<=Y)),every={me:seen(marks)},at=w=>{const r=rival[w];return r.was&&r.log.length<t?r.was:{...r.log[Math.min(t,r.log.length)-1],marks:r.marks}};for(const w of ROLES)every[w]=seen(at(w).marks);
    const own=sum(g.stars.slice(m.from).map(count)),row=(k,stars,deg)=>{const pts=M.points(stars,every[k],Object.keys(every).filter(x=>x!==k).map(x=>every[x]));return{k,stars,pts,marks:(pts-stars)/M.POINTS,deg}};
    return[row("me",own,L.S.t?L.S.deg:undefined),...ROLES.map(w=>{const x=at(w);return row(w,x.stars||0,x.deg)})].sort((p,q)=>q.pts-p.pts||(p.deg===undefined||q.deg===undefined?0:p.deg-q.deg));
  }
  function foes(){                                                        // an agent reaches a landmark that is still open
    const Y=now();for(const w of ROLES){const r=rival[w];for(const k in r.marks){if(r.told[k])continue;const y=r.marks[k];if(y>Y)continue;r.told[k]=1;if(y>0&&Y-y<1.5&&marks[k]===undefined&&ROLES.every(v=>v===w||!(rival[v].marks[k]<y)))tell(`${$D(F.face(w,"glad"))}<span><b>${$D(D.NAME[w])}: ${$D(M.MARKS.find(x=>x[0]===k)[2])}.</b> Pointene for det er væk, et hold kan stadig blive dit.</span>`,3600)}}
  }
  // ---------- what happens: words in one place, one after the other
  const line=[];let till=0;const hush=()=>{line.length=0;next1()};function tell(x,ms=3400,cls=""){if(line.length>3)line.splice(0,line.length-3);line.push([x,ms,cls]);if(!till)next1()}
  function next1(){clearTimeout(till);till=0;const x=line.shift();if(!x||gone){note.hidden=true;return}note.className="lv lv-note "+x[2];note.innerHTML=$Z($D(x[0]));note.hidden=false;say(note.textContent);till=setTimeout(next1,line.length>1?Math.min(2300,x[1]):x[1])}
  const sub=i=>esc(W.TECHS[TECH[i][0]]).replace(/^(?!Power-|CO)./,c=>c.toUpperCase());
  function hear(e,d){
    if(!L)return;
    sound.play({done:"done",land:"gold",join:"star",known:"learn",held:"learn"}[e],900);
    if(e==="done"){if(d.j.p.k==="n"){const q=d.j.p.v*A+d.j.a;made[q]=(made[q]||0)+1}if(d.j.a===street.at)joy(d.j.a);stage.pop(d.j.a,`${pic(d.j.p)}${ic("check",15)}${brings(d.j)}`,"lv-up");team.thank(d.j.a);reach(null)}
    else if(e==="land"){const x=LAND[d.a];tell(`${$D(D.gem(d.a,"big"))}<span><b>${$D(esc(AREA[d.a]))}: ${$D(x.name)}.</b> ${$D(x.gives)}</span>`,5200,"gold");stage.pop(d.a,D.gem(d.a),"lv-up");burst(d.a);dock.fresh()}
    else if(e==="join"){tell(`${$D(F.face([d.a,L.S.t],"glad"))}<span><b>${$D(esc(AREA[d.a]))} slutter sig til dit Danmark.</b> ${L.count===ALL.length?"Alle tretten byer er dine. Det gamle kort er væk, og hele landet er levende.":"Dens folk betaler til statskassen, og dens hold bygger sammen med dig."}</span>`,L.count===ALL.length?6400:3600);realm(false);if(!stage.map?.strayed&&street.at<0)frameAll();reach(null)}
    else if(e==="begin"&&d.j.p.k==="join"){const J=L.joined.slice();J[d.j.a]=1;stage.map?.prepare?.(J)}
    else if(e==="begin"){if(d.j.p.k==="n")street.look(d.j.a,`${(dock.key(d.j.p))+(d.j.a)}.`)}
    else if(e==="known"){tell(`${$D(pic(B.sign(d.i)))}<span><b>${$D(sub(d.i))}: lært.</b> Dine hold kan bruge det nu.</span>`,3600);dock.fresh()}
    else if(e==="held")tell(`${$D(pic(B.sign(d.i)))}<span><b>${$D(sub(d.i))}: lært.</b> Det kan bruges fra ${$D(1860+10*L.S.t)}.</span>`,3400);
    else if(e==="common")tell(`${$D(pic(B.sign(d.i)))}<span><b>${$D(sub(d.i))}.</b> Alle har det nu.</span>`,3000);
    else if(e==="turn")turn(d);
  }
  // what a new thing does to the gases of a year when it stands all the time, for the sign that rises from the town
  function brings(j){
    if(j.p.k==="link")return"";const P=E.plan(L.S),Q=copyP(P);P.at=E.times();Q.at=E.times();P.pio=Q.pio=L.library.pio;const a=j.a;if(j.p.k==="n"){Q.n[j.p.v*A+a]=j.n;Q.at[j.p.v*A+a]=0}else{Q[j.p.k][a]=j.p.v;Q.at[(E.NK+E.SETS.indexOf(j.p.k))*A+a]=0}
    const d=E.step(L.S,Q).last.co2.net-E.step(L.S,P).last.co2.net;return Math.abs(d)<.005?"":`<u class="${d>0?"dn":"up"}">${$D(plus(d,mt))} Mt om året</u>`;
  }
  // something is ready in the town in view: the people in the streets are glad, and so is the figure of the player
  const joy=a=>{stage.map?.cheer?.(a,4.5);burst(a,3);for(const x of team.list)if(x.a===a&&x.b===undefined)troupe.feel(x.id,"glad",3000)};
  const burst=(a,n=1)=>{if(!calm())stage.pop(a,"<i></i>".repeat(n),"lv-fw")};
  function reach(R){                                                      // landmarks that stand now
    if(mis)return;
    for(const k of M.reached(M.facts(L.S,L.joined,R?null:L.stand(),R),marks)){
      sound.play("gold",900);const Y=marks[k]=+now().toFixed(1),at=spots[k]=M.spot(spots,L.joined,m.home),x=M.MARKS.find(y=>y[0]===k),was=ROLES.filter(w=>rival[w].marks[k]>0&&rival[w].marks[k]<Y).sort((p,q)=>rival[p].marks[k]-rival[q].marks[k])[0],n=L.crews.length;L.hire();const more=L.crews.length>n;
      tell(`${$D(D.tok("laurel","big"))}<span><b>Vartegn: ${$D(x[2])}.</b> ${was?$D(WASTHERE[was](Math.floor(rival[was].marks[k]),more?", men et hold mere er dit":"")):`Du er den første: ${$D(M.POINTS)} point${more?" og et hold mere":""}.`} Det står ved siden af ${$D(AREA[at])} nu.</span>`,5200,"gold");burst(at,5);
    }
  }
  function turn(d){
    const t=d.S.t-1,c=check(d.S,g.path);mineT=[m.id,d.S.t,L.count];g.turns.push(d.text);g.said.push(-1);log(d.S);g.S=d.S;if(mis){dock.fresh();return}o.medals();if(ROLES.some(w=>c[w]))sound.play("star",900);reach(d.S.last);
    tell(`<span class="st"><b>Rådgivernes stjerner</b>${ROLES.map(w=>`<i class="${c[w]?"on":""}">${$D(F.face(w,c[w]?"glad":"sad"))}${$D(star(c[w]))}</i>`).join("")}</span>`,3600,"stars");for(const k of g.fresh)tell(o.medal(k),3800,"gold");
    if(d.end){over=true;stage.season(-1);save();last1();return}const w=war(d.S.t);if(w)tell(`${$D(D.tok("cloud"))}<span>${$D(esc(w))}</span>`,5600);
    if(offer||thinks)dock.gone();news=-1;cities.renew(L);queueMicrotask(persist);ask();dock.fresh();
  }
  const save=()=>{const t=L.S.t-m.from,foes={};for(const w of ROLES){const r=rival[w],x=r.log[t-1];foes[w]=x?{stars:x.stars,deg:x.deg,marks:Object.fromEntries(Object.entries(r.marks).filter(([,y])=>y<=1850+10*L.S.t))}:r.was}o.save({home:m.home,from:m.from,id:m.id,level:m.level,marks,spots,habit:L.habit,turnCount:g.turns.length,year:year(),save:{...L.save(),age,due,team:team.save(true),lab:calls.save(),cities:cities.save(),came,checkpoint:over?null:L.checkpoint()},foes})};
  function what(Y){                                                       // in the middle of the years: what really happened then; and a new age
    const x=era(L.S.t,L.now.last.known);if(x>age){if(!mis){due+=x-age;dueAt=performance.now()+(calm()?0:2600)}age=x;first=false;ceremony();dock.fresh()}
    const R=L.now.last;if(dear!==L.S.t&&R.f<.97&&L.y>1&&!till){dear=L.S.t;tell(`${$D(F.face("treasurer","sad"))}<span><b>For dyrt.</b> Energi koster ${$D(eur(R.short))} mere, end byerne kan betale, så alle får kun ${$D(pct(R.f))} af det, de har brug for. Led efter billigere veje.</span>`,6200)}
    if(!mis&&news!==L.S.t&&L.y>4.2&&!till){news=L.S.t;const n=NEWS[L.S.t]&&NEWS[L.S.t][0];if(n&&!TOLD.has(L.S.t))tell(`<span>${$D(esc(n[0]))} <a href="${n[1]}" target="_blank" rel="noopener">Kilde</a></span>`,5200,"news")}
  }
  function ceremony(){
    if(shown)dock.gone();sound.play("age");const n=TOWNS[age],was=TOWNS[age-1];cer.innerHTML=$Z(`${$D(D.emblem(age))}<div class="lv"><b>${$D(AGES[age])}</b><span>${n>was?(n===A?"En ny tidsalder. Dit Danmark kan nu have alle 13 byer.":`En ny tidsalder. Dit Danmark kan nu have ${$D(n)} byer.`):"En ny tidsalder begynder."}</span></div>`);cer.hidden=false;cer.classList.remove("on");void cer.offsetWidth;cer.classList.add("on");clearTimeout(ceremony.t);ceremony.t=setTimeout(()=>{cer.hidden=true},4300);say(`En ny tidsalder: ${$D(AGES[age])}.`);
  }
  // ---------- the card of a town
  function town(force){
    const a=g.at;if(a<0)return;const key=a+","+seenRev;if(mendOf!==key||force){mendOf=key;mendIs=L.joined[a]?L.mends(a):null}
    if(pressed&&!force)return;const h=D.town(a,L,{lack:mendIs,no:no(a),districts:!mis&&L.joined[a]?cityCard(cities,L,a):""});if(card.dataset.h===h)return;const f=card.contains(document.activeElement)?document.activeElement.dataset.f:null,y=card.querySelector(".bd")?.scrollTop||0;html(card,h);const b=card.querySelector(".bd");if(b)b.scrollTop=y;if(f)(card.querySelector(`[data-f="${f}"]`)||card.querySelector('[data-f="head"]'))?.focus({preventScroll:true});
  }
  function see(a){                                                        // a = -1: the card goes away
    if(a===g.at&&!card.hidden)a=-1;const was=g.at;g.at=a;stage.mark(a);if(a<0){card.hidden=true;if(was>=0){if(small())whole();pads();dock.fresh()}return}
    app.classList.remove("opn");if(small()){dock.gone();dock.disarm()}town(true);card.hidden=false;const b=card.querySelector(".bd");if(b)b.scrollTop=0;pads();if(street.at>=0&&L.joined[a]){if(street.at!==a)street.enter(a)}else if(small()&&stage.map?.visit){street.leave();stage.near(a,2.1)}dock.fresh();say(card.querySelector(".hd").textContent);
  }
  // ---------- windows. The clock stands still while one is open
  const desk=planner({
    lang:document.documentElement.lang,AREA,LAND,NEED:W.NEED,D,eur,mt,esc,
    piece:w=>{const p=B.parse(w.id);return pic(p)+" "+esc(short(p))+(w.gw?" · "+esc(sizeOf(p.v,w.gw,true)):"")}
  });
  const button=make("dp-anchor",desk.button).firstElementChild;
  const tour=visits({lang:document.documentElement.lang,D,AREA,PLANT:W.PLANT,DISTRICTS,esc});
  const visitBtn=make("vs-anchor",tour.button).firstElementChild;visitBtn.hidden=true;
  app.querySelector(".g-mapb").prepend($Z($D(visitBtn)),$Z($D(button)));
  const LOW={visits:()=>tour.show(),planner:()=>desk.show(L),cities:()=>portfolio(cities,L),life:()=>impact(L,"life",g.path),co2:()=>impact(L,"co2",g.path),heat:()=>impact(L,"heat",g.path),library:()=>D.library(L),marks:()=>D.landmarks({mine:marks,spots,others:Object.fromEntries(ROLES.map(w=>[w,rival[w].marks])),facts:M.facts(L.S,L.joined,L.stand(),L.all.last),year:now()}),rank:()=>D.ranking(rows(),over,m.level??2,over||mis?"":RV.doors(played)),denmark:()=>played(denW)?RV.view({w:denW,year:1850+10*L.S.t,...RV.replay(m,rival[denW].log,L.S.t-m.from),mine:L.S,path:g.path,towns:mineT[0]===m.id&&mineT[1]===L.S.t?[rival[denW].log[L.S.t-m.from-1].towns,mineT[2]]:null,ready:played}):D.ranking(rows(),over,m.level??2,RV.doors(played)),strength:()=>D.strength(m.level??2,canSet()),ages:()=>D.ages(age),orders:()=>why("crews"),aims:()=>D.goals(goals2(L.S.deg+(L.all.deg-L.S.deg)*L.y/10)),gifts:()=>D.gifts(L,{age,first,team:team.list.map(x=>x.id),year:1850+10*L.S.t,room:!first&&TOWNS[age]>TOWNS[age-1]?TOWNS[age]:0}),crews:()=>why("crews"),money:()=>why("money"),power:()=>why("power"),brief:()=>mis.run?CP.panel(mis.run):QU.brief({...mis,row:GA.has(mis.x)?GA.row(L,mis):""}),finish:()=>mis.run?CP.panel(mis.run):QU.finish(mis,mis.more),paper:()=>GA.paper(L,mis),...team.WIN};
  function why(k){const R=L.all.last,[need,cover]=share(R),purse=R.purse*L.own;return D.why[k](L,{money:L.money,flow:L.flow,purse,short:R.short,f:R.f,runs:Math.max(0,purse-10*L.flow),need,cover,list:L.orders.length?`<h3>Ordrer</h3>${$D(D.orders(L.orders,99))}`:""})}
  function win(k){winId=k;if(k==="moment"||k==="brief"&&!mis.begun)sound.play("moment");if(k==="finish"&&mis.stars)sound.play("star");o.show(LOW[k](),"lv"+(["library","marks","cities","life","co2","heat","planner","visits"].includes(k)?" wide":k==="gifts"?" cnc":k==="moment"?" mom":["brief","finish","paper"].includes(k)?" mom qst":k==="album"?" alb":""));if(k==="moment")scene(true);if(k==="paper")GA.draw(dlg,L,mis);if(k==="power")o.chart("power",dlg.querySelector(".g-chs"));if(k==="rank")for(const e of dlg.querySelectorAll(".lv-ra .lv-p i"))e.style.transition="none"}
  function refill(){                                                      // the open window after a choice in it: the same place, the same focus
    if(!dlg.open)return;const b=dlg.querySelector(".g-dc"),y=b.scrollTop,f=b.contains(document.activeElement)?document.activeElement.dataset.f:null;b.innerHTML=$Z($D(LOW[winId]()));b.scrollTop=y;(b.querySelector(`[data-f="${f}"]`)||b.querySelector('[data-f="head"]'))?.focus({preventScroll:true});
  }
  // ---------- an adviser proposes one thing: the step that helps their aim most on the way from what is ordered to their own plan of these ten years (council.js, agents.js)
  let asks=0,thinks="",offer=null;                                         // offer: {who, x, not: the ids of what was heard and not wanted}
  const NK=E.NK,built=S=>S.last.cost.build+(S.last.cost.insulation||0),low=s=>s.replace(/^(?!Power-|CO)./,c=>c.toLowerCase()),but=(v,t,cls="g-b")=>`<button type="button" class="${cls}" data-do="lv" data-v="${v}" data-f="lvb${v}">${$D(t)}</button>`;
  function speak(who,mood,text,fx="",buttons="",ms=0){
    dock.words(`${$D(F.speaker(who,mood))}<b>${$D(D.NAME[who])}</b><span class="am">${$D(text)}</span>${fx?`<span class="fx">${$D(fx)}</span>`:""}${buttons?`<span class="r">${$D(buttons)}</span>`:""}`,ms,()=>{asks++;thinks="";offer=null;stage.paint(null)});if(mood!=="think")F.speak(app.querySelector(".g-bub .g-fg"),Math.min(2200,500+28*text.length));say(`${D.NAME[who]}: ${text.replace(/<[^>]*>/g,"")}`);return++asks;
  }
  // the part of their plan that the towns of the player can do from the plan P. What needs a new technology is in it only when the library learns that one or is free to do so
  function ours(Q,P){
    const S=L.S,R=copyP(P),know=L.now.last.known,lib=L.library,i=Q.pio,can=i>=0&&!know[i]&&(P.pio===i||lib.pio<0&&lib.hold<0&&(lib.i<0||lib.auto)&&L.choices(false).includes(i)),ok=l=>l.every(j=>know[j]||can&&j===i);
    for(const a of ALL)if(L.joined[a]){
      for(const k of E.SETS)if(Q[k][a]!==S[k][a]&&ok(E.REQ[k][Q[k][a]])&&!(k==="i"&&Q.i[a]<=P.i[a]))R[k][a]=Q[k][a];if(Q.d[a]!==1)R.d[a]=Q.d[a];
      for(let k=0;k<NK;k++)if(Q.n[k*A+a]>Math.max(0,P.n[k*A+a])&&ok(E.NEEDOF(k,a)))R.n[k*A+a]=Q.n[k*A+a];
    }
    if(ok([TI.power]))for(const[j,l]of G.links.entries())if(Q.link[j]&&L.joined[l[0]]&&L.joined[l[1]])R.link[j]=1;R.pio=can?i:P.pio;return R;
  }
  async function propose(who,not=[]){
    if(!L||over||!o.council)return;if(dlg.open)shut1();dock.disarm();if(!card.hidden)see(-1);const my=speak(who,"think","kigger på dit Danmark."),t=L.S.t,late=()=>my!==asks||gone||over||L.S.t!==t;thinks=who;
    // what the library learns by the player's choice counts as learnt in the plan that they look at
    const Q=await o.council(who);if(late())return;const P=copyP(L.P),lib=L.library;if(P.pio<0&&lib.i>=0&&!lib.auto&&t>=TECH[lib.i][1])P.pio=lib.i;const x=await think("move",{s:L.S,P,Q:ours(Q,P),who,not});if(late())return;
    const mine=check(L.all,g.path)[who];if(!x){speak(who,mine?"glad":"calm",not.length?"Det var alt fra mig for disse ti år.":mine?"Jeg ville ikke ændre noget nu. Min stjerne er din, som tingene står.":"Jeg kender intet i dag, der ville hjælpe. Lad os se, hvad biblioteket bringer.","",not.length?but("ask:"+who,"Forfra"):"",7000);return}
    const S0=P.pio===L.P.pio?L.all:E.step(L.S,P),S1=E.step(L.S,apply(copyP(P),x)),b=built(S1)-built(S0),run=S1.last.ask-S0.last.ask-b,dc=S1.last.co2.net-S0.last.co2.net,p=B.parse(x.id),n0=onTime(S0),n1=onTime(S1),dl=life(S1)-life(S0),star1=!mine&&check(S1,g.path)[who],up=(on,s)=>on?`<b class="up">${$D(s)}</b>`:s;
    const wait=p.k==="link"?L.lacking({p}):x.areas.length?L.lacking({p,a:x.areas[0]}):[],words=`Mit råd${$D({h:" til boligerne",i:" til boligerne",w:" til arbejde",r:" til rejser",f:" til gårdene"}[p.k])||""}: ${p.k==="pio"?`lad biblioteket lære ${$D(low(W.TECHS[TECH[p.v][0]]))}`:`${$D(esc(low(told(x,t))))}${wait.length?`, så snart biblioteket har lært ${$D(low(W.TECHS[TECH[wait[0]][0]]))}`:""}`}.`,now1=n1>n0||dc<-.0005||dl>.0005||run<-.5||star1;
    const fx=[p.k==="pio"||p.k==="d"?"":b>.05?`${$D(eur(b))} at bygge`:"ingen byggeomkostninger",Math.abs(run)>=.5?`${$D(plus(run,eur))} at drive`:"",n1!==n0?up(n1>n0,`byer til tiden: ${$D(n1)} i stedet for ${$D(n0)}`):"",Math.abs(dc)>=.0005?up(dc<0,`${$D(plus(dc,mt))} Mt CO₂e om året`):"",Math.abs(dl)>=.0005?up(dl>0,`levestandard ${$D(plus(dl,x=>pct(x,1)))}`):"",star1?"<b class=\"up\">så er min stjerne din</b>":"",now1?"":x.gain>0?"det betaler sig i de ti år efter disse":"det betaler sig sammen med trinene efter det"].filter(Boolean).join(" · ").replace(/^[a-z]/,c=>c.toUpperCase());
    speak(who,"glad",words,fx,but("order","Bestil det","g-b lv-b1")+but("other","En anden idé")+but("later","Ikke nu","g-lnk"));offer={who,x,not,p};stage.paint(x.areas.length?ALL.map(a=>x.areas.includes(a)?1:-1):null);
  }
  function accept(){
    const y=offer;if(!y)return;const o1=L.change(P=>apply(P,y.x),["pio","d"].includes(y.p.k)?null:y.p),t=L.S.t;sync();cheap="";picture();textAt=0;api.last=o1;for(const a of y.x.areas)stage.pop(a,ic("check",13),"ok");
    const s=y.p.k==="pio"?"Dine lærde begynder med det":y.p.k==="d"?"Dine byer gør sådan fra nu af":o1?D.state(o1,now()):"";speak(y.who,"glad",`Tak.${s?` ${$D(s[0].toUpperCase()+s.slice(1))}.`:""}`,"",but("ask:"+y.who,"Hvad nu?")+(o1?but("undo",`${$D(ic("undo",17))}Fortryd`):""),8000);if(t!==L.S.t)dock.gone();
  }
  const shut1=()=>{if(dlg.open)dlg.close();o.shut&&o.shut()};
  // on a phone the street stays in view above the window of a moment
  function scene(x){if(x&&small()&&street.at>=0){app.dataset.scene="1";stage.pad({l:0,r:0,t:top.offsetHeight+6,b:Math.min(innerHeight-250,dlg.offsetHeight)})}else if(!x&&app.dataset.scene){delete app.dataset.scene;pads()}}
  // the words of a mission are gone: the map is free, and the first help comes
  let done=false;const finish=()=>{if(done||gone)return;done=true;if(dlg.open)dlg.close();o.finish()};           // also when the last window is closed by its cross
  const closed=()=>{scene(false);team.closed();if(over&&!mis&&winId==="rank"){finish();return}if(!mis||gone)return;if(mis.run){textAt=0;return}if(!mis.begun){mis.begun=mis.wait=true;tipAt=performance.now()+(mis.x.few&&!calm()?1900:700);if(!tips)tell(`<span>Uret starter med din første ordre.${GA.has(mis.x)?" Tryk på instrumenterne for at se loven bag dem.":""}</span>`,GA.has(mis.x)?6000:4200);descend(300)}textAt=0};dlg.addEventListener("close",closed);
  // ---------- the first steps: the foreman says what comes next, one thing at a time. The first of them that fits is shown, and each is said once
  const STEPS=[
    ["mill",()=>L.S.t||!L.mends(m.home)?.list.some(x=>x.what.some(w=>w.id==="k"+K.windmill))?false:street.deep&&street.at<0&&L.y<.8?"wait":{text:`Velkommen til ${$D(AREA[m.home])}! Jeg er formanden. Byen har mere arbejde, end dens møller kan klare. ${street.at>=0?"Tryk på vejrmøllen, så bygger vi den her.":`Tryk på vejrmøllen, og tryk så på ${$D(AREA[m.home])}.`}`,ring:`.g-card[data-v="k${K.windmill}"]`,tab:"power"}],
    ["district",()=>cities.town(m.home).districts||cities.orders()?false:{text:"Lad din by vokse, mens uret går. Boliger gør bygfolk hurtigere, tjenester hjælper biblioteket, og parker beskytter folk mod varme.",on:`Udbyg ${$D(AREA[m.home])}`,go:"city:"+m.home}],
    ["join",()=>L.room()<1||!ALL.some(a=>!no(a))||L.y<4&&L.works.some(x=>x.job.p.v===K.windmill&&x.job.state!=="done")?null:{text:`${L.works.some(x=>x.job.p.v===K.windmill)?"Godt gjort, vejrmøllen drejer!":"Velkommen, jeg er formanden."} To byer mere kan slutte sig til dig nu. ${street.at>=0?"Tryk på flaget, så viser kortet hvilke.":"Træk flaget til en by, der lyser op, eller tryk på en by med et flag."}`,ring:'.g-card[data-v="join"]',tab:"people"}],
    ["call",()=>{const x=team.next;return x&&!dlg.open?{text:`${$D(AREA[x.a])} kalder: ${EN?$D(low(x.t)):$D(x.t)}. Send nogen fra dit team derhen i tide, så er øjeblikket dit.`,ring:".lv-mt,.lv-mk",on:"Vis mig det",go:"moment:"+x.id}:null}],
    ["lab",()=>{const x=calls.now(L);return x&&!dlg.open?{who:"engineer",text:`${$D(x[3])} Den virkelige maskine, de virkelige ligninger, dine hænder. Uret venter på dig.`,ring:'.lv-tb[data-v="lab"]',on:"Prøv det",go:"lab:"+x[0],no:"Senere"}:null}],
    ["sound",()=>sound.on||!sound.can?false:now()-1850-10*m.from>2.2?{text:"Vil du også høre dit Danmark? Stemmerne, hamrene og fuglene venter. Højttaleren ved siden af kortet slukker dem igen.",on:"Lyd til",go:"sound",no:"Nej tak"}:null],
    ["heart",()=>team.waits&&street.at<0?{text:"Et arbejde er færdigt, og folk er taknemmelige. Tryk på hjertet ved byen. Med nok hjerter giver alle dig en hånd med.",ring:".lv-ht",on:"Forstået"}:null],
    ["folk",()=>street.centre()&&stage.map.folk>4&&now()-1850-10*m.from>1.5?{text:"Tryk på folk i gaderne. De fortæller dig, hvad de har brug for, og en første samtale giver dig en ven.",on:"Forstået"}:null],
    ["dig",()=>app.querySelector(".lv-gf")?{text:"Noget værdifuldt ligger i jorden under dine byer. Tryk på en by med et skilt som dette, og lad dens hold åbne skatten.",ring:".lv-gf"}:null],
    ["learn",()=>(L.library.i<0||L.library.auto)&&L.choices().length?{text:"I biblioteket lærer dine lærde én ting efter den anden. Vælg, hvad der kommer først.",ring:'.lv-tb[data-v="library"]'}:null],
    ["aims",()=>L.S.t||L.y>3.4?{text:"Tre rådgivere følger dine fremskridt, mens uret går. Hvert mål giver en stjerne ved gennemgangen. Tryk på en rådgiver, så siger de, hvad de ville gøre.",ring:'.lv-aim,.lv-tb[data-v="aims"]',on:"Forstået"}:null],
    ["lack",()=>{const e=(L.S.t||L.y>1)&&app.querySelector(".lv-a1:not(.gift,.lv-mt)");return e?{text:"Når en by mangler noget, ser dens borgmester på dig fra siden. Tryk på ansigtet, så siger kortet, hvad der hjælper. Eller lad holdene selv finde en vej.",ring:".lv-a1:not(.gift,.lv-mt)",on:"Vis mig det",go:e.dataset.v}:null}],
    ["money",()=>L.S.t||L.y>3?{text:"Penge kommer ind år for år. Træk det, du vil bygge, ind på en by, så tager et hold derhen, så snart der er penge til det.",ring:'.lv-m[data-v="why:money"]',on:"Forstået"}:null],
    ["marks",()=>L.S.t>=1?{text:`Der er 14 vartegn. Vær der før de tre rådgivere: hvert er ${$D(M.POINTS)} point og et nyt hold værd.`,ring:'.lv-tb[data-v="marks"]',on:"Forstået"}:null],
    ["clock",()=>L.S.t>=1&&L.y>2?{text:"For langsomt eller for hurtigt? Her er uret. Mellemrumstasten stopper det.",ring:".lv-spd",on:"Tak"}:null]];
  // what the browser remembers: the names of the steps that were said, or that nobody wants to hear them. Before 26 December 2026 it was a number
  const FIRST=["mill","join","dig","learn","aims","lack","money","marks","clock"],had0=get(TIPS,"");let tips=had0!==OFF,shown="";
  const had=new Set(/^\d+$/.test(had0)?FIRST.slice(0,+had0):had0.split(",").filter(Boolean)),gotit=n=>!tips||had.has(n);
  const told1=()=>mis?mis.had:had;
  function hint(t){
    tipAt=t+1500;if(!mis&&STEPS.every(x=>had.has(x[0]))){tips=false;return}
    if(shown&&!app.querySelector(`.g-bub:not([hidden]) [data-tip="${shown}"]`))shown="";                        // something else stands in the bubble by now
    if(!running()&&!(mis&&mis.wait&&!dlg.open&&stage.map)||dock.armed||dock.busy||!cer.hidden||small()&&!card.hidden){cue.hidden=true;return}
    if(shown&&t-since>40000){did(shown);return}                                                                 // nobody follows: the next step, a little later
    let y=null,name="";for(const[n,f]of mis?mis.steps:STEPS){if(told1().has(n)||shown&&n!==shown)continue;y=f();if(y==="wait")return;if(y===false){told1().add(n);y=null}if(y){name=n;break}}if(!y){if(shown)dock.gone();return}
    if(shown!==name){if(offer||thinks||!app.querySelector(".g-bub").hidden)return;shown=name;since=t;showing=y.go||"";if(y.tab&&dock.tab!==y.tab)dock.shelf(y.tab);if(y.ring&&y.ring.startsWith(".g-card"))dock.reveal(y.ring);if(lies())app.classList.toggle("opn",!!y.ring&&y.ring.startsWith(".g-card"));const by=mis?QU.giver(mis.x):y.who?D.NAME[y.who]:"Formand";dock.words(`${$D(F.speaker(mis?QU.NOW(mis.x):y.who||"foreman",y.who?"glad":"calm"))}<b>${$D(by)}</b><span class="am" data-tip="${name}">${$D(y.text)}</span><span class="r">${y.on?`<button type="button" class="g-b" data-do="lv" data-v="tip:on" data-f="tipon">${$D(y.on)}</button>`:""}<button type="button" class="g-lnk" data-do="lv" data-v="tip:${y.no?"no":"off"}" data-f="tipoff">${$D(y.no)||"Ikke flere tips"}</button></span>`,0,()=>{shown="";cue.hidden=true;tipAt=performance.now()+6000});F.speak(app.querySelector(".g-bub .g-fg"),2400);say(`${by}: ${y.text.replace(/<[^>]*>/g,"")}`)}point(y.ring);tipAt=t+300;
  }
  let showing="",since=0;function point(s){const u=app.querySelector(".g-bub"),q=u.hidden?null:u.getBoundingClientRect(),e=s&&[...app.querySelectorAll(s)].find(x=>{const r=x.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2;return r.width>4&&!(q&&X>q.left&&X<q.right&&Y>q.top&&Y<q.bottom)});cue.hidden=!e;if(!e)return;const r=e.getBoundingClientRect(),b=app.getBoundingClientRect(),c=5;cue.style.cssText=`left:${Math.round(r.left-b.left-c)}px;top:${Math.round(r.top-b.top-c)}px;width:${Math.round(r.width+2*c)}px;height:${Math.round(r.height+2*c)}px;border-radius:16px`}
  const did=n=>{if(mis&&n&&/^m\d$/.test(n)){mis.had.add(n);tipAt=performance.now()+2500;if(shown===n)dock.gone();return}if(!n||gotit(n)||!STEPS.some(x=>x[0]===n))return;const mine=shown===n;had.add(n);keep(TIPS,[...had].join());tipAt=performance.now()+4000;if(mine)dock.gone()};
  // ---------- the end
  function last1(){
    if(ROLES.some(w=>rival[w].log.length<N-m.from)){if(!dlg.open||winId!=="wait"){winId="wait";o.show("<h2 tabindex=\"-1\" data-f=\"head\">2050</h2><p>De tre rådgivere spiller deres sidste år.</p>","lv")}return}
    g.race={from:m.from};for(const w of ROLES){let s=start(m).S,was=s;const T=[],logs=[];let n=0;for(const x of rival[w].log){was=s;s=E.step(s,C.decodeTurn(s,x.text));T.push(x.text);logs.push([x.deg,x.wel,x.stars-n]);n=x.stars}g.race[w]={S:s,was,T,log:logs,on:false}}
    g.rank=rows();o.medals();win("rank");F.load("team","stand");
  }
  // ---------- the camera and the free part of the map
  const frameAll=(now=false)=>{const S=new Set(ALL.filter(a=>L.joined[a]));if(S.size<A)for(const a of [...S])for(const b of near(a))S.add(b);stage.frame([...S],now)},whole=now=>street.at>=0?street.back():L&&L.count<A?frameAll(now):stage.home(),rise=()=>{street.leave();whole()};
  function pads(soft){
    most=0;lay();const w=app.clientWidth,h=app.clientHeight;
    if(lies()){                                                          // the map stands at the right, and what is said has its place at the left
      const e=parseFloat(getComputedStyle(top).left)-8,l=e+106,r=e+(card.hidden?74:card.offsetWidth+14),T=pick<0?52:12,B1=pick<0?50+parseFloat(getComputedStyle(dock.el).paddingBottom):12,x=pick<0?Math.max(l,w-r-1.2*(h-T-B1)):e+10;
      if(pick<0&&card.hidden)app.style.setProperty("--lw",Math.max(290,Math.round(x-e-70))+"px");stage.pad({l:card.hidden?x:l,r,t:T,b:B1},soft===true);return;
    }
    if(small()){const t=top.offsetHeight+14+(mis?aim.offsetHeight+4:0),said=(street.at>=0||dock.armed)&&!bub.hidden?Math.min(bub.offsetTop+bub.offsetHeight+4,street.at>=0?h:h*.36):0;stage.pad({l:0,r:0,t:pick>=0?66:Math.max(t,said),b:!card.hidden?card.offsetHeight+8:pick>=0?210:168},soft===true)}
    else{const up=h>w&&!card.hidden;stage.pad({l:w>1100&&pick<0?262:10,r:card.hidden||up?10:card.offsetWidth+22,t:up&&pick>=0?card.offsetTop+card.offsetHeight+10:top.offsetHeight+22,b:pick>=0?24:dock.el.offsetHeight+22},soft===true)}
  }
  let held=false;const room=new ResizeObserver(()=>{if(!small())return;const x=!!dock.armed&&!bub.hidden;if(street.at>=0||x||held)pads(true);held=x});room.observe(bub);   // on a phone the town of the near view, and the towns that wait for a piece, stay below what is said
  function repaint(all){picture(true);textAt=0;text();pads();if(all){crews();stones()}}
  // ---------- what the buttons do
  // Live city orders use the ordinary map, the original build shelf and the municipal
  // team. National energy crews are independent and can work on the same town.
  function enableCities(){
    if(mis)return;
    g.city={types:DISTRICTS,reason:(a,v)=>cities.can(L,a,v)};
  }
  function persist(){
    if(gone||!L||over||mis||!cities||L.S.t>=N)return;
    lastSaved=performance.now();
    save();
  }
  window.addEventListener("pagehide",persist);
  document.addEventListener("visibilitychange",persist);
  function openCity(a){
    if(!L.joined[a]||over)return;
    if(dlg.open)shut1();
    dock.disarm();dock.gone();
    if(card.hidden||g.at!==a)see(a);
    if(!small()&&street.at!==a)street.enter(a);
    town(true);
  }
  function buildDistrict(a,v){
    if(mis||!cities.start(L,a,v))return false;
    picture(true);did("district");sound.play("put");textAt=0;signs();
    if(!card.hidden)town(true);
    stage.pop(a,pic({k:"u",v}),"lv-up");
    say(`${$D(DISTRICTS[v].name)} under opførelse i ${$D(AREA[a])}.`);
    persist();return true;
  }
  function finishedDistrict(a,d,n){
    picture(true);joy(a);signs();dock.fresh();sound.play("done");
    const id=cities.town(a).order.length-1;
    const show=D.act("district:"+a+":"+id,"Se det","g-b");
    tell(`${$D(F.face([a,L.S.t],"glad"))}<span><b>${$D(esc(AREA[a]))} · Færdigt: ${$D(d.name)}</b> ${$D(show)}</span>`,5200,"gold");
    street.look(a,"district"+a+"."+d.key+n);
    if(!card.hidden)town(true);
  }
  const cityActions={
    cities:()=>{if(!mis)win("cities")},
    city:v=>openCity(+v),
    buildcity:(a,v)=>buildDistrict(+a,+v),
    cancelcity(v){if(!cities.cancel(+v))return;picture(true);town(true);signs();dock.fresh();persist()},
    district(id,index){
      const a=+id,order=cities.town(a).order,k=order[+index];
      if(!k)return;
      const n=order.slice(0,+index+1).filter(t=>t===k).length;
      if(!card.hidden)see(-1);
      const point=stage.map?.find?.("district"+a+"."+k+n);
      if(!point){stage.near(a,2.1);return}
      if(street.at!==a)street.enter(a);
      stage.lookAt(point[0],point[1]+.5,14);stage.map.glide?.(2);
    },
    impact(type,id){
      if(type==="town"){openCity(+id);return}
      if(!applyImpact(L,type,+id)){refill();return}
      shut1();sync();picture(true);text();dock.fresh();sound.play("put");
      tell(`${$D(D.tok("hat"))}<span>${type==="priority"?"Din politik for holdene er ændret.":"Bygfolkene har din ordre."}</span>`,3200);
      persist();
    }
  };

  const ACT={
    ...cityActions,
    visits(){
      if(over||!L||!stage.map?.locations)return;
      if(dock.armed)dock.disarm();
      crews();
      tour.prepare(stage.map,L.joined,street.at>=0?street.at:street.here);
      win("visits");
    },
    visitstep(d){if(winId==="visits"&&dlg.open){tour.step(+d);refill()}},
    visitview(v){if(winId==="visits"&&dlg.open){tour.view(+v);refill()}},
    visit(i){
      const stop=tour.stop(+i);
      if(!stop||winId!=="visits"||!dlg.open)return;
      shut1();if(!card.hidden)see(-1);
      street.inspect(stop,small()&&!lies());
    },
    assist(id){
      if(!mis?.run?.assist(id,L))return;
      shut1();sync();text();picture(true);dock.fresh();sound.play("put");
    },
    route(id){
      if(!mis?.run?.choose(id,L))return;
      mis.begun=true;mis.wait=paused=true;
      shut1();dock.shelf(mis.run.shelf);
      if(lies())app.classList.add("opn");
      dock.reveal('.g-card[data-v="'+mis.run.piece+'"]');
      text();pads();
    },
    planner(){if(!mis&&!over){if(dock.armed)dock.disarm();win("planner")}},
    planning(v){desk.filter(v);refill()},
    locate(v){shut1();if(g.at!==+v||card.hidden)see(+v)},
    dispatch(type,a,key){
      if(mis||over||!dlg.open||winId!=="planner")return;
      const job=dispatch(L,type,+a,key);
      if(job){
        desk.placed(+a);sync();text();picture(true);persist();
        if(type==="invite")did("join");else if(type==="dig")did("dig");
      }
      refill();
    },
    brief:()=>win(mis.end?"finish":"brief"),paper:()=>win("paper"),back:()=>win("finish"),start1:()=>shut1(),shut1:()=>shut1(),free:()=>free(),
    pause(){if(mis?.run&&(mis.end||mis.run.choice)){win(mis.end?"finish":"brief");return}if(mis&&mis.end){free();return}if(mis)mis.wait=false;paused=!paused;textAt=0;text();say(paused?"Uret står stille.":"Uret går.");did("clock")},speed(v){speed=+v;keep(SPEED,v);if(!(mis&&(mis.wait||mis.end||mis.run?.choice)))paused=false;text();say(`${$D(v)} gange.`);did("clock")},faster(){if(paused){if(mis){ACT.pause();return}paused=false;text();return}ACT.speed({1:2,2:4,4:1}[speed])},
    ages:()=>win("ages"),rank:()=>win("rank"),strength:()=>win("strength"),level:v=>strength(+v),denmark(w){if(!mis&&!over&&played(w)){denW=w;win("denmark")}},library(){win("library")},marks(){win("marks");did("marks")},aims(){win("aims");did("aims")},gifts:()=>win("gifts"),ask(w){did("aims");propose(w)},order:()=>accept(),other(){const y=offer;if(y)propose(y.who,[...y.not,y.x.id])},undo:()=>api.undo(),later:()=>dock.gone(),orders:()=>win("orders"),
    why(k){["money","crews","power","life","co2","heat"].includes(k)&&L.S.t<N?win(k):o.why(k)},
    raise(v){L.raise(+v);text();if(dlg.open)refill()},cancel(v){const x=L.orders.find(y=>y.id===+v);L.cancel(+v);sync();text();picture(true);if(dlg.open)refill();if(x)say("Taget af listen.")},
    town(v){see(+v);if(street.at<0&&!small()&&stage.map&&!stage.map.flat&&g.at>=0&&!stage.town(+v)[2])whole();did("lack")},go(v){if(!card.hidden)see(-1);street.enter(+v)},step(v){street.step(+v)},rise(){if(!card.hidden)see(-1);rise()},shut(){see(-1)},
    join(v){if(L.join(+v)){sync();town(true);text();picture();did("join");say(`${$D(AREA[+v])} er inviteret.`)}},
    dig(v){if(L.dig(+v)){sync();if(!card.hidden)town(true);text();picture();did("dig");say(`Et hold åbner skatten i ${$D(AREA[+v])}.`)}},
    gift(w){if(due<1)return;due--;dueAt=due>0?performance.now()+900:Infinity;L.gift(GIFTS[w]);const came=team.join(w);dlg.close();o.shut&&o.shut();sync();text();if(first&&street.at<0)descend(500);tell(`${$D(F.face(w,"glad"))}<span><b>${$D(D.GIVEN(w)[1])}.</b> ${came?$D(CAME[w]):$D(D.GIVEN(w)[2])}</span>`,came?5200:3600,"gold")},
    shelf(v){if(lies()){if(!card.hidden)see(-1);app.classList.add("opn")}dock.shelf(v);if(small()){card.hidden=true;whole();stage.mark(g.at);pads()}const c=dock.el.querySelector(".g-card:not(.off)");c?.focus({preventScroll:true})},
    mend(a,k){const x=L.mend(+a,k);if(x){sync();town(true);text();picture();say("Bestilt.")}},
    pace(a,v){cities.growth(L,+a,+v);sync();town(true);text()},
    learn(i){if(!L.study(+i))return;text();refill();did("learn");say(`Dine lærde lærer: ${$D(W.TECHS[TECH[+i][0]])}.`)},
    habit(v){L.habit=+v;text();refill()},
    lab(v=""){if(v)calls.open(v);did("lab");if(rung)hush();textAt=0;o.lab(v)},
    begin(){begin()},over(){finish()},...team.ACT,
    tip(v){if(v==="off"){tips=false;keep(TIPS,OFF);dock.gone()}else{const x=showing;did(shown);if(x&&v!=="no")api.act(x)}},sound(){if(!sound.on)o.sound()}};
  const api={night:x=>keep(NIGHT,x?1:0),
    act(v){const[n,...x]=v.split(":");if(over&&n in team.ACT)return;if(L||["begin","ages","strength","level"].includes(n))ACT[n](...x)},   // after the end the team rests, although a sign may still stand for a moment
    // the laboratory tells what was found there: the library gets ahead, each star of an experiment counts once in a game
    learned(id,n){
      if(!L||over||mis)return 0;calls.open(id);const k=calls.won(id,n);if(k){L.boost(k*SHARE);textAt=0}return k;
    },
    brings(k){const i=L?L.library.i:-1;return`Dit bibliotek kommer ${$D(["en tredjedel af en teknologi","to tredjedele af en teknologi","en hel teknologi"][k-1])} videre${i>=0?`: ${$D(W.TECHS[TECH[i][0]])}`:""}.`},
    ready:()=>!!L&&!over&&!dlg.open&&!(mis?.run&&(mis.end||mis.run.choice)),
    touch(i){if(pick>=0){if(i>=0)choose(i);return}if(!L||over)return;if(dock.armed){dock.tap(i);return}if(i>=0&&team.collect(i))return;see(i)},
    // a person of the team, or somebody in the street, was tapped on the map
    hero(id){if(ACT.who&&L&&!over&&!dlg.open&&pick<0){if(dock.armed)dock.disarm();team.hero(id)}},folk(x){if(L&&!over&&!dlg.open&&pick<0&&!dock.armed)team.folk(x)},skill:v=>team.skill(v),
    // the build bar asks: a piece is put on town a (-1: all towns)
    change(f,p,a){
      if(mis?.run&&(mis.end||mis.run.choice)){api.last=null;win(mis.end?"finish":"brief");return false}
      if(p?.k==="u"){api.last=null;return buildDistrict(a,p.v)}
      if(p?.k==="d"&&!mis){for(const i of ALL)if((a===i||a<0)&&L.joined[i])cities.town(i).pace=p.v}
      if(p&&p.k==="who"){api.last=null;return team.send(p.v,a)}const r=L.rev;let x=null;if(p&&p.k==="join")x=L.join(a);else x=L.change(f,p);api.last=x;if(!x&&L.rev===r)return false;sync();cheap="";picture();mapAt=performance.now();textAt=0;
      if(mis?.run&&a<0&&dock.armed)dock.disarm();
      return true;
    },
    last:null,placed(p){if(p.k==="who"||p.k==="u")return;const first=!gotit("mill")||p.k==="join"&&!gotit("join");if(p.k==="join")did("join");else{did("mill");did("money")}if(!card.hidden)town(true);if(first&&dock.armed)setTimeout(()=>dock.disarm(),600)},get first(){return first1()},soon:p=>first1()&&p.id==="k"+K.windmill,      // the first windmill is built with one tap
    
    undo(){const x=api.last;dock.gone();if(!x)return;const n=x.jobs.length;L.cancel(x.id);api.last=null;sync();cheap="";picture();text();say(x.jobs.length&&n?"Et hold arbejder der allerede, det bliver.":"Taget af listen.")},
    line(p,size){if(p.k==="u")return `${$D(DISTRICTS[p.v].cost)} arbejdspoint`;const t=L.S.t;if(p.k==="join"){const n=Math.max(0,L.room());return n?`plads til ${$D(n)}`:"ingen plads endnu"}if(p.k==="n")return B.say(p,-1,size)?W2(p,size):"ingen plads";if(p.k==="link")return`${$D([...L.P.link].filter(Boolean).length)} af ${$D(L.P.link.length)}`;
      const n=ALL.filter(a=>L.joined[a]&&L.P[p.k][a]===p.v).length;return n===L.count?"i alle byer":n?`${$P(n,"i # by|i # byer")}`:"i ingen by"},
    guests:()=>L.room()>0?ALL.filter(a=>L.canJoin(a)).length:0,
    tag(p,size){if(p.k!=="n")return"";const t=L.S.t,a=ALL.filter(a=>L.joined[a]).find(a=>E.unitOf(p.v,a,t)>0);if(a===undefined)return"";const c=L.tag(p.v,B.dose(p.v,size),a);return`<i class="lv-pr${c>L.money?" no":""}">${$D(eur(c))}</i>`},
    terms(p,a){if(p.k==="u"){const d=DISTRICTS[p.v];return `<span class="lv-tm">${$D(D.tok("hat"))}${$D(d.cost)} af ${$D(Math.floor(cities.labour))} arbejdspoint · ${$D(Math.ceil(d.time*SEC))} s ved 1×</span>`}if(p.k==="who")return a>=0?`<span class="lv-tm">Fremme i ${$D(team.when(p.v,a))}</span>`:"";if(p.k==="d")return"";const I=L.crews.filter(c=>c.state==="idle"),c=a>=0&&I.length?I.slice().sort((x,y)=>far(x.at,a)-far(y.at,a))[0]:null;return`<span class="lv-tm">${$D(D.tok("hat"))}${$D(Math.ceil(L.years(p,a)*SEC))} s ved 1×${$D(quick(p))}${c?(c.at===a?", holdet her er ledigt":`, et hold kommer fra ${$D(AREA[c.at])}`):(I.length?"":", når et hold er ledigt")}</span>`},
    told(p){if(p?.k==="u")return "Kommunens team er gået i gang. Tryk på byen for at følge byggeriet.";if(p&&p.k==="who")return`Fremme i ${$D(team.there(p.v))}.`;const x=api.last;if(!x)return"Dine byer gør sådan fra nu af.";const j=x.jobs.every(j=>j.state==="wait")&&x.jobs.find(j=>j.poor&&!j.dear);if(j)return`Holdet går i gang, så snart statskassen rummer ${$D(eur(j.cost))}.`;const s=D.state(x,now());return `${(s[0].toUpperCase())+(s.slice(1))}.`},
    signs:()=>L?signs():stage.below(null),pads,whole:()=>{if(!card.hidden)see(-1);rise()},get here(){return street.at},rise(p){if(p&&p.k==="who"){street.leave();stage.home()}else if(street.at>=0)rise()},
    key(e){
      if(dlg.open)return false;const k=e.key,f=document.activeElement;if(k===" "&&!(f&&f.matches(":focus-visible")&&f.closest(".g-app"))){e.preventDefault();if(L)ACT.pause();return true}
      if(L&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if("124".includes(k)&&k.length===1){ACT.speed(k);return true}if(k.toLowerCase()==="v"&&stage.map?.locations){ACT.visits();return true}if(k.toLowerCase()==="b"&&!mis){ACT.planner();return}if(k.toLowerCase()==="c"&&!mis){win("cities");return true}if(k==="l"||k==="L"){win("library");return true}if(k==="p"||k==="P"){ACT.pause();return true}}
      if(k==="Escape"){if(dock.armed)dock.DO.unarm();else if(!card.hidden&&pick<0)see(-1);else if(street.at>=0)rise();return true}return false;
    },
    stop(){visitBtn.remove();button.remove();persist();window.removeEventListener("pagehide",persist);document.removeEventListener("visibilitychange",persist);g.city=null;gone=true;stage.season(-1);sound.quiet();room.disconnect();dlg.removeEventListener("close",closed);scene(false);dock.el.removeEventListener("click",flip,true);cancelAnimationFrame(raf);clearTimeout(till);clearTimeout(ceremony.t);if(worker&&worker!=="page")worker.terminate();stage.map?.crews?.(null);street.leave();troupe.hide();clearTimeout(falls);o.dark(lamp);stage.map?.realm?.(null);dock.hide();dock.tab="power";stage.below(null);stage.mark(-1);g.join=g.guest=g.walk=g.calls=null;team.end();all.remove();app.classList.remove("live","lie","opn","pick","paused","mis","coast-run","qsc");app.style.removeProperty("--lw");removeEventListener("pointerup",up);removeEventListener("pointercancel",up);app.removeEventListener("pointerdown",down,true)},
    open,paint:()=>repaint(true),get L(){return L},get over(){return over},get mission(){return mis?mis.x.id:""},rows,get paused(){return paused},set paused(x){paused=x}};
  const quick=p=>{const a=ALL.find(a=>L.land[a]&&helps(a,p,KINDS));return a===undefined?"":` ${D.gem(a)}`};
  const W2=(p,size)=>api.amount(p,size);api.amount=(p,size)=>sizeOf(p.v,B.dose(p.v,size),true);          // the size without "of heat" or "of straw a year" (fmt.js)
  const down=()=>{pressed=true},up=()=>{pressed=false};app.addEventListener("pointerdown",down,true);addEventListener("pointerup",up);addEventListener("pointercancel",up);
  return api;
}
/* made by a program from /assets/js/game/play.js, sha256 edfa8ff106aeb777 */
