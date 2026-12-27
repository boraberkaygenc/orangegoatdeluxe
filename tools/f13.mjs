// orangegoat — what the big funds hold: the latest SEC Form 13F-HR of well-known US managers (quarterly, filed within 45 days
// of the quarter end). Run by tools/static-build.mjs on GitHub (sec.gov is reachable there), at most every 3 days; the result is
// kept in data/f13.json between runs and published as _site/data/f13.json. Index giants (Vanguard, BlackRock) are left out on
// purpose: they hold the whole market. Sequential requests, about 6 per second, descriptive User-Agent (SEC fair-access policy).
// Also runnable by hand: node tools/f13.mjs [out.json]
import fs from 'node:fs';
export const F13_VER = 4; // bump to refetch every filing once after a parser change
export const F13_FUNDS = [
  ['0001067983', 'Berkshire Hathaway', 'Warren Buffett'], ['0001350694', 'Bridgewater Associates', 'Ray Dalio'], ['0001336528', 'Pershing Square', 'Bill Ackman'],
['0001536411', 'Duquesne Family Office', 'Stanley Druckenmiller'], ['0001656456', 'Appaloosa', 'David Tepper'],
  ['0001040273', 'Third Point', 'Dan Loeb'], ['0001167483', 'Tiger Global', 'Chase Coleman'], ['0001061768', 'Baupost Group', 'Seth Klarman'],
  ['0001029160', 'Soros Fund Management', 'George Soros'], ['0001697748', 'ARK Invest', 'Cathie Wood'],
  ['0001135730', 'Coatue Management', 'Philippe Laffont'], ['0001103804', 'Viking Global', 'Andreas Halvorsen'], ['0001061165', 'Lone Pine Capital', 'Stephen Mandel'],
  ['0001112520', 'Akre Capital', 'Chuck Akre'], ['0001569205', 'Fundsmith', 'Terry Smith'], ['0001166559', 'Gates Foundation Trust', 'Gates Foundation'],
  ['0000200217', 'Dodge & Cox', 'Dodge & Cox'], ['0001037389', 'Renaissance Technologies', 'Jim Simons (founder)'],
];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const errMsg = e => { const c = e && e.cause; return [e && e.message, c && (c.code || c.message)].filter(Boolean).join(' / ') || String(e); };
// issuer names -> a comparable key: "ALPHABET INC CAP STK CL A" and "Alphabet Inc." both give "ALPHABET"
const STOP = new Set(['INC', 'INCORPORATED', 'CORP', 'CORPORATION', 'CO', 'COMPANY', 'LTD', 'LIMITED', 'PLC', 'THE', 'SA', 'NV', 'N', 'V', 'AG', 'SE', 'LP', 'LLC', 'HLDGS', 'HOLDINGS', 'HOLDING', 'GROUP', 'GRP', 'DEL', 'NEW', 'COM', 'CL', 'CLASS', 'A', 'B', 'C', 'ORD', 'SHS', 'ADR', 'SPONSORED', 'SPON', 'ADS', 'REIT', 'TR', 'TRUST', 'INTL', 'INTERNATIONAL', 'CAP', 'STK', 'COMMON', 'STOCK', 'NPV', 'PAR']);
const ABBR = { AMER: 'AMERICA', AMERN: 'AMERICAN', FINL: 'FINANCIAL', SVCS: 'SERVICES', SVC: 'SERVICE', MGMT: 'MANAGEMENT', TECHNOLOGIES: 'TECHNOLOGY', TECHS: 'TECHNOLOGY', PHARMACEUTICALS: 'PHARMA', PHARMACEUTICAL: 'PHARMA', SYS: 'SYSTEMS', COMMUNICATIONS: 'COMMUNICATION', COMMNS: 'COMMUNICATION', ENTMT: 'ENTERTAINMENT', INDS: 'INDUSTRIES', MFG: 'MANUFACTURING', BANCORPORATION: 'BANCORP', LABS: 'LABORATORIES', NATL: 'NATIONAL', RY: 'RAILWAY', PETE: 'PETROLEUM', MTRS: 'MOTORS', ELEC: 'ELECTRIC', PWR: 'POWER', CHEM: 'CHEMICAL', PPTYS: 'PROPERTIES', RLTY: 'REALTY', BK: 'BANK', SCIENTIFIC: 'SCIENTIFIC' };
export const nameKey = s => String(s || '').toUpperCase().replace(/['’`]/g, '').replace(/&/g, ' ').replace(/[^A-Z0-9 ]/g, ' ').split(/\s+/).map(w => ABBR[w] || w).filter(w => w && !STOP.has(w) && w !== 'OF' && w !== 'AND' && !/^[A-Z]$/.test(w)).join(' ').trim();
const tag = (b, t) => { const m = new RegExp(`<(?:\\w+:)?${t}>([\\s\\S]*?)</(?:\\w+:)?${t}>`, 'i').exec(b); return m ? m[1].trim() : ''; };
export function parseInfoTable(xml, reportDate) {
  const rows = [], re = /<(?:\w+:)?infoTable>([\s\S]*?)<\/(?:\w+:)?infoTable>/gi; let m;
  while ((m = re.exec(xml))) { const b = m[1]; if (tag(b, 'putCall')) continue; // options are left out: only the shares held
    const v = +tag(b, 'value'), sh = +tag(b, 'sshPrnamt'); if (!(v > 0)) continue;
    rows.push({ nm: tag(b, 'nameOfIssuer').replace(/&amp;/g, '&'), cls: tag(b, 'titleOfClass').replace(/&amp;/g, '&'), cusip: tag(b, 'cusip').toUpperCase(), v: reportDate && reportDate < '2022-12-31' ? v * 1000 : v, sh: sh || 0, pr: tag(b, 'sshPrnamtType') }); }
  // some filers still report the value in thousands of dollars: then the implied price of a share is far below $1
  const px = rows.filter(r => r.sh > 0 && r.pr !== 'PRN').map(r => r.v / r.sh).sort((a, b) => a - b), mid = px.length ? px[Math.floor(px.length / 2)] : null;
  if (mid != null && mid < 1) for (const r of rows) r.v *= 1000;
  const by = new Map(); for (const r of rows) { const o = by.get(r.cusip); if (o) { o.v += r.v; o.sh += r.sh; } else by.set(r.cusip, { ...r }); }
  return [...by.values()].sort((a, b) => b.v - a.v);
}
export async function f13Build({ prev = null, ua, log = console.log, funds = F13_FUNDS, maxAgeDays = 3, force = false, deadline = 0 } = {}) {
  if (!force && prev && prev.v === F13_VER && prev.at && Date.now() - new Date(prev.at) < maxAgeDays * 864e5 && (prev.funds || []).length) { log(`13F: kept (${prev.funds.length} funds, ${prev.at.slice(0, 10)})`); return prev; }
  const H = { 'User-Agent': ua || 'GNC Terminal personal research contact@example.com', 'Accept-Encoding': 'gzip, deflate' };
  let last = 0; const get = async (url, kind = 'json') => { const w = 170 - (Date.now() - last); if (w > 0) await sleep(w); last = Date.now(); const r = await fetch(url, { headers: H, signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + url.replace(/^https:\/\/[^/]+/, '')); return kind === 'json' ? r.json() : r.text(); };
  // ticker of each SEC registrant, found by its name (13F lists names and CUSIPs, not tickers); state suffixes go: "MOODYS CORP /DE/" -> MOODYS
  const tick = new Map(); try { const j = await get('https://www.sec.gov/files/company_tickers.json'); for (const v of Object.values(j || {})) { const k = nameKey(String(v.title || '').replace(/\s*\/.*$/, '')); if (k && !tick.has(k)) tick.set(k, String(v.ticker).toUpperCase()); } } catch (e) { log('13F: company_tickers ' + errMsg(e)); }
  // abbreviations ("CANADIAN NATL RY" for "Canadian National Railway"): same first word, same number of words, every other word an ordered subset of letters
  const sub = (t, c) => { if (t[0] !== c[0] || t.length < 3) return t === c; let i = 0; for (const ch of c) if (ch === t[i]) i++; return i === t.length; };
  const byFirst = new Map(); for (const [k, t] of tick) { const w = k.split(' '); (byFirst.get(w[0]) || byFirst.set(w[0], []).get(w[0])).push([w, t]); }
  const bag = new Map(); for (const [k, t] of tick) { const b = k.split(' ').sort().join(' '); if (!bag.has(b)) bag.set(b, t); } // "DISNEY WALT" = "WALT DISNEY"
  const tickOf = nm => { const k = nameKey(nm); if (!k) return null; if (tick.has(k)) return tick.get(k); const w = k.split(' '), b = bag.get(w.slice().sort().join(' ')); if (b) return b;
    const c = (byFirst.get(w[0]) || []).filter(([cw]) => cw.length === w.length && w.every((x, i) => i === 0 || sub(x, cw[i]))); if (c.length === 1) return c[0][1];
    for (let n = w.length - 1; n >= 1; n--) { const t = tick.get(w.slice(0, n).join(' ')); if (t && n >= Math.min(2, w.length)) return t; } return null; };
  const out = { v: F13_VER, at: new Date().toISOString(), src: 'SEC EDGAR Form 13F-HR', funds: [], errors: [] }, old = new Map(((prev && prev.funds) || []).map(f => [f.cik, f]));
  for (const [cik, label, who] of funds) {
    if (deadline && Date.now() > deadline) { const o = old.get(cik); if (o) out.funds.push(o); out.errors.push(`${label}: time budget`); continue; }
    try {
      const sub = await get(`https://data.sec.gov/submissions/CIK${cik}.json`), rc = (sub.filings && sub.filings.recent) || {}, idx = [];
      for (let i = 0; i < (rc.form || []).length && idx.length < 2; i++) if (rc.form[i] === '13F-HR') idx.push(i);
      if (!idx.length) throw new Error('no 13F-HR');
      const acc = rc.accessionNumber[idx[0]], period = rc.reportDate[idx[0]], o = old.get(cik);
      if (o && o.acc === acc && o.top && o.top.length && prev.v === F13_VER) { out.funds.push(o); continue; } // same filing as last time
      const load = async i => { const a = rc.accessionNumber[i], dir = `https://www.sec.gov/Archives/edgar/data/${+cik}/${a.replace(/-/g, '')}/`, ix = await get(dir + 'index.json');
        const xs = ((ix.directory && ix.directory.item) || []).filter(f => /\.xml$/i.test(f.name) && !/primary_doc/i.test(f.name)).sort((a, b) => (+b.size || 0) - (+a.size || 0));
        if (!xs.length) throw new Error('no information table in ' + a); return parseInfoTable(await get(dir + xs[0].name, 'text'), rc.reportDate[i]); };
      const cur = await load(idx[0]); let pre = null; try { if (idx[1] != null) pre = await load(idx[1]); } catch (e) { }
      const total = cur.reduce((a, r) => a + r.v, 0), pm = new Map((pre || []).map(r => [r.cusip, r])), cs = new Set(cur.map(r => r.cusip));
      const row = r => { const p = pm.get(r.cusip); const d = !pre ? null : !p ? 'new' : r.sh > p.sh * 1.02 ? 'add' : r.sh < p.sh * 0.98 ? 'cut' : '='; return { nm: r.nm, cls: r.cls, t: tickOf(r.nm), v: Math.round(r.v), w: +(r.v / total * 100).toFixed(2), sh: r.sh, d, dp: p && p.sh ? +((r.sh / p.sh - 1) * 100).toFixed(1) : null }; };
      const top = cur.slice(0, 25).map(row), all = cur.filter(r => r.v / total >= 0.0005).slice(0, 600).map(r => { const t = tickOf(r.nm); return t ? [t, +(r.v / total * 100).toFixed(2), Math.round(r.v)] : null; }).filter(Boolean);
      const sold = pre ? pre.filter(r => !cs.has(r.cusip)).slice(0, 8).map(r => ({ nm: r.nm, t: tickOf(r.nm), v: Math.round(r.v) })) : [];
      const top10 = cur.slice(0, 10).reduce((a, r) => a + r.v, 0) / total * 100, hhi = cur.reduce((a, r) => a + (r.v / total * 100) ** 2, 0);
      const ch = pre ? { new: cur.filter(r => !pm.has(r.cusip)).length, sold: pre.filter(r => !cs.has(r.cusip)).length, add: top.filter(r => r.d === 'add').length, cut: top.filter(r => r.d === 'cut').length } : null;
      const turn = pre ? +(cur.reduce((a, r) => { const p = pm.get(r.cusip); return a + Math.abs(r.v / total - (p ? p.v / pre.reduce((s, q) => s + q.v, 0) : 0)); }, 0) * 50).toFixed(1) : null;
      out.funds.push({ cik, label, who, name: sub.name || label, acc, period, filed: rc.filingDate[idx[0]], prevPeriod: idx[1] != null ? rc.reportDate[idx[1]] : null, total: Math.round(total), n: cur.length, top10: +top10.toFixed(1), hhi: Math.round(hhi), turn, ch, top, sold, all });
      log(`13F: ${label} ${period} · ${cur.length} positions · $${(total / 1e9).toFixed(1)} bn · tickers ${top.filter(r => r.t).length}/${top.length} · ${top.slice(0, 3).map(r => (r.t || '?') + ' ' + r.w + '%').join(', ')}${top.some(r => !r.t) ? ' · no ticker: ' + top.filter(r => !r.t).slice(0, 4).map(r => r.nm).join(' | ') : ''}`);
    } catch (e) { const o = old.get(cik); if (o) out.funds.push(o); out.errors.push(`${label}: ${errMsg(e)}`); log(`13F: ${label} failed: ${errMsg(e)}`); }
  }
  return out;
}
if (process.argv[1] && process.argv[1].endsWith('f13.mjs')) { const f = process.argv[2] || 'f13.json'; let prev = null; try { prev = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { }
  f13Build({ prev, force: true }).then(r => { fs.writeFileSync(f, JSON.stringify(r)); console.log(`${r.funds.length} funds, ${r.errors.length} errors → ${f}`); }); }
