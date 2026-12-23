import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

/**
 * Traffic vehicles, modelled by tools/build_traffic.py. All of them live in one
 * GLB (nodes `<id>:<near|far>:<paint|trim|axleN>`) and share a few materials:
 *
 * - paint: clear-coated body colour, one material per colour;
 * - trim: everything else (glass, tyres, chrome, lamps, decals) in one draw
 *   call; colour, roughness, metalness and lamp id are vertex attributes.
 *
 * Near level: paint + trim + one mesh per axle. Far level: paint + trim.
 */

export interface CarSpec {
  id: string;
  /** Metres. */
  length: number;
  width: number;
  height: number;
  /** Cruising speed range, m/s. */
  speed: [number, number];
  /** Body colours to pick from (sRGB hex). */
  colors: number[];
  weight: number;
}

const WHITE = 0xf1f2f0;
const PEARL = 0xe9e6de;
const SILVER = 0xa9adb1;
const GREY = 0x55595e;
const BLACK = 0x0d0e10;
/** What Japanese car parks look like: mostly white, black and greys. */
const COMMON = [WHITE, WHITE, PEARL, PEARL, SILVER, SILVER, GREY, BLACK, BLACK, 0x1d2f55, 0x7d1a1c];
const KEI = [WHITE, PEARL, SILVER, BLACK, 0xc9b99a, 0x7fa3b0, 0x8f3a3a, 0x5f7a5a, 0x3b5f8c];
const FLEET = [WHITE, WHITE, 0x2a5a9e, 0x9fb6c9];

export const CAR_SPECS: CarSpec[] = [
  { id: "sedan", length: 5.0, width: 1.8, height: 1.45, speed: [18, 23], colors: COMMON, weight: 10 },
  { id: "taxi", length: 4.7, width: 1.7, height: 1.75, speed: [16, 21], colors: [0x10182e], weight: 6 },
  { id: "comfort", length: 4.9, width: 1.69, height: 1.5, speed: [16, 20], colors: [0x1f7a4c], weight: 4 },
  { id: "keiwagon", length: 3.6, width: 1.48, height: 1.79, speed: [15, 20], colors: KEI, weight: 13 },
  { id: "keivan", length: 3.6, width: 1.48, height: 1.87, speed: [14, 18], colors: [0xf3f3ef, 0xf3f3ef, SILVER], weight: 7 },
  { id: "keitruck", length: 3.5, width: 1.48, height: 1.79, speed: [13, 17], colors: [0xf3f3ef, 0xf3f3ef, 0xb9bdbf], weight: 9 },
  { id: "hatch", length: 4.3, width: 1.7, height: 1.5, speed: [17, 22], colors: [...COMMON, 0x2f6f9f, 0xb8862a], weight: 11 },
  { id: "minivan", length: 5.0, width: 1.78, height: 1.9, speed: [17, 21], colors: [WHITE, PEARL, PEARL, BLACK, BLACK, 0x3a2a35, SILVER], weight: 11 },
  { id: "suv", length: 4.7, width: 1.84, height: 1.66, speed: [17, 22], colors: [...COMMON, 0x4c5a48], weight: 9 },
  { id: "wagon", length: 4.9, width: 1.74, height: 1.48, speed: [18, 23], colors: COMMON, weight: 6 },
  { id: "coupe", length: 4.7, width: 1.8, height: 1.29, speed: [20, 25], colors: [WHITE, SILVER, 0xa3161b, 0x1f4f9c, BLACK, 0xd9a520], weight: 3 },
  { id: "police", length: 5.0, width: 1.8, height: 1.6, speed: [18, 22], colors: [0xf2f3f1], weight: 2 },
  { id: "box2t", length: 6.3, width: 2.02, height: 3.0, speed: [15, 19], colors: FLEET, weight: 8 },
  { id: "fridge", length: 8.2, width: 2.4, height: 3.32, speed: [15, 19], colors: [WHITE, 0x1f6f9a, 0x2f8a78], weight: 5 },
  { id: "wing4t", length: 8.7, width: 2.46, height: 3.44, speed: [15, 19], colors: [WHITE, 0x2458a0, 0xa32020, 0x2f6b4a], weight: 7 },
  { id: "tanker", length: 8.4, width: 2.36, height: 2.95, speed: [14, 18], colors: [WHITE, 0x244f9a], weight: 3 },
  { id: "coach", length: 12.1, width: 2.5, height: 3.55, speed: [17, 20], colors: [WHITE, 0xe8e9ea], weight: 4 },
  { id: "citybus", length: 10.7, width: 2.48, height: 3.13, speed: [13, 16], colors: [0xe9e3cf], weight: 3 },
  { id: "scooter", length: 1.8, width: 0.7, height: 1.75, speed: [13, 16], colors: [WHITE, 0xa3161b, 0x24406e], weight: 3 },
];

export function pickCarSpec(r: number): CarSpec {
  let x = r * CAR_SPECS.reduce((a, c) => a + c.weight, 0);
  for (const c of CAR_SPECS) if ((x -= c.weight) < 0) return c;
  return CAR_SPECS[0];
}

/** Beyond this camera distance (metres) a car switches to its light model. */
export const LOD_DISTANCE = 45;

// ---------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------

const decals: { value: THREE.Texture | null } = { value: null };

const AO = `#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= vAo;
  reflectedLight.indirectSpecular *= mix(vAo, 1.0, 0.15);
  reflectedLight.directDiffuse *= mix(vAo, 1.0, 0.6);
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect *= mix(vAo, 1.0, 0.15);
  #endif`;

function paintMaterial(color: number): THREE.MeshPhysicalMaterial {
  const c = new THREE.Color(color);
  const hsl = c.getHSL({ h: 0, s: 0, l: 0 });
  // silvers and greys are metallic paints, white and strong colours are solid
  const metallic = hsl.s < 0.12 && hsl.l > 0.2 && hsl.l < 0.8;
  const mat = new THREE.MeshPhysicalMaterial({
    color: c,
    metalness: metallic ? 0.55 : 0,
    roughness: metallic ? 0.42 : 0.5,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
  });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec4 _col;\nvarying float vAo;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAo = _col.a;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vAo;").replace("#include <aomap_fragment>", AO);
  };
  mat.customProgramCacheKey = () => "traffic-paint";
  return mat;
}

/**
 * Emission per lamp id (index = id): head, tail, high brake lamp, indicators,
 * lit signs, side markers, police bar, bus cabin.
 */
function lampLevels(night: boolean, brake: boolean): number[] {
  return [0, night ? 8 : 0.25, brake ? 1.1 : night ? 0.35 : 0.01, brake ? 1.2 : 0, 0, night ? 1.2 : 0.3, night ? 2 : 0, night ? 0.5 : 0.04, night ? 0.11 : 0];
}

const paints = new Map<number, THREE.MeshPhysicalMaterial>();
const trims = new Map<string, THREE.MeshStandardMaterial>();

function trimMaterial(night: boolean, brake: boolean): THREE.MeshStandardMaterial {
  const key = `${+night}${+brake}`;
  const hit = trims.get(key);
  if (hit) return hit;
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 1, envMapIntensity: 1 });
  const levels = { value: lampLevels(night, brake) };
  mat.onBeforeCompile = (s) => {
    s.uniforms.lampLevel = levels;
    s.uniforms.decalMap = decals;
    s.vertexShader = s.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
attribute vec4 _col;
attribute vec4 _prp;
varying vec4 vCol;
varying vec4 vPrp;
varying vec2 vDecalUv;
varying float vAo;`,
      )
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvCol = _col; vPrp = _prp; vDecalUv = uv; vAo = _col.a;");
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float lampLevel[9];
uniform sampler2D decalMap;
varying vec4 vCol;
varying vec4 vPrp;
varying vec2 vDecalUv;
varying float vAo;`,
      )
      .replace(
        "#include <color_fragment>",
        `diffuseColor.rgb = pow(vCol.rgb, vec3(2.2));
        if (vPrp.a > 0.5) {
          vec4 dt = texture2D(decalMap, vDecalUv);
          if (dt.a < 0.5) discard;
          diffuseColor.rgb = dt.rgb;
        }`,
      )
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = vPrp.r;")
      .replace("#include <metalnessmap_fragment>", "float metalnessFactor = vPrp.g;")
      .replace(
        "#include <emissivemap_fragment>",
        `int lamp = int(vPrp.b * 255.0 / 20.0 + 0.5);
        if (lamp > 0) {
          vec3 glow = lamp == 8 ? vec3(1.0, 0.78, 0.5) : lamp == 1 ? vec3(1.0, 0.95, 0.86) : lamp == 2 || lamp == 3 || lamp == 7 ? vec3(1.0, 0.0, 0.01) : diffuseColor.rgb;
          totalEmissiveRadiance += glow * lampLevel[lamp];
        }`,
      )
      .replace("#include <aomap_fragment>", AO);
  };
  mat.customProgramCacheKey = () => "traffic-trim";
  trims.set(key, mat);
  return mat;
}

// ---------------------------------------------------------------------------
// Models
// ---------------------------------------------------------------------------

interface Part {
  geo: THREE.BufferGeometry;
  /** Local transform of the quantised geometry (scale and axle centre). */
  pos: THREE.Vector3;
  scale: THREE.Vector3;
}
const parts = new Map<string, Record<string, Part>>();

export async function loadTraffic(onProgress?: (done: number, total: number) => void): Promise<void> {
  if (parts.size) return;
  const base = `${import.meta.env.BASE_URL}models/traffic/`;
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  let done = 0;
  const step = <T>(v: T): T => (onProgress?.(++done, 2), v);
  const [gltf, tex] = await Promise.all([
    loader.loadAsync(`${base}traffic.glb`).then(step),
    new THREE.TextureLoader().loadAsync(`${base}decals.webp`).then(step),
  ]);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  decals.value = tex;
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    // GLTFLoader strips ":" from node names but keeps the original here
    const [id, lod, part] = String(m.userData.name ?? m.name).split(":");
    const key = `${id}:${lod}`;
    let rec = parts.get(key);
    if (!rec) parts.set(key, (rec = {}));
    rec[part] = { geo: m.geometry, pos: m.position.clone(), scale: m.scale.clone() };
  });
}

function mesh(p: Part, mat: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(p.geo, mat);
  m.position.copy(p.pos);
  m.scale.copy(p.scale);
  m.castShadow = m.receiveShadow = true;
  return m;
}

/**
 * A vehicle with its nose towards -Z and its origin on the ground.
 *
 * userData.wheels: one Object3D per axle (rotation.x spins it);
 * userData.lights(night, brake): switches the lamps;
 * userData.setLod(near): forces a level (it follows the camera distance otherwise).
 */
export function makeCar(spec: CarSpec, color: number): THREE.Group {
  const near = parts.get(`${spec.id}:near`);
  const far = parts.get(`${spec.id}:far`);
  if (!near || !far) throw new Error(`traffic model not loaded: ${spec.id}`);
  let paint = paints.get(color);
  if (!paint) paints.set(color, (paint = paintMaterial(color)));
  const group = new THREE.Group();
  const lod = new THREE.LOD();
  const trimMeshes: THREE.Mesh[] = [];
  const wheels: THREE.Object3D[] = [];
  const levels = [near, far].map((rec) => {
    const g = new THREE.Group();
    for (const [name, p] of Object.entries(rec)) {
      const m = mesh(p, name === "paint" ? paint! : trimMaterial(false, false));
      if (name !== "paint") trimMeshes.push(m);
      if (name.startsWith("axle")) wheels.push(m);
      g.add(m);
    }
    return g;
  });
  lod.addLevel(levels[0], 0);
  lod.addLevel(levels[1], LOD_DISTANCE, 0.1);
  group.add(lod);
  group.userData.wheels = wheels;
  group.userData.lights = (night: boolean, brake: boolean) => {
    const mat = trimMaterial(night, brake);
    if (trimMeshes[0].material !== mat) for (const m of trimMeshes) m.material = mat;
  };
  group.userData.setLod = (isNear: boolean) => {
    lod.autoUpdate = false;
    levels[0].visible = isNear;
    levels[1].visible = !isNear;
  };
  return group;
}
