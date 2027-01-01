// Four companies on one Denmark: the rules of the game by the clock with real rivals. The energy, the ways to live, the prices of building and the gases are those of engine.js; whatever stands in RULE is a rule
// of this game and no number from a source. Money in million euros of 2025.
export const VERSION=7;        // after a change of a rule: count one up, and run tools/game/four-balance.mjs
export const NC=4,WHO=["you","engineer","treasurer","forester"],AGES=[1890,1930,1970,2010,2050];
export const RULE={
  fee:.08,             // a home pays this on top of what its energy costs: that is what a company lives on
  watt:.08,            // and this part of the price of all the power that it uses
  step:.35,steps:2,    // one step of the own price changes the fee by this part, and how many steps there are
  part:1/3,            // whoever leads a town gets this part of what its homes pay less than the mean of the country for the same comfort, and pays it when they pay more
  floor:1.2,           // but not more than this part of its fees counts
  office:.1,           // an office in a town costs this part of the fees of the whole town
  lag:4,               // years until the mean bill has followed the costs
  intro:.08,           // a new way to heat, work or travel: the company pays this part of the price of the boilers, engines and pipes, the people pay the rest
  walls:.1,            // the same for better walls
  wire:.2,             // whoever lays a cable pays this part of its price at once
  toll:.12,            // and gets this part of what it costs in a year as a gain
  hire:.45,            // who has fewer stations than its homes need on the darkest evening hires them: this part of the yearly price of a station
  rate:.04,deep:.07,   // interest on what a company owes: for a small debt, and up to this much more for a large one
  debt:1.5,            // a company may owe this many years of its income
  mean:.4,             // that income is a mean of the last years: a new year moves it by this part
  red:3,patience:6,    // whoever owes more than that for so many years in a row, and more than its gain can pay back in so many years, is broke
  purse:2.5,owners:.4, // of the money above this many years of income the owners take this part each year: money that lies idle is lost
  tax:.35,taxfree:.25, // of a gain beyond this part of the income the state takes this part
  help:.6,small:.12,   // the council wants four companies: one with fewer homes than this part of the country pays only this part of the price for a new station, and nothing for its offices
  start:[1.3,.5],      // money at the beginning (part of the yearly fees of the whole country), and the part of the homes in the first town
  join:.14,move:.08,   // homes without a company that sign up in a year, and homes that think again
  leave:.3,            // homes in the dark that leave
  lead:.2,edge:.02,    // to lead a town a company needs this part of its homes, and this much more than the one that leads now
  like:{price:.22,near:.3,made:.12,trust:.016,dark:2.5,clean:.7,woo:.75,lag:.9,small:.4}, // what homes look at: a step of the price, a station in the town, districts built there, trust, dark evenings, clean air (from 1985), a campaign, a leader that lets the town fall behind, a very small company
  woo:[2,4,.3],        // a campaign: years of work, years that it lasts afterwards, price (part of the yearly fees of the town)
  dist:[2,.5],         // a district: years, price (part of the yearly fees of the town)
  office0:[2,.4],      // to open an office in a new town: years, price
  crews:2,every:3,most:6, // crews at the beginning, one more with every third office, and at most
  extra:[5,.35,2],     // an extra crew for hire: years, price (part of a year's income), and how many at a time
  towns:[3,5,7,9,11,13,13], // offices that a company can have in each age (state.js, era)
  crowns:[1,2,2,3,4],  // points for a crown at the end of each age
  safe:[50,1],         // the crown for the safest power: stations against the need of the darkest evening count up to 1.6; homes in the dark for the whole hardest week would count so much against it, and all power borrowed in that week so much
  moment:{years:3,wait:[2.6,1.7,1.1],learn:1/3,money:.12,hearts:[4,.75],trust:2}, // a moment of history: how long its town waits, when the calm, steady and strong rivals come, and what it brings: a part of a technology, a part of a year's income, or more homes for some years; and always trust
  mole:{part:[.6,.3,.1],pay:.5,burn:.7,trust:[.6,.75,.9]}, // molecules: what fertiliser and fuel bring goes to those who make hydrogen, to the works, and to those who deliver the carbon dioxide (ammonia needs none: there the works get that part too); electrolysers pay at most this part of what their hydrogen brings for the power; hydrogen stations pay for their hydrogen this part of what they save in gas; how far calm, steady and strong companies trust that somebody builds what is still missing beside their works
  race:{point:1,learn:.4,bet:.1,recipe:[.7,.4],burst:[.02,1],keep:1,sell:[15,.012],share:[6,4,.5]}, // a contest for a reaction: points for the best trial; how far the library comes ahead with a result of 100, and for the right answer before the first trial; what works bring with a result of 0, and how much more with 100; what a burst vessel costs (part of a year's income, trust). The winner keeps the recipe (library ahead by so many technologies), sells it (years, part of the income that each other company pays a year), or gives it to everybody (trust, and years and strength of the thanks in its towns)
  craft:{cheap:.3,keep:2,know:.08,time:20}, // a contest at a machine (machine.js): the best result brings the points and the patent of a contest for a reaction. Each star of the own result is a plan for one station of this kind, which then costs so much less; whoever keeps the patent saves so many times as much with each plan. Who already runs such a station knows the machine: a computer company works so much better at it, the player has so many seconds more
  week:{hits:[1,1,1,2],from:[8,32],rent:.12,borrow:.15,ways:[0,.1,.2,.3],years:3,often:60,save:.1,hot:.12,times:2,ask:1,price:.01,dark:.15,lit:.0005,trust:[4,20,50],leave:1.5,mem:1,late:[.75,.4,0]}, // the hardest week in the last winter of an age: how many of its largest stations each company loses for a day (1929, 1969, 2009, 2049), and in which step of three hours at the earliest and the latest. A reserve and borrowed power cost this part of a year's income for each part of the need in the worst hour, so 10% of reserve costs 1.2% of a year's income; the computer weighs its price against the homes of so many years. Two orders, each for a day and so many times: homes save this part (and it costs trust), stations with a fire give so much more (and it costs a part of a year's income). In the dark: at most this part of the week counts, below that part nothing does; trust won, trust lost at most and for the whole week; the part of the homes that leave; how long they remember. late: how slowly calm, steady and strong rivals give an order
  flood:{rate:{1872:.6,2023:.088},look:[2.6,1.7,1.1],late:[5,2.5,1],least:.08,homes:.15,halt:.5}, // a storm flood: the earth that a crew moves in a second for each metre of coast (m3), slower than in "Defend the coast", because rivals help; how often a crew of the computer looks around and how late it begins, in seconds (calm, steady, strong); the smallest part of the earth at a dike that counts; the part of the homes of a town that its dikes decide about: where one holds, they move to those who carried its earth, where one breaks, they leave the company that leads the town; for how many years all work in a flooded town waits
  chest:{trust:4,wish:.8,sure:1.8,time:7,too:.75,dare:.45}, // the letters of the chest: the trust that a kept word brings and a broken one costs, how much more an order counts for a computer company that brings its word nearer, how many times it wants to have the money for it, how many of the ten years its crews may need for it, how much less it likes a word for each company that has given the same one, and below which hope it promises nothing
  star:1/3,            // each star of the laboratory brings the library ahead by this part of a technology
  mark:2,              // points for a landmark: only the first company gets it
  limit:[2.85,2.75,2.65], // degrees of warming, if the whole world lived like this Denmark, at which all four have lost: with calm, steady and strong rivals
  fear:[1.35,1.2],      // at so many degrees of warming the companies begin to worry, and when it is so much warmer still they think of little else
};
// what one crew builds in one go: a part of the power that the country needs at its darkest hour (stations), or of the power of a year (wind and sun). The need is that of the real Denmark, ten years ahead
export const SIZE={coal:.055,oilst:.055,gasst:.055,woodst:.045,h2st:.04,wind:.045,sea:.055,sun:.035,abroad:.08,battery:.04,electro:.04,soec:.03,efuel:.025,ammonia:.025,split:.02};
export const LEAST=.3;     // when the money does not reach for all of it, the crew builds a smaller station, but not less than this part
export const NEED=[.02,.02,.02,.03,.06,.12,.3,.7,1.6,3,8,17,24,30,32,34,35.5,37,38,38];      // TWh a year in ten years' time
// how many years a crew works on it (before treasures and people help)
export const YEARS={coal:3,oilst:3,gasst:3,woodst:3,h2st:3,sea:3,abroad:3,electro:3,soec:3,efuel:3,ammonia:3,capture:3,dac:3,char:3,arc:3,pyro:3,split:3,nuclear:6,solheat:2,geo:3};
