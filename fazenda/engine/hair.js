// Hair. Each head carries a few hundred locks, stored as curves (tools/build_hair.py). Every lock is a little chain with
// weight: it lags behind the head, falls when the head tilts, rests on the scalp, the neck and the scarf, and stirs in the air.
// The single hairs are grown along those chains by the vertex shader, so moving them costs next to nothing.
import * as THREE from 'three';
import { OUT, PAINT } from './ink.js';
import { unpack } from './unpack.js';
import { lookOf } from './looks.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), KIND = { side: 0, fringe: 1, tail: 2, held: 3, wisp: 4 };
// [hairs per lock, segments, half width of a hair in mm, thickness of a lock in mm, waviness in mm, how wide a lock still is at its tip]
const CUT = { wavy: [14, 22, .90, 6, 1.7, .52], bob: [13, 13, .92, 5, 1.0], tail: [11, 13, .85, 4, 2.0], rabo: [14, 20, .90, 6, 1.7, .50], coque: [13, 14, .85, 3.2, 1.0, .60], tranca: [13, 34, .80, 2.6, .5, .80], curto: [13, 13, .88, 5, 1.5, .45], bun: [9, 11, .80, 3, .8], slick: [11, 11, .85, 3.5, .8], sides: [6, 5, .85, 3, 1.4], crop: [5, 5, .90, 3.5, 1.2] };
// How heavy hair is: how firmly it goes back to its shape, how soon it stops, and how much of the movement of the head it follows at once.
const FIRM = { bob: 1.7, curto: 1.5, coque: 1.4 }; // short hair keeps its shape better
const HOLD = 12.5, SETTLE = 17, AIR = .45;
let file = null; const SERENO = ['leta', 'fausto', 'tonico', 'jussara', 'vidal', 'anacleto']; const SERRA = ['aristeu', 'norma', 'heitor', 'olimpia', 'inacio'], BALD = ['custodia', 'zefa'];

const grow = K => /* glsl */`
  attribute vec4 hair; attribute vec3 own; uniform highp sampler2D tNode; uniform mat4 headM; uniform vec3 ctr; uniform vec4 cut; uniform float drawnH;
  varying vec3 vN, vW; varying vec3 vTg; varying float vTone, vZ, vT, vR, vIn, vS;
  vec3 node(int i, int g){ return texelFetch(tNode, ivec2(clamp(i, 0, ${K - 1}), g), 0).xyz; }
  float node4(int i, int g){ return texelFetch(tNode, ivec2(clamp(i, 0, ${K - 1}), g), 0).w; }
  uniform highp sampler3D tCloth; uniform mat4 wear0, wear1; uniform vec3 clothO, clothN; uniform vec4 clothK; // the shape of the clothes: how far any point is from them
  float onCloth = 0.;
  float toCloth(vec3 W){ vec3 a = (wear0 * vec4(W, 1.)).xyz; float u = clamp((a.y - clothK.z) / (clothK.w - clothK.z), 0., 1.); if (u > 0.) a = mix(a, (wear1 * vec4(W, 1.)).xyz, u); vec3 t = ((a - clothO) / clothK.x + .5) / clothN; if (any(lessThan(t, vec3(0.))) || any(greaterThan(t, vec3(1.)))) return 1.; return (texture(tCloth, t.zyx).r * 255. - 128.) * clothK.y; }
  // hair = (which lock, place across it, depth in it, chance), own = (length, width of the lock, tone)
  vec3 grow(float s, float t, vec3 toEye, bool ortho, out vec3 N){
    int g = int(hair.x + .5); float len = own.x, u = t * len * ${K - 1.001}; int i = int(floor(u)); float f = u - float(i); vec3 a = node(i - 1, g), b = node(i, g), c = node(i + 1, g), d = node(i + 2, g);
    if (i == 0) a = 2. * b - c; if (i >= ${K - 2}) d = 2. * c - b;
    vec3 P = .5 * (2. * b + (c - a) * f + (2. * a - 5. * b + 4. * c - d) * f * f + (3. * b - a - 3. * c + d) * f * f * f), T = normalize((c - a) + 2. * f * (2. * a - 5. * b + 4. * c - d) + 3. * f * f * (3. * b - a - 3. * c + d) + vec3(0., -1e-6, 0.));
    vec3 o = P - ctr; o.y = max(o.y, 0.); o -= T * dot(o, T); o = normalize(o + vec3(0., 0., 1e-5)); vec3 sd = cross(T, o); float tl = t * len, stray = step(.955, hair.w), wide = own.y * mix(.85, 1., smoothstep(0., .2, t)) * mix(1., cut.x, tl * tl * tl) * (1. + stray * 1.1);
    float w1 = sin(tl * 7. + hair.w * 40.) * tl, w2 = sin(tl * 11. + hair.w * 91.) * tl; vec3 D = sd * (hair.y * wide + w1 * cut.w) + o * (hair.z * cut.z * (1. - .3 * tl) + (w2 * .8 + stray * 2.2 * tl) * cut.w);
    P += D;
    vec3 W = (headM * vec4(P, 1.)).xyz; if (min(node4(i, g), node4(i + 1, g)) < .045) { // no hair goes into the cloth, anywhere along its length
      float s0 = toCloth(W), room = .0035 + .0045 * (.5 + .5 * hair.z); onCloth = smoothstep(.045, .012, s0); if (s0 < room) { vec3 G = vec3(toCloth(W + vec3(.005, 0., 0.)), toCloth(W + vec3(0., .005, 0.)), toCloth(W + vec3(0., 0., .005))) - s0; W += G / max(length(G), 1e-5) * (room - s0); } }
    vec3 Tw = mat3(headM) * T, O = mat3(headM) * o, S = mat3(headM) * sd, V = ortho ? toEye : normalize(toEye - W); vec3 ax = cross(Tw, V); float q = length(ax); ax = q > .02 ? ax / q : S;
    float hw = cut.y * mix(.55, 1., smoothstep(0., .12, t)) * mix(1., .16, smoothstep(.62, 1., t)) * mix(1., .55, stray); hw = max(hw, 1.15 * distance(cameraPosition, W) * drawnH); vTg = Tw; W += ax * s * hw;
    N = normalize(O * .95 + S * hair.y * .55 + ax * s * .35 + V * .22); vIn = smoothstep(.25, -.35, dot(O, V)); return W; }`;

/** How much of the movement of the head the hair follows at once; js/hero.js raises it for the quick moves of a fight. */
export const HAIR = { drag: .80, inertia: 1 }; // inertia: how much a jerk of the head throws the hair about
export async function growHair(who, fig, shared, dressed = who, style = 'wavy') {
  if (BALD.includes(who)) { const no = () => {}; return { mesh: null, bow: null, look: new THREE.Vector4(), count: 0, guides: 0, step: no, reset: no, rest: no, part: no, share: no, dispose: no }; } // all of it is under the linen
  const { META, DATA } = who === 'iris' ? (await import(`../gen/hair_${dressed}.js`)).HAIR[style] : (await (file ||= import('../gen/hair.js'))).HAIR[who], buf = await unpack(DATA), { n, k: K, lo, hi, at, skull } = META, cut = CUT[META.style], GROW = grow(K);
  const C0 = META.cloth, field = new Int8Array(buf, at[4], C0.n[0] * C0.n[1] * C0.n[2]);
  const u16 = new Uint16Array(buf, at[0], n * K * 3), free = new Uint8Array(buf, at[1], n * K), info = new Uint8Array(buf, at[2], n * 4), [ne, na] = skull.n, rad = Float32Array.from(new Uint8Array(buf, at[3], ne * na), v => v / 255 * .25);
  const rest = new Float32Array(n * K * 3); for (let i = 0; i < rest.length; i++) rest[i] = lo[i % 3] + u16[i] / 65535 * (hi[i % 3] - lo[i % 3]);
  const tex = new Float32Array(n * K * 4), map = new THREE.DataTexture(tex, K, n, THREE.RGBAFormat, THREE.FloatType); const calm = () => { for (let i = 0; i < n * K; i++) { tex[i * 4] = rest[i * 3]; tex[i * 4 + 1] = rest[i * 3 + 1]; tex[i * 4 + 2] = rest[i * 3 + 2]; tex[i * 4 + 3] = still[i]; } map.needsUpdate = true; }, still = new Float32Array(n * K);

  // ---- the hairs ----
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, H = [], O = [];
  const order = [...Array(n).keys()]; for (const i of order) { const kind = info[i * 4 + 2], w = info[i * 4] * 1e-4, m = kind === KIND.wisp ? 2 : w < .006 && kind === KIND.fringe && who === 'iris' ? 9 : Math.max(3, Math.round(cut[0] * clamp(w / .009, .6, 1.2))); for (let j = 0; j < m; j++) { const x = (j + .5) / m * 2 - 1 + (rnd() - .5) * .9 / m; H.push(i, x, (rnd() * 2 - 1) * Math.sqrt(Math.max(0, 1 - x * x * .8)), rnd()); O.push(1 - Math.pow(rnd(), 2.2) * (kind === KIND.held ? .10 : kind === KIND.tail ? .14 : .09), w, info[i * 4 + 1] / 127 * (.86 + .28 * rnd())); } }
  // shuffled, so that a lighter picture can simply draw fewer of them
  const N = O.length / 3, perm = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const HA = new Float32Array(N * 4), OA = new Float32Array(N * 3); perm.forEach((p, i) => { for (let k = 0; k < 4; k++) HA[i * 4 + k] = H[p * 4 + k]; for (let k = 0; k < 3; k++) OA[i * 3 + k] = O[p * 3 + k]; });
  const geo = new THREE.InstancedBufferGeometry(), seg = cut[1], P = [], I = []; for (let i = 0; i <= seg; i++) P.push(-1, i / seg, 0, 1, i / seg, 0); for (let i = 0; i < seg; i++) { const o = i * 2; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex(I); geo.setAttribute('hair', new THREE.InstancedBufferAttribute(HA, 4)); geo.setAttribute('own', new THREE.InstancedBufferAttribute(OA, 3)); geo.instanceCount = N;
  const cloth3 = new THREE.Data3DTexture(Uint8Array.from(field, v => v + 128), C0.n[2], C0.n[1], C0.n[0]); cloth3.format = THREE.RedFormat; cloth3.minFilter = cloth3.magFilter = THREE.LinearFilter; cloth3.unpackAlignment = 1; cloth3.needsUpdate = true;
  const mine = { tCloth: { value: cloth3 }, wear0: { value: new THREE.Matrix4() }, wear1: { value: new THREE.Matrix4() }, clothO: { value: new V3(...C0.o) }, clothN: { value: new V3(...C0.n) }, clothK: { value: new THREE.Vector4(C0.cell, C0.unit, ...C0.y) }, tNode: { value: map }, headM: { value: new THREE.Matrix4() }, ctr: { value: new V3(...skull.c) }, drawnH: shared.dot, cut: { value: new THREE.Vector4(cut[5] || .78, cut[2] * 1e-3, cut[3] * 1e-3, cut[4] * 1e-3) } }, look = lookOf(who, 'hair');
  const mat = new THREE.ShaderMaterial({ lights: true, side: THREE.DoubleSide, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, ...mine, camPosW: shared.camPos, flash: shared.flash, keyDir: fig.own.keyDir, fillUp: fig.own.fillUp, dim: fig.own.dim, warmth: fig.own.warmth, look: { value: new THREE.Vector4(...look) } },
    vertexShader: /* glsl */`
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform vec3 camPosW; ${GROW}
      void main(){ vec3 N; vec3 W = grow(position.x, position.y, camPosW, false, N); vec4 worldPosition = vec4(W, 1.); vec4 mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv; if (onCloth > 0.) { vec4 z = projectionMatrix * vec4(mv.xyz * (1. - .021 * onCloth / max(-mv.z, .1)), 1.); gl_Position.z = z.z / z.w * gl_Position.w; } /* the scarf is drawn a little nearer than it is (figure.js); what lies on it has to be, too */ vec3 transformedNormal = normalize((viewMatrix * vec4(N, 0.)).xyz);
        #include <shadowmap_vertex>
        vN = N; vW = W; vZ = -mv.z; vTone = own.z; vT = position.y * own.x; vR = hair.w; vS = hair.z; }`,
    fragmentShader: /* glsl */`
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT}
      uniform vec4 look; uniform vec3 keyDir, camPosW; uniform float fillUp, warmth, flash, dim; varying vec3 vN, vW, vTg; varying float vTone, vZ, vT, vR, vIn, vS;
      void main(){
        vec3 n = normalize(vN), V = normalize(camPosW - vW), H = normalize(keyDir + V); float sh = max(mix(getShadowMask(), 1., .15), .35), d = dot(n, keyDir), k = smoothstep(-.12, 1., d) * sh, fill = .5 + .5 * dot(n, V), up = .5 + .5 * n.y, fr = 1. - max(dot(n, V), 0.), rim = pow(fr, 3.);
        float ao = mix(.62, 1., smoothstep(-1., .5, vS)) * mix(1., .50, vIn), back = pow(max(dot(n, normalize(vec3(-keyDir.x, .35, -keyDir.z))), 0.), 1.5);
        float L = (.12 + .16 * up + .20 * fill) * ao * fillUp + .66 * k * mix(.6, 1., ao) + .18 * back * ao + flash * .5 * up; L = (L * .9 + .05) * max(dim, .10); if (dim < 0. && fract(sin(dot(floor(gl_FragCoord.xy / 3.), vec2(12.9898, 78.233))) * 43758.5) < -dim - .02) discard;
        float albedo = look.x * vTone * mix(.84, 1.10, vT); float hs = fract(vR * 17.3); vec3 T1 = normalize(vTg + n * (.02 + .16 * hs)), T2 = normalize(vTg - n * (.10 + .20 * hs)); float a1 = dot(T1, H), a2 = dot(T2, H), face = smoothstep(-.25, .45, d); float spec = look.w * (.50 * pow(1. - a1 * a1, 34.) * (.35 + .65 * hs) + .22 * pow(1. - a2 * a2, 9.)) * face * (.35 + sh * .65) * ao;
        float tone = pow(clamp(L * albedo * 1.14 + spec + rim * .10 * up, 0., 1.), .90); emitC(paint(tone, look.z, warmth * mix(.55, 1.25, k)), 0., 1., (viewMatrix * vec4(n, 0.)).xyz, vZ, 1. / 26.);
      }` });
  const depth = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: mine, vertexShader: `${GROW} void main(){ vec3 N; vec3 W = grow(position.x, position.y, vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z), true, N); gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.); }`, fragmentShader: '#include <packing>\nvoid main(){ gl_FragColor = packDepthToRGBA(gl_FragCoord.z); }' });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; mesh.customDepthMaterial = depth; mesh.matrixAutoUpdate = false; fig.root.add(mesh);

  // ---- the movement ----
  const p = new Float32Array(n * K * 3), q = p.slice(), g0 = p.slice(), g1 = p.slice(), len = new Float32Array(n * K), lay = new Float32Array(n * K), loose = new Uint8Array(n * K), [cx, cy, cz] = skull.c, [e0, e1] = skull.el;
  const reach = rad.reduce((a, b) => Math.max(a, b), 0) + .017; // further out than this there is no scalp to touch
  const scalp = (x, y, z, r) => { const e = clamp((Math.asin(clamp(y / r, -1, 1)) - e0) / (e1 - e0), 0, 1) * (ne - 1), a = (Math.atan2(x, z) / (2 * Math.PI) + .5) * na, i = Math.min(ne - 2, e | 0), j = a | 0, u = e - i, v = a - j, j0 = j % na, j1 = (j + 1) % na; return (rad[i * na + j0] * (1 - v) + rad[i * na + j1] * v) * (1 - u) + (rad[(i + 1) * na + j0] * (1 - v) + rad[(i + 1) * na + j1] * v) * u; };
  for (let i = 0; i < n; i++) { const own = .86 + .28 * rnd(); for (let k = 0; k < K; k++) { const c = i * K + k, o = c * 3, x = rest[o] - cx, y = rest[o + 1] - cy, z = rest[o + 2] - cz, r = Math.hypot(x, y, z); lay[c] = clamp(r - scalp(x, y, z, r), -.012, .016); loose[c] = clamp(free[c] * own, 0, 255); if (k) len[c] = Math.hypot(rest[o] - rest[o - 3], rest[o + 1] - rest[o - 2], rest[o + 2] - rest[o - 1]); } }
  // the four locks that hang closest to each one: hair moves in sheets, not one lock at a time
  const near = new Uint16Array(n * 4), mid = i => (i * K + Math.round(K * .6)) * 3; for (let i = 0; i < n; i++) { const L = []; for (let j = 0; j < n; j++) if (j !== i && (info[i * 4 + 2] === 2) === (info[j * 4 + 2] === 2)) L.push([(rest[mid(i)] - rest[mid(j)]) ** 2 + (rest[mid(i) + 1] - rest[mid(j) + 1]) ** 2 + (rest[mid(i) + 2] - rest[mid(j) + 2]) ** 2, j]); L.sort((a, b) => a[0] - b[0]); for (let k = 0; k < 4; k++) near[i * 4 + k] = L[k]?.[1] ?? i; }
  const B = fig.B, kh = fig.kh, A = new V3(), C = new V3(), headInv = new THREE.Matrix4().makeTranslation(...META.head.map(v => -v)), M = new THREE.Matrix4(), DAMP = new Float32Array(256), PULL = new Float32Array(256);
  // neck and shoulders, in world space: [from, to, radius]. Iris has a turtleneck and a scarf there, which the clothes below take care of
  const caps = (who === 'iris' ? [] : [['neck01', 'head', .056 * kh], ['upperarm01.L', 'upperarm01.R', .075 * kh]]).map(([a, b, r]) => ({ a: B[a], b: B[b], r, v: new Float32Array(7), lim: new Float32Array(n * K).fill(-1) }));
  // the clothes: a grid of distances to the cloth that travels with the bones that carry the collar. It answers with the distance and, close by, the way out.
  const [fx, fy, fz] = C0.n, worn = [C0.low, C0.rim].map(L => L.map(([b, w, at]) => ({ b: B[b], w, inv: new THREE.Matrix4().makeTranslation(...at.map(v => -v)) }))), Fs = [new THREE.Matrix4(), new THREE.Matrix4()], T4 = new THREE.Matrix4(), way = new Float32Array(3), room = new Float32Array(n * K);
  // low down the clothes follow the chest, the rim of a collar follows the neck and the head: a, b are the ways into each of the two
  const worldDist = (m, w, x, y, z) => { const X = x - m[12], Y = y - m[13], Z = z - m[14], ly = m[4] * X + m[5] * Y + m[6] * Z; if (ly > C0.y[1] + .045) return 1; const u = clamp((ly - C0.y[0]) / (C0.y[1] - C0.y[0]), 0, 1), v = 1 - u; let a = m[0] * X + m[1] * Y + m[2] * Z, b = ly, c = m[8] * X + m[9] * Y + m[10] * Z;
    if (u > 0) { const X = x - w[12], Y = y - w[13], Z = z - w[14]; a = a * v + (w[0] * X + w[1] * Y + w[2] * Z) * u; b = b * v + (w[4] * X + w[5] * Y + w[6] * Z) * u; c = c * v + (w[8] * X + w[9] * Y + w[10] * Z) * u; } return dist(a, b, c); };
  const dist = (x, y, z) => { x = (x - C0.o[0]) / C0.cell; y = (y - C0.o[1]) / C0.cell; z = (z - C0.o[2]) / C0.cell; if (!(x >= 0 && y >= 0 && z >= 0 && x < fx - 1 && y < fy - 1 && z < fz - 1)) return 1; const i = x | 0, j = y | 0, k = z | 0, u = x - i, v = y - j, w = z - k, o = (i * fy + j) * fz + k, X = fy * fz, D = field;
    const a = (D[o] * (1 - w) + D[o + 1] * w) * (1 - v) + (D[o + fz] * (1 - w) + D[o + fz + 1] * w) * v, b = (D[o + X] * (1 - w) + D[o + X + 1] * w) * (1 - v) + (D[o + X + fz] * (1 - w) + D[o + X + fz + 1] * w) * v; way[0] = b - a; way[1] = (D[o + fz] + D[o + X + fz] + D[o + fz + 1] + D[o + X + fz + 1] - D[o] - D[o + X] - D[o + 1] - D[o + X + 1]) / 4; way[2] = (D[o + 1] + D[o + X + 1] + D[o + fz + 1] + D[o + X + fz + 1] - D[o] - D[o + X] - D[o + fz] - D[o + X + fz]) / 4; return (a * (1 - u) + b * u) * C0.unit; };
  for (let i = 0; i < n * K; i++) room[i] = Math.min(.0085, Math.max(-.02, dist(rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]) - .0005));
  for (let i = 0; i < n * K; i++) still[i] = dist(rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]); calm();
  const rests = !['bob', 'curto'].includes(META.style); // these end above the collar
  const off = new Float32Array(n * K * 3), gone = new Float32Array(n * K * 3), near4 = new Float32Array(n * K).fill(1); let brush = null, ready = false, t = 0, idle = false, lastH = 0;
  const place = out => { const e = M.elements; for (let i = 0; i < n * K; i++) { const o = i * 3, x = rest[o], y = rest[o + 1], z = rest[o + 2]; out[o] = e[0] * x + e[4] * y + e[8] * z + e[12]; out[o + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; out[o + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; } };
  function step(dt, wind) {
    M.multiplyMatrices(B.head.matrixWorld, headInv); mine.headM.value.copy(M);
    Fs.forEach((F, j) => { const m = F.elements; m.fill(0); for (const b of worn[j]) { T4.multiplyMatrices(b.b.matrixWorld, b.inv); for (let i = 0; i < 16; i++) m[i] += T4.elements[i] * b.w; } }); mine.wear0.value.copy(Fs[0]).invert(); mine.wear1.value.copy(Fs[1]).invert();
    if (idle) { if (ready) { calm(); ready = false; } return; }
    if (!ready || dt <= 0) { if (!ready) { place(g1); g0.set(g1); p.set(g1); q.set(g1); off.fill(0); gone.fill(0); ready = true; } return; }
    dt = Math.min(dt, .05); t += dt; g0.set(g1); place(g1); const e = M.elements, S = Math.max(1, Math.ceil(dt / .0175)), h = dt / S, slow = Math.min(1.5, h / (lastH || h)), gx = 9.8 * e[4], gy = 9.8 * e[5] - 9.8, gz = 9.8 * e[6];
    for (let f = 0; f < 256; f++) { const u = f / 255, w = (HOLD + 66 * (1 - u) * (1 - u)) * (FIRM[META.style] || 1); PULL[f] = Math.min(1, w * w * h * h); DAMP[f] = Math.exp(-(SETTLE + 30 * (1 - u) * (1 - u)) * h); }
    lastH = h; if (Math.abs(slow - 1) > .01) for (let i = 0; i < p.length; i++) { q[i] = p[i] - (p[i] - q[i]) * slow; gone[i] *= slow; } /* when time slows down, speeds are measured in smaller steps */
    const m = Fs[0].elements, m1 = Fs[1].elements, DRAG = HAIR.drag, IN = HAIR.inertia;
    for (const c of caps) { c.a.getWorldPosition(A); c.b.getWorldPosition(C).sub(A); c.v.set([A.x, A.y, A.z, C.x, C.y, C.z, 1 / Math.max(1e-6, C.lengthSq())]); }
    const cX = e[0] * cx + e[4] * cy + e[8] * cz + e[12], cY = e[1] * cx + e[5] * cy + e[9] * cz + e[13], cZ = e[2] * cx + e[6] * cy + e[10] * cz + e[14];
    for (let s = 1; s <= S; s++) { const a = s / S, tm = t - dt + a * dt;
      const stiff = Math.min(.92, 700 * h * h), flock = Math.min(.6, 300 * h * h);
      for (let i = 0; i < n; i++) { const c0 = i * K, ph = i * 2.4, gust = .55 + .45 * Math.sin(tm * .83 + rest[c0 * 3] * 9 + rest[c0 * 3 + 2] * 6), wx = AIR * (wind.x * gust + wind.w * Math.sin(tm * 1.9 + ph)), wy = AIR * wind.w * .6 * Math.sin(tm * 1.5 + ph * 1.7), wz = AIR * (wind.z * gust + wind.w * Math.cos(tm * 1.7 + ph * 1.3));
        for (let k = 0; k < K; k++) { const c = c0 + k, o = c * 3, f = loose[c], tx = g0[o] + (g1[o] - g0[o]) * a, ty = g0[o + 1] + (g1[o + 1] - g0[o + 1]) * a, tz = g0[o + 2] + (g1[o + 2] - g0[o + 2]) * a;
          if (!k || f < 6) { p[o] = q[o] = tx; p[o + 1] = q[o + 1] = ty; p[o + 2] = q[o + 2] = tz; continue; }
          const fr = f / 255, hh = h * h * fr, dm = DAMP[f], pl = PULL[f], rx = (g1[o] - g0[o]) / S * DRAG, ry = (g1[o + 1] - g0[o + 1]) / S * DRAG, rz = (g1[o + 2] - g0[o + 2]) / S * DRAG;
          let x = p[o], y = p[o + 1], z = p[o + 2]; const vx = gone[o] + (rx - gone[o]) * IN, vy = gone[o + 1] + (ry - gone[o + 1]) * IN, vz = gone[o + 2] + (rz - gone[o + 2]) * IN; gone[o] = rx; gone[o + 1] = ry; gone[o + 2] = rz; const nx = x + rx + (x - q[o] - vx) * dm + (gx + wx) * hh, ny = y + ry + (y - q[o + 1] - vy) * dm + (gy + wy) * hh, nz = z + rz + (z - q[o + 2] - vz) * dm + (gz + wz) * hh; q[o] = x; q[o + 1] = y; q[o + 2] = z;
          x = nx + (tx - nx) * pl; y = ny + (ty - ny) * pl; z = nz + (tz - nz) * pl;
          if (k > 1) { // a lock bends in one curve: what a point has moved carries on into the next
            const o1 = o - 3, o2 = o - 6, ex = tx + off[o1] * 1.75 - off[o2] * .75, ey = ty + off[o1 + 1] * 1.75 - off[o2 + 1] * .75, ez = tz + off[o1 + 2] * 1.75 - off[o2 + 2] * .75; x += (ex - x) * stiff; y += (ey - y) * stiff; z += (ez - z) * stiff;
            const j = i * 4, a0 = (near[j] * K + k) * 3, a1 = (near[j + 1] * K + k) * 3, a2 = (near[j + 2] * K + k) * 3, a3 = (near[j + 3] * K + k) * 3, m = flock * .25; x += (off[a0] + off[a1] + off[a2] + off[a3]) * m - (x - tx) * flock; y += (off[a0 + 1] + off[a1 + 1] + off[a2 + 1] + off[a3 + 1]) * m - (y - ty) * flock; z += (off[a0 + 2] + off[a1 + 2] + off[a2 + 2] + off[a3 + 2]) * m - (z - tz) * flock; }
          if (info[i * 4 + 2] !== KIND.tail) { const fw = (x - tx) * e[8] + (y - ty) * e[9] + (z - tz) * e[10]; if (fw > .010) { const m = .010 + .016 * (1 - Math.exp((.010 - fw) / .016)) - fw; x += e[8] * m; y += e[9] * m; z += e[10] * m; } } // it may swing back freely, but not across the face
          const lx = p[o - 3], ly = p[o - 2], lz = p[o - 1]; let dx = x - lx, dy = y - ly, dz = z - lz, l = len[c] / (Math.hypot(dx, dy, dz) || 1e-6); x = lx + dx * l; y = ly + dy * l; z = lz + dz * l;
          dx = x - cX; dy = y - cY; dz = z - cZ; const r = Math.hypot(dx, dy, dz); if (r < reach) { const R = scalp(e[0] * dx + e[1] * dy + e[2] * dz, e[4] * dx + e[5] * dy + e[6] * dz, e[8] * dx + e[9] * dy + e[10] * dz, r) + lay[c]; if (r < R) { l = R / r; x = cX + dx * l; y = cY + dy * l; z = cZ + dz * l; } }
          for (const cp of caps) { const v = cp.v, u = clamp(((x - v[0]) * v[3] + (y - v[1]) * v[4] + (z - v[2]) * v[5]) * v[6], 0, 1); dx = x - v[0] - v[3] * u; dy = y - v[1] - v[4] * u; dz = z - v[2] - v[5] * u; const d = Math.hypot(dx, dy, dz) || 1e-6; let L = cp.lim[c]; if (L < 0) L = cp.lim[c] = Math.min(cp.r, d - .002); if (d < L) { l = L / d - 1; x += dx * l; y += dy * l; z += dz * l; } }
          if (brush && k > 1) { const { a, d, r, w } = brush, u = clamp(((x - a.x) * d.x + (y - a.y) * d.y + (z - a.z) * d.z) / brush.l2, 0, 1), s = Math.hypot(x - a.x - d.x * u, y - a.y - d.y * u, z - a.z - d.z * u); if (s < r) { const g = Math.min(r - s, .035); x += w.x * g; y += w.y * g; z += w.z * g; } } // what she holds against her ear goes under none of it
          let ux = x, uy = y, uz = z;
          if (rests) { // on top of the clothes, never through them, and the cloth holds it back a little
            const s = worldDist(m, m1, x, y, z); near4[c] = Math.max(s, room[c]); if (s < room[c]) { const g = Math.min(.03, room[c] - s) / (Math.hypot(way[0], way[1], way[2]) || 1), X = way[0] * g, Y = way[1] * g, Z = way[2] * g; x += m[0] * X + m[4] * Y + m[8] * Z; y += m[1] * X + m[5] * Y + m[9] * Z; z += m[2] * X + m[6] * Y + m[10] * Z; q[o] += (x - rx - q[o]) * .5; q[o + 1] += (y - ry - q[o + 1]) * .5; q[o + 2] += (z - rz - q[o + 2]) * .5; } }
          p[o] = x; p[o + 1] = y; p[o + 2] = z; ux += (x - ux) * .3; uy += (y - uy) * .3; uz += (z - uz) * .3; off[o] = ux - tx; off[o + 1] = uy - ty; off[o + 2] = uz - tz; } } } // the cloth lifts a point, but the rest of the lock still wants to hang
    for (let i = 0; i < n * K; i++) { const o = i * 3, x = p[o] - e[12], y = p[o + 1] - e[13], z = p[o + 2] - e[14]; tex[i * 4] = e[0] * x + e[1] * y + e[2] * z; tex[i * 4 + 1] = e[4] * x + e[5] * y + e[6] * z; tex[i * 4 + 2] = e[8] * x + e[9] * y + e[10] * z; tex[i * 4 + 3] = near4[i]; } map.needsUpdate = true;
  }
  // ---- the ribbon that ties it: round a tail it stays on the head, round a plait it goes where the plait goes ----
  const R = META.ribbon; let bow = null; const bv = new V3(), bq = new THREE.Quaternion(), bm = new THREE.Matrix4(), zz = new V3(0, 0, 1);
  if (R) { bow = new THREE.Mesh(new THREE.TorusGeometry(R.r, R.r * .40, 8, 22), new THREE.ShaderMaterial({ uniforms: { ...PAINT, dim: fig.own.dim, keyDir: fig.own.keyDir, warmth: fig.own.warmth, tone: { value: new THREE.Vector2(.62, 3) } }, vertexShader: 'varying vec3 vN, vV; varying float vZ; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; vV = normalize(-v.xyz); vN = normalMatrix * normal; gl_Position = projectionMatrix * v; }', fragmentShader: `${OUT} uniform float dim, warmth; uniform vec2 tone; uniform vec3 keyDir; varying vec3 vN, vV; varying float vZ; void main(){ vec3 n = normalize(vN), k = normalize((viewMatrix * vec4(keyDir, 0.)).xyz); float d = smoothstep(-.1, 1., dot(n, k)); emit(tone.x * (.34 + .70 * d) * max(dim, .1) + .35 * pow(max(dot(n, normalize(k + vV)), 0.), 24.), 0., tone.y, warmth, 1., n, vZ, .33); }` })); bow.scale.z = R.g < 0 ? 1.5 : 2.2; bow.castShadow = true; bow.frustumCulled = false; bow.matrixAutoUpdate = false; fig.root.add(bow); }
  function tie() { if (!bow) return; bq.setFromUnitVectors(zz, bv.set(...R.ax).normalize()); let at = R.at; if (R.g >= 0) { const o = (R.g * K + Math.floor(R.k)) * 4, f = R.k % 1, m = i => tex[o + i] * (1 - f) + tex[o + 4 + i] * f; at = [m(0), m(1), m(2)]; bv.set(tex[o + 4] - tex[o - 4], tex[o + 5] - tex[o - 3], tex[o + 6] - tex[o - 2]).normalize(); bq.setFromUnitVectors(zz, bv); } bm.compose(bv.set(...at), bq, bow.scale); bow.matrixWorldNeedsUpdate = true; bow.matrix.copy(fig.root.matrixWorld).invert().multiply(mine.headM.value).multiply(bm); }
  return { mesh, bow, look: mat.uniforms.look.value, step(dt, wind) { step(dt, wind); tie(); }, count: N, guides: n, reset() { ready = false; }, /** Far away nobody sees it move. */ rest(v) { idle = v; }, /** Something held against the hair, from a to b, r thick: the locks give way towards w. */ part(a, b, r, w) { if (!a) { brush = null; return; } brush ||= { a: new V3(), d: new V3(), w: new V3() }; brush.a.copy(a); brush.d.subVectors(b, a); brush.l2 = Math.max(1e-6, brush.d.lengthSq()); brush.r = r; brush.w.copy(w).normalize(); }, share(k) { geo.instanceCount = Math.ceil(N * k); mine.cut.value.y = cut[2] * 1e-3 / Math.sqrt(k); }, dispose() { mesh.removeFromParent(); bow?.removeFromParent(); geo.dispose(); mat.dispose(); depth.dispose(); map.dispose(); cloth3.dispose(); } };
}
