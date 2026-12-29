// Power the coast. Dates, rewards and qualifying thresholds are game rules.
// The scenario borrows a normal mission's isolated live clock. It does not
// write to the saved game, change the national score or alter replay rules.
export const scenario = {
  id:'campaign', from:17, home:5, who:'mayor', shelf:'power', help:[], bell:false,
  more:0, years:15
};
export const deadlines = [2025, 2029, 2035];
export const targets = {sea:4, sun:7, homes:8, hydrogen:4, roads:8, cut:25, fleet:.75, supply:99};

// Piece IDs from pieces.js. Reuse the game's shelves and keep the first two
// commissioning deadlines within a single live construction ledger (2020s).
const orders = {
  sea:['power','k8'], sun:['power','k9'], homes:['homes','h4'],
  hydrogen:['ptx','k12'], roads:['travel','r4'], fleet:['ptx','k14']
};
const options = path => path.length===0 ? ['sea','sun']
  : path.length===1 ? ['homes','hydrogen']
  : path.length===2 ? [path[1]==='homes'?'roads':'fleet'] : [];

// Count sites, not orders. A nationwide order can cover several sites, and
// two orders at the same site never count as two towns. A moving or waiting
// crew contributes only to the preview, never to the win condition.
function installed(L, piece, planned) {
  const towns=new Set();
  for(const {job} of L.works){
    if(job.p.id===piece && job.state==='done')towns.add(job.a);
  }
  if(planned)for(const order of L.orders)for(const job of order.jobs){
    if(job.p.id===piece)towns.add(job.a);
  }
  return towns.size;
}

function measures(L, route, baseline, planned) {
  const row=(id,have)=>({id,have,target:targets[id],done:have>=targets[id]-1e-9});
  if(['sea','sun','hydrogen'].includes(route)){
    return [row(route,installed(L,orders[route][1],planned))];
  }
  // Both individual and district heat pumps qualify, as do electric
  // cars with diesel lorries and the fully electric transport upgrade.
  const pumps=h=>h===4 || h===8;
  if(route==='homes')return [row(route,L.stand(planned).h.filter(pumps).length)];
  // The same whole year at today's installed capacity as missions.js.
  const R=L.rate(planned).last;
  const totals=R.grid.reduce((v,g)=>({need:v.need+g.need,miss:v.miss+g.miss}),{need:0,miss:0});
  const supply=row('supply',totals.need>0?100*(1-totals.miss/totals.need):0);
  if(route==='roads'){
    const {h,r}=L.stand(planned);
    const towns=h.filter((heat,a)=>pumps(heat) && r[a]>=4).length;
    return [row(route,towns),row('cut',100*(1-R.co2.net/baseline)),supply];
  }
  // engine.js combines marine ammonia and e-fuels in "ships". Subtracting
  // ALL e-fuel output gives a conservative lower bound on ammonia delivered.
  // Fertiliser, ammonia nameplate capacity and e-fuels alone cannot qualify.
  return [row('fleet',Math.max(0,R.fuel.ships-R.fuel.efuel)),supply];
}

export function createCampaign(){
  const path=[], log=[];
  let choice=true, result='', baseline, rows=[], version='', year=2020, aid='', clock;
  const route=()=>path.at(-1), due=()=>deadlines[Math.min(log.length,deadlines.length-1)];
  function read(L){
    year=L.year;
    let finished=0;
    for(const entry of L.works)if(entry.job.state==='done')finished++;
    // The clock calls update each frame. Only evaluate the plan again when
    // an order, construction status or decade has changed.
    const stamp=[route(),L.S.t,L.rev,finished].join('/');
    if(version===stamp)return;
    version=stamp;
    rows=measures(L,route(),baseline,false);
    if(L.orders.length){
      const forecast=measures(L,route(),baseline,true);
      rows.forEach((r,i)=>{r.planned=forecast[i].have});
    }
  }
  function choose(id,L){
    if(!choice || result || !options(path).includes(id))return false;
    if(!path.length){clock=L;baseline=L.rate().last.co2.net}
    path.push(id);
    choice=false;
    read(L);
    return true;
  }
  // One decision for the entire run. These are the same two operations
  // as in party.js. Neither completes an order that is still in the queue.
  function assist(id,L){
    if(choice || result || aid || L!==clock)return false;
    if(id==='rush'){
      if(!L.rush())return false;
    }else if(id==='advance'){
      if(!(L.flow>0))return false;
      L.advance(1);
    }else return false;
    aid=id;
    return true;
  }
  // One event per stage. The controller stops the clock and opens the next
  // decision, so the player never pays for reading the next brief.
  function update(L){
    if(choice || result)return;
    read(L);
    if(year<=due()+1e-6 && rows.every(r=>r.done)){
      log.push({id:route(),year});
      if(route()==='sea')L.hire();
      if(route()==='sun')L.advance(1);
      if(log.length===deadlines.length){result='won';return result}
      // The final brief can show real starting conditions before the
      // player accepts it. The plant and town network carry straight over.
      if(log.length===2)rows=measures(L,options(path)[0],baseline,false);
      choice=true;
      return 'next';
    }
    if(year>=due()-1e-6){result='lost';return result}
  }
  return {
    choose,update,assist,
    get aid(){return aid},
    get working(){return clock?.crews.filter(c=>c.state==='work').length||0},
    get canAdvance(){return clock?.flow>0},
    get choice(){return choice},
    get options(){return choice?options(path):[]},
    get stage(){return Math.min(log.length+1,deadlines.length)},
    get deadline(){return due()},
    get route(){return route()},
    get shelf(){return orders[route()]?.[0]},
    get piece(){return orders[route()]?.[1]},
    get rows(){return rows},
    get log(){return log},
    get result(){return result},
    get year(){return year}
  };
}
