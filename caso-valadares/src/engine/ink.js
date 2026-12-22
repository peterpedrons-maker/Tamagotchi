// "Ink and stipple" look: the scene is drawn small into tone + geometry buffers, then outlines are
// found and the tone is dithered onto short palettes. Lamp light is dithered in as an amber palette.
import * as THREE from 'three';

// What every scene material writes. tone 0..1, ink 0..1 (forces black), ramp = palette number, warm = 0..1 share of lamp light,
// cls: 1 character, .5 set, 0 sky
export const OUT = /* glsl */`
layout(location = 1) out highp vec4 gGeo;
void emit(float tone, float ink, float ramp, float warm, float cls, vec3 n, float depth, float id) { gl_FragColor = vec4(tone, ink, floor(ramp + .5) + clamp(warm, 0., .98), cls); gGeo = vec4(normalize(n).xy, depth, id); }`;

const hex = h => { const n = parseInt(h.slice(1), 16); return new THREE.Vector3((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); };
const RAMPS = [
  ['#07060f', '#17163a', '#34366b', '#666a9f', '#a9aacd', '#f6eedd'], // 0 moonlit indigo
  ['#0b0710', '#33182f', '#74383a', '#bd7442', '#eebd77', '#fff2d2'], // 1 lamplight (picked by warmth)
  ['#12070d', '#4a1620', '#a03a1e', '#ec8226', '#ffc36a', '#fff3d6'], // 2 orange
  ['#0f0610', '#3c1030', '#7c1f3c', '#bf4452', '#ee9a8a', '#ffe9d8'], // 3 wine
  ['#050c14', '#0e2b3a', '#1c5a5c', '#3f927c', '#97cfa4', '#eef6d6'], // 4 green
  ['#0d0912', '#3b2526', '#7d5526', '#c89a35', '#f3d676', '#fffbe0'], // 5 gold
  ['#0a0712', '#231c33', '#4d4256', '#93816f', '#d6c3a0', '#fff6e2'], // 6 ivory
  ['#060818', '#132a5e', '#2b5b9e', '#5f9fd0', '#aedbea', '#ffffff'], // 7 glass and water
].map(r => r.map(hex)).flat();

export function createInk(renderer) {
  const target = new THREE.WebGLRenderTarget(4, 4, { count: 2, type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
  const mat = new THREE.ShaderMaterial({
    uniforms: { tTone: { value: target.textures[0] }, tGeo: { value: target.textures[1] }, px: { value: new THREE.Vector2() }, ramps: { value: RAMPS }, fade: { value: 0 }, vign: { value: 1 }, sepia: { value: 0 }, plain: { value: 0 }, rainy: { value: 0 }, time: { value: 0 }, flash: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform sampler2D tTone, tGeo; uniform vec2 px; uniform vec3 ramps[48]; uniform float plain, fade, vign, sepia, rainy, time, flash;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + 1.), f.x), f.y); }
      float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
      float bayer8(vec2 a){ return ((bayer2(.25 * a) * .25 + bayer2(.5 * a)) * .25 + bayer2(a)); }
      void main(){
        vec4 c = texture2D(tTone, vUv), g = texture2D(tGeo, vUv); float tone = c.r, ink = c.g; bool isChar = c.a > .75, isSky = c.a < .25; float rampI = floor(c.b + .001), warm = fract(c.b + .001);
        float asp = px.y / px.x; if (isSky) { vec2 q = vec2(vUv.x * asp, vUv.y); float cl = vn(q * vec2(2.2, 4.) + vec2(time * .012, 0.)) * .6 + vn(q * vec2(5., 9.) + vec2(time * .02, 3.)) * .4; tone = .10 + .34 * smoothstep(.35, .85, cl) * (.4 + .6 * vUv.y) + flash * .5 * cl; rampI = 0.; warm = 0.; }
        float edge = 0., halo = 0., crease = 0.;
        for (int i = 0; i < 4; i++) {
          vec2 o = (i == 0 ? vec2(1, 0) : i == 1 ? vec2(-1, 0) : i == 2 ? vec2(0, 1) : vec2(0, -1)) * px;
          vec4 c2 = texture2D(tTone, vUv + o), g2 = texture2D(tGeo, vUv + o); float dz = g2.z - g.z;
          if (isChar) {
            if (c2.a < .75) { if (dz > -.05) edge = 1.; }
            else { float th = .010 + g.z * .006; float same = step(abs(g2.w - g.w), .005) * step(distance(g.xy, g2.xy), .45); if (dz > th * (1. + 2.2 * same)) edge = 1.; if (abs(g2.w - g.w) > .01 && dz > -.002) edge = max(edge, .85); float nd = distance(g.xy, g2.xy); bool a5 = abs(g.w - .5) < .003, b5 = abs(g2.w - .5) < .003; if ((a5 && (g2.w > .44 && g2.w < .66 || abs(g2.w - .154) < .004) || b5 && (g.w > .44 && g.w < .66 || abs(g.w - .154) < .004)) && dz < .16) edge = 0.; else crease = max(crease, smoothstep(.42, .75, nd) * step(-.001, dz)); }
          } else {
            if (c2.a > .75) { if (dz < .05) halo = 1.; }
            else if (!isSky) { float far = smoothstep(11., 3., g.z); if (dz > .035 + g.z * .022 || c2.a < .25) edge = 1.; float nd = distance(g.xy, g2.xy); if (nd > .22) edge = max(edge, .30 + .55 * far); if (abs(g2.w - g.w) > .002 && dz > -.004) edge = max(edge, .75 * far); }
          }
        }
        if (isChar) { tone = mix(tone, 0., max(edge, crease * .55)); tone = mix(tone, 0., ink); }
        else if (!isSky) { float lit = smoothstep(.20, .34, tone); tone = mix(tone, mix(min(1., tone + .17), tone * .22, lit), edge * (.9 - .25 * step(12., g.z))); tone = mix(tone, .02, ink); tone = mix(tone, max(tone, .62), halo * .8); }
        if (rainy > .5) { float v = 0.; for (int i = 0; i < 3; i++) { float k = 26. + float(i) * 22.; vec2 r = vec2(vUv.x * asp + vUv.y * .06, vUv.y) * vec2(k, k * .13); float col = floor(r.x); r.y += time * (5. - float(i)) + h21(vec2(col, float(i))) * 17.; v += step(.80, h21(vec2(col, floor(r.y)))) * smoothstep(.10, .03, abs(fract(r.x) - .5)) * smoothstep(0., .5, fract(r.y)) * step(fract(r.y), .8) * (.26 - float(i) * .06); } tone += v * (isChar ? .5 : 1.); }
        vec2 q = vUv - .5; tone *= 1. - vign * .55 * smoothstep(.30, .80, length(q * vec2(.9, 1.)));
        tone *= 1. - fade;
        float b = bayer8(gl_FragCoord.xy) + 1. / 128.; float v = clamp(tone, 0., 1.) * 5.; int i = int(floor(v + b)); i = i > 5 ? 5 : i;
        float b2 = bayer8(gl_FragCoord.xy + vec2(3., 5.)) + 1. / 128.; int r = int(rampI); if (r == 0 && warm * 1.25 - .10 > b2) r = 1; if (sepia > .5) r = 6;
        vec3 col = ramps[r * 6 + i]; gl_FragColor = vec4(plain > .5 ? vec3(clamp(tone, 0., 1.)) : col, 1.);
      }`,
    depthTest: false, depthWrite: false, toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), cam = new THREE.Camera(), sc = new THREE.Scene(); quad.frustumCulled = false; sc.add(quad);
  return {
    mat, target,
    resize(w, h) { target.setSize(w, h); mat.uniforms.px.value.set(1 / w, 1 / h); },
    render(scene, camera, out = null) { renderer.setRenderTarget(target); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(out); renderer.render(sc, cam); renderer.setRenderTarget(null); },
  };
}
