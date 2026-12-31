// Four companies on one Denmark: what the page tells the player about a choice before it is made. It counts with the same books as the rivals (minds.js), and the foreman's ideas come from the same list of options,
// but he misjudges some of them, so that thinking for oneself pays.
import * as E from "../engine.js";
import {G} from "../data.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
import {ways} from "./ways.js";
import * as M from "./market.js";
import {options,worth,STYLE} from "./minds.js";
const {A,KINDS}=E,{K,clamp,sum}=M,ALL=[...Array(A).keys()],FARM=[[0,0],[2.1,800],[1,170],[1.6,165],[3.1,700]];
export const keyOf=p=>p.k+(p.v??"")+(p.i===undefined?"":"."+p.i);
let last=null;
// every option of a company now, with its worth; counted again when a year has passed or something has changed
export function all(L,c=0){const B=L.now(),k=[c,Math.floor(L.year),L.co[c].money>0,L.co[c].orders.length].join();if(!last||last.B!==B||last.k!==k)last={B,k,L:options(L,c,STYLE.you,B)};return last.L}
export const stale=()=>{last=null};
// how good each town is for a piece: 0 to 1, below zero where it cannot stand
export function levels(L,p,c=0){
  const O=all(L,c),k=keyOf(p),v=new Array(A).fill(-1);
  for(const a of ALL){const m=L.may(c,p,a);if(m.ok||m.why==="money"){const o=O.find(o=>o.a===a&&keyOf(o.p)===k);v[a]=o?clamp(.12+o.v*.5,.12,1):.06}}
  return v;
}
// the foreman's ideas: the best orders of different kinds as he sees them. His eye is good, but not exact, and it changes with the year
export function ideas(L,n=4,c=0,only=-1){
  const O=all(L,c),y=Math.floor(L.year/2),odd=o=>{let x=(L.Z.seed*131+y*7919+o.a*997+[...keyOf(o.p)].reduce((s,q)=>s*31+q.charCodeAt(0)|0,7))%2147483647;x=Math.abs(x)*48271%2147483647;return x/2147483647},got=new Set,town={},out=[];
  for(const o of O.map(o=>({...o,eye:o.v*(.68+.64*odd(o))})).sort((a,b)=>b.eye-a.eye)){
    if(out.length>=n)break;const k=o.p.k+(o.p.k==="n"?o.p.v:o.p.k==="dist"||o.p.k==="woo"?"":o.p.k==="join"?"":o.p.v??"");if(only>=0?o.a!==only:false)continue;if(got.has(k)||(town[o.a]||0)>=2)continue;const m=L.may(c,o.p,o.a);if(!m.ok)continue;got.add(k);town[o.a]=(town[o.a]||0)+1;out.push({...o,m,mark:o.eye>1.5?2:o.eye>.85?1:0})}
  return out;
}
// what a choice changes: a list of [what, value, more]
export function weigh(L,p,a,c=0){
  const B=L.now(),m=L.may(c,p,a),q=L.co[c],x=B.acc[c],o=[],t=L.t,n=L.co.filter(z=>z.on[a]).length;
  if(p.k==="n"){const k=p.v,gw=m.gw||L.sizeOf(k,a);if(M.FIRM[k]||k<2){const w=worth(L,c,k,a,gw,B);if(w.gain!==undefined)o.push(["gain",w.gain]);if(w.firm&&x.need>1e-9)o.push(["cover",x.sure/x.need,(x.sure+w.firm)/x.need]);if(w.co2&&Math.abs(w.co2)>5e-4)o.push(["co2",w.co2])}
    else if(KINDS[k]==="forest")o.push(["co2",-gw*5.4e-4]);else if(KINDS[k]==="wet")o.push(["co2",-gw*.0027]);else if(KINDS[k]==="biogas")o.push(["co2",-gw*8.76*G.co2.gas]);else if(KINDS[k]==="capture")o.push(["co2",-Math.min(gw*8.76e-3,.9*B.R.area[a].stack)])}
  else if(p.k==="join"){o.push(["free",L.free(a)],["others",n],["rent",-RULE.office*B.fee[a]*(L.helped(c)?0:1)])}
  else if(p.k==="woo"||p.k==="dist"){const l=L.lead[a],mine=L.share[c][a];o.push(["share",mine]);if(l!==c&&l>=0)o.push(["leader",L.share[l][a],l]);if(L.free(a)>.05)o.push(["free",L.free(a)])}
  else if(p.k==="link"){const[u,v]=G.links[p.i],g=B.P[B.gridOf[u]],h=B.P[B.gridOf[v]],[gw,s1,s2]=L.wires(p.i,B.town);o.push(["toll",RULE.toll*gw*(s1*.04+s2*.05)*(L.Z.law.grid?.3:1)]);if(g&&h)o.push(["prices",g.mean,h.mean,u,v])}
  else if(["h","w","r","i"].includes(p.k)){const w=ways(B.n,B.R,a,B.pi[a],B.st);let save,dc;if(p.k==="i"){const y=w.h[B.n.h[a]],f=1-G.ins[p.v]/G.ins[B.n.i[a]];save=y.eur*f;dc=y.co2*f}else{const x1=w[p.k][p.v],y=w[p.k][B.n[p.k][a]];save=y.eur-x1.eur;dc=y.co2-x1.co2}
    const r=B.town[a].r,stop=r.asked>r.from+.01&&r.to<r.asked-.05?r.stop:"",heal=(stop==="heat"&&p.k!=="w"&&p.k!=="r"||stop==="boil"&&p.k==="w"||stop==="work"&&p.k==="w"&&B.n.w[a]<2||stop==="travel"&&p.k==="r");
    const first=p.k==="w"&&B.n.w[a]===0||p.k==="r"&&B.n.r[a]===0;if(!first)o.push(["save",save,RULE.part*save]);if(Math.abs(dc)>5e-4)o.push(["co2",-dc]);if(heal)o.push(["heal",r.asked-r.from])}
  else if(p.k==="f")o.push(["co2",-(FARM[p.v][0]-FARM[B.n.f[a]][0])*G.areas[a].farm]);
  return{m,o};
}
// what the people of a town miss most
export function lacks(L,a,B=L.now()){const r=B.town[a].r;return r.asked>r.from+.01&&r.to<r.asked-.05?r.stop:""}
/* made by a program from /assets/js/game/four/advice.js, sha256 5a1645f016c4117a */
