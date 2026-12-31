// Four companies on one Denmark: the words of the main game. What a piece does in the energy system is written in names.js; the true stories of the laws, with their sources, are those of One Denmark (one/cards.js).
import {G} from "../data.js";
import * as W from "../names.js";
import {LAND} from "../land.js";
import {KINDS,TECH} from "../engine.js";
import {SAY} from "../one/cards.js";
import {WHO as ID} from "./rules.js";
export const AREA=G.areas.map(a=>a.name),SHORT=AREA.map(n=>n.replace("Nykøbing Falster","Nykøbing F."));
export const WHO={you:"You",engineer:"The engineer",treasurer:"The treasurer",forester:"The forester"},NAME={you:"you",engineer:"the engineer",treasurer:"the treasurer",forester:"the forester"},BRIEF={you:"You",engineer:"Engineer",treasurer:"Treasurer",forester:"Forester"},LEADS=["you lead","the engineer leads","the treasurer leads","the forester leads"];
// what a town lacks, so that it cannot grow as fast as it wants
export const LACK={heat:"The town lacks heat",work:"The town lacks mills and engines",boil:"The town lacks steam",travel:"The town lacks ways to travel",light:"The town lacks light"},SLOW={heat:"This town could grow faster. It lacks heat.",work:"This town could grow faster. Its farms and factories lack mills and engines.",boil:"This town could grow faster. Its factories lack steam.",travel:"This town could grow faster. It lacks ways to travel.",light:"This town could grow faster. It lacks light."};
export const LEVEL=["Calm","Steady","Strong"];
// what the three rivals say: their sentences of One Denmark, those that fit here
const FIT={plan:{engineer:[0,1],treasurer:[1,2],forester:[0,1,2]}};
export const quote=(c,k,y)=>{const w=ID[c],l=SAY[w][k],f=FIT[k]?.[w]||l.map((_,i)=>i);return`“${l[f[Math.floor(y/2+c)%f.length]]}”`};
// the pieces of the shelf: short names
const WAY={h:["Wood stoves","Coal stoves","Oil burners","Gas boilers","Heat pumps","District heating, coal","District heating, wood","District heating, gas","District heating, pumps"],w:["Mills and wood","Steam engines","Motors, coal steam","Motors, oil steam","Motors, gas steam","Motors, wood steam","All electric"],r:["Horses","Steam trains","Petrol cars","Petrol cars, electric trains","Electric cars","Electric cars and lorries"],i:["As built","Insulation, step 1","Insulation, step 2","Insulation, step 3","Insulation, step 4"],f:["Farms as in their time","Half the animals","Clean slurry","Clean slurry, feed, fields","Clean, half the animals"]};
export const nameOf=p=>p.k==="n"?W.PLANT[KINDS[p.v]][1]:p.k==="join"?"New office":p.k==="woo"?"Campaign":p.k==="dist"?["Housing","School and clinic","Park"][p.v]:p.k==="land"?LAND[p.v].name:p.k==="link"?"Cable between towns":WAY[p.k][p.v];
// what a piece does, in one or two sentences
const DOES={h:"A new way to heat the homes of a town you lead.",w:"A new way to work for the farms and factories of a town you lead.",r:"A new way to travel in a town you lead.",i:"Better walls: the homes of a town you lead need less heat.",f:"Cleaner farms around a town you lead. They cost a little and earn nothing."};
export const does=p=>p.k==="n"?W.PLANT[KINDS[p.v]][2]:p.k==="join"?"Only where you have an office can homes sign up with you, and only there can you build. The next office must be beside one that you have.":p.k==="woo"?"For six years more homes of this town sign up with you.":p.k==="dist"?["Homes like you more, and your crews work 10% faster in this town.","Homes like you more, and your library learns 8% faster.","Homes like you more, and a park counts for them half as much again."][p.v]:p.k==="land"?LAND[p.v].gives+" Only the first company gets it.":p.k==="link"?"Joined towns share their stations and their price. You earn a toll every year.":DOES[p.k];
// the shelves: key, name, and what lies there
export const SHELF=[["ideas","Ideas"],["power","Power"],["homes","Homes"],["town","Town"],["works","Works"],["lib","Library"]];
// why something cannot be ordered
export const WHY={end:"The game is over.",here:"You have an office here.",far:"None of your offices is beside this town.",room:"You cannot run more offices in this age.",coming:"A crew is on it already.",office:"First open an office in this town.",taken:"Another company was faster.",lead:"Only the company that leads this town decides that.",full:"There is no more room for it here.",law:"The law forbids it.",place:"It cannot stand here.",same:"The town lives like this already.",money:"You cannot pay for it yet."};
export const techOf=i=>W.TECHS[TECH[i][0]];
export const know=i=>`First somebody must know this: ${W.TECHS[TECH[i][0]]}.`;
// the four crowns, and what they count
export const CROWN={homes:["Most homes","The largest part of all homes of Denmark."],safe:["Safest power","The most stations for the darkest evening, measured by what your homes need."],cheap:["Lowest bills","Your homes pay the smallest part of their income."],clean:["Cleanest air","Your homes and stations give off the least CO₂ for each person."]};
// the landmarks: name, and what it takes
export const MARK={rail:["The railways","Lead 3 towns with trains."],light:["First light","Build the first power station."],town:["Five towns","Lead 5 towns at once."],grid:["The grid","Own 4 cables between towns."],power:["A billion kilowatt hours","Make 1 TWh of power in one year."],warm:["Warm without smoke","Lead 3 towns with heat pumps or district heating."],walls:["Thick walls","Lead 3 towns with the second step of insulation."],wind:["The new windmills","Own 500 MW of wind turbines on land after 1950."],sea:["Out to sea","Build the first wind turbines at sea."],cars:["Silent streets","Lead 3 towns with electric cars."],fuel:["Molecules","Make fuel or ammonia from hydrogen."],store:["Back into the ground","Store 1 million tonnes of CO₂ in one year."],forest:["The new forest","Plant forest on 516 km²."],clean:["Clean power","Make 2 TWh in one year with almost no CO₂."]};
// the plans of the council: name, and what it does for ten years
export const PLAN={fast:["Fast crews","Your crews need a fifth less time."],crew:["One more crew","You have one more crew."],cheap:["Better parts","New stations cost you 15% less."],fuel:["Long contracts","Your fuel costs 20% less."],loan:["An open bank","You may owe twice as much, and you pay no interest."],price:["The people's price","Homes like you more, as if your price were a step lower."],school:["A school for engineers","Your library learns in two thirds of the time."],warm:["Help for homes","New ways to heat, work and travel cost you half."],town:["Open doors","Offices and campaigns cost you 60% less, and offices open twice as fast."],loyal:["Loyal homes","Only half as many of your homes think again."],build:["City planners","Housing, schools and parks cost you half and take half the time."],trade:["Good traders","Your stations earn 8% more."],guard:["Night watch","Your homes sit in the dark only half as long."]};
// the laws: what yes and no mean in this game
export const LAW={grid:["All homes pay for all cables: a cable costs its builder 60% less, but earns a smaller toll.","Whoever builds a cable pays for it alone."],pool:["Hired power costs half as much, and all share a shortage.","Every company looks after its own homes."],atom:["Every company may build nuclear stations.","Nobody may build nuclear stations."],co2:["CO₂ stays free.","A tonne of CO₂ costs 40 €.","A tonne of CO₂ costs 80 €."],coal:["No new coal stations, and the last ones close in ten years.","Coal stations may go on."],green:["Fuel from hydrogen sells for about six times the price of oil.","Ships and planes burn oil as before."]};
// what homes like or do not like about a company: key, words when it helps, words when it hurts
export const LIKE={price:["Low price","High price"],near:["Station in the town","No station here"],made:["Housing, schools and parks",""],trust:["Trust","Little trust"],dark:["","Dark evenings"],clean:["Clean air","Dirty air"],woo:["Campaign",""],deal:["The people's price",""],small:["Help for the small",""],lag:["The town does well","The town falls behind"]};
// the first steps, said by the foreman
export const TEACH={
  start:"You lead one town, and your two crews are waiting. Take one of my ideas below, or pull a piece onto a town.",
  sent:"The crew walks there by itself and gets to work. Send the second one too: a crew that waits earns nothing.",
  town:"Homes choose their company every year. Tap a town to see who leads it, and why its homes like you.",
  lib:"Your library is open. Learn something before all others do: until then only you may build it.",
  rival:"The others build on the same map. A building site, a treasure or a landmark belongs to whoever is first. A town can be won over.",
  crowns:"The council meets every ten years. In 1890 it gives four crowns: most homes, safest power, lowest bills and cleanest air.",
  hot:"The thermometer shows how warm the world would get if everybody lived like this Denmark. At the limit all four companies lose together."};
