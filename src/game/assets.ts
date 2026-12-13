import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * CC0 low-poly models (Kenney Car Kit, Quaternius nature + buildings), converted
 * offline to GLB with vertex colours. Each model becomes one merged geometry,
 * centred on X/Z with its base at y = 0. See public/models/CREDITS.txt.
 */
const LIST: Record<string, string[]> = {
  cars: ["sedan", "taxi", "van", "suv", "delivery", "truck", "police", "hatchback-sports", "garbage-truck", "ambulance"],
  nature: [
    "CommonTree_1",
    "CommonTree_2",
    "CommonTree_3",
    "CommonTree_5",
    "CommonTree_Autumn_1",
    "CommonTree_Autumn_3",
    "PineTree_1",
    "PineTree_2",
    "PineTree_3",
    "BirchTree_1",
    "BirchTree_2",
    "Bush_1",
    "Bush_2",
    "BushBerries_1",
    "Rock_Moss_2",
    "PalmTree_1",
    "PalmTree_2",
  ],
  bld: ["House2", "House4", "House5", "Flat", "Flat2", "Shop"],
};

export const models: Record<string, THREE.BufferGeometry> = {};

export function model(name: string): THREE.BufferGeometry {
  const g = models[name];
  if (!g) throw new Error(`model not loaded: ${name}`);
  return g;
}

export async function loadAssets(onProgress?: (done: number, total: number) => void): Promise<void> {
  const loader = new GLTFLoader();
  const base = `${import.meta.env.BASE_URL}models/`;
  const jobs = Object.entries(LIST).flatMap(([dir, names]) => names.map((name) => ({ dir, name })));
  let done = 0;
  await Promise.all(
    jobs.map(async ({ dir, name }) => {
      const gltf = await loader.loadAsync(`${base}${dir}/${name}.glb`);
      gltf.scene.updateMatrixWorld(true);
      const parts: THREE.BufferGeometry[] = [];
      gltf.scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", mesh.geometry.getAttribute("position").clone());
        g.setAttribute("color", mesh.geometry.getAttribute("color").clone());
        if (mesh.geometry.index) g.setIndex(mesh.geometry.index.clone());
        g.applyMatrix4(mesh.matrixWorld);
        parts.push(g.index ? g.toNonIndexed() : g);
      });
      const geo = parts.length > 1 ? mergeGeometries(parts)! : parts[0];
      if (dir === "nature") {
        // Quaternius colours come from Blender material values, which are linear
        const c = geo.getAttribute("color") as THREE.BufferAttribute;
        const tmp = new THREE.Color();
        for (let i = 0; i < c.count; i++) {
          tmp.setRGB(c.getX(i), c.getY(i), c.getZ(i)).convertLinearToSRGB();
          c.setXYZ(i, tmp.r, tmp.g, tmp.b);
        }
      }
      geo.computeBoundingBox();
      const bb = geo.boundingBox!;
      geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
      // Kenney cars face +Z; the game drives towards -Z
      if (dir === "cars") geo.rotateY(Math.PI);
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      geo.userData.imported = true;
      models[name] = geo;
      onProgress?.(++done, jobs.length);
    }),
  );
}
