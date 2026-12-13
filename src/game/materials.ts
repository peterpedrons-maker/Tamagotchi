import * as THREE from "three";

/** Flat-shaded low-poly materials and canvas textures shared by the scene. */

export function lambert(params: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ flatShading: true, ...params });
}

/** Shiny material for chrome parts (flat facets catch the sun). */
export function chrome(params: THREE.MeshPhongMaterialParameters = {}): THREE.MeshPhongMaterial {
  return new THREE.MeshPhongMaterial({ flatShading: true, shininess: 90, specular: 0xffffff, ...params });
}

export function basic(params: THREE.MeshBasicMaterialParameters = {}): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial(params);
}

/**
 * Canvas → texture. `draw` works in logical pixels; the canvas is drawn at
 * `scale`× that size so text and murals stay sharp at full resolution.
 */
export function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, scale = 4): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w * scale;
  c.height = h * scale;
  const g = c.getContext("2d")!;
  g.scale(scale, scale);
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}
