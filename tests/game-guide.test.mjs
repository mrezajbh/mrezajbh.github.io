import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {destinations, filterRuns, starts} from '../assets/js/game-guide.js';

const root = new URL('../',import.meta.url);
const read = file => readFileSync(new URL(file, root),'utf8');

test('guide links reach existing local resources in all three languages', () => {
  for (const lang of ['en','da','ar']) {
    const base = lang === 'en' ? root : new URL(lang+'/',root);
    for (const page of ['game-book.html','game-lessons.html','game-desk.html','game-theory.html','post-mill-to-molecule-results.html']) {
      const links = destinations(lang, page);
      assert.equal(links.filter(a => a.current).length,1);
      assert.equal(links.find(a => a.current).href,page);
      for (const {href,title} of links) {
        assert.ok(existsSync(new URL(href.endsWith('/') ? href+'index.html' : href, base)),href);
        assert.equal(title.endsWith('(EN)'),href.startsWith('../'));
        if (lang === 'ar') assert.match(title,/\p{Script=Arabic}/u);
      }
    }
    assert.equal(destinations(lang, 'game.html', true)[0].href,'game.html');
  }
  for (const {href} of destinations('en','game-results/'))
    assert.ok(existsSync(new URL('game-results/'+href,root)),href);
});

test('starting points lead to real help sections outside the playing area', () => {
  const html = read('game.html');
  const help = html.split('<div class="tl-more g-more">')[1].split('</main>')[0];
  assert.ok(help);
  for (const [id,file,titles,descriptions] of starts) {
    assert.ok(help.includes('id="'+id+'"><h2>'),id);
    for (const type of ['webp','avif']) assert.ok(existsSync(new URL('assets/img/game/moments/'+file+'.'+type,root)));
    assert.equal(titles.length,3);
    assert.equal(descriptions.length,3);
  }
});

test('world and strategy filters use the published labels and leave the paper data untouched', () => {
  const html = read('game-results/index.html');
  const body = html.split('id="all-runs"')[1].split('<tbody>')[1].split('</tbody>')[0];
  const rows = [...body.matchAll(/<tr>(.*?)<\/tr>/g)].map(([,row]) => ({
    cells:[...row.matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/g)].map(([,textContent])=>Object.freeze({textContent}))
  }));
  const maps = new Set([...html.split('id="gallery"')[1].matchAll(/<summary>(.*?)<\/summary>/g)].map(m=>m[1]));
  const worlds = new Set(rows.map(r => r.cells[0].textContent));
  const plans = new Set(rows.map(r => r.cells[1].textContent));
  assert.equal(worlds.size,14);
  assert.equal(plans.size,5);
  for (const world of worlds) {
    assert.ok(maps.has(world),world);
    assert.equal(filterRuns(rows,world,''),plans.size);
    for (const plan of plans) {
      assert.equal(filterRuns(rows,world,plan),1);
      const [visible] = rows.filter(r=>!r.hidden);
      assert.equal(visible.cells[0].textContent,world);
      assert.equal(visible.cells[1].textContent,plan);
    }
  }
  for (const plan of plans) assert.equal(filterRuns(rows,'',plan),worlds.size);
  assert.equal(filterRuns(rows,'',''),70);
  assert.ok(rows.every(r=>!r.hidden));
});
