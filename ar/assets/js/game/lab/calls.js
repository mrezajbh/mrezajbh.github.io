// The laboratory in the game by the clock: which experiment the engineer has ready now, and what the stars bring there. Both are rules of this game.
// The experiment calls when its machine arrives in the player's Denmark, for ten years; the newest one comes first. A star brings the library ahead by a third of a technology, each star once in a game.
const knows=(L,k,TI)=>!!L.now.last.known[TI[k]];
// name of the experiment, the last decade in which it calls (0 = the 1850s), when it calls, what the engineer says
export const CALLS=[
  ["wheel",3,L=>L.S.t>0||L.y>1.1,"مجرى مائي يمرّ ببلدتك. كم من قدرته تستطيع عجلة أن تلتقط؟"],
  ["silent",3,L=>L.S.t>0,"لدى Siemens أنبوب زجاجي يحوّل الأكسجين إلى أوزون. كم تستطيع أن تصنع؟"],
  ["steam",6,(L,TI)=>knows(L,"steam",TI),"محركك البخاري الأول! كم من الشغل تستطيع أن تستخرج من ناره؟"],
  ["grid",19,(L,TI)=>knows(L,"power",TI),"كهرباء لبلداتك! هل تستطيع أن تحافظ على نبضاتها الخمسين في الثانية؟"],
  ["rotor",19,(L,TI)=>knows(L,"wind",TI),"كهرباء من الرياح! أي شفرات، وبأي سرعة؟ نفق الرياح جاهز."],
  ["arc",19,(L,TI)=>knows(L,"arc",TI),"ملح البارود من الهواء، بقرص من البرق! هل تستطيع ضبط الفرن؟"],
  ["haber",19,(L,TI)=>knows(L,"ammonia",TI),"سماد من الهواء! جِد أفضل درجات الحرارة للمفاعل."],
  ["cells",19,(L,TI)=>knows(L,"electro",TI)&&L.S.t>=14,"هيدروجين من الرياح! قُد عشرة مكادس عبر أسبوع حقيقي."],
  ["pile",19,(L,TI)=>knows(L,"nuclear",TI),"قضيب تحكم واحد، ومفاعل صغير واحد. هل يدك ثابتة؟"],
  ["sun",19,(L,TI)=>knows(L,"sun",TI),"كهرباء من ضوء الشمس! كم منه تستطيع خلية أن تلتقط؟"],
  ["farm",19,(L,TI)=>knows(L,"sea",TI),"التوربينات في البحر تسرق الرياح بعضها من بعض. أين كنت ستضعها؟"],
  ["torch",19,(L,TI)=>knows(L,"efuel",TI),"الوقود من CO₂ يبدأ بـ CO. هل تستطيع صنعه في لهب من البلازما؟"],
  ["star",19,L=>L.S.t>16,"نجم ITER على طاولتنا! هل تستطيع إبقاءه مشتعلًا 400 ثانية؟"]];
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
/* made by a program from /assets/js/game/lab/calls.js, sha256 40a9bf6e993aa1b3 */
