// The three live meters. Use the same completed/ordered snapshots as the
// science missions, and send every investment through the normal crew queue.
import * as E from "./engine.js";
import {G} from "./data.js";
import {K, ALL, AREA} from "./state.js";
import {copyP} from "./live.js";
import {life, limit, check} from "./goals.js";
import {pic, short} from "./dock.js";
import {parse} from "./pieces.js";
import {face} from "./cast.js";
import {ic} from "./icons.js";
import {amount, esc, eur, mt, pct, sig} from "./fmt.js";
import {signed as withSign} from "./join.js";

const sum = list => list.reduce((a,b) => a+b, 0);
const decimals = (x, n) => (+x.toFixed(n)).toLocaleString("en-US", {maximumFractionDigits:n});
const signed = (x, f) => withSign(x > 0 ? "+" : x < 0 ? "−" : "", f(Math.abs(x)));
const change = (x, f) => Math.abs(x) < 1e-8 ? "No change" : signed(x, f);
const gas = v => Math.abs(v) >= .1 ? mt(v) + " Mt" : sig(v*1e6, 2) + " t";
const people = x => Math.round(x*1e6).toLocaleString("en-US");
const plant = k => ({id:"k"+k, k:"n", v:k});
const button = (cmd, cls, label, content, other="") =>
  `<button type="button" class="${cls}" data-do="lv" data-v="${cmd}" data-f="lv${cmd}" aria-label="${esc(label)}" ${other}>${content}</button>`;

const pages = {
  life: ["Living standard", "treasurer", "What can people afford after paying for energy? The score compares income left since 1850 with the historical Danish benchmark."],
  co2: ["Greenhouse gases", "forester", "Denmark releases gases from fuels, farms and industry. Forests, storage and restored soils can lower the net total."],
  heat: ["Global warming", "forester", "How much would Earth warm if everyone emitted as much as a resident of your Denmark? The game measures the change since 1850."]
};

// Orders that would replace another pending decision are not shortcuts.
const queued = (L,a,k,v) => L.orders.some(o => o.jobs.some(j => j.a===a && j.state!=="done" &&
  j.p.k===k && (k!=="n" || j.p.v===v)));
const measures = {
  insulate: ["i", [1,2,3,4], "Insulate homes"],
  pumps: ["h", [4], "Install heat pumps"],
  farms: ["f", [3,2,1]]
};
const projects = {forest:K.forest, wind:K.wind, solar:K.sun, wet:K.wet};
const canWork = (L,a) => Number.isInteger(a) && a>=0 && a<E.A && !!L.joined[a] && L.S.t<E.N;

function option(L,type,a) {
  if (!canWork(L,a)) return null;
  const P=L.P, S=L.S, t=S.t, known=i=>!!L.now.last.known[i];
  if (type==="mend") {
    const fix=L.mends(a)?.list.find(o=>o.what.every(w=>{
      const {k,v}=parse(w.id);
      return !queued(L,a,k,v);
    }));
    if (!fix) return null;
    const pieces=fix.what.map(w=>parse(w.id));
    const name=pieces.map((p,i)=>short(p)+(fix.what[i].gw ? " · "+amount(p.v,fix.what[i].gw) : "")).join(" + ");
    return {type,a,p:pieces[0],name,Q:fix.Q,key:fix.key,build:fix.build};
  }
  if (Object.hasOwn(measures,type)) {
    const [k,choices,label]=measures[type];
    if (queued(L,a,k) || (k==="h" && [4,8].includes(P.h[a]))) return null;
    // Keep existing cuts to animal numbers and never undo a cleaner treatment.
    const values=k==="f" && P.f[a]===1 ? [4] : choices;
    const v=values.find(v=>(k==="h" || v>P[k][a]) && E.REQ[k][v].every(known));
    if (v===undefined) return null;
    const p=parse(k+v), Q=copyP(P);
    Q[k][a]=v;
    const name=k==="f" ? ["","Halve livestock","Treat slurry","Improve slurry, feed and fields","Improve feed and soils, keep half the livestock"][v] :
      k==="i" ? label+" · level "+v : label;
    // Crew estimates in live.js price a wall upgrade independently of
    // unrelated orders and changes to the town's growth policy.
    let build=0;
    if (k==="i") {
      const bare=E.plan(S), original=E.step(S,bare).last.cost.insulation;
      bare.i[a]=v;
      build=E.step(S,bare).last.cost.insulation-original;
    }
    return {type,a,p,name,Q,build};
  }
  if (!Object.hasOwn(projects,type)) return null;
  const k=projects[type], z=k*E.A+a, n=P.n[z], u=E.unitOf(k,a,t);
  if (!(u>0) || n<0 || n>=4000 || queued(L,a,"n",k) || !E.NEEDOF(k,a).every(known)) return null;
  const room=E.POT[a][E.KINDS[k]]-E.standing(S,k,a,t)-n*u;
  if (!(room>=u-1e-9) || E.quickly(S,k,a,P.n)<u-1e-9) return null;
  const Q=copyP(P), p=plant(k);
  Q.n[z]++;
  const name={forest:"Plant forest",wind:"Build wind turbines",solar:"Build solar panels",wet:"Restore wetland"}[type]+" · "+amount(k,u);
  return {type,a,p,Q,name,build:E.price(k,t,u,a,S,P.n)};
}

// A marginal change must use the same time basis as L.rate(true). The
// existing partial timings in L.P instead describe the accounting period.
function preview(L,o,all) {
  const Q=copyP(o.Q), P=L.P, base=all.last;
  const ready=(p,a)=>{
    const k=p.k==="n" ? p.v : E.NK+E.SETS.indexOf(p.k);
    if (p.k==="n" || E.SETS.includes(p.k)) Q.at[k*E.A+a]=0;
  };
  for (const {job} of L.works) ready(job.p,job.a);
  for (const order of L.orders) for (const j of order.jobs) ready(j.p,j.a);
  for (let i=0;i<Q.n.length;i++) if (Q.n[i]!==P.n[i]) Q.at[i]=0;
  for (const k of E.SETS) for (const a of ALL) if (Q[k][a]!==P[k][a]) ready({k},a);
  const next=E.step(L.S,Q), after=next.last;
  const service=base.area[o.a].stop;
  const restored=service ? after.area[o.a].cover[service]-base.area[o.a].cover[service] : 0;
  // Trees absorb carbon only in later years. Compare the next forest sinks
  // with no further orders, keeping delayed uptake separate from today's rate.
  let trees=0;
  if (o.type==="forest" && next.t<E.N) {
    const sink=s=>E.step(s,E.plan(s)).last.co2.forest;
    trees=sink(next)-sink(all);
  }
  return {...o,service,restored,trees,net:after.co2.net-base.co2.net, heat:(after.deg-base.deg)/10,
    living:(after.wel-base.wel)*100, cost:(after.ask-base.ask)/10/base.pop,
    shortage:after.short>base.short+1e-5,
    hit:after.area.some((x,i)=>x.to<base.area[i].to-.05)};
}

// Only run the model for a small number of candidates, once per board state.
const saved = new WeakMap();
function options(L) {
  const key=[L.S.t,L.rev,L.works.filter(w=>w.job.state==="done").length].join("/");
  const prev=saved.get(L);
  if (prev?.key===key) return prev;
  const now=L.rate(false), all=L.rate(true), R=all.last;
  const cities=ALL.filter(a=>L.joined[a]).sort((a,b)=>R.area[b].people-R.area[a].people);
  const by=weight=>cities.slice().sort((a,b)=>weight(b)-weight(a));
  const offers=[];
  function add(type,order) {
    for (const a of order) {
      const o=option(L,type,a);
      if (!o) continue;
      const x=preview(L,o,all);
      if (type==="mend" || x.trees<0 || x.net< -1e-6 || x.living>1e-6) offers.push(x);
      return;
    }
  }
  const lacks=L.lacks();
  if (lacks.length) add("mend",[lacks[0].a]);
  add("insulate",by(a=>R.area[a].need.useful));
  add("farms",by(a=>G.areas[a].farm));
  add("forest",by(a=>E.POT[a].forest-E.standing(L.S,K.forest,a,L.S.t)));
  add("wet",by(a=>E.POT[a].wet));
  add("wind",by(a=>G.areas[a].wind));
  add("solar",cities);
  add("pumps",cities.filter(a=>R.area[a].cover.light>=.995));
  const view={key,now,all,cities,offers};
  saved.set(L,view);
  return view;
}

export function applyImpact(L,type,a) {
  if (!L || L.S.t>=E.N) return false;
  if (type==="priority") {
    if (![0,1,2].includes(a) || L.habit===a) return false;
    L.habit=a;
    return true;
  }
  if (!canWork(L,a)) return false;
  const offer=options(L).offers.find(o=>o.type===type && o.a===a);
  if (!offer) return false;
  if (type==="mend") return !!L.mend(a,offer.key);
  const {p}=offer;
  return !!L.change(Q=>{
    if (p.k==="n") Q.n[p.v*E.A+a]++;
    else Q[p.k][a]=p.v;
  },p);
}

// The graphic is paired with numbers and column headings. Blue always
// represents existing infrastructure. Brass includes all queued projects.
function bars(x,y,min,max) {
  const pos=v=>1+118*(v-min)/(max-min), zero=pos(0);
  const rect=(v,h,cls)=>`<rect class="${cls}" x="${Math.min(zero,pos(v))}" y="${h}" width="${Math.abs(pos(v)-zero)}" height="6" rx="2"/>`;
  return `<svg viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1 6H119M1 16H119" stroke="var(--line)" stroke-width="6"/>
    ${rect(x,3,"ia-now")}${rect(y,13,"ia-plan")}
    <path d="M${zero} 1v20" stroke="var(--mute)" vector-effect="non-scaling-stroke"/></svg>`;
}

const services=[["heat","Home heat"],["light","Light & appliances"],["work","Work"],["boil","Industrial steam"],["travel","Travel"],["ships","Fuel for ships & machinery"]];
function breakdown(kind,{now,all,cities}) {
  const built=now.last, later=all.last;
  let rows,heading,detail,fmt;
  if (kind==="life") {
    const coverage=(R,k)=>{
      const needed=sum(cities.map(a=>R.area[a].need[k]));
      return needed>1e-10 ? sum(cities.map(a=>R.area[a].need[k]*R.area[a].cover[k]))/needed : null;
    };
    rows=services.map(([k,n])=>[n,coverage(built,k),coverage(later,k)]).filter(r=>r[1]!==null || r[2]!==null);
    heading="Needs met in your towns";
    detail="Each bar measures how much of the demand your network can meet.";
    fmt=x=>pct(x,x<1 && x>.98?1:0);
  } else if (kind==="co2") {
    const parts=[
      ["Fuels & imports",x=>x.coal+x.oil+x.gas+x.peat+x.abroad],
      ["Farms & fertiliser",x=>x.farms+x.fertiliser],
      ["Cement & waste",x=>x.cement+x.waste],
      ["Existing land",x=>x.land],
      ["New sinks & storage",x=>x.stored+x.forest+x.char+x.wet+x.carbon]
    ];
    rows=parts.map(([n,f])=>[n,f(built.co2),f(later.co2)]);
    heading="National emissions · Mt CO₂e/year";
    detail="Negative values reduce the total. The game accounts for all 13 towns, including those outside your network.";
    fmt=mt;
  } else {
    rows=[["CO₂ & F-gases","co2"],["Methane","ch4"],["Nitrous oxide","n2o"]]
      .map(([n,k])=>[n,built.warm[k]/10,later.warm[k]/10]);
    heading="Warming rate · °C/year";
    detail="Methane breaks down relatively quickly. A steep cut can lower its contribution below zero.";
    fmt=x=>signed(x,v=>v.toFixed(4));
  }
  const numbers=rows.flatMap(r=>r.slice(1)), min=Math.min(0,...numbers), max=kind==="life"?1:Math.max(.000001,...numbers);
  const row=([n,x,y])=>`<tr><th scope="row">${esc(n)}</th><td>${bars(x||0,y||0,min,max)}</td><td>${x===null?"—":fmt(x)}</td><td>${y===null?"—":fmt(y)}</td></tr>`;
  return `<h3>${heading}</h3>
    <table class="ia-bars"><thead><tr><th colspan="2" scope="colgroup">Measure</th><th scope="col">Built</th><th scope="col">Ordered</th></tr></thead>
    <tbody>${rows.map(row).join("")}</tbody></table>
    <p class="ia-muted">${detail}</p>`;
}

function indicators(L,kind,path,{now,all}) {
  const R=now.last, warming=L.S.deg+(L.now.deg-L.S.deg)*L.y/10;
  const target=limit(L.S.t,path), standard=life(now), goals=check(now,path);
  const carbonValue=x=>Math.abs(R.co2.net-target)<.05 ? decimals(x,4) : mt(x);
  const items=[
    ["life",pct(standard,Math.abs(standard-.99)<.0005 ? 3 : 1),"Goal ≥ 99%",goals.treasurer],
    ["co2",carbonValue(R.co2.net)+" Mt/yr",target>0?"Below "+carbonValue(target)+" Mt/yr":"Goal ≤ 0 Mt/yr",goals.forester],
    ["heat",warming.toFixed(warming<.1 || Math.abs(warming-1.5)<.005?3:2)+" °C","Below 1.5 °C",warming<1.5]
  ];
  const value=s=>kind==="life" ? "€"+decimals((s.wel-L.S.wel)/s.last.pop,0) :
    kind==="heat" ? signed(s.last.deg/10,v=>v.toFixed(4))+" °C" : mt(s.last.co2.net)+" Mt";
  const metric=kind==="life"?"Income after energy per person each year":kind==="heat"?"Change in global temperature each year":"Net CO₂e each year";
  return `<div class="ia-tabs">${items.map(([k,v,goal,ok])=>
    button("why:"+k,"ia-tab",`${pages[k][0]} ${/*v*/v}, ${goal}`,
      `${ic(k,23)}<span>${pages[k][0]}</span><b>${v}</b><small class="${ok?"ia-good":"ia-bad"}">${goal}</small>`,
      k===kind?'aria-current="true"':"")).join("")}</div>
    <div class="ia-rise"><span>${metric}</span><strong>${value(now)}</strong>${ic("next",18)}<strong>${value(all)}</strong>
    <small>Built</small><small>With orders</small></div>`;
}

function card(L,o,kind) {
  const {a,p,type,name,build,net,cost,heat,living}=o, town=esc(AREA[a]);
  const tip=o.shortage?"May exceed the energy budget":o.hit?"May slow town growth":build>L.money+1e-6?"Waits for funds":"";
  const value=kind==="life"?change(living,v=>sig(v,2)+" pts"):kind==="co2"?change(net,gas):change(heat,v=>sig(v,2)+" °C");
  const same=Math.abs(kind==="life"?living:kind==="co2"?net:heat)<1e-8;                 // the same test as in change(), so that no shown text is compared
  const delta=same?(kind==="life"?"in living standard":kind==="co2"?"in CO₂e per year":"in warming per year"):(kind==="life"?"living standard":kind==="co2"?"CO₂e per year":"warming per year");
  const good=kind==="life"?living>=0:kind==="co2"?net<=0:heat<=0;
  const effect=kind==="life" ? (Math.abs(net)<1e-8 ? "Emissions unchanged" : change(net,gas)+" CO₂e/year") :
    (Math.abs(cost)<1e-8 ? "Cost unchanged" : change(cost,v=>"€"+sig(v,2))+" per person/year");
  const note=o.trees<0 ? gas(-o.trees)+" CO₂ absorbed yearly from "+E.YEAR(L.S.t+1) :
    o.restored>.0005 ? services.find(([k])=>k===o.service)[1]+" coverage +"+decimals(100*o.restored,1)+" pts" : "";
  const action="impact:"+type+":"+a;
  return `<article class="ia-option"><div class="ia-art">${pic(p)}</div>
    <div class="ia-info">${button("impact:town:"+a,"ia-town","View "+AREA[a],ic("town",15)+town+ic("next",14))}
    <h4>${esc(name)}</h4><span class="ia-delta ${good?"ia-good":"ia-bad"}">${value} <small>${delta}</small></span>
    ${note?`<span class="ia-muted ia-good">${note}</span>`:""}<span class="ia-muted">${effect}${tip?` · <em>${tip}</em>`:""}</span></div>
    ${button(action,"ia-invest","Order "+name+" in "+AREA[a],
      `<b>Order</b><span>${build>1e-6?eur(build):"No upfront fee"}</span>`)}
    </article>`;
}

const source = {
  life: `The game limits energy spending to 11% of income. The rule draws on <a href="https://doi.org/10.1016/j.enpol.2016.04.039" target="_blank" rel="noopener">Fizaine and Court (2016)</a>. All money is in 2025 euros.`,
  co2: `The game counts one tonne of methane as 28 tonnes of CO₂e and one tonne of nitrous oxide as 265. See the <a href="https://envs.au.dk/fileadmin/envs/Emission_inventories/GHG/GHG_table.htm" target="_blank" rel="noopener">Danish inventory</a>.`,
  heat: `The game uses 0.45 °C for each 1,000 billion tonnes of CO₂, with a separate adjustment for changes in methane. See <a href="https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf" target="_blank" rel="noopener">IPCC (2021), D.1.1</a> and <a href="https://doi.org/10.1038/s41612-021-00169-8" target="_blank" rel="noopener">Smith et al. (2021)</a>.`
};

export function impact(L,kind,path) {
  if (!Object.hasOwn(pages,kind) || L.S.t>=E.N) return "";
  const view=options(L), {offers,cities,now,all}=view, [title,who,description]=pages[kind];
  const score=o=>kind==="life" ? -o.living : kind==="heat" ? o.heat : o.net;
  const compare=offers.slice().sort((a,b)=>kind==="life" && a.restored!==b.restored ? b.restored-a.restored : score(a)-score(b));
  const crew=["Manual","Lowest cost","Lowest emissions"];
  const city=cities[0], pop=sum(cities.map(a=>now.last.area[a].people));
  const label=kind==="life" ? "Points measure the change in the current living standard against the Danish benchmark." : "Cost changes include energy, equipment and construction.";
  return `<div class="impact">
    <div class="ia-head">${face(who,"think","","fg-big")}
    <div><h2 tabindex="-1" data-f="head">${title}</h2><p>${description}</p></div></div>
    ${indicators(L,kind,path,view)}
    <div class="ia-grid"><section>
      ${breakdown(kind,view)}
      <div class="ia-count">${ic("town",19)}${cities.length} towns · ${people(pop)} residents
        <span>${ic("money",19)}${eur(Math.max(0,L.money))}</span></div>
      <h3>When crews are free</h3>
      <div class="ia-crews">${crew.map((n,i)=>button("impact:priority:"+i,"",n,n,`aria-pressed="${L.habit===i}"`)).join("")}</div>
      <p class="ia-muted">${["Crews wait for your orders.","Crews fix shortages with the smallest energy bill.","Crews choose affordable repairs with the lowest emissions."][L.habit]}</p>
    </section>
    <section><h3>Compare local investments</h3>
      <p class="ia-muted">Each option shows its effect on top of current orders. ${label}</p>
      ${compare.length ? compare.slice(0,3).map(o=>card(L,o,kind)).join("") :
        `<p>There are no further upgrades to suggest right now.</p>${button("impact:town:"+city,"g-b","View "+AREA[city],"View "+esc(AREA[city]))}`}
    </section></div>
    <div class="ia-foot"><details><summary>How the comparison works</summary>
    <p>Built shows the annual result with completed projects. Ordered assumes all queued work is finished and running for a full year. Actual results depend on timing, budgets and available crews. The top meters use completed work. Warming also tracks the timing of construction. ${source[kind]}</p>
    <p>With all orders, energy costs ${pct(all.last.share,1)} of national income. ${kind==="life"?"The 99% goal uses cumulative income. The local projects show their effect on the current period.":""}</p></details>
    <div class="ia-links">
      <button type="button" class="g-b" data-do="why" data-v="${kind}" data-f="iaHistory">${ic("list",18)} ${L.S.log.length?"History and method":"About this meter"}</button>
      ${kind==="heat"?`<button type="button" class="g-b" data-do="earth" data-f="earth1">${ic("world",20)} Explore the Earth model</button>`:""}
    </div>
    </div>
  </div>`;
}
