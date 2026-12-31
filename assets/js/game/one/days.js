// The days of a week of 2025 in the language of the page: for the hardest week of One Denmark (charts.js) and of the main game (four/weekroom.js).
const lang=()=>globalThis.document?.documentElement.lang||"en";
// Arabic with the digits 0 to 9, like all of the site
const locale=()=>({en:"en-GB",ar:"ar-u-nu-latn"})[lang()]||lang();
const day=(d,o)=>new Intl.DateTimeFormat(locale(),{timeZone:"UTC",...o}).format(new Date(Date.UTC(2025,0,1+d)));
export const dates=w=>{const d=Math.floor(w/8),x=new Intl.DateTimeFormat(locale(),{timeZone:"UTC",day:"numeric",month:"long",year:"numeric"}),a=new Date(Date.UTC(2025,0,1+d)),b=new Date(Date.UTC(2025,0,7+d));return x.formatRange?x.formatRange(a,b):x.format(a)};
export const weekday=(w,i,long)=>day(Math.floor((w+i)/8),{weekday:long?"long":"short"});
