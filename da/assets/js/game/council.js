// The council: three ready plans for a decade. The treasurer looks for the smallest energy bill of twenty years, the forester for the least CO2 of twenty years,
// both with growing towns and inside the budget; the engineer follows the best game of the computer players (guide.js), as far as money and knowledge allow.
// Each plan is found by playing the decade and the one after it again and again in the engine and changing one thing at a time. Nothing here changes the rules.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as L from "./policy.js";
import {GUIDE} from "../../../../assets/js/game/guide.js";
import {split,decodeTurn} from "./code.js";
import {PLASMA} from "./plasma.js";
const {A,N,KINDS,TI,TECH,POT,PEOPLE,REQ}=E,{K,ALL}=L;
export const CITY=G.areas.map((a,i)=>a.city?i:-1).filter(i=>i>=0);
const FIRE=["woodst","gasst","oilst","coal"],BURN=new Set([...FIRE,"h2st"].map(k=>K[k]));
const W={wind:G.areas.map(a=>a.km2*a.wind**2),sun:G.areas.map(a=>a.km2),windmill:G.areas.map(a=>a.farm)};for(const k of["sea","biogas","forest","turbine","char","wet"])W[k]=POT.map(x=>x[k]);
const ALLPOT=k=>POT.reduce((c,x)=>c+x[k],0),NET=new Set(["electro","capture","nuclear","solheat","geo"]),abroad=know=>POT.map((x,a)=>E.NEEDOF(K.abroad,a).every(i=>know[i])?x.abroad:0);
// Rule: the advisers do not know the plasma plants. Their plans, and all that was computed with them, stay what they were before these plants came into the game.
const UNKNOWN=new Set(PLASMA.map(k=>TI[k])),learnt=(s,t)=>E.pioneers(s,t).filter(i=>!UNKNOWN.has(i));
// A strategy for one decade: a choice for every area, what should stand in the country at its end (GW, km2 for forest), and the fuel that fills gaps
const twin=q=>({...q,h:q.h.slice(),w:q.w.slice(),r:q.r.slice(),i:q.i.slice(),d:q.d.slice(),f:q.f.slice(),gw:{...q.gw}});
const STOVES=12;             // from the 1970s on the council proposes no stoves for homes any more
export const keep=(s,fire="coal")=>({pio:-1,h:s.h.map(v=>s.t>=STOVES&&v<2?2:v),w:s.w.slice(),r:s.r.slice(),i:s.i.slice(),d:new Uint8Array(A).fill(1),f:s.f.slice(),link:s.link.some(Boolean)?1:0,gw:{},fire});
// The strategy as a plan of the game; fix(P,s,know) is what the hard choice of the letter demands
export function make(s,q,fix){
  const t=s.t,P=E.plan(s);P.pio=q.pio;if(fix&&fix.pio!==undefined)P.pio=fix.pio;
  const know=E.knows(s,t,P.pio),ok=(k,v)=>REQ[k][v].every(i=>know[i]);
  for(const a of ALL){for(const k of["h","w","r"])if(ok(k,q[k][a]))P[k][a]=q[k][a];let i=Math.max(s.i[a],q.i[a]);while(i>s.i[a]&&!ok("i",i))i--;P.i[a]=i;P.d[a]=q.d[a];if(ok("f",q.f[a]))P.f[a]=q.f[a]}
  if(q.link!==null&&know[TI.power])P.link.fill(q.link);
  const gw={...q.gw},can=k=>E.PNEED[K[k]].every(i=>know[i]);if(fix&&fix.set)fix.set(P,s,know,gw,()=>E.step(s,P).last);
  let S=null;const st=()=>S||(S=E.step(s,P));
  if(P.w.includes(0)){const R=st().last;for(const a of ALL){const x=R.area[a].need,work=Math.min(x.work,E.MILL*PEOPLE[a][t]);if(R.w[a]===0&&work>x.mill*1.0001){P.n[K.windmill*A+a]+=Math.min(4000,Math.ceil((work-x.mill)/G.plant.windmill.flh*1000*2.002/E.unitOf(K.windmill,a,t)-1e-6));S=null}}}
  const p=L.people(t),heat=p.map((x,a)=>P.h[a]>=5?x:0),net=heat.some(x=>x)?heat:p;
  for(const k in gw)if(gw[k]>0&&can(k)){const c=L.total(s,K[k]);if(gw[k]>c+1e-9){const w=k==="abroad"?abroad(know):W[k]||(BURN.has(K[k])||NET.has(k)?net:p);L.add(P,K[k],ALL,gw[k]-c,t,k==="geo"?w.map((x,a)=>x*G.areas[a].geo):w);S=null}}
  if(know[TI.power]){
    const f=can(q.fire)?q.fire:"coal";
    for(let n=0;n<2;n++){let miss=false;for(const g of st().last.grid)if(g.peak>1e-7&&g.miss>g.need*1e-4){miss=true;L.add(P,K[f],g.L,g.peak*2.04,t,g.L.some(a=>heat[a])?heat:p)}if(!miss)break;S=null}
  }
  return{plan:P,state:st()};
}
// how far the towns stay behind (in decades), and by how much the plan passes the budget
const lag=R=>R.area.reduce((c,r)=>c+Math.max(0,r.asked-r.to-.02)/10,0),over=R=>Math.max(0,R.ask/R.purse-1),
 behind=R=>R.area.reduce((c,r)=>c+Math.max(0,Math.min(E.LAST,E.YEAR(R.t)+10)-r.to-.1)/10,0);     // towns that live behind their time
const then=(q,s)=>({...q,pio:-1,d:Uint8Array.from(s.clock,c=>c<E.YEAR(s.t)-.1?3:1)});
// What each of them counts, for this decade and the next one: the treasurer the share of the budget, the forester million tonnes of CO2 a year, the engineer both.
// The engineer pays more for a tonne that is not made while the people live as well as the real Danes, and less when they do not (euros for a tonne, by living standard).
export const PRICE=[[.990,50],[.994,300],[.998,1200],[1.004,2000]];    // Rule of the council, not of the game. From the 2020s on it counts double, because zero is near

const worth=s=>{const w=s.ref?s.wel/s.ref:1,n=PRICE.length;if(w<=PRICE[0][0])return PRICE[0][1];for(let i=1;i<n;i++)if(w<=PRICE[i][0])return PRICE[i-1][1]+(PRICE[i][1]-PRICE[i-1][1])*(w-PRICE[i-1][0])/(PRICE[i][0]-PRICE[i-1][0]);return PRICE[n-1][1]};
const bill=R=>R.ask/R.purse,GOAL={treasurer:R=>bill(R)+1e-3*R.co2.net,engineer:(R,e)=>bill(R)+10*e*R.co2.net/R.purse,forester:R=>R.co2.net/8+.02*bill(R)};
const bad=(R,k)=>k*(4*lag(R)+60*over(R)+1.5*behind(R));
function judge(s,q,fix,who,b){
  const x=make(s,q,fix),R=x.state.last,e=worth(s)*(s.t>=17?2:1);let score=GOAL[who](R,e)+bad(R,1);
  if(b&&b.fine&&bad(R,1)>1.5+bad(b.R,1))return{score:1e9};                                                   // no need to look further
  if(s.t<N-1){const y=make(x.state,then(q,x.state)).state.last;score+=(who==="forester"?1.6:1)*GOAL[who](y,e)+bad(y,.3)}
  return{...x,q,R,score,fine:lag(R)<.05&&over(R)<1e-4};
}
// the same measure for any plan, also for one that the player made: less is better
export function rate(s,P,who,far=true){
  const x=E.step(s,P),R=x.last,e=worth(s)*(s.t>=17?2:1);let v=GOAL[who](R,e)+bad(R,1);
  if(far&&s.t<N-1){const y=make(x,then(keep(x),x)).state.last;v+=(who==="forester"?1.6:1)*GOAL[who](y,e)+bad(y,.3)}return v;
}
// the measure of all three at once, for the price of one: the goals look at the same decade and the same decade after it
export function rates(s,P){
  const x=E.step(s,P),R=x.last,e=worth(s)*(s.t>=17?2:1),y=s.t<N-1?make(x,then(keep(x),x)).state.last:null,o={};
  for(const who of["treasurer","engineer","forester"])o[who]=GOAL[who](R,e)+bad(R,1)+(y?(who==="forester"?1.6:1)*GOAL[who](y,e)+bad(y,.3):0);o.then=y&&[y.ask,y.co2.net];return o;
}
// ---------- one thing at a time: each move changes a strategy, or answers false when it has nothing to change
const setAll=(k,v,pio,L1=ALL)=>n=>{let c=0;for(const a of L1)if(n[k][a]!==v){n[k][a]=v;c=1}if(!c)return false;n.pio=pio(n)};
function* moves(s,best,fix){
  const t=s.t,lock=(fix&&fix.lock||"").split(" "),free=k=>!lock.includes(k),given=fix&&fix.pio!==undefined?fix.pio:-1,pio=given>=0?[]:learnt(s,t),know=E.knows(s,t,given),pl=G.plant;
  // an option can be used when everything it needs is known, or all but one thing that a pioneer can open now
  const way=L1=>{const m=L1.filter(i=>!know[i]);return!m.length?n=>n.pio:m.length===1&&pio.includes(m[0])?()=>m[0]:null};
  const R0=()=>best().R,stand=k=>L.total(s,K[k]),level=(n,k)=>Math.max(n.gw[k]||0,stand(k));
  function*less(){
    const l=()=>Object.keys(best().q.gw).filter(k=>free(k)&&best().q.gw[k]>stand(k)+1e-9),cut=(k,x)=>n=>{if(!(n.gw[k]>stand(k)+1e-9))return false;const c=stand(k);n.gw[k]=c+(n.gw[k]-c)*x};
    if(over(R0())>1e-4)for(const x of[.6,.35,.15,0])yield n=>{for(const k of l())cut(k,x)(n)};
    for(const k of l())for(const x of[0,.5])yield cut(k,x);
  }
  function*choices(k){
    for(let v=k==="h"&&t>=STOVES?2:0;v<REQ[k].length;v++){const w=way(REQ[k][v]);if(!w)continue;yield setAll(k,v,w);if(k==="h"&&v>4)yield setAll(k,v,w,CITY)}
  }
  // plants: one step up the ladder and one more while it helps, else one step down
  function*ladder(k,unit,steps){
    if(!free(k))return;const w=way(E.PNEED[K[k]]);if(!w)return;const top=k==="wind"?16.5:k==="abroad"?abroad(know).reduce((a,b)=>a+b,0):["biogas","forest","char","wet"].includes(k)?ALLPOT(k):1e9;
    for(const dir of[1,-1])for(let n=0;n<steps.length;n++){
      const was=best(),now=level(was.q,k),u=unit(was.R),l=steps.map(x=>Math.min(top,x*u)),x=dir>0?l.find(x=>x>now*1.05+1e-9):[...l].reverse().find(x=>x<now*.95-1e-9);
      if(x===undefined||(dir<0&&now<=stand(k)+1e-9))break;yield q=>{q.gw[k]=Math.max(x,stand(k));q.pio=w(q)};if(best()===was)break;
    }
  }
  const el=k=>R=>Math.max(R.el,.05)/pl[k].flh[t]*1000,ships=R=>R.area.reduce((c,a)=>c+a.need.ships,0),nitro=R=>R.area.reduce((c,a)=>c+a.need.nitro,0);
  const R=R0(),stop=new Set(R.area.filter(r=>r.to<r.asked-.05).map(r=>r.stop)),first={r:stop.has("travel"),w:stop.has("work")||stop.has("boil"),h:stop.has("heat")};
  if(over(R)>1e-4)yield*less();
  for(const k of["r","w","h"].sort((x,y)=>first[y]-first[x]))if(free(k))yield*choices(k);
  if(free("i"))for(let v=0;v<REQ.i.length;v++){const w=way(REQ.i[v]);if(w&&s.i.some(x=>x<=v))yield setAll("i",v,w)}
  if(free("f"))for(let v=0;v<REQ.f.length;v++){const w=way(REQ.f[v]);if(w)yield setAll("f",v,w)}
  if(free("fire"))for(const f of FIRE){const w=way(E.PNEED[K[f]]);if(w)yield n=>{if(n.fire===f)return false;n.fire=f;n.pio=w(n)}}
  if(free("link")&&know[TI.power]&&!s.link.some(Boolean))yield n=>{n.link=n.link?0:1};           // cables that stand are kept
  yield*ladder("wind",el("wind"),[.1,.25,.45,.7,1,1.5]);yield*ladder("sea",el("sea"),[.15,.35,.7,1.2]);yield*ladder("sun",el("sun"),[.08,.2,.4]);
  yield*ladder("forest",()=>ALLPOT("forest"),[.1,.25,.5,1]);yield*ladder("woodst",R=>R.el/8.76,[.15,.35,.7]);yield*ladder("biogas",()=>ALLPOT("biogas"),[.25,.5,1]);
  yield*ladder("capture",R=>(R.fuel.coal*G.co2.coal+R.fuel.wood*.3667+R.co2.cement)*1000/8.76,[.4,1]);
  // cables abroad, reactors in whole units, steady heat for the pipes, wet peat soils and straw ovens
  const warm=R=>R.area.reduce((c,r,a)=>c+(R.h[a]>=5?r.need.useful:0),0)/8.76;
  yield*ladder("abroad",()=>abroad(know).reduce((a,b)=>a+b,0),[.03,.1,.25,.5,1]);yield*ladder("nuclear",()=>E.unitOf(K.nuclear,0,t),t<18?[1,2,3,4,5,6,8]:[2,4,7,10,14,20]);
  yield*ladder("solheat",warm,[.1,.25,.45]);yield*ladder("geo",warm,[.15,.35,.6]);yield*ladder("wet",()=>ALLPOT("wet"),[.25,.5,1]);yield*ladder("char",()=>ALLPOT("char"),[.25,.5,1]);
  // fuels and fertiliser from hydrogen come with their electrolysers (4,000 hours a year) and with the wind that feeds them
  const so=know[TI.soec],EL=so?"soec":"electro",hy=so?pl.soec.eff[t]/(1+pl.soec.steam[t]):pl.electro.eff[t];        // solid oxide cells once they are known
  const feed=(n,h)=>{n.gw[EL]=level(n,EL)+h/4;if(know[TI.sea])n.gw.sea=level(n,"sea")+h/pl.sea.flh[t]*1000;else n.gw.wind=Math.min(16.5,level(n,"wind")+h/pl.wind.flh[t]*1000)};
  for(const[k,list,need,h2]of[["efuel",[.12,.3,.6,1],R=>ships(R)/8.76,pl.efuel.h2],["ammonia",[.5,1],R=>nitro(R)*17/14*5.1667/1000/8.76,pl.ammonia.h2]]){
    const w=free(k)&&way(E.PNEED[K[k]]);if(!w)continue;
    for(const x of list){const was=best();yield n=>{const c=level(n,k),e=x*need(best().R);if(e<c*1.05+1e-9)return false;n.gw[k]=e;feed(n,(e-c)*8.76*h2/hy);n.pio=w(n)};if(best()===was)break}
  }
  yield*ladder("dac",()=>10e3/8.76,[.25,.5,1]);yield*ladder("battery",R=>R.el/8.76,[.3,1]);
  if(over(R0())<=1e-4)yield*less();
  if(free("d")&&s.clock.some(c=>c<E.YEAR(t)-.1))yield n=>{let c=0;for(const a of ALL)if(s.clock[a]<E.YEAR(t)-.1&&n.d[a]<2){n.d[a]=3;c=1}return!!c};      // a town that is behind can catch up
  if(free("d")&&!best().fine)for(const all1 of[0,1])yield n=>{let c=0;const R=best().R;for(const a of ALL)if(n.d[a]&&(all1||R.area[a].to<R.area[a].asked-.05)){n.d[a]=0;c=1}return!!c};
}
// ---------- the guide: the best game of the computer players, read into the present state
const SAFE={h:{8:[6,7,5,4],7:[6,5,8,3],6:[5,7,8],5:[6,7],4:[3,2],3:[2],2:[3,1],1:[]},w:{6:[5,4,3,2],5:[4,2,3],4:[5,3,2],3:[2,4],2:[1],1:[]},r:{5:[4,3,2,1],4:[3,2,1],3:[2,1],2:[1,3],1:[]}};
export function guided(s,g){
  const t=s.t,e=g[t],q=keep(s);let pio=e.pio;const can=learnt(s,t);
  if(pio<0||!can.includes(pio)){pio=-1;for(let u=0;u<N&&pio<0;u++)if(can.includes(g[u].pio))pio=g[u].pio}
  if(pio<0&&can.length)pio=can.sort((x,y)=>TECH[y][2]-TECH[x][2])[0];
  q.pio=pio;const know=E.knows(s,t,pio),ok=(k,v)=>REQ[k][v].every(i=>know[i]);
  for(const k of["h","w","r"])for(const a of ALL){const v=e[k][a];q[k][a]=ok(k,v)?v:(SAFE[k][v]||[]).find(x=>ok(k,x))??s[k][a]}
  for(const a of ALL){let i=e.i[a];while(i&&!ok("i",i))i--;q.i[a]=Math.max(s.i[a],i);q.d[a]=e.d[a];if(e.f){let f=e.f[a];while(f>1&&!ok("f",f))f--;q.f[a]=f===1&&e.f[a]!==1?0:f}}
  q.link=know[TI.power]?1:0;q.gw={...e.gw};q.fire=e.fire;return q;
}
// The other worlds have best games of their own (assets/data/game-worlds.json). Each is played once and read like guide.js
const BOOK={};
const lines=text=>{let s=E.start(split(text).world);const o=[];for(const x of split(text).turns){
  const P=decodeTurn(s,x);s=E.step(s,P);const gw={},n=FIRE.map(f=>ALL.reduce((c,a)=>c+Math.max(0,P.n[K[f]*A+a]),0)),m=Math.max(...n);
  for(let k=0;k<E.NK;k++){const c=L.total(s,k,s.t-1);if(c>1e-6&&!["watermill","windmill","oilst","coal"].includes(KINDS[k]))gw[KINDS[k]]=c}
  o.push({pio:P.pio,h:s.h,w:s.w,r:s.r,i:s.i,f:s.f,d:P.d,fire:m?FIRE[n.indexOf(m)]:"woodst",gw})}return o};
export async function learn(w){
  if(!w||BOOK[w])return;
  try{const r=await fetch(new URL("../../../../assets/data/game-worlds.json",import.meta.url));if(!r.ok)throw new Error(r.status);const x=(await r.json()).worlds[w];BOOK[w]=[lines(x.g)]}catch(e){BOOK[w]=[]}
}
export const know=(w,text)=>{BOOK[w]=[lines(text)]};                      // for tests, without a page
const guides=s=>[...(BOOK[s.world||0]||[]),...GUIDE.slice(0,s.t>=L.LASTREAL?2:1)];
export const ROLES=["treasurer","engineer","forester"];
// A search that can be asked for one step at a time, so that a worker can answer in between
const sign=q=>[q.pio,q.link,q.fire,q.h.join(""),q.w.join(""),q.r.join(""),q.i.join(""),q.d.join(""),q.f.join(""),...Object.entries(q.gw).map(([k,v])=>k+v.toPrecision(4)).sort()].join("|");
export function* search(s,fix,who){
  const one=q=>({...q,d:new Uint8Array(A).fill(1)}),seeds=[...guides(s).map(g=>one(guided(s,g))),...FIRE.map(f=>keep(s,f))],seen=new Set();
  if(s.t<=L.LASTREAL){const H=L.history(s),q=keep(s);for(const k of["h","w","r","i","f"])q[k]=H[k].slice();q.pio=H.pio;q.link=H.link.some(Boolean)?1:0;seeds.splice(1,0,q)}
  let b=null;const look=q=>{const k=sign(q);if(seen.has(k))return;seen.add(k);const x=judge(s,q,fix,who,b);if(!b||x.score<b.score-1e-6)b=x};
  for(const q of seeds){look(q);yield b}
  for(let round=0;round<4;round++){
    const was=b.score;for(const f of moves(s,()=>b,fix)){const n=twin(b.q);if(f(n)===false)continue;look(n);yield b}
    if(was-b.score<1e-4)break;
  }
  b.tried=seen.size;return b;                                                              // so many different plans were compared
}
// One pioneer a decade costs nothing: when the plan needs none, take the next one of the best computer game, so that it is there later
export function complete(s,b,fix){if(b.plan.pio<0&&!(fix&&fix.pio!==undefined)){const i=guided(s,guides(s)[0]).pio;if(i>=0)b.plan.pio=i}return b}
export function solve(s,fix,who,ms=1e9){const t0=performance.now(),g=search(s,fix,who);let r=g.next(),b=r.value;while(!r.done&&performance.now()-t0<ms){r=g.next();b=r.value}return complete(s,b,fix)}
/* made by a program from /assets/js/game/council.js, sha256 6b364f39be085aec */
