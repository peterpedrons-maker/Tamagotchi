// Íris fighting. Every blow is a handful of key poses for the whole body: hips, spine, the blade and the left hand,
// plus the steps the feet take. Curves run through the poses, the feet stay nailed to the ground between steps, and the
// coat, the scarf and the hair follow on their own (engine/motion.js, engine/hair.js).
import * as THREE from 'three';
import { seat, links, solidIn, palmOf, PALM } from '../engine/grip.js';
import { HAIR } from '../engine/hair.js';
import { bladeMesh } from './props.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, TAU = Math.PI * 2;

// ---------- the poses ----------
// Everything is seen from Íris: x to her left, y up, z ahead. Hands (`R`, `L`) are measured from the middle of her shoulders.
// R = [where the wrist is, where the blade points, where its edge leads]. yaw > 0 turns to her left.
const GUARD = { hip: [0, -.055, .01], yaw: -.42, lean: .07, roll: 0, tw: .10, bend: .06, side: 0, R: [[-.24, -.22, .27], [-.16, .87, .46], [.62, -.27, .72]], L: [.17, -.22, .27] };
const GUARD_FEET = [['L', .10, .13, -.05], ['R', -.13, -.17, -.62]]; // foot, x, z, how far it turns out
export const ACTS = {
  guard: { dur: 1e9, keys: [{ t: .24, ...GUARD }], steps: [['L', .02, .18, .10, .13, -.05, .03], ['R', .10, .26, -.13, -.17, -.62, .03]] },
  // 1: from high on the right, down across the body
  corte1: { dur: .66, next: .33, hit: [.15, .25], reach: 1.45, arc: 1.25, power: 1, trail: [.125, .29], go: [[0, 0], [.09, -.05], [.21, .42], [.34, .50], [.66, .50]],
    keys: [
      { t: .10, hip: [-.03, -.05, -.05], yaw: -.62, lean: -.04, roll: .05, tw: -.55, bend: -.04, side: .10, R: [[-.36, .16, -.05], [-.38, .72, -.58], [-.30, .62, .72]], L: [.16, -.06, .32] },
      { t: .165, hip: [.0, -.10, .06], yaw: -.15, lean: .08, tw: -.12, bend: .08, side: .02, R: [[-.32, .10, .27], [-.62, .45, .64], [.62, -.30, .72]], L: [.24, -.14, .20] },
      { t: .205, hip: [.02, -.13, .10], yaw: .25, lean: .13, tw: .25, bend: .14, side: -.05, R: [[-.06, -.07, .43], [.12, -.04, .99], [.88, -.46, -.10]], L: [.28, -.22, .06] },
      { t: .255, hip: [.03, -.14, .12], yaw: .48, lean: .14, tw: .48, bend: .16, side: -.08, R: [[.20, -.24, .33], [.86, -.44, .24], [.10, -.55, -.82]], L: [.29, -.26, -.06] },
      { t: .34, hip: [.03, -.13, .12], yaw: .54, lean: .12, tw: .55, bend: .15, side: -.08, R: [[.25, -.29, .22], [.72, -.42, -.55], [-.15, -.85, -.45]], L: [.28, -.27, -.09] },
      { t: .44, hip: [.02, -.10, .09], yaw: .42, lean: .10, tw: .40, bend: .12, side: -.05, R: [[.22, -.30, .24], [.78, -.32, -.52], [-.05, -.88, -.40]], L: [.26, -.28, .0] },
      { t: .66, ...GUARD }],
    steps: [['R', .07, .20, -.13, .74, -.12, .07], ['L', .20, .31, .13, .24, .55, .03], ['R', .46, .60, -.13, .33, -.62, .04], ['L', .52, .66, .10, .63, -.05, .03]] },
  // 2: the way back, rising from the left hip
  corte2: { dur: .66, next: .32, hit: [.13, .24], reach: 1.45, arc: 1.3, power: 1, trail: [.105, .28], go: [[0, 0], [.08, .0], [.20, .42], [.32, .52], [.66, .52]],
    keys: [
      { t: .085, hip: [.03, -.13, .02], yaw: .60, lean: .12, roll: -.04, tw: .60, bend: .14, side: -.10, R: [[.25, -.22, .16], [.58, -.30, -.75], [-.70, .15, -.62]], L: [.25, -.26, -.10] },
      { t: .145, hip: [.02, -.11, .07], yaw: .15, lean: .08, tw: .18, bend: .08, side: -.04, R: [[.17, -.10, .36], [.92, -.06, .38], [.36, .26, .90]], L: [.25, -.19, .12] },
      { t: .185, hip: [.0, -.15, .10], yaw: -.18, lean: .09, tw: -.16, bend: .02, side: .02, R: [[-.06, .02, .43], [.10, .16, .98], [-.92, .36, .06]], L: [.22, -.16, .20] },
      { t: .235, hip: [-.03, -.17, .11], yaw: -.50, lean: .06, tw: -.46, bend: .0, side: .12, R: [[-.34, .14, .24], [-.86, .36, .30], [-.28, .30, -.90]], L: [.15, -.16, .28] },
      { t: .32, hip: [-.04, -.17, .11], yaw: -.62, lean: .05, tw: -.56, bend: -.02, side: .15, R: [[-.40, .17, .06], [-.70, .48, -.53], [.40, .42, -.80]], L: [.09, -.17, .31] },
      { t: .43, hip: [-.03, -.14, .08], yaw: -.56, lean: .04, tw: -.44, bend: .0, side: .10, R: [[-.38, .10, .06], [-.62, .56, -.50], [.20, .55, -.80]], L: [.12, -.18, .30] },
      { t: .66, ...GUARD }],
    steps: [['L', .06, .19, .17, .88, .10, .07], ['R', .19, .30, -.18, .12, -.85, .03], ['L', .52, .66, .10, .65, -.05, .03], ['R', .44, .57, -.13, .35, -.62, .03]] },
  // 3: a whole turn on the ball of the left foot, the other leg carried round by the body, and a low finish
  giro: { dur: .98, next: .70, hit: [.20, .50], reach: 1.75, arc: 9, power: 2, trail: [.17, .60], go: [[0, 0], [.10, .04], [.20, .30], [.46, .40], [.58, .66], [.98, .66]], spin: [[0, 0], [.12, -.12], [.20, .55], [.36, 3.5], [.48, 5.6], [.57, 6.20], [.66, TAU], [.98, TAU]],
    keys: [
      { t: .12, hip: [-.02, -.13, .0], yaw: -.45, lean: .08, roll: .03, tw: -.50, bend: .10, side: .06, R: [[-.38, .02, -.02], [-.60, .30, -.70], [-.78, -.10, .55]], L: [.12, -.05, .33] },
      { t: .22, hip: [.0, -.08, .02], yaw: .05, lean: .04, roll: -.04, tw: -.15, bend: .04, side: .02, R: [[-.42, -.05, .16], [-.92, .02, .40], [.38, -.08, .92]], L: [.32, -.04, .10] },
      { t: .34, hip: [.0, -.05, .02], yaw: .10, lean: .03, roll: -.05, tw: .05, bend: .02, side: -.03, R: [[-.38, -.03, .25], [-.80, .06, .60], [.60, -.05, .80]], L: [.33, -.03, .06] },
      { t: .47, hip: [.02, -.09, .05], yaw: .15, lean: .07, roll: -.03, tw: .20, bend: .07, side: -.04, R: [[-.24, -.12, .37], [-.35, -.10, .93], [.93, -.10, .33]], L: [.33, -.06, .02] },
      { t: .57, hip: [.03, -.16, .08], yaw: .40, lean: .14, roll: .0, tw: .45, bend: .15, side: -.08, R: [[.20, -.20, .34], [.90, -.18, .20], [.20, -.10, -.96]], L: [.33, -.10, -.04] },
      { t: .72, hip: [.03, -.17, .08], yaw: .45, lean: .15, roll: .0, tw: .50, bend: .16, side: -.08, R: [[.25, -.22, .25], [.84, -.24, -.42], [.0, -.92, -.35]], L: [.32, -.12, -.06] },
      { t: .98, ...GUARD }],
    steps: [['L', .06, .19, .05, .32, .35, .05], ['L', .19, .54, 0, 0, .28, 0, 'pivot'], ['R', .16, .28, -.21, -.15, -.35, .085, 'ride'], ['R', .45, .57, -.13, .98, TAU - .10, .05], ['L', .54, .62, .15, .34, TAU + .60, .02], ['R', .74, .90, -.13, .49, TAU - .62, .04], ['L', .82, .96, .10, .79, TAU - .05, .03]] },
  // held: a leap, and the blade comes down with all her weight
  salto: { dur: 1.16, next: .92, hit: [.50, .60], reach: 1.55, arc: 1.0, power: 3, slam: .555, trail: [.44, .63], go: [[0, 0], [.20, -.04], [.36, .55], [.54, 1.30], [.62, 1.36], [1.16, 1.36]],
    keys: [
      { t: .17, hip: [0, -.18, -.04], yaw: -.25, lean: .20, tw: -.30, bend: .18, R: [[-.27, -.29, .10], [-.34, .42, .84], [-.10, -.88, .42]], L: [.17, -.20, .28] },
      { t: .32, hip: [0, .16, .0], yaw: -.18, lean: -.02, tw: -.22, bend: -.10, R: [[-.25, .20, .20], [-.14, .80, -.58], [0, .58, .80]], L: [.18, -.02, .36] },
      { t: .43, hip: [0, .27, .04], yaw: -.10, lean: -.06, tw: -.12, bend: -.22, R: [[-.21, .29, .15], [-.04, .45, -.89], [0, .89, .45]], L: [.17, .02, .37] },
      { t: .51, hip: [0, .05, .08], yaw: .04, lean: .16, tw: .06, bend: .18, R: [[-.06, .22, .40], [0, .55, .83], [0, -.83, .55]], L: [.24, -.12, .26] },
      { t: .56, hip: [0, -.20, .08], yaw: .10, lean: .30, tw: .12, bend: .32, R: [[-.02, -.26, .36], [.06, -.24, .97], [0, -.97, -.24]], L: [.27, -.26, .16] },
      { t: .64, hip: [0, -.235, .07], yaw: .10, lean: .32, tw: .12, bend: .40, R: [[-.01, -.31, .31], [.06, -.36, .93], [0, -.93, -.36]], L: [.27, -.29, .13] },
      { t: .82, hip: [0, -.21, .06], yaw: .08, lean: .30, tw: .10, bend: .36, R: [[-.02, -.30, .31], [.06, -.32, .94], [0, -.94, -.32]], L: [.26, -.29, .14] },
      { t: 1.16, ...GUARD }],
    steps: [['R', .18, .555, -.15, 1.62, -.12, .36], ['L', .20, .545, .16, 1.02, .45, .38], ['L', .84, .98, .10, 1.49, -.05, .04], ['R', .96, 1.12, -.13, 1.19, -.62, .04]] },
  // out of the way
  esquiva: { dur: .40, next: .30, safe: .32, go: [[0, 0], [.05, .20], [.22, 1.65], [.32, 1.92], [.40, 1.95]],
    keys: [
      { t: .09, hip: [0, -.24, .06], yaw: -.15, lean: .46, roll: .10, tw: -.15, bend: .26, R: [[-.32, -.24, -.10], [-.30, -.25, -.92], [-.20, -.92, .32]], L: [.22, -.10, .26] },
      { t: .22, hip: [0, -.27, .02], yaw: -.25, lean: .30, roll: .06, tw: -.15, bend: .20, R: [[-.36, -.26, .06], [-.70, .35, -.60], [-.50, -.85, .05]], L: [.30, -.08, .12] },
      { t: .40, ...GUARD, hip: [0, -.12, 0] }],
    steps: [['R', .0, .15, -.12, 1.05, -.1, .12], ['L', .08, .25, .12, 2.12, .1, .10], ['R', .18, .34, -.13, 1.74, -.62, .06]] },
  // hit
  dor: { dur: .46, next: .34, safe: .46, go: [[0, 0], [.10, -.34], [.24, -.46], [.46, -.48]],
    keys: [
      { t: .07, hip: [0, -.06, -.06], yaw: .22, lean: -.20, roll: .10, tw: .25, bend: -.18, side: .14, R: [[-.36, -.12, .10], [-.60, .50, .60], [.2, -.6, .7]], L: [.30, .02, .20] },
      { t: .20, hip: [0, -.12, -.05], yaw: .10, lean: .10, roll: .05, tw: .10, bend: .20, side: .05, R: [[-.28, -.26, .20], [-.35, .55, .75], [.1, -.7, .6]], L: [.08, -.20, .26] },
      { t: .46, ...GUARD }],
    steps: [['R', .0, .13, -.15, -.68, -.6, .06], ['L', .12, .26, .10, -.34, -.05, .04]] },
  // the job is done
  vitoria: { dur: 2.6, next: .1, go: [[0, 0]],
    keys: [
      { t: .30, hip: [.0, -.03, .0], yaw: -.20, lean: .04, tw: .10, bend: .05, R: [[-.24, -.26, .24], [-.20, .45, .87], [0, -.87, .45]], L: [.24, -.30, .05] },
      { t: .62, hip: [.02, -.01, .0], yaw: -.10, lean: -.03, roll: .02, tw: -.08, bend: -.06, side: -.03, R: [[-.225, -.13, .19], [-.05, .62, -.78], [.05, .78, .62]], L: [.235, -.31, .06] },
      { t: 2.6, hip: [.02, -.01, .0], yaw: -.10, lean: -.03, roll: .02, tw: -.08, bend: -.05, side: -.03, R: [[-.225, -.13, .19], [-.05, .62, -.78], [.05, .78, .62]], L: [.235, -.31, .06] }],
    steps: [['L', .05, .22, .11, .06, .20, .03], ['R', .16, .34, -.12, -.04, -.35, .03]] },
};
const CH = ['hx', 'hy', 'hz', 'yaw', 'lean', 'roll', 'tw', 'bend', 'side', ...['p', 'D', 'E', 'l', 'f', 'n'].flatMap(k => ['x', 'y', 'z'].map(q => k + q)), 'cR', 'cL', 'on', 'nod', 'tilt', 'spin'], N = CH.length; // f, n: where the left hand points and its palm looks; cR, cL: how closed each hand is; on: how much the left hand belongs to the tool; tilt: how far a hanging thing is tipped; spin: how her fist lies round a shaft
const flat = k => { const o = {}; if (k.hip) [o.hx, o.hy, o.hz] = k.hip; for (const n of ['yaw', 'lean', 'roll', 'tw', 'bend', 'side', 'cR', 'cL', 'on', 'nod', 'tilt', 'spin']) if (k[n] !== undefined) o[n] = k[n]; if (k.R) k.R.forEach((v, i) => v.forEach((x, j) => { o['pDE'[i] + 'xyz'[j]] = x; })); if (k.L) (Array.isArray(k.L[0]) ? k.L : [k.L]).forEach((v, i) => v.forEach((x, j) => { o['lfn'[i] + 'xyz'[j]] = x; })); return o; };
export const learn = more => { for (const A of Object.values(more)) { A.chan = CH.map(c => A.keys.filter(k => flat(k)[c] !== undefined).map(k => [k.t, flat(k)[c]])); A.go ||= [[0, 0]]; } Object.assign(ACTS, more); }; learn({ ...ACTS });

/** A curve through points spaced as they come: no overshoot at the turning points, so a pose that is held stays held. */
function curve(P, t) {
  const n = P.length; if (!n) return 0; if (t <= P[0][0]) return P[0][1]; if (t >= P[n - 1][0]) return P[n - 1][1]; let i = 0; while (t > P[i + 1][0]) i++;
  const slope = j => { if (j <= 0 || j >= n - 1) return 0; const a = (P[j][1] - P[j - 1][1]) / (P[j][0] - P[j - 1][0]), b = (P[j + 1][1] - P[j][1]) / (P[j + 1][0] - P[j][0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  const [t0, v0] = P[i], [t1, v1] = P[i + 1], h = t1 - t0, u = (t - t0) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * h * slope(i) + (3 * u2 - 2 * u3) * v1 + (u3 - u2) * h * slope(i + 1);
}

// how the machete lies in her fist
export const LEAN = [.53, 0, .85], SEAT = seat(LEAN, [0, 1, 0], [.078, PALM + .0165, 0]), HILT = links([[0, -.085, 0, .0165], [0, .0, 0, .0155], [0, .075, 0, .0165]]);
export const BLADE = [.13, .60]; // from the guard to the tip, along it

export function createHero(actor, scene) {
  const fig = actor.fig, mo = actor.mo, root = actor.root, kh = fig.kh;
  const K = fig.act = { w: 0, hip: new V3(), yaw: 0, lean: 0, roll: 0, tw: 0, bend: 0, side: 0, look: 0, R: { p: new V3(-.2, -.3, .2), D: new V3(0, 1, 0), E: new V3(0, 0, 1), pole: [.62, -.62, -.42] }, L: { p: new V3(.2, -.3, .1), pole: [.66, -.55, -.45], curl: .62, w: 1 }, feet: { L: { x: 0, z: 0, yaw: 0, lift: 0, pitch: 0 }, R: { x: 0, z: 0, yaw: 0, lift: 0, pitch: 0 } }, grip: solidIn(fig.B, 'R', kh, SEAT, HILT) }; const HILT_GRIP = K.grip;
  const blade = bladeMesh(); blade.matrixAutoUpdate = false; blade.traverse(o => { o.frustumCulled = false; o.castShadow = true; }); scene.add(blade);
  const H = { actor, fig, root, K, blade, base: new V3(), tip: new V3(), was: { base: new V3(), tip: new V3() }, hilt: HILT_GRIP, carry: null, hold: null, act: null, name: '', t: 0, heading: 0, life: 5, safe: 0, onStep: null, onSlam: null };
  const cur = new Float32Array(N), from = new Float32Array(N), at0 = new V3(), W = { mid: new V3(), R: new V3(), L: new V3() }, F = { L: null, R: null }, m = new THREE.Matrix4(), un = new THREE.Matrix4(), v = new V3(), q = new THREE.Quaternion(); let h0 = 0, chan = null, spun = 0, steps = [], restT = 9; const lH = new V3(0, -1, 0), lN = new V3(-1, 0, 0), rest = new Float32Array(N), un2 = new THREE.Matrix4(), tm = new THREE.Matrix4(), pt = new V3(), ax = new V3(), bx = new V3(), nx = new V3(), hx = new V3();
  const world = (x, z, out) => { const c = Math.cos(h0), s = Math.sin(h0); out.x = at0.x + x * c + z * s; out.z = at0.z - x * s + z * c; return out; };
  /** What the body is doing right now, as numbers: the next action starts from exactly there. */
  function capture(abs = false) {
    const y = root.rotation.y, c = Math.cos(y), s = Math.sin(y), w = K.w;
    for (const f of ['L', 'R']) { const g = mo.tgt[f], old = F[f]; if (w > .98 && old) { F[f] = { ...old }; continue; } const x = g.x ?? 0, z = (g.z ?? .09); F[f] = { x: root.position.x + x * c + z * s, z: root.position.z - x * s + z * c, yaw: y + (g.yaw || 0), lift: Math.max(0, g.lift || 0), pitch: g.pitch || 0 }; }
    mo.where(W); fig.B['wrist.R'].updateWorldMatrix(true, false); palmOf(fig.B, 'R', kh, m); un.copy(root.matrixWorld).invert(); m.premultiply(un); const e = m.elements, HX = new V3(e[0], e[1], e[2]).normalize(), Z = new V3(e[8], e[9], e[10]).normalize(), D = HX.clone().multiplyScalar(LEAN[0]).addScaledVector(Z, LEAN[2]), E = HX.multiplyScalar(LEAN[2]).addScaledVector(Z, -LEAN[0]); if (K.spin) E.applyAxisAngle(D, -K.spin);
    const b = [K.hip.x, K.hip.y, K.hip.z, K.yaw, K.lean, K.roll, K.tw, K.bend, K.side]; for (let i = 0; i < 9; i++) from[i] = b[i] * w; if (abs) W.mid.set(0, 0, 0); W.R.sub(W.mid).divideScalar(kh); W.L.sub(W.mid).divideScalar(kh); fig.B['wrist.L'].updateWorldMatrix(true, false); palmOf(fig.B, 'L', kh, m).premultiply(un); const LH = new V3(e[0], e[1], e[2]).normalize(), LN = new V3(e[4], e[5], e[6]).normalize(); from.set([...W.R.toArray(), ...D.toArray(), ...E.toArray(), ...W.L.toArray(), ...LH.toArray(), ...LN.toArray(), K.R.curl ?? .5, K.L.curl ?? .5, K.on || 0, K.nod || 0, K.tilt || 0, K.spin || 0], 9);
  }
  H.play = (name, heading = H.heading) => {
    const A = ACTS[name]; if (!A) return; K.abs = !!A.abs; capture(K.abs); if (A.work) { K.L.H = lH; K.L.N = lN; } else { K.L.H = K.L.N = undefined; K.L.curl = .62; K.nod = K.on = K.spin = K.tilt = 0; }  at0.copy(root.position); h0 = heading; let turned = root.rotation.y - heading; turned = Math.atan2(Math.sin(turned), Math.cos(turned)); H.turned = turned; H.slip = null; H.act = A; H.name = name; H.t = 0; H.done = new Set(); H.slammed = false; spun = 0; H.swing = (H.swing || 0) + 1;
    chan = A.chan.map((P, i) => [[0, from[i]], ...P]); steps = A.steps.map(([s, a, b, x, z, yaw, h, how]) => ({ s, a, b, x, z, yaw, h, how, from: null })); if (A.safe) H.safe = A.safe;
  };
  H.free = () => !H.act || H.name === 'guard' || H.t >= (H.act.next ?? H.act.dur); H.busy = () => !!H.act && H.name !== 'guard';
  H.leave = () => { const work = H.act?.work; if (work) { capture(false); K.abs = false; K.aR = K.aL = K.w; restT = 0; cur.set(from); put(); } else if (H.act) K.aR = K.aL = 0; H.act = null; H.name = ''; };
  /** How she carries what she holds while she walks: hands from the shoulders, and which arms do not swing. */
  H.bear = pose => { if (!H.act) { capture(false); K.aR = Math.max(K.aR || 0, .001); K.aL = Math.max(K.aL || 0, .001); restT = 0; } H.carry = pose; if (pose) { K.L.H = lH; K.L.N = lN; } };
  const put = () => { K.R.p.set(cur[9], cur[10], cur[11]); K.R.D.set(cur[12], cur[13], cur[14]).normalize(); K.R.E.set(cur[15], cur[16], cur[17]); K.R.E.addScaledVector(K.R.D, -K.R.E.dot(K.R.D)).normalize(); K.L.p.set(cur[18], cur[19], cur[20]); if (K.L.H) { lH.set(cur[21], cur[22], cur[23]).normalize(); lN.set(cur[24], cur[25], cur[26]); lN.addScaledVector(lH, -lN.dot(lH)).normalize(); K.R.curl = cur[27]; K.L.curl = cur[28]; K.on = cur[29]; K.nod = cur[30]; K.tilt = cur[31]; K.spin = cur[32]; if (K.spin) K.R.E.applyAxisAngle(K.R.D, K.spin); } };
  function bearing(dt) {
    const C = H.carry; restT += dt; const e = ss(0, .30, restT), ease = dt / .26, st = mo.state; for (const s of ['R', 'L']) { const k = 'a' + s, to = C?.[s] ? 1 : 0; K[k] = clamp((K[k] || 0) + Math.sign(to - (K[k] || 0)) * ease, 0, 1); } if (!C) { K.nod = (K.nod || 0) * Math.exp(-dt * 6); K.on = 0; return; }
    const F0 = C.flat ||= flat(C); CH.forEach((c, i) => { cur[i] = i < 9 ? 0 : mix(from[i], F0[c] ?? from[i], e); }); const b = Math.cos(st.phase * TAU) * st.move * (C.swing ?? .02), y = Math.abs(Math.sin(st.phase * TAU)) * st.move * (C.bob ?? .012); cur[11] += b; cur[10] += y; if (C.both) { cur[20] += b; cur[19] += y; } put();
  }
  /** Where the tool in her right hand is. A shaft turns with the fist; a thing on a bar hangs from it and is tipped by `tilt`. */
  const pin = new THREE.Matrix4(); let swing = 0, swingV = 0, lastX = new V3();
  function toolAt(out) {
    const t = H.tool; palmOf(fig.B, 'R', kh, out).multiply(SEAT); if (!t.pivot) return K.spin ? out.multiply(pin.makeRotationY(-K.spin)) : out; const e = out.elements, o = new V3(e[12], e[13], e[14]), X = new V3(e[4], e[5], e[6]); X.y *= .35; X.normalize(); const Zf = new V3().crossVectors(X, new V3(0, 1, 0)).normalize(), a = (K.tilt || 0) + swing, U = new V3().crossVectors(Zf, X); return out.makeBasis(X, U, Zf).setPosition(o).multiply(pin.makeRotationX(a));
  }
  H.toolAt = toolAt;
  /** Takes another tool in hand, or none. */
  H.take = t => { if (H.tool) H.tool.mesh.visible = false; H.tool = t || null; H.grown = 0; blade.visible = t === undefined; K.grip = t === undefined ? HILT_GRIP : t?.grip || null; K.gripL = null; if (t) t.mesh.visible = true; };
  function tools(dt) {
    const t = H.tool; K.gripL = t?.gripL && K.on > .5 ? t.gripL : null; if (!t) return; const m = t.mesh; H.grown = Math.min(1, H.grown + dt / .22); const g = H.grown, k = g < 1 ? 1 + 2.2 * Math.pow(g - 1, 3) + 1.2 * Math.pow(g - 1, 2) : 1; // out of the pocket: small, a little too big, right
    if (t.left) { fig.B['wrist.L'].updateWorldMatrix(true, false); palmOf(fig.B, 'L', kh, m.matrix); pt.set(.085, PALM - .002, 0).applyMatrix4(m.matrix); m.matrix.makeRotationY(root.rotation.y).setPosition(pt); }
    else { if (t.pivot) { const w = root.position, a = dt > 0 ? clamp(Math.hypot(w.x - lastX.x, w.z - lastX.z) / dt, 0, 4) : 0; lastX.copy(w); const want = H.act ? 0 : -.05 * a + .16 * Math.cos(mo.state.phase * TAU + .6) * mo.state.move; swingV += ((want - swing) * 90 - swingV * 9) * dt; swing += swingV * dt; } fig.B['wrist.R'].updateWorldMatrix(true, false); toolAt(m.matrix); }
    m.matrix.scale(pt.setScalar(Math.max(.02, k))); m.matrixWorldNeedsUpdate = true;
  }
  /** The left hand takes hold of the tool the right one swings: thumb along `axis`, fingers across it, whatever way is easiest for the forearm. */
  K.both = o => {
    const g = H.tool?.hold; if (!g || !(K.on > .001)) return; un2.copy(root.matrixWorld).invert(); toolAt(tm).premultiply(un2); pt.set(...g.at).applyMatrix4(tm); ax.set(...g.axis).transformDirection(tm); if (g.b) bx.set(...g.b).transformDirection(tm); else { mo.where(W); hx.copy(W.mid); hx.x += .27; hx.y -= .24; bx.copy(pt).sub(hx).normalize(); } bx.addScaledVector(ax, -bx.dot(ax)).normalize(); nx.crossVectors(bx, ax);
    hx.copy(ax).multiplyScalar(LEAN[0]).addScaledVector(bx, LEAN[2]); pt.addScaledVector(hx, -.078 * kh).addScaledVector(nx, -(PALM + g.r) * kh).divideScalar(kh); const w = K.on; o.at = o.at.map((v, i) => mix(v, pt.getComponent(i), w)); o.hand = (o.hand || [0, -1, 0]).map((v, i) => mix(v, hx.getComponent(i), w)); o.palm = (o.palm || [-1, 0, 0]).map((v, i) => mix(v, nx.getComponent(i), w));
  };
  /** The next blow of the chain, if the last one is far enough along. */
  H.chain = () => H.name === 'corte1' && H.t < .95 ? 'corte2' : H.name === 'corte2' && H.t < .95 ? 'giro' : 'corte1';
  const tick = (dt, floor) => {
    H.safe = Math.max(0, H.safe - dt); const A = H.act;
    if (!A) { bearing(dt); K.w = Math.max(0, K.w - dt / (H.carry ? .24 : .16)); root.rotation.y = actor.heading = H.heading; for (const f of ['L', 'R']) foot(f); return; }
    K.w = Math.min(1, K.w + dt / .07); H.t += dt; const t = H.t; for (let i = 0; i < N; i++) cur[i] = curve(chan[i], t);
    K.hip.set(cur[0], cur[1], cur[2]); [K.yaw, K.lean, K.roll, K.tw, K.bend, K.side] = cur.subarray(3, 9); put(); if (A.shake) A.shake(K, t);
    spun = A.spin ? curve(A.spin, t) : 0; const settle = 1 - ss(0, A.turn || .09, t); H.heading = h0; actor.heading = h0 + spun + H.turned * settle; K.look = A.spin ? -clamp(Math.sin(spun) * .9, -.9, .9) : 0;
    const g = curve(A.go, t); world(0, g, v); if (H.slip) { const e = ss(0, .30, t); v.x += H.slip.x * e; v.z += H.slip.z * e; } const step = H.ground ? H.ground(v.x, v.z) : v; root.position.x = step.x; root.position.z = step.z; const ox = step.x - v.x, oz = step.z - v.z;
    for (const s of steps) { const f = F[s.s]; if (t < s.a) continue; if (!s.from) { s.from = { ...f }; s.dy = s.yaw + h0 - f.yaw; if (!A.spin) s.dy = Math.atan2(Math.sin(s.dy), Math.cos(s.dy)); } if (s.landed) continue;
      if (s.how) { // a turn: one foot spins where it stands, the other is carried round with the hips
        if (steps.some(o => o !== s && o.s === s.s && o.a > s.a && t >= o.a)) { s.landed = true; continue; } const y = actor.heading, e = ss(0, 1, (t - s.a) / (s.how === 'pivot' ? .08 : s.b - s.a)); f.yaw = mix(s.from.yaw, y + s.yaw, e); if (s.how === 'pivot') { f.pitch = .20 * Math.sin(Math.PI * clamp((t - s.a) / (s.b - s.a), 0, 1)); continue; }
        const c = Math.cos(y), n = Math.sin(y); f.x = mix(s.from.x, root.position.x + s.x * c + s.z * n, e); f.z = mix(s.from.z, root.position.z - s.x * n + s.z * c, e); f.lift = mix(s.from.lift, s.h, e); continue; }
      const u = clamp((t - s.a) / (s.b - s.a), 0, 1), e = u * u * (3 - 2 * u); world(s.x, s.z + .09, v); f.x = mix(s.from.x, v.x + ox, e); f.z = mix(s.from.z, v.z + oz, e); f.yaw = s.from.yaw + s.dy * e; f.lift = mix(s.from.lift, 0, e) + s.h * Math.sin(Math.PI * Math.pow(u, .85)); f.pitch = mix(s.from.pitch, 0, e) + .5 * Math.sin(Math.PI * u) * (1 - u) * Math.min(1, s.h * 14); if (u >= 1) { s.landed = true; f.lift = f.pitch = 0; H.onStep?.(f.x, f.z, s.h); } }
    for (const f of ['L', 'R']) foot(f);
    if (A.marks) for (const [at, what] of A.marks) if (t >= at && !H.done.has(what)) { H.done.add(what); H.onMark?.(what, A); }
    if (A.slam && t >= A.slam && !H.slammed) { H.slammed = true; H.onSlam?.(); }
    if (t >= A.dur) { if (H.name === 'vitoria') H.t = A.dur; else if (A.work) { const n = H.name; H.leave(); H.onEnd?.(n); } else H.play('guard'); }
  };
  /** From the ground of the farm to the way she faces. */
  function foot(s) { const f = F[s], o = K.feet[s]; if (!f) return; const y = actor.heading, sg = s === 'L' ? 1 : -1, d = f.yaw - y - K.yaw, out = Math.atan2(Math.sin(d), Math.cos(d)) * sg; f.yaw += sg * (clamp(out, -.30, .95) - out); /* a hip turns only so far, then the foot turns with it */ const c = Math.cos(y), n = Math.sin(y), dx = f.x - root.position.x, dz = f.z - root.position.z; o.x = dx * c - dz * n; o.z = dx * n + dz * c; o.yaw = Math.atan2(Math.sin(f.yaw - y), Math.cos(f.yaw - y)); /* a whole turn is no turn at all: counting it wrings the leg */ o.lift = f.lift; const back = K.hip.z + .06 - (o.z - .09); o.pitch = f.lift > .012 ? f.pitch : Math.max(f.pitch, .80 * ss(.14, .56, back)); /* the heel comes up behind her */ }
  H.update = (dt, speed) => {
    HAIR.drag += ((H.busy() && !H.act.work ? .95 : .80) - HAIR.drag) * (H.busy() && !H.act.work ? 1 : 1 - Math.exp(-dt * 5)); HAIR.inertia += ((H.busy() && !H.act.work ? .30 : 1) - HAIR.inertia) * (H.busy() && !H.act.work ? 1 : 1 - Math.exp(-dt * 3)); tick(dt); actor.speed = H.act ? 0 : speed; actor.update(dt, H.look || null); H.was.base.copy(H.base); H.was.tip.copy(H.tip);
    fig.B['wrist.R'].updateWorldMatrix(true, false); palmOf(fig.B, 'R', kh, blade.matrix).multiply(SEAT); blade.matrixWorldNeedsUpdate = true; H.base.set(0, BLADE[0], 0).applyMatrix4(blade.matrix); H.tip.set(0, BLADE[1], 0).applyMatrix4(blade.matrix); tools(dt); H.after?.(dt);
  };
  H.trailing = () => !!H.act?.trail && H.t >= H.act.trail[0] && H.t <= H.act.trail[1];
  H.hitting = () => !!H.act?.hit && H.t >= H.act.hit[0] && H.t <= H.act.hit[1];
  return H;
}
