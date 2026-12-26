// The seasons of the map: what each time of the year does to leaves, fields and roofs. They are a picture only: no number of the game depends on them.
// s runs from 0 to 1 through one year: 0 = first day of spring (March), .25 = summer, .5 = autumn, .75 = winter. Below zero: a summer that stays.
const up=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export const SUMMER=[0,0,0,0,0,0,0,0];
// the long winter of the world where the warm current of the Atlantic has stopped (worlds.js, amoc): the same pictures at other days, so that snow lies for 5 months: the climate model of van Westen and Baatsen (2025) has 152 days of frost a year in the 13 towns. [day of the year, which picture]; between them a straight line
const LONG=[[0,.945],[.085,1],[.36,1.36],[.62,1.745],[.76,1.86],[1,1.945]];
const long=s=>{let i=1;while(s>LONG[i][0])i++;const[a,p]=LONG[i-1],[b,q]=LONG[i];return(p+(q-p)*(s-a)/(b-a))%1};
// [fresh green and blossom, coloured leaves, bare trees, snow, stubble and ploughed fields, falling snow, falling leaves, ice on the sea], each 0 to 1. cold: the long winter
export function seasonOf(s,cold){
  if(!(s>=0))return SUMMER;s%=1;const day=s;if(cold)s=long(s);
  const snow=s>.5?up(.755,.86,s):1-up(.0,.045,s),bare=s>.5?up(.665,.75,s):1-up(.015,.085,s);
  return[up(.03,.10,s)*(1-up(.19,.30,s)),up(.49,.60,s)*(1-up(.70,.76,s)),bare,snow,s>.4?up(.455,.55,s):1-up(.02,.12,s),up(.745,.78,s)*(1-up(.93,.97,s)),up(.585,.62,s)*(1-up(.71,.75,s)),cold?day>.5?up(.70,.88,day):1-up(.0,.10,day):0]
}
// the season of a day of the calendar
export const seasonAt=d=>{const y=d.getFullYear(),a=new Date(d.getMonth()<2?y-1:y,2,1);return Math.min(.999,(d-a)/864e5/365.25)};
