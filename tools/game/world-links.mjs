// The WebGL bundle draws the map. All player-facing words come from the
// calling game. Share the heavy renderer without localising internal IDs.
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';

const root=new URL('../../',import.meta.url),file='assets/js/game/world.js';
const digest=createHash('sha256').update(readFileSync(new URL(file,root))).digest('hex').slice(0,16);
const output=`export {createWorld} from "../../../../${file}";
/* made by a program from /${file}, sha256 ${digest} */
`;
for(const lang of ['da','ar']){
  const url=new URL(lang+'/'+file,root);
  if(process.argv.includes('--write'))writeFileSync(url,output);
  else if(readFileSync(url,'utf8')!==output)throw new Error('Refresh '+lang+' with node tools/game/world-links.mjs --write');
}
