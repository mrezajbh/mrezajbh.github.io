// One Denmark: the first screen, the choice of the home region, what happens when a company is broke, and the end of a game with its charts.
import * as R from "./rules.js";
import * as G from "./game.js";
import {REGION,W as BW,H as BH,INSET} from "./map.js";
import {emblem,ic,el,num,plus,pct,still} from "./kit.js";
import * as T from "./cards.js";
import {LEVELS} from "./cards-mol.js";
import {stage,go,choice,face,name,coin,picture,care,skipper,skippable} from "./scenes.js";
import {shares,account,xOf} from "./charts.js";
let M2=null;const level2=async S=>{M2=S&&S.mol?await import("./end-mol.js"):null;return M2};      // what level 2 adds (end-mol.js); in level 1 it is never loaded

// the strength of the rivals that was chosen last; a first game has calm ones
const LAST="game-one-level",strength=()=>{try{const v=localStorage.getItem(LAST);return v===null?0:Math.max(0,Math.min(2,Math.round(+v)||0))}catch{return 0}},keep=v=>{try{localStorage.setItem(LAST,v)}catch{}return v};
const HOMES=[8,11,4,0],STYLE=["you","engineer","treasurer","forester"],seed=()=>1+Math.floor(Math.random()*1e6);
// the rivals live where they always live; if the player wants one of these regions, that rival moves to the player's usual one
const settle=r=>[r,...HOMES.slice(1).map(h=>h===r?HOMES[0]:h)];

// ---------- the first screen
export async function start(ctx){
  const old=ctx.saved,y=old&&(old.y||ctx.S&&ctx.S.y),snd=ctx.sound;snd&&snd.scene&&snd.scene("title");
  for(;;){
    const st=stage({...ctx,S:null},{id:"start",title:"One Denmark",sub:"",cls:"title",top:false,pic:el(picture("title-t",{w:1500,h:1950,wide:"title-w",cls:"tall",other:"title"})),
      body:`<p class="o1-s-lead">Four energy companies share one country from 1850 to 2050. Win the most crowns before the CO2 account is empty.</p><ul class="o1-s-foes">${["you","engineer","treasurer","forester"].map(s=>`<li>${face(s)}<small>${T.CO[s].short}</small></li>`).join("")}</ul>`,
      foot:`${old?go(y?`<span>Go on in ${y}</span>`:"Go on","resume"):""}<div class="o1-s-two even">${go("Choose region","choose","alt")}${go(old?"New game":"Play","play",old?"alt":"")}</div>`});
    st.e.prepend(el(land([],-1,"o1-s-back")));const x=await st.press(false);
    if(x!=="choose"){await st.close();return x==="resume"?"resume":{homes:[...HOMES],seed:seed(),level:strength()}}
    await st.close();const c=await home(ctx,HOMES[0],ctx.pickRegion?ctx.board:null);if(c)return c}}
// Denmark as 13 shapes: a quiet picture behind the title, and the map on which the home region is chosen
const land=(marks,on,cls="",tap=false)=>`<svg class="o1-s-land ${cls}" viewBox="150 40 3750 3340" ${tap?'role="group" aria-label="The 13 regions"':'aria-hidden="true"'}><rect x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="60" class="in"/>${REGION.map((q,r)=>`<path d="${q.d}" class="${r===on?"on":""}"${tap?` data-r="${r}"`:""}/>`).join("")}${marks.map(([s,r])=>{const[x,y]=REGION[r].at;return`<g transform="translate(${x-95} ${y-95}) scale(7.9)"><circle cx="12" cy="12" r="15" fill="#081624"/><g style="color:var(--o1-${s})" fill="currentColor">${emblem(s).replace(/<svg[^>]*>|<\/svg>/g,"")}</g></g>`}).join("")}</svg>`;
const LEVEL=[["Calm","They often misjudge, and the CO2 account is larger."],["Steady","They plan well."],["Strong","They make few mistakes, and the CO2 account is smaller."]];
// what the region is like as a beginning; all of it comes from the numbers of the game (people, places for stations, neighbours)
const LIKE=["More people than anywhere else in 1850.","Much wind, but it grows slowly.","A river turns a watermill day and night.","A river, and five neighbours to grow into.","It grows fast and has room for nearly everything.","Much wind, and later a cable abroad.","A river, and five neighbours to grow into.","At the border. Later a cable abroad.","In the middle of the country. A good place to learn.","Small, but it grows, and Copenhagen is near.","Two fields for windmills, and later a cable abroad.","The town that grows most. Everybody wants it.","An island with few homes, far from the others."];
function about(r){
  const p=R.PLACES[r],a=R.people(r,1850),b=R.people(r,2050),n=(Math.round(a*1000)*1000).toLocaleString("en-US"),chip=(i,k,s)=>`<li>${ic(i,18)}<b>${k}</b><small>${s}</small></li>`;
  return`<ul class="o1-s-has" aria-label="Room for">${chip("co",p.p,p.p===1?"large station":"large stations")}${chip("wm",p.f,p.f===1?"field":"fields")}${p.w?chip("ww",p.w,"river"):""}${p.s?chip("se",p.s,"sea"):""}</ul><p class="o1-soft">${n} people, and ${num(b/a)} times as many in 2050.</p>`}
// with the board every tap on a region shows what it is like; without it a map of its own stands in the sheet
async function home(ctx,r,B){
  let level=strength(),open=true;
  const st=stage({...ctx,S:null},{id:"home",title:R.NAMES[r],sub:LIKE[r],size:B?"half":"full",top:false,open:!!B,cls:B?"home board":"home",
    body:`${B?"":'<div class="o1-s-map"></div>'}<div class="o1-s-about" aria-live="polite"></div><div class="o1-s-hl"><h3 class="o1-s-h">How strong are the others?</h3><small class="o1-s-lv"></small></div><div class="o1-seg" role="group" aria-label="How strong are the others?">${LEVEL.map(([n],i)=>`<button type="button" data-l="${i}" aria-pressed="${i===level}">${n}</button>`).join("")}</div>`,
    foot:`<div class="o1-s-two">${go("Back","back","alt")}${go("Begin","play")}</div>`});
  const rivals=()=>{const h=settle(r);return[["engineer",h[1]],["treasurer",h[2]],["forester",h[3]],["you",h[0]]]},choose=n=>{r=n;st.snd("tap");show()};
  const show=()=>{const m=st.q(".o1-s-map");if(m){m.innerHTML=land(rivals(),r,"",true);for(const p of m.querySelectorAll("[data-r]")){const n=+p.dataset.r;p.setAttribute("tabindex","0");p.setAttribute("role","button");p.setAttribute("aria-label",R.NAMES[n]);p.setAttribute("aria-pressed",n===r);const f=()=>{choose(n);st.q(`[data-r="${n}"]`).focus({preventScroll:true})};p.addEventListener("click",f);p.addEventListener("keydown",v=>{if(v.key==="Enter"||v.key===" "){v.preventDefault();f()}})}}
    if(B){const S=G.begin({seed:7,homes:settle(r),level:1});S.last=R.year(R.copy(S),true).last;B.set&&B.set(S,{quiet:true});B.mark&&B.mark({regions:R.NAMES.map((_,q)=>({r:q,text:q===r?"You":""})),lines:[]})}
    st.title(R.NAMES[r],LIKE[r]);const f=HOMES.indexOf(r);st.q(".o1-s-about").innerHTML=about(r)+(f>0?`<p class="o1-soft">${T.CO[STYLE[f]].name} begins in ${R.NAMES[HOMES[0]]} instead.</p>`:"");st.q(".o1-s-lv").textContent=LEVEL[level][1]};
  show();let hint=null;if(B){const z=st.e.parentElement,b=z.querySelector(".o1-board");hint=el('<p class="o1-s-hint">Tap the region where you want to begin.</p>');z.append(hint);z.classList.add("pick");hint.style.top=Math.max(8,b?b.getBoundingClientRect().top-z.getBoundingClientRect().top-hint.offsetHeight-4:8)+"px";B.go&&B.go(null,st.view());(async()=>{while(open){const n=await ctx.pickRegion();if(open&&Number.isInteger(n)&&n>=0&&n<R.NR&&n!==r)choose(n)}})()}
  for(const b of st.e.querySelectorAll("[data-l]"))b.addEventListener("click",()=>{level=+b.dataset.l;for(const x of st.e.querySelectorAll("[data-l]"))x.setAttribute("aria-pressed",x===b);st.snd("tap");st.q(".o1-s-lv").textContent=LEVEL[level][1]});
  const x=await st.press(false);open=false;if(hint){hint.parentElement.classList.remove("pick");hint.remove()}if(B){B.mark&&B.mark(null);B.go&&B.go(null)}await st.close();return x==="back"?null:{homes:settle(r),seed:seed(),level:keep(level)}}

// ---------- broke: what happened, what cost the most, how it goes on
const COST={fuel:["fuel","Fuel"],bought:["power","Power from the market"],hire:["shield","Hired power"],keep:["work","Care for the stations"],lines:["mast","Lines"],interest:["money","Interest"]};
export async function broke(ctx){
  await level2(ctx.S);if(M2)Object.assign(COST,Object.fromEntries(Object.entries(M2.COST2).map(([k,v])=>[k,[v[0],v[1]]])));
  const S=ctx.S,n=(S.news.find(x=>x[0]==="broke"&&x[1].c===0)||[0,{n:0}])[1].n,a=S.last&&S.last.acc[0]||{},l=Object.keys(COST).map(k=>[k,-(a[k]||0)]).filter(x=>x[1]>0).sort((p,q)=>q[1]-p[1]).slice(0,3),top=l.length?l[0][1]:1,ICONS={fuel:"heat",bought:"power",hire:"shield",keep:"crew",lines:"mast",interest:"money"};
  const st=stage(ctx,{id:"broke",title:"Your company is broke",sub:"You owed more than two years of bills.",pic:"",cls:"broke",
    body:`<div class="o1-s-say bad"><p>${n===0?"Half of your homes left.":n===1?"The council sold one of your stations, and half of your homes left.":`The council sold ${n} of your stations, and half of your homes left.`}</p><p class="o1-soft">You begin again without debt.</p></div>${l.length?`<h3 class="o1-s-h">What cost you most last year</h3><ul class="o1-s-costs">${l.map(([k,v])=>`<li>${ic(ICONS[k]||COST[k][0],22)}<b>${COST[k][1]}</b><span class="o1-meter"><i style="width:${Math.max(3,100*v/top)}%"></i></span><span class="o1-num">${num(v)}</span></li>`).join("")}</ul>`:""}<h3 class="o1-s-h">What helps now</h3><ul class="o1-s-tips"><li>${ic("clock",22)}<p>Give one order at a time until your money is above zero.</p></li><li>${ic("tag",22)}<p>One price step up brings money. Your homes will grumble a little.</p></li><li>${ic("co",22)}<p>A small company pays half for a new station.</p></li>${M2?M2.worksTip(S):""}</ul>`,foot:go("Begin again")});
  st.snd("lost");await st.press();await st.close()}

// ---------- the end
// the way to the other level (answer "other"): after level 1 a card with a picture under the result, after level 2 a quiet button at the bottom
const DOOR={1:()=>`<button type="button" class="o1-e-door" data-to="other"><span class="o1-sc-pic"><img data-src="assets/img/game/one/s-level2" alt="" width="1074" height="600" decoding="async"></span><span class="o1-e-dt"><small>Next level</small><b>${LEVELS[2].name}</b><span>${LEVELS[2].years}</span><span>${LEVELS[2].line}</span></span><span class="o1-e-dg" aria-hidden="true">${ic("next",26)}</span></button>`,
  2:()=>`<button type="button" class="o1-b quiet" data-to="other">${ic("la",20)}<span>Level 1: Light</span></button>`};
const span=(S,a,b)=>{const p=S.hist.find(x=>x[0]===a),q=S.hist.find(x=>x[0]===b);return p&&q?q[5]-p[5]:0};
function reasons(S,how){                                           // what decided the game: at most three sentences, all made from the numbers of this game
  const l=[],h=S.hist||[],t=G.table(S),win=t[0].c,all=[0,1,2,3].map(c=>S.co[c].crowns),count=(c,k)=>all[c].filter(x=>x[1]===k).length,late=S.y>=2050?[0,1,2,3].map(c=>R.sum(all[c].filter(x=>x[0]===2050).map(x=>x[2]))):[0,0,0,0],before=t.map(x=>({c:x.c,p:x.points-late[x.c]})).sort((a,b)=>b.p-a.p);
  if(how==="lost"){
    const g=[[1850,1890],[1890,1930],[1930,1970],[1970,2010],[2010,2050]].map(([a,b],i)=>{const f=h.filter(x=>x[0]>=a&&x[0]<=b);return[f.length>1?f[f.length-1][5]-(i?f[0][5]:0):0,a,Math.min(b,S.y)]}).sort((a,b)=>b[0]-a[0])[0];
    if(g&&g[0]>0)l.push(`<p>Most of it went up between ${g[1]} and ${g[2]}: ${num(g[0],3)} million tonnes.</p>`);
    const p=S.done.co2,q=S.done.coal;l.push(!p||!p[1]?"<p>The council never put a price on CO2.</p>":"<p>The price on CO2 came too late or was too low.</p>");if(q&&!q[1])l.push("<p>The council voted to go on with coal.</p>");
    const k=S.plants.filter(x=>R.KIND[x.k].fuel==="coal").length;if(k)l.push(k===1?"<p>One coal station was still running at the end.</p>":`<p>${k} coal stations were still running at the end.</p>`);return l.slice(0,3)}
  const w=win===0;
  if(before[0].c!==win&&late[win])l.push(w?`<p>${name(S,before[0].c)} led until the last week. It gave you ${late[0]} points.</p>`:before[0].c===0?`<p>You led until the last week. It gave ${late[win]} points to somebody else.</p>`:`<p>${name(S,win)} was behind until the last week, which gave ${late[win]} points.</p>`);
  else{const k=["big","safe","cheap","clean"].map(k=>[count(win,k),k]).sort((a,b)=>b[0]-a[0])[0];if(k[0]>1)l.push(w?{big:`<p>You were the largest ${k[0]} times.</p>`,safe:`<p>You were the safest ${k[0]} times.</p>`,cheap:`<p>You were the cheapest ${k[0]} times.</p>`,clean:`<p>You were the cleanest ${k[0]} times.</p>`}[k[1]]:{big:`<p>${name(S,win)} was the largest ${k[0]} times.</p>`,safe:`<p>${name(S,win)} was the safest ${k[0]} times.</p>`,cheap:`<p>${name(S,win)} was the cheapest ${k[0]} times.</p>`,clean:`<p>${name(S,win)} was the cleanest ${k[0]} times.</p>`}[k[1]])}
  if(h.length){const top=h.reduce((a,b)=>b[1]>a[1]?b:a),end=100*R.homesOf(S,0);const mis=["big","safe","cheap","clean"].filter(k=>!count(0,k));
    if(!w&&mis.length&&mis.length<4){const k=mis[0];l.push({big:"<p>You were never the largest company.</p>",safe:"<p>You never won the crown for the safest power.</p>",cheap:"<p>You never won the crown for the lowest price.</p>",clean:"<p>You never won the crown for the cleanest air.</p>"}[k])}
    l.push(top[1]/10-end>3?`<p>In ${top[0]} you served ${Math.round(top[1]/10)}% of all homes, at the end ${Math.round(end)}%.</p>`:`<p>At the end you serve ${Math.round(end)}% of all homes, as many as ever.</p>`)}
  const coal=S.done.coal,left=R.limit(S)-S.used;l.push(coal&&coal[1]&&left<500?`<p>The law of ${coal[0]} against coal saved the CO2 account.</p>`:`<p>${num(left,3)} million tonnes are left in the CO2 account.</p>`);return l.slice(0,3)}
export async function end(ctx,how){
  await level2(ctx.S);const S=ctx.S,t=G.table(S),lost=how==="lost",win=t[0].c,place=t.findIndex(x=>x.c===0),E=T.END||{},styles=S.co.map(o=>o.style),h=[...(S.hist||[]).filter(x=>x[0]<S.y),G.row(S)];ctx.sound&&ctx.sound.end&&ctx.sound.end(!lost&&win===0);
  const title=lost?E.lost&&E.lost.title||"The CO2 account is empty":win===0?E.first&&E.first.title||"You win":`${name(S,win)} wins`,sub=lost?`In ${S.y} all four companies lose.`:win===0?E.first&&E.first.text||"200 years, and nobody did it better.":place===3?E.last&&E.last.text||"You are the fourth of four.":place===2?E.third&&E.third.text||"You are the third of four.":E.second&&E.second.text||"You are the second of four.";
  const say=M2&&!lost?M2.words(place,win):[],heads=M2?`<th scope="col">Fertiliser</th><th scope="col">Fuel</th>`:"",cells=r=>M2?`<td>${Math.round((r[10]||0)/10)}%</td><td>${Math.round((r[11]||0)/10)}%</td>`:"";
  const crowns=c=>{if(M2)return M2.crowns(S,c);const n={};for(const[,k]of S.co[c].crowns)n[k]=(n[k]||0)+1;const I={big:"hm",safe:"shield",cheap:"tag",clean:"leaf"};return Object.keys(I).filter(k=>n[k]).map(k=>`<span>${ic(I[k],16)}${n[k]}</span>`).join("")||"<span>no crown</span>"};
  const row=(x,i)=>`<li class="o1-s-fin${x.c===0?" me":""}" data-i="${i}"><b class="o1-s-pl">${lost?"":i+1}</b>${face(S.co[x.c])}<div><b>${T.CO[S.co[x.c].style].name}</b><small class="o1-s-cr">${crowns(x.c)}</small></div><span class="o1-s-hm"><b>${pct(x.homes)}</b><small>homes</small></span><span class="o1-s-pt"><b>${x.points}</b><small>${x.points===1?"point":"points"}</small></span></li>`;
  const st=stage(ctx,{id:"end",title:say[0]||title,sub:say[1]||sub,pic:lost?"lost":"won",cls:(M2?"end two ":"end ")+(lost?"lost":"won"),top:false,
    body:`<ol class="o1-s-table">${t.map(row).join("")}</ol><div class="o1-s-more">${M2?"":DOOR[1]()}<h3 class="o1-s-h">What decided the game</h3><div class="o1-s-why">${(M2?M2.reasons(S,how,reasons):reasons(S,how)).join("")}</div>${M2?M2.lab(S):""}${h.length>2?`<h3 class="o1-s-h">${M2?"The homes since 1890":"200 years of homes"}</h3><div class="o1-s-chart a"></div>${M2?`<h3 class="o1-s-h">Made in Denmark <small>part of what the country needs</small></h3><div class="o1-s-chart g"></div>`:""}<h3 class="o1-s-h">The CO2 account <small>limit ${num(R.limit(S),4)} million tonnes</small></h3><div class="o1-s-chart b"></div><div class="o1-s-read" aria-hidden="true"></div><div class="o1-s-slide y"><input type="range" min="0" max="${h.length-1}" value="${h.length-1}" step="1" aria-label="Year"></div><details class="o1-s-tab"><summary>The numbers as a table</summary><div><table><thead><tr><th scope="col">Year</th>${styles.map(s=>`<th scope="col">${T.CO[s].short}</th>`).join("")}<th scope="col">CO2</th>${heads}</tr></thead><tbody>${h.filter((r,i)=>i%4===1||i===h.length-1).map(r=>`<tr><th scope="row">${r[0]}</th>${[1,2,3,4].map(i=>`<td>${Math.round(r[i]/10)}%</td>`).join("")}<td>${num(r[5],3)}</td>${cells(r)}</tr>`).join("")}</tbody></table></div></details>`:""}${M2?`<div class="o1-e-out"><button type="button" class="o1-b quiet" data-to="look">Look at the board</button>${DOOR[2]()}</div>`:`<button type="button" class="o1-b quiet" data-to="look">Look at the board</button>`}</div>`,
    foot:skipper});skippable(st);
  const paint=()=>{const w=Math.min(620,st.body.clientWidth-parseFloat(getComputedStyle(st.body).paddingLeft)*2);if(h.length<3||w<50)return;st.q(".o1-s-chart.a").innerHTML=shares(h,styles,{w,h:170});st.q(".o1-s-chart.b").innerHTML=account(h,R.limit(S),{w,h:112});if(M2)st.q(".o1-s-chart.g").innerHTML=M2.goods(h,{w});const r=st.q('input[type="range"]'),read=()=>{const q=h[+r.value],x=xOf(h,q[0],w);for(const u of st.e.querySelectorAll(".o1-s-chart .cu")){u.setAttribute("x1",x);u.setAttribute("x2",x)}r.style.setProperty("--v",100*r.value/(h.length-1)+"%");st.q(".o1-s-read").innerHTML=`<b>${q[0]}</b>${styles.map((s,c)=>`<span>${emblem(s,14)}${Math.round(q[1+c]/10)}%</span>`).join("")}${(c=>M2?M2.readGoods(q,c):c)(`<span>${ic("co2",18)}${num(q[5],3)}</span>`)}`;r.setAttribute("aria-valuetext",`${q[0]}: you ${Math.round(q[1]/10)}% of all homes, CO2 so far ${num(q[5],3)} million tonnes${M2?M2.sayGoods(q):""}`)};r.oninput=read;read();
    for(const u of st.e.querySelectorAll(".o1-s-chart svg")){const f=v=>{const b=u.getBoundingClientRect();r.value=Math.round(Math.max(0,Math.min(1,(v.clientX-b.left)/(b.width-34)))*(h.length-1));read()};u.addEventListener("pointerdown",f);u.addEventListener("pointermove",v=>{if(v.pointerType==="mouse"||v.buttons)f(v)})}};
  paint();addEventListener("resize",paint);if(M2)M2.wire(ctx,st);
  // the table fills from the fourth to the first
  const more=st.q(".o1-s-more"),rows=[...st.e.querySelectorAll(".o1-s-fin")];st.e.classList.add("wait");more.hidden=true;
  if(lost){st.snd("lost");await st.wait(900);rows.forEach(r=>r.classList.add("on"))}else for(let i=3;i>=0;i--){await st.wait(i===0?1300:650);rows[i].classList.add("on");st.snd(i?"vote":t[0].c===0?"won":"crown",{pitch:(3-i)*2})}
  await st.wait(500);st.e.classList.remove("wait");more.hidden=false;st.set(undefined,`<div class="o1-s-two">${go("Other region","new","alt")}${go("Play again","again")}</div>`);paint();st.say(`${say[0]||title}. ${say[1]||sub}`);st.calm();const x=await st.press();removeEventListener("resize",paint);await st.close();return x}
