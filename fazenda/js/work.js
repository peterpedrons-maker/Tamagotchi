// Íris working: her tools, and the poses that use them. Written like the blows in js/hero.js, with two differences: hands are measured
// from the ground between her feet (`abs`), so that they reach the earth, and the left hand can take hold of the tool (`on`).
import * as THREE from 'three';
import { links, solidIn, seat, PALM } from '../engine/grip.js';
import { Kit, R, S, paintMat } from './props.js';
import { LEAN } from './hero.js';
const V3 = THREE.Vector3;
const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** A free right hand: where the wrist is, where the fingers point, where the palm looks. */
const hand = (p, H, N) => { H = norm(H); const d = H[0] * N[0] + H[1] * N[1] + H[2] * N[2]; N = norm(N.map((v, i) => v - H[i] * d)); const Z = cross(H, N); return [p, H.map((h, i) => .53 * h + .85 * Z[i]), H.map((h, i) => .85 * h - .53 * Z[i])]; };

// ---------- the tools ----------
const steel = { t: .98, r: R.silver, k: S.metal, id: .77 }, haft = { t: .80, r: R.camel, k: S.wood, id: .71 };
/** The hoe: y runs along the shaft to the head, the blade looks to -x. The origin is where the right hand holds it. */
function hoe(mat) {
  const k = new Kit(31); k.lathe([[0, -.50], [.012, -.50], [.0165, -.485], [.0148, -.42], [.0142, 0], [.0148, .60], [.0170, .84], [0, .845]], [0, 0, 0], haft, 10); k.lathe([[.018, .775], [.027, .775], [.029, .80], [.027, .838], [.018, .838]], [0, 0, 0], { ...steel, t: .74 }, 12);
  const T = .0045, sec = [[-.018, .806, .022], [-.050, .812, .034], [-.075, .806, .072], [-.170, .770, .094], [-.186, .762, .092]], P = [], I = []; for (const [x, y, w] of sec) P.push(x, y + T, -w, x, y + T, w, x, y - T, w, x, y - T, -w); for (let i = 0; i < sec.length - 1; i++) for (let j = 0; j < 4; j++) { const a = i * 4 + j, b = i * 4 + (j + 1) % 4; I.push(a, b, a + 4, b, b + 4, a + 4); } const e = (sec.length - 1) * 4; I.push(e, e + 1, e + 2, e, e + 2, e + 3, 0, 2, 1, 0, 3, 2);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const f = g.toNonIndexed(); f.computeVertexNormals(); k.at(f, [0, 0, 0], steel); return k.mesh(mat);
}
/** The watering can hangs from its top bar (the origin): x to her left, y up, z towards the spout. */
export const ROSE = new V3(0, -.075, .372);
function can(mat) {
  const k = new Kit(33), b = { t: .86, r: R.blue, k: S.plain, id: .74, ao: [.78, 1] }, rim = { t: .98, r: R.ivory, k: S.plain, id: .76 }; k.lathe([[0, -.385], [.108, -.385], [.112, -.375], [.112, -.20], [.104, -.180], [.080, -.168], [.078, -.150], [.070, -.150], [.070, -.172], [0, -.20]], [0, 0, 0], b, 22); k.lathe([[.1125, -.384], [.1155, -.378], [.1155, -.366], [.1125, -.360]], [0, 0, 0], rim, 22); k.lathe([[.1125, -.222], [.1150, -.216], [.1150, -.206], [.1110, -.200]], [0, 0, 0], rim, 22);
  k.rod([0, -.33, .095], [0, -.105, .335], .026, .015, { ...b, id: .75 }, 10); k.rod([0, -.115, .325], [0, -.078, .366], .016, .040, { ...rim, id: .78 }, 12); k.rod([0, -.078, .366], [0, -.074, .371], .040, .036, { t: .55, r: R.silver, k: S.metal, id: .79 }, 12); k.rod([0, -.205, .10], [0, -.165, .27], .006, .006, { ...b, id: .75 }, 6); // spout, rose and the brace between them
  for (const s of [-1, 1]) k.rod([s * .084, -.172, 0], [s * .062, -.004, 0], .0062, .0062, { ...b, id: .80 }, 7); k.rod([-.066, 0, 0], [.066, 0, 0], .0130, .0130, { ...haft, id: .72 }, 10); // the bar on top
  const h = [[0, -.225, -.108], [0, -.200, -.150], [0, -.205, -.185], [0, -.250, -.196], [0, -.300, -.180], [0, -.345, -.110]]; for (let i = 0; i < h.length - 1; i++) k.rod(h[i], h[i + 1], .0088, .0088, { ...b, id: .81 }, 7); // and the grip behind
  for (const [a, y] of [[.9, -.29], [-.9, -.29], [Math.PI / 2 + .55, -.29], [-Math.PI / 2 - .55, -.29]]) { const c = Math.sin(a), s = Math.cos(a); for (let i = 0; i < 5; i++) { const q = i * 1.257, u = Math.cos(q) * .017, v = Math.sin(q) * .017; k.at(new THREE.SphereGeometry(.0095, 7, 5), [c * .112 + s * u, y + v, s * .112 - c * u], { t: 1, r: R.ivory, k: S.plain, id: .83 }); } k.at(new THREE.SphereGeometry(.009, 7, 5), [c * .1155, y, s * .1155], { t: 1, r: R.yellow, k: S.plain, id: .84 }); } // little painted daisies
  return k.mesh(mat);
}
/** A cloth bag of seeds that stands on her open hand. */
function bag(mat) {
  const k = new Kit(35), c = { t: 1.02, r: R.camel, k: S.cloth, id: .74, ao: [.75, 1] }; k.lathe([[0, 0], [.040, .002], [.062, .022], [.068, .055], [.058, .090], [.047, .108], [.056, .126], [.066, .134], [.060, .130], [.040, .112], [.044, .092], [0, .088]], [0, 0, 0], c, 16, [], [1, 1, .86]); k.lathe([[.050, .100], [.0545, .106], [.050, .112]], [0, 0, 0], { t: .8, r: R.wine, k: S.plain, id: .76 }, 16, [], [1, 1, .86]);
  for (let i = 0; i < 26; i++) { const a = k.rnd() * 6.28, r = Math.sqrt(k.rnd()) * .036; k.at(new THREE.SphereGeometry(.0065, 6, 5), [Math.cos(a) * r, .094 + k.rnd() * .006, Math.sin(a) * r * .86], { t: .7 + k.rnd() * .3, r: R.gold, k: S.plain, id: .78 }, [], [1, .7, .8]); } return k.mesh(mat);
}

export function createTools(env, scene, fig) {
  const mat = paintMat(env, { cls: 1 }), kh = fig.kh, place = r => seat(LEAN, [0, 1, 0], [.078, PALM + r, 0]), G = (s, r, l = .2) => solidIn(fig.B, s, kh, s === 'R' ? place(.0165) : seat([.53, 0, -.85], [0, 1, 0], [.078, PALM + r, 0]), links([[0, -l, 0, r], [0, 0, 0, r], [0, l, 0, r]]));
  const T = {
    enxada: { mesh: hoe(mat), grip: G('R', .0145), gripL: G('L', .0155), hold: { at: [0, -.32, 0], axis: [0, 1, 0], b: null, r: .0165 }, carry: { R: [[-.185, -.045, .165], [-.05, .60, -.80], [0, -.80, -.60]], spin: Math.PI, swing: .012, nod: 0 } },
    regador: { mesh: can(mat), pivot: true, grip: G('R', .0132, .066), hold: { at: [.113, -.285, .0], axis: [0, .97, .24], b: [0, -.24, .97], r: -.002 }, carry: { R: [[-.275, -.415, .06], [.93, 0, .36], [.06, -.98, -.16]], tilt: 0, swing: .055, bob: .006 } },
    sementes: { mesh: bag(mat), left: true, carry: { L: [[.17, -.30, .17], [-.62, .02, .78], [0, 1, 0]], cL: .55, swing: .012, bob: .006 } },
  };
  for (const n in T) { const t = T[n]; t.name = n; t.mesh.matrixAutoUpdate = false; t.mesh.frustumCulled = false; t.mesh.visible = false; scene.add(t.mesh); } return T;
}
/** Arms round the box. */
export const LOAD = { R: hand([-.305, -.42, .245], [.05, -.12, 1], [1, 0, 0]), L: [[.305, -.42, .245], [-.05, -.12, 1], [-1, 0, 0]], cR: .30, cL: .30, swing: .006, bob: .010, both: true };

// ---------- the poses ----------
const STAND = { hip: [0, -.012, 0], yaw: 0, lean: .02, roll: 0, tw: 0, bend: .02, side: 0 }, UP = { hip: [0, -.02, 0], yaw: 0, lean: .04, roll: 0, tw: 0, bend: .04, side: 0, nod: 0 };
const CLOSE = 1.15, OPEN = .22, free = { cR: .35, cL: .35 };
const shake = (a, b, k) => (K, t) => { if (t < a || t > b) return; const e = Math.min(1, (t - a) * 5) * k, s = Math.sin(t * 46) * e; K.hip.z += s * .5; K.R.p.z += s; K.L.p.z += s; K.R.p.x += Math.sin(t * 31) * e * .6; K.L.p.x += Math.sin(t * 31) * e * .6; };
export const WORK = {
  // one stroke of the hoe, and a step back: the third one ends the bed
  arar: { dur: 1.18, turn: .20, go: [[0, 0], [.74, 0], [1.10, -.25]], marks: [[.43, 'sopro'], [.63, 'crava'], [.84, 'puxa']],
    keys: [
      { t: .32, hip: [0, -.02, -.05], yaw: -.30, lean: -.06, roll: .02, tw: -.28, bend: -.08, side: .05, nod: .05, on: 1, spin: 0, R: [[-.23, 1.43, .13], [.10, .74, -.66], [0, .66, .74]], L: [.05, 1.10, .34] },
      { t: .43, hip: [0, -.05, .02], yaw: -.12, lean: .10, tw: -.10, bend: .05, side: .02, on: 1, R: [[-.21, 1.36, .35], [.02, .97, .22], [0, -.22, .97]], L: [.05, 1.05, .30] },
      { t: .52, hip: [0, -.10, .0], yaw: .0, lean: .34, tw: .04, bend: .20, on: 1, R: [[-.13, 1.02, .50], [-.05, .20, .97], [0, -.97, .20]], L: [.05, .95, .25] },
      { t: .61, hip: [0, -.15, -.07], yaw: .05, lean: .60, tw: .06, bend: .40, side: 0, nod: .16, on: 1, R: [[-.06, .645, .46], [-.12, -.72, .69], [0, -.69, -.72]], L: [.05, .95, .22] },
      { t: .74, hip: [0, -.16, -.09], yaw: .05, lean: .62, tw: .05, bend: .42, nod: .18, on: 1, R: [[-.06, .62, .43], [-.12, -.73, .68], [0, -.68, -.73]], L: [.05, .95, .20] },
      { t: .94, hip: [0, -.12, -.12], yaw: .0, lean: .46, tw: .02, bend: .30, nod: .16, on: 1, R: [[-.08, .67, .33], [-.12, -.74, .67], [0, -.67, -.74]], L: [.05, .95, .12] },
      { t: 1.18, hip: [0, -.05, -.02], yaw: -.06, lean: .10, tw: -.02, bend: .06, nod: .08, on: 1, R: [[-.07, 1.00, .37], [-.35, .55, .76], [0, -.78, .60]], L: [.06, 1.05, .0] }],
    steps: [['L', .02, .20, .12, .16, .10, .03], ['R', .08, .27, -.14, -.12, -.45, .03], ['R', .76, .94, -.14, -.36, -.45, .04], ['L', .92, 1.10, .12, -.09, .10, .03]] },
  // seeds: into the bag, down on one knee, three of them in a row, earth over them, two pats
  plantar: { dur: 2.95, turn: .22, bag: true, marks: [[.40, 'pega'], [1.18, 'semente'], [1.33, 'semente2'], [1.48, 'semente3'], [1.92, 'cobre'], [2.20, 'tapa'], [2.40, 'tapa2']],
    keys: [
      { t: .26, ...STAND, lean: .05, nod: .22, R: hand([-.02, 1.13, .33], [.42, -.80, .12], [.25, .1, -.9]), L: [[.17, .97, .25], [-.62, .02, .78], [0, 1, 0]], cR: .3, cL: .55 },
      { t: .40, ...STAND, lean: .07, nod: .24, R: hand([.005, 1.085, .335], [.42, -.80, .12], [.25, .1, -.9]), L: [[.17, .965, .25], [-.62, .02, .78], [0, 1, 0]], cR: .95 },
      { t: .58, hip: [0, -.06, .02], yaw: 0, lean: .14, tw: 0, bend: .10, nod: .22, R: hand([-.08, 1.08, .42], [.2, -.55, .8], [.2, -.8, -.5]), L: [[.18, .92, .27], [-.62, .02, .78], [0, 1, 0]], cR: 1.0 },
      { t: 1.06, hip: [-.01, -.42, .03], yaw: .06, lean: .52, tw: .0, bend: .42, side: 0, nod: .16, R: hand([.08, .22, .60], [.0, -.72, .70], [0, -.7, -.72]), L: [[.20, .50, .40], [-.62, .02, .78], [0, 1, 0]], cR: 1.0 },
      { t: 1.18, R: hand([.08, .195, .61], [.0, -.72, .70], [0, -.7, -.72]), cR: .55 },
      { t: 1.33, R: hand([-.035, .200, .62], [.0, -.72, .70], [0, -.7, -.72]), cR: .62 },
      { t: 1.48, R: hand([-.15, .195, .61], [-.05, -.72, .70], [0, -.7, -.72]), cR: .35 },
      { t: 1.70, hip: [-.01, -.44, .03], lean: .66, tw: -.06, bend: .46, R: hand([-.22, .115, .58], [.25, -.12, .96], [.1, -1, -.1]), cR: .12 },
      { t: 1.92, tw: .10, R: hand([.06, .105, .60], [.35, -.12, .93], [.1, -1, -.1]), cR: .16 },
      { t: 2.07, tw: .0, R: hand([-.05, .20, .57], [.12, .05, 1], [0, -1, .05]) },
      { t: 2.20, R: hand([-.05, .105, .58], [.12, -.08, 1], [0, -1, -.08]), cR: .08 },
      { t: 2.30, hip: [-.01, -.44, .03], lean: .64, R: hand([-.05, .175, .57], [.12, .05, 1], [0, -1, .05]) },
      { t: 2.40, hip: [-.01, -.44, .03], lean: .66, bend: .44, R: hand([-.05, .105, .58], [.12, -.08, 1], [0, -1, -.08]), L: [[.20, .50, .40], [-.62, .02, .78], [0, 1, 0]], cR: .08, nod: .14 },
      { t: 2.95, ...UP, R: hand([-.25, .86, .17], [0, -.95, .3], [1, 0, 0]), L: [[.17, .96, .25], [-.62, .02, .78], [0, 1, 0]], cR: .3, cL: .55 }],
    steps: [['L', .50, .72, .13, .20, .10, .05], ['R', .60, .90, -.13, -.30, -.10, .05], ['R', 2.52, 2.78, -.12, -.03, -.12, .05], ['L', 2.66, 2.88, .12, .05, .10, .04]] },
  // the can: brought in front with both hands, tipped by the back grip, and swept over the plant
  regar: { dur: 3.05, turn: .22, pour: [.72, 2.34], marks: [[.70, 'agua']],
    keys: [
      { t: .36, hip: [0, -.03, -.02], yaw: -.05, lean: .0, tw: -.04, bend: .02, side: 0, nod: .12, on: 0, tilt: -.06, R: [[-.06, .965, .36], [1, .0, .0], [0, -.62, .78]], L: [[.19, .84, .26], [-.1, -.3, .95], [-1, 0, 0]], cL: .22 },
      { t: .74, hip: [0, -.07, .02], yaw: -.12, lean: .19, tw: -.10, bend: .13, side: .03, nod: .18, on: 1, tilt: .82, R: [[-.12, 1.00, .54], [.98, .0, .17], [0, -.62, .78]], L: [.10, 1.0, .26] },
      { t: 1.20, hip: [.02, -.08, .03], yaw: .12, lean: .21, tw: .10, bend: .14, side: -.03, nod: .18, on: 1, tilt: .90, R: [[.04, 1.00, .55], [.98, .0, -.17], [0, -.62, .78]], L: [.13, 1.0, .26] },
      { t: 1.70, hip: [-.01, -.08, .03], yaw: -.12, lean: .21, tw: -.10, bend: .14, side: .03, nod: .18, on: 1, tilt: .95, R: [[-.12, 1.01, .54], [.98, .0, .17], [0, -.62, .78]], L: [.10, 1.0, .26] },
      { t: 2.20, hip: [.01, -.08, .03], yaw: .06, lean: .20, tw: .06, bend: .14, side: -.02, nod: .18, on: 1, tilt: .98, R: [[-.01, 1.01, .54], [1, .0, -.08], [0, -.62, .78]], L: [.13, 1.0, .26] },
      { t: 2.50, hip: [0, -.04, 0], yaw: 0, lean: .03, tw: 0, bend: .04, side: 0, nod: .10, on: .5, tilt: -.08, R: [[-.06, .98, .38], [1, 0, 0], [0, -.62, .78]], L: [.13, .87, .16] },
      { t: 2.66, on: 0 },
      { t: 3.05, ...UP, on: 0, tilt: 0, R: [[-.275, .85, .15], [.93, 0, .36], [.06, -.98, -.16]], L: [[.25, .86, .17], [0, -.95, .3], [-1, 0, 0]], cL: .3 }],
    steps: [['L', .10, .30, .13, .14, .10, .03], ['R', .22, .42, -.13, -.10, -.35, .03], ['R', 2.62, 2.84, -.11, .0, -.12, .03], ['L', 2.72, 2.92, .11, .03, .10, .03]] },
  // pulling a root: both hands low on the leaves, a hard tug, and it gives way all at once
  colher: { dur: 2.75, turn: .22, marks: [[.52, 'agarra'], [1.16, 'solta'], [1.62, 'mostra'], [2.36, 'joga']], shake: shake(.62, 1.14, .009),
    keys: [
      { t: .46, hip: [0, -.37, -.05], yaw: 0, lean: .58, roll: 0, tw: 0, bend: .40, side: 0, nod: .16, R: hand([-.085, .285, .60], [.10, -.62, .75], [1, .12, .0]), L: [[.085, .285, .60], [-.10, -.62, .75], [-1, .12, .0]], cR: .30, cL: .30 },
      { t: .60, hip: [0, -.38, -.07], lean: .60, bend: .40, R: hand([-.070, .275, .61], [.10, -.62, .75], [1, .12, .0]), L: [[.070, .255, .61], [-.10, -.62, .75], [-1, .12, .0]], cR: CLOSE, cL: CLOSE },
      { t: 1.00, hip: [0, -.33, -.20], lean: .76, bend: .36, nod: .10, R: hand([-.070, .345, .575], [.10, -.62, .75], [1, .12, .0]), L: [[.070, .325, .575], [-.10, -.62, .75], [-1, .12, .0]] },
      { t: 1.15, hip: [0, -.31, -.25], lean: .70, bend: .32, nod: .06, R: hand([-.070, .39, .55], [.10, -.62, .75], [1, .12, .0]), L: [[.070, .37, .55], [-.10, -.62, .75], [-1, .12, .0]] },
      { t: 1.30, hip: [0, -.10, -.12], lean: -.12, bend: -.10, nod: .02, R: hand([-.075, .98, .44], [.10, -.15, .98], [1, .12, .0]), L: [[.075, .96, .44], [-.10, -.15, .98], [-1, .12, .0]], cR: CLOSE, cL: CLOSE },
      { t: 1.44, hip: [0, -.09, -.06], lean: .04, bend: .02, L: [[.16, .92, .36], [-.10, -.15, .98], [-1, .12, .0]], cL: .4 },
      { t: 1.66, hip: [.02, -.01, 0], yaw: .10, lean: -.04, roll: .02, tw: -.10, bend: -.06, side: .03, nod: -.04, R: hand([-.10, 1.27, .48], [.18, .55, .80], [.95, .1, -.25]), L: [[.225, .93, .06], [-.75, -.55, -.1], [-.55, .75, .1]], cR: CLOSE, cL: .5 },
      { t: 2.00, hip: [.02, -.01, 0], yaw: .10, lean: -.04, roll: .02, tw: -.10, bend: -.06, side: .03, nod: -.04, R: hand([-.10, 1.30, .48], [.18, .55, .80], [.95, .1, -.25]), L: [[.225, .93, .06], [-.75, -.55, -.1], [-.55, .75, .1]], cL: .5 },
      { t: 2.18, hip: [0, -.06, -.02], yaw: -.10, lean: .06, tw: -.16, bend: .06, side: .02, nod: .04, R: hand([-.26, .93, .12], [.0, -.75, .6], [1, .1, .0]), L: [[.20, .95, .20], [-.3, -.5, .8], [-1, 0, 0]] },
      { t: 2.36, hip: [0, -.02, .03], yaw: .05, lean: .06, tw: .12, bend: .02, side: 0, R: hand([-.14, 1.18, .46], [.1, .25, .95], [.7, .6, -.2]), L: [[.23, .92, .16], [0, -.9, .4], [-1, 0, 0]], cR: .9 },
      { t: 2.46, cR: .18, R: hand([-.13, 1.24, .47], [.1, .45, .88], [.5, .7, -.3]) },
      { t: 2.75, ...UP, R: hand([-.25, .87, .17], [0, -.95, .3], [1, 0, 0]), L: [[.25, .87, .17], [0, -.95, .3], [-1, 0, 0]], ...free }],
    steps: [['L', .06, .28, .19, .08, .32, .04], ['R', .14, .38, -.19, .06, -.32, .04], ['R', 1.18, 1.34, -.15, -.26, -.40, .06], ['L', 1.36, 1.54, .12, -.04, .15, .05], ['R', 1.60, 1.78, -.12, -.10, -.25, .03]] },
  // the box: knees bent, back straight, arms round it, up against the belly
  erguer: { dur: 1.25, turn: .25, load: true, marks: [[.58, 'segura'], [.66, 'peso']],
    keys: [
      { t: .50, hip: [0, -.37, -.08], yaw: 0, lean: .66, roll: 0, tw: 0, bend: .30, side: 0, nod: .20, R: hand([-.33, .24, .47], [.08, -.40, .92], [1, 0, 0]), L: [[.33, .24, .47], [-.08, -.40, .92], [-1, 0, 0]], cR: .15, cL: .15 },
      { t: .62, hip: [0, -.38, -.08], lean: .68, bend: .30, nod: .20, R: hand([-.305, .21, .47], [.05, -.40, .92], [1, 0, 0]), L: [[.305, .21, .47], [-.05, -.40, .92], [-1, 0, 0]], cR: .30, cL: .30 },
      { t: .92, hip: [0, -.22, -.09], lean: .30, bend: .10, nod: .10, R: hand([-.305, .56, .40], [.05, -.25, .97], [1, 0, 0]), L: [[.305, .56, .40], [-.05, -.25, .97], [-1, 0, 0]] },
      { t: 1.25, hip: [0, -.015, -.02], lean: -.05, bend: -.02, nod: 0, R: hand([-.305, .84, .31], [.05, -.12, 1], [1, 0, 0]), L: [[.305, .84, .31], [-.05, -.12, 1], [-1, 0, 0]], cR: .30, cL: .30 }],
    steps: [['L', .04, .26, .20, .06, .40, .04], ['R', .14, .36, -.20, .04, -.40, .04], ['L', 1.00, 1.18, .12, .03, .12, .03]] },
  pousar: { dur: 1.35, turn: .25, load: true, marks: [[.62, 'larga']],
    keys: [
      { t: .56, hip: [0, -.36, -.08], yaw: 0, lean: .64, roll: 0, tw: 0, bend: .30, side: 0, nod: .20, R: hand([-.305, .225, .47], [.05, -.40, .92], [1, 0, 0]), L: [[.305, .225, .47], [-.05, -.40, .92], [-1, 0, 0]], cR: .30, cL: .30 },
      { t: .64, hip: [0, -.375, -.08], lean: .66, bend: .30, R: hand([-.305, .20, .47], [.05, -.40, .92], [1, 0, 0]), L: [[.305, .20, .47], [-.05, -.40, .92], [-1, 0, 0]], cR: .25, cL: .25 },
      { t: .78, hip: [0, -.34, -.09], lean: .58, bend: .26, R: hand([-.36, .28, .42], [.05, -.45, .9], [1, 0, 0]), L: [[.36, .28, .42], [-.05, -.45, .9], [-1, 0, 0]], cR: .15, cL: .15 },
      { t: 1.35, ...UP, R: hand([-.25, .87, .17], [0, -.95, .3], [1, 0, 0]), L: [[.25, .87, .17], [0, -.95, .3], [-1, 0, 0]], ...free }],
    steps: [['L', .02, .22, .20, .06, .40, .04], ['R', .10, .30, -.20, .04, -.40, .04], ['R', .98, 1.16, -.12, .0, -.12, .03], ['L', 1.10, 1.28, .12, .03, .12, .03]] },
  // everything she needs comes out of the pocket of her coat
  bolso: { dur: .62, turn: .15, marks: [[.24, 'troca'], [.25, 'pano']],
    keys: [
      { t: .22, hip: [-.015, -.03, 0], yaw: -.08, lean: .05, roll: .03, tw: -.10, bend: .05, side: .10, nod: .12, R: hand([-.235, .86, .115], [.10, -.98, .10], [1, .05, 0]), L: [[.24, .92, .14], [-.1, -.9, .4], [-1, 0, 0]], cR: .25, cL: .35, on: 0 },
      { t: .30, cR: .9, R: hand([-.235, .85, .110], [.10, -.98, .10], [1, .05, 0]) },
      { t: .62, hip: [0, -.01, 0], yaw: 0, lean: .0, roll: 0, tw: .02, bend: 0, side: 0, nod: .05, R: hand([-.27, 1.12, .30], [.1, -.1, 1], [1, 0, 0]), cR: .9, on: 0 }], steps: [] },
};
for (const A of Object.values(WORK)) { A.work = A.abs = true; A.next ??= A.dur; }
