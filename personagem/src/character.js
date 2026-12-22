// Unpacks the baked character, builds its skeleton and the ink-ready cloth/skin material.
import * as THREE from 'three';
import { OUT } from './ink.js';

export async function loadCharacter(shared) {
  const { META, DATA } = await import('./character-data.js');
  const bytes = Uint8Array.from(atob(DATA), c => c.charCodeAt(0));
  const buf = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();

  const bones = META.bones.map(([name]) => { const b = new THREE.Bone(); b.name = name; return b; });
  META.bones.forEach(([, p, h], i) => { const o = p < 0 ? [0, 0, 0] : META.bones[p][2]; bones[i].position.set(h[0] - o[0], h[1] - o[1], h[2] - o[2]); if (p >= 0) bones[p].add(bones[i]); });
  const root = new THREE.Group(); root.add(bones[0]); root.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  const id = n => META.bones.findIndex(b => b[0] === n), rest = n => new THREE.Vector3(...META.bones[id(n)][2]);

  const material = clothMaterial(shared, META, rest);
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  const lo = META.lo, hi = META.hi, meshes = {};
  for (const [name, g] of Object.entries(META.groups)) {
    const geo = new THREE.BufferGeometry();
    const p = new Uint16Array(buf, g.pos, g.n * 4), pos = new Float32Array(g.n * 3);
    for (let i = 0; i < g.n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = lo[k] + p[i * 4 + k] / 65535 * (hi[k] - lo[k]);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, g.nor, g.n * 4), 4, true));
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(buf, g.bi, g.n * 4), 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(buf, g.bw, g.n * 4), 4, true));
    geo.setAttribute('att', new THREE.BufferAttribute(new Uint8Array(buf, g.att, g.n * 4), 4));
    geo.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, g.idx, g.t * 3), 1));
    const m = new THREE.SkinnedMesh(geo, material); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.customDepthMaterial = depth;
    m.bind(skeleton, new THREE.Matrix4()); root.add(m); meshes[name] = m;
  }
  // eyes: drawn as spheres with an inked iris
  const eyes = META.eyes.map(e => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(e.r, 28, 20), eyeMaterial(shared)); const h = META.bones[e.bone][2];
    s.position.set(e.c[0] - h[0], e.c[1] - h[1], e.c[2] - h[2]); bones[e.bone].add(s); return s;
  });
  return { root, material, bones, skeleton, meshes, eyes, META, id, rest, B: Object.fromEntries(bones.map(b => [b.name, b])) };
}

const LIGHT = /* glsl */`
  uniform vec3 keyDir, camPosW; uniform float time;
  float key(vec3 n, float sh) { float d = dot(n, keyDir); return max(d, 0.) * sh; }`;

function clothMaterial(shared, META, rest) {
  return new THREE.ShaderMaterial({
    lights: true, side: THREE.DoubleSide,
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), keyDir: shared.keyDir, camPosW: shared.camPos, time: shared.time, armA: { value: rest('upperarm01.L') }, armB: { value: rest('wrist.L') }, neckY: { value: rest('neck01').y }, coatOn: { value: 1 } },
    vertexShader: /* glsl */`
      #include <common>
      #include <skinning_pars_vertex>
      #include <shadowmap_pars_vertex>
      uniform float coatOn; attribute vec4 att; varying vec3 vRest, vN, vW, vNr; varying float vTone, vAO, vZ, vNail; flat varying float vMat;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        #include <project_vertex>
        #include <worldpos_vertex>
        #include <shadowmap_vertex>
        vRest = position; vNr = normal; vN = (vec4(transformedNormal, 0.) * viewMatrix).xyz; vW = worldPosition.xyz; vTone = att.x / 127.; vMat = att.y; vAO = att.z / 255.; vNail = att.w / 255.; vZ = -mvPosition.z;
        // the coat always lies over the trousers: sink the thighs a few centimetres in depth only
        if (coatOn > .5 && vMat > 2.5 && vMat < 3.5) { float b = .045 * smoothstep(.48, .56, position.y) * smoothstep(.96, .90, position.y); vec4 q = projectionMatrix * vec4(mvPosition.xyz * (1. + b / max(vZ, .1)), 1.); gl_Position.z = q.z / q.w * gl_Position.w; }
      }`,
    fragmentShader: /* glsl */`
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT}
      ${LIGHT}
      uniform vec3 armA, armB; uniform float neckY, coatOn;
      varying vec3 vRest, vN, vW, vNr; varying float vTone, vAO, vZ, vNail; flat varying float vMat;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float stripe(float x, float w){ float f = abs(fract(x) - .5) * 2.; float a = fwidth(x) * 2.; return a > 1.2 ? .0 : smoothstep(w + a, w - a, 1. - f); }
      // (around, along) coordinates in metres on sleeves or torso/legs
      vec2 clothUV(vec3 p, out float arm){
        vec3 q = vec3(abs(p.x), p.yz), d = normalize(armB - armA); vec3 r = q - armA; float t = dot(r, d); vec3 o = r - d * t; arm = step(.02, t) * step(length(o), .085) * step(.150, q.x);
        if (arm > .5) return vec2(atan(o.x, o.z) * .055, t);
        if (p.y < .80 && p.y > 0.) { float c = mix(.115, .09, p.y); return vec2(atan(p.x - sign(p.x) * c, p.z - .06) * .07, p.y); }
        return vec2(atan(p.x, p.z - .05) * .15, p.y);
      }
      void main(){
        vec3 n = normalize(vN); vec3 V = normalize(camPosW - vW); bool back = dot(n, V) < 0.; int m = int(vMat + .5); if (m == 2 && coatOn > .5 && abs(vRest.x) > .112 && vRest.y < neckY) discard;
        bool inside = !gl_FrontFacing; if (m == 4 || m == 1) { if (back) n = -n; } else if (back) n = -n;
        float sh = getShadowMask(); float k = key(n, sh); float fill = .5 + .5 * dot(n, V); float up = .5 + .5 * n.y; vec3 H = normalize(keyDir + V); float nh = max(dot(n, H), 0.); float rim = pow(1. - max(dot(n, V), 0.), 3.);
        float L = (.10 + .20 * up + .20 * fill) * vAO + .62 * k * mix(.65, 1., vAO) + .26 * pow(max(dot(n, normalize(vec3(.55, .45, -.75))), 0.), 1.3) * vAO; float albedo = 1., spec = 0., ink = 0., acc = 0.; float arm; vec2 uv = clothUV(vRest, arm);
        float near = smoothstep(3.2, 1.2, vZ);
        if (m == 0) { albedo = .97 * vTone; spec = .08 * pow(nh, 18.); L = L * .86 + .06; float nw = max(fwidth(vNail), .02); float rimN = smoothstep(nw * 1.3, nw * .3, abs(vNail - .5)); float inN = smoothstep(.48, .56, vNail); albedo = mix(albedo, 1.12, inN * .6); spec += inN * .35 * pow(nh, 14.); ink = rimN * .85; }
        else if (m == 1) { float a = atan(vRest.x, vRest.z - .09); float s = hash(vec2(floor(a * 90.), 3.)); float band = pow(max(1. - abs(dot(normalize(H), normalize(vec3(0., -1., 0.) + n * (.15 + .25 * s)))), 0.), 4.); albedo = .30 * vTone; spec = .55 * band * (.4 + s * .8) * (.35 + sh * .65); }
        else if (m == 2) { // cable knit
          float rib = uv.x * 95.; float c = abs(fract(rib) - .5) * 2.; float v = stripe(uv.y * 105. + c * .9, .32); float col = step(.5, fract(rib / 6.)); float hem = (arm > .5 ? smoothstep(.27, .285, uv.y) : smoothstep(.955, .945, vRest.y)) + step(neckY + .01, vRest.y);
          float knit = mix(v * .55 + smoothstep(.75, 1., c) * .6, smoothstep(.45, .9, c), clamp(hem + col * .6, 0., 1.)); albedo = .80 * (1. - .50 * knit * mix(.35, 1., near)) * vTone; }
        else if (m == 3) { float tw = stripe((uv.x + uv.y) * 160., .35) * near; float seam = smoothstep(.0035, .0015, abs(abs(uv.x) - .105)) * step(vRest.y, .8); albedo = .40 * vTone * (1. - .25 * tw); ink = seam * .8; }
        else if (m == 4) { // herringbone coat, plain lining
          float z = uv.x * 55.; float hb = stripe((uv.y * 150.) + (step(.5, fract(z * .5)) * 2. - 1.) * fract(z) * 2.4, .38); albedo = .56 * vTone * (1. - .34 * hb * mix(.25, 1., near)); float bs = (arm < .5) ? smoothstep(.0030, .0012, abs(vRest.x)) * step(vRest.z, .05) : 0.; ink = bs * .9; if (back) { albedo = .20 + .06 * stripe(uv.x * 60., .4); ink = 0.; } }
        else if (m == 5) { albedo = .64 * vTone * (1. - .18 * stripe((uv.x - uv.y) * 170., .35) * near); }
        else if (m == 6) { acc = 1.; float r = sin(uv.y * 150. + uv.x * 30.) * .5 + .5; albedo = .92 * vTone * (1. - .22 * stripe(vRest.x * 230., .4) * near) * (1. - .30 * step(.72, fract(vRest.y * 9.)) * step(vRest.y, neckY - .05)); L = L * .85 + .10; }
        else if (m == 7) { albedo = .20 * vTone; spec = .75 * pow(nh, 42.) * sh + .14 * pow(nh, 8.); float cap = smoothstep(.0016, .0006, abs(length((vec3(abs(vRest.x), vRest.yz) - vec3(.128, .020, .235)) * vec3(1., .9, 1.)) - .058)) * step(vRest.y, .07); spec += cap * .4; }
        else if (m == 8) { albedo = .46 * vTone * (1. - .5 * stripe(vRest.y * 210., .4)); }
        else if (m == 9) { albedo = .98; }
        else if (m == 10) { albedo = .75; acc = 1.; spec = .9 * pow(nh, 30.) + .3 * rim; }
        else if (m == 11) { albedo = .95 * vTone; spec = .3 * pow(nh, 20.); }
        else if (m == 12) { ink = 1.; }
        else { float a = atan(vRest.y - 1.498, abs(vRest.x) - .0285); if (stripe(a * 9., .62) < .5 && length(vec2(vRest.y - 1.498, abs(vRest.x) - .0285)) > .0185) discard; ink = 1.; }
        float tone = pow(clamp(L * albedo * 1.12 + spec + rim * .10 * up, 0., 1.), .92);
        float id = (m == 12 || m == 13) ? 0. : m == 11 ? 4. / 16. : float(m) / 16.; if (inside && m == 4) id = .9;
        emit(tone, ink, acc, 1., (viewMatrix * vec4(n, 0.)).xyz, vZ, id);
      }`,
  });
}

function eyeMaterial(shared) {
  return new THREE.ShaderMaterial({
    uniforms: { camPosW: shared.camPos, keyDir: shared.keyDir, time: shared.time },
    vertexShader: 'varying vec3 vP, vW; varying float vZ; void main(){ vP = normalize(position); vec4 w = modelMatrix * vec4(position, 1.); vW = normalize(mat3(modelMatrix) * position); vec4 v = viewMatrix * w; vZ = -v.z; gl_Position = projectionMatrix * v; }',
    fragmentShader: /* glsl */`
      ${OUT}
      uniform vec3 camPosW, keyDir; uniform float time; varying vec3 vP, vW; varying float vZ;
      void main(){
        float r = length(vP.xy), a = atan(vP.y, vP.x); float tone = .90 - .45 * smoothstep(.35, .9, vP.y + .25) - .15 * smoothstep(.6, 1., r);
        float iris = smoothstep(.43, .40, r); float rays = .5 + .5 * sin(a * 26. + sin(a * 7.) * 2.); float col = mix(.30, .62, smoothstep(.17, .33, r) * (.45 + .55 * rays)); col *= .75 + .45 * smoothstep(.2, -.3, vP.y); col *= 1. - smoothstep(.34, .42, r); col = mix(col, 0., smoothstep(.205, .175, r));
        tone = mix(tone, col, iris * step(0., vP.z)); vec2 h1 = vP.xy - vec2(-.13, .15), h2 = vP.xy - vec2(.12, -.14); float gl = smoothstep(.10, .07, length(h1)) + .7 * smoothstep(.055, .035, length(h2)); tone = mix(tone, 1., clamp(gl, 0., 1.) * step(0., vP.z));
        emit(tone, 0., 0., 1., vec3(0., 0., 1.), vZ, 0.);
      }`,
  });
}
