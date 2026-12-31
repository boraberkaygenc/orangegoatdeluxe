// one-off probe 2 (not part of the app): how the KAP site calls the fund endpoints, the subject code of the portfolio report, a sample query
const UA = { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', 'Accept-Language': 'tr-TR,tr;q=0.9' };
const B = 'https://www.kap.org.tr';
const get = async (url, opt = {}) => { try { const r = await fetch(url, { headers: { ...UA, ...(opt.headers || {}) }, method: opt.method || 'GET', body: opt.body, signal: AbortSignal.timeout(40000) }); return { s: r.status, ct: r.headers.get('content-type'), t: await r.text() }; } catch (e) { return { s: 'ERR', t: e.message }; } };
const show = (label, r, n = 800) => console.log(`== ${label} ${r.s} ${r.ct || ''} len=${(r.t || '').length}\n${String(r.t || '').slice(0, n).replace(/\s+/g, ' ')}`);
// 1) code around the endpoint names in the site's scripts
const pages = (await get(B + '/tr/')).t + (await get(B + '/tr/YatirimFonlari/YF')).t + (await get(B + '/tr/bildirim-sorgu')).t;
const js = [...new Set([...pages.matchAll(/["'](\/_next\/static\/[^"']+\.js)["']/g)].map(m => m[1]))]; console.log('scripts', js.length);
const KEYS = ['disclosure/funds/byCriteria', 'fund/criteria', 'attachment-detail', 'file/download', 'BildirimPdf', 'disclosure/subjects', 'FILTERYFBF'];
const seen = new Set();
for (const s of js) { const t = (await get(B + s)).t || ''; for (const k of KEYS) { let i = t.indexOf(k); let c = 0; while (i >= 0 && c < 2) { const key = k + ':' + s; if (!seen.has(key + c)) { seen.add(key + c); console.log(`\n--- ${k} in ${s} ---\n${t.slice(Math.max(0, i - 700), i + 500)}`); } i = t.indexOf(k, i + k.length); c++; } } }
// 2) subjects: find the portfolio report
for (const u of ['/tr/api/disclosure/subjects', '/tr/api/disclosure/subjects/FON', '/tr/api/disclosure/subjects/YF', '/tr/api/params']) { const r = await get(B + u, { headers: { Accept: 'application/json' } }); show(u, r, 300); const hits = String(r.t || '').match(/[^{}]{0,160}(Portf[oö]y|PORTF[OÖ]Y)[^{}]{0,160}/g); if (hits) console.log('PORTFOY HITS:\n' + hits.slice(0, 15).join('\n')); }
// 3) fund list
for (const [u, m, b] of [['/tr/api/fund/criteria', 'GET'], ['/tr/api/fund/criteria', 'POST', '{}'], ['/tr/api/fund/founder', 'GET']]) show(m + ' ' + u, await get(B + u, { method: m, body: b, headers: { Accept: 'application/json', 'Content-Type': 'application/json' } }), 600);
// 4) fund disclosure query, a few body shapes
const to = new Date().toISOString().slice(0, 10), from = new Date(Date.now() - 45 * 864e5).toISOString().slice(0, 10);
for (const body of [{ fromDate: from, toDate: to }, { fromDate: from, toDate: to, fundTypeList: [], fundOidList: [], founderOidList: [], subjectList: [], disclosureClass: '' }, { fromDate: from, toDate: to, mkkMemberOidList: [], fundTypes: ['YF'], subjectList: [] }]) {
  const r = await get(B + '/tr/api/disclosure/funds/byCriteria', { method: 'POST', body: JSON.stringify(body), headers: { Accept: 'application/json', 'Content-Type': 'application/json' } }); show('funds/byCriteria ' + Object.keys(body).join(','), r, 1200);
  const hits = String(r.t || '').match(/[^{}]{0,300}(Portf[oö]y Da[gğ][iı]l[iı]m)[^{}]{0,300}/g); if (hits) console.log('REPORT HITS:\n' + hits.slice(0, 5).join('\n')); }
