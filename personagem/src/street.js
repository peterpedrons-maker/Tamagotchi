// A sketched rainy square around the character: cobbles, crooked houses, lamps, clouds, rain.
import * as THREE from 'three';
import { OUT } from './ink.js';
const R0 = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const RADIUS = 11;

const VS = `varying vec3 vW, vN; varying vec2 vUv; varying float vZ; attribute vec3 kind; varying vec3 vK;`;
export function createStreet(scene, shared) {
  const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    lights: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), time: shared.time, rain: shared.rain, lamps: shared.lamps },
    vertexShader: `#include <common>\n#include <shadowmap_pars_vertex>\nvarying vec3 vW; varying float vZ; void main(){ #include <beginnormal_vertex>\n#include <defaultnormal_vertex>\n#include <begin_vertex>\n#include <project_vertex>\n#include <worldpos_vertex>\n#include <shadowmap_vertex>\nvW = worldPosition.xyz; vZ = -mvPosition.z; }`.replace('void main(){ #include', 'void main(){\n#include'),
    fragmentShader: `#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n${OUT}
      uniform float time, rain; uniform vec3 lamps[4]; varying vec3 vW; varying float vZ;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      void main(){
        // cobbles in fanned rows
        vec2 q = vW.xz * vec2(3.6, 5.2); q.x += .5 * mod(floor(q.y), 2.) + .06 * sin(vW.z * 9.); vec2 c = floor(q), f = fract(q) - .5; float a = fwidth(q.x) + fwidth(q.y); vec2 e = abs(f) * 2.; float d = max(pow(e.x, 3.) , pow(e.y, 2.4)); float gap = smoothstep(.72 - a * .6, .92, d) * smoothstep(.9, .25, a); float r = h(c);
        float glow = 0.; for (int i = 0; i < 4; i++) glow += .55 / (1. + dot(vW - lamps[i], vW - lamps[i]) * .35); float sh = getShadowMask(); float pool = .26 * exp(-dot(vW.xz, vW.xz) * .010);
        float tone = (.045 + pool * (.55 + .45 * r) + glow * .22 * r) * mix(.25, 1., sh) + .13 * step(.86, r) * smoothstep(.5, .1, a); tone = mix(tone, tone * .15, gap * .8); tone += .10 * gap * (1. - step(.5, f.y)) * sh * pool * 4.;
        // rain rings
        vec2 cell = floor(vW.xz * 1.7); float t0 = fract(time * 1.1 + h(cell + 7.)); vec2 o = vec2(h(cell + floor(time * 1.1 + h(cell + 7.))), h(cell * 1.7 + floor(time * 1.1 + h(cell + 7.)))) * .6 + .2; float rr = length(fract(vW.xz * 1.7) - o); float ring = smoothstep(.022, .0, abs(rr - t0 * .20)) * (1. - t0) * rain; tone += ring * .6 * smoothstep(14., 3., vZ);
        tone *= smoothstep(46., 12., vZ); emit(tone, 0., 0., .5, vec3(0., 1., 0.), vZ, 0.);
      }`,
  }));
  ground.receiveShadow = true; scene.add(ground);

  // crooked houses
  const g = R0(77), pos = [], nor = [], uv = [], kind = [], idx = [];
  const quad = (a, b, c, d, n, w, h, k) => { const i = pos.length / 3; [a, b, c, d].forEach(p => pos.push(...p)); for (let q = 0; q < 4; q++) { nor.push(...n); kind.push(...k); } uv.push(0, 0, w, 0, w, h, 0, h); idx.push(i, i + 1, i + 2, i, i + 2, i + 3); };
  let ang = 0; while (ang < Math.PI * 2 - .06) {
    const dist = 15 + g() * 3.5, w = 3.4 + g() * 3.2, h = 4.5 + g() * 6.5, dp = 4, da = w / dist; const a = ang + da / 2; ang += da * (g() > .86 ? 1.35 : 1.02); const m = new THREE.Matrix4().makeRotationY(a + (g() - .5) * .12).multiply(new THREE.Matrix4().makeTranslation(0, 0, dist)); const sk = (g() - .5) * .9, tp = (g() - .5) * .6, P = (x, y, z) => new THREE.Vector3(x + sk * y / h, y, z).applyMatrix4(m).toArray(), N = (x, y, z) => new THREE.Vector3(x, y, z).transformDirection(m).toArray(); const s = Math.floor(g() * 1000), W = w / 2;
    quad(P(W, 0, 0), P(-W, 0, 0), P(-W, h, 0), P(W, h + tp, 0), N(0, 0, -1), w, h, [1, s, h]); quad(P(-W, 0, 0), P(-W, 0, dp), P(-W, h, dp), P(-W, h, 0), N(-1, 0, 0), dp, h, [2, s, h]); quad(P(W, 0, dp), P(W, 0, 0), P(W, h + tp, 0), P(W, h + tp, dp), N(1, 0, 0), dp, h, [2, s, h]);
    const rh = 1 + g() * 2.6, ov = .25; quad(P(W + ov, h + tp - .1, -ov), P(-W - ov, h - .1, -ov), P(-W * .75, h + rh, dp / 2), P(W * .75, h + rh + tp, dp / 2), N(0, .7, -.7), w, rh * 1.5, [3, s, h]);
    if (g() > .35) { const cx = (g() - .5) * w * .5, cy = h + rh * .35, cw = .28; quad(P(cx + cw, cy, .6), P(cx - cw, cy, .6), P(cx - cw, cy + 1.3 + g(), .6), P(cx + cw, cy + 1.5 + g() * .5, .6), N(0, 0, -1), .56, 1.4, [4, s, h]); quad(P(cx - cw, cy, .6), P(cx - cw, cy, 1.1), P(cx - cw, cy + 1.3, 1.1), P(cx - cw, cy + 1.3, .6), N(-1, 0, 0), .5, 1.4, [4, s, h]); }
  }
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); hg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); hg.setAttribute('kind', new THREE.Float32BufferAttribute(kind, 3)); hg.setIndex(idx);
  scene.add(new THREE.Mesh(hg, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { time: shared.time },
    vertexShader: `${VS} void main(){ vW = position; vN = normal; vUv = uv; vK = kind; vec4 v = viewMatrix * vec4(position, 1.); vZ = -v.z; gl_Position = projectionMatrix * v; }`,
    fragmentShader: `${OUT} uniform float time; ${VS.replace('attribute vec3 kind; ', '')}
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float box(vec2 p, vec2 b){ vec2 d = abs(p) - b; return max(d.x, d.y); } float ln(float d, float w){ float a = fwidth(d); return smoothstep(w + a, w, abs(d)); }
      void main(){
        float tone = .03 + .05 * h(floor(gl_FragCoord.xy)), acc = 0., s = floor(vK.y + .5); vec2 u = vUv; float sketch = .02 * sin(u.y * 5. + s) + .015 * sin(u.x * 7.);
        if (vK.x < 2.5) {
          vec2 g = vec2(u.x / 1.15, (u.y - 1.1) / 1.65); vec2 c = floor(g), f = (fract(g) - .5) * vec2(1.15, 1.65); float rnd = h(c + s); vec2 sz = vec2(.25, .42) * (.85 + .3 * h(c * 3. + s)); float d = box(f + sketch * .6, sz); bool lit = rnd > .80; float ok = step(0., c.y) * step(u.y, vK.z - .7) * step(.12, rnd);
          if (vK.x < 1.5 || rnd > .5) { if (d < 0. && ok > .5) { if (lit) { acc = 1.; tone = .72 + .16 * sin(time * 2. + rnd * 40.) * step(.95, rnd) - .22 * smoothstep(-.02, .0, max(ln(f.x, .012), ln(f.y - .05, .012)) - .5); } else tone = .015; } tone = max(tone, ln(d, .012) * .46 * ok * (1. - acc)); tone = max(tone, ln(d - .07, .008) * .28 * ok); }
          tone = max(tone, ln(u.y - 1.05 + sketch, .02) * .42); float zz = abs(fract(u.x * 2.2) - .5); tone = max(tone, ln(u.y - vK.z + .35 + zz * .35, .016) * .5);
          float bricks = step(.93, h(floor(vec2(u.x * 5. + .5 * mod(floor(u.y * 9.), 2.), u.y * 9.)) + s)); tone += bricks * .10 * (1. - acc);
        } else if (vK.x < 3.5) { float r = u.y * 4.5; float row = floor(r); float sc = abs(fract(u.x * 3.2 + .5 * mod(row, 2.)) - .5); tone = max(tone, ln(fract(r) - .15 - sc * .7, .05) * .34); }
        else { tone = max(tone, step(.85, fract(u.y * 6.)) * .22); }
        tone *= 1. - smoothstep(20., 45., vZ) * .6; emit(tone, 0., acc, .5, (viewMatrix * vec4(vN, 0.)).xyz, vZ, 0.);
      }`,
  })));

  // street lamps
  const lampGeo = []; const prof = [[.10, 0], [.10, .10], [.055, .18], [.035, .5], [.03, 2.7], [.06, 2.75], [.06, 2.8]].map(p => new THREE.Vector2(...p)); const mk = (geo, acc, tone) => new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { a: { value: acc }, t: { value: tone } }, vertexShader: 'varying vec3 vN; varying float vZ; void main(){ vN = normalMatrix * normal; vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; gl_Position = projectionMatrix * v; }', fragmentShader: `${OUT} uniform float a, t; varying vec3 vN; varying float vZ; void main(){ vec3 n = normalize(vN); emit(t + .22 * max(n.x * .5 + n.y * .5, 0.), 0., a, .5, n, vZ, 0.); }` }));
  shared.lamps.value.forEach(p => { const post = mk(new THREE.LatheGeometry(prof, 10), 0, .07); post.position.set(p.x, 0, p.z); const box = mk(new THREE.CylinderGeometry(.17, .11, .34, 6), 1, .86); box.position.set(p.x, 2.98, p.z); const top = mk(new THREE.ConeGeometry(.24, .2, 6), 0, .06); top.position.set(p.x, 3.25, p.z); scene.add(post, box, top); });

  // sky: moon behind scalloped, stippled clouds
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(80, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { time: shared.time },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.); }',
    fragmentShader: `${OUT} uniform float time; varying vec3 vP; float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      void main(){ vec3 d = normalize(vP); float el = d.y, az = atan(d.x, d.z); float tone = .02; vec2 st = floor(vec2(az * 60., el * 60.)); if (h(st) > .985 && el > .1) tone = .4 * step(length(fract(vec2(az * 60., el * 60.)) - .5), .12);
        for (int k = 0; k < 3; k++) { float fk = float(k), n = 9. + fk * 4., b = .52 - fk * .10; float x = (az + time * .004 * (1. + fk)) / 6.28318 * n * 2.; float i = floor(x), ce = i + .5; float r = .13 + .05 * h(vec2(i, fk)); vec2 p = vec2((x - ce) / (n * 2.) * 6.28318 * cos(el), el - b - .05 * h(vec2(i, fk + 9.))); float dd = length(p) - r; if (dd < 0. || el > b + .06) { tone = .075 + .11 * smoothstep(-.12, .0, dd) * step(dd, 0.); if (abs(dd) < .003 && p.y < .02) tone = .42; } }
        gl_FragColor = vec4(tone, 0., 0., 0.); gGeo = vec4(0., 0., 200., 0.); }` })));

  // rain
  const n = 900, rp = new Float32Array(n * 6), r = R0(5);
  const seed = new Float32Array(n * 8); for (let i = 0; i < n; i++) { const a = [r(), r(), r()]; seed.set([...a, 0], i * 8); seed.set([...a, 1], i * 8 + 4); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3)); rg.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ uniforms: { time: shared.time, center: shared.focus }, vertexShader: 'attribute vec4 seed; uniform float time; uniform vec3 center; varying float vZ; void main(){ float sp = 7. + seed.y * 4.; vec3 p; p.x = center.x + mod(seed.x * 16. - center.x, 16.) - 8.; p.z = center.z + mod(seed.z * 16. - center.z, 16.) - 8.; p.y = 7. - mod(time * sp + seed.y * 91., 7.) + seed.w * .22; p.x += seed.w * .012; vec4 v = viewMatrix * vec4(p, 1.); vZ = -v.z; gl_Position = projectionMatrix * v; }', fragmentShader: `${OUT} varying float vZ; void main(){ if (vZ < .55) discard; emit(.62, 0., 0., .5, vec3(0., 0., 1.), vZ, 0.); }` }));
  rain.frustumCulled = false; scene.add(rain);
  return { rain };
}
