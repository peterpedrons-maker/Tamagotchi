// What she works on: patches of earth that change under the hoe, plants that grow, and the box the harvest goes into.
import * as THREE from 'three';
import { OUT, PAINT } from '../engine/ink.js';
import { Kit, R, S, SUN, paintMat } from './props.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), TAU = Math.PI * 2;

// ---------- plants ----------
const leaf = (() => { const g = new THREE.SphereGeometry(1, 7, 4, 0, Math.PI, .2, 1.5); g.rotateY(-Math.PI / 2); return g; })(); // a cupped leaf
const green = (k, t = .8) => ({ t: t + k.rnd() * .28, r: k.rnd() < .92 ? R.meadow : R.green, k: S.leaf, id: .9955 + k.rnd() * .003, ao: [.7, 1], sway: .25 });
/** A frond: a stem with little leaves on both sides. */
function frond(k, a, tilt, l, from = [0, 0, 0]) { const c = Math.cos(a), s = Math.sin(a), P = u => { const r = l * u * Math.sin(tilt * (.6 + .7 * u)), y = l * u * Math.cos(tilt * (.5 + .6 * u)); return [from[0] + c * r, from[1] + y, from[2] + s * r]; }; for (let i = 0; i < 3; i++) k.rod(P(i / 3), P((i + 1) / 3), .0065 - i * .0015, .005 - i * .0015, { ...green(k, .7), ao: [.8, 1] }, 5); for (let i = 1; i < 7; i++) { const u = .28 + i * .105, p = P(Math.min(1, u)); for (const q of [-1, 1]) k.at(leaf, p, green(k), [-.35, -a + q * 1.05, q * .3], [.026 * (1.25 - u * .6), .065 * (1.3 - u * .6), .02]); } k.at(leaf, P(1), green(k), [-.2, -a, 0], [.026, .06, .02]); }
/** A palmate leaf on its own stem, as cassava has them. */
function palm5(k, a, y, l, out) { const c = Math.cos(a), s = Math.sin(a), e = [c * l * out, y + l * .35, s * l * out], g = green(k, .78); k.rod([0, y - l * .25, 0], e, .0045, .0035, { t: .7, r: R.wine, k: S.plain, id: g.id }, 5); for (let i = -2; i <= 2; i++) k.at(leaf, [e[0] + Math.cos(a + i * .62) * l * .10, e[1], e[2] + Math.sin(a + i * .62) * l * .10], { ...g, t: g.t * (1 - Math.abs(i) * .05) }, [0, -(a + i * .62), -1.25 - .12 * Math.abs(i)], [l * .13, l * (.62 - Math.abs(i) * .09), l * .16]); }
const cassava = (k, n = 4, l = .24) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + .4, c = Math.cos(a), s = Math.sin(a), w = l * (.85 + k.rnd() * .3); k.lathe([[0, 0], [.013, -.01], [.026, -w * .3], [.030, -w * .55], [.021, -w * .85], [.006, -w], [0, -w]], [c * .012, 0, s * .012], { t: .74 + k.rnd() * .14, r: R.brown, k: S.wood }, 9, [s * .62, 0, -c * -.62]); } };
const carrotTop = (k, n = 7, l = .30, y = 0) => { for (let i = 0; i < n; i++) frond(k, i * 2.4 + k.rnd() * .4, .30 + .45 * (i / n), l * (.8 + k.rnd() * .35), [0, y, 0]); };
const carrotRoot = k => { const id = k.id(), P = { t: .98, r: R.orange, k: S.plain, id, ao: [.75, 1] }; k.lathe([[0, -.255], [.006, -.245], [.020, -.18], [.036, -.09], [.047, -.03], [.046, -.008], [.028, .008], [0, .012]], [0, 0, 0], P, 12); for (let i = 0; i < 6; i++) { const y = -.03 - i * .032, r = .047 * (1 - Math.max(0, i - .3) / 7.2), a = i * 2.2; k.box(.026, .004, .004, [Math.cos(a) * r * .97, y, Math.sin(a) * r * .97], { t: .62, r: R.orange, k: S.plain, id }, [0, -a + Math.PI / 2, 0]); } };
const beetTop = (k, n, l, y = 0) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + k.rnd() * .3, c = Math.cos(a), s = Math.sin(a), t = .22 + .5 * (i / n), h = l * (.75 + k.rnd() * .3), r = h * Math.sin(t) * .55, u = h * Math.cos(t) * .55; k.rod([c * .012, y, s * .012], [c * r, y + u, s * r], .0085, .006, { t: .95, r: R.wine, k: S.leaf, id: .994, ao: [.8, 1], sway: .2 }, 6); k.at(leaf, [c * r, y + u - .01, s * r], { ...green(k, .72), r: R.meadow }, [0, -a, -t * 1.45], [l * .08, h * .56, l * .21]); } };
const beetRoot = k => k.lathe([[0, -.225], [.004, -.215], [.010, -.175], [.040, -.150], [.068, -.110], [.074, -.070], [.062, -.028], [.030, -.004], [0, 0]], [0, 0, 0], { t: 1.02, r: R.wine, k: S.plain, ao: [.7, 1] }, 16);

export function createPlots(env, scene, spots) {
  const mat = paintMat(env), make = (seed, f) => { const k = new Kit(seed); f(k); return k.geometry(); };
  const GEO = {
    cenoura: [make(3, k => { frond(k, .4, .5, .085); frond(k, 3.4, .5, .08); }), make(5, k => carrotTop(k, 5, .17)), make(7, k => { carrotTop(k, 9, .34, .02); k.lathe([[.044, -.02], [.046, .005], [.028, .022], [0, .026]], [0, 0, 0], { t: .98, r: R.orange, k: S.plain, ao: [.7, 1] }, 12); })],
    beterraba: [make(4, k => beetTop(k, 3, .10)), make(6, k => beetTop(k, 5, .20)), make(8, k => { beetTop(k, 9, .36, .02); k.lathe([[.070, -.03], [.066, .0], [.046, .022], [0, .032]], [0, 0, 0], { t: 1.02, r: R.wine, k: S.plain, ao: [.7, 1] }, 14); })] };
  const stalk = (k, h, n, l) => { k.rod([0, 0, 0], [.012, h * .55, .008], .013, .011, { t: .80, r: R.rust, k: S.wood, ao: [.6, 1] }, 7); k.rod([.012, h * .55, .008], [-.006, h, 0], .011, .007, { t: .84, r: R.rust, k: S.wood }, 7); for (let i = 0; i < n; i++) palm5(k, i * 2.4, h * (.42 + .58 * (i + 1) / n), l * (1.15 - .35 * i / n), i > n - 3 ? .5 : 1.05); };
  GEO.mandioca = [make(41, k => stalk(k, .07, 2, .055)), make(42, k => stalk(k, .26, 5, .12)), make(43, k => { stalk(k, .56, 9, .19); for (let i = 0; i < 4; i++) { const a = i * 1.7; k.rod([Math.cos(a) * .02, .015, Math.sin(a) * .02], [Math.cos(a) * .13, -.01, Math.sin(a) * .13], .026, .016, { t: .62, r: R.brown, k: S.wood }, 7); } })];
  const weeds = [1, 2, 3].map(i => make(20 + i, k => { for (let j = 0; j < 17; j++) { const x = (k.rnd() - .5) * .80, z = (k.rnd() - .5) * .80, n = 4 + Math.floor(k.rnd() * 3); for (let q = 0; q < n; q++) { const a = k.rnd() * TAU, t = .25 + k.rnd() * .5, h = .06 + k.rnd() * .08; k.at(leaf, [x + Math.cos(a) * .012, 0, z + Math.sin(a) * .012], { t: .70 + k.rnd() * .3, r: k.rnd() < .8 ? R.meadow : R.gold, k: S.leaf, id: .9955 + k.rnd() * .003, ao: [.6, 1], sway: .3 }, [0, -a, -t], [.006, h, .013]); } } }));
  const n = 30, sz = 1.06, plane = new THREE.PlaneGeometry(sz, sz, n, n); plane.rotateX(-Math.PI / 2);
  const soil = () => new THREE.ShaderMaterial({ lights: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, sun: { value: SUN }, dir: { value: new THREE.Vector2(1, 0) }, till: { value: 0 }, wet: { value: 0 }, seam: { value: 0 }, seed: { value: Math.random() * 40 } },
    vertexShader: `#include <common>
      #include <shadowmap_pars_vertex>
      uniform vec2 dir; uniform float till, seam, seed; varying vec3 vN, vW; varying vec2 vP; varying float vZ, vT, vH;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      float dug(vec2 p){ return smoothstep(.0, .14, dot(p, dir) + .5 - (1. - till) * 1.14 + (vn(p * 7. + seed) - .5) * .10); }
      float high(vec2 p){ float t = dug(p), e = smoothstep(.50, .36, max(abs(p.x), abs(p.y)) + (vn(p * 6. + seed) - .5) * .05), u = dot(p, dir), ridge = .5 + .5 * cos((u + .02) * 6.2832 / .30); float lump = vn(p * 13. + seed) * .6 + vn(p * 27. + seed) * .4; float hole = seam * .035 * exp(-dot(p, p) / .010); return .004 + e * t * (.018 + .040 * ridge + .034 * lump - hole); }
      void main(){ vec2 p = position.xz; float h = high(p), e = .012; vec3 nn = normalize(vec3(high(p - vec2(e, 0.)) - high(p + vec2(e, 0.)), 2. * e, high(p - vec2(0., e)) - high(p + vec2(0., e)))); vec4 worldPosition = modelMatrix * vec4(p.x, h, p.y, 1.); vec3 transformedNormal = normalize((viewMatrix * vec4(nn, 0.)).xyz); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
      #include <shadowmap_vertex>
      vN = nn; vW = worldPosition.xyz; vP = p; vT = dug(p); vH = h; vZ = -mv.z; }`,
    fragmentShader: `#include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT} uniform vec3 sun; uniform float wet, seed; varying vec3 vN, vW; varying vec2 vP; varying float vZ, vT, vH;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      void main(){ float m = max(abs(vP.x), abs(vP.y)) + (vn(vP * 6. + seed) - .5) * .07 + (vn(vP * 23. + seed) - .5) * .03; if (m > .47) discard; float sh = getShadowMask(), k = smoothstep(0., .95, dot(normalize(vN), sun)) * sh, L = .36 + .64 * k, a = vn(vP * 5. + seed), b = vn(vP * 19. + seed), t = smoothstep(.35, .55, vT);
        float dry = .66 + .10 * a + .08 * b, crack = abs(vn(vP * 9. + seed * 2.) - .5); dry -= .16 * (1. - smoothstep(.0, .035, crack)); float w = smoothstep(.25, .75, wet * 1.5 - .5 * vn(vP * 8. + seed * 3.)); float dug = (.50 + .16 * b + 1.6 * vH) * mix(1., .56, w); float alb = mix(dry, dug, t), rim = smoothstep(.43, .47, m); alb *= 1. - .22 * rim; float gl = w * t * step(.90, vn(vP * 31. + seed)) * k * .25;
        vec3 c = paint(pow(clamp(L * alb + gl, 0., 1.), .92), 19., .2 + .45 * k); emitC(c, 0., .5, vec3(0., 0., 1.), vZ, .50 + .02 * t); }` });
  const P = spots.map(([x, z], i) => { let kind = 'cenoura';
    const g = new THREE.Group(); g.position.set(x, 0, z); const m = soil(), ground = new THREE.Mesh(plane, m); ground.receiveShadow = true; ground.frustumCulled = false; const weed = new THREE.Mesh(weeds[i % 3], mat); weed.rotation.y = i * 1.57; const plant = new THREE.Mesh(GEO[kind][0], mat); plant.position.y = .035; for (const o of [weed, plant]) { o.castShadow = o.receiveShadow = true; } g.add(ground, weed, plant); scene.add(g);
    const p = { x, z, get kind() { return kind; }, set kind(v) { kind = v; }, need: 2, age: 0, hp: 2, open: true, i, g, plant, weed, u: m.uniforms, till: 0, want: 0, seeded: false, wet: 0, stage: -1, t: 0, pop: 0, tug: 0, lean: new THREE.Vector2(), popV: 0,
      set(s) { p.stage = s; plant.visible = s >= 0; if (s >= 0) plant.geometry = GEO[kind][s]; p.pop = .15; p.popV = 0; },
      get ripe() { return p.stage === 2; }, get tilled() { return p.want >= .99; },
      clear(keep = 0) { p.want = p.till = keep; p.seeded = false; p.wet = 0; p.t = 0; p.age = 0; p.hp = 2; p.set(-1); },
      /** A night goes by. */
      dawn() { p.hp = 2; if (p.seeded && p.wet > .3) p.age++; p.wet = 0; p.look(); if (!p.seeded && p.tilled && Math.random() < .25) p.clear(0); }, look() { const s = !p.seeded ? -1 : p.age >= p.need ? 2 : p.age >= p.need / 2 ? 1 : p.age > 0 ? 0 : -1; if (s !== p.stage) p.set(s); },
      needs() { return p.ripe ? 'colher' : !p.tilled ? 'arar' : !p.seeded ? 'plantar' : p.wet < .3 ? 'regar' : null; },
      update(dt) { p.till += (p.want - p.till) * (1 - Math.exp(-dt * 14)); m.uniforms.till.value = p.till; m.uniforms.wet.value += (p.wet - m.uniforms.wet.value) * (1 - Math.exp(-dt * 5)); m.uniforms.seam.value += ((p.seeded && p.stage < 1 ? 1 : 0) * .4 - m.uniforms.seam.value) * (1 - Math.exp(-dt * 8)); const w = clamp(1 - p.till * 1.25, 0, 1); weed.visible = w > .02; weed.scale.set(1, w, 1);
        if (p.seeded && p.wet > .3 && p.stage < 0) { p.t += dt; if (p.t > .9) { p.set(0); p.onGrow?.(p, 0); } }
        if (p.stage >= 0) { p.popV += ((1 - p.pop) * 150 - p.popV * 13) * dt; p.pop += p.popV * dt; const s = p.pop, k = 1 + p.tug * .20; plant.scale.set(s / Math.sqrt(k), s * k * (1 + .10 * (s - 1)), s / Math.sqrt(k)); plant.rotation.set(p.lean.y, 0, -p.lean.x); plant.position.y = .035 + p.tug * .035; } } };
    p.set(-1); return p; });
  return P;
}

const egg = (() => { const g = new THREE.SphereGeometry(.036, 14, 10), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i); P.setY(i, y * 1.28); P.setX(i, P.getX(i) * (y > 0 ? 1 - y * 3.2 : 1)); P.setZ(i, P.getZ(i) * (y > 0 ? 1 - y * 3.2 : 1)); } g.computeVertexNormals(); return g; })();
/** What comes out of the ground, as a thing one can hold. The hand holds it at the origin. */
export function createHarvest(env, scene) {
  const mat = paintMat(env, { cls: 1 }), G = { cenoura: (() => { const k = new Kit(9); k.o.set(0, -.15, 0); carrotRoot(k); k.o.set(0, -.14, 0); carrotTop(k, 8, .30); return k.geometry(); })(), mandioca: (() => { const k = new Kit(14); k.o.set(0, -.10, 0); cassava(k, 5, .27); k.rod([0, -.02, 0], [0, .42, 0], .013, .009, { t: .8, r: R.rust, k: S.wood }, 7); for (let i = 0; i < 6; i++) palm5(k, i * 2.4, .22 + i * .045, .15, .8); return k.geometry(); })(), ovo: (() => { const k = new Kit(15); k.at(egg, [0, 0, 0], { t: 1.12, r: R.ivory, k: S.plain, ao: [.8, 1] }); return k.geometry(); })(), beterraba: (() => { const k = new Kit(12); k.o.set(0, -.13, 0); beetRoot(k); beetTop(k, 7, .32); return k.geometry(); })() };
  const packed = { cenoura: (() => { const k = new Kit(9); k.o.set(0, .08, 0); carrotRoot(k); k.o.set(0, .09, 0); carrotTop(k, 6, .17); return k.geometry(); })(), mandioca: (() => { const k = new Kit(14); k.o.set(0, .10, 0); cassava(k, 4, .24); return k.geometry(); })(), ovo: (() => { const k = new Kit(15); for (let i = 0; i < 3; i++) k.at(egg, [0, .07 - i * .075, (i % 2) * .03], { t: 1.05 + k.rnd() * .08, r: i % 2 ? R.camel : R.ivory, k: S.plain, ao: [.8, 1] }, [k.rnd(), 0, 1.4]); return k.geometry(); })(), leite: (() => { const k = new Kit(16); k.lathe([[0, -.12], [.048, -.12], [.052, -.10], [.052, .02], [.026, .07], [.026, .10], [.034, .105], [.034, .125], [0, .13]], [0, 0, 0], { t: 1.08, r: R.ivory, k: S.plain }, 14); k.lathe([[.030, .10], [.036, .105], [.036, .13], [0, .135]], [0, 0, 0], { t: .8, r: R.blue, k: S.plain }, 12); return k.geometry(); })(), beterraba: (() => { const k = new Kit(12); k.o.set(0, .06, 0); beetRoot(k); beetTop(k, 5, .20); return k.geometry(); })() }; // with the leaves cut short
  const L = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(G.cenoura, mat); m.castShadow = true; m.visible = false; scene.add(m); return { m, on: false, held: false, v: new V3(), w: new V3(), t: 0, to: null }; });
  return { G, packed, flying: () => L.some(o => o.on && !o.held), take(kind) { const o = L.find(q => !q.on) || L[0]; o.on = o.held = true; o.kind = kind; o.m.geometry = G[kind]; o.m.visible = true; o.m.scale.setScalar(1); return o; },
    /** Throws it so that it lands at `to` after `t` seconds. */
    toss(o, to, t, land) { o.held = false; o.t = t; o.land = land; o.v.subVectors(to, o.m.position).divideScalar(t); o.v.y += 4.9 * t; o.w.set(Math.random() - .5, 0, Math.random() - .5).normalize().multiplyScalar(TAU / t * (Math.random() < .5 ? 1 : 1)); },
    update(dt) { for (const o of L) if (o.on && !o.held) { o.t -= dt; o.v.y -= 9.8 * dt; o.m.position.addScaledVector(o.v, dt); const a = o.w.length() * dt; if (a) o.m.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(o.w.clone().normalize(), a)); if (o.t <= 0) { o.on = false; o.m.visible = false; o.land?.(o); } } }, drop() { for (const o of L) { o.on = false; o.m.visible = false; } } };
}

export const BOX = { w: .56, h: .34, d: .40 };
/** An egg for the nests. */
export const eggGeometry = () => { const k = new Kit(19); k.at(egg, [0, .045, 0], { t: 1.12, r: R.ivory, k: S.plain, ao: [.75, 1] }, [.2, 0, 1.2]); return k.geometry(); };
export function createBox(env, scene, harvest) {
  const k = new Kit(17), old = { t: .84, r: R.brown, k: S.wood, ao: [.7, 1] }, { w, h, d } = BOX, g = new THREE.Group(), mat = paintMat(env, { cls: 1 }); k.box(w - .02, .02, d - .02, [0, .02, 0], { ...old, t: .5 });
  for (const y of [.065, .17, .275]) { for (const s of [-1, 1]) { k.box(w, .085, .018, [0, y, s * d / 2], { ...old, t: .78 + k.rnd() * .16 }); k.box(.018, .085, d - .02, [s * w / 2, y, 0], { ...old, t: .78 + k.rnd() * .16 }); } } for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(.03, h - .02, .03, [a * (w / 2 - .024), h / 2 - .01, b * (d / 2 - .024)], { ...old, t: .62 });
  for (let i = 0; i < 46; i++) k.box(.10 + k.rnd() * .1, .006, .008, [(k.rnd() - .5) * (w - .18), .125 + k.rnd() * .02, (k.rnd() - .5) * (d - .10)], { t: .8 + k.rnd() * .3, r: R.gold, k: S.plain }, [0, k.rnd() * 3, (k.rnd() - .5) * .2]); k.box(w - .04, .10, d - .04, [0, .075, 0], { t: .72, r: R.gold, k: S.plain }); // a bed of straw
  const m = k.mesh(mat); g.add(m); scene.add(g); const items = Array.from({ length: 12 }, (_, i) => { const q = new THREE.Mesh(harvest.G.cenoura, mat); q.castShadow = q.receiveShadow = true; q.visible = false; const c = i % 4, r = Math.floor(i / 4); const f = (i * 5 + r) % 2 ? 1 : -1; q.position.set(0, .195 + r * .070, (c - 1.5) * .080 + (r % 2 - .5) * .03); q.rotation.set((i % 3 - 1) * .15, (i * 7 % 5 - 2) * .07, f * (Math.PI / 2 - .12), 'YXZ'); g.add(q); return { q, t: 1 }; });
  const B = { g, n: 0, held: false, shake: 0, add(kind) { const o = items[Math.min(B.n, items.length - 1)]; o.q.geometry = harvest.packed[kind]; o.q.visible = true; o.t = 0; B.n = Math.min(12, B.n + 1); B.shake = 1; }, empty() { B.n = 0; for (const o of items) o.q.visible = false; }, slot(out) { return out.copy(items[Math.min(B.n, 11)].q.position).applyMatrix4(g.matrixWorld); },
    update(dt) { B.shake *= Math.exp(-dt * 9); m.scale.set(1 + B.shake * .05, 1 - B.shake * .08, 1 + B.shake * .05); for (const o of items) if (o.t < 1) { o.t = Math.min(1, o.t + dt * 5); o.q.scale.setScalar(.95 * (1 + .25 * Math.sin(o.t * Math.PI))); } } };
  return B;
}
