// Three experiments with plasma: the electric arc of Birkeland and Eyde, the silent discharge that makes ozone, a burning plasma in the ring of ITER. Their equations against open programs, measurements and printed tables, and each one played by a program.
import test from "node:test";
import assert from "node:assert/strict";
import {arcX,furnace,balance,ideal,old,near as air,AIR,REAL,TABLE06,BESTA,TOPA} from "../assets/js/game/lab/e-arc.js";
import {silentX,tube,corners,point,lin,limit,kelvin,TUBE,FIELD,YIELD,ELECTRONS,TOPS,BESTS} from "../assets/js/game/lab/e-silent.js";
import {starX,burn,fusion,energy,light,ohm,door,hold,press,move,cold,field,pilot,RING,POINT,FULL,LIMIT,TOPG} from "../assets/js/game/lab/e-star.js";
import {starsOf} from "../assets/js/game/lab/bench.js";
import {WORDS} from "../assets/js/game/lab/words.js";
const near=(a,b,tol,what)=>assert.ok(Math.abs(a-b)<=tol,`${what}: ${a} instead of ${b}`),sum=a=>a.reduce((x,y)=>x+y,0);

test("the electric arc: hot air in balance, and what is left after the cooling, as the open program Cantera gives them",()=>{
  // Cantera 3.2.0, data of NASA TM-4513, 1 atm, 79.2 parts of nitrogen and 20.8 of oxygen; shares of NO, O and N in per cent
  for(const[T,no,o,n]of[[2773,3.230,2.066,.0003],[3000,4.078,4.532,.0012],[3200,4.674,7.961,.004],[3473,5.038,14.295,.0164],[4000,4.135,25.954,.145],[4473,2.822,30.622,.6712]]){const x=balance(T),s=sum(x);near(100*x[2]/s,no,.02,`NO at ${T} K`);near(x[4]/s*100/o,1,.007,`O at ${T} K`);near(100*x[3]/s,n,.0002+.008*n,`N at ${T} K`);near((2*x[0]+x[2]+x[3])/(2*x[1]+x[2]+x[4]),AIR[0]/AIR[1],1e-6,"nitrogen and oxygen stay what they were")}
  // the whole furnace: air through the flame, air through the furnace (litres a minute), power of ten of the cooling; °C before the flame, °C in it, % of NO there, grams of NO a minute (three reactions of GRI-Mech 3.0, cold air mixes in)
  for(const[a,Q,r,t0,t,no,g]of[[3125,12500,6,700,2940,4.705,163.8],[3125,12500,5,700,2940,4.705,138.2],[3750,12500,7,700,2738.5,4.118,208.8],[5000,12500,4.5,700,2405.2,2.862,152.9],[3000,20000,5.5,458,2905.4,4.621,131.9],[7200,24000,6,388,1728.1,.758,73],[4200,12000,6.5,726,2622.3,3.7,207.2]]){
    const o=furnace(a,Q,r);near(o.T0,t0,.7,"air near the flame");near(o.T,t,1.6,"flame");near(100*o.no,no,.01,"NO in the flame");near(o.g,g,.006*g,`grams a minute at ${a}, ${Q}, ${r}`)}
});

test("the electric arc: Birkeland's own furnace and his own sum of 1906",()=>{
  // measured: 300 kW and 12,500 litres of air a minute gave 179 g of NO a minute, 1.07% in the gas; about a quarter of the air went through the flame
  let a=5,b=7;for(let i=0;i<30;i++){const m=(a+b)/2;furnace(REAL.flame*REAL.air,REAL.air,m).g<REAL.g?a=m:b=m}const o=furnace(REAL.flame*REAL.air,REAL.air,a);near(o.g,179,.01,"grams a minute");near(o.share,REAL.no,2e-4,"NO in the gas that leaves");assert.ok(10**a>2e6&&10**a<2.4e6,`the words name about 2 million degrees a second: ${10**a}`);assert.ok(WORDS.arc.mind.includes("2 million degrees a second"));near(o.T0,REAL.out,.01,"his gas left with 700 °C");
  // his table: °C, grams a minute, volume per cent
  for(const[t,g,v]of TABLE06){const x=old(t);near(x[0],g,.06*g,`grams at ${t} °C`);near(x[1],v,.45,`per cent at ${t} °C`)}
  // with the loose atoms the hottest flame is no longer the best: at 5,200 °C he expected 333 grams
  const I=ideal(REAL.air),top=I.reduce((p,q)=>q[1]>p[1]?q:p);assert.ok(top[0]>2600&&top[0]<2850&&top[1]<220,String(top));assert.ok(I.find(q=>q[0]>=5200)[1]<30);
});

test("the electric arc: nobody beats the best of the search, and slow cooling burns the NO back",()=>{
  near(BESTA,211.5,.1,"grams a minute");for(let i=0;i<=20;i++)for(let j=0;j<=8;j++)for(let k=0;k<=8;k++){const g=furnace(1200+i*315,12000+j*1500,4.5+k*.3125).g;assert.ok(g>0&&g<=BESTA*1.0005,`${i} ${j} ${k}: ${g}`)}
  for(const[a,Q]of[[3900,12000],[4000,16000],[6000,24000]]){let was=0;for(let r=4.5;r<=7.001;r+=.25){const o=furnace(a,Q,r);assert.ok(o.g>=was-1e-6&&o.g<=o.first*1.02,`${a} ${Q} ${r}`);was=o.g}}
  assert.ok(air(24000)<air(12500)&&air(12500)<air(12000));assert.ok(furnace(TOPA.a,TOPA.q,TOPA.r).mj<3.1,"megajoules for a mole of nitrogen, no worse than the old furnaces took");
  // the stars: as much as his model with half of the search left, as he measured, and nearly the best
  const S=arcX.start(),at=(a,q,r)=>{Object.assign(S,{a,q,r});arcX.step(S,.1);arcX.note(S);return starsOf("arc",S.top)};assert.equal(at(1500,20000,5),0);assert.equal(at(3125,12500,6),1);assert.equal(at(3750,12500,6.5),2);assert.equal(at(3900,12000,7),3);assert.equal(at(1500,20000,5),3,"a bad try takes no star away");
});

test("the silent discharge: the energy of a cycle is the area of the figure, by the corners, by the equation of Manley and by a walk round it",()=>{
  for(const[v,d,p]of[[4000,.4,1.2],[2000,.2,1],[4780,.5,2],[5000,.6,1.8]]){const o=tube(v,d,p),C=corners(o,v);let A=0,W=0,q=point(o,v,0);for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4];A+=(a[0]*b[1]-b[0]*a[1])/2}
    const n=60000;for(let i=1;i<=n;i++){const s=point(o,v,2*Math.PI*i/n);W+=(s[0]+q[0])/2*(s[1]-q[1]);q=s}
    // P = 4 f (Cd - Ccell) Vmin (V0 - Vmin), equation of Manley as printed by Brandenburg and others 2023
    const M=4*(o.cd-o.cell)*o.min*(v-o.min);near(Math.abs(A),M,1e-9*M,"area");near(Math.abs(W),M,3e-4*M,"walk");near(o.kw*1000/TUBE.f,M,1e-9*M,"kilowatts over cycles a second");assert.ok(o.min*o.cell<=o.q)}
  const o=tube(1000,.2,1);assert.ok(!o.on&&o.kw===0&&o.g===0&&corners(o,1000).length===2&&point(o,1000,1)[2]===false,"below the voltage that lights the gap there is a line and no ozone");
});

test("the silent discharge: the measured points of the two laboratories come back, and nobody gets more ozone from a kilowatt hour than they did",()=>{
  // Zhou and others 2016: 0.3 mm at 1 bar, 145 Td, 1,046 V across the gap, 162 g/kWh; 0.1 mm: 109. Huang and others 2016: 166 at 0.5 mm and 1 bar, 217 at 2 bar
  const o=tube(1900,.3,1);near(o.E,145,.6,"townsend");near(o.U,1046,28,"volt across the gap (their gas had 29 °C, here it is a little colder and denser)");near(o.y,162,.5,"g/kWh");near(tube(2300,.1,1).y,109,.5,"g/kWh");near(tube(2500,.5,1).y,166,.7,"g/kWh");near(tube(4500,.5,2).y,217,.5,"g/kWh");
  for(const[x,E]of FIELD)assert.equal(lin(FIELD,x),E);assert.equal(BESTS,217);let best=0,n=0,three=0;
  for(let v=500;v<=5000;v+=60)for(let d=.1;d<=.601;d+=.02)for(let p=1;p<=2.001;p+=.1){const q=tube(v,d,p);n++;if(q.on){assert.ok(q.y<=217.01&&q.y>30&&q.T<120&&q.T>=20&&q.U<v,`${v} ${d} ${p}`);assert.ok(q.y<q.lim*.65,"far below the limit of the electrons");if(q.g>=TUBE.want){best=Math.max(best,q.y);if(q.y/BESTS>=silentX.stars[2])three++}}}
  assert.ok(best>214&&three>0&&three<.01*n,`${best} ${three} of ${n}`);
  // a tube of the size that is built, with voltages under 5 kilovolt, gap 0.5 to 1 mm and a few hundred watts (Kogelschatz and others 1999)
  near(tube(TOPS.v,TOPS.d,TOPS.p).kw,.159,.002,"kilowatts");assert.ok(TUBE.top===5000&&YIELD.length===4);
});

test("the silent discharge: the electrons. As many are caught as made at the field that was measured, and half of the limit is reached",()=>{
  // Huang 2016 (thesis) names 400 g/kWh as the limit at 100 Td, from the calculation of Eliasson
  near(limit(100),379,1,"g/kWh");assert.ok(Math.abs(limit(100)/400-1)<.06);near(lin(ELECTRONS,126,3),1,.02,"made over caught at 126 Td, the field in the wide gap");
  near(kelvin(lin(ELECTRONS,126)),37400,100,"kelvin");assert.ok(ELECTRONS.every((q,i,a)=>!i||q[0]>a[i-1][0]&&q[1]>a[i-1][1]&&q[3]>a[i-1][3]));assert.ok(217/limit(126)>.55&&217/limit(126)<.58);
  // the glass: capacitance of a plate, and the time the picture is slowed down
  const o=tube(3000,.3,1);near(o.cd,8.8541878128e-12*4.6/1e-3*Math.PI*.05,1e-15,"farad");near(2*Math.PI/2.4*TUBE.f,13000,200,"times slower");assert.ok(WORDS.silent.mind.includes("13,000 times"));
});

test("a star in a ring: how fast deuterium and tritium burn, as the open program cfspopcon gives it",()=>{
  // cfspopcon 9.0.2, Bosch and Hale 1992: cm3 a second at keV
  for(const[T,s]of[[2,2.9774e-19],[5,1.3658e-17],[8,6.2224e-17],[10,1.1362e-16],[15,2.7399e-16],[20,4.3302e-16],[30,6.6808e-16],[50,8.6491e-16]])near(burn(T)*1e6/s,1,1e-4,`${T} keV`);
  near(fusion(.5,9)*4,fusion(1,9),1e-9*fusion(1,9),"twice as dense burns four times as fast");
});

test("a star in a ring: at the design point of ITER every term is that of its table",()=>{
  // Plant Description Document, chapter 4, table 4.3.1-1: fusion 400 MW, energy 320 MJ, brems 21, cyclotron 8, line 18 MW, loss 87 MW, threshold 48 MW, 3.7 s, beta N 1.8, 85% of the limit of the density
  const{n,T}=POINT,W=energy(n,T);near(fusion(n,T),POINT.fusion,2,"MW of fusion");near(W,320,2,"MJ");near(light(n,T),21+8+18/3,1e-9,"MW of light");near(ohm(T),1,1e-9,"MW of the current");near(door(n),POINT.LH,1e-9,"MW of the threshold");
  near(W/hold(n,W,1),POINT.loss,1.2,"MW that leave the ring");near(fusion(n,T)/5+ohm(T)+POINT.heat-light(n,T),POINT.loss,1,"MW: the balance closes");near(press(n,T),POINT.beta,.19,"beta N");near(n/FULL,POINT.share,.005,"share of the limit of Greenwald");near(FULL,15/(Math.PI*4),1e-9,"limit of Greenwald");
  // the laws themselves, with the numbers of the ring: IPB98(y,2) and the threshold, as they are printed
  const P=87,tau=.0562*RING.I**.93*RING.B**.15*(10*n)**.41*P**-.69*RING.R**1.97*1.7**.78*(RING.a/RING.R)**.58*RING.M**.19,LH=2.84/RING.M*RING.B**.82*n**.58*RING.R*RING.a**.81;near(tau,3.7,.12,"seconds");near(LH,48,1,"MW");
  assert.ok(hold(n,W,0)<.62*hold(n,W,1),"in the poor mode the heat runs out about twice as fast");
});

test("a star in a ring: the design is a place where the plasma stays, and beyond the limits it goes out",()=>{
  const s=cold();for(let i=0;i<4000;i++)move(s,s.t<20?73:40,Math.min(.85,.3+s.t/20),.05);const F=s.F,G=s.F/40;near(F,404,4,"MW after 200 seconds");near(G,10.1,.15,"times the heating");for(let i=0;i<2000;i++)move(s,40,.85,.05);near(s.F,F,.5,"it stays there");assert.equal(s.dead,"");
  const wet=cold();for(let i=0;i<3000&&!wet.dead;i++)move(wet,73,1.1,.05);assert.equal(wet.dead,"fuel");
  // the other limit, beta N = 3, is far away in this ring: 73 MW, the most that the lever gives, reach 2.1; 600 MW would reach it
  const most=cold();let top=0;for(let i=0;i<8000;i++){move(most,LIMIT.top,Math.min(.99,.3+most.t/20),.05);top=Math.max(top,most.beta)}near(top,2.11,.03,"beta N");assert.equal(most.dead,"");const hot=cold();for(let i=0;i<9000&&!hot.dead;i++)move(hot,600,Math.min(.95,.3+hot.t/20),.05);assert.equal(hot.dead,"heat");
  // on the edge of the island a steady plasma gives ten times its heating
  for(const[T,n]of field(10).filter((_,i)=>i%9===0)){const loss=energy(n,T)/hold(n,energy(n,T),1),P=loss+light(n,T)-ohm(T)-fusion(n,T)/5;assert.ok(P>0&&fusion(n,T)/P>=9.99,`${T} keV`)}
});

test("a star in a ring: a hand that knows the equations wins ten times its heating in spite of the flakes, a hand that sleeps does not",()=>{
  const go=(hand,k)=>{const S=starX.start();S.pulse=k;starX.go(S);for(let i=0;S.run&&i<9000;i++){hand(S);starX.step(S,1/60)}return S};
  for(let k=1;k<=3;k++){const S=go(pilot,k);assert.equal(S.done,1);assert.ok(S.G>=10&&S.G<TOPG,String(S.G));assert.equal(starsOf("star",S.top),3)}
  const quiet=P=>go(S=>{S.fuel=S.m.t<3?.8:.95;S.heat=S.m.t<14?73:P},1);assert.equal(starsOf("star",quiet(40).top),1);assert.equal(starsOf("star",quiet(50).top),2);
  const S=go(S=>{S.fuel=1.1;S.heat=73},1);assert.equal(S.done,-1);assert.equal(S.why,"fuel");assert.equal(starsOf("star",S.top),0);assert.match(starX.hint(S),/Greenwald/);starX.go(S);assert.ok(S.run&&!S.done&&S.m.t===0,"the next pulse begins cold");
  assert.equal(S.flakes.length,LIMIT.flakes);assert.ok(S.flakes.every((q,i,a)=>q>60&&q<LIMIT.len-20&&(!i||q-a[i-1]>50)));
});

test("the words of the three experiments name the numbers of their programs",()=>{
  assert.match(WORDS.arc.real,/300 kilowatts and 12,500 litres of air a minute gave 179 grams/);assert.match(WORDS.silent.ask,/30 grams/);assert.match(WORDS.silent.why,/37,000 °C/);assert.match(WORDS.star.mind,/40 MW of heating, 85% of the fuel limit/);
  for(const id of["arc","silent","star"])assert.ok(WORDS[id].src.length>=5&&/model|here|game/.test(WORDS[id].mind),id);
});
