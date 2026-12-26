// Missions: one aim and a few years, for people who have five minutes. Somebody of the game asks for help, beside something that really happened (moments.js and news.js, with their sources).
// Who asks and what they say is invented. The aim, the years and the stars are rules of this game. What is measured comes from the engine: a year with everything that stands today (live.js, view).
// No page here: the module runs in tests as it does in the browser (tests/missions.test.mjs plays every mission and wins it). What one sees of a mission stands in quest.js.
import {G} from "./data.js";
import * as E from "./engine.js";
import {K,ALL} from "./policy.js";
import {limit} from "./goals.js";
import {joinedAt} from "./live.js";
import {BYID} from "./moments.js";
let real=null;const {A}=E,n=f=>ALL.filter(f).length,year=L=>L.rate().last,share=(x,y)=>y>0?100*x/y:0;
// what stands of a kind of plant today, in the whole country or in one town
const stands=(L,k,a=-1)=>{const st=L.stand(),one=a=>E.standing(L.S,k,a,L.S.t)+st.n(k,a);return a<0?ALL.reduce((c,a)=>c+one(a),0):one(a)};
// a town that has what its time asks for
const fine=(L,a)=>{const r=year(L).area[a];return!!L.joined[a]&&!(r.asked>r.from+.01&&r.to<r.asked-.05)};
// how many towns the largest net of cables joins
export function net(L){const link=L.stand().link,p=ALL.slice(),top=a=>p[a]===a?a:p[a]=top(p[a]),c=new Array(A).fill(0);G.links.forEach((l,i)=>{if(link[i])p[top(l[0])]=top(l[1])});for(const a of ALL)c[top(a)]++;return Math.max(...c)}
const cover=L=>{let need=0,miss=0;for(const x of year(L).grid){need+=x.need;miss+=x.miss}return need>0?100*(1-miss/need):0};
const BARE={h:new Set([0,4,6,8]),w:new Set([0,5,6])},bare=(L,a)=>{const s=L.stand();return BARE.h.has(s.h[a])&&BARE.w.has(s.w[a])};       // no coal, oil or gas for homes and work
const wind=L=>{const R=year(L);return share(R.power.wind+R.power.sea,R.el)},made=L=>{const R=year(L);return share(R.fuel.efuel+R.fuel.ammonia*5.1667,R.area.reduce((c,a)=>c+a.need.ships,0))};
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
  {id:"kasso",m:"kasso",from:17,years:12,y:[8,10],home:7,who:"mayor",t:"Fuel for the ships",aim:"Half of the fuel for ships, planes and machines is made with wind and sun",s:"Fuel from wind and sun",now:made,goal:50,u:"% of the fuel",hard:true,shelf:"ptx",
   says:"In Kassø, not far from here, they want to make fuel out of water, power and CO₂. My harbour is full of ships that wait for it. Can we make half of what our ships and planes need?",
   glad:"The first captain has filled his tank, and he says that it does not even smell. Come to the quay, we celebrate!",
   help:[["It takes three things at the same time. The first is power: wind turbines at sea.","power","k8"],["The second: electrolysers. They split water and make hydrogen.","ptx","k12"],["The third: plants that turn hydrogen into fuel, such as ammonia or e-fuel.","ptx","k14"]]},
  {id:"tenth",m:"zero",from:17,years:25,y:[18,21],home:11,more:7,who:"engineer",t:"Nine tenths less",aim:"90% less greenhouse gas than in the 1990s",s:"Greenhouse gas in a year",now:L=>year(L).co2.net,goal:()=>limit(17,real)/3,u:"Mt",less:true,hard:true,shelf:"power",
   says:"Everybody knows how to begin. But nine tenths less, with the farms, the ships and the old soils? I have twenty crews for you and twenty-five years. I believe that it can be done.",
   glad:"Do you hear it? Hardly a motor, hardly a chimney, only the wind and the people. What is left we will find as well.",
   help:[["First what helps at once: wind turbines at sea, heat pumps, electric cars, fewer animals.","power","k8"],["Wet peat soils need time. Begin early.","land","k25"],["Let the library learn how CO₂ is captured and stored.","library","ccs"],["Now the chimneys that are left can catch their CO₂.","ptx","k15","ccs"],["And do not let the library sleep. Clean farms and ovens for biochar take away what is left.","library",""]]}];
export const BY=Object.fromEntries(MISSIONS.map((x,i)=>[x.id,Object.assign(x,{i})]));
export const event=x=>x.e||BYID[x.m];
// the greenhouse gases of the real Denmark are worked out once (the page has them already: state.js)
export const path=x=>{real=x};
export const goal=x=>typeof x.goal==="function"?x.goal():x.goal,towns=x=>x.few?joinedAt(x.home):null,start=x=>1850+10*x.from,ends=x=>start(x)+x.years;
// how far a mission is. was: what was measured at its beginning. Gives {f: 0 to 1, done, have, need, and}
export function measure(x,L,was=null){
  const need=goal(x),have=x.now(L),w=was?was.have:x.less?have:0,part=x.less?(w-have)/Math.max(1e-9,w-need):x.u.startsWith("%")?(have-w)/Math.max(1e-9,need-w):have/need,ok=x.less?have<=need+1e-9:have>=need-1e-9,clip=v=>Math.max(0,Math.min(1,v));
  if(!x.also)return{f:ok?1:Math.min(.99,clip(part)),done:ok,have,need};
  const have2=x.also.now(L),ok2=have2>=x.also.goal-1e-9;return{f:ok&&ok2?1:Math.min(.99,(clip(part)+clip(have2/x.also.goal))/2),done:ok&&ok2,have,need,and:have2};
}
// stars for the years that it took, and the year in which the next one is lost
export const stars=(x,years)=>years<=x.y[0]+1e-6?3:years<=x.y[1]+1e-6?2:years<=x.years+1e-6?1:0;
export const until=(x,years)=>start(x)+[x.years,x.years,x.y[1],x.y[0]][stars(x,years)];
// what the player is called by the stars of all missions
export const RANKS=[[0,"Apprentice"],[3,"Mill hand"],[8,"Engine driver"],[14,"Master builder"],[21,"Chief engineer"],[29,"Captain of the wind"],[36,"Keeper of the climate"]],rank=n=>RANKS.filter(r=>n>=r[0]).at(-1)[1];
