// Calculation models of the process bench. No DOM in this file.
// Every equation and parameter comes from the source named beside it (see SOURCES in units.js).
import {NASA7} from "./nasa7.js";

export const R=8.314462618;        // J/(mol K)
export const F=96485.33212;        // C/mol
export const KB=1.380649e-23;      // J/K
export const NA=6.02214076e23;     // 1/mol
export const MW={H2:2.016,O2:31.998,H2O:18.015,CO2:44.009,CO:28.010,NH3:17.031,N2:28.014,CH3OH:32.042};
export const DH_H2O_LIQ=285.83;    // kJ/mol, standard enthalpy of formation of liquid water (NIST WebBook, CODATA)
export const V_TN=DH_H2O_LIQ*1000/(2*F); // thermoneutral voltage on the higher heating value, 1.481 V
export const KWH_PER_KG_PER_V=2*F/(MW.H2/1000)/3.6e6; // Faraday's law: 26.59 kWh per kg H2 per volt
export const H2_HHV=V_TN*KWH_PER_KG_PER_V;           // 39.38 kWh/kg, higher heating value of hydrogen from the same enthalpy

/* ---------- ideal-gas thermodynamics, NASA 7-coefficient polynomials (McBride, Gordon, Reno 1993) ---------- */
const co=(sp,T)=>{const d=NASA7[sp];return T<d.T[1]?d.lo:d.hi};
export const cpR=(sp,T)=>{const a=co(sp,T);return a[0]+T*(a[1]+T*(a[2]+T*(a[3]+T*a[4])))};
export const hRT=(sp,T)=>{const a=co(sp,T);return a[0]+T*(a[1]/2+T*(a[2]/3+T*(a[3]/4+T*a[4]/5)))+a[5]/T};
export const sR=(sp,T)=>{const a=co(sp,T);return a[0]*Math.log(T)+T*(a[1]+T*(a[2]/2+T*(a[3]/3+T*a[4]/4)))+a[6]};
export const gRT=(sp,T)=>hRT(sp,T)-sR(sp,T);
export const Hk=(sp,T)=>hRT(sp,T)*R*T/1000;   // kJ/mol
// reaction enthalpy of CO2 -> CO + 1/2 O2 at 298.15 K from the same data
export const DH_CO2=Hk("CO",298.15)+0.5*Hk("O2",298.15)-Hk("CO2",298.15);

/* ---------- CO2 = CO + 1/2 O2 and O2 = 2 O : equilibrium of 1 mol CO2 at T [K], p [bar] ---------- */
export const P0=1.01325;            // bar: the polynomials hold the Gibbs energy at 1 atm, the pressures here are in bar
export const Kp1=T=>Math.exp(-(gRT("CO",T)+0.5*gRT("O2",T)-gRT("CO2",T)))*Math.sqrt(P0);   // bar^(1/2)
export const Kp2=T=>Math.exp(-(2*gRT("O",T)-gRT("O2",T)))*P0;                              // bar
function bisect(f,lo,hi,n=90){let flo=f(lo);for(let i=0;i<n;i++){const m=0.5*(lo+hi),fm=f(m);if((fm>0)===(flo>0)){lo=m;flo=fm}else hi=m}return 0.5*(lo+hi)}
export function co2Equilibrium(T,p=1){
  const K1=Kp1(T),K2=Kp2(T);
  const bOf=a=>bisect(b=>2*b*b*p/((a-b)*(1+(a+b)/2))-K2,a*1e-12,a*(1-1e-12));
  const f1=a=>{const b=bOf(a),n=1+(a+b)/2;return (a/(1-a))*Math.sqrt(((a-b)/2)/n*p)-K1};
  const a=bisect(f1,1e-14,1-1e-12),b=bOf(a);
  return state(a,b);
}
// a = mol CO, b = mol O atoms, both per mol CO2 fed
export function state(a,b){const n=1+(a+b)/2;return {a,b,n,CO2:1-a,CO:a,O2:(a-b)/2,O:b}}
export const enthalpy=(s,T)=>s.CO2*Hk("CO2",T)+s.CO*Hk("CO",T)+s.O2*Hk("O2",T)+s.O*Hk("O",T); // kJ per mol CO2 fed
// energy to bring 1 mol CO2 from 300 K to the state s at T, kJ/mol
export const heatIn=(s,T)=>enthalpy(s,T)-Hk("CO2",300);

/* ---------- thermal CO2 kinetics: GRI-Mech 3.0 reactions 1, 12 and 31; reverse rates from equilibrium ---------- */
const RC=83.14462618;               // cm3 bar/(mol K)
export const RCAL=R/4.184;          // 1.9872 cal/(mol K): the activation energies of the mechanism are in cal/mol, 1 cal = 4.184 J
export function rates(a,b,T,p){
  const s=state(a,b),V=s.n*RC*T/p;                       // cm3 per mol CO2 fed
  const c={CO2:s.CO2/V,CO:s.CO/V,O2:Math.max(s.O2,0)/V,O:Math.max(s.O,0)/V};
  const gCO2=gRT("CO2",T),gCO=gRT("CO",T),gO2=gRT("O2",T),gO=gRT("O",T),RT=RC*T;
  // (12) O + CO (+M) = CO2 (+M), Lindemann fall-off
  const M1=3.5*c.CO2+1.5*c.CO+6*c.O2+c.O;
  const kinf=1.8e10*Math.exp(-2385/(RCAL*T)),k0=6.02e14*Math.exp(-3000/(RCAL*T));
  const k1=kinf/(1+kinf/(k0*M1)),Kc1=Math.exp(-(gCO2-gCO-gO))*RT/P0;
  const r1=k1*(c.CO*c.O-c.CO2/Kc1);
  // (31) O2 + CO = O + CO2
  const k2=2.5e12*Math.exp(-47800/(RCAL*T)),Kc2=Math.exp(-(gO+gCO2-gO2-gCO));
  const r2=k2*(c.CO*c.O2-c.O*c.CO2/Kc2);
  // (1) 2 O + M = O2 + M
  const M3=3.6*c.CO2+1.75*c.CO+c.O2+c.O;
  const k3=1.2e17/T,Kc3=Math.exp(-(gO2-2*gO))*RT/P0;
  const r3=k3*M3*(c.O*c.O-c.O2/Kc3);
  return {da:V*(-r1-r2),db:V*(-r1+r2-2*r3),k1,k2,k3:k3*M3,r1,r2,r3,V};
}
// one backward-Euler step with Newton iteration on (a,b); Tn is the temperature at the end of the step
function beStep(a,b,h,Tn,p){
  let x=a,y=b;
  for(let it=0;it<30;it++){
    const f=rates(x,y,Tn,p),g1=x-a-h*f.da,g2=y-b-h*f.db;
    const ex=Math.max(1e-10,Math.abs(x)*1e-6),ey=Math.max(1e-12,Math.abs(y)*1e-6);
    const fx=rates(x+ex,y,Tn,p),fy=rates(x,y+ey,Tn,p);
    const j11=1-h*(fx.da-f.da)/ex,j12=-h*(fy.da-f.da)/ey,j21=-h*(fx.db-f.db)/ex,j22=1-h*(fy.db-f.db)/ey;
    const det=j11*j22-j12*j21;if(!isFinite(det)||det===0)return null;
    let dx=(-g1*j22+g2*j12)/det,dy=(-g2*j11+g1*j21)/det;
    let nx=x+dx,ny=y+dy;
    nx=Math.min(1-1e-13,Math.max(1e-15,nx));ny=Math.min(nx*(1-1e-13),Math.max(1e-18,ny));
    const conv=Math.abs(nx-x)<1e-12+1e-9*Math.abs(nx)&&Math.abs(ny-y)<1e-14+1e-9*Math.abs(ny);
    x=nx;y=ny;if(conv)return [x,y];
  }
  return null;
}
// integrate along a temperature profile Tof(t) from t0 to t1; step control by step doubling
function integrate(a,b,t0,t1,Tof,p,rec,tol=2e-4){
  let t=t0,h=(t1-t0)*1e-6,guard=0;
  while(t<t1&&guard++<200000){
    if(t+h>t1)h=t1-t;
    const full=beStep(a,b,h,Tof(t+h),p),half=beStep(a,b,h/2,Tof(t+h/2),p),two=half&&beStep(half[0],half[1],h/2,Tof(t+h),p);
    if(!full||!two){h*=0.25;if(h<1e-18)break;continue}
    const err=Math.max(Math.abs(full[0]-two[0])/(1e-6+Math.abs(two[0])),Math.abs(full[1]-two[1])/(1e-6+Math.abs(two[1])));
    if(err>tol){h*=Math.max(0.2,0.9*Math.sqrt(tol/err));continue}
    // Richardson extrapolation of the two half steps (second order)
    a=Math.min(1-1e-13,Math.max(1e-15,2*two[0]-full[0]));b=Math.min(a*(1-1e-13),Math.max(1e-18,2*two[1]-full[1]));
    t+=h;rec&&rec(t,a,b,Tof(t));
    h*=Math.min(4,Math.max(0.3,0.9*Math.sqrt(tol/Math.max(err,1e-12))));
  }
  return [a,b];
}
/* Hot zone at T for tau [s], then cooling at q [K/s] down to 300 K, then 1 s at 300 K.
   Returns the conversion after the hot zone and after cooling, with the path for the chart. */
export function co2Reactor({T,p=1,tau=1e-3,q=1e6}){
  const path=[];let a=1e-12,b=1e-13;
  const rec=(ph)=>(t,x,y,Tt)=>path.push({t,T:Tt,x,ph});
  path.push({t:0,T,x:0,ph:0});
  [a,b]=integrate(a,b,0,tau,()=>T,p,rec(0));
  const hot=state(a,b),qIn=heatIn(hot,T);
  const tc=(T-300)/q;
  [a,b]=integrate(a,b,tau,tau+tc,t=>Math.max(300,T-q*(t-tau)),p,rec(1));
  [a,b]=integrate(a,b,tau+tc,tau+tc+1,()=>300,p,rec(2));
  const end=state(a,b),eq=co2Equilibrium(T,p);
  return {hot,end,eq,qIn,path,tCool:tc,
    xHot:hot.a,xEnd:end.a,xEq:eq.a,
    eff:end.a*DH_CO2/qIn,effIdeal:hot.a*DH_CO2/qIn};
}
// thermal equilibrium line: conversion and efficiency with all conversion kept (ideal quench)
export function thermalLimit(T,p=1){const e=co2Equilibrium(T,p),qIn=heatIn(e,T);return {x:e.a,qIn,eff:e.a*DH_CO2/qIn,O:e.O}}

/* ---------- plasma process metrics (Snoeckx and Bogaerts 2017, definitions) ---------- */
export const VM=24.5;                                   // L/mol, valid at 298 K and 1 atm (as in the source)
export const seiKJL=(P_W,Q_Lmin)=>P_W/1000/Q_Lmin*60;   // kJ/L = J/cm3
export const kjmolToEv=x=>x*1000/(F);                   // kJ/mol -> eV per molecule
export const EV_PER_KJL=6.24e21*VM/NA;                  // 0.254 eV per molecule for 1 kJ/L, the factor of the source
export function plasmaMetrics({P_W,Q_Lmin,x,dH=DH_CO2}){
  const sei=seiKJL(P_W,Q_Lmin),seiMol=sei*VM;          // kJ/L, kJ/mol
  return {sei,seiMol,seiEv:kjmolToEv(seiMol),eff:x*dH/seiMol,ec:x>0?seiMol/x:Infinity,ecEv:x>0?kjmolToEv(seiMol/x):Infinity,nIn:Q_Lmin/VM*60}; // nIn mol/h
}

/* ---------- reduced electric field (my plasma toolkit, physics.py) ---------- */
export function reducedField({V_kV,gap_mm,p_kPa,T,f_kHz}){
  const N=p_kPa*1e3/(KB*T),E=V_kV*1e3/(gap_mm*1e-3);
  return {N,E,Td:E/N/1e-21,wN:f_kHz?2*Math.PI*f_kHz*1e3/N:0};
}

/* ---------- plasma ammonia design basis (my code for the geothermal polygeneration study) ---------- */
export const NL=22.414; // normal litres per mol (0 °C, 1 atm)
export function dbdAmmonia({feed_NLmin,sei_kJL,X}){
  const nFeed=feed_NLmin/NL*60/1000;          // kmol/h, H2:N2 = 3:1
  const nH2=0.75*nFeed,nN2=0.25*nFeed,nNH3=(2/3)*X*nH2;
  const mNH3=nNH3*MW.NH3,P=sei_kJL*feed_NLmin/60; // kg/h, kW
  return {nH2,nN2,nNH3,mNH3,P,ec:mNH3>0?P/mNH3:Infinity,recycle:X>0?(1-X)/X:Infinity,h2PerKg:1.5*MW.H2/MW.NH3};
}
// Haber-Bosch equilibrium constant, Gillespie and Beattie correlation as used in my code: 1/2 N2 + 3/2 H2 = NH3, atm^-1
export const KaNH3=T=>Math.pow(10,-2.691122*Math.log10(T)-5.519265e-5*T+1.848863e-7*T*T+2001.6/T+2.6899);
// equilibrium conversion of a 3:1 feed at T [K], P [atm], ideal gas
export function nh3Equilibrium(T,P){
  const K=KaNH3(T);
  // basis 1 mol N2 + 3 mol H2, x = fraction converted: N2 1-x, H2 3-3x, NH3 2x, total 4-2x
  const f=x=>{const n=4-2*x,yN=(1-x)/n,yH=(3-3*x)/n,yA=2*x/n;return yA/(Math.sqrt(yN)*Math.pow(yH,1.5)*P)-K};
  const x=bisect(f,1e-12,1-1e-12);return {x,yNH3:2*x/(4-2*x),K};
}

/* ---------- PEM water electrolysis cell (Liso et al. 2018) ---------- */
export const LISO={A:8.07131,B:1730.63,C:233.426,phi:0.75,mAn:1.0e-3,mCat:0.3e-3,rhoPt:21.45,rhoIrO2:11.7,dAn:2.9e-7,dCat:2.7e-7,
  EaAn:76e3,EaCat:4.3e3,Tref:298,i0An:5e-12,i0Cat:1e-3,aAn:1.2,aCat:0.5,CH:1000,DH:{60:2.4e-9,80:3e-9},dMem:175e-6};
export const psatAtm=Tc=>Math.pow(10,LISO.A-LISO.B/(LISO.C+Tc))/760;       // Antoine equation, mm Hg -> atm
export const Erev=T=>1.229-8.5e-4*(T-298.15);                                // V; my model code, also Amphlett et al. 1995
export function pemwe({j,Tc,pAn=1,pCat=1}){
  const L=LISO,T=Tc+273.15,ps=psatAtm(Tc);
  const pH2=pCat-ps,pO2=pAn-ps;
  const Voc=Erev(T)+R*T/(2*F)*Math.log((pH2/pCat)*Math.sqrt(pO2/pAn));
  const gAn=L.phi*L.mAn*6/(L.rhoIrO2*L.dAn),gCat=L.phi*L.mCat*6/(L.rhoPt*L.dCat);
  const arr=Ea=>Math.exp(-(Ea/R)*(1/T-1/L.Tref));
  const i0a=gAn*L.i0An*arr(L.EaAn),i0c=gCat*L.i0Cat*arr(L.EaCat);
  const act=(al,i0)=>R*T/(al*F)*Math.asinh(j/(2*i0));
  const Va=act(L.aAn,i0a),Vc=act(L.aCat,i0c);
  const sigma=F*F*L.CH*L.DH[Tc]/(R*T);                 // S/m
  const Vohm=L.dMem/sigma*j*1e4;                        // j in A/cm2
  const U=Voc+Va+Vc+Vohm;
  return {U,Voc,Va,Vc,Vohm,i0a,i0c,gAn,gCat,sigma,ps,sec:U*KWH_PER_KG_PER_V,effHHV:V_TN/U};
}
export function stack({U,j,area_cm2,cells}){
  const I=j*area_cm2,nH2=cells*I/(2*F);                 // mol/s
  const h2=nH2*MW.H2/1000*3600;                         // kg/h
  return {I,P:cells*U*I/1000,h2,h2o:h2*MW.H2O/MW.H2,o2:h2*0.5*MW.O2/MW.H2,heat:cells*I*(U-V_TN)/1000};
}

/* ---------- PEM fuel cell (Amphlett et al. 1995, as implemented in OPEM) ---------- */
export const AMPH={xi1:-0.948,xi3:7.6e-5,xi4:-1.93e-4,HHV:1.482,uF:0.95,A:50.6,l:0.0178,JMax:1.5};
export function pemfc({j,T,pH2=1,pO2=1,lambda=23,A=AMPH.A,l=AMPH.l,JMax=AMPH.JMax}){
  const i=j*A;
  const En=1.229-8.5e-4*(T-298.15)+4.308e-5*T*(Math.log(pH2)+0.5*Math.log(pO2));
  const cH2=pH2/(1.09e6*Math.exp(77/T)),cO2=pO2/(5.08e6*Math.exp(-498/T));
  const xi2=0.00286+0.0002*Math.log(A)+4.3e-5*Math.log(cH2);
  const act=i>0?-(AMPH.xi1+xi2*T+AMPH.xi3*T*Math.log(cO2)+AMPH.xi4*T*Math.log(i)):0;
  const rho=181.6*(1+0.03*j+0.062*Math.pow(T/303,2)*Math.pow(j,2.5))/((lambda-0.634-3*j)*Math.exp(4.18*(T-303)/T));
  const ohm=i*rho*l/A;
  const conc=j>0&&j<JMax?-(R*T/(2*F))*Math.log(1-j/JMax):(j>=JMax?Infinity:0);
  const V=En-act-ohm-conc;
  return {V,En,act,ohm,conc,rho,pd:V*j,eff:AMPH.uF*V/AMPH.HHV};
}
export function fcStack({V,j,A=AMPH.A,cells}){
  const I=j*A,nH2=cells*I/(2*F);
  const h2=nH2*MW.H2/1000*3600;
  return {I,P:cells*V*I/1000,h2,h2Feed:h2/AMPH.uF,h2o:h2*MW.H2O/MW.H2,heat:cells*I*(AMPH.HHV-V)/1000};
}

/* ---------- resources: wind (actuator-disc limit) and solar ---------- */
export const BETZ=16/27;
export const RHO_AIR=1.225;         // kg/m3, standard atmosphere at mean sea level: 288.15 K, 101.325 kPa (ISO 2533:1975)
export const windPower=({v,D,cp,n=1})=>n*0.5*RHO_AIR*Math.PI*D*D/4*v*v*v*cp/1e6;   // MW
export const solarPower=({G,area_m2,eff})=>G*area_m2*eff/1e6;                              // MW

/* ---------- products by stoichiometry ---------- */
export const STO={h2oPerH2:MW.H2O/MW.H2,o2PerH2:0.5*MW.O2/MW.H2,h2PerMeOH:3*MW.H2/MW.CH3OH,co2PerMeOH:MW.CO2/MW.CH3OH,h2PerNH3:1.5*MW.H2/MW.NH3,n2PerNH3:0.5*MW.N2/MW.NH3};

/* ---------- minimum work to separate CO2 from an ideal gas mixture (Gibbs energy of mixing) ---------- */
const gmix=y=>(y<=0||y>=1)?0:y*Math.log(y)+(1-y)*Math.log(1-y);
export function minWork({y,capture,purity,T=298.15}){
  // basis 1 mol feed: A feed, C product (CO2 at the given purity), B the rest
  const nC_co2=capture*y,nC=nC_co2/purity,nB=1-nC,yB=(y-nC_co2)/nB;
  const w=R*T*(nB*gmix(yB)+nC*gmix(purity)-gmix(y));    // J per mol feed
  const perMol=w/nC_co2/1000;                            // kJ per mol CO2 captured
  return {perMol,kWhPerT:perMol/MW.CO2*1e6/3600,yB};
}
