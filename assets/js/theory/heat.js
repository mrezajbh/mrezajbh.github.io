// "Work or heat?": how much of the energy of a reaction must be work at a temperature, and how much can be heat. Everything from the Gibbs energies in gibbs.js, pure gases at 1 atm.
import {DRIVE,need,alone} from "./limits.js";
import {$,num} from "./kit.js";
const NAME={water:"one mol of hydrogen",co2:"one mol of CO",ch4:"two mol of hydrogen",no:"one mol of nitric oxide"};
// told(reaction, temperature): the page writes both into its address
export function work(box,{reaction="water",at=0,told=()=>{}}={}){
  let k=DRIVE.some(d=>d[0]===reaction)?reaction:"water",T=800,W=520;const H=236,x0=40,y0=206,y1=12;
  box.innerHTML=`<div class="th-win th-h"><div class="th-top"><div class="th-seg" role="group" aria-label="Reaction">${DRIVE.map(d=>`<button type="button" data-k="${d[0]}">${d[1]}</button>`).join("")}</div></div>
   <p class="th-eq"></p><div class="th-wh"><div class="th-bar big"><i class="w"></i><i class="h"></i></div><p class="th-wt"><span><i class="w"></i>Work, by power <b></b></span><span><i class="h"></i>Heat <b></b></span></p></div>
   <div class="th-svg"></div><label class="th-f"><span>Temperature <b></b><em></em></span><input type="range" step="5" aria-label="Temperature in degrees Celsius"></label><p class="th-say" aria-live="polite"></p></div>`;
  const rg=$("input",box),sv=$(".th-svg",box),d=()=>DRIVE.find(x=>x[0]===k);let sc=null;
  function chart(){const[,,,f,a,b]=d(),L=[];for(let i=0;i<=60;i++){const c=a+(b-a)*i/60;L.push([c,need(f,c)])}const hi=Math.max(...L.map(p=>p[1].all))*1.12,X=c=>x0+(W-8-x0)*(c-a)/(b-a),Y=v=>y0-(y0-y1)*Math.max(0,v)/hi,line=g=>L.map(p=>`${X(p[0]).toFixed(1)} ${Y(g(p[1])).toFixed(1)}`),st=hi>250?100:hi>120?50:25;sc={X,Y,a,b};
    let gr="";for(let v=0;v<=hi;v+=st)gr+=`<path class="th-g" d="M${x0} ${Y(v)}H${W-8}"/><text x="${x0-6}" y="${Y(v)+4}" text-anchor="end">${v}</text>`;const step=b>2000?1000:b>900?300:200;for(let c=Math.ceil(a/step)*step;c<=b;c+=step)gr+=`<text x="${X(c)}" y="${y0+17}" text-anchor="${X(c)>W-26?"end":"middle"}">${num(c)}</text>`;
    const w=line(p=>p.work),h=line(p=>p.all),z=alone(f),in_=z!=null&&z<b;
    sv.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Work and heat of ${d()[2]} at every temperature"><path class="ah" d="M${h.join("L")}L${[...w].reverse().join("L")}Z"/><path class="aw" d="M${w.join("L")}L${X(b)} ${y0}L${X(a)} ${y0}Z"/><g class="th-gr">${gr}</g>${in_?`<path class="th-ne" d="M${X(z).toFixed(1)} ${y1}V${y0}"/><text class="th-nt" x="${(X(z)+(z>b*.6?-6:6)).toFixed(1)}" y="${y1+14}" text-anchor="${z>b*.6?"end":"start"}">heat alone from ${num(5*Math.round(z/5))} °C</text>`:""}<path class="th-hand"/><circle class="th-hd" r="5"/></svg><p class="th-ax">Temperature, °C. Energy in kJ for ${NAME[k]}.</p>`}
  function look(){told(k,T);const[,,eq,f]=d(),n=need(f,T),w=Math.max(0,n.work),all=n.all,q=Math.min(all,n.heat);$(".th-eq",box).innerHTML=eq;const s=$(".th-svg svg",box),x=sc.X(T).toFixed(1);$(".th-hand",s).setAttribute("d",`M${x} ${y1-2}V${y0}`);const c=$(".th-hd",s);c.setAttribute("cx",x);c.setAttribute("cy",y1-2);
    $(".th-bar .w",box).style.width=100*w/all+"%";$(".th-bar .h",box).style.width=100*q/all+"%";const b=box.querySelectorAll(".th-wt b");b[0].textContent=num(w)+" kJ";b[1].textContent=num(q)+" kJ";$(".th-f b",box).textContent=num(T)+" °C";$(".th-f em",box).textContent=n.work>0?`at least ${num(100*w/all)}% work`:"no work needed";
    $(".th-say",box).textContent=k==="water"?(T<150?"A cold electrolyser: nearly all of the energy must be power.":T<600?"The warmer the steam, the more of the energy can be heat.":"Here solid oxide cells work. A part of the power is replaced by heat, for example from an ammonia reactor."):
      k==="co2"?(n.work>150?"Heat alone does nearly nothing. A plasma or a cell must bring the work.":n.work>0?"In a hot plasma, heat does a large part. The gas must then be cooled fast, or CO burns back.":"From here on CO₂ falls apart by heat alone."):
      k==="ch4"?(n.work>0?"Methane needs little work: for each mol of hydrogen about a tenth of what water needs.":"Hot enough: methane splits by heat alone. Power is needed only to keep the gas hot."):
      (T<1500?"Heat helps little here. Nitrogen and oxygen do not burn by themselves.":"Even at the heat of an arc work is still needed, so only a small part of the air turns into nitric oxide.")}
  function pick(j){k=j;const[,,,,a,b]=d();for(const e of box.querySelectorAll(".th-seg button"))e.setAttribute("aria-pressed",e.dataset.k===k);rg.min=a;rg.max=b;T=Math.min(b,Math.max(a,{water:800,co2:2500,ch4:700,no:2500}[k]));rg.value=T;chart();look()}
  for(const e of box.querySelectorAll(".th-seg button"))e.onclick=()=>pick(e.dataset.k);rg.oninput=()=>{T=+rg.value;look()};
  const fit=()=>{const w=Math.round(sv.clientWidth)||W;if(w!==W){W=w;chart();look()}};W=Math.round(sv.clientWidth)||W;pick(k);const set=v=>{rg.value=v;T=+rg.value;look()};if(at)set(at);addEventListener("resize",fit);return{pick,set};
}
