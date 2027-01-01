// Whose station it is, on the map of the main game: a ring on the ground around each station, in the colour and the shape of its company.
// A model stands for many megawatts (look.js), so the models of a kind in a town are shared out among its companies by what each of them has there. This is a drawing; the game does not read it.

// own: what each company has (the fifth: what belongs to nobody); n: how many models there are. Answers a company for each model, -1 for nobody.
// First everybody who has something gets one, the largest first, then each further model goes to whoever has the most for one model more
export function shareOut(n,own){
  const k=own.map(()=>0),has=own.map((g,c)=>c).filter(c=>own[c]>1e-9).sort((a,b)=>own[b]-own[a]||a-b);
  if(!has.length)return new Array(n).fill(-1);
  for(let i=0;i<n;i++)k[i<has.length?has[i]:has.reduce((b,c)=>own[c]/(2*k[c]+1)>own[b]/(2*k[b]+1)?c:b)]++;
  return k.flatMap((m,c)=>new Array(m).fill(c<4?c:-1));
}
// writes the company of each standing site (buildings.js) into it: site.co. whose(kind, town): what each company has there, or nothing
export function ownersOf(sites,whose){
  const by=new Map();
  for(const s of sites){s.co=undefined;if(s.plant.t0>=1e8||s.local)continue;if(!by.has(s.id))by.set(s.id,[]);by.get(s.id).push(s)}
  for(const L of by.values()){
    const own=whose(L[0].kind,L[0].town);if(!own)continue;
    const no=s=>+s.key.slice(s.key.indexOf(".")+1)||0;
    L.sort((a,b)=>no(a)-no(b));shareOut(L.length,Array.from(own)).forEach((c,i)=>{L[i].co=c});
  }
}
// the rings as they are drawn: place and half width, and the company, the town and the time at which the station stands
export function writeOwners(sites,dims,P,Q){
  let n=0;
  for(const s of sites){
    if(!(s.co>=0)||4*n>=P.length)continue;const p=s.plant,wide=s.kind==="forest"?2.2:Math.min(3.1,Math.max(.62,dims(p.m)[1]*p.s*1.16+.16));
    P.set([p.x,p.y,p.z,wide],4*n);Q.set([s.co,p.t,p.t0,p.a||0],4*n);n++;
  }
  return n;
}
