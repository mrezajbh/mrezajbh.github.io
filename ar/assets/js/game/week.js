// The control room (control.js): one week of the real year 2025, hour by hour, in any Denmark of the game. One lever for the whole country: above zero the electrolysers take power, below zero the stations give it.
// What wind, sun, water and reactors give and what the country needs is the balance of the engine (engine.js), here with hours instead of steps of three hours. This file knows nothing of the page (tests/week.test.mjs).
// Real: the hours of 2025 for wind, sun, need, warmth and the prices of the neighbours, and the forecast of the day before (Energinet, Energi Data Service), and the four numbers below.
// Rules of the game: the neighbours buy and sell at their price of that hour as much as the cables carry; stations and electrolysers follow the lever at once; what is missing first stops the electrolysers and only then puts towns into the dark.
export const HOURS=8760,WEEK=168;
export const LOST={eur:176/7.46038*1000,s:["وكالة الطاقة الدنماركية،‏ Et dansk estimat for Value of Lost Load، يونيو 2025","https://ens.dk/media/6678/download"]};        // 176 kroner per kWh that is not delivered: euros per MWh
export const GREY={kg:3.33,s:["European Hydrogen Observatory،‏ The European hydrogen market landscape، نوفمبر 2025، ص 69","https://observatory.clean-hydrogen.europa.eu/sites/default/files/2025-11/The%20European%20hydrogen%20market%20landscape_November%202025.pdf"]};       // euros per kg of hydrogen from natural gas in Europe, 2024
export const CARBON={eur:74,s:["ESMA،‏ Carbon markets report 2026، ص 4","https://www.esma.europa.eu/sites/default/files/2026-07/ESMA50-481369926-34622_Carbon_markets_report_2026.pdf"]};      // euros per tonne of CO2 in the EU, mean of 2025
export const LHV=33.33;                       // kWh per kg of hydrogen
export const COLD=1.5;                        // hours that the stacks stand still after an emergency stop (lab/physics.js: an alkaline stack that starts cold)
// Wind farms at sea whose owners switched them off, because power was worth next to nothing. Read from the hours: at least a fifth of the capacity less came than the forecast of the day before had said, while a MWh cost less than 3 euros in Germany
export const IDLE={part:.2,eur:3,s:["DK Havenergi،‏ 14 أكتوبر 2025، نقلًا عن CIP Foundation","https://www.doi.dk/en/vindkraft/artikel/groen-stroem-skal-sikre-europa-alligevel-saettes-danske-havvindmoeller-i-staa"]};
const REST=.1;                                // GW: a smaller gap is not felt
// ---------- the hours: 256 levels a series, each byte is the step from the one before. D[n].l: the level of every hour, D[n].v: what a level stands for
export function unpack(J){
  const o={};for(const n in J.series){const x=J.series[n],s=atob(x.d),l=new Uint8Array(HOURS),v=new Float64Array(256),n0=new Float64Array(256);for(let i=0,q=0;i<HOURS;i++){q=(q+s.charCodeAt(i))&255;l[i]=q;n0[q]++}for(let k=0;k<256;k++)v[k]=x.lo+k*(x.hi-x.lo)/255;o[n]={l,v,n:n0}}
  const mean=x=>x.v.reduce((c,v,k)=>c+v*x.n[k],0)/HOURS,to=(x,m)=>{const k=m/mean(x);for(let i=0;i<256;i++)x.v[i]*=k};to(o.use,1);to(o.heat,1);
  // the forecast of a kind gives in the whole year as much as really came: it says when, and how much more or less than usual
  for(const[a,b]of[["fLandW","landW"],["fLandE","landE"],["fSeaW","seaW"],["fSeaE","seaE"],["fSun","sun"]]){to(o[a],mean(o[b]));for(let i=0;i<256;i++)if(o[a].v[i]>1)o[a].v[i]=1}
  return o;
}
// ---------- a Denmark in these hours
const REAL={wind:["landW","landE"],sea:["seaW","seaE"],sun:["sun","sun"]},SEEN={wind:["fLandW","fLandE"],sea:["fSeaW","fSeaE"],sun:["fSun","fSun"]},bent={};
// the curve of 2025, stretched to the full-load hours of the data sheet as in the engine: 1 - (1 - x)^g
const curve=(x,g)=>x.v.map(v=>1-Math.pow(1-Math.min(.999,v),g));
function bend(D,n,e,flh){const k=`${(n)+(e)}_${flh}`;if(bent[k])return bent[k];const x=D[REAL[n][e]],want=flh/8760;let lo=.05,hi=20;for(let i=0;i<40;i++){const g=(lo+hi)/2;if(curve(x,g).reduce((c,v,k)=>c+v*x.n[k],0)/HOURS<want)lo=g;else hi=g}return bent[k]=(lo+hi)/2}
// p: what the engine says about a grid (step(…,{peek})), t: its decade, G: data.js
export function country(D,p,t,G){
  const q=p.q,N=HOURS,must=p.water+p.nuclear,A=()=>new Float64Array(N),need=A(),free=A().fill(must),seen=A().fill(must),wind=A(),sun=A(),price=A(),{use,heat,north,south}=D;
  for(let i=0;i<N;i++){need[i]=q.base*use.v[use.l[i]]+q.warm*heat.v[heat.l[i]]+q.flat;price[i]=q.ab?(p.X[0]*north.v[north.l[i]]+p.X[1]*south.v[south.l[i]])/q.ab:0}
  for(const m of p.mix){const g=bend(D,m.n,m.e,m.flh),a=D[REAL[m.n][m.e]],f=D[SEEN[m.n][m.e]],to=m.n==="sun"?sun:wind,va=curve(a,g),vf=curve(f,g);for(let i=0;i<N;i++){const x=m.gw*va[a.l[i]];to[i]+=x;free[i]+=x;seen[i]+=m.gw*vf[f.l[i]]}}
  const idle=new Uint8Array(N),less=(f,r,i)=>f.v[f.l[i]]-r.v[r.l[i]]>=IDLE.part;if(p.mix.some(m=>m.n==="sea"))for(let i=0;i<N;i++)if(south.v[south.l[i]]<IDLE.eur&&(less(D.fSeaW,D.seaW,i)||less(D.fSeaE,D.seaE,i)))idle[i]=1;
  const pl=G.plant,pr=G.price,gas=GREY.kg/LHV*1000,he=q.elz?p.he:0,U=[["wood","woodst","wood",0],["gas","gasst","gas",G.co2.gas],["oil","oilst","oil",G.co2.oil],["coal","coal","coal",G.co2.coal]].map(([n,k,f,c])=>{const e=pl[k].eff[t],co2=c/e;return{n,gw:q[n],eur:pr[f][t]/e+pl[k].vom[t]+co2*CARBON.eur,co2}});
  U.push({n:"h2",gw:q.h2,eur:gas/pl.h2st.eff,co2:0});const units=U.filter(u=>u.gw>.02).sort((a,b)=>a.eur-b.eur);
  return{t,need,free,seen,wind,sun,price,idle,E:q.elz,X:q.ab,bat:q.bat>.05?q.bat:0,full:q.bat>.05?4*q.bat:0,units,S:units.reduce((c,u)=>c+u.gw,0),worth:gas*he,kg:he/LHV*1000};   // worth: euros per MWh of power that goes into the electrolysers, kg: hydrogen from a MWh
}
const at=(a,h)=>{const x=((h%HOURS)+HOURS)%HOURS,i=Math.floor(x),f=x-i;return a[i]+(a[(i+1)%HOURS]-a[i])*f};
export const gap=(c,h)=>at(c.free,h)-at(c.need,h);                            // GW: above zero there is more wind and sun than the country needs
export const ahead=(c,h)=>at(c.seen,h)-at(c.need,h),priceAt=(c,h)=>c.price[((Math.floor(h)%HOURS)+HOURS)%HOURS];
// what one GWh more is worth at home while the lever stands at L: in the electrolysers the hydrogen, in the stations the fuel of the dearest one that burns (euros per MWh)
export const value=(c,L)=>{if(L>0||!c.units.length)return c.worth;let x=-L;for(const u of c.units){x-=u.gw;if(x<0)return u.eur}return c.units.at(-1).eur};
// how much one earns by buying (above zero) or by selling (below zero) a MWh while the country is balanced at home
export const pull=(c,h)=>c.X>0?value(c,gap(c,h))-priceAt(c,h):0;
export const burn=(c,x)=>{let e=0,co=0;for(const u of c.units){const g=Math.min(x,u.gw);if(g<=0)break;e+=g*u.eur;co+=g*u.co2;x-=g}return[e,co]};
// what one hour costs with the lever at L, x GW for or from the battery (above zero: into it): thousand euros, and what happens
export function hour(c,R,p,L,x=0){
  let e=0,co=0;if(L>0)e=-L*c.worth;else if(L<0)[e,co]=burn(c,-L);
  const m=R-L-x;let sold=0,got=0,lost=0,short=0;if(m>=0){sold=p>0?Math.min(m,c.X):0;lost=m-sold;e-=sold*p}else{got=Math.min(-m,c.X);short=-m-got;e+=got*p+(short>REST?short*LOST.eur:0)}
  return{e,co,sold,got,lost,short};
}
// ---------- a week by hand
export function createWeek(c,from){
  const w={c,from,h:0,want:0,L:0,soc:c.full/2,cold:0,bill:0,co2:0,kg:0,sold:0,got:0,lost:0,dark:0,stops:0,now:null,log:[]};
  w.end=()=>w.h>=WEEK-1e-9;
  // dh hours go by. Gives what happened: "stop" (the electrolysers), "dark", "light"
  w.tick=dh=>{
    const said=[];while(dh>1e-9&&!w.end()){
      const d=Math.min(.05,dh,WEEK-w.h),b=from+w.h+d/2,R=gap(c,b),p=priceAt(c,b);dh-=d;w.cold=Math.max(0,w.cold-d);
      let L=Math.max(-c.S,Math.min(w.cold>0?0:c.E,w.want)),x=0;const m=R-L;
      if(c.bat){if(m>0){x=Math.min(m,c.bat,(c.full-w.soc)/(.95*d));w.soc+=.95*x*d}else{x=-Math.min(-m,c.bat,w.soc/d);w.soc+=x*d}}
      let o=hour(c,R,p,L,x);
      if(o.short>REST&&L>0){w.cold=COLD;w.stops++;said.push("stop");L=0;o=hour(c,R,p,L,x)}          // before a town goes dark, the electrolysers are cut off
      const dark=o.short>REST;if(dark!==!!(w.now&&w.now.dark))said.push(dark?"dark":"light");
      w.L=L;w.bill+=o.e*d/1000;w.co2+=o.co*d;w.kg+=Math.max(0,L)*d*1000*c.kg;w.sold+=o.sold*d;w.got+=o.got*d;w.lost+=o.lost*d;if(dark)w.dark+=o.short*d;w.h+=d;
      w.now={R,p,L,x,sold:o.sold,got:o.got,lost:o.lost,short:dark?o.short:0,dark,need:at(c.need,b),free:at(c.free,b),wind:at(c.wind,b),sun:at(c.sun,b)};
      const i=Math.min(WEEK-1,Math.floor(w.h-1e-9));if(!w.log[i])w.log[i]={L,bill:w.bill,dark:0};w.log[i].L=L;w.log[i].bill=w.bill;if(dark)w.log[i].dark=1;
    }return said;
  };
  return w;
}
// The autopilot is the rule of the game for all other hours of the year: first balance at home
export function autopilot(c,from){const w=createWeek(c,from);while(!w.end()){w.want=gap(c,from+w.h+.025);w.tick(.05)}return w}
// A simple hand that looks half an hour back and half an hour ahead: it follows the balance, buys while power abroad is cheaper than at home, sells while it is dearer, and stays `keep` GW away from the edge of the cables
export function simple(c,from,keep=2.8){const w=createWeek(c,from);while(!w.end()){const h=from+w.h,s=pull(c,h-.5);w.want=(gap(c,h-.5)+gap(c,h+.5))/2+(s>8?1:s<-8?-1:0)*Math.max(0,c.X-keep);w.tick(.05)}return w}
// The best that anybody could do who knows every hour before: for each hour the cheapest lever; with a battery the cheapest way through its levels (dynamic programming, 40 levels)
export function best(c,from,n=40){
  const LV=[0,c.E,-c.S];let s=0;for(const u of c.units)LV.push(-(s+=u.gw));
  const low=(R,p,x)=>{let e=Infinity,l=0;for(const y of [...LV,R-x,R-x+c.X,R-x-c.X]){const L=Math.max(-c.S,Math.min(c.E,y));if(y!==L&&!LV.includes(y))continue;const o=hour(c,R,p,L,x).e;if(o<e-1e-9){e=o;l=L}}return[e,l]};
  const Rh=Array.from({length:WEEK},(_,b)=>{let r=0;for(let k=0;k<4;k++)r+=gap(c,from+b+(k+.5)/4);return r/4});
  if(!c.bat){let bill=0,dark=0;const L=[];for(let b=0;b<WEEK;b++){let a=0;for(let k=0;k<4;k++){const R=gap(c,from+b+(k+.5)/4),p=priceAt(c,from+b),[e,l]=low(R,p,0),s=hour(c,R,p,l).short;bill+=e/4000;a+=l/4;if(s>REST)dark+=s/4}L.push(a)}return{bill,L,dark}}
  const q=c.full/n,up=Math.floor(c.bat*.95/q+1e-9),dn=Math.floor(c.bat/q+1e-9);let V=new Float64Array(n+1);const T=[];
  for(let k=0;k<=n;k++)V[k]=k*q<c.full/2-1e-9?1e12:0;                                                 // at the end as much is in it as at the beginning
  for(let b=WEEK-1;b>=0;b--){const W=new Float64Array(n+1).fill(1e15),K=new Int16Array(n+1),M=new Float64Array(n+1),C=[];for(let d=-dn;d<=up;d++)C[d+dn]=low(Rh[b],priceAt(c,from+b),d>0?d*q/.95:d*q);
    for(let k=0;k<=n;k++)for(let d=-dn;d<=up;d++){const j=k+d;if(j<0||j>n)continue;const e=C[d+dn][0]+V[j];if(e<W[k]){W[k]=e;K[k]=j;M[k]=C[d+dn][1]}}V=W;T[b]=[K,M]}
  let k=Math.round(n/2),dark=0;const bill=V[k]/1000,L=[],soc=[];for(let b=0;b<WEEK;b++){const l=T[b][1][k],j=T[b][0][k],d=j-k,s=hour(c,Rh[b],priceAt(c,from+b),l,d>0?d*q/.95:d*q).short;if(s>REST)dark+=s;L.push(l);k=j;soc.push(k*q)}return{bill,L,soc,dark};
}
// ---------- the weeks worth playing. hard: the week in which the power that is missing would cost most at the neighbours. wild: the week in which wind and sun change most within six hours
export function weeks(c){
  const R=new Float64Array(HOURS);for(let i=0;i<HOURS;i++)R[i]=c.free[i]-c.need[i];let a=null,b=null;const L=[];
  for(let d=0;d+7<=365;d++){let s=0,v=0;for(let i=d*24;i<d*24+WEEK;i++){s+=Math.max(0,-R[i])*Math.max(0,c.price[i]);v+=Math.abs(R[i]-R[Math.max(0,i-6)])}L.push([d,s,v])}
  a=L.reduce((x,y)=>y[1]>x[1]?y:x);b=L.filter(x=>Math.abs(x[0]-a[0])>6).reduce((x,y)=>y[2]>x[2]?y:x);const night=d=>{const h=d*24;return clock(h).getUTCHours()===1&&h?h-1:h};return{hard:night(a[0]),wild:night(b[0])};       // both begin at midnight, also in summer time
}
// Stars, a rule of the game. One: the light stays on in every town (as long as anybody could have kept it on). Two: the bill is not much higher than that of the autopilot, which balances at home. Three: a third of all that could be saved with every hour known before
export const SHARE=1/3;
export const share=(w,auto,top)=>auto.bill-top.bill>1e-9?(auto.bill-w.bill)/(auto.bill-top.bill):0;
export function stars(w,auto,top){if(w.dark>=(top.dark||0)+.05)return 0;const s=share(w,auto,top);return s>=SHARE?3:s>=-SHARE?2:1}
// the clock of a town in Denmark: the year 2025 begins at hour 0
export const clock=h=>{const u=Date.UTC(2024,11,31,23)+Math.floor(h)*3600e3,y=2025,last=m=>{const d=new Date(Date.UTC(y,m+1,0));return Date.UTC(y,m,d.getUTCDate()-d.getUTCDay(),1)},s=u>=last(2)&&u<last(9);return new Date(u+(s?2:1)*3600e3)};
// Dark calm as in the paper of Li and others: wind and sun both below 20% of what the plants can give, for more than a day
export const CALM={part:.2,hours:24,s:["⁦Li, Basu, Watson and Russchenberg 2021, Energies 14, 6508⁩","https://doi.org/10.3390/en14206508"]};
// how light it is at an hour in the middle of Denmark, 0 night to 1 day: from the height of the sun (56 degrees north, 10.5 degrees east)
export function light(h){const n=Math.floor(h/24)+1,d=-.40910*Math.cos(2*Math.PI*(n+10)/365),t=(h%24+24)%24-.3-12,f=56*Math.PI/180,s=Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(t*Math.PI/12),x=Math.min(1,Math.max(0,(s+.1)/.22));return x*x*(3-2*x)}
// what a week was like, read from its hours. J: the file of the hours (for the dark calms)
export function facts(c,from,J){
  let lo=1e9,hi=-1e9,at=0,got=0,ask=0,off=0,move=0,first=0,idle=0;
  for(let i=from;i<from+WEEK;i++){const p=c.price[i];if(p<lo)lo=p;if(p>hi){hi=p;at=i}got+=c.wind[i]+c.sun[i];ask+=c.need[i];off+=Math.abs(c.seen[i]-c.free[i]);idle+=c.idle[i];if(i+6<from+WEEK){const d=c.free[i+6]-c.need[i+6]-c.free[i]+c.need[i];if(Math.abs(d)>Math.abs(move)){move=d;first=i}}}
  const calm=(J&&J.calms||[]).filter(([a,n])=>a<from+WEEK&&a+n>from).sort((a,b)=>b[1]-a[1])[0]||null;
  return{lo,hi,at,part:got/ask,off:off/WEEK,move,first,calm,idle};
}
/* made by a program from /assets/js/game/week.js, sha256 e02780ccf48bc2d1 */
