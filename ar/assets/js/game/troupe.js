// The persons of the player on the 3D map: the figure that the player has chosen, and the advisers who have joined. They stand in the streets of a town, look at the visitor, and walk along the
// roads to the next one. The figures are the same as in the pages (actor.js) and are fetched when the first of them is needed. The still map shows none.
import {mine} from "./cast.js";
export const figureOf=id=>id==="you"?"you"+(mine()+1):id;
export function createTroupe(stage){
  const P=new Map;let list=[];
  // L: [{id, a: town, b: the town it walks to, f: how much of the way is done, k: its place in the town, ring}]; the map reads the objects again for every picture
  function show(L=list){
    list=L;const m=stage.map;if(!m||m.flat||!m.heroes)return;
    for(const x of L){const n=figureOf(x.id);if(P.get(x.id)?.n===n)continue;const y={n,P:null};P.set(x.id,y);import("./actor.js").then(async A=>{y.P=new A.Person(await A.figure(n),{mood:"calm"});if(P.get(x.id)===y)show()}).catch(()=>P.delete(x.id))}
    m.heroes(L.filter(x=>P.get(x.id)?.P).map(x=>{x.P=P.get(x.id).P;return x}));
  }
  return{show,hide(){list=[];stage.map?.heroes?.([])},get:id=>P.get(id)?.P||null,feel(id,m,ms){P.get(id)?.P?.feel(m,ms)},talk(id,ms){P.get(id)?.P?.talk(ms)}};
}
/* made by a program from /assets/js/game/troupe.js, sha256 006e07a99f511c8d */
