/* v3.3 · 440 waiting room: a full-screen, minimalist screensaver opened from the header. Three exchanges in separate rounded cards
   (NYSE, DAX/Xetra, BIST) with an accent top border and an accent line chart, a large thin index number, the change coloured only
   in the number, a dashed line at the previous close, a slowly scrolling list, soft sparse beeps and a bell at the open.
   Only the real last prices the app holds: nothing is simulated. When a refresh brings a new price, its row's dot flashes. */
const WR_EX = [
  { k: 'NYSE', ix: 'NYA', n: 'NYSE COMPOSITE', city: 'NEW YORK', tz: 'America/New_York', o: 570, c: 960, ac: '#6ea8ff', cur: '$', hol: () => (typeof NYSE_HOL !== 'undefined' ? NYSE_HOL : []),
    s: ['JPM', 'XOM', 'KO', 'GS', 'WMT', 'JNJ', 'DIS', 'IBM', 'CAT', 'BA', 'PG', 'V'] },
  { k: 'DAX', ix: 'DAX', n: 'DAX 40 · XETRA', city: 'FRANKFURT', tz: 'Europe/Berlin', o: 540, c: 1050, ac: '#e3b65b', cur: '€', hol: () => [],
    s: ['SAP.DE', 'SIE.DE', 'ALV.DE', 'DTE.DE', 'BMW.DE', 'MBG.DE', 'BAS.DE', 'DBK.DE', 'ADS.DE', 'MUV2.DE', 'IFX.DE', 'VOW3.DE'] },
  { k: 'BIST', ix: 'XU100', n: 'BIST 100', city: 'İSTANBUL', tz: 'Europe/Istanbul', o: 600, c: 1080, ac: '#ff8a6b', cur: '₺', hol: () => (typeof BIST_HOL !== 'undefined' ? BIST_HOL : []),
    s: ['THYAO', 'ASELS', 'GARAN', 'KCHOL', 'BIMAS', 'TUPRS', 'AKBNK', 'EREGL', 'SAHOL', 'FROTO', 'SISE', 'YKBNK'] }];
const WR = { on: false, ac: null, sound: true, last: {}, open: {}, raf: 0, tm: [], off: [0, 0, 0] };
const wrF = (v, d = 2) => v == null ? '—' : fmtN(v, d);
const wrSym = s => s.replace(/\.DE$/, '');
function wrRows(E) { return E.s.map(s => { const q = xsQ(s); return q ? { s, v: q.v, ch: q.ch } : null; }).filter(Boolean); }
function wrBeep(f, d = .05, v = .012) { if (!WR.sound || !WR.ac) return; try { const a = WR.ac, o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(v, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + d + .02); } catch (e) { } }
function wrBell(name) { const b = $('wr-bell'); if (b) { b.querySelector('div').textContent = DL('OPENING', 'AÇILIŞ') + (name ? ' · ' + name : ''); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); }
  [0, 350, 700].forEach(t => setTimeout(() => { wrBeep(1318, 1.1, .05); wrBeep(659, 1.2, .03); }, t)); }
function wrSpark(E, q) { const c = (q && q.closes || []).slice(-90).map(r => +r[1]); if (c.length < 3) return `<text x="200" y="55" text-anchor="middle" fill="#5c6f94" font-size="11">${DL('no history yet', 'henüz geçmiş yok')}</text>`;
  const base = c[c.length - 2], mn = Math.min(...c), mx = Math.max(...c), y = v => 90 - (v - mn) / (mx - mn || 1) * 78, x = k => k / (c.length - 1) * 400, d = c.map((v, k) => `${k ? 'L' : 'M'}${x(k).toFixed(1)} ${y(v).toFixed(1)}`).join(' '), id = 'wrg' + E.k;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${E.ac}" stop-opacity=".22"/><stop offset="1" stop-color="${E.ac}" stop-opacity="0"/></linearGradient></defs><line x1="0" x2="400" y1="${y(base)}" y2="${y(base)}" stroke="${E.ac}" stroke-opacity=".3" stroke-dasharray="2 5" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="${d} L400 100 L0 100Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${E.ac}" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><circle cx="400" cy="${y(c[c.length - 1])}" r="2.5" fill="${E.ac}"><animate attributeName="r" values="2;4.5;2" dur="2s" repeatCount="indefinite"/></circle>`; }
function wrQ(r, E) { return `<div class="wr-q" data-wr="${esc(r.s)}"><b>${esc(wrSym(r.s))}</b><span class="p">${E.cur}${wrF(r.v)}</span><span class="ch ${r.ch > 0 ? 'up' : r.ch < 0 ? 'down' : ''}">${r.ch == null ? '—' : `${r.ch >= 0 ? '▲' : '▼'} ${wrF(Math.abs(r.ch))}%`}</span></div>`; }
function wrCol(E, i) { const q = xsQ(E.ix), R = wrRows(E), list = R.map(r => wrQ(r, E)).join('');
  return `<div class="wr-col" style="--ac:${E.ac}"><div class="wr-hd"><div><div class="n">${E.n}</div><div class="city" id="wr-ct${i}"></div></div><div class="wr-st" id="wr-st${i}"><i></i><span></span></div></div>
  <div class="wr-big"><div class="v" id="wr-v${i}">${q ? wrF(q.v, 1) : '—'}</div><div class="c ${q && q.ch > 0 ? 'up' : q && q.ch < 0 ? 'down' : ''}">${q && q.ch != null ? `${q.ch >= 0 ? '▲' : '▼'} ${wrF(Math.abs(q.v - q.v / (1 + q.ch / 100)), 1)}  (${wrF(Math.abs(q.ch))}%)` : DL('no price yet', 'henüz fiyat yok')}</div>${q && q.asOf ? `<div class="asof">${DL('last price', 'son fiyat')} · ${dlDate(String(q.asOf).slice(0, 10))}</div>` : ''}</div>
  <div class="wr-body"><svg class="wr-spark" viewBox="0 0 400 100" preserveAspectRatio="none">${wrSpark(E, q)}</svg><div class="wr-tbl">${R.length ? `<div class="wr-sc" id="wr-sc${i}">${list}${R.length > 6 ? list : ''}</div>` : `<p class="wr-none">${DL('The list fills after the next data refresh.', 'Liste bir sonraki veri yenilemesinden sonra dolar.')}</p>`}</div></div></div>`; }
function wrTape() { const a = []; for (const E of WR_EX) for (const r of wrRows(E)) a.push(`<span><b>${esc(wrSym(r.s))}</b>${E.cur}${wrF(r.v)} <em class="${r.ch >= 0 ? 'up' : 'down'}">${r.ch == null ? '' : `${r.ch >= 0 ? '▲' : '▼'} ${wrF(Math.abs(r.ch))}%`}</em></span>`); const h = a.join(''); return h + h; }
function wrClocks() { const c = $('wr-clk'); if (!c) return; c.textContent = new Date().toLocaleString(dlLang() === 'tr' ? 'tr-TR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  WR_EX.forEach((E, i) => { const t = xsTzNow(E.tz), day = !['Sat', 'Sun'].includes(t.wd) && !E.hol().includes(t.iso), o = day && t.mins >= E.o && t.mins < E.c, ct = $('wr-ct' + i), st = $('wr-st' + i);
    if (ct) ct.textContent = `${E.city} · ${t.hm}`; if (st) { st.className = 'wr-st ' + (o ? 'op' : 'cl'); st.querySelector('span').textContent = o ? DL('OPEN', 'AÇIK') : DL('CLOSED', 'KAPALI'); }
    if (WR.open[E.k] === false && o) wrBell(E.k); WR.open[E.k] = o; }); }
function wrScroll() { if (!WR.on) return; WR_EX.forEach((E, i) => { const el = $('wr-sc' + i); if (!el || el.children.length <= 6) return; const h = el.scrollHeight / 2; WR.off[i] = (WR.off[i] + .12 + i * .02) % h; el.style.transform = `translateY(${-WR.off[i]}px)`; }); WR.raf = requestAnimationFrame(wrScroll); }
// a refresh brought new prices: the moved rows flash a small dot and the room gives one soft beep (at most one per refresh)
function wrRefresh() { if (!WR.on) return; const ex = $('wr-ex'); if (!ex) return; const moved = [];
  for (const E of WR_EX) for (const s of [E.ix, ...E.s]) { const q = xsQ(s); if (!q) continue; if (WR.last[s] != null && Math.abs(WR.last[s] - q.v) > 1e-9) moved.push([s, q.v > WR.last[s]]); WR.last[s] = q.v; }
  ex.innerHTML = WR_EX.map(wrCol).join(''); const t = $('wr-tape'); if (t) t.innerHTML = wrTape(); wrClocks();
  for (const [s, up] of moved) document.querySelectorAll(`#wr-ex .wr-q[data-wr="${CSS.escape(s)}"]`).forEach(q => q.classList.add(up ? 'fu' : 'fd'));
  if (moved.length) wrBeep(moved[0][1] ? 1318 : 988, .04, .012); }
function wrEnter() { if (WR.on) return; WR.on = true; try { WR.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { WR.ac = null; } WR.last = {}; WR.open = {};
  document.body.insertAdjacentHTML('beforeend', `<div id="wr" role="dialog" aria-label="${DL('Waiting room', 'Bekleme odası')}"><div class="wr-top"><div class="wr-brand">${OGB_MARK(22, false)}<span lang="en">orangegoat <small>Executive Line</small></span></div><div class="wr-clk" id="wr-clk"></div>
    <div class="wr-ctl"><button data-wr-act="snd" class="on">${DL('Sound', 'Ses')}</button><button data-wr-act="bell">${DL('Bell', 'Zil')}</button><button data-wr-act="fs">${DL('Full screen', 'Tam ekran')}</button><button data-wr-act="out">${DL('Exit', 'Çık')}</button></div></div>
    <div class="wr-ex" id="wr-ex"></div><div class="wr-board"><div class="wr-run" id="wr-tape"></div></div><div class="wr-bell" id="wr-bell"><div></div></div></div>`);
  document.documentElement.classList.add('wr-lock'); wrRefresh(); WR.tm.push(setInterval(wrClocks, 1000)); WR.raf = requestAnimationFrame(wrScroll); setTimeout(() => wrBell(''), 700); }
function wrExit() { if (!WR.on) return; WR.on = false; WR.tm.forEach(clearInterval); WR.tm = []; cancelAnimationFrame(WR.raf); try { WR.ac && WR.ac.close(); } catch (e) { } WR.ac = null; try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { }
  const w = $('wr'); if (w) w.remove(); document.documentElement.classList.remove('wr-lock'); }
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-wr-act],#wr-btn'); if (!t) return; if (t.id === 'wr-btn') { wrEnter(); return; } const a = t.dataset.wrAct;
  if (a === 'out') wrExit(); else if (a === 'bell') wrBell(''); else if (a === 'snd') { WR.sound = !WR.sound; t.classList.toggle('on', WR.sound); t.textContent = WR.sound ? DL('Sound', 'Ses') : DL('Sound off', 'Ses kapalı'); }
  else if (a === 'fs') { try { document.fullscreenElement ? document.exitFullscreen() : $('wr').requestFullscreen(); } catch (er) { } } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && WR.on) { e.stopPropagation(); wrExit(); } }, true);
{ const _ra = renderAll; renderAll = function () { const r = _ra.apply(this, arguments); try { wrRefresh(); } catch (e) { } return r; }; }
function wrButton() { const t = document.querySelector('header.top .tools'); if (!t || $('wr-btn')) return; t.insertAdjacentHTML('afterbegin', `<button id="wr-btn" class="quiet" title="${DL('Waiting room: a full-screen market board', 'Bekleme odası: tam ekran piyasa panosu')}" aria-label="${DL('Waiting room', 'Bekleme odası')}"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4M6 12l3-3 3 2 5-4"/></svg><span class="wr-bl">${DL('Waiting room', 'Bekleme odası')}</span></button>`); }
wrButton(); { const _al = applyLang; applyLang = function () { const r = _al.apply(this, arguments); try { const b = $('wr-btn'); if (b) { b.remove(); wrButton(); } } catch (e) { } return r; }; }
window.__gncWr = { enter: wrEnter, exit: wrExit, state: () => WR, rows: k => wrRows(WR_EX.find(E => E.k === k)) };
document.head.insertAdjacentHTML('beforeend', `<style id="wr-css">
html.wr-lock,html.wr-lock body{overflow:hidden}
#wr{position:fixed;inset:0;z-index:150;display:grid;grid-template-rows:auto 1fr auto;background:#06112a;color:#e9edf5;font-family:Inter,system-ui,sans-serif;animation:wrIn .8s ease-out}
@keyframes wrIn{from{opacity:0;transform:scale(1.02)}}
#wr .up{color:#38d17a}#wr .down{color:#ff5f52}
.wr-top{display:flex;align-items:center;justify-content:space-between;padding:18px 28px;gap:10px}
.wr-brand{display:flex;gap:10px;align-items:center;font:600 12px Inter,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#cfd6e2}.wr-brand small{color:#c9a96e;letter-spacing:.2em;font-weight:500}
.wr-clk{font:400 12px var(--xs-mono);color:#7d8fb3}
.wr-ctl{display:flex;gap:4px}.wr-ctl button{background:transparent!important;border:0!important;color:#7d8fb3;padding:4px 8px;font:12px Inter,sans-serif;cursor:pointer}.wr-ctl button:hover,.wr-ctl button.on{color:#e9edf5}
.wr-ex{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:6px 28px 22px;min-height:0}
.wr-col{display:grid;grid-template-rows:auto auto 1fr;min-height:0;overflow:hidden;background:linear-gradient(180deg,#0b1c3f,#081633);border:1px solid #16295a;border-top:2px solid var(--ac);border-radius:14px;padding:0 6px}
.wr-hd{padding:26px 22px 10px;display:flex;justify-content:space-between;align-items:flex-start}.wr-hd .n{font:500 11px Inter,sans-serif;letter-spacing:.3em;color:var(--ac)}.wr-hd .city{font:11px var(--xs-mono);color:#5c6f94;letter-spacing:.14em;margin-top:4px}
.wr-st{font:500 10px Inter,sans-serif;letter-spacing:.2em;display:flex;align-items:center;gap:6px}.wr-st i{width:7px;height:7px;border-radius:50%;background:currentColor}.wr-st.op{color:#38d17a}.wr-st.op i{animation:wrLed 2.4s infinite}.wr-st.cl{color:#56637a}@keyframes wrLed{50%{opacity:.2}}
.wr-big{padding:6px 22px 16px}.wr-big .v{font:300 clamp(34px,6.4vh,68px) var(--xs-mono);letter-spacing:-1.5px;color:#f4f6fb}.wr-big .c{font:400 14px var(--xs-mono);white-space:nowrap}.wr-big .asof{font:11px Inter,sans-serif;color:#5c6f94;margin-top:4px}
.wr-body{display:grid;grid-template-rows:minmax(70px,22%) 1fr;min-height:0}.wr-spark{width:100%;height:100%;display:block}
.wr-tbl{overflow:hidden;position:relative;max-height:min(330px,40vh);align-self:start;mask-image:linear-gradient(transparent,#000 8%,#000 92%,transparent)}.wr-sc{will-change:transform}
.wr-q{display:grid;grid-template-columns:1fr auto 100px;gap:8px;padding:9px 22px;font:14px var(--xs-mono);color:#93a2c2;align-items:center}.wr-q b{font-weight:500;color:#cfd6e2;position:relative}.wr-q .p{text-align:right}.wr-q .ch{text-align:right;white-space:nowrap}
.wr-q.fu b::before,.wr-q.fd b::before{content:"";position:absolute;left:-12px;top:50%;width:5px;height:5px;margin-top:-2.5px;border-radius:50%;animation:wrDot 2.4s forwards}.wr-q.fu b::before{background:#38d17a}.wr-q.fd b::before{background:#ff5f52}@keyframes wrDot{to{opacity:0}}
.wr-none{padding:12px 22px;color:#5c6f94;font-size:12.5px}
.wr-board{overflow:hidden;white-space:nowrap;border-top:1px solid #16295a;background:#050e24}.wr-run{display:inline-block;font:400 13px var(--xs-mono);color:#8a95a8;padding:12px 0;animation:wrT 120s linear infinite}.wr-run span{margin-right:40px}.wr-run b{font-weight:500;color:#cfd6e2;margin-right:8px}.wr-run em{font-style:normal}
@keyframes wrT{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.wr-bell{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:2}.wr-bell div{font:300 clamp(18px,3.4vh,30px) Inter,sans-serif;letter-spacing:.6em;color:#cfd6e2;opacity:0}.wr-bell.go div{animation:wrB 2.4s ease-out}@keyframes wrB{10%{opacity:1}70%{opacity:1}100%{opacity:0}}
#wr-btn .wr-bl{margin-left:6px}@media (max-width:1100px){#wr-btn .wr-bl{display:none}}
@media (max-width:820px){.wr-ex{grid-template-columns:1fr;overflow-y:auto;padding:4px 12px 14px;gap:12px}.wr-col{min-height:40vh}.wr-top{flex-wrap:wrap;padding:14px 16px}}
@media (prefers-reduced-motion:reduce){.wr-run{animation-duration:600s}#wr{animation:none}}
</style>`);
