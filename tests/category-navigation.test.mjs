import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {currentDestination,groupNavigation} from '../assets/js/navigation.js';

const read = file => readFileSync(new URL('../' + file,import.meta.url),'utf8');
const url = path => new URL(path,'https://example.test/');
const items = folder => JSON.parse(read(folder+'assets/js/site.js').match(/const NAV=(\[.*\]);/)[1]);

test('a directory is a location on a detail page, and the current page on its own index',()=>{
  const links = new Set(items('').map(([file])=>file));
  links.add('project-neutron-imaging-psi.html');
  for (const [file,key] of [
    ['project-plasma-co2-methanol.html','projects'],['design-mrgap-five-node.html','designs'],
    ['post-mill-to-molecule-results.html','posts'],['tool-gpu-chip-heat.html','tools'],
    ['game-book.html','game'],['game-desk.html','game'],['game-theory.html','game'],['game-lessons.html','game']
  ]) {
    const parent=key+'.html';
    assert.deepEqual(currentDestination(key,parent,links,url(file)),[parent,'location']);
    assert.deepEqual(currentDestination(key,parent,links,url(parent)),[parent,'page']);
  }
  const exact='project-neutron-imaging-psi.html';
  assert.deepEqual(currentDestination('projects','projects.html',links,url(exact)),[exact,'page']);
  assert.deepEqual(currentDestination('404',undefined,links,url('missing/')),[]);
});

// Model native disclosures and the focus changes requested by our key handlers.
function fixture(t,lang) {
  const folder = lang === 'en' ? '' : lang+'/';
  const node = tag => ({
    tag,children:[],listeners:{},classList:Object.assign(new Set(),{contains(k){return this.has(k)},remove(k){this.delete(k)}}),
    get firstElementChild(){return this.children[0]},
    append(...children){for(const c of children){c.parent=this;this.children.push(c)}},
    replaceChildren(...children){this.children=[];this.append(...children)},
    closest(tag){return tag===this.tag?this:this.parent?.closest(tag)},
    contains(target){return target===this || this.children.some(c=>c.contains(target))},
    querySelectorAll(tag){return this.children.flatMap(c=>c.tag===tag?[c]:c.querySelectorAll(tag))},
    querySelector(tag){return this.querySelectorAll(tag)[0]},
    setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},
    focus(){doc.activeElement=this},
    addEventListener(type,fn){this.listeners[type]=fn}
  });
  const nav=node('nav'),button=node('button'),win=node('window'),compact=node('media');
  const doc=Object.assign(node('document'),{createElement:node,querySelector:()=>button});
  const location=url(folder);
  for (const [key,value] of Object.entries({document:doc,window:win,location,matchMedia:()=>compact})) {
    const old=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key]});
  }
  groupNavigation(nav,items(folder),'home',lang,()=>{});
  function key(target,key){
    nav.listeners.keydown({target,key,preventDefault(){},stopPropagation(){}});
    return doc.activeElement;
  }
  function address(path){
    location.href=url(folder+path).href;
    win.listeners.hashchange();
    const selected=nav.querySelectorAll('a').filter(a=>a['aria-current']);
    assert.equal(selected.length,1);
    return selected[0].href;
  }
  return {nav,key,address,compact};
}

for (const lang of ['en','da','ar']) test(lang+' menu tracks the tour, simulator and research links and supports keyboard navigation',async t=>{
  const {nav,key,address,compact}=fixture(t,lang);
  const [home,research,lab,resources,game,about]=nav.children;
  assert.equal(home['aria-current'],'page');
  assert.equal(address('#plant-bunkering'),'index.html#plant-story');
  assert.ok(lab.classList.has('here'));
  assert.equal(address('index.html?unit=plant#bench'),'index.html?unit=plant#bench');
  assert.equal(address('index.html?unit=pem#bench'),'index.html?unit=dbd#bench');
  assert.equal(address('#ask'),'index.html#ask');
  assert.ok(!lab.classList.has('here') && research.classList.has('here'));
  assert.equal(address('#profile'),'index.html');
  const next=lang==='ar'?'ArrowLeft':'ArrowRight';
  assert.equal(key(home,next),research.firstElementChild);
  assert.equal(key(research.firstElementChild,'ArrowDown').href,'research.html');
  assert.equal(key(document.activeElement,'End').href,'index.html#ask');
  assert.equal(key(document.activeElement,'Escape'),research.firstElementChild);
  assert.equal(research.open,false);
  assert.equal(key(resources.firstElementChild,next),game);
  assert.equal(key(about.firstElementChild,next),home);
  compact.matches=true;
  nav.classList.add('open');nav.scrollTop=0;
  nav.getBoundingClientRect=()=>({top:60,bottom:390});
  lab.getBoundingClientRect=()=>({top:170,bottom:550});
  lab.open=true;
  lab.listeners.toggle();
  assert.equal(nav.scrollTop,110,'tall categories align with the top of a short mobile sheet');
  lab.open=false;
  assert.equal(key(lab.firstElementChild,'ArrowUp').href,'tools.html');
  lab.listeners.toggle();
  assert.equal(nav.scrollTop,110,'keep the last keyboard-focused link in view');
  await Promise.resolve();
});
