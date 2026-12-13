/* v3.9 · Today, the last 6 hours, a simpler What If (user, 2026-12-12: "the 'last session' screen is not clear: it should give
   the profit or loss of that day and what happened in the last 6 hours; What If should work more simply").
   1. Daily P/L counts only prices of the latest session of their own market (a price 36 days old no longer adds its old
      day change); the market and the date are named; the holdings left out are listed. The same figure everywhere:
      Daily note, "Right now", the closing bell.
   2. "Today and the last 6 hours" on the Today screen: each fund's day, then a timeline of market opens and closes,
      trades recorded, important alerts, the data update and big moves in your holdings.
   3. What If: one plain card first (your fund against a deposit, dollars and gold, from the fund's first
      day, the fund's figure being the same as in "Right now"); the chart, the scenarios and the settings sit in one fold.
      Scenarios that only repeat another (missing data) are dropped. */
// ---- 1. the daily P/L, fresh prices only ----
const TD_MK = x => !x ? 'other' : x.cls === 'US_EQ' ? 'nyc' : x.cls === 'TEFAS' ? 'tefas' : /^TR_/.test(x.cls || '') ? 'ist' : x.cls === 'CMDTY' ? 'cmd' : 'other';
const TD_MKN = { ist: ['Borsa Istanbul', 'Borsa İstanbul'], nyc: ['New York', 'New York'], tefas: ['TEFAS funds', 'TEFAS fonları'], cmd: ['Commodities', 'Emtia'], other: ['Other', 'Diğer'], dep: ['Deposit interest', 'Mevduat faizi'], fx: ['Dollar cash', 'Dolar nakit'] };
const tdMkN = k => DL(...(TD_MKN[k] || TD_MKN.other));
// the day and the day's change of an instrument: from its daily closes (the last close against the one before), unless a
// quote newer than the last close carries its own change. The quote's date and change can lag the closes (THYAO's said
// 22 Oct and +19.7% while its closes ran to 4 Dec); the closes are what the holding's value is computed from.
function tdQ(x) { if (!x) return null; const c = (x.closes || []).filter(r => r && +r[1] > 0), a = x.asOf || (x.e && x.e.asOf), qa = a ? String(a).slice(0, 10) : null, cd = c.length ? String(c[c.length - 1][0]).slice(0, 10) : null;
  if (qa && (!cd || qa > cd) && x.e && x.e.r1d != null) return { d: qa, r: +x.e.r1d };
  if (c.length >= 2) return { d: cd, r: (c[c.length - 1][1] / c[c.length - 2][1] - 1) * 100 };
  return qa && x.e && x.e.r1d != null ? { d: qa, r: +x.e.r1d } : cd ? { d: cd, r: null } : null; }
const tdAsOf = x => { const q = tdQ(x); return q ? q.d : null; };
let TD_L = { t: 0, m: null, d: {} };
function tdLatest() { if (TD_L.m === state.map && Date.now() - TD_L.t < 30000) return TD_L.d; const d = {}; for (const x of Object.values(state.map || {})) { if (!x || x.cls === 'MACRO') continue; const k = TD_MK(x), a = tdAsOf(x); if (a && (!d[k] || a > d[k])) d[k] = a; } TD_L = { t: Date.now(), m: state.map, d }; return d; }
const tdWd = d => { try { return new Date(d + 'T12:00:00Z').toLocaleDateString(state.S.lang === 'tr' ? 'tr-TR' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }); } catch (e) { return ''; } };
const tdDay = d => !d ? '—' : d === today() ? DL('today', 'bugün') : `${tdWd(d)}, ${dlDate(d).replace(/, \d{4}$/, '')}`;
ogbDay = function (p) { const rows = ogbRows(p), L = tdLatest(), fxq = tdQ(xsInst('USD/TRY')), fxA = fxq && fxq.d, fxOk = !!fxA && fxq.r != null && fxA >= (L.ist || L.nyc || fxA), fxd = fxOk ? fxq.r : 0, out = [], stale = [];
  for (const r of rows) { const x = r.x; if (!x || !(r.posValue > 0)) continue; const q = tdQ(x), mk = TD_MK(x), a = q && q.r != null ? q.d : null;
    if (!a || (L[mk] && a < L[mk])) { stale.push({ k: r.symbol, asOf: a, mk }); continue; }
    let g = q.r / 100; if (x.ccy === 'USD') g = (1 + g) * (1 + fxd / 100) - 1; out.push({ k: r.symbol, tl: r.posValue * g / (1 + g), mk, d: a, pct: q.r }); }
  if (dlHasSleeve(p)) { const sl = dlSleeve(p), dep = dlDep12(); let d = 0; for (const o of sl.open) d += (o.principal || 0) * (o.ccy === 'USD' ? dlFxSell(today()) : 1) * (o.maturity ? dep : 0) / 100 / 365; if (d) out.push({ k: 'DEP', tl: d, mk: 'dep', d: today() });
    if (sl.cash.USD > 0.005 && fxOk) { const fx = dlFxSell(today()); out.push({ k: 'USD', tl: sl.cash.USD * fx * (fxd / 100) / (1 + fxd / 100), mk: 'fx', d: fxA }); } }
  const G = {}; for (const o of out) { if (o.mk === 'dep') continue; const g = G[o.mk] || (G[o.mk] = { mk: o.mk, d: o.d, tot: 0 }); g.tot += o.tl; if (o.d > g.d) g.d = o.d; }
  const ds = out.filter(o => o.mk !== 'dep').map(o => o.d).sort();
  return { rows: out, tot: out.reduce((a, o) => a + o.tl, 0), asOf: ds.pop() || ogbAsOf(rows), fxd, stale, groups: Object.values(G), fxOk, fxA }; };
// all open funds together: total, by market, left out
function tdAll() { const fs = ogbOpen(), F = [], G = {}, stale = new Map(); let tot = 0, sTot = 0, sInv = 0;
  for (const p of fs) { let d; try { d = ogbDay(p); } catch (e) { continue; } if (!d.rows.length && !d.stale.length) continue; let V = 0; try { V = pkgValue(p); } catch (e) { }
    const top = d.rows.filter(o => o.mk !== 'dep').sort((a, b) => Math.abs(b.tl) - Math.abs(a.tl))[0];
    // since the fund was set up: its value now less the money put in (the "Right now" figure)
    let st = null, d0 = null; try { st = clStat(p); } catch (e) { } try { d0 = DX.fundStart(p); } catch (e) { }
    F.push({ p, tot: d.tot, pct: V > 0 ? d.tot / (V - d.tot) * 100 : null, top, d, since: st ? st.pl : null, sPct: st ? st.pct : null, d0 }); tot += d.tot; if (st) { sTot += st.pl; sInv += st.inv; }
    for (const g of d.groups) { const k = g.mk === 'fx' ? 'fx' : g.mk; const o = G[k] || (G[k] = { mk: k, d: g.d, tot: 0 }); o.tot += g.tot; if (g.d > o.d) o.d = g.d; }
    for (const s of d.stale) if (!stale.has(s.k)) stale.set(s.k, s); }
  const days = Object.values(G).filter(g => g.mk !== 'fx').map(g => g.d).sort(), last = days.pop() || null;
  return { F, tot, sTot, sPct: sInv > 0 ? sTot / sInv * 100 : null, G: Object.values(G).sort((a, b) => Math.abs(b.tot) - Math.abs(a.tot)), stale: [...stale.values()], last, any: F.length > 0 }; }
function tdSentence(A) { const g = A.G.filter(o => o.mk !== 'fx' && Math.abs(o.tot) >= 0.5), sameDay = g.every(o => o.d === A.last);
  const head = A.last === today() ? DL('Today your funds made', 'Fonlarınız bugün') : DL(`On the last trading day (${tdDay(A.last)}) your funds made`, `Fonlarınız son işlem gününde (${tdDay(A.last)})`);
  const parts = g.length > 1 || !sameDay ? ` (${g.map(o => `${tdMkN(o.mk)}${sameDay ? '' : ' ' + tdDay(o.d)} <b class="${ogbCls(o.tot)}">${ogbTL(o.tot)}</b>`).join(', ')})` : g.length ? ` (${tdMkN(g[0].mk)})` : '';
  const st = A.stale.length ? DL(` ${A.stale.length} holding${A.stale.length > 1 ? 's' : ''} with an older price ${A.stale.length > 1 ? 'are' : 'is'} not counted: ${A.stale.slice(0, 4).map(s => s.k).join(', ')}.`, ` Fiyatı eski olan ${A.stale.length} kalem sayılmadı: ${A.stale.slice(0, 4).map(s => s.k).join(', ')}.`) : '';
  const sc = A.sPct != null ? ` (${A.sTot >= 0 ? '+' : '−'}%${fmtN(Math.abs(A.sPct), 1)})` : '', since = DL(` Since the funds were set up: <b class="${ogbCls(A.sTot)}">${ogbTL(A.sTot)}</b>${sc}.`, ` Fonların kuruluşundan bu yana toplam: <b class="${ogbCls(A.sTot)}">${ogbTL(A.sTot)}</b>${sc}.`);
  return DL(`${head} <b class="${ogbCls(A.tot)}">${ogbTL(A.tot)}</b>${parts}.${since}${st}`, `${head} <b class="${ogbCls(A.tot)}">${ogbTL(A.tot)}</b> ${A.tot >= 0 ? 'kâr' : 'zarar'} etti${parts}.${since}${st}`); }
{ const _od = oguDaily; oguDaily = function () { const L = _od.apply(this, arguments); try { const i = L.findIndex(o => o.id === 'cio'); if (i >= 0) { const A = tdAll(); if (A.any) L[i].t = tdSentence(A); } } catch (e) { } return L; }; }
// the "Right now" strip says which day its figure is for
{ const _n = clNowHTML; clNowHTML = function (p) { let h = _n.apply(this, arguments); try { const d = ogbDay(p); h = h.replace(/<small>(Profit \/ loss|Kâr \/ zarar)<\/small>/, `<small>${DL('Since set-up', 'Kuruluştan beri')}</small>`).replace(/<small>(Last session|Son seans)<\/small>/, `<small>${DL('Day’s profit / loss', 'Günlük kâr / zarar')} · ${tdDay(d.asOf)}</small>`); } catch (e) { } return h; }; }
// ---- 2. the last 6 hours ----
const TD_H = 6 * 3600e3;
function tdLog(k, t) { const L = ogJ('og_6h', []), now = Date.now(); L.push({ ts: now, k, t: String(t).replace(/<[^>]*>/g, '').slice(0, 200) }); ogPut('og_6h', L.filter(o => now - o.ts < 48 * 3600e3).slice(-200)); }
{ const _ec = dlEntryChange; dlEntryChange = function (p, fn, label) { const r = _ec.apply(this, arguments); if (r !== false) { try { let l = typeof label === 'function' ? '' : String(label || ''); if (!l) { const last = (p.tx || [])[(p.tx || []).length - 1]; l = last ? last.note || last.t || '' : ''; } tdLog('trade', `${p.name}: ${l}`.replace(/:\s*$/, '')); } catch (e) { } } return r; }; }
// trades saved elsewhere (fund editor, orders) reach the journal; one already logged by the ledger a moment ago is not repeated
{ const _j = journal; journal = function (text, extra) { const r = _j.apply(this, arguments); try { const L = ogJ('og_6h', []), last = L[L.length - 1]; if (!(last && last.k === 'trade' && Date.now() - last.ts < 3000)) tdLog('trade', text); } catch (e) { } return r; }; }
function tdAlerts() { let L = []; try { L = liveAlerts().filter(gongImportant); } catch (e) { return; } const seen = ogJ('og_6h_al', null), now = L.map(gongKey), first = seen == null, S = seen || {}, nx = {};
  L.forEach((a, i) => { const k = now[i]; nx[k] = S[k] || Date.now(); if (!S[k] && !first) tdLog('alert', (a.symbol ? a.symbol + ': ' : '') + String(a.text || '')); }); ogPut('og_6h_al', nx); }
function tdEvents() { const now = Date.now(), E = ogJ('og_6h', []).filter(o => now - o.ts <= TD_H), A = tdAll();
  for (const X of XS_EX) { const t = xsTzNow(X.tz); if (['Sat', 'Sun'].includes(t.wd) || X.hol().includes(t.iso)) continue; const nm = X.n[state.S.lang === 'tr' ? 1 : 0].replace(/ ·.*$/, '');
    for (const [m, k] of [[X.o, 'open'], [X.c, 'close']]) { const dt = (m - t.mins) * 60000; if (dt > 0 || -dt > TD_H) continue; let txt = k === 'open' ? DL(`${nm} opened`, `${nm} açıldı`) : DL(`${nm} closed`, `${nm} kapandı`);
      if (k === 'close' && X.k === 'ist') { const g = A.G.find(o => o.mk === 'ist' && o.d === t.iso); if (g) txt += DL(`; your funds’ BIST holdings made ${ogbTL(g.tot)} in the session`, `; fonlarınızın BIST kalemleri seansta ${ogbTL(g.tot)}`); }
      if (k === 'close' && X.k === 'nyc') { const g = A.G.find(o => o.mk === 'nyc' && o.d === t.iso); if (g) txt += DL(`; your US shares made ${ogbTL(g.tot)}`, `; ABD hisseleriniz ${ogbTL(g.tot)}`); }
      E.push({ ts: now + dt, k, t: txt }); } }
  try { const i = DLS && DLS.store.info(), g = i && i.generatedAt ? Date.parse(i.generatedAt) : NaN; if (now - g <= TD_H && g <= now) E.push({ ts: g, k: 'data', t: DL('Market data updated (prices and rates)', 'Piyasa verileri güncellendi (fiyatlar ve kurlar)') }); } catch (e) { }
  // big moves in your holdings, from a session that ran in the last 6 hours
  const mv = new Map(); for (const f of A.F) for (const o of f.d.rows) if (o.pct != null && Math.abs(o.pct) >= 2 && o.d === today()) { const m = mv.get(o.k) || { k: o.k, pct: o.pct, mk: o.mk, f: [] }; m.f.push(f.p.name); mv.set(o.k, m); }
  for (const m of mv.values()) { const X = XS_EX.find(z => z.k === (m.mk === 'nyc' ? 'nyc' : 'ist')), t = xsTzNow(X.tz), ts = now + Math.min(0, (X.c - t.mins) * 60000); if (now - ts > TD_H) continue;
    E.push({ ts, k: m.pct > 0 ? 'up' : 'down', t: DL(`${m.k} ${m.pct > 0 ? 'rose' : 'fell'} ${fmtN(Math.abs(m.pct), 1)}% (${m.f.join(', ')})`, `${m.k} %${fmtN(Math.abs(m.pct), 1)} ${m.pct > 0 ? 'yükseldi' : 'düştü'} (${m.f.join(', ')})`) }); }
  return E.sort((a, b) => b.ts - a.ts); }
const TD_IC = { open: '🔔', close: '🏁', trade: '🧾', alert: '⚠', data: '⟳', up: '▲', down: '▼' };
const tdHM = ts => new Date(ts).toLocaleTimeString('tr-TR', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' });
function tdHTML() { const A = tdAll(), E = tdEvents(), noSess = A.last && A.last !== today();
  const pc = (v, c) => v != null ? `<span class="${ogbCls(c)}">${c >= 0 ? '+' : '−'}%${fmtN(Math.abs(v), v != null && Math.abs(v) < 1 ? 2 : 1)}</span>` : '—';
  const fund = A.F.map(f => `<tr><td class="l"><b>${esc(f.p.name.replace(/ \(.*\)$/, ''))}</b>${f.d0 ? `<small class="td-d0">${DL('set up', 'kuruluş')} ${dlDate(f.d0)}</small>` : ''}</td><td class="num"><b class="${ogbCls(f.tot)}">${ogbTL(f.tot)}</b></td><td class="num">${f.pct != null ? `<span class="${ogbCls(f.tot)}">${f.tot >= 0 ? '+' : '−'}%${fmtN(Math.abs(f.pct), 2)}</span>` : '—'}</td><td class="num td-s"><b class="${ogbCls(f.since)}">${f.since != null ? ogbTL(f.since) : '—'}</b><small class="td-sp">${pc(f.sPct, f.since)}</small></td><td class="num td-s">${pc(f.sPct, f.since)}</td><td class="l td-top">${f.top ? `${esc(f.top.k)} <span class="${ogbCls(f.top.tl)}">${ogbTL(f.top.tl)}</span>` : '—'}</td></tr>`).join('');
  return `<div class="panel wide ex-f" id="dlx-td"><h2>${DL('Today and the last 6 hours', 'Bugün ve son 6 saat')} <span class="sub">${DL('the day’s profit or loss, then what happened', 'günün kârı veya zararı, ardından olanlar')}</span></h2><div class="body">
    ${A.any ? `<div class="td-bigs"><div class="td-big"><small>${A.last === today() ? DL('Day’s profit / loss · today', 'Günlük kâr / zarar · bugün') : DL(`Day’s profit / loss · last trading day, ${tdDay(A.last)}`, `Günlük kâr / zarar · son işlem günü, ${tdDay(A.last)}`)}</small><b class="${ogbCls(A.tot)}">${ogbTL(A.tot)}</b></div><div class="td-big"><small>${DL('Since the funds were set up', 'Fonların kuruluşundan bu yana')}</small><b class="${ogbCls(A.sTot)}">${ogbTL(A.sTot)}${A.sPct != null ? ` <span>(${A.sTot >= 0 ? '+' : '−'}%${fmtN(Math.abs(A.sPct), 1)})</span>` : ''}</b></div></div>
    ${noSess ? `<p class="hint">${DL('No session has closed today yet (or there is none); the figures are for the last trading day.', 'Bugün henüz kapanmış bir seans yok (veya bugün seans yok); rakamlar son işlem gününe aittir.')}</p>` : ''}
    <div class="td-mk">${A.G.filter(g => Math.abs(g.tot) >= 0.5).map(g => `<span>${tdMkN(g.mk)} · ${tdDay(g.d)} <b class="${ogbCls(g.tot)}">${ogbTL(g.tot)}</b></span>`).join('')}</div>
    <table class="tbl td-t"><thead><tr><th class="l">${DL('Fund', 'Fon')}</th><th class="num">${DL('Day', 'Gün')}</th><th class="num">%</th><th class="num td-s">${DL('Since set-up', 'Kuruluştan beri')}</th><th class="num td-s">%</th><th class="l td-top">${DL('Moved it most', 'En çok etkileyen')}</th></tr></thead><tbody>${fund}</tbody></table>
    ${A.stale.length ? `<p class="hint">${DL('Not counted, the price is older than its market’s last session: ', 'Sayılmadı, fiyatı piyasasının son seansından eski: ')}${A.stale.map(s => `${esc(s.k)} (${s.asOf ? dlDate(s.asOf).replace(/, \d{4}$/, '') : '—'})`).join(', ')}</p>` : ''}` : `<p class="hint">${DL('Open a fund to see its day here.', 'Günün sonucunu burada görmek için bir fon açın.')}</p>`}
    <h4 class="td-h">${DL('The last 6 hours', 'Son 6 saat')} <span class="dim">${DL('Istanbul time', 'İstanbul saati')}</span></h4>
    ${E.length ? `<ol class="td-tl">${E.map(e => `<li class="td-${e.k}"><span class="td-tm">${tdHM(e.ts)}</span><span class="td-ic">${TD_IC[e.k] || '•'}</span><span>${esc(e.t)}</span></li>`).join('')}</ol>` : `<p class="hint">${DL('Nothing recorded in the last 6 hours: no market opened or closed, no trade, no important alert.', 'Son 6 saatte kayda geçen bir gelişme yok: açılan veya kapanan piyasa, işlem ya da önemli uyarı olmadı.')}</p>`}
  </div></div>`; }
function tdPanel() { if (state.view !== 'TODAY') return; const v = $('view-TODAY'), grid = v && (v.querySelector(':scope > .grid') || v.querySelector('.grid')); if (!grid) return; let html; try { html = tdHTML(); } catch (e) { console.error('today', e); return; }
  const old = $('dlx-td'); if (old) { if (old.dataset.h !== String(html.length) + html.slice(-400)) { old.outerHTML = html; $('dlx-td').dataset.h = String(html.length) + html.slice(-400); } return; } const md = $('ogb-md'); if (md && md.parentElement === grid) md.insertAdjacentHTML('afterend', html); else grid.insertAdjacentHTML('afterbegin', html); const n = $('dlx-td'); if (n) n.dataset.h = String(html.length) + html.slice(-400); }
try { CL_VKEEP.TODAY.splice(1, 0, /^(Bugün ve son 6 saat|Today and the last 6 hours)/i); } catch (e) { }
{ const _ra = renderAll; renderAll = function () { const r = _ra.apply(this, arguments); try { tdPanel(); } catch (e) { } return r; }; }
{ const _sv = showView; showView = function () { const r = _sv.apply(this, arguments); setTimeout(tdPanel, 20); return r; }; }
setInterval(() => { try { tdAlerts(); if (!document.hidden) tdPanel(); } catch (e) { } }, 60000); setTimeout(() => { try { tdAlerts(); } catch (e) { } }, 7000);
// ---- 3. What If, simply ----
// scenarios that repeat another (an alternative with no prices falls back to the deposit) are left out
let WS_DROP = [];
const wsSame = (a, b) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 0.5);
{ const _w = wxAll; wxAll = async function (M) { const S = await _w.apply(this, arguments); const act = S.find(s => s.k === 'act'), dep = S.find(s => s.k === 'dep'), keep = []; WS_DROP = [];
  for (const s of S) { if (s.k === 'act' || s.k === 'dep') { keep.push(s); continue; } if ((dep && s.grp !== 'rule' && s.grp !== 'time' && wsSame(s.ser, dep.ser)) || keep.some(k => k.k !== 'act' && wsSame(k.ser, s.ser))) { WS_DROP.push(s.name); continue; }
    if (act && s.grp === 'rule' && wsSame(s.ser, act.ser)) { WS_DROP.push(s.name); continue; } keep.push(s); }
  return keep; }; }
// the user's choice (2026-12-12): deposit, dollars and gold; the indices stay in the detailed comparison
const WS_ALT = [['dep', ['In a time deposit', 'Vadeli mevduatta']], ['USD', ['In dollars', 'Dolarda']], ['GAUTRY', ['In gold', 'Altında']]];
function wsHTML(p) { const S = WX.S || [], act = S.find(s => s.k === 'act'), M = WX.M; if (!act || !M) return ''; const n = act.ser.length - 1, pl = clStat(p).pl;
  const R = WS_ALT.map(([k, nm]) => { const s = S.find(z => z.k === k); return s ? { k, nm: DL(...nm), v: pl + (s.ser[n] - act.ser[n]), d: act.ser[n] - s.ser[n] } : null; }).filter(Boolean); if (!R.length) return '';
  const mx = Math.max(1, Math.abs(pl), ...R.map(r => Math.abs(r.v))), bar = (v, me) => `<span class="ws-bar"><i class="${v >= 0 ? 'up' : 'down'}${me ? ' me' : ''}" style="width:${Math.max(2, Math.abs(v) / mx * 100).toFixed(1)}%"></i></span>`;
  const won = R.filter(r => r.d >= 0), best = R.slice().sort((a, b) => b.v - a.v)[0];
  const say = won.length === R.length ? DL(`Your fund did better than all ${R.length} simple choices.`, `Fonunuz ${R.length} basit seçeneğin hepsinden iyi sonuç verdi.`)
    : !won.length ? DL(`Every simple choice would have done better; the best, ${best.nm.toLowerCase()}, by ${ogTL(-best.d)}.`, `Basit seçeneklerin hepsi daha iyi sonuç verirdi; en iyisi ${best.nm.toLocaleLowerCase('tr')} olurdu, ${ogTL(-best.d)} daha fazla.`)
    : DL(`Your fund beat ${won.length} of ${R.length} choices; ${best.nm.toLowerCase()} would have given ${ogTL(-best.d)} more.`, `Fonunuz ${R.length} seçenekten ${won.length} tanesini geçti; ${best.nm.toLocaleLowerCase('tr')} olsaydı ${ogTL(-best.d)} daha fazla olurdu.`);
  return `<div class="ws" id="ws"><p class="ws-q">${DL(`Same money, same days, since ${dlDate(M.dates[0])}: what if it had been somewhere else?`, `Aynı para, aynı günler, ${dlDate(M.dates[0])} tarihinden bu yana: başka yerde olsaydı?`)}</p>
    <div class="ws-r me"><span class="ws-n">${DL('Your fund', 'Fonunuz')}</span>${bar(pl, 1)}<b class="${pl >= 0 ? 'up' : 'down'}">${ogbTL(pl)}</b><small>${DL('profit / loss now', 'şu anki kâr / zarar')}</small></div>
    ${R.map(r => `<div class="ws-r"><span class="ws-n">${esc(r.nm)}</span>${bar(r.v)}<b class="${r.v >= 0 ? 'up' : 'down'}">${ogbTL(r.v)}</b><small class="${r.d >= 0 ? 'up' : 'down'}">${r.d >= 0 ? DL(`fund ${ogTL(r.d)} ahead`, `fonunuz ${ogTL(r.d)} önde`) : DL(`fund ${ogTL(-r.d)} behind`, `fonunuz ${ogTL(-r.d)} geride`)}</small></div>`).join('')}
    <p class="ws-say"><b>${say}</b></p>
    <p class="hint">${DL('Each line uses the dates and amounts you actually put in and took out. Hindsight, not advice.', 'Her satır gerçekte yatırdığınız ve çektiğiniz tarih ve tutarları kullanır. Geriye dönük bir bakıştır, tavsiye değildir.')}${WS_DROP.length ? DL(` Not shown, missing data or the same as another line: ${WS_DROP.join(', ')}.`, ` Gösterilmeyen (verisi eksik ya da başka bir satırla aynı): ${WS_DROP.join(', ')}.`) : ''}</p></div>`; }
function wsApply() { const box = $('wim-body'); if (!box || !state.sheet || state.sheet.type !== 'pkg' || box.querySelector(':scope > #ws')) return; const p = state.packages.find(q => q.id === state.sheet.id); if (!p) return; const h = wsHTML(p); if (!h) return;
  const open = localStorage.getItem('og_wx_more') === '1', kids = [...box.children]; box.insertAdjacentHTML('afterbegin', h + `<details class="ws-more"${open ? ' open' : ''}><summary>${DL(`Detailed comparison: chart, ${(WX.S || []).length - 1} scenarios, settings`, `Ayrıntılı karşılaştırma: grafik, ${(WX.S || []).length - 1} senaryo, ayarlar`)}</summary><div class="ws-in"></div></details>`);
  const d = box.querySelector(':scope > details.ws-more'), inn = d.querySelector('.ws-in'); for (const k of kids) inn.appendChild(k); d.addEventListener('toggle', () => { try { localStorage.setItem('og_wx_more', d.open ? '1' : '0'); } catch (e) { } }); }
{ const _p = wxPost; wxPost = async function () { const r = await _p.apply(this, arguments); try { wsApply(); } catch (e) { console.error('ws', e); } return r; }; }
document.head.insertAdjacentHTML('beforeend', `<style id="td-css">
#dlx-td .td-sp{display:none;font-size:11.5px}#dlx-td .td-bigs{display:flex;flex-wrap:wrap;gap:6px 32px}#dlx-td .td-big b span{font-size:14px;font-weight:500}#dlx-td .td-d0{display:block;font-size:11px;opacity:.7;font-weight:400}#dlx-td .td-big{display:flex;flex-direction:column;margin:0 0 4px}#dlx-td .td-big small{font-size:12px;opacity:.75}#dlx-td .td-big b{font-size:24px;font-weight:600;font-variant-numeric:tabular-nums}
#dlx-td .td-mk{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;margin:4px 0 8px}#dlx-td .td-t{width:100%}#dlx-td .td-t td,#dlx-td .td-t th{padding:5px 6px}#dlx-td .td-top{font-size:12.5px}
#dlx-td .td-h{margin:14px 0 4px;font-size:13px}#dlx-td .td-tl{list-style:none;margin:0;padding:0}#dlx-td .td-tl li{display:grid;grid-template-columns:46px 22px 1fr;gap:6px;padding:5px 0;border-bottom:1px solid var(--rule,#e5e5e5);font-size:13px;align-items:baseline}
#dlx-td .td-tm{font-variant-numeric:tabular-nums;opacity:.8}#dlx-td .td-up .td-ic{color:var(--up,#1a7f37)}#dlx-td .td-down .td-ic{color:var(--down,#c0392b)}
.ws{display:grid;gap:6px;margin:0 0 12px}.ws-q{margin:0 0 4px;font-size:13.5px}.ws-r{display:grid;grid-template-columns:150px 1fr 110px 150px;gap:8px;align-items:center;font-size:13.5px}.ws-r.me .ws-n{font-weight:600}
.ws-r b{text-align:right;font-variant-numeric:tabular-nums}.ws-r small{font-size:12px}.ws-bar{height:10px;background:var(--rule,#eee);border-radius:5px;overflow:hidden}.ws-bar i{display:block;height:100%;border-radius:5px;background:currentColor;opacity:.55}.ws-bar i.up{color:var(--up,#1a7f37)}.ws-bar i.down{color:var(--down,#c0392b)}.ws-bar i.me{opacity:.9}
.ws-say{margin:6px 0 0;font-size:13.5px}details.ws-more{margin-top:6px;border-top:1px solid var(--rule,#e5e5e5);padding-top:6px}details.ws-more>summary{cursor:pointer;font-size:13px;padding:6px 0}
@media (max-width:700px){.ws-r{grid-template-columns:1fr auto;row-gap:2px}.ws-r .ws-bar{grid-column:1/-1;grid-row:2}.ws-r small{grid-column:1/-1}#dlx-td .td-t .td-top{display:none}#dlx-td .td-t th:nth-child(3),#dlx-td .td-t td:nth-child(3),#dlx-td .td-t th:nth-child(5),#dlx-td .td-t td:nth-child(5){display:none}#dlx-td .td-sp{display:block}#dlx-td .td-t td,#dlx-td .td-t th{padding:5px 3px}}
</style>`);
window.__gncTd = { day: p => ogbDay(p), all: tdAll, events: tdEvents, html: tdHTML, ws: wsHTML, log: tdLog };
