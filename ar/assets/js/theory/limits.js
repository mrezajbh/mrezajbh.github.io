// "How near to what nature allows": twenty machines of the game on one scale, from 1850 to 2050. A machine that gives work or heat: what it gives, divided by the most that nature allows.
// A machine that needs work: the least that nature asks for, divided by what it needs. The limits follow from gibbs.js; the machines are those of the game (assets/js/game/data.js), copied into assets/data/theory.json.
import {FORM,dG,dH,pump,lift,BETZ} from "../../../../assets/js/theory/gibbs.js";
export const WARM=55,COLD=7,AIR=4e-4;                                                    // rule of the page: water of 55 °C for the radiators, 7 °C outside; share of CO2 in the air, as in the technology book
export const M={NH3:17.031,CH3OH:32.042,CO2:44.009,N:14.007};                              // g/mol
const heat=f=>-dH(FORM[f]),work=f=>-dG(FORM[f]),kwh=(kJ,g)=>kJ/g/3.6;                      // kWh for each kg
export const SUN=.337;                                                                    // one layer, light of the sun, 25 °C: worked out in the laboratory of the game (e-sun.js, Shockley and Queisser 1961)
const fuel=f=>work(f)/heat(f),hot=pump(WARM,COLD);
// id, group, name, unit of the value, the limit in the same unit, "most" (more is better) or "least" (less is better), entry of the technology book, what the value says
export const GROUPS=["النار إلى شغل","حرارة للمنازل","الرياح والضوء","الكهرباء إلى حركة","الكهرباء إلى مواد","البلازما"];
export const RACE=[
  ["steam",0,"المحرك البخاري","%",fuel("coal"),"most","engine","من الفحم يصير شغلًا"],
  ["coal",0,"كهرباء الفحم","%",fuel("coal"),"most","station","من الفحم يصير كهرباء"],
  ["gas",0,"كهرباء الغاز","%",fuel("gas"),"most","gas","من الغاز يصير كهرباء"],
  ["train",0,"قطار الديزل","%",1,"most","motorcar","من الوقود يصل إلى العجلات"],
  ["petrol",0,"سيارة البنزين","%",1,"most","motorcar","من الوقود يصل إلى العجلات"],
  ["stove",1,"موقد الفحم","×",hot*fuel("coal"),"most","stove","وحدات حرارة من وحدة واحدة من الفحم"],
  ["oilb",1,"غلاية النفط","×",hot,"most","stove","وحدات حرارة من وحدة واحدة من النفط"],
  ["gasb",1,"غلاية الغاز","×",hot*fuel("gas"),"most","stove","وحدات حرارة من وحدة واحدة من الغاز"],
  ["hp",1,"المضخة الحرارية","×",hot,"most","heatpump","وحدات حرارة من وحدة واحدة من الكهرباء"],
  ["wind",2,"توربين الرياح","%",BETZ,"most","wind","من الرياح التي تمر بالدوّار يصير كهرباء"],
  ["sun",2,"الخلية الشمسية","%",SUN,"most","sun","من الضوء يصير كهرباء"],
  ["ecar",3,"السيارة الكهربائية","%",1,"most","ecar","من الكهرباء يصل إلى العجلات"],
  ["battery",3,"البطارية","%",1,"most","battery","من الكهرباء يخرج من جديد"],
  ["electro",4,"المحلّل الكهربائي","kWh/kg",kwh(dG(FORM.water),2.016),"least","electrolyser","من الكهرباء لكل kg من الهيدروجين"],
  ["ammonia",4,"الأمونيا","kWh/kg",kwh(dG(FORM.nh3),M.NH3),"least","ammonia","من الكهرباء لكل kg من الأمونيا"],
  ["efuel",4,"الميثانول","kWh/kg",kwh(dG(FORM.meoh),M.CH3OH),"least","methanol","من الكهرباء لكل kg من الميثانول"],
  ["dac",4,"CO₂ من الهواء","kWh/t",lift(AIR)/M.CO2/3.6,"least","dac","من الكهرباء لكل طن من CO2"],
  ["pyro",5,"بلازما الميثان","kWh/kg",kwh(dG(FORM.ch4)/2,2.016),"least","pyro","من الكهرباء لكل kg من الهيدروجين"],
  ["split",5,"بلازما CO₂","kWh/kg",kwh(dG(FORM.co2),28.010),"least","plasma","من الكهرباء لكل kg من CO"],
  ["arc",5,"القوس الكهربائي","kWh/kg",kwh(dG(FORM.no),M.N),"least","arc","من الكهرباء لكل kg من النيتروجين"],
].map(([id,g,name,unit,limit,way,book,say])=>({id,g,name,unit,limit,way,book,say}));
export const share=(m,v)=>m.way==="most"?v/m.limit:m.limit/v;

// ---------- "Work or heat?": the four reactions that power can drive, and how much of their energy must be work at a temperature. Beyond the temperature where the work is nothing, heat alone does it.
export const DRIVE=[["water","الماء","H₂O → H₂ + ½ O₂","steam",100,1200],["co2","CO₂","⁦CO₂ → CO + ½ O₂⁩","co2",25,3200],["ch4","الميثان","⁦CH₄ → C + 2 H₂⁩","ch4",25,1200],["no","النيتروجين","½ N₂ + ½ O₂ → NO","no",25,3200]];
export const need=(f,c)=>{const T=c+273.15,h=dH(FORM[f],T),g=dG(FORM[f],T);return{heat:h-g,work:g,all:h}};   // kJ/mol at c °C
export const alone=f=>{if(dG(FORM[f],3500)>0)return null;let a=298.15,b=3500;for(let i=0;i<40;i++){const m=(a+b)/2;dG(FORM[f],m)>0?a=m:b=m}return a-273.15};
/* made by a program from /assets/js/theory/limits.js, sha256 60ec2531e3fec4be */
