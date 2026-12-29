// This is appended to the renderer portion of src/plant.js by bundle.mjs.
const canvas=document.querySelector('canvas'),statusLine=document.querySelector('#status');
const view=document.querySelector('#view'),dayButton=document.querySelector('#day'),nightButton=document.querySelector('#night');
const allButton=document.querySelector('#all');
const query=new URLSearchParams(location.search);
const width=Number(query.get('width')||4000),height=width*7/10;
import {chapters,route} from '../assets/js/plant-tour.js';
const views=Object.fromEntries(chapters.map(([key,p])=>[key,[p.slice(0,3),...p.slice(3)]]));
if(query.has('campus'))views.overview=[route[0].slice(0,3),...route[0].slice(3)];
if(Object.hasOwn(views,query.get('view')))view.value=query.get('view');
const dimensions=width+' × '+height;
const mode=width===4000?'Full resolution':'Preview';
// Allow a status update to paint, including during an unattended batch.
const tick=()=>new Promise(resolve=>setTimeout(resolve,28));
function report(text,error=false){
  statusLine.textContent=text;
  statusLine.toggleAttribute('data-error',error);
}
function busy(value){for(const item of [view,dayButton,nightButton,allButton])item.disabled=value}
let session,contextLost=false;
canvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault();
  contextLost=true;
  busy(true);
  report('WebGL lost its graphics context. Reload this page and try again.',true);
});
async function prepare(){
  const renderer=new THREE.WebGLRenderer({
    canvas,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'
  });
  const gl=renderer.getContext();
  if(!(gl instanceof WebGL2RenderingContext))throw Error('This renderer needs WebGL 2.');
  if(gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096)throw Error('The 4096 px shadow map exceeds this device’s texture limit.');
  const failures=[];
  renderer.debug.onShaderError=(ctx,program,vertex,fragment)=>{
    failures.push([ctx.getProgramInfoLog(program),ctx.getShaderInfoLog(vertex),ctx.getShaderInfoLog(fragment)].filter(Boolean).join('\n')||'A WebGL shader could not be linked.');
  };
  renderer.setPixelRatio(1);
  renderer.setSize(width,height,false);
  if(gl.drawingBufferWidth!==width||gl.drawingBufferHeight!==height)throw Error('WebGL did not allocate the requested image size.');
  renderer.toneMapping=THREE.AgXToneMapping;
  renderer.setClearColor(0,0);
  const loader=new THREE.TextureLoader();
  async function map(name){
    try{
      const t=await loader.loadAsync(asset('img/plant/'+name+'.webp'));
      t.colorSpace=THREE.NoColorSpace;
      t.anisotropy=4;
      return t;
    }catch{throw Error('Could not load '+name+'.webp')}
  }
  const [data,day,night,sea,floor]=await Promise.all([
    readModel(),map('ground-day'),map('ground-night'),map('shore'),map('shade')
  ]);
  const scene=build(data,{day,night,sea,floor},renderer,false);
  report('Compiling the original plant shaders…');
  await scene.ready();
  const cam=new THREE.PerspectiveCamera(FOV,FRAME,4,400);
  cam.up.set(0,0,1);
  return {renderer,gl,scene,cam,failures};
}

async function render(theme,prefix=''){
  const key=view.value;
  document.querySelector('.frame').classList.toggle('night',theme==='night');
  report(prefix+'Preparing the model and baked light maps…');
  await tick();
  session??=await prepare();
  const {renderer,gl,scene:W,cam,failures}=session;
  report(prefix+'Rendering '+theme+' · '+key+' · '+dimensions+'…');
  await tick();
  const [target,d,az,el]=views[key],a=az*rad,e=el*rad;
  const t=new THREE.Vector3(...target);
  cam.position.set(Math.sin(a)*Math.cos(e),-Math.cos(a)*Math.cos(e),Math.sin(e)).multiplyScalar(d).add(t);
  cam.lookAt(t);
  cam.updateProjectionMatrix();
  const {U}=W;
  U.uMix.value=theme==='night'?1:0;
  U.uAz.value=(a+HOME.az*rad)/2;
  U.uH.value=height/(2*Math.tan(cam.fov*rad/2));
  U.uT.value=0;
  // Keep the original frame-zero rotor phases and no selected unit or pins.
  W.shadow();
  W.near(d);
  renderer.render(W.scene,cam);
  const err=gl.getError();
  if(failures.length)throw Error(failures.join('\n'));
  if(err!==gl.NO_ERROR)throw Error('WebGL error 0x'+err.toString(16));
  report(prefix+'Encoding transparent PNG · '+dimensions+'…');
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(
    file=>file?resolve(file):reject(Error('PNG encoding failed.')),'image/png'
  ));
  if(contextLost||gl.isContextLost())throw Error('The WebGL context was lost before saving. Reload to retry.');
  const name=query.has('campus')&&key==='overview'&&width===2000?'campus-'+theme+'.png':
    theme+(key==='overview'?'':'-'+key)+(width===4000?'':'-preview-'+width)+'.png';
  report(prefix+'Saving '+name+' on this computer…');
  const response=await fetch('/save/'+name,{method:'POST',body:blob});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||('Save failed with HTTP '+response.status));
  report('Saved '+result.name+' · '+dimensions+' · '+(result.bytes/1048576).toFixed(2)+' MiB · RGBA');
}
async function run(theme){
  busy(true);
  let saved=0;
  try{
    if(theme)return await render(theme);
    for(const light of ['day','night']){
      for(const key of Object.keys(views)){
        view.value=key;
        await render(light,(saved+1)+' / 10 · ');
        saved++;
      }
    }
    report('Saved all 10 RGBA PNGs · '+dimensions+' · Day and night for all five views.');
  }catch(error){
    report((saved?saved+' saved. ':'')+(error.message||String(error)),true);
  }finally{busy(contextLost)}
}
if(!Number.isInteger(width)||width<400||width>4000||width%10){
  report('Choose a width from 400 to 4000 in multiples of 10.',true);
}else{
  dayButton.onclick=()=>run('day');
  nightButton.onclick=()=>run('night');
  allButton.onclick=()=>run();
  report(mode+' · '+dimensions+' · Choose day or night to render.');
  busy(false);
}
