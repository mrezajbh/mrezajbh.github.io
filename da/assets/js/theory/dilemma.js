// "The dilemma of six": the experiment of Milinski, Sommerfeld, Krambeck, Reed and Marotzke 2008 (https://doi.org/10.1073/pnas.0709546105) as a game against five computer players.
// Real: six players, 40 euros each, ten rounds, in each round everybody gives 0, 2 or 4 euros at the same time. With 120 euros or more in the pot everybody keeps the rest. Below that everybody loses the rest with a chance of 90, 50 or 10%.
// Rules of this page: how the five others play. Nobody has measured these four manners; only how many fair players a group has comes from the experiment.
export const SIX=6,MONEY=40,ROUNDS=10,GOAL=120,GIFTS=[0,2,4],RISK=[.9,.5,.1];
// what the 30 groups did (10 for each chance): how many reached the goal, mean of the pot and its standard error, fair players in a group (20 euros in all)
export const REAL={.9:{won:5,pot:118.2,se:1.9,fair:3.3},.5:{won:1,pot:92.2,se:9,fair:2.1},.1:{won:0,pot:73,se:4.4,fair:1.1}};
export const MANNER={
  fair:{name:"Retfærdig",say:"giver €2 i hver runde, uanset hvad der sker"},
  echo:{name:"Ekko",say:"giver det, de andre i gennemsnit gav i runden før"},
  help:{name:"Hjælper",say:"giver €4, så længe gruppen er bagud og stadig kan nå det"},
  free:{name:"Gratist",say:"giver intet, medmindre dens egne sidste euro ville afgøre det"}};
// g: {round (0 to 9), pot, risk}, me: {left: money that is left, others: what the others gave on average in the last round, flow: what all others gave together in the last round}
export function gift(kind,g,me){
  if(g.round===0)return 2;                                                                // nearly all real players began with 2 euros
  const rest=ROUNDS-g.round,late=GOAL/ROUNDS*g.round-g.pot,can=g.pot+4*SIX*rest>=GOAL,most=Math.min(4,me.left);let x=0;
  if(kind==="fair")x=2;
  if(kind==="echo")x=me.others<1?0:me.others<3?2:4;
  if(kind==="help")x=!can?0:late>0?4:2;
  // the free rider reckons: if the others go on like this, how much is missing, and is it worth it? (missing sum against the money times the chance to lose it)
  if(kind==="free"){const miss=GOAL-g.pot-me.flow*rest;x=rest<=4&&miss>0&&miss<=4*rest&&miss<g.risk*me.left?Math.min(4,2*Math.ceil(miss/rest/2)):0}
  return Math.min(x,most);
}
// the manners of a group: as many fair players as in the experiment, the others mixed by the chance to lose (rule of the page)
const MIXED={.9:["echo","help","free"],.5:["echo","echo","help","free","free","free"],.1:["echo","free"]};
export const manner=(risk,dice)=>{if(dice()<REAL[risk].fair/SIX)return"fair";const L=MIXED[risk];return L[Math.floor(dice()*L.length)]};
export class Group{
  // kinds: the manners of the players; null for the hand of the reader
  constructor(kinds,risk){this.kinds=kinds;this.risk=risk;this.round=0;this.pot=0;this.left=kinds.map(()=>MONEY);this.gave=kinds.map(()=>[])}
  // one round: everybody gives at the same time. hand: what the reader gives
  play(hand=0){const r=this.round,now=this.kinds.map((k,i)=>{if(!k)return Math.min(hand,this.left[i]);const last=r?this.gave.map(g=>g[r-1]):[],flow=r?last.reduce((a,b)=>a+b,0)-last[i]:0;return gift(k,this,{left:this.left[i],others:flow/(SIX-1),flow})});
    now.forEach((x,i)=>{this.gave[i].push(x);this.left[i]-=x;this.pot+=x});this.round++;return now}
  get over(){return this.round>=ROUNDS}get won(){return this.pot>=GOAL}
}
// ---------- the mathematics: money that a player can expect at the end, when the pot is full or not
export const expect=(gave,full,risk)=>(MONEY-gave)*(full?1:1-risk);
// The most that it is worth to give alone, so that the pot gets full: more than this, and it is better to give nothing and trust to luck
export const worth=risk=>MONEY*risk;
// Many groups of six computer players, with dice that can be thrown again (seed): how full their pots are and how many reach the goal
export function many(risk,groups=20000,seed=777){let s=seed,pot=0,won=0;const dice=()=>(s=s*48271%2147483647)/2147483647;for(let i=0;i<groups;i++){const g=new Group(Array.from({length:SIX},()=>manner(risk,dice)),risk);while(!g.over)g.play();pot+=g.pot;won+=g.won}return{pot:pot/groups,won:won/groups}}
// All ways in which six people can give 0 to 40 euros in steps of two, when each decides once for the whole game: in which of them can nobody expect more by changing alone? (Nash)
export function calm(risk){
  const top=MONEY/2,goal=GOAL/2,give=[];let ways=0;const found=[];
  // the best that one can expect when the others give s together: nothing, or exactly what is missing
  const best=s=>{const miss=Math.max(0,goal-s),none=expect(0,miss===0,risk);return miss>0&&miss<=top?Math.max(none,expect(2*miss,true,risk)):none},ok=()=>{const sum=give.reduce((a,b)=>a+b,0);return give.every(x=>expect(2*x,sum>=goal,risk)>=best(sum-x)-1e-9)};
  const go=(n,from)=>{if(n===SIX){ways++;if(ok())found.push(give.map(x=>2*x));return}for(let x=from;x<=top;x++){give[n]=x;go(n+1,x)}};go(0,0);give.length=0;return{ways,found};
}
/* made by a program from /assets/js/theory/dilemma.js, sha256 9177b484c7e7f3b6 */
