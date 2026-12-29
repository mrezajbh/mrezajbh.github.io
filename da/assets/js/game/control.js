import{$D,$P,$Z}from"../i18n.js";// The control room. A real week of the year 2025 comes hour by hour over a Denmark of the game, and one lever runs the whole country. The rules, the numbers and their sources: week.js.
// This file draws the wave of the hours, takes the hand of the player and says what happens. Rules of the picture: the forecast of the day before turns into what really comes one to seven hours ahead;
// each half of the band is coloured where it earns money; the smallest towns go dark first; the strokes of the wind show how strong it is, not from where it blows.
import {WEEK,CARBON,LOST,GREY,IDLE,unpack,country,weeks,createWeek,autopilot,best,stars,share,SHARE,gap,ahead,priceAt,pull,clock,light,facts} from "./week.js";
import {listing,signed} from "./join.js";
import {G} from "./data.js";
import {star} from "./faces.js";
import {face,turn} from "./cast.js";
import {ic} from "./icons.js";
import {sound} from "../../../../assets/js/game/sound.js";
import {free} from "./storms.js";
const el=h=>{const d=document.createElement("div");d.innerHTML=$Z($D(h));return d.firstElementChild},A=([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${$D(n)}</a>`,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const DAY=["Søndag","Mandag","Tirsdag","Onsdag","Torsdag","Fredag","Lørdag"],MON=["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"];
const HPS=2.6,GAIN=1.15,BUY="63,151,234",SELL="224,122,52",KEY="game1-control",AREAS=13;                                  // hours a second; how far the lever goes with the finger
export const DATA=["Energinet, Energi Data Service","https://www.energidataservice.dk/tso-electricity/Forecasts_Hour"],FLEX=["Ruhnau 2022","https://doi.org/10.1016/j.apenergy.2021.118194"];
const gw=x=>{x=Math.abs(x);return`${$D(x.toFixed(x<9.95?1:0))} GW`},mio=x=>`${x<=-.05?"−":""}${$D(Math.abs(x).toFixed(Math.abs(x)<9.95?1:0))} millioner €`,num=x=>Math.round(x).toLocaleString("en-US"),two=x=>String(x).padStart(2,"0");
// a day in words. English keeps its own short forms. Every other language takes the forms of its calendar from the browser, with a capital at the start unless the day stands in the middle of a sentence (mid)
const LANG=typeof document==="undefined"?"en":(document.documentElement.lang||"en").slice(0,2),FMTS={},fmt=(k,o)=>FMTS[k]||(FMTS[k]=new Intl.DateTimeFormat(LANG+"-u-nu-latn",{timeZone:"UTC",...o})),cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const when=(h,long,mid)=>{const d=clock(h);if(LANG!=="en"){const s=fmt(long?"L":"S",{weekday:long?"long":"short",day:"numeric",month:long?"long":"short"}).format(d);return mid?s:cap(s)}return`${long?DAY[d.getUTCDay()]:DAY[d.getUTCDay()].slice(0,3)} ${d.getUTCDate()} ${long?MON[d.getUTCMonth()]:MON[d.getUTCMonth()].slice(0,3)}`},hour1=h=>`${two(clock(h).getUTCHours())}:00`;
// from when to when a week goes, in words: 13 to 19 February
export const dates=from=>{const a=clock(from),b=clock(from+WEEK-2);return a.getUTCMonth()===b.getUTCMonth()?`${$D(a.getUTCDate())}. til ${$D(b.getUTCDate())}. ${$D(MON[b.getUTCMonth()])}`:`${$D(a.getUTCDate())}. ${$D(MON[a.getUTCMonth()])} til ${$D(b.getUTCDate())}. ${$D(MON[b.getUTCMonth()])}`};
const WEEKS=[["hard","Den hårde uge"],["wild","Den vilde uge"]];
// the stars of each Denmark and week, kept in this browser
const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"{}");return Object.fromEntries(Object.entries(x).filter(([k,v])=>/^(best|real|you)-(hard|wild)$/.test(k)&&[1,2,3].includes(v)))}catch(e){return{}}},keep=(k,n)=>{const x=read();if(n>(x[k]||0)){x[k]=n;try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}}};
export const won=read;

// ---------- the picture of the hours: v = {a: first hour, span: hours, now: the present hour (nothing: all is known), trail: [hour, lever, dark], top: the best levers, hi, lo: ends of the scale in GW, held: the level of the hand}
function wave(g,W,H,c,from,v,font){
  const T=8,B=19,y=x=>T+(v.hi-x)/(v.hi-v.lo)*(H-T-B),X=h=>(h-v.a)/v.span*W,now=v.now??1e9,R=h=>{const d=h-now;if(d<=1)return gap(c,from+h);const k=sm((7-d)/6);return k>0?k*gap(c,from+h)+(1-k)*ahead(c,from+h):ahead(c,from+h)};
  const h0=Math.max(-24,Math.floor(v.a)),h1=Math.min(WEEK+48,Math.ceil(v.a+v.span)),fine=W/v.span>5?4:2,cut=W/v.span>5?.09:.05;g.clearRect(0,0,W,H);g.lineJoin="round";
  for(let h=h0;h<h1;h++){const l=light(from+h+.5);if(l>.01){g.fillStyle=`rgba(150,205,238,${(.13*l).toFixed(3)})`;g.fillRect(X(h),0,X(h+1)-X(h)+.6,H-B+4)}}
  // the band: what the cables can even out. The half in which one earns has colour, the stronger the more
  const half=(h,s,fill)=>{g.beginPath();for(let k=0;k<=fine;k++){const u=h+cut+(1-2*cut)*k/fine;g.lineTo(X(u),y(R(u)))}for(let k=fine;k>=0;k--){const u=h+cut+(1-2*cut)*k/fine;g.lineTo(X(u),y(R(u)+s*c.X))}g.closePath();g.fillStyle=fill;g.fill()};
  if(c.X>0)for(let h=h0;h<h1;h++){const p=clamp(pull(c,from+h)/55,-1,1),m=h+1<=now?.42:h<now?.8:1;half(h,1,p>.1?`rgba(${BUY},${((.28+.66*p)*m).toFixed(3)})`:`rgba(200,214,220,${(.13*m).toFixed(3)})`);half(h,-1,p<-.1?`rgba(${SELL},${((.28+.66*-p)*m).toFixed(3)})`:`rgba(200,214,220,${(.13*m).toFixed(3)})`)}
  const line=(f,a,b,st,w,dash)=>{g.beginPath();for(let h=a;h<=b+1e-9;h+=1/fine)g.lineTo(X(h),y(f(h)));g.strokeStyle=st;g.lineWidth=w;g.setLineDash(dash||[]);g.stroke();g.setLineDash([])};
  line(h=>R(h)+c.X,Math.max(h0,Math.min(now,h1)-1),h1,"rgba(255,112,92,.95)",1.6);                    // above this edge the towns go dark
  // zero, and what the lever can reach
  g.fillStyle="rgba(255,255,255,.5)";g.fillRect(0,y(0)-.75,W,1.5);for(const[x,ok]of[[c.E,c.E>.05],[-c.S,c.S>.05]])if(ok){g.beginPath();g.moveTo(0,y(x));g.lineTo(W,y(x));g.strokeStyle="rgba(255,255,255,.42)";g.lineWidth=1;g.setLineDash([3,5]);g.stroke();g.setLineDash([])}
  // where the light went out
  for(const[h,,d]of v.trail)if(d){g.fillStyle="rgba(214,48,32,.6)";g.fillRect(X(h)-1,T-4,Math.max(2,W/v.span*.16),H-B-T+4)}
  // the white line: wind and sun minus the need
  line(R,h0,h1,v.now===undefined||v.now===null?"rgba(255,255,255,.55)":"rgba(255,255,255,.9)",v.now==null?1.2:1.8);
  if(v.top){g.beginPath();v.top.forEach((l,i)=>{g.lineTo(X(i),y(l));g.lineTo(X(i+1),y(l))});g.strokeStyle="#ffd27a";g.lineWidth=1.5;g.setLineDash([4,3]);g.stroke();g.setLineDash([])}
  // the way of the lever
  const P=v.trail.filter(p=>p[0]>=v.a-2);if(P.length>1){g.beginPath();g.moveTo(X(P[0][0]),y(0));for(const p of P)g.lineTo(X(p[0]),y(p[1]));g.lineTo(X(P.at(-1)[0]),y(0));g.closePath();g.fillStyle="rgba(255,255,255,.16)";g.fill();g.beginPath();for(const p of P)g.lineTo(X(p[0]),y(p[1]));g.strokeStyle="#0f1b24";g.lineWidth=v.top?4.4:6;g.stroke();g.strokeStyle="#fff";g.lineWidth=v.top?2.2:3.2;g.stroke()}
  // the level of the hand, and where it leaves the band
  if(v.held!==undefined){g.beginPath();g.moveTo(X(now),y(v.held));g.lineTo(W,y(v.held));g.strokeStyle="rgba(255,255,255,.62)";g.lineWidth=1.6;g.setLineDash([1.5,6]);g.lineCap="round";g.stroke();g.setLineDash([]);g.lineCap="butt";const x=out(c,from,now,v.held,R);if(x>0){g.beginPath();g.arc(X(x),y(v.held),6.5,0,7);g.fillStyle="#d63020";g.fill();g.strokeStyle="#fff";g.lineWidth=1.6;g.stroke()}}
  // days and words
  g.textBaseline="alphabetic";g.font=`600 11.5px ${font}`;for(let h=h0;h<h1;h++){const u=clock(from+h);if(u.getUTCHours()===0){const x=X(h);g.fillStyle="rgba(255,255,255,.26)";g.fillRect(x-.5,T-4,1,H-B-T+6);let t=v.now==null&&W/7<64?DAY[u.getUTCDay()].slice(0,3):`${DAY[u.getUTCDay()].slice(0,3)} ${u.getUTCDate()}`;if(LANG!=="en"){t=cap(fmt("D",{weekday:"short",day:"numeric"}).format(u));if(g.measureText($Z($D(t))).width+10>X(h+24)-x)t=cap(fmt("W",{weekday:"short"}).format(u))}g.fillStyle="#cfd8d6";g.fillText($Z($D(t)),x+4,H-5)}}
  const say=(t,x,yy,al="left")=>{g.textAlign=al;g.strokeStyle="rgba(15,27,36,.85)";g.lineWidth=3.5;g.strokeText($Z($D(t)),x,yy);g.fillStyle="#e9e4d6";g.fillText($Z($D(t)),x,yy);g.textAlign="left"};
  if(v.words){g.font=`620 11.5px ${font}`;if(c.E>.05)say(`${$D(gw(c.E))}: alle elektrolysører`,W-7,Math.max(12,y(c.E)-5),"right");if(c.S>.05)say(`${$D(gw(c.S))}: alle kraftværker`,W-7,Math.min(H-B-2,y(-c.S)+13),"right")}
  return{y,X,per:(v.hi-v.lo)/(H-T-B)};
}
// the first hour of the next eight in which a lever that stays where it is asks for more than the cables can bring; 0: none
function out(c,from,now,L,R=h=>gap(c,from+h)){for(let d=0;d<=8;d+=.25)if(L-R(now+d)>c.X+.05)return now+d||.01;return 0}

// ---------- the room itself
// o: {app, stage, calm, say, J: the file of the hours, lands: [{id, n, s, make}], land, week, people(t), show(what make gave), season(hour of the year), pad(free part of the map), ask: words above the first button, pass, home: words of the buttons back, won(result): html on what it brings, back(result or null)}
export function openControl(o){
  const app=o.app,calm=o.calm(),D=unpack(o.J),q=(s,b=e)=>b.querySelector(s),got={},font=getComputedStyle(app).fontFamily;
  let land=o.lands.find(l=>l.id===o.land)||o.lands[0],week=o.week==="wild"?"wild":"hard",x,c,from,auto,top,hi,lo,people,w=null,trail=[],phase="",mine=false,paused=false,gone=false,raf=0,last=0,drag=null,per=.1,mapAt=0,textAt=0,sayAt=0,told="",toldAt=0,toldKind="",toldText="",darkNow="",day0=0,preview=0,result=null,shown="";
  const at=(i,k)=>(i*k)%101/101,over=el(`<div class="df-ws cr-ws" aria-hidden="true"><div>${Array.from({length:26},(_,i)=>`<i style="left:${(100*at(i,37)).toFixed(0)}%;top:${(100*at(i,61)).toFixed(0)}%;width:${Math.round(56+80*at(i,29))}px;--t:${(.9+.8*at(i,17)).toFixed(2)}s;--a:${(-1.5*at(i,83)).toFixed(2)}s"></i>`).join("")}</div></div>`);
  const field=el('<div class="df-on in cr-on"></div>'),e=el("<section class=\"er-pn cr-pn\" role=\"region\" aria-label=\"Kontrolrummet\"></section>");app.append($Z($D(over)),$Z($D(field)),$Z($D(e)));app.classList.add("insea","cr");
  // a Denmark and a week: what it has, the way of the autopilot, and the best that anybody could do
  function set(){
    x=got[land.id]=got[land.id]||(()=>{const d=land.make(),c=country(D,d.p,d.t,G);return{d,c,w:weeks(c)}})();c=x.c;from=x.w[week];const y=x[week]=x[week]||{auto:autopilot(c,from),top:best(c,from)};auto=y.auto;top=y.top;people=o.people(x.d.t);
    let a=0,b=0;for(let h=-12;h<=WEEK+30;h+=.5)for(const r of[gap(c,from+h),ahead(c,from+h)]){a=Math.max(a,r);b=Math.min(b,r)}hi=Math.max(a,c.E*1.04,1);lo=Math.min(b,-c.S*1.04,-1);const p=.05*(hi-lo);hi+=p;lo-=p;
    if(shown!==land.id){shown=land.id;o.show(x.d)}o.season&&o.season(from)
  }
  const autoBill=h=>{const i=Math.floor(h);if(i>=WEEK)return auto.bill;const a=i?auto.log[i-1].bill:0;return a+(auto.log[i].bill-a)*(h-i)};
  // ---------- the picture on the page
  let cv,g,cw=0,chh=0,knob;
  function fit(){cv=q("canvas");if(!cv)return;const b=cv.parentNode.getBoundingClientRect(),r=Math.min(2.5,devicePixelRatio||1);cw=Math.round(b.width);chh=Math.round(b.height);cv.width=Math.round(cw*r);cv.height=Math.round(chh*r);g=cv.getContext("2d");g.setTransform(r,0,0,r,0,0);knob=q(".cr-me")}
  const span=()=>clamp(cw/11.5,28,64);
  function view(h){const s=span();if(!calm)return{a:h-.3*s,span:s};const p=.62*s;return{a:Math.floor(h/p)*p-.1*s,span:s}}          // less motion: the picture stands and is turned like a page
  function draw(){
    if(!g||!cw)return;const h=phase==="run"?w.h:preview,v=view(h),L=phase==="run"?w.want:gap(c,from+h),r=wave(g,cw,chh,c,from,{...v,now:h,trail:phase==="run"?trail:Array.from({length:60},(_,i)=>[h-(59-i)*.25,gap(c,from+h-(59-i)*.25),0]),hi,lo,held:phase==="run"?w.want:undefined,words:true},font);per=r.per;
    if(knob)knob.style.transform=`translate(${r.X(h).toFixed(1)}px,${r.y(L).toFixed(1)}px)`;
  }
  // ---------- before the week
  const row=n=>`<em class="cr-ss" aria-label="${$D(n)} af 3 stjerner">${[0,1,2].map(i=>star(i<n)).join("")}</em>`;
  function ask(){
    phase="ask";w=null;mine=false;paused=false;preview=6;app.classList.remove("cr-run");lamps();set();const have=read();
    e.className="er-pn cr-pn ask";e.innerHTML=$Z(`<div class="er-ph"><h2 tabindex="-1"><b>Kontrolrummet</b></h2><button type="button" class="er-bk" data-g="back">${($D(o.pass)||$D(o.home))||"Tilbage"}</button></div>${$D(o.ask)||`<p class="df-sp cr-sp">${$D(face("engineer","talk"))}<span>Én virkelig uge fra 2025, ét håndtag til hele landet. Kan du slå min autopilot?</span></p>`}
<div class="cr-ch" aria-hidden="true"><canvas></canvas><div class="cr-me">${$D(face("engineer","calm"))}</div></div>
<ul class="cr-lg"><li><i class="k"></i><span><b>Dit håndtag.</b> ${c.E>.05?"Op laver brint, ned brænder brændsel":"Ned brænder brændsel"}</span></li><li><i class="l"></i><span><b>Hvid linje.</b> Vind og sol minus behovet</span></li><li><i class="b"></i><span><b>Bånd.</b> Kablerne. Blå: køb her, orange: sælg her</span></li><li><i class="r"></i><span><b>Rød kant.</b> Over den bliver byer mørke</span></li></ul>
<div class="df-o cr-o"><span role="group" aria-label="Hvilken uge">${WEEKS.map(([k,n])=>`<button type="button" data-w="${k}" aria-pressed="${k===week}"><b>${$D(n)}</b><small>${$D(dates(x.w[k]))}</small>${have[land.id+"-"+k]?$D(row(have[land.id+"-"+k])):""}</button>`).join("")}</span>${o.lands.length>1?`<span role="group" aria-label="Hvilket Danmark">${o.lands.map(l=>`<button type="button" data-l="${l.id}" aria-pressed="${l===land}"><b>${$D(l.n)}</b><small>${$D(l.s)}</small></button>`).join("")}</span>`:""}</div>
<div class="df-b"><button type="button" class="g-b df-go" data-g="go">${$D(ic("play",18))}Start</button><p class="er-src">Timer, priser og prognoser fra 2025: ${$D(A(DATA))}. Håndtaget er en regel i spillet.</p></div>`);
    fit();draw();hour(preview);
  }
  // ---------- the week runs
  function begin(){
    phase="run";w=createWeek(c,from);trail=[];mine=false;paused=false;day0=0;idleAt=-99;told="";toldAt=0;app.classList.add("cr-run");
    e.className="er-pn cr-pn run";e.innerHTML=$Z(`<div class="er-ph"><h2 tabindex="-1"><b class="cr-t"></b></h2><button type="button" class="er-bk cr-i" data-g="pause" aria-label="Pause" aria-pressed="false">${$D(ic("pause",18))}</button><button type="button" class="er-bk cr-i" data-g="ask" aria-label="Stop">${$D(ic("close",18))}</button></div>
<ul class="cr-rd"><li><small class="n1"></small><b class="v1"></b></li><li><small class="n2"></small><b class="v2"></b></li><li><small>${"Sparet indtil nu"}</small><b class="v3"></b></li></ul>
<div class="cr-m" aria-hidden="true"><i></i><u>${$D(star(true))}</u></div>
<p class="cr-w" role="status"></p>
<div class="cr-ch"><canvas></canvas><div class="cr-me free" role="slider" tabindex="0" aria-orientation="vertical" aria-label="Landets håndtag" aria-valuemin="${(-c.S).toFixed(1)}" aria-valuemax="${c.E.toFixed(1)}">${$D(face("you","calm"))}</div></div>`);
    fit();draw();text(true);q(".cr-me").focus({preventScroll:true});sound.play("horn");
  }
  // what the engineer says to it: the most urgent thing first
  function hint(){
    const n=w.now;if(!n)return["","",""];const p=n.p,u=pull(c,from+w.h),d=w.L-n.R,x=out(c,from,w.h,w.want),near=x&&x-w.h<2.2;
    if(n.dark)return["bad","Byer sidder i mørke!","Træk håndtaget ned."];
    if(w.cold>0)return["bad","Elektrolysørerne blev koblet fra.","Det holdt lyset tændt. De starter igen om 1,5 timer."];
    if(near&&mine)return["bad","Bølgen falder væk under dig.","Træk ned, ellers bliver byer mørke."];
    if(!mine)return["","Autopiloten holder dit håndtag på den hvide linje.",matchMedia("(pointer:coarse)").matches?"Træk op eller ned, hvor som helst her, så er det dit.":"Træk det op eller ned, eller brug piletasterne."];
    if(n.lost>1)return["warn","Vind går til spilde, kablerne er fulde.",c.E>w.L+.3?"Skub håndtaget op.":""];
    if(u>10)return d>.3*c.X?["good",`Billig strøm i udlandet: ${$D(Math.round(p))} €.`,"Du køber den. Godt gjort."]:["buy",`Billig strøm i udlandet: ${$D(Math.round(p))} €.`,w.L<-.05?"Lad ilden gå ud, og køb den.":"Rid over den hvide linje."];
    if(u<-10)return d<-.3*c.X?["good",`Dyr strøm i udlandet: ${$D(Math.round(p))} €.`,"Du sælger den. Godt gjort."]:["sell",`Dyr strøm i udlandet: ${$D(Math.round(p))} €.`,w.L<=-c.S+.05?"Alle dine kraftværker kører allerede.":"Rid under den hvide linje."];
    return["","Prisen i udlandet er som din egen.","Bliv tæt på den hvide linje, og se, hvad der kommer."];
  }
  function text(now){
    const h=w.h,n=w.now||{sold:0,got:0,p:priceAt(c,from)},s=autoBill(h)-w.bill,put=(k,t)=>{const b=q(k);if(b&&b.textContent!==t)b.textContent=$Z($D(t))};
    put(".cr-t",`${when(from+Math.min(h,WEEK-.01))}, ${hour1(from+Math.min(h,WEEK-.01))}`);put(".n1",w.L>.05?"Brint":w.L<-.05?"Brænder brændsel":"Håndtag");put(".v1",Math.abs(w.L)>.05?gw(w.L):"på nul");
    put(".n2",n.sold>.05?`Sælger til ${$D(Math.round(n.p))} €`:n.got>.05?`Køber til ${$D(Math.round(n.p))} €`:"Kabler");put(".v2",n.sold>.05||n.got>.05?gw(n.sold||n.got):"i ro");put(".v3",mio(s));
    const S=top.bill<auto.bill?s/(auto.bill-top.bill):0;q(".cr-m i").style.transform=`scaleX(${clamp(S,0,1).toFixed(4)})`;q(".cr-m").classList.toggle("on",S>=SHARE);
    // a new word stays for a while, only bad news comes at once
    const t=performance.now(),[k,a,b]=hint(),key=k+a.replace(/-?\d+/,"")+b,fresh=key!==told;if(fresh?now||k==="bad"||t-toldAt>1700||toldKind!=="good"&&k==="good":a!==toldText&&t-toldAt>500){if(fresh)toldAt=t;told=key;toldText=a;toldKind=k;const p=q(".cr-w");p.className="cr-w "+k;p.innerHTML=$Z(`<b>${$D(a)}</b> ${$D(b)}`)}
    const kn=knob;if(kn){kn.classList.toggle("free",!mine);kn.classList.toggle("cold",w.cold>0);kn.classList.toggle("dark",!!n.dark);if(t-sayAt>600){sayAt=t;kn.setAttribute("aria-valuenow",w.want.toFixed(1));kn.setAttribute("aria-valuetext",$Z(`${w.want>.05?`${$D(gw(w.want))} ind i elektrolysørerne`:(w.want<-.05?`${$D(gw(w.want))} fra kraftværker`:"nul")}. ${$D(a)} ${$D(b)}`));const f=kn.querySelector(".g-fg");if(f)turn(f,n.dark||w.cold>0?"sad":k==="good"?"glad":"calm")}}
  }
  // ---------- the map follows the hour: light, wind and the towns without power
  function lamps(L=null){const key=L?L.join(""):"";if(key===darkNow)return;darkNow=key;field.innerHTML=$Z($D(L?L.map((ok,i)=>ok?"":`<i class="cr-of" data-a="${i}">${$D(ic("power",17))}</i>`).join(""):""));place()}
  function place(){const r=o.stage.root.getBoundingClientRect();for(const b of field.querySelectorAll(".cr-of")){const p=o.stage.town(+b.dataset.a);b.style.transform=`translate(${(p[0]-r.left-15).toFixed(1)}px,${(p[1]-r.top-34).toFixed(1)}px)`}}
  function hour(h){
    const n=w&&w.now,i=(from+Math.floor(h))%8760,most=x.most=x.most||Math.max(.1,...c.wind),f=c.wind[i]/most,lit=Array(AREAS).fill(1);
    if(n&&n.dark){let part=n.short/n.need,all=people.reduce((a,b)=>a+b,0);for(const a of [...Array(AREAS).keys()].sort((a,b)=>people[a]-people[b])){if(part<=0)break;lit[a]=0;part-=people[a]/all}}
    o.stage.hour({dark:1-light(from+h),wind:calm?1:.12+1.9*f,lit});over.style.setProperty("--f",(f*.8).toFixed(2));if(phase==="run")sound.gale&&sound.gale(paused?0:f*.6);lamps(lit.includes(0)?lit:null);
  }
  let note=0,idleAt=-99;const tell=(h,bad,ms=2300)=>{let n=q(".df-n",field);if(!n){n=el('<p class="df-n"></p>');field.append($Z($D(n)))}n.innerHTML=$Z($D(h));n.className="df-n"+(bad?" bad":"");clearTimeout(note);note=setTimeout(()=>n.remove(),ms)};
  function loop(t){
    if(gone)return;raf=requestAnimationFrame(loop);const dt=Math.min(.07,(t-last)/1000||0);last=t;if(document.hidden)return;if(field.childElementCount)place();
    if(phase==="ask"){if(!calm){preview+=dt*1.7;if(preview>WEEK-24)preview=6;draw();if(t-mapAt>120){mapAt=t;hour(preview)}}return}
    if(phase!=="run")return;
    if(!paused){
      const h0=w.h,rate=HPS*(mine?clamp(.55+.05*w.h,.55,1):.5);if(!mine)w.want=clamp(gap(c,from+w.h+.05),-c.S,c.E);
      for(const s of w.tick(dt*rate)){if(s==="stop"){sound.play("no",400);tell("Elektrolysører koblet fra",true);o.say("Elektrolysørerne blev koblet fra for at holde lyset tændt.")}else if(s==="dark"){sound.play("burst",900);tell("Byer uden strøm",true);o.say("Byer er uden strøm.")}}
      const k=trail.at(-1);if(!k||w.h-k[0]>.12||w.now.dark!==!!k[2])trail.push([w.h,w.L,w.now.dark?1:0]);
      // wind farms at sea that were switched off in 2025: said once, when it begins
      const i=(from+Math.floor(w.h))%8760;if(c.idle[i]&&w.h-idleAt>24){idleAt=w.h;tell("Havvindmølleparker slukket: strøm er intet værd",false,3600);o.say("Havvindmølleparker blev slukket, fordi strøm næsten intet var værd.")}
      // at midnight the day is counted
      if(Math.floor(w.h/24)>Math.floor(h0/24)&&w.h<WEEK){const s=autoBill(w.h)-w.bill,d=s-day0;day0=s;const n=DAY[clock(from+w.h-3).getUTCDay()];if(mine&&Math.abs(d)>.05){tell(d>0?`${$D(n)}: ${$D(mio(d))} sparet`:`${$D(n)}: ${$D(mio(-d))} mere end autopiloten`);sound.play(d>0?"coin":"knock")}}
      if(w.end()){finish();return}
    }
    if(!calm||t-textAt>110)draw();if(t-textAt>110){textAt=t;text()}if(t-mapAt>90){mapAt=t;hour(w.h)}
  }
  // ---------- after the week
  function finish(){
    phase="end";app.classList.remove("cr-run");drag=null;sound.gale&&sound.gale(0);const n=mine?stars(w,auto,top):0,s=auto.bill-w.bill,can=auto.bill-top.bill,F=facts(c,from,o.J),k=land.id+"-"+week,before=read()[k]||0;if(n)keep(k,n);clearTimeout(note);q(".df-n",field)?.remove();result={land:land.id,week,stars:n,before,saved:s,can,dark:w.dark,share:share(w,auto,top)};
    const back=o.won?o.won(result):"",neg=Math.max(0,-s),all=Math.max(.01,can)+neg,bar=v=>`<i style="left:${(100*(neg+Math.min(0,v))/all).toFixed(1)}%;width:${(100*Math.abs(v)/all).toFixed(1)}%"></i>`,plus=v=>signed(v>=.05?"+":"",mio(v)),mean=(f,d)=>{let a=0;for(let h=d*24;h<d*24+24;h++)a+=f(h);return a/24};
    const other=week==="hard"?"wild":"hard",sum=[c.E>.05?`Dine elektrolysører lavede <b>${$D(num(w.kg/1000))} ton brint</b>.`:"",`Du købte ${$D(num(w.got))} GWh og solgte ${$D(num(w.sold))} GWh.`,w.co2>.5?`Dine kraftværker udledte ${$D(num(w.co2))} tusind ton CO₂.`:"",w.lost>1?`${$D(num(w.lost))} GWh vind og sol gik til spilde.`:"",w.stops?w.stops===1?"Elektrolysørerne blev koblet fra én gang.":`Elektrolysørerne blev koblet fra ${$D(w.stops)} gange.`:"",w.dark>=.05?`<b>${w.dark<10?$D(w.dark.toFixed(1)):$D(num(w.dark))} GWh nåede ikke frem</b> til byerne, og hver af dem tæller ${$D((LOST.eur/1000).toFixed(1))} millioner €.`:""].filter(Boolean).join(" ");
    e.className="er-pn cr-pn end";e.innerHTML=$Z(`<div class="er-ph"><h2 tabindex="-1"><b>${mine?$D(["Nogle byer sad i mørke","Lyset forblev tændt, men det var dyrt","Lyset forblev tændt hele ugen","Bedre end autopiloten"][n]):"Autopiloten kørte denne uge"}</b></h2><span class="g-3s df-st" role="img" aria-label="${$D(n)} af 3 stjerner">${[0,1,2].map(i=>star(i<n)).join("")}</span></div>${back?`<p class="df-br">${$D(back)}</p>`:""}
<div class="cr-sc"><figure class="cr-bars"><figcaption>Sparet i forhold til autopiloten, som skaber balance hjemme${n<3?`. En tredjedel af det, der var muligt, giver den tredje stjerne`:""}</figcaption><ol><li><span>Du</span><u class="me" style="--z:${(100*neg/all).toFixed(1)}%">${$D(bar(s))}</u><b>${$D(plus(s))}</b></li><li><span>Med hver time kendt på forhånd</span><u style="--z:${(100*neg/all).toFixed(1)}%">${$D(bar(can))}</u><b>${$D(plus(can))}</b></li></ol></figure>
<figure class="cr-all"><ul class="cr-k"><li><i class="me"></i>Dit håndtag</li><li><i class="to"></i>Med hver time kendt på forhånd</li><li><i class="ba"></i>Hvad kablerne udjævner</li></ul><div class="cr-ch"><canvas></canvas></div><p class="cr-r" role="status">Rør ved billedet for at aflæse en time.</p></figure>
<p>${$D(sum)}</p>
<p><b>Ligningen.</b> I hvert øjeblik skal der komme lige så meget strøm ind, som der går ud:<span class="cr-eq">vind + sol + vand + kraftværker + købt = behov + elektrolysører + solgt</span>Den hvide linje er vind, sol og vand minus behovet. Dit håndtag og kablerne udjævner resten.</p>
<p><b>Sådan var denne uge.</b> ${$D(when(from,true))} til ${$D(when(from+WEEK-2,true,true))} 2025. Vind og sol gav ${$D(Math.round(100*F.part))}% af det, dette Danmark har brug for. Strøm i udlandet kostede fra ${$D(Math.round(F.lo).toString().replace("-","−"))} til ${$D(Math.round(F.hi))} € pr. MWh, mest ${$D(when(F.at,true,true))} kl. ${$D(hour1(F.at))}. ${F.move<0?`Inden for seks timer faldt balancen med ${$D(gw(F.move))}.`:`Inden for seks timer steg balancen med ${$D(gw(F.move))}.`} Prognosen fra dagen før tog i gennemsnit fejl med ${$D(gw(F.off))}. ${F.idle>2?`I ${$D(F.idle)} timer stod havvindmølleparker stille, selv om vinden blæste: strøm var næsten intet værd, og deres ejere slukkede dem. `:""}<span>${$D(listing([A(DATA),...(F.idle>2?[A(IDLE.s)]:[])]))}</span></p>
<p><b>Hvad håndtaget er værd.</b> ${c.E>.05?`Brint fra dine elektrolysører erstatter brint fra naturgas, til ${$D(GREY.kg)} € pr. kilo: så en MWh strøm er ${$D(Math.round(c.worth))} € værd dér. Elektrolysører, der kører, når strøm er billig, holder også værdien af vind og sol oppe (${$D(A(FLEX))}). `:"I dag har Danmark næsten ingen elektrolysører: når der er rigeligt med vind og sol, tager kablerne det hele. "}En MWh, der ikke når frem til en by, koster ${$D(num(LOST.eur))} €. <span>${$D(listing([...(c.E>.05?[GREY.s]:[]),LOST.s,CARBON.s].map(A)))}</span></p>
<p><b>Hvad der er forenklet.</b> Nabolandene handler til deres pris i den time, uanset hvor meget det er. Kraftværker og elektrolysører følger din hånd med det samme. Ledningerne inde i Danmark har ingen grænser. ${F.idle>2?"Vindmølleparker, der blev slukket i 2025, står også stille her. ":""}<a href="game.html#control-method">Alle regler og tal</a></p>
<details class="cr-tb"><summary>De syv dage som tabel</summary><div class="er-tw"><table><thead><tr><th>Dag</th><th>Vind og sol minus behov</th><th>Dit håndtag</th><th>Pris i udlandet</th><th>Sparet</th></tr></thead><tbody>${Array.from({length:7},(_,d)=>{const a=d?autoBill(d*24)-w.log[d*24-1].bill:0,b=autoBill(d*24+24)-w.log[d*24+23].bill,m=v=>`${v<=-.05?"−":""}${$D(Math.abs(v).toFixed(1))} GW`;return`<tr><th>${$D(when(from+d*24+2))}</th><td>${$D(m(mean(h=>gap(c,from+h+.5),d)))}</td><td>${$D(m(mean(h=>w.log[h].L,d)))}</td><td>${$D(num(mean(h=>priceAt(c,from+h),d)))} €</td><td>${$D(mio(b-a))}</td></tr>`}).join("")}</tbody></table></div></details></div>
<div class="df-b end"><button type="button" class="g-b df-go" data-g="${o.won?"back":"again"}">${o.won?($D(o.home)||"Tilbage til dit spil"):`${$D(ic("undo",18))}Én gang til`}</button><button type="button" class="g-b" data-g="other">${$D(WEEKS.find(x=>x[0]===other)[1])}</button><button type="button" class="g-b" data-g="${o.won?"again":"back"}">${o.won?"Én gang til":($D(o.home)||"Tilbage")}</button></div>`);
    lamps();o.stage.hour(null);over.style.setProperty("--f",.1);whole();sound.play(n===3?"gold":n?"star":"no");q("h2").focus({preventScroll:true});o.say(`${$D(n)} af 3 stjerner. Du sparede ${$D(mio(s))}, ${$D(mio(can))} var muligt.`);
  }
  let W1=null;
  function whole(h=-1){fit();if(!g||!cw)return;W1=wave(g,cw,chh,c,from,{a:0,span:WEEK,trail,hi,lo,top:top.L,now:null},font);if(h>=0){g.fillStyle="#fff";g.fillRect(W1.X(h+.5)-.75,4,1.5,chh-22)}}
  function read1(ev){const b=cv.getBoundingClientRect(),h=clamp(Math.floor((ev.clientX-b.left)/b.width*WEEK),0,WEEK-1),m=v=>`${v<=-.05?"−":"+"}${Math.abs(v).toFixed(1)}`;whole(h);q(".cr-r").innerHTML=$Z(`<b>${$D(when(from+h))}, ${$D(hour1(from+h))}</b> balance ${$D(m(gap(c,from+h+.5)))} GW, dit håndtag ${$D(m(w.log[h].L))}, bedste ${$D(m(top.L[h]))}, udlandet ${$D(Math.round(priceAt(c,from+h)))} €`)}
  // ---------- hands
  const ACT={go:begin,ask,again:ask,other(){week=week==="hard"?"wild":"hard";ask()},back,pause(){paused=!paused;const b=q('[data-g="pause"]');b.innerHTML=$Z($D(ic(paused?"play":"pause",18)));b.setAttribute("aria-pressed",paused);b.setAttribute("aria-label",$Z(paused?"Fortsæt":"Pause"));e.classList.toggle("still",paused);if(paused)sound.gale&&sound.gale(0)}};
  const hold=v=>{mine=true;w.want=clamp(v,-c.S,c.E)};
  e.addEventListener("click",v=>{const b=v.target.closest("button");if(!b)return;if(b.dataset.w||b.dataset.l){if(b.dataset.w)week=b.dataset.w;else land=o.lands.find(l=>l.id===b.dataset.l);sound.play("tap");const s=q(".cr-o").scrollLeft,k=b.dataset.w?`[data-w="${week}"]`:`[data-l="${land.id}"]`;ask();q(".cr-o").scrollLeft=s;q(k)?.focus({preventScroll:true});return}ACT[b.dataset.g]?.(b)});
  e.addEventListener("pointerdown",v=>{if(phase==="end"&&v.target===cv){read1(v);return}if(phase!=="run"||v.button>0||v.target.closest("button,a"))return;v.preventDefault();try{e.setPointerCapture(v.pointerId)}catch(z){}drag={id:v.pointerId,y:v.clientY,L:mine?w.want:w.L};hold(drag.L);knob.classList.add("held");knob.focus({preventScroll:true})});
  e.addEventListener("pointermove",v=>{if(phase==="end"&&v.target===cv){read1(v);return}if(!drag||drag.id!==v.pointerId)return;const L=drag.L+(drag.y-v.clientY)*per*GAIN,l=clamp(L,-c.S,c.E);if(l!==L){drag.y=v.clientY;drag.L=l}hold(l)});
  const let1=v=>{if(drag&&drag.id===v.pointerId){drag=null;knob&&knob.classList.remove("held")}};e.addEventListener("pointerup",let1);e.addEventListener("pointercancel",let1);
  const key=v=>{
    if(v.ctrlKey||v.metaKey||v.altKey)return;const k=v.key;if(k==="Escape"){v.preventDefault();v.stopPropagation();phase==="run"?ask():back();return}if(phase==="ask"&&v.key==="Enter"&&!v.target.closest?.("button,a")){v.preventDefault();begin();return}if(phase!=="run")return;
    const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:4,PageDown:-4}[k];if(d){v.preventDefault();v.stopPropagation();hold((mine?w.want:w.L)+d*(hi-lo)/70)}else if(v.key==="Home"||v.key==="End"){v.preventDefault();v.stopPropagation();hold(v.key==="Home"?-c.S:c.E)}else if(k===" "&&!v.target.closest?.("button")){v.preventDefault();v.stopPropagation();ACT.pause()}
  };addEventListener("keydown",key,true);
  function back(){if(gone)return;gone=true;grow.disconnect();cancelAnimationFrame(raf);clearTimeout(note);removeEventListener("keydown",key,true);sound.gale&&sound.gale(0);o.stage.hour(null);e.remove();over.remove();field.remove();app.classList.remove("cr","cr-run");o.back(result,shown)}
  const grow=new ResizeObserver(()=>{o.pad(free(app,e));if(phase==="end")whole();else{fit();draw()}});ask();q("h2").focus({preventScroll:true});grow.observe(e);raf=requestAnimationFrame(loop);
  return{el:e,back,begin,finish,again(){darkNow="";hour(phase==="run"?w.h:preview)},get phase(){return phase},get week(){return w},get land(){return x},step(d){const r=w.tick(d);trail.push([w.h,w.L,w.now.dark?1:0]);return r},get auto(){return auto},get top(){return top},hold,get paused(){return paused}};
}
/* made by a program from /assets/js/game/control.js, sha256 ee8a5fa699611a89 */
