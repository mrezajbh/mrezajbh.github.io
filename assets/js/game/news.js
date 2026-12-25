// What really happened, one or two lines for each decade, each with its source, and what the wars and oil crises change in the rules.
import {G} from "./data.js";
import * as E from "./engine.js";
import {WID} from "./worlds.js";
const wind="https://core.ac.uk/download/428294211.pdf",lab="https://videnskab.dk/forskerzonen/teknologi-innovation/vindmoellens-historie-saadan-taemmede-danskerne-vindens-energi",park="https://www.wind-energy-the-facts.org/index-44.html";
export const NEWS={
 0:[["1853: the first gasworks of Denmark opens in Odense.","https://lex.dk/gasv%C3%A6rk"]],
 1:[["1866: the Danish Heath Society is founded to make the heath of Jutland fertile. Hundreds of plantations follow.","https://lex.dk/Hedeselskabet"]],
 2:[["1868 to 1874: Denmark builds a port in Esbjerg, its new gate to the North Sea.","https://portesbjerg.dk/en/about-us/history"]],
 3:[["1882: the first cooperative dairy starts in Hjedding near Varde. In 1903 there are 1,046.","https://lex.dk/andelsbev%C3%A6gelse"]],
 4:[["1895: the school in Askov is lit with hydrogen and oxygen, made with the wind power of Poul la Cour.",lab]],
 5:[["1903: the first plant for heat and power burns waste in Frederiksberg. A new hospital gets the heat.","https://vbn.aau.dk/files/465422397/CHP_DK_HIST_IEEE._FINAL._Accepted_vers._w._illustrations.pdf"],["1904 to 1908: 95 power stations are built in the countryside, 32 of them with a wind turbine.",lab]],
 6:[["1918: 120 power stations with wind turbines give 3% of the electricity of Denmark.",wind]],
 7:[["1921: a wind turbine of 40 kW near Copenhagen feeds the public grid.","https://wind-works.org/denmarks-agricco-historys-first-interconnected-wind-turbine/"]],
 8:[["1934: the first electric S-trains run in Copenhagen.","https://lex.dk/S-banen"]],
 9:[["1944: peat and brown coal give 44% of the fuel of Denmark, before the war it was about 2.5%.","https://lex.dk/brunkul"]],
 10:[["1957: the Gedser wind turbine starts with 200 kW. It runs for about ten years without major repairs.",lab]],
 11:[["1965: oil heats 47% of the homes, district heating 19%.","https://dst.dk/pubfile/19592/c2folk1970"]],
 12:[["1973: the oil crisis meets a country that takes more than 90% of its energy from imported oil.","https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2013/GWEC/GWEC_Denmark.pdf"]],
 13:[["1985: the parliament decides that Denmark plans without nuclear power.","https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2013/GWEC/GWEC_Denmark.pdf"]],
 14:[["1991: the wind farm Vindeby starts at sea, with 4.95 MW.",park]],
 15:[["2000 to 2002: the Skjern River gets its bends and wet meadows back.","https://vbn.aau.dk/ws/files/145630831/10_years_after_the_largest_river_restoration_project_in_Northern_Europe.pdf"],["2002: the wind farm Horns Rev starts in the North Sea, with 160 MW.",park]],
 16:[["December 2013: wind power covers more than half of the electricity of a month for the first time.",lab]],
 17:[["2025: the e-methanol plant in Kassø opens, with electrolysers of 52 MW.","https://europeanenergy.com/kasso/"]],
 18:[["The goal by law: 70% less greenhouse gas in 2030 than in 1990, and no more out than in by 2050.","https://climate-laws.org/geographies/denmark/laws/the-climate-act"]]};
const WAR={
 6:`World War I: ships bring at most ${G.war[6].toFixed(2)} times the fuel of the decade before. Wood and peat fill the gap.`,
 9:`World War II: ships bring at most ${Math.round(G.war[9]*100)}% of the fuel of the decade before. Wood, straw, peat and brown coal fill the gap.`},OIL={12:"Oil crisis",13:"Second oil crisis"};
export function war(t){
  if(WAR[t])return WAR[t];if(t<12||t>=E.N)return"";const f=G.price.oil[t]/G.price.oil[11],n=OIL[t]||(E.world()===WID.dear?"The oil crisis goes on":"");
  return n&&f>1.5?`${n}: oil costs ${f.toFixed(1)} times as much as in the 1960s.`:"";
}
