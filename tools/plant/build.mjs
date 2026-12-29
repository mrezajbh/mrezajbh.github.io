#!/usr/bin/env node
// Build and validate all three plant modules in memory. Add --write to publish
// them into this checkout, and --node-modules=PATH for an isolated toolchain.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {delimiter, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {look, memory, ready} from '../i18n/pages.mjs';
import {danish, isolate} from '../i18n/split.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
const target='assets/js/plant.js';
const labels=[
  'Run the numbers ↓','Previous stop','Next stop','Close','←','→',
  'Interactive 3D model of a Power-to-X plant. Drag to turn it.',
  'Concept model, not to scale','Drag to turn','Play the animation','Pause the animation',
  'Play','Pause','Stop the tour','Play a tour of the twelve stops','Tour of the twelve stops','Stop','Tour'
];

// Localise just the structured stop data and reader-facing controls. Shader
// strings, geometry modules, station keys, CSS classes and URLs stay separate.
export function localize(source,lang,M){
  const translated=ready(root,lang);
  function text(key){
    if(key==='aspen-energy-exergy'||key==='CO₂')return key;
    const value=look(M,lang,key,'plant.js');
    if(!value)throw Error('Missing '+lang+' translation in plant.js for '+key);
    return lang==='da'?danish(value):isolate(value);
  }
  const block=/const UNITS\s*=\s*(\[[\s\S]*?\]);/.exec(source);
  if(!block)throw Error('Could not locate the UNITS data');
  // Capture the literal as data, without executing the browser module.
  const units=JSON.parse(block[1].replace(/([{,]\s*)(k|n|kick|t|m|links|legend)\s*:/g,'$1"$2":'));
  for(const stop of units){
    for(const field of ['n','kick','t','m'])stop[field]=text(stop[field]);
    if(stop.legend)stop.legend=stop.legend.map(([color,name,detail])=>[color,text(name),text(detail)]);
    stop.links=stop.links.map(([label,href])=>{
      const page=href.split(/[?#]/)[0];
      if(/^[\w-]+\.html$/.test(page)&&!translated(page))href='../'+href;
      return [text(label),href];
    });
  }
  const asset='new URL("../"+p,import.meta.url)';
  const at=source.indexOf('export async function mountPlant(');
  if(at<0||!source.includes(asset))throw Error('Review changed plant entry point or asset helper');
  const model=source.slice(0,at)
    .replace(block[0],()=> 'const UNITS='+JSON.stringify(units)+';')
    .replace(asset,'new URL("../"+p,new URL("../../../assets/js/plant.js",import.meta.url))');

  const pending=new Set(labels);
  let controls=source.slice(at).replace(/"([^"\n]*)"/g,(literal,key)=>{
    if(key===' →')return JSON.stringify(' '+text('→'));
    if(!labels.includes(key))return literal;
    pending.delete(key);
    return JSON.stringify(text(key));
  });
  if(pending.size)throw Error('Review changed plant controls: '+[...pending].join(', '));
  const step='`Stop ${i+1} of ${UNITS.length}`';
  const title=text('Stop {0} of {1}');
  if(!controls.includes(step)||!title.includes('{0}')||!title.includes('{1}'))
    throw Error('Review changed plant stop template');
  const parts=title.split(/(\{[01]\})/).map(piece=>
    piece==='{0}'?'(i+1)':piece==='{1}'?'UNITS.length':JSON.stringify(piece));
  controls=controls.replace(step,()=>parts.join('+'));
  return model+controls;
}

async function main(){
  const {values}=parseArgs({options:{write:{type:'boolean'},'node-modules':{type:'string'}}});
  const nodePaths=[values['node-modules'],...(process.env.NODE_PATH||'').split(delimiter)]
    .filter(Boolean).map(p=>resolve(p));
  const require=createRequire(import.meta.url);
  const modules=nodePaths.find(dir=>existsSync(join(dir,'esbuild')));
  const {build}=require(modules?join(modules,'esbuild'):'esbuild');
  const source=readFileSync(join(root,'src/plant.js'),'utf8'),M=memory();
  const outputs=new Map();
  for(const lang of ['en','da','ar']){
    const english=lang==='en',file=english?target:lang+'/'+target;
    const contents=english?source:localize(source,lang,M);
    const {outputFiles}=await build({
      absWorkingDir:root,nodePaths,write:false,bundle:true,format:'esm',target:'es2020',
      minify:true,charset:english?'ascii':'utf8',outfile:file,
      stdin:{contents,sourcefile:'plant.js',resolveDir:join(root,'src')}
    });
    let result=outputFiles[0].text;
    if(!english){
      const stamp=createHash('sha256').update(outputs.get(target)).digest('hex').slice(0,16);
      result+='/* made by a program from /'+target+', sha256 '+stamp+' */\n';
    }
    outputs.set(file,result);
  }
  for(const [file,contents] of outputs){
    if(values.write)writeFileSync(join(root,file),contents);
    console.log(values.write?'Wrote':'Dry run',file,Buffer.byteLength(contents),'bytes');
  }
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
