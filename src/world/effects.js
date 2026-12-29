// Small, transient marks on the map. All times and positions are those of
// the displayed models. These lists never enter the simulation or a save.
export const PLANT=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|arc|pyro|split|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));

// Keep one footprint for a whole plant even when the tower, mill wheel and
// blades are separate meshes. A forest stands for a single planting too.
export function writeSites(items,dims,now,positions,times){
  let count=0,end=0;
  for(const [key,p] of items){
    if(count*4>=positions.length)break;
    if(p.t0<now-1.2||p.t1>0)continue;
    const match=PLANT.exec(key);
    if(!match||/^(mills|wb|ob|wmw)$/.test(match[1]))continue;
    const forest=match[1]==='wo';
    if(forest&&!key.endsWith('.0'))continue;
    const radius=forest?2.15:clamp(.42+dims(p.m)[1]*p.s,1.05,3.8);
    positions.set([p.x,p.y,p.z,radius],count*4);
    times.set([p.t0,p.t,p.t0>=1e8?1:0,p.seed],count*4);
    end=Math.max(end,p.t0+1.2);
    count++;
  }
  return {count,end};
}

// One ribbon per ship, bent towards its own route behind it. The model
// reverses away from the dock and turns around at the end of the harbour.
// Shorten the trail at both ends so it never jumps across the map.
export function wakeOf(ship,q,edge,radius,far,spot){
  if(ship.rest>0||edge<=0||!ship.v)return;
  const {s,v,p,quay,k}=ship,sign=Math.sign(v);
  const speed=Math.abs(v)*(quay?clamp(.16+s/5,0,1):1);
  const available=sign>0?s-(ship.s0||0):p.len-s;
  const hull=radius*k*(1+far)*edge;
  const span=Math.min(available,hull*(3.25+2.6*speed));
  if(span<hull*.62||hull<=0)return;
  const astern=quay&&sign>0&&s<4.2?-1:1;
  const x=Math.cos(ship.yaw)*astern,y=Math.sin(ship.yaw)*astern;
  const at=s-sign*span;
  const offset=(ship.o||0)*sign*(quay?clamp((at-2)/6,0,1):1);
  const old=spot(p,at,offset);
  const bend=clamp(((old[1]-q[1])*x-(old[0]-q[0])*y)/span,-.38,.38);
  const strength=clamp(speed,0,1)*edge*clamp(span/hull-.62,0,1);
  return {x,y,hull,span,bend,strength};
}
