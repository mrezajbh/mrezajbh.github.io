// The sea is a mirror at z = uRs.y. Only the water material can sample this target.
import {Color,Matrix4,PerspectiveCamera,Vector2,Vector3,Vector4,WebGLRenderTarget} from "three";

export function createReflections(R,U,small){
  const uniforms={uMirror:{value:null},uMirrorVP:{value:new Matrix4()},uMirrorAmount:{value:0}};
  const eye=new PerspectiveCamera(),vp=uniforms.uMirrorVP.value,flip=new Vector3(1,-1,1),clip=new Vector4(),corner=new Vector4();
  const size=new Vector2(),clear=new Color(),lastEye=new Vector3(),hidden=[];
  eye.matrixAutoUpdate=eye.matrixWorldAutoUpdate=false;
  let target=null,last=-Infinity,busy=false;

  function reflect(cam,z){
    // Reflect the whole camera, then reverse its local vertical axis to keep face winding.
    const world=eye.matrixWorld.makeScale(1,1,-1).setPosition(0,0,2*z).multiply(cam.matrixWorld).scale(flip);
    eye.position.setFromMatrixPosition(world);
    eye.matrixWorldInverse.copy(world).invert();
    const p=eye.projectionMatrix.copy(cam.projectionMatrix),e=p.elements,m=world.elements;
    e[9]*=-1; // the map's off-centre view moves to the other side too
    // The third row of the camera's world matrix gives world height in eye space.
    // Make the near clip plane coincide with the sea, eliminating submerged geometry.
    clip.set(m[2],m[6],m[10],m[14]-z-.001);
    corner.set(Math.sign(clip.x),Math.sign(clip.y),1,1).applyMatrix4(eye.projectionMatrixInverse.copy(p).invert());
    const den=clip.dot(corner);if(den<1e-5)return false;
    clip.multiplyScalar(2/den);
    e[2]=clip.x;e[6]=clip.y;e[10]=clip.z+1;e[14]=clip.w;
    eye.projectionMatrixInverse.copy(p).invert();
    vp.multiplyMatrices(p,eye.matrixWorldInverse);
    return true;
  }

  function render(scene,cam,water,d,still){
    if(busy)return;
    const z=U.uRs.value.y,T=U.uT.value,far=small?105:180;
    uniforms.uMirrorAmount.value=0;
    if(!U.uQuality.value||!water.visible||d>=far||cam.position.z<=z+.01){
      last=-Infinity;
      if(!U.uQuality.value&&target){target.dispose();target=null;uniforms.uMirror.value=null}
      return;
    }
    R.getDrawingBufferSize(size);
    const scale=Math.min(small?.36:.5,(small?420:768)/Math.max(size.x,size.y));
    const w=Math.max(1,Math.round(size.x*scale)),h=Math.max(1,Math.round(size.y*scale));
    if(!target)target=new WebGLRenderTarget(w,h);
    if(w!==target.width||h!==target.height){target.setSize(w,h);last=-Infinity}
    // Keep the last mirror matrix with its image between updates. The water still
    // reprojects and ripples every frame, even when the camera is moving.
    if(still||T-last>=(small?.15:.083)||lastEye.distanceToSquared(cam.position)>.01*d*d){
      if(!reflect(cam,z))return;
      const previous=R.getRenderTarget(),alpha=R.getClearAlpha(),view=U.uVP.value,position=U.uEye.value;
      R.getClearColor(clear);busy=true;
      try{
        // Omit the water, ground decals and transparent screen-facing effects.
        for(const m of scene.children)if(m.visible&&(m===water||m.material?.transparent)){hidden.push(m);m.visible=false}
        U.uVP.value=vp;U.uEye.value=eye.position;
        R.setRenderTarget(target);R.setClearColor(0,0);R.render(scene,eye);
        uniforms.uMirror.value=target.texture;last=T;lastEye.copy(cam.position);
      }finally{
        U.uVP.value=view;U.uEye.value=position;
        for(const m of hidden)m.visible=true;
        hidden.length=0;busy=false;
        R.setRenderTarget(previous);R.setClearColor(clear,alpha);
      }
    }
    uniforms.uMirrorAmount.value=Math.min(1,(far-d)/(.4*far));
  }
  return{uniforms,render};
}
