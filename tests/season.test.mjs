// The seasons of the 3D map (src/world/season.js): one round through the year, without jumps, and each thing in its own time.
import test from "node:test";import assert from "node:assert/strict";import {seasonOf,SUMMER} from "../src/world/season.js";
const NAME=["green","leaves","bare","snow","ploughed","snowfall","leaffall","ice"],at=(s,cold)=>Object.fromEntries(seasonOf(s,cold).map((x,i)=>[NAME[i],x]));

test("in the middle of summer the map looks as it always did",()=>{assert.deepEqual(seasonOf(.36),SUMMER);assert.deepEqual(seasonOf(-1),SUMMER);assert.deepEqual(seasonOf(NaN),SUMMER);assert.equal(SUMMER.length,8);assert.deepEqual(seasonOf(.36,true),SUMMER)});
test("each season has its own signs",()=>{
  const spring=at(.13),autumn=at(.63),winter=at(.9);assert.ok(spring.green>.99&&spring.snow===0&&spring.bare===0&&spring.leaves===0);assert.ok(autumn.leaves>.99&&autumn.snow===0&&autumn.ploughed===1&&autumn.green===0);
  assert.ok(winter.snow===1&&winter.bare===1&&winter.leaves===0&&winter.snowfall>.99);
});
test("the year has no jumps, also not from winter to spring, and every number stays between 0 and 1",()=>{
  for(const cold of[false,true]){let a=seasonOf(0,cold);for(let i=1;i<=2000;i++){const b=seasonOf(i/2000,cold);for(let k=0;k<8;k++){assert.ok(b[k]>=0&&b[k]<=1);assert.ok(Math.abs(a[k]-b[k])<.04,`${NAME[k]} jumps at ${i/2000}`)}a=b}}
});
test("where the warm current has stopped, snow lies for five months and there is ice on the sea in March",()=>{
  let n=0,c=0;for(let i=0;i<3650;i++){const s=i/3650;assert.equal(at(s).ice,0);if(at(s,true).snow>.5)n++;if(at(s,true).ice>0)c++}
  assert.ok(Math.abs(n/10-152)<8,`${n/10} days of snow, the climate model has 152 days of frost`);assert.ok(c/10>120);assert.ok(at(.02,true).ice>.8);assert.ok(at(.84,true).ice>.8&&at(.84,true).snow===1,"the question of the current begins on a frozen sea (play.js)");assert.ok(at(.3,true).ice===0&&at(.3,true).snow===0);
});
test("trees are bare before snow lies, and leaves fall before the trees are bare",()=>{for(let i=0;i<1000;i++){const s=i/1000,x=at(s);if(s>.5&&x.snow>0)assert.ok(x.bare>.9);if(s>.5&&x.leaffall>0)assert.ok(x.bare<1);if(x.snowfall>0&&s<.76)assert.ok(x.snow<.1)}});
