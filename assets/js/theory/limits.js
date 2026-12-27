// "How near to what nature allows": twenty machines of the game on one scale, from 1850 to 2050. A machine that gives work or heat: what it gives, divided by the most that nature allows.
// A machine that needs work: the least that nature asks for, divided by what it needs. The limits follow from gibbs.js; the machines are those of the game (assets/js/game/data.js), copied into assets/data/theory.json.
import {FORM,dG,dH,pump,lift,BETZ} from "./gibbs.js";
export const WARM=55,COLD=7,AIR=4e-4;                                                    // rule of the page: water of 55 °C for the radiators, 7 °C outside; share of CO2 in the air, as in the technology book
export const M={NH3:17.031,CH3OH:32.042,CO2:44.009,N:14.007};                              // g/mol
const heat=f=>-dH(FORM[f]),work=f=>-dG(FORM[f]),kwh=(kJ,g)=>kJ/g/3.6;                      // kWh for each kg
export const SUN=.337;                                                                    // one layer, light of the sun, 25 °C: worked out in the laboratory of the game (e-sun.js, Shockley and Queisser 1961)
const fuel=f=>work(f)/heat(f),hot=pump(WARM,COLD);
// id, group, name, unit of the value, the limit in the same unit, "most" (more is better) or "least" (less is better), entry of the technology book, what the value says
export const GROUPS=["Fire into work","Heat for homes","Wind and light","Power into motion","Power into substances","Plasma"];
export const RACE=[
  ["steam",0,"Steam engine","%",fuel("coal"),"most","engine","of the coal becomes work"],
  ["coal",0,"Coal power","%",fuel("coal"),"most","station","of the coal becomes power"],
  ["gas",0,"Gas power","%",fuel("gas"),"most","gas","of the gas becomes power"],
  ["train",0,"Diesel train","%",1,"most","motorcar","of the fuel reaches the wheels"],
  ["petrol",0,"Petrol car","%",1,"most","motorcar","of the fuel reaches the wheels"],
  ["stove",1,"Coal stove","×",hot*fuel("coal"),"most","stove","units of heat from one unit of coal"],
  ["oilb",1,"Oil boiler","×",hot,"most","stove","units of heat from one unit of oil"],
  ["gasb",1,"Gas boiler","×",hot*fuel("gas"),"most","stove","units of heat from one unit of gas"],
  ["hp",1,"Heat pump","×",hot,"most","heatpump","units of heat from one unit of power"],
  ["wind",2,"Wind turbine","%",BETZ,"most","wind","of the wind that passes the rotor becomes power"],
  ["sun",2,"Solar cell","%",SUN,"most","sun","of the light becomes power"],
  ["ecar",3,"Electric car","%",1,"most","ecar","of the power reaches the wheels"],
  ["battery",3,"Battery","%",1,"most","battery","of the power comes out again"],
  ["electro",4,"Electrolyser","kWh/kg",kwh(dG(FORM.water),2.016),"least","electrolyser","of power for each kg of hydrogen"],
  ["ammonia",4,"Ammonia","kWh/kg",kwh(dG(FORM.nh3),M.NH3),"least","ammonia","of power for each kg of ammonia"],
  ["efuel",4,"Methanol","kWh/kg",kwh(dG(FORM.meoh),M.CH3OH),"least","methanol","of power for each kg of methanol"],
  ["dac",4,"CO₂ from the air","kWh/t",lift(AIR)/M.CO2/3.6,"least","dac","of power for each tonne of CO2"],
  ["pyro",5,"Methane plasma","kWh/kg",kwh(dG(FORM.ch4)/2,2.016),"least","pyro","of power for each kg of hydrogen"],
  ["split",5,"CO₂ plasma","kWh/kg",kwh(dG(FORM.co2),28.010),"least","plasma","of power for each kg of CO"],
  ["arc",5,"Electric arc","kWh/kg",kwh(dG(FORM.no),M.N),"least","arc","of power for each kg of nitrogen"],
].map(([id,g,name,unit,limit,way,book,say])=>({id,g,name,unit,limit,way,book,say}));
export const share=(m,v)=>m.way==="most"?v/m.limit:m.limit/v;

// ---------- "Work or heat?": the four reactions that power can drive, and how much of their energy must be work at a temperature. Beyond the temperature where the work is nothing, heat alone does it.
export const DRIVE=[["water","Water","H₂O → H₂ + ½ O₂","steam",100,1200],["co2","CO₂","CO₂ → CO + ½ O₂","co2",25,3200],["ch4","Methane","CH₄ → C + 2 H₂","ch4",25,1200],["no","Nitrogen","½ N₂ + ½ O₂ → NO","no",25,3200]];
export const need=(f,c)=>{const T=c+273.15,h=dH(FORM[f],T),g=dG(FORM[f],T);return{heat:h-g,work:g,all:h}};   // kJ/mol at c °C
export const alone=f=>{if(dG(FORM[f],3500)>0)return null;let a=298.15,b=3500;for(let i=0;i<40;i++){const m=(a+b)/2;dG(FORM[f],m)>0?a=m:b=m}return a-273.15};
