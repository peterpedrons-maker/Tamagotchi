// The garden in the storm: grass blade by blade, leaves and petals on every shrub, and rain that falls in the world itself,
// so that a roof or an umbrella keeps it off. Everything is scattered from the baked set when the room loads.
import * as THREE from 'three';
import { OUT, PAINT, GLASS } from './ink.js';
const B = THREE.InstancedBufferAttribute, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const random = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const NOISE = /* glsl */`
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }`;
// the same light the set is painted with (see room.js)
const LIGHT = /* glsl */`
  float lightOf(float alb, vec3 n, vec2 lit, float ao, out float wf){ float up = .5 + .5 * n.y, amb = (.050 + .035 * up) * ao, I = amb + lit.x + lit.y * .85 + flash * .35 * (.4 + .6 * up) * ao, t = 1. - exp(-I * alb * 3.25), cap = .47 + .38 * alb; wf = lit.x / (lit.x + lit.y + amb * 1.4 + flash * .2) * .92; return cap * (1. - exp(-t / cap * 1.2)); }`;
const WIND = /* glsl */`
  vec2 gust(vec2 p, float t){ float g = vn(p * .35 - vec2(t * .9, t * .3)); return vec2(1., .35) * (g * g * 1.5 + .12 * sin(t * 5. + p.x * 3. + p.y * 2.)); }`;

function tuft(r) { // a handful of blades, each two joints long
  const P = [], I = []; for (let i = 0; i < 6; i++) { const a = r() * 6.28, d = .015 + r() * .062, h = .62 + r() * .5, y = r() * 6.28, k = P.length / 4; for (const [s, t] of [[-1, 0], [1, 0], [-.72, .55], [.72, .55], [0, 1]]) P.push(Math.sin(a) * d + Math.cos(y) * s * .0062, t * h, Math.cos(a) * d - Math.sin(y) * s * .0062, y); I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4); }
  return [P, I];
}
function sprig() { // three folded leaves around a twig: along, across, up, which leaf
  const P = [], I = []; for (let i = 0; i < 3; i++) { const k = P.length / 4; P.push(.04, 0, 0, i, .30, .23, .08, i, .30, -.23, .08, i, .68, .19, .04, i, .68, -.19, .04, i, 1, 0, -.08, i); I.push(k, k + 5, k + 1, k + 5, k + 3, k + 1, k, k + 2, k + 5, k + 5, k + 2, k + 4); } return [P, I];
}
const floret = () => [[-1, -1, 0, 0, 1, -1, 0, 0, 1, 1, 0, 0, -1, 1, 0, 0], [0, 1, 2, 0, 2, 3]];

/** Picks points on the triangles of one material, evenly by area. */
function scatter(geo, mat, density, r, keep) {
  const p = geo.attributes.position.array, n = geo.attributes.normal.array, a = geo.attributes.att.array, l = geo.attributes.lit.array, I = geo.index.array, out = [];
  for (let t = 0; t < I.length; t += 3) {
    const i = I[t], j = I[t + 1], k = I[t + 2]; if (a[i * 4 + 1] !== mat) continue; const ux = p[j * 3] - p[i * 3], uy = p[j * 3 + 1] - p[i * 3 + 1], uz = p[j * 3 + 2] - p[i * 3 + 2], vx = p[k * 3] - p[i * 3], vy = p[k * 3 + 1] - p[i * 3 + 1], vz = p[k * 3 + 2] - p[i * 3 + 2], area = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / 2;
    const at = [0, 1, 2].map(q => (p[i * 3 + q] + p[j * 3 + q] + p[k * 3 + q]) / 3), want = area * density(...at); let c = Math.floor(want + r()); while (c-- > 0) {
      let u = r(), v = r(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const w = 1 - u - v, mix = (A, s, q) => A[i * s + q] * w + A[j * s + q] * u + A[k * s + q] * v;
      const o = { x: mix(p, 3, 0), y: mix(p, 3, 1), z: mix(p, 3, 2), nx: mix(n, 4, 0) / 127, ny: mix(n, 4, 1) / 127, nz: mix(n, 4, 2) / 127, ao: mix(a, 4, 2), tone: a[i * 4] / 32, w: mix(l, 4, 0), c: mix(l, 4, 1), r: r(), s: 1 }; if (keep(o)) out.push(o);
    }
  } return out;
}
/** One draw per patch of ground, so that what is behind the camera or far away costs little. */
function patches(list, [P, I], mat, cell, group, order) {
  const base = new THREE.BufferAttribute(new Float32Array(P), 4), idx = new THREE.BufferAttribute(new Uint16Array(I), 1), M = new Map(); for (const o of list) { const k = Math.floor(o.x / cell) + ',' + Math.floor(o.z / cell); (M.get(k) || M.set(k, []).get(k)).push(o); }
  return [...M.values()].map(L => {
    const g = new THREE.InstancedBufferGeometry(), n = L.length, at = new Float32Array(n * 4), no = new Int8Array(n * 4), li = new Uint8Array(n * 4); g.setAttribute('corner', base); g.setIndex(idx); const box = new THREE.Box3(), v = new THREE.Vector3();
    L.forEach((o, i) => { at.set([o.x, o.y, o.z, o.s], i * 4); no.set([o.nx * 127, o.ny * 127, o.nz * 127, o.r * 127], i * 4); li.set([o.w, o.c, o.ao, clamp(o.tone * 32, 0, 255)], i * 4); box.expandByPoint(v.set(o.x, o.y, o.z)); });
    g.setAttribute('iAt', new B(at, 4)); g.setAttribute('iNo', new B(no, 4, true)); g.setAttribute('iLi', new B(li, 4, true)); g.instanceCount = n; g.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); g.boundingSphere.radius += .3; const m = new THREE.Mesh(g, mat); m.renderOrder = order; m.raycast = () => 0; group.add(m); return { m, n, c: g.boundingSphere.center };
  });
}

export function createYard(R, shared) {
  const { META, group } = R, Y = META.yard, r = random(7), geo = group.children.find(o => o.isMesh && o.geometry.attributes.att).geometry, id = n => META.mats.indexOf(n), G = new THREE.Group(); group.add(G);
  const paved = (x, z, e = 0) => Y.rects.some(q => x > q[0] - e && x < q[1] + e && z > q[2] - e && z < q[3] + e) || Y.discs.some(q => Math.hypot(x - q[0], z - q[1]) < q[2] + e);
  const U = { ...PAINT, cut: shared.cut, time: shared.time, flash: shared.flash, brush: shared.brush, camPosW: shared.camPos }, side = THREE.DoubleSide;
  const HEAD = 'attribute vec4 corner, iAt, iNo, iLi; uniform float time; uniform vec4 brush; uniform vec3 camPosW; varying vec3 vN, vW; varying vec4 vC; varying float vZ, vR; varying vec2 vQ;' + NOISE + WIND;
  const FRAG = OUT + 'uniform vec4 cut; uniform float time, flash; uniform vec4 brush; uniform vec3 camPosW; varying vec3 vN, vW; varying vec4 vC; varying float vZ, vR; varying vec2 vQ;' + LIGHT;
  const grass = new THREE.ShaderMaterial({ side, uniforms: U, vertexShader: HEAD + /* glsl */`
    void main(){ float t = corner.y, a = iNo.w * 6.283 * 2., c = cos(a), s = sin(a); vec3 q = corner.xyz; q.xz = mat2(c, s, -s, c) * q.xz * (1. + .06 * distance(iAt.xz, camPosW.xz)); vec3 w = iAt.xyz + vec3(q.x, q.y * iAt.w, q.z);
      vec2 b = (vec2(sin(corner.w + a), cos(corner.w + a)) * .35 + gust(iAt.xz, time) * .55) * t * t * iAt.w; vec2 d = w.xz - brush.xy; float l = length(d) + 1e-4, k = brush.w * exp(-l * l / .035); b += d / l * k * .10 * t; w.xz += b; w.y -= dot(b, b) * 2.2 + k * .5 * t * iAt.w;
      vN = normalize(vec3(b.x * 6. + sin(corner.w + a) * .5, 1., b.y * 6. + cos(corner.w + a) * .5)); vC = vec4(iLi.xy * iLi.xy * 2., iLi.z, k); vR = fract(iNo.w * 7.13 + corner.w); vQ = vec2(t, vn(iAt.xz * .8)); vW = w; vec4 m = viewMatrix * vec4(w, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,
    fragmentShader: FRAG + /* glsl */`
    void main(){ vec3 n = normalize(vN), V = normalize(camPosW - vW), H = normalize(V + vec3(.2, .7, -.5)); float wf, t = vQ.x, alb = mix(.13, .60, t) * (.72 + .5 * vR) * (.82 + .36 * vQ.y); alb *= mix(.55, 1., smoothstep(.08, .42, distance(vW.xz, brush.xy))); float e = lightOf(alb, n, vC.xy, mix(vC.z, 1., t * .5), wf);
      float wet = step(.80, vR) * smoothstep(.55, .95, t) * smoothstep(9., 2., vZ); e += wet * (.10 + .9 * vC.x + .3 * vC.y) * .5 + pow(max(dot(n, H), 0.), 14.) * .10 * t; emit(clamp(e, 0., 1.), 0., 4., wf, .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, 254. / 255.); }` });
  const leaf = new THREE.ShaderMaterial({ side, uniforms: U, vertexShader: HEAD + /* glsl */`
    void main(){ vec3 n = normalize(iNo.xyz + vec3(0., .15, 0.)); float a = iNo.w * 25.13 + corner.w * 2.1, big = step(.12, iAt.w); vec3 T = normalize(cross(abs(n.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.), n)), S = cross(n, T), D = T * cos(a) + S * sin(a), X = cross(n, D); D = normalize(D + n * (.55 - .3 * corner.w) + vec3(0., -.40, 0.)); vec3 N = normalize(cross(D, X)); if (dot(N, n) < 0.) N = -N;
      float hit = step(.985, fract(iNo.w * 91.7 + time * (.7 + iNo.w) + corner.w * .31)); vec3 w = iAt.xyz + (D * corner.x + X * corner.y + N * corner.z) * iAt.w; vec2 g = gust(w.xz * .8 + iNo.w * 3., time); w.xz += g * iAt.w * corner.x * .30; w.y += (sin(time * 6. + iNo.w * 40.) * .05 - hit * .22) * iAt.w * corner.x;
      vec2 d = w.xz - brush.xy; float l = length(d) + 1e-4, k = brush.w * exp(-l * l / .075) * smoothstep(1.95, 1.60, w.y); w.xz += d / l * .20 * k;
      vN = normalize(N * .65 + n * .6 + X * corner.y * 1.2); vC = vec4(iLi.xy * iLi.xy * 2., iLi.z, big); vR = fract(iNo.w * 13.7 + corner.w * .37); vQ = vec2(corner.x, corner.y); vW = w; vec4 m = viewMatrix * vec4(w, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,
    fragmentShader: FRAG + /* glsl */`
    void main(){ if (cut.w < 0. && vZ < -cut.w && vW.y > .22) discard; vec3 n = normalize(vN), V = normalize(camPosW - vW), H = normalize(V + vec3(.2, .8, -.4)); float wf, young = step(.80, vR), alb = mix(.34, .52, vR) * (1. + .55 * young) * (.70 + .45 * vQ.x); alb *= 1. - .30 * smoothstep(.030, .0, abs(vQ.y)) * smoothstep(7., 2., vZ); if (vC.w > .5) alb *= .62;
      float e = lightOf(alb, n, vC.xy, vC.z, wf); e += (pow(max(dot(n, H), 0.), 26.) * (.12 + .55 * vC.x + .30 * vC.y) * step(.35, vR) + .05 * pow(1. - max(dot(n, V), 0.), 3.)) * vC.z * (1. - .7 * vC.w); emit(clamp(e, 0., .70), 0., 4., wf, .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, 1.); }` });
  const petal = new THREE.ShaderMaterial({ side, uniforms: U, vertexShader: HEAD + /* glsl */`
    void main(){ vec3 n = normalize(iNo.xyz); float a = iNo.w * 12.57; vec3 T = normalize(cross(abs(n.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.), n)), S = cross(n, T), D = T * cos(a) + S * sin(a), X = cross(n, D), w = iAt.xyz + n * .006 + (D * corner.x + X * corner.y) * iAt.w; w.xz += gust(iAt.xz, time) * .008; vec2 d = w.xz - brush.xy; float l = length(d) + 1e-4, k = brush.w * exp(-l * l / .075); w.xz += d / l * .20 * k;
      vN = n; vC = vec4(iLi.xy * iLi.xy * 2., iLi.z, iLi.w * 255. / 32.); vR = iNo.w; vQ = corner.xy; vW = w; vec4 m = viewMatrix * vec4(w, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,
    fragmentShader: FRAG + /* glsl */`
    void main(){ if (cut.w < 0. && vZ < -cut.w && vW.y > .22) discard; vec2 p = vQ; float a = atan(p.y, p.x), r = length(p), c = abs(cos(a * 2.)); if (r > .55 + .45 * c) discard; float k = floor(vC.w + .01), f = vC.w - k, wf; vec3 n = normalize(vN); n = normalize(n + .25 * vec3(cos(a), .2, sin(a)) * r); float alb = (.52 + .55 * (f - .4)) * (.80 + .45 * vR) * (.70 + .40 * r) * (1. - .35 * smoothstep(.30, .0, c)); float ramp = k < 1.5 ? 7. : k < 2.5 ? 3. : 0.; if (r < .16) alb *= .55;
      float t = lightOf(alb * 1.35, n, vC.xy, vC.z, wf); emit(clamp(t * (k > 2.5 ? 1.12 : 1.), 0., 1.), 0., ramp, k > 2.5 ? 0. : wf, .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, 1.); }` });
  const lawn = scatter(geo, id('grass'), (x, y, z) => Math.abs(x) > 12.4 || z < -4.3 || z > 11.4 ? 0 : 96, r, o => { if (paved(o.x, o.z, .02) || o.ao < 90) return false; const n = Math.sin(o.x * 1.7 + 2) * Math.sin(o.z * 1.3) + Math.sin(o.x * .6 - o.z * .8), edge = paved(o.x, o.z, .16) ? 1.25 : 1; o.s = (.085 + .025 * n + .05 * r()) * edge; if (r() < .03) o.s *= 1.7; o.y = Math.max(0, o.y - .008); return true; });
  const tree = (x, y) => y > 2.5 && Math.abs(x) > 11.7, hedge = x => Math.abs(x) > 10.9;
  const green = scatter(geo, id('bush'), (x, y) => tree(x, y) ? 15 : hedge(x) ? 105 : 250, r, o => { if (o.ao < 70 && !tree(o.x, o.y) || o.y < .03) return false; if (hedge(o.x) && (o.nx * Math.sign(o.x) > .35 || o.z < -4.4)) return false; o.s = (tree(o.x, o.y) ? .20 : hedge(o.x) ? .078 : .062) * (.8 + .5 * r()); return true; });
  const blooms = scatter(geo, id('bloom'), () => 1050, r, o => o.ao > 60 && (o.s = .0215 * (.85 + .4 * r())));
  const green3 = [...patches(lawn, tuft(r), grass, 4, G, 1), ...patches(green, sprig(), leaf, 4, G, 1), ...patches(blooms, floret(), petal, 5, G, 1)];

  // ---------- rain ----------
  const roofs = Y.roofs, RV = Y.roofs.map(q => new THREE.Vector4(q.x, q.z, q.r || -q.hx, q.r ? q.y : q.hz)), RY = Y.roofs.map(q => q.top), uC = { value: new THREE.Vector4(0, -9, 0, 0) }, WR = { ...PAINT, time: shared.time, flash: shared.flash, camPosW: shared.camPos, uC, roof: { value: RV }, roofY: { value: RY } };
  const DRY = /* glsl */`uniform vec4 uC, roof[2]; uniform float roofY[2]; uniform float time; uniform vec3 camPosW; const vec2 LEAN = vec2(.115, .035); // how far the wind carries a drop for each metre it falls
    bool dry(vec3 p){ if (p.z < -4.25 || p.y < .0) return true; for (int i = 0; i < 2; i++) if (p.y < roofY[i]) { vec4 q = roof[i]; vec2 d = p.xz - q.xy - LEAN * max(0., (q.z > 0. ? q.w : roofY[i]) - p.y); if (q.z > 0. ? length(d) < q.z : abs(d.x) < -q.z && abs(d.y) < q.w) return true; }
      return uC.w > .1 && p.y < uC.y && length(p.xz - uC.xz - LEAN * (uC.y - p.y)) < uC.w; }`, OFF = 'gl_Position = vec4(9., 9., 9., 1.); vA = 0.; return;';
  const quad = [-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], card = (n, f, size) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(quad), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a.set(f(i), i * 4); g.setAttribute('seed', new B(a, 4)); g.instanceCount = n; return g; };
  const wetMesh = (g, vs, fs, order) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...GLASS, side, uniforms: WR, vertexShader: 'attribute vec4 seed; varying vec2 vQ; varying float vA, vT;' + DRY + NOISE + vs, fragmentShader: OUT + 'uniform float flash; varying vec2 vQ; varying float vA, vT;' + fs })); m.frustumCulled = false; m.renderOrder = order; m.raycast = () => 0; G.add(m); return { m, n: g.instanceCount }; };
  // the falling streaks travel with the camera, but each one keeps its own place in the world while it falls
  const falling = wetMesh(card(2600, () => [r(), r(), r(), r()]), /* glsl */`
    void main(){ float sp = mix(8.5, 11.5, seed.w), T = mod(time, 400.); vec3 box = vec3(15., 8., 15.), v = vec3(LEAN.x, -1., LEAN.y) * sp, c = camPosW; c.y = max(3.4, camPosW.y + 1.6); vec3 p = mod(seed.xyz * box + mod(v * T, box) - c, box) - box * .5 + c; vec3 d = normalize(v), e = p - camPosW; float l = length(e);
      if (dry(p) || dry(p + vec3(0., .02, 0.))) { ${OFF} } float L = mix(.22, .46, fract(seed.w * 7.)); vec3 s = normalize(cross(d, e)); p += s * position.x * max(.0020, .00085 * l) - d * position.y * L; if (dry(p)) p = p + d * position.y * L; vQ = position.xy; vT = smoothstep(2., -3.5, p.z); vA = smoothstep(.5, 1.6, l) * smoothstep(8.2, 5.5, l) * mix(.34, .72, fract(seed.w * 13.)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    'void main(){ float a = vA * smoothstep(1., .55, vQ.y) * smoothstep(0., .08, vQ.y); emitGlass(mix(vec3(.60, .70, .93), vec3(1., .86, .66), vT * .55) * (1. + flash), a); }', 9);
  // where a drop lands: a ring on the stones, a small crown everywhere
  const wild = i => { let x, z; do { x = (r() - .5) * 21.6; z = -2.4 + r() * 12.6; } while ((i % 4 ? !paved(x, z) : false)); return [x, z, r(), .42 + r() * .4]; };
  const SPOT = 'float k = time / seed.w + seed.z * 37., i = floor(k), f = fract(k); vec2 at = seed.xy + (vec2(hash(vec2(i, seed.z)), hash(vec2(seed.z * 9., i))) - .5) * .5; vec3 p = vec3(at.x, .028, at.y); float l = distance(p, camPosW); if (dry(p + vec3(0., .01, 0.)) || l > 11.) {' + OFF + '}';
  const rings = wetMesh(card(1100, i => wild(i | 1)), `void main(){ ${SPOT} float R = .012 + .060 * sqrt(f); p.xz += vec2(position.x, position.y * 2. - 1.) * R; vQ = vec2(position.x, position.y * 2. - 1.); vT = f; vA = (1. - f) * smoothstep(11., 6., l) * .80; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`, 'void main(){ float d = length(vQ), w = fwidth(d) + .06; float a = smoothstep(w, 0., abs(d - .84)) + .5 * smoothstep(w, 0., abs(d - .48)) * step(.3, vT); emitGlass(vec3(.72, .82, .98), a * vA); }', 7);
  const crowns = wetMesh(card(1500, wild), `void main(){ ${SPOT} f = min(1., f * 2.2); vec3 s = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); float S = .060 + .045 * seed.z; p += s * position.x * S + vec3(0., position.y * S * 1.5, 0.); vQ = position.xy; vT = f; vA = (1. - f * f) * smoothstep(11., 5., l) * .95; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    'void main(){ float a = 0.; for (int i = -1; i < 2; i++) { float x = float(i) * .55 + .12; vec2 c = vec2(x * (.3 + vT), (1.7 - .5 * abs(x)) * vT - 1.55 * vT * vT + .08); a = max(a, smoothstep(.10, .03, length((vQ - c) * vec2(1., .75)))); } a = max(a, smoothstep(.42, .10, length(vec2(vQ.x, (vQ.y - .02) * 4.))) * (1. - vT) * .8); a = max(a, smoothstep(.07, .0, abs(vQ.x)) * smoothstep(.75 * (1. - vT), 0., vQ.y) * .8); emitGlass(vec3(.80, .88, 1.), a * vA); }', 8);
  // water running off the edges: the bandstand, the porch, the umbrella
  const EDGE = []; for (const q of roofs) if (q.r) for (let i = 0; i < 96; i++) { const a = i / 96 * 6.283 + r() * .03; EDGE.push([q.x + Math.sin(a) * (q.r - .02), q.y - .04, q.z + Math.cos(a) * (q.r - .02), r()]); } else for (let i = 0; i < 34; i++) EDGE.push([q.x + (i / 33 * 2 - 1) * q.hx, q.y - .15, q.z + q.hz, r()]); for (let i = 0; i < 24; i++) EDGE.push([i / 24 * 6.283, -1, 0, r()]);
  const drips = wetMesh(card(EDGE.length, i => EDGE[i]), /* glsl */`
    void main(){ vec3 q = seed.xyz; float per = 1. + seed.w * .7; if (q.y < 0.) { if (uC.w < .3) { ${OFF} } q = uC.xyz + vec3(sin(q.x) * uC.w, -.26, cos(q.x) * uC.w); per *= 1.3; } float T = fract(time / per + seed.w * 17.) * per, y = q.y - 4.9 * T * T; if (y < 0.) { ${OFF} } vec3 p = vec3(q.x + LEAN.x * .5 * (q.y - y), y, q.z + LEAN.y * .5 * (q.y - y)); float l = distance(p, camPosW), L = .025 + .030 * 9.8 * T; vec3 s = normalize(cross(vec3(0., 1., 0.), p - camPosW)); p += s * position.x * max(.0032, .0008 * l) + vec3(0., position.y * L, 0.); vQ = position.xy; vT = 0.; vA = .80 * smoothstep(13., 6., l); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    'void main(){ float a = smoothstep(1., .3, abs(vQ.x)) * smoothstep(1., .3, vQ.y); emitGlass(vec3(.78, .87, 1.), a * vA); }', 8);
  // drops thrown off when the umbrella is shaken
  const spray = wetMesh(card(46, () => [r() * 6.283, .5 + r() * 1.3, .3 + r() * 1.6, r()]), /* glsl */`uniform vec4 burst;
    void main(){ float T = time - burst.w; if (T < 0. || T > .8) { ${OFF} } vec3 p = burst.xyz + vec3(sin(seed.x) * seed.y, seed.z, cos(seed.x) * seed.y) * T - vec3(0., 4.9 * T * T, 0.); if (p.y < .05) { ${OFF} } vec3 s = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); p += s * position.x * .006 + vec3(0., position.y * .018, 0.); vQ = position.xy; vT = 0.; vA = .9 * (1. - T / .8); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`, 'void main(){ emitGlass(vec3(.80, .88, 1.), vA * smoothstep(1., .5, abs(vQ.x))); }', 9); const burst = { value: new THREE.Vector4(0, 0, 0, -9) }; spray.m.material.uniforms = { ...WR, burst };

  let k = 1; const self = { group: G, umbrella: uC.value, burst(p) { burst.value.set(p.x, p.y, p.z, shared.time.value); },
    /** how much of it all to draw: 1 everything, .4 for slow phones */ set(v) { k = v; for (const o of [falling, rings, crowns]) o.m.geometry.instanceCount = Math.round(o.n * v); }, get density() { return k; }, get count() { return [lawn.length, green.length, blooms.length, green3.length]; },
    /** is this spot under the bandstand's roof, or on the porch? */ roofed: (x, z, e = 0) => roofs.some(q => q.r ? Math.hypot(x - q.x, z - q.z) < q.r - .22 + e : Math.abs(x - q.x) < q.hx - .15 + e && Math.abs(z - q.z) < q.hz - .10 + e),
    tick() { const c = shared.camPos.value; for (const p of green3) { const d = Math.max(0, Math.hypot(p.c.x - c.x, p.c.z - c.z) - 2.5); p.m.geometry.instanceCount = Math.ceil(p.n * k * clamp(1.15 - d / 16, .28, 1)); } } };
  return self;
}
