// One Denmark: the first screen. Two levels as two cards, the page of a level (picture, what it is about, "Play"), and the choice of the home region on the board.
//   start(ctx) → {resume:1|2} (go on with the saved game of this level) | {mol, homes, seed, level} (a new game; mol: level 2)
//   ctx also has: saves {1: state or null, 2: state or null}, want (0: the choice of the two levels, 1 or 2: the page of this level opens at once), demo(l) (board and bars show a fresh game of level l that nobody plays)
import * as R from "./rules.js";
import * as G from "./game.js";
import * as M from "./mol.js";
import {REGION,INSET} from "./map.js";
import {emblem,ic,el,num,still,good} from "./kit.js";
import * as T from "./cards.js";
import {LEVELS} from "./cards-mol.js";
import {stage,go,face,picture} from "./scenes.js";

// the strength of the rivals that was chosen last; a first game has calm ones
const LAST="game-one-level",strength=()=>{try{const v=localStorage.getItem(LAST);return v===null?0:Math.max(0,Math.min(2,Math.round(+v)||0))}catch{return 0}},keep=v=>{try{localStorage.setItem(LAST,v)}catch{}return v};
const HOMES=[8,11,4,0],STYLE=["you","engineer","treasurer","forester"],seed=()=>1+Math.floor(Math.random()*1e6);
// level 1: the rivals live where they always live; if the player wants one of these regions, that rival moves to the player's usual one. In level 2 the rules find three regions that make a fair start
const settle=r=>[r,...HOMES.slice(1).map(h=>h===r?HOMES[0]:h)];
const fresh=(l,r,s,level)=>l===2?{mol:true,homes:[r],seed:s,level}:{homes:settle(r),seed:s,level};
// from one page to the next: the picture of the card grows into the picture of the page where the browser can do that
const turn=async f=>{if(still()||!document.startViewTransition||!document.querySelector(".o1-sheet"))return f();try{const t=document.startViewTransition(f);t.finished.catch(()=>{});await t.updateCallbackDone}catch{}};

// a page that takes the place of another one: the reading and the keys begin at its title
const top=st=>{const h=st.e.querySelector("h2");if(h&&!st.e.contains(document.activeElement))h.focus({preventScroll:true})};

export async function start(ctx){
  const saves=ctx.saves||{1:ctx.saved||null,2:null},x=ctx.sound;x&&x.scene&&x.scene("title");let l=ctx.want||0;
  for(;;){if(!l){const a=await levels(ctx,saves);if(a.resume)return a;l=a.level}const b=await level(ctx,l,saves[l]);if(b)return b;l=0}}

// ---------- two levels, two cards. A card opens the page of its level; a game that waits goes on with one tap
// (the mark "New" stays until level 2 was played once)
const played=()=>{try{return localStorage.getItem("game-one-2-known")==="1"}catch{return false}};
async function levels(ctx,saves){
  const card=(l,pic)=>{const w=LEVELS[l],s=saves[l];return`<li class="o1-lv" data-l="${l}"><button type="button" class="o1-lv-b" data-to="open${l}"><span class="o1-sc-pic o1-lv-p"><img data-src="assets/img/game/one/s-${pic}" alt="" width="1074" height="600" decoding="async"></span><span class="o1-lv-t"><small>${l===1?"<span>Level 1</span>":s||played()?"<span>Level 2</span>":"<span>Level 2</span><i class=\"o1-lv-new\">New</i>"}</small><b>${w.name}</b><span class="o1-lv-y">${w.years}</span><span class="o1-lv-l">${w.line}</span></span>${s?"":`<span class="o1-lv-go" aria-hidden="true">${ic("next",26)}</span>`}</button>${s?`<button type="button" class="o1-b main o1-lv-r" data-to="resume${l}">${ic("play",20)}<span>Go on in ${s.y}</span></button>`:""}</li>`};
  let st;await turn(()=>{st=stage({...ctx,S:null},{id:"start",title:"One Denmark",sub:"Four companies, one country. Two levels.",cls:"levels",top:false,body:`<ul class="o1-lvs">${card(1,"title")}${card(2,"level2")}</ul>`})});
  st.e.prepend(el(land([],-1,"o1-s-back")));top(st);const a=await st.press(false),l=+a.slice(-1);
  if(a.startsWith("resume")){await st.close();return{resume:l}}
  const p=st.q(`[data-l="${l}"] .o1-lv-p`);if(p)p.style.viewTransitionName="o1-level";return{level:l}}

// ---------- the page of a level
const ABOUT={
  1:()=>`<p class="o1-s-lead">Four energy companies share one country from 1850 to 2050. Win the most crowns before the CO2 account is empty.</p>`,
  2:()=>`<ul class="o1-lv-new3"><li>${good("tech",40)}<p>Seven contests, each for one reaction. Whoever understands it best wins the patent.</p></li><li>${good("bread",40)}<p>Works turn power, water, air and CO2 into fertiliser and fuel.</p></li><li>${good("goods",40)}<p>Three crowns: energy, technology and prosperity.</p></li></ul>`};
// (a tablet held upright has the upright picture too)
const UP=()=>matchMedia("(orientation:portrait) and (max-width:999px)").matches,PIC=[["title"],["title"],["level2"]].map(([n])=>()=>picture(n+"-t",{w:1500,h:1950,wide:UP()?"":n+"-w",cls:"tall",other:n}));
async function level(ctx,l,old){
  for(;;){
    let st;await turn(()=>{st=stage({...ctx,S:null},{id:"start",title:`<small class="o1-lv-k">${l===1?"One Denmark, level 1":"One Denmark, level 2"}</small>${LEVELS[l].name}`,sub:"",cls:"title lv"+l+(old?" old":""),top:false,pic:el(PIC[l]()),
      body:`${ABOUT[l]()}<ul class="o1-s-foes">${STYLE.map(s=>`<li>${face(s)}<small>${T.CO[s].short}</small></li>`).join("")}</ul>`,
      foot:`${old?go(old.y?`<span>Go on in ${old.y}</span>`:"Go on","resume"):""}<div class="o1-s-two even">${go("Choose region","choose","alt")}${go(old?"New game":"Play","play",old?"alt":"")}</div>`});
      (st.q(".o1-sh")||st.e.firstElementChild).before(el(`<button type="button" class="o1-i o1-lv-back" data-to="back" aria-label="Both levels">${ic("back",22)}</button>`));const p=st.q(".o1-sc-pic");if(p)p.style.viewTransitionName="o1-level"});
    st.e.prepend(el(land([],-1,"o1-s-back")));top(st);const x=await st.press(false);
    if(x==="back")return null;
    if(x!=="choose"){await st.close();return x==="resume"?{resume:l}:fresh(l,HOMES[0],seed(),strength())}
    await st.close();const c=await home(ctx,l,HOMES[0],ctx.pickRegion?ctx.board:null);if(c)return c}}
// Denmark as 13 shapes: a quiet picture behind the title, and the map on which the home region is chosen
const land=(marks,on,cls="",tap=false)=>`<svg class="o1-s-land ${cls}" viewBox="150 40 3750 3340" ${tap?'role="group" aria-label="The 13 regions"':'aria-hidden="true"'}><rect x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="60" class="in"/>${REGION.map((q,r)=>`<path d="${q.d}" class="${r===on?"on":""}"${tap?` data-r="${r}"`:""}/>`).join("")}${marks.map(([s,r])=>{const[x,y]=REGION[r].at;return`<g transform="translate(${x-95} ${y-95}) scale(7.9)"><circle cx="12" cy="12" r="15" fill="#081624"/><g style="color:var(--o1-${s})" fill="currentColor">${emblem(s).replace(/<svg[^>]*>|<\/svg>/g,"")}</g></g>`}).join("")}</svg>`;

// ---------- the home region and the strength of the rivals
const CALM=["They often misjudge, and the CO2 account is larger.","They often misjudge."],STRONG=["They make few mistakes, and the CO2 account is smaller.","They make few mistakes."];
const lines=l=>{const m=l===2?M.RULE2.limits:R.RULE.limits;return[["Calm",CALM[m[0]>m[1]?0:1]],["Steady","They plan well."],["Strong",STRONG[m[2]<m[1]?0:1]]]};
// what the region is like as a beginning; all of it comes from the numbers of the game (people, places for stations, neighbours)
const LIKE=["More people than anywhere else in 1850.","Much wind, but it grows slowly.","A river turns a watermill day and night.","A river, and five neighbours to grow into.","It grows fast and has room for nearly everything.","Much wind, and later a cable abroad.","A river, and five neighbours to grow into.","At the border. Later a cable abroad.","In the middle of the country. A good place to learn.","Small, but it grows, and Copenhagen is near.","Two fields for windmills, and later a cable abroad.","The town that grows most. Everybody wants it.","An island with few homes, far from the others."];
const LIKE2={0:"Many homes from the first day.",11:"More people than anywhere else, and it grows most."};
function about(l,r){
  const y=l===2?1890:1850,p=R.PLACES[r],a=R.people(r,y),b=R.people(r,2050),n=(Math.round(a*1000)*1000).toLocaleString("en-US"),chip=(i,k,s)=>`<li>${ic(i,18)}<b>${k}</b><small>${s}</small></li>`;
  return`<ul class="o1-s-has" aria-label="Room for">${chip("co",p.p,p.p===1?"large station":"large stations")}${chip("wm",p.f,p.f===1?"field":"fields")}${p.w?chip("ww",p.w,"river"):""}${p.s?chip("se",p.s,"sea"):""}${l===2?chip("flask",1,"yard for a works"):""}</ul><p class="o1-soft">${n} people, and ${num(b/a)} times as many in 2050.</p>`}
// with the board every tap on a region shows what it is like; without it a map of its own stands in the sheet
async function home(ctx,l,r,B){
  let level=strength(),open=true;const sd=seed(),like=()=>l===2&&LIKE2[r]||LIKE[r],LEVEL=lines(l);ctx.demo&&ctx.demo(l);
  const st=stage({...ctx,S:null},{id:"home",title:R.NAMES[r],sub:like(),size:B?"half":"full",top:false,open:!!B,cls:B?"home board":"home",
    body:`${B?"":'<div class="o1-s-map"></div>'}<div class="o1-s-about" aria-live="polite"></div><div class="o1-s-hl"><h3 class="o1-s-h">How strong are the others?</h3><small class="o1-s-lv"></small></div><div class="o1-seg" role="group" aria-label="How strong are the others?">${LEVEL.map(([n],i)=>`<button type="button" data-l="${i}" aria-pressed="${i===level}">${n}</button>`).join("")}</div>`,
    foot:`<div class="o1-s-two">${go("Back","back","alt")}${go("Begin","play")}</div>`});
  // the start that the player sees is the one that is played
  const begin=()=>G.begin({...fresh(l,r,sd,level),...(l===1?{seed:7,level:1}:{})}),choose=n=>{r=n;st.snd("tap");show()};
  const show=()=>{const S=begin(),m=st.q(".o1-s-map");
    if(m){m.innerHTML=land([1,2,3,0].map(c=>[S.co[c].style,S.co[c].home]),r,"",true);for(const p of m.querySelectorAll("[data-r]")){const n=+p.dataset.r;p.setAttribute("tabindex","0");p.setAttribute("role","button");p.setAttribute("aria-label",R.NAMES[n]);p.setAttribute("aria-pressed",n===r);const f=()=>{choose(n);st.q(`[data-r="${n}"]`).focus({preventScroll:true})};p.addEventListener("click",f);p.addEventListener("keydown",v=>{if(v.key==="Enter"||v.key===" "){v.preventDefault();f()}})}}
    if(B){S.last=R.year(R.copy(S),true).last;B.set&&B.set(S,{quiet:true});B.mark&&B.mark({regions:R.NAMES.map((_,q)=>({r:q,text:q===r?"You":""})),lines:[]})}
    st.title(R.NAMES[r],like());const f=HOMES.indexOf(r);st.q(".o1-s-about").innerHTML=about(l,r)+(l===1&&f>0?`<p class="o1-soft">${T.CO[STYLE[f]].name} begins in ${R.NAMES[HOMES[0]]} instead.</p>`:"");st.q(".o1-s-lv").textContent=LEVEL[level][1]};
  show();let hint=null;if(B){const z=st.e.parentElement,b=z.querySelector(".o1-board");hint=el('<p class="o1-s-hint">Tap the region where you want to begin.</p>');z.append(hint);z.classList.add("pick");hint.style.top=Math.max(8,b?b.getBoundingClientRect().top-z.getBoundingClientRect().top-hint.offsetHeight-4:8)+"px";B.go&&B.go(null,st.view());(async()=>{while(open){const n=await ctx.pickRegion();if(open&&Number.isInteger(n)&&n>=0&&n<R.NR&&n!==r)choose(n)}})()}
  for(const b of st.e.querySelectorAll("[data-l]"))b.addEventListener("click",()=>{level=+b.dataset.l;for(const x of st.e.querySelectorAll("[data-l]"))x.setAttribute("aria-pressed",x===b);st.snd("tap");st.q(".o1-s-lv").textContent=LEVEL[level][1]});
  const x=await st.press(false);open=false;if(hint){hint.parentElement.classList.remove("pick");hint.remove()}if(B){B.mark&&B.mark(null);B.go&&B.go(null)}await st.close();return x==="back"?null:fresh(l,r,sd,keep(level))}
