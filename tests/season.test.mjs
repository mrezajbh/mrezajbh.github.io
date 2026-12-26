// The seasons of the 3D map (src/world/season.js): one round through the year, without jumps, and each thing in its own time.
import test from "node:test";import assert from "node:assert/strict";import {seasonOf,SUMMER} from "../src/world/season.js";
const NAME=["green","leaves","bare","snow","ploughed","snowfall","leaffall"],at=s=>Object.fromEntries(seasonOf(s).map((x,i)=>[NAME[i],x]));

test("in the middle of summer the map looks as it always did",()=>{assert.deepEqual(seasonOf(.36),SUMMER);assert.deepEqual(seasonOf(-1),SUMMER);assert.deepEqual(seasonOf(NaN),SUMMER);assert.equal(SUMMER.length,7)});
test("each season has its own signs",()=>{
  const spring=at(.13),autumn=at(.63),winter=at(.9);assert.ok(spring.green>.99&&spring.snow===0&&spring.bare===0&&spring.leaves===0);assert.ok(autumn.leaves>.99&&autumn.snow===0&&autumn.ploughed===1&&autumn.green===0);
  assert.ok(winter.snow===1&&winter.bare===1&&winter.leaves===0&&winter.snowfall>.99);
});
test("the year has no jumps, also not from winter to spring, and every number stays between 0 and 1",()=>{
  let a=seasonOf(0);for(let i=1;i<=2000;i++){const b=seasonOf(i/2000);for(let k=0;k<7;k++){assert.ok(b[k]>=0&&b[k]<=1);assert.ok(Math.abs(a[k]-b[k])<.03,`${NAME[k]} jumps at ${i/2000}`)}a=b}
});
test("trees are bare before snow lies, and leaves fall before the trees are bare",()=>{for(let i=0;i<1000;i++){const s=i/1000,x=at(s);if(s>.5&&x.snow>0)assert.ok(x.bare>.9);if(s>.5&&x.leaffall>0)assert.ok(x.bare<1);if(x.snowfall>0&&s<.76)assert.ok(x.snow<.1)}});
