// The game by the clock on the page: runs the years, moves the crews on the map, fills the bars and windows (hud.js) and takes what the player does. The rules stand in live.js, the engine in engine.js.
import * as E from "./engine.js";
import * as B from "./pieces.js";
import * as W from "./names.js";
import * as F from "./cast.js";
import * as D from "./hud.js";
import * as M from "./marks.js";
import * as C from "./code.js";
import {createLive,near,far,joinedAt,years,TOWNS} from "./live.js";
import {past,start} from "./begin.js";
import {check,count,limit,life,ROLES} from "./goals.js";
import {facts} from "./medals.js";
import {NEWS,war} from "./news.js";
import {look} from "./look.js";
import {pic} from "./dock.js";
import {star} from "./faces.js";
import {ic} from "./icons.js";
import {esc,eur,mt,pct,sig,sum} from "./fmt.js";
import {g,A,N,K,ALL,AREA,AGES,TECH,era} from "./state.js";
const SEC=6,SLOW=.25,SPEED="game1-speed",TIPS="game1-live",END=9;           // seconds for a year at normal speed; how much slower while a piece is in the hand
const make=(cls,html="",tag="div")=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e},put=(e,x)=>{if(e&&e.textContent!==x)e.textContent=x},html=(e,x)=>{if(e.dataset.h!==x){e.dataset.h=x;e.innerHTML=x;return true}return false};
const get=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}},keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
// o: app, stage, dock, small, calm, say, show, shut, dlg, chart, save, medals, finish, signs of the page (ui.js)
export function createPlay(o){
  const{app,stage,dock,small,calm,say,dlg}=o,all=make("lv-all"),top=make("lv-top",D.bar(),"header"),side=make("lv-side",'<div class="lv-al"></div><div class="lv lv-or"></div>'),card=make("lv lv-card","","section"),tools=make("lv-tools"),note=make("lv lv-note"),cer=make("lv-cer"),cue=make("g-cue");
  top.setAttribute("aria-label","State of the game");card.setAttribute("aria-label","Town");card.hidden=note.hidden=cer.hidden=cue.hidden=true;cue.setAttribute("aria-hidden","true");all.append(top,side,card,tools,note,cer,cue);app.append(all);app.classList.add("live");
  const T=n=>top.querySelector(`[data-k="${n}"]`),alerts=side.firstChild,list=side.lastChild;
  let L=null,m=null,marks={},spots={},rival={},speed=+get(SPEED,1)||1,paused=false,pick=-1,raf=0,last=0,textAt=0,mapAt=0,slowAt=0,cheap="",deep="",drawn=-1,seenRev=-1,age=0,over=false,late=null,pressed=false,winId="",mendOf="",mendIs=null,dear=-1,tip=+get(TIPS,0)||0,tipAt=0,news=-1,worker=null,gone=false;
  // ---------- the state for the rest of the page: what is planned and what stands (state.js)
  function sync(){if(L.rev===seenRev&&g.S===L.S)return false;seenRev=L.rev;g.S=L.S;g.P=L.P;g.R=L.all;g.last=L.all.last;return true}
  const now=()=>L.year,running=()=>!!L&&!over&&!paused&&!dlg.open&&stage.map;
  const no=a=>L.joined[a]?"This town belongs to your Denmark already.":L.orders.some(o=>o.p.k==="join"&&o.jobs.some(j=>j.a===a))?"A crew is on its way there.":L.room()<=0?L.count+L.orders.filter(o=>o.p.k==="join").length>=A?"All towns belong to your Denmark.":`Your Denmark has room for ${TOWNS[age]} towns in this age. The next age brings more.`:L.canJoin(a)?"":"It is not beside one of your towns.";
  // ---------- the start: the first town is chosen on the map
  function open(x){                                                       // x: {from} a new game, or {save: a game that was left}
    m={home:8,from:x.from||0,id:Date.now()%1e9};app.dataset.phase=g.phase="live";F.load("team","teams","mayor0s","stand");stage.home();dock.gone();
    if(x.save)return again(x.save);if(m.from){const s=begin();whole(true);return s}
    pick=8;g.S=start(m).S;app.classList.add("pick");stage.show({s:g.S,t:0,R:null},0);html(tools,"");choose(8);stage.live().then(()=>{if(pick>=0)choose(pick)});requestAnimationFrame(loop);
  }
  function choose(a){
    pick=a;const J=new Uint8Array(A);for(const b of joinedAt(a))J[b]=1;html(card,D.first(a));card.hidden=false;stage.map?.realm?.(J);stage.mark(a);stage.names(ALL.map(b=>({out:!J[b],say:`${AREA[b]}${b===a?", your first town":J[b]?", beside your first town":""}`})));stage.below(null);pads();say(`${AREA[a]}. Your Denmark begins here and in ${joinedAt(a).slice(1).map(b=>AREA[b]).join(" and ")}.`);
  }
  function begin(save){
    m.home=pick>=0?pick:m.home;pick=-1;app.classList.remove("pick");card.hidden=true;stage.mark(-1);const st=start(m);if(!save&&m.from){for(const t of past(m.from).T)g.turns.push(t),g.said.push(-1)}
    if(!save&&m.from){let s=E.start(0);for(const t of g.turns){s=E.step(s,C.decodeTurn(s,t));log(s)}}
    create(save?save.S:st.S,save);
  }
  const log=s=>{g.power.push(s.last.power);g.gas.push(s.last.co2);g.stars.push(check(s,g.path));g.facts.push(facts(s,g.path,false))};
  function create(S,v){
    L=createLive({S,home:m.home,towns:v?v.towns:null,marks:v?v.marks:0,library:v?v.library:null,waiting:v?v.waiting:[],habit:v&&v.habit!==undefined?v.habit:1,age:era,on:hear});for(const k of M.old(L.S,L.joined))if(marks[k]===undefined)marks[k]=0;for(const k of M.KEYS.filter(k=>marks[k]>0&&spots[k]===undefined).sort((a,b)=>marks[a]-marks[b]))spots[k]=M.spot(spots,L.joined,m.home);
    g.join=L.joined;g.guest=no;age=era(L.S.t,L.now.last.known);g.at=-1;for(const w of ROLES)rival[w]={log:[],marks:{},told:{},on:false,was:v&&v.foes&&v.foes[w]||null};ask();sync();dock.shelf("people");dock.fresh();frameAll(false);realm(true);repaint(true);if(!raf)raf=requestAnimationFrame(loop);tipAt=performance.now()+900;
    const mine=L;stage.live().then(x=>{if(!x||gone||L!==mine||x.flat)return;realm(true);frameAll(true);repaint(true)});              // the 3D map can come later than the game
    say(`${year()}. The clock runs.`);
  }
  function again(k){                                                      // a game that was left goes on from the beginning of its decade
    const x=k.l;m={home:x.home,from:x.from,id:x.id};marks=x.marks||{};spots=x.spots||{};let s=E.start(0);for(const t of C.split(k.g).turns){g.turns.push(t);g.said.push(-1);s=E.step(s,C.decodeTurn(s,t));log(s)}
    app.classList.remove("pick");create(s,{...x.save,habit:x.habit,foes:x.foes});paused=true;repaint(true);tell(`${D.tok("book")}<span><b>Welcome back to ${year()}.</b> The clock stands still. Press the button, or the space bar, when you are ready.</span>`,9000);
  }
  const year=()=>Math.floor(Math.min(2049,now())+1e-6);
  // ---------- the clock
  function loop(t){
    if(gone)return;raf=requestAnimationFrame(loop);const dt=Math.min(.1,Math.max(0,t-last)/1000);last=t;if(!L||over)return;
    if(running()){L.tick(dt*speed*(dock.busy||dock.armed||!card.hidden?SLOW:1)/SEC,1);if(over)return}
    if(sync()){textAt=0;mapAt=Math.min(mapAt,t-900)}
    if(!calm()||t-slowAt>900){slowAt=t;crews();stones()}if(t-textAt>240){textAt=t;text()}if(t-mapAt>1200){mapAt=t;picture()}if(tip<END&&t>tipAt)hint(t);
  }
  const ROAD=(a,b)=>{const r=Math.min(L.S.r[a],L.S.r[b]);return r>=2?2:r};
  function crews(){if(!stage.map?.crews)return;const Y=now();stage.map.crews(L.crews.map(c=>({id:c.id,a:c.from,b:c.state==="go"?c.to:c.at,f:c.state==="go"?Math.min(1,(Y-c.t0)/Math.max(1e-6,c.t1-c.t0)):1,state:c.state==="wait"?"idle":c.state,kind:c.state==="go"?ROAD(c.from,c.to):0})))}
  // gold for a landmark that the player reached first, silver when an adviser was there before
  const early=(w,k)=>{const r=rival[w],y=r.marks[k]??r.was?.marks?.[k];return y>0&&y<marks[k]-1e-9};
  function stones(){if(stage.map?.marks)stage.map.marks(Object.keys(spots).map(k=>({a:spots[k],k,first:!ROLES.some(w=>early(w,k))})))}
  const realm=x=>{if(stage.map?.realm)stage.map.realm(L.joined,x)};
  // the towns and plants on the map are drawn again only when something that one can see has changed
  const seen=v=>JSON.stringify([v.t,v.links,v.store,v.areas.map(a=>[a.age,a.k,a.rail,a.cars,a.net,Math.round(a.light*4),Math.round(a.hearth*4),a.stack>0])]);
  function picture(force){
    if(!stage.map)return;const D1=L.works.filter(x=>x.job.state==="done").length,k=[L.S.t,L.rev,D1,Math.floor(L.y/2.5)].join();if(k===cheap&&!force)return;cheap=k;const b=L.today(),x=L.orders.length?L.all:null,d=seen(look(b,b.t-1,b.last))+(x?seen(look({...x,clock:b.clock},b.t-1,x.last)):"");if(d===deep&&!force)return;deep=d;stage.today(b,x,b.t-1,force?0:.9);
  }
  // ---------- the bars
  const share=R=>{let need=0,miss=0;for(const x of R.grid)if(x.L.some(a=>L.joined[a])){need+=x.need;miss+=x.miss}return[need,need>0?1-miss/need:1]};
  function text(){
    const R=L.all.last,Y=now(),f=L.y/10,[need,cover]=share(R),idle=L.crews.filter(c=>c.state==="idle").length,deg=L.S.deg+(L.all.deg-L.S.deg)*f,w=life(L.all),l=limit(L.S.t,g.path),bad=(k,x)=>T(k).parentNode.classList.toggle("bad",!!x);
    put(T("year"),String(year()));put(T("age"),AGES[age]);top.style.setProperty("--p",f.toFixed(3));put(T("money"),eur(Math.max(0,L.money)));bad("money",R.short>1e-6||L.orders.some(o=>o.jobs.some(j=>j.poor)));put(T("crews"),`${idle} of ${L.crews.length}`);put(T("power"),need>1e-9?pct(cover,cover>.995&&cover<.9995?1:0):"none");bad("power",need>1e-9&&cover<.995);
    put(T("co2"),mt(R.co2.net)+" Mt");bad("co2",R.co2.net>Math.max(0,l)*1.004+.02);put(T("heat"),(deg<.1?deg.toFixed(3):deg.toFixed(2))+" °C");bad("heat",deg>1.5);put(T("life"),pct(w,w>.995&&w<1.005?0:1));bad("life",w<.99-1e-9);
    for(const b of top.querySelectorAll('[data-v^="speed:"]'))b.setAttribute("aria-pressed",!paused&&b.dataset.v==="speed:"+speed);app.classList.toggle("paused",paused);const pz=top.querySelector(".pz"),is=paused?"play":"pause";if(pz.dataset.i!==is){pz.dataset.i=is;pz.innerHTML=ic(is,20);pz.setAttribute("aria-label",pz.title=paused?"Let the clock run (space bar)":"Stop the clock (space bar)")}put(top.querySelector(".cyc"),speed+"×");
    top.querySelector(".lv-age .lv-em").style.setProperty("--i",age);html(top.querySelector(".lv-rk"),D.ranks(rows()));
    // the crews and their orders
    const O=L.orders,free=!O.length;html(list,`<h2>${free?"No orders":O.length===1?"One order":`${O.length} orders`}${D.act("why:crews",D.tok("hat"),"lv-hb1","What your crews do")}</h2>${free?`<p>${L.habit?"Crews without orders mend what your towns lack.":"Your crews rest."}</p>`:D.orders(O,innerHeight>820?5:3)}`);
    for(const e of all.querySelectorAll("[data-o]")){const x=O.find(o=>o.id===+e.dataset.o);if(!x)continue;put(e.querySelector("[data-s]"),`${D.where(x)}: ${D.state(x,Y)}`);e.querySelector(".lv-p i").style.width=(100*D.part(x,Y)).toFixed(0)+"%"}
    if(dlg.open)for(const e of dlg.querySelectorAll("[data-o]")){const x=O.find(o=>o.id===+e.dataset.o);if(x){put(e.querySelector("[data-s]"),`${D.where(x)}: ${D.state(x,Y)}`);e.querySelector(".lv-p i").style.width=(100*D.part(x,Y)).toFixed(0)+"%"}}
    const bell=L.lacks();html(alerts,bell.slice(0,small()?4:6).map(x=>D.act("town:"+x.a,`${F.face([x.a,L.S.t],"sad")}${need1(x.kind)}`,"lv-a1",`${AREA[x.a]}: not enough ${W.NEED[x.kind]}`)).join("")+(bell.length>(small()?4:6)?`<span>+${bell.length-(small()?4:6)}</span>`:""));
    const lib=L.library,can=L.choices().length,won=M.KEYS.filter(k=>marks[k]>0).length;html(tools,`${D.act("library",`${D.tok("book")}<i class="lv-ring"></i><span>Library</span>`,"lv-tb"+(lib.i<0&&can?" call":""),lib.i<0?can?"Library: choose what to learn":"Library":`Library: ${W.TECHS[TECH[lib.i][0]]}`)}${D.act("marks",`${D.tok("laurel")}<b>${won}</b><span>Landmarks</span>`,"lv-tb",`Landmarks: ${won} of 14`)}`);tools.style.setProperty("--p",lib.i<0?0:lib.p.toFixed(3));
    if(drawn!==seenRev||Y-late>.5){drawn=seenRev;late=Y;signs(bell);if(!pressed)dock.draw()}bar2(bell);if(!card.hidden)town();foes();what(Y);
  }
  const need1=k=>`<i class="lv-n1">${k==="light"?D.tok("bolt"):pic({k:{heat:"h",boil:"w",work:"w",travel:"r"}[k]||"h",v:{heat:1,boil:1,work:1,travel:1}[k]||1})}</i>`;
  const bar2=bell=>{const S=new Set(bell.map(x=>x.a)),c=L.now.clock;stage.names(ALL.map(a=>{const y=Math.floor(L.S.clock[a]+(c[a]-L.S.clock[a])*L.y/10);return{stop:S.has(a),out:!L.joined[a],say:L.joined[a]?`${AREA[a]}: lives like Denmark in ${y}${S.has(a)?", it lacks something":""}`:`${AREA[a]}: not a part of your Denmark yet`}}))};
  // below the names: what is being built there, a mayor who misses something, and a flag where a town can be invited
  function signs(bell=L.lacks()){
    if(!L){stage.below(null);return}const sad=new Set(bell.map(x=>x.a)),W1=new Map;for(const o of L.orders)for(const j of o.jobs)if(j.state==="work"||j.state==="go"){if(!W1.has(j.a))W1.set(j.a,[]);W1.get(j.a).push(j)}
    stage.below(ALL.map(a=>{const w=W1.get(a)||[],n=small()?2:3;return!L.joined[a]?w.length?`<i class="lv-fl go">${D.tok("flag")}</i>`:no(a)?"":`<i class="lv-fl">${D.tok("flag")}</i>`:(sad.has(a)&&!w.length?`<i class="g-may halt">${F.face([a,L.S.t],"sad")}</i>`:"")+(w.length?`<i class="g-bs">${w.slice(0,n).map(j=>`<i class="g-pp">${pic(j.p)}</i>`).join("")}${w.length>n?`<b>+${w.length-n}</b>`:""}</i>`:"")}));
  }
  // ---------- the points: the player and the three agents
  function ask(){                                                         // the agents play ahead of the player, two decades at most
    const t=()=>L.S.t-m.from;for(const w of ROLES){const r=rival[w];if(r.on||r.log.length>=Math.min(N-m.from,t()+2))continue;r.on=true;send({who:w,home:m.home,from:m.from,id:m.id})}
  }
  const got=(w,x)=>{if(gone||!L)return;const r=rival[w];r.on=false;if(!x)return;r.log.push(x);r.marks=x.marks;ask();if(over)last1()};
  function send(q){
    if(worker===null)try{worker=new Worker(new URL("./rivals-worker.js",import.meta.url),{type:"module"});worker.onmessage=e=>{if(e.data.id===m.id)got(e.data.who,e.data.out)};worker.onerror=()=>{const w=worker;worker="page";w.terminate?.();for(const r of ROLES)if(rival[r]){rival[r].on=false;rival[r].log=[]}ask()}}catch(e){worker="page"}
    if(worker!=="page"){worker.postMessage(q);return}here.push(q);if(here.length===1)alone();
  }
  const here=[];async function alone(){const{live}=await import("./rivals.js");while(here.length&&!gone){const q=here[0],f=live(q);let r;for(;;){const s=[g.S,g.P,g.R,g.last];r=f.next();[g.S,g.P,g.R,g.last]=s;if(r.done||gone)break;await new Promise(ok=>setTimeout(ok,0))}here.shift();got(q.who,r.value)}}
  function rows(){
    const Y=now()+1e-6,t=L.S.t-m.from,seen=x=>Object.fromEntries(Object.entries(x).filter(([,y])=>y>0&&y<=Y)),every={me:seen(marks)},at=w=>{const r=rival[w];return r.was&&r.log.length<t?r.was:{...r.log[Math.min(t,r.log.length)-1],marks:r.marks}};for(const w of ROLES)every[w]=seen(at(w).marks);
    const own=sum(g.stars.slice(m.from).map(count)),row=(k,stars,deg)=>{const pts=M.points(stars,every[k],Object.keys(every).filter(x=>x!==k).map(x=>every[x]));return{k,stars,pts,marks:(pts-stars)/M.POINTS,deg}};
    return[row("me",own,L.S.t?L.S.deg:undefined),...ROLES.map(w=>{const x=at(w);return row(w,x.stars||0,x.deg)})].sort((p,q)=>q.pts-p.pts||(p.deg??0)-(q.deg??0));
  }
  function foes(){                                                        // an agent reaches a landmark that is still open
    const Y=now();for(const w of ROLES){const r=rival[w];for(const k in r.marks){if(r.told[k])continue;const y=r.marks[k];if(y>Y)continue;r.told[k]=1;if(y>0&&Y-y<1.5&&marks[k]===undefined&&ROLES.every(v=>v===w||!(rival[v].marks[k]<y)))tell(`${F.face(w,"glad")}<span><b>${D.NAME[w]}: ${M.MARKS.find(x=>x[0]===k)[2]}.</b> The points for it are gone, a crew can still be yours.</span>`,3600)}}
  }
  // ---------- what happens: words in one place, one after the other
  const line=[];let till=0;function tell(x,ms=3400,cls=""){if(line.length>3)line.splice(0,line.length-3);line.push([x,ms,cls]);if(!till)next1()}
  function next1(){clearTimeout(till);till=0;const x=line.shift();if(!x||gone){note.hidden=true;return}note.className="lv lv-note "+x[2];note.innerHTML=x[0];note.hidden=false;say(note.textContent);till=setTimeout(next1,line.length>1?Math.min(2300,x[1]):x[1])}
  const sub=i=>esc(W.TECHS[TECH[i][0]]).replace(/^(?!Power-|CO)./,c=>c.toUpperCase());
  function hear(e,d){
    if(!L)return;
    if(e==="done"){stage.pop(d.j.a,ic("check",15),"");reach(null)}
    else if(e==="join"){tell(`${F.face([d.a,L.S.t],"glad")}<span><b>${esc(AREA[d.a])} joins your Denmark.</b> Its people pay into the treasury, and its crew builds with you.</span>`,3600);realm(false);if(!stage.map?.strayed)frameAll();reach(null)}
    else if(e==="begin"&&d.j.p.k==="join"){const J=L.joined.slice();J[d.j.a]=1;stage.map?.prepare?.(J)}
    else if(e==="known"){tell(`${pic(B.sign(d.i))}<span><b>${sub(d.i)}: learnt.</b> Your crews can use it now.</span>`,3600);dock.fresh()}
    else if(e==="held")tell(`${pic(B.sign(d.i))}<span><b>${sub(d.i)}: learnt.</b> It can be used from ${1860+10*L.S.t} on.</span>`,3400);
    else if(e==="common")tell(`${pic(B.sign(d.i))}<span><b>${sub(d.i)}.</b> Everybody has it now.</span>`,3000);
    else if(e==="turn")turn(d);
  }
  function reach(R){                                                      // landmarks that stand now
    for(const k of M.reached(M.facts(L.S,L.joined,R?null:L.stand(),R),marks)){
      const Y=marks[k]=+now().toFixed(1),at=spots[k]=M.spot(spots,L.joined,m.home),x=M.MARKS.find(y=>y[0]===k),was=ROLES.filter(w=>rival[w].marks[k]>0&&rival[w].marks[k]<Y).sort((p,q)=>rival[p].marks[k]-rival[q].marks[k])[0],n=L.crews.length;L.hire();const more=L.crews.length>n;
      tell(`${D.tok("laurel","big")}<span><b>Landmark: ${x[2]}.</b> ${was?`The ${was} was there in ${Math.floor(rival[was].marks[k])}${more?", but one more crew is yours":""}.`:`You are the first: ${M.POINTS} points${more?" and one more crew":""}.`} It stands beside ${AREA[at]} now.</span>`,5200,"gold");
    }
  }
  function turn(d){
    const t=d.S.t-1,c=check(d.S,g.path);g.turns.push(d.text);g.said.push(-1);log(d.S);g.S=d.S;o.medals();reach(d.S.last);
    tell(`<span class="st"><b>The ${1850+10*t}s</b>${ROLES.map(w=>`<i class="${c[w]?"on":""}">${F.face(w,c[w]?"glad":"sad")}${star(c[w])}</i>`).join("")}</span>`,3600,"stars");for(const k of g.fresh)tell(o.medal(k),3800,"gold");
    if(d.end){over=true;save();last1();return}const w=war(d.S.t);if(w)tell(`${D.tok("cloud")}<span>${esc(w)}</span>`,5600);
    news=-1;save();ask();dock.fresh();
  }
  const save=()=>{const t=L.S.t-m.from,foes={};for(const w of ROLES){const r=rival[w],x=r.log[t-1];foes[w]=x?{stars:x.stars,deg:x.deg,marks:Object.fromEntries(Object.entries(r.marks).filter(([,y])=>y<=1850+10*L.S.t))}:r.was}o.save({home:m.home,from:m.from,id:m.id,marks,spots,habit:L.habit,save:L.save(),foes})};
  function what(Y){                                                       // in the middle of the years: what really happened then; and a new age
    const x=era(L.S.t,L.now.last.known);if(x>age){age=x;ceremony();dock.fresh()}
    const R=L.now.last;if(dear!==L.S.t&&R.f<.97&&L.y>1&&!till){dear=L.S.t;tell(`${F.face("treasurer","sad")}<span><b>Too dear.</b> Energy costs ${eur(R.short)} more in these ten years than the towns can pay, so everybody gets only ${pct(R.f)} of what they need. Look for cheaper ways.</span>`,6200)}
    if(news!==L.S.t&&L.y>4.2&&!till){news=L.S.t;const n=NEWS[L.S.t]&&NEWS[L.S.t][0];if(n)tell(`<span>${esc(n[0])} <a href="${n[1]}" target="_blank" rel="noopener">Source</a></span>`,5200,"news")}
  }
  function ceremony(){
    const n=TOWNS[age],was=TOWNS[age-1];cer.innerHTML=`${D.emblem(age)}<div class="lv"><b>${AGES[age]}</b><span>${n>was?`A new age. Your Denmark can now have ${n===A?"all 13":n} towns.`:"A new age begins."}</span></div>`;cer.hidden=false;cer.classList.remove("on");void cer.offsetWidth;cer.classList.add("on");clearTimeout(ceremony.t);ceremony.t=setTimeout(()=>{cer.hidden=true},4300);say(`A new age: ${AGES[age]}.`);
  }
  // ---------- the card of a town
  function town(force){
    const a=g.at;if(a<0)return;const key=a+","+seenRev;if(mendOf!==key||force){mendOf=key;mendIs=L.joined[a]?L.mends(a):null}
    const h=D.town(a,L,{lack:mendIs,no:no(a)});if(card.dataset.h===h)return;const f=card.contains(document.activeElement)?document.activeElement.dataset.f:null,y=card.querySelector(".bd")?.scrollTop||0;html(card,h);const b=card.querySelector(".bd");if(b)b.scrollTop=y;if(f)(card.querySelector(`[data-f="${f}"]`)||card.querySelector('[data-f="head"]'))?.focus({preventScroll:true});
  }
  function see(a){                                                        // a = -1: the card goes away
    if(a===g.at&&!card.hidden)a=-1;const was=g.at;g.at=a;stage.mark(a);if(a<0){card.hidden=true;if(was>=0){if(small())whole();pads();dock.fresh()}return}
    if(small()){dock.gone();dock.disarm()}town(true);card.hidden=false;const b=card.querySelector(".bd");if(b)b.scrollTop=0;pads();if(small()&&stage.map?.visit)stage.near(a,2.1);dock.fresh();say(card.querySelector(".hd").textContent);
  }
  // ---------- windows. The clock stands still while one is open
  const LOW={library:()=>D.library(L),marks:()=>D.landmarks({mine:marks,spots,others:Object.fromEntries(ROLES.map(w=>[w,rival[w].marks])),facts:M.facts(L.S,L.joined,L.stand(),L.all.last),year:now()}),rank:()=>D.ranking(rows(),over),ages:()=>D.ages(age),orders:()=>why("crews"),crews:()=>why("crews"),money:()=>why("money"),power:()=>why("power")};
  function why(k){const R=L.all.last,[need,cover]=share(R),purse=R.purse*L.own;return D.why[k](L,{money:L.money,flow:L.flow,purse,short:R.short,f:R.f,runs:Math.max(0,purse-10*L.flow),need,cover,list:L.orders.length?`<h3>Orders</h3>${D.orders(L.orders,99)}`:""})}
  function win(k){winId=k;o.show(LOW[k](),"lv"+(["library","marks"].includes(k)?" wide":""));if(k==="power")o.chart("power",dlg.querySelector(".g-chs"));if(k==="rank")for(const e of dlg.querySelectorAll(".lv-ra .lv-p i"))e.style.transition="none"}
  function refill(){                                                      // the open window after a choice in it: the same place, the same focus
    if(!dlg.open)return;const b=dlg.querySelector(".g-dc"),y=b.scrollTop,f=b.contains(document.activeElement)?document.activeElement.dataset.f:null;b.innerHTML=LOW[winId]();b.scrollTop=y;(b.querySelector(`[data-f="${f}"]`)||b.querySelector('[data-f="head"]'))?.focus({preventScroll:true});
  }
  // ---------- the first steps: the foreman says what comes next, one thing at a time
  const STEPS=[
    ()=>L.room()>0&&ALL.some(a=>!no(a))?{text:"Welcome, I am the foreman. Two more towns can join you now. Drag the flag to a town that lights up, or tap a town with a flag.",ring:'.g-card[data-v="join"]'}:null,
    ()=>(L.library.i<0||L.library.auto)&&L.choices().length?{text:"In the library your scholars learn one thing after the other. Choose what comes first.",ring:'.lv-tb[data-v="library"]'}:null,
    ()=>L.S.t||L.y>1?{text:"When a town lacks something, its mayor looks at you from the side. Tap the face, and the card says what helps. Or let the crews find a way by themselves.",ring:".lv-a1",on:"Got it"}:null,
    ()=>L.S.t||L.y>3?{text:"Money comes in year by year. Drag what you want to build onto a town, and a crew goes there as soon as there is money for it.",ring:'.lv-m[data-v="why:money"]',on:"Got it"}:null,
    ()=>L.S.t>=1?{text:`There are 14 landmarks. Be there before the three advisers: each is worth ${M.POINTS} points and a new crew.`,ring:'.lv-tb[data-v="marks"]',on:"Got it"}:null,
    ()=>L.S.t>=1&&L.y>2?{text:"Too slow, or too fast? Here is the clock. The space bar stops it.",ring:".lv-spd",on:"Thank you"}:null];
  let shown=-1;
  function hint(t){
    tipAt=t+1500;if(tip>=STEPS.length){tip=END;keep(TIPS,END);return}if(!running()||dock.armed||dock.busy||small()&&!card.hidden){if(shown>=0){shown=-1;cue.hidden=true}return}
    const x=STEPS[tip]();if(!x)return;if(shown!==tip){shown=tip;dock.words(`${F.face("foreman","calm")}<b>Foreman</b><span class="am">${x.text}</span><span class="r">${x.on?`<button type="button" class="g-b" data-do="lv" data-v="tip:on" data-f="tipon">${x.on}</button>`:""}<button type="button" class="g-lnk" data-do="lv" data-v="tip:off" data-f="tipoff">No more tips</button></span>`,0,()=>{shown=-1;cue.hidden=true;tipAt=performance.now()+6000});F.speak(app.querySelector(".g-bub .g-fg"),2400);say("Foreman: "+x.text)}point(x.ring);tipAt=t+300;
  }
  function point(s){const e=[...app.querySelectorAll(s)].find(x=>x.getBoundingClientRect().width>4);cue.hidden=!e;if(!e)return;const r=e.getBoundingClientRect(),b=app.getBoundingClientRect(),c=5;cue.style.cssText=`left:${Math.round(r.left-b.left-c)}px;top:${Math.round(r.top-b.top-c)}px;width:${Math.round(r.width+2*c)}px;height:${Math.round(r.height+2*c)}px;border-radius:16px`}
  const did=n=>{if(tip!==n)return;tip++;keep(TIPS,tip);tipAt=performance.now()+4000;if(shown===n)dock.gone()};
  // ---------- the end
  function last1(){
    if(ROLES.some(w=>rival[w].log.length<N-m.from)){if(!dlg.open||winId!=="wait"){winId="wait";o.show('<h2 tabindex="-1" data-f="head">2050</h2><p>The three advisers play their last years.</p>',"lv")}return}
    g.race={from:m.from};for(const w of ROLES){let s=start(m).S,was=s;const T=[],logs=[];let n=0;for(const x of rival[w].log){was=s;s=E.step(s,C.decodeTurn(s,x.text));T.push(x.text);logs.push([x.deg,x.wel,x.stars-n]);n=x.stars}g.race[w]={S:s,was,T,log:logs,on:false}}
    g.rank=rows();o.medals();win("rank");F.load("team","stand");
  }
  // ---------- the camera and the free part of the map
  const frameAll=(now=false)=>{const S=new Set(ALL.filter(a=>L.joined[a]));if(S.size<A)for(const a of [...S])for(const b of near(a))S.add(b);stage.frame([...S],now)},whole=now=>L&&L.count<A?frameAll(now):stage.home();
  function pads(soft){
    const w=app.clientWidth,h=app.clientHeight;
    if(small()){const t=top.offsetHeight+14;stage.pad({l:0,r:0,t:pick>=0?66:t,b:!card.hidden?card.offsetHeight+8:pick>=0?210:168},soft===true)}
    else{const up=h>w&&!card.hidden;stage.pad({l:w>1100&&pick<0?262:10,r:card.hidden||up?10:card.offsetWidth+22,t:up&&pick>=0?card.offsetTop+card.offsetHeight+10:top.offsetHeight+22,b:pick>=0?24:dock.el.offsetHeight+22},soft===true)}
  }
  function repaint(all){picture(true);textAt=0;text();pads();if(all){crews();stones()}}
  // ---------- what the buttons do
  const ACT={
    pause(){paused=!paused;textAt=0;text();say(paused?"The clock stands still.":"The clock runs.");did(5)},speed(v){speed=+v;keep(SPEED,v);paused=false;text();say(`${v} times.`);did(5)},faster(){if(paused){paused=false;text();return}ACT.speed({1:2,2:4,4:1}[speed])},
    ages:()=>win("ages"),rank:()=>win("rank"),library(){win("library")},marks(){win("marks");did(4)},orders:()=>win("orders"),
    why(k){["money","crews","power"].includes(k)?win(k):o.why(k)},
    raise(v){L.raise(+v);text();if(dlg.open)refill()},cancel(v){const x=L.orders.find(y=>y.id===+v);L.cancel(+v);sync();text();picture(true);if(dlg.open)refill();if(x)say("Off the list.")},
    town(v){see(+v);if(!small()&&stage.map&&!stage.map.flat&&g.at>=0&&!stage.town(+v)[2])whole();did(2)},shut(){see(-1)},
    join(v){if(L.join(+v)){sync();town(true);text();picture();did(0);say(`${AREA[+v]} is invited.`)}},
    shelf(v){dock.shelf(v);if(small()){card.hidden=true;whole();stage.mark(g.at);pads()}const c=dock.el.querySelector(".g-card:not(.off)");c?.focus({preventScroll:true})},
    mend(a,k){const x=L.mend(+a,k);if(x){sync();town(true);text();picture();say("Ordered.")}},
    pace(a,v){L.change(P=>{P.d[+a]=+v});sync();town(true);text()},
    learn(i){if(!L.study(+i))return;text();refill();did(1);say(`Your scholars learn: ${W.TECHS[TECH[+i][0]]}.`)},
    habit(v){L.habit=+v;text();refill()},
    begin(){begin()},over(){dlg.close();o.finish()},
    tip(v){if(v==="off"){tip=END;keep(TIPS,END);dock.gone()}else did(tip)}};
  const api={
    act(v){const[n,...x]=v.split(":");if(L||["begin","ages"].includes(n))ACT[n](...x)},
    ready:()=>!!L&&!over&&!dlg.open,
    touch(i){if(pick>=0){if(i>=0)choose(i);return}if(!L||over)return;if(dock.armed){dock.tap(i);return}see(i)},
    // the build bar asks: a piece is put on town a (-1: all towns)
    change(f,p,a){
      const r=L.rev;let x=null;if(p&&p.k==="join")x=L.join(a);else x=L.change(f,p);api.last=x;if(!x&&L.rev===r)return false;sync();cheap="";picture();mapAt=performance.now();textAt=0;return true;
    },
    last:null,placed(p){if(p.k==="join")did(0);else{did(3)}if(!card.hidden)town(true)},
    undo(){const x=api.last;dock.gone();if(!x)return;const n=x.jobs.length;L.cancel(x.id);api.last=null;sync();cheap="";picture();text();say(x.jobs.length&&n?"A crew is at work there already, that stays.":"Off the list.")},
    line(p,size){const t=L.S.t;if(p.k==="join"){const n=Math.max(0,L.room());return n?`room for ${n}`:"no room yet"}if(p.k==="n")return B.say(p,-1,size)?W2(p,size):"no room";if(p.k==="link")return`${[...L.P.link].filter(Boolean).length} of ${L.P.link.length}`;
      const n=ALL.filter(a=>L.joined[a]&&L.P[p.k][a]===p.v).length;return n===L.count?"in all towns":n?`in ${n} town${n>1?"s":""}`:"in no town"},
    guests:()=>L.room()>0?ALL.filter(a=>L.canJoin(a)).length:0,
    tag(p,size){if(p.k!=="n")return"";const t=L.S.t,a=ALL.filter(a=>L.joined[a]).find(a=>E.unitOf(p.v,a,t)>0);if(a===undefined)return"";const c=E.price(p.v,t,B.dose(p.v,size),a);return`<i class="lv-pr${c>L.money?" no":""}">${eur(c)}</i>`},
    terms(p,a){if(p.k==="d")return"";const I=L.crews.filter(c=>c.state==="idle"),c=a>=0&&I.length?I.slice().sort((x,y)=>far(x.at,a)-far(y.at,a))[0]:null;return`<span class="lv-tm">${D.tok("hat")}${years(p)} years${c?c.at===a?", the crew here is free":`, a crew comes from ${AREA[c.at]}`:I.length?"":", when a crew is free"}</span>`},
    told(){const x=api.last;if(!x)return"Your towns do so from now on.";const s=D.state(x,now());return s[0].toUpperCase()+s.slice(1)+"."},
    signs:()=>L?signs():stage.below(null),pads,whole:()=>{if(!card.hidden)see(-1);whole()},
    key(e){
      if(dlg.open)return false;const k=e.key,f=document.activeElement;if(k===" "&&!(f&&f.matches(":focus-visible")&&f.closest(".g-app"))){e.preventDefault();if(L)ACT.pause();return true}
      if(L&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if("124".includes(k)&&k.length===1){ACT.speed(k);return true}if(k==="l"||k==="L"){win("library");return true}if(k==="p"||k==="P"){ACT.pause();return true}}
      if(k==="Escape"){if(dock.armed)dock.DO.unarm();else if(!card.hidden&&pick<0)see(-1);return true}return false;
    },
    stop(){gone=true;cancelAnimationFrame(raf);clearTimeout(till);clearTimeout(ceremony.t);if(worker&&worker!=="page")worker.terminate();stage.map?.crews?.(null);stage.map?.realm?.(null);dock.hide();dock.tab="power";stage.below(null);stage.mark(-1);g.join=g.guest=null;all.remove();app.classList.remove("live","pick","paused");removeEventListener("pointerup",up);removeEventListener("pointercancel",up);app.removeEventListener("pointerdown",down,true)},
    open,get L(){return L},get over(){return over},rows,get paused(){return paused},set paused(x){paused=x}};
  const W2=(p,size)=>api.amount(p,size);api.amount=(p,size)=>o.amount(p.v,B.dose(p.v,size)).replace(/ of (heat|straw).*/,"");
  const down=()=>{pressed=true},up=()=>{pressed=false};app.addEventListener("pointerdown",down,true);addEventListener("pointerup",up);addEventListener("pointercancel",up);
  return api;
}
