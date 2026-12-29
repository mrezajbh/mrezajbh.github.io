import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {restorePage} from '../tools/studio/restore.mjs';

// Build old fixtures without a historical checkout. The old loader was identical
// in every language, as were the translated plant and profile fragments across builds.
const loader = `<script type="module">
const host=document.getElementById("hero");
const go=()=>import("./assets/js/plant.js").then(m=>{mounted=true;return m.mountPlant(host)}).catch(()=>host.classList.add("noscene"));
// Keep the full-resolution still on small screens until a visitor chooses 3D or a stop.
const launch=host.querySelector(".start-plant");
const dock=host.querySelector("#dock");
let loading, mounted=false;
function start(){
  if(!loading){launch.hidden=true;loading=go();}
  return loading;
}
function select(e){
  if(mounted) return;
  const stop=e.target.closest("[data-k]")?.dataset.k || e.detail;
  if(typeof stop!=="string") return;
  start();
  import("./assets/js/plant.js").then(()=>{if(mounted)dispatchEvent(new CustomEvent("lab:select",{detail:stop}))}).catch(()=>{});
}
dock.addEventListener("click",select);
window.addEventListener("lab:select",select);
if(matchMedia("(max-width: 760px), (prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData || location.hash){
  if(!navigator.connection?.saveData)launch.hidden=false;
  launch.addEventListener("click",start);
}else if("requestIdleCallback" in window)requestIdleCallback(start,{timeout:700});else setTimeout(start,80);`;
const alt = {
  en:'Model of a Power-to-X plant with wind, solar and wave power, plasma reactors, an electrolyzer, a farm and a fuel terminal',
  da:'Model af et Power-to-X-anlæg med vind-, sol- og bølgekraft, plasmareaktorer, en elektrolysør, et landbrug og en brændstofterminal',
  ar:'نموذج لمحطة Power-to-X مع طاقة الرياح والشمس والأمواج ومفاعلات بلازما ومحلّل كهربائي ومزرعة ومحطة وقود'
};
function oldPage(html, lang) {
  const studio = html.match(/<section class="studio"[^]*?<\/section>/)[0];
  const plant = html.match(/<section class="plant"[^]*?<\/section>/)[0];
  const intro = /    <p class="role">[^]*?(?=\n   <\/div>)/;
  const profile = studio.match(intro)[0].replace(' id="name"','').replace(/<svg [^]*?<\/svg>/g,'')
    + '\n    ' + studio.match(/<ul class="intro-links".*?<\/ul>/)[0];
  const hero = plant.replace(intro, () => profile).replace('loading="lazy" decoding','fetchpriority="high" decoding');
  return html.replace(plant+'\n\n','').replace(studio, () => hero)
    .replace(/<a href="index.html#hero">[^<]+<\/a>/,'')
    .replace('assets/img/studio/share.jpg','assets/img/plant/og.jpg')
    .replace(/<meta property="og:image:alt".*/, '<meta property="og:image:alt" content="'+alt[lang]+'">')
    .replace(/<script type="module">\n[^]*?(?=const bx=)/, loader+'\n');
}
for (const lang of Object.keys(alt)) {
  const file = (lang === 'en' ? '' : lang+'/')+'index.html';
  const head = readFileSync(new URL('../'+file,import.meta.url),'utf8').replaceAll('\r\n','\n');
  const old = oldPage(head, lang);
  test(file+' restores the exact localized layout and preserves builder content', () => {
    assert.equal(restorePage(old, head, lang), head);
    const updated = html => html
      .replace(/id="ilinks"[^>]*><!--pre-->/, '$&<li><a href="/new">New link $$1</a></li>')
      .replace('<!--posts:home-->', '<!--posts:home--><article>Today</article>')
      .replace('id="featured"', 'id="featured" data-new="yes"')
      .replaceAll('\n','\r\n');
    const result = restorePage(updated(old), head, lang);
    assert.equal(result, updated(head));
    assert.equal(restorePage(result, head, lang), result);
  });
  test(file+' refuses to overwrite an unfamiliar build or a partially edited layout', () => {
    for (const [needle, replacement] of [
      ['id="dock"', 'id="changed"'], ['<h1>', '<h1 class="edit">'], ['loading=go()', 'loading=custom()'],
      ['plant/og.jpg','custom.jpg'], ['#operations','#new'], ['id="bench"','id="lost"'],
      ['id="selected"', 'id="assembly"'], ['<!--posts:home-->', '<section class="plant" id="hero"></section>']
    ]) {
      const changed = old.replace(needle,replacement);
      assert.notEqual(changed, old, needle);
      assert.throws(() => restorePage(changed, head, lang), undefined, needle);
    }
    assert.throws(() => restorePage(head.replace('studio();', ''), head, lang));
    assert.throws(() => restorePage(old, old, lang));
    assert.throws(() => restorePage(old, head, 'fr'));
  });
}
