// Plays the last decade of a finished game in 256 years, away from the page.
import {years} from "./trials.js";
onmessage=e=>{
  let list=[],t=performance.now();
  for(const x of years(e.data)){list.push(x);if(performance.now()-t>70){postMessage({list});list=[];t=performance.now()}}
  postMessage({list,end:true});
};
/* made by a program from /assets/js/game/trial-worker.js, sha256 7c40cb7e3d03d6bb */
