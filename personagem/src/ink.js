// Two-pass "ink and stipple" look: the scene is drawn small into tone + normal/depth buffers,
// then outlines are found and the tone is dithered onto a short palette.
import * as THREE from 'three';

// What every scene material must write: r tone, g ink, b accent, a class (1 character, .5 street, 0 sky) / normal + depth
export const OUT = /* glsl */`
layout(location = 1) out highp vec4 gGeo;
void emit(float tone, float ink, float accent, float cls, vec3 n, float depth, float id) { gl_FragColor = vec4(tone, ink, accent, cls); gGeo = vec4(normalize(n).xy, depth, id); }`;

const hex = h => { const c = new THREE.Color(h); return new THREE.Vector3(...['r', 'g', 'b'].map(k => c.clone().convertLinearToSRGB()[k])); };
const RAMP = ['#07060f', '#17163a', '#34366b', '#666a9f', '#a9aacd', '#f6eedd'].map(hex);
const WARM = ['#12070d', '#4a1620', '#a03a1e', '#ec8226', '#ffc36a', '#fff3d6'].map(hex);

export function createInk(renderer) {
  const target = new THREE.WebGLRenderTarget(4, 4, { count: 2, type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
  const mat = new THREE.ShaderMaterial({
    uniforms: { tTone: { value: target.textures[0] }, tGeo: { value: target.textures[1] }, px: { value: new THREE.Vector2() }, ramp: { value: RAMP }, warm: { value: WARM }, stipple: { value: 1 }, line: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform sampler2D tTone, tGeo; uniform vec2 px; uniform vec3 ramp[6]; uniform vec3 warm[6]; uniform float stipple, line;
      float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
      float bayer8(vec2 a){ return ((bayer2(.25 * a) * .25 + bayer2(.5 * a)) * .25 + bayer2(a)); }
      vec3 pick(vec3 r[6], int i){ return i <= 0 ? r[0] : i == 1 ? r[1] : i == 2 ? r[2] : i == 3 ? r[3] : i == 4 ? r[4] : r[5]; }
      void main(){
        vec4 c = texture2D(tTone, vUv), g = texture2D(tGeo, vUv); float tone = c.r, ink = c.g; bool isChar = c.a > .75; bool isSky = c.a < .25;
        float edge = 0., halo = 0., crease = 0.;
        for (int i = 0; i < 4; i++) {
          vec2 o = (i == 0 ? vec2(1, 0) : i == 1 ? vec2(-1, 0) : i == 2 ? vec2(0, 1) : vec2(0, -1)) * px;
          vec4 c2 = texture2D(tTone, vUv + o), g2 = texture2D(tGeo, vUv + o); float dz = g2.z - g.z;
          if (isChar) {
            if (c2.a < .75) edge = 1.;
            else { float th = .010 + g.z * .006; if (dz > th) edge = 1.; if (abs(g2.w - g.w) > .01 && dz > -.002) edge = max(edge, .85); float nd = distance(g.xy, g2.xy); crease = max(crease, smoothstep(.42, .75, nd) * step(-.001, dz)); }
          } else {
            if (c2.a > .75) halo = 1.;
            else if (!isSky) { if (dz > .12 + g.z * .05 || c2.a < .25) edge = 1.; if (distance(g.xy, g2.xy) > .25) edge = max(edge, .8); }
          }
        }
        if (isChar) { tone = mix(tone, 0., max(edge, crease * .8) * line); tone = mix(tone, 0., ink); }
        else { tone = max(tone, max(edge * .60 * exp(-g.z * .035), ink)); tone = mix(tone, .80, halo * line); }
        float v = clamp(tone, 0., 1.) * 5.; float th = mix(.5, bayer8(gl_FragCoord.xy) + 1. / 128., stipple); int i = int(floor(v + th)); i = i > 5 ? 5 : i;
        vec3 col = c.b > .5 && !(halo > .5 && !isChar) ? pick(warm, i) : pick(ramp, i);
        gl_FragColor = vec4(col, 1.);
      }`,
    depthTest: false, depthWrite: false, toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), cam = new THREE.Camera(), sc = new THREE.Scene(); quad.frustumCulled = false; sc.add(quad);
  return {
    mat,
    resize(w, h) { target.setSize(w, h); mat.uniforms.px.value.set(1 / w, 1 / h); },
    render(scene, camera) { renderer.setRenderTarget(target); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(sc, cam); },
  };
}
