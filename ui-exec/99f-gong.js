/* v3.6 · Gongs (user, 2026-12-06): one long gong when a market opens (Borsa İstanbul, Xetra, NYSE), two strokes when a fund is created, five rising
   celebration gongs when the funds close the BIST session with a profit, three short gongs when something important happens
   (an "Action" alert, an entry price reached, a price alarm, a margin call). Synthesised with Web Audio: inharmonic partials with a long decay, like a bronze gong.
   Browsers allow sound only after the first click or key press on the page, and only while the app is open. Settings › Sounds turns each one on or off. */
const GONG = { ac: null, last: 0, cfg: Object.assign({ open: true, alert: true, fund: true, win: true, vol: 0.7 }, ogJ('og_snd', {})), seen: null };
const gongSave = () => ogPut('og_snd', GONG.cfg);
function gongCtx() { try { if (!GONG.ac) GONG.ac = new (window.AudioContext || window.webkitAudioContext)(); if (GONG.ac.state === 'suspended') GONG.ac.resume(); } catch (e) { GONG.ac = null; } return GONG.ac; }
['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => gongCtx(), { capture: true, passive: true }));
function gongHit(a, out, t0, f, dur, vol) {
  const P = [[1, 1], [1.47, .62], [2.09, .45], [2.56, .34], [3.14, .22], [4.18, .12], [5.43, .06]];
  P.forEach(([r, amp], i) => { const o = a.createOscillator(), g = a.createGain(), d = dur / (1 + i * .3); o.type = 'sine';
    o.frequency.setValueAtTime(f * r * 1.008, t0); o.frequency.exponentialRampToValueAtTime(f * r, t0 + .35);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol * amp, t0 + .012 + i * .004); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g).connect(out); o.start(t0); o.stop(t0 + d + .05); });
  // the strike of the mallet: a short burst of filtered noise
  const n = a.createBuffer(1, Math.floor(a.sampleRate * .09), a.sampleRate), ch = n.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ch.length, 3);
  const s = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain(); s.buffer = n; bp.type = 'bandpass'; bp.frequency.value = f * 3; bp.Q.value = .8; g.gain.value = vol * .5; s.connect(bp).connect(g).connect(out); s.start(t0); }
function gong(kind = 'open', force = false) { const a = gongCtx(); if (!a) return false; if (!force && Date.now() - GONG.last < 4000) return false; GONG.last = Date.now();
  const out = a.createGain(), lp = a.createBiquadFilter(), cp = a.createDynamicsCompressor(); lp.type = 'lowpass'; lp.frequency.value = 3800; out.gain.value = Math.max(0, Math.min(1, GONG.cfg.vol)); out.connect(lp).connect(cp).connect(a.destination);
  const t = a.currentTime + .03;
  if (kind === 'open') gongHit(a, out, t, 98, 6, .38);
  else if (kind === 'fund') { gongHit(a, out, t, 131, 4.5, .34); gongHit(a, out, t + .5, 196, 4, .26); }            // a new fund: two strokes, low then high
  else if (kind === 'win') [131, 147, 165, 196, 262].forEach((f, i) => gongHit(a, out, t + i * .42, f, i === 4 ? 5 : 1.8, i === 4 ? .34 : .26)); // profit at the close: five rising strokes, the last one long
  else [0, .34, .68].forEach(d => gongHit(a, out, t + d, 185, 1.5, .28)); return true; }
// a new fund: every fund id is remembered; a new one rings once (the first visit only learns what is there)
function gongFunds() { const ids = (state.packages || []).map(p => p.id), known = ogJ('og_gong_funds', null); ogPut('og_gong_funds', [...new Set([...(known || []), ...ids])]); if (!known || !GONG.cfg.fund) return;
  const fresh = (state.packages || []).filter(p => !known.includes(p.id)); if (fresh.length && gong('fund', true)) toast(DL(`Fund created: ${fresh[0].name}`, `Fon kuruldu: ${fresh[0].name}`)); }
// the close: after Borsa İstanbul's session ends (18:00 Istanbul, until midnight), once a day, five gongs if the funds made money in that session
function gongClose() { if (!GONG.cfg.win) return; const X = XS_EX.find(x => x.k === 'ist'), t = xsTzNow(X.tz); if (['Sat', 'Sun'].includes(t.wd) || X.hol().includes(t.iso) || t.mins < X.c) return; if (localStorage.getItem('og_gong_win') === t.iso) return;
  let tot = 0, won = []; try { for (const p of ogbOpen()) { const d = ogbDay(p); if (d && d.rows.length) { tot += d.tot; if (d.tot > 0) won.push(p.name); } } } catch (e) { return; }
  const xu = xsQ('XU100'); if (!xu || String(xu.asOf || '').slice(0, 10) !== t.iso) return;   // wait for today's closing prices
  try { localStorage.setItem('og_gong_win', t.iso); } catch (e) { } if (tot > 0 && gong('win', true)) toast(DL(`The session closed with a profit: ${ogTL(tot)}`, `Seans kârla kapandı: ${ogTL(tot)}`)); }
// market opens: ring once per exchange and day, only within ten minutes of the opening bell (opening the app at 14:00 stays quiet)
function gongMarkets() { if (!GONG.cfg.open) return; for (const X of XS_EX) { let o; try { o = xsOpen(X); } catch (e) { continue; } const t = xsTzNow(X.tz), k = 'og_gong_' + X.k;
    if (o.open && t.mins - X.o <= 10 && localStorage.getItem(k) !== t.iso) { try { localStorage.setItem(k, t.iso); } catch (e) { } if (gong('open', true)) toast(DL(`${X.n[0]} is open`, `${X.n[1]} açıldı`)); try { if (WR.on) wrBellVisual(DL(...X.n)); } catch (e) { } } } }
// important developments: an alert at the "Action" level, an entry price reached, a price alarm, a margin call; each rings once
const gongKey = a => (a.kind || '') + '|' + String(a.symbol || '') + '|' + String(a.text || '').replace(/[\d.,%]+/g, '#').slice(0, 80);
const gongImportant = a => a && (a.level === 'bad' || /^(entry|alarm|margin)$/.test(a.kind || ''));
function gongAlerts() { let L = []; try { L = liveAlerts().filter(gongImportant); } catch (e) { return; } const now = L.map(gongKey), seen = GONG.seen || new Set(ogJ('og_gong_seen', null) || []), first = !GONG.seen && ogJ('og_gong_seen', null) == null;
  const fresh = now.filter(k => !seen.has(k)); GONG.seen = new Set(now); ogPut('og_gong_seen', now);
  if (fresh.length && !first && GONG.cfg.alert) { if (gong('alert', true)) { const a = L[now.indexOf(fresh[0])]; toast(DL('Important: ', 'Önemli: ') + String(a.text || '').replace(/<[^>]+>/g, '').slice(0, 140)); } } }
setInterval(() => { try { gongMarkets(); gongAlerts(); gongFunds(); gongClose(); } catch (e) { } }, 15000);
setTimeout(() => { try { gongAlerts(); } catch (e) { } }, 6000);
{ let tm = 0; const _ra = renderAll; renderAll = function () { const r = _ra.apply(this, arguments); clearTimeout(tm); tm = setTimeout(() => { try { gongFunds(); gongAlerts(); gongClose(); } catch (e) { } }, 1500); return r; }; }
// the waiting room's bell becomes the gong (the picture stays)
function wrBellVisual(name) { const b = $('wr-bell'); if (b) { b.querySelector('div').textContent = DL('OPENING', 'AÇILIŞ') + (name ? ' · ' + name : ''); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); } }
wrBell = function (name) { wrBellVisual(name); if (WR.sound) gong('open'); };
// Settings › Sounds
function gongPanel() { if (state.view !== 'SET') return; const g = document.querySelector('#view-SET .grid'); if (!g || $('og-snd')) return; const c = GONG.cfg;
  g.insertAdjacentHTML('afterbegin', `<div class="panel wide" id="og-snd"><h2>${DL('Sounds', 'Sesler')} <span class="sub">${DL('while the app is open', 'uygulama açıkken')}</span></h2><div class="body"><div class="snd-g">
    <label><input type="checkbox" data-snd="open" ${c.open ? 'checked' : ''}> ${DL('One gong when a market opens (Istanbul 10:00, Frankfurt 09:00, New York 09:30 local time)', 'Bir piyasa açıldığında tek gong (İstanbul 10:00, Frankfurt 09:00, New York 09:30 yerel saatle)')}</label><button data-snd-test="open">${DL('Listen', 'Dinle')}</button>
    <label><input type="checkbox" data-snd="alert" ${c.alert ? 'checked' : ''}> ${DL('Three short gongs for an important development (Action alert, entry price, price alarm, margin call)', 'Önemli bir gelişmede üç kısa gong (Aksiyon uyarısı, giriş fiyatı, fiyat alarmı, teminat çağrısı)')}</label><button data-snd-test="alert">${DL('Listen', 'Dinle')}</button>
    <label><input type="checkbox" data-snd="fund" ${c.fund ? 'checked' : ''}> ${DL('A gong when a fund is created', 'Bir fon kurulduğunda gong')}</label><button data-snd-test="fund">${DL('Listen', 'Dinle')}</button>
    <label><input type="checkbox" data-snd="win" ${c.win ? 'checked' : ''}> ${DL('Five celebration gongs when the funds close the BIST session with a profit', 'Fonlar BIST seansını kârla kapattığında beş kutlama gongu')}</label><button data-snd-test="win">${DL('Listen', 'Dinle')}</button>
    <label>${DL('Volume', 'Ses düzeyi')} <input type="range" min="0" max="1" step="0.05" value="${c.vol}" data-snd="vol"></label></div>
    <p class="ogb-mut">${DL('Browsers play sound only after you have clicked or typed once on the page; keep the app open in a tab for the opening gongs.', 'Tarayıcılar sesi ancak sayfada bir kez tıkladıktan veya tuşa bastıktan sonra çalar; açılış gongları için uygulamayı bir sekmede açık tutun.')}</p></div></div>`); }
{ const _sv = showView; showView = function () { const r = _sv.apply(this, arguments); try { gongPanel(); } catch (e) { } return r; }; }
{ const _ra = renderAll; renderAll = function () { const r = _ra.apply(this, arguments); try { gongPanel(); } catch (e) { } return r; }; }
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.snd; if (!k) return; GONG.cfg[k] = k === 'vol' ? +e.target.value : e.target.checked; gongSave(); });
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-snd-test]'); if (t) gong(t.dataset.sndTest, true); });
document.head.insertAdjacentHTML('beforeend', `<style id="snd-css">.snd-g{display:grid;grid-template-columns:1fr auto;gap:8px 12px;align-items:center}.snd-g label{font-size:13.5px}.snd-g input[type=range]{vertical-align:middle;width:160px}</style>`);
window.__gncGong = { gong, markets: gongMarkets, alerts: gongAlerts, funds: gongFunds, close: gongClose, cfg: GONG.cfg };
