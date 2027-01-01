import{$D,$P,$Z}from"../../i18n.js";// The main game: how it works. From the bubble of a card, from a machine and from the library the technology book (game-book.html, read by ../how.js) opens in a window over the map: the drawing, the equation,
// a sum by hand, when it was first used and the sources of one thing. Nothing here changes the game; the texts and the numbers are those of the book.
import {page,NAME,PLANT,TEC} from "../how.js";
import {KINDS,TECH} from "../engine.js";
import {ic} from "../icons.js";
const WAY={h:["","stove","stove","stove","heatpump","network","network","network","network"],w:["","engine","motor","motor","motor","motor","motor"],r:["","train","motorcar","train","ecar","ecar"],i:["","insulation","insulation","insulation","insulation"],f:["","cow","slurry","field","cow"]};
// the entry of the book that belongs to a piece of the shelf, to a technology of the library, to a machine of the laboratory; "" when there is none
export const entryOf=p=>p.k==="n"?PLANT[KINDS[p.v]]||"":p.k==="link"?"cables":(WAY[p.k]||[])[p.v]||"",techOf=i=>TEC[TECH[i][0]]||"",MACHINE={steam:"engine",rotor:"wind",pile:"nuclear",sun:"sun",farm:"sea",cells:"electrolyser"};
// in the bubble of a card: one round button beside the name
export const sign=p=>{const id=entryOf(p);return id?`<button type="button" class="m4-ib hw" data-do="how" data-v="${id}" data-f="how" aria-label="Sådan virker det">${$D(ic("info",20))}</button>`:""};
export const more=id=>`<button type="button" class="m4-hw" data-do="how" data-v="${id}" data-f="how">${$D(ic("info",16))}Sådan virker det</button>`;
// what the window shows: {title, body}. Without a name the list of all entries
export async function read(id){
  const d=await page(),a=id&&NAME[id]&&d.getElementById(id);
  if(!a)return{title:"Teknologibogen",body:`<p class="ld">Sådan virker spillets teknologier: en tegning, ligningen, en udregning i hånden og kilderne.</p>${[...d.querySelectorAll(".bk-c")].map(c=>`<h3>${$D(c.querySelector("h2").innerHTML)}</h3><ul class="hws">${[...c.querySelectorAll(".bk")].map(b=>`<li><button type="button" data-do="how" data-v="${b.id}" data-f="h-${b.id}">${$D(b.querySelector("h3").innerHTML)}</button></li>`).join("")}</ul>`).join("")}`};
  const c=a.cloneNode(true),h=c.querySelector("h3"),title=h.innerHTML,lab=c.querySelector("[data-lab]");h.remove();c.removeAttribute("id");
  if(lab){const b=document.createElement("button");b.type="button";b.className="m4-b alt";b.dataset.do="lab";b.dataset.v=lab.dataset.lab;b.dataset.f="hlab";b.textContent=$Z($D(lab.textContent));lab.replaceWith(b)}
  // everything else that the entry leads to opens beside the game
  for(const l of c.querySelectorAll("a[href]")){const u=l.getAttribute("href");if(u.startsWith("#"))l.setAttribute("href","game-book.html"+u);if(l.classList.contains("btn"))l.className="m4-b alt";l.target="_blank";l.rel="noopener"}
  return{title,body:`<div class="bk-in">${$D(c.outerHTML)}</div>`};
}
/* made by a program from /assets/js/game/four/explain.js, sha256 9667acdb54aa3789 */
