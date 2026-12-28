// The race of the machines towards the limits of nature: a year in the hand, twenty bars, and for each machine the sum behind its bar.
import {RACE,GROUPS,share,WARM,COLD,AIR} from "./limits.js";
import {$,num} from "./kit.js";
const N=20,Y0=1855;                                                                       // a value stands for the middle of its decade
const show=(m,v)=>m.unit==="%"?num(100*v,v<.1?1:0)+"%":m.unit==="×"?num(v,v<1?2:1):num(v,v<100?1:0);
const amount=(m,v)=>`<b>${show(m,v)}</b>${m.unit==="%"||m.unit==="×"?"":" "+m.unit}`;   // a value with its unit is one piece, so that a language written from right to left keeps the two together
// How each limit comes about. v: value now, y: year
const SUM={
  steam:m=>`Coal could give ${num(100*m.limit)}% of its heat as work: that is its Gibbs energy. An engine first makes a flame and then steam, and loses most of it on the way.`,
  coal:m=>`Coal could give ${num(100*m.limit)}% of its heat as work: that is its Gibbs energy. A flame in cold air already wastes 28% of it, before the first steam is made.`,
  gas:m=>`Methane could give ${num(100*m.limit)}% of its heat as work: that is its Gibbs energy. A flame in cold air wastes 29% of it.`,
  train:()=>`No law forbids that all of the fuel moves the train. For oil the limit is set equal to its heat, as it nearly is for coal and gas.`,
  petrol:()=>`No law forbids that all of the fuel moves the car. This is the car of today; the game counts with it all the time.`,
  stove:m=>`Heat of ${WARM} °C is worth little work. A perfect heat pump that takes the work out of the coal would bring ${num(m.limit,1)} times the heat of the coal.`,
  oilb:m=>`A flame of 2,000 °C makes water of ${WARM} °C. A perfect heat pump that takes the work out of the oil would bring ${num(m.limit,1)} times its heat.`,
  gasb:m=>`Nearly all of the heat reaches the water, and still most of its worth is lost: a perfect heat pump would bring ${num(m.limit,1)} times as much.`,
  hp:m=>`Carnot: warm side divided by the step, ${num(WARM+273.15,1)} K ÷ ${WARM-COLD} K = ${num(m.limit,1)}. Colder water in the radiators makes the step smaller.`,
  wind:()=>`Betz: a rotor that took all of the wind would stop it, and no more wind could come. The best is 16/27, or 59.3%.`,
  sun:()=>`Shockley and Queisser: red light passes through, and blue light brings more energy than the layer can use. One layer ends at 33.7%.`,
  ecar:()=>`No law forbids that all of the power moves the car. It has no flame, so it loses only in the battery, the wires and the motor.`,
  battery:()=>`No law forbids that all of the power comes back.`,
  electro:m=>`Gibbs energy of water: 237.1 kJ/mol ÷ 2.016 g/mol = ${num(m.limit,1)} kWh/kg. Cells need more voltage, to make the reaction fast.`,
  ammonia:m=>`From air and water: 339.3 kJ/mol ÷ 17.03 g/mol = ${num(m.limit,1)} kWh/kg. Most of the loss lies in the electrolyser.`,
  efuel:m=>`From CO<sub>2</sub> and water: 706.4 kJ/mol ÷ 32.04 g/mol = ${num(m.limit,1)} kWh/kg. The work to catch the CO<sub>2</sub> is not in it.`,
  dac:m=>`Least work of sorting: R T ln(1/x) with x = ${num(100*AIR,2)}% of CO<sub>2</sub> gives 19.4 kJ/mol, or ${num(m.limit)} kWh for a tonne.`,
  pyro:m=>`Gibbs energy of methane: 50.5 kJ for 2 mol of hydrogen, or ${num(m.limit,1)} kWh/kg. The plasma heats all of the gas, and that heat is not used again.`,
  split:m=>`Gibbs energy of CO<sub>2</sub>: 257.2 kJ/mol ÷ 28.01 g/mol = ${num(m.limit,2)} kWh/kg of CO. The rest warms the gas, or CO burns back to CO<sub>2</sub>.`,
  arc:m=>`Gibbs energy of nitric oxide: 87.6 kJ/mol ÷ 14.007 g/mol = ${num(m.limit,1)} kWh for a kg of nitrogen. The arc heats all of the air, and only a few percent of it burn.`};

// told(year, open machine): the page writes both into its address
export function race(box,data,{year=2025,machine="",told=()=>{}}={}){
  const D=data.race;let y=Math.min(2050,Math.max(1850,year)),run=0,raf=0,open="";
  const at=(id,y)=>{const L=D[id],x=(y-Y0)/10,i=Math.max(0,Math.min(N-1,Math.floor(x))),j=Math.min(N-1,i+1);if(y<Y0)return L[0];const a=L[i],b=L[j];return a==null?null:b==null?a:a+(b-a)*Math.min(1,x-i)},
    first=id=>D[id].findIndex(v=>v!=null);
  box.innerHTML=`<div class="th-win th-r"><div class="th-top"><button type="button" class="th-stop th-play" aria-label="Play 1850 to 2050"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="p1" d="M6 4v12M14 4v12"/><path class="p2" d="M6.5 4l9 6-9 6z"/></svg></button><b class="th-yr"></b><input type="range" min="1850" max="2050" step="1" aria-label="Year"></div>
   <div class="th-rh" aria-hidden="true"><i><span>0</span><span>50%</span><span>the limit</span></i></div>
   ${GROUPS.map((g,k)=>`<div class="th-gp"><h3>${g}</h3>${RACE.filter(m=>m.g===k).map(m=>`<div class="th-m" data-m="${m.id}"><button type="button" aria-expanded="false"><span class="n">${m.name}</span><i class="tr"><u></u><i></i></i><b></b></button><div class="th-d" hidden></div></div>`).join("")}</div>`).join("")}</div>`;
  const rg=$("input",box),pl=$(".th-play",box),rows=Object.fromEntries(RACE.map(m=>{const e=$(`[data-m=${m.id}]`,box);return[m.id,{e,bar:$(".tr>i",e),old:$(".tr>u",e),b:$("button>b",e),d:$(".th-d",e)}]}));
  function card(m){const r=rows[m.id],v=at(m.id,y),f=first(m.id),a=D[m.id][f],z=D[m.id][N-1];
    r.d.innerHTML=`<p class="th-v">${v==null?`Not there yet. It comes in the ${1850+10*f}s.`:`${amount(m,v)} ${m.say.replace("CO2","CO<sub>2</sub>")} in ${Math.round(y)}. ${m.way==="most"?"Nature allows":"Nature asks for"} ${amount(m,m.limit)}.`}</p><p>${SUM[m.id](m)}</p><p class="th-go">${a===z?"":`${num(100*share(m,a))}% of the limit in the ${1850+10*f}s, ${num(100*share(m,z))}% in the 2040s. `}<a href="game-book.html#${m.book}">How it works</a></p>`}
  function draw(){$(".th-yr",box).textContent=Math.round(y);rg.value=Math.round(y);for(const m of RACE){const r=rows[m.id],v=at(m.id,y),s=v==null?0:Math.min(1,share(m,v)),a=D[m.id][first(m.id)];r.e.classList.toggle("no",v==null);r.bar.style.width=100*s+"%";r.old.style.insetInlineStart=100*Math.min(1,share(m,a))+"%";r.b.textContent=v==null?"":num(100*s)+"%"}if(open)card(RACE.find(m=>m.id===open));if(!run)told(Math.round(y),open)}
  const stop=()=>{cancelAnimationFrame(raf);run=0;told(Math.round(y),open);pl.setAttribute("aria-pressed","true");pl.setAttribute("aria-label","Play 1850 to 2050")};
  function play(){if(run)return stop();if(y>=2050)y=1850;else if(Math.round(y)===2025)y=1850;run=1;pl.setAttribute("aria-pressed","false");pl.setAttribute("aria-label","Stop");let last=performance.now();const go=t=>{if(!run)return;y=Math.min(2050,y+(t-last)/1000*13);last=t;draw();if(y>=2050)return stop();raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)}
  pl.onclick=play;pl.setAttribute("aria-pressed","true");rg.oninput=()=>{stop();y=+rg.value;draw()};
  for(const m of RACE)rows[m.id].e.querySelector("button").onclick=()=>{const was=open;if(was){rows[was].d.hidden=true;rows[was].e.querySelector("button").setAttribute("aria-expanded","false");rows[was].e.classList.remove("on")}open=was===m.id?"":m.id;if(open){card(m);rows[m.id].d.hidden=false;rows[m.id].e.querySelector("button").setAttribute("aria-expanded","true");rows[m.id].e.classList.add("on")}told(Math.round(y),open)};
  draw();if(rows[machine])rows[machine].e.querySelector("button").click();return{play,set:v=>{stop();y=v;draw()},open:id=>rows[id].e.querySelector("button").click()};
}
