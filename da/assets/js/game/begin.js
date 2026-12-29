// How a game by the clock begins: with one town and its neighbours in 1850, or with the whole country as it really was, in a later year.
import * as E from "./engine.js";
import * as H from "./policy.js";
import {encodeTurn} from "./code.js";
// m: {home, from: the decade, world: worlds.js, 0 when it is not named}. Later starts have all 13 towns, and the decades before them have the choices of the real Denmark
export function past(from,world=0){let s=E.start(world);const T=[];while(s.t<from){const P=H.history(s);T.push(encodeTurn(s,P,true));s=E.step(s,P)}return{s,T}}
export const start=m=>({S:past(m.from||0,m.world||0).s,home:m.home});
/* made by a program from /assets/js/game/begin.js, sha256 e3d055231b8d6d6b */
