import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {passages} from '../assets/js/research-records.js';
import * as matcher from '../assets/js/search.js';

test('the shared research module loads on browsers without RegExp lookbehind',()=>{
  const source=readFileSync(new URL('../assets/js/research-records.js',import.meta.url),'utf8');
  assert.equal(/\(\?<[=!]/.test(source),false,'lookbehind prevents the portfolio from loading');
});

test('research excerpts keep sentence punctuation and omit list separators',()=>{
  for(const [query,line] of [
    ['sample','The sample appears here!'],
    ['måling','Hvor står den næste måling?'],
    ['التجربة','أين توجد تفاصيل التجربة؟'],
    ['reference','The reference is in section 2.45.'],
    ['caption','A caption between two items']
  ]){
    const text='Other material. '.repeat(24)+'First item · '+line+(query==='caption'?' · ':'\n  ')+'Last item.';
    const index=matcher.prepare({entries:[{u:'project-example.html',t:'Example',s:[['','',text]]}]});
    assert.equal(passages(index,query,matcher)[0]?.excerpt,line);
  }
});
