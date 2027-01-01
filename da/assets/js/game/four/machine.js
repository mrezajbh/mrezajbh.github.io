// Four companies on one Denmark: the contests at a machine. Six machines of the laboratory (../lab/) stand ready for some years of the game, from the steam engine to the electrolysers: whoever gets the most out of one wins a point
// and the patent. The clock does not stop for them: the player goes to the machine when there is time, or sends the own engineers, who go by themselves when the years are over.
// At the machine all four work at the same time; what each of them has reached so far stands beside it. What the machines do comes from the equations of the laboratory; the years, the time at the machine, how well the
// computer companies work and what a result brings are rules of this game.
import {KINDS} from "../engine.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// experiment of the laboratory, the year in which it opens, the kinds of stations that gain from it, the three marks of its stars (lab/bench.js and lab/e-*.js; a test compares them) and what even the best hands hardly pass, seconds at the machine
export const MACHINES=[
  ["steam",1880,["coal","oilst","woodst"],[.45,.72,.95,1],75],
  ["rotor",1896,["wind"],[.85,.95,.99,1],90],
  ["pile",1957,["nuclear"],[.28,.41,.56,.7],120],
  ["sun",1976,["sun"],[.6,.73,.975,1],90],
  ["farm",2000,["sea"],[.5,.8,.95,1.05],120],
  ["cells",2026,["electro","soec"],[.8,.93,.97,1],100]];
export const OPEN=8,IDS=MACHINES.map(m=>m[0]),YEARS=MACHINES.map(m=>m[1]),of=id=>MACHINES[IDS.indexOf(id)],seconds=id=>of(id)[4];
// the machine from which a kind of station gains, or ""
export const FOR=KINDS.map(k=>(MACHINES.find(m=>m[2].includes(k))||[""])[0]);
// how good a result is among the results of this machine: 0 nothing, 1/3, 2/3 and 1 at the marks of the stars, 1.15 at the last one. So six different machines count the same
const Y=[0,1/3,2/3,1,1.15],marks=id=>[0,...of(id)[3]];
export function rank(id,top){const x=marks(id);for(let i=1;i<5;i++)if(top<=x[i])return Y[i-1]+(Y[i]-Y[i-1])*(top-x[i-1])/(x[i]-x[i-1]);return 1.15}
export const grade=(id,top)=>Math.min(1,rank(id,top)),stars=(id,top)=>of(id)[3].slice(0,3).filter(x=>top>=x-1e-9).length;
export function share(id,g){const x=marks(id);for(let i=1;i<5;i++)if(g<=Y[i])return x[i-1]+(x[i]-x[i-1])*(g-Y[i-1])/(Y[i]-Y[i-1]);return x[4]}
// how well a computer company works: calm, steady, strong (middle and spread of its grade), and what it is good at
export const HAND=[[.42,.30],[.70,.26],[.93,.15]],GOOD={engineer:["steam","pile"],treasurer:["sun","cells"],forester:["rotor","farm"],you:[]},GIFT=.07;
// the results of all four companies as shares of the best that the equations allow, 0 to 1. q: the open contest (u: two throws of the dice for each company), skill: a strength for each seat
export const hands=(L,q,skill)=>L.co.map((p,c)=>{const[m,w]=HAND[skill[c]??1];return Math.round(1e4*share(q.id,clamp(m+w*(q.u[c][0]+q.u[c][1]-1)+(GOOD[p.who].includes(q.id)?GIFT:0)+(L.runs(c,q.id)?RULE.craft.know:0),.05,1.1)))/1e4});
// what a company has reached after a part u of the time: it measures now and then, and each time it comes nearer. c and id only shift the moments
export function sofar(id,r,c,u){if(u>=1)return r;const n=7,k=Math.floor(clamp(u,0,1)*n+.37*((c*5+id.length)%3)/3);if(k<1)return 0;const f=Math.min(1,k/n);return Math.round(1e4*share(id,rank(id,r)*(1-(1-f)**2)))/1e4}
// who has won: the best result; two that differ by less than half a point of 100 share it, as in the contests for a reaction. nobody: -1
export const SAME=.005;
export function result(r){const t=Math.max(...r),l=[0,1,2,3].filter(c=>r[c]>0&&r[c]>t-SAME).sort((a,b)=>r[b]-r[a]||a-b);return{win:l[0]??-1,tie:l[1]??-1,score:r.map(x=>Math.round(1000*x)/10)}}
/* made by a program from /assets/js/game/four/machine.js, sha256 42d83bc94da4ecdf */
