// How high the floor is under every spot of a room, read from the set itself: rugs, the boards of the bandstand, kerbs and steps.
// Feet stand on this (engine/motion.js), so a boot never sinks into anything.
import * as THREE from 'three';
const C = .02, TOP = .17, SLOPE = 1.5, SOFT = new Set(['leaf', 'bush', 'bloom', 'petal', 'ivy', 'lace', 'balloon', 'cat', 'flame', 'water', 'ink']);
export function readGround(group, mats, size) {
  const X = size[0], Z = size[1], w = Math.ceil(size[2] / C), h = Math.ceil(size[3] / C), H = new Float32Array(w * h), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(); group.updateMatrixWorld(true);
  group.traverse(o => { const g = o.geometry; if (!o.isMesh || o.isInstancedMesh || !g?.index || !g.attributes.att) return; const P = g.attributes.position, I = g.index.array, A = g.attributes.att, M = o.matrixWorld;
    for (let t = 0; t < I.length; t += 3) {
      if (SOFT.has(mats[A.getY(I[t])])) continue; a.fromBufferAttribute(P, I[t]).applyMatrix4(M); if (a.y > TOP || a.y < -.05) continue; b.fromBufferAttribute(P, I[t + 1]).applyMatrix4(M); c.fromBufferAttribute(P, I[t + 2]).applyMatrix4(M); if (Math.max(b.y, c.y) > TOP || Math.max(a.y, b.y, c.y) < .001) continue;
      const D = (b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z), ux = (b.y - a.y) * (c.z - a.z) - (c.y - a.y) * (b.z - a.z), uz = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y); if (Math.abs(D) < 1e-8 || D * D < 1.2 * (ux * ux + uz * uz)) continue; // only what one can stand on
      const i0 = Math.max(0, Math.ceil((Math.min(a.x, b.x, c.x) - X) / C)), i1 = Math.min(w - 1, (Math.max(a.x, b.x, c.x) - X) / C), j0 = Math.max(0, Math.ceil((Math.min(a.z, b.z, c.z) - Z) / C)), j1 = Math.min(h - 1, (Math.max(a.z, b.z, c.z) - Z) / C);
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = X + i * C, z = Z + j * C, s = ((x - a.x) * (c.z - a.z) - (c.x - a.x) * (z - a.z)) / D, u = ((b.x - a.x) * (z - a.z) - (x - a.x) * (b.z - a.z)) / D; if (s < -.001 || u < -.001 || s + u > 1.001) continue; const y = a.y + s * (b.y - a.y) + u * (c.y - a.y), k = j * w + i; if (y > H[k]) H[k] = y; }
    } });
  // what carries the body: only what is broad enough to stand on. A kerb or a pile of books lifts the foot that meets it and no more
  const slide = (A, f, R) => { const T = new Float32Array(A.length), O = new Float32Array(A.length); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let v = A[j * w + i]; for (let d = Math.max(-R, -i); d <= Math.min(R, w - 1 - i); d++) v = f(v, A[j * w + i + d]); T[j * w + i] = v; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let v = T[j * w + i]; for (let d = Math.max(-R, -j); d <= Math.min(R, h - 1 - j); d++) v = f(v, T[(j + d) * w + i]); O[j * w + i] = v; } return O; };
  const B = H.some(v => v > .012) ? slide(slide(H, (a, b) => a < b ? a : b, 5), (a, b) => a > b ? a : b, 5) : H.slice();
  const G = H.slice(); for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; let v = 0; for (const q of [k - w - 1, k - w, k - w + 1, k - 1, k, k + 1, k + w - 1, k + w, k + w + 1]) if (G[q] > v) v = G[q]; H[k] = v; }
  // an edge is met by a short slope: the foot is already up when it gets there
  const d1 = C * SLOPE, d2 = d1 * 1.414; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; let v = H[k]; if (i) v = Math.max(v, H[k - 1] - d1); if (j) { v = Math.max(v, H[k - w] - d1); if (i) v = Math.max(v, H[k - w - 1] - d2); if (i < w - 1) v = Math.max(v, H[k - w + 1] - d2); } H[k] = v; }
  for (let j = h - 1; j >= 0; j--) for (let i = w - 1; i >= 0; i--) { const k = j * w + i; let v = H[k]; if (i < w - 1) v = Math.max(v, H[k + 1] - d1); if (j < h - 1) { v = Math.max(v, H[k + w] - d1); if (i < w - 1) v = Math.max(v, H[k + w + 1] - d2); if (i) v = Math.max(v, H[k + w - 1] - d2); } H[k] = v; }
  const read = H => (x, z) => { const u = (x - X) / C, v = (z - Z) / C, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= w - 1 || j >= h - 1) return 0; const k = j * w + i, f = u - i, g = v - j; return (H[k] * (1 - f) + H[k + 1] * f) * (1 - g) + (H[k + w] * (1 - f) + H[k + w + 1] * f) * g; };
  const f = read(H); f.body = read(B); return f;
}

/** The underside of both shoes: a few points of each, with how much every one follows the toes. */
export function soles(fig) {
  const out = { L: [], R: [] }, names = fig.META.bones.map(b => b[0]), side = names.map(n => /^(foot|toe).*\.L$/.test(n) ? 'L' : /^(foot|toe).*\.R$/.test(n) ? 'R' : ''), cell = new Map(), v = new THREE.Vector3();
  for (const m of Object.values(fig.meshes)) { const g = m.geometry.attributes, P = g.position, I = g.skinIndex, W = g.skinWeight; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (v.y > .045) continue; const w = { L: 0, R: 0 }, toe = []; for (let k = 0; k < 4; k++) { const b = I.getComponent(i, k), x = W.getComponent(i, k); if (!x || !side[b]) continue; w[side[b]] += x; if (names[b][0] === 't') toe.push([names[b], x]); } const s = w.L > .5 ? 'L' : w.R > .5 ? 'R' : ''; if (!s) continue;
    const key = s + Math.round(v.x / .022) + ',' + Math.round(v.z / .022), old = cell.get(key); if (old && old.p[1] <= v.y) continue; cell.set(key, { s, p: v.toArray(), toe: Math.min(1, toe.reduce((a, t) => a + t[1], 0) / w[s]), of: toe.sort((a, b) => b[1] - a[1])[0]?.[0] }); } }
  for (const { s, p, toe, of } of cell.values()) out[s].push({ p: new THREE.Vector3(...p), toe, at: of ? new THREE.Vector3(...fig.META.bones[names.indexOf(of.replace(/-\d/, '-1'))][2]) : null }); return out;
}
