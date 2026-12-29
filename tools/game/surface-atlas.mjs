// Offline texture packer. Run with Node and @napi-rs/canvas and three installed.
// Take the 1k JPG Diffuse, nor_gl and Rough maps for each of the CC0 assets
// at https://polyhaven.com/a/<name>. Store as <name>-<map>.jpg in the input
// directory. node tools/game/surface-atlas.mjs <input directory>
// Atlas coordinates are top down, 4x4 cells with a wrapped 16px gutter.
// Keep the indexes aligned with src/world/materials.js.
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {writeFileSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
const require=createRequire(import.meta.url);
const {loadImage,createCanvas}=require('@napi-rs/canvas');
const tiles=[
 'brick_wall_02',
 'clay_roof_tiles_02',
 'grey_plaster',
 'asphalt_02',
 'concrete_floor_02',
 'brick_pavement_02',
 'grass_ground',
 'wood_planks_grey',
 'metal_plate_02',
 'rusty_metal_sheet',
 'corrugated_iron_02',
 'denim_fabric',
 'reed_roof_03',
 'leafy_grass',
 'gravel_concrete_03',
 'cobblestone_pavement'
];
const n=480,pad=16,w=n+pad*2,size=4*w;
const maps=['colour','relief'].map(()=>createCanvas(size,size));
for(const [i,tile] of tiles.entries()){
  const source=async name=>{
    const im=await loadImage(join(process.argv[2],tile+'-'+name+'.jpg'));
    const c=createCanvas(n,n).getContext('2d');
    c.imageSmoothingQuality='high';
    c.drawImage(im,0,0,n,n);
    return c.getImageData(0,0,n,n).data;
  };
  const [col,nor,rough]=await Promise.all(['Diffuse','nor_gl','Rough'].map(source));
  for(const [j,map] of maps.entries()){
    const out=map.getContext('2d'),img=out.createImageData(w,w);
    const data=img.data;
    for(let y=0;y<w;y++)for(let x=0;x<w;x++){
      const m=4*((y-pad+n)%n*n+(x-pad+n)%n),k=4*(y*w+x);
      data[k]=j?nor[m]:col[m];
      data[k+1]=j?nor[m+1]:col[m+1];
      data[k+2]=j?rough[m]:col[m+2];
      data[k+3]=255;
    }
    out.putImageData(img,i%4*w,Math.floor(i/4)*w);
  }
}
for(const [i,map] of maps.entries()){
  const out=map.toBuffer('image/webp',i?76:79);
  writeFileSync('assets/img/game/world/'+['colour','relief'][i]+'.webp',out);
  console.log(out.length);
}

// Use the upper hemisphere of the CC0 kloofendal_48d_partly_cloudy_puresky
// 2k Radiance download as sky.hdr. Store square-root radiance, with the sun
// disk reconstructed analytically at runtime to avoid ringing in the mips.
const{HDRLoader}=await import(pathToFileURL(require.resolve("three/addons/loaders/HDRLoader.js")));
const {FloatType}=require('three'),bytes=readFileSync(join(process.argv[2],'sky.hdr'));
const {width,height,data}=new HDRLoader().setDataType(FloatType).parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
const sky=createCanvas(width,height/2),ctx=sky.getContext('2d'),im=ctx.createImageData(width,height/2);
for(let i=0;i<im.data.length;i++)im.data[i]=i%4===3?255:255*Math.sqrt(Math.min(1,data[i]*.95));
ctx.putImageData(im,0,0);
writeFileSync('assets/img/game/world/sky.webp',sky.toBuffer('image/webp',90));
