import{$D,$P,$Z}from"../../i18n.js";// One Denmark, level 2: the contest for a reaction on the screen: the equation, the bet, the trials on the map, the uncovering. The rules stand in race.js, the counted numbers in react-data.js, the words in race-words.js, the living reactor in vessel.js.
//   raceScene(m,ctx) → {win,tie,best,score,booked}: plays the whole contest. Everything that has happened stands in m (rounds, trials, bet, m.more: -1 the equation is still open, 0 no trial more, 1 one trial more to come, 2 it is used), so a page that was closed goes on where it was.
//   The result is booked with ctx.answer(m) or G.answerRace(S,m,0) and saved before it is shown. ctx.words: what the winner gets in another game (four/scene.js): {stake,me,other,both}.
//   chart(id,log,{S,small,view}) → the lit map of one reaction with the best place, real works, published results and the trials of log (S.mol.log[id] or null); view "can": what nature allows, in place of how good each place is.
//   scale(id,log) → the best result of log beside published results: one sentence, a strip with one axis in the unit of the contest, a list with links; null where nothing is published (gas).
// Help goes away (m.hint): 3 both facts with their meaning, cause and next step after a trial, how to read the bars · 2 the facts as numbers, a bet, the cause · 1 a bet, the cause on a tap, in methanol the player counts the molecules · 0 only the bars, the causes at the end. After gas one question more: would pressure have helped?
// "Ask the lab" shows everything that is hidden, for free; m.eased then makes the next contest a little easier (a rule in mol.js).
// Longer is better in every contest: where the data count kWh for a kilogram (goal "least"), the screen shows kilograms for 100 kWh.
import {RX} from "./react-data.js";
import * as Q from "./race.js";
import * as G from "./game.js";
import * as T from "./cards.js";
import {WHO,emblem,ic,el,num,still} from "./kit.js";
import {sep} from "./hud.js";
import {stage,go,face,save,skipper,skippable} from "./scenes.js";
import {mount,portrait} from "./vessel.js";
import {RACE,TEXT as X,NAMES,ELEMENT} from "./race-words.js";
import {SAY2} from "./cards-mol.js";

const lim=(x,a,b)=>Math.max(a,Math.min(b,x)),EASY=2,MOST=8;       // EASY: so many taps more than needed still count as right at once
const formula=k=>`<span class="o1-r-f" translate="no">${$D(NAMES[k][0])}</span>`;
// a value on an axis and a result, as people read them
const val=(a,n)=>{const v=a.at[n];return a.unit==="H2O:CH4"?`${v}\u00a0:\u00a01`:`${v.toLocaleString("en-US")}\u00a0${a.unit}`};
const amount=(r,v)=>r.goal==="least"?100/v:v,tail=r=>r.unit==="%"?"%":r.unit==="W/cm²"?" W/cm²":r.goal==="least"?" kg":" kWh";
// kilograms and kilowatt-hours with the same number of decimals everywhere in a contest, so that 0.94 and 1.69 can be compared at a glance; d: one more where two results would look the same
const DEC=new Map(),dec=r=>{if(!DEC.has(r))DEC.set(r,Math.max(...r.got.flat().filter(v=>v>0&&isFinite(v)).map(v=>amount(r,v)))>=10?1:2);return DEC.get(r)};
const res=(r,v,unit=true,d=0)=>{const x=amount(r,v),n=dec(r)+Math.max(0,d-3);return(r.unit==="%"?num(x,d||2):isFinite(x)?x.toLocaleString("en-US",{minimumFractionDigits:n,maximumFractionDigits:n}):"0")+(unit||r.unit==="%"?tail(r):"")};
const lower=t=>t?t[0].toLowerCase()+t.slice(1):"",help=m=>m.hint??3;
// whole sentences with values, and the few words that only this screen has
const SAY={guess:k=>`Dit gæt: ${$D(k)}`,cost:"En ny beholder koster penge og tillid.",lines:"linjer: naturen tillader",
  later:"Aflæs selv de to bjælker. Grundene kommer til sidst.",look:"Aflæs de to bjælker. Hvad holdt reaktionen tilbage?",
  lab:"Laboratoriet fortæller",facts:"Det fortæller ligningen",last:"Dit seneste forsøg",bars:"Sådan aflæser du de to bjælker",free:"Det er gratis at spørge. Den næste dyst hjælper dig så lidt mere.",back:"Tilbage til dysten",ok:"Forstået",src:"Kilder",real:"Virkelige tal",test:"Et offentliggjort forsøg",place:(v,x,y)=>`${$D(v)} ved ${$D(x)} og ${$D(y)}`,oneTest:(v,x,y,g)=>`Dette forsøg gav ${$D(v)} ved ${$D(x)} og ${$D(y)}. Kortet giver ${$D(g)} på det sted.`,
  far:"Ligningen siger, hvad der bliver til hvad. Den siger ikke, hvor langt reaktionen når.",held:"Det holdt dine forsøg tilbage",
  ofCH4:(a,b)=>`Af 100 CH4 afgav ${$D(a)} deres brint, og ${$D(b)} blev tilbage.`,ofCO:(a,b)=>`Af 100 CO2 blev ${$D(a)} til CO, og ${$D(b)} blev tilbage.`,ofCO2:(a,b,c)=>`Af 100 CO2 blev ${$D(a)} til methanol, ${$D(b)} blev til CO, og ${$D(c)} blev tilbage.`,ofAir:a=>`${$D(a)} af 1.⁠000 molekyler er nu NO.`,
  ofPower:(a,b)=>`Af 100 kWh er ${$D(a)} i brinten, og ${$D(b)} gik tabt.`,ofCell:(a,b)=>`Af 100 dele energi er ${$D(a)} el og ${$D(b)} varme.`,
  gives:"Den afgiver varme: Jo køligere, jo mere tillader naturen.",takes:"Den optager varme: Jo varmere, jo mere tillader naturen.",first:"De nåede det først.",firstMe:"Du nåede det først.",press:"Ville et højere tryk have hjulpet?",pressUp:"Det ville hjælpe",pressDown:"Det ville skade",pressYes:"Rigtigt.",pressNo:"Nej, det ville skade.",pressWhy:"Trykket skubber mod siden med færre molekyler.",maps:"Sammenlign med ammoniak",more:"Lysere: Naturen tillader mere",
  beside:(a,b)=>`Dit bedste forsøg gav ${$D(a)}. Det bedste offentliggjorte tal her er ${$D(b)}.`,besideMap:(a,b)=>`Det bedste sted på kortet giver ${$D(a)}. Det bedste offentliggjorte tal her er ${$D(b)}.`,model:"Kortet er en model. Den udelader nogle af tabene i rigtige fabrikker.",
  you:a=>`Du: ${$D(a)}`,best:a=>`Bedste sted: ${$D(a)}`,range:(a,b)=>`${$D(a)} til ${$D(b)}`,papers:(n,k)=>`Det er ${$D(n)} resultater fra ${$D(k)} artikler. Hver prik er det bedste resultat på sit sted.`,results:(n,k)=>`Det er ${$D(n)} resultater. Striben viser ${$D(k)} af dem, jævnt udvalgt. Ét resultat langt over alle de andre er udeladt.`};
// one colour from dark to bright: how good a point is, 0 to 100
const STEP=[[10,31,48],[16,62,86],[27,104,134],[60,152,184],[134,204,226],[230,249,255]];
const shade=s=>{const t=lim(s/100,0,1)**1.35*5,k=Math.min(4,Math.floor(t)),f=t-k;return STEP[k].map((c,n)=>Math.round(c+(STEP[k+1][n]-c)*f))},css=(c,a=1)=>`rgb(${c.join(" ")}/${a})`;
const crackIcon='<svg class="o1-r-crk" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 12 9 8.500l1.500-2L8.500 2.500M12 12l4-1 1.500 2.500 4-.5M12 12l-1.500 4 2 2-1 4M12 12l-4.500 1.500L5 12l-2.500 2.500"/></svg>';
const flag='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5.500 22V3" stroke="#081a2a" stroke-width="5" stroke-linecap="round"/><path d="M5.500 22V3" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/><path d="M6.700 3.500h12.500l-3.200 4.200 3.200 4.300H6.700z" fill="#fff" stroke="#081a2a" stroke-width="1.200"/></svg>';
const star='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 1.800l3 6.600 7.200.8-5.400 4.900 1.500 7.100L12 17.600l-6.300 3.600 1.500-7.100L1.800 9.200l7.200-.8z" fill="#ffcf5a" stroke="#081a2a" stroke-width="1.800" stroke-linejoin="round"/></svg>';

export async function raceScene(m,ctx){
  const S=ctx.S,id=m.id,w=ctx.words?{...RACE[id],prize:ctx.words}:RACE[id],snd=(n,o)=>{const s=ctx.sound;try{s&&(s.play?s.play(n,o):s.fx&&s.fx(n,o))}catch{}};
  const years=ctx.years??(S.mol?(await import("./mol.js")).RULE2.patent:0);      // how long a patent lasts is a rule of level 2; its module is loaded already when S.mol is there
  const st=stage(ctx,{id:"race",title:w.title,sub:w.when,pic:"r-"+id,body:"",foot:go(X.start)});st.snd=(n,o)=>snd(n,o);st.years=years;
  if(m.more===undefined||m.more<0)await equation(m,ctx,st,w,snd);
  const lab=await trials(m,ctx,st,w,snd),out=Q.result(m);let booked=null;
  if(!m.booked){m.booked=1;booked=ctx.answer?ctx.answer(m):S.mol&&G.answerRace?G.answerRace(S,m,0):null;save(ctx)}
  await uncover(m,ctx,st,w,snd,lab,out,booked);lab.stop();await st.close();return{...out,booked}}

// ---------- A. the equation: add molecules until both sides hold the same atoms
async function equation(m,ctx,st,w,snd){
  const id=m.id,r=RX[id],sides=Q.sides(id),want=Q.right(id),l=sides[0].length,need=want.reduce((a,b)=>a+b-1,0),n=want.map(()=>1);let taps=need+EASY,done=Q.even(id,n),shown=false;
  const mol=(k,q)=>`<div class="o1-r-mol" data-q="${q}" role="group" aria-label="${NAMES[k][1]}"><button type="button" class="o1-r-pm" data-d="1" aria-label="${X.more(NAMES[k][1])}">${$D(ic("plus",24))}</button><canvas aria-hidden="true"></canvas><b><output>1</output>${$D(formula(k))}</b><small>${$D(NAMES[k][1])}</small><button type="button" class="o1-r-pm" data-d="-1" aria-label="${X.less(NAMES[k][1])}">${$D(ic("minus",24))}</button></div>`;
  const side=(s,at)=>s.map((k,q)=>mol(k,at+q)).join('<i class="o1-r-plus" aria-hidden="true">+</i>'),names=sides.flat();
  st.e.classList.add("eq");
  st.set(`<div class="o1-r-tale"><p>${$D(w.story)}</p><p class="o1-r-goal">${$D(X.task)}</p></div>
    <div class="o1-r-eq" dir="ltr" data-n="${names.length}"${names.some(k=>/ /.test(NAMES[k][1]))?"":" data-short"}>${$D(side(sides[0],0))}<i class="o1-r-arrow" aria-hidden="true"><svg viewBox="0 0 28 20" width="28" height="20" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h21M17 3l7 7-7 7"/></svg></i>${$D(side(sides[1],l))}</div>
    <div class="o1-r-atoms" dir="ltr"></div>`,`<div class="o1-r-foot"><div class="o1-r-bonus" aria-live="polite"></div>${$D(go(X.show,"show","quiet"))}</div>`);
  const eq=st.q(".o1-r-eq"),box=st.q(".o1-r-atoms"),bon=st.q(".o1-r-bonus");
  const paint=()=>{const[a,b]=Q.atoms(id,n),els=[...new Set(Object.keys({...a,...b}))];
    names.forEach((k,q)=>{const d=st.q(`.o1-r-mol[data-q="${q}"]`),c=d.querySelector("canvas");d.querySelector("output").textContent=$Z($D(n[q]));if(c.dataset.now!==k+n[q]){c.dataset.now=k+n[q];portrait(c,k,n[q])}const[p,o]=d.querySelectorAll("button");p.setAttribute("aria-disabled",n[q]>=MOST);o.setAttribute("aria-disabled",n[q]<=1)});
    box.innerHTML=$Z($D(els.map(e=>{const x=a[e]||0,y=b[e]||0,t=Math.max(x,y),z=lim(150/t-3,7,17),row=(c,k)=>`<span class="${k}">${'<i></i>'.repeat(c)}${'<i class="gone"></i>'.repeat(t-c)}</span>`;return`<div class="o1-r-row${x===y?" ok":""}" data-e="${e}" style="--z:${z.toFixed(1)}px" role="img" aria-label="${ELEMENT[e]}: ${x}${sep()}${y}">${$D(row(x,"l"))}<b>${x===y?$D(ic("check",18)):`<span translate="no">${$D(e)}</span>`}</b>${$D(row(y,"r"))}</div>`}).join("")));
    bon.innerHTML=$Z($D(done?"":taps>0?`<span class="o1-r-dots" aria-hidden="true">${"<i></i>".repeat(taps)}</span>${$D(X.bonus(taps))}`:X.noBonus))};
  paint();snd("r-step");
  await new Promise(ok=>{const act=v=>{const b=v.target.closest("[data-d]"),s=v.target.closest('[data-to="show"]');if(s){want.forEach((x,q)=>n[q]=x);shown=true}else if(b&&b.getAttribute("aria-disabled")!=="true"){const q=+b.closest("[data-q]").dataset.q;n[q]=lim(n[q]+ +b.dataset.d,1,MOST);taps--;snd("r-step",{pitch:n[q]})}else return;
      done=Q.even(id,n);if(done)st.e.removeEventListener("click",act);paint();if(done)ok()};if(done)ok();else st.e.addEventListener("click",act)});
  m.more=!shown&&taps>=0?1:0;save(ctx);snd("r-even");eq.classList.add("even");box.classList.add("even");
  // even: what stays the same, and the two facts that help to win
  const[a]=Q.atoms(id,n),both=Object.keys(a).map(e=>`${a[e]} ${ELEMENT[e]}`),list=both.length>1?X.and(both.slice(0,-1).join(sep()),both[both.length-1]):both[0],[c,d]=Q.count(id);
  const hint=help(m);if(shown){m.eased=1;save(ctx)}
  st.say(X.even(list));bon.innerHTML="";st.q('[data-to="show"]').disabled=true;await st.wait(still()?60:620);st.e.classList.add("solved");
  st.q(".o1-r-tale").innerHTML=$Z(`<p class="o1-r-even">${$D(ic("check",22))}<span>${$D(X.even(list))}</span></p>${m.more?`<p class="o1-r-won">${$D(ic("plus",18))}<b>${$D(X.won)}</b></p>`:""}`);
  const mid=el('<div class="o1-r-mid"></div>'),end=()=>`<p class="o1-r-goal big">${$D(w.goal)}</p><p class="o1-r-stake">${w.prize?$D(w.prize.stake):$D(X.stake(st.years))}</p>`;box.replaceWith(mid);if(m.more)snd("r-win");
  // the player counts: which side has fewer molecules of gas
  if(hint<2&&id==="methanol"){mid.innerHTML=$Z(`<p class="o1-r-q">${$D(X.count)}</p>`);st.set(undefined,answers([["l",X.countLeft],["r",X.countRight],["s",X.countSame]],X.count));
    const pick=await st.press(),ok=pick===(d<c?"r":d>c?"l":"s");snd(ok?"r-even":"nope");mid.innerHTML=$Z(`<p class="o1-r-verdict ${ok?"yes":"no"}">${$D(ic(ok?"check":"close",20))}<span>${$D(X.fewer(c,d))}. ${$D(w.hints[0])}</span></p>${$D(end())}`)}
  else mid.innerHTML=$Z((hint>1?facts(m,w,hint>2)+(hint===2&&/ammonia|gas|methanol/.test(id)?`<p class="o1-r-soft">${$D(SAY.far)}</p>`:""):"")+end());
  if(hint<2&&id!=="methanol")st.e.classList.add("bare");
  const past=earlier(m,ctx);if(hint<2&&past.length)mid.append(el(`<button type="button" class="o1-r-link" data-book>${$D(ic("book",20))}${$D(X.book)}</button>`));
  const open=v=>{if(v.target.closest("[data-book]"))labBook(m,ctx,st);else if(v.target.closest("[data-lab]"))askLab(m,ctx,st,w)};st.e.addEventListener("click",open);
  st.set(undefined,hint>2?go(X.start):`<div class="o1-r-foot two"><button type="button" class="o1-b quiet" data-lab>${$D(ic("flask",20))}${$D(X.ask)}</button>${$D(go(X.start))}</div>`);await st.press();st.e.removeEventListener("click",open);st.e.classList.remove("eq","solved","bare")}
const answers=(l,label)=>`<div class="o1-r-bet${l.length===2?" two":""}" role="group" aria-label="${label}">${l.map(([k,t])=>`<button type="button" class="o1-b quiet" data-to="${k}">${$D(t)}</button>`).join("")}</div>`;
// the two facts that the equation tells: how many molecules of gas, and heat
function facts(m,w,full){const id=m.id,r=RX[id],[c,d]=Q.count(id),h=Math.round(Math.abs(r.heat)),balls=k=>`<span class="o1-r-cnt" aria-hidden="true">${"<i></i>".repeat(k)}</span>`;
  const f1=id==="water"?X.liquid(c,d):id==="cell"?X.water(c,d):d<c?X.fewer(c,d):d>c?X.moreOf(c,d):X.same(c,d),f2=id==="water"?X.power(h):id==="cell"?X.energy(h):r.heat<0?X.gives(h):X.takes(h);
  return`<div class="o1-r-facts"><div><p class="o1-r-ph">${$D(balls(c))}${$D(ic("next",18))}${$D(balls(d))}</p><b>${$D(f1)}</b>${full?`<small>${$D(w.hints[0])}</small>`:""}</div><div class="${r.heat<0?"warm":"cold"}"><p class="o1-r-ph">${$D(ic(id==="water"||id==="cell"?"power":"ga",26))}</p><b>${$D(f2)}</b>${full?`<small>${$D(w.hints[1])}</small>`:""}</div></div>`}

// ---------- a page over the scene: the lab, the lab book, two maps side by side
function page(st,title,inside,{cls="",foot=SAY.back}={}){return new Promise(ok=>{
  const from=document.activeElement,p=el(`<section class="o1-r-page ${cls}" role="dialog" aria-modal="true" aria-label="${title}" tabindex="-1"><header><h3>${$D(title)}</h3><button type="button" class="o1-r-x" aria-label="${foot}">${$D(ic("close",22))}</button></header><div class="o1-r-in"></div><footer><button type="button" class="o1-b quiet">${$D(foot)}</button></footer></section>`),box=p.querySelector(".o1-r-in");
  for(const x of [].concat(inside))typeof x==="string"?box.insertAdjacentHTML("beforeend",$Z(x)):box.append($Z($D(x)));
  const root=st.e.classList.contains("play")?st.e:st.e.parentNode;if(root!==st.e)p.classList.add("free");const rest=[...root.children].filter(x=>!x.inert);for(const x of rest)x.inert=true;
  const end=()=>{removeEventListener("keydown",key,true);for(const x of rest)x.inert=false;p.classList.add("off");setTimeout(()=>p.remove(),still()?0:170);if(from&&from.isConnected)from.focus({preventScroll:true});ok()},key=v=>{if(v.key==="Escape"&&!p.closest("[inert]")){v.preventDefault();v.stopImmediatePropagation();end()}};
  addEventListener("keydown",key,true);p.addEventListener("click",v=>{v.stopPropagation();if(v.target.closest(".o1-r-x,footer .o1-b"))end()});root.append($Z($D(p)));p.focus({preventScroll:true})})}
// everything that this contest hides, for free
async function askLab(m,ctx,st,w,t=null){const hint=help(m);if(hint<3&&!m.eased){m.eased=1;save(ctx)}st.snd("tap");
  const l=earlier(m,ctx),inside=[`<h4>${$D(SAY.facts)}</h4>${$D(facts(m,w,true))}`,t&&!t.burst?`<h4>${$D(SAY.last)}</h4><p>${$D(w.why[t.why])||""} <b>${$D((w.step||{})[t.why])||""}</b></p>`:"",`<h4>${$D(SAY.bars)}</h4><p>${$D(w.read)||$D(X.read)} ${flat(RX[m.id])?"":$D(X.readShort)} ${$D(X.readGap)}</p>`,hint<3?`<p class="o1-r-soft">${$D(SAY.free)}</p>`:""];
  if(l.length){const b=el(`<button type="button" class="o1-r-link">${$D(ic("book",20))}${$D(X.book)}</button>`);b.addEventListener("click",()=>labBook(m,ctx,st));inside.push(b)}
  await page(st,SAY.lab,inside)}
// the contests before this one: those with the same two axes first
const earlier=(m,ctx)=>{const log=ctx.S.mol&&ctx.S.mol.log||{},r=RX[m.id],like=k=>RX[k].x.unit===r.x.unit&&RX[k].y.unit===r.y.unit?1:0;return Q.IDS.filter(k=>k!==m.id&&log[k]).sort((a,b)=>like(b)-like(a)||log[b].y-log[a].y)};
const labBook=async(m,ctx,st)=>{st.snd("tap");try{await(await import("./book-view.js")).openLab(ctx,earlier(m,ctx)[0])}catch(e){console.warn("lab book",e)}};      // the one lab book of the game, open at the contest whose map has the same two sides
const flat=(r,part=.02)=>{const l=r.can.flat().filter(v=>v>0);return Math.min(...l)>(1-part)*Math.max(...l)};            // nature allows (nearly) the same at every place of the map

// ---------- B. the map and the reactor
// where the ring begins when the rules do not say it (m.start): a safe place that is neither good nor hopeless, so that the first sentence has something to say
export function begin(r,nx=r.x.at.length,ny=r.y.at.length){const L=r.limit,u=L&&L.axis==="x"&&L.dir<0?.6:.35;let b=null;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const s=r.score[j][i],d=Math.hypot(i/nx-u,j/ny-.38);if(s>=35&&s<=60&&(!L||((L.axis==="x"?i:j)-L.safe)*L.dir<=0)&&(!b||d<b.d))b={i,j,d}}return b||{i:Math.round(nx*u),j:Math.round(ny*.38)}}
// the name of an axis goes to the side of the map where no mark stands on it
const names=(map,field,r,pts)=>{const w=field.clientWidth,h=field.clientHeight,nx=r.x.at.length,ny=r.y.at.length;if(!w)return;const at=pts.map(([i,j])=>[(i+.5)/nx*w,(1-(j+.5)/ny)*h]),on=(right,top)=>at.some(([x,y])=>(right?w-x:x)<125&&(top?y:h-y)<32);
  map.classList.toggle("xl",on(true,false)&&!on(false,false));map.classList.toggle("yr",on(false,true)&&!on(true,true)&&!(r.limit&&r.limit.dir>0))};
// what came out, counted in the mixture that left the reactor; z: the same counted in the picture
function mixture(id,t,z){const r=RX[id],k=Object.fromEntries(r.gas.map((g,n)=>[g,r.mix[t.j]?.[t.i]?.[n]||0])),part=(a,...l)=>Math.round(100*k[a]/(l.reduce((s,x)=>s+k[x],0)||1));let a,b;
  switch(id){
    case"methanol":a=Math.round(t.got);b=part("CO","CO2","CH3OH","CO");return SAY.ofCO2(a,b,100-a-b);
    case"gas":a=part("CH4","CH4","CO","CO2");return SAY.ofCH4(100-a,a);
    case"plasma":a=part("CO","CO","CO2");return SAY.ofCO(a,100-a);
    case"arc":return SAY.ofAir(Math.round(k.NO));
    case"ammonia":return z.n?X.ofGas(z.n,z.of):X.few(z.of,NAMES.NH3[1])+".";
    case"water":a=Math.round(100*t.can/t.got);return SAY.ofPower(a,100-a);
    default:if(r.unit==="W/cm²")return X.made(z.n,z.of,NAMES[z.k][0]);a=Math.round(100*amount(r,t.got)/RX.water.can[0][0]);return SAY.ofCell(a,100-a)}}      // 39.4 kWh: all the energy that a kilogram of hydrogen gives when it burns to water

async function trials(m,ctx,st,w,snd){
  const S=ctx.S,id=m.id,r=RX[id],nx=r.x.at.length,ny=r.y.at.length,L=r.limit,hint=help(m),all=()=>m.rounds+(m.more>0?1:0),me=m.trials[0],lastOf=()=>me[me.length-1],bent=!flat(r,.25);
  let{i,j}=lastOf()||(m.start?{i:m.start[0],j:m.start[1]}:begin(r,nx,ny)),ves=null,tl=0,told=0;const px=i=>100*(i+.5)/nx,py=j=>100*(1-(j+.5)/ny);
  st.e.classList.add("play");st.up();
  st.set(`<div class="o1-r-ves"></div><div class="o1-r-info"></div>
    <div class="o1-r-map" dir="ltr" style="--nx:${nx};--ny:${ny}"><div class="o1-r-ybar"><small>${$D(val(r.y,ny-1))}</small><small>${$D(val(r.y,0))}</small><div class="o1-r-val y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="${w.y}" aria-valuemin="0" aria-valuemax="${ny-1}"></div></div>
      <div class="o1-r-field"><canvas class="lamp" aria-hidden="true"></canvas><canvas class="can" aria-hidden="true"></canvas><div class="o1-r-hat"></div><span class="o1-r-an y">${$D(ic("up",14))}${$D(w.y)}</span><span class="o1-r-an x">${$D(w.x)}${$D(ic("next",14))}</span><i class="o1-r-h"></i><i class="o1-r-v"></i><div class="o1-r-marks"></div><i class="o1-r-ring"></i><span class="o1-r-tip" aria-hidden="true"></span></div>
      <button type="button" class="o1-r-lab">${$D(X.ask)}</button><div class="o1-r-xbar"><small>${$D(val(r.x,0))}</small><small>${$D(val(r.x,nx-1))}</small><div class="o1-r-val x" role="slider" tabindex="0" aria-label="${w.x}" aria-valuemin="0" aria-valuemax="${nx-1}"></div></div></div>
    <div class="o1-r-why"></div><ul class="vh o1-r-list"></ul>`,go("","try"));
  const q=st.q,field=q(".o1-r-field"),marks=q(".o1-r-marks"),hat=q(".o1-r-hat"),info=q(".o1-r-info"),why=q(".o1-r-why"),vx=q(".o1-r-val.x"),vy=q(".o1-r-val.y"),cv=q(".lamp"),cc=q(".can");
  const old=q(".o1-r-auto");old&&old.remove();const auto=el(`<button type="button" class="o1-r-auto">${$D(X.auto)}</button>`);q(".o1-sh").append($Z($D(auto)));
  auto.addEventListener("click",v=>{if(auto.dataset.to)return;v.stopPropagation();auto.dataset.to="auto";auto.textContent=$Z($D(X.sureAuto));snd("r-step");setTimeout(()=>{delete auto.dataset.to;auto.textContent=$Z($D(X.auto))},3500)});
  q(".o1-r-lab").addEventListener("click",v=>{v.stopPropagation();if(!ves.busy)askLab(m,ctx,st,w,lastOf())});
  ves=mount(q(".o1-r-ves"),{id,still:still()});q(".o1-r-ves").addEventListener("o1:pop",()=>snd("r-pop"));
  // what the trials of all have shown about the vessel: up to `lo` it has held, from `hi` on it breaks
  const know=()=>{if(!L)return null;let lo=L.safe,hi=null;for(const t of m.trials.flat()){const v=L.axis==="x"?t.i:t.j;if(t.burst){if(hi===null||(L.dir>0?v<hi:v>hi))hi=v}else if(L.dir>0?v>lo:v<lo)lo=v}return{lo,hi}};
  const odds=(i,j)=>{const k=know();if(!k)return 0;const v=L.axis==="x"?i:j,d=(v-k.lo)*L.dir;if(d<=0)return 0;if(k.hi!==null&&(v-k.hi)*L.dir>=0)return 1;const end=k.hi!==null?k.hi:L.last+L.dir;return lim(d/((end-k.lo)*L.dir),0,1)};
  const hatch=()=>{const k=know();if(!k)return;const n=L.axis==="x"?nx:ny,edge=(v,up)=>100*(up?(v+1)/n:v/n),y=L.axis==="y",up=L.dir>0;const zone=(a,b,cls,t)=>{const s=edge(a,true),e=edge(b,true);const lo=Math.min(s,e),hi=Math.max(s,e);if(hi-lo<.5)return"";return`<i class="${cls}" style="${y?`left:0;right:0;bottom:${lo}%;height:${hi-lo}%`:`top:0;bottom:0;left:${lo}%;width:${hi-lo}%`}">${t?`<b>${$D(t)}</b>`:""}</i>`};
    const end=up?n-1:-1,mid=k.hi===null?end:up?k.hi-1:k.hi,from=up?k.lo:k.lo-1;hat.className=`o1-r-hat ${L.axis} ${up?"up":"down"}`;hat.innerHTML=$Z(zone(from,mid,"may",(mid-from)*L.dir>1||y?w.edge:"")+(k.hi!==null?zone(mid,end,"sure",""):""))};
  // the light on the map: only around the own trials. After a right guess also thin lines of what nature allows, like the heights on a map
  const seen=()=>bent&&m.bet&&m.bet.me!==undefined&&m.bet.me===m.bet.right&&me.length>0;
  const lamp=()=>{const W=field.clientWidth,H=field.clientHeight,D=Math.min(2,devicePixelRatio||1);if(!W)return;cv.width=W*D;cv.height=H*D;const g=cv.getContext("2d");g.scale(D,D);for(const t of me)if(!t.burst){const x=W*px(t.i)/100,y=H*py(t.j)/100,R=Math.max(W/nx,H/ny)*2.4,f=g.createRadialGradient(x,y,0,x,y,R),c=shade(t.score);f.addColorStop(0,css(c,.95));f.addColorStop(.35,css(c,.6));f.addColorStop(1,css(c,0));g.fillStyle=f;g.fillRect(x-R,y-R,2*R,2*R)}
    if(seen()&&!st.e.classList.contains("end")){heights(cc,r);if(!q(".o1-r-an.l"))field.append(el(`<span class="o1-r-an l">${$D(SAY.lines)}</span>`))}};
  const SHIFT={engineer:[-8,-7],treasurer:[8,-7],forester:[0,9]};
  const mark=(c,t,n,fresh)=>{const e=c?el(`<span class="o1-r-m riv ${t.burst?"burst":""} ${fresh?"new":""}" data-c="${c}">${t.burst?$D(crackIcon):""}${$D(emblem(S.co[c],t.burst?13:15))}</span>`):el(`<span class="o1-r-m own ${t.burst?"burst":""} ${fresh?"new":""}" data-n="${n}">${t.burst?$D(crackIcon):`<b>${$D(res(r,t.got,false))}</b>`}<small>${$D(n)}</small></span>`);
    const s=c?[...(SHIFT[S.co[c].style]||[0,0])]:[t.i===nx-1?-9:t.i===0?9:0,0];if(c&&(t.j===0&&s[1]>0||t.j===ny-1&&s[1]<0))s[1]=-s[1]/3;e.style.cssText=`left:${px(t.i)}%;top:${py(t.j)}%;--sx:${s[0]}px;--sy:${s[1]}px`;if(!c&&!t.burst){ink(e,t.score);e.dataset.s=t.score;const up=[...marks.querySelectorAll(".own[data-s]")].filter(x=>+x.dataset.s>t.score).sort((a,b)=>a.dataset.s-b.dataset.s)[0];if(up){up.before(e);return e}}marks.append($Z($D(e)));return e};      // the best own result lies on top
  const list=()=>{q(".o1-r-list").innerHTML=$Z(me.map((t,n)=>`<li>${$D(X.result(n+1,t.burst?X.none:res(r,t.got),`${val(r.x,t.i)}${sep()}${val(r.y,t.j)}`))}</li>`).join("")+[1,2,3].flatMap(c=>m.trials[c].map(t=>`<li>${$D(T.CO[S.co[c].style].name)}: ${$D(val(r.x,t.i))}${$D(sep())}${$D(val(r.y,t.j))}${t.burst?`. ${$D(X.burst(T.CO[S.co[c].style].name))}`:""}</li>`)).join(""))};
  // the ring, the two values at the rims and the risk on the button
  const place=quiet=>{const x=px(i),y=py(j);field.style.setProperty("--x",x+"%");field.style.setProperty("--y",y+"%");q(".o1-r-map").style.setProperty("--fx",x/100);q(".o1-r-map").style.setProperty("--fy",y/100);vx.textContent=$Z($D(val(r.x,i)));vy.textContent=$Z($D(val(r.y,j)));q(".o1-r-tip").textContent=$Z(`${$D(val(r.x,i))} · ${$D(val(r.y,j))}`);
    for(const[e,n,a]of[[vx,i,r.x],[vy,j,r.y]]){e.setAttribute("aria-valuenow",n);e.setAttribute("aria-valuetext",$Z($D(val(a,n))))}const o=odds(i,j),b=q('[data-to="try"]'),again=me.some(t=>t.i===i&&t.j===j);field.classList.toggle("risk",o>0);try{ctx.sound&&ctx.sound.mood&&ctx.sound.mood({worry:.75*o})}catch{}      // the music darkens where the vessel may break
    field.classList.toggle("again",again);
    const z=q(".o1-r-map").classList,fw=field.clientWidth||330,fh=field.clientHeight||200,vw=vx.offsetWidth,at=x/100*(fw-vw),[wa,wb]=[...vx.parentNode.querySelectorAll("small")].map(e=>e.offsetWidth);z.toggle("l",at<wa+6);z.toggle("r",at+vw>fw-wb-6);z.toggle("t",y/100*fh<33);z.toggle("b",(1-y/100)*fh<33);
    names(q(".o1-r-map"),field,r,[[i,j],...m.trials.flat().map(t=>[t.i,t.j])]);
    if(b)b.disabled=again,b.classList.toggle("wait",again);if(b&&again)b.innerHTML=$Z(`<span>${$D(X.move)}</span>`);else if(b)b.innerHTML=$Z(`<span>${$D(X.try)}${o>=1?`<small>${$D(X.sure)}</small>`:(o>0?`<small>${$D(X.risk(Math.round(100*o)))}</small>`:"")}</span>`),b.classList.toggle("dare",o>0);if(!quiet){const t=lastOf();info.classList.toggle("old",!!t&&(t.i!==i||t.j!==j));q(".o1-r-made")?.remove();q(".o1-r-loud")?.remove();clearTimeout(told);q(".o1-r-read")?.remove();ves.set({i,j});snd("r-step",{pitch:i,gain:.4})}};
  const goTo=(a,b)=>{field.classList.remove("first");a=lim(a,0,nx-1);b=lim(b,0,ny-1);if(a===i&&b===j||ves.busy)return;i=a;j=b;place()};
  let hold=false,free=false,moved=false;const aim=v=>{const b=field.getBoundingClientRect();goTo(Math.floor((v.clientX-b.left)/b.width*nx),Math.floor((1-(v.clientY-b.top)/b.height)*ny))};
  field.addEventListener("pointerdown",v=>{if(!free||v.target.closest("button"))return;hold=true;field.setPointerCapture(v.pointerId);if(v.pointerType!=="mouse")field.classList.add("drag");aim(v)});field.addEventListener("pointermove",v=>hold&&free&&aim(v));for(const n of["pointerup","pointercancel"])field.addEventListener(n,()=>{hold=false;field.classList.remove("drag")});
  for(const[e,ax]of[[vx,"x"],[vy,"y"]]){let on=false;const rail=e.parentNode;rail.addEventListener("pointerdown",v=>{if(!free)return;on=true;rail.setPointerCapture(v.pointerId);slide(v)});const slide=v=>{const b=field.getBoundingClientRect();ax==="x"?goTo(Math.floor((v.clientX-b.left)/b.width*nx),j):goTo(i,Math.floor((1-(v.clientY-b.top)/b.height)*ny))};rail.addEventListener("pointermove",v=>on&&free&&slide(v));for(const n of["pointerup","pointercancel"])rail.addEventListener(n,()=>on=false);
    e.addEventListener("keydown",v=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:3,PageDown:-3,Home:-99,End:99}[v.key];if(!d||!free)return;v.preventDefault();ax==="x"?goTo(i+d,j):goTo(i,j+d)})}
  // the two bars: what nature allows at this place, and what came out. Longer is always better
  const top=Math.max(...r.can.flat().filter(x=>x!==null&&isFinite(x)&&x>0).map(x=>amount(r,x)));
  const bars=t=>{const b=Q.best(me.slice(0,-1)),wide=v=>(100*lim(amount(r,v)/top,.012,1)).toFixed(1)+"%",bar=(cls,name,v)=>`<div class="o1-r-bar ${cls}"><span>${$D(name)}</span><i><u style="--w:${wide(v)}"></u>${cls!=="can"&&b&&b.got!==t.got?`<s style="--b:${wide(b.got)}"></s>`:""}</i><b>${$D(res(r,v,!w.per))}</b></div>`;info.className="o1-r-info bars";info.style.setProperty("--bw",r.unit==="%"?"52px":w.per?"48px":"84px");info.innerHTML=$Z($D(t.burst?`<div class="o1-r-lost">${$D(ic("warn",22))}<p>${$D(w.bang)} ${$D(SAY.cost)}</p></div>`:(w.per?`<p class="o1-r-per">${$D(w.per)}</p>`:"")+bar("can",w.can,t.can)+bar("got",w.got,t.got)))};
  const talk=()=>{let c=1+(m.y%3);const say=()=>{const s=S.co[c].style;info.className="o1-r-info talk";info.innerHTML=$Z(`<figure>${$D(face(S.co[c],"s"))}<blockquote>${$D(w.talk[s])||""}</blockquote></figure>`);faces(info);c=c%3+1};say();clearInterval(tl);if(!still())tl=setInterval(()=>{if(!info.isConnected||!info.classList.contains("talk"))return clearInterval(tl);say()},3400)};
  const pips=()=>`<span class="o1-r-pips" aria-hidden="true">${Array.from({length:all()},(_,n)=>{const t=me[n];return`<i class="${n>=m.rounds?"plus ":""}${t?t.burst?"burst":"done":n===me.length?"now":""}"${t&&!t.burst?` style="background:${css(shade(t.score))}"`:""}></i>`}).join("")}</span>`;
  const head=()=>{const n=Math.min(all(),me.length+1);st.title(w.title,`${pips()}${me.length>=all()?X.over:m.round>=m.rounds?X.last:X.trial(n,all())}`)};
  // what is on the map already (after a break in the middle of the contest)
  for(let c=3;c>=0;c--)m.trials[c].forEach((t,n)=>mark(c,t,n+1).classList.toggle("old",c>0&&n<m.trials[c].length-1));hatch();list();place(true);ves.set({i,j});requestAnimationFrame(lamp);const obs=new ResizeObserver(lamp);obs.observe(field);
  // the sentence under the map: how much it says depends on the help that is left
  const cause=t=>w.why[t.why]||"",next=t=>(w.step||{})[t.why]||"",named=k=>lower((w.bet||{})[k]||k);
  const tell=t=>{const guess=t&&me.length===1&&m.bet&&m.bet.me!==undefined,ok=guess&&m.bet.me===m.bet.right,see=hint>1||guess;why.className="o1-r-why"+(t?t.burst?" bad":guess?ok?" yes":" no":t.why==="both"&&see?" good":see?" told":" ask":"");
    why.innerHTML=$Z($D(!t?`<p class="o1-r-goal">${$D(w.goal)}</p><p>${$D(X.first)}</p>`:t.burst?`<p>${$D(w.after)||$D(X.burstMe)}</p>`:guess?`<p>${$D(ic(ok?"check":"close",18))}<b>${ok?$D(X.betYes):$D(X.betNo(named(m.bet.right)))}</b> ${$D(cause(t))}</p>`:hint>2?`<p>${$D(cause(t))} <b>${$D(next(t))}</b></p>`:hint>1?`<p>${$D(cause(t))}</p>`:hint>0?`<p>${$D(SAY.look)}</p><button type="button" class="o1-r-because">${$D(X.because)}</button>`:`<p>${$D(SAY.later)}</p>`));
    const b=q(".o1-r-because");b&&b.addEventListener("click",v=>{v.stopPropagation();snd("tap");why.className="o1-r-why "+(t.why==="both"?"good":"told");why.innerHTML=$Z(`<p>${$D(cause(t))}</p>`);st.say(cause(t))})};
  // how to read the two bars: after the first trial of the first contest, and again only when the player has needed more help
  const read=t=>{const wide=amount(r,t.got)/amount(r,t.can)<.8,b=el(`<button type="button" class="o1-r-read"><span>${$D(w.read)||$D(X.read)}${wide||!flat(r)?` <b>${wide?$D(X.readGap):$D(X.readShort)}</b>`:""}</span><i>${$D(SAY.ok)}</i></button>`);b.addEventListener("click",v=>{v.stopPropagation();b.remove();vx.focus({preventScroll:true})});q(".o1-r-map").append($Z($D(b)))};
  if(lastOf()){bars(lastOf());tell(lastOf())}else{talk();tell()}
  const lab={q,field,marks,cv,cc,hat,ves,px,py,mark,info,why,lamp,know,top,auto,stop(){clearInterval(tl);clearTimeout(told);obs.disconnect();ves.stop();auto.remove()}};
  // predict, then look: before the first trial the player says what will hold the reaction back at the first place of the ring
  let ready=null;
  if(m.bet&&hint>0&&hint<3&&!me.length&&m.bet.me===undefined&&m.bet.ask.length>1){head();const ask=X.bet(val(r.x,i),val(r.y,j));clearInterval(tl);info.className="o1-r-info bet";info.innerHTML=$Z(`<p>${$D(ask)}</p>`);st.e.classList.add("guess");field.classList.add("first");st.say(ask);
    st.set(undefined,answers(m.bet.ask.map(k=>["bet:"+k,(w.bet||{})[k]||k]),ask));ready=await st.press();if(ready!=="auto"){Q.bet(m,ready.slice(4));ready="try";save(ctx)}st.e.classList.remove("guess")}
  while(m.round<m.rounds||m.more===1){
    head();free=true;const more=m.round>=m.rounds;if(!ready)st.set(undefined,go("","try"));auto.disabled=false;place(true);st.e.classList.toggle("extra",more);field.classList.toggle("first",!me.length);if(me.length&&!document.querySelector(".o1-r-page")&&!st.e.contains(document.activeElement))vx.focus({preventScroll:true});const a=ready||await st.press(!!lastOf()||more);ready=null;free=hold=false;auto.disabled=true;q(".o1-r-read")?.remove();clearTimeout(told);
    if(a==="auto"){m.eased=1;while(m.round<m.rounds)Q.step(S,m,-1);if(m.more===1){Q.extra(m,0,Q.rival(S,m,0));m.more=2}save(ctx);marks.innerHTML="";for(let c=3;c>=0;c--)m.trials[c].forEach((t,n)=>mark(c,t,n+1,1));hatch();lamp();list();head();await st.wait(700);break}
    const got=more?[Q.extra(m,0,[i,j])]:Q.step(S,m,0,[i,j]),t=got[0],guess=me.length===1&&m.bet&&m.bet.me!==undefined;if(more)m.more=2;save(ctx);
    // the trial runs; a tap goes to its end
    st.set(undefined,skipper);const t0=performance.now(),quick=()=>{if(performance.now()-t0>300)ves.skip()};st.e.addEventListener("click",quick);st.e.classList.add("run");q(".o1-r-lab").disabled=true;clearInterval(tl);info.className="o1-r-info wait";info.innerHTML=$Z(`<p>${guess?$D(SAY.guess(named(m.bet.me))):$D(X.running)}</p>`);why.className="o1-r-why wait";q(".o1-r-made")?.remove();q(".o1-r-loud")?.remove();snd("r-run",{id});await ves.run(t);st.e.removeEventListener("click",quick);st.e.classList.remove("run");
    if(t.burst)snd("r-burst");bars(t);tell(t);snug(st,field,ny);if(guess)snd(m.bet.me===m.bet.right?"r-even":"nope");
    if(!t.burst){const p=el(`<p class="o1-r-made">${$D(mixture(id,t,ves.made()))}</p>`),live=ves.alive(t.got/t.can);q(".o1-r-ves").append($Z($D(p)));if(live&&hint>0&&!moved){moved=true;const l=[X.alive,p.innerHTML];let n=0;const turn=()=>{if(!p.isConnected)return;const e=el(`<p class="o1-r-made">${$D(l[n])}</p>`);p.replaceChildren(...[...e.childNodes].map(v=>$Z($D(v))));n++;if(n<2)told=setTimeout(turn,4200)};told=setTimeout(turn,3000)}}
    mark(0,t,me.length,1);lamp();head();st.say(t.burst?w.bang+" "+(w.after||""):X.result(me.length,res(r,t.got),why.textContent));await st.wait(t.burst?700:420);
    if(got.length>1)for(const e of marks.querySelectorAll(".riv"))e.classList.add("old");
    for(const x of got.slice(1)){const e=mark(x.c,x,m.round,1);snd(x.burst?"r-burst":"r-step",{pan:(x.c-1.5)/2,gain:.6});if(x.burst){e.classList.add("tell");e.append(el(`<em class="${py(x.j)<30?"low":""}" style="--k:${(px(x.i)/100).toFixed(2)}">${$D(X.burst(T.CO[S.co[x.c].style].name))}</em>`));if(!still())field.animate([{transform:"none"},{transform:"translate(3px,-2px)"},{transform:"translate(-3px,2px)"},{transform:"none"}],{duration:220})}hatch();await st.wait(x.burst?620:240)}
    const loud=got.slice(1).find(x=>x.burst),word=loud?voice(S,loud.c,"burst",m.round):"";if(word){const e=el(`<div class="o1-r-loud">${$D(bubble(S.co[loud.c],word))}</div>`);faces(e);q(".o1-r-loud")?.remove();q(".o1-r-ves").append($Z($D(e)));setTimeout(()=>e.remove(),4200)}
    if(hint>2&&me.length===1&&!t.burst&&(!earlier(m,ctx).length||S.mol&&S.mol.hint>0))read(t);q(".o1-r-lab").disabled=false;hatch();list();st.calm()}
  head();free=false;return lab}
// longer texts (another language, a title of two lines) make the map a little lower on a phone, so that nothing has to be scrolled
const snug=(st,field,ny)=>{const b=st.q(".o1-sb"),over=b.scrollHeight-b.clientHeight;if(over>0&&innerWidth<760&&field.clientHeight)field.parentNode.style.setProperty("--ch",Math.max(14,(field.clientHeight-over)/ny).toFixed(2)+"px")};
// one sentence of a rival, always the same one in the same moment of a game
const voice=(S,c,k,n=0)=>{const l=(SAY2[S.co[c].style]||{})[k]||[];return l.length?l[(S.seed+S.y+c+n)%l.length]:""},bubble=(o,t)=>`<figure class="o1-r-word">${$D(face(o,"s"))}<blockquote>${$D(t)}</blockquote></figure>`;
const faces=e=>{for(const g of e.querySelectorAll("img[data-src]")){g.src=g.dataset.src+".webp";g.removeAttribute("data-src")}};
const ink=(e,score)=>{const dark=score>58,c=shade(score).map(v=>Math.round(dark?v+(255-v)*.28:v*.84));e.style.setProperty("--c",css(c));e.classList.toggle("ink",dark)};

// ---------- C. the results turn over from low to high, then the whole map is lit
const bestOf=(r,ok=()=>true)=>{let b=[0,0],z=-1;r.score.forEach((l,j)=>l.forEach((s,i)=>{if(s>z&&ok(i,j)){z=s;b=[i,j]}}));return b};      // the best place that is still whole in this contest
const along=(a,v)=>{const l=a.at;if(v<=l[0])return 0;for(let n=1;n<l.length;n++)if(v<=l[n])return n-1+(v-l[n-1])/(l[n]-l[n-1]);return l.length-1};
const plain=(a,v)=>a.unit==="H2O:CH4"?`${num(v,3)} : 1`:`${v.toLocaleString("en-US")} ${a.unit}`;
const link=(u,t)=>u?`<p class="o1-r-src"><a href="${u}" target="_blank" rel="noopener">${$D(t)||$D(new URL(u).hostname.replace("www.",""))}</a></p>`:"";
const broken=(r,at)=>{const L=r.limit;if(!L||at===null||at===undefined)return"";const n=(L.axis==="x"?r.x:r.y).at.length,lo=100*(L.dir>0?at:0)/n,hi=100*(L.dir>0?1:(at+1)/n);return hi-lo>.5&&(L.dir>0?at<n:at>=0)?`<i class="sure" style="${L.axis==="y"?`left:0;right:0;bottom:${lo}%;height:${hi-lo}%`:`top:0;bottom:0;left:${lo}%;width:${hi-lo}%`}">${L.axis==="y"||hi-lo>27?`<b class="${L.dir<0?"deep":"high"}">${$D(X.broke)}</b>`:""}</i>`:""};
const tests=r=>(r.pub||[]).flatMap(p=>(p.at||[]).map(([x,y],n)=>({x,y,v:p.v[n]})));
const testText=(r,p)=>{const near=(a,v)=>a.at.reduce((b,x,n)=>Math.abs(x-v)<Math.abs(a.at[b]-v)?n:b,0);return SAY.oneTest(res(r,p.v),plain(r.x,p.x),plain(r.y,p.y),res(r,r.got[near(r.y,p.y)][near(r.x,p.x)]))};
const dots=(r,px,py)=>{const l=tests(r);return l.length?`<div class="o1-r-pubs" role="slider" tabindex="0" aria-label="${X.dots}" aria-valuemin="1" aria-valuemax="${l.length}" aria-valuenow="1" aria-valuetext="${testText(r,l[0])}">${l.map(p=>`<i class="o1-r-pub" style="left:${px(along(r.x,p.x)).toFixed(1)}%;top:${py(along(r.y,p.y)).toFixed(1)}%"></i>`).join("")}</div>`:""};
// a tap near a dot, or the arrow keys, tells its value; show("") when it is closed again
const probe=(marks,r,show)=>{const e=marks.querySelector(".o1-r-pubs"),l=tests(r);if(!e)return;const is=()=>[...e.children].findIndex(x=>x.classList.contains("on")),pick=n=>{const old=is();for(const x of e.children)x.classList.remove("on");if(n<0||n===old)return show("");e.children[n].classList.add("on");const t=testText(r,l[n]);e.setAttribute("aria-valuenow",n+1);e.setAttribute("aria-valuetext",$Z($D(t)));show(t)};
  e.addEventListener("click",v=>{v.stopPropagation();const d=[...e.children].map(x=>{const b=x.getBoundingClientRect();return Math.hypot(b.left+b.width/2-v.clientX,b.top+b.height/2-v.clientY)}),n=d.indexOf(Math.min(...d));if(d[n]<24)pick(n);else if(is()>=0)pick(-1)});
  e.addEventListener("keydown",v=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[v.key];if(!d)return;v.preventDefault();pick((Math.max(is(),d>0?-1:0)+d+l.length)%l.length)})};
// the star of the best place on the own best mark or right beside it: the mark then shows its number only (the value stands above or below the map)
const beside=(e,t,top)=>{if(!e||!t)return;const a=Math.abs(t.i-top[0]),b=Math.abs(t.j-top[1]);if(!a&&!b)e.classList.add("under");else if(a<2&&b<2)e.classList.remove("top")};
const path=(l,px,py)=>l.length>1?`<svg class="o1-r-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${l.map(([i,j])=>px(i)+","+py(j)).join(" ")}" pathLength="1"/></svg>`:"";
async function uncover(m,ctx,st,w,snd,lab,out,booked){
  const S=ctx.S,id=m.id,r=RX[id],{field,marks,px,py}=lab,L=r.limit,own=m.trials[0],hint=help(m),top=bestOf(r,(i,j)=>!Q.breaks(m,i,j)),order=[0,1,2,3].sort((a,b)=>out.score[a]-out.score[b]||(a===out.win)-(b===out.win)),share=out.tie??-1;
  const vals=out.best.filter(Boolean).map(b=>b.got),fine=[2,3,4].find(d=>d>=(r.unit==="%"||r.unit==="W/cm²"?2:3)&&new Set(vals.map(v=>res(r,v,false,d))).size===new Set(vals).size)||3,nameOf=c=>c?T.CO[S.co[c].style].name:X.you;
  lab.auto.remove();lab.q(".o1-r-lab").remove();lab.q(".o1-r-read")?.remove();st.e.classList.remove("extra");st.e.classList.add("end");names(lab.q(".o1-r-map"),field,r,m.trials.flat().map(t=>[t.i,t.j]));st.title(X.reveal,w.goal);
  const ves=st.q(".o1-r-ves"),row=el(`<div class="o1-r-four" role="group" aria-label="${X.reveal}">${[0,1,2,3].map(c=>{const b=out.best[c];return`<div class="o1-r-one" data-c="${c}" style="--h:${(out.score[c]/100).toFixed(3)};--c:var(--o1-${S.co[c].style})"><div class="o1-r-cup"><span class="f">${$D(emblem(S.co[c],24))}</span><span class="b">${b?`<b>${$D(res(r,b.got,false,fine))}</b>${r.unit==="%"?"":`<small>${$D(tail(r).trim())}</small>`}`:`<small>${$D(X.none)}</small>`}</span></div><i class="o1-r-pole"></i>${$D(face(S.co[c],"s"))}<small>${$D(T.CO[S.co[c].style].short)}</small></div>`}).join("")}</div>`);
  for(const e of marks.querySelectorAll(".riv"))e.classList.add("old");lab.ves.stop();ves.replaceWith(row);lab.info.remove();faces(row);
  // what stays on the screen: the own way, the lesson, and without any help also what held each trial back
  let tall=0,wide=0;const say=h=>{const y=lab.why;y.className="o1-r-why end";y.innerHTML=$Z($D(h));if(wide!==innerWidth){wide=innerWidth;tall=0;y.style.minHeight=""}if(y.offsetHeight>tall){tall=y.offsetHeight;y.style.minHeight=tall+"px";snug(st,field,r.y.at.length)}},turned=()=>{if(!lab.why.isConnected)removeEventListener("resize",turned);else if(wide!==innerWidth){lab.why.style.minHeight="";snug(st,field,r.y.at.length)}},first=own.find(t=>!t.burst),up=out.best[0]&&first&&out.best[0]!==first&&out.best[0].score>first.score?X.better(res(r,first.got,false,fine),res(r,out.best[0].got,true,fine),own.length)+".":"",held=new Map();
  own.forEach((t,n)=>{const k=t.burst?X.burst(X.you).replace(/\.$/,""):(w.bet||{})[t.why]||w.why[t.why]||"";held.set(k,[...held.get(k)||[],n+1])});      // trials that were held back by the same thing stand together
  const causes=hint<1?`<ul class="o1-r-held" aria-label="${SAY.held}">${[...held].map(([k,l])=>`<li>${l.map(n=>`<i>${$D(n)}</i>`).join("")}<span>${$D(k)}</span></li>`).join("")}</ul>`:"";
  addEventListener("resize",turned);
  // the own result beside published ones: on a large screen it stands beside the lesson, everywhere else it is one tap away
  const strip=scale(id,{at:m.at,trials:m.trials.map(l=>l.map(t=>[t.i,t.j,t.score,t.burst?1:0,t.round]))}),room=()=>strip&&innerWidth>=760&&innerHeight>=(innerWidth>innerHeight?700:900),side=()=>{const e=el('<div class="o1-r-side"></div>');e.append(...[...[".o1-r-beside",".o1-r-strip"].map(q=>strip.querySelector(q).cloneNode(true))].map(v=>$Z($D(v))));return e.outerHTML};
  let thought="";const teach=()=>say(thought?`${$D(thought)}<p>${$D(w.lesson[1])}</p>`:`${up?`<p class="o1-r-up">${$D(ic("up",17))}${$D(up)}</p>`:""}<h3>${causes?$D(SAY.held):$D(X.teach)}</h3>${$D(causes)}<p>${$D(w.lesson[0])}</p>${causes?"":`<p>${$D(w.lesson[1])}</p>`}${tests(r).length?`<p class="o1-r-src">${$D(X.dots)}</p>`:""}${room()?$D(side()):""}`);
  const think=ok=>`<p class="o1-r-verdict ${ok?"yes":"no"}">${$D(ic(ok?"check":"close",20))}<span><b>${ok?$D(SAY.pressYes):$D(SAY.pressNo)}</b> ${$D(X.moreOf(...Q.count(id)))}. ${$D(SAY.pressWhy)}</span></p>`;if(id==="gas")thought=think(false);teach();lab.why.innerHTML=$Z(thought="");      // the text below the map has its full height from the start, so that the map stays where it is
  st.set(undefined,skipper);skippable(st);await st.wait(750);
  for(const c of order){const d=row.querySelector(`[data-c="${c}"]`),last=c===order[3],b=out.best[c];if(last)d.classList.add("tense");await st.wait(last?1100:560);d.classList.remove("tense");d.classList.add("open");lab.why.innerHTML=$Z(`<p class="o1-r-big">${b?$D(X.found(nameOf(c),res(r,b.got,true,fine),val(r.x,b.i),val(r.y,b.j))):$D(X.empty(nameOf(c)))}</p>`);snd(last&&out.win>=0?"r-pop":"r-step",{pitch:order.indexOf(c)*4});
    if(b&&c){const e=marks.querySelectorAll(`.riv[data-c="${c}"]`)[b.round];if(e){e.classList.remove("old");e.classList.add("hit")}}await st.wait(last?420:300)}
  // the patent: one winner, or two that share it
  const v=out.win,won=[v,share].filter(c=>c>=0),mine=won.includes(0);
  for(const c of won){const d=row.querySelector(`[data-c="${c}"]`);d.classList.add("won");d.append(el(`<i class="o1-r-seal" aria-hidden="true">${$D(ic("crown",20))}</i>`))}if(v>=0)snd(mine?"r-win":"r-even");
  const t1=v<0?X.winNone:share>=0?mine?X.share(lower(nameOf(won.find(c=>c>0)))):X.shareOf(nameOf(v),lower(nameOf(share))):v===0?X.winMe:X.winOf(nameOf(v)),late=v>=0&&[0,1,2,3].some(c=>!won.includes(c)&&out.best[c]&&res(r,out.best[c].got,false,fine)===res(r,out.best[v].got,false,fine)),t2=v<0?"":(late?(mine?SAY.firstMe:SAY.first)+" ":"")+(w.prize?share>=0&&mine?w.prize.both:v===0?w.prize.me:w.prize.other:share>=0&&mine?X.sharePrize:v===0?X.prizeMe(st.years):X.prize(st.years));const word=v>0&&share<0?voice(S,v,"won"):"";st.title(t1,t2);snug(st,field,r.y.at.length);st.say(t1+". "+t2+" "+word);if(word){lab.why.innerHTML=$Z($D(bubble(S.co[v],word)));faces(lab.why)}await st.wait(word?2400:1500);
  // the light goes on, beginning at the best place
  const W=field.clientWidth,H=field.clientHeight,D=Math.min(2,devicePixelRatio||1),k=document.createElement("canvas");k.className="o1-r-full";k.width=Math.round(W*D);k.height=Math.round(H*D);light(k,r.score);field.style.setProperty("--bx",px(top[0])+"%");field.style.setProperty("--by",py(top[1])+"%");lab.q(".o1-r-an.l")?.remove();lab.cc.remove();lab.cv.after(k);void k.offsetWidth;field.classList.add("lit");
  if(L)lab.hat.className=`o1-r-hat true ${L.axis} ${L.dir>0?"up":"down"}`,lab.hat.innerHTML=$Z($D(broken(r,m.at)));
  [...marks.querySelectorAll(".own")].forEach(e=>{if(own[+e.dataset.n-1]===out.best[0]){e.classList.add("top");const b=e.querySelector("b");if(b)b.textContent=$Z($D(res(r,out.best[0].got,false,fine)))}});
  marks.insertAdjacentHTML("afterbegin",$Z(dots(r,px,py)+path(own.map(t=>[t.i,t.j]),px,py)));
  // one button: the own result beside published ones (a page of its own), with the sources; gas has only the sources
  const src=(w.src||[]).length?`<ul class="o1-r-srcs">${w.src.map(s=>`<li><a href="${s.url}" target="_blank" rel="noopener">${$D(s.text)}</a></li>`).join("")}</ul>`:"";
  const corner=(text,go)=>{const b=el(`<button type="button" class="o1-r-srcb">${$D(text)}</button>`);b.addEventListener("click",v=>{v.stopPropagation();snd("tap");go()});lab.why.append($Z($D(b)))},more=()=>{if(strip)corner(SAY.real,()=>page(st,SAY.real,[strip,src?`<h4>${$D(SAY.src)}</h4>${$D(src)}`:""],{foot:SAY.ok}));else if(src)corner(SAY.src,()=>{say(`<h3>${$D(SAY.src)}</h3>${$D(src)}`);corner(SAY.ok,show)})};
  // a tap on the star, a flag or a dot opens its text, a second tap closes it; a question that waits for an answer stays below it
  let open="",ask="",base=()=>say(`<p class="o1-r-big">${$D(w.reveal)}</p>`);
  const show=()=>open?say(open+ask):base(),shut=x=>{for(const o of marks.querySelectorAll(".o1-r-pin.on,.o1-r-pub.on"))if(o!==x)o.classList.remove("on")};
  const pin=(cls,x,y,icon,label,text)=>{const b=el(`<button type="button" class="o1-r-pin ${cls}" style="left:${x}%;top:${y}%" aria-label="${label}">${$D(icon)}</button>`);b.addEventListener("click",v=>{v.stopPropagation();snd("tap");shut(b);open=b.classList.toggle("on")?text:"";show()});marks.append($Z($D(b)))};
  probe(marks,r,t=>{shut(marks.querySelector(".o1-r-pub.on"));open=t&&`<h3>${$D(SAY.test)}</h3><p>${$D(t)}</p>`;show()});
  base();st.say(w.reveal+" "+up);await st.wait(1200);
  beside(marks.querySelector(".own.top"),out.best[0],top);
  pin("star",px(top[0]),py(top[1]),star,X.star,`<h3>${$D(X.star)}</h3><p>${$D(SAY.place(res(r,r.got[top[1]][top[0]]),val(r.x,top[0]),val(r.y,top[1])))}</p><p>${$D(w.reveal)}</p>`);
  for(const f of r.real||[])pin("flag",px(along(r.x,f.x)),py(along(r.y,f.y)),flag,X.flag(f.name),`<h3>${$D(f.name)}, ${$D(f.year)}</h3><p>${$D(plain(r.x,f.x))}, ${$D(plain(r.y,f.y))}</p>${$D(link(f.url))}`);
  await st.wait(2200);
  // gas: before the lesson the player thinks once more with what ammonia has taught
  if(id==="gas"){const eq=r.eq.map(l=>l.map(([k,n])=>(n>1?n+" ":"")+formula(k)).join(" + ")).join(" → ");ask=`<p class="o1-r-q">${$D(SAY.press)}</p>`;base=()=>say(`<p class="o1-r-q">${$D(SAY.press)}<span dir="ltr">${$D(eq)}</span></p>`);show();st.say(SAY.press);st.set(undefined,answers([["up",SAY.pressUp],["down",SAY.pressDown]],SAY.press));
    const ok=await st.press()==="down";snd(ok?"r-even":"nope");ask=open="";shut();thought=think(ok)}
  base=()=>{teach();more()};show();st.calm();
  // gas is the mirror of ammonia: both maps side by side
  if(id==="gas"&&RX.ammonia){st.set(undefined,go(SAY.maps,"maps"));await st.press();await page(st,X.twoMaps,twins(),{cls:"twins",foot:X.on});return}
  st.set(undefined,go(X.on));await st.press()}
// ammonia and gas: where nature allows much lies on opposite sides
const twins=()=>{const d=el('<div class="o1-r-twins"></div>');for(const k of ["ammonia","gas"]){const a=el(`<section><h4>${$D(RACE[k].title)}</h4></section>`);a.append(chart(k,null,{small:true,view:"can"}),el(`<p>${$D(ic("ga",20))}${RX[k].heat<0?$D(SAY.gives):$D(SAY.takes)}</p>`));d.append($Z($D(a)))}return[d,`<p>${$D(RACE.gas.lesson[0])}</p>`,`<p class="o1-r-soft">${$D(SAY.more)}</p>`]};

// ---------- the lit map of one reaction by itself
export function chart(id,log=null,{S=null,small=false,view="score"}={}){
  const r=RX[id],w=RACE[id],nx=r.x.at.length,ny=r.y.at.length,L=r.limit,px=i=>100*(i+.5)/nx,py=j=>100*(1-(j+.5)/ny),can=view==="can",most=can?Math.max(...r.can.flat().filter(v=>v>0).map(v=>amount(r,v))):0;
  const e=el(`<figure class="o1-r-chart${small?" small":""}"><div class="o1-r-map end" dir="ltr" style="--nx:${nx};--ny:${ny}"><div class="o1-r-ybar"><small>${$D(val(r.y,ny-1))}</small><small>${$D(val(r.y,0))}</small></div><div class="o1-r-field lit" style="--bx:50%;--by:50%"><canvas class="o1-r-full" aria-hidden="true"></canvas>${L&&log?`<div class="o1-r-hat true ${L.axis} ${L.dir>0?"up":"down"}">${$D(broken(r,log.at))}</div>`:""}<span class="o1-r-an y">${$D(ic("up",14))}${$D(w.y)}</span><span class="o1-r-an x">${$D(w.x)}${$D(ic("next",14))}</span><div class="o1-r-marks"></div></div><div class="o1-r-xbar"><small>${$D(val(r.x,0))}</small><small>${$D(val(r.x,nx-1))}</small></div></div><figcaption aria-live="polite"></figcaption></figure>`);
  const marks=e.querySelector(".o1-r-marks"),cap=e.querySelector("figcaption"),field=e.querySelector(".o1-r-field"),k=e.querySelector("canvas"),mine=(log&&log.trials[0]||[]).map(([i,j,score,burst,round])=>({i,j,score,burst,round}));
  if(!can){
    let html=dots(r,px,py)+path(mine.map(t=>[t.i,t.j]),px,py);
    if(log&&S)for(let c=3;c>0;c--){const t=log.trials[c].filter(x=>!x[3]).sort((a,b)=>b[2]-a[2])[0];if(t)html+=`<span class="o1-r-m riv" style="left:${px(t[0])}%;top:${py(t[1])}%;--sx:${[0,-8,8,0][c]}px;--sy:${[0,-7,-7,9][c]}px">${$D(emblem(S.co[c],15))}</span>`}
    marks.innerHTML=$Z($D(html));const best=mine.filter(t=>!t.burst).sort((a,b)=>b.score-a.score)[0];
    mine.forEach((t,n)=>{const m=el(`<span class="o1-r-m own ${t.burst?"burst":""} ${t===best?"top":""}">${t.burst?$D(crackIcon):`<b>${$D(res(r,r.got[t.j][t.i],false))}</b>`}<small>${$D(n+1)}</small></span>`);m.style.cssText=`left:${px(t.i)}%;top:${py(t.j)}%;--sx:0px;--sy:0px`;if(!t.burst)ink(m,t.score);marks.append($Z($D(m)))});
    const top=bestOf(r,(i,j)=>!log||!Q.breaks({id,at:log.at},i,j)),pin=(cls,x,y,icon,label,text)=>{const b=el(`<button type="button" class="o1-r-pin ${cls}" style="left:${x}%;top:${y}%" aria-label="${label}">${$D(icon)}</button>`);b.addEventListener("click",()=>{for(const o of marks.querySelectorAll(".o1-r-pin"))o.classList.toggle("on",o===b&&!b.classList.contains("on"));cap.innerHTML=$Z($D(b.classList.contains("on")?text:rest));for(const o of marks.querySelectorAll(".o1-r-pub.on"))o.classList.remove("on")});marks.append($Z($D(b)))};
    const rest=marks.querySelector(".o1-r-pub")?X.dots:"";cap.innerHTML=$Z($D(rest));probe(marks,r,t=>{for(const o of marks.querySelectorAll(".o1-r-pin.on"))o.classList.remove("on");cap.innerHTML=$Z($D(t||rest))});
    pin("star",px(top[0]),py(top[1]),star,X.star,`<b>${$D(X.star)}</b> ${$D(SAY.place(res(r,r.got[top[1]][top[0]]),val(r.x,top[0]),val(r.y,top[1])))}`);beside(marks.querySelector(".own.top"),best,top);
    if(!small)for(const f of r.real||[])pin("flag",px(along(r.x,f.x)),py(along(r.y,f.y)),flag,X.flag(f.name),`<b>${$D(f.name)}${$D(sep())}${$D(f.year)}</b> ${$D(plain(r.x,f.x))}${$D(sep())}${$D(plain(r.y,f.y))}${f.url?` · <a href="${f.url}" target="_blank" rel="noopener">${$D(new URL(f.url).hostname.replace("www.",""))}</a>`:""}`)}
  let was="";const draw=()=>{const W=field.clientWidth,H=field.clientHeight,D=Math.min(2,devicePixelRatio||1);if(!W||!H||was===`${$D(W)}x${$D(H)}`)return;was=`${$D(W)}x${$D(H)}`;if(log&&!can&&!small)names(e.querySelector(".o1-r-map"),field,r,[...mine,...[1,2,3].map(c=>log.trials[c].filter(x=>!x[3]).sort((a,b)=>b[2]-a[2])[0]).filter(Boolean).map(t=>({i:t[0],j:t[1]}))].map(t=>[t.i,t.j]));k.width=Math.round(W*D);k.height=Math.round(H*D);light(k,can?r.can.map(l=>l.map(v=>v>0?100*amount(r,v)/most:0)):r.score)};
  new ResizeObserver(draw).observe(field);requestAnimationFrame(draw);return e}
// the player's best result beside published ones, on one axis in the unit of the contest (longer is better here too: 100 divided by the published kWh for a kilogram). null where nothing is published (gas)
export function scale(id,log=null){
  const way=document.documentElement.dir||"ltr",r=RX[id],w=RACE[id],pub=(r.pub||[]).map(p=>({...p,k:p.v.map(v=>amount(r,v)).sort((a,b)=>a-b)})).sort((a,b)=>b.k.at(-1)-a.k.at(-1));if(!pub.length)return null;
  const say=(x,unit=true)=>res(r,r.goal==="least"?100/x:x,unit),t=log?log.trials[0].filter(x=>!x[3]).sort((a,b)=>b[2]-a[2])[0]:null,[bi,bj]=bestOf(r,(i,j)=>!log||!Q.breaks({id,at:log.at},i,j)),you=t?amount(r,r.got[t[1]][t[0]]):0,top=amount(r,r.got[bj][bi]),most=pub[0].k.at(-1);
  // the axis begins at zero and ends at a round number
  const end=Math.max(top,you,most)*1.02,step=[.5,1,2,2.5,5,10,20,25,50].find(s=>end/s<=5)||100,last=Math.ceil(end/step)*step,X=x=>(100*x/last).toFixed(2),ticks=Array.from({length:Math.round(last/step)+1},(_,n)=>n*step);
  const mark=(cls,x,text,icon="")=>`<span class="o1-r-to ${cls}${x/last>.5?" back":""}" style="--x:${X(x)}%"><span dir="${way}">${$D(icon)}${$D(text)}</span></span>`;
  const show=pub.map(p=>p.v.length>2?p.k.map(x=>`<i class="many" style="--x:${X(x)}%"></i>`).join(""):p.v.length>1?`<i class="wide" style="--x:${X(p.k[0])}%;--w:${X(p.k[1]-p.k[0])}%"></i>`:`<i style="--x:${X(p.k[0])}%"></i>`).reverse().join("");
  const line=t?SAY.beside(say(you),say(most)):SAY.besideMap(say(top),say(most)),of=p=>p.k.length>1?SAY.range(r.unit==="%"||p.k[0]<.1?num(p.k[0],p.k[0]<.1?1:2):say(p.k[0],false),say(p.k.at(-1))):say(p.k[0]);
  return el(`<figure class="o1-r-scale"><p class="o1-r-beside">${$D(line)}</p><div class="o1-r-strip" dir="ltr" role="img" aria-label="${line}"><small class="o1-r-per" dir="${way}">${$D(w.per)}</small>${$D(mark("best",top,SAY.best(say(top)),star))}${t?$D(mark("you",you,SAY.you(say(you)))):""}<div class="o1-r-rail">${$D(show)}</div><div class="o1-r-ticks">${ticks.map(x=>`<small style="--x:${X(x)}%">${$D(num(x,3))}</small>`).join("")}</div></div>
    <ul>${pub.map(p=>`<li><a href="${p.url}" target="_blank" rel="noopener"><i class="${p.v.length>2?"many":p.v.length>1?"wide":""}" aria-hidden="true"></i><b>${$D(of(p))}</b><span><em>${$D((p.name.includes(p.year)?p.name:p.name+sep()+p.year).replace(/(\d) %/g,"$1%").replace(/(\d) (°C|bar|kW|MW)/g,"$1\u00a0$2"))}</em>${p.n?`<small>${p.papers?$D(SAY.papers(p.n,p.papers)):$D(SAY.results(p.n,p.v.length))}</small>`:""}</span></a></li>`).join("")}</ul><figcaption>${$D(SAY.model)}${RACE[id].limits?` ${$D(RACE[id].limits.text)} <a href="${RACE[id].limits.url}" target="_blank" rel="noopener">${$D(RACE[id].limits.src)}</a>`:""}</figcaption></figure>`)}
// how good each place is (0 to 100), in one colour, with fine lines like the heights on a map
function light(k,s){const W=k.width,H=k.height,g=k.getContext("2d"),o=g.createImageData(W,H),d=o.data,ny=s.length,nx=s[0].length,v=new Float32Array(W*H);
  for(let y=0;y<H;y++){const q=lim((1-(y+.5)/H)*ny-.5,0,ny-1),b=Math.min(ny-2,Math.floor(q)),f=q-b;for(let x=0;x<W;x++){const p=lim((x+.5)/W*nx-.5,0,nx-1),a=Math.min(nx-2,Math.floor(p)),e=p-a;v[y*W+x]=(s[b][a]*(1-e)+s[b][a+1]*e)*(1-f)+(s[b+1][a]*(1-e)+s[b+1][a+1]*e)*f}}
  const T=[];for(let n=0;n<=100;n++)T.push(shade(n));for(let n=0;n<v.length;n++)if(v[n]>99.9)v[n]=99.9;      // a plain at the very top (all methane is used up) has no edge of its own
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const n=y*W+x,z=v[n],b=Math.floor(z/10),line=(x+1<W&&Math.floor(v[n+1]/10)!==b)||(y+1<H&&Math.floor(v[n+W]/10)!==b),c=T[Math.round(lim(b*10+(z-b*10)*.55,0,100))],w=line?.34:0;d[4*n]=c[0]+(255-c[0])*w;d[4*n+1]=c[1]+(255-c[1])*w;d[4*n+2]=c[2]+(255-c[2])*w;d[4*n+3]=255}
  g.putImageData(o,0,0)}
// thin lines on which nature allows the same, with their values
function heights(k,r){const W=k.clientWidth,H=k.clientHeight,D=Math.min(2,devicePixelRatio||1),nx=r.x.at.length,ny=r.y.at.length;if(!W)return;k.width=W*D;k.height=H*D;const g=k.getContext("2d");g.scale(D,D);
  const v=r.can.map(l=>l.map(x=>amount(r,x))),all=v.flat().filter(isFinite),lo=Math.min(...all),hi=Math.max(...all),raw=(hi-lo)/7.5,p=10**Math.floor(Math.log10(raw)),s=[1,2,2.5,5,10].map(q=>q*p).find(q=>q>=raw),X0=i=>W*(i+.5)/nx,Y0=j=>H*(1-(j+.5)/ny),row=Math.max(1,Math.round(ny*.24)),labels=[];
  g.strokeStyle="rgb(170 205 226/.75)";g.lineWidth=1.2;g.lineCap="round";
  for(let n=Math.ceil(lo/s);n*s<hi;n++){const z=n*s,cut=(a,b)=>(z-a)/(b-a);g.beginPath();
    for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=v[j][i],b=v[j][i+1],c=v[j+1][i+1],d=v[j+1][i],l=[];if(a<z!==b<z)l.push([i+cut(a,b),j]);if(b<z!==c<z)l.push([i+1,j+cut(b,c)]);if(d<z!==c<z)l.push([i+cut(d,c),j+1]);if(a<z!==d<z)l.push([i,j+cut(a,d)]);for(let q=0;q+1<l.length;q+=2){g.moveTo(X0(l[q][0]),Y0(l[q][1]));g.lineTo(X0(l[q+1][0]),Y0(l[q+1][1]))}}
    g.stroke();for(let i=0;i<nx-1;i++){const a=v[row][i],b=v[row][i+1];if(a<z!==b<z){const x=X0(i+cut(a,b));if(!labels.some(q=>Math.abs(q[0]-x)<38)){labels.push([x,z]);break}}}}
  g.font="600 13px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.lineWidth=5;g.lineJoin="round";g.strokeStyle="#061320";g.fillStyle="#cfe3ef";for(const[x,z]of labels){const t=num(z,2)+(r.unit==="%"?"%":""),y=Y0(row);g.strokeText($Z($D(t)),x,y);g.fillText($Z($D(t)),x,y)}}
/* made by a program from /assets/js/game/one/race-view.js, sha256 aa41092509c744e9 */
