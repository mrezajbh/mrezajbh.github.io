import{$D,$P,$Z}from"../i18n.js";// The card of the main game on the start screen of game.html. When a game is saved in this browser, the card says in which year it goes on.
const card=document.querySelector(".g-one[data-go]"),line=card&&card.querySelector("small"),first=line&&line.textContent;
export function door(){let s=null;try{s=JSON.parse(localStorage.getItem("game-four"))}catch(e){}if(line)line.textContent=$Z(s&&s.v===1&&s.g&&s.y>1850.2?`Fortsæt i ${$D(Math.floor(s.y))}`:$D(first))}
door();addEventListener("pageshow",e=>{if(e.persisted)door()});
/* made by a program from /assets/js/game/door.js, sha256 ee9d7784106dda26 */
