import{$D,$P}from"../i18n.js";// Defend the coast. A storm flood that really happened (storms.js) climbs on the map to the heights that were measured, and the crews of the player raise the dikes of its places.
// Real: the days and their hours, the wind, the heights of the water, and how much earth a dike takes. Rules of the game: how many crews there are and how fast they work, how high the banks stand at the beginning,
// that a crew comes from the safest dike, that the water rises everywhere in the same rhythm, how long the storm lasts on the screen, and the stars. The first half of this file knows nothing of the page (tests/flood.test.mjs).
import {STORMS,FOOT,field,hold,free} from "./storms.js";

// The dikes of Lolland, built after the flood of 1872: 1.73 million m3 of earth for 62 km, 12 feet (3.75 m) high. So a metre of dike took 28 m3. Sections of the same shape grow with the square of their height.
export const LOLLAND={m3:1.73e6,km:62,high:3.75,s:["⁦Kjeld Hansen, Det tabte land⁩","https://www.dettabteland.dk/lollandfalstermoen/saksfjed.pdf"]};
const PER=LOLLAND.m3/(1000*LOLLAND.km),UP=LOLLAND.high;
export const earth=h=>PER*(h/UP)**2,tall=a=>UP*Math.sqrt(a/PER);

// How much higher the sea around the southern belts stands at the end of the century (2071 to 2100, against 1981 to 2010), and how often a flood that comes once in 20 years today comes in 20 years then
export const LATER={s:["⁦DMI, Klimaatlas 2025⁩","https://download.dmi.dk/Research_Projects/klimaatlas/v2025a/kommune_reports/DMI_Klimaatlas_v2025a_Denmark-report.pdf"],sea:[["انبعاثات منخفضة",.39,9],["انبعاثات متوسطة",.47,15],["انبعاثات عالية جدًا",.64,39]]};

const MUS="https://www.marmus.dk/images/pdf/download/Da%20vandene%20steg.pdf",KDI=["إحصاءات المياه العالية الدنماركية 2024","https://mst.dk/media/ikykmzej/hoejvandsstatistikker-2024-05-11-2024.pdf"];
// at: [place, the area of the game that it lies in, where its picture stands beside it: to the right and down, in parts of its size]. bank: how high it is protected at the beginning, in metres. from: the same for single places. w: what the clock and the wind say from a part of the storm on:
// [part, clock, words, the wind comes from (degrees: 45 = northeast), its force on the picture 0 to 1]
export const PLAYS={
  "1872":{crews:3,sec:38,rate:1.8,bank:1,from:[["رودبي",8*FOOT]],at:[["كولدينغ",6,-1,-.3],["سوندربورغ",7,-.5,1],["مارستال",8,-.1,1],["كورسور",9,0,-1],["رودبي",10,-.3,1],["غيدسر",10,.3,1],["كوغه",11,.9,-.4]],
    w:[[0,"11 نوفمبر 1872","منذ أيام تدفع ريح غربية الماء إلى بحر البلطيق. والآن الجو شبه ساكن.",270,.15],[.1,"12 نوفمبر","الريح تتحول إلى الشمال الشرقي وتصير عاصفة. وكل ذلك الماء يعود.",45,.7],[.34,"12 نوفمبر، ليلًا","المضايق أضيق من اللازم. والماء يتكدّس أمامها.",45,.85],[.56,"13 نوفمبر، صباحًا","إعصار: ⁨120 km⁩ في الساعة أو أكثر، من الشمال الشرقي مباشرة.",45,1],[.8,"13 نوفمبر، بعد الظهر","الماء عند أعلى مستوى له.",45,1],[.93,"13 نوفمبر، ليلًا","مرّت أعلى نقطة. والماء ينخفض.",45,.5]],
    start:"لدى رودبي سدّ من 8 أقدام، وللأماكن الأخرى ساتر من متر واحد.",s:[["Marstal Maritime Museum",MUS],["Lex","https://lex.dk/stormfloden_den_13._november_1872"],["⁦Videnskab.dk⁩","https://videnskab.dk/forskerzonen/naturvidenskab/stormfloden-i-1872-kan-hjaelpe-os-med-at-forstaa-hvilken-fremtid-klimaforandringerne"]]},
  "2023":{crews:2,sec:32,rate:.42,bank:1.7,from:[["أوبنرو",1.78],["هادرسليف",1.81],["سوندربورغ",1.84],["رودفيغ",1.54]],at:[["هادرسليف",7,.4,-1],["أوبنرو",7,-1,0],["سوندربورغ",7,.5,1],["رودفيغ",10,.6,1]],
    w:[[0,"19 أكتوبر 2023","منذ أيام تدفع ريح غربية الماء إلى بحر البلطيق. والآن تتحول الريح إلى الشرق. التوقعات: فيضان يأتي مرة كل 100 سنة.",90,.2],[.1,"20 أكتوبر","الريح الشرقية تشتدّ وتعيد الماء.",90,.55],[.4,"20 أكتوبر، مساءً","عاصفة من الشرق تدفع الماء نحو سواحل الدنمارك وألمانيا.",90,1],[.66,"ليلة 21 أكتوبر","بُعيد منتصف الليل ينفجر في أوبنرو أنبوب مملوء بالماء طوله ⁨1.2 km⁩. كان قد مُدّ لصدّ البحر.",90,1],[.93,"21 أكتوبر، صباحًا","مرّت أعلى نقطة. والماء ينخفض.",90,.4]],
    start:"كل مكان آمن من فيضان يأتي مرة كل 20 سنة.",s:[["Lex","https://lex.dk/stormfloden_den_20._oktober_2023"],["DMI في Kvant","https://tidsskrift.dk/KVANT/article/download/168530/209386/377018"],["SMHI","https://www.smhi.se/kunskapsbanken/oceanografi/hogvattenhandelser-i-sverige/stormflod-under-babet-oktober-2023"],["Aabenraa Kommune","https://aabenraa.dk/om-kommunen/english/information-about-the-flooding-in-aabenraa/information-about-the-flooding-in-aabenraa/update-after-the-storm-surge-in-aabenraa-kommune"],["Ingeniøren","https://ing.dk/artikel/bitter-erkendelse-i-beredskaber-bristede-watertubes-gav-falsk-tryghed"],KDI]}
};
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},WALK=.5;
export const swell=u=>ease((u-.1)/.74)*(1-.45*ease((u-.93)/.07));         // the rhythm of the water: how much of its height it has reached at a part of the storm
export const starsOf=(held,of)=>held===of?3:held>=of-1?2:held>=of/2?1:0;
// The storm on the sea of its day (sea = 0) or on a higher one. send(i): a crew goes to a place. The main game (four/flood.js) lets other companies help: rivals = the numbers of their companies, one crew each; rate: how fast a crew works there
export function createFlood(id,{sea=0,rivals=[],rate=PLAYS[id].rate}={}){
  const p=PLAYS[id],storm=STORMS.find(s=>s.id===id),P=p.at.map(([n,a,sx,sy])=>{const g=storm.at.find(x=>x[0]===n),d=(p.from.find(x=>x[0]===n)||[])[1]??p.bank;return{n,area:a,side:[sx,sy],x:g[1],y:g[2],real:g[3],top:g[3]+sea,start:d,dike:d,earth:earth(d),by:[0,0,0,0],water:sea,lost:0}});
  const C=[...Array.from({length:p.crews},(_,i)=>({i,own:0,at:-1,from:-1,till:0})),...rivals.map((own,k)=>({i:p.crews+k,own,at:-1,from:-1,till:0}))],mine=C.filter(c=>!c.own);let u=0,moved=0,over=false;
  const go=(c,i)=>{c.from=c.at;c.at=i;c.till=u*p.sec+WALK;return c};
  return{id,p,storm,sea,P,C,mine,go,get u(){return u},get over(){return over},get moved(){return moved},get held(){return P.filter(x=>!x.lost).length},get stars(){return starsOf(P.filter(x=>!x.lost).length,P.length)},
    // the earth that this storm asks for: for a metre of coast at every place
    need:P.reduce((s,x)=>s+Math.max(0,earth(x.top)-earth(x.start)),0),
    at:i=>mine.filter(c=>c.at===i).length,room:i=>P[i].dike-P[i].water,
    // a free crew, else the one at the safest dike. Gives the crew, or nothing when it cannot be
    send(i){if(over||P[i].lost)return null;let c=mine.find(c=>c.at<0);if(!c){let b=-1e9;for(const x of mine)if(x.at!==i){const m=P[x.at].dike-P[x.at].water;if(m>b){b=m;c=x}}}return c?go(c,i):null},
    tick(dt){
      if(over)return[];const gone=[];u=Math.min(1,u+dt/p.sec);const t=u*p.sec,k=swell(u);
      for(const c of C)if(c.at>=0&&t>=c.till&&u<.93){const e=rate*Math.min(dt,t-c.till);P[c.at].earth+=e;P[c.at].by[c.own]+=e;if(!c.own)moved+=e;P[c.at].dike=tall(P[c.at].earth)}
      P.forEach((x,i)=>{x.water=sea+x.real*k;if(!x.lost&&x.water>x.dike){x.lost=Math.max(u,1e-6);gone.push(i);for(const c of C)if(c.at===i){c.from=i;c.at=-1}}});
      if(u>=1)over=true;return gone;
    }};
}
// The field of the water on the map (64 x 62 cells): what was measured, only where the nearest dikes have broken. all: as if there were no dike
export function waters(id,w=64,h=62,[x0,y0,x1,y1]=[-190,-172,200,205]){
  const s=STORMS.find(x=>x.id===id),top=field(s,w,h),near=field({at:s.at.map(x=>[x[0],x[1],x[2],1])},w,h),P=PLAYS[id].at.map(([n])=>s.at.find(x=>x[0]===n)),n=P.length,W=new Float32Array(w*h*n),out=new Float32Array(w*h);
  for(let j=0,q=0;j<h;j++)for(let i=0;i<w;i++,q++){const x=x0+(i+.5)/w*(x1-x0),y=y1-(j+.5)/h*(y1-y0);let b=0;for(let k=0;k<n;k++){const d=(x-P[k][1])**2+(y-P[k][2])**2+4;b+=W[q*n+k]=1/(d*d)}for(let k=0;k<n;k++)W[q*n+k]/=b}
  return(open,k,sea=0)=>{for(let q=0;q<out.length;q++){if(!near[q]){out[q]=0;continue}let m=0;for(let j=0;j<n;j++)m+=W[q*n+j]*open[j];out[q]=(top[q]*k+sea*near[q])*Math.min(1,m*1.15)}return out};
}

// ---------- the play on the map
import {listing} from "./join.js";
import {ic,star} from "./icons.js";
import {sound} from "../../../../assets/js/game/sound.js";
const el=h=>{const d=document.createElement("div");d.innerHTML=$D(h);return d.firstElementChild},A=([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${$D(n)}</a>`,links=l=>listing(l.map(A)),crews=n=>n===1?"فريق واحد":`${$P(n,"فريق واحد|فريقان|# فِرق|# فريقًا")}`,m3=x=>Math.round(x).toLocaleString("en-US");
const left=x=>x>=.995?`⁦${$D(x.toFixed(1))} m⁩`:`⁦${$D(Math.max(1,Math.round(100*x)))} cm⁩`,stars=n=>`<span class="g-3s df-st" role="img" aria-label="${$D(n)} من 3 نجوم">${[0,1,2].map(i=>star(i<n)).join("")}</span>`;
const VW=76,VH=46,BASE=42;
// o: {app, stage, calm, id, sea: metres above the sea of the day, own: {m, words: whose Earth} the sea of the player's Earth or null, ask: words above the first button, pad, see, won(result, storm): html on what it brings, back(result or null), home: words of the last button, say, stakes: html under the words on the storm}
// The main game (four/storm.js) also gives make(): its own storm with the crews of the rivals; once: this storm counts, so it is played once and on the sea of its day; team: words of the button that leaves it to the computer;
// tag(place): html on its picture; homes(place): words on whose homes stand there; mark(company): html of a rival's crew; also(place): words on the rivals who work there
export function openFlood(o){
  const app=o.app,map=()=>o.stage.map&&!o.stage.map.flat?o.stage.map:null,q=(s,b=e)=>b.querySelector(s),calm=o.calm();
  const make=()=>o.make?o.make():createFlood(o.id,{sea});let sea=o.sea||0,F=make(),phase="",gone=false,raf=0,last=0,wetAt=0,sayAt=0,drawAt=0,open=F.P.map(()=>0),fill=null,laid="",still=0,seen="",result=null,windAt=-1,naked=false;
  // the wind: thin strokes that fly over the map in its direction
  const at=(i,k)=>(i*k)%101/101,over=el(`<div class="df-ws" aria-hidden="true"><div>${Array.from({length:34},(_,i)=>`<i style="left:${(100*at(i,37)).toFixed(0)}%;top:${(100*at(i,61)).toFixed(0)}%;width:${Math.round(56+80*at(i,29))}px;--t:${(.8+.7*at(i,17)).toFixed(2)}s;--a:${(-1.5*at(i,83)).toFixed(2)}s"></i>`).join("")}</div></div>`);
  const field1=el('<div class="df-on"><svg class="df-ln" aria-hidden="true"></svg></div>'),e=el("<section class=\"er-pn df-pn\" role=\"region\" aria-label=\"دافع عن الساحل\"></section>");
  app.append($D(over),$D(field1),$D(e));app.classList.add("insea","df");const names=app.querySelector(".g-names");if(names)names.inert=true;
  // a place: its dike cut through, the water in front of it and a house behind
  let B=[];
  function build(){sayAt=0;for(const b of B)b.el.remove();const lo=Math.max(0,Math.min(...F.P.map(x=>x.start))-(F.p.bank>1.5?.45:1)),hi=Math.max(...F.P.map(x=>x.top))+.35,y=h=>BASE-(BASE-5)*(h-lo)/(hi-lo),wide=h=>2.2+17*(h-lo)/(hi-lo);
    B=F.P.map((x,i)=>{const b=el(`<button type="button" class="df-k" data-i="${i}"><span class="df-v"><svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true"><path class="h" d="M56 ${BASE}v-9l6.500-5.500L69 ${BASE-9}v9z"/><path class="d"/><path class="g" d="M0 ${BASE}h${VW}v4H0z"/><path class="w"/><path class="s"/></svg><span class="df-c"></span>${o.tag?$D(o.tag(x)):""}</span><b>${$D(x.n)}</b><small></small></button>`);field1.append($D(b));return{el:b,x,i,y,wide,d:q(".d",b),w:q(".w",b),s:q(".s",b),t:q("small",b),c:q(".df-c",b),n:"",px:0,py:0,txt:""}});laid="";still=0;seen=""}
  function draw(){
    for(const k of B){const{x,y,wide}=k,yd=y(x.dike),yw=Math.min(BASE,y(x.water)),b=wide(x.dike),at=h=>31-2.2-(b-2.2)*(y(h)-yd)/Math.max(.01,BASE-yd);
      k.d.setAttribute("d",`M${(31-b).toFixed(1)} ${BASE}L28.800 ${yd.toFixed(1)}H33.200L${(31+b).toFixed(1)} ${BASE}z`);
      const e1=x.lost?VW:Math.max(0,at(Math.min(x.water,x.dike)));k.w.setAttribute("d",yw>=BASE-.05?"M0 0":x.lost?`M0 ${yw.toFixed(1)}H${VW}V${BASE+4}H0z`:`M0 ${yw.toFixed(1)}H${e1.toFixed(1)}L${(31-b).toFixed(1)} ${BASE}H0z`);k.s.setAttribute("d",yw>=BASE-.05?"M0 0":`M0 ${yw.toFixed(1)}H${e1.toFixed(1)}`);
      const r=x.dike-x.water,lim=F.p.bank>1.5?.1:.35,busy=F.at(k.i),near=!x.lost&&F.u>.1&&F.u<.86&&r<lim;k.el.classList.toggle("lost",!!x.lost);k.el.classList.toggle("near",near);k.el.classList.toggle("at",busy>0);
      const txt=x.lost?/*t*/"مغمورة":phase==="end"&&F.over?/*t*/"صمدت":`المتبقي: ${$D(left(r))}`;if(txt!==k.txt){k.txt=txt;k.t.textContent=$D(txt)}const guests=F.C.filter(c=>c.own&&c.at===k.i).map(c=>c.own),who=busy+"."+guests;if(who!==k.n){k.n=who;k.c.innerHTML=ic("crew",15).repeat(busy)+(o.mark?guests.map(o.mark).join(""):"")}
      const nm=`${k.i+1}. ${x.n}`,lab=`${nm}: ${x.lost?/*t*/"مغمورة":`الماء يقف تحت قمة السدّ بـ ${$D(left(r))}`}${busy?`،‏ ${$D(crews(busy))} في العمل`:""}${o.also?o.also(guests):""}${o.homes?". "+o.homes(x):""}${phase==="run"&&!x.lost?". أرسل فريقًا":""}`;if(sayAt===0)k.el.setAttribute("aria-label",$D(lab))}
    sayAt=(sayAt+1)%(calm?4:30);
  }
  // where the pictures of the places stand: above their place on the map, moved apart where they would cover each other. Without the living map they stand in rows
  function place(){
    const m=map(),{w:W,h}=free(app,e),low=h-6;if(!B.length||low<60)return;const w=B[0].el.offsetWidth,tall=B[0].el.offsetHeight,P=B.map((k,i)=>{if(m)return m.project(k.x.x,k.x.y,.9);const c=Math.min(B.length,Math.max(2,Math.floor((W-12)/(w+10))));return[(W-(c-1)*(w+10))/2+i%c*(w+10),30+tall+Math.floor(i/c)*(tall+18)]});
    const key=P.map(p=>p[0].toFixed(0)+","+p[1].toFixed(0)).join()+W+low+w+tall;if(key===laid)return;if(key!==seen){seen=key;still=0;if(!calm&&laid===""&&phase!=="run"){field1.classList.remove("in");return}}else if(++still<4&&laid===""&&!calm&&phase!=="run")return;
    laid=key;const T=P.map(([x,y],i)=>m?[x+B[i].x.side[0]*(w/2+12),y+B[i].x.side[1]*(tall/2+14)]:[x,y-tall/2-13]),Q=T.map(p=>[...p]),g=5;
    for(let n=0;n<160;n++){for(let i=0;i<Q.length;i++){Q[i][0]+=(T[i][0]-Q[i][0])*.05;Q[i][1]+=(T[i][1]-Q[i][1])*.05;for(let j=i+1;j<Q.length;j++){const dx=Q[j][0]-Q[i][0],dy=Q[j][1]-Q[i][1],ox=w+g-Math.abs(dx),oy=tall+g-Math.abs(dy);if(ox>0&&oy>0){if(ox<oy*1.15){const s=(dx<0?-1:1)*ox/2;Q[i][0]-=s;Q[j][0]+=s}else{const s=(dy<0?-1:1)*oy/2;Q[i][1]-=s;Q[j][1]+=s}}}}
      for(const p of Q){p[0]=Math.min(W-w/2-4,Math.max(w/2+4,p[0]));p[1]=Math.min(low-tall/2,Math.max(tall/2+8,p[1]))}}
    B.forEach((k,i)=>{k.px=Q[i][0];k.py=Q[i][1];k.el.style.transform=`translate(${(Q[i][0]-w/2).toFixed(1)}px,${(Q[i][1]-tall/2).toFixed(1)}px)`});
    q(".df-ln",field1).innerHTML=$D(m?P.map(([x,y],i)=>`<path d="M${Q[i][0].toFixed(1)} ${Q[i][1].toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`).join(""):"");field1.classList.add("in");
  }
  // the water of the map: it comes only where a dike has broken, and in the end it can be seen without any dike
  function paint(){const m=map();if(!m)return;fill=fill||waters(o.id);const sec=F.p.sec;F.P.forEach((x,i)=>{open[i]=naked?1:x.lost?Math.min(1,(F.u-x.lost)*sec/1.1+.15):0});m.rise.to(0,{at:1,cells:fill(open,phase==="end"?1:swell(F.u),sea),quick:8}).catch(()=>{})}
  function wind(){const W=F.p.w;let i=W.length-1;while(i&&F.u<W[i][0])i--;if(phase==="ask")i=0;if(i===windAt)return;windAt=i;const[,clock,words,deg,f]=W[i];over.style.setProperty("--f",phase==="end"?.12:f);over.style.setProperty("--w",`${deg+90}deg`);sound.gale&&sound.gale(phase==="run"?f:0);
    if(phase==="run"){q(".df-t").textContent=$D(clock);q(".df-w span").textContent=$D(words);q(".df-w svg").style.transform=`rotate(${deg+90}deg)`}}
  const helmets=()=>{const h=q(".df-cr");if(h)h.innerHTML=$D(F.mine.map(c=>`<i class="${c.at<0?"":"off"}">${$D(ic("crew",20))}</i>`).join(""))};
  // a crew runs over the map from one dike to the next
  function run(c){if(calm)return;const a=c.from>=0?B[c.from]:null,b=B[c.at],x=el(`<i class="df-fx${c.own?` c${c.own}`:""}" aria-hidden="true">${$D(ic("crew",18))}</i>`),p=a?[a.px,a.py]:(({w,h})=>[w/2,h-8])(free(app,e));field1.append($D(x));x.animate([{transform:`translate(${p[0]-15}px,${p[1]-15}px)`},{transform:`translate(${(p[0]+b.px)/2-15}px,${(p[1]+b.py)/2-49}px)`,offset:.5},{transform:`translate(${b.px-15}px,${b.py-15}px)`}],{duration:WALK*1000,easing:"ease-in-out"}).onfinish=()=>x.remove()}
  function send(i){if(phase!=="run")return;if(F.P[i].lost){sound.play("no");return}const c=F.send(i);if(!c){sound.play("no");return}sound.play("put");run(c);helmets();draw();q(".df-pn .er-src",app)&&q(".df-hint")&&q(".df-hint").classList.add("off")}
  function status(){const h=F.held,n=F.P.length;const t=h===n?`الأماكن الـ ${$D(n)} كلها صامدة`:`${$D(h)} من ${$P(n,"مكان واحد|مكانين|# أماكن|# مكانًا")} صامدة`;const b=q(".df-s b");if(b&&b.textContent!==t)b.textContent=$D(t);const g=q(".df-g i");if(g)g.style.transform=`scaleX(${F.u.toFixed(4)})`;const v=q(".df-e");if(v){const s=`⁦${$D(m3(F.moved))} m³⁩`;if(v.textContent!==s)v.textContent=$D(s)}}
  // where a dike breaks, a ring runs over the map
  function ring(i){const m=map();if(!m||calm)return;const[x,y]=m.project(F.P[i].x,F.P[i].y,.9),r=el('<i class="df-ri" aria-hidden="true"></i>');field1.prepend($D(r));r.animate([{transform:`translate(${x-60}px,${y-60}px) scale(.08)`,opacity:1},{transform:`translate(${x-60}px,${y-60}px) scale(1)`,opacity:0}],{duration:1100,easing:"ease-out"}).onfinish=()=>r.remove()}
  let note=0;const tell=(h,bad)=>{let n=q(".df-n",field1);if(!n){n=el('<p class="df-n"></p>');field1.append($D(n))}n.innerHTML=$D(h);n.className="df-n"+(bad?" bad":"");clearTimeout(note);note=setTimeout(()=>n.remove(),2300)};
  const chips=()=>[["",0,"بحر ذلك اليوم",""],...LATER.sea.map(([n,m])=>["",m,`⁦+${$D(Math.round(100*m))} cm⁩`,`2100، ${n}`]),...(o.own?[["own",o.own.m,`⁦+${$D(Math.round(100*o.own.m))} cm⁩`,`2100، ${o.own.words||"أرضك"}`]]:[])];
  const twice=()=>`السدّ الأعلى بمرتين يأخذ أربعة أضعاف التراب: ⁨${$D(PER.toFixed(0))} m³⁩ لكل متر من الساحل عند ⁨${$D(UP)} m⁩، كما في لولاند بعد ⁨1872 (${$D(A(LOLLAND.s))})⁩. الارتفاعات مقيسة، والفِرق قاعدة من قواعد اللعبة.`;
  function ask(){
    phase="ask";windAt=-1;app.classList.remove("df-run");e.classList.remove("df-end");naked=false;F=make();open=F.P.map(()=>0);fill=fill||null;build();
    e.innerHTML=`<div class="er-ph"><h2 tabindex="-1"><b>دافع عن الساحل</b></h2>${o.team?"":`<button type="button" class="er-bk" data-g="back">${($D(o.pass)||$D(o.home))||"رجوع"}</button>`}</div>${$D(o.ask)||""}
<p class="er-km">⁨<b>${$D(F.storm.day)}.</b>⁩ الماء قادم، حتى ${$D(Math.max(...F.P.map(x=>x.top)).toFixed(1))} متر. لديك <b>${$D(crews(F.mine.length))}</b>. انقر على مكان: يذهب فريق إليه ويرفع سدّه إلى أن ينادي مكان آخر بصوت أعلى. ${$D(F.p.start)}</p>${$D(o.stakes)||""}
${o.once?"":`<div class="df-o" role="group" aria-label="كم يرتفع البحر قبل العاصفة">${chips().map(([c,m,t,s])=>`<button type="button" data-m="${m}" class="${c}" aria-pressed="${Math.abs(m-sea)<.001}"><b>${$D(t)}</b>${s?`<small>${$D(s)}</small>`:""}</button>`).join("")}</div>`}
<div class="df-b"><button type="button" class="g-b df-go" data-g="go">${$D(ic("play",18))}ابدأ</button>${o.team?`<button type="button" class="g-b" data-g="back">${$D(o.team)}</button>`:""}${o.once?"":`<p class="er-src">${$D(twice())}</p>`}</div>`;
    wind();draw();paint();
  }
  function begin(b,keys){
    phase="run";F=make();build();wetAt=0;windAt=-1;app.classList.add("df-run");
    e.innerHTML=`<div class="er-ph"><h2 tabindex="-1"><b class="df-t"></b></h2>${o.once?"":`<button type="button" class="er-bk" data-g="ask">إيقاف</button>`}</div><p class="df-w" role="status"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 12h16M13 6l6 6-6 6"/></svg><span></span></p><div class="df-g" aria-hidden="true"><i></i><u style="left:84%"></u></div>
<div class="df-s"><span class="df-cr" aria-hidden="true"></span><b></b><span>التراب المنقول: ⁨<em class="df-e">0 m³</em>⁩ لكل متر</span></div><p class="er-src df-hint">انقر على المكان الذي يقترب فيه الماء من القمة. كلما ارتفع السدّ، كان نموّه أبطأ.</p>`;
    wind();helmets();status();draw();place();
    // who starts with the keyboard stands at the first place at once: the storm does not wait
    const one=keys&&B[0]?B[0].el:null;if(one)one.focus({preventScroll:true});if(!one||document.activeElement!==one)q("h2").focus({preventScroll:true});sound.play("horn");
  }
  function finish(){
    phase="end";windAt=-1;app.classList.remove("df-run");e.classList.add("df-end");const n=F.stars,h=F.held,N=F.P.length,lost=F.P.filter(x=>x.lost);if(!o.once)hold(o.id,n);result={id:o.id,sea,held:h,of:N,stars:n,lost:[...new Set(lost.map(x=>x.area))],kept:[...new Set(F.P.map(x=>x.area))].filter(a=>!lost.some(x=>x.area===a))};
    const more=createFlood(o.id,{sea:sea||.47}),base=createFlood(o.id),ratio=more.need/base.need,times=x=>x<1.95?`ترابًا أكثر بنسبة ${$D(Math.round(100*(x-1)))}%`:`${$D(x.toFixed(1))} أضعاف التراب`,back=o.won?o.won(result,F):"";
    e.innerHTML=`<div class="er-ph"><h2 tabindex="-1"><b>${h===N?"الساحل آمن":(h?`${$D(h)} من ${$D(N)} أماكن صمدت`:"كان البحر أقوى")}</b></h2>${o.once?"":$D(stars(n))}</div>${back?(o.once?$D(back):`<p class="df-br">${$D(back)}</p>`):""}
<div class="df-sc"><p>${h===N?`نقلت فِرقك ⁨${$D(m3(F.moved))} m³⁩ من التراب لكل متر من الساحل.`:(lost.length===1?`${$D(lost[0].n)} تحت الماء.`:`${$D(listing(lost.map(x=>x.n),"and"))} تحت الماء.`)} على بحر أعلى بـ ⁨${$D(Math.round(100*more.sea))} cm⁩ تتطلب العاصفة نفسها <b>${$D(times(ratio))}</b>${sea?"، بالأيدي نفسها":""}.</p>
<p><b>ما حدث فعلًا.</b> ${$D(F.storm.x)} <span>${$D(links([...F.p.s,...F.storm.s].filter((x,i,l)=>l.findIndex(y=>y[1]===x[1])===i)))}</span></p>
<p><b>في نهاية هذا القرن</b> الفيضان الذي يأتي اليوم مرة كل 20 سنة في مضيق فيمرن يصير عدد مرات مجيئه في 20 سنة ${$D(listing(LATER.sea.map(x=>x[2]),"or"))}: مع انبعاثات منخفضة أو متوسطة أو عالية جدًا. <span>${$D(A(LATER.s))}</span></p>${o.once?`<p>${$D(twice())}</p>`:""}</div>
<div class="df-b end"><button type="button" class="g-b df-go" data-g="${o.won?"back":"again"}">${o.won?($D(o.home)||"العودة إلى لعبتك"):`${$D(ic("undo",18))}مرة أخرى`}</button>${sea||o.once?"":`<button type="button" class="g-b" data-g="later">على بحر عام 2100</button>`}${map()?`<button type="button" class="g-b" data-g="naked" aria-pressed="false">بلا سدود</button>`:""}${o.once?"":`<button type="button" class="g-b" data-g="${o.won?"again":"back"}">${o.won?"مرة أخرى":($D(o.home)||"رجوع")}</button>`}</div>`;
    wind();draw();paint();sound.play(n?"star":"no");q("h2").focus({preventScroll:true});o.say&&o.say(o.once?`صمد ${$D(h)} من ${$P(N,"مكان واحد|مكانين|# أماكن|# مكانًا")}.`:`${$D(h)} من ${$D(N)} أماكن صمدت. ${$D(n)} من 3 نجوم.`);
  }
  function loop(t){
    if(gone)return;raf=requestAnimationFrame(loop);let dt=Math.min(.1,(t-last)/1000||0);last=t;place();
    if(phase!=="run"||document.hidden)return;if(F.u>.86||!F.held)dt*=2.2;const g=F.tick(dt);for(const c of F.C)if(c.own&&c.at!==c.seen){c.seen=c.at;if(c.at>=0)run(c)}
    for(const i of g){const x=F.P[i];ring(i);tell(`السدّ عند ${$D(x.n)} ينكسر`,true);sound.play("burst",0);o.say&&o.say(`السدّ عند ${$D(x.n)} ينكسر.`);if(!calm){o.stage.root.animate([{transform:"translate(0,0)"},{transform:"translate(5px,-3px)"},{transform:"translate(-4px,3px)"},{transform:"translate(2px,-1px)"},{transform:"translate(0,0)"}],{duration:380})}helmets()}
    if(!calm||t-drawAt>200){drawAt=t;draw();status();wind()}if(t-wetAt>130){wetAt=t;paint()}if(F.over)finish();
  }
  const act={go:begin,ask,again:ask,later(){sea=.47;ask()},naked(b){naked=!naked;b.setAttribute("aria-pressed",naked);b.classList.toggle("on",naked);paint()},back};
  e.addEventListener("click",x=>{const b=x.target.closest("button");if(!b)return;if(b.dataset.m!==undefined){sea=+b.dataset.m;sound.play("tap");const s=q(".df-o").scrollLeft;ask();q(".df-o").scrollLeft=s;q(`[data-m="${sea}"]`)?.focus({preventScroll:true});return}act[b.dataset.g]?.(b,x.detail===0)});
  field1.addEventListener("pointerdown",x=>{const b=x.target.closest(".df-k");if(b&&phase==="run"){x.preventDefault();b.focus({preventScroll:true});send(+b.dataset.i)}});field1.addEventListener("click",x=>{const b=x.target.closest(".df-k");if(b&&phase==="run"&&x.detail===0)send(+b.dataset.i)});
  const key=x=>{if(x.key==="Escape"){x.preventDefault();x.stopPropagation();if(o.once&&phase!=="end")return;phase==="run"?ask():back()}else if(phase==="run"&&/^[1-9]$/.test(x.key)&&F.P[x.key-1]){x.preventDefault();x.stopPropagation();send(x.key-1)}};addEventListener("keydown",key,true);
  function back(){if(gone)return;gone=true;grow.disconnect();cancelAnimationFrame(raf);clearTimeout(note);removeEventListener("keydown",key,true);sound.gale&&sound.gale(0);const m=map();if(m)m.rise.to(0,{quick:4}).catch(()=>{});e.remove();over.remove();field1.remove();app.classList.remove("df-run","df");if(names)names.inert=false;o.back(result)}
  const grow=new ResizeObserver(()=>{o.pad(free(app,e));still=0});ask();q("h2").focus({preventScroll:true});grow.observe(e);o.see(F.P.map(x=>[x.x,x.y]));raf=requestAnimationFrame(loop);
  return{el:e,back,begin,get phase(){return phase},get game(){return F},send,finish};
}
/* made by a program from /assets/js/game/flood.js, sha256 35aaa8ccec0cf614 */
