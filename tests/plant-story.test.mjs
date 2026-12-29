import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {views,poses,stories,sceneImage,neighboring,bookmarks} from '../assets/js/plant-story.js';
import {chapters} from '../assets/js/plant-tour.js';

test('the six Blender views have full responsive coverage, valid dimensions and distinct files',()=>{
  assert.deepEqual(views,['coast','wind','solar','crew','road','port']);
  const unique=new Set();
  for(const [index,name] of views.entries()){
    for(const width of [960,1600,2400]){
      const url=new URL(sceneImage(index,width));
      assert.ok(url.pathname.endsWith('/assets/img/plant/story/'+name+'-'+width+'.webp'));
      const bytes=readFileSync(url);
      assert.equal(bytes.toString('ascii',0,4),'RIFF');
      assert.equal(bytes.readUInt32LE(4)+8,bytes.length);
      assert.equal(bytes.toString('ascii',8,16),'WEBPVP8 ');
      assert.equal(bytes.readUInt16LE(26)&16383,width);
      assert.equal(bytes.readUInt16LE(28)&16383,width*9/16);
      unique.add(bytes.toString('base64',30,100));
    }
  }
  assert.equal(unique.size,18);
  assert.throws(()=>sceneImage(-1,960),RangeError);
  assert.throws(()=>sceneImage(views.length,2400),RangeError);
  assert.throws(()=>sceneImage(3,300),RangeError);
});

test('each illustration links to its related 3D view and the separate port links to the plant',()=>{
  assert.deepEqual(poses.map(i=>chapters[i][0]),['overview','wind','solar','hydrogen','fuel','overview']);
  for(let i=0;i<views.length;i++){
    assert.equal(neighboring(neighboring(i,1),-1),i);
  }
  assert.equal(neighboring(5,1),0);
  assert.equal(neighboring(0,-1),5);
  assert.equal(new Set(bookmarks).size,views.length);
  assert.ok(!bookmarks.includes('#plant-tour'));
  assert.equal(views[bookmarks.indexOf('#plant-shipping')],'port');
});

test('the homepage leads with the illustrated tour in all three languages',()=>{
  for(const [locale,tag] of [['en','Illustration'],['da','Illustration'],['ar','رسم توضيحي']]){
    const src=new URL('../'+(locale==='en'?'':locale+'/')+'index.html',import.meta.url);
    const page=readFileSync(src,'utf8');
    assert.ok(page.indexOf('id="plant-story"')>0&&page.indexOf('id="plant-story"')<page.indexOf('id="profile"'));
    assert.ok(page.includes('class="ps-tag">'+tag+'</span>'));
    assert.ok(page.includes('class="ps-live" href="#hero"'));
    assert.ok(page.includes('assets/css/plant-story.css'));
    const w=stories[locale];
    assert.equal(w.shots.length,views.length);
    assert.equal(new Set(w.shots.map(s=>s[0])).size,views.length);
    for(const [i,[name,title,copy,alt]] of w.shots.entries()){
      assert.ok(name && alt && (!i||title&&copy));
    }
    assert.ok(w.play&&w.resume&&w.expand&&w.model&&w.unavailable&&w.zoom&&w.fit);
  }
});
