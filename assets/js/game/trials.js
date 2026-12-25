// Bad years: the last decade is played again, and this time something goes wrong. Each of the eight things has really happened (sources on the page), and they can come together: 256 years.
// The plan stays the same: the same plants, homes and trains. Only the year is different.
import * as E from "./engine.js";
import {split,decodeTurn} from "./code.js";
import {CALM} from "./worlds.js";
const {A,N}=E;
export const EVENTS=[
 {id:"calm",name:"A calm year",was:"2010",says:"The wind gives 84% of its normal energy.",bad:{wind:CALM}},
 {id:"dark",name:"Dark weeks without wind",was:"winter of 1996/97",says:"For 55 cold days wind and sun together give 47% of their mean.",bad:{dark:{days:55,part:.47}}},
 {id:"cold",name:"A hard winter",was:"1962/63",says:"Four degrees colder for three months: 10.5% more heat in the year.",bad:{heat:1.105}},
 {id:"dry",name:"A dry summer",was:"2018",says:"The harvest is 28% smaller, and so is the straw.",bad:{dry:.72}},
 {id:"react",name:"Reactors stand still",was:"France, 2022",says:"Nuclear power makes 30% less.",bad:{nuclear:.7}},
 {id:"cut",name:"The cables abroad are cut",was:"Estlink 2, 2024/25",says:"No power comes from the neighbours, and none goes there.",bad:{alone:true}},
 {id:"fuel",name:"Dear fuel",was:"2022",says:"Coal costs 3.8 times as much as planned, gas 4.9 times, oil 1.2 times.",bad:{fuel:{coal:3.78,gas:4.89,oil:1.17}}},
 {id:"over",name:"Building costs run over",was:"16,000 projects",says:"Reactors cost 120% more than planned, stations 16%, wind 13%, cables 8%, sun 1%.",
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
  if(T.t<N)throw new Error("the game is not finished");
  const L=[...Array(YEARS).keys()].sort((a,b)=>bits(a)-bits(b)||a-b);for(const m of L)yield[m,year(S,P,T,m)];
}
