// The farm as the map draws it (mapa/mundo.js): the old house, the well, the selling box, the great field, the lagoon with its pier, the two
// roads out, and every tree in its place. What gets built later is in js/build.js. `ground` says where one can walk.
import * as THREE from 'three';
import { OUT, PAINT } from '../engine/ink.js';
import { Kit, R, S, SUN, paintMat } from './props.js';
import { Bando } from './bando.js';
import { SITIO0, TELAS, CAMPO as CAMPO0, COISAS, PONTES, CERCAS } from '../mapa/mundo.js';
import { ARVORES, VIAS, MARGEM, CAFEZAL } from '../gen/sitio.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (hash(i, j) * (1 - f) + hash(i + 1, j) * f) * (1 - g) + (hash(i, j + 1) * (1 - f) + hash(i + 1, j + 1) * f) * g; };
const [OX, OZ] = SITIO0, coisa = n => { const c = COISAS.find(c => c[0] === n && c[1] < 62 && c[2] > 92); return [c[1] - OX, c[2] - OZ]; };
export const POCO = coisa('poco'), CAIXA = coisa('caixa'), PLACA = coisa('placa'), CAMPO = [CAMPO0[0] - OX, CAMPO0[1] - OZ, CAMPO0[2] - OX, CAMPO0[3] - OZ, CAMPO0[4]], PIER = PONTES.filter(p => p[0] < 62 && p[1] > 92).map(p => [p[0] - OX, p[1] - OZ, p[2] - OX, p[3] - OZ, p[4]])[0];
const T = TELAS.sitio.r; /** how far one can walk: the edges of this screen */
export const LAND = [T[0] - OX + 1.2, T[2] - OX - .4, T[1] - OZ + .4, T[3] - OZ - 1.2];
/** the way out to the north and to the east */
export const SAIDAS = { cafe: [2, LAND[2], 'Morro do Café'], palafitas: [LAND[1], 6.4, 'Palafitas'] };
/** Where the animals live: x from, x to, z from, z to. */
export const PEN = { galinhas: [-10.6, -5.4, -2, 5.4], vacas: [7, 13.4, -3, 4], pasto: [16, 28.6, -6.6, 3.6] };
const GATE = { galinhas: [.75, 2.7], vacas: [10.5, 12.5] };
const inBox = (x, z, b, e = 0) => x > b[0] - e && x < b[1] + e && z > b[2] - e && z < b[3] + e, segD = (x, z, a, b, c, d) => { const dx = c - a, dz = d - b, t = clamp(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(x - a - dx * t, z - b - dz * t); };

// ---------- the shore ----------
const SHORE = [...MARGEM, [140, MARGEM.at(-1)[1]], [140, MARGEM[0][1]]];
function wet(x, z) { let r = false, d = 1e9; for (let i = 0, j = SHORE.length - 1; i < SHORE.length; j = i++) { const a = SHORE[i], b = SHORE[j]; if (a[1] > z !== b[1] > z && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) r = !r; if (i && i < MARGEM.length) d = Math.min(d, segD(x, z, ...a, ...b)); } return r ? d : -d; }
/** How far into the water a spot lies (metres; below 0 is land), read from a grid. */
const LG = { x0: 6, z0: -52, n: .5, w: 130, h: 160 }, lake = new Float32Array(LG.w * LG.h); for (let j = 0; j < LG.h; j++) for (let i = 0; i < LG.w; i++) lake[j * LG.w + i] = wet(LG.x0 + i * LG.n, LG.z0 + j * LG.n);
export const depth = (x, z) => { const u = clamp((x - LG.x0) / LG.n, 0, LG.w - 1.001), v = clamp((z - LG.z0) / LG.n, 0, LG.h - 1.001), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, L = (a, b) => lake[b * LG.w + a]; return (L(i, j) * (1 - f) + L(i + 1, j) * f) * (1 - g) + (L(i, j + 1) * (1 - f) + L(i + 1, j + 1) * f) * g; };
const roads = VIAS.map(([w, ...P]) => ({ w, S: P.slice(1).map((p, i) => [...P[i], ...p]) }));
export const roadD = (x, z) => { let b = 9; for (const { w, S: L } of roads) for (const s of L) { if (Math.abs(s[1] - z) > 5 || Math.abs(s[0] - x) > 5) continue; b = Math.min(b, segD(x, z, ...s) - w / 2); } return b; };
/** Outside the great field this is above 0. */
export const inField = (x, z, e = .4) => Math.max(CAMPO[0] - e - x, x - CAMPO[2] - e, CAMPO[1] - e - z, z - CAMPO[3] - e);
const roadC = (x, z) => { let b = 9; for (const { S: L } of roads) for (const s of L) b = Math.min(b, segD(x, z, ...s)); return b; };
/** How bare the ground is: 0 grass, 1 beaten earth. */
export function bare(x, z) {
  const w = (vn(x * .9 + 7, z * .9) - .5) * .9 + (vn(x * 3.1, z * 3.1 + 4) - .5) * .4, spot = (a, b, r) => ss(r, r * .55, Math.hypot(x - a, z - b) + w * .5);
  return Math.max(ss(.30, -.25, roadD(x, z) + w * .45), spot(-4.7, -3.6, 1.9), spot(CAIXA[0] - 1, CAIXA[1] + 1, 1.8), spot(...POCO, 1.9), spot(PIER[0], PIER[1], 1.7));
}
const WALL = -33; export const wallZ = x => WALL + Math.sin((x + OX) * .24 + 89) * .4; const STAIR = 3.6;
/** The lie of the land: flat to walk on, down into the lagoon, up over the bank in the north. */
function high(x, z) { const d = depth(x, z); let h = d > -1.6 ? -.13 * ss(-1.6, 0, d) - .95 * ss(-.1, 2.6, d) : 0; const w = wallZ(x) - z; if (w > -2 && d < -1) h += Math.abs(x - STAIR) < 1.35 ? 1.35 * ss(-1.4, 1.4, w) : 1.35 * ss(-.05, .10, w); return h; }

/** A fence along points, and what it keeps out. */
const fence = (k, W, a, b) => { W.push([...a, ...b]); const rnd = () => k.rnd(), dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), n = Math.round(l / 1.45); for (let i = 0; i <= n; i++) { const x = a[0] + dx * i / n, z = a[1] + dz * i / n, h = .98 + rnd() * .12; k.rod([x, -.05, z], [x + (rnd() - .5) * .06, h, z + (rnd() - .5) * .06], .062, .052, { ...POLE, ao: [.6, 1], t: .66 + rnd() * .12 }, 7); if (i < n) for (const y of [.42, .78]) { const x2 = a[0] + dx * (i + 1) / n, z2 = a[1] + dz * (i + 1) / n, o = .055; k.rod([x - dz / l * o, y + (rnd() - .5) * .07, z + dx / l * o], [x2 - dz / l * o, y + (rnd() - .5) * .07, z2 + dx / l * o], .036, .032, { ...POLE, t: .74 + rnd() * .12 }, 6); } } };
const POLE = { t: .72, r: R.camel, k: S.wood };
const FENCES = { // which building brings which fence, straight from the map; the gaps are the gates
  galinheiro: (() => { const [a, b, c, d] = PEN.galinhas, [g0, g1] = GATE.galinhas; return [[b, c, a, c], [a, c, a, d], [a, d, b, d], [b, d, b, g1], [b, g0, b, c]]; })(),
  curral: (() => { const [a, b, c, d] = PEN.vacas, [g0, g1] = GATE.vacas; return [[a, c, a, d], [a, d, g0, d], [g1, d, b, d], [b, d, b, c]]; })(),
  pasto: (() => { const L = CERCAS.filter(c => c.at(-1) === 3 && c[0][0] > 41 && c[0][0] < 60 && c[0][1] > 92); return L.flatMap(c => c.slice(1, -1).map((p, i) => [c[i][0] - OX, c[i][1] - OZ, p[0] - OX, p[1] - OZ])); })() };

export function createFarm(env, scene) {
  const k = new Kit(11), rnd = () => k.rnd(), side = THREE.DoubleSide, mat = paintMat(env, { own: { glow: env.lit }, see: true }), boxes = { casa: [-8.1, -1.4, -9.4, -4.65] }, solid = [], up = { galinheiro: false, curral: false, pasto: false };
  const plaster = { t: 1.06, r: R.ivory, k: S.plaster, ao: [.80, 1] }, blue = { t: .78, r: R.blue, k: S.wood }, wood = { t: .62, r: R.rust, k: S.wood }, old = POLE, dark = { t: .16, r: R.coal, k: S.plain }, pane = { t: .2, r: R.coal, k: S.glow };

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

  // ---------- the well, the selling box, the signs ----------
  { const [x, z] = POCO; for (let j = 0; j < 4; j++) { const y = .11 + j * .19; for (let i = 0; i < 11; i++) { const a = (i + j * .5) / 11 * 6.283; k.box(.40, .185, .22, [x + Math.cos(a) * .66, y, z + Math.sin(a) * .66], { t: .74 + rnd() * .3, r: R.silver, k: S.stone, ao: [.75, 1] }, [0, -a + Math.PI / 2, 0]); } } k.at(new THREE.CircleGeometry(.58, 20), [x, .62, z], { t: .30, r: R.blue, k: S.plain }, [-Math.PI / 2, 0, 0]); for (const s of [-1, 1]) k.rod([x + s * .78, 0, z], [x + s * .74, 1.75, z], .055, .05, wood, 7); k.rod([x - .85, 1.55, z], [x + .85, 1.55, z], .055, .055, wood, 8); k.rod([x + .1, 1.5, z], [x + .1, .98, z], .009, .009, { t: .8, r: R.camel, k: S.plain }, 5); k.lathe([[0, 0], [.10, 0], [.13, .22], [.115, .22], [.09, .03], [0, .03]], [x + .1, .78, z], wood, 12); }
  { const [x, z] = CAIXA, rd = { t: .72, r: R.wine, k: S.wood }, wt = { t: 1.04, r: R.ivory, k: S.wood }; k.box(1.62, .10, 1.06, [x, .05, z], { t: .7, r: R.silver, k: S.stone }); // red boards, white corners, the lid propped open
    for (let i = 0; i < 4; i++) { const y = .22 + i * .19; for (const s of [-1, 1]) { k.box(1.46, .175, .05, [x, y, z + s * .42], { ...rd, t: .66 + rnd() * .16 }); k.box(.05, .175, .84, [x + s * .72, y, z], { ...rd, t: .66 + rnd() * .16 }); } } for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(.10, .84, .10, [x + a * .73, .50, z + b * .43], wt); k.box(1.40, .04, .80, [x, .30, z], { t: .35, r: R.brown, k: S.wood });
    k.box(1.60, .06, .98, [x, 1.28, z - .55], wt, [-1.12, 0, 0]); for (const a of [-1, 1]) k.rod([x + a * .66, .90, z - .30], [x + a * .66, 1.32, z - .46], .016, .016, wood, 5); k.at(new THREE.CylinderGeometry(.15, .15, .03, 18), [x, .55, z + .46], { t: 1, r: R.gold, k: S.metal }, [Math.PI / 2, 0, 0]); k.at(new THREE.TorusGeometry(.095, .012, 5, 18), [x, .55, z + .478], { t: .7, r: R.gold, k: S.metal }); boxes.caixa = [x - .80, x + .80, z - .52, z + .50]; }
  const post = (x, z, a, dir) => { k.rod([x, -.05, z], [x, 1.55, z], .055, .045, old, 7); const c = Math.cos(a), s = Math.sin(a), P = (u, y, o) => [x + u * c + o * s, y, z - u * s + o * c]; k.box(.86, .27, .045, P(dir * .22, 1.30, .05), { t: .92, r: R.camel, k: S.wood }, [0, a, 0]); k.at(new THREE.CylinderGeometry(.19, .19, .045, 3), P(dir * .74, 1.30, .05), { t: .92, r: R.camel, k: S.wood }, [Math.PI / 2, 0, 0].map((v, i) => i === 1 ? a : v)); for (const y of [1.355, 1.25]) k.box(.56, .028, .02, P(dir * .18, y, .078), { t: .4, r: R.brown, k: S.plain }, [0, a, 0]); solid.push([x, z, .1]); };
  post(PLACA[0], PLACA[1], .1, 1); post(3.9, -26.4, .35, -1); post(33.4, 8.3, .15, 1);

  // ---------- the pier, posts and planks a hand above the water ----------
  { const [x0, z0, x1, z1, w] = PIER, l = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), c = Math.cos(a), s = Math.sin(a), P = (u, y, v) => [x0 + u * c + v * s, y, z0 - u * s + v * c], n = Math.round(l / .24); for (let i = 0; i < n; i++) k.box(.215, .05, w + (rnd() - .5) * .14, P((i + .5) * l / n, -.012 + rnd() * .012, 0), { t: .74 + rnd() * .22, r: R.camel, k: S.wood }, [0, a + (rnd() - .5) * .02, 0]); for (const v of [-1, 1]) { k.box(l, .10, .10, P(l / 2, -.09, v * (w / 2 - .14)), wood, [0, a, 0]); for (let i = 0; i < 4; i++) { const u = .25 + i * (l - .5) / 3; k.rod(P(u, -1.1, v * w / 2), P(u, .62, v * w / 2), .085, .075, { ...old, t: .62 }, 8); k.at(new THREE.TorusGeometry(.088, .018, 5, 14), P(u, .42, v * w / 2), { t: .9, r: R.camel, k: S.cloth }, [Math.PI / 2, 0, 0]); } } }
  const pierAt = (x, z) => { const [x0, z0, x1, z1, w] = PIER, l = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / l, dz = (z1 - z0) / l, u = (x - x0) * dx + (z - z0) * dz, v = (x - x0) * -dz + (z - z0) * dx; return { u, v, l, w, dx, dz }; };

  // ---------- the bank in the north: stones, and steps up to Morro do Café ----------
  for (let x = -44; x < 40; x += .62) { if (depth(x, wallZ(x)) > -1.2) break; if (Math.abs(x + .3 - STAIR) < 1.5) continue; for (let j = 0; j < 4; j++) k.box(.60, .34, .34 + rnd() * .10, [x + .3 + (j % 2) * .3, .15 + j * .35, wallZ(x + .3) + .10], { t: .62 + rnd() * .24, r: rnd() < .3 ? R.camel : R.silver, k: S.stone, ao: [.75, 1] }, [0, -.096 * Math.cos((x + OX) * .24 + 89), 0]); }
  for (let i = 0; i < 6; i++) k.box(2.5, .24, .52, [STAIR, .08 + i * .235, wallZ(STAIR) + 1.35 - i * .48], { t: .80, r: R.silver, k: S.stone });
  // stones here and there
  for (let i = 0, n = 0; n < 34 && i < 400; i++) { const x = LAND[0] + rnd() * 60, z = LAND[2] + rnd() * 70, d = depth(x, z); if (d > -.4 || bare(x, z) > .3 || x > CAMPO[0] - 1 && x < CAMPO[2] + 1 && z > CAMPO[1] - 1 && z < CAMPO[3] + 1) continue; n++; k.blob(.05 + rnd() * .09, [x, .03, z], { t: .52 + rnd() * .16, r: R.silver, k: S.stone, ao: [.6, 1] }, .16, 0, [1.2, .7, 1]); }
  for (let i = 0; i < 60; i++) { const p = MARGEM[34 + Math.floor(rnd() * 60)]; if (!p) continue; const x = p[0] + (rnd() - .5) * 1.4, z = p[1] + (rnd() - .5) * 1.4; if (Math.hypot(x - PIER[0] - 3, z - PIER[1]) < 2.6) continue; k.blob(.08 + rnd() * .17, [x, -.10, z], { t: .56 + rnd() * .2, r: R.silver, k: S.stone, ao: [.6, 1] }, .16, 1, [1.25, .7, 1]); }
  scene.add(k.mesh(mat));

  // ---------- trees ----------
  const sprig = (() => { const P = [], I = []; for (let i = 0; i < 3; i++) { const a = i * 2.1, c = Math.cos(a), s = Math.sin(a), n = P.length / 3; for (const [x, y, z] of [[.05, 0, 0], [.5, .26, .08], [.5, -.26, .08], [1, 0, -.06]]) P.push(x * c - y * s, z + .1 * i, x * s + y * c); I.push(n, n + 1, n + 3, n, n + 3, n + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; })();
  const crown = (k, c, blobs, pal, size, count) => { const rnd = () => k.rnd(), n = new V3(), up = new V3(0, 1, 0), q = new THREE.Quaternion(), M = new THREE.Matrix4(); for (const [x, y, z, r] of blobs) { k.at(new THREE.IcosahedronGeometry(r * .80, 2), [c[0] + x, y, c[1] + z], { t: .42, r: pal[0], k: S.leaf, id: .9955, ao: [.4, .9], sway: 1.2 }); for (let i = 0; i < count * r * r; i++) { const u = rnd() * 2 - 1, a = rnd() * 6.283, s = Math.sqrt(1 - u * u); n.set(Math.cos(a) * s, u, Math.sin(a) * s); const p = n.clone().multiplyScalar(r * (.86 + rnd() * .2)); q.setFromUnitVectors(up, n.clone().addScaledVector(up, .35).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(up, rnd() * 6.28)); M.compose(new V3(c[0] + x + p.x, y + p.y, c[1] + z + p.z), q, new V3(1, 1, 1).multiplyScalar(size * (.7 + rnd() * .6))); const lit = .62 + .36 * clamp(n.dot(SUN) * .6 + .5, 0, 1); k.add(sprig, M, { t: lit * (.85 + rnd() * .3), r: pal[rnd() < .82 ? 0 : 1], k: S.leaf, id: .9955 + rnd() * .003, ao: [.8, 1], sway: 1.2 }); } } };
  const bark = { t: .62, r: R.brown, k: S.wood, ao: [.65, 1] }, leafy = paintMat(env, { see: true }), tree = (seed, f) => { const q = new Kit(seed); f(q); return q.geometry(); };
  const fork = (q, h, r) => { q.rod([0, -.1, 0], [.06, h, 0], r, r * .72, bark, 9); for (const [a, b, c] of [[-.6, 1.0, .25], [.65, 1.05, -.15], [.1, 1.2, .5]]) q.rod([.06, h - .1, 0], [a, h + b, c], r * .55, r * .32, bark, 6); };
  const TREES = {
    escura: tree(61, q => { fork(q, 1.35, .20); crown(q, [0, 0], [[0, 2.75, 0, 1.12], [.85, 2.3, .4, .82], [-.7, 2.35, .6, .82], [.1, 2.35, -.85, .84]], [R.green, R.meadow], .23, 150); }),
    clara: tree(62, q => { fork(q, 1.25, .18); crown(q, [0, 0], [[.1, 2.6, .1, 1.05], [-.8, 2.25, -.2, .78], [.75, 2.2, .55, .78], [.2, 3.15, -.4, .62], [.1, 2.15, -.85, .7]], [R.meadow, R.green], .20, 165); }),
    ipe: tree(63, q => { fork(q, 1.5, .16); crown(q, [0, 0], [[-.7, 2.7, .25, .72], [.8, 2.75, -.1, .76], [.1, 3.25, .1, .86], [.1, 2.6, .7, .6], [.2, 2.7, -.75, .64]], [R.yellow, R.gold], .17, 260); }),
    fruta: tree(64, q => { q.rod([0, -.1, 0], [.03, 1.05, 0], .13, .10, bark, 8); crown(q, [0, 0], [[0, 1.75, 0, .95], [.45, 1.5, .35, .62], [-.45, 1.5, -.25, .62]], [R.green, R.meadow], .17, 230); }),
    palma: tree(65, q => { for (let i = 0; i < 7; i++) q.rod([Math.sin(i * .16) * .55, i * .5 - .1, 0], [Math.sin((i + 1) * .16) * .55, i * .5 + .42, 0], .15 - i * .009, .125 - i * .009, { ...bark, r: R.camel, t: .7 }, 8); for (let i = 0; i < 11; i++) { const a = i * 2.4, l = 1.5 + rnd() * .4; for (let j = 0; j < 9; j++) { const u = (j + 1) / 9, x = .5 + Math.cos(a) * l * u, z = Math.sin(a) * l * u, y = 3.42 + .55 * u - 1.5 * u * u; for (const s of [-1, 1]) q.at(sprig, [x, y, z], { t: .7 + rnd() * .3, r: R.meadow, k: S.leaf, id: .9955 + rnd() * .003, sway: 1.2 * u }, [-.3, -a + s * 1.0, 0], .42 * (1.1 - u * .5)); } } }) };
  const flock = {}; for (const n in TREES) flock[n] = new Bando(scene, TREES[n], leafy, 90); const pomar = [], TS = { escura: 1.42, clara: 1.38, ipe: 1.35, fruta: 1.12, palma: 1.2 };
  const plant = (x, z, r, c, e, kind, walk = true) => { const o = flock[kind].add(x, z, c * 6.283, r / TS[kind], high(x, z)); if (e > 1) { o.off = true; o.solid = [x, z, .28]; pomar.push(o); } else if (walk) solid.push([x, z, .16 + r * .16]); return o; };
  for (const [x, z, r, c, e, kind] of ARVORES) plant(x, z, r, c, e, c > .93 && kind === 'clara' ? 'ipe' : kind);
  plant(3.9, -8.6, 1.35, .3, 1, 'ipe'); // the ipê by the selling box
  { const at = [...ARVORES]; let n = 0; for (let i = 0; i < 1600 && n < 74; i++) { const x = -46 + rnd() * 92, z = -48 + rnd() * 106, out = Math.max(LAND[0] - x, z - LAND[3], x > LAND[1] ? x - LAND[1] : -9); if (out < .6 || out > 15 || depth(x, z) > -2.4 || roadD(x, z) < 1.8 || at.some(a => Math.hypot(a[0] - x, a[1] - z) < 2.6)) continue; at.push([x, z]); n++; plant(x, z, 1.15 + rnd() * .7, rnd(), 1, rnd() < .5 ? 'clara' : 'escura', false); } } // the woods go on past the edge

  // coffee, bushes, reeds, water lilies
  const bush = (seed, r, cherry) => tree(seed, q => { q.rod([0, -.05, 0], [0, .3, 0], .05, .04, bark, 6); crown(q, [0, 0], [[0, .55, 0, .52 * r], [.28, .42, .16, .36 * r], [-.26, .42, -.12, .36 * r]], [R.green, R.meadow], .13, 300); if (cherry) for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, y = .30 + rnd() * .5, s = .50 * Math.sqrt(1 - Math.pow((y - .55) / .55, 2)); q.at(new THREE.SphereGeometry(.035, 6, 5), [Math.cos(a) * s, y, Math.sin(a) * s], { t: .9, r: R.wine, k: S.plain }); } });
  const shrubs = [new Bando(scene, bush(71, 1, true), leafy, 60), new Bando(scene, bush(72, 1.25, false), leafy, 90)]; for (const [x, z] of CAFEZAL) { shrubs[0].add(x, z, rnd() * 6, 1.12); solid.push([x, z, .42]); }
  for (let i = 0; i < 70; i++) { const t = rnd(), x = t < .5 ? LAND[0] - .7 - rnd() * 1.2 : LAND[0] + rnd() * 60, z = t < .5 ? LAND[2] + rnd() * 72 : LAND[3] + .7 + rnd() * 1.2; if (roadD(x, z) > 1.5 && depth(x, z) < -2) shrubs[1].add(x, z, rnd() * 6, .8 + rnd() * .7); }
  const reedG = tree(73, q => { for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, d = rnd() * .22, h = .7 + rnd() * .6, x = Math.cos(a) * d, z = Math.sin(a) * d, lx = (rnd() - .5) * .3, lz = (rnd() - .5) * .3; q.rod([x, -.3, z], [x + lx, h, z + lz], .012, .006, { t: .6 + rnd() * .4, r: R.meadow, k: S.leaf, id: .9955 + rnd() * .003, ao: [.5, 1], sway: 1 }, 4); if (i < 4) q.rod([x + lx * .95, h * .97, z + lz * .95], [x + lx * 1.1, h * 1.18, z + lz * 1.1], .026, .022, { t: .7, r: R.rust, k: S.cloth, sway: 1.1 }, 7); } }), reeds = new Bando(scene, reedG, leafy, 70);
  const padG = tree(74, q => { q.at(new THREE.CircleGeometry(1, 22, .22, 5.9), [0, 0, 0], { t: .86, r: R.meadow, k: S.leaf, id: .62 }, [-Math.PI / 2, 0, 0]); q.at(new THREE.TorusGeometry(1, .045, 5, 26, 5.9), [0, .03, 0], { t: .66, r: R.green, k: S.leaf, id: .63 }, [-Math.PI / 2, 0, 0].map((v, i) => i === 2 ? .22 : v)); for (let i = 0; i < 7; i++) q.rod([0, .004, 0], [Math.cos(i * .8 + .5) * .9, .006, -Math.sin(i * .8 + .5) * .9], .010, .006, { t: .7, r: R.green, k: S.leaf, id: .64 }, 4); }), pads = new Bando(scene, padG, paintMat(env), 60);
  const lotusG = tree(75, q => { for (let j = 0; j < 3; j++) for (let i = 0; i < 8 - j; i++) q.at(sprig, [0, .04 + j * .02, 0], { t: 1.05 - j * .06, r: j ? R.wine : R.ivory, k: S.leaf, id: .66 + j * .01 }, [0, i * .8 + j * .4, .35 + j * .4], .20 - j * .04); }), lotus = new Bando(scene, lotusG, paintMat(env), 20);
  for (let i = 0; i < 900 && reeds.L.length < 60; i++) { const p = MARGEM[36 + Math.floor(rnd() * 58)]; if (!p) continue; const x = p[0] + (rnd() - .5) * 2, z = p[1] + (rnd() - .5) * 2, d = depth(x, z); if (d > .1 && d < 1.1 && Math.hypot(x - 24, z + 19) > 5 && vn(x * .3, z * .3) > .42) reeds.add(x, z, rnd() * 6, .8 + rnd() * .5, -.2); }
  for (let i = 0; i < 3000 && pads.L.length < 46; i++) { const x = 20 + rnd() * 34, z = -44 + rnd() * 44, d = depth(x, z); if (d < 1.2 || d > 8 || Math.hypot(x - 25, z + 18) < 6 || vn(x * .22 + 5, z * .22) < .5) continue; const s = .32 + rnd() * .5; if (pads.L.some(o => Math.hypot(o.x - x, o.z - z) < o.s + s + .06)) continue; pads.add(x, z, rnd() * 6, s, -.125); if (rnd() < .3) lotus.add(x + s * .3, z + s * .2, rnd() * 6, 1, -.12); }

  // ---------- the ground, in tiles so that only what is seen gets drawn ----------
  { const m = new THREE.ShaderMaterial({ lights: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, sun: { value: SUN }, scar: env.scar, time: env.time },
      vertexShader: `#include <common>
        #include <shadowmap_pars_vertex>
        attribute vec4 gr; varying vec3 vN, vW; varying vec4 vG; varying float vZ; void main(){ vec4 worldPosition = vec4(position, 1.); vec3 transformedNormal = normalize((viewMatrix * vec4(normal, 0.)).xyz); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
        #include <shadowmap_vertex>
        vN = normal; vW = position; vG = gr; vZ = -mv.z; }`,
      fragmentShader: `#include <common>
        #include <packing>
        #include <lights_pars_begin>
        #include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        ${OUT} uniform vec3 sun; uniform vec4 scar[6]; uniform float time; varying vec3 vN, vW; varying vec4 vG; varying float vZ;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
        void main(){ vec3 n = normalize(vN); vec2 p = vW.xz; float a = vn(p * 1.1), b = vn(p * 4.7 + 9.), c = vn(p * 21.); float sh = getShadowMask() * (1. - .30 * smoothstep(.52, .68, vn(p * .075 + vec2(time * .022, time * .012)) * .7 + vn(p * .19 + vec2(time * .03, 5.)) * .3)), k = smoothstep(0., .95, dot(n, sun)) * sh, L = .40 + .60 * k;
          float edge = vG.x + (b - .5) * .34 + (c - .5) * .16, dirt = smoothstep(.40, .52, edge); float grass = (.60 + .16 * a + .10 * b + .07 * c), earth = .80 + .10 * a + .09 * b + .05 * c; float peb = step(.965, hash(floor(p * 17.))) * (1. - smoothstep(.2, .5, length(fract(p * 17.) - .5))); earth += peb * .10; earth -= .10 * (1. - smoothstep(.42, .62, edge)); // grass throws a little shade on the edge of the earth
          float rut = smoothstep(.17, .05, abs(vG.w - .46 - .10 * (a - .5))) * smoothstep(.25, .6, b * .5 + a * .6); earth -= rut * .085; earth += .05 * smoothstep(.16, .0, vG.w) * a; vec2 sc = floor(p * 5.), so = fract(p * 5.) - .5; float slab = step(.90, hash(sc + 3.)) * (1. - smoothstep(.16, .21, length((so - .22 * (vec2(hash(sc + 1.), hash(sc + 2.)) - .5)) * vec2(1., 1.35)))); earth = mix(earth, .66 + .2 * hash(sc + 8.), slab * .75); float clover = smoothstep(.56, .70, vn(p * .42 + 40.)), dry = smoothstep(.62, .80, vn(p * .23 + 70.)); vec2 lc = floor(p * 11.), lo = fract(p * 11.) - .5; float bl = step(.45, hash(lc + 5.)) * (1. - smoothstep(.24, .34, length(lo))); grass = mix(grass, grass * .86 + bl * .075, clover); vec2 fc = floor(p * 6.), fo = fract(p * 6.) - .5 - .3 * (vec2(hash(fc + 11.), hash(fc + 12.)) - .5); float dot_ = step(.955, hash(fc + 13.)) * clover * (1. - smoothstep(.07, .11, length(fo))); float brush = vn(vec2(p.x * 2.2 + p.y * 1.4, p.y * 9. - p.x * 5.)); earth *= .95 + .09 * brush; grass *= .92 + .14 * brush;
          for (int i = 0; i < 6; i++) { vec4 s = scar[i]; if (s.w <= 0.) continue; vec2 d = p - s.xy; float r = length(d), an = atan(d.y, d.x), jag = vn(vec2(an * 3.2 + s.x * 9., s.y)) ; float cut = 1. - r / (s.z * (.5 + .7 * jag)); float ray = cut <= 0. ? 0. : 1. - smoothstep(.012 * cut, .034 * cut, abs(fract(an * 1.4324 + jag * .5) - .5) * r / 1.4324); earth -= (ray * .50 + (1. - smoothstep(0., s.z * .55, r)) * .20) * s.w; }
          float soil = smoothstep(.35, .6, vG.y); vec3 cg = paint(pow(L * grass, .92), 18., .2 + .5 * k), ce = paint(pow(L * earth, .92), 19., .2 + .5 * k), cs = paint(pow(L * (.52 + .20 * b + .10 * c), .92), 19., .2 + .4 * k); cg = mix(cg, paint(pow(L * grass, .92), 4., .2 + .5 * k), clover * .42); cg = mix(cg, paint(pow(L * grass * 1.02, .92), 20., .2 + .5 * k), dry * .20); cg = mix(cg, paint(L * 1.02, 6., .5), dot_); float sand = smoothstep(.35, .75, vG.z + (b - .5) * .4 + (c - .5) * .15); cg = mix(cg, paint(pow(L * (.84 + .10 * b + .06 * c + peb * .1), .92), 15., .2 + .5 * k), sand); vec3 col = mix(cg, ce, dirt); col = mix(col, cs, soil); emitC(col, 0., .5, vec3(0., 0., 1.), vZ, .50 + .02 * step(.5, soil)); }` });
    const TX = 22, N = 62, H = TX / N; for (let bx = 0; bx < 5; bx++) for (let bz = 0; bz < 5; bz++) { const X0 = -47 + bx * TX, Z0 = -50 + bz * TX; if (depth(X0 + TX / 2, Z0 + TX / 2) > 18) continue; const g = new THREE.PlaneGeometry(TX, TX, N, N); g.rotateX(-Math.PI / 2); g.translate(X0 + TX / 2, 0, Z0 + TX / 2); const P = g.attributes.position, Q = g.attributes.normal, A = new Float32Array(P.count * 4); for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), f = ss(.12, -.12, inField(x, z) + (vn(x * 2.1, z * 2.1) - .5) * .5), b = f > .5 ? 0 : bare(x, z), h = high(x, z), n = new V3(high(x - .2, z) - high(x + .2, z), .4, high(x, z - .2) - high(x, z + .2)).normalize(); A.set([b, f, ss(-1.9, -.7, depth(x, z) + (vn(x * .8, z * .8) - .5) * .9), roadC(x, z)], i * 4); P.setY(i, h - .010 * b - .012 * f + (h === 0 && b < .1 && f < .1 ? .012 * vn(x * 2, z * 2) : 0)); Q.setXYZ(i, n.x, n.y, n.z); } g.setAttribute('gr', new THREE.BufferAttribute(A, 4)); g.computeBoundingSphere(); const o = new THREE.Mesh(g, m); o.receiveShadow = true; scene.add(o); } }

  // ---------- the lagoon ----------
  { const g = new THREE.PlaneGeometry(64, 82, 128, 164); g.rotateX(-Math.PI / 2); g.translate(48, -.14, -11); const P = g.attributes.position, D = new Float32Array(P.count); for (let i = 0; i < P.count; i++) D[i] = depth(P.getX(i), P.getZ(i)); g.setAttribute('deep', new THREE.BufferAttribute(D, 1)); const ix = g.index.array, keep = []; for (let i = 0; i < ix.length; i += 3) if (Math.max(D[ix[i]], D[ix[i + 1]], D[ix[i + 2]]) > -.8) keep.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(keep);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ lights: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, sun: { value: SUN }, time: env.time },
      vertexShader: `#include <common>
        #include <shadowmap_pars_vertex>
        attribute float deep; varying float vD, vZ; varying vec3 vW; void main(){ vec4 worldPosition = vec4(position, 1.); vec3 transformedNormal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
        #include <shadowmap_vertex>
        vD = deep; vW = position; vZ = -mv.z; }`,
      fragmentShader: `#include <common>
        #include <packing>
        #include <lights_pars_begin>
        #include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        ${OUT} uniform float time; uniform vec3 sun; varying float vD, vZ; varying vec3 vW;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
        void main(){ vec2 p = vW.xz; float sh = getShadowMask(), n1 = vn(p * .9 + vec2(time * .10, time * .05)), n2 = vn(p * vec2(1.4, 3.4) + vec2(-time * .16, time * .22)), d = vD + (n1 - .5) * .5;
          float t = mix(.66, .40, smoothstep(.2, 6., d)); t += .035 * step(.55, n1); float rip = abs(n2 - .5), line = (1. - smoothstep(.016, .034, rip)) * smoothstep(.46, .70, vn(p * .55 + vec2(time * .05, 3.))); t += line * .24; // the wind writes short lines on it
          float wave = fract(d * .85 - time * .10 + n2 * .22), foam = (1. - smoothstep(.10, .16, abs(vD - .10 - .10 * sin(time * .8 + n1 * 9.)))) + (1. - smoothstep(.03, .07, wave)) * (1. - smoothstep(.6, 1.7, vD)) * .8; t += foam * .34; t *= mix(.80, 1., sh); vec3 c = paint(clamp(t, 0., .97), 7., .45); c = mix(c, paint(.80, 4., .4), .16 * (1. - smoothstep(0., 2.4, vD))); emitC(c, 0., .5, vec3(0., 0., 1.), vZ, .48); }` })); m.receiveShadow = true; scene.add(m); }

  // ---------- grass and flowers ----------
  const tuft = (() => { const P = [], I = []; for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, d = .01 + rnd() * .075, h = .55 + rnd() * .55, y = rnd() * 6.28, o = P.length / 4; for (const [s, t] of [[-1, 0], [1, 0], [-.7, .55], [.7, .55], [0, 1]]) P.push(Math.sin(a) * d + Math.cos(y) * s * .0105, t * h, Math.cos(a) * d - Math.sin(y) * s * .0105, y); I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4); } return [P, I]; })();
  const cells = new Map(), CELL = 7.5; let guard = 0, total = 0; while (total < 76000 && guard++ < 240000) { const x = -36 + rnd() * 78, z = -38 + rnd() * 88; if (inField(x, z, .3) < 0 || depth(x, z) > -.75) continue; const b = bare(x, z), out = x < LAND[0] - 2 || z > LAND[3] + 2 || x > LAND[1] + 2; if (b > .34 && rnd() > .015 || inBox(x, z, boxes.casa, -.1) || inBox(x, z, boxes.caixa, -.1) || out && rnd() < .4 || Math.abs(z - wallZ(x)) < .3 || roadD(x, z) < 0 && rnd() > .1) continue; const edge = b > .10 ? 1.25 : 1, key = Math.floor(x / CELL) + ',' + Math.floor(z / CELL); if (!cells.has(key)) cells.set(key, { at: [], tone: [] }); const c = cells.get(key); c.at.push(x, z, (.10 + .08 * vn(x * .9, z * .9) + rnd() * .05) * edge, rnd()); c.tone.push(rnd() < .03 ? (rnd() < .5 ? 2 : 1) : 0, (.8 + rnd() * .4) * (z < WALL ? 0 : 1) + (z < WALL ? .9 : 0)); total++; }
  const beds = [...cells].map(([key, c]) => { const [i, j] = key.split(',').map(Number), gg = new THREE.InstancedBufferGeometry(); gg.setAttribute('corner', new THREE.Float32BufferAttribute(tuft[0], 4)); gg.setIndex(tuft[1]); gg.setAttribute('iAt', new THREE.InstancedBufferAttribute(new Float32Array(c.at), 4)); gg.setAttribute('iT', new THREE.InstancedBufferAttribute(new Float32Array(c.tone), 2)); gg.instanceCount = c.at.length / 4; gg.boundingSphere = new THREE.Sphere(new V3((i + .5) * CELL, .1, (j + .5) * CELL), CELL * .75); gg.tall = Float32Array.from({ length: c.at.length / 4 }, (_, i) => c.at[i * 4 + 2]); return gg; });
  const lawn = new THREE.ShaderMaterial({ lights: true, side, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, sun: { value: SUN }, time: env.time, feet: env.feet, gale: env.gale },
    vertexShader: `#include <common>
      #include <shadowmap_pars_vertex>
      attribute vec4 corner, iAt; attribute vec2 iT; uniform float time; uniform vec4 feet[5], gale; float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); } varying float vT, vZ, vR, vC; varying vec2 vI; varying vec3 vN;
      void main(){ vC = (1. - .30 * smoothstep(.52, .68, vn(iAt.xy * .075 + vec2(time * .022, time * .012)) * .7 + vn(iAt.xy * .19 + vec2(time * .03, 5.)) * .3)); float t = corner.y, a = iAt.w * 12.57, c = cos(a), s = sin(a); vec3 q = corner.xyz; q.xz = mat2(c, s, -s, c) * q.xz; vec3 w = vec3(iAt.x + q.x, q.y * iAt.z, iAt.y + q.z); float g = sin(time * 1.5 + iAt.x * .8 + iAt.y * .55) + .6 * sin(time * 3.4 + iAt.x * 2.3 - iAt.y); vec2 b = (vec2(sin(corner.w + a), cos(corner.w + a)) * .40 + vec2(.9, .4) * (.22 + .22 * g)) * t * t * iAt.z;
        for (int i = 0; i < 5; i++) { vec2 d = w.xz - feet[i].xy; float l = length(d) + 1e-4, k = feet[i].w * exp(-l * l / feet[i].z); b += d / l * k * .13 * t; w.y -= k * .4 * t * iAt.z; } { vec2 d = w.xz - gale.xy; float l = length(d) + 1e-4, k = exp(-pow((l - gale.z) / .35, 2.)) * gale.w; b += d / l * k * .16 * t; } // the blast of the leap runs through the grass
        w.xz += b; w.y -= dot(b, b) * 2.; vec4 worldPosition = vec4(w, 1.); vec3 transformedNormal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
        #include <shadowmap_vertex>
        vT = t; vZ = -mv.z; vR = fract(iAt.w * 7.1 + corner.w); vI = iT; vN = normalize(vec3(b.x * 6. + sin(corner.w + a) * .5, 1., b.y * 6. + cos(corner.w + a) * .5)); }`,
    fragmentShader: `#include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT} uniform vec3 sun; varying float vT, vZ, vR, vC; varying vec2 vI; varying vec3 vN;
      void main(){ float sh = getShadowMask() * vC, k = smoothstep(0., 1., dot(normalize(vN), sun)) * sh; float alb = mix(.58, .95, vT) * (.80 + .35 * vR) * vI.y, L = .40 + .60 * k, r = 18.; if (vI.x > .5 && vT > .62) { r = vI.x > 1.5 ? 6. : 20.; alb = 1.05; } emit(pow(clamp(L * alb, 0., 1.), .92), 0., r, .2 + .5 * k, .5, vec3(0., 0., 1.), vZ, 254. / 255.); }` }); for (const gg of beds) { const m = new THREE.Mesh(gg, lawn); m.receiveShadow = true; scene.add(m); }

  // ---------- fences that come with the buildings ----------
  const rails = {}, walls = []; for (const n in FENCES) { const q = new Kit(81), W = []; for (const [a, b, c, d] of FENCES[n]) { fence(q, W, [a, b], [c, d]); const l = Math.hypot(c - a, d - b); for (let u = .7; u < l - .5; u += 1.45) if (q.rnd() < .34) for (let i = 0, fl = [R.wine, R.ivory, R.blue, R.yellow][Math.floor(q.rnd() * 4)]; i < 20; i++) { const w = u + (q.rnd() - .5) * 1.15, y = .12 + q.rnd() * .82, s = i < 5; q.at(sprig, [a + (c - a) * w / l + (q.rnd() - .5) * .16, y, b + (d - b) * w / l + (q.rnd() - .5) * .16], { t: s ? 1.02 : .62 + q.rnd() * .36, r: s ? fl : q.rnd() < .6 ? R.green : R.meadow, k: s ? S.plain : S.leaf, id: .9955 + q.rnd() * .003, sway: .8 }, [q.rnd() - .5, q.rnd() * 6.3, .4], s ? .055 : .10 + q.rnd() * .05); } } const m = q.mesh(mat); m.visible = false; scene.add(m); rails[n] = { m, W }; }
  const F = { boxes, solid, walls, pomar, afloat: [...reeds.L.map(o => ({ x: o.x, z: o.z, r: .45 })), ...pads.L.map(o => ({ x: o.x, z: o.z, r: o.s }))], cut: {}, lush(v) { for (const gg of beds) gg.instanceCount = Math.ceil(gg.attributes.iAt.count * v); },
    /** Puts the fences and the orchard up, or takes them away. */
    raise(n, on) { if (rails[n]) { rails[n].m.visible = on; up[n] = on; walls.length = 0; for (const q in rails) if (up[q]) walls.push(...rails[q].W); } if (n === 'pomar') for (const o of pomar) { if (o.off === !on) continue; o.off = !on; if (on) solid.push(o.solid); else solid.splice(solid.indexOf(o.solid), 1); } },
    /** Where something was built, or trodden down, no grass grows: name → [x0, x1, z0, z1]. */
    mow() { const B = Object.values(F.cut).filter(Boolean); for (const gg of beds) { const a = gg.attributes.iAt; let ch = false; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getY(i), t = B.some(b => inBox(x, z, b)) ? 0 : gg.tall[i]; if (a.getZ(i) !== t) { a.setZ(i, t); ch = true; } } if (ch) a.needsUpdate = true; } },
    /** Which trees and bushes are near enough to be drawn. */
    see(x, z, r) { for (const n in flock) flock[n].draw(x, z, r + 3); for (const b of shrubs) b.draw(x, z, r + 1); reeds.draw(x, z, r); pads.draw(x, z, r); lotus.draw(x, z, r); },
    /** Keeps a step on the farm: outside the houses, on this side of the fences, out of the water. */
    ground(x, z, r = .3) {
      x = clamp(x, LAND[0], LAND[1]); z = clamp(z, LAND[2], LAND[3]);
      for (const b of Object.values(boxes)) if (b && x > b[0] - r && x < b[1] + r && z > b[2] - r && z < b[3] + r) { const d = [x - b[0] + r, b[1] + r - x, z - b[2] + r, b[3] + r - z], i = d.indexOf(Math.min(...d)); if (i === 0) x = b[0] - r; else if (i === 1) x = b[1] + r; else if (i === 2) z = b[2] - r; else z = b[3] + r; }
      for (const [a, b, q] of solid) { if (Math.abs(a - x) > 2 || Math.abs(b - z) > 2) continue; const l = Math.hypot(x - a, z - b); if (l < q + r) { x = a + (x - a) / (l || 1) * (q + r); z = b + (z - b) / (l || 1) * (q + r); } }
      for (const [ax, az, bx, bz] of walls) { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1), px = ax + dx * t, pz = az + dz * t, l = Math.hypot(x - px, z - pz), w = r * .8 + .06; if (l < w) { x = px + (x - px) / (l || 1) * w; z = pz + (z - pz) / (l || 1) * w; } }
      if (depth(x, z) > -.45) { const p = pierAt(x, z); if (p.u > -.6 && Math.abs(p.v) < p.w / 2 + .5) { const v = clamp(p.v, -p.w / 2 + .3, p.w / 2 - .3), u = Math.min(p.u, p.l - .3); x = PIER[0] + p.dx * u - p.dz * v; z = PIER[1] + p.dz * u + p.dx * v; } else for (let i = 0; i < 4; i++) { const d = depth(x, z) + .45; if (d <= 0) break; const gx = depth(x + .3, z) - depth(x - .3, z), gz = depth(x, z + .3) - depth(x, z - .3), l = Math.hypot(gx, gz) || 1; x -= gx / l * d; z -= gz / l * d; } }
      return { x, z }; } };
  return F;
}
