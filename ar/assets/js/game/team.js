// The team of the player in the game by the clock: the player's own figure and the advisers who have joined it at the council. They walk from town to town. Rules of the game, not facts:
//  walk:    a way takes a quarter of a year and then as long as the roads of the time allow, over land and over the sea.
//  quick:   where a person of the team stands, every work that begins there takes one year less, but at least one year (live.js).
//  moment:  a real event (moments.js) calls from its town for some years. Who stands there in time chooses what to do with it: learn from it (the library gets ahead), trade (the money of the
//           coming years comes at once), or be with the people (hearts). The engineer learns twice as much, the treasurer trades twice as well, the forester makes twice as many friends.
//  hearts:  every work that is finished makes people thankful. With enough hearts the whole country lends a hand: everything that is in work is ready at once. The more crews, the more hearts it takes.
// No page here: the module runs in tests as it does in the browser.
import {MOMENTS} from "./moments.js";
export const OPEN=6,WAYS=["learn","money","hearts"],TALENT={engineer:"learn",treasurer:"money",forester:"hearts"},GAIN={learn:.35,money:1,hearts:3};
export const need=crews=>5+crews;                                            // hearts for the helping hands
const ROAD=[170,340,550];export const walk=(km,road)=>.25+km/ROAD[road];     // years for a way: on foot and by cart, by train, by car
// how: (a, b) => years for the way; from: the year in which the game begins; save: what an earlier game kept (save())
export function createTeam({home,from=1850,how=()=>.5,save=null}){
  const list=[],seen={...save?.seen};let hearts=save?.hearts||0;
  function join(id,a=home){if(list.some(x=>x.id===id))return null;const x={id,a,b:undefined,f:1,k:list.length,t0:0,t1:0,next:-1};list.push(x);return x}
  for(const[id,a]of save?.team||[["you",home]])join(id,a);
  const of=id=>list.find(x=>x.id===id),here=a=>list.filter(x=>x.a===a&&x.b===undefined);
  // The compact save places everyone at the end of their route. Local checkpoints also carry each journey in progress.
  const town=a=>Number.isInteger(a)&&a>=0&&a<13;
  if(Array.isArray(save?.routes))for(const r of save.routes){
    const x=of(r?.id);if(!x)continue;
    const {a,b,next,t0,t1,f}=r;
    if(!town(a)||!town(b)||!(next===-1||town(next))||![t0,t1,f].every(Number.isFinite)||t1<=t0||f<0||f>1)continue;
    Object.assign(x,{a,b,next,t0,t1,f});
  }
  function start(x,b,Y){x.b=b;x.f=0;x.t0=Y;x.t1=Y+how(x.a,b);x.next=-1}
  // sends a person to town b. Who is on the way goes on to the next town first
  function go(id,b,Y){const x=of(id);if(!x)return false;if(x.b===undefined){if(x.a===b)return false;start(x,b,Y);return true}if(x.b===b){x.next=-1;return false}x.next=b;return true}
  // where a person will stand when all ways are done, and when that is
  const end=id=>{const x=of(id);return x.b===undefined?{a:x.a,y:-1}:x.next>=0?{a:x.next,y:x.t1+how(x.b,x.next)}:{a:x.b,y:x.t1}};
  // the year in which a person can be in town a, when they are sent now
  const when=(id,a,Y)=>{const x=of(id);return x.b===undefined?x.a===a?Y:Y+how(x.a,a):x.b===a?x.t1:x.t1+how(x.b,a)};
  function tick(Y){const o=[];for(const x of list){if(x.b===undefined)continue;x.f=Math.min(1,Math.max(0,(Y-x.t0)/Math.max(1e-6,x.t1-x.t0)));if(Y<x.t1)continue;const n=x.next;x.a=x.b;x.b=undefined;x.f=1;x.next=-1;if(n>=0&&n!==x.a)start(x,n,Y);else o.push(x)}return o}
  // the moments that call now: their year has come, nobody was there, and they do not wait for ever
  const open=Y=>MOMENTS.filter(m=>!seen[m.id]&&m.y>=from&&Y>=m.y&&Y<m.y+OPEN);
  const best=(m,way)=>{const l=here(m.a);return l.find(x=>TALENT[x.id]===way)||l[0]||null},twice=(m,way)=>here(m.a).some(x=>TALENT[x.id]===way)?2:1;
  function take(m,way,Y){if(!open(Y).includes(m)||!here(m.a).length||!WAYS.includes(way))return null;const w=best(m,way).id,n=twice(m,way);seen[m.id]={y:Math.floor(Y),w,c:way};if(way==="hearts")hearts+=GAIN.hearts*n;return{way,n,who:w,gain:GAIN[way]*n}}
  return{list,seen,join,of,here,go,end,when,tick,open,twice,take,get hearts(){return hearts},thank(n=1){hearts+=n},spend(n){if(hearts<n)return false;hearts-=n;return true},
    // the next moment that is still to come
    next:Y=>MOMENTS.find(m=>m.y>Y&&!seen[m.id]),
    save(live=false){
      const state={team:list.map(x=>[x.id,x.b===undefined?x.a:x.next>=0?x.next:x.b]),seen:{...seen},hearts};
      if(live)state.routes=list.filter(x=>x.b!==undefined).map(({id,a,b,next,t0,t1,f})=>({id,a,b,next,t0,t1,f}));
      return state;
    }};
}
/* made by a program from /assets/js/game/team.js, sha256 19b1f077352ddeac */
