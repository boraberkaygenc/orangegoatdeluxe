/* v3.8 · Clarity (user, 2026-12-11: "some things are hard to understand and follow; optimise", the whole app: too many panels, the current
   state is not clear, trades are hard to follow, terms are not understood). Nothing is removed; every instrument stays one tap away.
   1. "Right now": one line at the top of the fund page, on every tab: value, money put in, profit or loss, cash, today, the last trade.
   2. "Movements": the fund's trades as plain sentences, newest first, grouped by month, first on the History tab.
   3. Fewer panels at once: on the fund tabs and the busiest screens the main panels stay; the rest sit in one "More" fold, named in its title.
   4. Terms: a "?" next to headings that use a technical word (NAV, Pointer, What If, correlation, VİOP …) opens a one-line explanation. */
// ---- 4. terms ----
const CL_TERMS = {
  'Pointer': ['The fund doctor: says what is wrong in a fund and what to buy or sell to fix it, with the reason and the cost.', 'Fon doktoru: fonda neyin yanlış olduğunu ve düzeltmek için neyin alınıp satılacağını, gerekçesi ve maliyetiyle söyler.'],
  'What If': ['Replays the fund against other choices (deposit, dollar, gold, BIST 100) and tries thousands of possible futures.', 'Fonu başka seçeneklerle (mevduat, dolar, altın, BIST 100) karşılaştırır ve binlerce olası geleceği dener.'],
  'Fund health': ['One score out of 100 from return, risk, diversification and cost; higher is better.', 'Getiri, risk, çeşitlilik ve maliyetten çıkan 100 üzerinden tek puan; yüksek olan iyidir.'],
  'Time machine': ['Shows what the fund held and was worth on any past day.', 'Fonun geçmişteki herhangi bir günde neyi tuttuğunu ve ne ettiğini gösterir.'],
  'Expectation fan': ['The range the fund’s value may reach by its target date: the middle line is the most likely, the band the likely spread.', 'Fon değerinin hedef tarihe kadar gelebileceği aralık: ortadaki çizgi en olası, bant olası sapmadır.'],
  'Committee': ['Five points of view vote on a decision; the result and the reasons are kept in the decision log.', 'Beş bakış açısı bir karara oy verir; sonuç ve gerekçeler karar defterine yazılır.'],
  'Scoring v4': ['A 0–100 score from momentum, distance to the year’s high, calmness, profitability and value; a ranking, not a promise.', 'Momentum, yıllık zirveye uzaklık, sakinlik, kârlılık ve değerden çıkan 0–100 puan; bir sıralamadır, vaat değildir.'],
  'Heat map': ['Each box is a holding: the size is its weight, the colour its gain or loss.', 'Her kutu bir varlıktır: büyüklüğü ağırlığını, rengi kârını veya zararını gösterir.'],
  'Wealth river': ['How each fund’s value has grown over time, stacked.', 'Her fonun değerinin zaman içinde nasıl büyüdüğünü üst üste gösterir.'] };
const CL_TERM_TR = { 'Fund health': 'Fon sağlığı', 'Time machine': 'Zaman makinesi', 'Expectation fan': 'Beklenti yelpazesi', 'Committee': 'Kurul', 'Scoring v4': 'Puanlama v4', 'Heat map': 'Isı haritası', 'Wealth river': 'Servet nehri' };
try { for (const [k, v] of Object.entries(CL_TERMS)) if (!DX.GLOSSARY[k]) DX.GLOSSARY[k] = v; if (DX.TERM_TR) for (const [k, v] of Object.entries(CL_TERM_TR)) if (!DX.TERM_TR[k]) DX.TERM_TR[k] = v; } catch (e) { }
const CL_HEAD = [[/\bNAV\b/, 'NAV'], [/Pointer/, 'Pointer'], [/What If/, 'What If'], [/^(Fon sağlığı|Fund health|Portföy sağlığı|Portfolio health)/i, 'Fund health'], [/^(Zaman makinesi|Time machine)/i, 'Time machine'],
  [/^(Beklenti yelpazesi|Expectation fan)/i, 'Expectation fan'], [/^(Korelasyon|Correlation|Çeşitlendirme)/i, 'Correlation'], [/^(Temettü|💧 Temettü|Dividend)/i, null], [/V[İI]OP/, 'VİOP'], [/^⚖? ?(Yeniden dengeleme|Rebalanc)/i, 'Rebalancing'],
  [/^(Kurul|Committee)\b/i, 'Committee'], [/^Puanlama v4|^Scoring v4/i, 'Scoring v4'], [/^(Isı haritası|Heat map)/i, 'Heat map'], [/^(Servet nehri|Wealth river)/i, 'Wealth river'], [/^(Stres testi|Stress test)/i, 'Stress test'],
  [/^(Getiri \(ROI\)|ROI)/i, 'ROI'], [/reel|real return/i, 'Real return'], [/stopaj|withholding/i, 'Withholding tax'], [/^(Getiri takvimi|Return calendar)/i, null]];
function clTerms(root) { if (!root) return; root.querySelectorAll('.panel > h2, details.panel > summary').forEach(h => { if (h.dataset.clT) return; h.dataset.clT = '1'; if (h.querySelector('.gl-q, button, [role=button]') || /\?/.test(h.textContent)) return;
  const t = (h.firstChild && h.firstChild.nodeType === 3 ? h.firstChild.textContent : h.textContent).trim() || h.textContent.trim(), m = CL_HEAD.find(([re]) => re.test(t)); if (!m || !m[1] || !DX.GLOSSARY[m[1]]) return;
  const sub = h.querySelector(':scope > .sub'), q = `<span class="gl-q" data-gl="${esc(m[1])}" tabindex="0" role="button" aria-label="${DL('What is this?', 'Bu nedir?')}">?</span> `; if (sub) sub.insertAdjacentHTML('beforebegin', q); else h.insertAdjacentHTML('beforeend', ' ' + q); }); }
// ---- 3. fewer panels at once ----
// on each fund tab: these stay in view (in this order); every other panel of the tab goes into one fold at the end
const CL_FKEEP = { ov: ['dlx-glance', 'vp-chk', 'dlx-rcstrip', 'ex-fh', 'dlx-totals', 'dlx-sleeve', 'fe-open'], hold: ['dlx-recon', 'dlx-content', 'dlx-viop'], ptr: ['dlx-fptr'], hist: ['og-moves', 'dlx-ledger', 'dlx-per'], wim: ['dlx-wim'] };
// on the busiest screens: panels whose heading matches stay, the rest go into the fold
const CL_VKEEP = { TODAY: [/^(Günlük not|Daily note)/i, /^(Bugün \d+ karar|Today: \d+ decision|\d+ decisions today)/i, /^(Toplam varlık|Total assets)/i, /^(Bugün dikkat|Watch today|Today’s watch)/i, /^(Fonlarım|My funds)/i],
  PERF: [/^(Performans|Performance)/i, /^(Aynı para|Same money)/i, /^(Alınan temettü|Dividends received)/i], MODEL: [/^(Puan tutuyor|Does the score)/i, /^(Model karnesi|Model scorecard)/i] };
const clTitle = p => ((p.querySelector(':scope > h2, :scope > summary') || {}).textContent || '').trim().replace(/\s+/g, ' ');
const clShort = p => { const h = p.querySelector(':scope > h2, :scope > summary'); if (!h) return ''; let t = ''; for (const n of h.childNodes) { if (n.nodeType === 1 && (n.classList.contains('sub') || n.classList.contains('gl-q'))) break; t += n.textContent; } return t.trim().replace(/\s+/g, ' ').replace(/[?▾▸]+$/, '').trim().slice(0, 34); };
function clFold(grid, key, tab, items) { let d = grid.querySelector(`:scope > details[data-cl-more="${key}"]`); const open = localStorage.getItem('og_more_' + key) === '1';
  if (!d) { grid.insertAdjacentHTML('beforeend', `<details class="panel wide dlx-fold cl-more" data-cl-more="${key}"${tab ? ` data-ftab="${tab}"` : ''}${open ? ' open' : ''}><summary></summary><div class="dlx-fold-in"></div></details>`); d = grid.querySelector(`:scope > details[data-cl-more="${key}"]`);
    d.addEventListener('toggle', () => { try { localStorage.setItem('og_more_' + key, d.open ? '1' : '0'); } catch (e) { } if (d.open) { for (const k of Object.keys(DL_FILLNOW)) { const el = $(k); if (el && el.dataset.dlxSkel && d.contains(el)) { const f = DL_FILLNOW[k]; delete DL_FILLNOW[k]; f(); } } try { dlAnimIn(d); } catch (e) { } } }); }
  const box = d.querySelector('.dlx-fold-in'); for (const p of items) { p.classList.remove('dlx-ftab-off'); box.appendChild(p); }
  const names = [...box.children].map(clShort).filter(Boolean), n = box.children.length;
  d.querySelector('summary').innerHTML = `${DL('More', 'Daha fazlası')} <b>(${n})</b> <span class="cl-names">${esc(names.join(' · '))}</span>`; d.hidden = !n; return d; }
function clFundFold() { const grid = document.querySelector('#sheet .grid'); if (!grid || !state.sheet || state.sheet.type !== 'pkg') return; const tab = state.dlxFTab || 'ov', keep = CL_FKEEP[tab] || [];
  // a panel that belongs in view on its own tab never stays inside a fold
  for (const ids of Object.entries(CL_FKEEP)) for (const id of ids[1]) { const p = $(id); if (p && p.closest('details.cl-more')) { const ft = p.dataset.ftab || dlFtabOf(p); p.classList.toggle('dlx-ftab-off', (DL_FT_OLD[ft] || ft) !== tab); grid.prepend(p); } }
  if (tab === 'hist') { const L = $('dlx-ledger'); if (L && L.parentElement !== grid) { L.dataset.ftab = 'hist'; L.classList.remove('dlx-ftab-off'); const m = $('og-moves'); if (m) m.after(L); else grid.prepend(L); } }
  // the panels this tab shows now (whatever decided it), less the ones that stay in view
  const shown = [...grid.querySelectorAll(':scope > .panel:not(details)')].filter(p => !p.classList.contains('dlx-ftab-off') && getComputedStyle(p).display !== 'none'), go = shown.filter(p => !keep.includes(p.id));
  if (go.length && go.length < shown.length) clFold(grid, 'f-' + tab, null, go);
  for (const d of grid.querySelectorAll(':scope > details.cl-more')) d.hidden = d.dataset.clMore !== 'f-' + tab || !d.querySelector('.dlx-fold-in').children.length;
  // the kept panels first, in the order given
  const kept = keep.map(id => $(id)).filter(p => p && p.parentElement === grid && shown.includes(p)); if (kept.length) { const first = shown.find(p => !go.includes(p)) || kept[0]; let at = first; if (kept[0] !== first) { grid.insertBefore(kept[0], first); } at = kept[0]; for (const p of kept.slice(1)) { at.after(p); at = p; } }
  // the folds stay last: this one, then the older ones
  for (const d of grid.querySelectorAll(':scope > details.cl-more')) grid.appendChild(d); for (const d of grid.querySelectorAll(':scope > details.dlx-fold:not(.cl-more)')) grid.appendChild(d); }
function clViewFold() { const v = state.view, keep = CL_VKEEP[v]; if (!keep) return; const grid = document.querySelector(`#view-${v} > .grid`) || document.querySelector(`#view-${v} .grid`); if (!grid) return;
  const ps = [...grid.querySelectorAll(':scope > .panel:not(details)')].filter(p => p.offsetParent !== null || p.dataset.clGone), go = ps.filter(p => !keep.some(re => re.test(clTitle(p))));
  if (go.length && go.length < ps.length) clFold(grid, 'v-' + v, null, go); }
// ---- 1. right now ----
function clStat(p) { let v = 0, inv = +p.total || 0, cash = 0, day = null; try { v = pkgValue(p); } catch (e) { } try { if (dlHasSleeve(p)) cash = dlSleeve(p).cash.TRY; } catch (e) { } try { const d = ogbDay(p); if (d && d.rows.length) day = d.tot; } catch (e) { } return { v, inv, pl: v - inv, pct: inv > 0 ? (v / inv - 1) * 100 : null, cash, day }; }
function clRows(p) { try { return DX.txList(p, k => k); } catch (e) { return []; } }
const CL_KIND = { buy: ['▲', 'up'], sell: ['▼', 'down'], div: ['💧', ''], in: ['＋', ''], out: ['－', ''], fx: ['⇄', ''], 'dep-open': ['🏦', ''], 'dep-close': ['🏦', ''], 'viop-open': ['⚡', ''], 'viop-close': ['⚡', ''] };
const clCcy = c => c === 'TRY' ? 'TL' : c;
function clSentence(p, r) { const sym = (r.text || '').split(' ').pop(), T = v => ogTL(v), q = r.qty ? fmtN(r.qty, r.qty % 1 ? 4 : 0) : '', px = r.price ? fmtN(r.price, r.price < 10 ? 4 : 2) + (r.ccy === 'USD' ? ' $' : r.ccy === 'EUR' ? ' €' : ' TL') : '';
  const all = r.ref && r.ref.t === 'close';
  if (r.kind === 'buy') return DL(`Bought ${q} ${sym}${px ? ' at ' + px : ''}: ${T(r.amountTRY)} went in`, `${sym} alındı: ${q} adet${px ? ', ' + px + ' fiyattan' : ''}; ${T(r.amountTRY)} yatırıldı`);
  if (r.kind === 'sell') { return DL(`Sold ${all ? 'all of the ' : ''}${q} ${sym}${px ? ' at ' + px : ''}: ${T(r.amountTRY)} came back to the fund as cash`, `${sym} ${all ? 'tamamen ' : ''}satıldı: ${q} adet${px ? ', ' + px + ' fiyattan' : ''}; ${T(r.amountTRY)} fona nakit olarak döndü`); }
  if (r.kind === 'div') return DL(`Dividend from ${(r.text.match(/Dividend (\S+)/) || [])[1] || ''}: ${fmtN(r.amount, 2)} ${clCcy(r.ccy)} net, after withholding tax`, `${(r.text.match(/Dividend (\S+)/) || [])[1] || ''} temettüsü: stopaj sonrası net ${fmtN(r.amount, 2)} ${clCcy(r.ccy)}`);
  if (r.kind === 'in') return DL(`Money put into the fund: ${fmtN(r.amount, 2)} ${r.ccy}`, `Fona para eklendi: ${fmtN(r.amount, 2)} ${clCcy(r.ccy)}`);
  if (r.kind === 'out') return DL(`Money taken out of the fund: ${fmtN(r.amount, 2)} ${r.ccy}`, `Fondan para çekildi: ${fmtN(r.amount, 2)} ${clCcy(r.ccy)}`);
  if (r.kind === 'fx') return DL('Currency exchanged: ', 'Döviz çevrildi: ') + esc(r.text.replace(/^Convert\s*/, ''));
  if (r.kind === 'dep-open') return DL('Deposit opened: ', 'Mevduat açıldı: ') + esc(r.text.replace(/^(Time|Demand) deposit\s*/, ''));
  if (r.kind === 'dep-close') return DL('Deposit closed: ', 'Mevduat kapandı: ') + esc(r.text.replace(/^(Deposit (matured|closed))\s*/, ''));
  if (/^viop/.test(r.kind)) return DL('Futures: ', 'VİOP: ') + esc(r.text.replace(/^Futures\s*/, ''));
  return esc(r.text || r.kind); }
function clNowHTML(p) { const s = clStat(p), rows = clRows(p), last = rows[0], c = v => v > 0 ? 'up' : v < 0 ? 'down' : '';
  const cell = (l, v, cls = '', t = '') => `<div class="cl-c"${t ? ` title="${esc(t)}"` : ''}><small>${l}</small><b class="${cls}">${v}</b></div>`;
  return `<div id="og-now" class="cl-now" aria-label="${DL('Right now', 'Şu an')}"><div class="cl-h">${DL('Right now', 'Şu an')}</div>
    ${cell(DL('Value', 'Fon değeri'), ogTL(s.v), '', DL('What the fund is worth at the latest prices, cash included', 'Fonun son fiyatlarla değeri, nakit dahil'))}
    ${cell(DL('Money put in', 'Yatırılan'), ogTL(s.inv), '', DL('All the money that went into the fund, less what came out', 'Fona giren paranın tamamı, çekilenler düşülmüş'))}
    ${cell(DL('Profit / loss', 'Kâr / zarar'), `${s.pl >= 0 ? '+' : '−'}${ogTL(Math.abs(s.pl))}${s.pct != null ? ` <span>(${s.pct >= 0 ? '+' : '−'}%${fmtN(Math.abs(s.pct), 1)})</span>` : ''}`, c(s.pl), DL('Value minus money put in', 'Fon değeri eksi yatırılan'))}
    ${cell(DL('Cash in the fund', 'Fondaki nakit'), ogTL(s.cash), '', DL('Money from sales and dividends, not yet invested', 'Satış ve temettüden gelen, henüz yatırılmamış para'))}
    ${s.day != null ? cell(DL('Last session', 'Son seans'), `${s.day >= 0 ? '+' : '−'}${ogTL(Math.abs(s.day))}`, c(s.day)) : ''}
    ${last ? `<div class="cl-c cl-last"><small>${DL('Last movement', 'Son hareket')} · ${dlDate(last.date)}</small><b>${clSentence(p, last)}</b></div>` : ''}</div>`; }
function clNow() { const sh = $('sheet'); if (!sh || !state.sheet || state.sheet.type !== 'pkg') return; const p = state.packages.find(q => q.id === state.sheet.id), grid = sh.querySelector('.grid'); if (!p || !grid) return;
  const html = clNowHTML(p), old = $('og-now'); if (old) { if (old.outerHTML.replace(/ hidden=""/, '') !== html) old.outerHTML = html; } else grid.insertAdjacentHTML('beforebegin', html);
  const n = $('og-now'); if (n) n.hidden = (state.dlxFTab || 'ov') === 'ov' && !!$('dlx-glance'); }   // the Summary tab already opens with the same figures
// ---- 2. movements ----
function clMovesHTML(p) { const rows = clRows(p); let m = '', out = '';
  for (const r of rows) { const mk = r.date.slice(0, 7); if (mk !== m) { m = mk; out += `<div class="cl-m">${esc(dlDate(mk + '-01').replace(/ \d+,/, ''))}</div>`; }
    const k = CL_KIND[r.tfx ? 'tfx' : r.kind] || ['•', ''], amt = r.amountTRY != null ? r.amountTRY : null;
    out += `<div class="cl-r"><span class="cl-d">${dlDate(r.date).replace(/, \d{4}$/, '')}</span><span class="cl-i ${k[1]}">${k[0]}</span><span class="cl-t">${clSentence(p, r)}${r.note ? ` <small class="hint">· ${esc(r.note)}</small>` : ''}</span></div>`; }
  return `<div class="panel wide" id="og-moves" data-ftab="hist"><h2>${DL('Movements', 'Hareketler')} <span class="sub">${DL(`${rows.length} entries in plain words, newest first; newest first`, `${rows.length} kayıt sade cümlelerle, en yeni üstte`)}</span></h2>
    <div class="cl-list">${out || `<p class="hint">${DL('No movements yet.', 'Henüz hareket yok.')}</p>`}</div>
    <p style="margin:8px 0 0"><button type="button" class="quiet" data-cl-led>${DL('Show the full ledger (edit, delete)', 'Tam defteri göster (düzenle, sil)')}</button></p></div>`; }
let clLed = false;
function clLedApply() { const L = $('dlx-ledger'), b = document.querySelector('[data-cl-led]'); if (L) { L.classList.toggle('cl-force', clLed); if (clLed) { const m = $('og-moves'); if (m && L.previousElementSibling !== m) m.after(L); } } if (b) b.textContent = clLed ? DL('Hide the full ledger', 'Tam defteri gizle') : DL('Show the full ledger (edit, delete)', 'Tam defteri göster (düzenle, sil)'); }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-cl-led]'); if (!b) return; e.stopPropagation(); clLed = !clLed; clLedApply(); if (clLed) { const L = $('dlx-ledger'); if (L) L.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, true);
function clMoves() { const grid = document.querySelector('#sheet .grid'); if (!grid || !state.sheet || state.sheet.type !== 'pkg') return; const p = state.packages.find(q => q.id === state.sheet.id); if (!p) return;
  const html = clMovesHTML(p), old = $('og-moves'); if (old) { const tmp = document.createElement('div'); tmp.innerHTML = html; const nw = tmp.firstElementChild; if (old.querySelector('.cl-list').innerHTML !== nw.querySelector('.cl-list').innerHTML) { old.querySelector('.cl-list').innerHTML = nw.querySelector('.cl-list').innerHTML; old.querySelector('h2 .sub').innerHTML = nw.querySelector('h2 .sub').innerHTML; } }
  else grid.insertAdjacentHTML('afterbegin', html); const o = $('og-moves'); if (o) o.classList.toggle('dlx-ftab-off', (state.dlxFTab || 'ov') !== 'hist'); }
// ---- wiring ----
let clBusy = false;
function clFund() { if (clBusy) return; clBusy = true; try { clNow(); clMoves(); clFundFold(); clLedApply(); clTerms($('sheet')); } catch (e) { console.error('clarity', e); } finally { clBusy = false; } }
{ const _af = dlApplyFtabs; dlApplyFtabs = function () { const r = _af.apply(this, arguments); setTimeout(clFund, 30); return r; }; }
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-ftab]')) setTimeout(clFund, 60); });
{ const _rs = renderSheet; renderSheet = function () { const r = _rs.apply(this, arguments); setTimeout(clFund, 0); return r; }; }
function clView() { try { clViewFold(); clTerms(document.getElementById('view-' + state.view)); } catch (e) { console.error('clarity', e); } }
{ const _sv = showView; showView = function () { const r = _sv.apply(this, arguments); setTimeout(clView, 60); return r; }; }
{ const _ra = renderAll; renderAll = function () { const r = _ra.apply(this, arguments); setTimeout(() => { clView(); if (state.sheet && state.sheet.type === 'pkg') clFund(); }, 80); return r; }; }
document.head.insertAdjacentHTML('beforeend', `<style id="cl-css">
.cl-now{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:flex-end;padding:10px 14px;margin:0 0 10px;border:1px solid var(--rule,#ddd);border-radius:12px;background:var(--panel,transparent)}
.cl-now .cl-h{width:100%;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.7}.cl-c{display:flex;flex-direction:column;min-width:0}.cl-c small{font-size:11.5px;opacity:.75}.cl-c b{font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}.cl-c b span{font-size:12.5px;font-weight:500}
.cl-last{flex:1 1 260px}.cl-last b{font-size:13px;font-weight:500}
body.dlx-simple #sheet #dlx-ledger.cl-force:not(.dlx-ftab-off),#sheet #dlx-ledger.cl-force:not(.dlx-ftab-off){display:block!important}.cl-list{display:grid;gap:0}.cl-m{font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;opacity:.7;margin:10px 0 2px}.cl-r{display:grid;grid-template-columns:64px 22px 1fr;gap:6px;padding:6px 0;border-bottom:1px solid var(--rule,#e5e5e5);font-size:13.5px;align-items:baseline}.cl-d{opacity:.75;font-variant-numeric:tabular-nums}.cl-i{text-align:center}
details.cl-more>summary b{font-weight:600}details.cl-more .cl-names{opacity:.75}
@media (max-width:700px){.cl-now{gap:6px 14px;padding:8px 10px}.cl-c{flex:1 1 40%}.cl-c b{font-size:15px}.cl-last{flex-basis:100%}.cl-r{grid-template-columns:52px 20px 1fr;font-size:13px}}
</style>`);
window.__gncCl = { now: clNowHTML, moves: clMovesHTML, stat: clStat, fund: clFund, view: clView, terms: clTerms, sentence: clSentence };
