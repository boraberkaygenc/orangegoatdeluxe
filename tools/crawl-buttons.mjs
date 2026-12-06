// 404 · button crawler: opens the built site with a sample fund, visits every Deck and Sub deck, clicks every visible button that is safe to press
// (no delete, wipe, download, print, install or restore), closes what it opened, and fails when the page throws or logs an error.
// Usage: node tools/crawl-buttons.mjs [http://localhost:8765/] [--lang tr|en] [--max 40]   (needs the playwright package and its Chromium)
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { console.error('playwright is not installed: npm i --no-save playwright && npx playwright install chromium'); process.exit(2); }
const args = process.argv.slice(2), SITE = args.find(a => /^https?:/.test(a)) || 'http://localhost:8765/', LANG = (args[args.indexOf('--lang') + 1] || 'tr').replace(/^--.*/, 'tr'), MAX = +(args[args.indexOf('--max') + 1]) || 40;
const SKIP = /sil|delete|remove|kaldır|wipe|indir|download|yazdır|print|pdf|csv|\.ics|install|yükle|restore|geri yükle|import|aktar|kaydet|save|çık$|exit|tam ekran|full ?screen|uygula|apply|onayla|confirm|gönder|send|yenile|refresh|şimdi güncelle|update now|raporu oluştur|create the report|önizle|preview|devret|^roll|kapat pozisyon|close position|×|⋯/i;
const FUND = { id: 'pcrawl', n: 1, name: 'Crawl', date: '2026-01-05', total: 100000, holdDays: 182, ordered: true, orderedAt: '2026-01-05', status: 'open', tx: [], tranches: [],
  lines: [['THYAO', 100, 300, 'TRY'], ['GARAN', 150, 130, 'TRY'], ['AAPL', 10, 250, 'USD']].map(([s, q, p, c]) => ({ symbol: s, qty: q, filled: q * p, amount: q * p * (c === 'USD' ? 35 : 1), priceAt: p, planPrice: p, ccy: c, cls: c === 'USD' ? 'US_EQ' : 'TR_EQ', fills: [{ date: '2026-01-05', qty: q, price: p, amount: q * p * (c === 'USD' ? 35 : 1) }], exitDate: '2026-07-06', spanDays: 182 })) };
const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1360, height: 900 }, acceptDownloads: false }), p = await ctx.newPage(), errs = [];
p.on('pageerror', e => errs.push({ where: p.__where || 'load', msg: e.message })); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|favicon/i.test(m.text())) errs.push({ where: p.__where || 'load', msg: m.text().slice(0, 300) }); });
p.on('popup', w => w.close().catch(() => { })); p.on('dialog', d => d.dismiss().catch(() => { }));
await p.addInitScript(lang => { try { localStorage.setItem('dlx_tour', '1'); localStorage.setItem('dlx_story', new Date().toISOString().slice(0, 10)); localStorage.setItem('dlx_lang', lang); localStorage.setItem('dlx_seen', '1'); sessionStorage.setItem('og_sp', '1'); } catch (e) { } window.print = () => { }; }, LANG);
await p.goto(SITE, { waitUntil: 'domcontentloaded' });
await p.evaluate(async ([F, lang]) => { await new Promise((res, rej) => { const r = indexedDB.open('orangegoat-deluxe', 1); r.onupgradeneeded = () => r.result.createObjectStore('docs'); r.onsuccess = () => { const t = r.result.transaction('docs', 'readwrite'); t.objectStore('docs').put({ items: [F] }, 'data/users/local/packages'); t.objectStore('docs').put({ lang, uiMode: 'simple' }, 'settings/main'); t.oncomplete = res; t.onerror = rej; }; }); }, [FUND, LANG]);
await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(4000);
const closeAll = async () => { await p.keyboard.press('Escape').catch(() => { }); await p.evaluate(() => { const m = document.getElementById('modal'); if (m && !m.hidden) { m.hidden = true; m.innerHTML = ''; } const wr = document.getElementById('wr'); if (wr && !wr.hidden) wr.hidden = true; try { document.getElementById('scrim')?.click(); } catch (e) { } }); };
await closeAll();
let clicks = 0, views = 0; const groups = await p.$$eval('#tabs [data-group]', a => a.map(x => x.dataset.group));
for (const g of groups) { await p.evaluate(g => document.querySelector(`#tabs [data-group="${g}"]`).click(), g); await p.waitForTimeout(300);
  const subs = await p.$$eval('#subtabs [data-view]', a => a.map(x => x.dataset.view));
  for (const v of subs) { p.__where = `${g} › ${v}`; await p.evaluate(([g, v]) => { const s = () => document.querySelector(`#subtabs [data-view="${v}"]`); if (!s()) document.querySelector(`#tabs [data-group="${g}"]`)?.click(); s()?.click(); }, [g, v]); await p.waitForTimeout(500); views++;
    const labels = await p.evaluate(([v, max]) => { const root = document.getElementById('view-' + v); if (!root) return []; const out = []; root.querySelectorAll('button').forEach((el, i) => { const r = el.getBoundingClientRect(); if (!r.width || !r.height || el.disabled) return; el.dataset.crawl = v + '-' + i; out.push([el.dataset.crawl, (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)]); }); return out.slice(0, max); }, [v, MAX]);
    for (const [id, label] of labels) { if (!label || SKIP.test(label)) continue; p.__where = `${g} › ${v} › “${label}”`;
      const el = await p.$(`[data-crawl="${id}"]`); if (!el) continue; try { await el.click({ timeout: 1500 }); clicks++; await p.waitForTimeout(150); } catch (e) { } await closeAll();
      const still = await p.evaluate(v => { const s = document.getElementById('view-' + v); return !!s && !s.hidden; }, v); if (!still) await p.evaluate(([g, v]) => { const s = () => document.querySelector(`#subtabs [data-view="${v}"]`); if (!s()) document.querySelector(`#tabs [data-group="${g}"]`)?.click(); s()?.click(); }, [g, v]); } } }
await b.close();
console.log(`crawl: ${views} screens, ${clicks} buttons pressed, ${errs.length} error(s)`); for (const e of errs.slice(0, 40)) console.log(`  ✗ ${e.where}: ${e.msg}`);
process.exit(errs.length ? 1 : 0);
