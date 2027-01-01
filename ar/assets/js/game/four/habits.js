// The habits of a company in the main game: how much the computer cares for offices, campaigns, wind, coal and so on when it leads a company (minds.js).
// A habit is a weight in its own way of thinking. tools/game/four-learn.mjs draws every habit at random and apart from all the others, plays thousands of games and so finds out what a habit does; what it found stands in assets/data/main-game-habits.json.
import {STYLE} from "./minds.js";
import {KINDS} from "../engine.js";
import {G} from "../data.js";

const k=(...l)=>l.map(n=>KINDS.indexOf(n)),sum=l=>l.reduce((a,b)=>a+b,0),works=k("electro","soec","split","ammonia","efuel"),takes=k("capture","dac","forest","wet"),POWER=i=>G.plant[KINDS[i]]&&![12,13,14,15,16,18,23,24,25,26,27,28].includes(i),made=(s,l)=>sum(l.map(i=>s.n["n"+i]||0));
/** id, what it changes (a field of the style, or kinds of stations), its lowest and its highest weight, and what it looks like in a game: read from what the company has finished (live.js counts it).
 *  The weights are spread evenly in doublings, those of credit and price evenly as they are. The ranges are a choice of the experiment; their middle is how the computer leads the player's company when nobody says anything (STYLE.you). */
export const HABITS=[
  ["offices","town",1/3,3,(s,p)=>sum(p.on)],
  ["campaigns","woo",.3,2.7,s=>s.n.woo||0],
  ["districts","dist",1/3,3,s=>sum([0,1,2].map(v=>s.n["dist"+v]||0))],
  ["ways","way",1/3,3,s=>sum(["h","w","r","i","f"].map(v=>s.n[v]||0))],
  ["stations","station",.525,2.1,s=>sum(Object.entries(s.gw||{}).filter(([i])=>POWER(+i)).map(([,x])=>x))],
  ["wind",k("wind","sea"),.4,2.5],["sun",k("sun"),.4,2.5],["coal",k("coal"),.4,2.5],["oilgas",k("oilst","gasst"),.4,2.5],["atom",k("nuclear"),.4,2.5],["bio",k("woodst","biogas","turbine","watermill"),.4,2.5],["battery",k("battery"),.4,2.5],
  ["molecules",works,.4,2.5,s=>made(s,works)],
  ["catch",takes,.4,2.5,s=>made(s,takes)],
  ["green","green",2,120],["credit","bold",.25,1,s=>s.debt||0],["price","price",-1,1,s=>(s.price||0)/(s.years||1)]];
const EVEN=["credit","price"],at=(id,a,b,u)=>EVEN.includes(id)?a+(b-a)*u:a*Math.pow(b/a,u);
/** The style that belongs to one number from 0 to 1 for each habit. What is not a habit stays as it is for the player's company. */
export function styleOf(u){const s={...STYLE.you,taste:{}};HABITS.forEach(([id,f,a,b],j)=>{const v=at(id,a,b,u[j]);if(Array.isArray(f))for(const i of f)s.taste[KINDS[i]]=v;else s[f]=v});return s}
/** What a company did in its game, one number for each habit; those of stations are GW built, of "green" the tonnes of CO2 a year for each of its people at the end. */
export const did=p=>HABITS.map(([id,f,,,see])=>{const s={n:{},...p.stat};return+(see?see(s,p):id==="green"?p.acc.air:sum(f.map(i=>(s.gw||{})[i]||0))).toFixed(3)});
/** The habits with which the computer plays when nobody says anything, as one step from 0 (very little) to 4 (very much) for each: the middle; of its credit it uses four fifths. units: the five steps as numbers from 0 to 1. */
export const USUAL=HABITS.map(([id])=>id==="credit"?3:2);
export const units=h=>h.map(s=>.1+.2*s),usual=h=>h.every((s,j)=>s===USUAL[j]);
/** How the computer thinks with these steps (minds.js). */
export const mindOf=h=>Array.isArray(h)&&h.length===HABITS.length&&!usual(h)?styleOf(units(h)):"you";
/* made by a program from /assets/js/game/four/habits.js, sha256 1f23ae684c6c9a29 */
