// Collision and path finding. Every room has a baked field (tools/build_solids.py): how far each point of the floor is from
// the nearest solid thing. A body is a circle that the field pushes out, so it slides round corners instead of catching on them.
import { META, DATA } from '../gen/solids.js';
import { unpack } from './unpack.js';
export const BODY = .20, PERSON = .24, REACH = BODY + .015; let blob = null;
/** the raw field of a room, for drawing it */
export async function outline(name) { const M = META[name], buf = await (blob ||= unpack(DATA)); return { M, D: new Int8Array(buf, M.d, M.w * M.h) }; }
export async function loadNav(name) {
  const M = META[name]; if (!M) return null; const buf = await (blob ||= unpack(DATA)), D = new Int8Array(buf, M.d, M.w * M.h), K = new Uint8Array(buf, M.k, M.w * M.h), c = M.cell, at = (i, j) => i < 0 || j < 0 || i >= M.w || j >= M.h ? -127 : D[j * M.w + i];
  const wall = (x, z) => { const u = (x - M.x) / c - .5, v = (z - M.z) / c - .5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; return ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b) / 100; };
  const under = (x, z) => { const i = Math.floor((x - M.x) / c), j = Math.floor((z - M.z) / c); return i < 0 || j < 0 || i >= M.w || j >= M.h ? 0 : K[j * M.w + i]; };
  const S = 2, w = Math.ceil(M.w / S), h = Math.ceil(M.h / S), C = c * S; const xz = (i, j) => [M.x + (i + .5) * C, M.z + (j + .5) * C];
  const nav = {
    /** x, z, width, depth */ box: [M.x, M.z, M.w * c, M.h * c],
    /** people standing about: [x, z, radius] */ bodies: [], w, h, cell: C, xz, ij: (x, z) => [Math.floor((x - M.x) / C), Math.floor((z - M.z) / C)],
    /** the same without the people */ room2: wall,
    /** metres to the nearest thing, people included */
    room(x, z) { let d = wall(x, z); for (const [bx, bz, r] of nav.bodies) d = Math.min(d, Math.hypot(x - bx, z - bz) - r); return d; },
    free: (i, j) => i >= 0 && j >= 0 && i < w && j < h && nav.room(...xz(i, j)) >= REACH,
    /** Pushes a body out of whatever it overlaps. Returns [x, z, nx, nz, who]: n points away from what was touched (0, 0 when nothing was). */
    settle(x, z) {
      let nx = 0, nz = 0, who = -1; const e = .03; for (let k = 0; k < 5; k++) {
        let hit = false; nav.bodies.forEach(([bx, bz, r], q) => { const dx = x - bx, dz = z - bz, l = Math.hypot(dx, dz) || 1e-4, g = r + BODY - l; if (g > 0) { x += dx / l * g; z += dz / l * g; nx += dx / l; nz += dz / l; who = q; hit = true; } });
        const g = BODY - wall(x, z); if (g > .0005) { let ax = wall(x + e, z) - wall(x - e, z), az = wall(x, z + e) - wall(x, z - e); const l = Math.hypot(ax, az); if (l < 1e-5) break; ax /= l; az /= l; x += ax * g; z += az * g; nx += ax; nz += az; hit = g > .002; } if (!hit) break;
      } const l = Math.hypot(nx, nz); return l > 1e-6 ? [x, z, nx / l, nz / l, who] : [x, z, 0, 0, -1];
    },
    /** what is touched on that side: 1 wood, 2 cloth, 3 metal, 4 stone */ feel: (x, z, nx, nz) => under(x - nx * (BODY + .03), z - nz * (BODY + .03)) & 127, leafy: (x, z) => under(x, z) > 127,
  }; return nav;
}
export function nearestFree(nav, x, z, R = 40) { const [i, j] = nav.ij(x, z); for (let r = 0; r <= R; r++) { let best = null, bd = 1e9; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.max(Math.abs(a), Math.abs(b)) === r && nav.free(i + a, j + b)) { const d = a * a + b * b; if (d < bd) { bd = d; best = [i + a, j + b]; } } if (best) return best; } return null; }
function clear(nav, a, b) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2) || 1; for (let k = 0; k <= n; k++) if (!nav.free(Math.round(a[0] + (b[0] - a[0]) * k / n), Math.round(a[1] + (b[1] - a[1]) * k / n))) return false; return true; }
export function route(nav, from, to) {
  const A = nearestFree(nav, ...from), B = nearestFree(nav, ...to); if (!A || !B) return []; const W = nav.w, id = (i, j) => j * W + i, g = new Float32Array(W * nav.h).fill(1e9), prev = new Int32Array(W * nav.h).fill(-1), heap = []; const h = (i, j) => Math.hypot(i - B[0], j - B[1]);
  const push = (f, n) => { heap.push([f, n]); let k = heap.length - 1; while (k) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } }, pop = () => { const t = heap[0], e = heap.pop(); if (heap.length) { heap[0] = e; let k = 0; for (;;) { let c = 2 * k + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[k][0] <= heap[c][0]) break; [heap[c], heap[k]] = [heap[k], heap[c]]; k = c; } } return t; };
  g[id(...A)] = 0; push(h(...A), id(...A)); const goal = id(...B); while (heap.length) { const [f, n] = pop(); if (n === goal) break; const i = n % W, j = (n - i) / W; if (f > g[n] + h(i, j) + 1e-3) continue; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b || !nav.free(i + a, j + b) || a && b && !(nav.free(i + a, j) && nav.free(i, j + b))) continue; const m = id(i + a, j + b), c = g[n] + (a && b ? 1.414 : 1) * (1 + 6 * Math.max(0, .34 - nav.room(...nav.xz(i + a, j + b)))); if (c < g[m]) { g[m] = c; prev[m] = n; push(c + h(i + a, j + b), m); } } }
  if (prev[goal] < 0 && goal !== id(...A)) return []; const P = []; for (let n = goal; n >= 0; n = prev[n]) P.push([n % W, Math.floor(n / W)]); P.reverse(); const out = []; let k = 0; while (k < P.length - 1) { let q = P.length - 1; while (q > k + 1 && !clear(nav, P[k], P[q])) q--; out.push(nav.xz(...P[q])); k = q; } if (nav.room(...to) >= BODY) out[Math.max(0, out.length - 1)] = to; return out;
}
