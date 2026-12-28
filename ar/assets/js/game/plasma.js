// Plasma: three plants in which electricity does the work of a fire. An arc or a flame of ionised gas breaks the molecules.
//   arc    air to nitrogen fertiliser, as in Norway from 1905
//   pyro   methane to hydrogen and solid carbon
//   split  CO2 to CO, for the fuel plants
// PAPER holds the numbers as the papers print them; below they are turned into the units of data.js and join its tables. The rules that use them stand in engine.js.
import {G} from "./data.js";
const N=20,YEAR=t=>1850+10*t,H=8760;
// euros of 2025 for a dollar or a euro of that year: exchange rate and Danish price level of the Global Macro Database, like all other prices of the game
export const MONEY={usd2023:.9529,eur2019:1.1809,eur2020:1.1484};
const LHV={co:10.103,h2:119.96,ch4:50.01},MOL={n:14.007,c:12.011,co2:44.009,ch4:16.043};                                    // MJ/kg; g/mol
export const PAPER={
 // Rouwenhorst, Jardali, Bogaerts and Lefferts 2021, Energy Environ. Sci. 14, 2520 (doi 10.1039/d0ee03763j): energy for a mole of nitrogen in the furnaces of Birkeland and Eyde (MJ), the price of a plasma
 // generator (euros per watt), the part of the investment that went into the absorption towers (a report of 1922), and all other costs of a year as a part of the investment.
 // Tsonev and others 2023, ACS Sustain. Chem. Eng. 11, 1888: 1.8 MJ/mol, the best arc of today. need: where the paper sees plasma level with ammonia; cheap: the price that it expects of large generators
 arc:{old:[3.1,2.4],best:1.8,generator:.9,towers:.4,yearly:.02,need:.7,cheap:.05,norway:{mw:238.6,kt:38}},
 // McNaul and others 2026, "H2 Production via Plasma Pyrolysis of Natural Gas", US National Energy Technology Laboratory: kg an hour of gas, hydrogen, all solid carbon and the carbon of the gas; MJ/kg; MW of
 // power for the whole plant; million dollars of 2023 for the plant with all costs before the start; million dollars a year for people, upkeep, electrodes, water and chemicals; hours a year; years
 pyro:{gas:39707,lhv:47.201,h2:7800,solid:27605+459,carbon:28680,power:214,plant:731.18,yearly:20.62+6.73+1.16+1.12+.48,hours:7446,life:30},
 // Detz and van der Zwaan 2022, microwave plasma: euros of 2019 for a kW of CO (each doubling of what is built costs 15% less), GJ of power for a tonne of CO with cooling, pumps and cleaning; O&M; years
 split:{year:[2019,2030,2050],plant:[7600,4000,990],power:[41,34,20],yearly:.05,life:25},
 // The claim of the 1980s that nobody could repeat: 90% of the power of the plasma in the CO (reported in van Rooij and others 2015, Faraday Discussions 183, 233).
 // Cleaning the CO takes 0.724 kWh/kg (Osorio-Tejada and others 2024, Energy Environ. Sci. 17, 5833)
 record:{plasma:.9,clean:.724}
};
// Straight lines between the years of a sheet, read in the middle of a decade
const line=(x,y)=>Array.from({length:N},(_,t)=>{const m=Math.min(x[x.length-1],Math.max(x[0],YEAR(t)+5));let i=1;while(i<x.length-1&&x[i]<m)i++;return y[i-1]+(y[i]-y[i-1])*(m-x[i-1])/(x[i]-x[i-1])}),all=v=>Array(N).fill(v);
export const perN=mj=>mj/MOL.n/3.6*1e3;                                                                                    // kWh for a kilogram of nitrogen, from MJ for a mole
const a=PAPER.arc,p=PAPER.pyro,s=PAPER.split,gw=p.gas*p.lhv/3600;                                                           // gw: the gas that the plant of the paper takes, MW
// Rule: the price of a plant with an arc is that of its generator, divided by the part of the investment that did not go into the towers
export const towers=a.generator*1e3*a.towers/(1-a.towers)*MONEY.eur2020,coPower=line(s.year,s.power),coPlant=line(s.year,s.plant).map(x=>x*MONEY.eur2019);
export const plants={
 // GW of power at every hour of the year; kwh: for a kilogram of nitrogen
 arc:{cap:all(a.generator*1e3/(1-a.towers)*MONEY.eur2020),life:3,om:10*a.yearly,flh:H,kwh:Array.from({length:N},(_,t)=>perN(YEAR(t)<1920?a.old[0]:YEAR(t)<2020?a.old[1]:a.best))},
 // GW of methane. For each TWh of methane: h2 and el in TWh, solid in million tonnes of CO2 that the carbon would have become (pure methane, with the part of the carbon that the plant of the paper keeps solid)
 pyro:{cap:all(p.plant*MONEY.usd2023/gw*1e3),life:p.life/10,om:10*p.yearly/p.plant,flh:p.hours,h2:p.h2*LHV.h2/3600/gw,el:p.power/gw,solid:3.6/LHV.ch4*MOL.c/MOL.ch4*p.solid/p.carbon*MOL.co2/MOL.c},
 // GW of power, taken when there is too much of it, like electrolysers. eff: the part of the power that is in the CO; for each TWh of fuel: co and h2, both in TWh
 split:{cap:coPlant.map((x,t)=>x*LHV.co/coPower[t]),life:s.life/10,om:10*s.yearly,eff:coPower.map(x=>LHV.co/x)}
};
// Fuel from CO: CO + 2 H2 -> CH3OH instead of CO2 + 3 H2 -> CH3OH + H2O. So a third of the hydrogen is saved, and all of the carbon of the CO2 comes as CO
const fuel=G.plant.efuel;plants.split.h2=fuel.h2*2/3;plants.split.co=fuel.co2/MOL.co2*(12.011+15.999)*LHV.co/3.6;
Object.assign(G.plant,plants);
// How large one unit is in each town, GW: works with an arc grow with the grid, a tenth before the 1930s and a half until the 1960s
const UNIT=[.02,.01,.01,.01,.02,.01,.01,.01,.02,.01,.01,.02,.002];
Object.assign(G.unit,{arc:UNIT.map(x=>Array.from({length:N},(_,t)=>t<8?x/10:t<11?x/2:x)),pyro:[.02,.01,.01,.01,.02,.01,.01,.02,.01,.01,.02,.01,.002].map(x=>[x]),split:[.1,.02,.05,.05,.1,.05,.05,.05,.1,.05,.05,.5,.005].map(x=>[x])});
export const PLASMA=["arc","pyro","split"];
/* made by a program from /assets/js/game/plasma.js, sha256 7ca97786a39267bb */
