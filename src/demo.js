import { drawSpread, SPREADS } from './index.js';
const $ = id=>document.getElementById(id);
let results = [];
const copy = {
  ko:{intro:'78장의 카드에서 오늘의 메시지를 뽑아 보세요.',spread:'스프레드',lang:'언어',reverse:'역방향 포함',draw:n=>n+'개의 카드 뽑기',redraw:'다시 뽑기',ready:'카드가 준비되었어요.',done:n=>n+'장의 카드를 뽑았습니다.',upright:'정방향',reversed:'역방향',notice:'타로는 오락과 자기 성찰을 위한 상징적 도구입니다.',options:['원카드 · 1장','쓰리카드 · 3장','켈틱 크로스 · 10장']},
  en:{intro:'Draw a message from a 78-card deck.',spread:'Spread',lang:'Language',reverse:'Include reversals',draw:n=>'Draw '+n+' card'+(n===1?'':'s'),redraw:'Draw again',ready:'Your deck is ready.',done:n=>'Drew '+n+' card'+(n===1?'':'s')+'.',upright:'Upright',reversed:'Reversed',notice:'Tarot is a symbolic tool for entertainment and reflection.',options:['One card · 1','Three cards · 3','Celtic Cross · 10']}
};
const glyphs={wands:'♧',cups:'♡',swords:'♠',pentacles:'✦'};
const el=(tag,cls,value)=>{const node=document.createElement(tag);node.className=cls;if(value!==undefined)node.textContent=value;return node;};
function render(){
  const lang=$('lang').value,t=copy[lang];
  document.documentElement.lang=lang;
  for(const [id,text] of [['intro',t.intro],['spread-label',t.spread],['lang-label',t.lang],['reverse-label',t.reverse],['notice',t.notice]]) $(id).textContent=text;
  [...$('spread').options].forEach((o,i)=>o.textContent=t.options[i]);
  $('draw').textContent=results.length?t.redraw:t.draw(SPREADS[$('spread').value].length);
  $('status').textContent=results.length?t.done(results.length):t.ready;
  const container=$('cardImages');container.replaceChildren();
  for(const r of results){
    const entry=el('article','card');entry.dataset.cardId=r.card.id;
    const art=el('div','card-art');art.dataset.orientation=r.orientation;art.setAttribute('aria-hidden','true');
    art.append(el('span','symbol',glyphs[r.card.suit]||'✧'),el('span','art-rank',r.card.arcana==='major'?String(r.card.rank):r.card.rank.toUpperCase()));
    // Card illustrations are optional; the default deck works with no network assets.
    // Set data-image-deck="true" on <body> only after installing rights-cleared files.
    if(document.body.dataset.imageDeck==='true'){
      const img=new Image();img.alt='';img.onload=()=>art.replaceChildren(img);img.src=new URL('../assets/cards/'+r.imagePath,import.meta.url).href;
    }
    entry.append(el('p','position',r.position[lang]),art,el('h2','cardName',r.card.name[lang]),el('span','orientation',t[r.orientation]),el('p','meaning',r.meaning[lang]));container.append(entry);
  }
}
$('draw').addEventListener('click',()=>{results=drawSpread($('spread').value,{reversed:$('reversed').checked});render();});
$('lang').addEventListener('change',render);
for(const id of ['spread','reversed']) $(id).addEventListener('change',()=>{results=[];render();});
render();
