// Four companies on one Denmark: a running game as plain text and back again. Typed arrays are kept by their name, and those that are mostly empty as a list of place and number, so that a game takes little room.
const KINDS={Float64Array,Float32Array,Uint8Array,Int8Array,Int16Array,Uint16Array,Int32Array};
export function pack(v){
  if(typeof v==="number")return Number.isFinite(v)?v:{$:v>0?"inf":v<0?"-inf":"nan"};
  if(v===null||typeof v!=="object")return typeof v==="function"?undefined:v;
  if(ArrayBuffer.isView(v)){const n=v.constructor.name,f=n==="Float32Array"?x=>+x.toPrecision(9):x=>x;let c=0;for(const x of v)if(x)c++;if(c*2<v.length){const L=[];v.forEach((x,i)=>{if(x)L.push(i,f(x))});return{$:n,n:v.length,s:L}}return{$:n,d:Array.from(v,f)}}
  if(Array.isArray(v))return v.map(x=>x===undefined?null:pack(x));
  const o={};for(const k of Object.keys(v)){const x=pack(v[k]);if(x!==undefined)o[k]=x}return o;
}
export function unpack(v){
  if(v===null||typeof v!=="object")return v;if(Array.isArray(v))return v.map(unpack);
  if(typeof v.$==="string"){if(v.$==="inf")return Infinity;if(v.$==="-inf")return-Infinity;if(v.$==="nan")return NaN;const T=KINDS[v.$];if(!T)throw new Error("saved game: "+v.$);if(v.d)return T.from(v.d);const a=new T(v.n);for(let i=0;i<v.s.length;i+=2)a[v.s[i]]=v.s[i+1];return a}
  const o={};for(const k of Object.keys(v))o[k]=unpack(v[k]);return o;
}
// jobs stand in an order, in the hands of a crew and in the list of what is built, and each time it is the same job: in the text they are named by their number
export function freeze(Z){
  const jobs={},put=j=>{if(!jobs[j.id]){const{o,...x}=j;jobs[j.id]={...x,od:o?o.id:0}}return j.id};
  return pack({...Z,co:Z.co.map(p=>({...p,crews:p.crews.map(w=>({...w,job:w.job?put(w.job):0})),orders:p.orders.map(o=>({...o,jobs:o.jobs.map(put)}))})),run:Z.run.map(x=>[put(x.job),x.tick]),jobs});
}
export function thaw(x){
  const Z=unpack(x),jobs=Z.jobs,none=()=>({id:0,jobs:[],done:0,p:{}});delete Z.jobs;for(const id in jobs)jobs[id].o=null;
  for(const p of Z.co){p.orders=p.orders.map(o=>{const od={...o};od.jobs=o.jobs.map(id=>{jobs[id].o=od;return jobs[id]});return od});p.crews=p.crews.map(w=>({...w,job:w.job?jobs[w.job]:null}))}
  for(const id in jobs){const j=jobs[id];if(!j.o)j.o=none();delete j.od}Z.run=Z.run.map(([id,tick])=>({job:jobs[id],tick}));return Z;
}
