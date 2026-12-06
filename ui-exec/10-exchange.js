/* v3.3 · 420 exchange look: index strip (BIST 100, DAX 40, NYSE Composite, S&P 500, USD/TRY, gram gold), three exchange clocks
   (Istanbul, Frankfurt Xetra, New York) with open/closed, a ticker tape of what you hold and watch, mono numerals, sharp corners,
   exchange-blue accent (#2f6fd6); gold only on the brand. Only real last prices from the published data; a missing one shows "—". */
const XS_IDX = [['XU100', 'BIST 100'], ['DAX', 'DAX 40'], ['NYA', 'NYSE COMP.'], ['SPX', 'S&P 500'], ['USD/TRY', 'USD/TRY'], ['GAUTRY', DL('GOLD g', 'ALTIN gr')]];
const XS_EX = [
  { k: 'ist', n: ['ISTANBUL', 'İSTANBUL'], ex: 'BIST', tz: 'Europe/Istanbul', o: 600, c: 1080, hol: () => (typeof BIST_HOL !== 'undefined' ? BIST_HOL : []) },
  { k: 'fra', n: ['FRANKFURT · XETRA', 'FRANKFURT · XETRA'], ex: 'XETRA', tz: 'Europe/Berlin', o: 540, c: 1050, hol: () => [] },
  { k: 'nyc', n: ['NEW YORK · NYSE', 'NEW YORK · NYSE'], ex: 'NYSE', tz: 'America/New_York', o: 570, c: 960, hol: () => (typeof NYSE_HOL !== 'undefined' ? NYSE_HOL : []) }];
function xsInst(s) { return (state.map && state.map[s]) || (state.inst && state.inst[s]) || null; }
// last price, day change in % and the date of the price; gram gold falls back to COMEX gold × USD/TRY ÷ 31.1035
function xsQ(s) {
  if (s === 'GAUTRY') { const g = xsInst('GAUTRY'); if (g && (+g.price || (g.e && g.e.price))) return xsQ0(g); const a = xsQ('XAUUSD'), u = xsQ('USD/TRY'); if (a && u && a.v && u.v) { const ch = a.ch != null && u.ch != null ? ((1 + a.ch / 100) * (1 + u.ch / 100) - 1) * 100 : null; return { v: a.v * u.v / 31.1035, ch, asOf: a.asOf }; } return null; }
  const x = xsInst(s); return x ? xsQ0(x) : null; }
function xsQ0(x) { const c = (x.closes || []).filter(r => r && +r[1] > 0), e = x.e || {}; let v = +(e.price || x.price) || (c.length ? +c[c.length - 1][1] : null); if (!v) return null;
  let ch = e.r1d != null ? +e.r1d : null; if (ch == null && c.length) { const last = +c[c.length - 1][1], prev = Math.abs(last - v) / v > 1e-9 ? last : c.length > 1 ? +c[c.length - 2][1] : null; if (prev) ch = (v / prev - 1) * 100; }
  return { v, ch, asOf: x.asOf || (c.length ? c[c.length - 1][0] : null), closes: c }; }
const xsN = v => v == null ? '—' : fmtN(v, v >= 1000 ? 1 : v >= 10 ? 2 : 4);
const xsCh = ch => ch == null ? '<span class="xs-0">—</span>' : `<span class="${ch > 0 ? 'up' : ch < 0 ? 'down' : 'xs-0'}">${ch > 0 ? '▲' : ch < 0 ? '▼' : '■'} ${fmtN(Math.abs(ch), 2)}%</span>`;
function xsTzNow(tz) { const p = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour12: false }).formatToParts(new Date()), g = t => (p.find(q => q.type === t) || {}).value;
  const h = +g('hour') % 24, m = +g('minute'); return { hm: `${String(h).padStart(2, '0')}:${g('minute')}`, mins: h * 60 + m, wd: g('weekday'), iso: `${g('year')}-${g('month')}-${g('day')}` }; }
function xsOpen(X) { const t = xsTzNow(X.tz), day = !['Sat', 'Sun'].includes(t.wd) && !X.hol().includes(t.iso); return { open: day && t.mins >= X.o && t.mins < X.c, hm: t.hm, day }; }
function xsTape() { const seen = new Set(), out = [], add = s => { if (!s || seen.has(s)) return; const q = xsQ(s), x = xsInst(s); if (!q || !x || x.cls === 'MACRO') return; seen.add(s); out.push([s, q.v, q.ch, x.ccy]); };
  try { for (const p of (state.packages || []).filter(p => p.status !== 'closed')) for (const l of p.lines || []) if (!l.closed) add(l.symbol); } catch (e) { }
  try { for (const h of state.holdings || []) add(h.symbol); } catch (e) { }
  try { for (const w of xwList()) add(w.s); } catch (e) { }
  try { const big = (state.scored || []).filter(x => (x.cls === 'TR_EQ' || x.cls === 'US_EQ') && x.e && x.e.turnover).sort((a, b) => (b.e.turnover || 0) - (a.e.turnover || 0)); for (const x of big) { if (out.length >= 24) break; add(x.symbol); } } catch (e) { }
  return out; }
const xsPx = (v, ccy) => `${ccy === 'USD' ? '$' : ccy === 'EUR' ? '€' : ''}${xsN(v)}`;
function xsHTML() { const idx = XS_IDX.map(([s, l]) => { const q = xsQ(s); return `<div class="xs-i" data-xs="${esc(s)}" title="${q && q.asOf ? esc(DL('last price ', 'son fiyat ') + dlDate(String(q.asOf).slice(0, 10))) : esc(DL('no price yet', 'henüz fiyat yok'))}"><b>${esc(l)}</b><span class="xs-v">${q ? xsN(q.v) : '—'}</span> ${xsCh(q && q.ch)}</div>`; }).join('');
  const clk = XS_EX.map(X => { const o = xsOpen(X); return `<div class="xs-c" data-xs-ex="${X.k}"><b>${DL(X.n[0], X.n[1])}</b><span class="xs-dot ${o.open ? 'on' : 'off'}"></span>${o.hm} · ${o.open ? DL('Open', 'Açık') : DL('Closed', 'Kapalı')}</div>`; }).join('');
  const T = xsTape(), tape = T.map(([s, v, ch, ccy]) => `<span><b>${esc(s)}</b>${xsPx(v, ccy)} ${xsCh(ch)}</span>`).join('');
  return `<div class="xs-top"><div class="xs-idx">${idx}</div><div class="xs-clk">${clk}</div></div>${T.length ? `<div class="xs-tape" aria-hidden="true"><div class="xs-run" style="animation-duration:${Math.max(40, T.length * 5)}s">${tape}${tape}</div></div>` : ''}`; }
function xsCache() { try { const ix = XS_IDX.map(([s, l]) => { const q = xsQ(s); return [l, q ? q.v : null, q ? q.ch : null]; }), cl = s => { const q = xsQ(s); return q && q.closes ? q.closes.slice(-90).map(r => +r[1]) : []; };
  localStorage.setItem('og_xs', JSON.stringify({ at: Date.now(), ix, t: xsTape().slice(0, 18).map(([s, v, ch, ccy]) => [s, xsPx(v, ccy), ch]), dax: cl('DAX'), nya: cl('NYA'), daxV: (xsQ('DAX') || {}).v || null, nyaV: (xsQ('NYA') || {}).v || null, daxC: (xsQ('DAX') || {}).ch, nyaC: (xsQ('NYA') || {}).ch })); } catch (e) { } }
function xsPlace() { const h = document.querySelector('header.top'); if (!h) return; let el = $('xs-strip'); if (!el) { el = document.createElement('div'); el.id = 'xs-strip'; el.className = 'xs-strip'; h.insertAdjacentElement('afterend', el); }
  const html = xsHTML(); if (el.__h !== html) { const run = el.querySelector('.xs-run'), off = run ? getComputedStyle(run).transform : null; el.innerHTML = html; el.__h = html; void off; }
  if (!xsPlace.c || Date.now() - xsPlace.c > 60000) { xsPlace.c = Date.now(); xsCache(); } }
// the clocks tick every 20 s; prices are redrawn whenever the app renders
setInterval(() => { try { const el = $('xs-strip'); if (!el) return; for (const X of XS_EX) { const c = el.querySelector(`[data-xs-ex="${X.k}"]`); if (!c) continue; const o = xsOpen(X); c.innerHTML = `<b>${DL(X.n[0], X.n[1])}</b><span class="xs-dot ${o.open ? 'on' : 'off'}"></span>${o.hm} · ${o.open ? DL('Open', 'Açık') : DL('Closed', 'Kapalı')}`; } } catch (e) { } }, 20000);
{ const _ra = renderAll; renderAll = function () { const r = _ra.apply(this, arguments); try { xsPlace(); } catch (e) { console.error('strip', e); } return r; }; }
{ const _al = applyLang; applyLang = function () { const r = _al.apply(this, arguments); try { xsPlace(); } catch (e) { } return r; }; }
setTimeout(() => { try { xsPlace(); } catch (e) { } }, 0);
document.addEventListener('click', e => { const i = e.target.closest && e.target.closest('[data-xs]'); if (!i) return; const s = i.dataset.xs; if (xsInst(s)) try { openSheet({ type: 'sym', symbol: s }); } catch (er) { } });

document.head.insertAdjacentHTML('beforeend', `<style id="xs-css">
:root[data-look="exec"][data-look]{--bg:#05080f;--panel:#0b1220;--panel2:#0e1728;--rule:#1f2b44;--sel:#10203f;--accent:#2f6fd6;--accent-fg:#fff;--c1:#2f6fd6;--c2:#7fb0ff;--ex-gold:#c9a96e;--ex-gold2:#e6cf9f;--xs-head:#0a1a3a}
:root[data-look="ivory"][data-look]{--accent:#2f6fd6;--accent-fg:#fff;--xs-head:#e8eef9}
:root{--xs-mono:"JetBrains Mono","IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace}
:root:is([data-look="exec"],[data-look="ivory"]) .panel{border-radius:2px}
:root:is([data-look="exec"],[data-look="ivory"]) .panel>h2{border-bottom:2px solid var(--accent)}
:root:is([data-look="exec"],[data-look="ivory"]) button,:root:is([data-look="exec"],[data-look="ivory"]) input,:root:is([data-look="exec"],[data-look="ivory"]) select,:root:is([data-look="exec"],[data-look="ivory"]) .modal{border-radius:2px}
:root:is([data-look="exec"],[data-look="ivory"]) #tabs button.active{color:var(--fg)}
:root:is([data-look="exec"],[data-look="ivory"]) td.num,:root:is([data-look="exec"],[data-look="ivory"]) .num,.xs-strip,.og-mono{font-family:var(--xs-mono);font-variant-numeric:tabular-nums}
:root:is([data-look="exec"],[data-look="ivory"]) #mkt-badges{display:none}
.xs-strip{margin:0 0 10px;border:1px solid var(--rule);background:var(--panel);font-size:12px}
.xs-top{display:grid;grid-template-columns:1fr auto;align-items:stretch;background:var(--xs-head,var(--panel2))}
.xs-idx{display:flex;overflow-x:auto;scrollbar-width:none}.xs-idx::-webkit-scrollbar{display:none}
.xs-i{white-space:nowrap;padding:6px 12px;border-right:1px solid var(--rule);cursor:pointer}.xs-i:hover{background:var(--sel)}
.xs-i b,.xs-c b{display:block;font:600 10px var(--sans,system-ui);letter-spacing:1.3px;color:var(--muted)}.xs-v{color:var(--fg);margin-right:4px}.xs-0{color:var(--muted)}
.xs-clk{display:flex}.xs-c{padding:6px 12px;border-left:1px solid var(--rule);white-space:nowrap;text-align:center}
.xs-dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;background:#56637a}.xs-dot.on{background:#2ecc71;box-shadow:0 0 6px #2ecc71}
.xs-tape{overflow:hidden;white-space:nowrap;border-top:1px solid var(--rule);background:#000;color:#dfe5ef;padding:5px 0}
:root[data-look="ivory"] .xs-tape{background:#0b1220}
.xs-run{display:inline-block;animation:xsRun 60s linear infinite}.xs-run span{margin:0 16px}.xs-run b{color:#fff;margin-right:6px}
.xs-tape:hover .xs-run{animation-play-state:paused}
@keyframes xsRun{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.xs-run{animation:none}}
@media (max-width:900px){.xs-top{grid-template-columns:1fr}.xs-clk{border-top:1px solid var(--rule)}.xs-c{flex:1;padding:5px 6px;font-size:11px}.xs-c b{font-size:9px;letter-spacing:.6px}.xs-c:first-child{border-left:0}}
</style>`);
