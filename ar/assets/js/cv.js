import{$D,$P}from"./i18n.js";// The lists and the timeline of cv.html. The page comes from the resume page; tools of the site put its script here.
{
const TOP={plasma:["البلازما","var(--t-plasma)"],h2:["الهيدروجين والكيمياء الكهربائية","var(--t-h2)"],co2:["احتجاز CO2 واستخدامه","var(--t-co2)"],proc:["تصميم العمليات والاقتصاد التقني","var(--t-proc)"],energy:["أنظمة الطاقة وأسواقها","var(--t-energy)"],other:["أخرى","var(--t-other)"]};
const SHORT={plasma:"البلازما",h2:"الهيدروجين",co2:"CO2",proc:"العمليات والاقتصاد التقني",energy:"أنظمة الطاقة",other:"أخرى"};

const jobs=[
 {t:"زمالة دكتوراه",o:"جامعة جنوب الدنمارك، سوندربورغ، الدنمارك",w:"نوفمبر 2025 – حتى الآن",b:["تخليق تحفيزي تجريبي للوقود المستدام ودمج محطات Power-to-X مع شبكات التدفئة المركزية.","تشغيل مفاعلات بلازما التفريغ بحاجز عازل (DBD) في مختبر Power-to-X في CIM،‏ SDU Energy Systems.","إجراء تجارب تصوير نيوتروني على مفاعل بلازما DBD في خط الأشعة ICON في معهد باول شيرر."]},
 {t:"وظيفة باحث دكتوراه",o:"جامعة كوتش، إسطنبول، تركيا · ‏ProSafe Doctoral Network for Improved Process Safety",w:"أكتوبر 2024 – سبتمبر 2025",b:["بإشراف Prof. Can Erkey وProf. Erdal Aydin.","تطوير نموذج سلامة قائم على الذكاء الاصطناعي لأنظمة التحليل الكهربائي ونموذج عواقب بلغة Python لانفجارات خزانات الهيدروجين (كرة النار، والإشعاع الحراري، وموجة الانفجار، والشظايا).","بناء نموذج شبه تجريبي وإطار أمثلة MILP مدمج بشبكة DNN لأغشية CeO2–TiC/Nafion لخلايا الوقود PEM (International Journal of Hydrogen Energy،‏ 2026)."]},
 {t:"عمل حر في البحث وهندسة العمليات",o:"عمل حر، إيران",w:"أبريل 2020 – يونيو 2024",b:["نمذجة العمليات ومشاريع بحثية باستخدام Aspen Plus وتعلّم الآلة والشبكات العصبية العميقة ونمذجة خلايا الوقود."]},
 {t:"تدريس العلوم",o:"مدارس ثانوية، أصفهان، إيران",w:"يونيو 2020 – سبتمبر 2023",b:[]},
 {t:"وظيفة مساعد باحث",o:"جامعة شيراز، شيراز، إيران",w:"أكتوبر 2018 – نوفمبر 2019",b:["تجارب تفكيك CO2 بالبلازما غير الحرارية (DBD)، والمعالجة بالبلازما، والتوصيف بتقنية EDAX."]}
];

const grants=[
 ["التبريد السريع واسترجاع الحرارة لتحويل CO₂ إلى CO بالكهرباء في SDU-CIM","Fabrikant Mads Clausens Fond",150000,"مُنحت في 31 أغسطس 2026","2026-08-31","co2"],
 ["مفاعل بلازما ميكروويف بحقن مزدوج لتحويل CO₂ إلى غاز الاصطناع وسلائف الميثانول الأخضر","SDU Climate Cluster",100000,"مُنحت في 1 مارس 2026","2026-03-01","plasma"],
 ["من الفحم الحيوي إلى مادة مازّة مرجعية لاحتجاز الكربون، بتسخين كهربائي فعّال بالميكروويف لإنتاج مواد مازّة حيوية وتجديدها","SDU RIO Commercialisation",75000,"مُنحت في 1 يونيو 2026","2026-06-01","co2"],
 ["كهربة تحويل الكربون: إنتاج CO بالميكروويف من CO₂ والهيدروجين الأخضر","SDU RIO Commercialisation",75000,"1 يناير 2026 – 31 ديسمبر 2026","2026-01-01","co2"]
];

// [title, authors, journal, volume/pages, year, doi, crossref date, theme]
const pubs=[
 ["⁦Plasma-Driven Carbon dioxide-to-Methanol via Non-thermal Plasma Reverse Water Gas Shift Reactor with Heat Recovery: A 4E Assessment of an Integrated Cogeneration System⁩","M. Jahanbakhsh, M. Piroozmand, A. Khosravi","Energy Conversion and Management","365, 121765","2026","10.1016/j.enconman.2026.121765","2026-06-09","plasma","كفاءة طاقة 73.33% وكفاءة إكسيرجي 30.34%، و⁨0.27 kg/s⁩ من الميثانول، واحتجاز CO2 بأكثر من 99.8%، وفترة استرداد 5.57 سنة."],
 ["⁦Modeling and machine learning driven optimization of performance of CeO2–TiC-enhanced Nafion membranes in PEMFC⁩","M. Jahanbakhsh, E. Aydin, M. Vinothkannan, C. Erkey","International Journal of Hydrogen Energy","238, 154945","2026","10.1016/j.ijhydene.2026.154945","2026-05-07","h2","أفضل تصميم عند ⁨2.0 wt%⁩ من CeO2–TiC و⁨90 °C⁩ ورطوبة نسبية 100%: كثافة قدرة ⁨0.252 W cm⁻²⁩، وكفاءة 51.66%، وعبور H2 نحو ⁨1.16 × 10⁻⁸ mol cm⁻² s⁻¹⁩."],
 ["Thermoeconomic evaluation of a geothermal-driven polygeneration system with PEM electrolysis and non-thermal plasma ammonia synthesis","M. Jahanbakhsh, M. Piroozmand, A. Khosravi","Energy Conversion and Management","356, 121347","2026","10.1016/j.enconman.2026.121347","2026-03-12","plasma","كفاءة حرارية 40.60% وكهربائية 16.61% وإكسيرجي 42.63%؛ والتكلفة المستوية للأمونيا في الحالة الأساسية نحو ⁨7.6 $/kg⁩."],
 ["⁦Co-production of hydrogen, power, and liquid carbon dioxide in an integrated methane partial oxidation plant with zero-direct-emission: Thermodynamic and economic assessment⁩","M. Piroozmand, M. Jahanbakhsh, A. Hafizi","International Journal of Hydrogen Energy","205, 153267","2026","10.1016/j.ijhydene.2025.153267","2026-01-07","proc","من ⁨25 MW⁩ من الوقود: قدرة صافية ⁨1,164 kW⁩ و⁨487.5 kg/h⁩ من H2 و⁨4,851 kg/h⁩ من CO2 السائل بكفاءة حرارية 66.03% وكفاءة إكسيرجي 64.58%؛ وفترة استرداد 8.54 سنة."],
 ["⁦Development, simulation, and 4E assessment of a next-generation sorption-enhanced chemical looping system for hydrogen production from hybrid fossil–bio resources⁩","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","Chemical Engineering Research and Design","225, 303–320","2026","10.1016/j.cherd.2025.12.015","2025-12-09","proc","كفاءة طاقة 24.96% وكفاءة إكسيرجي 22.24%، وفترة استرداد 4.5 سنة، وصافي قيمة حالية ⁨1,625 M$⁩."],
 ["⁦4E analysis of a new poly-generation system based on cryogenic biogas upgrading (CBU) with LNG cold energy and near zero emission methanol generation⁩","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","Applied Thermal Engineering","280, 128317","2025","10.1016/j.applthermaleng.2025.128317","2025-09-14","proc","استرجاع 99% من CH4 من الغاز الحيوي لكيزان الذرة، وكفاءة حرارية 22.12% وكفاءة إكسيرجي 51.3%، وانبعاث نوعي ⁨0.00118 kg/kWh⁩."],
 ["⁦Polyurethane foam: A novel support for metal oxide packing used in the non-thermal plasma decomposition of CO2⁩","H. Taghvaei, E. Pirzadeh, M. Jahanbakhsh, O. Khalifeh, M.R. Rahimpour","⁦Journal of CO2 Utilization⁩","44, 101398","2021","10.1016/j.jcou.2020.101398","2020-12-24","plasma","أعطت بعض الطلاءات على حشوة رغوة البولي يوريثان تحسّنًا يصل إلى 203% في التحويل وكفاءة الطاقة."],
 ["⁦Low-Temperature CO2 Splitting in a Noncatalytic Dielectric-Barrier Discharge Plasma: Effect of Operational Parameters with a New Strategy of Experimentation⁩","M.R. Jahanbakhsh, H. Taghvaei, O. Khalifeh, M. Ghanbari, M.R. Rahimpour","⁦Energy & Fuels⁩","34, 14321–14332","2020","10.1021/acs.energyfuels.0c02116","2020-09-28","plasma",""]
];

const pre=[
 ["⁦When Cheap Electricity Is No Longer Cheap: A Market-depth Test for Price-taking Electricity Optimization⁩","M.R. Jahanbakhsh","2026","10.2139/ssrn.7014178","2026-07-20","energy","حرّك طلب بحجم ⁨1,000 MWh⁩ سعر المقاصة بوسيط قدره ⁨3.775 €/MWh⁩ (المئين 95 هو 17.524)؛ وتجاهله أنقص التكلفة الأسبوعية المقدّرة بنسبة 8.44%، وانقلبت أرخص ساعة في 42.9% من الأيام."],
 ["⁦Physics-Informed Machine Learning for CO₂ Loading in Aqueous Amines and Adsorption on Amine-Impregnated Solids⁩","M.R. Jahanbakhsh","2026","10.2139/ssrn.6743562","2026-07-29","co2","سير عمل مضبوط ضد تسرّب البيانات مع تحقق باستبعاد DOI واحد في كل مرة على معيار الأمينات ccs-98 (98 جزيئًا) ومجموعة بيانات من عام 2025 للمواد المازّة المشبعة بالأمينات؛ ويمتد نموذج XGBoost من الاحتجاز المباشر من الهواء إلى غاز المداخن."],
 ["⁦Advances in Fuel Cell Stack Level Correlations and Formulations: A Review of Recent Research⁩","M.R. Jahanbakhsh","2025","10.2139/ssrn.5249582","2025-05-14","h2",""],
 ["Consequence Analysis of a Hydrogen Tank Explosion","M.R. Jahanbakhsh","2025","10.2139/ssrn.5241668","2025-05-07","h2","نموذج بلغة Python لحجم كرة النار ومدتها، ونطاق الإشعاع الحراري، واضمحلال موجة الانفجار، ومسارات الشظايا عند تمزّق أوعية الهيدروجين."],
 ["⁦Vapor-Liquid Equilibrium Modeling: A Comparative Study Using NRTL, Wilson, and UNIFAC Models⁩","M.R. Jahanbakhsh","2025","10.2139/ssrn.5206429","2025-05-06","proc","نماذج NRTL وWilson وUNIFAC مع مواءمة المعاملات بالتطور التفاضلي؛ وتتوافق مخططات P–x–y وx–y مع البيانات التجريبية."],
 ["⁦Optimal Renewable Energy System for e-Methanol Production: A Case Study for Denmark⁩","M.R. Jahanbakhsh","2025","10.2139/ssrn.5184752","2025-04-15","energy","أقل أنظمة النسخة الأولية تكلفة: 50% رياح و33.3% وحدات بلازما و12.5% ألواح شمسية و3.9% محلّلات كهربائية و0.3% بطاريات، من نموذج خطي في Gurobi بأيام تمثيلية للفصول. صُحّح النموذج المنشور في ديسمبر 2026؛ وعند تحديد الأحجام على كل ساعات عام 2018 وعددها 8,760 يعطي ⁨11.1 GW⁩ من الرياح و⁨8.5 GW⁩ من الألواح الشمسية و⁨4.5 GW⁩ من وحدات البلازما."],
 ["Techno-Economic Analysis of Renewable Energy-Powered Ammonia Production","M.R. Jahanbakhsh","2025","10.2139/ssrn.5166467","2025-03-05","energy","توربينات رياح وألواح شمسية ومحلّلات كهربائية وبطاريات وتخزين للهيدروجين، حُددت أحجامها لأقل تكلفة مستوية للأمونيا (LCOA). مع النموذج المصحّح في ديسمبر 2026 تبلغ ⁨792 USD⁩ للطن، أو 1,134 إلى ⁨1,396 EUR⁩ بتكاليف منشورة لعام 2030."],
 ["⁦A Cutting-Edge Approach: Leveraging Deep Learning Sequence Model for Simultaneous CO2 In-Situ Utilization in a Highly Efficient Hydrogen Generation Novel Process⁩","M. Piroozmand, M.R. Jahanbakhsh, A. Hafizi","2024","10.2139/ssrn.4778877","2024-03-30","co2",""]
];

// [name, first commit, language, description, theme, url]
const G="https://github.com/mrezajbh/";
const P=G+"mrezajbh/blob/main/";
const code=[
 ["نموذج الانجراف والانتشار للبلازما","2024-03-19","MATLAB","انجراف وانتشار أحادي البعد للإلكترونات والأيونات في تفريغ أرغون مع التأيّن وإعادة الاتحاد.","plasma",G+"Plasma/blob/main/Drift_diffusion_MRJ.m"],
 ["CO2CAPTURE","2024-03-20","Python","حاسبة لتكلفة احتجاز CO2 مع تحليل الحساسية؛ أُضيف دفتر تقني اقتصادي في يوليو 2024.","co2",G+"CO2CAPTURE"],
 ["تحديد حجم الضاغط والتكلفة الرأسمالية","2024-03-20","Python","تحديد حجم الضواغط وتقدير تكلفتها الرأسمالية عبر خصائص غازات مختلفة.","proc",P+"Compressor%20sizing%20and%20capex"],
 ["AspenDeepSeq","2024-03-31","Python","نماذج بديلة من الشبكات العصبية والغابات العشوائية مدرَّبة على نتائج Aspen Plus.","co2",P+"AspenDeepSeq"],
 ["ذوبانية CO2 في الأمينات","2024-04-10","Python","نموذج اتزان لذوبانية CO2 في مخاليط MDEA/PZ.","co2",P+"AmineCO2%20Solubility"],
 ["تصميم أوعية الفصل","2024-04-13","Python","تحديد تفاعلي لنسبة L/D لأوعية الفصل.","proc",P+"separation_vessel"],
 ["أنواع الأيونات في MEA","2024-04-20","Python","استيفاء تراكيز MEAH⁺ وMEACOO⁻ وHCO3⁻ من بيانات تجريبية لمحلول MEA المحمّل بـ CO2.","co2",P+"o2amiveMEA"],
 ["electrolyzermlp","2024-05-17","Jupyter","نماذج MLP وLSTM مدرَّبة على مجموعة بيانات محاكاة من 5,000 نقطة لمحلّل كهربائي PEM.","h2",G+"electrolyzermlp"],
 ["reactor","2024-06-03","Jupyter","محاكي مفاعل لأكسدة الوقود متعدد المكوّنات مع حدود الحركية والامتزاز.","proc",G+"reactor"],
 ["crossover","2025-08-20","Julia","نموذج عبور الهيدروجين والأكسجين وفوق التشبع في أغشية المحلّلات الكهربائية PEM.","h2",G+"crossover"],
 ["نموذج محلّل كهربائي PEM","2025-11-13","Python","نموذج متقدم لمحلّل كهربائي PEM للماء وفق Franz وآخرين (2023) مع تنعيم تكيّفي للشبكة وحلّال Newton–Krylov بلا مصفوفة يعقوبية.","h2",P+"pem_electrolyzer_complete.py"],
 ["IPOM_IJHE","2025-12-19","Jupyter","تكلفة المعدات والتحليل الاقتصادي للمحطة كاملة لعملية IPOM (International Journal of Hydrogen Energy،‏ 2026).","proc",G+"IPOM_IJHE"],
 ["ECM_plama_ammonia","2026-01-15","Jupyter","تحديد أحجام معدات التحليل الكهربائي PEM مع تخليق الأمونيا ببلازما DBD (Energy Conversion and Management،‏ 2026).","plasma",G+"ECM_plama_ammonia"],
 ["ECM_methanol","2026-05-28","Python","شيفرة ورقة التوليد المشترك مع تحويل CO2 إلى ميثانول بالبلازما (Energy Conversion and Management،‏ 2026).","plasma",G+"ECM_methanol"],
 ["Biogas-Power-to-Jet-Fuel","2026-06-26","Python","نموذج تقني اقتصادي لمحطة تحويل الكهرباء إلى سوائل من الغاز الحيوي والتحليل الكهربائي القلوي، مع وقود طائرات Fischer–Tropsch وبيع حرارة التدفئة المركزية.","proc",G+"Biogas-Power-to-Jet-Fuel-"],
 ["نموذج OMIE لصانع السعر، الإصدار v3","2026-06-28","Python","نموذج التسوية المستجيب للسعر وراء ورقة “When Cheap Electricity Is No Longer Cheap”؛ ويعيد إنتاج v2 بايتًا ببايت.","energy",P+"README_v3.md"],
 ["⁦Plasma H₂ Parameter Toolkit⁩","2026-07-30","Python","يربط نقاط تشغيل البلازما بالنسبة E/N وقنوات طاقة الإلكترونات باستخدام BOLSIG+ وLXCat؛ مختبَر آليًا (CI)، رخصة MIT.","plasma",G+"Plasma"],
 ["aspen-energy-exergy","2026-11-19","Python","موازين الطاقة والإكسيرجي من نتائج Aspen Plus المحفوظة باستخدام ExerPy وTESPy؛‏ v0.5.1،‏ GPL-3.0.","proc",G+"aspen-energy-exergy"]
];

const e=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const fmt=d=>{const[y,m,dd]=d.split("-").map(Number);return MON[m-1]+" "+y};
const bold=a=>e(a).replace(/(M\.\s?(?:R\.\s?)?Jahanbakhsh)/g,"<b>$1</b>");

$("jobs").innerHTML=$D(jobs.map(j=>`<div class="job"><h3>${$D(e(j.t))}</h3><span class="when">${$D(e(j.w))}</span><span class="org">${$D(e(j.o))}</span>${j.b.length?`<ul>${j.b.map(x=>`<li>${$D(e(x))}</li>`).join("")}</ul>`:""}</div>`).join(""));

$("grants").innerHTML=$D(grants.map(g=>`<div class="g"><b>${$D(e(g[0]))}</b><span class="amt">⁦DKK ${$D(g[2].toLocaleString("en-US"))}⁩</span><span class="meta">${$D(e(g[1]))} · ‏${$D(e(g[3]))}</span><div class="track"><div class="fill" style="width:${g[2]/1500}%"></div></div></div>`).join(""));

$("pubs").innerHTML=$D(pubs.map(p=>`<li><span class="ti">${$D(e(p[0]))}</span><span class="au">${$D(bold(p[1]))}</span><span class="vn"><i>${$D(e(p[2]))}</i> ⁨${$D(e(p[3]))} (${$D(e(p[4]))})⁩ · <a href="https://doi.org/${e(p[5])}">⁦doi.org/${$D(e(p[5]))}⁩</a></span>${p[8]?`<span class="kr">${$D(e(p[8]))}</span>`:""}</li>`).join(""));
$("pre").innerHTML=$D(pre.map(p=>`<li><span class="ti">${$D(e(p[0]))}</span><span class="au">${$D(bold(p[1]))}</span><span class="vn"><i>SSRN</i> (${$D(e(p[2]))}) · <a href="https://doi.org/${e(p[3])}">⁦doi.org/${$D(e(p[3]))}⁩</a></span>${p[6]?`<span class="kr">${$D(e(p[6]))}</span>`:""}</li>`).join(""));

// code timeline, oldest first, grouped by year
const byYear={};code.forEach(c=>{(byYear[c[1].slice(0,4)]??=[]).push(c)});
$("code").innerHTML=$D(Object.keys(byYear).sort().map(y=>`<div class="yr">${$D(y)}</div><ul class="code">${byYear[y].map(c=>`<li style="--c:${TOP[c[4]][1]}"><div class="h"><b><a href="${e(c[5])}">${$D(e(c[0]))}</a></b><span class="d">${$D(fmt(c[1]))} · ‏${$D(e(TOP[c[4]][0]))}</span><span class="lg">${$D(e(c[2]))}</span></div><p>${$D(e(c[3]))}</p></li>`).join("")}</ul>`).join(""));

// research output timeline
const T0=Date.UTC(2020,0,1),T1=Date.UTC(2027,0,1);
const pos=d=>{const[y,m,dd]=d.split("-").map(Number);return (Date.UTC(y,m-1,dd)-T0)/(T1-T0)*100};
const items=[
 ...pubs.map(p=>({t:p[7],d:p[6],k:"art",n:p[2]+": "+p[0]})),
 ...pre.map(p=>({t:p[5],d:p[4],k:"pre",n:`⁦SSRN: ${$D(p[0])}⁩`})),
 ...code.map(c=>({t:c[4],d:c[1],k:"cd",n:`الشيفرة: ${$D(c[0])}`})),
 ...grants.map(g=>({t:g[5],d:g[4],k:"grant",n:`منحة: ${$D(g[0])}`}))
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
$("tl").innerHTML=`${$D(lanes)}<div class="axis"><div></div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${(pos(y+"-07-01")).toFixed(2)}%">${$D(y)}</span>`).join("")}</div><div></div></div><div class="axis tot"><div class="nm">العدد في السنة</div><div class="ticks">${yrs.slice(0,-1).map(y=>`<span style="left:${(pos(y+"-07-01")).toFixed(2)}%"><b>${$D(per[y])||0}</b></span>`).join("")}</div><div class="n">${$D(items.length)}</div></div>`;
$("tllead").textContent=`كل مقالة ونسخة أولية وإصدار شيفرة ومنحة، مرتبة حسب التاريخ ومجمّعة حسب محور البحث: ${$D(per["2020"])||0} في 2020، و${$D(per["2024"])||0} في 2024، و${$D(per["2025"])||0} في 2025، و${$D(per["2026"])||0} في 2026.`;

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
