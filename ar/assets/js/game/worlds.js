// Fourteen worlds to play in. The rules (engine.js) stay the same; a world changes some of the numbers from data.js, and here stands which ones.
// All of them are thought experiments: rules of the game, made from numbers that have a source.
const T0=12;                                                  // T0: the 1970s, from which most worlds go their own way
const run=(v,f)=>{const o=v.slice();let m=null;for(let t=T0;t<v.length;t++)o[t]=m=m===null?v[t]:f(m,v[t]);return o};
const FUEL=["coal","oil","gas"];
// Everything that is a price or a performance of a technology, one value for each decade
function* tables(G){
  for(const k in G.plant)for(const x in G.plant[k])yield[G.plant[k],x];
  for(const k in G.dev)for(const x in G.dev[k])yield[G.dev[k],x];
  for(const x of["ecar","elor","strain","diesel","coalstove","store"])yield[G,x];
  yield[G.grid,"cavern"];
}
const shift=d=>(put,{G,TECH,N})=>{
  for(const[o,x]of tables(G)){const v=o[x];if(Array.isArray(v)&&v.length===N)put(o,x,v.map((y,t)=>t<T0?y:v[Math.min(N-1,t+d)]))}
  for(const r of TECH)for(const i of[1,2])if(r[i]>=T0)put(r,i,r[i]-d);
};
const never=(...L)=>(put,{TECH})=>{for(const r of TECH)if(L.includes(r[0])){put(r,1,99);put(r,2,99)}};
// People of the Netherlands in the middle of each decade, millions (Our World in Data: HYDE, Gapminder, UN 2024)
const DUTCH=[3.206,3.46,3.818,4.278,4.823,5.51,6.357,7.335,8.351,9.459,10.751,12.301,13.68,14.539,15.565,16.466,17.107,18.347,18.977,19.042];
export const CALM=.84;       // wind energy of 2010 as a part of a normal year
// ---------- the four worlds that come from papers. What they need beyond other numbers stands in G.learn, G.pace, G.less and G.chill, where engine.js reads it; in all other worlds these are not there.
const NEXT=17,LATER=(t0,f)=>Array.from({length:20},(_,t)=>t<t0?1:f(Math.min(2,t-NEXT)));   // NEXT: the 2020s; a value for each decade, 1 before t0
// Learning by doing (Glenk, Meier and Reichelstein 2021). left: what is left of the price when twice as much has been built; had: what the world had built until the end of 2019, GW (batteries: GWh)
export const LEARN={sun:{left:.792,had:627},wind:{left:.908,had:650},battery:{left:.804,had:351},electro:{left:.901,had:.049}};
// The fastest growth that a country has reached, as a part of all its power, for each year: wind in Ireland, sun in Chile (Cherp and others 2021)
export const PACE={wind:.026,sun:.018};
// What a Dane does in 2025, 2035 and 2045 against 2020, in the Danish part of the CLEVER scenario: kilometres by car, goods on the road, trains, flights, hot water, power for the machines at home
export const LESS={car:[.925,.78,.595],goods:[.928,.674,.661],rail:[.967,1.453,2.322],fly:[.71,.516,.434],tub:[.86,.66,.66],home:[.888,.689,.601]};
const TUB=.661,HOME=1.271;                                    // MWh a year for each person in 2020: hot water, machines at home (the same data)
// The warm current of the Atlantic has stopped, at 2 °C of global warming: °C in the 13 towns in the model of van Westen and Baatsen 2025, and the normal of 1991 to 2020 (DMI)
export const CHILL={year:[8.7,4.02],winter:[2,-4.52],summer:[16.1,13.65],days:2906,part:.85};      // degree days of a normal year, and the part of the heat that follows them
const DW=90,DS=92,DR=183,rest=i=>(CHILL.year[i]*365-CHILL.winter[i]*DW-CHILL.summer[i]*DS)/DR;       // days of winter, of summer and of the rest
export const WORLDS=[
 {id:"real",name:"كما كان",line:"أسعار الدنمارك الحقيقية واختراعاتها وجيرانها.",rule:"لم يُغيَّر أي رقم."},
 {id:"cheap",name:"وقود رخيص",line:"أزمة النفط لا تأتي أبدًا. الفحم والنفط والغاز تبقى رخيصة، ولا شيء يُجبر أحدًا على التوفير.",rule:"من عقد 1970 فصاعدًا لا يكلّف الفحم والنفط والغاز أكثر مما كلّف في أرخص عقد لها حتى ذلك الحين.",
  change:(put,{G})=>{for(const k of FUEL){const v=G.price[k],m=Math.min(...v.slice(0,T0));put(G.price,k,v.map((x,t)=>t<T0?x:Math.min(m,...v.slice(T0,t+1))))}}},
 {id:"dear",name:"الأزمة التي تبقى",line:"أزمة النفط في عقد 1970 لا تنتهي أبدًا. لا وقود يصير أرخص من جديد.",rule:"من عقد 1970 فصاعدًا يكلّف الفحم والنفط والغاز بقدر ما كلّف في أغلى عقد لها منذ ذلك الحين.",
  change:(put,{G})=>{for(const k of FUEL)put(G.price,k,run(G.price[k],Math.max))}},
 {id:"fast",name:"مخترعون سريعون",line:"كل جديد يأتي قبل أوانه بعشر سنوات، أفضل وأرخص.",rule:"من عقد 1970 فصاعدًا يكون لكل تقنية أول استخدام وسعر وكفاءة العقد التالي.",change:shift(1)},
 {id:"slow",name:"مخترعون بطيئون",line:"كل جديد يأتي متأخرًا عشر سنوات، ويبقى غاليًا مدة أطول.",rule:"من عقد 1970 فصاعدًا يكون لكل تقنية أول استخدام وسعر وكفاءة العقد السابق.",change:shift(-1)},
 {id:"alone",name:"وحدها",line:"لا كابلات إلى النرويج والسويد وألمانيا. الليالي الساكنة مشكلتك أنت.",rule:"لا يمكن مدّ كابلات إلى الخارج.",change:never("cable","hvdc")},
 {id:"noatom",name:"لا ذرّات",line:"في 1985 قال البرلمان لا للطاقة النووية. وفي هذا العالم يبقى الأمر على ذلك، كما في العالم الحقيقي.",rule:"لا يمكن بناء مفاعلات.",change:never("nuclear")},
 {id:"nostore",name:"باطن الأرض يبقى مغلقًا",line:"لا أحد يريد CO₂ تحت قاع البحر. وما يُلتقط لا يمكن إلا أن يصير وقودًا.",rule:"CO₂ من المداخن ومن الهواء لا يمكن تخزينه، وإنما استخدامه فقط.",change:(put,{G})=>put(G,"nostore",true)},
 {id:"calm",name:"رياح قليلة",line:"رياح 2010، كل سنة. وطواحين الطحّان تشعر بها منذ الآن.",rule:"طواحين الهواء وتوربينات الرياح تعطي 84% من قدرتها في كل عقد.",
  change:(put,{G})=>{for(const k of["windmill","wind","sea"]){const v=G.plant[k].flh;put(G.plant[k],"flh",Array.isArray(v)?v.map(x=>x*CALM):v*CALM)}}},
 {id:"full",name:"بلد ممتلئ",line:"يصير الدنماركيون بعدد ما صار إليه الهولنديون في السنوات نفسها، على الأرض نفسها.",rule:"عدد الناس ينمو كما في هولندا: 9.4 مليون في عقد 2040 بدلًا من 6.1 مليون.",
  change:(put,{G})=>{const p=G.pop[0]/DUTCH[0];put(G,"pop",DUTCH.map(x=>Math.round(x*p*1e4)/1e4))}},
 {id:"learn",name:"التعلّم بالممارسة",line:"لا شيء يصير أرخص وأنت تنتظر. ما تبنيه يجعل التالي أرخص.",rule:"من عقد 2020 فصاعدًا تفقد الشمس والرياح والبطاريات والمحلّلات الكهربائية 21% و9% و20% و10% من سعرها في كل مرة يكون العالم قد بنى ضعف ما بناه. والعالم يبني لكل شخص بقدر ما تبني أنت.",ask:"learn",s:[["⁦Glenk, Meier and Reichelstein 2021⁩","https://link.springer.com/article/10.1007/s41471-021-00114-8"]],
  change:(put,{G,N})=>{const folk=(G.world[NEXT-1]+G.world[NEXT])/2,of={};                          // millions of people at the end of 2019
    for(const[k,kin]of[["sun",["sun"]],["wind",["wind","sea"]],["battery",["battery"]],["electro",["electro"]]])for(const q of kin){
      const cap=G.plant[q].cap;of[q]={kin,b:-Math.log2(LEARN[k].left),had:LEARN[k].had*1000/folk,h:G.plant[q].hours||1};put(G.plant[q],"cap",cap.map((x,t)=>t<NEXT?x:cap[NEXT]))}
    put(G,"learn",{t0:NEXT,of})}},
 {id:"limit",name:"حدّ السرعة",line:"المال ليس كل شيء. الرياح والشمس لا تنموان أسرع مما في أسرع بلد كان على الإطلاق.",rule:"من عقد 1970 فصاعدًا تنمو طاقة الرياح بما لا يزيد على 2.6% من كل الكهرباء في السنة، كما في أيرلندا، والشمس بما لا يزيد على 1.8%، كما في تشيلي.",ask:"limit",s:[["Cherp وآخرون 2021،‏ Nature Energy","https://research.chalmers.se/en/publication/525222"]],
  change:(put,{G})=>put(G,"pace",{t0:T0,wind:10*PACE.wind,sun:10*PACE.sun})},
 {id:"enough",name:"ما يكفي",line:"قطارات ودراجات أكثر، سيارات ورحلات جوية أقل، استحمام أقصر. الحياة تبقى جيدة، وتحتاج إلى أقل.",rule:"من عقد 2020 فصاعدًا يقود الدنماركيون ويطيرون ويغتسلون ويرسلون بضائعهم كما في الجزء الدنماركي من سيناريو CLEVER.",ask:"enough",s:[["Wiese وآخرون 2024،‏ Nature Communications","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11490562/"],["بيانات الدنمارك","https://zenodo.org/records/11546125"]],
  change:(put,{G})=>{const last=v=>v[v.length-1][1],n=G.need,ins=G.ins[2],r=G.road,w=r.people*r.petrol,car=w/(w+(1-r.people)*r.lorry),on=k=>LATER(NEXT,i=>LESS[k][i]);
    put(G,"less",{road:LATER(NEXT,i=>car*LESS.car[i]+(1-car)*LESS.goods[i]),rail:on("rail"),fly:on("fly"),heat:LATER(NEXT,i=>1-TUB*(1-LESS.tub[i])/(last(n.heat)*ins)),light:LATER(NEXT,i=>1-HOME*(1-LESS.home[i])/last(n.light)),ships:LATER(NEXT,i=>1-last(G.air)*(1-LESS.fly[i])/last(n.ships))})}},
 {id:"amoc",name:"التيار يتوقف",line:"تيار الأطلسي الدافئ قد سكن. الشتاءات طويلة، والبحر يتجمد.",rule:"من عقد 2030 فصاعدًا يكون متوسط الشتاء ⁨−4.5 °C⁩ بدلًا من ⁨2.0 °C⁩، والحاجة إلى الحرارة أكبر بـ 43%.",ask:"amoc",s:[["⁦van Westen and Baatsen 2025⁩","https://www.uu.nl/en/publication/what-will-happen-to-europe-if-the-gulf-stream-weakens-significantly"],["بياناتهما","https://zenodo.org/records/15490235"],["المعهد الدنماركي للأرصاد الجوية","https://www.dmi.dk/fileadmin/Rapporter/2022/DMIRap22-01.pdf"]],
  change:(put,{G})=>{const f=365*CHILL.part/CHILL.days,winter=f*(CHILL.winter[0]-CHILL.winter[1]),between=f*(rest(0)-rest(1));put(G,"chill",{t0:NEXT+1,winter,between,x:1+(winter*DW+between*DR)/365})}}      // in summer nobody heats
];
export const WID=Object.fromEntries(WORLDS.map((w,i)=>[w.id,i]));
export const icy=S=>S.world===WID.amoc&&S.t>NEXT;      // the long winters begin in the 2030s, for the numbers (G.chill.t0) and for the pictures of the map
/* made by a program from /assets/js/game/worlds.js, sha256 950780438d87f4ba */
