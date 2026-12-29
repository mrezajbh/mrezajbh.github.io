import{$D,$P,$Z}from"../i18n.js";// The pieces of the build bar: what can be dragged onto the map, how much one piece is, where it can stand, how well it stands there, and what it changes in the plan.
// Every hint comes from the numbers of the rules (engine.js, data.js). Nothing here changes a rule.
// A piece is {id, k, v}: k = h, w, r, i, f, d (a choice for a town; v = which one), n (a plant; v = its kind), link (cables), pio (a pioneer; v = the technology), crew (builders; src = the town they come from).
// who = a person of the player's team, who goes to a town (v = you, treasurer, engineer or forester; only in the game by the clock, party.js: g.walk = why they cannot go there, g.calls = whether
// a moment calls from a town). They are no cards of the bar: their faces stand at the edge of the map.
// join = a town is asked to join the network (only in the game by the clock, live.js; there g.join says which towns belong to it, and pieces stand in these towns only).
// A piece that is planned already has a home, the town where it stands, and can go to another town or off the plan again; shut = it is a plant that is to close.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as L from "./policy.js";
import * as W from "./names.js";
import {sig,pct,amount,nice,sum} from "./fmt.js";
import {listing} from "./join.js";
import {g,A,NK,K,ALL,AREA,KINDS,TECH,TI,REQ,may} from "./state.js";
const {POT,CREW}=E,year=t=>1850+10*t,plant=n=>({id:"k"+K[n],k:"n",v:K[n],n}),way=(k,v)=>({id:k+v,k,v});
export const TABS=[["homes","Boliger"],["work","Arbejde"],["travel","Rejser"],["land","Jord"],["power","Strøm"],["ptx","Power-to-X"],["plasma","Plasma"],["research","Forskning"],["people","Mennesker"]],TABKEYS=TABS.map(x=>x[0]);
// the shelves in the game by the clock: the library has its own window there, and crews find their way by themselves
const LIVE=[["people","Byer"],...TABS.slice(0,7)];export const tabs=()=>g.join?LIVE:TABS;
const ours=a=>!g.join||!!g.join[a],LANDS=()=>g.join?ALL.filter(ours):ALL;
const SETS={homes:["h","i"],work:["w"],travel:["r"],land:["f"]};
const SHELF={homes:["solheat","geo"],land:["biogas","forest","wet","char"],ptx:["electro","soec","efuel","ammonia","h2st","capture","dac"],plasma:["split","pyro","arc"]};
const POWER=[["windmill","watermill","coal","turbine","oilst","wind","gasst","woodst","abroad","sea","sun","nuclear","battery"],["coal","oilst","wind","gasst","woodst","turbine","abroad","nuclear","windmill","watermill","sea","sun","battery"],["wind","sea","sun","battery","abroad","nuclear","gasst","woodst","coal","oilst","turbine","windmill","watermill"]];
export const LINK={id:"link",k:"link",v:0},CREWS={id:"crew",k:"crew",v:0},JOIN={id:"join",k:"join",v:0},WHO=v=>({id:"t"+v,k:"who",v});
const NAMES={h:W.HEAT,w:W.WORK,r:W.TRAVEL,i:W.INSUL.map((x,i)=>i?`Isolering, ${$D(x.toLowerCase())}`:"Som bygget"),f:W.FARM,d:W.GROW};
const PERSON={treasurer:"Kasserer",engineer:"Ingeniør",forester:"Skovfoged"};                        // the three as names, each a whole word for the translations
export const nameOf=p=>p.k==="u"?g.city.types[p.v].name:p.k==="n"?W.PLANT[KINDS[p.v]][0]:p.k==="link"?"Kabler mellem byer":p.k==="crew"?"Bygfolk":p.k==="join"?"Invitér en by":p.k==="who"?p.v==="you"?"Du":PERSON[p.v]||p.v.replace(/^./,c=>c.toUpperCase()):p.k==="pio"?`Pioner: ${$D(W.TECHS[TECH[p.v][0]])}`:NAMES[p.k][p.v];
export const techOf=p=>W.TECHS[TECH[p.v][0]];                                     // the technology of a pioneer piece, without the word "Pioneer" before it
export const wants=p=>p.k==="n"?E.PNEED[p.v]:p.k==="link"?[TI.power]:["pio","crew","d","join","who","u"].includes(p.k)?[]:REQ[p.k][p.v];
// the first decade in which everybody knows what a piece needs
const common=p=>{const l=wants(p);return l.length?Math.max(...l.map(i=>TECH[i][2])):0};
export const known=p=>wants(p).every(i=>g.last.known[i])||p.k==="n"&&ALL.some(a=>E.standing(g.S,p.v,a,g.S.t)>1e-9);
export const lifted=(id,home,shut=false)=>({...parse(id),home,shut});
export const parse=id=>id==="link"?LINK:id==="crew"?CREWS:id==="join"?JOIN:/^t[a-z]/.test(id)?WHO(id.slice(1)):/^k\d/.test(id)?plant(KINDS[+id.slice(1)]):/^p\d/.test(id)?{id,k:"pio",v:+id.slice(1)}:way(id[0],+id.slice(1));
// the picture of a technology is that of a piece which it opens
const SIGN={steam:"w1",coal:"h1",oil:"h2",gas:"h3",power:"w2",wind:"k7",cable:"k20",nuclear:"k19",hvdc:"k20",sun:"k9",sea:"k8",battery:"k11",net:"h5",hp:"h4",ins1:"i1",ins2:"i2",geo:"k22",solheat:"k21",ins3:"i3",rail:"r1",etrain:"r3",cars:"r2",ecar:"r4",ework:"w6",elorry:"r5",biogas:"k10",acid:"f2",wet:"k25",feed:"f3",char:"k24",electro:"k12",ammonia:"k14",ccs:"k15",h2st:"k17",efuel:"k13",dac:"k16",soec:"k23",arc:"k26",pyro:"k27",split:"k28"};
export const sign=i=>parse(SIGN[TECH[i][0]]);
// The cards of a tab: what can be used now, the newest first, and after it what comes later {…piece, from: the year in which everybody has it}
export function cards(tab){
  const t=g.S.t,all=[];
  if(tab==="research")return E.pioneers(g.S,t).map(v=>({id:"p"+v,k:"pio",v}));
  if(tab==="people")return[...(g.join?[...g.join].every(Boolean)?[]:[JOIN]:[CREWS]),...(g.city?g.city.types.map((_,i)=>way("u",i)):[]),...[1,2,3,0].filter(v=>v!==3||LANDS().some(a=>g.S.clock[a]<=year(t)-.1)).map(v=>way("d",v))];
  for(const k of SETS[tab]||[])for(const v of k==="h"?[4,8,6,7,5,3,2,1,0]:REQ[k].map((_,v)=>v))if(k!=="i"||v>Math.min(...g.S.i))all.push(way(k,v));
  for(const n of tab==="power"?POWER[t<5?0:t<12?1:2]:SHELF[tab]||[])if(ALL.some(a=>E.unitOf(K[n],a,t)>0&&(POT[a][n]===undefined||POT[a][n]>0)))all.push(plant(n));
  if(tab==="power")all.splice(5,0,LINK);
  const on=all.filter(known),off=all.filter(p=>!known(p)&&common(p)<E.N).map(p=>({...p,from:year(common(p))})).sort((x,y)=>x.from-y.from),turn=p=>p.k==="n"||p.k==="link"?0:p.k==="i"?-.5:-1-common(p);          // the newest first, insulation after the ways to heat
  return[...(SETS[tab]?on.slice().sort((x,y)=>turn(x)-turn(y)):on),...off];
}

// ---------- how much one piece is
// About a tenth of what the country uses of that kind, in round numbers. A help of the page, no rule: the amount can be changed with "Size" and afterwards.
const PART={sea:2,wind:.5,sun:.5,forest:.5,abroad:.5,solheat:.5,electro:.5,soec:.5,wet:2,split:.5};
const step=k=>{const t=g.S.t,U=(k===K.abroad?ALL.filter(a=>may(k,a)):ALL).map(a=>E.unitOf(k,a,t)).filter(x=>x>0);return U.length?k===K.nuclear?Math.max(Math.min(...U),.2):Math.max(Math.min(...U),nice(sum(U))*(PART[KINDS[k]]||1)):0};
export const dose=(k,size=1)=>step(k)*size;
const planned=(k,a)=>Math.max(0,g.P.n[k*A+a])*E.unitOf(k,a,g.S.t),stock=p=>Math.abs(g.P.n[p.v*A+p.home])*E.unitOf(p.v,p.home,g.S.t);
// room for more of a kind in an area: its potential, and for the capture plants the CO2 of the chimneys there
export function room(k,a){
  const n=KINDS[k],t=g.S.t;let lim=POT[a][n];if(k===K.capture)lim=G.plant.capture.rate[t]*g.last.area[a].stack/8.76e-3;else if(n==="windmill"||lim===undefined)return 1e9;
  return Math.max(0,lim-E.standing(g.S,k,a,t)-planned(k,a));
}
const lack=a=>{const q=g.last.area[a].need;return g.R.w[a]===0?Math.max(0,Math.min(q.work,E.MILL*E.PEOPLE[a][g.S.t])-q.mill):0};           // work that mills could do in a town and do not
// what a drop on area a adds, in the unit of the kind; 0 = it cannot stand there; all = the amount that comes from another town
export function drop(k,a,size=1,all){
  const u=E.unitOf(k,a,g.S.t);if(!ours(a)||!(u>0)||!may(k,a)||(k===K.solheat||k===K.geo)&&g.P.h[a]<5||k===K.geo&&!G.areas[a].geo)return 0;
  let x=all??dose(k,size);if(all===undefined&&k===K.windmill&&lack(a)>1e-9)x=Math.max(x,lack(a)/G.plant.windmill.flh*1000*2.002);
  return Math.min(Math.max(1,all===undefined?Math.ceil(x/u-1e-6):Math.round(x/u)),Math.floor(room(k,a)/u+1e-6),4000-Math.max(0,g.P.n[k*A+a]))*u;
}
const wide=(k,size)=>{let c=0;for(const a of ALL)c+=drop(k,a,1e6)>0?room(k,a):0;return Math.min(c,5*dose(k,size))};                      // a drop on the whole country: five pieces
// ---------- where it can stand
const crews=a=>g.P.crew?g.P.crew[a]:1,ties=a=>G.links.map((l,i)=>[l,i]).filter(([l])=>l[0]===a||l[1]===a);
export function can(p,a,size=1){
  if(p.k==="u")return !!g.city&&!g.city.reason(a,p.v);if(p.k==="join")return!!g.guest&&!g.guest(a);if(p.k==="who")return!!g.walk&&!g.walk(p.v,a);if(!ours(a))return false;
  if(p.home!==undefined&&(a===p.home||p.shut||p.k==="link"))return false;if(p.home!==undefined&&p.k==="n")return drop(p.v,a,1,stock(p))>0;
  if(p.k==="n")return drop(p.v,a,size)>0;
  if(p.k==="link")return g.last.known[TI.power]&&ties(a).some(([l,i])=>!g.P.link[i]&&ours(l[0])&&ours(l[1]));
  if(p.k==="crew")return a!==p.src&&crews(a)<CREW.length-1;
  if(p.k==="pio")return g.P.pio!==p.v;
  return known(p)&&g.P[p.k][a]!==p.v&&!(p.k==="i"&&p.v<=g.S.i[a]);
}
export const canAll=(p,size=1)=>p.home!==undefined?true:p.k==="crew"||p.k==="join"||p.k==="who"||p.k==="u"?false:p.k==="pio"?g.P.pio!==p.v:p.k==="n"?wide(p.v,size)>1e-9:ALL.some(a=>can(p,a,size));
const grid=a=>g.last.grid.find(x=>x.L.includes(a)),dark=x=>x&&x.miss>x.need*5e-4,STATION=new Set(["coal","oilst","gasst","woodst","h2st","nuclear"].map(n=>K[n])),MAKES=new Set([...STATION,...["wind","sea","sun","turbine","abroad"].map(n=>K[n])]),heated=a=>g.P.h[a]>=5;
// how well a plant stands in an area, larger is better
function worth(k,a){
  const n=KINDS[k],x=grid(a);if(MAKES.has(k)&&g.last.grid.some(dark))return dark(x)?2:n==="wind"?G.areas[a].wind/2:.5;
  if(n==="wind")return G.areas[a].wind;if(n==="sea")return G.areas[a].seaf;if(STATION.has(k))return heated(a)?1:.4;
  if(n==="electro")return(heated(a)?.5:.2)+(x&&x.cur>x.need*1e-3?.4:0);if(n==="soec"||n==="battery"||n==="split")return x&&x.cur>x.need*1e-3?1:.6;
  if(n==="efuel"||n==="ammonia")return x&&x.h2>0?1:.6;if(n==="capture")return g.last.area[a].stack;if(n==="windmill")return lack(a)>1e-9?1:.4;if(n==="dac")return 1;if(n==="pyro")return .05+E.standing(g.S,K.biogas,a,g.S.t)+planned(K.biogas,a);
  if(n==="solheat"||n==="geo")return g.last.area[a].need.useful||1;return Math.min(room(k,a),1e6);
}
// for each area 0.25 (it can stand there) to 1 (best place), below zero: not possible
export function levels(p,size=1){const l=spots(p,size);if(p.home!==undefined)l[p.home]=.25;return l}                                      // back where it came from is always possible
function spots(p,size){
  const ok=ALL.map(a=>can(p,a,size));if(p.k==="who")return ok.map((x,a)=>x?g.calls&&g.calls(a)?1:.35:-1);if(p.k!=="n"){if(p.k!=="crew")return ok.map(x=>x?.6:-1);const w=new Set(busy());return ok.map((x,a)=>x?w.has(a)?1-.25*crews(a):.25:-1)}
  const v=ALL.map(a=>ok[a]?worth(p.v,a):0),l=v.filter((x,a)=>ok[a]),lo=Math.min(...l),hi=Math.max(...l);return v.map((x,a)=>ok[a]?hi-lo>1e-9*hi?.25+.75*(x-lo)/(hi-lo):.7:-1);
}
// ---------- one line that says why this place is good or bad for it
const x0=a=>{const x=grid(a);return!!x&&x.cur>x.need*1e-3};                       // power is left over in the grid of this town
const count1=x=>(+(x*1e6).toPrecision(2)).toLocaleString("en-US"),more=x=>{const p=Math.round(100*(x-1));return p>0?`${$D(p)}% mere strøm her end Danmarks gennemsnit`:p<0?`${$D(-p)}% mindre strøm her end Danmarks gennemsnit`:"lige så meget strøm her som Danmarks gennemsnit"};
export function why(p,a){
  if(p.k==="u")return g.city.reason(a,p.v)||g.city.types[p.v].does;if(p.k==="who")return g.walk(p.v,a);if(p.k==="join")return g.guest(a)||`${$D(count1(E.PEOPLE[a][g.S.t]))} mennesker bor her.`;if(!ours(a))return"Denne by har ikke sluttet sig til endnu.";
  if(p.home!==undefined){if(a===p.home)return p.shut?"Det lukker her.":"Det står her.";if(p.shut)return"Det kan kun forblive åbent, hvor det står.";if(p.k==="link")return"Kabler forbinder to byer. De kan tages af planen."}
  if(p.k==="crew"){const n=crews(a);return n>=CREW.length-1?"Tre hold er det meste, en by kan bruge.":!busy().includes(a)?"Intet nyt er planlagt her.":["1 hold gør det nye her færdigt på de ti år.","2 hold gør det nye her færdigt på halvdelen af de ti år.","3 hold gør det nye her færdigt på en tredjedel af de ti år."][n]}
  if(p.k==="link"){const t=ties(a).filter(([l,i])=>!g.P.link[i]&&ours(l[0])&&ours(l[1]));return t.length?`Til ${$D(listing(t.map(([l])=>AREA[l[0]===a?l[1]:l[0]])))}: ${$D(sum(t.map(([l])=>l[2])))} km.`:"Alle dens kabler er der."}
  if(p.k!=="n")return p.k==="i"&&p.v<=g.S.i[a]?"Boligerne her har det allerede.":p.k!=="pio"&&g.P[p.k][a]===p.v?"Sådan er det allerede her.":"";
  const k=p.v,n=KINDS[k],x=G.areas[a],r=room(k,a),R=g.last.area[a];
  if(n==="sea"&&!(POT[a].sea>0))return"Intet åbent vand her.";if(n==="geo"&&!x.geo)return"Ingen varm bjergart er kendt nedenunder.";if((n==="solheat"||n==="geo")&&!heated(a))return"Boligerne her har intet varmenet.";
  if(k===K.abroad&&!(POT[a].abroad>0))return"Intet naboland over vandet eller grænsen.";if(k===K.capture&&!(R.stack>1e-6))return"Ingen skorstene her, der afgiver CO₂.";if(!may(k,a))return"Endnu ikke muligt her.";
  if(POT[a][n]!==undefined&&n!=="windmill"&&drop(k,a)<=0)return n==="watermill"||n==="turbine"?"Vandløbene her bærer ikke mere.":"Ingen plads tilbage her.";
  if(MAKES.has(k)&&dark(grid(a)))return"Der mangler strøm her.";
  if(n==="wind"||n==="sea")return`De giver ${$D(more(n==="wind"?x.wind:x.seaf))}.`;if(STATION.has(k)||n==="electro")return heated(a)?"Overskudsvarmen varmer boliger her.":"Intet varmenet her: overskudsvarmen går tabt.";
  if(k===K.capture)return`Skorstenene her afgiver ${$D(sig(R.stack,2))} Mt CO₂ om året.`;if(n==="windmill")return lack(a)>1e-9?"Byen har mere arbejde, end dens møller kan klare.":"Møller arbejder kun for deres egen by.";
  if(n==="arc"){const q=sum(g.last.area.map(r=>r.need.nitro));return q<.05?"Markerne har endnu ikke brug for købt kvælstof.":`Danmarks marker tager ${$D(sig(q,2))} tusind ton kvælstof om året. 100 MW laver ${$D(sig(.1*G.plant.arc.flh/G.plant.arc.kwh[g.S.t],2))}.`}
  if(n==="pyro"){const q=sum(ALL.map(b=>E.standing(g.S,K.biogas,b,g.S.t)+planned(K.biogas,b)))*8760/G.plant.pyro.flh;return q<1e-9?"Det lever af biogas, og der er endnu intet biogasanlæg.":`Danmarks biogas rækker til ${$D(amount(k,q))}.`}
  if(n==="split")return sum(ALL.map(b=>E.standing(g.S,K.efuel,b,g.S.t)+planned(K.efuel,b)))<1e-9?"Ingen aftager dets CO endnu. Det har brug for et e-brændstofanlæg.":x0(a)?"Her er der strøm, som ingen andre har brug for.":"Det venter på timer med for meget vind og sol.";
  return POT[a][n]!==undefined?`Der er plads til ${$D(amount(k,r))}.`:"";
}
// ---------- the drop: changes the plan P. a = area, -1 = all of Denmark
export function put(P,p,a,size=1){
  if(p.home!==undefined)return carry(P,p,a);if(p.k==="pio")P.pio=p.v;else if(p.k==="link"){for(const[,i]of a<0?G.links.map((l,i)=>[l,i]):ties(a))P.link[i]=1}
  else if(p.k==="crew"){const c=P.crew=P.crew||new Uint8Array(A).fill(1);const from=p.src??source(a);if(from>=0&&c[from]>0&&c[a]<CREW.length-1){c[from]--;c[a]++}if(c.every(x=>x===1))delete P.crew}
  else if(p.k==="n"){
    const k=p.v,t=g.S.t;if(a>=0){const n=Math.round(drop(k,a,size)/E.unitOf(k,a,t));P.n[k*A+a]=P.n[k*A+a]<0?0:P.n[k*A+a]+n;return P}
    for(const b of LANDS())if(P.n[k*A+b]<0)P.n[k*A+b]=0;const w=L.weights(g.S,P,k),free=ALL.map(b=>drop(k,b,1e6)>0?room(k,b):0),x=wide(k,size);let left=x;                                                             // first by the weight of the areas, as far as there is room, then where room is left
    for(let turn=0;turn<4&&left>1e-9;turn++){const ok=ALL.filter(b=>free[b]>1e-9&&(w[b]>0||turn>2)),c=sum(ok.map(b=>turn>2?free[b]:w[b]));if(!c)continue;const was=ok.map(b=>P.n[k*A+b]),W1=ALL.map(b=>ok.includes(b)?Math.min(free[b],left*(turn>2?free[b]:w[b])/c):0),s1=sum(W1);L.add(P,k,ok,s1,t,W1);ok.forEach((b,i)=>{const d=(P.n[k*A+b]-was[i])*E.unitOf(k,b,t);free[b]-=d;left-=d})}
  }else for(const b of a<0?LANDS():[a])if(a>=0||known(p)&&!(p.k==="i"&&p.v<g.S.i[b]))P[p.k][b]=p.v;
  return P;
}
// a planned piece goes from its town to area a, as much of it as there is room for, or off the plan (a = -1)
function carry(P,p,a){
  if(a<0||p.k!=="n"){takeBack(P,p.id,p.home,p.shut);if(a>=0)P[p.k][a]=p.v;return P}
  const k=p.v,t=g.S.t,all=stock(p),x=drop(k,a,1,all),to=k*A+a;P.n[to]=Math.max(0,P.n[to])+Math.round(x/E.unitOf(k,a,t));P.n[k*A+p.home]=Math.max(0,Math.round((all-x)/E.unitOf(k,p.home,t)));return P;
}
export const say=(p,a,size=1)=>p.k!=="n"?"":amount(p.v,p.home!==undefined?a<0||a===p.home?stock(p):drop(p.v,a,1,stock(p)):a<0?wide(p.v,size):drop(p.v,a,size));

// ---------- what is planned: compared with a decade in which nothing is changed
const quiet=()=>E.plan(g.S);
// new things that builders make in an area: another way to heat, work, travel or farm, insulation, new plants
export function busy(P=g.P){const S=g.S,o=[];for(const a of ALL){let c=["h","w","r","i","f"].some(k=>P[k][a]!==S[k][a]);for(let k=0;k<NK&&!c;k++)c=P.n[k*A+a]>0;if(c)o.push(a)}return o}
// where a crew for town a comes from when nobody says it: from a town where the builders have nothing new to make, the nearest first
export function source(a){const l=[...new Set(idle())].filter(x=>x!==a);if(!l.length)return-1;const d=b=>G.links.some(x=>x.includes(a)&&x.includes(b))?0:1;return l.sort((x,y)=>d(x)-d(y))[0]}
export const idle=(P=g.P)=>{const b=new Set(busy(P)),o=[];for(const a of ALL)if(!b.has(a))for(let i=0;i<(P.crew?P.crew[a]:1);i++)o.push(a);return o};
const ICON={h:"homes",w:"work",r:"travel",i:"walls",f:"land",d:"grow"},GROUP=n=>["forest","wet","char","biogas"].includes(n)?"land":["solheat","geo"].includes(n)?"homes":["electro","soec","efuel","ammonia","h2st","capture","dac"].includes(n)?"ptx":["arc","pyro","split"].includes(n)?"plasma":"power";
export const iconOf=p=>p.k==="n"?GROUP(KINDS[p.v]):p.k==="link"?"power":p.k==="pio"?"research":p.k==="crew"?"crew":ICON[p.k];
// the list of a plan: [{piece, areas, gw (below zero: closes)}], for one town or for all
export function list(at=-1,P=g.P,Q=quiet()){
  const o=[],t=g.S.t,L1=at<0?ALL:[at];if(at<0&&P.pio>=0)o.push({p:{id:"p"+P.pio,k:"pio",v:P.pio},areas:[]});
  for(const k of["h","i","w","r","f","d"]){const c=new Map;for(const a of L1)if(P[k][a]!==Q[k][a]){const v=P[k][a];if(!c.has(v))c.set(v,[]);c.get(v).push(a)}for(const[v,areas]of c)o.push({p:way(k,v),areas})}
  {const l=[...P.link].map((x,i)=>x-Q.link[i]&&(at<0||G.links[i][0]===at||G.links[i][1]===at)?i+1:0).filter(Boolean).map(i=>i-1);if(l.length)o.push({p:LINK,areas:[],links:l,off:P.link[l[0]]<Q.link[l[0]]})}
  for(let k=0;k<NK;k++)for(const sign of[1,-1]){const areas=L1.filter(a=>P.n[k*A+a]*sign>0);if(areas.length)o.push({p:plant(KINDS[k]),areas,gw:sum(areas.map(a=>P.n[k*A+a]*E.unitOf(k,a,t)))})}
  if(P.crew){const l=L1.filter(a=>P.crew[a]!==1);if(l.length)o.push({p:CREWS,areas:l.filter(a=>P.crew[a]>1),from:l.filter(a=>P.crew[a]<1)})}
  return o;
}
// take one line of the list back
export function takeBack(P,id,at=-1,shut=false){
  const p=parse(id),Q=quiet(),L1=at<0?ALL:[at];
  if(p.k==="pio")P.pio=-1;else if(p.k==="crew")delete P.crew;else if(p.k==="link")G.links.forEach((l,i)=>{if(at<0||l[0]===at||l[1]===at)P.link[i]=Q.link[i]});
  else if(p.k==="n"){for(const a of L1)if(shut?P.n[p.v*A+a]<0:P.n[p.v*A+a]>0)P.n[p.v*A+a]=0}else for(const a of L1)if(P[p.k][a]===p.v)P[p.k][a]=Q[p.k][a];
  return P;
}
export const count=P=>list(-1,P).length;
/* made by a program from /assets/js/game/pieces.js, sha256 0c834cc2329fb8fe */
