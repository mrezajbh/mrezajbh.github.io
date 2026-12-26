// The equations behind the machines of the laboratory. Pure numbers: no page, no pictures, nothing fitted here. Every constant has its source beside it; the tests in tests/lab.test.mjs
// compare the results with values that the sources print. SI units unless a name says otherwise.
export const G0=9.80665,PATM=1.01325;                                                     // m/s2; bar
const lin=(x,x0,x1,a,b)=>a+(b-a)*(x-x0)/(x1-x0);
// a table as straight lines between its rows
export function table(R,x,k){let i=1;while(i<R.length-1&&R[i][0]<x)i++;return lin(x,R[i-1][0],R[i][0],R[i-1][k],R[i][k])}
// the largest value of f between a and b (one hill): golden section
export function top(f,a,b){const q=(Math.sqrt(5)-1)/2;let c=b-q*(b-a),d=a+q*(b-a),u=f(c),v=f(d);for(let i=0;i<60;i++){if(u>v){b=d;d=c;v=u;c=b-q*(b-a);u=f(c)}else{a=c;c=d;u=v;d=a+q*(b-a);v=f(d)}}return(a+b)/2}

// ---------- 1. The water wheel on the bench of John Smeaton
// Smeaton 1759, Phil. Trans. 51, 100 (overshot specimen and Table II, set 9): wheel 24 inches high, whole descent 30 inches, 2,900 inch-pounds of water power a minute.
// Theory: Borda 1770, as told by Capecchi 2013 (Adv. Hist. Stud. 2, 131): water that pushes a board gives half of its power at best, at half of its speed; water that sinks with the wheel gives all of it.
const IN=.0254,LB=.45359237;
export const WHEEL={H:30*IN,D:24*IN,m:2900/30*LB/60,slow:.28};                             // m, m, kg/s; slow (a choice of this bench): below this speed of the rim the buckets are full and the rest of the water runs over
export const KINDS=[{id:"under",drop:0},{id:"mid",drop:.5},{id:"over",drop:1}];            // share of the height of the wheel through which the water sinks in the buckets
// u = speed of the rim: force of the water on the rim (N), power (W), share of the power of the water
export function wheel(k,u){
  const{H,D,m,slow}=WHEEL,h=KINDS[k].drop*D,v=Math.sqrt(2*G0*(H-h)),take=h?Math.min(1,u/slow):1,push=m*take*(v-u),sink=h?m*G0*h/Math.max(u,slow):0,F=push+sink,P=F*u;
  return{v,F,P,share:P/(m*G0*H),take,all:m*G0*H};
}
export const wheelBest=k=>{const u=top(x=>wheel(k,x).P,.01,wheel(k,0).v*.98);return{u,...wheel(k,u)}};
// what he measured: overshot wheel, share of the whole descent, sets 8 to 10 (descent of 30 inches): effect over power; undershot wheel, sets 1 to 10 of Table I: speed of the wheel over speed of the water, effect over power
export const SMEATON={over:[[1755,2700],[1914,2900],[2221,3400]].map(([e,p])=>e/p),under:[[.34,1411/4358],[.35,1266/3970],[.34,1044/3329],[.355,901.4/2890],[.345,735.7/2439],[.336,561.8/1970],[.36,442.5/1524],[.377,328/1173],[.365,213.7/733],[.38,117/404.7]]};

// ---------- 2. The steam engine
// Saturated steam, IAPWS-IF97 (computed with the package iapws 1.5.5): pressure in bar, temperature in °C, volume of a kilogram of steam in m3, heat of the steam and of the water in kJ/kg
export const STEAM=[[.1,45.81,14.67056,2583.9,191.8],[.2,60.06,7.64815,2608.9,251.4],[.5,81.32,3.24015,2645.2,340.5],[1.01325,99.97,1.6733,2675.5,419],[1.5,111.35,1.15936,2693.1,467.1],[2,120.21,.88574,2706.2,504.7],[2.5,127.41,.7187,2716.5,535.4],[3,133.53,.60579,2724.9,561.5],[4,143.61,.46239,2738.1,604.7],[5,151.84,.3748,2748.1,640.2],[6,158.83,.31558,2756.1,670.5],[7,164.95,.27276,2762.7,697.1],[8,170.41,.24033,2768.3,721]];
// p·v of steam hardly changes with the pressure: the line between two rows is drawn through p·v
const pv=STEAM.map(r=>[r[0],r[0]*r[2]]);export const steamAt=p=>({p,T:table(STEAM,p,1),v:table(pv,p,1)/p,h:table(STEAM,p,3),hw:table(STEAM,p,4)});
export const ENGINE={V:Math.PI/4*.4**2*.8,n:1,need:60,pMax:8,cMin:.08};                    // sizes chosen for this bench: a cylinder 0.40 m wide with a stroke of 0.80 m, one turn a second, a mill that needs 60 kW
// p = pressure of the steam (bar), c = share of the stroke with the valve open, cold = with a condenser. After the valve closes the dry steam expands without heat from outside along p·V^1.135 = constant
// (the exponent follows from IAPWS-IF97 at constant entropy: 1.136 from 8 bar to 1 bar, 1.137 from 4 to 1, 1.134 from 6 to 0.5, 1.126 from 8 to 0.1), and the work is the area under that curve
export const KAPPA=1.135;
export function engine(p,c,cold){
  const{V,n}=ENGINE,back=cold?.1:PATM,mean=p*c*(1+(1-c**(KAPPA-1))/(KAPPA-1))-back,s=steamAt(p),w=cold?STEAM[0][4]:419,work=mean*100*V,kg=c*V/s.v,heat=kg*(s.h-w);       // kJ a stroke, kg a stroke, kJ a stroke
  return{mean,back,work,kg,heat,share:work/heat,power:2*n*work,steam:2*n*kg*3600,end:p*c**KAPPA,carnot:1-((cold?45.81:99.97)+273.15)/(s.T+273.15)};
}
// the pressure in the cylinder while the piston goes (x = share of the stroke)
export const pushing=(p,c,x)=>x<=c?p:p*(c/x)**KAPPA;
// the earliest closing of the valve that still gives the power that the mill needs
export function cutoff(p,cold){if(engine(p,1,cold).power<ENGINE.need)return null;let a=ENGINE.cMin,b=1;if(engine(p,a,cold).power>=ENGINE.need)return a;for(let i=0;i<50;i++){const m=(a+b)/2;engine(p,m,cold).power>=ENGINE.need?b=m:a=m}return b}
export const engineBest=()=>{const c=cutoff(ENGINE.pMax,true);return{p:ENGINE.pMax,c,cold:true,...engine(ENGINE.pMax,c,true)}};

// ---------- 3. Fifty beats a second
// Swing equation: 2H/f0 · df/dt = power made − power used (per unit), as in Fernández-Guillamón et al. 2019 (Renew. Sustain. Energy Rev., arXiv 2004.02951): H = 4 to 5 s for thermal plants, 2 to 4 s for water power; the load falls by 1 to 2 % when the frequency falls by 1 %.
// 49.0 Hz: from here on whole districts are switched off to save the rest (ENTSO-E, Technical background for LFDD, 2014); 47.5 Hz: power stations may leave the grid
export const GRID={f0:50,shed:49,dead:47.5,D:1.5,lag:.35};                                 // lag (a choice of this bench): time in which the steam follows the lever
export function swing(s,dt,H,load){                                                        // s: {f, pm, lever}
  s.pm+=(s.lever-s.pm)*(1-Math.exp(-dt/GRID.lag));const pe=load*(1+GRID.D*(s.f-GRID.f0)/GRID.f0);s.f+=GRID.f0/(2*H)*(s.pm-pe)*dt;return s;
}

// ---------- 4. The rotor in the wind tunnel
// Power coefficient of the rotor of the IEA 22 MW reference turbine (Zahle et al. 2024, DTU Wind E-0243) over tip-speed ratio (1 to 16 in steps of 0.5) and pitch (−6 to 20 degrees in steps of 1), in thousandths. Computed with blade element momentum theory
// from its published blade (windIO 2.1.1): 60 elements, Prandtl's losses at tip and hub, Buhl's correction. The same program gives 0.492 for the IEA 15 MW turbine at 9.0 and 0 degrees; its report prints 0.489 (Gaertner et al. 2020).
export const CP={l0:1,dl:.5,nl:31,b0:-6,db:1,nb:27,max:.4951,at:[9.12,.76],t:/*CP*/[-1,-1,0,0,1,1,1,2,2,3,3,4,4,5,5,5,6,6,7,7,8,8,8,9,9,9,10,0,0,1,2,3,4,5,6,7,8,9,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24,26,2,4,6,7,9,10,12,14,15,17,19,21,23,25,28,30,32,34,36,39,41,43,46,48,51,54,56,8,11,13,16,19,22,26,29,33,37,40,44,47,51,54,58,62,66,70,75,79,82,84,85,85,85,84,18,22,28,33,39,44,50,55,60,65,71,76,82,88,95,102,108,113,116,117,117,115,113,110,106,102,97,35,43,51,59,67,74,81,89,97,105,114,124,135,144,150,153,153,152,150,146,142,136,130,124,116,109,101,61,71,81,91,101,112,123,134,148,164,177,188,193,194,193,190,186,180,173,166,157,148,139,129,118,107,96,90,104,117,132,147,162,180,202,219,232,237,238,236,232,226,218,210,200,190,179,167,154,141,127,113,99,84,126,145,164,183,206,235,257,273,282,284,282,278,270,262,251,240,228,215,201,186,171,155,138,120,102,84,65,171,196,222,255,287,309,324,330,330,325,318,309,298,286,272,258,242,226,208,189,170,150,129,108,86,63,40,225,262,301,333,355,369,374,373,367,359,348,336,322,306,290,272,253,232,211,189,165,141,116,90,64,36,8,297,337,371,394,409,414,413,407,398,387,374,359,342,324,304,283,260,236,211,185,157,128,99,68,36,3,-31,360,396,422,439,447,447,443,435,424,411,396,379,360,339,316,291,265,237,208,177,145,111,76,40,3,-36,-76,401,432,454,467,472,471,466,458,446,432,416,397,375,352,326,298,268,236,202,166,129,90,49,7,-36,-82,-129,414,443,466,479,485,486,483,475,464,450,433,412,389,362,333,302,268,232,193,152,110,65,18,-31,-82,-135,-190,406,433,453,471,485,492,493,488,478,465,447,425,400,371,339,304,266,225,182,135,86,35,-19,-75,-133,-195,-258,388,413,433,452,469,485,494,494,488,476,459,437,410,379,343,304,262,216,167,114,59,1,-60,-124,-192,-262,-335,364,389,411,431,450,468,484,494,493,484,468,445,417,384,346,303,256,205,149,90,28,-38,-107,-180,-257,-337,-419,333,361,385,408,429,449,468,484,492,488,474,452,423,388,346,299,247,191,129,63,-7,-82,-160,-242,-329,-419,-513,297,328,356,382,406,429,451,469,483,487,477,456,427,389,345,294,237,174,105,32,-47,-130,-218,-310,-408,-510,-615,256,291,323,353,381,407,432,453,470,479,476,458,429,389,342,286,224,154,78,-3,-91,-183,-281,-385,-495,-608,-727,209,249,286,321,353,383,411,435,455,468,471,457,428,388,337,277,208,132,48,-42,-139,-242,-351,-467,-589,-716,-848,156,202,245,285,322,356,388,416,439,454,461,453,426,384,330,265,191,107,15,-84,-192,-306,-427,-556,-691,-833,-981,98,150,199,245,288,327,363,395,421,439,448,444,421,378,321,252,170,79,-21,-131,-249,-375,-510,-653,-802,-959,-999,41,95,149,202,250,295,335,371,401,422,433,432,413,370,310,236,148,48,-62,-182,-312,-450,-599,-756,-922,-999,-999,-4,42,97,154,209,260,306,346,380,404,417,418,402,360,297,218,123,15,-106,-237,-379,-531,-695,-868,-999,-999,-999,-37,1,47,104,165,221,273,319,356,384,400,402,388,348,282,197,95,-22,-153,-297,-452,-619,-798,-988,-999,-999,-999,-62,-30,9,57,117,180,238,289,331,362,381,384,371,333,265,174,64,-62,-205,-361,-530,-712,-909,-999,-999,-999,-999,-84,-55,-21,19,72,136,200,257,304,339,360,365,352,316,246,149,31,-106,-260,-430,-614,-812,-999,-999,-999,-999,-999,-102,-75,-46,-10,34,92,159,222,275,314,338,344,331,295,224,122,-5,-153,-320,-504,-703,-920,-999,-999,-999,-999,-999,-119,-94,-67,-35,4,52,117,185,243,287,314,322,309,272,200,91,-44,-203,-383,-582,-798,-999,-999,-999,-999,-999,-999]/*END*/};
export function cp(l,b){const x=Math.max(0,Math.min(CP.nl-1.0001,(l-CP.l0)/CP.dl)),y=Math.max(0,Math.min(CP.nb-1.0001,(b-CP.b0)/CP.db)),i=x|0,j=y|0,u=x-i,v=y-j,t=(a,c)=>CP.t[a*CP.nb+c];return((t(i,j)*(1-v)+t(i,j+1)*v)*(1-u)+(t(i+1,j)*(1-v)+t(i+1,j+1)*v)*u)/1000}
export const BETZ=16/27;

// ---------- 5. Hydrogen from the wind
// Voltage and current of an alkaline cell: Ulleberg 2003 (form of the equation) with the parameters of Rizwan et al. 2021, both as printed by Cantisani, Dovits and Jørgensen 2024 (arXiv 2311.09882, Table I and eq. 20)
// Reversible voltage: Brauns and Turek 2020 (Processes 8, 248, eq. A1). There also: most alkaline electrolysers cannot run below 10 to 25 % of their nominal load, because the hydrogen in the oxygen rises to the limit of 2 %
export const CELL={r1:2.18e-4,r2:-4.25e-7,s:.11793,t1:-.14529,t2:11.794,t3:395.68,T:80,full:2500,least:.2};     // full (A/m2) and least (share of the load) are choices of this bench
export const Urev=T=>{const K=T+273.15;return 1.50342-9.956e-4*K+2.5e-7*K*K};
export const Ucell=(i,T=CELL.T)=>Urev(T)+(CELL.r1+CELL.r2*T)*i+CELL.s*Math.log10((CELL.t1+CELL.t2/T+CELL.t3/T/T)*i+1);
export const faraday=i=>{const x=i/10;return x*x/(120+x*x)*.98};                          // i in A/m2; the source has mA/cm2
export const KWH_V=2*96485.33212/(2.01588e-3)/3.6e6;                                       // kWh for each kilogram and volt: 26.59
export const powerOf=i=>i*Ucell(i);                                                        // W/m2
export const FULL=powerOf(CELL.full);
// the current at a given load (1 = full)
export function current(load){let a=0,b=CELL.full;const w=load*FULL;for(let k=0;k<50;k++){const m=(a+b)/2;powerOf(m)<w?a=m:b=m}return(a+b)/2}
// hydrogen per kWh of power (kg) at a given load of a stack
export const kgPerKWh=load=>{if(load<=0)return 0;const i=current(Math.min(1,load));return faraday(i)/(KWH_V*Ucell(i))};
// A park with ten stacks and as much wind power. wind = share of its full power. No stack runs below a fifth of its load, and a stack that starts cold needs one to two hours
// (Sayed-Ahmed, Toldy and Santasalo-Aarnio 2024, Renew. Sustain. Energy Rev. 189, 113883, Table 1: alkaline, least load 20 %, cold start 1 to 2 h; here one and a half)
export const PARK={n:10,MW:100,cold:1.5,step:3};
// hydrogen as kg for each kWh that the full park would take, with n stacks of which `cold` are still warming up; starve = the alarm for the purity of the gas stops all of them
export function park(wind,n,cold=0){if(!n)return{h2:0,load:0};const load=wind*PARK.n/n;if(load<CELL.least)return{h2:0,load,starve:true};const l=Math.min(1,load);return{h2:(n-cold)/PARK.n*l*kgPerKWh(l),load:l,lost:Math.max(0,wind-n/PARK.n)}}
// Wind power on land in western Denmark, seven days from 9 o'clock on 10 April 2025, means of three hours as thousandths of the highest value of that year (Energinet, Energi Data Service: data.js, series landW)
export const WEEK=[230,539,858,941,887,882,824,799,593,485,583,515,505,422,333,260,201,49,29,10,108,333,441,456,373,240,358,412,328,216,93,49,44,34,10,10,98,172,201,294,539,760,755,632,613,387,230,113,39,25,44,29,64,88,88,88];
// t in steps of three hours, 0 to 56: a straight line from the middle of one step to the middle of the next
export function windAt(t){const x=Math.max(0,Math.min(WEEK.length-1.0001,t-.5)),i=Math.floor(x);return(WEEK[i]+(WEEK[i+1]-WEEK[i])*(x-i))/1000}
// the best way through the week, looked at every one and a half hours (112 looks): dynamic programming over the number of stacks that run
export function weekBest(){
  const N=2*WEEK.length,w=Array.from({length:N},(_,k)=>windAt((k+.5)/2));let V=Array(PARK.n+1).fill(0);const way=[];
  for(let k=N-1;k>=0;k--){const U=[],A=[];for(let p=0;p<=PARK.n;p++){let b=-1,m=0;for(let n=0;n<=PARK.n;n++){const g=park(w[k],n,Math.max(0,n-p));if(g.starve)continue;const v=g.h2+V[n];if(v>b+1e-15){b=v;m=n}}U.push(b);A.push(m)}V=U;way[k]=A}
  let n=0;const path=way.map(A=>n=A[n]);return{h2:V[0],path,kg:V[0]*PARK.cold*PARK.MW*1000};
}

// ---------- 6. Ammonia
// Rate: Dyson and Simon 1968 (form of Temkin and Pyzhev) as printed by Tyrański et al. 2023 (Energies 16, 6680, eq. 15 to 24): kmol of ammonia per m3 of catalyst and hour. Equilibrium: Gillespie and Beattie (ibid., eq. 16; 1/atm).
// Activity coefficients, heat of reaction and heat capacities: Cheema and Krewer 2018 (RSC Adv. 8, 34926, supplement, eq. S9 to S18), pressure in atm, temperature in K
const EXP=Math.exp,RC=1.987;
export const Ka=T=>10**(-2.691122*Math.log10(T)-5.519265e-5*T+1.848863e-7*T*T+2001.6/T+2.6899);
export const gamma=(T,P)=>({n2:.93431737+.3101804e-3*T+.295895e-3*P-.270729e-6*T*T+.4775207e-6*P*P,h2:EXP(EXP(-3.8402*T**.125+.541)*P-EXP(-.1263*T**.5-15.98)*P*P+300*EXP(-.011901*T-5.941)*(EXP(-P/300)-1)),nh3:.1438996+.2028538e-2*T-.4487672e-3*P-.1142945e-5*T*T+.2761216e-6*P*P});
export function rate(T,P,y){                                                               // y: {n2, h2, nh3} shares of the gas
  const g=gamma(T,P),n=y.n2*g.n2*P,h=y.h2*g.h2*P,a=Math.max(1e-6,y.nh3*g.nh3*P),K=Ka(T);return 1.7698e15*EXP(-40765/(RC*T))*(K*K*n*Math.sqrt(h**3/(a*a))-Math.sqrt(a*a/h**3));
}
export const heatOf=(T,P)=>4.184*((.54526+846.609/T+459.734e6/T**3)*P+5.34685*T+.2525e-3*T*T-1.69197e-6*T**3+9157.09);     // kJ/kmol of ammonia, given off
const poly=(a,b,c,d,T)=>4.184*(a+b*1e-2*T+c*1e-5*T*T+d*1e-9*T**3);
export const heatCap={n2:T=>poly(6.903,-.03753,.193,-.6861,T),h2:T=>poly(6.952,-.04576,.09563,-.2079,T),ar:()=>4.184*4.9675,nh3:(T,P)=>4.184*(6.5846-.61251e-2*T+.23663e-5*T*T-1.5981e-9*T**3+96.1678-.067571*P+(-.2225+1.6847e-4*P)*T+(1.289e-4-1.0095e-7*P)*T*T)};
// the gas that enters: 68.12 % hydrogen, 22.71 % nitrogen, 4.17 % ammonia, 5 % argon, 200 bar; beds of 0.0075, 0.0221 and 0.0464 m3; 662.54 kg/h in the last one (Cheema and Krewer 2018, Tables 1 and 2)
export const LOOP={P:200/PATM,feed:{h2:.6812,n2:.2271,nh3:.0417,ar:.05},beds:[.0075,.0221,.0464],flow:662.54,tMax:803,mass:{h2:2.01588,n2:28.0134,nh3:17.0305,ar:39.948}};
export const molar=y=>y.h2*LOOP.mass.h2+y.n2*LOOP.mass.n2+y.nh3*LOOP.mass.nh3+y.ar*LOOP.mass.ar;
// one bed without cooling: s = {T, z (kmol of ammonia made from each kmol of feed)}; F = kmol of feed an hour, V = m3
export const mix=z=>{const f=LOOP.feed,n=1-z;return{h2:(f.h2-1.5*z)/n,n2:(f.n2-.5*z)/n,nh3:(f.nh3+z)/n,ar:f.ar/n,n}};
export function bed(s,V,F,steps=60,P=LOOP.P){
  const f=(T,z)=>{const y=mix(z),r=rate(T,P,y),c=y.n*(y.h2*heatCap.h2(T)+y.n2*heatCap.n2(T)+y.nh3*heatCap.nh3(T,P)+y.ar*heatCap.ar());return[r*heatOf(T,P)/(F*c),r/F]};
  let{T,z}=s;const line=[[T,mix(z).nh3]],dt=V/steps;for(let i=0;i<steps;i++){const a=f(T,z),b=f(T+a[0]*dt/2,z+a[1]*dt/2),c=f(T+b[0]*dt/2,z+b[1]*dt/2),d=f(T+c[0]*dt,z+c[1]*dt);T+=dt/6*(a[0]+2*b[0]+2*c[0]+d[0]);z+=dt/6*(a[1]+2*b[1]+2*c[1]+d[1]);line.push([T,mix(z).nh3])}
  return{T,z,line};
}
// three beds with a cooler before each of them: temperatures at the three entrances
export function loop(Ts,o=LOOP){const F=o.flow/molar(o.feed);let z=0,hot=0;const lines=[];Ts.forEach((T,i)=>{const b=bed({T,z},o.beds[i],F,40);z=b.z;hot=Math.max(hot,b.T);lines.push(b.line)});return{z,y:mix(z).nh3,lines,hot,ends:lines.map(l=>l[l.length-1])}}
// the share of ammonia at which nothing changes any more
export function balance(T,P=LOOP.P){let a=0,b=.42;for(let i=0;i<50;i++){const m=(a+b)/2;rate(T,P,mix(m))>0?a=m:b=m}return mix(a).nh3}
// the temperature of the fastest rate at a given share of ammonia
export const fastest=z=>top(T=>Math.log(Math.max(1e-30,rate(T,LOOP.P,mix(z)))),560,980);
