// The sculpted animals: unpacks one (tools/vaca.mjs, tools/galinha.mjs), hangs it on its bones and paints hide, hair and feathers.
import * as THREE from 'three';
import { OUT, PAINT } from '../engine/ink.js';
import { unpack } from '../engine/unpack.js';
import { SUN } from './props.js';

const shared = { sun: { value: SUN } }, SEEN = { near: 6, far: 17 };
/** Loads the shape once; every animal of the kind shares it. */
export async function loadBeast(load) {
  const { META: M, DATA } = await load(), buf = await unpack(DATA), g = new THREE.BufferGeometry(), q = new Uint16Array(buf, M.at.pos, M.n * 3), pos = new Float32Array(M.n * 3); for (let i = 0; i < pos.length; i++) pos[i] = M.lo[i % 3] + q[i] / 65535 * (M.hi[i % 3] - M.lo[i % 3]);
  const at = (n, A, off, norm) => g.setAttribute(n, new THREE.BufferAttribute(new A(buf, off, M.n * 4), 4, norm)); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); at('normal', Int8Array, M.at.nor, true); at('flow', Int8Array, M.at.flow, true); at('skinIndex', Uint8Array, M.at.bi); at('skinWeight', Uint8Array, M.at.bw, true); at('mask', Uint8Array, M.at.mask, true); at('att', Uint8Array, M.at.att, true);
  const A = M.big ? Uint32Array : Uint16Array, all = new A(M.lod.reduce((s, l) => s + l[1], 0)), L = []; let o = 0; for (const [off, n] of M.lod) { all.set(new A(buf, off, n), o); L.push([o, n]); o += n; } g.setIndex(new THREE.BufferAttribute(all, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, (M.lo[1] + M.hi[1]) / 2, 0), 2.2);
  return { M, g, L };
}
const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
/** One animal: its own bones and its own paint on the shared shape. */
export function wear({ M, g, L }, mat) {
  const bones = M.bones.map(([n]) => { const b = new THREE.Bone(); b.name = n; return b; }), root = new THREE.Group(); M.bones.forEach(([, p, h], i) => { const o = p < 0 ? [0, 0, 0] : M.bones[p][2]; bones[i].position.set(h[0] - o[0], h[1] - o[1], h[2] - o[2]); (p < 0 ? root : bones[p]).add(bones[i]); }); root.updateMatrixWorld(true);
  const geo = new THREE.BufferGeometry(); for (const [n, a] of Object.entries(g.attributes)) geo.setAttribute(n, a); geo.setIndex(g.index); geo.boundingSphere = g.boundingSphere; const m = new THREE.SkinnedMesh(geo, mat); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, (M.lo[1] + M.hi[1]) / 2, 0), M.see > 1 ? 1.95 : .55); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = depth; m.bind(new THREE.Skeleton(bones), new THREE.Matrix4()); root.add(m);
  // how much of it is drawn follows how large it is on the picture
  const show = k => { geo.drawRange.start = L[k][0]; geo.drawRange.count = L[k][1]; }; let want = 1; m.onBeforeRender = (r, s, cam) => { const e = cam.matrixWorld.elements, w = root.matrixWorld.elements, d = Math.hypot(e[12] - w[12], e[13] - w[13], e[14] - w[14]) * cam.fov / 24; want = d < SEEN.near * M.see ? 0 : d < SEEN.far * M.see ? 1 : 2; show(want); }; m.onBeforeShadow = () => show(Math.max(1, want)); show(1);
  const B = Object.fromEntries(bones.map(b => [b.name, b])), rest = Object.fromEntries(bones.map(b => [b.name, b.position.clone()]));
  return { root, mesh: m, bones, B, rest, dispose() { root.removeFromParent(); geo.dispose(); mat.dispose(); m.skeleton.dispose(); } };
}

const LIB = /* glsl */`
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float hash3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + 1.), f.x), f.y), f.z); }
      // short hair: noise smeared along the way the hair lies
      float hair(vec3 p, vec3 d, float s, float l){ float a = 0.; for (int i = 0; i < 6; i++) a += vn3((p + d * (float(i) - 2.5) * l) * s); return clamp((a / 6. - .5) * 2.4 + .5, 0., 1.); }
      float hair3(vec3 p, vec3 d, float s, float l){ return clamp(((vn3((p - d * l) * s) + vn3(p * s) + vn3((p + d * l) * s)) / 3. - .5) * 2.1 + .5, 0., 1.); }`;

/** kind 'vaca': own = { base, spot: vec2(tone, ramp), coat: vec4(which pattern, seed, nose tone, nose ramp), tuft: vec2 } · kind 'galinha': see HEN. */
export function skinMat(env, kind, own) {
  const cow = kind === 'vaca';
  return new THREE.ShaderMaterial({ name: kind, lights: true, side: THREE.DoubleSide, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, ...shared, time: env.time, camPosW: env.camPos, puff: { value: 0 }, ...own },
    vertexShader: /* glsl */`
      #include <common>
      #include <skinning_pars_vertex>
      #include <shadowmap_pars_vertex>
      attribute vec4 flow, mask, att; uniform float puff; varying vec3 vN, vW, vO, vF, vON; varying vec4 vM, vA; varying float vZ;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        ${cow ? `{ float b = smoothstep(.75, .05, abs(position.z + .12)) * smoothstep(.55, .75, position.y) * smoothstep(.10, .30, abs(position.x)); transformed.x += sign(position.x) * b * puff; }` : ''}
        #include <skinning_vertex>
        vec4 worldPosition = modelMatrix * vec4(transformed, 1.), mv = viewMatrix * worldPosition; gl_Position = projectionMatrix * mv;
        #include <shadowmap_vertex>
        vN = (vec4(transformedNormal, 0.) * viewMatrix).xyz; vW = worldPosition.xyz; vO = position; vON = normal.xyz; vF = flow.xyz; vM = mask; vA = att; vZ = -mv.z; }`,
    fragmentShader: /* glsl */`
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT}
      uniform vec3 sun, camPosW; uniform float time; varying vec3 vN, vW, vO, vF, vON; varying vec4 vM, vA; varying float vZ; ${cow ? 'uniform vec2 base, spot, tuft; uniform vec4 coat;' : HEN_U}
      ${LIB}
      float eyeball(vec3 e, vec2 pupil, out vec3 col, vec3 iris){ float r = length(e.xy), aw = fwidth(r) + .004, a = atan(e.y, e.x); vec3 c = vec3(.86, .80, .76); vec3 ir = iris * (.55 + .5 * (.5 + .5 * sin(a * 31. + sin(a * 9.) * 2.)) * smoothstep(.2, .6, r) + .9 * smoothstep(.25, -.6, e.y)); c = mix(c * .6, ir, smoothstep(.93 + aw, .93 - aw, r)); float p = length(e.xy / pupil); c = mix(c, vec3(.018, .014, .035), smoothstep(1. + aw * 3., 1. - aw * 3., p)); c *= mix(1., .45, smoothstep(.15, .75, e.y)); c += vec3(.35, .48, .62) * smoothstep(.55, .0, length((e.xy - vec2(.0, .42)) * vec2(.8, 1.5))) * .35; float gl = smoothstep(.17, .13, length(e.xy - vec2(-.20, .30))) + .5 * smoothstep(.08, .05, length(e.xy - vec2(.26, -.26))); col = mix(c, vec3(1.), clamp(gl, 0., 1.)); return 1.; }
      void main(){
        vec3 n = normalize(vN), V = normalize(camPosW - vW); if (dot(n, V) < 0.) n = -n; vec3 n0 = n; int k = int(vA.z * 5. + .5); float alb = 1., ramp = 6., ink = 0., wet = 0., soft = 0., ao = mix(.38, 1., vA.x), id = vA.y; vec3 fl = normalize(vF + 1e-5); float near = smoothstep(.0045, .0012, fwidth(vO.y) + fwidth(vO.x) + fwidth(vO.z));
        ${cow ? COW : HEN}
        float sh = getShadowMask(), d = dot(n, sun), kk = smoothstep(-.08, .95, d) * sh, up = .5 + .5 * n.y, fr = 1. - max(dot(n, V), 0.); vec3 H = normalize(sun + V); float nh = max(dot(n, H), 0.);
        float L = (.22 + .20 * up + .06 * (1. - fr)) * ao + .62 * kk * mix(.62, 1., ao); L += soft * (.10 * pow(fr, 2.) * (.4 + .6 * up) + .05 * pow(nh, 7.) * sh); 
        float tone = pow(clamp(L * alb * 1.18 + wet * (.50 * pow(nh, 38.) * sh + .16 * pow(fr, 3.)), 0., 1.), .92); vec3 col = paint(tone, ramp, .22 + .55 * kk); TINT emitC(col, ink, 1., (viewMatrix * vec4(n0, 0.)).xyz, vZ, id); }`.replace('TINT', cow ? 'col = mix(col, paint(tone * .98, 8., .22 + .55 * kk), pinkish);' : 'col = mix(col, paint(tone * 1.02, 3., .3 + .5 * kk), pinkish); col += sheen * sh * pow(nh, 6.);') });
}

// ---------- hide ----------
const COW = /* glsl */`
        float pinkish = 0.; if (k == 1) { vec3 c; vec3 e = normalize(vM.xyz * 2. - 1.); eyeball(e, vec2(.64, .56), c, vec3(.30, .14, .07)); c = mix(c, vec3(1.), smoothstep(.20, .15, length(e.xy - vec2(-.20, .22)))); emitC(c * (.62 + .42 * getShadowMask()), 0., 1., (viewMatrix * vec4(n, 0.)).xyz, vZ, id); return; }
        if (k == 4) ink = .9; if (k == 5) { if (vM.x > .5) { ramp = 5.; alb = .92; wet = 1.6; } else { float e = abs(vA.w - .5) * 2.; ramp = 3.; alb = .60 * (.86 + .2 * vn3(vO * 90.)); wet = .3; if (e > .52 && e < .72) alb *= .55; } }
        vec3 q = vO; float fur = near > .02 ? mix(.5, hair(q, fl, 210., .0060), near) : .5, clump = hair3(q + 3., fl, 62., .018), big = vn3(q * 4.3 + coat.y);
        if (k == 3) { bool hoof = q.y < .3; ramp = hoof ? 11. : 6.; float gr = hoof ? .5 + .5 * sin(q.y * 620. + vn3(q * 40.) * 5.) : vn3(q * vec3(150., 60., 150.)); alb = hoof ? .56 + .16 * gr : mix(.98, .26, smoothstep(.66, .98, vA.w)) * (.86 + .18 * gr); if (hoof && vA.y < .5) alb = .6; wet = .35; }
        else if (k != 5) {
          // the pattern of the coat, its edge frayed by the hair
          float fray = (fur - .5) * .10 + (clump - .5) * .12, P = floor(coat.x + .5), leg = q.y - .47 - .08 * big, head = smoothstep(1.0, 1.12, q.z), nose = q.z - 1.30 + (1.25 - q.y) * .55, blaze; vec3 w = q * vec3(1.9, 2.3, 1.75) + coat.y; w += .50 * vec3(vn3(q * 5. + coat.y), vn3(q * 5. + 7.), vn3(q * 5. + 13.)); float m = vn3(w) + .28 * vn3(w * 2.3 + 5.) - .14; float dark;
          blaze = abs(q.x) - .030 - .030 * smoothstep(1.24, 1.40, q.z) - .012 * big;
          if (P < .5 || P > 2.5) { dark = (m - coat.w) * 3. + fray; dark = min(dark, leg * 1.6 + fray); dark = min(dark, (q.y - .69 - .12 * big) * 2.4 + fray); float f = min((blaze * 9. + fray), (.055 - (q.z - 1.335 + (1.20 - q.y) * .4)) * 5.); dark = mix(dark, mix(1., f, smoothstep(1.15, 1.19, q.z)), head); }
          else if (P < 1.5) { dark = min((q.y - .60 - .16 * big + abs(q.x) * .2) * 2.2, leg * 1.7) + fray; dark = min(dark, mix(1., (1.05 + .05 * big - q.z + abs(q.x) * .9 + max(0., 1.27 - q.y) * 1.1 * smoothstep(1.12, 1.02, q.z)) * 4. + fray, smoothstep(.85, .98, q.z) * smoothstep(-.03, .03, q.y - 1.22 + (q.z - 1.) * .8))); dark = min(dark, mix(1., (abs(q.x) - .045) * 8. + fray, smoothstep(.72, .85, q.z) * smoothstep(.1, .4, vON.y))); }
          else dark = 1.;
          float s = smoothstep(-.035, .035, dark); if (k == 2) { s = tuft.y == 6. ? 0. : 1.; if (q.z > .5) s = 1.; }
          vec2 T = s > .5 ? spot : base; ramp = T.y; alb = T.x; if (k == 2 && q.z < .5) { ramp = tuft.y; alb = tuft.x; }
          if (P > 1.5 && P < 2.5) { float dk = smoothstep(.55, .25, q.y) * .30 + smoothstep(1.02, 1.30, q.z) * .22 + smoothstep(.62, .95, q.z) * smoothstep(1.05, .85, q.y) * .10; alb *= 1. - dk; alb = mix(alb, 1.12, smoothstep(.78, .62, q.y) * step(.45, q.y) * .55 * smoothstep(.20, .05, abs(q.x))); float ring = smoothstep(.02, .10, vM.x) * smoothstep(.62, .30, vM.x); ramp = ring > .5 ? 6. : ramp; alb = mix(alb, 1.02, ring); alb = mix(alb, 1.0, smoothstep(.10, .35, vM.w) * smoothstep(.7, .45, vM.w) * .5); }
          float lock = hair3(q + 9., fl, 30., .034), dash = smoothstep(.60, .78, hair3(q * vec3(1., 1., 1.) + 21., fl, 88., .020)); alb *= .70 + .26 * fur + .20 * clump + .20 * lock + .08 * big; alb *= 1. - .10 * dash; if (k == 2) alb = alb * (.80 + .34 * hair(q, fl, 420., .008)); soft = 1.; float dn = (fur - .5) * .34 * near + (clump - .5) * .16; vec3 sd = normalize(cross(fl, vON) + 1e-5); n = normalize(n + sd * dn * .55); if (ramp == 16.) { soft = 2.2; }
          // bare skin: udder, rims of the eyes, inside of the ears, and the wet nose
          float ud = smoothstep(.30, .55, vM.y + (fur - .5) * .2); if (ud > 0.) { float v = abs(vn3(q * vec3(16., 9., 16.)) - .5); pinkish = ud * .92; alb = mix(alb, 1.02 + .10 * big - .10 * smoothstep(.05, .0, v), ud); alb *= 1. - .14 * smoothstep(.60, .52, q.y) * ud; soft = mix(soft, .8, ud); }
          float ns = smoothstep(.46, .54, vM.x + (fur - .5) * .10); if (ns > 0.) { float pb = smoothstep(.05, .30, abs(vn3(q * 210.) - .5) * 2.); float dk = coat.z; pinkish = mix(pinkish, dk > .5 ? 0. : 1., ns); if (dk > .5) ramp = mix(ramp, 16., ns); alb = mix(alb, (dk > .5 ? .52 : 1.0) * (mix(.96, .88 + .14 * pb, near)) * (.92 + .16 * big), ns); wet = ns; }
          float ey = smoothstep(.55, .80, vM.w); if (ey > 0.) { alb *= mix(1., .40, ey); if (T.y == 6.) pinkish = max(pinkish, ey * .7); }
          if (vM.z > .4 && q.y < .3) { ramp = 11.; alb = .5; } // dewclaws
        }`;
// ---------- feathers ----------
// c1 body, c2 neck, c3 wings and tail: vec2(tone, ramp); pat: vec4(0 plain, 1 laced, 2 barred, 3 flecked; how much; tone, ramp of the pattern)
const HEN_U = 'uniform vec2 c1, c2, c3; uniform vec4 pat; uniform vec3 sheenC;', HEN = /* glsl */`
        float pinkish = 0.; vec3 sheen = vec3(0.), q = vO; if (k == 1) { vec3 c; eyeball(normalize(vM.xyz * 2. - 1.), vec2(.52), c, vec3(.52, .24, .07)); emitC(c * (.62 + .42 * getShadowMask()), 0., 1., (viewMatrix * vec4(n, 0.)).xyz, vZ, id); return; }
        if (k == 3) { bool leg = q.y < .16; ramp = 5.; alb = .96; if (leg) { float a = q.y > .022 ? q.y * 190. : length(q.xz - vec2(sign(q.x) * .052, .004)) * 210., f = fract(a), g = smoothstep(.0, .22, f) * smoothstep(1., .80, f); alb = mix(.92, .70 + .34 * g, near) * (.94 + .1 * hash(vec2(floor(a), 3.))); n = normalize(n + vec3(0., (f - .5) * .5 * near, 0.)); } else alb = mix(.80, 1.02, smoothstep(.0, .6, vA.w)); if (vM.z > .5) { ramp = 11.; alb = .75; } wet = .45; }
        else if (k == 5) { ramp = 3.; float pb = vn3(q * 900.), pl = vn3(q * 160.); alb = .82 * (mix(1., .84 + .26 * pb, near)) * (.90 + .2 * pl); wet = .35; soft = .5; if (vM.z > .5) { ramp = 6.; alb = 1.0; } }
        else { float fl2 = near > .02 ? mix(.5, hair(q, fl, 700., .0016), near) : .5, t = vM.y, u = vM.x * 2. - 1.; int g = int(vM.z * 4. + .5); vec2 T = g == 0 ? c2 : g >= 3 ? c3 : c1; if (k == 0) { T = vM.z < .1 ? c2 : c1; t = .4; u = .0; }
          ramp = T.y; alb = T.x * (.90 + .16 * vM.w) * (.90 + .16 * fl2); soft = 1.;
          if (k == 2) { float e = max(abs(u), smoothstep(.55, 1.06, t) * 1.02), lace = smoothstep(.60, .72, e + (fl2 - .5) * .12); alb *= mix(.66, 1.08, smoothstep(.05, .75, t));
            float barb = .5 + .5 * sin((t * (g >= 3 ? 9. : 4.) - abs(u) * 1.1) * 26.); alb *= 1. - .16 * barb * near; alb *= 1. - .30 * smoothstep(.10, .03, abs(u)) * step(t, .86) * mix(.35, 1., near); if (g == 0) alb *= 1.04;
            if (pat.x > .5 && pat.x < 1.5 && lace > .5 && (g != 0 || abs(u) < .5)) { ramp = pat.w; alb = pat.z; }
            if (pat.x > .5 && pat.x < 1.5 && g == 0 && abs(u) < .34 && t > .3) { ramp = pat.w; alb = pat.z; }
            if (pat.x > 1.5 && pat.x < 2.5) { float b = fract(t * (g >= 3 ? 5.5 : g == 0 ? 3.2 : 2.6) + u * u * .28 + .1); if (b < pat.y) { ramp = pat.w; alb = pat.z * (.9 + .2 * fl2); } }
            if (pat.x > 2.5 && vM.w > 1. - pat.y && t > .62) { ramp = pat.w; alb = pat.z; }
            if (near < .30) id = g >= 3 ? .66 : .60; /* from afar the feathers melt into one coat, without a line round each */ alb *= mix(1.16, 1., near); if (ramp == 16.) sheen = sheenC; n = normalize(n + normalize(cross(fl, vON) + 1e-5) * u * .35); }
          else { alb *= .92; float fc = smoothstep(.40, .56, vA.w + (vn3(q * 300.) - .5) * .25); if (fc > .5) { ramp = 3.; alb = .82 * mix(1., .84 + .26 * vn3(q * 900.), near); wet = .3; soft = .5; } }
          if (ramp == 16.) soft = 1.6; }`;
