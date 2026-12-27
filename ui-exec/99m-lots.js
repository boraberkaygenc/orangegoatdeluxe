/* v3.12 · 459 Cost by lot (FIFO). Partial sales shrink every stored fill pro rata (average cost), which hides the lots. The lot engine
   rebuilds the original buys — walking the sales backwards, each one restores only the fills dated on or before it — and then lets
   every sale use the oldest lots first, as Turkish tax law does for shares. From now on a fill also keeps its original size (q0, a0)
   before a sale shrinks it, so later edits cannot lose it. The tax helper uses the same engine. */
function ltOrig(l) { // original buys: [{ date, qty, cost (TRY, fees in), px (native price), fee }]
  const F = (l.fills || []).filter(f => f && f.date && +f.qty > 0).map((f, i) => ({ i, date: f.date, qty: +f.qty, cost: +f.amount || (+f.qty * (+f.price || 0)), px: +f.price || 0, fee: +f.commission || +f.fee || 0, q0: +f.q0 || 0, a0: +f.a0 || 0 }));
  if (F.length && F.every(f => f.q0 > 0)) return F.map(f => ({ ...f, qty: f.q0, cost: f.a0 || f.cost * f.q0 / f.qty })).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.i - b.i);
  const S = (l.sales || []).filter(s => s && s.date && +s.qty > 0).slice().sort((a, b) => a.date < b.date ? 1 : -1); // latest first
  for (const s of S) { const on = F.filter(f => f.date <= s.date), A = on.reduce((a, f) => a + f.qty, 0); if (!(A > 0)) continue; const k = A / (A + +s.qty); for (const f of on) { f.qty /= k; f.cost /= k; } }
  return F.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.i - b.i);
}
// FIFO through the sales: what each sale used, what is still open
function ltFifo(l) { const lots = ltOrig(l).map(f => ({ ...f, left: f.qty })), sales = (l.sales || []).filter(s => s && s.date && +s.qty > 0).map(s => ({ ...s, part: true }));
  if (l.closed && l.closed.date) { const q = +l.closed.qty || null; sales.push({ ...l.closed, qty: q, last: true }); }
  sales.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.last ? 1 : 0) - (b.last ? 1 : 0));
  const done = [];
  for (const s of sales) { let q = s.last && !(s.qty > 0) ? lots.filter(z => z.date <= s.date).reduce((a, z) => a + z.left, 0) : +s.qty, cost = 0; const used = [];
    for (const z of lots) { if (q <= 1e-9) break; if (z.left <= 1e-9 || z.date > s.date) continue; const t = Math.min(q, z.left), c = z.cost * t / z.qty; z.left -= t; q -= t; cost += c; used.push({ date: z.date, qty: t, cost: c, px: z.px }); }
    const qty = used.reduce((a, u) => a + u.qty, 0), proceeds = s.value != null ? +s.value : 0, avg = s.cost != null ? +s.cost : null;
    done.push({ date: s.date, qty, price: +s.price || null, proceeds, cost, gain: proceeds - cost, avgCost: avg, avgGain: avg != null ? proceeds - avg : null, used, short: q > 1e-6 ? q : 0 }); }
  const open = lots.filter(z => z.left > 1e-9).map(z => ({ date: z.date, qty: z.left, cost: z.cost * z.left / z.qty, unit: z.cost / z.qty, px: z.px }));
  return { open, done }; }
// the open lots valued now; USD lots also with the PPI-indexed cost the tax return would use if sold today
function ltOpenNow(p, l) { const x = state.map[l.symbol] || state.inst[l.symbol] || {}, usd = x.ccy === 'USD', fx = usd ? (ctx().M.usdtry || dlFx(today())) : 1, px = +x.price || null, F = ltFifo(l);
  const rows = F.open.map(z => { const val = px ? z.qty * px * fx : null, p0 = usd && typeof txPpiAt === 'function' ? txPpiAt(z.date) : null, p1 = usd && typeof txPpiAt === 'function' ? txPpiAt(today()) : null, ix = p0 && p1 && p1 / p0 - 1 >= 0.10 ? p1 / p0 : 1;
    return { ...z, val, pl: val != null ? val - z.cost : null, pct: val != null && z.cost > 0 ? (val / z.cost - 1) * 100 : null, days: DX.daysBetween(z.date, today()), taxCost: z.cost * ix, taxGain: val != null ? val - z.cost * ix : null, ix }; });
  const avgCost = +l.amount || 0, fifoCost = rows.reduce((a, r) => a + r.cost, 0), qty = rows.reduce((a, r) => a + r.qty, 0);
  return { x, usd, px, rows, done: F.done, avgCost, fifoCost, qty, val: rows.reduce((a, r) => a + (r.val || 0), 0) }; }
// keep the original size of each fill before a sale shrinks it
{ const _as = dlApplySale; dlApplySale = function (p, li) { try { const l = p.lines[li]; if (l && (l.fills || []).some(f => !(+f.q0 > 0))) { const O = ltOrig(l); l.fills = l.fills.map((f, i) => { const o = O.find(z => z.i === i); return o && !(+f.q0 > 0) ? { ...f, q0: +o.qty.toPrecision(12), a0: DX.r2(o.cost) } : f; }); } } catch (e) { } return _as.apply(this, arguments); }; }
// the tax helper gets the same lots
txFills = function (l) { return ltOrig(l).map(f => ({ date: f.date, qty: f.qty, px: f.px || (f.cost / f.qty), fee: f.fee })); };

/* ---- the panel: Holdings tab ---- */
const LT = { open: {} };
function ltPanelHTML(p) { const ex = !document.body.classList.contains('dlx-simple'), L = (p.lines || []).filter(l => l.symbol && !l.closed && DX.lineQtyAt(l, today()) > 0).map(l => ({ l, o: ltOpenNow(p, l) })).filter(z => z.o.rows.length);
  if (!L.length) return '';
  const T0 = v => v == null ? '—' : ogTL(v), num = v => v == null ? '—' : dlN(v, v < 10 ? 4 : 0);
  const head = `<tr><th class="l">${DL('Share', 'Hisse')}</th><th class="num">${DL('Lots', 'Lot')}</th><th class="num">${DL('Units', 'Adet')}</th><th class="num">${DL('Cost, first in first out', 'Maliyet (FIFO)')}</th>${ex ? `<th class="num">${DL('Average cost', 'Ortalama maliyet')}</th>` : ''}<th class="num">${DL('Value', 'Değer')}</th><th class="num">${DL('Gain', 'Kazanç')}</th><th></th></tr>`;
  const rows = L.map(({ l, o }) => { const pl = o.val - o.fifoCost, on = !!LT.open[l.symbol];
    const sub = on ? `<tr class="lt-sub"><td colspan="${ex ? 8 : 7}"><table class="lt-t"><tr><th class="l">${DL('Bought', 'Alış')}</th><th class="num">${DL('Units', 'Adet')}</th><th class="num">${DL('Buy price', 'Alış fiyatı')}</th><th class="num">${DL('Cost', 'Maliyet')}</th><th class="num">${DL('Value', 'Değer')}</th><th class="num">${DL('Gain', 'Kazanç')}</th><th class="num">${DL('Days', 'Gün')}</th>${ex && o.usd ? `<th class="num" title="${esc(DL('Gain the tax return would show if this lot were sold today: cost raised by the PPI when it rose 10% or more since the buy', 'Bu lot bugün satılsa beyannamede çıkacak kazanç: alıştan bu yana Yİ-ÜFE %10 veya daha fazla arttıysa maliyet endekslenir'))}">${DL('Taxable gain', 'Vergiye esas kazanç')}</th>` : ''}</tr>
      ${o.rows.map(r => `<tr><td class="l">${dlDate(r.date)}</td><td class="num">${num(r.qty)}</td><td class="num">${r.px ? (o.usd ? '$' : '') + dlN(r.px, 2) : '—'}</td><td class="num">${T0(r.cost)}</td><td class="num">${T0(r.val)}</td><td class="num ${ogCls(r.pl)}">${T0(r.pl)} <small>${r.pct != null ? ogPct(r.pct) : ''}</small></td><td class="num">${r.days}</td>${ex && o.usd ? `<td class="num">${T0(r.taxGain)}${r.ix > 1 ? ` <small class="ogb-mut">${DL('indexed', 'endeksli')}</small>` : ''}</td>` : ''}</tr>`).join('')}</table>
      ${ex && o.done.length ? `<div class="lt-done"><b>${DL('Past sales, first in first out', 'Geçmiş satışlar (FIFO)')}</b>${o.done.map(s => `<div>${dlDate(s.date)} · ${num(s.qty)} ${DL('units', 'adet')} · ${DL('proceeds', 'satış')} ${T0(s.proceeds)} · ${DL('FIFO cost', 'FIFO maliyet')} ${T0(s.cost)} → <b class="${ogCls(s.gain)}">${T0(s.gain)}</b>${s.avgGain != null ? ` <span class="ogb-mut">(${DL('average cost gave', 'ortalama maliyetle')} ${T0(s.avgGain)})</span>` : ''} <span class="ogb-mut">· ${DL('lots used', 'kullanılan lotlar')}: ${s.used.map(u => `${dlDate(u.date)} × ${num(u.qty)}`).join(', ')}</span></div>`).join('')}</div>` : ''}</td></tr>` : '';
    return `<tr><td class="l"><b>${esc(l.symbol)}</b></td><td class="num">${o.rows.length}</td><td class="num">${num(o.qty)}</td><td class="num">${T0(o.fifoCost)}</td>${ex ? `<td class="num">${T0(o.avgCost)}${Math.abs(o.avgCost - o.fifoCost) > 1 ? ` <small class="ogb-mut">${o.avgCost > o.fifoCost ? '+' : '−'}${ogTL(Math.abs(o.avgCost - o.fifoCost))}</small>` : ''}</td>` : ''}<td class="num">${T0(o.val)}</td><td class="num ${ogCls(pl)}">${T0(pl)}</td><td class="num"><button class="quiet" data-lt-open="${esc(l.symbol)}">${on ? DL('Hide', 'Gizle') : DL('Lots', 'Lotlar')}</button></td></tr>${sub}`; }).join('');
  const many = L.filter(z => z.o.rows.length > 1).length;
  return `<h2>${DL('Cost by lot', 'Lot bazında maliyet')} <span class="sub">${DL('first in, first out', 'ilk giren ilk çıkar (FIFO)')}</span></h2><div class="body"><p class="lt-say">${DL('Each buy is a lot. When you sell, the oldest lots go first; the tax office counts the same way. ', 'Her alış bir lottur. Sattığınızda en eski lotlar önce çıkar; vergi dairesi de böyle hesaplar. ')}${many ? DL(`${many} of your shares were bought in more than one lot.`, `${many} hissenizi birden fazla lotta almışsınız.`) : DL('Each share was bought in one lot so far.', 'Şimdiye kadar her hisse tek lotta alınmış.')}</p>
    <div style="overflow-x:auto"><table class="lt-main">${head}${rows}</table></div>${ex ? `<p class="note">${DL('Average cost: what the fund screen uses for the line (each sale takes the average). FIFO cost: the lots still open. US lots: the taxable gain is in TRY at the day’s rates, with the PPI indexation when the index rose 10% or more.', 'Ortalama maliyet: fon ekranının satır için kullandığı tutar (her satış ortalamayı alır). FIFO maliyet: hâlâ açık olan lotlar. ABD lotları: vergiye esas kazanç TL olarak, günün kurlarıyla; Yİ-ÜFE %10 veya fazla arttıysa endekslenerek.')}</p>` : ''}</div>`; }
function ltPanel() { const w = state.sheet, grid = document.querySelector('#sheet .grid'); if (!grid || !w || w.type !== 'pkg') return; const p = (state.packages || []).find(q => q.id === w.id); let el = $('dlx-lots'); if (!p) return;
  let h = ''; try { h = ltPanelHTML(p); } catch (e) { h = `<h2>${DL('Cost by lot', 'Lot bazında maliyet')}</h2><div class="body"><p class="down">${esc(e.message)}</p></div>`; }
  if (!h) { if (el) el.remove(); return; }
  if (!el) { const c = $('dlx-content'); (c || grid).insertAdjacentHTML(c ? 'afterend' : 'beforeend', `<div class="panel wide" id="dlx-lots" data-ftab="hold"></div>`); el = $('dlx-lots'); DL_FTAB_OF['dlx-lots'] = 'hold'; }
  el.innerHTML = h; }
try { if (!CL_FKEEP.hold.includes('dlx-lots')) CL_FKEEP.hold.splice(CL_FKEEP.hold.indexOf('dlx-content') + 1, 0, 'dlx-lots'); } catch (e) { }
{ const _rs = renderSheet; renderSheet = function () { const r = _rs.apply(this, arguments); try { ltPanel(); dlApplyFtabs(); clFundFold(); } catch (e) { console.error(e); } return r; }; }
{ const _am = dlApplyMode; dlApplyMode = function () { const r = _am.apply(this, arguments); try { ltPanel(); } catch (e) { } return r; }; }
document.addEventListener('click', e => { const b = e.target.closest('[data-lt-open]'); if (!b) return; e.preventDefault(); e.stopPropagation(); LT.open[b.dataset.ltOpen] = !LT.open[b.dataset.ltOpen]; ltPanel(); }, true);
document.head.insertAdjacentHTML('beforeend', `<style id="lt-css">.lt-main,.lt-t{width:100%}.lt-main td,.lt-main th{padding:5px 8px}.lt-sub>td{background:var(--panel2,rgba(255,255,255,.03));padding:6px 10px 10px}.lt-t td,.lt-t th{padding:3px 6px;font-size:12.5px}.lt-done{margin-top:8px;font-size:12.5px;display:grid;gap:4px}.lt-say{margin:0 0 8px}
@media (max-width:700px){.lt-main th:nth-child(2),.lt-main td:nth-child(2){display:none}.lt-t th:nth-child(3),.lt-t td:nth-child(3),.lt-t th:nth-child(7),.lt-t td:nth-child(7){display:none}}</style>`);
window.__gncLt = { orig: (id, s) => ltOrig(state.packages.find(p => p.id === id).lines.find(l => l.symbol === s)), fifo: (id, s) => ltFifo(state.packages.find(p => p.id === id).lines.find(l => l.symbol === s)), now: (id, s) => { const p = state.packages.find(q => q.id === id); return ltOpenNow(p, p.lines.find(l => l.symbol === s)); } };
