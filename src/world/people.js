// The street pack was decimated for map scale. At eye level the pupils
// intersect their lids and several shoes have only the back of the heel
// left. Work on a private copy. The dialogue rig and its bones stay intact.
// The fourth colour byte on the crowd is a binary tint flag. Use some
// of the spare values below 255 to tag whole islands for the shader.
const FACE=32, HAIR=64, SHELL=96, SHOE=128, VEST=160, HAND=192, BIB=224;
export function tailor(H){
  const {idx,n}=H,root=new Uint32Array(n),size=new Uint16Array(n);
  for(let i=0;i<n;i++)root[i]=i;
  function find(i){
    while(root[i]!==i){root[i]=root[root[i]];i=root[i]}
    return i;
  }
  for(let i=0;i<idx.length;i+=3){
    const r=find(idx[i]);root[find(idx[i+1])]=r;root[find(idx[i+2])]=r;
  }
  for(let i=0;i<n;i++)size[find(i)]++;
  // Two boots made of elliptical sections per figure. Quantize with the
  // pack's original bounds so they share the instanced draw and shadows.
  const rings=[
    // height, centre along the foot, half width, half length, albedo
    [-4.91,-.21,.222,.535,31],[-4.856,-.21,.224,.535,37],
    [-4.835,-.21,.215,.53,69],[-4.77,-.21,.207,.51,72],
    [-4.70,-.18,.19,.464,82],[-4.62,-.06,.185,.347,79],
    [-4.56,.02,.195,.275,63],[-4.42,.02,.195,.251,50],
    [-4.40,.02,.144,.20,39]
  ];
  const slices=12,points=new Uint8Array((n+2*rings.length*slices*H.chunks.length)*16);
  points.set(H.points);
  const pos=new Uint16Array(points.buffer),norm=new Int8Array(points.buffer);
  const chunks=[],indices=[],omit=new Uint8Array(n),visited=new Uint8Array(n);
  let next=n;
  function boot(side,k){
    const start=next,bone=H.ib[side<0?'footR':'footL'];
    const work=k.startsWith('crew');
    for(let j=0;j<rings.length;j++){
      const [z,y,w,l,t]=rings[j];
      for(let i=0;i<slices;i++){
        const a=i*2*Math.PI/slices,c=Math.cos(a),s=Math.sin(a);
        const v=next++,o=v*16;
        const xyz=[side*.31+c*w*1.08,y+s*l,-4.91+(z+4.91)*.75];
        for(let d=0;d<3;d++)pos[v*8+d]=Math.round((xyz[d]-H.lo[d])*8191/H.span);
        const x1=c*l,y1=s*w,z1=j===0?.01:j===8?.55:j===4||j===5?.18:.02;
        const den=127/(Math.abs(x1)+Math.abs(y1)+z1);
        norm[o+6]=Math.round(x1*den);norm[o+7]=Math.round(y1*den);
        points.set([t,Math.round(t*(work?.70:.86)),Math.round(t*(work?.47:.79)),SHOE,bone,bone,255,0],o+8);
        if(j>0){
          const b=start+j*slices+(i+1)%slices;
          indices.push(v-slices,b-slices,b,v-slices,b,v);
        }
      }
    }
    for(let i=1;i<slices-1;i++)indices.push(start,start+i+1,start+i);
  }
  for(const [k,start,count] of H.chunks){
    const first=indices.length,vest=k==='crew1'||k==='crew2';
    for(let j=start;j<start+count;j++){
      const i=idx[j],s=size[find(i)],o=i*16,b=points[o+12];
      if(visited[i])continue;
      visited[i]=1;
      if(b===H.ib.head){
        // The separate eye pieces and brows are replaced by features
        // drawn onto the face in the same rest coordinates as the pores.
        if(s===17||s===10||s===9&&pos[8*i+2]*H.span/8191+H.lo[2]>.2||k==='woman2'&&s===28)omit[i]=1;
        else if(s===141)points[o+11]=FACE;
        else if(s===65&&vest)points[o+11]=SHELL;
        else if(s>=21&&s!==65&&points[o+11]===0)points[o+11]=HAIR;
      }else if(b===H.ib.footR||b===H.ib.footL)omit[i]=1;
      else if(b===H.ib.handR||b===H.ib.handL){
        if(s<=31)points[o+11]=HAND;
      }else if(vest&&s===31)omit[i]=1; // sew the strips onto the vest below
      else if(vest&&s===61){
        points[o+11]=VEST;
        const y=pos[8*i+1]*H.span/8191+H.lo[1];
        pos[8*i+1]=Math.round((1.12*y-.006-H.lo[1])*8191/H.span);
      }else if(k==='girl0'&&s===208)omit[i]=1;
      else if(k==='worker1'&&(s===30||s===31))omit[i]=1;
      else if(k==='worker1'&&s===171)points[o+11]=BIB;
      else if(s===171&&/^woman[012]$|^girl0$/.test(k)){
        // Keep the bottom of the blouse inside the skirt.
        const z=pos[8*i+2]*H.span/8191+H.lo[2];
        if(z< -2.35&&(b===H.ib.chest||b===H.ib.root)){
          for(let d=0;d<2;d++){
            const p=pos[8*i+d]*H.span/8191+H.lo[d];
            pos[8*i+d]=Math.round((p*(1-.36*(-2.35-z))-H.lo[d])*8191/H.span);
          }
        }
      }
      else if(s===23&&(k==='man2'||k==='man1'||k==='old3')&&points[o+8]>149&&points[o+11]===0){
        // The shirt under the jacket pokes through in the waist.
        const y=pos[8*i+1]*H.span/8191+H.lo[1];
        const z=pos[8*i+2]*H.span/8191+H.lo[2];
        if(z< -1.65)pos[8*i+1]=Math.round((.60*y-H.lo[1])*8191/H.span);
      }
    }
    // The child's decimated dress ends above the stockings. The longer
    // hem in the same rig is already weighted to both knees.
    // The short bob has lost its back at map resolution. Keep the
    // complete hair cap from the same head shape, leaving the tail off.
    if(k==='girl0'||k==='woman2'){
      const [from,len]=k==='girl0'?H.at.woman1:H.at.woman3;
      for(let j=from;j<from+len;j+=3)
        if(size[find(idx[j])]===111)indices.push(idx[j],idx[j+1],idx[j+2]);
    }
    for(let j=start;j<start+count;j+=3){
      const a=idx[j],b=idx[j+1],c=idx[j+2];
      if(!omit[a]&&!omit[b]&&!omit[c])indices.push(a,b,c);
    }
    boot(-1,k);boot(1,k);
    chunks.push([k,first,indices.length-first]);
  }
  const at=Object.fromEntries(chunks.map(([name,start,count])=>[name,[start,count]]));
  return {...H,points,n:next,m:indices.length,idx:Uint32Array.from(indices),chunks,at};
}

// Proportions of the original map rig put its face at a third of its
// height. Lengthen legs from the sole up, then scale about the neck. For
// the crowd this is applied before skinning, including each joint pivot.
export const FIT=`
vec3 stature(vec3 p,float head,float child,float seated){
 float leg=mix(1.47,1.20,child);
 float width=mix(.77,.78,child),chest=mix(1.13,1.16,child);
 float rise=mix(-4.96+1.96*leg,-2.95,seated);
 float torso=rise+(p.z+2.95)*chest;
 float height=mix(.45,.65,child);
 float neck=rise+1.92*chest;
 float z=p.z< -2.95?rise+(p.z+2.95)*leg:torso;
 z=mix(z,neck+(p.z+1.03)*height,head);
 return vec3(p.xy*mix(width,mix(.385,.555,child),head),z);
}
`;

// Widths below are in the unposed character's coordinates. Filter both
// the fibres and the small features against the camera's pixel footprint.
export const FABRIC=`
float bandAt(float dist,float width,float px){
 return 1.-smoothstep(width-px,width+px,abs(dist));
}
vec3 complexion(vec3 albedo,vec3 p,float px,inout float gloss){
 vec2 eye=vec2(abs(p.x)-.303,p.z+.022);
 float x=eye.x/.145,arc=max(0.,1.-x*x);
 float y=eye.y-.022*x-.014*arc;
 float fade=(1.-smoothstep(.05,.25,px))*smoothstep(.28,.56,-p.y);
 float pupil=length(vec2(eye.x,eye.y-.005));
 float aperture=max(abs(y)-.051*arc,abs(eye.x)-.145);
 float lid=1.-smoothstep(-px,px,aperture);
 vec3 sclera=vec3(.39,.34,.30)*(1.-.52*smoothstep(-.01,.07,y));
 vec3 iris=mix(vec3(.067,.041,.023),vec3(.012,.009,.007),smoothstep(.04,.073,pupil));
 iris*=1.-.87*bandAt(pupil,.036,px);
 vec3 eyes=mix(sclera,iris,bandAt(pupil,.074,px));
 eyes+=vec3(.68)*bandAt(length(eye-vec2(.018,.029)),.015,px);
 float brow=eye.y-.14+.041*x*x;
 float browMask=bandAt(brow,.028,px)*bandAt(x,1.18,px*5.);
 float lash=bandAt(y-.051*arc,.014,px)*bandAt(x,1.,px*5.);
 float orbit=exp(-dot(eye*vec2(4.,6.),eye*vec2(4.,6.)));
 vec3 skin=albedo*(1.-.45*orbit);
 skin=mix(skin,eyes,lid);
 skin*=1.-.84*max(lash,browMask);
 float lip=p.z+.543-.038*pow(min(1.,abs(p.x)*4.3),2.);
 float mouth=bandAt(p.x,.226,px);
 skin*=mix(vec3(1.),vec3(.84,.57,.60),mouth*bandAt(lip,.043,px));
 skin*=1.-.72*bandAt(lip,.012,px)*mouth;
 skin*=1.-.65*bandAt(length(vec2(abs(p.x)-.091,(p.z+.351)*1.6)),.026,px);
 gloss+=.43*lid*fade;
 return mix(albedo,skin,fade);
}
vec3 attire(vec3 p,vec3 pos,vec3 n,vec3 fibre,vec3 base,inout vec3 detail,inout float gloss){
 // Project in bind space. A sleeve carries the very same threads through
 // every swing and the normal frame follows the bent elbow or knee.
 vec3 dx=dFdx(p),dy=dFdy(p),axis=abs(cross(dx,dy));
 vec2 uv=axis.z>max(axis.x,axis.y)?p.xy:(axis.x>axis.y?p.yz:p.xz);
 vec3 micro;vec3 sampleRGB=swatch(11,uv*.87,micro);
 detail=.14*fibre+unpackRelief(pos,uv,n,micro.xy)*.65;
 float tone=dot(sampleRGB,vec3(.3,.55,.15));
 float grain=(uv.y+.29*uv.x)*137.;
 float fine=1.-smoothstep(1.,3.,fwidth(grain));
 float crease=p.z*22.+3.*sin(uv.x*8.+p.z*6.)+1.2*sin(uv.x*19.);
 float bend=exp(-8.*abs(p.z+3.82))+exp(-7.*abs(p.z+2.35));
 float fold=sin(crease)*bend*(1.-smoothstep(.6,2.1,fwidth(crease)));
 gloss+=.16*(1.-micro.b);
 return base*clamp(.65+.9*tone,.78,1.21)*(1.+.029*sin(grain)*fine+.15*fold);
}
`;
