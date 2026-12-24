// Build step: repacks the 3D data of rooms and people so that gzip can do much more with it. Nothing is lost:
// every file is unpacked again with the game's own code and compared byte by byte before it is used.
// src/gen keeps the plain data, which the other tools read; src/engine/unpack.js undoes this in the browser.
import zlib from 'node:zlib'; import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
import { unpack } from '../src/engine/unpack.js';

const planes = (b, n, st) => { const o = new Uint8Array(n * st); for (let c = 0; c < st; c++) for (let i = 0; i < n; i++) o[c * n + i] = b[i * st + c]; return o; };
const deltas = (b, n, st, sz) => { const o = new Uint8Array(n * st); for (let c = 0; c < st; c += sz) { let p = 0; for (let i = 0; i < n; i++) { const q = i * st + c, v = sz === 2 ? b[q] | b[q + 1] << 8 : b[q]; let d = v - p & (sz === 2 ? 65535 : 255); p = v; if (sz === 2) { d = (d << 1 ^ (d & 32768 ? 65535 : 0)) & 65535; o[c * n + i] = d & 255; o[(c + 1) * n + i] = d >> 8; } else o[c * n + i] = d; } } return o; };
const list = (b, sz) => sz === 4 ? new Uint32Array(b.slice().buffer) : new Uint16Array(b.slice().buffer);
const varint = V => v => { while (v > 127) { V.push(v & 127 | 128); v >>>= 7; } V.push(v); }, zig = d => d < 0 ? -2 * d - 1 : 2 * d;
const steps = I => { const V = [], put = varint(V); let l = 0; for (const v of I) { put(zig(v - l)); l = v; } return Uint8Array.from(V); };
/** Triangles as "shares an edge with one of the last few, plus one new corner". */
const strips = I => {
  const F = [], code = [], V = [], put = varint(V); let l = 0; const w = v => { put(zig(v - l)); l = v; };
  for (let t = 0; t < I.length; t += 3) {
    const a = [I[t], I[t + 1], I[t + 2]]; let f = -1, r = 0; for (let k = 0; k < 40 && k < F.length && f < 0; k++) { const [x, y] = F[F.length - 1 - k]; for (r = 0; r < 3; r++) if (a[r] === x && a[(r + 1) % 3] === y) { f = k; break; } }
    if (f >= 0) { code.push(1 + f * 3 + r); w(a[(r + 2) % 3]); } else { code.push(0); w(a[0]); w(a[1]); w(a[2]); }
    for (let r = 0; r < 3; r++) F.push([a[(r + 1) % 3], a[r]]); if (F.length > 400) F.splice(0, 300);
  }
  const o = new Uint8Array(code.length + V.length); o.set(code); o.set(V, code.length); return o;
};
const size = b => zlib.gzipSync(b, { level: 9 }).length;
const KINDS = { pos: [6, 2], nor: [4, 1], bi: [4, 1], bw: [4, 1], att: [4, 1], ext: [4, 1], lit: [4, 1], uv: [4, 2], shut: [6, 2], shutn: [4, 1] };

export async function squeeze(META, DATA) {
  const b = new Uint8Array(zlib.gunzipSync(Buffer.from(DATA, 'base64'))), R = [], out = [];
  for (const g of Object.values(META.groups)) {
    for (const [k, [st, sz]] of Object.entries(KINDS)) if (g[k] !== undefined) { const at = g[k], raw = b.subarray(at, at + g.n * st), all = [raw, planes(raw, g.n, st), deltas(raw, g.n, st, sz)], s = all.map(size), m = s.indexOf(Math.min(...s)); R.push([at, raw.length, m, all[m], st, sz]); }
    const sz = g.big ? 4 : 2, raw = b.subarray(g.idx, g.idx + g.t * 3 * sz), I = list(raw, sz), all = [raw, steps(I), strips(I)], s = all.map(size), m = s.indexOf(Math.min(...s)); R.push([g.idx, raw.length, m && m + 2, all[m], sz, sz]);
  }
  R.sort((p, q) => p[0] - q[0]); let at = 0; const plan = []; const push = (n, m, d, st, sz) => { plan.push(m ? [n, m, d.length, st, sz] : [n]); out.push(d); };
  for (const [o, n, m, d, st, sz] of R) { if (o < at) throw new Error('overlapping data'); if (o > at) push(o - at, 0, b.subarray(at, o)); push(n, m, d, st, sz); at = o + n; } if (at < b.length) push(b.length - at, 0, b.subarray(at));
  const head = Buffer.from(JSON.stringify(plan)), n = Buffer.alloc(4); n.writeUInt32LE(head.length); const made = '!' + zlib.gzipSync(Buffer.concat([n, head, ...out]), { level: 9 }).toString('base64');
  if (Buffer.compare(Buffer.from(await unpack(made)), Buffer.from(b))) throw new Error('the data did not survive the packing'); return made.length < DATA.length ? made : DATA;
}

export default function plugin(cache = 'node_modules/.cache/squeeze') {
  return { name: 'squeeze', apply: 'build', enforce: 'pre', async load(id) {
    if (!/\/src\/gen\/[^/]+\.js$/.test(id)) return null; const src = fs.readFileSync(id, 'utf8'), m = /export const DATA = (['"])([A-Za-z0-9+/=]+)\1/.exec(src); if (!m) return null; const meta = /export const META = (\{.*?\});?\s*\n/s.exec(src); if (!meta) return null; let META; try { META = JSON.parse(meta[1]); } catch { return null; } if (!META.groups) return null;
    const key = path.join(cache, createHash('sha256').update('1' + src).digest('hex').slice(0, 24)); let made; try { made = fs.readFileSync(key, 'utf8'); } catch { made = await squeeze(META, m[2]); fs.mkdirSync(cache, { recursive: true }); fs.writeFileSync(key, made); }
    return src.replace(m[2], () => made);
  } };
}
