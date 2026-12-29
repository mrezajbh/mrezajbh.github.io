import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {connectCategories} from '../assets/js/research-directory.js';

for(const lang of ['en','da','ar'])for(const page of ['projects','posts']){
  test(lang+' '+page+' phone categories mirror the current chips and send changes back to them',()=>{
    const html=readFileSync(new URL('../'+(lang==='en'?'':lang+'/')+page+'.html',import.meta.url),'utf8');
    const options=[],clicked=[];
    const select={ownerDocument:{createElement:()=>({})},append:option=>options.push(option)};
    const chips=[...html.matchAll(/<button [^>]*data-t="([^"]+)"[^>]*>(.*?)<small>(\d+)<\/small><\/button>/g)];
    const buttons=chips.map(([,t,text,n])=>{
      const label=text.replace(/<[^>]+>/g,'').trim(),count={textContent:n};
      return {
        dataset:{t},querySelector:()=>count,click:()=>clicked.push(t),
        cloneNode:()=>({textContent:label+n,querySelector(){return {remove:()=>{this.textContent=label}}}})
      };
    });
    assert.ok(buttons.length>1);
    const all=chips[0][2].trim(), update=connectCategories(select,buttons,all);
    const selected=buttons[1].dataset.t;
    update(selected,new Map([['all',1],[selected,1]]));
    assert.deepEqual(options.map(o=>o.value),buttons.map(b=>b.dataset.t));
    assert.equal(select.value,selected);
    assert.equal(options[0].textContent,all+' (1)');
    if(page==='projects')assert.ok(options.some(o=>o.textContent==='CO₂ (0)'));
    for(const [i,option] of options.entries()){
      const count=buttons[i].querySelector('small').textContent;
      assert.equal(count,i<2?'1':'0');
      assert.ok(option.textContent.endsWith(' ('+count+')'));
      select.selectedIndex=i;
      select.onchange();
    }
    assert.deepEqual(clicked,buttons.map(b=>b.dataset.t));
    update('all',new Map());
    assert.equal(select.value,'all');
    assert.ok(options.every(o=>o.textContent.endsWith(' (0)')));
    assert.equal(clicked.length,buttons.length,'restoring a selection must not trigger another click');
  });
}
