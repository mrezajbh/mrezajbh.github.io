// Arabic: a number with a sign, a range or a unit keeps its order from left to right, and the word that fits a number.
// The scripts in this folder are made from those in /assets/js by a program; only the words differ.
const L=/^[−+±≈~<>≤≥-]?\s?\d[^\u0600-\u06ff<&\u2066-\u2069]*$/;
const LATIN=/^(?=[^A-Za-zÀ-ž]*[A-Za-zÀ-ž])[^\u0590-\u08ff\u2066-\u2069\n]{3,400}$/,PLAIN=/^[A-Za-zÀ-ž][A-Za-zÀ-ž\d]*(?:[ -][A-Za-zÀ-ž]+)*$/;
/** A value that stands in a text: marked as one piece (first strong isolate) when it is more than a plain number. */
export const $D=v=>typeof v==="number"?v<0?"\u2068"+v+"\u2069":v:typeof v!=="string"||v.includes("<")?v:v.length<90&&L.test(v)?/^\d[\d.,]*%?$/.test(v)?v:"\u2068"+v+"\u2069":LATIN.test(v)&&!PLAIN.test(v)?"\u2066"+v+"\u2069":v;
/** The word for a number: one|two|three to ten|more; a # in it stands for the number. */
export const $P=(v,words)=>{const w=String(words).split("|"),n=typeof v==="number"?v:parseFloat(String(v).replace(/[^\d.-]/g,"")),h=n%100,i=n===1?0:n===2?1:Number.isInteger(n)&&h>=3&&h<=10?2:3;return w[Math.min(i,w.length-1)].replace("#",()=>$D(v))};
