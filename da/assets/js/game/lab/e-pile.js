import{$D,$P,$Z}from"../../i18n.js";// Experiment "The first chain reaction": one control rod, and a reactor that one brings from 20 to 2,000 watts. The equations are those of point kinetics with six groups of late neutrons; warmth and gas bubbles in the
// solution slow the reaction by themselves. All reactivities are in dollars: one dollar is the share of the late neutrons. The rod, its speed, the aim, the limits of the safety rods and the clock are choices of this game.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),f=(x,n=1)=>x.toFixed(n);
// share and decay (1/s) of the six groups for uranium 235 (reactor course of TU Dresden, table 1)
export const LATE={a:[.033,.219,.196,.395,.115,.042],l:[.0124,.0305,.111,.301,1.14,3.01]};
// a reactor of this kind (uranium salt in water, Remley and others 1958): prompt neutrons 128/s in dollars; warmth -0.016 % a degree and bubbles -0.0026 % a cm3 at 0.8 % late neutrons; 4 cm3 of gas for a kilowatt
// second, which leaves within a second; 0.02 degrees for a kilowatt second in 11.5 litres, here in the 13.4 litres of DR 1; the solution cools by a hundredth of its extra warmth in a second
export const POT={fast:128,warm:.016/.8,void:.0026/.8,gas:4,rise:1,heat:.02*11.5/13.4,cool:.01};
export const ROD={low:-1.2,high:.6,speed:.06},AIM={from:20,to:2000,band:.1,hold:10,long:90,top:2400,period:3};
export const worth=z=>ROD.low+(ROD.high-ROD.low)*z,LEVEL=-ROD.low/(ROD.high-ROD.low);       // LEVEL: where the rod keeps a cold reactor steady
// the steady growth for a reactivity r (in dollars, below 1): the root of the inhour equation, 1/s
export function growth(r){const g=w=>w/POT.fast+LATE.a.reduce((s,a,i)=>s+a*w/(w+LATE.l[i]),0)-r;if(r>0){let a=0,b=200;for(let i=0;i<80;i++){const m=(a+b)/2;g(m)>0?b=m:a=m}return(a+b)/2}let a=-LATE.l[0]*(1-1e-9),b=0;for(let i=0;i<80;i++){const m=(a+b)/2;g(m)>0?b=m:a=m}return(a+b)/2}
// h seconds with the reactivity of the rod r: n = power in W, c = the six stores of late neutrons (equal to n when nothing changes), T = extra warmth, V = cm3 of bubbles
export function burn(S,h,r){
  const k=Math.max(1,Math.ceil(h/.004)),d=h/k;for(let q=0;q<k;q++){const rho=r-POT.warm*S.T-POT.void*S.V;let s=0;for(let i=0;i<6;i++)s+=LATE.a[i]*S.c[i];S.n=(S.n+d*POT.fast*s)/(1-d*POT.fast*(rho-1));for(let i=0;i<6;i++)S.c[i]+=(S.n-S.c[i])*(1-Math.exp(-LATE.l[i]*d));const kw=S.n/1000;S.T+=d*(POT.heat*kw-POT.cool*S.T);S.V+=d*(POT.gas*kw-POT.rise*S.V);S.rho=rho}return S}
const fresh=()=>{const n=AIM.from,V=POT.gas*n/1000/POT.rise,T=POT.heat*n/1000/POT.cool,z=LEVEL+(POT.warm*T+POT.void*V)/(ROD.high-ROD.low);return{n,c:LATE.l.map(()=>n),T,V,z,lever:z,rho:0,w:0,t:0,held:0,log:[[0,n]],drop:0,done:0}};
// a careful hand that knows the equations: it pulls as fast as the limit allows and stops in time. It gives the time of three stars, and plays in the tests
export function pilot(S){const left=Math.log(AIM.to/S.n),w=left>.02?Math.min(.3,left*2.6):left*.5,r=(w>0?w/POT.fast+LATE.a.reduce((s,a,i)=>s+a*w/(w+LATE.l[i]),0):w*2.2)+3*(w-S.w);return clamp((r+POT.warm*S.T+POT.void*S.V-ROD.low)/(ROD.high-ROD.low),0,1)}
export const PAR=26;
export const pile={
  id:"pile",year:1957,stars:[.28,.41,.56],best:1,act:"go",long:AIM.long,
  start:()=>({...fresh(),run:false,top:0}),
  knobs:[{id:"lever",kind:"slide",min:0,max:1,step:.005,label:"Kontrolstav, trukket ud",val:S=>`${Math.round(100*S.lever)}%`}],
  step(S,dt){
    S.blink=(S.blink||0)+dt;if(S.drop){S.drop=Math.min(1,S.drop+dt*2.2);S.z=Math.max(0,S.z-dt*.5)}else S.z+=clamp(S.lever-S.z,-ROD.speed*dt,ROD.speed*dt);
    if(!S.run&&!S.drop&&!S.done)return;const n0=S.n;burn(S,dt,worth(S.z)-(S.drop?4*S.drop:0));S.w+=(Math.log(S.n/n0)/Math.max(dt,1e-6)-S.w)*(1-Math.exp(-dt/1.5));
    if(!S.run)return;S.t+=dt;S.log.push([S.t,S.n]);if(S.log.length>1400)S.log=S.log.filter((_,i)=>i%2===0);
    if(S.n>AIM.top||S.w>1/AIM.period){S.run=false;S.done=-1;S.why=S.n>AIM.top?"power":"period";S.drop=.01;return}
    if(Math.abs(S.n/AIM.to-1)<=AIM.band){S.held+=dt;if(S.held>=AIM.hold){S.run=false;S.done=1;S.time=S.t;const x=Math.min(1,PAR/S.t);if(x>(S.top||0))S.top=x;S.best=Math.min(S.best||999,S.t)}}else S.held=Math.max(0,S.held-dt*2);
    if(S.run&&S.t>=AIM.long){S.run=false;S.done=-2}
  },
  go(S){Object.assign(S,fresh(),{run:true})},
  live:S=>S.run?S.held/AIM.hold:S.done>0?1:0,share:S=>S.top,dial:S=>S.run?S.held>0?`${$D(Math.ceil(AIM.hold-S.held))} s`:`${$D(Math.floor(S.t))} s`:S.done>0?"✓":"–",busy:"Rolig nu …",far:S=>S.best?`2 kilowatt, holdt efter ${$D(f(S.best,0))} sekunder. En forsigtig hånd, der kender ligningerne, skal bruge ${$D(PAR)}.`:"",
  reads:S=>[["Effekt",S.n<1000?f(S.n,0):f(S.n/1000,2),S.n<1000?"W":"kW",S.n>AIM.to*1.1],["Tidobles på",S.w>.012?f(Math.log(10)/S.w,0):"–",S.w>.012?"s":"",S.w>.8/AIM.period]],ring:"holdt på 2 kW",
  hint(S){if(S.done===-1)return S.why==="power"?"For meget! Sikkerhedsstavene faldt, og reaktionen døde inden for et sekund. Det er det, de er til for. Én gang til?":"Den voksede for hurtigt, og sikkerhedsstavene faldt af sig selv. Træk blidere: et lille skridt, og vent så.";if(S.done===-2)return"Klassen skal hjem: 90 sekunder er gået. Lidt dristigere næste gang.";if(S.done>0)return S.top>=.56?"Hurtigt og roligt, som en rigtig operatør!":`Holdt! Det tog ${$D(f(S.time,0))} sekunder. Tør du trække lidt mere?`;
    if(!S.run)return"Reaktoren går i tomgang på 20 watt. Bring den op på 2.⁠000 watt, lige så meget som en kogeplade, og hold den der i ti sekunder.";
    const g=S.w,l=Math.log(AIM.to/S.n);if(g>.78/AIM.period)return"Ikke så hurtigt! Skub staven lidt ind.";if(Math.abs(l)<.09)return Math.abs(g)<.02?"Præcis. Hold den sådan.":g>0?"Der! Nu lidt ind, så den holder op med at vokse.":"Den synker. Lidt ud igen.";if(l<0)return"Lidt for meget. Skub staven ind.";
    if(l<.55&&g>.09)return"Du er næsten i mål. Begynd at skubbe staven ind nu, de forsinkede neutroner følger stadig efter.";if(g<.03)return S.z>LEVEL+.05?"Vent … de forsinkede neutroner tager sig tid.":"Træk staven lidt ud. Over to tredjedele vokser reaktionen.";return"Den vokser. Hold øje med tiden for en tidobling."},
  chart:{x:[0,AIM.long],y:[1,3.5],xt:[0,15,30,45,60,75,90],yt:[1,2,3],fy:v=>["10 W","100 W","1 kW"][v-1],xl:"Sekunder",yl:"Effekt",label:"Reaktorens effekt over halvfems sekunder; hver linje er ti gange den nedenunder. Det grønne bånd ligger omkring 2 kilowatt.",pad:[20,12,30,44]},
  draw(p,S,end){const L=x=>clamp(Math.log10(Math.max(1,x)),1,3.5);p.box("ok",0,AIM.long,L(AIM.to*(1-AIM.band)),L(AIM.to*(1+AIM.band)),"la-ok la-aim1");p.word("aim",AIM.long,L(AIM.to*(1-AIM.band)),"hold den her","la-q",-2,13,"end");p.line("top",[[0,L(AIM.top)],[AIM.long,L(AIM.top)]],"la-bd");if(end){p.o.w||=race();p.line("pilot",p.o.w.map(q=>[q[0],L(q[1])]),"la-tr")}
    p.line("n",S.log.map(q=>[q[0],L(q[1])]),"la-l");p.dot("now",S.log[S.log.length-1][0],L(S.run?S.n:S.log[S.log.length-1][1]),5.5,"la-n")}
};
// the way of the careful hand
export function race(){const S=pile.start();pile.go(S);let g=0;while(S.run&&g++<20000){S.lever=pilot(S);pile.step(S,1/60)}return S.log.filter((_,i)=>i%6===0)}
/* made by a program from /assets/js/game/lab/e-pile.js, sha256 de16c3dc0a89c506 */
