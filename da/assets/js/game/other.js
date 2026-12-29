import{$D,$P,$Z}from"../i18n.js";// The letters in the other worlds (worlds.js). Most letters are the same in every world. Some would say things that do not happen there: they stand here, and a few others get one more sentence.
import {WID} from "./worlds.js";
// f(old text) gives the new text; a letter with a new question or new choices names them
const with0=(a,b)=>x=>x.replace(a,b),first=a=>x=>a+" "+x;
// the opening of letter 13 when nothing else has happened (story.js writes it; the worlds below ask for it by this name, not by its words)
export const SUNDAYS="Far har lukket tankstationen om søndagen, for gamle dages skyld.";
export const OTHER={
 [WID.cheap]:{
  12:{text:()=>"Jeg hedder Lone, og jeg er ti. Om søndagen kører hele landet ud til havet, og om aftenen kører det hjem igen. Far har to standere mere nu. Mor siger, at næsten al vores energi er olie langvejs fra, og at nogen en dag kunne lukke for hanen. Hun siger det ved hver aftensmad, og ingen har lukket for den endnu. Jeg er den eneste i vores gade, der cykler i skole. Jeg ringer med min klokke, så bilerne ved, at jeg er der.",
   open:()=>"Derhjemme er der varmt, og ingen spørger, hvad det koster.",ask:"Olien er billig. Ændrer vi noget alligevel?"},
  13:{open:(s,old)=>old===SUNDAYS?"Far har åbnet endnu en tankstation, og han planlægger en tredje.":old},
  15:{text:first("Olien er lige så billig, som den var, da jeg var barn.")},
  17:{text:first("Olien er billig, og folk spørger mig, hvad min flaske er god for.")}},
 [WID.dear]:{
  13:{open:(s,old)=>old===SUNDAYS?"Far åbner tankstationen tre dage om ugen. Mere er ikke hans tid værd.":old},
  14:{text:first("Olien er stadig lige så dyr, som da jeg var ti, og vi er holdt op med at vente på, at det ændrer sig.")},
  16:{text:with0("Seks ud af ti hektar i Danmark er marker som min.","Diesel er så dyr, at jeg tæller de meter, jeg pløjer.")}},
 [WID.fast]:{
  13:{text:first("Hvert år viser de os noget, der ikke kunne lade sig gøre året før.")},
  14:{text:()=>"De første vindmøller i havet blev bygget ud for Vindeby, da jeg var studerende. Nu har hvert skibsværft en tegning af dem på væggen. Vi sejlede ud med dette søkort for at lede efter det næste sted, og jeg var syg hele vejen. Mor kom med os, så gammel hun er. Hun tog sin regnestok op af lommen, holdt den op mod horisonten og lukkede det ene øje. Så sagde hun: jeg troede ikke, at jeg skulle se dette."},
  17:{text:()=>"Jeg er familiens kemiker. Flasken kommer fra det første anlæg, jeg byggede. Elektrolysører skiller vand med strøm fra vinden, brinten tager fat i CO₂, og det, der løber ud, er methanol. Da jeg begyndte, kom besøgende for at se det, som man tager ud for at se en komet. Nu kommer lastbilen efter det hver morgen, og ingen ser op. Marie oplyste et klasseværelse med vind og brint i 1895. Hun ville spørge, hvorfor vi behøvede så lang tid.",ask:"Der er mere grøn brint hvert år. Hvem får den først?"}},
 [WID.slow]:{
  14:{text:()=>"Vi vil sætte vindmøller i havet ud for Vindeby. Ingen i verden har gjort det. Vi sejlede ud med dette søkort for at måle bunden, og jeg var syg hele vejen. Mor kom med os, så gammel hun er. Hun tog sin regnestok op af lommen, holdt den op mod horisonten og lukkede det ene øje. Så sagde hun: ikke endnu. Pengene gik til noget andet den vinter. Jeg har lagt søkortet i kisten til den, der prøver igen.",
   ask:"Havet må vente. Hvad gør vi indtil da?",more:"walls straw"},
  17:{text:()=>"Jeg er familiens kemiker. Dette er den første flaske, vi har fyldt, og det tog os en hel vinter. En lille elektrolysør skiller vand med strøm fra vinden. Brinten tager fat i CO₂, og det, der drypper ud, er methanol. Museet har allerede spurgt efter flasken. Marie oplyste et klasseværelse med vind og brint i 1895. Vi behøvede hundrede og tredive år for at finde hendes lampe igen, og vi leder stadig efter kontakten.",
   ask:"De nye brændstoffer er ikke klar. Hvad gør vi, indtil de er det?",more:"glass slurry"}},
 [WID.alone]:{
  15:{text:x=>`${$D(x)} Intet kabel fører til en nabo, som vi kunne spørge.`}},
 [WID.nostore]:{
  18:{text:()=>"Denne sandsten kommer fra 1.⁠800 meter under Nordsøen. Den indeholdt engang olie, og den kunne indeholde vores røg. Folkene ved kysten sagde nej, og Folketinget fulgte dem. Jeg har holdt kernen i mine hænder. Man kan slet ikke se noget, og det var det, der skræmte dem. Min datter Alma er syv. Hun spørger, hvorfor vi laver noget, som ingen vil have i nærheden af sig. Hun slipper det ikke, og jeg har lovet hende et svar."}},
 [WID.calm]:{
  0:{text:with0("Åen drejer stenene, og i en tør sommer hviler den, og det gør jeg også.","Åen drejer stenene. Vejrmøllen ville også gøre det, men dens vinger står stille mange dage.")},
  4:{text:with0("Når vinden sover, brænder lampen stadig","Vinden sover ofte her. Lampen brænder stadig")},
  15:{text:x=>`${$D(x)} Der er mange stille nætter.`}},
 [WID.full]:{
  4:{text:with0("Jeg underviser på skolen i Askov.","Jeg underviser på skolen i Askov. Hvert år har den flere børn end stole.")},
  16:{text:with0("Seks ud af ti hektar i Danmark er marker som min.","Vi er lige så mange som hollænderne, og alle vil have jord.")}},
 [WID.learn]:{
  17:{text:first("Hvert solcellemodul, vi byggede, gjorde det næste billigere, så ingen venter længere.")}},
 [WID.limit]:{
  17:{text:first("Skibe med nye vinger venter i kø foran vores havn, og ingen kan bygge dem hurtigere.")}},
 [WID.enough]:{
  17:{text:first("Min bror har solgt sin bil. Han siger, at han har mere tid nu.")},
  19:{text:with0("for de besøgende.","for de besøgende, som kommer med tog og på cykel.")}},
 [WID.amoc]:{
  18:{text:with0("Min datter Alma er syv.","Min datter Alma er syv. Hun har lært at stå på skøjter på havet.")},
  19:{text:with0("drejer åen stadig stenene for de besøgende.","drejer åen stenene for de besøgende, hvis den ikke er frosset til.")}}
};
/* made by a program from /assets/js/game/other.js, sha256 b268a39f95fbec42 */
