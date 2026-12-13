import * as THREE from "three";

/**
 * PlayStation-1 look, applied per material:
 *  - vertices snap to the low-res pixel grid (the classic PS1 "wobble"),
 *  - colour is quantised to 15-bit (5 bits per channel) with ordered dithering.
 * The renderer itself draws at a low internal resolution and the canvas is
 * upscaled with nearest-neighbour filtering (see Game).
 */
export const snapUniform = { value: new THREE.Vector2(120, 210) };

export function ps1<T extends THREE.Material>(mat: T): T {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSnap = snapUniform;
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", "uniform vec2 uSnap;\nvoid main() {")
      .replace(
        "#include <project_vertex>",
        `#include <project_vertex>
        if (gl_Position.w > 0.0) {
          vec4 snapped = gl_Position;
          snapped.xy = floor(snapped.xy / snapped.w * uSnap + 0.5) / uSnap * snapped.w;
          gl_Position = snapped;
        }`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "void main() {",
        `float ps1Bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
        float ps1Bayer4(vec2 a) { return ps1Bayer2(0.5 * a) * 0.25 + ps1Bayer2(a); }
        void main() {`,
      )
      .replace(
        "#include <dithering_fragment>",
        `#include <dithering_fragment>
        gl_FragColor.rgb = floor(clamp(gl_FragColor.rgb, 0.0, 1.0) * 31.0 + ps1Bayer4(gl_FragCoord.xy)) / 31.0;`,
      );
  };
  return mat;
}

export function lambert(params: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  return ps1(new THREE.MeshLambertMaterial({ flatShading: true, ...params }));
}

export function basic(params: THREE.MeshBasicMaterialParameters = {}): THREE.MeshBasicMaterial {
  return ps1(new THREE.MeshBasicMaterial(params));
}

/** Canvas → nearest-filtered texture (no mipmaps: crunchy PS1 texels). */
export function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  return tex;
}
