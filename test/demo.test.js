import test from 'node:test';
import assert from 'node:assert/strict';

// Lightweight DOM stand-in for demo wiring; not a real browser/layout test.
class Element {
  children=[]; dataset={}; options=[]; handlers={};
  constructor(value=''){this.value=value;}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=nodes;}
  setAttribute(key,value){this[key]=value;}
  addEventListener(type,fn){this.handlers[type]=fn;}
  dispatch(type){this.handlers[type]();}
}
test('demo wires draw, redraw, spread, orientation and language controls',async()=>{
  const ids=Object.fromEntries(['intro','spread-label','lang-label','reverse-label','notice','spread','draw','status','cardImages','lang','reversed'].map(id=>[id,new Element()]));
  Object.assign(ids.spread,{value:'three',options:[{},{},{}]});ids.lang.value='ko';ids.reversed.checked=true;
  globalThis.document={documentElement:{},body:{dataset:{}},getElementById:id=>ids[id],createElement:()=>new Element()};
  try{
    await import('../src/demo.js');
    assert.equal(ids.draw.textContent,'3개의 카드 뽑기');
    ids.draw.dispatch('click');assert.equal(ids.cardImages.children.length,3);
    const before=ids.cardImages.children.map(c=>c.dataset.cardId);
    ids.lang.value='en';ids.lang.dispatch('change');assert.deepEqual(ids.cardImages.children.map(c=>c.dataset.cardId),before);
    assert.equal(ids.draw.textContent,'Draw again');
    ids.draw.dispatch('click');assert.equal(ids.cardImages.children.length,3);
    ids.spread.value='one';ids.spread.dispatch('change');ids.draw.dispatch('click');assert.equal(ids.cardImages.children.length,1);
    ids.spread.value='celtic';ids.spread.dispatch('change');ids.reversed.checked=false;ids.reversed.dispatch('change');ids.draw.dispatch('click');
    assert.equal(ids.cardImages.children.length,10);
    assert.equal(new Set(ids.cardImages.children.map(c=>c.dataset.cardId)).size,10);
    assert.ok(ids.cardImages.children.every(c=>c.children[1].dataset.orientation==='upright'));
  }finally{delete globalThis.document;}
});
