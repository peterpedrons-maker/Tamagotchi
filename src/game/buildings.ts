import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GeoBuilder } from "./geo";
import { canvasTexture } from "./materials";
import { mulberry32 } from "./rand";
import { texturedMaterial, Tile } from "./surfaces";

/**
 * Japanese buildings, modelled from parts: detached houses with kawara roofs or
 * printed siding, balcony apartments, shop houses, small office blocks, towers
 * with photo façades, a convenience store, a filling station and warehouses.
 * Every building faces +Z with its front at z = 0 and its base at y = 0, and is
 * a list of (geometry, material) pairs ready for instancing.
 */

export interface Building {
  parts: { geo: THREE.BufferGeometry; mat: THREE.Material; shadow: boolean }[];
  w: number;
  d: number;
  h: number;
}

/** Walls, roofs and everything opaque. */
export const wallMat = texturedMaterial({ roughness: 0.7 });
/** Things thin enough to be seen from both sides. */
export const thinMat = texturedMaterial({ roughness: 0.6, side: THREE.DoubleSide });

const night = { value: 0 };

/** Panes: dark mirrors by day; the vertex colour is the lamp behind them at night. */
export const glassMat = new THREE.MeshStandardMaterial({ color: 0x0c1418, roughness: 0.06, metalness: 0.1, envMapIntensity: 1.3, vertexColors: true });
glassMat.onBeforeCompile = (s) => {
  s.uniforms.nightK = night;
  s.fragmentShader = s.fragmentShader
    .replace("#include <common>", "#include <common>\nuniform float nightK;")
    .replace("#include <color_fragment>", "")
    .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += vColor.rgb * nightK;");
};

/** Painted signboards share one atlas; they light up at night. */
const signMat = new THREE.MeshStandardMaterial({ roughness: 0.45, emissive: 0xffffff, emissiveIntensity: 0 });
const facadeMats: THREE.MeshStandardMaterial[] = [];

export function setBuildingLights(on: boolean): void {
  night.value = on ? 2.2 : 0;
  signMat.emissiveIntensity = on ? 1.5 : 0;
  for (const m of facadeMats) m.emissiveIntensity = on ? 2.4 : 0;
}

// ---------------------------------------------------------------------------
// Signs
// ---------------------------------------------------------------------------

const JP = "'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
type Sign = { t: string; sub?: string; bg: string; fg: string; v?: boolean };
/** 8 tall signs (left), 8 wide ones (right). Shop names are invented. */
const TALL: Sign[] = [
  { t: "ラーメン", bg: "#c3201c", fg: "#fff4d8" },
  { t: "居酒屋", bg: "#1a1512", fg: "#f4c04a" },
  { t: "薬", sub: "くすり", bg: "#f5f5f0", fg: "#0f7a44" },
  { t: "歯科", sub: "2F", bg: "#f5f7fa", fg: "#1d5fae" },
  { t: "カラオケ", bg: "#5a1c86", fg: "#ffe14a" },
  { t: "焼肉", bg: "#f2b41c", fg: "#a81818" },
  { t: "駐車場", sub: "P", bg: "#1a56ae", fg: "#ffffff" },
  { t: "喫茶", bg: "#3a2416", fg: "#f2e2c0" },
];
const WIDE: Sign[] = [
  { t: "ロードマート", sub: "ROAD MART · 24H", bg: "#f7f7f4", fg: "#0c6f9e" },
  { t: "東海石油", sub: "TOKAI OIL", bg: "#d8261c", fg: "#ffffff" },
  { t: "手打ちそば 松風", bg: "#e9dfc6", fg: "#2a1d12" },
  { t: "すし処 浜や", bg: "#17305e", fg: "#ffffff" },
  { t: "大黒酒店", bg: "#1f4a2c", fg: "#f3e6b4" },
  { t: "富士タイヤ", sub: "TIRE & SERVICE", bg: "#f2c81c", fg: "#16181c" },
  { t: "やまと食堂", bg: "#8c1d18", fg: "#fff2d6" },
  { t: "駿河倉庫", sub: "SURUGA LOGISTICS", bg: "#e8eaec", fg: "#1c3f7c" },
];
const signTex = canvasTexture(1024, 1024, (g) => {
  g.textAlign = "center";
  g.textBaseline = "middle";
  TALL.forEach((s, i) => {
    const x = (i % 4) * 128;
    const y = Math.floor(i / 4) * 512;
    g.fillStyle = s.bg;
    g.fillRect(x, y, 128, 512);
    g.strokeStyle = s.fg;
    g.lineWidth = 5;
    g.strokeRect(x + 8, y + 8, 112, 496);
    g.fillStyle = s.fg;
    const chars = [...s.t];
    const size = Math.min(92, (s.sub ? 380 : 460) / chars.length);
    g.font = `900 ${size}px ${JP}`;
    const y0 = (s.sub ? 210 : 256) - ((chars.length - 1) * size) / 2;
    chars.forEach((c, k) => {
      g.save();
      g.translate(x + 64, y + y0 + k * size);
      if (c === "ー") g.rotate(Math.PI / 2);
      g.fillText(c, 0, 0);
      g.restore();
    });
    if (s.sub) {
      g.font = `900 44px ${JP}`;
      g.fillText(s.sub, x + 64, y + 452);
    }
  });
  WIDE.forEach((s, i) => {
    const y = i * 128;
    g.fillStyle = s.bg;
    g.fillRect(512, y, 512, 128);
    g.fillStyle = s.fg;
    g.font = `900 ${s.sub ? 58 : 70}px ${JP}`;
    g.fillText(s.t, 768, y + (s.sub ? 50 : 66), 480);
    if (s.sub) {
      g.font = "900 26px Rubik, Arial, sans-serif";
      g.fillText(s.sub, 768, y + 102, 460);
    }
    if (i === 0) {
      g.fillStyle = "#0c6f9e";
      g.fillRect(512, y, 512, 10);
      g.fillStyle = "#ee7a1c";
      g.fillRect(512, y + 116, 512, 12);
    }
  });
}, 1);
signMat.map = signTex;
signMat.emissiveMap = signTex;

class Kit {
  wall = new GeoBuilder();
  glass = new GeoBuilder();
  signs: THREE.BufferGeometry[] = [];
  facade: { geo: THREE.BufferGeometry; mat: THREE.Material }[] = [];
  constructor(readonly rnd: () => number) {}

  /** Window pane with an aluminium frame, on a wall facing +z at depth z (or ±x when `side`). */
  window(x: number, y: number, z: number, w: number, h: number, side: 0 | 1 | -1 = 0, frame = 0x8e9296, split = true): void {
    const lit = this.rnd() < 0.45;
    const warm = [0xffc98a, 0xffe2b8, 0xf4f0e0, 0xffb468][Math.floor(this.rnd() * 4)];
    const c = lit ? warm : 0x000000;
    const b = this.wall.tile(-1);
    const t = 0.07;
    const put = (bw: number, bh: number, bd: number, col: number, dx: number, dy: number, dz: number, g: GeoBuilder) =>
      side === 0 ? g.box(bw, bh, bd, col, [x + dx, y + dy, z + dz]) : g.box(bd, bh, bw, col, [z + side * dz, y + dy, x + dx]);
    put(w, h, 0.03, c, 0, 0, 0.0, this.glass);
    put(w + t, t, 0.1, frame, 0, h / 2, 0.02, b);
    put(w + t, t, 0.16, frame, 0, -h / 2, 0.04, b);
    put(t, h, 0.1, frame, -w / 2, 0, 0.02, b);
    put(t, h, 0.1, frame, w / 2, 0, 0.02, b);
    if (split) put(t * 0.7, h, 0.07, frame, 0, 0, 0.02, b);
  }

  sign(kind: "tall" | "wide", i: number, w: number, h: number, x: number, y: number, z: number, ry = 0): void {
    const g = new THREE.PlaneGeometry(w, h);
    const uv = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let k = 0; k < 4; k++) {
      const u = uv.getX(k);
      const v = uv.getY(k);
      if (kind === "tall") uv.setXY(k, ((i % 4) + u) / 8, 1 - (Math.floor(i / 4) + 1 - v) / 2);
      else uv.setXY(k, 0.5 + u / 2, 1 - (i + 1 - v) / 8);
    }
    this.signs.push(g.rotateY(ry).translate(x, y, z));
  }

  /** Air-conditioner outdoor unit. */
  ac(x: number, y: number, z: number): void {
    this.wall.tile(-1).rbox(0.82, 0.6, 0.32, 0.03, 0xd9d8d0, [x, y, z]);
    this.wall.cyl(0.23, 0.23, 0.02, 18, 0x3a3c3e, [x - 0.12, y, z + 0.17], [Math.PI / 2, 0, 0]);
    this.wall.cyl(0.05, 0.05, 0.03, 10, 0xd9d8d0, [x - 0.12, y, z + 0.18], [Math.PI / 2, 0, 0]);
  }

  done(w: number, d: number, h: number): Building {
    const parts: Building["parts"] = [{ geo: this.wall.build(), mat: wallMat, shadow: true }];
    if (!this.glass.empty) parts.push({ geo: this.glass.build(), mat: glassMat, shadow: false });
    if (this.signs.length) {
      const g = mergeGeometries(this.signs)!;
      g.computeBoundingSphere();
      parts.push({ geo: g, mat: signMat, shadow: false });
    }
    for (const f of this.facade) parts.push({ ...f, shadow: true });
    return { parts, w, d, h };
  }
}

// ---------------------------------------------------------------------------
// Houses
// ---------------------------------------------------------------------------

const KAWARA = [0x2b2e33, 0x34383d, 0x26323e, 0x3b3a38, 0x5a2f22, 0x27352f];
const PLASTER = [0xe4dcc8, 0xd8cdb4, 0xe9e6de, 0xcfc3a6, 0xdbd6cb, 0xc9b99a];
const PANEL = [0xd6d0c4, 0xb8a78e, 0x8d8378, 0xc8c9c6, 0x6d6a66, 0xa58d74, 0xe0dcd2];
const WOOD = 0x3a2a1e;

/** Traditional two-storey house: plaster over dark boards, deep kawara eaves, wooden balcony. */
function oldHouse(seed: number): Building {
  const r = mulberry32(seed);
  const k = new Kit(r);
  const b = k.wall;
  const W = 8 + r() * 1.6;
  const D = 7;
  const roof = KAWARA[Math.floor(r() * KAWARA.length)];
  const wall = PLASTER[Math.floor(r() * PLASTER.length)];
  const zc = -D / 2;
  b.tile(Tile.Concrete).box(W + 0.1, 0.45, D + 0.1, 0x8e8c86, [0, 0.22, zc]);
  b.tile(Tile.Planks).box(W, 1.0, D, WOOD, [0, 0.95, zc]);
  b.tile(Tile.Plaster).box(W, 1.75, D, wall, [0, 2.32, zc]);
  b.box(W - 1.2, 2.5, D - 1.2, wall, [0, 4.6, zc]);
  // exposed posts and beams
  b.tile(Tile.Planks);
  for (const x of [-W / 2, W / 2]) b.box(0.16, 2.8, 0.16, WOOD, [x, 1.8, 0]);
  b.box(W, 0.16, 0.12, WOOD, [0, 3.0, 0.02]);
  b.box(W - 1.2, 0.14, 0.1, WOOD, [0, 5.7, -0.6]);
  // lower skirt roof, then the main roof with a thick ridge
  const eave = (l: number, w: number, y: number, h: number, ridge: number, z: number, gable: boolean) => {
    b.tile(Tile.Roof);
    if (gable) b.roof(l, w, h, roof, [0, y, z]);
    else b.hip(l, w, h, ridge, roof, [0, y, z]);
    b.tile(-1).box(l, 0.1, w, 0x3a2f26, [0, y - 0.04, z]);
    b.box(l + 0.08, 0.13, 0.08, 0x4a4c50, [0, y - 0.02, z + w / 2]);
    b.tile(-1).rbox(ridge + 0.5, 0.26, 0.3, 0.08, roof, [0, y + h + 0.06, z]);
    for (const s of [-1, 1]) b.rbox(0.18, 0.44, 0.36, 0.08, roof, [s * (ridge / 2 + 0.28), y + h + 0.12, z]);
  };
  eave(W + 1.7, D + 1.7, 3.15, 1.15, W - 1.2, zc, false);
  const gable = r() < 0.5;
  eave(W + 0.9, D + 0.9, 5.85, 2.0, gable ? W + 0.6 : W * 0.45, zc, gable);
  if (gable) {
    b.tile(Tile.Plaster);
    for (const s of [-1, 1]) b.roof(0.05, D - 1.3, 1.5, wall, [s * (W / 2 - 0.62), 5.85, zc]);
  }
  // sliding lattice door with a small porch roof
  const dx = (r() < 0.5 ? -1 : 1) * W * 0.24;
  k.window(dx, 1.5, 0.03, 1.7, 2.05, 0, WOOD);
  b.tile(-1);
  for (let i = -5; i <= 5; i++) b.box(0.025, 2.0, 0.04, WOOD, [dx + i * 0.15, 1.5, 0.08]);
  k.window(-dx, 1.75, 0.03, 2.5, 1.45, 0, WOOD);
  // shutter box beside the window
  b.tile(Tile.Planks).box(0.62, 1.55, 0.14, 0x5a4632, [-dx + Math.sign(dx) * 1.62, 1.75, 0.06]);
  // upper floor: windows behind a wooden balcony
  k.window(-W * 0.18, 4.6, -0.57, 2.2, 1.6, 0, WOOD);
  k.window(W * 0.22, 4.75, -0.57, 1.5, 1.1, 0, WOOD);
  b.tile(Tile.Planks);
  const bw = 3.4;
  b.box(bw, 0.12, 0.9, WOOD, [-W * 0.18, 3.95, -0.15]);
  b.box(bw, 0.07, 0.07, WOOD, [-W * 0.18, 4.75, 0.26]);
  b.tile(-1);
  for (let i = 0; i <= 14; i++) b.box(0.035, 0.75, 0.035, WOOD, [-W * 0.18 - bw / 2 + (i / 14) * bw, 4.36, 0.26]);
  for (const s of [-1, 1] as const) {
    k.window(zc - 1, 1.75, (s * W) / 2 + s * 0.02, 1.5, 1.2, s, WOOD);
    k.window(zc + 1.1, 4.7, s * (W / 2 - 0.58), 1.2, 1.0, s, WOOD);
  }
  k.ac(-W / 2 + 0.7, 0.8, 0.3);
  // propane bottles, as in every country house
  for (const x of [0, 0.36]) b.cyl(0.16, 0.16, 1.1, 12, 0x8f979b, [W / 2 - 0.5 - x, 0.62, 0.25]);
  return k.done(W + 0.9, D, 7.9);
}

/** Modern house: printed siding in two tones, slate roof, aluminium balcony, carport. */
function newHouse(seed: number): Building {
  const r = mulberry32(seed);
  const k = new Kit(r);
  const b = k.wall;
  const W = 7.6 + r() * 1.8;
  const D = 7.4;
  const zc = -D / 2;
  const a = PANEL[Math.floor(r() * PANEL.length)];
  const c = PANEL[Math.floor(r() * PANEL.length)];
  const roof = [0x2a2c30, 0x35322f, 0x3a3f46][Math.floor(r() * 3)];
  const step = r() < 0.6;
  b.tile(Tile.Concrete).box(W + 0.06, 0.5, D + 0.06, 0x9b9a95, [0, 0.25, zc]);
  b.tile(Tile.Panel).box(W, 2.75, D, a, [0, 1.85, zc]);
  const w2 = step ? W * 0.66 : W;
  const x2 = step ? -W * 0.17 : 0;
  b.box(w2, 2.75, D, c, [x2, 4.6, zc]);
  b.tile(-1).box(W + 0.05, 0.09, D + 0.05, 0xdadad6, [0, 3.24, zc]);
  if (step) {
    b.tile(Tile.Siding).box(W * 0.34 + 0.3, 0.12, D + 0.4, roof, [W * 0.34, 3.4, zc]);
  }
  const style = r();
  if (style < 0.45) {
    b.tile(Tile.Panel).hip(w2 + 1.1, D + 1.1, 1.5, Math.max(0.3, w2 - D * 0.8), roof, [x2, 6.02, zc]);
    b.tile(-1).box(w2 + 1.1, 0.16, D + 1.1, 0xe2e0da, [x2, 5.98, zc]);
  } else if (style < 0.8) {
    b.tile(Tile.Panel).roof(w2 + 0.9, D + 1.1, 1.7, roof, [x2, 6.02, zc]);
    b.tile(-1).box(w2 + 0.9, 0.14, D + 1.1, 0xe2e0da, [x2, 5.98, zc]);
  } else {
    // one-way slope
    b.tile(Tile.Siding).box(w2 + 0.8, 0.16, D + 1.2, roof, [x2, 6.55, zc], [0.13, 0, 0]);
    b.tile(Tile.Panel).box(w2, 0.9, D - 0.1, c, [x2, 6.1, zc - 0.1]);
  }
  // entrance: recessed panel door with a canopy
  const dx = W / 2 - 1.2;
  b.tile(Tile.Planks).box(0.98, 2.15, 0.08, [0x4a3424, 0x2f2a28, 0x6a4a30][Math.floor(r() * 3)], [dx, 1.58, 0.04]);
  b.tile(-1).box(0.05, 1.0, 0.06, 0xb9bcc0, [dx - 0.36, 1.6, 0.12]);
  b.box(1.9, 0.12, 1.15, 0x4b4d50, [dx, 2.85, 0.55]);
  b.box(0.08, 2.75, 0.08, 0x9ea2a6, [dx + 0.85, 1.38, 1.02]);
  b.tile(Tile.Tiles).box(1.9, 0.3, 1.2, 0x9a8f80, [dx, 0.15, 0.6]);
  k.window(-W * 0.2, 1.7, 0.02, 2.5, 2.0, 0, 0x3a3c40);
  k.window(dx - 1.35, 1.9, 0.02, 0.5, 1.2, 0, 0x3a3c40, false);
  k.window(x2 - w2 * 0.12, 4.55, 0.02, 2.3, 1.95, 0, 0x3a3c40);
  if (!step) k.window(W * 0.32, 4.8, 0.02, 1.2, 0.9, 0, 0x3a3c40);
  // balcony with a panel front and laundry
  const bw = Math.min(4.2, w2 - 0.6);
  b.tile(Tile.Panel).box(bw, 1.0, 0.1, a, [x2 - w2 * 0.1, 3.95, 1.15]);
  for (const s of [-1, 1]) b.box(0.1, 1.0, 1.15, a, [x2 - w2 * 0.1 + (s * bw) / 2, 3.95, 0.58]);
  b.tile(-1).box(bw, 0.14, 1.2, 0xc9c8c2, [x2 - w2 * 0.1, 3.42, 0.6]);
  b.rbox(bw + 0.06, 0.07, 0.14, 0.02, 0x8d9195, [x2 - w2 * 0.1, 4.5, 1.15]);
  if (r() < 0.6) {
    b.cyl(0.02, 0.02, bw - 0.4, 6, 0xb8bcc0, [x2 - w2 * 0.1, 5.2, 0.8], [0, 0, Math.PI / 2]);
    const cloth = [0xe9e9ea, 0x7f9fc4, 0xd9b0b0, 0xf0ead8, 0x5f6f86];
    for (let i = 0; i < 5; i++) b.box(0.42, 0.62 + r() * 0.3, 0.025, cloth[Math.floor(r() * 5)], [x2 - w2 * 0.1 - bw * 0.36 + i * bw * 0.17, 4.82, 0.8]);
  }
  for (const s of [-1, 1] as const) {
    k.window(zc - 1.2, 1.9, (s * W) / 2 + s * 0.02, 1.4, 1.0, s, 0x3a3c40);
    k.window(zc + 1.2, 4.7, x2 + s * (w2 / 2 + 0.02), 1.2, 0.95, s, 0x3a3c40);
  }
  k.ac(-W / 2 + 0.65, 0.82, 0.3);
  k.ac(x2 + w2 * 0.28, 3.85, 0.35);
  b.tile(-1).cyl(0.045, 0.045, 5.6, 8, 0xc9c6bc, [W / 2 - 0.12, 3.0, 0.08]);
  return k.done(W + 0.6, D, 7.4);
}

/** Balcony apartments (マンション): tiled walls, glass doors, air conditioners, laundry. */
function apartments(seed: number, floors: number, bays: number): Building {
  const r = mulberry32(seed);
  const k = new Kit(r);
  const b = k.wall;
  const bayW = 5.4;
  const W = bays * bayW;
  const D = 9;
  const F = 2.9;
  const H = floors * F + 0.6;
  const col = [0xb79f84, 0xd4c9b4, 0x9a6f56, 0xc7c5be, 0x8a8078][Math.floor(r() * 5)];
  const slab = [0xe3e0d8, 0xcfcac0][Math.floor(r() * 2)];
  b.tile(Tile.Tiles).box(W, H, D, col, [0, H / 2, -D / 2 - 1.3]);
  for (let f = 0; f < floors; f++) {
    const y = 0.3 + f * F;
    b.tile(Tile.Concrete).box(W + 0.1, 0.18, 1.5, slab, [0, y, -0.65]);
    b.tile(f % 2 && r() < 0.5 ? Tile.Tiles : Tile.Concrete).box(W, 1.05, 0.12, slab, [0, y + 0.6, 0.02]);
    b.tile(-1).rbox(W, 0.06, 0.08, 0.02, 0x8d9195, [0, y + 1.2, 0.02]);
    for (let i = 0; i < bays; i++) {
      const x = -W / 2 + (i + 0.5) * bayW;
      k.window(x - 0.7, y + 1.18, -1.27, 2.6, 2.05, 0, 0x54575b);
      k.window(x + 1.75, y + 1.4, -1.27, 0.9, 1.5, 0, 0x54575b, false);
      if (r() < 0.75) k.ac(x + 1.8, y + 0.42, -0.95);
      if (r() < 0.45) {
        const cloth = [0xe9e9ea, 0x6f8fb8, 0xd8a0a0, 0xf0ead8, 0x4f5f76];
        for (let q = 0; q < 3; q++) b.tile(-1).box(0.45, 0.7, 0.03, cloth[Math.floor(r() * 5)], [x - 1.6 + q * 0.6, y + 1.75, -0.45]);
      }
    }
    b.tile(Tile.Concrete);
    for (let i = 0; i <= bays; i++) b.box(0.12, F - 0.1, 1.4, slab, [-W / 2 + i * bayW, y + F / 2, -0.62]);
  }
  b.tile(Tile.Concrete).box(W + 0.2, 0.9, D + 1.6, slab, [0, H + 0.1, -D / 2 - 0.6]);
  // stair tower, water tank, aerials
  b.tile(Tile.Tiles).box(3, 2.6, 3.4, col, [W * 0.25, H + 1.7, -D * 0.6]);
  b.tile(-1).rbox(2.4, 1.7, 1.8, 0.08, 0xdfe0dc, [-W * 0.22, H + 1.9, -D * 0.6]);
  b.cyl(0.03, 0.03, 2.6, 6, 0x777a7e, [W * 0.25, H + 4.2, -D * 0.6]);
  for (const s of [-1, 1] as const) {
    for (let f = 0; f < floors; f++) for (const z of [-4, -7.5]) k.window(z, 1.8 + f * F, (s * W) / 2 + s * 0.02, 1.1, 1.0, s, 0x54575b);
  }
  return k.done(W, D + 1.3, H + 3);
}

/** Narrow mixed-use block (雑居ビル) with a stack of lit signs. */
function shopBlock(seed: number): Building {
  const r = mulberry32(seed);
  const k = new Kit(r);
  const b = k.wall;
  const W = 7 + r() * 2.4;
  const D = 10;
  const floors = 3 + Math.floor(r() * 3);
  const F = 3.3;
  const H = floors * F + 0.5;
  const col = [0xc9c2b4, 0x8e867c, 0xa87a5c, 0xe0ddd4, 0x6b7076][Math.floor(r() * 5)];
  b.tile(r() < 0.6 ? Tile.Tiles : Tile.Concrete).box(W, H, D, col, [0, H / 2, -D / 2]);
  b.tile(Tile.Concrete).box(W + 0.12, 0.5, D + 0.12, 0xbdbab2, [0, H + 0.1, -D / 2]);
  for (let f = 1; f < floors; f++) {
    const y = f * F + 1.6;
    if (seed % 2) {
      k.window(0, y, 0.02, W - 1.4, 1.7, 0, 0x6d7074, false);
      for (let q = 1; q < 4; q++) b.tile(-1).box(0.07, 1.7, 0.08, 0x6d7074, [-(W - 1.4) / 2 + (q * (W - 1.4)) / 4, y, 0.05]);
    } else for (const s of [-1, 0, 1]) k.window(s * W * 0.29, y, 0.02, 1.6, 1.5, 0, 0x6d7074);
    k.ac(W * 0.3, y - 1.25, 0.25);
  }
  // shop front: shutter or glass, awning, signboard
  const sh = Math.floor(r() * 5) + 2;
  if (r() < 0.3) b.tile(Tile.Siding).box(W - 1.2, 2.5, 0.1, 0x9aa3a8, [0, 1.35, 0.03]);
  else {
    k.window(-W * 0.18, 1.35, 0.02, W * 0.5, 2.4, 0, 0x33363a);
    k.window(W * 0.27, 1.25, 0.02, 1.7, 2.3, 0, 0x33363a);
  }
  b.tile(-1).box(W - 0.6, 0.12, 1.1, [0x7c1f1a, 0x1f3f6c, 0x24543a, 0x3a3a3c][Math.floor(r() * 4)], [0, 2.85, 0.5], [0.22, 0, 0]);
  k.sign("wide", sh === 7 ? 6 : sh, W - 0.8, (W - 0.8) / 4.4, 0, 3.55, 0.12);
  const t = Math.floor(r() * 8);
  const th = Math.min(H - 4.2, 5.2);
  b.tile(-1).box(1.36, th + 0.12, 0.26, 0x2b2d30, [W / 2 + 0.78, H - th / 2 - 0.3, 0.3], [0, Math.PI / 2, 0]);
  for (const s of [-1, 1]) k.sign("tall", t, th / 4, th, W / 2 + 0.78 + s * 0.14, H - th / 2 - 0.3, 0.3, (s * Math.PI) / 2);
  b.box(0.7, 0.08, 0.08, 0x2b2d30, [W / 2 + 0.3, H - 1, 0.3]);
  for (let q = 0; q < 3; q++) b.tile(-1).rbox(1.1, 0.9, 0.9, 0.05, 0xc9cac6, [-W * 0.28 + q * 1.5, H + 0.8, -D * 0.55]);
  return k.done(W + 0.8, D, H + 1);
}

/** Photo façades: [set, metres covered horizontally, vertically]. */
const FACADES: [number, number][] = [
  [17.4, 16.8],
  [18, 16.8],
  [18, 19.8],
  [40, 48],
  [24, 26.4],
];

function tower(seed: number): Building {
  const r = mulberry32(seed);
  const k = new Kit(r);
  const f = seed % FACADES.length;
  const [mw, mh] = FACADES[f];
  const W = 14 + r() * 8;
  const D = 13 + r() * 6;
  const H = f === 3 ? 34 + r() * 22 : 18 + r() * 20;
  const g = new THREE.BoxGeometry(W, H, D).translate(0, H / 2 + 3.4, -D / 2);
  const uv = g.getAttribute("uv") as THREE.BufferAttribute;
  const n = g.getAttribute("normal") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * (Math.abs(n.getX(i)) > 0.5 ? D : W)) / mw, (uv.getY(i) * H) / mh);
  k.facade.push({ geo: g, mat: facadeMats[f] });
  const b = k.wall;
  const stone = [0x9b968c, 0x6f7276, 0xb9b4a8][Math.floor(r() * 3)];
  b.tile(Tile.Concrete).box(W + 0.3, 3.4, D + 0.3, stone, [0, 1.7, -D / 2]);
  k.window(0, 1.6, 0.18, W * 0.62, 2.6, 0, 0x2e3134, false);
  for (let q = -2; q <= 2; q++) b.tile(-1).box(0.09, 2.6, 0.1, 0x2e3134, [q * W * 0.12, 1.6, 0.2]);
  b.tile(Tile.Concrete).box(W + 0.4, 1.0, D + 0.4, stone, [0, H + 3.8, -D / 2]);
  b.box(W * 0.45, 2.6, D * 0.4, stone, [0, H + 5.4, -D / 2]);
  b.tile(-1);
  for (let q = 0; q < 4; q++) b.rbox(1.7, 1.5, 1.5, 0.05, 0xbfc1be, [-W * 0.34 + q * 2.1, H + 4.9, -D * 0.22]);
  b.cyl(0.05, 0.09, 7, 6, 0xb8302a, [W * 0.1, H + 9.5, -D / 2]);
  return k.done(W, D, H + 4);
}

/** 24-hour store with a glazed front, lit fascia, bollards and a pole sign. */
function konbini(): Building {
  const k = new Kit(mulberry32(24));
  const b = k.wall;
  const W = 17;
  const D = 10.5;
  const z0 = -9;
  b.tile(Tile.Panel).box(W, 3.7, D, 0xdcdcd8, [0, 1.85, z0 - D / 2]);
  b.tile(-1).box(W + 0.5, 0.85, 0.5, 0xf2f2ee, [0, 3.45, z0 + 0.2]);
  for (let i = 0; i < 6; i++) {
    const x = -W / 2 + 1.6 + i * 2.75;
    k.glass.box(2.6, 2.5, 0.04, 0xfff0d8, [x, 1.45, z0 + 0.03]);
    b.box(0.09, 2.6, 0.12, 0x8b8f93, [x + 1.36, 1.45, z0 + 0.05]);
    // shelves and stock behind the glass read as coloured bands
    if (i !== 3) for (let q = 0; q < 3; q++) b.box(2.4, 0.16, 0.03, [0xc8402c, 0x2f7ab0, 0xe0b23a][(q + i) % 3], [x, 0.5 + q * 0.42, z0 + 0.06]);
  }
  k.sign("wide", 0, 7.2, 0.82, -1.5, 3.45, z0 + 0.47);
  b.tile(Tile.Asphalt).box(W + 7, 0.07, 9, 0x26272a, [0, 0.03, z0 / 2]);
  for (let i = 0; i <= 6; i++) b.tile(-1).box(0.11, 0.02, 4.6, 0xdcdcd6, [-W / 2 + 1 + i * 2.6, 0.08, z0 + 3.4]);
  for (let i = 0; i < 6; i++) b.tile(Tile.Concrete).box(1.7, 0.13, 0.16, 0xb9b8b2, [-W / 2 + 2.3 + i * 2.6, 0.13, z0 + 1.6]);
  // pole sign by the street
  b.tile(-1).box(0.35, 7.2, 0.35, 0xdfe2e4, [W / 2 + 2.4, 3.6, -1.2]);
  b.rbox(4.0, 1.9, 0.4, 0.05, 0xf4f4f0, [W / 2 + 2.4, 7.6, -1.2]);
  for (const s of [-1, 1]) k.sign("wide", 0, 3.7, 0.94, W / 2 + 2.4, 7.6, -1.2 + s * 0.21, s > 0 ? 0 : Math.PI);
  for (let q = 0; q < 3; q++) b.rbox(1.0, 0.9, 0.8, 0.04, 0xc7c8c4, [-W * 0.3 + q * 1.4, 4.1, z0 - 5]);
  // rubbish bins, vending machine
  for (let q = 0; q < 3; q++) b.rbox(0.55, 1.05, 0.55, 0.05, [0x4b7d52, 0x3a6ca0, 0x7d7f80][q], [W / 2 - 0.6 - q * 0.65, 0.6, z0 + 0.5]);
  return k.done(W + 6, D + 9, 4);
}

/** Filling station: a bright canopy over the pumps. */
function fuel(): Building {
  const k = new Kit(mulberry32(9));
  const b = k.wall;
  b.tile(Tile.Concrete).box(24, 0.07, 17, 0x8f8e88, [0, 0.03, -8.5]);
  b.tile(-1).box(17, 0.95, 10, 0xf0efe9, [0, 5.6, -6.5]);
  b.box(17.1, 0.28, 10.1, 0xd8261c, [0, 5.35, -6.5]);
  k.glass.box(15.6, 0.04, 8.8, 0xf4f8ff, [0, 5.08, -6.5]);
  k.sign("wide", 1, 6.4, 0.9, 0, 5.62, -1.47);
  for (const x of [-5.5, 5.5]) {
    b.tile(-1).box(0.5, 5.2, 0.5, 0xe6e6e2, [x, 2.6, -6.5]);
    b.tile(Tile.Concrete).box(1.3, 0.16, 5.4, 0xc4c3bd, [x, 0.12, -6.5]);
    for (const z of [-8, -5]) {
      b.tile(-1).rbox(0.62, 1.75, 0.95, 0.05, 0xefefeb, [x, 1.05, z]);
      b.box(0.64, 0.36, 0.97, 0xd8261c, [x, 1.72, z]);
      k.glass.box(0.65, 0.3, 0.5, 0xbfe0c8, [x, 1.3, z]);
    }
  }
  b.tile(Tile.Panel).box(9, 3.4, 5, 0xe4e3dd, [0, 1.7, -15.5]);
  k.window(-1.6, 1.5, -12.97, 4.6, 2.2, 0, 0x54575b);
  k.window(2.9, 1.4, -12.97, 1.7, 2.3, 0, 0x54575b);
  b.tile(-1).box(9.1, 0.4, 5.1, 0xd8261c, [0, 3.4, -15.5]);
  b.box(0.4, 9, 0.4, 0xe6e6e2, [10.8, 4.5, -1.4]);
  b.rbox(4.2, 2.1, 0.4, 0.05, 0xd8261c, [10.8, 8.6, -1.4]);
  for (const s of [-1, 1]) k.sign("wide", 1, 4.0, 1.0, 10.8, 8.6, -1.4 + s * 0.21, s > 0 ? 0 : Math.PI);
  return k.done(25, 18, 6);
}

/** Steel warehouse with loading doors. */
function warehouse(seed: number): Building {
  const r = mulberry32(seed);
  const k = new Kit(r);
  const b = k.wall;
  const W = 18 + r() * 8;
  const D = 14;
  const H = 7;
  const col = [0xaeb8bd, 0x7f97a6, 0xc7c2b2, 0x7d8f84][seed % 4];
  const roof = [0x5a6a78, 0x6c4a40, 0x58645e][seed % 3];
  b.tile(Tile.Concrete).box(W, 1.0, D, 0x9a9994, [0, 0.5, -D / 2]);
  b.tile(Tile.Siding).box(W, H - 1, D, col, [0, H / 2 + 0.5, -D / 2]);
  b.roof(W + 0.8, D + 0.8, 2.0, roof, [0, H, -D / 2]);
  b.tile(-1).box(W + 0.8, 0.18, 0.12, 0xd4d6d4, [0, H, 0.4]);
  const doors = Math.floor(W / 6);
  for (let i = 0; i < doors; i++) {
    const x = -W / 2 + ((i + 0.5) * W) / doors;
    b.tile(Tile.Siding).box(4.2, 4.2, 0.1, 0xc9cfd2, [x, 2.15, 0.02]);
    b.tile(-1);
    for (const s of [-1, 1]) b.box(0.14, 4.3, 0.18, 0xe0b024, [x + s * 2.15, 2.15, 0.06]);
    b.box(4.9, 0.12, 1.5, 0x5b6268, [x, 4.6, 0.75]);
  }
  for (let i = 0; i < Math.floor(W / 3.2); i++) k.window(-W / 2 + 1.8 + i * 3.2, 5.75, 0.02, 2.2, 0.8, 0, 0x7a7f83);
  k.sign("wide", 7, 7, 1.6, 0, H + 0.6, 0.5);
  b.box(7.2, 1.7, 0.1, 0x55595c, [0, H + 0.6, 0.42]);
  return k.done(W, D, H + 2);
}

/** Small Shinto shrine gate and stone lanterns (torii on the roadside). */
export const torii = (() => {
  const b = new GeoBuilder();
  const red = 0xb5301c;
  for (const s of [-1, 1]) {
    b.tile(Tile.Concrete).cyl(0.34, 0.38, 0.6, 14, 0x55534f, [s * 1.9, 0.3, 0]);
    b.tile(-1).cyl(0.2, 0.25, 4.6, 16, red, [s * 1.85, 2.6, 0], [0, 0, s * 0.03]);
  }
  b.box(4.7, 0.26, 0.24, red, [0, 3.9, 0]);
  b.box(5.7, 0.3, 0.42, red, [0, 4.95, 0]);
  b.rbox(6.1, 0.2, 0.62, 0.05, 0x1d1b1b, [0, 5.18, 0]);
  b.box(0.42, 0.75, 0.14, 0x1d1b1b, [0, 4.42, 0]);
  for (const s of [-1, 1]) {
    b.tile(Tile.Concrete).cyl(0.16, 0.24, 1.0, 8, 0x8d8b84, [s * 3.2, 0.5, 1.4]);
    b.box(0.42, 0.36, 0.42, 0x8d8b84, [s * 3.2, 1.2, 1.4]);
    b.cone(0.5, 0.36, 6, 0x7d7b75, [s * 3.2, 1.56, 1.4]);
  }
  return b.build();
})();

export interface City {
  oldHouses: Building[];
  newHouses: Building[];
  apartments: Building[];
  shops: Building[];
  towers: Building[];
  konbini: Building;
  fuel: Building;
  warehouses: Building[];
}

export let city: City;

/** Loads the façade photos and models every building once. */
export async function loadCity(): Promise<void> {
  const loader = new THREE.TextureLoader();
  const base = `${import.meta.env.BASE_URL}textures/facade/`;
  const get = async (f: string, srgb: boolean) => {
    const t = await loader.loadAsync(base + f);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const mats = await Promise.all(
    FACADES.map(async (_, i) => {
      const [c, r, e] = await Promise.all([get(`${i}_c.jpg`, true), get(`${i}_r.jpg`, false), get(`${i}_e.jpg`, true)]);
      return new THREE.MeshStandardMaterial({ map: c, roughnessMap: r, metalnessMap: r, metalness: 1, roughness: 1, emissive: 0xffffff, emissiveMap: e, emissiveIntensity: 0 });
    }),
  );
  facadeMats.push(...mats);
  const make = <T>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));
  city = {
    oldHouses: make(5, (i) => oldHouse(11 + i * 7)),
    newHouses: make(7, (i) => newHouse(101 + i * 13)),
    apartments: [apartments(3, 3, 3), apartments(5, 5, 4), apartments(8, 4, 3)],
    shops: make(5, (i) => shopBlock(200 + i * 3)),
    towers: make(5, (i) => tower(300 + i)),
    konbini: konbini(),
    fuel: fuel(),
    warehouses: make(3, (i) => warehouse(400 + i)),
  };
}
