/* orangegoat Deluxe — GitHub Pages mode (written into the published site as static-mode.js; the local app ships a no-op file).
   Market data: data/view.json, produced by the GitHub Actions job (same content the local server's /api/view gives).
   Your own data (funds, ledger, journal, settings…): this browser only (IndexedDB), with backup and restore. */
(() => {
  const BASE = new URL('./', location.href).href, VIEW = BASE + 'data/view.json';
  const S = {}, mine = new Set(); let gen = null, info = {}; const subs = new Set();
  const clone = v => v == null ? v : JSON.parse(JSON.stringify(v)), isInst = k => k.startsWith('instruments/');
  const fire = keys => setTimeout(() => subs.forEach(f => { if (keys && f.key && !keys.some(key => f.key === key || (f.coll && key.startsWith(f.key + '/') && key.split('/').length === f.key.split('/').length + 1))) return; try { f(); } catch (e) { console.error(e); } }), 0);

  /* ---- IndexedDB key/value store for the documents you write ---- */
  const IDB = 'orangegoat-deluxe', STORE = 'docs'; let dbp = null;
  const idb = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open(IDB, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(STORE, mode), s = t.objectStore(STORE); let out; Promise.resolve(fn(s)).then(v => { out = v; }); t.oncomplete = () => res(out); t.onerror = () => rej(t.error); }); };
  const idbAll = () => tx('readonly', s => new Promise(r => { const out = {}; const c = s.openCursor(); c.onsuccess = () => { const cur = c.result; if (!cur) return r(out); out[cur.key] = cur.value; cur.continue(); }; }));
  const idbPut = (k, v) => tx('readwrite', s => { s.put(v, k); });
  const idbDel = k => tx('readwrite', s => { s.delete(k); });
  const idbClear = () => tx('readwrite', s => { s.clear(); });
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) { }

  /* ---- market data from the published file ---- */
  // the last copy the service worker kept (same key it uses): the page opens with it at once, the network copy follows
  const cachedJSON = async path => { try { if (!('caches' in window)) return null; const r = await caches.match(new URL(path, BASE).origin + new URL(path, BASE).pathname, { ignoreSearch: true }); return r ? await r.json() : null; } catch (e) { return null; } };
  function apply(j, first) {
      if (!first && j.generatedAt === gen) return; gen = j.generatedAt; info = { generatedAt: j.generatedAt, nextRun: j.nextRun || null, mode: j.mode || null, notes: j.notes || [] };
      const changed = [];
      for (const k of Object.keys(S)) if (!mine.has(k) && !(k in (j.docs || {})) && !isInst(k)) { delete S[k]; changed.push(k); }
      for (const [k, v] of Object.entries(j.docs || {})) { if (mine.has(k)) continue; S[k] = v; changed.push(k); }
      for (const k of Object.keys(S)) if (isInst(k)) delete S[k];
      for (const [sym, x] of Object.entries(j.inst || {})) S['instruments/' + sym.replace('/', '_')] = x; changed.push('instruments/x');
      if (!first) fire(changed);
  }
  async function pull(first) {
    try {
      // the small stamp first: when the published data has not changed since the copy in hand, nothing more is downloaded
      if (!first && gen) { const st = await fetch(BASE + 'data/stamp.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null); if (st && st.generatedAt === gen) { window.__GNC_OFFLINE = false; return; } }
      const r = await fetch(VIEW, { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json(); window.__GNC_OFFLINE = false; window.__GNC_FROM_CACHE = false; apply(j, first);
    } catch (e) { window.__GNC_OFFLINE = true; console.warn('market data:', e.message); }
  }
  const ready = (async () => { try { const own = await idbAll(); for (const [k, v] of Object.entries(own)) { S[k] = v; mine.add(k); } } catch (e) { console.error('local data:', e); }
    const c = await cachedJSON('data/view.json'); if (c && c.docs) { apply(c, true); window.__GNC_FROM_CACHE = true; setTimeout(() => pull(false), 50); } else await pull(true); })();
  setInterval(() => { if (document.visibilityState === 'visible') pull(false); }, 5 * 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pull(false); });

  /* ---- the page's calls to the computer server: price series come from data/series.json, everything else answers 404 at once ---- */
  let seriesP = null; const seriesNet = () => fetch(BASE + 'data/series.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : { series: {} }).catch(() => ({ series: {} }));
  const seriesAll = () => seriesP || (seriesP = cachedJSON('data/series.json').then(c => { if (c && c.series) { seriesNet().then(n => { if (n && n.series && Object.keys(n.series).length) seriesP = Promise.resolve(n); }); return c; } return seriesNet(); }));
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
  const nativeFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => { const url = typeof input === 'string' ? input : input && input.url; let u = null; try { u = new URL(url, location.href); } catch (e) { }
    if (u && u.origin === location.origin && u.pathname.startsWith('/api/')) {
      if (u.pathname.startsWith('/api/import/')) return importApi(u, init);
      if (u.pathname === '/api/fundhist') { const r = await nativeFetch(BASE + 'data/fund.json', { cache: 'no-cache' }).catch(() => null); return json(r && r.ok ? await r.json() : { fh: {} }); }
      if (u.pathname === '/api/series') { const all = (await seriesAll()).series || {}, out = {}; for (const s of String(u.searchParams.get('symbols') || '').split(',').filter(Boolean)) out[s] = { closes: (all[s] && all[s].closes) || [], vol: (all[s] && all[s].vol) || null }; return json({ series: out }); }
      return new Response('not available in the GitHub version', { status: 404, headers: { 'Content-Type': 'text/plain' } }); }
    return nativeFetch(input, init); };
  /* ---- broker reports (Ak Yatırım, Midas, generic PDF/CSV) read in the browser: import-browser.js is pdfimport.mjs with browser shims ---- */
  let impP = null; const impLib = () => impP || (impP = new Promise((res, rej) => { const s = document.createElement('script'); s.src = BASE + 'import-browser.js'; s.onload = () => res(window.GNC_IMPORT); s.onerror = () => rej(new Error('could not load the report reader')); document.head.appendChild(s); }));
  const LOGK = 'data/users/local/imports_log', userItems = n => ((S['data/users/local/' + n] || {}).items || []);
  const lev = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
  const instOf = s => S['instruments/' + String(s).replace('/', '_')] || null;
  const suggest = sym => { const out = []; for (const k of Object.keys(S)) { if (!isInst(k)) continue; const s = k.slice(12); if (s === sym) continue; if (s.startsWith(sym) || (sym.startsWith(s) && s.length >= 4) || lev(s, sym) <= 1) out.push(s); if (out.length >= 5) break; } return out; };
  function matches(t) {
    const x = instOf(t.symbol), m = { universe: !!x, name: x ? (x.name || '') : null, cls: x ? x.cls : null, ccy: x ? x.ccy : null, suggest: x ? [] : suggest(t.symbol), openOrders: [], positions: [] };
    for (const p of userItems('packages')) { if (p.status === 'closed') continue;
      if (t.side === 'BUY') for (const tr of p.tranches || []) if (tr.status === 'pending') for (const tl of tr.lines || []) if (tl.symbol === t.symbol && !tl.done && !tl.skipped) m.openOrders.push({ id: `${p.id}|t${tr.n}|${t.symbol}`, pkg: p.id, fund: p.name, tranche: tr.n, amount: tl.amount });
      for (const l of p.lines || []) if (l.symbol === t.symbol && !l.closed && (+l.qty || 0) > 0) m.positions.push({ pkg: p.id, fund: p.name, qty: +l.qty, priceAt: l.priceAt || null }); }
    for (const h of userItems('holdings')) if (h.symbol === t.symbol && (+h.qty || 0) > 0) m.positions.push({ holding: true, qty: +h.qty, cost: h.cost || null });
    return m;
  }
  function duplicate(res, sigOf) {
    const L = (S[LOGK] || {}).items || [], sigs = new Set(res.trades.map(t => t.sig || sigOf(t))), hits = [];
    for (const e of L) { const same = res.docNo && e.docNo && String(e.docNo) === String(res.docNo) && (!e.broker || !res.broker || e.broker === res.broker); const overlap = (e.sigs || []).filter(s => sigs.has(s)); if (same || overlap.length) hits.push({ at: e.at, docNo: e.docNo || null, file: e.file || null, fundId: e.fundId || null, fundName: e.fundName || null, byDocNo: !!same, trades: overlap.length }); }
    const dup = new Set(L.flatMap(e => e.sigs || [])); for (const t of res.trades) t.duplicate = dup.has(t.sig);
    return hits.length ? { docNo: hits.some(h => h.byDocNo), trades: res.trades.filter(t => t.duplicate).length, previous: hits.slice(-5) } : null;
  }
  async function importApi(u, init) {
    const p = u.pathname, body = init && init.body ? (() => { try { return JSON.parse(init.body); } catch (e) { return null; } })() : null;
    try {
      if (p === '/api/import/parse') { const lib = await impLib(); if (!body || (typeof body.data !== 'string' && typeof body.text !== 'string')) return json({ error: 'empty upload' }, 400);
        const buf = typeof body.data === 'string' ? lib.Buffer.from(body.data, 'base64') : lib.Buffer.from(body.text, 'utf8'); if (buf.length > 15 * 1024 * 1024) return json({ error: 'file is larger than 15 MB' }, 413);
        const res = lib.parseStatement(buf, { name: String(body.name || ''), mime: String(body.mime || (typeof body.text === 'string' ? 'text/csv' : '')), known: s => !!instOf(s) });
        res.duplicate = duplicate(res, lib.signature); for (const t of res.trades) t.match = matches(t); return json(res); }
      if (p === '/api/import/log') { const L = (S[LOGK] || {}).items || []; if (init && init.method === 'POST' && body) { const e = { ...body, at: new Date().toISOString() }; await write(LOGK, { items: [...L, e].slice(-500) }); return json({ ok: true }); } return json({ items: L }); }
      if (p === '/api/import/pending') return json({ items: [] });
      if (p === '/api/import/pending/clear') return json({ ok: true });
      return json({ error: 'not available' }, 404);
    } catch (e) { return json({ error: e.message || String(e) }, 500); }
  }
  window.addEventListener('focus', () => { seriesP = null; });
  const write = (p, v) => { mine.add(p); S[p] = v; fire([p]); return idbPut(p, clone(v)).catch(e => { throw Object.assign(new Error('Could not save in this browser: ' + e.message), { code: 'storage' }); }); };
  const db = {
    doc(p) { return {
      onSnapshot(cb) { const f = () => cb({ exists: p in S, data: () => clone(S[p]) }); f.key = p; subs.add(f); ready.then(f); return () => subs.delete(f); },
      async get() { await ready; return { exists: p in S, data: () => clone(S[p]) }; },
      async set(d) { await write(p, clone(d)); },
      async update(d) { await write(p, Object.assign({}, S[p] || {}, clone(d))); },
      async delete() { mine.delete(p); delete S[p]; fire([p]); await idbDel(p); } }; },
    collection(c) { return { doc: id => db.doc(c + '/' + id),
      onSnapshot(cb) { const n = c.split('/').length + 1; const f = () => cb({ docs: Object.keys(S).filter(k => k.startsWith(c + '/') && k.split('/').length === n).map(k => ({ id: k.slice(c.length + 1), data: () => isInst(k) ? S[k] : clone(S[k]) })) }); f.key = c; f.coll = true; subs.add(f); ready.then(f); return () => subs.delete(f); } }; }
  };
  const downloads = { async save({ filename, data }) { const blob = data instanceof Blob ? data : new Blob([data]); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500); return { status: 'saved' }; } };
  const when = iso => { try { return new Date(iso).toLocaleString(document.documentElement.lang === 'tr' ? 'tr-TR' : 'en-GB', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return iso || '—'; } };
  const mcp = { async callTool() { throw Object.assign(new Error(`Prices are updated automatically on GitHub (last ${when(info.generatedAt)}${info.nextRun ? ', next about ' + when(info.nextRun) : ''}).`), { code: 'static' }); } };
  // backup / restore (also imports data/store.json and data/userdocs.json of the computer version)
  const isUserKey = k => k.startsWith('data/users/') || k === 'settings/main';
  const store = {
    info: () => ({ ...info, own: mine.size }),
    async exportAll() { const own = await idbAll(); return { app: 'orangegoat-deluxe', kind: 'backup', at: new Date().toISOString(), docs: own }; },
    async importDocs(obj, { replace } = {}) { const docs = (obj && obj.docs) || obj || {}; const keys = Object.keys(docs).filter(isUserKey); if (!keys.length) throw new Error('No funds, journal or settings found in this file.');
      if (replace) { await idbClear(); for (const k of [...mine]) { delete S[k]; } mine.clear(); }
      for (const k of keys) await write(k, docs[k]); return keys.length; },
    async wipe() { await idbClear(); location.reload(); },
    async usage() { try { const e = await navigator.storage.estimate(); return e; } catch (e) { return null; } },
  };
  window.__GNC_STATIC = { base: BASE, store };
  window.__GNC_APP = true;
  window.claude = { use: async n => ({ db, downloads, mcp, user: { id: async () => 'local', isOwner: () => true } })[n] || null };
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register(BASE + 'sw.js').catch(() => { }));
  /* ---- v2.40 · a new version is noticed: on opening, the page reloads itself once onto the new version; later, a strip offers it ---- */
  const myVer = () => { const m = (document.getElementById('app-ver') || {}).textContent || document.body.textContent.slice(0, 4000); const x = /orangegoat v(\d+(?:\.\d+)+) (?:Deluxe|Executive Line)/.exec(m || ''); return x ? x[1] : null; };
  const verCmp = (a, b) => { const A = String(a).split('.').map(Number), B = String(b).split('.').map(Number); for (let i = 0; i < Math.max(A.length, B.length); i++) { const d = (A[i] || 0) - (B[i] || 0); if (d) return d; } return 0; }; // 3.10.1 > 3.2 (parseFloat read 3.10 as 3.1)
  const tr = () => { try { const l = localStorage.getItem('dlx_lang'); if (l) return l === 'tr'; } catch (e) { } return document.documentElement.lang === 'tr' || /^tr/i.test(navigator.language || ''); };
  async function freshen(v) { try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (reg) await reg.update(); } catch (e) { } try { await fetch(BASE + 'index.html', { cache: 'reload' }); await fetch(BASE, { cache: 'reload' }); } catch (e) { } try { sessionStorage.setItem('dlx_upd', v); } catch (e) { } location.reload(); }
  async function checkVer(atStart) { const mine = myVer(); if (!mine) return; const st = await fetch(BASE + 'data/stamp.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null); const v = st && st.ver; if (!v || v === mine || verCmp(v, mine) < 0) return;
    let done = null; try { done = sessionStorage.getItem('dlx_upd'); } catch (e) { }
    if (atStart && done !== v) return freshen(v);
    if (document.getElementById('dlx-upd')) return; const b = document.createElement('div'); b.id = 'dlx-upd'; b.setAttribute('role', 'status');
    b.innerHTML = `<span>${tr() ? 'Yeni sürüm hazır: v' + v : 'A new version is ready: v' + v}</span><button type="button">${tr() ? 'Yenile' : 'Reload'}</button><button type="button" aria-label="close" class="x">✕</button>`;
    b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:400;display:flex;gap:10px;align-items:center;background:#1f2933;color:#fff;padding:9px 12px 9px 16px;border-radius:999px;box-shadow:0 8px 28px rgba(0,0,0,.3);font:13px system-ui,sans-serif;max-width:calc(100vw - 24px)';
    const [go, x] = b.querySelectorAll('button'); go.style.cssText = 'background:#f07a1a;color:#fff;border:0;border-radius:999px;padding:6px 12px;font-weight:600;cursor:pointer'; x.style.cssText = 'background:transparent;color:#fff;border:0;cursor:pointer;font-size:14px';
    go.onclick = () => freshen(v); x.onclick = () => b.remove(); document.body.appendChild(b); }
  window.addEventListener('load', () => setTimeout(() => checkVer(true), 1500));
  setInterval(() => { if (document.visibilityState === 'visible') checkVer(false); }, 10 * 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkVer(false); });
  window.__GNC_VER = { check: checkVer, mine: myVer };
})();
