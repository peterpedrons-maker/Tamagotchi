// The yard of a small farm in Minas, late in the afternoon: a whitewashed house, corn, cabbages, an ipê in bloom.
// Everything stands still here except the wind. `ground` says where one can walk.
import * as THREE from 'three';
import { OUT, PAINT } from '../engine/ink.js';
import { Kit, R, S, SUN, paintMat } from './props.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }, vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (hash(i, j) * (1 - f) + hash(i + 1, j) * f) * (1 - g) + (hash(i, j + 1) * (1 - f) + hash(i + 1, j + 1) * f) * g; };
const HORTA = [-10.4, -6.4, 6.3, 12.3], MILHO = [5.3, 7.7, -9.4, -3.5];
/** Where the animals live (x from, x to, z from, z to), and how far one can walk. */
export const PEN = { galinhas: [-10.2, -5.35, -1.7, 4.75], vacas: [7.0, 13.4, -3.0, 4.1] }, LAND = [-10.6, 13.8, -4.35, 8.6];
const inBox = (x, z, b, e = 0) => x > b[0] - e && x < b[1] + e && z > b[2] - e && z < b[3] + e;
/** How bare the ground is: 0 grass, 1 beaten earth. */
function bare(x, z) {
  const w = (vn(x * .9 + 7, z * .9) - .5) * 1.5 + (vn(x * 3.1, z * 3.1 + 4) - .5) * .5, r = Math.hypot(x * .95, z * 1.02); let b = ss(4.3, 3.1, r + w);
  const path = (px, pz, qx, qz, wd) => { const dx = qx - px, dz = qz - pz, t = clamp(((x - px) * dx + (z - pz) * dz) / (dx * dx + dz * dz), 0, 1); return ss(wd, wd * .45, Math.hypot(x - px - dx * t, z - pz - dz * t) + w * .28); };
  b = Math.max(b, path(-1, -2, -4.9, -4.4, 1.2), path(1, 3, 4.5, 12, 1.2), path(3, .8, 8.2, .9, 1.0), path(-3, 1, -8.2, 1.6, 1.25), path(-8, .8, -7.4, 3.4, 1.5), path(8.6, -2.6, 12, -2.6, 1.5), path(.2, -2, 1.2, -4.2, 1.2), path(3.0, -1.6, 3.6, 2.2, 1.5)); return b;
}

export function createFarm(env, scene) {
  const k = new Kit(11), rnd = () => k.rnd(), side = THREE.DoubleSide, mat = paintMat(env, { own: { glow: env.lit } }), walls = [], boxes = { casa: [-8.1, -1.4, -9.4, -4.65] };
  const plaster = { t: 1.06, r: R.ivory, k: S.plaster, ao: [.80, 1] }, blue = { t: .78, r: R.blue, k: S.wood }, wood = { t: .62, r: R.rust, k: S.wood }, old = { t: .72, r: R.camel, k: S.wood }, dark = { t: .16, r: R.coal, k: S.plain }, pane = { t: .2, r: R.coal, k: S.glow };

  // ---------- the house ----------
  k.o.set(1.1, 0, 1.55);
  { const X0 = -8.8, X1 = -2.8, Z0 = -10.6, Z1 = -6.5, H = 2.55, cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, w = X1 - X0, d = Z1 - Z0;
    k.box(w + .36, .26, d + .36, [cx, .10, cz], { t: .72, r: R.camel, k: S.stone, ao: [.7, 1] }); k.box(w, H, d, [cx, .2 + H / 2, cz], plaster); k.box(w + .03, .62, d + .03, [cx, .53, cz], { t: .70, r: R.blue, k: S.plaster, ao: [.8, 1] });
    for (const x of [X0, X1]) k.box(.16, H, .16, [x, .2 + H / 2, Z1], blue); k.box(.16, H, .16, [X1, .2 + H / 2, Z0], blue);
    // gable end that faces the yard
    { const s = new THREE.Shape([[-d / 2, 0], [d / 2, 0], [0, 1.28]].map(p => new THREE.Vector2(...p))), g = new THREE.ShapeGeometry(s); k.at(g, [X1, .2 + H, cz], plaster, [0, Math.PI / 2, 0]); k.at(new THREE.CircleGeometry(.20, 14), [X1 + .012, .2 + H + .52, cz], dark, [0, Math.PI / 2, 0]); k.at(new THREE.TorusGeometry(.21, .035, 6, 18), [X1 + .02, .2 + H + .52, cz], blue, [0, Math.PI / 2, 0]); }
    // openings
    const door = (x, z, ry, wd, h, y0, open) => { const c = Math.cos(ry), s = Math.sin(ry), P = (u, y, o) => [x + u * c + o * s, y, z - u * s + o * c], rot = [0, ry, 0]; k.box(wd + .22, h + .16, .10, P(0, y0 + h / 2 + .03, .0), blue, rot); k.box(wd, h, .04, P(0, y0 + h / 2, .045), open ? pane : dark, rot); for (const u of [-1, 1]) { const a = open ? u * 1.95 : 0, lw = wd / 2; const hx = u * wd / 2, lx = hx - u * Math.cos(a) * lw / 2, lo = .075 + Math.abs(Math.sin(a)) * lw / 2; k.box(lw - .02, h - .03, .045, P(lx, y0 + h / 2, lo), { ...blue, t: .86 }, [0, ry + (open ? u * 1.95 : 0), 0]); if (!open) for (const yy of [.28, .72]) k.box(lw - .12, h * .30, .02, P(lx, y0 + h * yy, lo + .028), { ...blue, t: .70 }, rot); } k.box(wd + .32, .07, .22, P(0, y0 - .02, .08), { ...blue, t: .9 }, rot); };
    door(-6.9, Z1, 0, .92, 1.82, .28, false); door(-4.5, Z1, 0, .82, .98, 1.12, true); door(X1, -8.0, Math.PI / 2, .82, .98, 1.12, false); door(X1, -9.7, Math.PI / 2, .70, .98, 1.12, true);
    // clay tiles, one row after another
    const roof = (ax, z0, y0, z1, y1, len, rows) => { const n = Math.round(len / .20), g = new THREE.CylinderGeometry(.095, .115, 1, 6, 1, true, 0, Math.PI); for (let r = 0; r < rows; r++) { const u = (r + .5) / rows, z = z0 + (z1 - z0) * u, y = y0 + (y1 - y0) * u, sl = Math.hypot(z1 - z0, y1 - y0) / rows * 1.22, an = Math.atan2(y1 - y0, z1 - z0); for (let i = 0; i <= n; i++) k.at(g, [ax + (i / n - .5) * len + (rnd() - .5) * .015, y + .02 + rnd() * .012, z], { t: .74 + rnd() * .26, r: rnd() < .12 ? R.rust : R.orange, k: S.tile, id: .30 + ((r % 2) * .013) + (i % 2) * .006 + rnd() * .002 }, [Math.PI / 2 - an, 0, (rnd() - .5) * .05], [1, sl, 1]); } };
    const slab = (z0, y0, z1, y1, len) => { const l = Math.hypot(z1 - z0, y1 - y0); k.box(len, .05, l, [cx, (y0 + y1) / 2 - .045, (z0 + z1) / 2], { t: .42, r: R.orange, k: S.wood }, [-Math.atan2(y1 - y0, z1 - z0), 0, 0]); };
    const ridge = .2 + H + 1.32, eave = .2 + H - .22; for (const [z, e] of [[Z1 + .5, 1], [Z0 - .5, -1]]) { slab(z, eave, cz, ridge, w + .7); roof(cx, z, eave, cz, ridge, w + .7, 9); } { const g = new THREE.CylinderGeometry(.12, .13, .42, 7, 1, true, 0, Math.PI); for (let i = 0; i < 17; i++) k.at(g, [X0 - .3 + (i + .5) * (w + .6) / 17, ridge + .01, cz], { t: .95, r: R.orange, k: S.tile, id: .33 + (i % 2) * .01 }, [0, 0, Math.PI / 2]); }
    // bench, water jar and a lamp by the door
    k.box(1.5, .07, .34, [-4.55, .56, -6.1], old); for (const x of [-5.15, -3.95]) k.box(.08, .4, .28, [x, .34, -6.1], old); k.lathe([[0, 0], [.13, 0], [.19, .12], [.21, .26], [.15, .42], [.08, .48], [.11, .54], [.09, .54], [0, .46]], [-7.95, .22, -6.1], { t: .78, r: R.orange, k: S.stone, ao: [.7, 1] });
    k.box(.56, .9, .5, [-7.6, ridge + .05, -9.3], { t: .92, r: R.ivory, k: S.plaster }); k.box(.68, .1, .62, [-7.6, ridge + .52, -9.3], { t: .7, r: R.orange, k: S.stone });
  }

  k.o.set(0, 0, 0);

  // ---------- fences ----------
  const fence = (a, b) => { walls.push([...a, ...b]); const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), n = Math.round(l / 1.45); for (let i = 0; i <= n; i++) { const x = a[0] + dx * i / n, z = a[1] + dz * i / n, h = .98 + rnd() * .12; k.rod([x, -.05, z], [x + (rnd() - .5) * .06, h, z + (rnd() - .5) * .06], .062, .052, { ...old, ao: [.6, 1], t: .66 + rnd() * .12 }, 7); if (i < n) for (const y of [.42, .78]) { const x2 = a[0] + dx * (i + 1) / n, z2 = a[1] + dz * (i + 1) / n, o = .055; k.rod([x - dz / l * o, y + (rnd() - .5) * .07, z + dx / l * o], [x2 - dz / l * o, y + (rnd() - .5) * .07, z2 + dx / l * o], .036, .032, { ...old, t: .74 + rnd() * .12 }, 6); } } };
  fence([5.0, -10], [5.0, -3.2]); fence([5.0, -3.2], [7.7, -3.2]); { const [a, b, c, d] = PEN.galinhas; fence([b, d], [a, d]); fence([b, d], [b, 1.95]); fence([b, .45], [b, c]); fence([b, c], [a, c]); fence([a, c], [a, d]); } { const [a, b, c, d] = PEN.vacas; fence([a, c], [a, .15]); fence([a, 1.75], [a, d]); fence([a, d], [b, d]); fence([b, d], [b, c]); } fence([-1.5, 9.4], [2.4, 9.4]); fence([-1.5, 9.4], [-6, 11.4]);

  // ---------- corn ----------
  const blade = (l, wd, droop) => { const P = [], I = []; for (let i = 0; i <= 4; i++) { const u = i / 4, x = l * u * (1 - .15 * u), y = l * (.75 * u - droop * u * u), h = wd * Math.sin(Math.PI * Math.min(1, .14 + u * .86)) ; P.push(x, y, -h, x, y - h * .5, 0, x, y, h); } for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const leafs = [blade(.62, .045, .85), blade(.52, .040, .7), blade(.44, .034, .5)], sway = v => clamp(v.y, 0, 2) * .8;
  for (let x = MILHO[0] + .45; x < MILHO[1]; x += .78) for (let z = MILHO[2] + .2; z < MILHO[3]; z += .46) { const X = x + (rnd() - .5) * .14, Z = z + (rnd() - .5) * .14, h = 1.62 + rnd() * .45, id = .9955, t = .80 + rnd() * .25; k.rod([X, 0, Z], [X + (rnd() - .5) * .1, h, Z + (rnd() - .5) * .1], .022, .012, { t: .8 * t, r: R.meadow, k: S.leaf, id: id + rnd() * .003, ao: [.35, 1], sway: .5 }, 5);
    for (let i = 0, a = rnd() * 6; i < 7; i++, a += 2.5) { const y = .18 + i * h * .118; k.at(leafs[i % 3], [X, y, Z], { t: t * (.62 + .075 * i), r: rnd() < .3 ? R.green : R.meadow, k: S.leaf, id: id + rnd() * .003, ao: [.75, 1], sway: .5 + y * .5 }, [0, a, 0], 1.05 - i * .05); }
    k.at(new THREE.ConeGeometry(.035, .30, 5), [X, h + .12, Z], { t: .9, r: R.yellow, k: S.straw, id, sway: 1.3 }); if (rnd() < .8) { const a = rnd() * 6.28, y = h * .52; k.rod([X, y, Z], [X + Math.cos(a) * .11, y + .24, Z + Math.sin(a) * .11], .034, .018, { t: .92, r: rnd() < .4 ? R.yellow : R.meadow, k: S.straw, id, sway: 1 }, 6); } }

  // ---------- the kitchen garden: beds of cabbage, and pumpkins ----------
  const leafG = (() => { const g = new THREE.SphereGeometry(1, 7, 4, 0, Math.PI, .2, 1.5); g.rotateY(-Math.PI / 2); return g; })();
  for (let row = 0; row < 4; row++) { const x = HORTA[0] + .62 + row * 1.02; for (let i = 0; i < 9; i++) { const z = HORTA[2] + .45 + i * .66 + (rnd() - .5) * .08; if (row === 3 || (row === 1 && i > 5)) { const s = .15 + rnd() * .09, id = k.id(), P = { t: .92, r: R.orange, k: S.plain, id, ao: [.55, 1] }; for (let j = 0; j < 8; j++) { const a = j / 8 * 6.283; k.at(new THREE.SphereGeometry(1, 7, 6), [x + Math.cos(a) * s * .5, .08 + s * .72, z + Math.sin(a) * s * .5], { ...P, t: .82 + (j % 2) * .16 }, [0, -a, 0], [s * .62, s * .78, s * .42]); } k.rod([x, .08 + s * 1.3, z], [x + .03, .08 + s * 1.3 + .10, z + .02], .02, .013, { t: .7, r: R.green, k: S.plain }, 5); continue; }
      const s = .17 + rnd() * .06, id = .9955 + rnd() * .003, rr = row === 0 ? R.meadow : R.green; k.at(new THREE.SphereGeometry(1, 10, 8), [x, .08 + s * .7, z], { t: 1.02, r: rr, k: S.leaf, id, ao: [.55, 1] }, [], s * .74); for (let j = 0; j < 9; j++) { const a = j * 2.4, o = j < 5 ? 1.12 : .78; k.at(leafG, [x + Math.cos(a) * s * o * .55, .05 + s * (j < 5 ? .10 : .30), z + Math.sin(a) * s * o * .55], { t: .74 + rnd() * .3, r: rr, k: S.leaf, id: .9955 + rnd() * .003, ao: [.7, 1], sway: .15 }, [-.55, Math.PI / 2 - a, 0], [s * .74, s * .95, s * .34]); } } }

  // ---------- trees: an ipê in bloom and a mango tree ----------
  const sprig = (() => { const P = [], I = []; for (let i = 0; i < 3; i++) { const a = i * 2.1, c = Math.cos(a), s = Math.sin(a), n = P.length / 3; for (const [x, y, z] of [[.05, 0, 0], [.5, .26, .08], [.5, -.26, .08], [1, 0, -.06]]) P.push(x * c - y * s, z + .1 * i, x * s + y * c); I.push(n, n + 1, n + 3, n, n + 3, n + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; })();
  const crown = (c, blobs, pal, size, count) => { const n = new V3(), up = new V3(0, 1, 0), q = new THREE.Quaternion(), M = new THREE.Matrix4(); for (const [x, y, z, r] of blobs) { k.at(new THREE.IcosahedronGeometry(r * .80, 2), [c[0] + x, y, c[1] + z], { t: .42, r: pal[0], k: S.leaf, id: .9955, ao: [.4, .9], sway: 1.2 }); for (let i = 0; i < count * r * r; i++) { const u = rnd() * 2 - 1, a = rnd() * 6.283, s = Math.sqrt(1 - u * u); n.set(Math.cos(a) * s, u, Math.sin(a) * s); const p = n.clone().multiplyScalar(r * (.86 + rnd() * .2)); q.setFromUnitVectors(up, n.clone().addScaledVector(up, .35).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(up, rnd() * 6.28)); M.compose(new V3(c[0] + x + p.x, y + p.y, c[1] + z + p.z), q, new V3(1, 1, 1).multiplyScalar(size * (.7 + rnd() * .6))); const lit = .62 + .36 * clamp(n.dot(SUN) * .6 + .5, 0, 1); k.add(sprig, M, { t: lit * (.85 + rnd() * .3), r: pal[rnd() < .82 ? 0 : 1], k: S.leaf, id: .9955 + rnd() * .003, ao: [.8, 1], sway: 1.2 }); } } };
  const bark = { t: .62, r: R.brown, k: S.wood, ao: [.65, 1] };
  { const c = [2.0, -6.9]; k.rod([c[0], -.1, c[1]], [c[0] + .15, 1.5, c[1]], .21, .15, bark, 9); k.rod([c[0] + .15, 1.45, c[1]], [c[0] - .65, 2.7, c[1] + .2], .12, .07, bark, 7); k.rod([c[0] + .15, 1.45, c[1]], [c[0] + .85, 2.8, c[1] - .1], .12, .07, bark, 7); k.rod([c[0] + .1, 1.4, c[1]], [c[0] + .15, 3.0, c[1] + .1], .11, .06, bark, 7); crown(c, [[-.85, 2.95, .25, .82], [.95, 3.0, -.1, .88], [.1, 3.55, .1, 1.0], [.1, 2.85, .75, .68], [.2, 2.95, -.8, .75]], [R.yellow, R.gold], .17, 330); }
  { const c = [-12.8, -4.2]; k.rod([c[0], -.1, c[1]], [c[0], 1.7, c[1]], .30, .22, bark, 9); crown(c, [[0, 2.8, 0, 1.35], [1.1, 2.4, .6, 1.0], [-.6, 2.5, 1.1, 1.0], [.5, 2.6, -1.1, 1.0]], [R.green, R.meadow], .24, 170); }
  { const c = [16.2, -5.6]; k.rod([c[0], -.1, c[1]], [c[0], 1.7, c[1]], .28, .20, bark, 9); crown(c, [[0, 2.7, 0, 1.3], [-.9, 2.3, .7, .95], [.5, 2.5, -1.0, 1.0]], [R.green, R.meadow], .24, 170); }

  // ---------- things lying about ----------
  { const [x, z] = [3.75, -5.0]; k.lathe([[0, 2.35], [.10, 2.3], [.55, 1.75], [.92, 1.05], [1.02, .5], [.92, 0], [0, 0]], [x, 0, z], { t: .94, r: R.yellow, k: S.straw, id: .60, ao: [.62, 1] }, 22); k.rod([x, 2.2, z], [x, 2.75, z], .04, .03, old, 6); for (let i = 0; i < 420; i++) { const a = rnd() * 6.283, u = Math.pow(rnd(), .8), y = u * 2.2, r = y < .5 ? 1.02 : 1.02 * (1 - Math.pow((y - .5) / 1.85, 1.35)); k.at(new THREE.BoxGeometry(.012, .20 + rnd() * .16, .012), [x + Math.cos(a) * r, y + .02, z + Math.sin(a) * r], { t: .85 + rnd() * .3, r: R.yellow, k: S.plain, id: .60 }, [(rnd() - .5) * .9, 0, (rnd() - .5) * .9]); } }
  { const [x, z] = [-3.6, 5.9]; for (let j = 0; j < 4; j++) { const y = .11 + j * .19; for (let i = 0; i < 11; i++) { const a = (i + j * .5) / 11 * 6.283; k.box(.40, .185, .22, [x + Math.cos(a) * .66, y, z + Math.sin(a) * .66], { t: .74 + rnd() * .3, r: R.silver, k: S.stone, ao: [.75, 1] }, [0, -a + Math.PI / 2, 0]); } } k.at(new THREE.CircleGeometry(.58, 20), [x, .62, z], { t: .30, r: R.blue, k: S.plain }, [-Math.PI / 2, 0, 0]); for (const s of [-1, 1]) k.rod([x + s * .78, 0, z], [x + s * .74, 1.75, z], .055, .05, wood, 7); k.rod([x - .85, 1.55, z], [x + .85, 1.55, z], .055, .055, wood, 8); k.rod([x + .1, 1.5, z], [x + .1, .98, z], .009, .009, { t: .8, r: R.camel, k: S.plain }, 5); k.lathe([[0, 0], [.10, 0], [.13, .22], [.115, .22], [.09, .03], [0, .03]], [x + .1, .78, z], wood, 12); }
  const crate = (x, z, a, full) => { const c = Math.cos(a), s = Math.sin(a), P = (u, y, v) => [x + u * c + v * s, y, z - u * s + v * c]; for (const y of [.09, .22, .35]) { for (const v of [-.22, .22]) k.box(.62, .10, .025, P(0, y, v), old, [0, a, 0]); for (const u of [-.30, .30]) k.box(.025, .10, .44, P(u, y, 0), old, [0, a, 0]); } if (full) for (let i = 0; i < 22; i++) k.at(new THREE.SphereGeometry(.062, 8, 6), P((rnd() - .5) * .48, .36 + rnd() * .07, (rnd() - .5) * .32), { t: .92 + rnd() * .15, r: full, k: S.plain, ao: [.6, 1] }); };
  crate(-2.5, -4.05, .15, R.orange); crate(-1.8, -3.75, -.3, R.meadow); k.lathe([[0, 0], [.24, 0], [.30, .2], [.31, .4], [.27, .72], [.24, .72], [.24, .66], [0, .66]], [-1.0, 0, -4.5], { ...wood, ao: [.7, 1] }, 14); for (const y of [.16, .54]) k.at(new THREE.TorusGeometry(.298, .016, 5, 20), [-1.0, y, -4.5], { t: .5, r: R.coal, k: S.metal }, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 17; i++) { const a = rnd() * 6.283, r = 5 + rnd() * 9, x = Math.cos(a) * r, z = Math.sin(a) * r * .7; if (inBox(x, z, HORTA, .3) || inBox(x, z, MILHO, .3) || z < -3.6 || inBox(x, z, PEN.galinhas) || inBox(x, z, PEN.vacas)) continue; k.blob(.06 + rnd() * .10, [x, .03, z], { t: .52 + rnd() * .16, r: R.silver, k: S.stone, ao: [.6, 1] }, .16, 0, [1.2, .7, 1]); }
  const set = k.mesh(mat); scene.add(set);

  // ---------- the ground ----------
  { const n = 256, sz = 56, g = new THREE.PlaneGeometry(sz, sz, n, n); g.rotateX(-Math.PI / 2); const P = g.attributes.position, A = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), soil = Math.max(ss(.25, -.1, Math.max(HORTA[0] - x, x - HORTA[1], HORTA[2] - z, z - HORTA[3])), ss(.35, -.1, Math.max(MILHO[0] - x, x - MILHO[1], MILHO[2] - z, z - MILHO[3]))), row = inBox(x, z, HORTA, .3) ? Math.cos((x - HORTA[0] - .62) / 1.02 * 6.283) : Math.cos((x - MILHO[0] - .45) / .78 * 6.283); const b = bare(x, z); A.set([b, soil, vn(x * .5, z * .5)], i * 3); P.setY(i, soil * (.03 + .055 * row) - .010 * b + (soil < .1 && b < .1 ? .012 * vn(x * 2, z * 2) : 0)); } g.setAttribute('gr', new THREE.BufferAttribute(A, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ lights: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, sun: { value: SUN }, scar: env.scar },
      vertexShader: `#include <common>
        #include <shadowmap_pars_vertex>
        attribute vec3 gr; varying vec3 vN, vW, vG; varying float vZ; void main(){ vec4 worldPosition = vec4(position, 1.); vec3 transformedNormal = normalize((viewMatrix * vec4(normal, 0.)).xyz); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
        #include <shadowmap_vertex>
        vN = normal; vW = position; vG = gr; vZ = -mv.z; }`,
      fragmentShader: `#include <common>
        #include <packing>
        #include <lights_pars_begin>
        #include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        ${OUT} uniform vec3 sun; uniform vec4 scar[6]; varying vec3 vN, vW, vG; varying float vZ;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
        void main(){ vec3 n = normalize(vN); vec2 p = vW.xz; float a = vn(p * 1.1), b = vn(p * 4.7 + 9.), c = vn(p * 21.); float sh = getShadowMask(), k = smoothstep(0., .95, dot(n, sun)) * sh, L = .40 + .60 * k;
          float edge = vG.x + (b - .5) * .34 + (c - .5) * .16, dirt = smoothstep(.40, .52, edge); float grass = (.60 + .16 * a + .10 * b + .07 * c), earth = .80 + .10 * a + .09 * b + .05 * c; float peb = step(.965, hash(floor(p * 17.))) * (1. - smoothstep(.2, .5, length(fract(p * 17.) - .5))); earth += peb * .10; earth -= .10 * (1. - smoothstep(.42, .62, edge)); // grass throws a little shade on the edge of the earth
          float brush = vn(vec2(p.x * 2.2 + p.y * 1.4, p.y * 9. - p.x * 5.)); earth *= .95 + .09 * brush; grass *= .92 + .14 * brush;
          for (int i = 0; i < 6; i++) { vec4 s = scar[i]; if (s.w <= 0.) continue; vec2 d = p - s.xy; float r = length(d), an = atan(d.y, d.x), jag = vn(vec2(an * 3.2 + s.x * 9., s.y)) ; float cut = 1. - r / (s.z * (.5 + .7 * jag)); float ray = cut <= 0. ? 0. : 1. - smoothstep(.012 * cut, .034 * cut, abs(fract(an * 1.4324 + jag * .5) - .5) * r / 1.4324); earth -= (ray * .50 + (1. - smoothstep(0., s.z * .55, r)) * .20) * s.w; }
          float soil = smoothstep(.35, .6, vG.y); vec3 cg = paint(pow(L * grass, .92), 18., .2 + .5 * k), ce = paint(pow(L * earth, .92), 19., .2 + .5 * k), cs = paint(pow(L * (.52 + .20 * b + .10 * c), .92), 19., .2 + .4 * k); vec3 col = mix(cg, ce, dirt); col = mix(col, cs, soil); emitC(col, 0., .5, vec3(0., 0., 1.), vZ, .50 + .02 * step(.5, soil)); }` })); m.receiveShadow = true; scene.add(m); }

  // ---------- grass, flowers ----------
  const tuft = (() => { const P = [], I = []; for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, d = .01 + rnd() * .075, h = .55 + rnd() * .55, y = rnd() * 6.28, o = P.length / 4; for (const [s, t] of [[-1, 0], [1, 0], [-.7, .55], [.7, .55], [0, 1]]) P.push(Math.sin(a) * d + Math.cos(y) * s * .0105, t * h, Math.cos(a) * d - Math.sin(y) * s * .0105, y); I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4); } return [P, I]; })();
  const cells = new Map(), CELL = 7.5; let guard = 0, total = 0; while (total < 17000 && guard++ < 90000) { const x = -14.5 + rnd() * 32, z = -11 + rnd() * 26, b = bare(x, z); if (b > .34 && rnd() > .015 || inBox(x, z, HORTA, .05) || inBox(x, z, MILHO, .0) || inBox(x, z, boxes.casa, -.1) || inBox(x, z, [8.0, 12.8, -6.6, -3.2]) || inBox(x, z, PEN.galinhas, -.2) && rnd() < .55) continue; const edge = b > .10 ? 1.25 : 1, low = inBox(x, z, PEN.vacas) ? .72 : 1, key = Math.floor(x / CELL) + ',' + Math.floor(z / CELL); if (!cells.has(key)) cells.set(key, { at: [], tone: [] }); const c = cells.get(key); c.at.push(x, z, (.10 + .07 * vn(x * .9, z * .9) + rnd() * .05) * edge * low, rnd()); c.tone.push(rnd() < .028 ? (rnd() < .5 ? 2 : 1) : 0, .8 + rnd() * .4); total++; }
  const beds = [...cells].map(([key, c]) => { const [i, j] = key.split(',').map(Number), gg = new THREE.InstancedBufferGeometry(); gg.setAttribute('corner', new THREE.Float32BufferAttribute(tuft[0], 4)); gg.setIndex(tuft[1]); gg.setAttribute('iAt', new THREE.InstancedBufferAttribute(new Float32Array(c.at), 4)); gg.setAttribute('iT', new THREE.InstancedBufferAttribute(new Float32Array(c.tone), 2)); gg.instanceCount = c.at.length / 4; gg.boundingSphere = new THREE.Sphere(new V3((i + .5) * CELL, .1, (j + .5) * CELL), CELL * .75); return gg; });
  const lawn = new THREE.ShaderMaterial({ lights: true, side, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, sun: { value: SUN }, time: env.time, feet: env.feet, gale: env.gale },
    vertexShader: `#include <common>
      #include <shadowmap_pars_vertex>
      attribute vec4 corner, iAt; attribute vec2 iT; uniform float time; uniform vec4 feet[5], gale; varying float vT, vZ, vR; varying vec2 vI; varying vec3 vN;
      void main(){ float t = corner.y, a = iAt.w * 12.57, c = cos(a), s = sin(a); vec3 q = corner.xyz; q.xz = mat2(c, s, -s, c) * q.xz; vec3 w = vec3(iAt.x + q.x, q.y * iAt.z, iAt.y + q.z); float g = sin(time * 1.5 + iAt.x * .8 + iAt.y * .55) + .6 * sin(time * 3.4 + iAt.x * 2.3 - iAt.y); vec2 b = (vec2(sin(corner.w + a), cos(corner.w + a)) * .40 + vec2(.9, .4) * (.22 + .22 * g)) * t * t * iAt.z;
        for (int i = 0; i < 5; i++) { vec2 d = w.xz - feet[i].xy; float l = length(d) + 1e-4, k = feet[i].w * exp(-l * l / feet[i].z); b += d / l * k * .13 * t; w.y -= k * .4 * t * iAt.z; } { vec2 d = w.xz - gale.xy; float l = length(d) + 1e-4, k = exp(-pow((l - gale.z) / .35, 2.)) * gale.w; b += d / l * k * .16 * t; } // the blast of the leap runs through the grass
        w.xz += b; w.y -= dot(b, b) * 2.; vec4 worldPosition = vec4(w, 1.); vec3 transformedNormal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
        #include <shadowmap_vertex>
        vT = t; vZ = -mv.z; vR = fract(iAt.w * 7.1 + corner.w); vI = iT; vN = normalize(vec3(b.x * 6. + sin(corner.w + a) * .5, 1., b.y * 6. + cos(corner.w + a) * .5)); }`,
    fragmentShader: `#include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT} uniform vec3 sun; varying float vT, vZ, vR; varying vec2 vI; varying vec3 vN;
      void main(){ float sh = getShadowMask(), k = smoothstep(0., 1., dot(normalize(vN), sun)) * sh; float alb = mix(.58, .95, vT) * (.80 + .35 * vR) * vI.y, L = .40 + .60 * k, r = 18.; if (vI.x > .5 && vT > .62) { r = vI.x > 1.5 ? 6. : 20.; alb = 1.05; } emit(pow(clamp(L * alb, 0., 1.), .92), 0., r, .2 + .5 * k, .5, vec3(0., 0., 1.), vZ, 254. / 255.); }` }); for (const gg of beds) { const m = new THREE.Mesh(gg, lawn); m.receiveShadow = true; scene.add(m); }

  const solid = [[-3.6, 5.9, 1.0], [3.75, -5.0, 1.05], [-1.0, -4.5, .35], [-1.8, -3.75, .42], [-2.5, -4.05, .42]];
  return { set, solid, walls, boxes, lush(v) { for (const gg of beds) gg.instanceCount = Math.ceil(gg.attributes.iAt.count * v); },
    /** Keeps a step on the farm: outside the houses, on this side of the fences. */
    ground(x, z, r = .3) {
      x = clamp(x, LAND[0], LAND[1]); z = clamp(z, LAND[2], LAND[3]);
      for (const b of Object.values(boxes)) if (b && x > b[0] - r && x < b[1] + r && z > b[2] - r && z < b[3] + r) { const d = [x - b[0] + r, b[1] + r - x, z - b[2] + r, b[3] + r - z], i = d.indexOf(Math.min(...d)); if (i === 0) x = b[0] - r; else if (i === 1) x = b[1] + r; else if (i === 2) z = b[2] - r; else z = b[3] + r; }
      for (const [a, b, q] of solid) { const l = Math.hypot(x - a, z - b); if (l < q + r) { x = a + (x - a) / (l || 1) * (q + r); z = b + (z - b) / (l || 1) * (q + r); } }
      for (const [ax, az, bx, bz] of walls) { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1), px = ax + dx * t, pz = az + dz * t, l = Math.hypot(x - px, z - pz), w = r * .8 + .06; if (l < w) { x = px + (x - px) / (l || 1) * w; z = pz + (z - pz) / (l || 1) * w; } }
      return { x, z }; } };
}
