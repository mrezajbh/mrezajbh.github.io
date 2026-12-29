import{$D,$P,$Z}from"../i18n.js";// The instruments of the questions of science (missions.js, QUESTIONS): a row of small displays under the strip that follows the game, and the window with the chart, the law behind it and the paper.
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
const pc=(v,d=0)=>(100*v).toFixed(d)+"%",cut=v=>Math.max(0,Math.min(1,v)),sign=v=>signed(v<0?"−":"+",Math.abs(Math.round(100*v))+"%"),link=([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${$D(n)}</a>`,plant=k=>pic({k:"n",v:K[k]});
export const NAME={sun:"Solceller",wind:"Vindmøller",battery:"Batterier",electro:"Elektrolysører"},KEYS=Object.keys(NAME);
// ---------- what the papers say
// growth in a year as a part of all power (Cherp and others 2021): the fastest years of a country, the middle half of the countries, their mean, and the fastest of all; need: what half of the scenarios that keep the Earth below 1.5 °C ask of the whole world at least
export const GROWTH={wind:{half:[.6,1.1],mean:.8,top:2.6,who:"Irland",need:1.3},sun:{half:[.4,.9],mean:.6,top:1.8,who:"Chile",need:1.4}};
// a Dane in 2020 and in 2050 in the CLEVER scenario: [key, icon, name, 2020, 2050, unit]
export const HABIT=[["car","car","I bil",7179,4073,"km"],["goods","truck","Gods på vej",2573,1678,/*t*/"ton-km"],["rail","train","Med tog",1137,2604,"km"],["fly","plane","Flyrejser til udlandet",3313,1419,"km"],["tub","shower","Varmt vand",661,436,"kWh"],["home","plug","Maskiner i hjemmet",1271,754,"kWh"]];
// °C in the 13 towns, their mean: [name, before industry, 2 °C warmer with the current, 2 °C warmer and the current has stopped] (van Westen and Baatsen 2025, own mean of their data)
export const ICE=[["Sommer",15.4,19.6,13.7],["Hele året",7.9,12.3,4.0],["Vinter",1.2,6.0,-4.5]],DAYS={ice:[16.5,75],frost:[63,152],cold:[-16.3,-34.1]};
// ---------- the state of the instruments
const next=S=>Math.max(0,Math.min(2,S.t-17));
// the speed limit: how much of what these ten years allow is taken, and how much the fastest country would have taken by now
export function pace(L,k){const o=L.pace(K[k]);if(!o)return null;const f=o.most>0?o.used/o.most:0,by=Math.min(1,Math.max(2,L.y)/10);return{f,by,as:cut(f/by),year:100*PACE[k]*f}}
// [picture, value, small words, how full the bar is (or null), where its mark stands (or null), done, words for those who hear it]
const CELLS={
  learn:L=>KEYS.map(k=>{const v=M.left(L,k),a=M.MARK[k];return[plant(k),pc(v),`mærke ${$D(pc(a))}`,cut((1-v)/(1-a)),null,v<=a+1e-9,`${$D(NAME[k])}: ${$D(pc(v))} af prisen i 2020, mærket er ${$D(pc(a))}`]}),
  limit:L=>["wind","sun"].map(k=>{const o=pace(L,k)||{f:0,by:0,as:0},w=GROWTH[k];return[plant(k),pc(o.as),`af hastigheden i ${$D(w.who)}`,cut(o.f),o.by,o.as>=.97,`${$D(NAME[k])}: ${$D(pc(o.as))} af hastigheden i ${$D(w.who)}`]}),
  enough:L=>HABIT.map(([k,i,n])=>{const v=LESS[k][next(L.S)];return[ic(i,20),sign(v-1),"",null,null,false,`${$D(n)}: ${$D(sign(v-1))} i forhold til 2020`]}),
  amoc:L=>{const x=M.cold(L);return[[ic("snow",20),CHILL.winter[1].toFixed(1).replace("-","−")+"°",`en vinter, var ${$D(CHILL.winter[0])}°`,null,null,false,`En vinter har ${$D(CHILL.winter[1].toFixed(1))} grader i gennemsnit, det var ${$D(CHILL.winter[0])}`],[ic("heat",20),sign(G.chill.x-1),"varmebehov",null,null,false,`Varmebehovet er ${$D(sign(G.chill.x-1))}`],[ic("power",20),pc(Math.floor(10*x.cover)/1000,1),"af strømmen",cut(x.cover/99.5),null,x.cover>=99.5,`${$D(x.cover.toFixed(1))}% af den strøm, der er brug for`]]},
  steps:(L,v)=>v.x.steps.map(([y,p],i)=>[ic(i<v.step?"check":"list",20),"−"+pc(1-p),`i ${$D(M.start(v.x)+y)}`,i<v.step?1:i===v.step?cut(v.m?v.m.f:0):0,null,i<v.step,`${$D(pc(1-p))} mindre i ${$D(M.start(v.x)+y)}${i<v.step?", nået":""}`])};
export const has=x=>!!CELLS[x.id];
export const cells=(L,v)=>CELLS[v.x.id](L,v);
export const row=(L,v)=>{const C=cells(L,v);return`<span class="qg-r n${C.length}">${C.map(([p,b,s,f,m,ok])=>`<span class="qg-c${ok?" ok":""}">${$D(p)}<b>${$D(b)}</b>${s?`<small>${$D(s)}</small>`:""}${f===null?"":`<u><i style="width:${(100*f).toFixed(0)}%"></i>${m===null?"":`<s style="left:${(100*m).toFixed(0)}%"></s>`}</u>`}</span>`).join("")}</span>`};
export const spoken=(L,v)=>cells(L,v).map(c=>c[6]).join(". ");
// ---------- the window: what is played, the law behind it, the chart and the paper
const SAY={
  learn:{h:"Det, der bygges, gør det næste billigere",law:"pris<sub>næste</sub> = pris<sub>2020</sub> · (bygget / bygget indtil 2019)<sup>−b</sup>, b = −log<sub>2</sub>(1 − fald for hver fordobling)",
    p:"T. P. Wright fandt dette i 1936 ved bygningen af flyvemaskiner: hver gang der er lavet dobbelt så meget, falder omkostningen med den samme andel. Artiklen af Glenk, Meier og Reichelstein målte det for energiomstillingens maskiner.",
    rule:"Dette spils verden bygger lige så meget for hver person, som du gør, så dit Danmark flytter prisen for hele verden. Møller på havet lærer som dem på land. For elektrolysører er linjen trukket langt ud over det, der blev målt: i 2019 havde hele verden kun 49 MW.",
    s:[["Glenk m.fl. 2021","https://link.springer.com/article/10.1007/s41471-021-00114-8"],["om Wright: NBER working paper 7127","https://www.nber.org/papers/w7127.pdf"],["Our World in Data, CC BY 4.0: IRENA 2025, Nemet 2009, Farmer og Lafond 2016","https://ourworldindata.org/grapher/solar-pv-prices-vs-cumulative-capacity"]]},
  limit:{h:"Hvor hurtige landene virkelig var",law:"ny strøm på et år ≤ 2,6% (vind) og 1,8% (sol) af al strøm",
    p:"En ny slags strøm vokser langsomt i begyndelsen, så hurtigt, så jævnt, indtil der er nok af den. Artiklen så på de 60 største lande og målte den hurtigste del af denne kurve. I halvdelen af de scenarier, der holder Jorden under 1,5 °C, skal hele verden tilføje mere end 1,3% (vind) og 1,4% (sol) hvert år.",
    rule:"I denne verden kan intet år være hurtigere, end det hurtigste land nogensinde var: Irland med vind på land, Chile med solen. Det, der er slidt op, kan erstattes ved siden af. Alt andet kan bygges så hurtigt, som hold og penge tillader.",
    s:[["Cherp m.fl. 2021, Nature Energy","https://research.chalmers.se/en/publication/525222"],["Chalmers University","https://www.chalmers.se/en/current/news/see-expansion-of-wind-and-solar-power-too-slow-to-stop-climate-change/"]]},
  enough:{h:"Hvad en dansker gør i CLEVER-scenariet",law:"energi = det, folk gør × energi for hver gang, de gør det",
    p:"Bedre maskiner ændrer kun den anden faktor. De 26 organisationer fra 20 europæiske lande, der skrev CLEVER, ændrer også den første: for hvert land ledte de efter et spænd mellem det, et anstændigt liv kræver, og det, klimaet tillader. I 2050 har Europa så brug for halvt så meget energi som i 2019.",
    rule:"Danskerne i denne verden gør, hvad den danske del af scenariet siger, fra 2020'erne og frem. Resten af det (boliger, datacentre, mad) er ladt, som det var: boliger, fabrikker og landbrug er dit valg.",
    s:[["Wiese m.fl. 2024, Nature Communications","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11490562/"],["CLEVER, data for Danmark","https://zenodo.org/records/11546125"]]},
  amoc:{h:"Danmark uden den varme havstrøm",law:"varmebehov ∝ graddage = Σ (17 °C − døgnets temperatur)",
    p:"Havstrømmen bringer varme fra den sydlige til den nordlige del af Atlanterhavet. Forskerne lod en klimamodel køre i århundreder med havstrømmen slået fra og Jorden 2 °C varmere. I de 13 byer har det koldeste døgn på ti år så −34 °C i stedet for −16 °C, og der er 75 isdøgn om året i stedet for 17.",
    rule:"Dette er et tankeeksperiment. Danmarks Meteorologiske Institut forventer, at havstrømmen bliver 30 til 40% svagere frem til 2100, og intet pludseligt stop før det. Modellen har felter på omkring 200 km, så dens forfattere beder om forsigtighed med enkelte steder. En sommermåned kræver ingen varme her, selv om den også er koldere.",
    s:[["van Westen og Baatsen 2025","https://www.uu.nl/en/publication/what-will-happen-to-europe-if-the-gulf-stream-weakens-significantly"],["deres data, CC BY 4.0","https://zenodo.org/records/15490235"],["Danmarks Meteorologiske Institut 2025","https://ft.dk/samling/20241/almdel/KEF/bilag/159/2978421.pdf"]]},
  steps:{h:"Tre trin med en dato",law:"netto drivhusgas = det, der udledes − det, der lagres eller optages",
    p:"Den danske klimalov fastsætter de to første trin og vil have klimaneutralitet i 2045 og 110% mindre i 2050. Den Europæiske Unions lov fastsætter det tredje for alle dens lande tilsammen. Tallene sammenlignes med 1990.",
    rule:"Spillet tæller i årtier, så dets trin sammenlignes med gennemsnittet for 1990'erne, 81 Mt om året i dette spil. Unionens lov binder ikke hvert land til 90%, her gør den.",
    s:[["Argus Media, 30. september 2026","https://www.argusmedia.com/en/news-and-insights/latest-market-news/2884877-denmark-clear-it-will-hit-2030-2035-climate-goals"],["Europa-Kommissionen","https://climate.ec.europa.eu/areas-action/climate-strategies-targets/2040-climate-target_en"]]}};
const num=x=>Math.abs(x)>=1000?Math.round(x).toLocaleString("en-US"):String(x),deg=x=>x.toFixed(1).replace("-","−");
// the numbers of the chart as a table
function table(L,v){
  const t=(head,rows)=>`<table><thead><tr>${head.map(h=>`<th scope="col">${$D(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${$D(r[0])}</th>${r.slice(1).map(c=>`<td>${$D(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,id=v.x.id;
  if(id==="learn")return t(["","Fald for hver fordobling","Fordoblinger siden 2019","Pris, 2020 = 100%"],KEYS.map(k=>[NAME[k],pc(1-LEARN[k].left,1),twice(L,k).toFixed(1),pc(M.left(L,k))]));
  if(id==="limit")return t(["% af al strøm om året","Landenes gennemsnit","Hurtigst","Dine ordrer for disse ti år"],["wind","sun"].map(k=>{const o=pace(L,k);return[NAME[k],GROWTH[k].mean,`${GROWTH[k].top} (${GROWTH[k].who})`,o?o.year.toFixed(1):"0"]}));
  if(id==="enough")return t(["En dansker, hvert år","2020","Nu","2050"],HABIT.map(([k,,n,a,b,u])=>[listing([n,u]),num(a),num(Math.round(a*LESS[k][next(L.S)])),num(b)]));
  if(id==="amoc")return t(["°C, gennemsnit af de 13 byer","Før industrien","2 °C varmere","2 °C varmere, ingen havstrøm"],ICE.map(r=>[r[0],...r.slice(1).map(deg)]));
  return t(["","Tilladt, Mt om året","Dit Danmark"],v.x.steps.map(([y,p],i)=>[M.start(v.x)+y,mt(M.goal(v.x,i)),i<v.step?"til tiden":/*t*/"åben"]));
}
export const paper=(L,v)=>{const x=SAY[v.x.id];return`<div class="lv-mo lv-qw qg-w"><h2 tabindex="-1" data-f="head">${$D(x.h)}</h2><p class="qg-e">${$D(x.law)}</p><div class="qg-f" data-k="${v.x.id}"></div><details class="qg-t"><summary>Diagrammets tal</summary>${$D(table(L,v))}</details><p>${$D(x.p)}</p><h3>Hvad der er en regel i dette spil</h3><p>${$D(x.rule)}</p><p class="sr">Kilder: ${$D(listing(x.s.map(link)))}</p><div class="lv-qr"><button type="button" class="g-b lv-b1" data-do="lv" data-v="${v.end?"back":"shut1"}" data-f="lvshut1">${$D(ic(v.end?"check":"play",18))}${v.end?"Tilbage":"Fortsæt"}</button></div></div>`};
// how many times what the world had at the end of 2019 has doubled since then
export const twice=(L,k)=>{const x=M.left(L,k);return Math.log2(x)/Math.log2(LEARN[k].left)};
// real solar modules, end of 2019 to end of 2025: how many times as much as in 2019, price against 2019 (Our World in Data; constant dollars of 2025)
export const SUN=[[1,1],[1.2244,.6957],[1.4726,.7379],[1.8015,.7858],[2.43,.5857],[3.2162,.285],[4.0968,.2575]];
// ---------- the charts
export function draw(root,L,v){
  const el=root.querySelector(".qg-f");if(!el)return null;const id=v.x.id;
  if(id==="learn"){
    const D=KEYS.map(k=>twice(L,k)),most=Math.max(6,Math.ceil(Math.max(...D)+1)),step=most>12?4:most>8?2:1,p=new Plot(el,{x:[0,most],y:[0,100],xt:Array.from({length:Math.floor(most/step)+1},(_,i)=>i*step),yt:[0,25,50,75,100],xl:"gange fordoblet siden 2019",yl:"Pris, 2020 = 100%",label:"Prisen på fire teknologier mod antallet af fordoblinger",pad:[22,14,32,36]});
    KEYS.forEach((k,i)=>{p.line(k,Array.from({length:61},(_,j)=>[most*j/60,100*LEARN[k].left**(most*j/60)]),"qg-l s"+i)});p.cross("real",SUN.map(([x,y])=>[Math.log2(x),100*y]),"qg-x",3.5);
    KEYS.forEach((k,i)=>p.dot("d"+k,D[i],100*M.left(L,k),6,"qg-d s"+i));
    el.insertAdjacentHTML("afterend",$Z(`<ul class="qg-g">${KEYS.map((k,i)=>`<li><i class="s${i}"></i>${$D(NAME[k])} <b>${$D(pc(M.left(L,k)))}</b></li>`).join("")}<li><i class="x"></i>Virkelige solcellemoduler, 2019 til 2025</li></ul>`));return p;
  }
  if(id==="limit"){
    const p=new Plot(el,{x:[0,3],y:[0,2],xt:[0,1,2,3],yt:[],fx:x=>x+"%",xl:"vækst på et år, del af al strøm",label:"Hurtigste vækst af vind- og solkraft i lande",pad:[8,14,32,12]});
    ["wind","sun"].forEach((k,i)=>{const w=GROWTH[k],y=1.5-i,o=pace(L,k);p.word("n"+k,0,y+.36,NAME[k],"qg-n",0,0);p.line("a"+k,[[0,y],[3,y]],"qg-a");p.box("h"+k,w.half[0],w.half[1],y-.13,y+.13,"qg-h");p.line("m"+k,[[w.mean,y-.19],[w.mean,y+.19]],"qg-m");p.line("q"+k,[[w.need,y-.19],[w.need,y+.19]],"qg-q");p.dot("t"+k,w.top,y,5.5,"qg-o");p.word("w"+k,w.top,y,`${w.who} ${w.top}%`,"qg-s",0,-13,"middle");if(o)p.dot("y"+k,o.year,y,7,"qg-d c0")});
    el.insertAdjacentHTML("afterend",$Z("<ul class=\"qg-g\"><li><i class=\"c0\"></i>Dine ordrer for disse ti år</li><li><i class=\"h\"></i>Den midterste halvdel af landene, linje: deres gennemsnit</li><li><i class=\"q\"></i>Hvad halvdelen af scenarierne for 1,5 °C kræver, mindst</li></ul>"));return p;
  }
  if(id==="enough"){
    const p=new Plot(el,{x:[0,240],y:[0,6],xt:[0,50,100,150,200],yt:[],fx:x=>x+"%",xl:"2020 = 100%",label:"Hvad en dansker gør, i forhold til 2020",pad:[6,14,32,12]});p.line("one",[[100,0],[100,6]],"qg-1");
    HABIT.forEach(([k,,n,a,b],i)=>{const y=5.5-i,now=100*LESS[k][next(L.S)],to=100*b/a;p.box("b"+k,0,now,y-.36,y-.04,"qg-b");p.dot("e"+k,to,y-.2,5,"qg-o");p.word("n"+k,0,y,n,"qg-n",0,-4)});
    el.insertAdjacentHTML("afterend",$Z(`<ul class="qg-g"><li><i class="b"></i>I ${$D(1850+10*L.S.t)}'erne</li><li><i class="o"></i>I 2050</li></ul>`));return p;
  }
  if(id==="amoc"){
    const p=new Plot(el,{x:[-13,22],y:[0,3],xt:[-5,0,5,10,15,20],yt:[],fx:x=>deg(x).replace(".0","")+"°",xl:"°C, gennemsnit af de 13 byer",label:"Temperaturer i Danmark med og uden havstrømmen",pad:[8,14,32,12]});p.line("zero",[[0,0],[0,3]],"qg-1");
    ICE.forEach(([n,a,b,c],i)=>{const y=2.5-i;p.word("n"+i,-13,y,n,"qg-n",0,4);p.line("l"+i,[[c,y],[b,y]],"qg-a");p.dot("a"+i,a,y,5,"qg-p");p.dot("b"+i,b,y,6,"qg-d c1");p.dot("c"+i,c,y,6,"qg-d c0");p.word("v"+i,c,y,deg(c)+"°","qg-s",0,-11,"middle");p.word("w"+i,b,y,deg(b)+"°","qg-s",0,-11,"middle")});
    el.insertAdjacentHTML("afterend",$Z("<ul class=\"qg-g\"><li><i class=\"c0\"></i>2 °C varmere, havstrømmen er stoppet</li><li><i class=\"c1\"></i>2 °C varmere, havstrømmen løber</li><li><i class=\"p\"></i>Før industrien</li></ul>"));return p;
  }
  const x0=M.start(v.x),real=v.x.steps.map((s,i)=>M.goal(v.x,i)),log=(v.log||[]).slice(),top=Math.max(50,...log.map(q=>q[1])),p=new Plot(el,{x:[x0,x0+20],y:[0,Math.ceil(top/10)*10],xt:[2020,2025,2030,2035,2040],yt:[0,10,20,30,40,50].filter(y=>y<=top+1),yl:"Mt CO₂e om året",label:"Dit Danmarks drivhusgas og lovens tre trin",pad:[22,16,24,34]});
  const S=[];v.x.steps.forEach(([y],i)=>{const a=x0+(i?v.x.steps[i-1][0]:0);S.push([a,real[i]],[x0+y,real[i]])});p.line("law",S,"qg-k");v.x.steps.forEach(([y,q],i)=>{p.dot("k"+i,x0+y,real[i],5,i<v.step?"qg-d c1":"qg-o");p.word("t"+i,x0+y,real[i],"−"+pc(1-q),"qg-s",-7,-8,"end")});
  if(log.length){const now=x0+Math.max(log.at(-1)[0],v.years);p.line("you",[...log.flatMap(([y,n],i)=>i?[[x0+y,log[i-1][1]],[x0+y,n]]:[[x0+y,n]]),[now,log.at(-1)[1]]],"qg-l c0");p.dot("now",now,log.at(-1)[1],6.5,"qg-d c0")}
  el.insertAdjacentHTML("afterend",$Z("<ul class=\"qg-g\"><li><i class=\"c0\"></i>Dit Danmark</li><li><i class=\"k\"></i>Hvad loven tillader ved hver dato</li></ul>"));return p;
}
/* made by a program from /assets/js/game/gauge.js, sha256 bd202fe95ad0367e */
