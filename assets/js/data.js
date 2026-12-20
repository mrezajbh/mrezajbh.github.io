/* Site content. Single source for every page. Facts come from MJ's resume (LinkedIn, Crossref, GitHub, grants MJ confirmed). Edit here to update the site. */
export const SITE = (()=>{
const TOP={plasma:["Plasma","var(--t-plasma)"],h2:["Hydrogen and electrochemistry","var(--t-h2)"],co2:["CO2 capture and utilization","var(--t-co2)"],proc:["Process design and techno-economics","var(--t-proc)"],energy:["Energy systems and markets","var(--t-energy)"],other:["Other","var(--t-other)"]};
const SHORT={plasma:"Plasma",h2:"Hydrogen",co2:"CO2",proc:"Process and TEA",energy:"Energy systems",other:"Other"};

const jobs=[
 {t:"PhD Fellow",o:"University of Southern Denmark, Sønderborg, Denmark",w:"Nov 2025 – present",b:["Experimental catalytic synthesis of sustainable fuels and integration of Power-to-X plants with district heating networks.","Operates dielectric barrier discharge (DBD) plasma reactors in the Power-to-X Lab at CIM, SDU Energy Systems.","Ran neutron-imaging experiments on a plasma DBD reactor at the ICON beamline, Paul Scherrer Institute."]},
 {t:"Researcher, doctoral position",o:"Koç University, Istanbul, Türkiye · ProSafe Doctoral Network for Improved Process Safety",w:"Oct 2024 – Sep 2025",b:["Supervised by Prof. Can Erkey and Prof. Erdal Aydin.","Developed an AI-based safety model for electrolysis systems and a Python consequence model for hydrogen tank explosions (fireball, thermal radiation, blast wave, fragments).","Built a semi-empirical model and a DNN-embedded MILP optimization framework for CeO2–TiC/Nafion PEMFC membranes (International Journal of Hydrogen Energy, 2026)."]},
 {t:"Freelance Researcher and Process Engineer",o:"Self-employed, Iran",w:"Apr 2020 – Jun 2024",b:["Process modeling and research projects with Aspen Plus, machine learning, deep neural networks and fuel-cell modeling."]},
 {t:"Science Teacher",o:"High schools, Isfahan, Iran",w:"Jun 2020 – Sep 2023",b:[]},
 {t:"Research Assistant",o:"Shiraz University, Shiraz, Iran",w:"Oct 2018 – Nov 2019",b:["Non-thermal plasma (DBD) CO2 splitting experiments, plasma treatment and EDAX characterization."]}
];

/* Grants are shown only on the CV page (cv.html), as MJ asked on 19 Dec 2026. No other page renders this list; it is kept here so data.js stays in sync with the resume. */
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
 ["Optimal Renewable Energy System for e-Methanol Production: A Case Study for Denmark","M.R. Jahanbakhsh","2025","10.2139/ssrn.5184752","2025-04-15","energy","Least-cost system: 50% wind, 33.3% plasma units, 12.5% solar PV, 3.9% electrolyzers and 0.3% battery, from a Gurobi linear model with seasonal representative days."],
 ["Techno-Economic Analysis of Renewable Energy-Powered Ammonia Production","M.R. Jahanbakhsh","2025","10.2139/ssrn.5166467","2025-03-05","energy","LCOA of 103.79 USD/ton with 212,923 kW wind, 85,169 kW solar, 145,370 kW electrolyzer, 19,096 kWh battery and 237,339 kg H2 storage."],
 ["A Cutting-Edge Approach: Leveraging Deep Learning Sequence Model for Simultaneous CO2 In-Situ Utilization in a Highly Efficient Hydrogen Generation Novel Process","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","2024","10.2139/ssrn.4778877","2024-03-30","co2",""]
];

// [name, first commit, language, description, theme, url]
const G="https://github.com/mrezajbh/";
const P=G+"mrezajbh/blob/main/";
const code=[
 ["tradefundcrypto","2023-04-01","Python","Crypto trading script that weighs fundamental parameters.","other",G+"tradefundcrypto"],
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

const profile={
 name:"Mohammadreza Jahanbakhsh",
 role:"PhD Fellow, University of Southern Denmark (SDU)",
 focus:"Non-thermal plasma, CO2 capture and utilization, and electrolysis systems for green hydrogen and Power-to-X.",
 summary:"Chemical engineer and PhD fellow at SDU working on Power-to-X systems. Master's research at Shiraz University covered catalyst synthesis and CO2 decomposition in a plasma reactor. Works across process simulation (ANSYS FLUENT, COMSOL, Aspen, AutoCAD Plant 3D) and Python, including convolutional recurrent neural networks (CRNN) and physics-informed neural networks (PINN). Has published multiple journal papers and presented at international conferences.",
 location:"Sønderborg, Denmark",
 links:[
  ["LinkedIn","mohammadreza-jahanbakhsh","https://www.linkedin.com/in/mohammadreza-jahanbakhsh-9972001a7"],
  ["Google Scholar","gFLbyOYAAAAJ","https://scholar.google.com/citations?user=gFLbyOYAAAAJ&hl=en"],
  ["ORCID","0000-0001-5876-6189","https://orcid.org/0000-0001-5876-6189"],
  ["ResearchGate","Mohammad-Jahanbakhsh-2","https://www.researchgate.net/profile/Mohammad-Jahanbakhsh-2"],
  ["GitHub","mrezajbh","https://github.com/mrezajbh"]
 ],
 // direct contact: shown on the Contact page and in the home page's contact list, after the profiles (not in the footer, not on the CV).
 // [label, text shown, link, action]. WhatsApp link per WhatsApp's help page "How to use click to chat": https://wa.me/<full number in international format, digits only>.
 chat:[
  ["WhatsApp","+45\u00a057\u00a070\u00a023\u00a083","https://wa.me/4557702383","Open chat"]
 ],
 stats:[["8","journal articles, 4 as first author"],["8","SSRN preprints and reviews"],["12","public GitHub repositories"]]
};

const education=[
 ["PhD","Faculty of Engineering, University of Southern Denmark","Nov 2025 – present"],
 ["MEng, Chemical Engineering","Shiraz University","Jan 2017 – Nov 2020"],
 ["BE, Chemical Engineering","Sirjan University of Technology, grade A","Oct 2012 – Sep 2016"]
];

const skills=[
 ["Research areas",["Non-thermal plasma","DBD reactors","Microwave plasma","CO2 capture and utilization","PEM electrolysis","PEM fuel cells","Power-to-X","Methanol synthesis","Ammonia synthesis","4E assessment","Hydrogen safety","Electricity markets"]],
 ["Simulation and CAD",["Aspen Plus","Aspen HYSYS","Aspen Adsorption","COMSOL","ANSYS FLUENT","AutoCAD Plant 3D","FreeCAD","COMFAR"]],
 ["Programming and ML",["Python","Julia","MATLAB","TensorFlow / Keras","scikit-learn","Gurobi","Deep neural networks","LSTM","CRNN","PINN","XGBoost","DNN-embedded MILP","BOLSIG+ / LXCat","ExerPy / TESPy"]],
 ["Laboratory",["Plasma reactor operation","Plasma treatment","Catalyst synthesis","EDAX","Neutron imaging"]]
];
const courses=[
 ["Plasma gas conversion for CCU, Prof. Annemie Bogaerts","CAPTURE Academy"],
 ["Building and Deploying Deep Learning Applications with TensorFlow","LinkedIn Learning"],
 ["Researcher Academy certificate",""],
 ["Advanced Grammar","LinkedIn Learning"]
];
const languages=[["Persian","Native or bilingual"],["English","Professional working proficiency"]];

/* Projects. To add a project: copy one object, give it a new unique id, and fill in the fields.
   The second sentence of the microwave, neutron imaging and CO2-to-CO summaries is MJ's own description (2026-12-20): keep it when the list is synced with the resume.
   sections: [{h:"Heading", p:["paragraph", ...], img:"assets/img/file.jpg", cap:"caption"}] for the detailed write-up.
   model: which 3D component to show on the project page: dbd | mw | pem | col | none. */
const projects=[
 {id:"plasma-co2-methanol",title:"Plasma-driven CO2-to-methanol cogeneration",theme:"plasma",year:"2026",model:"dbd",
  summary:"Non-thermal plasma reverse water gas shift reactor with heat recovery, integrated in a cogeneration system and assessed on energy, exergy, economic and environmental (4E) criteria.",
  results:["73.33% energy and 30.34% exergy efficiency","0.27 kg/s methanol","over 99.8% CO2 capture","5.57-year payback"],
  outputs:[["Energy Conversion and Management 365, 121765 (2026)","https://doi.org/10.1016/j.enconman.2026.121765"],["Code: ECM_methanol","https://github.com/mrezajbh/ECM_methanol"]],sections:[]},
 {id:"geothermal-plasma-ammonia",title:"Geothermal polygeneration with PEM electrolysis and plasma ammonia",theme:"plasma",year:"2026",model:"pem",
  summary:"Thermoeconomic evaluation of a geothermal-driven polygeneration system that combines PEM electrolysis with non-thermal plasma ammonia synthesis.",
  results:["40.60% thermal efficiency","16.61% electrical efficiency","42.63% exergy efficiency","baseline levelized cost of ammonia about 7.6 $/kg"],
  outputs:[["Energy Conversion and Management 356, 121347 (2026)","https://doi.org/10.1016/j.enconman.2026.121347"],["Code: ECM_plama_ammonia","https://github.com/mrezajbh/ECM_plama_ammonia"]],sections:[]},
 {id:"microwave-plasma-reactor",title:"Dual-injection microwave plasma reactor",theme:"plasma",year:"2026",model:"mw",
  summary:"Dual-injection microwave plasma reactor for CO₂-to-syngas and green methanol precursors. The work covers methane and CO₂ reforming to syngas, O₂ adsorption and an online gas analysis system.",
  results:[],outputs:[],sections:[]},
 {id:"multilayer-dbd-module",title:"Multi-layer DBD module for plasma water splitting",theme:"plasma",year:"",model:"dbd",
  summary:"FreeCAD design of a multi-layer dielectric barrier discharge module for plasma water splitting; STEP file released openly.",
  results:["175 parts","36 discharge gaps","about 3.67 L active volume"],outputs:[],sections:[]},
 {id:"neutron-imaging-psi",title:"Neutron imaging of a plasma DBD reactor",theme:"plasma",year:"",model:"dbd",
  summary:"Plasma DBD reactor experiments at the ICON (Imaging with Cold Neutrons) beamline, Paul Scherrer Institute. The neutron imaging was for the reduction of iron ore to iron with hydrogen in a cold plasma.",
  results:[],outputs:[],sections:[]},
 {id:"pemfc-ceo2-tic",title:"Machine-learning optimization of CeO2–TiC/Nafion PEMFC membranes",theme:"h2",year:"2026",model:"pem",
  summary:"Semi-empirical model and a DNN-embedded MILP optimization framework for CeO2–TiC-enhanced Nafion membranes in PEM fuel cells, developed at Koç University.",
  results:["Best design at 2.0 wt% CeO2–TiC, 90 °C and 100% RH","0.252 W cm⁻² power density","51.66% efficiency","about 1.16 × 10⁻⁸ mol cm⁻² s⁻¹ H2 crossover"],
  outputs:[["International Journal of Hydrogen Energy 238, 154945 (2026)","https://doi.org/10.1016/j.ijhydene.2026.154945"]],sections:[]},
 {id:"hydrogen-tank-explosion",title:"Consequence analysis of a hydrogen tank explosion",theme:"h2",year:"2025",model:"none",
  summary:"Python model of fireball size and duration, thermal-radiation footprint, blast-wave decay and fragment trajectories for hydrogen-vessel ruptures.",
  results:[],outputs:[["SSRN preprint (2025)","https://doi.org/10.2139/ssrn.5241668"]],sections:[]},
 {id:"co2-to-co-heat-recovery",title:"Rapid cooling and heat recovery for electrified CO₂-to-CO",theme:"co2",year:"2026",model:"none",
  summary:"Rapid cooling and heat recovery for electrified CO₂-to-CO conversion at SDU-CIM. CO₂ is converted to CO in a gliding arc plasma, as an efficient way to produce syngas and, as the next step, jet fuel.",
  results:[],outputs:[],sections:[]},
 {id:"pinn-co2-amines",title:"Physics-informed ML for CO₂ capture in amines",theme:"co2",year:"2026",model:"col",
  summary:"Leakage-controlled workflow with leave-one-DOI-out validation on the ccs-98 amine benchmark (98 molecules) and a 2025 amine-impregnated adsorbent dataset; XGBoost model spans direct-air capture to flue gas.",
  results:[],outputs:[["SSRN preprint (2026)","https://doi.org/10.2139/ssrn.6743562"]],sections:[]},
 {id:"market-depth-electricity",title:"Market-depth test for price-taking electricity optimization",theme:"energy",year:"2026",model:"none",
  summary:"Price-responsive clearing model behind the paper “When Cheap Electricity Is No Longer Cheap: A Market-depth Test for Price-taking Electricity Optimization”.",
  results:["1,000 MWh order moved the clearing price by a median 3.775 €/MWh (95th percentile 17.524)","ignoring it understated weekly cost by 8.44%","the cheapest hour reversed on 42.9% of days"],
  outputs:[["SSRN preprint (2026)","https://doi.org/10.2139/ssrn.7014178"],["Code: OMIE price-maker model v3","https://github.com/mrezajbh/mrezajbh/blob/main/README_v3.md"]],sections:[]},
 {id:"aspen-energy-exergy",title:"aspen-energy-exergy Python package",theme:"proc",year:"2026",model:"none",
  summary:"Energy and exergy balances from saved Aspen Plus results with ExerPy and TESPy; v0.5.1, GPL-3.0.",
  results:[],outputs:[["GitHub: aspen-energy-exergy","https://github.com/mrezajbh/aspen-energy-exergy"]],sections:[]}
];

return {TOP,SHORT,jobs,grants,pubs,pre,code,profile,education,skills,courses,languages,projects};
})();
