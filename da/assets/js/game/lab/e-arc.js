import{$D,$P,$Z}from"../../i18n.js";// Experiment "The disc of lightning": air burns in the electric arc of Birkeland and Eyde, 1905. The furnace is the one that Kristian Birkeland describes and measures himself (Transactions of the Faraday Society 2, 98,
// 1906): 300 kilowatts, 12,500 litres of air a minute, 1.07% nitric oxide in the gas that leaves with 700 °C. The flame is taken in balance at one temperature, as in his own sum, but with the loose atoms that he left out;
// then cold air mixes in, and the gas reacts on its way down with published rates. tests/lab3.test.mjs compares it with the open program Cantera. The ranges of the knobs and the stars are choices of this game.
import {N7,solve} from "./e-torch.js";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),toward=(x,y,dt,tau)=>y+(x-y)*Math.exp(-dt/tau),f=(x,n=1)=>x.toFixed(n);
const RG=8.314462618,P=101325,PB=1e5,cal=1.987204,LITRE=22.414;                                // J/mol/K; one atmosphere; the pressure of the tables; calories; litres of a mole at 0 °C
export const REAL={kW:300,lost:1/6,air:12500,out:700,no:.0107,g:179,flame:.25,year:1905};        // what Birkeland prints on pages 111 to 114: power, his estimate of the losses, litres of air a minute, °C and share of NO in the gas that leaves, grams of NO a minute, the part of the air that he takes to go through the flame
// his own sum of 1906 (the table on page 113): °C in the flame, grams of nitric oxide a minute, volume per cent
export const TABLE06=[[2500,187,2.7],[3200,264,5.6],[4200,311,10],[5200,333,14.7],[6200,321,18.4],[8200,274,23.6]];
// ---------- heat and disorder: seven coefficients below 1,000 K, seven above it, up to 6,000 K (McBride, Gordon, Reno 1993, NASA TM-4513); O and O2 stand in e-torch.js
const A=[
  [[3.53100528,-1.23660987e-4,-5.02999437e-7,2.43530612e-9,-1.40881235e-12,-1046.97628,2.96747468],[2.95257626,1.39690057e-3,-4.92631691e-7,7.86010367e-11,-4.60755321e-15,-923.948645,5.87189252]],
  N7.O2,
  [[4.21859896,-4.63988124e-3,1.10443049e-5,-9.34055507e-9,2.80554874e-12,9845.09964,2.28061001],[3.26071234,1.19101135e-3,-4.29122646e-7,6.94481463e-11,-4.03295681e-15,9921.43132,6.36900518]],
  [[2.5,0,0,0,0,56104.6378,4.19390932],[2.41594293,1.748906e-4,-1.19023667e-7,3.02262387e-11,-2.0360979e-15,56133.7748,4.64960986]],
  N7.O];                                                                                          // N2, O2, NO, N, O
export const AIR=[.792,.208,0,0,0];                                                              // his air: 79.2 parts of nitrogen, 20.8 of oxygen
const hrt=(i,T)=>{const a=A[i][T>1000?1:0];return a[0]+T*(a[1]/2+T*(a[2]/3+T*(a[3]/4+T*a[4]/5)))+a[5]/T},cpr=(i,T)=>{const a=A[i][T>1000?1:0];return a[0]+T*(a[1]+T*(a[2]+T*(a[3]+T*a[4])))},grt=(i,T)=>{const a=A[i][T>1000?1:0];return hrt(i,T)-(a[0]*Math.log(T)+T*(a[1]+T*(a[2]/2+T*(a[3]/3+T*a[4]/4)))+a[6])};
export const heat=(n,T)=>n.reduce((s,x,i)=>s+x*hrt(i,T),0)*RG*T;                                  // J for the amounts n (mol)
const warm=(n,h,T)=>{for(let k=0;k<30;k++){let c=0,H=0;for(let i=0;i<5;i++){c+=n[i]*cpr(i,T);H+=n[i]*hrt(i,T)}const d=(h-H*RG*T)/(c*RG);T+=d;if(Math.abs(d)<1e-4)break}return T};      // the temperature of the amounts n with the heat h
// ---------- balance of one mole of air at T: N2 = 2 N, O2 = 2 O, NO = N + O
export function balance(T){
  const g=[0,1,2,3,4].map(i=>grt(i,T)),kn=Math.exp(g[0]-2*g[3]),ko=Math.exp(g[1]-2*g[4]),kx=Math.exp(g[2]-g[3]-g[4]),q=P/PB,want=AIR[0]/AIR[1];let a=-80,b=Math.log(q),n;
  const at=l=>{const o=Math.exp(l),o2=o*o/ko,B=1+o/kx,C=q-o-o2,y=C<=0?0:2*C/(B+Math.sqrt(B*B+4*C/kn));return[y*y/kn,o2,y*o/kx,y,o]};
  for(let i=0;i<70;i++){const m=(a+b)/2;n=at(m);(2*n[0]+n[2]+n[3])/(2*n[1]+n[2]+n[4])>want?a=m:b=m}n=at((a+b)/2);const k=2/(2*n[0]+2*n[2]+n[3]+2*n[1]+n[4]);return n.map(x=>x*k)}
const sum=n=>n[0]+n[1]+n[2]+n[3]+n[4];
// ---------- the reactions, both ways (GRI-Mech 3.0: cm3, mol, s, cal): 2 O + M = O2 + M, N + NO = N2 + O, N + O2 = NO + O
const speed=T=>{const g=[0,1,2,3,4].map(i=>grt(i,T)),c=PB/(RG*T)*1e-6,a=1.2e17/T,b=2.7e13*Math.exp(-355/cal/T),d=9e9*T*Math.exp(-6500/cal/T);return{V:RG*T/P*1e6,a,ar:a*c*Math.exp(g[1]-2*g[4]),b,br:b*Math.exp(g[0]+g[4]-g[3]-g[2]),d,dr:d*Math.exp(g[2]+g[4]-g[3]-g[1])}};
function rates(n,q,w){const V=sum(n)*q.V,c=1/V,x=n[0]*c,y=n[1]*c,z=n[2]*c,u=n[3]*c,o=n[4]*c,r1=sum(n)*c*(q.a*o*o-q.ar*y),r2=q.b*u*z-q.br*x*o,r3=q.d*u*y-q.dr*z*o;w[0]=r2*V;w[1]=(r1-r3)*V;w[2]=(r3-r2)*V;w[3]=(-r2-r3)*V;w[4]=(r2+r3-2*r1)*V;return w}
// h seconds at the temperature T (implicit Euler with Newton)
function react(n,T,h){const q=speed(T),y=n.slice(),w=new Array(5),v=new Array(5);for(let r=0;r<6;r++){rates(y,q,w);const J=[0,1,2,3,4].map(()=>new Array(5));for(let j=0;j<5;j++){const d=1e-9+1e-5*Math.abs(y[j]),z=y[j];y[j]=z+d;rates(y,q,v);y[j]=z;for(let i=0;i<5;i++)J[i][j]=(i===j?1:0)-h*(v[i]-w[i])/d}const s=solve(J,y.map((e,i)=>n[i]+h*w[i]-e));let m=0;for(let i=0;i<5;i++){y[i]+=s[i];m=Math.max(m,Math.abs(s[i]))}if(m<1e-11)break}return y}
// ---------- the furnace. The gas carries as much heat out as it did in his: so the air near the flame has 700 °C at 12,500 litres a minute, less when more air comes, more when less comes
const mol=l=>l/LITRE/60,CARRY=mol(REAL.air)*(heat(AIR,REAL.out+273.15)-heat(AIR,298.15));
export const near=Q=>warm(AIR,heat(AIR,298.15)+CARRY/mol(Q),900);
const HOT=(()=>{const t=[];for(let T=1500;T<=5800;T+=25){const n=balance(T);t.push([T,heat(n,T),n[2],n])}return t})(),GAS=REAL.kW*(1-REAL.lost)*1000,GRAM=30.006*60;
const look=h=>{let i=1;while(i<HOT.length-1&&HOT[i][1]<h)i++;const[a,b]=[HOT[i-1],HOT[i]];return clamp(a[0]+(h-a[1])/(b[1]-a[1])*25,1500,5800)};
// the best that a flame of each temperature could give: nothing burns back. Pairs of °C and grams of NO a minute
export const ideal=Q=>{const h=heat(AIR,near(Q));return HOT.filter((_,i)=>i%2===0).map(([T,H,x])=>[T-273.15,GAS/(H-h)*x*GRAM])};
// the same after his sum of 1906: Nernst's equation without loose atoms, 60,000 calories a second into air of 700 °C, 6.8 + 0.0006 t calories for a mole and a degree
export function old(t){const T=t+273,K=.0249*10**(-2.141*(2200-T)/T);let a=0,b=41;for(let i=0;i<50;i++){const x=(a+b)/2;x/Math.sqrt((79.2-x/2)*(20.8-x/2))<K?a=x:b=x}const n=6e4/(6.8*(t-700)+.0006*(t*t-700*700));return[n*(a+b)/200*GRAM,(a+b)/2]}
// air: litres a minute that the magnet drives through the flame; Q: litres a minute through the furnace; lr: the cooling as a power of ten in kelvin a second
export function furnace(air,Q,lr){
  const T0=near(Q),h0=heat(AIR,T0),flow=mol(air),T1=look(h0+GAS/flow),rate=10**lr;let T=T1,n=balance(T),owe=0;const first=n[2],g=n=>n[2]*flow*GRAM,way=[[T-273.15,g(n)]];
  // colder by d: so much air of the furnace mixes in; what the reactions give off is cooled away in the next step
  while(T>1300){const d=Math.min(20,T-1300),S=T-d,k=(heat(n,T)-heat(n,S)+owe)/(heat(AIR,S)-h0),m=n.map((v,i)=>v+k*AIR[i]);n=react(m,S,d/rate);owe=heat(m,S)-heat(n,S);T=S;way.push([T-273.15,g(n)])}
  return{T:T1-273.15,T0:T0-273.15,no:first/sum(balance(T1)),first:first*flow*GRAM,g:g(n),share:n[2]*flow/mol(Q),mj:GAS/(1-REAL.lost)/(n[2]*flow)/1e6,way}}
// the best of this bench, from a search over the three knobs
export const TOPA={a:3900,q:12000,r:7},BESTA=furnace(TOPA.a,TOPA.q,TOPA.r).g;
const count=x=>x>=1e6?`${$D(Number((x/1e6).toPrecision(2)))} millioner`:Number(x.toPrecision(2)).toLocaleString("en"),many=x=>(Math.round(x/100)*100).toLocaleString("en");
export const arcX={
  id:"arc",year:REAL.year,stars:[150/BESTA,REAL.g/BESTA,.97],best:BESTA,act:"note",
  start:()=>({a:1500,q:20000,r:5,pts:[],top:0,o:furnace(1500,20000,5),t:0,bal:ideal(20000),h:3000,big:.3,fast:.2,air:.6}),
  knobs:[{id:"a",kind:"slide",min:1200,max:7500,step:50,label:"Luft i flammen",val:S=>`${$D(many(S.a))} L/min`},{id:"q",kind:"slide",min:12000,max:24000,step:250,label:"Frisk luft",val:S=>`${$D(many(S.q))} L/min`},{id:"r",kind:"slide",min:4.5,max:7,step:.02,label:"Køling",val:S=>`${count(10**S.r)} °C/s`}],
  step(S,dt){S.t+=dt;const k=[S.a,S.q,S.r].join();if(k!==S.key){if(S.was!==S.q){S.was=S.q;S.bal=ideal(S.q)}S.key=k;S.o=furnace(S.a,S.q,S.r)}S.h=toward(S.h,S.o.T,dt,.25);S.big=toward(S.big,(S.a-1200)/6300,dt,.25);S.fast=toward(S.fast,(S.r-4.5)/2.5,dt,.2);S.air=toward(S.air,(S.q-12000)/12000,dt,.3)},
  ready:()=>"",
  note(S){S.pts.push([S.a,S.q,10**S.r,S.o.T,S.o.g]);if(S.o.g/BESTA>=(S.top||0)){S.top=S.o.g/BESTA;S.last={...S.o,a:S.a,q:S.q,r:S.r}}S.last||={...S.o,a:S.a,q:S.q,r:S.r}},
  live:S=>S.o.g/BESTA,share:S=>S.o.g/BESTA,dial:S=>String(Math.round(S.o.g)),
  reads:S=>[["I flammen",(Math.round(S.o.T/50)*50).toLocaleString("en"),"°C"],["NO i gassen",f(100*S.o.share,2),"%"]],ring:"g NO i minuttet",
  hint(S){const o=S.o,x=o.g/BESTA,back=1-o.g/o.first;
    if(x>=.97)return"Bedre bliver denne ovn ikke. Skriv det ned!";if(o.T>3150)return"Så varmt, at ilten falder fra hinanden, og det æder effekten. En stærkere magnet tager mere luft ind i flammen.";
    if(o.T<2400)return"For køligt: næsten intet kvælstof brænder. En svagere magnet, med mindre luft i flammen, gør den varmere.";if(back>.12)return"Se på linjen i diagrammet: på vejen ned falder kvælstofmonooxidet fra hinanden igen. Køl hurtigere!";
    if(S.q>14000)return"Al den friske luft køler ovnen, og flammen skal først varme den op. Mindre frisk luft, tak.";return o.T>2900?"Næsten i mål. Lidt mere magnet.":o.T<2620?"Næsten i mål. Lidt mindre magnet.":"Næsten i mål. Køl så hurtigt, du kan."},
  chart:{x:[1000,5400],y:[0,345],xt:[1000,2000,3000,4000,5000],yt:[0,100,200,300],fx:v=>v.toLocaleString("en"),fy:String,xl:"Gassens temperatur, °C",yl:"Kvælstofmonooxid, gram i minuttet",label:"Kvælstofmonooxid i gram i minuttet over gassens temperatur. Stiplet: hvad en flamme ved hver temperatur højst kunne give. Kryds: Birkelands eget regnestykke fra 1906, uden løse atomer. Fuldt optrukket: din gas' vej, mens den køler af.",pad:[20,12,30,40]},
  draw(p,S){const o=S.o,up=S.bal.filter(q=>q[0]<=5400);p.line("real",[[1000,REAL.g],[5400,REAL.g]],"la-hr");p.word("realw",5400,REAL.g,"hans ovn: 179 g","la-q",0,-5,"end");p.line("bal",up,"la-da");
    p.cross("old",TABLE06.filter(q=>q[0]<5400),"la-o1",3.6);p.word("oldw",5400,333,"hans regnestykke, 1906","la-q",0,-9,"end");p.word("balw",4150,up.find(q=>q[0]>4150)[1],"med løse atomer","la-q",4,-6);
    p.line("way",o.way,"la-l");p.dot("top",o.T,o.first,5,"la-pt");p.dot("now",o.way.at(-1)[0],o.g,5.5,"la-n")}
};
/* made by a program from /assets/js/game/lab/e-arc.js, sha256 c330d904710660f7 */
