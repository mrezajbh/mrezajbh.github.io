// Fourteen worlds to play in. The rules (engine.js) stay the same; a world changes some of the numbers from data.js, and here stands which ones.
// All of them are thought experiments: rules of the game, made from numbers that have a source.
const T0=12;                                                  // T0: the 1970s, from which most worlds go their own way
const run=(v,f)=>{const o=v.slice();let m=null;for(let t=T0;t<v.length;t++)o[t]=m=m===null?v[t]:f(m,v[t]);return o};
const FUEL=["coal","oil","gas"];
// Everything that is a price or a performance of a technology, one value for each decade
function* tables(G){
  for(const k in G.plant)for(const x in G.plant[k])yield[G.plant[k],x];
  for(const k in G.dev)for(const x in G.dev[k])yield[G.dev[k],x];
  for(const x of["ecar","elor","strain","diesel","coalstove","store"])yield[G,x];
  yield[G.grid,"cavern"];
}
const shift=d=>(put,{G,TECH,N})=>{
  for(const[o,x]of tables(G)){const v=o[x];if(Array.isArray(v)&&v.length===N)put(o,x,v.map((y,t)=>t<T0?y:v[Math.min(N-1,t+d)]))}
  for(const r of TECH)for(const i of[1,2])if(r[i]>=T0)put(r,i,r[i]-d);
};
const never=(...L)=>(put,{TECH})=>{for(const r of TECH)if(L.includes(r[0])){put(r,1,99);put(r,2,99)}};
// People of the Netherlands in the middle of each decade, millions (Our World in Data: HYDE, Gapminder, UN 2024)
const DUTCH=[3.206,3.46,3.818,4.278,4.823,5.51,6.357,7.335,8.351,9.459,10.751,12.301,13.68,14.539,15.565,16.466,17.107,18.347,18.977,19.042];
export const CALM=.84;       // wind energy of 2010 as a part of a normal year
// ---------- the four worlds that come from papers. What they need beyond other numbers stands in G.learn, G.pace, G.less and G.chill, where engine.js reads it; in all other worlds these are not there.
const NEXT=17,LATER=(t0,f)=>Array.from({length:20},(_,t)=>t<t0?1:f(Math.min(2,t-NEXT)));   // NEXT: the 2020s; a value for each decade, 1 before t0
// Learning by doing (Glenk, Meier and Reichelstein 2021). left: what is left of the price when twice as much has been built; had: what the world had built until the end of 2019, GW (batteries: GWh)
export const LEARN={sun:{left:.792,had:627},wind:{left:.908,had:650},battery:{left:.804,had:351},electro:{left:.901,had:.049}};
// The fastest growth that a country has reached, as a part of all its power, for each year: wind in Ireland, sun in Chile (Cherp and others 2021)
export const PACE={wind:.026,sun:.018};
// What a Dane does in 2025, 2035 and 2045 against 2020, in the Danish part of the CLEVER scenario: kilometres by car, goods on the road, trains, flights, hot water, power for the machines at home
export const LESS={car:[.925,.78,.595],goods:[.928,.674,.661],rail:[.967,1.453,2.322],fly:[.71,.516,.434],tub:[.86,.66,.66],home:[.888,.689,.601]};
const TUB=.661,HOME=1.271;                                    // MWh a year for each person in 2020: hot water, machines at home (the same data)
// The warm current of the Atlantic has stopped, at 2 °C of global warming: °C in the 13 towns in the model of van Westen and Baatsen 2025, and the normal of 1991 to 2020 (DMI)
export const CHILL={year:[8.7,4.02],winter:[2,-4.52],summer:[16.1,13.65],days:2906,part:.85};      // degree days of a normal year, and the part of the heat that follows them
const DW=90,DS=92,DR=183,rest=i=>(CHILL.year[i]*365-CHILL.winter[i]*DW-CHILL.summer[i]*DS)/DR;       // days of winter, of summer and of the rest
export const WORLDS=[
 {id:"real",name:"Som det var",line:"Det virkelige Danmarks priser, opfindelser og naboer.",rule:"Intet tal er ændret."},
 {id:"cheap",name:"Billigt brændsel",line:"Oliekrisen kommer aldrig. Kul, olie og gas forbliver billige, og intet tvinger nogen til at spare.",rule:"Fra 1970'erne og frem koster kul, olie og gas ikke mere end i deres billigste årti indtil da.",
  change:(put,{G})=>{for(const k of FUEL){const v=G.price[k],m=Math.min(...v.slice(0,T0));put(G.price,k,v.map((x,t)=>t<T0?x:Math.min(m,...v.slice(T0,t+1))))}}},
 {id:"dear",name:"Krisen, der bliver",line:"Oliekrisen i 1970'erne slutter aldrig. Intet brændsel bliver billigere igen.",rule:"Fra 1970'erne og frem koster kul, olie og gas lige så meget som i deres dyreste årti siden da.",
  change:(put,{G})=>{for(const k of FUEL)put(G.price,k,run(G.price[k],Math.max))}},
 {id:"fast",name:"Hurtige opfindere",line:"Alt nyt kommer ti år før tiden, bedre og billigere.",rule:"Fra 1970'erne og frem har enhver teknologi det følgende årtis første brug, pris og virkningsgrad.",change:shift(1)},
 {id:"slow",name:"Langsomme opfindere",line:"Alt nyt kommer ti år for sent, og det er dyrt i længere tid.",rule:"Fra 1970'erne og frem har enhver teknologi det foregående årtis første brug, pris og virkningsgrad.",change:shift(-1)},
 {id:"alone",name:"Alene",line:"Ingen kabler til Norge, Sverige og Tyskland. De vindstille nætter er dit eget problem.",rule:"Kabler til udlandet kan ikke lægges.",change:never("cable","hvdc")},
 {id:"noatom",name:"Ingen atomer",line:"I 1985 sagde Folketinget nej til atomkraft. I denne verden bliver det ved det, som i den virkelige.",rule:"Reaktorer kan ikke bygges.",change:never("nuclear")},
 {id:"nostore",name:"Jorden forbliver lukket",line:"Ingen vil have CO₂ under havbunden. Det, der fanges, kan kun blive til brændstof.",rule:"CO₂ fra skorstene og fra luften kan ikke lagres, kun bruges.",change:(put,{G})=>put(G,"nostore",true)},
 {id:"calm",name:"Lidt vind",line:"Vinden fra 2010, hvert år. Møllerens møller mærker det allerede.",rule:"Vejrmøller og vindmøller giver 84% af deres ydelse i hvert årti.",
  change:(put,{G})=>{for(const k of["windmill","wind","sea"]){const v=G.plant[k].flh;put(G.plant[k],"flh",Array.isArray(v)?v.map(x=>x*CALM):v*CALM)}}},
 {id:"full",name:"Et fuldt land",line:"Danskerne bliver lige så mange, som hollænderne blev i de samme år, på det samme land.",rule:"Antallet af mennesker vokser som i Nederlandene: 9,4 millioner i 2040'erne i stedet for 6,1 millioner.",
  change:(put,{G})=>{const p=G.pop[0]/DUTCH[0];put(G,"pop",DUTCH.map(x=>Math.round(x*p*1e4)/1e4))}},
 {id:"learn",name:"Læring ved at gøre",line:"Intet bliver billigere, mens du venter. Det, du bygger, gør det næste billigere.",rule:"Fra 2020'erne og frem mister sol, vind, batterier og elektrolysører 21%, 9%, 20% og 10% af deres pris, hver gang verden har bygget dobbelt så meget. Verden bygger lige så meget for hver person, som du gør.",ask:"learn",s:[["Glenk, Meier og Reichelstein 2021","https://link.springer.com/article/10.1007/s41471-021-00114-8"]],
  change:(put,{G,N})=>{const folk=(G.world[NEXT-1]+G.world[NEXT])/2,of={};                          // millions of people at the end of 2019
    for(const[k,kin]of[["sun",["sun"]],["wind",["wind","sea"]],["battery",["battery"]],["electro",["electro"]]])for(const q of kin){
      const cap=G.plant[q].cap;of[q]={kin,b:-Math.log2(LEARN[k].left),had:LEARN[k].had*1000/folk,h:G.plant[q].hours||1};put(G.plant[q],"cap",cap.map((x,t)=>t<NEXT?x:cap[NEXT]))}
    put(G,"learn",{t0:NEXT,of})}},
 {id:"limit",name:"Hastighedsgrænsen",line:"Penge er ikke alt. Vind og sol vokser ikke hurtigere end i det hurtigste land, der nogensinde har været.",rule:"Fra 1970'erne og frem vokser vindkraften med højst 2,6% af al strøm på et år, som i Irland, og solen med højst 1,8%, som i Chile.",ask:"limit",s:[["Cherp m.fl. 2021, Nature Energy","https://research.chalmers.se/en/publication/525222"]],
  change:(put,{G})=>put(G,"pace",{t0:T0,wind:10*PACE.wind,sun:10*PACE.sun})},
 {id:"enough",name:"Nok",line:"Flere tog og cykler, færre biler og flyrejser, kortere brusebade. Livet forbliver godt, og det behøver mindre.",rule:"Fra 2020'erne og frem kører, flyver, vasker og sender danskerne deres varer som i den danske del af CLEVER-scenariet.",ask:"enough",s:[["Wiese m.fl. 2024, Nature Communications","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11490562/"],["data for Danmark","https://zenodo.org/records/11546125"]],
  change:(put,{G})=>{const last=v=>v[v.length-1][1],n=G.need,ins=G.ins[2],r=G.road,w=r.people*r.petrol,car=w/(w+(1-r.people)*r.lorry),on=k=>LATER(NEXT,i=>LESS[k][i]);
    put(G,"less",{road:LATER(NEXT,i=>car*LESS.car[i]+(1-car)*LESS.goods[i]),rail:on("rail"),fly:on("fly"),heat:LATER(NEXT,i=>1-TUB*(1-LESS.tub[i])/(last(n.heat)*ins)),light:LATER(NEXT,i=>1-HOME*(1-LESS.home[i])/last(n.light)),ships:LATER(NEXT,i=>1-last(G.air)*(1-LESS.fly[i])/last(n.ships))})}},
 {id:"amoc",name:"Havstrømmen stopper",line:"Atlanterhavets varme havstrøm er gået i stå. Vintrene er lange, og havet fryser til.",rule:"Fra 2030'erne og frem har en vinter −4,5 °C i gennemsnit i stedet for 2,0 °C, og varmebehovet er 43% større.",ask:"amoc",s:[["van Westen og Baatsen 2025","https://www.uu.nl/en/publication/what-will-happen-to-europe-if-the-gulf-stream-weakens-significantly"],["deres data","https://zenodo.org/records/15490235"],["Danmarks Meteorologiske Institut","https://www.dmi.dk/fileadmin/Rapporter/2022/DMIRap22-01.pdf"]],
  change:(put,{G})=>{const f=365*CHILL.part/CHILL.days,winter=f*(CHILL.winter[0]-CHILL.winter[1]),between=f*(rest(0)-rest(1));put(G,"chill",{t0:NEXT+1,winter,between,x:1+(winter*DW+between*DR)/365})}}      // in summer nobody heats
];
export const WID=Object.fromEntries(WORLDS.map((w,i)=>[w.id,i]));
export const icy=S=>S.world===WID.amoc&&S.t>NEXT;      // the long winters begin in the 2030s, for the numbers (G.chill.t0) and for the pictures of the map
/* made by a program from /assets/js/game/worlds.js, sha256 950780438d87f4ba */
