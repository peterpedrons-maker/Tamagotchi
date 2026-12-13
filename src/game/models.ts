import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { model, texturedModels, truckSkins, TRUCK_SKINS } from "./assets";
import { basic, canvasTexture, lambert } from "./materials";
import { pixelTexture, texturedMaterial, Tile } from "./pixel";

/** Vertex-coloured, optionally pixel-textured material shared by most models. */
export const vertexMat = texturedMaterial();
const shadowTex = canvasTexture(32, 32, (g) => {
  const grd = g.createRadialGradient(16, 16, 2, 16, 16, 16);
  grd.addColorStop(0, "rgba(0,0,0,0.38)");
  grd.addColorStop(0.7, "rgba(0,0,0,0.22)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
});
const shadowMat = basic({ map: shadowTex, transparent: true, depthWrite: false });
const shadowGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

export function blobShadow(w: number, l: number): THREE.Mesh {
  const m = new THREE.Mesh(shadowGeo, shadowMat);
  m.scale.set(w * 1.35, 1, l * 1.15);
  m.position.y = 0.04;
  m.renderOrder = 1;
  return m;
}

// ---------------------------------------------------------------------------
// Traffic
// ---------------------------------------------------------------------------

export type CarKind = "kei" | "bus" | "boxtruck" | "model" | "kenneytruck";

export interface CarSpec {
  kind: CarKind;
  /** Kenney Car Kit model name (kind "model"). */
  model?: string;
  length: number;
  width: number;
  speed: [number, number];
  colors: number[];
  weight: number;
}

const ANY = [0xffffff];
export const CAR_SPECS: CarSpec[] = [
  { kind: "model", model: "sedan", length: 4.4, width: 1.8, speed: [17, 22], colors: ANY, weight: 14 },
  { kind: "model", model: "hatchback-sports", length: 4.2, width: 1.75, speed: [18, 23], colors: ANY, weight: 8 },
  { kind: "model", model: "suv", length: 4.6, width: 1.85, speed: [16, 21], colors: ANY, weight: 10 },
  { kind: "model", model: "taxi", length: 4.5, width: 1.8, speed: [16, 21], colors: ANY, weight: 9 },
  { kind: "model", model: "van", length: 4.7, width: 1.8, speed: [15, 20], colors: ANY, weight: 9 },
  { kind: "model", model: "truck", length: 5.0, width: 1.85, speed: [15, 20], colors: ANY, weight: 7 },
  { kind: "model", model: "delivery", length: 5.8, width: 2.1, speed: [14, 18], colors: ANY, weight: 7 },
  { kind: "model", model: "garbage-truck", length: 6.2, width: 2.25, speed: [13, 16], colors: ANY, weight: 2 },
  { kind: "model", model: "police", length: 4.6, width: 1.8, speed: [18, 22], colors: ANY, weight: 2 },
  { kind: "model", model: "ambulance", length: 5.6, width: 2.0, speed: [17, 21], colors: ANY, weight: 2 },
  { kind: "kei", length: 3.4, width: 1.48, speed: [13, 17], colors: [0xf3f3ef, 0xdad8cf], weight: 10 },
  { kind: "bus", length: 11, width: 2.45, speed: [14, 18], colors: [0xe9e3cf], weight: 6 },
  { kind: "boxtruck", length: 8, width: 2.3, speed: [14, 18], colors: [0x2f62b4, 0x2f8a4e, 0xd9d9d4], weight: 3 },
  // Kenney Retro Urban cab-over box truck; colour index picks a painted skin
  { kind: "kenneytruck", length: 6.2, width: 2.35, speed: [14, 18], colors: [0, 1, 2, 3, 4], weight: 9 },
];

export function pickCarSpec(r: number): CarSpec {
  const total = CAR_SPECS.reduce((a, c) => a + c.weight, 0);
  let x = r * total;
  for (const c of CAR_SPECS) if ((x -= c.weight) < 0) return c;
  return CAR_SPECS[0];
}

const GLASS = 0x26384a;
const TAIL = 0xd8231c;
const geoCache = new Map<string, THREE.BufferGeometry>();

function wheels(b: GeoBuilder, w: number, zs: number[], r = 0.34): void {
  for (const z of zs) for (const x of [-w / 2 + 0.12, w / 2 - 0.12]) b.box(0.26, r * 2, r * 2, 0x141414, [x, r, z]);
}

function carGeometry(spec: CarSpec, color: number): THREE.BufferGeometry {
  const kind = spec.kind;
  const key = `${spec.model ?? kind}:${color}`;
  const hit = geoCache.get(key);
  if (hit) return hit;
  if (spec.model) {
    const src = model(spec.model);
    const size = src.boundingBox!.getSize(new THREE.Vector3());
    const k = spec.width / size.x;
    const geo = src.clone().scale(k, k, spec.length / size.z);
    geo.computeBoundingSphere();
    geoCache.set(key, geo);
    return geo;
  }
  const b = new GeoBuilder();
  switch (kind) {
    case "kei":
      b.box(1.48, 1.3, 1.3, color, [0, 1.0, -1.05]);
      b.box(1.4, 0.55, 0.06, GLASS, [0, 1.35, -1.71]);
      b.box(1.4, 0.45, 0.06, GLASS, [0, 1.4, -0.4]);
      b.box(1.48, 0.12, 2.1, 0x8a8c8e, [0, 0.62, 0.65]);
      for (const x of [-0.7, 0.7]) b.box(0.06, 0.4, 2.1, color, [x, 0.88, 0.65]);
      b.box(1.48, 0.4, 0.06, color, [0, 0.88, 1.68]);
      for (const x of [-0.55, 0.55]) b.box(0.25, 0.15, 0.06, TAIL, [x, 0.62, 1.71]);
      wheels(b, 1.48, [-1.05, 1.1], 0.3);
      break;
    case "bus":
      b.box(2.45, 2.7, 11, color, [0, 1.75, 0]);
      b.box(2.47, 0.35, 11.02, 0x2e7d4f, [0, 1.0, 0]);
      b.box(2.47, 0.85, 9.4, GLASS, [0, 2.35, -0.4]);
      b.box(2.1, 0.7, 0.06, GLASS, [0, 2.4, 5.51]);
      b.box(2.2, 0.25, 0.06, 0x2e7d4f, [0, 1.25, 5.51]);
      for (const x of [-1.0, 1.0]) b.box(0.25, 0.4, 0.06, TAIL, [x, 0.95, 5.51]);
      wheels(b, 2.45, [-3.6, 3.4], 0.48);
      break;
    case "boxtruck":
      b.box(2.2, 2.0, 1.9, 0xf0efe8, [0, 1.55, -3.05]);
      b.box(2.0, 0.75, 0.06, GLASS, [0, 2.1, -4.0]);
      b.box(2.0, 0.4, 7.9, 0x222222, [0, 0.75, 0]);
      b.box(2.3, 2.6, 5.8, color, [0, 2.25, 1.05]);
      b.box(2.32, 0.3, 5.82, 0xf0efe8, [0, 3.2, 1.05]);
      for (const x of [-0.95, 0.95]) b.box(0.25, 0.25, 0.06, TAIL, [x, 0.85, 3.96]);
      wheels(b, 2.2, [-3.0, 2.6], 0.45);
      break;
  }
  const geo = b.build();
  geoCache.set(key, geo);
  return geo;
}

const skinMats = new Map<number, THREE.MeshLambertMaterial>();

export function makeCar(spec: CarSpec, color: number): THREE.Group {
  const g = new THREE.Group();
  if (spec.kind === "kenneytruck") {
    let mat = skinMats.get(color);
    if (!mat) skinMats.set(color, (mat = lambert({ map: truckSkins[TRUCK_SKINS[color % TRUCK_SKINS.length]], flatShading: true })));
    const src = texturedModels["truck-grey"];
    const size = src.geometry.boundingBox!.getSize(new THREE.Vector3());
    const m = new THREE.Mesh(src.geometry, mat);
    m.scale.set(spec.width / size.x, (spec.width / size.x) * 1.05, spec.length / size.z);
    g.add(m);
    g.add(blobShadow(spec.width, spec.length));
    return g;
  }
  g.add(new THREE.Mesh(carGeometry(spec, color), vertexMat));
  g.add(blobShadow(spec.width, spec.length));
  return g;
}

// ---------------------------------------------------------------------------
// Scenery pieces (unit-ish geometries used by InstancedMesh)
// ---------------------------------------------------------------------------

export const conifer = new GeoBuilder()
  .tile(Tile.Bark)
  .box(0.45, 1.6, 0.45, 0x6b4a2c, [0, 0.8, 0])
  .tile(Tile.Foliage)
  .cone(2.3, 4.6, 6, 0x2e6a33, [0, 3.6, 0])
  .cone(1.6, 3.4, 6, 0x377a3a, [0, 5.6, 0])
  .build();

export const broadleaf = new GeoBuilder()
  .tile(Tile.Bark)
  .box(0.5, 2.2, 0.5, 0x6b4a2c, [0, 1.1, 0])
  .tile(Tile.Foliage)
  .ico(2.6, 0x4c8c38, [0, 4.0, 0], [1, 0.85, 1])
  .ico(1.6, 0x5a9a40, [1.2, 5.0, 0.4], [1, 0.85, 1])
  .build();

export const bush = new GeoBuilder().tile(Tile.Foliage).ico(1.3, 0x3f7a32, [0, 0.7, 0], [1.3, 0.7, 1]).build();

export const pole = new GeoBuilder()
  .tile(Tile.Concrete)
  .cyl(0.13, 0.18, 10, 5, 0x9c968a, [0, 5, 0])
  .tile(-1)
  .box(2.4, 0.14, 0.14, 0x5d5a55, [0, 9.0, 0])
  .box(1.6, 0.12, 0.12, 0x5d5a55, [0, 8.2, 0])
  .build();

export const railPiece = new GeoBuilder().box(0.08, 0.34, 1, 0xd4d6d2, [0, 0.62, 0]).build();
export const railPost = new GeoBuilder().box(0.13, 0.75, 0.13, 0x8b8e8a, [0, 0.38, 0]).build();

/** Unit box with its base at y=0 (houses / apartments are scaled per instance). */
export const unitBox = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
export const unitRoof = new GeoBuilder().roof(1, 1, 1, 0xffffff, [0, 0, 0]).build();

export const apartmentTex = canvasTexture(16, 16, (g) => {
  g.fillStyle = "#c9c6bc";
  g.fillRect(0, 0, 16, 16);
  for (let y = 1; y < 16; y += 4) {
    for (let x = 1; x < 16; x += 4) {
      g.fillStyle = (x * 7 + y * 3) % 5 === 0 ? "#e8d68a" : "#3b4d62";
      g.fillRect(x, y, 2, 2);
    }
  }
  g.fillStyle = "#a9a69c";
  for (let y = 3; y < 16; y += 4) g.fillRect(0, y, 16, 1);
});
apartmentTex.wrapS = apartmentTex.wrapT = THREE.RepeatWrapping;

export function signTexture(lines: string[], bg = "#1f6f43"): THREE.CanvasTexture {
  return canvasTexture(128, 48, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 128, 48);
    g.strokeStyle = "#f2f2ee";
    g.lineWidth = 2;
    g.strokeRect(3, 3, 122, 42);
    g.fillStyle = "#f2f2ee";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "bold 15px Arial, sans-serif";
    g.fillText(lines[0], 64, lines.length > 1 ? 17 : 24);
    if (lines[1]) {
      g.font = "bold 12px Arial, sans-serif";
      g.fillText(lines[1], 64, 34);
    }
  });
}

export function billboardTexture(text: string, sub: string, bg: string, fg: string): THREE.CanvasTexture {
  return canvasTexture(96, 40, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 96, 40);
    g.fillStyle = fg;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "bold 16px Arial Black, Arial, sans-serif";
    g.fillText(text, 48, 16);
    g.font = "bold 9px Arial, sans-serif";
    g.fillText(sub, 48, 32);
  });
}

// ---------------------------------------------------------------------------
// Japanese houses and sakura
// ---------------------------------------------------------------------------

/**
 * Two-storey Japanese house: tiled gable roof with deep eaves, a ground-floor
 * eave band, a wooden balcony on the upper floor and sliding windows.
 * Front faces +Z; origin at ground centre.
 */
function japaneseHouse(wall: number, roof: number, trim: number, wide: boolean, siding = false): THREE.BufferGeometry {
  const b = new GeoBuilder();
  const W = wide ? 9 : 7.4;
  const D = 6.6;
  const GLASS = 0x2b3f55;
  const LIT = 0x5d7b96;
  const WOOD = 0x7a4d2e;
  const wallTile = siding ? Tile.Siding : Tile.Plaster;
  // foundation, floors
  b.tile(Tile.Concrete).box(W + 0.2, 0.45, D + 0.2, 0x8f8c84, [0, 0.22, 0]);
  b.tile(wallTile).box(W, 2.75, D, wall, [0, 1.8, 0]);
  b.box(W - 0.6, 2.6, D - 0.6, wall, [0, 4.55, -0.1]);
  // ground floor eave (small tiled roof band all round)
  b.tile(Tile.Roof).box(W + 1.1, 0.22, D + 1.1, roof, [0, 3.18, 0]);
  b.tile(-1).box(W + 0.7, 0.18, D + 0.7, 0x2a2c30, [0, 3.05, 0]);
  // main gable roof, ridge along X, with overhang
  b.tile(Tile.Roof).roof(W + 1.6, D + 1.8, 1.9, roof, [0, 5.85, -0.1]);
  b.tile(-1).box(W + 1.6, 0.18, D + 1.8, 0x2a2c30, [0, 5.84, -0.1]);
  b.box(W + 1.7, 0.22, 0.36, 0x2f3236, [0, 7.78, -0.1]);
  // ground floor: sliding door, windows with frames
  const zf = D / 2 + 0.03;
  b.tile(Tile.Planks).box(1.9, 2.15, 0.06, WOOD, [-W / 2 + 1.6, 1.53, zf]);
  b.tile(-1);
  b.box(0.08, 2.0, 0.08, 0x3a2a1c, [-W / 2 + 1.6, 1.53, zf + 0.04]);
  b.box(2.4, 1.25, 0.06, GLASS, [W / 2 - 2.0, 1.95, zf]);
  b.box(2.55, 0.12, 0.1, trim, [W / 2 - 2.0, 1.28, zf + 0.03]);
  b.box(0.06, 1.25, 0.08, trim, [W / 2 - 2.0, 1.95, zf + 0.04]);
  // upper floor: balcony door + window, wooden balcony with railing
  const zu = (D - 0.6) / 2 - 0.1 + 0.03;
  b.box(2.6, 1.9, 0.06, LIT, [-0.9, 4.45, zu]);
  b.box(0.06, 1.9, 0.08, trim, [-0.9, 4.45, zu + 0.04]);
  b.box(1.3, 1.0, 0.06, GLASS, [W / 2 - 1.5, 4.8, zu]);
  const bw = W - 1.6;
  b.tile(Tile.Planks);
  b.box(bw, 0.16, 1.25, WOOD, [-0.3, 3.5, zu + 0.62]);
  b.box(bw, 0.1, 0.1, WOOD, [-0.3, 4.42, zu + 1.2]);
  b.box(bw, 0.1, 0.1, WOOD, [-0.3, 3.92, zu + 1.2]);
  for (let x = -bw / 2; x <= bw / 2 + 0.01; x += bw / 6) b.box(0.08, 0.9, 0.08, WOOD, [-0.3 + x, 3.98, zu + 1.2]);
  for (const x of [-bw / 2 - 0.3, bw / 2 - 0.3]) b.box(0.1, 0.9, 1.2, WOOD, [x, 3.98, zu + 0.62]);
  b.tile(-1);
  // laundry pole and air-con unit for everyday life
  b.box(bw * 0.8, 0.04, 0.04, 0x9aa0a6, [-0.3, 5.0, zu + 1.0]);
  b.box(0.8, 0.55, 0.3, 0xe8e8e2, [W / 2 - 1.0, 0.75, zf + 0.15]);
  // side windows
  for (const x of [-W / 2 - 0.03, W / 2 + 0.03]) {
    b.box(0.06, 1.0, 1.4, GLASS, [x, 1.95, 0.6]);
    b.box(0.06, 0.9, 1.2, GLASS, [x * ((W - 0.6) / W), 4.7, -0.4]);
  }
  return b.build();
}

/** Four colour schemes of the Japanese house (walls, roof tiles, trims). */
export const HOUSES: THREE.BufferGeometry[] = [
  japaneseHouse(0xebe3cf, 0x3f4c5e, 0xcfc8b6, false),
  japaneseHouse(0xd9d6cf, 0x4b4f55, 0xf2efe6, true),
  japaneseHouse(0xd8c49c, 0x8e3f2e, 0x6b4a30, false),
  japaneseHouse(0xb98a60, 0x2f5866, 0xe6dccb, true, true),
  japaneseHouse(0xe2dccb, 0x55524e, 0x7a4d2e, false, true),
];

const sakuraCache = new Map<string, THREE.BufferGeometry>();

/** A Quaternius broadleaf tree recoloured as a cherry tree in bloom. */
export function sakuraTree(name: string): THREE.BufferGeometry {
  const hit = sakuraCache.get(name);
  if (hit) return hit;
  const geo = model(name).clone();
  const c = geo.getAttribute("color") as THREE.BufferAttribute;
  const pinks = [new THREE.Color(0xf7b9cf), new THREE.Color(0xf29dbc), new THREE.Color(0xfbd3e1)];
  for (let i = 0; i < c.count; i += 3) {
    const r = c.getX(i);
    const g = c.getY(i);
    const b2 = c.getZ(i);
    if (g > r * 1.05 && g > b2) {
      // leaves: pick a pink per triangle so the canopy keeps its facets
      const p = pinks[(i / 3) % 3 | 0];
      const k = 0.85 + Math.min(0.25, g * 0.4);
      for (let v = 0; v < 3; v++) c.setXYZ(i + v, Math.min(1, p.r * k), Math.min(1, p.g * k), Math.min(1, p.b * k));
    } else {
      // trunk: a bit darker and redder, like cherry bark
      for (let v = 0; v < 3; v++) c.setXYZ(i + v, r * 0.85, g * 0.7, b2 * 0.7);
    }
  }
  geo.userData.imported = true;
  sakuraCache.set(name, geo);
  return geo;
}

// ---------------------------------------------------------------------------
// Grass tufts (alpha-tested crossed quads with a pixel texture)
// ---------------------------------------------------------------------------

const tuftTex = pixelTexture(16, 12, (g) => {
  let seed = 5;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const greens = ["#3f7a2c", "#4f8f34", "#64a63e", "#7dbb4a"];
  for (let k = 0; k < 15; k++) {
    const x = 1 + Math.floor(rnd() * 14);
    const h = 4 + Math.floor(rnd() * 8);
    const lean = rnd() < 0.5 ? -1 : 1;
    for (let y = 0; y < h; y++) {
      g.fillStyle = greens[Math.min(3, Math.floor((y / h) * 4))];
      g.fillRect(x + (y > h * 0.6 ? lean : 0), 11 - y, 1, 1);
    }
  }
  // a few flower heads
  for (const [x, y, c] of [
    [4, 3, "#fff6e8"],
    [11, 2, "#ffd84a"],
  ] as const) {
    g.fillStyle = c;
    g.fillRect(x, y, 2, 1);
  }
});

export const tuftMat = lambert({ map: tuftTex, alphaTest: 0.5, flatShading: false });

/**
 * Two crossed 1.4 × 1.05 m quads, each also added back-to-front so both sides
 * are front faces; all normals point up so the tuft is lit like the ground.
 */
export const grassTuft = (() => {
  const a = new THREE.PlaneGeometry(1.4, 1.05).translate(0, 0.5, 0);
  const quads = [a, a.clone().rotateY(Math.PI / 2), a.clone().rotateY(Math.PI), a.clone().rotateY(-Math.PI / 2)].map((g) => g.toNonIndexed());
  const pos = new Float32Array(quads.flatMap((g) => Array.from(g.getAttribute("position").array)));
  const uv = new Float32Array(quads.flatMap((g) => Array.from(g.getAttribute("uv").array)));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const n = new Float32Array(pos.length);
  for (let i = 1; i < n.length; i += 3) n[i] = 1;
  geo.setAttribute("normal", new THREE.BufferAttribute(n, 3));
  geo.computeBoundingSphere();
  return geo;
})();

// ---------------------------------------------------------------------------
// Kenney City Kit buildings (CC0), recoloured for a Japanese town
// ---------------------------------------------------------------------------

const kenneyCache = new Map<string, THREE.BufferGeometry>();

/** Japanese roof tiles (kawara greys and blues, a few terracotta) and wall plasters. */
export const ROOF_COLORS = [0x47515e, 0x3b4148, 0x2f4f6a, 0x5b5a56, 0x8a4630, 0x3f5d55];
export const WALL_COLORS = [0xf1ebdc, 0xe6dbc2, 0xdcd8cf, 0xd2c2a2, 0xf4f1ea, 0xc8cdd0];

/**
 * A Kenney building with its green roof repainted and white walls tinted;
 * roofs get the kawara tile texture, walls the plaster texture.
 */
export function kenneyBuilding(name: string, roof: number, wall: number): THREE.BufferGeometry {
  const key = `${name}:${roof}:${wall}`;
  const hit = kenneyCache.get(key);
  if (hit) return hit;
  const geo = model(name).clone();
  const c = geo.getAttribute("color") as THREE.BufferAttribute;
  const t = geo.getAttribute("tile") as THREE.BufferAttribute;
  const R = new THREE.Color(roof);
  const W = new THREE.Color(wall);
  for (let i = 0; i < c.count; i += 3) {
    const r = c.getX(i);
    const g = c.getY(i);
    const b = c.getZ(i);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let out: THREE.Color | null = null;
    let tile = 0;
    let k = 1;
    if (g > r * 1.25 && g > b * 1.05) {
      // green roof → kawara (keep the shading of the original swatch)
      out = R;
      k = Math.min(1.15, g / 0.62);
      tile = Tile.Roof + 1;
    } else if (max - min < 0.06 && max > 0.72) {
      out = W;
      k = max / 0.92;
      tile = Tile.Plaster + 1;
    } else if (max - min < 0.06 && max < 0.42) {
      // dark grey trims and flat roofs: concrete
      tile = Tile.Concrete + 1;
    }
    for (let v = 0; v < 3; v++) {
      if (out) c.setXYZ(i + v, Math.min(1, out.r * k), Math.min(1, out.g * k), Math.min(1, out.b * k));
      t.setX(i + v, tile);
    }
  }
  geo.userData.imported = true;
  kenneyCache.set(key, geo);
  return geo;
}
