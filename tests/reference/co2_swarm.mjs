// Recompute the CO2 electron-transport teaching data from the complete IST-Lisbon
// LXCat text export. Usage: node tests/reference/co2_swarm.mjs /path/to/CO2_LXCat.txt
// No third-party collision tables are included in the repository.
import fs from "node:fs";
import {createHash} from "node:crypto";
import {pathToFileURL} from "node:url";
import {gas,balance,AMU,ME} from "../../assets/js/theory/electron.js";

export function readCO2(text) {
  if(!/IST-Lisbon database/i.test(text)) throw Error("Use the complete IST-Lisbon CO2 LXCat text export.");
  const L=text.replace(/\r/g,"").split("\n"), p=[], blocks=[];
  let elastic;
  for(let i=0;i<L.length;i++){
    const type=L[i].trim(); if(!["ELASTIC","EFFECTIVE","EXCITATION","IONIZATION","ATTACHMENT"].includes(type)) continue;
    const name=L[++i].trim();
    if(!/^CO2(?:\s|$)/.test(name)) throw Error("Only the complete pure CO2 set is supported.");
    const start=i+1; while(++i<L.length&&!/^\s*-{5,}\s*$/.test(L[i])) {}
    if(i===L.length) throw Error("Missing cross section table");
    const header=L.slice(start,i).join("\n");
    if(!/complete set/i.test(header)) throw Error("Not a complete-set collision block.");
    const e=[],s=[];
    while(++i<L.length&&!/^\s*-{5,}\s*$/.test(L[i])){
      if(!L[i].trim())continue;
      const a=L[i].trim().split(/\s+/).map(Number);
      if(a.length!==2||a.some(v=>!Number.isFinite(v)||v<0)||e.length&&a[0]<=e[e.length-1]) throw Error("Invalid cross section table");
      e.push(a[0]);s.push(a[1]*1e20);
    }
    if(i===L.length||e.length<2)throw Error("Incomplete cross section table.");
    if(type==="EFFECTIVE")throw Error("Expected explicit elastic momentum-transfer data in the updated IST-Lisbon set.");
    if(type==="ELASTIC"){
      if(elastic)throw Error("Duplicate elastic table"); elastic=[e,s]; blocks.push(type);continue;
    }
    const u=type==="ATTACHMENT"?e[0]:Number(header.trim().split(/\s+/)[0]);
    if(!Number.isFinite(u)||u<0)throw Error("Invalid collision threshold.");
    const kind=type==="ATTACHMENT"?"catch":type==="IONIZATION"?"charge":/v=/.test(name)?"swing":/-> CO\(/.test(name)?"split":"glow";
    p.push([name,kind,u,e,s]); blocks.push(type);
  }
  if(!elastic||blocks.length!==17||p.filter(v=>v[1]==="swing").length!==11||p.filter(v=>v[1]==="charge").length!==1||p.filter(v=>v[1]==="catch").length!==1)
    throw Error("Expected the updated 17-channel complete CO2 set (one elastic, eleven vibrational, three electronic/dissociative, one ionization and one attachment).");
  const x=[...new Set([...elastic[0],...p.flatMap(v=>v[3])])].sort((a,b)=>a-b);
  function interp(e,s,v){if(v<e[0])return 0;if(v>=e.at(-1))return s.at(-1);let a=0,b=e.length-1;while(b-a>1){let m=(a+b)>>1;if(e[m]<=v)a=m;else b=m}return s[a]+(s[b]-s[a])*(v-e[a])/(e[b]-e[a]);}
  const all=x.map(v=>interp(...elastic,v)+p.reduce((a,[,,u,e,s])=>a+(v<u?0:interp(e,s,v)),0));
  return {CO2:{m:ME/(1.24677e-5*AMU),all:[x,all],p}};
}

const rnd=(x,n=5)=>+x.toPrecision(n);
export function createTransport(text){
  const g=gas(readCO2(text),{CO2:1}), rows=[];
  const fields=[20,30,40,50,60,70,80,90,100];
  for(const td of fields){
    const c=balance(g,td,{T:300,n:320}), r=balance(g,td,{T:300,n:640});
    if(Math.abs(c.mean/r.mean-1)>.005||Math.abs(c.drift/r.drift-1)>.005||Math.abs(r.rest)>.005||r.turns>=60)
      throw Error("Numerical check failed for "+td+" Td");
    // Distribute only rounded macroscopic outputs and samples of the computed
    // energy distribution, never the input cross section tables.
    const F=[];
    for(let i=0;i<=80;i++){
      const e=.125+i*.25;
      let j=r.c.findIndex(x=>x>=e); if(j<0)break;
      const f=j===0?r.F[0]:r.F[j-1]+(r.F[j]-r.F[j-1])*(e-r.c[j-1])/(r.c[j]-r.c[j-1]);
      if(f>=1e-8)F.push([e,rnd(f,3)]);
    }
    const norm=r.F.reduce((a,f,i)=>a+f*Math.sqrt(r.c[i])*r.d[i],0);
    if(Math.abs(norm-1)>1e-9)throw Error("EEDF normalization failed");
    rows.push({td,mean_eV:rnd(r.mean),drift_km_s:rnd(r.drift/1000),
      vibration_pct:rnd(100*r.share[1]),excitation_pct:rnd(100*r.share[2]),
      modeled_dissociative_excitation_pct:rnd(100*r.share[3]),F});
  }
  return {source:"IST-Lisbon database, LXCat (export generated 2 July 2026)",input_sha256:createHash("sha256").update(text).digest("hex"),
    temperature_K:300,grid_cells:640,model:"ground-state homogeneous two-term Boltzmann; no superelastic collisions or chemistry",rows};
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  if(!process.argv[2])throw Error("Usage: node tests/reference/co2_swarm.mjs /path/to/CO2_LXCat.txt [output.json]");
  const data=createTransport(fs.readFileSync(process.argv[2],"utf8"));
  const out=JSON.stringify(data)+"\n";
  if(process.argv[3])fs.writeFileSync(process.argv[3],out);else process.stdout.write(out);
}
