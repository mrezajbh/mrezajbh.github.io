// Four companies on one Denmark: the words of the main game. What a piece does in the energy system is written in names.js; the true stories of the laws, with their sources, are those of One Denmark (one/cards.js).
import {G} from "../data.js";
import * as W from "../names.js";
import {LAND} from "../land.js";
import {KINDS,TECH} from "../engine.js";
import {SAY} from "../one/cards.js";
import {sig,pct} from "../fmt.js";
import {WHO as ID,RULE} from "./rules.js";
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
export const WHY={end:"The game is over.",here:"You have an office here.",far:"None of your offices is beside this town.",room:"You cannot run more offices in this age.",coming:"A crew is on it already.",office:"First open an office in this town.",taken:"Another company was faster.",lead:"Only the company that leads this town decides that.",full:"There is no more room for it here.",law:"The law forbids it.",place:"It cannot stand here.",same:"The town lives like this already.",money:"You cannot pay for it yet.",pace:"In this world wind and sun may not grow faster. A permit comes later."};
// where the ground stays closed (one of the worlds), a line below what capture does
export const CLOSED="In this world the ground stays closed. The CO₂ can only become fuel.",shut=p=>G.nostore&&p.k==="n"&&["capture","dac"].includes(KINDS[p.v]);
export const techOf=i=>W.TECHS[TECH[i][0]];
export const know=i=>`First somebody must know this: ${W.TECHS[TECH[i][0]]}.`;
// the five crowns, and what they count
export const CROWN={homes:["Most homes","The largest part of all homes of Denmark."],safe:["Safest power","The most stations for the darkest evening, measured by what your homes need. Dark homes in the hardest week count against it."],cheap:["Lowest bills","Your homes pay the smallest part of their income."],clean:["Cleanest air","Your homes and stations give off the least CO₂ for each person."],word:["Most kept words","The most seals of the promises that you gave in this age and kept."]};
// the promises of the letters (chest.js): name, what the word asks for, and the piece in the picture. n: how many
const P=(k,v=0)=>k==="n"?{k,v:KINDS.indexOf(v)}:{k,v};
export const VOW={
  mills:["Work for the millers",n=>`Build ${n} windmills or water mills.`,P("n","windmill")],
  school:["Schools and clinics",n=>n===1?"Open a school and clinic.":`Open ${n} schools and clinics.`,P("dist",1)],
  people:["Close to the people",n=>`Hold ${n} campaigns.`,P("woo")],
  park:["Green towns",n=>n===1?"Lay out a park.":`Lay out ${n} parks.`,P("dist",2)],
  build:["Room for the towns",n=>`Build housing, schools or parks ${n} times.`,P("dist",0)],
  office:["Into new towns",n=>`Open ${n} new offices.`,P("join")],
  forest:["Trees for the grandchildren",n=>n===1?"Plant a forest.":`Plant ${n} forests.`,P("n","forest")],
  train:["The railway",n=>`Bring steam trains to ${n} towns.`,P("r",1)],
  study:["Ahead of the time",n=>`Learn ${n} things in the library before everybody knows them.`,{t:"book"}],
  station:["Light for the towns",n=>`Build ${n} stations for coal, oil, gas, wood or water.`,P("n","coal")],
  cable:["One grid",n=>`Lay ${n} cables between towns.`,P("link")],
  wind:["Power from the wind",n=>n===1?"Build wind turbines on land once.":`Build wind turbines on land ${n} times.`,P("n","wind")],
  motor:["Motors for the workshops",n=>`Bring motors to the farms and factories of ${n} towns.`,P("w",2)],
  wood:["Power from wood",n=>`Build ${n} stations that burn wood and straw.`,P("n","woodst")],
  low:["Low prices",n=>`Keep the price below the usual in ${n} of the ten years.`,{t:"coin"}],
  pipes:["Warm water for the towns",n=>`Lay district heating in ${n} towns.`,P("h",5)],
  abroad:["The neighbours",n=>`Lay ${n} cables to other countries.`,P("n","abroad")],
  oil:["Oil for the homes",n=>`Bring oil burners to ${n} towns.`,P("h",2)],
  straw:["Heat from straw",n=>`Bring district heating with wood and straw to ${n} towns.`,P("h",6)],
  pump:["Heat from the ground and the air",n=>`Heat ${n} towns with heat pumps.`,P("h",4)],
  atom:["To the atom",()=>"Build a nuclear station.",P("n","nuclear")],
  gas:["Gas for the homes",n=>`Heat ${n} towns with gas.`,P("h",3)],
  walls:["Warm walls",n=>`Insulate homes ${n} times, each time one town and one step.`,P("i",1)],
  biogas:["Gas from manure",n=>`Build ${n} biogas plants.`,P("n","biogas")],
  sea:["The wind at sea",n=>`Build wind turbines at sea ${n} times.`,P("n","sea")],
  gasst:["Power for still nights",n=>`Build ${n} gas power stations.`,P("n","gasst")],
  sun:["Fields of sunlight",n=>`Build ${n} solar fields.`,P("n","sun")],
  fuel:["Fuel for ships and planes",n=>`Build ${n} electrolysers or e-fuel plants.`,P("n","efuel")],
  ammonia:["Bread from the wind",n=>`Build ${n} electrolysers or ammonia plants.`,P("n","ammonia")],
  ecar:["Quiet streets",n=>`Bring electric cars to ${n} towns.`,P("r",4)],
  farm:["Clean farms",n=>`Make the farms around ${n} towns cleaner.`,P("f",2)],
  catch:["The last smoke",n=>`Build ${n} plants that catch CO₂.`,P("n","capture")]};
// the landmarks: name, and what it takes
export const MARK={rail:["The railways","Lead 3 towns with trains."],light:["First light","Build the first power station."],town:["Five towns","Lead 5 towns at once."],grid:["The grid","Own 4 cables between towns."],power:["A billion kilowatt hours","Make 1 TWh of power in one year."],warm:["Warm without smoke","Lead 3 towns with heat pumps or district heating."],walls:["Thick walls","Lead 3 towns with the second step of insulation."],wind:["The new windmills","Own 500 MW of wind turbines on land after 1950."],sea:["Out to sea","Build the first wind turbines at sea."],cars:["Silent streets","Lead 3 towns with electric cars."],fuel:["Molecules","Make fuel or ammonia from hydrogen."],ships:["Fuel for ships","Make 2 TWh of fuel and fertiliser from hydrogen in one year."],life:["A clean life","Your homes cause less than half a tonne of CO₂ for each person, after 1990."],store:["Back into the ground","Store 1 million tonnes of CO₂ in one year."],forest:["The new forest","Plant forest on 516 km²."],clean:["Clean power","Make 2 TWh in one year with almost no CO₂."]};
// which golden figure of the living map (STATUE in src/world/things.js) stands for a landmark, where it is not the one with the same name
export const STONE={town:"one",power:"grid",grid:"mast",clean:"zero",wind:"half",fuel:"mole",ships:"fuel",life:"coal"};
// the seven contests for a reaction (contest.js): name, and what is said about the patent. The names are those of One Denmark (one/race-words.js)
export const CONTEST={water:"Hydrogen from water",arc:"Fertiliser from air",ammonia:"Ammonia",gas:"Hydrogen from natural gas",cell:"Power from hydrogen",methanol:"Methanol from CO2",plasma:"Splitting CO2 with power"};
export const WINS=["You win the patent","The engineer wins the patent","The treasurer wins the patent","The forester wins the patent"],SHARED="Two companies share the patent",NOBODY="Nobody wins the patent";
export const PATENT={keep:["You keep the patent. Your library is ahead by a whole technology.","The engineer keeps the patent and learns from it.","The treasurer keeps the patent and learns from it.","The forester keeps the patent and learns from it."],
  sell:["You sell licences for 15 years.","The engineer sells licences for 15 years. Your works may use the recipe, and you pay for it.","The treasurer sells licences for 15 years. Your works may use the recipe, and you pay for it.","The forester sells licences for 15 years. Your works may use the recipe, and you pay for it."],
  share:["You give the patent to everybody.","The engineer gives the patent to everybody. Your works use the recipe too.","The treasurer gives the patent to everybody. Your works use the recipe too.","The forester gives the patent to everybody. Your works use the recipe too."]};
// the contests at a machine (machine.js): the names are those of the laboratory (lab/words.js); the task; what the rival says whose trade it is; and what is said about the patent
export const MACHINE={steam:"The steam engine",rotor:"The wind tunnel",pile:"The first chain reaction",sun:"Two layers for the sun",farm:"A wind farm at sea",cells:"Hydrogen from the wind"};
export const TASK={steam:"The mill needs 60 kilowatts. Do it with as little steam as you can.",rotor:"Find the shape and speed that catch most of the wind. You have twelve measurements.",pile:"Bring Denmark’s first reactor from 20 watts to 2 kilowatts, and hold it there.",sun:"Turn as much sunlight into power as you can, first with one layer, then with two.",farm:"Drag nine turbines to places where they steal as little wind from each other as you can.",cells:"Take ten stacks through a real week of wind and make as much hydrogen as you can."};
export const TRADE={steam:"Steam is my trade. I know every valve of this engine.",rotor:"I grew up among windmills. Nobody reads the wind as I do.",pile:"One rod and a steady hand. I have waited for this all my life.",sun:"I count every ray of light twice. You will see.",farm:"The sea and I are old friends. I know where the wind is free.",cells:"Cheap hours and dear hours: that is my kind of sum."};
export const MADE={keep:["You keep the patent, and your blueprints save twice as much.","The engineer keeps the patent. Their blueprints save twice as much as yours.","The treasurer keeps the patent. Their blueprints save twice as much as yours.","The forester keeps the patent. Their blueprints save twice as much as yours."],
  sell:["You sell licences for 15 years.","The engineer sells licences for 15 years. You pay for them, and you get as many blueprints as they have.","The treasurer sells licences for 15 years. You pay for them, and you get as many blueprints as they have.","The forester sells licences for 15 years. You pay for them, and you get as many blueprints as they have."],
  share:["You give the patent to everybody.","The engineer gives the patent to everybody. You get as many blueprints as they have.","The treasurer gives the patent to everybody. You get as many blueprints as they have.","The forester gives the patent to everybody. You get as many blueprints as they have."]};
// the blueprints that the player has: n of them, each makes one station of this kind cheaper by x
export const PLANS=(n,x)=>n>2?`You have three blueprints: your next three stations of this kind cost ${x} less.`:n>1?`You have two blueprints: your next two stations of this kind cost ${x} less.`:n?`You have one blueprint: your next station of this kind costs ${x} less.`:"You have no blueprint. Each star would have been one.";
export const STAKE="The winner gets 1 point and the patent, and decides: keep it, sell licences, or give it to everybody.";
export const GET=["1 point for you, and you decide about the patent.","1 point for each of you, and each decides about the patent.","1 point for the winner.","1 point for each of the two."];
// what works for molecules lack, so that they cannot run as they could
export const LACKS={h2:"It would wait for hydrogen. Electrolysers make it.",co2:"It would wait for CO₂. Biogas plants and capture bring it.",power:"There is hardly any spare power for it yet.",works:"Nobody uses its hydrogen yet. Works for fertiliser or fuel are missing.",field:"The fields have enough fertiliser. The rest goes to ships.",fuel:"No works makes fuel yet, so nobody buys the CO₂."};
export const MISS={h2:"The works wait for hydrogen. More electrolysers could make it.",power:"The works wait for hydrogen, and hardly any power is left over for it. More wind and sun would bring it.",co2:"The fuel works wait for CO₂. Biogas plants and capture could bring it.",works:"Hydrogen is left over. More works for fertiliser or fuel could use it.",more:"Power is still thrown away. More electrolysers could use it.",start:"Nobody uses this power yet. Electrolysers and works could."};
// the plans of the council: name, and what it does for ten years
export const PLAN={fast:["Fast crews","Your crews need a fifth less time."],crew:["One more crew","You have one more crew."],cheap:["Better parts","New stations cost you 15% less."],fuel:["Long contracts","Your fuel costs 20% less."],loan:["An open bank","You may owe twice as much, and you pay no interest."],price:["The people's price","Homes like you more, as if your price were a step lower."],school:["A school for engineers","Your library learns in two thirds of the time."],warm:["Help for homes","New ways to heat, work and travel cost you half."],town:["Open doors","Offices and campaigns cost you 60% less, and offices open twice as fast."],loyal:["Loyal homes","Only half as many of your homes think again."],build:["City planners","Housing, schools and parks cost you half and take half the time."],trade:["Good traders","Your stations earn 8% more."],guard:["Night watch","Your homes sit in the dark only half as long."]};
// the laws: what yes and no mean in this game
export const LAW={grid:["All homes pay for all cables: a cable costs its builder 60% less, but earns a smaller toll.","Whoever builds a cable pays for it alone."],pool:["Hired power costs half as much, and all share a shortage.","Every company looks after its own homes."],atom:["Every company may build nuclear stations.","Nobody may build nuclear stations."],co2:["CO₂ stays free.","A tonne of CO₂ costs 40 €.","A tonne of CO₂ costs 80 €."],coal:["No new coal stations, and the last ones close in ten years.","Coal stations may go on."],green:["Fuel from hydrogen sells for about six times the price of oil.","Ships and planes burn oil as before."]};
// what homes like or do not like about a company: key, words when it helps, words when it hurts
export const LIKE={price:["Low price","High price"],near:["Station in the town","No station here"],made:["Housing, schools and parks",""],trust:["Trust","Little trust"],dark:["","Dark evenings"],clean:["Clean air","Dirty air"],woo:["Campaign",""],deal:["The people's price",""],small:["Help for the small",""],lag:["The town does well","The town falls behind"]};
// the short games (games.js): the first place, and the two goals of each age: name, and what it takes. STAND: how far it is
export const STAR={first:["First place","You have the most points when the age ends."],
  rails:["The first trains","Trains run in 4 towns that you lead."],chests:["Five treasures","You have 5 of the 13 treasures."],
  grid:["One grid for all","You own 5 cables between towns."],askov:["Light from the wind","You have wind turbines at 3 towns."],
  lamps:["The lamps stay on","None of your homes is dark in the hardest week of 1969."],war:["When no coal comes","2 towns that you lead heat and work without coal, oil and gas."],
  half:["Half from the wind","Half of your power comes from the wind."],walls:["Warm walls","4 towns that you lead have the second step of insulation."],
  ships:["Fuel for the ships","You make 3 TWh of fuel and fertiliser from hydrogen in one year."],clean:["Clean homes","Your homes cause less than 100 kg of CO₂ a year for each person."]};
// how far a goal is, in words. v: today, n: what it takes
export const stand=(k,v,n)=>k==="lamps"?"The week comes in the last winter of the age.":k==="half"?`Today: ${pct(v)}`:k==="ships"?`Today: ${sig(v,2)} TWh`:k==="clean"?v>0?`Today: ${sig(100/v,2)} kg`:"":`Today: ${Math.floor(v+1e-9)} of ${n}`;
// the first steps, said by the foreman
export const TEACH={
  start:"You lead one town, and your two crews are waiting. Take one of my ideas below, or pull a piece onto a town.",
  sent:"The crew walks there by itself and gets to work. Send the second one too: a crew that waits earns nothing.",
  town:"Homes choose their company every year. Tap a town to see who leads it, and why its homes like you.",
  lib:"Your library is open. Learn something before all others do: until then only you may build it.",
  rival:"The others build on the same map. A building site, a treasure or a landmark belongs to whoever is first. A town can be won over.",
  crowns:"The council meets every ten years. In 1890 it gives five crowns: most homes, safest power, lowest bills, cleanest air and most kept words.",
  word:"Your word is the ring beside your crews. It fills with every order that brings it nearer. Tap it to read the letter again.",
  spare:"In windy hours Denmark now throws power away. Electrolysers turn it into hydrogen, and works make fertiliser and fuel of the hydrogen. Look at the shelf of works.",
  star:"Two rings at the right end of your crews show the two goals of this age. Tap one to read what it takes.",
  street:"Tap a town, and then the walking figure beside its name. Down in the streets people tell you which company they have, and why.",
  hold:"Too fast for you? Tap here, and the clock waits whenever one of your crews is free.",
  owners:`Money that lies idle melts away: each year your owners take ${pct(RULE.owners)} of what you have above ${RULE.purse} years of income. Spend it on crews, offices and stations.`,
  hot:"The thermometer shows how warm the world would get if everybody lived like this Denmark. At the limit all four companies lose together."};
