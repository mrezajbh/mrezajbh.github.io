// Units of the process bench: inputs, results and sources. No DOM in this file.
// Every number shown comes from models.js; every equation and parameter there is tied to a source listed here.
import * as M from "./models.js";
import {fx,sg,sci,pc,flow,power} from "./fmt.js";
import {FC,TURB,PIO,DK1,MWP,PEMX,NH3} from "./measured.js";

const doi=d=>"https://doi.org/"+d;
const S={
 liso:{t:"Liso, Savoia, Araya, Cinti and Kær, Modelling and experimental analysis of a polymer electrolyte membrane water electrolysis cell at different operating temperatures, Energies 11 (2018) 3273",href:doi("10.3390/en11123273")},
 arough:{t:"Beigzadeh Arough, Moranda, Niyati and Paladino, Parametric sensitivity of a PEM electrolyzer mathematical model: experimental validation on a single-cell test bench, Energies 18 (2025) 2217",href:doi("10.3390/en18092217")},
 nist:{t:"NIST Chemistry WebBook: standard enthalpy of formation of liquid water, −285.83 kJ/mol",href:"https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2"},
 webel:{t:"WebElements (University of Sheffield): density of iridium dioxide, 11.7 g/cm³",href:"https://winter.group.shef.ac.uk/webelements/compounds/iridium/iridium_dioxide.html"},
 amph:{t:"Amphlett, Baumert, Mann, Peppley, Roberge and Harris, Performance modeling of the Ballard Mark IV solid polymer electrolyte fuel cell: II. Empirical model development, J. Electrochem. Soc. 142 (1995) 9–15",href:doi("10.1149/1.2043959")},
 opem:{t:"Haghighi, Askari, Hamidi and Rahimi, OPEM: open source PEM cell simulation tool, J. Open Source Softw. 3 (2018) 676",href:doi("10.21105/joss.00676")},
 review:{t:"Snoeckx and Bogaerts, Plasma technology: a novel solution for CO₂ conversion?, Chem. Soc. Rev. 46 (2017) 5805–5863",href:doi("10.1039/C6CS00066E")},
 mercer:{t:"Mercer, Van Alphen, van Deursen, Righart, Bongers, Snyders, Bogaerts, van de Sanden and Peeters, Post-plasma quenching to improve conversion and energy efficiency in a CO₂ microwave plasma, Fuel 334 (2023) 126734",href:doi("10.1016/j.fuel.2022.126734")},
 gri:{t:"GRI-Mech 3.0 (Smith et al.), rate parameters as distributed with Cantera, gri30.yaml",href:"https://github.com/Cantera/cantera/blob/main/data/gri30.yaml"},
 nasa:{t:"McBride, Gordon and Reno, NASA TM-4513 (1993): thermodynamic polynomials, as distributed with Cantera, nasa_gas.yaml",href:"https://github.com/Cantera/cantera/blob/main/data/nasa_gas.yaml"},
 house:{t:"House, Baclig, Ranjan, van Nierop, Wilcox and Herzog, Economic and energetic analysis of capturing CO₂ from ambient air, Proc. Natl. Acad. Sci. 108 (2011) 20428–20433",href:doi("10.1073/pnas.1012253108")},
 versteeg:{t:"Versteeg and van Swaaij, On the kinetics between CO₂ and alkanolamines both in aqueous and non-aqueous solutions, I. Primary and secondary amines, Chem. Eng. Sci. 43 (1988) 573–585",href:doi("10.1016/0009-2509(88)87017-9")},
 betz:{t:"Betz, The maximum of the theoretically possible exploitation of wind by means of a wind motor (1920), English translation in Wind Engineering 37 (2013) 441–446",href:doi("10.1260/0309-524X.37.4.441")},
 iso:{t:"ISO 2533:1975, Standard Atmosphere: air density 1.225 kg/m³ at mean sea level (288.15 K, 101.325 kPa)",href:"https://www.iso.org/standard/7472.html"},
 ecmNH3:{t:"Jahanbakhsh, Piroozmand and Khosravi, Thermoeconomic evaluation of a geothermal-driven polygeneration system with PEM electrolysis and non-thermal plasma ammonia synthesis, Energy Convers. Manag. 356 (2026) 121347",href:doi("10.1016/j.enconman.2026.121347")},
 codeNH3:{t:"My code for the polygeneration and plasma ammonia study, ECM_plama_ammonia (GitHub)",href:"https://github.com/mrezajbh/ECM_plama_ammonia"},
 toolkit:{t:"My Plasma H₂ Parameter Toolkit (GitHub): number density, field and reduced field",href:"https://github.com/mrezajbh/Plasma"},
};
Object.assign(S,{
 iea15:{t:"Gaertner et al., IEA Wind TCP Task 37: Definition of the IEA 15-megawatt offshore reference wind turbine, NREL/TP-5000-75698 (2020)",href:doi("10.2172/1603478")},
 iea34:{t:"Bortolotti et al., IEA Wind TCP Task 37: Systems engineering in wind energy, WP2.1 Reference wind turbines, NREL/TP-5000-73492 (2019)",href:doi("10.2172/1529216")},
 dtu10:{t:"Bak et al., The DTU 10-MW reference wind turbine, DTU Wind Energy (2013)",href:"https://orbit.dtu.dk/en/publications/the-dtu-10-mw-reference-wind-turbine/"},
 curves:{t:"Wind turbine power curve archive, turbine-models 0.2.2 (BSD-3-Clause)",href:doi("10.11578/dc.20210112.1")},
 bender:{t:"Bender et al., Initial approaches in benchmarking and round robin testing for proton exchange membrane water electrolyzers, Int. J. Hydrogen Energy 44 (2019) 9174–9187",href:doi("10.1016/j.ijhydene.2019.02.074")},
 ecsim:{t:"Hamidi, Haghighi and Askari, Dataset of standard tests of Nafion 112 membrane and membrane electrode assembly (MEA) activation tests of proton exchange membrane (PEM) fuel cell (2020), data on GitHub (CC BY 4.0)",href:"https://github.com/ECSIM/pem-dataset1"},
 pioneer:{t:"Salden et al., Meta-analysis of CO₂ conversion, energy efficiency, and other performance data of plasma-catalysis reactors with the open access PIONEER database, J. Energy Chem. 86 (2023) 318–342 (CC BY 4.0)",href:doi("10.1016/j.jechem.2023.07.022")},
 rochelle:{t:"Rochelle, Amine scrubbing for CO₂ capture, Science 325 (2009) 1652–1654",href:doi("10.1126/science.1176731")},
 energinet:{t:"Energinet, Production and Consumption, Settlement: hourly values for Western Denmark (price area DK1), read on 22 December 2026",href:"https://www.energidataservice.dk/tso-electricity/productionconsumptionsettlement"},
 wolf:{t:"Wolf, Peeters, Groen, Bongers and van de Sanden, CO₂ conversion in nonuniform discharges: disentangling dissociation and recombination mechanisms, J. Phys. Chem. C 124 (2020) 16806–16819",href:doi("10.1021/acs.jpcc.0c03637"),data:doi("10.5281/zenodo.3909487")},
 brundiers:{t:"Brundiers et al., Time-resolved performance and stability of different gas recombination catalysts in PEM water electrolysis, EES Catal. 4 (2026) 1190–1209",href:doi("10.1039/d6ey00106h"),data:doi("10.5281/zenodo.19361280")},
 sun:{t:"Sun, Wang, Lu and Tu, Elevated pressure effects on plasma-driven ammonia synthesis: insights from experiments and kinetic modeling, ACS Sustainable Chem. Eng. 13 (2025) 15576–15587",href:doi("10.1021/acssuschemeng.5c06251"),data:doi("10.5281/zenodo.17787190")},
 feng:{t:"Feng et al., Enhanced ammonia synthesis using surface microdischarge with metal-loaded nickel foam electrodes, Chem. Eng. J. 510 (2025) 161553",href:doi("10.1016/j.cej.2025.161553"),data:doi("10.5281/zenodo.17804163")},
 vodlan:{t:"Vodlan et al., A supportive support: the important role of porous supports in plasma-catalytic ammonia synthesis, ACS Catal. 16 (2026) 9887–9901",href:doi("10.1021/acscatal.6c00096"),data:doi("10.5281/zenodo.21127479")},
 hosseini:{t:"Hosseini, Dielectric barrier discharge plasma catalysis as an alternative approach for the synthesis of ammonia: a review, RSC Adv. 13 (2023) 28211–28223 (CC BY 3.0)",href:doi("10.1039/d3ra05580a")},
});
const src=(k,use)=>({...S[k],use});
// My own LinkedIn posts on each unit: the post's own headline and its public address (read on LinkedIn, 20 Dec 2026).
const li=(t,slug)=>[t,"https://www.linkedin.com/posts/mohammadreza-jahanbakhsh-9972001a7_"+slug];

/* ---------- streams for the picture above the inputs (stage.js) ----------
   src: [path, molecule, mol/s]; end: what happens when a molecule reaches the end of its path (k = molecule, go = send one on, m = counters).
   Every rule keeps the molar ratios of the reaction or of the split, so the numbers of molecules drawn follow the balance. */
const mols=(kgph,Mw)=>kgph/Mw/3.6;                              // kg/h -> mol/s
const add=(m,k,x)=>{m[k]=(m[k]||0)+x};
const take=(m,k,x=1)=>{if((m[k]||0)<x-1e-9)return false;m[k]-=x;return true};
const oneIn=y=>`1 in ${sg(1/y,2)} is CO₂`;

/* ---------- cached curves ---------- */
const memo=new Map();
const cached=(k,f)=>{if(!memo.has(k))memo.set(k,f());return memo.get(k)};
const range=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
const between=(pts,x)=>{if(x<pts[0][0]||x>pts[pts.length-1][0])return 0;const k=Math.max(1,pts.findIndex(p=>p[0]>=x)),[a,b]=pts[k-1],[c,d]=pts[k];return b+(d-b)*(x-a)/(c-a)};   // a published table read with straight lines; nothing outside it
// published CO2 conversion results from the PIONEER database, as marks on an efficiency against conversion chart
const pioneer=k=>({sets:[[0,"Published, plasma only",PIO[k].p],[1,"Published, with a catalyst",PIO[k].c]],cap:"Published results of the PIONEER database (Salden et al. 2023)",say:(x,y)=>`${sg(x,3)}% converted, ${sg(y,3)}% efficient`});
const PIO_NOTE="The published results are the points of figure 7b in Salden et al. 2023, for every reaction with CO₂ (splitting, methane reforming and others). The database computes each efficiency in one way, with the enthalpy of CO₂ splitting and 300 K, so a value can differ from the one printed in its paper; the authors call the plot more referential than exact.";

/* =========================================================== 1. wind and solar to fuel */
// reference turbines: name, rotor diameter in m, rated wind speed in m/s and the top of the chart in MW per turbine
const TB={iea34:{n:"IEA 3.4 MW onshore reference turbine",D:130,v:9.8,top:4},dtu10:{n:"DTU 10 MW reference turbine",D:178.3,v:11.4,top:12},iea15:{n:"IEA 15 MW offshore reference turbine",D:240,v:10.6,top:18}};
const plant={id:"plant",n:"Wind and solar to fuel",page:"tool-wind-solar-fuel.html",c:"var(--t-energy)",stop:"site",
 kick:"Mass and energy balance",
 lede:"Wind and solar power feed an electrolyzer, and the hydrogen is bound to CO₂ or to nitrogen. Wind power follows the published power curve of a reference turbine, solar power the module area; hydrogen follows the energy use you set, and the product follows stoichiometry.",
 groups:[
  {h:"Wind",inputs:[
   {id:"tb",l:"Turbine",opts:[["iea34","3.4 MW"],["dtu10","10 MW"],["iea15","15 MW"],["own","Own"]],def:"iea15"},
   {id:"v",l:"Wind speed at hub height",u:"m/s",min:0,max:27,step:0.5,def:9,d:1,play:1},
   {id:"n",l:"Turbines",u:"",min:0,max:60,step:1,def:4,d:0},
   {id:"D",l:"Rotor diameter",u:"m",min:50,max:250,step:5,def:150,d:0,when:v=>v.tb==="own"},
   {id:"cp",l:"Power coefficient Cp",u:"",min:0.2,max:0.59,step:0.01,def:0.45,d:2,when:v=>v.tb==="own"}]},
  {h:"Solar",inputs:[
   {id:"G",l:"Irradiance on the modules",u:"W/m²",min:0,max:1000,step:25,def:800,d:0},
   {id:"A",l:"Module area",u:"ha",min:0,max:100,step:1,def:20,d:0},
   {id:"eta",l:"Module efficiency",u:"%",min:10,max:25,step:0.5,def:20,d:1}]},
  {h:"Electrolysis and synthesis",inputs:[
   {id:"sec",l:"Electrolyzer energy use",u:"kWh/kg H₂",min:40,max:70,step:0.5,def:52,d:1},
   {id:"prod",l:"Product",opts:[["meoh","Methanol"],["nh3","Ammonia"]],def:"meoh"}]}],
 run(v){
  const tb=TB[v.tb],D=tb?tb.D:v.D,gas=M.windPower({v:v.v,D,cp:1,n:v.n});   // gas: power of the wind through the rotor discs
  const Pw=tb?v.n*between(TURB[v.tb],v.v):v.cp*gas,Ps=M.solarPower({G:v.G,area_m2:v.A*1e4,eff:v.eta/100}),P=Pw+Ps;
  const h2=P*1000/v.sec,h2o=h2*M.STO.h2oPerH2,o2=h2*M.STO.o2PerH2,eff=M.H2_HHV/v.sec;
  const me=v.prod==="meoh",prod=me?h2/M.STO.h2PerMeOH:h2/M.STO.h2PerNH3,feed=me?prod*M.STO.co2PerMeOH:prod*M.STO.n2PerNH3;
  const pn=me?"Methanol":"Ammonia",fn=me?"CO₂":"Nitrogen",wOut=me?prod*M.MW.H2O/M.MW.CH3OH:0;
  const dkH2=DK1.surplus*1e3/v.sec;                                                                 // thousand tonnes of hydrogen: TWh over kWh/kg
  const nH=mols(h2,M.MW.H2),xw=tb||v.v>15?27:15,vs=range(0,xw,109),wp=cp=>vs.map(x=>[x,M.windPower({v:x,D,cp,n:v.n})]);
  const cut=tb&&TURB[v.tb],own=tb?[[0,0],[cut[0][0],0],...cut.map(([x,p])=>[x,p*v.n]),[cut[cut.length-1][0],0],[27,0]]:wp(v.cp);
  return {
   tiles:[
    {l:"Power",v:sg(P,3),u:"MW",s:`wind ${sg(Pw,3)} MW, solar ${sg(Ps,3)} MW`},
    {l:"Hydrogen",v:flow(h2)[0],u:flow(h2)[1],s:`${fx(100*eff,1)}% of the electricity, on the higher heating value`},
    {l:pn,v:sg(prod*24/1000,3),u:"t/day",s:"if all hydrogen is bound"},
    {l:fn+" bound",v:sg(feed*24/1000,3),u:"t/day",s:me?"1.37 kg per kg methanol":"0.82 kg per kg ammonia"},
    {l:"Water for electrolysis",v:flow(h2o)[0],u:flow(h2o)[1],s:"8.94 kg per kg hydrogen"},
    {l:"Oxygen released",v:flow(o2)[0],u:flow(o2)[1],s:"7.94 kg per kg hydrogen"}],
   balance:{in:[["Wind power",sg(Pw,3),"MW"],["Solar power",sg(Ps,3),"MW"],["Water",...flow(h2o)],[fn,...flow(feed)]],
    out:[[pn,...flow(prod)],["Oxygen",...flow(o2)],...(me?[["Water from synthesis",...flow(wOut)]]:[]),["Electricity not stored in hydrogen",sg(P*(1-eff),3),"MW"]]},
   charts:[{id:"wind",t:"Wind farm power against wind speed",sub:tb?`${fx(v.n,0)} × ${tb.n}, rotor diameter ${tb.D} m: the published power curve`:`${fx(v.n,0)} turbines, rotor diameter ${fx(v.D,0)} m`,
    x:{l:"Wind speed (m/s)",min:0,max:xw,d:1},y:{l:"Power (MW)",min:0,d:1,...(tb?{max:Math.max(1,v.n)*tb.top}:{})},
    lines:[{n:tb?"Published power curve":`Cp = ${fx(v.cp,2)}`,c:0,pts:own},{n:"Betz limit, Cp = 16/27",c:1,pts:wp(M.BETZ)}],
    now:{x:v.v,y:Pw,l:`${sg(Pw,3)} MW`}},
    {id:"dk",t:"A year of wind and solar power in Western Denmark",sub:`Every hour of 2025, sorted by wind and solar power minus consumption. In ${fx(DK1.over,0)} hours they made more than the region used, ${sg(DK1.surplus,3)} TWh in all. At your energy use that surplus is ${sg(dkH2,3)} thousand tonnes of hydrogen, or ${sg(me?dkH2/M.STO.h2PerMeOH:dkH2/M.STO.h2PerNH3,3)} thousand tonnes of ${pn.toLowerCase()}`,
     x:{l:"Hours of the year, sorted",min:0,max:DK1.hours,d:0},y:{l:"Wind and solar minus consumption (GW)",min:-4,max:3,d:2,tf:x=>fx(x,0)},
     lines:[{n:"Wind and solar minus consumption",c:0,pts:DK1.sorted,fill:true}],refs:[{y:0,l:"Wind and solar equal consumption"}]}],
   stage:{scene:"plant",top:nH,spin:v.n>0&&Pw>0?14*Math.min(v.v,tb?tb.v:15)/D:0,
    src:[["h2o","h2o",nH],["e1","e",P>0?2*nH*Pw/P:0],["e2","e",P>0?2*nH*Ps/P:0],["feed",me?"co2":"n2",mols(feed,me?M.MW.CO2:M.MW.N2)]],
    end:{h2o(k,go,m){add(m,"w",1);if(!take(m,"w",2))return;go("o2","o2");go("h2","h2");go("h2","h2",.4)},   // 2 H2O -> 2 H2 + O2
     h2(k,go,m){add(m,"h",1);this.make(go,m)},feed(k,go,m){add(m,"f",1);this.make(go,m)},
     make(go,m){while(m.h>=3&&m.f>=1){m.h-=3;m.f-=1;if(me){go("prod","ch3oh",.5);go("prod","h2o",.9)}else{go("prod","nh3",.5);go("prod","nh3",.9)}}}},
    tags:[["wind","c dk",[["","Wind",sg(Pw,3),"MW"]]],["sun","c dk",[["","Solar",sg(Ps,3),"MW"]]],["h2o","l big dk",[["h2o","H₂O",...flow(h2o)]]],["o2","c big dk",[["o2","O₂",...flow(o2)]]],["h2l","r st dk",[["h2","H₂",...flow(h2)]]],
     ["feed","r st big dk",[me?["co2","CO₂",...flow(feed)]:["n2","N₂",...flow(feed)]]],["prod","r st dk",[me?["ch3oh","CH₃OH",...flow(prod)]:["nh3","NH₃",...flow(prod)]]]]},
   eqs:[
    ...(tb?[{l:"Wind power",e:"P = turbines × published power at this wind speed",v:`${sg(Pw,3)} MW`},
      {l:"Power in the wind",e:"P = ½ · ρ · (π D² / 4) · v³,  ρ = 1.225 kg/m³",v:`${sg(gas,3)} MW`},
      {l:"Share of the power in the wind",e:"published power / power in the wind",v:gas>0?`${fx(100*Pw/gas,1)}%`:"–"}]
     :[{l:"Wind power",e:"P = ½ · ρ · (π D² / 4) · v³ · Cp,  ρ = 1.225 kg/m³",v:`${sg(Pw,3)} MW`}]),
    {l:"Betz limit",e:"Cp ≤ 16/27",v:fx(M.BETZ,3)},
    {l:"Solar power",e:"P = G · A · η",v:`${sg(Ps,3)} MW`},
    {l:"Hydrogen",e:"ṁ(H₂) = P / e",v:`${flow(h2).join(" ")}`},
    {l:"Electrolyzer efficiency",e:"η = 39.4 kWh/kg / e  (higher heating value)",v:`${fx(100*eff,1)}%`},
    me?{l:"Methanol",e:"0.189 kg H₂ and 1.373 kg CO₂ per kg",v:`${flow(prod).join(" ")}`}:{l:"Ammonia",e:"0.178 kg H₂ and 0.822 kg N₂ per kg",v:`${flow(prod).join(" ")}`}]};
 },
 rx:v=>[["Electrolysis","H₂O → H₂ + ½ O₂"],v.prod==="meoh"?["Methanol synthesis","CO₂ + 3 H₂ → CH₃OH + H₂O"]:["Ammonia synthesis","N₂ + 3 H₂ → 2 NH₃"]],
 src:[src("iea15","the 15 MW turbine"),src("dtu10","the 10 MW turbine"),src("iea34","the 3.4 MW turbine"),src("curves","tables of the three power curves"),src("betz","upper limit of the power coefficient, 16/27"),src("iso","air density"),src("codeNH3","default electrolyzer energy use, 52 kWh/kg H₂ at system level"),src("nist","higher heating value of hydrogen, 39.4 kWh/kg"),src("energinet",`wind, solar and gross consumption of every hour of 2025: ${sg(DK1.wind,3)} TWh of wind power, ${sg(DK1.solar,3)} TWh of solar power and ${sg(DK1.use,3)} TWh of consumption, grid losses included`)],
 lim:"The inputs are yours to set; the defaults are round example values, not data from a plant. The year in Western Denmark is a balance, not idle power: in every hour with a surplus the region was a net exporter to its neighbours. The reference turbines are published designs with computed power curves, not measured machines; wake losses between turbines are not counted. With “Own” values the wind formula has no generator rating and no cut-in or cut-out speed, so it keeps rising with wind speed. Synthesis is the stoichiometric limit. Energy for compression, CO₂ capture and nitrogen separation is not counted.",
 links:[["The 8,760 hours of 2025 as a map","literature.html#x-year"],["Key papers on wind and solar data","literature.html#wind-solar"],["Methanol cogeneration paper","project-plasma-co2-methanol.html"],["Polygeneration and ammonia paper","project-geothermal-plasma-ammonia.html"]],
 posts:[li("Optimal Renewable Energy System for e-Methanol Production: A Case Study for Denmark","renewableenergy-emethanol-energytransition-activity-7308058091579740160-L73b"),
  li("Techno-economic analysis of renewable energy-powered ammonia production in Denmark","this-project-presents-a-comprehensive-techno-economic-activity-7303048523497762816-E7pQ"),
  li("Storing hydrogen in ammonia is only half of the energy balance, while releasing it again is the other half","hydrogen-ammonia-plasmacatalysis-activity-7513521378814316544-AC7D")]};

/* =========================================================== 2. PEM electrolyzer */
const pemCurve=Tc=>cached("pem"+Tc,()=>range(0.02,2,100).map(j=>[j,M.pemwe({j,Tc}).U]));
const pem={id:"pem",n:"PEM electrolyzer",page:"tool-pem-electrolyzer.html",c:"var(--t-h2)",stop:"pem",
 kick:"Cell model, scaled to a stack",
 lede:"A proton exchange membrane cell splits water into hydrogen and oxygen. The cell voltage is the open-circuit voltage plus the activation losses at both electrodes and the ohmic loss in the membrane; hydrogen, water and oxygen follow Faraday's law.",
 groups:[
  {h:"Cell",inputs:[
   {id:"j",l:"Current density",u:"A/cm²",min:0.05,max:2,step:0.05,def:1.5,d:2,play:1},
   {id:"T",l:"Cell temperature",opts:[[60,"60 °C"],[80,"80 °C"]],def:80}]},
  {h:"Stack",inputs:[
   {id:"A",l:"Active area per cell",u:"cm²",min:25,max:2000,step:25,def:1000,d:0},
   {id:"N",l:"Cells",u:"",min:1,max:200,step:1,def:100,d:0}]}],
 run(v){
  const Tc=+v.T,r=M.pemwe({j:v.j,Tc}),s=M.stack({U:r.U,j:v.j,area_cm2:v.A,cells:v.N}),T=Tc+273.15,L=M.LISO;
  const [pw,pu]=power(s.P),[hw,hu]=power(s.heat),nH=mols(s.h2,M.MW.H2);
  return {
   tiles:[
    {l:"Cell voltage",v:fx(r.U,3),u:"V"},
    {l:"Energy use",v:fx(r.sec,1),u:"kWh/kg H₂",s:"26.59 kWh/kg per volt"},
    {l:"Efficiency",v:fx(100*r.effHHV,1),u:"%",s:"1.481 V / cell voltage (higher heating value)"},
    {l:"Hydrogen",v:flow(s.h2)[0],u:flow(s.h2)[1]},
    {l:"Stack power",v:pw,u:pu,s:`${fx(v.N,0)} cells at ${sg(s.I,3)} A`},
    {l:"Water consumed",v:flow(s.h2o)[0],u:flow(s.h2o)[1]},
    {l:"Oxygen",v:flow(s.o2)[0],u:flow(s.o2)[1]},
    {l:"Heat to remove",v:hw,u:hu,s:"current × (cell voltage − 1.481 V)"}],
   balance:{in:[["Electricity",pw,pu],["Water",...flow(s.h2o)]],out:[["Hydrogen",...flow(s.h2)],["Oxygen",...flow(s.o2)],["Heat",hw,hu]]},
   charts:[{id:"pol",t:"Polarization curve",sub:"Model at both temperatures of the source. Thin lines: one cell at 80 °C with the cathode at 30 bar, after 78 and after 1,514 hours (Brundiers et al. 2026). Diamonds: mean and standard deviation of five laboratories, 25 cm² cells at 1 A/cm² (Bender et al. 2019)",
    x:{l:"Current density (A/cm²)",min:0,max:3,d:2},y:{l:"Cell voltage (V)",min:1.2,max:2.2,d:3},
    lines:[{n:"Model, 60 °C",c:0,pts:pemCurve(60)},{n:"Model, 80 °C",c:1,pts:pemCurve(80)}],
    cloud:{n:"Measured at 30 bar and 80 °C",sets:PEMX.pol.map(p=>p[1])},
    dots:[{n:"Five laboratories, 60 °C",c:0,shape:"d",pts:[[1,1.787,,0.010]]},{n:"Five laboratories, 80 °C",c:1,shape:"d",pts:[[1,1.709,,0.006]]}],
    now:{x:v.j,y:r.U,l:`${fx(r.U,3)} V`}},
    {id:"xo",t:"Hydrogen that crosses into the oxygen",sub:"Measured in four cells with a 30 bar cathode at 80 °C, membrane Nafion N115: without and with a thin layer that recombines hydrogen and oxygen, 50 µg of platinum per cm² (Brundiers et al. 2026). The vertical scale is logarithmic",
     x:{l:"Current density (A/cm²)",min:0,max:3,d:2},y:{l:"Hydrogen in the oxygen (vol.%)",min:0.005,max:30,log:true,decades:true,f:x=>sg(x,3),tf:x=>sg(x,1)},
     lines:PEMX.h2.map(([n,pts],c)=>({n,c,pts,marks:true,tag:true})),refs:[{y:4,l:"Lower explosion limit, 4%"},{x:v.j,l:`${fx(v.j,2)} A/cm²`}]}],
   stage:{scene:"pem",top:nH,src:[["h2o","h2o",nH],["e_in","e",2*nH]],
    end:{h2o(k,go,m){add(m,"w",1);if(!take(m,"w",2))return;go("o2","o2");for(let i=0;i<4;i++){go("hp","hp",i*.11);go("e_out","e",i*.13)}return true},   // 2 H2O -> O2 + 4 H+ + 4 e-
     hp(k,go,m){add(m,"h",1);if(!take(m,"h",2))return;go("h2","h2");return true}},                                                                  // 2 H+ + 2 e- -> H2
    tags:[["h2o","l",[["h2o","H₂O",...flow(s.h2o)]]],["o2","l",[["o2","O₂",...flow(s.o2)]]],["h2","r",[["h2","H₂",...flow(s.h2)]]],["power","c",[["","Electricity",pw,pu]]],["heat","s",[["","Heat",hw,hu]]],
     [".315","p",[["","Anode","",""]]],[".5","p",[["","Membrane","",""]]],[".69","p",[["","Cathode","",""]]]]},
   bars:[{id:"split",t:"Where the cell voltage comes from",sub:`At ${fx(v.j,2)} A/cm² and ${Tc} °C`,unit:"V",d:3,
    parts:[{n:"Open-circuit voltage",v:r.Voc,c:0},{n:"Anode activation",v:r.Va,c:1},{n:"Cathode activation",v:r.Vc,c:2},{n:"Membrane, ohmic",v:r.Vohm,c:3}]}],
   eqs:[
    {l:"Cell voltage",e:"U = Uoc + η(anode) + η(cathode) + η(ohmic)",v:`${fx(r.U,3)} V`},
    {l:"Open circuit",e:"Uoc = E + (RT/2F) · ln[(p(H₂)/p(cat)) · √(p(O₂)/p(an))]",v:`${fx(r.Voc,3)} V`},
    {l:"Reversible voltage",e:"E = 1.229 − 8.5 × 10⁻⁴ · (T − 298.15)",v:`${fx(M.Erev(T),3)} V`},
    {l:"Activation, anode",e:"η = (RT/αF) · asinh(i / 2i₀),  α = 1.2",v:`${fx(r.Va,3)} V`},
    {l:"Activation, cathode",e:"η = (RT/αF) · asinh(i / 2i₀),  α = 0.5",v:`${fx(r.Vc,3)} V`},
    {l:"Exchange current, anode",e:"i₀ = γ · 5 × 10⁻¹² · exp[−(76 kJ/mol / R)(1/T − 1/298)]",v:`${sg(r.i0a,3)} A/cm²`},
    {l:"Exchange current, cathode",e:"i₀ = γ · 1 × 10⁻³ · exp[−(4.3 kJ/mol / R)(1/T − 1/298)]",v:`${sg(r.i0c,3)} A/cm²`},
    {l:"Roughness factor",e:"γ = φ · m · 6 / (ρ · d),  φ = 0.75",v:`${fx(r.gAn,0)} anode, ${fx(r.gCat,0)} cathode`},
    {l:"Membrane conductivity",e:"σ = F² · C(H⁺) · D(H⁺) / (RT)",v:`${fx(r.sigma,2)} S/m`},
    {l:"Ohmic loss",e:"η = δ · i / σ,  δ = 175 µm",v:`${fx(r.Vohm,3)} V`},
    {l:"Hydrogen",e:"ṅ(H₂) = N · I / (2F)",v:`${flow(s.h2).join(" ")}`},
    {l:"Vapour pressure",e:"log₁₀ p = 8.07131 − 1730.63 / (233.426 + T),  mm Hg, °C",v:`${fx(r.ps,3)} atm`}],
   pars:[["Catalyst loading","1.0 mg/cm² anode, 0.3 mg/cm² cathode"],["Crystallite diameter","2.9 nm anode, 2.7 nm cathode"],["Density","Pt 21.45 g/cm³; IrO₂ 11.7 g/cm³ (not in the paper's table)"],
    ["Proton concentration","1000 mol/m³"],["Proton diffusivity",`${sci(L.DH[Tc],2)} m²/s at ${Tc} °C`],["Pressure","1 atm on both sides"]],
   notes:[`At 1 A/cm² and ${Tc} °C the model gives ${fx(M.pemwe({j:1,Tc}).U,3)} V; the five laboratories measured ${Tc===60?"1.787 ± 0.010":"1.709 ± 0.006"} V (Bender et al. 2019), and a single 5 cm² cell gave ${Tc===60?"1.786":"1.766"} V (Beigzadeh Arough et al. 2025).`]};
 },
 rx:()=>[["Anode","2 H₂O → O₂ + 4 H⁺ + 4 e⁻"],["Cathode","4 H⁺ + 4 e⁻ → 2 H₂"],["Overall","H₂O(l) → H₂ + ½ O₂,  ΔH° = +285.83 kJ/mol"]],
 src:[src("liso","cell model and its parameters, validated by the authors at 60 and 80 °C"),src("amph","temperature term of the reversible voltage, the same one I use in my own PEM model code"),
  src("bender","cell voltages measured at 1 A/cm² by five laboratories on Nafion N117, shown as markers"),src("brundiers","polarization curves and hydrogen in the oxygen, measured over 1,500 hours; the 4% limit is the one the authors use"),src("arough","a further measured cell, see the note"),src("nist","enthalpy of water splitting, 1.481 V thermoneutral voltage"),src("webel","density of iridium oxide in the roughness factor")],
 lim:"Left out of the model: the concentration (mass transport) term of the source, gas crossover and the balance of plant. The model has 1 atm on both sides; the measured cell of 2026 ran with 30 bar on the hydrogen side. Stack figures multiply one cell by the area and the cell count. The measured markers are from other cells with the same type of membrane and are shown for comparison, not as a validation of this stack.",
 links:[["Key papers on PEM electrolysis","literature.html#pem-electrolysis"],["Key papers on gas crossover","literature.html#crossover"],["My neural network of a PEM stack","project-pem-electrolyzer-dataset-neural-networks.html#network"],["Voltage lost in a Nafion membrane","project-pem-electrolyzer-ohmic-overpotential.html#membrane"],["Polygeneration with PEM electrolysis","project-geothermal-plasma-ammonia.html"]],
 posts:[li("Advanced modeling of PEM electrolyzer ohmic overpotential","hydrogentechnology-renewableenergy-electrochemicalengineering-activity-7256584716668035072-n-fc"),
  li("A comprehensive electrolyzer simulation in Python","hydrogen-cleanenergy-electrochemistry-activity-7224015591982944258-owyc"),
  li("Green Hydrogen Simulation with Julia: gas crossover in a PEM electrolyzer membrane","github-mrezajbhcrossover-activity-7364009025585242112-FFko"),
  li("A dataset of 5,000 simulated data points for a PEM electrolyzer","electrolyzer-hydrogen-energy-activity-7197269638143971328-sNse")]};

/* =========================================================== 3. PEM fuel cell */
const fc={id:"fc",n:"PEM fuel cell",page:"tool-pem-fuel-cell.html",c:"var(--t-h2)",
 kick:"Semi-empirical cell model",
 lede:"A proton exchange membrane fuel cell turns hydrogen and oxygen into electricity, water and heat. The cell voltage is the Nernst voltage minus the activation, ohmic and concentration losses of the Amphlett model.",
 groups:[
  {h:"Cell",inputs:[
   {id:"j",l:"Current density",u:"A/cm²",min:0.02,max:1.4,step:0.02,def:0.6,d:2,play:1},
   {id:"T",l:"Cell temperature",u:"°C",min:50,max:90,step:1,def:70,d:0},
   {id:"pH2",l:"Hydrogen pressure",u:"atm",min:1,max:3,step:0.1,def:1,d:1},
   {id:"pO2",l:"Oxygen partial pressure",u:"atm",min:0.2,max:3,step:0.1,def:1,d:1},
   {id:"lam",l:"Membrane parameter λ",u:"",min:14,max:23,step:1,def:23,d:0}]},
  {h:"Stack",inputs:[{id:"N",l:"Cells",u:"",min:1,max:200,step:1,def:50,d:0}]}],
 run(v){
  const T=v.T+273.15,o={T,pH2:v.pH2,pO2:v.pO2,lambda:v.lam},r=M.pemfc({j:v.j,...o}),s=M.fcStack({V:r.V,j:v.j,cells:v.N});
  const js=range(0.02,1.4,70),cur=js.map(j=>{const q=M.pemfc({j,...o});return [j,q.V,q.pd]});
  const [pw,pu]=power(s.P),[hw,hu]=power(s.heat),o2=s.h2*M.STO.o2PerH2,ok=r.V>0,nF=mols(s.h2Feed,M.MW.H2);
  const cH2=v.pH2/(1.09e6*Math.exp(77/T)),cO2=v.pO2/(5.08e6*Math.exp(-498/T)),xi2=0.00286+0.0002*Math.log(M.AMPH.A)+4.3e-5*Math.log(cH2);
  return {
   warn:ok?null:"At this point the losses exceed the Nernst voltage, so the cell delivers no power. Lower the current density.",
   tiles:[
    {l:"Cell voltage",v:fx(r.V,3),u:"V"},
    {l:"Power density",v:fx(r.pd,3),u:"W/cm²"},
    {l:"Efficiency",v:fx(100*r.eff,1),u:"%",s:"0.95 × cell voltage / 1.482 V"},
    {l:"Stack power",v:pw,u:pu,s:`${fx(v.N,0)} cells at ${sg(s.I,3)} A`},
    {l:"Hydrogen fed",v:flow(s.h2Feed)[0],u:flow(s.h2Feed)[1],s:"95% of it reacts"},
    {l:"Water produced",v:flow(s.h2o)[0],u:flow(s.h2o)[1]},
    {l:"Heat released",v:hw,u:hu,s:"current × (1.482 V − cell voltage)"}],
   balance:{in:[["Hydrogen",...flow(s.h2Feed)],["Oxygen",...flow(o2)]],out:[["Electricity",pw,pu],["Water",...flow(s.h2o)],["Heat",hw,hu],["Unreacted hydrogen",...flow(s.h2Feed-s.h2)]]},
   charts:[
    {id:"pol",t:"Polarization curve",sub:"The model with your inputs, and curves measured on other cells: Nafion 112 at 75 °C, 5 to 25 psig and 30 to 100% humidity",x:{l:"Current density (A/cm²)",min:0,max:2.2,d:2},y:{l:"Cell voltage (V)",min:0,max:1.2,d:3},
     lines:[{n:"Model",c:0,pts:cur.map(p=>[p[0],p[1]])}],cloud:{n:`${FC.length} measured curves`,sets:FC.map(c=>c[3])},now:{x:v.j,y:r.V,l:`${fx(r.V,3)} V`}},
    {id:"pd",t:"Power density",sub:"Cell voltage times current density, for the model and the same measured curves",x:{l:"Current density (A/cm²)",min:0,max:2.2,d:2},y:{l:"Power density (W/cm²)",min:0,d:3},
     lines:[{n:"Model",c:0,pts:cur.map(p=>[p[0],p[2]])}],cloud:{n:`${FC.length} measured curves`,sets:FC.map(c=>c[3].map(([i,u])=>[i,i*u]))},now:{x:v.j,y:r.pd,l:`${fx(r.pd,3)} W/cm²`}}],
   stage:{scene:"fc",top:nF,lit:ok,glow:Math.min(1,Math.log10(1+Math.max(0,s.P)*3)/1.6),src:[["h2","h2",nF],["o2","o2",nF*M.AMPH.uF/2]],
    end:{h2(k,go,m){add(m,"a",M.AMPH.uF);if(!take(m,"a")){go("h2x","h2");return}go("hp","hp");go("hp","hp",.14);go("e_out","e");go("e_out","e",.16);return true},   // 95% react: H2 -> 2 H+ + 2 e-
     e_out(k,go){go("e_in","e")},hp(k,go,m){add(m,"h",1);this.make(go,m)},o2(k,go,m){add(m,"o",1);this.make(go,m)},
     make(go,m){while(m.h>=4&&m.o>=1){m.h-=4;m.o-=1;go("h2o","h2o");go("h2o","h2o",.35)}}},                                                                     // O2 + 4 H+ + 4 e- -> 2 H2O
    tags:[["h2","l",[["h2","H₂",...flow(s.h2Feed)]]],["h2x","l",[["h2","H₂ unreacted",...flow(s.h2Feed-s.h2)]]],["o2","r",[["o2","O₂",...flow(o2)]]],["h2o","r",[["h2o","H₂O",...flow(s.h2o)]]],["power","s",[["","Electricity",ok?pw:"–",pu]]],["heat","s",[["","Heat",hw,hu]]],
     [".315","p",[["","Anode","",""]]],[".5","p",[["","Membrane","",""]]],[".69","p",[["","Cathode","",""]]]]},
   bars:ok?[{id:"split",t:"Where the Nernst voltage goes",sub:`At ${fx(v.j,2)} A/cm² and ${fx(v.T,0)} °C`,unit:"V",d:3,
    parts:[{n:"Cell voltage",v:r.V,c:0},{n:"Activation loss",v:r.act,c:1},{n:"Ohmic loss",v:r.ohm,c:2},{n:"Concentration loss",v:r.conc,c:3}]}]:[],
   eqs:[
    {l:"Cell voltage",e:"V = E − η(act) − η(ohm) − η(conc)",v:`${fx(r.V,3)} V`},
    {l:"Nernst voltage",e:"E = 1.229 − 8.5 × 10⁻⁴ (T − 298.15) + 4.308 × 10⁻⁵ T [ln p(H₂) + ½ ln p(O₂)]",v:`${fx(r.En,3)} V`},
    {l:"Activation loss",e:"η = −[ξ₁ + ξ₂T + ξ₃T ln c(O₂) + ξ₄T ln i]",v:`${fx(r.act,3)} V`},
    {l:"Coefficients",e:"ξ₁ = −0.948,  ξ₃ = 7.6 × 10⁻⁵,  ξ₄ = −1.93 × 10⁻⁴",v:""},
    {l:"",e:"ξ₂ = 0.00286 + 0.0002 ln A + 4.3 × 10⁻⁵ ln c(H₂)",v:sci(xi2,3)},
    {l:"Dissolved oxygen",e:"c(O₂) = p(O₂) / [5.08 × 10⁶ exp(−498/T)]",v:`${sci(cO2,3)} mol/cm³`},
    {l:"Dissolved hydrogen",e:"c(H₂) = p(H₂) / [1.09 × 10⁶ exp(77/T)]",v:`${sci(cH2,3)} mol/cm³`},
    {l:"Membrane resistivity",e:"ρ = 181.6 [1 + 0.03 J + 0.062 (T/303)² J²·⁵] / [(λ − 0.634 − 3J) exp(4.18 (T − 303)/T)]",v:`${fx(r.rho,2)} Ω·cm`},
    {l:"Ohmic loss",e:"η = i · ρ · l / A,  l = 178 µm,  A = 50.6 cm²",v:`${fx(r.ohm,3)} V`},
    {l:"Concentration loss",e:"η = −(RT/2F) · ln(1 − J/Jmax),  Jmax = 1.5 A/cm²",v:`${fx(r.conc,3)} V`}]};
 },
 rx:()=>[["Anode","H₂ → 2 H⁺ + 2 e⁻"],["Cathode","½ O₂ + 2 H⁺ + 2 e⁻ → H₂O"],["Overall","H₂ + ½ O₂ → H₂O(l),  ΔH° = −285.83 kJ/mol"]],
 src:[src("amph","the empirical cell model"),src("opem","the implementation I ported; the checks on the page of this calculator compare my port with OPEM 1.4, and the cell voltages agree within 1 µV"),src("nist","enthalpy of water formation"),
  src("ecsim","the measured curves: 77 conditions of cells with Nafion 112, hydrogen and oxygen, 75 °C and 0.39 mg Pt/cm²")],
 lim:"The coefficients were fitted to one cell, the Ballard Mark IV. The measured curves come from cells with a thinner membrane and other operating conditions, so they show the spread of real cells and do not validate the model. The calculator keeps the active area (50.6 cm²), membrane thickness (178 µm) and limiting current density (1.5 A/cm²) of OPEM's test set and its range for λ, 14 to 23. Other operating points are the model's extrapolation.",
 links:[["Key papers on fuel cell models","literature.html#fuel-cell-models"],["Hydrogen oxidation on platinum","project-pem-fuel-cell-model.html#hydrogen-oxidation"],["Water diffusion in Nafion","project-pem-fuel-cell-model.html#water-diffusion"],["My PEM fuel cell membrane paper","project-pemfc-ceo2-tic.html"],["Hydrogen research","research.html#h2"]],
 posts:[li("Modeling and machine learning driven optimization of performance of CeO₂–TiC-enhanced Nafion membranes in PEMFC","modeling-and-machine-learning-driven-optimization-activity-7458406238448676864-wC0j"),
  li("Modeling Proton Exchange Membrane (PEM) fuel cells","fuelcells-electrochemistry-cleanenergy-activity-7239976136770768898-9oCv"),
  li("Proton Exchange Membrane (PEM) Fuel Cell temperature Simulator","fuelcells-electrochemistry-energymodeling-activity-7242199162732134400-E-3w"),
  li("Fuel cell stack modeling","fuelcells-cleanenergy-engineering-activity-7327007966119780352-CzL-")]};

/* =========================================================== 4. microwave plasma: thermal CO2 splitting and quench */
const eqCurve=p=>cached("eq"+p,()=>range(1000,5000,81).map(T=>[T,100*M.co2Equilibrium(T,p).a]));
const limCurve=p=>cached("lim"+p,()=>range(1500,5000,71).map(T=>[T,100*M.thermalLimit(T,p).eff]));
// the measured series whose flow is closest to the visitor's; flows of the paper are at 0 °C, the bench counts at 25 °C
const MWN=MWP.reduce((a,m)=>a+m[1].length,0),nearFlow=Q=>MWP.reduce((a,b)=>Math.abs(b[0]*298.15/273.15-Q)<Math.abs(a[0]*298.15/273.15-Q)?b:a);
const tauTxt=s=>s>=1e-3?[sg(s*1e3,3),"ms"]:[sg(s*1e6,3),"µs"];
const mw={id:"mw",n:"Microwave plasma",page:"tool-microwave-plasma-co2.html",c:"var(--t-plasma)",stop:"mw",
 kick:"Thermal CO₂ splitting with quench",
 lede:"CO₂ passes a hot zone at the gas temperature you set and is then cooled. The model follows CO₂, CO, O and O₂ with three reactions of GRI-Mech 3.0, so it shows how much of the CO survives the cooling. It is thermal chemistry only.",
 groups:[
  {h:"Hot zone",inputs:[
   {id:"T",l:"Gas temperature",u:"K",min:2000,max:5000,step:50,def:3500,d:0,play:1},
   {id:"p",l:"Pressure",u:"bar",min:0.1,max:1,step:0.05,def:1,d:2},
   {id:"lt",l:"Residence time",min:-5,max:-1,step:0.05,def:-3,fmt:x=>tauTxt(10**x)}]},
  {h:"Cooling",inputs:[
   {id:"lq",l:"Cooling rate",min:4,max:9,step:0.1,def:6,fmt:x=>[sci(10**x,2),"K/s"]}]},
  {h:"Feed",inputs:[
   {id:"Q",l:"CO₂ flow at 25 °C, 1 atm",u:"L/min",min:1,max:100,step:1,def:10,d:0}]}],
 run(v){
  const T=v.T,p=+(+v.p).toFixed(2),tau=10**v.lt,q=10**v.lq,r=M.co2Reactor({T,p,tau,q});
  const nIn=v.Q/M.VM*60,P=r.qIn*nIn/3600,sei=r.qIn/M.VM,ec=r.xEnd>1e-9?r.qIn/r.xEnd:Infinity;   // mol/h, kW, kJ/L, kJ per mol CO
  const co=nIn*r.xEnd*M.MW.CO/1000,o2=nIn*r.end.O2*M.MW.O2/1000,co2=nIn*r.end.CO2*M.MW.CO2/1000;
  const cool=r.path.filter(s=>s.ph===1).map(s=>[s.T,100*s.x]).reverse();
  const RT=M.RCAL*T,kinf=1.8e10*Math.exp(-2385/RT),k0=6.02e14*Math.exp(-3000/RT),k2=2.5e12*Math.exp(-47800/RT),k3=1.2e17/T;
  const [pw,pu]=power(P),[hw,hu]=power(P-nIn*r.xEnd*M.DH_CO2/3600),[tc,tcu]=tauTxt(r.tCool);
  const sweepT=range(2000,5000,41),mf=nearFlow(v.Q);
  return {
   tiles:[
    {l:"Conversion after cooling",v:pc(r.xEnd,1),u:"%",s:`${pc(r.xHot,1)}% in the hot zone`},
    {l:"Energy efficiency",v:pc(r.eff,1),u:"%",s:`${pc(r.effIdeal,1)}% if no CO were lost on cooling`},
    {l:"Energy per CO molecule",v:fx(M.kjmolToEv(ec),2),u:"eV",s:`${sg(ec,3)} kJ/mol`},
    {l:"Power into the gas",v:pw,u:pu,s:`${fx(sei,2)} kJ/L, ${fx(M.kjmolToEv(r.qIn),2)} eV per molecule`},
    {l:"CO kept through cooling",v:r.xHot>1e-9?pc(r.xEnd/r.xHot,0):"–",u:"%",s:"of the CO leaving the hot zone"},
    {l:"Equilibrium conversion",v:pc(r.xEq,1),u:"%",s:`at ${fx(T,0)} K and ${fx(p,2)} bar`},
    {l:"Cooling time",v:tc,u:tcu,s:"down to 300 K"},
    {l:"CO produced",v:flow(co)[0],u:flow(co)[1]}],
   balance:{in:[["CO₂",...flow(nIn*M.MW.CO2/1000)],["Heat into the gas",pw,pu]],out:[["CO",...flow(co)],["O₂",...flow(o2)],["CO₂ not converted",...flow(co2)],["Heat given off on cooling",hw,hu]]},
   charts:[
    {id:"path",t:"Conversion against temperature",sub:"Equilibrium, and the path of this gas as it cools",x:{l:"Gas temperature (K)",min:1000,max:5000,d:0},y:{l:"CO₂ conversion (%)",min:0,max:100,d:1},
     lines:[{n:"Equilibrium",c:0,pts:eqCurve(p)},{n:"This gas while cooling",c:1,pts:cool,pre:[[T,0],[T,100*r.xHot]]}],
     now:{x:T,y:100*r.xHot,l:`hot zone ${pc(r.xHot,1)}%`},end:{y:100*r.xEnd,l:`after cooling ${pc(r.xEnd,1)}%`}},
    {id:"eff",t:"Energy efficiency against temperature",sub:"Share of the heat put into the gas that ends up stored in CO, for your residence time and cooling rate",x:{l:"Gas temperature (K)",min:1500,max:5000,d:0},y:{l:"Energy efficiency (%)",min:0,max:70,d:1},
     lines:[{n:"No CO lost on cooling",c:0,pts:limCurve(p)},
      {n:"With your cooling",c:1,lazy:{key:[p,v.lt,v.lq].join("|"),xs:sweepT,f:t=>100*M.co2Reactor({T:t,p,tau,q}).eff}}],
     refs:[{y:60,l:"Efficiency target, 60%"}],now:{x:T,y:100*r.eff,l:`${pc(r.eff,1)}%`}},
    {id:"pub",t:"Your point among published results",sub:`Energy efficiency against conversion: ${PIO.mw.p.length+PIO.mw.c.length} results of microwave plasmas from the PIONEER database, and thermal splitting at ${fx(p,2)} bar without loss on cooling. Both scales are logarithmic`,x:{l:"CO₂ conversion (%)",min:0.1,max:100,log:true,decades:true,f:x=>sg(x,2),tf:x=>sg(x,1)},y:{l:"Energy efficiency (%)",min:0.1,max:100,log:true,decades:true,f:x=>sg(x,2),tf:x=>sg(x,1)},
     lines:[{n:"Thermal splitting, no CO lost",c:0,pts:cached("tl"+p,()=>range(1500,5000,71).map(t=>{const q=M.thermalLimit(t,p);return [100*q.x,100*q.eff]}))}],scat:pioneer("mw"),now:{x:100*r.xEnd,y:100*r.eff,l:`${pc(r.eff,1)}%`}},
    {id:"press",t:"Measured efficiency against pressure",sub:`${MWN} measurements in CO₂ at 950 W (Wolf et al. 2020). In colour: the series at ${mf[0]} L/min, the flow closest to yours; thin lines: the other ${MWP.length-1} flows, ${MWP[0][0]} to ${MWP[MWP.length-1][0]} L/min`,x:{l:"Pressure (bar)",min:0.04,max:1,log:true,f:x=>sg(x,2),tf:x=>sg(x,1)},y:{l:"Energy efficiency (%)",min:0,max:Math.max(50,Math.ceil(10*r.eff)*10),d:1},
     lines:[{n:`Measured at ${mf[0]} L/min`,c:0,marks:true,pts:mf[1]}],cloud:{n:"Measured at the other flows",sets:MWP.filter(m=>m!==mf).map(m=>m[1])},now:{x:p,y:100*r.eff,l:`${pc(r.eff,1)}%`}}],
   eqs:[
    {l:"Net reaction",e:"CO₂ → CO + ½ O₂,  ΔH°(298 K) = +283 kJ/mol = 2.93 eV per molecule",v:""},
    {l:"Recombination",e:"O + CO (+M) ⇌ CO₂ (+M):  k∞ = 1.8 × 10¹⁰ exp(−2385/RT)",v:`${sci(kinf,3)} cm³/(mol·s)`},
    {l:"",e:"low-pressure limit  k₀ = 6.02 × 10¹⁴ exp(−3000/RT);  M: CO₂ 3.5, CO 1.5, O₂ 6",v:`${sci(k0,3)} cm⁶/(mol²·s)`},
    {l:"Exchange",e:"O₂ + CO ⇌ O + CO₂:  k = 2.5 × 10¹² exp(−47800/RT)",v:`${sci(k2,3)} cm³/(mol·s)`},
    {l:"Oxygen atoms",e:"2 O + M ⇌ O₂ + M:  k = 1.2 × 10¹⁷ T⁻¹;  M: CO₂ 3.6, CO 1.75",v:`${sci(k3,3)} cm⁶/(mol²·s)`},
    {l:"Equilibrium constant",e:"Kp of CO₂ ⇌ CO + ½ O₂ from the NASA polynomials",v:`${sg(M.Kp1(T),3)} bar½`},
    {l:"Energy efficiency",e:"η = χ · ΔH° / (heat put into the gas per mol CO₂)",v:`${pc(r.eff,1)}%`},
    {l:"Specific energy input",e:"1 kJ/L = 0.254 eV per molecule (24.5 L/mol)",v:`${fx(sei,2)} kJ/L`}],
   stage:{scene:"mw",top:nIn/3600,glow:Math.min(1,Math.max(0,(T-1600)/2600)),src:[["in","co2",nIn/3600]],
    end:{in(k,go,m){add(m,"c",r.xHot);add(m,"o2",r.hot.O2);add(m,"o",r.hot.O);go("hot",take(m,"c")?"co":"co2");while(take(m,"o2"))go("hot","o2",.2);while(take(m,"o"))go("hot","o",.3)},        // hot zone: CO, O2 and O of the model
     hot(k,go,m){if(k!=="co"&&k!=="co2")return;add(m,"e",r.xEnd);add(m,"p",r.end.O2);go("out",take(m,"e")?"co":"co2");while(take(m,"p"))go("out","o2",.25)}},                               // after cooling: what is left of them
    tags:[["in","l",[["co2","CO₂",...flow(nIn*M.MW.CO2/1000)]]],["power","s",[["","Heat into the gas",pw,pu]]],[".51","p",[["","Hot zone",fx(T,0),"K"]]],[".77","p",[["","Cooling",sci(q,2),"K/s"]]],
     ["out","r",[["co","CO",...flow(co)],["o2","O₂",...flow(o2)],["co2","CO₂",...flow(co2)]]]]},
   notes:["Rate constants use cm³, mol, s and cal, with R = 1.9872 cal/(mol·K). Reverse rates follow from the equilibrium constants.",
    "Check against the thermal benchmark of the review: at 2000 K the model gives 1.5% conversion and 4.5% efficiency (review: 1.5% and 4.4%); at 3500 K it gives 80% and 47% (review: 80% and 47%).",
    "Measured series: conversion from mass spectrometry of the effluent, efficiency as the authors give it. Highest values: 43.6% conversion at 2.8 L/min and 0.12 bar, 40.3% efficiency at 14 L/min and 0.39 bar. Their flows count at 0 °C: 1 L/min there is 1.09 L/min at 25 °C.",PIO_NOTE]};
 },
 rx:()=>[["Dissociation","CO₂ (+M) ⇌ CO + O (+M)"],["Exchange","CO₂ + O ⇌ CO + O₂"],["Oxygen","O₂ + M ⇌ 2 O + M"],["Net","CO₂ → CO + ½ O₂"]],
 src:[src("mercer","the thermal CO₂ reaction set (supporting information, table S.T1) and the idea of quenching after the plasma"),src("gri","rate parameters of the three reactions"),src("nasa","enthalpy, entropy and equilibrium constants of CO₂, CO, O and O₂"),
  src("review","definitions of specific energy input and energy efficiency, the thermal benchmark and the 60% target"),src("pioneer","the published results of microwave plasmas"),src("wolf","measured efficiency and conversion against pressure, seven flows at 950 W")],
 lim:"Thermal chemistry only, in plug flow: a uniform hot zone, then a linear cooling ramp to 300 K. Not in the model: electron-impact and vibrational kinetics, temperature profiles across the tube, mixing with cold gas, heat recovery and the efficiency of the microwave source. The fourth reaction of the source table, with atomic carbon, is left out.",
 links:[["Chart of published CO₂ plasma results","literature.html#x-plasma"],["Key papers on microwave plasma","literature.html#microwave"],["Three-pass microwave reactor CAD","design-three-pass-mw.html"],["2.45 GHz torch CAD","design-mw-co2-plasma.html"]],
 posts:[li("Our paper in Energy Conversion and Management: plasma-driven CO₂-to-methanol with heat recovery","greenenergy-methanolsynthesis-pemelectrolysis-activity-7470056216363356160-39oI"),
  li("From a voltage knob to real experimental factors, for DBD, pulsed, RF or microwave reactors","plasma-hydrogen-doe-activity-7489348946721591296-Ugtr")]};

/* =========================================================== 5. gliding arc */
export const DH_REV=283; // kJ/mol, the value of the review
const ga={id:"ga",n:"Gliding arc",page:"tool-gliding-arc-co2.html",c:"var(--t-plasma)",
 kick:"Process metrics",
 lede:"In a gliding arc only part of the gas passes through the arc. Set the power, the flow and the conversion of the gas that does pass; the calculator gives the overall conversion, the specific energy input and the energy efficiency with the definitions of the plasma literature.",
 groups:[
  {h:"Operation",inputs:[
   {id:"P",l:"Plasma power",u:"W",min:100,max:2000,step:25,def:500,d:0,play:1},
   {id:"Q",l:"CO₂ flow at 25 °C, 1 atm",u:"L/min",min:1,max:40,step:0.5,def:10,d:1}]},
  {h:"Reactor",inputs:[
   {id:"geo",l:"Geometry",opts:[["flat","Planar blades"],["gap","Vortex plasmatron"]],def:"gap"},
   {id:"xa",l:"Conversion of the gas in the arc",u:"%",min:0,max:100,step:1,def:25,d:0}]}],
 run(v){
  const f=v.geo==="gap"?0.4:0.2,x=f*v.xa/100,m=M.plasmaMetrics({P_W:v.P,Q_Lmin:v.Q,x,dH:DH_REV}),ok=m.eff<=1;
  const xMax=Math.min(f,m.seiMol/DH_REV),co=m.nIn*x*M.MW.CO/1000;
  return {
   warn:ok?null:"This point would store more energy in CO than the plasma supplies. Lower the conversion or raise the power.",
   tiles:[
    {l:"Overall CO₂ conversion",v:pc(x,1),u:"%",s:`${fx(100*f,0)}% of the gas passes the arc`},
    {l:"Energy efficiency",v:ok?pc(m.eff,1):"–",u:"%"},
    {l:"Specific energy input",v:fx(m.sei,2),u:"kJ/L",s:`${fx(m.seiEv,2)} eV per molecule`},
    {l:"Energy per CO molecule",v:x>0&&ok?fx(m.ecEv,2):"–",u:"eV",s:x>0&&ok?`${sg(m.ec,3)} kJ/mol`:""},
    {l:"CO produced",v:flow(co)[0],u:flow(co)[1]},
    {l:"Conversion ceiling",v:fx(100*f,0),u:"%",s:"if all gas in the arc converts"}],
   balance:{in:[["CO₂",...flow(m.nIn*M.MW.CO2/1000)],["Plasma power",...power(v.P/1000)]],out:[["CO",...flow(co)],["O₂",...flow(m.nIn*x/2*M.MW.O2/1000)],["CO₂ not converted",...flow(m.nIn*(1-x)*M.MW.CO2/1000)]]},
   stage:{scene:v.geo==="gap"?"ga-gap":"ga-flat",top:m.nIn/3600,glow:Math.min(1,Math.log10(v.P/50)/1.6),src:[["in","co2",m.nIn/3600]],
    end:{in(k,go,c){if(v.geo==="gap"){go("vor",k);return}this.vor(k,go,c)},
     vor(k,go,c){add(c,"f",f);if(!take(c,"f")){c.b=!c.b;go(v.geo==="gap"?"by":c.b?"by1":"by2","co2");return}     // this share of the gas passes the arc
      add(c,"x",v.xa/100);if(take(c,"x")){go("arc","co2",0,"co");add(c,"o",.5);if(take(c,"o"))go("arc","o2",.5)}else go("arc","co2")},
     arc(k,go){go("out",k)},by(k,go){go("out",k)},by1(k,go){go("out",k)},by2(k,go){go("out",k)}},
    tags:[["in","l",[["co2","CO₂",...flow(m.nIn*M.MW.CO2/1000)]]],["power",v.geo==="gap"?"e st":"s",[["","Plasma power",...power(v.P/1000)]]],[".5","p",[["","Gas through the arc",fx(100*f,0),"%"]]],
     ["out","r",[["co","CO",...flow(co)],["o2","O₂",...flow(m.nIn*x/2*M.MW.O2/1000)],["co2","CO₂",...flow(m.nIn*(1-x)*M.MW.CO2/1000)]]]]},
   charts:[{id:"map",t:"Energy efficiency against conversion",sub:`At ${fx(m.sei,2)} kJ/L, the efficiency rises in a straight line with conversion`,x:{l:"Overall CO₂ conversion (%)",min:0,max:50,d:1},y:{l:"Energy efficiency (%)",min:0,max:100,d:1},
    lines:[{n:"This power and flow",c:0,pts:range(0,100*xMax,21).map(c=>[c,c*DH_REV/m.seiMol])}],
    refs:[{y:60,l:"Efficiency target, 60%"},{x:100*f,l:`Gas through the arc, ${fx(100*f,0)}%`}],
    band:{x0:0,x1:15,y0:40,y1:50,l:"Most results, review of 2017"},scat:pioneer("gda"),
    now:ok?{x:100*x,y:100*m.eff,l:`${pc(m.eff,1)}%`}:null}],
   eqs:[
    {l:"Overall conversion",e:"χ = (share of gas in the arc) × (conversion in the arc)",v:`${pc(x,1)}%`},
    {l:"Specific energy input",e:"SEI (kJ/L) = power (kW) / flow (L/min) × 60",v:`${fx(m.sei,2)} kJ/L`},
    {l:"",e:"SEI (eV per molecule) = SEI (kJ/L) × 0.254",v:`${fx(m.seiEv,2)} eV`},
    {l:"Energy efficiency",e:"η = χ · ΔH°(298 K) / SEI,  ΔH° = 283 kJ/mol",v:ok?`${pc(m.eff,1)}%`:"–"},
    {l:"Energy cost",e:"EC = SEI / χ",v:x>0?`${sg(m.ec,3)} kJ/mol`:"–"}],
   notes:[PIO_NOTE]};
 },
 rx:()=>[["Net","CO₂ → CO + ½ O₂,  ΔH°(298 K) = +283 kJ/mol"]],
 src:[src("review","definitions of SEI, efficiency and energy cost; about 20% of the gas processed by planar blades and about 40% in the plasmatron; most results at 40 to 50% efficiency with less than 15% conversion; the 60% target"),src("pioneer","the published results of gliding arcs")],
 lim:"The calculator does not predict the conversion inside the arc; you set it. The review reports that electron-impact dissociation of vibrationally excited CO₂ dominates there and that recombination of CO with O limits the conversion, which takes a plasma-kinetics model.",
 links:[["Chart of published CO₂ plasma results","literature.html#x-plasma"],["Key papers on gliding arcs","literature.html#gliding-arc"],["Reverse-vortex gliding arc head CAD","design-reverse-vortex-gap.html"],["Five-node plasmatron CAD","design-mrgap-five-node.html"],["Planar gliding arc reactor CAD","design-planar-rev-b.html"],["Rapid cooling and heat recovery project","project-co2-to-co-heat-recovery.html"]],
 posts:[li("A course on plasma gas conversion for CCU by Annemie Bogaerts","capture-academy-activity-7399120050282115072-EDWo")]};

/* =========================================================== 6. DBD plasma */
const dbd={id:"dbd",n:"DBD plasma",page:"tool-dbd-plasma-ammonia.html",c:"var(--t-plasma)",stop:"dbd",
 kick:"Reduced field and ammonia loop",
 lede:"Two calculations from my own codes. The first gives the reduced electric field in a discharge gap, the quantity that sets the electron kinetics. The second is the mass and energy balance of a plasma ammonia loop on the design basis of my polygeneration study.",
 groups:[
  {h:"Discharge gap",inputs:[
   {id:"V",l:"Voltage across the gas gap",u:"kV",min:1,max:30,step:0.5,def:10,d:1},
   {id:"d",l:"Gap width",u:"mm",min:0.5,max:10,step:0.1,def:2,d:1},
   {id:"p",l:"Pressure",u:"kPa",min:10,max:200,step:1,def:101,d:0},
   {id:"T",l:"Gas temperature",u:"K",min:300,max:1000,step:10,def:300,d:0}]},
  {h:"Plasma ammonia loop",inputs:[
   {id:"feed",l:"Feed, H₂ : N₂ = 3 : 1",u:"NL/min",min:1000,max:50000,step:100,def:24900,d:0},
   {id:"sei",l:"Specific energy input",u:"kJ/L",min:1,max:50,step:0.5,def:15,d:1,play:1},
   {id:"X",l:"Single-pass conversion",u:"%",min:1,max:30,step:0.5,def:10,d:1}]}],
 run(v){
  const rf=M.reducedField({V_kV:v.V,gap_mm:v.d,p_kPa:v.p,T:v.T}),a=M.dbdAmmonia({feed_NLmin:v.feed,sei_kJL:v.sei,X:v.X/100});
  const ecAt=X=>v.sei*M.NL*1000/(3600*0.5*X*M.MW.NH3),[pw,pu]=power(a.P),LHV=5.17;
  return {
   tiles:[
    {l:"Reduced field E/N",v:sg(rf.Td,3),u:"Td",s:"1 Td = 10⁻²¹ V·m²"},
    {l:"Ammonia",v:flow(a.mNH3)[0],u:flow(a.mNH3)[1]},
    {l:"Energy per kg ammonia",v:sg(a.ec,3),u:"kWh/kg",s:`${sg(a.ec/LHV,3)} times its heating value`},
    {l:"Plasma power",v:pw,u:pu},
    {l:"Electric field",v:sg(rf.E/1e5,3),u:"kV/cm"},
    {l:"Gas number density",v:sci(rf.N,3),u:"m⁻³"},
    {l:"Recycle ratio",v:sg(a.recycle,3),u:"",s:"unconverted gas per converted gas"},
    {l:"Hydrogen bound",v:flow(a.mNH3*a.h2PerKg)[0],u:flow(a.mNH3*a.h2PerKg)[1],s:"0.178 kg per kg ammonia"}],
   balance:{in:[["Hydrogen in the feed",...flow(a.nH2*M.MW.H2)],["Nitrogen in the feed",...flow(a.nN2*M.MW.N2)],["Plasma power",pw,pu]],
    out:[["Ammonia",...flow(a.mNH3)],["Unconverted gas to recycle",...flow((1-v.X/100)*(a.nH2*M.MW.H2+a.nN2*M.MW.N2))]]},
   stage:{scene:"dbd",top:(a.nH2+a.nN2)/3.6,glow:Math.min(1,Math.max(.1,Math.log10(a.P/5)/2.6)),src:[["in","h2",a.nH2/3.6],["in","n2",a.nN2/3.6]],
    end:{in(k,go,m){if(k==="h2"){add(m,"h",v.X/100);if(take(m,"h"))add(m,"a",2/3);else go("mid",k);while(take(m,"a"))go("mid","nh3")}else{add(m,"n",v.X/100);if(!take(m,"n"))go("mid",k)}},   // N2 + 3 H2 -> 2 NH3 for the converted share
     mid(k,go){go(k==="nh3"?"nh3":"rec",k,.9)}},
    tags:[["in","l",[["h2","H₂",...flow(a.nH2*M.MW.H2)],["n2","N₂",...flow(a.nN2*M.MW.N2)]]],["power","e st",[["","Plasma power",pw,pu]]],[".4","p",[["","Reduced field in the gap",sg(rf.Td,3),"Td"]]],
     ["rec","r",[["","To recycle",...flow((1-v.X/100)*(a.nH2*M.MW.H2+a.nN2*M.MW.N2))]]],["nh3","r",[["nh3","NH₃",...flow(a.mNH3)]]]]},
   charts:[
    {id:"ec",t:"Plasma energy per kg of ammonia",sub:`The line: your ${fx(v.sei,1)} kJ/L at any conversion. Marks: ${NH3.rev.length} published results from a review of 2023. Both scales are logarithmic`,x:{l:"Conversion, or ammonia yield (%)",min:0.03,max:30,log:true,decades:true,f:x=>sg(x,2),tf:x=>sg(x,1)},y:{l:"Energy (kWh/kg NH₃)",min:1,max:10000,log:true,decades:true,f:x=>sg(x,3),tf:x=>fx(x,0)},
     lines:[{n:"At your energy input",c:0,pts:range(Math.log10(.03),Math.log10(30),40).map(e=>10**e).map(X=>[X,ecAt(X/100)])}],scat:{sets:[[1,"Published, with a catalyst or packing",NH3.rev]],cap:"Published results (Hosseini 2023, table 1)",say:(x,y)=>`${sg(x,3)}% yield, ${sg(y,3)} kWh/kg`},
     refs:[{y:LHV,l:"Heating value of ammonia, 5.17 kWh/kg"}],now:{x:v.X,y:a.ec,l:`${sg(a.ec,3)} kWh/kg`}},
    {id:"nh3",t:"Measured energy against energy input",sub:`${NH3.p.length+NH3.c.length} measurements from three open datasets, all at 40 mL/min with one part nitrogen to three parts hydrogen. The line: your ${fx(v.X,1)}% conversion. The vertical scale is logarithmic`,x:{l:"Specific energy input (kJ/L)",min:0,max:v.sei>25?50:25,d:1},y:{l:"Energy (kWh/kg NH₃)",min:a.ec<10?1:10,max:10000,log:true,decades:true,f:x=>sg(x,3),tf:x=>fx(x,0)},
     lines:[{n:"At your conversion",c:0,pts:range(1,50,99).map(s=>[s,ecAt(v.X/100)*s/v.sei])}],scat:{sets:[[0,"Measured, plasma only",NH3.p],[1,"Measured, with a catalyst",NH3.c]],cap:"Measured results of three open datasets",say:(x,y)=>`${sg(y,3)} kWh/kg at ${sg(x,3)} kJ/L`},now:{x:v.sei,y:a.ec,l:`${sg(a.ec,3)} kWh/kg`}}],
   eqs:[
    {l:"Number density",e:"N = p / (k_B · T)",v:`${sci(rf.N,3)} m⁻³`},
    {l:"Electric field",e:"E = V / d",v:`${sg(rf.E/1e5,3)} kV/cm`},
    {l:"Reduced field",e:"E/N in townsend,  1 Td = 10⁻²¹ V·m²",v:`${sg(rf.Td,3)} Td`},
    {l:"Plasma power",e:"P (kW) = SEI (kJ/L) × feed (L/min) / 60",v:`${pw} ${pu}`},
    {l:"Ammonia",e:"ṅ(NH₃) = ⅔ · X · ṅ(H₂)",v:`${flow(a.mNH3).join(" ")}`},
    {l:"Recycle ratio",e:"(1 − X) / X",v:sg(a.recycle,3)}],
   notes:["My toolkit asks for the voltage across the gas gap, not the supply voltage: the dielectric barriers take part of it.",
    "Design basis in my code: 24,904 NL/min feed, 10% single-pass conversion and 15 kJ/L, which gives 56.8 kg/h of ammonia at 109.7 kWh/kg. These are the inputs of the study, not measured values.",
    "Published results: from table 1 of the review, the rows that name a yield and whose energy yield and energy cost agree. The best of them, 35.7 g/kWh, is 28 kWh per kg. Measured results: energy from the ammonia concentration, the flow and the plasma power, with 24.5 L/mol, the formula of the papers."]};
 },
 rx:()=>[["Ammonia synthesis","N₂ + 3 H₂ ⇌ 2 NH₃"]],
 src:[src("toolkit","equations of the discharge gap"),src("codeNH3","design basis and balance of the ammonia loop, and the heating value of ammonia used in it"),src("ecmNH3","the published study this loop belongs to"),src("hosseini","twelve published results with catalysts or packings"),src("sun","twelve measurements with plasma only at 1, 2 and 3 bar"),src("feng","twenty measurements with nickel foam electrodes"),src("vodlan","24 measurements, with porous supports, with nickel oxide on them and with plasma only")],
 lim:"Conversion and specific energy input are inputs, not predictions. The loop is a mass and energy balance; the plasma chemistry itself is not modelled here.",
 links:[["Key papers on ammonia with plasma","literature.html#plasma-ammonia"],["Key papers on barrier discharges","literature.html#dbd"],["Tubular DBD reactor CAD","design-tubular-dbd.html"],["18-cell DBD module CAD","design-dbd-module-rev2.html"],["Polygeneration and ammonia paper","project-geothermal-plasma-ammonia.html"]],
 posts:[li("From a voltage knob to real experimental factors","plasma-hydrogen-doe-activity-7489348946721591296-Ugtr"),
  li("Our paper on PEM electrolysis and non-thermal plasma ammonia synthesis","geothermal-to-ntp-plasma-activity-7438143763207573504-7dS0"),
  li("A three-dimensional reconstruction of a multi-layer DBD reactor module for plasma water splitting","plasmachemistry-dbd-reactordesign-activity-7510271837495513088-WQrY"),
  li("Exploring Sustainable CO2 Decomposition Techniques","co2conversion-plasmatechnology-sustainabilitymatters-activity-7100368578293428224-KiDr")]};

/* =========================================================== 7. CO2 capture */
// MWh per tonne of CO2 from coal flue gas, compression to 150 bar included (Rochelle 2009)
const AMINE=[[0.51,"Design of 2001, 20% MEA (Rochelle 2009)"],[0.37,"Design of 2006, 30% MEA (Rochelle 2009)"],[0.24,"Concentrated piperazine, stripper at 150 °C (Rochelle 2009)"],[0.11,"Theoretical minimum with compression to 150 bar (Rochelle 2009)"]];
const yTxt=y=>y<0.000995?[String(+(y*1e6).toPrecision(2)),"ppm"]:[String(+(100*y).toPrecision(2)),"%"];
const cc={id:"cc",n:"CO₂ capture",page:"tool-co2-capture-minimum-work.html",c:"var(--t-co2)",stop:"col",
 kick:"Thermodynamic minimum",
 lede:"The least work any process needs to take CO₂ out of a gas, from the Gibbs energy of mixing of ideal gases. It shows why capture from air costs more work per molecule than capture from flue gas, and it sets the floor under every capture process.",
 groups:[
  {h:"Gas",inputs:[
   {id:"ly",l:"CO₂ in the feed gas",min:-3.398,max:-0.522,step:0.004,def:-0.922,fmt:x=>yTxt(10**x),play:1},
   {id:"T",l:"Temperature",u:"°C",min:0,max:60,step:1,def:25,d:0},
   {id:"lF",l:"Feed gas flow",min:2,max:5,step:0.05,def:4,fmt:x=>[sg(10**x,2),"kmol/h"]}]},
  {h:"Separation",inputs:[
   {id:"cap",l:"Share of the CO₂ captured",u:"%",min:50,max:99,step:1,def:90,d:0},
   {id:"pur",l:"Purity of the CO₂ product",u:"%",min:90,max:99.9,step:0.1,def:99,d:1}]}],
 run(v){
  const y=10**v.ly,T=v.T+273.15,F=10**v.lF,o={capture:v.cap/100,purity:v.pur/100,T},r=M.minWork({y,...o});
  const n=F*y*o.capture,m=n*M.MW.CO2,P=r.perMol*n*1000/3600,[pw,pu]=power(P),[yb,ybu]=yTxt(r.yB);
  const ys=range(Math.log10(4e-4),Math.log10(0.3),59).map(e=>10**e);
  return {
   tiles:[
    {l:"Minimum work",v:fx(r.perMol,1),u:"kJ/mol CO₂"},
    {l:"Per tonne of CO₂",v:fx(r.kWhPerT,0),u:"kWh/t",s:`${fx(r.kWhPerT*3.6/1000,2)} GJ/t`},
    {l:"CO₂ captured",v:flow(m)[0],u:flow(m)[1]},
    {l:"Minimum power",v:pw,u:pu},
    {l:"CO₂ in the treated gas",v:yb,u:ybu},
    {l:"CO₂ product stream",v:sg(n/o.purity,3),u:"kmol/h",s:`${fx(v.pur,1)}% CO₂`}],
   balance:{in:[["Feed gas",sg(F,3),"kmol/h"],["CO₂ in the feed",...flow(F*y*M.MW.CO2)],["Work, at least",pw,pu]],out:[["CO₂ captured",...flow(m)],["CO₂ in the treated gas",...flow(F*y*(1-o.capture)*M.MW.CO2)]]},
   stage:{scene:"cc",top:F/3.6,note:"The rest of the feed gas is drawn as nitrogen. The numbers of molecules follow the molar flows; sizes and speeds are not to scale.",src:[["in","n2",F*(1-y)/3.6],["in","co2",F*y/3.6]],
    end:{in(k,go,m){if(k!=="co2"){go("col",k);return}add(m,"c",o.capture);if(!take(m,"c")){go("col",k);return}go("co2",k,2.2);add(m,"i",1/o.purity-1);while(take(m,"i"))go("co2","n2",2.6)},col(k,go){go("lean",k)}},   // the captured share leaves over the second column
    tags:[["in","l",[["co2","CO₂",...yTxt(y)],["","",oneIn(y),""]]],["lean","r",[["","Treated gas",yb,ybu+" CO₂"]]],["co2","r",[["co2","CO₂",...flow(m)]]],["work","s st big",[["","Work, at least",pw,pu]]]]},
   charts:[{id:"wmin",t:"Minimum work and published designs",sub:`Line: the minimum at ${fx(v.cap,0)}% capture, ${fx(v.pur,1)}% purity and ${fx(v.T,0)} °C. Both scales are logarithmic`,
    x:{l:"CO₂ in the feed gas",min:4e-4,max:0.3,log:true,f:x=>yTxt(x).join(x<0.000995?" ":"")},y:{l:"Work (kJ/mol CO₂)",min:1,max:1000,log:true,d:1},
    lines:[{n:"Minimum work",c:0,pts:ys.map(x=>[x,M.minWork({y:x,...o}).perMol])}],
    dots:[{n:"Amine scrubbing of coal flue gas, with compression",c:1,shape:"d",pts:AMINE.map(([w,n])=>[.12,w*M.MW.CO2*3.6,n])},{n:"Estimate for capture from air",c:2,shape:"d",pts:[[4e-4,400,"Air capture at 5% second-law efficiency (House et al. 2011)"]]}],now:{x:y,y:r.perMol,l:`${fx(r.perMol,1)} kJ/mol`}}],
   eqs:[
    {l:"Minimum work",e:"W = RT [ n(B) Σ y ln y + n(C) Σ y ln y − n(A) Σ y ln y ]",v:`${fx(r.perMol,1)} kJ/mol CO₂`},
    {l:"Streams",e:"A feed gas, B treated gas, C CO₂ product; ideal mixtures at one temperature and pressure",v:""},
    {l:"Treated gas",e:"y(B) = y (1 − capture) / n(B)",v:`${yb} ${ybu}`}],
   notes:["Check against the paper: from 400 ppm down to 200 ppm at 99% purity the formula gives 20.0 kJ/mol; the paper reports about 20 kJ/mol.",
    "The published designs are given in MWh per tonne of CO₂ and include compression to 150 bar: 0.51 (2001, 20% MEA), 0.37 (2006, 30% MEA) and 0.24 (concentrated piperazine), against a theoretical minimum of 0.11. 1 MWh/t is 158 kJ/mol. They stand at 12% CO₂, the paper's value for coal flue gas."]};
 },
 rx:()=>[["Amine, step 1","CO₂ + R₂NH ⇌ R₂NH⁺COO⁻  (zwitterion)"],["Amine, step 2","R₂NH⁺COO⁻ + B ⇌ R₂NCOO⁻ + BH⁺  (a base B takes the proton)"]],
 src:[src("house","the minimum-work equation for one feed split into two ideal product streams, the check value, and the estimate of 400 kJ/mol for capture from air"),src("rochelle","energy use of amine scrubbing designs"),src("versteeg","the zwitterion mechanism for CO₂ with primary and secondary amines")],
 lim:"The line is a lower bound, not the energy use of a real process, and it does not include compression. Absorber kinetics are not modelled: the reactions are shown for the mechanism only, and no rate constant is used.",
 links:[["Key papers on CO₂ capture with amines","literature.html#amines"],["Physics-informed ML for CO₂ capture in amines","project-pinn-co2-amines.html"],["CO₂ research","research.html#co2"]],
 posts:[li("Physics-informed ML for CO2 capture in amines and amine-functionalised solids","physics-informed-machine-learning-for-co%E2%82%82-activity-7464614303640444928-GABS"),
  li("A Deeper Look into CO2 Capture Costs: Modeling & Sensitivity Analysis","co2capture-carbonneutral-sustainability-activity-7217250621433774080--IuI"),
  li("CO2 Capture Simulation & Deep Learning Integration","python-machinelearning-climatechange-activity-7183602135693934592-JJuc"),
  li("Simulation of CO2 absorption by Amine (MEA, MDEA, PZ)","co2-aspenhysys-simulation-activity-7178407684306583553-sASj")]};

export const UNITS=[plant,pem,fc,mw,ga,dbd,cc];
export const defaults=u=>Object.fromEntries(u.groups.flatMap(g=>g.inputs).map(i=>[i.id,i.def]));
