// Same coordinate system and material atlas as the packed plant, Z up.
import {harbor} from './plant-harbor.js';
import {storage} from './plant-storage.js';
import {compute} from './plant-compute.js';
import {crew} from './plant-crew.js';

const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const unit=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const tau=2*Math.PI;

// Batch primitives by area. Reuse the plant's octahedral normals, shadow pass,
// material palette and day/night lighting attributes. No model file per stop.
export function geometry(palette,scale,stop){
  const P=[],N=[],M=[],D=[],L=[],colors=new Map();
  function material(color){
    if(colors.has(color))return colors.get(color);
    const glow=color.endsWith('!'),paint=color.slice(1,7);
    const col=paint.match(/../g).map(c=>(parseInt(c,16)/255)**2.2);
    const silver=Math.max(...col)-Math.min(...col)<.12 && col[0]>.2;
    const id=palette.push({name:silver?'satin':'white',cls:glow?'glow':'solid',s:1.75,
      col,rough:silver?.35:.49,metal:silver?.31:.05,coat:.1})-1;
    colors.set(color,id);return id;
  }
  function tri(a,b,c,color){
    const normal=cross(sub(b,a),sub(c,a)),length=Math.hypot(...normal);
    if(length<1e-10)return;
    const [x,y,z]=normal.map(n=>n/length),l=Math.abs(x)+Math.abs(y)+Math.abs(z);
    const u=z>=0?x/l:(1-Math.abs(y)/l)*(x<0?-1:1);
    const v=z>=0?y/l:(1-Math.abs(x)/l)*(y<0?-1:1);
    const id=material(color);
    for(const p of [a,b,c]){
      P.push(p[0]/scale,p[1]/scale,p[2]/scale);
      N.push(Math.round(u*127),Math.round(v*127));M.push(id,stop);
      const up=1+.22*z,base=p[2]<.075?.86:1;
      const server=p[0]>12.6&&p[1]<-1.6&&p[1]>-7.5&&p[2]<1.9;
      const light=server?1:.73+.27*Math.max(0,Math.sin(p[0]*2.6+p[1]*.92));
      D.push(Math.round(147*base*up),127,85);
      L.push(Math.round((server?77:49)*base*up*light),server?104:116,87);
    }
  }
  const quad=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
  function box([x,y,z],[dx,dy,dz],color,[rx=0,ry=0,rz=0]=[]){
    const a=Math.sin(rx),b=Math.cos(rx),c=Math.sin(ry),d=Math.cos(ry),e=Math.sin(rz),f=Math.cos(rz);
    const p=[];
    for(let i=0;i<8;i++){
      const u=(i&1?.5:-.5)*dx,v=(i&2?.5:-.5)*dy,w=(i&4?.5:-.5)*dz;
      const j=b*v-a*w,k=a*v+b*w,h=d*u+c*k;
      p.push([x+f*h-e*j,y+e*h+f*j,z+d*k-c*u]);
    }
    for(const [i,j,k,l] of [[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]])
      quad(p[i],p[j],p[k],p[l],color);
  }
  function rod(a,b,r,color,n=10,end=r){
    const delta=sub(b,a);
    if(Math.hypot(...delta)<1e-8)return;
    const axis=unit(delta),u=unit(cross(axis,Math.abs(axis[2])<.9?[0,0,1]:[0,1,0])),v=cross(axis,u);
    let p,q;
    for(let i=0;i<=n;i++){
      const angle=tau*i/n,vec=u.map((x,j)=>x*Math.cos(angle)+v[j]*Math.sin(angle));
      const s=a.map((x,j)=>x+r*vec[j]),t=b.map((x,j)=>x+end*vec[j]);
      if(i){quad(p,s,t,q,color);tri(a,s,p,color);tri(b,q,t,color)}
      p=s;q=t;
    }
  }
  return {box,rod,tri,finish:()=>({P:new Float32Array(P),N:new Int8Array(N),M:new Uint16Array(M),D:new Uint8Array(D),L:new Uint8Array(L)})};
}

export function cooling({box,rod}){
  const steel='#becbd4',ink='#273644',blue='#1889e7',copper='#df7843';
  for(const [x,y,color] of [[16.04,-6.98,blue],[16.21,-6.67,copper]]){
    rod([x,-4.5,1.9],[x,-4.5,2.1],.045,color);
    rod([x,-4.5,2.1],[x,y,2.1],.045,color);
    rod([13.14,y,2.1],[17.31,y,2.1],.066,color);
    for(const p of [13.3,14.55,15.95,17.2]){
      rod([p,y,2.1],[p,y,2.31],.04,color);
      rod([p,y,2.31],[p,-6.22,2.31],.04,color);
      rod([p,-6.52,2.31],[p,-6.46,2.31],.069,steel);
    }
  }
  for(const x of [13.94,16.56]){
    box([x,-4.49,2.35],[2.12,3.8,.56],ink);
    for(const s of [-1,1]){
      for(let i=0;i<8;i++)box([x+s*1.065,-4.49,2.12+i*.063],[.04,3.7,.023],steel);
      for(const y of [-6.32,-5.11,-3.87,-2.66])box([x+s*1.07,y,2.28],[.08,.085,.76],steel);
      for(let i=0;i<9;i++)box([x,-4.49+s*1.91,2.12+i*.058],[2.1,.035,.02],steel);
    }
    box([x,-4.49,2.64],[2.21,3.9,.12],'#dde4e7');
    for(const u of [x-.53,x+.53])for(let i=0;i<4;i++){
      const y=-5.92+i*.95;
      rod([u,y,2.69],[u,y,2.82],.45,steel,24);
      rod([u,y,2.82],[u,y,2.83],.405,ink,24);
      rod([u,y,2.83],[u,y,2.89],.087,steel,10);
      for(let j=0;j<7;j++){
        const a=tau*j/7;
        box([u+.22*Math.cos(a),y+.22*Math.sin(a),2.849],[.315,.096,.026],'#687d8b',[.28,0,a+.16]);
      }
      for(let j=-2;j<=2;j++)box([u+j*.13,y,2.884],[.012,Math.sqrt(.7-.0676*j*j),.014],ink);
    }
  }
}

function platform({box,rod}){
  box([15.25,-1.375,-.475],[6,14.75,.95],'#727f87');
  box([15.25,-1.375,-.026],[6,14.75,.052],'#b3babc');
  box([15.25,-7.76,.006],[6,.86,.012],'#596470');
  for(let i=0;i<7;i++)box([12.58+i*.82,-7.76,.014],[.42,.022,.005],'#f4e3ba');
  for(const y of [-8.51,-1.19,5.88]){
    for(const z of [.12,.22])rod([12.38,y,z],[18.14,y,z],.011,'#e5af55',6);
    for(let i=0;i<11;i++)rod([12.4+i*.57,y,0],[12.4+i*.57,y,.23],.014,'#707a88',6);
  }
  box([3,-12,-.551],[30.5,6.5,.79],'#164e67');
  for(const x of [-12.24,18.24])box([x,-12,-.54],[.02,6.5,.82],'#235472');
  box([3,-15.248,-.54],[30.5,.01,.82],'#235472');
}

export function campus(H){
  const make=(fn,key)=>{const g=geometry(H.pal,H.sc,H.stn.indexOf(key));fn(g);return g.finish()};
  const extension=[make(platform,'site'),make(storage,'power'),make(compute,'power'),make(cooling,'hx'),make(harbor,'fuel'),make(crew,'pem')];
  const water=geometry(H.pal,H.sc,0),a=[-12.25,-15.25,-.13],b=[18.25,-15.25,-.13],c=[18.25,-8.75,-.13],d=[-12.25,-8.75,-.13];
  water.tri(a,b,c,'#105277');water.tri(a,c,d,'#105277');
  return {extension,water:water.finish()};
}
