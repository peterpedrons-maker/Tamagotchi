// Unpacks a character, builds its skeleton, its cloth/skin material and its expressions.
import * as THREE from 'three';
import { createMask } from './mask.js';
import { OUT, PAINT } from './ink.js';
import { unpack } from './unpack.js';
import { LOOKS, DOUBLES, lookOf } from './looks.js';
const PEOPLE = import.meta.glob(['../gen/*.js', '!../gen/room_*.js', '!../gen/pictures.js', '!../gen/hair*.js']);

const LIGHTER = import.meta.glob('../gen/lod/*.js');
/** Which triangles to draw: 0 all of them, 1 a third, 2 a tenth. Reflections and shadows never need the lot. */
export const DETAIL = { near: 3, far: 14, mirrored: false };
async function lighter(who) { try { const { LOD, DATA } = await LIGHTER[`../gen/lod/${who}.js`](), b = new Uint8Array(await unpack(DATA)), out = {}; for (const [n, L] of Object.entries(LOD)) out[n] = L.map(([count, at]) => { const I = new Uint32Array(count); for (let i = 0, l = 0, p = at; i < count; i++) { let d = 0, s = 0, c; do { c = b[p++]; d |= (c & 127) << s; s += 7; } while (c > 127); l += d & 1 ? -((d + 1) >>> 1) : d >>> 1; I[i] = l; } return I; }); return out; } catch { return {}; } }

const TWINS = new Map(); // passengers who share a body share its points too: the graphics card keeps them once
// How a skirt sits down. Standing, it hangs from bones of its own; on a chair it goes with the legs: over the lap, round the knees and down the shins.
const SEATED = ['position', 'skinIndex', 'skinWeight'];
function seated(geo, META) {
  const n = geo.attributes.position.count, P = Float32Array.from(geo.attributes.position.array), I = Uint8Array.from(geo.attributes.skinIndex.array), Wt = Uint8Array.from(geo.attributes.skinWeight.array), id = b => META.bones.findIndex(q => q[0] === b), rest = b => META.bones[id(b)][2], coat = META.bones.map(b => b[0].startsWith('coat')), st = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const H = rest('upperleg01.L'), K = rest('lowerleg01.L'), F = rest('foot.L'), R = id('root'), T = ['L', 'R'].map(s => id(`upperleg01.${s}`)), S = ['L', 'R'].map(s => id(`lowerleg01.${s}`)); let any = false;
  for (let i = 0; i < n; i++) { let cw = 0; const w = new Map(), put = (b, v) => v > 0 && w.set(b, (w.get(b) || 0) + v); for (let k = 0; k < 4; k++) { const b = I[i * 4 + k], v = Wt[i * 4 + k] / 255; if (coat[b]) cw += v; else put(b, v); } if (cw < .02) continue; any = true;
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], t = st(H[1] + .03, H[1] - .13, y), s = st(K[1] + .06, K[1] - .06, y), l = st(-.07, .07, x), u = Math.max(0, Math.min(1, (H[1] - y) / (H[1] - K[1]))), v = Math.max(0, Math.min(1, (K[1] - y) / (K[1] - F[1]))), lx = (H[0] + (K[0] - H[0]) * u + (F[0] - K[0]) * v) * Math.sign(x), lz = H[2] + (K[2] - H[2]) * u + (F[2] - K[2]) * v;
    put(R, cw * (1 - t)); put(T[0], cw * t * (1 - s) * l); put(T[1], cw * t * (1 - s) * (1 - l)); put(S[0], cw * t * s * l); put(S[1], cw * t * s * (1 - l));
    if (Math.abs(x) > Math.abs(lx)) P[i * 3] = lx + (x - lx) * (1 - t * .45); const dz = z - lz; P[i * 3 + 2] = lz + dz * (1 - t * (dz < 0 ? .48 : .22));
    const L = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = L.reduce((q, e) => q + e[1], 0); let left = 255; for (let k = 0; k < 4; k++) { const e = L[k]; I[i * 4 + k] = e ? e[0] : 0; const q = e ? k === L.length - 1 ? left : Math.min(left, Math.round(e[1] / sum * 255)) : 0; Wt[i * 4 + k] = q; left -= q; } }
  return any && { position: new THREE.BufferAttribute(P, 3), skinIndex: new THREE.BufferAttribute(I, 4), skinWeight: new THREE.BufferAttribute(Wt, 4, true) };
}
export async function loadFigure(who, shared, dressed = who) { // `dressed`: the same person in another outfit
  const file = DOUBLES[dressed]?.as || dressed, [{ META: M0, DATA }, less] = await Promise.all([PEOPLE[`../gen/${file}.js`](), lighter(file)]), META = M0.crowd ? { ...M0 } : M0; META.dressed = file; META.wide = dressed !== who; META.narrow = { iris: [0, .75], iris_trench: [0, 1], iris_saia: [.8, 1], iris_gala: [1, 1], iris_colete: [0, .35] }[dressed] || [0, 0]; META.hem = { iris_trench: .36, iris_saia: .43, iris_gala: .32, iris_japona: .66, iris_colete: .57 }[dressed] ?? .50; META.short = dressed === 'iris_japona'; META.skirt = ['iris_saia', 'iris_gala'].includes(dressed); const buf = await unpack(DATA);
  const bones = META.bones.map(([name]) => { const b = new THREE.Bone(); b.name = name; return b; });
  META.bones.forEach(([, p, h], i) => { const o = p < 0 ? [0, 0, 0] : META.bones[p][2]; bones[i].position.set(h[0] - o[0], h[1] - o[1], h[2] - o[2]); if (p >= 0) bones[p].add(bones[i]); });
  const root = new THREE.Group(); root.add(bones[0]); root.updateMatrixWorld(true); const skeleton = new THREE.Skeleton(bones);
  const id = n => META.bones.findIndex(b => b[0] === n), rest = n => new THREE.Vector3(...META.bones[id(n)][2]);
  const own = { dim: { value: 1 }, seated: { value: 0 }, press: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, -9, 0, 0)) }, warmth: { value: .5 }, keyDir: { value: new THREE.Vector3(.4, .8, .5).normalize() }, fillUp: { value: 1 }, caps: { value: Array.from({ length: 12 }, () => new THREE.Vector4(0, -9, 0, .01)) }, bend: { value: new THREE.Vector4() }, flap: { value: 0 }, shut: { value: 0 }, flow: { value: new THREE.Vector4() }, wrA: { value: new THREE.Vector4() }, wrB: { value: new THREE.Vector4() }, agape: { value: 1 }, crease: { value: new THREE.Vector4() }, breath: { value: 0 }, slackL: { value: new THREE.Vector3() }, slackR: { value: new THREE.Vector3() }, hinge: { value: new THREE.Vector4(rest('upperarm01.L').x * .93, 0, rest('upperarm01.L').y, META.kh) } };
  const uniforms = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...own, ...PAINT, camPosW: shared.camPos, time: shared.time, flash: shared.flash,
    look: { value: META.mats.map(m => { const l = lookOf(dressed, m); return new THREE.Vector4(...l); }) }, face: { value: new THREE.Vector4(...(LOOKS[who]?.face || [.5, 0, 0, 0])) }, lip: { value: new THREE.Vector4(...(LOOKS[who]?.lip || [.70, .30, .28, .5])) },
    armA: { value: rest('upperarm01.L') }, armE: { value: rest('lowerarm01.L') }, armB: { value: rest('wrist.L') }, neckY: { value: rest('neck01').y }, eyeP: { value: rest('eye.L') }, hipY: { value: rest('root').y }, cutOf: { value: new THREE.Vector2(META.wide ? 0 : 1, META.short ? 1.24 : 1) }, /* side seams; how the pockets of a short coat sit */ kneeP: { value: rest('lowerleg01.L') } };
  const buttons = !!META.groups.body?.shut, material = clothMaterial(META, uniforms), depth = depthMaterial(own), snug = buttons ? [clothMaterial(META, uniforms, true), depthMaterial(own, true)] : null, lo = META.lo, hi = META.hi, meshes = {}, skin = clothMaterial(META, uniforms, false, true); let mask = null;
  for (const [name, g] of Object.entries(META.groups)) {
    const geo = new THREE.BufferGeometry(), p = new Uint16Array(buf, g.pos, g.n * 3), pos = new Float32Array(g.n * 3); for (let i = 0; i < g.n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = lo[k] + p[i * 3 + k] / 65535 * (hi[k] - lo[k]);
    const at = (n, A, off, s, norm) => geo.setAttribute(n, new THREE.BufferAttribute(new A(buf, off, g.n * s), s, norm)); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); at('normal', Int8Array, g.nor, 4, true); at('skinIndex', Uint8Array, g.bi, 4); at('skinWeight', Uint8Array, g.bw, 4, true); at('att', Uint8Array, g.att, 4); at('ext', Uint8Array, g.ext, 4, true);
    geo.setIndex(new THREE.BufferAttribute(new (g.big ? Uint32Array : Uint16Array)(buf, g.idx, g.t * 3), 1));
    if (g.shut !== undefined) { const m = new Int16Array(buf, g.shut, g.n * 3), a = new Float32Array(g.n * 3); for (let i = 0; i < a.length; i++) a[i] = m[i] / 32767 * g.sscale; geo.setAttribute('shutP', new THREE.BufferAttribute(a, 3)); at('shutN', Int8Array, g.shutn, 4, true); }
    if (META.crowd) { const k = file + name, T = TWINS.get(k); if (T) for (const n of ['position', 'normal', 'skinIndex', 'skinWeight', 'att', 'ext']) geo.setAttribute(n, T[n]); else TWINS.set(k, { ...geo.attributes }); }
    if (g.morph) mask = createMask(geo, META.morphs, g.morph, buf, META.mats.indexOf('skin'));
    // the triangles, level by level (whole, a third, a tenth) and in each level by what they are made of
    const all = geo.index.array, L = [all, ...(less[name] || [])], A = geo.attributes.att.array, kind = META.mats.map(stuffOf), I = new all.constructor(L.reduce((n, x) => n + x.length, 0)), part = []; let o = 0;
    for (const x of L) { const P = [o]; for (let k = 0; k < 3; k++) { for (let i = 0; i < x.length; i += 3) if (kind[A[x[i] * 4 + 1]] === k) { I[o++] = x[i]; I[o++] = x[i + 1]; I[o++] = x[i + 2]; } P.push(o); } part.push(P); }
    geo.setIndex(new THREE.BufferAttribute(I, 1)); const use = NAMES.map((n, k) => k).filter(k => part.some(P => P[k + 1] > P[k])); use.forEach((k, i) => geo.addGroup(part[0][k], part[0][k + 1] - part[0][k], i));
    const level = l => { const P = part[Math.min(l, part.length - 1)]; use.forEach((k, i) => { geo.groups[i].start = P[k]; geo.groups[i].count = P[k + 1] - P[k]; }); }, whole = l => { const P = part[Math.min(l, part.length - 1)]; geo.groups.forEach((q, i) => { q.start = P[0]; q.count = i ? 0 : P[3] - P[0]; }); };
    const own2 = g.shut !== undefined, kinds = own2 ? snug[0] : g.morph ? skin : material, m = new THREE.SkinnedMesh(geo, use.map(k => kinds[k])); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.customDepthMaterial = own2 ? snug[1] : depth; m.onBeforeRender = (r, s, cam) => { const e = cam.matrixWorld.elements, w = bones[0].matrixWorld.elements, d = Math.hypot(e[12] - w[12], e[14] - w[14]) * (cam.fov ? cam.fov / 50 : 1) * (META.crowd ? name === 'head' ? 1.6 : 2.2 : 1); level(DETAIL.mirrored ? 2 : d < DETAIL.near ? 0 : d < DETAIL.far ? 1 : 2); }; m.onBeforeShadow = () => whole(DETAIL.near && !META.crowd ? 1 : 2); m.bind(skeleton, new THREE.Matrix4()); root.add(m); meshes[name] = m;
  }
  const eyes = META.eyes.map(e => { const s = new THREE.Mesh(new THREE.SphereGeometry(e.r, 28, 20), eyeMaterial(shared, own, LOOKS[who]?.iris)); const h = META.bones[e.bone][2]; s.position.set(e.c[0] - h[0], e.c[1] - h[1], e.c[2] - h[2]); bones[e.bone].add(s); return s; });
  const B = Object.fromEntries(bones.map(b => [b.name, b]));
  // a sleeve and its cuff belong to the forearm; the hand turns inside them
  { const g = meshes.body.geometry, A = g.attributes.att.array, E = g.attributes.ext.array, I = g.attributes.skinIndex; if (!g.userData.cuffed && !I.cuffed) { I.cuffed = true; const to = META.bones.map((b, i) => { const m = /^(wrist|metacarpal|finger).*\.([LR])$/.exec(b[0]); return m ? META.bones.findIndex(c => c[0] === 'lowerarm01.' + m[2]) : i; }), bare = META.mats.map(m => /skin|glove|metal|leather|gem|glass/.test(m)); for (let i = 0; i < I.count; i++) if (E[i * 4 + 3] > 127 && !bare[A[i * 4 + 1]]) for (let k = 0; k < 4; k++) I.array[i * 4 + k] = to[I.array[i * 4 + k]]; I.needsUpdate = true; } }
  // legs and forearms push the hanging cloth away, vertex by vertex
  const capB = [['upperleg01', 'lowerleg01', .094, .074], ['lowerleg01', 'foot', .074, .062], ['lowerarm01', 'wrist', .052, .040]], tmp = new THREE.Vector3();
  function capsules() { let k = 0; const kh = META.kh; for (const s of ['L', 'R']) for (const [a, b, r0, r1] of capB) { B[`${a}.${s}`].getWorldPosition(tmp); own.caps.value[k++].set(tmp.x, tmp.y, tmp.z, r0 * kh); B[`${b}.${s}`].getWorldPosition(tmp); own.caps.value[k++].set(tmp.x, tmp.y, tmp.z, r1 * kh); } }
  let sat = false; const ways = {};
  const sit = on => { if (on === sat || !META.bones.some(b => b[0].startsWith('coat'))) return; sat = on; own.seated.value = on ? 1 : 0; for (const [name, m] of Object.entries(meshes)) { if (name === 'head') continue; const g = m.geometry, k = file + name + ':sit'; ways[name] ||= { up: Object.fromEntries(SEATED.map(n => [n, g.attributes[n]])), down: TWINS.get(k) || seated(g, META) }; if (META.crowd && !TWINS.has(k)) TWINS.set(k, ways[name].down); const A = on ? ways[name].down : ways[name].up; if (A) for (const n of SEATED) g.setAttribute(n, A[n]); } };
  return { sit, file, crowd: !!META.crowd, look: uniforms.look, who, root, material, bones, skeleton, meshes, eyes, META, id, rest, B, own, capsules, mask, morph: (n, v) => mask?.set(n, v), kh: META.kh, /** How much the clothes hold the legs back: 0 (free) to 1. */ get tight() { return Math.max(META.narrow[0], META.narrow[1] * own.shut.value); },
    dispose() { root.removeFromParent(); for (const m of Object.values(meshes)) { m.geometry.dispose(); m.material.forEach(q => q.dispose()); m.customDepthMaterial?.dispose(); } skeleton.dispose(); } };
}

// The left front of the coat turns on a line down the side of the body, like a door made of cloth.
// flow = [angle of the hem, which trails the hand; ripple size; ripple phase; how far the free edge drags behind]
const FLAP = /* glsl */`uniform float flap; uniform vec4 hinge, flow; attribute vec4 ext; attribute vec4 att;
      float leaf(vec3 p){ if (ext.z < .5 || ext.w > .5 || p.x < .004 || int(att.y + .5) == M_SCARF_) return 0.; float a = atan(p.x, p.z + .02); return smoothstep(1.42, 1.02, a) * smoothstep(hinge.z + .05 * hinge.w, hinge.z - .27 * hinge.w, p.y) * smoothstep(0., .05, p.z + max(0., p.x - .09) * 2.); } /* the last factor leaves the back alone */
      void swing(inout vec3 p, inout vec3 n, float k){ vec2 q = p.xz - hinge.xy; float low = smoothstep(1.04, .60, p.y / hinge.w), r = clamp(length(q) / (.26 * hinge.w), 0., 1.2); float t = -(mix(flap, flow.x, low) - flow.w * r * r * (.35 + .65 * low)) * k, c = cos(t), s = sin(t); p.xz = hinge.xy + vec2(c * q.x - s * q.y, s * q.x + c * q.y); n.xz = vec2(c * n.x - s * n.z, s * n.x + c * n.z); p.z += .035 * k * sin(min(flap, 1.6)) * sin(p.y * 15.) * hinge.w * .5; float w = p.y * 13. / hinge.w - r * 2.2 - flow.z, h = flow.y * r * k * (.35 + .65 * low); p.z += h * sin(w); n = normalize(n - vec3(0., h * 13. * cos(w) * n.z, 0.)); }`;
const SNUG = 'uniform float shut; attribute vec3 shutP; attribute vec4 shutN;';
function depthMaterial(own, snug = false) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = o => { o.uniforms.flap = own.flap; o.uniforms.hinge = own.hinge; o.uniforms.flow = own.flow; o.uniforms.shut = own.shut; o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\n' + FLAP.replace('M_SCARF_', '6') + (snug ? SNUG : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (snug ? 'transformed += shutP * shut; { int mt = int(att.y + .5); if (ext.z < .5 && mt != 6 && mt != 0) transformed.xz *= 1. - .30 * shut * smoothstep(.50, .62, position.y / hinge.w) * smoothstep(1.24, 1.16, position.y / hinge.w) * smoothstep(.26, .20, abs(position.x)); } /* what the closed coat covers casts no shadow on it */' : '') + '{ float k = leaf(position); vec3 n0 = vec3(0.); if (k > 0. && flap > .001) swing(transformed, n0, k); }'); }; if (snug) m.customProgramCacheKey = () => 'snug'; return m;
}

// What people are made of, in three small drawing programs instead of a very large one: Windows takes long to prepare a large one.
const STUFF = { skin: ['skin', 'mouth', 'lash', 'brow'], small: ['hair', 'whisker', 'leather', 'sole', 'metal', 'button', 'ink', 'lace'] }, NAMES = ['skin', 'small', 'cloth'], stuffOf = m => STUFF.skin.includes(m) ? 0 : STUFF.small.includes(m) ? 1 : 2;
/** Leaves out the fabrics where there are none, and settles beforehand every question about a material this program never meets. */
const only = (src, k) => (k === 2 ? src : src.replace(/\/\/\[fabric[\s\S]*?\/\/\]/g, '')).replace(/m (==|!=) M_(\w+)/g, (q, op, m) => stuffOf(m.toLowerCase()) === k ? q : op === '==' ? 'false' : 'true');

function clothMaterial(META, uniforms, snug = false, face = false) { return NAMES.map((n, k) => stuffMaterial(META, uniforms, snug, face, k)); }
function stuffMaterial(META, uniforms, snug, face, stuff) {
  const IDS = META.mats.map((m, i) => `#define M_${m.toUpperCase()} ${i}`).join('\n'), D = IDS + `\n#define LEGS ${{ iris_saia: '.36', iris_gala: '.17' }[META.dressed] || '0.'}` + `\n#define HEM ${META.hem.toFixed(2)}` + (META.skirt ? '\n#define WORN_SKIRT' : '') + (/^iris/.test(META.dressed) ? '' : '\n#define COAT_FRONT') + `\n#define TROUSER ${/^iris/.test(META.dressed) ? '.020' : '.042'}`;
  return new THREE.ShaderMaterial({
    name: 'person_' + NAMES[stuff], lights: true, side: THREE.DoubleSide, uniforms,
    vertexShader: /* glsl */`
      ${D}
      #include <common>
      ${face ? 'attribute vec3 mP, mN;' : ''} uniform float breath; uniform vec3 slackL, slackR, armA; uniform float neckY, hipY;
      #include <skinning_pars_vertex>
      #include <shadowmap_pars_vertex>
      uniform vec4 caps[12], press[4]; uniform float seated; uniform vec4 bend; uniform vec3 armE, kneeP; ${FLAP.replace('M_SCARF_', 'M_SCARF')} ${snug ? SNUG : ''} varying float vLeaf; varying vec3 vRest, vN, vW, vRN; varying float vTone, vAO, vZ, vNail, vCover; flat varying float vMat; varying vec2 vPart;
      void main(){
        #include <beginnormal_vertex>
        ${snug ? 'objectNormal = normalize(mix(objectNormal, shutN.xyz, shut));' : ''}${face ? 'objectNormal = normalize(objectNormal + mN);' : ''}
        float kLeaf = leaf(position); vLeaf = kLeaf * step(.001, flap); vec3 pLeaf = position; if (vLeaf > 0.) swing(pLeaf, objectNormal, kLeaf);
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        ${face ? 'transformed += mP;' : `{ // the chest fills with air and lifts all that lies on it
          float bw = smoothstep(hipY + .06, armA.y - .16, position.y) * smoothstep(armA.y + .05, armA.y - .10, position.y) * smoothstep(armA.x * 1.02, armA.x * .80, abs(position.x)); transformed += normalize(vec3(position.x * .7, .02, position.z - .05)) * bw * breath * (position.z > .05 ? .0085 : .0040); }`}
        ${snug ? 'transformed += shutP * shut;' : ''}
        if (vLeaf > 0.) transformed = pLeaf;
        // folds that appear when an elbow or a knee bends
        int mt = int(att.y + .5); vec3 rq = vec3(abs(position.x), position.yz);
        if (ext.w > .5 && mt != M_HAIR) { vec3 e = rq - armE; float b = position.x > 0. ? bend.x : bend.y; float w = exp(-dot(e, e) / .0052) * b; transformed += normal * w * .0085 * sin(e.y * 150. + e.z * 40. + e.x * 30.); }
        else if (mt == M_TROUSERS) { vec3 e = rq - kneeP; float b = position.x > 0. ? bend.z : bend.w; float w = exp(-dot(e, e) / .0100) * b; transformed += normal * w * .0085 * sin(e.y * 115. + e.x * 40.); }
        #include <skinning_vertex>
        vec4 wp = modelMatrix * vec4(transformed, 1.);
        // a skirt, or a coat that is buttoned: a leg that steps forward carries the cloth in front of it, however far it goes
        float carry = ${snug ? 'ext.z > .5 ? shut : ' : ''}0.;
        #ifdef WORN_SKIRT
        if (mt == M_SKIRT || mt == M_DRESS) carry = 1.;
        #endif
        #ifdef WORN_SKIRT
        float low = ext.y * smoothstep(.80, .68, position.y / hinge.w);
        #else
        float low = ext.y;
        #endif
        #ifdef COAT_FRONT
        if (ext.z > .5 && ext.w < .5) { float hi = position.y / hinge.w; carry = smoothstep(.0, .05, position.z - .035 * smoothstep(.54, .64, hi)) * smoothstep(.80, .72, hi); low = mix(low, smoothstep(.0, .45, low), carry); } // the front of a coat goes ahead of the knee, never through it
        #endif
        if (carry * low > .004) { vec3 rs = position${snug ? ' + shutP * shut' : ''};
          vec3 g = normalize((modelMatrix * vec4(rs.x, 0., rs.z - .03, 0.)).xyz); float mv = 0.; for (int i = 0; i < 5; i++) { if (i == 2 || seated > .5 && (i == 1 || i == 4)) continue; /* a forearm; and on a chair the cloth hangs from the knees */ vec4 A = caps[i * 2], C = caps[i * 2 + 1]; vec3 d = C.xyz - A.xyz; float t = clamp(dot(wp.xyz - A.xyz, d) / dot(d, d), 0., 1.); vec3 o = wp.xyz - A.xyz - d * t; float r = mix(A.w, C.w, t) + (mt == M_COAT ? TROUSER : ext.z > .5 ? TROUSER + .007 : .006), b = dot(o, g), q = length(o - g * b), s = sqrt(max(r * r - q * q, 0.)) - b; mv = max(mv, min(s, .5) * smoothstep(r * 2.8, r * .95, q)); }
          wp.xyz += g * max(mv, 0.) * low * carry;
          // somebody else's legs, in a dance: the skirt gives way to them
          for (int i = 0; i < 2; i++) { vec4 A = press[i * 2], C = press[i * 2 + 1]; if (A.w < .001) continue; vec3 d = C.xyz - A.xyz; float t = clamp(dot(wp.xyz - A.xyz, d) / dot(d, d), 0., 1.); vec3 o = wp.xyz - A.xyz - d * t; float l = length(o), r = mix(A.w, C.w, t); if (l < r) wp.xyz -= g * (sqrt(max(r * r - l * l, 0.)) * .9 + (r - l) * .5) * low * carry; } }
        if (low * (1. - carry) > .004) for (int i = 0; i < 6; i++) { vec4 A = caps[i * 2], C = caps[i * 2 + 1]; vec3 d = C.xyz - A.xyz; float t = clamp(dot(wp.xyz - A.xyz, d) / dot(d, d), 0., 1.); vec3 o = wp.xyz - A.xyz - d * t; float l = length(o), r = mix(A.w, C.w, t) + (mt == M_COAT || mt == M_DRESS || mt == M_SKIRT ? 0. : .006); if (l < r + .03) { float k = l < r - .03 ? r - l : (r + .03 - l) * (r + .03 - l) / .12; wp.xyz += o / max(l, 1e-4) * k * low * (1. - carry); } }
        // a sleeve hangs from the arm inside it and swings a little late: only the side it hangs to moves away from the arm
        if (ext.w > .5 && mt != M_HAIR && mt != M_SKIN) { vec3 S = position.x > 0. ? slackL : slackR; float ln = length(S); if (ln > .0004) { vec3 nw = normalize((vec4(transformedNormal, 0.) * viewMatrix).xyz); float t = distance(rq, armA); wp.xyz += S * max(0., dot(nw, S / ln)) * smoothstep(.06, .20, t) * (1. - .55 * smoothstep(.03, .0, abs(t - .235))) * smoothstep(.40, .12, ext.x); } }
        vec4 mvPosition = viewMatrix * wp; vec4 worldPosition = wp; gl_Position = projectionMatrix * mvPosition;
        #include <shadowmap_vertex>
        vRest = position; vRN = normal.xyz; vN = (vec4(transformedNormal, 0.) * viewMatrix).xyz; vW = wp.xyz; vTone = att.x / 127.; vMat = att.y; vAO = mix(.42, 1., ${snug ? 'mix(att.z / 255., shutN.w, shut)' : 'att.z / 255.'}); vNail = att.w / 255.; vZ = -mvPosition.z; vCover = ext.x; vPart = ext.zw;
        // whatever lies under another layer is sunk in depth only, so it can never win over the cloth above it
        bool outer = ext.z > .5 && mt != M_VEST && mt != M_DRESS && mt != M_SKIRT; float b = outer ? 0. : .024 * (mt == M_SKIN ? smoothstep(.35, .85, ext.x) : smoothstep(.12, .75, ext.x)) * (mt == M_VEST ? .4 : mt == M_COAT ? 0. : 1.); if (mt == M_SCARF) b = -.018; if (LEGS > 0. && (mt == M_TROUSERS || mt == M_SKIN) && position.y < .62 * hinge.w && position.y > LEGS * hinge.w) b += .035; if (ext.w > .5 && position.x > 0. && mt != M_SKIN) b += .13 * smoothstep(.45, 1.2, flap) * (mt == M_SWEATER ? smoothstep(armA.x * .92, armA.x * 1.1, position.x) : 1.); /* the sleeve that holds the coat open stays behind its lining */ ${snug ? 'if (!outer && mt != M_SCARF && (mt != M_SKIN || position.y < .6 * hinge.w) && !(mt == M_METAL && abs(position.x) > .12)) b += mix(.12, .05, smoothstep(.80, .95, position.y / hinge.w)) * shut * smoothstep(HEM, HEM + .05, position.y / hinge.w) * smoothstep(1.24, 1.16, position.y / hinge.w) * smoothstep(.27, .22, abs(position.x)); if ((mt == M_TRIM || mt == M_SATIN && ext.z > .5) && ext.w < .5) b += .08 * shut * smoothstep(1.175, 1.160, position.y / hinge.w) * smoothstep(.13, .10, abs(position.x)) * smoothstep(.0, .04, position.z);  /* buttoned up, the lapels end where they cross */ ' : ''} if (b != 0.) { vec4 q = projectionMatrix * vec4(mvPosition.xyz * (1. + b / max(vZ, .1)), 1.); gl_Position.z = q.z / q.w * gl_Position.w; }
      }`,
    fragmentShader: only(/* glsl */`
      ${IDS}
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT}
      uniform vec4 look[${META.mats.length}]; uniform vec3 keyDir, camPosW, armA, armE, armB, eyeP, kneeP; uniform float agape; uniform vec4 bend, crease, wrA, wrB; uniform vec4 face, lip; uniform vec2 cutOf; uniform float time, neckY, hipY, warmth, flash, fillUp, dim;
      varying float vLeaf; uniform float flap; varying vec3 vRest, vN, vW, vRN; varying float vTone, vAO, vZ, vNail, vCover; flat varying float vMat; varying vec2 vPart;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      float stripe(float x, float w){ float f = abs(fract(x) - .5) * 2.; float a = fwidth(x) * 2.; return a > 1.2 ? 0. : smoothstep(w + a, w - a, 1. - f) * smoothstep(1.2, .5, a); }
      vec2 clothUV(vec3 p, out float arm){
        vec3 q = vec3(abs(p.x), p.yz), d = normalize(armB - armA); vec3 r = q - armA; float t = dot(r, d); vec3 o = r - d * t; arm = vPart.y > .5 && q.x > armA.x * .8 && t > .0 ? 1. : 0.;
        if (arm > .5) return vec2(atan(o.x, o.z) * .055, t);
        if (p.y < hipY - .06 && vPart.x < .5) { float c = kneeP.x; return vec2(atan(p.x - sign(p.x) * c, p.z - .02) * .07, p.y); }
        return vec2(atan(p.x, p.z - .03) * .15, p.y);
      }
      // returns (thread darkness, thread slope for the light)
      vec2 weave(int w, vec2 uv, float near){
        if (w == 1) { float z = uv.x * 52.; float s = (uv.y * 140.) + (step(.5, fract(z * .5)) * 2. - 1.) * fract(z) * 2.4; return vec2(stripe(s, .40) * .36 + .10 * hash(floor(uv * 900.)), stripe(s + .25, .4)); }
        if (w == 2) { float s = (uv.x + uv.y * .9) * 175.; return vec2(stripe(s, .38) * .20 + .05 * vnoise(uv * 420.), stripe(s + .25, .4)); }
        if (w == 3) { float rib = uv.x * 95.; float c = abs(fract(rib) - .5) * 2.; float v = stripe(uv.y * 105. + c * .9, .32), far = smoothstep(.42, .16, fwidth(uv.x * 95.) < .5 ? fwidth(uv.x * 95.) : .5) * smoothstep(.45, .18, fwidth(uv.y) * 105.); return vec2(mix(.13, v * .30 + smoothstep(.75, 1., c) * .30, far), mix(.5, c, far)); }
        if (w == 4) { return vec2(.05 * stripe(uv.x * 380., .4) + .05 * stripe(uv.y * 380., .4) + .04 * vnoise(uv * 60.), 0.); }
        if (w == 5) { return vec2(.12 * vnoise(uv * 260.) + .10 * vnoise(uv * vec2(70., 18.)), 0.); }
        if (w == 6) { return vec2(.05 * stripe(uv.y * 420., .4), 0.); }
        if (w == 7) { float s = stripe(uv.x * 46., .12); return vec2(-.55 * s + .06 * stripe((uv.x + uv.y) * 190., .4), 0.); }
        if (w == 8) { return vec2(.16 * vnoise(uv * 330.) + .10 * vnoise(uv * 90.), 0.); }
        if (w == 9) { return vec2(.10 * vnoise(uv * vec2(420., 90.)), 0.); }
        if (w == 10) { return vec2(.30 * vnoise(uv * vec2(330., 90.)) + .22 * vnoise(uv * vec2(120., 40.)), 0.); }
        if (w == 11) { float a = stripe(uv.x * 11., .34), b = stripe(uv.y * 11., .34), a2 = stripe(uv.x * 11. + .28, .05), b2 = stripe(uv.y * 11. + .28, .05); return vec2(.26 * a + .26 * b - .30 * max(a2, b2) + .06 * stripe((uv.x + uv.y) * 200., .4), 0.); }
        if (w == 12) { float a = stripe(uv.x * 21., .40), b = stripe(uv.x * 21. + .5, .05); return vec2(-.85 * a + .30 * b + .05 * vnoise(uv * 260.), 0.); } // flannel for the night
        return vec2(0.);
      }
      // folds the body pulls into its clothes: from the armpit when an arm goes up, across the waist when it turns, over the belly when it sinks
      float folds(vec3 p){
        float s = p.x > 0. ? 1. : -1., up = p.x > 0. ? crease.x : crease.y; vec2 r = vec2(abs(p.x) - armA.x * .90, p.y - armA.y + .095); float d = length(r), a = atan(r.y, -r.x), h = 0., w = vnoise(p.xy * 21. + 3.);
        h += up * .0050 * sin(a * 7.5 + w * 2.6 + (p.z > .04 ? 0. : 1.7)) * smoothstep(.015, .06, d) * smoothstep(.23, .07, d) * smoothstep(.02, -.02, r.x);
        h += crease.z * .0036 * sin((p.y * .9 + p.x * .75) * 88. + w * 3.) * smoothstep(hipY - .02, hipY + .06, p.y) * smoothstep(hipY + .22, hipY + .10, p.y);
        h += crease.w * .0034 * sin(p.y * 118. + w * 3. + p.x * 6.) * smoothstep(hipY - .02, hipY + .05, p.y) * smoothstep(hipY + .24, hipY + .12, p.y) * smoothstep(.0, .06, p.z);
        return h;
      }
      float sleeveFolds(vec3 p, float t, float a){ float b = p.x > 0. ? crease.x : crease.y; return b * .0030 * sin(t * 105. + a * 1.6 + vnoise(vec2(a * 2., t * 20.)) * 2.4) * smoothstep(.02, .06, t) * smoothstep(.17, .09, t); }
      float line(float d, float w){ float a = fwidth(d) * 1.1; return smoothstep(w + a, w * .25, abs(d)); }
      void main(){
        if (dim > 0. && dim < .025) { /* only the arms: a hand out of the dark */ vec3 q = vec3(abs(vRest.x), vRest.yz) - armA, d = normalize(armB - armA); float t = dot(q, d); if (t < .03 || length(q - d * t) > .17) discard; }
        int m = int(vMat + .5); vec4 lk = look[m]; vec3 n = normalize(vN), V = normalize(camPosW - vW); bool inside = !gl_FrontFacing && vPart.y < .5 && m != M_SATIN; vec3 ar = vec3(abs(vRest.x), vRest.yz); if (!gl_FrontFacing && vLeaf < .02 && (m == M_COAT || m == M_TRIM) && (distance(ar, armA) < (vPart.y > .5 ? .30 : .17) || vPart.y < .5 && ar.x > armA.x * .82 && ar.y > armA.y - .32)) discard; if (vLeaf > .02 && flap > .35 && (m == M_BUTTON || m == M_METAL || (m == M_TRIM || m == M_LACE) && atan(vRest.x, vRest.z + .02) > .50)) discard; if (m == M_INK && flap > .02 && vRest.x > .0 && vRest.y < armA.y - .10 && vPart.y < .5) discard; if (flap > 1.1 && vPart.y > .5 && vRest.x > (m == M_SWEATER ? armA.x * .97 : 0.) && m != M_SKIN && m != M_INK && distance(ar, armA) > .035 && distance(ar, armA) < .24) discard; if (dot(n, V) < 0.) n = -n; float arm; vec2 uv = clothUV(vRest, arm); float near = smoothstep(3.6, 1.0, vZ); int wv = int(lk.y + .5);
        //[fabric
        float hf = vZ > 6. ? 0. : arm > .5 ? sleeveFolds(vRest, uv.y, uv.x * 18.) : m == M_TROUSERS || m == M_FELT || vRest.y > neckY ? 0. : folds(vRest); vec3 px = dFdx(vW), py = dFdy(vW); vec2 dh = vec2(dFdx(hf), dFdy(hf));
        if (dot(dh, dh) > 0.) { vec3 r1 = cross(py, n), r2 = cross(n, px); float dt = dot(px, r1); vec3 g = sign(dt) * (dh.x * r1 + dh.y * r2); g *= min(1., .9 * abs(dt) / max(length(g), 1e-9)); n = normalize(abs(dt) * n - g); }
        if (wv != 6) { // hand of the fabric: soft irregular surface, plus creases where the joints fold
          float e = .0035; float f0 = vnoise(uv * vec2(34., 26.)) + .5 * vnoise(uv * vec2(78., 60.)), fx = vnoise((uv + vec2(e, 0.)) * vec2(34., 26.)) + .5 * vnoise((uv + vec2(e, 0.)) * vec2(78., 60.)), fy = vnoise((uv + vec2(0., e)) * vec2(34., 26.)) + .5 * vnoise((uv + vec2(0., e)) * vec2(78., 60.));
          vec3 up = normalize(vec3(0., 1., 0.) - n * n.y), sd = cross(up, n); n = normalize(n - (sd * (fx - f0) + up * (fy - f0)) * (wv == 4 ? .34 : .22) * near);
        }
        //]
        float sh = getShadowMask(), ao = vAO; if (m == M_HAIR) { ao = max(ao, .74); sh = max(sh, .35); } if (m == M_COAT && vPart.y < .5) { float under = smoothstep(.15, .5, vCover); ao = mix(ao, .9, under); sh = mix(sh, 1., under * .75); } // the coat under a sleeve reads as that sleeve
        sh = mix(sh, 1., m == M_SKIN ? .40 : .15); float d = dot(n, keyDir); float k = smoothstep(-.12, 1., d) * sh; float fill = .5 + .5 * dot(n, V), up = .5 + .5 * n.y; vec3 H = normalize(keyDir + V); float nh = max(dot(n, H), 0.), fr = 1. - max(dot(n, V), 0.), rim = pow(fr, 3.);
        float back = pow(max(dot(n, normalize(vec3(-keyDir.x, .35, -keyDir.z))), 0.), 1.5);
        float L = (.12 + .16 * up + .20 * fill) * ao * fillUp + .66 * k * mix(.6, 1., ao) + .18 * back * ao + flash * .5 * up; L *= max(dim, dim > 0. ? .02 : .10); if (dim < 0. && fract(sin(dot(floor(gl_FragCoord.xy / 3.), vec2(12.9898, 78.233))) * 43758.5) < -dim - .02) discard; float albedo = lk.x * vTone, spec = 0., ink = 0.; float ramp = lk.z; 
        vec3 tint = vec3(1.); vec4 over = vec4(0.);
        if (m == M_SKIN && vRest.y > eyeP.y - .13) { // the face: lips, blush, shaved cheeks, lids
          vec2 f = vec2(abs(vRest.x) - eyeP.x, vRest.y - eyeP.y); float front = smoothstep(eyeP.z - .055, eyeP.z - .015, vRest.z);
          float cheek = exp(-pow((f.x - .014) / .020, 2.) - pow((f.y + .036) / .017, 2.)), nose = exp(-pow(vRest.x / .013, 2.) - pow((f.y + .040) / .012, 2.)) * .7, ear = smoothstep(eyeP.x + .036, eyeP.x + .046, abs(vRest.x)) * .5; float bl = max(max(cheek, nose) * front, ear) * face.x; tint = mix(tint, vec3(1.02, .76, .74), bl);
          float jaw = smoothstep(-.036, -.054, f.y) * smoothstep(-.112, -.086, f.y) * smoothstep(eyeP.z - .115, eyeP.z - .055, vRest.z); tint = mix(tint, vec3(.80, .82, .90), jaw * face.y * (1. - vNail));
          float lid = exp(-pow(f.x / .021, 2.) - pow((f.y - .006) / .010, 2.)) * front; tint = mix(tint, vec3(.80, .62, .72), lid * (.22 + face.z));
          { // the lines a feeling draws, over those that age has already left
            vec2 g = f / eyeP.x; float age = face.w, X = vRest.x / eyeP.x, sL = smoothstep(-.35, .35, X), bu = mix(wrA.y, wrA.x, sL), sm = mix(wrB.y, wrB.x, sL), wr = 0., wa = .5 + .5 * age;
            float y1 = g.y + .05 * sin(X * 2.1 + 1.) + .09 * X * X * .5, fh = smoothstep(1.75, .9, abs(X)) * clamp(bu * 1.1 + age * .22, 0., 1.) + smoothstep(.95, .2, abs(X)) * wrA.w * .8; wr = max(wr, fh * wa * max(max(line(y1 - 1.42, .035), line(y1 - 1.80, .030) * .85), line(y1 - 2.16, .025) * .55));
            float ax = abs(X); wr = max(wr, clamp(wrA.z + age * .15, 0., 1.) * smoothstep(.38, .55, g.y) * smoothstep(1.25, .95, g.y) * line(ax - .17 - .07 * (g.y - .5), .034)); wr = max(wr, wrA.z * .6 * line(g.y - .16, .03) * smoothstep(.30, .12, ax));
            float t = (-1.38 - g.y) / .98, nx = mix(-.50, -.02, t) + .13 * sin(3.14 * clamp(t, 0., 1.)); wr = max(wr, clamp(age * .42, 0., 1.) * smoothstep(-.02, .22, t) * smoothstep(1.08, .72, t) * line(g.x - nx, .034 + .02 * sm) * front);
            vec2 c = g - vec2(.66, .02); float ca = atan(c.y, c.x), cr = length(c); wr = max(wr, clamp(wrB.z * (.12 + .6 * age) + age * .30, 0., 1.) * wa * smoothstep(.05, .14, cr) * smoothstep(.46, .22, cr) * step(0., c.x) * line((fract(ca / .42 + .5) - .5) * .42 * cr, .022) * smoothstep(.75, .55, abs(ca)));
            wr = max(wr, clamp(age * .55, 0., 1.) * smoothstep(.62, .25, abs(g.x + .06)) * line(g.y + .56 - .22 * g.x * g.x, .028) * front * .7);
            tint *= mix(vec3(1.), vec3(.60, .40, .40), wr * .78 * smoothstep(3.4, 1.4, vZ)); }
          albedo *= .95; float gl = pow(nh, 14.); L = L * .86 + .10; float wet = smoothstep(.3, .8, vNail); spec = gl * mix(.08, .30 * lip.w, wet); over = vec4(lip.rgb, lip.w * .8 * smoothstep(.15, .85, vNail));
        }
        else if (m == M_SKIN) { albedo = .95 * vTone; spec = .08 * pow(nh, 16.); L = L * .86 + .10; float skinTone = 1.; float nw = max(fwidth(vNail), .02); float rimN = smoothstep(nw * 1.3, nw * .3, abs(vNail - .5)), inN = smoothstep(.48, .56, vNail); albedo = mix(albedo, skinTone * 1.15, inN * .6); spec += inN * .35 * pow(nh, 14.); ink = rimN * .8; }
        else if (m == M_HAIR) { // single hairs run along each lock and catch the light in a soft band
          float u = vPart.x * 26., s1 = vnoise(vec2(u, vPart.y * 3. + floor(vPart.x * 2.) * 7.)), s2 = vnoise(vec2(u * 2.7 + 5., vPart.y * 5.)); float hs = mix(.5, s1 * .6 + s2 * .4, smoothstep(2.6, .8, vZ)); albedo *= .74 + .52 * hs;
          float band = pow(max(1. - abs(dot(H, normalize(vec3(0., -1., 0.) + n * (.12 + .22 * hs)))), 0.), 3.5); spec = lk.w * band * (.25 + hs * .8) * (.35 + sh * .65) * .8; L = L * .9 + .05; }
        else if (m == M_MOUTH) { L = .30 + .45 * fill; }
        else if (m == M_WHISKER) { spec = lk.w * pow(nh, 6.) * .5; }
        else if (m == M_LEATHER) { spec = lk.w * (pow(nh, 42.) * sh + .20 * pow(nh, 8.)) + .10 * rim; }
        else if (m == M_SOLE) { albedo = .40 * vTone * (1. - .5 * stripe(vRest.y * 210., .4)); }
        else if (m == M_LACE) albedo = .92;
        else if (m == M_METAL) { albedo = .62; ramp = 5.; spec = .9 * pow(nh, 26.) + .3 * rim; }
        else if (m == M_BUTTON) { albedo = .92 * vTone; ramp = 6.; spec = .4 * pow(nh, 20.); }
        else if (m == M_INK) ink = 1.;
        else if (m == M_LASH) { vec2 q = vec2(vRest.y - eyeP.y, abs(vRest.x) - eyeP.x); float a = atan(q.x, q.y); if (q.x < -.0035 || stripe(a * 9., .62) < .5 && length(q) > .0185) discard; ink = .92; }
        else if (m == M_BROW) { albedo = lk.x; }
        //[fabric
        else { vec2 th = weave(wv, uv, near);
          albedo *= 1. - th.x * mix(.35, 1., near); float sheen = pow(fr, 2.2);
          if (wv == 5) { L = L * .80 + sheen * (.34 + .30 * k); albedo *= 1. - .25 * smoothstep(.5, 1., dot(n, V)); }           // velvet glows at grazing angles
          else if (wv == 6) { vec3 T = normalize(vec3(0., 1., 0.) - n * n.y); float an = sqrt(max(0., 1. - pow(dot(T, H), 2.))); spec = lk.w * (.42 * pow(an, 26.) * (.25 + .75 * sh) + .12 * pow(an, 5.) * k); }
          else if (wv == 9) { vec3 T = normalize(vec3(0., 1., 0.) - n * n.y); float an = sqrt(max(0., 1. - pow(dot(T, H), 2.))); spec = lk.w * .5 * pow(an, 14.) * (.3 + .7 * sh); }
          else if (wv == 10) { L += sheen * .25; }
          else { L += sheen * .07; }
          // seams and stitching
          if (m == M_COAT && arm < .5) ink = max(ink, smoothstep(.0028, .0010, abs(vRest.x)) * step(vRest.z, .02) * .75);
          if ((m == M_COAT || m == M_SHIRT) && arm > .5) ink = max(ink, smoothstep(.0022, .0008, abs(uv.x + .083)) * .6 * near);
          if (m == M_TROUSERS) ink = max(ink, smoothstep(.0022, .0010, abs(abs(uv.x) - .108)) * .7 * step(vRest.y, hipY - .05) * step(flap, .02) * cutOf.x);
          if (inside && m != M_FUR && m != M_TIE && m != M_SHIRT && m != M_DRESS && m != M_SWEATER) { albedo = min(albedo, .42) * .55; ramp = m == M_COAT ? 3. : ramp; }
          if (vLeaf > .01 && inside && m == M_COAT) { // the lining: wine satin, quilted, with stitched pockets and something in each of them
            float a = atan(vRest.x, vRest.z + .02), y = vRest.y / hipY; vec2 q = vec2(a, y * 5.2); q.y = 5.98 + (q.y - 5.98) * cutOf.y; albedo = .78; ramp = 3.; spec += .22 * pow(nh, 9.) + .16 * pow(fr, 2.); float dq = min(abs(fract((q.x + q.y) * 4.) - .5), abs(fract((q.x - q.y) * 4.) - .5)); albedo *= mix(.80, 1., smoothstep(0., .10, dq));
            for (int i = 0; i < 3; i++) { vec2 c = vec2(i == 1 ? .74 : .70, i == 0 ? 5.98 : i == 1 ? 5.12 : 4.26), h = vec2(.27, .29), d2 = abs(q - c) - h; float bx = max(d2.x, d2.y), e2 = fwidth(q.y) + .004; vec2 k2 = q - c - vec2(i == 1 ? .06 : -.05, h.y + .03); float cs = cos(i == 1 ? .18 : -.14), sn = sin(i == 1 ? .18 : -.14); k2 = vec2(cs * k2.x - sn * k2.y, sn * k2.x + cs * k2.y); float pp = max(abs(k2.x) - .17, abs(k2.y) - .19);
              if (pp < 0. && q.y > c.y + h.y) { ramp = 6.; albedo = .96 - .25 * stripe(k2.y * 16., .3); ink = max(ink, smoothstep(-e2 * 1.6, 0., pp)); }
              if (bx < 0.) { ramp = 3.; albedo = .60; ink = max(ink, smoothstep(-e2 * 1.6, 0., bx) * .9); if (abs(bx + .05) < e2 * 1.2 && fract((q.x + q.y) * 14.) > .45) { ramp = 5.; albedo = .9; } } }
          }
        }
        //]
        float tone = pow(clamp(L * albedo * 1.14 + spec + rim * .10 * up, 0., 1.), .90); float id = (m == M_INK || m == M_LASH || m == M_BROW) ? 0. : m == M_BUTTON ? .30 : float(m) / 26.; if (inside && m == M_COAT) id = vLeaf > .01 ? .93 : .97; else if (m == M_COAT && distance(vec3(abs(vRest.x), vRest.yz), armA) < .17) id = .50;
        float w = warmth * mix(.55, 1.25, k); vec3 col = paint(tone, ramp, w) * tint; if (m == M_MOUTH) { float f = .42 + .58 * smoothstep(.2, .9, fill); col = vNail > .75 ? mix(vec3(.93, .89, .82) * f, vec3(.20, .06, .075), smoothstep(.34, .60, abs(vRest.x) / eyeP.x) * .85) * agape : vNail > .25 ? vec3(.62, .24, .24) * f : vec3(.17, .045, .065); } col = mix(col, over.rgb * (.30 + .85 * tone) + spec * .5, over.a); emitC(col, dim > 0. && dim < .06 ? .95 : ink, 1., (viewMatrix * vec4(n, 0.)).xyz, vZ, id);
      }`, stuff),
  });
}

function eyeMaterial(shared, own, iris = [.36, .22, .14]) {
  return new THREE.ShaderMaterial({
    uniforms: { ...PAINT, camPosW: shared.camPos, time: shared.time, warmth: own.warmth, dim: own.dim, col: { value: new THREE.Vector3(...iris) } },
    vertexShader: 'varying vec3 vP; varying float vZ; void main(){ vP = normalize(position); vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; gl_Position = projectionMatrix * v; }',
    fragmentShader: /* glsl */`
      ${OUT}
      uniform float time, warmth, dim; uniform vec3 col; varying vec3 vP; varying float vZ;
      void main(){ if (dim > 0. && dim < .025) discard; 
        float r = length(vP.xy), a = atan(vP.y, vP.x), aw = fwidth(r) + .004; float lidS = 1. - .50 * smoothstep(.12, .62, vP.y) - .10 * smoothstep(.55, 1., r);
        vec3 c = vec3(.99, .95, .93) * lidS; c = mix(c, c * vec3(1., .84, .82), smoothstep(.55, .9, r) * .6);
        float rays = .5 + .5 * sin(a * 23. + sin(a * 7.) * 2.); vec3 ir = col * (.62 + .50 * rays * smoothstep(.20, .34, r) + .75 * smoothstep(.15, -.35, vP.y)); ir *= 1. - .75 * smoothstep(.36, .455, r); ir *= mix(1., lidS, .7); ir = mix(ir, vec3(.03, .02, .05), smoothstep(.215 + aw, .215 - aw, r));
        c = mix(c, ir, smoothstep(.455 + aw, .455 - aw, r) * step(0., vP.z)); vec2 h1 = vP.xy - vec2(-.14, .17), h2 = vP.xy - vec2(.13, -.15); float gl = smoothstep(.105, .080, length(h1)) + .55 * smoothstep(.055, .035, length(h2)); c = mix(c, vec3(1.), clamp(gl, 0., 1.) * step(0., vP.z));
        c *= mix(vec3(.86, .90, 1.06), vec3(1.04, .98, .88), warmth); if (dim < 0. && fract(sin(dot(floor(gl_FragCoord.xy / 3.), vec2(12.9898, 78.233))) * 43758.5) < -dim - .02) discard; emitC(c * .95 * max(dim, dim > 0. ? .02 : .10), 0., 1., vec3(0., 0., 1.), vZ, 0.);
      }`,
  });
}
