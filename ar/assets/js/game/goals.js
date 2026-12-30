import{$D,$P}from"../i18n.js";// Three advisers, three goals: each of them gives a star for a decade in which its goal is reached. The stars are a rule of the page, not of the engine: they change no number of a game.
//  treasurer: the living standard is at least 99% of that of the real Danes (the same goal as at the end of the game)
//  engineer:  all 13 towns live as well as their time allows
//  forester:  less greenhouse gas than the real Denmark in the same decade. From the 2020s on the goal follows the Climate Act of Denmark: 70% less in 2030 than in the 1990s,
//             in the 2030s half of what is left then, and in the 2040s nothing
import * as E from "./engine.js";
import {ROLES,rates} from "./council.js";
import {mt,pct} from "./fmt.js";
export {ROLES};
export const TOP=3,LAW=.3;
export const limit=(t,path)=>t<17?path[t]:t===17?LAW*path[14]:t===18?LAW/2*path[14]:0;
export const onTime=s=>s.clock.reduce((n,c)=>n+(c>=Math.min(2020,1850+10*s.t)-.05?1:0),0);
export const life=s=>s.ref?s.wel/s.ref:1;
// s: the state at the end of a decade (its last = that decade); path: the greenhouse gases of the real Denmark, Mt a year
export function check(s,path){const R=s.last,t=R.t,l=limit(t,path);return{treasurer:life(s)>=.99-1e-9,engineer:onTime(s)===E.A,forester:l>0?R.co2.net<l-5e-4:R.co2.net<=1e-9}}
export const count=c=>ROLES.reduce((n,w)=>n+(c[w]?1:0),0);
// two numbers with as many digits as it takes to tell them apart
const apart=(a,b)=>{let x=mt(a),y=mt(b);for(let d=2;x===y&&d<4&&Math.abs(a-b)>1e-9;d++){x=a.toFixed(d);y=b.toFixed(d)}return[x,y]};
// each goal in a few words, and where the state stands: [name of the goal, the goal, now]
export function aims(s,path){
  const R=s.last,t=R.t,l=limit(t,path),[now,goal]=apart(R.co2.net,l),w=life(s);
  // for the narrow bar of the aims the forester's goal comes a second time without its unit (brief), with a note when goal and state read the same (same)
  const f=["الغازات في السنة",l>0?`أقل من ⁨${$D(goal)} Mt⁩`:"لا شيء باقٍ",`⁦${$D(now)} Mt⁩`];f.brief=l>0?`أقل من ${$D(goal)}`:"لا شيء باقٍ";f.same=l>0&&goal===now;
  return{treasurer:["مستوى المعيشة","99% أو أكثر",pct(w,w>.995&&w<1.005||w>=.985&&w<.99?1:0)],engineer:["بلدات في موعدها","الـ 13 كلها",`${$D(onTime(s))} من 13`],forester:f};
}
// the forester's goal beside two Denmarks at the same turn (denmarks.js): [the goal, the first state, the second state], all three with the same number of digits,
// as many as it takes to tell each state from the goal
export function beside(a,b,path){
  const l=limit(a.last.t,path),v=[a.last.co2.net,b.last.co2.net,l],near=x=>x[0]===x[2]&&Math.abs(v[0]-l)>1e-9||x[1]===x[2]&&Math.abs(v[1]-l)>1e-9;let x=v.map(mt);
  for(let d=2;d<4&&near(x);d++)x=v.map(n=>n.toFixed(d));
  return[l>0?`أقل من ⁨${$D(x[2])} Mt⁩`:"لا شيء باقٍ",`⁦${$D(x[0])} Mt⁩`,`⁦${$D(x[1])} Mt⁩`];
}
// what they think of a change, from their measures before and after it: 1 likes it, -1 does not, 0 does not mind. They look twenty years ahead (council.js), so with it comes
// what the change does in the decade after this one: money and greenhouse gases, if that one goes on as before
const FELT=.005;
export function likes(was,now){const o={};for(const w of ROLES){const d=was[w]-now[w];o[w]=d>FELT?1:d<-FELT?-1:0}o.ask=now.then?now.then[0]-was.then[0]:0;o.net=now.then?now.then[1]-was.then[1]:0;return o}
/* made by a program from /assets/js/game/goals.js, sha256 0663ef4f83d9ccdf */
