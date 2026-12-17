# Molly Tarot Engine

An open-source a lightweight, dependency-free tarot draw engine and browser demo, evolved from Moll TAROT's original three-card tool.

한국어·English | 78 cards | upright/reversed | Browser + Node.js

> Version 1.0.0 release candidate. MIT licensing and the project changes have been approved by the maintainer. No npm release or GitHub Pages deployment is claimed.

## Try it locally / 실행하기

Requires Node.js 22+ for the development server and tests. No external dependencies, API keys or sign-in.

```sh
git clone https://github.com/mollyeo/random-molly-tarot.git
cd random-molly-tarot
npm start
```

Open http://127.0.0.1:4173. (If using a review branch or archive, run the commands in that working copy.)

The demo defaults to a three-card reading with reversals, like the original. Select one card, three cards or a ten-card Celtic Cross, switch Korean/English, and draw again. All draw operations happen locally. The site uses original CSS symbols rather than third-party images by default.

## Use the engine / 엔진 사용법

Import its ES module from an existing project:

```js
import { CARDS, drawCards, drawSpread, getCard } from './src/index.js';

const reading = drawSpread('three', { reversed: true });
for (const { card, orientation, meaning, position } of reading) {
  console.log(position.ko, card.name.ko, orientation, meaning.ko);
}

const uprightOnly = drawCards({ count: 5, reversed: false });
const fool = getCard('fool');
console.log(fool.name.en, CARDS.length);
```

The same module works in a browser via a `<script type="module">` or Node.js ES modules. Copy src/ into your project, or install this folder locally using `npm install /path/to/random-molly-tarot` and import from `molly-tarot-engine`. No public npm package is claimed; private: true prevents unintended publication.

### API

| Export | Description |
| --- | --- |
| CARDS | Frozen array of 78 unique cards: id, name (ko/en), arcana, suit, rank, keywords and legacyImage |
| SPREADS | Frozen map of localized one, three and celtic position arrays |
| drawCards(options?) | Returns unique cards and orientation, meaning, optional legacy imagePath |
| drawSpread(spread?, options?) | Same results plus position; spread determines count |
| getCard(id) | Card by stable ID, or undefined |

| Draw option | Default | Validation |
| --- | --- | --- |
| count | 3 | integer 1–78 |
| reversed | true | boolean |
| reversalProbability | 0.5 | number 0–1, ignored when reversed=false |
| rng | Math.random | function returning a number in [0,1) |

Each result has card, orientation ('upright'/'reversed'), meaning ({ko,en}), and imagePath (the old filename). drawSpread also includes position ({ko,en}). Partial Fisher–Yates sampling prevents an upright and reversed copy of one physical card in the same spread. Inject a seeded RNG for repeatable simulations. This is not cryptographic randomness.

## Card data & artwork / 카드 데이터와 이미지

The complete 22-major / 56-minor deck preserves the original 156 image filename mappings. The absent 88.jpg is intentional: the source used 1–87 and 89–157. Reverse entries with incorrect names are normalized to their actual suit.

Illustrations were not in the original repository. The demo deliberately ships no unlicensed card images, remote background images or custom fonts. To enable your own rights-cleared image set, see [assets/cards/README.md](assets/cards/README.md). Missing artwork falls back to the CSS card. New keywords are brief original symbolic interpretations, not translations of a particular published deck or claims about future events.

## Test / 확인

```sh
npm test
npm pack --dry-run
```

Tests cover deck completeness, legacy mapping, unique draw, reverse settings, spreads, localization, input validation and deterministic RNG.

## Contribute / 기여

Bug reports and improvements are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [CHANGELOG.md](CHANGELOG.md). Tarot is intended for entertainment and personal reflection, not professional advice or factual prediction.

## License

MIT license for code and original text. See [LICENSE](LICENSE). Third-party artwork and fonts are not included or granted rights by this license.
