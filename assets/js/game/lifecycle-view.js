// The end screen loads this module. Replay only on demand and never use storage.
import { replay } from "./code.js";
import { enter, world, N } from "./engine.js";
import { lifeCycle } from "./lifecycle.js";

const words = {
  title: ["Sustainability", "Bæredygtighed", "الاستدامة"],
  open: ["Explore the inventory", "Se opgørelsen", "استعرض الجرد"],
  period: ["Period", "Periode", "الفترة"],
  scope: [
    "This partial life-cycle inventory covers the whole simulated country. The balance includes fuel use, selected imports and land measures. A negative balance does not establish a negative product footprint.",
    "Denne delvise livscyklusopgørelse dækker hele det simulerede land. Balancen omfatter brændsler, udvalgt import og arealtiltag. En negativ balance betyder ikke nødvendigvis, at et produkt har et negativt klimaaftryk.",
    "يشمل هذا الجرد الجزئي لدورة الحياة كامل البلد في المحاكاة. يشمل الرصيد الوقود وبعض الواردات وتدابير استخدام الأراضي. لا يعني الرصيد السالب أن البصمة الكربونية لمنتج ما سالبة."
  ],
  missing: [
    "Extraction, transport, equipment production and disposal lack a separate assessment. Water use, toxicity and biodiversity remain unknown. The game assigns no score here.",
    "Udvinding, transport, fremstilling af udstyr og bortskaffelse er ikke vurderet særskilt. Vandforbrug, toksicitet og biodiversitet er ukendte. Spillet giver ingen point her.",
    "لم يُقيّم الاستخراج والنقل وتصنيع المعدات والتخلص منها بصورة منفصلة. لا تتوفر نتائج لاستهلاك المياه أو السمية أو التنوع الحيوي. لا يمنح اللعب نقاطًا على هذا الجرد."
  ],
  failed: ["The replay could not be verified.", "Gengivelsen kunne ikke bekræftes.", "تعذّر التحقق من إعادة اللعب."],
  net: ["Net emissions", "Nettoudledning", "صافي الانبعاثات"],
  per: ["Per person per year", "Pr. person om året", "لكل شخص في السنة"],
  sources: ["Greenhouse gas balance", "Drivhusgasbalance", "رصيد غازات الدفيئة"],
  outcomes: ["Costs and access to energy", "Omkostninger og adgang til energi", "التكاليف والحصول على الطاقة"],
  activity: ["Physical flows", "Fysiske strømme", "التدفقات المادية"],
  note: [
    "Totals cover the selected years. Fuel use includes power generation. Methane and nitrous oxide already count in net emissions. Do not add these flows to the balance. A dash means no demand.",
    "Tallene dækker de valgte år. Brændsler omfatter elproduktion. Metan og lattergas indgår allerede i nettoudledningen. Læg ikke strømmene til balancen. En streg betyder intet behov.",
    "تغطي المجاميع السنوات المحددة. يشمل الوقود توليد الكهرباء. يحتسب صافي الانبعاثات الميثان وأكسيد النيتروز بالفعل. لا تُضف هذه التدفقات إلى الرصيد. تعني الشرطة عدم وجود طلب."
  ],
  fuel: ["Fuels", "Brændsler", "الوقود"],
  imports: ["Imported power and fertiliser", "Importeret el og gødning", "الكهرباء والأسمدة المستوردة"],
  cement: ["Cement", "Cement", "الأسمنت"],
  other: ["Farms, waste and other gases", "Landbrug, affald og andre gasser", "الزراعة والنفايات وغازات أخرى"],
  land: ["Baseline land balance", "Grundbalance for arealer", "رصيد الأراضي الأساسي"],
  credits: ["Storage and land measures", "Lagring og arealtiltag", "التخزين وتدابير الأراضي"],
  added: ["Generating capacity built", "Ny elkapacitet", "قدرة التوليد المضافة"],
  retired: ["Generating capacity retired", "Udfaset elkapacitet", "قدرة التوليد المسحوبة"],
  coal: ["Coal", "Kul", "الفحم"],
  oil: ["Oil", "Olie", "النفط"],
  gas: ["Fossil gas", "Fossilgas", "الغاز الأحفوري"],
  peat: ["Peat", "Tørv", "الخث"],
  power: ["Power imports after netting", "Nettoimport af el pr. net", "واردات الكهرباء الصافية حسب الشبكة"],
  hydrogen: ["Hydrogen produced", "Produceret brint", "الهيدروجين المنتج"],
  ammonia: ["Ammonia produced", "Produceret ammoniak", "الأمونيا المنتجة"],
  efuel: ["Synthetic fuel produced", "Produceret syntetisk brændstof", "الوقود الاصطناعي المنتج"],
  ch4: ["Methane", "Metan", "الميثان"],
  n2o: ["Nitrous oxide", "Lattergas", "أكسيد النيتروز"],
  miss: ["Unmet grid demand before budget limits", "Udækket elbehov før budgetgrænsen", "عجز الكهرباء قبل قيود الميزانية"],
  heat: ["Heat demand met", "Dækket varmebehov", "الطلب الملبّى على التدفئة"],
  cost: ["Game spending per person per year", "Udgift i spillet pr. person om året", "إنفاق اللعبة لكل شخص في السنة"]
};
const language = lang => ({da:1, ar:2})[lang.split("-")[0]] || 0;

// The engine installs a world's tables globally. Restore them even if decoding fails.
export function inventoryPeriods(text, final) {
  const before = world(), states = [];
  try {
    const end = replay(text, s => states.push(s));
    if (end.t !== N || final.t !== N || end.world !== final.world ||
        end.deg !== final.deg || end.wel !== final.wel || end.paid !== final.paid ||
        end.built.length !== final.built.length || end.built.some((v, i) => v !== final.built[i]) ||
        end.co2.length !== final.co2.length ||
        end.co2.some((v, i) => v !== final.co2[i])) return [];
    return [lifeCycle(states), ...states.map((s, i) => lifeCycle(s, states[i-1]))];
  } finally {
    if (world() !== before) enter(before);
  }
}

export function inventoryMarkup(report, lang) {
  const i = language(lang), label = k => words[k][i];
  const format = new Intl.NumberFormat(["en", "da", "ar"][i], {maximumSignificantDigits: 4});
  const number = (value, unit) => {
    if (value == null) return "—";
    const roundedUp = unit === "%" && value < 100 && format.format(value) === format.format(100);
    return (roundedUp ? "&lt;" : "") + format.format(value) + " " + unit;
  };
  const table = (key, rows) => '<table style="width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums">' +
    '<caption style="text-align:start;font-weight:650;padding:1.15em 0 .45em;color:var(--ink)">' + label(key) + '</caption><tbody>' +
    rows.map(({key, value, unit}) =>
      '<tr style="border-top:1px solid var(--line);font-weight:' + (key === "net" ? 700 : 400) +
      '"><th scope="row" style="text-align:start;font-weight:inherit;padding:.36em 0;overflow-wrap:anywhere">' +
      label(key) + '</th><td style="text-align:end;padding-inline-start:.6em;white-space:nowrap"><bdi dir="ltr">' +
      number(value, unit) + '</bdi></td></tr>').join("") + '</tbody></table>';
  return table("sources", [...report.rows,
    {key:"net", value:report.net, unit:"Mt CO₂e"},
    {key:"per", value:report.perPerson, unit:"t CO₂e"}]) +
    table("outcomes", report.sustainability) + table("activity", report.flows) +
    '<p class="g-hint">' + label("note") + '</p><p class="g-hint">' + label("missing") + '</p>';
}

export function mountInventory(anchor, text, final) {
  const doc = anchor.ownerDocument, lang = doc.documentElement.lang || "en";
  const label = k => words[k][language(lang)];
  const section = doc.createElement("section");
  section.className = "g-af";
  section.innerHTML = '<h3>' + label("title") + '</h3><p>' + label("scope") +
    '</p><details><summary style="cursor:pointer;padding:.75em 0;font-weight:600">' + label("open") +
    '</summary><label>' + label("period") +
    ' <select dir="ltr" style="font:inherit;padding:.45em"></select></label><div></div></details>';
  const details = section.querySelector("details"), select = section.querySelector("select");
  details.addEventListener("toggle", () => {
    if (!details.open || select.options.length) return;
    let reports;
    try { reports = inventoryPeriods(text, final); } catch { reports = []; }
    if (!reports.length) {
      details.querySelector("label").textContent = label("failed");
      return;
    }
    for (const {start, end} of reports) {
      const option = doc.createElement("option");
      option.textContent = start + "–" + (end - 1);
      select.append(option);
    }
    const show = () => { details.querySelector("div").innerHTML = inventoryMarkup(reports[select.selectedIndex], lang); };
    select.addEventListener("change", show);
    show();
  });
  anchor.before(section);
}
