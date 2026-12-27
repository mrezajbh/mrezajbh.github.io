// Arabic words on a canvas: the drawing keeps its order from left to right, a text with Arabic letters is read from the right.
{const A=/[\u0600-\u06ff]/,P=globalThis.CanvasRenderingContext2D?.prototype;
 if(P)for(const k of["fillText","strokeText","measureText"]){const f=P[k];P[k]=function(t,...a){return f.call(this,typeof t==="string"&&A.test(t)?"\u2067"+t+"\u2069":t,...a)}}}
