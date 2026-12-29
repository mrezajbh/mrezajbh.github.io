import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sections,followSection} from '../assets/js/reading.js';

// Model only the class and ID lookups used by the index. Find the containing
// section in the actual page, so a link to a list below its title fails here.
function rootOf(html) {
  const tags=[...html.matchAll(/<([a-z][\w-]*)\b[^>]*>/gi)];
  const attr=(tag,key)=>tag[0].match(new RegExp('\\b'+key+'="([^"]*)"'))?.[1]||'';
  return {querySelector(selector){
    const tag=tags.find(t=>selector[0]==='#'?attr(t,'id')===selector.slice(1)
      :attr(t,'class').split(/\s+/).includes(selector.slice(1)));
    if(!tag)return null;
    const item=t=>({id:attr(t,'id'),index:t.index,tag:t[1]});
    return {...item(tag),closest(name){
      assert.equal(name,'section');
      const start=tags.findLast(t=>t[1]===name&&t.index<=tag.index);
      if(start&&start.index>html.lastIndexOf('</section>',tag.index))return item(start);
      return null;
    }};
  }};
}

test('a late lab resize preserves a bookmarked section only until navigation or user input',()=>{
  for(const action of ['pointerdown','wheel','touchstart','keydown','popstate','resize','pagehide','new-hash']){
    const root={},win=new EventTarget();
    win.location={hash:'#home-papers'};
    let update,stopped=false,visits=0;
    win.ResizeObserver=class {
      constructor(callback){update=callback}
      observe(node){assert.equal(node,root)}
      disconnect(){stopped=true}
    };
    const target={id:'home-papers',isConnected:true,scrollIntoView(options){
      assert.equal(options.behavior,'instant');
      visits++;
    }};
    followSection(root,target,win);
    update();
    assert.equal(visits,1);
    assert.ok(!stopped);
    if(action==='new-hash'){win.location.hash='#ask';update()}
    else win.dispatchEvent(new Event(action));
    assert.ok(stopped,action);
    assert.equal(visits,1);
  }
});

for(const [lang,first,last] of [['en','Research','Contact'],['da','Forskning','Kontakt'],['ar','الأبحاث','تواصل معي']]){
  test(lang+' homepage links lead to whole sections in page order, retaining the existing anchors',()=>{
    const html=readFileSync(new URL('../'+(lang==='en'?'':lang+'/')+'index.html',import.meta.url),'utf8');
    const items=sections('home',rootOf(html),lang);
    assert.deepEqual(items.map(i=>i.target.id||i.anchor),[
      'selected','ask','home-about','home-topics','bench','home-papers','home-tools',
      'home-game','home-literature','home-posts','home-cad','home-contact'
    ]);
    assert.equal(items[0].name,first);
    assert.equal(items.at(-1).name,last);
    assert.equal(new Set(items.map(i=>i.name)).size,items.length);
    for(const [i,{target,anchor}] of items.entries()){
      if(i)assert.ok(items[i-1].target.index<target.index,anchor);
      assert.equal(target.tag,anchor==='home-cad'?'a':'section');
      if(!target.id)assert.ok(!html.includes('id="'+anchor+'"'));
    }
    const noPosts=sections('home',rootOf(html.replace('class="plist"','')),lang);
    assert.deepEqual(noPosts.map(i=>i.anchor),items.map(i=>i.anchor).filter(a=>a!=='home-posts'));
  });
}
