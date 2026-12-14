import * as THREE from "three";

/**
 * Optional "PS1" look: the scene is rendered into a ~240-line buffer, then
 * shown with 15-bit colour + ordered dithering (as the console's GPU did),
 * a touch of horizontal composite-video blur and faint CRT scanlines.
 */
export class RetroFilter {
  private target = new THREE.WebGLRenderTarget(320, 240, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    depthBuffer: true,
  });
  private scene = new THREE.Scene();
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private mat: THREE.ShaderMaterial;

  constructor() {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { src: { value: this.target.texture }, size: { value: new THREE.Vector2(320, 240) } },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D src;
        uniform vec2 size;
        varying vec2 vUv;
        float bayer(vec2 p) {
          int x = int(mod(p.x, 4.0));
          int y = int(mod(p.y, 4.0));
          int i = x + y * 4;
          float m[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);
          return m[i] / 16.0 - 0.5;
        }
        void main() {
          vec2 px = floor(vUv * size);
          vec2 uv = (px + 0.5) / size;
          float dx = 1.0 / size.x;
          // composite video smears colour sideways a little
          vec3 c = texture2D(src, uv).rgb * 0.6
            + texture2D(src, uv - vec2(dx, 0.0)).rgb * 0.25
            + texture2D(src, uv + vec2(dx, 0.0)).rgb * 0.15;
          // 15-bit colour (5 bits per channel) with the PS1's 4x4 ordered dither
          c = floor(c * 31.0 + 0.5 + bayer(px)) / 31.0;
          // faint scanlines between the low-res rows, and a soft vignette
          float row = fract(vUv.y * size.y);
          c *= 0.9 + 0.1 * smoothstep(0.0, 0.5, row) * smoothstep(1.0, 0.5, row);
          vec2 v = vUv - 0.5;
          c *= 1.0 - dot(v, v) * 0.35;
          gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    });
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat));
  }

  /** Sizes the buffer so its short side is 240 lines, like the console's output. */
  setSize(w: number, h: number): void {
    const k = 240 / Math.min(w, h);
    const lw = Math.max(1, Math.round(w * k));
    const lh = Math.max(1, Math.round(h * k));
    this.target.setSize(lw, lh);
    (this.mat.uniforms.size.value as THREE.Vector2).set(lw, lh);
  }

  /** `overlay` (e.g. the cockpit) is drawn over the scene on a cleared depth buffer. */
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, overlay?: THREE.Scene, overlayCam?: THREE.Camera): void {
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);
    if (overlay && overlayCam) {
      const auto = renderer.autoClear;
      const shadows = renderer.shadowMap.autoUpdate;
      renderer.autoClear = false;
      renderer.shadowMap.autoUpdate = false;
      renderer.clearDepth();
      renderer.render(overlay, overlayCam);
      renderer.autoClear = auto;
      renderer.shadowMap.autoUpdate = shadows;
    }
    renderer.setRenderTarget(null);
    renderer.render(this.scene, this.cam);
  }
}

const KEY = "dekotora-ps1";

export function loadRetro(): boolean {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function saveRetro(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? "1" : "0");
  } catch {
    /* private mode */
  }
}
