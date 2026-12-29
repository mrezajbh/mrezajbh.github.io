import{$D,$P,$Z}from"../../i18n.js";// The texts of the laboratory. Facts have their source in the list below them; each source was opened before it was named here. Everything that is computed comes from physics.js and bench.js.
import * as P from "../../../../../assets/js/game/lab/physics.js";
import {ROUNDS,WEEKBEST,HABER,made} from "./bench.js";
import {MORE} from "./words2.js";
import {listing} from "../join.js";
const f=(x,n=1)=>x.toFixed(n),pc=(x,n=0)=>(100*x).toFixed(n),sub=(a,b)=>`<i>${$D(a)}</i><sub>${$D(b)}</sub>`;
export const WORDS={...MORE,
wheel:{
  name:"Vandhjulet",ask:"Fang så meget effekt fra vandstrømmen, som du kan.",note:"Skriv det ned",
  law:S=>{const l=S.last||{F:0,u:0,P:0,share:0};return[`<i>P</i> = <i>F</i> · <i>u</i> = ${$D(f(l.F))} N × ${$D(f(l.u,2))} m/s = <b>${$D(f(l.P))} W</b>`,`Vandstrømmen har <i>ṁ</i> · <i>g</i> · <i>H</i> = ${$D(f(P.WHEEL.m,2))} kg/s × 9,81 m/s² × ${$D(f(P.WHEEL.H,2))} m = ${$D(f(P.wheel(0,1).all))} W. Du fangede ${$D(pc(l.share))}%.`]},
  why:"Vand, der skubber til et bræt, giver højst halvdelen af sin effekt, når brættet løber halvt så hurtigt som vandet. Vand, der synker langsomt i spandene, kan give det hele. Jean-Charles Borda viste dette i 1770.",
  real:"I 1759 fortalte John Smeaton Royal Society i London, hvad han havde målt med en model af denne størrelse: et hjul på 24 tommer under et fald på 30 tommer. Vand nedefra gav ham omkring 3 af 10 dele af sin effekt, vand ovenfra omkring to tredjedele.",
  mind:"Intet gnider, og intet lækker på din bænk, så du ligger over ham. Hvor tunge hjulene er, er et valg i spillet.",
  src:[["Smeaton 1759, Philosophical Transactions 51, 100","https://doi.org/10.1098/rstl.1759.0019"],["Capecchi 2013, Advances in Historical Studies 2, 131 (Borda og hjulene)","https://www.scirp.net/html/37199.html"]]},
steam:{
  name:"Dampmaskinen",ask:"Møllen har brug for 60 kilowatt. Klar det med så lidt damp, som du kan.",note:"Skriv det ned",
  law:S=>{const l=S.last||S.e;return[`<i>W</i> = ∮ <i>p</i> d<i>V</i> = ${$D(f(l.work,1))} kJ pr. slag, fra ${$D(f(l.heat,0))} kJ varme: <b>${$D(pc(l.share,1))}%</b>`,`Mellem disse to temperaturer kan ingen maskine overhovedet gøre det bedre end 1 − <i>T</i><sub>kold</sub>/<i>T</i><sub>varm</sub> = ${$D(pc(l.carnot))}% (Carnot).`]},
  why:"Damp, der er lukket inde, bliver ved med at skubbe, mens den udvider sig. Med en tidlig ventil, et højt tryk og en kold kondensator bliver mere af dens varme til arbejde, og mindre forsvinder med pustet.",
  real:"Newcomens maskine fra 1712 gjorde omkring 0,5% af varmen i sit kul til arbejde, Watts maskiner 2 til 3%, de bedste dampmaskiner fra det tidlige 20. århundrede op til 25%. Danmarks første dampmaskine blev stillet op på flådens værft i København i 1788 til 1790. I 1801 blev den opgivet.",
  mind:"Ingen friktion, ingen varme tabt i væggene, ingen tab i kedlen: en virkelig maskine blev et godt stykke under. Cylinderens størrelse (40 cm bred, 80 cm slag) er et valg i spillet.",
  src:[["Damp: IAPWS-IF97, formuleringen til industrien","https://pypi.org/project/iapws/"],["Smil, maskiners virkningsgrader fra 1700 til 2000","https://visualizingenergy.org/maximum-efficiencies-of-engines-and-turbines-1700-2000"],["Lex, Dampmaskine","https://lex.dk/dampmaskine"]]},
grid:{
  name:"Halvtreds slag i sekundet",ask:"Hold nålen mellem 49 og 51, mens byen lever sin aften.",go:["Start runde et","Start runde to","Start runde tre"],again:"Én gang til",
  law:()=>[`<span class="la-fr"><u>2<i>H</i></u><u><i>f</i><sub>0</sub></u></span> · <span class="la-fr"><u>d<i>f</i></u><u>d<i>t</i></u></span> = lavet effekt − brugt effekt`,`Hvis en tiendedel af effekten mangler, falder nålen med ${$D(listing(ROUNDS.map(r=>`${$D(f(50*.1/(2*r.H)))} Hz`)))} i det første sekund, i runde et, to og tre.`],
  why:`De roterende maskiner er et lager: de forsyner byen fra deres svingmasse, indtil der kommer mere damp. Termiske kraftværker kan det i 4 til 5 sekunder, vandkraft i 2 til 4. Vind og sol alene har ingen sådan svingmasse, så prognoser og hurtige batterier gør arbejdet.`,
  real:"Den 23. september 2003, kl. 12:37, trak en fejl i en transformerstation i Horred i Sverige elnettet ned. I Østdanmark var omkring 2,4 millioner mennesker uden strøm, nogle af dem i op til syv timer. I Den Europæiske Union faldt maskinernes svingmasse med næsten 20% fra 1996 til 2016.",
  mind:"Én maskine til én by. Dampen følger dit håndtag efter en tredjedel af et sekund, hurtigere end i et virkeligt kraftværk. Hvornår lasten ændrer sig, og hvor meget, er et valg i spillet.",
  src:[["Fernández-Guillamón m.fl. 2019, Renewable and Sustainable Energy Reviews 115, 109369","https://arxiv.org/pdf/2004.02951"],["ENTSO-E 2014, automatisk lastafkobling","https://eepublicdownloads.entsoe.eu/clean-documents/Network%20codes%20documents/NC%20ER/141215_Technical_background_for_LFDD.pdf"],["Elkraft System, rapport om strømafbrydelsen 23. september 2003","https://ens.dk/media/483/download"]]},
rotor:{
  name:"Vindtunnelen",ask:"Find den form og hastighed, der fanger mest af vinden. Du har tolv målinger.",note:"Måling",
  law:S=>{const c=S.last?S.last.c:0,A=.5*1.225*Math.PI/4*284**2*1000/1e6;return[`<i>P</i> = ½ <i>ρ</i> <i>A</i> <i>v</i>³ · ${$D(sub("C","P"))}, og din bedste ${$D(sub("C","P"))} er <b>${$D(f(c,3))}</b>`,`En rotor på 284 m i en vind på 10 m/s: ${$D(f(A))} MW × ${$D(f(c,3))} = ${$D(f(A*c))} MW. Mere end 16/27 = 0,⁠593 er ikke muligt for nogen rotor (Betz).`]},
  why:"En langsom rotor lader vinden slippe igennem, en hurtig står i vejen for den som en mur. Imellem ligger en bakke, og dens top flytter sig med vingernes drejning.",
  real:"Poul la Cour målte dette i Askov fra 1896 til 1900, i to vindtunneler. Han tegnede effekten over hastigheden og vinklen, og billedet blev kaldt muslingediagrammet. Hans ideelle mølle havde fire vinger, med vingespidsen ved 2,4 gange vindens hastighed.",
  mind:"Kortet hører til en rotor fra i dag: den 22 MW referencevindmølle, som Danmarks Tekniske Universitet designede sammen med andre i 2024. Det blev regnet ud med teorien om bladelementer og impuls ud fra dens offentliggjorte vinge.",
  src:[["Zahle m.fl. 2024, IEA 22 MW referencevindmølle","https://doi.org/10.11581/DTU.00000317"],["Gaertner m.fl. 2020, IEA 15 MW referencevindmølle (kontrol af programmet)","https://www.nrel.gov/docs/fy20osti/75698.pdf"],["Poul la Cour Museet, hvordan antallet af vinger faldt","https://www.poullacour.dk/wp-content/uploads/2019/06/The_story_about_reduction_in_the_number_of_blades_v2012.pdf"]]},
cells:{
  name:"Brint fra vinden",ask:"Før ti stakke gennem en virkelig uge med vind, og lav så meget brint, som du kan.",go:["Start ugen"],again:"Ugen igen",
  law:S=>{const e=S.kwh&&S.kg?S.kwh/S.kg:0;return[`energi til et kilogram = ${$D(f(P.KWH_V))} kWh/V · <i>U</i> / <i>η</i><sub>F</sub>${e?` = <b>${$D(f(e))} kWh</b> i din uge`:""}`,`Du lavede ${$D(f((S.kg||0)/1000))} t. Den bedste vej gennem denne uge giver ${$D(f(WEEKBEST.kg/1000))} t. Den blev regnet ud med dynamisk programmering, og den kender hele ugen.`]},
  why:"Med en lille strømstyrke er en celles spænding lav, så et kilogram koster mindre strøm. Men en smule brint kryber altid igennem til iltsiden, og ved lav last er der for lidt ilt til at fortynde den. Ved 2% skal anlægget stoppe.",
  real:"I 1895 lavede Poul la Cour brint i Askov med strømmen fra en vindmølle og tændte skolens lamper med den. I marts 2025 lavede et anlæg i Kassø i Sønderjylland sin første e-methanol, med elektrolysører på 52 MW.",
  mind:"Vinden er den fra Vestdanmark på land, syv dage fra 10. april 2025. En stak her er alkalisk, kører ikke under 20% af sin last og skal bruge halvanden time, når den starter kold. Oversigtsartiklen nævner en til to timer, og fem til ti minutter for den anden almindelige slags, PEM.",
  src:[["Cantisani, Dovits og Jørgensen 2024 (cellens spænding og strøm)","https://arxiv.org/pdf/2311.09882"],["Brauns og Turek 2020, Processes 8, 248 (gassens renhed)","https://www.mdpi.com/2227-9717/8/2/248"],["Sayed-Ahmed m.fl. 2024, Renewable and Sustainable Energy Reviews 189, 113883 (start og mindste last)","https://doi.org/10.1016/j.rser.2023.113883"],["Energinet, Energi Data Service (vind)","https://www.energidataservice.dk/tso-electricity/productionconsumptionsettlement"],["European Energy, Kassø","https://europeanenergy.com/kasso/"],["Videnskab.dk (la Cour)","https://videnskab.dk/forskerzonen/teknologi-innovation/vindmoellens-historie-saadan-taemmede-danskerne-vindens-energi"]]},
haber:{
  name:"Brød af luft",ask:"Tre lejer af jern, tre kølere. Få så meget ammoniak ud af reaktoren, som du kan.",note:"Skriv det ned",
  law:S=>{const l=S.last||{y:S.o.y,z:S.o.z};return[`N₂ + 3 H₂ ⇌ 2 NH₃ + varme`,`Til sidst er <b>${$D(pc(l.y,1))}%</b> af gassen ammoniak: ${$D(f(made(l.z),0))} kg i timen fra ${$D(f(P.LOOP.beds.reduce((a,b)=>a+b)*1000,0))} liter katalysator. Det bedst mulige her er ${$D(pc(HABER.y,2))}%.`]},
  why:`Varme gør reaktionen hurtig, men den skubber også ligevægten tilbage mod kvælstof og brint. Så man starter varmt, køler, og starter lidt mindre varmt hver gang. Computeren fandt det bedste ved ${$D(listing(HABER.T.map(t=>f(t-273.15,0))))} °C.`,
  real:"Fritz Haber indgav sit patent den 13. oktober 1908. Den første fabrik startede i Oppau i september 1913 og kunne lave op til 30 ton i døgnet. I 2008 fik omkring 48% af alle mennesker deres mad ved hjælp af ammoniak fra sådanne reaktorer.",
  mind:"En lille reaktor fra 2018 fra litteraturen, 200 bar, uden varmetab. Med dens egne temperaturer giver dette program 114 kg i timen, artiklen 120.",
  src:[["Cheema og Krewer 2018, RSC Advances 8, 34926 (reaktoren og dens data)","https://pubs.rsc.org/en/content/articlehtml/2018/ra/c8ra06821f"],["Tyrański m.fl. 2023, Energies 16, 6680 (hastighed og ligevægt)","https://doi.org/10.3390/en16186680"],["Erisman m.fl. 2008, Nature Geoscience 1, 636","https://doi.org/10.1038/ngeo325"],["Haber-processens historie (Oppau)","https://en.wikipedia.org/wiki/History_of_the_Haber_process"]]}
};
/* made by a program from /assets/js/game/lab/words.js, sha256 335f6cf3fc4d9801 */
