// Words of the game: names of the choices, plants and technologies.
export const HEAT=["Wood and peat stoves","Coal stoves","Oil burners","Gas boilers","Heat pumps","District heating, coal","District heating, wood and straw","District heating, gas","District heating, heat pumps"];
export const WORK=["Mills, wood for steam","Steam engines","Electric motors, coal for steam","Electric motors, oil for steam","Electric motors, gas for steam","Electric motors, wood for steam","All electric"];
export const TRAVEL=["Horses","Steam trains","Petrol cars and trains","Petrol cars, electric trains","Electric cars, diesel lorries","All electric"];
export const INSUL=["As built","First step","Second step","Third step","Fourth step"];
export const FARM=["As in their time","Half the animals","Clean slurry","Clean slurry, feed and fields","Clean, and half the animals"];
export const GROW=["Wait","One step: 10 years","Two steps: 20 years","Catch up with the time"];
// [name, short name, what it does]
export const PLANT={
 watermill:["Water mills","Water mill","Work for the mills of the farms, from streams. Denmark has few streams with enough fall."],
 windmill:["Windmills","Windmill","Work for the mills of the farms, from the wind."],
 turbine:["Water turbines","Water turbine","Power from streams. The streams of Denmark carry only a few megawatts."],
 coal:["Coal power stations","Coal station","Power at any hour, and waste heat for district heating. Burns coal."],
 oilst:["Oil power stations","Oil station","Power at any hour, and waste heat for district heating. Burns oil."],
 gasst:["Gas power stations","Gas station","Power at any hour, and waste heat for district heating. Burns biogas first, then natural gas."],
 woodst:["Wood and straw power stations","Wood station","Power at any hour, and waste heat for district heating. Wood and straw are limited."],
 wind:["Wind turbines on land","Wind, land","Power when the wind blows. What nobody needs goes to batteries and electrolysers."],
 sea:["Wind turbines at sea","Wind, sea","Steadier wind than on land. Only for areas with open water."],
 sun:["Solar fields","Solar","Power at daytime, most of it in summer."],
 nuclear:["Nuclear power stations","Nuclear station","Power and heat for the town networks at every hour of the year. One reactor is a large and dear step. The spent fuel stays dangerous and needs a safe place."],
 abroad:["Cables to the neighbours","Cable abroad","Sell power when the wind blows, buy it back when it sleeps. What is bought carries the CO₂ of the neighbours' stations."],
 solheat:["Solar heat with a pit store","Solar heat","Collectors fill a covered pit with hot water in summer. The town networks live on it until the winter."],
 geo:["Earth heat","Earth heat","Warm water from sandstone 2,000 m down, lifted by heat pumps, for the town networks. Not every area has the right rock."],
 battery:["Batteries","Battery","Store power for four hours."],
 electro:["Electrolysers","Electrolyser","Make hydrogen from power that nobody else needs. Their waste heat can warm the town."],
 soec:["Solid oxide electrolysers","Solid oxide","More hydrogen from the same power, because heat does a part of the work. The steam comes from the ammonia and fuel plants next door, or from electric boilers."],
 efuel:["E-fuel plants","E-fuel","Make methanol from hydrogen and CO₂, for ships, planes and machines first, then for lorries and oil burners."],
 ammonia:["Ammonia plants","Ammonia","Make ammonia from hydrogen and nitrogen, for fertiliser first, then for ships."],
 h2st:["Hydrogen power stations","Hydrogen station","Give stored hydrogen back as power in calm hours."],
 biogas:["Biogas plants","Biogas","Gas from manure and straw. It leaves pure CO₂ for e-fuels, and the manure gives off less methane."],
 char:["Straw ovens for biochar","Biochar","Heat straw without air. A part of its carbon stays in the char, and the char in the soil. Gas and oil come out as well."],
 wet:["Wet peat soils","Wet soils","Water back on drained peat land. The soil stops giving off CO₂, and the field no longer carries crops."],
 capture:["CO₂ capture at stacks","Capture","Catches the CO₂ of power stations and of the cement works in Aalborg, for e-fuels or to store it in the ground."],
 dac:["CO₂ capture from air","Air capture","Takes CO₂ out of the air, for e-fuels or to store it in the ground."],
 forest:["New forest","Forest","Trees on farm land. They take up CO₂ while they grow and give wood later."],
 arc:["Arc furnaces","Arc furnace","Burn air in an electric flame and make saltpetre for the fields, as Norway did from 1905. They run at every hour and need a great deal of power."],
 pyro:["Methane splitters","Methane plasma","A plasma torch splits the methane of your biogas into hydrogen and solid carbon. The carbon stays a black powder and never becomes CO₂."],
 split:["CO₂ splitters","CO₂ plasma","A plasma splits CO₂ into CO and oxygen, from power that nobody else needs. With CO the fuel plants need a third less hydrogen."]};
export const TECHS={steam:"Steam engine",coal:"Coal",rail:"Railway",power:"Electricity",wind:"Wind turbine",electro:"Electrolysis",cars:"Cars",ecar:"Electric cars",net:"District heating",etrain:"Electric trains",ammonia:"Ammonia from electrolysis",oil:"Oil",hp:"Heat pump",ins1:"Insulation, first step",gas:"Natural gas",sun:"Solar cells",biogas:"Biogas",ins2:"Insulation, second step",sea:"Wind turbines at sea",ccs:"CO₂ capture and storage",ins3:"Insulation, third and fourth step",h2st:"Hydrogen power station",ework:"Electric heat for industry",battery:"Grid battery",efuel:"E-fuel",dac:"CO₂ capture from air",elorry:"Electric lorries",nuclear:"Nuclear power",cable:"Sea cables to the neighbours",hvdc:"Direct current over long distances",solheat:"Solar heat with a pit store",geo:"Earth heat",soec:"Solid oxide electrolysis",char:"Biochar from straw",acid:"Acid for the slurry",feed:"Feed against methane",wet:"Wet peat soils",arc:"Fertiliser from the arc",pyro:"Methane plasma",split:"CO₂ plasma"};
export const NEED={heat:"heat for homes",light:"power for light and appliances",work:"work for farms and factories",boil:"steam for factories",travel:/*t*/"travel",ships:"fuel for ships, planes and machines"};
// where the greenhouse gases come from, and what takes them away
export const GAS={coal:"Coal",oil:"Oil",gas:"Natural gas",peat:"Peat and brown coal",abroad:"Power from abroad",fertiliser:"Fertiliser from abroad",cement:"Cement",farms:"Farms",waste:"Waste and cooling gases",land:"Drained soils and old forests",forest:"New forest",char:"Biochar",wet:"Wet peat soils",stored:"Stored in the ground",carbon:"Solid carbon"};
export const POWER=[["water","Water"],["nuclear","Nuclear"],["wind","Wind on land"],["sea","Wind at sea"],["sun","Sun"],["wood","Wood and straw"],["h2","Hydrogen"],["gas","Gas"],["oil","Oil"],["coal","Coal"],["imp","From abroad"]];
