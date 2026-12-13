import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { loadTiles, Tile } from "./pixel";
import { loadBackdrops } from "./sky";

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
  kenney: [
    ...["a", "c", "e", "h", "i", "j", "o", "s"].map((n) => `house-${n}`),
    ...["a", "b", "d", "f", "g", "i", "k", "skyscraper-a"].map((n) => `office-${n}`),
    ...["h", "i", "k", "o", "s"].map((n) => `factory-${n}`),
    "light-curved",
    "train-electric-bullet-a",
    "train-electric-bullet-b",
    "train-electric-city-a",
    "train-electric-city-c",
    "boat-fishing-small",
    "boat-sail-a",
    "boat-tug-a",
    "boat-tug-c",
    "boat-house-c",
    "ship-cargo-a",
    "buoy-flag",
  ],
};

/** Kenney Retro Urban trucks keep their PS1-style painted textures. */
const TEXTURED = ["truck-grey"];
export const TRUCK_SKINS = ["truck", "truck-blue", "truck-green", "truck-white", "truck-orange"];
export const texturedModels: Record<string, THREE.Mesh> = {};
export const truckSkins: Record<string, THREE.Texture> = {};

export const models: Record<string, THREE.BufferGeometry> = {};

export function model(name: string): THREE.BufferGeometry {
  const g = models[name];
  if (!g) throw new Error(`model not loaded: ${name}`);
  return g;
}

/**
 * Gives imported models a texture layer per triangle, guessed from its colour:
 * leaves, bark and rock for nature, plaster / roof tiles for buildings.
 */
function tagTiles(geo: THREE.BufferGeometry, dir: string): void {
  const c = geo.getAttribute("color") as THREE.BufferAttribute;
  const tiles = new Float32Array(c.count);
  if (dir !== "cars" && dir !== "kenney") {
    for (let i = 0; i < c.count; i += 3) {
      const r = c.getX(i);
      const g = c.getY(i);
      const b = c.getZ(i);
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      let layer = -1;
      if (dir === "nature") {
        if (g > r * 1.05 && g > b) layer = Tile.Foliage;
        else if (r > b * 1.25 && max - min > 0.08) layer = Tile.Bark;
        else layer = Tile.Rock;
      } else {
        // buildings: light, unsaturated → plaster walls; dark → roof; brown → planks
        if (max - min < 0.12 && max > 0.55) layer = Tile.Plaster;
        else if (max < 0.35) layer = Tile.Roof;
        else if (r > b * 1.3) layer = Tile.Planks;
      }
      tiles.fill(layer + 1, i, i + 3);
    }
  }
  geo.setAttribute("tile", new THREE.BufferAttribute(tiles, 1));
}

export async function loadAssets(onProgress?: (done: number, total: number) => void): Promise<void> {
  const loader = new GLTFLoader();
  const base = `${import.meta.env.BASE_URL}models/`;
  const jobs = Object.entries(LIST).flatMap(([dir, names]) => names.map((name) => ({ dir, name })));
  const total = jobs.length + TEXTURED.length + TRUCK_SKINS.length;
  let done = 0;
  const texLoader = new THREE.TextureLoader();
  const extra = [
    ...TEXTURED.map(async (name) => {
      const gltf = await loader.loadAsync(`${base}kenney/trucks/${name}.glb`);
      const parts: THREE.BufferGeometry[] = [];
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", mesh.geometry.getAttribute("position").clone());
        g.setAttribute("uv", mesh.geometry.getAttribute("uv").clone());
        if (mesh.geometry.index) g.setIndex(mesh.geometry.index.clone());
        g.applyMatrix4(mesh.matrixWorld);
        parts.push(g.index ? g.toNonIndexed() : g);
      });
      const geo = parts.length > 1 ? mergeGeometries(parts)! : parts[0];
      geo.computeBoundingBox();
      const bb = geo.boundingBox!;
      geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
      geo.computeVertexNormals();
      geo.computeBoundingBox();
      texturedModels[name] = new THREE.Mesh(geo);
      onProgress?.(++done, total);
    }),
    ...TRUCK_SKINS.map(async (name) => {
      const t = await texLoader.loadAsync(`${base}kenney/trucks/Textures/${name}.png`);
      t.magFilter = THREE.NearestFilter;
      t.minFilter = THREE.NearestMipmapLinearFilter;
      t.flipY = false;
      truckSkins[name] = t;
      onProgress?.(++done, total);
    }),
  ];
  const tiles = Promise.all([loadTiles(), loadBackdrops()]);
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
        // always RGB floats (Kenney bakes are normalised RGBA bytes)
        const src = mesh.geometry.getAttribute("color");
        const rgb = new Float32Array(src.count * 3);
        for (let i = 0; i < src.count; i++) rgb.set([src.getX(i), src.getY(i), src.getZ(i)], i * 3);
        g.setAttribute("color", new THREE.BufferAttribute(rgb, 3));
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
      tagTiles(geo, dir);
      geo.userData.imported = true;
      models[name] = geo;
      onProgress?.(++done, total);
    }),
  );
  await Promise.all(extra);
  await tiles;
}
