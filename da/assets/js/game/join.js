import{$D,$P,$Z}from"../i18n.js";// One helper without any import, so that every script of the game and of its other pages can use it.
// a list for the reader, written as whole sentences so that every language can join in its own way: "" = commas, "and" or "or" = that word before the last item, "&" = "and" between all, ";" = semicolons
export const listing=(l,end="")=>{let s="";l.forEach((x,i)=>{s=!i?String(x):end==="&"||(end==="and"&&i===l.length-1)?`${$D(s)} og ${$D(x)}`:end==="or"&&i===l.length-1?`${$D(s)} eller ${$D(x)}`:end===";"?`${s}; ${x}`:`${s}, ${x}`});return s};
// a sign before an amount ("+" and "2.9 bn €"). In a page that runs from the right (Arabic) the sign goes into the amount's own piece from the left,
// else the browser draws it behind the digits ("2.9+"); in every other page it is sign + text
// a value and the text of its unit ("1" and "Mt a year") as one text: a template then takes them as one value, and a page that runs from the right
// keeps the number and the unit together before the words that follow
export const valued=(n,u)=>n+" "+u;
export const signed=(s,t)=>{if(!s||typeof document==="undefined"||document.documentElement.dir!=="rtl")return s+t;if(/^[\u2066-\u2068]/.test(t))return t[0]+s+t.slice(1);const m=/^[^\u0590-\u08ff\u2066-\u2069]*[^\s\u0590-\u08ff\u2066-\u2069]/.exec(t);return m?"\u2066"+s+m[0]+"\u2069"+t.slice(m[0].length):s+t};
/* made by a program from /assets/js/game/join.js, sha256 b07bd0ec94b4190f */
