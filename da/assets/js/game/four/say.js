import{$D,$P,$Z}from"../../i18n.js";// Four companies on one Denmark: the words of the main game. What a piece does in the energy system is written in names.js; the true stories of the laws, with their sources, are those of One Denmark (one/cards.js).
import {G} from "../data.js";
import * as W from "../names.js";
import {LAND} from "../land.js";
import {KINDS,TECH} from "../engine.js";
import {SAY} from "../one/cards.js";
import {sig,pct} from "../fmt.js";
import {WHO as ID,RULE} from "../../../../../assets/js/game/four/rules.js";
export const AREA=G.areas.map(a=>a.name),SHORT=AREA.map(n=>n.replace("Nykøbing Falster","Nykøbing F."));
export const WHO={you:"Du",engineer:"Ingeniøren",treasurer:"Kassereren",forester:"Skovfogeden"},NAME={you:"du",engineer:"ingeniøren",treasurer:"kassereren",forester:"skovfogeden"},BRIEF={you:"Du",engineer:"Ingeniør",treasurer:"Kasserer",forester:"Skovfoged"},LEADS=["du fører","ingeniøren fører","kassereren fører","skovfogeden fører"];
// what a town lacks, so that it cannot grow as fast as it wants
export const LACK={heat:"Byen mangler varme",work:"Byen mangler møller og maskiner",boil:"Byen mangler damp",travel:"Byen mangler måder at rejse på",light:"Byen mangler lys"},SLOW={heat:"Denne by kunne vokse hurtigere. Den mangler varme.",work:"Denne by kunne vokse hurtigere. Dens gårde og fabrikker mangler møller og maskiner.",boil:"Denne by kunne vokse hurtigere. Dens fabrikker mangler damp.",travel:"Denne by kunne vokse hurtigere. Den mangler måder at rejse på.",light:"Denne by kunne vokse hurtigere. Den mangler lys."};
export const LEVEL=["Rolige","Solide","Stærke"];
// what the three rivals say: their sentences of One Denmark, those that fit here
const FIT={plan:{engineer:[0,1],treasurer:[1,2],forester:[0,1,2]}};
export const quote=(c,k,y)=>{const w=ID[c],l=SAY[w][k],f=FIT[k]?.[w]||l.map((_,i)=>i);return`“${l[f[Math.floor(y/2+c)%f.length]]}”`};
// the pieces of the shelf: short names
const WAY={h:["Brændeovne","Kulovne","Oliefyr","Gaskedler","Varmepumper","Fjernvarme, kul","Fjernvarme, træ","Fjernvarme, gas","Fjernvarme, pumper"],w:["Møller og træ","Dampmaskiner","Motorer, damp fra kul","Motorer, damp fra olie","Motorer, damp fra gas","Motorer, damp fra træ","Alt elektrisk"],r:["Heste","Damptog","Benzinbiler","Benzinbiler, eltog","Elbiler","Elbiler og ellastbiler"],i:["Som bygget","Isolering, trin 1","Isolering, trin 2","Isolering, trin 3","Isolering, trin 4"],f:["Landbrug som i deres tid","Halvdelen af husdyrene","Ren gylle","Ren gylle, foder, marker","Rent, halvdelen af husdyrene"]};
export const nameOf=p=>p.k==="n"?W.PLANT[KINDS[p.v]][1]:p.k==="join"?"Nyt kontor":p.k==="woo"?"Kampagne":p.k==="dist"?["Boliger","Skole og klinik","Park"][p.v]:p.k==="land"?LAND[p.v].name:p.k==="link"?"Kabel mellem byer":WAY[p.k][p.v];
// what a piece does, in one or two sentences
const DOES={h:"En ny måde at opvarme husstandene på i en by, hvor du fører.",w:"En ny måde at arbejde på for gårde og fabrikker i en by, hvor du fører.",r:"En ny måde at rejse på i en by, hvor du fører.",i:"Bedre vægge: Husstandene i en by, hvor du fører, har brug for mindre varme.",f:"Renere landbrug omkring en by, hvor du fører. Det koster lidt og tjener ingenting."};
export const does=p=>p.k==="n"?W.PLANT[KINDS[p.v]][2]:p.k==="join"?"Kun hvor du har et kontor, kan husstande vælge dig, og kun der kan du bygge. Det næste kontor skal ligge ved siden af et, du har.":p.k==="woo"?"I seks år vælger flere husstande i denne by dig.":p.k==="dist"?["Husstandene kan bedre lide dig, og dine hold arbejder 10% hurtigere i denne by.","Husstandene kan bedre lide dig, og dit bibliotek lærer 8% hurtigere.","Husstandene kan bedre lide dig, og en park tæller halvanden gang så meget for dem."][p.v]:p.k==="land"?`${$D(LAND[p.v].gives)} Kun det første selskab får den.`:p.k==="link"?"Forbundne byer deler deres værker og deres pris. Du får en afgift hvert år.":DOES[p.k];
// the shelves: key, name, and what lies there
export const SHELF=[["ideas","Idéer"],["power","Strøm"],["homes","Boliger"],["town","By"],["works","Anlæg"],["lib","Bibliotek"]];
// why something cannot be ordered
export const WHY={end:"Spillet er slut.",here:"Du har et kontor her.",far:"Ingen af dine kontorer ligger ved siden af denne by.",room:"Du kan ikke drive flere kontorer i denne tidsalder.",coming:"Et hold er allerede i gang med det.",office:"Åbn først et kontor i denne by.",taken:"Et andet selskab var hurtigere.",lead:"Det bestemmer kun det selskab, der fører i denne by.",full:"Der er ikke plads til mere af det her.",law:"Loven forbyder det.",place:"Det kan ikke stå her.",same:"Byen lever allerede sådan.",money:"Du kan ikke betale for det endnu.",pace:"I denne verden må vind og sol ikke vokse hurtigere. En tilladelse kommer senere."};
// where the ground stays closed (one of the worlds), a line below what capture does
export const CLOSED="I denne verden forbliver jorden lukket. CO₂ kan kun blive til brændstof.",shut=p=>G.nostore&&p.k==="n"&&["capture","dac"].includes(KINDS[p.v]);
export const techOf=i=>W.TECHS[TECH[i][0]];
export const know=i=>`Først skal nogen kende dette: ${$D(W.TECHS[TECH[i][0]])}.`;
// the five crowns, and what they count
export const CROWN={homes:["Flest husstande","Den største del af alle Danmarks husstande."],safe:["Sikrest strøm","Flest værker til den mørkeste aften, målt på, hvad dine husstande har brug for. Mørke husstande i den hårdeste uge tæller imod."],cheap:["Laveste regninger","Dine husstande betaler den mindste del af deres indkomst."],clean:["Reneste luft","Dine husstande og værker udleder mindst CO₂ pr. person."],word:["Flest holdte løfter","Flest segl for løfter, som du har givet i denne tidsalder og holdt."]};
// the promises of the letters (chest.js): name, what the word asks for, and the piece in the picture. n: how many
const P=(k,v=0)=>k==="n"?{k,v:KINDS.indexOf(v)}:{k,v};
export const VOW={
  mills:["Arbejde til møllerne",n=>`Byg ${$D(n)} vejrmøller eller vandmøller.`,P("n","windmill")],
  school:["Skoler og klinikker",n=>n===1?"Åbn en skole og klinik.":`Åbn ${$D(n)} skoler og klinikker.`,P("dist",1)],
  people:["Tæt på folk",n=>`Hold ${$D(n)} kampagner.`,P("woo")],
  park:["Grønne byer",n=>n===1?"Anlæg en park.":`Anlæg ${$D(n)} parker.`,P("dist",2)],
  build:["Plads til byerne",n=>`Byg boliger, skoler eller parker ${$D(n)} gange.`,P("dist",0)],
  office:["Ind i nye byer",n=>`Åbn ${$D(n)} nye kontorer.`,P("join")],
  forest:["Træer til børnebørnene",n=>n===1?"Plant en skov.":`Plant ${$D(n)} skove.`,P("n","forest")],
  train:["Jernbanen",n=>`Få damptog til ${$D(n)} byer.`,P("r",1)],
  study:["Forud for tiden",n=>`Lær ${$D(n)} ting i biblioteket, før alle kender dem.`,{t:"book"}],
  station:["Lys til byerne",n=>`Byg ${$D(n)} værker til kul, olie, gas, træ eller vand.`,P("n","coal")],
  cable:["Ét elnet",n=>`Læg ${$D(n)} kabler mellem byer.`,P("link")],
  wind:["Strøm fra vinden",n=>n===1?"Byg vindmøller på land én gang.":`Byg vindmøller på land ${$D(n)} gange.`,P("n","wind")],
  motor:["Motorer til værkstederne",n=>`Få motorer til gårde og fabrikker i ${$D(n)} byer.`,P("w",2)],
  wood:["Strøm fra træ",n=>`Byg ${$D(n)} værker, der brænder træ og halm.`,P("n","woodst")],
  low:["Lave priser",n=>`Hold prisen under det normale i ${$D(n)} af de ti år.`,{t:"coin"}],
  pipes:["Varmt vand til byerne",n=>`Læg fjernvarme i ${$D(n)} byer.`,P("h",5)],
  abroad:["Naboerne",n=>`Læg ${$D(n)} kabler til andre lande.`,P("n","abroad")],
  oil:["Olie til hjemmene",n=>`Få oliefyr til ${$D(n)} byer.`,P("h",2)],
  straw:["Varme fra halm",n=>`Få fjernvarme med træ og halm til ${$D(n)} byer.`,P("h",6)],
  pump:["Varme fra jorden og luften",n=>`Varm ${$D(n)} byer op med varmepumper.`,P("h",4)],
  atom:["Til atomet",()=>"Byg et kernekraftværk.",P("n","nuclear")],
  gas:["Gas til hjemmene",n=>`Varm ${$D(n)} byer op med gas.`,P("h",3)],
  walls:["Varme vægge",n=>`Isolér boliger ${$D(n)} gange, hver gang én by og ét trin.`,P("i",1)],
  biogas:["Gas fra husdyrgødning",n=>`Byg ${$D(n)} biogasanlæg.`,P("n","biogas")],
  sea:["Vinden på havet",n=>`Byg vindmøller på havet ${$D(n)} gange.`,P("n","sea")],
  gasst:["Strøm til vindstille nætter",n=>`Byg ${$D(n)} gaskraftværker.`,P("n","gasst")],
  sun:["Marker med sollys",n=>`Byg ${$D(n)} solcelleparker.`,P("n","sun")],
  fuel:["Brændstof til skibe og fly",n=>`Byg ${$D(n)} elektrolysører eller anlæg til e-brændstof.`,P("n","efuel")],
  ammonia:["Brød fra vinden",n=>`Byg ${$D(n)} elektrolysører eller ammoniakanlæg.`,P("n","ammonia")],
  ecar:["Stille gader",n=>`Få elbiler til ${$D(n)} byer.`,P("r",4)],
  farm:["Rene gårde",n=>`Gør gårdene omkring ${$D(n)} byer renere.`,P("f",2)],
  catch:["Den sidste røg",n=>`Byg ${$D(n)} anlæg, der fanger CO₂.`,P("n","capture")]};
// the landmarks: name, and what it takes
export const MARK={rail:["Jernbanerne","Vær førende i 3 byer med tog."],light:["Det første lys","Byg det første kraftværk."],town:["Fem byer","Vær førende i 5 byer på én gang."],grid:["Elnettet","Hav 4 kabler mellem byer."],power:["En milliard kilowatttimer","Lav 1 TWh strøm på ét år."],warm:["Varme uden røg","Vær førende i 3 byer med varmepumper eller fjernvarme."],walls:["Tykke vægge","Vær førende i 3 byer med det andet trin af isolering."],wind:["De nye vindmøller","Hav 500 MW vindmøller på land efter 1950."],sea:["Ud på havet","Byg de første vindmøller på havet."],cars:["Stille gader","Vær førende i 3 byer med elbiler."],fuel:["Molekyler","Lav brændstof eller ammoniak af brint."],ships:["Brændstof til skibe","Lav 2 TWh brændstof og gødning af brint på ét år."],life:["Et rent liv","Dine husstande udleder under et halvt ton CO₂ per person, efter 1990."],store:["Tilbage i jorden","Lagr 1 million ton CO₂ på ét år."],forest:["Den nye skov","Plant skov på 516 km²."],clean:["Ren strøm","Lav 2 TWh på ét år næsten uden CO₂."]};
// which golden figure of the living map (STATUE in src/world/things.js) stands for a landmark, where it is not the one with the same name
export const STONE={town:"one",power:"grid",grid:"mast",clean:"zero",wind:"half",fuel:"mole",ships:"fuel",life:"coal"};
// the seven contests for a reaction (contest.js): name, and what is said about the patent. The names are those of One Denmark (one/race-words.js)
export const CONTEST={water:"Brint fra vand",arc:"Gødning af luft",ammonia:"Ammoniak",gas:"Brint fra naturgas",cell:"Strøm fra brint",methanol:"Methanol af CO2",plasma:"Spaltning af CO2 med el"};
export const WINS=["Du vinder patentet","Ingeniøren vinder patentet","Kassereren vinder patentet","Skovfogeden vinder patentet"],SHARED="To selskaber deler patentet",NOBODY="Ingen vinder patentet";
export const PATENT={keep:["Du beholder patentet. Dit bibliotek er en hel teknologi længere fremme.","Ingeniøren beholder patentet og lærer af det.","Kassereren beholder patentet og lærer af det.","Skovfogeden beholder patentet og lærer af det."],
  sell:["Du sælger licenser i 15 år.","Ingeniøren sælger licenser i 15 år. Dine anlæg må bruge opskriften, og du betaler for den.","Kassereren sælger licenser i 15 år. Dine anlæg må bruge opskriften, og du betaler for den.","Skovfogeden sælger licenser i 15 år. Dine anlæg må bruge opskriften, og du betaler for den."],
  share:["Du giver patentet til alle.","Ingeniøren giver patentet til alle. Dine anlæg bruger også opskriften.","Kassereren giver patentet til alle. Dine anlæg bruger også opskriften.","Skovfogeden giver patentet til alle. Dine anlæg bruger også opskriften."]};
// the contests at a machine (machine.js): the names are those of the laboratory (lab/words.js); the task; what the rival says whose trade it is; and what is said about the patent
export const MACHINE={steam:"Dampmaskinen",rotor:"Vindtunnelen",pile:"Den første kædereaktion",sun:"To lag til solen",farm:"En vindmøllepark på havet",cells:"Brint fra vinden"};
export const TASK={steam:"Møllen har brug for 60 kilowatt. Klar det med så lidt damp, som du kan.",rotor:"Find den form og hastighed, der fanger mest af vinden. Du har tolv målinger.",pile:"Bring Danmarks første reaktor fra 20 watt til 2 kilowatt, og hold den der.",sun:"Gør så meget sollys til strøm, som du kan, først med ét lag, så med to.",farm:"Træk ni møller hen til steder, hvor de stjæler så lidt vind fra hinanden som muligt.",cells:"Før ti stakke gennem en virkelig uge med vind, og lav så meget brint, som du kan."};
export const TRADE={steam:"Damp er mit fag. Jeg kender hver ventil på denne maskine.",rotor:"Jeg voksede op blandt vejrmøller. Ingen læser vinden, som jeg gør.",pile:"Én stav og en rolig hånd. Det har jeg ventet på hele mit liv.",sun:"Jeg tæller hver lysstråle to gange. Du skal få at se.",farm:"Havet og jeg er gamle venner. Jeg ved, hvor vinden er fri.",cells:"Billige timer og dyre timer: Det er et regnestykke efter mit hoved."};
export const MADE={keep:["Du beholder patentet, og dine tegninger sparer dobbelt så meget.","Ingeniøren beholder patentet. Ingeniørens tegninger sparer dobbelt så meget som dine.","Kassereren beholder patentet. Kassererens tegninger sparer dobbelt så meget som dine.","Skovfogeden beholder patentet. Skovfogedens tegninger sparer dobbelt så meget som dine."],
  sell:["Du sælger licenser i 15 år.","Ingeniøren sælger licenser i 15 år. Du betaler for dem, og du får lige så mange tegninger som ingeniøren.","Kassereren sælger licenser i 15 år. Du betaler for dem, og du får lige så mange tegninger som kassereren.","Skovfogeden sælger licenser i 15 år. Du betaler for dem, og du får lige så mange tegninger som skovfogeden."],
  share:["Du giver patentet til alle.","Ingeniøren giver patentet til alle. Du får lige så mange tegninger som ingeniøren.","Kassereren giver patentet til alle. Du får lige så mange tegninger som kassereren.","Skovfogeden giver patentet til alle. Du får lige så mange tegninger som skovfogeden."]};
// the blueprints that the player has: n of them, each makes one station of this kind cheaper by x
export const PLANS=(n,x)=>n>2?`Du har tre tegninger: Dine næste tre værker af denne slags koster ${$D(x)} mindre.`:n>1?`Du har to tegninger: Dine næste to værker af denne slags koster ${$D(x)} mindre.`:n?`Du har én tegning: Dit næste værk af denne slags koster ${$D(x)} mindre.`:"Du har ingen tegning. Hver stjerne ville have været en.";
export const STAKE="Vinderen får 1 point og patentet og bestemmer: behold det, sælg licenser, eller giv det til alle.";
export const GET=["1 point til dig, og du bestemmer over patentet.","1 point til hver af jer, og hver bestemmer over patentet.","1 point til vinderen.","1 point til hver af de to."];
// what works for molecules lack, so that they cannot run as they could
export const LACKS={h2:"Det ville vente på brint. Elektrolysører laver den.",co2:"Det ville vente på CO₂. Biogasanlæg og fangst leverer det.",power:"Der er næsten ingen strøm til overs til det endnu.",works:"Ingen bruger dets brint endnu. Der mangler anlæg til gødning eller brændstof.",field:"Markerne har gødning nok. Resten går til skibe.",fuel:"Intet anlæg laver brændstof endnu, så ingen køber CO₂."};
export const MISS={h2:"Anlæggene venter på brint. Flere elektrolysører kunne lave den.",power:"Anlæggene venter på brint, og der er næsten ingen strøm til overs til den. Mere vind og sol ville give den.",co2:"Brændstofanlæggene venter på CO₂. Biogasanlæg og fangst kunne levere det.",works:"Der er brint til overs. Flere anlæg til gødning eller brændstof kunne bruge den.",more:"Der bliver stadig smidt strøm væk. Flere elektrolysører kunne bruge den.",start:"Ingen bruger denne strøm endnu. Det kunne elektrolysører og anlæg gøre."};
// the plans of the council: name, and what it does for ten years
export const PLAN={fast:["Hurtige hold","Dine hold bruger en femtedel mindre tid."],crew:["Et hold mere","Du har ét hold mere."],cheap:["Bedre dele","Nye værker koster dig 15% mindre."],fuel:["Lange kontrakter","Dit brændsel koster 20% mindre."],loan:["En åben bank","Du må skylde dobbelt så meget, og du betaler ingen renter."],price:["Folkets pris","Husstandene kan bedre lide dig, som om din pris var et trin lavere."],school:["En skole for ingeniører","Dit bibliotek lærer på to tredjedele af tiden."],warm:["Hjælp til husstandene","Nye måder at varme, arbejde og rejse på koster dig det halve."],town:["Åbne døre","Kontorer og kampagner koster dig 60% mindre, og kontorer åbner dobbelt så hurtigt."],loyal:["Trofaste husstande","Kun halvt så mange af dine husstande tænker sig om igen."],build:["Byplanlæggere","Boliger, skoler og parker koster dig det halve og tager den halve tid."],trade:["Dygtige handelsfolk","Dine værker tjener 8% mere."],guard:["Nattevagt","Dine husstande sidder kun halvt så længe i mørke."]};
// the laws: what yes and no mean in this game
export const LAW={grid:["Alle husstande betaler for alle kabler: Et kabel koster den, der bygger det, 60% mindre, men giver en mindre afgift.","Den, der bygger et kabel, betaler det alene."],pool:["Lejet strøm koster det halve, og alle deler strømmanglen.","Hvert selskab tager sig af sine egne husstande."],atom:["Hvert selskab må bygge atomkraftværker.","Ingen må bygge atomkraftværker."],co2:["CO₂ forbliver gratis.","Et ton CO₂ koster 40 €.","Et ton CO₂ koster 80 €."],coal:["Ingen nye kulkraftværker, og de sidste lukker om ti år.","Kulkraftværkerne må fortsætte."],green:["Brændstof af brint sælges til omkring seks gange olieprisen.","Skibe og fly brænder olie som hidtil."]};
// what homes like or do not like about a company: key, words when it helps, words when it hurts
export const LIKE={price:["Lav pris","Høj pris"],near:["Værk i byen","Intet værk her"],made:["Boliger, skoler og parker",""],trust:["Tillid","Lille tillid"],dark:["","Mørke aftener"],clean:["Ren luft","Snavset luft"],woo:["Kampagne",""],deal:["Folkets pris",""],small:["Hjælp til de små",""],lag:["Byen klarer sig godt","Byen sakker bagud"]};
// the short games (games.js): the first place, and the two goals of each age: name, and what it takes. STAND: how far it is
export const STAR={first:["Førsteplads","Du har flest point, når tidsalderen slutter."],
  rails:["De første tog","Der kører tog i 4 byer, som du fører i."],chests:["Fem skatte","Du har 5 af de 13 skatte."],
  grid:["Ét elnet til alle","Du ejer 5 kabler mellem byer."],askov:["Lys fra vinden","Du har vindmøller ved 3 byer."],
  lamps:["Lamperne bliver ved med at lyse","Ingen af dine husstande er i mørke i den hårdeste uge i 1969."],war:["Når der ikke kommer kul","2 byer, som du fører i, varmer og arbejder uden kul, olie og gas."],
  half:["Halvdelen fra vinden","Halvdelen af din strøm kommer fra vinden."],walls:["Varme vægge","4 byer, som du fører i, har det andet trin af isolering."],
  ships:["Brændstof til skibene","Du laver 3 TWh brændstof og gødning af brint på ét år."],clean:["Rene hjem","Dine husstande udleder under 100 kg CO₂ om året per person."]};
// how far a goal is, in words. v: today, n: what it takes
export const stand=(k,v,n)=>k==="lamps"?"Ugen kommer i tidsalderens sidste vinter.":k==="half"?`I dag: ${$D(pct(v))}`:k==="ships"?`I dag: ${$D(sig(v,2))} TWh`:k==="clean"?v>0?`I dag: ${$D(sig(100/v,2))} kg`:"":`I dag: ${$D(Math.floor(v+1e-9))} af ${$D(n)}`;
// the first steps, said by the foreman
export const TEACH={
  start:"Du fører i én by, og dine to hold venter. Tag en af mine idéer nedenfor, eller træk en brik hen på en by.",
  sent:"Holdet går selv derhen og går i gang. Send også det andet: Et hold, der venter, tjener ingenting.",
  town:"Husstandene vælger selskab hvert år. Tryk på en by for at se, hvem der fører i den, og hvorfor husstandene kan lide dig.",
  lib:"Dit bibliotek er åbent. Lær noget, før alle de andre gør det: Indtil da må kun du bygge det.",
  rival:"De andre bygger på det samme kort. En byggeplads, en skat eller et vartegn tilhører den, der kommer først. En by kan vindes over.",
  crowns:"Rådet mødes hvert tiende år. I 1890 giver det fem kongekroner: flest husstande, sikrest strøm, laveste regninger, reneste luft og flest holdte løfter.",
  word:"Dit løfte er ringen ved siden af dine hold. Den fyldes med hver ordre, der bringer det nærmere. Tryk på den for at læse brevet igen.",
  spare:"I timer med megen vind smider Danmark nu strøm væk. Elektrolysører gør den til brint, og anlæg laver gødning og brændstof af brinten. Se på hylden med anlæg.",
  star:"To ringe i højre ende af dine hold viser de to mål i denne tidsalder. Tryk på en af dem for at læse, hvad der skal til.",
  street:"Tryk på en by og så på den gående figur ved siden af dens navn. Nede i gaderne fortæller folk dig, hvilket selskab de har, og hvorfor.",
  hold:"Går det for hurtigt? Tryk her, så venter uret, hver gang et af dine hold er ledigt.",
  owners:`Penge, der bare ligger, smelter væk: Hvert år tager dine ejere ${$D(pct(RULE.owners))} af det, du har ud over ${$D(RULE.purse)} års indtægt. Brug dem på hold, kontorer og værker.`,
  hot:"Termometeret viser, hvor varm verden ville blive, hvis alle levede som dette Danmark. Ved grænsen taber alle fire selskaber sammen."};
/* made by a program from /assets/js/game/four/say.js, sha256 fa1a981c40baf7ec */
