// Bad years: the last decade is played again, and this time something goes wrong. Each of the eight things has really happened (sources on the page), and they can come together: 256 years.
// The plan stays the same: the same plants, homes and trains. Only the year is different.
import * as E from "./engine.js";
import {split,decodeTurn} from "./code.js";
import {CALM} from "./worlds.js";
const {A,N}=E;
export const EVENTS=[
 {id:"calm",name:"Et vindstille år",was:"2010",says:"Vinden giver 84% af sin normale energi.",bad:{wind:CALM}},
 {id:"dark",name:"Mørke uger uden vind",was:"vinteren 1996/97",says:"I 55 kolde dage giver vind og sol tilsammen 47% af deres gennemsnit.",bad:{dark:{days:55,part:.47}}},
 {id:"cold",name:"En hård vinter",was:"1962/63",says:"Fire grader koldere i tre måneder: 10,5% mere varme i året.",bad:{heat:1.105}},
 {id:"dry",name:"En tør sommer",was:"2018",says:"Høsten er 28% mindre, og det samme er halmen.",bad:{dry:.72}},
 {id:"react",name:"Reaktorer står stille",was:"Frankrig, 2022",says:"Kernekraften laver 30% mindre.",bad:{nuclear:.7}},
 {id:"cut",name:"Kablerne til udlandet er afbrudt",was:"Estlink 2, 2024/25",says:"Der kommer ingen strøm fra nabolandene, og ingen går dertil.",bad:{alone:true}},
 {id:"fuel",name:"Dyrt brændsel",was:"2022",says:"Kul koster 3,8 gange så meget som planlagt, gas 4,9 gange, olie 1,2 gange.",bad:{fuel:{coal:3.78,gas:4.89,oil:1.17}}},
 {id:"over",name:"Byggeomkostningerne overskrides",was:"16.⁠000 projekter",says:"Reaktorer koster 120% mere end planlagt, kraftværker 16%, vind 13%, kabler 8%, sol 1%.",
  bad:{over:{nuclear:2.2,coal:1.16,oilst:1.16,gasst:1.16,woodst:1.16,h2st:1.16,wind:1.13,sea:1.13,sun:1.01,abroad:1.08,cable:1.08,turbine:1.75}}}
];
export const YEARS=1<<EVENTS.length;
const bits=m=>{let c=0;while(m){c+=m&1;m>>=1}return c};
export const mix=m=>EVENTS.reduce((o,e,i)=>m>>i&1?{...o,...e.bad}:o,{});
// What a year does to the country: the part of the power that is missing, how well the needs are covered in the worst town, the bill as a part of the budget, the greenhouse gases
export function sum(R){
  let miss=0,need=0;for(const g of R.grid){miss+=g.miss;need+=g.need}
  let low=1,what="";for(const r of R.area)for(const k in r.cover)if(r.cover[k]<low){low=r.cover[k];what=k}
  return{miss:need?miss/need:0,low,what,bill:R.ask/R.purse,cost:R.ask/10/R.pop,net:R.co2.net,holds:low>.995};
}
// S: the state before the last decade, P: its plan, T: the state after it
export const year=(S,P,T,m)=>sum(E.step(S,P,{...mix(m),built:T.built}).last);
// all 256 years of a finished game: first the normal one and each thing alone, then the mixes
export function* years(text){
  let S=null,P=null,T=null;const x=split(text);let s=E.start(x.world);for(const t of x.turns){S=s;P=decodeTurn(s,t,x.version);s=E.step(s,P)}T=s;
  if(T.t<N)throw new Error("spillet er ikke færdigt");
  const L=[...Array(YEARS).keys()].sort((a,b)=>bits(a)-bits(b)||a-b);for(const m of L)yield[m,year(S,P,T,m)];
}
/* made by a program from /assets/js/game/trials.js, sha256 f03cfabb91e04558 */
