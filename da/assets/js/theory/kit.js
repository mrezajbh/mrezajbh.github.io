import{$D,$P,$Z}from"../i18n.js";// Small helpers of the page of the theory
export const $=(q,o=document)=>o.querySelector(q);
export const num=(x,k=0)=>(+x).toLocaleString("en-US",{minimumFractionDigits:k,maximumFractionDigits:k}).replace("-","−");
export const el=(h,t="div",c="")=>{const e=document.createElement(t);e.innerHTML=$Z($D(h));if(c)e.className=c;return e};
export const svg=(w,h,inner,say)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${say}">${$D(inner)}</svg>`;
// what stays in the browser: {part of the page: what is solved}
export function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"{}")||{};localStorage.setItem(k,JSON.stringify(v))}catch{}return v||{}}
const calm=matchMedia("(prefers-reduced-motion:reduce)");export const still=()=>calm.matches;
export const seen=(e,f)=>new IntersectionObserver(L=>f(L[L.length-1].isIntersecting),{rootMargin:"40px"}).observe(e);
/* made by a program from /assets/js/theory/kit.js, sha256 4cfd29a20a7231cf */
