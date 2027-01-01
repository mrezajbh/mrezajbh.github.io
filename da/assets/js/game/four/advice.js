// Four companies on one Denmark: what the page tells the player about a choice before it is made. It counts with the same books as the rivals (minds.js), and the foreman's ideas come from the same list of options,
// but he misjudges some of them, so that thinking for oneself pays.
import * as E from "../engine.js";
import {G} from "../data.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
import {ways} from "./ways.js";
import * as M from "./market.js";
import * as CH from "./chem.js";
import {options,worth,make,catches,STYLE} from "./minds.js";
const {A,KINDS}=E,{K,clamp,sum}=M,ALL=[...Array(A).keys()],MADE=[...CH.HY,K.ammonia,K.efuel,K.biogas,K.capture,K.dac],FARM=[[0,0],[2.1,800],[1,170],[1.6,165],[3.1,700]];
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
    if(out.length>=n)break;const k=o.p.k+(o.p.k==="n"?o.p.v:o.p.k==="dist"||o.p.k==="woo"?"":o.p.k==="join"?"":o.p.v??"");if(only>=0?o.a!==only:false)continue;if(got.has(k)||(town[o.a]||0)>=2)continue;const m=L.may(c,o.p,o.a);if(!m.ok)continue;if(o.own)m.own=o.own;got.add(k);town[o.a]=(town[o.a]||0)+1;out.push({...o,m,mark:o.eye>1.5?2:o.eye>.85?1:0})}
  return out;
}
// how many million tonnes of carbon dioxide a year more or less the whole country has with this order, other gases counted as carbon dioxide: the engine counts this very year with it and without it. An electrolyser on a grid of coal shows here what it is.
// New trees are an exception: the engine lets them grow from the next decade on, so for them stands what they will take up. And one town has only so much smoke to catch: works that somebody is already building there take it first
const told=new WeakMap;export function gas(L,p,a,m){
  if(p.k==="n"&&KINDS[p.v]==="forest")return-m.gw*5.4e-4;const first=p.k==="n"&&KINDS[p.v]==="capture"?L.co.flatMap(q=>q.orders.flatMap(o=>o.jobs)).filter(j=>j.p.k==="n"&&j.p.v===p.v&&j.a===a).reduce((s,j)=>s+j.n,0):0;
  const B=L.now(),k=keyOf(p)+"@"+a+"."+(m.n||0)+"+"+first;let t=told.get(B);if(!t)told.set(B,t={});if(t[k]===undefined){const[x,y]=L.tried({p,a,n:first+(m.n||0)});t[k]=y.co2.net-(first?L.tried({p,a,n:first})[1]:x).co2.net}return t[k];
}
// what all works for hydrogen, ammonia and fuel of the whole country together do to these gases: this very year less the same year without any of them, in million tonnes
const bare=new WeakMap;export function works(L,B=L.now()){if(!bare.has(B)){const[x,y]=L.bare();bare.set(B,x.co2.net-y.co2.net)}return bare.get(B)}
// what a choice changes: a list of [what, value, more]. rough: the gases are only estimated, for a first look at hundreds of orders (warming.js)
export function weigh(L,p,a,c=0,rough=false){
  const B=L.now(),m=L.may(c,p,a),q=L.co[c],x=B.acc[c],o=[],t=L.t,n=L.co.filter(z=>z.on[a]).length;
  if(p.k==="n"){const k=p.v,gw=m.gw||L.sizeOf(k,a);if(M.FIRM[k]||k<2){const w=worth(L,c,k,a,gw,B);if(w.gain!==undefined)o.push(["gain",w.gain]);if(w.firm&&x.need>1e-9)o.push(["cover",x.sure/x.need,(x.sure+w.firm)/x.need]);if(w.co2&&Math.abs(w.co2)>5e-4)o.push(["co2",w.co2])}
    else if(MADE.includes(k)){const w=make(L,c,k,a,gw,B),less=KINDS[k]==="biogas"?gw*8.76*G.co2.gas:KINDS[k]==="capture"||KINDS[k]==="dac"?catches(L,k,a,gw,B):-(w.co2||0);
      if(w.later>w.first+.25*Math.abs(w.first)+.3)o.push(["later",w.first,w.later]);else o.push(["gain",w.first??w.gain]);if(w.lack)o.push(["lack",w.lack]);if(less>5e-4)o.push(["co2",-less])}
    else if(KINDS[k]==="forest")o.push(["co2",-gw*5.4e-4]);else if(KINDS[k]==="wet")o.push(["co2",-gw*.0027])}
  else if(p.k==="join"){o.push(["free",L.free(a)],["others",n],["rent",-RULE.office*B.fee[a]*(L.helped(c)?0:1)])}
  else if(p.k==="woo"||p.k==="dist"){const l=L.lead[a],mine=L.share[c][a];o.push(["share",mine]);if(l!==c&&l>=0)o.push(["leader",L.share[l][a],l]);if(L.free(a)>.05)o.push(["free",L.free(a)])}
  else if(p.k==="link"){const[u,v]=G.links[p.i],g=B.P[B.gridOf[u]],h=B.P[B.gridOf[v]],[gw,s1,s2]=L.wires(p.i,B.town);o.push(["toll",RULE.toll*gw*(s1*.04+s2*.05)*(L.Z.law.grid?.3:1)]);if(g&&h)o.push(["prices",g.mean,h.mean,u,v])}
  else if(["h","w","r","i"].includes(p.k)){const w=ways(B.n,B.R,a,B.pi[a],B.st);let save,dc;if(p.k==="i"){const y=w.h[B.n.h[a]],f=1-G.ins[p.v]/G.ins[B.n.i[a]];save=y.eur*f;dc=y.co2*f}else{const x1=w[p.k][p.v],y=w[p.k][B.n[p.k][a]];save=y.eur-x1.eur;dc=y.co2-x1.co2}
    const r=B.town[a].r,stop=r.asked>r.from+.01&&r.to<r.asked-.05?r.stop:"",heal=(stop==="heat"&&p.k!=="w"&&p.k!=="r"||stop==="boil"&&p.k==="w"||stop==="work"&&p.k==="w"&&B.n.w[a]<2||stop==="travel"&&p.k==="r");
    const first=p.k==="w"&&B.n.w[a]===0||p.k==="r"&&B.n.r[a]===0;if(!first)o.push(["save",save,RULE.part*save]);if(Math.abs(dc)>5e-4)o.push(["co2",-dc]);if(heal)o.push(["heal",r.asked-r.from])}
  else if(p.k==="f")o.push(["co2",-(FARM[p.v][0]-FARM[B.n.f[a]][0])*G.areas[a].farm]);
  if(!rough&&(m.ok||m.why==="money")){const h=homes(L,p,a,m,c);if(h&&h.to-h.stay>=.01)o.push(["win",h.to,h.stay,h.till])}
  if(!rough&&(m.ok||m.why==="money")&&["n","h","w","r","i","f"].includes(p.k)){const d=gas(L,p,a,m),i=o.findIndex(x=>x[0]==="co2"),w=["co2",d];if(Math.abs(d)<=5e-4){if(i>=0)o.splice(i,1)}else if(i>=0)o[i]=w;else{const j=o.findIndex(x=>x[0]==="heal"||x[0]==="lack");o.splice(j<0?o.length:j,0,w)}}
  return{m,o};
}
// what the people of a town miss most
export function lacks(L,a,B=L.now()){const r=B.town[a].r;return r.asked>r.from+.01&&r.to<r.asked-.05?r.stop:""}
// ---------- the homes of a town in the next years, counted by the rule by which they choose (ahead in live.js), as if everything else stayed as it is today
export const YEARS=10;
export const pieceOf=key=>{const m=/^([a-z]+)(\d*)(?:\.(\d+))?$/.exec(key);return{k:m[1],...(m[2]?{v:+m[2]}:{}),...(m[3]?{i:+m[3]}:{})}};
const firm=v=>M.FIRM[v]||v<2,left=(L,n)=>Math.min(n,Math.round((L.Z.game?L.Z.game.till:2050)-Math.floor(L.year+1e-9)));      // not beyond the end of the game
// how homes see an order, for the rule (likes in live.js); null: they do not look at it
// a station that a company's own crews are already building in a town, or have been told to build: a second one there wins no more homes
const comes=(L,a,c)=>L.co[c].orders.some(o=>o.jobs.some(j=>j.p.k==="n"&&j.a===a&&firm(j.p.v)));
const seenAs=(L,p,a,m,c,B)=>p.k==="join"?{join:true,from:m.years}:p.k==="woo"?{woo:1,till:m.years+RULE.woo[1]}:p.k==="dist"?{made:p.v===2?1.5:1,from:m.years}:p.k==="price"?{price:-1}:p.k==="n"&&firm(p.v)&&L.co[c].on[a]&&!(L.likes(a,B)[c].near>0)&&!comes(L,a,c)?{near:true,from:m.years}:null;
// what an order does for the homes: {stay, to, till}: the part of them in the year till without it and with it; null when homes do not look at it
export function homes(L,p,a,m,c=0,n=left(L,YEARS)){const as=n>0&&seenAs(L,p,a,m,c,L.now());return as?{stay:L.ahead(a,{},n)[n-1].s[c],to:L.ahead(a,{c,...as},n)[n-1].s[c],till:Math.floor(L.year+1e-9)+n}:null}
// what would win a company homes in a town: of each kind of order that homes look at the best one, and only what brings at least one home in a hundred. Answers {stay: the part of the homes in the year till as things are,
// turn: the year from which the company leads the town, or no longer leads it, as things are (0: nothing changes), who: who leads it then, L: [{p, m, to: the part of the homes with this order,
// year: when it brings the lead, and brings it sooner, keep: whether it keeps a lead that would be lost}]}
export function wins(L,a,c=0,n=left(L,YEARS)){
  if(n<1)return{stay:L.share[c][a],till:0,turn:0,who:-1,L:[]};const q=L.co[c],B=L.now(),y=Math.floor(L.year+1e-9),mine=L.lead[a]===c,turn=r=>{const i=r.findIndex(x=>(x.lead===c)!==mine);return i<0?0:y+i+1},base=L.ahead(a,{},n),stay=base[n-1].s[c],t0=turn(base),out=[];
  const look=(p,m=L.may(c,p,a))=>{if(!m.ok&&m.why!=="money")return null;const as=seenAs(L,p,a,m,c,B);if(!as)return null;const r=L.ahead(a,{c,...as},n),t=turn(r);return{p,m,to:r[n-1].s[c],year:!mine&&t&&(!t0||t<t0)?t:0,keep:mine&&!!t0&&!t}};
  const best=l=>{const o=l.filter(o=>o&&o.to-stay>=.01).sort((u,v)=>v.m.ok-u.m.ok||v.to-u.to||u.m.cost-v.m.cost)[0];if(o)out.push(o)};
  if(!q.on[a])best([look({k:"join"})]);
  else{
    best([look({k:"woo"})]);best([0,1,2].map(v=>look({k:"dist",v})));
    const O=all(L,c),o=L.likes(a,B)[c].near>0||comes(L,a,c)?null:KINDS.map((_,v)=>({k:"n",v})).filter(p=>firm(p.v)).map(p=>({p,m:L.may(c,p,a),o:O.find(o=>o.a===a&&keyOf(o.p)===keyOf(p))})).filter(x=>x.o&&(x.m.ok||x.m.why==="money")).sort((u,v)=>v.m.ok-u.m.ok||v.o.v-u.o.v)[0];if(o)best([look(o.p,o.m)]);
    if(q.price>-RULE.steps)best([look({k:"price"},{ok:true,cost:0,each:B.acc[c].fee*RULE.step/(1+RULE.step*q.price)})]);
  }
  return{stay,till:y+n,turn:t0,who:t0?base[t0-y-1].lead:-1,L:out.sort((u,v)=>v.m.ok-u.m.ok||v.to-u.to)};
}
// how many hours of this year one more electrolyser would run, in the best of the towns where the company has an office: the engine counts the year with it and without it. 0: it cannot be built
const hour=new WeakMap;export function hours(L,c=0,B=L.now()){
  if(hour.has(B))return hour.get(B);const k=K.electro,ez=R=>sum(R.grid.map(g=>g.ez||0));let h=0;
  for(const a of B.P.map(g=>g.L.filter(a=>L.co[c].on[a]).sort((x,y)=>B.town[y].el-B.town[x].el)[0]))if(a!==undefined&&E.unitOf(k,a,L.t)>0){const u=E.unitOf(k,a,L.t),n=Math.max(1,Math.round(L.sizeOf(k,a)/u)),[x,y]=L.tried({p:{k:"n",v:k},a,n});h=Math.max(h,1000*(ez(y)-ez(x))/(n*u))}
  hour.set(B,h);return h;
}
const FULL=1500;                                                                             // below so many hours a year it is power that is missing and not one more electrolyser
// what the country makes of the power that nobody else needs, what is missing for more, and what a company gets of it. TWh a year, million tonnes of carbon dioxide, thousand tonnes of nitrogen, euros for a tonne of nitrogen and a MWh of fuel
export function molecules(L,B=L.now(),c=0){
  const p=G.plant,m=B.mole,S=B.P.map(g=>g.raw.B),made=sum(S.map(b=>b.made||0)),cur=sum(S.map(b=>b.cur||0)),{ammonia:am,efuel:fu}=B.R.fuel,used=am*p.ammonia.h2+fu*p.efuel.h2+sum(S.map(b=>b.h||0)),cap=k=>8.76*sum([0,1,2,3,4].map(d=>m.has(k,d))),ca=cap(K.ammonia),ce=cap(K.efuel),el=sum(CH.HY.map(cap)),co2=sum(m.co2);
  const lack=el+ca+ce<1e-6?cur>.2?"start":"":ca*p.ammonia.h2+ce*p.efuel.h2>made*1.03+.01&&used>.9*made?(hours(L,c,B)<FULL?"power":"h2"):ce>fu*1.05+.01&&co2<fu*p.efuel.co2*1.05+.001?"co2":made>used*1.1+.02?"works":cur>.5?"more":"";
  return{cur,made,am,fu,co2:Math.min(co2,fu*p.efuel.co2),nA:m.nA||0,lack,got:m.got[c],n:m.n*1000,green:m.green,oil:m.oil,any:el+ca+ce>1e-6||cur>.2||m.nA>0};
}
/* made by a program from /assets/js/game/four/advice.js, sha256 5eb5d4781942e0e2 */
