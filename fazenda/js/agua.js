// The lagoon: you see the sand through the shallows, the far bank, the trees and whoever stands there are mirrored in it, the wind draws on it
// and small waves lap at the edge. Whatever stands in the water has rings around it.
import * as THREE from 'three';
import { PAINT, OUT } from '../engine/ink.js';
import { SUN } from './props.js';
/** how high the water stands; MIRROR: the layer of the things that are seen in it */
export const LEVEL = -.10, MIRROR = 3, reflect = o => { o.traverse(m => m.layers.enable(MIRROR)); return o; };
const V3 = THREE.Vector3, X0 = 14, Z0 = -54, W = 264, H = 344, N = .25;

/** For the shaders of the water and of the ground: metres from the bank (above 0: water), and metres to the nearest thing that stands in it. */
export const LAKE = /* glsl */`uniform sampler2D tLake;
  vec2 lakeAt(vec2 p){ vec2 s = vec2(${W}., ${H}.), u = (p - vec2(${X0}., ${Z0}.)) / ${N} , i = floor(u - .5), f = u - .5 - i, f2 = f * f, f3 = f2 * f; vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3, a = w0 + w1, b = w2 + w3, A = (i - .5 + w1 / a + 0.) / s, B = (i + 1.5 + w3 / b) / s;
    return (texture2D(tLake, vec2(A.x, A.y)).rg * a.x + texture2D(tLake, vec2(B.x, A.y)).rg * b.x) * a.y + (texture2D(tLake, vec2(A.x, B.y)).rg * a.x + texture2D(tLake, vec2(B.x, B.y)).rg * b.x) * b.y; }`;

const sheet = () => { const t = new THREE.DataTexture(new Uint16Array(W * H * 2), W, H, THREE.RGFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; return t; };
/** The lagoon of the place she is in: every water has a sheet of its own (`use` below puts it on). */
export const lakeU = { value: null }; let baked = null;

/** Two tiles that repeat without a seam. waves: the lean of the surface (rg) and its height (b), from many small wind waves; light: where the
    sun, bent by the ripples, gathers on the sand. */
function tiles() {
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, N = 256, tau = Math.PI * 2, SIN = Float32Array.from({ length: 4096 }, (_, i) => Math.sin(i / 4096 * tau));
  const sum = (W, hx, hz, h) => { for (const [a, b, amp, ph] of W) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const t = ((a * i + b * j) / N + ph) * 4096, s = SIN[t & 4095], c = SIN[(t + 1024) & 4095], o = j * N + i, k = Math.hypot(a, b); h[o] += amp * s; hx[o] += amp * c * a; hz[o] += amp * c * b; } }, blank = () => [0, 0, 0].map(() => new Float32Array(N * N)), norm = (...L) => { let m = 0; for (const A of L) for (const v of A) m += v * v; m = Math.sqrt(m / (L.length * N * N)) || 1; for (const A of L) for (let i = 0; i < A.length; i++) A[i] /= m; };
  const wind = [], calm = []; while (wind.length < 72) { const k = 2 + 34 * rnd() ** 1.7, a = .7 + (rnd() + rnd() + rnd() - 1.5) * 1.5, x = Math.round(Math.cos(a) * k), z = Math.round(Math.sin(a) * k); if (x || z) wind.push([x, z, Math.hypot(x, z) ** -1.75 * (.5 + rnd()), rnd()]); } while (calm.length < 26) { const k = 3 + 6 * rnd(), a = rnd() * tau, x = Math.round(Math.cos(a) * k), z = Math.round(Math.sin(a) * k); if (x || z) calm.push([x, z, 1 / Math.hypot(x, z), rnd()]); }
  const make = (D, rep) => { const t = new THREE.DataTexture(D, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t; }, B = v => Math.max(0, Math.min(255, Math.round(v)));
  const [x, z, h] = blank(); sum(wind, x, z, h); norm(x, z); norm(h); const D = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) { D[i * 4] = B(127.5 + x[i] * 36); D[i * 4 + 1] = B(127.5 + z[i] * 36); D[i * 4 + 2] = B(127.5 + h[i] * 40); D[i * 4 + 3] = 255; }
  const [cx, cz, ch] = blank(); sum(calm, cx, cz, ch); norm(cx, cz); let L = new Float32Array(N * N); const M = 3, at = (A, i, j) => A[(j & 255) * N + (i & 255)]; for (let j = 0; j < N * M; j++) for (let i = 0; i < N * M; i++) { const u = i / M, v = j / M, a = Math.floor(u), b = Math.floor(v), f = u - a, g = v - b, q = A => (at(A, a, b) * (1 - f) + at(A, a + 1, b) * f) * (1 - g) + (at(A, a, b + 1) * (1 - f) + at(A, a + 1, b + 1) * f) * g, X = u + q(cx) * 6.5, Z = v + q(cz) * 6.5, I = Math.floor(X), J = Math.floor(Z), F = X - I, G = Z - J, w = 1 / (M * M); L[(J & 255) * N + (I & 255)] += w * (1 - F) * (1 - G); L[(J & 255) * N + (I + 1 & 255)] += w * F * (1 - G); L[(J + 1 & 255) * N + (I & 255)] += w * (1 - F) * G; L[(J + 1 & 255) * N + (I + 1 & 255)] += w * F * G; }
  const E = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) { const v = Math.min(1, L[i] / 4.2); E[i * 4] = E[i * 4 + 1] = E[i * 4 + 2] = B(255 * v ** .8); E[i * 4 + 3] = 255; } return [make(D), make(E)];
}

/** things: [x, z, r] of all that stands in the water. */
export function createWater(env, scene, depth, things, [px0, px1, pz0, pz1] = [16, 80, -52, 30]) {
  const tex = sheet(); lakeU.value = tex;
  { let A = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) A[j * W + i] = depth(X0 + (i + .5) * N, Z0 + (j + .5) * N);
    for (let n = 0; n < 4; n++) { const B = A.slice(); for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const o = j * W + i; B[o] = (A[o] * 4 + (A[o - 1] + A[o + 1] + A[o - W] + A[o + W]) * 2 + A[o - W - 1] + A[o - W + 1] + A[o + W - 1] + A[o + W + 1]) / 16; } A = B; }
    const C = new Float32Array(W * H).fill(3), h = THREE.DataUtils.toHalfFloat, D = tex.image.data; for (const [x, z, r] of things) { const ci = (x - X0) / N, cj = (z - Z0) / N; for (let j = Math.max(0, Math.floor(cj - 13)); j < Math.min(H, cj + 13); j++) for (let i = Math.max(0, Math.floor(ci - 13)); i < Math.min(W, ci + 13); i++) { const d = Math.hypot(i + .5 - ci, j + .5 - cj) * N - r; if (d < C[j * W + i]) C[j * W + i] = d; } }
    for (let i = 0; i < W * H; i++) { D[i * 2] = h(Math.max(-60, Math.min(60, A[i]))); D[i * 2 + 1] = h(C[i]); } tex.needsUpdate = true; }

  const g = new THREE.PlaneGeometry(px1 - px0, pz1 - pz0, px1 - px0, pz1 - pz0); g.rotateX(-Math.PI / 2); g.translate((px0 + px1) / 2, LEVEL, (pz0 + pz1) / 2); { const P = g.attributes.position, ix = g.index.array, keep = [], D = i => depth(P.getX(i), P.getZ(i)); for (let i = 0; i < ix.length; i += 3) if (Math.max(D(ix[i]), D(ix[i + 1]), D(ix[i + 2])) > -1.3) keep.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(keep); }
  const glass = new THREE.WebGLRenderTarget(4, 4, { count: 2, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true }), tm = new THREE.Matrix4(), own = { tMirror: { value: glass.textures[0] }, tm: { value: tm }, seen: { value: 0 } };
  const [waves, light] = baked ||= tiles(), drops = Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 1, 0)); let next = 0;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ lights: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, time: env.time, camPos: env.camPos, night: env.lit, sun: { value: SUN }, tLake: lakeU, tWaves: { value: waves }, tLight: { value: light }, drops: { value: drops }, ...own },
    vertexShader: `#include <common>
      #include <shadowmap_pars_vertex>
      uniform mat4 tm; varying vec4 vM; varying float vZ; varying vec3 vW; void main(){ vec4 worldPosition = vec4(position, 1.); vec3 transformedNormal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
      #include <shadowmap_vertex>
      vW = position; vM = tm * worldPosition; vZ = -mv.z; }`,
    fragmentShader: `#include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT} ${LAKE} uniform float time, seen, night; uniform vec3 camPos, sun; uniform vec4 drops[8]; uniform sampler2D tMirror, tWaves, tLight; varying float vZ; varying vec3 vW; varying vec4 vM;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      const mat2 T1 = mat2(.80, .60, -.60, .80), T2 = mat2(.28, -.96, .96, .28);
      vec2 lean(vec2 uv){ return (texture2D(tWaves, uv).rg - .498) * 7.08; }
      float cloud(vec2 p){ return vn(p) * .55 + vn(p * 2.1 + 5.) * .28 + vn(p * 4.3 + 9.) * .17; }
      void main(){ vec2 p = vW.xz, L = lakeAt(p); float w1 = vn(p * 1.3 + 3.), lap = .10 * sin(time * .75 + w1 * 4. + p.y * .30), edge = L.x + (w1 - .5) * .34 + (vn(p * 5. + time * .1) - .5) * .05, d = edge + lap; if (d < 0.) discard;
        float sh = getShadowMask(), open_ = smoothstep(.0, 2.2, d), gust = smoothstep(.30, .75, cloud(p * .11 + vec2(time * .05, time * .02)));
        // the lean of the surface: long, middling and small waves, each with its own way and pace; stronger where the wind falls in
        vec2 a = lean(p * .062 + time * vec2(.011, .006)), b = lean(T1 * p * .145 - time * vec2(.017, .012)) * T1, c1 = lean(T2 * p * .33 + time * vec2(.030, -.021)) * T2;
        vec2 s = (a * .040 + b * .050 + c1 * .054 * mix(.55, 1.25, gust)) * mix(.30, 1., open_) * mix(.70, 1.15, gust);
        for (int i = 0; i < 8; i++) { vec4 q = drops[i]; if (q.w <= 0.) continue; vec2 v = p - q.xy; float r = length(v), x = r - q.z * 1.25; s += v / max(r, .01) * sin(x * 24.) * exp(-x * x * 26.) * q.w * (1. - q.z) * .30; }
        if (L.y < 1.2 && L.y > -.05) { float x = max(L.y, 0.); s += vec2(cos(p.x * 3.), sin(p.y * 3.)) * sin((x - time * .16) * 30.) * exp(-x * 4.5) * .045; }
        vec3 n = normalize(vec3(-s.x, 1., -s.y)), V = normalize(camPos - vW); float nv = max(dot(n, V), 0.);
        // looking in: the bed bends with the waves, the light flickers on it, and the deeper it lies the more the water swallows
        float deep = .10 * smoothstep(0., .25, d) + .80 * smoothstep(.0, 2.8, d) + 1.7 * smoothstep(1.8, 8., d); vec2 bp = p - V.xz / V.y * deep * .55 - s * deep * 2.2;
        float g1 = vn(bp * 2.1), g2 = vn(bp * 9.), g3 = vn(bp * 34.), weed = smoothstep(.56, .74, cloud(bp * .55 + 20.)) * smoothstep(.5, 1.4, d); vec2 cell = floor(bp * 4.6), off = fract(bp * 4.6) - .5 - .35 * (vec2(hash(cell), hash(cell + 7.)) - .5); float hs = hash(cell + 3.), stone = step(.70, hs) * (1. - smoothstep(.16 + .16 * hs, .22 + .18 * hs, length(off * vec2(1., 1.25)) + .05 * g2));
        vec3 bed = mix(vec3(.60, .47, .33), vec3(.74, .61, .43), g1 * .6 + g2 * .4) * (.88 + .20 * g3); bed = mix(bed, mix(vec3(.38, .36, .34), vec3(.60, .56, .50), hash(cell + 11.)) * (.80 + .5 * (off.x + off.y + .3)), stone * .85); bed = mix(bed, vec3(.17, .24, .12) * (.7 + .7 * g2), weed * .8);
        float ca = min(texture2D(tLight, bp * .21 + time * vec2(.016, .010)).r, texture2D(tLight, T1 * bp * .25 - time * vec2(.013, .017)).r); bed *= mix(.50, .84, sh) + 1.35 * ca * sh * exp(-deep * .55) * smoothstep(.05, .45, d);
        vec3 T = exp(-vec3(1.40, .42, .38) * deep * 1.35), murk = mix(vec3(.085, .315, .335), vec3(.050, .225, .310), smoothstep(2., 9., d)) * mix(.66, 1.05, sh) * (1. + 3.2 * clamp(s.x + s.y, -.16, .20)); vec3 c = bed * T + murk * (1. - T);
        // looking at it: the sky, and before it whatever stands on the bank
        vec3 r = reflect(-V, n); r.y = abs(r.y) + .02; vec2 sp = r.xz / (r.y + .25); float cl = smoothstep(.40, .90, cloud(sp * 1.1 + p * .022 + time * .010)); vec3 sky = mix(vec3(.80, .87, .90), vec3(.33, .55, .78), pow(clamp(r.y, 0., 1.), .62)); sky = mix(sky, vec3(.96, .96, .95), cl * .50);
        vec2 to = normalize(vec2(1., 1.)), side = vec2(to.y, -to.x), uv = vM.xy / vM.w + vec2(dot(s, side) * .11, dot(s, to) * .20); vec4 m1 = vec4(0.); if (seen > .5) { float bl = .0025 + .010 * gust; for (int i = 0; i < 4; i++) m1 += texture2D(tMirror, clamp(uv + vec2(0., (float(i) - 1.5) * bl), .003, .997)); m1 *= .25; } float has = clamp(m1.a * 2., 0., 1.); vec3 it = m1.a > .01 ? m1.rgb / max(has, .05) : vec3(0.);
        float F = clamp(.055 + 2.5 * pow(1. - nv, 3.2), 0., .85) * smoothstep(0., .5, d); vec3 back = mix(sky, it * .72, has); c = mix(c, back, mix(F, min(1., F * 1.7 + .10), has));
        // the sun on the wavelets: many small sparks, thickest on the side of the light
        vec2 f = lean(T2 * p * .95 + time * vec2(.05, .04)) * .075 + lean(T1 * p * 1.7 - time * vec2(.07, .03)) * .060; vec3 n2 = normalize(vec3(-(s.x * 1.5 + f.x), 1., -(s.y * 1.5 + f.y))), ls = normalize(vec3(sun.x * .35 - .62, max(sun.y, .30), sun.z * .20 - .62)); float hh = max(dot(n2, normalize(ls + V)), 0.); vec3 glow = mix(vec3(1., .96, .86), vec3(.75, .85, 1.), night); c += glow * (smoothstep(.25, 1., pow(hh, 520.)) * .95 * mix(.35, 1., gust) + pow(hh, 26.) * .060) * mix(.10, 1., sh) * open_ * mix(1., .55, night);
        // the rim: a clear film running up the sand, a thin broken line of foam, now and then a small wave
        float fr = texture2D(tWaves, p * .55 + time * .010).b, fr2 = texture2D(tWaves, T1 * p * 1.15 - time * .014).b, bub = smoothstep(.40, .66, fr * .55 + fr2 * .45), ph = fract(time * .070 + w1 * .55), wv = d - mix(.90, .06, ph), roll = smoothstep(.10, 0., abs(wv)) * smoothstep(0., .3, ph) * smoothstep(1., .75, ph); float foam = max(smoothstep(.085, .02, d) * .80, roll * .55) * mix(.25, 1., bub); foam = max(foam, smoothstep(.50, .10, d) * smoothstep(.62, .75, fr2) * .30); c = mix(c, vec3(.95, .96, .94) * mix(.70, 1., sh), foam);
        emitC(c, 0., .5, vec3(0., 0., 1.), vZ, .50); }` })); m.receiveShadow = true; scene.add(m); g.computeBoundingSphere();

  // ---------- the mirror ----------
  const eye = new THREE.PerspectiveCamera(), v = new V3(), dir = new V3(); /* is there water anywhere in the picture? */ const inSight = c => { for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { v.set(i / 3.9, j / 2.9, .5).unproject(c).sub(c.position); if (v.y > -1e-4) continue; const k = (LEVEL - c.position.y) / v.y; if (depth(c.position.x + v.x * k, c.position.z + v.z * k) > -1.2) return true; } return false; }; eye.layers.set(MIRROR); let turn = 0, cleared = new THREE.Color();
  /** Draws what the water mirrors. size: how many dots wide, 0 for none; every: only once in so many pictures. */
  return { mesh: m, use() { lakeU.value = tex; }, /** Something stirs the water: a ring runs out from there. */ stir(x, z, much = 1) { drops[next++ % 8].set(x, z, .02, much); }, update(dt) { for (const q of drops) if (q.w > 0 && (q.z += dt * .55) >= 1) q.w = 0; }, mirror(renderer, camera, size, every = 1) {
    if (!size || !inSight(camera)) { own.seen.value = 0; return false; } if (own.seen.value && turn++ % every) return false;
    const w = Math.ceil(size), h = Math.ceil(size / camera.aspect); if (glass.width !== w || glass.height !== h) glass.setSize(w, h);
    camera.getWorldPosition(v); camera.getWorldDirection(dir); eye.position.set(v.x, 2 * LEVEL - v.y, v.z); eye.up.set(0, 1, 0).applyQuaternion(camera.quaternion); eye.up.y *= -1; eye.lookAt(v.x + dir.x, 2 * LEVEL - v.y - dir.y, v.z + dir.z); eye.near = camera.near; eye.far = camera.far; eye.fov = camera.fov; eye.projectionMatrix.copy(camera.projectionMatrix); eye.projectionMatrixInverse.copy(camera.projectionMatrixInverse); eye.updateMatrixWorld();
    tm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
    const auto = renderer.shadowMap.autoUpdate, a = renderer.getClearAlpha(), hide = m.visible; renderer.getClearColor(cleared); renderer.shadowMap.autoUpdate = false; m.visible = false; renderer.setClearColor(0, 0); renderer.setRenderTarget(glass); renderer.clear(); { let top = scene; while (top.parent) top = top.parent; renderer.render(top, eye); } renderer.setRenderTarget(null); renderer.setClearColor(cleared, a); renderer.shadowMap.autoUpdate = auto; m.visible = hide; own.seen.value = 1; return true; } };
}
