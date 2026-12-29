// The foreman shows a new player the first steps, one at a time: a piece on the map, the faces of the advisers, the money, the button to play, and in a later decade the builders.
// Each step comes once. Where the player stands is kept in this browser, and "No more tips" ends it.
import {face,speak,speaker} from "./cast.js";
import {star} from "./faces.js";
const KEY="game1-coach",END=9,year=t=>1850+10*t;
// what the foreman says, and what a ring points at meanwhile (the first of them that can be seen)
export const STEPS=[
  t=>({text:`Welcome, I am the foreman. This is your plan for the ${year(t)}s. Drag a card onto the map to add something, or tap a card and then a town.`}),
  ()=>({text:"Look at your advisers. Their faces show at once what they think of a move, and a gold star means that a goal is reached.",faces:true,ring:".g-ag>.r",on:"Go on"}),
  ()=>({text:"This is the money of your plan. Above 100% a part of the needs stays uncovered.",ring:'.g-ms [data-v="money"]',on:"Go on"}),
  ()=>({text:"Ready? Press this button, and my crews build it all. Ten years pass.",ring:".g-play",on:"Got it"}),
  ()=>({text:"An orange ring means that a crew has no work. Drag it to a busy town, and the new things are ready sooner there.",ring:".g-cr.idle",on:"Got it"})];
export function createCoach(o){                                         // o: app, dock, say, t (the decade), on (is the plan open on the map, with nothing under way?), known (has a card been dragged before?), idle (is there a crew without work, and a busy town?), people (opens the shelf of the builders)
  const ring=document.createElement("div"),q=s=>o.app.querySelector(s);ring.className="g-cue";ring.hidden=true;ring.setAttribute("aria-hidden","true");o.app.append(ring);
  let at=0,shown=-1,wait=0,tick=0;try{at=+localStorage.getItem(KEY)||0}catch(e){at=END}
  const keep=n=>{at=n;try{localStorage.setItem(KEY,n)}catch(e){}},later=ms=>{let n=0;const go=()=>{if(at>=END)return;if(o.on())show();else if(++n<40)wait=setTimeout(go,1500)};clearTimeout(wait);wait=setTimeout(go,ms)};      // when something is under way he waits a little
  const off=()=>{clearInterval(tick);tick=0;ring.hidden=true};
  // is the thing really to be seen, or does a box above it (the closed sheet of a phone) cut it away?
  const uncut=(x,r)=>{let t=r.top,b=r.bottom;for(let p=x.parentElement;p&&p!==o.app;p=p.parentElement)if(getComputedStyle(p).overflowY!=="visible"){const c=p.getBoundingClientRect();t=Math.max(t,c.top);b=Math.min(b,c.bottom)}return b-t>=r.height*.6};
  function point(s){
    const e=[...o.app.querySelectorAll(s)].find(x=>{const r=x.getBoundingClientRect();return r.width>4&&r.height>4&&r.top>=0&&r.bottom<=innerHeight+4&&getComputedStyle(x).visibility==="visible"&&uncut(x,r)});ring.hidden=!e;if(!e)return;
    const r=e.getBoundingClientRect(),a=o.app.getBoundingClientRect(),m=e.matches(".g-cr")?6:4;ring.style.cssText=`left:${Math.round(r.left-a.left-m)}px;top:${Math.round(r.top-a.top-m)}px;width:${Math.round(r.width+2*m)}px;height:${Math.round(r.height+2*m)}px;border-radius:${e.matches(".g-cr")?40:14}px`;
  }
  function show(){
    const x=STEPS[at](o.t());shown=at;if(!x.ring){o.dock.teach(html(x));o.say("Foreman: "+x.text);return}
    if(at===4)o.people();o.dock.words(html(x),0,off);point(x.ring);clearInterval(tick);tick=setInterval(()=>point(x.ring),250);speak(q(".g-bub .g-fg"),2200);o.say("Foreman: "+x.text);
  }
  const html=x=>`${speaker("foreman",at===3?"glad":"calm")}<b>Foreman</b><span class="am">${x.text}</span>${x.faces?`<span class="g-cf">${["treasurer","engineer","forester"].map((w,i)=>`<i class="g-hd">${face(w,["glad","calm","sad"][i])}${star(!i)}</i>`).join("")}</span>`:""}${x.on?`<span class="r"><button type="button" class="g-b" data-do="coach" data-v="on" data-f="cogo">${x.on}</button><button type="button" class="g-lnk" data-do="coach" data-v="off" data-f="cono">No more tips</button></span>`:""}`;
  return{
    // plan: a plan is open; change: the player has placed a piece; crew: has moved a crew; play: plays the decade
    see(what){
      if(at>=END)return;clearTimeout(wait);
      if(what==="plan"){shown=-1;if(at===0&&o.known())keep(1);if(at<4||o.idle())later(1500)}
      else if(what==="change"){if(at===0||at<3&&shown===at)keep(at+1);if(shown!==at&&(at<4||o.idle()))later(3200)}      // who goes on without an answer has read it
      else if(what==="crew"){if(at===4){keep(END);off()}}else if(what==="play"){off();if(at===3)keep(4)}},
    // the buttons in the bubble
    go(v){clearTimeout(wait);off();if(v==="off"){keep(END);o.dock.gone();return}keep(at===4?END:at+1);if(at<4)show();else o.dock.gone()},
    get step(){return at}
  };
}
