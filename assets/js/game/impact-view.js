// Localized presentation for the optional report only. All quantities are
// computed from the selected replay. The links are ordinary citations.
import { emissionLCA } from "./emission-lca.js";
import { importImpacts } from "./power-lca.js";

const words = {
  emissions:["Electricity and air emissions","El og udledning til luften","الكهرباء والانبعاثات الهوائية"],
  nox:["Nitrogen oxides","Kvælstofoxider","أكاسيد النيتروجين"],
  so2:["Sulfur dioxide","Svovldioxid","ثاني أكسيد الكبريت"],
  basis:[
    "How much could the same electricity mix emit over its life cycle? Multiply each source’s output by the low or high factor in the review, then sum across sources. Wood uses biomass, coal uses hard coal and both wind types share one range.",
    "Hvor stor kan udledningen fra samme elmiks være over livscyklussen? Gang hver kildes produktion med den lave eller høje faktor i studiet, og læg bidragene sammen. Træ følger biomasse, kul følger stenkul, og landvind og havvind har samme interval.",
    "ما مقدار انبعاثات مزيج الكهرباء نفسه على امتداد دورة حياته؟ نضرب إنتاج كل مصدر في المعامل الأدنى أو الأعلى في المراجعة ثم نجمع المساهمات. نستخدم الكتلة الحيوية للخشب والفحم الحجري للفحم والنطاق نفسه للرياح البرية والبحرية."
  ],
  caveat:[
    "Studies differ in how they cover fuel supply, operation, maintenance and plant construction and retirement. Some wind estimates include storage. The endpoints are comparison cases. They give no probabilities or local pollution levels.",
    "Studierne dækker brændselsforsyning, drift, vedligehold, opførelse og nedtagning forskelligt. Nogle skøn for vind omfatter lagring. Yderpunkterne er regneeksempler. De angiver hverken sandsynligheder eller lokal luftforurening.",
    "تختلف الدراسات في شمولها لتوريد الوقود والتشغيل والصيانة وبناء المحطات وتفكيكها. تشمل بعض تقديرات الرياح التخزين. الطرفان حالتان للمقارنة ولا يحددان احتمالات أو مستويات التلوث المحلي."
  ],
  otherImpacts:["Other impacts of imports","Andre virkninger af import","الآثار الأخرى للواردات"],
  fuelCases:["All fossil fuels by oil use","Alle fossile brændsler efter oliens brug","إجمالي الوقود الأحفوري حسب استخدام النفط"],
  oilCase:[
    "Each case counts coal, gas and peat once and treats all oil as the named product. Supply is the difference between the life-cycle and use estimates. Compare cases separately.",
    "Hvert eksempel medregner kul, gas og tørv én gang og regner al olie som det angivne produkt. Forsyning er forskellen mellem skønnene for hele livscyklussen og for brugen alene. Se hvert eksempel for sig.",
    "تحتسب كل حالة الفحم والغاز والخث مرة واحدة وتفترض استخدام كل النفط في صورة المنتج المحدد. أثر التوريد هو الفرق بين تقدير دورة الحياة وتقدير الاستخدام وحده. قارن الحالات كلًا على حدة."
  ],
  single:["Individual fuels","Hvert brændsel for sig","كل وقود على حدة"],
  title:["Life-cycle comparisons","Livscyklussammenligninger","مقارنات دورة الحياة"],
  intro:[
    "What if the systems in these studies supplied the same amounts of energy? Each study has its own boundaries. Keep the results separate from each other and from the national balance.",
    "Hvad hvis systemerne i disse studier leverede samme mængder energi? Hvert studie har sin egen afgrænsning. Hold resultaterne adskilt fra hinanden og fra landets balance.",
    "ماذا لو وفرت الأنظمة المدروسة كميات الطاقة نفسها؟ لكل دراسة حدودها. لا تجمع هذه النتائج مع بعضها أو مع الرصيد الوطني."
  ],
  gross:["Domestic generation","Indenlandsk elproduktion","التوليد المحلي"],
  cur:["Curtailed across the grid","Nedreguleret i nettet","الكهرباء المهدرة على الشبكة"],
  hydrogen:["Power from hydrogen","El fra brint","كهرباء من الهيدروجين"],
  limit:[
    "Electricity uses gross generation before curtailment and budget limits, including exports. Imports and power recovered from hydrogen are excluded. Results use fixed reference plants for all years, without dividing burdens between heat and power.",
    "El opgøres før nedregulering og budgetgrænser, inklusive eksport. Import og el fra brint er udeladt. Samme referenceanlæg bruges i alle år uden fordeling af belastningen mellem el og varme.",
    "نعتمد إجمالي التوليد قبل خفض الإنتاج وقيود الميزانية، مع الصادرات ودون الواردات والكهرباء المستردة من الهيدروجين. نستخدم المحطات المرجعية نفسها لكل السنوات دون توزيع الأثر بين الحرارة والكهرباء."
  ],
  climate:["Climate change","Klimaændringer","تغير المناخ"],
  mean:["Per covered kWh","Pr. dækket kWh","لكل كيلوواط ساعة مشمولة"],
  period:["Selected period","Valgt periode","الفترة المختارة"],
  covered:["Generation covered","Omfattet elproduktion","التوليد المشمول"],
  share:["Share of generation covered","Andel af produktionen","نسبة التوليد المشمولة"],
  nrel:["Electricity by source · NREL","El efter kilde · NREL","الكهرباء حسب المصدر · NREL"],
  factor:["Full life cycle per kWh","Hele livscyklussen pr. kWh","دورة الحياة الكاملة لكل كيلوواط ساعة"],
  phases:["Emissions by life-cycle stage","Udledning pr. livscyklusfase","الانبعاثات حسب مرحلة دورة الحياة"],
  order:[
    "In order, each row shows construction and other initial inputs, combustion, other operation and end of life in g CO₂e/kWh. These are separate medians from different samples. Do not sum them. NR means unreported, a dash means inapplicable and ~ means approximate.",
    "Rækkefølgen er anlæg og andre første input, forbrænding, øvrig drift og afvikling i g CO₂e/kWh. Medianerne kommer fra forskellige stikprøver og må ikke lægges sammen. NR er uoplyst, en streg betyder ikke relevant og ~ betyder cirka.",
    "بالترتيب، يعرض كل صف الإنشاء والمدخلات الأولية والاحتراق وبقية التشغيل ونهاية العمر بالغرام المكافئ لثاني أكسيد الكربون لكل كيلوواط ساعة. هذه قيم وسيطة من عينات مختلفة، فلا تجمعها. تعني NR غياب البيانات والشرطة أن البند لا ينطبق والرمز ~ أن القيمة تقريبية."
  ],
  nrelNote:[
    "Multiply each source’s kWh by its published life-cycle median. Divide their sum by covered kWh. Wind uses one factor for land and sea. Biomass represents wood. A dash means no matching output.",
    "Gang hver kildes kWh med den offentliggjorte median for hele livscyklussen. Del summen med de dækkede kWh. Vind på land og hav har samme faktor. Biomasse repræsenterer træ. En streg betyder, at der ingen tilsvarende produktion er.",
    "نضرب إنتاج كل مصدر في وسيط أثر دورة حياته المنشور، ثم نقسم المجموع على الإنتاج المشمول. للرياح البرية والبحرية معامل واحد وتمثل الكتلة الحيوية الخشب. تعني الشرطة عدم وجود إنتاج مطابق."
  ],
  hydro:["Hydropower","Vandkraft","كهرومائية"],
  nuclear:["Nuclear","Atomkraft","نووية"],
  wind:["Onshore wind","Landvind","رياح برية"],
  sea:["Offshore wind","Havvind","رياح بحرية"],
  sun:["Solar PV","Solceller","خلايا شمسية"],
  wood:["Wood","Træ","خشب"],
  gas:["Natural gas","Naturgas","غاز طبيعي"],
  oil:["Oil","Olie","نفط"],
  coal:["Coal","Kul","فحم"],
  denmark:["18 environmental indicators · Denmark","18 miljøindikatorer · Danmark","١٨ مؤشرًا بيئيًا · الدنمارك"],
  dkNote:[
    "2017 Danish reference data for oil, coal, solar, wind, gas and biomass. Hydro and nuclear are outside this table. The values describe potential impacts over the supply chain. Water depletion differs from local water withdrawals.",
    "Danske referencedata fra 2017 for olie, kul, sol, vind, gas og biomasse. Vandkraft og atomkraft er udeladt her. Tallene viser mulige påvirkninger i forsyningskæden. Udtømning af vandressourcer er noget andet end lokal vandindvinding.",
    "بيانات دنماركية مرجعية لعام ٢٠١٧ للنفط والفحم والشمس والرياح والغاز والكتلة الحيوية. يستثني الجدول الطاقة المائية والنووية. تشير القيم إلى آثار محتملة عبر سلسلة التوريد. يختلف استنزاف المياه عن السحب المحلي."
  ],
  fossil:["Fossil depletion","Forbrug af fossile ressourcer","استنزاف الموارد الأحفورية"],
  marine:["Marine eutrophication","Næringsbelastning af havet","إثراء البحار بالمغذيات"],
  acid:["Terrestrial acidification","Forsuring på land","تحمّض التربة"],
  radiation:["Ionizing radiation","Ioniserende stråling","الإشعاع المؤين"],
  freshTox:["Freshwater ecotoxicity","Økotoksicitet i ferskvand","السمية البيئية للمياه العذبة"],
  oxidants:["Photochemical oxidants","Fotokemiske oxidanter","المؤكسدات الضوئية الكيميائية"],
  landTox:["Terrestrial ecotoxicity","Økotoksicitet på land","السمية البيئية على اليابسة"],
  marineTox:["Marine ecotoxicity","Økotoksicitet i havet","السمية البيئية البحرية"],
  particles:["Particulate matter formation","Partikeldannelse","تكوّن الجسيمات الدقيقة"],
  human:["Human toxicity","Toksicitet for mennesker","السمية البشرية"],
  metal:["Metal depletion","Forbrug af metaller","استنزاف المعادن"],
  transform:["Natural land transformation","Omdannelse af naturareal","تحويل الأراضي الطبيعية"],
  urban:["Urban land occupation","Byareal i brug","شغل الأراضي الحضرية"],
  water:["Water depletion","Udtømning af vandressourcer","استنزاف المياه"],
  freshwater:["Freshwater eutrophication","Næringsbelastning af ferskvand","إثراء المياه العذبة بالمغذيات"],
  ozone:["Ozone depletion","Nedbrydning af ozonlaget","استنزاف الأوزون"],
  agriculture:["Agricultural land occupation","Landbrugsareal i brug","شغل الأراضي الزراعية"],
  land:["Land use","Arealanvendelse","استخدام الأراضي"],
  dissipated:["Dissipated water","Vandtab","المياه المبددة"],
  minerals:["Minerals and metals","Mineraler og metaller","المعادن والفلزات"],
  unece:["Electricity and carbon capture · UNECE","El og CO₂-fangst · UNECE","الكهرباء واحتجاز الكربون · UNECE"],
  euNote:[
    "European plants in 2020 for coal, gas, solar and wind, plus a global nuclear average. The next comparison holds only coal and gas electricity constant. Capture and storage can lower emissions and increase water demand.",
    "Europæiske anlæg i 2020 for kul, gas, sol og vind samt et globalt gennemsnit for atomkraft. Næste sammenligning gælder samme mængde el fra kul og gas alene. Fangst og lagring kan sænke udledningen og øge vandbehovet.",
    "محطات أوروبية عام ٢٠٢٠ للفحم والغاز والشمس والرياح ومتوسط عالمي للطاقة النووية. نقارن بعدها كمية الكهرباء نفسها من الفحم والغاز فقط. قد يخفض الاحتجاز والتخزين الانبعاثات ويزيدا الطلب على المياه."
  ],
  thermal:["Coal and gas only","Kun kul og gas","الفحم والغاز فقط"],
  plain:["Without capture","Uden fangst","دون احتجاز"],
  ccs:["With capture","Med fangst","مع الاحتجاز"],
  fuel:["Fuels from extraction to use · JRC","Brændsler fra udvinding til brug · JRC","الوقود من الاستخراج إلى الاستخدام · JRC"],
  fuelNote:[
    "European references per unit of fuel energy, lower heating value. Supply includes extraction, processing and transport. Each oil example uses the entire oil quantity separately. Fuels for electricity are already included.",
    "Europæiske referencer pr. energienhed ved nedre brændværdi. Forsyning omfatter udvinding, forarbejdning og transport. Hvert olieeksempel bruger hele oliemængden for sig. Brændsler til el er allerede med.",
    "قيم أوروبية مرجعية لكل وحدة طاقة على أساس القيمة الحرارية الدنيا. يشمل الإمداد الاستخراج والمعالجة والنقل. يفترض كل مثال نفطي كامل كمية النفط على حدة. يشمل الوقود ما استُخدم لتوليد الكهرباء."
  ],
  direct:["Use only","Kun brug","الاستخدام فقط"],
  full:["Supply and use","Forsyning og brug","الإمداد والاستخدام"],
  bituminous:["Bituminous coal","Stenkul","فحم حجري"],
  peat:["Peat","Tørv","خث"],
  heating:["Heating oil","Fyringsolie","زيت التدفئة"],
  diesel:["Diesel","Diesel","ديزل"],
  petrol:["Petrol","Benzin","بنزين"],
  trade:["Power imports · Denmark","Elimport · Danmark","واردات الكهرباء · الدنمارك"],
  imports:["Positive net imports by grid","Positiv nettoimport pr. net","صافي الواردات الموجب لكل شبكة"],
  nordic:["Nordic supply","Nordisk el","إمداد من دول الشمال"],
  continental:["Continental supply","Kontinental el","إمداد من القارة الأوروبية"],
  tradeNote:[
    "Compare two 2017 sources for the same imports. The game does not trace actual suppliers here.",
    "Sammenlign to kilder fra 2017 for samme import. Spillet sporer ikke de faktiske leverandører her.",
    "نقارن مصدرين من عام ٢٠١٧ لكمية الواردات نفسها. لا تتتبّع اللعبة المورّدين الفعليين هنا."
  ],
  ships:["Hydrogen, ammonia and methanol at sea","Brint, ammoniak og metanol til søs","الهيدروجين والأمونيا والميثانول في البحر"],
  shipsNote:[
    "Imagine each product used separately as the main fuel of a ship below 200,000 DWT. Fuel is supplied from Australia to South Korea. The study compares the 2022 Australian grid with a projected 2050 global grid. It excludes pilot fuel and shipbuilding here. Hydrogen also feeds other products, so never add these cases.",
    "Brug hvert produkt for sig som hovedbrændstof på et skib under 200.000 DWT. Brændstoffet leveres fra Australien til Sydkorea. Studiet sammenligner australsk el i 2022 med et globalt skøn for 2050. Her er tændbrændstof og skibsbygning udeladt. Brint indgår også i andre produkter, så læg aldrig resultaterne sammen.",
    "نفترض استخدام كل منتج على حدة وقودًا رئيسيًا لسفينة تقل حمولتها الساكنة عن ٢٠٠ ألف طن. يُورّد الوقود من أستراليا إلى كوريا الجنوبية. تقارن الدراسة شبكة أستراليا عام ٢٠٢٢ بشبكة عالمية متوقعة عام ٢٠٥٠. نستبعد وقود الإشعال وبناء السفينة. يدخل الهيدروجين في منتجات أخرى، فلا تجمع الحالات."
  ],
  routes:[
    "PEM electrolysis supplies hydrogen. Ammonia uses alkaline electrolysis and cryogenic air separation. Methanol uses PEM and direct air capture. The study credits the captured CO₂ against combustion, although exhaust still contains CO₂.",
    "Brint fremstilles ved PEM-elektrolyse. Ammoniak bygger på alkalisk elektrolyse og kryogen luftseparation. Metanol bruger PEM og CO₂ fra luften. Studiet modregner fanget CO₂ ved forbrændingen, selv om udstødningen stadig indeholder CO₂.",
    "ينتج الهيدروجين بالتحليل الكهربائي الغشائي، والأمونيا بالتحليل القلوي وفصل الهواء بالتبريد العميق، والميثانول بالتحليل الغشائي والتقاط الكربون من الهواء. تخصم الدراسة الكربون الملتقط من حساب الاحتراق رغم وجوده في العادم."
  ],
  h2:["Hydrogen","Brint","الهيدروجين"],
  ammonia:["Ammonia","Ammoniak","الأمونيا"],
  efuel:["Methanol","Metanol","الميثانول"],
  supply:["Fuel supply","Forsyning","إمداد الوقود"],
  use:["At sea","Til søs","في البحر"],
  points:["billion points","mia. point","مليار نقطة"],
  volume:["million m³","mio. m³","مليون م³"],
  dkCredit:["Selected and converted from","Udvalgt og omregnet fra","اختيرت القيم وحُوّلت من"]
};

const cite = (href, title) => '<a href="' + href +
  '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline"><bdi>' + title + '</bdi></a>';
const dk = cite("https://doi.org/10.1016/j.dib.2019.01.032", "Karl, Maslesa &amp; Birkved (2019) · 1") +
  " · " + cite("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0");
const note = text => '<p class="g-hint">' + text + '</p>';
const isolate = text => '<bdi dir="ltr">' + text + '</bdi>';
const fold = (title, body, source) =>
  '<details style="border-top:1px solid var(--line)"><summary style="cursor:pointer;font-weight:600;padding:.85em 0">' +
  title + '</summary>' + body + note(source) + '</details>';
const matrix = (caption, rows) =>
  '<table style="width:100%;table-layout:fixed;border-collapse:collapse;font-variant-numeric:tabular-nums;margin:0 0 1em">' +
  '<caption style="text-align:start;font-weight:650;padding:.55em 0">' + caption + '</caption><tbody>' +
  rows.map(([name, value]) => '<tr style="border-top:1px solid var(--line)">' +
    '<th scope="row" style="text-align:start;padding:.48em .2em .48em 0;font-weight:500;width:46%">' + name +
    '</th><td style="text-align:end;padding-block:.48em">' + value + '</td></tr>').join("") + '</tbody></table>';

// Only static labels and formatted numeric results are inserted into the HTML.
export function impactMarkup(report, i, number) {
  const {power:p, products, fossil} = report;
  if (!p || !products || !fossil) return "";
  const t = key => words[key][i];
  const qty = (x, unit) => isolate(number(x, unit));
  const mt = x => qty(x, "Mt CO₂e");
  const energy = x => qty(x, "TWh");
  const pair = (a,b) => a + '<br><span style="font-size:.9em;color:var(--ink2)">' + b + '</span>';
  const total = a => qty(a.value, ({"billion points":t("points"),"million m³":t("volume")})[a.totalUnit] || a.totalUnit);
  const scope = method => [
    [t("covered"), energy(method.covered)],
    [t("share"), qty(method.coverage, "%")]
  ];
  const effects = method => method.impacts.map(a =>
    [t(a.key === "water" && method !== p.denmark ? "dissipated" : a.key), total(a)]);
  const co2 = p.nrel.impacts[0], trade = products.trade;
  const emissions = emissionLCA(p, fossil), imported = importImpacts(trade.netImports);
  const range = (low, high, unit) => low == null ? "—" :
    isolate(number(low, "").trim() + " – " + number(high, unit));
  const intervals = emissions ? fold(t("emissions"), note(t("basis")) +
    matrix(t("mean"), emissions.electricity.map((r,j) => [t(r.key),
      range(r.lowRate, r.highRate, ["g CO₂e/kWh", "mg NOₓ/kWh", "mg SO₂/kWh"][j])])) +
    matrix(t("period") + " · " + energy(p.total), emissions.electricity.map((r,j) => [t(r.key),
      range(r.low, r.high, ["Mt CO₂e", "kt NOₓ", "kt SO₂"][j])])) + note(t("caveat")),
    cite("https://doi.org/10.1016/j.rser.2013.08.013", "Turconi, Boldrin &amp; Astrup (2013) · 2")) : "";
  const credit = t("dkCredit") + " " + dk;
  const nrelSource = cite("https://www.nrel.gov/docs/fy21osti/80580.pdf#page=3", "NREL (2021) · 1");
  const header = '<section class="g-impact" style="margin-block:1.5em;overflow-wrap:anywhere">' +
    '<h3>' + t("title") + '</h3>' + note(t("intro")) +
    '<ul class="g-ends"><li><b>' + qty(co2.intensity, co2.unit) + '</b>' + t("mean") +
    ' · NREL</li><li><b>' + mt(co2.value) + '</b>' + t("period") + ' · NREL</li></ul>' +
    note(t("limit"));
  const electric = fold(t("nrel"),
    matrix(t("gross"), [...scope(p.nrel), [t("cur"), energy(p.curtailed)], [t("hydrogen"), energy(p.hydrogen)]]) +
    note(t("nrelNote")) +
    matrix(t("factor"), p.nrel.rows.map(r => [pair(t(r.key === "water" ? "hydro" : r.key), energy(r.twh)),
      qty(r.factors[0], co2.unit)])) +
    fold(t("phases"), note(t("order")) + matrix("g CO₂e/kWh", p.nrel.rows.map(r => [
      t(r.key === "water" ? "hydro" : r.key), isolate(r.stages.join(" · ").replace(/</g,"&lt;"))
    ])), nrelSource), nrelSource);
  const denmark = fold(t("denmark"), note(t("dkNote")) +
    matrix(t("period"), [...scope(p.denmark), ...effects(p.denmark)]), credit);
  const unece = fold(t("unece"), note(t("euNote")) +
    matrix(t("period"), [...scope(p.unece), ...effects(p.unece)]) +
    matrix(t("thermal"), scope(p.thermal)) +
    matrix(t("plain"), effects(p.thermal)) + matrix(t("ccs"), effects(p.ccs)),
    cite("https://unece.org/sites/default/files/2022-07/LCA_0708_correction.pdf#page=84", "UNECE (2022) · 13"));
  const imports = fold(t("trade"), note(t("tradeNote")) +
    matrix(t("imports") + " · " + energy(trade.netImports),
      [[t("nordic"), mt(trade.nordic)], [t("continental"), mt(trade.continental)]]) +
    (imported ? fold(t("otherImpacts"), ["nordic","continental"].map(region =>
      matrix(t(region), imported[region].filter(a => a.key !== "climate").map(a =>
        [t(a.key), total(a)]))).join(""), credit) : ""), credit);
  const jrc = cite("https://doi.org/10.2760/014585", "Bastos, Monforti-Ferrario &amp; Melica (2024) · 4");
  const fuels = fold(t("fuel"), note(t("fuelNote")) +
    (emissions ? '<h4>' + t("fuelCases") + '</h4>' + note(t("oilCase")) +
      emissions.fuels.map(r => matrix(t(r.key) + " · " + energy(r.twh),
        [[t("supply"), mt(r.supply)], [t("direct"), mt(r.direct)], [t("full"), mt(r.full)]])).join("") : "") +
    fold(t("single"), fossil.map(r => matrix(t(r.key) + " · " + energy(r.twh),
      [[t("direct"), mt(r.direct)], [t("full"), mt(r.full)]])).join(""), jrc), jrc);
  const ships = fold(t("ships"), note(t("shipsNote")) + note(t("routes")) +
    products.fuels.map(f => matrix(t(f.key === "hydrogen" ? "h2" : f.key) + " · " + energy(f.twh),
      f.cases.flatMap(c => [
        [t("supply") + " · " + c.year, qty(c.supply, "g CO₂e/MJ")],
        [t("use") + " · " + c.year, qty(c.use, "g CO₂e/MJ")],
        [t("full") + " · " + c.year, pair(mt(c.total), qty(c.intensity, "g CO₂e/MJ"))]
      ]))).join(""),
    cite("https://doi.org/10.1016/j.rser.2025.116219", "Ha et al. (2026) · §3.1 &amp; 13"));
  return header + electric + intervals + denmark + unece + imports + fuels + ships + '</section>';
}
