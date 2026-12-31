// Four companies on one Denmark: the hardest week. In the last winter of an age (1929, 1969, 2009 and 2049) one real week of 2025 comes over the stations that the companies have: 56 steps of three hours with the real wind, sun
// and use of power, on the grids of the main game. The largest station of every company fails for a day, and nobody knows on which. Whoever has too little borrows from those who have more in the same grid; when nobody has more, homes
// go dark. The weather and the use are data (engine.js); which stations fail, the reserve, the two orders, what they cost and what the dark does to a company are rules of this game (RULE.week).
import {G} from "../data.js";
import * as E from "../engine.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
import * as M from "./market.js";
const {A,NK,KINDS}=E,{K,clamp,sum}=M,CO=[0,1,2,3],at=(x,t)=>Array.isArray(x)?x[t]:x;
export const STEPS=56,YEARS=[1930,1970,2010,2050],DAY=8,HOURS=168,ORDERS=["save","hot"];
// the six weeks of 2025 with the largest need that wind did not cover (first step of three hours), as in One Denmark (one/week.js)
export const WEEKS=[43*8,66*8,308*8,110*8,27*8,53*8];
const roll=(seed,n)=>{let x=(seed*7919+n*104729+17)%2147483647;x=x*48271%2147483647;x=x*48271%2147483647;return x/2147483647},of=(...l)=>l.map(n=>K[n]),FAIL=of("coal","oilst","gasst","woodst","h2st","nuclear","abroad"),FIRE=of("coal","oilst","gasst","woodst"),VAR=of("wind","sea","sun"),AIR=of("wind","sea");
export const which=(Z,y)=>WEEKS[(YEARS.indexOf(y)*7+Z.seed)%WEEKS.length];
// everything that the week needs from the books of this year. Grids: the need in every step (GW), what the stations of each company give in every step, and their batteries
export function prepare(L,y){
  const Z=L.Z,B=L.now(),t=L.t,w=which(Z,y),R=RULE.week,fail=CO.map(()=>[]),air=[new Float64Array(STEPS),0];
  const P=B.P.map(g=>{
    const q=g.raw.q,mine=CO.map(c=>sum(g.L.map(a=>Z.share[c][a]*B.town[a].el))),all=Math.max(1e-12,g.need),part=[...mine.map(x=>x/all),Math.max(0,1-sum(mine)/all)],need=new Float64Array(STEPS),flat=new Float64Array(5),fire=new Float64Array(5),bat=new Float64Array(5),free=Array.from({length:5},()=>new Float64Array(STEPS));
    for(let i=0;i<STEPS;i++){const h=(w+i)%2920;need[i]=1.1*(q.base*E.USE[h]+q.warm*E.WARM[h]+q.flat)}
    for(let c=0;c<5;c++)for(const a of g.L)for(let k=0;k<NK;k++){const x=B.C[c][k*A+a];if(!x||!M.FIRM[k])continue;
      if(VAR.includes(k)){const s=E.shape(KINDS[k],k===K.sun?0:G.areas[a].east,at(G.plant[KINDS[k]].flh,t)),f=x*M.site(k,a),v=c===0&&AIR.includes(k);if(v)air[1]+=f;for(let i=0;i<STEPS;i++){const o=f*Math.min(1,s[(w+i)%2920]);free[c][i]+=o;if(v)air[0][i]+=o}}
      else if(k===K.battery)bat[c]+=x;
      else{const f=x*(k===K.abroad?g.fa:k===K.h2st?g.fh:M.firm(k,a,t));flat[c]+=f;if(FIRE.includes(k))fire[c]+=f;if(c<4&&FAIL.includes(k)&&f>1e-6)fail[c].push({c,k,a,gw:Math.min(f,(L.sizeOf(k,a)||x)*f/x)})}}
    return{L:g.L,part,need,flat,fire,bat,free,want:part.map(x=>x*Math.max(...need))}});
  const n=R.hits[YEARS.indexOf(y)],hits=CO.flatMap(c=>fail[c].sort((p,q)=>q.gw-p.gw||p.k-q.k||p.a-q.a).slice(0,n).map((h,i)=>({...h,from:R.from[0]+Math.floor(roll(Z.seed,y*8+c)*R.from[1])})));
  return{y,w,t,P,hits,air,el:B.town.map(x=>x.el),share:Z.share.map(x=>Array.from(x)),pool:!!Z.law.pool,peak:CO.map(c=>sum(P.map(g=>g.want[c]))),size:Z.co.map(p=>p.size||0)};
}
// the price of a reserve: x is a part of what the homes of the company need in the worst hour. It counts in years of income, so that the choice is as hard in 1929 as in 2049
export const reserveCost=(D,c,x)=>x*D.size[c]*RULE.week.rent;
// a week that runs step by step. reserve: a part for each company; orders: for each company a list of [order, step]: "save" (homes use less for a day), "hot" (stations with a fire give more for a day)
export const start=(D,reserve=[0,0,0,0],hits=D.hits)=>({D,i:0,reserve,hits,orders:CO.map(()=>[]),dark:[0,0,0,0],short:[0,0,0,0],top:[0,0,0,0],lent:[0,0,0,0],steps:[],store:D.P.map(g=>Array.from(g.bat,x=>4*x))});
export const runs=(S,c,o,i=S.i)=>S.orders[c].some(([k,s])=>k===o&&i>=s&&i<s+DAY);
export function step(S){
  const{D,i}=S,R=RULE.week,hit=S.hits.filter(h=>i>=h.from&&i<h.from+DAY),need=[0,0,0,0],have=[0,0,0,0],lost=[0,0,0,0],owe=[0,0,0,0],lit=new Array(A).fill(1);let store=0;
  D.P.forEach((g,j)=>{
    const n=g.part.map((x,c)=>g.need[i]*x*(c<4&&runs(S,c,"save",i)?1-R.save:1)),f=n.map((_,c)=>g.flat[c]+g.free[c][i]+(c<4?S.reserve[c]*g.want[c]+(runs(S,c,"hot",i)?R.hot*g.fire[c]:0):0)),e=S.store[j];
    for(const h of hit)if(g.L.includes(h.a))f[h.c]=Math.max(0,f[h.c]-h.gw);
    for(let c=0;c<5;c++){const m=g.bat[c],d=n[c]-f[c];if(!m)continue;if(d>0&&e[c]>0){const x=Math.min(m,e[c]/3,d);e[c]-=3*x;f[c]+=x}else if(d<0&&e[c]<4*m){const x=Math.min(m,-d,(4*m-e[c])/3);e[c]+=3*x;f[c]-=x}}
    store+=e[0];const sh=n.map((x,c)=>Math.max(0,x-f[c])),sp=n.map((x,c)=>Math.max(0,f[c]-x)),a=sum(sh),b=sum(sp),miss=Math.max(0,a-b),all=sum(n);
    for(const c of CO){need[c]+=n[c];have[c]+=f[c];owe[c]+=sh[c];if(b>0)S.lent[c]+=sp[c]/b*Math.min(a,b)}
    if(miss>1e-12)for(let c=0;c<5;c++){const x=Math.min(n[c],D.pool?miss*n[c]/all:miss*sh[c]/a);if(c<4)lost[c]+=x;if(x>0&&n[c]>0)for(const q of g.L)lit[q]-=x/n[c]*(c<4?D.share[c][q]:Math.max(0,1-sum(CO.map(d=>D.share[d][q]))))}
  });
  for(const c of CO)if(need[c]>1e-12){S.dark[c]+=lost[c]/need[c]/STEPS;S.short[c]+=owe[c]/need[c]/STEPS;S.top[c]=Math.max(S.top[c],owe[c]-lost[c])}
  const s={i,h:(D.w+i)%2920,need,have,owe,lost,store,lit:lit.map(x=>clamp(x,0,1)),hit:hit.map(h=>h.c)};S.steps.push(s);S.i++;return s;
}
// what a company sees before the week: its need, and what its own stations give where its homes are, without the failure; low: the same if its largest station stood still all week
export const gives=(s,c)=>s.owe[c]>1e-12?s.need[c]-s.owe[c]:s.have[c];
export function forecast(D,c,reserve=0){const one=l=>{const S=start(D,CO.map(d=>d===c?reserve:0),l);while(S.i<STEPS)step(S);return S.steps},A=one([]),gone=sum(D.hits.filter(h=>h.c===c).map(h=>h.gw));return{need:A.map(s=>s.need[c]),have:A.map(s=>gives(s,c)),low:gone?A.map(s=>Math.max(0,gives(s,c)-gone)):null}}
// the worst that can happen to a company, if nobody else rents a reserve and nobody gives an order. dark: hours for each of its homes; short: the largest part of its need that it has to borrow; a: the town where most of its homes sit in the dark, and whether a cable leads there.
// all: the largest stations of all four fail at the same time (what the page says); else only its own fails. every: at how many of the steps in which that can begin it is tried
export function outlook(D,c,reserve=0,all=false,every=8){
  const R=RULE.week,own=all?D.hits:D.hits.filter(h=>h.c===c);let dark=0,short=0,worst=null;for(let q=R.from[0];q<R.from[0]+R.from[1];q+=own.length?every:99){const S=start(D,CO.map(d=>d===c?reserve:0),own.map(h=>({...h,from:q})));while(S.i<STEPS)step(S);if(!worst||S.dark[c]*HOURS>dark){dark=S.dark[c]*HOURS;worst=S}short=Math.max(short,...S.steps.map(s=>s.need[c]>0?s.owe[c]/s.need[c]:0))}return{dark,short,...where(worst,c)};
}
// the town where most homes of a company sat in the dark, and whether it stands alone, without a cable
export function where(S,c){const D=S.D,x=new Array(A).fill(0);for(const s of S.steps)for(let a=0;a<A;a++)x[a]+=(1-s.lit[a])*D.share[c][a]*D.el[a];const a=x.indexOf(Math.max(...x));return{a:x[a]>1e-12?a:-1,alone:D.P.some(g=>g.L.length===1&&g.L[0]===a)}}
// may a company still give an order in this step?
export const can=(S,c,o)=>S.i<STEPS&&S.orders[c].filter(x=>x[0]===o).length<RULE.week.times&&!runs(S,c,o)&&(o!=="hot"||S.D.P.some(g=>g.fire[c]>1e-6));
export function order(S,c,o){if(!can(S,c,o))return false;S.orders[c].push([o,S.i]);return true}
// the orders of a computer company: as soon as it is short of power, the calm ones a little later
export function think(S,c,level){
  if(S.i<1||S.i>=STEPS)return;const s=S.steps[S.i-1],gap=(s.need[c]-s.have[c])/(s.need[c]+1e-9),late=RULE.week.late[level],dark=s.lost[c]>.001*s.need[c];if(!(gap>.02)||!dark&&gap<.12+.05*late||late&&roll(S.D.w+S.i*13+c,c+7)<late)return;
  if(can(S,c,"hot"))order(S,c,"hot");else if(dark&&can(S,c,"save"))order(S,c,"save");
}
// the same week once more, with one thing changed for company c: another reserve, no orders of its own, or a second station as large as the one that failed. Answers the part of the week in which each of its homes was dark
export function again(S,c,{reserve=S.reserve[c],orders=true,second=false}={}){
  const T=start(S.D,S.reserve.map((r,d)=>d===c?reserve:r),second?S.hits.filter(h=>h.c!==c):S.hits);while(T.i<STEPS){for(const d of CO)if(d!==c||orders)for(const x of S.orders[d])if(x[1]===T.i)T.orders[d].push(x);step(T)}return T.dark[c];
}
// the reserve that a computer company takes. It looks at the worst that can happen (the strong ones think of the stations of the others too), knows that a week seldom gets that bad, and weighs the price against the homes that would leave. R.often: hours in the dark in an
// average week, for so many in the worst case: h*h/(h+60) comes close to what 492 weeks of whole games gave
export function reserveOf(L,D,c,level=1){
  const R=RULE.week,p=L.co[c],dare={engineer:.6,treasurer:2,forester:1,you:1}[p.who]||1;let best=0,low=1e99;
  for(const x of R.ways){const m=reserveCost(D,c,x);if(x&&p.money-m<-.6*L.credit(c))break;const h=outlook(D,c,x,level>1).dark,v=m*dare+R.leave*h*h/(h+R.often)/HOURS*(p.size||0)*R.years;if(v<low-1e-9){low=v;best=x}if(h<R.lit*HOURS)break}return best;
}
// what the week leaves behind: the reserve is paid, borrowed power is paid to those who lent it, and homes in the dark lose their trust and look for another company. Answers what each company paid or got
export function settle(L,S){
  const R=RULE.week,Z=L.Z,D=S.D,owes=CO.map(c=>D.peak[c]>1e-12?S.top[c]/D.peak[c]*D.size[c]*R.borrow:0),all=sum(owes),l=sum(S.lent),paid=CO.map(c=>l>0?all*S.lent[c]/l-owes[c]:0),rent=CO.map(c=>reserveCost(S.D,c,S.reserve[c])),trust=[0,0,0,0];
  for(const c of CO){const p=Z.co[c],d=Math.min(R.dark,S.dark[c]),o=S.orders[c],was=p.trust;p.money+=paid[c]-rent[c]-R.price*(p.size||0)*o.filter(x=>x[0]==="hot").length;
    p.trust=clamp(p.trust+(d<R.lit?R.trust[0]:-Math.min(R.trust[1],R.trust[2]*d+2))-R.ask*o.filter(x=>x[0]==="save").length,0,100);trust[c]=p.trust-was;if(d>=R.lit)for(let a=0;a<A;a++){Z.share[c][a]*=1-Math.min(.2,R.leave*d);p.mem[a]+=d*R.mem}}
  return{y:S.D.y,w:S.D.w,dark:S.dark.map(x=>+x.toFixed(5)),short:S.short.map(x=>+x.toFixed(4)),paid,rent,trust,orders:S.orders,reserve:S.reserve,hits:S.hits};
}
// a whole week by the computer; mine: what the player decided for company 0 (else the computer does it too)
export function whole(L,y,level,mine=null){
  const D=prepare(L,y),S=start(D,CO.map(c=>c===0&&mine?mine.reserve||0:reserveOf(L,D,c,level[c])));
  while(S.i<STEPS){for(const c of CO)if(c===0&&mine){for(const[o,s]of mine.orders||[])if(s===S.i)order(S,0,o)}else think(S,c,level[c]);step(S)}return S;
}
/* made by a program from /assets/js/game/four/week.js, sha256 c354ae8583c1a9e6 */
