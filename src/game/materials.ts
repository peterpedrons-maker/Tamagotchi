import * as THREE from "three";

/** Small helpers for physically based materials and canvas textures. */

/** Painted or plain surface. */
export function matte(params: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0, ...params });
}

export function basic(params: THREE.MeshBasicMaterialParameters = {}): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial(params);
}

/** A light source or lit sign: `power` above 1 blooms. */
export function glowing(map: THREE.Texture | null, power = 1.6, color: THREE.ColorRepresentation = 0xffffff): THREE.MeshBasicMaterial {
  const m = new THREE.MeshBasicMaterial({ map });
  m.color.set(color).multiplyScalar(power);
  return m;
}

/**
 * Canvas → texture. `draw` works in logical pixels; the canvas is drawn at
 * `scale`× that size so text and murals stay sharp at full resolution.
 */
export function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, scale = 4): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = Math.round(w * scale);
  c.height = Math.round(h * scale);
  const g = c.getContext("2d")!;
  g.scale(scale, scale);
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
