// Four companies on one Denmark: the short games. A short game is one of the five ages, forty years on the same map with the same rules. The computer plays the years before it for all four companies; then nobody has points yet, and the player leads.
// It has three stars: one for the first place, and one for each of two goals. The ideas of the goals come from the missions of the older game (missions.js); here they are for one company. How far a goal is, is read from the same books as everything else.
// Here also stands from which year on a world (worlds.js) differs from the real Denmark, so that nobody chooses a world that would change nothing. No page here; the words stand in say.js.
import * as E from "../engine.js";
import {WORLDS} from "../worlds.js";
import {AGES,RULE} from "../../../../../assets/js/game/four/rules.js";
import * as M from "./market.js";
import * as C from "./council.js";
const {A,KINDS}=E,{K,sum}=M,CO=[0,1,2,3],ALL=[...Array(A).keys()];
export const FROM=[1850,1890,1930,1970,2010],TILL=AGES;
// the two goals of each age
export const SHORT=[["rails","chests"],["grid","askov"],["lamps","war"],["half","walls"],["ships","clean"]];
const led=(L,c,f)=>L.leads(c).filter(f).length,gw=(B,c,...k)=>sum(k.map(n=>sum(B.C[c].subarray(K[n]*A,K[n]*A+A)))),st=(p,...n)=>p.k==="n"&&n.includes(KINDS[p.v]);
const HOT=[0,4,6,8],DRY=[0,5,6],bare=(n,a)=>HOT.includes(n.h[a])&&DRY.includes(n.w[a]);       // ways to heat and to work without coal, oil and gas
const AIR=.1;                          // tonnes of carbon dioxide a year for each person whose home a company has
// the part of the wind in the power that a company sells
export function windy(B,c){
  const out=B.acc[c].out;if(!(out>1e-6))return 0;let w=0;
  for(const P of B.P)for(const n of["wind","sea"]){let all=0,mine=0;for(const a of P.L){const s=M.site(K[n],a);for(let d=0;d<5;d++)all+=B.C[d][K[n]*A+a]*s;mine+=B.C[c][K[n]*A+a]*s}if(all>0)w+=(P.e[n]||0)*mine/all}
  return Math.min(1,w/out);
}
// n: what it takes; v: how much there is today; g: how much more one order brings (minds.js and the ideas of the foreman)
export const GOALS={
  rails:{n:4,v:(L,c,B)=>led(L,c,a=>B.n.r[a]>=1),g:(p,L,c,B)=>p.k==="r"&&p.v>=1&&B.n.r[p.a]===0?1:p.k==="join"?.2:0},
  chests:{n:5,v:(L,c)=>L.Z.has.filter(x=>x===c).length,g:p=>p.k==="land"?1:p.k==="join"?.3:0},
  grid:{n:5,v:(L,c)=>Object.values(L.Z.lines).filter(x=>x===c).length,g:p=>p.k==="link"?1:0},
  askov:{n:3,v:(L,c,B)=>ALL.filter(a=>B.C[c][K.wind*A+a]>1e-9).length,g:(p,L,c,B)=>st(p,"wind")&&!(B.C[c][K.wind*A+p.a]>1e-9)?1:0},
  lamps:{n:1,v:(L,c)=>{const x=L.Z.week.log[1970];return x&&x.dark[c]<RULE.week.lit?1:0},g:()=>0},
  war:{n:2,v:(L,c,B)=>led(L,c,a=>bare(B.n,a)),g:(p,L,c,B)=>p.k==="h"&&HOT.includes(p.v)&&!HOT.includes(B.n.h[p.a])||p.k==="w"&&DRY.includes(p.v)&&!DRY.includes(B.n.w[p.a])?.5:0},
  half:{n:.5,v:(L,c,B)=>windy(B,c),g:(p,L,c,B,x)=>st(p,"wind","sea")?x.gw*E.gives(p.v,p.a,L.t)/Math.max(1,B.acc[c].out):0},
  walls:{n:4,v:(L,c,B)=>led(L,c,a=>B.n.i[a]>=2),g:(p,L,c,B)=>p.k==="i"&&B.n.i[p.a]<2?(p.v>=2?1:.5):0},
  ships:{n:3,v:(L,c,B)=>C.makes(B,c),g:(p,L,c,B,x)=>st(p,"efuel","ammonia")?x.gw*8.76*.5:st(p,"electro","soec","split")?x.gw*2:0},
  clean:{n:1,v:(L,c,B)=>B.acc[c].homes>.05?AIR/Math.max(.01,B.acc[c].air):0,g:(p,L,c,B,x)=>p.k==="h"&&(p.v===4||p.v===8)&&B.n.h[p.a]!==4&&B.n.h[p.a]!==8||p.k==="w"&&DRY.includes(p.v)&&!DRY.includes(B.n.w[p.a])||p.k==="r"&&p.v>=4&&B.n.r[p.a]<4||p.k==="i"&&B.n.i[p.a]<3||st(p,"wind","sea","sun")&&B.acc[c].out<1.2*B.acc[c].need*8.76*.6?.12:0}};
export const goals=Z=>Z.game?SHORT[Z.game.i]:[];
// how far the two goals are: [key, value, what it takes, the year in which it was reached or 0]
export const far=(L,B=L.now())=>goals(L.Z).map((k,i)=>[k,GOALS[k].v(L,0,B),GOALS[k].n,L.Z.game.got[i+1]]);
// the goals that were reached this year (1 and 2; the first star is given at the end)
export const reach=(L,B=L.now())=>far(L,B).map(([k,v,n,y],i)=>!y&&v>=n*(1-1e-9)?i+1:0).filter(Boolean);
// the goals that are still open, as landmarks are written (council.js): key, how far it is, how much further one order brings it
const WISH=3;                          // how much more such an order counts than one for a landmark
export const open=(L,B)=>far(L,B).map(([k,v,n,y])=>y?null:["*"+k,Math.max(0,Math.min(.98,v/n)),(p,L,c,B,x)=>WISH*GOALS[k].g(p,L,c,B,x)/n]).filter(Boolean);
// the places of the four: by points, then by homes
export const places=L=>[...CO].sort((a,b)=>L.co[b].points-L.co[a].points||(L.co[b].acc?.homes||0)-(L.co[a].acc?.homes||0));
// ---------- worlds: the first year in which each one differs from the real Denmark
export const SINCE={real:0,cheap:1970,dear:1980,fast:1960,slow:1970,alone:1910,noatom:1950,nostore:1990,calm:1850,full:1860,learn:2020,limit:1970,enough:2020,amoc:2030};
export const worlds=(till=2050)=>WORLDS.map((w,i)=>i).filter(i=>SINCE[WORLDS[i].id]<till);
// How warm it may get in each world, as a difference to the real one (RULE.limit), in °C. This is a rule of the game, found with computer players: without it 15 of 20 games of the slow inventors ended too warm and not one of the fast ones. The warming shall be a danger everywhere and a fate nowhere.
export const WARM={cheap:.05,fast:-.15,slow:.25,alone:.05,nostore:.1,full:.15,limit:.05,enough:-.05,amoc:.05};
export const limit=(level,world=0)=>+(RULE.limit[level]+(WARM[WORLDS[world].id]||0)).toFixed(2);
/* made by a program from /assets/js/game/four/games.js, sha256 4ac5b82ef9556fef */
