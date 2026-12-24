// Gradient boosted regression trees (Friedman 2001) in plain JavaScript. Values are sorted into at most 32 bins first.
export const BINS=32;
// edges of the bins of every column, from the sorted values
export function edges(rows,F){
  const n=rows.length/F,out=[];
  for(let f=0;f<F;f++){
    const v=new Float32Array(n);for(let i=0;i<n;i++)v[i]=rows[i*F+f];v.sort();const e=[];
    for(let b=1;b<BINS;b++){const x=v[Math.min(n-1,Math.floor(b*n/BINS))],y=e.length?e[e.length-1]:v[0];if(x>y)e.push(x)}
    out.push(e);                                    // bin = number of edges that are not above the value
  }
  return out;
}
export function bin(rows,F,E){const n=rows.length/F,o=new Uint8Array(rows.length);for(let f=0;f<F;f++){const e=E[f];for(let i=0;i<n;i++){const x=rows[i*F+f];let a=0,b=e.length;while(a<b){const m=(a+b)>>1;if(e[m]<=x)a=m+1;else b=m}o[i*F+f]=a}}return o}
// a small generator of random numbers, so that the same data give the same trees
export function dice(seed=1){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
export function train(X,F,y,{trees=200,depth=5,rate=.08,part=.5,least=20,seed=1}={}){
  const n=y.length,R=dice(seed);let base=0;for(let i=0;i<n;i++)base+=y[i]/n;
  const g=new Float32Array(n),node=new Int32Array(n),T=[],leaves=2**depth;for(let i=0;i<n;i++)g[i]=y[i]-base;
  const S=new Float64Array(leaves*F*BINS),C=new Int32Array(leaves*F*BINS),use=[];
  for(let k=0;k<trees;k++){
    use.length=0;for(let i=0;i<n;i++)if(R()<part)use.push(i);
    const size=2**(depth+1)-1,f=new Int16Array(size).fill(-1),b=new Uint8Array(size),v=new Float32Array(size);node.fill(0);
    for(let d=0;d<depth;d++){
      const first=2**d-1,w=2**d;S.fill(0,0,w*F*BINS);C.fill(0,0,w*F*BINS);
      for(const i of use){const m=node[i]-first;if(m<0)continue;const gi=g[i],o=m*F*BINS,r=i*F;for(let j=0;j<F;j++){const q=o+j*BINS+X[r+j];S[q]+=gi;C[q]++}}
      for(let m=0;m<w;m++){
        if(d&&f[(first+m-1)>>1]<0)continue;let s=0,c=0;for(let q=0;q<BINS;q++){s+=S[m*F*BINS+q];c+=C[m*F*BINS+q]}
        if(c<2*least)continue;const was=s*s/c;let best=1e-9,bf=-1,bb=0;
        for(let j=0;j<F;j++){let a=0,p=0;const o=(m*F+j)*BINS;for(let q=0;q<BINS-1;q++){a+=S[o+q];p+=C[o+q];if(p<least)continue;if(c-p<least)break;const x=a*a/p+(s-a)*(s-a)/(c-p)-was;if(x>best){best=x;bf=j;bb=q}}}
        if(bf>=0){f[first+m]=bf;b[first+m]=bb}
      }
      for(let i=0;i<n;i++){const m=node[i];if(m<first)continue;if(f[m]>=0)node[i]=2*m+(X[i*F+f[m]]<=b[m]?1:2)}
    }
    const s=new Float64Array(size),c=new Int32Array(size);for(const i of use){s[node[i]]+=g[i];c[node[i]]++}
    for(let m=0;m<size;m++)if(c[m])v[m]=rate*s[m]/c[m];
    for(let i=0;i<n;i++)g[i]-=v[node[i]];T.push({f,b,v});
  }
  return{base,trees:T};
}
export function predict(M,X,F,i){let s=M.base;const r=i*F;for(const{f,b,v}of M.trees){let m=0;while(m<f.length&&f[m]>=0)m=2*m+(X[r+f[m]]<=b[m]?1:2);s+=v[m]}return s}
export const all=(M,X,F)=>Float32Array.from({length:X.length/F},(_,i)=>predict(M,X,F,i));
// share of the spread that the model explains
export function r2(y,p){let m=0,a=0,b=0;for(const x of y)m+=x/y.length;for(let i=0;i<y.length;i++){a+=(y[i]-p[i])**2;b+=(y[i]-m)**2}return 1-a/b}
// how much worse the model gets when the columns of a group are mixed among the games (Breiman 2001), as a part of the spread
export function worth(M,X,F,y,group,seed=7){
  const n=y.length,R=dice(seed),q=Int32Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(R()*(i+1));[q[i],q[j]]=[q[j],q[i]]}
  const Z=X.slice();for(let i=0;i<n;i++)for(const j of group)Z[i*F+j]=X[q[i]*F+j];return r2(y,all(M,X,F))-r2(y,all(M,Z,F));
}
