// Build at server startup. Keep the same asset() URLs and rendering functions
// as the live module, without booting the homepage UI or its animation clock.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve,delimiter} from 'node:path';
const require=createRequire(import.meta.url);
const {build}=require('esbuild');
const source=readFileSync('src/plant.js','utf8');
const end=source.indexOf('/* ---------- mount ---------- */');
if(end<0||!source.slice(0,end).includes('function build('))throw new Error('Review changed src/plant.js');
const page=readFileSync(new URL('./plate.js',import.meta.url),'utf8');
const bundle=await build({
  stdin:{contents:source.slice(0,end)+'\n'+page,resolveDir:resolve('tools/plant'),sourcefile:'plant-plate.js'},
  bundle:true,format:'esm',platform:'browser',
  nodePaths:(process.env.NODE_PATH||'').split(delimiter).filter(Boolean),
  write:false,minify:true,legalComments:'inline',target:'es2022'
});
process.stdout.write(bundle.outputFiles[0].contents);
