import{$D,$P,$Z}from"../i18n.js";// Display independently computed, rounded transport outputs, not LXCat tables.
// The reproducibility entry point is tests/reference/co2_swarm.mjs.
export function co2Row(data,td){
  if(!data?.rows?.length)throw Error("Resultater for CO2-transport er ikke tilgængelige");
  return data.rows.reduce((a,b)=>Math.abs(a.td-td)<=Math.abs(b.td-td)?a:b);
}
const fmt=(x,n=1)=>Number(x).toLocaleString("en-GB",{maximumFractionDigits:n});
const colors=["#d28e05","#9b86f2","#16a88c","#8c9aa5"];
const names=["Vibration","Elektronisk excitation","Modelleret dissociativ excitation","Anden energi"];
function chart(r){
  const W=440,H=235,X=e=>48+e/20*(W-60),Y=f=>10+(1-Math.max(0,Math.min(1,(Math.log10(f)+6)/6)))*(H-40);
  const a=[0,5,10,15,20].map(v=>`<path class="th-g" d="M${X(v)} 10V${H-30}"/><text x="${X(v)}" y="${H-9}" text-anchor="middle">${$D(v)}</text>`).join("");
  const b=[0,-2,-4,-6].map(v=>`<path class="th-g" d="M48 ${Y(10**v)}H${W-12}"/><text x="42" y="${Y(10**v)+4}" text-anchor="end">${v===0?"1":(v===-2?"10⁻²":(v===-4?"10⁻⁴":"10⁻⁶"))}</text>`).join("");
  const D=r.F.filter(([e,f])=>e<=20&&f>=1e-6).map(([e,f],i)=>`${i?"L":"M"}${X(e).toFixed(2)} ${Y(f).toFixed(2)}`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Modelleret energifordeling F for elektroner i CO₂ ved ${$D(r.td)} townsend, logaritmisk lodret skala"><g class="th-gr">${$D(a)}${$D(b)}</g><path class="th-ln" d="${D}"/></svg>`;
}
export function co2(box,data,{at=50,told=()=>{}}={}){
  const first=co2Row(data,at);
  const get=s=>box.querySelector(s);
  box.innerHTML=$Z(`<div class="th-co2-layout">
    <div class="th-win th-co2-control">
      <label class="th-f"><span>Reduceret elektrisk felt <b data-co2-field></b><em>300 K · ren CO₂</em></span>
        <input data-co2-input type="range" min="20" max="100" step="10" value="${first.td}" aria-label="Reduceret elektrisk felt i CO₂, townsend"></label>
      <div class="th-co2-scale" aria-hidden="true"><span>20 Td</span><span>50 Td</span><span>100 Td</span></div>
      <dl class="th-co2-metrics" aria-live="polite">
        <div><dt>Elektronernes middelenergi</dt><dd data-co2-mean></dd></div>
        <div><dt>Drifthastighed</dt><dd data-co2-drift></dd></div>
      </dl>
      <div class="th-sh th-co2-sh"><div class="th-bar" aria-hidden="true">${colors.map(c=>`<i style="background:${c}"></i>`).join("")}</div>
        <ul>${names.map((n,i)=>`<li><i style="background:${colors[i]}"></i><span>${$D(n)}</span><b></b></li>`).join("")}</ul>
      </div>
      <p class="th-co2-note">Energiandelene er tab af elektronenergi, ikke en omsætning eller et produktudbytte.</p>
    </div>
    <figure class="th-ch th-co2-chart"><figcaption><b>Elektronernes energifordeling F</b><span>eV<sup>−3/2</sup>, logaritmisk skala</span></figcaption><div data-co2-chart></div><p class="th-ax">Elektronenergi, eV</p>
      <p class="th-key">F er normeret, så integralet af √ε F(ε) dε er én. Kurven er beregnet, ikke målt.</p></figure>
  </div>`);
  const input=get("[data-co2-input]"), bars=[...box.querySelectorAll(".th-bar i")], labels=[...box.querySelectorAll(".th-sh li b")];
  function update(td,notify){
    const r=co2Row(data,td); input.value=r.td; input.setAttribute("aria-valuetext",$Z(`${$D(r.td)} townsend`));
    get("[data-co2-field]").textContent=$Z(`${$D(r.td)} Td`);
    get("[data-co2-mean]").textContent=$Z(`${$D(fmt(r.mean_eV,2))} eV`);
    get("[data-co2-drift]").textContent=$Z(`${$D(fmt(r.drift_km_s,1))} km/s`);
    const p=[r.vibration_pct,r.excitation_pct,r.modeled_dissociative_excitation_pct];
    p.push(Math.max(0,100-p.reduce((a,b)=>a+b,0)));
    p.forEach((v,i)=>{bars[i].style.width=v+"%";labels[i].textContent=$Z(v>0&&v<.05?"<0,05%":`${$D(fmt(v,1))}%`)});
    get("[data-co2-chart]").innerHTML=$Z($D(chart(r)));
    if(notify)told(r.td);
    return r;
  }
  input.addEventListener("input",()=>update(+input.value,true));
  update(first.td,false);
  return{set:td=>update(td,true)};
}
/* made by a program from /assets/js/theory/co2.js, sha256 c282d9a1c04a2b3f */
