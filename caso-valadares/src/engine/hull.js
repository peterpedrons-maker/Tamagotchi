// The outline of a clothed trunk, so that arms go round it. Measured once from the figure as it was cut: for every height, how far the cloth
// reaches in every direction. Points are given in the figure's own space, as it stands now.
import * as THREE from 'three';
const V3 = THREE.Vector3, Q = THREE.Quaternion, NY = 30, NA = 28, TAU = Math.PI * 2, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, kept = new Map();

function measure(META, geo) {
  const P = geo.attributes.position, I = geo.attributes.skinIndex, W = geo.attributes.skinWeight, arm = META.bones.map(b => /^(upperarm|lowerarm|wrist|metacarpal|finger|shoulder|clavicle|head|neck|upperleg|lowerleg|foot|toe)/.test(b[0])), J = n => META.bones.find(b => b[0] === n)[2], y0 = J('root')[1] - .06, y1 = J('upperarm01.L')[1] + .01, R = new Float32Array(NY * NA), zc = J('spine03')[2] + .02;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i), j = Math.floor((y - y0) / (y1 - y0) * NY); if (j < 0 || j >= NY) continue; let a = 0, s = 0; for (const [k, w] of [[I.getX(i), W.getX(i)], [I.getY(i), W.getY(i)], [I.getZ(i), W.getZ(i)], [I.getW(i), W.getW(i)]]) { s += w; if (arm[k]) a += w; } if (a > .35 * s) continue; const x = P.getX(i), z = P.getZ(i) - zc, q = Math.floor(((Math.atan2(x, z) / TAU) % 1 + 1) % 1 * NA); R[j * NA + q] = Math.max(R[j * NA + q], Math.hypot(x, z)); }
  for (let t = 0; t < 4; t++) for (let j = 0; j < NY; j++) for (let q = 0; q < NA; q++) if (!R[j * NA + q]) { const v = [R[j * NA + (q + 1) % NA], R[j * NA + (q + NA - 1) % NA], R[Math.min(NY - 1, j + 1) * NA + q], R[Math.max(0, j - 1) * NA + q]].filter(x => x > 0); if (v.length) R[j * NA + q] = v.reduce((a, b) => a + b) / v.length; }
  const S = R.slice(); for (let j = 0; j < NY; j++) for (let q = 0; q < NA; q++) { let a = 0, n = 0; for (let dj = -1; dj <= 1; dj++) for (let dq = -1; dq <= 1; dq++) { const jj = clamp(j + dj, 0, NY - 1), w = (dj ? 1 : 2) * (dq ? 1 : 2); a += w * R[jj * NA + (q + dq + NA) % NA]; n += w; } S[j * NA + q] = a / n; }
  return { S, y0, y1, zc };
}

export function createHull(fig) {
  const { META, B, rest, root } = fig, key = fig.file + '|' + META.kh; let H = kept.get(key); if (!H) kept.set(key, H = measure(META, fig.meshes.body.geometry)); const { S, y0, y1, zc } = H, hipY = rest('root').y, U = { n: 'spine02', r: rest('spine02'), q: new Q(), p: new V3() }, D = { n: 'root', r: rest('root'), q: new Q(), p: new V3() }, inv = new THREE.Matrix4(), rq = new Q(), a = new V3(), b = new V3(), out = new V3();
  const radius = (y, x, z) => { const j = clamp((y - y0) / (y1 - y0) * NY - .5, 0, NY - 1.001), q = ((Math.atan2(x, z) / TAU) % 1 + 1) % 1 * NA - .5, j0 = Math.floor(j), u = j - j0, q0 = Math.floor(q), v = q - q0, g = (jj, qq) => S[jj * NA + (qq + NA) % NA]; return (g(j0, q0) * (1 - v) + g(j0, q0 + 1) * v) * (1 - u) + (g(j0 + 1, q0) * (1 - v) + g(j0 + 1, q0 + 1) * v) * u; };
  const T = {
    /** where the trunk is now; call before asking */ sync() { inv.copy(root.matrixWorld).invert(); root.getWorldQuaternion(rq).invert(); for (const c of [U, D]) { B[c.n].getWorldPosition(c.p).applyMatrix4(inv); B[c.n].getWorldQuaternion(c.q).premultiply(rq); } },
    /** how a point must move to be `m` metres clear of the cloth; returns how deep it was */
    push(p, m, to) { to.set(0, 0, 0); let deep = 0; const k = ss(hipY + .02, hipY + .24, p.y); for (const [c, w] of [[U, k], [D, 1 - k]]) { if (w < .01) continue; a.copy(p).sub(c.p).applyQuaternion(rq.copy(c.q).invert()).add(c.r); const fade = ss(y1 + .06, y1 - .03, a.y) * ss(y0 - .10, y0, a.y); if (!fade) continue; b.set(a.x, 0, a.z - zc); const r = b.length() || 1e-4, d = (radius(a.y, b.x, b.z) + m - r) * fade; if (d <= 0) continue; to.addScaledVector(b.multiplyScalar(d / r).applyQuaternion(c.q), w); deep += d * w; } return deep; },
    /** the point of the cloth at a height of the uncut figure and an angle from the front (radians, towards the left hand), in the world, and which way it faces */
    at(y, ang, lift, normal) { const c = y > hipY + .13 ? U : D, sx = Math.sin(ang), sz = Math.cos(ang), r = radius(y, sx, sz) + lift; out.set(sx * r, y, sz * r + zc).sub(c.r).applyQuaternion(c.q).add(c.p).applyMatrix4(root.matrixWorld); normal?.set(sx, 0, sz).applyQuaternion(c.q).applyQuaternion(root.getWorldQuaternion(rq)); return out.clone(); },
  };
  return T;
}
