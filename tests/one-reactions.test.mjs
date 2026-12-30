// One Denmark, level 2: the seven reactors of the contests (assets/js/game/one/reactors.js) and the maps that the page loads (react-data.js, written by tools/game/one-reactions.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,statSync} from "node:fs";
import * as M from "../assets/js/game/one/reactors.js";
import {MAPS,NEAR,count,parts} from "../tools/game/one-reactions.mjs";
import {RX} from "../assets/js/game/one/react-data.js";
import {IDS,ATOMS,even,right} from "../assets/js/game/one/race.js";

const near=(a,b,tol,name)=>assert.ok(Math.abs(a-b)<=tol,`${name}: ${a} instead of ${b} (allowed ${tol})`),share=(a,b,tol,name)=>near(a/b,1,tol,name);
const EL={N2:{N:2},O2:{O:2},NO:{N:1,O:1},N:{N:1},O:{O:1},N2O:{N:2,O:1},NO2:{N:1,O:2},CO2:{C:1,O:2},CO:{C:1,O:1},CH4:{C:1,H:4},H2O:{H:2,O:1},H2:{H:2},CH3OH:{C:1,H:4,O:1},NH3:{N:1,H:3}};
const atoms=n=>{const o={};for(const[k,x]of Object.entries(n))for(const e in EL[k])o[e]=(o[e]||0)+x*EL[k][e];return o};
const each=(id,f)=>RX[id].score.forEach((r,j)=>r.forEach((_,i)=>f(i,j)));

test("no atom gets lost: equations, flames, tubes and beds",()=>{
  for(const id of IDS)assert.ok(even(id,right(id)),`the equation of ${id}`);
  const list=(sp,n)=>Object.fromEntries(sp.map((k,i)=>[k,n[i]])),same=(a,b,tol,name)=>{for(const e in b)near(a[e]||0,b[e],tol,`${name}, ${e}`)};
  for(const[T,v]of[[2250,5],[2850,80],[3600,640]]){const a=M.arc(T,v),p=M.plasma(T,v);for(const k of["hot","end","eq"]){same(atoms(list(a.sp,a[k])),{N:1.58,O:.42},2e-6,`arc ${T} ${k}`);same(atoms(list(p.sp,p[k])),{C:1,O:2},2e-6,`plasma ${T} ${k}`)}}
  for(const[T,s]of[[700,1],[913,2.5],[1040,5]])same(atoms(Object.fromEntries(Object.entries(M.gas(T,s).n).filter(([k])=>EL[k]))),{C:1,H:4+2*s,O:s},1e-9,`gas ${T}`);
  const c=M.methanol(250,50),n={CO2:.25-c.a-c.b,H2:.75-3*c.a-c.b,CH3OH:c.a,H2O:c.a+c.b,CO:c.b};same(atoms(n),{C:.25,H:1.5,O:.5},1e-12,"methanol");
  const m=M.ammonia(450,200).mix;near((2*m.n2+m.nh3)/(2*m.h2+3*m.nh3),1/3,1e-12,"ammonia: one nitrogen for three hydrogen");
});

test("heat of the seven reactions from the data of the models",()=>{
  const q=(o,h)=>Object.entries(o).reduce((a,[k,n])=>a+n*h(k,M.AMB),0),D={arc:q({NO:2,N2:-1,O2:-1},M.Hf),plasma:q({CO:2,O2:1,CO2:-2},M.Hf),ammonia:q({NH3:2,N2:-1,H2:-3},M.H),gas:q({CO:1,H2:3,CH4:-1,H2O:-1},M.H),methanol:q({CH3OH:1,H2O:1,CO2:-1,H2:-3},M.H),water:2*M.LEAST_H2*3.6*M.M_H2,cell:-2*M.LEAST_H2*3.6*M.M_H2};
  for(const id of IDS)share(RX[id].heat,D[id],.012,id);                                   // the arc: 180.6 with the data of GRI-Mech 3.0, 182.5 with those of NASA TM-4513
  near(M.LEAST_CO,2.81,.01,"kWh for a kilogram of carbon monoxide, 283 kJ/mol");near(M.LEAST_H2,39.39,.02,"kWh in a kilogram of hydrogen");
});

test("water: heat, vapour and hydrogen in the oxygen",()=>{
  near(M.waterVapour(373.15),1.01325,.002,"water boils at 100 °C");assert.ok(M.lyeVapour(353.15)<.7*M.waterVapour(353.15),"lye holds its water back");
  for(const i of[200,1000,4000])for(const T of[20,60,90]){const r=M.water(i,T);assert.ok(r.got>=r.need-1e-9&&r.got>=r.power-1e-9&&r.need>=M.LEAST_H2,"never less than the energy of the hydrogen itself")}
  near(M.seep(500),2,1e-9,"Brauns and Turek 2020: 2 % at 0.05 A/cm2 and 1 bar");near(M.seep(250),4,1e-9,"half the current, twice the hydrogen");
  const l=RX.water.limit,x=RX.water.x.at;assert.ok(M.seep(x[l.safe])<=2&&M.seep(x[l.last])<M.SEEP.burns&&M.seep(x[l.last-1])>M.SEEP.burns,"the danger lies between 2 % and 4 %");
});

// Reference values: Cantera 3.2.0, reactions of gri30.yaml between the same gases, heat data of nasa_gas.yaml, constant pressure, temperature given, 3,000 steps of cooling (computed on 30 December 2026).
// °C, m/s, then mol for each mol that enters: hot (end of the flame), end (cold), balance; heat taken up in kJ/mol
const CT={arc:[[2250,5,.019795,.019643,.022943,79.66],[2700,80,.039363,.036158,.040871,107.67],[2850,320,.039705,.037948,.046421,120.47],[3000,160,.050572,.039386,.050964,135.68],[3450,80,.053094,.024354,.054025,187.05],[3600,640,.046023,.026977,.051224,207.83]],
  plasma:[[2550,10,.43898,.39038,.56217,279.2],[2850,40,.62989,.56993,.80661,377.01],[3000,80,.67511,.63203,.88482,413.42],[3150,10,.93421,.50241,.9351,598.06],[3300,160,.85518,.81166,.96465,531.9],[3600,640,.79541,.78912,.98958,551.7]]};
test("the two flames give the same as the open program Cantera",()=>{
  assert.deepEqual([M.FLAME.arc.hold,M.FLAME.arc.fall,M.FLAME.plasma.hold,M.FLAME.plasma.fall,M.FLAME.plasma.p],[.1,.1,.2,.05,.1],"the reference values belong to these flames");
  for(const[T,v,hot,end,eq,q]of CT.arc){const r=M.arc(T,v),w=`arc ${T} °C ${v} m/s`;share(r.hotNO,hot,.002,w+" hot");share(r.endNO,end,.002,w+" end");share(r.eqNO,eq,.002,w+" balance");share(r.q,q,.001,w+" heat")}
  for(const[T,v,hot,end,eq,q]of CT.plasma){const r=M.plasma(T,v),w=`plasma ${T} °C ${v} m/s`;share(r.hotCO,hot,.002,w+" hot");share(r.endCO,end,.002,w+" end");share(r.eqCO,eq,.002,w+" balance");share(r.q,q,.001,w+" heat")}
});

test("cell: the leak through the membrane, the balance of heat and the way back of the water contest",()=>{
  // eq. 53 of Gass et al. 2024 (arXiv 2410.13323): 1.8e-14 mol/(m s Pa) at 303.15 K and 18 kJ/mol; a membrane of 0.178 mm with 1 atm of hydrogen: 1.98 A/m2, and 2.75 times as much at 80 °C
  near(M.slip(30,1),2*96485.33212*1.8e-14*101325/1.78e-4,1e-9,"leak at 30 °C");near(M.slip(80,1)/M.slip(30,1),Math.exp(18000/8.314462618*(1/303.15-1/353.15)),1e-9,"leak at 80 °C against 30 °C");
  for(const i of[5,50,1000,14000])for(const T of[30,60,75,80]){const c=M.cell(i,T);assert.ok(c.got<=c.can&&c.got<=c.power+1e-12&&c.got<=c.hold+1e-12&&c.hold<M.LEAST_H2,`${i} A/m2, ${T} °C`);near(c.power,M.kWhV*c.V*i/(i+c.ix),1e-9,"power")}
  assert.ok(M.cell(5,60).ix/(5+M.cell(5,60).ix)>.3&&M.cell(1000,60).ix/1000<.005,"the leak counts only when the current is small");
  assert.ok(M.cell(50,50).got>M.cell(5,50).got&&M.cell(50,50).got>M.cell(5000,50).got*1.4,"not too little and not too much current");assert.ok(M.cell(50,80).hold<M.cell(50,80).power&&M.cell(50,70).hold>M.cell(50,70).power,"above 70 °C the air carries more heat away than the cell makes");
  const w=RX.water,c=RX.cell,back=c.got[c.best[1]][c.best[0]]/w.got[w.best[1]][w.best[0]];assert.ok(back>.45&&back<.62,`of the power that made the hydrogen the best cell gives back ${back}`);assert.equal(w.x.unit,c.x.unit);
});

test("published values: arc, ammonia, gas, methanol, cell, plasma",()=>{
  // Birkeland 1906 (Trans. Faraday Soc. 2, 98): 300 kW, 179 g of NO a minute: 59.8 kWh/kg N; Rouwenhorst et al. 2021: 2.4 to 3.1 MJ for a mol of nitrogen
  const a=RX.arc.got[RX.arc.best[1]][RX.arc.best[0]],mj=a*M.M_N*3.6/1000;assert.ok(mj>2.4&&mj<3.1,`best point of the arc: ${mj} MJ/mol`);share(a,300/(179*60/30.006*M.M_N/1000),.05,"best point and Birkeland's own furnace");
  // Bernthsen 1912 (J. Ind. Eng. Chem. 4, 760), table of Haber: % ammonia in the balance at 100 atm
  for(const[T,y]of[[500,10.8],[600,4.5],[700,2.1]])share(M.ammonia(T,101.325).can,y,.05,`ammonia at ${T} °C`);
  // Cheema and Krewer 2018: the time of contact; Bernthsen: 12,500 litres of gas an hour over a litre of iron
  const sv=22.414/M.NH3.tau;assert.ok(sv>12500&&sv<20000,`gas over the catalyst: ${sv}`);
  // Mullen et al. 2023 (Int. J. Greenhouse Gas Control 126, 103904), Table 13: 913 °C, 32 bar, 2.5 steam: 85 % of the methane
  share(M.gas(913,2.5).X,.85,.03,"methane that has reacted");
  // Prašnikar and Likozar 2022 (React. Chem. Eng.), Table 4: 240 °C, 50 bar, 6,000 volumes an hour, 338.7 g/h/L: 15.8 % of the CO2; the best copper catalysts of assets/data/co2-methanol.json reach 16 % at 250 °C and 50 bar
  const m=M.methanol(250,50);assert.ok(m.got>8&&m.got<16.5&&m.can>=m.got,`methanol ${m.got} %`);
  // Wei, Lipman et al. 2014 (LBNL-6772E, osti.gov/servlets/purl/1163271), Table 2.4: stations fed with hydrogen, 0.4 A/cm2, 0.65 V, 48 % of the energy (33.3 kWh/kg)
  const c=M.cell(4000,65);share(c.V,.65,.08,"voltage of a real design");share(c.got,.48*33.32,.05,"power back at a real design");
  // van de Steeg et al. 2021 (ACS Energy Lett. 6, 2876): heat alone gives at most about 52 % when nothing burns back
  const e=M.LEAST_CO/RX.plasma.got[RX.plasma.best[1]][RX.plasma.best[0]];assert.ok(e>.4&&e<.52,`plasma: ${e} of the energy ends in carbon monoxide`);
});

test("plasma: what nature allows depends on the heat, and nobody gets more",()=>{
  // van de Steeg et al. 2021 (ACS Energy Lett. 6, 2876): with every molecule of carbon monoxide kept, heat alone brings at most about 52 % of the energy into it; colder gas splits too little, hotter gas takes more heat than it needs
  const at=RX.plasma.x.at,part=at.map(T=>M.LEAST_CO/M.plasma(T,80).ideal),top=Math.max(...part),k=part.indexOf(top);assert.ok(top>.47&&top<.53,`at most ${top}`);assert.ok(k>0&&k<at.length-1&&part[0]<.25&&part.at(-1)<.45,part.map(x=>x.toFixed(2)).join(" "));
  part.forEach((x,i)=>assert.ok(!i||(i<=k?x>part[i-1]:x<part[i-1]),"one top"));each("plasma",(i,j)=>{const r=RX.plasma;assert.ok(r.goal==="most"?r.got[j][i]<=r.can[j][i]:r.got[j][i]>=r.can[j][i])});
});

test("chemistry: heat, pressure and steam push the balance the way they should",()=>{
  for(const[a,b]of[[400,450],[450,500]])assert.ok(M.ammonia(a,200).can>M.ammonia(b,200).can);assert.ok(M.ammonia(450,300).can>M.ammonia(450,200).can);
  assert.ok(M.gas(900,2.5).X>M.gas(800,2.5).X&&M.gas(850,3).X>M.gas(850,2).X);const p=M.SMR.p;M.SMR.p=10;const low=M.gas(850,2.5).X;M.SMR.p=p;assert.ok(low>M.gas(850,2.5).X,"pressure hurts here");
  assert.ok(M.methanol(220,50).can>M.methanol(260,50).can&&M.methanol(240,80).can>M.methanol(240,50).can&&M.methanol(280,50).co>M.methanol(240,50).co);
  assert.equal(Math.max(...[1,1.5,2,3,5].flatMap(s=>[600,700,800,900,1000].map(T=>M.gas(T,s).soot))),0,"no soot in the balance at 32 bar from one steam for each methane on");
  const slow=M.arc(3000,20),fast=M.arc(3000,320);assert.ok(fast.endNO/fast.hotNO>slow.endNO/slow.hotNO+.15,"fast cooling keeps the nitric oxide");
});

test("the maps: shape, best point inside, few points near the best, nobody beats nature",()=>{
  assert.deepEqual(Object.keys(RX).sort(),[...IDS].sort());assert.ok(statSync(new URL("../assets/js/game/one/react-data.js",import.meta.url)).size<=45000);
  for(const id of IDS){const r=RX[id],nx=r.x.at.length,ny=r.y.at.length,[bi,bj]=r.best,l=r.limit;
    assert.ok(nx>=11&&nx<=15&&ny>=8&&ny<=9,`${id}: ${nx} x ${ny}`);for(const a of[r.x.at,r.y.at])assert.ok(a.every((v,i)=>!i||v>a[i-1]));for(const k of["got","can","score","why","mix"])assert.ok(r[k].length===ny&&r[k].every(q=>q.length===nx),`${id} ${k}`);
    assert.ok(bi>0&&bi<nx-1&&bj>0&&(id==="methanol"?bj===ny-1:bj<ny-1),`${id}: best point ${r.best}`);assert.equal(r.score[bj][bi],100);         // methanol: more pressure always helps, as with ammonia, and nothing breaks: the best row is the highest
    const f=r.score.flat(),top=f.filter(x=>x>=NEAR).length;assert.ok(top>=2&&top<=12,`${id}: ${top} points near the best`);assert.ok(Math.min(...f)<40&&Math.max(...f)===100&&Math.min(...f)>=0,id);
    each(id,(i,j)=>{assert.ok(r.goal==="most"?r.got[j][i]<=r.can[j][i]*1.006:r.got[j][i]>=r.can[j][i]*.994,`${id} ${i},${j}: ${r.got[j][i]} of ${r.can[j][i]}`);assert.equal(r.mix[j][i].reduce((a,b)=>a+b,0),1000);assert.equal(r.mix[j][i].length,r.gas.length);assert.ok(r.why[j][i]in r.way);assert.equal(r.why[j][i]==="both",r.score[j][i]>=NEAR)});
    if(l){const n=l.axis==="x"?nx:ny,b=l.axis==="x"?bi:bj;assert.ok(l.safe>=0&&l.last>=0&&l.safe<n&&l.last<n&&(l.last-l.safe)*l.dir>0&&(l.last-b)*l.dir>=0,`${id}: the best point can be reached`)}
    for(const p of r.real)assert.ok(p.x>=r.x.at[0]&&p.x<=r.x.at[nx-1]&&p.y>=r.y.at[0]&&p.y<=r.y.at[ny-1]&&p.name&&p.year&&/^https:/.test(p.url),`${id}: ${p.name}`);for(const p of r.pub||[]){assert.ok(p.v.length&&p.v.length<=40&&p.v.every(x=>x>0)&&p.name&&p.year&&/^https:/.test(p.url),`${id}: ${p.name}`);if(p.n)assert.ok(p.n>=p.v.length);
      if(p.at){assert.equal(p.at.length,p.v.length);for(const[x,y]of p.at)assert.ok(x>=r.x.at[0]&&x<=r.x.at[nx-1]&&y>=r.y.at[0]&&y<=r.y.at[ny-1])}}
    for(const s of r.eq)for(const[m]of s)assert.ok(ATOMS[m]);
    const[a,c]=r.ring,z=l?(l.axis==="x"?a:c):0;assert.ok(!l||(z-l.safe)*l.dir<=0,`${id}: the ring starts at a safe place`);assert.ok(r.score[c][a]>=35&&r.score[c][a]<=65&&r.why[c][a]!=="both",`${id}: the ring starts at ${r.score[c][a]} points`)}
});

test("the reason tells the truth: its way out leads to a better point",()=>{
  for(const id of IDS){const r=RX[id],nx=r.x.at.length,ny=r.y.at.length,sum={};
    each(id,(i,j)=>{const w=r.why[j][i];if(w==="both")return;const a=Math.max(0,Math.min(nx-1,i+r.way[w][0])),b=Math.max(0,Math.min(ny-1,j+r.way[w][1]));if(a===i&&b===j)return;const o=sum[w]=sum[w]||[0,0];o[1]++;if(r.goal==="most"?r.got[b][a]>r.got[j][i]:r.got[b][a]<r.got[j][i])o[0]++});
    const all=Object.values(sum).reduce((a,o)=>[a[0]+o[0],a[1]+o[1]],[0,0]);assert.ok(all[0]/all[1]>.9,`${id}: ${all}`);for(const w in sum)assert.ok(sum[w][0]/sum[w][1]>.6,`${id}, ${w}: ${sum[w]}`)}
});

test("react-data.js is what the models give today",()=>{
  const alike=(a,b,name)=>assert.ok(Math.abs(a-b)<=.006*Math.abs(b)+1e-9,`${name}: ${a} instead of ${b}; run node tools/game/one-reactions.mjs`);
  for(const id of IDS){const o=MAPS[id],r=RX[id],flame=id==="arc"||id==="plasma";for(const k of["year","eq","heat","gas","x","y","goal","unit","limit","way","real"])assert.deepEqual(r[k],o[k],`${id}: ${k}`);assert.deepEqual([r.x.at[r.ring[0]],r.y.at[r.ring[1]]],o.ring,`${id}: ring`);
    if(!flame){const c=count(id);assert.deepEqual(c.best,r.best);each(id,(i,j)=>{alike(r.got[j][i],c.got[j][i],`${id} got ${i},${j}`);alike(r.can[j][i],c.can[j][i],`${id} can ${i},${j}`);near(r.score[j][i],c.score[j][i],.3,`${id} score ${i},${j}`)})}
    else each(id,(i,j)=>{if((i+3*j)%7)return;const q=o.run(r.x.at[i],r.y.at[j]);alike(r.got[j][i],q.got,`${id} got ${i},${j}`);alike(r.can[j][i],q.can,`${id} can ${i},${j}`);parts(q.mix).forEach((x,k)=>near(r.mix[j][i][k],x,2,`${id} mix`))})}
});

test("the page itself loads the numbers, not the models",()=>{
  for(const f of["race.js","race-view.js","vessel.js","mol.js","main.js","game.js"]){let s;try{s=readFileSync(new URL("../assets/js/game/one/"+f,import.meta.url),"utf8")}catch{continue}assert.ok(!/reactors\.js["']/.test(s.replace(/\/\/.*$/gm,"")),f)}
});
