// Words of the game: names of the choices, plants and technologies.
export const HEAT=["Brænde- og tørveovne","Kulovne","Oliefyr","Gaskedler","Varmepumper","Fjernvarme, kul","Fjernvarme, træ og halm","Fjernvarme, gas","Fjernvarme, varmepumper"];
export const WORK=["Møller, træ til damp","Dampmaskiner","Elmotorer, kul til damp","Elmotorer, olie til damp","Elmotorer, gas til damp","Elmotorer, træ til damp","Alt elektrisk"];
export const TRAVEL=["Heste","Damptog","Benzinbiler og tog","Benzinbiler, eltog","Elbiler, diesellastbiler","Alt elektrisk"];
export const INSUL=["Som bygget","Første trin","Andet trin","Tredje trin","Fjerde trin"];
export const FARM=["Som i deres tid","Halvdelen af husdyrene","Ren gylle","Ren gylle, rent foder og rene marker","Rent, og halvdelen af husdyrene"];
export const GROW=["Vent","Ét trin: 10 år","To trin: 20 år","Indhent tiden"];
// [name, short name, what it does]
export const PLANT={
 watermill:["Vandmøller","Vandmølle","Arbejde til gårdenes møller, fra vandløb. Danmark har få vandløb med nok fald."],
 windmill:["Vejrmøller","Vejrmølle","Arbejde til gårdenes møller, fra vinden."],
 turbine:["Vandturbiner","Vandturbine","Strøm fra vandløb. Danmarks vandløb bærer kun nogle få megawatt."],
 coal:["Kulkraftværker","Kulkraftværk","Strøm i enhver time og overskudsvarme til fjernvarme. Brænder kul."],
 oilst:["Oliekraftværker","Oliekraftværk","Strøm i enhver time og overskudsvarme til fjernvarme. Brænder olie."],
 gasst:["Gaskraftværker","Gaskraftværk","Strøm i enhver time og overskudsvarme til fjernvarme. Brænder først biogas, derefter naturgas."],
 woodst:["Kraftværker på træ og halm","Træfyret værk","Strøm i enhver time og overskudsvarme til fjernvarme. Træ og halm er begrænsede."],
 wind:["Vindmøller på land","Vind, land","Strøm, når vinden blæser. Det, ingen har brug for, går til batterier og elektrolysører."],
 sea:["Vindmøller til havs","Vind, hav","Mere stabil vind end på land. Kun for områder med åbent vand."],
 sun:["Solcellemarker","Sol","Strøm om dagen, det meste af den om sommeren."],
 nuclear:["Kernekraftværker","Kernekraftværk","Strøm og varme til byernes net i hver time af året. Én reaktor er et stort og dyrt skridt. Det brugte brændsel forbliver farligt og har brug for et sikkert sted."],
 abroad:["Kabler til nabolandene","Kabel til udlandet","Sælg strøm, når vinden blæser, køb den tilbage, når den sover. Det, der købes, bærer CO₂ fra nabolandenes værker."],
 solheat:["Solvarme med damvarmelager","Solvarme","Solfangere fylder en overdækket dam med varmt vand om sommeren. Byernes net lever af det indtil vinteren."],
 geo:["Jordvarme","Jordvarme","Varmt vand fra sandsten 2.⁠000 m nede, løftet af varmepumper, til byernes net. Ikke alle områder har den rette bjergart."],
 battery:["Batterier","Batteri","Lagrer strøm i fire timer."],
 electro:["Elektrolysører","Elektrolysør","Laver brint af strøm, som ingen andre har brug for. Deres overskudsvarme kan varme byen."],
 soec:["Fastoxid-elektrolysører","Fastoxid","Mere brint af den samme strøm, fordi varme gør en del af arbejdet. Dampen kommer fra ammoniak- og brændstofanlæggene ved siden af eller fra elkedler."],
 efuel:["E-brændstofanlæg","E-brændstof","Laver methanol af brint og CO₂, først til skibe, fly og maskiner, derefter til lastbiler og oliefyr."],
 ammonia:["Ammoniakanlæg","Ammoniak","Laver ammoniak af brint og kvælstof, først til gødning, derefter til skibe."],
 h2st:["Brintkraftværker","Brintkraftværk","Giver lagret brint tilbage som strøm i vindstille timer."],
 biogas:["Biogasanlæg","Biogas","Gas fra husdyrgødning og halm. Den efterlader ren CO₂ til e-brændstoffer, og gødningen afgiver mindre methan."],
 char:["Halmovne til biokul","Biokul","Opvarmer halm uden luft. En del af dens kulstof bliver i biokullet, og biokullet i jorden. Der kommer også gas og olie ud."],
 wet:["Våde tørvejorde","Våde jorde","Vand tilbage på drænet tørvejord. Jorden holder op med at afgive CO₂, og marken bærer ikke længere afgrøder."],
 capture:["CO₂-fangst ved skorstene","Fangst","Fanger CO₂ fra kraftværker og fra cementfabrikken i Aalborg, til e-brændstoffer eller til lagring i jorden."],
 dac:["CO₂-fangst fra luft","Fangst fra luften","Tager CO₂ ud af luften, til e-brændstoffer eller til lagring i jorden."],
 forest:["Ny skov","Skov","Træer på landbrugsjord. De optager CO₂, mens de vokser, og giver træ senere."],
 arc:["Lysbueovne","Lysbueovn","Brænder luft i en elektrisk flamme og laver salpeter til markerne, som Norge gjorde fra 1905. De kører i hver time og kræver en hel del strøm."],
 pyro:["Methanspaltere","Methanplasma","En plasmabrænder spalter methanen i din biogas til brint og fast kulstof. Kulstoffet forbliver et sort pulver og bliver aldrig til CO₂."],
 split:["CO₂-spaltere","CO₂-plasma","Et plasma spalter CO₂ til CO og ilt, med strøm, som ingen andre har brug for. Med CO har brændstofanlæggene brug for en tredjedel mindre brint."]};
export const TECHS={steam:"Dampmaskine",coal:"Kul",rail:"Jernbane",power:"Elektricitet",wind:"Vindmølle",electro:"Elektrolyse",cars:"Biler",ecar:"Elbiler",net:"Fjernvarme",etrain:"Eltog",ammonia:"Ammoniak fra elektrolyse",oil:"Olie",hp:"Varmepumpe",ins1:"Isolering, første trin",gas:"Naturgas",sun:"Solceller",biogas:"Biogas",ins2:"Isolering, andet trin",sea:"Vindmøller til havs",ccs:"CO₂-fangst og -lagring",ins3:"Isolering, tredje og fjerde trin",h2st:"Brintkraftværk",ework:"Elvarme til industrien",battery:"Netbatteri",efuel:"E-brændstof",dac:"CO₂-fangst fra luft",elorry:"Ellastbiler",nuclear:"Kernekraft",cable:"Søkabler til nabolandene",hvdc:"Jævnstrøm over lange afstande",solheat:"Solvarme med damvarmelager",geo:"Jordvarme",soec:"Fastoxid-elektrolyse",char:"Biokul fra halm",acid:"Syre til gyllen",feed:"Foder mod methan",wet:"Våde tørvejorde",arc:"Gødning fra lysbuen",pyro:"Methanplasma",split:"CO₂-plasma"};
export const NEED={heat:"varme til boliger",light:"strøm til lys og apparater",work:"arbejde til gårde og fabrikker",boil:"damp til fabrikker",travel:/*t*/"rejser",ships:"brændstof til skibe, fly og maskiner"};
// where the greenhouse gases come from, and what takes them away
export const GAS={coal:"Kul",oil:"Olie",gas:"Naturgas",peat:"Tørv og brunkul",abroad:"Strøm fra udlandet",fertiliser:"Gødning fra udlandet",cement:"Cement",farms:"Landbrug",waste:"Affald og kølegasser",land:"Drænede jorde og gamle skove",forest:"Ny skov",char:"Biokul",wet:"Våde tørvejorde",stored:"Lagret i jorden",carbon:"Fast kulstof"};
export const POWER=[["water","Vand"],["nuclear","Kernekraft"],["wind","Vind på land"],["sea","Vind til havs"],["sun","Sol"],["wood","Træ og halm"],["h2","Brint"],["gas","Gas"],["oil","Olie"],["coal","Kul"],["imp","Fra udlandet"]];
/* made by a program from /assets/js/game/names.js, sha256 04c13cc1756442d9 */
