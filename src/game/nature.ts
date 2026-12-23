import * as THREE from "three";
import { mulberry32 } from "./rand";

/**
 * Vegetation: every plant is a light "card" model (textured trunk and limbs plus
 * bent cards showing photographic branch clusters) that shares one material and
 * one atlas, so each species is a single InstancedMesh draw call.
 *
 * The atlas (public/nature) is rendered offline by tools/build_nature.py from CC0
 * Poly Haven scans. Card normals point outward from the crown, so the foliage is
 * lit like a volume; vertex colours darken the inside and the underside.
 */
export type PlantName =
  | "cedar1" | "cedar2" | "cedar3"
  | "pine1" | "pine2"
  | "broad1" | "broad2" | "broad3"
  | "maple1" | "maple2" | "ginkgo1"
  | "sakura1" | "sakura2" | "sakura3"
  | "bamboo1"
  | "shrub1" | "shrub2" | "shrub3"
  | "grass1" | "grass2" | "rice" | "susuki" | "flowers1"
  | "tea" | "hedge";

export interface Plant {
  /** Near model. */
  geo: THREE.BufferGeometry;
  /** Impostor for distances beyond ~50 m (same geometry for small plants). */
  far: THREE.BufferGeometry;
  mat: THREE.Material;
  /** Use as `customDepthMaterial` so shadows sway with the plant. */
  depth: THREE.Material;
  height: number;
  radius: number;
}

// ---------------------------------------------------------------------------
// Atlas
// ---------------------------------------------------------------------------

const SIZE = 2048;
type Rect = readonly [x: number, y: number, w: number, h: number];

/** Atlas cells in pixels, origin top-left; must match tools/build_nature.py. */
const CELL = {
  sugi1: [0, 0, 512, 512],
  pine1: [512, 0, 512, 512],
  broadA: [1024, 0, 512, 512],
  broadB: [1536, 0, 512, 512],
  maple: [0, 512, 512, 512],
  ginkgo: [512, 512, 512, 512],
  sakuraA: [1024, 512, 512, 512],
  sakuraB: [1536, 512, 512, 512],
  bamboo: [0, 1024, 512, 512],
  shrub1: [1024, 1024, 256, 256],
  shrub2: [1280, 1024, 256, 256],
  shrub3: [1536, 1024, 256, 256],
  grass1: [1792, 1024, 256, 256],
  grass2: [1024, 1280, 256, 256],
  rice: [1280, 1280, 256, 256],
  susuki: [1536, 1280, 256, 256],
  flowers1: [1792, 1280, 256, 256],
  leafwall: [0, 1536, 256, 256],
  bark_sugi: [1024, 1792, 128, 256],
  bark_pine: [1152, 1792, 128, 256],
  bark_sakura: [1280, 1792, 128, 256],
  bark_bamboo: [1408, 1792, 128, 256],
} as const satisfies Record<string, Rect>;
type Cell = keyof typeof CELL;

const FAR_CELL: Partial<Record<PlantName, Rect>> = {
  cedar1: [512, 1024, 128, 512],
  cedar2: [640, 1024, 128, 512],
  cedar3: [768, 1024, 128, 512],
  bamboo1: [896, 1024, 128, 512],
  pine1: [256, 1536, 256, 256],
  pine2: [512, 1536, 256, 256],
  broad1: [768, 1536, 256, 256],
  broad2: [1024, 1536, 256, 256],
  broad3: [1280, 1536, 256, 256],
  maple1: [1536, 1536, 256, 256],
  maple2: [1792, 1536, 256, 256],
  ginkgo1: [0, 1792, 256, 256],
  sakura1: [256, 1792, 256, 256],
  sakura2: [512, 1792, 256, 256],
  sakura3: [768, 1792, 256, 256],
};

function makeTexture(srgb: boolean): THREE.Texture {
  const t = new THREE.Texture();
  t.flipY = false;
  t.premultiplyAlpha = false;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4;
  return t;
}
const atlas = makeTexture(true);
const atlasNormal = makeTexture(false);

/** Loads the two atlases (once, before the first frame that shows plants). */
export async function loadNature(): Promise<void> {
  const base = `${import.meta.env.BASE_URL}nature/`;
  const get = async (file: string, tex: THREE.Texture): Promise<void> => {
    let image: ImageBitmap | HTMLImageElement;
    try {
      const blob = await (await fetch(base + file)).blob();
      // keep the colour stored under transparent pixels: it feeds the mipmaps
      image = await createImageBitmap(blob, { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    } catch {
      image = await new THREE.ImageLoader().loadAsync(base + file);
    }
    tex.image = image;
    tex.needsUpdate = true;
  };
  await Promise.all([get("atlas.webp", atlas), get("atlas_n.webp", atlasNormal)]);
}

// ---------------------------------------------------------------------------
// Material
// ---------------------------------------------------------------------------

const wind = { value: 0 };

/** Advances the wind (seconds). */
export function setNatureTime(t: number): void {
  wind.value = t;
}

const SWAY_HEAD = `#include <common>
attribute vec2 nat; // x: sway amplitude in metres, y: 1 = leaf card, 2 = impostor
uniform float natureTime;
varying float vLeaf;`;

const SWAY = `#include <begin_vertex>
  vLeaf = nat.y;
  {
    #ifdef USE_INSTANCING
      vec2 at = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xz;
    #else
      vec2 at = modelMatrix[3].xz;
    #endif
    float ph = at.x * 0.13 + at.y * 0.17;
    float gust = 0.6 + 0.4 * sin(natureTime * 0.37 + ph * 0.5);
    float a = sin(natureTime * 1.25 + ph) + 0.5 * sin(natureTime * 2.7 + ph * 1.7 + position.y * 0.35);
    float b = sin(natureTime * 1.05 + ph * 1.3 + 1.7);
    float f = sin(natureTime * 5.1 + ph + dot(position, vec3(2.1, 1.3, 1.7))) * 0.22 * min(nat.y, 1.0);
    transformed.xz += nat.x * gust * vec2(a + f, b * 0.7 + f);
  }`;

const COVERAGE = `
  {
    // keep the crowns full in the smaller mip levels, then sharpen the edge to about a pixel
    vec2 px = max(abs(dFdx(vMapUv)), abs(dFdy(vMapUv))) * ${SIZE.toFixed(1)};
    diffuseColor.a *= 1.0 + 0.1 * clamp(log2(max(px.x, px.y)), 0.0, 5.0);
    EDGE
    diffuseColor.a = clamp((diffuseColor.a - 0.5) / max(fwidth(diffuseColor.a), 0.08) + 0.5, 0.0, 1.0);
    #ifdef ALPHA_TO_COVERAGE
      if (diffuseColor.a < 0.02) discard;
    #else
      if (diffuseColor.a < 0.5) discard;
      diffuseColor.a = 1.0;
    #endif
  }`;

function swayShader(shader: THREE.WebGLProgramParametersWithUniforms): void {
  shader.uniforms.natureTime = wind;
  shader.vertexShader = shader.vertexShader.replace("#include <common>", SWAY_HEAD).replace("#include <begin_vertex>", SWAY);
}

/** The single material of all plants. Set `alphaToCoverage = true` when rendering with MSAA. */
export const natureMat = new THREE.MeshStandardMaterial({
  map: atlas,
  normalMap: atlasNormal,
  normalScale: new THREE.Vector2(0.8, -0.8),
  vertexColors: true,
  roughness: 0.85,
  metalness: 0,
  side: THREE.DoubleSide,
  alphaTest: 0.5,
});
natureMat.onBeforeCompile = (shader) => {
  swayShader(shader);
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", "#include <common>\nvarying float vLeaf;")
    .replace(
      "#include <alphatest_fragment>",
      COVERAGE.replace(
        "EDGE",
        `// cards seen edge-on would show as lines: fade them out
    vec3 cardN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
    float facing = abs(dot(cardN, normalize(vViewPosition)));
    // (impostors keep only the one or two planes that face the camera)
    float shown = vLeaf > 1.5 ? smoothstep(0.42, 0.78, facing) : smoothstep(0.18, 0.55, facing);
    diffuseColor.a *= mix(1.0, shown, min(vLeaf, 1.0));`,
      ),
    )
    // slightly sharper mips: leaves should read as leaves, not as a wash
    .replace("#include <map_fragment>", "diffuseColor *= texture2D(map, vMapUv, -0.6);")
    // crown normals already point outward: never flip them on back faces
    .replace(
      "#include <normal_fragment_begin>",
      `#include <normal_fragment_begin>
      normal = normalize(vNormal);
      nonPerturbedNormal = normal;
      tbn = getTangentFrame(-vViewPosition, normal, vNormalMapUv);`,
    )
    // matte leaves: almost no Fresnel, or every crown would get a pale rim
    .replace(
      "#include <lights_physical_fragment>",
      `#include <lights_physical_fragment>
      material.specularColor = vec3(0.018);
      material.specularF90 = 0.12;`,
    )
    // light shining through the leaves when looking towards the sun
    .replace(
      "#include <lights_fragment_end>",
      `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
      {
        vec3 sunL = directionalLights[0].direction;
        float through = saturate(-dot(normal, sunL) * 0.6 + 0.4) * (0.35 + 0.65 * pow(saturate(dot(-geometryViewDir, sunL)), 3.0));
        reflectedLight.directDiffuse += directionalLights[0].color * material.diffuseColor * vec3(1.05, 1.0, 0.7) * through * 0.16 * min(vLeaf, 1.0);
      }
      #endif`,
    );
};
natureMat.customProgramCacheKey = () => "nature";

/** Shadow material: same cut-out and sway. */
export const natureDepth = new THREE.MeshDepthMaterial({
  depthPacking: THREE.RGBADepthPacking,
  map: atlas,
  alphaTest: 0.5,
  side: THREE.DoubleSide,
});
natureDepth.onBeforeCompile = (shader) => {
  swayShader(shader);
};
natureDepth.customProgramCacheKey = () => "nature-depth";

// ---------------------------------------------------------------------------
// Geometry builder
// ---------------------------------------------------------------------------

const V = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

class Mesher {
  pos: number[] = [];
  nor: number[] = [];
  uv: number[] = [];
  col: number[] = [];
  nat: number[] = [];
  idx: number[] = [];

  vert(p: THREE.Vector3, n: THREE.Vector3, u: number, v: number, c: number | THREE.Color, sway: number, leaf: number): number {
    this.pos.push(p.x, p.y, p.z);
    this.nor.push(n.x, n.y, n.z);
    this.uv.push(u, v);
    if (typeof c === "number") this.col.push(c, c, c);
    else this.col.push(c.r, c.g, c.b);
    this.nat.push(sway, leaf);
    return this.pos.length / 3 - 1;
  }

  tri(a: number, b: number, c: number): void {
    this.idx.push(a, b, c);
  }

  quad(a: number, b: number, c: number, d: number): void {
    this.idx.push(a, b, c, a, c, d);
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("nat", new THREE.Float32BufferAttribute(this.nat, 2));
    g.setIndex(this.idx);
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  }
}

/** Atlas coordinates of a point (0..1, v up) in a cell. */
function cellUv(r: Rect, u: number, v: number, inset = 0): [number, number] {
  return [(r[0] + inset + u * (r[2] - 2 * inset)) / SIZE, (r[1] + inset + (1 - v) * (r[3] - 2 * inset)) / SIZE];
}

/** A tapered tube through `path`; bark is mirrored from ring to ring. */
function tube(m: Mesher, path: THREE.Vector3[], radii: number[], sides: number, bark: Cell, shade: (p: THREE.Vector3) => number, sway: (p: THREE.Vector3) => number): void {
  let prev: number[] = [];
  const r = CELL[bark];
  const ref = Math.abs(path[path.length - 1].clone().sub(path[0]).normalize().y) > 0.7 ? V(1, 0, 0) : V(0, 1, 0);
  for (let i = 0; i < path.length; i++) {
    const t = path[Math.min(i + 1, path.length - 1)].clone().sub(path[Math.max(0, i - 1)]).normalize();
    const x = ref.clone().addScaledVector(t, -ref.dot(t)).normalize();
    const y = t.clone().cross(x);
    const ring: number[] = [];
    for (let k = 0; k <= sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      const n = x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y, Math.sin(a));
      const p = path[i].clone().addScaledVector(n, radii[i]);
      const [u, v] = cellUv(r, k / sides, i % 2, 6);
      ring.push(m.vert(p, n, u, v, shade(p), sway(p), 0));
    }
    for (let k = 0; k < sides && prev.length; k++) m.quad(prev[k], prev[k + 1], ring[k + 1], ring[k]);
    prev = ring;
  }
}

interface CardOpts {
  /** Card centre. */
  at: THREE.Vector3;
  /** Direction the card faces. */
  face: THREE.Vector3;
  /** Rotation in its own plane. */
  roll?: number;
  /** Keeps the image's up direction instead of a free roll. */
  up?: THREE.Vector3;
  w: number;
  h?: number;
  cell: Cell;
  /** Depth of the bend (metres the sides fall back). */
  bend?: number;
  /** Shading normal at a point. */
  normal: (p: THREE.Vector3) => THREE.Vector3;
  shade: (p: THREE.Vector3) => number | THREE.Color;
  sway: number;
  flip?: boolean;
  leaf?: number;
}

/** A card folded along its middle: 4 triangles. */
function card(m: Mesher, o: CardOpts): void {
  const f = o.face.clone().normalize();
  const ref = o.up ?? (Math.abs(f.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0));
  const x0 = ref.clone().cross(f).normalize();
  const y0 = f.clone().cross(x0);
  const c = Math.cos(o.roll ?? 0);
  const s = Math.sin(o.roll ?? 0);
  const x = x0.clone().multiplyScalar(c).addScaledVector(y0, s);
  const y = y0.clone().multiplyScalar(c).addScaledVector(x0, -s);
  const h = o.h ?? o.w;
  const ids: number[] = [];
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < 3; i++) {
      const p = o.at
        .clone()
        .addScaledVector(x, (i / 2 - 0.5) * o.w)
        .addScaledVector(y, (j - 0.5) * h)
        .addScaledVector(f, i === 1 ? 0 : -(o.bend ?? 0));
      const [u, v] = cellUv(CELL[o.cell], o.flip ? 1 - i / 2 : i / 2, j, 1);
      ids.push(m.vert(p, o.normal(p), u, v, o.shade(p), o.sway, o.leaf ?? 1));
    }
  }
  m.quad(ids[0], ids[1], ids[4], ids[3]);
  m.quad(ids[1], ids[2], ids[5], ids[4]);
}

type Rnd = () => number;
const span = (r: Rnd, a: number, b: number): number => a + (b - a) * r();
/** Evenly spread directions on a sphere (golden spiral), jittered. */
function spiral(r: Rnd, i: number, n: number, yMin: number, yMax: number, jitter: number): THREE.Vector3 {
  const y = yMin + ((i + 0.5) / n) * (yMax - yMin);
  const a = i * 2.399963 + span(r, -jitter, jitter);
  const q = Math.sqrt(Math.max(0, 1 - y * y));
  return V(Math.cos(a) * q, y, Math.sin(a) * q);
}
function wobble(r: Rnd, d: THREE.Vector3, k: number): THREE.Vector3 {
  return V(d.x + span(r, -k, k), d.y + span(r, -k, k), d.z + span(r, -k, k)).normalize();
}

// ---------------------------------------------------------------------------
// Trees
// ---------------------------------------------------------------------------

interface Blob {
  c: THREE.Vector3;
  r: THREE.Vector3;
  cards: number;
}

/** Leaf cards covering an ellipsoid; lit partly by the blob, partly by the whole crown. */
function foliage(m: Mesher, r: Rnd, b: Blob, crown: Blob, cells: Cell[], size: number, o: { jitter?: number; tint?: THREE.Color[]; low?: number; dark?: number; sway?: number; up?: number } = {}): void {
  const top = crown.c.y + crown.r.y;
  const bottom = crown.c.y - crown.r.y;
  for (let i = 0; i < b.cards; i++) {
    const d = spiral(r, i, b.cards, o.low ?? -0.75, 0.98, 0.5);
    const depth = i % 4 === 0 ? 0.35 : span(r, 0.68, 0.86);
    const at = V(d.x * b.r.x, d.y * b.r.y, d.z * b.r.z).multiplyScalar(depth).add(b.c);
    const base = o.tint ? o.tint[Math.floor(r() * o.tint.length)] : null;
    const k0 = span(r, 0.9, 1.08);
    const w = size * span(r, 0.85, 1.2);
    card(m, {
      at,
      face: wobble(r, d, o.jitter ?? 0.55),
      roll: span(r, 0, 6.283),
      w,
      cell: cells[Math.floor(r() * cells.length)],
      bend: w * 0.16,
      flip: r() < 0.5,
      sway: (o.sway ?? 0.05) * (0.4 + 0.6 * Math.max(0, (at.y - bottom) / (top - bottom))) + 0.015,
      normal: (p) => {
        const a = V((p.x - b.c.x) / b.r.x, (p.y - b.c.y) / b.r.y, (p.z - b.c.z) / b.r.z);
        const c = V((p.x - crown.c.x) / crown.r.x, (p.y - crown.c.y) / crown.r.y, (p.z - crown.c.z) / crown.r.z);
        const n = a.multiplyScalar(0.6).add(c.multiplyScalar(0.6)).addScaledVector(d, 0.35);
        n.y += o.up ?? 0.25;
        return n.normalize();
      },
      shade: (p) => {
        const e = Math.min(1, Math.hypot((p.x - crown.c.x) / crown.r.x, (p.y - crown.c.y) / crown.r.y, (p.z - crown.c.z) / crown.r.z));
        const own = Math.min(1, Math.hypot((p.x - b.c.x) / b.r.x, (p.y - b.c.y) / b.r.y, (p.z - b.c.z) / b.r.z));
        const h = Math.min(1, Math.max(0, (p.y - bottom) / (top - bottom)));
        const dark = o.dark ?? 0.42;
        const ao = Math.min(1.05, (dark + (1 - dark) * Math.pow(e * 0.5 + own * 0.5, 1.5)) * (0.68 + 0.4 * h)) * k0;
        return base ? base.clone().multiplyScalar(ao) : ao;
      },
    });
  }
}

/** Trunk splitting into limbs that carry leafy blobs. */
function spreading(seed: number, o: {
  height: number;
  radius: number;
  fork: number;
  trunk: number;
  limbs: number;
  cards: number;
  cells: Cell[];
  size: number;
  bark: Cell;
  flat?: number;
  lean?: number;
  jitter?: number;
  low?: number;
  tint?: number[];
  dark?: number;
  barkShade?: number;
  up?: number;
}): THREE.BufferGeometry {
  const r = mulberry32(seed);
  const m = new Mesher();
  const flat = o.flat ?? 0.8;
  const bs = o.barkShade ?? 1;
  const lean = o.lean ?? 0.3;
  const crownH = o.height - o.fork * 0.75;
  const shade = (p: THREE.Vector3): number => bs * (0.65 + 0.35 * Math.min(1, p.y / 0.8)) * (p.y > o.fork * 1.25 ? 0.62 : 1);
  const sway = (p: THREE.Vector3): number => 0.02 * Math.pow(Math.min(1, p.y / o.height), 2);
  // trunk: a slightly crooked leader into the upper crown
  const lx = span(r, -lean, lean);
  const lz = span(r, -lean, lean);
  const path = [0, 0.5, o.fork, o.fork + crownH * 0.32, o.fork + crownH * 0.58].map((y, i) => V(lx * (i / 3) + (i > 1 ? span(r, -lean, lean) * 0.6 : 0), i ? y : -0.15, lz * (i / 3) + (i > 1 ? span(r, -lean, lean) * 0.6 : 0)));
  tube(m, path, [o.trunk * 1.6, o.trunk * 1.08, o.trunk * 0.85, o.trunk * 0.5, o.trunk * 0.15], 6, o.bark, shade, sway);
  const crown: Blob = { c: V(lx * 0.8, o.height - crownH * 0.5, lz * 0.8), r: V(o.radius, crownH * 0.54, o.radius), cards: 0 };
  const tint = o.tint?.map((h) => new THREE.Color(h));
  // leafy blobs: one on top, the rest spread over the crown's ellipsoid
  const blobs: Blob[] = [];
  for (let i = 0; i < o.limbs; i++) {
    const br = o.radius * (i === 1 ? 0.6 : span(r, 0.4, 0.54));
    const d = i === 0 ? V(0, 0.9, 0) : i === 1 ? V(0, 0.1, 0) : spiral(r, i - 2, o.limbs - 2, 0.6, -0.62, 0.35);
    const k = span(r, 0.92, 1.06);
    const end = V(crown.c.x + d.x * (o.radius - br * 0.8) * k, crown.c.y + d.y * (crown.r.y - br * flat * 0.7), crown.c.z + d.z * (o.radius - br * 0.8) * k);
    blobs.push({ c: end, r: V(br, br * flat, br), cards: 0 });
    if (i < 2) continue;
    // its limb leaves the trunk lower down and curves up into the leaves
    const h = Math.max(o.fork * 0.92, Math.min(end.y - o.radius * span(r, 0.25, 0.5), path[3].y));
    const j = h < path[2].y ? 1 : 2;
    const from = path[j].clone().lerp(path[j + 1], (h - path[j].y) / (path[j + 1].y - path[j].y));
    const mid = from.clone().lerp(end, 0.55);
    mid.y -= Math.abs(end.y - from.y) * 0.12 + 0.05;
    tube(m, [from, mid, end], [o.trunk * 0.42, o.trunk * 0.27, o.trunk * 0.08], 3, o.bark, shade, sway);
  }
  const area = blobs.reduce((s, b) => s + b.r.x * b.r.x, 0);
  for (const b of blobs) {
    b.cards = Math.floor((o.cards * b.r.x * b.r.x) / area);
    foliage(m, r, b, crown, o.cells, o.size, { jitter: o.jitter, tint, low: o.low, dark: o.dark, up: o.up });
  }
  return m.build();
}

/** Japanese cedar (sugi): straight trunk, dense narrow cone of drooping sprays. */
function cedar(seed: number, height: number, radius: number, cards: number): THREE.BufferGeometry {
  const r = mulberry32(seed);
  const m = new Mesher();
  const h0 = height * span(r, 0.1, 0.16);
  tube(m, [V(0, -0.2, 0), V(0, 0.6, 0), V(0, height * 0.45, 0), V(0, height * 0.92, 0)], [0.46, 0.32, 0.2, 0.04], 6, "bark_sugi", (p) => (p.y < h0 ? 1 : 0.45), () => 0);
  const wide = (t: number): number => radius * Math.pow(1 - t, 0.72) * (0.75 + 0.25 * Math.min(1, t * 6)) + 0.22;
  for (let i = 0; i < cards; i++) {
    const t = Math.pow((i + 0.5) / cards, 1.12);
    const y = h0 + (height - h0) * t * 0.965;
    const a = i * 2.399963 + span(r, -0.4, 0.4);
    const rad = wide(t);
    const inner = i % 5 === 0;
    const d = V(Math.cos(a), 0, Math.sin(a));
    const w = (0.95 + rad * 0.62) * span(r, 0.85, 1.2);
    const at = d.clone().multiplyScalar(rad * (inner ? 0.22 : span(r, 0.52, 0.72))).add(V(0, y - rad * 0.1, 0));
    const k = span(r, 0.86, 1.1);
    const face = V(d.x + span(r, -0.6, 0.6), span(r, -0.05, 0.75), d.z + span(r, -0.6, 0.6));
    card(m, {
      at,
      face,
      roll: span(r, -0.8, 0.8) + Math.PI * Math.floor(r() * 2),
      w,
      h: w * 1.05,
      cell: "sugi1",
      bend: w * 0.2,
      flip: r() < 0.5,
      sway: 0.015 + 0.07 * t * t,
      normal: (p) => V(p.x / (rad + 0.3), 0.32 + (p.y - y) * 0.35, p.z / (rad + 0.3)).addScaledVector(d, 0.3).normalize(),
      shade: (p) => {
        const e = Math.min(1, Math.hypot(p.x, p.z) / (rad + 0.35));
        return (0.26 + 0.78 * e * e) * (0.72 + 0.34 * t) * k;
      },
    });
  }
  // leader
  for (let i = 0; i < 2; i++) {
    card(m, { at: V(0, height - 0.75, 0), face: V(i, 0, 1 - i), w: 0.95, h: 1.6, cell: "sugi1", bend: 0.15, sway: 0.09, normal: (p) => V(p.x, 0.6, p.z).normalize(), shade: () => 1 });
  }
  return m.build();
}

/** Japanese pine: crooked trunk with flat cloud-like pads. */
function pine(seed: number, height: number, radius: number): THREE.BufferGeometry {
  const r = mulberry32(seed);
  const m = new Mesher();
  const bark = (p: THREE.Vector3): number => 0.95 * (0.7 + 0.3 * Math.min(1, p.y));
  const path = [V(0, -0.2, 0)];
  const N = 5;
  let dx = span(r, -0.5, 0.5);
  let dz = span(r, -0.5, 0.5);
  for (let i = 1; i <= N; i++) {
    path.push(V(path[i - 1].x + dx, (height * 0.9 * i) / N, path[i - 1].z + dz));
    dx = -dx * 0.6 + span(r, -0.45, 0.45);
    dz = -dz * 0.6 + span(r, -0.45, 0.45);
  }
  tube(m, path, [0.42, 0.3, 0.25, 0.2, 0.14, 0.06], 6, "bark_pine", bark, () => 0);
  const at = (t: number): THREE.Vector3 => {
    const k = Math.min(N - 0.001, t * N);
    return path[Math.floor(k)].clone().lerp(path[Math.floor(k) + 1], k % 1);
  };
  const pads: { c: THREE.Vector3; r: number }[] = [{ c: path[N].clone().add(V(0, 0.1, 0)), r: radius * 0.5 }];
  const LIMBS = 8;
  for (let i = 0; i < LIMBS; i++) {
    const t = 0.36 + (0.56 * i) / LIMBS;
    const a = i * 2.399 + span(r, -0.35, 0.35);
    const len = radius * (1.02 - 0.55 * (i / LIMBS)) * span(r, 0.75, 1);
    const s = at(t);
    const e = s.clone().add(V(Math.cos(a) * len * 0.78, span(r, 0.1, 0.7), Math.sin(a) * len * 0.78));
    tube(m, [s, s.clone().lerp(e, 0.5).add(V(0, 0.28, 0)), e], [0.12, 0.085, 0.03], 4, "bark_pine", bark, () => 0.01);
    pads.push({ c: e, r: radius * span(r, 0.36, 0.48) });
  }
  const total = pads.reduce((q, p) => q + p.r * p.r, 0);
  for (const p of pads) {
    const n = Math.round((112 * p.r * p.r) / total);
    for (let i = 0; i < n; i++) {
      const d = spiral(r, i, n, -0.25, 0.95, 0.5);
      const c = p.c.clone().add(V(d.x * p.r * 0.72, d.y * p.r * 0.34 + 0.12, d.z * p.r * 0.72));
      const w = span(r, 1.25, 1.75);
      const k = span(r, 0.88, 1.12);
      card(m, {
        at: c,
        face: V(d.x + span(r, -0.4, 0.4), Math.max(0.12, d.y) + span(r, 0, 0.7), d.z + span(r, -0.4, 0.4)),
        roll: span(r, -0.6, 0.6),
        w,
        cell: "pine1",
        bend: w * 0.14,
        flip: r() < 0.5,
        sway: 0.03 + 0.03 * (c.y / height),
        normal: (q) => V((q.x - p.c.x) / p.r, 0.75 + (q.y - p.c.y) / p.r, (q.z - p.c.z) / p.r).normalize(),
        shade: (q) => Math.min(1.08, 0.5 + 0.5 * Math.min(1, Math.max(0, (q.y - p.c.y) / (p.r * 0.4) + 0.45)) + 0.14 * d.y) * k,
      });
    }
  }
  return m.build();
}

function bamboo(seed: number): THREE.BufferGeometry {
  const r = mulberry32(seed);
  const m = new Mesher();
  const CULMS = 9;
  for (let c = 0; c < CULMS; c++) {
    const a = c * 2.399;
    const q = 0.3 * Math.sqrt(c);
    const h = span(r, 7.6, 10);
    const base = V(Math.cos(a) * q, 0, Math.sin(a) * q);
    const lean = V(Math.cos(a + span(r, -0.7, 0.7)), 0, Math.sin(a + span(r, -0.7, 0.7))).multiplyScalar(span(r, 0.9, 2));
    const pt = (t: number): THREE.Vector3 => base.clone().addScaledVector(lean, Math.pow(t, 2.6)).add(V(0, h * (t - 0.1 * Math.pow(t, 5)), 0));
    const SEGS = 6;
    tube(m, Array.from({ length: SEGS + 1 }, (_, i) => pt(i / SEGS)), Array.from({ length: SEGS + 1 }, (_, i) => 0.05 * (1 - 0.8 * (i / SEGS))), 3, "bark_bamboo", (p) => 0.6 + 0.4 * Math.min(1, p.y / 4), (p) => 0.14 * Math.pow(p.y / 10, 2));
    for (let i = 0; i < 9; i++) {
      const t = 0.36 + 0.66 * ((i + r()) / 9);
      const p = pt(Math.min(1, t));
      const d = wobble(r, V(Math.cos(i * 2.4 + c), 0.15, Math.sin(i * 2.4 + c)), 0.4);
      const w = span(r, 1.25, 1.75) * (1.12 - 0.35 * t);
      const k = span(r, 0.88, 1.1);
      card(m, {
        at: p.clone().addScaledVector(d, 0.42),
        face: V(d.x, span(r, -0.1, 0.4), d.z),
        roll: span(r, -0.45, 0.45),
        w,
        cell: "bamboo",
        bend: w * 0.18,
        flip: r() < 0.5,
        sway: 0.03 + 0.13 * t * t,
        normal: (v) => V(v.x * 0.4 + d.x * 0.6, 0.55, v.z * 0.4 + d.z * 0.6).normalize(),
        shade: (v) => (0.45 + 0.55 * Math.min(1, Math.hypot(v.x, v.z) / 1.7)) * (0.55 + 0.5 * t) * k,
      });
    }
  }
  return m.build();
}

// ---------------------------------------------------------------------------
// Small plants
// ---------------------------------------------------------------------------

/** Crossed upright cards, one image each, optionally leaning outwards. */
function tuft(seed: number, cell: Cell, o: { w: number; h: number; planes: number; normalUp: number; base?: number; tip?: number; lean?: number; sway: number; spread?: number }): THREE.BufferGeometry {
  const r = mulberry32(seed);
  const m = new Mesher();
  for (let i = 0; i < o.planes; i++) {
    const a = (i / o.planes) * Math.PI + span(r, -0.12, 0.12);
    const x = V(Math.cos(a), 0, Math.sin(a));
    const n = V(-Math.sin(a), 0, Math.cos(a));
    const off = n.clone().multiplyScalar((i % 2 ? -1 : 1) * (o.spread ?? 0));
    const lean = n.clone().multiplyScalar((i % 2 ? -1 : 1) * (o.lean ?? 0));
    const w = o.w * span(r, 0.92, 1.05);
    const h = o.h * span(r, 0.9, 1);
    const ids: number[] = [];
    for (let j = 0; j < 2; j++) {
      for (let k = 0; k < 2; k++) {
        const p = off.clone().addScaledVector(x, (k - 0.5) * w).add(V(0, j * h - 0.03, 0)).addScaledVector(lean, j);
        const nn = V(p.x, 0, p.z).multiplyScalar((1 - o.normalUp) / Math.max(0.3, o.w * 0.5)).add(V(0, o.normalUp + 0.05, 0)).normalize();
        const [u, v] = cellUv(CELL[cell], i % 2 ? 1 - k : k, j, 1);
        ids.push(m.vert(p, nn, u, v, j ? (o.tip ?? 1.05) : (o.base ?? 0.66), j ? o.sway : 0, 0));
      }
    }
    m.quad(ids[0], ids[1], ids[3], ids[2]);
  }
  return m.build();
}

/** A bush: crossed photo cards for the outline plus sprays around it for volume. */
function shrub(seed: number, cell: Cell, spray: Cell, w: number, h: number): THREE.BufferGeometry {
  const r = mulberry32(seed);
  const m = new Mesher();
  const normal = (p: THREE.Vector3): THREE.Vector3 => V(p.x / (w * 0.5), 0.35 + p.y / h, p.z / (w * 0.5)).normalize();
  const shade = (p: THREE.Vector3): number => (0.42 + 0.62 * Math.min(1, p.y / (h * 0.8))) * (0.75 + 0.25 * Math.min(1, Math.hypot(p.x, p.z) / (w * 0.4)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI + span(r, -0.15, 0.15);
    card(m, { at: V(Math.sin(a), 0, Math.cos(a)).multiplyScalar(i % 2 ? 0.08 : -0.08).add(V(0, h * 0.5 - 0.04, 0)), face: V(Math.sin(a), 0, Math.cos(a)), up: V(0, 1, 0), w: w * span(r, 0.9, 1.1), h, cell, bend: w * 0.06, flip: i % 2 === 1, normal, shade, sway: 0.02, leaf: 1 });
  }
  const n = 13;
  for (let i = 0; i < n; i++) {
    const d = spiral(r, i, n, 0.05, 0.95, 0.4);
    const s = Math.min(w, h) * span(r, 0.5, 0.66);
    card(m, { at: V(d.x * w * 0.33, 0.12 * h + d.y * h * 0.52, d.z * w * 0.33), face: wobble(r, d, 0.35), roll: span(r, 0, 6.28), w: s, cell: spray, bend: s * 0.15, normal, shade, sway: 0.02 });
  }
  return m.build();
}

/** Clipped row (tea or garden hedge), 2 m along Z and seamless end to end. */
function row(seed: number, w: number, h: number, round: boolean, tint: number): THREE.BufferGeometry {
  const r = mulberry32(seed);
  const m = new Mesher();
  const c = new THREE.Color(tint);
  const prof: [number, number][] = round
    ? [[-0.5, 0], [-0.53, 0.34], [-0.45, 0.68], [-0.26, 0.92], [0, 1], [0.26, 0.92], [0.45, 0.68], [0.53, 0.34], [0.5, 0]]
    : [[-0.5, 0], [-0.52, 0.5], [-0.5, 0.93], [-0.42, 1], [0.42, 1], [0.5, 0.93], [0.52, 0.5], [0.5, 0]];
  const STEPS = 2;
  const rows: number[][] = [];
  const at = (k: number, z: number): THREE.Vector3 => V(prof[k][0] * w, prof[k][1] * h, z);
  // texture row per profile point; it turns around only at a vertex
  const tv = round ? [0, 0.33, 0.66, 0.95, 0.68, 0.95, 0.66, 0.33, 0] : [0, 0.55, 0.95, 1, 0.38, 0.45, 0.9, 0.35];
  for (let j = 0; j <= STEPS; j++) {
    rows.push(prof.map((p, k) => {
      const q = at(k, (j / STEPS - 0.5) * 2);
      if (j === 1) q.add(V(span(r, -0.04, 0.04) * w, p[1] ? span(r, -0.03, 0.03) * h : 0, 0));
      const [u, v] = cellUv(CELL.leafwall, j % 2, tv[k], 5);
      return m.vert(q, V(p[0] * 2, round ? p[1] * 1.3 : p[1] > 0.95 ? 2 : 0.25, 0).normalize(), u, v, c.clone().multiplyScalar(0.38 + 0.67 * p[1]), 0, 0);
    }));
  }
  for (let j = 0; j < STEPS; j++) for (let k = 0; k < prof.length - 1; k++) m.quad(rows[j][k], rows[j + 1][k], rows[j + 1][k + 1], rows[j][k + 1]);
  // end caps
  for (const j of [0, STEPS]) {
    const nz = j ? 1 : -1;
    const cap = prof.map((p, k) => {
      const [u, v] = cellUv(CELL.leafwall, p[0] * 0.9 + 0.5, p[1] * 0.9, 5);
      return m.vert(at(k, nz), V(0, 0.2, nz).normalize(), u, v, c.clone().multiplyScalar(0.38 + 0.6 * p[1]), 0, 0);
    });
    for (let k = 1; k < prof.length - 1; k++) m.tri(cap[0], cap[k], cap[k + 1]);
  }
  // loose shoots break the outline
  const n = round ? 9 : 7;
  for (let i = 0; i < n; i++) {
    const s = span(r, 0.42, 0.6);
    const z = ((i + 0.5) / n - 0.5) * 1.9;
    const x = span(r, -0.34, 0.34) * w;
    const y = round ? h * (0.99 - 0.55 * Math.pow(Math.abs(x) / (w * 0.5), 2)) : h;
    card(m, { at: V(x, y - 0.02, z), face: V(span(r, -0.6, 0.6), 0.45, span(r, -0.6, 0.6)), roll: span(r, 0, 6.28), w: s, cell: "broadB", bend: s * 0.22, normal: () => V(x / w, 1, 0).normalize(), shade: () => c.clone().multiplyScalar(0.85), sway: 0.01 });
  }
  return m.build();
}

// ---------------------------------------------------------------------------
// Impostors and catalogue
// ---------------------------------------------------------------------------

/** Half width and height covered by a plant's impostor picture. */
export function impostorFrame(geo: THREE.BufferGeometry): { half: number; height: number } {
  const b = geo.boundingBox!;
  return { half: Math.max(-b.min.x, b.max.x, -b.min.z, b.max.z) * 1.02, height: b.max.y * 1.01 };
}

/** Three crossed quads (24 triangles) with the plant's picture and rounded normals. */
function impostor(geo: THREE.BufferGeometry, r: Rect): THREE.BufferGeometry {
  const { half, height } = impostorFrame(geo);
  const m = new Mesher();
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI;
    const x = V(Math.cos(a), 0, -Math.sin(a));
    const ids: number[] = [];
    for (let j = 0; j < 3; j++) {
      for (let k = 0; k < 3; k++) {
        const p = x.clone().multiplyScalar((k - 1) * half).add(V(0, (j / 2) * height, 0));
        const [u, v] = cellUv(r, i === 1 ? 1 - k / 2 : k / 2, j / 2, 1);
        ids.push(m.vert(p, V(p.x / half, 0.1 + (j / 2) * 0.9, p.z / half).normalize(), u, v, 1, 0.05 * (j / 2) * (j / 2), 2));
      }
    }
    for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) m.quad(ids[j * 3 + k], ids[j * 3 + k + 1], ids[j * 3 + k + 4], ids[j * 3 + k + 3]);
  }
  return m.build();
}

const MAPLE_TINT = [0xffffff, 0xffe0c8, 0xe8c0b0, 0xfff0d8];
const LEAF_TINT = [0xffffff, 0xeef2e2, 0xdde6d2, 0xf6efe0];

const BUILD: Record<PlantName, () => THREE.BufferGeometry> = {
  cedar1: () => cedar(11, 18, 2.6, 148),
  cedar2: () => cedar(23, 15, 2.3, 138),
  cedar3: () => cedar(37, 20, 2.9, 152),
  pine1: () => pine(5, 9, 4),
  pine2: () => pine(17, 7, 3.6),
  broad1: () => spreading(3, { height: 8.5, radius: 3.6, fork: 2.3, trunk: 0.2, limbs: 10, cards: 134, cells: ["broadA"], size: 1.75, bark: "bark_sakura", tint: LEAF_TINT }),
  broad2: () => spreading(8, { height: 10, radius: 4, fork: 2.7, trunk: 0.24, limbs: 10, cards: 134, cells: ["broadB"], size: 1.95, bark: "bark_sugi", tint: LEAF_TINT }),
  broad3: () => spreading(15, { height: 6.6, radius: 2.8, fork: 1.8, trunk: 0.15, limbs: 10, cards: 134, cells: ["broadA", "broadB"], size: 1.4, bark: "bark_sakura", tint: LEAF_TINT }),
  maple1: () => spreading(21, { height: 6.2, radius: 3.2, fork: 1.5, trunk: 0.15, limbs: 10, cards: 134, cells: ["maple"], size: 1.5, bark: "bark_sakura", flat: 0.55, tint: MAPLE_TINT, dark: 0.42 }),
  maple2: () => spreading(29, { height: 7.6, radius: 3.4, fork: 1.9, trunk: 0.17, limbs: 10, cards: 134, cells: ["maple"], size: 1.6, bark: "bark_sakura", flat: 0.7, tint: [0xffd0a0, 0xffe8b8, 0xffb890, 0xfff0c0], dark: 0.42 }),
  ginkgo1: () => spreading(33, { height: 11, radius: 3, fork: 2.4, trunk: 0.2, limbs: 10, cards: 134, cells: ["ginkgo"], size: 1.7, bark: "bark_sugi", flat: 1.15, lean: 0.1, dark: 0.45 }),
  sakura1: () => spreading(41, { height: 6.4, radius: 4, fork: 1.7, trunk: 0.23, limbs: 10, cards: 134, cells: ["sakuraA", "sakuraA", "sakuraB"], size: 1.75, bark: "bark_sakura", flat: 0.56, dark: 0.55, low: -0.6 }),
  sakura2: () => spreading(47, { height: 7.4, radius: 4.2, fork: 2, trunk: 0.26, limbs: 10, cards: 134, cells: ["sakuraA"], size: 1.85, bark: "bark_sakura", flat: 0.62, dark: 0.55, low: -0.6, lean: 0.6 }),
  sakura3: () => spreading(59, { height: 5.4, radius: 3.4, fork: 1.5, trunk: 0.19, limbs: 10, cards: 134, cells: ["sakuraB", "sakuraA"], size: 1.5, bark: "bark_sakura", flat: 0.6, dark: 0.55, low: -0.6 }),
  bamboo1: () => bamboo(4),
  shrub1: () => shrub(2, "shrub1", "broadA", 1.9, 1.5),
  shrub2: () => shrub(6, "shrub2", "broadB", 1.6, 1.3),
  shrub3: () => shrub(9, "shrub3", "broadB", 2, 1.5),
  grass1: () => tuft(1, "grass1", { w: 1.15, h: 0.8, planes: 3, normalUp: 1, lean: 0.12, sway: 0.05 }),
  grass2: () => tuft(2, "grass2", { w: 1.1, h: 0.72, planes: 3, normalUp: 1, lean: 0.12, sway: 0.04 }),
  rice: () => tuft(3, "rice", { w: 1.2, h: 0.75, planes: 3, normalUp: 0.95, base: 0.4, sway: 0.05, spread: 0.12 }),
  susuki: () => tuft(4, "susuki", { w: 1.9, h: 1.9, planes: 3, normalUp: 0.7, sway: 0.13, base: 0.4, tip: 0.5 }),
  flowers1: () => tuft(5, "flowers1", { w: 1.1, h: 0.85, planes: 3, normalUp: 0.9, sway: 0.06, spread: 0.1 }),
  tea: () => row(7, 1.5, 0.95, true, 0xffffff),
  hedge: () => row(12, 0.75, 1.15, false, 0xe6ead8),
};

export const PLANTS = Object.keys(BUILD) as PlantName[];
const cache = new Map<PlantName, Plant>();

export function plant(name: PlantName): Plant {
  let p = cache.get(name);
  if (!p) {
    const geo = BUILD[name]();
    const rect = FAR_CELL[name];
    const f = impostorFrame(geo);
    p = { geo, far: rect ? impostor(geo, rect) : geo, mat: natureMat, depth: natureDepth, height: f.height, radius: f.half };
    cache.set(name, p);
  }
  return p;
}
