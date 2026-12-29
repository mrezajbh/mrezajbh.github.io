import test from 'node:test';
import assert from 'node:assert/strict';
import {watchFrames} from '../src/apart.js';
import {watchFrames as bundled} from '../assets/js/apart.js';

// The end of the exploded view is the top edge of #viewer. At the anchor
// the browser leaves 96px of the preceding section behind the sticky header.
function page(watch,hash,bottom){
  let loads=0,timer,observer;
  const root={ownerDocument:{documentElement:{}},getBoundingClientRect:()=>({bottom})};
  const win=Object.assign(new EventTarget(),{
    location:{hash},
    getComputedStyle:()=>({scrollPaddingTop:'96px'}),
    setTimeout:fn=>timer=fn,
    clearTimeout:fn=>{if(fn===timer)timer=null},
    IntersectionObserver:class{
      constructor(callback,{rootMargin}){
        this.check=()=>callback([{isIntersecting:bottom>=-parseFloat(rootMargin)}],this);
      }
      observe(target){assert.equal(target,root);observer=this;this.check()}
      disconnect(){observer=null}
    }
  });
  watch(root,()=>loads++,win);
  return {
    count:()=>loads,
    settle:()=>timer?.(),
    scroll:y=>{bottom=y;win.dispatchEvent(new Event('scroll'));observer?.check()}
  };
}

test('a direct CAD link skips the sequence until scrolling back, even if the hash jump comes after load',()=>{
  for(const watch of [watchFrames,bundled]){
    for(const start of [96,2600]){
      const p=page(watch,'#viewer',start);
      if(start>96)p.scroll(800);
      p.scroll(96);
      p.settle();
      p.scroll(-500);
      p.scroll(96);
      assert.equal(p.count(),0);
      p.scroll(300);
      p.scroll(700);
      assert.equal(p.count(),1);
    }
  }
});

test('a restored position inside the sequence and an ordinary page visit still load frames',()=>{
  const restored=page(watchFrames,'#viewer',1500);
  restored.settle();
  assert.equal(restored.count(),1);
  assert.equal(page(watchFrames,'',1500).count(),1);
});
