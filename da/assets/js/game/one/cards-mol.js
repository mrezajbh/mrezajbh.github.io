// One Denmark, level 2: the words of works, goods, crowns, tender, lab book, rules, tips and rivals. The words of the contests stand in race-words.js, the claims in claim-data.js.
// story and src: true history or true chemistry, with the page that was opened for it. note: where the game differs from the real world. What a works does in the game is a rule; the numbers in RULES2 stand in mol.js (RULE2, NUM), race.js and rules.js.
export const LEVELS={
  1:{name:"Lys",years:"1850 til 2050",line:"Strøm til alle husstande."},
  2:{name:"Molekyler",years:"1890 til 2050",line:"Strøm bliver til brød og brændstof."}};
export const KINDS2={
  ar:{name:"Lysbuefabrik",line:"Laver salpeter til markerne af luft. Kræver rigtig meget strøm.",story:"I 1911 brugte lysbuefabrikkerne i Norge 200.⁠000 hestekræfter. Andre steder havde de kun lidt succes: De brugte meget strøm, og deres svage syre var svær at sælge.",src:[["Eyde 1912","https://zenodo.org/records/2296986"],["Fischer 1920","https://zenodo.org/records/1547634"]],note:"Store fabrikker af denne slags stod kun i Norge. I spillet kan du prøve dem i Danmark."},
  am:{name:"Ammoniakfabrik",line:"Laver gødning af luft og brint.",story:"Danmark havde en ammoniakfabrik i Grenaa. Den kørte fra 1964 til 1990, men fra 1983 kom ammoniakken fra udlandet.",src:[["Lex, kvælstofgødning","https://lex.dk/kv%C3%A6lstofg%C3%B8dning"]]},
  hy:{name:"Brintlager",line:"Gemmer strøm, der er til overs, som brint til den hårdeste aften.",story:"På blæsende dage lavede forsøgsmøllen i Askov op til 1.⁠000 liter brint i timen. Til sidst foretrak læreren, der drev den, et batteri til én dag.",src:[["Poul la Cour Museet","https://poullacour.dk/en/storing-wind-power"]]},
  me:{name:"Methanolfabrik",line:"Laver brændstof til skibe af CO2 og brint.",story:"I maj 2025 åbnede en fabrik i Kassø. Den kan lave op til 42.⁠000 ton methanol om året med CO2 fra et biogasanlæg.",src:[["European Energy, Kassø","https://europeanenergy.com/kasso/"]]},
  pl:{name:"Plasmafabrik",line:"Spalter CO2 i en elektrisk flamme, der starter og stopper med det samme. Laver brændstof.",story:"I forsøg med mikrobølger er op til halvdelen af energien blevet bevaret i den spaltede gas.",src:[["van de Steeg m.fl. 2021","https://www.differ.nl/sites/default/files/attachments/biblio/2021_4830.pdf"]],note:"En fabrik af denne størrelse er opdigtet til dette spil."}};
export const SOURCE={
  coke:{name:"Koks",line:"Brint fra kul og damp. Det udleder mest CO2."},
  gas:{name:"Naturgas",line:"Brint fra gas og damp. Mindre CO2 end koks.",note:"Indtil 1980 bruger spillet olie i stedet for naturgas til denne brint, med oliens pris og CO2."},
  water:{name:"Vand og strøm",line:"Brint fra vand. Lige så ren som strømmen.",story:"I 1930 fik omkring 30% af verdens ammoniakfabrikker, målt efter størrelse, deres brint fra vand og strøm.",src:[["Rouwenhorst m.fl. 2022","https://mdpi.com/2673-4079/3/2/11"]]}};
export const GOOD={
  bread:{name:"Gødning",line:"Kvælstof til markerne",unit:"tusind ton kvælstof",story:"Planter har brug for kvælstof for at vokse. Omkring halvdelen af alle mennesker lever af mad, der er dyrket med kvælstof fra fabrikker.",src:[["Our World in Data","https://ourworldindata.org/how-many-people-does-synthetic-fertilizer-feed"]]},
  fuel:{name:"Grønt brændstof",line:"Brændstof til skibe og fly",unit:"TWh",story:"Biler kan køre direkte på strøm. For lange flyvninger og fragtskibe er det svært. De har brug for et brændstof, og det kan laves med strøm.",src:[["Danmarks strategi for Power-to-X, 2021","https://www.en.kefm.dk/Media/637788859015138974/PtX%20strategi_ENG3.pdf"]]}};
export const CROWN2={
  energy:{name:"Energi",line:"Flest husstande med lys gennem den hårdeste uge."},
  tech:{name:"Teknologi",line:"De bedste resultater i tidsalderens dyster."},
  goods:{name:"Velstand",line:"Mest gødning og brændstof lavet til Danmark i denne tidsalder."}};
export const STATE={runs:"Kører det meste af året.",part:"Kører, når strømmen er billig.",dear:"Står stille: Strømmen er for dyr.",load:"Står stille: Der er for lidt strøm til overs.",price:"Står stille: Varerne er for lidt værd.",rest:"Bliver bygget om i år.",law:"Står stille: Koks er ikke længere tilladt."};
// what a crisis of level 1 does to the goods of level 2 (RULE2.scarce)
export const SIGNS2={
  war1:{strike:"Gødning fra udlandet koster næsten dobbelt så meget.",story:"I 1916 importerede Danmark en tredjedel mindre kvælstofgødning end i 1914.",src:[["Danmarks Statistik, oversigt fra 1928","https://dst.dk/Site/Dst/Udgivelser/GetStatMed.aspx?id=20389"]],note:"Hvor meget prisen stiger, er en regel i dette spil."},
  war2:{strike:"Kvælstof kommer stadig fra Norge til den sædvanlige pris.",story:"Under besættelsen fik Danmark omtrent lige så meget kvælstof som før, mest fra Norge. Fosfat kom der næsten intet af.",src:[["Danmarks Statistik, oversigt fra 1952","https://explorer.dst.dk/Site/Dst/Udgivelser/GetStatMed.aspx?id=20725"]],note:"Prisen i disse år er en regel i dette spil."},
  gas:{strike:"Gødning koster halvanden gang så meget, fordi det meste af den laves af gas.",story:"Næsten al ammoniak i dag laves med brint fra fossile brændsler, for det meste naturgas.",src:[["Energistyrelsen, katalog over vedvarende brændstoffer","https://ens.dk/media/7823/download"]],note:"Hvor meget prisen stiger, er en regel i dette spil."}};
export const TENDER={title:"Støtte til grønt brændstof",ask:"Hvor meget støtte beder du om for hver MWh brændstof?",line:"Det selskab, der beder om mindst, får støtten i ti år.",hint:"Beder du om for meget, vinder et andet selskab. Beder du om for lidt, kan din fabrik komme til at stå stille.",none:"Deltag ikke",story:"I 2023 holdt den danske stat sådan et udbud for brint: 1,32 milliarder kroner over ti år. De fem vindere bad om 40 til 67,50 kroner for hver GJ.",src:[["Energistyrelsen, 20. november 2023","https://ens.dk/presse/energistyrelsen-traeffer-ny-afgoerelse-i-ptx-udbuddet-plug-power-er-ikke-laengere-blandt"],["Energistyrelsens faktaark","https://ens.dk/media/1824/download"]],note:"De fire selskabers bud er en regel i dette spil."};
export const REACTION={water:"Brint fra vand",arc:"Gødning af luft",ammonia:"Ammoniak",gas:"Brint fra naturgas",cell:"El fra brint",methanol:"Methanol af CO2",plasma:"Spaltning af CO2 med el"};
// the six ideas of the lab book; tags: the claims and bets that belong to an idea; more: one example from the contests
export const IDEAS=[
  {id:"atoms",tags:["atoms","electrons"],name:"Atomer forsvinder aldrig",line:"En reaktion sætter dem kun sammen på en ny måde.",more:"Tæl hver slags atom på begge sider. Er tallene ens, kan ligningen være rigtig."},
  {id:"fast",tags:["speed","balance"],name:"Hurtigt er ikke langt",line:"Varme og en katalysator gør reaktionen hurtig. Ligevægten bestemmer, hvor langt den kan nå.",more:"Ved ammoniak giver mere varme en hurtigere reaktion, men mindre ammoniak til sidst."},
  {id:"count",tags:["count"],name:"Tæl molekylerne",line:"Trykket skubber mod siden med færre gasmolekyler.",more:"Ammoniak: Fire bliver til to, så tryk hjælper. Naturgas og damp: To bliver til fire, så tryk skader."},
  {id:"heat",tags:["heat"],name:"Optager eller afgiver varme",line:"Varme skubber mod den side, der optager varme.",more:"Når ammoniak dannes, afgives der varme, så mere varme skiller den ad igen. Naturgas og damp optager varme, så mere varme hjælper."},
  {id:"cool",tags:["cool"],name:"Køl hurtigt for at beholde det",line:"Det, der dannes i en flamme, falder fra hinanden igen, hvis det ikke køler hurtigt af.",more:"Det gjaldt for flammen i 1905, og det gælder igen for plasmaet i 2035."},
  {id:"loss",tags:["carrier","loss","power"],name:"Brint bærer energi, og noget går tabt",line:"Den skal først laves, og kun en del af energien kommer tilbage.",more:"Brint er en energibærer, ikke en energikilde. Den flytter energi til en anden dag eller et andet sted."}];
export const IDEA2={seen:"Set: Dysten har fundet sted.",used:"Brugt: Du har bedømt den rigtigt én gang.",kept:"Husket: Du bedømte den rigtigt igen senere.",wrong:"Se igen: Din sidste bedømmelse var forkert.",new:"Den venter på sin dyst."};
export const WHY2={know:"Dysten har ikke fundet sted endnu.",law:"En lov tillader det ikke.",same:"Sådan kører den allerede.",busy:"Den bliver bygget om i år."};
export const TEACH2=[
  "Den første dyst kommer om et år. Start uret.",
  "Husstandene skal have strøm først. Tryk på dit område, og byg.",
  "Fabrikker bruger den strøm, der er til overs fra husstandene.",
  "En fabrik sælger sine varer til hele Danmark.",
  "Tre kongekroner: energi, teknologi, velstand."];
export const TIPS2=[
  "Når et forsøg er slut, så spørg, hvad der holdt reaktionen tilbage. Svaret viser vejen.",
  "Tæl molekylerne før det første forsøg. Tryk hjælper den side, der har færrest.",
  "Hvor beholderen kan gå i stykker, er det bedste sted ofte tæt på. Er det risikoen værd?",
  "Se, hvor de andre har prøvet. Et brag fortæller dig, hvor beholderen går i stykker.",
  "Det, du lærte med ammoniak, hjælper dig igen med methanol.",
  "Flammen fra 1905 kommer tilbage i 2035. Det, der hjalp dig dengang, hjælper igen.",
  "En fabrik, der står stille, tjener ingenting. Se først, hvor meget strøm du har til overs.",
  "Lysbuefabrikker, plasmafabrikker og brintlagre kan stoppe når som helst.",
  "Koks er billigt i starten, men CO2 fra koks tæller på den konto, som alle fire deler.",
  "Du kan skifte brintkilde på en ammoniakfabrik. Så står den stille i ét år.",
  "Brændstof til skibe og fly tæller dobbelt til kongekronen Velstand.",
  "Et godt resultat er dit for altid, også når et andet selskab har patentet."];
// what the rivals say in level 2. race: before a contest, won: they win a patent, burst: their vessel broke, goods: they lead in prosperity, licence: they pay you a licence, refit: they change the hydrogen of a works
export const SAY2={
engineer:{race:["Samme beholder, samme chance. Jeg måler bedre.","Jeg har talt atomerne to gange.","Fire forsøg er nok, hvis hvert af dem stiller et spørgsmål."],
won:["Patentet er mit. Det siger tallene.","Præcise forsøg vinder. Jeg skrev hvert eneste ned.","Min opskrift holder. Du må gerne betale for den."],
burst:["Den gik i stykker. Nu ved jeg præcis hvor.","Beholderen havde sin grænse. Jeg gik én streg for langt.","Et højt svar er også et svar."],
goods:["Mine fabrikker kører, og markerne er grønne.","Strøm går ind, brød kommer ud. Godt arbejde.","Nu måler jeg min succes i ton."],
licence:["Din opskrift er bedre end min. Denne gang.","Jeg bruger din opskrift. Tallene giver mig ikke noget valg.","En rimelig betaling for præcist arbejde."],
refit:["Ny brint, samme fabrik. Ét år er nok.","Jeg skifter den forreste del af min fabrik. Resten er i orden.","Jeg har regnet det igennem. Nu bygger jeg om."]},
treasurer:{race:["Hvert forsøg koster penge. Jeg skal nok få noget ud af dem.","Jeg håber, din beholder klarer sig. Nye er ikke billige.","Skal vi begynde? Tid er penge."],
won:["Et patent. Endelig et stykke papir, der tjener penge.","Regningen for licensen følger.","Jeg vandt. Jeg havde ellers planlagt at tabe lidt."],
burst:["Det var et dyrt brag.","Den beholder afskriver jeg.","Beholderen er væk. Læren bliver stående i bøgerne."],
goods:["Markerne betaler til tiden. Jeg kan godt lide landmænd.","Mine varer er billigst, så de bliver solgt først.","Gødning kan sælges både i gode og i dårlige år."],
licence:["Din licens er betalt. Til tiden, som altid.","Din opskrift koster mig penge. Den sparer mig for flere.","Jeg har betalt. Må jeg bede om en kvittering?"],
refit:["Den her brint er billigere. Det er det hele.","Et års pause, og så mindre regninger.","Jeg sammenlignede tre priser og valgte én."]},
forester:{race:["Lad os se, hvad molekylerne kan lide.","Held og lykke til os alle fire.","Jeg begynder langsomt og holder øje med gassen."],
won:["Naturen viste mig vejen. Jeg fulgte bare efter.","Tak. Jeg skal nok bruge opskriften med omtanke.","Jeg var tålmodig, og reaktionen var venlig."],
burst:["Jeg havde travlt. Det havde beholderen ikke.","Ingen kom til skade. Jeg skal nok gå mere forsigtigt frem.","Naturen sagde nej, og det ret højt."],
goods:["Markerne er gyldne. Det gør mig glad.","Høsten er god i år.","Brød til landet og arbejde til vinden."],
licence:["Din opskrift hjælper min fabrik. Tak.","Jeg betaler gerne for godt arbejde.","Det, du har lært, hjælper nu også mine marker."],
refit:["Min fabrik hviler i et år og begynder så igen.","En ny kilde. Min fabrik vågner igen.","Jeg giver min fabrik en frisk start."]}};
export const RULES2=[
{title:"Målet",text:"Fire selskaber konkurrerer i Danmark fra 1890 til 2050. Efter den hårdeste uge i hver tidsalder er der tre kongekroner: energi, teknologi og velstand. En kongekrone er 2 point værd i 1930 og 1970, 3 point i 2010 og 4 point i 2050. I 2050 vinder den, der har flest point. Ingen vinder den samme kongekrone to gange i træk."},
{title:"De tre kongekroner",text:"Energi tæller de husstande, der beholder lyset gennem den hårdeste uge. Teknologi tæller dine resultater i tidsalderens dyster. Før den første af dem ser du resultaterne fra alle tidligere dyster. Velstand tæller den del af Danmarks behov, som dine fabrikker dækker hvert år. Her tæller brændstof til skibe og fly dobbelt. Du skal have mindst 5 af 100 husstande for at vinde en kongekrone. Når ét selskab har mere end 29 af 100 husstande, sætter de computerstyrede rivaler deres priser ned."},
{title:"Dysten",text:"I 1891, 1905, 1913, 1950, 2007, 2012 og 2035 får alle fire selskaber den samme reaktor. Først afstemmer du ligningen, for atomer kan ikke forsvinde. Med få klik vinder du ét forsøg mere. Så kommer der 4 runder. Alle kan se, hvor de andre prøver, men ikke, hvad der kommer ud af det."},
{title:"Hvad et forsøg giver",text:"Dit resultat og det højeste, naturen tillader, er regnet ud på forhånd med modeller af den virkelige reaktion. Held spiller ingen rolle. Kun det punkt, hvor en beholder går i stykker, afgøres ved lodtrækning, et sted ud over den prøvede grænse. En ødelagt beholder giver ingenting og koster 1 tillid og 2% af et års udgifter."},
{title:"Patentet",text:"Det bedste resultat giver patentet i 15 år og 5 tillid. Er resultaterne lige gode, deles patentet af de to selskaber, der nåede dem først. Den, der bruger et andet selskabs bedre opskrift, betaler 6% af salget for den. Når patentet er udløbet, må alle bruge den bedste opskrift. Vinderen i 1891 må også bygge tidlige vindmøller, de andre først fra 1910."},
{title:"Dit resultat er din opskrift",text:"En fabrik er lige så god som sin opskrift. Med et resultat på 90 af 100 point laver den ni tiendedele af det, som det bedste sted ville give med den samme strøm. For fabrikker, der kræver to reaktioner, tæller begge resultater."},
{title:"Gæt og påstande",text:"Før en dyst kan du gætte på, hvad der vil holde reaktionen tilbage. Før nogle afstemninger og auktioner siger en rival noget om kemi eller strøm, og du siger, om det er sandt. For Teknologi tæller en perfekt dyst 100, et patent 35 og et rigtigt svar 5. Bedømmer du en påstand rigtigt, får du også 5 tillid. Bedømmer du den forkert, mister du begge dele."},
{title:"Fabrikker",text:"Hvert område har én plads til kemi. Lysbuefabrikker kan bygges fra 1905 til 1934, ammoniakfabrikker fra 1913, brintlagre fra 2007, methanolfabrikker fra 2012 og plasmafabrikker fra 2035. Ingen fabrik bruger mere end 12% af landets strøm. En fabrik eller et lager kræver, at et af dine kraftværker når ud til området."},
{title:"Strøm til fabrikker",text:"Husstandene kommer først. Fabrikker køber den strøm, der er til overs, time for time, den billigste først, så længe den er billig nok for dem. Ammoniak- og methanolfabrikker betaler også en femtedel af husstandenes faste afgift. Lysbuefabrikker, plasmafabrikker og brintlagre slipper for den, fordi de kan stoppe når som helst."},
{title:"Gødning og brændstof",text:"Danmark køber det, landet har brug for, til verdensmarkedsprisen, og det, der var billigst at lave, bliver solgt først. Resten går til udlandet til den halve pris. Husstande kan lide et selskab, der leverer varer, og de kan bedst lide et, der leverer begge dele. Tilliden til det vokser lidt hvert år. Under første verdenskrig og gaskrisen kan husstandene dobbelt så godt lide den, der laver gødning."},
{title:"Brint til ammoniak",text:"En ammoniakfabrik får sin brint fra koks, fra naturgas efter 1950 eller fra vand og strøm. Du kan skifte senere. Det koster 30% af en ny fabrik og ét års stilstand. Når en lov mod kul er vedtaget, må ingen fabrik bruge koks."},
{title:"Brintlageret",text:"Et lager spalter vand med billig strøm. Det giver strømmen tilbage på den hårdeste aften og i 60 timer af den hårdeste uge. Ikke engang en tredjedel af strømmen kommer tilbage, så det betaler sig kun, når strøm er knap."},
{title:"Støtte til grønt brændstof",text:"I 2023 får ét selskab støtte i ti år for hver MWh brændstof: det, der beder om mindst. Bliver loven i 2030 vedtaget, skal 5% af brændstoffet være grønt i 2030, 12% i 2040 og 25% i 2050. Den del sælges til olieprisen plus bøden."},
{title:"Den hårdeste uge",text:"Ved slutningen af hver tidsalder kommer en uge med den virkelige vind, den virkelige sol og det virkelige forbrug fra en hård uge i 2025. I ét døgn står de største værker stille: ét i 1930, to i 1970, tre i 2010 og fire i 2050. Før ugen kan du leje en reserve på op til 30%. Alle fabrikker holder pause i denne uge. Beholder alle dine husstande lyset, vinder du 6 tillid."},
{title:"Auktioner",text:"I 1920, 2000 og 2040 sælges én plads sammen med det værk, der hører til. Hvert selskab giver ét hemmeligt bud. Det højeste bud vinder og skal betales. Det laveste tilladte bud er omkring en tredjedel af den sædvanlige pris. Værket er klar efter 2 eller 3 år."},
{title:"CO2-kontoen",text:"Alle fire selskaber deler én CO2-konto: 1.⁠200 mio. ton med rolige eller solide rivaler og 1.⁠100 med stærke. Koks og gas i fabrikker tæller med. Grønt brændstof trækker det fra, som olien ville have udledt. Når kontoen er tom, taber alle fire."},
{title:"Hvad der er virkeligt",text:"Reaktionerne, ligevægten, behovet for gødning og brændstof og deres priser kommer fra kilder, som står på spillets side. Methanol står her for alle grønne brændstoffer, men fly har brug for en anden slags. Pladserne, patenterne, licenserne, tilliden, kongekronerne og dysten i 2035 er regler i dette spil."}];
// titles of the rules of level 1 (RULES in cards.js) that hold in level 2 as they stand there
export const ALSO2=["Sådan vælger husstandene","Det tæller for husstandene","Pris","Den hårdeste aften","Pladser","Gamle værker","Hold og ordrer","Penge og gæld","Ledige penge","Hjælp til de små","Ledninger","Tillid","Love","Kriser"];
/* made by a program from /assets/js/game/one/cards-mol.js, sha256 51aea74b7a60bcf3 */
