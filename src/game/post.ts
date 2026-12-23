import * as THREE from "three";

/**
 * Camera pipeline: the scene is rendered in linear HDR with multisampling, then
 * bloom (progressive down/up-sampling), filmic tone mapping, a light grade,
 * vignette and dithering. The optional PS1 filter takes the graded picture.
 */

export type Quality = "low" | "medium" | "high" | "ultra";

export interface QualityDef {
  /** pixels on the short side of the screen */
  short: number;
  samples: number;
  bloom: boolean;
  shadow: number;
  /** how far scenery chunks are drawn (metres) */
  view: number;
  /** texture size of the surface atlases */
  tiles: number;
  /** density of grass and small plants */
  plants: number;
}

export const QUALITY: Record<Quality, QualityDef> = {
  low: { short: 480, samples: 0, bloom: false, shadow: 1024, view: 520, tiles: 256, plants: 0.4 },
  medium: { short: 720, samples: 2, bloom: true, shadow: 2048, view: 760, tiles: 512, plants: 0.75 },
  high: { short: 900, samples: 4, bloom: true, shadow: 2048, view: 1050, tiles: 512, plants: 1 },
  ultra: { short: 1440, samples: 4, bloom: true, shadow: 4096, view: 1400, tiles: 512, plants: 1 },
};

const KEY = "dekotora-gfx";

export function loadQuality(): Quality {
  try {
    const v = localStorage.getItem(KEY) as Quality | null;
    if (v && v in QUALITY) return v;
  } catch {
    /* private mode */
  }
  // phones start at medium; the game steps the resolution down if it struggles
  return window.matchMedia?.("(pointer: coarse)").matches ? "medium" : "high";
}

export function saveQuality(q: Quality): void {
  try {
    localStorage.setItem(KEY, q);
  } catch {
    /* private mode */
  }
}

const VERT = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

function pass(fragmentShader: string, uniforms: Record<string, THREE.IUniform>): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
}

const LEVELS = 5;

export class Post {
  private main: THREE.WebGLRenderTarget;
  private mips: THREE.WebGLRenderTarget[] = [];
  private scene = new THREE.Scene();
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private first: THREE.ShaderMaterial;
  private down: THREE.ShaderMaterial;
  private up: THREE.ShaderMaterial;
  private final: THREE.ShaderMaterial;
  bloom = true;
  exposure = 1;
  bloomPower = 0.09;
  saturation = 1.08;
  contrast = 1.04;

  constructor(samples: number) {
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples });
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    const src = () => ({ value: null as THREE.Texture | null });
    const px = () => ({ value: new THREE.Vector2() });
    this.first = pass(
      /* glsl */ `
      uniform sampler2D src; uniform vec2 px; varying vec2 vUv;
      vec3 tap(vec2 o) { vec3 c = min(texture2D(src, vUv + o * px).rgb, vec3(24.0)); return c; }
      void main() {
        // average weighted by darkness, so single hot pixels do not flicker
        vec3 a = tap(vec2(-1.0, -1.0)), b = tap(vec2(1.0, -1.0)), c = tap(vec2(-1.0, 1.0)), d = tap(vec2(1.0, 1.0));
        vec4 w = 1.0 / (1.0 + vec4(max(a.r, max(a.g, a.b)), max(b.r, max(b.g, b.b)), max(c.r, max(c.g, c.b)), max(d.r, max(d.g, d.b))));
        vec3 s = (a * w.x + b * w.y + c * w.z + d * w.w) / (w.x + w.y + w.z + w.w);
        float l = max(s.r, max(s.g, s.b));
        s *= clamp((l - 0.75) / max(l, 1e-4), 0.0, 1.0);
        gl_FragColor = vec4(s, 1.0);
      }`,
      { src: src(), px: px() },
    );
    this.down = pass(
      /* glsl */ `
      uniform sampler2D src; uniform vec2 px; varying vec2 vUv;
      void main() {
        vec3 c = texture2D(src, vUv).rgb * 4.0;
        c += texture2D(src, vUv + px * vec2(-1.0, -1.0)).rgb + texture2D(src, vUv + px * vec2(1.0, -1.0)).rgb;
        c += texture2D(src, vUv + px * vec2(-1.0, 1.0)).rgb + texture2D(src, vUv + px * vec2(1.0, 1.0)).rgb;
        gl_FragColor = vec4(c / 8.0, 1.0);
      }`,
      { src: src(), px: px() },
    );
    this.up = pass(
      /* glsl */ `
      uniform sampler2D src; uniform vec2 px; varying vec2 vUv;
      void main() {
        vec3 c = vec3(0.0);
        c += texture2D(src, vUv + px * vec2(-1.0, 0.0)).rgb * 2.0 + texture2D(src, vUv + px * vec2(1.0, 0.0)).rgb * 2.0;
        c += texture2D(src, vUv + px * vec2(0.0, -1.0)).rgb * 2.0 + texture2D(src, vUv + px * vec2(0.0, 1.0)).rgb * 2.0;
        c += texture2D(src, vUv + px * vec2(-0.7, -0.7)).rgb + texture2D(src, vUv + px * vec2(0.7, 0.7)).rgb;
        c += texture2D(src, vUv + px * vec2(0.7, -0.7)).rgb + texture2D(src, vUv + px * vec2(-0.7, 0.7)).rgb;
        gl_FragColor = vec4(c / 12.0, 1.0);
      }`,
      { src: src(), px: px() },
    );
    this.up.blending = THREE.CustomBlending;
    this.up.blendSrc = THREE.OneFactor;
    this.up.blendDst = THREE.OneFactor;
    this.up.transparent = true;
    this.final = pass(
      /* glsl */ `
      uniform sampler2D src; uniform sampler2D glow; uniform vec4 k; uniform float bloomK; uniform float time; varying vec2 vUv;
      // ACES fitted curve (Stephen Hill)
      vec3 aces(vec3 c) {
        c = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c;
        c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081);
        return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0);
      }
      void main() {
        vec3 c = texture2D(src, vUv).rgb;
        if (bloomK > 0.0) c += texture2D(glow, vUv).rgb * bloomK;
        vec2 v = vUv - 0.5;
        c *= k.x * (1.0 - dot(v, v) * 0.42);
        c = aces(c);
        c = pow(c, vec3(1.0 / 2.2));
        c = mix(vec3(0.5), c, k.z);
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        c = mix(vec3(l), c, k.y);
        // half a step of noise hides banding in the sky
        float n = fract(sin(dot(gl_FragCoord.xy + time, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
        gl_FragColor = vec4(c + n / 170.0, 1.0);
      }`,
      { src: src(), glow: src(), k: { value: new THREE.Vector4() }, bloomK: { value: 0 }, time: { value: 0 } },
    );
  }

  setSize(w: number, h: number): void {
    this.main.setSize(w, h);
    this.mips.forEach((m) => m.dispose());
    this.mips = [];
    let mw = w;
    let mh = h;
    for (let i = 0; i < LEVELS; i++) {
      mw = Math.max(2, Math.ceil(mw / 2));
      mh = Math.max(2, Math.ceil(mh / 2));
      this.mips.push(new THREE.WebGLRenderTarget(mw, mh, { type: THREE.HalfFloatType, depthBuffer: false }));
    }
  }

  private blit(r: THREE.WebGLRenderer, mat: THREE.ShaderMaterial, from: THREE.WebGLRenderTarget, to: THREE.WebGLRenderTarget | null): void {
    mat.uniforms.src.value = from.texture;
    (mat.uniforms.px?.value as THREE.Vector2 | undefined)?.set(1 / from.width, 1 / from.height);
    this.quad.material = mat;
    r.setRenderTarget(to);
    r.render(this.scene, this.cam);
  }

  dispose(): void {
    this.main.dispose();
    for (const m of [...this.mips]) m.dispose();
    for (const m of [this.first, this.down, this.up, this.final]) m.dispose();
    this.quad.geometry.dispose();
  }

  /** Renders the frame to the screen, or into `out` (for the PS1 filter). */
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, out: THREE.WebGLRenderTarget | null = null): void {
    r.setRenderTarget(this.main);
    r.clear();
    r.render(scene, camera);
    const auto = r.autoClear;
    r.autoClear = false;
    if (this.bloom) {
      this.blit(r, this.first, this.main, this.mips[0]);
      for (let i = 1; i < LEVELS; i++) this.blit(r, this.down, this.mips[i - 1], this.mips[i]);
      for (let i = LEVELS - 1; i > 0; i--) this.blit(r, this.up, this.mips[i], this.mips[i - 1]);
    }
    const u = this.final.uniforms;
    u.glow.value = this.mips[0]?.texture ?? null;
    u.bloomK.value = this.bloom ? this.bloomPower : 0;
    (u.k.value as THREE.Vector4).set(this.exposure, this.saturation, this.contrast, 0);
    u.time.value = (performance.now() / 16) % 97;
    this.blit(r, this.final, this.main, out);
    r.autoClear = auto;
    r.setRenderTarget(null);
  }
}
