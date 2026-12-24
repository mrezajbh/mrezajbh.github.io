// Words of the game: names of the choices, plants and technologies.
export const HEAT=["Wood and peat stoves","Coal stoves","Oil burners","Gas boilers","Heat pumps","District heating, coal","District heating, wood and straw","District heating, gas","District heating, heat pumps"];
export const WORK=["Mills, wood for steam","Steam engines","Electric motors, coal for steam","Electric motors, oil for steam","Electric motors, gas for steam","Electric motors, wood for steam","All electric"];
export const TRAVEL=["Horses","Steam trains","Petrol cars and trains","Petrol cars, electric trains","Electric cars, diesel lorries","All electric"];
export const INSUL=["As built","First step","Second step","Third step","Fourth step"];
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
 battery:["Batteries","Battery","Store power for four hours."],
 electro:["Electrolysers","Electrolyser","Make hydrogen from power that nobody else needs. Their waste heat can warm the town."],
 efuel:["E-fuel plants","E-fuel","Make methanol from hydrogen and CO₂, for ships, planes and machines first, then for lorries and oil burners."],
 ammonia:["Ammonia plants","Ammonia","Make ammonia from hydrogen and nitrogen, for fertiliser first, then for ships."],
 h2st:["Hydrogen power stations","Hydrogen station","Give stored hydrogen back as power in calm hours."],
 biogas:["Biogas plants","Biogas","Gas from manure and straw. It leaves pure CO₂ for e-fuels."],
 capture:["CO₂ capture at stacks","Capture","Catches the CO₂ of power stations, for e-fuels or to store it in the ground."],
 dac:["CO₂ capture from air","Air capture","Takes CO₂ out of the air, for e-fuels or to store it in the ground."],
 forest:["New forest","Forest","Trees on farm land. They take up CO₂ while they grow and give wood later."]};
export const TECHS={steam:"Steam engine",coal:"Coal",rail:"Railway",power:"Electricity",wind:"Wind turbine",electro:"Electrolysis",cars:"Cars",ecar:"Electric cars",net:"District heating",etrain:"Electric trains",ammonia:"Ammonia from electrolysis",oil:"Oil",hp:"Heat pump",ins1:"Insulation, first step",gas:"Natural gas",sun:"Solar cells",biogas:"Biogas",ins2:"Insulation, second step",sea:"Wind turbines at sea",ccs:"CO₂ capture and storage",ins3:"Insulation, third and fourth step",h2st:"Hydrogen power station",ework:"Electric heat for industry",battery:"Grid battery",efuel:"E-fuel",dac:"CO₂ capture from air",elorry:"Electric lorries"};
export const NEED={heat:"heat for homes",light:"power for light and appliances",work:"work for farms and factories",boil:"steam for factories",travel:"travel",ships:"fuel for ships, planes and machines"};
export const FUEL={coal:"Coal",oil:"Oil",gas:"Natural gas",peat:"Peat and brown coal",fertiliser:"Fertiliser from abroad",stored:"Stored in the ground",forest:"New forest"};
export const POWER=[["water","Water"],["wind","Wind on land"],["sea","Wind at sea"],["sun","Sun"],["wood","Wood and straw"],["h2","Hydrogen"],["gas","Gas"],["oil","Oil"],["coal","Coal"]];
