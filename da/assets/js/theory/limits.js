// "How near to what nature allows": twenty machines of the game on one scale, from 1850 to 2050. A machine that gives work or heat: what it gives, divided by the most that nature allows.
// A machine that needs work: the least that nature asks for, divided by what it needs. The limits follow from gibbs.js; the machines are those of the game (assets/js/game/data.js), copied into assets/data/theory.json.
import {FORM,dG,dH,pump,lift,BETZ} from "../../../../assets/js/theory/gibbs.js";
export const WARM=55,COLD=7,AIR=4e-4;                                                    // rule of the page: water of 55 °C for the radiators, 7 °C outside; share of CO2 in the air, as in the technology book
export const M={NH3:17.031,CH3OH:32.042,CO2:44.009,N:14.007};                              // g/mol
const heat=f=>-dH(FORM[f]),work=f=>-dG(FORM[f]),kwh=(kJ,g)=>kJ/g/3.6;                      // kWh for each kg
export const SUN=.337;                                                                    // one layer, light of the sun, 25 °C: worked out in the laboratory of the game (e-sun.js, Shockley and Queisser 1961)
const fuel=f=>work(f)/heat(f),hot=pump(WARM,COLD);
// id, group, name, unit of the value, the limit in the same unit, "most" (more is better) or "least" (less is better), entry of the technology book, what the value says
export const GROUPS=["Ild til arbejde","Varme til boliger","Vind og lys","Strøm til bevægelse","Strøm til stoffer","Plasma"];
export const RACE=[
  ["steam",0,"Dampmaskine","%",fuel("coal"),"most","engine","af kullet bliver til arbejde"],
  ["coal",0,"Kulkraft","%",fuel("coal"),"most","station","af kullet bliver til strøm"],
  ["gas",0,"Gaskraft","%",fuel("gas"),"most","gas","af gassen bliver til strøm"],
  ["train",0,"Dieseltog","%",1,"most","motorcar","af brændstoffet når hjulene"],
  ["petrol",0,"Benzinbil","%",1,"most","motorcar","af brændstoffet når hjulene"],
  ["stove",1,"Kulovn","×",hot*fuel("coal"),"most","stove","enheder varme fra én enhed kul"],
  ["oilb",1,"Oliefyr","×",hot,"most","stove","enheder varme fra én enhed olie"],
  ["gasb",1,"Gasfyr","×",hot*fuel("gas"),"most","stove","enheder varme fra én enhed gas"],
  ["hp",1,"Varmepumpe","×",hot,"most","heatpump","enheder varme fra én enhed strøm"],
  ["wind",2,"Vindmølle","%",BETZ,"most","wind","af vinden, der passerer rotoren, bliver til strøm"],
  ["sun",2,"Solcelle","%",SUN,"most","sun","af lyset bliver til strøm"],
  ["ecar",3,"Elbil","%",1,"most","ecar","af strømmen når hjulene"],
  ["battery",3,"Batteri","%",1,"most","battery","af strømmen kommer ud igen"],
  ["electro",4,"Elektrolysør","kWh/kg",kwh(dG(FORM.water),2.016),"least","electrolyser","strøm for hvert kg brint"],
  ["ammonia",4,"Ammoniak","kWh/kg",kwh(dG(FORM.nh3),M.NH3),"least","ammonia","strøm for hvert kg ammoniak"],
  ["efuel",4,"Methanol","kWh/kg",kwh(dG(FORM.meoh),M.CH3OH),"least","methanol","strøm for hvert kg methanol"],
  ["dac",4,"CO₂ fra luften","kWh/t",lift(AIR)/M.CO2/3.6,"least","dac","strøm for hvert ton CO2"],
  ["pyro",5,"Methanplasma","kWh/kg",kwh(dG(FORM.ch4)/2,2.016),"least","pyro","strøm for hvert kg brint"],
  ["split",5,"CO₂-plasma","kWh/kg",kwh(dG(FORM.co2),28.010),"least","plasma","strøm for hvert kg CO"],
  ["arc",5,"Elektrisk lysbue","kWh/kg",kwh(dG(FORM.no),M.N),"least","arc","strøm for hvert kg kvælstof"],
].map(([id,g,name,unit,limit,way,book,say])=>({id,g,name,unit,limit,way,book,say}));
export const share=(m,v)=>m.way==="most"?v/m.limit:m.limit/v;

// ---------- "Work or heat?": the four reactions that power can drive, and how much of their energy must be work at a temperature. Beyond the temperature where the work is nothing, heat alone does it.
export const DRIVE=[["water","Vand","H₂O → H₂ + ½ O₂","steam",100,1200],["co2","CO₂","CO₂ → CO + ½ O₂","co2",25,3200],["ch4","Methan","CH₄ → C + 2 H₂","ch4",25,1200],["no","Kvælstof","½ N₂ + ½ O₂ → NO","no",25,3200]];
export const need=(f,c)=>{const T=c+273.15,h=dH(FORM[f],T),g=dG(FORM[f],T);return{heat:h-g,work:g,all:h}};   // kJ/mol at c °C
export const alone=f=>{if(dG(FORM[f],3500)>0)return null;let a=298.15,b=3500;for(let i=0;i<40;i++){const m=(a+b)/2;dG(FORM[f],m)>0?a=m:b=m}return a-273.15};
/* made by a program from /assets/js/theory/limits.js, sha256 60ec2531e3fec4be */
