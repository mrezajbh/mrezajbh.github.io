// A small kit for models that the page builds itself: blocks, round bodies, tubes and flat faces. They join the packed models of the map:
// position / 8 in 16 bits, normal in two bytes, colour of the palette, kind of surface, shade. x is forward, z is up.
export function kit(H,A){
  const P=[],N=[],C=[],K=[],S=[],U=[],I=[],v0=A["m.P"].length/3,i0=A["m.I"].length,q=x=>Math.round(x/8*32767);
  const quad=(p,n,c,k,s)=>{const b=v0+P.length/3;for(const[i,x]of p.entries()){P.push(q(x[0]),q(x[1]),q(x[2]));N.push(n[0]*127,n[1]*127);C.push(c);K.push(k);S.push(s[i]);U.push(0,0)}I.push(b,b+1,b+2,b,b+2,b+3)};
  // a block: x, y and z from and to, colour, kind of surface; t = how much smaller the top is
  const box=(x0,x1,y0,y1,z0,z1,c,k=0,t=0,dark=150)=>{const X0=x0+t,X1=x1-t,Y0=y0+t,Y1=y1-t,s=[dark,dark,245,245];
    quad([[x0,y0,z0],[x1,y0,z0],[X1,Y0,z1],[X0,Y0,z1]],[0,-1],c,k,s);quad([[x1,y0,z0],[x1,y1,z0],[X1,Y1,z1],[X1,Y0,z1]],[1,0],c,k,s);quad([[x1,y1,z0],[x0,y1,z0],[X0,Y1,z1],[X1,Y1,z1]],[0,1],c,k,s);quad([[x0,y1,z0],[x0,y0,z0],[X0,Y0,z1],[X0,Y1,z1]],[-1,0],c,k,s);quad([[X0,Y0,z1],[X1,Y0,z1],[X1,Y1,z1],[X0,Y1,z1]],[0,0],c,k,[255,255,255,255])};
  const oct=([x,y,z])=>{const l=Math.abs(x)+Math.abs(y)+Math.abs(z);x/=l;y/=l;return z>=0?[x,y]:[(1-Math.abs(y))*(x<0?-1:1),(1-Math.abs(x))*(y<0?-1:1)]};
  // a band of faces between two closed rows of n points each; neighbours share their points. at(i, row) = [place, normal, shade]
  const band=(n,at,c,k)=>{const b=v0+P.length/3;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const[p,e,s]=at(i,r);P.push(q(p[0]),q(p[1]),q(p[2]));N.push(e[0]*127,e[1]*127);C.push(c);K.push(k);S.push(s);U.push(0,0)}for(let i=0;i<n;i++){const j=(i+1)%n;I.push(b+i,b+j,b+n+j,b+i,b+n+j,b+n+i)}};
  let model=0;const make=(n,f)=>{const a=model=i0+I.length;f();H.models[n]={i:[a,i0+I.length-a],f:[40,20]}};
  // Extend a packed mesh without duplicating its vertices or adding a draw call.
  const decorate=(n,details)=>{
    const m=H.models[n],[start,count]=m.i,offset=i0+I.length;
    for(let i=start;i<start+count;i++)I.push(i<i0?A["m.I"][i]:I[i-i0]);
    details();
    m.i=[offset,i0+I.length-offset];
  };
  const hue=h=>{const i=H.pal.indexOf(h);return i<0?H.pal.push(h)-1:i};
  // four corners in any place, seen from the side from which they run against the clock
  const face=(p,c,k=0,s=235)=>{const a=p[0],b=p[1],d=p[3],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];quad(p,oct([u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]),c,k,[s,s,s,s])};
  // a round surface has a normal at each corner: L = rings [radius, height, colour] from below, x, y, z = place, sx, sy = how wide along x and y
  const round=(L,{x=0,y=0,z=0,f=1,n=12,k=0,sx=1,sy=1,col}={})=>{
    const nr=L.map((_,j)=>{const a=L[Math.max(0,j-1)],b=L[Math.min(L.length-1,j+1)],r=b[1]-a[1],u=a[0]-b[0],l=Math.hypot(r,u)||1;return[r/l,u/l]});
    if(!col){for(let j=0;j<L.length-1;j++)band(n,(i,r)=>{const m=j+r,a=i/n*6.28319;return[[x+f*sx*L[m][0]*Math.cos(a),y+f*sy*L[m][0]*Math.sin(a),z+f*L[m][1]],oct([nr[m][0]*Math.cos(a)/sx,nr[m][0]*Math.sin(a)/sy,nr[m][1]+1e-4]),z+f*L[m][1]<.03?170:245]},L[j][2],Array.isArray(k)?k[j]:k);return}
    for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const A=[i/n*6.28319,(i+1)/n*6.28319],at=(a,m)=>[x+f*sx*L[m][0]*Math.cos(a),y+f*sy*L[m][0]*Math.sin(a),z+f*L[m][1]],no=(a,m)=>oct([nr[m][0]*Math.cos(a)/sx,nr[m][0]*Math.sin(a)/sy,nr[m][1]+1e-4]),c=col?col(j,(A[0]+A[1])/2):L[j][2];
      const b=v0+P.length/3,o=[[A[0],j],[A[1],j],[A[1],j+1],[A[0],j+1]];for(const[a,m]of o){P.push(...at(a,m).map(q));const e=no(a,m);N.push(e[0]*127,e[1]*127);C.push(c);K.push(Array.isArray(k)?k[j]:k);S.push(z+f*L[m][1]<.03?170:245);U.push(0,0)}I.push(b,b+1,b+2,b,b+2,b+3)}
  };
  // a tube along x (0), y (1) or z (2) from the point p: radius at both ends, length, colour; cap = colour of its ends
  const tube=(ax,p,r0,r1,l,c,{n=10,k=0,cap=c}={})=>{const at=(a,r,h)=>{const o=[0,0,0];o[ax]=h;o[(ax+1)%3]=r*Math.cos(a);o[(ax+2)%3]=r*Math.sin(a);return[p[0]+o[0],p[1]+o[1],p[2]+o[2]]},no=a=>{const o=[0,0,0];o[(ax+1)%3]=Math.cos(a);o[(ax+2)%3]=Math.sin(a);return oct(o)},end=s=>{const o=[0,0,0];o[ax]=s;return oct(o)};
    band(n,(i,r)=>{const w=i/n*6.28319;return[at(w,r?r1:r0,r?l:0),no(w),225]},c,k);
    for(const[r,h,s]of[[r0,0,-1],[r1,l,1]]){if(cap<0||r<1e-4)continue;const b0=v0+P.length/3,e=end(s);for(let i=0;i<n;i++){P.push(...at(i/n*6.28319,r,h).map(q));N.push(e[0]*127,e[1]*127);C.push(cap);K.push(0);S.push(235);U.push(0,0)}for(let i=1;i<n-1;i++)s>0?I.push(b0,b0+i,b0+i+1):I.push(b0,b0+i+1,b0+i)}};
  // a round bar between two points in any direction
  const rod=(a,b,r,c,n=5,r1=r,kind=0)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1;d.forEach((x,i)=>d[i]=x/l);const e=Math.abs(d[2])<.9?[0,0,1]:[1,0,0],X=(p,o)=>[p[1]*o[2]-p[2]*o[1],p[2]*o[0]-p[0]*o[2],p[0]*o[1]-p[1]*o[0]],u=X(e,d),m=Math.hypot(...u);u.forEach((x,i)=>u[i]=x/m);const v=X(d,u);
    band(n,(i,m)=>{const w=i/n*6.28319,C0=Math.cos(w),S0=Math.sin(w),N0=[0,1,2].map(j=>u[j]*C0+v[j]*S0),p=m?b:a,q0=m?r1:r;return[N0.map((x,j)=>p[j]+x*q0),oct(N0),235]},c,kind)};
  // tips the model that is being made backwards and puts it on the ground again
  const lean=w=>{const c=Math.cos(w),s=Math.sin(w),at=I[model-i0]-v0;let low=1e9;for(let i=at;i<P.length/3;i++){const x=P[3*i],z=P[3*i+2];P[3*i]=Math.round(x*c-z*s);P[3*i+2]=Math.round(x*s+z*c);low=Math.min(low,P[3*i+2]);
      let a=N[2*i]/127,b=N[2*i+1]/127,d=1-Math.abs(a)-Math.abs(b);if(d<0)[a,b]=[(1-Math.abs(b))*(a<0?-1:1),(1-Math.abs(a))*(b<0?-1:1)];const e=oct([a*c-d*s,b,a*s+d*c]);N[2*i]=e[0]*127;N[2*i+1]=e[1]*127}for(let i=at;i<P.length/3;i++)P[3*i+2]-=low};
  function done(){
    // The packed map fits in 16 bits. Keep its file format and widen just
    // the in-memory element array when street furniture exceeds that range.
    const Index=v0+P.length/3>65535?Uint32Array:Uint16Array;
    const join=(n,T,x)=>{const o=new T(A[n].length+x.length);o.set(A[n]);o.set(x,A[n].length);A[n]=o};
    join("m.P",Int16Array,P);join("m.N",Int8Array,N);join("m.C",Uint8Array,C);join("m.K",Uint8Array,K);join("m.S",Uint8Array,S);join("m.U",Int8Array,U);join("m.I",Index,I);
  }
  return{P,N,C,K,S,U,I,v0,q,oct,quad,box,face,round,tube,rod,make,decorate,lean,hue,done};
}
