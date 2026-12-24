// The painted look: every material picks its colour from short palettes ("ramps") that blend softly from shadow to
// light. A second pass draws the ink outlines from depth and shape, and a third one smooths their edges.
import * as THREE from 'three';

export const RAMPS = [
  ['#080713', '#1b1a42', '#3a3d78', '#6c72ab', '#afb2d6', '#f6eedd'], // 0 moonlit indigo
  ['#0d0812', '#351a2f', '#74403a', '#ba7746', '#ecbd7c', '#fff2d2'], // 1 lamplight (picked by warmth)
  ['#16080d', '#50181e', '#a53d1f', '#ea8029', '#ffbf68', '#fff3d6'], // 2 orange
  ['#13070f', '#43112e', '#82223b', '#bf4650', '#eb9a8a', '#ffe9d8'], // 3 wine
  ['#06101a', '#10303d', '#1f5f5e', '#429278', '#97cba0', '#eef6d6'], // 4 green
  ['#110b12', '#402926', '#835a28', '#c99b3a', '#f1d47a', '#fffbe0'], // 5 gold
  ['#0e0a16', '#2c243a', '#5b4f61', '#9c8a7a', '#d8c7a8', '#fff6e2'], // 6 ivory
  ['#080a1c', '#163064', '#2f60a2', '#62a2d1', '#b0dcea', '#ffffff'], // 7 glass and water
  ['#1f0c18', '#5b2a35', '#a55f52', '#db9a7b', '#f4c9a8', '#fff0de'], // 8 fair skin
  ['#1a0b14', '#4e2529', '#8f5239', '#c98a5c', '#e9b98a', '#fde5c4'], // 9 tan skin
  ['#12080f', '#34171c', '#56291f', '#82472e', '#a96942', '#d6a071'], // 10 brown skin
  ['#0b0710', '#24131a', '#4b2a23', '#7d4b32', '#b47c50', '#e8bd8a'], // 11 brown hair
  ['#07060e', '#131220', '#272638', '#454561', '#7f819e', '#cbd0e0'], // 12 black hair
  ['#15131f', '#48424e', '#857d82', '#bab2ae', '#e3ddd5', '#fffdf8'], // 13 silver hair
  ['#0a0c1c', '#18233f', '#2c4163', '#4d6a8c', '#86a3b8', '#d5e2e2'], // 14 slate blue cloth
  ['#170d10', '#49302a', '#86603f', '#b98f60', '#dcbc8c', '#faeccd'], // 15 camel cloth
  ['#0a0911', '#1d1b28', '#393644', '#605b68', '#97909a', '#dcd5d3'], // 16 charcoal cloth
  ['#1a0a08', '#4c1c12', '#8d3f1f', '#c46f33', '#e8a861', '#fbe2b5'], // 17 auburn hair
  ['#10201c', '#23492e', '#4d7a3a', '#8aa945', '#c9cf6c', '#f7f0b6'], // 18 meadow in the sun
  ['#170c0d', '#45251d', '#7a4a2e', '#ab7747', '#d6a86f', '#f5dcae'], // 19 beaten earth
  ['#1b1206', '#5c3a10', '#b07a1c', '#e9b52c', '#fbdc62', '#fff6c4'], // 20 yellow ipe, straw
];
const SW = 128, rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
// Colours glide between the stops, lingering a little on each one: soft, but still a drawing.
const data = new Uint8Array(SW * RAMPS.length * 4);
RAMPS.forEach((r, j) => { const c = r.map(rgb); for (let i = 0; i < SW; i++) { const v = i / (SW - 1) * 5, k = Math.min(4, Math.floor(v)); let f = v - k; f = f * .55 + f * f * (3 - 2 * f) * .45; for (let q = 0; q < 3; q++) data[(j * SW + i) * 4 + q] = Math.round(c[k][q] + (c[k + 1][q] - c[k][q]) * f); data[(j * SW + i) * 4 + 3] = 255; } });
const swatches = new THREE.DataTexture(data, SW, RAMPS.length); swatches.minFilter = swatches.magFilter = THREE.LinearFilter; swatches.needsUpdate = true;
export const PAINT = { tRamp: { value: swatches } };

// What every scene material writes. tone 0..1, ink 0..1 (forces black), ramp = palette number, warm = 0..1 share of lamp light,
// cls: 1 character, .5 set, 0 sky
export const OUT = /* glsl */`
uniform sampler2D tRamp;
layout(location = 1) out highp vec4 gGeo;
vec3 rampAt(float r, float t) { return texture2D(tRamp, vec2((.5 + clamp(t, 0., 1.) * ${SW - 1}.) / ${SW}., (r + .5) / ${RAMPS.length}.)).rgb; }
vec3 paint(float tone, float ramp, float warm) { ramp = floor(ramp + .5); vec3 c = rampAt(ramp, tone); return ramp < .5 ? mix(c, rampAt(1., tone), smoothstep(.05, .85, warm)) : c * mix(vec3(.90, .95, 1.10), vec3(1.05, 1., .90), clamp(warm * 1.2, 0., 1.)); }
void emitC(vec3 col, float ink, float cls, vec3 n, float depth, float id) { gl_FragColor = vec4(mix(col, vec3(.030, .024, .070), clamp(ink, 0., 1.)), cls); gGeo = vec4(normalize(n).xy, depth, id); }
void emit(float tone, float ink, float ramp, float warm, float cls, vec3 n, float depth, float id) { emitC(paint(tone, ramp, warm), ink, cls, n, depth, id); }
// see-through things blend their colour and leave the shape buffer alone
void emitGlass(vec3 col, float a) { gl_FragColor = vec4(col * a, a); gGeo = vec4(0.); }`;
export const GLASS = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', FLAT = { depthTest: false, depthWrite: false, toneMapped: false };

export function createInk(renderer) {
  const near = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter };
  const target = new THREE.WebGLRenderTarget(4, 4, { count: 2, type: THREE.HalfFloatType, ...near, depthBuffer: true }), drawn = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...PAINT, tTone: { value: target.textures[0] }, tGeo: { value: target.textures[1] }, px: { value: new THREE.Vector2() }, line: { value: 1 }, fade: { value: 0 }, hole: { value: 1 }, vign: { value: 1 }, sepia: { value: 0 }, plain: { value: 0 }, rainy: { value: 0 }, fog: { value: 0 }, day: { value: 0 }, studio: { value: 0 }, time: { value: 0 }, flash: { value: 0 }, night: { value: 0 }, dusk: { value: 0 }, lamps: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) } },
    vertexShader: VERT,
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform sampler2D tTone, tGeo, tRamp; uniform vec2 px; uniform float line, plain, fade, hole, vign, sepia, rainy, fog, day, studio, time, flash, night, dusk; uniform vec4 lamps[8]; // lamps: where on the picture, how wide, how strong
      vec3 rampAt(float r, float t) { return texture2D(tRamp, vec2((.5 + clamp(t, 0., 1.) * ${SW - 1}.) / ${SW}., (r + .5) / ${RAMPS.length}.)).rgb; }
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + 1.), f.x), f.y); }
      float luma(vec3 c){ return dot(c, vec3(.30, .55, .15)); }
      const vec3 INK = vec3(.030, .024, .070);
      void main(){
        vec4 c = texture2D(tTone, vUv), g = texture2D(tGeo, vUv); vec3 col = c.rgb; bool isChar = c.a > .75, isSky = c.a < .25;
        float asp = px.y / px.x; if (isSky) { vec2 q = vec2(vUv.x * asp, vUv.y); float cl = vn(q * vec2(2.2, 4.) + vec2(time * .012, 0.)) * .6 + vn(q * vec2(5., 9.) + vec2(time * .02, 3.)) * .4; col = rampAt(0., .10 + .34 * smoothstep(.35, .85, cl) * (.4 + .6 * vUv.y) + flash * .5 * cl); if (day > .001) { vec3 dy = mix(rampAt(6., .93), rampAt(7., .66), smoothstep(.45, 1., vUv.y)); dy = mix(dy, rampAt(6., .99), smoothstep(.42, .72, cl) * .85); dy += vec3(.20, .04, -.12) * (1. - day) * smoothstep(1., .4, vUv.y); col = mix(col, dy, day); } if (studio > .5) { vec2 k = (vUv - vec2(.5, .56)) * vec2(asp, 1.); float r = length(k), an = atan(k.y, k.x); float ray = smoothstep(.0, .02, abs(fract(an * 16. / 6.2832) - .5) - .25); float dm = smoothstep(.02, .0, abs(abs(fract(k.x * 7.) - .5) + abs(fract(k.y * 7.) - .5) - .5)); col = rampAt(3., clamp(.40 - .42 * r + .020 * ray * smoothstep(.1, .5, r) + .030 * dm * smoothstep(.75, .2, r), .03, 1.)); col = mix(col, INK, .16 * studio); if (studio > 1.) col = mix(col, rampAt(0., .16 - .12 * r), studio - 1.); if (studio > 7.) col = vec3(step(8.5, studio)); /* flat black or white, to cut an item out for the pockets */ } }
        float edge = 0., crease = 0.; vec4 hit = vec4(0.); bool lock = isChar && abs(g.w - .0385) < .004;
        for (int i = 0; i < 4; i++) {
          vec2 o = (i == 0 ? vec2(1, 0) : i == 1 ? vec2(-1, 0) : i == 2 ? vec2(0, 1) : vec2(0, -1)) * px * line;
          float a2 = texture2D(tTone, vUv + o).a; vec4 g2 = texture2D(tGeo, vUv + o); float dz = g2.z - g.z, nd = distance(g.xy, g2.xy);
          if (lock) hit[i] = a2 < .75 ? step(-.05, dz) : step(.010 + g.z * .006, dz) * step(.01, abs(g2.w - g.w));
          if (isChar) {
            if (a2 < .75) { if (dz > -.05) edge = 1.; }
            else { bool k1 = abs(g.w - .154) < .004 || abs(g.w - .5) < .003, k2 = abs(g2.w - .154) < .004 || abs(g2.w - .5) < .003, sk = g.w < .004 && g2.w < .004; float th = (k1 && k2 ? .038 : .010) + g.z * .006; float same = step(abs(g2.w - g.w), .005) * step(nd, .45); bool hr = abs(g.w - .0385) < .004 && abs(g2.w - .0385) < .004; if (dz > th * (1. + 2.2 * same + (hr ? 3. : 0.))) edge = max(edge, hr ? .55 : 1.); if (abs(g2.w - g.w) > .01 && dz > -.002) edge = max(edge, .80); bool a5 = abs(g.w - .5) < .003, b5 = abs(g2.w - .5) < .003; if ((a5 && (g2.w > .44 && g2.w < .66 || abs(g2.w - .154) < .004) || b5 && (g.w > .44 && g.w < .66 || abs(g.w - .154) < .004)) && dz < .16) edge = 0.; else if (!hr) crease = max(crease, smoothstep(sk ? .75 : .45, sk ? 1.2 : .85, nd) * step(-.001, dz)); }
          } else if (g.w > .9945) { if (g.w > .998 && g2.w < .9945 && a2 < .75 && (a2 < .25 || dz > .30 + g.z * .03)) hit[i] = .8; // leaves and blades: only the outline of the whole mass
          } else if (a2 < .75 && !isSky && g2.w > .9945) { if (dz > .35 + g.z * .04) hit[i] = 1.;
          } else if (a2 < .75 && !isSky) { float far = smoothstep(30., 9., g.z); float e = 0.; if (dz > .035 + g.z * .008 || a2 < .25) e = 1.; if (nd > .22) e = max(e, .30 + .55 * far); if (abs(g2.w - g.w) > .002 && dz > -.004) e = max(e, .75 * far); hit[i] = e; }
        }
        /* things thinner than their own outline keep their colour instead of turning into a black tangle */
        if (!isChar) { float px2 = min(hit.x, hit.y), py2 = min(hit.z, hit.w); float thin = max(px2, py2); edge = max(max(hit.x, hit.y), max(hit.z, hit.w)) * (1. - .72 * thin); }
        if (lock) { float thin = max(min(hit.x, hit.y), min(hit.z, hit.w)); edge *= .62 * (1. - .85 * thin); } // a hair is its own line
        if (isChar) { float e = max(edge * .92, crease * .40); col = mix(col, mix(INK, col * .22, .45), e); }
        else if (!isSky) { float t = luma(col), lit = smoothstep(.10, .24, t); col = mix(col, mix(col * 1.25 + vec3(.030, .032, .062), col * .22, lit), edge * .85); }
        if (rainy > .5 && studio < .5 && !isChar) { float deep = isSky ? 1. : smoothstep(6., 15., g.z); // up close the rain is really there (yard.js); this is the grey of the distance
           float v = 0.; for (int i = 0; i < 3; i++) { float k = 26. + float(i) * 22.; vec2 r = vec2(vUv.x * asp + vUv.y * .06, vUv.y) * vec2(k, k * .13); float cx = floor(r.x); r.y += time * (5. - float(i)) + h21(vec2(cx, float(i))) * 17.; v += step(.80, h21(vec2(cx, floor(r.y)))) * smoothstep(.07, .02, abs(fract(r.x) - .5)) * smoothstep(0., .5, fract(r.y)) * step(fract(r.y), .8) * (.30 - float(i) * .07); } col = mix(col, vec3(.17, .20, .36), deep * .16) + vec3(.62, .70, .95) * v * deep * .62; }
        if (fog > .01 && studio < .5) { // mountain fog: it lies low, drifts, and takes the far houses first
           float d = isSky ? 40. : g.z, low = smoothstep(1.05, .10, vUv.y), dr = vn(vec2(vUv.x * asp * 2.2 + time * .030, vUv.y * 5. - time * .012)) * .6 + vn(vec2(vUv.x * asp * 5. - time * .045, vUv.y * 9.)) * .4;
           float k = fog * clamp(smoothstep(4., 24., d) * (.62 + .60 * dr) * (.55 + .55 * low), 0., .86); vec3 mist = mix(rampAt(0., .40), rampAt(7., .52), .45) * (.80 + .35 * dr); mist = mix(mist, mix(rampAt(6., .90), rampAt(7., .84), .35) * (.94 + .10 * dr), day); k *= 1. - .55 * day; float glowy = smoothstep(.42, .85, luma(col)) * (1. - day); col = mix(col, mist, k * (1. - .72 * glowy)); }
        if (dusk > .001) col = mix(col, col * vec3(1.13, .90, .72) + vec3(.045, .012, .010), dusk);
        if (night > .001) { float w = 0.; for (int i = 0; i < 8; i++) { if (lamps[i].w <= 0.) continue; vec2 d = (vUv - lamps[i].xy) * vec2(asp, 1.7); w += lamps[i].w * exp(-dot(d, d) / (lamps[i].z * lamps[i].z)); } w = min(w, 1.); float t = luma(col); vec3 cold = mix(rampAt(0., t * .82 + .02), col * vec3(.36, .44, .78), .50); vec3 warm = col * vec3(1.08, .86, .62) + vec3(.03, .012, 0.); col = mix(col, mix(cold, warm, w), night); }
        vec2 q = vUv - .5; float vg = vign * (1. - .45 * day) * smoothstep(.30, .85, length(q * vec2(.9, 1.))); col = mix(col, col * vec3(.40, .36, .52), vg * .85);
        if (sepia > .5) col = rampAt(6., luma(col)); if (plain > .5) col = vec3(luma(col));
        // between rooms the picture closes to a keyhole, and opens from one
        if (fade > 0. && hole > .5) { float s = 7.2 * pow(1. - fade, 2.3); vec2 q = (vUv - .5) * vec2(px.y / px.x, 1.); q.y -= .03; float hw = mix(.155, .070, clamp((q.y / max(s, 1e-3) + .52) / .46, 0., 1.)) * s; float c = length(q) - .20 * s, k = max(abs(q.x) - hw, max(q.y, -q.y - .52 * s)); float d = min(c, k), w = px.y * 1.2; vec3 rim = mix(vec3(.94, .70, .33), vec3(.42, .20, .10), smoothstep(.0, .022, d)); vec3 plate = mix(rim, INK, smoothstep(.020 - w, .020 + w, d)); col = s < .02 ? INK : mix(col, plate, smoothstep(-w, w, d)); }
        else col = mix(col, plain > .5 ? vec3(0.) : INK, fade);
        gl_FragColor = vec4(col, 1.);
      }`, ...FLAT,
  });
  // edge smoothing (a compact FXAA)
  const smooth = new THREE.ShaderMaterial({
    uniforms: { tMap: { value: drawn.texture }, px: mat.uniforms.px, crisp: { value: 0 } }, vertexShader: VERT, // crisp: how much to sharpen a picture that is painted smaller than it is shown
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float crisp; float lm(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
      void main(){
        vec3 m = texture2D(tMap, vUv).rgb; float a = lm(texture2D(tMap, vUv + vec2(-.5, -.5) * px).rgb), b = lm(texture2D(tMap, vUv + vec2(.5, -.5) * px).rgb), c = lm(texture2D(tMap, vUv + vec2(-.5, .5) * px).rgb), d = lm(texture2D(tMap, vUv + vec2(.5, .5) * px).rgb), e = lm(m);
        float lo = min(e, min(min(a, b), min(c, d))), hi = max(e, max(max(a, b), max(c, d))); if (hi - lo < max(.020, hi * .06)) { gl_FragColor = vec4(m, 1.); return; }
        vec2 dir = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float rd = max((a + b + c + d) * .03125, .0078); dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + rd), -6., 6.) * px;
        vec3 A = .5 * (texture2D(tMap, vUv + dir * (1. / 3. - .5)).rgb + texture2D(tMap, vUv + dir * (2. / 3. - .5)).rgb), B = A * .5 + .25 * (texture2D(tMap, vUv - dir * .5).rgb + texture2D(tMap, vUv + dir * .5).rgb); float l = lm(B);
        vec3 o = l < lo || l > hi ? A : B; float k = lm(o), s = clamp(k + (k - (a + b + c + d) * .25) * crisp * 1.6, lo, hi); gl_FragColor = vec4(o * (s + .02) / (k + .02), 1.);
      }`, ...FLAT,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), cam = new THREE.Camera(), sc = new THREE.Scene(); quad.frustumCulled = false; sc.add(quad);
  return {
    mat, target,
    resize(w, h, line = 1, crisp = 0) { smooth.uniforms.crisp.value = crisp; target.setSize(w, h); drawn.setSize(w, h); mat.uniforms.px.value.set(1 / w, 1 / h); mat.uniforms.line.value = line; },
    render(scene, camera, out = null) { renderer.setRenderTarget(target); renderer.clear(); renderer.render(scene, camera); quad.material = mat; renderer.setRenderTarget(drawn); renderer.render(sc, cam); quad.material = smooth; renderer.setRenderTarget(out); renderer.render(sc, cam); renderer.setRenderTarget(null); },
  };
}
