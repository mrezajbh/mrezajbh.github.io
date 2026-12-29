// The end screen loads this module. Replay only on demand and never use storage.
import { replay } from "./code.js";
import { enter, world, N } from "./engine.js";
import { lifeCycle } from "./lifecycle.js";

import { impactMarkup } from "../../../../assets/js/game/impact-view.js";
import { mountScenarios } from "./scenario-view.js";

const words = {
  title: ["Sustainability", "Bæredygtighed", "الاستدامة"],
  open: ["Compare scenarios and impacts", "Sammenlign scenarier og påvirkninger", "قارن السيناريوهات والآثار"],
  period: ["Period", "Periode", "الفترة"],
  delta: ["Selected plan minus your game for this period", "Valgt plan minus dit spil i perioden", "الخطة المختارة ناقص نتيجتك في هذه الفترة"],
  points: ["percentage points", "procentpoint", "نقطة مئوية"],
  intensity: ["Electricity intensity · NREL", "Elintensitet · NREL", "كثافة الانبعاثات الكهربائية · NREL"],
  scope: [
    "See how your choices affected emissions, energy access and costs. Explore published plans in all 14 worlds. Life-cycle comparisons use research data and have no effect on your score.",
    "Se, hvordan dine valg påvirkede udledning, energiforsyning og omkostninger. Udforsk offentliggjorte planer i alle 14 verdener. Livscyklussammenligninger bygger på forskning og påvirker ikke dine point.",
    "اكتشف أثر اختياراتك على الانبعاثات وتوفر الطاقة والتكلفة. استعرض الخطط المنشورة في العوالم الأربعة عشر. تستند مقارنات دورة الحياة إلى بيانات بحثية ولا تغيّر نتيجتك."
  ],
  missing: [
    "The national balance covers the game’s emissions and removals. A complete countrywide life-cycle assessment would also need supply chains, equipment disposal, impacts on biodiversity, long-term storage and a way to divide impacts among products. Missing impacts remain unknown.",
    "Landets balance viser spillets udledninger og optag. En fuld livscyklusvurdering af landet kræver også viden om forsyningskæder, bortskaffelse af udstyr, biodiversitet, langtidslagring og fordeling mellem produkter. Manglende påvirkninger er ukendte.",
    "يعرض الرصيد الوطني انبعاثات اللعبة وما أزيل منها. يتطلب التقييم الوطني الكامل لدورة الحياة بيانات سلاسل التوريد والتخلص من المعدات والتنوع الحيوي والتخزين الطويل الأجل وتوزيع الآثار بين المنتجات. تظل الآثار الناقصة مجهولة."
  ],
  failed: ["The replay could not be verified.", "Gengivelsen kunne ikke bekræftes.", "تعذّر التحقق من إعادة اللعب."],
  net: ["Net emissions", "Nettoudledning", "صافي الانبعاثات"],
  per: ["Per person per year", "Pr. person om året", "لكل شخص في السنة"],
  sources: ["Greenhouse gas balance", "Drivhusgasbalance", "رصيد غازات الدفيئة"],
  outcomes: ["Costs and access to energy", "Omkostninger og adgang til energi", "التكاليف والحصول على الطاقة"],
  activity: ["Physical flows", "Fysiske strømme", "التدفقات المادية"],
  note: [
    "Totals cover the selected years. Fuel use includes power generation. Methane and nitrous oxide already count in net emissions. Do not add these flows to the balance. A dash in the service indicators means there was no demand.",
    "Tallene dækker de valgte år. Brændsler omfatter elproduktion. Metan og lattergas indgår allerede i nettoudledningen. Læg ikke strømmene til balancen. En streg ved forsyning betyder, at der ikke var noget behov.",
    "تغطي المجاميع السنوات المحددة. يشمل الوقود توليد الكهرباء. يحتسب صافي الانبعاثات الميثان وأكسيد النيتروز بالفعل. لا تُضف هذه التدفقات إلى الرصيد. تعني الشرطة في مؤشرات تلبية الاحتياجات عدم وجود طلب."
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
export function inventoryPeriods(text, final, expectedWorld = final?.world) {
  const before = world(), states = [];
  try {
    const end = replay(text, s => states.push(s));
    if (end.t !== N || end.world !== expectedWorld) return [];
    if (final && (final.t !== N || end.world !== final.world ||
        end.deg !== final.deg || end.wel !== final.wel || end.paid !== final.paid ||
        end.built.length !== final.built.length || end.built.some((v, i) => v !== final.built[i]) ||
        end.co2.length !== final.co2.length ||
        end.co2.some((v, i) => v !== final.co2[i]))) return [];
    return [lifeCycle(states), ...states.map((s, i) => lifeCycle(s, states[i-1]))];
  } finally {
    if (world() !== before) enter(before);
  }
}

export function inventoryMarkup(report, lang, own = report) {
  const i = language(lang), label = k => words[k][i];
  const format = new Intl.NumberFormat(["en", "da", "ar"][i], {maximumSignificantDigits: 4});
  const number = (value, unit) => {
    if (value == null) return "—";
    const roundedUp = unit === "%" && value < 100 && format.format(value) === format.format(100);
    return (roundedUp ? "&lt;" : "") + format.format(value) + " " + unit;
  };
  const table = (key, rows) => '<table style="width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums">' +
    '<caption style="text-align:start;font-weight:650;padding:1.15em 0 .45em;color:var(--ink)">' + label(key) + '</caption><tbody>' +
    rows.map(({key, value, unit, signed}) =>
      '<tr style="border-top:1px solid var(--line);font-weight:' + (key === "net" ? 700 : 400) +
      '"><th scope="row" style="text-align:start;font-weight:inherit;padding:.36em 0;overflow-wrap:anywhere">' +
      label(key) + '</th><td style="text-align:end;padding-inline-start:.6em;overflow-wrap:anywhere"><bdi dir="ltr">' +
      (signed && value > 0 ? "+" : "") + number(value, unit) + '</bdi></td></tr>').join("") + '</tbody></table>';
  // Match the time interval and units. Percentages differ in percentage points.
  const difference = (key, selected, base, unit) => ({
    key, signed:true, unit, value:selected == null || base == null ? null : selected - base
  });
  const delta = own !== report && own.start === report.start && own.end === report.end
    ? table("delta", [
      difference("net", report.net, own.net, "Mt CO₂e"),
      ...report.sustainability.map(r => difference(r.key, r.value,
        own.sustainability.find(x => x.key === r.key).value, r.unit === "%" ? label("points") : r.unit)),
      difference("intensity", report.power?.nrel.impacts[0].intensity, own.power?.nrel.impacts[0].intensity, "g CO₂e/kWh")
    ]) : "";
  return delta + table("sources", [...report.rows,
    {key:"net", value:report.net, unit:"Mt CO₂e"},
    {key:"per", value:report.perPerson, unit:"t CO₂e"}]) +
    table("outcomes", report.sustainability) +
    impactMarkup(report, i, number) + table("activity", report.flows) +
    '<p class="g-hint">' + label("note") + '</p><p class="g-hint">' + label("missing") + '</p>';
}

// A plan can finish loading while the reader is exploring an impact table.
// Keep the exact occurrence of repeated citation links, even inside nested folds.
export function renderInventory(box, html, period) {
  const active = box.ownerDocument.activeElement, controls = "summary, a[href]";
  const index = box.contains(active) ? Array.from(box.querySelectorAll(controls)).indexOf(active) : -1;
  const expanded = Array.from(box.querySelectorAll("details"), d => d.open);
  box.innerHTML = html;
  box.querySelectorAll("details").forEach((d, j) => { if (expanded[j]) d.open = true; });
  if (index < 0) return;
  const next = box.querySelectorAll(controls)[index];
  if (next && next.tagName === active.tagName && next.href === active.href &&
      next.textContent === active.textContent) next.focus();
  else period.focus();
}

export function mountInventory(anchor, text, final) {
  const doc = anchor.ownerDocument, lang = doc.documentElement.lang || "en";
  const label = k => words[k][language(lang)];
  const section = doc.createElement("section");
  section.className = "g-af";
  section.innerHTML = '<h3>' + label("title") + '</h3><p>' + label("scope") +
    '</p><details><summary style="cursor:pointer;padding:.75em 0;font-weight:600">' + label("open") +
    '</summary><div class="g-scenarios"></div><label>' + label("period") +
    ' <select data-period class="g-period" dir="ltr" style="font:inherit;padding:.45em"></select></label><div class="g-inventory"></div></details>';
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
    const own = reports;
    const show = () => {
      const box = details.querySelector(".g-inventory"), index = select.selectedIndex;
      renderInventory(box, inventoryMarkup(reports[index], lang, own[index]), select);
    };
    select.addEventListener("change", show);
    show();
    mountScenarios(details.querySelector(".g-scenarios"), reports, inventoryPeriods, updated => {
      reports = updated;
      show();
    }, lang);
  });
  anchor.before(section);
}
/* made by a program from /assets/js/game/lifecycle-view.js, sha256 1626fc54deb50a4a */
