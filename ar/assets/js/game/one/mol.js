// One Denmark, level 2 "Molecules": the rules. Works turn power, water, air, coal, natural gas and carbon dioxide into fertiliser ("bread") and fuel, four companies compete for the reactions (race.js) and for three crowns: energy, technology and prosperity.
// Everything hangs on S.mol. This file puts its functions into HOOK of rules.js; without it, and in a game without S.mol, level 1 stays as it is.
// NUM holds the numbers of the real world, each with the key under which the list of facts of the team names its source. Between two years the game goes in a straight line, before the first and after the last printed number it keeps that number (rule of the game). RULE2 holds what is only a rule of this game.
import {G as D} from "../data.js";
import * as R from "./rules.js";
import * as C from "./council.js";
import * as W from "./week.js";
import * as G from "./game.js";
import * as X from "./race.js";
import {STYLE,styleOf} from "./minds.js";
import {IDEAS} from "./cards-mol.js";
import {CLAIMS} from "./claim-data.js";
import {START} from "../../../../../assets/js/game/one/mol-start.js";
const{KIND,NC,NR,NS,WS,RULE,clamp,sum}=R;
const lin=(p,x)=>{if(x<=p[0][0])return p[0][1];const n=p.length;if(x>=p[n-1][0])return p[n-1][1];let i=1;while(p[i][0]<x)i++;const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])};

// ---------- numbers of the real world. at: [year, value], straight lines between; key: name in the facts file; "?" stands for a number that has no source yet
export const NUM={
  need:{key:"n_use_dk_early, n_use_dk",unit:"thousand tonnes of nitrogen a year",at:[[1902,2.9],[1910,4.2],[1913,6.4],[1914,8.5],[1916,5.6],[1919,16.2],[1922,16.1],[1925,27.3],[1927,25.4],[1929,37.7],[1939,36],[1952,64.7],[1961,133.5],[1965,191.6],[1970,289.3],[1973,365.1],[1974,300.4],[1979,393.9],[1983,419],[1987,367],[1990,394.9],[1994,316],[1999,248],[2005,179],[2008,218.2],[2010,180.1],[2016,240.7],[2020,233.5],[2024,198.2]]},
  fuel:{key:"fuel_need",unit:"TWh a year, fuel for ships in foreign trade and for planes",at:[[1975,12.8],[1980,11.5],[1986,12.3],[1990,18.8],[1994,25.4],[2000,24.7],[2004,18.8],[2007,23.2],[2009,15.5],[2015,19.6],[2019,21.1],[2024,23.9],[2025,23]]},
  price:{key:"price_n_early, price_n_2025, cpi_us; dollars of the year in euros of 2025 with the exchange rate and the price level of Denmark (Global Macro Database), like all prices of the game; means of five years; 1939 to 1960 a straight line on a log scale and before 1913 the price of 1913 (rule)",unit:"€ for a tonne of nitrogen",at:[[1913,11300],[1916,11100],[1919,10300],[1922,9400],[1925,7900],[1928,6500],[1931,6900],[1934,5800],[1937,4900],[1939,5100],[1944,3700],[1950,2470],[1955,1790],[1960,1290],[1966,1280],[1969,600],[1972,1020],[1975,1470],[1978,940],[1981,960],[1984,790],[1987,500],[1993,380],[1999,330],[2002,380],[2005,510],[2008,670],[2014,640],[2017,550],[2020,840],[2023,960],[2025,820]]},
  coke:{key:"nh3_energy_coke_n less nh3_power_coke; 2020: nh3_energy_coal_now (42 GJ for a tonne of ammonia, coal works of today) times 17.031/14.007, less the same power",unit:"MWh of coal for a tonne of nitrogen",at:[[1913,29.4],[2020,10.6]]},
  cokePower:{key:"nh3_power_coke",unit:"MWh of power for a tonne of nitrogen, with coke",at:[[1913,3.6]]},
  gas:{key:"nh3_energy_gas_series_n",unit:"MWh of gas for a tonne of nitrogen, drive of the machines included",at:[[1950,17.7],[1960,14.4],[1975,11.5],[1990,9.5],[2020,9]]},
  gasPower:{key:"nh3_power_gas: almost none, no number found; rule",unit:"MWh of power for a tonne of nitrogen, with gas",at:[[1950,.2]]},
  water:{key:"nh3_power_water_n; 2025 and 2050: nh3_power_water_dea",unit:"MWh of power for a tonne of nitrogen, with water",at:[[1925,16.5],[1985,12.2],[2025,12.5],[2050,11.8]]},
  early:{key:"plant_1920s: 4,560 $ of 2020 for a tonne of ammonia a year with coal, against the price of today",unit:"times the price of a works of today",at:[[1925,1.47],[1970,1]]},
  electro:{key:"electrolyser_cost",unit:"€ for a kW of an electrolyser",at:[[2025,1254],[2030,990],[2035,898],[2040,806],[2050,652]]},
  h2:{key:"electrolyser_power",unit:"kWh for a kg of hydrogen",at:[[2025,55],[2030,54.5],[2035,53.5],[2040,52]]},
  cell:{key:"fuelcell_eff",unit:"part of the hydrogen that becomes power again",at:[[2015,.45],[2020,.5]]},
  methanol:{key:"methanol_plant_cost_mw",unit:"€ for a kW of methanol, without the electrolyser",at:[[2025,1346],[2030,1085],[2040,955],[2050,868]]},
  tank:{key:"store_cavern_cost",unit:"€ for a kWh of hydrogen in a cavern",at:[[2020,3.2],[2030,2.1],[2040,1.6],[2050,1.3]]},
  co2:{key:"co2_price_example",unit:"€ for a tonne of CO2 (assumption of the Danish catalogue in its example of a methanol works)",at:[[2012,100]]},
  help:{key:"ptx_help_mwh",unit:"€ for a MWh of hydrogen: the most that the tender of 2023 paid",at:[[2023,57.9]]}};
const num=(k,y)=>lin(NUM[k].at,y);
const NH3=17.031/14.007,LHV_NH3=5.17,MEOH={h2:.19,co2:1.4,power:.1,mwh:5.53,h2mwh:6.4};                       // tonnes of ammonia for a tonne of nitrogen (ammonia_per_n); MWh in a tonne of ammonia (nh3_lhv); for a tonne of methanol: t H2, t CO2, MWh of power, MWh of fuel (methanol_needs)

// ---------- rules of this game
export const RULE2={
  crowns:[0,2,2,3,4],limits:[1200,1200,1100],
  start:.15,          // every company begins 1890 with this part of the country's yearly bill for power
  run:.92,            // a works can run in this part of the hours of a year
  charge:.2,          // works pay for left over power what it costs the station, and this part of the standing charge that homes pay. Arc works, plasma works and hydrogen stores can stop at any moment: they pay only the cost
  least:.2,           // works that need steady running stand still below this part of their full load
  abroad:.5,          // what Denmark does not need is sold abroad at this part of the price
  share:{bread:[[1905,.1],[1913,.13],[1930,.2],[1950,.22]],fuel:[[2012,.14]]},most:.12,   // a works makes this part of what the country needs; but it never takes more than this part of the country's power
  store:{size:.12,hours:60,charge:.6,year:1500},   // hydrogen store: size as part of the hardest evening, hours of full power in the hardest week, power of its electrolyser, hours in a year that it can give back
  young:[[1913,5],[1930,4],[1950,2],[1970,1]],hydrogen:{coke:1.2,gas:.6},               // the first works cost so many times what the papers say, so that a works is a decision like a station; the part that makes hydrogen from coke or gas costs so much of the rest
  scarce:{war1:2,war2:1,gas:1.5},hunger:2,      // a crisis makes nitrogen so many times dearer (from 1913 to 1918 the price of saltpetre in dollars of the year doubled; in the second war nitrogen came as before, mostly from Norway); in such years homes like whoever brings fertiliser so many times as much
  arc:.35,            // arc works come early and small: they cost this part of the price that the papers name, so that a dear time like the first war can pay for one
  plasma:.85,         // a plasma works comes in small units from a factory: its generators cost this part of the price that the papers name
  refit:.3,rest:1,    // another source of hydrogen: this part of the price of the works, and this many years of rest
  patent:15,fee:.06,trust:5,burst:.02,base:.6,        // a patent lasts so many years; a licence costs this part of the sales; trust for the winner; a burst vessel costs this part of a yearly bill; what anybody can read in books
  help:10,            // years of the tender
  quota:[[2030,.05],[2040,.12],[2050,.25]],        // the law "green": this part of the fuel has to be green
  goods:.35,enough:.4,alone:.65,like:.3,        // homes like the company that brings goods: at most as much as a station in the region, when it brings this part of the need; trust a year
  bonus:.35,judge:.05,call:5,         // technology: a patent counts this much on top of the own result, a right judgement this much; trust for a right or wrong call
  leader:.29,         // companies with more homes than this are fought by the others with lower prices
  fuel:2,floor:.05,wander:1};         // prosperity: the part of the need for fuel counts so many times; a crown needs this part of all homes
const U={bread:1e-3,fuel:1},FOR={ar:["arc"],am:["ammonia"],hy:["water","cell"],me:["methanol","water"],pl:["plasma"]},BY={coke:[],gas:["gas"],water:["water"]};      // U: M€ for an amount times €; which reactions a works lives on, and what the source of hydrogen adds
export const SOURCES=["coke","gas","water"],GOODS=["bread","fuel"];
Object.assign(KIND,{
  ar:{mol:1,place:"c",from:1905,all:1905,to:1935,build:1,good:"bread",life:25,om:.02},
  am:{mol:1,place:"c",from:1913,all:1913,to:2051,build:2,good:"bread",life:30,om:.03,steady:1},
  hy:{mol:1,place:"c",from:2007,all:2007,to:2051,build:2,firm:.9,life:25,om:.04},
  me:{mol:1,place:"c",from:2012,all:2012,to:2051,build:2,good:"fuel",life:25,om:.04,steady:1},
  pl:{mol:1,place:"c",from:2035,all:2035,to:2051,build:1,good:"fuel",life:25,om:.05}});
R.PLACES.forEach(p=>Object.defineProperty(p,"c",{value:1}));       // one yard for chemistry in each region; not enumerable, so that level 1 does not see it
export const free=k=>k==="ar"||k==="pl"||k==="hy";                 // these can stop at any moment
export const steady=(k,src)=>!!KIND[k].steady&&(k!=="am"||src==="water");

// ---------- goods
export const need=(good,y)=>num(good==="bread"?"need":"fuel",y);      // thousand tonnes of nitrogen, TWh of fuel
const scarce=(S,good)=>{let x=1;if(good==="bread")for(const m of S.mods)if(m.k==="price"&&S.y>=m.from&&S.y<m.to&&["war1","war2","gas"].includes(m.id)&&(m.f==="coal"&&m.id!=="gas"||m.f==="gas"&&m.id==="gas"))x*=RULE2.scarce[m.id];return x};     // crises (rule)
export const quota=(S,y=S.y)=>S.law.green?lin(RULE2.quota,y):0;
export function worldPrice(S,good){return good==="bread"?num("price",S.y)*scarce(S,good):R.fuelPrice(S,"oil",R.dec(S.y))}      // € for a tonne of nitrogen, for a MWh of fuel
// what can be sold at which price: the need of the country first, then abroad for less. With the law "green" ships and planes pay more for the part of the fuel that has to be green
export function tiers(S,good){const n=need(good,S.y),p=worldPrice(S,good),q=good==="fuel"?quota(S):0;return[...(q?[[n*q,p+RULE.fine]]:[]),[n*(1-q),p],[1e9,p*RULE2.abroad]]}

// ---------- what a company knows
export function recipe(S,c,id){const k=S.mol.know,own=k[c][id]||0,P=S.mol.patent[id],top=Math.max(...k.map(x=>x[id]||0),RULE2.base);
  if(P&&S.y<P.to){const w=k[P.c][id]||0;return P.c===c||P.with===c||own>=w*(1-RULE2.fee)?{q:Math.max(own,.01),from:"own",fee:0,to:-1,with:-1}:{q:w,from:"licence",fee:RULE2.fee,to:P.c,with:P.with??-1}}
  return top>own?{q:top,from:"free",fee:0,to:-1,with:-1}:{q:own,from:"own",fee:0,to:-1,with:-1}}
export const uses=(k,src)=>[...FOR[k],...(k==="am"?BY[src||"coke"]:[])];
export function skill(S,c,k,src){const l=uses(k,src).map(id=>recipe(S,c,id));return{q:l.reduce((a,x)=>a*x.q,1),fee:sum(l.map(x=>x.fee)),to:l.filter(x=>x.to>=0).flatMap(x=>x.with>=0?[[x.to,x.fee/2],[x.with,x.fee/2]]:[[x.to,x.fee]])}}      // two companies that share a patent share the licences

// ---------- what a works needs for one unit (a tonne of nitrogen, a MWh of fuel) at the best point of its reaction. e: MWh of power, raw: [what, how much], cap: € for one unit a year
const young=y=>num("early",y)*Math.exp(lin(RULE2.young.map(([a,b])=>[a,Math.log(b)]),y)),kw=e=>e*1e3/(8760*RULE2.run);
const once=f=>{const m=new Map();return(k,y,src)=>{const id=k+y+(src||"");let a=m.get(id);if(a===undefined)m.set(id,a=f(k,y,src));return a}};         // what depends only on the kind, the year and the source is counted once
export const make=once((k,y,src)=>{const t=R.dec(y);
  if(k==="ar"){const e=D.plant.arc.kwh[t];return{e,raw:[],cap:RULE2.arc*kw(e)*D.plant.arc.cap[t]}}
  if(k==="am"){const one=D.plant.ammonia.cap[t]*NH3*LHV_NH3*1e3/8760,base=one*young(y);
    if(src==="water"){const e=num("water",y);return{e,raw:[],cap:base+kw(e)*num("electro",y)*young(y)}}
    return src==="gas"?{e:num("gasPower",y),raw:[[y<1980?"oil":"gas",num("gas",y)]],cap:base*(1+RULE2.hydrogen.gas)}:{e:num("cokePower",y),raw:[["coal",num("coke",y)]],cap:base*(1+RULE2.hydrogen.coke)}}
  if(k==="me"){const e=(MEOH.h2*num("h2",y)+MEOH.power)/MEOH.mwh;return{e,raw:[["co2",MEOH.co2/MEOH.mwh]],cap:kw(e)*num("electro",y)+num("methanol",y)*1e3/8760/RULE2.run}}
  const s=D.plant.split,co=s.co/s.eff[t],h=s.h2*num("h2",y)/33.33;return{e:co+h,raw:[["co2",MEOH.co2/MEOH.mwh]],cap:RULE2.plasma*kw(co)*s.cap[t]+kw(h)*num("electro",y)+num("methanol",y)*1e3/8760/RULE2.run}});      // plasma: the power for the carbon monoxide and for the hydrogen
const rawPrice=(S,f,c)=>f==="co2"?num("co2",S.y):R.fuelPrice(S,f,R.dec(S.y),c)+S.law.co2*(D.co2[f]||0);       // € for a MWh, for a tonne of CO2
const rawCost=(S,l,c)=>{let s=0;for(const[f,n]of l)s+=n*rawPrice(S,f,c);return s},rawCO2=l=>{let s=0;for(const[f,n]of l)if(f!=="co2")s+=n*D.co2[f];return s};
const share=(good,y)=>lin(RULE2.share[good],y);
export const amount=once((k,y)=>{const g=KIND[k].good,n=share(g,y)*need(g,Math.min(R.Y1,y+4)),m=make(k,y,"water"),mw=n*m.e*U[g]*1e6/(8760*RULE2.run),most=RULE2.most*R.country(y);return n*Math.min(1,most/mw)});       // what a new works makes in a year when it always runs
export const size=once((k,y,src="coke")=>k==="hy"?RULE2.store.size*R.country(Math.min(R.Y1,y+6))*R.PEAK:amount(k,y)*make(k,y,src).e*U[KIND[k].good]*1e6/(8760*RULE2.run));     // MW: power that it takes, for the store: that it gives
const storeCap=y=>{const t=R.dec(y),s=RULE2.store;return D.plant.h2st.cap[t]+s.charge*num("electro",y)+s.hours/num("cell",y)*num("tank",y)};     // € for a kW of a hydrogen store: turbine, electrolyser, cavern
export const price=once((k,y,src="coke")=>k==="hy"?size(k,y)*storeCap(y)/1e3:amount(k,y)*make(k,y,src).cap*U[KIND[k].good]);       // million €
export const trip=(S,c,y=S.y)=>33.33/num("h2",y)*num("cell",y)*skill(S,c,"hy").q;        // part of the power that comes back from a hydrogen store
function plant(S,p){const y=S.y,k=p.k,q={id:S.n++,y0:y,eff:0,flh:0,...p},cost=price(k,y,p.src);q.cost=cost;q.keep=cost*KIND[k].om;q.fix=cost*(R.crf(RULE.fair,KIND[k].life)+KIND[k].om);
  if(k==="hy"){q.stock=0;q.val=0}else{const m=make(k,y,p.src);q.e=m.e;q.raw=m.raw;q.full=p.mw*8760*RULE2.run/1e6/(m.e*U[KIND[k].good])}S.plants.push(q);return q}

// ---------- one year of the works
const lawful=(S,src)=>!(src==="coke"&&S.law.coal&&S.y>=S.law.coal);        // when the last coal station closes, works must not use coke either
function start(S,g){
  const y=S.y,L=S.last&&S.last.mol,B={y,g,half:0,price:{},need:{},tiers:{},left:{},works:[],stores:[],spare:[],made:{bread:[0,0,0,0],fuel:[0,0,0,0]},home:{bread:[0,0,0,0],fuel:[0,0,0,0]}};
  for(const id in S.mol.patent)if(S.mol.patent[id].to===y)S.news.push(["free",{id,c:S.mol.patent[id].c,with:S.mol.patent[id].with??-1}]);
  for(const x of GOODS){B.price[x]=worldPrice(S,x);B.need[x]=need(x,y);B.tiers[x]=tiers(S,x);B.left[x]=B.tiers[x].map(a=>[...a])}
  S.plants.forEach((p,i)=>{const K=KIND[p.k];if(!K.mol)return;if(p.k==="hy"){B.stores.push({p,i,rt:trip(S,p.c),took:0,paid:0,gave:0,o:null});return}
    const s=skill(S,p.c,p.k,p.src),old=L&&L.works[p.id],w={p,i,g:K.good,u:U[K.good],e:p.e,q:s.q,fee:s.fee,to:s.to,raw:rawCost(S,p.raw,p.c),co2:rawCO2(p.raw),rest:p.rest>=y?1:lawful(S,p.src)?0:2,steady:steady(p.k,p.src),half:free(p.k)?0:S.A*RULE2.charge,help:helpFor(S,p.c,K.good),
      twh:0,paid:0,hours:0,smoke:0,low:0,dear:0,sofar:0,sold:[0,0,0],got:[],turn:[],best:-1e9,guess:old?old.amount:p.full*.6*s.q};w.rank=rank(S,w.g,w);B.works.push(w)});
  // one order for everything: what is cheapest to make comes first, buys its power first and sells first. w.tiers (for the screens): what a works finds of the market after those before it
  B.order=[...B.works].sort((a,b)=>a.rank-b.rank||a.p.id-b.p.id);for(const x of GOODS){const T=B.tiers[x].map(a=>[...a]);for(const w of B.order)if(w.g===x){w.tiers=T.map(a=>[...a]);let n=w.guess;for(const a of T){const z=Math.min(a[0],n);a[0]-=z;n-=z}}}
  return B}
const helpFor=(S,c,good)=>S.mol.help&&S.mol.help.c===c&&S.y<S.mol.help.to&&good==="fuel"?S.mol.help.help:0;
// the order of the works: raw material and power for what brings one € at the world price, with the same price of power for all (what stations got from works on average in the last years; works that run steadily pay their part of the standing charge on top). So two equal works never change places: the older one comes first
const level=S=>{if(S.mol.pay!==undefined)return S.mol.pay;const B=S.last&&S.last.mol,l=B?B.spare.flatMap(x=>Object.values(x||{}).filter(a=>a.length).map(a=>a[0][0])):[];return l.length?Math.min(...l):100};
const rank=(S,good,w)=>(w.raw+w.e*(level(S)+w.half))/Math.max(1e-9,w.q*(worldPrice(S,good)*(1-w.fee)+w.help));
// what a works does in one moment. L: the offers [€ for a MWh, MW, …], cheapest first; T: what the market still takes [amount, €], dearest first; h: TWh of one MW in this moment. It buys power as long as a MWh costs less than the goods made from it bring, so what it has bought it never regrets
function settle(L,T,w,half,most,h){const unit=w.e*w.u/(h*w.q),use=[];let i=0,j=0,n=most,x=0,best=-1e9,rest=L.length?L[0][1]:0,room=T[0][0]*unit;
  while(n>1e-9){while(j<L.length&&rest<=1e-9){j++;rest=j<L.length?L[j][1]:0}while(i<T.length&&room<=1e-9){i++;room=i<T.length?T[i][0]*unit:0}if(i>=T.length)break;
    const v=(w.q*(T[i][1]*(1-w.fee)+w.help)-w.raw)/w.e;if(v>best)best=v;if(j>=L.length||L[j][0]+half>=v)break;const d=Math.min(n,room,rest);use.push([j,i,d]);n-=d;room-=d;rest-=d;x+=d}
  return{x,use,best,out:j>=L.length}}
// hydrogen stores offer what they hold like a station
function offer(S,B,of,s,w){for(const h of B.stores){const mw=Math.min(h.p.mw*.9,h.p.stock/w);h.o=mw>1e-6?[h.p.val+1,mw,h.i]:null;if(h.o)of[h.p.r].push(h.o)}}
// after the homes: the offers that are left go to the works, the cheapest offer first, the works that can pay most first
function run(S,B,{s,w,of,m,acc,made,cost}){
  const root=B.g;let extra=0;
  for(const h of B.stores)if(h.o){const j=of[h.p.r].indexOf(h.o),q=m.used[h.p.r][j]*w;h.p.stock=Math.max(0,h.p.stock-q);h.gave+=q;m.used[h.p.r][j]=h.o[1]}
  const spare={},offers={};
  for(const g of new Set(root)){const L=[];of.forEach((l,r)=>{if(root[r]===g)l.forEach((o,j)=>{const x=o[1]-m.used[r][j];if(x>1e-6){const p=S.plants[o[2]],f=KIND[p.k].fuel;L.push([o[0],x,r,j,o[2],f?(D.co2[f]||0)/p.eff:0])}})});if(L.length)offers[g]=L.sort((a,b)=>a[0]-b[0])}
  const buy=(o,q,half)=>{o[1]-=q;m.used[o[2]][o[3]]+=q;const e=q*w,p=S.plants[o[4]],a=acc[p.c],z=e*(o[0]+half);a.sold+=z;a.fuel-=e*cost[o[4]];a.out+=e;made[o[4]]+=e;B.half+=e*half;if(half)extra+=e*RULE2.charge;a.co2+=e*o[5];return z};
  for(const x of B.order){if(x.rest)continue;const L=offers[root[x.p.r]];if(!L){x.low+=WS[s];continue}
    const half=x.half,T=B.left[x.g],most=x.p.mw*RULE2.run,z=settle(L,T,x,half,most,w),turn=x.turn[s]=T.slice(0,-1).map(a=>[a[0],0]);x.best=Math.max(x.best,z.best);if(z.x<=1e-9||z.x<(x.steady?x.p.mw*RULE2.least:0)){x[z.out?"low":"dear"]+=WS[s];continue}
    const got=[];let paid=0;for(const[j,i,d]of z.use){const o=L[j],n=d*w/(x.e*x.u)*x.q;paid+=buy(o,d,half);x.smoke+=d*w*o[5];T[i][0]-=n;x.sold[i]+=n;x.sofar+=n;if(turn[i])turn[i][1]+=n;got.push([o[0],d,0,0,0,o[5]])}
    x.got[s]=thin(got);x.twh+=z.x*w;x.paid+=paid;acc[x.p.c].run-=paid;x.hours+=z.x/most*WS[s]}
  for(const g of new Set(root)){const L=offers[g];if(!L)continue;
    const take=(v,mw)=>{let n=mw,paid=0;for(const o of L){if(o[0]>=v||n<=1e-9)break;const q=Math.min(n,o[1]);if(q<=0)continue;n-=q;paid+=buy(o,q,0)}return[mw-n,paid]};
    // hydrogen stores fill up when power is cheap against the dearest moment of last year
    for(const h of B.stores){if(root[h.p.r]!==g)continue;const top=S.last?Math.max(...S.last.price.map(q=>q[h.p.r])):0,room=h.p.mw*RULE2.store.year/1e6-h.p.stock;if(room<=0)continue;const[mw,paid]=take(h.rt*top*.8,Math.min(h.p.mw*RULE2.store.charge,room/h.rt/w));if(mw<=1e-9)continue;const e=mw*w*h.rt;h.p.val=(h.p.val*h.p.stock+paid)/(h.p.stock+e);h.p.stock+=e;h.took+=mw*w;h.paid+=paid;acc[h.p.c].run-=paid}
    spare[g]=thin(L)}
  B.spare[s]=spare;return extra}
const thin=L=>{const o=[];for(const a of L){const c=a[0],x=a[1],z=a[5];if(x<=1e-6)continue;const l=o[o.length-1];if(l&&(c-l[0]<1||c<l[0]*1.06)){const n=l[1]+x;l[0]=(l[0]*l[1]+c*x)/n;l[2]=(l[2]*l[1]+z*x)/n;l[1]=n}else o.push([c,x,z])}return o.map(a=>a.map(v=>+v.toPrecision(4)))};      // [€ for a MWh, MW, tonnes of CO2 for a MWh]
// the books of the goods: each works has sold what it made at the moment when it bought the power
function sell(S,B,acc){
  for(const x of GOODS){const T=B.tiers[x];for(const w of B.works){if(w.g!==x)continue;const best=w.twh/(w.p.e*w.u);w.made=best*w.q;w.rawPaid=best*w.raw*w.u;w.cost=w.rawPaid+w.paid;w.air=best*w.co2*w.u;let z=0,home=0;T.forEach((a,i)=>{z+=w.sold[i]*a[1];if(i<T.length-1)home+=w.sold[i]});
      w.income=z*w.u;w.home=home;w.helped=w.made*w.help*w.u;w.fees=0;const a=acc[w.p.c];for(const[to,f]of w.to){const v=w.income*f;w.fees+=v;a.fee-=v;acc[to].fee+=v}
      a.goods+=w.income+w.helped;a.raw-=w.rawPaid;a.co2+=w.air;if(x==="fuel")a.saved+=w.made*w.u*D.co2.oil;B.made[x][w.p.c]+=w.made;B.home[x][w.p.c]+=home}}}
export const parts=(B,c)=>B.home.bread[c]/B.need.bread+RULE2.fuel*B.home.fuel[c]/B.need.fuel;       // what a company brought to Denmark, as part of the need; fuel counts more
const short=v=>+v.toPrecision(5);
function book(S,B){const M=S.mol,works={};(M.past||=[]).push([S.y,Math.round(B.price.bread),short(B.price.fuel)]);
  for(const w of B.works){const h=Math.round(w.hours*8760*RULE2.run),why=w.rest===1?"rest":w.rest===2?"law":w.hours>.75?"runs":w.hours>.02?w.low>w.dear?"load":"part":w.low>w.dear?"load":w.best<=0?"price":"dear";
    works[w.p.id]={c:w.p.c,k:w.p.k,r:w.p.r,src:w.p.src||"",good:w.g,amount:short(w.made),home:short(w.home),cost:short(w.cost),unit:w.made>0?short((w.cost+w.p.keep)/w.made/w.u):0,power:short(w.twh),paid:short(w.paid),hours:h,raw:short(w.rawPaid),co2:short(w.air),smoke:short(w.smoke),income:short(w.income+w.helped),fee:short(w.fees),keep:short(w.p.keep),profit:short(w.income+w.helped-w.fees-w.cost-w.p.keep),q:short(w.q),why,got:w.got.map(l=>l||[]),turn:Array.from({length:NS},(_,i)=>(w.turn[i]||[]).map(a=>a.map(short)))}}
  const e=sum(B.works.map(w=>w.twh));if(e>1e-6){const p=(sum(B.works.map(w=>w.paid))-B.half)/e;M.pay=short(M.pay===undefined?p:.7*M.pay+.3*p)}
  for(const h of B.stores)works[h.p.id]={c:h.p.c,k:"hy",r:h.p.r,src:"",good:"",took:short(h.took),gave:short(h.gave),paid:short(h.paid),keep:short(h.p.keep),q:short(h.rt),stock:short(h.p.stock),why:h.took>0?"runs":"dear"};
  for(let c=0;c<NC;c++){const v=parts(B,c),z=M.age[c];z.goods+=v;z.n++;M.give[c]=M.give[c]*.8+.2*v;const g=(M.brings||=[0,1,2,3].map(()=>[0,0]))[c];GOODS.forEach((x,i)=>g[i]=g[i]*.8+.2*B.home[x][c]/B.need[x]);S.co[c].trust=clamp(S.co[c].trust+RULE2.like*clamp(M.give[c]/RULE2.enough,0,1),0,100)}
  return{price:B.price,need:B.need,made:{bread:B.made.bread.map(short),fuel:B.made.fuel.map(short)},home:{bread:B.home.bread.map(short),fuel:B.home.fuel.map(short)},works,spare:B.spare}}
// fertiliser alone, or fuel alone, wins at most so much of the liking (RULE2.alone): homes like a company best that brings both
const liking=([b,f],S)=>Math.min(1,Math.min(RULE2.alone,b/RULE2.enough)*(scarce(S,"bread")>1?RULE2.hunger:1)+Math.min(RULE2.alone,f*RULE2.fuel/RULE2.enough));
export const goodwill=(S,c)=>RULE2.goods*liking((S.mol.brings||[])[c]||[0,0],S);

// ---------- what a works would do in a year like the last one: a new one, or one that stands (p) with this source of hydrogen: then its own goods and its own power of last year are free again
export function card(S,c,k,r,src,p){
  const y=S.y,L=S.last,B=L&&L.mol,own=p&&p.id!==undefined,same=own&&(p.src||"")===(src||"");if(k==="hy"){const mw=size(k,y),e=storeGain(S,c,r)*mw*8760/1e6;return{k,mw,cost:R.costOf(k,r,y,S,c,src),firm:mw*KIND.hy.firm,hours:RULE2.store.hours,trip:trip(S,c),profit:e-price(k,y)*KIND.hy.om,keep:price(k,y)*KIND.hy.om}}
  const m=same?{e:p.e,raw:p.raw}:make(k,y,src),g=KIND[k].good,u=U[g],s=skill(S,c,k,src),raw=rawCost(S,m.raw,c),full=own?p.full:amount(k,y),mw=own?full*m.e*u*1e6/(8760*RULE2.run):size(k,y,src),keep=own?p.keep:price(k,y,src)*KIND[k].om,cost=!own?R.costOf(k,r,y,S,c,src):same?0:refitCost(S,c,p,src);
  const half=free(k)?0:S.A*RULE2.charge,w={e:m.e,u,q:s.q,fee:s.fee,raw,half,help:helpFor(S,c,g)},T=tiers(S,g),root=L.g[r],most=mw*RULE2.run,least=steady(k,src)?mw*RULE2.least:0;
  // the works that come before it in the order sell first, and so do those that are being built. A new one counts carefully: works that are only a little dearer do not give way either
  const less=n=>{for(const a of T){const z=Math.min(a[0],n);a[0]-=z;n-=z}};if(B){const mine=rank(S,g,w)*(own?1:1.5),order=ranks(S);for(const id in B.works){const o=B.works[id],z=order.get(+id);if(o.good!==g||!(o.amount>0)||z===undefined||own&&+id===p.id)continue;if(z<mine-1e-9||z<mine+1e-9&&(!own||+id<p.id))less(o.amount)}}
  for(const w of S.works)if(w.what==="plant"&&!w.over&&KIND[w.k].good===g)less(amount(w.k,y)*.7);
  const left=T.map(a=>[...a]),got=own&&B&&B.works[p.id]&&B.works[p.id].got||[],when=[];let twh=0,paid=0,hours=0,smoke=0,income=0,home=0,made=0,pays=-1e9;
  const turn=own&&B&&B.works[p.id]&&B.works[p.id].turn,old=T.map(()=>0),now=T.map(()=>0);       // a works that stands knows from last year what the market still took each time when its turn came
  if(turn&&turn.every(a=>!a.length||a.length===T.length-1))T.forEach((a,t)=>{if(t<T.length-1){const l=turn.filter(a=>a.length);left[t][0]=l.length?sum(l.map(a=>a[t][1]))+l[l.length-1][t][0]-l[l.length-1][t][1]:left[t][0]}});
  for(let i=0;i<NS;i++){if(turn&&turn[i].length===T.length-1)turn[i].forEach((a,t)=>{T[t][0]=Math.max(0,a[0]+old[t]-now[t]);old[t]+=a[1]});let l=B&&B.spare[i]&&B.spare[i][root]||[];if(got[i]&&got[i].length)l=[...l,...got[i]].sort((a,b)=>a[0]-b[0]);const h=8760*WS[i]/1e6,z=settle(l,T,w,half,most,h),on=z.x>1e-9&&z.x>=least;pays=Math.max(pays,z.best);if(!on){when.push({on:0,p:l.length?l[0][0]+half:null,low:z.out});continue}
    let bill=0;for(const[j,t,d]of z.use){const n=d*h/(m.e*u)*s.q;T[t][0]-=n;now[t]+=n;made+=n;income+=n*left[t][1];if(t<T.length-1)home+=n;bill+=d*(l[j][0]+half);smoke+=d*h*l[j][2]}
    twh+=z.x*h;paid+=bill*h;hours+=z.x/most*WS[i];when.push({on:z.x/most,p:bill/z.x,low:false})}
  const best=twh/(m.e*u),rawPaid=best*raw*u;income*=u;const fee=income*s.fee;income+=made*w.help*u;
  return{k,src,good:g,cost,mw,full:full*s.q,amount:made,part:home/need(g,y),power:twh,hours:Math.round(hours*8760*RULE2.run),q:s.q,fee,paid,raw:rawPaid,keep,income,profit:income-fee-paid-rawPaid-keep,co2:best*rawCO2(m.raw)*u,smoke,saved:g==="fuel"?made*D.co2.oil:0,unit:made>0?(paid+rawPaid+keep+fee)/made/u:0,when,pays,left}}
// the place of each works in the order, counted once for a state
const ORDER=new WeakMap();
function ranks(S){const id=S.y+"_"+S.n+"_"+S.plants.length+"_"+(S.mol.turn||0);let m=ORDER.get(S.last);if(!m||m.id!==id){m=new Map();m.id=id;for(const p of S.plants)if(KIND[p.k].good){const s=skill(S,p.c,p.k,p.src),g=KIND[p.k].good;m.set(p.id,rank(S,g,{e:p.e,q:s.q,fee:s.fee,raw:rawCost(S,p.raw,p.c),half:free(p.k)?0:S.A*RULE2.charge,help:helpFor(S,p.c,g)}))}ORDER.set(S.last,m)}return m}
// a hydrogen store: € a year for a kW, from the difference between the dearest and the cheapest power
function storeGain(S,c,r){const L=S.last,B=L.mol,rt=trip(S,c),half=0,top=Math.max(...L.price.map(q=>q[r]));let low=1e9;if(B)for(const x of B.spare)if(x&&x[L.g[r]]&&x[L.g[r]].length)low=Math.min(low,x[L.g[r]][0][0]);return Math.max(0,top-(low+half)/rt)*RULE2.store.year/8760}

// ---------- the source of hydrogen
const may=(S,src)=>src==="gas"&&!S.done.m1950?"know":!lawful(S,src)||src==="coke"&&S.law.coal?"law":"";
const LIKE={engineer:{coke:1,gas:1,water:1.1},treasurer:{coke:1.2,gas:1.2,water:.8},forester:{coke:.65,gas:.8,water:1.5}};
const MEMO=new WeakMap();
export function source(S,c,k,r){if(k!=="am")return undefined;const L=S.last;let m=MEMO.get(L);if(!m)MEMO.set(L,m=new Map());const id=S.y+"_"+c+"_"+r+"_"+S.A;if(m.has(id))return m.get(id);
  const like=LIKE[S.co[c].style]||{};let b="water",v=-1e9;for(const s of SOURCES){if(may(S,s))continue;const x=card(S,c,k,r,s),z=x.profit/x.cost;const w=z>0?z*(like[s]||1):z/(like[s]||1);if(w>v){v=w;b=s}}m.set(id,b);return b}
// the three sources side by side, for a works that stands (p) or for a new one (p: {k:"am",r})
export function sources(S,c,p){return SOURCES.map(src=>{const no=may(S,src),old=p.id!==undefined,x=card(S,c,"am",p.r,src,p),n=x.amount||1e-9;
    return{src,may:!no&&!(old&&p.src===src),why:no||(old&&p.src===src?"same":""),power:x.paid/n*1e3,raw:x.raw/n*1e3,rest:(x.keep+x.fee)/n*1e3,all:x.unit,co2:x.co2/n*1e3,smoke:x.smoke/n*1e3,mwh:x.power/n*1e3,amount:x.amount,hours:x.hours,profit:x.profit,cost:x.cost}})}
export const refitCost=(S,c,p,src)=>RULE2.refit*p.full*make("am",S.y,src).cap*U.bread;
export function refit(S,c,id,src){const p=S.plants.find(x=>x.id===id&&x.c===c&&x.k==="am"),a={ok:false,why:"",cost:0};if(!p)return{...a,why:"place"};a.cost=refitCost(S,c,p,src);const no=may(S,src);
  if(no)return{...a,why:no};if(p.src===src)return{...a,why:"same"};if(p.rest>=S.y)return{...a,why:"busy"};if(S.co[c].money-a.cost<-R.credit(S,c))return{...a,why:"money"};
  const m=make("am",S.y,src);S.co[c].money-=a.cost;p.src=src;p.e=m.e;p.raw=m.raw;p.mw=p.full*m.e*U.bread*1e6/(8760*RULE2.run);p.rest=S.y+RULE2.rest-1;S.mol.turn=(S.mol.turn||0)+1;S.news.push(["refit",{c,id,r:p.r,src}]);return{...a,ok:true}}

// ---------- the matters of level 2
function matter(S,w,old){const m=w==="race"?X.race(S,X.CONTEST[S.y]):w==="tender"?{type:"tender",y:S.y,cap:Math.round(num("help",S.y)*MEOH.h2mwh/MEOH.mwh),years:RULE2.help}:old();if(m&&(m.type==="law"||m.type==="lot"||m.type==="tender"))claim(S,m);return m}
// Which claim comes with a matter. First an idea that the player judged wrongly (a claim or a bet): it comes back one or two matters later with another claim. Else the calendar says what to ask, so that a contest of long ago is remembered (a claim, a subject, or a subject with an idea; the second list when the first has nothing left). Never the same claim twice, never the same idea with the same truth twice in a row
const WHEN={1900:["water","power"],1920:["arc","ammonia"],1940:["ammonia:speed ammonia:count","ammonia"],1960:["gas","ammonia"],1990:["hydrogen4 gas4 ammonia1","atoms carrier"],2000:["ammonia:count ammonia:speed","water"],2020:["cell power1","carrier"],2023:["methanol hydrogen1","carrier"],2030:["arc2 arc4","arc"],2040:["plasma","cool heat"]};
const fits=(x,w)=>w.split(" ").some(k=>{const[a,b]=k.split(":");return b?x.about===a&&x.tag===b:k===x.id||k===x.about||k===x.tag});
export function claim(S,m){const M=S.mol,old=CLAIMS.find(x=>x.id===M.claims[M.claims.length-1]),l=CLAIMS.filter(x=>S.y>=x.from&&S.y<=x.to&&!M.claims.includes(x.id)&&!(old&&x.tag===old.tag&&+x.true===+old.true));if(!l.length)return null;let q=[];const w=M.again&&M.again[0];
  if(w){w.n++;if(w.n>1||R.random(S)<.5){q=l.filter(x=>x.tag===w.tag);if(!q.length)q=l.filter(x=>w.idea&&ideaOf(x.tag)===w.idea);M.again.shift()}}
  for(const k of WHEN[S.y]||[])if(!q.length)q=l.filter(x=>fits(x,k));if(!q.length)q=l;
  const x=q[Math.floor(R.random(S)*q.length)];M.claims.push(x.id);m.claim=x.id;return x.id}
// 1: "true", 0: "not true", null: let it pass. The computer companies judge too: the stronger they play, the better. Whoever has made the claim calls it true
export function answerClaim(S,m,me=-1,call=null){const x=CLAIMS.find(x=>x.id===m.claim);if(!x||m.calls)return null;const o=[0,1,2,3].map(c=>{let k=call;if(c!==me){if(S.co[c].style===x.who)k=1;else{const z=R.random(S),sure=SURE[S.level??2];k=z<.25?null:R.random(S)<sure?x.true:1-x.true}}const ok=k===null||k===undefined?null:(+k===+x.true);if(ok!==null){S.mol.judge[c][ok?0:1]++;S.mol.age[c].judge+=ok?1:-1;S.co[c].trust=clamp(S.co[c].trust+(ok?1:-1)*RULE2.call,0,100);if(c===me){said(S,"claim",ideaOf(x.tag),ok);if(!ok)again(S,x.tag,ideaOf(x.tag))}}return ok});m.calls=o;return{true:+x.true,ok:o}}
// the result of a contest: know, patent, prize. The page plays the rounds with race.step and race.extra; what is missing is played by the computer
export function answerRace(S,m,me=-1){while(m.round<m.rounds)X.step(S,m,-1);const x=X.result(m),M=S.mol,id=m.id;M.turn=(M.turn||0)+1;const bursts=m.trials.map(l=>l.filter(t=>t.burst).length);
  x.paid=bursts.map((n,c)=>{const z=n*RULE2.burst*Math.max(S.last?S.last.acc[c].homes:0,R.bill(S)*RULE.small);S.co[c].money-=z;S.co[c].trust=Math.max(0,S.co[c].trust-n);return z});x.bursts=bursts;
  x.score.forEach((v,c)=>{M.know[c][id]=Math.max(M.know[c][id]||0,short(v/100));M.age[c].tech+=v/100;M.all[c]+=v/100});
  const two=[x.win,x.tie].filter(c=>c>=0);if(two.length)M.patent[id]={c:x.win,with:x.tie,to:S.y+RULE2.patent};for(const c of two){M.age[c].tech+=RULE2.bonus;M.all[c]+=RULE2.bonus;S.co[c].trust=clamp(S.co[c].trust+RULE2.trust,0,100);if(id==="water"&&S.y<KIND.la.all)S.co[c].inv.la=1}
  // the bet counts like a claim judged rightly; whoever is wrong loses nothing. The computer companies bet too: the stronger they play, the better
  if(m.bet)[0,1,2,3].forEach(c=>{const ok=c===me?m.bet.me===m.bet.right:R.random(S)<SURE[S.level??2];if(ok){M.judge[c][0]++;M.age[c].judge++}if(c===me&&m.bet.me){said(S,"bet",ideaBet(id,m.bet.right),ok);if(!ok)again(S,"",ideaBet(id,m.bet.right))}});
  // the help of the next contests: one step more after a result below 60 or when the player let others do it, one step less after a first trial above 75
  if(me>=0){const f=m.trials[me][0];M.hint=clamp((M.hint||0)+(x.score[me]<60||m.eased?1:0)-(f&&!f.burst&&f.score>75?1:0),-3,3)}
  (M.log||={})[id]={y:S.y,at:m.at,start:m.start,trials:m.trials.map(l=>l.map(t=>[t.i,t.j,t.score,t.burst,t.round])),win:x.win,tie:x.tie,bet:m.bet};
  M.last={id,y:S.y,win:x.win,tie:x.tie,score:x.score};S.done["m"+S.y]=1;return x}
// ---------- the six ideas of the lab book (names in cards-mol.js)
const SURE=[.45,.62,.8],BETS={slow:"fast",far:"fast",both:"fast",side:"fast",back:"cool",hot:"cool",leak:"loss",heat:"loss",cold:"loss",steam:"heat",dry:"atoms"};            // how often calm, steady and strong companies judge rightly; to which idea the reason of a bet belongs
const ideaBet=(id,why)=>why==="far"&&id==="gas"?"heat":why==="far"&&id==="methanol"?"count":BETS[why];      // the balance stops all three, but what helps is another thing: gas wants heat, methanol wants pressure
const SHOWS={water:["atoms","loss"],arc:["atoms","cool"],ammonia:["atoms","fast","count","heat"],gas:["atoms","fast","count","heat"],cell:["atoms","loss"],methanol:["atoms","fast","count"],plasma:["atoms","cool","heat"]};      // which ideas a contest shows
export const ideaOf=tag=>(IDEAS.find(x=>x.tags.includes(tag))||{}).id||"";
const again=(S,tag,idea)=>{const l=S.mol.again||=[];if(l.length<3&&!l.some(a=>a.tag===tag&&a.idea===idea))l.push({tag,idea,n:0})};
function said(S,what,idea,ok){if(idea)(S.mol.said||=[]).push([S.y,idea,ok?1:0,what])}
// what the player has shown of each idea. seen: its contest has taken place; used: a bet or a claim on it was judged rightly; kept: rightly again in a later year; wrong: the last judgement on it was wrong
export const ideas=S=>IDEAS.map(({id})=>{const l=(S.mol.said||[]).filter(a=>a[1]===id),ok=l.filter(a=>a[2]);return{id,seen:l.length>0||Object.keys(S.mol.log||{}).some(k=>SHOWS[k].includes(id)),used:ok.length>0,kept:ok.some(a=>ok.some(b=>b[0]>a[0])),wrong:l.length>0&&!l[l.length-1][2]}});
// the tender of 2023: who asks for the least help for a MWh of fuel gets it for ten years. ask: € for a MWh, null: takes no part
export const lacks=(S,c)=>{let b=null;for(let r=0;r<NR;r++){const m=R.may(S,c,"me",r);if(!m.ok&&!["money","crew"].includes(m.why))continue;const x=card(S,c,"me",r),full=amount("me",S.y)*skill(S,c,"me").q,e=make("me",S.y),v=(rawCost(S,e.raw,c)+e.e*(S.A*RULE2.charge+15))/skill(S,c,"me").q+x.cost*(R.crf(RULE.fair,25)+KIND.me.om)/full-worldPrice(S,"fuel");if(b===null||v<b)b=v}return b};       // what is missing for a works to pay, € for a MWh
export function askOf(S,c,cap){const v=lacks(S,c),st=S.co[c].style;if(v===null)return null;const x=v*({engineer:.45,treasurer:.42,forester:.42,you:.45}[st]||.45)*(.7+.6*R.random(S));return Math.max(0,Math.min(cap,Math.round(x)))}
export function answerTender(S,m,me=-1,ask=null){const asks=[0,1,2,3].map(c=>c===me?ask:askOf(S,c,m.cap));let c=-1;asks.forEach((a,i)=>{if(a===null||a===undefined||a>m.cap)return;if(c<0||a<asks[c]||a===asks[c]&&R.homesOf(S,i)<R.homesOf(S,c))c=i});const help=c<0?0:asks[c];if(c>=0)S.mol.help={c,help,to:S.y+RULE2.help};S.mol.turn=(S.mol.turn||0)+1;S.done["m"+S.y]=1;return{asks,c,help}}

// ---------- crowns
export const blank=()=>({goods:0,n:0,tech:0,judge:0});
export function standing(S,dark=[0,0,0,0]){const M=S.mol,any=M.age.some(z=>z.tech>0),l=S.co.map((o,c)=>({c,homes:R.homesOf(S,c),energy:R.homesOf(S,c)*(1-dark[c]),tech:(any?M.age[c].tech:M.all[c])+RULE2.judge*M.age[c].judge,goods:M.age[c].n?M.age[c].goods/M.age[c].n:0})),h=R.held(S),lead={},free={};
  for(const k of["energy","tech","goods"]){const ok=l.filter(x=>x.homes>=RULE2.floor&&x[k]>1e-6).sort((a,b)=>b[k]-a[k]||b.homes-a.homes);lead[k]=ok.length?ok[0].c:-1;const f=ok.filter(x=>!RULE2.wander||x.c!==h[k]);free[k]=f.length?f[0].c:-1}
  l.lead=lead;l.next=free;l.held=h;return l}      // lead: who is best today, next: who would get the crown today (nobody wins the same crown twice in a row), held: who has it
function crown(S,week){const a=standing(S,week?week.dark:[0,0,0,0]),won={...a.next},n=RULE2.crowns[R.age(S.y-1)];for(const k in won)if(won[k]>=0)S.co[won[k]].crowns.push([S.y,k,n]);S.mol.age=[0,1,2,3].map(blank);S.co.forEach(o=>o.age={mwh:0,co2:0,pay:0,fair:0,dark:0,n:0});return won}

// ---------- how the computer companies think
// the characters in level 2: what is different from level 1 (rule)
const STYLES={};{const T={engineer:{price:.5,bold:.62,taste:{am:1,pl:1.3}},treasurer:{price:-.8,cover:1.12,line:1.05,bold:1.1,taste:{am:1.15,me:1,co:1.25,oi:1.2,ga:1.25,wo:1.1,wl:1.2,la:1.1}},forester:{price:-.25,cover:1.1,bold:.95,taste:{co:.95,oi:.85,ga:1}},you:{price:.15,bold:.78}};for(const k in STYLE)STYLES[k]={...STYLE[k],...T[k],taste:{...STYLE[k].taste,...(T[k]||{}).taste}}}
const yard=(S,c,r)=>{const l=R.taken(S,r).c;return!l.length||l.some(p=>p.id!==undefined&&(p.c===c||R.open(S,p,c)))};       // is there a yard for company c in region r?
function worth(S,c,k,r,st){const y=S.y,src=source(S,c,k,r),x=card(S,c,k,r,src),cost=price(k,y,src),h=R.homesOf(S,c),has=(S.mol.brings||[])[c]||[0,0],v=RULE2.goods*(liking(KIND[k].good==="bread"?[has[0]+x.part,has[1]]:[has[0],has[1]+x.part],S)-liking(has,S));
  // goods bring homes: a part of the country's homes that would come, at the yearly bill of a home
  const homes=v*.12*(1-h)*R.bill(S)*.12*(1+clamp(1-h/.2,0,1));return{mw:x.mw,cost,rate:(x.profit+homes)/cost,lack:0,card:x}}
const mood=(S,c,k,r,afraid)=>{const src=source(S,c,k,r),aim=(S.co[c].aim||[]).includes("goods");return(k==="am"&&src!=="water"?1-afraid*.6:1+afraid*.5)*(aim?1.4:1)};
export function aims(S,c,level=S.level??2){const o=S.co[c];if(!S.last||level===0){o.aim=[];return o.aim}const a=standing(S),noise=[1,.6,.1][level],h=a.held,st={engineer:{tech:.2,goods:.05},treasurer:{energy:.15,goods:.15},forester:{goods:.15}}[o.style]||{};
  const v=k=>{const l=a.filter(x=>x.c!==c&&x.c!==h[k]).map(x=>x[k]),b=Math.max(...l,1e-9);return clamp((a[c][k]-b)/(b+.05),-1,1)};
  const l=["energy","tech","goods"].filter(k=>h[k]!==c).map(k=>[k,v(k)+(st[k]||0)+noise*(R.random(S)*2-1)]).sort((p,q)=>q[1]-p[1]);o.aim=l.slice(0,2).map(x=>x[0]);return o.aim}
// a works changes its source of hydrogen when that pays within about eight years; one that stands still or loses money when it is old closes, and its yard is free
function change(S,c){if((S.y+c)%3||!S.last||!S.last.mol)return;const like=LIKE[S.co[c].style]||{};for(const p of S.plants){if(p.c!==c||p.k!=="am"||p.rest>=S.y)continue;const l=sources(S,c,p),now=l.find(x=>x.src===p.src),old=S.last.mol.works[p.id];let b=null;for(const x of l){if(!x.may)continue;const gain=(x.profit*(like[x.src]||1)-(lawful(S,p.src)&&!(p.src==="coke"&&S.law.coal)?(old&&old.why!=="rest"?old.profit:now.profit)*(like[p.src]||1):0))*8-x.cost;if(gain>0&&(!b||gain>b.gain))b={gain,x}}if(b&&S.co[c].money-b.x.cost>-.6*R.credit(S,c))return refit(S,c,p.id,b.x.src)}
  for(const p of S.plants){if(p.c!==c||!KIND[p.k].good||S.works.some(w=>w.over===p.id))continue;const w=S.last.mol.works[p.id];if(w&&w.why!=="rest"&&S.y-p.y0>(p.k==="ar"?8:15)&&w.profit<-.3*w.keep){R.close(S,c,p.id);return}}}

// ---------- what the screens show of the past
// prices of the last n years as the game had them, [[year, €], …] from old to new; before 1890 the printed numbers (NUM.price). bread: € for a tonne of nitrogen, fuel: € for a MWh
export function prices(S,good="bread",n=60){const k=good==="bread"?1:2,m=new Map((S.mol.past||[]).map(a=>[a[0],a[k]])),l=[];for(let y=Math.max(R.Y0,S.y-n);y<=S.y;y++)l.push([y,m.get(y)??(good==="bread"?Math.round(num("price",y)):short(R.fuelPrice(S,"oil",R.dec(y))))]);return l}
// what a line of S.hist holds more than in level 1: fertiliser and fuel made for Denmark in parts of a thousand of the need, then what each company brings (parts of a thousand, as in the crown of prosperity)
const row=S=>{const B=S.last&&S.last.mol;return B?[...GOODS.map(x=>Math.round(1000*sum(B.home[x])/B.need[x])),...[0,1,2,3].map(c=>Math.round(1000*parts(B,c)))]:[0,0,0,0,0,0]};

// ---------- the map of what is known, for the screen "reactions"
export const net=S=>X.IDS.map(id=>({id,year:+Object.keys(X.CONTEST).find(y=>X.CONTEST[y]===id),done:!!S.mol.know.some(k=>k[id]!==undefined),know:S.mol.know.map(k=>k[id]??null),patent:S.mol.patent[id]||null,active:!!(S.mol.patent[id]&&S.y<S.mol.patent[id].to),works:S.plants.filter(p=>KIND[p.k].mol&&uses(p.k,p.src).includes(id)).map(p=>p.id)}));

// ---------- the start: the computer plays level 1 until 1890, then the four begin level 2 with the same money
export const FIRST=1890;
export function prelude(o){const S=G.begin({...o,mol:0,level:1,styles:["you","you","you","you"]});while(S.y<FIRST){const ms=G.tick(S,-1);if(S.y<FIRST)for(const m of ms){if(m.type==="sign")G.answerSign(S,m,-1);else if(m.type==="draft")G.draftStep(S,m,-1);else if(m.type==="lot")G.answerLot(S,m,-1);else if(m.type==="law")G.answerLaw(S,m,-1);else G.answerWeek(S,m,-1)}}return S}
export function begin(o={}){const seed=o.seed||1,home=(o.homes||[8])[0],l=START[home],[sd,...rest]=l[seed%l.length],styles=o.styles||["you","engineer","treasurer","forester"];
  const S=prelude({seed:sd,homes:[home,...rest]}),money=R.bill(S)*RULE2.start;S.seed=seed;S.rnd=(seed*48271+11)%2147483647||1;S.level=o.level??2;S.hist=[];S.news=[];S.done={m1890:1};
  S.mol={v:1,know:[{},{},{},{}],patent:{},judge:[[0,0],[0,0],[0,0],[0,0]],age:[0,1,2,3].map(blank),all:[0,0,0,0],give:[0,0,0,0],help:null,brings:[0,1,2,3].map(()=>[0,0]),claims:[],last:null,hint:0,log:{},said:[],past:[]};
  S.co.forEach((o,c)=>{o.style=styles[c];o.money=money;o.trust=50;o.crowns=[];o.plan=null;o.queue=[];o.inv={};o.perk={};o.broke=0;o.lever=0;o.age={mwh:0,co2:0,pay:0,fair:0,dark:0,n:0};delete o.aim});
  S.fate=[];C.fate(S);S.fate=S.fate.filter(id=>C.SIGNS[id].sign>=FIRST);const q=R.copy(S);R.year(q,true);S.last=q.last;S.hist=[G.row(S)];return S}
// calm, steady, strong in level 2 (rule of the game): how far they misjudge a building, how often they think (every 2nd, 1st, 1st year), how many orders at once. A bit better than in level 1, because a person has the contests as an extra chance
const MINDS={noise:[.45,.12,.05],every:[2,1,1],orders:[2,5,9]};
const chase=(S,c)=>[0,1,2,3].some(q=>q!==c&&R.homesOf(S,q)>RULE2.leader);
Object.assign(R.HOOK,{row,chase,styles:STYLES,minds:MINDS,yard,limits:RULE2.limits,hours:RULE2.store.hours,cap:(k,t)=>{const y=1855+10*t;return k==="hy"?storeCap(y):price(k,y)*1e3/size(k,y)},size,price,plant,source,start,offer,run,sell,book,goodwill,crown,matter,begin,aims,worth,mood,change,storeGain,answerRace,answerTender,answerClaim});
/* made by a program from /assets/js/game/one/mol.js, sha256 ceb3f6364b1ab120 */
