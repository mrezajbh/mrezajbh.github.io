// One Denmark: the hardest week at the end of an age. 56 steps of three hours with the real wind, sun and use of a week of 2025, against the stations that the companies have.
import * as E from "../engine.js";
import {G} from "../data.js";
import * as R from "./rules.js";
const{KIND,SHAPE,NC,NR,clamp,sum}=R;
export const STEPS=56;
// the six weeks of 2025 with the largest need that wind did not cover (first step of three hours; found by adding up the need minus half the wind of 2025)
export const WEEKS=[43*8,66*8,308*8,110*8,27*8,53*8];
export const reserveCost=(S,c,x)=>{const t=R.dec(S.y),std=t<5?"st":t<13?"co":"ga";return x*(S.last?S.last.acc[c].need:0)*R.cap(std,t)*1000*(R.crf(R.RULE.fair,R.lasts(std,t))+R.upkeep(std,t))/1e6*.45};      // a reserve for one winter costs a little less than half a year of a common station (rule)
export function forecast(S){                                           // what the company knows before: need and own power in every step, without the accident
  const age=R.age(S.y-1),w=WEEKS[(age*7+S.seed)%WEEKS.length];return run(S,w,[0,0,0,0],[])}
// the largest stations of the country stop for a day: one in the first ages, more in the later ones
export function accidents(S){const l=S.plants.filter(p=>KIND[p.k].firm&&p.k!=="ba"&&!KIND[p.k].mol).sort((a,b)=>b.mw-a.mw||a.id-b.id),from=12+Math.floor(R.random(S)*24);const n=R.RULE.hits[R.age(S.y-1)];return l.slice(0,Math.ceil(n)).map((p,i)=>({id:p.id,c:p.c,k:p.k,r:p.r,mw:p.mw,part:Math.min(1,n-i),from,to:from+8}))}      // part: how much of it is gone
export const accident=S=>accidents(S)[0]||null;
export function week(S,reserve){const age=R.age(S.y-1),w=WEEKS[(age*7+S.seed)%WEEKS.length],hits=accidents(S);const x=run(S,w,reserve,hits);x.hits=hits;x.hit=hits[0]||null;return x}
function run(S,w,reserve,hits){
  const y=S.y,e=R.grid(y),cold=R.RULE.frost[R.age(y-1)],g=R.joined(S),own=S.h.map(h=>h.map((x,r)=>x*R.needOf(r,y))),steps=[],dark=[0,0,0,0],short=[0,0,0,0],top=[0,0,0,0],lent=[0,0,0,0],bat=S.plants.map(p=>p.k==="ba"?p.mw*4:p.k==="hy"?p.mw*R.HOOK.hours:0),groups=[...new Set(g)],ext=reserve.map((x,c)=>x*sum(own[c]));
  // what every station gives in each step: wind and sun by the week, the others what can be relied on
  const give=S.plants.map(p=>{if(p.k==="fx"||p.k==="ba"||KIND[p.k].mol)return null;const k=SHAPE[p.k]||(p.k==="wm"?"wind":0);if(!k)return R.firm(p,y,S);const s=E.shape(k,R.EAST[p.r],Math.max(300,Math.round(p.flh))),x=k==="sea"?G.areas[p.r].seaf||1:k==="sun"?1:G.areas[p.r].wind||1;return Float64Array.from({length:STEPS},(_,i)=>p.mw*Math.min(1,s[(w+i)%2920]*x))}),all=sum(own.map(o=>sum(o)));
  for(let i=0;i<STEPS;i++){
    const h=(w+i)%2920,u=(1+(E.USE[h]-1)*e)*cold,need=own.map((o,c)=>sum(o)*u*(S.co[c].perk.meter?.94:1)),have=[0,0,0,0],lost=[0,0,0,0],owe=[0,0,0,0],out=new Array(NR).fill(0);
    for(const q of groups){
      const n=own.map((o,c)=>{let s=0;for(let r=0;r<NR;r++)if(g[r]===q)s+=o[r];return s*u*(S.co[c].perk.meter?.94:1)}),f=[0,0,0,0];
      S.plants.forEach((p,j)=>{const v=give[j];if(v===null||g[p.r]!==q)return;const out=hits.length&&i>=hits[0].from&&i<hits[0].to&&hits.find(q=>q.id===p.id),on=out?1-out.part:1;if(on>0)f[p.c]+=on*(v.length?v[i]:v)});
      own.forEach((o,c)=>{const t=sum(o);if(t)f[c]+=ext[c]*sum(o.map((x,r)=>g[r]===q?x:0))/t});
      S.plants.forEach((p,j)=>{if(p.k!=="ba"&&p.k!=="hy"||g[p.r]!==q)return;const d=n[p.c]-f[p.c];if(d>0&&bat[j]>0){const x=Math.min(p.mw,bat[j]/3,d);bat[j]-=x*3;f[p.c]+=x}else if(d<0&&p.k==="ba"&&bat[j]<p.mw*4){const x=Math.min(p.mw,-d,(p.mw*4-bat[j])/3);bat[j]+=x*3;f[p.c]-=x}});
      const sh=n.map((x,c)=>Math.max(0,x-f[c])),sp=n.map((x,c)=>Math.max(0,f[c]-x)),miss=Math.max(0,sum(sh)-sum(sp)),tot=sum(sh);
      for(let c=0;c<NC;c++){have[c]+=f[c];owe[c]+=sh[c];if(tot>0&&sum(sp)>0)lent[c]+=sp[c]/sum(sp)*Math.min(tot,sum(sp));if(tot>0){const x=S.law.pool?miss*n[c]/(sum(n)+1e-9):miss*sh[c]/tot;lost[c]+=x;if(x>0)for(let r=0;r<NR;r++)if(g[r]===q)out[r]+=x/(n[c]+1e-9)*own[c][r]}}
    }
    for(let c=0;c<NC;c++)if(need[c]>0){dark[c]+=lost[c]/need[c]/STEPS;short[c]+=owe[c]/need[c]/STEPS;top[c]=Math.max(top[c],owe[c]-lost[c])}
    steps.push({h,need,have,lost,dark:out.map((x,r)=>{const t=sum(own.map(o=>o[r]));return t?x/t:0})});
  }
  // nobody sits in the dark for more than this part of the week: then the neighbours share what they have (rule)
  for(let c=0;c<NC;c++)if(dark[c]>MOST){const f=MOST/dark[c];dark[c]=MOST;for(const s of steps)s.lost[c]*=f}
  return{w,steps,dark,short,top,lent,reserve}}
export const MOST=.15;
// what the week leaves behind: homes in the dark lose their trust, and whoever had to borrow power pays those who lent it (the most that was borrowed at once, at the yearly price of a common station; rule)
export function after(S,x){const t=R.dec(S.y),std=t<5?"st":t<13?"co":"ga",fixed=R.cap(std,t)*1000*(R.crf(R.RULE.fair,R.lasts(std,t))+R.upkeep(std,t))/1e6,all=sum(x.top)*fixed*1.5,l=sum(x.lent);
  x.paid=x.top.map((q,c)=>(l>0?all*x.lent[c]/l:0)-(l>0?q*fixed*1.5:0));
  S.co.forEach((o,c)=>{o.money-=reserveCost(S,c,x.reserve[c]);o.money+=x.paid[c];const d=x.dark[c];o.trust=clamp(o.trust+(d<.0005?6:-Math.min(25,60*d+2)),0,100);if(d>=.0005)for(let r=0;r<NR;r++){S.h[c][r]*=1-Math.min(.25,d*2);o.mem[r]+=d}})}
// the reserve that a computer company takes: what the forecast says is missing, and something for its character; who plays for the safest crown takes more
export function reserveOf(S,c,f){const st=S.co[c].style,gap=Math.max(0,...f.steps.map(s=>(s.need[c]-s.have[c])/(s.need[c]+1e-9)));const care=({engineer:.06,forester:.03,treasurer:-.04,you:.02}[st]||0)+(S.co[c].aim&&(S.co[c].aim.includes("safe")||S.co[c].aim.includes("energy"))?.08:0);const x=clamp(Math.round((gap+care)*20)/20,0,.3);return S.co[c].money-reserveCost(S,c,x)<-R.credit(S,c)?0:x}
/* made by a program from /assets/js/game/one/week.js, sha256 b84e33ac16b50d2f */
