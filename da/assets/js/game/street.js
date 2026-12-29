import{$D,$P,$Z}from"../i18n.js";// The near view of the game by the clock: the camera goes down into the streets of one town of the player, to its people, the builders at work and the persons of the game.
// A sign at the top names the town and says what goes on there; it leads to the next town and back to the whole map. Only the 3D map has a near view.
import {cameraPose} from "../../../../assets/js/game/site-visit.js";
import * as F from "./cast.js";
import * as D from "./hud.js";
import {pic} from "./dock.js";
import {ic} from "./icons.js";
import {esc} from "./fmt.js";
import {ALL,AREA} from "./state.js";
const NEAR=88,FAR=150,LOOK=7500;                                                       // how far the camera is, in km: nearer than the one the view belongs to a town, farther than the other to the whole country
const LACK={heat:"Ikke nok varme",light:"Ikke nok strøm",work:"For meget arbejde med hånden",boil:"Ikke nok damp",travel:"For få måder at rejse på"};
// o: app, stage, calm, game(): the rules while they run (live.js), hidden(): no room for the sign, moved(town): the view belongs to another town (-1: to the country),
// guest(town): a person of the team stands there, so the view can go there too, calls(town): a moment calls there (party.js)
export function createStreet(o){
  const{app,stage}=o,el=document.createElement("div");el.className="lv lv-wh";el.hidden=true;el.setAttribute("role","group");el.setAttribute("aria-label","Byen i billedet");
  let at=-1,here=-1,drawn="",still=0,site=false,inspecting=false;const deep=()=>!!stage.map&&!stage.map.flat,L=()=>o.game();
  const ok=a=>!!L().joined[a]||!!o.guest&&o.guest(a);
  // the towns of the player from west to east, and those where somebody of the team is
  const mine=()=>{const T=stage.map.map.towns;return ALL.filter(ok).sort((a,b)=>T[a].c[0]-T[b].c[0])};
  // what goes on in a town, in a few words
  function news(a,bell){
    if(o.calls&&o.calls(a))return"Et øjeblik kalder her";if(!L().joined[a])return"Endnu ikke i dit Danmark";
    const J=L().orders.flatMap(x=>x.jobs).filter(j=>j.a===a),W=J.filter(j=>j.state==="work").sort((x,y)=>x.t1-y.t1);
    if(W.length)return`<i class="ps">${W.slice(0,3).map(j=>pic(j.p)).join("")}</i>færdig i ${$D(Math.floor(W[0].t1+1e-6))}`;if(J.some(j=>j.state==="go"))return"Et hold er på vej";
    const x=bell.find(x=>x.a===a);return x?LACK[x.kind]||"Noget mangler":J.length?"Venter på et hold eller på penge":"Alt er vel";
  }
  function draw(bell=L()?L().lacks():[]){
    const l=L(),off=!l||!deep()||o.hidden();if(el.hidden!==off)el.hidden=off;if(off)return;if(here<0||!ok(here))here=mine()[0];
    const n=at>=0?at:here,sad=bell.some(x=>x.a===n),many=mine().length>1,h=`${at>=0?D.act("rise",ic("map",20),"mp","Hele kortet"):""}${many?D.act("step:-1",ic("next",18),"ar b","Byen mod vest"):""}${D.act(at>=0?"town:"+n:"go:"+n,`${$D(F.face([n,l.S.t],sad?"sad":"glad"))}<span><b>${$D(esc(AREA[n]))}</b><em>${at>=0?$D(news(n,bell)):"Gå ud i gaderne"}</em></span>`,"nm",at>=0?`${$D(AREA[n])}: åbn dens kort`:`Gå ud i gaderne i ${$D(AREA[n])}`)}${many?D.act("step:1",ic("next",18),"ar","Byen mod øst"):""}`;
    if(h!==drawn){const f=el.contains(document.activeElement)?document.activeElement.dataset.v:null;drawn=h;el.innerHTML=$Z($D(h));if(f)el.querySelector(`[data-v="${f}"]`)?.focus({preventScroll:true})}
  }
  const to=a=>{const was=at;at=a;site=false;inspecting=false;if(a>=0)here=a;app.classList.toggle("lv-in",a>=0);if(was!==a)o.moved(a);if(L())draw()};
  // slow: the first flight down is slower
  function enter(a,slow){if(!deep()||!L()||!ok(a))return false;to(a);stage.street(a,slow?1.5:2.6);return true}
  const leave=()=>{if(at>=0)to(-1)};
  function step(d){const m=mine(),i=m.indexOf(at>=0?at:here);enter(m[(i+d+m.length)%m.length])}
  // the player moves the map: the view belongs to the town below the camera, or to the country when the camera is high
  function watch(bell){
    if(!L()||!deep()){draw(bell);return}const m=stage.map,g=m.goal;
    if(site&&(m.strayed||performance.now()-still>LOOK)){site=false;if(!m.strayed&&at>=0)stage.street(at,1.8)}
    if(m.strayed){if(g.d>FAR)leave();else if(g.d<NEAR||at>=0){let b=-1,bd=1e9;m.map.towns.forEach((t,i)=>{const d=Math.hypot(t.c[0]/100-g.x,t.c[1]/100-g.y);if(d<bd){bd=d;b=i}});if(b!==at&&ok(b)&&bd<14)to(b)}}
    draw(bell);
  }
  // the camera looks at a building site of the town in view, when the player has not moved the map meanwhile
  function look(a,key){if(inspecting||a!==at||!deep()||!key||stage.map.strayed)return;const s=stage.map.find(key);if(s&&Math.hypot(s[0]-stage.map.goal.x,s[1]-stage.map.goal.y)<16){still=performance.now();site=true;stage.lookAt(s[0],s[1]+1,stage.map.goal.d);stage.map.glide(2.2)}}
  // is the town itself in the middle of the view, and has the camera arrived?
  const centre=()=>{if(at<0||!deep())return false;const m=stage.map,p=m.spots(at)[0];return Math.hypot(m.cur.x-p[0],m.cur.y-p[1]-1.4)<2.5&&m.cur.d<NEAR};
  function inspect(stop,portrait){
    if(!deep()||!L()||!ok(stop.town))return;
    if(stop.kind==="streets"){enter(stop.town);return}
    to(stop.town);inspecting=true;
    stage.lookAt(...cameraPose(stop,portrait));
    if(!o.calm())stage.map.glide(3.2);
  }
  return{el,draw,enter,leave,step,watch,look,inspect,centre,get at(){return at},get here(){return here},set here(a){here=a},get deep(){return deep()},// after a window or a card: the town again, when the camera is not there any more
    back(){if(at<0)return;const g=stage.map.goal,c=stage.map.map.towns[at].c;if(g.d>45||Math.hypot(g.x-c[0]/100,g.y-c[1]/100)>16)stage.street(at)},get since(){return performance.now()-still}};
}
/* made by a program from /assets/js/game/street.js, sha256 9a2ddad0498ff814 */
