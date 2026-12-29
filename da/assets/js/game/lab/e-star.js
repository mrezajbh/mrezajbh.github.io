import{$D,$P,$Z}from"../../i18n.js";// Experiment "A star in a ring": hydrogen burns to helium in the ring of ITER, with two levers, heating and fuel. The balance of power of one plasma. Each term has the value of ITER's design table at the design point (ITER,
// Plant Description Document, chapter 4: 15 MA, 5.3 T, 40 MW of heating, 400 MW of fusion) and changes by its published law: confinement IPB98(y,2), or ITER89-P while the plasma is still in the poor mode; the threshold
// between the two; bremsstrahlung, light of the electrons that circle in the field, light of the impurities. How fast the fuel burns follows Bosch and Hale 1992. tests/lab3.test.mjs holds the table against it.
// Rules of this game: a pulse of 400 seconds runs eight times faster than the clock, the fuel follows its lever within seconds, three large flakes fall from the wall, and the stars.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),f=(x,n=0)=>x.toFixed(n);
const QE=1.602176634e-19,MU=4e-7*Math.PI;
// the ring: metres, tesla, million ampere, cubic metres; and the design point: density in 10^20 per cubic metre, keV of the electrons and the ions, then million watt, seconds
export const RING={R:6.2,a:2,B:5.3,I:15,V:831,M:2.5,k:1.85,he:.032,be:.02,ar:.0012},POINT={n:1.01,T:8.8,Ti:8,fusion:400,heat:40,ohm:1,brems:21,cycle:8,line:18,loss:87,LH:48,tau:3.7,beta:1.8,share:.85};
export const FULL=RING.I/(Math.PI*RING.a**2),FUEL=1-2*RING.he-4*RING.be-18*RING.ar,IONS=FUEL+RING.he+RING.be+RING.ar,COLD=POINT.Ti/POINT.T;     // the density limit of Greenwald (10^20 per cubic metre); nuclei of hydrogen and all nuclei for each electron; ions over electrons
// ---------- how fast deuterium and tritium burn: m3/s at T keV (the formula of Bosch and Hale 1992)
const C=[1.17302e-9,1.51361e-2,7.51886e-2,4.60643e-3,1.35e-2,-1.0675e-4,1.366e-5],BG=34.3827,MC=1124656;
export const burn=T=>{const h=T/(1-T*(C[1]+T*(C[3]+T*C[5]))/(1+T*(C[2]+T*(C[4]+T*C[6])))),x=Math.cbrt(BG*BG/(4*h));return C[0]*h*Math.sqrt(x/(MC*T**3))*Math.exp(-3*x)*1e-6};
// mean over the ring: the same density everywhere, the temperature falls as a parabola from the middle to the edge
const S=(()=>{const t=[0];for(let i=1;i<=1200;i++){let s=0;for(let k=0;k<80;k++)s+=burn(2*i*.025*(1-(k+.5)/80));t.push(s/80)}return t})(),slow=T=>{const x=clamp(T/.025,0,1199.99),i=x|0;return S[i]+(S[i+1]-S[i])*(x-i)};
export const fusion=(n,T)=>(n*FUEL)**2*1e40/4*slow(T*COLD)*17.6e6*QE*RING.V/1e6;                    // MW: half deuterium, half tritium, 17.6 MeV each time; a fifth of it stays in the ring with the helium
export const energy=(n,T)=>1.5*(1+COLD*IONS)*n*T*RING.V*QE*1e17;                                    // MJ of heat in the plasma
export const light=(n,T)=>{const x=n/POINT.n,y=T/POINT.T;return POINT.brems*x*x*Math.sqrt(y)+POINT.cycle*x*y+POINT.line*x*x/3};   // MW that leave as light; a third of the light of the impurities comes from the core (equation 4.2.2-1 of the document)
export const ohm=T=>POINT.ohm*(T/POINT.T)**-1.5;                                                    // MW from the current itself: hot plasma leads better (Spitzer)
export const door=n=>POINT.LH*(n/POINT.n)**.58;                                                     // MW: above it the edge closes, and the plasma holds its heat (equation 4.2.9-1)
const KH=POINT.tau*POINT.loss**.69/(10*POINT.n)**.41,KL=.03812775526676551*RING.I**.85*RING.B**.2*RING.R**1.5*RING.M**.5*RING.k**.5*(RING.a/RING.R)**.3;
export const hold=(n,W,h)=>{const g=W/(W/(KH*(10*n)**.41))**(1/.31),p=W/(W/(KL*(10*n)**.1))**2;return p+h*Math.max(0,g-p)};       // seconds: how long the heat stays, good mode (h = 1) and poor mode (h = 0)
export const press=(n,T)=>200*MU*n*(1+COLD*IONS)*T*1e23*QE/RING.B**2*RING.a*RING.B/RING.I;                // the pressure of the plasma over that of the field, as beta N
export const LIMIT={beta:3,flakes:3,len:400,speed:8,top:73};                                                // the ring kinks from beta N = 3 on (section 4.2.7 of the document); MW of heating
// one step of dt seconds of the machine; P: MW of heating, x: density wanted, as share of the limit, extra: MW of light from a flake
export function move(s,P,x,dt,extra=0){
  s.n+=(x*FULL-s.n)*(1-Math.exp(-dt/6));let T=s.W/energy(s.n,1);s.P=P;s.F=fusion(s.n,T);s.net=s.F/5+ohm(T)+P-light(s.n,T)-extra;s.on=s.net>door(s.n);s.h+=((s.on?1:0)-s.h)*(1-Math.exp(-dt/.5));
  s.W=Math.max(1,s.W+dt*(s.net-s.W/hold(s.n,s.W,s.h)));s.T=s.W/energy(s.n,1);s.out+=s.F*dt;s.in+=P*dt;s.t+=dt;s.beta=press(s.n,s.T);if(s.n>FULL*1.0005)s.dead="fuel";else if(s.beta>LIMIT.beta)s.dead="heat";return s}
export const cold=()=>{const n=.3*FULL,T=2;return{n,T,W:energy(n,T),h:0,t:0,out:0,in:0,F:0,P:0,net:0,on:false,beta:press(n,T),dead:""}};
// where a steady plasma with a closed edge gives Q times its heating: for each temperature the thinnest fuel that does it, down from the limit
export function field(Q){const L=[];for(let T=4;T<=15.6;T+=.1){const ok=n=>{const loss=(energy(n,T)/(KH*(10*n)**.41))**(1/.31),F=fusion(n,T);return loss>=door(n)&&loss+light(n,T)-ohm(T)-F/5<=F/Q};if(!ok(FULL))continue;let a=.1,b=FULL;for(let i=0;i<26;i++){const m=(a+b)/2;ok(m)?b=m:a=m}L.push([T,b])}return L}
// ---------- the play
const HOT=11.604518,AIM={gain:10},FLAKE={mw:45,stays:3,seen:12};                                    // million kelvin for one keV; what a flake radiates at first (MW), how long (s), how long one sees it fall (s of the machine). Rules of this game
export const TOPG=10.98;                                                                              // the best pulse of a search over 46,000 pulses, without flakes: 73 MW for 13 seconds, then 40 MW, fuel at the limit
const fresh=n=>{let r=(n*48271+11)%2147483647;const q=()=>(r=r*48271%2147483647)/2147483647;q();return{m:cold(),log:[[cold().T*HOT,30]],flakes:Array.from({length:LIMIT.flakes},(_,i)=>95+i*100+50*q()),extra:0,fall:0,done:0,G:0,dark:0}};
const map=Q=>field(Q).map(([T,n])=>[T*HOT,100*n/FULL]),isle=map(AIM.gain),half=map(5);
const edge=[...Array(40)].map((_,i)=>{const n=(.55+i*.0169)*FULL;return[LIMIT.beta/press(n,1)*HOT,100*n/FULL]});
export const starX={
  id:"star",year:2019,stars:[.25,.7,1],best:1,act:"go",long:LIMIT.len,
  start:()=>({...fresh(1),run:false,top:0,heat:20,fuel:.4,pulse:1,t:0}),
  knobs:[{id:"heat",kind:"slide",min:0,max:LIMIT.top,step:1,label:"Opvarmning",val:S=>`${$D(S.heat)} MW`},{id:"fuel",kind:"slide",min:.2,max:1.2,step:.01,label:"Brændstof",val:S=>`${$D(Math.round(100*S.fuel))}% af grænsen`}],
  step(S,dt){
    if(S.dark)S.dark=Math.min(1,S.dark+dt*1.4);if(!S.run)return;const m=S.m,h=dt*LIMIT.speed,k=Math.max(1,Math.ceil(h/.05));
    for(let i=0;i<k;i++){const t=m.t;S.extra=0;S.fall=0;for(const q of S.flakes){if(t>=q&&t<q+20)S.extra+=FLAKE.mw*Math.exp(-(t-q)/FLAKE.stays);else if(t<q&&t>q-FLAKE.seen)S.fall=1-(q-t)/FLAKE.seen}move(m,S.heat,S.fuel,h/k,S.extra);if(m.dead)break}
    S.G=m.in>1?m.out/m.in:0;const q=[m.T*HOT,100*m.n/FULL],l=S.log.at(-1);if(Math.hypot(q[0]-l[0],q[1]-l[1])>.7)S.log.push(q);if(S.log.length>1200)S.log=S.log.filter((_,i)=>i%2===0);
    if(m.dead){S.run=false;S.done=-1;S.why=m.dead;S.dark=.01;return}
    if(m.t>=LIMIT.len){S.run=false;S.done=1;S.lastG=S.G;S.best=Math.max(S.best||0,S.G);const x=Math.min(1,S.G/AIM.gain);if(x>(S.top||0))S.top=x}
  },
  go(S){S.pulse++;Object.assign(S,fresh(S.pulse),{run:true,t:S.pulse})},
  live:S=>S.done<0?0:clamp(S.G/AIM.gain,0,1),share:S=>S.top,dial:S=>S.run||S.done>0?f(S.G,1):"–",busy:"Stjernen brænder …",far:S=>S.best?`Din bedste puls gav ${$D(f(S.best,1))} gange sin opvarmning. ITER's designere vil have ${$D(AIM.gain)} gange; den bedste puls i vores søgning, uden flager, giver ${$D(f(TOPG,1))}.`:"",
  reads:S=>[["Fusion",f(S.run||S.done>0?S.m.F:0),"MW"],["Plasma",f(S.dark?0:S.m.T*HOT),"mio. °C",S.run&&S.m.t>25&&S.m.h<.5],["Tid",f(S.m.t),"s"]],ring:"gange opvarmningen",
  hint(S){const m=S.m,x=m.n/FULL;
    if(S.done===-1)return"Mørkt. For meget brændstof: kanten blev kold, og plasmaet gik ud. Hold dig under Greenwalds grænse, 100%.";
    if(S.done>0)return S.top>=1?"Ti gange opvarmningen, som ITER's designere vil have det!":S.G>=7?`${$D(f(S.G,1))} gange. Næsten! Brændstof tættere på grænsen, og ikke mere opvarmning, end stjernen har brug for.`:S.G<3?`${$D(f(S.G,1))} gange. Når kanten først åbner, løber varmen ud. Lad den aldrig køle af.`:`${$D(f(S.G,1))} gange opvarmningen. Varm hurtigt op, og skru så ned for opvarmningen.`;
    if(!S.run)return"Strømmen løber: 15 millioner ampere. Tænd stjernen med fuld opvarmning og brændstof på 90% af grænsen.";
    if(S.fall)return"En flage fra væggen falder ind! Mere opvarmning, før den lander.";if(m.h<.5&&m.t>25)return S.heat<70?"Kanten er åben, og varmen løber ud. Fuld opvarmning, hurtigt!":"Hold fast. Fuld opvarmning, indtil kanten lukker igen.";
    if(x>.975&&S.fuel>.99)return"Forsigtig! Ved 100 procent går plasmaet ud.";if(m.h<.5)return S.heat<60?"Mere opvarmning! Kanten lukker først, når der strømmer nok varme igennem den.":"Det bliver varmere. Snart lukker kanten.";
    if(m.T*HOT<78)return"Kanten er lukket, og ringen holder på sin varme. Varmere!";if(S.heat>52)return"Nu varmer heliummet ringen af sig selv. Skru ned for opvarmningen, langsomt.";if(x<.86)return"Mere brændstof: dobbelt så tæt brænder fire gange så hurtigt.";if(S.heat<34)return"Ikke for lidt, ellers åbner kanten.";return m.F/Math.max(1,S.heat)>=10?"Dette er øen: ti gange opvarmningen. Hold den der!":"Tæt på øen. Lidt mere brændstof, lidt tålmodighed."},
  chart:{x:[0,180],y:[20,118],xt:[0,50,100,150],yt:[25,50,75,100],fx:String,fy:v=>v+"%",xl:"Mio. °C, gennemsnit for ringen",yl:"Brændstof, andel af grænsen",label:"Hvor plasmaet står: dets temperatur mod højre, dets tæthed opad. Den lyse grønne ø: her giver et stabilt plasma ti gange sin opvarmning. Omkring den, mørkere: fem gange. Linjen øverst er grænsen for brændstoffet, den til højre grænsen for trykket."},
  draw(p,S){p.line("half",half,"la-ok",100);p.line("isle",isle,"la-is",100);p.line("lim",[[0,100],[180,100]],"la-bd");p.line("beta",edge.filter(q=>q[0]<=180),"la-bd");p.word("w1",2,100,"for meget brændstof","la-q",0,-5);p.word("w2",91,79,"ti gange","la-q",0,9,"middle");p.word("w3",118,58,"fem gange","la-q",0,0,"start");p.word("w4",179.5,78,"for meget tryk","la-q",0,0,"end");
    p.line("way",S.log,"la-l");const m=S.m;if(!S.dark)p.dot("now",Math.min(179,m.T*HOT),100*m.n/FULL,5.5,"la-n");else p.dot("now",0,20,.01,"la-n")}
};
// a hand that knows the equations: it plays in the tests
export function pilot(S){const m=S.m;S.fuel=m.t<3?.8:.985;S.heat=S.fall>.35||S.extra>12||m.h<.7||m.T<7?LIMIT.top:41}
/* made by a program from /assets/js/game/lab/e-star.js, sha256 072b859d5ab2e7a8 */
