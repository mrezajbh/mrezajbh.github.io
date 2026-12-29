import{$D,$P,$Z}from"../../i18n.js";// Experiment "The plasma torch": carbon dioxide is heated until it falls apart, and cooled before it burns back. The hot core is taken in balance at one temperature, as in the thermal model of these torches; on the way
// down the gas reacts with published rates. tests/lab2.test.mjs compares both with the open program Cantera. The size of the torch, its gas flow and the range of the knobs are choices of this game.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),toward=(x,y,dt,tau)=>y+(x-y)*Math.exp(-dt/tau),f=(x,n=1)=>x.toFixed(n);
const RG=8.314462618,EV=96485.332,P0=1e5;                                                   // J/mol/K; joules in a mole of electronvolts; one bar
// ---------- heat and disorder of each gas: seven coefficients below 1,000 K, seven above it, up to 6,000 K (McBride, Gordon, Reno 1993, NASA TM-4513)
export const N7={
  CO2:[[2.35677352,8.98459677e-3,-7.12356269e-6,2.45919022e-9,-1.43699548e-13,-48371.9697,9.90105222],[4.63659493,2.74131991e-3,-9.95828531e-7,1.60373011e-10,-9.16103468e-15,-49024.9341,-1.93534855]],
  CO:[[3.57953347,-6.1035368e-4,1.01681433e-6,9.07005884e-10,-9.04424499e-13,-14344.086,3.50840928],[3.04848583,1.35172818e-3,-4.85794075e-7,7.88536486e-11,-4.69807489e-15,-14266.1171,6.0170979]],
  O:[[3.1682671,-3.27931884e-3,6.64306396e-6,-6.12806624e-9,2.11265971e-12,29122.2592,2.05193346],[2.54363697,-2.73162486e-5,-4.1902952e-9,4.95481845e-12,-4.79553694e-16,29226.012,4.92229457]],
  O2:[[3.78245636,-2.99673415e-3,9.847302e-6,-9.68129508e-9,3.24372836e-12,-1063.94356,3.65767573],[3.66096083,6.56365523e-4,-1.41149485e-7,2.05797658e-11,-1.29913248e-15,-1215.97725,3.41536184]],
  C:[[2.55423955,-3.21537724e-4,7.33792245e-7,-7.32234889e-10,2.66521446e-13,85443.8832,4.53130848],[2.60558298,-1.95934335e-4,1.06737219e-7,-1.6423939e-11,8.18705752e-16,85412.9443,4.19238681]]};
const ID=["CO2","CO","O","O2","C"],A=ID.map(i=>N7[i]);
// enthalpy over RT, and Gibbs energy over RT
const hrt=(i,T)=>{const a=A[i][T>1000?1:0];return a[0]+T*(a[1]/2+T*(a[2]/3+T*(a[3]/4+T*a[4]/5)))+a[5]/T},grt=(i,T)=>{const a=A[i][T>1000?1:0];return hrt(i,T)-(a[0]*Math.log(T)+T*(a[1]+T*(a[2]/2+T*(a[3]/3+T*a[4]/4)))+a[6])};
export const heat=(n,T)=>n.reduce((s,x,i)=>s+x*hrt(i,T),0)*RG*T;                             // J for the amounts n (mol)
// ---------- balance at T: one mole of carbon dioxide falls apart into carbon monoxide, oxygen and a little carbon
export function balance(T,p=P0){
  const g=ID.map((_,i)=>grt(i,T)),K1=Math.exp(g[0]-g[1]-g[2]),K2=Math.exp(g[3]-2*g[2]),K3=Math.exp(g[1]-g[4]-g[2]),q=p/P0;let a=-60,b=Math.log(q);
  const at=l=>{const o=Math.exp(l),r1=o/K1,r2=o/K2,r3=K3/o,co=1/(1+r1+r3),c2=r1*co,s=2-2*c2-co,O=s/(1+2*r2);return[c2,co,O,r2*O,r3*co]};
  for(let i=0;i<70;i++){const m=(a+b)/2,n=at(m),N=n.reduce((x,y)=>x+y,0);n[2]/N*q>Math.exp(m)?a=m:b=m}return at((a+b)/2)}
// ---------- the reactions, both ways (GRI-Mech 3.0: cm3, mol, s, cal): 2 O + M = O2 + M, O + CO (+M) = CO2 (+M), O2 + CO = O + CO2, C + O2 = O + CO
const cal=1.987204;
// everything that depends on the temperature alone
const speed=(T,p)=>{const V=1e6*RG*T/p,g=[0,1,2,3,4].map(i=>grt(i,T)),C0=P0/(RG*T)*1e-6,kc=(d,z)=>Math.exp(-d)*C0**z,a=1.2e17/T,b=1.8e10*Math.exp(-2385/cal/T),l=6.02e14*Math.exp(-3000/cal/T),c=2.5e12*Math.exp(-47800/cal/T),d=5.8e13*Math.exp(-576/cal/T);
  return{V,a,ar:1/kc(g[3]-2*g[2],-1),b,l,br:1/kc(g[0]-g[1]-g[2],-1),c,cr:c/kc(g[2]+g[0]-g[3]-g[1],0),d,dr:d/kc(g[2]+g[1]-g[4]-g[3],0)}};
// moles a second for the amounts n
function rates(n,q,w){
  const k=(n[0]+n[1]+n[2]+n[3]+n[4])*q.V,c=1/k,y=n[0]*c,x=n[1]*c,o=n[2]*c,z=n[3]*c,e=n[4]*c,M=y+x+o+z+e,pr=q.l*(M+5*z+.5*x+2.5*y)/q.b;
  const r1=q.a*(M+.75*x+2.6*y)*(o*o-z*q.ar),r2=q.b*pr/(1+pr)*(o*x-y*q.br),r3=q.c*z*x-q.cr*o*y,r4=q.d*e*z-q.dr*o*x;
  w[0]=(r2+r3)*k;w[1]=(-r2-r3+r4)*k;w[2]=(-2*r1-r2+r3+r4)*k;w[3]=(r1-r3-r4)*k;w[4]=-r4*k;return w}
// solves the small system m x = b (5 by 5)
export function solve(m,b){const n=5;for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(m[r][c])>Math.abs(m[p][c]))p=r;[m[c],m[p]]=[m[p],m[c]];[b[c],b[p]]=[b[p],b[c]];for(let r=c+1;r<n;r++){const k=m[r][c]/m[c][c];if(!k)continue;for(let j=c;j<n;j++)m[r][j]-=k*m[c][j];b[r]-=k*b[c]}}for(let c=n-1;c>=0;c--){let s=b[c];for(let j=c+1;j<n;j++)s-=m[c][j]*b[j];b[c]=s/m[c][c]}return b}
// one step backwards in time from n to the temperature T2 (implicit Euler with Newton)
function euler(n,T2,h,p){const Q=speed(T2,p),y=n.slice(),w=new Array(5),v=new Array(5);for(let r=0;r<4;r++){rates(y,Q,w);const J=[0,1,2,3,4].map(()=>new Array(5));for(let j=0;j<5;j++){const d=1e-7+1e-5*Math.abs(y[j]),z=y[j];y[j]=z+d;rates(y,Q,v);y[j]=z;for(let i=0;i<5;i++)J[i][j]=(i===j?1:0)-h*(v[i]-w[i])/d}const b=y.map((q,i)=>n[i]+h*w[i]-q),s=solve(J,b);let m=0;for(let i=0;i<5;i++){y[i]+=s[i];m=Math.max(m,Math.abs(s[i]))}if(m<1e-9)break}return y}
// cools the amounts n from T to `end` by `rate` kelvin a second; the steps follow their own error. Returns the way: [temperature, share of the carbon that is CO]
export function cool(n,T,rate,p=P0,end=600){
  const way=[[T,n[1]/(n[0]+n[1]+n[4])]];let d=2;n=n.slice();
  for(let g=0;g<4000&&T>end;g++){d=Math.min(d,T-end,60);const h=d/rate,one=euler(n,T-d,h,p),a=euler(n,T-d/2,h/2,p),b=euler(a,T-d,h/2,p),e=Math.max(...b.map((v,i)=>Math.abs(v-one[i])));
    if(e>4e-4&&d>.02){d*=clamp(.8*Math.sqrt(2.5e-4/e),.2,.8);continue}n=b.map((v,i)=>Math.max(0,2*v-one[i]));T-=d;way.push([T,n[1]/(n[0]+n[1]+n[4])]);d*=clamp(.9*Math.sqrt(2.5e-4/Math.max(e,1e-9)),.5,2)}
  return{n,way}}
// ---------- the torch of this bench
export const FLOW=10,SPLIT=2.93,LITRE=22.414*298.15/273.15;                                   // litres a minute through the flame (at 0 °C and one atmosphere); electronvolts that one molecule of carbon dioxide takes to become CO and half an O2
const COLD=[1,0,0,0,0],H0=heat(COLD,300);
// electronvolts for each molecule of the flame at `kW` kilowatts: one kilowatt in a litre a minute is 14 (Kotov, Kiefer, Hecimovic)
export const energy=kW=>14*kW/FLOW;
const TABLE=(()=>{const t=[];for(let T=1200;T<=6000;T+=25){const n=balance(T);t.push([T,(heat(n,T)-H0)/EV,n[1]])}return t})();
export const hot=eV=>{let i=1;while(i<TABLE.length-1&&TABLE[i][1]<eV)i++;const[a,b]=[TABLE[i-1],TABLE[i]];return clamp(a[0]+(eV-a[1])/(b[1]-a[1])*25,1200,6000)};
export const CURVE=[[300,0],...TABLE.filter((_,i)=>i%2===0).map(t=>[t[0],t[2]])].filter(q=>q[0]<=5460);
// kW: power; lr: the cooling as a power of ten in kelvin a second; m: litres of cold gas for each litre of the flame
export function torch(kW,lr,m){
  const eV=energy(kW),T=hot(eV),n=balance(T),h=heat(n,T)+m*H0,mix=n.map((v,i)=>v+m*COLD[i]);let a=300,b=T;if(m>0)for(let i=0;i<40;i++){const c=(a+b)/2;heat(mix,c)<h?a=c:b=c}else a=b=T;const T1=(a+b)/2,q=cool(mix,T1,10**lr);
  const co=q.n[1],all=1+m;return{eV,T,T1,core:n[1],co,share:co/all,eff:co*SPLIT/eV,sei:eV/all,way:q.way,first:n[1]/all}}
// the best of this bench, from a search over the three knobs
export const TOPS={p:2.5,r:7,m:1};
const B=torch(TOPS.p,TOPS.r,TOPS.m).eff;
const count=x=>x>=1e6?`${$D(Number((x/1e6).toPrecision(2)))} millioner`:Number(x.toPrecision(2)).toLocaleString("en");
export const torchX={
  id:"torch",year:2021,stars:[.55,.85,.97],best:B,act:"note",
  start:()=>({p:4.4,r:4.6,m:0,pts:[],top:0,o:torch(4.4,4.6,0),T:3800,t:0}),
  knobs:[{id:"p",kind:"slide",min:.8,max:6,step:.02,label:"Brænderens effekt",val:S=>`${$D(f(S.p))} kW`},{id:"r",kind:"slide",min:4,max:7,step:.02,label:"Afkøling af gassen",val:S=>`${count(10**S.r)} °C/s`},{id:"m",kind:"slide",min:0,max:1,step:.02,label:"Kold gas blæst ind",val:S=>S.m?`${$D(f(FLOW*S.m))} L i minuttet`:/*t*/"ingen"}],
  step(S,dt){S.t+=dt;const k=[S.p,S.r,S.m].join();if(k!==S.key){S.key=k;S.o=torch(S.p,S.r,S.m);S.fresh1=.5}S.T=toward(S.T,S.o.T,dt,.25);S.mix=toward(S.mix||0,S.m,dt,.2);S.cold=toward(S.cold||0,(S.r-4)/3,dt,.2)},
  ready:()=>"",
  note(S){S.pts.push([S.p,10**S.r,S.m,S.o.share,S.o.eff]);if(S.o.eff/B>=(S.top||0)){S.top=S.o.eff/B;S.last={...S.o,p:S.p,r:S.r,m:S.m}}S.last||={...S.o,p:S.p,r:S.r,m:S.m}},
  live:S=>S.o.eff/B,share:S=>S.o.eff,
  reads:S=>[["I flammen",(Math.round((S.o.T-273.15)/50)*50).toLocaleString("en"),"°C"],["CO til sidst",f(S.o.co*FLOW/LITRE*28.0101*60/1000,2),"kg i timen"]],ring:"af effekten er i CO'en",
  hint(S){const o=S.o,x=o.eff/B,back=1-o.co/Math.max(1e-6,o.core);
    if(x>=.97)return"Bedre bliver det ikke på denne bænk. Skriv det ned!";if(o.T>3700)return"I denne flamme er næsten alt faldet fra hinanden, selv ilten, og at rive iltmolekyler fra hinanden æder meget effekt. Mindre effekt!";
    if(o.T<2700)return"For køligt: det meste af gassen går uændret igennem. Mere effekt.";if(back>.25)return S.m<.3&&S.r<6?"Se på linjen i diagrammet: på vejen ned brænder CO'en tilbage til CO₂. Køl hurtigere, eller blæs kold gas ind i den.":"CO'en brænder stadig tilbage på vejen ned. Hurtigere!";
    if(S.m<.6)return"Blæs også kold gas ind. Løse iltatomer møder så frisk CO₂ og tager endnu en CO ud af den.";if(S.r<6.6)return"Godt. Køl nu så hurtigt, du kan.";return o.T>3300?"Næsten i mål. Lidt mindre effekt.":"Næsten i mål. Prøv lidt mere eller mindre effekt."},
  chart:{x:[0,5200],y:[0,1.02],xt:[0,1000,2000,3000,4000,5000],yt:[0,.25,.5,.75,1],fx:v=>v.toLocaleString("en"),fy:v=>Math.round(100*v)+"%",xl:"Gassens temperatur, °C",yl:"Kulstof, der er blevet til CO",label:"Andel af kulstoffet, der er kulilte, over gassens temperatur. Stiplet: ligevægten, når gassen har tid. Fuldt optrukket: gassens vej gennem brænderen.",pad:[20,12,30,40]},
  draw(p,S){const c=q=>[q[0]-273.15,q[1]],o=S.o,up=CURVE.filter(q=>q[0]<o.T).map(c);p.line("bal",CURVE.map(c),"la-da");p.word("balw",4150,.94,/*t*/"ligevægt","la-q",0,-6,"middle");p.line("up",[...up,c([o.T,o.core])],"la-hot");
    if(S.m>0)p.line("mix",[c([o.T,o.core]),c([o.T1,o.first])],"la-co");else p.drop("mix");p.line("way",[...o.way.map(c),[27,o.share]],"la-l");p.dot("top",o.T-273.15,o.core,5,"la-pt");p.dot("now",27,o.share,5.5,"la-n")}
};
/* made by a program from /assets/js/game/lab/e-torch.js, sha256 8c7e62013c92b86c */
