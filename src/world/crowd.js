// The people on the map: small figures of the streets and the crews (one list for each kind, their steps are worked out by the graphics card), and the persons of the game,
// who are the same figures as in the windows of the page (actor.js) and move with the same bones. All of them are drawings: no figure stands for a counted number of people.
import {BufferAttribute,InterleavedBuffer,InterleavedBufferAttribute,BufferGeometry,InstancedBufferGeometry,InstancedBufferAttribute,DynamicDrawUsage,Vector4} from "three";
import * as S from "./shaders.js";
import {sculpt} from "./sculpt.js";
import {tailor} from "./people.js";
export {STAND,WALK,WORK,CHEER,DIG,WAVE,RIDE,CYCLE,SERVE} from "./folk.js";
const FLOOR=-4.96,TALL=6.2;                                            // the figures stand on this height and are about so tall, in their own units
// H: a figure file that actor.js has unpacked
export function createCrowd(H,{mesh,own,small,cast}){
  H=tailor(H);
  const fine=sculpt(H,true);
  const n=fine.n,P=fine.points,f=new Uint8Array(P.length),bone=H.bones.map(b=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]}[b]||[0,0,0]));f.set(P);
  // each point follows one limb: which one, how much of its upper and of its lower turn, and whether it leans with the body
  for(let i=0;i<n;i++){const o=i*16,w=P[o+14]/255,s=[0,0,0,0,0],l=[0,0,0,0,0];let up=0;for(const[b,k]of[[P[o+12],w],[P[o+13],1-w]]){const[m,,q]=bone[b];s[m]+=k;l[m]+=q*k;if(b>0&&b<9)up+=k}let m=0;for(let k=1;k<5;k++)if(s[k]>(m?s[m]:0))m=k;f[o+12]=m;f[o+13]=255*(m>2?Math.abs(s[3]-s[4]):s[m]);f[o+14]=255*l[m];f[o+15]=255*up}
  for(let o=0;o<P.length;o+=16)if(P[o+12]===H.ib.head)f[o+12]=5;
  const buf=new InterleavedBuffer(new Uint16Array(f.buffer),8),b8=new InterleavedBuffer(f,16),place=new InterleavedBufferAttribute(buf,3,0,true),i8=new InterleavedBuffer(new Int8Array(f.buffer),16),norm=new InterleavedBufferAttribute(i8,2,6,true),col=new InterleavedBufferAttribute(b8,4,8,true),limb=new InterleavedBufferAttribute(b8,4,12,false);
  const L=new Vector4(H.lo[0],H.lo[1],H.lo[2],H.span*65535/8191),M={},cap=small?90:150;
  for(const[k,start,count]of H.chunks){
    const g=new InstancedBufferGeometry(),J=H.joints[k],two=a=>{const b=new InstancedBufferAttribute(new Float32Array(cap*4),4);b.setUsage(DynamicDrawUsage);g.setAttribute(a,b);return b},y=(a,b)=>[(J[a+"R"][1]+J[a+"L"][1])/2,(J[a+"R"][2]+J[a+"L"][2])/2];
    const [offset,length]=fine.ranges.get(start);
    const indices=new (fine.n>65535?Uint32Array:Uint16Array)(count+length);
    indices.set(H.idx.subarray(start,start+count));indices.set(fine.idx.subarray(offset,offset+length),count);
    g.setIndex(new BufferAttribute(indices,1));
    g.setAttribute("position",place);g.setAttribute("aO",norm);g.setAttribute("aC",col);g.setAttribute("aB",limb);
    const m={c:0,g,P:two("iP"),R:two("iR"),A:two("iA")};m.m=mesh(g,own(S.FOLKV,S.FOLKF,{uL:{value:L},uJ:{value:new Vector4(...y("S"),...y("E"))},uK:{value:new Vector4(...y("H"),...y("K"))},uChild:{value:/girl|boy/.test(k)?1:0}}),1);g.instanceCount=0;m.m.visible=false;M[k]=m;
    // The depth material shares the animated pose, children included.
    if(cast)m.shadow=cast(g,m.m.material);
    // Reuse both sets of indices and instances. Spend the extra triangles
    // only where at least one nearby person has a readable silhouette.
    m.m.onBeforeRender=(renderer,scene,camera)=>{
      const a=m.P.array,p=camera.position;
      const scale=renderer.domElement.height*camera.projectionMatrix.elements[5]*TALL/(small?104:80);
      let near=false;
      for(let i=0;i<4*m.c;i+=4){
        if((p.x-a[i])**2+(p.y-a[i+1])**2+(p.z-a[i+2])**2<(a[i+3]*scale)**2){near=true;break}
      }
      g.setDrawRange(near?count:0,near?length:count);
    };
  }
  return{
    has:k=>!!M[k],kinds:Object.keys(M),
    clear(){for(const k in M)M[k].c=0},
    // a figure of the height h at a place; it looks along the direction yaw; act: what it does, f: how far it is with that
    add(k,x,y,z,h,yaw,act=0,f=0,c=[.6,.6,.6],light=13){const m=M[k];if(!m||m.c>=cap)return;const i=4*m.c++;m.P.array.set([x,y,z,h/TALL],i);m.R.array.set([Math.cos(yaw),Math.sin(yaw),f%6283.1853,act],i);m.A.array.set([c[0],c[1],c[2],light],i)},
    flush(){for(const k in M){const m=M[k];m.g.instanceCount=m.c;m.m.visible=m.c>0;if(m.shadow)m.shadow.visible=m.m.visible;if(m.c)for(const a of[m.P,m.R,m.A]){a.clearUpdateRanges();a.addUpdateRange(0,m.c*4);a.needsUpdate=true}}}
  };
}
// a person of the game. P: how it moves (class Person of actor.js)
export function createHero(P,{mesh,own,scene}){
  const H=P.H,g=H.map3d||=(()=>{const fine=sculpt(H),g=new BufferGeometry(),p=fine.points,u=new InterleavedBuffer(new Uint16Array(p.buffer,p.byteOffset,p.length/2),8),b=new InterleavedBuffer(p,16),s=new InterleavedBuffer(new Int8Array(p.buffer,p.byteOffset,p.length),16);
    const indices=new Uint32Array(H.idx.length+fine.idx.length);
    indices.set(H.idx);indices.set(fine.idx,H.idx.length);g.userData.ranges=fine.ranges;
    g.setAttribute("position",new InterleavedBufferAttribute(u,3,0,true));g.setAttribute("aO",new InterleavedBufferAttribute(s,2,6,true));g.setAttribute("aC",new InterleavedBufferAttribute(b,4,8,true));g.setAttribute("aB",new InterleavedBufferAttribute(b,4,12,false));g.setIndex(new BufferAttribute(indices,1));return g})();
  const B=new Float32Array(252),u={uL:{value:new Vector4(H.lo[0],H.lo[1],H.lo[2],H.span*65535/8191)},uB:{value:B},uAt:{value:new Vector4()},uTo:{value:new Vector4()}},m=own(S.HEROV,S.HEROF,u),parts=[0,1,2,3,4].map(()=>{const q=mesh(g,m,1);q.visible=false;return q});
  return{P,
    // the whole figure at a place, h tall, looking along yaw
    show(x,y,z,h,yaw,light,calm){P.matrices(calm).forEach((a,i)=>B.set(a,i*12));u.uAt.value.set(x,y,z,h/TALL);u.uTo.value.set(Math.cos(yaw),Math.sin(yaw),light,0);const L=P.parts();parts.forEach((q,i)=>{q.visible=!!L[i];if(L[i])q.range=L[i]})},
    // three draws the part of the triangles that is set on the shared points just before each part
    ready(){parts.forEach(q=>q.onBeforeRender=(renderer,scene,camera)=>{
      const [start,count]=q.range,p=camera.position,a=u.uAt.value;
      const pixels=renderer.domElement.height*camera.projectionMatrix.elements[5]*a.w*TALL;
      if(pixels>220*Math.hypot(p.x-a.x,p.y-a.y,p.z-a.z)){
        const [offset,length]=g.userData.ranges.get(start);
        g.setDrawRange(H.idx.length+offset,length);
      }else g.setDrawRange(start,count);
    })},
    hide(){parts.forEach(q=>q.visible=false)},gone(){parts.forEach(q=>scene.remove(q));m.dispose()}
  };
}
