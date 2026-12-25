// A played game in numbers that a model can learn from: what the choices were in each era, and what came out.
import * as E from "./engine.js";
const {N,A}=E;
export const ERAS=[["1850 to 1899",0,5],["1900 to 1949",5,10],["1950 to 1989",10,14],["1990 to 2019",14,17],["2020 to 2049",17,20]];
export const LATE=[["2020s",17,18],["2030s",18,19],["2040s",19,20]];
export const FIELDS=["Homes","Insulation","Work","Travel","Farms","Power","Power-to-X","CO₂ taken out","Growth and money"];
const sum=v=>v.reduce((a,b)=>a+b,0),part=(R,of,test)=>{let x=0,all=0;for(let a=0;a<A;a++){const w=of(R.area[a].need);all+=w;if(test(a))x+=w}return all>1e-12?x/all:0};
const made=R=>sum(Object.entries(R.power).filter(([k])=>k!=="cur"&&k!=="miss"&&k!=="exp").map(x=>x[1])),from=(R,...k)=>{const m=made(R);return m>1e-9?sum(k.map(i=>R.power[i]))/m:0};
const stand=(s,k,t)=>sum(Array.from({length:A},(_,a)=>E.standing(s,E.KINDS.indexOf(k),a,t)));
// [id, field, name, first decade in which it can be anything but zero, value of a decade, unit, 1 = a result and not a choice: shown, but not given to the models]
export const LIST=[
 ["hp",0,"Homes on heat pumps",8,R=>part(R,q=>q.heat,a=>R.h[a]===4||R.h[a]===8),"%"],
 ["net",0,"Homes on district heating",5,R=>part(R,q=>q.heat,a=>R.h[a]>=5),"%"],
 ["hfos",0,"Homes on coal, oil or gas",0,R=>part(R,q=>q.heat,a=>[1,2,3,5,7].includes(R.h[a])),"%"],
 ["ins",1,"Heat saved by insulation",10,R=>1-sum(R.area.map(a=>a.need.useful))/sum(R.area.map(a=>a.need.heat)),"%"],
 ["motor",2,"Work done by electric motors",3,R=>part(R,q=>q.work,a=>R.w[a]>=2),"%"],
 ["clean",2,"Factory heat from power or wood",3,R=>part(R,q=>q.boil,a=>R.w[a]>=5),"%"],
 ["rail",3,"Travel with electric trains",3,R=>part(R,q=>q.travel,a=>R.r[a]>=3),"%"],
 ["ecar",3,"Travel with electric cars",14,R=>part(R,q=>q.travel,a=>R.r[a]>=4),"%"],
 ["lorry",3,"Transport with electric lorries",16,R=>part(R,q=>q.travel,a=>R.r[a]===5),"%"],
 ["farm",4,"Clean slurry, better feed, careful fields",15,R=>part(R,q=>q.heat,a=>R.farm[a]>=2)-.5*part(R,q=>q.heat,a=>R.farm[a]===2),"%"],
 ["half",4,"Half the animals",0,R=>part(R,q=>q.heat,a=>R.farm[a]===1||R.farm[a]===4),"%"],
 ["nuke",5,"Power from reactors",10,R=>from(R,"nuclear"),"%"],
 ["land",5,"Power from wind on land",4,R=>from(R,"wind"),"%"],
 ["sea",5,"Power from wind at sea",14,R=>from(R,"sea"),"%"],
 ["sun",5,"Power from the sun",12,R=>from(R,"sun"),"%"],
 ["wood",5,"Power from wood and straw",3,R=>from(R,"wood"),"%"],
 ["fire",5,"Power from coal, oil and gas",3,R=>from(R,"coal","oil","gas"),"%"],
 ["link",5,"Cables between the areas",3,(R,P,s)=>sum(Array.from(s.link))/s.link.length,"%"],
 ["abroad",5,"Cables to the neighbours, as a part of what is possible",6,(R,P,s)=>stand(s,"abroad",R.t)/sum(E.POT.map(x=>x.abroad)),"%"],
 ["warm",0,"Heat of the pipes from the sun or the ground",13,(R,P,s)=>{const q=sum(R.area.map((a,i)=>R.h[i]>=5?a.need.useful:0));return q>1e-9?Math.min(1,(stand(s,"solheat",R.t)+stand(s,"geo",R.t))*8.76/q):0},"%"],
 ["bat",5,"Batteries, as a part of the mean load",16,(R,P,s)=>R.el>1e-9?stand(s,"battery",R.t)*8.76/R.el:0,"%"],
 ["h2",6,"Hydrogen, for the power made",4,R=>{const m=made(R);return m>1e-9?sum(R.grid.map(x=>x.h2))/m:0},"%"],
 ["efuel",6,"Ships, planes and machines on e-fuels",15,R=>{const q=sum(R.area.map(a=>a.need.ships));return q>1e-9?Math.min(1,R.fuel.efuel/q):0},"%"],
 ["nh3",6,"Fertiliser and ships on green ammonia",7,R=>{const q=sum(R.area.map(a=>a.need.nitro))*17/14*5.1667/1000+.15*sum(R.area.map(a=>a.need.ships));return q>1e-9?Math.min(1,R.fuel.ammonia/q):0},"%"],
 ["h2st",6,"Power from hydrogen",15,R=>from(R,"h2"),"%"],
 ["bio",6,"Biogas, as a part of what is possible",12,R=>R.fuel.bio/(8.76*sum(E.POT.map(x=>x.biogas))),"%"],
 ["store",7,"CO₂ into the ground, for each person",14,R=>-R.co2.stored/R.pop,"t"],
 ["wet",7,"Peat soils made wet again",15,(R,P,s)=>stand(s,"wet",R.t)/sum(E.POT.map(x=>x.wet)),"%"],
 ["char",7,"Straw turned into biochar",17,(R,P,s)=>stand(s,"char",R.t)/sum(E.POT.map(x=>x.char)),"%"],
 ["trees",7,"New forest, as a part of the free land",0,(R,P,s)=>stand(s,"forest",R.t)/sum(E.POT.map(x=>x.forest)),"%"],
 ["pio",8,"Pioneer technologies",0,(R,P)=>P.pio>=0?1:0,"%"],
 ["steps",8,"Steps of growth",0,(R,P)=>sum(Array.from(P.d,(d,a)=>(d===3?1:d)*R.area[a].people))/R.pop,"step"],
 ["use",8,"Power used by each person",3,R=>R.el/R.pop,"MWh",1],
 ["spare",8,"Wind and sun power that nobody uses",4,R=>{const p=R.power,m=p.wind+p.sea+p.sun;return m>1e-9?Math.min(1,p.cur/m):0},"%",1],
 ["share",8,"Income spent on energy",0,R=>R.share,"%",1]
];
// the columns of a row: every feature in every era in which it can happen
export const columns=eras=>eras.flatMap(([era,a,b],e)=>LIST.map((f,i)=>({f:i,e,era,id:f[0],field:f[1],name:f[2],unit:f[5],from:Math.max(a,f[3]),to:b,result:!!f[6]})).filter(c=>c.from<c.to));
export const FULL=columns(ERAS),SHORT=columns(LATE);
// what came out: warming, living standard, greenhouse gases of the 2040s (Mt a year), towns, energy bill, gases since the start (Mt), energy bill since the start
export const OUT=["deg","wel","net","cities","share","sum","pay"];
// play a game and take the notes: next(s) gives the plan of the next decade, or {plan, state} when the decade is played already; s0 is where the game starts
export function record(next,s0=E.start(),cols=FULL){
  let s=s0;const row=new Float32Array(cols.length),t0=s.t;let sum10=0;
  while(s.t<N){const q=next(s),P=q.plan||q;s=q.state||E.step(s,P);const R=s.last,t=R.t,v=LIST.map(f=>t>=f[3]?f[4](R,P,s):0);cols.forEach((c,j)=>{if(t>=c.from&&t<c.to)row[j]+=v[c.f]/(c.to-Math.max(c.from,t0))})}
  for(const x of s.co2.slice(t0))sum10+=10*x;
  const r=E.result(s);return{row,s,r,out:[r.deg,r.wel,r.net,r.cities,r.share,sum10,(s.paid-s0.paid)/(s.earned-s0.earned)]};
}
// the same decade by decade: {id: [value of the 1850s, ...]}, null where a choice is not known yet
const DEC=columns(Array.from({length:N},(_,t)=>[String(1850+10*t),t,t+1]));
export function decades(next,world=0){const{row}=record(next,E.start(world),DEC),o={};DEC.forEach((c,j)=>{(o[c.id]=o[c.id]||Array(N).fill(null))[c.e]=row[j]});return o}
