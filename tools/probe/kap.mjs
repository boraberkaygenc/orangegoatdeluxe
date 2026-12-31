// one-off probe (not part of the app): which KAP endpoints answer from GitHub, and which API paths the site's scripts use
const UA = { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', 'Accept-Language': 'tr-TR,tr;q=0.9' };
const B = 'https://www.kap.org.tr';
const show = async (label, url, opt = {}) => { try { const r = await fetch(url, { headers: { ...UA, ...(opt.headers || {}) }, method: opt.method || 'GET', body: opt.body, signal: AbortSignal.timeout(30000) }); const t = await r.text(); console.log(`== ${label} ${r.status} ${r.headers.get('content-type')} len=${t.length}\n${t.slice(0, opt.n || 600).replace(/\s+/g, ' ')}`); return t; } catch (e) { console.log(`== ${label} ERR ${e.message} ${e.cause && e.cause.code}`); return ''; } };
const home = await show('home', B + '/tr/');
const fl = await show('fund list page', B + '/tr/YatirimFonlari/YF', { n: 300 });
const js = [...new Set([...(home + fl).matchAll(/["'](\/_next\/static\/[^"']+\.js)["']/g)].map(m => m[1]))];
console.log('scripts', js.length);
const paths = new Set();
for (const s of js.slice(0, 60)) { try { const t = await (await fetch(B + s, { headers: UA })).text(); for (const m of t.matchAll(/["'`](\/?(?:tr\/)?api\/[A-Za-z0-9_\-\/{}$.]+)["'`]/g)) paths.add(m[1]); for (const m of t.matchAll(/["'`]([A-Za-z0-9_\-\/]*(?:fund|Fund|fon|Fon)[A-Za-z0-9_\-\/]*)["'`]/g)) if (m[1].includes('/')) paths.add('~' + m[1]); } catch (e) { } }
console.log('API PATHS:\n' + [...paths].sort().join('\n'));
const today = new Date().toISOString().slice(0, 10), from = new Date(Date.now() - 40 * 864e5).toISOString().slice(0, 10);
await show('byCriteria FON', B + '/tr/api/disclosure/members/byCriteria', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ fromDate: from, toDate: today, memberType: 'FON', mkkMemberOidList: [], inactiveMkkMemberOidList: [], disclosureClass: '', subjectList: [], isLate: '', mainSector: '', sector: '', subSector: '', marketOidList: [], index: '', bdkReview: '', bdkMemberOidList: [], year: '', term: '', ruleType: '', period: '', fromSrc: false, srcCategory: '', disclosureIndexList: [] }), n: 1500 });
for (const p of ['/tr/api/fund/list', '/tr/api/funds', '/tr/api/fund/YF', '/tr/api/fundList/YF', '/tr/api/disclosure/funds/byCriteria', '/tr/api/memberDisclosureQuery']) await show(p, B + p, { headers: { Accept: 'application/json' }, n: 400 });
