// Unpacks a character, builds its skeleton, its cloth/skin material and its expressions.
import * as THREE from 'three';
import { OUT } from './ink.js';
import { unpack } from './unpack.js';
import { LOOKS, lookOf } from './looks.js';
const PEOPLE = import.meta.glob(['../gen/*.js', '!../gen/room_*.js', '!../gen/pictures.js']);

export async function loadFigure(who, shared) {
  const { META, DATA } = await PEOPLE[`../gen/${who}.js`](); const buf = await unpack(DATA);
  const bones = META.bones.map(([name]) => { const b = new THREE.Bone(); b.name = name; return b; });
  META.bones.forEach(([, p, h], i) => { const o = p < 0 ? [0, 0, 0] : META.bones[p][2]; bones[i].position.set(h[0] - o[0], h[1] - o[1], h[2] - o[2]); if (p >= 0) bones[p].add(bones[i]); });
  const root = new THREE.Group(); root.add(bones[0]); root.updateMatrixWorld(true); const skeleton = new THREE.Skeleton(bones);
  const id = n => META.bones.findIndex(b => b[0] === n), rest = n => new THREE.Vector3(...META.bones[id(n)][2]);
  const own = { warmth: { value: .5 }, keyDir: { value: new THREE.Vector3(.4, .8, .5).normalize() }, fillUp: { value: 1 }, caps: { value: Array.from({ length: 12 }, () => new THREE.Vector4(0, -9, 0, .01)) }, bend: { value: new THREE.Vector4() } };
  const uniforms = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...own, camPosW: shared.camPos, time: shared.time, flash: shared.flash,
    look: { value: META.mats.map(m => { const l = lookOf(who, m); return new THREE.Vector4(...l); }) }, skinTone: { value: LOOKS[who]?.skinTone ?? .95 },
    armA: { value: rest('upperarm01.L') }, armE: { value: rest('lowerarm01.L') }, armB: { value: rest('wrist.L') }, neckY: { value: rest('neck01').y }, eyeP: { value: rest('eye.L') }, hipY: { value: rest('root').y }, kneeP: { value: rest('lowerleg01.L') } };
  const material = clothMaterial(META, uniforms), depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), lo = META.lo, hi = META.hi, meshes = {};
  for (const [name, g] of Object.entries(META.groups)) {
    const geo = new THREE.BufferGeometry(), p = new Uint16Array(buf, g.pos, g.n * 3), pos = new Float32Array(g.n * 3); for (let i = 0; i < g.n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = lo[k] + p[i * 3 + k] / 65535 * (hi[k] - lo[k]);
    const at = (n, A, off, s, norm) => geo.setAttribute(n, new THREE.BufferAttribute(new A(buf, off, g.n * s), s, norm)); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); at('normal', Int8Array, g.nor, 4, true); at('skinIndex', Uint8Array, g.bi, 4); at('skinWeight', Uint8Array, g.bw, 4, true); at('att', Uint8Array, g.att, 4); at('ext', Uint8Array, g.ext, 4, true);
    geo.setIndex(new THREE.BufferAttribute(new (g.big ? Uint32Array : Uint16Array)(buf, g.idx, g.t * 3), 1));
    if (g.morph !== undefined) { const m = new Int8Array(buf, g.morph, g.n * 3 * META.morphs.length); geo.morphTargetsRelative = true; geo.morphAttributes.position = META.morphs.map((_, k) => { const a = new Float32Array(g.n * 3); for (let i = 0; i < a.length; i++) a[i] = m[k * g.n * 3 + i] / 127 * g.mscale; return new THREE.BufferAttribute(a, 3); }); }
    const m = new THREE.SkinnedMesh(geo, material); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.customDepthMaterial = depth; m.bind(skeleton, new THREE.Matrix4()); root.add(m); meshes[name] = m;
  }
  const eyes = META.eyes.map(e => { const s = new THREE.Mesh(new THREE.SphereGeometry(e.r, 28, 20), eyeMaterial(shared, own)); const h = META.bones[e.bone][2]; s.position.set(e.c[0] - h[0], e.c[1] - h[1], e.c[2] - h[2]); bones[e.bone].add(s); return s; });
  const B = Object.fromEntries(bones.map(b => [b.name, b]));
  // legs and forearms push the hanging cloth away, vertex by vertex
  const capB = [['upperleg01', 'lowerleg01', .094, .074], ['lowerleg01', 'foot', .074, .062], ['lowerarm01', 'wrist', .052, .040]], tmp = new THREE.Vector3();
  function capsules() { let k = 0; const kh = META.kh; for (const s of ['L', 'R']) for (const [a, b, r0, r1] of capB) { B[`${a}.${s}`].getWorldPosition(tmp); own.caps.value[k++].set(tmp.x, tmp.y, tmp.z, r0 * kh); B[`${b}.${s}`].getWorldPosition(tmp); own.caps.value[k++].set(tmp.x, tmp.y, tmp.z, r1 * kh); } }
  const mi = Object.fromEntries(META.morphs.map((n, i) => [n, i]));
  return { who, root, material, bones, skeleton, meshes, eyes, META, id, rest, B, own, capsules, morph: (n, v) => { if (meshes.head && mi[n] !== undefined) meshes.head.morphTargetInfluences[mi[n]] = v; }, kh: META.kh,
    dispose() { root.removeFromParent(); for (const m of Object.values(meshes)) m.geometry.dispose(); skeleton.dispose(); } };
}

function clothMaterial(META, uniforms) {
  const D = META.mats.map((m, i) => `#define M_${m.toUpperCase()} ${i}`).join('\n');
  return new THREE.ShaderMaterial({
    lights: true, side: THREE.DoubleSide, uniforms,
    vertexShader: /* glsl */`
      ${D}
      #include <common>
      #include <morphtarget_pars_vertex>
      #include <skinning_pars_vertex>
      #include <shadowmap_pars_vertex>
      uniform vec4 caps[12]; uniform vec4 bend; uniform vec3 armE, kneeP; attribute vec4 att, ext; varying vec3 vRest, vN, vW, vRN; varying float vTone, vAO, vZ, vNail, vCover; flat varying float vMat; varying vec2 vPart;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <morphtarget_vertex>
        // folds that appear when an elbow or a knee bends
        int mt = int(att.y + .5); vec3 rq = vec3(abs(position.x), position.yz);
        if (ext.w > .5) { vec3 e = rq - armE; float b = position.x > 0. ? bend.x : bend.y; float w = exp(-dot(e, e) / .0052) * b; transformed += normal * w * .0085 * sin(e.y * 150. + e.z * 40. + e.x * 30.); }
        else if (mt == M_TROUSERS) { vec3 e = rq - kneeP; float b = position.x > 0. ? bend.z : bend.w; float w = exp(-dot(e, e) / .0100) * b; transformed += normal * w * .0085 * sin(e.y * 115. + e.x * 40.); }
        #include <skinning_vertex>
        vec4 wp = modelMatrix * vec4(transformed, 1.);
        if (ext.y > .004) for (int i = 0; i < 6; i++) { vec4 A = caps[i * 2], C = caps[i * 2 + 1]; vec3 d = C.xyz - A.xyz; float t = clamp(dot(wp.xyz - A.xyz, d) / dot(d, d), 0., 1.); vec3 o = wp.xyz - A.xyz - d * t; float l = length(o), r = mix(A.w, C.w, t) + (mt == M_COAT || mt == M_DRESS || mt == M_SKIRT ? 0. : .006); if (l < r + .03) { float k = l < r - .03 ? r - l : (r + .03 - l) * (r + .03 - l) / .12; wp.xyz += o / max(l, 1e-4) * k * ext.y; } }
        vec4 mvPosition = viewMatrix * wp; vec4 worldPosition = wp; gl_Position = projectionMatrix * mvPosition;
        #include <shadowmap_vertex>
        vRest = position; vRN = normal.xyz; vN = (vec4(transformedNormal, 0.) * viewMatrix).xyz; vW = wp.xyz; vTone = att.x / 127.; vMat = att.y; vAO = att.z / 255.; vNail = att.w / 255.; vZ = -mvPosition.z; vCover = ext.x; vPart = ext.zw;
        // whatever lies under another layer is sunk in depth only, so it can never win over the cloth above it
        bool outer = ext.z > .5 && mt != M_VEST && mt != M_DRESS && mt != M_SKIRT; float b = outer ? 0. : .024 * (mt == M_SKIN ? smoothstep(.35, .85, ext.x) : smoothstep(.12, .75, ext.x)); if (mt == M_SCARF) b = -.018; if (b != 0.) { vec4 q = projectionMatrix * vec4(mvPosition.xyz * (1. + b / max(vZ, .1)), 1.); gl_Position.z = q.z / q.w * gl_Position.w; }
      }`,
    fragmentShader: /* glsl */`
      ${D}
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT}
      uniform vec4 look[${META.mats.length}]; uniform vec3 keyDir, camPosW, armA, armE, armB, eyeP, kneeP; uniform vec4 bend; uniform float time, neckY, hipY, warmth, skinTone, flash, fillUp;
      varying vec3 vRest, vN, vW, vRN; varying float vTone, vAO, vZ, vNail, vCover; flat varying float vMat; varying vec2 vPart;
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
        if (w == 3) { float rib = uv.x * 95.; float c = abs(fract(rib) - .5) * 2.; float v = stripe(uv.y * 105. + c * .9, .32); return vec2(v * .30 + smoothstep(.75, 1., c) * .30, c); }
        if (w == 4) { return vec2(.05 * stripe(uv.x * 380., .4) + .05 * stripe(uv.y * 380., .4) + .04 * vnoise(uv * 60.), 0.); }
        if (w == 5) { return vec2(.12 * vnoise(uv * 260.) + .10 * vnoise(uv * vec2(70., 18.)), 0.); }
        if (w == 6) { return vec2(.05 * stripe(uv.y * 420., .4), 0.); }
        if (w == 7) { float s = stripe(uv.x * 46., .12); return vec2(-.55 * s + .06 * stripe((uv.x + uv.y) * 190., .4), 0.); }
        if (w == 8) { return vec2(.16 * vnoise(uv * 330.) + .10 * vnoise(uv * 90.), 0.); }
        if (w == 9) { return vec2(.10 * vnoise(uv * vec2(420., 90.)), 0.); }
        if (w == 10) { return vec2(.30 * vnoise(uv * vec2(330., 90.)) + .22 * vnoise(uv * vec2(120., 40.)), 0.); }
        if (w == 11) { float a = stripe(uv.x * 11., .34), b = stripe(uv.y * 11., .34), a2 = stripe(uv.x * 11. + .28, .05), b2 = stripe(uv.y * 11. + .28, .05); return vec2(.26 * a + .26 * b - .30 * max(a2, b2) + .06 * stripe((uv.x + uv.y) * 200., .4), 0.); }
        return vec2(0.);
      }
      void main(){
        int m = int(vMat + .5); vec4 lk = look[m]; vec3 n = normalize(vN), V = normalize(camPosW - vW); bool inside = !gl_FrontFacing; if (inside && (m == M_COAT || m == M_SATIN || m == M_TRIM) && distance(vec3(abs(vRest.x), vRest.yz), armA) < .17) discard; if (dot(n, V) < 0.) n = -n; float arm; vec2 uv = clothUV(vRest, arm); float near = smoothstep(3.6, 1.0, vZ); int wv = int(lk.y + .5);
        bool cloth = m != M_SKIN && m != M_HAIR && m != M_BROW && m != M_WHISKER && m != M_LEATHER && m != M_SOLE && m != M_METAL && m != M_BUTTON && m != M_INK && m != M_LASH && m != M_LACE;
        if (cloth && wv != 6) { // hand of the fabric: soft irregular surface, plus creases where the joints fold
          float e = .0035; float f0 = vnoise(uv * vec2(34., 26.)) + .5 * vnoise(uv * vec2(78., 60.)), fx = vnoise((uv + vec2(e, 0.)) * vec2(34., 26.)) + .5 * vnoise((uv + vec2(e, 0.)) * vec2(78., 60.)), fy = vnoise((uv + vec2(0., e)) * vec2(34., 26.)) + .5 * vnoise((uv + vec2(0., e)) * vec2(78., 60.));
          vec3 up = normalize(vec3(0., 1., 0.) - n * n.y), sd = cross(up, n); n = normalize(n - (sd * (fx - f0) + up * (fy - f0)) * (wv == 4 ? .34 : .22) * near);
        }
        float sh = getShadowMask(); sh = mix(sh, 1., .12); float d = dot(n, keyDir); float k = smoothstep(-.12, 1., d) * sh; float fill = .5 + .5 * dot(n, V), up = .5 + .5 * n.y; vec3 H = normalize(keyDir + V); float nh = max(dot(n, H), 0.), fr = 1. - max(dot(n, V), 0.), rim = pow(fr, 3.);
        float back = pow(max(dot(n, normalize(vec3(-keyDir.x, .35, -keyDir.z))), 0.), 1.5);
        float L = (.12 + .16 * up + .20 * fill) * vAO * fillUp + .66 * k * mix(.6, 1., vAO) + .18 * back * vAO + flash * .5 * up; float albedo = lk.x * vTone, spec = 0., ink = 0.; float ramp = lk.z; vec2 th = weave(wv, uv, near);
        if (m == M_SKIN) { albedo = skinTone * vTone; spec = (.10 + .12 * (1. - skinTone)) * pow(nh, 16.); L = L * .88 + .06; float nw = max(fwidth(vNail), .02); float rimN = smoothstep(nw * 1.3, nw * .3, abs(vNail - .5)), inN = smoothstep(.48, .56, vNail); albedo = mix(albedo, skinTone * 1.15, inN * .6); spec += inN * .35 * pow(nh, 14.); ink = rimN * .8; }
        else if (m == M_HAIR) { float a = atan(vRest.x, vRest.z - .09), s = hash(vec2(floor(a * 90.), 3.)); float band = pow(max(1. - abs(dot(H, normalize(vec3(0., -1., 0.) + n * (.15 + .25 * s)))), 0.), 4.); spec = lk.w * band * (.4 + s * .8) * (.35 + sh * .65); }
        else if (m == M_WHISKER) { spec = lk.w * pow(nh, 6.) * .5; }
        else if (m == M_LEATHER) { spec = lk.w * (pow(nh, 42.) * sh + .20 * pow(nh, 8.)) + .10 * rim; }
        else if (m == M_SOLE) { albedo = .40 * vTone * (1. - .5 * stripe(vRest.y * 210., .4)); }
        else if (m == M_LACE) albedo = .92;
        else if (m == M_METAL) { albedo = .62; ramp = 5.; spec = .9 * pow(nh, 26.) + .3 * rim; }
        else if (m == M_BUTTON) { albedo = .92 * vTone; ramp = 6.; spec = .4 * pow(nh, 20.); }
        else if (m == M_INK) ink = 1.;
        else if (m == M_LASH) { vec2 q = vec2(vRest.y - eyeP.y, abs(vRest.x) - eyeP.x); float a = atan(q.x, q.y); if (stripe(a * 9., .62) < .5 && length(q) > .0185) discard; ink = 1.; }
        else if (m == M_BROW) { if (lk.x < .2) ink = .92; }
        else { // cloth
          albedo *= 1. - th.x * mix(.35, 1., near); float sheen = pow(fr, 2.2);
          if (wv == 5) { L = L * .80 + sheen * (.34 + .30 * k); albedo *= 1. - .25 * smoothstep(.5, 1., dot(n, V)); }           // velvet glows at grazing angles
          else if (wv == 6) { vec3 T = normalize(vec3(0., 1., 0.) - n * n.y); float an = sqrt(max(0., 1. - pow(dot(T, H), 2.))); spec = lk.w * (.42 * pow(an, 26.) * (.25 + .75 * sh) + .12 * pow(an, 5.) * k); }
          else if (wv == 9) { vec3 T = normalize(vec3(0., 1., 0.) - n * n.y); float an = sqrt(max(0., 1. - pow(dot(T, H), 2.))); spec = lk.w * .5 * pow(an, 14.) * (.3 + .7 * sh); }
          else if (wv == 10) { L += sheen * .25; }
          else { L += sheen * .07; }
          // seams and stitching
          if (m == M_COAT && arm < .5) ink = max(ink, smoothstep(.0028, .0010, abs(vRest.x)) * step(vRest.z, .02) * .75);
          if ((m == M_COAT || m == M_SHIRT) && arm > .5) ink = max(ink, smoothstep(.0022, .0008, abs(uv.x + .083)) * .6 * near);
          if (m == M_TROUSERS) ink = max(ink, smoothstep(.0022, .0010, abs(abs(uv.x) - .108)) * .7 * step(vRest.y, hipY - .05));
          if (inside && m != M_FUR && m != M_TIE && m != M_SHIRT && m != M_DRESS && m != M_SWEATER) { albedo = min(albedo, .42) * .55; ramp = m == M_COAT ? 3. : ramp; }
        }
        float tone = pow(clamp(L * albedo * 1.14 + spec + rim * .10 * up, 0., 1.), .90); float id = (m == M_INK || m == M_LASH || m == M_BROW) ? 0. : m == M_BUTTON ? .30 : float(m) / 26.; if (inside && m == M_COAT) id = .97; else if (m == M_COAT && distance(vec3(abs(vRest.x), vRest.yz), armA) < .17) id = .50;
        float w = warmth * mix(.55, 1.25, k); emit(tone, ink, ramp, w, 1., (viewMatrix * vec4(n, 0.)).xyz, vZ, id);
      }`,
  });
}

function eyeMaterial(shared, own) {
  return new THREE.ShaderMaterial({
    uniforms: { camPosW: shared.camPos, time: shared.time, warmth: own.warmth },
    vertexShader: 'varying vec3 vP; varying float vZ; void main(){ vP = normalize(position); vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; gl_Position = projectionMatrix * v; }',
    fragmentShader: /* glsl */`
      ${OUT}
      uniform float time, warmth; varying vec3 vP; varying float vZ;
      void main(){
        float r = length(vP.xy), a = atan(vP.y, vP.x); float tone = .90 - .45 * smoothstep(.35, .9, vP.y + .25) - .15 * smoothstep(.6, 1., r);
        float iris = smoothstep(.43, .40, r); float rays = .5 + .5 * sin(a * 26. + sin(a * 7.) * 2.); float col = mix(.30, .62, smoothstep(.17, .33, r) * (.45 + .55 * rays)); col *= .75 + .45 * smoothstep(.2, -.3, vP.y); col *= 1. - smoothstep(.34, .42, r); col = mix(col, 0., smoothstep(.205, .175, r));
        tone = mix(tone, col, iris * step(0., vP.z)); vec2 h1 = vP.xy - vec2(-.13, .15), h2 = vP.xy - vec2(.12, -.14); float gl = smoothstep(.10, .07, length(h1)) + .7 * smoothstep(.055, .035, length(h2)); tone = mix(tone, 1., clamp(gl, 0., 1.) * step(0., vP.z));
        emit(tone, 0., 0., warmth * .7, 1., vec3(0., 0., 1.), vZ, 0.);
      }`,
  });
}
