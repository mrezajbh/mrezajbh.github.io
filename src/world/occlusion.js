// Screen-space contact shading for the town and street cameras. In the national
// view the mesh AO and the baked landscape occlusion already cover this scale.
import {BufferAttribute,BufferGeometry,DepthTexture,GLSL3,Mesh,RawShaderMaterial,
  Scene,Vector2,Vector4,WebGLRenderTarget} from "three";

const shader=`precision highp float;precision highp sampler2D;
uniform sampler2D colour,depth;
uniform vec2 pixel,planes;uniform vec4 proj;
uniform float strength;out vec4 o;
vec3 positionAt(vec2 uv){
 float d=textureLod(depth,uv,0.).r,z=planes.x/(1.-d*planes.y);
 return vec3(((2.*uv-1.)+proj.zw)*proj.xy,-1.)*z;
}
void main(){
 vec2 uv=gl_FragCoord.xy*pixel;
 vec3 c=texture(colour,uv).rgb,p=positionAt(uv);
 if(-p.z>135.||-p.z>planes.x/(1.-planes.y)*.995){o=vec4(c,1.);return;}
 // Use the shallower difference on both axes at silhouettes. Screen-space
 // derivatives there would otherwise create a dark border around each roof.
 vec3 l=p-positionAt(uv-vec2(pixel.x,0)),r=positionAt(uv+vec2(pixel.x,0))-p;
 vec3 b=p-positionAt(uv-vec2(0,pixel.y)),t=positionAt(uv+vec2(0,pixel.y))-p;
 vec3 n=cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t);
 n*=inversesqrt(max(1.e-19,dot(n,n)));
 float stepSize=-2.*p.z*proj.y*pixel.y;
 float radius=clamp(stepSize*16.,.18,.68);
 float radiusPx=clamp(radius/stepSize,2.,32.);
 float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 vec2 direction=vec2(cos(angle),sin(angle));float occ=0.;
 for(int i=0;i<TAPS;i++){
   float w=(float(i)+.7)/float(TAPS);
   vec2 shift=round((1.+w*w*radiusPx)*direction);
   vec3 d=positionAt(uv+pixel*shift)-p;
   float dd=dot(d,d);
   float vis=max(0.,dot(n,d)*inversesqrt(max(dd,1.e-9))-.12);
   occ+=vis*(1.-smoothstep(.10,1.,dd/(radius*radius)));
   direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
 }
 float ao=min(.29,1.13*occ/float(TAPS))*strength*(1.-smoothstep(75.,135.,-p.z));
 o=vec4(c*(1.-ao*vec3(1.,.96,.89)),1.);
}`;

export function createOcclusion(R,small){
  const u={colour:{value:null},depth:{value:null},pixel:{value:new Vector2()},
    planes:{value:new Vector2()},proj:{value:new Vector4()},strength:{value:1}};
  const quad=new BufferGeometry(),screen=new Scene(),size=new Vector2();
  quad.setAttribute("position",new BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  const m=new Mesh(quad,new RawShaderMaterial({glslVersion:GLSL3,uniforms:u,defines:{TAPS:small?8:14},
    depthTest:false,depthWrite:false,vertexShader:"in vec3 position;void main(){gl_Position=vec4(position,1.);}",fragmentShader:shader}));
  m.frustumCulled=false;screen.add(m);
  let frame;
  return function render(scene,cam,d,quality){
    R.getDrawingBufferSize(size);
    const {x:w,y:h}=size,px=w*h;
    // Keep offscreen memory bounded on HiDPI displays.
    if(!quality||d>115||px>(small?2200000:6200000)){
      if(!quality&&frame){frame.dispose();frame=null;u.colour.value=u.depth.value=null}
      R.render(scene,cam);return;
    }
    const aa=px>3400000?0:small||px>2100000?2:4;
    if(!frame||frame.samples!==aa){
      frame?.dispose();
      frame=new WebGLRenderTarget(w,h,{depthTexture:new DepthTexture(w,h),samples:aa});
    }
    frame.setSize(w,h);
    const e=cam.projectionMatrix.elements;
    u.colour.value=frame.texture;u.depth.value=frame.depthTexture;
    u.pixel.value.set(1/w,1/h);u.planes.value.set(cam.near,1-cam.near/cam.far);
    u.proj.value.set(1/e[0],1/e[5],e[8],e[9]);u.strength.value=Math.min(1,(115-d)/25);
    const dest=R.getRenderTarget();
    try{R.setRenderTarget(frame);R.render(scene,cam)}finally{R.setRenderTarget(dest)}
    // Preserve the main pass statistics consumed by the map diagnostics.
    const counts={...R.info.render};
    R.render(screen,cam);Object.assign(R.info.render,counts);
  };
}
