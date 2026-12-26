// The sea that rises over the map (the Earth of your game, assets/js/game/earth.js).
// The picture "rise" says for each place from which level of the sea on it is under water: grey 0 to 255 = 0 to 25.5 m. It is worked out from the heights of the land (EU-DEM):
// a place counts only when a way over land below that level joins it to the sea of today. Dikes, locks and pumps are not in it.
// Land under water is left out of the drawing, and the surface of the sea is lifted to its level, so houses and trees stand in the water. The neighbours are not counted: their land goes up with the sea.
// The drawing programs with the word RISE are made only when somebody wants to see it, so that the map of the game stays as quick as it was.
import {RawShaderMaterial,GLSL3,Mesh,Scene,DataTexture,RedFormat,UnsignedByteType,LinearFilter} from "three";
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
export const BASE=.62,HIGH=.02;                               // where the land of the map begins, and a metre of height on it (km, 20 times too high)
export const surface=l=>l<=0?0:BASE*sm(0,.35,l)+HIGH*l;
export const SW=64,SH=62,STEP=.1/4;                           // the field of a storm: cells, and what one step of its grey means in metres (255 steps = 6.4 m)
export function createRise({R,U,cam,picture,texture,meshes,ask}){
  let now=0,goal=0,storm=0,stormGoal=0,wet=null,on=false,wait=null,speed=2.6;const field=new Uint8Array(SW*SH),surge=new DataTexture(field,SW,SH,RedFormat,UnsignedByteType);
  surge.minFilter=surge.magFilter=LinearFilter;surge.unpackAlignment=1;surge.needsUpdate=true;
  const twin=m=>{const u=m.uniforms;u.uRise=U.uRise;u.uSurge=U.uSurge;const x=new RawShaderMaterial({glslVersion:GLSL3,uniforms:u,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,defines:{...m.defines,RISE:1}});for(const k of["side","transparent","depthTest","depthWrite","blending","blendSrc","blendDst"])x[k]=m[k];return x};
  // the picture and the drawing programs, once
  const ready=()=>wait=wait||(async()=>{U.uRise={value:texture(await picture("rise"))};U.uSurge={value:surge};const s=new Scene();wet=meshes.map(m=>{const x=twin(m.material),t=new Mesh(m.geometry,x);t.frustumCulled=false;s.add(t);return x});await R.compileAsync(s,cam)})().catch(e=>{wait=null;throw e});
  const swap=x=>{if(x===on)return;on=x;meshes.forEach((m,i)=>{const o=m.material;m.material=wet[i];wet[i]=o})};
  return{
    // the level of the sea in metres, and a storm that drives it higher: cells = metres for each cell of the field, or nothing
    async to(level,{at,cells,quick}={}){await ready();if(cells){for(let i=0;i<field.length;i++)field[i]=Math.round(Math.min(6.375,cells[i])/STEP);surge.needsUpdate=true}goal=Math.max(0,level);stormGoal=at||0;speed=quick||2.6;if(goal>0||stormGoal>0)swap(true);ask()},
    ready,get on(){return on},get level(){return now},get storm(){return storm},
    step(dt,still){
      if(!on)return;const k=still?1:1-Math.exp(-dt*speed),go=(a,b)=>Math.abs(b-a)<.004?b:a+(b-a)*k;now=go(now,goal);storm=go(storm,stormGoal);
      U.uRs.value.set(now,surface(Math.max(now,storm*3)),storm,0);if(now===0&&storm===0&&goal===0&&stormGoal===0){U.uRs.value.set(0,0,0,0);swap(false)}
    }};
}
