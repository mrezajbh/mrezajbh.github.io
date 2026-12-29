// The laboratory in the game by the clock: which experiment the engineer has ready now, and what the stars bring there. Both are rules of this game.
// The experiment calls when its machine arrives in the player's Denmark, for ten years; the newest one comes first. A star brings the library ahead by a third of a technology, each star once in a game.
const knows=(L,k,TI)=>!!L.now.last.known[TI[k]];
// name of the experiment, the last decade in which it calls (0 = the 1850s), when it calls, what the engineer says
export const CALLS=[
  ["wheel",3,L=>L.S.t>0||L.y>1.1,"Et vandløb løber forbi din by. Hvor meget af dets effekt kan et hjul fange?"],
  ["silent",3,L=>L.S.t>0,"Siemens har et glasrør, der gør ilt til ozon. Hvor meget kan du lave?"],
  ["steam",6,(L,TI)=>knows(L,"steam",TI),"Din første dampmaskine! Hvor meget arbejde kan du få ud af dens ild?"],
  ["grid",19,(L,TI)=>knows(L,"power",TI),"Elektricitet til dine byer! Kan du holde dens halvtreds slag i sekundet?"],
  ["rotor",19,(L,TI)=>knows(L,"wind",TI),"Strøm fra vinden! Hvilke vinger, og hvor hurtigt? Vindtunnelen er klar."],
  ["arc",19,(L,TI)=>knows(L,"arc",TI),"Salpeter fra luften, med en skive af lyn! Kan du indstille ovnen?"],
  ["haber",19,(L,TI)=>knows(L,"ammonia",TI),"Gødning fra luften! Find de bedste temperaturer til reaktoren."],
  ["cells",19,(L,TI)=>knows(L,"electro",TI)&&L.S.t>=14,"Brint fra vinden! Før ti stakke gennem en virkelig uge."],
  ["pile",19,(L,TI)=>knows(L,"nuclear",TI),"Én kontrolstav, én lille reaktor. Har du en rolig hånd?"],
  ["sun",19,(L,TI)=>knows(L,"sun",TI),"Strøm fra solens lys! Hvor meget af det kan en celle fange?"],
  ["farm",19,(L,TI)=>knows(L,"sea",TI),"Møller på havet stjæler vinden fra hinanden. Hvor ville du stille dem?"],
  ["torch",19,(L,TI)=>knows(L,"efuel",TI),"Brændstof fra CO₂ begynder med CO. Kan du lave det i en flamme af plasma?"],
  ["star",19,L=>L.S.t>16,"ITER's stjerne på vores bord! Kan du holde den brændende i 400 sekunder?"]];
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
/* made by a program from /assets/js/game/lab/calls.js, sha256 0df6ce8b00866e37 */
