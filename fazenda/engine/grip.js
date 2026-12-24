// Things in the hand are solid: every finger closes on its own, joint after joint, and stops where it touches.
import * as THREE from 'three';
const V3 = THREE.Vector3, Q = THREE.Quaternion, clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** Half the thickness of the three parts of each finger, thumb first, in metres (measured on the hand itself). */
const THICK = [[.0135, .0122, .0108], [.0100, .0092, .0074], [.0118, .0106, .0084], [.0136, .0126, .0104], [.0112, .0098, .0084]];
/** How far the palm stands out from the line between the wrist and the knuckles. */
export const PALM = .0225;
const MOST = [1.45, 1.70, 1.10], STEP = .035, SKIN = .0006;

/** A solid made of round links: [x, y, z, radius] one after the other. Gives the distance from a point to its surface, below zero inside. */
export function links(L) {
  return p => { let best = 9; for (let i = 0; i + 1 < L.length; i++) { const [ax, ay, az, ar] = L[i], b = L[i + 1], x = b[0] - ax, y = b[1] - ay, z = b[2] - az, t = clamp(((p.x - ax) * x + (p.y - ay) * y + (p.z - az) * z) / (x * x + y * y + z * z), 0, 1); best = Math.min(best, Math.hypot(p.x - ax - x * t, p.y - ay - y * t, p.z - az - z * t) - ar - (b[3] - ar) * t); } return best; };
}

/** Closes hand `s` round a solid. `gap(world point)` is the distance to its surface; `axes` = { k: [bend axis of fingers 2..5], thumb, along }. Returns the turn of every joint. */
export function close(B, s, axes, kh, gap) {
  const J = i => [1, 2, 3].map(j => B[`finger${i}-${j}.${s}`]), P = [0, 1, 2, 3].map(() => new V3()), p = new V3(), out = {}, q = new Q();
  const spread = (i, joints) => { const T = THICK[i - 1]; joints[0].updateMatrixWorld(true); joints.forEach((b, j) => b.getWorldPosition(P[j])); joints[2].localToWorld(P[3].copy(joints[2].position).multiplyScalar(i === 1 ? .62 : .72)); /* the fingertip turns with its own joint */ let hit = 0, near = 9, tip = 9; for (let j = 0; j < 3; j++) for (let k = j || i === 1 ? 0 : 2; k < 5; k++) { const t = k / 4, r = (j < 2 ? T[j] + (T[j + 1] - T[j]) * t : T[2] * (1 - .22 * t)) * kh, d = gap(p.copy(P[j]).lerp(P[j + 1], t)) - r; if (i === 1 && !j && t < .6) continue; if (d < SKIN - (j ? .0015 * (1 - t) * kh : 0)) hit = Math.max(hit, j + 1); /* flesh gives a little next to a joint */ if (j === 2) near = Math.min(near, d); if (j === 2 && k === 4) tip = d; } return { hit, near: Math.max(near, 0) + .35 * Math.max(tip, 0) }; };
  const bend = (joints, turn, sg, axis, a) => { joints.forEach((b, j) => { if (turn[j]) b.quaternion.copy(turn[j]).multiply(q.setFromAxisAngle(axis, sg * a[j])); else b.quaternion.setFromAxisAngle(axis, sg * a[j]); }); };
  const shut = (i, joints, base, sg, axis, most, rate, a = [0, 0, 0]) => { let locked = 0; bend(joints, base, sg, axis, a); let now = spread(i, joints); for (let n = 0; n < 90 && locked < 3; n++) { const was = a.slice(); for (let j = locked; j < 3; j++) a[j] = Math.min(most[j], a[j] + STEP * rate[j]); if (a.every((v, j) => v === was[j])) break; bend(joints, base, sg, axis, a); const r = spread(i, joints); if (r.hit) { for (let j = locked; j < 3; j++) a[j] = was[j]; bend(joints, base, sg, axis, a); locked = r.hit; } else now = r; } return { a, near: now.near }; };
  const sg = s === 'L' ? 1 : -1; gap.start?.();
  for (let i = 2; i <= 5; i++) { const joints = J(i); shut(i, joints, [], sg, axes.k[i], gap.most?.[i] || MOST, [.85, 1, .6], [-.75, -.55, -.30]); /* the hand opens first */ joints.forEach((b, j) => { out[`finger${i}-${j + 1}.${s}`] = b.quaternion.clone(); }); }
  // the thumb first looks for the side it can close from
  const joints = J(1); let best = null; for (let o = -1.4; o <= 1.01; o += .1) for (const w of [0, -.35, -.7]) { const base = [new Q().setFromAxisAngle(axes.along, sg * o)], from = [w, w * .5, w * .4]; bend(joints, base, 1, axes.thumb, from); if (spread(1, joints).hit) continue; const r = shut(1, joints, base, 1, axes.thumb, [.35, .70, .85], [.5, .8, 1], from.slice()), v = r.near + .0015 * Math.abs(o) + .0015 * Math.abs(w) + .006 * Math.max(0, -r.a[1] - r.a[2]); if (!best || v < best.v) best = { v, q: joints.map(b => b.quaternion.clone()) }; }
  joints.forEach((b, j) => { out[`finger1-${j + 1}.${s}`] = best ? best.q[j] : new Q(); }); for (const n in out) B[n].quaternion.copy(out[n]); return out;
}

const a_ = new V3(), b_ = new V3(), n_ = new V3(), w_ = new V3();
/** The hand as a place to put things: x along the hand, y out of the palm, z across it (towards the thumb on the right hand, away from it on the left). */
export function palmOf(B, s, kh, out) {
  const at = n => B[`${n}.${s}`]; at('wrist').getWorldPosition(w_); at('finger3-1').getWorldPosition(a_).sub(w_).normalize(); at('finger5-1').getWorldPosition(b_).sub(at('finger2-1').getWorldPosition(n_)); n_.crossVectors(b_, a_).multiplyScalar(s === 'R' ? -1 : 1).normalize(); b_.crossVectors(a_, n_); return out.makeBasis(a_, n_, b_).scale(b_.set(kh, kh, kh)).setPosition(w_);
}
/** Where a thing sits in the hand: its own y and z axes and the place of its origin, all as [along, out of the palm, across]. */
export function seat(y, z, at) { const Y = new V3(...y).normalize(), Z = new V3(...z), X = new V3().crossVectors(Y, Z).normalize(); Z.crossVectors(X, Y); return new THREE.Matrix4().makeBasis(X, Y, Z).setPosition(...at); }
/** The solid of a thing seated in hand `s`, ready to be closed on. */
export function solidIn(B, s, kh, place, shape, most) { const M = new THREE.Matrix4(), p = new V3(), g = w => shape(p.copy(w).applyMatrix4(M)) * kh; g.start = () => palmOf(B, s, kh, M).multiply(place).invert(); g.most = most; return g; }
/** A box, by its half sizes. */
export function slab(x, y, z) { return p => { const a = Math.abs(p.x) - x, b = Math.abs(p.y) - y, c = Math.abs(p.z) - z; return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0); }; }
