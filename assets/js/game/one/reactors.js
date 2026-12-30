// One Denmark, level 2: the seven reactors of the contests as pure functions. No page, no pictures, nothing fitted here. tools/game/one-reactions.mjs counts the maps with them and writes react-data.js,
// tests/one-reactions.test.mjs compares them with published values and with the open program Cantera; the page never loads this file.
// Every constant has its source beside it. "Choice of this bench" marks what was chosen for the game (the size of a flame, a load, what heat is used again); each choice lies inside the range of real devices.
import {Ucell,faraday,KWH_V,rate,PATM,LOOP,molar} from "../lab/physics.js";
import {equilibrium,R} from "../../../../src/tools/equilibrium.js";
import {SPECIES} from "../../../../src/tools/thermo.js";
import {pemfc,psatAtm,DH_H2O_LIQ,AMPH} from "../../../../src/bench/models.js";

export const K0=273.15,AMB=298.15,M_H2=2.01588,M_CO=28.0101,M_N=14.0067;                  // K; K; g/mol
export const kWhV=KWH_V;                                                                   // kWh for each kilogram of hydrogen and volt
const kWhPerKg=(kJ,g)=>kJ/g/3.6;                                                           // from kJ for each mol and g/mol to kWh/kg

// ---------- heat and disorder of the gases, seven coefficients below 1,000 K and seven above it
// Up to 3,500 K: src/tools/thermo.js (the data of GRI-Mech 3.0). For the two flames, up to 6,000 K: McBride, Gordon and Reno 1993 (NASA TM-4513) as distributed with Cantera 3.2.0 (nasa_gas.yaml), standard pressure REF bar.
export const REF=1.01325;
export const HOT={
  N2:{T:[200,1000,6000],lo:[3.53100528,-.000123660987,-5.02999437e-7,2.43530612e-9,-1.40881235e-12,-1046.97628,2.96747468],hi:[2.95257626,.00139690057,-4.92631691e-7,7.86010367e-11,-4.60755321e-15,-923.948645,5.87189252]},
  O2:{T:[200,1000,6000],lo:[3.78245636,-.00299673415,9.847302e-6,-9.68129508e-9,3.24372836e-12,-1063.94356,3.65767573],hi:[3.66096083,.000656365523,-1.41149485e-7,2.05797658e-11,-1.29913248e-15,-1215.97725,3.41536184]},
  NO:{T:[200,1000,6000],lo:[4.21859896,-.00463988124,1.10443049e-5,-9.34055507e-9,2.80554874e-12,9845.09964,2.28061001],hi:[3.26071234,.00119101135,-4.29122646e-7,6.94481463e-11,-4.03295681e-15,9921.43132,6.36900518]},
  N:{T:[200,1000,6000],lo:[2.5,0,0,0,0,56104.6378,4.19390932],hi:[2.41594293,.0001748906,-1.19023667e-7,3.02262387e-11,-2.0360979e-15,56133.7748,4.64960986]},
  O:{T:[200,1000,6000],lo:[3.1682671,-.00327931884,6.64306396e-6,-6.12806624e-9,2.11265971e-12,29122.2592,2.05193346],hi:[2.54363697,-2.73162486e-5,-4.1902952e-9,4.95481845e-12,-4.79553694e-16,29226.012,4.92229457]},
  N2O:{T:[200,1000,6000],lo:[2.2571686,.0113046338,-1.3671035e-5,9.68162098e-9,-2.93055583e-12,8741.77146,10.7579154],hi:[4.82318873,.00262685279,-9.58426058e-7,1.59991296e-10,-9.77416939e-15,8073.35662,-2.202366]},
  NO2:{T:[200,1000,6000],lo:[3.94403907,-.00158547444,1.66578984e-5,-2.04754478e-8,7.83503265e-12,2896.59865,6.31196225],hi:[4.88474429,.00217241639,-8.2807902e-7,1.57477293e-10,-1.05110549e-14,2316.48462,-.117357075]},
  CO2:{T:[200,1000,6000],lo:[2.35677352,.00898459677,-7.12356269e-6,2.45919022e-9,-1.43699548e-13,-48371.9697,9.90105222],hi:[4.63659493,.00274131991,-9.95828531e-7,1.60373011e-10,-9.16103468e-15,-49024.9341,-1.93534855]},
  CO:{T:[200,1000,6000],lo:[3.57953347,-.00061035368,1.01681433e-6,9.07005884e-10,-9.04424499e-13,-14344.086,3.50840928],hi:[3.04848583,.00135172818,-4.85794075e-7,7.88536486e-11,-4.69807489e-15,-14266.1171,6.0170979]}
};
const hOf=(d,T)=>{const a=T<d.T[1]?d.lo:d.hi;return a[0]+T*(a[1]/2+T*(a[2]/3+T*(a[3]/4+T*a[4]/5)))+a[5]/T},sOf=(d,T)=>{const a=T<d.T[1]?d.lo:d.hi;return a[0]*Math.log(T)+T*(a[1]+T*(a[2]/2+T*(a[3]/3+T*a[4]/4)))+a[6]};
export const H=(k,T)=>hOf(SPECIES[k],T)*R*T/1000;                                          // kJ/mol, gases of thermo.js
export const Hf=(k,T)=>hOf(HOT[k],T)*R*T/1000;                                             // kJ/mol, gases of the flames
const H2O_LIQ=-DH_H2O_LIQ;                                                                 // kJ/mol, liquid water at 25 °C (src/bench/models.js: NIST WebBook, CODATA)

// ---------- 1. water: power for each kilogram of hydrogen from an open alkaline cell
// Voltage and lost charge: ../lab/physics.js (Ulleberg 2003, parameters of Rizwan et al. 2021, both as printed by Cantisani et al. 2024, arXiv 2311.09882; the lost charge there does not depend on the temperature).
// Added here is the balance of heat: hydrogen and oxygen leave warm and wet at 1 atm. If the losses of the cell are smaller than this heat, a heater makes up for it with power, so no point can fall below the energy of the hydrogen itself.
// Water above the lye: Balej 1985 as printed in eq. 10 and 11 of the thesis webthesis.biblio.polito.it/10222 and in eq. 4c to 4h of Jin et al. 2025 (Appl. Therm. Eng. 262, 125154); bar, K; m = mol of KOH for each kg of water. 30 % KOH is the usual lye there.
export const LYE={w:.3,P:PATM};
const lgWater=T=>35.4462-3343.93/T-10.9*Math.log10(T)+.0041645*T;
export const waterVapour=T=>10**lgWater(T);
export function lyeVapour(T,w=LYE.w){const m=w/.0561/(1-w);return 10**(-.01508*m-.0016788*m*m+2.25887e-5*m**3+(1-.0012062*m+5.6024e-4*m*m-7.8228e-6*m**3)*lgWater(T))}
// Hydrogen in the oxygen: at 1 bar the measured share is near the limit of 2 % at 0.05 A/cm2 (Brauns and Turek 2020, Processes 8, 248, text to figure 6, 60 °C, 32 % lye). The hydrogen that seeps through does not depend on the
// current, the oxygen does: so the share goes with 1/current (the same assumption as in arXiv 2203.02991, eq. 18). From about 4 % on the mixture can burn (Brauns and Turek).
export const SEEP={i:500,share:2,burns:4};
export const seep=i=>SEEP.share*SEEP.i/i;                                                  // % of hydrogen in the oxygen
export const LEAST_H2=kWhPerKg(DH_H2O_LIQ,M_H2);                                           // 39.4 kWh/kg: what the hydrogen gives back when it burns to liquid water
export function water(i,Tc){const T=Tc+K0,U=Ucell(i,Tc),f=faraday(i),power=KWH_V*U/f,pw=lyeVapour(T),wet=1.5*pw/(LYE.P-pw),need=kWhPerKg(H("H2",T)+.5*H("O2",T)+wet*H("H2O",T)-(1+wet)*H2O_LIQ,M_H2);
  return{got:Math.max(power,need),can:LEAST_H2,U,f,power,need,wet,seep:seep(i)}}

// ---------- 2. and 7. a flame: gas at one temperature for a while, then cooling
// Rates: GRI-Mech 3.0 (Smith et al.) as distributed with Cantera 3.2.0 (gri30.yaml; n = number of the reaction there); cm3, mol, s, cal/mol. Only the reactions between these gases; the way back from the balance of each reaction.
const CAL=4.184,RC=83.14462618;                                                            // J; cm3 bar/(mol K)
export const KIN={
  arc:{sp:["N2","O2","NO","N","O","N2O","NO2"],re:[
    {n:1,l:{O:2},r:{O2:1},A:1.2e17,b:-1,E:0,M:{}},
    {n:178,l:{N:1,NO:1},r:{N2:1,O:1},A:2.7e13,b:0,E:355},
    {n:179,l:{N:1,O2:1},r:{NO:1,O:1},A:9e9,b:1,E:6500},
    {n:181,l:{N2O:1,O:1},r:{N2:1,O2:1},A:1.4e12,b:0,E:10810},
    {n:182,l:{N2O:1,O:1},r:{NO:2},A:2.9e13,b:0,E:23150},
    {n:185,l:{N2O:1},r:{N2:1,O:1},A:7.91e10,b:0,E:56020,low:{A:6.37e14,b:0,E:56640},M:{}},
    {n:187,l:{NO:1,O:1},r:{NO2:1},A:1.06e20,b:-1.41,E:0,M:{}},
    {n:188,l:{NO2:1,O:1},r:{NO:1,O2:1},A:3.9e12,b:0,E:-240}]},
  plasma:{sp:["CO2","CO","O2","O"],re:[
    {n:1,l:{O:2},r:{O2:1},A:1.2e17,b:-1,E:0,M:{CO2:3.6,CO:1.75}},
    {n:12,l:{CO:1,O:1},r:{CO2:1},A:1.8e10,b:0,E:2385,low:{A:6.02e14,b:0,E:3000},M:{O2:6,CO:1.5,CO2:3.5}},
    {n:31,l:{CO:1,O2:1},r:{CO2:1,O:1},A:2.5e12,b:0,E:47800}]}
};
function compile(k){const ix=Object.fromEntries(k.sp.map((q,i)=>[q,i])),list=o=>Object.entries(o).flatMap(([q,n])=>Array(n).fill(ix[q]));
  return{n:k.sp.length,sp:k.sp,re:k.re.map(r=>{const l=list(r.l),q=list(r.r);return{...r,l,q,dn:q.length-l.length,nu:k.sp.map((_,i)=>q.filter(x=>x===i).length-l.filter(x=>x===i).length),eff:r.M?k.sp.map(x=>r.M[x]??1):null}})}}
const made={},mech=id=>made[id]||(made[id]=compile(KIN[id])),arr=(o,T)=>o.A*T**o.b*Math.exp(-o.E*CAL/(R*T));
function constants(m,T){const g=m.sp.map(k=>hOf(HOT[k],T)-sOf(HOT[k],T)),c0=REF/(RC*T);return m.re.map(r=>{let d=0;r.nu.forEach((v,i)=>d+=v*g[i]);return{k:arr(r,T),k0:r.low?arr(r.low,T):0,K:Math.exp(-d)*c0**r.dn}})}
// change of the amounts n (mol for each mol that enters) in a second, at temperature T (constants C) and pressure p (bar)
function speed(m,C,T,p,n,out){let N=0;for(const x of n)N+=x;const V=N*RC*T/p;out.fill(0);
  for(let a=0;a<m.re.length;a++){const r=m.re[a],c=C[a];let M=0;if(r.eff)for(let i=0;i<m.n;i++)M+=r.eff[i]*n[i]/V;
    const k=r.low?c.k/(1+c.k/(c.k0*M)):r.eff?c.k*M:c.k;let f=k,b=k/c.K;for(const i of r.l)f*=n[i]/V;for(const i of r.q)b*=n[i]/V;const w=(f-b)*V;for(let i=0;i<m.n;i++)if(r.nu[i])out[i]+=r.nu[i]*w}
  return out}
function lu(A,n){const p=[];for(let c=0;c<n;c++){let k=c;for(let i=c+1;i<n;i++)if(Math.abs(A[i][c])>Math.abs(A[k][c]))k=i;const t=A[c];A[c]=A[k];A[k]=t;p.push(k);for(let i=c+1;i<n;i++){const f=A[i][c]/=A[c][c];if(f)for(let j=c+1;j<n;j++)A[i][j]-=f*A[c][j]}}return p}
function back(A,p,b,n){for(let c=0;c<n;c++){const t=b[c];b[c]=b[p[c]];b[p[c]]=t}for(let i=1;i<n;i++)for(let j=0;j<i;j++)b[i]-=A[i][j]*b[j];for(let i=n-1;i>=0;i--){for(let j=i+1;j<n;j++)b[i]-=A[i][j]*b[j];b[i]/=A[i][i]}return b}
// Stiff equations y' = f(t,y): the Rosenbrock pair of second and third order of Shampine and Reichelt (1997, SIAM J. Sci. Comput. 18, 1, "ode23s"), proved against Cantera in the tests. at(t) returns f as a function (y,out) for the time t; flat: f does not change with time
export function stiff(at,y0,t1,{rtol=1e-4,atol=1e-10,h0=1e-9,flat=false}={}){
  const N=y0.length,d=1/(2+Math.SQRT2),e32=6+Math.SQRT2,z=()=>new Float64Array(N);let n=Float64Array.from(y0),t=0,dt=Math.min(h0,t1),f0=at(0);
  for(let steps=0;t<t1;steps++){
    if(steps>1e5)throw new Error("too many steps");if(t+dt>t1)dt=t1-t;if(!flat)f0=at(t);const F0=f0(n,z()),J=Array.from({length:N},z),y=Float64Array.from(n),g=z(),Td=z();
    for(let j=0;j<N;j++){const e=1e-7*Math.max(Math.abs(n[j]),1e-8);y[j]+=e;f0(y,g);y[j]=n[j];for(let i=0;i<N;i++)J[i][j]=(g[i]-F0[i])/e}
    if(!flat){const e=1e-6*dt+1e-14;at(t+e)(n,g);for(let i=0;i<N;i++)Td[i]=(g[i]-F0[i])/e}
    for(;;){
      const W=J.map((r,i)=>r.map((x,j)=>(i===j?1:0)-dt*d*x)),P=lu(W,N),k1=back(W,P,F0.map((x,i)=>x+dt*d*Td[i]),N),fm=flat?f0:at(t+dt/2),fe=flat?f0:at(t+dt);
      const F1=fm(n.map((x,i)=>x+dt/2*k1[i]),z()),k2=back(W,P,F1.map((x,i)=>x-k1[i]),N).map((x,i)=>x+k1[i]),y1=n.map((x,i)=>x+dt*k2[i]),F2=fe(y1,z()),k3=back(W,P,F2.map((x,i)=>x-e32*(k2[i]-F1[i])-2*(k1[i]-F0[i])+dt*d*Td[i]),N);
      let err=0;for(let i=0;i<N;i++)err=Math.max(err,Math.abs(dt/6*(k1[i]-2*k2[i]+k3[i]))/(atol+rtol*Math.max(Math.abs(n[i]),Math.abs(y1[i]))));
      if(err<=1&&y1.every(Number.isFinite)){n=y1.map(x=>Math.max(x,0));t+=dt;dt*=Math.min(5,.8*Math.max(err,1e-6)**(-1/3));break}
      dt*=Number.isFinite(err)?Math.max(.1,.8*err**(-1/3)):.1;if(dt<1e-22)throw new Error("step too small")}
  }
  return Array.from(n);
}
// amounts after t1 seconds; Tof: temperature in K, a number or a function of the time
export function react(id,n0,Tof,t1,p,o={}){const m=mech(id),flat=typeof Tof==="number",at=t=>{const T=flat?Tof:Tof(t),C=constants(m,T);return(y,out)=>speed(m,C,T,p,y,out)};return stiff(at,n0,t1,{...o,flat})}
// the balance at T and p: the same reactions for a very long time
const rest={};export const settled=(id,T,p)=>rest[[id,T,p]]||(rest[[id,T,p]]=react(id,FLAME[id].feed,T,1e5,p,{rtol:1e-6}));
// One trial: the gas goes through a flame of the length `hold` with the speed v and is hot there; behind it the heat above 25 °C falls to 1/e in every length `fall`: dT/dt = -(T - 25 °C) v/fall. Choices of this bench:
// arc: the flames of Birkeland and Eyde were discs 0.9 m wide and 35 mm thick at 300 kW (Birkeland 1906, Trans. Faraday Soc. 2, 98, page 115; zenodo.org/record/1429765): 0.1 m lies between the thickness and the radius; the length of the cooling is chosen
// plasma: 0.1 bar lies between the 60 and 120 mbar of the torches of van de Steeg et al. 2021 (ACS Energy Lett. 6, 2876); both lengths are chosen
export const FLAME={arc:{p:PATM,hold:.1,fall:.1,feed:[.79,.21,0,0,0,0,0]},plasma:{p:.1,hold:.2,fall:.05,feed:[1,0,0,0]}};
export const chill=(id,Tc,v)=>(Tc+K0-AMB)*v/FLAME[id].fall;                                // K/s at the end of the flame
// Birkeland expects so many ions in his flame that loose atoms of N and O may be about as many as NO (1906, page 116). Choice of this bench: the gas starts in the flame with O2 and O already in balance; nitric oxide has to form there
export function broken(T){const K=Math.exp(hOf(HOT.O2,T)-sOf(HOT.O2,T)-2*(hOf(HOT.O,T)-sOf(HOT.O,T)))*REF/FLAME.arc.p,[a,b]=FLAME.arc.feed;let lo=0,hi=b;for(let i=0;i<60;i++){const x=(lo+hi)/2;4*x*x/((b-x)*(a+b+x))<K?lo=x:hi=x}return[a,b-lo,0,0,2*lo,0,0]}
export function flame(id,T,v,opt){const o=FLAME[id],m=mech(id),hot=react(id,id==="arc"?broken(T):o.feed,T,o.hold/v,o.p,opt),tc=o.fall/v,end=react(id,hot,t=>AMB+(T-AMB)*Math.exp(-t/tc),tc*Math.log((T-AMB)/(600-AMB)),o.p,opt),sum=(n,T)=>m.sp.reduce((a,k,i)=>a+n[i]*Hf(k,T),0),h0=sum(o.feed,AMB),eq=settled(id,T,o.p);
  return{hot,end,eq,q:sum(hot,T)-h0,qEq:sum(eq,T)-h0,sp:m.sp}}                             // q: kJ that a mol of gas has taken up
const fixed=n=>n[2]+n[6];                                                                  // mol of NO and NO2: nitrogen that is bound
// can: the balance at this heat with all its loose atoms, and every molecule of nitric oxide kept
export const arc=(Tc,v,opt)=>{const f=flame("arc",Tc+K0,v,opt);return{...f,got:kWhPerKg(f.q/fixed(f.end),M_N),can:kWhPerKg(f.qEq/fixed(f.eq),M_N),hotNO:fixed(f.hot),endNO:fixed(f.end),eqNO:fixed(f.eq)}};
export const LEAST_CO=kWhPerKg(Hf("CO",AMB)+.5*Hf("O2",AMB)-Hf("CO2",AMB),M_CO);           // 2.81 kWh/kg: CO2 = CO + 1/2 O2 and nothing else
// can: the balance at this heat, with every molecule of carbon monoxide kept (ideal). While the gas cools, loose atoms of oxygen split a little more carbon dioxide (reaction 31): at a few places the result is slightly better than that balance, there can is the result
export const plasma=(Tc,v,opt)=>{const f=flame("plasma",Tc+K0,v,opt),got=kWhPerKg(f.q/f.end[1],M_CO),ideal=kWhPerKg(f.qEq/f.eq[1],M_CO);return{...f,got,can:Math.min(ideal,got),hotCO:f.hot[1],endCO:f.end[1],eqCO:f.eq[1],ideal}};

// ---------- 3. ammonia: one bed at the same heat everywhere
// Rate and balance: ../lab/physics.js (Dyson and Simon 1968, Gillespie and Beattie). tau: m3 of catalyst for each kmol of gas in an hour, the same as in the converter of Cheema and Krewer 2018 (three beds, 0.076 m3, 662.54 kg/h):
// 18,700 volumes of gas (0 °C, 1 atm) for each volume of catalyst in an hour. 1 % of ammonia at the entrance (choice of this bench: the rate equation needs a little)
export const NH3={tau:LOOP.beds.reduce((a,x)=>a+x,0)/(LOOP.flow/molar(LOOP.feed)),feed:{h2:.7425,n2:.2475,nh3:.01}};
const mixN=z=>{const f=NH3.feed,n=1-z;return{h2:(f.h2-1.5*z)/n,n2:(f.n2-.5*z)/n,nh3:(f.nh3+z)/n,n}};
const nh3Limit=(T,P)=>{let a=0,b=.49;for(let i=0;i<60;i++){const m=(a+b)/2;rate(T,P,mixN(m))>0?a=m:b=m}return a};
export function ammonia(Tc,p,st=4000){const T=Tc+K0,P=p/PATM,lim=nh3Limit(T,P),dt=NH3.tau/st;let z=0;                                       // z: kmol of ammonia from each kmol of gas; the last bit to the balance as an exponential, so that no step can pass it
  for(let i=0;i<st;i++){const r=z=>rate(T,P,mixN(z))*dt,a=r(z);if(lim-z<1e-9)break;if(a>.02*(lim-z))z+=(lim-z)*(1-Math.exp(-a/(lim-z)));else{const b=r(z+a/2);z+=b}}
  const m=mixN(z);return{got:100*m.nh3,can:100*mixN(lim).nh3,mix:m}}

// ---------- 4. gas: natural gas and steam in a hot tube
// The gas at the end of the tube is in balance (Gibbs energy, src/tools/equilibrium.js). p, share of the hydrogen that the cleaning (PSA) keeps: Table 13 and section 2.3 of Mullen et al. 2023 (Int. J. Greenhouse Gas Control 126, 103904;
// eprints.whiterose.ac.uk/198972): 32 bar, 913 °C, 2.5 steam, 85 % of the methane, 90 % of the hydrogen. Choices of this bench: CO counts as hydrogen (shift complete); what the cleaning leaves over burns in the furnace;
// four fifths of the heat above 200 °C in the hot gas are used again, the heat of the steam that did not react is lost; nine tenths of the heat of the furnace reach the tubes and the boiler
export const SMR={p:32,keep:.9,again:.8,low:473.15,oven:.9};
const LHV_H2=H("H2",AMB)+.5*H("O2",AMB)-H("H2O",AMB),LHV_CO=H("CO",AMB)+.5*H("O2",AMB)-H("CO2",AMB),LHV_CH4=H("CH4",AMB)+2*H("O2",AMB)-H("CO2",AMB)-2*H("H2O",AMB);
const GAS=["CH4","H2O","CO","CO2","H2"],sumH=(n,T)=>GAS.reduce((a,k)=>a+n[k]*H(k,T),0);
export function gas(Tc,st){const T=Tc+K0,e=equilibrium({T,p:SMR.p,feed:{CH4:1,H2O:st},species:[...GAS,"C(gr)"]}),n=e.n,s={...n,H2:n.H2+n.CO,CO2:n.CO2+n.CO,CO:0,H2O:n.H2O-n.CO},Hin=H("CH4",AMB)+st*H2O_LIQ;
  const lost=(1-SMR.again)*(sumH(n,T)-sumH(n,SMR.low)),Q=(sumH(s,SMR.low)-Hin+lost)/SMR.oven,h2=s.H2,over=(1-SMR.keep)*h2*LHV_H2+n.CH4*LHV_CH4,fuel=LHV_CH4+Math.max(0,Q-over);
  const Qmin=(1-n.CH4)*(H("CO2",AMB)+4*H("H2",AMB)-H("CH4",AMB)-2*H2O_LIQ),can=h2*LHV_H2/(LHV_CH4+Math.max(0,Qmin-n.CH4*LHV_CH4));
  return{got:100*SMR.keep*h2*LHV_H2/fuel,can:100*can,h2,Q,over,spare:over-Q,X:1-n.CH4,n,soot:n["C(gr)"]||0}}

// ---------- 5. cell: the power that a fuel cell gives back from each kilogram of hydrogen
// Voltage: src/bench/models.js (Amphlett et al. 1995 as in the open program OPEM; membrane 0.178 mm, largest current 1.5 A/cm2). Hydrogen and air at P atm, both wet: the vapour of the water (Antoine, ibid.) takes the place of hydrogen and oxygen
// Hydrogen that slips through the membrane burns on the other side and gives no power: permeation coefficient k in mol/(m s Pa) of a membrane that touches liquid water, 1.8e-14 at 303.15 K with 18 kJ/mol (eq. 53 of Gass et al. 2024, J. Electrochem. Soc. 171, 034511, arXiv 2410.13323, after
// Weber and Newman 2004), written here as the current ix that this hydrogen would give. It loads the plates like a current: the voltage belongs to i + ix, the lamp gets only i
// Balance of heat, as in water(): gases and water come in at 25 °C, the air leaves with the heat of the cell and full of vapour. The power can never be more than the energy of the hydrogen less the heat that the air carries away; what is missing the cell has to give for a heater.
// Choices of this bench: twice the air that the hydrogen needs, no heat lost through the walls, nothing of the heat used again; the heat in the water that drips off (about 1 %) is left out
export const PEM={P:1,O2:.21,air:2,l:AMPH.l/100,k:1.8e-14,Ea:18000,T0:303.15};
export const slip=(Tc,p=PEM.P-psatAtm(Tc))=>2*96485.33212*PEM.k*Math.exp(PEM.Ea/R*(1/PEM.T0-1/(Tc+K0)))*p*101325/PEM.l;                                                                       // A/m2
export function cell(i,Tc){const T=Tc+K0,w=psatAtm(Tc),pO2=PEM.O2*(PEM.P-w),pH2=PEM.P-w,ix=slip(Tc),c=pemfc({j:(i+ix)/1e4,T,pH2,pO2}),V=Math.max(0,c.V);
  const o=PEM.air/2-.5,n=PEM.air/2*(1-PEM.O2)/PEM.O2,v=(o+n)*w/(PEM.P-w),away=o*H("O2",T)+n*H("N2",T)+v*(H("H2O",T)-H2O_LIQ),power=KWH_V*V*i/(i+ix),hold=Math.max(0,kWhPerKg(DH_H2O_LIQ-away,M_H2));       // for each mol of hydrogen: oxygen, nitrogen and vapour that leave, kJ
  return{...c,V,ix,power,hold,got:Math.min(power,hold),can:KWH_V*c.En,pO2,pH2,w,v}}

// ---------- 6. methanol from carbon dioxide
// Rates and constants of the balance: Vanden Bussche and Froment 1996 (J. Catal. 161, 1; eq. 3, Table 2, constants of Graaf et al. 1986; opened at terpconnect.umd.edu/~nsw/chbe446; the same numbers in Tables 7 and 11 of Bisotti et al. 2022, Ind. Eng. Chem. Res. 61, 2206, re.public.polimi.it/bitstream/11311/1217120): bar, mol for each kg of catalyst and second, measured from 180 to 280 °C and
// from 15 to 51 bar. load: litres of gas (0 °C, 1 atm) for each gram of catalyst and hour, as in the test of 935 hours of Warmuth et al. 2024 (ACS Appl. Mater. Interfaces 16, 8813; publikationen.bibliothek.kit.edu/1000168536): 5.00
export const MEOH={load:5,feed:{CO2:.25,H2:.75}};
const vb=(A,B,T)=>A*Math.exp(B/(R*T));
export const K1=T=>10**(3066/T-10.592),K3=T=>10**(-2073/T+2.029);
export function methRates(T,p){const pc=p.CO2,ph=p.H2,pw=p.H2O,pm=p.CH3OH,po=p.CO,d=1+3453.38*pw/ph+vb(.499,17197,T)*Math.sqrt(ph)+vb(6.62e-11,124119,T)*pw;
  return[vb(1.07,36696,T)*pc*ph*(1-pw*pm/(K1(T)*ph**3*pc))/d**3,vb(1.22e10,-94765,T)*pc*(1-pw*po/(K3(T)*pc*ph))/d]}
const partial=(a,b,P)=>{const n={CO2:.25-a-b,H2:.75-3*a-b,H2O:a+b,CH3OH:a,CO:b},N=1-2*a,p={};for(const k in n)p[k]=Math.max(n[k],1e-12)/N*P;return p};
const bed=(T,P,W,rtol=1e-5)=>stiff(()=>(y,out)=>{const r=methRates(T,partial(y[0],y[1],P));out[0]=r[0];out[1]=r[1];return out},[0,0],W,{flat:true,rtol,atol:1e-9,h0:W*1e-6});
// the balance of both reactions with the same constants: a (methanol) for a given b (carbon monoxide) from the first, then b from the second
export function methBalance(T,P){const half=(f,lo,hi)=>{for(let i=0;i<70;i++){const m=(lo+hi)/2;f(m)>0?lo=m:hi=m}return lo},A=b=>half(a=>{const p=partial(a,b,P);return 1-p.H2O*p.CH3OH/(K1(T)*p.H2**3*p.CO2)},0,Math.min(.25-b,(.75-b)/3));
  const b=half(b=>{const p=partial(A(b),b,P);return 1-p.H2O*p.CO/(K3(T)*p.CO2*p.H2)},0,.25);return[A(b),b]}
export function methanol(Tc,P,load=MEOH.load){const T=Tc+K0,y=bed(T,P,22.414/load*3.6),e=methBalance(T,P);return{got:400*y[0],can:400*Math.max(e[0],y[0]),co:400*y[1],coEq:400*e[1],a:y[0],b:y[1]}}      // % of the CO2 that has become methanol, or CO. Below 30 bar methanol runs ahead of the slower carbon monoxide and stands above the last balance for a while (up to 12 % of its value at 10 bar): there `can` is what came out
