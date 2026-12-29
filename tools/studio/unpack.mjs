// From the repository root, run node tools/studio/unpack.mjs.
// Run with meshoptimizer 1.3.0 installed (npm install --prefix tools/studio meshoptimizer@1.3.0).
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {basename} from "node:path";
import {strict as assert} from "node:assert";
import {pathToFileURL} from "node:url";
const {DESIGNS}=await import(pathToFileURL('assets/js/designs.js'));
const {MeshoptDecoder}=await import("meshoptimizer");
await MeshoptDecoder.ready;
const outDir=process.argv[2]||".git/studio/models";
mkdirSync(outDir,{recursive:true});
const norm=n=>Math.fround(Math.max(n/32767,-1));
for(const {model:{glb}} of DESIGNS){
 const input=readFileSync(glb),len=input.readUInt32LE(12);
 const j=JSON.parse(input.toString("utf8",20,20+len));
 const original=j.bufferViews, bin=input.subarray(28+len);
 const arrays=original.map(v=>{
   const e=v.extensions.EXT_meshopt_compression;
   assert.equal(e.buffer,0);
   const src=bin.subarray(e.byteOffset||0,(e.byteOffset||0)+e.byteLength);
   const dst=Buffer.alloc(v.byteLength);
   MeshoptDecoder.decodeGltfBuffer(dst,e.count,e.byteStride,src,e.mode,e.filter);
   return dst;
 });
 delete j.extensionsUsed; delete j.extensionsRequired;
 j.bufferViews=[];
 const blocks=[];
 let total=0;
 for(const a of j.accessors){
   const b=arrays[a.bufferView],v=original[a.bufferView],start=a.byteOffset||0;
   let data;
   if(a.type==="VEC3"){
     assert.equal(a.componentType,5122);assert.equal(a.normalized,true);
     data=Buffer.alloc(a.count*12);
     const low=[Infinity,Infinity,Infinity],high=low.map(()=>-Infinity);
     for(let i=0;i<a.count;i++)for(let k=0;k<3;k++){
       const x=norm(b.readInt16LE(start+i*v.byteStride+k*2));
       data.writeFloatLE(x,i*12+k*4);
       low[k]=Math.min(low[k],x);high[k]=Math.max(high[k],x);
     }
     if(a.min){assert.deepEqual(a.min.map(norm),low);a.min=low;}
     if(a.max){assert.deepEqual(a.max.map(norm),high);a.max=high;}
     a.componentType=5126;
   } else {
     assert(a.type==='SCALAR' && [5123,5125].includes(a.componentType));
     data=b.subarray(start,start+a.count*(a.componentType===5123?2:4));
   }
   delete a.normalized;
   a.byteOffset=0;a.bufferView=j.bufferViews.length;
   j.bufferViews.push({buffer:0,byteOffset:total,byteLength:data.length,target:v.target});
   const pad=(4-data.length%4)%4;
   blocks.push(data,Buffer.alloc(pad));total+=data.length+pad;
 }
 j.buffers=[{byteLength:total}];
 const utf8=Buffer.from(JSON.stringify(j));
 const json=Buffer.concat([utf8,Buffer.alloc((4-utf8.length%4)%4,32)]);
 const header=Buffer.alloc(20);header.write('glTF');header.writeUInt32LE(2,4);
 header.writeUInt32LE(28+json.length+total,8);header.writeUInt32LE(json.length,12);header.write('JSON',16);
 const binaryHeader=Buffer.alloc(8);binaryHeader.writeUInt32LE(total);binaryHeader.write("BIN\x00",4);
 const file=Buffer.concat([header,json,binaryHeader,...blocks]);
 assert.equal(file.length,header.readUInt32LE(8));
 writeFileSync(outDir+"/"+basename(glb),file);
 console.log(basename(glb),j.nodes.length,"nodes",file.length,"bytes");
}
