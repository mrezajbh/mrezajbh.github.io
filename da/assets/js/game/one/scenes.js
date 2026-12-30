import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the big moments. scene(m,ctx) plays one moment of G.tick: it asks the player, gives the answer to the rules, saves, and only then shows what came of it,
// so that a page that is closed in the middle of a scene has lost nothing. Nothing here changes the rules.
//   scene(m,ctx) · start(ctx) → {homes,seed,level} | "resume" · broke(ctx) · end(ctx,"end"|"lost") → "again" | "new" | "look"
//   ctx={S, me:0, board, sound, saved, save(), pickRegion()}; board and sound may be missing (tests, old phones)
// This file holds the stage (picture, title, buttons, waiting that a tap cuts short), the sign of a crisis and the inventions; council-view.js the auction and the vote, week-view.js the hardest week and the crowns, end-view.js the beginning and the end, charts.js the drawings.
import * as R from "./rules.js";
import * as C from "./council.js";
import * as G from "./game.js";
import {WHO,emblem,ic,el,num,plus,pct,still,sheet} from "./kit.js";
import * as T from "./cards.js";
import {lot,law} from "./council-view.js";
import {week} from "./week-view.js";
import {start as begin,broke as fallen,end as finish} from "./end-view.js";

// level 2 (S.mol): the contest for a reaction, the tender, and what a rival claims before a matter. These modules are fetched only when a game of level 2 needs them
const MORE={race:async(m,ctx)=>{const{raceScene}=await import("./race-view.js");await raceScene(m,ctx);if(!ctx.S.done["m"+m.y]){G.answerRace(ctx.S,m,0);save(ctx)}},tender:async(m,ctx)=>(await import("./claim-view.js")).tender(m,ctx)};
// the pages of level 2 are fetched together with the first scene, so that a later one never waits for the network
let fetched=false;const fetchAll=()=>{if(fetched)return;fetched=true;const no=()=>{fetched=false};import("./race-view.js").catch(no);import("./claim-view.js").catch(no);import("./week-mol.js").catch(no);import("./book-view.js").catch(no);import("./end-mol.js").catch(no)};
export const warm=()=>fetchAll();
export async function scene(m,ctx){if(ctx.S.mol)fetchAll();const f={sign,draft,lot,law,week,...MORE}[m.type];if(!f)return;const x=ctx.sound;x&&x.scene&&x.scene(m.type==="week"?"week":m.type==="race"?"race":"council");
  try{if(m.claim&&!m.calls)try{await(await import("./claim-view.js")).claimStep(m,ctx)}catch(e){console.warn("claim",e)}
    await f(m,ctx)}finally{x&&x.scene&&x.scene("play")}}
// the first screen stands in start-view.js; while that is missing, the one of level 1 stands in
export const start=async ctx=>{let f=begin;try{const v=await import("./start-view.js");if(v.start)f=v.start}catch(e){console.warn("start",String(e).slice(0,120))}return f(ctx)};
export const broke=ctx=>fallen(ctx),end=(ctx,how)=>finish(ctx,how);

// ---------- pictures: never a broken one. The place of a picture is a quiet light until it is there, and stays so if it does not come
const doc=document,CAST="../assets/img/game/cast/",ONE="../assets/img/game/one/s-",WIDE=()=>matchMedia("(min-width:760px)").matches;
const img=(path,w,h,other)=>`<img data-src="${path}"${other?` data-else="${other}"`:""} alt="" width="${w}" height="${h}" decoding="async">`;
export const picture=(name,{w=1074,h=600,cls="",wide="",other=""}={})=>`<div class="o1-sc-pic ${cls}" data-n="${name}" aria-hidden="true">${$D(img(ONE+(wide&&WIDE()?wide:name),w,h,other&&ONE+other))}</div>`;
// first the small format, then the old one, then nothing
export function care(root){for(const i of root.querySelectorAll("img[data-src]")){const u=i.dataset.src,box=i.closest(".o1-sc-pic,.o1-s-face"),l=[u+".avif",u+".webp"];if(i.dataset.else)l.push(i.dataset.else+".avif",i.dataset.else+".webp");i.removeAttribute("data-src");i.onload=()=>box&&box.classList.add("in");i.onerror=()=>{l.shift();if(l.length)i.src=l[0];else i.remove()};i.src=l[0]}}
// a face: the three rivals, the player's own figure (chosen in the other modes) and the mayor who speaks for the towns; the emblem always stands beside it
const mine=()=>{try{const v=+localStorage.getItem("game1-you");return v>0&&v<9?v-1:0}catch{return 0}};
export const face=(o,cls="",y=0)=>{const s=o&&o.style||o;
  if(s==="town")return`<span class="o1-s-face town ${cls}" style="--n:${y<1930?0:y<1960?1:y<2000?2:3}" aria-hidden="true"><i style="background-image:url(${CAST}who-mayors.webp)"></i></span>`;
  return`<span class="o1-s-face ${s} ${cls}"${s==="you"?` style="--n:${mine()}"`:""} aria-hidden="true">${s==="you"?`<i style="background-image:url(${CAST}who-you.webp)"></i>`:$D(img(`${CAST}who-${s}`,290,330))}${$D(emblem(s,17,"o1-s-badge"))}</span>`};
export const name=(S,c)=>T.CO[S.co[c].style].name,brief=(S,c)=>T.CO[S.co[c].style].short;
// money: always with its coin; "million €" stands once in the line at the top of every scene
export const coin=(x,cls="",sign=false)=>`<span class="o1-s-coin ${cls}">${$D(ic("money",17))}${sign?$D(plus(x)):$D(num(x))}</span>`;
// who plays with the keys finds the next button in focus; a finger does not need the ring
let keys=false;for(const[n,v]of[["keydown",true],["pointerdown",false]])addEventListener(n,()=>{keys=v},{capture:true,passive:true});
const sources=x=>(x.src||[]).length?` ${x.src.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${$D(n)}</a>`).join(" · ")}`:"";
// true history with its source; the note says where the game differs from it (an invented crisis has only the note)
export const story=x=>x&&(x.story||x.note)?`<p class="o1-fact">${x.story?($D(x.story+sources(x)+(x.note?`<span class="o1-s-nb">${$D(x.note)}</span>`:""))):($D(x.note+sources(x)))}</p>`:"";
// what a rival says, always the same line for the same moment
export const says=(S,c,k)=>{const l=T.SAY[S.co[c].style]?.[k];return l&&l.length?l[(S.seed+S.y+c)%l.length]:""};
// a rival says something: the face and the words
export const quote=(S,c,k)=>{const t=says(S,c,k);return t?`<figure class="o1-s-quote">${$D(face(S.co[c],"s"))}<blockquote>“${$D(t)}”</blockquote></figure>`:""};
export const spare=S=>S.co[0].money+R.credit(S,0);              // what the player can spend today, with the loan that the bank gives

// ---------- the stage
export function stage(ctx,{id,title,sub="",pic=null,body="",foot="",size="full",cls="",top=true,open=false}){
  const S=ctx.S,root=doc.getElementById("o1"),e=sheet.open({id:"sc-"+id,title,sub,body,foot,size,lock:true});
  e.className=`o1-sheet on o1-sc sc-${id} ${cls}`;const q=s=>e.querySelector(s),snd=(n,o)=>{try{ctx.sound&&ctx.sound.fx(n,o)}catch{}};
  const line=()=>S&&top?`<div class="o1-sc-top"><span class="o1-tag o1-sc-y">${$D(S.y)}</span><span class="o1-tag"><span class="vh">Dine penge</span>${$D(ic("money",16))}<b>${$D(num(S.co[0].money))}</b> mio. €</span><span class="o1-tag"><span class="vh">Tillid til dig</span>${$D(ic("hand",16))}<b>${$D(Math.round(S.co[0].trust))}</b> tillid</span></div>`:"";
  if(pic!==null)e.prepend($Z($D(pic instanceof Node?pic:el(pic?picture(pic):'<div class="o1-sc-pic" aria-hidden="true"></div>'))));
  if(top)e.append(el(`<div class="o1-sc-topbox">${$D(line())}</div>`));e.append(el('<p class="vh" aria-live="polite" role="status"></p>'));care(e);
  if(size!=="full")for(const x of root.children)if(x!==e&&!(open&&x.matches(".o1-board")))x.inert=true;   // nothing else may be opened while the scene waits for an answer; open: the board may be tapped
  let next=null;const st={e,q,snd,fast:false,
    get body(){return q(".o1-sb")},get foot(){return q(".o1-sf")},get h2(){return q(".o1-sh h2")},
    // a tap goes to the next step, "Skip" and Escape go to the result
    wait(ms){return st.fast?Promise.resolve():new Promise(ok=>{const done=()=>{clearTimeout(t);next=null;ok()},t=setTimeout(done,still()?Math.min(ms,700):ms);next=done})},
    skip(all){if(all){st.fast=true;e.classList.add("o1-fast");for(const a of e.getAnimations({subtree:true}))try{a.finish()}catch{}}next&&next()},
    calm(){st.fast=false;e.classList.remove("o1-fast")},
    say(t){const p=q('[role="status"]');p.textContent=$Z($D(t.replace(/<[^>]*>/g,"")))},
    title(t,s){if(t!==undefined)st.h2.innerHTML=$Z($D(t));let p=q(".o1-sh p");if(s!==undefined){if(!p){p=el("<p></p>");q(".o1-sh>div").append($Z($D(p)))}p.innerHTML=$Z($D(s))}},
    up(){e.scrollTop=0;if(st.body)st.body.scrollTop=0},
    top(){const b=q(".o1-sc-topbox");if(b)b.innerHTML=$Z($D(line()))},
    set(b,f,{keep=false}={}){if(b!==undefined){st.body.innerHTML=$Z($D(b));if(!keep)st.body.scrollTop=e.scrollTop=0;if(!still()&&!st.fast)st.body.animate([{opacity:0},{opacity:1}],180)}if(f!==undefined){let z=st.foot;if(!z&&f){z=el('<footer class="o1-sf"></footer>');st.body.after(z)}if(z){z.innerHTML=$Z($D(f));z.hidden=!f}}care(e)},
    // waits for one of the buttons that carry data-to; the main one gets the focus
    press(focus=true){for(const b of [e,st.body])if(b.scrollHeight>b.clientHeight+2&&/auto|scroll/.test(getComputedStyle(b).overflowY)&&!b.querySelector(".o1-sb button,.o1-sb a,.o1-sb input,.o1-sb summary"))b.tabIndex=0;else b.removeAttribute("tabindex");      // a list that scrolls can be reached with the keys
      if(focus&&keys){const b=q("[data-to].main:not(.alt)")||q("[data-to]");b&&b.focus({preventScroll:true})}const t0=performance.now();return new Promise(ok=>{const f=v=>{const b=v.target.closest("[data-to]");if(!b||b.disabled||!e.contains(b)||v.detail&&performance.now()-t0<400)return;e.removeEventListener("click",f);snd("tap");ok(b.dataset.to)};e.addEventListener("click",f)})},
    // how many px of the board lie under the sheet (0 where the sheet stands beside it)
    cover(h=e.offsetHeight){const b=root.querySelector(".o1-board");if(!b||e.getBoundingClientRect().width<innerWidth*.8)return 0;return Math.max(0,Math.round(b.getBoundingClientRect().bottom-(innerHeight-h)))},
    // what of the board stays free: above the sheet on a phone, beside it on a wide screen and on a phone that lies on its side
    view(h){if(e.offsetWidth>=innerWidth*.8)return{top:0,bottom:st.cover(h)};const big=innerWidth>=900&&innerHeight>500,rtl=document.documentElement.dir==="rtl",far=big?12:0,near=e.offsetWidth+(big?24:8);return{top:big?86:4,bottom:big?104:4,left:rtl?near:far,right:rtl?far:near}},
    height(h){e.style.height=h?h+"px":"";root.dispatchEvent(new CustomEvent("o1:sheet",{detail:{id:"sc-"+id,size:"half",height:h||e.offsetHeight}}))},
    async close(){removeEventListener("keydown",key,true);sheet.close();await new Promise(r=>setTimeout(r,still()?0:230))}};
  e.addEventListener("click",v=>{if(!v.target.closest("button,a,input,label")&&next)st.skip()});
  const key=v=>{if(!e.isConnected)return removeEventListener("keydown",key,true);if(v.key==="Escape"&&next){v.preventDefault();v.stopPropagation();st.skip(true)}else if((v.key===" "||v.key==="Enter")&&next&&!(v.target.closest&&v.target.closest("button,a,input"))){v.preventDefault();st.skip()}};
  addEventListener("keydown",key,true);
  return st}
// the town as it looks in this age: behind the door to an age, and beside the inventions where there is room for it
export const town=(a,cls="")=>el(`<div class="o1-sc-pic town in ${cls}" aria-hidden="true"><img src="../assets/img/game/town${a}.webp" alt="" width="1280" height="858" decoding="async"></div>`);
export const go=(text,value="go",cls="")=>`<button type="button" class="o1-b main ${cls}" data-to="${value}">${$D(text)}</button>`;
export const skipper="<button type=\"button\" class=\"o1-b quiet o1-s-skip\" data-skip>Spring over</button>";
// the skip button of a longer movement
export const skippable=st=>{const b=st.q("[data-skip]");if(!b)return;b.addEventListener("click",()=>st.skip(true));if(keys)b.focus({preventScroll:true})};
export const save=ctx=>{try{ctx.save&&ctx.save()}catch(e){console.warn(e)}};
// one of a few cards
export function choice(st,sel,on){const l=[...st.e.querySelectorAll(sel)];for(const b of l)b.addEventListener("click",()=>{if(b.disabled||b.getAttribute("aria-disabled")==="true")return st.snd("nope");for(const x of l)x.setAttribute("aria-pressed",x===b);st.snd("tap");on(b.dataset.v,b)})}

// ---------- the sign of a crisis: what people say, what may come and when, how hard it would hit you, two or three ways to get ready
const ICON={yard:"co",peat:"heat",wait:"clock",save:"homes",two:"oi",sell:"money",keep:"hand",ground:"mast",start:"power",long:"bill",watch:"shield",store:"ba"};
const firmOf=(S,f)=>{let a=0,b=0;for(const p of S.plants)if(p.c===0){const x=R.firm(p,S.y);b+=x;if(f(p))a+=x}return b>0?a/b:0};
function risk(S,id){                                              // [how hard 0..1, a sentence with the numbers of the player]
  const fuel=(...l)=>firmOf(S,p=>l.includes(R.KIND[p.k].fuel||p.k)),n=S.plants.filter(p=>p.c===0).length,a=S.last.acc[0],lines=S.lines.filter(l=>l.c===0).length,cables=S.plants.filter(p=>p.c===0&&p.k==="ca").length,x={war1:()=>fuel("coal"),war2:()=>fuel("coal","oil"),oil1:()=>fuel("oil"),oil2:()=>fuel("oil","gas"),gas:()=>fuel("gas","coal","ca"),calm:()=>fuel("la","wl","se"),heat:()=>fuel("gas","ca"),black:()=>firmOf(S,p=>R.EAST[p.r])}[id]?.()||0,none=x<.005,p=pct(x);
  if(id==="war1")return[x,none?"<p>Ingen af dine værker fyrer med kul. Denne krise rammer de andre.</p>":`<p>Kul giver <b>${$D(p)}</b> af din sikre strøm.</p>`];
  if(id==="war2")return[x,none?"<p>Ingen af dine værker fyrer med kul eller olie. Denne krise rammer de andre.</p>":`<p>Kul og olie giver <b>${$D(p)}</b> af din sikre strøm.</p>`];
  if(id==="oil1")return[x,none?"<p>Ingen af dine værker fyrer med olie. Denne krise rammer de andre.</p>":`<p>Olie giver <b>${$D(p)}</b> af din sikre strøm.</p>`];
  if(id==="oil2")return[x,none?"<p>Ingen af dine værker fyrer med olie eller gas. Denne krise rammer de andre.</p>":`<p>Olie og gas giver <b>${$D(p)}</b> af din sikre strøm.</p>`];
  if(id==="gas")return[x,none?"<p>Du behøver hverken gas, kul eller kabler. Denne krise rammer de andre.</p>":`<p>Gas, kul og kabler giver <b>${$D(p)}</b> af din sikre strøm.</p>`];
  if(id==="calm")return[x,none?"<p>Du har intet vindværk. Denne krise rammer de andre.</p>":`<p>Vind giver <b>${$D(p)}</b> af din sikre strøm.</p>`];
  if(id==="heat")return[x,none?"<p>Du behøver hverken gas eller kabler. Denne krise rammer de andre.</p>":`<p>Gas og kabler giver <b>${$D(p)}</b> af din sikre strøm.</p>`];
  if(id==="black")return[x*.6,none?"<p>Ingen af dine værker står i øst. Denne krise rammer de andre.</p>":`<p>Værker i øst giver <b>${$D(p)}</b> af din sikre strøm.</p>`];
  if(id==="dry")return[Math.min(1,cables/2),cables?`<p>Du ejer <b>${$D(cables)}</b> af kablerne til udlandet. Deres strøm bliver dyr.</p>`:"<p>Du ejer intet kabel til udlandet. Denne krise rammer de andre.</p>"];
  if(id==="storm")return[Math.min(1,.15+lines*.2),lines===1?"<p>Du ejer <b>én ledning</b> på master. Stormen kan rive den ned.</p>":lines?`<p>Du ejer <b>${$D(lines)} ledninger</b> på master. Stormen kan rive dem ned.</p>`:"<p>Du ejer ingen ledning, men dine husstande er afhængige af de andres ledninger.</p>"];
  if(id==="cyber")return[.6,`<p>Alle dine <b>${$D(n)}</b> værker er afhængige af computere.</p>`];
  const over=a.cover-1;return[Math.max(.05,Math.min(1,.75-over*2.5)),over>=0?`<p>Du har <b>${$D(pct(over))}</b> mere strøm, end den hårdeste aften kræver i dag.</p>`:`<p>I dag mangler du <b>${$D(pct(-over))}</b> af strømmen til den hårdeste aften.</p>`]}
const span=x=>{const a=x.at,b=x.to-1;return a===b?`<p class="o1-s-tl-t">Den kan komme i <b>${$D(a)}</b>.</p>`:`<p class="o1-s-tl-t">Den kan vare fra <b>${$D(a)} til ${$D(b)}</b>.</p>`};
function timeline(S,x){                                           // now, the years between, the years of the crisis
  const n=x.to-S.y+1,l=[];for(let i=0;i<n;i++){const y=S.y+i;l.push(`<i class="${i===0?"now":y>=x.at&&y<x.to?"bad":""}"></i>`)}
  return`<div class="o1-s-tl" aria-hidden="true">${l.join("")}</div>`}
export async function sign(m,ctx){
  const S=ctx.S,x=C.SIGNS[m.id],w=T.SIGNS[m.id],[hard,sentence]=risk(S,m.id),last=x.ways.length-1,mol=S.mol?await import("./cards-mol.js").then(c=>c.SIGNS2[m.id]).catch(()=>null):null;      // mol: what this crisis does to the goods of level 2
  // what each way does to the player's money and trust: tried out on a copy, so that the card can never tell anything else than the rules
  const tryOut=x.ways.map((_,i)=>{const t=R.copy(S);C.choose(t,m.id,[i,last,last,last]);return{money:t.co[0].money-S.co[0].money,trust:t.co[0].trust-S.co[0].trust}}),room=spare(S);
  const card=(v,i)=>{const t=tryOut[i],k=w.ways[v.id],dear=t.money<0&&-t.money>room;return`<button type="button" class="o1-card o1-s-way" data-v="${i}" aria-pressed="false"${dear?' aria-disabled="true"':""}><span class="o1-pic">${$D(ic(ICON[v.id]||"check",28))}</span><b>${$D(k.name)}</b><small>${dear?"For dyrt for dig i dag.":$D(k.line)}</small><span class="o1-val">${Math.abs(t.money)>1e-6?$D(coin(t.money,t.money>0?"o1-up":"",true)):""}${Math.abs(t.trust)>.01?`<small class="${t.trust>0?"o1-up":"o1-down"}">${$D(plus(Math.round(t.trust)))} tillid</small>`:""}</span></button>`};
  const st=stage(ctx,{id:"sign",title:w.name,sub:w.sign,pic:m.id,cls:x.dream?"dream":"",
    body:`<div class="o1-s-block"><div class="o1-s-hit"><b>${$D(w.strike)}</b>${$D(span(x))}</div>${$D(timeline(S,x))}<div class="o1-s-risk ${hard>.5?"bad":hard>.2?"warn":"good"}"><i aria-hidden="true">${$D(ic(hard>.02?"warn":"shield",20))}</i>${$D(sentence)}</div>${mol?`<div class="o1-s-risk o1-s-gd"><i class="o1-l-g" style="--x:0%;--y:0%" aria-hidden="true"></i><p>${$D(mol.strike)}</p></div>`:""}</div><h3 class="o1-s-h">Hvordan forbereder du dig?</h3><div class="o1-list" role="group">${x.ways.map(card).join("")}</div>${mol?$D(story(mol)):""}${$D(story(w))}`,
    foot:go("Vælg en mulighed","go","wait")});
  st.snd("crisis");const b=st.q(".main");b.disabled=true;let pick=-1;
  choice(st,".o1-s-way",v=>{pick=+v;b.disabled=false;const id=x.ways[pick].id,t=tryOut[pick];b.innerHTML=$Z($D(id==="wait"?"Vent og se":t.money<-1e-6?`<span>Gør det for ${$D(num(-t.money))}</span>`:"Gør det"))});
  await st.press(false);const before={...S.co[0]};G.answerSign(S,m,0,pick);save(ctx);
  // what the others do: one after the other
  const picks=S.done[m.id][1],way=c=>x.ways[picks[c]],mineWay=way(0);st.top();if(S.co[0].money<before.money-1e-6)st.snd("coin");
  st.title(w.name,"");st.set(`<h3 class="o1-s-h">Det gør I fire</h3><div class="o1-s-seats">${[0,1,2,3].map(c=>`<div class="o1-s-seat" data-c="${c}">${$D(face(S.co[c]))}<b>${$D(brief(S,c))}</b><span class="o1-s-does">${$D(ic(ICON[way(c).id]||"check",22))}<small>${$D(w.ways[way(c).id].name)}</small></span></div>`).join("")}</div><div class="o1-s-say" hidden></div>${$D(story(w))}`,skipper);skippable(st);
  for(const c of [0,1,2,3]){await st.wait(c?620:250);st.q(`.o1-s-seat[data-c="${c}"]`).classList.add("on");st.snd("vote",{pitch:c})}
  await st.wait(450);
  const ready=mineWay.half||mineWay.safe||mineWay.save,t=mineWay.safe?`<p>Dine ledninger er sikre. Stormen kan bare komme.</p>`:mineWay.half?`<p>Du er klar. Kommer krisen, rammer den dig halvt så hårdt.</p>`:mineWay.save?`<p>Dine husstande sparer på strømmen, når krisen kommer.</p>`:mineWay.id==="keep"?"<p>Dine priser forbliver rolige. Det husker folk.</p>":mineWay.id==="sell"?"<p>Du sælger til den høje pris.</p>":hard<.02?"<p>Du venter, og det har du råd til: Krisen rammer de andre.</p>":"<p>Du venter. Kommer krisen, rammer den dig med fuld kraft.</p>";
  const o=[1,2,3].filter(c=>way(c).id!=="wait").length,u=m.id==="dry"?"":o===0?"<p class=\"o1-soft\">Ingen af de andre forbereder sig.</p>":o===3?"<p class=\"o1-soft\">Alle de tre andre forbereder sig.</p>":o===1?"<p class=\"o1-soft\">Kun én af de andre forbereder sig.</p>":"<p class=\"o1-soft\">To af de andre forbereder sig.</p>";
  const s=st.q(".o1-s-say");s.innerHTML=$Z(t+u);s.hidden=false;s.classList.add(ready?"good":"plain");st.say(t);st.set(undefined,go("Fortsæt"));st.calm();await st.press();await st.close()}

// ---------- three inventions: the smallest company chooses first
const PIC={boiler:"heat",crew:"crew",book:"hand",wind:"wind1",care:"shield",meter:"plug",heat:"homes",line:"mast",mine:"bill",quick:"fast",guild:"wm",money:"money"};
// what a card would mean for the player today, in numbers
function gives(S,k){
  if(k==="money"){const x=C.cash(S,0);return`<p>Du får <b>${$D(num(x))} mio. €</b> med det samme.</p>`}
  const own=S.plants.filter(p=>p.c===0),burn=own.filter(p=>R.KIND[p.k].fuel).length,fx=()=>R.effect(S,0,t=>{t.co[0].perk[k]=1});
  if(R.KIND[k]){const t=R.copy(S);t.co[0].inv[k]=1;let n=0,c=Infinity;for(let r=0;r<R.NR;r++){const a=R.may(t,0,k,r);if(a.ok||a.why==="money"||a.why==="crew"){n++;c=Math.min(c,a.cost)}}
    return n===0?"<p>Du har ingen plads til det i dag. Byg først i et naboområde.</p>":n===1?`<p>Du kunne bygge det i <b>ét område</b> i dag, for ${$D(num(c))}.</p>`:`<p>Du kunne bygge det i <b>${$D(n)} områder</b> i dag, til en pris fra ${$D(num(c))}.</p>`}
  if(k==="boiler")return burn?`<p><b>${$D(burn)} af dine ${$D(own.length)}</b> værker bruger brændsel. Deres afløsere vil bruge mindre.</p>`:"<p>Ingen af dine værker bruger brændsel i dag.</p>";
  if(k==="crew"){const n=R.crews(S.y,S.co[0]);return`<p>Du kunne bygge <b>${$D(n+1)} steder</b> ad gangen, ikke ${$D(n)}.</p>`}
  if(k==="book"){const a=Math.round(S.co[0].trust);return`<p>Tilliden til dig går fra ${$D(a)} til <b>${$D(Math.min(100,a+15))}</b>.</p>`}
  if(k==="care"){const n=own.filter(p=>!R.aged(S,p)&&S.y+10-p.y0>=R.lasts(p.k,R.dec(p.y0))).length,o=own.filter(p=>R.aged(S,p)).length;return o+n?`<p><b>${$D(o+n)} af dine ${$D(own.length)}</b> værker er gamle eller bliver det inden for ti år.</p>`:"<p>Ingen af dine værker bliver gamle i de næste ti år.</p>"}
  if(k==="meter"){const x=fx();return`<p>Din strøm til den hårdeste aften går fra ${$D(pct(Math.min(9,x.cover[0])))} til <b>${$D(pct(Math.min(9,x.cover[1])))}</b> af behovet.</p>`}
  if(k==="heat"){const x=fx().profit;return x>.005?`<p>De værker, du har i dag, ville tjene <b>${$D(num(x))} mere om året</b>.</p>`:"<p>Ingen af de værker, du har i dag, kan sælge varme. Det kunne nye værker.</p>"}
  if(k==="mine"){const x=fx().profit;return x>.005?`<p>De værker, du har i dag, ville spare <b>${$D(num(x))} om året</b>.</p>`:"<p>Ingen af dine værker bruger brændsel i dag.</p>"}
  if(k==="line"){let c=Infinity;for(let l=0;l<R.LINKS.length;l++){const a=R.mayLine(S,0,l);if(a.ok||a.why==="money"||a.why==="crew")c=Math.min(c,a.cost)}return c<Infinity?`<p>Den næste ledning ville koste dig <b>${$D(num(c*.6))}</b> i stedet for ${$D(num(c))}.</p>`:"<p>Du har ingen ledning at bygge i dag.</p>"}
  if(k==="quick")return"<p>Dine husstande får strømmen et år tidligere hver gang.</p>";
  const f=k==="guild"?.7:.85,l=["la","wl","se","su","wm"].filter(z=>R.knows(S,0,z)&&(k!=="wind"||z!=="su")),z=l.sort((a,b)=>R.KIND[b].from-R.KIND[a].from)[0];
  if(z){let c=Infinity;for(let r=0;r<R.NR;r++)if(R.PLACES[r][R.KIND[z].place])c=Math.min(c,R.costOf(z,r,S.y,S,0));const n=T.KINDS[z].name;return`<p>${$D(n)}: <b>${$D(num(c*f))}</b> for ét værk i stedet for ${$D(num(c))}.</p>`}
  return"<p>Det hjælper, hver gang du bygger et vindværk.</p>"}
const cardOf=k=>R.KIND[k]?{pic:k,...(T.PERK[k]||T.KINDS[k])}:{pic:PIC[k]||"research",...T.PERK[k]};
export async function draft(m,ctx){
  const S=ctx.S,t=R.copy(S),n=R.copy(m),cards=[...m.cards];                                              // the rivals before the player choose on a copy; the real game follows when the player has chosen, with the same result
  const card=k=>{const x=cardOf(k);return`<button type="button" class="o1-s-dc" data-v="${k}" aria-pressed="false" disabled><span class="o1-s-dc-in"><span class="o1-s-dc-f"><span class="o1-s-dc-p">${$D(ic(x.pic,46))}</span><b>${$D(x.name)}</b><small>${$D(x.line)}</small></span><span class="o1-s-dc-b" aria-hidden="true"></span></span></button>`};
  const mny=C.cash(S,0),seat=c=>`<li class="o1-s-turn" data-c="${c}">${$D(face(S.co[c],"s"))}<small>${$D(brief(S,c))}</small></li>`;
  const st=stage(ctx,{id:"draft",title:"Tre nye ideer",sub:"Det mindste selskab vælger først.",pic:WIDE()?town(R.age(S.y),"ideas"):"",cls:"a"+R.age(S.y),
    body:`<ol class="o1-s-turns">${m.order.map(seat).join("")}</ol><div class="o1-s-deck" role="group" aria-label="De tre opfindelser">${cards.map(card).join("")}</div><button type="button" class="o1-card o1-s-cash" data-v="money" aria-pressed="false" disabled><span class="o1-pic">${$D(ic("money",26))}</span><b>${$D(T.PERK.money.name)}</b><small>${$D(T.PERK.money.line)}</small><span class="o1-val o1-up">${$D(plus(mny))}</span></button><div class="o1-s-say" aria-live="polite"></div>`,
    foot:skipper});
  skippable(st);st.snd("open");const say=st.q(".o1-s-say");say.innerHTML="<p class=\"o1-soft\">Andre vælger først. Så er det din tur.</p>";
  const turn=c=>st.e.querySelectorAll(".o1-s-turn").forEach(x=>x.classList.toggle("now",+x.dataset.c===c)),of=k=>st.q(`[data-v="${k}"]`);
  // a company takes a card: its emblem lands on it
  const lands=async(c,k,o)=>{const d=of(k),x=cardOf(k),was=st.q(`.o1-s-turn[data-c="${c}"]`);turn(c);await st.wait(c?620:60);const e=el(`<span class="o1-s-own">${$D(emblem(S.co[c],k==="money"?22:44))}</span>`);
    if(k==="money"){let r=d.querySelector(".o1-s-owns");if(!r){r=el('<span class="o1-s-owns"></span>');d.append($Z($D(r)))}r.append($Z($D(e)))}else{d.classList.add("gone");d.dataset.c=S.co[c].style;d.disabled=true;d.querySelector(".o1-s-dc-b").innerHTML=$Z(`${$D(emblem(S.co[c],40))}<b>${$D(brief(S,c))}</b><small>${$D(x.name)}</small>`)}
    if(!still()&&!st.fast){const a=was.getBoundingClientRect(),z=e.getBoundingClientRect();if(k==="money")e.animate([{transform:`translate(${a.left-z.left}px,${a.top-z.top}px)`},{transform:"none"}],{duration:380,easing:"cubic-bezier(.2,.8,.2,1)"})}
    was.classList.add("did");st.snd(k==="money"?"coin":"order",{pan:(c-1.5)/2});
    const y=x.name;say.innerHTML=$Z($D(c===0?`<p>Du tager <b>${$D(y)}</b>.</p>`:k==="money"?`<p>${$D(name(S,c))} tager pengene.</p>`:`<p>${$D(name(S,c))} tager <b>${$D(y)}</b>.</p>`));if(o!==false)await st.wait(780)};
  G.draftStep(t,n,0);for(const c of m.order){if(c===0)break;await st.wait(350);await lands(c,n.took[c])}
  st.calm();turn(0);const left=cards.filter(k=>!Object.values(n.took||{}).includes(k));
  say.innerHTML=$Z($D(left.length===3?"<p><b>Du er den mindste. Du vælger først.</b></p>":left.length===2?"<p><b>Din tur.</b> Tryk på et kort for at se, hvad det betyder for dig.</p>":left.length===1?"<p><b>Din tur.</b> Der er én idé tilbage.</p>":"<p><b>De tre ideer er væk.</b> Pengene er dine.</p>"));st.say(say.innerHTML);
  for(const k of [...left,"money"])of(k).disabled=false;st.set(undefined,go("Vælg et kort","go","wait"));const b=st.q(".main");b.disabled=true;let pick="";
  choice(st,".o1-s-dc:not(.gone),.o1-s-cash",v=>{pick=v;b.disabled=false;const x=cardOf(v);b.innerHTML=$Z($D(v==="money"?"Tag pengene":`<span>Tag ${$D(x.name)}</span>`));if(left.length)say.innerHTML=$Z($D(gives(S,v)))});
  if(!left.length)of("money").click();
  await st.press(false);
  // the answer first, then the show
  G.draftStep(S,m,0);G.draftStep(S,m,0,pick);save(ctx);st.top();st.set(undefined,skipper);skippable(st);for(const x of st.e.querySelectorAll(".o1-s-dc,.o1-s-cash")){x.disabled=true;x.setAttribute("aria-pressed","false")}
  await lands(0,pick);for(const c of m.order.slice(m.order.indexOf(0)+1))await lands(c,m.took[c]);turn(-1);
  const x=cardOf(pick);
  say.innerHTML=($Z($D(pick==="money"?`<p>Du har <b>${$D(num(mny))} mio. €</b> mere.</p>`:`<p>Fra nu af har du <b>${$D(x.name)}</b>. ${$D(x.line)}</p>`)));st.say(say.innerHTML);if(pick!=="money")say.insertAdjacentHTML("afterend",$Z(story(T.PERK[pick])));
  st.set(undefined,go("Fortsæt"));st.calm();await st.press();await st.close()}
/* made by a program from /assets/js/game/one/scenes.js, sha256 d1a47fdbb6a2555c */
