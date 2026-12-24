// Films conversations. Íris and the other person stand face to face, and the camera cuts between a wide picture of both,
// one over the shoulder and close-ups of whoever speaks, always from the same side of the line between them.
import * as THREE from 'three';
import { BODY } from './nav.js';
const V3 = THREE.Vector3, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const TENSE = ['suspicious', 'surprised', 'nervous', 'angry', 'sad'];

export function createDirector(W, { calm = false, lift = () => 0 } = {}) {
  const A = new V3(), B = new V3(), u = new V3(), n = new V3(), dir = new V3(), S = {}; let him = null, me = null, now = null, last = '', count = 0, wait = null, T = new Float32Array(9 * 4096), nT = 0;
  const D = { on: false, get shot() { return now?.name; } };
  /** how much of the way from a to b is free of furniture and walls, 0 to 1 */
  const open = (a, b) => {
    dir.subVectors(b, a); const l = dir.length(), far = l + .12; dir.divideScalar(l); const { x: dx, y: dy, z: dz } = dir; let hit = far;
    for (let i = 0; i < nT * 9; i += 9) { const ax = T[i], ay = T[i + 1], az = T[i + 2], px = T[i + 3] - ax, py = T[i + 4] - ay, pz = T[i + 5] - az, qx = T[i + 6] - ax, qy = T[i + 7] - ay, qz = T[i + 8] - az, hx = dy * qz - dz * qy, hy = dz * qx - dx * qz, hz = dx * qy - dy * qx, det = px * hx + py * hy + pz * hz; if (Math.abs(det) < 1e-12) continue;
      const f = 1 / det, sx = a.x - ax, sy = a.y - ay, sz = a.z - az, v = f * (sx * hx + sy * hy + sz * hz); if (v < 0 || v > 1) continue; const kx = sy * pz - sz * py, ky = sz * px - sx * pz, kz = sx * py - sy * px, w = f * (dx * kx + dy * ky + dz * kz); if (w < 0 || v + w > 1) continue; const t = f * (qx * kx + qy * ky + qz * kz); if (t > .02 && t < hit) hit = t; }
    return hit < far ? clamp((hit - .12) / l, 0, 1) : 1; };
  /** Puts aside the piece of the room around the conversation: looking through all of it for every shot would stall a phone. */
  function gather(P) {
    nT = 0; const lo = [P.x - 3.7, .85, P.z - 3.7], hi = [P.x + 3.7, 2.6, P.z + 3.7]; let V = new Float32Array(0);
    W.room.group.updateMatrixWorld(true); W.room.group.traverseVisible(m => { if (!m.isMesh || m.renderOrder) return; const g = m.geometry, p = g.attributes.position, I = g.index?.array, e = m.matrixWorld.elements, n = p.count; if (V.length < n * 3) V = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); for (let k = 0; k < 3; k++) V[i * 3 + k] = e[k] * x + e[4 + k] * y + e[8 + k] * z + e[12 + k]; }
      for (let i = 0, c = I ? I.length : n; i < c; i += 3) { const a = (I ? I[i] : i) * 3, b = (I ? I[i + 1] : i + 1) * 3, d = (I ? I[i + 2] : i + 2) * 3; let out = false; for (let k = 0; k < 3 && !out; k++) out = V[a + k] < lo[k] && V[b + k] < lo[k] && V[d + k] < lo[k] || V[a + k] > hi[k] && V[b + k] > hi[k] && V[d + k] > hi[k]; if (out) continue;
        if ((nT + 1) * 9 > T.length) { const L = new Float32Array(T.length * 2); L.set(T); T = L; } for (let k = 0; k < 3; k++) { T[nT * 9 + k] = V[a + k]; T[nT * 9 + 3 + k] = V[b + k]; T[nT * 9 + 6 + k] = V[d + k]; } nT++; } });
  }

  /** Finds a place for Íris in front of the person and turns both to each other. False when there is none. */
  D.begin = p => {
    him = p.actor; me = W.player; const nav = W.room.nav; if (!nav || p.pose === 'sleep' || p.seated) return false; gather(him.root.position);
    const P = him.root.position, here = Math.atan2(me.root.position.x - P.x, me.root.position.z - P.z), home = p.yaw * Math.PI / 180, L = []; for (const r of [1.10, 1.22, 1.36, 1.0]) for (let k = -5; k <= 5; k++) { const a = home + k * .22; L.push([Math.abs(k) * .5 + Math.abs(wrap(a - here)) * .35 + Math.abs(r - 1.12) * 4, P.x + Math.sin(a) * r, P.z + Math.cos(a) * r]); } L.sort((a, b) => a[0] - b[0]);
    him.root.updateMatrixWorld(true); him.head(A); const spot = L.find(([, x, z]) => nav.room(x, z) >= BODY + .02 && open(A, B.set(x, 1.5 * me.fig.kh, z)) === 1); if (!spot) return false; const [, x, z] = spot, h = Math.atan2(P.x - x, P.z - z);
    me.place(x, 0, z, h); me.speed = 0; me.turn = 0; him.heading = home + clamp(wrap(h + Math.PI - home), -.75, .75); him.root.rotation.y = him.heading; me.root.visible = true; for (const a of [me, him]) for (let i = 0; i < 20; i++) a.update(1 / 60, a === me ? him.head() : me.head()); plan(); lamp(true); D.on = true; count = 0; last = ''; now = null; return true;
  };
  // where the camera may stand; what is in the way pulls it closer or strikes the picture from the list
  function plan() {
    him.head(A); me.head(B); A.y -= .02; B.y -= .02; u.subVectors(B, A).setY(0).normalize(); let best = null; const mid = A.clone().lerp(B, .5);
    for (const s of [1, -1]) { n.set(u.z * s, 0, -u.x * s); const at = (o, a, b, y) => o.clone().addScaledVector(u, a).addScaledVector(n, b).setY(o.y + y);
      const L = { wide: [at(mid, .16, 2.25, .02), at(mid, 0, 0, -.17), 34], wide2: [at(mid, .85, 1.75, .14), at(mid, -.05, 0, -.15), 34], // both of them
        over: [at(B, .60, .40, .07), at(A, .10, .06, -.09), 33], overMe: [at(A, -.60, .40, .09), at(B, -.10, .06, -.09), 33], // past a shoulder
        him: [at(A, .92, .40, .02), at(A, 0, 0, -.07), 27], me: [at(B, -.92, .40, .02), at(B, 0, 0, -.07), 27] };
      const [w, , h] = W.room.META.size, got = {}; let score = 0; for (const [k, [eye, look, fov]] of Object.entries(L)) { eye.x = clamp(eye.x, -w / 2 + .15, w / 2 - .15); const hz = W.room.META.size[1] / 2 - .15; eye.z = clamp(eye.z, -hz, hz); eye.y = Math.min(eye.y, h - .2); let f = open(look, eye); const need = k[0] === 'w' ? .62 : .80; if (f < need) continue; const far = eye.clone(); if (f < 1) eye.lerpVectors(look, far, f);
        if (k[0] === 'w') { while (f >= .55 && (open(A, eye) < .96 || open(B, eye) < .96)) { f -= .08; eye.lerpVectors(look, far, f); } if (f < .55) continue; } // both faces, not one face and a curtain
        got[k] = { name: k, eye, look, fov: fov * (f < 1 ? 1 + (1 - f) * .8 : 1) }; score += k[0] === 'w' ? 1.5 * f : f; }
      if (!best || score > best.score + .01) best = { score, got }; }
    for (const k in S) delete S[k]; Object.assign(S, best.got);
  }
  /** both faces get some light from the side the camera is on, whatever the lamps of the room do */
  function lamp(on) { const e = S.wide || S.wide2 || S.him || S.over; if (!on || !e) { if (him) him.lit = null; if (me) me.lit = null; return; } const v = e.eye.clone().sub(A.clone().lerp(B, .5)); v.y = Math.max(v.y, .35 * v.length()); him.lit = me.lit = v.normalize(); }
  const pick = (...L) => L.map(k => S[k]).find(Boolean) || Object.values(S)[0];
  function cut(s, push = .05, k = 0) { if (!s) return; now = { ...s, t: 0, push: calm ? 0 : push, eye0: s.eye.clone() }; last = s.name; const up = lift(); W.cam.shot(s.eye, s.look, s.fov * (s.name[0] === 'w' && W.cam.s.wantSide ? 1.28 : 1), up, k || 6); /* the text takes half the picture on a phone */ if (!k) W.cam.snap(); }
  /** Someone says a line that lasts `sec` seconds. */
  D.line = (who, mood, sec = 3) => {
    if (!D.on) return; wait = null; count++; const mine = who === 'iris', face = mine ? 'me' : 'him', over = mine ? 'overMe' : 'over';
    if (count === 1) { cut(pick('wide', 'wide2', over), .07); if (sec > 3.4) wait = [Math.min(2.6, sec * .45), () => cut(pick(over, face), .06)]; return; } // first of all, where we are
    if (TENSE.includes(mood)) return cut(pick(face, over), .20); // and in we go, slowly
    if (last === face || last === over) { if (count % 5 === 0) return cut(pick('wide2', 'wide', face), .06); return cut(pick(last === face ? over : face), .07); }
    cut(pick(count % 2 ? face : over, face), .07); if (sec > 6) wait = [sec * .55, () => cut(pick(now.name === face ? over : face), .08)];
  };
  D.end = () => { lamp(false); D.on = false; now = wait = null; };
  D.cut = (name, push, k) => cut(S[name], push, k); D.shots = S;
  D.update = dt => { if (!D.on || !now) return; now.t += dt; if (wait && now.t > wait[0]) { const f = wait[1]; wait = null; f(); } if (now.push) { const v = now.push * (1 - Math.exp(-now.t / 4.5)); W.cam.s.tEye.lerpVectors(now.eye0, now.look, v); } };
  return D;
}
