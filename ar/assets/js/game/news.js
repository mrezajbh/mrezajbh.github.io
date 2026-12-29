import{$D,$P}from"../i18n.js";// What really happened, one or two lines for each decade, each with its source, and what the wars and oil crises change in the rules.
import {G} from "./data.js";
import * as E from "./engine.js";
import {WID} from "./worlds.js";
const wind="https://core.ac.uk/download/428294211.pdf",lab="https://videnskab.dk/forskerzonen/teknologi-innovation/vindmoellens-historie-saadan-taemmede-danskerne-vindens-energi",park="https://www.wind-energy-the-facts.org/index-44.html";
export const NEWS={
 0:[["1853: أول مصنع غاز في الدنمارك يُفتتح في أودنسه.","https://lex.dk/gasv%C3%A6rk"]],
 1:[["1866: تُؤسَّس جمعية أرض الخلنج الدنماركية لجعل أرض الخلنج في يوتلاند خصبة. مئات المزارع الحرجية تتبع.","https://lex.dk/Hedeselskabet"]],
 2:[["1868 إلى 1874: الدنمارك تبني ميناءً في إسبيرغ، بوابتها الجديدة إلى بحر الشمال.","https://portesbjerg.dk/en/about-us/history"]],
 3:[["1882: أول مصنع ألبان تعاوني يبدأ في يدينغ قرب فارده. في 1903 يكون هناك 1,046.","https://lex.dk/andelsbev%C3%A6gelse"]],
 4:[["1895: مدرسة أسكوف تُضاء بالهيدروجين والأكسجين المصنوعين بطاقة رياح Poul la Cour.",lab]],
 5:[["1903: أول محطة للحرارة والكهرباء تحرق النفايات في فريدريكسبرغ. مستشفى جديد يحصل على الحرارة.","https://vbn.aau.dk/files/465422397/CHP_DK_HIST_IEEE._FINAL._Accepted_vers._w._illustrations.pdf"],["1904 إلى 1908: تُبنى 95 محطة كهرباء في الريف،‏ 32 منها بتوربين رياح.",lab]],
 6:[["1918: 120 محطة كهرباء بتوربينات رياح تعطي 3% من كهرباء الدنمارك.",wind]],
 7:[["1921: توربين رياح بقدرة ⁨40 kW⁩ قرب كوبنهاغن يغذّي الشبكة العامة.","https://wind-works.org/denmarks-agricco-historys-first-interconnected-wind-turbine/"]],
 8:[["1934: أولى قطارات S الكهربائية تسير في كوبنهاغن.","https://lex.dk/S-banen"]],
 9:[["1944: الخُثّ والفحم البني يعطيان 44% من وقود الدنمارك، وقبل الحرب كان ذلك نحو 2.5%.","https://lex.dk/brunkul"]],
 10:[["1957: توربين رياح غيدسر يبدأ بـ ⁨200 kW⁩. يعمل نحو عشر سنوات من دون إصلاحات كبيرة.",lab]],
 11:[["1965: النفط يدفّئ 47% من المنازل، وتدفئة المناطق 19%.","https://dst.dk/pubfile/19592/c2folk1970"]],
 12:[["1973: أزمة النفط تصيب بلدًا يأخذ أكثر من 90% من طاقته من نفط مستورد.","https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2013/GWEC/GWEC_Denmark.pdf"]],
 13:[["1985: البرلمان يقرر أن تخطط الدنمارك من دون طاقة نووية.","https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2013/GWEC/GWEC_Denmark.pdf"]],
 14:[["1991: مزرعة الرياح فينديبي تبدأ في البحر، بقدرة ⁨4.95 MW⁩.",park]],
 15:[["2000 إلى 2002: نهر سكيرن يستعيد منعطفاته ومروجه الرطبة.","https://vbn.aau.dk/ws/files/145630831/10_years_after_the_largest_river_restoration_project_in_Northern_Europe.pdf"],["2002: مزرعة الرياح هورنس ريف تبدأ في بحر الشمال، بقدرة ⁨160 MW⁩.",park]],
 16:[["ديسمبر 2013: طاقة الرياح تغطي لأول مرة أكثر من نصف كهرباء شهر.",lab]],
 17:[["2025: محطة الميثانول الإلكتروني في كاسو تُفتتح، بمحلّلات كهربائية قدرتها ⁨52 MW⁩.","https://europeanenergy.com/kasso/"]],
 18:[["الهدف بموجب القانون: غاز دفيئة أقل بـ 70% في 2030 مما في 1990، وألّا يخرج أكثر مما يدخل بحلول 2050.","https://climate-laws.org/geographies/denmark/laws/the-climate-act"]]};
const WAR={
 6:`الحرب العالمية الأولى: السفن تجلب على الأكثر ${$D(G.war[6].toFixed(2))} مرة قدر وقود العقد السابق. الخشب والخُثّ يسدّان الفجوة.`,
 9:`الحرب العالمية الثانية: السفن تجلب على الأكثر ${$D(Math.round(G.war[9]*100))}% من وقود العقد السابق. الخشب والقش والخُثّ والفحم البني تسدّ الفجوة.`},OIL={12:"أزمة النفط",13:"أزمة النفط الثانية"};
export function war(t){
  if(WAR[t])return WAR[t];if(t<12||t>=E.N)return"";const f=G.price.oil[t]/G.price.oil[11],n=OIL[t]||(E.world()===WID.dear?"أزمة النفط مستمرة":"");
  return n&&f>1.5?`${$D(n)}: النفط يكلّف ${$D(f.toFixed(1))} مرة قدر ما كان يكلّف في عقد 1960.`:"";
}
/* made by a program from /assets/js/game/news.js, sha256 536cf01a67e76535 */
