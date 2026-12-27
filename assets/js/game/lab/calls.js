// The laboratory in the game by the clock: which experiment the engineer has ready now, and what the stars bring there. Both are rules of this game.
// The experiment calls when its machine arrives in the player's Denmark, for ten years; the newest one comes first. A star brings the library ahead by a third of a technology, each star once in a game.
const knows=(L,k,TI)=>!!L.now.last.known[TI[k]];
// name of the experiment, the last decade in which it calls (0 = the 1850s), when it calls, what the engineer says
export const CALLS=[
  ["wheel",3,L=>L.S.t>0||L.y>1.1,"A stream runs past your town. How much of its power can a wheel catch?"],
  ["silent",3,L=>L.S.t>0,"Siemens has a glass tube that turns oxygen into ozone. How much can you make?"],
  ["steam",6,(L,TI)=>knows(L,"steam",TI),"Your first steam engine! How much work can you get out of its fire?"],
  ["grid",19,(L,TI)=>knows(L,"power",TI),"Electricity for your towns! Can you keep its fifty beats a second?"],
  ["rotor",19,(L,TI)=>knows(L,"wind",TI),"Power from the wind! Which blades, and how fast? The wind tunnel is ready."],
  ["arc",19,(L,TI)=>knows(L,"arc",TI),"Saltpetre from the air, with a disc of lightning! Can you tune the furnace?"],
  ["haber",19,(L,TI)=>knows(L,"ammonia",TI),"Fertilizer from the air! Find the best temperatures for the reactor."],
  ["cells",19,(L,TI)=>knows(L,"electro",TI)&&L.S.t>=14,"Hydrogen from the wind! Take ten stacks through a real week."],
  ["pile",19,(L,TI)=>knows(L,"nuclear",TI),"One control rod, one small reactor. Do you have a steady hand?"],
  ["sun",19,(L,TI)=>knows(L,"sun",TI),"Power from the light of the sun! How much of it can a cell catch?"],
  ["farm",19,(L,TI)=>knows(L,"sea",TI),"Turbines at sea steal the wind from each other. Where would you put them?"],
  ["torch",19,(L,TI)=>knows(L,"efuel",TI),"Fuel from CO₂ begins with CO. Can you make it in a flame of plasma?"],
  ["star",19,L=>L.S.t>16,"The star of ITER on our table! Can you keep it burning for 400 seconds?"]];
export const YEARS=10,SHARE=1/3;
// v: what was saved with the game
export function createCalls(TI,v){
  const since={...v&&v.since},stars={...v&&v.stars},met=new Set(v&&v.met||[]);
  return{
    // the experiment that is ready now, or null
    now(L){let x=null;for(const c of CALLS){const id=c[0];if(met.has(id)||L.S.t>c[1]||!c[2](L,TI))continue;since[id]??=L.year;if(L.year<since[id]+YEARS)x=c}return x},
    open(id){met.add(id)},
    // n stars were reached: how many of them are new in this game
    won(id,n){const k=Math.max(0,n-(stars[id]||0));if(k)stars[id]=n;return k},
    save:()=>({since:{...since},stars:{...stars},met:[...met]})};
}
