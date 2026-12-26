// Four more experiments of the laboratory: the wind farm at sea, the plasma torch, the solar cell with two layers, the first Danish reactor. Their equations against open programs and printed values, and each one played by a program.
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {farm,year,flow,shade,overlap,power,thrust,near as place,free,inside,START,BEST,FIELD,WRECK,NEAR,LOST,ROSE} from "../assets/js/game/lab/e-farm.js";
import {torchX,torch,balance,heat,cool,energy,TOPS,FLOW,SPLIT} from "../assets/js/game/lab/e-torch.js";
import {sun,cell,light,SUN,current,TOP1,TOP2,SILICON,LIMITS} from "../assets/js/game/lab/e-sun.js";
import {pile,growth,burn,pilot,worth,race,PAR,AIM,LATE,LEVEL} from "../assets/js/game/lab/e-pile.js";
import {X,starsOf} from "../assets/js/game/lab/bench.js";
import {WORDS} from "../assets/js/game/lab/words.js";
const near=(a,b,tol,what)=>assert.ok(Math.abs(a-b)<=tol,`${what}: ${a} instead of ${b}`),sum=a=>a.reduce((x,y)=>x+y,0);

test("wakes: the wind at each rotor and the yield of a year are those of PyWake, the open program of DTU",()=>{
  // PyWake 2.6.20: NOJ, k = 0.04, V80 turbines, the winds of Horns Rev, steps of 5 degrees and 1 m/s
  const grid=[-600,0,600].flatMap(y=>[-600,0,600].map(x=>[x,y])),odd=[[-500,-600],[-120,-350],[330,-560],[600,-200],[-420,60],[80,150],[480,260],[-600,600],[250,590]];
  for(const[Q,net,share]of[[grid,80.263,.95889],[odd,79.179,.94594]]){const y=year(Q);near(y.net,net,.002,"GWh in a year");near(y.share,share,2e-5,"share of free turbines");near(y.free,83.704,.002,"GWh of free turbines")}
  const U=(deg,u,want)=>flow(odd,deg,u).forEach((v,i)=>near(v,want[i],2e-4,`wind at turbine ${i+1}, from ${deg}`));U(270,8,[8,8,6.7391,8,8,7.8864,8,8,6.6921]);U(235,10,[10,7.4243,10,10,10,10,10,10,8.6949]);
  near(sum(ROSE.f),100,.02,"all winds together");assert.ok(power(2.9)===0&&power(25.1)===0&&power(15)===1997&&thrust(9)>.8);
});

test("wakes: nobody gets more wind than there is, a wake fades with the distance, and the wind from the other side gives the same",()=>{
  const at=d=>flow([[0,0],[d,0]],270,9)[1];let was=0;for(const d of[200,400,800,1600,5000]){const v=at(d);assert.ok(v>was&&v<9,`${d} m: ${v}`);was=v}near(at(1000),9*(1-(1-Math.sqrt(1-thrust(9)))*.25),1e-9,"one kilometre behind a rotor of 80 m the wake is twice as wide");
  assert.equal(overlap(40,200),0);assert.equal(overlap(80,0),1);assert.ok(overlap(60,60)>.4&&overlap(60,60)<.6);for(let a=0;a<360;a+=15){const U=flow(START,a,9);assert.ok(U.every(v=>v>3&&v<=9));assert.equal(shade(START,a).O.length,9);near(sum(U),sum(flow(START.map(q=>[-q[0],-q[1]]),a+180,9)),1e-9,"turned by half a circle")}
});

test("wind farm: start and best places are allowed, hands can only put a turbine where one may stand, small steps from the best bring nothing",()=>{
  for(const Q of[START,BEST])Q.forEach((_,i)=>assert.ok(free(Q,i),JSON.stringify(Q[i])));near(LOST[0],.0927,2e-4,"lost at the start");near(LOST[1],.0443,2e-4,"lost at the best places");
  let q=7;const rnd=()=>(q=(q*16807)%2147483647)/2147483647,S=farm.start();farm.step(S,.01);for(let n=0;n<160;n++){const i=Math.floor(rnd()*9);farm.move(S,i,[2000*rnd()-1000,2000*rnd()-1000]);assert.ok(S.Q.every((_,j)=>free(S.Q,j)),JSON.stringify(S.Q))}
  assert.ok(!inside([900,0])&&inside([0,0])&&!free(START,0,WRECK.slice(0,2))&&Math.hypot(...place(START,4,WRECK.slice(0,2)).map((v,k)=>v-WRECK[k]))>=WRECK[2]-1&&FIELD.length===5&&NEAR===320);
  const top=year(BEST).share;for(let i=0;i<9;i++)for(let k=0;k<8;k++)for(const h of[12,40]){const p=[BEST[i][0]+h*Math.cos(k*Math.PI/4),BEST[i][1]+h*Math.sin(k*Math.PI/4)];if(free(BEST,i,p))assert.ok(year(BEST.map((o,j)=>j===i?p:o)).share<=top+2e-4,`turbine ${i+1}`)}
  // the stars: rows at the edge bring two of them, the best places three
  const T=farm.start(),edge=[[-590,-540],[-190,-590],[230,-630],[470,-360],[620,-60],[580,380],[400,625],[-20,630],[-430,630]];farm.step(T,.1);farm.note(T);assert.equal(starsOf("farm",T.top),0);T.Q=edge;farm.step(T,.1);farm.note(T);assert.ok(starsOf("farm",T.top)>=1,String(T.top));T.Q=BEST.map(p=>p.slice());farm.step(T,.1);farm.note(T);assert.equal(starsOf("farm",T.top),3);assert.equal(T.pts.length,3);
});

test("torch: balance and heat of the hot gas are those of Cantera with the NASA coefficients",()=>{
  for(const[T,co,eV]of[[2800,.305,2.38],[3000,.456,3.02],[3600,.845,5.36],[4800,.995,8.06]]){const n=balance(T);near(n[1],co,.004,`CO at ${T} K`);near((heat(n,T)-heat([1,0,0,0,0],300))/96485.332,eV,.02,`eV for a molecule at ${T} K`);near(n[0]+n[1]+n[4],1,1e-9,"carbon");near(2*n[0]+n[1]+n[2]+2*n[3],2,1e-6,"oxygen")}
  // the heat of the reaction itself: 2.93 eV for CO2 -> CO + 1/2 O2 at room temperature
  near((heat([0,1,0,.5,0],298.15)-heat([1,0,0,0,0],298.15))/96485.332,SPLIT,.01,"eV of the reaction");near(energy(1),14/FLOW,1e-12,"eV of a kilowatt");
});

test("torch: what is left after the cooling agrees with Cantera and GRI-Mech 3.0; fast cooling and cold gas help, more heat does not",()=>{
  const kW=T=>(heat(balance(T),T)-heat([1,0,0,0,0],300))/96485.332*FLOW/14;
  for(const[T,m,rate,eff]of[[3000,0,1e5,.171],[3000,1,1e5,.388],[3000,0,1e7,.395],[3000,1,1e7,.418],[3100,1,1e7,.427],[3200,0,1e6,.309],[3600,.5,1e5,.194]])near(torch(kW(T),Math.log10(rate),m).eff,eff,.006,`${T} K, ${m} cold gas, ${rate} K/s`);
  const e=(p,r,m)=>torch(p,r,m).eff,b=e(TOPS.p,TOPS.r,TOPS.m);near(b,.4257,.001,"the best of this bench");assert.ok(e(2.5,5,0)<e(2.5,6,0)&&e(2.5,6,0)<e(2.5,7,0)&&e(2.5,5,0)<e(2.5,5,1)&&e(4.5,7,1)<b&&e(1.4,7,1)<b);
  // no setting of the three knobs beats it, and no gas is made from nothing
  for(let p=.8;p<=6;p+=.4)for(let r=4;r<=7;r+=.5)for(const m of[0,.3,.6,1]){const o=torch(p,r,m);assert.ok(o.eff<=b+2e-4&&o.co<=1+m&&o.share<=o.first+.35&&o.T<=6000,`${p} ${r} ${m}: ${o.eff}`)}
  const q=cool(balance(3300),3300,1e6);near(q.n[0]+q.n[1]+q.n[4],1,1e-4,"carbon stays the same on the way down");
  const S=torchX.start(),n=[];torchX.step(S,.1);for(const[p,r,m]of[[4.4,4.6,0],[2.5,5.8,0],[2.4,6,.7],[2.5,7,1]]){Object.assign(S,{p,r,m});torchX.step(S,.1);torchX.note(S);n.push(starsOf("torch",S.top))}assert.deepEqual(n,[0,1,2,3]);
});

test("solar cell: the light is the reference spectrum, one layer ends at a third, two layers near 45 percent, as printed",()=>{
  let E=0;for(let nm=280.5;nm<4000;nm++)E+=light(nm);near(E,1000,3,"W on a square metre");near(SUN,1000,3,"the same from the table");
  // Polman et al. 2016: 33.7% at 1.34 eV; Futscher and Ehrler 2016: silicon 33.5%, with the best layer on top (1.73 eV) 45.1%
  near(cell(1.34).share,.3375,.002,"one layer");near(cell(SILICON).share,.335,.002,"silicon");near(cell(SILICON,1.73).share,.451,.002,"the best layer on silicon");let top=[0],one=[0];for(let a=.5;a<2.4;a+=.02){const s=cell(a).share;if(s>one[0])one=[s,a];for(let b=a+.1;b<2.8;b+=.02){const t=cell(a,b).share;if(t>top[0])top=[t,a,b]}}
  near(one[1],TOP1,.031,"gap of the best single layer");assert.ok(top[0]<=LIMITS[1]+2e-4,String(top));near(top[1],TOP2[0],.031,"lower gap of the best pair");near(top[2],TOP2[1],.031,"upper gap");assert.ok(LIMITS[1]>.449&&LIMITS[1]<.47&&current(.5)>current(1)&&current(1)>current(2));
  const o=cell(.96,1.63);near(o.j[0],o.j[1],.05*o.j[0],"both layers of the best pair get the same current");assert.ok(o.V<.96+1.63&&o.V>1.6);
});

test("solar cell: one layer brings two stars at most, two layers three; an upper layer that takes all the light is not written down",()=>{
  const S=sun.start(),n=[];sun.step(S,.1);sun.note(S);n.push(starsOf("sun",S.top));for(const[a,b]of[[1.12,0],[1.34,0],[1.12,1.73],[.96,1.63]]){Object.assign(S,{a,two:b>0});if(b)S.b=b;sun.step(S,.1);assert.equal(sun.ready(S),"");sun.note(S);n.push(starsOf("sun",S.top))}
  assert.deepEqual(n.slice(1,3),[2,2].map((x,i)=>i?2:n[1]));assert.equal(n[2],2);assert.equal(n[4],3);assert.ok(n[3]>=2);S.b=.8;sun.step(S,.1);assert.notEqual(sun.ready(S),"");S.two=false;S.a=2.3;S.b=.9;S.two=true;sun.turn(S,"two");assert.ok(S.b>S.a,"a new upper layer lets light through");
});

test("reactor: the power grows as the inhour equation says, and faster than any late neutron from one dollar on",()=>{
  near(sum(LATE.a),1,1e-9,"shares of the six groups");for(const[r,T]of[[.1,98.6],[.2,36.9],[.3,18.2],[.4,10],[.5,5.76],[.6,3.35]])near(1/growth(r),T,.02*T,`period at ${r} dollars`);assert.ok(growth(.99)<growth(1)&&growth(1.2)>20&&growth(-.5)<0&&growth(-.5)>-LATE.l[0]);
  // so little power that nothing gets warm, pulled to 0.3 dollars: after the first jump it settles on that growth
  const S={n:1e-9,c:LATE.l.map(()=>1e-9),T:0,V:0};burn(S,1,.3);const jump=S.n/1e-9;assert.ok(jump>1.35&&jump<1.7,`the first jump: ${jump}`);burn(S,200,.3);const a=S.n;burn(S,10,.3);near(Math.log(S.n/a)/10,growth(.3),2e-4,"growth after the first jump");
  // it steers itself: with the rod held a little above balance the warm pot stops growing
  const W=pile.start();W.run=false;burn(W,3000,worth(LEVEL)+.05);const n1=W.n;burn(W,300,worth(LEVEL)+.05);near(W.n/n1,1,.01,"the power stands still");assert.ok(W.T>0&&W.n>20);
});

test("reactor: the careful hand holds two kilowatts, a hand like yours gets there too, and a rod torn out drops the safety rods",()=>{
  const play=(hand,x=pile)=>{const S=x.start();x.go(S);let g=0;while(S.run&&g++<9000){S.lever=hand(S);x.step(S,1/60)}return S},P=play(pilot);assert.equal(P.done,1);assert.ok(Math.abs(P.time-PAR)<.5&&starsOf("pile",P.top)===3,String(P.time));
  // pulls the rod out to a mark, then looks at the two meters twice a second and moves the rod by one to three hundredths
  const hand=(out,bold)=>{let l=0,z=out;return S=>{if(S.t<l)return z;l=S.t+.5;const w=Math.max(-.08,Math.min(bold,.3*Math.log(AIM.to/S.n))),e=w-S.w;if(S.t>4&&Math.abs(e)>.015)z=Math.max(.5,Math.min(.95,z+Math.sign(e)*(Math.abs(e)>.06?.03:.01)));return z}};
  const r=[[.8,.1],[.92,.1],[.84,.2]].map(a=>play(hand(...a)));for(const S of r)assert.equal(S.done,1,`${S.why} ${S.t}`);assert.deepEqual(r.map(S=>starsOf("pile",S.top)),[2,2,3],r.map(S=>S.time).join());
  const T=play(()=>1);assert.ok(T.done===-1&&T.why==="period"&&T.t<12);for(let i=0;i<600;i++)pile.step(T,1/60);assert.ok(T.n<1e3&&T.n<.6*AIM.top,"the safety rods end it");const Z=play(S=>S.z);assert.equal(Z.done,-2,"who does nothing runs out of time");
  assert.ok(race().length>100);const D=play(pilot);assert.equal(pile.dial(D),"✓");assert.match(pile.far(D),/^2 kilowatts, held after \d+ seconds\./);assert.equal(pile.far(Z),"");
});

test("the window finds what the new experiments need, and their texts say what they are",()=>{
  const js=readFileSync(new URL("../assets/js/game/lab/lab.js",import.meta.url),"utf8");for(const id of["farm","torch","sun","pile"]){assert.ok(X[id]&&WORDS[id].src.length>=4&&WORDS[id].mind.includes("choices of the game")||id==="sun",id);assert.ok(existsSync(new URL(`../assets/js/game/lab/m-${id}.js`,import.meta.url)),id);const k=js.split(id+":").length;assert.ok(k>=3,`${id}: table and caption`)}
  assert.ok(typeof farm.move==="function"&&farm.take.length>40&&existsSync(new URL("../assets/js/game/lab/plan.js",import.meta.url)));assert.match(WORDS.torch.mind,/not one of the reactors shown on this website/);for(const k of X.pile.knobs)assert.ok(k.val(pile.start()).endsWith("%"));
  assert.equal(sun.knobs[2].off(sun.start()),true);for(const id of["grid","cells","pile"])assert.ok(X[id].busy&&X[id].dial(X[id].start()).length>0,id);
});
