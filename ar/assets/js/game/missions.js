// Missions: one aim and a few years, for people who have five minutes. Somebody of the game asks for help, beside something that really happened (moments.js and news.js, with their sources).
// Who asks and what they say is invented. The aim, the years and the stars are rules of this game. What is measured comes from the engine: a year with everything that stands today (live.js, view).
// No page here: the module runs in tests as it does in the browser (tests/missions.test.mjs plays every mission and wins it). What one sees of a mission stands in quest.js.
import {G} from "./data.js";
import * as E from "./engine.js";
import {K,ALL} from "./policy.js";
import {limit} from "./goals.js";
import {joinedAt} from "./live.js";
import {BYID} from "./moments.js";
import {WID} from "./worlds.js";
let real=null;const {A}=E,n=f=>ALL.filter(f).length,year=L=>L.rate().last,share=(x,y)=>y>0?100*x/y:0;
// what stands of a kind of plant today, in the whole country or in one town
const stands=(L,k,a=-1)=>{const st=L.stand(),one=a=>E.standing(L.S,k,a,L.S.t)+st.n(k,a);return a<0?ALL.reduce((c,a)=>c+one(a),0):one(a)};
// a town that has what its time asks for
const fine=(L,a)=>{const r=year(L).area[a];return!!L.joined[a]&&!(r.asked>r.from+.01&&r.to<r.asked-.05)};
// how many towns the largest net of cables joins
export function net(L){const link=L.stand().link,p=ALL.slice(),top=a=>p[a]===a?a:p[a]=top(p[a]),c=new Array(A).fill(0);G.links.forEach((l,i)=>{if(link[i])p[top(l[0])]=top(l[1])});for(const a of ALL)c[top(a)]++;return Math.max(...c)}
const cover=L=>{let need=0,miss=0;for(const x of year(L).grid){need+=x.need;miss+=x.miss}return need>0?100*(1-miss/need):0};
const BARE={h:new Set([0,4,6,8]),w:new Set([0,5,6])},bare=(L,a)=>{const s=L.stand();return BARE.h.has(s.h[a])&&BARE.w.has(s.w[a])};       // no coal, oil or gas for homes and work
const wind=L=>{const R=year(L);return share(R.power.wind+R.power.sea,R.el)},made=L=>{const R=year(L);return share(R.fuel.ships,R.area.reduce((c,a)=>c+a.need.ships,0))};
// id; m: the real event (moments.js) or e: one of its own; n: a second one [decade, number] (news.js); from: the decade in which it begins, years: how long it lasts, y: the years for three stars and
// for two; home: the town where it begins, few: only that town and its two neighbours belong to the network at first, more: crews that are lent; who: the one who asks (a mayor or an adviser);
// t: title; aim: what is to be done, s: the same in a few words; now: what is measured; goal: what it takes, u: its unit, less: the number must go down; also: a second thing that is needed too
// bell: which wants of the towns call at the side (true: all of them); shelf: the shelf that is open at the beginning
// says: what they say at the beginning, glad: at the end; help: what helps, step by step [words, shelf, piece or technology, technology that must be known before, words after the first of the towns that are missing was invited]
export const MISSIONS=[
  {id:"mills",e:{id:"mill",y:1862,a:8,t:"يحق للجميع بناء طاحونة",x:"قانون من عام 1852 يجعل الطحن مهنة حرة. وحين تنتهي فترته الانتقالية في 1862، تُبنى طواحين جديدة كثيرة، حتى نحو 1880.",s:[["Erhvervshistorisk Årbog","https://tidsskrift.dk/eaa/article/view/130024"]]},
   from:0,years:10,y:[6,8],home:8,few:true,who:"mayor",t:"عمل للطواحين",aim:"خمس بلدات لديها ما يكفي من القدرة لعملها",s:"بلدات لديها ما يكفي من القدرة",now:L=>n(a=>fine(L,a)),goal:5,u:"towns",bell:true,shelf:"people",
   says:"أهلنا يطحنون وينشرون ويضخّون بأيديهم، وهناك دائمًا المزيد مما يجب فعله. الرياح مجانية. ابنِ طواحين هواء، وضمّ بلدتين أخريين إلى دنماركك.",
   glad:"اسمع كيف تدور الطواحين! خمس بلدات، ولا أحد يعمل بيده ليلًا بعد الآن.",
   help:[["خذ العلم وانقر على بلدة تضيء. بلدتان أخريان يمكن أن تنضما إلينا.","people","join","","شكرًا لك! خذ العلم من جديد: بلدة أخرى يمكن أن تنضم إلينا."],["الآن طاحونة هواء لكل بلدة يبدو عمدتها حزينًا.","power","k1"],["كل بلدة جديدة تجلب فريقًا خاصًّا بها، وكل الفِرق تساعد بعضها. الآن شاهد كيف تدور الطواحين."]]},
  {id:"rails",m:"randers",from:0,years:12,y:[10,11],home:4,few:true,who:"mayor",t:"القطارات الأولى",aim:"قطارات في خمس بلدات",s:"بلدات فيها قطارات",now:L=>n(a=>L.joined[a]&&L.stand().r[a]>=1),goal:5,u:"towns",shelf:"people",
   says:"في شيلاند يسير قطار منذ الآن، أسرع من أي حصان. أريد أن أرى واحدًا هنا في آرهوس، وفي أربع بلدات أخرى. لكن على المكتبة أولًا أن تعرف كيف يُبنى.",
   glad:"الدخان، والصافرة، والناس عند النوافذ! خمس بلدات، ولا واحدة منها بعيدة الآن.",
   help:[["ادعُ جارتين. كلما زاد عدد بلداتنا، تعلّم علماؤنا أسرع كيف تُبنى السكك الحديدية.","people","join","","واحدة في الطريق. ادعُ جارة أخرى."],["بينما هم يقرؤون، تمتلئ الخزانة. اترك المال هناك، فخمس سكك حديدية ليست رخيصة."],["العلماء يعرفونه! الآن ضع قطارات على البلدات الخمس كلها.","travel","r1","rail"]]},
  {id:"heath",m:"heath",from:1,years:12,y:[9,11],home:2,who:"forester",t:"حياة جديدة لأرض الخلنج",aim:"⁨600 km²⁩ من الغابات الجديدة",s:"غابة جديدة",now:L=>stands(L,K.forest),goal:600,u:"km²",shelf:"land",
   says:"انظر إلى أرض الخلنج هذه: رمل وخلنج ورياح. الأشجار يمكن أن تنمو هنا من جديد، إذا زرعها أحد. الأشجار بطيئة، فلنبدأ اليوم.",
   glad:"عددتُ الصفوف بنفسي. بعد خمسين سنة سيظن الناس أن هذه الغابة كانت هنا دائمًا.",
   help:[["اسحب غابة جديدة إلى بلدة. القطعة الواحدة ⁨100 km²⁩، ونحتاج ستًّا.","land","k18"],["ازرع في بلدات مختلفة، فتعمل عدة فِرق في الوقت نفسه."],["الخزانة صغيرة. انتظر بكل ما عداها حتى تُدفع كلفة الأشجار."]]},
  {id:"askov",m:"askov",n:[5,1],from:5,years:10,y:[6,8],home:6,who:"engineer",t:"ضوء من الرياح",aim:"توربينات رياح في عشر بلدات",s:"بلدات فيها توربينات رياح",now:L=>n(a=>stands(L,K.wind,a)>1e-9),goal:10,u:"towns",shelf:"power",
   says:"معلّم في أسكوف حوّل الرياح إلى ضوء. طاحونة هواء للكهرباء، تخيّل ذلك! ينبغي أن تكون لكل بلدة واحدة. لكن على المكتبة أولًا أن تعرف كيف يُفعل ذلك.",
   glad:"عشر بلدات، وفي المساء تتّقد المصابيح برياح النهار. سأكتب إلى أسكوف.",
   help:[["افتح المكتبة ودعها تتعلّم طاقة الرياح. كل ما عدا ذلك يمكن أن ينتظر.","library","wind"],["بينما العلماء يقرؤون، تمتلئ الخزانة. سنحتاج المال قريبًا."],["إنهم يعرفونه! الآن توربينات رياح لعشر بلدات. إذا أُسقطت القطعة على البلد كله، ذهبت إلى خمس منها.","power","k7","wind"]]},
  {id:"grid",m:"tange",from:7,years:10,y:[6,8],home:2,who:"mayor",t:"شبكة واحدة للجميع",aim:"كابلات تربط البلدات الـ 13 كلها، ولا أحد تنقطع عنه الكهرباء",s:"كهرباء للجميع",now:cover,goal:99.5,u:"%power",also:{now:net,goal:A,u:"joined"},bell:"light",shelf:"power",
   says:"عند تانغه سيدير النهر توربيناتنا قريبًا، وفي بلدات أخرى تنطفئ المصابيح. اربطنا جميعًا بالكابلات. عندئذ يستطيع الواحد أن يساعد الآخر.",
   glad:"المصابيح تبقى مضاءة، من ألبورغ إلى رونه. نهر واحد، ورياح واحدة، وشبكة واحدة.",
   help:[["أسقِط الكابلات على البلد كله، فتوصَل كل البلدات واحدة بعد أخرى.","power","link"],["البلدات الموصولة تتقاسم ما لديها. وما زال ناقصًا يجب أن يُبنى، مثل توربينات الرياح.","power","k7"],["انقر على علامة الكهرباء في الأعلى. إنها تعرض مما تُصنع كهرباؤنا."]]},
  {id:"war",m:"brown",from:9,years:10,y:[5,7],home:3,who:"mayor",t:"حين لا يأتي الفحم",aim:"البلدات الـ 13 كلها تتدفأ وتعمل من دون فحم ونفط",s:"بلدات بلا فحم ونفط",now:L=>n(a=>bare(L,a)),goal:A,u:"towns",shelf:"homes",
   says:"سفن أقل فأقل تجلب الفحم. نحفر ما نجده في الأرض، لكنه رطب وبنيّ ويُدخّن. ساعدنا لنعيش مما ينمو هنا.",
   glad:"جاء الشتاء، ولم يبرد أحد. وأيًّا كان ما تجلبه السفن يومًا، فنحن نستغني عنه.",
   help:[["معظم البلدات تحتاج طريقة جديدة للتدفئة: تدفئة المناطق بالخشب والقش. أسقِطها على البلد كله.","homes","h6"],["وطريقة جديدة للعمل: خشب وقش للبخار، بدل الفحم.","work","w5"],["الآن تمضي الفِرق من بلدة إلى بلدة. بالأيدي المساعدة يمضي ذلك أسرع: اجمع قلوب الناس."]]},
  {id:"sunday",m:"sunday",n:[12,0],from:12,years:12,y:[9,11],home:11,who:"treasurer",t:"أيام أحد بلا سيارات",aim:"استخدم نصف ما استُخدم من النفط في عام 1970",s:"النفط في سنة",now:L=>year(L).fuel.oil,goal:90,u:"TWh",less:true,shelf:"homes",
   says:"اليوم أحد، ولا يجوز لسيارة أن تسير، وأنا جالسة على دفاتري. أكثر من تسعة أعشار طاقتنا نفط من الخارج، وسعره يرتفع. علينا أن نكتفي بنصفه.",
   glad:"نصف النفط، ولا أحد يجلس في غرفة باردة. أستطيع أن أنظر في دفاتري من جديد بلا شاي.",
   help:[["مواقد النفط تدفّئ منازل كثيرة. تدفئة المناطق بالخشب والقش يمكن أن تأخذ مكانها، في كل البلدات دفعة واحدة.","homes","h6"],["مصانع كثيرة تصنع البخار بالنفط. الخشب والقش يستطيعان ذلك أيضًا.","work","w5"],["محطات الكهرباء تحرق النفط كذلك. توربينات الرياح لا تحرق شيئًا.","power","k7"],["والجدران المعزولة تحتاج أقل من كل شيء.","homes","i1"]]},
  {id:"vindeby",m:"vindeby",from:14,years:10,y:[7,9],home:10,who:"mayor",t:"إلى عرض البحر",aim:"⁨5 GW⁩ من توربينات الرياح في البحر",s:"توربينات رياح بحرية",now:L=>stands(L,K.sea),goal:5,u:"GW",shelf:"power",
   says:"على اليابسة يقول الناس: ليس بجانب بيتي. لكن انظر إلى البحر أمامنا! لا أحد في العالم لديه مزرعة رياح هناك بعد. هل نكون الأوائل؟",
   glad:"تقف في الأمواج كصف من الطيور البيضاء. وغدًا سيريد العالم كله أن يملكها.",
   help:[["على المكتبة أن تتعلّم أولًا كيف تقف توربينات الرياح في البحر.","library","sea"],["اترك المال في الخزانة. القطعة الواحدة ⁨1 GW⁩، وهي ليست رخيصة."],["إنهم يعرفونه! الفريق يحتاج ثلاث سنوات في البحر، فابدأ على خمسة سواحل في الوقت نفسه.","power","k8","sea"]]},
  {id:"half",m:"horns",from:15,years:10,y:[5,7],home:5,who:"mayor",t:"النصف من الرياح",aim:"نصف كل الكهرباء يأتي من الرياح",s:"كهرباء من الرياح",now:wind,goal:50,u:"%power",shelf:"power",
   says:"ثمانون توربينًا ستقف قريبًا في البحر قبالة ساحلنا. الناس يسألونني متى ستعطي الرياح نصف كهربائنا. قلتُ: قريبًا. الآن عليك أن تساعدني.",
   glad:"مصباح من كل اثنين، وقطار من كل اثنين، وكوب شاي من كل اثنين! من هنا تستطيع أن ترى الرياح تعمل.",
   help:[["توربينات الرياح على اليابسة تجهز في سنتين. ضعها على عدة بلدات دفعة واحدة.","power","k7"],["التي في البحر تستغرق ثلاث سنوات، وهناك الرياح أقوى.","power","k8"],["انقر على علامة الكهرباء في الأعلى. إنها تعرض مما تُصنع كهرباؤنا."]]},
  {id:"law",m:"law",from:17,years:10,y:[8,9],home:11,more:5,who:"forester",t:"أقل بسبعين في المئة",aim:"غاز دفيئة أقل بـ 70% مما كان في عقد 1990",s:"غاز الدفيئة في سنة",now:L=>year(L).co2.net,goal:()=>limit(17,real),u:"Mt",less:true,hard:true,shelf:"power",
   says:"صار ذلك قانونًا الآن: أقل بـ 70% بحلول 2030. هذه عشر سنوات، وأنا كبير بما يكفي لأعرف كم هي قصيرة عشر سنوات. المجلس يعيرك خمس فِرق. من أين نبدأ؟",
   glad:"سبعون في المئة! ما كنت لأراهن على ذلك بكوز صنوبر. الآن أستطيع أن أدخل الغابة بلا تأنيب ضمير.",
   help:[["الكهرباء أولًا: مع كهرباء نظيفة تكون السيارات الكهربائية والمضخات الحرارية نظيفة أيضًا. ابدأ بتوربينات الرياح في البحر.","power","k8"],["الآن المزارع. حيوانات أقل تساعد في الحال.","land","f1"],["ثم السيارات. إذا أُسقطت على البلد كله، تغيّرت في كل البلدات.","travel","r4"],["ومضخات حرارية في المنازل. العلامة التي ترتفع من بلدة تعرض كم يساعد كل شيء.","homes","h4"]]},
  {id:"kasso",m:"kasso",from:17,years:12,y:[8,10],home:7,who:"mayor",t:"وقود للسفن",aim:"ثُمن وقود السفن والطائرات والآلات يُصنع بالرياح والشمس",s:"وقود من الرياح والشمس",now:made,goal:12.5,u:"%fuel",hard:true,shelf:"ptx",
   says:"في كاسو، غير بعيد من هنا، يريدون أن يصنعوا وقودًا من الماء والكهرباء وCO₂. مينائي مليء بسفن تنتظره. كم مما تحتاجه سفننا وطائراتنا نستطيع أن نصنع في عشر سنوات؟",
   glad:"أول قبطان ملأ خزانه، ويقول إنه لا رائحة له حتى. تعالَ إلى الرصيف، فنحن نحتفل!",
   help:[["يحتاج ذلك ثلاثة أشياء في الوقت نفسه. الأول هو الكهرباء: توربينات رياح في البحر.","power","k8"],["الثاني: محلّلات كهربائية. تفكّك الماء وتصنع الهيدروجين.","ptx","k12"],["الثالث: محطات تحوّل الهيدروجين إلى وقود. الأمونيا للسفن لا تحتاج CO₂، لكن كل محطة صغيرة: ابنِ عشرًا منها.","ptx","k14"]]},
  {id:"tenth",m:"zero",from:17,years:25,y:[18,21],home:11,more:7,who:"engineer",t:"أقل بتسعة أعشار",aim:"غاز دفيئة أقل بـ 90% مما كان في عقد 1990",s:"غاز الدفيئة في سنة",now:L=>year(L).co2.net,goal:()=>limit(17,real)/3,u:"Mt",less:true,hard:true,shelf:"power",
   says:"الجميع يعرفون كيف يبدؤون. لكن أقل بتسعة أعشار، مع المزارع والسفن والترب القديمة؟ لديّ لك عشرون فريقًا وخمس وعشرون سنة. أعتقد أن ذلك ممكن.",
   glad:"هل تسمع؟ لا يكاد يوجد محرك، ولا تكاد توجد مدخنة، فقط الرياح والناس. وما بقي سنجده أيضًا.",
   help:[["أولًا ما يساعد في الحال: توربينات رياح في البحر، ومضخات حرارية، وسيارات كهربائية، وحيوانات أقل.","power","k8"],["ترب الخُثّ الرطبة تحتاج وقتًا. ابدأ مبكرًا.","land","k25"],["دع المكتبة تتعلّم كيف يُحتجز CO₂ ويُخزَّن.","library","ccs"],["الآن تستطيع المداخن الباقية أن تحتجز CO₂ الخاص بها.","ptx","k15","ccs"],["ولا تدع المكتبة تنام. المزارع النظيفة وأفران الفحم الحيوي تزيل ما بقي.","library",""]]}];
// ---------- five questions of science. They are missions like the others, but the world in which they are played comes from a paper (worlds.js), and each has an instrument of its own (gauge.js).
// world: the number of the world; steps: [years, what may be left of the greenhouse gases of the 1990s], one star for each that is reached in time; f: how far it is, where the thing that is counted jumps
// the price of the next piece as a part of that of 2020, with everything that stands today (Wright's law, engine.js)
export const left=(L,k)=>{const t=L.S.t,x=E.lesson(K[k],t);if(!x)return 1;const st=L.stand();let v=E.made(x,L.S,t);for(const q of x.kin)for(const a of ALL)v+=st.n(K[q],a)*1000*x.h/G.pop[t];return(v/x.had)**-x.b};
export const MARK={sun:.5,wind:.75,battery:.5,electro:.25};                    // the marks to which the four prices are to fall
const green=L=>{const R=year(L);return share(R.power.wind+R.power.sea+R.power.sun,R.el)};
export const cold=L=>({bare:n(a=>bare(L,a)),cover:cover(L)});
const PAPER={
 glenk:["⁦Glenk, Meier and Reichelstein 2021⁩","https://link.springer.com/article/10.1007/s41471-021-00114-8"],owid:["⁦Our World in Data: IRENA, Nemet, Farmer and Lafond⁩","https://ourworldindata.org/grapher/solar-pv-prices-vs-cumulative-capacity"],
 cherp:["Cherp وآخرون 2021","https://research.chalmers.se/en/publication/525222"],chalmers:["Chalmers University","https://www.chalmers.se/en/current/news/see-expansion-of-wind-and-solar-power-too-slow-to-stop-climate-change/"],
 clever:["Wiese وآخرون 2024","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11490562/"],data:["CLEVER، بيانات الدنمارك","https://zenodo.org/records/11546125"],
 amoc:["⁦van Westen and Baatsen 2025⁩","https://www.uu.nl/en/publication/what-will-happen-to-europe-if-the-gulf-stream-weakens-significantly"],amocd:["بياناتهما","https://zenodo.org/records/15490235"],dmi:["المعهد الدنماركي للأرصاد الجوية 2025","https://ft.dk/samling/20241/almdel/KEF/bilag/159/2978421.pdf"],
 act:["Argus Media، سبتمبر 2026","https://www.argusmedia.com/en/news-and-insights/latest-market-news/2884877-denmark-clear-it-will-hit-2030-2035-climate-goals"],eu:["المفوضية الأوروبية","https://climate.ec.europa.eu/areas-action/climate-strategies-targets/2040-climate-target_en"]};
export const QUESTIONS=[
  {id:"learn",world:WID.learn,e:{id:"q-learn",y:2021,a:7,t:"ما يُبنى يجعل التالي أرخص",x:"في كل مرة كان العالم قد بنى ضعف الكمية، كلّفت الألواح الشمسية أقل بـ 21%، وتوربينات الرياح 9%، وحزم البطاريات 20%، والمحلّلات الكهربائية 10%.",s:[PAPER.glenk]},
   from:17,years:14,y:[9,11],home:7,more:3,who:"treasurer",t:"هل يُجدي الانتظار؟",aim:"أنزِل أربعة أسعار إلى علاماتها",s:"أسعار عند علامتها",now:L=>Object.keys(MARK).filter(k=>left(L,k)<=MARK[k]+1e-9).length,goal:4,u:"prices",
   f:L=>Object.keys(MARK).reduce((c,k)=>c+Math.min(1,(1-left(L,k))/(1-MARK[k])),0)/4,shelf:"power",
   says:"الجميع يقولون لي أن أنتظر حتى يصير أرخص. لكن في هذا العالم لا شيء يرخص ونحن ننتظر. فقط ما نبنيه يجعل التالي أرخص. هل نبدأ؟",
   glad:"دفعتُ ثمن الأولى والدموع في عينيّ. والآن انظر في دفاتري: الأخيرة تكلّف النصف. مَن ينتظر يدفع أكثر!",
   help:[["خلايا شمسية على البلد كله. راقب بطاقة السعر تهبط حين تطلب.","power","k9"],["الآن توربينات رياح، مرتين. سعرها يهبط أبطأ، فيلزم منها أكثر.","power","k7"],["بطاريات.","power","k11"],["ومحلّلات كهربائية. في العالم منها عدد قليل إلى حدّ أن حفنة تغيّر السعر.","ptx","k12"]]},
  {id:"limit",world:WID.limit,e:{id:"q-limit",y:2021,a:5,t:"أسرع البلدان",x:"في أسرع حالاتها أضافت البلدان طاقة رياح بمقدار 0.8% من كل كهربائها في السنة، وطاقة شمسية بمقدار 0.6%. أيرلندا بـ 2.6% وتشيلي بـ 1.8% كانتا الأسرع جميعًا.",s:[PAPER.cherp,PAPER.chalmers]},
   from:15,years:24,y:[18,20],home:5,who:"engineer",t:"بأي سرعة يمكن أن يسير الأمر؟",aim:"80% من كل الكهرباء من الرياح والشمس",s:"كهرباء من الرياح والشمس",now:green,goal:80,u:"%power",shelf:"power",
   says:"لدينا المال والفِرق والرياح. لكن التصاريح والموانئ والمصانع تأخذ وقتًا. لم يكن بلد قط أسرع من أيرلندا مع الرياح وتشيلي مع الشمس. إلى أي مدى نصل بتلك السرعة؟",
   glad:"لم يضع يوم واحد، وهذا هو السر كله. مَن يبدأ متأخرًا لا يستطيع اللحاق، لأن لا أحد يستطيع أن يبني أسرع من هذا.",
   help:[["اطلب توربينات رياح أكثر مما تستطيع بناءه. تنتظر في الصف، ولا تضيع سنة.","power","k7"],["للشمس حدّ سرعة خاص بها. دع المكتبة تتعلّم الخلايا الشمسية.","library","sun"],["إنهم يعرفونه! الآن خلايا شمسية، مرة بعد مرة.","power","k9","sun"]]},
  {id:"enough",world:WID.enough,e:{id:"q-enough",y:2024,a:8,t:"نصف الطاقة",x:"في هذا السيناريو تحتاج أوروبا في 2050 إلى نصف الطاقة التي احتاجتها في 2019. و40% على الأقل مما يُوفَّر يأتي من الحاجة إلى أقل، والباقي من آلات ومبانٍ أفضل.",s:[PAPER.clever,PAPER.data]},
   from:17,years:20,y:[15,17],home:8,more:7,who:"forester",t:"كم يكفي؟",aim:"غاز دفيئة أقل بـ 90% مما كان في عقد 1990",s:"غاز الدفيئة في سنة",now:L=>year(L).co2.net,goal:()=>limit(17,real)/3,u:"Mt",less:true,shelf:"power",
   says:"هذه المرة يساعدنا الناس: قطارات ودراجات أكثر، ورحلات طيران أقل، واستحمام أقصر. ويقولون إن الحياة ما زالت طيبة. كم علينا أن نبني بعد؟",
   glad:"هل رأيت؟ ما لا يحتاجه أحد، لا يلزم أحدًا أن يبنيه. أفضل محطة كهرباء هي التي لا تقف أبدًا في غابتي.",
   help:[["دع المكتبة تتعلّم كيف يُحتجز CO₂ ويُخزَّن.","library","ccs"],["المزارع وترب الخُثّ الرطبة تحتاج وقتًا. ابدأ بها.","land","k25"],["ثم كهرباء من البحر، ومضخات حرارية، وخشب وقش للمصانع.","power","k8"],["المزارع النظيفة والشاحنات الكهربائية وأفران الفحم الحيوي تزيل ما بقي.","land","f4","feed"]]},
  {id:"amoc",world:WID.amoc,e:{id:"q-amoc",y:2025,a:0,t:"دنمارك أبرد على أرض أدفأ",x:"في هذا النموذج المناخي توقف التيار والأرض أدفأ بـ ⁨2 °C⁩. عندئذ يكون لشتاءات الدنمارك ⁨−4.5 °C⁩ في المتوسط، وفي مارس يكون الجليد على البحر عند معظم البلدات الـ 13.",s:[PAPER.amoc,PAPER.amocd]},
   from:18,years:13,y:[8,10],home:0,who:"mayor",t:"ماذا لو توقف التيار؟",aim:"البلدات الـ 13 كلها دافئة من دون فحم ونفط وغاز، وكهرباء للبرد",s:"دفء بلا فحم ونفط",now:L=>n(a=>bare(L,a)),goal:A,u:"towns",also:{now:cover,goal:99.5,u:"%power"},f:L=>n(a=>bare(L,a))/A,shelf:"homes",
   says:"ميناؤنا متجمد. الماء الدافئ من الجنوب توقف. اجلب لنا حرارة بلا فحم ونفط، وكهرباء لأبرد الليالي.",
   glad:"في الخارج البرد كما كان دائمًا، لكن في كل نافذة ضوء، ولا دخان فوق الأسطح. ادخل، فالحساء ساخن!",
   help:[["مضخات حرارية للبلد كله. تحتاج كهرباء في أبرد الأيام.","homes","h4"],["خشب وقش للمصانع.","work","w5"],["الآن الكهرباء: توربينات رياح في البحر وعلى اليابسة.","power","k8"],["الجدران السميكة تحتاج أقل من كل شيء.","homes","i3"]]},
  {id:"steps",world:0,e:{id:"q-steps",y:2026,a:11,t:"قانون الدنمارك، وقانون أوروبا",x:"قانون المناخ يطلب أقل بـ 70% في 2030 وأقل بـ 82% في 2035، مقارنةً بعام 1990، وقانون الاتحاد الأوروبي أقل بـ 90% في 2040. ولعام 2025 تقدّر الحكومة نحو 57% أقل.",s:[PAPER.act,PAPER.eu]},
   from:17,years:20,y:[10,15],steps:[[10,.3],[15,.18],[20,.1]],home:11,more:7,who:"mayor",t:"هل نستطيع الالتزام بالقانون؟",aim:"ثلاث خطوات من القانون، كل واحدة منها في وقتها",s:"غاز الدفيئة في سنة",now:L=>year(L).co2.net,goal:(k=0)=>[.3,.18,.1][Math.min(2,k)]*real[14],u:"Mt",less:true,hard:true,shelf:"work",
   says:"من السهل كتابة قانون. هذا له ثلاثة تواريخ. الأول بعد عشر سنوات، وبعده خمس سنوات لكل واحد. أعطيك كل فِرق البلد. لا تتأخر!",
   glad:"ثلاثة تواريخ، وثلاث مرات في الموعد. سأعلّق القانون على الجدار، بجانب صورتك.",some:"الخطوة الأولى جاءت في موعدها، وهذا أكثر مما ظنّه كثيرون. لكن القانون لا ينتظر، والتاريخ التالي قد فات. هل نبدأ من جديد؟",
   help:[["خذ قطعًا كبيرة للبلد كله: زر الحجم يقف إلى اليسار. ابدأ بالخشب والقش للمصانع والمضخات الحرارية للمنازل.","work","w5"],["ثم الكهرباء لكل ذلك: توربينات رياح في البحر، وكثير منها.","power","k8"],["الشاحنات الكهربائية تحتاج إلى المكتبة. وكذلك احتجاز CO₂ والفحم الحيوي.","library","ccs"],["بلّل ترب الخُثّ من جديد، واطلب من المزارع حيوانات أقل.","land","k25"],["ما يبقى في النهاية على الهواء أن يعيده: CO₂ من الهواء.","ptx","k16","dac"]]}];
// ---------- three missions with plasma, one for each gas: air, methane, CO₂. pic: a picture of its own, where that of the event shows no plasma; why: what the mission shows, with its sources (tests/plasma.test.mjs works these sentences out again)
const co=L=>year(L).plasma;
export const PLASMAS=[
  {id:"lightning",m:"salpeter",pic:"lightning",from:6,years:12,y:[8,10],home:8,more:3,who:"mayor",t:"برق للحقول",aim:"2,000 طن من النيتروجين في السنة من الهواء، وكهرباء للجميع",s:"نيتروجين من الهواء",now:L=>1000*co(L).n,goal:2000,u:"t",also:{now:cover,goal:99.5,u:"%power"},bell:"light",shelf:"plasma",
   says:"في معرضنا رأيناه بأعيننا: سماد صُنع في النرويج من لا شيء غير الهواء والماء والبرق. لديهم شلالات لذلك. وماذا لدينا نحن؟ أعيرك ثلاث فِرق.",
   glad:"ملح أبيض من السماء الزرقاء! ومصابيح البلدة لم ترتعش حتى. المزارعون لم يصدّقوني حتى أريتهم الأكياس.",
   help:[["أولًا البرق: فرن قوس هنا في أودنسه وواحد في كوبنهاغن. كل منهما يأخذ 10 ميغاواط، ليلًا ونهارًا.","plasma","k26"],["هذه كهرباء أكثر مما تنتجه الدنمارك كلها اليوم. فاربط البلدات بالكابلات، وعندئذ تستطيع كل محطة كهرباء أن تساعد.","power","link"],["وابنِ محطات جديدة. محطات الكهرباء بالفحم تعمل ليلًا ونهارًا أيضًا: ضعها على البلد كله، مرتين.","power","k3"]],
   why:["فرنان يحتاجان إلى كهرباء أكثر مما تنتجه هذه الدنمارك كلها في 1910. كل كيلوغرام من النيتروجين يحتاج إلى نحو ⁨61 kWh⁩، وأفضل قوس اليوم ما زال يحتاج إلى 36. ولهذا خسر القوس أمام الأمونيا.",[["Rouwenhorst وآخرون 2021","https://doi.org/10.1039/d0ee03763j"],["Tsonev وآخرون 2023","https://doi.org/10.1021/acssuschemeng.2c06357"]]]},
  {id:"soot",e:{id:"soot",y:2020,a:2,t:"بلازما الميثان في نبراسكا",x:"تُبنى محطة Olive Creek لتصنع 14,000 طن من الكربون الصلب في السنة من الميثان، ومعه الهيدروجين. أول محطة من هذا النوع وقفت في Karbomont في كندا من 1999 فصاعدًا.",s:[["Monolith، شرائح للوكالة الأمريكية ARPA-E،‏ 2021","https://arpa-e.energy.gov/sites/default/files/2021-01/08%20OK%20-Monolith_ARPAE_MethanePyrolysis2021_v3.pdf"]]},
   from:17,years:12,y:[8,10],home:2,who:"mayor",t:"كربون ليدك",aim:"كربون صلب يعادل 1 مليون طن من CO₂ في السنة، ووقود للسفن من الهيدروجين",s:"كربون صلب، محسوبًا بـ CO₂",now:L=>co(L).solid,goal:1,u:"Mt",also:{now:made,goal:5,u:"%fuel"},shelf:"plasma",
   says:"أبقارنا تصنع غازًا، ونحن نحرقه. في البلازما يتفكك الغاز: هيدروجين للسفن، وكربون أسود تستطيع أن تمسكه بيدك. ما أمسكه بيدي لا يستطيع أن يدفّئ الأرض.",
   glad:"تحسّس كم هو ثقيل هذا الكيس! لا شيء منه سيصعد يومًا في مدخنة. والقبطان يسأل متى يستطيع أن يحصل على المزيد من النصف الآخر.",
   help:[["على المكتبة أن تتعلّم أولًا كيف تفكّك البلازما الميثان.","library","pyro"],["في الأثناء محطات غاز حيوي، في البلدات السبع التي فيها أكثر الأبقار والحقول.","land","k10"],["إنهم يعرفونه! الآن بلازما الميثان بجانب الغاز الحيوي.","plasma","k27","pyro"],["وثلاث محطات للوقود الإلكتروني. تجمع الهيدروجين مع CO₂ الذي يجلبه الغاز الحيوي معه.","ptx","k13"]],
   why:["الهيدروجين من بلازما الميثان يحتاج إلى أقل من نصف الكهرباء التي يحتاجها محلّل كهربائي في عقد 2020، والكربون يبقى صلبًا. لكن ما دامت الدنمارك تحرق غازًا مشترى، يوفّر الغاز الحيوي نفسه القدر نفسه من CO₂ في غلاية. البلازما تعود بفائدة حين تكون الكهرباء نظيفة ولا أحد يحرق الغاز بعد.",[["US National Energy Technology Laboratory، أكتوبر 2026","https://netl.doe.gov/projects/files/H2ProductionviaPlasmaPyrolysisofNaturalGas_102326.pdf"],["Diab وآخرون 2022","https://doi.org/10.1016/j.ijhydene.2022.05.299"]]]},
  {id:"ghent",e:{id:"ghent",y:2024,a:7,t:"في غنت،‏ CO₂ يصير CO",x:"في 1 يوليو 2024 يوصَل أنبوب في مصنع الفولاذ في غنت في بلجيكا: CO₂ الذي احتُجز من غازاته يدخل بلازما ويصير CO. وهو أول اختبار لهذه التقنية في الصناعة.",s:[["Mitsubishi Heavy Industries، يوليو 2024","https://www.mhi.com/news/240708.html"]]},
   from:18,years:13,y:[9,11],home:7,who:"engineer",t:"CO₂، مرة أخرى",aim:"⁨5 TWh⁩ من الوقود في السنة من CO الذي تصنعه البلازما",s:"وقود من CO",now:L=>co(L).coFuel,goal:5,u:"TWh",hard:true,shelf:"plasma",
   says:"في البلازما يتفكك CO₂ إلى CO وأكسجين. ومع CO تحتاج محطة الوقود إلى هيدروجين أقل بالثلث. أريد أن أراه هنا عند الفيورد: رياح تدخل، ودخان يدخل، ووقود يخرج. إنها سلسلة طويلة، وكل حلقة فيها مهمّة.",
   glad:"سأل القبطان ماذا كان الوقود من قبل. دخان، قلتُ، ورياح. نظر إليّ طويلًا، ثم ملأ خزانه.",
   help:[["الكهرباء أولًا: توربينات رياح في البحر، على خمسة سواحل.","power","k8"],["ثم الدخان: محطات عند المداخن تحتجز CO₂.","ptx","k15"],["على المكتبة أن تتعلّم كيف تفكّك البلازما CO₂.","library","split"],["إنهم يعرفونه! الآن بلازما تفكّك CO₂، في ست بلدات.","plasma","k28","split"],["ونهاية السلسلة: محلّلات كهربائية للهيدروجين، ومحطات للوقود الإلكتروني.","ptx","k13"]],
   why:["ينجح ذلك، لكنه ليس أرخص طريق. في عقد 2030 ينتهي ثلث الكهرباء في CO. ما كانت البلازما لتحتاج إلى كهرباء أكثر من محلّل كهربائي لو كان ذلك ثلاثة أرباع. في عقد 1980 ذُكر ما يصل إلى 90%، لكن لم يستطع أحد تكرار ذلك.",[["⁦Detz and van der Zwaan 2022⁩","https://doi.org/10.1016/j.jechem.2022.04.014"],["Shen وآخرون 2026","https://arxiv.org/abs/2608.13214"]]]}];
export const BY=Object.fromEntries([...PLASMAS.map((x,i)=>[x.id,Object.assign(x,{i})]),...MISSIONS.map((x,i)=>[x.id,Object.assign(x,{i})]),...QUESTIONS.map((x,i)=>[x.id,Object.assign(x,{i})])]);
export const event=x=>x.e||BYID[x.m],pic=x=>x.pic||event(x).id;
// the greenhouse gases of the real Denmark are worked out once (the page has them already: state.js)
export const path=x=>{real=x};
// k: how many steps are done already, in a mission with steps
export const goal=(x,k=0)=>typeof x.goal==="function"?x.goal(k):x.goal,towns=x=>x.few?joinedAt(x.home):null,start=x=>1850+10*x.from,ends=x=>start(x)+x.years;
// how far a mission is. was: what was measured at its beginning. Gives {f: 0 to 1, done, have, need, and}
export function measure(x,L,was=null,k=0){
  const need=goal(x,k),have=x.now(L),w=was?was.have:x.less?have:0,part=x.less?(w-have)/Math.max(1e-9,w-need):x.u.startsWith("%")?(have-w)/Math.max(1e-9,need-w):have/need,ok=x.less?have<=need+1e-9:have>=need-1e-9,clip=v=>Math.max(0,Math.min(1,v));
  if(!x.also)return{f:ok?1:Math.min(.99,clip(x.f?x.f(L):part)),done:ok,have,need};
  const have2=x.also.now(L),ok2=have2>=x.also.goal-1e-9,w2=was?was.and:have2,part2=x.also.u.startsWith("%")?(have2-w2)/Math.max(1e-9,x.also.goal-w2):have2/x.also.goal;   // a part of 100% counts from where it stood at the beginning
  return{f:ok&&ok2?1:Math.min(.99,x.f?clip(x.f(L)):(clip(part)+clip(part2))/2),done:ok&&ok2,have,need,and:have2};
}
// stars for the years that it took, and the year in which the next one is lost
export const stars=(x,years,k=0)=>x.steps?k:years<=x.y[0]+1e-6?3:years<=x.y[1]+1e-6?2:years<=x.years+1e-6?1:0;
export const until=(x,years,k=0)=>x.steps?start(x)+x.steps[Math.min(k,x.steps.length-1)][0]:start(x)+[x.years,x.years,x.y[1],x.y[0]][stars(x,years)];
// what the player is called by the stars of all missions
export const RANKS=[[0,"متدرّب"],[3,"عامل طاحونة"],[9,"سائق قاطرة"],[17,"كبير البنّائين"],[27,"كبير المهندسين"],[41,"قبطان الرياح"],[60,"حارس المناخ"]],rank=n=>RANKS.filter(r=>n>=r[0]).at(-1)[1];
/* made by a program from /assets/js/game/missions.js, sha256 677e723601ec6c27 */
