import{$D,$P,$Z}from"../../i18n.js";// Experiment "The silent discharge": oxygen between a glass tube and a steel tube becomes ozone, as Werner von Siemens built it in 1857. The electric side is exact: the energy of a cycle is the area of the figure of charge over
// voltage (Manley 1943; Brandenburg et al. 2023). What the field in the gap is, and how much ozone a kilowatt hour makes, are measured points of two laboratories (Zhou et al. 2016, Huang et al. 2016: pure oxygen, glass, 5,000
// cycles a second) with straight lines between them. The electrons come from the author's own solution of their energy balance (Boltzmann equation in two terms, collisions of A. V. Phelps), kept here as a table.
// tests/lab3.test.mjs checks the area, the measured points and the balance of the electrons. Which knobs there are, their ranges, the aim and the stars are choices of this game.
const toward=(x,y,dt,tau)=>y+(x-y)*Math.exp(-dt/tau),f=(x,n=1)=>x.toFixed(n);
export const lin=(t,x,i=1)=>{if(x<=t[0][0])return t[0][i];for(let k=1;k<t.length;k++)if(x<=t[k][0]){const[a,b]=[t[k-1],t[k]];return a[i]+(b[i]-a[i])*(x-a[0])/(b[0]-a[0])}return t.at(-1)[i]};
const E0=8.8541878128e-12,KB=1.380649e-23,QE=1.602176634e-19,NA=6.02214076e23;                    // F/m; J/K; C; 1/mol
// one tube of a large ozone maker is 1 to 3 m long and 20 to 50 mm wide (Kogelschatz et al. 1999); its glass: 1 mm of borosilicate glass with 4.6 times the permittivity of nothing (SCHOTT, DURAN); water of 20 °C cools the steel
export const TUBE={length:1,wide:.05,glass:1e-3,er:4.6,f:5000,flow:1,wall:293.15,top:5000,want:30},AREA=Math.PI*TUBE.wide*TUBE.length;      // m, m, m, -, 1/s, m3 of oxygen an hour (0 °C, 1 atm), K, V, g of ozone an hour
// the field in the gap while the plasma burns, in townsend, over pressure times gap (bar mm, at 29 °C): 0.1 and 0.3 from Zhou et al., the others from Huang et al. (1.0 is their gap of 0.5 mm at 2 bar)
export const FIELD=[[.1,277],[.2,185],[.3,145],[.5,136],[.6,130],[1,126]];
// grams of ozone from a kilowatt hour at 1 bar over the gap in mm (0.1 and 0.3: Zhou et al.; 0.5: Huang et al., the same above it); how much more at higher pressure (Zhou: 162 to 207 at 1.6 bar, Huang: 166 to 217 at 2 bar);
// how much less when the gas is rich in ozone, over grams in a cubic metre (Huang 2016, thesis: 217 below 30, 122 at 150)
export const YIELD=[[.1,109],[.3,162],[.5,166],[.6,166]],PRESS=[[1,1],[1.6,207/162],[2,217/166]],RICH=[[30,1],[150,122/217]];
// the electrons in oxygen: field in townsend; their mean energy in eV; how many molecules of oxygen they split with 100 eV; electrons made for each one that is caught
export const ELECTRONS=[[60,3.626,9.401,.018],[80,4.000,10.207,.104],[100,4.362,10.594,.334],[120,4.726,10.757,.789],[130,4.911,10.783,1.125],[145,5.192,10.772,1.791],[160,5.477,10.712,2.676],[185,5.962,10.532,4.70],[210,6.454,10.280,7.49],[240,7.049,9.916,11.92],[277,7.783,9.414,19.11],[300,8.235,9.089,24.54]];
export const kelvin=eV=>2/3*eV*QE/KB;                                                              // the temperature of electrons with this mean energy
export const limit=E=>2*lin(ELECTRONS,E,2)/100*3.6e6/QE/NA*47.998;                                 // grams of ozone from a kilowatt hour if each loose atom of oxygen became ozone and no energy went into ions
const glow=T=>.02612+(T-293.15)*(.03019-.02612)/56.85;                                             // W/m/K, how oxygen leads heat: GRI-Mech 3.0 (transport) at 293 and 350 K
const CD=E0*TUBE.er/TUBE.glass;
// v volt at the peak, d mm of gap, p bar
export function tube(v,d,p){
  const cg=E0/(d*1e-3),cell=CD*cg/(CD+cg);let T=TUBE.wall,E,U,min,w;
  for(let k=0;k<25;k++){const N=p*1e5/(KB*T);E=lin(FIELD,p*d*302.15/T);U=E*1e-21*N*d*1e-3;min=U*(1+cg/CD);w=v>min?4*TUBE.f*(CD-cell)*min*(v-min):0;T=TUBE.wall+w*d*1e-3/(3*glow(T))}       // the mean of a gap that is cooled from one side
  const kw=w*AREA/1000,y=lin(YIELD,d)*lin(PRESS,p),s=(1-RICH[1][1])/(RICH[1][0]-RICH[0][0]),a=RICH[0][0];let g=kw*y;if(g/TUBE.flow>a)g=kw*y*(1+a*s)/(1+kw*y*s/TUBE.flow);
  return{E,U,min,T:T-273.15,kw,g,y:kw?g/kw:0,cd:CD*AREA,cell:cell*AREA,q:AREA*(v>min?min*cell+(v-min)*CD:v*cell),on:v>min,eV:lin(ELECTRONS,E),lim:limit(E)}}
// the corners of the figure: volt and coulomb, in the order in which a cycle passes them
export const corners=(o,v)=>o.on?[[v,o.q],[v-2*o.min,o.q-2*o.min*o.cell],[-v,-o.q],[2*o.min-v,2*o.min*o.cell-o.q]]:[[v,o.q],[-v,-o.q]];
// where the cycle stands at the angle a (0 = highest voltage): volt, coulomb, and whether the plasma burns
export function point(o,v,a){const x=v*Math.cos(a),down=Math.sin(a)>=0,s=down?1:-1,z=s*x;if(!o.on)return[x,x*o.cell,false];const from=v-2*o.min;return z>from?[x,s*(o.q-(v-z)*o.cell),false]:[x,s*(o.q-2*o.min*o.cell-(from-z)*o.cd),true]}
export const TOPS={v:4780,d:.5,p:2},BESTS=lin(YIELD,TOPS.d)*lin(PRESS,TOPS.p);                      // 217 grams a kilowatt hour, the best that Huang et al. measured
const kv=v=>`${$D(f(v/1000,2))} kV`,sign=v=>String(v).replace("-","−"),hot=x=>(Math.round(kelvin(x)/1000)*1000).toLocaleString("en");
export const silentX={
  id:"silent",year:1857,stars:[.7,.9,.97],best:BESTS,act:"note",
  start:()=>({v:1000,d:.2,p:1,pts:[],top:0,a:0,o:tube(1000,.2,1),t:0,gap:.2,bar:1,lit:0,now:[1000,0,false]}),
  knobs:[{id:"v",kind:"slide",min:500,max:TUBE.top,step:20,label:"Spidsspænding",val:S=>kv(S.v)},{id:"d",kind:"slide",min:.1,max:.6,step:.01,label:"Spalte til gassen",val:S=>`${$D(f(S.d,2))} mm`},{id:"p",kind:"slide",min:1,max:2,step:.02,label:"Tryk",val:S=>`${$D(f(S.p,2))} bar`}],
  step(S,dt){S.t+=dt;S.a=(S.a+dt*2.4)%(2*Math.PI);S.o=tube(S.v,S.d,S.p);S.now=point(S.o,S.v,S.a);S.gap=toward(S.gap,S.d,dt,.2);S.bar=toward(S.bar,S.p,dt,.25);S.lit=toward(S.lit,S.o.kw,dt,.2)},
  ready:S=>!S.o.on?"Intet plasma endnu.":S.o.g<TUBE.want-.05?`Kun ${$D(f(S.o.g,0))} gram i timen. Vandet har brug for ${$D(TUBE.want)}.`:"",
  note(S){S.pts.push([S.v/1000,S.d,S.p,S.o.E,S.o.g,S.o.y]);const x=S.o.y/BESTS;if(x>=(S.top||0)){S.top=x;S.last={...S.o,v:S.v,d:S.d,p:S.p}}S.last||={...S.o,v:S.v,d:S.d,p:S.p};S.old=corners(S.o,S.v)},
  live:S=>S.o.y/BESTS*Math.min(1,S.o.g/TUBE.want),share:S=>S.o.y/BESTS*Math.min(1,S.o.g/TUBE.want),dial:S=>String(Math.round(S.o.y)),
  reads:S=>[["Ozon",f(S.o.g,0),"g i timen"],["Elektroner",S.o.on?hot(S.o.eV):"–","°C"]],ring:"g ozon pr. kWh",
  hint(S){const o=S.o,W=TUBE.want;
    if(!o.on)return o.min>TUBE.top?`Denne spalte kræver ${$D(kv(o.min))} for at tænde, mere end transformeren har. En mindre spalte eller mindre tryk.`:"Mørkt. Figuren i diagrammet er kun en linje. Mere spænding, indtil gnister springer gennem gassen.";
    if(o.g<W-.05)return S.v>TUBE.top-60?"Ikke mere spænding at give, og for lidt ozon. En mindre spalte eller mindre tryk tænder lettere.":`Det gløder, men kun ${$D(f(o.g,0))} gram i timen. Mere spænding gør figuren bredere: dens areal er energien.`;
    if(o.y/BESTS>=.97)return"Intet laboratorium i vores kilder fik mere ud af sådan et rør. Skriv det ned!";
    if(o.g>W*1.3)return`${$D(f(o.g,0))} gram i timen er mere, end vandet har brug for, og så meget ozon nedbrydes igen. Lidt mindre spænding.`;
    if(S.d<.44)return`I denne tynde spalte er feltet ${$D(f(o.E,0))} townsend. Svagere felter gav mere ozon. En bredere spalte, med mere spænding.`;
    return S.p<1.9?"Pres mere ilt ind. Det kræver mere spænding at tænde, men en kilowatt-time giver mere ozon.":"Næsten i mål. Kun så meget spænding, som de 30 gram kræver."},
  chart:{x:[-5,5],y:[-30,30],xt:[-4,-2,0,2,4],yt:[-20,0,20],fx:sign,fy:sign,xl:"Spænding ved røret, kilovolt",yl:"Ladning, milliontedele coulomb",label:"Ladning i røret over spændingen, én gang rundt for hver cyklus. Mens plasmaet brænder, er linjen stejl, mellem to slag er den flad. Arealet indeni er energien i én cyklus."},
  draw(p,S){const o=S.o,k=([x,y])=>[x/1000,y*1e6],C=corners(o,S.v).map(k);p.line("old",S.old?[...S.old,S.old[0]].map(k):[],"la-da");p.line("ar",[...C,C[0]],"la-ar");p.line("q1",C.length>2?[C[0],C[1]]:C,"la-l");p.line("q2",C.length>2?[C[2],C[3]]:[],"la-l");p.line("b1",C.length>2?[C[1],C[2]]:[],"la-vi");p.line("b2",C.length>2?[C[3],C[0]]:[],"la-vi");
    const mj=o.kw*1e6/TUBE.f;p.word("w1",-4.9,30,o.on?`${$D(f(mj,mj<9.95?1:0))} millijoule i en cyklus: ${$D(f(o.kw*1000,0))} watt`:"intet areal, ingen energi","la-q",0,11);p.word("w2",4.9,-30,o.on?`gas ved ${$D(f(o.T,0))} °C`:"","la-q",0,-6,"end");const n=k(S.now);p.dot("now",n[0],n[1],S.now[2]?6.5:5,"la-n")}
};
/* made by a program from /assets/js/game/lab/e-silent.js, sha256 934790152327200b */
