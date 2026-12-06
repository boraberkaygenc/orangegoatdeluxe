/* v3.6 · Gongs (user, 2026-12-06): one long gong when a market opens (Borsa İstanbul, Xetra, NYSE), two strokes when a fund is created, five rising
   celebration gongs when the funds close the BIST session with a profit, three short gongs when something important happens
   (an "Action" alert, an entry price reached, a price alarm, a margin call). Synthesised with Web Audio as an exchange's electric opening bell: a clapper striking a bronze dome, then the dome rings out in the room.
   Browsers allow sound only after the first click or key press on the page, and only while the app is open. Settings › Sounds turns each one on or off. */
const GONG = { ac: null, last: 0, cfg: Object.assign({ open: true, alert: true, fund: true, win: true, vol: 0.7 }, ogJ('og_snd', {})), seen: null };
const gongSave = () => ogPut('og_snd', GONG.cfg);
function gongCtx() { try { if (!GONG.ac) GONG.ac = new (window.AudioContext || window.webkitAudioContext)(); if (GONG.ac.state === 'suspended') GONG.ac.resume(); } catch (e) { GONG.ac = null; } return GONG.ac; }
['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => gongCtx(), { capture: true, passive: true }));
// The trading-floor bell (user, 2026-12-06: "more like an exchange gong"): an electric bell, a clapper striking a bronze dome about 19 times a second,
// then the dome rings out. Bell partials with a slow beat between paired tones, a short metallic click on every stroke, and a room echo.
function gongRev(a) { if (GONG.rev && GONG.rev.context === a) return GONG.rev; const len = Math.floor(a.sampleRate * 2.2), ir = a.createBuffer(2, len, a.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  const cv = a.createConvolver(); cv.buffer = ir; GONG.rev = cv; return cv; }
function gongBell(a, out, t0, f, ring, vol) {   // ring: seconds of continuous ringing; 0 = one stroke
  const rate = 19, n = ring > 0 ? Math.max(2, Math.round(ring * rate)) : 1, tL = t0 + (n - 1) / rate, tail = ring > 0 ? 1.7 : 2.4;
  const P = [[1, 1], [2.41, .5], [2.99, .3], [4.15, .2], [5.43, .1]];
  P.forEach(([r, amp], i) => [0, 1].forEach(j => { const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = f * r + (j ? 1.1 + i * .5 : 0);
    const pk = vol * amp * (j ? .45 : .75) * (n > 1 ? .7 : 1); g.gain.setValueAtTime(0.0001, t0);
    for (let k = 0; k < n; k++) { const t = t0 + k / rate, p = pk * (.82 + .18 * Math.abs(Math.sin(k * 1.9))); g.gain.setTargetAtTime(p, t, .0012); g.gain.setTargetAtTime(p * .45, t + .006, .018); }
    g.gain.setTargetAtTime(0.0001, tL + .008, tail / (3.2 + i * 1.4)); o.connect(g).connect(out); o.start(t0); o.stop(tL + tail + .1); }));
  // the clapper's click on every stroke
  const len = Math.floor(a.sampleRate * (n / rate + .05)), buf = a.createBuffer(1, len, a.sampleRate), ch = buf.getChannelData(0), w = Math.floor(a.sampleRate * .006);
  for (let k = 0; k < n; k++) { const st = Math.floor(k / rate * a.sampleRate); for (let i = 0; i < w && st + i < len; i++) ch[st + i] += (Math.random() * 2 - 1) * Math.pow(1 - i / w, 2); }
  const s = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain(); s.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = f * 4; bp.Q.value = 1.2; g.gain.value = vol * .35; s.connect(bp).connect(g).connect(out); s.start(t0); }
function gong(kind = 'open', force = false) { const a = gongCtx(); if (!a) return false; if (!force && Date.now() - GONG.last < 4000) return false; GONG.last = Date.now();
  const out = a.createGain(), lp = a.createBiquadFilter(), cp = a.createDynamicsCompressor(), wet = a.createGain(); lp.type = 'lowpass'; lp.frequency.value = 7500;
  out.gain.value = Math.max(0, Math.min(1, GONG.cfg.vol)); out.connect(lp).connect(cp).connect(a.destination); wet.gain.value = .22; out.connect(gongRev(a)).connect(wet).connect(cp);
  const t = a.currentTime + .03;
  if (kind === 'open') gongBell(a, out, t, 620, 3.4, .32);                                                        // the opening bell: about three and a half seconds of ringing
  else if (kind === 'fund') { gongBell(a, out, t, 660, 0, .4); gongBell(a, out, t + .45, 880, 0, .36); }         // a new fund: two strokes, ding-dong upward
  else if (kind === 'win') [523, 587, 659, 784, 1047].forEach((f, i) => gongBell(a, out, t + i * .5, f, i === 4 ? 1.3 : .28, .3)); // profit at the close: five rising rings, the last one long
  else [0, .6, 1.2].forEach(d => gongBell(a, out, t + d, 760, .38, .3));                                         // important: three short rings
  return true; }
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
window.__gncGong = { gong, bell: gongBell, markets: gongMarkets, alerts: gongAlerts, funds: gongFunds, close: gongClose, cfg: GONG.cfg };
