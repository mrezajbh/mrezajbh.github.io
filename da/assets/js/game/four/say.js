import{$D,$P,$Z}from"../../i18n.js";// Four companies on one Denmark: the words of the main game. What a piece does in the energy system is written in names.js; the true stories of the laws, with their sources, are those of One Denmark (one/cards.js).
import {G} from "../data.js";
import * as W from "../names.js";
import {LAND} from "../land.js";
import {KINDS,TECH} from "../engine.js";
import {SAY} from "../one/cards.js";
import {WHO as ID} from "../../../../../assets/js/game/four/rules.js";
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
export const WHY={end:"Spillet er slut.",here:"Du har et kontor her.",far:"Ingen af dine kontorer ligger ved siden af denne by.",room:"Du kan ikke drive flere kontorer i denne tidsalder.",coming:"Et hold er allerede i gang med det.",office:"Åbn først et kontor i denne by.",taken:"Et andet selskab var hurtigere.",lead:"Det bestemmer kun det selskab, der fører i denne by.",full:"Der er ikke plads til mere af det her.",law:"Loven forbyder det.",place:"Det kan ikke stå her.",same:"Byen lever allerede sådan.",money:"Du kan ikke betale for det endnu."};
export const techOf=i=>W.TECHS[TECH[i][0]];
export const know=i=>`Først skal nogen kende dette: ${$D(W.TECHS[TECH[i][0]])}.`;
// the four crowns, and what they count
export const CROWN={homes:["Flest husstande","Den største del af alle Danmarks husstande."],safe:["Sikrest strøm","Flest værker til den mørkeste aften, målt på, hvad dine husstande har brug for."],cheap:["Laveste regninger","Dine husstande betaler den mindste del af deres indkomst."],clean:["Reneste luft","Dine husstande og værker udleder mindst CO₂ pr. person."]};
// the landmarks: name, and what it takes
export const MARK={rail:["Jernbanerne","Vær førende i 3 byer med tog."],light:["Det første lys","Byg det første kraftværk."],town:["Fem byer","Vær førende i 5 byer på én gang."],grid:["Elnettet","Hav 4 kabler mellem byer."],power:["En milliard kilowatttimer","Lav 1 TWh strøm på ét år."],warm:["Varme uden røg","Vær førende i 3 byer med varmepumper eller fjernvarme."],walls:["Tykke vægge","Vær førende i 3 byer med det andet trin af isolering."],wind:["De nye vindmøller","Hav 500 MW vindmøller på land efter 1950."],sea:["Ud på havet","Byg de første vindmøller på havet."],cars:["Stille gader","Vær førende i 3 byer med elbiler."],fuel:["Molekyler","Lav brændstof eller ammoniak af brint."],store:["Tilbage i jorden","Lagr 1 million ton CO₂ på ét år."],forest:["Den nye skov","Plant skov på 516 km²."],clean:["Ren strøm","Lav 2 TWh på ét år næsten uden CO₂."]};
// the plans of the council: name, and what it does for ten years
export const PLAN={fast:["Hurtige hold","Dine hold bruger en femtedel mindre tid."],crew:["Et hold mere","Du har ét hold mere."],cheap:["Bedre dele","Nye værker koster dig 15% mindre."],fuel:["Lange kontrakter","Dit brændsel koster 20% mindre."],loan:["En åben bank","Du må skylde dobbelt så meget, og du betaler ingen renter."],price:["Folkets pris","Husstandene kan bedre lide dig, som om din pris var et trin lavere."],school:["En skole for ingeniører","Dit bibliotek lærer på to tredjedele af tiden."],warm:["Hjælp til husstandene","Nye måder at varme, arbejde og rejse på koster dig det halve."],town:["Åbne døre","Kontorer og kampagner koster dig 60% mindre, og kontorer åbner dobbelt så hurtigt."],loyal:["Trofaste husstande","Kun halvt så mange af dine husstande tænker sig om igen."],build:["Byplanlæggere","Boliger, skoler og parker koster dig det halve og tager den halve tid."],trade:["Dygtige handelsfolk","Dine værker tjener 8% mere."],guard:["Nattevagt","Dine husstande sidder kun halvt så længe i mørke."]};
// the laws: what yes and no mean in this game
export const LAW={grid:["Alle husstande betaler for alle kabler: Et kabel koster den, der bygger det, 60% mindre, men giver en mindre afgift.","Den, der bygger et kabel, betaler det alene."],pool:["Lejet strøm koster det halve, og alle deler strømmanglen.","Hvert selskab tager sig af sine egne husstande."],atom:["Hvert selskab må bygge atomkraftværker.","Ingen må bygge atomkraftværker."],co2:["CO₂ forbliver gratis.","Et ton CO₂ koster 40 €.","Et ton CO₂ koster 80 €."],coal:["Ingen nye kulkraftværker, og de sidste lukker om ti år.","Kulkraftværkerne må fortsætte."],green:["Brændstof af brint sælges til omkring seks gange olieprisen.","Skibe og fly brænder olie som hidtil."]};
// what homes like or do not like about a company: key, words when it helps, words when it hurts
export const LIKE={price:["Lav pris","Høj pris"],near:["Værk i byen","Intet værk her"],made:["Boliger, skoler og parker",""],trust:["Tillid","Lille tillid"],dark:["","Mørke aftener"],clean:["Ren luft","Snavset luft"],woo:["Kampagne",""],deal:["Folkets pris",""],small:["Hjælp til de små",""],lag:["Byen klarer sig godt","Byen sakker bagud"]};
// the first steps, said by the foreman
export const TEACH={
  start:"Du fører i én by, og dine to hold venter. Tag en af mine idéer nedenfor, eller træk en brik hen på en by.",
  sent:"Holdet går selv derhen og går i gang. Send også det andet: Et hold, der venter, tjener ingenting.",
  town:"Husstandene vælger selskab hvert år. Tryk på en by for at se, hvem der fører i den, og hvorfor husstandene kan lide dig.",
  lib:"Dit bibliotek er åbent. Lær noget, før alle de andre gør det: Indtil da må kun du bygge det.",
  rival:"De andre bygger på det samme kort. En byggeplads, en skat eller et vartegn tilhører den, der kommer først. En by kan vindes over.",
  crowns:"Rådet mødes hvert tiende år. I 1890 giver det fire kongekroner: flest husstande, sikrest strøm, laveste regninger og reneste luft.",
  hot:"Termometeret viser, hvor varm verden ville blive, hvis alle levede som dette Danmark. Ved grænsen taber alle fire selskaber sammen."};
/* made by a program from /assets/js/game/four/say.js, sha256 34218501f6299b40 */
