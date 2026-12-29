import{$D,$P,$Z}from"../../i18n.js";// Experiment "Two layers for the sun": what a solar cell of one or two layers can make at best from the light of the sun. The calculation is the balance of light and electricity of Shockley and Queisser (1961): every bit of
// light above the band gap frees one charge, and the only loss that cannot be avoided is the glow of the warm cell itself. tests/lab2.test.mjs compares it with the limits printed in four papers.
const toward=(x,y,dt,tau)=>y+(x-y)*Math.exp(-dt/tau),f=(x,n=1)=>x.toFixed(n);
const H=6.62607015e-34,C=299792458,Q=1.602176634e-19,KB=1.380649e-23,T0=298.15,VT=KB*T0/Q;       // Planck, light, charge, Boltzmann; 25 °C as in the tests of solar cells
export const NM=H*C/Q*1e9;                                                                      // 1239.8: nanometres times electronvolts
// the light of the sun at the ground (ASTM G173, tilted to the south, "AM1.5G"), in mW for a square metre and nanometre: means of 10 nm from 280 nm on, then of 100 nm from 2,500 to 4,000 nm
const LIGHT=[0,0,19,133,316,431,478,529,638,681,633,752,1155,1201,1188,1200,1434,1544,1559,1579,1530,1569,1542,1491,1530,1548,1527,1527,1506,1485,1491,1454,1475,1455,1419,1433,1420,1361,1407,1405,1277,1273,1297,1196,1087,1187,1237,1179,719,1174,1149,1093,1075,926,911,966,996,956,958,950,925,790,707,661,688,273,335,358,524,626,714,745,723,711,694,680,663,644,620,608,581,535,460,249,117,182,188,259,396,439,418,445,432,446,457,465,459,444,377,414,413,398,353,307,262,180,89,1,0,0,0,0,1,10,26,31,54,92,85,79,117,195,223,253,269,271,272,268,263,237,248,249,230,235,239,230,220,221,214,214,206,203,197,189,179,166,161,158,142,118,86,54,18,4,1,0,0,0,0,0,0,0,0,0,1,3,10,15,32,65,82,72,27,35,69,92,85,62,65,77,87,89,91,90,89,90,89,85,80,81,77,77,75,77,76,74,72,69,67,65,64,61,60,58,55,55,48,47,45,40,35,41,36,29,34,30,25,24,25,14,6,4],LONG=[0,0,0,0,4,4,6,3,5,10,10,10,9,8,7];
export const light=nm=>nm<280?0:nm<2500?LIGHT[Math.floor((nm-280)/10)]/1000:nm<4000?LONG[Math.floor((nm-2500)/100)]/1000:0;
// all the light, W a square metre; and the current when every bit of light up to a wavelength frees one charge, A a square metre
const SUMS=(()=>{const x=[280],i=[0];let p=0;const add=(a,b,g)=>{p+=g*(b-a);x.push(b);i.push(i[i.length-1]+Q*g*(b*b-a*a)/2*1e-9/(H*C))};LIGHT.forEach((g,k)=>add(280+10*k,290+10*k,g/1000));LONG.forEach((g,k)=>add(2500+100*k,2600+100*k,g/1000));return{x,i,p}})();
export const SUN=SUMS.p;
export const current=eV=>{const l=NM/eV,{x,i}=SUMS;if(l<=280)return 0;if(l>=4000)return i[i.length-1];const k=l<2500?Math.floor((l-280)/10):222+Math.floor((l-2500)/100);const g=(l<2500?LIGHT[k]:LONG[k-222])/1000,a=x[k];return i[k]+Q*g*(l*l-a*a)/2*1e-9/(H*C)};
// the glow of the cell above its gap, as a current (Planck's law, a mirror behind the cell)
export const glow=eV=>{const x=eV/VT;let s=0;for(let n=1;n<6;n++)s+=Math.exp(-n*x)*(x*x/n+2*x/n**2+2/n**3);return Q*2*Math.PI*(KB*T0)**3/(H**3*C**2)*s};
// one layer (b = 0) or two in one stack: both must carry the same current. a, b: the gaps of the lower and the upper layer in eV. Returns the best working point: share of the light, current, voltages, currents of the light
export function cell(a,b=0){
  const top=b>a?current(b):0,low=current(a)-top,L=b?[[top,glow(b)],[low,glow(a)]]:[[low,glow(a)]],m=Math.min(...L.map(l=>l[0]));if(b&&b<=a||m<=0)return{share:0,I:0,V:0,v:L.map(()=>0),j:L.map(l=>l[0])};
  const V=I=>L.map(([j,g])=>VT*Math.log((j-I)/g+1)),P=I=>I*V(I).reduce((x,y)=>x+y,0);let lo=0,hi=m*(1-1e-12);for(let i=0;i<80;i++){const x=lo+(hi-lo)*.382,y=lo+(hi-lo)*.618;P(x)<P(y)?lo=x:hi=y}
  const I=(lo+hi)/2,v=V(I);return{share:Math.max(0,P(I)/SUN),I,V:v.reduce((x,y)=>x+y,0),v,j:L.map(l=>l[0])}}
// what becomes of the light of one wavelength: the part that leaves as electricity, in the lower and in the upper layer
export const used=(nm,o,a,b)=>{const e=NM/nm;if(b&&e>=b)return[0,o.v[0]*o.I/o.j[0]/e];if(e<a)return[0,0];return[o.v[o.v.length-1]*o.I/o.j[o.j.length-1]/e,0]};
export const TOP1=1.34,TOP2=[.96,1.63],SILICON=1.12;
const B1=cell(TOP1).share,B=cell(...TOP2).share;export const LIMITS=[B1,B];
const area=(o,a,b,k)=>{const P=[];for(let nm=300;nm<=2000;nm+=10){const g=light(nm-5+.01),u=used(nm-5,o,a,b);P.push([nm-5,g*u[k]])}return P};
export const sun={
  id:"sun",year:2026,stars:[.6,.73,.975],best:B,act:"note",
  start:()=>({a:.8,b:2.1,two:false,pts:[],top:0,o:cell(.8),t:0,spin:0}),
  knobs:[{id:"a",kind:"slide",min:.5,max:2.4,step:.01,label:"Lagets båndgab",name:S=>S.two?"Det nederste lags båndgab":"Lagets båndgab",val:S=>`${$D(f(S.a,2))} eV`},{id:"two",kind:"switch",label:"Et andet lag ovenpå"},{id:"b",kind:"slide",min:.6,max:2.8,step:.01,label:"Det øverste lags båndgab",val:S=>S.two?`${$D(f(S.b,2))} eV`:"–",off:S=>!S.two}],
  step(S,dt){S.t+=dt;const k=[S.a,S.b,S.two].join();if(k!==S.key){S.key=k;S.o=cell(S.a,S.two?S.b:0)}S.P=toward(S.P||0,S.o.share,dt,.3);S.spin+=dt*S.P*26;S.lid=toward(S.lid||0,S.two?1:0,dt,.22);S.a1=toward(S.a1||S.a,S.a,dt,.12);S.b1=toward(S.b1||S.b,S.b,dt,.12)},
  turn(S,k){if(k==="two"&&S.two&&S.b<=S.a)S.b=Math.min(2.8,S.a+.6)},
  ready:S=>S.two&&S.b<=S.a?"Det øverste lag tager alt lyset, intet er tilbage til det nederste. Det skal lade det røde lys slippe igennem.":"",
  note(S){S.pts.push([S.a,S.two?S.b:0,S.o.share]);const x=S.o.share/B;if(x>=(S.top||0)){S.top=x;S.last={...S.o,a:S.a,b:S.two?S.b:0}}S.last||={...S.o,a:S.a,b:S.two?S.b:0}},
  live:S=>S.o.share/B,share:S=>S.o.share,
  reads:S=>[["Strøm",f(S.o.I/10,1),"mA/cm²"],["Spænding",f(S.o.V,2),"V"]],ring:"af lyset bliver til strøm",
  hint(S){const o=S.o,x=o.share/B1,y=o.share/B;
    if(!S.two){if(x>=.985)return S.top>=.72?"Det er muren for ét lag: en tredjedel af lyset, uanset hvad det er lavet af. Læg nu et andet lag ovenpå.":"Ingen kan gøre mere med ét lag. Skriv det ned, og læg så et andet ovenpå.";return S.a<1.1?"Båndgabet afgør, hvilket lys et lag tager. Dette er lille: meget strøm, lidt spænding, og det meste af det blå lys bliver til varme. Tag et større.":S.a>1.6?"Høj spænding, men lidt strøm: rødt og infrarødt lys går lige igennem. Tag et mindre båndgab.":"Tæt på det bedste. Små skridt nu."}
    if(S.b<=S.a)return"Det øverste lag tager alt. Giv det det større båndgab, så rødt lys når igennem til det nederste.";if(y>=.975)return"Næsten halvdelen af lyset! Blåt lys arbejder foroven, rødt lys forneden. Skriv det ned!";const[t,l]=o.j;
    if(t>1.12*l)return"Begge lag skal føre den samme strøm, og det nederste får for lidt lys. Lad mere slippe gennem det øverste: et større båndgab foroven eller et mindre forneden.";if(l>1.12*t)return"Begge lag skal føre den samme strøm, og det øverste fanger for lidt. Tag et mindre båndgab foroven.";
    return S.a>1.2?"Strømmene passer sammen. Lad nu det nederste lag nå længere ind i det infrarøde.":S.a<.82?"Strømmene passer sammen, men det nederste lag giver næsten ingen spænding. Tag større båndgab.":"Strømmene passer sammen. Små skridt nu, med begge."},
  chart:{x:[300,2000],y:[0,1.75],xt:[400,800,1200,1600,2000],yt:[0,.5,1,1.5],xl:"Lysets bølgelængde, nm",yl:"Sollys ved jorden, W/m² og nm",label:"Solens lys over dets bølgelængde. Udfyldt: den del, der forlader cellen som elektricitet, i det nederste og i det øverste lag.",pad:[20,12,30,30]},
  draw(p,S,end){const all=p.o.all||=Array.from({length:171},(_,i)=>{const nm=305+10*i;return[nm,light(nm-1)]}).filter(q=>q[0]<=2000);p.line("sun",[[300,0],...all,[2000,0]],"la-su",0);
    const a=S.a1||S.a,b=S.b1||S.b,o=S.o;if(S.two){p.line("up",[[300,0],...area(o,S.a,S.b,1),[2000,0]],"la-lu",0);p.line("lo",[[300,0],...area(o,S.a,S.b,0),[2000,0]],"la-ll",0)}else{p.drop("up");p.line("lo",[[300,0],...area(o,S.a,0,0),[2000,0]],"la-ll",0)}
    const g=NM/a,h=NM/b;if(g<2000){p.line("ga",[[g,0],[g,1.6]],"la-da");p.word("gaw",g,1.6,"går igennem","la-q",5,10)}else p.drop("ga","gaw");if(S.two){p.line("gb",[[h,0],[h,1.6]],"la-da");p.word("gbw",h,1.6,g-h>480?"til det nederste lag":g-h>290?"nederste lag":"","la-q",5,10)}else p.drop("gb","gbw");
    if(end)p.word("heat",455,1.2,"tabt som varme","la-q",0,0)}
};
/* made by a program from /assets/js/game/lab/e-sun.js, sha256 35c10a984a3e4889 */
