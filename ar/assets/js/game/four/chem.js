// Four companies on one Denmark: molecules. Power that nobody needs becomes hydrogen, hydrogen becomes fertiliser and fuel. engine.js counts how much of each the country makes; this file says what it is worth and who gets it.
// Prices: fuel is worth as much as the oil that it replaces, with the tax on carbon dioxide, and for ships and planes with what the law on green fuel adds. Ammonia goes to the fields first and is worth there what nitrogen costs
// in that year. Rules of the game, no facts: how the money is shared between those who make hydrogen, those who make fuel of it and those who bring the carbon dioxide, and that electrolysers pay at most half of what their
// hydrogen brings for their power. Money in million euros of 2025, energy in TWh a year, nitrogen in thousand tonnes.
import {G} from "../data.js";
import * as E from "../engine.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
const {A,KINDS}=E,at=(x,t)=>Array.isArray(x)?x[t]:x,sum=l=>{let s=0;for(const x of l)s+=x;return s},CO=[0,1,2,3];
export const K=Object.fromEntries(KINDS.map((k,i)=>[k,i]));
// ---------- what a tonne of nitrogen cost: euros of 2025. The same row as in One Denmark (one/mol.js, NUM.price: there the sources are named, and tests/four-chem.test.mjs compares the two)
export const NITROGEN=[[1913,11300],[1916,11100],[1919,10300],[1922,9400],[1925,7900],[1928,6500],[1931,6900],[1934,5800],[1937,4900],[1939,5100],[1944,3700],[1950,2470],[1955,1790],[1960,1290],[1966,1280],[1969,600],[1972,1020],[1975,1470],[1978,940],[1981,960],[1984,790],[1987,500],[1993,380],[1999,330],[2002,380],[2005,510],[2008,670],[2014,640],[2017,550],[2020,840],[2023,960],[2025,820]];
export function nitrogen(y){const L=NITROGEN;if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const[a,p]=L[i-1],[b,q]=L[i];return p+(q-p)*(y-a)/(b-a)}return L[L.length-1][1]}
export const NH3=5.1667,NPART=14/17,ABROAD=17/14*2.4;      // MWh in a tonne of ammonia, the nitrogen in it, and tonnes of carbon dioxide for a tonne of nitrogen made from natural gas: as in engine.js
export const fieldOf=twh=>twh/NH3*1000*NPART;               // TWh of ammonia as thousand tonnes of nitrogen
// ---------- what the year brings. am, fu: TWh of ammonia and of fuel; N0, nA: nitrogen that the fields need, and what the arc works give; S0: what ships, planes and machines need
export function sales({am,fu,N0,nA=0,S0},law,t,y){
  const oil=G.price.oil[t]+law.tax*G.co2.oil,green=oil+law.green,n=(nitrogen(y)+law.tax*ABROAD)/1000,nT=fieldOf(am),field=Math.min(nT,Math.max(0,N0-nA)),over=Math.max(0,nT-field)/NPART*NH3/1000,shipA=Math.min(over,E.SHIPS*S0),shipF=Math.min(fu,Math.max(0,S0-shipA)),road=fu-shipF;
  return{oil,green,n,field,shipA,shipF,road,open:[Math.max(0,N0-nA-field),Math.max(0,S0-shipA-shipF)],arc:nA*n,am:field*n+shipA*green,fu:shipF*green+road*oil,makes:am+fu,burn:0};
}
export const needs=R=>{let N0=0,S0=0;for(const x of R.area){N0+=x.need.nitro;S0+=x.need.ships}return{N0,S0}};
// ---------- who gets it: PART of the money goes to hydrogen, to the works, to the carbon dioxide; ammonia needs none, there the works get that part too
const PART=RULE.mole.part;
export const HY=[K.electro,K.soec,K.split],CARBON=[K.biogas,K.capture,K.dac];
export const RECIPE={electro:"water",soec:"water",ammonia:"ammonia",efuel:"methanol",split:"plasma",arc:"arc",h2st:"cell"};       // which contest belongs to which works
// the carbon dioxide that each company can deliver, million tonnes a year. S(k,c,a): GW of a kind that a company has in a town; stack: what goes up the chimneys of a town
export function carbon(S,R,t){const o=[0,0,0,0,0],pl=G.plant;for(let c=0;c<5;c++)for(let a=0;a<A;a++)o[c]+=S(K.biogas,c,a)*8.76*pl.biogas.co2+S(K.dac,c,a)*8.76e-3;for(let a=0;a<A;a++){let all=0;for(let c=0;c<5;c++)all+=S(K.capture,c,a);if(all>0){const x=Math.min(all*8.76e-3,at(pl.capture.rate,t)*(R.area[a].stack||0));for(let c=0;c<5;c++)o[c]+=x*S(K.capture,c,a)/all}}return o}
export const hydro=(k,t)=>at(G.plant[KINDS[k]].eff,t);
// v: sales(); has(k,c): GW of a kind that a company has (4: nobody); co2: carbon(); rec(k,c): how good its recipe is. Answers what each company gets, and what a MWh of power in an electrolyser is worth (ez: TWh that they take)
export function divide(v,has,co2,t,rec=()=>1){
  const o=CO.map(()=>({h2:0,works:0,co2:0,arc:0})),all=v.am+v.fu,he=HY.map(k=>hydro(k,t));let h=0,C=0;for(let d=0;d<5;d++){for(let i=0;i<3;i++)h+=has(HY[i],d)*he[i];C+=co2[d]}
  const part=(k,c)=>{const m=has(k,c);if(!m)return 0;let x=0;for(let d=0;d<5;d++)x+=has(k,d);return m/x};
  for(const c of CO){const x=o[c];if(h>0){let m=0;for(let i=0;i<3;i++){const g=has(HY[i],c);if(g)m+=g*he[i]*rec(HY[i],c)}x.h2=(PART[0]*all+v.burn)*m/h}
    x.works=(PART[1]+PART[2])*v.am*part(K.ammonia,c)*rec(K.ammonia,c)+PART[1]*v.fu*part(K.efuel,c)*rec(K.efuel,c);if(C>0)x.co2=PART[2]*v.fu*co2[c]/C;x.arc=v.arc*part(K.arc,c)*rec(K.arc,c)}
  return o;
}
export const worthOf=(v,ez)=>ez>1e-9?(PART[0]*(v.am+v.fu)+v.burn)/ez:0;             // euros for a MWh of power that goes into electrolysers
// the same for the next MWh: fertiliser as long as the fields need more, then fuel for ships and planes, then fuel for the roads
export const nextOf=(v,t)=>{const p=G.plant;return PART[0]*hydro(K.electro,t)*Math.max(v.open[0]>.5?v.n*fieldOf(1)/p.ammonia.h2:0,v.open[1]>.05?v.green/p.efuel.h2:v.oil/p.efuel.h2)};
// the steady power that works need, GW for a GW (or for a tonne of carbon dioxide an hour), as in engine.js
export const steady=(k,t)=>{const p=G.plant[KINDS[k]],n=KINDS[k];return n==="efuel"||n==="ammonia"?p.el:n==="dac"?1e-3*at(p.el,t):n==="capture"?1e-3*at(p.el,t):n==="char"?at(p.flh,t)/8760*at(p.el,t):n==="arc"?at(p.flh,t)/8760:n==="pyro"?at(p.flh,t)/8760*at(p.el,t):0};
export const STEADY=["efuel","ammonia","dac","capture","char","arc","pyro"].map(n=>K[n]);
// the part of the year that the works of a town run, and only that long they take their power: those for fertiliser and fuel as far as there is hydrogen (and carbon dioxide) for them, those at the chimneys as far as something goes up there
export const runs=(R,k,a)=>{const w=R.run;if(!w)return 1;return k===K.ammonia?w[0][a]:k===K.efuel?w[1][a]:k===K.capture?w[2][a]:1};
// ---------- a look ahead: what the country would make with these works. h2: TWh of hydrogen that is left for them; am, ef: GW of works; co2: million tonnes
export function chain({h2,am,ef,co2}){const p=G.plant,a=Math.min(am*8.76,h2/p.ammonia.h2),left=Math.max(0,h2-a*p.ammonia.h2),f=Math.min(ef*8.76,left/p.efuel.h2,co2/p.efuel.co2);return{am:a,fu:f}}
/* made by a program from /assets/js/game/four/chem.js, sha256 174a7e4b619cee94 */
