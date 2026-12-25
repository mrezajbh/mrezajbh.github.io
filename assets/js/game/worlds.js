// Ten worlds to play in. The rules (engine.js) stay the same; a world changes some of the numbers from data.js, and here stands which ones.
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
  change:(put,{G})=>{const p=G.pop[0]/DUTCH[0];put(G,"pop",DUTCH.map(x=>Math.round(x*p*1e4)/1e4))}}
];
export const WID=Object.fromEntries(WORLDS.map((w,i)=>[w.id,i]));
