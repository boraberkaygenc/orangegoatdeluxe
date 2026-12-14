/* v3.10 · Transfer between funds (user, 2026-12-14: "from a fund to another fund, new or existing, a transfer of assets: shares,
   deposit, dollars"). The user's choices: at the market value of the transfer day (each fund keeps its own result: the source
   keeps what it earned up to that day, the destination starts from that value), on a date that can be chosen (today by default,
   the price is that day's close).
   Recorded with the existing entries, so every screen, the ledger, undo and the replay check work as before:
   share   source: sold at the day's price (no cost) and the proceeds go out of the fund · destination: money in, bought at that price
   cash    source: money out · destination: money in (USD at that day's rate)
   deposit source: closed on the day with the interest accrued so far, principal + net interest out · destination: that money in,
           the same deposit (principal, rate, maturity, withholding) opened on the day; the accrued interest waits as cash,
           so at maturity the two funds together hold exactly what the deposit pays. */
const TFX = { pid: null, to: '', name: '', d: null, sel: {}, err: '' };
const tfxPx = (sym, d) => { const x = state.map[sym] || state.inst[sym] || {}; if (d === today() && x.e && x.e.price > 0) return +x.e.price; try { const c = DX.priceOn(wimCloses(sym), d); if (c > 0) return c; } catch (e) { } return x.e && x.e.price > 0 ? +x.e.price : null; };
const tfxUsd = sym => ((state.map[sym] || state.inst[sym] || {}).ccy === 'USD');
// the rates the fund's value is computed with, so the move changes neither fund's result: a share at today's USD/TRY (or that
// day's rate in the past), dollar cash and dollar deposits at the bank's selling rate
const tfxShFx = (sym, d) => !tfxUsd(sym) ? 1 : d === today() ? (+ctx().M.usdtry || dlFx(d)) : dlFx(d);
const tfxCashFx = d => dlFxSell(d) || dlFx(d);
const tfxStart = p => { try { return DX.fundStart(p) || p.date; } catch (e) { return p.date; } };
// what the fund holds on the day, and whether each item can move (a share with trades after the day cannot)
function tfxItems(p, d) { const out = [];
  (p.lines || []).forEach((l, li) => { if (!l.symbol || (l.closed && l.closed.date <= d)) return; const q = DX.lineQtyAt(l, d); if (!(q > 1e-9)) return;
    const later = (l.fills || []).some(f => f.date > d) || (l.sales || []).some(s => s.date > d) || (l.closed && l.closed.date > d), px = tfxPx(l.symbol, d), fx = tfxShFx(l.symbol, d);
    out.push({ k: 'l:' + li, kind: 'share', li, sym: l.symbol, q, px, ccy: tfxUsd(l.symbol) ? 'USD' : 'TRY', u: px ? px * fx : 0, v: px ? q * px * fx : 0, frac: /^(US_EQ|TEFAS)$/.test(l.cls || '') || q % 1 !== 0, no: later ? DL('there are trades after this date', 'bu tarihten sonra işlemi var') : !px ? DL('no price for this date', 'bu tarih için fiyat yok') : '' }); });
  if (dlHasSleeve(p)) { const sl = DX.replay(p.tx || [], d, dlFx, dlSettleAt, dlFxSell);
    for (const c of ['TRY', 'USD']) if (sl.cash[c] > 0.005) out.push({ k: 'c:' + c, kind: 'cash', ccy: c, q: sl.cash[c], v: c === 'USD' ? sl.cash[c] * tfxCashFx(d) : sl.cash[c], no: '' });
    for (const o of sl.open) { const it = DX.depositInterest(o, d), mat = o.maturity && o.maturity <= d; out.push({ k: 'd:' + o.id, kind: 'dep', dep: o, it, ccy: o.ccy, q: o.principal, v: (o.principal + it.net) * (o.ccy === 'USD' ? tfxCashFx(d) : 1), no: mat ? DL('matured on or before this date', 'bu tarihte veya önce vadesi doldu') : '' }); } }
  return out; }
const tfxFunds = () => (state.packages || []).filter(q => q.status !== 'closed' && q.id !== TFX.pid);
const tfxN = (v, frac) => fmtN(v, frac ? 4 : v % 1 ? 2 : 0);
function tfxHTML() { const p = state.packages.find(q => q.id === TFX.pid); if (!p) return ''; const d = TFX.d, I = tfxItems(p, d), F = tfxFunds();
  let tot = 0; for (const it of I) { const s = TFX.sel[it.k]; if (s && s.on && !it.no) tot += it.kind === 'dep' ? it.v : it.v * Math.min(1, (s.q != null ? s.q : it.q) / it.q); }
  const row = it => { const s = TFX.sel[it.k] || {}, on = !!s.on && !it.no, q = s.q != null ? s.q : it.q;
    const name = it.kind === 'share' ? `<b>${esc(it.sym)}</b> <small>${tfxN(it.q, it.frac)} ${it.frac ? DL('units', 'adet') : DL('lots', 'lot')} · ${it.px ? fmtN(it.px, it.px < 10 ? 4 : 2) + (it.ccy === 'USD' ? ' $' : ' TL') : '—'}</small>`
      : it.kind === 'cash' ? `<b>${it.ccy === 'USD' ? DL('Dollar cash', 'Dolar nakit') : DL('TL cash', 'TL nakit')}</b> <small>${fmtN(it.q, 2)} ${it.ccy === 'USD' ? 'USD' : 'TL'}</small>`
      : `<b>${DL('Deposit', 'Mevduat')}</b> <small>${fmtN(it.dep.principal, 2)} ${it.ccy === 'USD' ? 'USD' : 'TL'} · %${fmtN(it.dep.rate, 2)}${it.dep.maturity ? ' · ' + DL('maturity', 'vade') + ' ' + dlDate(it.dep.maturity) : ' · ' + DL('demand', 'vadesiz')} · ${DL('accrued', 'birikmiş faiz')} ${fmtN(it.it.net, 2)}</small>`;
    const amt = it.kind === 'dep' ? `<span class="tfx-whole">${DL('whole', 'tamamı')}</span>` : `<input data-tfx-q="${esc(it.k)}" inputmode="decimal" value="${tfxN(q, it.kind === 'share' ? it.frac : true)}" ${on ? '' : 'disabled'} aria-label="${DL('amount', 'miktar')}"><button class="quiet" data-tfx-all="${esc(it.k)}" ${on ? '' : 'disabled'}>${DL('All', 'Tümü')}</button>`;
    return `<tr class="${it.no ? 'tfx-no' : ''}"><td><input type="checkbox" data-tfx-on="${esc(it.k)}" ${on ? 'checked' : ''} ${it.no ? 'disabled' : ''} aria-label="${DL('transfer', 'devret')}"></td><td class="l">${name}${it.no ? `<small class="down tfx-why">${esc(it.no)}</small>` : ''}</td><td class="num tfx-amt">${amt}</td><td class="num">${ogTL(it.v)}</td></tr>`; };
  const newF = TFX.to === 'new', to = F.find(q => q.id === TFX.to), d0 = tfxStart(p), toBad = to && tfxStart(to) > d ? DL(`${to.name} starts after this date.`, `${to.name} bu tarihten sonra başlıyor.`) : '';
  return `<div class="modal tfx" role="dialog" aria-label="${DL('Transfer to another fund', 'Başka fona devret')}" style="width:min(760px,100%)"><h2>${DL('Transfer to another fund', 'Başka fona devret')} <small class="ogb-mut">${esc(p.name.replace(/ \(.*\)$/, ''))}</small></h2>
    <p class="hint">${DL('Shares, cash and deposits move at that day’s market value: this fund keeps what it earned up to the day, the other fund starts from that value. Nothing is sold at the broker; no cost is charged.', 'Hisse, nakit ve mevduat o günün piyasa değeriyle geçer: bu fon o güne kadar kazandığını korur, diğer fon bu değerden başlar. Aracı kurumda satış yapılmaz; masraf yazılmaz.')}</p>
    <div class="form tfx-f"><label for="tfx-to">${DL('To', 'Hedef fon')}</label><select id="tfx-to"><option value="">${DL('— choose —', '— seçin —')}</option>${F.map(q => `<option value="${esc(q.id)}" ${TFX.to === q.id ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}<option value="new" ${newF ? 'selected' : ''}>${DL('+ A new fund…', '+ Yeni fon…')}</option></select>
      ${newF ? `<label for="tfx-name">${DL('New fund’s name', 'Yeni fonun adı')}</label><input id="tfx-name" value="${esc(TFX.name)}" placeholder="${esc(DL('optional', 'isteğe bağlı'))}">` : ''}
      <label for="tfx-d">${DL('Date', 'Tarih')}</label><input id="tfx-d" type="date" value="${d}" max="${today()}" min="${d0 || ''}"></div>
    ${toBad ? `<p class="down">${esc(toBad)}</p>` : ''}
    <div class="tbl-wrap"><table class="tfx-t"><thead><tr><th></th><th class="l">${DL('Item', 'Kalem')}</th><th class="num">${DL('Amount to move', 'Devredilecek miktar')}</th><th class="num">${DL('Value', 'Değer')}</th></tr></thead><tbody>${I.length ? I.map(row).join('') : `<tr><td colspan="4" class="hint">${DL('The fund holds nothing on this date.', 'Fonda bu tarihte bir şey yok.')}</td></tr>`}</tbody></table></div>
    <p class="tfx-sum">${tot > 0 ? DL(`Moves <b>${ogTL(tot)}</b> on ${dlDate(d)} from this fund to ${newF ? 'a new fund' : to ? esc(to.name) : '…'}.`, `${dlDate(d)} tarihinde bu fondan ${newF ? 'yeni bir fona' : to ? esc(to.name) + ' fonuna' : '…'} <b>${ogTL(tot)}</b> geçer.`) : DL('Tick what should move.', 'Devredilecekleri işaretleyin.')}</p>
    ${TFX.err ? `<p class="down">${esc(TFX.err)}</p>` : ''}
    <div class="row-inline" style="justify-content:flex-end;gap:8px;margin-top:10px"><button onclick="closeModal()">${DL('Cancel', 'Vazgeç')}</button><button class="primary" id="tfx-ok" ${tot > 0 && (newF || to) && !toBad ? '' : 'disabled'}>${DL('Transfer', 'Devret')}</button></div></div>`; }
function tfxDraw() { const m = $('modal'); if (!m || m.hidden || !m.querySelector('.modal.tfx')) return; const a = document.activeElement, k = a && a.dataset && a.dataset.tfxQ; m.innerHTML = tfxHTML(); if (k) { const el = m.querySelector(`[data-tfx-q="${k}"]`); if (el) { el.focus(); try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) { } } } }
function tfxOpen(pid) { const p = state.packages.find(q => q.id === pid); if (!p || p.status === 'closed') return; Object.assign(TFX, { pid, to: '', name: '', d: today(), sel: {}, err: '' }); $('modal').hidden = false; $('modal').innerHTML = tfxHTML(); }
function tfxNewFund(name, d) { const n = typeof impNextN === 'function' ? impNextN() : state.packages.length + 1, m = ctx().M, nm = (name || '').trim();
  const base = typeof impFundName === 'function' ? impFundName(n, d) : `GNC Inv. Fund – ${E.roman(n)} (${dlDate(d)})`;
  const p = { id: 'p' + Date.now().toString(36), n, name: nm ? `${nm} (${dlDate(d)})` : base, date: d, total: 0, lines: [], tranches: [], trWeeks: 2, holdDays: 182, holdLabel: (holdOptions()[6] || [])[1], ordered: true, orderedAt: d, reason: DL('Created by a transfer', 'Devirle oluşturuldu'),
    xu100At: (typeof impCloseAt === 'function' && impCloseAt('XU100', d)) || m.xu100 || null, usdtryAt: dlFx(d), benchmark: dlBench(), depRate: state.S.depRate, mmRate: state.S.tlRate, status: 'open', tx: [], dlx: 2 };
  try { p.fundId = fundIdOf(p); } catch (e) { } return p; }
// apply: both funds change together; if either ledger does not add up, neither changes
function tfxApply() { const A = state.packages.find(q => q.id === TFX.pid); if (!A) return; const d = TFX.d, I = tfxItems(A, d).filter(it => TFX.sel[it.k] && TFX.sel[it.k].on && !it.no); if (!I.length) return;
  const isNew = TFX.to === 'new', B = isNew ? tfxNewFund(TFX.name, d) : state.packages.find(q => q.id === TFX.to); if (!B) return;
  const sA = dlSnap(A), sB = isNew ? null : dlSnap(B), id = DX.newId('tfx'), why = DL(`transfer to ${B.name}`, `${B.name} fonuna devir`), whyB = DL(`transfer from ${A.name}`, `${A.name} fonundan devir`), parts = [];
  A.tx = A.tx || []; B.tx = B.tx || [];
  try { for (const it of I) { const s = TFX.sel[it.k];
      if (it.kind === 'share') { let q = Math.min(it.q, s.q != null ? s.q : it.q); if (q >= it.q - 5e-5) q = it.q; if (!(q > 0)) continue;
        const V = DX.r2(q * it.u), la = A.lines[it.li], c = dlApplySale(A, it.li, q, it.px, d, 0, why), sc = A.tx[A.tx.length - 1];
        if (sc && sc.type === 'sale-cash') { sc.amount = V; sc.xfer = id; } if (la.closed && la.closed.date === d) la.closed.value = V; else if ((la.sales || []).length) la.sales[la.sales.length - 1].value = V; void c;
        A.tx.push({ id: DX.newId('tx'), date: d, type: 'out', ccy: 'TRY', amount: V, note: why, xfer: id, symbol: it.sym });
        const r = dlApplyBuy(B, it.sym, q, it.px, d, 0, 0, whyB);   // a purchase with new money: the line's amount is the money in
        const l = B.lines.find(z => z.symbol === it.sym && !z.closed); if (l) { const f = l.fills.filter(z => z.date === d).pop(); if (f) { l.amount = DX.r2((+l.amount || 0) - (+f.amount || 0) + V); f.amount = V; f.xfer = id; f.src = 'transfer'; lineRecompute(l); } } void r;
        parts.push(`${tfxN(q, it.frac)} ${it.sym}`); }
      else if (it.kind === 'cash') { const q = Math.min(it.q, s.q != null ? s.q : it.q); if (!(q > 0.005)) continue; const fx = it.ccy === 'USD' ? tfxCashFx(d) : undefined;
        A.tx.push({ id: DX.newId('tx'), date: d, type: 'out', ccy: it.ccy, amount: DX.r2(q), fx, note: why, xfer: id }); B.tx.push({ id: DX.newId('tx'), date: d, type: 'in', ccy: it.ccy, amount: DX.r2(q), fx, note: whyB, xfer: id });
        parts.push(`${fmtN(q, 2)} ${it.ccy === 'USD' ? 'USD' : 'TL'}`); }
      else if (it.kind === 'dep') { const o = it.dep, fx = it.ccy === 'USD' ? tfxCashFx(d) : undefined, moved = DX.r2(o.principal + it.it.net);
        A.tx.push({ id: DX.newId('tx'), date: d, type: 'dep-close', ccy: o.ccy, amount: o.principal, depId: o.id, interest: it.it.gross, note: why, xfer: id });
        A.tx.push({ id: DX.newId('tx'), date: d, type: 'out', ccy: o.ccy, amount: moved, fx, note: why, xfer: id });
        B.tx.push({ id: DX.newId('tx'), date: d, type: 'in', ccy: o.ccy, amount: moved, fx, note: whyB, xfer: id });
        B.tx.push({ id: DX.newId('tx'), date: d, type: 'dep-open', ccy: o.ccy, amount: o.principal, depId: DX.newId('dep'), rate: o.rate, maturity: o.maturity || null, stopaj: o.stopaj || 0, note: whyB, xfer: id });
        parts.push(`${DL('deposit', 'mevduat')} ${fmtN(o.principal, 2)} ${o.ccy === 'USD' ? 'USD' : 'TL'}`); } }
    for (const p of [A, B]) { dlNormalize(p); if (!dlHasSleeve(p)) p.total = DX.r2(dlLinesTotal(p)); }
    const wa = DX.replay(A.tx, today(), dlFx, dlSettleAt).warn, wb = DX.replay(B.tx, today(), dlFx, dlSettleAt).warn; if (wa.length || wb.length) throw new Error((wa[0] || wb[0]));
  } catch (e) { for (const k of Object.keys(A)) delete A[k]; Object.assign(A, sA); if (sB) { for (const k of Object.keys(B)) delete B[k]; Object.assign(B, sB); } TFX.err = DL('Not transferred: ', 'Devredilmedi: ') + (e.message || e); tfxDraw(); return; }
  const label = DL(`Transfer to ${B.name}: ${parts.join(', ')}`, `${B.name} fonuna devir: ${parts.join(', ')}`);
  A.changes = (A.changes || []).concat([{ at: new Date().toISOString(), label: label + DL(' (undo it in the other fund too)', ' (diğer fonda da geri alın)'), snap: sA }]).slice(-30);
  if (sB) B.changes = (B.changes || []).concat([{ at: new Date().toISOString(), label: DL(`Transfer from ${A.name}: ${parts.join(', ')} (undo it in the other fund too)`, `${A.name} fonundan devir: ${parts.join(', ')} (diğer fonda da geri alın)`), snap: sB }]).slice(-30);
  if (isNew) state.packages.push(B);
  try { dlAfterLines(A); } catch (e) { }
  journal(`${A.name} → ${B.name}: ${DL('transfer', 'devir')} ${dlDate(d)} — ${parts.join(', ')}.`, { kind: 'order', pkg: A.id });
  saveUser('packages'); closeModal(); renderAll(); try { reopenSheet(); } catch (e) { }
  toast(isNew ? DL(`Transferred; the new fund ${B.name} is open.`, `Devredildi; yeni fon açıldı: ${B.name}.`) : DL('Transferred', 'Devredildi')); return { A, B }; }
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; const o = t.closest('[data-tfx-open]'); if (o) { e.stopPropagation(); tfxOpen(o.dataset.tfxOpen || (state.sheet && state.sheet.id)); return; }
  if (!t.closest('.modal.tfx')) return; const al = t.closest('[data-tfx-all]'); if (al) { const it = tfxItems(state.packages.find(q => q.id === TFX.pid), TFX.d).find(z => z.k === al.dataset.tfxAll); if (it) { (TFX.sel[it.k] = TFX.sel[it.k] || {}).q = it.q; tfxDraw(); } return; }
  if (t.closest('#tfx-ok')) { e.stopPropagation(); tfxApply(); } }, true);
document.addEventListener('change', e => { const t = e.target; if (!t.closest || !t.closest('.modal.tfx')) return; TFX.err = '';
  if (t.id === 'tfx-to') { TFX.to = t.value; setTimeout(tfxDraw, 0); } else if (t.id === 'tfx-name') TFX.name = t.value; else if (t.id === 'tfx-d') { if (/^\d{4}-\d{2}-\d{2}$/.test(t.value) && t.value <= today()) { TFX.d = t.value; TFX.sel = {}; } setTimeout(tfxDraw, 0); }
  else if (t.dataset.tfxOn) { const s = TFX.sel[t.dataset.tfxOn] = TFX.sel[t.dataset.tfxOn] || {}; s.on = t.checked; setTimeout(tfxDraw, 0); }
  else if (t.dataset.tfxQ) { const v = typeof dlNum === 'function' ? dlNum(t.value) : parseFloat(String(t.value).replace(',', '.')); if (v != null && isFinite(v) && v >= 0) { const it = tfxItems(state.packages.find(q => q.id === TFX.pid), TFX.d).find(z => z.k === t.dataset.tfxQ); (TFX.sel[t.dataset.tfxQ] = TFX.sel[t.dataset.tfxQ] || {}).q = it ? Math.min(v, it.q) : v; } setTimeout(tfxDraw, 0); } });
document.addEventListener('input', e => { const t = e.target; if (t && t.id === 'tfx-name' && t.closest('.modal.tfx')) TFX.name = t.value; });
// Movements: a transfer reads as a transfer, not as a sale and money taken out
function tfxTag(p, r) { const L = p.lines || [];
  if (r.id) { const t = (p.tx || []).find(z => z.id === r.id); return t && t.xfer ? { t, note: t.note || '' } : null; }
  if (!r.ref || r.ref.li == null) return null; const l = L[r.ref.li]; if (!l) return null;
  if (r.ref.t === 'fill') { const f = (l.fills || [])[r.ref.i]; return f && f.xfer ? { f, note: l.why || '' } : null; }
  const s = r.ref.t === 'close' ? l.closed : (l.sales || [])[r.ref.i]; if (!s || !s.toCash) return null; const t = (p.tx || []).find(z => z.id === s.toCash); return t && t.xfer ? { t, note: s.why || '' } : null; }
{ const _r = clRows; clRows = function (p) { const R = _r.apply(this, arguments); return R.filter(r => { const g = tfxTag(p, r); if (g) r.tfx = g; return !(g && r.kind === 'out' && g.t && g.t.symbol); }); }; }
{ const _s = clSentence; clSentence = function (p, r) { const g = r.tfx; if (!g) return _s.apply(this, arguments); const sym = (r.text || '').split(' ').pop(), q = r.qty ? fmtN(r.qty, r.qty % 1 ? 4 : 0) : '', who = esc(g.note);
    if (r.kind === 'sell') return DL(`${sym} transferred: ${q} units at that day’s value ${ogTL(r.amountTRY)} · ${who}`, `${sym} devredildi: ${q} adet, o günkü değeri ${ogTL(r.amountTRY)} · ${who}`);
    if (r.kind === 'buy') return DL(`${sym} came by transfer: ${q} units at that day’s value ${ogTL(r.amountTRY)}${who ? ' · ' + who : ''}`, `${sym} devirle geldi: ${q} adet, o günkü değeri ${ogTL(r.amountTRY)}${who ? ' · ' + who : ''}`);
    const m = `${fmtN(r.amount, 2)} ${clCcy(r.ccy)}`;
    if (r.kind === 'out') return DL(`Transferred out: ${m}`, `Devredildi: ${m}`);
    if (r.kind === 'in') return DL(`Came by transfer: ${m}`, `Devirle geldi: ${m}`);
    if (r.kind === 'dep-close') return DL(`Deposit closed for the transfer, with the interest accrued so far: ${m}`, `Mevduat devir için kapatıldı, o güne kadarki faiziyle: ${m}`);
    if (r.kind === 'dep-open') return DL(`Deposit carried over by the transfer (same rate and maturity): ${m}`, `Mevduat devirle aynı faiz ve vadeyle açıldı: ${m}`);
    return _s.apply(this, arguments); }; }
try { CL_KIND.tfx = ['⇄', '']; } catch (e) { }
// the button: beside the other fund actions, and in the "Right now" line
function tfxBar() { const bar = $('dlx-ttbar'); if (!bar || bar.querySelector('[data-tfx-open]') || !state.sheet || state.sheet.type !== 'pkg') return; const p = state.packages.find(q => q.id === state.sheet.id); if (!p || p.status === 'closed') return;
  const u = bar.querySelector('[data-dlx-undo]'), h = `<button data-tfx-open="${esc(p.id)}" title="${esc(DL('Move shares, cash or a deposit to another fund, new or existing', 'Hisse, nakit veya mevduatı yeni ya da mevcut başka bir fona taşı'))}">⇄ ${DL('Transfer to another fund', 'Başka fona devret')}</button>`;
  if (u) u.insertAdjacentHTML('beforebegin', h); else bar.insertAdjacentHTML('beforeend', h);}
// at the top of the fund page, on every tab (the user could not find it lower down, 2026-12-14)
function tfxTop() { const sh = $('sheet'), grid = sh && sh.querySelector('.grid'); if (!grid || !state.sheet || state.sheet.type !== 'pkg') return; const p = state.packages.find(q => q.id === state.sheet.id); const old = $('tfx-top');
  if (!p || p.status === 'closed') { if (old) old.remove(); return; } const qb = $('xf-qbar'); if (qb) { if (old) old.remove(); if (!qb.querySelector('[data-tfx-open]')) { const ss = qb.querySelector('[data-hr-open]'); (ss || qb).insertAdjacentHTML(ss ? 'beforebegin' : 'beforeend', `<button data-tfx-open="${esc(p.id)}" title="${esc(DL('Move shares, cash or a deposit to another fund, new or existing', 'Hisse, nakit veya mevduatı yeni ya da mevcut başka bir fona taşı'))}">⇄ ${DL('To another fund', 'Başka fona devret')}</button>`); } return; }
  if (old && old.dataset.pid === p.id && old.nextElementSibling) return; if (old) old.remove();
  const at = $('og-now') && $('og-now').parentElement === grid.parentElement ? $('og-now') : grid;
  at.insertAdjacentHTML('beforebegin', `<div id="tfx-top" class="tfx-top" data-pid="${esc(p.id)}"><button class="primary" data-tfx-open="${esc(p.id)}">⇄ ${DL('Transfer to another fund', 'Başka fona devret')}</button><small>${DL('shares, cash or a deposit, to a new or an existing fund', 'hisse, nakit veya mevduatı yeni ya da mevcut bir fona')}</small></div>`); }
function tfxBar2() { const fe = $('fe-open'); if (!fe || fe.querySelector('[data-tfx-open]') || !state.sheet || state.sheet.type !== 'pkg') return; const b = fe.querySelector('[data-fe-open]'); if (!b) return;
  b.insertAdjacentHTML('afterend', ` <button data-tfx-open="${esc(state.sheet.id)}">⇄ ${DL('Transfer to another fund', 'Başka fona devret')}</button>`); }
{ const _rs = renderSheet; renderSheet = function () { const r = _rs.apply(this, arguments); setTimeout(() => { tfxBar(); tfxBar2(); tfxTop(); }, 0); return r; }; }
{ const _af = dlApplyFtabs; dlApplyFtabs = function () { const r = _af.apply(this, arguments); setTimeout(() => { tfxBar(); tfxBar2(); tfxTop(); }, 80); return r; }; }
document.head.insertAdjacentHTML('beforeend', `<style id="tfx-css">
.tfx-top{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:0 0 10px}.tfx-top small{opacity:.75;font-size:12px}.tfx-f{display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:center;margin:8px 0 10px}.tfx-f select,.tfx-f input{max-width:360px}
.tfx-t{width:100%;border-collapse:collapse;font-size:13px}.tfx-t th,.tfx-t td{padding:6px;border-bottom:1px solid var(--rule)}.tfx-t th{color:var(--muted);font-weight:500;font-size:11.5px}.tfx-t .l{text-align:left}.tfx-t small{opacity:.8}
.tfx-amt{white-space:nowrap}.tfx-amt input{width:96px;text-align:right}.tfx-amt button{margin-left:4px;padding:3px 8px!important;font-size:12px}.tfx-no{opacity:.6}.tfx-why{display:block}.tfx-sum{margin:10px 0 0;font-size:13.5px}.tfx-whole{font-size:12px;opacity:.8}
@media (max-width:700px){.tfx-f{grid-template-columns:1fr}.tfx-t thead{display:none}.tfx-t tr{display:grid;grid-template-columns:28px 1fr auto;align-items:center;border-bottom:1px solid var(--rule)}.tfx-t td{border:0!important;padding:4px 3px}.tfx-t td:nth-child(4){grid-column:3;grid-row:1}.tfx-t td.tfx-amt{grid-column:2/4;grid-row:2;text-align:left}.tfx-amt input{width:110px}}
</style>`);
window.__gncXf = { open: tfxOpen, items: tfxItems, apply: tfxApply, st: () => TFX, norm: p => dlNormalize(p) };
