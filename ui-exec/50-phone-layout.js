/* v3.3 · 429 phone: a bottom bar with the five Decks (thumb reach); the top Deck row is hidden on narrow screens.
   402 one drawing language: every icon is a 24-unit line drawing, 1.6 stroke, round joins, in the current text colour.
   403 layout: the Board moves under Bank as a Sub deck (Kurul); Sub decks sit in one scrollable row. */
const PB_DECKS = [['TODAY', 'Briefing', 'Brifing', 'M4 11l8-6 8 6v9H4zM10 20v-5h4v5'], ['PLAN', 'Funds', 'Fonlar', 'M4 7h16v12H4zM9 7V5h6v2M4 12h16'], ['MARKETS', 'Markets', 'Piyasalar', 'M3 17l5-5 4 3 8-8M15 7h5v5'],
  ['LAB', 'Bank', 'Banka', 'M3 10h18M5 10v8M12 10v8M19 10v8M3 20h18M12 3l9 5H3z'], ['SET', 'Settings', 'Ayarlar', 'M12 9a3 3 0 100 6 3 3 0 000-6zM19 12l2-1-1-3-2 .2-1.3-1.3.2-2-3-1-1 2h-1.8l-1-2-3 1 .2 2L6 7.2 4 7 3 10l2 1v2l-2 1 1 3 2-.2 1.3 1.3-.2 2 3 1 1-2h1.8l1 2 3-1-.2-2 1.3-1.3 2 .2 1-3-2-1z']];
function pbHTML() { const cur = (() => { try { return document.querySelector('#tabs button.active')?.dataset.group; } catch (e) { return null; } })();
  return PB_DECKS.map(([g, en, tr, d]) => `<button data-pb="${g}" class="${g === cur ? 'on' : ''}" aria-label="${DL(en, tr)}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${d}"/></svg><span>${DL(en, tr)}</span></button>`).join(''); }
function pbPlace() { let b = $('pb-bar'); if (!b) { b = document.createElement('nav'); b.id = 'pb-bar'; b.setAttribute('aria-label', 'Decks'); document.body.appendChild(b); } const h = pbHTML(); if (b.__h !== h) { b.innerHTML = h; b.__h = h; } }
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-pb]'); if (!t) return; const b = document.querySelector(`#tabs [data-group="${t.dataset.pb}"]`); if (b) b.click(); setTimeout(pbPlace, 30); });
{ const _sv = showView; showView = function () { const r = _sv.apply(this, arguments); try { pbPlace(); } catch (e) { } return r; }; }
{ const _al = applyLang; applyLang = function () { const r = _al.apply(this, arguments); try { pbPlace(); } catch (e) { } return r; }; }
setTimeout(pbPlace, 0);
document.head.insertAdjacentHTML('beforeend', `<style id="pb-css">
#pb-bar{display:none}
.tab-ico,.ogu-ic,#pb-bar svg,#wr-btn svg{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ogu-ic{stroke:var(--accent)}
#subtabs{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;flex-wrap:nowrap;flex-shrink:0;min-height:min-content}#subtabs::-webkit-scrollbar{display:none}#subtabs>*{flex:none}
@media (max-width:700px){
  #pb-bar{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:60;background:var(--panel);border-top:1px solid var(--rule);padding:4px 2px calc(4px + env(safe-area-inset-bottom))}
  #pb-bar button{display:flex;flex-direction:column;align-items:center;gap:2px;background:none!important;border:0!important;color:var(--muted);font-size:10.5px;padding:4px 0!important;min-height:48px}
  #pb-bar button.on{color:var(--accent)}#pb-bar button.on svg{stroke-width:2}
  :root header.top #tabs,:root[data-deckpos] header.top #tabs{display:none!important}
  body{padding-bottom:calc(68px + env(safe-area-inset-bottom))}
  .xs-i{padding:5px 9px}.xs-tape{font-size:11.5px}
}
</style>`);
