// The instruments of the questions of science (missions.js, QUESTIONS): a row of small displays under the strip that follows the game, and the window with the chart, the law behind it and the paper.
// The numbers of the papers stand here and in worlds.js with their sources; everything else is read from the running game (live.js, engine.js).
import {G} from "./data.js";
import * as M from "./missions.js";
import {LEARN,LESS,CHILL,PACE} from "./worlds.js";
import {K} from "./policy.js";
import {pic} from "./dock.js";
import {ic} from "./icons.js";
import {mt} from "./fmt.js";
import {listing,signed} from "./join.js";
import {Plot} from "./lab/plot.js";
const pc=(v,d=0)=>(100*v).toFixed(d)+"%",cut=v=>Math.max(0,Math.min(1,v)),sign=v=>signed(v<0?"−":"+",Math.abs(Math.round(100*v))+"%"),link=([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`,plant=k=>pic({k:"n",v:K[k]});
export const NAME={sun:"Solar cells",wind:"Wind turbines",battery:"Batteries",electro:"Electrolysers"},KEYS=Object.keys(NAME);
// ---------- what the papers say
// growth in a year as a part of all power (Cherp and others 2021): the fastest years of a country, the middle half of the countries, their mean, and the fastest of all; need: what half of the scenarios that keep the Earth below 1.5 °C ask of the whole world at least
export const GROWTH={wind:{half:[.6,1.1],mean:.8,top:2.6,who:"Ireland",need:1.3},sun:{half:[.4,.9],mean:.6,top:1.8,who:"Chile",need:1.4}};
// a Dane in 2020 and in 2050 in the CLEVER scenario: [key, icon, name, 2020, 2050, unit]
export const HABIT=[["car","car","By car",7179,4073,"km"],["goods","truck","Goods on the road",2573,1678,/*t*/"tonne-km"],["rail","train","By train",1137,2604,"km"],["fly","plane","Flights abroad",3313,1419,"km"],["tub","shower","Hot water",661,436,"kWh"],["home","plug","Machines at home",1271,754,"kWh"]];
// °C in the 13 towns, their mean: [name, before industry, 2 °C warmer with the current, 2 °C warmer and the current has stopped] (van Westen and Baatsen 2025, own mean of their data)
export const ICE=[["Summer",15.4,19.6,13.7],["Whole year",7.9,12.3,4.0],["Winter",1.2,6.0,-4.5]],DAYS={ice:[16.5,75],frost:[63,152],cold:[-16.3,-34.1]};
// ---------- the state of the instruments
const next=S=>Math.max(0,Math.min(2,S.t-17));
// the speed limit: how much of what these ten years allow is taken, and how much the fastest country would have taken by now
export function pace(L,k){const o=L.pace(K[k]);if(!o)return null;const f=o.most>0?o.used/o.most:0,by=Math.min(1,Math.max(2,L.y)/10);return{f,by,as:cut(f/by),year:100*PACE[k]*f}}
// [picture, value, small words, how full the bar is (or null), where its mark stands (or null), done, words for those who hear it]
const CELLS={
  learn:L=>KEYS.map(k=>{const v=M.left(L,k),a=M.MARK[k];return[plant(k),pc(v),`mark ${pc(a)}`,cut((1-v)/(1-a)),null,v<=a+1e-9,`${NAME[k]}: ${pc(v)} of the price of 2020, the mark is ${pc(a)}`]}),
  limit:L=>["wind","sun"].map(k=>{const o=pace(L,k)||{f:0,by:0,as:0},w=GROWTH[k];return[plant(k),pc(o.as),`of the speed of ${w.who}`,cut(o.f),o.by,o.as>=.97,`${NAME[k]}: ${pc(o.as)} of the speed of ${w.who}`]}),
  enough:L=>HABIT.map(([k,i,n])=>{const v=LESS[k][next(L.S)];return[ic(i,20),sign(v-1),"",null,null,false,`${n}: ${sign(v-1)} against 2020`]}),
  amoc:L=>{const x=M.cold(L);return[[ic("snow",20),CHILL.winter[1].toFixed(1).replace("-","−")+"°","a winter, was "+CHILL.winter[0]+"°",null,null,false,`A winter has ${CHILL.winter[1].toFixed(1)} degrees on average, it was ${CHILL.winter[0]}`],[ic("heat",20),sign(G.chill.x-1),"need for heat",null,null,false,`The need for heat is ${sign(G.chill.x-1)}`],[ic("power",20),pc(Math.floor(10*x.cover)/1000,1),"of the power",cut(x.cover/99.5),null,x.cover>=99.5,`${x.cover.toFixed(1)}% of the power that is needed`]]},
  steps:(L,v)=>v.x.steps.map(([y,p],i)=>[ic(i<v.step?"check":"list",20),"−"+pc(1-p),`in ${M.start(v.x)+y}`,i<v.step?1:i===v.step?cut(v.m?v.m.f:0):0,null,i<v.step,`${pc(1-p)} less in ${M.start(v.x)+y}${i<v.step?", done":""}`])};
export const has=x=>!!CELLS[x.id];
export const cells=(L,v)=>CELLS[v.x.id](L,v);
export const row=(L,v)=>{const C=cells(L,v);return`<span class="qg-r n${C.length}">${C.map(([p,b,s,f,m,ok])=>`<span class="qg-c${ok?" ok":""}">${p}<b>${b}</b>${s?`<small>${s}</small>`:""}${f===null?"":`<u><i style="width:${(100*f).toFixed(0)}%"></i>${m===null?"":`<s style="left:${(100*m).toFixed(0)}%"></s>`}</u>`}</span>`).join("")}</span>`};
export const spoken=(L,v)=>cells(L,v).map(c=>c[6]).join(". ");
// ---------- the window: what is played, the law behind it, the chart and the paper
const SAY={
  learn:{h:"What is built makes the next one cheaper",law:'price<sub>next</sub> = price<sub>2020</sub> · (built ÷ built until 2019)<sup>−b</sup>, &nbsp; b = −log<sub>2</sub>(1 − fall for each doubling)',
    p:"T. P. Wright found this in 1936 in the making of aeroplanes: each time twice as much has been made, the cost falls by the same part. The paper of Glenk, Meier and Reichelstein measured it for the machines of the energy transition.",
    rule:"The world of this game builds as much for each person as you do, so your Denmark moves the price of the whole world. Turbines at sea learn like those on land. For electrolysers the line is drawn far beyond what was measured: in 2019 the whole world had only 49 MW.",
    s:[["Glenk and others 2021","https://link.springer.com/article/10.1007/s41471-021-00114-8"],["on Wright: NBER working paper 7127","https://www.nber.org/papers/w7127.pdf"],["Our World in Data, CC BY 4.0: IRENA 2025, Nemet 2009, Farmer and Lafond 2016","https://ourworldindata.org/grapher/solar-pv-prices-vs-cumulative-capacity"]]},
  limit:{h:"How fast countries really were",law:"new power in a year ≤ 2.6% (wind) and 1.8% (sun) of all power",
    p:"A new kind of power grows slowly at first, then fast, then steadily, until there is enough of it. The paper looked at the 60 largest countries and measured the fastest part of this curve. In half of the scenarios that keep the Earth below 1.5 °C, the whole world has to add more than 1.3% (wind) and 1.4% (sun) in every year.",
    rule:"In this world no year can be faster than the fastest country ever was: Ireland with wind on land, Chile with the sun. What is worn out can be replaced beside that. Everything else can be built as fast as crews and money allow.",
    s:[["Cherp and others 2021, Nature Energy","https://research.chalmers.se/en/publication/525222"],["Chalmers University","https://www.chalmers.se/en/current/news/see-expansion-of-wind-and-solar-power-too-slow-to-stop-climate-change/"]]},
  enough:{h:"What a Dane does in the CLEVER scenario",law:"energy = what people do × energy for each time they do it",
    p:"Better machines change only the second factor. The 26 organisations from 20 European countries who wrote CLEVER change the first one, too: for each country they looked for a range between what a decent life needs and what the climate allows. In 2050 Europe then needs half as much energy as in 2019.",
    rule:"The Danes of this world do what the Danish part of the scenario says, from the 2020s on. The rest of it (homes, data centres, food) is left as it was: homes, factories and farms are your choice.",
    s:[["Wiese and others 2024, Nature Communications","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11490562/"],["CLEVER, data for Denmark","https://zenodo.org/records/11546125"]]},
  amoc:{h:"Denmark without the warm current",law:"need for heat ∝ degree days = Σ (17 °C − temperature of the day)",
    p:"The current brings heat from the south to the north of the Atlantic. The researchers let a climate model run for centuries with the current switched off and the Earth 2 °C warmer. In the 13 towns the coldest day in ten years then has −34 °C instead of −16 °C, and there are 75 days of ice a year instead of 17.",
    rule:"This is a thought experiment. The Danish Meteorological Institute expects the current to become 30 to 40% weaker until 2100, and no sudden stop before that. The model has squares of about 200 km, so its authors ask for care with single places. A summer month needs no heat here, although it is colder, too.",
    s:[["van Westen and Baatsen 2025","https://www.uu.nl/en/publication/what-will-happen-to-europe-if-the-gulf-stream-weakens-significantly"],["their data, CC BY 4.0","https://zenodo.org/records/15490235"],["Danish Meteorological Institute 2025","https://ft.dk/samling/20241/almdel/KEF/bilag/159/2978421.pdf"]]},
  steps:{h:"Three steps with a date",law:"net greenhouse gas = what is let out − what is stored or taken up",
    p:"The Danish Climate Act fixes the first two steps and wants climate neutrality in 2045 and 110% less in 2050. The law of the European Union fixes the third one for all its countries together. The numbers are compared with 1990.",
    rule:"The game counts in decades, so its steps are compared with the mean of the 1990s, 81 Mt a year in this game. The law of the Union does not bind each country to 90%, here it does.",
    s:[["Argus Media, 30 September 2026","https://www.argusmedia.com/en/news-and-insights/latest-market-news/2884877-denmark-clear-it-will-hit-2030-2035-climate-goals"],["European Commission","https://climate.ec.europa.eu/areas-action/climate-strategies-targets/2040-climate-target_en"]]}};
const num=x=>Math.abs(x)>=1000?Math.round(x).toLocaleString("en-US"):String(x),deg=x=>x.toFixed(1).replace("-","−");
// the numbers of the chart as a table
function table(L,v){
  const t=(head,rows)=>`<table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`,id=v.x.id;
  if(id==="learn")return t(["","Falls for each doubling","Doublings since 2019","Price, 2020 = 100%"],KEYS.map(k=>[NAME[k],pc(1-LEARN[k].left,1),twice(L,k).toFixed(1),pc(M.left(L,k))]));
  if(id==="limit")return t(["% of all power a year","Mean of the countries","Fastest","Your orders for these ten years"],["wind","sun"].map(k=>{const o=pace(L,k);return[NAME[k],GROWTH[k].mean,`${GROWTH[k].top} (${GROWTH[k].who})`,o?o.year.toFixed(1):"0"]}));
  if(id==="enough")return t(["A Dane, each year","2020","Now","2050"],HABIT.map(([k,,n,a,b,u])=>[listing([n,u]),num(a),num(Math.round(a*LESS[k][next(L.S)])),num(b)]));
  if(id==="amoc")return t(["°C, mean of the 13 towns","Before industry","2 °C warmer","2 °C warmer, no current"],ICE.map(r=>[r[0],...r.slice(1).map(deg)]));
  return t(["","Allowed, Mt a year","Your Denmark"],v.x.steps.map(([y,p],i)=>[M.start(v.x)+y,mt(M.goal(v.x,i)),i<v.step?"in time":/*t*/"open"]));
}
export const paper=(L,v)=>{const x=SAY[v.x.id];return`<div class="lv-mo lv-qw qg-w"><h2 tabindex="-1" data-f="head">${x.h}</h2><p class="qg-e">${x.law}</p><div class="qg-f" data-k="${v.x.id}"></div><details class="qg-t"><summary>The numbers of the chart</summary>${table(L,v)}</details><p>${x.p}</p><h3>What is a rule of this game</h3><p>${x.rule}</p><p class="sr">Sources: ${listing(x.s.map(link))}</p><div class="lv-qr"><button type="button" class="g-b lv-b1" data-do="lv" data-v="${v.end?"back":"shut1"}" data-f="lvshut1">${ic(v.end?"check":"play",18)}${v.end?"Back":"Go on"}</button></div></div>`};
// how many times what the world had at the end of 2019 has doubled since then
export const twice=(L,k)=>{const x=M.left(L,k);return Math.log2(x)/Math.log2(LEARN[k].left)};
// real solar modules, end of 2019 to end of 2025: how many times as much as in 2019, price against 2019 (Our World in Data; constant dollars of 2025)
export const SUN=[[1,1],[1.2244,.6957],[1.4726,.7379],[1.8015,.7858],[2.43,.5857],[3.2162,.285],[4.0968,.2575]];
// ---------- the charts
export function draw(root,L,v){
  const el=root.querySelector(".qg-f");if(!el)return null;const id=v.x.id;
  if(id==="learn"){
    const D=KEYS.map(k=>twice(L,k)),most=Math.max(6,Math.ceil(Math.max(...D)+1)),step=most>12?4:most>8?2:1,p=new Plot(el,{x:[0,most],y:[0,100],xt:Array.from({length:Math.floor(most/step)+1},(_,i)=>i*step),yt:[0,25,50,75,100],xl:"times doubled since 2019",yl:"Price, 2020 = 100%",label:"Price of four technologies against the number of doublings",pad:[22,14,32,36]});
    KEYS.forEach((k,i)=>{p.line(k,Array.from({length:61},(_,j)=>[most*j/60,100*LEARN[k].left**(most*j/60)]),"qg-l s"+i)});p.cross("real",SUN.map(([x,y])=>[Math.log2(x),100*y]),"qg-x",3.5);
    KEYS.forEach((k,i)=>p.dot("d"+k,D[i],100*M.left(L,k),6,"qg-d s"+i));
    el.insertAdjacentHTML("afterend",`<ul class="qg-g">${KEYS.map((k,i)=>`<li><i class="s${i}"></i>${NAME[k]} <b>${pc(M.left(L,k))}</b></li>`).join("")}<li><i class="x"></i>Real solar modules, 2019 to 2025</li></ul>`);return p;
  }
  if(id==="limit"){
    const p=new Plot(el,{x:[0,3],y:[0,2],xt:[0,1,2,3],yt:[],fx:x=>x+"%",xl:"growth in a year, part of all power",label:"Fastest growth of wind and solar power in countries",pad:[8,14,32,12]});
    ["wind","sun"].forEach((k,i)=>{const w=GROWTH[k],y=1.5-i,o=pace(L,k);p.word("n"+k,0,y+.36,NAME[k],"qg-n",0,0);p.line("a"+k,[[0,y],[3,y]],"qg-a");p.box("h"+k,w.half[0],w.half[1],y-.13,y+.13,"qg-h");p.line("m"+k,[[w.mean,y-.19],[w.mean,y+.19]],"qg-m");p.line("q"+k,[[w.need,y-.19],[w.need,y+.19]],"qg-q");p.dot("t"+k,w.top,y,5.5,"qg-o");p.word("w"+k,w.top,y,`${w.who} ${w.top}%`,"qg-s",0,-13,"middle");if(o)p.dot("y"+k,o.year,y,7,"qg-d c0")});
    el.insertAdjacentHTML("afterend",'<ul class="qg-g"><li><i class="c0"></i>Your orders for these ten years</li><li><i class="h"></i>Middle half of the countries, line: their mean</li><li><i class="q"></i>What half of the scenarios for 1.5 °C ask for, at least</li></ul>');return p;
  }
  if(id==="enough"){
    const p=new Plot(el,{x:[0,240],y:[0,6],xt:[0,50,100,150,200],yt:[],fx:x=>x+"%",xl:"2020 = 100%",label:"What a Dane does, against 2020",pad:[6,14,32,12]});p.line("one",[[100,0],[100,6]],"qg-1");
    HABIT.forEach(([k,,n,a,b],i)=>{const y=5.5-i,now=100*LESS[k][next(L.S)],to=100*b/a;p.box("b"+k,0,now,y-.36,y-.04,"qg-b");p.dot("e"+k,to,y-.2,5,"qg-o");p.word("n"+k,0,y,n,"qg-n",0,-4)});
    el.insertAdjacentHTML("afterend",`<ul class="qg-g"><li><i class="b"></i>In the ${1850+10*L.S.t}s</li><li><i class="o"></i>In 2050</li></ul>`);return p;
  }
  if(id==="amoc"){
    const p=new Plot(el,{x:[-13,22],y:[0,3],xt:[-5,0,5,10,15,20],yt:[],fx:x=>deg(x).replace(".0","")+"°",xl:"°C, mean of the 13 towns",label:"Temperatures in Denmark with and without the current",pad:[8,14,32,12]});p.line("zero",[[0,0],[0,3]],"qg-1");
    ICE.forEach(([n,a,b,c],i)=>{const y=2.5-i;p.word("n"+i,-13,y,n,"qg-n",0,4);p.line("l"+i,[[c,y],[b,y]],"qg-a");p.dot("a"+i,a,y,5,"qg-p");p.dot("b"+i,b,y,6,"qg-d c1");p.dot("c"+i,c,y,6,"qg-d c0");p.word("v"+i,c,y,deg(c)+"°","qg-s",0,-11,"middle");p.word("w"+i,b,y,deg(b)+"°","qg-s",0,-11,"middle")});
    el.insertAdjacentHTML("afterend",'<ul class="qg-g"><li><i class="c0"></i>2 °C warmer, the current has stopped</li><li><i class="c1"></i>2 °C warmer, the current flows</li><li><i class="p"></i>Before industry</li></ul>');return p;
  }
  const x0=M.start(v.x),real=v.x.steps.map((s,i)=>M.goal(v.x,i)),log=(v.log||[]).slice(),top=Math.max(50,...log.map(q=>q[1])),p=new Plot(el,{x:[x0,x0+20],y:[0,Math.ceil(top/10)*10],xt:[2020,2025,2030,2035,2040],yt:[0,10,20,30,40,50].filter(y=>y<=top+1),yl:"Mt CO₂e a year",label:"Greenhouse gas of your Denmark and the three steps of the law",pad:[22,16,24,34]});
  const S=[];v.x.steps.forEach(([y],i)=>{const a=x0+(i?v.x.steps[i-1][0]:0);S.push([a,real[i]],[x0+y,real[i]])});p.line("law",S,"qg-k");v.x.steps.forEach(([y,q],i)=>{p.dot("k"+i,x0+y,real[i],5,i<v.step?"qg-d c1":"qg-o");p.word("t"+i,x0+y,real[i],"−"+pc(1-q),"qg-s",-7,-8,"end")});
  if(log.length){const now=x0+Math.max(log.at(-1)[0],v.years);p.line("you",[...log.flatMap(([y,n],i)=>i?[[x0+y,log[i-1][1]],[x0+y,n]]:[[x0+y,n]]),[now,log.at(-1)[1]]],"qg-l c0");p.dot("now",now,log.at(-1)[1],6.5,"qg-d c0")}
  el.insertAdjacentHTML("afterend",'<ul class="qg-g"><li><i class="c0"></i>Your Denmark</li><li><i class="k"></i>What the law allows at each date</li></ul>');return p;
}
