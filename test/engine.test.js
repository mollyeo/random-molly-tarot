import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS, SPREADS, drawCards, drawSpread, getCard } from '../src/index.js';
test('full deck has 22 major and four sets of 14 minor cards',()=>{
  assert.equal(CARDS.length,78);assert.equal(new Set(CARDS.map(c=>c.id)).size,78);
  assert.equal(CARDS.filter(c=>c.arcana==='major').length,22);
  for(const suit of ['wands','cups','swords','pentacles']) assert.equal(CARDS.filter(c=>c.suit===suit).length,14);
});
test('all cards have bilingual names and original keywords in both orientations',()=>{
  for(const card of CARDS) for(const lang of ['ko','en']){
    assert.ok(card.name[lang]);for(const orientation of ['upright','reversed'])assert.ok(card.keywords[orientation][lang]);
  }
});
test('preserves all 156 legacy filenames, including skipped 88.jpg',()=>{
  const expected=Array.from({length:157},(_,i)=>i+1).filter(i=>i!==88).map(i=>i+'.jpg').sort();
  assert.deepEqual(CARDS.flatMap(c=>Object.values(c.legacyImage)).sort(),expected);
  assert.equal(getCard('swords-2').legacyImage.reversed,'95.jpg');
  assert.equal(getCard('fool').legacyImage.upright,'72.jpg');
});
test('three cards by default',()=>assert.equal(drawCards().length,3));
test('full deck is unique even with constant RNG',()=>{
  const result=drawCards({count:78,rng:()=>0});assert.equal(new Set(result.map(r=>r.card.id)).size,78);
});
test('no repeated physical cards across 100 draws',()=>{
  for(let i=0;i<100;i++){const result=drawCards({count:10});assert.equal(new Set(result.map(r=>r.card.id)).size,10);}
});
test('reversal setting and exact probability boundaries',()=>{
  for(const r of drawCards({rng:()=>0,reversed:false})) assert.equal(r.orientation,'upright');
  for(const r of drawCards({rng:()=>0,reversalProbability:0}))assert.equal(r.orientation,'upright');
  for(const r of drawCards({rng:()=>0.999,reversalProbability:1}))assert.equal(r.orientation,'reversed');
  assert.equal(drawCards({count:1,rng:()=>0.5})[0].orientation,'upright');
  assert.equal(drawCards({count:1,rng:()=>0.49})[0].orientation,'reversed');
});
test('results expose corresponding meaning and optional image path',()=>{
  for(const r of drawCards({count:78})){assert.equal(r.meaning,r.card.keywords[r.orientation]);assert.equal(r.imagePath,r.card.legacyImage[r.orientation]);}
});
test('supported spreads assign localized positions',()=>{
  for(const [spread,count] of Object.entries({one:1,three:3,celtic:10})){
    const r=drawSpread(spread);assert.equal(r.length,count);
    assert.deepEqual(r.map(x=>x.position),SPREADS[spread]);
  }
});
test('validation rejects invalid counts, options, spread identifiers and RNG outputs',()=>{
  for(const count of [0,79,-1,1.5,'3',NaN])assert.throws(()=>drawCards({count}),RangeError);
  for(const reversalProbability of [-1,2,NaN,'0.5'])assert.throws(()=>drawCards({reversalProbability}),RangeError);
  for(const n of [-1,1,NaN,Infinity,'0'])assert.throws(()=>drawCards({rng:()=>n}),RangeError);
  assert.throws(()=>drawCards({rng:null}),TypeError);assert.throws(()=>drawCards({reversed:'no'}),TypeError);
  for(const spread of ['unknown','constructor','__proto__'])assert.throws(()=>drawSpread(spread),RangeError);
});
test('immutable master cards and repeatable injected RNG',()=>{
  assert.throws(()=>{CARDS[0].name.en='changed'},TypeError);
  const a=drawCards({rng:()=>0.42}),b=drawCards({rng:()=>0.42});assert.deepEqual(a,b);
  assert.equal(getCard('missing'),undefined);
});
