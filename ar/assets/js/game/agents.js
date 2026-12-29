// The agents that play on the map beside the player. Each looks for its move by playing the decade in the rules (engine.js) again and again; none of them changes a rule or sees more than the player can.
//  move:  a member of the council compares the plan on the map with its own plan of the decade (council.js) and takes the step that helps its goal most
//  wish:  the mayors look for the one new thing that helps their town and the country most, by the measure of the engineer
//  race:  each of the three also plays a game of its own, decade by decade, beside the player
//  crews: the foreman sends builders who have nothing new to make to the towns where they help most
import {G} from "./data.js";
import * as E from "./engine.js";
import {rate,search,complete} from "./council.js";
import {encodeTurn} from "./code.js";
import * as B from "./pieces.js";
import {g,A,NK,K,ALL,KINDS,REQ,copyP,calc} from "./state.js";
import {sum} from "./fmt.js";
// ---------- the steps that lead from the plan P to the plan Q: one piece each, with the towns that get it
export function steps(s,P,Q){
  const o=[],t=s.t,p=E.PEOPLE.map(x=>x[t]),all=sum(p);
  if(Q.pio>=0&&P.pio!==Q.pio)o.push({id:"p"+Q.pio,areas:[],size:.02});
  for(const k of["h","i","w","r","f","d"]){const c=new Map;for(const a of ALL)if(P[k][a]!==Q[k][a]){const v=Q[k][a];if(!c.has(v))c.set(v,[]);c.get(v).push(a)}for(const[v,areas]of c)o.push({id:k+v,areas,size:(k==="d"?.05:.5)*sum(areas.map(a=>p[a]))/all+(k==="d"?0:.3)})}
  {const l=ALL.length&&[...Q.link].map((x,i)=>x&&!P.link[i]?i:-1).filter(i=>i>=0);if(l.length)o.push({id:"link",areas:[],links:l,size:.6})}
  for(let k=0;k<NK;k++){const n=ALL.map(a=>Q.n[k*A+a]-P.n[k*A+a]),up=ALL.filter(a=>Q.n[k*A+a]>0&&n[a]>0),shut=ALL.filter(a=>Q.n[k*A+a]<0&&P.n[k*A+a]===0);
    if(up.length)o.push({id:"k"+k,areas:up,n:up.map(a=>Q.n[k*A+a]-Math.max(0,P.n[k*A+a])),size:sum(up.map(a=>E.price(k,t,n[a]*E.unitOf(k,a,t),a)))/(g.last?g.last.purse:1e4)+.05});if(shut.length)o.push({id:"k"+k,areas:shut,shut:shut.map(a=>Q.n[k*A+a]),size:.2})}
  // what needs the pioneer of this decade takes the pioneer along
  if(Q.pio>=0&&P.pio!==Q.pio)for(const x of o){const p=B.parse(x.id);if((p.k==="n"?E.PNEED[p.v]:"hwrif".includes(p.k)?REQ[p.k][p.v]:[]).includes(Q.pio)&&!g.last?.known[Q.pio])x.pio=Q.pio}
  return o.sort((x,y)=>y.size-x.size);
}
export function apply(P,x){
  const p=B.parse(x.id);if(x.pio!==undefined)P.pio=x.pio;if(p.k==="pio")P.pio=p.v;else if(p.k==="link")for(const i of x.links)P.link[i]=1;
  else if(p.k==="n")x.areas.forEach((a,i)=>{const j=p.v*A+a;P.n[j]=x.shut?x.shut[i]:Math.max(0,P.n[j])+x.n[i]});else for(const a of x.areas)P[p.k][a]=p.v;return P;
}
// The best step of an agent whose own plan is Q; null when nothing of its plan helps any more. Some steps help only together (electric cars and the wind that drives them):
// when no step alone helps but the whole plan does, the agent begins with the step that costs least on the way
export function* move(s,P,Q,who,not=[]){                                    // not: what was proposed already and is not wanted
  g.S=s;g.P=P;calc();let b=null;const v0=rate(s,P,who),L1=steps(s,P,Q).filter(x=>!not.includes(x.id)).slice(0,18);for(const x of L1){const v=rate(s,apply(copyP(P),x),who);if(!b||v<b.v)b={v,x};yield null}
  if(!b)return null;if(b.v<v0-1e-6)return{...b.x,gain:v0-b.v};const all=copyP(P);for(const x of L1)apply(all,x);return rate(s,all,who)<v0-1e-4?{...b.x,gain:0}:null;
}
// ---------- the mayors
const OLD=new Set(["h0","h1","h2","w0","w1","w2","w3","r0","r1","r2","f0"]);
export function* wish(s,P,most=3){
  g.S=s;g.P=P;calc();const v0=rate(s,P,"engineer",false),L1=[];
  for(const tab of["homes","work","travel","land","power","ptx"])for(const p of B.cards(tab))if(!p.from&&p.k!=="link"&&!(s.t>=12&&(OLD.has(p.id)||p.k==="n"&&["coal","oilst","windmill","watermill"].includes(KINDS[p.v])))&&B.canAll(p))L1.push(p);
  const good=[];for(const p of L1){good.push([v0-rate(s,B.put(copyP(P),p,-1),"engineer",false),p]);yield null}good.sort((x,y)=>y[0]-x[0]);
  const best=[];for(const[,p]of good.filter(x=>x[0]>0).slice(0,5))for(const a of ALL){if(!B.can(p,a))continue;const v=v0-rate(s,B.put(copyP(P),p,a),"engineer",false);if(v>1e-6)best.push({v,a,id:p.id});yield null}
  best.sort((x,y)=>y.v-x.v);const o=[],n={};for(const x of best){if(o.some(y=>y.a===x.a)||n[x.id])continue;n[x.id]=1;o.push(x);if(o.length>=most)break}return o;
}
// ---------- the foreman: how many crews work in each town. The second crew brings a quarter of the ten years more, the third a twelfth
export function* crews(s,P){
  g.S=s;g.P=P;calc();const c=P.crew?P.crew.slice():new Uint8Array(A).fill(1),busy=B.busy(P),w=new Set(busy),v0=rate(s,P,"engineer",false),gain=[];let free=0;for(const a of ALL)if(!w.has(a)){free+=c[a];c[a]=0}
  for(const a of busy){const Q=copyP(P);Q.crew=(P.crew||new Uint8Array(A).fill(1)).slice();const d=E.CREW[Q.crew[a]];Q.crew[a]=Math.min(3,Q.crew[a]+1);const f=E.CREW[Q.crew[a]]-d;gain[a]=f>0?(v0-rate(s,Q,"engineer",false))/f:0;yield null}
  // from the nearest town where nothing new is made; who is not needed stays at home
  const home=P.crew?P.crew.slice():new Uint8Array(A).fill(1),near=(a,b)=>G.links.some(x=>x.includes(a)&&x.includes(b))?0:1+Math.hypot((G.areas[a].lon-G.areas[b].lon)*.56,G.areas[a].lat-G.areas[b].lat);                            // .56: the cosine of 56 degrees north
  while(free>0){let b=-1,bv=1e-9;for(const a of busy)if(c[a]<3){const v=gain[a]*(E.CREW[c[a]+1]-E.CREW[c[a]]);if(v>bv){bv=v;b=a}}if(b<0)break;c[b]++;free--;let s0=-1;for(const a of ALL)if(!w.has(a)&&home[a]>0&&(s0<0||near(a,b)<near(s0,b)))s0=a;home[s0]--}
  for(const a of ALL)if(!w.has(a))c[a]=home[a];
  const Q=copyP(P);Q.crew=c;return rate(s,Q,"engineer",false)<v0-1e-6?c:null;                                           // null: they stand well already
}
// ---------- the race: one of the three plays the next decade of its own game; answers the state after it and its choices as text
export function* race(s,who){const f=search(s,null,who);let r=f.next(),b=r.value;while(!r.done){yield null;r=f.next();if(r.value)b=r.value}const P=complete(s,b,null).plan;return{S:E.step(s,P),x:encodeTurn(s,P)}}
export const JOBS={race:m=>race(m.s,m.who),move:m=>move(m.s,m.P,m.Q,m.who,m.not),wish:m=>wish(m.s,m.P),crews:m=>crews(m.s,m.P)};
/* made by a program from /assets/js/game/agents.js, sha256 23a3d7b96e5176eb */
