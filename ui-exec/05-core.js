/* v3.3+ Executive Line modules: shared helpers. ogSub() adds a Sub deck to a Deck and renders it whenever it is shown. */
const OG_SUBR = {};
function ogSub(group, key, en, tr, render, opt = {}) {
  try { const g = GROUPS_NAV[group] || (GROUPS_NAV[group] = []); if (!g.some(([k]) => k === key)) { if (opt.after) { const i = g.findIndex(([k]) => k === opt.after); g.splice(i < 0 ? g.length : i + 1, 0, [key, en]); } else g.push([key, en]); } } catch (e) { }
  try { DL_SUBL[key] = [en, tr]; } catch (e) { } try { TR[en] = tr; } catch (e) { } try { VIEW_CMD[key] = key; } catch (e) { }
  if (!$('view-' + key)) { const last = [...document.querySelectorAll('section.view')].pop(); const s = document.createElement('section'); s.className = 'view'; s.id = 'view-' + key; s.hidden = true; if (last) last.after(s); else document.body.appendChild(s); }
  OG_SUBR[key] = render; }
function ogRender(key) { const v = $('view-' + key), f = OG_SUBR[key]; if (!v || !f) return; try { const h = f(v); if (typeof h === 'string') v.innerHTML = h; } catch (e) { console.error('sub deck ' + key, e); v.innerHTML = `<div class="grid"><div class="panel wide"><h2>${esc(key)}</h2><div class="body"><p class="down">${esc(e.message)}</p></div></div></div>`; } }
{ const _sv = showView; showView = function (v) { const r = _sv.apply(this, arguments); try { if (OG_SUBR[state.view]) ogRender(state.view); } catch (e) { } return r; }; }
{ const _ra = renderAll; renderAll = function () { const r = _ra.apply(this, arguments); try { if (OG_SUBR[state.view] && !document.activeElement?.closest?.('#view-' + state.view)) ogRender(state.view); } catch (e) { } return r; }; }
{ const _al = applyLang; applyLang = function () { const r = _al.apply(this, arguments); try { if (OG_SUBR[state.view]) ogRender(state.view); } catch (e) { } return r; }; }
// small shared formatters
const ogTL = (v, d = 0) => v == null || !isFinite(v) ? '—' : `${v < 0 ? '−' : ''}${fmtN(Math.abs(v), d)} TL`;
const ogPct = (v, d = 1) => v == null || !isFinite(v) ? '—' : `${v > 0 ? '+' : v < 0 ? '−' : ''}%${fmtN(Math.abs(v), d)}`;
const ogCls = v => v > 0 ? 'up' : v < 0 ? 'down' : '';
const ogJ = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
const ogPut = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
// a seeded random generator, so a simulation gives the same answer for the same inputs
function ogRng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function ogNorm(R) { let u = 0, v = 0; while (!u) u = R(); while (!v) v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
const ogHash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
