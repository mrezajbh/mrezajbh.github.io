import{$D,$P,$Z}from"./i18n.js";// The lists and the timeline of cv.html. The page comes from the resume page; tools of the site put its script here.
{
const TOP={plasma:["Plasma","var(--t-plasma)"],h2:["Brint og elektrokemi","var(--t-h2)"],co2:["Fangst og anvendelse af CO2","var(--t-co2)"],proc:["Procesdesign og teknoøkonomi","var(--t-proc)"],energy:["Energisystemer og markeder","var(--t-energy)"],other:["Andet","var(--t-other)"]};
const SHORT={plasma:"Plasma",h2:"Brint",co2:"CO2",proc:"Processer og teknoøkonomi",energy:"Energisystemer",other:"Andet"};

const jobs=[
 {t:"Ph.d.-stipendiat",o:"Syddansk Universitet, Sønderborg, Danmark",w:"nov. 2025 – nu",b:["Eksperimentel katalytisk syntese af bæredygtige brændstoffer og integration af Power-to-X-anlæg med fjernvarmenet.","Driver plasmareaktorer med dielektrisk barriereudladning (DBD) i Power-to-X-laboratoriet på CIM, SDU Energy Systems.","Udførte neutronbilledforsøg på en DBD-plasmareaktor ved ICON-strålelinjen, Paul Scherrer Institut."]},
 {t:"Forsker, ph.d.-stilling",o:"Koç University, Istanbul, Tyrkiet · ProSafe Doctoral Network for Improved Process Safety",w:"okt. 2024 – sept. 2025",b:["Vejledt af prof. Can Erkey og prof. Erdal Aydin.","Udviklede en AI-baseret sikkerhedsmodel til elektrolyseanlæg og en konsekvensmodel i Python for eksplosioner i brinttanke (ildkugle, varmestråling, trykbølge, fragmenter).","Byggede en semiempirisk model og en DNN-indlejret MILP-optimering af CeO2–TiC/Nafion-membraner til PEM-brændselsceller (International Journal of Hydrogen Energy, 2026)."]},
 {t:"Freelanceforsker og procesingeniør",o:"Selvstændig, Iran",w:"april 2020 – juni 2024",b:["Procesmodellering og forskningsprojekter med Aspen Plus, maskinlæring, dybe neurale netværk og modellering af brændselsceller."]},
 {t:"Lærer i naturfag",o:"Gymnasier, Isfahan, Iran",w:"juni 2020 – sept. 2023",b:[]},
 {t:"Forskningsassistent",o:"Shiraz University, Shiraz, Iran",w:"okt. 2018 – nov. 2019",b:["Forsøg med spaltning af CO2 i ikke-termisk plasma (DBD), plasmabehandling og EDAX-karakterisering."]}
];

const grants=[
 ["Hurtig køling og varmegenvinding ved elektrificeret omdannelse af CO₂ til CO på SDU-CIM","Fabrikant Mads Clausens Fond",150000,"Bevilget 31. aug. 2026","2026-08-31","co2"],
 ["Mikrobølgeplasmareaktor med dobbelt indsprøjtning til CO₂ til syntesegas og forstadier til grøn methanol","SDU Climate Cluster",100000,"Bevilget 1. marts 2026","2026-03-01","plasma"],
 ["Fra biokul til referenceadsorbent for CO₂-fangst med effektiv elektrificeret mikrobølgeopvarmning til fremstilling og regenerering af biobaserede adsorbenter","SDU RIO Commercialisation",75000,"Bevilget 1. juni 2026","2026-06-01","co2"],
 ["Elektrificering af kulstofomdannelse: mikrobølgedrevet produktion af CO fra CO₂ og grøn brint","SDU RIO Commercialisation",75000,"1. jan. 2026 – 31. dec. 2026","2026-01-01","co2"]
];

// [title, authors, journal, volume/pages, year, doi, crossref date, theme]
const pubs=[
 ["Plasma-Driven Carbon dioxide-to-Methanol via Non-thermal Plasma Reverse Water Gas Shift Reactor with Heat Recovery: A 4E Assessment of an Integrated Cogeneration System","M. Jahanbakhsh, M. Piroozmand, A. Khosravi","Energy Conversion and Management","365, 121765","2026","10.1016/j.enconman.2026.121765","2026-06-09","plasma","73,33% energi- og 30,34% exergivirkningsgrad, 0,27 kg/s methanol, over 99,8% CO2-fangst og en tilbagebetalingstid på 5,57 år."],
 ["Modeling and machine learning driven optimization of performance of CeO2–TiC-enhanced Nafion membranes in PEMFC","M. Jahanbakhsh, E. Aydin, M. Vinothkannan, C. Erkey","International Journal of Hydrogen Energy","238, 154945","2026","10.1016/j.ijhydene.2026.154945","2026-05-07","h2","Bedste design ved 2,0 wt% CeO2–TiC, 90 °C og 100% RH: effekttæthed 0,⁠252 W cm⁻², virkningsgrad 51,66% og H2-overgang på omkring 1,16 × 10⁻⁸ mol cm⁻² s⁻¹."],
 ["Thermoeconomic evaluation of a geothermal-driven polygeneration system with PEM electrolysis and non-thermal plasma ammonia synthesis","M. Jahanbakhsh, M. Piroozmand, A. Khosravi","Energy Conversion and Management","356, 121347","2026","10.1016/j.enconman.2026.121347","2026-03-12","plasma","40,60% termisk, 16,61% elektrisk og 42,63% exergetisk virkningsgrad; udjævnet omkostning for ammoniak i basistilfældet omkring 7,6 $/kg."],
 ["Co-production of hydrogen, power, and liquid carbon dioxide in an integrated methane partial oxidation plant with zero-direct-emission: Thermodynamic and economic assessment","M. Piroozmand, M. Jahanbakhsh, A. Hafizi","International Journal of Hydrogen Energy","205, 153267","2026","10.1016/j.ijhydene.2025.153267","2026-01-07","proc","Af 25 MW brændsel: 1.⁠164 kW nettoeffekt, 487,5 kg/h H2 og 4.⁠851 kg/h flydende CO2 ved 66,03% termisk og 64,58% exergivirkningsgrad; tilbagebetalingstid 8,54 år."],
 ["Development, simulation, and 4E assessment of a next-generation sorption-enhanced chemical looping system for hydrogen production from hybrid fossil–bio resources","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","Chemical Engineering Research and Design","225, 303–320","2026","10.1016/j.cherd.2025.12.015","2025-12-09","proc","24,96% energi- og 22,24% exergivirkningsgrad, tilbagebetalingstid 4,5 år og en NPV på 1.⁠625 M$."],
 ["4E analysis of a new poly-generation system based on cryogenic biogas upgrading (CBU) with LNG cold energy and near zero emission methanol generation","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","Applied Thermal Engineering","280, 128317","2025","10.1016/j.applthermaleng.2025.128317","2025-09-14","proc","99% genvinding af CH4 fra biogas af majskolber, 22,12% termisk og 51,3% exergivirkningsgrad, specifik udledning 0,00118 kg/kWh."],
 ["Polyurethane foam: A novel support for metal oxide packing used in the non-thermal plasma decomposition of CO2","H. Taghvaei, E. Pirzadeh, M. Jahanbakhsh, O. Khalifeh, M.R. Rahimpour","Journal of CO2 Utilization","44, 101398","2021","10.1016/j.jcou.2020.101398","2020-12-24","plasma","Visse belægninger på pakningen af polyurethanskum gav op til 203% forbedring af omsætning og energieffektivitet."],
 ["Low-Temperature CO2 Splitting in a Noncatalytic Dielectric-Barrier Discharge Plasma: Effect of Operational Parameters with a New Strategy of Experimentation","M.R. Jahanbakhsh, H. Taghvaei, O. Khalifeh, M. Ghanbari, M.R. Rahimpour","Energy & Fuels","34, 14321–14332","2020","10.1021/acs.energyfuels.0c02116","2020-09-28","plasma",""]
];

const pre=[
 ["When Cheap Electricity Is No Longer Cheap: A Market-depth Test for Price-taking Electricity Optimization","M.R. Jahanbakhsh","2026","10.2139/ssrn.7014178","2026-07-20","energy","En ordre på 1.⁠000 MWh flyttede clearingprisen med 3,⁠775 €/MWh i medianen (95-percentil 17,⁠524); når det blev udeladt, blev den ugentlige omkostning sat 8,44% for lavt, og den billigste time vendte på 42,9% af dagene."],
 ["Physics-Informed Machine Learning for CO₂ Loading in Aqueous Amines and Adsorption on Amine-Impregnated Solids","M.R. Jahanbakhsh","2026","10.2139/ssrn.6743562","2026-07-29","co2","Arbejdsforløb sikret mod datalækage med validering, hvor én DOI ad gangen udelades, på aminbenchmarken ccs-98 (98 molekyler) og et datasæt fra 2025 om aminimprægnerede adsorbenter; XGBoost-modellen spænder fra direkte fangst fra luften til røggas."],
 ["Advances in Fuel Cell Stack Level Correlations and Formulations: A Review of Recent Research","M.R. Jahanbakhsh","2025","10.2139/ssrn.5249582","2025-05-14","h2",""],
 ["Consequence Analysis of a Hydrogen Tank Explosion","M.R. Jahanbakhsh","2025","10.2139/ssrn.5241668","2025-05-07","h2","Python-model af ildkuglens størrelse og varighed, varmestrålingens udbredelse, trykbølgens aftagen og fragmenternes baner ved brud på brintbeholdere."],
 ["Vapor-Liquid Equilibrium Modeling: A Comparative Study Using NRTL, Wilson, and UNIFAC Models","M.R. Jahanbakhsh","2025","10.2139/ssrn.5206429","2025-05-06","proc","NRTL, Wilson og UNIFAC med parametertilpasning ved differentiel evolution; P–x–y- og x–y-diagrammer stemmer med forsøgsdata."],
 ["Optimal Renewable Energy System for e-Methanol Production: A Case Study for Denmark","M.R. Jahanbakhsh","2025","10.2139/ssrn.5184752","2025-04-15","energy","Preprintets billigste system: 50% vind, 33,3% plasmaenheder, 12,5% solceller, 3,9% elektrolysører og 0,3% batteri, fra en lineær model i Gurobi med repræsentative dage for årstiderne. Den offentlige model blev rettet i december 2026; dimensioneret på alle 8.⁠760 timer i 2018 giver den 11,1 GW vind, 8,5 GW solceller og 4,5 GW plasmaenheder."],
 ["Techno-Economic Analysis of Renewable Energy-Powered Ammonia Production","M.R. Jahanbakhsh","2025","10.2139/ssrn.5166467","2025-03-05","energy","Vindmøller, solceller, elektrolysører, batterier og brintlager, dimensioneret til den laveste udjævnede omkostning for ammoniak (LCOA). Med den rettede model fra december 2026 er den 792 USD pr. ton eller 1.⁠134 til 1.⁠396 EUR med offentliggjorte omkostninger for 2030."],
 ["A Cutting-Edge Approach: Leveraging Deep Learning Sequence Model for Simultaneous CO2 In-Situ Utilization in a Highly Efficient Hydrogen Generation Novel Process","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","2024","10.2139/ssrn.4778877","2024-03-30","co2",""]
];

// [name, first commit, language, description, theme, url]
const G="https://github.com/mrezajbh/";
const P=G+"mrezajbh/blob/main/";
const code=[
 ["Drift-diffusionsmodel af plasma","2024-03-19","MATLAB","1D-drift-diffusion af elektroner og ioner i en argonudladning med ionisering og rekombination.","plasma",G+"Plasma/blob/main/Drift_diffusion_MRJ.m"],
 ["CO2CAPTURE","2024-03-20","Python","Beregner til omkostninger ved CO2-fangst med følsomhedsanalyse; teknoøkonomisk notebook tilføjet juli 2024.","co2",G+"CO2CAPTURE"],
 ["Kompressorstørrelse og capex","2024-03-20","Python","Dimensionering af kompressorer og skøn over anlægsomkostninger på tværs af gasegenskaber.","proc",P+"Compressor%20sizing%20and%20capex"],
 ["AspenDeepSeq","2024-03-31","Python","Surrogatmodeller med neurale netværk og random forest, trænet på resultater fra Aspen Plus.","co2",P+"AspenDeepSeq"],
 ["CO2-opløselighed i aminer","2024-04-10","Python","Ligevægtsmodel for CO2's opløselighed i MDEA/PZ-blandinger.","co2",P+"AmineCO2%20Solubility"],
 ["Dimensionering af separationsbeholdere","2024-04-13","Python","Interaktiv L/D-dimensionering af separationsbeholdere.","proc",P+"separation_vessel"],
 ["Ionfordeling i MEA","2024-04-20","Python","Interpolation af koncentrationerne af MEAH⁺, MEACOO⁻ og HCO3⁻ fra eksperimentelle data for CO2-loadet MEA.","co2",P+"o2amiveMEA"],
 ["electrolyzermlp","2024-05-17","Jupyter","MLP- og LSTM-modeller trænet på et simuleret datasæt med 5.⁠000 punkter for en PEM-elektrolysør.","h2",G+"electrolyzermlp"],
 ["reactor","2024-06-03","Jupyter","Reaktorsimulator til oxidation af brændsler med flere komponenter, med kinetik og adsorptionsled.","proc",G+"reactor"],
 ["crossover","2025-08-20","Julia","Model af overgang og overmætning af brint og ilt i membraner til PEM-elektrolysører.","h2",G+"crossover"],
 ["Model af en PEM-elektrolysør","2025-11-13","Python","Avanceret model af PEM-vandelektrolyse efter Franz m.fl. (2023) med adaptiv netforfining og en Jacobi-fri Newton–Krylov-løser.","h2",P+"pem_electrolyzer_complete.py"],
 ["IPOM_IJHE","2025-12-19","Jupyter","Udstyrspriser og økonomisk analyse af hele anlægget for IPOM-processen (International Journal of Hydrogen Energy, 2026).","proc",G+"IPOM_IJHE"],
 ["ECM_plama_ammonia","2026-01-15","Jupyter","Dimensionering af udstyr til PEM-elektrolyse plus syntese af ammoniak i DBD-plasma (Energy Conversion and Management, 2026).","plasma",G+"ECM_plama_ammonia"],
 ["ECM_methanol","2026-05-28","Python","Kode til artiklen om kraftvarme med methanol fra CO2 ved plasma (Energy Conversion and Management, 2026).","plasma",G+"ECM_methanol"],
 ["Biogas-Power-to-Jet-Fuel","2026-06-26","Python","Teknoøkonomisk model af et power-to-liquids-anlæg med biogas og alkalisk elektrolyse, med Fischer–Tropsch-jetbrændstof og salg af fjernvarme.","proc",G+"Biogas-Power-to-Jet-Fuel-"],
 ["OMIE-model v3 for en prissættende køber","2026-06-28","Python","Prisfølsom clearingmodel bag artiklen “When Cheap Electricity Is No Longer Cheap”; gengiver v2 byte for byte.","energy",P+"README_v3.md"],
 ["Plasma H₂ Parameter Toolkit","2026-07-30","Python","Forbinder plasmaets driftspunkter med E/N og elektronernes energikanaler med BOLSIG+ og LXCat; testet i CI, MIT-licens.","plasma",G+"Plasma"],
 ["aspen-energy-exergy","2026-11-19","Python","Energi- og exergibalancer fra gemte resultater i Aspen Plus med ExerPy og TESPy; v0.5.1, GPL-3.0.","proc",G+"aspen-energy-exergy"]
];

const e=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const MON=["jan.","feb.","marts","april","maj","juni","juli","aug.","sept.","okt.","nov.","dec."];
const fmt=d=>{const[y,m,dd]=d.split("-").map(Number);return MON[m-1]+" "+y};
const bold=a=>e(a).replace(/(M\.\s?(?:R\.\s?)?Jahanbakhsh)/g,"<b>$1</b>");

$("jobs").innerHTML=$Z($D(jobs.map(j=>`<div class="job"><h3>${$D(e(j.t))}</h3><span class="when">${$D(e(j.w))}</span><span class="org">${$D(e(j.o))}</span>${j.b.length?`<ul>${j.b.map(x=>`<li>${$D(e(x))}</li>`).join("")}</ul>`:""}</div>`).join("")));

$("grants").innerHTML=$Z($D(grants.map(g=>`<div class="g"><b>${$D(e(g[0]))}</b><span class="amt">DKK ${$D(g[2].toLocaleString("en-US"))}</span><span class="meta">${$D(e(g[1]))} · ${$D(e(g[3]))}</span><div class="track"><div class="fill" style="width:${g[2]/1500}%"></div></div></div>`).join("")));

$("pubs").innerHTML=$Z($D(pubs.map(p=>`<li><span class="ti">${$D(e(p[0]))}</span><span class="au">${$D(bold(p[1]))}</span><span class="vn"><i>${$D(e(p[2]))}</i> ${$D(e(p[3]))} (${$D(e(p[4]))}) · <a href="https://doi.org/${e(p[5])}">doi.org/${$D(e(p[5]))}</a></span>${p[8]?`<span class="kr">${$D(e(p[8]))}</span>`:""}</li>`).join("")));
$("pre").innerHTML=$Z($D(pre.map(p=>`<li><span class="ti">${$D(e(p[0]))}</span><span class="au">${$D(bold(p[1]))}</span><span class="vn"><i>SSRN</i> (${$D(e(p[2]))}) · <a href="https://doi.org/${e(p[3])}">doi.org/${$D(e(p[3]))}</a></span>${p[6]?`<span class="kr">${$D(e(p[6]))}</span>`:""}</li>`).join("")));

// code timeline, oldest first, grouped by year
const byYear={};code.forEach(c=>{(byYear[c[1].slice(0,4)]??=[]).push(c)});
$("code").innerHTML=$Z($D(Object.keys(byYear).sort().map(y=>`<div class="yr">${$D(y)}</div><ul class="code">${byYear[y].map(c=>`<li style="--c:${TOP[c[4]][1]}"><div class="h"><b><a href="${e(c[5])}">${$D(e(c[0]))}</a></b><span class="d">${$D(fmt(c[1]))} · ${$D(e(TOP[c[4]][0]))}</span><span class="lg">${$D(e(c[2]))}</span></div><p>${$D(e(c[3]))}</p></li>`).join("")}</ul>`).join("")));

// research output timeline
const T0=Date.UTC(2020,0,1),T1=Date.UTC(2027,0,1);
const pos=d=>{const[y,m,dd]=d.split("-").map(Number);return (Date.UTC(y,m-1,dd)-T0)/(T1-T0)*100};
const items=[
 ...pubs.map(p=>({t:p[7],d:p[6],k:"art",n:p[2]+": "+p[0]})),
 ...pre.map(p=>({t:p[5],d:p[4],k:"pre",n:`SSRN: ${$D(p[0])}`})),
 ...code.map(c=>({t:c[4],d:c[1],k:"cd",n:`Kode: ${$D(c[0])}`})),
 ...grants.map(g=>({t:g[5],d:g[4],k:"grant",n:`Bevilling: ${$D(g[0])}`}))
];
const order=["plasma","h2","co2","proc","energy","other"];
const yrs=[2020,2021,2022,2023,2024,2025,2026,2027];
const lanes=order.filter(t=>items.some(i=>i.t===t)).map(t=>{
 const its=items.filter(i=>i.t===t).sort((a,b)=>a.d<b.d?-1:1);
 const placed=[];
 const marks=its.map(i=>{const x=pos(i.d);let lv=0;while(placed.some(p=>p.lv===lv&&Math.abs(p.x-x)<1.7))lv++;placed.push({x,lv});const off=[0,-12,12,-6,6][lv%5];return `<i class="m ${i.k}" style="left:${x.toFixed(2)}%;top:calc(50% + ${off}px);background:${TOP[t][1]}" title="${e(fmt(i.d)+" · "+i.n)}"></i>`}).join("");
 return `<div class="lane"><div class="nm"><i style="background:${TOP[t][1]}"></i>${$D(e(SHORT[t]))}</div><div class="trk">${yrs.map(y=>`<span class="yl" style="left:${pos(y+"-01-01")}%"></span>`).join("")}${$D(marks)}</div><div class="n">${$D(its.length)}</div></div>`;
}).join("");
const per={};items.forEach(i=>{const y=i.d.slice(0,4);per[y]=(per[y]||0)+1});
$("tl").innerHTML=$Z(`${$D(lanes)}<div class="axis"><div></div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${(pos(y+"-07-01")).toFixed(2)}%">${$D(y)}</span>`).join("")}</div><div></div></div><div class="axis tot"><div class="nm">Antal pr. år</div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${(pos(y+"-07-01")).toFixed(2)}%"><b>${$D(per[y])||0}</b></span>`).join("")}</div><div class="n">${$D(items.length)}</div></div>`);
$("tllead").textContent=$Z(`Hver artikel, hvert preprint, hver kodeudgivelse og hver bevilling, placeret efter dato og grupperet efter forskningstema: ${$D(per["2020"])||0} i 2020, ${$D(per["2024"])||0} i 2024, ${$D(per["2025"])||0} i 2025 og ${$D(per["2026"])||0} i 2026.`);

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
/* made by a program from /assets/js/cv.js, sha256 02b6c05781fe9d9c */
