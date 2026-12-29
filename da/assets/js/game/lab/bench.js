import{$D,$P,$Z}from"../../i18n.js";// The experiments of the laboratory as rules of play: what can be moved, how the machine answers from moment to moment, what is measured, when a star is won. The equations stand in
// physics.js, the texts and sources in words.js, the machines that one sees in m-*.js. No page here, so the tests can play every experiment. The aims, the stars and the times are rules of the game.
import * as P from "../../../../../assets/js/game/lab/physics.js";
import {farm} from "./e-farm.js";
import {torchX as torch} from "./e-torch.js";
import {sun} from "./e-sun.js";
import {pile} from "./e-pile.js";
import {arcX as arc} from "./e-arc.js";
import {silentX as silent} from "./e-silent.js";
import {starX as star} from "./e-star.js";
const PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),toward=(x,y,dt,tau)=>y+(x-y)*Math.exp(-dt/tau),f=(x,n=1)=>x.toFixed(n),pc=x=>Math.round(100*x);
const best=(S,x)=>{S.top=Math.max(S.top||0,x)};
// from marks on an axis to points of a curve
const curve=(g,a,b,n=70)=>Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return[x,g(x)]});

// ---------- 1. The water wheel: the wheel finds its own speed between the push of the water and the pull of the brake
const PULL=[3.2,9,17],HEAVY=[1,2,4];                                                       // the heaviest weight on the brake (N) and the inertia at the rim (kg) of the three wheels: choices of this bench
const BESTW=P.KINDS.map((_,k)=>P.wheelBest(k)),wheel={
  id:"wheel",year:1759,stars:[.5,.75,.97],best:BESTW[2].share,act:"note",
  start:()=>({k:0,load:.06,u:2.6,pts:[],top:0,trail:[],n:0}),
  knobs:[{id:"k",kind:"pick",label:"Hvor vandet møder hjulet",of:[/*t*/"forneden","i midten",/*t*/"foroven"]},{id:"load",kind:"slide",label:"Vægt på bremsen",val:S=>`${$D(f(S.load*PULL[S.k]))} N`}],
  step(S,dt){for(let i=0;i<4;i++){const w=P.wheel(S.k,S.u),b=S.load*PULL[S.k],h=dt/4;S.u=Math.max(0,S.u+(w.F-b)/HEAVY[S.k]*h);if(S.u<=0&&w.F<=b)S.u=0;S.brake=b;S.F=w.F}const w=P.wheel(S.k,S.u);S.v=w.v;S.take=w.take;S.P=w.F*S.u;S.share=S.P/w.all;S.calm=Math.abs(S.F-S.brake)<.05*Math.max(.4,S.brake)||S.u===0;
    S.trail.push([S.u,S.P]);if(S.trail.length>80)S.trail.shift()},
  turn(S,id){if(id==="k"){S.trail.length=0;S.pts=S.pts.map(p=>[p[0],p[1],p[2],0])}},
  ready:S=>S.calm&&S.u>0?"":S.u>0?"Vent, til hjulet løber jævnt.":"Hjulet står stille. Tag vægt af bremsen.",
  note(S){S.pts.push([S.u,S.P,S.k,1]);if(S.pts.length>14)S.pts.shift();S.n++;best(S,S.share/wheel.best);S.last={u:S.u,P:S.P,F:S.brake,k:S.k,share:S.share}},
  live:S=>S.share/wheel.best,share:S=>S.share,
  reads:S=>[["Kransens hastighed",f(S.u,2),"m/s"],["Effekt",f(S.P,1),"af 5,5 W"]],ring:"af vandets effekt",
  hint(S){const b=BESTW[S.k],r=S.u/b.u,g=S.share/b.share;
    if(S.u<=0)return"Det står stille: bremsen er stærkere end vandet. Tag noget vægt af.";
    if(g>.97)return S.k===0?"Dette er alt, hvad vand nedefra kan give: halvdelen af sin effekt. Skriv det ned, og lad så vandet komme højere oppefra.":S.k===1?"Godt! Halvdelen skubber, halvdelen synker med hjulet. Skriv det ned. Kan vand ovenfra gøre mere?":"Næsten alt! Vandet synker langsomt med hjulet og forlader det uden hast. Skriv det ned!";
    if(r>1.5)return"Det drejer hurtigt, men løfter lidt: vandet kan næsten ikke skubbe til et bræt, der løber væk. Mere vægt på bremsen.";if(r>1)return"Bedre. Lidt mere vægt på bremsen.";
    return S.k===2&&S.take<1?"For langsomt: spandene er fulde, og resten af vandet løber over. Mindre vægt.":"Nu skubber vandet hårdt, men hjulet kryber. Mindre vægt."},
  chart:{x:[0,4],y:[0,5.8],xt:[0,1,2,3,4],yt:[0,2,4],xl:"Kransens hastighed, m/s",yl:"Hjulets effekt, W",label:"Hjulets effekt over dets krans' hastighed. Den stiplede linje er hele vandets effekt, 5,5 watt."},
  draw(p,S,end){const all=P.wheel(0,1).all;p.line("all",[[0,all],[4,all]],"la-da");p.word("allw",4,all,"hele vandets effekt","la-q",0,-5,"end");
    if(end)for(const k of[0,1,2]){const v=P.wheel(k,0).v;p.line("c"+k,curve(u=>P.wheel(k,u).P,0,v),"la-l"+(k===S.k?"":" la-lo"))}
    p.line("trail",S.trail,"la-tr");p.cross("pts",S.pts.map(q=>[q[0],q[1]]),"la-x");p.dot("now",clamp(S.u,0,4),S.P,5.5,"la-n")}
};

// ---------- 2. The steam engine: a mill that needs 60 kW
const BESTE=P.engineBest(),steam={
  id:"steam",year:1769,stars:[.45,.72,.95],best:BESTE.share,act:"note",
  start:()=>({p:4,c:1,cold:false,a:0,n:1,pts:[],top:0,puff:0}),
  knobs:[{id:"p",kind:"slide",min:1.5,max:P.ENGINE.pMax,step:.1,label:"Dampens tryk",val:S=>`${$D(f(S.p))} bar`},{id:"c",kind:"slide",min:P.ENGINE.cMin,max:1,step:.01,label:"Ventilen er åben i",val:S=>`${$D(pc(S.c))}% af slaget`},{id:"cold",kind:"switch",label:"Kondensator med koldt vand"}],
  step(S,dt){const e=P.engine(S.p,S.c,S.cold);S.e=e;S.ok=e.power>=P.ENGINE.need-1e-6;S.n=toward(S.n,S.ok?1:Math.max(.12,.7*e.power/P.ENGINE.need),dt,.9);S.a+=2*PI*S.n*.8*dt;const h=S.a/(2*PI)%1;S.x=(1-Math.cos(2*PI*h))/2;S.out=h<.5},
  ready:S=>S.ok?"":"Møllen har brug for 60 kW. Dette er for svagt.",
  note(S){S.pts.push([S.p,S.c,S.cold,S.e.share]);best(S,S.e.share/steam.best);S.last={p:S.p,c:S.c,cold:S.cold,...S.e}},
  live:S=>S.ok?S.e.share/steam.best:0,share:S=>S.ok?S.e.share:0,
  reads:S=>[["Effekt",f(S.e.power,0),"af 60 kW",!S.ok],["Damp",f(S.e.steam,0),"kg i timen"]],ring:"af varmen udfører arbejde",
  hint(S){const e=S.e;if(!S.ok)return S.c<.99?"For svagt, møllestenene drejer næsten ikke. Mere tryk, eller lad ventilen stå åben længere.":"For svagt, møllestenene drejer næsten ikke. Mere tryk!";
    if(S.c>.93)return`Dampen går ud, mens den stadig er stærk: ${$D(f(e.end))} bar, væk med et puf. Luk ventilen tidligt, og lad dampen skubbe videre af sig selv.`;
    if(!S.cold)return"Stemplet skubber stadig mod luften udenfor. Lad koldt vand gøre den gamle damp til vand igen: det var James Watts idé.";
    if(S.p<P.ENGINE.pMax-.25)return"Mere tryk lader dig lukke ventilen endnu tidligere.";if(e.power>P.ENGINE.need*1.06)return`Du laver ${$D(f(e.power,0))} kW, og møllen har brug for 60. Luk ventilen lidt tidligere.`;return"Så langt kommer denne maskine. Skriv det ned!"},
  chart:{x:[0,100],y:[0,8.6],xt:[0,25,50,75,100],yt:[0,2,4,6,8],xl:"Stemplets vej, %",yl:"Tryk i cylinderen, bar",label:"Tryk i cylinderen over stemplets vej. Arealet inden for linjen er arbejdet i ét slag."},
  draw(p,S){const e=S.e,A=curve(x=>P.pushing(S.p,S.c,x/100),0,100,60),B=[[100,e.back],[0,e.back],[0,S.p]];p.shape("work",[...A,...B],"la-ar"+(S.ok?"":" la-weak"));p.line("loop",[...A,...B],"la-l");p.line("air",[[0,P.PATM],[100,P.PATM]],"la-da");p.word("airw",100,P.PATM,"luften udenfor","la-q",0,-4,"end");p.dot("now",100*S.x,S.out?P.pushing(S.p,S.c,S.x):e.back,5.5,"la-n")}
};

// ---------- 3. Fifty beats a second: hold the frequency with one lever
// three rounds of 14 seconds; H = how long the turning machines could feed the city from their swing alone. The changes are announced; when they come and how large they are is a choice of the game
export const ROUNDS=[
  {H:5,t:"Kun tunge dampturbiner",of:[[1.5,.10,"lamper tændes"],[5,-.12,"fabrikker lukker"],[8.5,.10,/*t*/"aftensmad"],[11.5,-.06,"lamper slukkes"]]},
  {H:3,t:"Turbiner og vandkraft",of:[[1.5,.08,/*t*/"sporvogne"],[4.6,-.10,"vinden tager til"],[7.4,.12,"te i halvlegen"],[10.6,-.08,"anden halvleg"]]},
  {H:1.5,t:"Mest vind og sol, få tunge maskiner",of:[[1.5,.07,"biler lader"],[4.2,-.08,"solen kommer frem"],[6.6,.10,"en sky"],[9.2,-.06,"vinden tager til"],[11.6,.06,"ovne tændes"]]}],LONG=14;
const START=.7,loadAt=(r,t)=>{let x=START;for(const[a,d]of ROUNDS[r].of)x+=d*clamp((t-a)/.4,0,1);return x},grid={
  id:"grid",year:2003,stars:[1/3,2/3,1],best:1,act:"go",long:LONG,
  start:()=>({r:0,t:0,run:false,f:50,pm:START,lever:START,log:[],won:[0,0,0],lo:50,hi:50,top:0,say:""}),
  knobs:[{id:"lever",kind:"slide",min:.4,max:1,step:.002,label:"Damp til turbinen",val:S=>`${pc(S.lever)}%`}],
  step(S,dt){
    S.load=loadAt(S.r,S.run?S.t:0);if(S.dark){S.f=toward(S.f,0,dt,1.6);S.pm=toward(S.pm,0,dt,.8);return}
    if(!S.run){S.pm=toward(S.pm,S.lever,dt,P.GRID.lag);S.f=toward(S.f,50,dt,.3);return}
    for(let i=0;i<4;i++)P.swing(S,dt/4,ROUNDS[S.r].H,S.load);S.t+=dt;S.lo=Math.min(S.lo,S.f);S.hi=Math.max(S.hi,S.f);S.log.push([S.t,S.f]);
    if(S.f<P.GRID.dead||S.f>52.5){S.dark=true;S.run=false;S.done=-1;return}if(S.t>=LONG){S.run=false;S.done=1;if(S.lo>=P.GRID.shed&&S.hi<=51){S.won[S.r]=1;S.top=S.won.reduce((a,b)=>a+b,0)/3}}
  },
  go(S,r=S.r){Object.assign(S,{r,t:0,f:50,pm:START,lever:START,log:[],lo:50,hi:50,run:true,dark:false,done:0})},
  live:S=>S.run?S.t/LONG:S.won[S.r],share:S=>S.top,
  reads:S=>[["Slag i sekundet",f(S.f,2),"Hz",S.run&&(S.f<49||S.f>51)],["Runde",String(S.r+1),"af 3"]],ring:"af runden",busy:"Hold den!",dial:S=>S.run?`${$D(Math.ceil(Math.max(0,LONG-S.t)))} s`:S.won[S.r]?"✓":"–",
  hint(S){const r=ROUNDS[S.r];if(S.dark)return"Mørkt! Under 47,5 slag i sekundet forlader kraftværkerne elnettet for at redde sig selv. Én gang til?";if(S.done>0)return S.won[S.r]?S.r<2?"Holdt! Ikke én lampe gik ud. Nu med mindre svingmasse i maskinerne: se, hvor hurtigt nålen går.":"Holdt, med næsten ingen svingmasse i maskinerne! Du så fremad, det er den eneste vej.":`Ikke mørkt, men uden for det grønne bånd${S.lo<49?": under 49 slukkes hele kvarterer for at redde resten":""}. Én gang til?`;
    if(!S.run)return S.r===0?"Hold nålen på halvtreds. Når byen tager mere, end du laver, går det store hjul langsommere. Flagene fortæller, hvad der kommer.":S.r===1?`Runde to: maskinerne kunne forsyne byen fra deres svingmasse i ${$D(r.H)} sekunder, ikke i ${$D(ROUNDS[0].H)}.`:"Runde tre: kun halvandet sekunds svingmasse. Den, der venter på nålen, kommer for sent. Følg flagene!";
    const d=S.f-50;return d<-.45?"For langsomt! Mere damp.":d>.45?"For hurtigt! Mindre damp.":Math.abs(d)<.15?"Roligt. Hold øje med det næste flag.":"Forsigtig, blidt tilbage."},
  chart:{x:[0,LONG],y:[47.2,52.8],xt:[0,2,4,6,8,10,12,14],yt:[48,49,50,51,52],xl:"Sekunder",yl:"Slag i sekundet, Hz",label:"Elnettets frekvens over 14 sekunder. Det grønne bånd går fra 49 til 51 hertz.",pad:[34,12,30,34]},
  draw(p,S){p.box("ok",0,LONG,49,51,"la-ok");p.line("mid",[[0,50],[LONG,50]],"la-da");p.line("dead",[[0,47.5],[LONG,47.5]],"la-bd");for(let i=0;i<5;i++){const x=ROUNDS[S.r].of[i];if(!x){p.drop("g"+i,"w"+i);continue}const past=S.run&&S.t>x[0]+.5;p.line("g"+i,[[x[0],52.8],[x[0],47.2]],"la-fl"+(past?" la-lo":x[1]>0?" la-up1":""));p.word("w"+i,x[0],52.8,(x[1]>0?"▲ ":"▼ ")+x[2],"la-fw"+(past?" la-lo":""),i===ROUNDS[S.r].of.length-1&&x[0]>10?6:0,-6-(i%2?12:0),x[0]>10?"middle":"start")}
    p.line("f",S.log.length?S.log:[[0,50]],"la-l");p.dot("now",S.run?S.t:S.log.length?S.log[S.log.length-1][0]:0,clamp(S.f,47.2,52.8),5.5,"la-n")}
};

// ---------- 4. The wind tunnel: twelve measurements on a map that nobody has seen yet
const BESTC=P.CP.max,rotor={
  id:"rotor",year:1896,stars:[.85,.95,.99],best:BESTC,act:"shoot",shots:12,L:[2,14],B:[-4,16],
  start:()=>({l:3,b:8,l1:3,b1:8,a:0,pts:[],left:12,top:0,smoke:0}),
  knobs:[{id:"l",kind:"slide",min:2,max:14,step:.1,label:"Vingespidsens hastighed",val:S=>`${$D(f(S.l))} × vind`},{id:"b",kind:"slide",min:-4,max:16,step:.2,label:"Vingernes drejning",val:S=>`${f(S.b).replace("-","−")}°`}],
  step(S,dt){S.l1=toward(S.l1,S.l,dt,.35);S.b1=toward(S.b1,S.b,dt,.25);S.a+=S.l1*.9*dt;S.flash=Math.max(0,(S.flash||0)-dt)},
  ready:S=>S.left?"":"Vindtunnelen er lukket for i dag.",
  note(S){const c=Math.max(0,P.cp(S.l,S.b));S.pts.push([S.l,S.b,c]);S.left--;S.flash=.6;best(S,c/BESTC);if(!S.last||c>=S.last.c)S.last={l:S.l,b:S.b,c};S.c=c},
  live:S=>S.pts.length?S.c/BESTC:0,share:S=>S.pts.length?S.c:0,
  reads:S=>[["Målt",S.pts.length?f(100*S.c):"–","%"],["Endnu",String(S.left),"tilbage",S.left<3&&S.top<.85]],ring:"af vindens effekt",
  hint(S){const n=S.pts.length;if(!n)return"Flyt punktet på kortet, og mål så. Hver måling lyser sine omgivelser op. Hvor fanger rotoren mest?";const[a,b]=S.pts.slice(-2),z=S.pts[n-1],q=S.pts.reduce((m,x)=>x[2]>m[2]?x:m);
    if(!S.left)return S.top>=.99?"Du fandt toppen af bakken!":"Ingen målinger tilbage. Skal vi åbne hele kortet?";if(z[2]<=0)return"Her bremser rotoren i stedet for at drive. Led et andet sted.";if(S.top>=.99)return"Du fandt toppen af bakken! Der er intet bedre sted på dette kort.";
    if(n>1&&z[2]<a[2]&&b)return"Mindre end før. Bakken går op den anden vej.";if(q[0]<6)return"En langsom rotor lader megen vind slippe igennem mellem vingerne. Prøv hurtigere.";if(q[1]>5)return"Vingerne står for stejlt til denne hastighed. Drej dem fladere.";return"Du er på bakken. Små skridt nu."},
  chart:{x:[2,14],y:[-4,16],xt:[2,4,6,8,10,12,14],yt:[0,5,10,15],fy:v=>v+"°",xl:"Vingespidsens hastighed over vindens hastighed",yl:"Vingernes drejning",label:"Kort over rotorens effekt over dens vingespids' hastighed og vingernes drejning. Lysere er mere."},
  draw(p,S,end){p.line("h",[[2,S.b],[14,S.b]],"la-hr");p.line("v",[[S.l,-4],[S.l,16]],"la-hr");for(let i=0;i<12;i++){const q=S.pts[i];if(!q){p.drop("p"+i);continue}p.dot("p"+i,q[0],q[1],4.5,"la-pt"+(S.last&&q[2]===S.last.c?" la-top":""))}if(end)p.word("peak",P.CP.at[0],P.CP.at[1],"✕","la-pk",0,5,"middle");p.dot("now",S.l,S.b,9,"la-aim")}
};

// ---------- 5. Hydrogen from the wind: ten stacks, a real week
export const WEEKBEST=P.weekBest();const SPEED=56/45,cells={
  id:"cells",year:2025,stars:[.8,.93,.97],best:1,act:"go",long:56,
  start:()=>({t:0,n:4,on:[],run:false,h2:0,kwh:0,log:[],way:[],top:0,trips:0,w:P.windAt(0),load:0}),
  knobs:[{id:"n",kind:"slide",min:0,max:10,step:1,label:"Stakke, der kører",val:S=>`${$D(S.n)} af 10`}],
  // S.on = for each running stack the hours that it still warms up
  step(S,dt){
    if(!S.run){S.flick=(S.flick||0)+dt;return}let left=Math.min(56-S.t,dt*SPEED);
    while(left>1e-9){const h=Math.min(.05,left);left-=h;S.t+=h;S.w=P.windAt(S.t);if(S.alarm>0)S.alarm-=h/SPEED;const want=S.alarm>0?0:S.n;while(S.on.length<want)S.on.push(P.PARK.cold);S.on.length=Math.min(S.on.length,want);
      const cold=S.on.filter(x=>x>0).length,o=P.park(S.w,S.on.length,cold);S.load=o.load;if(o.starve){S.on.length=0;S.alarm=1.1;S.trips++;S.n=0;S.tripAt=S.t;S.load=0}else{S.h2+=o.h2*h*2;S.kg=S.h2*P.PARK.cold*P.PARK.MW*1000;S.now=o.h2;S.eats=Math.min(S.w,S.on.length/10);S.kwh+=S.eats*h*3*P.PARK.MW*1000}S.on=S.on.map(x=>Math.max(0,x-h*3));}
    S.way.push([S.t,S.on.length]);if(S.t>=56-1e-6){S.run=false;S.done=1;S.top=S.h2/WEEKBEST.h2}
  },
  go(S){Object.assign(S,cells.start(),{n:Math.max(1,S.n),top:S.top,run:true});S.t=0},
  live:S=>S.run?S.t/56:S.top,share:S=>S.top,
  reads:S=>[["Brint",f((S.kg||0)/1000,1),/*t*/"ton"],["En staks last",S.on.length?String(pc(Math.min(1,S.load))):"0","%",S.run&&(S.alarm>0||S.on.length>0&&S.load<.26)]],ring:"af det bedst mulige",busy:"Ugen kører",dial:S=>S.run?`dag ${$D(Math.min(7,Math.floor(S.t/8)+1))}`:S.top?`${Math.round(100*S.top)}%`:"–",
  hint(S){if(S.done&&!S.run)return S.top>=.97?"Næppe nogen kunne gøre det bedre: du så vinden komme.":S.top>=.93?"Meget godt! Resten ligger i de vindstille timer: sluk lige før de kommer, og tænd tidligt igen.":"En god uges arbejde. Se på de vindstille timer: dér stoppede alarmen dig, eller for få stakke kørte.";
    if(!S.run)return"Vinden fra en virkelig uge venter. Hver stak tager en tiendedel af den fulde vind, og ingen må falde under en femtedel af sin last. Linjen viser prognosen.";
    if(S.alarm>0)return"Alarm! Under en femtedel af lasten kommer der for meget brint i ilten. Alle stakke stopper og skal starte kolde.";const a=P.windAt(S.t+1.5)*10,n=S.on.length;if(n&&a/n<.24)return"Vinden lægger sig! Færre stakke, hurtigt.";if(n&&S.load>1.02)return"Mere vind, end dine stakke kan tage. Tænd flere af dem.";if(!n)return P.windAt(S.t+.6)>.03?"Der er vind igen. Start nogle stakke.":"Vindstille. Intet at gøre et øjeblik.";
    return S.load>.75&&n<10?"Med flere stakke har hver enkelt mindre at lave, og hvert kilogram koster mindre strøm.":"Godt. Hold vinden inden for båndet."},
  chart:{x:[0,56],y:[0,1.02],xt:[1,9,17,25,33,41,49],yt:[0,.5,1],fx:v=>["10. april","11","12","13","14","15","16"][(v-1)/8],fy:v=>pc(v)+"%",xl:"",yl:"Vindkraft, andel af dens højeste værdi",label:"Vindkraft på land i Vestdanmark i syv dage fra 10. april 2025, og det bånd, som de kørende stakke kan arbejde i."},
  draw(p,S,end){const w=p.o.wind||=curve(P.windAt,0,56,224);if(S.way.length||S.on.length||!S.run){const m=S.run||S.way.length?S.way:[],W=m.length?m:[[0,S.n]],hi=[],lo=[];for(let i=0;i<W.length;i++){const[a,n]=W[i];if(i&&W[i-1][1]!==n){hi.push([a,W[i-1][1]/10]);lo.push([a,W[i-1][1]*.02])}else if(i&&i<W.length-1&&W[i+1][1]===n)continue;hi.push([a,n/10]);lo.push([a,n*.02])}if(!S.run&&!S.way.length){hi.push([56,S.n/10]);lo.push([56,S.n*.02])}p.shape("band",[...hi,...lo.reverse()],"la-ok")}
    p.line("fore",w,"la-tr");p.line("wind",S.t>0?[...w.filter(q=>q[0]<S.t),[S.t,S.w]]:[[0,S.w]],"la-l");if(end)p.line("best",WEEKBEST.path.map((n,k)=>[k/2,n/10]),"la-da");if(S.run)p.line("cur",[[S.t,0],[S.t,1.02]],"la-hr");p.dot("now",S.t,S.w,5.5,"la-n")}
};

// ---------- 6. Ammonia: three beds, three coolers
export const HABER=(()=>{let T=[719,705,681],y=P.loop(T).y;for(let step=8;step>.2;step/=2)for(let more=true;more;){more=false;for(let i=0;i<3;i++)for(const d of[-step,step]){const U=T.slice();U[i]+=d;const r=P.loop(U);if(r.hot<=P.LOOP.tMax&&r.y>y+1e-9){y=r.y;T=U;more=true}}}return{T,y}})();
const C0=273.15,haber={
  id:"haber",year:1913,stars:[.92,.97,.988],best:HABER.y,act:"note",
  start:()=>({T1:375,T2:375,T3:375,R:[375,375,375],o:P.loop([375,375,375].map(t=>t+C0)),pts:[],top:0,flow:0}),
  knobs:[1,2,3].map(i=>({id:"T"+i,kind:"slide",min:330,max:500,step:1,label:["Første leje","Andet leje","Tredje leje"][i-1],val:S=>`${$D(Math.round(S["T"+i]))} °C`})),
  step(S,dt){S.flow+=dt;const was=S.R.join();S.R=S.R.map((r,i)=>{const t=S["T"+(i+1)],n=toward(r,t,dt,.3);return Math.abs(n-t)<.15?t:n});if(S.R.join()!==was)S.o=P.loop(S.R.map(t=>t+C0));S.hot=S.o.hot-C0;S.ok=S.o.hot<=P.LOOP.tMax+.05;S.still=S.R.every((r,i)=>r===S["T"+(i+1)])},
  ready:S=>S.ok?S.still?"":"Vent, til lejerne har deres temperatur.":"For varmt: katalysatoren ville blive ødelagt. Køligere, tak.",
  note(S){S.pts.push([...S.R,S.o.y]);best(S,S.o.y/haber.best);S.last={T:S.R.slice(),y:S.o.y,z:S.o.z,hot:S.hot}},
  live:S=>S.ok?S.o.y/haber.best:0,share:S=>S.ok?S.o.y:0,
  reads:S=>[["Varmeste sted",f(S.hot??0,0),"°C",!S.ok],["Ammoniak",f(made(S.o.z),0),"kg i timen"]],ring:"ammoniak til sidst",
  hint(S){if(!S.ok)return"For varmt! Over 530 °C ødelægges katalysatoren. Lad lejet starte køligere.";const e=S.o.ends,q=e.map(([T,y])=>P.balance(T)-y),i=q.findIndex(x=>x>.022);
    if(S.top>=.988)return"Det bedste, der findes, med denne katalysator og dette tryk.";const cold=[0,1,2].find(k=>S.o.lines[k][40][1]-S.o.lines[k][0][1]<[.045,.03,.02][k]);
    if(S.o.y/haber.best>.985)return"Næsten i mål. Prøv hvert leje et par grader op og ned.";if(cold===0)return"I det første leje sker der næsten intet: for koldt, for langsomt. Lad det starte varmere.";if(i>=0)return["Det første leje når ikke ligevægtslinjen: det er for langsomt. Lad det starte lidt varmere.","Det andet leje når ikke ligevægtslinjen: det er for langsomt. Lad det starte lidt varmere.","Det tredje leje når ikke ligevægtslinjen: det er for langsomt. Lad det starte lidt varmere."][i];
    return"Hvert leje løber op til ligevægtslinjen og stopper der. Lavere på temperaturskalaen ligger den linje højere: lad de senere lejer starte køligere end det første."},
  chart:{x:[320,550],y:[.02,.24],xt:[350,400,450,500,550],yt:[.05,.1,.15,.2],fy:v=>pc(v)+"%",xl:"Gassens temperatur, °C",yl:"Ammoniak i gassen",label:"Andel af ammoniak over temperatur: gassen stiger i hvert leje, køles og stiger igen. Kurven er den ligevægt, som ingen katalysator kan passere."},
  draw(p,S){const b=p.o.bal||=curve(t=>P.balance(t+C0),345,550,60).filter(q=>q[1]<.24),g=p.o.fast||=curve(z=>z,.0,.17,24).map(([z])=>[P.fastest(z)-C0,P.mix(z).nh3]).filter(q=>q[0]>320&&q[0]<550);
    p.box("hot",530,550,.02,.24,"la-no");p.line("fast",g,"la-da");p.line("bal",b,"la-l2");p.word("balw",478,P.balance(478+C0),/*t*/"ligevægt","la-q",7,-4);p.word("fw",g[g.length-1][0],g[g.length-1][1],/*t*/"hurtigst","la-q",-4,-4,"end");
    const L=S.o.lines;let y=P.LOOP.feed.nh3;for(let i=0;i<3;i++){const l=L[i].map(q=>[q[0]-C0,q[1]]);p.line("k"+i,i?[[L[i-1][40][0]-C0,L[i-1][40][1]],[l[0][0],l[0][1]]]:[[320,y],[l[0][0],y]],"la-co");p.line("b"+i,l,"la-l")}for(let i=0;i<3;i++){const l=L[i];p.dot("h"+i,l[0][0]-C0,l[0][1],8,"la-hd");p.word("n"+i,l[0][0]-C0,l[0][1],String(i+1),"la-hn",0,4,"middle")}}
};
// kg of ammonia an hour from kmol made for each kmol of feed
const FEED=P.LOOP.flow/P.molar(P.LOOP.feed);export const made=z=>z*FEED*P.LOOP.mass.nh3;

// the four experiments with their own equations (e-*.js) stand between the others in the order of their story
export const X={wheel,steam,grid,rotor,cells,haber,farm,torch,sun,pile,arc,silent,star},ORDER=["wheel","steam","silent","rotor","arc","haber","pile","farm","grid","star","torch","cells","sun"];
export const starsOf=(id,top)=>X[id].stars.filter(s=>top>=s-1e-9).length;
/* made by a program from /assets/js/game/lab/bench.js, sha256 272f9038b1d1d038 */
