// The Earth of your game: the simple climate model FaIR, written again for the browser.
//   equations   Leach et al. 2021, Geoscientific Model Development 14, 3007, https://doi.org/10.5194/gmd-14-3007-2021 (carbon in four pools that empty more slowly the more they hold and the warmer it is)
//               Meinshausen et al. 2020, Geoscientific Model Development 13, 3571, https://doi.org/10.5194/gmd-13-3571-2020 (how much heat CO2, methane and nitrous oxide hold back, with their overlap)
//               Cummins et al. 2020, Journal of Climate 33, 7909, https://doi.org/10.1175/JCLI-D-19-0589.1 (three layers of the ocean)
//   parameters  500 sets that agree with what was measured: Smith et al. 2024, Geoscientific Model Development 17, 8569, https://doi.org/10.5194/gmd-17-8569-2024;
//               data version 1.6.1, https://doi.org/10.5281/zenodo.23208444 (CC BY 4.0)
// The program gives the same numbers as the Python package fair 2.2.5 (tests/climate.test.mjs). Only greenhouse gases are counted: soot, sulphur, the sun and volcanoes are left out.
// Fluorinated gases are counted as the amount of HFC-134a with the same warming over 100 years.

// the same for all sets: shares and years of the four pools of CO2 (g0 and g1 scale them), methane, nitrous oxide, HFC-134a
const A=[.2173,.224,.2824,.2763],TAU=[1e9,394.4,36.54,4.304],G0=.010178288,G1=11.41262243,IMAX=100;
const AIR=28.97/5.1352,PER={co2:AIR/44.009,ch4:AIR/16.043,n2o:AIR/44.013,hfc:AIR/102.03};      // ppm for a billion tonnes, ppb for a million tonnes, ppt for a thousand tonnes
const M0=729.2,N0=270.1,EM0=26.62406681,EN0=.999096312,REF=[277.15,731.41,273.87],TM=15.947876171198,TN=109,TH=14,NG0=.076755588,NG1=25.49528818,NI=65.44969575,NA=-.0065,HA=.365794734*Math.exp(13.98893314/13.9098841);
const SM=.000137887155122,SN=-.0001059667309364,ST=-6.29848576581285e-12,WATER=4.4e-5,O3T=-.037,RH=.16714;
const TRO={co2:1.05,ch4:.86,n2o:1.07};                                                           // the air above answers at once
export const GWP134=1300;                                                                         // HFC-134a against CO2 over 100 years, IPCC 2013, as in the emission data of the game

// heat held back, in watts for a square metre (Meinshausen et al. 2020, table 3)
const a1=-2.4785e-07,b1=.00075906,c1=-.0021492,d1=5.2488,a2=-.00034197,b2=.00025455,c2=-.00024357,d2=.12173,a3=-8.9603e-05,b3=-.00012462,d3=.045194;
export function forcing(co2,ch4,n2o,out=[0,0,0]){
  const x=co2-REF[0],top=-b1/(2*a1),al=x<=0?d1:x>top?d1-b1*b1/(4*a1):d1+a1*x*x+b1*x,rm=Math.sqrt(ch4),rn=Math.sqrt(n2o),rc=Math.sqrt(co2);
  out[0]=(al+c1*rn)*Math.log(co2/REF[0]);out[1]=(a3*rm+b3*rn+d3)*(rm-Math.sqrt(REF[1]));out[2]=(a2*rc+b2*rn+c2*rm+d2)*(rn-Math.sqrt(REF[2]));return out;
}
// exp of a small square matrix: halved until it is small, a series, then squared again
export function expm(M){
  const n=M.length,mul=(P,Q)=>P.map(r=>r.map((_,j)=>{let s=0;for(let k=0;k<n;k++)s+=r[k]*Q[k][j];return s})),I=M.map((r,i)=>r.map((_,j)=>+(i===j)));
  const big=Math.max(...M.map(r=>r.reduce((s,x)=>s+Math.abs(x),0))),q=Math.max(0,Math.ceil(Math.log2(big))+3),S=M.map(r=>r.map(x=>x/2**q));
  let E=I,T=I;for(let k=1;k<13;k++){T=mul(T,S).map(r=>r.map(x=>x/k));E=E.map((r,i)=>r.map((x,j)=>x+T[i][j]))}for(let k=0;k<q;k++)E=mul(E,E);return E;
}
// a year of the three layers: state = [heat held back, top layer, middle, deep]; the last column belongs to the new forcing
export function layers(p){
  const g=p.gamma,e=p.eps,M=[[-g,0,0,0,g],[1/p.c1,-(p.k1+p.k2)/p.c1,p.k2/p.c1,0,0],[0,p.k2/p.c2,-(p.k2+e*p.k3)/p.c2,e*p.k3/p.c2,0],[0,0,p.k3/p.c3,-p.k3/p.c3,0],[0,0,0,0,0]];
  return expm(M).slice(0,4);
}
// the sets of the data file: each number is a step between the smallest and the largest value of its column (65,535 steps)
export function unpack(D){
  const s=atob(D.sets),n=D.cols.length,at=i=>(s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8)/65535;
  return Array.from({length:s.length/2/n},(_,i)=>Object.fromEntries(D.cols.map((c,j)=>[c,D.lo[j]+at(i*n+j)*(D.hi[j]-D.lo[j])])));
}
// one set of parameters through all years. em: {co2: billion t, ch4: million t, n2o: million t, f: million t of CO2 equivalents, air: what else changes the life of methane}, one number for each year.
// gives for the end of each year: t warming in degrees, ppm CO2, ch4 and n2o in ppb, w heat held back, up what the Earth gains (W/m2); and end = the state after the last year. With "from", such a state, the years go on from there
export function run(p,em,from){
  const n=em.co2.length,L=p.L=p.L||layers(p),o={t:new Float32Array(n),ppm:new Float32Array(n),ch4:new Float32Array(n),n2o:new Float32Array(n),w:new Float32Array(n),up:new Float32Array(n)};
  const F=[0,0,0],B=forcing(p.p0,M0,N0,[0,0,0]);let[G,sum,air,gm,gn,gh,cm,cn,s0,s1,s2,s3]=from||[[0,0,0,0],0,0,0,0,0,M0,N0,0,0,0,0];G=G.slice();
  const th=TH*HA,fh=Math.exp(-1/th);
  for(let y=0;y<n;y++){
    // carbon
    const al=G0*Math.exp(Math.min(IMAX,p.i0+p.iu*(sum-air)+p.it*s1+p.ia*air)/G1),E=em.co2[y];sum+=E;air=0;
    for(let i=0;i<4;i++){const d=1/(al*TAU[i]),f=Math.exp(-d);G[i]=A[i]*E*al*TAU[i]*-Math.expm1(-d)+G[i]*f;air+=G[i]}
    // methane: what is already in the air lengthens or shortens its life
    const lt=TM*(em.air?em.air[y]:1)*(1+(cm-M0)*SM)*(1+(cn-N0)*SN)*(1+s1*ST),fm=Math.exp(-1/lt),tn=TN*NG0*Math.exp(Math.min(IMAX,NI+NA*gn)/NG1),fn=Math.exp(-1/tn);
    gm=(em.ch4[y]-EM0)*lt*(1-fm)+gm*fm;gn=(em.n2o[y]-EN0)*tn*(1-fn)+gn*fn;gh=em.f[y]*1000/GWP134*th*(1-fh)+gh*fh;
    const ppm=p.p0+PER.co2*air;cm=M0+PER.ch4*gm;cn=N0+PER.n2o*gn;
    // heat held back: the three gases, fluorinated gases, ozone and water high up that methane makes
    forcing(ppm,cm,cn,F);
    const w=(F[0]-B[0])*p.fc*TRO.co2+(F[1]-B[1])*p.fm*TRO.ch4+(F[2]-B[2])*p.fn*TRO.n2o+PER.hfc*gh*RH*.001*p.ff+(cm-M0)*p.oc+(cn-N0)*p.on+O3T*s1+(cm-M0)*WATER*p.fw;
    const t0=L[0][0]*s0+L[0][4]*w,t1=L[1][0]*s0+L[1][1]*s1+L[1][2]*s2+L[1][3]*s3+L[1][4]*w,t2=L[2][0]*s0+L[2][1]*s1+L[2][2]*s2+L[2][3]*s3+L[2][4]*w,t3=L[3][0]*s0+L[3][1]*s1+L[3][2]*s2+L[3][3]*s3+L[3][4]*w;
    s0=t0;s1=t1;s2=t2;s3=t3;o.t[y]=s1;o.ppm[y]=ppm;o.ch4[y]=cm;o.n2o[y]=cn;o.w[y]=w;o.up[y]=w-p.k1*s1+(1-p.eps)*p.k3*(s2-s3);
  }
  o.end=[G,sum,air,gm,gn,gh,cm,cn,s0,s1,s2,s3];return o;
}
// the value below which the share q of all sets lies (between two sets: a straight line)
export function share(list,q){const a=Float64Array.from(list).sort(),k=(a.length-1)*q,i=Math.floor(k);return a[i]+(a[Math.min(i+1,a.length-1)]-a[i])*(k-i)}
