import{$D,$P}from"../i18n.js";// What the faces of the three advisers show: whether the plan of the decade reaches their goals, and for a moment what they think of the last move.
import {check,aims,likes,count,ROLES} from "./goals.js";
import {rates} from "./council.js";
import {face,turn} from "./cast.js";
import {count as pieces} from "./pieces.js";
import {ic} from "./icons.js";
import {plus,eur,mt} from "./fmt.js";
import {g} from "./state.js";
const LOOK=2800;let seen=null,now=null,was=null,wasOf=null,like=null,till=0,wait=0;
// the goals in the plan that is open: {met: which are reached, aims: name of the goal, the goal, where it stands}
export function goals(){if(seen!==g.R){seen=g.R;now=g.R?{met:check(g.R,g.path),aims:aims(g.R,g.path)}:null}return now}
// the measure of the open plan by each adviser, computed once for each plan (council.js)
export const base=()=>{if(wasOf!==g.last){wasOf=g.last;was=rates(g.S,g.P)}return was};
export const minds=P=>likes(base(),rates(g.S,P));
export function mood(w){
  if(like&&performance.now()<till&&like[w])return like[w]>0?"glad":"cross";
  const x=goals();return!x?"calm":!pieces(g.P)&&!x.met[w]?"think":x.met[w]?"calm":"sad";
}
const root=()=>document.getElementById("g-app");
export const refresh=()=>{for(const e of root().querySelectorAll("[data-w] .g-fg"))turn(e,mood(e.closest("[data-w]").dataset.w))};
// a move was made: before = the measures of the plan before it. For a moment the faces are glad or cross
export function react(before){const o=likes(before,base());like=o;till=performance.now()+LOOK;clearTimeout(wait);wait=setTimeout(()=>{like=null;refresh();for(const e of root().querySelectorAll(".g-fe"))e.remove()},LOOK+40);return o}
export const liked=w=>like&&performance.now()<till?like[w]:0;
export const calmDown=()=>{like=null;clearTimeout(wait)};
// ---------- small parts of the page
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.600l2.900 5.900 6.500.950-4.700 4.600 1.100 6.450L12 17.450l-5.800 3.050 1.100-6.450-4.700-4.600 6.500-.950z"/></svg>';
export const star=on=>`<i class="g-star${on?" on":""}">${$D(STAR)}</i>`;
export const thumb=x=>x?`<i class="g-fe ${x>0?"yes":"no"}">${$D(ic(x>0?"like":"hate",14))}</i>`:"";
// what a move does in the ten years after these: many things cost now and help later
export const after=l=>{const o=l?[Math.abs(l.ask)>=.05?plus(l.ask,eur):"",Math.abs(l.net)>=.0005?`⁨${$D(plus(l.net,mt))} Mt⁩ في السنة`:""].filter(Boolean):[];return o.length?`<span class="g-aft">في السنوات العشر القادمة: ${o.join(" · ")}</span>`:""};
// three small faces beside a move that is not made yet: who likes it, and who does not
export const trio=l=>`<span class="g-tri">${ROLES.map(w=>`<i class="g-tr">${$D(face(w,l&&l[w]>0?"glad":l&&l[w]<0?"cross":"calm"))}${$D(thumb(l&&l[w]))}</i>`).join("")}</span>`;
// the stars of a decade: a star for each goal that is reached
export const three=c=>`<span class="g-3s" role="img" aria-label="${$D(count(c))} من 3 نجوم">${ROLES.map(w=>star(c[w])).join("")}</span>`;
// the stars of the player: decades that an agent or the real Denmark has played do not count, unless one only looks on
export function tally(){const all=g.watch||g.shown;let n=0,of=0;g.stars.forEach((c,t)=>{if(all||g.turns[t]?.[0]!=="~"){n+=count(c);of+=3}});return{n,of}}
/* made by a program from /assets/js/game/faces.js, sha256 59a30c52a0982022 */
