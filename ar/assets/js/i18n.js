// Arabic: a number with a sign, a range or a unit keeps its order from left to right, and the word that fits a number.
// The scripts in this folder are made from those in /assets/js by a program; only the words differ.
const L=/^[−+±≈~<>≤≥-]?\s?\d[^\u0600-\u06ff<&\u2066-\u2069]*$/;
const LATIN=/^(?=[^A-Za-zÀ-ž]*[A-Za-zÀ-ž])[^\u0590-\u08ff\u2066-\u2069\n]{3,400}$/,PLAIN=/^[A-Za-zÀ-ž][A-Za-zÀ-ž\d]*(?:[ -][A-Za-zÀ-ž]+)*$/;
/** A value that stands in a text: marked as one piece (first strong isolate) when it is more than a plain number. */
// a number whose unit was marked alone ("−0.06 ⁦°C⁩") is one piece; a number with a sign in front of Arabic words ("−3 مليار €") keeps its sign on the left
const UNIT=/^([−+±≈~<>≤≥-]?\s?\d[\d.,]*\s?)[\u2066\u2068]([^\u0590-\u08ff\u2066-\u2069<&]*)\u2069$/,SIGNED=/^[−+±≈~<>≤≥-]\s?\d[\d.,]*/;
// a value in bold with its unit behind it ("<b>35.7</b> kWh/kg") is one piece from left to right too
// a value with its unit before Arabic words ("0.206 Mt لكل TWh"): the value and its unit are one piece from left to right
const HEADQ=/^([−+±≈~<>≤≥-]?\d[\d.,]*\s?)(?:[\u2066\u2068]([^\u0590-\u08ff\u2066-\u2069<&]+)\u2069|([A-Za-zµ°€$][^\s\u0590-\u08ff\u2066-\u2069<&]*))(?=\s[\u0600-\u06ff])/;
const BOLD=/^<b>[−+±≈~-]?\d[\d.,]*<\/b>\s[\u2066\u2068]?[^\u0590-\u08ff\u2066-\u2069<&]+\u2069?$/;
export const $D=v=>{if(typeof v==="number")return v<0?"\u2068"+v+"\u2069":v;if(typeof v!=="string")return v;if(v.includes("<"))return v.length<90&&BOLD.test(v)?"\u2066"+v+"\u2069":v;const u=v.length<90&&UNIT.exec(v);if(u)return"\u2066"+u[1]+u[2]+"\u2069";
  return v.length<90&&L.test(v)?/^\d[\d.,]*%?$/.test(v)?v:"\u2068"+v+"\u2069":LATIN.test(v)&&!PLAIN.test(v)?"\u2066"+v+"\u2069":v.length<90&&/[\u0600-\u06ff]/.test(v)?HEADQ.test(v)?v.replace(HEADQ,(m,a,b,c)=>"\u2066"+a+(b||c)+"\u2069"):SIGNED.test(v)?v.replace(SIGNED,"\u2066$&\u2069"):v:v};
/** The word for a number: one|two|three to ten|more; a # in it stands for the number. */
export const $P=(v,words)=>{const w=String(words).split("|"),n=typeof v==="number"?v:parseFloat(String(v).replace(/[^\d.-]/g,"")),h=n%100,i=n===1?0:n===2?1:Number.isInteger(n)&&h>=3&&h<=10?2:3;return w[Math.min(i,w.length-1)].replace("#",()=>$D(v))};
