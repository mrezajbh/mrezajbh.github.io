// Four companies on one Denmark: the power market. The engine says how much each kind of station gives in a year (P.peek of step in engine.js); this file says at which price, from 146 moments of the same year.
// Rules of the game, no facts: whoever runs last sets the price of the moment (the engine lets the stations run in the order wood, hydrogen, gas, oil, coal); a station that can be relied on in the darkest evening
// is paid for that as well (firm), the less the more the country has to spare; where power is missing it costs three times as much. In moments with more wind and sun than anybody needs the electrolysers take
// it first, then the cables abroad, and the rest is thrown away: what is thrown away is worth nothing, what goes abroad gets the price there, and when the electrolysers take it all they pay a part of what their
// hydrogen brings (hy, chem.js). Money in million euros, energy in TWh, power in GW.
import {G} from "../data.js";
import * as E from "../engine.js";
const {A,NK,N,KINDS}=E,at=(x,t)=>Array.isArray(x)?x[t]:x,H=E.USE.length;
export const K=Object.fromEntries(KINDS.map((k,i)=>[k,i])),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sum=l=>{let s=0;for(const x of l)s+=x;return s};
export const crf=(r,n)=>r/(1-Math.pow(1+r,-n)),FAIR=.07;
const I=Array.from({length:146},(_,i)=>20*i+7);                              // every 20th step of three hours, at each hour of the day in turn
export const STD=t=>t<13?"coal":"gasst";                                       // the common station of a time
export const fixed=(k,t,gw=1)=>gw*at(G.plant[k].cap,t)*(crf(FAIR,Math.min(40,10*at(G.plant[k].life,t)))+at(G.plant[k].om,t)/10);      // what a GW costs in a year, with the money that lies in it
// the part of a station that can be relied on in the darkest and stillest winter evenings: 29 steps with the most need and the least wind
const both=[0,1].map(e=>E.shape("wind",e,3500)),HARD=[...Array(H).keys()].filter(i=>i%8>4).map(i=>[E.USE[i]+.5*E.WARM[i]-.25*(both[0][i]+both[1][i])/(3500/8760),i]).sort((p,q)=>q[0]-p[0]).slice(0,29).map(x=>x[1]);
const mean=f=>HARD.reduce((c,i)=>c+f[i],0)/HARD.length;
export const site=(k,a)=>k===K.wind?G.areas[a].wind:k===K.sea?G.areas[a].seaf:1;
export function firm(k,a,t){
  const n=KINDS[k];if(n==="coal"||n==="oilst"||n==="gasst"||n==="woodst"||n==="nuclear"||n==="h2st")return .9;if(n==="abroad"||n==="battery")return .5;
  if(n==="turbine")return G.plant.turbine.flh/8760;if(n==="wind"||n==="sea"||n==="sun"){const e=n==="sun"?0:G.areas[a].east,h=at(G.plant[n].flh,t);return mean(E.shape(n,e,h))*site(k,a)}return 0;
}
export const FIRM=KINDS.map((_,k)=>firm(k,0,19)>0);
// what a MWh costs to make in a station that stands: fuel, and the tax on carbon dioxide (euros a tonne) when the council has made that law
const FUEL={coal:"coal",oilst:"oil",gasst:"gas",woodst:"wood"};
export const fuelOf=k=>FUEL[KINDS[k]];
export const runs=(k,t,eff,tax=0)=>{const f=FUEL[KINDS[k]],p=G.plant[KINDS[k]];return f?(G.price[f][t]+tax*(G.co2[f]||0))/eff+at(p.vom,t):p.vom?at(p.vom,t):KINDS[k]==="nuclear"?0:2};
export const gasCost=(t,tax)=>runs(K.gasst,t,at(G.plant.gasst.eff,t),tax)*1.1;          // what a MWh from hydrogen is held to be worth: a little more than one from gas
// grid: what the engine told about one grid; eff[k]: the efficiency of the stations of a kind that stand there; tax: euros for a tonne of carbon dioxide
// hy: euros that an electrolyser pays at most for a MWh. answers the price for the homes (pi), for each kind of station (at[k]; "ez": what the electrolysers pay), the energy of each kind (e[k]) and what a GW is paid that can be relied on (cap)
export const spareAt=(s,elz,ab,exp,hy)=>s>elz+ab+1e-12?1:s>elz+1e-12?Math.max(1,exp):Math.max(1,hy);      // the price of a moment in which s GW are left over
export function prices(grid,t,eff,tax,firmGW,hy=0){
  const{q,mix,water,nuclear,B}=grid,std=STD(t),kStd=K[std],cost={};for(const n of["wood","h2","gas","oil","coal"]){const k=K[n==="h2"?"h2st":n==="coal"?"coal":n+"st"];cost[n]=n==="h2"?gasCost(t,tax):runs(k,t,eff[k]||at(G.plant[KINDS[k]].eff,t),tax)}
  const imp=B.im>1e-9?B.iv/B.im:cost.coal,exp=B.ex>1e-9?B.xv/B.ex:2,lost=3*(cost.coal+fixed(std,t)/6),shapes=mix.map(m=>[m.n,m.gw,E.shape(m.n,m.n==="sun"?0:m.e,m.flh)]);
  let D=0,DP=0;const g={},p={},add=(n,e,c)=>{g[n]=(g[n]||0)+e;p[n]=(p[n]||0)+e*c};
  for(const i of I){
    const d=q.base*E.USE[i]+q.warm*E.WARM[i]+q.flat,own=[];let v=water+nuclear;for(const[n,gw,f]of shapes){const x=gw*f[i];v+=x;own.push([n,x])}
    let x=d-v,c,own1;if(x<=0){const ez=Math.min(-x,q.elz||0),pay=Math.max(1,hy);c=spareAt(-x,q.elz||0,q.ab||0,exp,hy);if(ez>0){const y=Math.min(c,pay);add("ez",ez,y);own1=(c*(v-ez)+y*ez)/v}}else{
      const u=[];for(const n of["wood","h2","gas","oil","coal"]){if(n==="h2"&&q.ab&&x>0){const y=Math.min(x,q.ab*.5);if(B.im>1e-9){u.push(["imp",y]);x-=y}}const y=Math.min(x,q[n]);if(y>1e-12){u.push([n,y]);x-=y}}
      c=x>1e-9?lost:Math.max(...u.map(([n])=>n==="imp"?imp:cost[n]),1);for(const[n,y]of u)add(n,y,c)}
    const z=own1??c;add("water",water,z);add("nuclear",nuclear,z);for(const[n,y]of own)add(n,y,z);D+=d;DP+=d*c;
  }
  const at1=n=>g[n]>1e-12?p[n]/g[n]:DP/Math.max(1e-12,D),peakAt=(()=>{let m=0;for(let i=0;i<H;i++){const d=q.base*E.USE[i]+q.warm*E.WARM[i]+q.flat;if(d>m)m=d}return m})(),need=(q.base+q.warm+q.flat)*8.76;
  const w={wind:0,sea:0,sun:0};for(const m of mix)w[m.n]+=m.gw*m.flh/1000;
  const e={wood:B.ew,h2:B.h,gas:B.eg,oil:B.eo,coal:B.ec,water:water*8.76,nuclear:nuclear*8.76,...w,imp:B.im,exp:B.ex},spare=clamp(1.1*peakAt/Math.max(1e-9,firmGW),0,1.3),cap=fixed(std,t)*spare*spare;
  return{mean:DP/Math.max(1e-12,D),at:at1,e,cap,peak:peakAt,need,spare,cost,lost,imp,exp,hy,ezp:g.ez>1e-12?p.ez/g.ez:1,kStd,raw:grid};
}

// The years ahead, for whoever thinks about a station: what a GW of a kind would earn in a year in this grid, when the need grows by a factor and everything is finished that crews are building now.
// fos: the part of its power that a wind turbine, a panel or a river gives in moments in which stations with fuel would run without it
// far: {grow, next: GW of each kind that is being built, firm: GW that can be relied on then}; answers {e: TWh, pay: the price it gets, fuel: what it costs to run, gain: both together, cap: for its reliable part}
// Many towns ask the same thing about one grid: an answer is kept with the grid, and so is what stands there in each moment.
export function outlook(P,k,gw,{t,eff,tax,grow=1,east=0,sitef=1,firmof=firm(k,0,t)}){
  const key=k+"|"+gw+"|"+grow+"|"+sitef+"|"+(k===K.wind||k===K.sea?east:0)+"|"+firmof,had=P.kept||(P.kept=new Map);let r=had.get(key);if(!r){r=seen(P,k,gw,t,tax,grow,east,sitef,firmof);had.set(key,r)}return r;
}
// what the grid needs in each moment, and what wind, sun, water and atoms give there, with everything that is being built
function moments(P,t){
  const{q,mix,water,nuclear}=P.raw,nx=P.next,flh=j=>at(G.plant[KINDS[j]].flh,t),shapes=mix.map(m=>[m.gw,E.shape(m.n,m.n==="sun"?0:m.e,m.flh)]);for(const j of[K.wind,K.sea,K.sun])if(nx[j]>0)shapes.push([nx[j],E.shape(KINDS[j],0,flh(j))]);
  const flat=water+nuclear+nx[K.turbine]*flh(K.turbine)/8760+nx[K.nuclear]*flh(K.nuclear)/8760,D=new Float64Array(I.length),V=new Float64Array(I.length);
  I.forEach((i,n)=>{D[n]=q.base*E.USE[i]+q.warm*E.WARM[i]+q.flat;let v=flat;for(const[g,f]of shapes)v+=g*f[i];V[n]=v});return P.then={D,V};
}
// what power brings abroad: as today, or half of what it costs there when nothing has been sent out yet (that is how the companies reckon)
const abroadAt=P=>P.raw.B.ex>1e-9?P.exp:P.raw.B.im>1e-9?.5*P.imp:P.exp;
// what electrolysers of gw more would find in this grid, with everything that is being built: TWh a year, and what they pay for a MWh
export function soak(P,gw,t,grow=1){
  const{q}=P.raw,nx=P.next,{D,V}=P.then||moments(P,t),elz=(q.elz||0)+nx[K.electro]+nx[K.soec]+nx[K.split],ab=(q.ab||0)+nx[K.abroad],each=8.76/I.length,hy=Math.max(1,P.hz);let e=0,pay=0,had=0;
  for(let n=0;n<I.length;n++){const s=V[n]-D[n]*grow;if(s<=0)continue;had+=Math.min(s,elz);const x=Math.max(0,Math.min(gw,s-elz));if(x>0){e+=x;pay+=x*Math.min(hy,spareAt(s,elz+gw,ab,abroadAt(P),P.hz))}}
  return{e:e*each,pay:e>0?pay/e:hy,had:had*each};
}
function seen(P,k,gw,t,tax,grow,east,sitef,firmof){
  const{q,mix,water,nuclear,B}=P.raw,n=KINDS[k],std=STD(t),cost=P.cost,imp=P.imp,nx=P.next,F=["wood","h2","gas","oil","coal"],kindOf=f=>K[f==="h2"?"h2st":f==="coal"?"coal":f+"st"],mine=fuelOf(k)||(n==="h2st"?"h2":""),flh=j=>at(G.plant[KINDS[j]].flh,t);
  const have=F.map(f=>(q[f]||0)+nx[kindOf(f)]*.9),run=mine?runs(n==="h2st"?K.gasst:k,t,n==="h2st"?at(G.plant.gasst.eff,t):at(G.plant[n].eff,t),tax):runs(k,t,1,tax);if(mine)have[F.indexOf(mine)]+=gw*.9;
  const{D,V}=P.then||moments(P,t),price=F.map(f=>cost[f]),own1=mine?F.indexOf(mine):-1,me=n==="wind"||n==="sea"||n==="sun"?E.shape(n,n==="sun"?0:east,flh(k)):null,even=me||mine||n==="abroad"||n==="battery"?0:flh(k)/8760,ab=(q.ab||0)+nx[K.abroad],buy=ab>0?G.abroad.buy[t]:0,elz=(q.elz||0)+nx[K.electro]+nx[K.soec]+nx[K.split],away=abroadAt(P);
  let e=0,pay=0,cur=0,fos=0;const each=8.76/I.length;
  for(let n1=0;n1<I.length;n1++){
    const d=D[n1]*grow,own=gw*(me?me[I[n1]]*sitef:even),v=V[n1]+own;let x=d-v,c;if(own>0&&d>V[n1])fos+=Math.min(own,d-V[n1])*each;
    if(x<=0){c=spareAt(-x,elz,ab,away,P.hz);cur+=Math.max(0,-x-elz-ab)}
    else{c=1;for(let f=0;f<5&&x>1e-12;f++){if(f===1&&ab&&x>0){const y=Math.min(x,ab*.5,d*buy*2);if(y>0){x-=y;c=Math.max(c,imp)}}const y=Math.min(x,have[f]);if(y>1e-12){x-=y;if(price[f]>c)c=price[f]}}if(x>1e-9)c=P.lost}
    if(mine){let z=d-v;for(let f=0;f<own1;f++){z-=have[f];if(f===0&&ab)z-=Math.min(Math.max(0,z),ab*.5,d*buy*2)}const y=Math.min(Math.max(0,z),have[own1])*gw*.9/have[own1];e+=y*each;pay+=y*each*Math.max(c,run)}else{e+=own*each;pay+=own*each*c}
  }
  if(n==="h2st"){const left=Math.max(0,(B.made||0)-P.used)*at(G.plant.h2st.eff,t)-(B.h||0)>0?Math.max(0,(B.made||0)-P.used)*at(G.plant.h2st.eff,t)-(B.h||0):0,x=e>0?Math.min(1,left/e):0;e*=x;pay*=x;firmof*=x}
  const s=clamp(1.1*P.peak*grow/Math.max(1e-9,P.firm+P.coming+gw*firmof),0,1.3);
  return{e,pay:e>0?pay/e:0,fuel:run,gain:pay-e*run+gw*firmof*fixed(std,t)*s*s,spare:s,cur,fos};
}
/* made by a program from /assets/js/game/four/market.js, sha256 1c14ad81a2595fb0 */
