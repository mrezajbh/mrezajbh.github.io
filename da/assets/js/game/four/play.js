// The computer plays the main game: one game from its beginning to its end, without a page. tools/game/four-play.mjs plays thousands of them on all cores.
// Every game has a seed, so each of them can be played again.
import {createFour} from "./live.js";
import {mind} from "./minds.js";
import {places} from "./games.js";
import {WHO} from "../../../../../assets/js/game/four/rules.js";
import {era} from "../state.js";
import * as contest from "./contest.js";
import * as machine from "./machine.js";
import * as week from "./week.js";
import * as flood from "./flood.js";
import {wish} from "./chest.js";
import {styleOf,did} from "./habits.js";

const dice = s => { s = (s * 48271 + 7) % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
/** Where the four companies begin: the player in any town but the island of Bornholm, the three rivals in the large towns that are left, as the page does it. */
export const homes = seed => { const rnd = dice(seed * 7919), mine = Math.floor(rnd() * 12), rest = [11, 4, 8, 0].filter(a => a !== mine).slice(0, 3), l = [mine]; while (rest.length) l.push(rest.splice(Math.floor(rnd() * rest.length), 1)[0]); return l; };
/** One game to the end. how: "four": the computer leads all four companies with the same strength; "careful": it leads the company of the player as well as it can, in a short game also towards the two goals; "careless": it leads that company badly and only every second year, does nothing in the hardest weeks and the storm floods, and promises nothing in the letters.
 *  habits: how much the company cares for 17 things (habits.js), or "usual"; all: the three rivals have the same habits and play as well as it does.
 *  watch: years in which the game also notes Denmark's gases, with and without all works for hydrogen, ammonia and fuel (bare in live.js), and how much of both they make.
 *  age: a short game of that age (games.js), without it the whole game; world: one of the fourteen worlds. In a short game the computer leads all four companies alike until its first year. */
const idle = {...week, whole: (L, y, level) => L.early ? week.whole(L, y, level) : week.whole(L, y, level, {reserve: 0, orders: []})}, dry = {...flood, whole: (L, id, skill) => L.early ? flood.whole(L, id, skill) : flood.whole(L, id, skill, false)};
export function game({seed, level = 1, how = "four", age = -1, world = 0, habits = null, all = false, watch = null}) {
  const style = habits && (habits === "usual" ? "you" : styleOf(habits)), own = how === "careful" ? 2 : how === "careless" ? 0 : level, short = age >= 0, o = {seed, level, homes: homes(seed), era, auto: true, contest, machine, week: how === "careless" ? idle : week, flood: how === "careless" ? dry : flood, skill: [short ? level : own, ...(all ? [2, 2, 2] : [level, level, level])], word: (api, c) => how === "careless" && !api.early ? -1 : wish(api, c), minds: (api, c) => { if (habits && (!c || all)) mind(api, c, 2, style); else if (c || how === "four" || api.early) mind(api, c); else if (how === "careful") mind(api, 0, 2, "you"); else if (api.rnd() < .5) mind(api, 0, 0, "you"); }};
  if (world) o.world = world; if (short) o.game = age;
  const seen = [], L = createFour(o); while (L.early) L.tick(5); o.skill[0] = own; while (L.t < 20 && !(short && L.Z.game.done)) { L.tick(watch ? .5 : short ? 1 : 10); if (watch && seen.length < watch.length && L.year >= watch[seen.length] && !L.Z.over) { const [a, b] = L.bare(); seen.push([a.co2.net, b.co2.net, a.fuel.ammonia + a.fuel.efuel].map(x => +x.toFixed(4))); } }
  const p = L.co.map(x => x.points), h = L.co.map(x => x.acc.homes), lost = L.Z.over ? Math.floor(L.Z.over) : 0, t = short ? places(L) : [0, 1, 2, 3].sort((a, b) => p[b] - p[a] || h[b] - h[a]);
  return {seed, win: lost ? "" : WHO[t[0]], lost, points: p, deg: +L.S.deg.toFixed(2), broke: L.co.map(x => x.broke || 0), ...(short ? {got: L.Z.game.got.map(x => +(x > 0))} : {}), ...(watch ? {seen} : {}), ...(habits ? {homes: h.map(x => +x.toFixed(4)), did: all ? L.co.map(did).reduce((a, b) => a.map((x, i) => x + b[i])).map(x => +x.toFixed(3)) : did(L.co[0]), air: +L.co[0].acc.air.toFixed(3), dark: L.co.map(x => +(x.stat.dark * 8760 / x.stat.years).toFixed(1)), bill: +L.co[0].acc.bill.toFixed(4), town: +(L.S.clock.reduce((s, x) => s + x, 0) / 13).toFixed(1)} : {})};
}
/* made by a program from /assets/js/game/four/play.js, sha256 85b31a87a2bda4ad */
