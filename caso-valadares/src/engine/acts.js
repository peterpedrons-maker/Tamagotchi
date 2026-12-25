// Acting: what people do in the filmed scenes. Everything here works on top of a pose; time and phase come from outside, so a scene plays the
// same way every time it is played.
import * as THREE from 'three';
import { POSES } from './poses.js';
const V3 = THREE.Vector3, PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
const ZERO = { x: 0, y: 0, z: 0, pitch: 0, yaw: 0, roll: 0, bend: 0, twist: 0, side: 0, hp: 0, hy: 0, hr: 0, sh: 0 };

/** A body to act with: its channels set to nothing. Call it first in every frame. */
export const body = a => a.mo.state.act = Object.assign(a.mo.state.act || {}, ZERO);
export const relax = a => { a.mo.state.act = null; a.mo.state.tread = null; for (const v of a.fig.own.press.value) v.w = 0; };
/** Feet that step where the body goes, one every `P` seconds. */
export const feet = (a, P, o = {}) => a.mo.state.tread = { P, ...o };
/** One of the poses, copied so its hands may move. */
export const own = (a, name) => { a.setPose(name); const c = { ...(a.own || {}) }; for (const s of ['L', 'R']) if (c[s]) c[s] = { ...c[s], at: [...c[s].at] }; a.own = c; a.mo.setPose(c, true); return c; };

const F4 = c => Array.isArray(c) ? c : [c, c, c, c], full = o => ({ at: o.at, hand: o.hand || [0, -.9, .4], palm: o.palm || [-.9, 0, -.3], curl: F4(o.curl ?? .4), thumb: o.thumb ?? .3, pole: o.pole || [.55, -.55, -.6] });
export const HANG = { at: [.215, .80, .05], hand: [.02, -.98, .18], palm: [-.95, 0, -.2], curl: .38, thumb: .2, pole: [.50, -.40, -.78] };
/** Moves a hand from one attitude to another: `k` from 0 to 1, or a list of [time, attitude] followed at `t`. What it holds stays held. */
export function hand(a, s, from, to, k) {
  if (!a.own) a.own = {}; const p = full(from), q = full(to), h = a.own[s] ||= {}, L = (u, v) => u.map((x, i) => mix(x, v[i], k)); h.at = L(p.at, q.at); h.hand = L(p.hand, q.hand); h.palm = L(p.palm, q.palm); h.pole = L(p.pole, q.pole); if (!h.grip) { h.curl = L(p.curl, q.curl); h.thumb = mix(p.thumb, q.thumb, k); } h.lift = 0; if (a.mo.getPose() !== a.own) a.mo.setPose(a.own, true); return h;
}
export function follow(a, s, K, t) { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; return hand(a, s, K[i][1], K[i + 1][1], ss(K[i][0], K[i + 1][0], t)); }
/** A point of the world, told in the terms a hand understands. */
export function near(a, s, x, y, z) { const p = a.root.position, dx = x - p.x, dz = z - p.z, c = Math.cos(a.heading), n = Math.sin(a.heading), k = a.fig.kh; return [(dx * c - dz * n) / k * (s === 'L' ? 1 : -1), (y - p.y - (a.mo.state.rise || 0)) / k, (dx * n + dz * c) / k]; }

/** Nobody stands like a post: weight goes from one leg to the other, the chest follows, the head wanders. `n` makes people different. */
export function alive(a, t, n = 0, k = 1) {
  const A = body(a), T = t * (1.12 + .14 * Math.sin(n * 7)) + n * 5.3, u = Math.sin(T * 1.25), w = Math.sign(u) * Math.pow(Math.abs(u), .75) * k, v = Math.sin(T * 2.9 + n) * k; A.x = .034 * w + .010 * v; A.z = .013 * Math.cos(T * 2.9 + n) * k; A.roll = .034 * w; A.side = -.042 * w; A.yaw = .05 * Math.sin(T * .63) * k; A.twist = .13 * Math.sin(T * .81 + 1) * k; A.bend = (.024 * Math.sin(T * 2.1) + .020 * Math.sin(T * 3.7 + n)) * k; A.sh = .10 * Math.max(0, Math.sin(T * 2.1)) * k; A.hr = (.05 * Math.sin(T * .97 + 2) ) * k + .035 * v; A.hp = .035 * Math.sin(T * 2.6 + 1) * k; A.hy = .10 * Math.sin(T * .71 + n) * k; return A;
}
/** The body keeps the beat: `p` in beats. */
export function groove(a, p, k = 1) { const A = a.mo.state.act, u = Math.sin(p * PI); A.x += .022 * u * k; A.roll += .02 * u * k; A.side -= .030 * u * k; A.y -= .005 * Math.abs(Math.cos(p * PI)) * k; A.hr += .05 * u * k; A.sh += .10 * Math.abs(u) * k; return A; }
/** Laughter starts in the belly: back, shaking, the shoulders with it. `fold` throws the person forward instead. */
export function laugh(a, t, k, fold = 0) { if (k <= 0) return; const A = a.mo.state.act, h = Math.sin(t * 25) * (.7 + .3 * Math.sin(t * 6.1)); A.bend += k * (mix(-.13, .34, fold) + .032 * h); A.pitch += k * mix(-.05, .10, fold); A.sh += k * (.35 + .28 * h); A.hp += k * mix(-.16, .02, fold); A.y -= k * (.012 + .004 * h); A.hr += k * .06 * Math.sin(t * 3.3); }
export const mouthLaugh = clock => () => { const t = clock(); return [.50 + .34 * Math.sin(t * 25), .1, 0, 0, 0, 0]; };

const inward = (a, n, k = 1) => { const c = Math.cos(a.heading), s = Math.sin(a.heading); return [(n.x * c - n.z * s) * k, n.y * k, (n.x * s + n.z * c) * k]; }, nrm = new V3(), foot = new V3();
/** Two people in one another's arms, turning about (x, z). `q` is where he looks, `P` the time of a step. The hands meet in the air and rest on the other's clothes,
    wherever those are; they stand a little to the side of each other, so that the steps have room, and her skirt gives way to his legs. */
export function dance(m, w, x, z, q, dt, { P = .46, gap = .275, sway = 1, phase = 0 } = {}) {
  const f = [Math.sin(q), Math.cos(q)], l = [Math.cos(q), -Math.sin(q)], off = .050; if (!m.mo.state.tread) { feet(m, P, { first: 'L', at: phase * P, wide: .62 }); feet(w, P, { first: 'R', at: phase * P, wide: .55 }); }
  m.root.position.x = x - f[0] * gap + l[0] * off; m.root.position.z = z - f[1] * gap + l[1] * off; w.root.position.x = x + f[0] * gap - l[0] * off; w.root.position.z = z + f[1] * gap - l[1] * off; m.heading = q; w.heading = q + PI; m.speed = w.speed = 0;
  const T = m.mo.state.tread, b = Math.sin((T.t || 0) / P * PI) * (T.side === 'L' ? 1 : -1) * sway, A = body(m), B = body(w); T.beat = b; A.roll = .020 * b; A.side = -.030 * b; B.roll = -.020 * b; B.side = .030 * b; A.bend = -.03; B.bend = -.05; B.twist = .06; A.twist = -.04; A.hy = -.10; B.hy = .16; A.hr = .05 * b; B.hr = -.05 * b + .06;
  const ym = m.root.position.y, km = m.fig.kh, kw = w.fig.kh, C = [x, z], up = ym + 1.27 * (km + kw) / 2 + .018 * b, W = (sl, y, sf) => [C[0] + l[0] * sl + f[0] * sf, y, C[1] + l[1] * sl + f[1] * sf];
  const J = (a, s, pt, h, p, curl, thumb, pole) => { const o = (a.own ||= {})[s] ||= {}; o.at = near(a, s, ...pt); if (s === 'R') { h = [-h[0], h[1], h[2]]; p = [-p[0], p[1], p[2]]; } o.hand = h; o.palm = p; o.curl = curl; o.thumb = thumb; o.pole = pole; o.lift = 0; o.w = undefined; };
  // directions here are each one's own: x to the left hand's side
  J(m, 'L', W(.50, up, -.035), [.30, .92, .05], [-.25, -.05, .96], .62, .5, [.62, -.75, -.2]); J(w, 'R', W(.50, up + .012, .050), [-.30, .93, .05], [.25, .04, .96], .72, .5, [.62, -.75, -.2]);
  const HM = m.fig.hull, HW = w.fig.hull; if (HM && HW) { HM.sync(); HW.sync();
    // his right hand under her shoulder blade
    { const p = HW.at(1.165 * kw, PI * .80, .022, nrm), n = inward(m, nrm, -1), h = [.62, .10, .60], d = h[0] * n[0] + h[1] * n[1] + h[2] * n[2], H = new V3(h[0] - n[0] * d, h[1] - n[1] * d, h[2] - n[2] * d).normalize(), c = Math.cos(q), s = Math.sin(q), k = .095 * km; J(m, 'R', [p.x - (H.x * c + H.z * s) * k, p.y - H.y * k, p.z - (-H.x * s + H.z * c) * k], [H.x, H.y, H.z], n, .16, .15, [.86, -.45, -.10]); }
    // her left hand on his arm, just below the shoulder
    { const S = m.fig.B['upperarm01.R'].getWorldPosition(new V3()), E = m.fig.B['lowerarm01.R'].getWorldPosition(new V3()), o = [-l[0], -l[1]], p = S.lerp(E, .22); J(w, 'L', [p.x + o[0] * .050 * km - f[0] * -.075, p.y + .058 * km, p.z + o[1] * .050 * km - f[1] * -.075], [-.12, .30, .94], [-.55, -.82, .18], .30, .2, [.80, -.62, -.10]); } }
  const pr = w.fig.own.press.value; ['L', 'R'].forEach((s, i) => { const h = m.fig.B['upperleg01.' + s].getWorldPosition(foot); pr[i * 2].set(h.x, h.y, h.z, .115 * km); m.fig.B['foot.' + s].getWorldPosition(foot); pr[i * 2 + 1].set(foot.x + f[0] * .08, foot.y, foot.z + f[1] * .08, .125 * km); });
  for (const a of [m, w]) if (a.mo.getPose() !== a.own) a.mo.setPose(a.own, true);
}
/** Walks along a line of points, turning like a person; true while there is still road. */
export function walk(a, K, v, dt, o) { o.i ??= 1; const p = a.root.position; if (o.i >= K.length) { a.speed += (0 - a.speed) * (1 - Math.exp(-dt * 7)); return false; } const [x, z] = K[o.i], dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz), last = o.i === K.length - 1; if (d < (last ? .06 : .45)) { o.i++; return true; } let da = Math.atan2(dx, dz) - a.heading; da -= 2 * PI * Math.round(da / (2 * PI)); const tn = clamp(da * 4, -2.6, 2.6); a.heading += tn * dt; a.turn = tn * .35; a.speed += ((last ? Math.min(v, .25 + d * 2) : v) - a.speed) * (1 - Math.exp(-dt * 5)); p.x += Math.sin(a.heading) * a.speed * dt; p.z += Math.cos(a.heading) * a.speed * dt; return true; }
/** Turns on the spot, stepping. */
export function turn(a, to, dt, v = 2.6) { let da = to - a.heading; da -= 2 * PI * Math.round(da / (2 * PI)); a.heading += clamp(da * 5, -v, v) * dt; }
export { ss, mix, clamp, V3, POSES };
