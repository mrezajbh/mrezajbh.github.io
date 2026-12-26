// The realm of the game by the clock: which land belongs to the network of the player, and the crews of builders that travel through it.
// The border is a field of distances: above the middle inside, below it outside. The shaders draw the bright line, its glow and the old map outside from it (function realm in shaders.js).
import {berthOf} from "./port.js";
const W=400,H=387,X0=-190,X1=200,Y0=-172,Y1=205,CELL=(X1-X0)/W,DEEP=14,SEA=9;           // the box of the land, one cell, how deep the field is, how far the realm reaches over the sea
export{W as RW,H as RH};
// nearest distance to a marked cell, exact (Felzenszwalb and Huttenlocher 2012: lower envelope of parabolas), in cells
function distance(mark,who){
  const INF=1e9,n=Math.max(W,H),f=new Float32Array(n),v=new Int32Array(n),z=new Float32Array(n+1),D=new Float32Array(W*H),I=who&&new Int32Array(W*H);
  const line=(len,get,set)=>{let k=0;v[0]=0;z[0]=-INF;z[1]=INF;for(let q=0;q<len;q++)f[q]=get(q);for(let q=1;q<len;q++){let s;for(;;){const p=v[k];s=((f[q]+q*q)-(f[p]+p*p))/(2*q-2*p);if(s<=z[k]&&k>0)k--;else break}if(s<=z[k]){v[k]=q;z[k+1]=INF}else{k++;v[k]=q;z[k]=s;z[k+1]=INF}}k=0;for(let q=0;q<len;q++){while(z[k+1]<q)k++;const p=v[k];set(q,(q-p)*(q-p)+f[p],p)}};
  const D1=new Float32Array(W*H),I1=who&&new Int32Array(W*H);for(let c=0;c<W;c++)line(H,q=>mark[q*W+c]?0:1e7,(q,d,p)=>{D1[q*W+c]=d;if(I1)I1[q*W+c]=p*W+c});
  for(let r=0;r<H;r++)line(W,q=>D1[r*W+q],(q,d,p)=>{D[r*W+q]=Math.sqrt(d);if(I)I[r*W+q]=I1[r*W+p]});return who?[D,I]:D;
}
// areaD: the area of every point of the land (index.js), aw by ah; P, I: points (450 units to the full number) and triangles of the land of the neighbours
export function createRealm(areaD,aw,ah,P,I){
  const own=new Uint8Array(W*H),land=new Uint8Array(W*H);for(let r=0;r<H;r++)for(let c=0;c<W;c++)land[r*W+c]=own[r*W+c]=areaD[Math.min(ah-1,Math.round((r+.5)/H*ah-.5))*aw+Math.min(aw-1,Math.round((c+.5)/W*aw-.5))];
  const other=new Uint8Array(W*H),k=450/32767;for(let i=0;i<I.length;i+=3){const X=[0,1,2].map(j=>(P[I[i+j]*3]*k-X0)/CELL),Y=[0,1,2].map(j=>(Y1-P[I[i+j]*3+1]*k)/(Y1-Y0)*H),y0=Math.max(0,Math.floor(Math.min(...Y))),y1=Math.min(H-1,Math.ceil(Math.max(...Y)));
    for(let r=y0;r<=y1;r++){const L=[];for(let a=0,b=2;a<3;b=a++)if((Y[a]>r+.5)!==(Y[b]>r+.5))L.push(X[a]+(X[b]-X[a])*(r+.5-Y[a])/(Y[b]-Y[a]));if(L.length>1)for(let c=Math.max(0,Math.floor(Math.min(...L)));c<=Math.min(W-1,Math.ceil(Math.max(...L)));c++)other[r*W+c]=1}}
  {const[D,N]=distance(land.map(x=>x?1:0),true);for(let i=0;i<own.length;i++)if(!own[i]&&!other[i]&&D[i]*CELL<SEA)own[i]=land[N[i]];
    // water that the realm closes in belongs to it as well
    const out=new Uint8Array(W*H),Q=[];for(let c=0;c<W;c++)Q.push(c,(H-1)*W+c);for(let r=0;r<H;r++)Q.push(r*W,r*W+W-1);for(const i of Q)out[i]=1;while(Q.length){const i=Q.pop(),c=i%W;for(const j of[c?i-1:-1,c<W-1?i+1:-1,i-W,i+W])if(j>=0&&j<W*H&&!out[j]&&!own[j]){out[j]=1;Q.push(j)}}
    for(let i=0;i<own.length;i++)if(!own[i]&&!out[i]&&!other[i])own[i]=land[N[i]]}
  // the field for a set of areas, 0 to 255
  return function field(joined){
    const m=new Uint8Array(W*H),n=new Uint8Array(W*H);for(let i=0;i<m.length;i++){m[i]=own[i]&&joined[own[i]-1]?1:0;n[i]=1-m[i]}
    const a=distance(n),b=distance(m),f=new Float32Array(W*H),g=new Float32Array(W*H);for(let i=0;i<f.length;i++)f[i]=(m[i]?a[i]-.5:.5-b[i])*CELL;
    for(let t=0;t<2;t++){for(let r=0;r<H;r++)for(let c=0;c<W;c++){const i=r*W+c;g[i]=(f[c?i-1:i]+2*f[i]+f[c<W-1?i+1:i])/4}for(let r=0;r<H;r++)for(let c=0;c<W;c++){const i=r*W+c;f[i]=(g[r?i-W:i]+2*g[i]+g[r<H-1?i+W:i])/4}}
    return Uint8Array.from(f,x=>Math.max(0,Math.min(255,127.5+x/DEEP*127.5)));
  };
}
// the way of a crew from one town to another: over the roads (map.ways), and by ship where there is none
export function createRoutes(map,path){
  const ways=map.ways.map(w=>({a:w.a,b:w.b,L:[path(w.p,1)]})),known=new Map;
  const T=map.towns.map(t=>[t.c[0],t.c[1],t.c[2]]);
  // Copenhagen to Rønne: by ship out to the open sea in the south-east, and then through the small picture of Bornholm, which stands in a frame of its own
  const m=berthOf(map.towns[12].kai).map(x=>x*100),f=map.frame;ways.push({a:11,b:12,sea:true,L:[path([T[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),path([[f[0]+480,m[1]-650,0],[m[0]-420,m[1]-60,0],[m[0]-60,m[1],0]],1)]});for(const w of ways)w.len=w.L.reduce((c,x)=>c+x.len,0);
  return(a,b)=>{
    const key=a*16+b;if(known.has(key))return known.get(key);const D=T.map(()=>1e9),from=[],open=new Set([a]);D[a]=0;
    while(open.size){let q=-1;for(const x of open)if(q<0||D[x]<D[q])q=x;open.delete(q);if(q===b)break;for(const w of ways){const o=w.a===q?w.b:w.b===q?w.a:-1;if(o<0)continue;const d=D[q]+w.len;if(d<D[o]){D[o]=d;from[o]=[w,q];open.add(o)}}}
    const L=[];for(let q=b;q!==a&&from[q];q=from[q][1]){const w=from[q][0],back=w.b===from[q][1],l=w.L.map(p=>({p,back,sea:!!w.sea}));L.unshift(...(back?l.reverse():l))}const r={L,len:L.reduce((c,x)=>c+x.p.len,0)};known.set(key,r);return r;
  };
}
