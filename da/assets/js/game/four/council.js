// Four companies on one Denmark: the council. Every ten years the clock stops. Each company takes one plan for the next ten years from five that lie on the table, whoever has the fewest points first; six times
// the council also votes about a law, and at the end of each of the five ages it gives five crowns. Landmarks belong to the company that is there first. All of this is a rule of the game, not a fact.
import * as E from "../engine.js";
import {G} from "../data.js";
import {RULE,AGES,NC,WHO} from "../../../../../assets/js/game/four/rules.js";
import * as M from "./market.js";
import * as CX from "./chest.js";
const {A,KINDS}=E,{K,clamp,sum}=M,CO=[0,1,2,3],ALL=[...Array(A).keys()];
// ---------- plans for ten years: key, first and last year in which it lies on the table, how much each character likes it (engineer, treasurer, forester)
export const PLANS=[["fast",1850,2050,[1.2,1,1]],["crew",1850,2050,[1.1,1,1.1]],["cheap",1880,2050,[1.4,.9,1]],["fuel",1890,2030,[1,1.3,.5]],["loan",1850,2050,[1,1,1]],["price",1850,2050,[.8,1.3,1]],["school",1850,2020,[1.5,.7,1.1]],
  ["warm",1850,2050,[.9,1.1,1.3]],["town",1850,1980,[1,1.1,1]],["loyal",1870,2050,[.9,1.2,1.1]],["build",1850,2050,[1,.9,1.2]],["trade",1890,2050,[1.1,1.3,.9]],["guard",1890,2050,[1,.8,1]]];
export const DEAL={fast:.8,cheap:.85,fuel:.8,loan:2,price:.25,school:.67,warm:.5,town:.4,loyal:.5,build:.5,trade:1.08,guard:.5};      // by how much
const roll=(seed,n)=>{let x=(seed*7919+n*104729+17)%2147483647;x=x*48271%2147483647;x=x*48271%2147483647;return x/2147483647};
// the five plans of a turn: by the seed of the game, never one that lay there ten years before, if there are enough others
export function table(Z){const y=1850+10*Z.S.t,was=Z.deal?Z.deal.cards:[],L=PLANS.filter(p=>y>=p[1]&&y<p[2]).map((p,i)=>[roll(Z.seed,Z.S.t*31+i)+(was.includes(p[0])?.6:0),p[0]]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1]);return L}
export const points=p=>p.points;
export const turns=Z=>[...CO].sort((a,b)=>Z.co[a].points-Z.co[b].points||(Z.co[a].acc?.homes||0)-(Z.co[b].acc?.homes||0)||a-b);
export function open(Z){Z.deal={y:1850+10*Z.S.t,cards:table(Z),order:turns(Z),taken:{},law:null};for(const p of Z.co)p.deal=null;return Z.deal}
export function take(Z,c,key){const d=Z.deal;if(!d||d.taken[key]!==undefined||!d.cards.includes(key)||Z.co[c].deal)return false;d.taken[key]=c;Z.co[c].deal=key;return true}
export const next=Z=>{const d=Z.deal;if(!d)return-1;const c=d.order.find(c=>!Z.co[c].deal);return c===undefined?-1:c};
// what a computer company takes: what its character likes, and what it needs just now
export function wish(L,c,rnd=L.rnd){
  const Z=L.Z,p=Z.co[c],x=p.acc,who=Math.max(0,WHO.indexOf(p.who)-1),y=Z.deal.y,need={fast:1,crew:1.05,cheap:y>1900?1.1:.7,fuel:x&&x.fuel<-.15*x.size?1.3:.3,loan:p.money<0?1.2:.6,price:x&&x.homes<.25?1.2:.95,school:.9,warm:L.leads(c).length*.25,town:L.count(c)<RULE.towns[Math.min(6,Z.age0||0)]?1:.6,loyal:x&&x.homes>.27?1.15:.7,build:L.leads(c).length*.22,trade:x&&x.power>.3*x.size?1.25:.4,guard:x&&x.sure<x.need?1:.4};
  let b=null,v=-1;for(const k of Z.deal.cards){if(Z.deal.taken[k]!==undefined)continue;const q=PLANS.find(z=>z[0]===k),s=Math.min(1.5,need[k])*(p.who==="you"?1:q[3][who])*(.85+.3*rnd());if(s>v){v=s;b=k}}return b;
}
// ---------- laws: the same six matters as in One Denmark. Every company votes with its homes, homes without a company follow the mood of the time
export const LAW={1900:"grid",1940:"pool",1960:"atom",1990:"co2",2020:"coal",2030:"green"};
export const LAWDO={grid:(Z,o)=>{Z.law.grid=o},pool:(Z,o)=>{Z.law.pool=o},atom:(Z,o)=>{Z.law.atom=o?1:-1},co2:(Z,o)=>{Z.law.tax=[0,40,80][o]},coal:(Z,o)=>{Z.law.coal=o?1850+10*Z.S.t+10:0},green:(Z,o)=>{Z.law.green=o?2400*3.6/41:0}};
export const OPTS={grid:2,pool:2,atom:2,co2:3,coal:2,green:2};
const LEAN={grid:.05,pool:-.1,atom:-.25,co2:-.25,coal:-.4,green:-.35};
// what a company thinks of a law, from -1 (never) to 1 (at any price): by its own purse, its stations and its fear of the warming
export function opinion(L,c,id){
  const Z=L.Z,p=Z.co[c],x=p.acc,B=L.now(),own=(...k)=>sum(k.map(n=>sum(B.C[c].subarray(K[n]*A,K[n]*A+A)))),all=(...k)=>sum(CO.map(j=>sum(k.map(n=>sum(B.C[j].subarray(K[n]*A,K[n]*A+A))))))+1e-9,cable=Object.values(Z.lines||{}).filter(q=>q===c).length,fear=clamp((L.deg-RULE.fear[0])/RULE.fear[1],0,1),w=p.who;
  const part=own("coal","oilst","gasst")/all("coal","oilst","gasst"),green=own("wind","sea","sun","nuclear")/all("wind","sea","sun","nuclear");
  return clamp((p.vote&&p.vote[id]||0)+{grid:.6*(cable/Math.max(1,Object.keys(Z.lines||{}).length)-.25)*2+(w==="engineer"?.3:0),pool:x.need>0?clamp(1-x.sure/x.need,-1,1)*.8:0,atom:w==="engineer"?.8:w==="forester"?-.6:.24-own("coal","oilst")/all("coal","oilst"),co2:(green-part)*.8+1.4*fear+(w==="forester"?.5:w==="treasurer"?-.35:.1),coal:-.2-1.6*own("coal")/all("coal")+fear*.6+(w==="forester"?.35:w==="treasurer"?-.15:0),green:(w==="forester"?.3:w==="treasurer"?-.35:-.17)+(own("electro","efuel","ammonia")>0?.4:-.1)+fear*.35}[id],-1,1);
}
export function ballot(L,id){const Z=L.Z,v=Z.co.map(p=>p.acc?p.acc.homes:.25),free=Math.max(0,1-sum(v)),mood=clamp(LEAN[id]+(roll(Z.seed,991+Z.S.t)-.5)*.6+(id==="co2"||id==="coal"||id==="green"?.5*clamp((L.deg-RULE.fear[0])/RULE.fear[1],0,1):0),-1,1);return{id,v,free,mood,think:CO.map(c=>opinion(L,c,id))}}
export const says=(id,x)=>OPTS[id]===3?(x>.35?2:x>0?1:0):x>0?1:0;
// say: the answer of each company. The answer with the most homes behind it becomes the law; for three answers the one in the middle of the votes
export function vote(L,b,say){const n=OPTS[b.id],W=new Array(n).fill(0);say.forEach((o,c)=>{W[o]+=b.v[c]});W[says(b.id,b.mood)]+=b.free;let o=0,s=0;const all=sum(W);if(n===3){for(o=0;o<3;o++){s+=W[o];if(s>=all/2)break}o=Math.min(2,o)}else o=W[1]>W[0]?1:0;LAWDO[b.id](L.Z,o);L.flag();return{o,W}}
// ---------- crowns at the end of an age: most homes, least dark, cheapest, cleanest, and the most seals of kept words (chest.js). Only companies with at least a twentieth of the homes can have the second, third and fourth
export const CROWNS=["homes","safe","cheap","clean","word"];
export function crowns(L){
  const Z=L.Z,B=L.now(),i=AGES.indexOf(Math.round(L.year)),n=RULE.crowns[Math.max(0,i)],W=Z.week&&Z.week.log[Math.round(L.year)],X=Z.co.map(p=>{const x=B.acc[p.c],a=p.age||{dark:0,bill:0,air:0,n:1};return{homes:x.homes,safe:(x.need>0?Math.min(1.6,x.sure/x.need):0)-20*a.dark/a.n-(W?RULE.safe[0]*W.dark[p.c]+RULE.safe[1]*W.short[p.c]:0),cheap:-a.bill/a.n,clean:-a.air/a.n,in:x.homes>=.05}});
  const won={};for(const k of CROWNS){let b=-1;if(k==="word")b=CX.first(Z);else for(const c of CO)if((k==="homes"||X[c].in)&&(b<0||X[c][k]>X[b][k]+1e-12))b=c;if(k==="safe"&&!X.some(x=>x.safe>0))b=-1;if(b>=0){won[k]=b;Z.co[b].points+=n;Z.co[b].crowns.push([AGES[i],k])}}
  for(const p of Z.co)p.age={dark:0,bill:0,air:0,n:0};return{year:AGES[i],n,won,X};
}
// ---------- landmarks: key, first year it can be, what it takes from one company
const led=(L,c,f)=>L.leads(c).filter(f).length,gw=(B,c,...k)=>sum(k.map(n=>sum(B.C[c].subarray(K[n]*A,K[n]*A+A))));
// each one: key, how far a company is (1 and more: reached), and how much further one order brings it
const own=(L,c)=>Object.values(L.Z.lines).filter(x=>x===c).length,is=(p,k,...v)=>p.k===k&&(!v.length||v.includes(p.v)),st=(p,...n)=>p.k==="n"&&n.includes(KINDS[p.v]),elec=[K.coal,K.oilst,K.gasst,K.woodst,K.turbine,K.wind,K.nuclear,K.sea,K.sun];
// what the works of a company make in a year, TWh of fertiliser and fuel; and whether there is any power left over in the country from which hydrogen could be made
export const makes=(B,c)=>["ammonia","efuel"].reduce((s,n)=>{const all=sum(CO.concat(4).map(d=>B.mole.has(K[n],d)));return s+(all>0?B.R.fuel[n]*B.mole.has(K[n],c)/all:0)},0);
const left=B=>sum(B.R.grid.map(g=>g.cur+g.exp+g.ez))>.2,SHIPS=2,LIFE=.5;      // landmarks of the last ages: TWh of fuel in a year; tonnes of carbon dioxide a year for each person whose home the company has
export const MARKS=[
  ["rail",(L,c,B)=>led(L,c,a=>B.n.r[a]>=1&&B.n.r[a]<4)/3,(p,L,c,B)=>is(p,"r",1,2,3)&&B.n.r[p.a]===0?1/3:0],
  ["light",(L,c,B)=>gw(B,c,"coal","oilst","gasst","woodst","turbine","wind")>0?1:0,p=>st(p,"coal","oilst","gasst","woodst","turbine","wind")?1:0],
  ["town",(L,c)=>L.leads(c).length/5,(p,L,c)=>p.k==="woo"&&L.lead[p.a]!==c&&L.share[c][p.a]>.08||p.k==="join"?.1:0],
  ["grid",(L,c)=>own(L,c)/4,p=>p.k==="link"?1/4:0],
  ["power",(L,c,B)=>B.acc[c].out,(p,L,c,B)=>p.k==="n"&&elec.includes(p.v)?.25:0],
  ["warm",(L,c,B)=>led(L,c,a=>B.n.h[a]>=4)/3,(p,L,c,B)=>p.k==="h"&&p.v>=4&&B.n.h[p.a]<4?1/3:0],
  ["walls",(L,c,B)=>led(L,c,a=>B.n.i[a]>=2)/3,(p,L,c,B)=>p.k==="i"&&B.n.i[p.a]<2?(p.v>=2?1/3:1/6):0],
  ["wind",(L,c,B)=>L.year<1950?0:gw(B,c,"wind")*2,(p,L,c,B,x)=>L.year>1950&&st(p,"wind")?x.gw*2:0],
  ["sea",(L,c,B)=>gw(B,c,"sea")>0?1:0,p=>st(p,"sea")?1:0],
  ["cars",(L,c,B)=>led(L,c,a=>B.n.r[a]>=4)/3,(p,L,c,B)=>p.k==="r"&&p.v>=4&&B.n.r[p.a]<4?1/3:0],
  ["fuel",(L,c,B)=>makes(B,c)>1e-3?1:left(B)?(gw(B,c,"efuel","ammonia")>0?.5:0)+(gw(B,c,"electro","soec","split")>0?.4:0):0,(p,L,c,B)=>!left(B)?0:st(p,"efuel","ammonia")&&!gw(B,c,"efuel","ammonia")?.5:st(p,"electro","soec","split")&&!gw(B,c,"electro","soec","split")?.4:0],
  ["store",(L,c,B)=>gw(B,c,"capture","dac")>0?-(B.R.co2.stored||0)*gw(B,c,"capture","dac")/Math.max(1e-9,sum(CO.map(x=>gw(B,x,"capture","dac")))):0,(p,L,c,B,x)=>st(p,"capture")?x.gw*8.76e-3*.6:0],
  ["forest",(L,c,B)=>gw(B,c,"forest")/(.012*43038),(p,L,c,B,x)=>st(p,"forest")?x.gw/(.012*43038):0],
  ["ships",(L,c,B)=>makes(B,c)/SHIPS,(p,L,c,B,x)=>st(p,"efuel","ammonia","electro","soec","split")?Math.max(0,x.own||0)/SHIPS:0],   // x.own: what the order lets the own works make more (minds.js, make): works without hydrogen bring nobody nearer
  ["life",(L,c,B)=>L.year>1990&&B.acc[c].homes>.05?LIFE/Math.max(LIFE,B.acc[c].air):0,()=>0],
  ["clean",(L,c,B)=>L.year>1900&&B.acc[c].co2<.02*B.acc[c].out?B.acc[c].out/2:0,()=>0]];
// the landmarks that can be reached in this world: none for storing where the ground stays closed
export const stones=()=>G.nostore?MARKS.filter(k=>k[0]!=="store"):MARKS;
// who has reached one this year: the first gets it; two in the same year share the honour, and both get the points
export function marks(L,B=L.now()){const Z=L.Z,o=[];for(const[k,f]of MARKS)if(!Z.marks[k]){const w=CO.filter(c=>f(L,c,B)>=1-1e-9);if(w.length){Z.marks[k]={y:L.year,c:w};for(const c of w)Z.co[c].points+=RULE.mark;o.push([k,w])}}return o}
/* made by a program from /assets/js/game/four/council.js, sha256 4b7a954f8638f0c7 */
