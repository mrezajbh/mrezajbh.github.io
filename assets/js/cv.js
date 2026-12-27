// The lists and the timeline of cv.html. The page comes from the resume page; tools of the site put its script here.
{
const TOP={plasma:["Plasma","var(--t-plasma)"],h2:["Hydrogen and electrochemistry","var(--t-h2)"],co2:["CO2 capture and utilization","var(--t-co2)"],proc:["Process design and techno-economics","var(--t-proc)"],energy:["Energy systems and markets","var(--t-energy)"],other:["Other","var(--t-other)"]};
const SHORT={plasma:"Plasma",h2:"Hydrogen",co2:"CO2",proc:"Process and TEA",energy:"Energy systems",other:"Other"};

const jobs=[
 {t:"PhD Fellow",o:"University of Southern Denmark, Sønderborg, Denmark",w:"Nov 2025 – present",b:["Experimental catalytic synthesis of sustainable fuels and integration of Power-to-X plants with district heating networks.","Operates dielectric barrier discharge (DBD) plasma reactors in the Power-to-X Lab at CIM, SDU Energy Systems.","Ran neutron-imaging experiments on a plasma DBD reactor at the ICON beamline, Paul Scherrer Institute."]},
 {t:"Researcher, doctoral position",o:"Koç University, Istanbul, Türkiye · ProSafe Doctoral Network for Improved Process Safety",w:"Oct 2024 – Sep 2025",b:["Supervised by Prof. Can Erkey and Prof. Erdal Aydin.","Developed an AI-based safety model for electrolysis systems and a Python consequence model for hydrogen tank explosions (fireball, thermal radiation, blast wave, fragments).","Built a semi-empirical model and a DNN-embedded MILP optimization framework for CeO2–TiC/Nafion PEMFC membranes (International Journal of Hydrogen Energy, 2026)."]},
 {t:"Freelance Researcher and Process Engineer",o:"Self-employed, Iran",w:"Apr 2020 – Jun 2024",b:["Process modeling and research projects with Aspen Plus, machine learning, deep neural networks and fuel-cell modeling."]},
 {t:"Science Teacher",o:"High schools, Isfahan, Iran",w:"Jun 2020 – Sep 2023",b:[]},
 {t:"Research Assistant",o:"Shiraz University, Shiraz, Iran",w:"Oct 2018 – Nov 2019",b:["Non-thermal plasma (DBD) CO2 splitting experiments, plasma treatment and EDAX characterization."]}
];

const grants=[
 ["Rapid cooling and heat recovery for electrified CO₂-to-CO conversion at SDU-CIM","Fabrikant Mads Clausens Fond",150000,"Granted 31 Aug 2026","2026-08-31","co2"],
 ["Dual-Injection Microwave Plasma Reactor for CO₂-to-Syngas and Green Methanol Precursors","SDU Climate Cluster",100000,"Granted 1 Mar 2026","2026-03-01","plasma"],
 ["From Char to Benchmark Adsorbent for Carbon Capture, Using Efficient Electrified Microwave Heating for Produce and Regenerate Bio-Based Adsorbents","SDU RIO Commercialisation",75000,"Granted 1 Jun 2026","2026-06-01","co2"],
 ["Electrifying Carbon Transformation: Microwave-Driven CO Production from CO₂ and Green Hydrogen","SDU RIO Commercialisation",75000,"1 Jan 2026 – 31 Dec 2026","2026-01-01","co2"]
];

// [title, authors, journal, volume/pages, year, doi, crossref date, theme]
const pubs=[
 ["Plasma-Driven Carbon dioxide-to-Methanol via Non-thermal Plasma Reverse Water Gas Shift Reactor with Heat Recovery: A 4E Assessment of an Integrated Cogeneration System","M. Jahanbakhsh, M. Piroozmand, A. Khosravi","Energy Conversion and Management","365, 121765","2026","10.1016/j.enconman.2026.121765","2026-06-09","plasma","73.33% energy and 30.34% exergy efficiency, 0.27 kg/s methanol, over 99.8% CO2 capture and a 5.57-year payback."],
 ["Modeling and machine learning driven optimization of performance of CeO2–TiC-enhanced Nafion membranes in PEMFC","M. Jahanbakhsh, E. Aydin, M. Vinothkannan, C. Erkey","International Journal of Hydrogen Energy","238, 154945","2026","10.1016/j.ijhydene.2026.154945","2026-05-07","h2","Best design at 2.0 wt% CeO2–TiC, 90 °C and 100% RH: 0.252 W cm⁻² power density, 51.66% efficiency and about 1.16 × 10⁻⁸ mol cm⁻² s⁻¹ H2 crossover."],
 ["Thermoeconomic evaluation of a geothermal-driven polygeneration system with PEM electrolysis and non-thermal plasma ammonia synthesis","M. Jahanbakhsh, M. Piroozmand, A. Khosravi","Energy Conversion and Management","356, 121347","2026","10.1016/j.enconman.2026.121347","2026-03-12","plasma","40.60% thermal, 16.61% electrical and 42.63% exergy efficiency; baseline levelized cost of ammonia about 7.6 $/kg."],
 ["Co-production of hydrogen, power, and liquid carbon dioxide in an integrated methane partial oxidation plant with zero-direct-emission: Thermodynamic and economic assessment","M. Piroozmand, M. Jahanbakhsh, A. Hafizi","International Journal of Hydrogen Energy","205, 153267","2026","10.1016/j.ijhydene.2025.153267","2026-01-07","proc","From 25 MW of fuel: 1,164 kW net power, 487.5 kg/h H2 and 4,851 kg/h liquid CO2 at 66.03% thermal and 64.58% exergy efficiency; 8.54-year payback."],
 ["Development, simulation, and 4E assessment of a next-generation sorption-enhanced chemical looping system for hydrogen production from hybrid fossil–bio resources","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","Chemical Engineering Research and Design","225, 303–320","2026","10.1016/j.cherd.2025.12.015","2025-12-09","proc","24.96% energy and 22.24% exergy efficiency, 4.5-year payback and an NPV of 1,625 M$."],
 ["4E analysis of a new poly-generation system based on cryogenic biogas upgrading (CBU) with LNG cold energy and near zero emission methanol generation","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","Applied Thermal Engineering","280, 128317","2025","10.1016/j.applthermaleng.2025.128317","2025-09-14","proc","99% CH4 recovery from corn-cob biogas, 22.12% thermal and 51.3% exergy efficiency, 0.00118 kg/kWh specific emission."],
 ["Polyurethane foam: A novel support for metal oxide packing used in the non-thermal plasma decomposition of CO2","H. Taghvaei, E. Pirzadeh, M. Jahanbakhsh, O. Khalifeh, M.R. Rahimpour","Journal of CO2 Utilization","44, 101398","2021","10.1016/j.jcou.2020.101398","2020-12-24","plasma","Certain coatings on the polyurethane-foam packing gave up to 203% enhancement in conversion and energy efficiency."],
 ["Low-Temperature CO2 Splitting in a Noncatalytic Dielectric-Barrier Discharge Plasma: Effect of Operational Parameters with a New Strategy of Experimentation","M.R. Jahanbakhsh, H. Taghvaei, O. Khalifeh, M. Ghanbari, M.R. Rahimpour","Energy & Fuels","34, 14321–14332","2020","10.1021/acs.energyfuels.0c02116","2020-09-28","plasma",""]
];

const pre=[
 ["When Cheap Electricity Is No Longer Cheap: A Market-depth Test for Price-taking Electricity Optimization","M.R. Jahanbakhsh","2026","10.2139/ssrn.7014178","2026-07-20","energy","A 1,000 MWh order moved the clearing price by a median 3.775 €/MWh (95th percentile 17.524); ignoring it understated weekly cost by 8.44%, and the cheapest hour reversed on 42.9% of days."],
 ["Physics-Informed Machine Learning for CO₂ Loading in Aqueous Amines and Adsorption on Amine-Impregnated Solids","M.R. Jahanbakhsh","2026","10.2139/ssrn.6743562","2026-07-29","co2","Leakage-controlled workflow with leave-one-DOI-out validation on the ccs-98 amine benchmark (98 molecules) and a 2025 amine-impregnated adsorbent dataset; XGBoost model spans direct-air capture to flue gas."],
 ["Advances in Fuel Cell Stack Level Correlations and Formulations: A Review of Recent Research","M.R. Jahanbakhsh","2025","10.2139/ssrn.5249582","2025-05-14","h2",""],
 ["Consequence Analysis of a Hydrogen Tank Explosion","M.R. Jahanbakhsh","2025","10.2139/ssrn.5241668","2025-05-07","h2","Python model of fireball size and duration, thermal-radiation footprint, blast-wave decay and fragment trajectories for hydrogen-vessel ruptures."],
 ["Vapor-Liquid Equilibrium Modeling: A Comparative Study Using NRTL, Wilson, and UNIFAC Models","M.R. Jahanbakhsh","2025","10.2139/ssrn.5206429","2025-05-06","proc","NRTL, Wilson and UNIFAC with differential-evolution parameter fitting; P–x–y and x–y diagrams align with experimental data."],
 ["Optimal Renewable Energy System for e-Methanol Production: A Case Study for Denmark","M.R. Jahanbakhsh","2025","10.2139/ssrn.5184752","2025-04-15","energy","Least-cost system of the preprint: 50% wind, 33.3% plasma units, 12.5% solar PV, 3.9% electrolyzers and 0.3% battery, from a Gurobi linear model with seasonal representative days. The public model was corrected in December 2026; sized on all 8,760 hours of 2018 it gives 11.1 GW wind, 8.5 GW solar PV and 4.5 GW plasma units."],
 ["Techno-Economic Analysis of Renewable Energy-Powered Ammonia Production","M.R. Jahanbakhsh","2025","10.2139/ssrn.5166467","2025-03-05","energy","Wind turbines, photovoltaic arrays, electrolyzers, batteries and hydrogen storage, sized for the lowest levelized cost of ammonia (LCOA). With the corrected model of December 2026 it is 792 USD per tonne, or 1,134 to 1,396 EUR with published costs for 2030."],
 ["A Cutting-Edge Approach: Leveraging Deep Learning Sequence Model for Simultaneous CO2 In-Situ Utilization in a Highly Efficient Hydrogen Generation Novel Process","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","2024","10.2139/ssrn.4778877","2024-03-30","co2",""]
];

// [name, first commit, language, description, theme, url]
const G="https://github.com/mrezajbh/";
const P=G+"mrezajbh/blob/main/";
const code=[
 ["Drift–diffusion plasma model","2024-03-19","MATLAB","1D drift–diffusion of electrons and ions in an argon discharge with ionization and recombination.","plasma",G+"Plasma/blob/main/Drift_diffusion_MRJ.m"],
 ["CO2CAPTURE","2024-03-20","Python","CO2 capture cost calculator with sensitivity analysis; techno-economic notebook added Jul 2024.","co2",G+"CO2CAPTURE"],
 ["Compressor sizing and capex","2024-03-20","Python","Compressor sizing and capital-cost estimate across gas properties.","proc",P+"Compressor%20sizing%20and%20capex"],
 ["AspenDeepSeq","2024-03-31","Python","Neural-network and random-forest surrogates trained on Aspen Plus results.","co2",P+"AspenDeepSeq"],
 ["Amine CO2 solubility","2024-04-10","Python","Equilibrium model of CO2 solubility in MDEA/PZ blends.","co2",P+"AmineCO2%20Solubility"],
 ["Separation vessel design","2024-04-13","Python","Interactive L/D sizing of separation vessels.","proc",P+"separation_vessel"],
 ["MEA ion speciation","2024-04-20","Python","Interpolation of MEAH⁺, MEACOO⁻ and HCO3⁻ concentrations from experimental CO2-loaded MEA data.","co2",P+"o2amiveMEA"],
 ["electrolyzermlp","2024-05-17","Jupyter","MLP and LSTM models trained on a 5,000-point simulated PEM electrolyzer dataset.","h2",G+"electrolyzermlp"],
 ["reactor","2024-06-03","Jupyter","Multi-component fuel oxidation reactor simulator with kinetics and adsorption terms.","proc",G+"reactor"],
 ["crossover","2025-08-20","Julia","Hydrogen and oxygen crossover and supersaturation model for PEM electrolyzer membranes.","h2",G+"crossover"],
 ["PEM electrolyzer model","2025-11-13","Python","Advanced PEM water electrolyzer model after Franz et al. (2023) with adaptive mesh refinement and a Jacobian-free Newton–Krylov solver.","h2",P+"pem_electrolyzer_complete.py"],
 ["IPOM_IJHE","2025-12-19","Jupyter","Equipment cost and plant-wide economic analysis for the IPOM process (International Journal of Hydrogen Energy, 2026).","proc",G+"IPOM_IJHE"],
 ["ECM_plama_ammonia","2026-01-15","Jupyter","Equipment sizing for PEM electrolysis plus DBD plasma ammonia synthesis (Energy Conversion and Management, 2026).","plasma",G+"ECM_plama_ammonia"],
 ["ECM_methanol","2026-05-28","Python","Code for the plasma CO2-to-methanol cogeneration paper (Energy Conversion and Management, 2026).","plasma",G+"ECM_methanol"],
 ["Biogas-Power-to-Jet-Fuel","2026-06-26","Python","Techno-economic model of a biogas and alkaline-electrolysis power-to-liquids plant with Fischer–Tropsch jet fuel and district-heat sales.","proc",G+"Biogas-Power-to-Jet-Fuel-"],
 ["OMIE price-maker model v3","2026-06-28","Python","Price-responsive clearing model behind the “When Cheap Electricity Is No Longer Cheap” paper; reproduces v2 byte for byte.","energy",P+"README_v3.md"],
 ["Plasma H₂ Parameter Toolkit","2026-07-30","Python","Links plasma operating points to E/N and electron energy channels with BOLSIG+ and LXCat; CI-tested, MIT licence.","plasma",G+"Plasma"],
 ["aspen-energy-exergy","2026-11-19","Python","Energy and exergy balances from saved Aspen Plus results with ExerPy and TESPy; v0.5.1, GPL-3.0.","proc",G+"aspen-energy-exergy"]
];

const e=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmt=d=>{const[y,m,dd]=d.split("-").map(Number);return MON[m-1]+" "+y};
const bold=a=>e(a).replace(/(M\.\s?(?:R\.\s?)?Jahanbakhsh)/g,"<b>$1</b>");

$("jobs").innerHTML=jobs.map(j=>`<div class="job"><h3>${e(j.t)}</h3><span class="when">${e(j.w)}</span><span class="org">${e(j.o)}</span>${j.b.length?`<ul>${j.b.map(x=>`<li>${e(x)}</li>`).join("")}</ul>`:""}</div>`).join("");

$("grants").innerHTML=grants.map(g=>`<div class="g"><b>${e(g[0])}</b><span class="amt">DKK ${g[2].toLocaleString("en-US")}</span><span class="meta">${e(g[1])} · ${e(g[3])}</span><div class="track"><div class="fill" style="width:${g[2]/1500}%"></div></div></div>`).join("");

$("pubs").innerHTML=pubs.map(p=>`<li><span class="ti">${e(p[0])}</span><span class="au">${bold(p[1])}</span><span class="vn"><i>${e(p[2])}</i> ${e(p[3])} (${e(p[4])}) · <a href="https://doi.org/${e(p[5])}">doi.org/${e(p[5])}</a></span>${p[8]?`<span class="kr">${e(p[8])}</span>`:""}</li>`).join("");
$("pre").innerHTML=pre.map(p=>`<li><span class="ti">${e(p[0])}</span><span class="au">${bold(p[1])}</span><span class="vn"><i>SSRN</i> (${e(p[2])}) · <a href="https://doi.org/${e(p[3])}">doi.org/${e(p[3])}</a></span>${p[6]?`<span class="kr">${e(p[6])}</span>`:""}</li>`).join("");

// code timeline, oldest first, grouped by year
const byYear={};code.forEach(c=>{(byYear[c[1].slice(0,4)]??=[]).push(c)});
$("code").innerHTML=Object.keys(byYear).sort().map(y=>`<div class="yr">${y}</div><ul class="code">${byYear[y].map(c=>`<li style="--c:${TOP[c[4]][1]}"><div class="h"><b><a href="${e(c[5])}">${e(c[0])}</a></b><span class="d">${fmt(c[1])} · ${e(TOP[c[4]][0])}</span><span class="lg">${e(c[2])}</span></div><p>${e(c[3])}</p></li>`).join("")}</ul>`).join("");

// research output timeline
const T0=Date.UTC(2020,0,1),T1=Date.UTC(2027,0,1);
const pos=d=>{const[y,m,dd]=d.split("-").map(Number);return (Date.UTC(y,m-1,dd)-T0)/(T1-T0)*100};
const items=[
 ...pubs.map(p=>({t:p[7],d:p[6],k:"art",n:p[2]+": "+p[0]})),
 ...pre.map(p=>({t:p[5],d:p[4],k:"pre",n:"SSRN: "+p[0]})),
 ...code.map(c=>({t:c[4],d:c[1],k:"cd",n:"Code: "+c[0]})),
 ...grants.map(g=>({t:g[5],d:g[4],k:"grant",n:"Grant: "+g[0]}))
];
const order=["plasma","h2","co2","proc","energy","other"];
const yrs=[2020,2021,2022,2023,2024,2025,2026,2027];
const lanes=order.filter(t=>items.some(i=>i.t===t)).map(t=>{
 const its=items.filter(i=>i.t===t).sort((a,b)=>a.d<b.d?-1:1);
 const placed=[];
 const marks=its.map(i=>{const x=pos(i.d);let lv=0;while(placed.some(p=>p.lv===lv&&Math.abs(p.x-x)<1.7))lv++;placed.push({x,lv});const off=[0,-12,12,-6,6][lv%5];return `<i class="m ${i.k}" style="left:${x.toFixed(2)}%;top:calc(50% + ${off}px);background:${TOP[t][1]}" title="${e(fmt(i.d)+" · "+i.n)}"></i>`}).join("");
 return `<div class="lane"><div class="nm"><i style="background:${TOP[t][1]}"></i>${e(SHORT[t])}</div><div class="trk">${yrs.map(y=>`<span class="yl" style="left:${pos(y+"-01-01")}%"></span>`).join("")}${marks}</div><div class="n">${its.length}</div></div>`;
}).join("");
const per={};items.forEach(i=>{const y=i.d.slice(0,4);per[y]=(per[y]||0)+1});
$("tl").innerHTML=lanes+`<div class="axis"><div></div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${(pos(y+"-07-01")).toFixed(2)}%">${y}</span>`).join("")}</div><div></div></div><div class="axis tot"><div class="nm">Items per year</div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${(pos(y+"-07-01")).toFixed(2)}%"><b>${per[y]||0}</b></span>`).join("")}</div><div class="n">${items.length}</div></div>`;
$("tllead").textContent=`Every article, preprint, code release and grant, placed by date and grouped by research theme: ${per["2020"]||0} items in 2020, ${per["2024"]||0} in 2024, ${per["2025"]||0} in 2025 and ${per["2026"]||0} in 2026.`;

}

/* the language switch of the bar: keeps the choice, closes with Escape and with a click beside it */
{
const lng=document.querySelector(".lng");
if(lng){
 lng.addEventListener("click",e=>{const a=e.target.closest("a[hreflang]");if(a)try{localStorage.setItem("lang",a.hreflang)}catch{}});
 addEventListener("click",e=>{if(!lng.contains(e.target))lng.open=false});
 addEventListener("keydown",e=>{if(e.key==="Escape"&&lng.open){lng.open=false;lng.firstElementChild.focus()}});
}
}
