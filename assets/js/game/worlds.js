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
 {id:"real",name:"As it was",line:"The prices, the inventions and the neighbours of the real Denmark.",rule:"No number is changed."},
 {id:"cheap",name:"Cheap fuel",line:"The oil crisis never comes. Coal, oil and gas stay cheap, and nothing forces anybody to save.",rule:"From the 1970s on, coal, oil and gas cost no more than in their cheapest decade until then.",
  change:(put,{G})=>{for(const k of FUEL){const v=G.price[k],m=Math.min(...v.slice(0,T0));put(G.price,k,v.map((x,t)=>t<T0?x:Math.min(m,...v.slice(T0,t+1))))}}},
 {id:"dear",name:"The crisis that stays",line:"The oil crisis of the 1970s never ends. No fuel becomes cheaper again.",rule:"From the 1970s on, coal, oil and gas cost as much as in their dearest decade since then.",
  change:(put,{G})=>{for(const k of FUEL)put(G.price,k,run(G.price[k],Math.max))}},
 {id:"fast",name:"Fast inventors",line:"Everything new comes ten years early, better and cheaper.",rule:"From the 1970s on, every technology has the first use, the price and the efficiency of the decade after.",change:shift(1)},
 {id:"slow",name:"Slow inventors",line:"Everything new comes ten years late, and it is dear for longer.",rule:"From the 1970s on, every technology has the first use, the price and the efficiency of the decade before.",change:shift(-1)},
 {id:"alone",name:"Alone",line:"No cables to Norway, Sweden and Germany. The calm nights are your own problem.",rule:"Cables abroad cannot be laid.",change:never("cable","hvdc")},
 {id:"noatom",name:"No atoms",line:"In 1985 parliament said no to nuclear power. In this world it stays with that, as in the real one.",rule:"Reactors cannot be built.",change:never("nuclear")},
 {id:"nostore",name:"The ground stays closed",line:"Nobody wants CO₂ under the seabed. What is caught can only become fuel.",rule:"CO₂ from chimneys and from the air cannot be stored, only used.",change:(put,{G})=>put(G,"nostore",true)},
 {id:"calm",name:"Little wind",line:"The wind of 2010, every year. The mills of the miller already feel it.",rule:"Windmills and wind turbines give 84% of their power in every decade.",
  change:(put,{G})=>{for(const k of["windmill","wind","sea"]){const v=G.plant[k].flh;put(G.plant[k],"flh",Array.isArray(v)?v.map(x=>x*CALM):v*CALM)}}},
 {id:"full",name:"A full country",line:"The Danes become as many as the Dutch did in the same years, on the same land.",rule:"The number of people grows as in the Netherlands: 9.4 million in the 2040s instead of 6.1 million.",
  change:(put,{G})=>{const p=G.pop[0]/DUTCH[0];put(G,"pop",DUTCH.map(x=>Math.round(x*p*1e4)/1e4))}},
 {id:"learn",name:"Learning by doing",line:"Nothing gets cheaper while you wait. What you build makes the next one cheaper.",rule:"From the 2020s on, sun, wind, batteries and electrolysers lose 21%, 9%, 20% and 10% of their price each time the world has built twice as much. The world builds as much for each person as you do.",ask:"learn",s:[["Glenk, Meier and Reichelstein 2021","https://link.springer.com/article/10.1007/s41471-021-00114-8"]],
  change:(put,{G,N})=>{const folk=(G.world[NEXT-1]+G.world[NEXT])/2,of={};                          // millions of people at the end of 2019
    for(const[k,kin]of[["sun",["sun"]],["wind",["wind","sea"]],["battery",["battery"]],["electro",["electro"]]])for(const q of kin){
      const cap=G.plant[q].cap;of[q]={kin,b:-Math.log2(LEARN[k].left),had:LEARN[k].had*1000/folk,h:G.plant[q].hours||1};put(G.plant[q],"cap",cap.map((x,t)=>t<NEXT?x:cap[NEXT]))}
    put(G,"learn",{t0:NEXT,of})}},
 {id:"limit",name:"The speed limit",line:"Money is not everything. Wind and sun grow no faster than in the fastest country that ever was.",rule:"From the 1970s on, wind power grows by at most 2.6% of all power in a year, as in Ireland, and the sun by at most 1.8%, as in Chile.",ask:"limit",s:[["Cherp and others 2021, Nature Energy","https://research.chalmers.se/en/publication/525222"]],
  change:(put,{G})=>put(G,"pace",{t0:T0,wind:10*PACE.wind,sun:10*PACE.sun})},
 {id:"enough",name:"Enough",line:"More trains and bicycles, fewer cars and flights, shorter showers. Life stays good, and it needs less.",rule:"From the 2020s on, the Danes drive, fly, wash and send their goods as in the Danish part of the CLEVER scenario.",ask:"enough",s:[["Wiese and others 2024, Nature Communications","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11490562/"],["data for Denmark","https://zenodo.org/records/11546125"]],
  change:(put,{G})=>{const last=v=>v[v.length-1][1],n=G.need,ins=G.ins[2],r=G.road,w=r.people*r.petrol,car=w/(w+(1-r.people)*r.lorry),on=k=>LATER(NEXT,i=>LESS[k][i]);
    put(G,"less",{road:LATER(NEXT,i=>car*LESS.car[i]+(1-car)*LESS.goods[i]),rail:on("rail"),fly:on("fly"),heat:LATER(NEXT,i=>1-TUB*(1-LESS.tub[i])/(last(n.heat)*ins)),light:LATER(NEXT,i=>1-HOME*(1-LESS.home[i])/last(n.light)),ships:LATER(NEXT,i=>1-last(G.air)*(1-LESS.fly[i])/last(n.ships))})}},
 {id:"amoc",name:"The current stops",line:"The warm current of the Atlantic has come to rest. The winters are long, and the sea freezes.",rule:"From the 2030s on, a winter has −4.5 °C on average instead of 2.0 °C, and the need for heat is 43% larger.",ask:"amoc",s:[["van Westen and Baatsen 2025","https://www.uu.nl/en/publication/what-will-happen-to-europe-if-the-gulf-stream-weakens-significantly"],["their data","https://zenodo.org/records/15490235"],["Danish Meteorological Institute","https://www.dmi.dk/fileadmin/Rapporter/2022/DMIRap22-01.pdf"]],
  change:(put,{G})=>{const f=365*CHILL.part/CHILL.days,winter=f*(CHILL.winter[0]-CHILL.winter[1]),between=f*(rest(0)-rest(1));put(G,"chill",{t0:NEXT+1,winter,between,x:1+(winter*DW+between*DR)/365})}}      // in summer nobody heats
];
export const WID=Object.fromEntries(WORLDS.map((w,i)=>[w.id,i]));
export const icy=S=>S.world===WID.amoc&&S.t>NEXT;      // the long winters begin in the 2030s, for the numbers (G.chill.t0) and for the pictures of the map
