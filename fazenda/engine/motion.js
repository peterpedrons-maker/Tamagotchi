// Procedural walk/run with feet locked to the ground (two-bone IK), poses, expressions, idle life, and verlet cloth.
import * as THREE from 'three';
import { close } from './grip.js'; // js/hero.js adds whole-body actions to this file through `ch.act`
import { POSES } from './poses.js';
import { createFace } from './face.js';
import { soles } from './ground.js';
const V3 = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, TAU = PI * 2;
const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const X = new V3(1, 0, 0), Y = new V3(0, 1, 0), Z = new V3(0, 0, 1);
const q1 = new Q(), q2 = new Q(), q3 = new Q(), e1 = new THREE.Euler();
const lerpTab = (xs, ys, x) => { let i = 0; while (i < xs.length - 2 && x > xs[i + 1]) i++; const t = clamp((x - xs[i]) / (xs[i + 1] - xs[i]), 0, 1), u = t * t * (3 - 2 * t); return mix(ys[i], ys[i + 1], u); };

const FINGERS = [1, 2, 3, 4, 5].flatMap(i => [1, 2, 3].map(j => `finger${i}-${j}.R`));

const CALM = { w: 0, hip: new V3(), yaw: 0, lean: 0, roll: 0, tw: 0, bend: 0, side: 0, look: 0 };

export function createMotion(ch) {
  let jx = 0, jv = 0;
  const { B, rest, META, bones, kh } = ch; const L = {}, knuckle = {}, thumb = {};
  for (const s of ['L', 'R']) {
    const hip = rest('upperleg01.' + s), knee = rest('lowerleg01.' + s), ank = rest('foot.' + s), ball = rest('toe2-1.' + s);
    L[s] = { hip, knee, ank, ball: new V3(ball.x, 0, ball.z), heel: new V3(ank.x, 0, ank.z - .045), a: knee.clone().sub(hip), b: ank.clone().sub(knee), sg: s === 'L' ? 1 : -1 };
  }
  const rootRest = rest('root'), hipOff = { L: L.L.hip.clone().sub(rootRest), R: L.R.hip.clone().sub(rootRest) };
  // Half-way bones of the limbs carry part of every twist, so that no single joint is wrung like a wet cloth.
  const HALF = {}; for (const s of ['L', 'R']) for (const [n, from, to] of [['upperarm02', 'upperarm01', 'lowerarm01'], ['lowerarm02', 'lowerarm01', 'wrist'], ['upperleg02', 'upperleg01', 'lowerleg01'], ['lowerleg02', 'lowerleg01', 'foot']]) HALF[n + '.' + s] = { b: B[n + '.' + s], p: B[n + '.' + s].position.clone(), a: rest(to + '.' + s).sub(rest(from + '.' + s)).normalize() };
  /** Turns a half-way bone about the line of its limb: what comes after it stays on that line. */
  const wring = (n, t) => { const h = HALF[n]; h.b.quaternion.setFromAxisAngle(h.a, t); h.b.position.copy(h.p).applyQuaternion(h.b.quaternion); };
  /** How far a turn goes round the axis `a`, -PI to PI. */
  const twistOf = (q, a) => { let t = 2 * Math.atan2(q.x * a.x + q.y * a.y + q.z * a.z, q.w); return t > PI ? t - TAU : t < -PI ? t + TAU : t; };
  const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a)), qt = new Q(), qr = new Q();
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
  // whatever the step does, the sole ends up on the floor: lifted out of rugs, boards and kerbs, or lowered onto them while it carries weight
  const SOLE = soles(ch), fq = new Q(), tq = new Q(), P0 = new V3(), P1 = new V3();
  function plant(s, weight) {
    const g = L[s], f = tgt[s], F = ch.floor, y = ch.root.position.y, yaw = ch.root.rotation.y, cs = Math.cos(yaw), sn = Math.sin(yaw); fq.setFromAxisAngle(Y, g.sg * .05 + (f.yaw || 0)).multiply(q1.setFromAxisAngle(X, f.pitch)); tq.setFromAxisAngle(X, -f.toe); let gap = 9;
    for (const o of SOLE[s]) { P0.copy(o.p); if (o.toe > .02) { P1.copy(o.p).sub(o.at).applyQuaternion(tq).add(o.at); P0.lerp(P1, o.toe); } P0.sub(g.ank).applyQuaternion(fq); const lx = P0.x + f.x, lz = P0.z + f.z, h = F ? F(ch.root.position.x + lx * cs + lz * sn, ch.root.position.z - lx * sn + lz * cs) : 0; gap = Math.min(gap, y + P0.y + f.y - h); }
    if (gap < 9) f.y += gap < 0 ? -gap : -Math.min(gap, .06) * weight; f.y += .0012;
  }
  function solveLeg(s) {
    const g = L[s], f = tgt[s]; const h = hipOff[s].clone().applyQuaternion(bodyQ).add(rp); const T = w.set(f.x, f.y, f.z).sub(h); const l1 = g.a.length(), l2 = g.b.length(); let d = T.length(); const kw = ch.act?.w || 0, mx = (l1 + l2) * mix(.9985, .992, kw); f.over = d - mx; if (d > mx) { T.multiplyScalar(mx / d); d = mx; }
    const dir = T.clone().normalize(), ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1); { const by = ch.act ? ch.act.yaw * kw : 0, k = by + clamp(wrapA((f.yaw || 0) - by) * .55, -.7, .7); pole.set(g.sg * .10 * Math.cos(k) + Math.sin(k), 0, Math.cos(k) - g.sg * .10 * Math.sin(k)); } /* the knee looks between the hips and the toes */ pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    k1.copy(dir).multiplyScalar(l1 * ca).addScaledVector(pole, l1 * Math.sqrt(1 - ca * ca)); a1.copy(T).sub(k1);
    const up = frame(g.a, Z, k1, pole, new Q()), lo = frame(g.b, Z, a1, pole, new Q()); const pq = bodyQ.clone().multiply(B['pelvis.' + s].quaternion);
    q1.setFromAxisAngle(X, f.pitch); q2.setFromAxisAngle(Y, g.sg * .05 + (f.yaw || 0)); q3.multiplyQuaternions(q2, q1); const thigh = pq.clone().invert().multiply(up), foot = lo.clone().invert().multiply(q3);
    if (ch.act) { // the thigh turns little by little from the hip to the knee, the shin from the knee to the ankle
      const ht = HALF['upperleg02.' + s], t = twistOf(thigh, ht.a) * .6 * kw; wring('upperleg02.' + s, t); thigh.multiply(qt.setFromAxisAngle(ht.a, -t)); const hs = HALF['lowerleg02.' + s], t2 = twistOf(foot, hs.a) * .6 * kw; wring('lowerleg02.' + s, t2); foot.premultiply(qt.setFromAxisAngle(hs.a, -t2)); f.flex = twistOf(foot, X); }
    B['upperleg01.' + s].quaternion.copy(thigh); B['lowerleg01.' + s].quaternion.copy(up.clone().invert().multiply(lo)); B['foot.' + s].quaternion.copy(foot);
    for (let i = 1; i <= 5; i++) setE(`toe${i}-1.${s}`, -f.toe + st.toeIdle * Math.sin(st.t * .9 + i * .6) * .10, 0, 0);
  }
  const m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4();
  function basis(d, ref, m) { const y = d.clone().normalize().negate(), z = ref.clone().addScaledVector(y, -ref.dot(y)).normalize(), x = new V3().crossVectors(y, z); return m.makeBasis(x, y, z); }
  function frame(d0, r0, d, r, out) { basis(d0, r0, m1); basis(d, r, m2); return out.setFromRotationMatrix(m2.multiply(m1.transpose())); }

  // ---- cloth chains ----
  const chains = META.chains.map(c => { const J = c.bones.map(i => new V3(...META.bones[i][2])).concat(new V3(...c.tip)); return { ...c, J, par: META.bones[c.bones[0]][1], seg: J.slice(1).map((p, i) => p.clone().sub(J[i])), p: J.map(j => j.clone()), v: J.map(j => j.clone()), out: new V3(J[3].x, 0, J[3].z - .035).normalize() }; });
  const coat = chains.filter(c => c.kind === 'coat'); let clothReady = false, lastH = 0; const wm = new THREE.Matrix4(), rq = new Q(), acc = new V3(), tmp = new V3(), tmp2 = new V3();
  const caps = () => ['L', 'R'].flatMap(s => { const h = B['upperleg01.' + s].getWorldPosition(new V3()), k = B['lowerleg01.' + s].getWorldPosition(new V3()), a = B['foot.' + s].getWorldPosition(new V3()); const e = B['lowerarm01.' + s].getWorldPosition(new V3()), w = B['wrist.' + s].getWorldPosition(new V3()); return [[h, k, .124 * kh, .110 * kh], [k, a, .108 * kh, .084 * kh], [e, w, .050 * kh, .045 * kh]]; });
  function cloth(dt, wind) {
    const root = ch.root; root.updateMatrixWorld(true); const C = caps(); if (dt > .05) dt = .05; const n = Math.max(1, Math.ceil(dt / .011)), h = dt / n; { const k = Math.min(1.5, h / (lastH || h)); lastH = h; if (Math.abs(k - 1) > .01) for (const c of chains) for (let i = 1; i < 4; i++) c.v[i].subVectors(c.p[i], c.v[i]).multiplyScalar(-k).add(c.p[i]); } /* when time slows down, speeds are measured in smaller steps */
    for (const c of chains) {
      const pb = bones[c.par], inv = new V3(...META.bones[c.par][2]); wm.copy(pb.matrixWorld); pb.matrixWorld.decompose(tmp, rq, tmp2); c.q = rq.clone(); c.anchor = c.J[0].clone().sub(inv).applyMatrix4(wm); c.rest = [c.anchor]; for (let i = 0; i < 3; i++) c.rest.push(c.rest[i].clone().add(c.seg[i].clone().applyQuaternion(rq))); c.outW = c.out.clone().applyQuaternion(rq);
      if (!clothReady) c.p.forEach((p, i) => { p.copy(c.rest[i]); c.v[i].copy(p); }); c.a0 = c.p[0].clone(); if (ch.act?.w && clothReady) { tmp.subVectors(c.anchor, c.p[0]).multiplyScalar(.65 * ch.act.w); for (let i = 1; i < 4; i++) { c.p[i].add(tmp); c.v[i].add(tmp); } } /* a leap carries the cloth along instead of tearing it off her */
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
  function reach(s, o) {
    const g = AR[s], ua = B['upperarm01.' + s], la = B['lowerarm01.' + s], wr = B['wrist.' + s]; inv.copy(ch.root.matrixWorld).invert(); ch.root.getWorldQuaternion(rootQ).invert(); toLocal(ua, sPos);
    const T = new V3(o.at[0] * g.sg, o.at[1], o.at[2]).multiplyScalar(kh); if (o.lift) T.y += o.lift * .006 * Math.sin(st.t * 1.55); T.sub(sPos); const l1 = g.a.length(), l2 = g.b.length(); let d = T.length(); const mx = (l1 + l2) * .995; if (d > mx) { T.multiplyScalar(mx / d); d = mx; }
    const dir = T.clone().normalize(), ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), pl = new V3(...(o.pole || [.55, -.55, -.6])); pl.x *= g.sg; pl.addScaledVector(dir, -pl.dot(dir)).normalize(); const u = dir.clone().multiplyScalar(l1 * ca).addScaledVector(pl, l1 * Math.sqrt(1 - ca * ca)), v = T.clone().sub(u), nz = Z.clone().negate();
    const qu = frame(g.a, nz, u, pl, new Q()), ql = frame(g.b, nz, v, pl, new Q()); quatIn(ua.parent, pq0); ua.quaternion.copy(pq0.invert().multiply(qu)); ua.updateMatrixWorld(true); quatIn(la.parent, pq0); la.quaternion.copy(pq0.invert().multiply(ql)); la.updateMatrixWorld(true);
    if (o.hand) { const h = new V3(o.hand[0] * g.sg, o.hand[1], o.hand[2]), n = new V3(o.palm[0] * g.sg, o.palm[1], o.palm[2]); frame(g.h0, g.n0, h, n, hq); quatIn(wr.parent, pq0); wr.quaternion.copy(pq0.invert().multiply(hq)); }
    if (o.grip) { if (!o.fit) { fingers(s, g.sg, 0, 0, 0); wr.updateMatrixWorld(true); o.fit = close(B, s, { k: knuckle[s].map(K => K && K.k), thumb: thumb[s], along: g.h0 }, kh, o.grip); } if (o.open) curl(s, g.sg, .16, .1, .02); for (const n in o.fit) o.open ? B[n].quaternion.slerp(o.fit[n], 1 - o.open) : B[n].quaternion.copy(o.fit[n]); /* `open`: 1 is a hand about to take hold */ }
    else if (o.curl !== undefined) curl(s, g.sg, o.curl, o.thumb ?? o.curl * .5, o.fan);
  }
  /** Bends the fingers by `c` (one amount, or one per finger), the thumb by `th`; `fan` opens them sideways, in radians between neighbours. */
  function curl(s, sg, c, th, fan = 0) {
    fingers(s, sg, 0, 0, 0); const K = knuckle[s];
    for (let i = 2; i <= 5; i++) { const own = Array.isArray(c) ? c[i - 2] : c + (i - 3) * .09 * Math.max(0, 1 - c * 1.1); for (let j = 1; j <= 3; j++) B[`finger${i}-${j}.${s}`].quaternion.setFromAxisAngle(K[i].k, sg * own * [.85, 1.0, .6][j - 1]); if (fan) B[`finger${i}-1.${s}`].quaternion.premultiply(q1.setFromAxisAngle(K[i].n, fan * (i - 3))); }
    B['finger1-2.' + s].quaternion.setFromAxisAngle(thumb[s], .5 * th); B['finger1-3.' + s].quaternion.setFromAxisAngle(thumb[s], .5 * th);
  }
  // ---- whole-body actions: where each foot stands, and hands placed from the middle of the shoulders ----
  function stand(g, o, f, w) { const r = o.pitch, pv = r > 0 ? g.ball : g.heel, dy = g.ank.y - pv.y, dz = g.ank.z - pv.z, c = Math.cos(r), s = Math.sin(r), al = pv.z + dy * s + dz * c - g.ank.z; f.x = mix(f.x, o.x + al * Math.sin(o.yaw), w); f.z = mix(f.z, o.z + al * Math.cos(o.yaw), w); f.y = mix(f.y, dy * c - dz * s + o.lift, w); f.pitch = mix(f.pitch, r, w); f.toe = mix(f.toe, Math.max(0, Math.min(r, .66)), w); f.lift = mix(f.lift, o.lift, w); f.yaw = o.yaw * w; }
  /** A foot of an action. An ankle has its limits: when the shin leans too far, or the leg is too short, the heel comes up; in the air the toes hang. */
  function step(s, o, f, w) {
    const b = { x: f.x, y: f.y, z: f.z, pitch: f.pitch, toe: f.toe, lift: f.lift }, p = { ...o }, air = ss(.02, .10, o.lift), lo = mix(-.44, -.10, air), hi = mix(.78, .55, air);
    for (let i = 0; i < 4; i++) { Object.assign(f, b); stand(L[s], p, f, w); plant(s, 1 - w * ss(.0, .012, f.lift)); solveLeg(s); const bad = f.flex < lo ? lo - f.flex : f.flex > hi ? hi - f.flex : 0, far = air < .5 ? clamp(f.over * 5, 0, .4) : 0; if (Math.abs(bad) < .02 && far < .01) break; p.pitch = clamp(p.pitch + bad * 1.05 + far, -.35, 1.05); }
  }
  const mid = new V3(), sR = new V3(), sL = new V3(), aH = new V3(), aZ = new V3(), aN = new V3(), LEAD = [.53, .85];
  const MID = rest('upperarm01.L').add(rest('upperarm01.R')).multiplyScalar(.5).sub(rest('spine01')); // measured from the chest: lifting a shoulder does not move it
  function shoulders(out) { ch.root.updateMatrixWorld(true); inv.copy(ch.root.matrixWorld).invert(); return out.copy(MID).applyMatrix4(B.spine01.matrixWorld).applyMatrix4(inv); }
  const LIMB = {}; for (const s of ['L', 'R']) LIMB[s] = [B['clavicle.' + s], B['shoulder01.' + s], ...ARM[s]];
  function blend(s, o, w) { if (w >= .999) { limb(s, o); return; } const A = LIMB[s], was = A.map(b => b.quaternion.clone()); limb(s, o); A.forEach((b, i) => b.quaternion.slerpQuaternions(was[i], b.quaternion.clone(), w)); for (const n of ['upperarm02.', 'lowerarm02.']) { const h = HALF[n + s]; wring(n + s, twistOf(h.b.quaternion, h.a) * w); } }
  // An arm of an action. The collar bone goes up and forward with the hand; the elbow is hung where shoulder, forearm and wrist are all
  // comfortable; and the hand never turns further than a wrist can.
  const chest = new Q(), cv = new V3(), held = { L: null, R: null }, hung = { L: 0, R: 0 }, turned = { L: null, R: null }, EASE = { twist: 1.35, bend: 1.0, side: .55 };
  function limb(s, o) {
    const g = AR[s], sg = g.sg, cl = B['clavicle.' + s], sh = B['shoulder01.' + s], ua = B['upperarm01.' + s], la = B['lowerarm01.' + s], wr = B['wrist.' + s], ha = HALF['upperarm02.' + s], hf = HALF['lowerarm02.' + s];
    ch.root.getWorldQuaternion(rootQ).invert(); quatIn(B.spine01, chest); if (!held[s]) { toLocal(ua, sPos); held[s] = toLocal(la, new V3()).sub(sPos).applyQuaternion(chest.clone().invert()); hung[s] = st.t; } /* the elbow starts from where it is */ const T = new V3(o.at[0], o.at[1], o.at[2]).multiplyScalar(kh), un = chest.clone().invert();
    cl.quaternion.identity(); sh.quaternion.identity(); cl.updateMatrixWorld(true); toLocal(ua, sPos); cv.copy(T).sub(sPos).applyQuaternion(un); // a shoulder reaches little behind the back, and only so far across the chest
    { const lo = (s === 'R' ? -.03 : .03) * kh, across = -.34 * kh; let moved = 0; if (cv.z < lo + .06 * kh) { const u = (lo + .06 * kh - cv.z) / (.06 * kh); cv.z = lo + .06 * kh * Math.exp(-u); moved = 1; } if (cv.x * sg < across) { cv.x = across * sg; moved = 1; } if (moved) T.copy(cv).applyQuaternion(chest).add(sPos); }
    const len = cv.length() || 1e-4, reachy = ss(.45, 1.0, len / (g.a.length() + g.b.length())), rise = ss(-.35, 1, cv.y / len) * mix(.45, 1, reachy), fwd = (cv.z / len) * .22 - clamp(cv.x * sg / len, -1, .3) * .16;
    setE('clavicle.' + s, 0, -sg * fwd * reachy, sg * .50 * rise); setE('shoulder01.' + s, 0, 0, sg * .22 * rise); cl.updateMatrixWorld(true); toLocal(ua, sPos);
    T.sub(sPos); const l1 = g.a.length(), l2 = g.b.length(); let d = T.length(); const mx = (l1 + l2) * .985, mn = (l1 + l2) * .36; if (d > mx) { T.multiplyScalar(mx / d); d = mx; } else if (d < mn) { T.multiplyScalar(mn / d); d = mn; }
    const dir = T.clone().normalize(), ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), sa = Math.sqrt(1 - ca * ca), nz = Z.clone().negate(), high = ss(.0, .75, cv.y / len), pref = new V3(mix(o.pole[0], .85, high) * sg, mix(o.pole[1], -.35, high), mix(o.pole[2], .40, high)).applyQuaternion(chest); /* a raised arm opens its elbow to the side */ pref.addScaledVector(dir, -pref.dot(dir)).normalize(); const side = new V3().crossVectors(dir, pref), was = held[s] && held[s].clone().applyQuaternion(chest); was.addScaledVector(dir, -was.dot(dir)); const lost = was.lengthSq() < 1e-6; if (!lost) was.normalize(); const from = lost ? 0 : Math.atan2(was.dot(side), was.dot(pref)), span = st.t - hung[s], most = Math.max(.02, span * 16); hung[s] = st.t; /* it swings, it never leaps */
    let hand = null; if (o.hand) hand = frame(g.h0, g.n0, new V3(...o.hand), new V3(...o.palm), new Q()); const pl = new V3(), u = new V3(), v = new V3(), qu = new Q(), ql = new Q(), W = new Q(), pa = quatIn(ua.parent, new Q()).invert();
    const pose = a => { pl.copy(pref).multiplyScalar(Math.cos(a)).addScaledVector(side, Math.sin(a)); u.copy(dir).multiplyScalar(l1 * ca).addScaledVector(pl, l1 * sa); v.copy(T).sub(u); frame(g.a, nz, u, pl, qu); frame(g.b, nz, v, pl, ql); };
    const cost = a => { pose(a); let c = a * a * .55; W.copy(pa).multiply(qu); const tu = twistOf(W, ha.a); c += Math.pow(Math.abs(tu) / 1.5, 4) * .8; if (Math.abs(tu) > 1.75) c += (Math.abs(tu) - 1.75) * 40; /* an upper arm turned that far would have to flip over */ cv.copy(u).add(sPos).sub(mid).applyQuaternion(un); /* the elbow keeps out of the ribs */ const rib = Math.hypot(cv.x / 1.1, cv.z) / kh; if (cv.y < 0 && rib < .20) c += (.20 - rib) * 14; if (hand) { W.copy(ql).invert().multiply(hand); const t = twistOf(W, hf.a), b = 2 * Math.acos(clamp(Math.abs(W.w) / Math.max(1e-4, Math.abs(Math.cos(t / 2))), 0, 1)); c += Math.pow(Math.abs(t) / 1.3, 4) + Math.pow(b / .9, 4) * .8; } return c + (lost ? 0 : (1 - pl.dot(was)) * 1.2); };
    let best = 0, bc = 1e9; for (let i = -9; i <= 9; i++) { const c = cost(i * .2); if (c < bc) { bc = c; best = i * .2; } } for (let h = .1; h > .01; h /= 2) for (const a of [best - h, best + h]) { const c = cost(a); if (c < bc) { bc = c; best = a; } } if (!lost) { const f = clamp(from, -1.8, 1.8); best = f + clamp(best - f, -most, most); } /* and it goes back the way it came: a shoulder is no wheel */ pose(best); held[s] = pl.clone().applyQuaternion(un);
    W.copy(pa).multiply(qu); const tu = twistOf(W, ha.a) * .6; ua.quaternion.copy(W).multiply(qt.setFromAxisAngle(ha.a, -tu)); wring('upperarm02.' + s, tu); ua.updateMatrixWorld(true); quatIn(la.parent, pq0); la.quaternion.copy(pq0.invert().multiply(ql));
    if (hand) { W.copy(ql).invert().multiply(hand); let t = twistOf(W, hf.a); W.premultiply(qt.setFromAxisAngle(hf.a, -t)); t = EASE.twist * Math.tanh(t / EASE.twist); const a = 2 * Math.acos(clamp(Math.abs(W.w), 0, 1)), BEND = ch.act?.bendy || EASE.bend; if (a > .5) W.slerp(qr.identity(), 1 - (.5 + (BEND - .5) * Math.tanh((a - .5) / (BEND - .5))) / a); const o = turned[s]; if (o && span > 0) { const k = span * 26; t = o.t + clamp(t - o.t, -k, k); o.q.rotateTowards(W, k); o.t = t; } else if (o) t = o.t; else turned[s] = { t, q: W.clone() }; /* nor does the wrist */ wring('lowerarm02.' + s, t * .6); wr.quaternion.copy(qt.setFromAxisAngle(hf.a, t * .4)).multiply(turned[s].q); }
    else { wring('lowerarm02.' + s, 0); wr.quaternion.identity(); }
    la.updateMatrixWorld(true); if (o.curl !== undefined) curl(s, sg, o.curl, o.thumb ?? o.curl * .5, o.fan);
  }
  /** The hands of an action. `K.aR` and `K.aL` keep an arm at its place while the legs walk; with `K.abs` the hands are measured from the feet, to reach the ground. */
  const NIL = new V3(), fits = new Map(), lastF = {}; let armT = 0;
  function fitOf(s, grip) { if (!fits.has(grip)) { const was = ARM[s].map(b => b.quaternion.clone()); fingers(s, s === 'L' ? 1 : -1, 0, 0, 0); B['wrist.' + s].updateMatrixWorld(true); fits.set(grip, close(B, s, { k: knuckle[s].map(q => q && q.k), thumb: thumb[s], along: AR[s].h0 }, kh, grip)); ARM[s].forEach((b, i) => b.quaternion.copy(was[i])); B['wrist.' + s].updateMatrixWorld(true); } return fits.get(grip); }
  /** Fingers open and close, they do not jump from one shape to the next. */
  function fist(s, grip, k) { if (grip) { const f = fitOf(s, grip); for (const n in f) B[n].quaternion.copy(f[n]); } const o = lastF[s] ||= {}, had = o.on, e = 1 - Math.exp(-Math.max(0, st.t - (o.t ?? st.t)) * k); for (let i = 1; i <= 5; i++) for (let j = 1; j <= 3; j++) { const n = `finger${i}-${j}.${s}`, q = B[n].quaternion; if (had && o[n]) o[n].slerp(q, e); else o[n] = q.clone(); q.copy(o[n]); } o.t = st.t; o.on = true; }
  function arms(K) {
    shoulders(mid); const w = Math.max(K.w, K.aR || 0), wl = Math.max(K.w * K.L.w, K.aL || 0), from = K.abs ? NIL : mid;
    if (w > .001) { // the blade's direction and the side its edge leads to settle the whole hand
      const { p, D, E } = K.R; aH.copy(D).multiplyScalar(LEAD[0]).addScaledVector(E, LEAD[1]).normalize(); aZ.copy(D).multiplyScalar(LEAD[1]).addScaledVector(E, -LEAD[0]).normalize(); aN.crossVectors(aZ, aH);
      blend('R', { at: [p.x + from.x / kh, p.y + from.y / kh, p.z + from.z / kh], hand: aH.toArray(), palm: aN.toArray(), pole: K.R.pole, curl: K.grip ? undefined : K.R.curl, thumb: K.R.thumb }, w); } else held.R = turned.R = null;
    if (wl > .001) { const l = K.L, o = { at: [l.p.x + from.x / kh, l.p.y + from.y / kh, l.p.z + from.z / kh], pole: l.pole, curl: K.gripL ? undefined : l.curl, thumb: l.thumb ?? .4 }; if (l.H) { o.hand = l.H.toArray(); o.palm = l.N.toArray(); } K.both?.(o, mid); blend('L', o, wl); } else held.L = turned.L = null;
    if (K.grip || w > .001 && K.R.curl !== undefined) fist('R', K.grip, K.quick || 60); else if (lastF.R) lastF.R.on = false;
    if (K.gripL || wl > .001) fist('L', K.gripL, K.quick || 60); else if (lastF.L) lastF.L.on = false;
  }
  function applyPose() {
    if (pose.seat) { const o = pose.seat; rp.set(0, o.y, o.z || 0); e1.set(o.lean, 0, 0, 'YXZ'); bodyQ.setFromEuler(e1); B.root.position.copy(rp); B.root.quaternion.copy(bodyQ); for (const s of ['L', 'R']) { const f = tgt[s], g = L[s]; f.x = g.sg * o.feet[0] * kh; f.y = g.ank.y + (o.feet[2] || 0) * kh; f.z = o.feet[1] * kh; f.pitch = o.feet[3] || 0; f.toe = 0; plant(s, 1); solveLeg(s); } const b = Math.sin(st.t * 1.1); setE('spine03', o.curl * .5, 0, 0); setE('spine02', o.curl + .025 * b, 0, 0); setE('spine01', o.curl * .6 - .015 * b, 0, 0); if (o.head) { const k = [.3, .3, .2, .3]; ['neck01', 'neck02', 'neck03', 'head'].forEach((n, i) => setE(n, o.head[0] * k[i], o.head[1] * k[i], o.head[2] * k[i])); } }
    ch.root.updateMatrixWorld(true); for (const s of ['L', 'R']) { const o = pose[s]; if (!o || o.w === 0) continue; if (o.w === undefined || o.w >= 1) { reach(s, o); continue; } const A = ARM[s], was = A.map(b => b.quaternion.clone()); reach(s, o); A.forEach((b, i) => b.quaternion.slerpQuaternions(was[i], b.quaternion.clone(), o.w)); }
  }
  // ---- expressions and speech ----
  const F = createFace(ch, ch.who); let heard = null, talkT = 0, talkA = 0;
  function face(dt, watching) { talkT = Math.max(0, talkT - dt); talkA += ((talkT > 0 ? 1 : 0) - talkA) * (1 - Math.exp(-dt * 14)); F.update(dt, talkT > 0, talkT > 0 && heard ? heard() : null, watching); st.shut = F.shut; }
  // ---- hands that speak: now and then one of them, or both, takes part in what is being said ----
  const SAYS = { neutral: ['tell', 'tell', 'point', 'low'], happy: ['tell', 'shrug', 'heart', 'low'], nervous: ['wring', 'heart', 'tell'], sad: ['heart', 'low', 'wring'], suspicious: ['point', 'tell'], surprised: ['shrug', 'heart'], angry: ['fist', 'point', 'fist'] }; const G = { def: null, side: 'R', w: 0, t: 0, len: 0, rest: .25 };
  const free = s => pose?.busy !== s && !pose?.live && !pose?.seat && !(ch.busy?.(s));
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
      st.t += dt; const amt = ss(.02, .9, speed); st.move += (amt - st.move) * (1 - Math.exp(-dt * 9)); const rT = ss(1.7, 2.9, speed); st.run += (rT - st.run) * (1 - Math.exp(-dt * 6)); const m = st.move, r = st.run; narrow = ch.tight || 0; const cyc = mix(1.30, 2.35, r) * kh * (1 - .40 * narrow * mix(.45, 1, r)); if (m > .01) st.phase = (st.phase + speed / (cyc * Math.max(m, .35)) * dt) % 1; else st.phase = 0;
      const p = st.phase, c = Math.cos(TAU * p), s1 = Math.sin(TAU * p), c2 = Math.cos(TAU * 2 * p), idle = 1 - m; st.toeIdle = idle; const mb = F.body; st.air = (st.air || 0) + dt * 1.55 * mb[5]; const br = Math.sin(st.air), deep = mb[6]; ch.own.breath.value = br * deep; const sway = (Math.sin(st.t * .55) + .5 * Math.sin(st.t * .23 + 1.7)) * idle;
      // left foot strikes at p = 0
      const bounce = mix(-.020 * Math.cos(TAU * 2 * p - .25), .045 * Math.cos(TAU * 2 * p - TAU * .52 ), r) * m; rp.copy(rootRest); rp.y += -.006 * idle - mix(.022, .055, r) * m + bounce; rp.x += (.018 * s1 * (1 - r * .6)) * m + sway * .016; rp.z += .01 * m;
      jv += (-jx * 190 - jv * 17) * dt; jx += jv * dt; const lean = mix(.03, .20, r) * m + jx + mb[4] * idle + (pose?.lean || 0); const K = ch.act || CALM, kw = K.w; rp.addScaledVector(K.hip, kw * kh); e1.set(lean * .55 + K.lean * kw, -.10 * c * m * mix(1, 1.5, r) + K.yaw * kw, (-.055 * s1 * (1 - r * .5)) * m + sway * .035 - turn * .06 * m + K.roll * kw, 'YXZ'); bodyQ.setFromEuler(e1); B.root.position.copy(rp); B.root.quaternion.copy(bodyQ);
      for (const s of ['L', 'R']) { const f = footTarget(L[s], (p + (s === 'L' ? 0 : .5)) % 1, r, m, tgt[s]); f.x = L[s].ank.x * mix(1, mix(.42, .30, r), m); f.z += L[s].ank.z + idle * (s === 'L' ? .02 : -.03); f.yaw = 0; if (kw > .001) { step(s, K.feet[s], f, kw); continue; } plant(s, 1 - m * ss(.0, .012, f.lift)); solveLeg(s); }
      // spine unwinds the hips so the head stays level
      const tw = .10 * c * m * mix(1, 1.5, r), sl = .055 * s1 * (1 - r * .5) * m - sway * .035; const sp = (b, k, bend) => setE(b, bend + K.bend * k * kw, tw * 1.9 * k + turn * .10 * k + K.tw * k * kw, sl * 1.15 * k + K.side * k * kw); sp('spine05', .12, lean * .05); sp('spine04', .2, lean * .1); const sunk = mb[3] * mix(1, .5, m); sp('spine03', .24, lean * .12 - .005 * br * deep + sunk * .5); sp('spine02', .24, .010 * br * deep + sunk); sp('spine01', .2, -.008 * br * deep + sunk * .4);
      // head: level, looks at the camera when it is in front
      let hy = Math.sin(st.t * .31) * .16 * idle, hp = Math.sin(st.t * .43) * .03; let lw = 0; if (look) { ch.root.updateMatrixWorld(true); const l = look.clone().sub(B['neck03'].getWorldPosition(new V3()).add(new V3(0, .12, 0))); l.applyQuaternion(ch.root.getWorldQuaternion(new Q()).invert()); const ay = Math.atan2(l.x, l.z), ap = -Math.atan2(l.y, Math.hypot(l.x, l.z)); lw = ss(2.1, 1.2, Math.abs(ay)) * mix(1, .45, m); st.gy = clamp(ay, -1.25, 1.25); st.gp = clamp(ap, -.5, .5); }
      st.lookW += (lw - st.lookW) * (1 - Math.exp(-dt * 3)); st.hy = (st.hy || 0) + (mix(hy, (st.gy || 0) * .72, st.lookW) - (st.hy || 0)) * (1 - Math.exp(-dt * 5)); st.hp = (st.hp || 0) + (mix(hp, (st.gp || 0) * .55, st.lookW) - (st.hp || 0)) * (1 - Math.exp(-dt * 5));
      // talking moves the head: it dips on the stressed words, leans and turns a little; whoever listens nods now and then
      const T = st.t, tk = talkA, beat = F.accent, nod = st.listen ? Math.pow(Math.max(0, Math.sin(T * 1.05 + 2)), 14) * Math.sin(T * 7.5) * .09 : 0; st.sp = (st.sp || 0) + ((tk * (.085 * beat + .05 * F.open - .035) + nod) - (st.sp || 0)) * (1 - Math.exp(-dt * 11)); st.sy = tk * (.085 * Math.sin(T * 1.7) + .04 * Math.sin(T * 3.7 + 2)); st.sr = (tk * .075 + .022 * idle) * Math.sin(T * 1.15 + .6) + (st.listen ? .045 : 0) * Math.sin(T * .5);
      const nu = F.hy + mb[0] + F.chin; st.sr += mb[1]; const ny = -clamp((K.yaw + K.tw) * .92 - K.look, -1.3, 1.3) * kw + st.hy + F.hx * (1 - .5 * m) + st.sy - tw * .9 - turn * .10 + turn * .18 * m, np = -(K.lean + K.bend) * .75 * kw + (K.nod || 0) + st.hp + nu - sunk * 1.6 + st.sp - lean * .75 + .010 * c2 * m; setE('neck01', np * .2, ny * .2, 0); setE('neck02', np * .25, ny * .25, 0); setE('neck03', np * .25, ny * .25, st.sr * .3); setE('head', np * .3, ny * .3, sway * -.02 + st.sr * .7);
      const ey = clamp((st.gy || 0) * st.lookW - (st.hy + F.hx) * st.lookW + F.gx, -.46, .46), ep = clamp((st.gp || 0) * st.lookW - (st.hp + nu) * st.lookW + F.gy, -.32, .32);
      const bl = Math.max(st.shut || 0, F.blink);
      for (const s of ['L', 'R']) { setE('eye.' + s, ep, ey, 0); setE('orbicularis03.' + s, .04 + ep * .5 + bl * .52, 0, 0); setE('orbicularis04.' + s, -bl * .10 + ep * .2, 0, 0); }
      if (ch.act) for (const s of ['L', 'R']) { wring('upperarm02.' + s, 0); wring('lowerarm02.' + s, 0); if (K.w <= .001) { wring('upperleg02.' + s, 0); wring('lowerleg02.' + s, 0); } B['shoulder01.' + s].quaternion.identity(); }
      // arms swing against the legs
      for (const s of ['L', 'R']) { const sg = L[s].sg, sw = (s === 'L' ? 1 : -1) * Math.cos(TAU * p - .15); const am = mix(.30, .72, r) * m; setE('clavicle.' + s, 0, sg * sw * -.05 * m, sg * (.014 * br * deep * idle + .03 * r * m + mb[2] * .16 + shrug * .20)); setE('upperarm01.' + s, sw * am + mix(0, .16, r) * m + .02 * br * idle, 0, sg * (.02 + .015 * br * idle + .05 * r)); const flex = mix(.05 + .02 * br, mix(.20, 1.42, r) + (-sw) * mix(.20, .22, r), m); setE('lowerarm01.' + s, -Math.max(flex, .02), 0, sg * -.02); B['lowerarm01.' + s].quaternion.multiply(q1.setFromAxisAngle(Y, -sg * mix(0, .5, r * m))); setE('wrist.' + s, .05 * sw * m, 0, sg * .04 * Math.sin(st.t * .8));
        fingers(s, sg, r * m, idle, sw * m); }
      if (pose) applyPose(dt);
      if (ch.act) arms(ch.act);
      shrug = gesture(dt, T, m);
      face(dt, st.lookW > .4); if (!st.far) ch.mask?.update();
      ch.root.updateMatrixWorld(true); const bd = (a, b) => B[a].quaternion.w < 1 ? 2 * Math.acos(clamp(Math.abs(B[a].quaternion.w), 0, 1)) : 0; ch.own.bend.value.set(ss(.35, 1.5, bd('lowerarm01.L')), ss(.35, 1.5, bd('lowerarm01.R')), ss(.3, 1.4, bd('lowerleg01.L')), ss(.3, 1.4, bd('lowerleg01.R')));
      dress(dt, tw * 1.9 + turn * .10 + st.sy * .6, sunk * 5 + (pose?.seat ? .8 : 0) + lean * 1.2);
    },
    cloth, tgt, fitOf, /** The middle of the shoulders and the hands, seen from the feet. */ where(out) { shoulders(out.mid); toLocal(B['wrist.R'], out.R); toLocal(B['wrist.L'], out.L); return out; }, /** Makes one gesture now (for the workshop). */ gest(n) { G.def = POSES.say[n]; G.side = G.def.both ? 'LR' : free('R') ? 'R' : 'L'; G.t = 0; G.len = 2; },
  };
  function fingers(s, sg, fist, idle, sw) {
    const K = knuckle[s] || (knuckle[s] = [0, 0, 2, 3, 4, 5].map(i => { if (!i) return null; const b = rest('finger5-1.' + s).sub(rest('finger2-1.' + s)).normalize(), d = rest(`finger${i}-3.${s}`).sub(rest(`finger${i}-1.${s}`)).normalize(), k = b.clone().addScaledVector(d, -b.dot(d)).normalize(); return { k, n: k.clone().cross(d).multiplyScalar(sg) }; }));
    for (let i = 2; i <= 5; i++) { const rl = (.05 * Math.sin(st.t * .7 + i * .8) + .04) * idle + .20 * (1 - idle) * (1 - fist) + .06 * sw * (i - 2) * .3; for (let j = 1; j <= 3; j++) B[`finger${i}-${j}.${s}`].quaternion.setFromAxisAngle(K[i].k, sg * (rl + fist * [.75, .95, .55][j - 1])); }
    const th = thumb[s] || (thumb[s] = (() => { const d = rest('finger1-3.' + s).sub(rest('finger1-1.' + s)), c = rest('finger3-1.' + s).sub(rest('finger1-1.' + s)); return d.cross(c).normalize(); })()); B['finger1-2.' + s].quaternion.setFromAxisAngle(th, .30 * fist + .03 * Math.sin(st.t * .6) * idle); B['finger1-3.' + s].quaternion.setFromAxisAngle(th, .5 * fist);
  }
}

