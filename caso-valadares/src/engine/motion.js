// Procedural walk/run with feet locked to the ground (two-bone IK), poses, expressions, idle life, and verlet cloth.
import * as THREE from 'three';
import { close } from './grip.js';
import { POSES } from './poses.js';
import { createFace } from './face.js';
import { soles } from './ground.js';
const V3 = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, TAU = PI * 2;
const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const X = new V3(1, 0, 0), Y = new V3(0, 1, 0), Z = new V3(0, 0, 1);
const q1 = new Q(), q2 = new Q(), q3 = new Q(), e1 = new THREE.Euler();
const lerpTab = (xs, ys, x) => { let i = 0; while (i < xs.length - 2 && x > xs[i + 1]) i++; const t = clamp((x - xs[i]) / (xs[i + 1] - xs[i]), 0, 1), u = t * t * (3 - 2 * t); return mix(ys[i], ys[i + 1], u); };

/** What a scene asks of a body on top of its pose: the hips go (x, y, z) and turn, the back bends, the head answers, the shoulders rise. */
const QUIET = Object.freeze({ x: 0, y: 0, z: 0, pitch: 0, yaw: 0, roll: 0, bend: 0, twist: 0, side: 0, hp: 0, hy: 0, hr: 0, sh: 0 });

const FINGERS = [1, 2, 3, 4, 5].flatMap(i => [1, 2, 3].map(j => `finger${i}-${j}.R`));

export function createMotion(ch) {
  let jx = 0, jv = 0;
  const { B, rest, META, bones, kh } = ch; const L = {}, knuckle = {}, thumb = {};
  for (const s of ['L', 'R']) {
    const hip = rest('upperleg01.' + s), knee = rest('lowerleg01.' + s), ank = rest('foot.' + s), ball = rest('toe2-1.' + s);
    L[s] = { hip, knee, ank, ball: new V3(ball.x, 0, ball.z), heel: new V3(ank.x, 0, ank.z - .045), a: knee.clone().sub(hip), b: ank.clone().sub(knee), sg: s === 'L' ? 1 : -1 };
  }
  const rootRest = rest('root'), hipOff = { L: L.L.hip.clone().sub(rootRest), R: L.R.hip.clone().sub(rootRest) };
  let shrug = 0; const st = { phase: 0, run: 0, move: 0, t: 0, blink: 2, look: new V3(), lookW: 0, lift: .032, breath: 0 };
  const setE = (b, x, y, z) => { if (B[b]) B[b].quaternion.setFromEuler(e1.set(x, y, z, 'YXZ')); };

  let narrow = 0; // a long skirt or a buttoned coat: shorter steps, and more of them
  function footTarget(leg, p, run, amt, out) {
    const st1 = mix(.61, .36, run), cyc = mix(1.30, 2.35, run) * kh * amt * (1 - .40 * narrow * mix(.45, 1, run)), A = cyc * st1 / 2; let z, pitch, lift = 0, toe = 0;
    if (p < st1) { const u = p / st1; z = A - 2 * A * u; pitch = u < .16 ? mix(-mix(20, 6, run), 0, ss(0, .16, u)) : u > .52 ? mix(0, mix(46, 52, run), Math.pow((u - .52) / .48, 1.5)) : 0; toe = pitch > 0 ? Math.min(pitch, 38) : 0; }
    else { const u = (p - st1) / (1 - st1), e = u - Math.sin(TAU * u) / TAU * .85; z = mix(-A, A, e); lift = Math.sin(PI * Math.pow(u, .85)) * mix(.055, .16, run) + mix(0, .10, run) * Math.pow(Math.sin(PI * Math.min(1, u * 1.25)), 2) * (1 - u); pitch = lerpTab([0, .22, .62, .92, 1], [mix(46, 52, run), mix(58, 82, run), mix(12, 20, run), -mix(18, 6, run), -mix(20, 6, run)], u); toe = u < .25 ? mix(38, 0, u / .25) : 0; }
    pitch *= amt * (1 - .30 * narrow * run); toe *= amt; lift *= amt * (1 - .50 * narrow * run); const r = pitch * PI / 180, pv = pitch > 0 ? leg.ball : leg.heel; const dy = leg.ank.y - pv.y, dz = leg.ank.z - pv.z, c = Math.cos(r), s = Math.sin(r);
    out.y = dy * c - dz * s + lift; out.z = pv.z + dy * s + dz * c - leg.ank.z + z; out.pitch = r; out.lift = lift; out.toe = toe * PI / 180; return out;
  }
  const tgt = { L: {}, R: {} }, w = new V3(), k1 = new V3(), a1 = new V3(), pole = new V3(), bodyQ = new Q(), rp = new V3();
  // ---- steps in any direction: a foot stays where it was put down in the world until its turn comes, then goes to where the body will be ----
  function tread(dt) {
    const R = st.tread, p = ch.root.position, yaw = ch.root.rotation.y, want = (s, x, z, a, o) => { const g = L[s], c = Math.cos(a), n = Math.sin(a), lx = g.ank.x * (R.wide ?? .76), lz = g.ank.z; o.x = x + lx * c + lz * n; o.z = z - lx * n + lz * c; o.a = a; return o; };
    if (!R.L) { for (const s of ['L', 'R']) { const c = want(s, p.x, p.z, yaw, {}); R[s] = { ...c, f: { ...c }, to: { ...c }, u: 1, d: 0 }; } R.px = p.x; R.pz = p.z; R.pa = yaw; R.vx = R.vz = R.va = 0; R.side = R.first || 'L'; R.t = R.at || 0; }
    if (dt > 0) { const k = 1 - Math.exp(-dt * 10); let da = yaw - R.pa; da -= TAU * Math.round(da / TAU); R.vx += ((p.x - R.px) / dt - R.vx) * k; R.vz += ((p.z - R.pz) / dt - R.vz) * k; R.va += (da / dt - R.va) * k; } R.px = p.x; R.pz = p.z; R.pa = yaw;
    const sw = R.P * .82; R.t += dt; while (R.t >= R.P) { R.t -= R.P; R.side = R.side === 'L' ? 'R' : 'L'; const o = R[R.side], h = sw + (2 * R.P - sw) * .5, to = want(R.side, p.x + R.vx * h, p.z + R.vz * h, yaw + R.va * h, {}); let da = to.a - o.a; da -= TAU * Math.round(da / TAU); const d = Math.hypot(to.x - o.x, to.z - o.z) + Math.abs(da) * .12; if (d > .03 || R.mark) { o.f = { x: o.x, z: o.z, a: o.a }; to.a = o.a + da; o.to = to; o.u = 0; o.d = d; } }
    R.on = 0; for (const s of ['L', 'R']) { const o = R[s], g = L[s], f = tgt[s]; let up = 0; if (o.u < 1) { o.u = Math.min(1, o.u + dt / sw); const e = o.u * o.u * (3 - 2 * o.u); o.x = mix(o.f.x, o.to.x, e); o.z = mix(o.f.z, o.to.z, e); o.a = mix(o.f.a, o.to.a, e); up = Math.sin(PI * o.u); R.on = (s === 'L' ? -1 : 1) * up; }
      const dx = o.x - p.x, dz = o.z - p.z, c = Math.cos(yaw), n = Math.sin(yaw), high = up * (R.lift ?? .035) * Math.min(1, .4 + o.d * 3); f.x = dx * c - dz * n; f.z = dx * n + dz * c; f.y = g.ank.y + high; f.lift = high; f.yaw = o.a - yaw; f.pitch = up * .42 * (1 - o.u) * Math.min(1, .3 + o.d * 3); f.toe = f.pitch * .8; }
    return R.on;
  }
  // whatever the step does, the sole ends up on the floor: lifted out of rugs, boards and kerbs, or lowered onto them while it carries weight
  const SOLE = soles(ch), fq = new Q(), tq = new Q(), P0 = new V3(), P1 = new V3();
  function plant(s, weight) {
    const g = L[s], f = tgt[s], F = ch.floor, y = ch.root.position.y, yaw = ch.root.rotation.y, cs = Math.cos(yaw), sn = Math.sin(yaw); fq.setFromAxisAngle(Y, g.sg * .05 + (f.yaw || 0)).multiply(q1.setFromAxisAngle(X, f.pitch)); tq.setFromAxisAngle(X, -f.toe); let gap = 9;
    for (const o of SOLE[s]) { P0.copy(o.p); if (o.toe > .02) { P1.copy(o.p).sub(o.at).applyQuaternion(tq).add(o.at); P0.lerp(P1, o.toe); } P0.sub(g.ank).applyQuaternion(fq); const lx = P0.x + f.x, lz = P0.z + f.z, h = F ? F(ch.root.position.x + lx * cs + lz * sn, ch.root.position.z - lx * sn + lz * cs) : 0; gap = Math.min(gap, y + P0.y + f.y - h); }
    if (gap < 9) f.y += gap < 0 ? -gap : -Math.min(gap, .06) * weight; f.y += .0012;
  }
  /** The hips are as high as the leg that carries them allows: nearly straight. Without this every step would end in a crouch. */
  const need = s => { const g = L[s], f = tgt[s], h = P1.copy(hipOff[s]).applyQuaternion(bodyQ).add(rp), l = (g.a.length() + g.b.length()) * .9962, d2 = l * l - (f.x - h.x) ** 2 - (f.z - h.z) ** 2; return f.y + Math.sqrt(Math.max(.01, d2)) - h.y; };
  function carry(dt, k, dip) { let c = 9; for (const s of ['L', 'R']) c = Math.min(c, need(s) + ss(0, .02, tgt[s].lift) * .10); c = clamp(c, -.12, .035); st.carry = st.carry === undefined || !dt ? c : st.carry + (c - st.carry) * (1 - Math.exp(-dt * 18)); st.rise = (Math.min(st.carry, c + .012) + dip) * k; rp.y += st.rise; B.root.position.copy(rp); } /* `rise`: the hands of every pose go up and down with the body */
  function solveLeg(s) {
    const g = L[s], f = tgt[s]; const h = hipOff[s].clone().applyQuaternion(bodyQ).add(rp); const T = w.set(f.x, f.y, f.z).sub(h); const l1 = g.a.length(), l2 = g.b.length(); let d = T.length(); const mx = (l1 + l2) * .9985; if (d > mx) { T.multiplyScalar(mx / d); d = mx; }
    const dir = T.clone().normalize(), ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1); { const y = g.sg * .10 + (f.yaw || 0) * .7 + e1.y * .3; pole.set(Math.sin(y), 0, Math.cos(y)); } pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    k1.copy(dir).multiplyScalar(l1 * ca).addScaledVector(pole, l1 * Math.sqrt(1 - ca * ca)); a1.copy(T).sub(k1);
    const up = frame(g.a, Z, k1, pole, new Q()), lo = frame(g.b, Z, a1, pole, new Q()); const pq = bodyQ.clone().multiply(B['pelvis.' + s].quaternion);
    B['upperleg01.' + s].quaternion.copy(pq.clone().invert().multiply(up)); B['lowerleg01.' + s].quaternion.copy(up.clone().invert().multiply(lo)); q1.setFromAxisAngle(X, f.pitch); q2.setFromAxisAngle(Y, g.sg * .05 + (f.yaw || 0)); q3.multiplyQuaternions(q2, q1); B['foot.' + s].quaternion.copy(lo.clone().invert().multiply(q3));
    for (let i = 1; i <= 5; i++) setE(`toe${i}-1.${s}`, -f.toe + st.toeIdle * Math.sin(st.t * .9 + i * .6) * .10, 0, 0);
  }
  const m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4();
  function basis(d, ref, m) { const y = d.clone().normalize().negate(), z = ref.clone().addScaledVector(y, -ref.dot(y)).normalize(), x = new V3().crossVectors(y, z); return m.makeBasis(x, y, z); }
  function frame(d0, r0, d, r, out) { basis(d0, r0, m1); basis(d, r, m2); return out.setFromRotationMatrix(m2.multiply(m1.transpose())); }

  // ---- cloth chains ----
  const chains = META.chains.map(c => { const J = c.bones.map(i => new V3(...META.bones[i][2])).concat(new V3(...c.tip)); return { ...c, J, par: META.bones[c.bones[0]][1], seg: J.slice(1).map((p, i) => p.clone().sub(J[i])), p: J.map(j => j.clone()), v: J.map(j => j.clone()), out: new V3(J[3].x, 0, J[3].z - .035).normalize() }; });
  const coat = chains.filter(c => c.kind === 'coat'); let clothReady = false; const wm = new THREE.Matrix4(), rq = new Q(), acc = new V3(), tmp = new V3(), tmp2 = new V3();
  const caps = () => ['L', 'R'].flatMap(s => { const h = B['upperleg01.' + s].getWorldPosition(new V3()), k = B['lowerleg01.' + s].getWorldPosition(new V3()), a = B['foot.' + s].getWorldPosition(new V3()); const e = B['lowerarm01.' + s].getWorldPosition(new V3()), w = B['wrist.' + s].getWorldPosition(new V3()); return [[h, k, .112 * kh, .090 * kh], [k, a, .090 * kh, .078 * kh], [e, w, .050 * kh, .045 * kh]]; });
  function cloth(dt, wind) {
    const root = ch.root; root.updateMatrixWorld(true); const C = caps(); if (dt > .05) dt = .05; const n = Math.max(1, Math.ceil(dt / .011)), h = dt / n;
    for (const c of chains) {
      const pb = bones[c.par], inv = new V3(...META.bones[c.par][2]); wm.copy(pb.matrixWorld); pb.matrixWorld.decompose(tmp, rq, tmp2); c.q = rq.clone(); c.anchor = c.J[0].clone().sub(inv).applyMatrix4(wm); c.rest = [c.anchor]; for (let i = 0; i < 3; i++) c.rest.push(c.rest[i].clone().add(c.seg[i].clone().applyQuaternion(rq))); c.outW = c.out.clone().applyQuaternion(rq);
      if (!clothReady) c.p.forEach((p, i) => { p.copy(c.rest[i]); c.v[i].copy(p); }); c.a0 = c.p[0].clone();
    }
    clothReady = true;
    for (let it = 1; it <= n; it++) {
      for (const c of chains) {
        c.p[0].lerpVectors(c.a0, c.anchor, it / n); const isC = c.kind === 'coat', damp = Math.pow(isC ? .10 : .06, h);
        for (let i = 1; i < 4; i++) { acc.set(wind.x, -9.8, wind.z).multiplyScalar(1); const p = c.p[i], v = c.v[i]; tmp.subVectors(p, v).multiplyScalar(damp); v.copy(p); p.add(tmp).addScaledVector(acc, h * h); const kst = 1 - Math.pow(isC ? [.02, .10, .22][i - 1] : [.0008, .02, .06][i - 1], h * 3); tmp.copy(c.p[i - 1]).add(tmp2.copy(c.seg[i - 1]).applyQuaternion(c.q)); p.lerp(tmp, kst); }
      }
      for (let r = 0; r < 3; r++) {
        for (const c of chains) for (let i = 1; i < 4; i++) { const p = c.p[i], q = c.p[i - 1]; tmp.subVectors(p, q); const l = tmp.length() || 1e-5; p.copy(q).addScaledVector(tmp, c.seg[i - 1].length() / l);
          if (c.kind === 'coat') { for (const [a, b, r0, r1] of C) { tmp.subVectors(b, a); const t = clamp(tmp2.subVectors(p, a).dot(tmp) / tmp.lengthSq(), 0, 1); tmp2.copy(a).addScaledVector(tmp, t); const R = mix(r0, r1, t); tmp.subVectors(p, tmp2); const dd = tmp.length(); if (dd < R) { if (tmp.dot(c.outW) < 0) tmp.addScaledVector(c.outW, R); p.copy(tmp2).addScaledVector(tmp.normalize(), R); } } }
          else { tmp.subVectors(p, c.rest[i]); const o = tmp.dot(c.outW); if (o < 0) p.addScaledVector(c.outW, -o); }
          if (p.y < ch.root.position.y + .03) p.y = ch.root.position.y + .03; }
        for (let k = 0; k < coat.length; k++) { const a = coat[k], b = coat[(k + 1) % coat.length]; const front = Math.abs(a.out.x + b.out.x) < .05 && a.out.z > 0; for (let i = 1; i < 4; i++) { const L0 = a.J[i].distanceTo(b.J[i]); tmp.subVectors(b.p[i], a.p[i]); const d = tmp.length(); const lo = L0 * .55, hi = L0 * (front ? 2.4 - 1.25 * (ch.own.shut?.value || 0) : 1.12); const t = clamp(d, lo, hi); if (t !== d) { tmp.multiplyScalar((d - t) / d * .5); a.p[i].add(tmp); b.p[i].sub(tmp); } } }
      }
    }
    for (const c of chains) { let pq = c.q.clone(); for (let i = 0; i < 3; i++) { tmp.copy(c.seg[i]).applyQuaternion(pq).normalize(); tmp2.subVectors(c.p[i + 1], c.p[i]).normalize(); q1.setFromUnitVectors(tmp, tmp2); const wq = q1.multiply(pq); const b = bones[c.bones[i]]; b.quaternion.copy(q2.copy(pq).invert().multiply(wq)); pq = wq.clone(); } }
  }
  // ---- poses: arms reach for a point, bodies may sit ----
  let pose = null; const inv = new THREE.Matrix4(), rootQ = new Q(), sPos = new V3(), pq0 = new Q(), hq = new Q();
  const toLocal = (b, out) => b.getWorldPosition(out).applyMatrix4(inv), quatIn = (b, out) => b.getWorldQuaternion(out).premultiply(rootQ);
  const AR = {}; for (const s of ['L', 'R']) { const sh = rest('upperarm01.' + s), el = rest('lowerarm01.' + s), wr = rest('wrist.' + s), k3 = rest('finger3-1.' + s), k2 = rest('finger2-1.' + s), k5 = rest('finger5-1.' + s), sg = s === 'L' ? 1 : -1; const h0 = k3.clone().sub(wr).normalize(), n0 = new V3().crossVectors(k5.clone().sub(k2), h0).normalize(); if (n0.x * sg > 0) n0.negate(); AR[s] = { a: el.clone().sub(sh), b: wr.clone().sub(el), h0, n0, sg }; }
  const ARM = {}; for (const s of ['L', 'R']) ARM[s] = ['upperarm01', 'lowerarm01', 'wrist', ...[1, 2, 3, 4, 5].flatMap(i => [1, 2, 3].map(j => `finger${i}-${j}`))].map(n => B[n + '.' + s]).filter(Boolean);
  const hA = new V3(), hB = new V3(), hC = new V3(), eP = new V3(), wP = new V3(), e1b = new THREE.Euler(), turned = { L: { a: 0, new: true }, R: { a: 0, new: true } };
  function reach(s, o, share = 1) {
    const g = AR[s], ua = B['upperarm01.' + s], la = B['lowerarm01.' + s], wr = B['wrist.' + s]; inv.copy(ch.root.matrixWorld).invert(); ch.root.getWorldQuaternion(rootQ).invert(); toLocal(ua, sPos);
    const T = new V3(o.at[0] * g.sg, o.at[1], o.at[2]).multiplyScalar(kh); T.y += st.rise || 0; if (o.lift) T.y += o.lift * .006 * Math.sin(st.t * 1.55); const hull = ch.hull, hd = o.hand ? hA.set(o.hand[0] * g.sg, o.hand[1], o.hand[2]).normalize() : null;
    // neither the wrist nor the hand goes into the body
    if (hull) { hull.sync(); for (let i = 0; i < 2; i++) { hull.push(T, .030 * kh, hB); T.add(hB); if (hd) { hull.push(hC.copy(T).addScaledVector(hd, .085 * kh), .012 * kh, hB); T.add(hB); } } }
    // above the shoulder, and far across the chest, the shoulder itself goes along
    if (hull) { const cl = B['clavicle.' + s], d = hB.copy(T).sub(sPos).normalize(); let up = .34 * ss(-.15, .85, d.y), fw = .22 * ss(.55, 1, d.z) * ss(.5, .62, T.distanceTo(sPos) / kh) + .20 * ss(-.05, .5, -d.x * g.sg); up *= share; fw *= share; if (up + fw > .004) { cl.quaternion.multiply(q1.setFromEuler(e1b.set(0, -g.sg * fw, g.sg * up, 'YXZ'))); cl.updateMatrixWorld(true); toLocal(ua, sPos); } }
    T.sub(sPos); const l1 = g.a.length(), l2 = g.b.length(); let d = T.length(); const mx = (l1 + l2) * .995; if (d > mx) { T.multiplyScalar(mx / d); d = mx; }
    const dir = T.clone().normalize(), ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), pl = new V3(...(o.pole || [.55, -.55, -.6])); pl.x *= g.sg; pl.addScaledVector(dir, -pl.dot(dir)).normalize();
    // the elbow looks for room: it turns about the line from shoulder to wrist until the arm lies outside the clothes
    if (hull) { const h = l1 * Math.sqrt(1 - ca * ca), clear = a => { hC.copy(pl).applyAxisAngle(dir, a); eP.copy(dir).multiplyScalar(l1 * ca).addScaledVector(hC, h).add(sPos); let c = hull.push(eP, .048 * kh, hB) * 1.2; wP.copy(T).add(sPos); c += hull.push(hC.copy(eP).lerp(wP, .5), .043 * kh, hB) + hull.push(hC.copy(eP).lerp(wP, .8), .036 * kh, hB); return c + hull.push(hC.copy(eP).lerp(sPos, .35), .040 * kh, hB) * .7; };
      let best = 0, low = clear(0) * 9; if (low > .015) for (let i = 1; i <= 8; i++) for (const q of [1, -1]) { const a = i * .17 * q, c = clear(a) * 9 + Math.abs(a) * .10; if (c < low - 1e-4) { low = c; best = a; } } const W = turned[s]; W.a += (best - W.a) * (W.new ? 1 : 1 - Math.exp(-(st.dt || 0) * 14)); W.new = false; pl.applyAxisAngle(dir, W.a); }
    const u = dir.clone().multiplyScalar(l1 * ca).addScaledVector(pl, l1 * Math.sqrt(1 - ca * ca)), v = T.clone().sub(u), nz = Z.clone().negate();
    const qu = frame(g.a, nz, u, pl, new Q()), ql = frame(g.b, nz, v, pl, new Q()); quatIn(ua.parent, pq0); ua.quaternion.copy(pq0.invert().multiply(qu)); ua.updateMatrixWorld(true); quatIn(la.parent, pq0); la.quaternion.copy(pq0.invert().multiply(ql)); la.updateMatrixWorld(true);
    if (o.hand) { const h = new V3(o.hand[0] * g.sg, o.hand[1], o.hand[2]), n = new V3(o.palm[0] * g.sg, o.palm[1], o.palm[2]); { const f = hB.copy(v).normalize(); h.normalize(); const a = Math.acos(clamp(h.dot(f), -1, 1)), most = 1.08; if (a > most) { hC.crossVectors(f, h).normalize(); h.copy(f).applyAxisAngle(hC, most); } }
      frame(g.h0, g.n0, h, n, hq); { /* the forearm turns with the hand, as two bones do, and not the wrist alone */ const rel = q2.copy(hq).multiply(q3.copy(ql).invert()), f = hB.copy(v).normalize(); let t = 2 * Math.atan2(rel.x * f.x + rel.y * f.y + rel.z * f.z, rel.w); t -= TAU * Math.round(t / TAU); if (Math.abs(t) > .15) { ql.premultiply(q1.setFromAxisAngle(f, clamp(t * .5, -.9, .9))); quatIn(la.parent, pq0); la.quaternion.copy(pq0.invert().multiply(ql)); la.updateMatrixWorld(true); } } quatIn(wr.parent, pq0); wr.quaternion.copy(pq0.invert().multiply(hq)); }
    if (o.grip) { if (!o.fit) { fingers(s, g.sg, 0, 0, 0); wr.updateMatrixWorld(true); o.fit = close(B, s, { k: knuckle[s].map(K => K && K.k), thumb: thumb[s], along: g.h0 }, kh, o.grip); } if (o.open) curl(s, g.sg, .16, .1, .02); for (const n in o.fit) o.open ? B[n].quaternion.slerp(o.fit[n], 1 - o.open) : B[n].quaternion.copy(o.fit[n]); /* `open`: 1 is a hand about to take hold */ }
    else if (o.curl !== undefined) curl(s, g.sg, o.curl, o.thumb ?? o.curl * .5, o.fan);
  }
  /** Bends the fingers by `c` (one amount, or one per finger), the thumb by `th`; `fan` opens them sideways, in radians between neighbours. */
  function curl(s, sg, c, th, fan = 0) {
    fingers(s, sg, 0, 0, 0); const K = knuckle[s];
    for (let i = 2; i <= 5; i++) { const own = Array.isArray(c) ? c[i - 2] : c + (i - 3) * .09 * Math.max(0, 1 - c * 1.1); for (let j = 1; j <= 3; j++) B[`finger${i}-${j}.${s}`].quaternion.setFromAxisAngle(K[i].k, sg * own * [.85, 1.0, .6][j - 1]); if (fan) B[`finger${i}-1.${s}`].quaternion.premultiply(q1.setFromAxisAngle(K[i].n, fan * (i - 3))); }
    B['finger1-2.' + s].quaternion.setFromAxisAngle(thumb[s], .5 * th); B['finger1-3.' + s].quaternion.setFromAxisAngle(thumb[s], .5 * th);
  }
  function applyPose() {
    if (pose.seat) { const o = pose.seat; rp.set(0, o.y, o.z || 0); e1.set(o.lean, 0, 0, 'YXZ'); bodyQ.setFromEuler(e1); B.root.position.copy(rp); B.root.quaternion.copy(bodyQ); for (const s of ['L', 'R']) { setE('clavicle.' + s, 0, 0, 0); const f = tgt[s], g = L[s]; f.x = g.sg * o.feet[0] * kh; f.y = g.ank.y + (o.feet[2] || 0) * kh; f.z = o.feet[1] * kh; f.pitch = o.feet[3] || 0; f.toe = 0; plant(s, 1); solveLeg(s); } const b = Math.sin(st.t * 1.1); const A = st.act || QUIET; setE('spine03', o.curl * .5 + A.bend * .8, A.twist * .6, A.side * .8); setE('spine02', o.curl + .025 * b + A.bend, A.twist, A.side); setE('spine01', o.curl * .6 - .015 * b + A.bend * .8, A.twist, A.side * .8); if (o.head) { const k = [.3, .3, .2, .3]; ['neck01', 'neck02', 'neck03', 'head'].forEach((n, i) => setE(n, (o.head[0] + A.hp) * k[i], (o.head[1] + A.hy) * k[i], (o.head[2] + A.hr) * k[i])); } }
    ch.root.updateMatrixWorld(true); for (const s of ['L', 'R']) { const o = pose[s]; if (!o || o.w === 0) continue; if (o.w === undefined || o.w >= 1) { reach(s, o); continue; } const A = ARM[s], was = A.map(b => b.quaternion.clone()); reach(s, o, o.w); A.forEach((b, i) => b.quaternion.slerpQuaternions(was[i], b.quaternion.clone(), o.w)); }
  }
  // ---- expressions and speech ----
  const F = createFace(ch, ch.who); let heard = null, talkT = 0, talkA = 0;
  function face(dt, watching) { talkT = Math.max(0, talkT - dt); talkA += ((talkT > 0 ? 1 : 0) - talkA) * (1 - Math.exp(-dt * 14)); F.update(dt, talkT > 0, talkT > 0 && heard ? heard() : null, watching); st.shut = F.shut; }
  // ---- hands that speak: now and then one of them, or both, takes part in what is being said ----
  const SAYS = { neutral: ['tell', 'tell', 'point', 'low'], happy: ['tell', 'shrug', 'heart', 'low'], nervous: ['wring', 'heart', 'tell'], sad: ['heart', 'low', 'wring'], suspicious: ['point', 'tell'], surprised: ['shrug', 'heart'], angry: ['fist', 'point', 'fist'] }; const G = { def: null, side: 'R', w: 0, t: 0, len: 0, rest: .25 };
  const free = s => !pose?.busy?.includes(s) && !pose?.live && !pose?.seat && !(ch.busy?.(s));
  function gesture(dt, T, m) {
    const on = talkA > .5 && m < .05; G.t += dt; if (G.def && (!on || G.t > G.len)) { G.w = Math.max(0, G.w - dt / .55); if (!G.w) { G.def = null; G.rest = (.35 + Math.random() * 1.5) / F.hands; } } else if (G.def) G.w = Math.min(1, G.w + dt / .42);
    else if (on && (G.rest -= dt) < 0) { const L_ = SAYS[F.mood] || SAYS.neutral, n = L_[Math.floor(Math.random() * L_.length)], both = POSES.say[n].both, R = free('R'), Lf = free('L'); if (both ? R && Lf : R || Lf) { G.def = POSES.say[n]; G.side = both ? 'LR' : R && (!Lf || Math.random() < .68) ? 'R' : 'L'; G.t = 0; G.len = 1.1 + Math.random() * 1.9; } else G.rest = 1; }
    if (!G.def || G.w < .004) return 0; const k = G.w * G.w * (3 - 2 * G.w), d = G.def, bt = F.accent * (d.beat ?? .03); ch.root.updateMatrixWorld(true);
    for (const s of ['L', 'R']) { if (!G.side.includes(s)) continue; const A = ARM[s], was = A.map(b => b.quaternion.clone()), f = s === 'L' ? 1 : 0, wr = d.rub ? Math.sin(T * 5.2 + f * PI) * d.rub : 0; reach(s, { ...d, at: [d.at[0] + .012 * Math.sin(T * 2.1 + f) + wr * .5, d.at[1] + bt + wr + (d.both ? f * (d.over || 0) : 0), d.at[2] + .016 * Math.sin(T * 2.7 + f)] }); A.forEach((b, i) => b.quaternion.slerpQuaternions(was[i], b.quaternion.clone(), k)); }
    return k * (d.shoulders || 0);
  }
  // ---- the clothes answer: folds where an arm lifts, sleeves that hang and swing late ----
  const sl = { L: null, R: null }, el = new V3(), wr_ = new V3(), loc = new V3(), rest1 = new Q();
  function dress(dt, tw, slump) {
    const O = ch.own; let up = [0, 0]; for (const s of ['L', 'R']) { const b = B['upperarm01.' + s], q = b.quaternion, a = 2 * Math.acos(clamp(Math.abs(q.w), 0, 1)); up[s === 'L' ? 0 : 1] = ss(.22, 1.15, a);
      b.getWorldPosition(tmp); B['lowerarm01.' + s].getWorldPosition(el); B['wrist.' + s].getWorldPosition(wr_); loc.copy(el).lerp(wr_, .4); const S = sl[s] ||= { p: loc.clone(), v: new V3(), o: new V3() }; const flat = 1 - Math.abs(wr_.y - el.y) / (wr_.distanceTo(el) || 1); ch.root.worldToLocal(tmp2.copy(loc)); if (!S.l) { S.l = tmp2.clone(); }
      // the spring lives in the space of the walker, so a steady walk does not drag the cloth behind
      const h = Math.min(dt, .033); for (let i = 0; i < 2; i++) { S.v.addScaledVector(S.o, -210 * h / 2).multiplyScalar(Math.exp(-13 * h / 2)); S.o.addScaledVector(S.v, h / 2); } S.o.sub(tmp2.sub(S.l)); S.l.add(tmp2); if (S.o.length() > .05) S.o.setLength(.05);
      const out = O['slack' + s].value; out.copy(S.o).applyQuaternion(ch.root.quaternion).multiplyScalar(.45); out.y -= .010 * flat; if (out.length() > .020) out.setLength(.020); }
    O.crease.value.set(up[0], up[1], clamp(Math.abs(tw) * 2.6, 0, 1), clamp(slump, 0, 1));
  }

  return {
    state: st,
    setPose(p, keep) { pose = p; clothReady &&= !!keep; }, getPose: () => pose, express(e) { F.express(e); }, face: F, /** Speak for some seconds; `src` tells what the mouth does, or null to mime. */ talk(sec, src = null) { talkT = sec; heard = src; }, /** Follows what the other one says, with a nod now and then. */ listen(on) { st.listen = on; }, /** The body gives when it walks into something (0 to 1). */ jolt(k) { jv = -2.1 * k; }, resetCloth() { clothReady = false; },
    /** speed in m/s; look = world point the eyes follow (or null) */
    update(dt, speed, look, turn, wind) {
      st.t += dt; st.dt = dt; const amt = ss(.02, .9, speed); st.move += (amt - st.move) * (1 - Math.exp(-dt * 9)); const rT = ss(1.7, 2.9, speed); st.run += (rT - st.run) * (1 - Math.exp(-dt * 6)); const m = st.move, r = st.run; narrow = ch.tight || 0; const cyc = mix(1.30, 2.35, r) * kh * (1 - .40 * narrow * mix(.45, 1, r)); if (m > .01) st.phase = (st.phase + speed / (cyc * Math.max(m, .35)) * dt) % 1; else st.phase = 0;
      const p = st.phase, c = Math.cos(TAU * p), s1 = Math.sin(TAU * p), c2 = Math.cos(TAU * 2 * p), idle = 1 - m; st.toeIdle = idle; const mb = F.body; st.air = (st.air || 0) + dt * 1.55 * mb[5]; const br = Math.sin(st.air), deep = mb[6]; ch.own.breath.value = br * deep; const sway = (Math.sin(st.t * .55) + .5 * Math.sin(st.t * .23 + 1.7)) * idle;
      // left foot strikes at p = 0
      const bounce = mix(-.020 * Math.cos(TAU * 2 * p - .25), .045 * Math.cos(TAU * 2 * p - TAU * .52 ), r) * m; rp.copy(rootRest); rp.y += -.006 * idle - mix(.022, .055, r) * m + bounce; rp.x += (.018 * s1 * (1 - r * .6)) * m + sway * .016; rp.z += .01 * m; const A = st.act || QUIET, on = st.tread ? tread(dt) : 0; rp.x += A.x + on * .020; rp.z += A.z; const stood = st.tread ? 1 : idle; rp.y += A.y * (1 - stood);
      jv += (-jx * 190 - jv * 17) * dt; jx += jv * dt; const lean = mix(.03, .20, r) * m + jx + mb[4] * idle + (pose?.lean || 0); e1.set(lean * .55 + A.pitch, -.10 * c * m * mix(1, 1.5, r) + A.yaw, (-.055 * s1 * (1 - r * .5)) * m + sway * .035 - turn * .06 * m + A.roll + on * .018, 'YXZ'); bodyQ.setFromEuler(e1); B.root.position.copy(rp); B.root.quaternion.copy(bodyQ);
      for (const s of ['L', 'R']) { let f = tgt[s]; if (!st.tread) { f = footTarget(L[s], (p + (s === 'L' ? 0 : .5)) % 1, r, m, f); f.yaw = 0; f.x = L[s].ank.x * mix(1, mix(.42, .30, r), m); f.z += L[s].ank.z + idle * (s === 'L' ? .02 : -.03); } plant(s, 1 - (st.tread ? 1 : m) * ss(.0, .012, f.lift)); } st.rise = 0; if (stood > .01 && !pose?.seat) carry(dt, stood, A.y); for (const s of ['L', 'R']) solveLeg(s);
      // spine unwinds the hips so the head stays level
      const tw = .10 * c * m * mix(1, 1.5, r), sl = .055 * s1 * (1 - r * .5) * m - sway * .035; const sp = (b, k, bend) => setE(b, bend + A.bend * k, tw * 1.9 * k + turn * .10 * k + A.twist * k, sl * 1.15 * k + A.side * k - on * .02 * k); sp('spine05', .12, lean * .05); sp('spine04', .2, lean * .1); const sunk = mb[3] * mix(1, .5, m); sp('spine03', .24, lean * .12 - .005 * br * deep + sunk * .5); sp('spine02', .24, .010 * br * deep + sunk); sp('spine01', .2, -.008 * br * deep + sunk * .4);
      // head: level, looks at the camera when it is in front
      let hy = Math.sin(st.t * .31) * .16 * idle, hp = Math.sin(st.t * .43) * .03; let lw = 0; if (look) { ch.root.updateMatrixWorld(true); const l = look.clone().sub(B['neck03'].getWorldPosition(new V3()).add(new V3(0, .12, 0))); l.applyQuaternion(ch.root.getWorldQuaternion(new Q()).invert()); const ay = Math.atan2(l.x, l.z), ap = -Math.atan2(l.y, Math.hypot(l.x, l.z)); lw = ss(2.1, 1.2, Math.abs(ay)) * mix(1, .45, m); st.gy = clamp(ay, -1.25, 1.25); st.gp = clamp(ap, -.5, .5); }
      st.lookW += (lw - st.lookW) * (1 - Math.exp(-dt * 3)); st.hy = (st.hy || 0) + (mix(hy, (st.gy || 0) * .72, st.lookW) - (st.hy || 0)) * (1 - Math.exp(-dt * 5)); st.hp = (st.hp || 0) + (mix(hp, (st.gp || 0) * .55, st.lookW) - (st.hp || 0)) * (1 - Math.exp(-dt * 5));
      // talking moves the head: it dips on the stressed words, leans and turns a little; whoever listens nods now and then
      const T = st.t, tk = talkA, beat = F.accent, nod = st.listen ? Math.pow(Math.max(0, Math.sin(T * 1.05 + 2)), 14) * Math.sin(T * 7.5) * .09 : 0; st.sp = (st.sp || 0) + ((tk * (.085 * beat + .05 * F.open - .035) + nod) - (st.sp || 0)) * (1 - Math.exp(-dt * 11)); st.sy = tk * (.085 * Math.sin(T * 1.7) + .04 * Math.sin(T * 3.7 + 2)); st.sr = (tk * .075 + .022 * idle) * Math.sin(T * 1.15 + .6) + (st.listen ? .045 : 0) * Math.sin(T * .5);
      const nu = F.hy + mb[0] + F.chin; st.sr += mb[1]; const ny = st.hy + A.hy - (A.yaw + A.twist) * .5 + F.hx * (1 - .5 * m) + st.sy - tw * .9 - turn * .10 + turn * .18 * m, np = st.hp + nu - sunk * 1.6 + st.sp - lean * .75 + .010 * c2 * m + A.hp - (A.pitch + A.bend) * .6; st.sr += A.hr; setE('neck01', np * .2, ny * .2, 0); setE('neck02', np * .25, ny * .25, 0); setE('neck03', np * .25, ny * .25, st.sr * .3); setE('head', np * .3, ny * .3, sway * -.02 + st.sr * .7);
      const ey = clamp((st.gy || 0) * st.lookW - (st.hy + F.hx) * st.lookW + F.gx, -.46, .46), ep = clamp((st.gp || 0) * st.lookW - (st.hp + nu) * st.lookW + F.gy, -.32, .32);
      const bl = Math.max(st.shut || 0, F.blink);
      for (const s of ['L', 'R']) { setE('eye.' + s, ep, ey, 0); setE('orbicularis03.' + s, .04 + ep * .5 + bl * .52, 0, 0); setE('orbicularis04.' + s, -bl * .10 + ep * .2, 0, 0); }
      // arms swing against the legs
      for (const s of ['L', 'R']) { const sg = L[s].sg, sw = (s === 'L' ? 1 : -1) * Math.cos(TAU * p - .15); const am = mix(.30, .72, r) * m; setE('clavicle.' + s, 0, sg * sw * -.05 * m, sg * (.014 * br * deep * idle + .03 * r * m + mb[2] * .16 + shrug * .20 + A.sh * .16)); setE('upperarm01.' + s, sw * am + mix(0, .16, r) * m + .02 * br * idle, 0, sg * (.02 + .015 * br * idle + .05 * r)); const flex = mix(.05 + .02 * br, mix(.20, 1.42, r) + (-sw) * mix(.20, .22, r), m); setE('lowerarm01.' + s, -Math.max(flex, .02), 0, sg * -.02); B['lowerarm01.' + s].quaternion.multiply(q1.setFromAxisAngle(Y, -sg * mix(0, .5, r * m))); setE('wrist.' + s, .05 * sw * m, 0, sg * .04 * Math.sin(st.t * .8));
        fingers(s, sg, r * m, idle, sw * m); }
      if (pose) applyPose(dt);
      shrug = gesture(dt, T, m);
      face(dt, st.lookW > .4); if (!st.far) ch.mask?.update();
      ch.root.updateMatrixWorld(true); const bd = (a, b) => B[a].quaternion.w < 1 ? 2 * Math.acos(clamp(Math.abs(B[a].quaternion.w), 0, 1)) : 0; ch.own.bend.value.set(ss(.35, 1.5, bd('lowerarm01.L')), ss(.35, 1.5, bd('lowerarm01.R')), ss(.3, 1.4, bd('lowerleg01.L')), ss(.3, 1.4, bd('lowerleg01.R')));
      dress(dt, tw * 1.9 + turn * .10 + st.sy * .6, sunk * 5 + (pose?.seat ? .8 : 0) + lean * 1.2);
    },
    cloth, tgt, /** Makes one gesture now (for the workshop). */ gest(n) { G.def = POSES.say[n]; G.side = G.def.both ? 'LR' : free('R') ? 'R' : 'L'; G.t = 0; G.len = 2; },
  };
  function fingers(s, sg, fist, idle, sw) {
    const K = knuckle[s] || (knuckle[s] = [0, 0, 2, 3, 4, 5].map(i => { if (!i) return null; const b = rest('finger5-1.' + s).sub(rest('finger2-1.' + s)).normalize(), d = rest(`finger${i}-3.${s}`).sub(rest(`finger${i}-1.${s}`)).normalize(), k = b.clone().addScaledVector(d, -b.dot(d)).normalize(); return { k, n: k.clone().cross(d).multiplyScalar(sg) }; }));
    for (let i = 2; i <= 5; i++) { const rl = (.05 * Math.sin(st.t * .7 + i * .8) + .04) * idle + .20 * (1 - idle) * (1 - fist) + .06 * sw * (i - 2) * .3; for (let j = 1; j <= 3; j++) B[`finger${i}-${j}.${s}`].quaternion.setFromAxisAngle(K[i].k, sg * (rl + fist * [.75, .95, .55][j - 1])); }
    const th = thumb[s] || (thumb[s] = (() => { const d = rest('finger1-3.' + s).sub(rest('finger1-1.' + s)), c = rest('finger3-1.' + s).sub(rest('finger1-1.' + s)); return d.cross(c).normalize(); })()); B['finger1-2.' + s].quaternion.setFromAxisAngle(th, .30 * fist + .03 * Math.sin(st.t * .6) * idle); B['finger1-3.' + s].quaternion.setFromAxisAngle(th, .5 * fist);
  }
}

