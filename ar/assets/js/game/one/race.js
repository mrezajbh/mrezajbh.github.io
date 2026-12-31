// One Denmark, level 2: the contest for a reaction. In the year of a reaction all four companies get the same reactor and four trials to find its best point.
// What a trial gives was counted beforehand by models made from published equations (tools/game/one-reactions.mjs writes react-data.js); nothing is drawn by lot there.
// Rules of this game are only: the years of a contest, the number of trials, where exactly a vessel breaks (between its tested limit and the last mark, by lot), the prize, and how the computer companies search.
import {RX} from "./react-data.js";
import {random} from "./rules.js";
import {BEGIN,RING} from "../../../../../assets/js/game/one/mol-start.js";

export const CONTEST={1891:"water",1905:"arc",1913:"ammonia",1950:"gas",2007:"cell",2012:"methanol",2035:"plasma"};
export const IDS=Object.values(CONTEST),ROUNDS=4;
// ---------- the equation: atoms cannot get lost
export const ATOMS={H2:{H:2},O2:{O:2},N2:{N:2},H2O:{H:2,O:1},NO:{N:1,O:1},NH3:{N:1,H:3},CO:{C:1,O:1},CO2:{C:1,O:2},CH4:{C:1,H:4},CH3OH:{C:1,H:4,O:1}};
export const sides=id=>RX[id].eq.map(s=>s.map(x=>x[0]));                              // names of the molecules on the left and on the right
export function atoms(id,n){const s=sides(id),o=[{},{}];let i=0;s.forEach((l,k)=>l.forEach(m=>{const f=n[i++];for(const a in ATOMS[m])o[k][a]=(o[k][a]||0)+f*ATOMS[m][a]}));return o}       // n: how many of each molecule, left ones first
export const even=(id,n)=>{const[a,b]=atoms(id,n);return n.every(x=>x>0)&&Object.keys({...a,...b}).every(k=>(a[k]||0)===(b[k]||0))};
export const right=id=>RX[id].eq.flat().map(x=>x[1]);                                 // the smallest whole numbers
// gas molecules on each side: more pressure pushes towards the side with fewer of them
export const count=id=>RX[id].eq.map(s=>s.reduce((n,x)=>n+x[1],0));

// ---------- help that goes away, the first place of the ring, and the bet
export const ring=id=>RING[id]||RX[id].ring||[RX[id].x.at.length>>1,RX[id].y.at.length>>1];      // where the ring stands before the first trial: a place from which the first sentence teaches something (proposed by the maps; RING in mol-start.js where another place near by makes a better contest)
export const HELP=[3,3,2,2,1,1,0];                // how much help the screen gives in the seven contests; S.mol.hint adds to it what the player has shown (rule, see answerRace in mol.js)
export const hint=(S,id)=>Math.max(0,Math.min(3,HELP[IDS.indexOf(id)]+(S.mol&&S.mol.hint||0)));
// the bet before the first trial: what will hold the reaction back at the first place of the ring? ask: three reasons that occur on this map, right: the true one. A reason whose way out would help more than the true one is not asked: that answer would not be wrong
function ask(S,id,[i,j]){const w=RX[id].why,right=w[j][i],n={};w.flat().forEach(k=>n[k]=(n[k]||0)+(k==="both"?0:1));const at=k=>{const[a,b]=RX[id].way[k]||[0,0];return(RX[id].score[j+b]||[])[i+a]??-1},l=[right,...Object.keys(n).filter(k=>k!==right&&(at(k)<=at(right)||at(k)<=RX[id].score[j][i])).sort((a,b)=>n[b]-n[a]).slice(0,2)];for(let a=l.length-1;a>0;a--){const b=Math.floor(random(S)*(a+1));[l[a],l[b]]=[l[b],l[a]]}return{ask:l,right}}
export const bet=(m,reason)=>{m.bet.me=reason;return reason===m.bet.right};

// ---------- the contest. at: the first notch at which the vessel breaks (nobody knows it), null: nothing can break
export function race(S,id){const l=RX[id].limit;let at=null;if(l)at=l.safe+l.dir*(1+Math.floor(random(S)*(Math.abs(l.last-l.safe)+1)));const start=ring(id);return{type:"race",y:S.y,id,at,round:0,rounds:ROUNDS,more:-1,trials:[[],[],[],[]],hint:hint(S,id),start,bet:ask(S,id,start)}}
export const breaks=(m,i,j)=>{const l=RX[m.id].limit;if(!l||m.at===null)return false;const v=l.axis==="x"?i:j;return l.dir>0?v>=m.at:v<=m.at};
export const risky=(id,i,j)=>{const l=RX[id].limit;if(!l)return 0;const v=((l.axis==="x"?i:j)-l.safe)*l.dir,n=Math.abs(l.last-l.safe)+1;return v<=0?0:Math.min(1,v/n)};              // the chance that this point lies beyond the limit
export function trial(m,i,j){const r=RX[m.id];if(breaks(m,i,j))return{i,j,round:m.round,burst:1,score:0};return{i,j,round:m.round,burst:0,got:r.got[j][i],can:r.can[j][i],score:r.score[j][i],why:r.why[j][i]}}
export const best=l=>l.reduce((a,x)=>!x.burst&&(!a||x.score>a.score)?x:a,null);
// one round: every company makes one trial at the same time. Everybody sees where the others tried and hears a bang; what came out stays the secret of each company until the end. mine: [i,j] of the player's company me (-1: only computers play)
export function step(S,m,me=-1,mine=null){const o=[0,1,2,3].map(c=>{const[i,j]=c===me?mine:rival(S,m,c);return{c,...trial(m,i,j)}});o.forEach(x=>m.trials[x.c].push(x));m.round++;return o}
// the one trial more for whoever had the equation right at once
export function extra(m,me,mine){const x={c:me,...trial(m,mine[0],mine[1])};m.trials[me].push(x);m.round++;return x}
// who has won: the best trial. Two results that differ by less than SAME points (of 100) are equal: then the two that were there first share the patent. win: the earlier one (-1: nobody has a result), tie: the other one or -1. score: best of each company, 0 to 100
export const SAME=.5;
export function result(m){const b=m.trials.map(best),score=b.map(x=>x?x.score:0),top=Math.max(...score),l=[0,1,2,3].filter(c=>b[c]&&score[c]>top-SAME).sort((p,q)=>b[p].round-b[q].round||score[q]-score[p]||p-q);return{win:l[0]??-1,tie:l[1]??-1,best:b,score}}

// ---------- how a computer company searches: it knows what the player knows, that is the results of its own trials, the points where the others tried, and every bang; and it knows some chemistry: which way leads out of a limit
const WAY={slow:[1,0],far:[-1,0],back:[0,1],leak:[1,0],heat:[-1,1],hot:[-1,0],cold:[1,0],steam:[0,-1],dry:[0,-1],side:[-1,1],both:[0,0]};
export const wayOf=(id,why)=>(RX[id].way&&RX[id].way[why])||WAY[why]||[0,0];
const DARE={engineer:.3,treasurer:.2,forester:.2,you:.3};      // how much risk a character takes. Where it begins on the map stands in BEGIN (mol-start.js), found by tools/game/one-mol-balance.mjs: near the best point for the reactions that a character is good at, farther away for the others
export const GOOD={engineer:{arc:2,plasma:2,ammonia:1},treasurer:{ammonia:2,gas:2,cell:1},forester:{water:2,methanol:2,cell:2},you:{water:1,arc:1,ammonia:1,gas:1,cell:1,methanol:1,plasma:1}};      // 2: its best reactions, 1: good, else: fair
export const SKILL=[{know:.35,blur:14,slip:.45},{know:.7,blur:7,slip:.16},{know:.95,blur:3,slip:0}];           // calm, steady, strong: how often it reads the reason rightly, how far it misjudges (points), how often a trial goes just anywhere near by
export const RIVALS={at:null,equal:false};       // for the tool that looks for BEGIN, and for games in which the computer plays all four seats: there company 0 is as good as the others
export function rival(S,m,c){
  const r=RX[m.id],nx=r.x.at.length,ny=r.y.at.length,o=S.co[c],k=SKILL[S.skill?S.skill[c]:c||RIVALS.equal?S.level??2:0],st=RIVALS.at||BEGIN[m.id]&&BEGIN[m.id][o.style]||[.5,.5],dare=(DARE[o.style]??.3)+((GOOD[o.style]||{})[m.id]===2?.2:0),rnd=()=>random(S),mine=m.trials[c],all=m.trials.flat().filter(x=>x.round<m.round);
  const cell=(u,v)=>[Math.max(0,Math.min(nx-1,Math.round(u))),Math.max(0,Math.min(ny-1,Math.round(v)))];
  const safe=([i,j])=>{let q=risky(m.id,i,j);const l=r.limit;if(l){const v=x=>l.axis==="x"?x[0]:x[1],w=v([i,j]);for(const t of all){const z=v([t.i,t.j]);if(t.burst&&(l.dir>0?w>=z:w<=z))return 1;if(!t.burst&&(l.dir>0?w<=z:w>=z))q=0}}return q};       // what the trials of all have shown about the vessel
  if(!mine.length){let p=cell(st[0]*(nx-1)+(rnd()-.5)*3,st[1]*(ny-1)+(rnd()-.5)*2),n=0;while(safe(p)>dare&&n++<20)p=r.limit.axis==="x"?cell(p[0]-r.limit.dir,p[1]):cell(p[0],p[1]-r.limit.dir);return p}
  const good=mine.filter(x=>!x.burst),b=best(good);if(!b)for(let n=0;;n++){const p=cell(rnd()*(nx-1),rnd()*(ny-1));if(safe(p)<=dare||n>50)return p}
  if(rnd()<k.slip)for(let n=0;n<30;n++){const p=cell(b.i+(rnd()-.5)*5,b.j+(rnd()-.5)*4);if(safe(p)<=dare&&!mine.some(x=>x.i===p[0]&&x.j===p[1]))return p}
  const w=wayOf(m.id,b.why),wise=rnd()<k.know?1:0,R=Math.max(1,3.5-m.round);let top=null;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(mine.some(x=>x.i===i&&x.j===j))continue;const di=i-b.i,dj=j-b.j,d=Math.hypot(di,dj);if(d>R+1.5)continue;const q=safe([i,j]);if(q>dare)continue;
    let a=0,n=0;for(const t of good){const h=1/((t.i-i)**2+(t.j-j)**2);a+=h*t.score;n+=h}                             // near a good trial it is probably good too
    const v=a/n+wise*9*((di*w[0]+dj*w[1])/(d||1))-6*q*(b.score/100)-1.2*Math.max(0,d-R)+k.blur*(rnd()-.5);if(!top||v>top.v)top={v,i,j}}
  return top?[top.i,top.j]:[b.i,b.j]}
/* made by a program from /assets/js/game/one/race.js, sha256 f945db73f8a451ca */
