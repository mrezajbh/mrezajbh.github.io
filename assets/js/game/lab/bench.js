// The experiments of the laboratory as rules of play: what can be moved, how the machine answers from moment to moment, what is measured, when a star is won. The equations stand in
// physics.js, the texts and sources in words.js, the machines that one sees in m-*.js. No page here, so the tests can play every experiment. The aims, the stars and the times are rules of the game.
import * as P from "./physics.js";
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
  knobs:[{id:"k",kind:"pick",label:"Where the water meets the wheel",of:[/*t*/"below","in the middle",/*t*/"above"]},{id:"load",kind:"slide",label:"Weight on the brake",val:S=>`${f(S.load*PULL[S.k])} N`}],
  step(S,dt){for(let i=0;i<4;i++){const w=P.wheel(S.k,S.u),b=S.load*PULL[S.k],h=dt/4;S.u=Math.max(0,S.u+(w.F-b)/HEAVY[S.k]*h);if(S.u<=0&&w.F<=b)S.u=0;S.brake=b;S.F=w.F}const w=P.wheel(S.k,S.u);S.v=w.v;S.take=w.take;S.P=w.F*S.u;S.share=S.P/w.all;S.calm=Math.abs(S.F-S.brake)<.05*Math.max(.4,S.brake)||S.u===0;
    S.trail.push([S.u,S.P]);if(S.trail.length>80)S.trail.shift()},
  turn(S,id){if(id==="k"){S.trail.length=0;S.pts=S.pts.map(p=>[p[0],p[1],p[2],0])}},
  ready:S=>S.calm&&S.u>0?"":S.u>0?"Wait until the wheel runs evenly.":"The wheel stands still. Take weight off the brake.",
  note(S){S.pts.push([S.u,S.P,S.k,1]);if(S.pts.length>14)S.pts.shift();S.n++;best(S,S.share/wheel.best);S.last={u:S.u,P:S.P,F:S.brake,k:S.k,share:S.share}},
  live:S=>S.share/wheel.best,share:S=>S.share,
  reads:S=>[["Speed of the rim",f(S.u,2),"m/s"],["Power",f(S.P,1),"of 5.5 W"]],ring:"of the water’s power",
  hint(S){const b=BESTW[S.k],r=S.u/b.u,g=S.share/b.share;
    if(S.u<=0)return"It stands still: the brake is stronger than the water. Take some weight off.";
    if(g>.97)return S.k===0?"This is all that water from below can give: half of its power. Write it down, then let the water come from higher up.":S.k===1?"Good! Half pushes, half sinks with the wheel. Write it down. Can water from above do more?":"Nearly everything! The water sinks slowly with the wheel and leaves without hurry. Write it down!";
    if(r>1.5)return"It turns fast but lifts little: the water can hardly push a board that runs away. More weight on the brake.";if(r>1)return"Better. A little more weight on the brake.";
    return S.k===2&&S.take<1?"Too slow: the buckets are full, and the rest of the water runs over. Less weight.":"Now the water pushes hard, but the wheel creeps. Less weight."},
  chart:{x:[0,4],y:[0,5.8],xt:[0,1,2,3,4],yt:[0,2,4],xl:"Speed of the rim, m/s",yl:"Power of the wheel, W",label:"Power of the wheel over the speed of its rim. The dashed line is all the power of the water, 5.5 watts."},
  draw(p,S,end){const all=P.wheel(0,1).all;p.line("all",[[0,all],[4,all]],"la-da");p.word("allw",4,all,"all the power of the water","la-q",0,-5,"end");
    if(end)for(const k of[0,1,2]){const v=P.wheel(k,0).v;p.line("c"+k,curve(u=>P.wheel(k,u).P,0,v),"la-l"+(k===S.k?"":" la-lo"))}
    p.line("trail",S.trail,"la-tr");p.cross("pts",S.pts.map(q=>[q[0],q[1]]),"la-x");p.dot("now",clamp(S.u,0,4),S.P,5.5,"la-n")}
};

// ---------- 2. The steam engine: a mill that needs 60 kW
const BESTE=P.engineBest(),steam={
  id:"steam",year:1769,stars:[.45,.72,.95],best:BESTE.share,act:"note",
  start:()=>({p:4,c:1,cold:false,a:0,n:1,pts:[],top:0,puff:0}),
  knobs:[{id:"p",kind:"slide",min:1.5,max:P.ENGINE.pMax,step:.1,label:"Pressure of the steam",val:S=>`${f(S.p)} bar`},{id:"c",kind:"slide",min:P.ENGINE.cMin,max:1,step:.01,label:"The valve is open for",val:S=>`${pc(S.c)}% of the stroke`},{id:"cold",kind:"switch",label:"Condenser with cold water"}],
  step(S,dt){const e=P.engine(S.p,S.c,S.cold);S.e=e;S.ok=e.power>=P.ENGINE.need-1e-6;S.n=toward(S.n,S.ok?1:Math.max(.12,.7*e.power/P.ENGINE.need),dt,.9);S.a+=2*PI*S.n*.8*dt;const h=S.a/(2*PI)%1;S.x=(1-Math.cos(2*PI*h))/2;S.out=h<.5},
  ready:S=>S.ok?"":"The mill needs 60 kW. This is too weak.",
  note(S){S.pts.push([S.p,S.c,S.cold,S.e.share]);best(S,S.e.share/steam.best);S.last={p:S.p,c:S.c,cold:S.cold,...S.e}},
  live:S=>S.ok?S.e.share/steam.best:0,share:S=>S.ok?S.e.share:0,
  reads:S=>[["Power",f(S.e.power,0),"of 60 kW",!S.ok],["Steam",f(S.e.steam,0),"kg an hour"]],ring:"of the heat does work",
  hint(S){const e=S.e;if(!S.ok)return S.c<.99?"Too weak, the millstones hardly turn. More pressure, or leave the valve open for longer.":"Too weak, the millstones hardly turn. More pressure!";
    if(S.c>.93)return`The steam goes out while it is still strong: ${f(e.end)} bar, away with a puff. Close the valve early and let the steam push on by itself.`;
    if(!S.cold)return"The piston still pushes against the air outside. Let cold water turn the old steam back into water: that was James Watt’s idea.";
    if(S.p<P.ENGINE.pMax-.25)return"More pressure lets you close the valve even earlier.";if(e.power>P.ENGINE.need*1.06)return`You make ${f(e.power,0)} kW, and the mill needs 60. Close the valve a little earlier.`;return"That is as far as this engine goes. Write it down!"},
  chart:{x:[0,100],y:[0,8.6],xt:[0,25,50,75,100],yt:[0,2,4,6,8],xl:"Way of the piston, %",yl:"Pressure in the cylinder, bar",label:"Pressure in the cylinder over the way of the piston. The area inside the line is the work of one stroke."},
  draw(p,S){const e=S.e,A=curve(x=>P.pushing(S.p,S.c,x/100),0,100,60),B=[[100,e.back],[0,e.back],[0,S.p]];p.shape("work",[...A,...B],"la-ar"+(S.ok?"":" la-weak"));p.line("loop",[...A,...B],"la-l");p.line("air",[[0,P.PATM],[100,P.PATM]],"la-da");p.word("airw",100,P.PATM,"air outside","la-q",0,-4,"end");p.dot("now",100*S.x,S.out?P.pushing(S.p,S.c,S.x):e.back,5.5,"la-n")}
};

// ---------- 3. Fifty beats a second: hold the frequency with one lever
// three rounds of 14 seconds; H = how long the turning machines could feed the city from their swing alone. The changes are announced; when they come and how large they are is a choice of the game
export const ROUNDS=[
  {H:5,t:"Only heavy steam turbines",of:[[1.5,.10,"lamps on"],[5,-.12,"works close"],[8.5,.10,/*t*/"supper"],[11.5,-.06,"lamps off"]]},
  {H:3,t:"Turbines and water power",of:[[1.5,.08,/*t*/"trams"],[4.6,-.10,"wind rises"],[7.4,.12,"half-time tea"],[10.6,-.08,"second half"]]},
  {H:1.5,t:"Mostly wind and sun, few heavy machines",of:[[1.5,.07,"cars charge"],[4.2,-.08,"sun comes out"],[6.6,.10,"a cloud"],[9.2,-.06,"wind rises"],[11.6,.06,"ovens on"]]}],LONG=14;
const START=.7,loadAt=(r,t)=>{let x=START;for(const[a,d]of ROUNDS[r].of)x+=d*clamp((t-a)/.4,0,1);return x},grid={
  id:"grid",year:2003,stars:[1/3,2/3,1],best:1,act:"go",long:LONG,
  start:()=>({r:0,t:0,run:false,f:50,pm:START,lever:START,log:[],won:[0,0,0],lo:50,hi:50,top:0,say:""}),
  knobs:[{id:"lever",kind:"slide",min:.4,max:1,step:.002,label:"Steam for the turbine",val:S=>`${pc(S.lever)}%`}],
  step(S,dt){
    S.load=loadAt(S.r,S.run?S.t:0);if(S.dark){S.f=toward(S.f,0,dt,1.6);S.pm=toward(S.pm,0,dt,.8);return}
    if(!S.run){S.pm=toward(S.pm,S.lever,dt,P.GRID.lag);S.f=toward(S.f,50,dt,.3);return}
    for(let i=0;i<4;i++)P.swing(S,dt/4,ROUNDS[S.r].H,S.load);S.t+=dt;S.lo=Math.min(S.lo,S.f);S.hi=Math.max(S.hi,S.f);S.log.push([S.t,S.f]);
    if(S.f<P.GRID.dead||S.f>52.5){S.dark=true;S.run=false;S.done=-1;return}if(S.t>=LONG){S.run=false;S.done=1;if(S.lo>=P.GRID.shed&&S.hi<=51){S.won[S.r]=1;S.top=S.won.reduce((a,b)=>a+b,0)/3}}
  },
  go(S,r=S.r){Object.assign(S,{r,t:0,f:50,pm:START,lever:START,log:[],lo:50,hi:50,run:true,dark:false,done:0})},
  live:S=>S.run?S.t/LONG:S.won[S.r],share:S=>S.top,
  reads:S=>[["Beats a second",f(S.f,2),"Hz",S.run&&(S.f<49||S.f>51)],["Round",String(S.r+1),"of 3"]],ring:"of the round",busy:"Hold it!",dial:S=>S.run?`${Math.ceil(Math.max(0,LONG-S.t))} s`:S.won[S.r]?"✓":"–",
  hint(S){const r=ROUNDS[S.r];if(S.dark)return"Dark! Below 47.5 beats a second the power stations leave the grid to save themselves. Once more?";if(S.done>0)return S.won[S.r]?S.r<2?"Held! Not one lamp went out. Now with less swing in the machines: watch how fast the needle goes.":"Held, with hardly any swing in the machines! You looked ahead, that is the only way.":`Not dark, but outside the green band${S.lo<49?": below 49 whole districts are switched off to save the rest":""}. Once more?`;
    if(!S.run)return S.r===0?"Hold the needle at fifty. When the city takes more than you make, the big wheel slows down. The flags tell what is coming.":S.r===1?`Round two: the machines could feed the city from their swing for ${r.H} seconds, not for ${ROUNDS[0].H}.`:"Round three: only one and a half seconds of swing. Whoever waits for the needle is too late. Go with the flags!";
    const d=S.f-50;return d<-.45?"Too slow! More steam.":d>.45?"Too fast! Less steam.":Math.abs(d)<.15?"Steady. Keep an eye on the next flag.":"Careful, gently back."},
  chart:{x:[0,LONG],y:[47.2,52.8],xt:[0,2,4,6,8,10,12,14],yt:[48,49,50,51,52],xl:"Seconds",yl:"Beats a second, Hz",label:"The frequency of the grid over 14 seconds. The green band goes from 49 to 51 hertz.",pad:[34,12,30,34]},
  draw(p,S){p.box("ok",0,LONG,49,51,"la-ok");p.line("mid",[[0,50],[LONG,50]],"la-da");p.line("dead",[[0,47.5],[LONG,47.5]],"la-bd");for(let i=0;i<5;i++){const x=ROUNDS[S.r].of[i];if(!x){p.drop("g"+i,"w"+i);continue}const past=S.run&&S.t>x[0]+.5;p.line("g"+i,[[x[0],52.8],[x[0],47.2]],"la-fl"+(past?" la-lo":x[1]>0?" la-up1":""));p.word("w"+i,x[0],52.8,(x[1]>0?"▲ ":"▼ ")+x[2],"la-fw"+(past?" la-lo":""),i===ROUNDS[S.r].of.length-1&&x[0]>10?6:0,-6-(i%2?12:0),x[0]>10?"middle":"start")}
    p.line("f",S.log.length?S.log:[[0,50]],"la-l");p.dot("now",S.run?S.t:S.log.length?S.log[S.log.length-1][0]:0,clamp(S.f,47.2,52.8),5.5,"la-n")}
};

// ---------- 4. The wind tunnel: twelve measurements on a map that nobody has seen yet
const BESTC=P.CP.max,rotor={
  id:"rotor",year:1896,stars:[.85,.95,.99],best:BESTC,act:"shoot",shots:12,L:[2,14],B:[-4,16],
  start:()=>({l:3,b:8,l1:3,b1:8,a:0,pts:[],left:12,top:0,smoke:0}),
  knobs:[{id:"l",kind:"slide",min:2,max:14,step:.1,label:"Speed of the tip",val:S=>`${f(S.l)} × wind`},{id:"b",kind:"slide",min:-4,max:16,step:.2,label:"Turn of the blades",val:S=>`${f(S.b).replace("-","−")}°`}],
  step(S,dt){S.l1=toward(S.l1,S.l,dt,.35);S.b1=toward(S.b1,S.b,dt,.25);S.a+=S.l1*.9*dt;S.flash=Math.max(0,(S.flash||0)-dt)},
  ready:S=>S.left?"":"The wind tunnel is closed for today.",
  note(S){const c=Math.max(0,P.cp(S.l,S.b));S.pts.push([S.l,S.b,c]);S.left--;S.flash=.6;best(S,c/BESTC);if(!S.last||c>=S.last.c)S.last={l:S.l,b:S.b,c};S.c=c},
  live:S=>S.pts.length?S.c/BESTC:0,share:S=>S.pts.length?S.c:0,
  reads:S=>[["Measured",S.pts.length?f(100*S.c):"–","%"],["Still",String(S.left),"to go",S.left<3&&S.top<.85]],ring:"of the wind’s power",
  hint(S){const n=S.pts.length;if(!n)return"Move the point on the map, then measure. Each measurement lights up its surroundings. Where does the rotor catch most?";const[a,b]=S.pts.slice(-2),z=S.pts[n-1],q=S.pts.reduce((m,x)=>x[2]>m[2]?x:m);
    if(!S.left)return S.top>=.99?"You found the top of the hill!":"No measurements left. Shall we open the whole map?";if(z[2]<=0)return"Here the rotor brakes instead of driving. Look elsewhere.";if(S.top>=.99)return"You found the top of the hill! There is no better place on this map.";
    if(n>1&&z[2]<a[2]&&b)return"Less than before. The hill goes up the other way.";if(q[0]<6)return"A slow rotor lets much wind slip through between its blades. Try it faster.";if(q[1]>5)return"The blades stand too steeply for this speed. Turn them flatter.";return"You are on the hill. Small steps now."},
  chart:{x:[2,14],y:[-4,16],xt:[2,4,6,8,10,12,14],yt:[0,5,10,15],fy:v=>v+"°",xl:"Speed of the tip over speed of the wind",yl:"Turn of the blades",label:"Map of the power of the rotor over the speed of its tip and the turn of its blades. Lighter is more."},
  draw(p,S,end){p.line("h",[[2,S.b],[14,S.b]],"la-hr");p.line("v",[[S.l,-4],[S.l,16]],"la-hr");for(let i=0;i<12;i++){const q=S.pts[i];if(!q){p.drop("p"+i);continue}p.dot("p"+i,q[0],q[1],4.5,"la-pt"+(S.last&&q[2]===S.last.c?" la-top":""))}if(end)p.word("peak",P.CP.at[0],P.CP.at[1],"✕","la-pk",0,5,"middle");p.dot("now",S.l,S.b,9,"la-aim")}
};

// ---------- 5. Hydrogen from the wind: ten stacks, a real week
export const WEEKBEST=P.weekBest();const SPEED=56/45,cells={
  id:"cells",year:2025,stars:[.8,.93,.97],best:1,act:"go",long:56,
  start:()=>({t:0,n:4,on:[],run:false,h2:0,kwh:0,log:[],way:[],top:0,trips:0,w:P.windAt(0),load:0}),
  knobs:[{id:"n",kind:"slide",min:0,max:10,step:1,label:"Stacks that run",val:S=>`${S.n} of 10`}],
  // S.on = for each running stack the hours that it still warms up
  step(S,dt){
    if(!S.run){S.flick=(S.flick||0)+dt;return}let left=Math.min(56-S.t,dt*SPEED);
    while(left>1e-9){const h=Math.min(.05,left);left-=h;S.t+=h;S.w=P.windAt(S.t);if(S.alarm>0)S.alarm-=h/SPEED;const want=S.alarm>0?0:S.n;while(S.on.length<want)S.on.push(P.PARK.cold);S.on.length=Math.min(S.on.length,want);
      const cold=S.on.filter(x=>x>0).length,o=P.park(S.w,S.on.length,cold);S.load=o.load;if(o.starve){S.on.length=0;S.alarm=1.1;S.trips++;S.n=0;S.tripAt=S.t;S.load=0}else{S.h2+=o.h2*h*2;S.kg=S.h2*P.PARK.cold*P.PARK.MW*1000;S.now=o.h2;S.eats=Math.min(S.w,S.on.length/10);S.kwh+=S.eats*h*3*P.PARK.MW*1000}S.on=S.on.map(x=>Math.max(0,x-h*3));}
    S.way.push([S.t,S.on.length]);if(S.t>=56-1e-6){S.run=false;S.done=1;S.top=S.h2/WEEKBEST.h2}
  },
  go(S){Object.assign(S,cells.start(),{n:Math.max(1,S.n),top:S.top,run:true});S.t=0},
  live:S=>S.run?S.t/56:S.top,share:S=>S.top,
  reads:S=>[["Hydrogen",f((S.kg||0)/1000,1),/*t*/"tonnes"],["Load of a stack",S.on.length?String(pc(Math.min(1,S.load))):"0","%",S.run&&(S.alarm>0||S.on.length>0&&S.load<.26)]],ring:"of the best possible",busy:"The week is running",dial:S=>S.run?`day ${Math.min(7,Math.floor(S.t/8)+1)}`:S.top?`${Math.round(100*S.top)}%`:"–",
  hint(S){if(S.done&&!S.run)return S.top>=.97?"Hardly anybody could do better: you saw the wind coming.":S.top>=.93?"Very good! The rest lies in the calm hours: switch off just before they come, and on again early.":"A good week’s work. Look at the calm hours: there the alarm stopped you, or too few stacks were running.";
    if(!S.run)return"The wind of a real week is waiting. Each stack takes a tenth of the full wind, and none may fall below a fifth of its load. The line shows the forecast.";
    if(S.alarm>0)return"Alarm! Below a fifth of the load too much hydrogen gets into the oxygen. All stacks stop and must start cold.";const a=P.windAt(S.t+1.5)*10,n=S.on.length;if(n&&a/n<.24)return"The wind drops! Fewer stacks, quickly.";if(n&&S.load>1.02)return"More wind than your stacks can take. Switch more of them on.";if(!n)return P.windAt(S.t+.6)>.03?"There is wind again. Start some stacks.":"Calm. Nothing to do for a moment.";
    return S.load>.75&&n<10?"With more stacks each one has less to do, and each kilogram costs less power.":"Good. Keep the wind inside the band."},
  chart:{x:[0,56],y:[0,1.02],xt:[1,9,17,25,33,41,49],yt:[0,.5,1],fx:v=>["10 April","11","12","13","14","15","16"][(v-1)/8],fy:v=>pc(v)+"%",xl:"",yl:"Wind power, share of its highest value",label:"Wind power on land in western Denmark in seven days from 10 April 2025, and the band in which the running stacks can work."},
  draw(p,S,end){const w=p.o.wind||=curve(P.windAt,0,56,224);if(S.way.length||S.on.length||!S.run){const m=S.run||S.way.length?S.way:[],W=m.length?m:[[0,S.n]],hi=[],lo=[];for(let i=0;i<W.length;i++){const[a,n]=W[i];if(i&&W[i-1][1]!==n){hi.push([a,W[i-1][1]/10]);lo.push([a,W[i-1][1]*.02])}else if(i&&i<W.length-1&&W[i+1][1]===n)continue;hi.push([a,n/10]);lo.push([a,n*.02])}if(!S.run&&!S.way.length){hi.push([56,S.n/10]);lo.push([56,S.n*.02])}p.shape("band",[...hi,...lo.reverse()],"la-ok")}
    p.line("fore",w,"la-tr");p.line("wind",S.t>0?[...w.filter(q=>q[0]<S.t),[S.t,S.w]]:[[0,S.w]],"la-l");if(end)p.line("best",WEEKBEST.path.map((n,k)=>[k/2,n/10]),"la-da");if(S.run)p.line("cur",[[S.t,0],[S.t,1.02]],"la-hr");p.dot("now",S.t,S.w,5.5,"la-n")}
};

// ---------- 6. Ammonia: three beds, three coolers
export const HABER=(()=>{let T=[719,705,681],y=P.loop(T).y;for(let step=8;step>.2;step/=2)for(let more=true;more;){more=false;for(let i=0;i<3;i++)for(const d of[-step,step]){const U=T.slice();U[i]+=d;const r=P.loop(U);if(r.hot<=P.LOOP.tMax&&r.y>y+1e-9){y=r.y;T=U;more=true}}}return{T,y}})();
const C0=273.15,haber={
  id:"haber",year:1913,stars:[.92,.97,.988],best:HABER.y,act:"note",
  start:()=>({T1:375,T2:375,T3:375,R:[375,375,375],o:P.loop([375,375,375].map(t=>t+C0)),pts:[],top:0,flow:0}),
  knobs:[1,2,3].map(i=>({id:"T"+i,kind:"slide",min:330,max:500,step:1,label:["First bed","Second bed","Third bed"][i-1],val:S=>`${Math.round(S["T"+i])} °C`})),
  step(S,dt){S.flow+=dt;const was=S.R.join();S.R=S.R.map((r,i)=>{const t=S["T"+(i+1)],n=toward(r,t,dt,.3);return Math.abs(n-t)<.15?t:n});if(S.R.join()!==was)S.o=P.loop(S.R.map(t=>t+C0));S.hot=S.o.hot-C0;S.ok=S.o.hot<=P.LOOP.tMax+.05;S.still=S.R.every((r,i)=>r===S["T"+(i+1)])},
  ready:S=>S.ok?S.still?"":"Wait until the beds have their temperature.":"Too hot: the catalyst would be ruined. Cooler, please.",
  note(S){S.pts.push([...S.R,S.o.y]);best(S,S.o.y/haber.best);S.last={T:S.R.slice(),y:S.o.y,z:S.o.z,hot:S.hot}},
  live:S=>S.ok?S.o.y/haber.best:0,share:S=>S.ok?S.o.y:0,
  reads:S=>[["Hottest place",f(S.hot??0,0),"°C",!S.ok],["Ammonia",f(made(S.o.z),0),"kg an hour"]],ring:"ammonia at the end",
  hint(S){if(!S.ok)return"Too hot! Above 530 °C the catalyst is ruined. Let the bed start cooler.";const e=S.o.ends,q=e.map(([T,y])=>P.balance(T)-y),i=q.findIndex(x=>x>.022);
    if(S.top>=.988)return"The best there is, with this catalyst and this pressure.";const cold=[0,1,2].find(k=>S.o.lines[k][40][1]-S.o.lines[k][0][1]<[.045,.03,.02][k]);
    if(S.o.y/haber.best>.985)return"Nearly there. Try each bed a few degrees up and down.";if(cold===0)return"In the first bed hardly anything happens: too cold, too slow. Let it start hotter.";if(i>=0)return["The first bed does not reach the line of balance: it is too slow. Let it start a little hotter.","The second bed does not reach the line of balance: it is too slow. Let it start a little hotter.","The third bed does not reach the line of balance: it is too slow. Let it start a little hotter."][i];
    return"Every bed runs up to the line of balance and stops there. Lower on the temperature scale that line lies higher: let the later beds start cooler than the first."},
  chart:{x:[320,550],y:[.02,.24],xt:[350,400,450,500,550],yt:[.05,.1,.15,.2],fy:v=>pc(v)+"%",xl:"Temperature of the gas, °C",yl:"Ammonia in the gas",label:"Share of ammonia over temperature: the gas climbs in each bed, is cooled, and climbs again. The curve is the balance that no catalyst can pass."},
  draw(p,S){const b=p.o.bal||=curve(t=>P.balance(t+C0),345,550,60).filter(q=>q[1]<.24),g=p.o.fast||=curve(z=>z,.0,.17,24).map(([z])=>[P.fastest(z)-C0,P.mix(z).nh3]).filter(q=>q[0]>320&&q[0]<550);
    p.box("hot",530,550,.02,.24,"la-no");p.line("fast",g,"la-da");p.line("bal",b,"la-l2");p.word("balw",478,P.balance(478+C0),/*t*/"balance","la-q",7,-4);p.word("fw",g[g.length-1][0],g[g.length-1][1],/*t*/"fastest","la-q",-4,-4,"end");
    const L=S.o.lines;let y=P.LOOP.feed.nh3;for(let i=0;i<3;i++){const l=L[i].map(q=>[q[0]-C0,q[1]]);p.line("k"+i,i?[[L[i-1][40][0]-C0,L[i-1][40][1]],[l[0][0],l[0][1]]]:[[320,y],[l[0][0],y]],"la-co");p.line("b"+i,l,"la-l")}for(let i=0;i<3;i++){const l=L[i];p.dot("h"+i,l[0][0]-C0,l[0][1],8,"la-hd");p.word("n"+i,l[0][0]-C0,l[0][1],String(i+1),"la-hn",0,4,"middle")}}
};
// kg of ammonia an hour from kmol made for each kmol of feed
const FEED=P.LOOP.flow/P.molar(P.LOOP.feed);export const made=z=>z*FEED*P.LOOP.mass.nh3;

// the four experiments with their own equations (e-*.js) stand between the others in the order of their story
export const X={wheel,steam,grid,rotor,cells,haber,farm,torch,sun,pile,arc,silent,star},ORDER=["wheel","steam","silent","rotor","arc","haber","pile","farm","grid","star","torch","cells","sun"];
export const starsOf=(id,top)=>X[id].stars.filter(s=>top>=s-1e-9).length;
