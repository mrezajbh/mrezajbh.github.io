// Number formatting for the process bench.
const SUP={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};
export const sup=n=>String(n).split("").map(c=>SUP[c]||c).join("");
const loc=(v,d)=>v.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
// fixed decimals with thousands separators
export const fx=(v,d=2)=>Number.isFinite(v)?loc(Object.is(+v.toFixed(d),-0)?0:v,d):"–";
// scientific notation, n significant digits
export const sci=(v,n=3)=>{if(!Number.isFinite(v))return "–";if(v===0)return "0";let e=Math.floor(Math.log10(Math.abs(v))),m=v/10**e;
  if(Math.abs(+m.toFixed(n-1))>=10){m/=10;e++}return m.toFixed(n-1)+" × 10"+sup(e)};
// n significant digits; very large and very small numbers switch to scientific notation
export const sg=(v,n=3)=>{if(!Number.isFinite(v))return "–";if(v===0)return "0";const a=Math.abs(v);
  if(a>=1e6||a<1e-3)return sci(v,n);const d=Math.max(0,n-1-Math.floor(Math.log10(a)));return loc(v,Math.min(d,6))};
export const pc=(x,d=1)=>fx(100*x,d);
// a mass flow in kg/h with a unit that keeps the number readable
export const flow=kgph=>{if(!Number.isFinite(kgph))return ["–","kg/h"];const a=Math.abs(kgph);
  return a>=1e4?[sg(kgph/1000,3),"t/h"]:a>=1||a===0?[sg(kgph,3),"kg/h"]:[sg(kgph*1000,3),"g/h"]};
export const power=kW=>{if(!Number.isFinite(kW))return ["–","kW"];const a=Math.abs(kW);
  return a>=1e4?[sg(kW/1000,3),"MW"]:a>=1||a===0?[sg(kW,3),"kW"]:[sg(kW*1000,3),"W"]};
