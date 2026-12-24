// The muscles of a face, worked out on the processor: each one moves a patch of points, and the normals are taken again from the
// skin as it stands, so the light follows every fold.
import * as THREE from 'three';
export function createMask(geo, names, sets, buf, skin) {
  const n = geo.attributes.position.count, base = geo.attributes.position.array, idx = geo.index.array, att = geo.attributes.att.array, touched = new Uint8Array(n);
  const M = sets.map(([c, i, d, s]) => ({ i: new Uint16Array(buf, i, c), d: new Int8Array(buf, d, c * 3), s: s / 127 })); for (const m of M) for (const i of m.i) touched[i] = 1;
  const pts = []; let lo = n, hi = 0; for (let i = 0; i < n; i++) if (touched[i]) { pts.push(i); lo = Math.min(lo, i); hi = Math.max(hi, i); }
  const tri = []; for (let t = 0; t < idx.length; t += 3) if (att[idx[t] * 4 + 1] === skin && (touched[idx[t]] || touched[idx[t + 1]] || touched[idx[t + 2]])) tri.push(idx[t], idx[t + 1], idx[t + 2]);
  const T = Uint32Array.from(tri), V = Uint32Array.from(new Set(tri)), D = new Float32Array(n * 3), N = new Float32Array(n * 3), N0 = new Float32Array(n * 3), W = new Float32Array(M.length), was = new Float32Array(M.length).fill(9), P = new THREE.BufferAttribute(D, 3), Q = new THREE.BufferAttribute(new Float32Array(n * 3), 3), at = Object.fromEntries(names.map((k, i) => [k, i]));
  P.setUsage(THREE.DynamicDrawUsage); Q.setUsage(THREE.DynamicDrawUsage); for (const v of V) { lo = Math.min(lo, v); hi = Math.max(hi, v); } geo.setAttribute('mP', P); geo.setAttribute('mN', Q);
  function normals(out) {
    for (const v of V) out[v * 3] = out[v * 3 + 1] = out[v * 3 + 2] = 0;
    for (let t = 0; t < T.length; t += 3) {
      const a = T[t] * 3, b = T[t + 1] * 3, c = T[t + 2] * 3, ax = base[a] + D[a], ay = base[a + 1] + D[a + 1], az = base[a + 2] + D[a + 2], ux = base[b] + D[b] - ax, uy = base[b + 1] + D[b + 1] - ay, uz = base[b + 2] + D[b + 2] - az, vx = base[c] + D[c] - ax, vy = base[c + 1] + D[c + 1] - ay, vz = base[c + 2] + D[c + 2] - az, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      out[a] += x; out[a + 1] += y; out[a + 2] += z; out[b] += x; out[b + 1] += y; out[b + 2] += z; out[c] += x; out[c + 1] += y; out[c + 2] += z;
    }
    for (const v of V) { const i = v * 3, l = Math.hypot(out[i], out[i + 1], out[i + 2]) || 1; out[i] /= l; out[i + 1] /= l; out[i + 2] /= l; }
  }
  normals(N0);
  return {
    W, at, set(k, v) { const i = at[k]; if (i !== undefined) W[i] = v; },
    /** Moves the points. Does nothing while the face is still. */
    update(eps = .004) {
      let moved = false; for (let k = 0; k < W.length; k++) if (Math.abs(W[k] - was[k]) > eps) { moved = true; break; } if (!moved) return; was.set(W);
      for (const i of pts) D[i * 3] = D[i * 3 + 1] = D[i * 3 + 2] = 0;
      for (let k = 0; k < W.length; k++) { const m = M[k], w = W[k] * m.s; if (Math.abs(W[k]) < .003) continue; for (let j = 0, q = 0; j < m.i.length; j++, q += 3) { const i = m.i[j] * 3; D[i] += m.d[q] * w; D[i + 1] += m.d[q + 1] * w; D[i + 2] += m.d[q + 2] * w; } }
      normals(N); for (const v of V) for (let k = v * 3; k < v * 3 + 3; k++) Q.array[k] = N[k] - N0[k];
      for (const A of [P, Q]) { A.clearUpdateRanges(); A.addUpdateRange(lo * 3, (hi - lo + 1) * 3); A.needsUpdate = true; }
    },
  };
}
