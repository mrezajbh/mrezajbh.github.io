import{$D,$P,$Z}from"../i18n.js";import {sound} from "../../../../assets/js/game/sound.js";
// The persons of the game: people of 1850 to 2050, and three advisers, who are programs and wear a brass wheel. A program has modelled and drawn them (illustrations), and all of them are invented.
// Sheets in assets/img/game/cast: team = 7 moods x 4 persons, you = 8 persons x 4 moods (yous: small and calm), one strip of 4 frames for the writer of each letter,
// family = 20 small faces, mayor0-3 = 13 areas x 3 moods for four times (s: small), stand = whole persons. The advisers, the foreman and the player also exist as figures that move: act.js.
const PATH="../assets/img/game/cast/",AVIF=typeof CSS!=="undefined"&&!!CSS.supports&&CSS.supports("background-image",'image-set(url("a.avif") type("image/avif"))');
const img=n=>AVIF?`image-set(url(${PATH}${n}.avif) type('image/avif'),url(${PATH}${n}.webp) type('image/webp'))`:`url(${PATH}${n}.webp)`;
export const MOOD={calm:0,glad:1,sad:2,cross:3,think:4,talk:5,blink:6},TEAM={treasurer:0,engineer:1,forester:2,foreman:3},YOURS=8;
const YOU={calm:0,glad:1,sad:2,blink:3},MAYOR={calm:0,glad:1,sad:2};
const fig=(cls,x,y,m,bg)=>`<i class="g-fg ${cls}" style="--x:${x};--y:${y}" data-m="${m}" aria-hidden="true"><i${bg?` style="background-image:${img(bg)}"`:""}></i></i>`;
// sheets that will be needed soon
const had=new Set;export function load(...names){for(const n of names)if(!had.has(n)){had.add(n);const i=new Image;i.decoding="async";i.src=PATH+n+(AVIF?".avif":".webp")}}
// ---------- who the player is: one of eight figures, kept in this browser
const KEY="game1-you";let me=-1;
export function mine(){if(me<0){me=0;try{const v=+localStorage.getItem(KEY);if(v>0&&v<=YOURS)me=v-1}catch(e){}}return me}
export function choose(n){me=n;try{localStorage.setItem(KEY,n+1)}catch(e){}}
// ---------- heads and shoulders; big: the large sheet
export const team=(w,m="calm",cls="")=>fig("fg-tm "+cls,MOOD[m]??0,TEAM[w],m);
export const you=(m="calm",cls="",n=mine())=>fig("fg-yo "+cls,n,YOU[m]??0,m);
export const tiny=n=>fig("fg-ys",n,0,"still");                          // the figures to choose from
export const WRITERS=["niels","karen1","karen2","anders","marie1","marie2","johanne1","johanne2","peter","ellen1","ellen2","svend","lone1","lone2","lone3","lone4","mads","freja1","freja2","alma"];
export const writer=(t,cls="",f=0)=>fig("fg-lt "+cls,f,0,"calm",WRITERS[t]);
export const kin=t=>fig("fg-kn",t%10,Math.floor(t/10),"still");
// the mayors change with the times: from 1850, 1900, 1950 and 1990 on
export const times=t=>t<5?0:t<10?1:t<14?2:3;
export const mayor=(a,t,m="calm",big=0)=>fig("fg-my",a,MAYOR[m]??0,m,`mayor${times(t)}${big?"":"s"}`);
// ---------- a place for a figure that moves (act.js); the picture in it stays until the figure is there, and where the browser cannot draw it
let live=null;export const enliven=x=>{live=x};
export const act=(w,m="calm",view="bust",still="",cls="",more="")=>`<i class="g-act ${view} ${cls}" data-act="${w||"you"}" data-mood="${m}" data-view="${view}"${more} aria-hidden="true">${$D(still)}</i>`;
// who speaks, seen to the chest: an adviser, the foreman or the player (a mayor stays a picture in a circle)
export const speaker=(w,m="calm")=>Array.isArray(w)||w==="real"?face(w,m):act(w,m,"bust",w in TEAM?team(w,m):you(m));
// a whole person
export const whole=(w,m="calm",cls="",n=mine())=>act(w,m,"full",stand(w,m,"",n),cls);
// ---------- a face in its circle: an adviser, the foreman, the player, a mayor [area, decade], or the swan, which stands for the real Denmark
export const face=(w,m="calm",cls="",big="")=>`<i class="g-face ${Array.isArray(w)?"mayor":w||"you"} ${cls}">${Array.isArray(w)?$D(mayor(w[0],w[1],m,big)):(w==="real"?$D(fig("fg-tm "+big,0,4,"still")):(w in TEAM?$D(team(w,m,big)):$D(you(m))))}</i>`;
// ---------- whole persons: three advisers (3 moods each), the swan, builders and foreman (2 moods), the figures of the player (3 moods)
const cell=(n,cls)=>`<i class="g-std ${cls}" style="--x:${n%14};--y:${Math.floor(n/14)}" aria-hidden="true"></i>`,STAND={calm:0,glad:1,sad:2,cross:2,think:0};
export const stand=(w,m="calm",cls="",n=mine())=>cell(w==="real"?9:w==="foreman"?m==="glad"?17:13:w in TEAM?TEAM[w]*3+STAND[m]:18+n*3+STAND[m],cls);
export const builder=(n,m="calm",cls="")=>cell(10+n%3+(m==="glad"?4:0),cls);
// ---------- a little life: some of the faces that can be seen blink now and then, and who speaks moves the mouth
const FRAME={tm:{blink:[6,0],talk:[5,0]},yo:{blink:[0,3]},lt:{blink:[1,0],talk:[2,0]}},kind=e=>["tm","yo","lt"].find(k=>e.classList.contains("fg-"+k));
function put(e,what){                                                   // what: blink, talk, or nothing for the mood of the figure
  const k=kind(e),f=what&&FRAME[k]?.[what],s=e.style;if(!k)return;if(!e.dataset.at)e.dataset.at=s.getPropertyValue("--x")+","+s.getPropertyValue("--y");const[x,y]=e.dataset.at.split(",");
  if(k==="yo")s.setProperty("--y",f?f[1]:y);else s.setProperty("--x",f?f[0]:x);
}
// another mood for a face that is on the page already
export function turn(e,m){if(!e||e.dataset.m===m||!FRAME[kind(e)])return;live?.feel(e,m);const s=e.style;if(kind(e)==="yo")s.setProperty("--y",YOU[m]??0);else s.setProperty("--x",MOOD[m]??0);delete e.dataset.at;delete e.dataset.t;e.dataset.m=m}
export function alive(root,calm){
  const seen=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
  (function next(){setTimeout(()=>{
    if(!document.hidden&&!calm()){const l=[...root.querySelectorAll('.g-fg[data-m="calm"]:not([data-t])')].filter(e=>kind(e)&&seen(e));for(let i=0;i<Math.min(2,l.length);i++){const e=l[Math.floor(Math.random()*l.length)];put(e,"blink");setTimeout(()=>e.dataset.t||put(e),130)}}next();
  },1300+1900*Math.random())})();
}
// how high the voice of each person is, in Hz (sound.js)
const PITCH={treasurer:212,engineer:186,forester:112,foreman:126};
export function speak(e,ms){                                            // the mouth moves for a while
  if(e)sound.talk(PITCH[(e.closest(".g-act")||e.querySelector(".g-act"))?.dataset.act]||150,ms);
  if(!e||live?.say(e,ms)||!FRAME[kind(e)]?.talk||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const end=performance.now()+ms;e.dataset.t=1;let on=false;
  (function next(){if(!e.isConnected)return;if(performance.now()>end){delete e.dataset.t;put(e);return}on=!on;put(e,on?"talk":"");setTimeout(next,90+90*Math.random())})();
}
/* made by a program from /assets/js/game/cast.js, sha256 726920d0cca39b81 */
