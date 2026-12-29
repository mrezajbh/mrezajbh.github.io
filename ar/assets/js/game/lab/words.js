import{$D,$P}from"../../i18n.js";// The texts of the laboratory. Facts have their source in the list below them; each source was opened before it was named here. Everything that is computed comes from physics.js and bench.js.
import * as P from "../../../../../assets/js/game/lab/physics.js";
import {ROUNDS,WEEKBEST,HABER,made} from "./bench.js";
import {MORE} from "./words2.js";
import {listing} from "../join.js";
const f=(x,n=1)=>x.toFixed(n),pc=(x,n=0)=>(100*x).toFixed(n),sub=(a,b)=>`<i>${$D(a)}</i><sub>${$D(b)}</sub>`;
export const WORDS={...MORE,
wheel:{
  name:"العجلة المائية",ask:"التقط من المجرى أكبر قدر ممكن من القدرة.",note:"دوّنه",
  law:S=>{const l=S.last||{F:0,u:0,P:0,share:0};return[`⁦<i>P</i> = <i>F</i> · <i>u</i> = ${$D(f(l.F))} N × ${$D(f(l.u,2))} m/s = <b>${$D(f(l.P))} W</b>⁩`,`للمجرى ⁨<i>ṁ</i>⁩ · ‏⁨<i>g</i> · <i>H</i> = ${$D(f(P.WHEEL.m,2))} kg/s × 9.81 m/s² × ${$D(f(P.WHEEL.H,2))} m = ${$D(f(P.wheel(0,1).all))} W⁩. التقطتَ ${$D(pc(l.share))}%.`]},
  why:"الماء الذي يدفع لوحًا يعطي نصف قدرته في أحسن الأحوال، حين يجري اللوح بنصف سرعة الماء. والماء الذي يهبط ببطء في الدِّلاء يستطيع أن يعطيها كلها. بيّن Jean-Charles Borda ذلك في 1770.",
  real:"في 1759 أخبر John Smeaton جمعية Royal Society في لندن بما قاسه بنموذج بهذا الحجم: عجلة من 24 بوصة تحت سقوط من 30 بوصة. الماء من الأسفل أعطاه نحو 3 من 10 أجزاء من قدرته، والماء من الأعلى نحو الثلثين.",
  mind:"لا شيء يحتكّ ولا شيء يتسرب على منضدتك، فأنت فوقه. وكم تزن العجلات اختيار من اللعبة.",
  src:[["⁦Smeaton 1759, Philosophical Transactions 51, 100⁩","https://doi.org/10.1098/rstl.1759.0019"],["Capecchi 2013, Advances in Historical Studies 2, 131 (Borda والعجلات)","https://www.scirp.net/html/37199.html"]]},
steam:{
  name:"المحرك البخاري",ask:"الطاحونة تحتاج إلى 60 كيلوواط. أنجز ذلك بأقل بخار ممكن.",note:"دوّنه",
  law:S=>{const l=S.last||S.e;return[`⁨<i>W</i> = ∮ <i>p</i> d<i>V</i> = ${$D(f(l.work,1))} kJ⁩ في الشوط، من ⁨${$D(f(l.heat,0))} kJ⁩ من الحرارة: <b>${$D(pc(l.share,1))}%</b>`,`بين هاتين الدرجتين من الحرارة لا يستطيع أي محرك على الإطلاق أن يفعل أفضل من ⁨1 − <i>T</i>⁩<sub>بارد</sub>/<i>T</i><sub>ساخن</sub> = ${$D(pc(l.carnot))}% (Carnot).`]},
  why:"البخار المحبوس يواصل الدفع وهو يتمدد. مع صمام مبكر وضغط عالٍ ومكثّف بارد، يصير أكثر من حرارته شغلًا، ويخرج أقل مع النفثة.",
  real:"محرك Newcomen لعام 1712 حوّل نحو 0.5% من حرارة فحمه إلى شغل، ومحركات Watt 2 إلى 3%، وأفضل المحركات البخارية في أوائل القرن 20 حتى 25%. أول محرك بخاري في الدنمارك نُصب في حوض بناء السفن التابع للبحرية في كوبنهاغن من 1788 إلى 1790. وفي 1801 تُرك.",
  mind:"لا احتكاك، ولا حرارة مفقودة في الجدران، ولا خسائر في المرجل: المحرك الحقيقي بقي أدنى بكثير. حجم الأسطوانة (عرضها ⁨40 cm⁩، وشوطها ⁨80 cm⁩) اختيار من اللعبة.",
  src:[["البخار: IAPWS-IF97، الصياغة الخاصة بالصناعة","https://pypi.org/project/iapws/"],["Smil، كفاءات المحركات من 1700 إلى 2000","https://visualizingenergy.org/maximum-efficiencies-of-engines-and-turbines-1700-2000"],["⁦Lex, Dampmaskine⁩","https://lex.dk/dampmaskine"]]},
grid:{
  name:"خمسون نبضة في الثانية",ask:"أبقِ الإبرة بين 49 و51 بينما تعيش المدينة مساءها.",go:["ابدأ الجولة الأولى","ابدأ الجولة الثانية","ابدأ الجولة الثالثة"],again:"مرة أخرى",
  law:()=>[`⁨<span class="la-fr"><u>2<i>H</i></u><u><i>f</i><sub>0</sub></u></span>⁩ · ‏⁨<span class="la-fr"><u>d<i>f</i></u><u>d<i>t</i></u></span>⁩ = القدرة المنتَجة − القدرة المستعمَلة`,`إذا نقص عُشر القدرة، هبطت الإبرة بمقدار ${$D(listing(ROUNDS.map(r=>`⁦${$D(f(50*.1/(2*r.H)))} Hz⁩`)))} في الثانية الأولى، في الجولة الأولى والثانية والثالثة.`],
  why:`الآلات الدوّارة مخزن: تغذّي المدينة من كتلتها الدوّارة حتى يصل بخار أكثر. محطات الكهرباء الحرارية تستطيع ذلك مدة 4 إلى 5 ثوانٍ، والطاقة المائية 2 إلى 4. الرياح والشمس وحدهما ليست لهما كتلة دوّارة كهذه، فتقوم التوقعات والبطاريات السريعة بالعمل.`,
  real:"في 23 سبتمبر 2003، عند ⁨12:37⁩، أسقط عطل في محطة محوّلات في Horred في السويد الشبكة. في شرق الدنمارك كان نحو 2.4 مليون شخص بلا كهرباء، وبعضهم حتى سبع ساعات. في الاتحاد الأوروبي انخفضت الكتلة الدوّارة للآلات بما يقارب 20% من 1996 إلى 2016.",
  mind:"آلة واحدة لمدينة واحدة. البخار يتبع ذراعك بعد ثلث ثانية، أسرع مما في محطة كهرباء حقيقية. متى يتغير الحِمل، وبكم، اختيار من اللعبة.",
  src:[["⁦Fernández-Guillamón et al. 2019, Renewable and Sustainable Energy Reviews 115, 109369⁩","https://arxiv.org/pdf/2004.02951"],["ENTSO-E 2014، الفصل التلقائي للأحمال","https://eepublicdownloads.entsoe.eu/clean-documents/Network%20codes%20documents/NC%20ER/141215_Technical_background_for_LFDD.pdf"],["Elkraft System، تقرير عن انقطاع الكهرباء في 23 سبتمبر 2003","https://ens.dk/media/483/download"]]},
rotor:{
  name:"نفق الرياح",ask:"جِد الشكل والسرعة اللذين يلتقطان أكبر قدر من الرياح. لديك اثنا عشر قياسًا.",note:"المقياس",
  law:S=>{const c=S.last?S.last.c:0,A=.5*1.225*Math.PI/4*284**2*1000/1e6;return[`⁨<i>P</i> = ½ <i>ρ</i> <i>A</i> <i>v</i>³⁩ · ‏${$D(sub("C","P"))}، وأفضل ${$D(sub("C","P"))} لديك هو <b>${$D(f(c,3))}</b>`,`دوّار من ⁨284 m⁩ في رياح من ⁨10 m/s⁩: ⁨${$D(f(A))} MW × ${$D(f(c,3))} = ${$D(f(A*c))} MW⁩. أكثر من ⁨16/27 = 0.593⁩ غير ممكن لأي دوّار (Betz).`]},
  why:"الدوّار البطيء يدع الرياح تنسلّ عبره، والسريع يقف في طريقها كجدار. وبينهما تلة، وقمتها تتحرك مع دوران الشفرات.",
  real:"قاس Poul la Cour ذلك في أسكوف من 1896 إلى 1900، في نفقَي رياح. رسم القدرة مقابل السرعة والزاوية، وسُمّيت الصورة مخطط بلح البحر. طاحونته المثالية كانت لها أربعة أشرعة، وطرفها عند 2.4 أضعاف سرعة الرياح.",
  mind:"الخريطة تعود إلى دوّار من اليوم: التوربين المرجعي ⁨22 MW⁩ الذي صممته الجامعة التقنية في الدنمارك مع آخرين في 2024. وقد حُسبت بنظرية عناصر الريشة والزخم من ريشته المنشورة.",
  src:[["Zahle et al. 2024، توربين IEA المرجعي ⁨22 MW⁩","https://doi.org/10.11581/DTU.00000317"],["Gaertner et al. 2020، توربين IEA المرجعي ⁨15 MW⁩ (فحص البرنامج)","https://www.nrel.gov/docs/fy20osti/75698.pdf"],["Poul la Cour Museum، كيف انخفض عدد الريش","https://www.poullacour.dk/wp-content/uploads/2019/06/The_story_about_reduction_in_the_number_of_blades_v2012.pdf"]]},
cells:{
  name:"هيدروجين من الرياح",ask:"قُد عشرة مكدسات عبر أسبوع حقيقي من الرياح واصنع أكبر قدر ممكن من الهيدروجين.",go:["ابدأ الأسبوع"],again:"الأسبوع من جديد",
  law:S=>{const e=S.kwh&&S.kg?S.kwh/S.kg:0;return[`الطاقة لكيلوغرام = ⁨${$D(f(P.KWH_V))} kWh/V · <i>U</i> / <i>η</i><sub>F</sub>⁩${e?` = ⁨<b>${$D(f(e))} kWh</b>⁩ في أسبوعك`:""}`,`صنعتَ ⁨${$D(f((S.kg||0)/1000))} t⁩. أفضل طريق عبر هذا الأسبوع يصنع ⁨${$D(f(WEEKBEST.kg/1000))} t⁩. وقد حُسب بالبرمجة الديناميكية، وهو يعرف الأسبوع كله.`]},
  why:"مع تيار صغير يكون جهد الخلية منخفضًا، فيكلّف الكيلوغرام كهرباء أقل. لكن قليلًا من الهيدروجين يتسلل دائمًا إلى جهة الأكسجين، وعند الحِمل المنخفض يكون الأكسجين أقل من أن يخفّفه. عند 2% يجب أن تتوقف المحطة.",
  real:"في 1895 صنع Poul la Cour الهيدروجين في أسكوف بكهرباء طاحونة هوائية وأضاء به مصابيح المدرسة. في مارس 2025 صنعت محطة في كاسو في جنوب يوتلاند أول ميثانول إلكتروني لها، بمحلّلات كهربائية من ⁨52 MW⁩.",
  mind:"الرياح هي رياح غرب الدنمارك على اليابسة، سبعة أيام من 10 أبريل 2025. المكدس هنا قلوي، ولا يعمل تحت 20% من حِمله، ويحتاج ساعة ونصفًا حين يبدأ باردًا. المراجعة تذكر ساعة إلى ساعتين، وخمس إلى عشر دقائق للنوع الشائع الآخر،‏ PEM.",
  src:[["Cantisani, Dovits and Jørgensen 2024 (جهد الخلية وتيارها)","https://arxiv.org/pdf/2311.09882"],["Brauns and Turek 2020, Processes 8, 248 (نقاء الغاز)","https://www.mdpi.com/2227-9717/8/2/248"],["Sayed-Ahmed et al. 2024, Renewable and Sustainable Energy Reviews 189, 113883 (البدء وأدنى حِمل)","https://doi.org/10.1016/j.rser.2023.113883"],["Energinet, Energi Data Service (الرياح)","https://www.energidataservice.dk/tso-electricity/productionconsumptionsettlement"],["European Energy، كاسو","https://europeanenergy.com/kasso/"],["⁦Videnskab.dk (la Cour)⁩","https://videnskab.dk/forskerzonen/teknologi-innovation/vindmoellens-historie-saadan-taemmede-danskerne-vindens-energi"]]},
haber:{
  name:"خبز من الهواء",ask:"ثلاث طبقات من الحديد، ثلاثة مبرّدات. أخرِج من المفاعل أكبر قدر ممكن من الأمونيا.",note:"دوّنه",
  law:S=>{const l=S.last||{y:S.o.y,z:S.o.z};return[`N₂ + 3 H₂ ⇌ 2 NH₃ + حرارة`,`في النهاية <b>${$D(pc(l.y,1))}%</b> من الغاز أمونيا: ⁨${$D(f(made(l.z),0))} kg⁩ في الساعة من ${$D(f(P.LOOP.beds.reduce((a,b)=>a+b)*1000,0))} لتر من المحفّز. أفضل الممكن هنا ${$D(pc(HABER.y,2))}%.`]},
  why:`الحرارة تجعل التفاعل سريعًا، لكنها تدفع الاتزان أيضًا عائدًا إلى النيتروجين والهيدروجين. لذلك يبدأ المرء ساخنًا، ثم يبرّد، ويبدأ أقل سخونة قليلًا في كل مرة. وجد الحاسوب الأفضل عند ⁨${$D(listing(HABER.T.map(t=>f(t-273.15,0))))} °C⁩.`,
  real:"قدّم Fritz Haber براءة اختراعه في 13 أكتوبر 1908. بدأ أول مصنع في Oppau في سبتمبر 1913 وكان يستطيع أن يصنع حتى 30 طنًّا في اليوم. في 2008 كان نحو 48% من كل الناس يُطعَمون بمساعدة الأمونيا من مثل هذه المفاعلات.",
  mind:"مفاعل صغير من 2018 من الأدبيات،‏ ⁨200 bar⁩، من دون خسائر حرارة. بدرجات حرارته هو يعطي هذا البرنامج ⁨114 kg⁩ في الساعة، والورقة 120.",
  src:[["Cheema and Krewer 2018, RSC Advances 8, 34926 (المفاعل وبياناته)","https://pubs.rsc.org/en/content/articlehtml/2018/ra/c8ra06821f"],["Tyrański et al. 2023, Energies 16, 6680 (السرعة والاتزان)","https://doi.org/10.3390/en16186680"],["⁦Erisman et al. 2008, Nature Geoscience 1, 636⁩","https://doi.org/10.1038/ngeo325"],["تاريخ عملية Haber (Oppau)","https://en.wikipedia.org/wiki/History_of_the_Haber_process"]]}
};
/* made by a program from /assets/js/game/lab/words.js, sha256 335f6cf3fc4d9801 */
