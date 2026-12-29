// The three agents in a game by the clock: each plays a game of its own with the same start, the same clock, crews and rules as the player (live.js). At the turn of ten years it orders the plan that
// its goal asks for (council.js), it keeps its library at work and lets towns join as soon as its age allows it. The games are played ahead of the player, decade by decade.
// How strong the agents play is a rule of the round, chosen by the player (m.level). 2, or no level, is strong, as it always was: a plan at every turn of ten years. 1 is steady: plans only in
// the first quarter of the game's decades, after that what is ordered stays as it is. 0 is calm: no plan at all. Without a plan the same rules go on as for a player who gives no orders: the
// crews mend what the towns lack (their habit), towns join, and the library learns. Measured in whole games from 1850, each of the 13 towns once as the first town: tests/strength.test.mjs.
import * as E from "./engine.js";
import {createLive} from "./live.js";
import {search,complete} from "./council.js";
import {steps,apply} from "./agents.js";
import {g,calc,era,past} from "./state.js";
import {check,count} from "./goals.js";
import {facts,reached,old} from "./marks.js";
import {start} from "./begin.js";
import {GIFTS} from "./land.js";
const games=new Map,CLEAN={forester:2,engineer:2,treasurer:1};
export const span=m=>Math.ceil((E.N-(m.from||0))/4),plans=(m,t)=>m.level===0?false:m.level===1?t-(m.from||0)<span(m):true;      // does the agent make a plan at the turn to the ten years t?
function create(m){
  const x={T:[],marks:{},stars:0,at:-1,out:null};past();
  const see=R=>{for(const k of reached(facts(x.L.S,x.L.joined,R?null:x.L.stand(),R),x.marks)){x.marks[k]=+x.L.year.toFixed(1);x.L.hire()}};
  x.L=createLive({...start(m),habit:CLEAN[m.who],age:era,on:(e,d)=>{if(!x.L)return;if(e==="done"||e==="join")see(null);if(e==="turn"){x.T.push(d.text);x.stars+=count(check(d.S,g.path));see(d.S.last);x.out=d.S}}});for(const k of old(x.L.S,x.L.joined))x.marks[k]=0;return x;
}
// one decade of the game of agent m.who; answers where it stands then
export function* live(m){
  const key=[m.who,m.home,m.from,m.level??2,m.id].join();if(!games.has(key)){for(const k of games.keys())if(!k.endsWith(","+m.id))games.delete(k);games.set(key,create(m))}
  const x=games.get(key),L=x.L;x.out=null;if(L.S.t>=E.N)return null;const S=L.S;
  if(x.at!==S.t&&!plans(m,S.t))x.at=S.t;
  if(x.at!==S.t){
    x.at=S.t;const f=search(S,null,m.who);let r=f.next(),b=r.value;while(!r.done){yield null;r=f.next();if(r.value)b=r.value}const Q=complete(S,b,null).plan;yield null;
    if(Q.pio>=0)L.study(Q.pio);const keep=[g.S,g.P,g.R,g.last];g.S=S;g.P=E.plan(S);calc();const list=steps(S,g.P,Q);[g.S,g.P,g.R,g.last]=keep;for(const y of list){L.change(P=>apply(P,y));yield null}
  }
  while(!x.out){
    if(L.library.i<0||L.library.auto){const c=L.choices(false);if(c.length&&L.library.i<0)L.study(c[0])}
    if(L.room()>0){let b=-1;for(let a=0;a<E.A;a++)if(L.canJoin(a)&&(b<0||E.PEOPLE[a][S.t]>E.PEOPLE[b][S.t]))b=a;if(b>=0)L.join(b)}
    // the treasure of a town when a crew has nothing else to do; and at a new age, or when the game begins in a later year, the gift of its own kind
    if(L.crews.some(c=>c.state==="idle")&&!L.orders.some(o=>o.jobs.some(j=>j.state==="wait"&&!j.poor&&!(j.dumb>=0)))){const a=[...Array(E.A).keys()].find(L.canDig);if(a>=0)L.dig(a)}
    const e=era(L.S.t,L.now.last.known);if(x.age===undefined){x.age=e;if(m.from)L.gift(GIFTS[m.who])}while(x.age<e){x.age++;L.gift(GIFTS[m.who])}
    L.tick(.1,9);yield null;
  }
  const s=x.out;return{t:s.t,deg:s.deg,wel:s.wel/s.ref,stars:x.stars,marks:{...x.marks},towns:L.count,text:x.T.at(-1),net:s.last.co2.net};
}
/* made by a program from /assets/js/game/rivals.js, sha256 0eaa1925643bdc3b */
