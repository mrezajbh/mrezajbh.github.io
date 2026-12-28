import{$D,$P,$Z}from"../i18n.js";// The race of the machines towards the limits of nature: a year in the hand, twenty bars, and for each machine the sum behind its bar.
import {RACE,GROUPS,share,WARM,COLD,AIR} from "./limits.js";
import {$,num} from "./kit.js";
const N=20,Y0=1855;                                                                       // a value stands for the middle of its decade
const show=(m,v)=>m.unit==="%"?num(100*v,v<.1?1:0)+"%":m.unit==="×"?num(v,v<1?2:1):num(v,v<100?1:0);
const amount=(m,v)=>`<b>${$D(show(m,v))}</b>${m.unit==="%"||m.unit==="×"?"":` ${$D(m.unit)}`}`;   // a value with its unit is one piece, so that a language written from right to left keeps the two together
// How each limit comes about. v: value now, y: year
const SUM={
  steam:m=>`Kul kunne give ${$D(num(100*m.limit))}% af sin varme som arbejde: det er dets Gibbs-energi. En maskine laver først en flamme og så damp og mister det meste undervejs.`,
  coal:m=>`Kul kunne give ${$D(num(100*m.limit))}% af sin varme som arbejde: det er dets Gibbs-energi. En flamme i kold luft spilder allerede 28% af det, før den første damp er lavet.`,
  gas:m=>`Methan kunne give ${$D(num(100*m.limit))}% af sin varme som arbejde: det er dets Gibbs-energi. En flamme i kold luft spilder 29% af det.`,
  train:()=>`Ingen lov forbyder, at alt brændstoffet flytter toget. For olie er grænsen sat lig med dens varme, som den næsten er det for kul og gas.`,
  petrol:()=>`Ingen lov forbyder, at alt brændstoffet flytter bilen. Dette er nutidens bil; spillet regner med den hele tiden.`,
  stove:m=>`Varme på ${$D(WARM)} °C er lidt arbejde værd. En perfekt varmepumpe, der tager arbejdet ud af kullet, ville give ${$D(num(m.limit,1))} gange kullets varme.`,
  oilb:m=>`En flamme på 2.⁠000 °C laver vand på ${$D(WARM)} °C. En perfekt varmepumpe, der tager arbejdet ud af olien, ville give ${$D(num(m.limit,1))} gange dens varme.`,
  gasb:m=>`Næsten al varmen når vandet, og alligevel går det meste af dens værdi tabt: en perfekt varmepumpe ville give ${$D(num(m.limit,1))} gange så meget.`,
  hp:m=>`Carnot: den varme side divideret med trinnet, ${$D(num(WARM+273.15,1))} K divideret med ${$D(WARM-COLD)} K = ${$D(num(m.limit,1))}. Koldere vand i radiatorerne gør trinnet mindre.`,
  wind:()=>`Betz: en rotor, der tog al vinden, ville standse den, og der kunne ikke komme mere vind. Det bedste er 16/27, eller 59,3%.`,
  sun:()=>`Shockley og Queisser: rødt lys går igennem, og blåt lys bringer mere energi, end laget kan bruge. Ét lag ender ved 33,7%.`,
  ecar:()=>`Ingen lov forbyder, at al strømmen flytter bilen. Den har ingen flamme, så den taber kun i batteriet, ledningerne og motoren.`,
  battery:()=>`Ingen lov forbyder, at al strømmen kommer tilbage.`,
  electro:m=>`Vands Gibbs-energi: 237,1 kJ/mol divideret med 2,⁠016 g/mol = ${$D(num(m.limit,1))} kWh/kg. Celler kræver mere spænding for at gøre reaktionen hurtig.`,
  ammonia:m=>`Fra luft og vand: 339,3 kJ/mol divideret med 17,03 g/mol = ${$D(num(m.limit,1))} kWh/kg. Det meste af tabet ligger i elektrolysøren.`,
  efuel:m=>`Fra CO<sub>2</sub> og vand: 706,4 kJ/mol divideret med 32,04 g/mol = ${$D(num(m.limit,1))} kWh/kg. Arbejdet med at fange CO<sub>2</sub> er ikke med.`,
  dac:m=>`Mindste arbejde for sortering: R T ln(1/x) med x = ${$D(num(100*AIR,2))}% CO<sub>2</sub> giver 19,4 kJ/mol, eller ${$D(num(m.limit))} kWh for et ton.`,
  pyro:m=>`Methans Gibbs-energi: 50,5 kJ for 2 mol brint, eller ${$D(num(m.limit,1))} kWh/kg. Plasmaet opvarmer hele gassen, og den varme bruges ikke igen.`,
  split:m=>`Gibbs-energi for CO<sub>2</sub>: 257,2 kJ/mol divideret med 28,01 g/mol = ${$D(num(m.limit,2))} kWh/kg CO. Resten varmer gassen, eller CO brænder tilbage til CO<sub>2</sub>.`,
  arc:m=>`Kvælstofmonoxids Gibbs-energi: 87,6 kJ/mol divideret med 14,⁠007 g/mol = ${$D(num(m.limit,1))} kWh for et kg kvælstof. Lysbuen opvarmer al luften, og kun få procent af den brænder.`};

// told(year, open machine): the page writes both into its address
export function race(box,data,{year=2025,machine="",told=()=>{}}={}){
  const D=data.race;let y=Math.min(2050,Math.max(1850,year)),run=0,raf=0,open="";
  const at=(id,y)=>{const L=D[id],x=(y-Y0)/10,i=Math.max(0,Math.min(N-1,Math.floor(x))),j=Math.min(N-1,i+1);if(y<Y0)return L[0];const a=L[i],b=L[j];return a==null?null:b==null?a:a+(b-a)*Math.min(1,x-i)},
    first=id=>D[id].findIndex(v=>v!=null);
  box.innerHTML=$Z(`<div class="th-win th-r"><div class="th-top"><button type="button" class="th-stop th-play" aria-label="Afspil 1850 til 2050"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="p1" d="M6 4v12M14 4v12"/><path class="p2" d="M6.5 4l9 6-9 6z"/></svg></button><b class="th-yr"></b><input type="range" min="1850" max="2050" step="1" aria-label="År"></div>
   <div class="th-rh" aria-hidden="true"><i><span>0</span><span>50%</span><span>grænsen</span></i></div>
   ${GROUPS.map((g,k)=>`<div class="th-gp"><h3>${$D(g)}</h3>${RACE.filter(m=>m.g===k).map(m=>`<div class="th-m" data-m="${m.id}"><button type="button" aria-expanded="false"><span class="n">${$D(m.name)}</span><i class="tr"><u></u><i></i></i><b></b></button><div class="th-d" hidden></div></div>`).join("")}</div>`).join("")}</div>`);
  const rg=$("input",box),pl=$(".th-play",box),rows=Object.fromEntries(RACE.map(m=>{const e=$(`[data-m=${m.id}]`,box);return[m.id,{e,bar:$(".tr>i",e),old:$(".tr>u",e),b:$("button>b",e),d:$(".th-d",e)}]}));
  function card(m){const r=rows[m.id],v=at(m.id,y),f=first(m.id),a=D[m.id][f],z=D[m.id][N-1];
    r.d.innerHTML=$Z(`<p class="th-v">${v==null?`Findes ikke endnu. Den kommer i ${$D(1850+10*f)}'erne.`:`${$D(amount(m,v))} ${$D(m.say.replace("CO2","CO<sub>2</sub>"))} i ${$D(Math.round(y))}. ${m.way==="most"?"Naturen tillader":"Naturen kræver"} ${$D(amount(m,m.limit))}.`}</p><p>${$D(SUM[m.id](m))}</p><p class="th-go">${a===z?"":`${$D(num(100*share(m,a)))}% af grænsen i ${$D(1850+10*f)}'erne, ${$D(num(100*share(m,z)))}% i 2040'erne. `}<a href="../game-book.html#${m.book}">Sådan virker det</a></p>`)}
  function draw(){$(".th-yr",box).textContent=$Z($D(Math.round(y)));rg.value=Math.round(y);for(const m of RACE){const r=rows[m.id],v=at(m.id,y),s=v==null?0:Math.min(1,share(m,v)),a=D[m.id][first(m.id)];r.e.classList.toggle("no",v==null);r.bar.style.width=100*s+"%";r.old.style.insetInlineStart=100*Math.min(1,share(m,a))+"%";r.b.textContent=$Z(v==null?"":`${$D(num(100*s))}%`)}if(open)card(RACE.find(m=>m.id===open));if(!run)told(Math.round(y),open)}
  const stop=()=>{cancelAnimationFrame(raf);run=0;told(Math.round(y),open);pl.setAttribute("aria-pressed","true");pl.setAttribute("aria-label","Afspil 1850 til 2050")};
  function play(){if(run)return stop();if(y>=2050)y=1850;else if(Math.round(y)===2025)y=1850;run=1;pl.setAttribute("aria-pressed","false");pl.setAttribute("aria-label","Stop");let last=performance.now();const go=t=>{if(!run)return;y=Math.min(2050,y+(t-last)/1000*13);last=t;draw();if(y>=2050)return stop();raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)}
  pl.onclick=play;pl.setAttribute("aria-pressed","true");rg.oninput=()=>{stop();y=+rg.value;draw()};
  for(const m of RACE)rows[m.id].e.querySelector("button").onclick=()=>{const was=open;if(was){rows[was].d.hidden=true;rows[was].e.querySelector("button").setAttribute("aria-expanded","false");rows[was].e.classList.remove("on")}open=was===m.id?"":m.id;if(open){card(m);rows[m.id].d.hidden=false;rows[m.id].e.querySelector("button").setAttribute("aria-expanded","true");rows[m.id].e.classList.add("on")}told(Math.round(y),open)};
  draw();if(rows[machine])rows[machine].e.querySelector("button").click();return{play,set:v=>{stop();y=v;draw()},open:id=>rows[id].e.querySelector("button").click()};
}
/* made by a program from /assets/js/theory/race.js, sha256 ed25f823913f814c */
