import { CARDS } from './cards.js';
export { CARDS };

const positions = {
  one: [['현재','Present']],
  three: [['과거','Past'],['현재','Present'],['미래','Future']],
  celtic: [['현재','Present'],['장애물','Challenge'],['기반','Foundation'],['과거','Past'],['가능성','Possibility'],['가까운 미래','Near future'],['자신','Self'],['주변 환경','Environment'],['희망과 두려움','Hopes and fears'],['결과','Outcome']]
};
export const SPREADS = Object.freeze(Object.fromEntries(Object.entries(positions).map(([key, labels]) => [key, Object.freeze(labels.map(([ko,en])=>Object.freeze({ko,en})))])));

function randomUnit(rng) {
  const n = rng();
  if (typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n >= 1) throw new RangeError('rng must return a number in [0, 1)');
  return n;
}

/** Draw unique physical cards, independently assigning their orientation. */
export function drawCards({ count = 3, reversed = true, reversalProbability = 0.5, rng = Math.random } = {}) {
  if (!Number.isInteger(count) || count < 1 || count > CARDS.length) throw new RangeError('count must be an integer from 1 to 78');
  if (typeof reversed !== 'boolean' || typeof rng !== 'function') throw new TypeError('reversed must be a boolean and rng a function');
  if (!Number.isFinite(reversalProbability) || reversalProbability < 0 || reversalProbability > 1) throw new RangeError('reversalProbability must be between 0 and 1');
  const pool = [...CARDS];
  const drawn = [];
  // Partial Fisher-Yates shuffle: no retry loops, no duplicate card IDs.
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(randomUnit(rng) * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
    const card = pool[i];
    const orientation = reversed && randomUnit(rng) < reversalProbability ? 'reversed' : 'upright';
    drawn.push({ card, orientation, meaning: card.keywords[orientation], imagePath: card.legacyImage[orientation] });
  }
  return drawn;
}

export function drawSpread(spread = 'three', options = {}) {
  if (!Object.hasOwn(SPREADS, spread)) throw new RangeError('Unknown spread');
  return drawCards({...options, count: SPREADS[spread].length}).map((result,i)=>({...result, position: SPREADS[spread][i]}));
}

export function getCard(id) {
  return CARDS.find(card=>card.id===id);
}
