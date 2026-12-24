// The paint box of the farm: one material for everything solid, and a little kit that piles up shapes into one mesh.
import * as THREE from 'three';
import { OUT, PAINT } from '../engine/ink.js';
const V3 = THREE.Vector3;
// palettes (engine/ink.js) and kinds of surface (patterns in the shader below)
export const R = { night: 0, lamp: 1, orange: 2, wine: 3, green: 4, gold: 5, ivory: 6, blue: 7, brown: 11, silver: 13, slate: 14, camel: 15, coal: 16, rust: 17, meadow: 18, earth: 19, yellow: 20 };
export const S = { plain: 0, wood: 1, plaster: 2, tile: 3, straw: 4, leaf: 5, stone: 6, cloth: 7, patch: 8, metal: 9, glow: 10, spots: 11, down: 12 };

export const SUN = new V3(-.38, .74, .56).normalize();
const shared = { sun: { value: SUN } };
/** cls 1 is drawn like a person (heavier outline), .5 like the scenery. see: things of it can turn to glass (js/veu.js); ghost: the glass itself, 1 its depth, 2 its colour. */
export function paintMat(env, { cls = .5, own = {}, see = false, ghost = 0 } = {}) {
  return new THREE.ShaderMaterial({ lights: true, side: THREE.DoubleSide, defines: { ...(see ? { SEE: 1 } : {}), ...(ghost ? { GHOST: ghost } : {}) }, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, ...shared, ...(see ? { off: env.off } : {}), time: env.time, camPosW: env.camPos, hurt: { value: 0 }, gone: { value: 0 }, glow: { value: 1 }, spot: { value: new THREE.Vector2(16, .55) }, ...own },
    vertexShader: /* glsl */`
      #include <common>
      #include <shadowmap_pars_vertex>
      attribute vec4 pa; attribute vec2 pb; uniform float time;
      #ifdef SEE
      attribute float oid; uniform float off[12];
      #endif
      varying vec3 vN, vW, vO, vON; varying vec4 vP; varying float vZ, vAO;
      void main(){ mat4 MM = modelMatrix;
      #ifdef USE_INSTANCING
        MM = modelMatrix * instanceMatrix;
      #endif
        vec3 p = position; vec4 worldPosition = MM * vec4(p, 1.); if (pb.y > 0.) { float g = sin(time * 1.3 + worldPosition.x * .7 + worldPosition.z * .5) + .5 * sin(time * 3.1 + worldPosition.x * 2.1); worldPosition.xz += vec2(.022, .010) * g * pb.y; worldPosition.y += .006 * sin(time * 4.3 + worldPosition.x * 9. + worldPosition.z * 7.) * pb.y; }
        vec3 wn = normalize(mat3(MM) * normal); vec3 transformedNormal = normalize((viewMatrix * vec4(wn, 0.)).xyz); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
        #ifdef SEE
        for (int i = 0; i < 12; i++) if (abs(off[i] - oid) < .5 && oid > .5) gl_Position = vec4(2., 2., 2., 1.); // drawn as glass instead
        #endif
        #include <shadowmap_vertex>
        vN = wn; vW = worldPosition.xyz; vO = p; vON = normal; vP = pa; vZ = -mv.z; vAO = pb.x; }`,
    fragmentShader: /* glsl */`
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT}
      uniform vec3 sun, camPosW; uniform float hurt, gone, time, glow; uniform vec2 spot;
      #ifdef GHOST
      uniform float veil;
      #endif
      varying vec3 vN, vW, vO, vON; varying vec4 vP; varying float vZ, vAO;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      void main(){
        #if defined(GHOST) && GHOST == 1
        gl_FragColor = vec4(0.); gGeo = vec4(0.); return;
        #endif
        vec3 n = normalize(vN), V = normalize(camPosW - vW), a = abs(vON); if (dot(n, V) < 0.) n = -n; int k = int(vP.z + .5); float alb = vP.x, ramp = vP.y, ink = 0., spec = 0.;
        vec2 q = a.y > .7 ? vO.xz : a.x > a.z ? vO.zy : vO.xy; float w1 = vn(q * 3.1 + vP.w * 40.), w2 = vn(q * 17. + vP.w * 90.);
        if (gone > 0. && vn(q * 14. + 3.) < gone * 1.05) discard;
        if (k == 1) { vec2 g = a.y > .7 ? q * vec2(3., 26.) : q * vec2(26., 3.); alb *= .80 + .22 * vn(g + vP.w * 70.) + .14 * w1; }
        else if (k == 2) { alb *= .90 + .14 * w1; alb *= mix(.80, 1., smoothstep(.0, .5, vO.y + .25 * w1)); }
        else if (k == 3) { alb *= .74 + .42 * hash(floor(vec2(vP.w * 311., vP.w * 97.))) * .6 + .20 * w2; }
        else if (k == 4) { alb *= .72 + .46 * vn(q * vec2(60., 7.) + vP.w * 31.) ; }
        else if (k == 5) { alb *= .78 + .40 * hash(vec2(vP.w * 57., vP.w * 13.)); }
        else if (k == 6) { alb *= .74 + .30 * w1 + .16 * w2; }
        else if (k == 7) { float t = vn(q * vec2(90., 90.)); alb *= .84 + .16 * w1 + .12 * t; }
        else if (k == 8) { vec2 c = q * 7.5; float s = step(.5, fract(c.x)) + step(.5, fract(c.y)); alb *= s > 1.5 ? .52 : s > .5 ? .80 : 1.08; alb *= .9 + .2 * w1; }
        else if (k == 11) { vec3 h = vO * 2.9 + floor(vP.w * 1000. + .5) * 1.7; float m = sin(h.x * 1.7 + sin(h.y * 2.1)) + sin(h.y * 1.9 + sin(h.z * 1.6 + 1.)) + sin(h.z * 1.8 + sin(h.x * 1.3 + 2.)); if (m > .55) { ramp = spot.x; alb *= spot.y; } alb *= .92 + .12 * w1; }
        else if (k == 12) { alb *= .84 + .16 * vn(q * vec2(34., 20.)) + .14 * w1; }
        else if (k == 9) { spec = 1.; alb *= .92 + .10 * w2; }
        float sh = getShadowMask(), d = dot(n, sun), kk = smoothstep(-.05, .95, d) * sh, up = .5 + .5 * n.y, fr = 1. - max(dot(n, V), 0.); vec3 H = normalize(sun + V);
        float L = (.22 + .20 * up + .08 * (1. - fr)) * vAO + .62 * kk * mix(.7, 1., vAO); if (spec > 0.) { float h = max(dot(n, H), 0.); L += .55 * pow(h, 30.) * sh + .20 * pow(fr, 2.) ; }
        float tone = k == 10 ? mix(.12, 1., glow) : pow(clamp(L * alb * 1.18, 0., 1.), .92); vec3 col = paint(tone, ramp, .22 + .55 * kk); if (k == 10) col = mix(col, vec3(1., .78, .30), glow); col = mix(col, vec3(1., .97, .88), hurt);
        #ifdef GHOST
        emitGlass(col, veil);
        #else
        emitC(col, ink, ${cls.toFixed(1)}, (viewMatrix * vec4(n, 0.)).xyz, vZ, vP.w); 
        #endif
      }` });
}

/** Piles shapes into one geometry. `paint` = { t: how light, r: palette, k: surface, id, ao: [bottom, top], sway }. */
export class Kit {
  constructor(seed = 5) { this.p = []; this.n = []; this.a = []; this.b = []; this.i = []; this.seed = seed; this.next = 0; this.o = new V3(); }
  rnd() { this.seed = this.seed * 16807 % 2147483647; return this.seed / 2147483647; }
  id() { this.next = (this.next + .0137) % .29; return .56 + this.next; } // the ink pass draws a line wherever this number changes
  add(g, M, { t = .8, r = 6, k = 0, id = this.id(), ao = null, sway = 0 } = {}) {
    if (!g.attributes.normal) g.computeVertexNormals(); const P = g.attributes.position, Q = g.attributes.normal, o = this.p.length / 3, v = new V3(), n = new V3(), nm = new THREE.Matrix3().getNormalMatrix(M); g.computeBoundingBox(); const { min, max } = g.boundingBox;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const u = (v.y - min.y) / (max.y - min.y || 1), A = ao ? ao[0] + (ao[1] - ao[0]) * u : 1, sw = typeof sway === 'function' ? sway(v) : sway; v.applyMatrix4(M).add(this.o); n.fromBufferAttribute(Q, i).applyMatrix3(nm).normalize(); this.p.push(v.x, v.y, v.z); this.n.push(n.x, n.y, n.z); this.a.push(t, r, k, id); this.b.push(A, sw); }
    if (g.index) for (const x of g.index.array) this.i.push(o + x); else for (let i = 0; i < P.count; i++) this.i.push(o + i); return this;
  }
  at(g, [x, y, z], paint, [a = 0, b = 0, c = 0] = [], s = 1) { const S3 = Array.isArray(s) ? new V3(...s) : new V3(s, s, s); return this.add(g, new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(a, b, c, 'YXZ')), S3), paint); }
  box(w, h, d, at, paint, rot) { return this.at(new THREE.BoxGeometry(w, h, d), at, paint, rot); }
  /** A round pole between two points. */
  rod(a, b, r0, r1, paint, n = 8) { const A = new V3(...a), B = new V3(...b), l = A.distanceTo(B), g = new THREE.CylinderGeometry(r1, r0, l, n, 1), q = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), B.clone().sub(A).normalize()); return this.add(g, new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5), q, new V3(1, 1, 1)), paint); }
  lathe(pts, at, paint, n = 14, rot, s) { return this.at(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n), at, paint, rot, s); }
  /** A lumpy ball. */
  blob(r, at, paint, rough = .12, n = 1, s = 1, rot) { const g = new THREE.IcosahedronGeometry(r, n + 1), P = g.attributes.position, h = new Map(); for (let i = 0; i < P.count; i++) { const key = [P.getX(i), P.getY(i), P.getZ(i)].map(q => q.toFixed(3)).join(); if (!h.has(key)) h.set(key, 1 + (this.rnd() - .5) * 2 * rough); const f = h.get(key); P.setXYZ(i, P.getX(i) * f, P.getY(i) * f, P.getZ(i) * f); } g.deleteAttribute('normal'); g.deleteAttribute('uv'); return this.at(smooth(g), at, paint, rot, s); }
  geometry() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('pa', new THREE.Float32BufferAttribute(this.a, 4)); g.setAttribute('pb', new THREE.Float32BufferAttribute(this.b, 2)); g.setIndex(this.i); return g; }
  mesh(mat) { const m = new THREE.Mesh(this.geometry(), mat); m.castShadow = m.receiveShadow = true; return m; }
}
/** A body drawn along z: rings of [z, y, half width, height above, depth below]. */
export function loft(rings, n = 16) {
  const P = [], I = []; for (const [z, y, w, u, d] of rings) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); P.push(c * w, y + s * (s > 0 ? u : d), z); }
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; I.push(a, b, a + n, b, b + n, a + n); } const e = P.length / 3, l = (rings.length - 1) * n; P.push(0, rings[0][1], rings[0][0], 0, rings.at(-1)[1], rings.at(-1)[0]); for (let i = 0; i < n; i++) { const j = (i + 1) % n; I.push(e, j, i, e + 1, l + i, l + j); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
/** Joins equal corners, so that the light runs smoothly over them. */
export function smooth(g) { const P = g.attributes.position, m = new Map(), p = [], ix = []; for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map(v => Math.round(v * 5e3)).join(); let j = m.get(k); if (j === undefined) { j = p.length / 3; m.set(k, j); p.push(P.getX(i), P.getY(i), P.getZ(i)); } ix.push(j); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); o.setIndex(ix); o.computeVertexNormals(); return o; }

let env = null; export const setEnv = e => { env = e; };
/** Íris's machete. The hilt is at the origin, the blade goes up y and its edge looks to -x (see SEAT in hero.js). */
export function bladeMesh() {
  const k = new Kit(3), wood = { t: .62, r: R.rust, k: S.wood, id: .71 }, steel = { t: 1.02, r: R.silver, k: S.metal, id: .77 };
  k.lathe([[0, -.085], [.013, -.085], [.0175, -.070], [.0145, -.045], [.0155, 0], [.0145, .045], [.0165, .078], [.012, .088], [0, .088]], [0, 0, 0], wood, 10, [], [1.25, 1, .85]); for (const y of [-.05, 0, .05]) k.at(new THREE.SphereGeometry(.0052, 6, 5), [0, y, .0135], { t: 1, r: R.gold, k: S.metal, id: .75 });
  // flat, with a belly near the tip: outline of the edge (left) and of the back (right)
  const E = [[-.012, .085], [-.021, .13], [-.024, .24], [-.030, .36], [-.041, .47], [-.040, .535], [-.024, .580], [.004, .605]], B = [[.012, .085], [.017, .13], [.018, .24], [.019, .36], [.022, .47], [.023, .535], [.019, .580], [.004, .605]], T = .0038, P = [], I = [];
  E.forEach((e, i) => { const b = B[i], c = [(e[0] * .35 + b[0] * .65), e[1]]; P.push(...e, 0, ...c, T, ...b, T * .8, ...b, -T * .8, ...c, -T); }); for (let i = 0; i < E.length - 1; i++) for (let j = 0; j < 5; j++) { const a = i * 5 + j, b = i * 5 + (j + 1) % 5; I.push(a, b, a + 5, b, b + 5, a + 5); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const flatG = g.toNonIndexed(); flatG.computeVertexNormals(); k.at(flatG, [0, 0, 0], steel); return k.mesh(paintMat(env, { cls: 1 }));
}
