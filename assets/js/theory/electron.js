// What an electron does in a gas: the electric field pulls it, it hits molecules, and it passes its energy on. Two ways to the same answer:
// 1. balance(): all electrons at once. Boltzmann's equation with two terms, written as a flow along the energy (Hagelaar and Pitchford 2005, https://doi.org/10.1088/0963-0252/14/4/011).
// 2. Swarm: single electrons that are followed one by one with dice, with steps of one length for all (null collisions, Skullerud 1968, https://doi.org/10.1088/0022-3727/1/11/423).
// How big a molecule is for an electron (the cross sections) is measured: A. V. Phelps, assets/data/electrons.json. tests/theory.test.mjs compares both ways with each other, with an own program in Python
// and with the measured speed of electrons in nitrogen. No imports, so it runs in Node, in the page and in a worker.
export const QE=1.602176634e-19,ME=9.1093837139e-31,KB=1.380649e-23,AMU=1.66053906892e-27,GAM=Math.sqrt(2*QE/ME);   // CODATA 2022; GAM: speed (m/s) of an electron with 1 eV
export const TD=1e-21,ROOM=293.15,ATM=101325,DENSE=ATM/(KB*ROOM);                                                        // one townsend in V m2; molecules in a cubic metre of gas at 20 °C and 1 atm
export const KIND=["warm","swing","glow","split","charge","catch"];                                                       // where the energy goes: warmth (pushes and turns), vibration, excited states and light, broken molecules, new electrons; and an electron that is caught
export const MIX={N2:{N2:1},air:{N2:.79,O2:.21},O2:{O2:1}};
const at=(E,S,x)=>{const n=E.length;if(x<=E[0])return E[0]>0&&x<E[0]?0:S[0];if(x>=E[n-1])return S[n-1];let a=0,b=n-1;while(b-a>1){const m=(a+b)>>1;E[m]<=x?a=m:b=m}return S[a]+(S[b]-S[a])*(x-E[a])/(E[b]-E[a])};

// All collisions of a mixture, each with the share of its gas already in it. D: the file of the cross sections, mix: {N2:.79,O2:.21}
export function gas(D,mix){
  const P=[],Q=[];
  for(const g in mix){if(!mix[g])continue;Q.push({x:mix[g],M:D[g].m*AMU,all:D[g].all,p:D[g].p});for(const[name,kind,u,e,s]of D[g].p)P.push({g,name,kind:KIND.indexOf(kind),u,e,s,x:mix[g]})}
  return{P,Q,sigma:(p,x)=>x<p.u?0:p.x*at(p.e,p.s,x)*1e-20,whole:x=>{let s=0;for(const q of Q)s+=q.x*at(q.all[0],q.all[1],x)*1e-20;return s},
    // bounces that cost next to nothing: the whole transfer of momentum less everything that costs energy
    bounce(x){const o=[];for(const q of Q){let s=at(q.all[0],q.all[1],x);for(const[,,u,e,c]of q.p)if(x>=u)s-=at(e,c,x);o.push(q.x*Math.max(s,.01)*1e-20)}return o}};
}

// ---------- 1. the balance of all electrons. td: field in townsend, T: temperature of the gas (K), n: steps of energy.
// Gives the distribution F (eV^-3/2, its integral over sqrt(x) dx is one) at the energies c, and what follows from it for one electron and one molecule in a cubic metre
export function balance(g,td,{T=ROOM,n=320,top=0}={}){
  let max=top||Math.max(3,Math.min(120,8+.42*td));
  for(let turn=0;turn<6;turn++){const r=solve(g,td,T,n,max);if(top||r.tail<1e-7&&r.tail>1e-14)return r;max*=r.tail>=1e-7?1.35:.8;if(max<1.2)return r}
  return solve(g,td,T,n,max);
}
function solve(g,td,T,n,max){
  // the energies grow with the square, so that the slow electrons get narrow steps
  const key=max.toPrecision(6)+"_"+n,e=new Float64Array(n+1),c=new Float64Array(n),d=new Float64Array(n);
  for(let i=0;i<=n;i++)e[i]=max*(i/n)**2;for(let i=0;i<n;i++){c[i]=(e[i]+e[i+1])/2;d[i]=e[i+1]-e[i]}
  const all=g.grids??={};let G=all[key];
  if(!G){
    G=all[key]={S:g.P.map(p=>Float64Array.from(c,x=>g.sigma(p,x))),m:new Float64Array(n+1),se:new Float64Array(n+1)};
    for(let i=1;i<=n;i++){G.m[i]=Math.max(g.whole(e[i]),1e-22);let s=0;g.bounce(e[i]).forEach((v,k)=>s+=2*ME/g.Q[k].M*v);G.se[i]=s}
    // where an electron of the step j lands after it lost u: between the steps k-1 and k, so that the energy is right. After a new electron is made both share the rest
    G.to=g.P.map(p=>{if(p.kind===5)return null;const o={k:new Int32Array(n),w:new Float64Array(n),two:p.kind===4};
      for(let j=0;j<n;j++){if(c[j]<=p.u){o.k[j]=-1;continue}const t=(c[j]-p.u)/(o.two?2:1);let k=Math.min(n-1,Math.max(0,Math.ceil(n*Math.sqrt(t/max))));while(k>0&&c[k-1]>=t)k--;while(k<n-1&&c[k]<t)k++;o.k[j]=k;o.w[j]=k===0?0:(t-c[k-1])/(c[k]-c[k-1])}
      return o});
  }
  // all losses and landings in one table. An electron lands only below its old energy, so the equations are solved from the top downwards
  const A=new Float64Array(n*n),E=td*TD;
  for(let q=0;q<g.P.length;q++){const s=G.S[q],o=G.to[q];for(let j=0;j<n;j++){if(!s[j])continue;const l=GAM*s[j]*c[j]*d[j];A[j*n+j]+=l;if(!o||o.k[j]<0)continue;const m=o.two?2:1,k=o.k[j];if(k===0)A[j]-=m*l;else{A[(k-1)*n+j]-=m*l*(1-o.w[j]);A[k*n+j]-=m*l*o.w[j]}}}
  const F=new Float64Array(n),a0=new Float64Array(n+1),a1=new Float64Array(n+1),M=new Float64Array(n+1);let nu=0,made=0,caught=0,it=0;
  for(;it<60;it++){
    // the flow between two steps: the field heats (D), bounces cool (W); exact for a linear course (Scharfetter and Gummel). nu: growth of the number of electrons
    for(let i=1;i<n;i++){M[i]=Math.max(G.m[i]+nu/(GAM*Math.sqrt(e[i])),.2*G.m[i]);const W=-GAM*e[i]*e[i]*G.se[i],B=GAM*E*E*e[i]/(3*M[i])+GAM*KB*T/QE*e[i]*e[i]*G.se[i],h=c[i]-c[i-1],z=W*h/B;if(Math.abs(z)<1e-9){a0[i]=B/h+W/2;a1[i]=-B/h+W/2}else{a0[i]=W/(1-Math.exp(-z));a1[i]=W/(1-Math.exp(z))}}
    F.fill(0);F[n-1]=1e-200;let sum=0;
    for(let i=n-1;i>0;i--){let s=(nu*Math.sqrt(c[i])*d[i]-a1[i])*F[i];const r=i*n;for(let j=i;j<n;j++)s+=A[r+j]*F[j];if(i<n-1)s+=a0[i+1]*F[i]+a1[i+1]*F[i+1];F[i-1]=Math.max(0,s/a0[i]);if(F[i-1]>1e200)for(let j=i-1;j<n;j++)F[j]*=1e-200}
    for(let i=0;i<n;i++)sum+=F[i]*Math.sqrt(c[i])*d[i];for(let i=0;i<n;i++)F[i]/=sum;
    made=caught=0;g.P.forEach((p,q)=>{if(p.kind<4)return;let k=0;const s=G.S[q];for(let i=0;i<n;i++)k+=s[i]*c[i]*F[i]*d[i];p.kind===4?made+=GAM*k:caught+=GAM*k});
    const next=made-caught,off=Math.abs(next-nu);nu=it<30?.4*nu+.6*next:.8*nu+.2*next;if(off<1e-24+1e-6*Math.abs(next)){nu=next;break}
  }
  let mean=0,mu=0,push=0;for(let i=0;i<n;i++){mean+=c[i]**1.5*F[i]*d[i];push+=GAM*(G.se[i]+G.se[i+1])/2*c[i]*c[i]*F[i]*d[i]}for(let i=1;i<n;i++)mu-=GAM/3*e[i]/M[i]*(F[i]-F[i-1]);
  const power=mu*E*E,rate=g.P.map((p,q)=>{let k=0;const s=G.S[q];for(let i=0;i<n;i++)k+=s[i]*c[i]*F[i]*d[i];return GAM*k}),share=[push/power,0,0,0,0];
  g.P.forEach((p,q)=>{if(p.kind<5)share[p.kind]+=rate[q]*p.u/power});
  // what is left warms the electrons that are new; it stands with them
  const rest=1-share.reduce((a,b)=>a+b,0);share[4]+=Math.max(0,rest);
  return{td,c,d,F,mean,drift:mu*E,power,rate,share,rest,made,caught,tail:F[n-1]/F[0],turns:it,max};
}
// How many molecules of a kind are hit for 100 eV of energy
export const per100=(g,r,kind)=>{let k=0;g.P.forEach((p,q)=>{if(p.kind===kind)k+=r.rate[q]});return 100*k/r.power};
export const kelvin=mean=>mean*QE/(1.5*KB);                                              // temperature that belongs to a mean energy in eV
export const field=(td,p=1,T=ROOM)=>td*TD*p*ATM/(KB*T);                                  // V/m in a gas of p atm

// ---------- 2. the dice. A swarm of n electrons that all move on to the same moment
const WIDE=60,LEVELS=660;                                                                // the table of the chances: step i stands for the energy ((i + 1/2) / 60)^2 eV, up to 121 eV
export class Swarm{
  constructor(g,td,{n=400,N=DENSE,seed=7,mean=2}={}){
    this.g=g;this.n=n;this.N=N;this.r=seed%2147483647||7;this.V=new Float64Array(3*n);
    const B=this.B=g.Q.length,m=this.m=B+g.P.length,C=this.C=new Float64Array(LEVELS*m);let top=0;
    for(let i=0;i<LEVELS;i++){const x=((i+.5)/WIDE)**2,v=GAM*Math.sqrt(x),b=g.bounce(x);let s=0;for(let k=0;k<m;k++)C[i*m+k]=s+=(k<B?b[k]:g.sigma(g.P[k-B],x))*v;top=Math.max(top,s)}
    this.top=top*1.0001;for(let i=0;i<C.length;i++)C[i]/=this.top;                       // the biggest chance of all; what is missing to it is a collision with nothing
    for(let i=0;i<n;i++)this.aim(this.V,i,mean);this.set(td);this.clear();
  }
  dice(){return(this.r=this.r*48271%2147483647)/2147483647}                              // Park and Miller 1988, with the factor of 1993
  aim(V,i,x){const v=GAM*Math.sqrt(x),z=2*this.dice()-1,f=2*Math.PI*this.dice(),s=Math.sqrt(1-z*z);V[3*i]=v*s*Math.cos(f);V[3*i+1]=v*s*Math.sin(f);V[3*i+2]=v*z}
  set(td){this.td=td;this.a=td*TD*this.N*QE/ME}
  clear(){this.hist=new Float64Array(LEVELS);this.count=new Float64Array(this.m);this.look=this.time=this.walk=this.sum=this.lost=0}
  wait(){return-Math.log(1-this.dice())/(this.top*this.N)}                               // time to the next possible collision
  // which collision happens to an electron with the energy x: its number, or -1 for none
  strike(x){const o=Math.min(LEVELS-1,WIDE*Math.sqrt(x)|0)*this.m,q=this.dice(),C=this.C;if(q>=C[o+this.m-1])return-1;let k=0;while(C[o+k]<=q)k++;return k}
  // the energy that is left to the electron (0: caught). A new electron starts with the same energy
  after(k,x){if(k<this.B)return x*(1-2*ME/this.g.Q[k].M*(1-(2*this.dice()-1)));const p=this.g.P[k-this.B];return p.kind===5?0:p.kind===4?Math.max(1e-4,(x-p.u)/2):Math.max(1e-4,x-p.u)}
  kind(k){return k<this.B?0:this.g.P[k-this.B].kind}
  // every electron flies on for the time of `mean` possible collisions
  run(mean=2){
    const{V,a}=this,dt=mean/(this.top*this.N),W=new Float64Array(3),dead=[],born=[];
    for(let i=0;i<this.n;i++){let t=0,on=true;W[0]=V[3*i];W[1]=V[3*i+1];W[2]=V[3*i+2];
      for(;;){let f=this.wait();const end=t+f>=dt;if(end)f=dt-t;const w=W[2]+a*f;this.walk+=(W[2]+w)/2*f;this.time+=f;W[2]=w;t+=f;if(end)break;
        const x=(W[0]*W[0]+W[1]*W[1]+W[2]*W[2])/(GAM*GAM);this.hist[Math.min(LEVELS-1,WIDE*Math.sqrt(x)|0)]++;this.look++;this.sum+=x;
        const k=this.strike(x);if(k<0)continue;this.count[k]++;const left=this.after(k,x);if(!left){dead.push(i);on=false;break}if(k<this.B)this.lost+=x-left;else if(this.kind(k)===4)born.push(left);this.aim(W,0,left)}
      if(on){V[3*i]=W[0];V[3*i+1]=W[1];V[3*i+2]=W[2]}}
    // the number stays: a new electron takes the place of a caught one or of any other, a caught one becomes the twin of any other
    for(const x of born)this.aim(V,dead.length?dead.pop():Math.floor(this.dice()*this.n),x);
    for(const i of dead){let j=Math.floor(this.dice()*this.n);if(j===i)j=(i+1)%this.n;for(let k=0;k<3;k++)V[3*i+k]=V[3*j+k]}
  }
  // the numbers that the balance gives, now counted
  read(){
    const g=this.g,B=this.B,T=this.time*this.N,power=this.walk/this.time*this.td*TD,rate=g.P.map((p,k)=>this.count[k+B]/T),share=[this.lost/T/power,0,0,0,0];let made=0,caught=0;
    g.P.forEach((p,k)=>{if(p.kind<5)share[p.kind]+=rate[k]*p.u/power;if(p.kind===4)made+=rate[k];if(p.kind===5)caught+=rate[k]});const rest=1-share.reduce((a,b)=>a+b,0);share[4]+=Math.max(0,rest);
    return{mean:this.sum/this.look,drift:this.walk/this.time,power,rate,share,rest,made,caught,hits:this.count.reduce((a,b)=>a+b,0)};
  }
  // the counted distribution: [energy, part of the electrons for each eV]
  curve(){const o=[];for(let i=0;i<LEVELS;i++)if(this.hist[i])o.push([((i+.5)/WIDE)**2,this.hist[i]/this.look/(((i+1)/WIDE)**2-(i/WIDE)**2)]);return o}
}
