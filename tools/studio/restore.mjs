// After running the old page builder, before committing: node tools/studio/restore.mjs
// HEAD supplies the localized design. No history, network or builder files are needed.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {lstatSync, readFileSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

// Exact fingerprints of the three fragments replaced from 3ff7c88, excluding
// the generated profile links that must follow the visitor into the new layout.
const legacy = {
  en:'030fc7e5807c69703efbd4fc875bd3b5e6a5fdf64a8b5c0dc567df700be8bdb5',
  da:'cd9798b134c40afd1b62163add7974390e2daf3f4a191281878f30270f5d75dc',
  ar:'8690046bfea8bc9e5de4ea462a47a81985d8d2429d852a0c9a19deb281079e05'
};

function one(text, pattern) {
  const found = text.match(pattern);
  if (found?.length !== 1) throw Error('Expected exactly one ' + pattern);
  return found[0];
}

function parts(html, lang) {
  if (!html.includes('<html lang="'+lang+'"')) throw Error('Unexpected page language');
  const hero = one(html, /<section class="plant" id="hero"[^]*?<\/section>/g);
  const bench = one(html, /<section class="sec tight bench-sec" id="bench"[^>]*>/g);
  const links = one(html, /<ul class="intro-links" id="ilinks"[^>]*>[^]*?<\/ul>/g);
  const profile = one(links, /<!--pre-->[^]*?<!--\/pre-->/g);
  const nav = one(html, /<nav class="nav grouped" id="nav"[^]*?<\/nav>/g);
  const og = one(html, /<meta property="og:image".*\n.*\n.*\n<meta property="og:image:alt".*/g);
  const loader = one(html, /<script type="module">\n[^]*?(?=const bx=document.getElementById\("bench-app"\);)/g);
  if (html.indexOf(hero) > html.indexOf(bench)) throw Error('Unexpected plant position');
  return {hero, bench, profile, nav, og, loader};
}

export function restorePage(source, committed, lang) {
  if (!Object.hasOwn(legacy, lang)) throw Error('Unsupported language');
  const ref = committed.replaceAll('\r\n','\n'), html = source.replaceAll('\r\n','\n');
  const head = parts(ref, lang);
  const studio = one(ref, /<section class="studio" id="studio"[^]*?<\/section>/g);
  const tour = one(head.nav, /<a href="index.html#hero">[^<]+<\/a>/g);
  if (!studio.includes(head.profile) || !head.loader.includes('watchPlant(') ||
      !head.og.includes('assets/img/studio/share.jpg')) throw Error('Incomplete studio in HEAD');
  const page = parts(html, lang);
  if (html.includes('id="studio"')) {
    if (!html.includes(studio.replace(head.profile, () => page.profile)) ||
        page.hero !== head.hero || page.loader !== head.loader || page.og !== head.og ||
        !page.nav.includes(tour)) throw Error('Studio already present with other changes');
    return source;
  }
  const old = page.hero.replace(page.profile, '') + page.loader + page.og;
  if (createHash('sha256').update(old).digest('hex') !== legacy[lang] ||
      !html.includes('<main id="main">\n'+page.hero) ||
      (page.nav !== head.nav && page.nav !== head.nav.replace(tour, '')) ||
      /id="(?:assembly|plates|name)"|studio\.js/.test(html)) throw Error('Unrecognized builder output');
  const result = html.replace(page.og, () => head.og)
    .replace(page.nav, () => head.nav)
    .replace(page.hero, () => studio.replace(head.profile, () => page.profile))
    .replace(page.bench, () => head.hero+'\n\n'+page.bench)
    .replace(page.loader, () => head.loader);
  if (source.includes('\r\n') && html.replaceAll('\n','\r\n') !== source) throw Error('Mixed newlines');
  return source.includes('\r\n') ? result.replaceAll('\n','\r\n') : result;
}

export function restore(root) {
  // Preflight all locales before writing even one of them.
  const changes = [];
  for (const lang of Object.keys(legacy)) {
    const name = lang === 'en' ? 'index.html' : lang+'/index.html';
    const file = join(root, name);
    if (!lstatSync(file).isFile() || (lang !== 'en' && !lstatSync(join(root,lang)).isDirectory()))
      throw Error('Expected a regular file at '+name);
    const before = readFileSync(file, 'utf8');
    const head = execFileSync('git', ['show','HEAD:'+name], {cwd:root, encoding:'utf8'});
    try {
      const after = restorePage(before, head, lang);
      if (before !== after) changes.push({file, after});
    } catch (error) {
      throw Error(name+' — '+error.message+'. No pages written.');
    }
  }
  for (const {file, after} of changes) writeFileSync(file, after);
  return changes.length;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const count = restore(fileURLToPath(new URL('../..',import.meta.url)));
  console.log(count ? 'Restored '+count+' homepage(s). Rebuild the search indexes.' : 'Studio already present.');
}
