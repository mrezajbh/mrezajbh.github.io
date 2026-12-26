// The seasons of the map: what each time of the year does to leaves, fields and roofs. They are a picture only: no number of the game depends on them.
// s runs from 0 to 1 through one year: 0 = first day of spring (March), .25 = summer, .5 = autumn, .75 = winter. Below zero: a summer that stays.
const up=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export const SUMMER=[0,0,0,0,0,0,0];
// [fresh green and blossom, coloured leaves, bare trees, snow, stubble and ploughed fields, falling snow, falling leaves], each 0 to 1
export function seasonOf(s){
  if(!(s>=0))return SUMMER;s%=1;
  const snow=s>.5?up(.755,.86,s):1-up(.0,.045,s),bare=s>.5?up(.665,.75,s):1-up(.015,.085,s);
  return[up(.03,.10,s)*(1-up(.19,.30,s)),up(.49,.60,s)*(1-up(.70,.76,s)),bare,snow,s>.4?up(.455,.55,s):1-up(.02,.12,s),up(.745,.78,s)*(1-up(.93,.97,s)),up(.585,.62,s)*(1-up(.71,.75,s))]
}
// the season of a day of the calendar
export const seasonAt=d=>{const y=d.getFullYear(),a=new Date(d.getMonth()<2?y-1:y,2,1);return Math.min(.999,(d-a)/864e5/365.25)};
