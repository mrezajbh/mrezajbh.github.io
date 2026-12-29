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
  {id:"mills",e:{id:"mill",y:1862,a:8,t:"Alle må bygge en mølle",x:"En lov fra 1852 gør mølleri til et frit erhverv. Da dens overgangstid slutter i 1862, bygges mange nye møller, indtil omkring 1880.",s:[["Erhvervshistorisk Årbog","https://tidsskrift.dk/eaa/article/view/130024"]]},
   from:0,years:10,y:[6,8],home:8,few:true,who:"mayor",t:"Arbejde til møllerne",aim:"Fem byer med kraft nok til deres arbejde",s:"Byer med kraft nok",now:L=>n(a=>fine(L,a)),goal:5,u:"towns",bell:true,shelf:"people",
   says:"Vores folk maler og saver og pumper med hånden, og der er altid mere at gøre. Vinden er gratis. Byg vejrmøller, og få to byer mere med i dit Danmark.",
   glad:"Hør, hvordan møllerne drejer! Fem byer, og ingen arbejder længere med hånden om natten.",
   help:[["Tag flaget, og tryk på en by, der lyser op. To byer mere kan slutte sig til os.","people","join","","Tak! Tag flaget igen: én by mere kan slutte sig til os."],["Nu en vejrmølle til hver by, hvis borgmester ser trist ud.","power","k1"],["Hver ny by bringer sit eget hold, og alle hold hjælper hinanden. Se nu, hvordan møllerne drejer."]]},
  {id:"rails",m:"randers",from:0,years:12,y:[10,11],home:4,few:true,who:"mayor",t:"De første tog",aim:"Tog i fem byer",s:"Byer med tog",now:L=>n(a=>L.joined[a]&&L.stand().r[a]>=1),goal:5,u:"towns",shelf:"people",
   says:"På Sjælland kører der allerede et tog, hurtigere end nogen hest. Jeg vil se et her i Aarhus og i fire byer mere. Men først skal biblioteket finde ud af, hvordan det bygges.",
   glad:"Røgen, fløjten, menneskene ved vinduerne! Fem byer, og ingen er langt væk nu.",
   help:[["Invitér to naboer. Jo flere byer vi er, jo hurtigere lærer vores lærde at bygge jernbaner.","people","join","","Én er på vej. Invitér én nabo mere."],["Mens de læser, fyldes statskassen. Lad pengene blive der, fem jernbaner er ikke billige."],["De lærde kan det! Sæt nu tog på alle fem byer.","travel","r1","rail"]]},
  {id:"heath",m:"heath",from:1,years:12,y:[9,11],home:2,who:"forester",t:"Nyt liv til heden",aim:"600 km² ny skov",s:"Ny skov",now:L=>stands(L,K.forest),goal:600,u:"km²",shelf:"land",
   says:"Se på denne hede: sand, lyng og vind. Træer kan gro her igen, hvis nogen planter dem. Træer er langsomme, så lad os begynde i dag.",
   glad:"Jeg har selv talt rækkerne. Om halvtreds år vil folk tro, at denne skov altid har været her.",
   help:[["Træk ny skov ind på en by. Én brik er 100 km², vi skal bruge seks.","land","k18"],["Plant i forskellige byer, så arbejder flere hold på samme tid."],["Statskassen er lille. Vent med alt andet, indtil træerne er betalt."]]},
  {id:"askov",m:"askov",n:[5,1],from:5,years:10,y:[6,8],home:6,who:"engineer",t:"Lys fra vinden",aim:"Vindmøller i ti byer",s:"Byer med vindmøller",now:L=>n(a=>stands(L,K.wind,a)>1e-9),goal:10,u:"towns",shelf:"power",
   says:"En lærer i Askov gjorde vinden til lys. En vejrmølle til strøm, tænk engang! Hver by burde have en. Men først skal biblioteket finde ud af, hvordan det gøres.",
   glad:"Ti byer, og om aftenen brænder lamperne med dagens vind. Jeg skriver til Askov.",
   help:[["Åbn biblioteket, og lad det lære vindkraft. Alt andet kan vente.","library","wind"],["Mens de lærde læser, fyldes statskassen. Vi får snart brug for pengene."],["De kan det! Nu vindmøller til ti byer. Sluppet på hele landet går én brik til fem af dem.","power","k7","wind"]]},
  {id:"grid",m:"tange",from:7,years:10,y:[6,8],home:2,who:"mayor",t:"Ét elnet til alle",aim:"Kabler forbinder alle 13 byer, og ingen løber tør for strøm",s:"Strøm til alle",now:cover,goal:99.5,u:"%power",also:{now:net,goal:A,u:"joined"},bell:"light",shelf:"power",
   says:"Ved Tange vil åen snart dreje vores turbiner, og i andre byer går lamperne ud. Forbind os alle med kabler. Så kan den ene hjælpe den anden.",
   glad:"Lamperne bliver ved med at lyse, fra Aalborg til Rønne. Én å, én vind, ét elnet.",
   help:[["Slip kablerne på hele landet, så forbindes alle byer en efter en.","power","link"],["Forbundne byer deler, hvad de har. Det, der stadig mangler, skal bygges, for eksempel vindmøller.","power","k7"],["Tryk på tegnet for strøm øverst. Det viser, hvad vores strøm er lavet af."]]},
  {id:"war",m:"brown",from:9,years:10,y:[5,7],home:3,who:"mayor",t:"Når der ikke kommer kul",aim:"Alle 13 byer varmer og arbejder uden kul og olie",s:"Byer uden kul og olie",now:L=>n(a=>bare(L,a)),goal:A,u:"towns",shelf:"homes",
   says:"Færre og færre skibe bringer kul. Vi graver, hvad vi finder i jorden, men det er vådt og brunt og ryger. Hjælp os med at leve af det, der gror her.",
   glad:"Vinteren kom, og ingen frøs. Hvad end skibene bringer en dag, vi kan undvære det.",
   help:[["De fleste byer har brug for en ny måde at opvarme på: fjernvarme med træ og halm. Slip den på hele landet.","homes","h6"],["Og en ny måde at arbejde på: træ og halm til damp, i stedet for kul.","work","w5"],["Nu går holdene fra by til by. Med hjælpende hænder går det hurtigere: saml folkets hjerter."]]},
  {id:"sunday",m:"sunday",n:[12,0],from:12,years:12,y:[9,11],home:11,who:"treasurer",t:"Søndage uden biler",aim:"Brug halvt så meget olie som i 1970",s:"Olie på et år",now:L=>year(L).fuel.oil,goal:90,u:"TWh",less:true,shelf:"homes",
   says:"Det er søndag, ingen bil må køre, og jeg sidder over mine bøger. Mere end ni tiendedele af vores energi er olie fra udlandet, og prisen stiger. Vi må klare os med det halve.",
   glad:"Det halve af olien, og ingen sidder i et koldt rum. Jeg kan se i mine bøger igen uden te.",
   help:[["Oliefyr varmer mange boliger. Fjernvarme med træ og halm kan tage deres plads, i alle byer på én gang.","homes","h6"],["Mange fabrikker laver damp med olie. Det kan træ og halm også.","work","w5"],["Kraftværkerne brænder også olie. Vindmøller brænder ingenting.","power","k7"],["Og isolerede mure har brug for mindre af alting.","homes","i1"]]},
  {id:"vindeby",m:"vindeby",from:14,years:10,y:[7,9],home:10,who:"mayor",t:"Ud på havet",aim:"5 GW vindmøller på havet",s:"Vindmøller til havs",now:L=>stands(L,K.sea),goal:5,u:"GW",shelf:"power",
   says:"På land siger folk: ikke ved siden af mit hus. Men se på havet foran os! Ingen i verden har en vindmøllepark dér endnu. Skal vi være de første?",
   glad:"De står i bølgerne som en række hvide fugle. Og i morgen vil hele verden have dem.",
   help:[["Biblioteket skal først lære, hvordan vindmøller står i havet.","library","sea"],["Lad pengene blive i statskassen. Én brik er 1 GW, og den er ikke billig."],["De kan det! Et hold skal bruge tre år på havet, så begynd på fem kyster på samme tid.","power","k8","sea"]]},
  {id:"half",m:"horns",from:15,years:10,y:[5,7],home:5,who:"mayor",t:"Halvdelen fra vinden",aim:"Halvdelen af al strøm kommer fra vinden",s:"Strøm fra vinden",now:wind,goal:50,u:"%power",shelf:"power",
   says:"Firs møller vil snart stå i havet ud for vores kyst. Folk spørger mig, hvornår vinden vil give halvdelen af vores strøm. Jeg sagde: snart. Nu må du hjælpe mig.",
   glad:"Hver anden lampe, hvert andet tog, hver anden kop te! Herfra kan du se vinden arbejde.",
   help:[["Vindmøller på land er klar på to år. Sæt dem på flere byer på én gang.","power","k7"],["Dem på havet tager tre år, og dér er vinden stærkere.","power","k8"],["Tryk på tegnet for strøm øverst. Det viser, hvad vores strøm er lavet af."]]},
  {id:"law",m:"law",from:17,years:10,y:[8,9],home:11,more:5,who:"forester",t:"Halvfjerds procent mindre",aim:"70% mindre drivhusgas end i 1990'erne",s:"Drivhusgas på et år",now:L=>year(L).co2.net,goal:()=>limit(17,real),u:"Mt",less:true,hard:true,shelf:"power",
   says:"Nu er det lov: 70% mindre senest i 2030. Det er ti år, og jeg er gammel nok til at vide, hvor korte ti år er. Rådet låner dig fem hold. Hvor begynder vi?",
   glad:"Halvfjerds procent! Jeg ville ikke have væddet en fyrrekogle på det. Nu kan jeg gå i skoven uden dårlig samvittighed.",
   help:[["Strøm først: med ren strøm er elbiler og varmepumper også rene. Begynd med vindmøller på havet.","power","k8"],["Nu gårdene. Færre dyr hjælper med det samme.","land","f1"],["Så bilerne. Sluppet på hele landet skifter de i alle byer.","travel","r4"],["Og varmepumper i boligerne. Tegnet, der stiger op fra en by, viser, hvor meget hver ting hjælper.","homes","h4"]]},
  {id:"kasso",m:"kasso",from:17,years:12,y:[8,10],home:7,who:"mayor",t:"Brændstof til skibene",aim:"En ottendedel af brændstoffet til skibe, fly og maskiner laves med vind og sol",s:"Brændstof fra vind og sol",now:made,goal:12.5,u:"%fuel",hard:true,shelf:"ptx",
   says:"I Kassø, ikke langt herfra, vil de lave brændstof af vand, strøm og CO₂. Min havn er fuld af skibe, der venter på det. Hvor meget af det, vores skibe og fly har brug for, kan vi lave på ti år?",
   glad:"Den første kaptajn har fyldt sin tank, og han siger, at det ikke engang lugter. Kom ned på kajen, vi fejrer det!",
   help:[["Det kræver tre ting på samme tid. Den første er strøm: vindmøller på havet.","power","k8"],["Den anden: elektrolysører. De spalter vand og laver brint.","ptx","k12"],["Den tredje: anlæg, der gør brint til brændstof. Ammoniak til skibe kræver ingen CO₂, men hvert anlæg er lille: byg ti af dem.","ptx","k14"]]},
  {id:"tenth",m:"zero",from:17,years:25,y:[18,21],home:11,more:7,who:"engineer",t:"Ni tiendedele mindre",aim:"90% mindre drivhusgas end i 1990'erne",s:"Drivhusgas på et år",now:L=>year(L).co2.net,goal:()=>limit(17,real)/3,u:"Mt",less:true,hard:true,shelf:"power",
   says:"Alle ved, hvordan man begynder. Men ni tiendedele mindre, med gårdene, skibene og de gamle jorde? Jeg har tyve hold til dig og femogtyve år. Jeg tror, det kan lade sig gøre.",
   glad:"Kan du høre det? Næppe en motor, næppe en skorsten, kun vinden og menneskene. Det, der er tilbage, finder vi også.",
   help:[["Først det, der hjælper med det samme: vindmøller på havet, varmepumper, elbiler, færre dyr.","power","k8"],["Våde tørvejorde har brug for tid. Begynd tidligt.","land","k25"],["Lad biblioteket lære, hvordan CO₂ fanges og lagres.","library","ccs"],["Nu kan de skorstene, der er tilbage, fange deres CO₂.","ptx","k15","ccs"],["Og lad ikke biblioteket sove. Rene gårde og ovne til biokul tager det væk, der er tilbage.","library",""]]}];
// ---------- five questions of science. They are missions like the others, but the world in which they are played comes from a paper (worlds.js), and each has an instrument of its own (gauge.js).
// world: the number of the world; steps: [years, what may be left of the greenhouse gases of the 1990s], one star for each that is reached in time; f: how far it is, where the thing that is counted jumps
// the price of the next piece as a part of that of 2020, with everything that stands today (Wright's law, engine.js)
export const left=(L,k)=>{const t=L.S.t,x=E.lesson(K[k],t);if(!x)return 1;const st=L.stand();let v=E.made(x,L.S,t);for(const q of x.kin)for(const a of ALL)v+=st.n(K[q],a)*1000*x.h/G.pop[t];return(v/x.had)**-x.b};
export const MARK={sun:.5,wind:.75,battery:.5,electro:.25};                    // the marks to which the four prices are to fall
const green=L=>{const R=year(L);return share(R.power.wind+R.power.sea+R.power.sun,R.el)};
export const cold=L=>({bare:n(a=>bare(L,a)),cover:cover(L)});
const PAPER={
 glenk:["Glenk, Meier og Reichelstein 2021","https://link.springer.com/article/10.1007/s41471-021-00114-8"],owid:["Our World in Data: IRENA, Nemet, Farmer og Lafond","https://ourworldindata.org/grapher/solar-pv-prices-vs-cumulative-capacity"],
 cherp:["Cherp m.fl. 2021","https://research.chalmers.se/en/publication/525222"],chalmers:["Chalmers University","https://www.chalmers.se/en/current/news/see-expansion-of-wind-and-solar-power-too-slow-to-stop-climate-change/"],
 clever:["Wiese m.fl. 2024","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11490562/"],data:["CLEVER, data for Danmark","https://zenodo.org/records/11546125"],
 amoc:["van Westen og Baatsen 2025","https://www.uu.nl/en/publication/what-will-happen-to-europe-if-the-gulf-stream-weakens-significantly"],amocd:["deres data","https://zenodo.org/records/15490235"],dmi:["Danmarks Meteorologiske Institut 2025","https://ft.dk/samling/20241/almdel/KEF/bilag/159/2978421.pdf"],
 act:["Argus Media, september 2026","https://www.argusmedia.com/en/news-and-insights/latest-market-news/2884877-denmark-clear-it-will-hit-2030-2035-climate-goals"],eu:["Europa-Kommissionen","https://climate.ec.europa.eu/areas-action/climate-strategies-targets/2040-climate-target_en"]};
export const QUESTIONS=[
  {id:"learn",world:WID.learn,e:{id:"q-learn",y:2021,a:7,t:"Det, der bygges, gør det næste billigere",x:"Hver gang verden havde bygget dobbelt så meget, kostede solmoduler 21% mindre, vindmøller 9%, batteripakker 20% og elektrolysører 10%.",s:[PAPER.glenk]},
   from:17,years:14,y:[9,11],home:7,more:3,who:"treasurer",t:"Betaler det sig at vente?",aim:"Få fire priser ned til deres mærker",s:"Priser ved deres mærke",now:L=>Object.keys(MARK).filter(k=>left(L,k)<=MARK[k]+1e-9).length,goal:4,u:"prices",
   f:L=>Object.keys(MARK).reduce((c,k)=>c+Math.min(1,(1-left(L,k))/(1-MARK[k])),0)/4,shelf:"power",
   says:"Alle siger til mig, at jeg skal vente, til det bliver billigere. Men i denne verden bliver intet billigere, mens vi venter. Kun det, vi bygger, gør det næste billigere. Skal vi begynde?",
   glad:"Jeg betalte for de første med tårer i øjnene. Og se nu i mine bøger: de sidste koster det halve. Den, der venter, betaler mere!",
   help:[["Solceller på hele landet. Se prisskiltet falde, når du bestiller.","power","k9"],["Nu vindmøller, to gange. Deres pris falder langsommere, så der skal flere til.","power","k7"],["Batterier.","power","k11"],["Og elektrolysører. Der er så få i verden, at en håndfuld ændrer prisen.","ptx","k12"]]},
  {id:"limit",world:WID.limit,e:{id:"q-limit",y:2021,a:5,t:"De hurtigste lande",x:"Da de var hurtigst, tilføjede landene vindkraft svarende til 0,8% af al deres strøm om året og solkraft svarende til 0,6%. Irland med 2,6% og Chile med 1,8% var de hurtigste af alle.",s:[PAPER.cherp,PAPER.chalmers]},
   from:15,years:24,y:[18,20],home:5,who:"engineer",t:"Hvor hurtigt kan det gå?",aim:"80% af al strøm fra vinden og solen",s:"Strøm fra vind og sol",now:green,goal:80,u:"%power",shelf:"power",
   says:"Vi har penge, hold og vind. Men tilladelser, havne og fabrikker tager tid. Intet land har nogensinde været hurtigere end Irland med vinden og Chile med solen. Hvor langt når vi med den fart?",
   glad:"Ikke én dag gik tabt, det er hele hemmeligheden. Den, der starter sent, kan ikke indhente det, for ingen kan bygge hurtigere end dette.",
   help:[["Bestil flere vindmøller, end du kan bygge. De venter i kø, og intet år går tabt.","power","k7"],["Solen har sin egen hastighedsgrænse. Lad biblioteket lære solceller.","library","sun"],["De kan det! Nu solceller, igen og igen.","power","k9","sun"]]},
  {id:"enough",world:WID.enough,e:{id:"q-enough",y:2024,a:8,t:"Halvdelen af energien",x:"I dette scenarie har Europa brug for halvt så meget energi i 2050 som i 2019. Mindst 40% af det, der spares, kommer af at have brug for mindre, resten af bedre maskiner og bygninger.",s:[PAPER.clever,PAPER.data]},
   from:17,years:20,y:[15,17],home:8,more:7,who:"forester",t:"Hvor meget er nok?",aim:"90% mindre drivhusgas end i 1990'erne",s:"Drivhusgas på et år",now:L=>year(L).co2.net,goal:()=>limit(17,real)/3,u:"Mt",less:true,shelf:"power",
   says:"Denne gang hjælper folk os: flere tog og cykler, færre flyrejser, kortere brusebade. Og de siger, at livet stadig er godt. Hvor meget skal vi stadig bygge?",
   glad:"Så du det? Det, ingen har brug for, behøver ingen at bygge. Det bedste kraftværk er det, der aldrig kommer til at stå i min skov.",
   help:[["Lad biblioteket lære, hvordan CO₂ fanges og lagres.","library","ccs"],["Gårdene og de våde tørvejorde har brug for tid. Begynd med dem.","land","k25"],["Så strøm fra havet, varmepumper og træ og halm til fabrikkerne.","power","k8"],["Rene gårde, ellastbiler og ovne til biokul tager det væk, der er tilbage.","land","f4","feed"]]},
  {id:"amoc",world:WID.amoc,e:{id:"q-amoc",y:2025,a:0,t:"Et koldere Danmark på en varmere Jord",x:"I denne klimamodel er havstrømmen stoppet, og Jorden er 2 °C varmere. Vintrene i Danmark har så −4,5 °C i gennemsnit, og i marts er der is på havet ved de fleste af de 13 byer.",s:[PAPER.amoc,PAPER.amocd]},
   from:18,years:13,y:[8,10],home:0,who:"mayor",t:"Hvad nu hvis havstrømmen stopper?",aim:"Alle 13 byer varme uden kul, olie og gas, og strøm til kulden",s:"Varm uden kul og olie",now:L=>n(a=>bare(L,a)),goal:A,u:"towns",also:{now:cover,goal:99.5,u:"%power"},f:L=>n(a=>bare(L,a))/A,shelf:"homes",
   says:"Vores havn er frosset til. Det varme vand fra syd er stoppet. Bring os varme uden kul og olie, og strøm til de koldeste nætter.",
   glad:"Udenfor er det lige så koldt som altid, men der er lys i hvert vindue og ingen røg over tagene. Kom ind, suppen er varm!",
   help:[["Varmepumper til hele landet. De har brug for strøm på de koldeste dage.","homes","h4"],["Træ og halm til fabrikkerne.","work","w5"],["Nu strømmen: vindmøller på havet og på land.","power","k8"],["Tykke mure har brug for mindre af alting.","homes","i3"]]},
  {id:"steps",world:0,e:{id:"q-steps",y:2026,a:11,t:"Danmarks lov og Europas lov",x:"Klimaloven kræver 70% mindre i 2030 og 82% mindre i 2035, sammenlignet med 1990, og Den Europæiske Unions lov 90% mindre i 2040. For 2025 skønner regeringen omkring 57% mindre.",s:[PAPER.act,PAPER.eu]},
   from:17,years:20,y:[10,15],steps:[[10,.3],[15,.18],[20,.1]],home:11,more:7,who:"mayor",t:"Kan vi holde loven?",aim:"Tre trin i loven, hvert af dem til tiden",s:"Drivhusgas på et år",now:L=>year(L).co2.net,goal:(k=0)=>[.3,.18,.1][Math.min(2,k)]*real[14],u:"Mt",less:true,hard:true,shelf:"work",
   says:"Det er let at skrive en lov. Denne har tre datoer. Den første er ti år væk, og efter den er der fem år til hver. Jeg giver dig alle landets hold. Kom ikke for sent!",
   glad:"Tre datoer, tre gange til tiden. Jeg hænger loven på væggen, ved siden af dit billede.",some:"Det første trin kom til tiden, det er mere, end mange troede. Men loven venter ikke, og den næste dato er passeret. Skal vi begynde igen?",
   help:[["Tag store brikker til hele landet: knappen til størrelsen står til venstre. Begynd med træ og halm til fabrikkerne og varmepumper til boligerne.","work","w5"],["Så strømmen til det hele: vindmøller på havet, mange af dem.","power","k8"],["Ellastbiler kræver biblioteket. Det gør CO₂-fangst og biokul også.","library","ccs"],["Gør tørvejordene våde igen, og bed gårdene om færre dyr.","land","k25"],["Det, der er tilbage til sidst, må luften give tilbage: CO₂ fra luften.","ptx","k16","dac"]]}];
// ---------- three missions with plasma, one for each gas: air, methane, CO₂. pic: a picture of its own, where that of the event shows no plasma; why: what the mission shows, with its sources (tests/plasma.test.mjs works these sentences out again)
const co=L=>year(L).plasma;
export const PLASMAS=[
  {id:"lightning",m:"salpeter",pic:"lightning",from:6,years:12,y:[8,10],home:8,more:3,who:"mayor",t:"Lyn til markerne",aim:"2.⁠000 ton kvælstof om året ud af luften og strøm til alle",s:"Kvælstof fra luften",now:L=>1000*co(L).n,goal:2000,u:"t",also:{now:cover,goal:99.5,u:"%power"},bell:"light",shelf:"plasma",
   says:"På vores dyrskue så vi det med egne øjne: gødning, lavet i Norge af intet andet end luft, vand og lyn. De har vandfald til det. Hvad har vi? Jeg låner dig tre hold.",
   glad:"Hvidt salt ud af den blå himmel! Og byens lamper blinkede ikke engang. Landmændene troede mig ikke, før jeg viste dem sækkene.",
   help:[["Først lynet: en lysbueovn her i Odense og en i København. Hver af dem tager 10 megawatt, dag og nat.","plasma","k26"],["Det er mere strøm, end hele Danmark laver i dag. Så forbind byerne med kabler, så kan hvert kraftværk hjælpe.","power","link"],["Og byg nye. Kulkraftværker kører også dag og nat: sæt dem på hele landet, to gange.","power","k3"]],
   why:["To ovne har brug for mere strøm, end hele dette Danmark laver i 1910. Hvert kilogram kvælstof kræver omkring 61 kWh, og den bedste lysbue i dag kræver stadig 36. Derfor tabte lysbuen til ammoniakken.",[["Rouwenhorst m.fl. 2021","https://doi.org/10.1039/d0ee03763j"],["Tsonev m.fl. 2023","https://doi.org/10.1021/acssuschemeng.2c06357"]]]},
  {id:"soot",e:{id:"soot",y:2020,a:2,t:"Methanplasma i Nebraska",x:"Anlægget Olive Creek bygges til at lave 14.⁠000 ton fast kulstof om året af methan, med brint ved siden af. Et første anlæg af denne slags stod i Karbomont i Canada fra 1999 og frem.",s:[["Monolith, slides til det amerikanske agentur ARPA-E, 2021","https://arpa-e.energy.gov/sites/default/files/2021-01/08%20OK%20-Monolith_ARPAE_MethanePyrolysis2021_v3.pdf"]]},
   from:17,years:12,y:[8,10],home:2,who:"mayor",t:"Kulstof til din hånd",aim:"Fast kulstof svarende til 1 million ton CO₂ om året og brændstof til skibe af brinten",s:"Fast kulstof, som CO₂",now:L=>co(L).solid,goal:1,u:"Mt",also:{now:made,goal:5,u:"%fuel"},shelf:"plasma",
   says:"Vores køer laver gas, og vi brænder den. I et plasma falder gassen fra hinanden: brint til skibene og sort kulstof, som du kan holde i hånden. Det, jeg holder i hånden, kan ikke opvarme Jorden.",
   glad:"Mærk, hvor tung denne sæk er! Intet af det vil nogensinde gå op gennem en skorsten. Og kaptajnen spørger, hvornår han kan få mere af den anden halvdel.",
   help:[["Biblioteket skal først lære, hvordan plasma spalter methan.","library","pyro"],["I mellemtiden biogasanlæg, i de syv byer med flest køer og marker.","land","k10"],["De kan det! Nu methanplasma ved siden af biogassen.","plasma","k27","pyro"],["Og tre anlæg til e-brændstof. De forener brinten med den CO₂, som biogassen bringer med sig.","ptx","k13"]],
   why:["Brint fra methanplasma kræver mindre end halvdelen af den strøm, som en elektrolysør har brug for i 2020'erne, og kulstoffet forbliver fast. Men så længe Danmark stadig brænder købt gas, sparer den samme biogas lige så meget CO₂ i en kedel. Plasmaet betaler sig, når strømmen er ren, og ingen længere brænder gas.",[["US National Energy Technology Laboratory, oktober 2026","https://netl.doe.gov/projects/files/H2ProductionviaPlasmaPyrolysisofNaturalGas_102326.pdf"],["Diab m.fl. 2022","https://doi.org/10.1016/j.ijhydene.2022.05.299"]]]},
  {id:"ghent",e:{id:"ghent",y:2024,a:7,t:"I Gent bliver CO₂ til CO",x:"Den 1. juli 2024 tilsluttes et rør på stålværket i Gent i Belgien: CO₂, der blev fanget fra dets gasser, går ind i et plasma og bliver til CO. Det er den første afprøvning af denne teknologi i industrien.",s:[["Mitsubishi Heavy Industries, juli 2024","https://www.mhi.com/news/240708.html"]]},
   from:18,years:13,y:[9,11],home:7,who:"engineer",t:"CO₂, en gang til",aim:"5 TWh brændstof om året af CO, som plasma laver",s:"Brændstof fra CO",now:L=>co(L).coFuel,goal:5,u:"TWh",hard:true,shelf:"plasma",
   says:"I et plasma falder CO₂ fra hinanden til CO og ilt. Og med CO har et brændstofanlæg brug for en tredjedel mindre brint. Jeg vil se det her ved fjorden: vind ind, røg ind, brændstof ud. Det er en lang kæde, og hvert led tæller.",
   glad:"Kaptajnen spurgte, hvad brændstoffet var før. Røg, sagde jeg, og vind. Han så længe på mig, og så fyldte han sin tank.",
   help:[["Strøm først: vindmøller på havet, på fem kyster.","power","k8"],["Så røgen: anlæg ved skorstenene, der fanger CO₂.","ptx","k15"],["Biblioteket skal lære, hvordan plasma spalter CO₂.","library","split"],["De kan det! Nu plasma, der spalter CO₂, i seks byer.","plasma","k28","split"],["Og enden af kæden: elektrolysører til brinten og anlæg til e-brændstof.","ptx","k13"]],
   why:["Det virker, men det er ikke den billigste vej. I 2030'erne ender en tredjedel af strømmen i CO'en. Plasmaet ville ikke kræve mere strøm end en elektrolysør, hvis det var tre fjerdedele. I 1980'erne blev der rapporteret op til 90%, men ingen kunne gentage det.",[["Detz og van der Zwaan 2022","https://doi.org/10.1016/j.jechem.2022.04.014"],["Shen m.fl. 2026","https://arxiv.org/abs/2608.13214"]]]}];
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
export const RANKS=[[0,"Lærling"],[3,"Møllearbejder"],[9,"Lokomotivfører"],[17,"Bygmester"],[27,"Chefingeniør"],[41,"Vindens kaptajn"],[60,"Klimaets vogter"]],rank=n=>RANKS.filter(r=>n>=r[0]).at(-1)[1];
/* made by a program from /assets/js/game/missions.js, sha256 677e723601ec6c27 */
