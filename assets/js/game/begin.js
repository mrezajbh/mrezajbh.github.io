// How a game by the clock begins: with one town and its neighbours in 1850, or with the whole country as it really was, in a later year.
import * as E from "./engine.js";
import * as H from "./policy.js";
import {encodeTurn} from "./code.js";
// m: {home, from: the decade}. Later starts have all 13 towns, and the decades before them are those of the real Denmark
export function past(from){let s=E.start(0);const T=[];while(s.t<from){const P=H.history(s);T.push(encodeTurn(s,P,true));s=E.step(s,P)}return{s,T}}
export const start=m=>({S:past(m.from||0).s,home:m.home});
