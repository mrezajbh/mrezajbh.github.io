// Fifteen medals for what a player reaches in a game. They are a rule of the page, like the stars: nothing in a game depends on them, and they change no number.
// A decade counts when the player has planned it; decades played by an agent or by history win nothing. A medal for the end of a game needs a game of which at least half is the player's own.
import * as E from "./engine.js";
import {check,count,TOP} from "./goals.js";
// key, metal, name, what it takes
export const MEDALS=[
  ["decade","bronze","Gyldent årti","Alle tre rådgiveres stjerner i ét årti."],
  ["molecule","bronze","Fra mølle til molekyle","Det første e-brændstof eller ammoniak lavet med brint fra elektrolyse."],
  ["crews","bronze","Alle mand i arbejde","Send hold til andre byer, og lad ingen af dem stå ledige."],
  ["letters","bronze","Tyve breve","Spil historien fra 1850 til 2050."],
  ["swan","bronze","Køligere end svanen","Slut med mindre opvarmning end med Danmarks virkelige valg."],
  ["net","silver","Ét land, ét elnet","Kabler mellem alle 13 byer, tidligere end i det virkelige Danmark."],
  ["wind","silver","Vinden først","Halvdelen af strømmen fra vinden, tidligere end i det virkelige Danmark."],
  ["coal","silver","Kullet bliver i jorden","Et årti efter 1900, hvor der ikke brændes kul."],
  ["ten","silver","Ti gyldne årtier","Tre stjerner i ti årtier i ét spil."],
  ["world","silver","En anden verden","Spil til 2050 i en af de tretten andre verdener."],
  ["towns","gold","Forud for tiden","Alle 13 byer lever som Danmark i 2024, tidligere end det virkelige Danmark."],
  ["race","gold","Først i mål","Slut med mindre opvarmning end hver af de tre AI-agenter."],
  ["zero","gold","Intet til overs","Der går ikke mere drivhusgas ud, end skove, jorde og lagre optager."],
  ["under","gold","Under 1,5 °C","Slut med mindre end 1,5 °C opvarmning."],
  ["sixty","gold","Alle tres stjerner","Tre stjerner i hvert årti fra 1850 til 2050."]];
export const KEYS=MEDALS.map(x=>x[0]),FINAL=["letters","swan","world","race","under","sixty"];   // the second list: won at the end of a game
const NONE=.05;                                                          // TWh of coal a year, shown as 0.0
// what the medals look at, for one decade. s: the state at its end, path: the greenhouse gases of the real Denmark; hands: have crews been sent, with none left idle?
export function facts(s,path,hands=false){
  const R=s.last,p=R.power;return{stars:count(check(s,path)),wind:R.el>0?(p.wind+p.sea)/R.el:0,coal:R.fuel.coal,made:R.fuel.efuel+R.fuel.ammonia,joined:s.link.every(x=>x),today:s.clock.every(c=>c>=E.LAST-.05),net:R.co2.net,hands};
}
const HALF=x=>x.wind>=.5,JOINED=x=>x.joined,TODAY=x=>x.today;
// the decade in which something is first true in the real Denmark
export const since=(real,f)=>{const t=real.findIndex(f);return t<0?E.N:t};
export const before=real=>({net:since(real,JOINED),wind:since(real,HALF),towns:since(real,TODAY)});
// F: the facts of the decades played so far, own(t): was decade t planned by the player?, real: the facts of the real Denmark. Gives {medal: the decade in which it is won}
export function won(F,own,real){
  const o={},b=before(real);let n=0;
  F.forEach((x,t)=>{
    if(!own(t))return;const win=(k,on)=>{if(on&&o[k]===undefined)o[k]=t},gold=x.stars===TOP;if(gold)n++;
    win("decade",gold);win("ten",n===10);win("molecule",x.made>0);win("crews",x.hands);win("net",JOINED(x)&&t<b.net);win("wind",HALF(x)&&t<b.wind);win("towns",TODAY(x)&&t<b.towns);win("coal",t>=5&&x.coal<NONE);win("zero",x.net<=1e-9);
  });return o;
}
// at the end of a game. deg: the warming, real: with the real choices in the same world, rivals: the warming of the three agents (undefined while they are still playing)
export function finals({F,own,mode,world,deg,real,rivals}){
  const o={},t=E.N-1,mine=F.filter((x,t)=>own(t)).length,n0=F.findIndex((x,t)=>own(t));if(F.length<E.N||n0<0||2*mine<E.N-n0)return o;
  if(deg<real-5e-4)o.swan=t;if(deg<1.5)o.under=t;if(mode==="story"&&n0===0)o.letters=t;if(world)o.world=t;if(rivals.every(x=>x!==undefined&&deg<x))o.race=t;if(mine===E.N&&F.every(x=>x.stars===TOP))o.sixty=t;return o;
}
// ---------- the cabinet of the player stays in this browser: {medal: [decade, warming at the end or null]}
const KEY="game1-medals";
export function cabinet(){try{const o=JSON.parse(localStorage.getItem(KEY)||"{}");return Object.fromEntries(Object.entries(o).filter(([k,v])=>KEYS.includes(k)&&Array.isArray(v)))}catch(e){return{}}}
// puts what is won into the cabinet and says what is new in it
export function keep(list,deg=null){
  const c=cabinet(),fresh=Object.keys(list).filter(k=>!c[k]);if(!fresh.length)return fresh;for(const k of fresh)c[k]=[list[k],deg];try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}return fresh.sort((a,b)=>KEYS.indexOf(a)-KEYS.indexOf(b));
}
/* made by a program from /assets/js/game/medals.js, sha256 bcc09804f5677e51 */
