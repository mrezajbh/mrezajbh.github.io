// One Denmark: the hardest week at the end of an age. First the forecast and one decision (a reserve), then seven days and nights on the dark board, then who came through, the four crowns, and the door to the next age.
import * as R from "./rules.js";
import * as W from "./week.js";
import * as G from "./game.js";
import * as E from "../engine.js";
import {emblem,ic,el,num,plus,pct,still} from "./kit.js";
import * as T from "./cards.js";
import {stage,go,choice,face,name,coin,story,quote,spare,save,skipper,skippable,town,care} from "./scenes.js";
import {weekChart,dates,weekday} from "./charts.js";
let M2=null;      // week-mol.js: what level 2 has more; fetched only in a game of level 2

// LIT: homes that sit in the dark for less than this part of the week (five minutes) count as lit, as in the rules (week.js)
const HOURS=W.STEPS*3,LIT=.0005,brief=(S,c)=>T.CO[S.co[c].style].short;
// the stations that will fail: the largest ones of the country (the rules: week.js, accidents). In the first age the largest one only runs at half. A copy, so that the chance of the game stays untouched
const failing=S=>W.accidents(R.copy(S));
// what may come: the same week with the accident at seven different times (the rules decide the hour by chance; here the chance is set by hand); shown rounded up, so that the week is never worse than the forecast. Hours in the dark for a home of the player, and the part of the need that must be borrowed
const chance=q=>Number(BigInt(Math.floor(q*2147483647))*1407677000n%2147483647n);
function outlook(S,x){let dark=0,short=0;for(const q of [.02,.18,.34,.5,.66,.82,.98]){const t=R.copy(S);t.rnd=chance(q);const w=W.week(t,[x,0,0,0]);dark=Math.max(dark,w.dark[0]*HOURS);short=Math.max(short,w.short[0])}return{dark,short}}
// where the player's homes are in most danger: the joined part with the least power for its need
function danger(S){const g=R.joined(S),all=R.sum(S.h[0].map((h,r)=>h*R.needOf(r,S.y)));let best=null;for(const q of new Set(g)){let mine=0,need=0,firm=0,at=-1,top=0,n=0;for(let r=0;r<R.NR;r++)if(g[r]===q){n++;const w=R.needOf(r,S.y),m=S.h[0][r]*w;mine+=m;for(let c=0;c<4;c++)need+=S.h[c][r]*w;if(m>top){top=m;at=r}}for(const p of S.plants)if(g[p.r]===q)firm+=R.firm(p,S.y,S);if(mine>.03*all&&need>0&&(!best||firm/need<best.v))best={v:firm/need,r:at,alone:n===1}}return best}
// evening, night, a short grey day: 0 day … 1 night
const night=i=>{const h=(i%8)*3+1.5;return .76+.24*Math.cos((h-1)/24*2*Math.PI)};

export async function week(m,ctx){
  if(ctx.S.mol)M2=await import("./week-mol.js");
  const S=ctx.S,B=ctx.board,F=W.forecast(S),need=F.steps.map(s=>s.need[0]),have=F.steps.map(s=>s.have[0]),base=R.sum(S.h[0].map((h,r)=>h*R.needOf(r,S.y))),fail=failing(S),own=fail.filter(h=>h.c===0),mine=own.length>0,gone=R.sum(own.map(h=>R.firm(S.plants.find(p=>p.id===h.id),S.y,S)*h.part)),low=mine?have.map(v=>Math.max(0,v-gone)):null;
  const hyd=S.mol?M2.plain(S,F):null,rests=S.mol&&S.plants.some(p=>p.c===0&&R.KIND[p.k].mol&&p.k!=="hy");
  const worst=a=>Math.min(...a.map((v,i)=>(v-need[i])/(need[i]+1e-9))),room=spare(S),cost=x=>W.reserveCost(S,0,x),before=R.copy(S),st0=R.standing(S);
  let x=0;const st=stage(ctx,{id:"week",title:"The hardest week",sub:`The real weather of ${dates(F.w)}`,size:"tall",top:false,body:"",foot:go("Let the week begin"),cls:"fore"});
  const wide=()=>st.body.clientWidth-32;
  const ways=[0,.1,.2,.3].map(v=>{const c=cost(v),dear=c>0&&c>room;return`<button type="button" class="o1-s-res" data-v="${v}" aria-pressed="${v===0}"${dear?' aria-disabled="true"':""}><b${v?' dir="ltr"':""}>${v?`+${Math.round(100*v)}%`:"None"}</b>${v?coin(c):"<small>free</small>"}</button>`}).join("");
  st.set(`<ul class="o1-s-key"><li><i class="n"></i>Your need</li><li><i class="p"></i>Your power</li><li><i class="m"></i>Missing</li>${hyd?'<li><i class="h"></i>From hydrogen</li>':""}${mine?'<li><i class="l"></i>If it fails</li>':""}</ul><div class="o1-s-chart"></div>
    ${fail.length?`<div class="o1-s-fail">${ic("warn",22)}<div>${fail.length>1?fail.length===2?"<p>The two largest stations always fail for a day:</p>":fail.length===3?"<p>The three largest stations always fail for a day:</p>":"<p>The four largest stations always fail for a day:</p>":fail[0].part<1?"<p>The largest engine always runs at half for a day:</p>":"<p>The largest station always fails for a day:</p>"}<ul>${fail.map(h=>`<li class="${h.c===0?"me":""}">${emblem(S.co[h.c],18)}<span>${T.KINDS[h.k].name}, ${R.NAMES[h.r]}</span>${h.c===0?" <b>yours</b>":""}</li>`).join("")}</ul></div></div>`:""}
    <div class="o1-s-state" aria-live="polite"></div>
    <h3 class="o1-s-h">Rent a reserve for this week? <small>in million €</small></h3><div class="o1-s-ress" role="group" aria-label="Reserve">${ways}</div><p class="o1-rule">Rule of the game: if you lack power, you borrow it from the others and pay for it. If nobody has any, your homes go dark.</p>${rests?'<p class="o1-rule">Works stand still this week. All power goes to the homes.</p>':""}`);
  let first=true;const seen={},draw=()=>{st.q(".o1-s-chart").innerHTML=weekChart({w:wide(),h:innerHeight<560?84:Math.round(Math.min(168,innerHeight*(fail.length>2?.15:.2))),at:F.w,need,have,extra:x*base,low,hyd});
    const s=st.q(".o1-s-state"),tell=()=>{if(!s.isConnected)return;const o=seen[x]??=outlook(before,x),z=o.dark>=.08?danger(before):null;s.className="o1-s-state "+(z?"bad":o.short>.002?"warn":"good");
      s.innerHTML=z?`<div>${ic("warn",20)}${o.dark<1?z.alone?`<p>Your homes may be dark for up to <b>${Math.ceil(o.dark*12.5)*5} minutes</b> each, most of all in ${R.NAMES[z.r]}, where no line leads.</p>`:`<p>Your homes may be dark for up to <b>${Math.ceil(o.dark*12.5)*5} minutes</b> each, most of all in ${R.NAMES[z.r]}.</p>`:z.alone?`<p>Your homes may be dark for up to <b>${num(Math.ceil(o.dark*2.08)/2)} hours</b> each, most of all in ${R.NAMES[z.r]}, where no line leads.</p>`:`<p>Your homes may be dark for up to <b>${num(Math.ceil(o.dark*2.08)/2)} hours</b> each, most of all in ${R.NAMES[z.r]}.</p>`}</div>`:o.short>.002?`<div>${ic("warn",20)}<p>Your lights stay on, but in the worst hours you borrow <b>${pct(o.short,o.short<.0995?1:0)}</b> of your power.</p></div>`:`<div>${ic("check",20)}<p>Your lights stay on, whatever fails.</p></div>`};
    if(seen[x])tell();else setTimeout(tell,first?380:0);first=false};
  draw();choice(st,".o1-s-res",v=>{x=+v;draw()});B&&B.go&&B.go(null,st.e.offsetWidth>=innerWidth*.8?{}:st.view());B&&B.night&&B.night(.45,{});if(ctx.sound&&ctx.sound.mood)ctx.sound.mood({worry:Math.max(.25,Math.min(1,.4-2*worst(have)))});
  const re=()=>draw();addEventListener("resize",re);st.snd("open");await st.press();removeEventListener("resize",re);
  // the answer first, then the show. The books of the week are kept by the rules; the map of dark homes is drawn from a copy of the game before it
  const X=G.answerWeek(S,m,0,x);save(ctx);const some=X.dark.some(d=>d>=LIT),map={get:i=>some?X.steps[i].dark:X.steps[i].dark.map(()=>0)};
  const dry=S.mol?M2.without(before,X):null;await nights({S,st,ctx,X,F,map,dry});if(ctx.P&&ctx.P.hud)ctx.P.hud.purse();await result({S,st,X,before,dry});await(S.mol?M2.crowns:crowns)({S,st,X,before,st0});await st.close();
  if(S.y<R.Y1)await nextAge(S,ctx)}

// ---------- seven days and nights in about 14 seconds
async function nights({S,st,ctx,X,F,map,dry}){
  const B=ctx.board,N=W.STEPS,hits=X.hits,hit=hits.find(h=>h.c===0)||hits[0]||null,own=hits.filter(h=>h.c===0),need=X.steps.map(s=>s.need[0]),have=X.steps.map(s=>s.have[0]),wind=[0,1].map(e=>E.shape("wind",e,3500)),slow=still();
  st.title("The hardest week","");st.e.classList.replace("fore","night");
  st.set(`<div class="o1-s-now"><div class="o1-s-clock"><b>${weekday(F.w,0,true)}</b><small>00:00</small></div><ul class="o1-s-lamps">${[0,1,2,3].map(c=>`<li data-c="${c}">${emblem(S.co[c],20)}<small>ok</small></li>`).join("")}</ul>${skipper}</div><div class="o1-s-chart"></div><p class="o1-s-tell" aria-live="polite"></p>`,"");
  const phone=!matchMedia("(min-width:900px)").matches,H=Math.round(Math.min(258,innerHeight*.5)),free=st.view(H);st.height(phone?H:0);skippable(st);
  if(B&&B.go)B.go(null,{...free,ms:500});await st.wait(120);
  const w=st.body.clientWidth-32,h=phone&&innerHeight<560?74:112;st.q(".o1-s-chart").innerHTML=weekChart({w,h,at:F.w,need,have,hyd:dry&&dry.have,hit:hit&&[hit.from,hit.to],run:true});
  const clip=st.q("#o1-wc rect"),cur=st.q(".cu"),hb=st.q(".hb"),tell=st.q(".o1-s-tell"),clock=st.q(".o1-s-clock"),lamps=[...st.e.querySelectorAll(".o1-s-lamps li")],sayIt=t=>{if(tell.dataset.t===t)return;tell.dataset.t=t;tell.innerHTML=t;if(!slow&&!st.fast)tell.animate([{opacity:.2},{opacity:1}],200)};
  sayIt("Seven cold days begin.");let step=-1,out=new Set,did=false,back=false,gave=0;const gives=x=>have[x]-dry.have[x]>.01*need[x];      // gave: 1 while hydrogen fills the gap, 2 when it is used up (level 2)
  const paint=t=>{const i=Math.min(N-1,Math.floor(t)),s=X.steps[i],px=t/(N-1)*w;clip.setAttribute("width",Math.min(w,px));cur.setAttribute("x1",px);cur.setAttribute("x2",px);B&&B.night&&B.night(night(t),{dark:map.get(i).map(d=>Math.min(1,1.4*Math.sqrt(d))),month:new Date(Date.UTC(2025,0,1+Math.floor((F.w+i)/8))).getUTCMonth()});
    if(i===step)return;step=i;const hh=(i%8)*3;clock.innerHTML=`<b>${weekday(F.w,i,true)}</b><small>${String(hh).padStart(2,"0")}:00</small>`;if(hh===0&&i)st.snd("hour");
    if(B&&B.weather&&i%2===0){const q=(F.w+i)%2920;B.weather({wind:Math.min(1,(wind[0][q]+wind[1][q])/1.4),cold:[0,1,2,10,11].includes(new Date(Date.UTC(2025,0,1+Math.floor((F.w+i)/8))).getUTCMonth())?.6:.1})}
    const news=[];lamps.forEach((l,c)=>{const gap=Math.max(0,s.need[c]-s.have[c])/(s.need[c]+1e-9),d=s.lost[c]/(s.need[c]+1e-9),k=d>.0005&&X.dark[c]>=LIT?"dark":gap>.005?"short":"ok";l.className=k;l.querySelector("small").textContent=k==="dark"?/*t*/"dark":k==="short"?`−${pct(gap)}`:/*t*/"ok";
      if(k==="dark"&&!out.has(c)){out.add(c);news.push(c)}});
    if(news.length){const d=map.get(i);st.snd("dark",{pan:(news[0]-1.5)/2});B&&B.fx&&B.fx("dark",{r:d.indexOf(Math.max(...d)),c:news[0]});sayIt(out.size===4?"All four companies have homes in the dark.":news.includes(0)?"Some of <b>your homes</b> are dark.":`${name(S,news[0])} has homes in the dark.`)}
    const failing=hit&&i>=hit.from&&i<hit.to;if(hit&&i>=hit.to&&!back){back=true;st.snd("light");sayIt(hits.length>1?"The stations run again.":"The station runs again.")}
    if(!failing&&i%16===9&&!out.size&&i<(hit?hit.from-2:99))sayIt(s.have[0]<s.need[0]?"You borrow power from the others.":"All lights are on.");
    if(dry&&!failing&&!out.size){if(!gave&&gives(i)){gave=1;sayIt("Your hydrogen gives power now.")}else if(gave===1&&!gives(i)&&!gives(i-1)&&s.have[0]<s.need[0]*.99){gave=2;sayIt("Your hydrogen is used up.")}}};
  const strike=async()=>{did=true;hb&&hb.setAttribute("opacity",".22");st.snd("alarm");const at=`${T.KINDS[hit.k].name}, ${num(hit.mw)}\u00a0MW`;sayIt(hits.length===1?hit.part<1?own.length?`Your station in <b>${R.NAMES[hit.r]}</b> runs at half: ${at}.`:`${name(S,hit.c)} has trouble in <b>${R.NAMES[hit.r]}</b>. The largest engine runs at half: ${at}.`:own.length?`Your station in <b>${R.NAMES[hit.r]}</b> stops: ${at}.`:`${name(S,hit.c)} loses a station in <b>${R.NAMES[hit.r]}</b>: ${at}.`
      :(hits.length===2?"<b>Two large stations stop at once.</b>":hits.length===3?"<b>Three large stations stop at once.</b>":"<b>Four large stations stop at once.</b>")+(own.length===0?" None of them is yours.":own.length===1?` One is yours: ${at}, ${R.NAMES[hit.r]}.`:own.length===2?" Two of them are yours.":" Most of them are yours."));st.e.classList.add("alarm");
    if(B&&B.go){B.go(hit.r,{...free,ms:450});B.fx&&hits.forEach(h=>B.fx("dark",{r:h.r,c:h.c}))}await st.wait(1900);if(B&&B.go)B.go(null,{...free,ms:450});st.e.classList.remove("alarm")};
  if(slow){for(let d=0;d<7;d++){const a=d*8,l=X.steps.slice(a,a+8).map((s,i)=>[Math.max(...s.lost.map((v,c)=>v/(s.need[c]+1e-9))),a+i]).sort((p,q)=>q[0]-p[0]);if(hit&&!did&&a+7>=hit.from)await strike();paint(l[0][0]>0?l[0][1]:a+6);await st.wait(900)}paint(N-.01)}
  else{const per=14000/N;let t=0,last=performance.now();
    await new Promise(done=>{const f=async now=>{if(!st.e.isConnected)return done();if(st.fast){paint(N-.01);return done()}const dt=Math.max(0,Math.min(60,now-last));last=now;t+=dt/per;if(hit&&!did&&t>=hit.from){await strike();last=performance.now()}if(t>=N-1){paint(N-1);return done()}paint(t);requestAnimationFrame(f)};requestAnimationFrame(f)})}
  clip.setAttribute("width",w+4);await st.wait(500);B&&B.night&&B.night(0,{});B&&B.set&&B.set(S,{})}

// ---------- who came through
async function result({S,st,X,before,dry}){
  const hrs=c=>X.dark[c]*HOURS,tr=c=>Math.round(S.co[c].trust-before.co[c].trust),d0=hrs(0),lit=c=>X.dark[c]<LIT,hit=X.hits.find(h=>h.c===0);
  const long=h=>h*60<1.5?`<p>Each of your homes was dark for <b>one minute</b>.</p>`:h<1?`<p>Each of your homes was dark for <b>${Math.round(h*60)} minutes</b>.</p>`:num(h)==="1"?`<p>Each of your homes was dark for <b>one hour</b>.</p>`:`<p>Each of your homes was dark for <b>${num(h)} hours</b>.</p>`,z=lit(0)?null:danger(before),away=z&&z.alone?z:null;
  const rent=W.reserveCost(before,0,X.reserve[0]),paid=X.paid[0],top=lit(0)?X.short[0]>.0005?`<p>No home of yours was dark.</p><p class="o1-soft">You borrowed power from the others in the worst hours.</p>`:dry&&dry.dark>=LIT?M2.saved(dry.dark*HOURS):"<p>No home of yours was dark.</p><p class=\"o1-soft\">You had enough power of your own in every hour.</p>"
    :hit?long(d0)+`<p class="o1-soft">Your station in ${R.NAMES[hit.r]} failed, and nobody could lend you enough.</p>`:long(d0)+(away?`<p class="o1-soft">Most of them live in ${R.NAMES[away.r]}, and no line leads there.</p>`:"<p class=\"o1-soft\">You had too little power, and nobody could lend you enough.</p>");
  st.e.classList.replace("night","after");st.height(0);
  let gas=0;if(dry){let a=0,b=0;X.steps.forEach((s,i)=>{b+=s.need[0];a+=Math.max(0,Math.min(s.have[0],s.need[0])-Math.min(dry.have[i],s.need[0]))});gas=a/b}      // the part of the week's power that came out of the hydrogen stores (level 2)
  const row=c=>`<div class="o1-s-mp" data-c="${c}">${face(S.co[c])}<div><b>${T.CO[S.co[c].style].name}</b>${lit(c)?"<small>No home was dark</small>":hrs(c)*60<1.5?"<small>One minute in the dark</small>":hrs(c)<1?`<small>${Math.round(hrs(c)*60)} minutes in the dark</small>`:num(hrs(c))==="1"?"<small>One hour in the dark</small>":`<small>${num(hrs(c))} hours in the dark</small>`}</div><span class="o1-val"><b class="${tr(c)>0?"o1-up":tr(c)<0?"o1-down":""}">${plus(tr(c),3)}</b><small>trust</small></span></div>`;
  st.title("The week is over",lit(0)&&X.dark.every(d=>d<LIT)?"The whole country kept its lights on.":"");
  st.set(`<div class="o1-s-say ${lit(0)?"good":"bad"}">${top}</div><div class="o1-s-mps">${[0,1,2,3].sort((a,b)=>X.dark[a]-X.dark[b]).map(row).join("")}</div>${Math.abs(paid)>.005||rent>0||gas>.005?`<div class="o1-s-facts">${gas>.005?`<div><b>${pct(gas)}</b><small>of your power came from hydrogen</small></div>`:""}${rent>0?`<div><b>${coin(-rent)}</b><small>your reserve</small></div>`:""}${Math.abs(paid)>.005?paid>0?`<div><b class="o1-up">${coin(paid,"",true)}</b><small>for power you lent</small></div>`:`<div><b class="o1-down">${coin(paid)}</b><small>for borrowed power</small></div>`:""}</div>`:""}`,go("On to the crowns"));
  st.say(top);st.snd(lit(0)?"won":"lost");st.calm();await st.press()}

// ---------- four crowns, one after the other: how each company stands, then the crown flies to the best
const KEYS=["big","safe","cheap","clean"],SIGN={big:"homes",safe:"shield",cheap:"tag",clean:"leaf"};
async function crowns({S,st,X,before,st0}){
  const n=R.RULE.crowns[R.age(S.y-1)],homes=[0,1,2,3].map(c=>R.homesOf(S,c)),was=[0,1,2,3].map(c=>R.points(before,c)),pts=[...was],in10=c=>homes[c]>=R.RULE.crown;
  const held=R.held(before),can=(c,k)=>in10(c)&&held[k]!==c;
  const val={big:c=>pct(homes[c]),safe:c=>pct(st0[c].dark+X.dark[c],1),cheap:c=>{const p=st0[c].price;return Math.abs(p)<.0005?"0%":(p>0?"+":"")+pct(p,1)},clean:c=>num(st0[c].air*1000,3)};
  const what={big:"part of all homes",safe:"homes in the dark",cheap:"against the council's price",clean:"kg of CO2 for each MWh"};
  st.e.classList.replace("after","crown");st.title(n>1?`Four crowns, ${n} points each`:"Four crowns, one point each","");
  const col=c=>`<div class="o1-s-col" data-c="${c}" style="--c:var(--o1-${S.co[c].style})"><span class="o1-s-cv"></span><div class="o1-s-got">${"<i></i>".repeat(4)}</div>${face(S.co[c])}<small>${brief(S,c)}</small><b class="o1-s-pts">${was[c]}</b></div>`;
  st.set(`<div class="o1-s-give"><div class="o1-s-crown">${ic("crown",54)}<i>${ic("homes",22)}</i></div><b></b><small></small></div><div class="o1-s-cols">${[0,1,2,3].map(col).join("")}</div><div class="o1-s-say" hidden></div><div class="o1-s-word"></div>`,skipper);skippable(st);
  const g=st.q(".o1-s-give"),big=st.q(".o1-s-crown");
  for(const k of KEYS){const w=X.won[k];st.e.querySelectorAll(".o1-s-col").forEach(e=>{const c=+e.dataset.c;e.classList.remove("best");e.classList.toggle("no",!can(c,k));e.querySelector(".o1-s-cv").textContent=!in10(c)?"too small":held[k]===c?"last winner":val[k](c)});
    big.querySelector("i").innerHTML=ic(SIGN[k],22);g.querySelector("b").textContent=T.CROWN[k].name;g.querySelector("small").textContent=what[k];g.classList.remove("fly");if(!still()&&!st.fast)big.animate([{transform:"scale(.3)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:260,easing:"cubic-bezier(.2,1.4,.4,1)"});
    await st.wait(950);if(w<0){st.say(`<p>Nobody wins it.</p>`);g.querySelector("small").textContent="Nobody can win it this time.";await st.wait(700);continue}
    const e=st.q(`.o1-s-col[data-c="${w}"]`),slot=e.querySelector(".o1-s-got i:not(.on)");e.classList.add("best");st.snd("crown",{pan:(w-1.5)/2});
    if(!still()&&!st.fast){const a=big.getBoundingClientRect(),z=slot.getBoundingClientRect(),dx=z.left+z.width/2-a.left-a.width/2,dy=z.top+z.height/2-a.top-a.height/2,q=z.width/big.firstElementChild.getBoundingClientRect().width;const an=big.animate([{transform:"none"},{transform:`translate(${dx*.45}px,${dy*.25-26}px) scale(.8)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${q})`}],{duration:480,easing:"cubic-bezier(.4,0,.5,1)"});await Promise.race([an.finished.catch(()=>{}),st.wait(480)])}
    slot.className="on";slot.innerHTML=ic("crown",16);pts[w]+=n;e.querySelector(".o1-s-pts").textContent=pts[w];if(!still()&&!st.fast)e.querySelector(".o1-s-pts").animate([{transform:"scale(1.5)"},{transform:"none"}],260);g.classList.add("fly");st.say(`${name(S,w)}: ${T.CROWN[k].name}`);await st.wait(420)}
  // the new order: the leader first
  await st.wait(250);const cols=st.q(".o1-s-cols"),l=[...cols.children],from=l.map(e=>e.getBoundingClientRect().left),order=[0,1,2,3].sort((a,b)=>pts[b]-pts[a]||homes[b]-homes[a]);order.forEach(c=>cols.append(l[c]));l.forEach((e,c)=>{e.classList.remove("best","no");e.querySelector(".o1-s-cv").innerHTML=order[0]===c?ic("crown",22):"";e.classList.toggle("first",order[0]===c);if(!still()&&!st.fast)e.animate([{transform:`translateX(${from[c]-e.getBoundingClientRect().left}px)`},{transform:"none"}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"})});
  const mine=KEYS.filter(k=>X.won[k]===0),me=pts[0],first=order[0],rival=order.find(c=>c!==0),lead=me-pts[rival],same=pts.filter(p=>p===pts[first]).length>1,y=st.q(".o1-s-say");
  const a=mine.length===0?"<p>No crown for you this time.</p>":mine.length===1?`<p>You win one crown: <b>${T.CROWN[mine[0]].name}</b>.</p>`:mine.length===2?`<p>You win two crowns: <b>${T.CROWN[mine[0]].name}</b> and <b>${T.CROWN[mine[1]].name}</b>.</p>`:mine.length===3?"<p>You win three of the four crowns.</p>":"<p>All four crowns are yours.</p>";
  const b=lead>0?lead===1?"<p>You lead by one point.</p>":`<p>You lead by ${lead} points.</p>`:lead===0&&pts[first]===me?me===1?"<p>You share the lead with one point. More homes decide.</p>":`<p>You share the lead with ${me} points. More homes decide.</p>`:pts[first]===1?`<p>${name(S,first)} leads with one point. You have none.</p>`:`<p>${name(S,first)} leads with ${pts[first]} points. You have ${me}.</p>`;
  y.className="o1-s-say "+(mine.length?"good":"plain");y.innerHTML=a+b.replace("<p>",'<p class="o1-soft">');y.hidden=false;g.hidden=true;
  // the rival with the most crowns of this week has the last word; if the player took them all, the one who is last speaks
  const got=c=>KEYS.filter(k=>X.won[k]===c).length,star=[1,2,3].sort((a,b)=>got(b)-got(a)||pts[b]-pts[a])[0],talker=got(star)?star:order.filter(c=>c)[2];st.q(".o1-s-word").innerHTML=quote(S,talker,got(star)?"crown":"trail");care(st.e);
  st.title("The new order","");st.say(a+" "+b);
  if(mine.length)st.snd("won");st.set(undefined,go(S.y<R.Y1?"On to the next age":"See the end"));st.calm();await st.press()}

// ---------- one hint for the way: about a crown that the player has never won, or about what is new in this age
const hint=(S,a)=>{const has=k=>S.co[0].crowns.some(x=>x[1]===k),h=R.held(S),l=KEYS.map((k,i)=>[k,i]).filter(([k])=>!has(k)&&h[k]!==0);return a%2&&l.length?T.TIPS[l[(S.seed+a)%l.length][1]]:T.TIPS[[0,5,12,9,10][a]]};
// ---------- the door to the next age
async function nextAge(S,ctx){
  const a=R.age(S.y),A=T.AGES[a],n=R.crews(S.y,S.co[0]),old=R.RULE.crews[a-1],now=R.RULE.crews[a],kinds=Object.keys(R.KIND).filter(k=>(S.mol?k!=="fx":!R.KIND[k].mol)&&R.KIND[k].all>=S.y&&R.KIND[k].all<R.AGES[a]&&R.KIND[k].all>R.Y0).sort((p,q)=>R.KIND[p].all-R.KIND[q].all),pts=S.mol?M2.points(a):R.RULE.crowns[a];
  const st=stage(ctx,{id:"age",title:A.name,sub:A.line,cls:"age a"+a,pic:town(a),
    body:`<p class="o1-s-years">${A.years}</p><div class="o1-s-new">${kinds.length||S.mol&&M2.contests(S,a)?`<h3 class="o1-s-h">New in this age</h3><ul>${kinds.map(k=>`<li>${ic(k,26)}<b>${(T.KINDS[k]||M2.KINDS[k]).name}</b><small>from ${R.KIND[k].all}</small></li>`).join("")}${S.mol?M2.contests(S,a):""}</ul>`:""}</div><div class="o1-s-facts"><div><b>${ic("crew",20)}${n}</b><small>building sites at a time</small></div><div><b>${ic("crown",20)}${pts}</b><small>${pts===1?"point for each crown":"points for each crown"}</small></div></div><p class="o1-s-tip">${ic("info",20)}<span>${S.mol?M2.tip(S,a):hint(S,a)}</span></p>${story(A)}`,foot:go("Begin")});
  st.snd("done");await st.press();await st.close()}
