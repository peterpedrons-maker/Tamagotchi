import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * The driver: a posed figure (tools/build_driver.py) in canonical cab
 * coordinates, sitting on the right-hand seat with both hands on the wheel.
 */
export const HIP: [number, number, number] = [0.55, 2.02, -4.05];
/** Steering wheel centre, rim radius and tilt; the hands were posed on this rim. */
export const WHEEL = { at: [0.55, 2.6, -4.37] as [number, number, number], r: 0.235, tilt: -0.95 };

let geo: THREE.BufferGeometry | null = null;
let map: THREE.Texture | null = null;
let normal: THREE.Texture | null = null;

export async function loadDriver(): Promise<void> {
  if (geo) return;
  const base = `${import.meta.env.BASE_URL}models/driver/`;
  const tex = new THREE.TextureLoader();
  const [g, c, n] = await Promise.all([new GLTFLoader().loadAsync(`${base}driver.glb`), tex.loadAsync(`${base}driver.webp`), tex.loadAsync(`${base}driver_n.webp`)]);
  for (const t of [c, n]) {
    t.flipY = false;
    t.anisotropy = 8;
  }
  c.colorSpace = THREE.SRGBColorSpace;
  map = c;
  normal = n;
  g.scene.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) geo = (o as THREE.Mesh).geometry;
  });
}

/** Material of one driver; the cabin light raises its emissive glow. */
export function driverMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ map, normalMap: normal, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.78, alphaTest: 0.4, side: THREE.DoubleSide });
}

export function driverMesh(mat: THREE.Material, at: THREE.Matrix4): THREE.Mesh | null {
  if (!geo) return null;
  const m = new THREE.Mesh(geo, mat);
  m.applyMatrix4(at);
  m.userData.sharedGeometry = true;
  return m;
}
