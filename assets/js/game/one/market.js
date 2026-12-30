// One Denmark: the power market of one moment. Which stations run so that the bill of the whole country is smallest?
// Mathematics only: a flow of least cost over the regions (offers sorted by price, lines with a limit). Compared with the solver HiGHS in tests/one-market.test.mjs.
// of[a]: offers of region a, [[price, MW, index], …] sorted by price · need[a]: MW · links: [[a, b, MW], …] · lost: price of power that nobody can deliver
const INF=1e9,EPS=1e-9,HOP=.01;                                      // HOP: a hundredth of a euro for every line, so that power does not travel for nothing
export function market(of,need,links,lost){
  const n=need.length,ptr=new Int32Array(n),used=of.map(l=>new Float64Array(l.length)),left=Float64Array.from(need),flow=new Float64Array(links.length),miss=new Float64Array(n);
  const dist=new Float64Array(n),via=new Int32Array(n),seen=new Uint8Array(n),src=new Int32Array(n),near=Array.from({length:n},()=>[]);
  links.forEach(([a,b,c],i)=>{if(c>0){near[a].push([b,i,1]);near[b].push([a,i,-1])}});
  // first every region serves itself
  for(let a=0;a<n;a++){while(left[a]>EPS&&ptr[a]<of[a].length){const o=of[a][ptr[a]],q=Math.min(left[a],o[1]-used[a][ptr[a]]);used[a][ptr[a]]+=q;left[a]-=q;if(o[1]-used[a][ptr[a]]<EPS)ptr[a]++}miss[a]=left[a]}
  // the price of one MW more, and of one MW less, in a region
  const up=a=>{const l=of[a];let i=ptr[a];while(i<l.length&&l[i][1]-used[a][i]<EPS)i++;ptr[a]=i;return i<l.length?l[i][0]:lost};
  const down=a=>{if(miss[a]>EPS)return lost;const l=of[a];for(let i=Math.min(l.length-1,ptr[a]);i>=0;i--)if(used[a][i]>EPS)return l[i][0];return -INF};
  // then power moves from where it is cheapest to where it saves most, until no exchange saves anything
  if(links.length)for(let g=0;g<4000;g++){
    let best=1e-6,B=-1;for(let a=0;a<n;a++){dist[a]=up(a);via[a]=-1;seen[a]=0}
    for(;;){let v=-1;for(let a=0;a<n;a++)if(!seen[a]&&(v<0||dist[a]<dist[v]))v=a;if(v<0||dist[v]>=INF)break;seen[v]=1;
      for(const[b,i,s]of near[v]){if(seen[b])continue;const room=links[i][2]-s*flow[i];if(room>EPS&&dist[v]+HOP<dist[b]){dist[b]=dist[v]+HOP;via[b]=i*2+(s>0?0:1);src[b]=v}}}
    for(let a=0;a<n;a++){const d=down(a)-dist[a];if(via[a]>=0&&d>best){best=d;B=a}}
    if(B<0)break;
    let q=INF,a=B;while(via[a]>=0){const i=via[a]>>1,s=via[a]&1?-1:1;q=Math.min(q,links[i][2]-s*flow[i]);a=src[a]}
    const A=a,i0=ptr[A];q=Math.min(q,of[A][i0][1]-used[A][i0]);
    let j=-1;if(miss[B]>EPS)q=Math.min(q,miss[B]);else{const l=of[B];for(let i=Math.min(l.length-1,ptr[B]);i>=0;i--)if(used[B][i]>EPS){j=i;break}q=Math.min(q,used[B][j])}
    used[A][i0]+=q;if(j<0)miss[B]-=q;else{used[B][j]-=q;if(j<ptr[B])ptr[B]=j}
    a=B;while(via[a]>=0){const i=via[a]>>1,s=via[a]&1?-1:1;flow[i]+=s*q;a=src[a]}
  }
  // the price of a region: the next MW that can reach it
  const price=Float64Array.from({length:n},(_,a)=>miss[a]>EPS?lost:up(a));
  for(let k=0;k<n;k++){let ch=false;links.forEach(([a,b,c],i)=>{if(c-flow[i]>EPS&&price[a]+HOP<price[b]){price[b]=price[a]+HOP;ch=true}if(c+flow[i]>EPS&&price[b]+HOP<price[a]){price[a]=price[b]+HOP;ch=true}});if(!ch)break}
  return{price,used,miss,flow}}
