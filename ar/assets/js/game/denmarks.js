import{$D,$P}from"../i18n.js";// The Denmarks of the three advisers while a game by the clock runs. Each adviser plays a Denmark of its own (rivals.js); until now the player saw of it only stars, landmarks and
// warming in the rank window. Here the player can look into one: what the adviser did in the last ten years, and where its Denmark stands by the three aims, beside the player's own
// at the same turn of ten years. Nothing here is a rule: the page plays the adviser's choices again in the engine and reads the result.
import * as E from "./engine.js";
import {decodeTurn} from "./code.js";
import {start} from "./begin.js";
import {gist,whose,WHO} from "./views.js";
import {aims,beside,check,ROLES} from "./goals.js";
import {star} from "./faces.js";
import {ic} from "./icons.js";
import {esc} from "./fmt.js";
import * as F from "./cast.js";
import {act,NAME} from "./hud.js";

// the state of an adviser's Denmark after its first n decades, the state ten years before, and the choices of those last ten years; log: what the adviser answered, decade by decade
export function replay(m,log,n){let s=start(m).S,was=s;for(let i=0;i<n;i++){was=s;s=E.step(s,decodeTurn(s,log[i].text))}return{S:s,was,x:n?log[n-1].text:""}}
// the three doors: ready(w) says whether that adviser has played the player's last ten years; now: whose Denmark is open
export const doors=(ready,now="")=>`<div class="lv-dk" role="group" aria-label="شاهد دنمارك كلٍّ منهم"><span>شاهد دنمارك كلٍّ منهم</span>${ROLES.map(w=>`<button type="button" data-do="lv" data-v="denmark:${w}" data-f="lvdenmark${w}" aria-pressed="${w===now}"${ready(w)?"":" disabled"} aria-label="${whose(w)}" title="${whose(w)}">${$D(F.face(w))}</button>`).join("")}</div>`;
const warm=v=>`⁦${v<.1?$D(v.toFixed(3)):$D(v.toFixed(2))} °C⁩`;
// o: {w: the adviser, year: of the player's last turn of ten years, S, was, x: from replay, mine: the player's state at that turn, path: the gases of the real Denmark,
//     towns: [the adviser's, the player's] at that turn, or null when the page does not know the player's (a game that was taken up again, before its next turn), ready}
export function view({w,year,S,was,x,mine,path,towns,ready}){
  const a=aims(S,path),b=aims(mine,path),c=check(S,path),d=check(mine,path),f=beside(S,mine,path),row=k=>k==="forester"?[a[k][0],...f]:[a[k][0],a[k][1],a[k][2],b[k][2]];
  return`<h2 tabindex="-1" data-f="head">${$D(whose(w))} في ${$D(year)}</h2>${$D(doors(ready,w))}<p>${$D(WHO[w][1])}</p><div class="lv-dn"><h3>الجديد في هذه السنوات العشر</h3><div class="g-gist">${gist(was,decodeTurn(was,x),6).map(([i,s])=>`<span>${$D(ic(i,17))}${$D(esc(s))}</span>`).join("")}</div></div><table class="lv-dt"><thead><tr><td></td><th scope="col">${$D(NAME[w])}</th><th scope="col">${$D(NAME.me)}</th></tr></thead><tbody>${ROLES.map(k=>{const r=row(k);return`<tr><th scope="row">${$D(r[0])}<small>${$D(r[1])}</small></th><td>${$D(r[2])}${c[k]?$D(star(1)):""}</td><td>${$D(r[3])}${d[k]?$D(star(1)):""}</td></tr>`}).join("")}<tr><th scope="row">الاحترار</th><td>${$D(warm(S.deg))}</td><td>${$D(warm(mine.deg))}</td></tr>${towns?`<tr><th scope="row">البلدات</th><td>${$D(towns[0])}</td><td>${$D(towns[1])}</td></tr>`:""}</tbody></table><p class="g-hint">كل مستشار يلعب دنمارك خاصة به، بالبداية نفسها والقواعد نفسها كما في دنماركك. العمودان كلاهما يعرضان سنة ${$D(year)}.</p><div class="lv-ft">${$D(act("rank","عودة إلى الترتيب","btn"))}</div>`;
}
/* made by a program from /assets/js/game/denmarks.js, sha256 6e75271a60ae9453 */
