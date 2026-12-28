// Danish: numbers as a Danish reader writes them (1,234.5 becomes 1.234,5) and the word that fits a number.
// The scripts in this folder are made from those in /assets/js by a program; only the words and the numbers differ.
// 1,234 and 1.234 mean different things in the two languages. A number of this kind carries an invisible mark once it is
// written in Danish, so that it is never turned twice; $Z takes the marks away where the text goes into the page.
const MARK="\u2060",WORDS=/\b(?:BY|BY-NC|BY-SA|BY-NC-ND|BY-NC-SA|Python|Python 3\.\d+ og|[Rr]ev\.|[Rr]evision|[Vv]ersion|[Vv]|Node|Cantera|Blender|CoolProp|Keras|OPEM|GRI-Mech|HIAD|Aspen Plus|HYSYS|Section|[Aa]fsnit|three\.js|Fig\.|figur|GPL-|Apache|MIT|PyPSA|numpy|Julia|RC|arXiv)[\s\u00a0]?$/,LABEL=/\b(?:[Ll]igning(?:erne)?|[Tt]abel(?:lerne)?|[Aa]fsnit|[Ff]igur|Fig\.|Section)[\s\u00a0](?:\d+(?:\.\d+)+[\s\u00a0](?:og|til)[\s\u00a0])?$/;
const turn=s=>s.replace(/\d[\d.,\u2060]*/g,(m,at)=>{const end=/[.,]*$/.exec(m)[0],n=m.slice(0,m.length-end.length),a=s[at-1]||" ",z=s[at+n.length]||" ";
 if(!/^(?:\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+)$/.test(n)||/[a-zæøåα-ω_./#:]/i.test(a)||a==="-"&&/[a-zæøåα-ω]/i.test(s[at-2]||" ")||/[a-zæøå_/]/i.test(z)||!n.includes(",")&&(WORDS.test(s.slice(0,at))||LABEL.test(s.slice(0,at))))return m;
 const d=n.replace(/[.,]/g,c=>c===","?".":",");return d.replace(/^(\d{1,3}[.,])(\d{3})$/,"$1"+MARK+"$2")+end});
/** A value that a reader sees: numbers get their Danish form; markup stays as it is, because its parts went through here before. */
export const $D=v=>typeof v==="number"?Number.isInteger(v)?v:turn(String(v)):typeof v==="string"&&/\d[.,]\d/.test(v)&&!v.includes("<")?turn(v):v;
/** The word for a number: "dag|dage"; a # in it stands for the number. */
export const $P=(v,words)=>{const w=String(words).split("|"),n=typeof v==="number"?v:parseFloat(String(v).replace(/[^\d.-]/g,""));return w[n===1?0:w.length-1].replace("#",()=>$D(v))};
/** A text on its way into the page, without the marks. */
export const $Z=v=>typeof v==="string"&&v.includes(MARK)?v.replaceAll(MARK,""):v;
