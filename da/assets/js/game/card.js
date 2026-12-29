import{$D,$P,$Z}from"../i18n.js";// The postcard of a finished game: the map or the world of the player, the results and the address as one picture. It is drawn in the browser, nothing is sent anywhere.
import * as E from "./engine.js";
import * as L from "./policy.js";
import {WORLDS} from "./worlds.js";
import {pct,mt} from "./fmt.js";
export const W=1600,H=1130;
const {A,N}=E,SITE="mrezajbh.dk/game.html",SANS='"Archivo",system-ui,sans-serif',SERIF='"STIX Two Text",Georgia,serif',C={paper:"#fbf6ea",ink:"#241f15",soft:"#665d4b",line:"#dccfb2",good:"#137245",miss:"#8a5a00",you:"#257de0",real:"#7d7463",link:"#b8330a",mark:"#3b4a63"};
// what the card says. Everything comes from the played game, the same numbers as on the end page
export function words({s,real,from,mine=true,tally=null}){
  const r=E.result(s),w=s.world;
  return{mine:!!mine,title:`${mine?"Mit Danmark":"Danmark"}, 2050`,from:from>0?mine?`Det virkelige Danmark indtil ${$D(1849+10*from)}, derefter mine valg`:`Det virkelige Danmark indtil ${$D(1849+10*from)}, derefter andre valg`:`${mine?"Mine valg":"Spillet"} fra 1850 og frem`,world:w?`Verden: ${$D(WORLDS[w].name)}`:"",
    deg:`${$D(r.deg.toFixed(2))} °C`,sub:`opvarmning, hvis hele verden havde levet som dette Danmark. Med det virkelige Danmarks valg${w?" i denne verden":""}: ${$D(real.toFixed(2))} °C.`,stars:tally&&tally.of?`${$D(tally.n)} af ${$D(tally.of)} stjerner fra de tre rådgivere`:"",
    goals:[[r.marks[0],`${$D(r.cities)} af ${$D(A)} byer når nutidens liv`],[r.marks[1],`Levestandard: ${$D(pct(r.wel,1))} af de virkelige danskeres`],[r.marks[2],`Drivhusgasser i 2040'erne: ${$D(mt(r.net))} Mt om året`],[r.marks[3],"Mindre end 1,5 °C opvarmning"]]};
}
const wrap=(c,text,w)=>{const out=[];let l="";for(const x of text.split(/\s+/).filter(Boolean)){const n=l?l+" "+x:x;if(l&&c.measureText($Z($D(n))).width>w){out.push(l);l=x}else l=n}if(l)out.push(l);return out};
const box=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const cover=(c,im,x,y,w,h,px=.5,py=.5)=>{const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,k=Math.max(w/iw,h/ih);c.drawImage(im,(iw-w/k)*px,(ih-h/k)*py,w/k,h/k,x,y,w,h)};
function stamp(im,w,h){                                            // paper with holes along its edge, a small picture in the middle
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),n=Math.round(w/15),m=Math.round(h/15);x.fillStyle="#fffdf6";x.fillRect(0,0,w,h);
  x.fillStyle="#bcd6e4";x.fillRect(14,14,w-28,h-28);if(im)cover(x,im,14,14,w-28,h-28);x.globalCompositeOperation="destination-out";for(let i=0;i<=n;i++)for(const y of[0,h]){x.beginPath();x.arc(w*i/n,y,4.6,0,7);x.fill()}for(let i=0;i<=m;i++)for(const y of[0,w]){x.beginPath();x.arc(y,h*i/m,4.6,0,7);x.fill()}return c;
}
function postmark(c,x,y,r){
  c.save();c.translate(x,y);c.rotate(-.2);c.globalAlpha=.78;c.strokeStyle=c.fillStyle=C.mark;c.lineWidth=2.6;for(const q of[r,r*.66]){c.beginPath();c.arc(0,0,q,0,7);c.stroke()}
  const ring=(text,mid,out)=>{c.font=`700 ${r*.225}px ${SANS}`;c.textAlign="center";c.textBaseline="middle";const g=r*.02,w=[...text].map(t=>c.measureText($Z($D(t))).width+g),R=r*.83;let a=mid-(out?1:-1)*w.reduce((p,q)=>p+q,0)/2/R;[...text].forEach((t,i)=>{const d=w[i]/2/R*(out?1:-1);a+=d;c.save();c.rotate(a);c.translate(0,out?-R:R);c.fillText($Z($D(t)),0,0);c.restore();a+=d})};
  ring("MILL TO MOLECULE",0,true);ring("ET SPIL",0,false);c.font=`750 ${r*.44}px ${SANS}`;c.fillText("2050",0,r*.03);
  c.lineWidth=2.8;for(let i=0;i<5;i++){c.beginPath();for(let q=0;q<=r*2.05;q+=4){const u=r+8+q,v=(i-2)*r*.3+Math.sin(q/r*4.4)*r*.075;q?c.lineTo(u,v):c.moveTo(u,v)}c.stroke()}c.restore();
}
function lines(c,x,y,w,h,you,real){                                // greenhouse gases by decade: the game and the real Denmark
  const T=you.length-1,lo=Math.min(0,...you),hi=Math.max(...you,...real),X=t=>x+w*t/T,Y=v=>y+h*(hi-v)/(hi-lo);c.lineWidth=1.5;c.strokeStyle=C.line;c.beginPath();c.moveTo(x,Y(0));c.lineTo(x+w,Y(0));c.stroke();
  c.font=`450 17px ${SANS}`;c.fillStyle=C.soft;c.textBaseline="alphabetic";for(const t of[0,10,T]){c.textAlign=t===0?"left":t===T?"right":"center";c.fillText($Z(`${$D(1850+10*t)}'erne`),X(t),y+h+24)}
  const path=(v,k,b)=>{c.beginPath();v.forEach((q,t)=>t?c.lineTo(X(t),Y(q)):c.moveTo(X(0),Y(q)));c.strokeStyle=C.paper;c.lineWidth=b+4;c.lineJoin=c.lineCap="round";c.stroke();c.strokeStyle=k;c.lineWidth=b;c.stroke()};path(real,C.real,3);path(you,C.you,4.5);
  const e=real.length-1,t0=[real[e],you[T]],dot=(t,v,k)=>{c.beginPath();c.arc(X(t),Y(v),6,0,7);c.fillStyle=k;c.fill();c.lineWidth=2.5;c.strokeStyle=C.paper;c.stroke()};dot(e,t0[0],C.real);dot(T,t0[1],C.you);return{X,Y,T,free(lw,lh,L){                                        // the first place of a list (right edge, base line) that no line crosses
    const hit=([x1,y1])=>[you,real].reduce((n,v)=>{for(let i=0;i<v.length-1;i++)for(let k=0;k<=1;k+=.05){const a=X(i)+(X(i+1)-X(i))*k,b=Y(v[i])+(Y(v[i+1])-Y(v[i]))*k;if(a>x1-lw-8&&a<x1+8&&b>y1-lh-5&&b<y1+8)n++}return n},0)+(x1-lw<x||y1>y+h+4?99:0);
    return L.map(p=>[hit(p),p]).sort((a,b)=>a[0]-b[0])[0][1]}};
}
// a star as in the game (faces.js), r = its size
function star(c,x,y,r,on){c.beginPath();for(let i=0;i<10;i++){const a=Math.PI*(i/5-.5),q=i%2?r*.48:r;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}c.closePath();c.lineJoin="round";c.lineWidth=r*.24;c.strokeStyle="#8a5a00";c.stroke();c.fillStyle=on?"#ffc531":C.paper;c.fill()}
// the medals of the game hang from the upper edge of the picture, the figure of the player stands in its corner
function pinned(c,o,x0,py,pw,ph){
  const l=o.medals||[],im=o.sheet;c.save();c.shadowColor="rgba(8,18,30,.5)";c.shadowBlur=9;c.shadowOffsetX=3;c.shadowOffsetY=5;if(im&&l.length){const w=84,h=112,step=Math.min(78,(pw-300)/Math.max(1,l.length-1));l.forEach((n,i)=>c.drawImage(im,(n%5)*im.width/5,Math.floor(n/5)*im.height/3,im.width/5,im.height/3,x0+18+i*step,py-5,w,h))}c.restore();
  if(o.you1){const f=o.you1,w=248,x=x0+pw-w-4,y=py+ph-400+18;c.save();c.translate(x+w/2+14,y+377);c.scale(1,.2);const g=c.createRadialGradient(0,0,60,0,0,122);g.addColorStop(0,"rgba(8,18,30,.55)");g.addColorStop(1,"rgba(8,18,30,0)");c.fillStyle=g;c.fillRect(-130,-130,260,260);c.restore();c.drawImage(f,o.figure*w,0,w,400,x,y,w,400)}
}
// draws the card. o: words(), photo (canvas or picture), stamp (picture on the stamp), glass, note (a line of the player), you, real (gases by decade)
export function paint(o){
  const cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d"),t=o.words;c.fillStyle=C.paper;c.fillRect(0,0,W,H);c.textBaseline="alphabetic";
  const x0=48,pw=996,ph=747,py=168,rx=1088,rw=W-48-rx;
  c.fillStyle=C.ink;c.font=`650 92px ${SERIF}`;c.fillText($Z($D(t.title)),x0-4,104);c.font=`450 24px ${SANS}`;c.fillStyle=C.soft;c.fillText($Z([t.from,t.world].filter(Boolean).join(" · ")),x0,151,pw);
  c.save();box(c,x0,py,pw,ph,8);c.clip();cover(c,o.photo,x0,py,pw,ph);c.restore();pinned(c,o,x0,py,pw,ph);
  // the line of the player, in the hand of a letter
  const note=(o.note||"").trim();let fs=46,l;do{c.font=`italic 450 ${fs}px ${SERIF}`;l=wrap(c,note,pw);fs-=2}while(fs>18&&(l.length>2||l.some(q=>c.measureText($Z($D(q))).width>pw)));
  if(note){c.fillStyle=C.ink;l.slice(0,2).forEach((q,i)=>c.fillText($Z($D(q)),x0,py+ph+(l.length>1?46:62)+i*46))}
  else{c.fillStyle=C.ink;c.font=`500 36px ${SERIF}`;c.fillText("Kunne dit Danmark gøre det bedre?",x0,py+ph+58)}
  // stamp and postmark
  const sw=236,sh=191,sx=W-48-sw,st=stamp(o.stamp,sw,sh);c.save();c.shadowColor="rgba(40,30,10,.35)";c.shadowBlur=9;c.shadowOffsetY=3;c.drawImage(st,sx,40);c.restore();postmark(c,sx-86,146,82);
  // the result
  let y=376;c.fillStyle=C.ink;c.font=`760 112px ${SANS}`;c.textAlign="left";c.fillText($Z($D(t.deg)),rx-6,y);c.font=`450 26px ${SERIF}`;y+=44;for(const q of wrap(c,t.sub,rw)){c.fillText($Z($D(q)),rx,y);y+=33}
  if(t.stars){y+=14;for(let i=0;i<3;i++)star(c,rx+13+i*30,y-7,12,true);c.fillStyle=C.ink;c.font=`600 21px ${SANS}`;c.fillText($Z($D(t.stars)),rx+102,y,rw-102);y+=26}
  y+=16;for(const[ok,q]of t.goals){c.beginPath();c.arc(rx+13,y-7,13,0,7);c.fillStyle=ok?C.good:C.paper;c.fill();c.lineWidth=2.4;c.strokeStyle=ok?C.good:C.miss;c.stroke();c.lineCap=c.lineJoin="round";c.lineWidth=3.2;c.strokeStyle=ok?"#fff":C.miss;c.beginPath();if(ok){c.moveTo(rx+7,y-7);c.lineTo(rx+11.5,y-2);c.lineTo(rx+19.5,y-12)}else{c.moveTo(rx+8.5,y-11.5);c.lineTo(rx+17.5,y-2.5);c.moveTo(rx+17.5,y-11.5);c.lineTo(rx+8.5,y-2.5)}c.stroke();
    c.fillStyle=C.ink;c.font=`500 21px ${SANS}`;c.fillText($Z($D(q)),rx+38,y,rw-38);y+=39}
  // the gases
  y+=8;c.font=`650 19px ${SANS}`;c.fillStyle=C.ink;c.fillText("Drivhusgasser, millioner ton CO₂e om året",rx,y,rw);const top=y+34,ch=t.stars?138:176,q=lines(c,rx,top,rw,ch,o.you,o.real);
  c.font=`600 18px ${SANS}`;c.textAlign="right";
  const name=(text,k,L)=>{const w=c.measureText($Z($D(text))).width,[a,b]=q.free(w+32,16,L);c.fillStyle=C.ink;c.fillText($Z($D(text)),a,b);c.strokeStyle=k;c.lineWidth=4.5;c.lineCap="round";c.beginPath();c.moveTo(a-w-30,b-6);c.lineTo(a-w-10,b-6);c.stroke()},k=o.real.indexOf(Math.max(...o.real)),b=o.you[q.T],X=q.X,Y=q.Y;
  name(`det virkelige Danmark ${$D(mt(o.real[k]))}`,C.real,[[X(k)-16,Y(o.real[k])+5],[X(k)-40,Y(o.real[k])+5],[X(k)-70,Y(o.real[k])+5],[X(k)-100,Y(o.real[k])+8]]);
  name(t.mine?`mit Danmark ${$D(mt(b))}`:`dette Danmark ${$D(mt(b))}`,C.you,[[X(q.T),Y(b)-16],[X(q.T),Y(b)+26],[X(q.T-2)-14,Y(0)-10],[X(q.T-3)-14,Y(0)-10],[X(q.T-4)-14,Y(0)-10],[X(q.T-6)-14,Y(0)-10]]);c.textAlign="left";
  // where to play, and the credits
  y=py+ph+58;c.fillStyle=C.ink;c.font=`600 23px ${SANS}`;c.fillText("Spil det selv:",rx,y);const a=c.measureText("Spil det selv: ").width;c.fillStyle=C.link;c.font=`700 23px ${SANS}`;c.fillText($Z($D(SITE)),rx+a+3,y,rw-a);
  c.strokeStyle=C.line;c.lineWidth=1.5;c.beginPath();c.moveTo(x0,H-86);c.lineTo(W-48,H-86);c.stroke();c.fillStyle=C.soft;c.font=`430 15px ${SANS}`;wrap(c,`Illustration fra strategispillet Mill to Molecule. Dets regler er enklere end verden, og dets tal er ingen prognose.${o.glass?"":" Kort: arealdække © ESA WorldCover project 2021, contains modified Copernicus Sentinel data processed by the ESA WorldCover consortium, CC BY 4.0; højder SRTM og GMTED2010 (U.S. Geological Survey), EU-DEM (produced using Copernicus data and information funded by the European Union), ETOPO1 (NOAA); grænser DAGI. Tegnet med lys og skygge, højder 20 gange for høje, byer og anlæg tilføjet."}`,W-96).slice(0,4).forEach((z,i)=>c.fillText($Z($D(z)),x0,H-60+i*19));
  return cv;
}
const load=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
// the window. o: s (state at the end), you (gases by decade), path (gases of the real Denmark), real (its warming), from (first own decade), mine, tally (stars), medals (their numbers), figure (of the player), photo(w,h,dark), dark, is3d
export async function card(el,o){
  const w=WORLDS[o.s.world],t=words(o),shots={},you=o.you,real=o.path.slice(0,L.LASTREAL+1);let how=o.is3d?o.dark?"night":"day":"glass",url="",file=null,n=0,wait=0;
  el.innerHTML=$Z(`<figure class="g-post"><img alt="" width="${W}" height="${H}"><figcaption class="g-hint">Et øjeblik.</figcaption></figure>
${o.is3d?`<div class="r g-postw" role="group" aria-label="Billede på postkortet">${[["day","Landkortet om dagen"],["night","Landkortet om natten"],["glass","Verden under glas"]].map(([k,x])=>`<button type="button" class="chip" data-k="${k}">${$D(x)}</button>`).join("")}</div>`:""}
<label class="g-postl"><span>En linje fra dig på postkortet</span><input type="text" maxlength="90" autocomplete="off" placeholder="Kunne dit Danmark gøre det bedre?"></label>
<div class="g-start"><a class="btn" download="denmark-2050.jpg">Gem billedet</a><button type="button" class="g-b" data-share hidden>Del billedet</button></div><p class="g-hint">Postkortet laves i din browser. Din linje bliver hverken gemt eller sendt.</p>`);
  const q=s=>el.querySelector(s),img=q("img"),note=q("input"),save=q("a"),share=q("[data-share]");
  await Promise.all([`650 92px "STIX Two Text"`,`italic 450 46px "STIX Two Text"`,`700 24px "Archivo"`].map(f=>document.fonts.load(f).catch(()=>{})));
  const pic=n=>load(new URL(`../../img/game/${n}.webp`,new URL("../../../../assets/js/game/card.js",import.meta.url))).catch(()=>null),[im,town,sheet,you1]=await Promise.all([pic("worlds/"+w.id),pic("town6"),o.medals?.length?pic("cast/medals"):null,o.mine?pic("cast/you-big"):null]);
  async function make(){
    const my=++n;el.querySelectorAll("[data-k]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===how));
    if(!shots[how])shots[how]=(how==="glass"?im:await o.photo(1494,1120,how==="night"))||im;if(my!==n||!el.isConnected||!shots[how])return;
    const b=await new Promise(r=>paint({words:t,photo:shots[how],stamp:shots[how]===im?town:im,glass:shots[how]===im,note:note.value,you,real,sheet,you1,medals:o.medals,figure:o.figure}).toBlob(r,"image/jpeg",.9));if(my!==n||!el.isConnected||!b)return;
    if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);file=new File([b],"denmark-2050.jpg",{type:"image/jpeg"});img.src=save.href=url;img.alt=`Postkort. ${$D(t.title)}: ${$D(t.deg)} ${$D(t.sub)} ${t.stars?`${$D(t.stars)}. `:""}${t.goals.map(([ok,x])=>`${ok?"Nået":"Ikke nået"}: ${x}.`).join(" ")}`;q("figcaption").textContent="Illustration";
    try{share.hidden=!navigator.canShare?.({files:[file]})}catch(e){share.hidden=true}
  }
  el.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b){how=b.dataset.k;make()}});note.addEventListener("input",()=>{clearTimeout(wait);wait=setTimeout(make,260)});
  share.addEventListener("click",()=>navigator.share({files:[file],title:t.title,text:`${$D(t.title)}: ${$D(t.deg)}. Fra spillet Mill to Molecule, https://${$D(SITE)}`}).catch(()=>{}));
  return make();
}
/* made by a program from /assets/js/game/card.js, sha256 bc4f9a0868fbc170 */
