// Four companies on one Denmark: the storm floods of 13 November 1872 and 20 October 2023. The storm, the measured heights of the water and the earth that a dike takes are those of "Defend the coast" (../flood.js, with its sources).
// In this game the clock stops on that day, and the rivals send a crew to the same coast. Who comes, how fast a crew works, and what a dike that held or broke means for a company are rules of this game (RULE.flood).
import {PLAYS,createFlood,earth,swell} from "../flood.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
const CO=[0,1,2,3],sum=l=>l.reduce((a,b)=>a+b,0);
export const DAYS=[["1872",1872.87],["2023",2023.8]],STEP=.1;
// how much a company cares for the people of a town: for its homes there, for its office, and most of all if it leads the town
const care=(L,c,a)=>(L.lead[a]===c?.5:0)+(L.co[c].on[a]?.3:0)+(L.share[c][a]||0);
// the part of the storm at which the water has come so far
const WHEN=Array.from({length:101},(_,i)=>swell(i/100)),when=x=>{if(x>=1)return 2;const i=WHEN.findIndex(v=>v>=x);return i<0?2:i/100};
// skill: how well each company does it (0 to 2). all: the computer leads the crews of the player too
export function create(L,id,skill=[1,1,1,1],all=false){
  const p=PLAYS[id],R=RULE.flood,K=CO.map(c=>p.at.map(x=>care(L,c,x[1]))),F=createFlood(id,{rivals:[1,2,3].filter(c=>K[c].some(v=>v>0)),rate:R.rate[id]}),next=F.C.map(()=>0),tick=F.tick;
  let r=(L.Z.seed*7919+ +id*104729)%2147483647||1;const rnd=()=>(r=r*48271%2147483647)/2147483647;
  // a crew of the computer looks around from time to time and runs to the place that needs it most. The calm ones only see where the water stands close to the top, the others also know how high it will come
  function think(w){
    const c=w.own,lv=skill[c],t=F.u*p.sec;if(t<next[w.i]||t<R.late[lv])return;next[w.i]=t+R.look[lv]*(.6+.8*rnd());let to=-1,best=0;
    F.P.forEach((q,i)=>{if(q.lost||!(K[c][i]>0||c===0))return;const need=earth(q.top)-q.earth,n=F.C.filter(x=>x!==w&&x.at===i).length,k=.15+K[c][i];
      const v=(lv?need>0?k/((when((q.dike-F.sea)/q.real)-F.u)*p.sec+2):0:k/(Math.max(0,q.dike-q.water)+.3))/(1+n)*(w.at===i?1.5:1);if(v>best){best=v;to=i}});
    if(to>=0&&to!==w.at)F.go(w,to);
  }
  F.care=K;F.skill=skill;F.tick=dt=>{for(const w of F.C)if(w.own||all)think(w);return tick(dt)};return F;
}
// the whole storm by the computer. all: it leads the crews of the player too
export function whole(L,id,skill,all=true){const F=create(L,id,skill,all);let n=0;while(!F.over&&n++<2000)F.tick(STEP);return F}
// how much of the earth at a place each company has moved
export const parts=q=>{const all=sum(q.by);return CO.map(c=>all>1e-9?q.by[c]/all:0)};
// what the storm leaves behind. A part of the homes of each town hangs on its dikes, each dike of a town counts alike: where one held, they move to the companies that carried its earth, each by its part of it, and whoever carried the most
// has an office there from now on. Where one broke, they leave the company that leads the town. All work in a flooded town waits
export function settle(L,F){
  const R=RULE.flood,A=[...new Set(F.P.map(q=>q.area))],lost=[...new Set(F.P.filter(q=>q.lost).map(q=>q.area))],seats=[],got=[];
  for(const a of A){
    const P=F.P.filter(q=>q.area===a),was=CO.map(c=>L.share[c][a]),gain=[0,0,0,0];let gone=0;
    for(const q of P)if(q.lost)gone+=R.homes/P.length;else{const s=parts(q),b=s.indexOf(Math.max(...s));if(s[b]>=R.least&&!L.co[b].on[a]){L.seat(b,a);seats.push([b,a])}s.forEach((v,c)=>{if(v>=R.least&&L.co[c].on[a])gain[c]+=R.homes/P.length*v})}
    const l=L.lead[a];if(l>=0)L.share[l][a]-=Math.min(L.share[l][a],gone);
    // the homes that move are first those without a company, then some of every company
    const all=sum(CO.map(c=>L.share[c][a])),more=sum(gain),rest=Math.min(all,Math.max(0,more-Math.max(0,1-all)));for(const c of CO)L.share[c][a]+=gain[c]-(all>1e-9?rest*L.share[c][a]/all:0);
    CO.forEach(c=>{const x=L.share[c][a]-was[c];if(Math.abs(x)>=5e-4||gain[c])got.push([c,a,Math.round(1e3*x)/1e3])});
  }
  L.flag();return{id:F.id,held:F.held,of:F.P.length,places:F.P.map(q=>[q.n,q.area,q.lost?0:1,...q.by.map(v=>Math.round(v*10)/10)]),lost,seats,got,wait:L.halt(lost,R.halt)};
}
/* made by a program from /assets/js/game/four/flood.js, sha256 ab9dc9a0e62fc595 */
