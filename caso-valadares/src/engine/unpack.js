// Generated modules carry a gzip blob in base64; this returns the raw buffer.
// One that starts with "!" was repacked by tools/squeeze.mjs: a plan, then each stretch of data as it packs best.
export async function unpack(DATA) {
  const tight = DATA[0] === '!', s = atob(tight ? DATA.slice(1) : DATA), bytes = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
  const buf = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); return tight ? restore(new Uint8Array(buf)) : buf;
}
function restore(b) {
  const h = b[0] | b[1] << 8 | b[2] << 16 | b[3] << 24, plan = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + h))), out = new Uint8Array(plan.reduce((a, r) => a + r[0], 0)); let p = 4 + h, at = 0;
  for (const [n, how, len = n, st, sz] of plan) { const d = b.subarray(p, p + len), o = out.subarray(at, at + n); if (!how) o.set(d); else if (how < 3) corners(d, o, st, how === 2 ? sz : 0); else triangles(d, o, sz, how === 4); p += len; at += n; }
  return out.buffer;
}
/** Values of the same kind side by side, and (sz) each one as the step from the one before. */
function corners(d, o, st, sz) {
  const n = o.length / st;
  if (sz === 2) for (let c = 0; c < st; c += 2) { const lo = c * n, hi = lo + n; for (let i = 0, q = c, v = 0; i < n; i++, q += st) { const z = d[lo + i] | d[hi + i] << 8; v = v + (z >>> 1 ^ -(z & 1)) & 65535; o[q] = v; o[q + 1] = v >> 8; } }
  else for (let c = 0; c < st; c++) for (let i = 0, k = c * n, q = c, v = 0; i < n; i++, q += st) { v = sz ? v + d[k + i] & 255 : d[k + i]; o[q] = v; }
}
/** Triangle lists: every corner as a step from the last one, or (edge) as an edge seen a moment ago plus one corner. */
function triangles(d, o, sz, edge) {
  const n = o.length / sz; let p = edge ? n / 3 : 0, l = 0, q = 0; const next = () => { let v = 0, s = 0, c; do { c = d[p++]; v += (c & 127) * 2 ** s; s += 7; } while (c > 127); return l += v & 1 ? -(v + 1) / 2 : v / 2; };
  const put = v => { o[q++] = v; o[q++] = v >> 8; if (sz === 4) { o[q++] = v >> 16; o[q++] = v >>> 24; } };
  if (!edge) { for (let i = 0; i < n; i++) put(next()); return; }
  const X = new Uint32Array(256), Y = new Uint32Array(256), a = [0, 0, 0]; let e = 0;
  for (let t = 0; t < n / 3; t++) { const c = d[t]; if (c) { const k = e - 1 - ((c - 1) / 3 | 0) & 255, r = (c - 1) % 3; a[r] = X[k]; a[(r + 1) % 3] = Y[k]; a[(r + 2) % 3] = next(); } else { a[0] = next(); a[1] = next(); a[2] = next(); } for (let r = 0; r < 3; r++) { put(a[r]); X[e & 255] = a[(r + 1) % 3]; Y[e & 255] = a[r]; e++; } }
}
