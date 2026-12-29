// From the numbers of the game to what the map shows: ages of the towns, how many models stand for a plant, smoke, light at night, trains, ships.
// One model stands for a fixed size: 100 MW of wind turbines on land, 400 MW at sea, 300 MW of solar cells, 100 km2 of new forest, 2 MW of windmills; the first plant always shows, and in the
// game by the clock every piece that the player has built (more).
import {G} from "./data.js";
import * as E from "./engine.js";
const {A,KINDS,TI}=E,K=Object.fromEntries(KINDS.map((k,i)=>[k,i])),AGE=[1865,1890,1920,1950,1985];
export const UNIT={wind:.1,sea:.4,sun:.3,forest:100,windmill:.002,watermill:.0005,turbine:.0012,biogas:.06,wet:120};
const ABROAD=G.abroad.area.map((x,i)=>x?i:-1).filter(i=>i>=0);                       // areas with a cable to a neighbour, in the order of the packed map
export const green=(s,a)=>s.clock[a]>=1990&&[4,6,8].includes(s.h[a])&&s.w[a]>=5&&s.r[a]>=4;
export const ageOf=(s,a)=>{if(green(s,a))return 6;let i=0;while(i<5&&s.clock[a]>=AGE[i])i++;return i};
const n=(c,u,m)=>c>1e-9?Math.max(1,Math.min(m,Math.round(c/u))):0;
// how many models of a kind stand in an area of such a picture
export const many=(v,a,x)=>{const q=v.areas[a].k[x];return Array.isArray(q)?x==="wind"||x==="sea"?q.length:q[0]:q||0};
/* s = state after (or before) a decade, t = decade that is shown, R = result of that decade (can be missing), more(kind, area) = at least so many models, when something of that kind stands there */
export function look(s,t,R,more,town){
  const T=Math.max(0,Math.min(E.N-1,t)),know=R?R.known:E.knows(s,T),areas=[],people=E.PEOPLE.map(p=>p[T]),grid={};
  const S=R&&R.fuel?.ships>0?Math.min(1,R.fuel.ships/Math.max(1e-6,R.area.reduce((c,a)=>c+a.need.ships,0))):0;
  if(R)for(const g of R.grid)for(const a of g.L)grid[a]=g;
  for(let a=0;a<A;a++){
    const age=ageOf(s,a),h=s.h[a],w=s.w[a],r=s.r[a],k={},st=x=>E.standing(s,K[x],a,T),g=grid[a],life=s.clock[a],least=(x,c,max)=>more&&st(x)>1e-9?Math.min(max,Math.max(c,more(K[x],a))):c;
    const plant=(x,one,max)=>{const c=st(x);if(c<=1e-9)return;const cnt=least(x,Math.min(max,Math.ceil(c/one-1e-9)),max),each=c/cnt/one;k[x]=[cnt,.72+.38*Math.sqrt(Math.min(1,each)),0]};
    plant("coal",.9,2);plant("gasst",.7,2);plant("oilst",.7,2);plant("woodst",.6,2);if(k.coal)k.coal[2]=T<8;if(k.oilst&&T<8)k.oilst[2]=1;
    plant("electro",.6,2);plant("efuel",.4,2);plant("ammonia",.4,1);plant("battery",.5,2);plant("h2st",.6,1);plant("capture",300,1);plant("dac",300,1);
    plant("nuclear",1.2,2);plant("abroad",2,1);plant("solheat",.12,2);plant("geo",.12,1);plant("soec",.5,2);plant("char",.15,2);plant("arc",.1,2);plant("pyro",.15,2);plant("split",.5,2);
    for(const[x,m]of[["windmill",7],["watermill",3],["turbine",1],["biogas",5],["sun",16],["forest",14],["wet",5]])k[x]=least(x,n(st(x),UNIT[x],m),m);if(k.turbine&&k.watermill>2)k.watermill=2;
    // turbines: those of before the 1980s are small ones with shutters, later ones grow with their decade
    const W=[],o=(K.wind*A+a)*E.N,all=least("wind",n(st("wind"),UNIT.wind,30),30);if(all){let c=st("wind"),j=0;for(let b=T;b>=0&&j<all;b--){const x=E.lives(s,K.wind,a,b,T);if(x<=0)continue;const m=Math.max(1,Math.round(all*x/c));for(let q=0;q<m&&j<all;q++,j++)W.push(b<13?-1:.52+.11*Math.min(4,b-13))}W.reverse();k.wind=W}
    const O=[],off=least("sea",n(st("sea"),UNIT.sea,31),31);for(let j=0;j<off;j++)O.push(T<16?.82:T<17?1:1.16);if(off)k.sea=O;
    const need=g?g.need:0,cover=need>0?1-g.miss/need:0,power=know[TI.power]&&life>=1885&&(R?cover>0:st("coal")+st("wind")+st("turbine")+st("woodst")>0);
    const pw=R?R.power:null,tot=pw?["water","wind","sea","sun","nuclear","imp","wood","h2","gas","oil","coal"].reduce((c,x)=>c+pw[x],0):1,burn={};
    if(pw)for(const[x,y]of[["coal","coal"],["gasst","gas"],["oilst","oil"],["woodst","wood"]])burn[x]=k[x]?Math.min(1,.25+1.6*pw[y]/(tot||1)):0;else for(const x of["coal","gasst","oilst","woodst"])burn[x]=k[x]?.8:0;
    areas.push({age,grown:people[a]/E.PEOPLE[a][E.N-1],k,burn,light:power?Math.min(1,.35+.65*(life-1885)/75)*Math.max(.25,cover||1):0,
      rail:r===0?0:r===1||(r===2&&T<11)?1:2,cars:r>=2?1:0,ride:r,
      hearth:h===0?.34:h===1?.72:h===2?.30:0,hearthd:h===0?.10:h===1?.66:.32,stack:w===0?(age>0?.4:0):w<=2?1:w===3?.75:w===4?.28:w===5?.4:0,stackd:w<=2&&w>0?.72:w===3?.55:.12,
      net:h>=5?["coal","wood","gas","hp"][h-5]:""});
    const lots=town?.(a)?.order;if(lots?.length)areas[a].districts=lots.slice(0,6);
  }
  const flows=G.links.map((l,i)=>{if(!s.link[i]||!R)return 0;const g=grid[l[0]];return g&&g.need>0?Math.min(1,.45+.55*Math.min(1,g.need/20)):0}),out=ABROAD.map(a=>E.standing(s,K.abroad,a,T)>1e-9),trade=R&&R.power?Math.min(1,.4+.6*Math.min(1,((R.power.imp||0)+(R.power.exp||0))/15)):0,stored=R&&R.co2.stored<-.05?Math.min(3,Math.ceil(-R.co2.stored/4)):0;
  return{t:T,areas,links:[...s.link,...out],flows:[...flows,...out.map(x=>x?trade:0)],green:S,yaw:.42,store:stored?[1,2,3].map(j=>j<=stored):null};
}
/* made by a program from /assets/js/game/look.js, sha256 0951f498d1e037e3 */
