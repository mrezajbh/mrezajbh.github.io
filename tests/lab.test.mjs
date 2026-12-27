// The laboratory of the game: the equations against printed values and laws of nature, the first six experiments played by a program, the texts and their sources, the calls in the game by the clock.
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync,statSync} from "node:fs";
import * as P from "../assets/js/game/lab/physics.js";
import {X,ORDER,ROUNDS,LONG,WEEKBEST,HABER,made,starsOf} from "../assets/js/game/lab/bench.js";
import {WORDS} from "../assets/js/game/lab/words.js";
import {CALLS,YEARS,SHARE,createCalls} from "../assets/js/game/lab/calls.js";
const near=(a,b,tol,what)=>assert.ok(Math.abs(a-b)<=tol,`${what}: ${a} instead of ${b}`),run=(x,S,seconds,dt=1/60)=>{for(let i=0;i<seconds/dt;i++)x.step(S,dt)};
const root=new URL("../",import.meta.url),read=p=>readFileSync(new URL(p,root),"utf8");

test("water wheel: water from below gives half of its power at best, at half its speed (Borda), and no wheel gives more than all",()=>{
  const u=P.wheelBest(0),o=P.wheelBest(2);near(u.share,.5,.002,"best share of the wheel in the stream");near(u.u/u.v,.5,.01,"its speed over that of the water");near(u.v,Math.sqrt(2*P.G0*P.WHEEL.H),1e-9,"speed of the water after the fall");
  assert.ok(o.share>.85&&o.share<1);for(const k of[0,1,2])for(let x=0;x<4;x+=.05){const w=P.wheel(k,x);assert.ok(w.F*x<=w.all+1e-9&&w.share<=1)}
  // John Smeaton's model of 1759 (the same size) stayed below what the equations allow, and water from above gave about twice as much as water from below
  const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,un=mean(P.SMEATON.under.map(x=>x[1])),ov=mean(P.SMEATON.over);assert.ok(un<u.share&&un>.28&&ov<o.share&&ov>.63&&ov/un>1.8,`${un} ${ov}`);
});

test("steam engine: always below Carnot, better with pressure, early valve and condenser; the table of steam is that of IAPWS-IF97",()=>{
  const at=p=>P.STEAM.find(x=>x[0]===p);near(at(1.01325)[1],99.97,.02,"boiling point at one atmosphere");near(at(1.01325)[2],1.673,.002,"volume of the steam, m3/kg");near(at(1.01325)[3],2675.5,.5,"its enthalpy, kJ/kg");
  for(let i=1;i<P.STEAM.length;i++)assert.ok(P.STEAM[i][0]>P.STEAM[i-1][0]&&P.STEAM[i][1]>P.STEAM[i-1][1]&&P.STEAM[i][2]<P.STEAM[i-1][2]);
  for(const p of[2,4,6,8])for(const c of[.1,.3,.6,1])for(const cold of[false,true]){const e=P.engine(p,c,cold);assert.ok(e.share<e.carnot,`${p} ${c} ${cold}: ${e.share} above ${e.carnot}`)}
  assert.ok(P.engine(8,.3,true).share>P.engine(8,.3,false).share&&P.engine(8,.3,true).share>P.engine(8,1,true).share&&P.engine(8,.2,true).share>P.engine(5,.2,true).share);
  const b=P.engineBest();near(b.power,P.ENGINE.need,.2,"the best engine makes just what the mill needs");assert.ok(b.share>.18&&b.share<.21,String(b.share));
});

test("grid: the frequency begins to fall by f0 times the missing share over 2H (swing equation)",()=>{
  for(const H of[1.5,3,5]){const s={f:50,pm:.7,lever:.7};P.swing(s,1e-4,H,.8);near((s.f-50)/1e-4,-50*.1/(2*H),.02,`first slope with H = ${H} s`)}
});

test("rotor: the map of the 22 MW turbine stays below Betz and has its top where it was computed",()=>{
  near(P.BETZ,.5926,1e-4,"Betz");let top=[0];for(let l=1;l<=16;l+=.1)for(let b=-6;b<=20;b+=.2){const c=P.cp(l,b);assert.ok(c<P.BETZ);if(c>top[0])top=[c,l,b]}near(top[0],P.CP.max,.004,"top of the map");near(top[1],P.CP.at[0],.4,"its speed");near(top[2],P.CP.at[1],.8,"its turn of the blades");
});

test("electrolysis: voltage, purity limit and energy of a kilogram",()=>{
  near(P.Urev(25),1.229,.002,"reversible voltage at 25 °C");near(P.KWH_V,26.59,.01,"kWh for a kilogram and a volt (two electrons for a molecule, Faraday)");let was=9;for(const i of[250,500,1000,2000]){const U=P.Ucell(i),y=P.faraday(i),e=P.KWH_V*U/y;assert.ok(U>1.23&&U<2.2&&y>0&&y<1);if(i===2000)assert.ok(e<55&&e>was-20);was=e}
  // less load for each stack is cheaper until too much gas creeps through
  const e=l=>1/P.kgPerKWh(l);assert.ok(e(.4)<e(1)&&e(.05)>e(.4));for(const l of[.2,.4,.7,1])assert.ok(e(l)>39.4&&e(l)<56,`${l}: ${e(l)}`);
});

test("ammonia: no bed passes the balance, heat and pressure move it as Le Chatelier says, and the published reactor comes out within 6 percent",()=>{
  const K=273.15;assert.ok(P.balance(400+K)>P.balance(450+K)&&P.balance(450+K)>P.balance(500+K)&&P.balance(450+K,250)>P.balance(450+K,150));
  for(const T of[[375,375,375],[446,432,408],[430,415,400]]){const o=P.loop(T.map(t=>t+K));for(const l of o.lines)for(const[t,y]of l)assert.ok(y<=P.balance(t)+2e-4,`${T}: ${y} at ${t} K`)}
  // Cheema and Krewer 2018: cold gas between the beds, 673 K at the entrances, 120 kg of ammonia an hour
  const M=P.molar(P.LOOP.feed),F=[321.70,485.53,662.54].map(m=>m/M);let z=0;for(let i=0;i<3;i++){z=i?z*F[i-1]/F[i]:0;z=P.bed({T:673,z},P.LOOP.beds[i],F[i],200).z}near(z*F[2]*P.LOOP.mass.nh3,120,7.2,"kg an hour");
  near(made(P.loop([673,673,673]).z)>0?1:0,1,0,"a loop makes something");assert.ok(HABER.y>.179&&HABER.y<.18&&P.loop(HABER.T).hot<=P.LOOP.tMax+1e-6);assert.ok(HABER.T[0]>HABER.T[1]&&HABER.T[1]>HABER.T[2],"each bed starts a little cooler than the one before");
});

test("every experiment starts without a star, and all three stars can be won",()=>{
  for(const id of ORDER){const x=X[id],S=x.start();x.step(S,.001);assert.equal(starsOf(id,S.top),0,id);assert.ok(x.stars.length===3&&x.stars[0]<x.stars[1]&&x.stars[1]<x.stars[2]&&x.stars[2]<=1,id)}
  const w=X.wheel,W=w.start(),b=[];for(const[k,l]of[[0,.44],[1,.28],[2,.335]]){W.k=k;W.load=l;w.turn(W,"k");run(w,W,8);assert.equal(w.ready(W),"",`wheel ${k}`);w.note(W);b.push(starsOf("wheel",W.top))}assert.deepEqual(b,[1,2,3]);
  const s=X.steam,E=s.start();s.step(E,.01);s.note(E);assert.equal(starsOf("steam",E.top),0);const e=[];for(const[p,c,k]of[[8,.3,false],[8,.25,true],[8,.145,true]]){Object.assign(E,{p,c,cold:k});s.step(E,.01);assert.equal(s.ready(E),"");s.note(E);e.push(starsOf("steam",E.top))}assert.deepEqual(e,[1,2,3]);
  const r=X.rotor,R=r.start();for(const[l,t]of[[6,2],[8,2],[9,1]]){R.l=l;R.b=t;r.step(R,.1);r.note(R)}assert.equal(starsOf("rotor",R.top),3);assert.equal(R.left,9);
  const h=X.haber,H=h.start();[H.T1,H.T2,H.T3]=HABER.T.map(t=>Math.floor(t-273.15));run(h,H,4);assert.equal(h.ready(H),"");h.note(H);assert.equal(starsOf("haber",H.top),3);H.T1=480;run(h,H,4);assert.notEqual(h.ready(H),"","too hot is not written down");
});

test("the grid can be held in all three rounds by somebody who follows the flags, and in none by somebody who does nothing",()=>{
  const g=X.grid;for(const clever of[false,true]){const S=g.start();for(let r=0;r<3;r++){g.go(S,r);while(S.run){if(clever)S.lever=Math.min(1,Math.max(.4,.7+ROUNDS[r].of.reduce((a,[t,d])=>a+d*(S.t>t-.15),0)+.05*(50-S.f)));g.step(S,1/60)}}assert.deepEqual(S.won,clever?[1,1,1]:[0,0,0]);assert.equal(starsOf("grid",S.top),clever?3:0)}
  for(const r of ROUNDS)for(const[t]of r.of)assert.ok(t>0&&t<LONG-1);
});

test("the week of wind: no fixed number of stacks gives two stars, a look ahead gives three, and nobody beats the best way",()=>{
  const c=X.cells,go=f=>{const S=c.start();S.n=f(0)||1;c.go(S);while(S.run){S.n=f(S.t);c.step(S,1/30)}return S.top},fixed=[];for(let n=1;n<=10;n++)fixed.push(go(()=>n));assert.ok(Math.max(...fixed)<X.cells.stars[1],String(Math.max(...fixed)));
  const look=(q,A)=>go(t=>Math.min(10,Math.floor(Math.min(...A.map(h=>P.windAt(t+h)))/q*10)));assert.ok(look(.235,[0,.5])>=X.cells.stars[2]);for(const q of[.21,.22,.25])for(const A of[[0],[0,.5],[0,.5,1]]){const x=look(q,A);assert.ok(x<1,`${q} ${A}: ${x}`)}
  near(WEEKBEST.kg/1000,118.4,.2,"tonnes of hydrogen on the best way");
  assert.equal(P.WEEK.length,56);assert.ok(P.WEEK.every(x=>x>=0&&x<=1000));
});

test("the texts: every experiment has its sources with links, nothing is missing in them, and no word that this game does not use",()=>{
  assert.deepEqual(Object.keys(WORDS).sort(),ORDER.slice().sort());
  for(const id of ORDER){const w=WORDS[id],x=X[id],S=x.start();x.step(S,.001);const T=[w.name,w.ask,w.why,w.real,w.mind,...w.law(S),x.hint(S),...x.reads(S).flat()].join(" ");assert.ok(!/undefined|NaN|\[object|jet fuel|kerosene|—/i.test(T),id+": "+T);assert.ok(w.src.length>=2,id);for(const[n,u]of w.src)assert.ok(/^https:\/\/\S+$/.test(u)&&n.length>5,id+" "+u);assert.ok(w.ask.length<=90,id)}
  const S=X.wheel.start();S.k=2;S.load=.335;run(X.wheel,S,8);X.wheel.note(S);assert.match(WORDS.wheel.law(S).join(" "),/You caught (89|90)%/);
});

test("the engineer calls when the machine arrives, once in a game and for ten years, and each star counts once",()=>{
  const TI={steam:0,power:3,wind:4,ammonia:8,electro:5},known=[];const L=(year,k=[])=>({year,S:{t:Math.floor((year-1850)/10)},y:(year-1850)%10,now:{last:{known:k.reduce((a,n)=>(a[TI[n]]=1,a),[])}}}),c=createCalls(TI);
  assert.equal(c.now(L(1850.5)),null);assert.equal(c.now(L(1851.5))[0],"wheel");assert.equal(c.now(L(1858,["steam"]))[0],"steam","the newest comes first");c.open("steam");assert.equal(c.now(L(1859,["steam"]))[0],"wheel");assert.equal(c.now(L(1860.5))[0],"silent","the glass tube of Siemens comes in the 1860s");c.open("silent");assert.equal(c.now(L(1851.6+YEARS)),null,"after ten years it no longer calls");
  assert.equal(c.now(L(1895,["steam","power","electro"]))[0],"grid");assert.equal(c.now(L(1985,["electro"]))?.[0]==="cells",false);const d=createCalls(TI,JSON.parse(JSON.stringify(c.save())));d.open("grid");assert.equal(d.now(L(1896,["steam","power"])),null,"what was open stays so in a saved game");
  assert.equal(c.won("wheel",1),1);assert.equal(c.won("wheel",3),2);assert.equal(c.won("wheel",2),0);assert.equal(createCalls(TI,c.save()).won("wheel",3),0);near(3*SHARE,1,1e-9,"three stars are one technology");assert.deepEqual(CALLS.map(x=>x[0]).sort(),ORDER.slice().sort());
});

test("everything that the laboratory shows is there: machines, pictures of the shelf, links from the game",()=>{
  for(const id of ORDER){assert.ok(existsSync(new URL(`assets/js/game/lab/m-${id}.js`,root)),id);for(const e of["avif","webp"]){const s=statSync(new URL(`assets/img/game/lab/${id}.${e}`,root)).size;assert.ok(s>3000&&s<40000,`${id}.${e}: ${s}`)}}
  assert.ok(existsSync(new URL("assets/css/lab.css",root)));const h=read("game.html");assert.ok(h.includes('data-do="lab"')&&h.includes('id="laboratory"'));
});
