import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the hardest week at the end of an age. First the forecast and one decision (a reserve), then seven days and nights on the dark board, then who came through, the four crowns, and the door to the next age.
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
  let x=0;const st=stage(ctx,{id:"week",title:"Den hårdeste uge",sub:`Det virkelige vejr i dagene ${$D(dates(F.w))}`,size:"tall",top:false,body:"",foot:go("Lad ugen begynde"),cls:"fore"});
  const wide=()=>st.body.clientWidth-32;
  const ways=[0,.1,.2,.3].map(v=>{const c=cost(v),dear=c>0&&c>room;return`<button type="button" class="o1-s-res" data-v="${v}" aria-pressed="${v===0}"${dear?' aria-disabled="true"':""}><b${v?' dir="ltr"':""}>${v?`+${$D(Math.round(100*v))}%`:"Ingen"}</b>${v?$D(coin(c)):"<small>gratis</small>"}</button>`}).join("");
  st.set(`<ul class="o1-s-key"><li><i class="n"></i>Dit behov</li><li><i class="p"></i>Din strøm</li><li><i class="m"></i>Mangler</li>${hyd?"<li><i class=\"h\"></i>Fra brint</li>":""}${mine?"<li><i class=\"l\"></i>Hvis det svigter</li>":""}</ul><div class="o1-s-chart"></div>
    ${fail.length?`<div class="o1-s-fail">${$D(ic("warn",22))}<div>${fail.length>1?(fail.length===2?"<p>De to største værker svigter altid i et døgn:</p>":(fail.length===3?"<p>De tre største værker svigter altid i et døgn:</p>":"<p>De fire største værker svigter altid i et døgn:</p>")):(fail[0].part<1?"<p>Den største maskine kører altid på halv kraft i et døgn:</p>":"<p>Det største værk svigter altid i et døgn:</p>")}<ul>${fail.map(h=>`<li class="${h.c===0?"me":""}">${$D(emblem(S.co[h.c],18))}<span>${$D(T.KINDS[h.k].name)}, ${$D(R.NAMES[h.r])}</span>${h.c===0?" <b>dit værk</b>":""}</li>`).join("")}</ul></div></div>`:""}
    <div class="o1-s-state" aria-live="polite"></div>
    <h3 class="o1-s-h">Vil du leje en reserve til denne uge? <small>i mio. €</small></h3><div class="o1-s-ress" role="group" aria-label="Reserve">${$D(ways)}</div><p class="o1-rule">Regel i spillet: Hvis du mangler strøm, låner du den af de andre og betaler for den. Hvis ingen har noget, går lyset ud hos dine husstande.</p>${rests?"<p class=\"o1-rule\">Fabrikkerne står stille i denne uge. Al strøm går til husstandene.</p>":""}`);
  let first=true;const seen={},draw=()=>{st.q(".o1-s-chart").innerHTML=$Z($D(weekChart({w:wide(),h:innerHeight<560?84:Math.round(Math.min(168,innerHeight*(fail.length>2?.15:.2))),at:F.w,need,have,extra:x*base,low,hyd})));
    const s=st.q(".o1-s-state"),tell=()=>{if(!s.isConnected)return;const o=seen[x]??=outlook(before,x),z=o.dark>=.08?danger(before):null;s.className="o1-s-state "+(z?"bad":o.short>.002?"warn":"good");
      s.innerHTML=$Z($D(z?`<div>${$D(ic("warn",20))}${o.dark<1?(z.alone?`<p>Dine husstande kan sidde i mørke i op til <b>${$D(Math.ceil(o.dark*12.5)*5)} minutter</b> hver, mest i ${$D(R.NAMES[z.r])}, som ingen ledning når.</p>`:`<p>Dine husstande kan sidde i mørke i op til <b>${$D(Math.ceil(o.dark*12.5)*5)} minutter</b> hver, mest i ${$D(R.NAMES[z.r])}.</p>`):(z.alone?`<p>Dine husstande kan sidde i mørke i op til <b>${$D(num(Math.ceil(o.dark*2.08)/2))} timer</b> hver, mest i ${$D(R.NAMES[z.r])}, som ingen ledning når.</p>`:`<p>Dine husstande kan sidde i mørke i op til <b>${$D(num(Math.ceil(o.dark*2.08)/2))} timer</b> hver, mest i ${$D(R.NAMES[z.r])}.</p>`)}</div>`:o.short>.002?`<div>${$D(ic("warn",20))}<p>Lyset forbliver tændt hos dig, men i de værste timer låner du <b>${$D(pct(o.short,o.short<.0995?1:0))}</b> af din strøm.</p></div>`:`<div>${$D(ic("check",20))}<p>Lyset forbliver tændt hos dig, uanset hvad der svigter.</p></div>`))};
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
  st.title("Den hårdeste uge","");st.e.classList.replace("fore","night");
  st.set(`<div class="o1-s-now"><div class="o1-s-clock"><b>${$D(weekday(F.w,0,true))}</b><small>00:00</small></div><ul class="o1-s-lamps">${[0,1,2,3].map(c=>`<li data-c="${c}">${$D(emblem(S.co[c],20))}<small>ok</small></li>`).join("")}</ul>${$D(skipper)}</div><div class="o1-s-chart"></div><p class="o1-s-tell" aria-live="polite"></p>`,"");
  const phone=!matchMedia("(min-width:900px)").matches,H=Math.round(Math.min(258,innerHeight*.5)),free=st.view(H);st.height(phone?H:0);skippable(st);
  if(B&&B.go)B.go(null,{...free,ms:500});await st.wait(120);
  const w=st.body.clientWidth-32,h=phone&&innerHeight<560?74:112;st.q(".o1-s-chart").innerHTML=$Z($D(weekChart({w,h,at:F.w,need,have,hyd:dry&&dry.have,hit:hit&&[hit.from,hit.to],run:true})));
  const clip=st.q("#o1-wc rect"),cur=st.q(".cu"),hb=st.q(".hb"),tell=st.q(".o1-s-tell"),clock=st.q(".o1-s-clock"),lamps=[...st.e.querySelectorAll(".o1-s-lamps li")],sayIt=t=>{if(tell.dataset.t===t)return;tell.dataset.t=t;tell.innerHTML=$Z($D(t));if(!slow&&!st.fast)tell.animate([{opacity:.2},{opacity:1}],200)};
  sayIt("Syv kolde dage begynder.");let step=-1,out=new Set,did=false,back=false,gave=0;const gives=x=>have[x]-dry.have[x]>.01*need[x];      // gave: 1 while hydrogen fills the gap, 2 when it is used up (level 2)
  const paint=t=>{const i=Math.min(N-1,Math.floor(t)),s=X.steps[i],px=t/(N-1)*w;clip.setAttribute("width",Math.min(w,px));cur.setAttribute("x1",px);cur.setAttribute("x2",px);B&&B.night&&B.night(night(t),{dark:map.get(i).map(d=>Math.min(1,1.4*Math.sqrt(d))),month:new Date(Date.UTC(2025,0,1+Math.floor((F.w+i)/8))).getUTCMonth()});
    if(i===step)return;step=i;const hh=(i%8)*3;clock.innerHTML=$Z(`<b>${$D(weekday(F.w,i,true))}</b><small>${$D(String(hh).padStart(2,"0"))}:00</small>`);if(hh===0&&i)st.snd("hour");
    if(B&&B.weather&&i%2===0){const q=(F.w+i)%2920;B.weather({wind:Math.min(1,(wind[0][q]+wind[1][q])/1.4),cold:[0,1,2,10,11].includes(new Date(Date.UTC(2025,0,1+Math.floor((F.w+i)/8))).getUTCMonth())?.6:.1})}
    const news=[];lamps.forEach((l,c)=>{const gap=Math.max(0,s.need[c]-s.have[c])/(s.need[c]+1e-9),d=s.lost[c]/(s.need[c]+1e-9),k=d>.0005&&X.dark[c]>=LIT?"dark":gap>.005?"short":"ok";l.className=k;l.querySelector("small").textContent=$Z(k==="dark"?"mørkt":(k==="short"?`−${$D(pct(gap))}`:"ok"));
      if(k==="dark"&&!out.has(c)){out.add(c);news.push(c)}});
    if(news.length){const d=map.get(i);st.snd("dark",{pan:(news[0]-1.5)/2});B&&B.fx&&B.fx("dark",{r:d.indexOf(Math.max(...d)),c:news[0]});sayIt(out.size===4?"Alle fire selskaber har husstande i mørke.":news.includes(0)?"Nogle af <b>dine husstande</b> er i mørke.":`${$D(name(S,news[0]))} har husstande i mørke.`)}
    const failing=hit&&i>=hit.from&&i<hit.to;if(hit&&i>=hit.to&&!back){back=true;st.snd("light");sayIt(hits.length>1?"Værkerne kører igen.":"Værket kører igen.")}
    if(!failing&&i%16===9&&!out.size&&i<(hit?hit.from-2:99))sayIt(s.have[0]<s.need[0]?"Du låner strøm af de andre.":"Lyset er tændt overalt.");
    if(dry&&!failing&&!out.size){if(!gave&&gives(i)){gave=1;sayIt("Din brint giver strøm nu.")}else if(gave===1&&!gives(i)&&!gives(i-1)&&s.have[0]<s.need[0]*.99){gave=2;sayIt("Din brint er brugt op.")}}};
  const strike=async()=>{did=true;hb&&hb.setAttribute("opacity",".22");st.snd("alarm");const at=`${$D(T.KINDS[hit.k].name)}, ${$D(num(hit.mw))} MW`;sayIt(hits.length===1?hit.part<1?own.length?`Dit værk i <b>${$D(R.NAMES[hit.r])}</b> kører på halv kraft: ${$D(at)}.`:`${$D(name(S,hit.c))} har problemer i <b>${$D(R.NAMES[hit.r])}</b>. Den største maskine kører på halv kraft: ${$D(at)}.`:own.length?`Dit værk i <b>${$D(R.NAMES[hit.r])}</b> stopper: ${$D(at)}.`:`${$D(name(S,hit.c))} mister et værk i <b>${$D(R.NAMES[hit.r])}</b>: ${$D(at)}.`
      :(hits.length===2?"<b>To store værker stopper på én gang.</b>":hits.length===3?"<b>Tre store værker stopper på én gang.</b>":"<b>Fire store værker stopper på én gang.</b>")+(own.length===0?" Ingen af dem er dine.":own.length===1?` Ét er dit: ${$D(at)}, ${$D(R.NAMES[hit.r])}.`:own.length===2?" To af dem er dine.":" De fleste af dem er dine."));st.e.classList.add("alarm");
    if(B&&B.go){B.go(hit.r,{...free,ms:450});B.fx&&hits.forEach(h=>B.fx("dark",{r:h.r,c:h.c}))}await st.wait(1900);if(B&&B.go)B.go(null,{...free,ms:450});st.e.classList.remove("alarm")};
  if(slow){for(let d=0;d<7;d++){const a=d*8,l=X.steps.slice(a,a+8).map((s,i)=>[Math.max(...s.lost.map((v,c)=>v/(s.need[c]+1e-9))),a+i]).sort((p,q)=>q[0]-p[0]);if(hit&&!did&&a+7>=hit.from)await strike();paint(l[0][0]>0?l[0][1]:a+6);await st.wait(900)}paint(N-.01)}
  else{const per=14000/N;let t=0,last=performance.now();
    await new Promise(done=>{const f=async now=>{if(!st.e.isConnected)return done();if(st.fast){paint(N-.01);return done()}const dt=Math.max(0,Math.min(60,now-last));last=now;t+=dt/per;if(hit&&!did&&t>=hit.from){await strike();last=performance.now()}if(t>=N-1){paint(N-1);return done()}paint(t);requestAnimationFrame(f)};requestAnimationFrame(f)})}
  clip.setAttribute("width",w+4);await st.wait(500);B&&B.night&&B.night(0,{});B&&B.set&&B.set(S,{})}

// ---------- who came through
async function result({S,st,X,before,dry}){
  const hrs=c=>X.dark[c]*HOURS,tr=c=>Math.round(S.co[c].trust-before.co[c].trust),d0=hrs(0),lit=c=>X.dark[c]<LIT,hit=X.hits.find(h=>h.c===0);
  const long=h=>h*60<1.5?`<p>Hver af dine husstande var i mørke i <b>ét minut</b>.</p>`:h<1?`<p>Hver af dine husstande var i mørke i <b>${$P(Math.round(h*60),"# minut|# minutter")}</b>.</p>`:num(h)==="1"?`<p>Hver af dine husstande var i mørke i <b>én time</b>.</p>`:`<p>Hver af dine husstande var i mørke i <b>${$D(num(h))} timer</b>.</p>`,z=lit(0)?null:danger(before),away=z&&z.alone?z:null;
  const rent=W.reserveCost(before,0,X.reserve[0]),paid=X.paid[0],top=lit(0)?X.short[0]>.0005?`<p>Ingen af dine husstande var i mørke.</p><p class="o1-soft">Du lånte strøm af de andre i de værste timer.</p>`:dry&&dry.dark>=LIT?M2.saved(dry.dark*HOURS):"<p>Ingen af dine husstande var i mørke.</p><p class=\"o1-soft\">Du havde selv strøm nok i hver eneste time.</p>"
    :hit?`${$D(long(d0))}<p class="o1-soft">Dit værk i ${$D(R.NAMES[hit.r])} svigtede, og ingen kunne låne dig nok.</p>`:long(d0)+(away?`<p class="o1-soft">De fleste af dem bor i ${$D(R.NAMES[away.r])}, som ingen ledning når.</p>`:"<p class=\"o1-soft\">Du havde for lidt strøm, og ingen kunne låne dig nok.</p>");
  st.e.classList.replace("night","after");st.height(0);
  let gas=0;if(dry){let a=0,b=0;X.steps.forEach((s,i)=>{b+=s.need[0];a+=Math.max(0,Math.min(s.have[0],s.need[0])-Math.min(dry.have[i],s.need[0]))});gas=a/b}      // the part of the week's power that came out of the hydrogen stores (level 2)
  const row=c=>`<div class="o1-s-mp" data-c="${c}">${$D(face(S.co[c]))}<div><b>${$D(T.CO[S.co[c].style].name)}</b>${lit(c)?"<small>Ingen husstand var i mørke</small>":(hrs(c)*60<1.5?"<small>Ét minut i mørke</small>":(hrs(c)<1?`<small>${$P(Math.round(hrs(c)*60),"# minut|# minutter")} i mørke</small>`:(num(hrs(c))==="1"?"<small>Én time i mørke</small>":`<small>${$D(num(hrs(c)))} timer i mørke</small>`)))}</div><span class="o1-val"><b class="${tr(c)>0?"o1-up":tr(c)<0?"o1-down":""}">${$D(plus(tr(c),3))}</b><small>tillid</small></span></div>`;
  st.title("Ugen er slut",lit(0)&&X.dark.every(d=>d<LIT)?"Hele landet holdt lyset tændt.":"");
  st.set(`<div class="o1-s-say ${lit(0)?"good":"bad"}">${$D(top)}</div><div class="o1-s-mps">${[0,1,2,3].sort((a,b)=>X.dark[a]-X.dark[b]).map(row).join("")}</div>${Math.abs(paid)>.005||rent>0||gas>.005?`<div class="o1-s-facts">${gas>.005?`<div><b>${$D(pct(gas))}</b><small>af din strøm kom fra brint</small></div>`:""}${rent>0?`<div><b>${$D(coin(-rent))}</b><small>din reserve</small></div>`:""}${Math.abs(paid)>.005?(paid>0?`<div><b class="o1-up">${$D(coin(paid,"",true))}</b><small>for strøm, du lånte ud</small></div>`:`<div><b class="o1-down">${$D(coin(paid))}</b><small>for lånt strøm</small></div>`):""}</div>`:""}`,go("Videre til kongekronerne"));
  st.say(top);st.snd(lit(0)?"won":"lost");st.calm();await st.press()}

// ---------- four crowns, one after the other: how each company stands, then the crown flies to the best
const KEYS=["big","safe","cheap","clean"],SIGN={big:"homes",safe:"shield",cheap:"tag",clean:"leaf"};
async function crowns({S,st,X,before,st0}){
  const n=R.RULE.crowns[R.age(S.y-1)],homes=[0,1,2,3].map(c=>R.homesOf(S,c)),was=[0,1,2,3].map(c=>R.points(before,c)),pts=[...was],in10=c=>homes[c]>=R.RULE.crown;
  const held=R.held(before),can=(c,k)=>in10(c)&&held[k]!==c;
  const val={big:c=>pct(homes[c]),safe:c=>pct(st0[c].dark+X.dark[c],1),cheap:c=>{const p=st0[c].price;return Math.abs(p)<.0005?"0%":(p>0?"+":"")+pct(p,1)},clean:c=>num(st0[c].air*1000,3)};
  const what={big:"andel af alle husstande",safe:"husstande i mørke",cheap:"i forhold til rådets pris",clean:"kg CO2 pr. MWh"};
  st.e.classList.replace("after","crown");st.title(n>1?`Fire kongekroner, ${$D(n)} point for hver`:"Fire kongekroner, ét point for hver","");
  const col=c=>`<div class="o1-s-col" data-c="${c}" style="--c:var(--o1-${S.co[c].style})"><span class="o1-s-cv"></span><div class="o1-s-got">${"<i></i>".repeat(4)}</div>${$D(face(S.co[c]))}<small>${$D(brief(S,c))}</small><b class="o1-s-pts">${$D(was[c])}</b></div>`;
  st.set(`<div class="o1-s-give"><div class="o1-s-crown">${$D(ic("crown",54))}<i>${$D(ic("homes",22))}</i></div><b></b><small></small></div><div class="o1-s-cols">${[0,1,2,3].map(col).join("")}</div><div class="o1-s-say" hidden></div><div class="o1-s-word"></div>`,skipper);skippable(st);
  const g=st.q(".o1-s-give"),big=st.q(".o1-s-crown");
  for(const k of KEYS){const w=X.won[k];st.e.querySelectorAll(".o1-s-col").forEach(e=>{const c=+e.dataset.c;e.classList.remove("best");e.classList.toggle("no",!can(c,k));e.querySelector(".o1-s-cv").textContent=$Z(!in10(c)?"for lille":(held[k]===c?"vandt sidst":$D(val[k](c))))});
    big.querySelector("i").innerHTML=$Z($D(ic(SIGN[k],22)));g.querySelector("b").textContent=$Z($D(T.CROWN[k].name));g.querySelector("small").textContent=$Z($D(what[k]));g.classList.remove("fly");if(!still()&&!st.fast)big.animate([{transform:"scale(.3)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:260,easing:"cubic-bezier(.2,1.4,.4,1)"});
    await st.wait(950);if(w<0){st.say(`<p>Ingen vinder den.</p>`);g.querySelector("small").textContent="Ingen kan vinde den denne gang.";await st.wait(700);continue}
    const e=st.q(`.o1-s-col[data-c="${w}"]`),slot=e.querySelector(".o1-s-got i:not(.on)");e.classList.add("best");st.snd("crown",{pan:(w-1.5)/2});
    if(!still()&&!st.fast){const a=big.getBoundingClientRect(),z=slot.getBoundingClientRect(),dx=z.left+z.width/2-a.left-a.width/2,dy=z.top+z.height/2-a.top-a.height/2,q=z.width/big.firstElementChild.getBoundingClientRect().width;const an=big.animate([{transform:"none"},{transform:`translate(${dx*.45}px,${dy*.25-26}px) scale(.8)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${q})`}],{duration:480,easing:"cubic-bezier(.4,0,.5,1)"});await Promise.race([an.finished.catch(()=>{}),st.wait(480)])}
    slot.className="on";slot.innerHTML=$Z($D(ic("crown",16)));pts[w]+=n;e.querySelector(".o1-s-pts").textContent=$Z($D(pts[w]));if(!still()&&!st.fast)e.querySelector(".o1-s-pts").animate([{transform:"scale(1.5)"},{transform:"none"}],260);g.classList.add("fly");st.say(`${name(S,w)}: ${T.CROWN[k].name}`);await st.wait(420)}
  // the new order: the leader first
  await st.wait(250);const cols=st.q(".o1-s-cols"),l=[...cols.children],from=l.map(e=>e.getBoundingClientRect().left),order=[0,1,2,3].sort((a,b)=>pts[b]-pts[a]||homes[b]-homes[a]);order.forEach(c=>cols.append($Z($D(l[c]))));l.forEach((e,c)=>{e.classList.remove("best","no");e.querySelector(".o1-s-cv").innerHTML=$Z($D(order[0]===c?ic("crown",22):""));e.classList.toggle("first",order[0]===c);if(!still()&&!st.fast)e.animate([{transform:`translateX(${from[c]-e.getBoundingClientRect().left}px)`},{transform:"none"}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"})});
  const mine=KEYS.filter(k=>X.won[k]===0),me=pts[0],first=order[0],rival=order.find(c=>c!==0),lead=me-pts[rival],same=pts.filter(p=>p===pts[first]).length>1,y=st.q(".o1-s-say");
  const a=mine.length===0?"<p>Ingen kongekrone til dig denne gang.</p>":mine.length===1?`<p>Du vinder én kongekrone: <b>${$D(T.CROWN[mine[0]].name)}</b>.</p>`:mine.length===2?`<p>Du vinder to kongekroner: <b>${$D(T.CROWN[mine[0]].name)}</b> og <b>${$D(T.CROWN[mine[1]].name)}</b>.</p>`:mine.length===3?"<p>Du vinder tre af de fire kongekroner.</p>":"<p>Alle fire kongekroner er dine.</p>";
  const b=lead>0?lead===1?"<p>Du fører med ét point.</p>":`<p>Du fører med ${$D(lead)} point.</p>`:lead===0&&pts[first]===me?me===1?"<p>Du deler føringen med ét point. Flest husstande afgør det.</p>":`<p>Du deler føringen med ${$D(me)} point. Flest husstande afgør det.</p>`:pts[first]===1?`<p>${$D(name(S,first))} fører med ét point. Du har ingen.</p>`:`<p>${$D(name(S,first))} fører med ${$D(pts[first])} point. Du har ${$D(me)}.</p>`;
  y.className="o1-s-say "+(mine.length?"good":"plain");y.innerHTML=$Z(a+b.replace("<p>",'<p class="o1-soft">'));y.hidden=false;g.hidden=true;
  // the rival with the most crowns of this week has the last word; if the player took them all, the one who is last speaks
  const got=c=>KEYS.filter(k=>X.won[k]===c).length,star=[1,2,3].sort((a,b)=>got(b)-got(a)||pts[b]-pts[a])[0],talker=got(star)?star:order.filter(c=>c)[2];st.q(".o1-s-word").innerHTML=$Z($D(quote(S,talker,got(star)?"crown":"trail")));care(st.e);
  st.title("Den nye stilling","");st.say(a+" "+b);
  if(mine.length)st.snd("won");st.set(undefined,go(S.y<R.Y1?"Videre til næste tidsalder":"Se slutningen"));st.calm();await st.press()}

// ---------- one hint for the way: about a crown that the player has never won, or about what is new in this age
const hint=(S,a)=>{const has=k=>S.co[0].crowns.some(x=>x[1]===k),h=R.held(S),l=KEYS.map((k,i)=>[k,i]).filter(([k])=>!has(k)&&h[k]!==0);return a%2&&l.length?T.TIPS[l[(S.seed+a)%l.length][1]]:T.TIPS[[0,5,12,9,10][a]]};
// ---------- the door to the next age
async function nextAge(S,ctx){
  const a=R.age(S.y),A=T.AGES[a],n=R.crews(S.y,S.co[0]),old=R.RULE.crews[a-1],now=R.RULE.crews[a],kinds=Object.keys(R.KIND).filter(k=>(S.mol?k!=="fx":!R.KIND[k].mol)&&R.KIND[k].all>=S.y&&R.KIND[k].all<R.AGES[a]&&R.KIND[k].all>R.Y0).sort((p,q)=>R.KIND[p].all-R.KIND[q].all),pts=S.mol?M2.points(a):R.RULE.crowns[a];
  const st=stage(ctx,{id:"age",title:A.name,sub:A.line,cls:"age a"+a,pic:town(a),
    body:`<p class="o1-s-years">${$D(A.years)}</p><div class="o1-s-new">${kinds.length||S.mol&&M2.contests(S,a)?`<h3 class="o1-s-h">Nyt i denne tidsalder</h3><ul>${kinds.map(k=>`<li>${$D(ic(k,26))}<b>${$D((T.KINDS[k]||M2.KINDS[k]).name)}</b><small>fra ${$D(R.KIND[k].all)}</small></li>`).join("")}${S.mol?$D(M2.contests(S,a)):""}</ul>`:""}</div><div class="o1-s-facts"><div><b>${$D(ic("crew",20))}${$D(n)}</b><small>byggepladser ad gangen</small></div><div><b>${$D(ic("crown",20))}${$D(pts)}</b><small>${pts===1?"point for hver kongekrone":"point for hver kongekrone"}</small></div></div><p class="o1-s-tip">${$D(ic("info",20))}<span>${S.mol?$D(M2.tip(S,a)):$D(hint(S,a))}</span></p>${$D(story(A))}`,foot:go("Begynd")});
  st.snd("done");await st.press();await st.close()}
/* made by a program from /assets/js/game/one/week-view.js, sha256 184fae8eff2aea2c */
