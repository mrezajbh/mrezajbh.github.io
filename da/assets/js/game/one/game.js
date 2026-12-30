// One Denmark: the course of a game. year by year; whatever asks for a decision comes back as a "moment" that the page (or a test) answers.
import * as R from "./rules.js";
import * as C from "./council.js";
import * as W from "./week.js";
import {think,lever,woo,tidy} from "./minds.js";
export function begin(o={}){if(o.mol)return R.HOOK.begin(o);const S=R.create(o);C.fate(S);const q=R.copy(S);R.year(q,true);S.last=q.last;return S}      // the first year counted ahead, so that the first orders know the market
const rivals=(S,me)=>[0,1,2,3].filter(c=>c!==me).sort((a,b)=>R.homesOf(S,a)-R.homesOf(S,b));
// one year goes by; the computer companies give their orders; answers the moments that wait for the player
// every five years a line is kept for the charts of the end: year, homes of the four companies in parts of a thousand, CO2 so far, points
export const row=S=>[S.y,...[0,1,2,3].map(c=>Math.round(1000*R.homesOf(S,c))),Math.round(S.used*10)/10,...[0,1,2,3].map(c=>R.points(S,c)),...(S.mol?R.HOOK.row(S):[])];      // one line of the history; the end of a game shows the homes as they are after the last week
const note=S=>{(S.hist??=[]).push(row(S))};
export function tick(S,me=0){R.year(S);if(S.y%5===0)note(S);if(me>=0)serve(S,me);for(const c of rivals(S,me)){lever(S,c);tidy(S,c);if(S.mol)R.HOOK.change(S,c);think(S,c,S.level);woo(S,c)}return moments(S)}
// orders of the player that wait for money or for a crew: the first in line goes first; an order that has become impossible is taken off and told
export const ask=(S,c,o)=>o.l!==undefined?R.mayLine(S,c,o.l):R.may(S,c,o.k,o.r,o.over||0,o.src);
export const order=(S,c,o)=>o.l!==undefined?R.line(S,c,o.l):R.build(S,c,o.k,o.r,o.over||0,o.src);
export function wait(S,c,o){const q=S.co[c].queue;if(q.length>=R.RULE.queue||q.some(x=>x.l===o.l&&x.k===o.k&&x.r===o.r))return false;q.push(o);return true}
export function serve(S,c){const q=S.co[c].queue;while(q.length){const m=ask(S,c,q[0]);if(m.ok){S.news.push(["begun",{...q[0],c}]);order(S,c,q.shift());continue}if(m.why==="money"||m.why==="crew")break;S.news.push(["late",{...q.shift(),c,why:m.why}])}}
export function moments(S){const l=[],s=C.sign(S),m=S.done["m"+S.y]?null:C.matter(S);if(s)l.push(s);if(m)l.push(m);return l}
// ---------- answers. me: the player's company, -1 when only computers play
export function answerSign(S,m,me,w){C.choose(S,m.id,[0,1,2,3].map(c=>c===me?w:C.way(S,c,m.id)))}
// the companies choose one after the other; until: stop before the player
export function draftStep(S,m,me,pick){for(const c of m.order){if(m.took&&m.took[c]!==undefined)continue;m.took=m.took||{};if(c===me&&pick===undefined)return c;
    const left=m.cards.filter(k=>!Object.values(m.took).includes(k));let k;if(c===me){k=pick;pick=undefined}else{k="money";let b=.2;for(const x of left){const v=C.like(S,c,x)*(.85+.3*R.random(S));if(v>b){b=v;k=x}}}
    m.took[c]=k;C.take(S,c,k)}
  S.done["m"+S.y]=1;return-1}
export function answerLot(S,m,me,mine){const bids=[0,1,2,3].map(c=>c===me?mine:C.bid(S,c,m));const x=C.sell(S,m,bids);x.bids=bids;S.done["m"+S.y]=1;return x}
export function answerLaw(S,m,me,yes,talk=0,paid=[]){const sides=[0,1,2,3].map(c=>c===me?(yes?1:0):paid.includes(c)?(yes?1:0):m.think[c]>0?1:0);
  for(const c of paid){const p=C.bribe(S,m,c,yes);if(p>0){S.co[me].money-=p;S.co[c].money+=p}}if(me>=0&&talk)S.co[me].trust=Math.max(0,S.co[me].trust-C.speech.trust*Math.abs(talk));
  const r=C.count(m,sides,talk);r.sides=sides;r.step=C.pass(S,m,r.pass);S.done["m"+S.y]=1;return r}
export function answerWeek(S,m,me,mine){const f=W.forecast(S),res=[0,1,2,3].map(c=>c===me?mine:W.reserveOf(S,c,f)),x=W.week(S,res);W.after(S,x);x.won=R.crown(S,x);S.done["m"+S.y]=1;return x}
// level 2: the contest for a reaction, the tender of 2023, and a claim that hangs on a matter (the rules stand in mol.js)
export const answerRace=(S,m,me=-1)=>R.HOOK.answerRace(S,m,me),answerTender=(S,m,me=-1,ask=null)=>R.HOOK.answerTender(S,m,me,ask),answerClaim=(S,m,me=-1,call=null)=>R.HOOK.answerClaim(S,m,me,call);
export const over=S=>S.used>R.limit(S)?"lost":S.y>=R.Y1&&S.done["m"+R.Y1]?"end":"";
// the order of the end: crowns, then homes
export const table=S=>[0,1,2,3].map(c=>({c,points:R.points(S,c),homes:R.homesOf(S,c)})).sort((a,b)=>b.points-a.points||b.homes-a.homes);
// a whole game of computer companies, for tests and for the balance
export function auto(S,o={}){const log=o.log||(()=>{});
  while(!over(S)){const ms=tick(S,-1);for(const m of ms){let x;if(m.claim)answerClaim(S,m);if(m.type==="race")x=answerRace(S,m);else if(m.type==="tender")x=answerTender(S,m);else if(m.type==="sign")answerSign(S,m,-1);else if(m.type==="draft")draftStep(S,m,-1);else if(m.type==="lot")x=answerLot(S,m,-1);else if(m.type==="law")x=answerLaw(S,m,-1);else x=answerWeek(S,m,-1);log(S,m,x)}if(o.year)o.year(S);if(S.y>=R.Y1)break}
  return S}
/* made by a program from /assets/js/game/one/game.js, sha256 a7d10da8e47a4b9d */
