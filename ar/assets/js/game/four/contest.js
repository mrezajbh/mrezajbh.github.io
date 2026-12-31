// Four companies on one Denmark: the seven contests for a reaction. They are the contests of One Denmark (one/race.js: the same reactors, the same maps counted beforehand by models from published equations), held in the year of
// the reaction on the living map: the clock stops, all four companies get the same reactor and four trials. Here only: when they are held, how the computer companies play them, and what a company decides about its recipe.
// live.js knows this file only through its option "contest", so that a page loads the maps when it needs them.
import {CONTEST,ROUNDS,race,step,result} from "../one/race.js";
export const IDS=CONTEST,YEARS=Object.keys(CONTEST).map(Number).sort((a,b)=>a-b),WAYS=["keep","sell","share"];
// what race.js needs of a game: a year, a strength for each seat, the dice of the game and the characters
export const seats=(L,skill)=>({y:Math.floor(L.year),seed:L.Z.seed,level:L.Z.level,skill,co:L.co.map(p=>({style:p.who})),mol:{hint:L.Z.chem.hint,log:{}},get rnd(){return L.Z.rnd},set rnd(x){L.Z.rnd=x}});
export const begin=(L,id,skill)=>race(seats(L,skill),id);
// the trials that are still missing, played by the computer for all seats
export function finish(L,m,skill){const S=seats(L,skill);while(m.round<ROUNDS)step(S,m,-1);return m}
export {result};
// what a computer company does with a recipe that it has won: whoever has little money sells it, whoever has few homes gives it to everybody, and else its character decides
export function wish(L,c){const p=L.co[c],x=p.acc||{};if(p.money<-.2*(p.size||1))return"sell";if((x.homes??.25)<.13)return"share";return{engineer:"keep",treasurer:"sell",forester:"share",you:"keep"}[p.who]}
/* made by a program from /assets/js/game/four/contest.js, sha256 ccfba53ce3b8cbb2 */
