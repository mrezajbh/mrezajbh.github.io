import{$D,$P,$Z}from"../../i18n.js";// Experiment "A wind farm at sea": nine turbines on a piece of sea, and the wakes that they throw on each other. The wake model is the one of N. O. Jensen (Risø, 1983) as DTU's open program PyWake uses it;
// tests/lab2.test.mjs compares both. The field, the wreck, the start and the smallest distance are choices of this game.
const PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),toward=(x,y,dt,tau)=>y+(x-y)*Math.exp(-dt/tau),f=(x,n=1)=>x.toFixed(n);
// ---------- the turbine and the wind: Vestas V80 (power in kW and thrust coefficient at 3 to 25 m/s) and the winds of a year at Horns Rev in twelve sectors from north (share %, Weibull A and k). Both from PyWake
export const V80={D:80,hub:70,P:[0,66.6,154,282,460,696,996,1341,1661,1866,1958,1988,1997,1999,2000,2000,2000,2000,2000,2000,2000,2000,2000],C:[0,.818,.806,.804,.805,.806,.807,.793,.739,.709,.409,.314,.249,.202,.167,.14,.119,.102,.088,.077,.067,.06,.053]};
export const ROSE={f:[3.597152,3.948682,5.167395,7.000154,8.364547,6.43485,8.643194,11.77051,15.15757,14.73792,10.01205,5.165975],A:[9.176929,9.782334,9.531809,9.909545,10.04269,9.593921,9.584007,10.51499,11.39895,11.68746,11.63732,10.08803],k:[2.392578,2.447266,2.412109,2.591797,2.755859,2.595703,2.583984,2.548828,2.470703,2.607422,2.626953,2.326172]};
export const WAKE=.04;                                                                      // how fast a wake widens over the sea: 4 cm to each side on a metre
const R=V80.D/2,tab=(T,u)=>{if(u<3||u>25)return 0;const i=Math.min(21,Math.floor(u-3));return T[i]+(T[i+1]-T[i])*(u-3-i)};
export const power=u=>tab(V80.P,u),thrust=u=>tab(V80.C,u);
// share of the rotor that stands in a wake of radius w whose middle is d away
export function overlap(w,d,r=R){if(d>=r+w)return 0;if(d<=Math.abs(w-r))return Math.min(1,(w/r)**2);const a=(d*d+r*r-w*w)/(2*d*r),b=(d*d+w*w-r*r)/(2*d*w),s=Math.sqrt(Math.max(0,(-d+r+w)*(d+r-w)*(d-r+w)*(d+r+w)));return(r*r*Math.acos(a)+w*w*Math.acos(b)-s/2)/(PI*r*r)}
// who stands in whose wake when the wind comes from `deg` (0 = north, 90 = east): the order along the wind, and for each turbine [the one before it, weight of its wake]
export function shade(Q,deg){const a=deg*PI/180,x=-Math.sin(a),y=-Math.cos(a),l=Q.map(q=>q[0]*x+q[1]*y),c=Q.map(q=>q[0]*y-q[1]*x),O=l.map((_,i)=>i).sort((i,j)=>l[i]-l[j]);
  return{O,W:O.map((i,k)=>{const w=[];for(let m=0;m<k;m++){const j=O[m],d=l[i]-l[j];if(d<=0)continue;const r=R+WAKE*d,o=overlap(r,Math.abs(c[i]-c[j]));if(o>0)w.push([j,(R/r)**2*o])}return w})}}
// the wind at each rotor: a wake takes (1 − √(1 − Ct)) of the wind at its turbine and thins out as it widens; several wakes add as squares
export function flow(Q,deg,u,S=shade(Q,deg)){const U=new Array(Q.length).fill(u),c=[];for(let k=0;k<S.O.length;k++){const i=S.O[k];let q=0;for(const[j,g]of S.W[k])q+=(c[j]*g)**2;U[i]=u*(1-Math.sqrt(q));c[i]=1-Math.sqrt(1-thrust(U[i]))}return U}
// all the winds of a year: how often each speed blows in each sector
const SUM=ROSE.f.reduce((a,b)=>a+b),cdf=(u,s)=>1-Math.exp(-((u/ROSE.A[s])**ROSE.k[s])),OFTEN=ROSE.f.map((q,s)=>Array.from({length:23},(_,i)=>q/SUM*(cdf(i+3.5,s)-cdf(i+2.5,s)))),FREE=OFTEN.map(o=>o.reduce((a,p,i)=>a+p*power(i+3),0));
// share of its free yield that the farm makes when the wind comes from `deg`, over all speeds of that sector
export function from(Q,deg){const s=Math.round(deg/30)%12,S=shade(Q,deg);if(S.W.every(w=>!w.length))return 1;let g=0;for(let i=0;i<23;i++){const U=flow(Q,deg,i+3,S);let q=0;for(const v of U)q+=power(v);g+=OFTEN[s][i]*q}return g/(FREE[s]*Q.length)}
// a year in steps of `step` degrees: GWh with wakes, GWh without, share, and the share for each direction
export function year(Q,step=5){const n=360/step,w=step/30,by=[];let g=0,e=0;for(let d=0;d<n;d++){const s=Math.round(d*step/30)%12,x=from(Q,d*step);by.push(x);g+=w*FREE[s]*Q.length*x;e+=w*FREE[s]*Q.length}return{net:g*.00876,free:e*.00876,share:g/e,by}}
// ---------- the field (corners in metres east and north of its middle), a wreck that nobody may touch, the smallest distance: four rotors
export const FIELD=[[-620,-540],[260,-640],[640,-160],[560,620],[-430,640]],WRECK=[40,20,150],NEAR=4*V80.D;
export const START=[-520,-195,130].flatMap(y=>[-500,-175,150].map(x=>[x,y]));
// the best places that a search found (two runs with 840,000 layouts ended at nearly the same yield); the tests look whether small steps from it bring more
export const BEST=[[-616,-541],[-495,242],[560,621],[570,154],[-557,-153],[574,-243],[-433,627],[264,-636],[173,624]];
export const inside=([x,y],e=1)=>FIELD.every((a,i)=>{const b=FIELD[(i+1)%FIELD.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/l>=-e});
export const free=(Q,i,p=Q[i])=>inside(p)&&Math.hypot(p[0]-WRECK[0],p[1]-WRECK[1])>=WRECK[2]-1&&Q.every((q,j)=>j===i||Math.hypot(q[0]-p[0],q[1]-p[1])>=NEAR-1);
// the place next to p where turbine i may stand
export function near(Q,i,p){if(free(Q,i,p))return p;let b=null,m=1e9;const look=(x,y)=>{const d=Math.hypot(x-p[0],y-p[1]);if(d<m&&free(Q,i,[x,y])){m=d;b=[x,y]}};
  for(let r=15;r<=900&&m>r;r+=r<200?15:40)for(let k=0;k<40;k++){const a=2*PI*k/40;look(p[0]+r*Math.cos(a),p[1]+r*Math.sin(a))}
  if(b)for(let h=8;h>.5;h/=2)for(let k=0;k<12;k++){const a=2*PI*k/12;look(b[0]+h*Math.cos(a),b[1]+h*Math.sin(a))}return b||Q[i]}
const S0=year(START).share,B0=year(BEST).share;export const LOST=[1-S0,1-B0];
const NAMES=[/*t*/"nord",/*t*/"nordøst",/*t*/"øst",/*t*/"sydøst",/*t*/"syd",/*t*/"sydvest",/*t*/"vest",/*t*/"nordvest"],name=d=>NAMES[Math.round(d/45)%8],copy=Q=>Q.map(q=>q.slice());
export const farm={
  id:"farm",year:2002,stars:[.5,.8,.95],best:1,act:"note",
  start:()=>({Q:copy(START),w:270,turn:true,pick:-1,a:0,pts:[],top:0,y:year(START),u:START.map(()=>9)}),
  // hands on the sea: turbine i goes to p, or to the nearest place where one may stand
  take:"Havet med ni møller. Tasterne 1 til 9 vælger en mølle, piletasterne flytter den 20 meter, med skift-tasten 5.",
  move(S,i,p){let q=near(S.Q,i,p);const r=[Math.round(q[0]),Math.round(q[1])];if(free(S.Q,i,r))q=r;S.bad=Math.hypot(q[0]-p[0],q[1]-p[1])>45;S.moved=true;if(q[0]!==S.Q[i][0]||q[1]!==S.Q[i][1])S.Q=S.Q.map((o,j)=>j===i?q:o)},
  knobs:[{id:"w",kind:"slide",min:0,max:355,step:5,label:"Vinden kommer fra",val:S=>`${name(S.w)}, ${Math.round(S.w)}°`}],
  step(S,dt){if(S.turn&&S.held===undefined)S.w=(S.w+dt*9)%360;if(S.key!==S.Q.join()){S.key=S.Q.join();S.y=year(S.Q);S.share=clamp((1-S0-(1-S.y.share))/(B0-S0),0,1.05)}
    const U=flow(S.Q,S.w,9);S.u=S.u.map((v,i)=>toward(v,U[i],dt,.25));S.now=U.reduce((a,v)=>a+power(v),0)/(U.length*power(9))},
  turn(S,k){if(k==="w")S.turn=false},
  ready:()=>"",
  note(S){S.y=year(S.Q);const x=clamp((S.y.share-S0)/(B0-S0),0,1.05);S.share=x;S.pts.push([S.y.net,1-S.y.share]);S.n=(S.n||0)+1;if(x>=(S.top||0)){S.top=x;S.last={Q:copy(S.Q),y:S.y}}S.last||={Q:copy(S.Q),y:S.y}},
  live:S=>S.share||0,share:S=>S.share||0,
  reads:S=>[["Tabt i vindskyggerne",f(100*(1-S.y.share)),"%",1-S.y.share>.085],["På et år",f(S.y.net),"GWh"]],ring:"af det, der kan reddes",
  hint(S){const x=S.share,by=S.y.by,n=by.length;let i=0,m=-1;for(let k=0;k<n;k++){const s=Math.round(k*360/n/30)%12,l=(1-by[k])*ROSE.f[s];if(l>m){m=l;i=k}}const d=i*360/n;
    if(!S.moved)return"Tag en mølle, og flyt den. Bag hver enkelt rækker en vindskygge af langsom vind ud over havet. Hold de andre ude af den.";if(x>=.95)return"Næppe nogen placerer dem bedre. Skriv det ned!";if(x>=.8)return`Meget godt. Det meste går stadig tabt, når vinden kommer fra ${$D(name(d))}. Skriv det ned, eller fortsæt.`;
    if(S.turn&&x<.3)return"Brug hele feltet. Jo længere fra hinanden de står, jo mere har vinden rettet sig.";return`Se på diagrammet: det meste går tabt, når vinden kommer fra ${$D(name(d))}. Hvem står bag hvem så?`},
  chart:{x:[0,360],y:[.5,1.02],xt:[0,90,180,270,360],yt:[.5,.75,1],fx:v=>[/*t*/"nord",/*t*/"øst",/*t*/"syd",/*t*/"vest",/*t*/"nord"][v/90],fy:v=>Math.round(100*v)+"%",xl:"Vind fra",yl:"Udbytte i forhold til frie møller. Søjler: hvor ofte denne vind blæser",label:"Parkens udbytte for hver vindretning, som andel af ni møller, der står alene. Søjlerne viser, hvor ofte vinden kommer derfra."},
  draw(p,S,end){const top=Math.max(...ROSE.f);for(let s=0;s<12;s++){const h=.5+.22*ROSE.f[s]/top,a=s*30;if(s)p.box("r"+s,a-13,a+13,.5,h,"la-ro");else{p.box("r0",0,13,.5,h,"la-ro");p.box("r12",347,360,.5,h,"la-ro")}}
    const L=by=>{const n=by.length;return[...by.map((v,i)=>[i*360/n,v]),[360,by[0]]]};if(end){p.o.b||=L(year(BEST).by);p.o.s||=L(year(START).by);p.line("start",p.o.s,"la-tr");p.line("best",p.o.b,"la-da")}p.line("y",L(S.y.by),"la-l");if(!end){p.line("cur",[[S.w,.5],[S.w,1.02]],"la-hr");const n=S.y.by.length;p.dot("now",S.w,S.y.by[Math.round(S.w/360*n)%n],5.5,"la-n")}}
};
/* made by a program from /assets/js/game/lab/e-farm.js, sha256 16b4369e04c3d527 */
