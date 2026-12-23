// Reads a recorded line and its text together: which sound the mouth makes at every moment. Letters are laid over the voiced parts of
// the recording, and the pauses of the recording are matched with the stops of the sentence, so the two do not drift apart.
const V = { a: [1, 0, .15, 0, .1], e: [.62, 0, .55, 0, .1], i: [.34, 0, .85, 0, .05], o: [.70, .62, 0, 0, 0], u: [.34, 1, 0, 0, 0] }; // open, round, wide, closed, upper lip
const C = { m: [0, .05, 0, 1, 0], b: [0, .05, 0, 1, 0], p: [0, .05, 0, 1, 0], f: [.10, 0, .1, .35, .75], v: [.10, 0, .1, .35, .75], s: [.14, 0, .55, 0, .3], z: [.14, 0, .55, 0, .3], c: [.18, 0, .4, 0, .2], x: [.16, .55, 0, 0, .3], j: [.16, .55, 0, 0, .3], g: [.24, .2, .1, 0, 0], q: [.20, .5, 0, 0, 0], l: [.32, 0, .25, 0, .1], n: [.20, 0, .25, 0, .05], t: [.18, 0, .35, 0, .1], d: [.20, 0, .3, 0, .1], r: [.28, .1, .15, 0, 0], k: [.22, 0, .1, 0, 0] };
function letters(text) {
  const out = []; for (const w of text.toLowerCase().split(/(\s+)/)) for (let i = 0; i < w.length; i++) {
    const c = w[i], b = c.normalize('NFD')[0]; if (/[.!?…;:,]/.test(c)) { if (out.length && !out[out.length - 1].stop) out.push({ stop: /[,;]/.test(c) ? 1 : 2, w: 0 }); continue; }
    if (b === 'h') continue; if ((c === 'l' || c === 'n') && w[i + 1] === 'h') i++; if (c === 'q' && w[i + 1] === 'u') i++;
    if (V[b]) out.push({ s: V[b], w: c !== b ? 2 : 1.45 }); else if (C[c === 'ç' ? 's' : b]) out.push({ s: C[c === 'ç' ? 's' : b], w: /[mbpfv]/.test(b) ? .85 : .7 }); else if (/\d/.test(c)) out.push({ s: V.i, w: 1.5 }, { s: C.t, w: .8 }, { s: V.e, w: 1.5 });
  } return out;
}
export function readLips(data, rate, from, len, text) {
  const H = 100, n = Math.max(1, Math.floor(len * H)), step = rate / H, e = new Float32Array(n); let top = 0; for (let i = 0; i < n; i++) { const a = Math.floor(from * rate + i * step), b = Math.min(data.length, a + Math.ceil(step * 1.6)); let q = 0; for (let j = a; j < b; j += 3) q += data[j] * data[j]; e[i] = Math.sqrt(q / Math.max(1, (b - a) / 3)); top = Math.max(top, e[i]); }
  const on = e.map(v => v > top * .055 ? 1 : 0), gaps = []; let s0 = -1; for (let i = 0; i <= n; i++) { if (i < n && !on[i]) { if (s0 < 0) s0 = i; } else if (s0 >= 0) { if (i - s0 >= 9 && s0 > 0 && i < n) gaps.push([s0, i]); s0 = -1; } }
  let first = on.indexOf(1), last = n - 1; while (last > 0 && !on[last]) last--; if (first < 0) return null;
  // pieces between stops, each with its share of the letters; the longest silences near where a stop is due become its place
  const L = letters(text), P = [[]]; for (const l of L) if (l.stop) P.push([]); else P[P.length - 1].push(l); const parts = P.filter(p => p.length), sum = p => p.reduce((q, l) => q + l.w, 0), all = parts.reduce((q, p) => q + sum(p), 0) || 1, voiced = new Float32Array(n + 1); for (let i = 0; i < n; i++) voiced[i + 1] = voiced[i] + on[i];
  const cuts = []; let acc = 0, used = -1; for (let k = 0; k < parts.length - 1; k++) { acc += sum(parts[k]); const want = acc / all * voiced[n]; let best = -1, cost = 45; gaps.forEach((g, i) => { if (i <= used) return; const c = Math.abs(voiced[g[0]] - want) - Math.min(30, g[1] - g[0]) * .6; if (c < cost) { cost = c; best = i; } }); if (best >= 0) used = best; cuts.push(best); }
  const T = Array.from({ length: n }, () => null); let a = first, g = []; const lay = (b) => { const w = sum(g) || 1, v0 = voiced[a], vn = voiced[b] - v0; let q = 0, k = 0; for (let i = a; i < b; i++) { if (!on[i]) continue; const x = (voiced[i] - v0) / vn * w; while (k < g.length - 1 && q + g[k].w < x) q += g[k++].w; T[i] = g[k]?.s; } };
  parts.forEach((p, k) => { g = g.concat(p); const c = k < cuts.length ? cuts[k] : -2; if (c === -1) return; const b = c === -2 ? last + 1 : gaps[c][0]; if (b > a) lay(b); g = []; if (c >= 0) a = gaps[c][1]; });
  // m, b and p shut the mouth, and the voice drops there: each moves to the quietest moment close by
  for (let i = 0; i < n; i++) if (T[i]?.[3] === 1) { let j = i; while (j < n && T[j] === T[i]) j++; const w = j - i, c = (i + j) >> 1, m = T[i], was = T[i - 1], next = T[j]; let best = c, low = 9; for (let q = Math.max(1, c - 8); q <= Math.min(n - 2, c + 8); q++) { const v = (e[q - 1] + 2 * e[q] + e[q + 1]) / (4 * top) + Math.abs(q - c) * .006; if (v < low) { low = v; best = q; } }
    for (let q = i; q < j; q++) T[q] = q < c ? was || next : next || was; const h = Math.max(2, Math.min(4, w >> 1)); for (let q = Math.max(0, best - h); q <= Math.min(n - 1, best + h); q++) T[q] = m; i = Math.max(j, best + h); }
  // stress: where the voice rises above its own average
  const out = new Float32Array(n * 6); let slow = 0, acc2 = 0; for (let i = 0; i < n; i++) { const v = Math.min(1, e[i] / top); slow += (v - slow) * .035; const up = Math.max(0, v - slow * 1.25 - .10); acc2 = Math.max(acc2 * .955, Math.min(1, up * 2.6)); const s = T[i]; out[i * 6 + 5] = acc2; if (!s) continue; const k = Math.min(1, .35 + v * 1.25); out[i * 6] = s[0] * k; for (let q = 1; q < 5; q++) out[i * 6 + q] = s[q]; }
  return { out, n, H };
}
