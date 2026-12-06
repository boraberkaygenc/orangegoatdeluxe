/* v3.5 · 430 Backup and restore: the one-file backup now also carries what lives outside the funds database — the Board's decision book and minutes,
   graded commands, entry-price notices, report templates (browser storage keys kr_*, ex_*, ogb_*, og_*) — and restores them on another device.
   A reminder appears when the last backup is more than 14 days old. */
const BK_RE = /^(kr_|ex_|ogb_|og_(?!xs$|sp$))/;
function bkLocal() { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (BK_RE.test(k)) o[k] = localStorage.getItem(k); } } catch (e) { } return o; }
function bkRestoreLocal(o) { let n = 0; if (!o || typeof o !== 'object') return 0; for (const [k, v] of Object.entries(o)) if (BK_RE.test(k) && typeof v === 'string') { try { localStorage.setItem(k, v); n++; } catch (e) { } } return n; }
if (typeof DLS !== 'undefined' && DLS && DLS.store) { const S = DLS.store, _ex = S.exportAll.bind(S), _im = S.importDocs.bind(S);
  S.exportAll = async function () { const b = await _ex(); b.local = bkLocal(); b.v = 2; try { localStorage.setItem('og_bk_at', new Date().toISOString()); } catch (e) { } return b; };
  S.importDocs = async function (obj, opt) { const n = await _im(obj, opt); try { bkRestoreLocal(obj && obj.local); } catch (e) { } return n; }; }
{ const la = liveAlerts; liveAlerts = function () { const out = la(); try { if (typeof DLS === 'undefined' || !DLS) return out; const at = localStorage.getItem('og_bk_at'), has = (state.packages || []).length > 0, days = at ? (Date.now() - Date.parse(at)) / 864e5 : 99;
    if (has && days > 14) out.push({ level: 'info', kind: 'backup', text: at ? DL(`Last backup ${Math.floor(days)} days ago: download one in Settings (one file, every fund and setting).`, `Son yedek ${Math.floor(days)} gün önce: Ayarlar’dan bir yedek indirin (tek dosya, bütün fonlar ve ayarlar).`) : DL('No backup yet: download one in Settings (one file, every fund and setting).', 'Henüz yedek yok: Ayarlar’dan bir yedek indirin (tek dosya, bütün fonlar ve ayarlar).') }); } catch (e) { } return out; }; }
window.__gncBk = { local: bkLocal, restore: bkRestoreLocal };
