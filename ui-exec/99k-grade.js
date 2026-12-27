/* v3.11 · 452 One rating, 11 steps. Before: the letter (A+…D, a third of all shares got D) and the band word (five equal
   fifths) came from two different rules and could disagree. Now both come from the same note: the score, capped when the data
   or the evidence does not carry it, read on an 11-step scale like a credit rating. The band words keep the 80/60/40/20 cuts. */
const GD_STEPS = [[95, 'A+'], [88, 'A'], [80, 'A−'], [70, 'B+'], [60, 'B'], [50, 'B−'], [40, 'C+'], [30, 'C'], [20, 'C−'], [10, 'D'], [0, 'F']];
const GD_WORD = [[80, 's5', ['Very strong', 'Çok güçlü']], [60, 's4', ['Strong', 'Güçlü']], [40, 's3', ['Neutral', 'Nötr']], [20, 's2', ['Weak', 'Zayıf']], [0, 's1', ['Very weak', 'Çok zayıf']]];
function gdNote(x) {
  if (!x || x.score == null || !isFinite(x.score)) return null;
  let v = Math.max(0, Math.min(100, +x.score)); const caps = [];
  const cap = (m, why) => { if (v > m) { v = m; caps.push(why); } };
  const fl = (x.e && x.e.flags) || [];
  if (x.inactive) cap(5, DL('no price (renamed or delisted?)', 'fiyat yok (kodu değişmiş veya borsadan çıkmış olabilir)'));
  if (x.gate && x.gate.ok === false) cap(29, DL('fails the data gate: ', 'veri kapısından geçmiyor: ') + ((x.gate.why || [])[0] || ''));
  if (fl.includes('stale') || fl.includes('stale history') || x.historyStale) cap(45, DL('old price data', 'eski fiyat verisi'));
  if (fl.includes('proxy')) cap(59, DL('priced through a proxy', 'fiyat vekil seriden'));
  try { if (typeof dlAvoidOf === 'function' && dlAvoidOf(x)) cap(35, DL('an avoid rule fires', 'bir kaçınma kuralı çalışıyor')); } catch (e) { }
  if (x.cls === 'US_EQ') cap(94, DL('US score has weak evidence: no A+', 'ABD puanının kanıtı zayıf: A+ verilmez'));
  const L = (GD_STEPS.find(s => v >= s[0]) || GD_STEPS[GD_STEPS.length - 1])[1], w = GD_WORD.find(s => v >= s[0]) || GD_WORD[4];
  let g = null; try { g = dlGrade(x); } catch (e) { }
  return { L, v: Math.round(v), raw: x.score, k: w[1], word: DL(...w[2]), caps, i: g && g.i, n: g && g.n, top: g && g.top };
}
const gdScale = () => DL('Scale: A+ ≥95 · A ≥88 · A− ≥80 · B+ ≥70 · B ≥60 · B− ≥50 · C+ ≥40 · C ≥30 · C− ≥20 · D ≥10 · F below. Old data, a failed data gate or an avoid rule caps the note.',
  'Cetvel: A+ ≥95 · A ≥88 · A− ≥80 · B+ ≥70 · B ≥60 · B− ≥50 · C+ ≥40 · C ≥30 · C− ≥20 · D ≥10 · F altı. Eski veri, veri kapısı veya kaçınma kuralı notu sınırlar.');
function gdTitle(n) { return DL(`Note ${n.L} (${n.word}) · score ${n.raw}`, `Not ${n.L} (${n.word}) · puan ${n.raw}`) + (n.v < n.raw ? DL(` → capped at ${n.v}`, ` → ${n.v} ile sınırlı`) : '') + (n.i ? DL(` · ${n.i} of ${n.n} in this market`, ` · bu piyasada ${n.n} içinde ${n.i}.`) : '') + (n.caps.length ? ' · ' + n.caps.join('; ') : '') + '\n' + gdScale(); }
// the band (colour + word) everywhere now follows the note
scBand = function (x) { const n = gdNote(x); if (!n) return null; return { k: n.k, t: `${n.L} · ${n.word}`, c: n.k >= 's4' ? 'g' : n.k <= 's2' ? 'r' : '', weakEv: x.cls === 'US_EQ', note: n }; };
// the ring shows the note letter; the old rank letter (top 5/15/35/65 %) is gone
{ const _gr = dlGradeRing; dlGradeRing = function (x) { const h = _gr.apply(this, arguments), n = gdNote(x); if (!h || !n) return h;
  return h.replace(/<b>[^<]*<\/b>/, `<b>${esc(n.L)}</b>`).replace(/title="[^"]*"/, `title="${esc(gdTitle(n))}"`).replace(/class="dlx-gr( sc-s\d)?"/, `class="dlx-gr sc-${n.k}${n.caps.length ? ' gd-cap' : ''}"`)
    .replace(/<small>[^<]*<\/small>/, `<small>${esc(n.word)}${n.i ? `<br>${n.i}/${n.n}` : ''}</small>`); }; }
document.head.insertAdjacentHTML('beforeend', `<style>.dlx-gr.gd-cap .mk-ring b::after{content:'*';font-size:9px;vertical-align:top}.gd-chip{display:inline-block;min-width:26px;text-align:center;padding:0 5px;border-radius:5px;font-weight:700;font-size:12px;border:1px solid currentColor}.gd-chip.s5,.gd-chip.s4{color:var(--up,#2e9d6a)}.gd-chip.s2,.gd-chip.s1{color:var(--down,#c0392b)}.gd-chip.s3{color:var(--muted,#8a8f98)}</style>`);
const gdChip = x => { const n = gdNote(x); return n ? `<span class="gd-chip ${n.k}" title="${esc(gdTitle(n))}">${esc(n.L)}</span>` : ''; };
window.__gncGd = { note: s => gdNote(state.map[s]), dist: cls => { const o = {}; for (const x of state.scored || []) if (!cls || x.cls === cls) { const n = gdNote(x); if (n) o[n.L] = (o[n.L] || 0) + 1; } return o; } };
