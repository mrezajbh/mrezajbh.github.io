// Published computer plans only. Replaying a plan never submits or replaces a game.
import { WORLDS } from "./worlds.js";

const words = {
  world:["World","Verden","العالم"],
  own:["Your game","Dit spil","لعبتك"],
  plan:["Published plan","Offentliggjort plan","الخطة المنشورة"],
  early:["Choices from 1850","Valg fra 1850","اختيارات من عام 1850"],
  late:["Choices from 2020","Valg fra 2020","اختيارات من عام 2020"],
  scope:[
    "Each world has its own plans. Differences reflect both the rules and the choices. The 2020 plan starts from the game’s historical policy under each world’s rules.",
    "Hver verden har sine egne planer. Forskellene skyldes både regler og valg. Planen fra 2020 tager udgangspunkt i spillets historiske valg under hver verdens regler.",
    "لكل عالم خططه. تعكس الفروق القواعد والاختيارات معًا. تنطلق خطة عام 2020 من سياسة اللعبة التاريخية وفق قواعد كل عالم."
  ],
  loading:["Loading a plan. Previous results remain visible.","Henter en plan. De tidligere resultater vises stadig.","جارٍ تحميل الخطة. تظل النتائج السابقة ظاهرة."],
  error:["Plan unavailable. Showing your game.","Planen er ikke tilgængelig. Dit spil vises.","الخطة غير متاحة. تظهر نتائج لعبتك."],
  warming:["Warming by 2050 if everyone followed this path from 1850","Opvarmning i 2050, hvis alle fulgte denne vej fra 1850","الاحترار بحلول عام 2050 لو اتبع الجميع هذا المسار منذ 1850"],
  goals:["Full-game goals","Mål for hele spillet","أهداف اللعبة الكاملة"],
  towns:["All 13 towns reach the 2020 standard","Alle 13 byer når niveauet i 2020","بلوغ المدن الـ13 مستوى عام 2020"],
  life:["Living standard at least 99% of the reference","Levestandard på mindst 99 % af referencen","مستوى المعيشة لا يقل عن 99٪ من المرجع"],
  net:["Net emissions at or below zero in the 2040s","Nettoudledning på højst nul i 2040’erne","صافي الانبعاثات صفر أو أقل في أربعينيات هذا القرن"],
  temp:["Warming below 1.5 °C","Opvarmning under 1,5 °C","الاحترار أقل من 1.5 درجة مئوية"],
  yes:["Met","Nået","تحقق"],no:["Missed","Ikke nået","لم يتحقق"]
};

// English names and rules come from the engine. Keep these short fallbacks for
// pages that share the English engine instead of loading translated world data.
const names = {
  real:["Som det var","كما كان"],
  cheap:["Billigt brændsel","وقود رخيص"],
  dear:["Krisen fortsætter","الأزمة المستمرة"],
  fast:["Hurtige opfindere","مخترعون سريعون"],
  slow:["Langsomme opfindere","مخترعون بطيئون"],
  alone:["Alene","بلا جيران"],
  noatom:["Ingen atomkraft","بلا طاقة نووية"],
  nostore:["Undergrunden forbliver lukket","لا تخزين تحت الأرض"],
  calm:["Lidt vind","رياح خفيفة"],
  full:["Et tætbefolket land","بلد مكتظ بالسكان"],
  learn:["Læring gennem praksis","التعلّم بالممارسة"],
  limit:["Fartgrænsen","حدّ السرعة"],
  enough:["Nok","الكفاية"],
  amoc:["Strømmen standser","توقّف التيار"]
};
const rules = {
  real:["De almindelige spilleregler gælder.","تسري قواعد اللعبة العادية."],
  cheap:["Fra 1970’erne forbliver kul, olie og gas billige.","تبقى أسعار الفحم والنفط والغاز منخفضة منذ السبعينيات."],
  dear:["Fra 1970’erne falder priserne på kul, olie og gas aldrig.","لا تنخفض أسعار الفحم والنفط والغاز منذ السبعينيات."],
  fast:["Fra 1970’erne kommer ny teknologi ti år tidligere.","تصل التقنيات الجديدة قبل موعدها بعشر سنوات منذ السبعينيات."],
  slow:["Fra 1970’erne kommer ny teknologi ti år senere.","تتأخر التقنيات الجديدة عشر سنوات منذ السبعينيات."],
  alone:["Der kan ikke bygges elkabler til udlandet.","لا يمكن مد كابلات كهربائية إلى الخارج."],
  noatom:["Der kan ikke bygges atomreaktorer.","لا يمكن بناء مفاعلات نووية."],
  nostore:["Indfanget CO₂ kan bruges, men ikke lagres.","يمكن استخدام ثاني أكسيد الكربون الملتقط دون تخزينه."],
  calm:["Vinden giver 84 % af den normale energi i hvert årti.","تنتج الرياح في كل عقد 84٪ من الطاقة المعتادة."],
  full:["Folketallet vokser i samme takt som i Nederlandene.","ينمو عدد السكان بمعدل النمو في هولندا."],
  learn:["Fra 2020’erne falder prisen på sol, vind, batterier og elektrolyse, når der bygges mere.","منذ عشرينيات هذا القرن ينخفض سعر الطاقة الشمسية والرياح والبطاريات والتحليل الكهربائي كلما زاد البناء."],
  limit:["Fra 1970’erne må vind og sol årligt vokse med højst 2,6 % og 1,8 % af den samlede elproduktion.","منذ السبعينيات لا تتجاوز الزيادة السنوية لطاقة الرياح والشمس 2.6٪ و1.8٪ من إجمالي الكهرباء على الترتيب."],
  enough:["Fra 2020’erne følger transport og energibehov det danske CLEVER-scenarie.","منذ عشرينيات هذا القرن يتبع النقل والطلب على الطاقة سيناريو CLEVER للدنمارك."],
  amoc:["Fra 2030’erne øger koldere vintre varmebehovet med 43 %.","منذ ثلاثينيات هذا القرن يزداد الطلب على التدفئة بنسبة 43٪ مع اشتداد برد الشتاء."]
};

function published(data, key, index) {
  if (data?.v !== 2) return null;
  const id = WORLDS[index].id;
  if (key === "early") return data.worlds?.find(row => row.id === id);
  const group = data.ids?.includes(id) ? data : data.later;
  return (group === data ? data.late : group)?.worlds?.[group?.ids?.indexOf(id)];
}

export function mountScenarios(anchor, reports, inventoryPeriods, showReports, lang) {
  const doc = anchor.ownerDocument, i = ({da:1,ar:2})[lang.split("-")[0]] || 0;
  const t = key => words[key][i];
  const name = world => i ? names[world.id][i-1] : world.name;
  const add = (parent, tag, text = "") => {
    const node = doc.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  const controls = add(anchor, "div");
  controls.style.cssText = "display:flex;flex-wrap:wrap;margin:0 -.35em";
  function selector(key, options) {
    const label = add(controls,"label",t(key));
    label.style.cssText = "flex:1 1 14em;min-width:0;padding:.35em";
    const select = add(label,"select");
    select.setAttribute("data-scenario-" + key,"");
    select.style.cssText = "display:block;font:inherit;width:100%;max-width:100%;padding:.45em;margin-top:.25em";
    // Leave room for Arabic ascenders and descenders in native mobile menus.
    if (i === 2) select.style.cssText += ";height:2.85em;padding:.15em .45em;line-height:1.55";
    for (const [value, title] of options) add(select,"option",title).value = value;
    return select;
  }
  const world = selector("world", [["",t("own")], ...WORLDS.map((w,j) => [String(j),name(w)])]);
  const plan = selector("plan", [["early",t("early")],["late",t("late")]]);
  plan.disabled = true;
  add(anchor,"p",t("scope")).className = "g-hint";
  const status = add(anchor,"div");
  status.setAttribute("role","status");
  status.style.cssText = "font-weight:650;margin-top:.7em";
  const results = add(anchor,"div");
  results.setAttribute("data-scenario-results","");
  const info = add(results,"div");
  const list = add(results,"details");
  const heading = add(list,"summary");
  heading.style.cssText = "cursor:pointer;padding:.55em 0;font-weight:600";
  const ul = add(list,"ul");
  function summary(report, index) {
    info.textContent = "";
    const w = WORLDS[index];
    if (w) add(info,"p",i ? rules[w.id][i-1] : w.rule).className = "g-hint";
    const temp = add(info,"div");
    temp.style.cssText = "display:flex;align-items:center;gap:1em;padding:.8em;border-radius:10px;background:var(--panel2)";
    add(temp,"span",t("warming")).style.flex = "1";
    const value = new Intl.NumberFormat(lang,{maximumFractionDigits:3}).format(report.warming);
    const temperature = add(temp,"bdi",value + " °C");
    temperature.dir = "ltr";
    temperature.style.cssText = "font-weight:650;font-size:1.2em;white-space:nowrap";
    const count = report.goals.filter(Boolean).length;
    heading.textContent = t("goals") + " (" + count + "/4)";
    ul.textContent = "";
    ["towns","life","net","temp"].forEach((key,j) => add(ul,"li",t(key)+" · "+t(report.goals[j]?"yes":"no")));
  }
  const own = t("own") + " · " + name(WORLDS[reports[0].world]);
  status.textContent = own;
  summary(reports[0],reports[0].world);
  const cache = new Map();
  let revision = 0;
  function load(key) {
    if (!cache.has(key)) {
      const file = key === "early" ? "../../data/game-worlds.json" : "../../data/game-robust.json";
      cache.set(key, fetch(new URL(file,import.meta.url), {mode:"same-origin",credentials:"omit",redirect:"error"})
        .then(response => { if (!response.ok) throw Error(); return response.json(); })
        .catch(error => { cache.delete(key); throw error; }));
    }
    return cache.get(key);
  }
  async function change() {
    const request = ++revision, key = plan.value;
    plan.disabled = world.value === "";
    if (plan.disabled) {
      showReports(reports);
      summary(reports[0],reports[0].world);
      status.textContent = own;
      return;
    }
    const index = Number(world.value);
    status.textContent = t("loading");
    try {
      const row = published(await load(key),key,index);
      if (request !== revision || !anchor.isConnected) return;
      if (typeof row?.g !== "string" || !row.g) throw Error();
      const periods = inventoryPeriods(row.g,null,index);
      if (periods.length !== reports.length || !Number.isFinite(periods[0].warming) ||
          !Number.isFinite(row.deg) || Math.abs(periods[0].warming-row.deg) > .0006) throw Error();
      showReports(periods);
      summary(periods[0],index);
      status.textContent = name(WORLDS[index]) + " · " + t(key);
    } catch {
      if (request !== revision || !anchor.isConnected) return;
      cache.delete(key);
      world.value = "";
      if (doc.activeElement === plan) world.focus();
      plan.disabled = true;
      showReports(reports);
      summary(reports[0],reports[0].world);
      status.textContent = t("error");
    }
  }
  world.addEventListener("change",change);
  plan.addEventListener("change",change);
}
/* made by a program from /assets/js/game/scenario-view.js, sha256 ccca43fb3585529c */
