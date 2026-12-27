/* CAD designs shown in the CAD lab, on their own pages and on project pages.
   Every fact below is copied from the design package in MJ's project folder (README, design notes,
   geometry checks, design-basis PDFs) or from the cited paper. Envelope sizes come from the STEP geometry.
   Models: assets/models/<id>.glb, converted from the original STEP assemblies with their part names and colours.

   Viewer settings per model:
     glass:  regex of part names drawn as transparent glass or quartz
     ghost:  regex of reference bodies drawn as translucent volumes
     screen: regex of mesh or screen proxies drawn semi-transparent
     layers: [label, regex, shownAtStart]  toggles in the viewer
     notes:  [part-name regex, text]  pinned labels in the viewer
     cut:    axis (x, y or z) of the section the viewer opens with, for designs whose inside matters
     lift:   [regex, regex, ...]  parts with a face in the plane of a face of a larger part: drawn a hair in front of it, a later entry
             in front of an earlier one, so that the two do not flicker through each other
*/
const DOI = d => "https://doi.org/" + d;

export const FAMILIES = {
  dbd: ["Dielektrisk barriereudladning", "#b48cff"],
  gad: ["Glidende lysbue", "#ff8a4c"],
  mw:  ["Mikrobølgeplasma", "#ffcf5a"]
};

export const DESIGNS = [
{
  id: "dbd-module-rev2", nick: "DBD-modul med 18 celler", family: "dbd", year: "2026",
  title: "DBD-udladningsmodul med 18 celler, rev. 2",
  kind: "Rekonstruktion af en offentliggjort reaktor",
  short: "Opretstående rekonstruktion med 175 dele af DBD-reaktoren fra Francke, Rudolph og Miessner (2003): 18 dielektriske barrierer, 17 indre elektroder og 36 gasspalter på 2 mm.",
  model: { glb: "../assets/models/dbd-module-rev2.glb", lift: ["spacer"], cut: "y",
    notes: [["^Dielectric barrier 10$", "Dielektrisk barriere · 245 × 370 × 2 mm"], ["^Electrode 09 HV$", "Indre elektrode · 182 × 280 × 1 mm"], ["^Ground endplate 02$", "Ydre jordplade · 7,5 mm (antaget)"]] },
  parts: 175, envelope: [160, 381.25, 245],
  facts: [
    ["Samlet kerne", "140 × 370 × 245 mm (bredde × dybde × højde)"],
    ["Samlede ydermål", "≈ 160 × 381,25 × 245 mm, med stænger og kroge foran"],
    ["Dielektriske plader", "245 × 370 × 2 mm (angivet i artiklen)"],
    ["Indre elektroder", "182 × 280 × 1 mm (angivet i artiklen)"],
    ["Slids mellem barriererne", "5 mm (angivet i artiklen)"],
    ["Gasspalte ved hver elektrodeside", "2 mm (elektrode centreret i 5 mm slidsen)"],
    ["Elektriske celler / gasspalter", "18 / 36 (angivet i artiklen)"],
    ["Nominelt aktivt volumen", "3,66912 L = 18 × 2 × 182 × 280 × 2 mm³ (artiklen angiver 3,67 L)"],
    ["Topologi", "18 barrierer, 17 skiftende indre elektroder, 2 jordede ydre plader (udledt)"],
    ["Ydre jordplader", "7,5 mm hver (antaget, for at lukke den nominelle kerne på 140 mm)"],
    ["PTFE-styr", "OD 5, ID 1,2, længde 280 mm, slids 1,0 mm (antaget)"],
    ["Stænger", "Otte nominelle M6, 160 mm lange (antaget; gevind forenklet)"]
  ],
  notes: [
    "Revision 2 stiller modulet op: pladens mål på 245 mm er lodret, målet på 370 mm går fra front til bagside, og stakken på 140 mm går på tværs foran. Begge samleskinner sidder på forsiden, højspændingsskinnen ved Z = 209,5 mm og jordskinnen ved Z = 35,5 mm.",
    "De modellerede PTFE-slidser er 1,0 mm brede til elektroderne på 1,0 mm, så styrene centrerer elektroderne ved nominel kontakt.",
    "Kontrol efter genimport fandt 175 gyldige lukkede legemer, ingen overlap mellem dele med positivt volumen, 36 gasspalter på to millimeter og 36 frie strømningslinjer i midten. Alle 34 kontakter mellem elektrode og styr og alle 19 kontakter fra elektrode og endeplade til skinne blev kontrolleret ved nominel geometri.",
    "Barrierer og afstandsstykker er af artiklens materiale af glimmer og højtemperatur-silikoneharpiks. De indre elektroder er af rustfrit stål og styrene af PTFE, som kilden angiver. Andre metalkvaliteter og isoleringsmaterialerne er antagelser. Farverne viser materiale og funktion."
  ],
  status: "Detaljeret geometrisk rekonstruktion til gennemsyn og videre design. Det er ikke en produktionstegning, og den er ikke godkendt til højspænding.",
  sources: [["Francke, Rudolph og Miessner (2003). Design and Operating Characteristics of a Simple and Reliable DBD Reactor for Use with Atmospheric Air. Plasma Chemistry and Plasma Processing 23, 47–57. Afsnit 2 og figur 1–2.", DOI("10.1023/A:1022412718224")]],
  details: [
    ["layers", "Trappesnit gennem stakken: barrierer, elektroder, afstandsstykker og styr"],
    ["bus", "Forkanten: højspændingselektroderne hægter på den øvre samleskinne"],
    ["gaps", "Vandret snit gennem stakken: gasspalterne på 2 mm mellem elektroder og barrierer"]
  ],
  renders: [
    ["overview.webp", "Overblik over den reviderede model med snit i stakken", 2400, 1500, "#e7ecef"],
    ["fullmodule.webp", "Det fulde udladningsmodul", 2000, 1800, "#f8faf9"],
    ["section.webp", "Snit gennem stakken: barrierer, afstandsstykker og elektroder", 2000, 1800, "#f8faf9"],
    ["slot_detail.webp", "Mekanisk slids: konstruktionsdetalje", 2000, 1800, "#f8faf9"],
    ["exploded.webp", "Mekanisk slids skilt ad: to barrierer, to afstandsstykker, én elektrode, to PTFE-styr", 2000, 1800, "#f8faf9"],
    ["electrical_cell.webp", "Én elektrisk celle: én barriere mellem elektroder med modsat potentiale", 2000, 1800, "#f8faf9"]
  ],
  project: "multilayer-dbd-module"
},
{
  id: "mrgap-five-node", nick: "MRGAP-plasmatron", family: "gad", year: "2026",
  title: "MRGAP-plasmatron med fem knudepunkter og glidende lysbue",
  kind: "Rekonstruktion af en offentliggjort reaktor, med et foreslået hus",
  short: "Fem parallelle knudepunkter med glidende lysbue, uafhængige katodeterminaler, en fælles jordet anodeplade og et vandkølet kammer efter plasmaet. 181 navngivne legemer.",
  model: { glb: "../assets/models/mrgap-five-node.glb", lift: ["gasket|face seal|retaining collar"], cut: "z",
    layers: [["Skaller for tryk og efterplasma", "shell - proposed|Inlet head|Outlet head|Water jacket", true]],
    notes: [["^Node 01 - Cathode cup", "Katodelegeme Ø18 × 19 mm (offentliggjort)"], ["^Grounded anode plate", "Fælles anodeplade 160 OD × 8,5 mm"], ["^Water jacket", "Vandkappe 140 ID / 146 OD"]] },
  parts: 181, envelope: [490.8, 190, 208],
  facts: [
    ["Knudepunkter", "5 (publiceret); centre i (0,0) og (±26, ±26) mm i Y/Z"],
    ["Katodelegeme", "Ø18 × 19 mm (publiceret); hulrum 14 ID × 15 dybt, lukket ende 4"],
    ["Anodelegeme", "Ø20 × 13 mm (offentliggjort) med et aksialt udløb på Ø9"],
    ["Keramisk adskillelse", "5 mm (offentliggjort), med et tangentielt indløb på Ø3.2 pr. knudepunkt"],
    ["Fælles anodeplade", "160 OD × 8,5 mm, plus PE-flig"],
    ["Gasskaller", "120 ID / 128 OD; trykskal 127,9 mm, skal efter plasmaet 259,2 mm lang"],
    ["Vandkappe", "140 ID / 146 OD, 215 mm lang; to porte 12 OD / 8 ID"],
    ["Ydre gasstudse", "Indløb 14 OD / 10 ID; udløb 18 OD / 14 ID"],
    ["Hele samlingen", "490,8 × 190 × 208 mm, med fødder og studse"],
    ["Kildens driftsområde", "30–80 L/min CO2 i alt, individuelle GAD-1000-forsyninger med negativ DC på omkring 1 kW pr. knudepunkt"]
  ],
  notes: [
    "Gassens tiltænkte vej: fælles indløb → trykkammer → fem tangentielle indløb til knudepunkterne → cirkulation i koppen → aksiale udløb → fælles samler → gasudløb. Den geometriske sammenhæng er kontrolleret; strømningens fordeling og plasmaets stabilitet er ikke valideret.",
    "Hver katode har sit eget ben og sin egen isolerende gennemføring. Anoderne deler den jordede plade, og den ydre PE-flig giver et særskilt sted til udligningsforbindelse.",
    "STEP-filen åbner igen som en samling af gyldige lukkede legemer, og overlap mellem legemer blev kontrolleret parvis. Der er adskilte geometriske kanaler til de fem knudepunkters gastilførsel, det fælles udløb og kølekappen."
  ],
  status: "Mekanisk designstudie: knudepunkternes offentliggjorte mål med mål for huset, der er valgt uafhængigt. Kræver ingeniørmæssig gennemgang før fremstilling.",
  sources: [["O’Modhrain, Trenchev, Gorbanev og Bogaerts (2024). Upscaling Plasma-Based CO2 Conversion: Case Study of a Multi-Reactor Gliding Arc Plasmatron. ACS Engineering Au 4, 333–344. Afsnit 4 og figur 1 giver knudepunkternes mål.", DOI("10.1021/acsengineeringau.3c00067")]],
  details: [
    ["node", "Ét knudepunkt skåret langs aksen: katodekop, keramisk afstandsstykke og anodelegeme"],
    ["five", "De fem knudepunkter på deres fælles plade, med skal, indløbshoved og flangebolte skjult"],
    ["jacket", "Udløbssiden skåret op: vandkappens kanal rundt om gaskammeret"]
  ],
  renders: [["cutaway.webp", "Rekonstrueret samling: halvsnit på langs, ét knudepunkt og opstillingen med fem knudepunkter", 2000, 1400]]
},
{
  id: "planar-rev-b", nick: "Plan glidende lysbue, rev. B", family: "gad", year: "2026",
  title: "Plan reaktor med glidende lysbue til 1 L/min, rev. B",
  kind: "Eget design omkring en rekonstrueret elektrodeprofil",
  short: "Kompakt forskningssamling med almindelige divergerende elektroder og nyt design af indeslutning, tilførsel, køling af efterglød og feltets integration. 87 dele, 11,24 mL samlet procesgasvolumen.",
  model: { glb: "../assets/models/planar-rev-b.glb", lift: ["^E[12] |gasket|^J[12] .*conductor|rear washer|^Tie 06 nut"], glass: "^W0[12] ",
    layers: [["Befæstelser", "^(Tie|Quench flange|Stand|Magnet carrier|J[12] (HV|RETURN) bridge) ", true]],
    notes: [["^E1 HV electrode", "Divergerende elektrode på 80 mm · mindste spalte 3,5 mm"], ["^Q01 ", "Bratkølingskerne · tre boringer på 2 mm, 30 mm lange"], ["^W01 ", "Kvartsvindue i fuld bredde"]] },
  parts: 87, envelope: [170, 100, 283],
  facts: [
    ["Dele", "87"],
    ["Samlet", "170 × 100 × 283 mm"],
    ["Samlet procesgasvolumen", "11,24 mL, heraf 8,72 mL i kassetten og 0,⁠785 mL i bratkølingskernen (geometriske hulrum)"],
    ["Elektroder", "Profil på 80 mm, blade 80 × 35 mm × kanaldybden"],
    ["Mindste spalte / kanaldybde", "3,5 mm / 3 mm (bevaret fra den tidligere model)"],
    ["Tilførsel", "6 × 1 mm indbygget indløbsovergang til en tilgangsspalte på 3 × 3 mm; indbygget udløb mindst 8 × 1 mm"],
    ["Bratkølingskerne", "Tre parallelle boringer på 2 mm, 30 mm lange, fordelere med 8 mm indvendig diameter, særskilt kølekappe"],
    ["Mulighed for magneter", "Aftagelig holder uden for bagvinduet; plads til magneter på 50 × 10 × 1,5 mm"],
    ["Hastighed for kold gas ved 1 L/min", "Tilgangsspalte 1,85 m/s · hals 1,59 m/s · bratkølingsboringer 1,77 m/s (skøn fra kontinuitet)"]
  ],
  notes: [
    "Elektrodeprofilen på 80 mm, den mindste spalte på 3,5 mm og kanalen på 3 mm er bevaret fra den tidligere model, hvis profil blev rekonstrueret efter Ivanov m.fl. (2023). De nye mål for indeslutning, samler, bratkøling og ophæng er foreslåede ingeniørvalg.",
    "Kvartsflader i fuld bredde og en lukket keramisk ramme dækker hele bladhøjden på 80 mm. Vejen nedstrøms erstatter en samler på 150 mm-ID × 122 mm (omkring 2,16 L) med en procesvej på 11,24 mL.",
    "Geometrisk kontrol: 87 gyldige lukkede legemer, intet overlap med positivt volumen og en vellykket tur frem og tilbage gennem STEP. Uafhængige test af lukkede hulrum fandt adskilte områder for gas, kølemiddel og omgivelser, ingen modelleret omvej uden om spalten eller halsen, og alle tre bratkølingsboringer forbundet."
  ],
  status: "Mekanisk forskningssamling. Gevinster i omsætning og effektivitet er ikke målt; kontrol af geometrien kan ikke alene validere udladningen eller omsætningen.",
  calc: "planar",
  sources: [
    ["Ivanov m.fl. (2023). Journal of CO2 Utilization 67, 102300. Kilde til elektrodeprofilen.", DOI("10.1016/j.jcou.2022.102300")],
    ["Lazarova m.fl. (2024). Plasma 7, 877–890. Kanaldybde: af 1–4 mm gav 3 mm den bedste samlede balance.", DOI("10.3390/plasma7040048")],
    ["Vertongen, Tsonev og Bogaerts (2025). Chemical Engineering Journal 505, 159487. Køling af eftergløden.", DOI("10.1016/j.cej.2025.159487")],
    ["Liu m.fl. (2026). Plasma Processes and Polymers 23, e70203. Magnetfeltets retning.", DOI("10.1002/ppap.70203")]
  ],
  details: [
    ["channel", "De to elektroder og spalten mellem dem, bag det forreste kvartsvindue"],
    ["outlet", "Udløbet skåret op: bratkølingskerne, vandkappe og prøvestuds"],
    ["rear", "Bagsiden med den aftagelige holder til magneterne"]
  ],
  renders: [["cutaway-flow.webp", "Snit i gassens vej, samlingen og bratkølingskernen med tre boringer", 2400, 1450]]
},
{
  id: "planar-1lmin", nick: "Plan CO2-reaktor", family: "gad", year: "2026",
  title: "Plan CO2-reaktor til 1 L/min, første layout",
  kind: "Mekanisk designstudie efter en offentliggjort reaktor",
  short: "Udladningshoved med flade elektroder og sider af kvarts efter Ivanov m.fl. (2023), placeret i et opsamlingskammer af glas med gennemføringer til køling og en afgangsstuds. 111 legemer.",
  model: { glb: "../assets/models/planar-1lmin.glb", lift: ["washer|gasket|face seal|lug nut|jam nut"], glass: "^Glass collection chamber|quartz window",
    layers: [["Glaskammer", "^Glass collection chamber", true]],
    notes: [["^E1 - left blade", "Blade 80 × 35 × 3 mm · mindste spalte 3,5 mm"], ["^Glass collection chamber", "Opsamlingskammer 160 OD × 150 ID × 122"]] },
  parts: 111, envelope: [198, 198, 286],
  facts: [
    ["Elektroder", "To divergerende blade på 80 × 35 × 3 mm hver; de spidse profiler følger kildens Fig. 2(a)"],
    ["Mindste spalte", "3,5 mm"],
    ["Gaskanal", "3 mm, mellem to kvartsplader på omkring 2 mm tykkelse"],
    ["Gasindløb", "Afrundet åbning på 6 × 3 mm under halsen"],
    ["Opsamlingskammer", "Glas, 160 OD × 150 ID × 122 mm (omkring 2,16 L brutto)"],
    ["CAD-modellens ydermål", "198 × 198 × 286 mm"]
  ],
  notes: [
    "Kildestudiet (Sofia University og University of Antwerp) brugte en enhed med flade elektroder og sider af kvarts med to magneter på 50 × 10 × 1,5 mm. Elektrodernes konturer og magneternes og vinduets placering i denne model er rekonstrueret efter Fig. 2.",
    "Rev. B beholdt senere profilen på 80 mm, spalten på 3,5 mm og kanalen på 3 mm og erstattede den store samler med en procesvej på 11,24 mL."
  ],
  status: "Mekanisk designstudie. Ikke afprøvet med strøm eller gas.",
  sources: [["Ivanov m.fl. (2023). Journal of CO2 Utilization 67, 102300. Afsnit 2.1 og Fig. 2.", DOI("10.1016/j.jcou.2022.102300")]],
  details: [
    ["blades", "Inde i kammeret: elektrodebladene bag kvartsvinduet, med glas og forreste køling skjult"],
    ["under", "Undersiden: gasindløb og de to elektriske gennemføringer"],
    ["nozzle", "Skåret på midten: dysens spalte leder gassen ind i mellemrummet mellem bladene"]
  ],
  renders: [["connections.webp", "Kammer, køling, gastilslutninger og elektrodernes terminaler", 1640, 1080], ["planar-head.webp", "Plant hoved til lav strøm: åben kanal og samlet hoved", 1862, 1184]]
},
{
  id: "reverse-vortex-gap", nick: "Hoved med omvendt hvirvel", family: "gad", year: "2026",
  title: "Hoved til glidende lysbue med omvendt hvirvel",
  kind: "Rekonstruktion af en offentliggjort reaktor",
  short: "Enkelt plasmatronhoved med omvendt hvirvel til rent CO2 efter Antwerpen-studiet fra 2017: lukket katodekop, seks tangentielle stråler, 3 mm elektrodespalte og et udløb på 7,08 mm.",
  model: { glb: "../assets/models/reverse-vortex-gap.glb", cut: "z",
    notes: [["^Cathode cup$", "Katodehulrum Ø17.50 × 20,30 mm"], ["^Outlet anode$", "Udløbsboring Ø7.08 × 16,30 mm"], ["^Swirl insert$", "6 × Ø1.60 mm tangentielle stråler"]] },
  parts: 4, envelope: [55, 48, 43.1],
  facts: [
    ["Katodehulrum", "Ø17.50 × 20.30 mm"],
    ["Udløbsboring", "Ø7.08 × 16.30 mm"],
    ["Elektrodespalte", "3,00 mm nominelt"],
    ["Tangentielle stråler", "6 × Ø1.60 mm"],
    ["Dele", "Katodekop, hvirvelindsats, udløbsanode, tilgangskrave"],
    ["Kildens strømområde", "10–22 Ln/min"],
    ["Kildens reference", "8,6% omsætning i ét gennemløb ved 30% plasmaenergieffektivitet med udløbet på 7,08 mm, under én betingelse"]
  ],
  notes: [
    "Gassen går ind i de seks sidekanaler med samme hvirvelretning, løber langs væggen mod den lukkede ende og vender så tilbage gennem kernen til det mindre udløb.",
    "Ved en fast gastilstand og et fast samlet indløbsareal giver 1 L/min omkring en tiendedel af middelhastigheden ved 10 L/min."
  ],
  status: "De aktive mål kommer fra en bestemt forsøgsserie. Ydre diametre, holderens detaljer og tilslutninger kræver tegninger til fremstilling; tænding, hvirveldannelse, trykfald, pakningernes temperatur og omsætning mangler stadig at blive afprøvet.",
  calc: "vortex",
  sources: [["Ramakers, Trenchev, Heijkers, Wang og Bogaerts (2017). Gliding Arc Plasmatron: Providing an Alternative Method for Carbon Dioxide Conversion. ChemSusChem 10, 2642–2652. Støttet af mål fra gruppens tilhørende modelartikel og afhandling.", DOI("10.1002/cssc.201700589")]],
  details: [
    ["swirl", "Hvirvelindsatsen skåret i halv højde: seks tangentielle boringer, 1,60 mm brede"],
    ["gap", "Skåret langs aksen: katodekop, hvirvelindsats og udløbsanode"],
    ["under", "Det lukkede hoved, set fra udløbssiden"]
  ],
  renders: [["sections.webp", "Aksialt snit og tværsnit ved indløbet", 1600, 960]]
},
{
  id: "three-pass-mw", nick: "Mikrobølgereaktor med tre passager", family: "mw", year: "2026",
  title: "Katalytisk mikrobølgereaktor med tre passager, rev. 2,0",
  kind: "Eget konceptdesign",
  short: "Slynget gasvej: op gennem et kvartsrør med mikrobølgeplasma, ned gennem et tætnet ringformet katalysatorleje og op gennem en ydre ringspalte, der køles af en kappe. 42 navngivne produkter i en AP242 STEP.",
  model: { glb: "../assets/models/three-pass-mw.glb", lift: ["^(18|21|32|34)_", "^31_"], cut: "z",
    glass: "QUARTZ_PLASMA_RISER|SAPPHIRE_WINDOW", ghost: "^R0\\d_",
    layers: [["Strømningsområder R01–R08", "^R0\\d_", false], ["Trykskal og kappe", "^(01_PRESSURE_SHELL|20_EXTERNAL_COOLING_JACKET|21_COOLING|22_COOLING)", true], ["Katalysatorpiller", "PELLETS", true]],
    notes: [["^08_QUARTZ", "Kvartsrør OD 76 / ID 68 mm · passage 1 op"], ["^13_LOWER_CATALYST", "Holdeplade · 72 × Ø7.5 mm huller"], ["^16_WR340", "WR-340 · 86.36 × 43.18 mm"], ["^01_PRESSURE_SHELL", "Skal OD 180 / ID 168 · 420 høj"]] },
  parts: 42, envelope: [418, 253, 590],
  facts: [
    ["Trykskal", "OD 180 / ID 168 mm, 420 mm lige højde"],
    ["Kvartsrør om den varme kerne", "OD 76 / ID 68 mm"],
    ["Katalysatorleje", "Effektive radier 40–63 mm; 23 mm radial tykkelse, 196 mm høj"],
    ["Ringspalten i tredje passage", "16 mm radial spalte"],
    ["Ydre kølekappe", "OD 216 mm"],
    ["Hovedflanger", "OD 220 × 12 mm"],
    ["Tilslutning af mikrobølger", "WR-340 nominelt, 86,36 × 43,18 mm"],
    ["Holdeplader til katalysatoren", "72 × Ø7.5 mm huller hver; designets hulrumsandel 0,42"],
    ["Indre voluminer", "Kerne 1,⁠271 L · katalysator 1,⁠459 L brutto (0,⁠613 L hulrum ved ε = 0,42) · tredje passage 1,⁠948 L"],
    ["Samlede ydermål", "418 × 253 × 590 mm"]
  ],
  notes: [
    "Føden går ind i den nederste studs og stiger op gennem kvartsrøret med mikrobølger og plasma og 68 mm indvendig diameter. Ved det tætnede indre dæksel vender den varme gas 180° og strømmer ned gennem den tætnede ringformede katalysatorpatron. Under den nederste holdeplade vender den udad og stiger op gennem den ydre procesringspalte, hvor en særskilt kølekappe fjerner varme, før produktet forlader reaktoren gennem den øverste studs.",
    "To massive radiale muffer lukker katalysatorens indre og ydre kantspalter, så gassen i anden passage går gennem lejet og ikke uden om det. Fire skiftevis vendte halvringe leder kølemidlet fra det lave indløb til det høje udløb.",
    "Tilføjede detaljer: WR-340-bølgeleder og flange, mikrobølgevindue af aluminiumoxid og klemramme, OES-kigvindue af safir, tre lukkede aksiale termolommer med kompressionsforskruninger, flangede kølestudse, konisk strømningsleder til den nederste vending, stativ med tre punkter og repræsentative ringpiller. Legemerne R01–R08 er analysevoluminer; slå “Strømningsområder” til for at se dem."
  ],
  status: "Detaljeret konceptmodel, ikke en trykbeholder klar til fremstilling. Strømningskontrollen bekræfter en sammenhængende vej med tre passager og nominelle arealer ved vendinger og fordelere; den beregner ikke trykfald, temperatur, opholdstid, reaktion, elektromagnetisk felt eller kølebehov.",
  flow: [
    ["Indløbsstuds i bunden", 314, 11.56], ["Passage 1: varm kerne med 68 mm indvendig diameter", 3632, 1.00], ["Øvre vending", 6195, 0.59],
    ["Hver hulplade", 3181, 1.14], ["Katalysatorens effektive hulrum (ε = 0,42)", 3126, 1.16], ["Nedre vending", 6635, 0.55],
    ["Passage 3: kølet ydre ringspalte", 7640, 0.48], ["Produktudløb i toppen", 616, 5.90]
  ],
  sources: [],
  details: [
    ["bed", "Katalysatorlejet mellem dets hulplader og gassens vending over det"],
    ["plasma", "Plasmazonen i kvartsrøret, i bølgelederens højde"],
    ["closed", "Den lukkede reaktor, set fra bølgelederens side"]
  ],
  renders: [["exterior.webp", "Ydersiden: trykdele, kølekreds og WR-340-tilslutning", 3200, 2400], ["cutaway.webp", "Halvsnit med strømningsvoluminerne R01–R08", 3200, 2400], ["cutaway-flow.webp", "Længdesnit af den kontrollerede strømningsvej", 3200, 2400], ["flow-section.webp", "Strømningskontrol med arealbalancen", 3279, 2274, "#f4f8f9"]],
  project: null
},
{
  id: "mw-co2-plasma", nick: "Mikrobølgeplasmabrænder til CO2", family: "mw", year: "2026",
  title: "Mikrobølgeplasmabrænder på 2,45 GHz til CO2 med O2-membran",
  kind: "Genopbygning af en offentliggjort brænder efter kilderne",
  short: "Parametrisk genopbygning efter den MUEGGE/Stuttgart-baserede brænder på 2,45 GHz, som blev brugt i CO2-arbejdet på Max Planck IPP: WR340-kæde, resonator på 43 mm, hoved med omvendt hvirvel, dyse på Ø5 mm og et iltpermeationsmodul med 21 LCCF-fibre.",
  model: { glb: "../assets/models/mw-co2-plasma.glb", lift: ["circulator|coupler|tuner|penetration collar|feedthrough panel|sample pump|Four-post|microwave supports|extraction spigot|hinges|cross flanges|seal jackets|tangential feeds", "flanged interconnect|enclosure frame|Post-membrane gas tube"],
    glass: "^Quartz discharge tube", screen: "Stedfortræder for RF-skærm",
    layers: [["Sikkerhedsindkapsling", "enclosure frame|RF floor|panel|RF-screen|penetration collar|collars|service door|hinges|handle|RF overlap|interlock|extraction spigot|Vent 360|honeycomb", false]],
    notes: [["^Quartz discharge tube", "Kvartsrør OD 30 / ID 26 mm"], ["^Cylindrical resonator", "43 mm hulrum · 3 optiske slidser"], ["^Default Cu nozzle", "Dyse Ø5 × 8 mm"], ["^21 LCCF", "21 LCCF-fibre · OD 1,20 / ID 0,88"], ["^2.45 GHz", "Generator på 2,45 GHz"]] },
  parts: 57, envelope: [1120, 610, 715],
  facts: [
    ["Mikrobølgefrekvens", "2,45 GHz (dokumenteret)"],
    ["Bølgeleder", "WR340, 86,36 × 43,18 mm indvendigt"],
    ["Cylindrisk hulrum", "43 mm højt med 3 optiske slidser på 5,5 × 43 mm (dokumenteret)"],
    ["Kvartsrør", "OD 30 / ID 26 mm (dokumenteret)"],
    ["Tændspids", "Ø15 × 12 mm cylinder + 8 mm kegle, justerbar i aksens retning (dokumenteret)"],
    ["Hvirvelstråler", "4 × Ø4.0–4,3 mm ID (dokumenteret); mulighed for lav strømning 4 × Ø1.5 mm"],
    ["Forskningsdyse", "Ø5 mm hals, 8 mm lang (dokumenteret)"],
    ["LCCF-membran", "21 fibre, OD 1,20 / ID 0,88 mm, ≈210 mm lange, 5 rækker (dokumenteret)"],
    ["Indkapsling", "385 × 440 × 678 mm udvendigt (antaget)"],
    ["Model", "57 navngivne fysiske objekter; CAD-ydermål 1120 × 610 × 715 mm"]
  ],
  notes: [
    "Proceskæde: CO2 → massestrømsregulering → tangentielt hoved med omvendt hvirvel → plasmazone i kvarts → aftagelig dyse på Ø5 mm → varmt LCCF-membranmodul → vandkøler → kold prøvetagning → filter og strømningsregulering → analysatorer → modtryksregulering → lukket procesafgang. Mikrobølgekæde: generator → cirkulator og vandlast → effektkobler → 3-stub-tuner → WR340 → cylindrisk hulrum med justerbar tænder.",
    "Membrandelen er iltpermeation, ikke adsorption. Det viste modul med 21 fibre fjernede kun omkring 4,8% af den tilgængelige ilt under den bedste rapporterede betingelse, så det vises ikke som en fuldstændig løsning til at fjerne O2.",
    "Validering: alle 57 BREP-former i FreeCAD er gyldige; gasvejens volumen og Ar/O2-permeatets vej er hver ét sammenhængende legeme; lågens bevægelse skærer ingen af de otte kontrollerede proces- og kølesystemer i modellen. Slå “Sikkerhedsindkapsling” til for at se buret om reaktionsområdet; al dets geometri er antaget."
  ],
  status: "Koncept- og koordineringsmodel, ikke et tryk-, ventilations- eller mikrobølgesystem klar til fremstilling. Mål mærket dokumenteret kommer fra primære kilder; resten er CAD-valg, som kræver ingeniørmæssig gennemgang.",
  sources: [
    ["D’Isa, Carbone, Hecimovic and Fantz (2020). Performance analysis of a 2,45 GHz microwave plasma torch for CO2 decomposition in gas swirl configuration. Plasma Sources Science and Technology 29, 105009.", "https://arxiv.org/abs/1912.11414"],
    ["Hecimovic, D’Isa, Carbone and Fantz (2022). Enhancement of CO2 conversion in microwave plasmas using a nozzle in the effluent. Journal of CO2 Utilization 57, 101870.", "https://pure.mpg.de/pubman/item/item_3366335_4/component/file_3367342/Hecimovic_Enhancement.pdf"],
    ["Hecimovic et al. (2023). Fast gas quenching of microwave plasma effluent for enhanced CO2 conversion. Journal of CO2 Utilization 71, 102473.", "https://pure.mpg.de/view/item_3509357"],
    ["Antunes et al. (2023). Proof of Concept for O2 Removal with Multiple LCCF Membranes Accommodated in the Effluent of a CO2 Plasma Torch. ACS Sustainable Chemistry & Engineering 11, 15984–15993.", DOI("10.1021/acssuschemeng.3c04862")],
    ["Kiefer et al. (2024). CO2 dissociation using a lab-scale microwave plasma torch: An experimental study in view of industrial application. Chemical Engineering Journal 481, 148326.", "https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/deliver/index/docId/110559/file/1-s2.0-S1385894723070584-main.pdf"]
  ],
  details: [
    ["core", "Reaktorens kerne: hvirvelhoved, kvartsrør, resonator og membrankryds, med indkapslingens ramme skjult"],
    ["line", "Mikrobølgelinjen, fra højre mod venstre: generator, cirkulator med vandkølet last, tuner med tre stubbe og effektkobler, med side- og bagpaneler skjult"],
    ["gas", "Under membrankrydset: vandkøler og procesudløb og til venstre prøvelinjen med filter, kondensatudskiller, pumpe og gasanalysator. Rammer og bagpaneler er skjult"]
  ],
  renders: [["modules.webp", "Overblik over samlingen, farvet efter modul", 3200, 2200], ["core.webp", "Nærbillede af reaktorens kerne: resonator, hvirvelhoved, dyse og membrankryds", 3200, 2200]]
},
{
  id: "tubular-dbd", nick: "Studse til rørformet DBD", family: "dbd", year: "2026",
  title: "Rørformet DBD-reaktor med slanke gasstudse med gevind",
  kind: "Eget prototypedesign",
  short: "Printede adaptere til ind- og udløb på et 17 mm kvartsrør, med afrundede indvendige gevind i direkte kontakt, der griber om 6,35 mm PFA-gasslange. Indeholder også de tidligere versioner af studsen.",
  model: { glb: "../assets/models/slim-threaded-ports.glb", cut: "z", view: [-0.6, 0.62, 1.15],
    notes: [["^INLET", "Indløb · muffe til kvartsrør 17 OD / 13,5 ID"], ["^PART D", "Udløb · 25 mm muffe til PFA, stigning 1,50 mm"]] },
  versions: [
    ["Slanke studse med gevind, 2026-10-05", "../assets/models/slim-threaded-ports.glb", {}],
    ["Opstilling med indsat rør og studse", "../assets/models/tubular-dbd-ports.glb", { glass: "^Tube |GL14 ", ghost: "REFERENCE" }],
    ["Forstærket gasstuds, 60°", "../assets/models/tubular-reinforced-60deg.glb", {}],
    ["Ét indløb, ens diametre", "../assets/models/tubular-single-inlet.glb", {}],
    ["Plasma master v8, to dele", "../assets/models/tubular-v8-two-parts.glb", {}]
  ],
  parts: 2, envelope: null,
  facts: [
    ["Muffer til kvartsrør", "17 OD / 13,5 ID, med O-ringsriller"],
    ["Gasslange", "Swagelok PFA-T4-047-100: OD 6,35, væg 1,1938, ID 3,9624 mm"],
    ["Muffens indstiksdybde", "25,00 mm"],
    ["Indvendigt gevind", "Egen afrundet højreskrue, stigning 1,50, topradius 0,25 mm"],
    ["Nominelt radialt overlap", "0,⁠075 mm mod en 6,35 mm slange"],
    ["Øvre studs", "OD 11,00 mm; munding Ø7.50 med en fas på 0,50 mm og 45°"],
    ["Strømningsåbning ved slangens stop", "Ø4.00, jævn overgang til 4,80 mm"],
    ["Legemer", "Indløb 27.⁠246 mm³ (145 flader), udløb 30.⁠986 mm³ (97 flader); hver er ét gyldigt lukket legeme"]
  ],
  notes: [
    "Hver del printes som ét legeme, og gasslangen sættes direkte i studsen; der følger ingen særskilt printet hætte eller fitting med. Den afrundede skrue er en ny prototype med direkte kontakt, ikke det tidligere 1/8-27 NPT-gevind.",
    "Projektets præsentation bruger adapterne omkring et kvartsrør til et foreslået vandspaltningsforsøg. I animationen er rørets længde, den indre og ydre elektrode og det aktive udladningsområde illustrative, fordi adapterfilerne ikke fastlægger en komplet elektrisk opstilling.",
    "Versionsvælgeren viser de tidligere versioner af studs og hus fra samme designmappe. Opstillingen med indsat rør nævner et lige NS19/26-rør på 300 mm med GL14 i begge ender; dets hætter, kompressionspakninger og indsatte rør på 6,35 mm er referencedele."
  ],
  status: "Eksperimentelle printede fittings. Tilspændingsmoment, skade på slangen, udtræksmodstand, lækage, krybning og printtolerancer er ikke afprøvet, og der er ikke angivet nogen grænse for tryk, temperatur, levetid eller tæthed. Animationen viser den tiltænkte idé, ikke et optaget forsøg eller et bekræftet brintudbytte.",
  sources: [],
  details: [
    ["thread", "Indløbets gasstuds skåret op: det afrundede indvendige gevind til gasslangen på 6,35 mm"],
    ["outlet", "Udløbet skåret op: muffe til kvartsrøret med O-ringsrille og gasstudsen med gevind"],
    ["ends", "De to adapteres mundinger"]
  ],
  renders: [["slim-ports.webp", "Slanke gasstudse: ind- og udløb med snit af det indvendige gevind", 1800, 1430, "#f4f8f9"], ["assembled.webp", "Præsentationssamling (rørets længde og elektroderne er illustrative)", 3840, 1540, "#0c192a"], ["exploded.webp", "Præsentationssamlingen skilt ad", 3840, 1540], ["cross-section.webp", "Foreslået koaksial udladning, skematisk tværsnit", 2000, 2000]],
  videos: [["../assets/media/tubular-dbd-rotation.mp4", "../assets/media/tubular-dbd-rotation.webp", "Rotation af præsentationssamlingen", 1920, 770], ["../assets/media/tubular-dbd-cutaway_flow.mp4", "../assets/media/tubular-dbd-cutaway_flow.webp", "Tiltænkt vej fra indløb til udløb (skematisk, ikke CFD)", 1920, 770], ["../assets/media/tubular-dbd-plasma_closeup.mp4", "../assets/media/tubular-dbd-plasma_closeup.webp", "Nærbillede af plasmaet (forklarende grafik, ikke en målt udladning)", 1920, 580]]
}
];

export const designById = id => DESIGNS.find(d => d.id === id);
/* made by a program from /assets/js/designs.js, sha256 f8b9e7b1c23fb7d9 */
