import{$D,$P,$Z}from"../../i18n.js";// One Denmark: what all screens of the mode share: emblems of the companies, icons, numbers, and the sheet that slides up from below.
import {ic as old} from "../icons.js";

// ---------- the four companies: colour and shape always go together
export const WHO={
  you:{color:"#ff6a2b",ink:"#2b0f02",shape:'<circle cx="12" cy="12" r="9"/>'},
  engineer:{color:"#7396f2",ink:"#060f2c",shape:'<path d="M12 3.4 21.2 19.600H2.800z" stroke-width="2.400" stroke-linejoin="round" stroke="currentColor"/>'},
  treasurer:{color:"#ffe45c",ink:"#2b2300",shape:'<rect x="3.800" y="3.800" width="16.400" height="16.400" rx="2.600"/>'},
  forester:{color:"#86e8cc",ink:"#02261c",shape:'<path d="M3.700 13.400C3.700 6.800 9 3.200 20.300 3.700 20.900 15 17.200 20.300 10.600 20.300c-1.500 0-2.900-.4-4-1.200L3.800 21.900 2.100 20.200l2.800-2.800c-.8-1.100-1.200-2.500-1.200-4z"/>'}};
export const FREE="#8fa3b5";
// the emblem of a company as a picture in the text; o is a company of the state (S.co[c]) or its style
export const emblem=(o,size=20,cls="")=>{const w=WHO[o.style||o];return`<svg class="o1-em ${cls}" viewBox="0 0 24 24" width="${size}" height="${size}" style="color:${w.color}" fill="currentColor" aria-hidden="true">${$D(w.shape)}</svg>`};

// ---------- icons: the kinds of stations and the signs of the mode; every other name is taken from the icons of the game
const D={
  wm:'<path d="M9.600 21l.9-9.300h3L14.400 21zM12 9.700 5.200 3.900M12 9.700l6.800-5.800M12 9.700l-6.300 5.500M12 9.700l6.300 5.500"/><path d="M5.200 3.900l1.900-1.400M18.800 3.900l1.500 1.800M5.700 15.200l-1.500-1.700M18.300 15.200l-1.900 1.500"/>',
  ww:'<circle cx="12" cy="9.800" r="6.300"/><path d="M12 3.500v12.600M5.700 9.800h12.600M7.500 5.300l9 9M16.500 5.300l-9 9M3 20.200c1.500-1.200 3-1.200 4.500 0s3 1.200 4.500 0 3-1.200 4.500 0 3 1.200 4.500 0"/>',
  st:'<path d="M3.500 20.500v-10l5-3 5 3v10zM16.200 20.500V6h3.300v14.500M2.500 20.500h19"/><circle cx="8.500" cy="15.300" r="2.700"/><path d="M17.800 3.700c.2-1.300 1.300-1.600 2.500-1.400"/>',
  co:'<path d="M2.500 20.500h19M4 20.500V13h6.500v7.500M10.500 16H20v4.500M12.800 16l.5-9.500h2.400l.5 9.500M17.600 16V9.500h1.900V16"/><path d="M14.500 4c0-1.400 1.400-1.700 2.800-1.500M6 16h2.500"/>',
  tu:'<path d="M3 7.500h7v5l4 4.500M3 4.500h9.500v6.200l8.500 9.800M3 20.500h9"/><circle cx="8" cy="17" r="2.300"/><path d="M3 10.500h4"/>',
  la:'<path d="M12 8.500 8.500 21M12 8.500 15.500 21M9.900 16h4.200M10.800 12.500h2.400"/><path d="M12 7.200V2.500M12 7.200l4.700.2M12 7.200l-4.700-.2M12 7.200v4"/>',
  oi:'<path d="M12 3c3.600 4.500 5.700 7.400 5.700 10.700a5.700 5.700 0 0 1-11.400 0C6.300 10.400 8.400 7.500 12 3z"/><path d="M9.300 14.200A2.800 2.800 0 0 0 12 17"/>',
  nu:'<circle cx="12" cy="12" r="1.500"/><ellipse cx="12" cy="12" rx="9.300" ry="3.700"/><ellipse cx="12" cy="12" rx="9.300" ry="3.700" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.300" ry="3.700" transform="rotate(120 12 12)"/>',
  ga:'<path d="M12.300 3c.4 3.600 5.400 5.700 5.400 11.200a5.700 5.700 0 0 1-11.400 0c0-2.600 1.500-4 2.500-5.700.3 1.600 1 2.500 2.100 3-.2-3-.1-6 1.400-8.500z"/><path d="M12 20c-1.500-.3-2.400-1.400-2.400-2.800 0-1.300.9-2 2.400-3.400 1.500 1.400 2.400 2.100 2.400 3.400 0 1.400-.9 2.500-2.400 2.800z"/>',
  wl:'<path d="M11.300 11 10.800 21h2.400l-.5-10M12 8.200V2.200M10.800 10.200l-5.200 3.200M13.200 10.200l5.200 3.200"/><circle cx="12" cy="9.700" r="1.500"/>',
  wo:'<path d="M12 21v-4.500M12 2.800 16.700 9h-2l3.800 5.200h-2.200L18.500 17h-13l2.200-2.800H5.500L9.300 9h-2z"/>',
  se:'<path d="M12 9.500v8M12 6.500V1.800M10.900 8.700l-4.500 2.800M13.100 8.700l4.500 2.800"/><circle cx="12" cy="8.200" r="1.300"/><path d="M3 18.700c1.500-1.200 3-1.200 4.500 0s3 1.200 4.500 0 3-1.200 4.500 0 3 1.200 4.500 0M5.500 22c1.100-.7 2.200-.7 3.300 0s2.100.7 3.200 0 2.200-.7 3.300 0 2.100.7 3.200 0"/>',
  su:'<path d="M3.500 20.500 6 11.500h12l2.500 9zM4.800 16h14.400M10 11.500l-1.200 9M14 11.500l1.200 9"/><circle cx="12" cy="5" r="2.200"/><path d="M6.700 5h.9M16.400 5h.9M8.200 1.700l.7.7M15.800 1.700l-.7.7"/>',
  ca:'<path d="M3 4.500v6M3 7.500h3.500a4 4 0 0 1 4 4v1a4 4 0 0 0 4 4H21M21 13.500v6"/><path d="M2 20c1-.8 2-.8 3 0s2 .8 3 0M16 6c1-.8 2-.8 3 0s2 .8 3 0"/>',
  ba:'<rect x="2.800" y="7" width="15.700" height="10.500" rx="2.200"/><path d="M21.300 10.500v3.500M11.300 8.800l-3 3.700h4.400l-3 3.700"/>',
  fx:'<path d="M3.500 20.500v-11a3.200 3.200 0 0 1 6.400 0v11M3.500 13h6.400M2.500 20.500h19M9.900 17.500h3.600M13.500 20.500v-6H20v6"/><path d="M16.800 3.500c1.600 2.100 2.500 3.200 2.500 4.500a2.500 2.500 0 0 1-5 0c0-1.300.9-2.400 2.500-4.500z"/>',
  crown:'<path d="M3.500 18.500 2.500 7l5.300 4.300L12 4.500l4.200 6.800L21.500 7l-1 11.500zM4 21h16"/>',
  gavel:'<path d="M9 4.500 15.500 11M6.500 7 13 13.500M8 3.500l-3 3M16.500 12l-3 3M12 9.500l8.500 8.500M3 21h9"/>',
  clock:'<circle cx="12" cy="12" r="8.800"/><path d="M12 6.700V12l3.500 2.300"/>',
  copy:'<rect x="8.500" y="8.500" width="12" height="12" rx="2.500"/><path d="M15.500 5.500V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8.500a2 2 0 0 0 2 2h.5"/>',
  mast:'<path d="M12 2.500 7 21.500M12 2.500l5 19M8.300 16.500h7.400M9.500 12h5M4 7.500h16M4 7.500v2M20 7.500v2M5.500 11.900h13v1.800"/>',
  warn:'<path d="M12 3.500 21.700 20.500H2.300z"/><path d="M12 10v5M12 17.700v.1"/>',
  tag:'<path d="M3.500 11.500v-8h8l9 9-8 8z"/><circle cx="7.800" cy="7.800" r="1.300"/>',
  info:'<circle cx="12" cy="12" r="8.800"/><path d="M12 11v5.500M12 7.600v.1"/>',
  lock:'<rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/>',
  shield:'<path d="M12 3 4.500 5.800v5.700c0 4.700 3 8 7.500 9.500 4.500-1.500 7.500-4.800 7.500-9.500V5.800z"/><path d="M8.700 12l2.300 2.300 4.300-4.500"/>',
  leaf:'<path d="M4 13.500C4 7 9.300 3.500 20 4c.5 10.700-3 16-9.500 16C6.500 20 4 17.500 4 13.500zM3 21.500C6 15 10 11.500 14.500 9.500"/>',
  bill:'<path d="M5 3.500h14v17l-2.300-1.500-2.300 1.500-2.400-1.500-2.400 1.500L7.300 19 5 20.500zM8.500 8h7M8.500 11.500h7M8.500 15h4"/>',
  sun1:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700"/>',
  wind1:'<path d="M3 9h11a3 3 0 1 0-2.800-4M3 13h15.500a3 3 0 1 1-2.800 4M3 17h7a2.300 2.300 0 1 1-2.200 3"/>',
  // level 2: the laboratory, the goods, the seal of a patent, and the five works
  back:'<path d="M14.800 5.200 8 12l6.800 6.800"/>',
  flask:'<path d="M9.300 2.800h5.400M10.300 2.800v6.500L4.600 18.600a1.800 1.800 0 0 0 1.500 2.700h11.800a1.800 1.800 0 0 0 1.500-2.700L13.700 9.300V2.800M7.400 14.400h9.200"/><circle cx="10.400" cy="17.700" r=".8"/><circle cx="14" cy="17" r=".5"/>',
  wheat:'<path d="M12 21.700V9.200M12 9.200c-2-1.400-2.400-3.600 0-7 2.400 3.400 2 5.600 0 7zM12 13.800c-2.800.2-4.700-1.200-5.200-4.100 2.900-.1 4.900 1.200 5.200 4.100zM12 13.800c2.800.2 4.700-1.200 5.200-4.100-2.900-.1-4.900 1.200-5.200 4.100zM12 18.600c-2.800.2-4.700-1.200-5.200-4.100 2.900-.1 4.900 1.200 5.200 4.100zM12 18.600c2.800.2 4.700-1.200 5.200-4.100-2.900-.1-4.900 1.200-5.200 4.100z"/>',
  drop:'<path d="M12 2.700c3.700 4.600 6 7.700 6 11.200a6 6 0 0 1-12 0c0-3.500 2.300-6.600 6-11.200z"/><path d="M12 19.900v-4.700M12 16.700c.3-2.200 1.400-3.500 3.400-4M12 15.200c-.3-1.600-1.200-2.600-2.700-3"/>',
  book:'<path d="M7 2.800h11.300a1 1 0 0 1 1 1v17.400H7a2.300 2.300 0 0 1-2.300-2.300V5.100A2.300 2.300 0 0 1 7 2.800zM4.700 18.900A2.300 2.300 0 0 1 7 16.600h12.300"/><path d="M10.700 5.900h2.900M11.200 5.900v2.200l-1.900 3.200a.8.800 0 0 0 .7 1.200h4.300a.8.800 0 0 0 .7-1.200l-1.900-3.200V5.900"/>',
  seal:'<circle cx="12" cy="9.200" r="6.500"/><path d="M8.200 14.700 6.600 21.500l3.300-1.600 2.100 1.900 2.100-1.900 3.300 1.600-1.600-6.800M8.900 8h6l-1.900-1.800M15.100 10.500h-6l1.900 1.800"/>',
  ar:'<path d="M2.500 20.500h19M3.500 20.500V11l4.700-3.300L13 11v9.500M13 13.500h7.500v7M15.300 13.500V4.200h2.900v9.300"/><path d="M8.800 11.200 6.700 14.600h3l-2.100 3.400"/>',
  am:'<path d="M2.500 20.500h19M7 20.500V5.300a2.300 2.300 0 0 1 4.600 0v15.200M7 9h4.600M7 13h4.600M7 17h4.600M11.600 6.800h4.200a2.200 2.200 0 0 1 2.200 2.200v3.300"/><path d="M14.900 20.500v-5.300a3.100 2.900 0 0 1 6.200 0v5.300"/>',
  hy:'<rect x="2.800" y="12" width="18.400" height="5.600" rx="2.800"/><rect x="5.300" y="5" width="13.400" height="5.600" rx="2.800"/><path d="M6.500 17.600v2.900M17.500 17.600v2.900M3.500 20.500h17M8.300 5v5.600M6.300 12v5.600"/>',
  me:'<path d="M2.500 20.500h19M4.300 20.500V5.600a1.900 1.900 0 0 1 3.800 0v14.900M8.100 8.500h2.800M10.900 20.500V9.700a1.700 1.700 0 0 1 3.400 0v10.800M4.300 11h3.800M4.300 15h3.800"/><path d="M16.300 20.500v-6.700c0-.9 1.100-1.500 2.500-1.500s2.500.6 2.500 1.500v6.700M16.300 16.200h5"/>',
  pl:'<rect x="2.500" y="7.500" width="19" height="9" rx="3"/><path d="M5.300 12c1.700-2.900 3.300 2.900 5 0s3.300 2.900 5 0 2.300-1.800 3.400-.4M7 4.500v3M12 4.500v3M17 4.500v3M7 16.500v3M12 16.500v3M17 16.500v3"/>'};
export const ic=(name,size=22,cls="")=>D[name]?`<svg class="o1-ic ${cls}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$D(D[name])}</svg>`:old(name==="hm"?"homes":name,size);   // "hm": the houses; the word itself is a label with a translation

// level 2: the pictures of goods, crowns, seal and lab book (goods.avif, order as in GOODS of works-pics.js), w px wide
const GOOD=["bread","fuel","power","energy","tech","goods","patent","book"];
export const good=(k,w=30,cls="")=>{const i=GOOD.indexOf(k);return`<span class="o1-gd ${cls}" style="--w:${w}px;--x:${i%4};--y:${i>>2}" aria-hidden="true"></span>`};

// ---------- small helpers
export const el=html=>{const t=document.createElement("template");t.innerHTML=$Z($D(html.trim()));return t.content.firstElementChild};
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// a number with n digits that count, a whole number from 100 on
export const num=(x,n=2)=>{if(!x||!isFinite(x))return"0";const d=Math.max(0,Math.min(4,n-1-Math.floor(Math.log10(Math.abs(x)))));return x.toLocaleString("en-US",{maximumFractionDigits:d}).replace("-","−")};
export const plus=(x,n=2)=>(x>0?"+":"")+num(x,n);
export const pct=(x,d=0)=>(100*x).toFixed(d).replace("-","−")+"%";
export const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;

// ---------- the sheet. One sheet at a time. half: the board stays free above it and can be used; tall: up to the top bar; full: the whole screen (a scene).
// sheet.open({id,title,sub,icon,body,foot,size,lock,onclose}) gives the element back; opening the same id again changes the content without a movement. lock: it cannot be closed (a scene that wants an answer).
// #o1 hears "o1:sheet" with detail {id,size,height} after every opening and {id:"",height:0} after closing: the page stops the clock and moves the camera there.
let now=null,back=null,pushed=false;
const root=()=>document.getElementById("o1"),tell=(id,size,height)=>root().dispatchEvent(new CustomEvent("o1:sheet",{detail:{id,size,height}}));
export const sheet={
  get id(){return now?now.id:""},get el(){return now?now.el:null},
  open({id,title="",sub="",icon="",body="",foot="",size="half",lock=false,onclose=null}){
    const same=now&&now.id===id,head=`<header class="o1-sh">${lock?"":'<i class="o1-grip" aria-hidden="true"></i>'}${icon?`<span class="o1-si">${$D(icon)}</span>`:""}<div><h2 tabindex="-1">${$D(title)}</h2>${sub?`<p>${$D(sub)}</p>`:""}</div>${lock?"":`<button type="button" class="o1-i o1-x" aria-label="Luk">${$D(ic("close",22))}</button>`}</header>`;
    let e=now&&now.el;if(!e){e=el('<section class="o1-sheet" role="dialog" aria-labelledby="o1-st"></section>');root().append($Z($D(e)));back=document.activeElement}
    const y=same?e.querySelector(".o1-sb")?.scrollTop||0:0;
    e.dataset.id=id;e.dataset.size=size;e.innerHTML=$Z(`${$D(head)}<div class="o1-sb"></div>${foot?`<footer class="o1-sf"></footer>`:""}`);e.querySelector("h2").id="o1-st";
    const b=e.querySelector(".o1-sb"),f=e.querySelector(".o1-sf");typeof body==="string"?b.innerHTML=$Z($D(body)):b.append($Z($D(body)));if(f)typeof foot==="string"?f.innerHTML=$Z($D(foot)):f.append($Z($D(foot)));b.scrollTop=y;
    e.setAttribute("aria-modal",size==="full"?"true":"false");for(const x of root().children)if(x!==e)x.inert=size==="full";
    if(now&&!same&&now.onclose)now.onclose("next");now={id,el:e,size,lock,onclose};
    if(!pushed&&!lock){history.pushState({o1:1},"");pushed=true}
    if(!same){e.classList.remove("on");void e.offsetHeight;e.classList.add("on");e.querySelector("h2").focus({preventScroll:true})}
    e.querySelector(".o1-x")?.addEventListener("click",()=>sheet.close());if(!lock)drag(e);
    tell(id,size,e.offsetHeight);return e},
  close(why="close"){if(!now)return;const n=now;now=null;n.el.classList.remove("on");for(const x of root().children)x.inert=false;setTimeout(()=>n.el.remove(),still()?0:220);
    if(pushed){pushed=false;if(why!=="back")history.back()}
    if(back&&back.isConnected)back.focus({preventScroll:true});n.onclose&&n.onclose(why);tell("","",0)}};
addEventListener("popstate",()=>{if(pushed&&now){if(now.lock){history.pushState({o1:1},"");return}sheet.close("back")}else pushed=false});
addEventListener("keydown",e=>{if(e.key==="Escape"&&now&&!now.lock){e.preventDefault();sheet.close()}});
// pull the sheet down to close it
function drag(e){const hd=e.querySelector(".o1-sh");let y0=null,d=0;hd.addEventListener("pointerdown",v=>{if(v.target.closest("button"))return;y0=v.clientY;d=0;hd.setPointerCapture(v.pointerId);e.style.transition="none"});
  hd.addEventListener("pointermove",v=>{if(y0===null)return;d=Math.max(0,v.clientY-y0);e.style.transform=`translateY(${d}px)`});
  const up=()=>{if(y0===null)return;y0=null;e.style.transition="";e.style.transform="";if(d>70)sheet.close()};hd.addEventListener("pointerup",up);hd.addEventListener("pointercancel",up)}
/* made by a program from /assets/js/game/one/kit.js, sha256 1558e4b9df8e9e76 */
