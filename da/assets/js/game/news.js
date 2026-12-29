import{$D,$P,$Z}from"../i18n.js";// What really happened, one or two lines for each decade, each with its source, and what the wars and oil crises change in the rules.
import {G} from "./data.js";
import * as E from "./engine.js";
import {WID} from "./worlds.js";
const wind="https://core.ac.uk/download/428294211.pdf",lab="https://videnskab.dk/forskerzonen/teknologi-innovation/vindmoellens-historie-saadan-taemmede-danskerne-vindens-energi",park="https://www.wind-energy-the-facts.org/index-44.html";
export const NEWS={
 0:[["1853: Danmarks første gasværk åbner i Odense.","https://lex.dk/gasv%C3%A6rk"]],
 1:[["1866: Det danske Hedeselskab grundlægges for at gøre Jyllands hede frugtbar. Hundredvis af plantager følger.","https://lex.dk/Hedeselskabet"]],
 2:[["1868 til 1874: Danmark bygger en havn i Esbjerg, sin nye port mod Nordsøen.","https://portesbjerg.dk/en/about-us/history"]],
 3:[["1882: det første andelsmejeri starter i Hjedding ved Varde. I 1903 er der 1.⁠046.","https://lex.dk/andelsbev%C3%A6gelse"]],
 4:[["1895: skolen i Askov oplyses med brint og ilt, lavet med Poul la Cours vindkraft.",lab]],
 5:[["1903: det første anlæg til varme og strøm brænder affald på Frederiksberg. Et nyt hospital får varmen.","https://vbn.aau.dk/files/465422397/CHP_DK_HIST_IEEE._FINAL._Accepted_vers._w._illustrations.pdf"],["1904 til 1908: 95 kraftværker bygges på landet, 32 af dem med en vindmølle.",lab]],
 6:[["1918: 120 kraftværker med vindmøller giver 3% af Danmarks elektricitet.",wind]],
 7:[["1921: en vindmølle på 40 kW nær København forsyner det offentlige elnet.","https://wind-works.org/denmarks-agricco-historys-first-interconnected-wind-turbine/"]],
 8:[["1934: de første elektriske S-tog kører i København.","https://lex.dk/S-banen"]],
 9:[["1944: tørv og brunkul giver 44% af Danmarks brændsel, før krigen var det omkring 2,5%.","https://lex.dk/brunkul"]],
 10:[["1957: Gedsermøllen starter med 200 kW. Den kører i omkring ti år uden større reparationer.",lab]],
 11:[["1965: olie opvarmer 47% af boligerne, fjernvarme 19%.","https://dst.dk/pubfile/19592/c2folk1970"]],
 12:[["1973: oliekrisen rammer et land, der får mere end 90% af sin energi fra importeret olie.","https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2013/GWEC/GWEC_Denmark.pdf"]],
 13:[["1985: Folketinget beslutter, at Danmark planlægger uden kernekraft.","https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2013/GWEC/GWEC_Denmark.pdf"]],
 14:[["1991: vindmølleparken Vindeby starter på havet, med 4,95 MW.",park]],
 15:[["2000 til 2002: Skjern Å får sine slyngninger og våde enge tilbage.","https://vbn.aau.dk/ws/files/145630831/10_years_after_the_largest_river_restoration_project_in_Northern_Europe.pdf"],["2002: vindmølleparken Horns Rev starter i Nordsøen, med 160 MW.",park]],
 16:[["december 2013: vindkraft dækker for første gang mere end halvdelen af en måneds elektricitet.",lab]],
 17:[["2025: e-methanolanlægget i Kassø åbner, med elektrolysører på 52 MW.","https://europeanenergy.com/kasso/"]],
 18:[["Målet ifølge loven: 70% mindre drivhusgas i 2030 end i 1990, og ikke mere ud end ind senest i 2050.","https://climate-laws.org/geographies/denmark/laws/the-climate-act"]]};
const WAR={
 6:`Første Verdenskrig: skibe bringer højst ${$D(G.war[6].toFixed(2))} gange brændslet fra årtiet før. Træ og tørv udfylder hullet.`,
 9:`Anden Verdenskrig: skibe bringer højst ${$D(Math.round(G.war[9]*100))}% af brændslet fra årtiet før. Træ, halm, tørv og brunkul udfylder hullet.`},OIL={12:"Oliekrise",13:"Anden oliekrise"};
export function war(t){
  if(WAR[t])return WAR[t];if(t<12||t>=E.N)return"";const f=G.price.oil[t]/G.price.oil[11],n=OIL[t]||(E.world()===WID.dear?"Oliekrisen fortsætter":"");
  return n&&f>1.5?`${$D(n)}: olie koster ${$D(f.toFixed(1))} gange så meget som i 1960'erne.`:"";
}
/* made by a program from /assets/js/game/news.js, sha256 536cf01a67e76535 */
