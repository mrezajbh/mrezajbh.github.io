// Can Denmark save itself? The warming of the Earth when only Denmark, the Nordic countries, the European Union, the rich countries or everyone live as in a finished game.
// The others do what they really did until 2023 and keep the emissions of that year (rule). After 2050 those who follow go on as in the 2040s (rule).
import {G} from "./data.js";
import {N} from "./engine.js";
import {GROUPS} from "./follow-data.js";
export {GROUPS};
const TCRE=.45e-6,MG=1.13,MS=.25,ALL=GROUPS[GROUPS.length-1],Z=25;               // Z decades: 1850s to 2090s
const ch4=(now,old)=>10*TCRE*MG*(MS*now+(1-MS)*(now-old)*5);
// s: a finished game, from: the decade in which it began (0 = 1850), who: a group. Returns the warming in degrees at the end of 2050 and as the mean of 2081 to 2100
export function warm(s,from,who){
  let sum=0,at50=0,late=0;
  for(let t=0;t<Z;t++){
    let d=ALL.real[t];
    if(who&&t>=from){
      const j=Math.min(t,N-1),w=G.world[j],m=s.m[j],o=j>1?s.m[j-2]*G.world[j-2]:G.gas.pre[j][0]*G.gas.pre[j][1],rest=(s.log[j].deg-ch4(m*w,o)/1000)/w;   // CO2 and N2O: degrees in the decade for a million people
      // methane counts by its change over two decades: before the game began the group gave off what it really did, and before 1850 what the game takes for those years
      const p=who.people[t],old=t-2>=from?s.m[Math.min(t-2,N-1)]*who.people[t-2]/1000:from?who.ch4[t]:G.gas.pre[t][0]*G.gas.pre[t][1]/1000*who.people[0]/ALL.people[0];
      d+=rest*p+ch4(m*p/1000,old)-who.real[t];
    }
    sum+=d;if(t===N-1)at50=sum;late+=t<Z-2?d:t<Z-1?.75*d:.25*d;        // the mean of the last two decades: of what comes in them, a part of the years feels only a part
  }
  return{at50,late};
}
// Three futures of the Earth that the climate panel describes, with their best estimate for 2081 to 2100 (IPCC 2021, table SPM.1), and what the Danish Meteorological Institute computes for Denmark
// from them for 2071 to 2100 against 1981 to 2010 (Klimaatlas v2025a). Between them there is nothing to read off: the page shows all three.
export const FUTURES=[
 {id:"low",ssp:"SSP1-2.6",deg:1.8,name:"hurtige nedskæringer",temp:1,sea:[29,40],surge:[3,9],burst:24,rain:5.7,heat:3},
 {id:"mid",ssp:"SSP2-4.5",deg:2.7,name:"middelvej",temp:1.9,sea:[36,48],surge:[4,15],burst:40,rain:12.2,heat:5},
 {id:"high",ssp:"SSP5-8.5",deg:4.4,name:"stadig mere fossilt brændsel",temp:3.4,sea:[54,66],surge:[6,39],burst:65,rain:22.6,heat:10}
];
/* made by a program from /assets/js/game/follow.js, sha256 f39ad38b697705dc */
