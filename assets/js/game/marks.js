// Landmarks of the game by the clock: things that a Denmark can do once and be proud of. They are a rule of the page and change no number of the engine. A landmark is worth three points, and as long as
// there are fewer than twenty crews it brings one more. It belongs to the player when the three agents, who play the same game with the same start, are not there earlier.
// From the age of electricity on they need all 13 towns in the network.
import * as E from "./engine.js";
import {K,ALL} from "./policy.js";
import {far} from "./live.js";
const {A}=E,all=(x,f)=>x.joined.every((j,a)=>j&&f(a)),many=(x,f)=>ALL.filter(a=>x.joined[a]&&f(a)).length;
export const POINTS=3,FOREST=.05*43038;                                      // km2: a twentieth of Denmark
// key, picture, name, what it takes, the test. The tests with R look at the results of ten years, the others at what stands today
export const MARKS=[
  ["rail","r1","Iron roads","Trains run in nine of your towns.",x=>many(x,a=>x.r[a]>=1)>=9],
  ["one","crew","One Denmark","All 13 towns have joined.",x=>all(x,()=>true)],
  ["light","w2","Light for all","No town lacks power, in ten whole years.",x=>x.R&&all(x,a=>x.R.area[a].need.light>1e-9&&x.R.area[a].cover.light>.995)],
  ["grid","link","One grid","Cables join all 13 towns.",x=>all(x,()=>true)&&x.link.every(Boolean)],
  ["warm","h8","Warm without a stove","Heat pumps or district heating in ten towns.",x=>many(x,()=>true)===A&&many(x,a=>x.h[a]>=4)>=10],
  ["walls","i2","Good walls","The second step of insulation in all 13 towns.",x=>all(x,a=>x.i[a]>=2)],
  ["sea","k8","Out to sea","The first wind turbines at sea.",x=>x.sea>1e-9],
  ["half","k7","Half from the wind","The wind gives half of the power of ten years.",x=>x.R&&many(x,()=>true)===A&&x.R.el>0&&(x.R.power.wind+x.R.power.sea)/x.R.el>=.5],
  ["cars","r4","Quiet roads","All cars of all 13 towns are electric.",x=>all(x,a=>x.r[a]>=4)],
  ["forest","k18","A new forest","New forest on a twentieth of Denmark.",x=>x.forest>=FOREST],
  ["coal","h0","Coal stays in the ground","Ten years without coal, after 1900.",x=>x.R&&x.R.t>=5&&many(x,()=>true)===A&&x.R.fuel.coal<.05],
  ["fuel","k13","Green ships","E-fuel and ammonia carry a quarter of the ships, planes and machines.",x=>x.R&&(x.R.fuel.efuel+x.R.fuel.ammonia*5.1667)>=.25*x.R.area.reduce((c,a)=>c+a.need.ships,0)&&x.R.fuel.efuel+x.R.fuel.ammonia>0],
  ["store","k15","Back into the ground","A million tonnes of CO₂ a year stored.",x=>x.R&&-x.R.co2.stored>=1],
  ["zero","k25","Nothing left over","No more goes out than forests, soils and stores take in.",x=>x.R&&x.R.co2.net<=1e-9]];
export const KEYS=MARKS.map(x=>x[0]);
// what the tests look at. S: the state after the last ten years; more: what has been finished since, {h, r, i, link, n(k, a)}; joined: the towns of the network; R: the results of ten years, only at their end
export function facts(S,joined,more=null,R=null){
  const t=Math.min(S.t,E.N-1),n=more?more.n:()=>0,sum=k=>ALL.reduce((c,a)=>c+(joined[a]?E.standing(S,k,a,t)+n(k,a):0),0);
  return{joined:[...joined],h:more?more.h:S.h,r:more?more.r:S.r,i:more?more.i:S.i,link:more?more.link:S.link,sea:sum(K.sea),forest:sum(K.forest),R};
}
// how far a landmark is: [what there is, what it takes, the unit: towns, cables, % or a unit of the numbers]
const n=(x,f)=>[many(x,f),A,"towns"],SHIPS=x=>x.R?(x.R.fuel.efuel+x.R.fuel.ammonia*5.1667)/Math.max(1e-9,x.R.area.reduce((c,a)=>c+a.need.ships,0)):0;
export const PART={rail:x=>[many(x,a=>x.r[a]>=1),9,"towns"],one:x=>n(x,()=>true),light:x=>n(x,a=>x.R&&x.R.area[a].need.light>1e-9&&x.R.area[a].cover.light>.995),grid:x=>[x.link.filter(Boolean).length,x.link.length,"cables"],warm:x=>[many(x,a=>x.h[a]>=4),10,"towns"],walls:x=>n(x,a=>x.i[a]>=2),
  sea:x=>[x.sea,0,"GW"],half:x=>[x.R&&x.R.el>0?100*(x.R.power.wind+x.R.power.sea)/x.R.el:0,50,"%"],cars:x=>n(x,a=>x.r[a]>=4),forest:x=>[x.forest,FOREST,"km²"],coal:x=>[x.R?x.R.fuel.coal:0,0,"TWh of coal a year"],fuel:x=>[100*SHIPS(x),25,"%"],store:x=>[x.R?Math.max(0,-x.R.co2.stored):0,1,"Mt a year"],zero:x=>[x.R?x.R.co2.net:0,0,"Mt a year left"]};
export const reached=(x,have={})=>MARKS.filter(m=>have[m[0]]===undefined&&m[4](x)).map(m=>m[0]);
// what stood already when a game began in a later year: nobody wins that
export const old=(S,joined)=>S.t?reached(facts(S,joined,null,S.last)):[];
// the year in which the real Denmark has them, at the end of the ten years in which it happens
export function real(states){const o={},joined=new Uint8Array(A).fill(1);for(const s of states)for(const k of reached(facts(s,joined,null,s.last),o))o[k]=1850+10*s.t;return o}
// beside which town the next landmark stands: first the home town, then the nearest one of the network that has none; no town gets a second before all have one. spots: {key: town} of those that stand
export function spot(spots,joined,home){const n=new Array(A).fill(0);for(const k in spots)n[spots[k]]++;let b=home;for(const a of[...ALL].sort((x,y)=>far(home,x)-far(home,y)))if(joined[a]&&n[a]<n[b])b=a;return b}
// points of a game: a star is one, a landmark three. A landmark counts for everyone who is there first or in the same year
export const points=(stars,mine,others)=>stars+POINTS*KEYS.filter(k=>mine[k]!==undefined&&mine[k]>0&&others.every(o=>o[k]===undefined||mine[k]<=o[k]+1e-9)).length;
