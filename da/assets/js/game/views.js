import{$D,$P,$Z}from"../i18n.js";// What the panel of the game shows in each phase: letter, council, plan, report, end. Only words and buttons; the actions stand in ui.js.
import {sound} from "../../../../assets/js/game/sound.js";
import {G} from "./data.js";
import * as E from "./engine.js";
import * as L from "./policy.js";
import * as W from "./names.js";
import {NEWS,war} from "./news.js";
import {STORY,LAST,options,letterOf} from "./story.js";
import {WORLDS} from "./worlds.js";
import {ic} from "./icons.js";
import {ageOf,green} from "./look.js";
import * as H from "./how.js";
import * as B from "./pieces.js";
import {pic as small} from "./dock.js";
import {decodeTurn} from "./code.js";
import {said} from "./mates.js";
import * as F from "./cast.js";
import * as M from "./faces.js";
import {check,count,aims,ROLES} from "./goals.js";
import {MEDALS,KEYS,FINAL,cabinet,before} from "./medals.js";
import {esc,sig,eur,pow,mt,pct,plus,dec,sum,amount,nice} from "./fmt.js";
import {listing,signed} from "./join.js";
import {g,N,A,KINDS,NK,TECH,TI,REQ,K,ALL,AREA,copyP,people,trial,open,scope,may,effect,stops,grows,halts,REAL,bill,AGES,era} from "./state.js";
const LAWS=NEWS[18][0][1],year=t=>1850+10*t,low=s=>s.replace(/^(?!Power-|CO)./,c=>c.toLowerCase());
const shot=(n,alt,cls="")=>`<picture class="${cls}"><source type="image/avif" srcset="../assets/img/game/chest/${n}.avif"><img src="../assets/img/game/chest/${n}.webp" alt="${esc(alt)}" width="1120" height="840" decoding="async"></picture>`;
// ---------- the bar: decade and the state of the country
export const MEAN={money:"Penge til energi i disse ti år. Et land kan bruge 11% af sin indkomst på energi og stadig vokse. Det, der er tilbage, bliver hos folk.",co2:"Alle drivhusgasser i et år, regnet som CO₂: brændsler, cement, landbrug, affald og jorde, minus det, nye skove optager, og det, der lagres i jorden. Målet: intet tilbage i 2040'erne.",heat:"Jordens opvarmning siden 1850, hvis hvert menneske i verden udledte det, som et menneske i dit Danmark gør. Målet: mindre end 1,5 °C.",life:"Den indkomst, der er tilbage efter energiregningen, ved siden af de virkelige danskeres, siden 1850. Målet: 99% eller mere.",town:"Byer, der lever så godt, som deres tid tillader. Målet: alle 13 når nutidens liv."};
export function bar(o){                                                // o: the Denmark that is visited (below)
  const own=!o,S=own?g.S:o.S,plan=g.phase==="plan"||(g.phase==="council"&&g.R),R=plan?g.last:S.last,s=plan?g.R:S,t=Math.min(N-1,g.phase==="report"||g.phase==="run"||g.phase==="end"?g.S.t-1:g.S.t),behind=[...S.clock].filter(c=>c<Math.min(2020,1850+10*S.t)-.05).length;
  const m=(k,n,v,bad,part)=>`<button type="button" class="g-m${bad?" bad":""}" data-do="why" data-v="${k}" data-f="m${k}"${own?"":" disabled"}>${$D(ic(k,18))}<span>${$D(n)}</span><b>${$D(v)}</b>${part===undefined?"":`<i class="g-ln"><i style="width:${(100*Math.min(1,Math.max(0,part))).toFixed(1)}%"></i></i>`}</button>`,w=s.ref?s.wel/s.ref:1;
  const know=plan||["report","run","end"].includes(g.phase)?R.known:E.knows(g.S,g.S.t),tl=M.tally();
  return`<button type="button" class="g-ib" data-do="close" data-f="close" aria-label="Forlad spillet. Det bliver, som det er.">${$D(ic("close"))}</button>
${own?`<span class="g-me" aria-hidden="true">${$D(F.face("",tl.of&&g.phase==="report"?count(g.stars.at(-1)||{})>1?"glad":"sad":"calm"))}</span>`:""}<div class="g-now"><b>${$D(year(t))}'erne</b><span>${o?$D(whose(g.seen)):(s.world?$D(WORLDS[s.world].name):$D(AGES[era(t,know)]))}</span></div>
${own&&tl.of?`<button type="button" class="g-stb" data-do="stars" data-f="stars" aria-label="${$D(tl.n)} af ${$D(tl.of)} stjerner indtil nu. Hvad er de?" title="Stjerner">${$D(M.star(1))}<b>${$D(tl.n)}</b></button>`:""}
<div class="g-ms" role="group" aria-label="Landets tilstand">${$D(m("money",METER.money,R?pct(R.ask/R.purse):"0%",R&&R.ask>R.purse*1.0001,R?R.ask/R.purse:0))}${$D(m("co2",METER.co2,R?`${$D(mt(R.co2.net))} Mt`:"0 Mt"))}${$D(m("heat",METER.heat,`${$D(sig(s.deg,2))} °C`,s.deg>1.5,s.deg/1.5))}${$D(m("life",METER.life,pct(w,w>.995&&w<1.005?0:1),w<.99))}${$D(m("town",METER.town,`${$D(A-behind)} af ${$D(A)}`,behind))}</div>
<button type="button" class="g-ib" data-do="chest" data-f="chest" aria-label="Åbn kisten: brevene indtil nu" title="Kisten"${g.mode==="story"?"":" hidden"}>${$D(ic("chest"))}</button><button type="button" class="g-ib" data-do="menu" data-f="menu" aria-label="Menu" title="Menu">${$D(ic("menu"))}</button>`;
}
const counts=t=>g.watch||g.shown||!!g.turns[t]&&g.turns[t][0]!=="~";
export const time=()=>`${Array.from({length:N},(_,i)=>`<li class="${i<g.S.t?"done":i===g.S.t&&g.phase!=="end"?"now":""}"${i===g.S.t&&g.phase!=="end"?' aria-current="step"':""}><span>${i%5===0?$D(year(i)):""}</span>${i<g.S.t&&counts(i)?`<i class="g-dts">${ROLES.map(w=>`<i class="${w}${g.stars[i]&&g.stars[i][w]?" on":""}"></i>`).join("")}</i>`:""}<i class="vh">${$D(dec(i))}${i<g.S.t?`, spillet${counts(i)&&g.stars[i]?`, ${$D(count(g.stars[i]))} af 3 stjerner`:""}`:""}</i></li>`).join("")}<li class="e" aria-hidden="true"><span>2050</span></li>`;
const METER={money:"Brugt budget",co2:"Drivhusgasser om året",heat:"Opvarmning",life:"Levestandard",town:"Byer til tiden"};
// a result of the own game, opened equation by equation on the page of the theory (what: warm, bill or wel there)
const opened=(what,say="Åbn dette tal, ligning for ligning")=>what&&g.turns.length&&!g.watch&&!g.shown?`<a class="g-b g-opn" href="game-theory.html?who=own${what==="warm"?"":"&amp;what="+what}&amp;decade=${1850+10*(Math.min(g.turns.length,N)-1)}#open" target="_blank" rel="noopener">${$D(say)}</a>`:"";
export const why=k=>`<h2 tabindex="-1" data-f="head">${$D(METER[k])}</h2><p>${$D(MEAN[k])}</p><div class="g-chs"></div>${$D(opened({money:"bill",heat:"warm",co2:"warm",life:"wel"}[k]))}${k==="co2"?$D(H.chips(()=>1,"co2","methane","out")):""}${k==="heat"?`<button type="button" class="g-b g-erb" data-do="earth" data-f="earth1">${$D(ic("world",20))}<span>Se dette spils Jord</span></button><p class="g-hint">Dette tal tæller CO₂ i en ret linje. Spillets Jord beregnes med en klimamodel: hvordan havene og skovene optager CO₂, hvordan methan forsvinder, og hvor sikker man kan være.</p>`:""}`;
// the year whose life each town has reached
export const clocks=()=>`<table class="g-clk"><thead><tr><th scope="col">By</th><th scope="col">Lever som Danmark i</th></tr></thead><tbody>${ALL.map(a=>[AREA[a],g.S.clock[a]]).sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0])).map(([n,c])=>`<tr><th scope="row">${$D(n)}</th><td><i style="width:${((c-1850)/(E.LAST-1850)*100).toFixed(1)}%"></i><b>${$D(Math.floor(c))}</b></td></tr>`).join("")}</tbody></table>`;
// a town that was clicked while no plan is open
export function tip(a,s=g.S){const t=Math.min(N-1,s.t);return`<b>${$D(esc(AREA[a]))}</b> lever som Danmark i <b>${$D(Math.floor(s.clock[a]))}</b>. ${$D((+(E.PEOPLE[a][t]*1e6).toPrecision(2)).toLocaleString("en-US"))} indbyggere. Boliger: ${$D(low(W.HEAT[s.h[a]]))}. Arbejde: ${$D(low(W.WORK[s.w[a]]))}. Rejser: ${$D(low(W.TRAVEL[s.r[a]]))}. Landbrug: ${$D(low(W.FARM[s.f[a]]))}.`}
// ---------- the letter of the decade
const written=(t,s)=>{const x=letterOf(s,t);return`<div class="g-txt">${x.opened&&t?`<p>${$D(esc(x.opened))}</p>`:""}<p>${$D(esc(x.said))}</p><p class="g-sig">${$D(x.who)}</p></div>`};
// the thing from the chest, and in front of it the person who has put it there
const thing=(t,x)=>`<figure class="g-obj g-wr">${$D(shot(x.pic,x.thing))}${$D(F.writer(t))}<figcaption><b>${$D(x.who)}</b><span>${$D(x.role)}, ${$D(year(t))}'erne</span><small>${$D(x.thing)} · Illustration</small></figcaption></figure>`;
const truth=(t,s)=>{const x=letterOf(s,t);return`<details class="g-true"><summary>${x.dream?"Et forestillet brev. Hvad man ved i dag":(x.other?"Et brev fra en anden verden. Hvad der virkelig skete":"Hvad der er sandt i det")}</summary><ul>${x.true.map(([a,u])=>`<li>${$D(esc(a))} <a href="${u}" rel="noopener" target="_blank">Kilde</a></li>`).join("")}</ul><p>Familien er opdigtet.</p></details>`};
// the picture of the next letter, loaded while the ten years pass
export const early=t=>{const d=document.createElement("div");d.innerHTML=$Z($D(shot((t<N?STORY[t]:LAST).pic,"")));return d};
export function letter(){
  const t=g.S.t,x=letterOf(g.S),O=options(g.S);
  return`<div class="g-body g-let"><h2 class="vh" tabindex="-1" data-f="head">Brevet fra ${$D(year(t))}'erne</h2>${$D(thing(t,x))}
${$D(written(t,g.S))}${$D(truth(t,g.S))}
<h3 class="g-ask">${$D(esc(x.ask))}</h3><div class="g-picks">${O.map((o,i)=>o.no?`<div class="g-pick no"><b>${$D(esc(o.n))}</b><span>${$D(esc(o.no))}</span></div>`:`<button type="button" class="g-pick" data-do="pick" data-v="${i}" data-f="pick${i}"><b>${$D(esc(o.n))}</b><span>${$D(esc(o.s))}</span>${$D(ic("next",20))}</button>`).join("")}</div></div>`;
}
// ---------- what a plan does, in a few lines
const PRE={h:"Boliger",w:"Arbejde",r:"Rejser",i:"Mure",f:"Landbrug"},IC={h:"homes",w:"work",r:"travel",i:"walls",f:"land"},NAME={h:W.HEAT,w:W.WORK,r:W.TRAVEL,f:W.FARM,i:W.INSUL.map((x,i)=>i?`isolering, ${$D(low(x))}`:"som bygget")};
const where=L1=>L1.length===A?"":L1.length>2?` i ${$D(L1.length)} områder`:` i ${$D(listing(L1.map(a=>AREA[a]),"&"))}`;
export function gist(S,P,most=5){
  const o=[],t=S.t,p=people(t),all=sum(p);
  for(const k of["h","w","r","i","f"]){const c={};for(const a of ALL)if(P[k][a]!==S[k][a])(c[P[k][a]]=c[P[k][a]]||[]).push(a);
    const l=Object.entries(c).map(([v,L1])=>[+v,L1,sum(L1.map(a=>p[a]))/all]).sort((x,y)=>y[2]-x[2]);if(l.length)o.push([IC[k],`${PRE[k]}: ${low(NAME[k][l[0][0]])}${where(l[0][1])}`,.5+l[0][2]])}
  const L1=[...P.link].filter(Boolean).length,L0=[...S.link].filter(Boolean).length;if(L1!==L0)o.push(["power",L1>L0?`${$P(L1-L0,"# nyt kabel mellem områderne|# nye kabler mellem områderne")}`:`${$P(L0-L1,"# kabel færre|# kabler færre")}`,.8]);
  const B=[];for(let k=0;k<NK;k++){let gw=0,shut=0,eu=0;for(const a of ALL){const x=P.n[k*A+a]*E.unitOf(k,a,t);if(x>0){gw+=x;eu+=E.price(k,t,x,a)+10*(k===K.wet?E.upkeep(k,t,x,a):0)}else shut-=x}if(gw>1e-9)B.push([k,gw,eu]);if(shut>1e-9&&!gw)B.push([k,-shut,0])}
  const cost=sum(B.map(x=>x[2]))||1;B.sort((x,y)=>y[2]-x[2]);for(const[k,gw,c]of B.slice(0,3)){const n=KINDS[k],m=W.PLANT[n][0].toLowerCase().replace("co₂","CO₂");o.push([["forest","wet","char","biogas"].includes(n)?"land":["solheat","geo"].includes(n)?"homes":["electro","soec","efuel","ammonia","h2st","capture","dac"].includes(n)?"ptx":["arc","pyro","split"].includes(n)?"plasma":"power",gw<0?`${$D(amount(k,-gw))} af ${$D(m)} lukker`:n==="forest"?`${$D(amount(k,gw))} ny skov`:`${$D(amount(k,gw))} af ${$D(m)}`,.35+1.2*c/cost])}
  o.sort((x,y)=>y[2]-x[2]);const r=o.slice(0,P.pio>=0?most-1:most);if(P.pio>=0)r.push(["research",`Pioner: ${$D(low(W.TECHS[TECH[P.pio][0]]))}`]);
  if(!r.length)r.push(["check","Alt bliver, som det er"]);return r;
}
// ---------- the council
export const WHO={treasurer:["Kasserer","Den mindste energiregning i tyve år."],engineer:["Ingeniør","Mindre drivhusgas og et liv så godt som de virkelige danskeres."],forester:["Skovfoged","Mindst drivhusgas i tyve år, uanset hvad det koster."],own:["Din egen plan","Ændret af dig."]};
// whole texts about the three advisers, so that every language can write them in its own way. STARS: who gives a star, by treasurer 1 + engineer 2 + forester 4
const STARS=["","Stjerner fra kassereren","Stjerner fra ingeniøren","Stjerner fra kassereren og ingeniøren","Stjerner fra skovfogeden","Stjerner fra kassereren og skovfogeden","Stjerner fra ingeniøren og skovfogeden","Stjerner fra kassereren, ingeniøren og skovfogeden"],
  SAME={treasurer:"Foreslår den samme plan som kassereren.",engineer:"Foreslår den samme plan som ingeniøren.",forester:"Foreslår den samme plan som skovfogeden."},
  LETPLAY={treasurer:"Lad kassereren spille videre på egen hånd",engineer:"Lad ingeniøren spille videre på egen hånd",forester:"Lad skovfogeden spille videre på egen hånd"},
  PLAYS={treasurer:y=>`Kassereren spiller ${$D(y)}'erne`,engineer:y=>`Ingeniøren spiller ${$D(y)}'erne`,forester:y=>`Skovfogeden spiller ${$D(y)}'erne`},
  WHOSE={treasurer:"Kassererens Danmark",engineer:"Ingeniørens Danmark",forester:"Skovfogedens Danmark"},
  WATCH={treasurer:"Se kassereren",engineer:"Se ingeniøren",forester:"Se skovfogeden"},
  PLAYED={treasurer:y=>`Kassereren, en af de tre AI-agenter, har spillet dette spil fra ${$D(y)} til 2050.`,engineer:y=>`Ingeniøren, en af de tre AI-agenter, har spillet dette spil fra ${$D(y)} til 2050.`,forester:y=>`Skovfogeden, en af de tre AI-agenter, har spillet dette spil fra ${$D(y)} til 2050.`},
  TIER={bronze:"Bronze",silver:"Sølv",gold:"Guld"};
// towns that stop growing, as whole sentences. l: the towns, need: what is missing, more: a sentence behind it
const stopsL=(l,need,more)=>l.length===A?`Alle byer holder op med at vokse: der er ikke nok ${$D(need)}.${$D(more)}`:l.length>3?`${$D(l.length)} byer holder op med at vokse: der er ikke nok ${$D(need)}.${$D(more)}`:l.length>1?`${$D(listing(l.map(a=>AREA[a])))} holder op med at vokse: der er ikke nok ${$D(need)}.${$D(more)}`:`${$D(AREA[l[0]])} holder op med at vokse: der er ikke nok ${$D(need)}.${$D(more)}`,
  stopsS=l=>l.length===A?"Alle byer holder op med at vokse":l.length>1?`${$D(l.length)} byer holder op med at vokse`:`${$D(AREA[l[0]])} holder op med at vokse`;
const met=c=>STARS[ROLES.reduce((n,w,i)=>n+(c[w]?1<<i:0),0)];
// what a plan wins: a star for each goal that it reaches, and how the three look at it
const wins=c=>`<span class="g-wins" role="img" aria-label="${count(c)?met(c):"Ingen stjerne"}">${ROLES.map(w=>`<i class="g-win">${$D(F.face(w,c[w]?"glad":"sad"))}${$D(M.star(c[w]))}</i>`).join("")}<b>${$D(count(c))} af 3 stjerner</b></span>`;
export function council(){
  const t=g.S.t,o=g.mode==="story"&&g.opt>=0?options(g.S)[g.opt]:null,seen=[];
  const card=who=>{
    const x=who==="own"?{plan:g.mine,fine:true,done:true}:g.adv[g.opt]&&g.adv[g.opt][who],on=g.who===who,[n,say]=WHO[who];
    if(!x||(!x.done&&!(g.ready&&x.fine)))return`<div class="g-plan wait" aria-busy="true"><span class="g-who2">${$D(F.face(who==="own"?"":who,"think","","fg-big"))}</span><div class="t"><b>${$D(n)}</b><i>${$D(say)}</i></div><p class="g-think">regner</p></div>`;
    const Z=x.Z||(x.Z=trial(x.plan)),R=x.R||(x.R=Z.last),c=x.c||(x.c=check(Z,g.path)),S=g.S.last,co=S?R.co2.net-S.co2.net:0,gr=A-stops(R),key=JSON.stringify([R.ask.toFixed(1),R.co2.net.toFixed(3)]),same=seen.find(y=>y[1]===key);seen.push([who,key]);
    return`<button type="button" class="g-plan${on?" on":""}" aria-pressed="${on}" data-do="take" data-v="${who}" data-f="w${who}"><span class="g-who2">${$D(F.face(who==="own"?"":who,on?"glad":"calm","","fg-big"))}</span><span class="t"><b>${$D(n)}</b><i>${same?$D(SAME[same[0]]):$D(say)}</i></span>
${same?"":`<span class="g-gist">${gist(g.S,x.plan).map(([i,s])=>`<span>${$D(ic(i,17))}${$D(esc(s))}</span>`).join("")}</span>`}
<span class="g-num"><span><em>Budget</em><b class="${R.ask>R.purse*1.0001?"dn":""}">${$D(pct(R.ask/R.purse))}</b></span><span><em>Gasser om året</em><b>${$D(mt(R.co2.net))} Mt</b>${S&&Math.abs(co)>.0005?`<u class="${co>0?"up":"do"}">${$D(plus(co,mt))}</u>`:""}</span><span><em>Byer, der vokser</em><b class="${gr<A?"dn":""}">${$D(gr)} af ${$D(A)}</b></span></span>${same?"":$D(wins(c))}</button>`;
  };
  return`<div class="g-body g-cou">${o?`<div class="g-chosen"><span>${$D(esc(letterOf(g.S).ask))}</span><b>${$D(esc(o.n))}</b><button type="button" class="g-lnk" data-do="unpick" data-f="unpick">Skift</button></div>`:""}
<h2 tabindex="-1" data-f="head">${o?"Tre planer for det":`Tre planer for ${$D(year(t))}'erne`}</h2>${war(t)?`<p class="g-warn">${$D(war(t))}</p>`:""}
${g.view==="map"?`<p class="g-hint">Vælg en, så lander dens brikker på dit landkort. Dér kan du stadig ændre alt.</p>`:""}<div class="g-plans">${["treasurer","engineer","forester"].map(card).join("")}${g.mine?$D(card("own")):""}</div>
<button type="button" class="g-b g-wide" data-do="detail" data-f="detail">${$D(ic("own",19))}${g.who?"Ændr selv denne plan":"Lav din egen plan"}</button></div>
${g.who||g.view==="list"?`<div class="g-foot"><button type="button" class="btn g-play" data-do="play" data-f="play"${g.who?"":" disabled"}>${g.who?`Spil ${$D(year(t))}'erne`:"Vælg en plan"}</button></div>`:""}`;
}
// ---------- the plan in detail
const TABS=[["homes","Boliger"],["work","Arbejde"],["travel","Rejser"],["land","Jord"],["power","Strøm"],["ptx","Power-to-X"],["plasma","Plasma"],["research","Forskning"],["grow","Vækst"]];
const MILLS=["windmill","watermill"].map(k=>K[k]),FIRES=["coal","gasst","oilst","woodst"].map(k=>K[k]),CLEAN=["wind","sea","sun","nuclear","turbine"].map(k=>K[k]),CALM=["battery","abroad"].map(k=>K[k]),
  PTX=["electro","soec","efuel","ammonia","h2st","capture","dac"].map(k=>K[k]),TORCH=["split","pyro","arc"].map(k=>K[k]),LAND=["biogas","forest","wet","char"].map(k=>K[k]),PIPES=["solheat","geo"].map(k=>K[k]);
const WAY={h:0,w:9,r:16,i:22,f:27},way=(k,i)=>`<i class="g-way" style="--x:${(WAY[k]+i)%8};--y:${WAY[k]+i>>3}"></i>`;
const most=k=>{const c={};for(const a of scope())c[g.P[k][a]]=(c[g.P[k][a]]||0)+1;return c};
function choice(key,names){
  const know=g.last.known,c=most(key),n=scope().length,o=[],later=[];
  names.forEach((x,i)=>{
    if(key==="i"&&scope().some(a=>i<g.S.i[a]))return;
    const need=REQ[key][i].filter(j=>!know[j]);if(need.length){later.push([x,need]);return}
    const on=c[i]===n,P=copyP(g.P);for(const a of scope())P[key][a]=i;const part=c[i]&&!on?`<em>${$D(c[i])} af ${$D(n)} byer</em>`:"";
    o.push(`<button type="button" role="radio" aria-checked="${on}" class="g-opt wy${on?" on":c[i]?" part":""}" data-do="set" data-k="${key}" data-v="${i}" data-f="${key}${i}">${$D(way(key,i))}<span class="n">${$D(x)}${$D(part)}</span><span class="fx">${on?(key==="i"&&i?`behov for ${$D(pct(1-G.ins[i]))} mindre varme`:"valgt"):$D(effect(P))}</span></button>`);
  });
  return`<div class="g-opts" role="radiogroup">${o.join("")}</div>${$D(soon(later))}`;
}
// what is not known yet, by the decade in which it becomes common; pioneers can have most of it earlier (tab Research)
const soon=L1=>!L1.length?"":`<p class="g-later">Kommer senere: ${$D(listing(L1.map(([x,l])=>[x,Math.max(...l.map(j=>TECH[j][2]))]).sort((a,b)=>a[1]-b[1]).map(([x,c])=>`${$D(x)} (${$D(year(c))}'erne)`)))}. Pionerer kan være tidligere.</p>`;
export function stepOf(k){
  const t=g.S.t;if(g.at>=0)return E.unitOf(k,g.at,t);
  const U=(k===K.abroad?ALL.filter(a=>may(k,a)):ALL).map(a=>E.unitOf(k,a,t)),u=Math.min(...U),big=sum(U);return k===K.nuclear?Math.max(u,.2):Math.max(u,nice(big));       // one reactor at a time, in the 1950s four small ones
}
function plant(k){
  const n=KINDS[k],t=g.S.t,L0=scope(),stands=sum(L0.map(a=>E.standing(g.S,k,a,t))),adds=sum(L0.map(a=>E.standing(g.R,k,a,t)-E.standing(g.S,k,a,t))),asked=sum(L0.map(a=>g.P.n[k*A+a]*E.unitOf(k,a,t)));
  const lim=E.POT[0][n]!==undefined&&n!=="windmill"?sum(L0.map(a=>may(k,a)?E.POT[a][n]:0)):null,room=lim===null?null:Math.max(0,lim-stands-Math.max(0,adds)),st=stepOf(k),P=copyP(g.P);
  if((lim!==null&&lim<=1e-9)||L0.every(a=>E.unitOf(k,a,t)<=0))return"";
  L.change(g.S,P,k,L0,st);const can=room===null||room>1e-9;
  return`<li class="g-pl"><i class="g-tok k-${n}" style="--i:${k}" aria-hidden="true"></i><div class="t"><b>${$D(W.PLANT[n][0])}</b><span>${stands>1e-9?`Står: ${$D(amount(k,stands))}`:"Ingen endnu"}${room!==null?` · plads til ${$D(amount(k,room))}`:""}</span><span class="fx">${can?`${$D(amount(k,st))} mere: ${$D(effect(P))}`:"Ingen plads til mere"}</span><details><summary>Hvad det gør</summary>${$D(W.PLANT[n][2])} <button type="button" class="g-how" data-do="how" data-v="${H.PLANT[n]}" data-f="how${k}">Sådan virker det</button></details></div>
<div class="s"><button type="button" data-do="less" data-k="${k}" data-f="l${k}" aria-label="Mindre: ${$D(W.PLANT[n][0])}"${stands<=1e-9&&asked<=1e-9?" disabled":""}>−</button><output class="${asked>1e-9?"up":asked<-1e-9?"dn":""}">${asked>1e-9?$D(signed("+",amount(k,asked))):(asked<-1e-9?$D(signed("−",amount(k,-asked))):"0")}</output><button type="button" data-do="more" data-k="${k}" data-f="m${k}" aria-label="Mere: ${$D(W.PLANT[n][0])}"${can?"":" disabled"}>+</button></div></li>`;
}
// lists of plants, each under its heading, and below them what comes later
function plants(...groups){
  const know=g.last.known,later=[],html=groups.map(([head,list])=>{const on=[];for(const k of list){if(open(k,know)||sum(scope().map(a=>E.standing(g.S,k,a,g.S.t)))>1e-9)on.push(plant(k));else if(scope().some(a=>E.unitOf(k,a,g.S.t)>0)){const m=scope().map(a=>E.NEEDOF(k,a).filter(i=>!know[i])).sort((x,y)=>x.length-y.length)[0];if(m.length)later.push([W.PLANT[KINDS[k]][0],m])}}return on.length?`${head?`<h3>${$D(head)}</h3>`:""}<ul class="g-pls">${on.join("")}</ul>`:""});
  return html.join("")+soon(later);
}
function cables(){
  if(!g.last.known[TI.power])return"";
  const on=[...g.P.link].filter(Boolean).length;
  if(g.at<0){const P=copyP(g.P);P.link.fill(on===P.link.length?0:1);return`<div class="g-cab"><div><b>Kabler mellem områderne</b><span>${$D(on)} af ${$D(g.P.link.length)} bygget. Forbundne områder deler deres strøm.</span><span class="fx">${on===P.link.length?"uden kabler":"alle kabler"}: ${$D(effect(P))}</span></div><button type="button" class="g-b" data-do="cables" data-f="cab">${on===P.link.length?"Fjern":"Forbind alle"}</button></div>`}
  const l=G.links.map((x,i)=>[x,i]).filter(([x])=>x[0]===g.at||x[1]===g.at);
  return`<div class="g-cab col"><b>Kabler fra ${$D(AREA[g.at])}</b><div class="g-lk">${l.map(([x,i])=>{const to=AREA[x[0]===g.at?x[1]:x[0]];return`<button type="button" class="g-chip" aria-pressed="${!!g.P.link[i]}" data-do="link" data-v="${i}" data-f="k${i}">${$D(to)}<small>${$D(x[2])} km</small></button>`}).join("")}</div></div>`;
}
// what a technology opens: every choice and plant that needs it
const gives=i=>{const l=[...KINDS.map((k,n)=>E.PNEED[n].includes(i)?W.PLANT[k][0]:""),...[["h",W.HEAT],["w",W.WORK],["r",W.TRAVEL],["i",W.INSUL],["f",W.FARM]].flatMap(([k,names])=>names.map((x,j)=>REQ[k][j].includes(i)?x:""))].filter(Boolean);if(i===TI.hvdc)l.unshift("Lange kabler til Norge, Tyskland og Storbritannien");return listing(l.slice(0,3))+(l.length>3?" og flere":"")};
function research(){
  const t=g.S.t,l=E.pioneers(g.S,t);
  return`<p class="g-hint">Én pionerteknologi i hvert årti. Pionerer betaler prisen for de første anlæg; uden dem kommer teknologien, når den blev almindelig. <button type="button" class="g-lnk" data-do="tree" data-v="" data-f="tree">Teknologitræ</button></p><div class="g-opts" role="radiogroup"><button type="button" role="radio" aria-checked="${g.P.pio<0}" class="g-opt${g.P.pio<0?" on":""}" data-do="pio" data-v="-1" data-f="p-1"><span class="n">Ingen</span></button>${l.map(i=>`<button type="button" role="radio" aria-checked="${g.P.pio===i}" class="g-opt${g.P.pio===i?" on":""}" data-do="pio" data-v="${i}" data-f="p${i}"><span class="n">${$D(W.TECHS[TECH[i][0]])}</span><span class="fx">${$D(gives(i))}. For alle fra ${$D(year(TECH[i][2]))}'erne</span></button>`).join("")}</div>`;
}
function growth(){
  const c=most("d"),n=scope().length,mean=sum(scope().map(a=>g.S.clock[a]))/n;
  return`<p class="g-hint">Et trin bringer en by ti år frem i livet: mere lys, varme, arbejde og rejser, og mere energi er nødvendig. Det første trin betales af byen. Hvert år ud over det koster energipenge, og ingen by kan være mere end ti år forud for sin tid.</p><div class="g-opts" role="radiogroup">${W.GROW.map((x,i)=>{if(i===3&&!c[3]&&scope().every(a=>g.S.clock[a]>year(g.S.t)-.1))return"";const on=c[i]===n,P=copyP(g.P);for(const a of scope())P.d[a]=i;const r=trial(P).last,to=sum(scope().map(a=>r.area[a].to))/n;return`<button type="button" role="radio" aria-checked="${on}" class="g-opt${on?" on":c[i]?" part":""}" data-do="set" data-k="d" data-v="${i}" data-f="d${i}"><span class="n">${$D(x)}${c[i]&&!on?`<em>${$D(c[i])} af ${$D(n)} byer</em>`:""}</span><span class="fx">livet i ${$D(Math.floor(mean))} bliver til ${$D(Math.floor(to))}${on?"":` · ${$D(effect(P))}`}</span></button>`}).join("")}</div>`;
}
// what goes wrong with this plan: [weight, words, buttons, the same in a few words]
function troubles(){
  const R=g.last,o=[],miss=sum(R.grid.map(x=>x.miss)),need=sum(R.grid.map(x=>x.need)),t=g.S.t,w=R.war;
  if(w&&w.cov<.995)o.push(["bad",`Brændslet er knapt. Planen kræver ${$D(sig(w.want,2))} TWh om året, skibe bringer ${$D(sig(w.allow,2))}, og træ, tørv og brunkul giver ${$D(sig(w.extra,2))} oveni. ${$D(pct(1-w.cov))} mangler. Vindmøller, isolering og træ sparer brændsel fra udlandet.`,"",`Brændslet er knapt: ${$D(pct(1-w.cov))} mangler`]);
  if(R.ask>R.purse*1.0001)o.push(["bad",`Denne plan koster ${$D(eur(R.ask))}, men der er kun ${$D(eur(R.purse))}. En del af behovene bliver ikke dækket.`,"",`For dyrt: ${$D(pct(R.ask/R.purse))} af budgettet`]);
  if(need>0&&miss>need*5e-4){const know=R.known,f=[["coal","Kul"],["oilst","Olie"],["gasst","Gas"],["woodst","Træ"]].filter(([k])=>open(K[k],know));o.push(["bad",`Der mangler strøm: ${$D(pct(miss/need,miss/need<.1?1:0))} af behovet. Dæk resten med værker, der brænder`,f.map(([k,x])=>`<button type="button" class="g-chip" data-do="fill" data-v="${k}" data-f="f${k}">${$D(x)}</button>`).join(""),`Der mangler strøm: ${$D(pct(miss/need,miss/need<.1?1:0))}`])}
  if(R.wood<.97)o.push(["warn",`Der er ikke nok træ og halm. De værker, der brænder det, kører på ${$D(pct(R.wood))} af deres ydelse, og andre værker tager over.`,"","For lidt træ og halm"]);
  const by={};R.area.forEach((r,a)=>{if(r.asked>r.from+.01&&r.to<r.asked-.05&&!(miss>need*5e-4&&["light","work","boil","heat"].includes(r.stop)&&R.ask<=R.purse))(by[r.stop]=by[r.stop]||[]).push(a)});
  const milled=(by.work||[]).filter(a=>g.P.w[a]===0),more=milled.some(a=>R.area[a].need.mill<E.MILL*E.PEOPLE[a][t]*.999);   // can more mills help, or is the work too much for mills?
  for(const k in by)o.push(["warn",stopsL(by[k],W.NEED[k],k==="work"&&milled.length&&!more?" Møller kan ikke klare mere. Tag dampmaskiner eller elmotorer.":""),k==="work"&&more?`<button type="button" class="g-chip" data-do="mills" data-f="mills">Byg vejrmøller til det</button>`:`<button type="button" class="g-chip" data-do="tab" data-v="${{heat:"homes",light:"power",work:"work",boil:"work",travel:"travel",ships:"ptx"}[k]}">Se på det</button>`,stopsS(by[k])]);
  if(war(t)&&!(w&&w.cov<.995))o.push(["info",war(t)]);
  if(war(t+1))o.push(["info",`Du ved, hvad der kommer i ${$D(year(t+1))}'erne. ${$D(war(t+1))}`]);
  if(t<N-1&&g.P.pio<0){                      // the next decade needs travel that horses cannot give: which pioneer opens a way?
    const k=E.knows(g.R,t+1);if(!REQ.r.some((l,i)=>i&&l.every(j=>k[j])))for(const j of E.pioneers(g.S,t))if(REQ.r.some((l,i)=>i&&l.every(x=>k[x]||x===j))){o.unshift(["info",`I ${$D(year(t+1))}'erne vil heste alene ikke være nok til rejser, og byerne vil gå i stå. En pioner kan ændre det.`,`<button type="button" class="g-chip" data-do="pio" data-v="${j}" data-f="hp">Pioner: ${$D(W.TECHS[TECH[j][0]])}</button>`]);break}
  }
  if(!o.length)o.push(["ok","Alle behov er dækket. Du kan spille årtiet eller først gøre det billigere eller renere."]);
  return o;
}
// on small screens the map says in a few words what is wrong; a tap opens the sheet
export const note=()=>{const x=troubles().find(x=>x[3]);return x?`<i class="${x[0]}"></i>${$D(x[3])}`:""};
function advice(){
  const o=troubles();return`<div class="g-adv">${o.slice(0,3).map(([c,x,b])=>`<div class="${c}"><p>${$D(x)}</p>${b?`<div class="r">${$D(b)}</div>`:""}</div>`).join("")}</div>`;
}
// how many different plans the decade allows: every known choice in 13 areas, plants in whole units as far as the money reaches, cables and pioneers
function plansCount(){
  const know=g.last.known,t=g.S.t,ok=k=>REQ[k].filter(l=>l.every(i=>know[i])).length;let e=A*Math.log10(ok("h")*ok("w")*ok("r")*ok("i")*ok("f")*3);
  for(let k=0;k<NK;k++)if(open(k,know))for(const a of ALL){const u=E.unitOf(k,a,t),l=E.POT[a][KINDS[k]];if(u>0&&l!==0&&E.NEEDOF(k,a).every(i=>know[i]))e+=Math.log10(1+Math.floor(Math.min(g.last.purse/Math.max(1e-9,E.price(k,t,u,a)),l===undefined?1e9:l/u)))}
  if(know[TI.power])e+=G.links.length*Math.log10(2);return Math.floor(e+Math.log10(1+E.pioneers(g.S,t).length));
}
// what the mayor of a town thinks of the plan: [mood, words]
function chief(a){
  const r=g.last.area[a],w=(g.wish||[]).find(x=>x.a===a);if(halts(a))return["sad",`“Vi kan ikke vokse: der er ikke nok ${$D(W.NEED[r.stop])}.”`];
  if(w)return["calm",`“Vi vil gerne have ${/^\d/.test(w.text)?$D(esc(w.text)):$D(low(esc(w.text)))}.”`];return r.to-r.from>=9.95?["glad","“Ti år frem i livet. Det er godt for os.”"]:r.to>=E.LAST-.05?["glad","“Vi lever som i dag.”"]:["calm",r.to>r.from+.01?`“Vi vokser, fra ${$D(Math.floor(r.from))} til ${$D(Math.floor(r.to))}.”`:"“Vi venter i disse ti år.”"];
}
function town(){
  const a=g.at,ma=a<0||g.view!=="map"?"":chief(a);if(a<0)return g.view==="map"?"":`<p class="g-hint">Dine valg gælder alle 13 områder. Klik på en by på landkortet for at planlægge den alene.</p>`;
  const s=g.S,p=E.POT[a],x=G.areas[a],res=[["Vind på land",pow(p.wind)],p.sea>0&&["Vind til havs",pow(p.sea)],["Sol",pow(p.sun)],["Biogas",pow(p.biogas)],["Strømme",pow(p.turbine)],p.abroad>0&&["Kabler til udlandet",pow(p.abroad)],["Jord til skov",`${$D(sig(p.forest,2))} km²`],["Drænede tørvejorde",`${$D(sig(p.wet,2))} km²`],["Halm til biokul",amount(K.char,p.char)],["Varm bjergart nedenunder",x.geo?/*t*/"ja":"ikke kendt"]].filter(Boolean);
  return`<div class="g-place${ma?" g-md":""}">${ma?$D(F.face([a,s.t],ma[0],"","big")):""}<h2>${$D(esc(AREA[a]))}</h2>${ma?`<p class="g-q">${$D(ma[1])}</p>`:""}<p>Lever som Danmark i <b>${$D(Math.floor(s.clock[a]))}</b>. ${$D((+(E.PEOPLE[a][Math.min(N-1,s.t)]*1e6).toPrecision(2)).toLocaleString("en-US"))} indbyggere, ${$D(x.km2.toLocaleString("en-US"))} km².</p><details class="g-res"><summary>Naturressourcer</summary><dl>${res.map(([k,v])=>`<div><dt>${$D(k)}</dt><dd>${$D(v)}</dd></div>`).join("")}</dl></details></div>`;
}
export const plan=()=>g.view==="list"?lists():table();
// ---------- the plan on the map: what goes wrong, who helps, and what is planned. The pieces lie in the build bar (dock.js)
const amt=x=>x.p.k==="n"?signed(x.gw<0?"−":"+",amount(x.p.v,Math.abs(x.gw))):x.links?signed(x.off?"−":"+",String(x.links.length)):"";
const placed=x=>{const n=x.areas.length;return x.p.k==="link"?"":x.p.k==="crew"?`til ${$D(listing(x.areas.map(a=>AREA[a])))}`:!n?"":g.at>=0?"":n===A?"i alle byer":n>3?`i ${$D(n)} byer`:`i ${$D(listing(x.areas.map(a=>AREA[a])))}`};
function planned(){
  const L1=B.list(g.at),h=g.at<0?`Planlagt for ${$D(year(g.S.t))}'erne`:`Planlagt i ${$D(esc(AREA[g.at]))}`;
  return`<section class="g-got"><h3>${$D(h)}</h3>${L1.length?`<ul>${L1.map(x=>{const shut=x.gw<0,n=x.p.k==="n",nm=x.p.k==="crew"?"Bygfolk sendt":x.p.k==="link"?"Kabler mellem byer":B.nameOf(x.p);return`<li>${$D(small(x.p))}<div><b>${shut?"Luk: ":""}${$D(esc(nm))}</b><span>${[amt(x),placed(x)].filter(Boolean).join(" ")||"&nbsp;"}</span></div>${n&&!shut?`<button type="button" class="g-sq" data-do="less" data-k="${x.p.v}" data-f="gl${x.p.id}" aria-label="Mindre: ${$D(esc(nm))}">${$D(ic("minus",17))}</button><button type="button" class="g-sq" data-do="more" data-k="${x.p.v}" data-f="gm${x.p.id}" aria-label="Mere: ${$D(esc(nm))}">${$D(ic("plus",17))}</button>`:""}<button type="button" class="g-sq x" data-do="drop" data-v="${x.p.id}" data-s="${shut?1:0}" data-f="gx${x.p.id}${shut?"s":""}" aria-label="Tag tilbage: ${$D(esc(nm))}">${$D(ic("close",17))}</button></li>`}).join("")}</ul>`:`<p class="g-hint">${g.at<0?"Intet endnu. Gamle anlæg lukker, når deres levetid slutter, alt andet bliver, som det er.":"Intet endnu i denne by."}</p>`}</section>`;
}
function builders(){
  const l=B.idle(),b=B.busy();if(!b.length||g.at>=0)return"";
  return`<section class="g-crew"><h3>Bygfolk</h3><p class="g-hint">${l.length?`${$D(l.length)} af ${$D(A)} hold har intet nyt at lave: ${$D(listing([...new Set(l)].slice(0,4).map(a=>AREA[a])))}${new Set(l).size>4?" og flere":""}. To hold har en bys nye ting færdige på den halve tid.`:"Alle 13 hold har nye ting at lave."}</p>${l.length?`<button type="button" class="g-b" data-do="foreman" data-f="foreman">${$D(ic("crew",18))}Send dem derhen, hvor de hjælper mest</button>`:""}</section>`;
}
function table(){
  const t=g.S.t,story=g.mode==="story",n=B.count(g.P);
  return`<div class="g-body g-mp"><h2 class="vh" tabindex="-1" data-f="head">Planen for ${$D(year(t))}'erne</h2>${g.at>=0?$D(town()):""}${g.auto?"":$D(advice())}${$D(help())}${$D(planned())}${g.auto?"":$D(builders())}
${g.auto?"":`<p class="g-links"><button type="button" class="g-lnk" data-do="view" data-v="list" data-f="list">Alle betjeningselementer som en liste</button>${n?`<button type="button" class="g-lnk" data-do="reset" data-f="reset">Ryd planen</button>`:""}${t<=L.LASTREAL?`<button type="button" class="g-lnk" data-do="real" data-f="real">Planlæg det, som Danmark gjorde</button>`:""}<button type="button" class="g-lnk" data-do="ask" data-f="council">${story?"Tilbage til rådet":"Spørg rådet"}</button></p>`}</div>
<div class="g-foot"><button type="button" class="g-b sq" data-do="undo" data-f="undo" aria-label="Fortryd" title="Fortryd"${g.undo.length?"":" disabled"}>${$D(ic("undo",20))}</button><button type="button" class="g-b sq ph" data-do="mates" data-f="mates" aria-label="AI-agenter: lad en af dem gøre et træk">${$D(ic("agent",22))}</button><button type="button" class="g-b sq ph" data-do="sheet" data-f="sheet" aria-label="Planen: ${$P(n,"# ændring|# ændringer")}">${$D(ic("list",20))}${n?`<i>${$D(n)}</i>`:""}</button><button type="button" class="btn g-play" data-do="play" data-f="play">Spil ${$D(year(t))}'erne</button></div>`;
}
// the agents: each makes one move on the map when it is asked; the mayors say what would help their towns
const AIM={treasurer:"mindste regning",engineer:"mindre gas, godt liv",forester:"mindst gas"};
export const wanted=()=>(g.wish||[]).filter(x=>g.at<0||x.a===g.at).map(x=>`<li>${$D(F.face([x.a,g.S.t]))}<div><b>${$D(esc(AREA[x.a]))}</b><span>${$D(esc(x.text))}</span><span>${$D(said(x))}</span></div><button type="button" class="g-b" data-do="wish" data-v="${x.a}" data-f="wish${x.a}">Gør det</button></li>`).join("");
// one of the three: its goal, where the plan stands, and a star when the goal is reached
const goal=(w,f)=>{const x=M.goals(),l=M.liked(w);return`<div class="g-mt" data-w="${w}"><button type="button" class="g-agb" data-do="agent" data-v="${w}" data-f="ag${f}${w}"><span class="g-hd">${$D(F.face(w,M.mood(w)))}${x?$D(M.star(x.met[w])):""}${$D(M.thumb(l))}</span><b>${$D(WHO[w][0])}</b>${x?`<span>${$D(x.aims[w][0])}</span><em class="${x.met[w]?"ok":"no"}">${$D(x.aims[w][2])}</em><span>${$D(x.aims[w][1])}</span>`:`<span>${$D(AIM[w])}</span>`}</button><button type="button" class="g-lp" data-do="auto" data-v="${w}" data-f="lp${f}${w}" aria-label="${LETPLAY[w]}">${$D(ic("play",14))}Lad den spille</button></div>`};
const team=(f="")=>`<div class="r">${ROLES.map(w=>goal(w,f)).join("")}</div>`;
export const mates=()=>`<button type="button" class="g-bx" data-do="hush" data-f="hush" aria-label="Luk">${$D(ic("close",18))}</button><b>Dine rådgivere, tre AI-agenter</b><span class="wy">Tryk på en af dem, og den gør et træk.</span><div class="g-ag">${$D(team("p"))}</div>`;
// on small screens their faces stand on the map; a tap opens all three
export const heads=()=>{const x=M.goals();return x?`<button type="button" data-do="mates" data-f="heads" aria-label="Dine tre rådgivere: ${$D(count(x.met))} af 3 mål nået. Åbn dem">${ROLES.map(w=>`<i class="g-hd" data-w="${w}">${$D(F.face(w,M.mood(w)))}${$D(M.star(x.met[w]))}${$D(M.thumb(M.liked(w)))}</i>`).join("")}</button>`:""};
// while one of them plays on by itself: what it looks for
const mind=()=>`<section class="g-ag"><h3>${$D(PLAYS[g.auto](year(g.S.t)))}</h3>${$D(team("m"))}<p class="g-hint"><b>Dens mål:</b> ${$D(low(WHO[g.auto][1]))} Byerne skal blive ved med at vokse, og planen skal holde sig inden for budgettet. Formanden sender bygfolkene.</p></section>`;
const help=()=>g.auto?mind():`<section class="g-ag"><h3>Dine rådgivere, tre AI-agenter</h3>${$D(team())}<p class="g-hint">Hver af dem giver en stjerne, når dens mål er nået. Tryk på en af dem, og den gør et træk. “Lad den spille” overlader spillet, indtil du overtager igen.</p><h3 class="g-wh"${wanted()?"":" hidden"}>Borgmestrene beder om</h3><ul class="g-wish">${$D(wanted())}</ul></section>`;
function lists(){
  const how=(...l)=>H.chips(x=>g.last.known[TI[x]],...l);
  const t=g.S.t,slow="Boliger, maskiner og biler skifter én efter én over de ti år. Så halvdelen af virkningen viser sig i dette årti og hele virkningen i det næste.",story=g.mode==="story";
  const bodies={homes:()=>`<h3>Varme</h3>${$D(choice("h",W.HEAT))}<h3>Isolering</h3>${$D(choice("i",W.INSUL))}${$D(plants(["Varme til rørene",PIPES]))}<p class="g-hint">Solvarme og jordvarme når kun boliger med fjernvarme. ${$D(slow)}</p>${$D(how("stove","insulation ins1","heatpump hp","network net","chp net"))}`,land:()=>`<h3>Køer, grise og marker</h3>${$D(choice("f",W.FARM))}<p class="g-hint">Husdyr udleder methan, gødede marker lattergas. Syre i gylletanken tager ${$D(pct(G.farm.acid))} af gyllens gasser, foder ${$D(pct(G.farm.feed))} af dyrenes methan, omhyggelig gødskning ${$D(pct(G.farm.field))} af markernes lattergas.</p>${$D(plants(["Hvad jorden giver",LAND]))}${$D(how("cow","slurry","field"))}`,work:()=>`<h3>Landbrug og fabrikker</h3>${$D(choice("w",W.WORK))}<p class="g-hint">${$D(slow)}</p>${$D(how("engine steam","motor power"))}`,travel:()=>`<h3>Rejser og transport</h3>${$D(choice("r",W.TRAVEL))}<p class="g-hint">${$D(slow)}</p>${$D(how("train rail","motorcar cars","ecar ecar","ships efuel"))}`,power:()=>{const M=["Møller",MILLS],F=["Værker, der brænder",FIRES],C=["Strøm uden ild",CLEAN],D=["Til timer uden vind og sol",CALM];return `${(plants(...(t<5?[M,F,C,D]:t<12?[F,C,D,M]:[C,F,D,M])))+(cables())}<p class="g-hint">Anlæg bygges ét efter ét. I deres første årti kører halvdelen af de nye, senere dem alle.</p>${$D(how("cables power","dc cable","chp net"))}`},ptx:()=>`<p class="g-hint">Power-to-X laver brint af strøm, og brændstoffer og gødning af brint. I deres første årti kører halvdelen af de nye anlæg.</p>${$D(plants(["",PTX]))}${$D(how("storage ccs","plasma efuel"))}`,plasma:()=>`<p class="g-hint">En elektrisk flamme bryder molekyler, som næsten intet andet bryder: luftens kvælstof, methan, CO₂. Hver CO sparer brændstofanlæggene for én brint. Et CO₂-plasma af i dag bruger mere strøm til det end en elektrolysør.</p>${$D(plants(["",TORCH]))}${$D(how("plasma split","pyro pyro","arc arc"))}`,research,grow:growth};
  return`<div class="g-top"><label class="g-sel"><span class="vh">Plan for</span><select data-do="scope" data-f="scope"><option value="-1">Hele Danmark</option>${AREA.map((n,i)=>`<option value="${i}"${g.at===i?" selected":""}>${$D(esc(n))}</option>`).join("")}</select></label><button type="button" class="g-b sq" data-do="undo" data-f="undo" aria-label="Fortryd" title="Fortryd"${g.undo.length?"":" disabled"}>${$D(ic("undo"))}</button><button type="button" class="g-b" data-do="reset" data-f="reset" title="Tag alt planlagt for dette årti tilbage">Ryd</button>${t<=L.LASTREAL?`<button type="button" class="g-b" data-do="real" data-f="real" title="Planlæg dette årti, som det virkelige Danmark gjorde">Som Danmark gjorde</button>`:""}<button type="button" class="g-b" data-do="ask" data-f="council">${story?"Tilbage til rådet":"Spørg rådet"}</button><button type="button" class="g-b" data-do="view" data-v="map" data-f="map">${$D(ic("hand",17))}Brikker på landkortet</button></div>
<div class="g-body">${$D(town())}${$D(advice())}<div class="g-tabs" role="tablist" aria-label="Dele af planen">${TABS.map(([k,n])=>`<button type="button" role="tab" id="tab-${k}" aria-selected="${g.tab===k}" aria-controls="g-tabp" tabindex="${g.tab===k?0:-1}" data-do="tab" data-v="${k}" data-f="tab${k}"${k==="research"&&g.P.pio<0&&E.pioneers(g.S,t).length?' class="dot"':""}>${$D(ic(k))}<span>${$D(n)}</span></button>`).join("")}</div>
<div class="g-tabp" id="g-tabp" role="tabpanel" aria-labelledby="tab-${g.tab}">${$D(bodies[g.tab]())}</div><p class="g-count">Omkring 10<sup>${$D(plansCount())}</sup> forskellige planer er mulige i dette årti.</p></div>
<div class="g-foot"><button type="button" class="btn g-play" data-do="play" data-f="play">Spil ${$D(year(t))}'erne</button></div>`;
}
export const TABKEYS=TABS.map(x=>x[0]);
// ---------- a visit: while a report is open the page can show the Denmark of an agent in the race, or the real one, in place of the player's
export const whose=w=>w==="real"?g.S.t>18?"Danmark med de virkelige valg":"Det virkelige Danmark":w?WHOSE[w]:"Dit Danmark";
// the players whose Denmark can be visited; ready(w): has this one played the decade?
export const doors=ready=>["","treasurer","engineer","forester",...(g.S.world?[]:["real"])].map(k=>`<button type="button" data-do="see" data-v="${k}" data-f="sm${k}" aria-pressed="${k===g.seen}"${ready(k)?"":" disabled"} aria-label="${whose(k)}" title="${whose(k)}">${$D(F.face(k))}</button>`).join("");
const built=o=>`<div class="g-new"><h3>Nyt i disse ti år</h3><div class="g-gist">${gist(o.was,o.x?decodeTurn(o.was,o.x):L.history(o.was),6).map(([i,s])=>`<span>${$D(ic(i,17))}${$D(esc(s))}</span>`).join("")}</div></div>`;
// ---------- the race: three agents play the same decades beside the player, each with its own goal. The flag stands at 0 °C: who has warmed the Earth least is ahead
export function race(end){
  const r=g.race;if(!r)return"";const t=g.S.t-1,own=M.tally(),rows=[{n:end?"Dit Danmark":"Du",k:"",deg:g.S.deg,w:g.S.wel/g.S.ref,s:own.n,me:1},...ROLES.map(w=>{const y=r[w].log[t-r.from];return{n:WHO[w][0],k:w,deg:y&&y[0],w:y&&y[1],s:sum(r[w].log.slice(0,t-r.from+1).map(x=>x[2]))}})];
  if(!g.S.world&&g.degs.length>t)rows.push({n:t>17?"Virkelige valg":"Det virkelige Danmark",k:"real",deg:g.degs[t],w:1,s:sum(g.rstars.slice(r.from,t+1))});rows.sort((x,y)=>(x.deg??9)-(y.deg??9));const top=Math.max(...rows.map(x=>x.deg||0))||1,goal=top>1.6?(1-1.5/top).toFixed(3):0;
  return`<section class="g-race"><h3>${end?"Kapløbet":"Kapløbet indtil nu"}</h3><p class="g-hint">Tre AI-agenter spiller ved siden af dig, med de samme regler og de samme penge. Flaget står ved 0 °C: jo mindre opvarmning, jo længere fremme.${goal?" Den prikkede linje står ved 1,5 °C.":""} Klik på et navn for at besøge det Danmark.${t>17&&!g.S.world?" Virkelige valg: hvad Danmark gjorde indtil 2020'erne, og ingen ændring derefter.":""}</p>
<ol${goal?` class="g-gl" style="--m:${goal}"`:""}>${rows.map((x,i)=>{const on=x.deg!==undefined,m=!on?"think":i===0?"glad":"calm";return`<li${x.me?' class="me"':""}><div>${x.me?`<b>${$D(x.n)}</b>`:`<button type="button" class="g-rb" data-do="see" data-v="${x.k}" data-f="see${x.k}" aria-pressed="${g.seen===x.k}"${on?"":" disabled"} title="Besøg dette Danmark">${$D(x.n)}${$D(ic("eye",17))}</button>`}<span>${on?`<b>${$D(x.deg.toFixed(x.deg<.1?3:2))} °C</b> · ${$D(x.s)} ${$D(M.star(1))}<i class="vh">stjerner</i>`:"tænker"}</span>${on?`<span>levestandard ${$D(pct(x.w,1))}</span>`:""}</div><div class="g-lane" aria-hidden="true"><i data-w="${x.k||"me"}" style="--p:${on?(1-x.deg/top).toFixed(3):0}">${$D(F.stand(x.k,m))}</i></div></li>`}).join("")}</ol>${end&&!g.seen?`<p class="r">${ROLES.map(w=>`<button type="button" class="g-b" data-do="rival" data-v="${w}" data-f="rv${w}">${$D(WATCH[w])}</button>`).join("")}</p>`:""}</section>`;
}
// the figures walk from where they stood in the last report to where they stand now
const stood={};
export function walk(root,calm){for(const e of root.querySelectorAll(".g-lane>i")){const k=e.dataset.w,s=e.style,to=s.getPropertyValue("--p"),from=stood[k];stood[k]=to;if(calm||from===undefined||from===to)continue;s.transition="none";s.setProperty("--p",from);e.offsetWidth;s.transition="";s.setProperty("--p",to);e.classList.add("g-step")}}
export const rest=()=>{for(const k in stood)delete stood[k]};
// ---------- report of a decade
const sources=R=>listing(Object.entries(R.co2).filter(([k,x])=>k!=="net"&&x>.0005).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([k,x])=>`${low(W.GAS[k])} ${mt(x)}`))||/*t*/"ingen";
const pic=(n,dark)=>`<picture><source type="image/avif" srcset="../assets/img/game/town${n}${dark?"n":""}.avif"><img src="../assets/img/game/town${n}${dark?"n":""}.webp" alt="" width="1280" height="858" decoding="async"></picture>`;
const voice=(w,ok,text)=>`<li>${$D(F.face(w,ok?"glad":"sad","","fg-big"))}<div><b>${$D(WHO[w][0])}</b><p>${$D(text)}</p></div>${$D(M.star(ok))}</li>`;
// what the stars that were missed ask for
const missed=(c,m)=>`Ikke nået: ${$D(listing(ROLES.filter(w=>!c[w]).map(w=>listing([low(m[w][0]),m[w][1]])),";"))}.`;
export function report(dark,o){
  const s=o?o.S:g.S,R=s.last,t=R.t,grown=R.area.filter(r=>r.to-r.from>=9.95||r.to>=E.LAST-.05).length,less=R.area.filter(r=>r.asked>r.from+.01&&r.to<r.asked-.05),re=REAL(t),st=check(s,g.path),am=aims(s,g.path),tec=i=>`<button type="button" class="g-lnk" data-do="how" data-v="${H.TEC[TECH[i][0]]}" data-f="new${i}">${$D(W.TECHS[TECH[i][0]])}</button>`,new1=TECH.map((x,i)=>i).filter(i=>TECH[i][2]===t+1&&!s.pio[i]).map(tec),pi=TECH.map((x,i)=>i).filter(i=>TECH[i][1]===t+1&&TECH[i][2]>t+1).map(tec),news=NEWS[t]||[],main=Math.max(...ALL.map(a=>ageOf(s,a)));
  return`<div class="g-body g-rep"><figure class="g-big">${$D(pic(main,dark))}</figure><h2 tabindex="-1" data-f="head">${o?$D(listing([whose(g.seen),dec(t)])):$D(dec(t))}</h2>
${o?"":$D(fresh())}<ul class="g-vo">${$D(voice("engineer",st.engineer,less.length?`${$D(less.length)} af ${$D(A)} byer kunne ikke vokse som planlagt: ${$D(listing([...new Set(less.map(r=>W.NEED[r.stop]))]))}.`:R.area.every(r=>r.to>=E.LAST-.05)?`Alle 13 byer lever som Danmark i ${$D(E.LAST)}, det sidste år med data.`:grown===A?"Alle 13 byer er ti år fremme i livet.":`${$D(grown)} af ${$D(A)} byer er ti år fremme i livet.`))}
${$D(voice("forester",st.forester,`Drivhusgasser: <b>${$D(mt(R.co2.net))} Mt om året</b>${re!==null&&g.seen!=="real"?`, med de virkelige valg ${$D(mt(re))}`:""}. De største kilder: ${$D(sources(R))}.`))}${$D(voice("treasurer",st.treasurer,`Energi tog <b>${$D(pct(R.share,1))}</b> af indkomsten${t<E.BILL.length&&g.seen!=="real"?`, med de virkelige valg ${$D(pct(bill(t),1))}`:""}. Levestandarden står på <b>${$D(am.treasurer[2])}</b>.`))}</ul>${counts(t)&&!o?`<p class="g-won">${$D(M.three(st))}<span><b>${$D(count(st))} af 3 stjerner</b> for dette årti${count(st)<3?`. ${$D(missed(st,am,t))}`:""}</span></p>`:""}<ul class="g-facts">${R.co2.stored<-.0005?`<li>${$D(mt(-R.co2.stored))} Mt CO₂ om året gik ned i jorden.</li>`:""}${R.power.nuclear>.0005?`<li>Reaktorer gav ${$D(pct(R.power.nuclear/Object.entries(R.power).reduce((c,[k,x])=>["cur","miss","exp","imp"].includes(k)?c:c+x,0)))} af den strøm, der blev lavet i Danmark.</li>`:""}${R.power.imp+R.power.exp>.02*R.el?`<li>Strøm fra udlandet: ${$D(sig(R.power.imp,2))} TWh om året, solgt: ${$D(sig(R.power.exp,2))} TWh.</li>`:""}${R.fuel.efuel>.0005?`<li>E-brændstoffer gav ${$D(sig(R.fuel.efuel,2))} TWh om året.</li>`:""}${war(t)?`<li>${$D(war(t))}</li>`:""}</ul>
${o?$D(built(o)):""}${g.watch?"":$D(race(g.phase==="end"))}${news.length&&(!o||g.seen==="real")?`<div class="g-news"><h3>I det virkelige Danmark</h3>${news.map(([x,u])=>`<p>${$D(x)} <a href="${u}" rel="noopener" target="_blank">Kilde</a></p>`).join("")}</div>`:""}
${!o&&(new1.length||pi.length)?`<div class="g-new"><h3>Nyt fra ${$D(year(t+1))}</h3>${new1.length?`<p><b>For alle:</b> ${$D(listing(new1))}.</p>`:""}${pi.length?`<p><b>For pionerer:</b> ${$D(listing(pi))}.</p>`:""}<p><button type="button" class="g-lnk" data-do="tree" data-v="" data-f="tree">Åbn teknologitræet</button></p></div>`:""}
${g.watch||o?"":`<button type="button" class="g-lnk" data-do="back" data-f="back">Spil dette årti igen</button>`}</div>
<div class="g-foot">${o?`<button type="button" class="btn g-play" data-do="see" data-v="" data-f="play">Tilbage til dit Danmark</button>`:(g.watch?`<button type="button" class="g-b" data-do="over" data-f="over">Overtag herfra</button>`:`<button type="button" class="btn g-play" data-do="next" data-f="play">${g.mode==="story"?`Åbn brevet fra ${$D(year(t+1))}'erne`:`Planlæg ${$D(year(t+1))}'erne`}</button>`)}</div>`;
}
// ---------- while the ten years pass
export const run=()=>`<div class="g-body g-run"><div class="g-men" aria-hidden="true">${$D(F.builder(0))}${$D(F.stand("foreman","glad"))}${$D(F.builder(1,"glad"))}${$D(F.builder(2))}</div><h2 tabindex="-1" data-f="head">${$D(dec(g.S.t-1))}</h2><p>Ti år går.</p>${g.was&&g.P?`<div class="g-gist">${gist(g.was,g.P,6).map(([i,x],n)=>`<span style="--n:${n}">${$D(ic(i,17))}${$D(esc(x))}</span>`).join("")}</div>`:""}<i class="g-ln"><i></i></i></div><div class="g-foot"><button type="button" class="g-b g-wide" data-do="skip" data-f="play">Spring over</button></div>`;
// ---------- the end
const GOAL=["Alle 13 byer når nutidens liv","En levestandard som de virkelige danskeres","Ingen drivhusgas til overs i 2040'erne","Mindre end 1,5 °C, hvis hele verden levede sådan"];
export function ending(app,dark){
  const r=E.result(g.S),n0=g.turns.findIndex(x=>x[0]!=="~"),hands=Object.keys(g.hand).map(Number).sort((a,b)=>a-b),aided=n0<0?0:g.turns.slice(n0).filter(x=>x[0]==="~").length,lost=n0>0&&g.degs[n0-1]>=1.5,world=g.S.world,best=world?"":n0===0?app.dataset.best:n0===17?app.dataset.late:"",v=[`${$D(r.cities)} af ${$D(A)}`,pct(r.wel,1),`${$D(mt(r.net))} Mt om året`,`${$D(r.deg.toFixed(2))} °C`],story=g.mode==="story"&&!g.shown&&n0===0,clock=g.turns.some(x=>/^~?r/.test(x)),tl=M.tally();
  return`<div class="g-body g-end">${story?`<figure class="g-obj g-wr">${$D(shot("scoop","En skovl korn"))}${$D(F.writer(19))}<figcaption><b>Alma</b><span>Kisten er åben</span><small>Illustration</small></figcaption></figure><div class="g-txt"><p>${$D(esc(LAST.text(r,g.S)))}</p><p class="g-sig">Alma<span>2050, et forestillet brev</span></p></div>`:`<figure class="g-big">${$D(pic(green(g.S,E.PEOPLE.reduce((b,p,a)=>p[N-1]>E.PEOPLE[b][N-1]?a:b,0))?6:5,dark))}</figure>`}
<h2 tabindex="-1" data-f="head">Danmark, 2050${world?`: ${$D(low(WORLDS[world].name))}`:""}</h2>${g.early1?`<p class="g-warn">Dette spil blev gemt med reglerne fra den første udgave. Dets valg blev spillet igen med nutidens regler, så dets tal har ændret sig.</p>`:""}<p class="g-score"><b>${$D(r.deg.toFixed(2))} °C</b><span>${g.shown?"opvarmning, hvis hele verden havde levet som dette Danmark.":"opvarmning, hvis hele verden havde levet som dit Danmark."} Med Danmarks virkelige valg indtil 2020'erne og ingen ændring derefter: ${$D((world?g.realIn:g.real).toFixed(2))} °C${world?` i denne verden, ${$D(g.real.toFixed(2))} °C i vores`:""}.<i class="g-bst"></i>${best&&!g.shown?` Computerspillernes bedste spil fra ${n0?2020:1850}: ${$D(best)} °C.`:""}</span></p>
${n0<0&&hands.length?`<p class="g-warn">${new Set(hands.map(t=>g.hand[t])).size>1?`AI-agenterne har spillet dette spil fra ${$D(year(hands[0]))} til 2050.`:$D(PLAYED[g.hand[hands[0]]](year(hands[0])))}${hands[0]?" Før da er det historien om det virkelige Danmark.":""}</p>`:(aided&&!g.shown?`<p class="g-warn">${clock?`Du gav ordrer i ${$D(N-n0-aided)} af disse ${$D(N-n0)} årtier. I de andre arbejdede holdene selv.`:`Du spillede selv ${$D(N-n0-aided)} af disse ${$D(N-n0)} årtier. De andre blev spillet af en agent, eller som Danmark gjorde.`}</p>`:"")}
${tl.of?`<p class="g-won">${$D(M.three({treasurer:1,engineer:1,forester:1}))}<span><b>${$D(tl.n)} af ${$D(tl.of)} stjerner</b> ${g.shown?"i dette spil":"for de årtier, du spillede"}. <button type="button" class="g-lnk" data-do="stars" data-f="stars2">Årti for årti</button></span></p>`:""}${g.shown?"":$D(honours())}
<ul class="g-goals">${GOAL.map((x,i)=>`<li class="${r.marks[i]?"yes":"no"}"><b>${r.marks[i]?"Nået":(i===3&&lost?"Tabt, før du kom":"Ikke nået")}</b> ${$D(x)} <span>${$D(v[i])}</span></li>`).join("")}</ul>
<div class="g-save">${g.shown?"":(aided*2>N-n0?`<p>${clock?"Holdene arbejdede selv i det meste af dette spil":"En agent spillede det meste af dette spil"}, så det tæller ikke med blandt spillernes spil. Spil selv et, så kan det hjælpe forskningen.</p>`:(g.sent?`<p class="ok">Gemt. Tak: dit spil er nu en del af de åbne data. Det læses inden for et døgn.</p>`:`<p><b>Giv dette spil til forskningen.</b> Kun dine valg gemmes, uden navn. Modeller trænes på spillene for at finde ud af, hvilke strategier der virker.</p><button type="button" class="btn" data-do="send" data-f="send">Gem mit spil</button>`))}</div>
${g.shown?"":$D(race(true))}<section class="g-af g-who"></section><section class="g-af g-trl"></section>
${story?`<section class="g-kin"><h3>Møllens familie, 1850 til 2050</h3><div aria-hidden="true">${STORY.map((x,t)=>F.kin(t)).join("")}</div><p class="g-hint">Tyve breve af ${$D(new Set(STORY.map(x=>x.who)).size)} personer. Familien er opdigtet.</p></section>`:""}<div class="g-charts"></div>
<div class="g-start"><button type="button" class="g-b" data-do="earth" data-f="earth2">${$D(ic("world",18))}Dette spils Jord</button><button type="button" class="g-b" data-do="control" data-v="" data-f="con2">${$D(ic("power",18))}Kør en hård uge af det</button><button type="button" class="g-b" data-do="card" data-f="card">Lav et postkort</button><button type="button" class="g-b" data-do="copy" data-f="copy">Kopiér et link til dette spil</button><button type="button" class="g-b" data-do="board" data-f="board">Sæt mine spil side om side</button><button type="button" class="g-b" data-do="worlds" data-f="worlds">Prøv planen i en anden verden</button>${$D(opened("warm","Åbn dets tal, helt ned til artiklerne"))}<button type="button" class="g-b" data-do="film">Se det fra 1850</button><a class="g-b" href="game-lessons.html">Hvad spillene lærer os</a><button type="button" class="g-b" data-do="again">Spil et nyt spil</button></div></div>`;
}
// ---------- the chest: all letters so far; the menu
export function chest(){
  const n=Math.min(N,g.S.t+(g.phase==="letter"||g.phase==="council"||g.phase==="plan"?1:0));
  return`<h2 tabindex="-1" data-f="head">Møllens kiste</h2><p>${n?`${$D(n)} af 20 breve ligger i den.`:"Den er stadig tom."} Klik på en ting for at læse dens brev igen.</p><ul class="g-things">${STORY.map((x,t)=>t<n?`<li><button type="button" data-do="read" data-v="${t}" data-f="r${t}"><i class="g-tp">${$D(shot(x.pic,""))}${$D(F.kin(t))}</i><b>${$D(x.thing)}</b><span>${$D(x.who)}, ${$D(year(t))}'erne</span></button></li>`:`<li class="no"><span>${$D(year(t))}'erne</span></li>`).join("")}</ul>`;
}
export function old(t){
  let s=E.start(g.S.world);for(let i=0;i<t;i++)s=E.step(s,g.read(s,g.turns[i]));const x=letterOf(s,t),o=g.said[t];
  return`<button type="button" class="g-lnk" data-do="chest" data-f="chest2">Tilbage til kisten</button>${$D(thing(t,x))}${$D(written(t,s))}${$D(truth(t,s))}<p class="g-ask2"><b>${$D(esc(x.ask))}</b> ${o!==undefined&&o>=0?`Du valgte: ${$D(low((options(s)[o]||{n:/*t*/"intet"}).n))}.`:""}</p>`;
}
const START=[[0,1850],[5,1900],[10,1950],[14,1990],[17,2020]];
// the eight figures that a player can be
export const figures=()=>Array.from({length:F.YOURS},(_,n)=>`<button type="button" role="radio" aria-checked="${n===F.mine()}" tabindex="${n===F.mine()?0:-1}" data-do="figure" data-v="${n}" data-f="fg${n}" aria-label="Figur ${$D(n+1)} af ${$D(F.YOURS)}"><i class="g-face you">${$D(F.tiny(n))}</i></button>`).join("");
export const loud=()=>`${ic(sound.on?"loud":"mute",18)}${sound.on?"Lyden er slået til":"Lyden er slået fra"}`;
export const menu=(still,high,city)=>`<h2 tabindex="-1" data-f="head">Menu</h2><div class="g-start"><div class="g-ysel">${$D(F.whole("","calm"))}<div><h3 id="g-ys">Din figur</h3><div class="g-yous" role="radiogroup" aria-labelledby="g-ys">${$D(figures())}</div></div></div>
${sound.can?`<button type="button" class="g-b g-snd" data-do="sound" data-f="snd">${$D(loud())}</button>`:""}
${city?`<button type="button" class="g-b" data-do="lv" data-v="cities">Udbyg byer</button>`:""}
${still||high===undefined?"":`<button type="button" class="g-b" data-do="graphics" data-f="quality" aria-pressed="${high}" title="Skift mellem fulde skygger, spejlinger og overfladedetaljer eller en lettere 3D-visning">3D-grafik · ${high?"Høj detalje":"Ydelse"}</button>`}
<button type="button" class="g-b" data-do="medals" data-f="medals3">${$D(ic("medal",18))}Dine medaljer: ${$D(owned())} af ${$D(KEYS.length)}</button>
<button type="button" class="g-b" data-do="missions" data-f="mmis">Missioner og fem spørgsmål fra videnskaben</button>
<button type="button" class="g-b" data-do="lab" data-v="" data-f="mlab">Laboratoriet: tretten eksperimenter med dine egne hænder</button>
<button type="button" class="g-b" data-do="control" data-v="" data-f="mcon">Kontrolrummet: kør en hård uge for Danmark</button>
<button type="button" class="g-b" data-do="earth" data-f="mear">Dit Danmarks Jord og havet på landkortet</button>
<button type="button" class="g-b" data-do="live" data-v="0">Nyt spil i realtid fra 1850</button>
<button type="button" class="g-b" data-do="mode" data-v="${g.mode==="story"?"engineer":"story"}"${g.phase==="end"||g.mode==="live"?" hidden":""}>${g.mode==="story"?"Fortsæt i ingeniørtilstand: alle betjeningselementer, ingen breve":"Fortsæt i historietilstand: et brev og tre planer i hvert årti"}</button>
<button type="button" class="g-b" data-do="story">Ny historie fra 1850</button><button type="button" class="g-b" data-do="worlds">Nyt spil i en af fjorten verdener</button><h3>Nyt spil i ingeniørtilstand</h3><div class="r">${START.map(([t,y])=>`<button type="button" class="g-b" data-do="start" data-v="${t}">${$D(y)}</button>`).join("")}</div><p class="g-hint">En senere start overtager det virkelige Danmark fra det år. Fra 2020 er spillet kort, tre årtier, men fortiden tæller: det sidste mål er uden for rækkevidde til den tid.</p>
<h3>Se med fra 1850 til 2050</h3><div class="r duo"><button type="button" class="g-b" data-do="watch">Det virkelige Danmark</button>${["treasurer","engineer","forester"].map(w=>`<button type="button" class="g-b" data-do="demo" data-v="${w}">${$D(WHO[w][0])}</button>`).join("")}</div><p class="g-hint">Se, hvordan det virkelig gik, eller hvordan en AI-agent spiller. Du kan overtage når som helst.</p>
<button type="button" class="g-b" data-do="board">Mine spil side om side</button><button type="button" class="g-b" data-do="tree" data-v="">Teknologitræ</button><button type="button" class="g-b" data-do="how" data-v="">Teknologibog</button><button type="button" class="g-b" data-do="desk" data-v="">Ingeniørens bord: otte eksperimenter</button><a class="g-b" href="game-theory.html" target="_blank" rel="noopener">Teorien bag spillet</a><button type="button" class="g-b" data-do="still">${still?"Brug det levende 3D-kort":"Brug et stillestående kort, til langsomme enheder"}</button></div>`;
// ---------- the medals: what is new after a decade, what a game has won, and the cabinet with all of them
export const owned=()=>Object.keys(cabinet()).length;
const medal=k=>{const i=KEYS.indexOf(k);return`<i class="g-mdl" style="--i:${i%5};--j:${Math.floor(i/5)}"></i>`},named=k=>MEDALS[KEYS.indexOf(k)];
export const won1=k=>`${$D(medal(k))}<span><b>Ny medalje: ${$D(named(k)[2])}.</b> ${$D(named(k)[3])}</span>`;
const fresh=()=>g.fresh.length?`<div class="g-mwon">${g.fresh.map((k,n)=>`<p style="--n:${n}">${$D(medal(k))}<span><b>Ny medalje: ${$D(named(k)[2])}</b>${$D(named(k)[3])}</span></p>`).join("")}<button type="button" class="g-lnk" data-do="medals" data-f="medals">Dit skab: ${$D(owned())} af ${$D(KEYS.length)}</button></div>`:"";
export const honours=()=>{const l=KEYS.filter(k=>g.won[k]!==undefined);return`<section class="g-mrow"><h3>${l.length?(l.length===1?"Én medalje i dette spil":`${$D(l.length)} medaljer i dette spil`):"Ingen medalje i dette spil"}</h3>${l.length?`<ul>${l.map((k,n)=>`<li style="--n:${n}"${g.fresh.includes(k)?' class="new"':""}>${$D(medal(k))}<b>${$D(named(k)[2])}</b>${g.fresh.includes(k)?"<span>Ny</span>":""}</li>`).join("")}</ul>`:""}<button type="button" class="g-lnk" data-do="medals" data-f="medals">Dit skab: ${$D(owned())} af ${$D(KEYS.length)}</button></section>`};
export function medals(){
  const c=cabinet(),n=owned(),b=before(g.rfacts);
  return`<h2 tabindex="-1" data-f="head">${n?`${$D(n)} af ${$D(KEYS.length)} medaljer`:`${$D(KEYS.length)} medaljer at vinde`}</h2><p>For årtier, som du selv planlægger, og for spil, hvor du spiller mindst halvdelen af årtierne. Skabet bliver i denne browser.</p><div class="g-mds">${["bronze","silver","gold"].map(m=>`<h3>${$D(TIER[m])}</h3><ul>${MEDALS.filter(x=>x[1]===m).map(([k,,name,rule])=>{const x=c[k];return`<li${x?"":' class="no"'}>${$D(medal(k))}<b>${$D(name)}</b><span>${$D(rule)}</span><em>${x?(FINAL.includes(k)?`Vundet i et spil, der endte på ${$D((+x[1]).toFixed(2))} °C`:`Vundet i ${$D(year(x[0]))}'erne`):"Ikke vundet endnu"}</em></li>`}).join("")}</ul>`).join("")}</div><p class="g-hint">Medaljerne er en regel på denne side; de ændrer intet tal i spillet. “Tidligere end i det virkelige Danmark” betyder tidligere end i dette spil med de virkelige valg: kabler mellem alle byer i ${$D(year(b.net))}'erne, halvdelen af strømmen fra vinden i ${$D(year(b.wind))}'erne, alle byer på livet i 2024 i ${$D(year(b.towns))}'erne.</p>`;
}
// ---------- the stars: what they are, and which the player has
export function stars(){
  const tl=M.tally(),l=g.stars.map((c,t)=>[t,c]).filter(([t])=>counts(t)),say={treasurer:"Levestandarden er mindst 99% af de virkelige danskeres siden 1850.",engineer:"Alle 13 byer lever så godt, som deres tid tillader.",forester:"Mindre drivhusgas end det virkelige Danmark i samme årti. Derefter som Klimaloven kræver: i 2020'erne 70% mindre end i 1990'erne, i 2030'erne halvdelen af det, og i 2040'erne er intet tilbage."};
  return`<h2 tabindex="-1" data-f="head">${tl.of?`${$D(tl.n)} af ${$D(tl.of)} stjerner`:"Tre stjerner i hvert årti"}</h2><p>Hver af de tre rådgivere giver en stjerne for et årti, hvor dens mål er nået.</p><ul class="g-vo">${ROLES.map(w=>`<li>${$D(F.face(w,"calm","","fg-big"))}<div><b>${$D(WHO[w][0])}</b><p>${$D(say[w])}</p></div></li>`).join("")}</ul><p class="g-hint">Stjernerne er en regel på denne side; de ændrer intet tal i spillet. Danmarks klimalov kræver 70% mindre i 2030 end i 1990 og ikke mere ud end ind i 2050. <a href="${LAWS}" rel="noopener" target="_blank">Kilde</a></p>${l.length?`<table class="g-stt"><thead><tr><th scope="col">Årti</th>${ROLES.map(w=>`<th scope="col">${$D(WHO[w][0])}</th>`).join("")}</tr></thead><tbody>${l.map(([t,c])=>`<tr><th scope="row">${$D(year(t))}'erne</th>${ROLES.map(w=>`<td>${$D(M.star(c[w]))}<i class="vh">${c[w]?"stjerne":"ingen stjerne"}</i></td>`).join("")}</tr>`).join("")}</tbody></table>`:""}`;
}
/* made by a program from /assets/js/game/views.js, sha256 e5c71195b76c0f61 */
