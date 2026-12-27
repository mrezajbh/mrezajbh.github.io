// A close-up mesh for the original rigged characters. Each curved edge is
// divided once, with its midpoint on a cubic fitted to the two tangent planes.
// Adjacent faces reuse the same point. Keep hard edges, props, very small
// features and seams between independent limbs as drawn by the artist.
export function sculpt(H,street=false){
  const {idx,n}=H;
  const bytes=new Uint8Array((n+idx.length)*16);
  bytes.set(H.points);
  const si=new Int8Array(bytes.buffer),pos=new Uint16Array(bytes.buffer);
  const normal=new Float32Array(3*n);
  for(let i=0;i<n;i++){
    let x=si[i*16+6]/127,y=si[i*16+7]/127;
    const z=1-Math.abs(x)-Math.abs(y);
    if(z<0){const u=x;x=(1-Math.abs(y))*(u<0?-1:1);y=(1-Math.abs(u))*(y<0?-1:1)}
    const l=1/Math.hypot(x,y,z);
    normal[3*i]=x*l;normal[3*i+1]=y*l;normal[3*i+2]=z*l;
  }
  const edges=new Map(),fine=new Uint32Array(idx.length*4);
  const min=((street?.046:.072)*8191/H.span)**2;
  let count=n,end=0;
  function midpoint(a,b){
    const key=a<b?a*n+b:b*n+a;
    const prev=edges.get(key);
    if(prev!==undefined)return prev;
    const i=16*a,j=16*b, u=8*a,v=8*b;
    const dx=pos[v]-pos[u],dy=pos[v+1]-pos[u+1],dz=pos[v+2]-pos[u+2];
    if(dx*dx+dy*dy+dz*dz<min)return -1;
    const p=a*3,q=b*3;
    const ax=normal[p],ay=normal[p+1],az=normal[p+2],bx=normal[q],by=normal[q+1],bz=normal[q+2];
    const dot=ax*bx+ay*by+az*bz;
    if(dot<.40||dot>.99975)return -1;
    const r=bytes[i+12],s=bytes[i+13],t=bytes[j+12],w=bytes[j+13];
    // Interpolate weights in a common pair of bones. The packed format
    // stores exactly two influences per vertex, including rigid points.
    let a0=r,a1=s,wa=bytes[i+14],wb=bytes[j+14];
    if(r===s||wa===255){
      wa=255;
      if(r===t)a1=w;
      else if(r===w){a1=t;wb=255-wb}
      else if(t===w||wb===255){a1=t;wb=0}
      else return -1;
    }else if(t===w||wb===255){
      if(t!==r&&t!==s)return -1;
      wb=t===r?255:0;
    }else if(t===s&&w===r)wb=255-wb;
    else if(t!==r||w!==s)return -1;
    const m=count++,o=m*16;
    const f=(ax*dx+ay*dy+az*dz)*.125,g=(bx*dx+by*dy+bz*dz)*.125;
    for(let d=0;d<3;d++){
      const z=(pos[u+d]+pos[v+d])*.5-f*normal[p+d]+g*normal[q+d];
      pos[8*m+d]=Math.max(0,Math.round(z));
    }
    // Octahedral normal encoding used by both character shaders.
    let x=ax+bx,y=ay+by,z=az+bz;
    const l=Math.abs(x)+Math.abs(y)+Math.abs(z);
    x/=l;y/=l;
    if(z<0){const u=x;x=(1-Math.abs(y))*(u<0?-1:1);y=(1-Math.abs(u))*(y<0?-1:1)}
    si[o+6]=Math.round(127*x);si[o+7]=Math.round(127*y);
    for(let d=8;d<12;d++)bytes[o+d]=Math.round((bytes[i+d]+bytes[j+d])*.5);
    bytes[o+12]=a0;bytes[o+13]=a1;bytes[o+14]=Math.round((wa+wb)*.5);
    edges.set(key,m);
    return m;
  }
  function tri(a,b,c){fine[end++]=a;fine[end++]=b;fine[end++]=c}
  function one(a,b,c,x){tri(a,x,c);tri(x,b,c)}
  function two(a,b,c,x,y){tri(x,b,y);tri(a,x,c);tri(x,y,c)}
  const ranges=new Map();
  for(const [name,start,length] of H.chunks){
    const first=end;
    for(let i=start;i<start+length;i+=3){
      const a=idx[i],b=idx[i+1],c=idx[i+2];
      const x=midpoint(a,b),y=midpoint(b,c),z=midpoint(c,a);
      if(x>=0&&y>=0&&z>=0){tri(a,x,z);tri(x,b,y);tri(z,y,c);tri(x,y,z)}
      else if(x>=0&&y>=0)two(a,b,c,x,y);
      else if(y>=0&&z>=0)two(b,c,a,y,z);
      else if(z>=0&&x>=0)two(c,a,b,z,x);
      else if(x>=0)one(a,b,c,x);
      else if(y>=0)one(b,c,a,y);
      else if(z>=0)one(c,a,b,z);
      else tri(a,b,c);
    }
    ranges.set(start,[first,end-first]);
  }
  return {points:bytes.slice(0,16*count),idx:fine.slice(0,end),ranges,n:count};
}
