// One Denmark, level 2: the words of works, goods, crowns, tender, lab book, rules, tips and rivals. The words of the contests stand in race-words.js, the claims in claim-data.js.
// story and src: true history or true chemistry, with the page that was opened for it. note: where the game differs from the real world. What a works does in the game is a rule; the numbers in RULES2 stand in mol.js (RULE2, NUM), race.js and rules.js.
export const LEVELS={
  1:{name:"Light",years:"1850 to 2050",line:"Power for every home."},
  2:{name:"Molecules",years:"1890 to 2050",line:"Power becomes bread and fuel."}};
export const KINDS2={
  ar:{name:"Arc works",line:"Makes saltpetre for the fields from air. Needs very much power.",story:"In 1911 the arc works in Norway used 200,000 horsepower. Elsewhere they had little success: they took much power, and their weak acid was hard to sell.",src:[["Eyde 1912","https://zenodo.org/records/2296986"],["Fischer 1920","https://zenodo.org/records/1547634"]],note:"Large works of this kind stood only in Norway. The game lets you try them in Denmark."},
  am:{name:"Ammonia works",line:"Makes fertiliser from air and hydrogen.",story:"Denmark had an ammonia works in Grenaa. It ran from 1964 to 1990, but from 1983 on its ammonia came from abroad.",src:[["Lex, kvælstofgødning","https://lex.dk/kv%C3%A6lstofg%C3%B8dning"]]},
  hy:{name:"Hydrogen store",line:"Keeps spare power as hydrogen for the hardest evening.",story:"On windy days the test mill at Askov made up to 1,000 litres of hydrogen an hour. In the end the teacher who ran it preferred a battery for one day.",src:[["Poul la Cour Museum","https://poullacour.dk/en/storing-wind-power"]]},
  me:{name:"Methanol works",line:"Makes fuel for ships from CO2 and hydrogen.",story:"In May 2025 a works opened in Kassø. It can make up to 42,000 tonnes of methanol a year, with CO2 from a biogas works.",src:[["European Energy, Kassø","https://europeanenergy.com/kasso/"]]},
  pl:{name:"Plasma works",line:"Splits CO2 in an electric flame that starts and stops at once. Makes fuel.",story:"Tests with microwaves have kept up to half of the energy in the split gas.",src:[["van de Steeg and others 2021","https://www.differ.nl/sites/default/files/attachments/biblio/2021_4830.pdf"]],note:"A works of this size is an invention of this game."}};
export const SOURCE={
  coke:{name:"Coke",line:"Hydrogen from coal and steam. It gives off the most CO2."},
  gas:{name:"Natural gas",line:"Hydrogen from gas and steam. Less CO2 than coke.",note:"Until 1980 the game takes oil instead of natural gas for this hydrogen, with the price and the CO2 of oil."},
  water:{name:"Water and power",line:"Hydrogen from water. As clean as the power.",story:"In 1930 about 30% of the ammonia works of the world, by size, took their hydrogen from water and power.",src:[["Rouwenhorst and others 2022","https://mdpi.com/2673-4079/3/2/11"]]}};
export const GOOD={
  bread:{name:"Fertiliser",line:"Nitrogen for the fields",unit:"thousand tonnes of nitrogen",story:"Plants need nitrogen to grow. About half of all people live on food that was grown with nitrogen from factories.",src:[["Our World in Data","https://ourworldindata.org/how-many-people-does-synthetic-fertilizer-feed"]]},
  fuel:{name:"Green fuel",line:"Fuel for ships and planes",unit:"TWh",story:"Cars can run on power directly. For long flights and freight ships that is difficult. They need a fuel, and it can be made with power.",src:[["Danish strategy for Power-to-X, 2021","https://www.en.kefm.dk/Media/637788859015138974/PtX%20strategi_ENG3.pdf"]]}};
export const CROWN2={
  energy:{name:"Energy",line:"The most homes with light through the hardest week."},
  tech:{name:"Technology",line:"The best results in the contests of this age."},
  goods:{name:"Prosperity",line:"The most fertiliser and fuel made for Denmark in this age."}};
export const STATE={runs:"Runs most of the year.",part:"Runs when power is cheap.",dear:"Stands still: power is too dear.",load:"Stands still: too little power is left over.",price:"Stands still: its goods are worth too little.",rest:"Is being changed this year.",law:"Stands still: coke is no longer allowed."};
// what a crisis of level 1 does to the goods of level 2 (RULE2.scarce)
export const SIGNS2={
  war1:{strike:"Fertiliser from abroad costs almost twice as much.",story:"In 1916 Denmark imported a third less nitrogen fertiliser than in 1914.",src:[["Statistics Denmark, survey of 1928","https://dst.dk/Site/Dst/Udgivelser/GetStatMed.aspx?id=20389"]],note:"How much the price rises is a rule of this game."},
  war2:{strike:"Nitrogen still comes from Norway at the usual price.",story:"During the occupation Denmark got about as much nitrogen as before, mostly from Norway. Phosphate was almost cut off.",src:[["Statistics Denmark, survey of 1952","https://explorer.dst.dk/Site/Dst/Udgivelser/GetStatMed.aspx?id=20725"]],note:"The price in these years is a rule of this game."},
  gas:{strike:"Fertiliser costs half as much again, because most of it is made from gas.",story:"Nearly all ammonia of today is made with hydrogen from fossil fuels, in most cases natural gas.",src:[["Danish Energy Agency, catalogue of renewable fuels","https://ens.dk/media/7823/download"]],note:"How much the price rises is a rule of this game."}};
export const TENDER={title:"Help for green fuel",ask:"How much help do you ask for each MWh of fuel?",line:"The company that asks for the least gets it for ten years.",hint:"Ask for too much, and another company wins. Ask for too little, and your works may stand still.",none:"Take no part",story:"In 2023 the Danish state held such a tender for hydrogen: 1.32 billion kroner for ten years. The five winners asked for 40 to 67.50 kroner for each GJ.",src:[["Danish Energy Agency, 20 November 2023","https://ens.dk/presse/energistyrelsen-traeffer-ny-afgoerelse-i-ptx-udbuddet-plug-power-er-ikke-laengere-blandt"],["its fact sheet","https://ens.dk/media/1824/download"]],note:"The bids of the four companies are a rule of this game."};
export const REACTION={water:"Hydrogen from water",arc:"Fertiliser from air",ammonia:"Ammonia",gas:"Hydrogen from natural gas",cell:"Power from hydrogen",methanol:"Methanol from CO2",plasma:"Splitting CO2 with power"};
// the six ideas of the lab book; tags: the claims and bets that belong to an idea; more: one example from the contests
export const IDEAS=[
  {id:"atoms",tags:["atoms","electrons"],name:"Atoms never vanish",line:"A reaction only puts them together in a new way.",more:"Count each kind of atom on both sides. If the numbers are equal, the equation can be true."},
  {id:"fast",tags:["speed","balance"],name:"Fast is not far",line:"Heat and a catalyst make it fast. The balance says how far it can go.",more:"In ammonia more heat gives a faster reaction, but less ammonia at the end."},
  {id:"count",tags:["count"],name:"Count the molecules",line:"Pressure pushes to the side with fewer gas molecules.",more:"Ammonia: four become two, so pressure helps. Natural gas and steam: two become four, so pressure hurts."},
  {id:"heat",tags:["heat"],name:"Takes or gives heat",line:"Heat pushes towards the side that takes heat.",more:"Ammonia gives heat, so more heat drives it apart. Natural gas and steam take heat, so more heat helps."},
  {id:"cool",tags:["cool"],name:"Cool fast to keep it",line:"What forms in a flame falls apart again unless it cools fast.",more:"It was true for the flame of 1905, and it is true again for the plasma of 2035."},
  {id:"loss",tags:["carrier","loss","power"],name:"Hydrogen carries, and loses",line:"It must be made first, and only part of the energy comes back.",more:"Hydrogen is a carrier, not a source. It takes energy to another day or to another place."}];
export const IDEA2={seen:"Seen: its contest has taken place.",used:"Used: you judged it rightly once.",kept:"Kept: you judged it rightly again later.",wrong:"Look again: your last judgement was wrong.",new:"It waits for its contest."};
export const WHY2={know:"Its contest has not taken place yet.",law:"A law does not allow it.",same:"It works like this already.",busy:"It is being changed this year."};
export const TEACH2=[
  "The first contest comes in a year. Start the clock.",
  "Homes need power first. Tap your region and build.",
  "Works take the power that the homes leave over.",
  "A works sells its goods to all of Denmark.",
  "Three crowns: energy, technology, prosperity."];
export const TIPS2=[
  "After a trial, ask what held the reaction back. The answer shows the way.",
  "Count the molecules before the first trial. Pressure helps the smaller side.",
  "Where the vessel may break, the best place is often close. Is it worth the risk?",
  "Look at where the others tried. A bang tells you where it breaks.",
  "What you learned with ammonia helps you again with methanol.",
  "The flame of 1905 comes back in 2035. What helped you then helps again.",
  "A works that stands still earns nothing. Look at your spare power first.",
  "Arc works, plasma works and hydrogen stores can stop at any moment.",
  "Coke is cheap at first, but its CO2 counts in the account of all four.",
  "You can change the hydrogen of an ammonia works. It rests for one year.",
  "Fuel for ships and planes counts twice for the crown of prosperity.",
  "A good result is yours for ever, even when another company has the patent."];
// what the rivals say in level 2. race: before a contest, won: they win a patent, burst: their vessel broke, goods: they lead in prosperity, licence: they pay you a licence, refit: they change the hydrogen of a works
export const SAY2={
engineer:{race:["Same vessel, same chance. I measure better.","I have counted the atoms twice.","Four trials are enough, if each one asks a question."],
won:["The patent is mine. The numbers say so.","Exact trials win. I wrote down every one.","My recipe holds. You may pay for it."],
burst:["It broke. Now I know exactly where.","The vessel had its limit. I went one mark too far.","A loud answer is also an answer."],
goods:["My works run, and the fields are green.","Power goes in, bread comes out. Good work.","I measure my success in tonnes now."],
licence:["Your recipe is better than mine. This time.","I use your recipe. The numbers leave me no choice.","A fair fee for exact work."],
refit:["New hydrogen, same works. One year is enough.","I change the front of my works. The rest is sound.","I counted it through. Now I rebuild."]},
treasurer:{race:["Each trial costs money. I will make them count.","I hope your vessel holds. New ones are not cheap.","Shall we begin? Time is money."],
won:["A patent. At last a paper that earns money.","The bill for the licence will follow.","I won. I had already planned to lose a little."],
burst:["That was an expensive noise.","I will write this vessel off.","The vessel is gone. The lesson stays in the books."],
goods:["The fields pay on time. I like farmers.","My goods cost the least, so they sell first.","Fertiliser sells in good years and in bad ones."],
licence:["Your licence is paid. On time, as always.","Your recipe costs me money. It saves me more.","I have paid. May I ask for a receipt?"],
refit:["This hydrogen is cheaper. That is all.","A year of rest, and then lower bills.","I compared three prices and chose one."]},
forester:{race:["Let us see what the molecules like.","Good luck to all four of us.","I begin slowly and watch the gas."],
won:["Nature showed me the way. I only followed.","Thank you. I will use the recipe with care.","I was patient, and the reaction was kind."],
burst:["I was in a hurry. The vessel was not.","Nobody is hurt. I will go more gently.","Nature said no, and quite loudly."],
goods:["The fields are golden. That makes me glad.","The harvest is good this year.","Bread for the country, and work for the wind."],
licence:["Your recipe helps my works. Thank you.","I gladly pay for good work.","What you learned now helps my fields too."],
refit:["My works rests for a year and starts again.","A new source. My works wakes up again.","I give my works a fresh start."]}};
export const RULES2=[
{title:"The goal",text:"Four companies compete in Denmark from 1890 to 2050. After each hardest week there are three crowns: energy, technology and prosperity. A crown is worth 2 points in 1930 and 1970, 3 points in 2010 and 4 points in 2050. In 2050 the most points win. Nobody wins the same crown twice in a row."},
{title:"The three crowns",text:"Energy counts the homes that keep their light through the hardest week. Technology counts your results in the contests of this age. Before the first of them you see the results of all earlier contests. Prosperity counts the part of Denmark's need that your works bring each year. Fuel for ships and planes counts twice there. You need 5 of 100 homes to win a crown. When one company has more than 29 of 100 homes, the rivals led by the computer lower their prices."},
{title:"The contest",text:"In 1891, 1905, 1913, 1950, 2007, 2012 and 2035 all four companies get the same reactor. First you make the equation even, because atoms cannot get lost. With few taps you win one trial more. Then come 4 rounds. Everybody sees where the others try, but not what comes out."},
{title:"What a trial gives",text:"Your result and the most that nature allows were counted before with models of the real reaction. No luck is in them. Only the mark where a vessel breaks is drawn by lot, somewhere beyond the tested limit. A broken vessel gives nothing and costs 1 trust and 2% of a yearly bill."},
{title:"The patent",text:"The best result wins the patent for 15 years and 5 trust. If results are equal, the two companies that were there first share it. Whoever works with a better recipe of another company pays 6% of the sales for it. When the patent is over, everybody may use the best recipe. The winner of 1891 may also build early wind turbines, the others only from 1910."},
{title:"Your result is your recipe",text:"A works does as well as its recipe. With a result of 90 of 100 points it makes nine tenths of what the best place would give from the same power. For works that need two reactions, both results count."},
{title:"Bets and claims",text:"Before a contest you may bet what will hold the reaction back. Before some votes and auctions a rival says something about chemistry or power, and you say if it is true. For technology a perfect contest counts 100, a patent 35 and a right answer 5. A right judgement of a claim also brings 5 trust, a wrong one takes both away."},
{title:"Works",text:"Each region has one yard for chemistry. Arc works can be built from 1905 to 1934, ammonia works from 1913, hydrogen stores from 2007, methanol works from 2012 and plasma works from 2035. No works takes more than 12% of the country's power. A works or a store needs a power station of yours that reaches its region."},
{title:"Power for works",text:"Homes come first. Works buy the power that is left over, hour by hour, the cheapest first, as long as it is cheap enough for them. Ammonia and methanol works also pay a fifth of the standing charge of homes. Arc works, plasma works and hydrogen stores do not pay it, because they can stop at any moment."},
{title:"Fertiliser and fuel",text:"Denmark buys what it needs at the world price, and what was cheapest to make sells first. The rest goes abroad for half the price. Homes like a company that brings goods, most of all one that brings both. Its trust grows a little each year. In the first world war and in the gas crisis, homes like whoever makes fertiliser twice as much."},
{title:"Hydrogen for ammonia",text:"An ammonia works takes its hydrogen from coke, from natural gas after 1950, or from water and power. You can change it later. That costs 30% of a new works and one year of rest. After a law on coal no works may use coke."},
{title:"The hydrogen store",text:"A store splits water with cheap power. It gives the power back in the hardest evening and for 60 hours of the hardest week. Not even a third of the power comes back, so it pays only when power is scarce."},
{title:"Help for green fuel",text:"In 2023 one company gets help for ten years for each MWh of fuel: the one that asks for the least. If the law of 2030 is passed, 5% of the fuel has to be green in 2030, 12% in 2040 and 25% in 2050. This part sells at the price of oil plus the fine."},
{title:"The hardest week",text:"At the end of each age comes a week with the real wind, sun and use of a hard week in 2025. For one day the largest stations stand still: one in 1930, two in 1970, three in 2010 and four in 2050. You may hire a reserve of up to 30% before. All works rest in this week. If all your homes keep their light, you win 6 trust."},
{title:"Auctions",text:"In 1920, 2000 and 2040 one place is sold together with its station. Every company makes one secret bid. The highest bid wins and must be paid. The lowest bid is about a third of the usual price. The station is ready after 2 or 3 years."},
{title:"The CO2 account",text:"All four companies share one account of CO2: 1,200 million tonnes with calm or steady rivals and 1,100 with strong ones. Coke and gas in works count too. Green fuel takes away what the oil would have given. When the account is empty, all four lose."},
{title:"What is real",text:"The reactions, the balance, the need for fertiliser and fuel and their prices come from sources, which the site of the game lists. Methanol stands for all green fuels here, but planes need another kind. The places, patents, licences, trust, crowns and the contest of 2035 are rules of this game."}];
// titles of the rules of level 1 (RULES in cards.js) that hold in level 2 as they stand there
export const ALSO2=["How homes choose","What counts for homes","Price","The hardest evening","Places","Old stations","Crews and orders","Money and debt","Idle money","Help for the small","Lines","Trust","Laws","Crises"];
