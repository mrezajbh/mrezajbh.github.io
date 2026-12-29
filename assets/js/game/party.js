// The player among the people, in the game by the clock: the team at the edge of the map, the moments that call from the towns, the hearts of the thankful, and what somebody in the street says.
// The rules stand in team.js, the events in moments.js. The events are real, and each names its source. The team, the people in the streets, what they say and what a visit brings are invented for this game.
import {sound} from "./sound.js";
import * as D from "./hud.js";
import * as F from "./cast.js";
import * as W from "./names.js";
import {createTeam,need,walk,GAIN,OPEN,TALENT} from "./team.js";
import {MOMENTS,BYID} from "./moments.js";
import {LAND} from "./land.js";
import {far} from "./live.js";
import {short} from "./dock.js";
import {ic} from "./icons.js";
import {esc,eur,pct} from "./fmt.js";
import {listing} from "./join.js";
import {ALL,AREA,TECH} from "./state.js";
const ALBUM="game1-album",PATH="assets/img/game/moments/",AVIF=typeof CSS!=="undefined"&&!!CSS.supports&&CSS.supports("background-image",'image-set(url("a.avif") type("image/avif"))');
const sum=w=>w.reduce((a,b)=>a+b,0),NAME={you:"You",treasurer:"The treasurer",engineer:"The engineer",forester:"The forester"},who=id=>id==="you"?"":id,EN=typeof document==="undefined"||(document.documentElement.lang||"en").slice(0,2)==="en",low=s=>EN?s.replace(/^(?!Power-|CO|Konti|Viking)./,c=>c.toLowerCase()):s;   // a small first letter inside a sentence is an English rule, so only there
// each of the four with its verb, and whole sentences about the three advisers, so that every language can write them in its own way
const IS={you:"You are",treasurer:"The treasurer is",engineer:"The engineer is",forester:"The forester is"},GO={you:"You go",treasurer:"The treasurer goes",engineer:"The engineer goes",forester:"The forester goes"},
  HERE={treasurer:"The treasurer is here: twice as much.",engineer:"The engineer is here: twice as much.",forester:"The forester is here: twice as much."},WITH={treasurer:"With the treasurer it would be twice as much.",engineer:"With the engineer it would be twice as much.",forester:"With the forester it would be twice as much."},
  MET={treasurer:"I have met the treasurer. Now everything here goes faster.",engineer:"I have met the engineer. Now everything here goes faster.",forester:"I have met the forester. Now everything here goes faster."};
const SKILL={you:"Where you stand, every work that begins takes one year less.",engineer:"Learns twice as much from a moment. Where the engineer stands, every work that begins takes one year less.",treasurer:"Brings twice the money from a moment. Where the treasurer stands, every work that begins takes one year less.",forester:"Makes twice as many friends in a moment. Where the forester stands, every work that begins takes one year less."};
const SAY={engineer:"From a moment I learn twice as much. Work that begins where I stand takes one year less.",treasurer:"From a moment I bring twice the money. Work that begins where I stand takes one year less.",forester:"In a moment I make twice as many friends. Work that begins where I stand takes one year less."};     // the same in their own words
const but=(v,t,cls="g-b")=>`<button type="button" class="${cls}" data-do="lv" data-v="${v}" data-f="lvb${v}">${t}</button>`;
// the pictures of the moments: one large for the window and the sign, and one sheet of small ones for the album
const file=(n,x)=>`${PATH}${n}.${x}`,back=n=>AVIF?`image-set(url(${file(n,"avif")}) type('image/avif'),url(${file(n,"webp")}) type('image/webp'))`:`url(${file(n,"webp")})`;
const photo=m=>`<picture><source type="image/avif" srcset="${file(m.id,"avif")}"><img src="${file(m.id,"webp")}" width="960" height="480" alt="" decoding="async"></picture>`,thumb=(m,cls="")=>`<i class="lv-mp ${cls}" style="background-image:${back(m.id)}" aria-hidden="true"></i>`,tiny=m=>`<i class="lv-mz" style="--x:${m.i%7};--y:${Math.floor(m.i/7)}" aria-hidden="true"></i>`;
const read=()=>{try{return new Set((localStorage.getItem(ALBUM)||"").split(",").filter(x=>BYID[x]))}catch(e){return new Set}},src=m=>listing(m.s.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`));

// o: app, stage, street, troupe, dock, dlg, small, calm, say, tell, joy, fill(e, html), L(): the rules while they run, free(): a window may open by itself, win(name), shut(): the window goes,
//    still(): no moments, fresh(): the bars are filled again at once, aim(who): what an adviser asks for, in words, see(-1): the card of a town goes, road(a, b), did(step)
export function createParty(o){
  const{app,stage,street,troupe,dock,dlg,small,calm,say,tell}=o,L=()=>o.L(),el=document.createElement("div"),sp=document.createElement("div");
  el.className="lv-hs";el.setAttribute("role","group");el.setAttribute("aria-label","Your team");sp.className="lv-sp";sp.setAttribute("aria-hidden","true");sp.hidden=true;
  let T=null,book=read(),heard=new Set,later=new Set,which="",page="",follow="",soon=0,rest=0,quiet=0,talk=null,said=0,met=new Set,line={};const wait=new Uint8Array(13);
  // ---------- the team
  function begin(home,from,save){
    T=createTeam({home,from,how:(a,b)=>walk(far(a,b),o.road(a,b)),save});
    const v=save?.party||{},set=x=>new Set(Array.isArray(x)?x:[]);
    heard=set(v.heard);later=set(v.later);met=set(v.met);line={...v.line};
    wait.fill(0);if(Array.isArray(v.wait)&&v.wait.length===wait.length)wait.set(v.wait);
    follow=T.of(v.follow)?.b!==undefined?v.follow:"";quiet=Number.isInteger(v.quiet)?v.quiet:0;
    which=page="";soon=0;hush();return T;
  }
  // Keep hearts waiting in other towns, first conversations and already announced moments through a reload.
  function save(live=false){
    const state=T.save(live);
    if(live)state.party={wait:[...wait],quiet,follow,heard:[...heard],later:[...later],met:[...met],line:{...line}};
    return state;
  }
  const here=a=>!!T&&T.here(a).length>0,year=y=>Math.floor(y+1e-6),on=()=>o.still()||!L()?[]:T.open(L().year);     // in a mission no town calls
  function tick(Y){for(const x of T.tick(Y))arrive(x)}
  function arrive(x){
    o.fresh();dock.fresh();if(follow===x.id){follow="";if(!dlg.open&&!dock.busy&&!dock.armed&&street.deep&&!stage.map.strayed)street.enter(x.a)}
    troupe.feel(x.id,"glad",2800);say(`${IS[x.id]} in ${AREA[x.a]}.`);
  }
  // why a person cannot go to a town, or nothing
  const stay=(id,a)=>{const e=T.end(id);return e.a===a?e.y<0?`${IS[id]} there already.`:`${IS[id]} on the way there.`:""};
  function send(id,a){
    const x=T.of(id);if(!x)return false;const from=x.b===undefined?x.a:x.b;if(!T.go(id,a,L().year))return false;follow=id;hush();
    if(street.deep){street.leave();stage.frame([...new Set([from,a])])}troupe.feel(id,"glad",2000);o.fresh();o.did("call");say(`${GO[id]} to ${AREA[a]}, there in ${year(T.end(id).y)}.`);return true;
  }
  function join(w){const x=T.join(w,T.of("you")?.b===undefined?T.of("you").a:T.of("you").b);if(!x)return false;troupe.show(T.list);o.fresh();return true}
  // the faces at the edge: a tap leads to the person, and the face can be dragged to a town
  function strip(){
    const M=on(),h=T.list.map(x=>{const go=x.b!==undefined,star=!go&&M.some(m=>m.a===x.a);return D.act("who:"+x.id,`<i class="lv-ring"></i>${F.face(who(x.id),star?"glad":"calm")}${go?`<i class="lv-n1">${ic(o.road(x.a,x.b)?"travel":"up",14)}</i>`:star?`<i class="lv-n1">${ic("flag",14)}</i>`:""}`,`lv-h1${go?" way":""}${star?" call":""}`,`${NAME[x.id]}, ${go?`on the way to ${AREA[x.b]}`:`in ${AREA[x.a]}`}. Tap to go there, or drag to a town`)}).join("");
    o.fill(el,h);T.list.forEach((x,i)=>el.children[i]?.style.setProperty("--p",x.b!==undefined?x.f.toFixed(3):0));
  }
  el.addEventListener("pointerdown",e=>{const b=e.target.closest(".lv-h1");if(b)dock.lift("t"+b.dataset.v.slice(4),e,b)});el.addEventListener("click",e=>{if(dock.skip){e.stopPropagation();e.preventDefault()}},true);el.addEventListener("contextmenu",e=>e.preventDefault());el.addEventListener("touchmove",e=>{if(dock.busy&&e.cancelable)e.preventDefault()},{passive:false});
  // a person of the team is asked where to go
  function meet(id){
    const x=T.of(id),Y=L().year;if(!x)return;o.see(-1);hush();dock.disarm();const go=x.b!==undefined,M=on(),mine=!go&&M.find(m=>m.a===x.a);if(mine){open(mine);return}
    if(go){follow=id;if(street.deep){street.leave();stage.frame([x.a,x.b])}}else if(street.deep&&street.at!==x.a)street.enter(x.a);troupe.feel(id,"glad",2600);
    const me=id==="you",call=M.filter(m=>!T.list.some(y=>T.end(y.id).a===m.a)).map(m=>[m,T.when(id,m.a,Y)]).filter(([m,y])=>y<m.y+OPEN).sort((p,q)=>p[1]-q[1])[0];
    const text=go?me?`You are on the way to ${AREA[x.b]}, and there in ${year(x.t1)}.`:`I am on the way to ${AREA[x.b]}, and there in ${year(x.t1)}.`:call?me?`${AREA[call[0].a]} calls: ${low(call[0].t)}. You can be there in ${year(call[1])}.`:`${AREA[call[0].a]} calls: ${low(call[0].t)}. I can be there in ${year(call[1])}.`:me?`You are in ${AREA[x.a]}. Where do you want to go?`:`${o.aim(id)} Where shall I go?`;
    dock.words(`${F.speaker(who(id),"glad")}<b>${me?"You":D.NAME[id]}</b><span class="am">${text}</span><span class="fx">${SAY[id]||SKILL[id]}</span><span class="r">${call?but(`send:${id}:${call[0].a}`,`Go to ${esc(AREA[call[0].a])}`,"g-b lv-b1"):""}${but("arm:"+id,call||go?"Another town":"Choose a town",call?"g-b":"g-b lv-b1")}${me?"":but("ask:"+id,"Your advice?","g-lnk")}</span>`,12000);
    if(!me)F.speak(app.querySelector(".g-bub .g-fg"),Math.min(2200,500+28*text.length));say(`${me?"You":D.NAME[id]}: ${text}`);
  }
  // ---------- the moments
  const left=(m,Y)=>Math.max(0,Math.min(1,(m.y+OPEN-Y)/OPEN));
  // every quarter of a second: a new moment is announced, and where somebody of the team stands, its window opens by itself
  function watch(Y){
    const M=on();for(const m of M)if(!heard.has(m.id)){heard.add(m.id);dock.fresh();if(!here(m.a)){tell(`${thumb(m)}<span><b>${m.t}.</b> ${esc(AREA[m.a])} calls. Send somebody there.</span>`,4200,"gold");say(`${AREA[m.a]} calls: ${m.t}.`)}}
    const m=M.find(m=>here(m.a)&&!later.has(m.id));if(m&&!soon&&o.free())open(m,true);strip();
  }
  function open(m,self){                                                  // the camera goes there first, and the people of the town gather around the team
    which=m.id;later.add(m.id);clearTimeout(rest);const there=here(m.a),go=there&&street.deep;if(there)stage.map?.feast?.(m.a,m.people?2:1);if(go)street.enter(m.a);
    if(there)for(const x of T.here(m.a))troupe.feel(x.id,m.people?"sad":"glad",3500);clearTimeout(soon);const at=go&&self&&!calm()?1000:0;if(!at){soon=0;o.win("moment");return}
    soon=setTimeout(()=>{soon=0;if(!dlg.open&&L()&&here(m.a)&&on().includes(m))o.win("moment")},at);
  }
  // the signs at the side, and what stands below the name of a town
  const alerts=n=>on().slice(0,n).map(m=>D.act("moment:"+m.id,`${thumb(m)}<i class="lv-ring"></i>`,"lv-a1 lv-mt"+(here(m.a)?" call":""),`${AREA[m.a]}, ${m.y}: ${m.t}`)).join("");
  const age=(box,Y)=>{for(const e of box.querySelectorAll(".lv-mt"))e.style.setProperty("--p",left(BYID[e.dataset.v.slice(7)],Y).toFixed(3))};
  const under=a=>{const m=on().find(m=>m.a===a),flat=stage.map&&stage.map.flat;return`${m?`<i class="lv-mk">${thumb(m)}</i>`:""}${wait[a]?'<i class="lv-ht"></i>':""}${flat?T.list.filter(x=>(x.b===undefined?x.a:x.b)===a).map(x=>`<i class="lv-hd${x.b===undefined?"":" way"}">${F.face(who(x.id))}</i>`).join(""):""}`};
  // ---------- what a visit brings
  const WAY={learn:["book","Learn from it","engineer"],money:["coin","Do business","treasurer"],hearts:["heart","Be with the people","forester"]};
  const tech=()=>{const i=L().library.i;return i>=0?W.TECHS[TECH[i][0]]:"The next technology"};
  function gain(w,n){const f=L().flow;return w==="learn"?`${tech()}: ${pct(GAIN.learn*n)} further`:w==="money"?f>1e-3?`${eur(GAIN.money*n*f)} at once`:"More money in the next ten years":`${GAIN.hearts*n} hearts`}
  function take(w){
    const m=BYID[which],r=m&&T.take(m,w,L().year);if(!r)return;o.shut();book.add(m.id);try{localStorage.setItem(ALBUM,[...book].join())}catch(e){}
    const words=gain(w,r.n);if(w==="learn"){L().boost(r.gain);sound.play("learn")}if(w==="money"){L().advance(r.gain);sound.play("coin")}if(w==="hearts"){const[x,y]=stage.town(m.a);fly(x,y,r.gain)}
    troupe.feel(r.who,"glad",4200);if(!m.people)o.joy(m.a);const n=Object.keys(T.seen).length;tell(`${thumb(m)}<span><b>${m.t}.</b> ${words}. ${n===1?"This is the first picture":`${n} pictures`} in your album.</span>`,4600,"gold");o.fresh();dock.fresh();o.did("first");
  }
  const window1={
    moment(){
      const m=BYID[which],Y=L().year,H=T.here(m.a),open=on().includes(m),was=T.seen[m.id],end=m.y+OPEN-1;
      const head=`<div class="lv-mo"><div class="ph">${photo(m)}<i class="il">Illustration</i>${H.length&&open?`<div class="fs">${H.slice(0,3).map(x=>F.whole(who(x.id),m.people?"calm":"glad")).join("")}</div>`:""}</div><p class="wh"><b>${m.y}</b> ${esc(AREA[m.a])}${m.plan?", a plan of today":""}</p><h2 tabindex="-1" data-f="head">${m.t}</h2><p>${m.x} <span class="sr">${m.s.length>1?"Sources":"Source"}: ${src(m)}</span></p>`;
      if(was||!open)return`${head}<p class="st">${was?`In your album since ${was.y}.`:"This moment has passed."}</p></div>`;
      if(H.length)return`${head}<div class="lv-mc">${["learn","money","hearts"].filter(w=>w!=="money"||m.deal!==false).map(w=>{const[t,n0,h]=WAY[w],n=T.twice(m,w),name=w==="hearts"&&m.people||n0;return D.act("take:"+w,`${D.tok(t)}<b>${name}</b><span>${gain(w,n)}</span><em class="${n>1?"on":""}">${F.face(h,n>1?"glad":"calm")}×2</em>`,n>1?"two":"",`${name}: ${gain(w,n)}. ${n>1?HERE[h]:WITH[h]}`)}).join("")}</div><p class="g-hint">What happened is real. The advisers, and what your visit brings, are rules of this game.</p></div>`;
      const go=T.list.map(x=>{const y=T.when(x.id,m.a,Y),to=T.end(x.id).a===m.a,late=y>=m.y+OPEN;return D.act(`send:${x.id}:${m.a}`,`${F.face(who(x.id),to?"glad":late?"sad":"calm")}<span><b>${to?`${IS[x.id]} on the way`:GO[x.id]}</b><small>${late?"Too late for this one":`There in ${year(y)}`}</small></span>`,"lv-do","",late||to?" disabled":"")}).join("");
      return`${head}<h3>Who goes there?</h3><div class="lv-mg">${go}</div><p class="g-hint">The moment waits until ${end}. What happened is real, the visit is a part of this game.</p></div>`;
    },
    album(){
      const n=Object.keys(T.seen).length,P=BYID[page],Y=L().year,one=m=>{const got=!!T.seen[m.id],old=!got&&book.has(m.id),gone=!got&&m.y+OPEN<=Y;return D.act("page:"+m.id,`${tiny(m)}<b>${m.y}</b><span>${got||old?m.t:esc(AREA[m.a])}</span>`,`lv-ac${got?" got":old?" old":gone?" gone":""}${page===m.id?" on":""}`,`${m.y}, ${AREA[m.a]}${got||old?": "+m.t:""}`)};
      const team=T.list.map(x=>`<li>${F.whole(who(x.id),"calm")}<div><b>${x.id==="you"?"You":D.NAME[x.id]}</b><em>${x.b===undefined?`in ${esc(AREA[x.a])}`:`on the way to ${esc(AREA[x.b])}`}</em><span>${SKILL[x.id].split(". ")[0].replace(/\.?$/,".")}</span>${but("who:"+x.id,"Go there","g-lnk")}</div></li>`).join("");
      return`<h2 tabindex="-1" data-f="head">Your album: ${n} of ${MOMENTS.length} moments</h2><p>Things that really happened in the energy history of Denmark. When a town calls, somebody of your team has ${OPEN} years to get there.${book.size>n?` In all your games you have found ${book.size}.`:""}</p>${P?`<div class="lv-pg">${thumb(P)}<div><b>${P.y}, ${esc(AREA[P.a])}</b>${T.seen[P.id]||book.has(P.id)?`<h3>${P.t}</h3><p>${P.x} <span class="sr">${src(P)}</span></p>`:`<p>${P.y>Y?`Be there from ${P.y} on.`:P.y+OPEN>Y?`It calls now, until ${P.y+OPEN-1}.`:"Nobody of your team was there. The next game brings it again."}</p>`}</div></div>`:""}<div class="lv-ab">${MOMENTS.map(one).join("")}</div><h3>Your team</h3><ul class="lv-tm1">${team}</ul>${T.list.length<4?`<p class="g-hint">At each new age the council offers you a gift. The adviser who brings it joins your team.</p>`:""}<p class="g-hint">The team, its talents and what a visit brings are rules of this game. The pictures are illustrations.</p>`;
    },
    hearts(){
      const n=need(L().crews.length),h=T.hearts,full=h>=n,W1=L().crews.filter(c=>c.state==="work").length;
      return`<div class="lv-hw"><h2 tabindex="-1" data-f="head">${h} of ${n} hearts</h2><p>Every work that is finished makes people thankful. In the town in view their hearts come to you, elsewhere a heart waits at the name of the town: tap it. A first talk with the people of a town brings one too, and so does a visit in a moment.</p><p class="bar"><i class="lv-p"><i style="width:${Math.min(100,100*h/n).toFixed(0)}%"></i></i></p><p>With ${n} hearts the whole country lends a hand: everything that is in work is ready at once.</p>${sum(wait)?D.act("gather",`${D.tok("heart")}<span><b>${sum(wait)>1?`Gather ${sum(wait)} hearts`:"Gather the heart"}</b><small>They wait at the names of the towns</small></span>`,"lv-do"):""}${D.act("hands",`${D.tok("heart")}<span><b>Helping hands</b><small>${full?W1?W1>1?`${W1} works are ready at once`:`${W1} work is ready at once`:"Nothing is in work now":`${n-h} more heart${n-h>1?"s":""}`}</small></span>`,"lv-do lv-yes","",full&&W1?"":" disabled")}<p class="g-hint">Hearts and helping hands are rules of this game. The more crews you have, the more hearts it takes.</p></div>`;
    }};
  // ---------- hearts
  const counter=()=>app.querySelector('.lv-tb[data-v="hearts"]');
  // n hearts fly from a point of the window to the counter
  function fly(x0,y0,n=1){
    const c=counter(),b=app.getBoundingClientRect(),r=c&&c.getBoundingClientRect();if(!r||!r.width)return;sound.play("heart",140);const bump=()=>{c.classList.remove("bump");void c.offsetWidth;c.classList.add("bump")};if(calm()){bump();return}
    for(let i=0;i<Math.min(6,n);i++){const e=document.createElement("i");e.className="lv-fh";e.setAttribute("aria-hidden","true");app.append(e);const x1=r.left+r.width/2-b.left,y1=r.top+r.height*.4-b.top,x=x0-b.left+(i-(n-1)/2)*15,y=y0-b.top-10*(i%2),mx=(x+x1)/2+(x<x1?-1:1)*30,my=Math.min(y,y1)-70-12*i;
      const a=e.animate([{transform:`translate(${x}px,${y}px) scale(.2)`,opacity:0},{transform:`translate(${x}px,${y-26}px) scale(1.25)`,opacity:1,offset:.22},{transform:`translate(${mx}px,${my}px) scale(1.1)`,offset:.6},{transform:`translate(${x1}px,${y1}px) scale(.55)`,opacity:.9}],{duration:1050,delay:i*110,easing:"ease-in-out",fill:"both"});a.onfinish=()=>{e.remove();bump()};a.oncancel=()=>e.remove()}
  }
  // a work is finished in town a: in the town in view the heart comes by itself, elsewhere it waits at the name
  function thank(a){if(quiet>0){quiet--;return}if(street.at===a){const[x,y]=stage.town(a);T.thank();fly(x,y)}else wait[a]=1}
  function collect(a){if(!wait[a])return false;wait[a]=0;T.thank();const[x,y]=stage.town(a);fly(x,y);o.fresh();o.did("heart");return true}
  // thanks for something else than a work: n hearts from town a
  function give(a,n){if(n<1||!L())return;T.thank(n);const[x,y]=stage.town(a);fly(x,y,n);o.fresh()}
  // all hearts that wait come in one flight
  function gather(){if(dlg.open)o.shut();wait.forEach((w,a)=>w&&setTimeout(()=>{if(L())collect(a)},calm()?0:60*a))}
  function hands(){
    const l=L();if(!l)return;const n=need(l.crews.length),W1=l.crews.filter(c=>c.state==="work");if(T.hearts<n||!W1.length){o.win("hearts");return}
    const A1=[...new Set(W1.map(c=>c.at))];T.spend(n);if(dlg.open)o.shut();sound.play("hands");quiet=W1.length;l.rush();if(street.at<0||A1.some(a=>a!==street.at)){street.leave();o.whole()}A1.forEach((a,i)=>setTimeout(()=>{if(L())o.joy(a)},calm()?0:300+i*160));
    tell(`${D.tok("heart","big")}<span><b>The whole country lends a hand.</b> ${W1.length>1?`${W1.length} works are ready at once`:`${W1.length} work is ready at once`}.</span>`,4600,"gold");o.fresh();o.did("heart");
  }
  const tools=()=>{const n=need(L().crews.length),h=T.hearts,k=Object.keys(T.seen).length;return`${D.act("hearts",`<i class="lv-ring"></i>${D.tok("heart")}<b>${h}</b><span>Hearts</span>`,"lv-tb lv-hc"+(h>=n&&L().crews.some(c=>c.state==="work")?" call":""),h>=n?"Helping hands: everything in work is ready at once":`Hearts: ${h} of ${n}`)}${D.act("album",`${D.tok("album")}<b>${k}</b><span>Album</span>`,"lv-tb",`Album: ${k} of ${MOMENTS.length} moments, and your team`)}`};
  const ring=box=>box.querySelector(".lv-hc")?.style.setProperty("--p",Math.min(1,T.hearts/need(L().crews.length)).toFixed(3));
  // ---------- somebody in the street says what this Denmark is like now: every line follows from the state of the game
  function lines(a){
    const l=L(),Y=l.year,ours=l.joined[a],J=l.orders.flatMap(x=>x.jobs).filter(j=>j.a===a),busy=J.filter(j=>j.state==="work").sort((x,y)=>x.t1-y.t1)[0],lack=l.lacks().find(x=>x.a===a),M=on(),near=M.find(m=>m.a===a),far1=M.find(m=>m.a!==a),S=l.S,c=S.clock[a]+(l.now.clock[a]-S.clock[a])*l.y/10,late=Y-c,R=l.all.last,out=[];
    if(near)out.push(`Everybody talks about it: ${low(near.t)}.`);
    if(lack)out.push({heat:"In winter our house is cold.",light:"The lamps go out again and again.",work:"We do all of this by hand. Is there no machine for it?",boil:"Without steam the factory stands still.",travel:"It is a long way to work, and nothing takes us there."}[lack.kind]||"Something is missing here.");
    if(busy){const p=busy.p;out.push(p.k==="land"?`They open the treasure of our land. It is ready in ${year(busy.t1)}.`:p.k==="join"?"Soon we belong to your Denmark.":`They are at work here: ${low(short(p))}, ready in ${year(busy.t1)}.`)}
    if(!ours)out.push(l.canJoin(a)&&l.room()>0?"When do we join your Denmark? Send us a flag.":"We hear a lot about your Denmark.");
    if(far1)out.push(`Have you heard? ${AREA[far1.a]} calls: ${low(far1.t)}.`);
    if(ours&&!l.land[a]&&!J.some(j=>j.p.k==="land"))out.push(`My father says there is a treasure in our land: ${low(LAND[a].name)}.`);
    if(J.some(j=>j.state==="wait"&&j.poor))out.push("The crew would like to begin, but the treasury is empty.");
    if(ours&&!lack)out.push(late>=5?`In other towns people live better. We live as Denmark did in ${year(c)}.`:late<1?`Life is good in ${AREA[a]}.`:"It gets better, year by year.");
    if(R.f<.97)out.push("Energy is too dear for us.");
    const w=T.list.find(x=>x.id!=="you"&&x.a===a&&x.b===undefined);if(w)out.push(MET[w.id]);
    return out;
  }
  // who drives or cycles speaks first of that
  const RIDE={cart:["Easy now, my horse! The load must be there before evening.","Two hands for the reins, and the whole day for the way."],bike:["Mind the bell! I must be at work in time.","By bicycle I need nothing but my legs."],boxbike:["My little one has the best seat in town.","In front the child, behind the bag, and off we go."]};
  function folk(x){                                                       // x: {a: town}; the map knows where the person stands
    if(!L()||!stage.map.folkAt)return;const R=x.ride&&RIDE[x.ride],r=R?line[x.ride]=(line[x.ride]??-1)+1:9,l=R&&r<R.length?[]:lines(x.a),n=line[x.a]=l.length?((line[x.a]??-1)+1)%l.length:line[x.a]??-1,t=R&&R[r]||l[n]||`Good day! Life goes on in ${AREA[x.a]}.`,key=x.a+","+L().S.t;
    sound.talk(/^(girl|boy)/.test(x.m)?285:/^woman/.test(x.m)?205:/old/.test(x.m)?104:128,350+30*t.length);sp.innerHTML=`<span>${esc(t)}</span>`;sp.hidden=false;talk=performance.now()+Math.min(6500,2600+45*t.length);say(`Somebody in ${AREA[x.a]} says: ${t}`);place();
    if(!met.has(key)){met.add(key);T.thank();const p=stage.map.folkAt(),r=stage.root.getBoundingClientRect();if(p)fly(p[0]+r.left,p[1]+r.top);o.fresh()}o.did("folk");
  }
  const hush=()=>{if(talk){talk=null;sp.hidden=true}};
  // the bubble stays above the head of who speaks
  function place(){
    const p=stage.map&&stage.map.folkAt&&stage.map.folkAt();if(!p||street.at<0){hush();return}const w=app.clientWidth,h=sp.offsetHeight,W2=sp.offsetWidth/2+8,x=Math.max(W2,Math.min(w-W2,p[0]));sp.style.transform=`translate(${x.toFixed(1)}px,${Math.max(h+8,p[1]-8).toFixed(1)}px) translate(-50%,-100%)`;sp.style.setProperty("--dx",(p[0]-x).toFixed(0)+"px");
  }
  function frame(t){if(!talk)return;if(t>talk){hush();return}place()}
  return{el,sp,begin,tick,watch,frame,strip,alerts,age,under,tools,ring,thank,give,collect,hands,send,stay,join,folk,open,WIN:window1,skill:v=>SKILL[v],calls:a=>on().some(m=>m.a===a),here,
    hero:id=>meet(id),there:id=>year(T.end(id).y<0?L().year:T.end(id).y),when:(id,a)=>year(T.when(id,a,L().year)),get list(){return T?T.list:[]},get next(){return on().find(m=>!T.list.some(x=>T.end(x.id).a===m.a))},get waits(){return wait.some(Boolean)},
    ACT:{who:id=>{if(dlg.open)o.shut();meet(id)},arm:id=>{dock.pick("t"+id)},send:(id,a)=>{if(dlg.open)o.shut();dock.gone();send(id,+a)},moment:id=>open(BYID[id]),take,page:id=>{page=page===id?"":id;o.refill()},album:()=>{page="";o.win("album")},hearts:()=>hands(),hands,gather},
    // the window of a moment is gone: the people of the town celebrate for a while longer
    closed(){if(!which)return;which="";clearTimeout(rest);rest=setTimeout(()=>stage.map?.feast?.(-1),calm()?0:7000)},
    // a picture that was won in another way: the end of a mission
    found(id){if(!BYID[id])return;book.add(id);try{localStorage.setItem(ALBUM,[...book].join())}catch(e){}},
    save,end(){stage.map?.feast?.(-1);clearTimeout(rest);clearTimeout(soon);soon=0;hush();T=null},left};
}
