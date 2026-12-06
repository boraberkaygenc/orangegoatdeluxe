/* v3.3 · 410–412 a serious, unnamed bank: no people, no portraits, no cities. Every desk is a unit with a line icon,
   a one-sentence finding and a Normal / Watch / Action tag. The daily note has at most three items. */
const OGU_IC = {
  bank: 'M3 10h18M5 10v8M12 10v8M19 10v8M3 20h18M12 3l9 5H3z', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', scale: 'M12 3v18M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', bars: 'M4 18V12M9 18V8M14 18v-5M19 18V5', swap: 'M4 8h13l-3-3M20 16H7l3 3',
  house: 'M4 20V10l8-5 8 5v10M10 20v-5h4v5', db: 'M12 4c5 0 8 1.5 8 3.5S17 11 12 11 4 9.5 4 7.5 7 4 12 4zM4 7.5v9c0 2 3 3.5 8 3.5s8-1.5 8-3.5v-9', doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',
  check: 'M4 12l5 5L20 6', link: 'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1', wrench: 'M15 4a4 4 0 00-4 5l-7 7 3 3 7-7a4 4 0 005-4l-2 2-3-1-1-3z',
  pct: 'M5 19L19 5M7 5a2 2 0 110 4 2 2 0 010-4zM17 15a2 2 0 110 4 2 2 0 010-4z', line: 'M3 17l5-5 4 3 8-8M15 7h5v5', layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  drop: 'M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z', gauge: 'M4 16a8 8 0 0116 0M12 16l4-5', fund: 'M4 6h16v12H4zM4 10h16M8 14h3', target: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z' };
const OGU = { md: ['doc', 'General management', 'Genel Müdürlük'], eco: ['globe', 'Macro and strategy', 'Makro ve Strateji'], cio: ['layers', 'Investment management', 'Yatırım Yönetimi'], tre: ['bank', 'Treasury', 'Hazine'], cro: ['shield', 'Risk', 'Risk'],
  gc: ['scale', 'Legal and regulation', 'Hukuk ve Mevzuat'], cmp: ['check', 'Compliance', 'Uyum'], tax: ['pct', 'Tax', 'Vergi'], rep: ['doc', 'Reporting', 'Raporlama'], lrn: ['target', 'Model validation', 'Model Doğrulama'],
  dh: ['db', 'Data health', 'Veri Sağlığı'], rec: ['link', 'Reconciliation', 'Mutabakat'], dev: ['wrench', 'Development', 'Geliştirme'],
  d1: ['bars', 'BIST equities', 'BIST Hisse'], d2: ['bars', 'US equities', 'ABD Hisse'], d3: ['fund', 'Funds (TEFAS)', 'Fonlar (TEFAS)'], d4: ['target', 'Options and futures (VİOP)', 'Opsiyon ve Vadeli (VİOP)'], d5: ['drop', 'Commodities', 'Emtia'],
  d6: ['swap', 'FX', 'Döviz'], d7: ['house', 'Deposits', 'Mevduat'], d8: ['clock', 'Fixed income', 'Sabit Getiri'], d9: ['line', 'Trading desk', 'İşlem Masası'],
  a1: ['line', 'Technical analysis', 'Teknik Analiz'], a2: ['doc', 'Fundamental analysis', 'Temel Analiz'], a3: ['gauge', 'Quantitative analysis', 'Kantitatif Analiz'], a4: ['globe', 'Macro analysis', 'Makro Analiz'],
  a5: ['bank', 'Banking sector', 'Banka Sektörü'], a6: ['layers', 'Industrials', 'Sanayi'], a7: ['drop', 'Energy', 'Enerji'], a8: ['gauge', 'Technology', 'Teknoloji'], a9: ['fund', 'Fund analysis', 'Fon Analizi'],
  fm: ['fund', 'Fund management', 'Fon Yönetimi'] };
const OGU_GROUPS = [['Management', 'Yönetim', ['eco', 'cio', 'tre', 'cro', 'gc', 'cmp', 'tax']], ['Desks', 'Masalar', ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9']], ['Analysis', 'Analiz', ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9']], ['Control', 'Kontrol', ['dh', 'rec', 'lrn', 'rep', 'dev']]];
const oguName = id => { const u = OGU[id] || OGU.fm; return DL(u[1], u[2]); };
const oguIcon = (id, s = 20) => `<svg class="ogu-ic" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${OGU_IC[(OGU[id] || OGU.fm)[0]]}"/></svg>`;
// people become units: names read as unit names, portraits as line icons
const OGU_AV = new Map(); for (const a of OGB_ACTORS) { OGU_AV.set(a.av, a.id); const id = a.id; try { Object.defineProperty(a, 'name', { get: () => oguName(id), configurable: true }); } catch (e) { } }
ogbAv = function (p, s = 40) { return oguIcon(OGU_AV.get(p) || 'fm', Math.round(s * 0.55)); };
{ const _fm = ogbFM; ogbFM = function (p) { const f = _fm.apply(this, arguments); OGU_AV.set(f.av, 'fm'); return { ...f, name: oguName('fm') }; }; }
const oguTag = lv => lv === 'bad' ? ['bad', DL('Action', 'Aksiyon')] : lv === 'warn' ? ['warn', DL('Watch', 'İzle')] : ['ok', DL('Normal', 'Normal')];
const oguRank = o => o.lv === 'bad' ? 0 : o.lv === 'warn' ? 1 : o.lv === 'info' ? 2 : 3;
const oguStrip = t => String(t || '').replace(/<[^>]+>/g, '');
// desks and sector analysts without their own notes count what you hold in their area
const OGU_AREA = { d1: x => x.cls === 'TR_EQ', d2: x => x.cls === 'US_EQ', d3: x => x.cls === 'TEFAS', a5: x => /financ|bank/i.test((x.e && x.e.sector) || x.sector || ''), a6: x => /industr|producer|process|manufact/i.test((x.e && x.e.sector) || x.sector || ''),
  a7: x => /energy|utilit|oil|gas/i.test((x.e && x.e.sector) || x.sector || ''), a8: x => /tech|electronic|software/i.test((x.e && x.e.sector) || x.sector || ''), a9: x => x.cls === 'TEFAS' || x.cls === 'TR_ETF' };
function oguArea(id) { const f = OGU_AREA[id]; if (!f) return []; let H = {}; try { H = exHeldMap(); } catch (e) { } const syms = Object.keys(H).filter(s => state.map[s] && f(state.map[s])); if (!syms.length) return [{ lv: 'ok', t: DL('No position in this area.', 'Bu alanda pozisyon yok.') }];
  const acts = syms.map(s => { try { return [s, exDecide(state.map[s])]; } catch (e) { return [s, null]; } }), out = acts.filter(([, d]) => d && (d.act === 'sell' || d.act === 'trim'));
  return out.length ? [{ lv: 'warn', t: DL(`${syms.length} position(s); ${out.map(([s]) => s).join(', ')} should be cut back.`, `${syms.length} pozisyon; ${out.map(([s]) => s).join(', ')} azaltılmalı.`) }] : [{ lv: 'ok', t: DL(`${syms.length} position(s); none needs a change.`, `${syms.length} pozisyon; değişiklik gerektiren yok.`) }]; }
function oguNotes(id) { let n = []; try { n = ogbNotes(id) || []; } catch (e) { } if (!n.length) n = oguArea(id); if (!n.length) n = [{ lv: 'ok', t: DL('Nothing to report.', 'Bildirecek bir şey yok.') }]; return n.slice().sort((a, b) => oguRank(a) - oguRank(b)); }
function oguRow(id, extra) { const n = oguNotes(id), lv = ogbLv(n), [c, l] = oguTag(lv), f = oguStrip(n[0].t);
  return `<button class="ogu-u" data-ogb-actor="${esc(extra || id)}">${oguIcon(id)}<span><b>${esc(oguName(id))}</b><small>${esc(f.length > 140 ? f.slice(0, 137) + '…' : f)}</small></span><i class="ogu-st ${c}">${l}</i></button>`; }
ogbOrgHTML = function () { const fms = ogbOpen();
  const g = OGU_GROUPS.map(([en, tr, ids]) => `<div class="ogu-g">${DL(en, tr)}</div>${ids.map(id => oguRow(id)).join('')}${en === 'Desks' ? fms.map(p => `<button class="ogu-u" data-open-fund="${esc(p.id)}">${oguIcon('fm')}<span><b>${esc(oguName('fm'))} · ${esc(p.name.replace(/ \(.*\)$/, ''))}</b><small>${esc((() => { try { const h = exFundHealth(p); return h ? DL(`Health ${h.score}/100.`, `Sağlık ${h.score}/100.`) : DL('Open the fund for today\'s note.', 'Bugünkü not için fonu açın.'); } catch (e) { return ''; } })())}</small></span><i class="ogu-st ok">${DL('Open', 'Aç')}</i></button>`).join('') : ''}`).join('');
  return `<div class="panel wide ex-p ogu-org" id="ogb-org"><h2>${DL('Bank · Units', 'Banka · Birimler')} <span class="sub">${DL('each unit reports one finding; Watch and Action need you', 'her birim tek bulgu bildirir; İzle ve Aksiyon sizi bekler')}</span></h2><div class="body ogu-list">${g}</div></div>`; };
// 411: the daily note — at most three items, most urgent first, no names
function oguDaily() { const items = [], fs = ogbOpen(); let tot = 0, any = false; for (const p of fs) { try { const d = ogbDay(p); tot += d.tot; any = any || d.rows.length > 0; } catch (e) { } }
  if (any) items.push({ id: 'cio', lv: 'info', t: DL(`Your funds made <b class="${ogbCls(tot)}">${ogbTL(tot)}</b> in the last session.`, `Fonlarınız son seansta <b class="${ogbCls(tot)}">${ogbTL(tot)}</b> yaptı.`) });
  const all = []; for (const [, , ids] of OGU_GROUPS) for (const id of ids) for (const o of oguNotes(id)) if (o.lv === 'bad' || o.lv === 'warn') all.push({ id, lv: o.lv, t: `<b>${esc(oguName(id))}:</b> ${o.t}` });
  all.sort((a, b) => oguRank(a) - oguRank(b)); for (const o of all) { if (items.length >= 3) break; if (!items.some(z => z.id === o.id)) items.push(o); }
  if (!items.length) items.push({ id: 'eco', lv: 'ok', t: fs.length ? DL('No unit reports anything that needs you today.', 'Bugün sizi bekleyen bir birim bildirimi yok.') : DL('Open a fund; the units start reporting on it at once.', 'Bir fon açın; birimler hemen raporlamaya başlar.') });
  return items.slice(0, 3); }
ogbMDHTML = function () { const L = oguDaily();
  return `<div class="panel ex-p ogu-md" id="ogb-md"><h2>${DL('Daily note', 'Günlük not')} <span class="sub">${DL('General management', 'Genel Müdürlük')} · ${dlDate(today())}</span></h2><div class="body"><ol class="ogu-ol">${L.map(o => `<li class="${o.lv}" data-ogb-actor="${esc(o.id)}">${o.t}</li>`).join('')}</ol></div></div>`; };
ogbActorModal = function (id) { if (id.startsWith('fm:')) { const p = state.packages.find(q => 'fm:' + q.id === id); if (p) try { openSheet({ type: 'pkg', id: p.id }); } catch (e) { } return; }
  const a = ogbA(id); if (!a) return; const n = oguNotes(id);
  $('modal').hidden = false; $('modal').innerHTML = `<div class="modal ogu-modal" role="dialog" style="width:min(540px,100%)"><div class="ogu-mh">${oguIcon(id, 26)}<div><b>${esc(oguName(id))}</b><small>${DL('Unit', 'Birim')}</small></div></div><p class="ogb-duty">${esc(DL(a.duty[0], a.duty[1]))}</p>
    <ul class="ogb-notes">${n.map(o => { const [c, l] = oguTag(o.lv); return `<li class="${o.lv}"><i class="ogu-st ${c}">${l}</i> ${o.t}</li>`; }).join('')}</ul>
    ${id === 'dev' ? `<div class="ex-btns"><button class="primary" data-ogb-prompt>${DL('Give me the fix prompt', 'Düzeltme prompt\'unu ver')}</button><button class="quiet" data-ogb-clear>${DL('Clear the error list', 'Hata listesini temizle')}</button></div><textarea id="ogb-ptext" hidden readonly style="width:100%;height:180px;margin-top:8px;font:12px var(--xs-mono)"></textarea>` : ''}
    ${id === 'rec' ? `<div class="ex-btns"><button class="primary" data-m="bank">${DL('Import a statement', 'Ekstre yükle')}</button></div>` : ''}${id === 'rep' ? `<div class="ex-btns"><button class="primary" data-ogb-reports>${DL('Open reports', 'Raporları aç')}</button></div>` : ''}${id === 'cmp' && !rpGet() ? `<div class="ex-btns"><button class="primary" data-m="risk">${DL('Set my profile', 'Profilimi belirle')}</button></div>` : ''}${id === 'a1' ? `<div class="ex-btns"><button class="primary" data-ta-open>${DL('Open the Technical Analysis unit', 'Teknik Analiz birimini aç')}</button></div>` : ''}
    <div class="row-inline" style="justify-content:flex-end;margin-top:12px"><button onclick="closeModal()">${DL('Close', 'Kapat')}</button></div></div>`; };
document.addEventListener('click', e => { const f = e.target.closest && e.target.closest('.ogu-u[data-open-fund]'); if (!f) return; e.stopPropagation(); try { openSheet({ type: 'pkg', id: f.dataset.openFund }); } catch (er) { } }, true);
document.head.insertAdjacentHTML('beforeend', `<style id="ogu-css">
.ogu-list{padding:0!important}.ogu-g{padding:7px 14px;background:var(--panel2);font-size:10.5px;color:var(--muted);letter-spacing:1.3px;text-transform:uppercase;border-bottom:1px solid var(--rule)}
.ogu-u{display:grid;grid-template-columns:26px 1fr auto;gap:10px;align-items:start;width:100%;text-align:left;padding:9px 14px!important;border:0!important;border-bottom:1px solid var(--rule)!important;border-radius:0!important;background:none!important;color:var(--fg)}
.ogu-u:hover{background:var(--sel)!important}.ogu-u b{display:block;font-size:13px;font-weight:600}.ogu-u small{display:block;color:var(--fg2);font-size:12.5px;margin-top:2px;line-height:1.4}
.ogu-ic{fill:none;stroke:var(--accent);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;margin-top:2px;flex:none}
.ogu-st{font-style:normal;font-size:10px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;padding:2px 7px;border:1px solid;border-radius:1px;white-space:nowrap}
.ogu-st.ok{color:var(--up);border-color:color-mix(in srgb,var(--up) 45%,transparent)}.ogu-st.warn{color:var(--warn);border-color:color-mix(in srgb,var(--warn) 45%,transparent)}.ogu-st.bad{color:var(--down);border-color:color-mix(in srgb,var(--down) 45%,transparent)}
.ogu-ol{margin:0;padding-left:20px}.ogu-ol li{margin:5px 0;font-size:13.5px;line-height:1.5;cursor:pointer}.ogu-ol li.bad::marker{color:var(--down)}.ogu-ol li.warn::marker{color:var(--warn)}
.ogu-mh{display:flex;gap:12px;align-items:center;margin-bottom:6px}.ogu-mh b{display:block;font-size:16px}.ogu-mh small{color:var(--muted);font-size:11px;letter-spacing:1px;text-transform:uppercase}
.ogb-who .ogu-ic{width:16px;height:16px;vertical-align:-3px;margin-right:4px}.ogb-hd .ogu-ic{width:24px;height:24px}
</style>`);
