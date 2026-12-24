// The lagoon: you see the sand through the shallows, the far bank, the trees and whoever stands there are mirrored in it, the wind draws on it
// and small waves lap at the edge. Whatever stands in the water has rings around it.
import * as THREE from 'three';
import { PAINT, OUT } from '../engine/ink.js';
/** how high the water stands; MIRROR: the layer of the things that are seen in it */
export const LEVEL = -.10, MIRROR = 3, reflect = o => { o.traverse(m => m.layers.enable(MIRROR)); return o; };
const V3 = THREE.Vector3, X0 = 14, Z0 = -54, W = 264, H = 344, N = .25;

/** For the shaders of the water and of the ground: metres from the bank (above 0: water), and metres to the nearest thing that stands in it. */
export const LAKE = /* glsl */`uniform sampler2D tLake;
  vec2 lakeAt(vec2 p){ vec2 s = vec2(${W}., ${H}.), u = (p - vec2(${X0}., ${Z0}.)) / ${N} , i = floor(u - .5), f = u - .5 - i, f2 = f * f, f3 = f2 * f; vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3, a = w0 + w1, b = w2 + w3, A = (i - .5 + w1 / a + 0.) / s, B = (i + 1.5 + w3 / b) / s;
    return (texture2D(tLake, vec2(A.x, A.y)).rg * a.x + texture2D(tLake, vec2(B.x, A.y)).rg * b.x) * a.y + (texture2D(tLake, vec2(A.x, B.y)).rg * a.x + texture2D(tLake, vec2(B.x, B.y)).rg * b.x) * b.y; }`;

const tex = new THREE.DataTexture(new Uint16Array(W * H * 2), W, H, THREE.RGFormat, THREE.HalfFloatType); tex.minFilter = tex.magFilter = THREE.LinearFilter;
export const lakeU = { value: tex };

/** things: [x, z, r] of all that stands in the water. */
export function createWater(env, scene, depth, things) {
  { let A = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) A[j * W + i] = depth(X0 + (i + .5) * N, Z0 + (j + .5) * N);
    for (let n = 0; n < 4; n++) { const B = A.slice(); for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const o = j * W + i; B[o] = (A[o] * 4 + (A[o - 1] + A[o + 1] + A[o - W] + A[o + W]) * 2 + A[o - W - 1] + A[o - W + 1] + A[o + W - 1] + A[o + W + 1]) / 16; } A = B; }
    const C = new Float32Array(W * H).fill(3), h = THREE.DataUtils.toHalfFloat, D = tex.image.data; for (const [x, z, r] of things) { const ci = (x - X0) / N, cj = (z - Z0) / N; for (let j = Math.max(0, Math.floor(cj - 13)); j < Math.min(H, cj + 13); j++) for (let i = Math.max(0, Math.floor(ci - 13)); i < Math.min(W, ci + 13); i++) { const d = Math.hypot(i + .5 - ci, j + .5 - cj) * N - r; if (d < C[j * W + i]) C[j * W + i] = d; } }
    for (let i = 0; i < W * H; i++) { D[i * 2] = h(Math.max(-60, Math.min(60, A[i]))); D[i * 2 + 1] = h(C[i]); } tex.needsUpdate = true; }

  const g = new THREE.PlaneGeometry(64, 82, 64, 82); g.rotateX(-Math.PI / 2); g.translate(48, LEVEL, -11); { const P = g.attributes.position, ix = g.index.array, keep = [], D = i => depth(P.getX(i), P.getZ(i)); for (let i = 0; i < ix.length; i += 3) if (Math.max(D(ix[i]), D(ix[i + 1]), D(ix[i + 2])) > -1.3) keep.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(keep); }
  const glass = new THREE.WebGLRenderTarget(4, 4, { count: 2, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true }), tm = new THREE.Matrix4(), own = { tMirror: { value: glass.textures[0] }, tm: { value: tm }, seen: { value: 0 } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ lights: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, time: env.time, tLake: lakeU, ...own },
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
      ${OUT} ${LAKE} uniform float time, seen; uniform sampler2D tMirror; varying float vZ; varying vec3 vW; varying vec4 vM;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      float swell(vec2 p){ return vn(p * .75 + vec2(time * .16, time * .07)) * .60 + vn(vec2(p.x * 1.9 - p.y * .6, p.y * 2.3 + p.x * .5) + vec2(-time * .24, time * .21)) * .30 + vn(p * 5.1 + vec2(time * .30, -time * .42)) * .085; }
      float net(vec2 p){ float a = abs(vn(p + vec2(time * .17, 0.)) - .5), b = abs(vn(p * 1.27 + vec2(7., -time * .20)) - .5); return pow(clamp(1. - 3.6 * min(a, b), 0., 1.), 5.); }
      void main(){ vec2 p = vW.xz, L = lakeAt(p); float w1 = vn(p * 1.3 + 3.), w2 = vn(p * 3.7 + vec2(time * .12, 0.)), lap = .07 * sin(time * .85 + w1 * 5. + p.y * .35), d = L.x + (w1 - .5) * .34 + (w2 - .5) * .10 + lap; if (d < 0.) discard;
        float sh = getShadowMask(), h = swell(p), e = .09; vec2 n = vec2(swell(p + vec2(e, 0.)) - h, swell(p + vec2(0., e)) - h) / e * .5 * smoothstep(0., 1.2, d);
        float ring = L.y < 1.5 && L.y > -.05 ? exp(-max(L.y, 0.) * 2.6) * smoothstep(-.05, .03, L.y) : 0., rw = sin((L.y - time * .24) * 26. + w2 * 2.); n += ring * rw * .16;
        vec2 to = normalize(vec2(1., 1.)), side = vec2(to.y, -to.x), q = vec2(dot(p, side), dot(p, to)); float tilt = dot(n, to);
        // through it: wet sand with its pebbles, then green, blue and the deep
        float t1 = smoothstep(.0, 1.25, d), t2 = smoothstep(.7, 3.0, d + (h - .5) * .8), t3 = smoothstep(2.6, 8.5, d + (h - .5) * 2.4); vec2 bp = p + n * .5; float peb = step(.80, hash(floor(bp * 5.))) * (1. - smoothstep(.20, .34, length(fract(bp * 5.) - .5 + .2 * (hash(floor(bp * 5.) + 4.) - .5))));
        vec3 bed = paint(.62 + .10 * vn(bp * 2.6) - peb * .16, 15., .5), sea = mix(paint(.60, 4., .3), paint(.70, 7., .3), .58), blue = paint(.545, 7., .35), deep = mix(paint(.375, 7., .3), paint(.36, 4., .3), .22);
        vec3 c = mix(bed * vec3(.86, .97, .98), sea, .18 + .72 * t1); c = mix(c, blue, t2); c = mix(c, deep, t3 * .92); c += net(bp * 1.55) * mix(vec3(.20, .22, .15), vec3(.05, .09, .10), t2) * (1. - .85 * t3) * mix(.25, 1., sh);
        c *= mix(vec3(.62, .70, .84), vec3(1.), sh);
        // on it: the sky with its clouds, and what stands on the bank
        float look = clamp(.30 + tilt * 1.5, .04, .78) * smoothstep(.0, .9, d); float cl = smoothstep(.46, .72, vn(p * .085 + n * .8 + vec2(time * .016, time * .009)) * .75 + vn(p * .23 + n * 1.3 + vec2(time * .025, 4.)) * .25);
        vec3 sky = mix(paint(.70, 7., .5), paint(.93, 7., .6), cl); vec2 uv = vM.xy / vM.w + vec2(dot(n, side), tilt * 1.6) * .030; vec4 r = seen > .5 && uv.x > .004 && uv.y > .004 && uv.x < .996 && uv.y < .996 ? texture2D(tMirror, uv) : vec4(0.); float has = smoothstep(.15, .45, r.a) * seen;
        c = mix(c, sky, look * (1. - has * .85)); c = mix(c, mix(r.rgb * vec3(.70, .82, .92), blue * .62, .30), has * (.30 + .42 * smoothstep(.1, 1.6, d)) * clamp(.95 + tilt * .8, .5, 1.));
        // short strokes of light where the wind passes
        float gust = smoothstep(.50, .74, vn(p * .19 + vec2(time * .07, -time * .03))), st = vn(vec2(q.x * 1.25 + time * .22, q.y * 5.5 + h * 2.2)), dash = smoothstep(.84, .875, st + (h - .5) * .22) * gust * smoothstep(.8, 2., d); c = mix(c, paint(.90, 7., .6), dash * mix(.35, .85, sh));
        vec2 gc = floor(q * vec2(3.2, 6.4)), gf = fract(q * vec2(3.2, 6.4)) - .5; float tw = hash(gc + 1.), spark = step(.935, hash(gc + 7.)) * pow(max(0., sin(time * (1.1 + tw * 1.6) + tw * 40.)), 14.) * (1. - smoothstep(.10, .24, abs(gf.x) * .55 + abs(gf.y))); c = mix(c, vec3(1., .99, .93), spark * sh * smoothstep(.5, 1.4, d));
        c = mix(c, paint(.88, 7., .5), ring * smoothstep(.72, .93, rw) * smoothstep(.02, .10, L.y) * .60);
        // the edge: a line of foam, and the last wave on its way in
        float brk = vn(p * 6.3 + vec2(time * .15, 3.)), foam = 1. - smoothstep(.05, .085, d + (brk - .5) * .10), at = fract(time * .085 + w1 * .9), wv = abs(d - mix(.95, .12, at)) - .020 * smoothstep(0., .5, at); foam = max(foam, (1. - smoothstep(0., .035, wv + (brk - .42) * .07)) * smoothstep(0., .25, at) * smoothstep(1., .8, at) * .72); c = mix(c, paint(.96, 7., .7) * mix(.74, 1., sh), foam * .88);
        emitC(c, 0., .5, vec3(0., 0., 1.), vZ, .50); }` })); m.receiveShadow = true; scene.add(m); g.computeBoundingSphere();

  // ---------- the mirror ----------
  const eye = new THREE.PerspectiveCamera(), v = new V3(), dir = new V3(); /* is there water anywhere in the picture? */ const inSight = c => { for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { v.set(i / 3.9, j / 2.9, .5).unproject(c).sub(c.position); if (v.y > -1e-4) continue; const k = (LEVEL - c.position.y) / v.y; if (depth(c.position.x + v.x * k, c.position.z + v.z * k) > -1.2) return true; } return false; }; eye.layers.set(MIRROR); let turn = 0, cleared = new THREE.Color();
  /** Draws what the water mirrors. size: how many dots wide, 0 for none; every: only once in so many pictures. */
  return { mesh: m, mirror(renderer, camera, size, every = 1) {
    if (!size || !inSight(camera)) { own.seen.value = 0; return false; } if (own.seen.value && turn++ % every) return false;
    const w = Math.ceil(size), h = Math.ceil(size / camera.aspect); if (glass.width !== w || glass.height !== h) glass.setSize(w, h);
    camera.getWorldPosition(v); camera.getWorldDirection(dir); eye.position.set(v.x, 2 * LEVEL - v.y, v.z); eye.up.set(0, 1, 0).applyQuaternion(camera.quaternion); eye.up.y *= -1; eye.lookAt(v.x + dir.x, 2 * LEVEL - v.y - dir.y, v.z + dir.z); eye.near = camera.near; eye.far = camera.far; eye.fov = camera.fov; eye.projectionMatrix.copy(camera.projectionMatrix); eye.projectionMatrixInverse.copy(camera.projectionMatrixInverse); eye.updateMatrixWorld();
    tm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
    const auto = renderer.shadowMap.autoUpdate, a = renderer.getClearAlpha(), hide = m.visible; renderer.getClearColor(cleared); renderer.shadowMap.autoUpdate = false; m.visible = false; renderer.setClearColor(0, 0); renderer.setRenderTarget(glass); renderer.clear(); renderer.render(scene, eye); renderer.setRenderTarget(null); renderer.setClearColor(cleared, a); renderer.shadowMap.autoUpdate = auto; m.visible = hide; own.seen.value = 1; return true; } };
}
