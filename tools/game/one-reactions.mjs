// Counts the seven maps of the contests of One Denmark, level 2, with the models in assets/js/game/one/reactors.js and writes assets/js/game/one/react-data.js.
// node tools/game/one-reactions.mjs            writes the file (first beside it, then renamed)
// node tools/game/one-reactions.mjs --check    compares and fails when it is different
// node tools/game/one-reactions.mjs --show id  prints the map of points with the reasons, writes nothing
import {readFileSync,writeFileSync,renameSync} from "node:fs";
import {fileURLToPath} from "node:url";
import * as M from "../../assets/js/game/one/reactors.js";

const OUT=fileURLToPath(new URL("../../assets/js/game/one/react-data.js",import.meta.url));
const num=(x,n=3)=>Number.isFinite(x)?+x.toPrecision(n):null;
// parts of a thousand that add up to 1000 (largest remainder)
export function parts(a){const t=a.reduce((x,y)=>x+Math.max(0,y),0),q=a.map(x=>1000*Math.max(0,x)/t),o=q.map(Math.floor);let r=1000-o.reduce((x,y)=>x+y,0);q.map((x,i)=>[x-o[i],i]).sort((x,y)=>y[0]-x[0]).forEach(([,i])=>{if(r-->0)o[i]++});return o}
// the largest of a list {reason: number}
const largest=l=>Object.entries(l).reduce((a,b)=>b[1]>a[1]?b:a)[0];
// In a flame the loss is a product: how far the hot gas is from the balance (slow), how much falls apart again on the way out (back), and how much worse the balance at this heat is than at the best heat (far: too cold, hot: too hot).
// Where so much heat was put in that faster gas alone does not help any more, the reason is the heat itself (hot)
const flameWhy=(eq,hot,end,ideal)=>(g,i,j,q,raw)=>{const row=raw[0].map(ideal),k=row.indexOf(Math.min(...row)),w=largest({slow:Math.log(eq(q)/hot(q)),back:Math.log(hot(q)/end(q)),[i<k?"far":"hot"]:Math.log(row[i]/row[k])});return w==="back"&&g(i,j+1)<=0&&g(i-1,j)>0?"hot":w};

// ---------- What each contest shows. Rules of this game are: the notches, points = 100 x (result over best result)^power, from which score on a point counts as "both" (close to the best), and between which marks the lot puts the danger.
// way: the direction that leads out of a limit, in notches [x, y]; it was tested on the whole map (tests/one-reactions.test.mjs). real: published points on the map; pub: published results in the unit of the map
// ring: where the ring stands first (a rule of the game): a safe place with 35 to 65 points, whose reason shows the first step
const FURNACE="https://zenodo.org/record/1429765/files/article.pdf",REVIEW="https://pmc.ncbi.nlm.nih.gov/articles/PMC8133363",SURVEY="https://zenodo.org/record/1547634/files/article.pdf",DESIGN="https://www.osti.gov/servlets/purl/1163271";      // DESIGN: Wei, Lipman and others 2014, LBNL-6772E. SURVEY: Fischer 1920, J. Franklin Inst. 190, 187, page 194: Oppau, about 500 °C; page 195: about 200 atmospheres, about 6 % ammonia behind the catalyst; arc 73.7 kWh/kg N
// Published results from the two open collections of this site, at most 40 of each for the screen. n: how many there are, papers: how many papers they come from
const file=f=>JSON.parse(readFileSync(new URL("../../assets/data/"+f,import.meta.url),"utf8")),thin=(a,n=40)=>a.length<=n?a:Array.from({length:n},(_,i)=>a[Math.floor((i+.5)*a.length/n)]);       // the middle one of 40 equal groups
// plasma: energy for each kilogram of carbon monoxide from the printed energy efficiency; microwaves and gliding arcs without a catalyst, from the best to the worst (figure 7b of Salden et al. 2023, J. Energy Chem. 86, 318, database PIONEER)
export function pubPlasma(){const d=file("co2-plasma.json"),a=[...d.mw.p,...d.gda.p].map(x=>M.LEAST_CO/(x[1]/100)).sort((a,b)=>a-b);return{v:thin(a).map(x=>num(x)),n:a.length,name:"Published results with microwaves and gliding arcs",year:2023,url:"https://doi.org/10.1016/j.jechem.2023.07.022"}}
// methanol: 3 hydrogen for 1 carbon dioxide, inside the map; the best yield at each mark of heat and pressure, the 40 largest of them. at: [heat, pressure] in the units of the map, in the same order as v
export function pubMethanol(X,Y){const near=(a,v)=>a.reduce((b,x,i)=>Math.abs(x-v)<Math.abs(a[b]-v)?i:b,0),best=new Map(),who=new Set();let n=0;
  for(const[T,y,P,h,,w]of file("co2-methanol.json").points){if(Math.abs(h-3)>.1||T<X[0]||T>X.at(-1)||P<Y[0]||P>Y.at(-1))continue;n++;who.add(w);const k=near(X,T)+","+near(Y,P);if(!best.has(k)||best.get(k)[1]<y)best.set(k,[[T,P],y])}
  const a=[...best.values()].sort((a,b)=>b[1]-a[1]).slice(0,40).sort((a,b)=>a[0][0]-b[0][0]||a[0][1]-b[0][1]);return{v:a.map(x=>num(x[1])),at:a.map(x=>x[0]),n,papers:who.size,name:"Best published tests at each place",year:2024,url:"https://mrezajbh.dk/assets/data/co2-methanol.csv"}}
export const NEAR=95;
export const MAPS={
  // safe: at 500 A/m2 the oxygen holds 2 % hydrogen (the limit for switching off), at 250 A/m2 4 % (it can burn): the lot decides between them
  water:{year:1891,heat:571.7,x:{id:"i",unit:"A/m²",at:[100,200,300,400,500,750,1000,1500,2000,3000,4000,5000]},y:{id:"T",unit:"°C",at:[20,30,40,50,60,70,80,90]},goal:"least",unit:"kWh/kg",limit:{axis:"x",dir:-1,safe:4,last:2,kind:"mixed"},power:2,ring:[3000,70],
    eq:[[["H2O",2]],[["H2",2],["O2",1]]],gas:["H2O","H2","O2"],way:{leak:[1,0],heat:[-1,0],cold:[0,1],steam:[0,-1],both:[0,0]},
    real:[{x:3000,y:75,name:"Test stand of 50 kW",year:2024,url:"https://www.mdpi.com/2227-9717/12/12/2616"},{x:5000,y:90,name:"Design of a plant of 52 MW",year:2023,url:"https://arxiv.org/pdf/2301.05310"}],
    pub:[{v:[55],name:"Alkaline works of 2025, the whole plant",year:2025,url:"https://ens.dk/media/6444/download"}],
    run:(i,T)=>{const r=M.water(i,T),x=.6*i*r.f/(5000*M.water(5000,T).f);return{...r,mix:[1-x,x,x/2]}},                                           // mix: a picture only; at the largest current three fifths of the water in the picture fall apart
    why:(g,i,j,q)=>q.need>q.power?"steam":largest({leak:g(i+1,j),cold:g(i,j+1),heat:g(i-1,j)})},
  arc:{year:1905,heat:180.6,x:{id:"T",unit:"°C",at:[1800,1950,2100,2250,2400,2550,2700,2850,3000,3150,3300,3450,3600]},y:{id:"v",unit:"m/s",at:[5,10,20,40,80,160,320,640]},goal:"least",unit:"kWh/kg N",limit:null,power:1.5,ring:[3000,5],
    eq:[[["N2",1],["O2",1]],[["NO",2]]],gas:["N2","O2","NO"],way:{slow:[1,-1],far:[1,0],back:[0,1],hot:[-1,0],both:[0,0]},real:[],
    pub:[{v:[59.8],name:"Furnace of Kristian Birkeland in Arendal, 300 kW",year:1905,url:FURNACE},{v:[73.7],name:"Arc works in a survey",year:1920,url:SURVEY},{v:[47.6,61.5],name:"Furnaces of Birkeland and Eyde",year:1928,url:REVIEW}],
    run:(T,v)=>{const r=M.arc(T,v),e=r.end;return{...r,mix:[e[0]+e[3]/2+e[5],e[1]+e[4]/2,e[2]+e[6]]}},why:flameWhy(r=>r.eqNO,r=>r.hotNO,r=>r.endNO,r=>r.can)},
  ammonia:{year:1913,heat:-91.9,x:{id:"T",unit:"°C",at:[325,350,375,400,425,450,475,500,525,550,575,600,625]},y:{id:"p",unit:"bar",at:[50,75,100,150,200,250,300,350]},goal:"most",unit:"%",limit:{axis:"y",dir:1,safe:4,last:6,kind:"vessel"},power:1,ring:[525,150],
    eq:[[["N2",1],["H2",3]],[["NH3",2]]],gas:["N2","H2","NH3"],way:{slow:[1,0],far:[-1,1],both:[0,0]},
    real:[{x:550,y:177,name:"Fritz Haber's test with osmium",year:1910,url:"https://zenodo.org/record/2290707/files/article.pdf"},{x:500,y:200,name:"Works in Oppau",year:1920,url:SURVEY},{x:400,y:150,name:"Ludwigshafen today, above 400 °C and 150 bar",year:2013,url:"https://basf.com/global/documents/en/news-and-media/science-around-us/fertilizer-out-of-thin-air/BASF_Science_around_us_Ammonia_synthesis.pdf"}],
    pub:[{v:[8],name:"Fritz Haber's test with osmium",year:1910,url:"https://zenodo.org/record/2290707/files/article.pdf"},{v:[6],name:"Works in Oppau",year:1920,url:SURVEY},{v:[12,21],name:"Works of the twentieth century",year:2016,url:"https://aiche.org/sites/default/files/cep/20160969.pdf"}],
    run:(T,p)=>{const r=M.ammonia(T,p);return{got:r.got,can:r.can,mix:[r.mix.n2,r.mix.h2,r.mix.nh3]}},why:(g,i,j)=>g(i+1,j)>0?"slow":"far"},
  gas:{year:1950,heat:205.9,x:{id:"T",unit:"°C",at:[600,650,700,750,800,840,880,920,960,1000,1040]},y:{id:"s",unit:"H2O:CH4",at:[1,1.5,2,2.5,3,3.5,4,5]},goal:"most",unit:"%",limit:{axis:"x",dir:1,safe:6,last:9,kind:"tube"},power:2,ring:[800,2.5],
    eq:[[["CH4",1],["H2O",1]],[["CO",1],["H2",3]]],gas:["CH4","H2O","CO","CO2","H2"],way:{far:[1,0],steam:[0,-1],dry:[0,1],both:[0,0]},
    real:[{x:913,y:2.5,name:"Study of a large hydrogen plant",year:2023,url:"https://eprints.whiterose.ac.uk/198972/3/1-s2.0-S1750583623000749-main.pdf"}],
    run:(T,q)=>{const r=M.gas(T,q),n=r.n;return{...r,mix:[n.CH4,n.H2O,n.CO,n.CO2,n.H2]}},why:(g,i,j)=>largest({far:g(i+1,j),steam:g(i,j-1),dry:g(i,j+1)})},
  // the way back of `water`: the same unit for the current, the same kilogram. No danger: too much current only makes heat
  cell:{year:2007,heat:-571.7,x:{id:"i",unit:"A/m²",at:[5,10,20,50,100,200,500,1000,2000,5000,10000,14000]},y:{id:"T",unit:"°C",at:[30,40,50,60,65,70,75,80]},goal:"most",unit:"kWh/kg",limit:null,power:3,ring:[1000,60],
    eq:[[["H2",2],["O2",1]],[["H2O",2]]],gas:["H2","O2","H2O"],way:{leak:[1,0],heat:[-1,0],cold:[0,1],steam:[0,-1],both:[0,0]},real:[{x:5000,y:65,name:"Design of a small heat and power station",year:2014,url:DESIGN}],      // Table 2.3: 0.5 A/cm2; page 8: cooling water of 65 °C, so the cell itself is a little warmer
    pub:[{v:[16],name:"Design of small stations fed with hydrogen, 48 % of the energy",year:2014,url:DESIGN},{v:[15,16.7],name:"Small Danish works with fuel cells, 45 and 50 % of the hydrogen",year:2020,url:"https://ens.dk/media/8615/download"}],                                  // sheet "12 LT-PEMFC CHP": net, name plate, 2015 and 2020; times 33.3 kWh/kg
    run:(i,T)=>{const r=M.cell(i,T),x=.1+.5*Math.log(i/5)/Math.log(2800);return{...r,mix:[2-2*x,1-x,2*x]}},                                            // mix: a picture only; from a tenth of the gas at the smallest current to three fifths at the largest
    why:(g,i,j,q)=>q.hold<q.power?"steam":largest({leak:g(i+1,j),heat:g(i-1,j),cold:g(i,j+1),steam:g(i,j-1)})},
  methanol:{year:2012,heat:-49.5,x:{id:"T",unit:"°C",at:[180,190,200,210,220,230,240,250,260,270,280,290,300,310,320]},y:{id:"p",unit:"bar",at:[10,20,30,40,50,60,80,100]},goal:"most",unit:"%",limit:{axis:"x",dir:1,safe:8,last:11,kind:"copper"},power:1,ring:[260,50],
    eq:[[["CO2",1],["H2",3]],[["CH3OH",1],["H2O",1]]],gas:["CO2","H2","CH3OH","H2O","CO"],way:{slow:[1,0],far:[0,1],side:[-1,1],both:[0,0]},
    real:[{x:240,y:50,name:"Test with a catalyst from industry",year:2022,url:"https://pubs.rsc.org/en/content/articlehtml/2022/re/d1re00486g"},{x:260,y:60,name:"Long test of 935 hours in Karlsruhe",year:2024,url:"https://publikationen.bibliothek.kit.edu/1000168536/169411229"}],
    pub:[{v:[15.8],name:"Test with a catalyst from industry, 240 °C and 50 bar",year:2022,url:"https://pubs.rsc.org/en/content/articlehtml/2022/re/d1re00486g"},pubMethanol],
    run:(T,p)=>{const r=M.methanol(T,p);return{got:r.got,can:r.can,co:r.co,mix:[.25-r.a-r.b,.75-3*r.a-r.b,r.a,r.a+r.b,r.b]}},
    why:(g,i,j,q)=>{const k=largest({slow:g(i+1,j),far:g(i,j+1),side:g(i-1,j)});return k==="side"&&q.co<q.got?"far":k}},
  plasma:{year:2035,heat:566,x:{id:"T",unit:"°C",at:[1800,1950,2100,2250,2400,2550,2700,2850,3000,3150,3300,3450,3600]},y:{id:"v",unit:"m/s",at:[5,10,20,40,80,160,320,640]},goal:"least",unit:"kWh/kg",limit:null,power:1.5,ring:[3150,10],
    eq:[[["CO2",2]],[["CO",2],["O2",1]]],gas:["CO2","CO","O2"],way:{slow:[1,-1],far:[1,0],back:[0,1],hot:[-1,0],both:[0,0]},real:[],
    pub:[{v:[5.61],name:"Best plasma torches in laboratories: half of the energy",year:2021,url:"https://www.differ.nl/sites/default/files/attachments/biblio/2021_4830.pdf"},pubPlasma],
    run:(T,v)=>{const r=M.plasma(T,v),e=r.end;return{...r,mix:[e[0],e[1],e[2]+e[3]/2]}},why:flameWhy(r=>r.eqCO,r=>r.hotCO,r=>r.endCO,r=>r.ideal)}
};
// everything of one contest that the page needs, in the shape of contract 1
export function count(id,raw=null){
  const o=MAPS[id],X=o.x.at,Y=o.y.at,up=o.goal==="most",lim=o.limit,open=(i,j)=>{if(!lim)return true;const v=lim.axis==="x"?i:j;return lim.dir>0?v<=lim.last:v>=lim.last};raw=raw||Y.map(y=>X.map(x=>o.run(x,y)));
  let b=null;raw.forEach((r,j)=>r.forEach((q,i)=>{if(open(i,j)&&(!b||(up?q.got>b.v:q.got<b.v)))b={v:q.got,i,j}}));                                    // the best point that can be reached: not behind the last mark of the danger
  const score=raw.map(r=>r.map(q=>Math.round(1000*Math.min(1,Math.max(0,up?q.got/b.v:b.v/q.got)**o.power))/10));
  const val=(i,j)=>raw[j]?.[i]===undefined?-Infinity:Math.log(up?Math.max(1e-9,raw[j][i].got):1/raw[j][i].got);
  const why=raw.map((r,j)=>r.map((q,i)=>score[j][i]>=NEAR?"both":o.why((a,c)=>val(a,c)-val(i,j),i,j,q,raw)));
  const out={year:o.year,eq:o.eq,heat:o.heat,gas:o.gas,x:o.x,y:o.y,goal:o.goal,unit:o.unit,limit:o.limit,way:o.way,best:[b.i,b.j],ring:[X.indexOf(o.ring[0]),Y.indexOf(o.ring[1])],real:o.real};if(o.pub)out.pub=o.pub.map(p=>typeof p==="function"?p(X,Y):p);
  return{...out,got:raw.map(r=>r.map(q=>num(q.got))),can:raw.map(r=>r.map(q=>num(q.can))),score,why,mix:raw.map(r=>r.map(q=>parts(q.mix)))};
}
export const text=all=>"// Written by tools/game/one-reactions.mjs from the models in reactors.js (published equations; sources there). Do not change by hand.\n// got: what came out, can: what the balance or the law of nature would allow there (same unit), score: 0 to 100, why: what held it back, mix: parts of a thousand of the gas that leaves, way: the direction out of a limit, ring: where the ring stands first, real and pub: published points and results\nexport const RX="+JSON.stringify(all)+";\n";
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const t=Date.now(),k=process.argv.indexOf("--show");
  if(k>0){const id=process.argv[k+1],r=count(id),f=r.score.flat();console.log(id,"best",r.x.at[r.best[0]],r.y.at[r.best[1]],"got",r.got[r.best[1]][r.best[0]],"of",r.can[r.best[1]][r.best[0]],"| above",NEAR+":",f.filter(x=>x>=NEAR).length,"of",f.length,"| below 40:",f.filter(x=>x<40).length);
    for(let j=r.y.at.length-1;j>=0;j--)console.log(String(r.y.at[j]).padStart(5),r.x.at.map((_,i)=>r.score[j][i].toFixed(0).padStart(4)+r.why[j][i].slice(0,2)).join(""))}
  else{const all=Object.fromEntries(Object.keys(MAPS).map(id=>[id,count(id)])),s=text(all);
    if(process.argv.includes("--check")){if(readFileSync(OUT,"utf8")!==s){console.error("react-data.js is not up to date: run node tools/game/one-reactions.mjs");process.exit(1)}console.log("react-data.js is up to date")}
    else{writeFileSync(OUT+".tmp",s);renameSync(OUT+".tmp",OUT)}
    console.log((Buffer.byteLength(s)/1000).toFixed(1)+" KB,",Date.now()-t,"ms")}
}
