// Missions: one aim and a few years, for people who have five minutes. Somebody of the game asks for help, beside something that really happened (moments.js and news.js, with their sources).
// Who asks and what they say is invented. The aim, the years and the stars are rules of this game. What is measured comes from the engine: a year with everything that stands today (live.js, view).
// No page here: the module runs in tests as it does in the browser (tests/missions.test.mjs plays every mission and wins it). What one sees of a mission stands in quest.js.
import {G} from "./data.js";
import * as E from "./engine.js";
import {K,ALL} from "./policy.js";
import {limit} from "./goals.js";
import {joinedAt} from "./live.js";
import {BYID} from "./moments.js";
import {WID} from "./worlds.js";
let real=null;const {A}=E,n=f=>ALL.filter(f).length,year=L=>L.rate().last,share=(x,y)=>y>0?100*x/y:0;
// what stands of a kind of plant today, in the whole country or in one town
const stands=(L,k,a=-1)=>{const st=L.stand(),one=a=>E.standing(L.S,k,a,L.S.t)+st.n(k,a);return a<0?ALL.reduce((c,a)=>c+one(a),0):one(a)};
// a town that has what its time asks for
const fine=(L,a)=>{const r=year(L).area[a];return!!L.joined[a]&&!(r.asked>r.from+.01&&r.to<r.asked-.05)};
// how many towns the largest net of cables joins
export function net(L){const link=L.stand().link,p=ALL.slice(),top=a=>p[a]===a?a:p[a]=top(p[a]),c=new Array(A).fill(0);G.links.forEach((l,i)=>{if(link[i])p[top(l[0])]=top(l[1])});for(const a of ALL)c[top(a)]++;return Math.max(...c)}
const cover=L=>{let need=0,miss=0;for(const x of year(L).grid){need+=x.need;miss+=x.miss}return need>0?100*(1-miss/need):0};
const BARE={h:new Set([0,4,6,8]),w:new Set([0,5,6])},bare=(L,a)=>{const s=L.stand();return BARE.h.has(s.h[a])&&BARE.w.has(s.w[a])};       // no coal, oil or gas for homes and work
const wind=L=>{const R=year(L);return share(R.power.wind+R.power.sea,R.el)},made=L=>{const R=year(L);return share(R.fuel.ships,R.area.reduce((c,a)=>c+a.need.ships,0))};
// id; m: the real event (moments.js) or e: one of its own; n: a second one [decade, number] (news.js); from: the decade in which it begins, years: how long it lasts, y: the years for three stars and
// for two; home: the town where it begins, few: only that town and its two neighbours belong to the network at first, more: crews that are lent; who: the one who asks (a mayor or an adviser);
// t: title; aim: what is to be done, s: the same in a few words; now: what is measured; goal: what it takes, u: its unit, less: the number must go down; also: a second thing that is needed too
// bell: which wants of the towns call at the side (true: all of them); shelf: the shelf that is open at the beginning
// says: what they say at the beginning, glad: at the end; help: what helps, step by step [words, shelf, piece or technology, technology that must be known before, words after the first of the towns that are missing was invited]
export const MISSIONS=[
  {id:"mills",e:{id:"mill",y:1862,a:8,t:"Everybody may build a mill",x:"A law of 1852 makes milling a free trade. When its time of transition ends in 1862, many new mills are built, until about 1880.",s:[["Erhvervshistorisk Årbog","https://tidsskrift.dk/eaa/article/view/130024"]]},
   from:0,years:10,y:[6,8],home:8,few:true,who:"mayor",t:"Work for the mills",aim:"Five towns with enough power for their work",s:"Towns with enough power",now:L=>n(a=>fine(L,a)),goal:5,u:"towns",bell:true,shelf:"people",
   says:"Our people grind and saw and pump by hand, and there is always more to do. The wind is free. Build windmills, and bring two more towns into your Denmark.",
   glad:"Hear how the mills turn! Five towns, and nobody works by hand at night any more.",
   help:[["Take the flag and tap a town that lights up. Two more towns can join us.","people","join","","Thank you! Take the flag again: one more town can join us."],["Now a windmill for every town whose mayor looks sad.","power","k1"],["Every new town brings a crew of its own, and all crews help each other. Now watch how the mills turn."]]},
  {id:"rails",m:"randers",from:0,years:12,y:[10,11],home:4,few:true,who:"mayor",t:"The first trains",aim:"Trains in five towns",s:"Towns with trains",now:L=>n(a=>L.joined[a]&&L.stand().r[a]>=1),goal:5,u:"towns",shelf:"people",
   says:"On Zealand a train runs already, faster than any horse. I want to see one here in Aarhus, and in four more towns. But first the library has to find out how it is built.",
   glad:"The smoke, the whistle, the people at the windows! Five towns, and none is far away now.",
   help:[["Invite two neighbours. The more towns we are, the faster our scholars learn how to build railways.","people","join","","One is on its way. Invite one more neighbour."],["While they read, the treasury fills. Leave the money there, five railways are not cheap."],["The scholars know it! Now put trains on all five towns.","travel","r1","rail"]]},
  {id:"heath",m:"heath",from:1,years:12,y:[9,11],home:2,who:"forester",t:"New life for the heath",aim:"600 km² of new forest",s:"New forest",now:L=>stands(L,K.forest),goal:600,u:"km²",shelf:"land",
   says:"Look at this heath: sand, heather and wind. Trees can grow here again, if somebody plants them. Trees are slow, so let us begin today.",
   glad:"I counted the rows myself. In fifty years people will think that this forest was always here.",
   help:[["Drag new forest onto a town. One piece is 100 km², we need six.","land","k18"],["Plant in different towns, then several crews work at the same time."],["The treasury is small. Wait with everything else until the trees are paid."]]},
  {id:"askov",m:"askov",n:[5,1],from:5,years:10,y:[6,8],home:6,who:"engineer",t:"Light from the wind",aim:"Wind turbines in ten towns",s:"Towns with wind turbines",now:L=>n(a=>stands(L,K.wind,a)>1e-9),goal:10,u:"towns",shelf:"power",
   says:"A teacher in Askov turned the wind into light. A windmill for power, just think of it! Every town should have one. But first the library has to find out how it is done.",
   glad:"Ten towns, and in the evening the lamps burn with the wind of the day. I will write to Askov.",
   help:[["Open the library and let it learn wind power. Everything else can wait.","library","wind"],["While the scholars read, the treasury fills. We need the money soon."],["They know it! Now wind turbines for ten towns. Dropped on the whole country, one piece goes to five of them.","power","k7","wind"]]},
  {id:"grid",m:"tange",from:7,years:10,y:[6,8],home:2,who:"mayor",t:"One grid for all",aim:"Cables join all 13 towns, and nobody runs out of power",s:"Power for everybody",now:cover,goal:99.5,u:"% of the power",also:{now:net,goal:A,u:"towns joined"},bell:"light",shelf:"power",
   says:"At Tange the river will soon turn our turbines, and in other towns the lamps go out. Join us all with cables. Then one can help the other.",
   glad:"The lamps stay on, from Aalborg to Rønne. One river, one wind, one grid.",
   help:[["Drop the cables on the whole country, then all towns are joined one after the other.","power","link"],["Joined towns share what they have. What is still missing has to be built, for example wind turbines.","power","k7"],["Tap the sign for power at the top. It shows what our power is made of."]]},
  {id:"war",m:"brown",from:9,years:10,y:[5,7],home:3,who:"mayor",t:"When no coal comes",aim:"All 13 towns heat and work without coal and oil",s:"Towns without coal and oil",now:L=>n(a=>bare(L,a)),goal:A,u:"towns",shelf:"homes",
   says:"Fewer and fewer ships bring coal. We dig what we find in the ground, but it is wet and brown and smokes. Help us to live from what grows here.",
   glad:"The winter came, and nobody was cold. Whatever the ships bring one day, we can do without it.",
   help:[["Most towns need a new way to heat: district heating with wood and straw. Drop it on the whole country.","homes","h6"],["And a new way to work: wood and straw for steam, instead of coal.","work","w5"],["Now the crews go from town to town. With helping hands it goes faster: collect the hearts of the people."]]},
  {id:"sunday",m:"sunday",n:[12,0],from:12,years:12,y:[9,11],home:11,who:"treasurer",t:"Sundays without cars",aim:"Use half as much oil as in 1970",s:"Oil in a year",now:L=>year(L).fuel.oil,goal:90,u:"TWh",less:true,shelf:"homes",
   says:"It is Sunday, no car may drive, and I sit over my books. More than nine tenths of our energy is oil from abroad, and its price climbs. We have to do with half of it.",
   glad:"Half the oil, and nobody sits in a cold room. I can look into my books again without tea.",
   help:[["Oil burners heat many homes. District heating with wood and straw can take their place, in all towns at once.","homes","h6"],["Many factories make steam with oil. Wood and straw can do that, too.","work","w5"],["The power stations burn oil as well. Wind turbines burn nothing.","power","k7"],["And insulated walls need less of everything.","homes","i1"]]},
  {id:"vindeby",m:"vindeby",from:14,years:10,y:[7,9],home:10,who:"mayor",t:"Out to sea",aim:"5 GW of wind turbines at sea",s:"Wind turbines at sea",now:L=>stands(L,K.sea),goal:5,u:"GW",shelf:"power",
   says:"On land people say: not beside my house. But look at the sea in front of us! Nobody in the world has a wind farm there yet. Shall we be the first?",
   glad:"They stand in the waves like a row of white birds. And tomorrow the whole world will want to have them.",
   help:[["The library has to learn first how wind turbines stand in the sea.","library","sea"],["Leave the money in the treasury. One piece is 1 GW, and it is not cheap."],["They know it! A crew needs three years at sea, so begin on five coasts at the same time.","power","k8","sea"]]},
  {id:"half",m:"horns",from:15,years:10,y:[5,7],home:5,who:"mayor",t:"Half from the wind",aim:"Half of all power comes from the wind",s:"Power from the wind",now:wind,goal:50,u:"% of the power",shelf:"power",
   says:"Eighty turbines will soon stand in the sea off our coast. People ask me when the wind will give half of our power. I said: soon. Now you have to help me.",
   glad:"Every second lamp, every second train, every second cup of tea! From here you can see the wind work.",
   help:[["Wind turbines on land are ready in two years. Put them on several towns at once.","power","k7"],["Those at sea take three years, and there the wind is stronger.","power","k8"],["Tap the sign for power at the top. It shows what our power is made of."]]},
  {id:"law",m:"law",from:17,years:10,y:[8,9],home:11,more:5,who:"forester",t:"Seventy percent less",aim:"70% less greenhouse gas than in the 1990s",s:"Greenhouse gas in a year",now:L=>year(L).co2.net,goal:()=>limit(17,real),u:"Mt",less:true,hard:true,shelf:"power",
   says:"It is the law now: 70% less by 2030. That is ten years, and I am old enough to know how short ten years are. The council lends you five crews. Where do we begin?",
   glad:"Seventy percent! I would not have bet a pine cone on it. Now I can go into the forest without a bad conscience.",
   help:[["Power first: with clean power electric cars and heat pumps are clean, too. Begin with wind turbines at sea.","power","k8"],["Now the farms. Fewer animals help at once.","land","f1"],["Then the cars. Dropped on the whole country, they change in all towns.","travel","r4"],["And heat pumps in the homes. The sign that rises from a town shows how much each thing helps.","homes","h4"]]},
  {id:"kasso",m:"kasso",from:17,years:12,y:[8,10],home:7,who:"mayor",t:"Fuel for the ships",aim:"An eighth of the fuel for ships, planes and machines is made with wind and sun",s:"Fuel from wind and sun",now:made,goal:12.5,u:"% of the fuel",hard:true,shelf:"ptx",
   says:"In Kassø, not far from here, they want to make fuel out of water, power and CO₂. My harbour is full of ships that wait for it. How much of what our ships and planes need can we make in ten years?",
   glad:"The first captain has filled his tank, and he says that it does not even smell. Come to the quay, we celebrate!",
   help:[["It takes three things at the same time. The first is power: wind turbines at sea.","power","k8"],["The second: electrolysers. They split water and make hydrogen.","ptx","k12"],["The third: plants that turn hydrogen into fuel. Ammonia for ships needs no CO₂, but every plant is small: build ten of them.","ptx","k14"]]},
  {id:"tenth",m:"zero",from:17,years:25,y:[18,21],home:11,more:7,who:"engineer",t:"Nine tenths less",aim:"90% less greenhouse gas than in the 1990s",s:"Greenhouse gas in a year",now:L=>year(L).co2.net,goal:()=>limit(17,real)/3,u:"Mt",less:true,hard:true,shelf:"power",
   says:"Everybody knows how to begin. But nine tenths less, with the farms, the ships and the old soils? I have twenty crews for you and twenty-five years. I believe that it can be done.",
   glad:"Do you hear it? Hardly a motor, hardly a chimney, only the wind and the people. What is left we will find as well.",
   help:[["First what helps at once: wind turbines at sea, heat pumps, electric cars, fewer animals.","power","k8"],["Wet peat soils need time. Begin early.","land","k25"],["Let the library learn how CO₂ is captured and stored.","library","ccs"],["Now the chimneys that are left can catch their CO₂.","ptx","k15","ccs"],["And do not let the library sleep. Clean farms and ovens for biochar take away what is left.","library",""]]}];
// ---------- five questions of science. They are missions like the others, but the world in which they are played comes from a paper (worlds.js), and each has an instrument of its own (gauge.js).
// world: the number of the world; steps: [years, what may be left of the greenhouse gases of the 1990s], one star for each that is reached in time; f: how far it is, where the thing that is counted jumps
// the price of the next piece as a part of that of 2020, with everything that stands today (Wright's law, engine.js)
export const left=(L,k)=>{const t=L.S.t,x=E.lesson(K[k],t);if(!x)return 1;const st=L.stand();let v=E.made(x,L.S,t);for(const q of x.kin)for(const a of ALL)v+=st.n(K[q],a)*1000*x.h/G.pop[t];return(v/x.had)**-x.b};
export const MARK={sun:.5,wind:.75,battery:.5,electro:.25};                    // the marks to which the four prices are to fall
const green=L=>{const R=year(L);return share(R.power.wind+R.power.sea+R.power.sun,R.el)};
export const cold=L=>({bare:n(a=>bare(L,a)),cover:cover(L)});
const PAPER={
 glenk:["Glenk, Meier and Reichelstein 2021","https://link.springer.com/article/10.1007/s41471-021-00114-8"],owid:["Our World in Data: IRENA, Nemet, Farmer and Lafond","https://ourworldindata.org/grapher/solar-pv-prices-vs-cumulative-capacity"],
 cherp:["Cherp and others 2021","https://research.chalmers.se/en/publication/525222"],chalmers:["Chalmers University","https://www.chalmers.se/en/current/news/see-expansion-of-wind-and-solar-power-too-slow-to-stop-climate-change/"],
 clever:["Wiese and others 2024","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11490562/"],data:["CLEVER, data for Denmark","https://zenodo.org/records/11546125"],
 amoc:["van Westen and Baatsen 2025","https://www.uu.nl/en/publication/what-will-happen-to-europe-if-the-gulf-stream-weakens-significantly"],amocd:["their data","https://zenodo.org/records/15490235"],dmi:["Danish Meteorological Institute 2025","https://ft.dk/samling/20241/almdel/KEF/bilag/159/2978421.pdf"],
 act:["Argus Media, September 2026","https://www.argusmedia.com/en/news-and-insights/latest-market-news/2884877-denmark-clear-it-will-hit-2030-2035-climate-goals"],eu:["European Commission","https://climate.ec.europa.eu/areas-action/climate-strategies-targets/2040-climate-target_en"]};
export const QUESTIONS=[
  {id:"learn",world:WID.learn,e:{id:"q-learn",y:2021,a:7,t:"What is built makes the next one cheaper",x:"Each time the world had built twice as much, solar modules cost 21% less, wind turbines 9%, battery packs 20% and electrolysers 10%.",s:[PAPER.glenk]},
   from:17,years:14,y:[9,11],home:7,more:3,who:"treasurer",t:"Does waiting pay?",aim:"Bring four prices down to their marks",s:"Prices at their mark",now:L=>Object.keys(MARK).filter(k=>left(L,k)<=MARK[k]+1e-9).length,goal:4,u:"prices",
   f:L=>Object.keys(MARK).reduce((c,k)=>c+Math.min(1,(1-left(L,k))/(1-MARK[k])),0)/4,shelf:"power",
   says:"Everybody tells me to wait until it gets cheaper. But in this world nothing gets cheaper while we wait. Only what we build makes the next one cheaper. Shall we begin?",
   glad:"I paid for the first ones with tears in my eyes. And now look at my books: the last ones cost half. Who waits, pays more!",
   help:[["Solar cells on the whole country. Watch the price tag fall when you order.","power","k9"],["Now wind turbines, twice. Their price falls more slowly, so it takes more of them.","power","k7"],["Batteries.","power","k11"],["And electrolysers. There are so few in the world that a handful changes the price.","ptx","k12"]]},
  {id:"limit",world:WID.limit,e:{id:"q-limit",y:2021,a:5,t:"The fastest countries",x:"At their fastest, countries added wind power of 0.8% of all their power a year, and solar power of 0.6%. Ireland with 2.6% and Chile with 1.8% were the fastest of all.",s:[PAPER.cherp,PAPER.chalmers]},
   from:15,years:24,y:[18,20],home:5,who:"engineer",t:"How fast can it go?",aim:"80% of all power from the wind and the sun",s:"Power from wind and sun",now:green,goal:80,u:"% of the power",shelf:"power",
   says:"We have money, crews and wind. But permits, harbours and factories take time. No country was ever faster than Ireland with the wind and Chile with the sun. How far do we get at that speed?",
   glad:"Not one day was lost, that is the whole secret. Who starts late cannot catch up, because nobody can build faster than this.",
   help:[["Order more wind turbines than you can build. They wait in line, and no year is lost.","power","k7"],["The sun has a speed limit of its own. Let the library learn solar cells.","library","sun"],["They know it! Now solar cells, again and again.","power","k9","sun"]]},
  {id:"enough",world:WID.enough,e:{id:"q-enough",y:2024,a:8,t:"Half of the energy",x:"In this scenario Europe needs half as much energy in 2050 as in 2019. At least 40% of what is saved comes from needing less, the rest from better machines and buildings.",s:[PAPER.clever,PAPER.data]},
   from:17,years:20,y:[15,17],home:8,more:7,who:"forester",t:"How much is enough?",aim:"90% less greenhouse gas than in the 1990s",s:"Greenhouse gas in a year",now:L=>year(L).co2.net,goal:()=>limit(17,real)/3,u:"Mt",less:true,shelf:"power",
   says:"This time the people help us: more trains and bicycles, fewer flights, shorter showers. And they say that life is still good. How much do we still have to build?",
   glad:"Did you see it? Whatever nobody needs, nobody has to build. The best power station is the one that never stands in my forest.",
   help:[["Let the library learn how CO₂ is captured and stored.","library","ccs"],["The farms and the wet peat soils need time. Begin with them.","land","k25"],["Then power from the sea, heat pumps and wood and straw for the factories.","power","k8"],["Clean farms, electric lorries and ovens for biochar take away what is left.","land","f4","feed"]]},
  {id:"amoc",world:WID.amoc,e:{id:"q-amoc",y:2025,a:0,t:"A colder Denmark on a warmer Earth",x:"In this climate model the current has stopped and the Earth is 2 °C warmer. The winters in Denmark then have −4.5 °C on average, and in March there is ice on the sea at most of the 13 towns.",s:[PAPER.amoc,PAPER.amocd]},
   from:18,years:13,y:[8,10],home:0,who:"mayor",t:"What if the current stops?",aim:"All 13 towns warm without coal, oil and gas, and power for the cold",s:"Warm without coal and oil",now:L=>n(a=>bare(L,a)),goal:A,u:"towns",also:{now:cover,goal:99.5,u:"% of the power"},f:L=>n(a=>bare(L,a))/A,shelf:"homes",
   says:"Our harbour is frozen. The warm water from the south has stopped. Bring us heat without coal and oil, and power for the coldest nights.",
   glad:"Outside it is as cold as ever, but there is light in every window, and no smoke above the roofs. Come in, the soup is hot!",
   help:[["Heat pumps for the whole country. They need power on the coldest days.","homes","h4"],["Wood and straw for the factories.","work","w5"],["Now the power: wind turbines at sea and on land.","power","k8"],["Thick walls need less of everything.","homes","i3"]]},
  {id:"steps",world:0,e:{id:"q-steps",y:2026,a:11,t:"The law of Denmark, and the law of Europe",x:"The Climate Act asks for 70% less in 2030 and 82% less in 2035, compared with 1990, and the law of the European Union for 90% less in 2040. For 2025 the government estimates about 57% less.",s:[PAPER.act,PAPER.eu]},
   from:17,years:20,y:[10,15],steps:[[10,.3],[15,.18],[20,.1]],home:11,more:7,who:"mayor",t:"Can we keep the law?",aim:"Three steps of the law, each of them in time",s:"Greenhouse gas in a year",now:L=>year(L).co2.net,goal:(k=0)=>[.3,.18,.1][Math.min(2,k)]*real[14],u:"Mt",less:true,hard:true,shelf:"work",
   says:"It is easy to write a law. This one has three dates. The first is ten years away, and after it there are five years for each. I give you all the crews of the country. Do not come late!",
   glad:"Three dates, three times in time. I will hang the law on the wall, beside your picture.",some:"The first step was in time, that is more than many believed. But the law does not wait, and the next date has passed. Shall we begin again?",
   help:[["Take large pieces for the whole country: the button for the size stands at the left. Begin with wood and straw for the factories and heat pumps for the homes.","work","w5"],["Then the power for all of it: wind turbines at sea, many of them.","power","k8"],["Electric lorries need the library. So do the capture of CO₂ and biochar.","library","ccs"],["Wet the peat soils again, and ask the farms for fewer animals.","land","k25"],["What is left at the end the air has to give back: CO₂ from the air.","ptx","k16","dac"]]}];
// ---------- three missions with plasma, one for each gas: air, methane, CO₂. pic: a picture of its own, where that of the event shows no plasma; why: what the mission shows, with its sources (tests/plasma.test.mjs works these sentences out again)
const co=L=>year(L).plasma;
export const PLASMAS=[
  {id:"lightning",m:"salpeter",pic:"lightning",from:6,years:12,y:[8,10],home:8,more:3,who:"mayor",t:"Lightning for the fields",aim:"2,000 tonnes of nitrogen a year out of the air, and power for everybody",s:"Nitrogen from the air",now:L=>1000*co(L).n,goal:2000,u:"t",also:{now:cover,goal:99.5,u:"% of the power"},bell:"light",shelf:"plasma",
   says:"At our fair we saw it with our own eyes: fertiliser, made in Norway out of nothing but air, water and lightning. They have waterfalls for it. What do we have? I lend you three crews.",
   glad:"White salt out of the blue sky! And the lamps of the town did not even flicker. The farmers did not believe me until I showed them the sacks.",
   help:[["First the lightning: an arc furnace here in Odense and one in Copenhagen. Each of them takes 10 megawatts, day and night.","plasma","k26"],["That is more power than all of Denmark makes today. So join the towns with cables, then every power station can help.","power","link"],["And build new ones. Coal power stations run day and night, too: put them on the whole country, twice.","power","k3"]],
   why:["Two furnaces need more power than all of this Denmark makes in 1910. Each kilogram of nitrogen takes about 61 kWh, and the best arc of today still takes 36. That is why the arc lost against ammonia.",[["Rouwenhorst and others 2021","https://doi.org/10.1039/d0ee03763j"],["Tsonev and others 2023","https://doi.org/10.1021/acssuschemeng.2c06357"]]]},
  {id:"soot",e:{id:"soot",y:2020,a:2,t:"Methane plasma in Nebraska",x:"The plant Olive Creek is built to make 14,000 tonnes of solid carbon a year out of methane, with hydrogen beside it. A first plant of this kind stood in Karbomont in Canada from 1999 on.",s:[["Monolith, slides for the US agency ARPA-E, 2021","https://arpa-e.energy.gov/sites/default/files/2021-01/08%20OK%20-Monolith_ARPAE_MethanePyrolysis2021_v3.pdf"]]},
   from:17,years:12,y:[8,10],home:2,who:"mayor",t:"Carbon for your hand",aim:"Solid carbon worth 1 million tonnes of CO₂ a year, and fuel for ships from the hydrogen",s:"Solid carbon, as CO₂",now:L=>co(L).solid,goal:1,u:"Mt",also:{now:made,goal:5,u:"% of the fuel"},shelf:"plasma",
   says:"Our cows make gas, and we burn it. In a plasma the gas falls apart: hydrogen for the ships, and black carbon that you can hold in your hand. What I hold in my hand cannot warm the Earth.",
   glad:"Feel how heavy this sack is! Nothing of it will ever go up a chimney. And the captain asks when he can have more of the other half.",
   help:[["The library has to learn first how plasma splits methane.","library","pyro"],["Meanwhile biogas plants, in the seven towns with the most cows and fields.","land","k10"],["They know it! Now methane plasma beside the biogas.","plasma","k27","pyro"],["And three plants for e-fuel. They join the hydrogen with the CO₂ that the biogas brings along.","ptx","k13"]],
   why:["Hydrogen from methane plasma takes less than half of the power that an electrolyser needs in the 2020s, and the carbon stays solid. But as long as Denmark still burns bought gas, the same biogas saves as much CO₂ in a boiler. The plasma pays when power is clean and nobody burns gas any more.",[["US National Energy Technology Laboratory, October 2026","https://netl.doe.gov/projects/files/H2ProductionviaPlasmaPyrolysisofNaturalGas_102326.pdf"],["Diab and others 2022","https://doi.org/10.1016/j.ijhydene.2022.05.299"]]]},
  {id:"ghent",e:{id:"ghent",y:2024,a:7,t:"In Ghent, CO₂ becomes CO",x:"On 1 July 2024 a pipe is connected at the steelworks of Ghent in Belgium: CO₂ that was caught from its gases goes into a plasma and becomes CO. It is the first test of this technology in industry.",s:[["Mitsubishi Heavy Industries, July 2024","https://www.mhi.com/news/240708.html"]]},
   from:18,years:13,y:[9,11],home:7,who:"engineer",t:"CO₂, once more",aim:"5 TWh of fuel a year from CO that plasma makes",s:"Fuel from CO",now:L=>co(L).coFuel,goal:5,u:"TWh",hard:true,shelf:"plasma",
   says:"In a plasma CO₂ falls apart into CO and oxygen. And with CO a fuel plant needs a third less hydrogen. I want to see it here at the fjord: wind in, smoke in, fuel out. It is a long chain, and every link counts.",
   glad:"The captain asked what the fuel was before. Smoke, I said, and wind. He looked at me for a long time, and then he filled his tank.",
   help:[["Power first: wind turbines at sea, on five coasts.","power","k8"],["Then the smoke: plants at the chimneys that catch CO₂.","ptx","k15"],["The library has to learn how plasma splits CO₂.","library","split"],["They know it! Now plasma that splits CO₂, in six towns.","plasma","k28","split"],["And the end of the chain: electrolysers for the hydrogen, and plants for e-fuel.","ptx","k13"]],
   why:["It works, but it is not the cheapest way. In the 2030s a third of the power ends in the CO. The plasma would need no more power than an electrolyser if it were three quarters. In the 1980s up to 90% were reported, but nobody could repeat that.",[["Detz and van der Zwaan 2022","https://doi.org/10.1016/j.jechem.2022.04.014"],["Shen and others 2026","https://arxiv.org/abs/2608.13214"]]]}];
export const BY=Object.fromEntries([...PLASMAS.map((x,i)=>[x.id,Object.assign(x,{i})]),...MISSIONS.map((x,i)=>[x.id,Object.assign(x,{i})]),...QUESTIONS.map((x,i)=>[x.id,Object.assign(x,{i})])]);
export const event=x=>x.e||BYID[x.m],pic=x=>x.pic||event(x).id;
// the greenhouse gases of the real Denmark are worked out once (the page has them already: state.js)
export const path=x=>{real=x};
// k: how many steps are done already, in a mission with steps
export const goal=(x,k=0)=>typeof x.goal==="function"?x.goal(k):x.goal,towns=x=>x.few?joinedAt(x.home):null,start=x=>1850+10*x.from,ends=x=>start(x)+x.years;
// how far a mission is. was: what was measured at its beginning. Gives {f: 0 to 1, done, have, need, and}
export function measure(x,L,was=null,k=0){
  const need=goal(x,k),have=x.now(L),w=was?was.have:x.less?have:0,part=x.less?(w-have)/Math.max(1e-9,w-need):x.u.startsWith("%")?(have-w)/Math.max(1e-9,need-w):have/need,ok=x.less?have<=need+1e-9:have>=need-1e-9,clip=v=>Math.max(0,Math.min(1,v));
  if(!x.also)return{f:ok?1:Math.min(.99,clip(x.f?x.f(L):part)),done:ok,have,need};
  const have2=x.also.now(L),ok2=have2>=x.also.goal-1e-9,w2=was?was.and:have2,part2=x.also.u.startsWith("%")?(have2-w2)/Math.max(1e-9,x.also.goal-w2):have2/x.also.goal;   // a part of 100% counts from where it stood at the beginning
  return{f:ok&&ok2?1:Math.min(.99,x.f?clip(x.f(L)):(clip(part)+clip(part2))/2),done:ok&&ok2,have,need,and:have2};
}
// stars for the years that it took, and the year in which the next one is lost
export const stars=(x,years,k=0)=>x.steps?k:years<=x.y[0]+1e-6?3:years<=x.y[1]+1e-6?2:years<=x.years+1e-6?1:0;
export const until=(x,years,k=0)=>x.steps?start(x)+x.steps[Math.min(k,x.steps.length-1)][0]:start(x)+[x.years,x.years,x.y[1],x.y[0]][stars(x,years)];
// what the player is called by the stars of all missions
export const RANKS=[[0,"Apprentice"],[3,"Mill hand"],[9,"Engine driver"],[17,"Master builder"],[27,"Chief engineer"],[41,"Captain of the wind"],[60,"Keeper of the climate"]],rank=n=>RANKS.filter(r=>n>=r[0]).at(-1)[1];
