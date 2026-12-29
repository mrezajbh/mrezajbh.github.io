// The texts of the laboratory. Facts have their source in the list below them; each source was opened before it was named here. Everything that is computed comes from physics.js and bench.js.
import * as P from "./physics.js";
import {ROUNDS,WEEKBEST,HABER,made} from "./bench.js";
import {MORE} from "./words2.js";
import {listing} from "../join.js";
const f=(x,n=1)=>x.toFixed(n),pc=(x,n=0)=>(100*x).toFixed(n),sub=(a,b)=>`<i>${a}</i><sub>${b}</sub>`;
export const WORDS={...MORE,
wheel:{
  name:"The water wheel",ask:"Catch as much power from the stream as you can.",note:"Write it down",
  law:S=>{const l=S.last||{F:0,u:0,P:0,share:0};return[`<i>P</i> = <i>F</i> · <i>u</i> = ${f(l.F)} N × ${f(l.u,2)} m/s = <b>${f(l.P)} W</b>`,`The stream has <i>ṁ</i> · <i>g</i> · <i>H</i> = ${f(P.WHEEL.m,2)} kg/s × 9.81 m/s² × ${f(P.WHEEL.H,2)} m = ${f(P.wheel(0,1).all)} W. You caught ${pc(l.share)}%.`]},
  why:"Water that pushes a board gives half of its power at best, when the board runs half as fast as the water. Water that sinks slowly in the buckets can give all of it. Jean-Charles Borda showed this in 1770.",
  real:"In 1759 John Smeaton told the Royal Society in London what he had measured with a model of this size: a wheel of 24 inches under a descent of 30 inches. Water from below gave him about 3 of 10 parts of its power, water from above about two thirds.",
  mind:"Nothing rubs and nothing leaks on your bench, so you are above him. How heavy the wheels are is a choice of the game.",
  src:[["Smeaton 1759, Philosophical Transactions 51, 100","https://doi.org/10.1098/rstl.1759.0019"],["Capecchi 2013, Advances in Historical Studies 2, 131 (Borda and the wheels)","https://www.scirp.net/html/37199.html"]]},
steam:{
  name:"The steam engine",ask:"The mill needs 60 kilowatts. Do it with as little steam as you can.",note:"Write it down",
  law:S=>{const l=S.last||S.e;return[`<i>W</i> = ∮ <i>p</i> d<i>V</i> = ${f(l.work,1)} kJ a stroke, from ${f(l.heat,0)} kJ of heat: <b>${pc(l.share,1)}%</b>`,`Between these two temperatures no engine at all can do better than 1 − <i>T</i><sub>cold</sub>/<i>T</i><sub>hot</sub> = ${pc(l.carnot)}% (Carnot).`]},
  why:"Steam that is shut in goes on pushing while it expands. With an early valve, a high pressure and a cold condenser, more of its heat becomes work, and less leaves with the puff.",
  real:"Newcomen’s engine of 1712 turned about 0.5% of the heat of its coal into work, Watt’s engines 2 to 3%, the best steam engines of the early 20th century up to 25%. The first steam engine of Denmark was set up at the navy yard in Copenhagen in 1788 to 1790. In 1801 it was given up.",
  mind:"No friction, no heat lost in the walls, no losses in the boiler: a real engine stayed well below. The size of the cylinder (40 cm wide, 80 cm of stroke) is a choice of the game.",
  src:[["Steam: IAPWS-IF97, the formulation for industry","https://pypi.org/project/iapws/"],["Smil, efficiencies of engines from 1700 to 2000","https://visualizingenergy.org/maximum-efficiencies-of-engines-and-turbines-1700-2000"],["Lex, Dampmaskine","https://lex.dk/dampmaskine"]]},
grid:{
  name:"Fifty beats a second",ask:"Keep the needle between 49 and 51 while the city lives its evening.",go:["Start round one","Start round two","Start round three"],again:"Once more",
  law:()=>[`<span class="la-fr"><u>2<i>H</i></u><u><i>f</i><sub>0</sub></u></span> · <span class="la-fr"><u>d<i>f</i></u><u>d<i>t</i></u></span> = power made − power used`,`If a tenth of the power is missing, the needle falls by ${listing(ROUNDS.map(r=>`${f(50*.1/(2*r.H))} Hz`))} in the first second, in round one, two and three.`],
  why:`The turning machines are a store: they feed the city from their swing until more steam arrives. Thermal power stations can do that for 4 to 5 seconds, water power for 2 to 4. Wind and sun alone have no such swing, so forecasts and fast batteries do the work.`,
  real:"On 23 September 2003, at 12:37, a fault in a substation in Horred in Sweden pulled the grid down. In eastern Denmark about 2.4 million people were without power, some of them for up to seven hours. In the European Union the swing of the machines fell by nearly 20% from 1996 to 2016.",
  mind:"One machine for one city. The steam follows your lever after a third of a second, faster than in a real power station. When the load changes, and by how much, is a choice of the game.",
  src:[["Fernández-Guillamón et al. 2019, Renewable and Sustainable Energy Reviews 115, 109369","https://arxiv.org/pdf/2004.02951"],["ENTSO-E 2014, automatic load shedding","https://eepublicdownloads.entsoe.eu/clean-documents/Network%20codes%20documents/NC%20ER/141215_Technical_background_for_LFDD.pdf"],["Elkraft System, report on the blackout of 23 September 2003","https://ens.dk/media/483/download"]]},
rotor:{
  name:"The wind tunnel",ask:"Find the shape and speed that catch most of the wind. You have twelve measurements.",note:"Measure",
  law:S=>{const c=S.last?S.last.c:0,A=.5*1.225*Math.PI/4*284**2*1000/1e6;return[`<i>P</i> = ½ <i>ρ</i> <i>A</i> <i>v</i>³ · ${sub("C","P")}, and your best ${sub("C","P")} is <b>${f(c,3)}</b>`,`A rotor of 284 m in a wind of 10 m/s: ${f(A)} MW × ${f(c,3)} = ${f(A*c)} MW. More than 16/27 = 0.593 is not possible for any rotor (Betz).`]},
  why:"A slow rotor lets the wind slip through, a fast one stands in its way like a wall. In between lies a hill, and its top moves with the turn of the blades.",
  real:"Poul la Cour measured this in Askov from 1896 to 1900, in two wind tunnels. He drew the power over the speed and the angle, and the picture was called the mussel diagram. His ideal mill had four sails, with the tip at 2.4 times the speed of the wind.",
  mind:"The map belongs to a rotor of today: the 22 MW reference turbine that the Technical University of Denmark designed with others in 2024. It was computed with the theory of blade elements and momentum from its published blade.",
  src:[["Zahle et al. 2024, the IEA 22 MW reference turbine","https://doi.org/10.11581/DTU.00000317"],["Gaertner et al. 2020, the IEA 15 MW reference turbine (check of the program)","https://www.nrel.gov/docs/fy20osti/75698.pdf"],["Poul la Cour Museum, how the number of blades fell","https://www.poullacour.dk/wp-content/uploads/2019/06/The_story_about_reduction_in_the_number_of_blades_v2012.pdf"]]},
cells:{
  name:"Hydrogen from the wind",ask:"Take ten stacks through a real week of wind and make as much hydrogen as you can.",go:["Start the week"],again:"The week again",
  law:S=>{const e=S.kwh&&S.kg?S.kwh/S.kg:0;return[`energy for a kilogram = ${f(P.KWH_V)} kWh/V · <i>U</i> / <i>η</i><sub>F</sub>${e?` = <b>${f(e)} kWh</b> in your week`:""}`,`You made ${f((S.kg||0)/1000)} t. The best way through this week makes ${f(WEEKBEST.kg/1000)} t. It was computed with dynamic programming, and it knows the whole week.`]},
  why:"With a small current the voltage of a cell is low, so a kilogram costs less power. But a little hydrogen always creeps through to the oxygen side, and at low load there is too little oxygen to thin it. At 2% the plant must stop.",
  real:"In 1895 Poul la Cour made hydrogen in Askov with the power of a windmill and lit the lamps of the school with it. In March 2025 a plant in Kassø in southern Jutland made its first e-methanol, with electrolysers of 52 MW.",
  mind:"The wind is that of western Denmark on land, seven days from 10 April 2025. A stack here is alkaline, does not run below 20% of its load, and needs an hour and a half when it starts cold. The review names one to two hours, and five to ten minutes for the other common kind, PEM.",
  src:[["Cantisani, Dovits and Jørgensen 2024 (voltage and current of the cell)","https://arxiv.org/pdf/2311.09882"],["Brauns and Turek 2020, Processes 8, 248 (purity of the gas)","https://www.mdpi.com/2227-9717/8/2/248"],["Sayed-Ahmed et al. 2024, Renewable and Sustainable Energy Reviews 189, 113883 (start and least load)","https://doi.org/10.1016/j.rser.2023.113883"],["Energinet, Energi Data Service (wind)","https://www.energidataservice.dk/tso-electricity/productionconsumptionsettlement"],["European Energy, Kassø","https://europeanenergy.com/kasso/"],["Videnskab.dk (la Cour)","https://videnskab.dk/forskerzonen/teknologi-innovation/vindmoellens-historie-saadan-taemmede-danskerne-vindens-energi"]]},
haber:{
  name:"Bread from the air",ask:"Three beds of iron, three coolers. Bring as much ammonia out of the reactor as you can.",note:"Write it down",
  law:S=>{const l=S.last||{y:S.o.y,z:S.o.z};return[`N₂ + 3 H₂ ⇌ 2 NH₃ + heat`,`At the end <b>${pc(l.y,1)}%</b> of the gas is ammonia: ${f(made(l.z),0)} kg an hour from ${f(P.LOOP.beds.reduce((a,b)=>a+b)*1000,0)} litres of catalyst. The best possible here is ${pc(HABER.y,2)}%.`]},
  why:"Heat makes the reaction fast, but it also pushes the balance back to nitrogen and hydrogen. So one starts hot, cools, and starts a little less hot each time. The computer found the best at "+listing(HABER.T.map(t=>f(t-273.15,0)))+" °C.",
  real:"Fritz Haber filed his patent on 13 October 1908. The first factory started in Oppau in September 1913 and could make up to 30 tonnes a day. In 2008 about 48% of all people were fed with the help of ammonia from such reactors.",
  mind:"A small reactor of 2018 from the literature, 200 bar, without losses of heat. With its own temperatures this program gives 114 kg an hour, the paper 120.",
  src:[["Cheema and Krewer 2018, RSC Advances 8, 34926 (reactor and its data)","https://pubs.rsc.org/en/content/articlehtml/2018/ra/c8ra06821f"],["Tyrański et al. 2023, Energies 16, 6680 (rate and balance)","https://doi.org/10.3390/en16186680"],["Erisman et al. 2008, Nature Geoscience 1, 636","https://doi.org/10.1038/ngeo325"],["History of the Haber process (Oppau)","https://en.wikipedia.org/wiki/History_of_the_Haber_process"]]}
};
