// Whatever stands between the eye and Íris turns see-through as a whole: a tree, the house, the well. Every object is known here by a coarse
// block model of its shape. A few lines are drawn from her body towards the eye, and what enough of them run into is taken out of the ordinary
// drawing and drawn like glass instead.
import * as THREE from 'three';
import { paintMat } from './props.js';
import { GLASS } from '../engine/ink.js';
const V3 = THREE.Vector3, H = .2, SLOTS = 12, CLEAR = .27, clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** The blocks a shape fills: for each triangle those it runs through. */
function blocks(P, I) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const i of I) for (let k = 0; k < 3; k++) { const v = P[i * 3 + k]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
  const n = lo.map((v, k) => Math.floor((hi[k] - v) / H) + 1), full = new Uint8Array(n[0] * n[1] * n[2]), first = new Int32Array(I.length / 3), at = (x, y, z) => (Math.min(n[1] - 1, Math.floor((y - lo[1]) / H)) * n[2] + Math.min(n[2] - 1, Math.floor((z - lo[2]) / H))) * n[0] + Math.min(n[0] - 1, Math.floor((x - lo[0]) / H));
  for (let t = 0; t < I.length; t += 3) { const [a, b, c] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3], len = (p, q) => Math.hypot(P[p] - P[q], P[p + 1] - P[q + 1], P[p + 2] - P[q + 2]), m = Math.max(1, Math.ceil(Math.max(len(a, b), len(b, c), len(a, c)) / (H * .8)));
    first[t / 3] = at(P[a], P[a + 1], P[a + 2]); for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const u = i / m, v = j / m, w = 1 - u - v; full[at(P[a] * w + P[b] * u + P[c] * v, P[a + 1] * w + P[b + 1] * u + P[c + 1] * v, P[a + 2] * w + P[b + 2] * u + P[c + 2] * v)] = 1; } }
  return { lo, hi, n, full, first };
}
/** Numbers the pieces that do not touch one another. */
function pieces({ n, full }) { const [X, Y, Z] = n, T = new Uint16Array(full.length); let k = 0; const st = []; for (let s = 0; s < full.length; s++) { if (!full[s] || T[s]) continue; T[s] = ++k; st.push(s); while (st.length) { const o = st.pop(), x = o % X, z = Math.floor(o / X) % Z, y = Math.floor(o / X / Z); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const x2 = x + a, y2 = y + b, z2 = z + c; if (x2 < 0 || y2 < 0 || z2 < 0 || x2 >= X || y2 >= Y || z2 >= Z) continue; const q = (y2 * Z + z2) * X + x2; if (full[q] && !T[q]) { T[q] = k; st.push(q); } } } } return [T, k]; }

export function createVeil(env, scene) {
  env.off = { value: new Array(SLOTS).fill(-1) }; const solids = [], herds = [], links = new Map(), shown = []; let nextId = 1, wait = 0;
  // the glass panes: first the depth alone, so that nothing shines through itself, then the colour
  const panes = Array.from({ length: SLOTS }, (_, i) => { const veil = { value: 1 }, own = { glow: env.lit, veil }, skin = paintMat(env, { own, ghost: 2 }), deep = paintMat(env, { own, ghost: 1 }); Object.assign(skin, GLASS); deep.transparent = true; deep.colorWrite = false; deep.polygonOffset = true; deep.polygonOffsetFactor = deep.polygonOffsetUnits = 1; const L = [deep, skin].map((mat, k) => { const m = new THREE.Mesh(new THREE.BufferGeometry(), mat); m.renderOrder = 40 + i * 2 + k; m.matrixAutoUpdate = m.matrixWorldAutoUpdate = false; m.frustumCulled = false; m.receiveShadow = true; m.visible = false; scene.add(m); return m; }); return { L, veil, of: null }; });
  const p = new V3(), d = new V3(), q = new V3(), e = new V3(), side = new V3(), inv = new THREE.Matrix4(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new V3(0, 1, 0), S = new V3(), T = new V3();
  /** Does a line from q along e (in the object's own measure) run into it? */
  const hits = (G, only) => { const { lo, hi, n, full } = G; let a = 0, b = 1e9; const s = [q.x, q.y, q.z], r = [e.x, e.y, e.z]; for (let k = 0; k < 3; k++) { if (Math.abs(r[k]) < 1e-6) { if (s[k] < lo[k] || s[k] > hi[k]) return false; continue; } const u = (lo[k] - s[k]) / r[k], v = (hi[k] - s[k]) / r[k]; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } if (a >= b) return false; const st = H * .6 / Math.hypot(...r); for (let t = a + 1e-4; t < b; t += st) { const x = Math.floor((s[0] + r[0] * t - lo[0]) / H), y = Math.floor((s[1] + r[1] * t - lo[1]) / H), z = Math.floor((s[2] + r[2] * t - lo[2]) / H); if (x < 0 || y < 0 || z < 0 || x >= n[0] || y >= n[1] || z >= n[2]) continue; const o = (y * n[2] + z) * n[0] + x; if (only ? G.tag[o] === only : full[o]) return true; } return false; };
  const BODY = []; for (const y of [.22, .55, .88, 1.2, 1.5]) for (const s of [-.15, 0, .15]) BODY.push([y, s]);
  /** Which share of her does it hide? */
  const hides = (G, only, m) => { inv.copy(m).invert(); e.copy(d).transformDirection(inv).multiplyScalar(1 / m.getMaxScaleOnAxis()); let c = 0; for (const [y, s] of BODY) { q.copy(p).addScaledVector(side, s).setY(p.y + y).addScaledVector(d, .30).applyMatrix4(inv); if (hits(G, only)) c++; } return c / BODY.length; };
  const seen = m => { for (; m; m = m.parent) if (!m.visible) return false; return true; };
  const place = (o, m) => m.compose(T.set(o.x, o.y, o.z), Q.setFromAxisAngle(UP, o.ry), S.setScalar(o.s));

  const V = {
    /** A mesh made of one or more things (js/props.js, Kit). Things lower than `min` never hide her. */
    solid(mesh, { min = .75 } = {}) { const g = mesh.geometry, P = g.attributes.position.array, I = g.index.array, G = blocks(P, I), [tag, k] = pieces(G); G.tag = tag; const base = nextId; nextId += k; const oid = new Float32Array(P.length / 3), tris = Array.from({ length: k + 1 }, () => []), top = new Float32Array(k + 1).fill(-1e9); for (let t = 0; t < I.length; t += 3) { const c = tag[G.first[t / 3]]; for (let j = 0; j < 3; j++) { const i = I[t + j]; oid[i] = base + c - 1; tris[c].push(i); top[c] = Math.max(top[c], P[i * 3 + 1]); } } g.setAttribute('oid', new THREE.BufferAttribute(oid, 1)); for (let c = 1; c <= k; c++) if (top[c] >= min) solids.push({ mesh, G, only: c, id: base + c - 1, tris: tris[c], a: 1, want: false, hold: 0 }); return mesh; },
    /** Copies drawn by a Bando; mute: they only follow others. */
    herd(bando, mute = false) { const g = bando.m.geometry, h = { bando, mute, G: mute ? null : blocks(g.attributes.position.array, g.index.array), geo: g }; herds.push(h); return h; },
    /** The thing in a mesh that stands at this spot. */
    at: (mesh, x, z) => solids.find(({ mesh: m, only, G: { lo, n, tag } }) => { if (m !== mesh) return false; const u = Math.floor((x - lo[0]) / H), w = Math.floor((z - lo[2]) / H); for (let y = 0; y < n[1]; y++) if (tag[(y * n[2] + w) * n[0] + u] === only) return true; return false; }),
    /** b goes wherever a goes. */
    link(a, b) { links.set(a, [...(links.get(a) || []), b]); },
    shown,
    /** eye: the camera; at: where she stands; on: false brings everything back. */
    update(dt, eye, at, on) {
      p.copy(at); d.copy(eye.position).sub(p).setY(eye.position.y - .8).normalize(); side.set(d.z, 0, -d.x).normalize();
      if (--wait <= 0 || !on) { wait = 4; const far = 16;
        for (const o of shown) o.want = false; const mark = (o, share) => { if (share >= (o.a < 1 ? .12 : .30)) { o.want = true; o.hold = .25; if (!shown.includes(o)) shown.push(o); } };
        if (on) { for (const o of solids) if (seen(o.mesh)) { o.mesh.updateWorldMatrix(true, false); mark(o, hides(o.G, o.only, o.mesh.matrixWorld)); }
          for (const h of herds) if (!h.mute && seen(h.bando.home || h.bando.m.parent)) for (const o of h.bando.L) { if (o.off || Math.abs(o.x - p.x) > far || Math.abs(o.z - p.z) > far || (o.x - p.x) * d.x + (o.z - p.z) * d.z < -2.5) continue; o.a ??= 1; o.herd = h; mark(o, hides(h.G, 0, place(o, M))); }
          // some things go together: the porch and the house, the wheel and the windmill, a tree and its fruit
          for (const o of [...shown]) if (o.want) for (const b of [...(links.get(o) || []), ...(links.get(o.mesh) || [])]) { if (b.isMesh) { if (seen(b)) for (const s of solids) if (s.mesh === b) mark(s, 1); } else if (b.h) { b.o.a ??= 1; b.o.herd = b.h; mark(b.o, 1); } else mark(b, 1); } } }
      for (let i = shown.length; i--;) { const o = shown[i]; if (!o.want && (o.hold -= dt) > 0) continue; o.a = clamp(o.a + (o.want ? -dt / .16 : dt / .22) * (1 - CLEAR), CLEAR, 1); if (o.a >= 1 && !o.want) { shown.splice(i, 1); if (o.herd) { o.veil = false; o.herd.bando.dirty = true; } } }
      for (let i = 0; i < SLOTS; i++) { const n = panes[i], o = shown[i]; n.L[0].castShadow = !!o?.herd; env.off.value[i] = o?.mesh ? o.id : -1; for (const m of n.L) m.visible = !!o; if (!o) { n.of = null; continue; } n.veil.value = o.a; if (n.of !== o) { n.of = o; if (o.herd) { if (!o.veil) { o.veil = true; o.herd.bando.dirty = true; } } else if (!o.geo) { const g = o.mesh.geometry; o.geo = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'pa', 'pb']) o.geo.setAttribute(k, g.attributes[k]); o.geo.setIndex(o.tris); } for (const m of n.L) m.geometry = o.herd ? o.herd.geo : o.geo; } if (o.herd) place(o, M); else { o.mesh.updateWorldMatrix(true, false); M.copy(o.mesh.matrixWorld); } for (const m of n.L) { m.matrix.copy(M); m.matrixWorld.copy(M); } } },
    solids, herds };
  return env.veil = V;
}
