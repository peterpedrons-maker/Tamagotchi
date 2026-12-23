import * as THREE from "three";
import { cabWrap, shell } from "./cab";
import { type Colour, colourOf, DEFAULT_LOOK, type Slot, type TruckLook } from "./garage";
import { GeoBuilder } from "./geo";
import { basic, canvasTexture, matte } from "./materials";
import { ANDON_TEXT, drawAndon, drawFlap, FLAP_TEXT, REARS, REAR_TEXT, setFrame, SIDES } from "./murals";
import { blobShadow, vertexMat } from "./roadside";
import { texturedMaterial, Tile } from "./surfaces";
import { TRUCK, type TruckSpec } from "./trucks";

/**
 * The player's dekotora. Every model in trucks.ts is dressed by the same parts:
 * a part is modelled once at the size of the 10-ton cab-over ("canonical"
 * metres) and a frame per section (face, visor, roof, skirts, rear…) fits it
 * to the truck at hand. Origin at ground centre, nose towards -Z.
 */

export interface TruckModel {
  group: THREE.Group;
  spec: TruckSpec;
  /** materials made for this truck only (freed by disposeTruck) */
  own: THREE.Material[];
  /** Marker lamps in 3 chasing groups: lens materials and their faint halos. */
  lightMats: THREE.MeshBasicMaterial[];
  glowMats: THREE.PointsMaterial[];
  brakeMat: THREE.MeshBasicMaterial;
  brakeGlow: THREE.PointsMaterial;
  headMat: THREE.MeshBasicMaterial;
  /** always-on coloured light: LED strips, lanterns, beacons */
  stripMat: THREE.MeshBasicMaterial;
  signMats: THREE.MeshBasicMaterial[];
  murals: { mat: THREE.MeshStandardMaterial; day: number; night: number }[];
  cabin: { mat: THREE.MeshStandardMaterial; power: number };
  /** rolling axles and their tyre radius */
  wheels: THREE.Object3D[];
  /** semi-trailer, turning about the kingpin */
  trailer: THREE.Group | null;
  /** marker lamp pattern ("efeito das luzes") */
  effect: string;
  /** underglow neon: tube material, ground pools, colours and pattern */
  neon: { mode: string; hues: THREE.Color[]; tubes: THREE.MeshBasicMaterial | null; pools: THREE.MeshBasicMaterial[] };
}

/** Painted textures are made once per variant and shared between rebuilds. */
const texCache = new Map<string, THREE.Texture>();
function cached<T extends THREE.Texture>(key: string, make: () => T): T {
  let t = texCache.get(key);
  if (!t) {
    t = make();
    texCache.set(key, t);
  }
  return t as T;
}

const softDot = (mid: number, midA: number) =>
  canvasTexture(
    32,
    32,
    (g) => {
      const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      grd.addColorStop(0, "rgba(255,255,255,1)");
      grd.addColorStop(mid, `rgba(255,255,255,${midA})`);
      grd.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, 32, 32);
    },
    2,
  );
export const glowTex = softDot(0.25, 0.45);
/** Soft pool of light on the ground under the underglow neon. */
const poolTex = softDot(0.55, 0.7);

// --- shared materials ----------------------------------------------------------
// every plating (chrome, gold, black chrome, anodised colours) is a vertex tint
const chromeMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 0.13, envMapIntensity: 1.2 });
/** brushed and chequered stainless steel */
const steelPlate = texturedMaterial({ metalness: 1, roughness: 0.3 });
const glossMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.05 });
const glassMat = new THREE.MeshStandardMaterial({ color: 0x0e1a18, roughness: 0.03, metalness: 0.1, transparent: true, opacity: 0.34, envMapIntensity: 1.6, depthWrite: false });
const mirrorMat = new THREE.MeshStandardMaterial({ color: 0xdfe6ea, metalness: 1, roughness: 0.02 });

const hexNum = (h: string) => new THREE.Color(h).getHex();

type V3 = [number, number, number];
type LampDir = "x" | "z" | "y";
type P2 = [number, number];

/** Flat ornament cut from a sheet: an x/y outline, `depth` thick, bevelled, centred on z = 0. */
function slab(pts: P2[], depth: number, bevel = 0.014): THREE.BufferGeometry {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.01, depth - bevel * 2), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, 0, -depth / 2 + bevel);
  return g;
}

/** Mirrors the right half of an outline (x ≥ 0, listed from the top middle down). */
const bothSides = (half: P2[]): P2[] => [...half, ...half.map(([x, y]): P2 => [-x, y]).reverse()];

/** Arch over a wheel: outline in the z/y plane, `w` wide along x. */
function arch(r0: number, r1: number, a0: number, a1: number, w: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.absarc(0, 0, r1, a0, a1, false);
  s.absarc(0, 0, r0, a1, a0, true);
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 20 });
  g.translate(0, 0, -w / 2).rotateY(Math.PI / 2);
  return g;
}

const ball = (r: number, sx = 1, sy = 1, sz = 1) => new THREE.SphereGeometry(r, 14, 10).scale(sx, sy, sz);

/** One wing of feathers opening to the right from the origin. */
function wing(n: number, len: number, a0: number, a1: number, wide = 0.16): THREE.BufferGeometry[] {
  return Array.from({ length: n }, (_, k) => {
    const t = k / Math.max(1, n - 1);
    const l = len * (0.55 + 0.45 * Math.sin((0.25 + t * 0.75) * Math.PI * 0.75));
    const g = slab(
      [
        [0, -wide * 0.3],
        [l * 0.7, -wide * 0.55],
        [l, 0],
        [l * 0.72, wide * 0.45],
        [0, wide * 0.3],
      ],
      0.05,
      0.01,
    );
    g.rotateZ(a0 + (a1 - a0) * t);
    g.translate(0, 0, -k * 0.012);
    return g;
  });
}

// --- body panels -----------------------------------------------------------------

/** Normal map from a height picture (white = high). */
function normalFrom(src: HTMLCanvasElement, power: number): THREE.CanvasTexture {
  const { width: w, height: h } = src;
  const s = src.getContext("2d")!.getImageData(0, 0, w, h).data;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const out = g.createImageData(w, h);
  const at = (x: number, y: number) => s[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (at(x - 1, y) - at(x + 1, y)) * power;
      const dy = (at(x, y + 1) - at(x, y - 1)) * power;
      const l = Math.hypot(dx, dy, 1);
      const o = (y * w + x) * 4;
      out.data[o] = (dx / l) * 127.5 + 127.5;
      out.data[o + 1] = (dy / l) * 127.5 + 127.5;
      out.data[o + 2] = (1 / l) * 127.5 + 127.5;
      out.data[o + 3] = 255;
    }
  }
  g.putImageData(out, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Height picture of one repeat of a box skin; `size` = metres covered. */
const SKINS: Record<string, { size: [number, number]; power: number; draw: (g: CanvasRenderingContext2D) => void }> = {
  panel: {
    size: [1.22, 2.44],
    power: 3,
    draw: (g) => {
      g.fillStyle = "#808080";
      g.fillRect(0, 0, 256, 256);
      g.fillStyle = "#e0e0e0";
      g.fillRect(0, 0, 10, 256);
      g.fillStyle = "#303030";
      g.fillRect(10, 0, 2, 256);
      for (let y = 6; y < 256; y += 13) {
        g.fillStyle = "#ffffff";
        g.beginPath();
        g.arc(5, y, 1.8, 0, 7);
        g.fill();
      }
    },
  },
  uroko: {
    size: [0.62, 0.62],
    power: 2.4,
    draw: (g) => {
      const r = 32;
      for (let row = -1; row < 10; row++) {
        for (let k = -1; k < 6; k++) {
          const x = k * r * 2 + (row % 2 ? r : 0);
          const y = row * r;
          const gr = g.createRadialGradient(x, y - r * 0.4, 2, x, y, r * 1.05);
          gr.addColorStop(0, "#303030");
          gr.addColorStop(0.9, "#f0f0f0");
          gr.addColorStop(1, "#101010");
          g.fillStyle = gr;
          g.beginPath();
          g.arc(x, y, r * 1.04, 0, Math.PI * 2);
          g.fill();
        }
      }
    },
  },
  ribbed: {
    size: [0.64, 0.64],
    power: 5,
    draw: (g) => {
      for (let x = 0; x < 256; x++) {
        const v = Math.round(128 + 110 * Math.tanh(2.2 * Math.sin((x / 64) * Math.PI * 2)));
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x, 0, 1, 256);
      }
    },
  },
  mirror: {
    size: [2.4, 2.4],
    power: 1.5,
    draw: (g) => {
      g.fillStyle = "#808080";
      g.fillRect(0, 0, 256, 256);
      g.fillStyle = "#404040";
      g.fillRect(0, 0, 2, 256);
    },
  },
  wood: {
    size: [1.2, 0.9],
    power: 3,
    draw: (g) => {
      let s = 9;
      const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      for (let k = 0; k < 8; k++) {
        g.fillStyle = "#9a9a9a";
        g.fillRect(0, k * 32, 256, 32);
        for (let q = 0; q < 26; q++) {
          g.fillStyle = `rgba(0,0,0,${rnd() * 0.22})`;
          g.fillRect(0, k * 32 + rnd() * 30, 256, 0.6 + rnd() * 1.6);
        }
        g.fillStyle = "#000000";
        g.fillRect(0, k * 32, 256, 2.5);
      }
    },
  },
  rivet: {
    size: [0.8, 0.8],
    power: 3.4,
    draw: (g) => {
      g.fillStyle = "#808080";
      g.fillRect(0, 0, 256, 256);
      g.fillStyle = "#282828";
      g.fillRect(0, 0, 2, 256);
      g.fillRect(0, 0, 256, 2);
      for (let k = 0; k < 8; k++) {
        for (const [x, y] of [
          [12, k * 32 + 16],
          [k * 32 + 16, 12],
        ]) {
          const gr = g.createRadialGradient(x, y, 0, x, y, 5);
          gr.addColorStop(0, "#ffffff");
          gr.addColorStop(1, "#808080");
          g.fillStyle = gr;
          g.beginPath();
          g.arc(x, y, 5, 0, 7);
          g.fill();
        }
      }
    },
  },
};

function skinMaterial(kind: string, c: Colour): THREE.MeshStandardMaterial {
  const def = SKINS[kind] ?? SKINS.panel;
  const normalMap = cached(`skin-n-${kind}`, () => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 256;
    def.draw(cv.getContext("2d")!);
    return normalFrom(cv, def.power);
  });
  normalMap.repeat.set(1 / def.size[0], 1 / def.size[1]);
  const metal = c.id === "alu" || c.id === "chrome" || c.id === "gold";
  if (metal && kind !== "wood") {
    const rough = c.id === "alu" ? 0.36 : 0.12;
    return new THREE.MeshStandardMaterial({ color: c.hex, metalness: 1, roughness: kind === "mirror" ? 0.04 : rough, normalMap });
  }
  return new THREE.MeshPhysicalMaterial({ color: kind === "wood" && metal ? 0x7a4a26 : c.hex, metalness: 0, roughness: 0.45, clearcoat: kind === "wood" ? 0.4 : 1, clearcoatRoughness: kind === "wood" ? 0.3 : 0.05, normalMap });
}

/** A box whose uv runs in metres (for repeating skins). */
function metreBox(w: number, h: number, l: number): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, l).toNonIndexed();
  const p = g.getAttribute("position");
  const n = g.getAttribute("normal");
  const uv = g.getAttribute("uv");
  for (let i = 0; i < p.count; i++) {
    if (Math.abs(n.getX(i)) > 0.5) uv.setXY(i, p.getZ(i), p.getY(i));
    else if (Math.abs(n.getY(i)) > 0.5) uv.setXY(i, p.getZ(i), p.getX(i));
    else uv.setXY(i, p.getX(i), p.getY(i));
  }
  return g;
}

// --- frames ------------------------------------------------------------------------

/** Fits canonical parts to a truck: x' = x·sx, y' = (y - cy)·sy + ty, z' = (z - cz)·sz + tz. */
const fit = (sx: number, sy: number, cy: number, ty: number, cz: number, tz: number, sz = 1) =>
  new THREE.Matrix4().set(sx, 0, 0, 0, 0, sy, 0, ty - cy * sy, 0, 0, sz, tz - cz * sz, 0, 0, 0, 1);

export type FrameId = "bumper" | "grille" | "head" | "cab" | "visor" | "roof" | "mirror" | "stack" | "guard" | "tank" | "rear" | "crown" | "boxtop" | "boxfront";

/** Where the free side between the wheels starts and ends: tank first, then the skirt. */
function sideZone(t: TruckSpec): { tank: number; a: number; b: number } {
  const T = t.tyre;
  const start = t.axles[0][0] + T + 0.26;
  if (t.pin !== undefined) return { tank: start + 0.6, a: t.pin + 1.5, b: t.axles[3][0] - T - 0.16 };
  return { tank: start + 0.55, a: start + 1.2, b: t.axles[1][0] - T - 0.16 };
}

const frameCache = new Map<string, Record<FrameId, THREE.Matrix4>>();
export function framesOf(t: TruckSpec): Record<FrameId, THREE.Matrix4> {
  let f = frameCache.get(t.id);
  if (f) return f;
  const c = t.cab;
  const sx = c.w / 2.46;
  const sy = c.h / 2.5;
  const top = c.y + c.h;
  const nz = t.nose?.z ?? c.z;
  const lean = c.rake * 0.85;
  const bx = t.box.w / 2.5;
  const zone = sideZone(t);
  const low = t.tyre / 0.52;
  f = {
    bumper: fit(t.nose ? 1 : sx, Math.min(1, sy + 0.05), 0.3, 0.3 * low, -5.55, nz),
    grille: t.nose ? fit(0.86, 1.75, 1.835, 1.86, -5.55, nz + 0.02) : fit(sx, sy, 1.17, c.y, -5.55, c.z),
    head: t.nose ? fit(1.02, 1, 1.86, 1.62, -5.55, nz + 0.16) : fit(sx, sy, 1.17, c.y, -5.55, c.z + c.bow * 0.55),
    cab: fit(sx, sy, 1.17, c.y, -5.55, c.z),
    visor: fit(sx, 1, 3.67, top - 0.02, -5.55, c.z + lean),
    roof: fit(sx, 1, 3.67, top + c.hi, -5.55, c.z + lean + (c.hi ? 0.3 : 0)),
    mirror: t.nose ? fit(1, 1, 1.5, 1.72, -5.6, nz + 0.75) : fit(sx * 1.02, sy, 1.17, c.y, -5.55, c.z),
    stack: fit(c.w / 2.42, 1, 3.67, top, -3.12, (c.z + c.l + t.box.z0) / 2),
    guard: fit(bx, low, 0.55, 0.55 * low, -2.85, zone.a, (zone.b - zone.a) / 4.6),
    tank: fit(bx, low, 0.55, 0.55 * low, -1.7, zone.tank),
    rear: fit(bx, Math.min(1, low), 0.3, 0.3 * low, 5.5, t.box.z1),
    crown: fit(bx, 1, 4.25, t.box.y1, 5.5, t.box.z1),
    boxtop: fit(bx, 1, 4.25, t.box.y1, 0, 0),
    boxfront: fit(bx, 1, 4.25, t.box.y1, -2.6, t.box.z0),
  };
  frameCache.set(t.id, f);
  return f;
}

/** Section every slot belongs to, for the shop camera. */
const SLOT_FRAME: Partial<Record<Slot, FrameId>> = {
  grille: "grille", crest: "grille", headlights: "head", fbumper: "bumper", fog: "bumper", poles: "bumper", visor: "visor", roof: "roof", andon: "roof",
  mirrors: "mirror", interior: "cab", cabinlight: "cab", stacks: "stack", guard: "guard", tank: "tank", rear: "rear", rbumper: "rear", tail: "rear", flaps: "rear",
  ladder: "rear", rearsign: "crown", rearcrown: "crown", rail: "boxtop", headboard: "boxfront",
};

/** Moves a canonical point of interest (y, z) to where that part sits on this truck. */
export function partPoint(slot: Slot, y: number, z: number, t: TruckSpec, out: THREE.Vector3): THREE.Vector3 {
  if (slot === "wheels" || slot === "hubs" || slot === "fender") return out.set(0, t.tyre + (y - 0.55), (slot === "fender" ? t.axles[t.axles.length - 1] : t.axles[0])[0]);
  const f = SLOT_FRAME[slot];
  out.set(0, y, z);
  return f ? out.applyMatrix4(framesOf(t)[f]) : out;
}

/** One rigid body (the truck, or a tractor and its trailer apart) under construction. */
class Unit {
  readonly group = new THREE.Group();
  readonly body = new GeoBuilder(2);
  readonly shiny = new GeoBuilder(2);
  readonly gloss = new GeoBuilder(2);
  readonly plate = new GeoBuilder(2);
  readonly head = new GeoBuilder(2);
  readonly strip = new GeoBuilder(2);
  readonly tail = new GeoBuilder(2);
  readonly cabin = new GeoBuilder(1.5);
  readonly spots: { p: THREE.Vector3; dir: LampDir; r: number }[] = [];
  readonly tailPts: number[] = [];
  private m: THREE.Matrix4 | null = null;

  frame(m: THREE.Matrix4 | null): void {
    this.m = m;
    for (const b of [this.body, this.shiny, this.gloss, this.plate, this.head, this.strip, this.tail, this.cabin]) b.frame(m);
  }

  spot(x: number, y: number, z: number, dir: LampDir, r = 0.08): void {
    const p = new THREE.Vector3(x, y, z);
    if (this.m) p.applyMatrix4(this.m);
    this.spots.push({ p, dir, r });
  }

  tailAt(x: number, y: number, z: number): void {
    const p = new THREE.Vector3(x, y, z);
    if (this.m) p.applyMatrix4(this.m);
    this.tailPts.push(p.x, p.y, p.z);
  }

  /** A picture panel facing `ry` (0 = backwards, π = forwards, ±π/2 = sideways). */
  panel(w: number, h: number, mat: THREE.Material, x: number, y: number, z: number, ry = 0): THREE.Mesh {
    const g = new THREE.PlaneGeometry(w, h).rotateY(ry).translate(x, y, z);
    if (this.m) g.applyMatrix4(this.m);
    const mesh = new THREE.Mesh(g, mat);
    this.group.add(mesh);
    return mesh;
  }
}

export function makeTruck(look: TruckLook = DEFAULT_LOOK, spec: TruckSpec = TRUCK.hayate): TruckModel {
  const group = new THREE.Group();
  const own: THREE.Material[] = [];
  const keep = <T extends THREE.Material>(m: T): T => {
    own.push(m);
    return m;
  };
  const F = framesOf(spec);
  const { cab, box, nose, tyre: T } = spec;
  const front = new Unit();
  const semi = spec.pin !== undefined;
  const back = semi ? new Unit() : front;
  let U = front;
  let { body, shiny, gloss, plate, head, strip } = U;
  const use = (u: Unit, f: FrameId | null) => {
    U = u;
    ({ body, shiny, gloss, plate, head, strip } = u);
    u.frame(f ? F[f] : null);
  };
  const col = (s: Slot) => colourOf(s, look[s].c);
  const key = (s: Slot) => look[s].s;
  const paint = col("cab");
  const paintHex = hexNum(paint.hex);
  const C = 0xc9cfd6; // chrome tint
  const CH = 0xf2f4f7;
  const GOLD = 0xf0c23a;
  const DARK = 0x17181b;
  const AX: V3 = [0, 0, Math.PI / 2];
  const AZ: V3 = [Math.PI / 2, 0, 0];
  /** Plating of a part: metals go on the reflective builder, white paint on the lacquered one. */
  const metal = (s: Slot) => {
    const c = col(s);
    const m = hexNum(c.hex);
    const hi = new THREE.Color(m).lerp(new THREE.Color(1, 1, 1), 0.3).getHex();
    const b = c.id === "white" ? gloss : shiny;
    /** accent for tips and trims: gold, or chrome on gold parts */
    const accent = c.id === "gold" ? CH : GOLD;
    return { b, m, hi, accent };
  };
  const spot = (x: number, y: number, z: number, dir: LampDir, r = 0.08) => U.spot(x, y, z, dir, r);
  const row = (x0: number, x1: number, step: number, y: number, z: number, dir: LampDir, r = 0.08) => {
    for (let x = x0; x <= x1 + 1e-6; x += step) spot(x, y, z, dir, r);
  };
  const lampHues = (col("lamps").hues ?? [col("lamps").hex]).map(hexNum);
  /** a continuous line of light, in the colour of the marker lamps */
  const led = (w: number, h: number, d: number, x: number, y: number, z: number, rot?: V3) => strip.box(w, h, d, lampHues[0], [x, y, z], rot);


  // ------------------------------------------------------------------------
  // chassis, running gear
  // ------------------------------------------------------------------------
  const cabBack = cab.z + cab.l;
  const railY = T + 0.36;
  use(front, null);
  {
    const z0 = nose ? nose.z + 0.4 : cab.z + 0.5;
    const z1 = semi ? spec.axles[2][0] + 0.9 : box.z1 - 0.1;
    for (const x of [-0.43, 0.43]) body.box(0.09, 0.26, z1 - z0, DARK, [x, railY, (z0 + z1) / 2]);
    for (let z = z0 + 0.8; z < z1; z += 1.1) body.box(0.8, 0.12, 0.1, DARK, [0, railY, z]);
    // engine and gearbox under the cab, propeller shaft
    body.rbox(0.8, 0.7, 1.7, 0.1, 0x24262a, [0, railY - 0.05, cab.z + cab.l * 0.65]);
    body.cyl(0.06, 0.06, Math.max(1, spec.axles[1][0] - cabBack - 0.6), 10, 0x35383d, [0, railY - 0.2, (cabBack + spec.axles[1][0]) / 2 + 0.2], AZ);
    if (semi) {
      // fifth wheel, air lines and the deck behind the cab
      plate.tile(Tile.Diamond).box(1.7, 0.03, 1.0, 0xb9c0c7, [0, railY + 0.15, cabBack + 0.45]);
      body.cyl(0.5, 0.5, 0.1, 18, 0x2b2d31, [0, railY + 0.2, spec.pin!]);
      for (const [x, c] of [
        [-0.25, 0xc8202a],
        [0, 0x1f4fa8],
        [0.25, 0xe8b81e],
      ] as const) strip.cyl(0.018, 0.018, 0.6, 8, new THREE.Color(c).multiplyScalar(0.25).getHex(), [x, 2.1, cabBack + 0.15], [0.9, 0, 0]);
      use(back, null);
      const a = box.z0 + 0.3;
      const b = box.z1 - 0.1;
      for (const x of [-0.5, 0.5]) body.box(0.12, 0.3, b - a, DARK, [x, box.y0 - 0.16, (a + b) / 2]);
      // landing legs
      for (const x of [-0.8, 0.8]) {
        body.box(0.14, 0.85, 0.14, 0x2b2d31, [x, 0.85, spec.pin! + 1.15]);
        body.box(0.3, 0.05, 0.3, 0x2b2d31, [x, 0.42, spec.pin! + 1.15]);
      }
      use(front, null);
    }
    for (const [i, [z, dual]] of spec.axles.entries()) {
      use(semi && i > 2 ? back : front, null);
      body.cyl(0.09, 0.09, box.w - 0.7, 10, 0x2b2d31, [0, T, z], AX);
      if (dual) body.add(ball(0.24, 1, 1, 1.1), 0x2b2d31, [0, T, z]);
      for (const x of [-0.62, 0.62]) body.box(0.1, 0.07, 1.1, 0x26282c, [x, T + 0.14, z]);
    }
  }

  // side steps, wheel arch and valance under the cab
  use(front, null);
  {
    const ax = spec.axles[0][0];
    const zf = nose ? nose.z : cab.z;
    const hw = (nose ? spec.width : cab.w) / 2;
    for (const s of [-1, 1]) {
      if (nose) {
        // separate swept fender over the front wheel
        gloss.add(arch(T + 0.14, T + 0.2, 0.12, Math.PI - 0.25, 0.62), paintHex, [s * (hw - 0.3), T, ax]);
        gloss.rbox(0.62, 0.42, 0.5, 0.12, paintHex, [s * (hw - 0.3), T + 0.36, zf + 0.42]);
        plate.tile(Tile.Diamond).box(0.5, 0.05, 1.3, 0xc4cad0, [s * (hw - 0.26), 0.62, ax + T + 0.95]);
        plate.box(0.5, 0.05, 1.1, 0xc4cad0, [s * (hw - 0.3), 0.98, ax + T + 1.0]);
        body.box(0.1, 0.5, 1.2, DARK, [s * (hw - 0.5), 0.8, ax + T + 0.95]);
      } else {
        const len = ax - T - 0.12 - (zf + 0.12);
        const mid = zf + 0.12 + len / 2;
        gloss.rbox(0.16, cab.y - 0.42, Math.max(0.3, len), 0.05, paintHex, [s * (hw - 0.09), 0.42 + (cab.y - 0.42) / 2, mid]);
        plate.tile(Tile.Diamond).box(0.22, 0.035, Math.max(0.24, len - 0.1), 0xc4cad0, [s * (hw - 0.08), 0.52, mid]);
        plate.box(0.2, 0.035, Math.max(0.24, len - 0.1), 0xc4cad0, [s * (hw - 0.07), 0.84, mid]);
        body.add(arch(T + 0.1, T + 0.15, -0.1, Math.PI * 0.93, 0.42), DARK, [s * (hw - 0.2), T, ax]);
      }
      // grab handle and door handle
      const hz = cab.z + cab.l * 0.78;
      shiny.cyl(0.018, 0.018, 0.9, 8, CH, [s * (cab.w / 2 + 0.045), cab.y + cab.h * 0.45, cabBack - 0.1]);
      body.rbox(0.05, 0.05, 0.2, 0.02, 0x101114, [s * (cab.w / 2 + 0.012), cab.y + cab.h * 0.36, hz - 0.12]);
      // orange side marker and wind deflector
      strip.rbox(0.03, 0.06, 0.12, 0.015, 0xff8a10, [s * (cab.w / 2 + 0.005), cab.y + cab.h * 0.33, cab.z + 0.35]);
    }
    if (!nose) body.box(cab.w - 0.2, 0.3, 0.2, DARK, [0, 0.72, cab.z + 0.3]);
  }

  // ------------------------------------------------------------------------
  // cab: skin, glass, liner, cabin
  // ------------------------------------------------------------------------
  {
    const wrap = cached(`wrap-${spec.id}-${paint.id}-${key("cab")}`, () => cabWrap(cab, paint, key("cab")));
    const skin = keep(new THREE.MeshPhysicalMaterial({ map: wrap, alphaTest: 0.5, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.04 }));
    const geo = shell(cab);
    front.group.add(new THREE.Mesh(geo, skin));
    const liner = new THREE.Mesh(geo, keep(matte({ map: wrap, alphaTest: 0.5, color: 0x16171a, side: THREE.BackSide, roughness: 0.9 })));
    liner.userData.noShadow = true;
    front.group.add(liner);
    const glass = new THREE.Mesh(shell(cab, 0.022, false), glassMat);
    glass.renderOrder = 1;
    front.group.add(glass);
    if (cab.hi) {
      const hi = { ...cab, y: cab.y + cab.h - 0.05, h: cab.hi + 0.05, z: cab.z + cab.rake + 0.02, l: cab.l - cab.rake - 0.02, w: cab.w * 0.955, rake: 0.35 };
      const g = shell(hi);
      gloss.add(g, paintHex);
      g.dispose();
    }
    // roof gutter and rubber seal at the back
    if (nose) {
      // the bonnet: a rounded block that narrows and drops towards the grille
      const l = cab.z - nose.z + 0.25;
      const g = new THREE.BoxGeometry(nose.w, nose.h, l, 12, 10, 8);
      const p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i) / (nose.w / 2);
        let y = p.getY(i) / (nose.h / 2);
        const k = Math.min(1, Math.max(0, 0.5 - p.getZ(i) / l)); // 0 at the cab, 1 at the nose
        // superellipse section
        const m = Math.max(Math.abs(x), Math.abs(y));
        const q = m > 0 ? m / (Math.abs(x) ** 5 + Math.abs(y) ** 5) ** 0.2 : 1;
        x *= q;
        y *= q;
        const w = nose.w * (1 - 0.2 * k ** 1.4);
        const end = Math.max(0, k - 0.93) / 0.07;
        p.setXYZ(i, (x * w * (1 - 0.05 * end)) / 2, (y * nose.h) / 2 - (y > 0 ? 0.2 * k * y : 0) - (y > 0 ? 0.05 * end * y : 0), p.getZ(i));
      }
      g.computeVertexNormals();
      gloss.add(g, paintHex, [0, cab.y + nose.h / 2 - 0.05, nose.z + l / 2]);
      shiny.rbox(0.07, 0.05, l - 0.2, 0.02, CH, [0, cab.y + nose.h - 0.1, nose.z + l / 2], [0.1, 0, 0]);
      for (const s of [-1, 1]) {
        for (let k = 0; k < 5; k++) body.box(0.02, 0.3, 0.05, DARK, [s * (nose.w / 2 - 0.02), 1.95, cab.z - 0.45 - k * 0.12], [0.2, 0, 0]);
      }
    }
  }
  use(front, "cab");
  {
    // dashboard, right-hand steering wheel, seats and the driver
    const c = front.cabin;
    const cl = col("interior");
    const lux = key("interior");
    const cloth = hexNum(cl.hex);
    const trim = hexNum(cl.s1 ?? "#e8b838");
    const rich = lux === "kinkazan" || lux === "chandelier";
    c.rbox(2.2, 0.32, 0.55, 0.1, rich ? cloth : 0x1c1d20, [0, 2.34, -5.05]);
    if (rich) {
      c.box(2.2, 0.03, 0.56, trim, [0, 2.5, -5.05]);
      for (let x = -1; x <= 1; x += 0.2) c.box(0.1, 0.1, 0.02, trim, [x, 2.38, -4.77], [0, 0, Math.PI / 4]);
    }
    c.box(2.2, 1.7, 0.06, rich ? cloth : 0x2a2b2e, [0, 2.4, -3.42]);
    c.box(2.1, 0.08, 1.9, 0x121214, [0, 1.35, -4.4]);
    for (const x of [-0.55, 0.55]) {
      c.rbox(0.62, 0.2, 0.6, 0.08, rich ? cloth : 0x33353a, [x, 2.02, -4.05]);
      c.rbox(0.62, 0.95, 0.18, 0.08, rich ? cloth : 0x33353a, [x, 2.5, -3.7], [-0.12, 0, 0]);
      c.rbox(0.34, 0.24, 0.12, 0.05, rich ? trim : 0x3a3c41, [x, 3.08, -3.66]);
    }
    c.add(new THREE.TorusGeometry(0.24, 0.022, 8, 28), 0x101012, [0.55, 2.62, -4.68], [-0.95, 0, 0]);
    c.cyl(0.03, 0.03, 0.35, 8, 0x101012, [0.55, 2.48, -4.82], [0.6, 0, 0]);
    // driver: uniform jacket, white gloves, cap
    c.add(new THREE.CapsuleGeometry(0.2, 0.36, 4, 12), 0x2a3c62, [0.55, 2.42, -3.95], [-0.08, 0, 0]);
    for (const s of [-1, 1]) {
      c.add(new THREE.CapsuleGeometry(0.062, 0.44, 3, 8), 0x2a3c62, [0.55 + s * 0.23, 2.52, -4.3], [1.15, 0, s * 0.12]);
      c.add(ball(0.055), 0xf0f0ec, [0.55 + s * 0.19, 2.65, -4.6]);
    }
    c.add(ball(0.125, 0.92, 1.12, 1), 0xc99572, [0.55, 2.92, -4.0]);
    c.add(ball(0.137, 0.95, 0.72, 1.05), 0x1a2440, [0.55, 3.0, -3.98]);
    c.box(0.2, 0.015, 0.12, 0x1a2440, [0.55, 2.97, -4.15], [0.15, 0, 0]);
    if (lux === "curtain" || lux === "lantern" || rich) {
      // pelmet and fringe round the windscreen, gathered curtains at the doors
      c.box(2.16, 0.13, 0.03, cloth, [0, 3.42, -5.2]);
      for (let x = -1.05; x <= 1.06; x += 0.05) c.box(0.024, 0.1, 0.02, trim, [x, 3.31, -5.2]);
      for (const s of [-1, 1]) for (let k = 0; k < 5; k++) c.cyl(0.035, 0.05, 0.95, 8, k % 2 ? cloth : new THREE.Color(cloth).multiplyScalar(0.6).getHex(), [s * 1.1, 3.0, -3.6 - k * 0.07]);
    }
    if (lux === "chandelier") {
      c.cyl(0.012, 0.012, 0.12, 6, trim, [-0.1, 3.5, -4.7]);
      for (let r = 0; r < 3; r++)
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2 + r * 0.3;
          const q = 0.2 - r * 0.06;
          strip.add(new THREE.OctahedronGeometry(0.022).scale(1, 1.7, 1), 0xffe2a8, [-0.1 + Math.cos(a) * q, 3.42 - r * 0.07, -4.7 + Math.sin(a) * q]);
        }
      c.add(new THREE.TorusGeometry(0.2, 0.012, 6, 24), trim, [-0.1, 3.44, -4.7], AZ);
    }
    if (lux === "lantern") {
      for (const x of [-0.75, -0.35, 0.05]) {
        strip.add(ball(0.085, 1, 1.25, 1), 0xd02a18, [x, 3.14, -5.0]);
        c.cyl(0.05, 0.05, 0.03, 8, 0x111111, [x, 3.25, -5.0]);
      }
    }
    if (lux === "omamori") {
      const cs = [0xc8202a, 0x2a4aa0, 0xe8b838, 0x8a2ab0, 0x1f8a4a];
      for (let k = 0; k < 5; k++) c.box(0.07, 0.11, 0.02, cs[k], [-0.85 + k * 0.16, 3.2 - (k % 2) * 0.05, -5.15], [0, 0, (k - 2) * 0.06]);
      for (let k = 0; k < 6; k++) c.add(ball(0.045), k % 2 ? 0xffffff : 0xf08cb0, [-0.9 + k * 0.17, 2.55, -5.15]);
    }
    // wipers
    for (const x of [-0.75, 0.15]) {
      body.box(0.62, 0.016, 0.02, 0x0c0c0e, [x + 0.3, 2.62, -5.575 - cab.bow * 0.2], [0, 0, 0.12]);
      body.box(0.016, 0.05, 0.05, 0x0c0c0e, [x, 2.57, -5.57]);
    }
  }


  // ------------------------------------------------------------------------
  // wheels: one rolling object per axle
  // ------------------------------------------------------------------------
  const axles: THREE.Object3D[] = [];
  {
    const w = metal("wheels");
    const wc = col("wheels");
    const h = metal("hubs");
    const design = key("wheels");
    const hub = key("hubs");
    const K = T / 0.55;
    const tread = (halfW: number) => {
      const p: P2[] = [
        [0.62, -halfW * 0.86],
        [0.72, -halfW],
        [0.9, -halfW * 1.02],
        [0.975, -halfW * 0.9],
      ];
      // circumferential grooves
      for (const g of [-0.5, 0, 0.5]) p.push([1, (g - 0.17) * halfW * 1.6], [1, (g - 0.05) * halfW * 1.6], [0.965, (g - 0.045) * halfW * 1.6], [0.965, (g + 0.045) * halfW * 1.6], [1, (g + 0.05) * halfW * 1.6]);
      p.push([1, halfW * 0.82], [0.975, halfW * 0.9], [0.9, halfW * 1.02], [0.72, halfW], [0.62, halfW * 0.86]);
      return new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r * T, y)), 40);
    };
    const tyreGeo = tread(0.145);
    for (const [i, [z, dual]] of spec.axles.entries()) {
      const u = semi && i > 2 ? back : front;
      const rb = new GeoBuilder(1.6);
      const rs = new GeoBuilder(1.6);
      const rg = new GeoBuilder(1.6);
      const rl = new GeoBuilder(1.6);
      const m = wc.id === "white" ? rg : rs;
      const outer = box.w / 2 - 0.03;
      for (const out of [-1, 1]) {
        const x1 = out * (outer - 0.145);
        rb.add(tyreGeo, 0x17171a, [x1, 0, 0], AX);
        if (dual) rb.add(tyreGeo, 0x17171a, [x1 - out * 0.33, 0, 0], AX);
        // barrel and polished lip
        const lip = (r: number, dx: number, len: number, b: GeoBuilder, c: number) => b.add(new THREE.CylinderGeometry(r, r, len, 32, 1, true), c, [x1 + out * dx, 0, 0], AX);
        lip(T * 0.64, 0.0, 0.27, rb, 0x26272b);
        m.add(new THREE.TorusGeometry(T * 0.655, 0.018, 8, 40), w.hi, [x1 + out * 0.135, 0, 0], [0, Math.PI / 2, 0]);
        const inset = dual && design !== "dome" ? 0.03 : 0.1;
        const f = x1 + out * inset; // face of the disc
        const inner = new THREE.CylinderGeometry(T * 0.645, T * 0.6, 0.135 - inset + 0.02, 32, 1, true).scale(-1, 1, 1);
        m.add(inner, w.m, [x1 + out * ((0.135 + inset) / 2), 0, 0], [0, 0, out > 0 ? -Math.PI / 2 : Math.PI / 2]);
        const disc = (r: number, t: number, dx: number, c: number, b: GeoBuilder = m, r2 = r) => b.cyl(out > 0 ? r2 * K : r * K, out > 0 ? r * K : r2 * K, t, 20, c, [f + out * dx, 0, 0], [0, 0, -Math.PI / 2]);
        const ringAt = (n: number, r: number, a0: number, draw: (y: number, z: number, a: number, k: number) => void) => {
          for (let k = 0; k < n; k++) {
            const a = (k / n) * Math.PI * 2 + a0;
            draw(Math.sin(a) * r * K, Math.cos(a) * r * K, a, k);
          }
        };
        const holes = (n: number, r: number, size: number) => ringAt(n, r, 0.2, (y, zz) => rb.cyl(size * K, size * K, 0.03, 10, 0x0b0b0d, [f + out * 0.018, y, zz], AX));
        let nuts = 0.2;
        switch (design) {
          case "spokes":
          case "star": {
            const n = design === "star" ? 5 : 6;
            disc(0.35, 0.03, -0.03, 0x101114, rb);
            ringAt(n, 0.19, 0, (y, zz, a) => m.rbox(0.07, (design === "star" ? 0.17 : 0.08) * K, 0.32 * K, 0.025, w.hi, [f + out * 0.01, y, zz], [-a, 0, 0]));
            disc(0.13, 0.1, 0.03, w.m, m, 0.1);
            nuts = 0.09;
            break;
          }
          case "forged":
            disc(0.355, 0.04, -0.005, w.m);
            holes(10, 0.275, 0.045);
            disc(0.13, 0.09, 0.05, w.hi, m, 0.1);
            break;
          case "vented":
          case "steel":
            disc(0.355, 0.04, -0.005, design === "steel" ? 0xb9bcc0 : w.m, design === "steel" ? rg : m);
            holes(8, 0.26, 0.055);
            disc(0.13, 0.1, 0.05, design === "steel" ? 0x9a9da2 : w.hi, design === "steel" ? rg : m, 0.1);
            break;
          case "turbine":
            disc(0.35, 0.03, -0.03, 0x101114, rb);
            ringAt(14, 0.21, 0, (y, zz, a) => m.box(0.05, 0.045 * K, 0.26 * K, w.hi, [f, y, zz], [-a + 0.7, 0, 0]));
            disc(0.13, 0.09, 0.02, w.accent, m, 0.1);
            break;
          case "mesh":
            disc(0.35, 0.03, -0.03, 0x101114, rb);
            ringAt(16, 0.2, 0, (y, zz, a, k) => m.box(0.03, 0.028 * K, 0.36 * K, w.hi, [f + out * (k % 2 ? 0.005 : -0.01), y, zz], [-a + (k % 2 ? 0.45 : -0.45), 0, 0]));
            disc(0.11, 0.09, 0.02, w.m, m, 0.08);
            nuts = 0.08;
            break;
          case "concave":
            disc(0.35, 0.03, -0.05, 0x101114, rb);
            ringAt(10, 0.2, 0, (y, zz, a) => m.box(0.03, 0.05 * K, 0.3 * K, w.hi, [f + out * 0.005, y, zz], [-a, 0, 0]));
            disc(0.1, 0.05, -0.02, w.m, m, 0.08);
            nuts = 0.07;
            break;
          case "deep":
            disc(0.34, 0.03, -0.05, w.m);
            disc(0.16, 0.1, 0, w.hi, m, 0.12);
            disc(0.06, 0.06, 0.07, w.accent);
            nuts = 0.24;
            break;
          case "dome":
            m.add(ball(0.355 * K, 0.36, 1, 1), w.m, [f, 0, 0]);
            nuts = 0;
            break;
          case "lit":
            disc(0.355, 0.04, -0.005, w.m);
            rl.add(new THREE.TorusGeometry(0.27 * K, 0.016, 8, 36), lampHues[0], [f + out * 0.022, 0, 0], [0, Math.PI / 2, 0]);
            disc(0.14, 0.12, 0.05, w.hi, m, 0.1);
            break;
          default:
            disc(0.355, 0.04, -0.005, w.hi);
            m.add(new THREE.TorusGeometry(0.29 * K, 0.012, 8, 32), w.hi, [f + out * 0.016, 0, 0], [0, Math.PI / 2, 0]);
            disc(0.17, 0.13, 0.05, w.m, m, 0.12);
        }
        if (nuts) ringAt(8, nuts + 0.0, 0.2, (y, zz) => (hub === "caps" ? h.b === shiny ? rs : rg : rs).cyl(out > 0 ? 0.002 : 0.018, out > 0 ? 0.018 : 0.002, hub === "caps" ? 0.11 : 0.035, 8, hub === "caps" ? h.hi : 0xc9cfd6, [f + out * (hub === "caps" ? 0.06 : 0.03), y, zz], [0, 0, -Math.PI / 2]));
        const hx = f + out * 0.11;
        const hb = h.b === shiny ? rs : rg;
        const point = (r: number, l: number, dx: number, c: number) => hb.cyl(out > 0 ? 0.004 : r, out > 0 ? r : 0.004, l, 16, c, [hx + out * (dx + l / 2), 0, 0], [0, 0, -Math.PI / 2]);
        if (hub === "cone") point(0.11, 0.13, -0.02, h.m);
        else if (hub === "spike") {
          point(0.1, 0.24, -0.02, h.m);
          hb.add(new THREE.TorusGeometry(0.1, 0.014, 8, 24), h.accent, [hx - out * 0.01, 0, 0], [0, Math.PI / 2, 0]);
        } else if (hub === "bar") {
          hb.rbox(0.03, 0.06, 0.44 * K, 0.014, h.hi, [hx + out * 0.03, 0, 0]);
          for (const q of [-1, 1]) hb.add(ball(0.04), h.accent, [hx + out * 0.03, q * 0.05, q * 0.22 * K]);
        } else if (hub === "led") rl.add(new THREE.TorusGeometry(0.15 * K, 0.014, 8, 30), hexNum(h.accent === CH ? "#ffcf80" : "#8ac8ff"), [hx - out * 0.03, 0, 0], [0, Math.PI / 2, 0]);
      }
      const ax = new THREE.Group();
      ax.position.set(0, T, z);
      for (const [b, mt] of [
        [rb, vertexMat],
        [rs, chromeMat],
        [rg, glossMat],
      ] as const) if (!b.empty) ax.add(new THREE.Mesh(b.build(), mt));
      if (!rl.empty) {
        const mesh = new THREE.Mesh(rl.build(), glossMat);
        mesh.userData.strip = true;
        ax.add(mesh);
      }
      ax.userData.radius = T;
      u.group.add(ax);
      axles.push(ax);
      // mudguard over the wheel, and the light that shines on it
      use(u, null);
      if (i > 0) {
        const fd = metal("fender");
        const fk = key("fender");
        const fw = 0.66;
        for (const s of [-1, 1]) {
          const fx = s * (box.w / 2 - fw / 2 - 0.01);
          if (fk === "none" || fk === "half") body.add(arch(T + 0.07, T + 0.1, 0.15, Math.PI - 0.15, fw - 0.04), DARK, [fx, T, z]);
          if (fk === "round" || fk === "lamps") {
            fd.b.add(arch(T + 0.07, T + 0.1, 0.1, Math.PI - 0.1, fw), fd.m, [fx, T, z]);
            fd.b.add(arch(T + 0.055, T + 0.115, 0.1, Math.PI - 0.1, 0.05), fd.accent, [s * (box.w / 2 - 0.01), T, z]);
          }
          if (fk === "half") fd.b.add(arch(T + 0.1, T + 0.125, -0.15, 1.5, fw), fd.m, [fx, T, z], [0, 0, 0]);
          if (fk === "full") {
            fd.b.add(arch(T + 0.07, T + 0.1, 0.1, Math.PI - 0.1, fw), fd.m, [fx, T, z]);
            fd.b.rbox(0.03, 0.2, Math.min(1.32, T * 2 + 0.3), 0.012, fd.hi, [s * (box.w / 2 - 0.0), T * 2 + 0.17, z]);
          }
          if (fk === "lamps") for (let a = 0.35; a < Math.PI - 0.2; a += 0.35) spot(s * (box.w / 2 + 0.02), T + Math.sin(a) * (T + 0.15), z + Math.cos(a) * (T + 0.15), "x", 0.05);
        }
      }
      if (key("marker") !== "none") {
        const mc = hexNum(col("marker").hex);
        for (const s of [-1, 1]) strip.rbox(0.05, 0.05, 0.2, 0.02, mc, [s * (box.w / 2 - 0.02), Math.min(box.y0 - 0.06, T * 2 + 0.24), z]);
      }
    }
    tyreGeo.dispose();
  }


  const andonC = col("andon");
  const signMats: THREE.MeshBasicMaterial[] = [];
  const signOf = (text: string, c: Colour) => {
    const t = cached(`andon-${text}-${c.id}`, () => canvasTexture(128, 26, (g) => drawAndon(g, text, c), 6));
    const m = keep(basic({ map: t }));
    signMats.push(m);
    return m;
  };
  const andon = signOf(ANDON_TEXT[key("andon")] ?? "東海道 丸", andonC);

  // --- front bumper ---
  use(front, "bumper");
  {
    const m = metal("fbumper");
    switch (key("fbumper")) {
      case "funadeco":
        m.b.rbox(3.0, 0.8, 0.8, 0.3, m.m, [0, 0.82, -5.85]);
        m.b.rbox(3.1, 0.12, 0.86, 0.05, m.hi, [0, 1.26, -5.85]);
        m.b.rbox(2.6, 0.2, 0.7, 0.08, m.hi, [0, 0.38, -5.95]);
        for (const x of [-1.55, 1.55]) m.b.rbox(0.3, 0.7, 0.6, 0.12, m.m, [x, 0.86, -5.75], [0, x > 0 ? 0.4 : -0.4, 0]);
        row(-1.25, 1.25, 0.25, 0.82, -6.26, "z", 0.075);
        row(-1.0, 1.0, 0.25, 1.06, -6.22, "z", 0.06);
        break;
      case "sandan":
        m.b.rbox(3.0, 0.28, 0.9, 0.08, m.m, [0, 0.55, -5.85]);
        m.b.rbox(2.9, 0.3, 0.7, 0.08, m.hi, [0, 0.86, -5.75]);
        m.b.rbox(2.8, 0.25, 0.5, 0.08, m.m, [0, 1.15, -5.65]);
        row(-1.3, 1.3, 0.26, 0.55, -6.31, "z", 0.07);
        row(-1.2, 1.2, 0.3, 0.86, -6.11, "z", 0.07);
        row(-1.1, 1.1, 0.275, 1.15, -5.91, "z", 0.06);
        break;
      case "kaku":
        m.b.rbox(2.9, 0.75, 0.6, 0.05, m.m, [0, 0.85, -5.75]);
        m.b.rbox(2.95, 0.08, 0.64, 0.02, m.hi, [0, 1.24, -5.75]);
        row(-1.2, 1.2, 0.3, 0.7, -6.06, "z", 0.08);
        row(-1.2, 1.2, 0.3, 1.0, -6.06, "z", 0.08);
        break;
      case "duckbill":
        m.b.rbox(2.9, 0.5, 0.55, 0.12, m.m, [0, 0.95, -5.72]);
        m.b.rbox(2.95, 0.08, 0.6, 0.03, m.hi, [0, 1.22, -5.72]);
        // the "duck bill": a wide flat lip pushing forward in the middle
        m.b.rbox(1.9, 0.1, 1.1, 0.05, m.m, [0, 0.66, -6.2]);
        for (const x of [-1.2, 1.2]) m.b.rbox(0.9, 0.1, 0.8, 0.05, m.m, [x, 0.66, -6.0], [0, x > 0 ? -0.5 : 0.5, 0]);
        m.b.rbox(1.95, 0.05, 0.06, 0.02, m.accent, [0, 0.72, -6.74]);
        row(-0.85, 0.85, 0.17, 0.74, -6.72, "y", 0.06);
        row(-1.2, 1.2, 0.3, 0.95, -6.01, "z", 0.07);
        break;
      case "bullbar":
        m.b.rbox(2.8, 0.5, 0.5, 0.14, m.m, [0, 0.86, -5.7]);
        for (const y of [0.75, 1.45]) m.b.cyl(0.05, 0.05, 2.7, 8, m.hi, [0, y, -6.12], AX);
        for (const x of [-1.25, -0.45, 0.45, 1.25]) m.b.cyl(0.045, 0.045, 0.85, 8, m.hi, [x, 1.1, -6.12]);
        for (const x of [-1.25, 1.25]) m.b.cyl(0.04, 0.04, 0.45, 6, m.m, [x, 0.8, -5.92], AZ);
        for (const x of [-0.85, 0.85]) {
          m.b.cyl(0.13, 0.13, 0.12, 12, m.hi, [x, 1.56, -6.12], AZ);
          head.cyl(0.1, 0.1, 0.06, 12, 0xfff4cf, [x, 1.56, -6.2], AZ);
        }
        row(-1.0, 1.0, 0.25, 0.75, -6.19, "z", 0.06);
        break;
      case "spoiler":
        m.b.rbox(2.8, 0.45, 0.5, 0.14, m.m, [0, 0.92, -5.7]);
        m.b.rbox(3.0, 0.06, 0.9, 0.02, m.hi, [0, 0.62, -5.85]);
        row(-1.2, 1.2, 0.3, 0.92, -5.96, "z", 0.07);
        break;
      case "tall":
        plate.tile(Tile.Brushed).rbox(2.95, 1.05, 0.42, 0.06, m.m, [0, 0.98, -5.74]);
        m.b.rbox(3.0, 0.07, 0.48, 0.03, m.accent, [0, 1.5, -5.74]);
        m.b.rbox(3.0, 0.07, 0.48, 0.03, m.accent, [0, 0.46, -5.74]);
        row(-1.3, 1.3, 0.2, 0.66, -5.97, "z", 0.055);
        row(-1.3, 1.3, 0.2, 1.3, -5.97, "z", 0.055);
        break;
      case "mikado": {
        const p = bothSides([[0, 1.02], [0.8, 1.04], [1.35, 1.24], [1.72, 1.62], [1.62, 1.12], [1.4, 0.78], [0.9, 0.58], [0, 0.52]]);
        m.b.add(slab(p, 0.5, 0.05), m.m, [0, 0, -5.8]);
        m.b.add(slab(p.map(([x, y]): P2 => [x * 0.86, 0.66 + (y - 0.52) * 0.55]), 0.1, 0.03), m.hi, [0, 0, -6.1]);
        led(1.7, 0.03, 0.03, 0, 0.5, -6.0);
        for (const s of [-1, 1]) led(0.62, 0.03, 0.03, s * 1.13, 0.62, -6.0, [0, 0, s * 0.42]);
        row(-1.05, 1.05, 0.21, 0.9, -6.17, "z", 0.055);
        break;
      }
      case "stepped":
        for (let k = 0; k < 5; k++) {
          m.b.rbox(2.72 + k * 0.08, 0.14, 0.42 + k * 0.13, 0.035, k % 2 ? m.hi : m.m, [0, 1.34 - k * 0.2, -5.66 - k * 0.065]);
          led(2.55 + k * 0.08, 0.022, 0.02, 0, 1.25 - k * 0.2, -5.86 - k * 0.125);
        }
        break;
      case "aero": {
        (m.b === shiny ? gloss : m.b).rbox(2.72, 0.86, 0.6, 0.22, m.m, [0, 0.86, -5.62]);
        body.rbox(1.9, 0.26, 0.1, 0.05, 0x0f1012, [0, 0.68, -5.9]);
        for (const s of [-1, 1]) body.rbox(0.36, 0.2, 0.06, 0.05, 0x0f1012, [s * 1.12, 0.72, -5.91]);
        m.b.rbox(2.4, 0.03, 0.05, 0.012, CH, [0, 1.12, -5.92]);
        break;
      }
      default:
        m.b.rbox(2.8, 0.55, 0.5, 0.16, m.m, [0, 0.86, -5.7]);
        m.b.rbox(2.9, 0.12, 0.56, 0.05, m.hi, [0, 1.17, -5.7]);
        m.b.rbox(2.5, 0.14, 0.4, 0.05, m.hi, [0, 0.52, -5.78]);
        row(-1.2, 1.2, 0.3, 0.86, -5.97, "z", 0.08);
        if (key("fbumper") === "wings") {
          for (const x of [-1.6, 1.6]) {
            m.b.rbox(0.42, 0.14, 0.5, 0.05, m.hi, [x, 1.3, -5.7], [0, 0, x > 0 ? 0.45 : -0.45]);
            m.b.rbox(0.1, 0.62, 0.1, 0.03, m.m, [x * 0.92, 1.5, -5.7]);
            spot(x * 0.92, 1.88, -5.76, "z", 0.07);
            spot(x * 0.92, 1.6, -5.76, "z", 0.06);
          }
        }
    }
  }

  // --- grille and emblem ---
  use(front, "grille");
  {
    const m = metal("grille");
    const d = key("grille");
    const w = 1.42;
    const h = 0.56;
    const y0 = 1.835;
    const z = -5.6;
    // dark opening behind a bevelled frame
    body.rbox(w, h, 0.05, 0.02, 0x0a0a0c, [0, y0, -5.575]);
    const bar = (x: number, y: number, bw: number, bh: number, hi = true, dz = 0, rot?: V3) => m.b.rbox(bw, bh, 0.05, 0.014, hi ? m.hi : m.m, [x, y, z - 0.02 - dz], rot);
    for (const s of [-1, 1]) {
      bar(0, y0 + s * (h / 2), w + 0.12, 0.055, true, 0.015);
      bar(s * (w / 2 + 0.03), y0, 0.055, h + 0.06, true, 0.015);
    }
    const slats = (n: number, th = 0.035) => {
      for (let k = 1; k < n; k++) bar(0, y0 - h / 2 + (h * k) / n, w, th, k % 2 === 0, 0, [0.35, 0, 0]);
    };
    switch (d) {
      case "honeycomb": {
        const hex = new THREE.TorusGeometry(0.052, 0.008, 4, 6);
        for (let r = 0; r < 6; r++) for (let k = 0; k < 15; k++) m.b.add(hex, m.hi, [-0.66 + k * 0.092 + (r % 2) * 0.046, y0 - 0.21 + r * 0.082, z - 0.01], [0, 0, Math.PI / 6]);
        break;
      }
      case "vertical":
        for (let x = -0.62; x <= 0.63; x += 0.112) bar(x, y0, 0.045, h, true, 0.01);
        break;
      case "mesh":
        for (let k = -9; k <= 9; k++) for (const s of [-1, 1]) {
          const x = k * 0.1;
          if (Math.abs(x) < w / 2 - 0.18) bar(x, y0, 0.014, h * 1.3, s > 0, s * 0.004, [0, 0, s * 0.72]);
        }
        break;
      case "lamps":
        slats(6);
        row(-0.6, 0.6, 0.15, y0, z - 0.05, "z", 0.045);
        break;
      case "twin":
        slats(8, 0.024);
        bar(0, y0, w, 0.11, true, 0.02);
        break;
      case "bars3":
        for (const k of [-1, 0, 1]) bar(0, y0 + k * 0.17, w - 0.04, 0.1, true, 0.02);
        break;
      case "chrys":
        slats(9, 0.02);
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * Math.PI * 2;
          m.b.add(ball(0.12, 1, 0.3, 0.16), k % 2 ? m.accent : m.hi, [Math.cos(a) * 0.14, y0 + Math.sin(a) * 0.14, z - 0.055], [0, 0, a]);
        }
        m.b.add(ball(0.06, 1, 1, 0.5), m.accent, [0, y0, z - 0.08]);
        break;
      case "tusk":
        for (let k = -6; k <= 6; k++) {
          const l = h * (1.0 - Math.abs(k) * 0.02);
          m.b.cyl(0.036, 0.004, l + 0.16, 8, k % 2 ? m.m : m.hi, [k * 0.108, y0 - 0.06, z - 0.05]);
        }
        break;
      case "kanji":
      case "emblem": {
        slats(8, 0.024);
        if (d === "emblem") {
          for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            m.b.cyl(0.004, 0.032, 0.17, 6, m.accent, [Math.cos(a) * 0.27, y0 + Math.sin(a) * 0.27, z - 0.05], [0, 0, a - Math.PI / 2]);
          }
          m.b.add(ball(0.19, 1, 1, 0.28), GOLD, [0, y0, z - 0.05]);
        } else {
          m.b.rbox(0.98, 0.44, 0.04, 0.02, m.m, [0, y0, z - 0.03]);
          const t = cached("grille-kanji", () => canvasTexture(98, 44, (g) => {
            g.font = "900 36px 'Noto Sans JP', sans-serif";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.lineWidth = 3;
            g.strokeStyle = "#5a0a10";
            g.strokeText("一番", 49, 24);
            g.fillStyle = "#f0c23a";
            g.fillText("一番", 49, 24);
          }));
          U.panel(0.98, 0.44, keep(new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.4, metalness: 0.7, roughness: 0.25 })), 0, y0, z - 0.056, Math.PI);
        }
        break;
      }
      case "dots":
        m.b.rbox(w, h, 0.03, 0.01, m.m, [0, y0, z - 0.01]);
        for (let r = 0; r < 5; r++) for (let k = 0; k < 13; k++) body.cyl(0.03, 0.03, 0.012, 8, 0x09090b, [-0.62 + k * 0.103, y0 - 0.2 + r * 0.1, z - 0.028], AZ);
        break;
      default:
        slats(6);
    }
    // emblem in front of the grille
    const cr = metal("crest");
    const e = key("crest");
    const ez = z - 0.09;
    const ey = y0 + (nose ? 0.1 : 0.02);
    const petal = (n: number, r: number, l: number, wd: number, c: number) => {
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2 + Math.PI / 2;
        cr.b.add(ball(l, 1, wd, 0.22), c, [Math.cos(a) * r, ey + Math.sin(a) * r, ez], [0, 0, a]);
      }
    };
    if (e !== "none") {
      cr.b.add(new THREE.TorusGeometry(0.21, 0.018, 8, 36), cr.hi, [0, ey, ez + 0.01]);
      body.cyl(0.2, 0.2, 0.015, 20, e === "tsuru" || e === "tomoe" ? 0x9a0f18 : 0x15161a, [0, ey, ez + 0.02], AZ);
    }
    if (e === "sakura") petal(5, 0.1, 0.085, 0.62, cr.m);
    if (e === "kiku") petal(16, 0.115, 0.07, 0.28, cr.m);
    if (e === "sakura" || e === "kiku") cr.b.add(ball(0.035, 1, 1, 0.6), cr.accent, [0, ey, ez - 0.02]);
    if (e === "sun" || e === "star") {
      const n = e === "sun" ? 24 : 10;
      cr.b.add(slab(Array.from({ length: n }, (_, k): P2 => { const a = (k / n) * Math.PI * 2 + Math.PI / 2; const r = k % 2 ? (e === "sun" ? 0.12 : 0.075) : 0.18; return [Math.cos(a) * r, Math.sin(a) * r]; }), 0.05), cr.m, [0, ey, ez]);
    }
    if (e === "fuji") {
      cr.b.add(slab([[-0.17, -0.1], [-0.05, 0.1], [0.05, 0.1], [0.17, -0.1]], 0.04), hexNum("#2a4a9a"), [0, ey, ez]);
      cr.b.add(slab([[-0.075, 0.055], [-0.045, 0.11], [0.045, 0.11], [0.075, 0.055], [0.03, 0.03], [0, 0.06], [-0.03, 0.03]], 0.06), 0xffffff, [0, ey, ez]);
    }
    if (e === "tomoe") for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      cr.b.add(ball(0.06, 1, 1, 0.35), cr.m, [Math.cos(a) * 0.085, ey + Math.sin(a) * 0.085, ez]);
      cr.b.add(new THREE.TorusGeometry(0.11, 0.022, 6, 14, 1.5), cr.m, [0, ey, ez], [0, 0, a + 0.4]);
    }
    if (e === "tsuru") {
      cr.b.add(slab(bothSides([[0, 0.02], [0.08, 0.05], [0.16, 0.12], [0.17, 0.02], [0.13, -0.08], [0.05, -0.15], [0, -0.17]]), 0.04), 0xf6f4ee, [0, ey, ez]);
      cr.b.add(slab([[-0.02, 0], [0.02, 0], [0.03, 0.15], [-0.05, 0.13]], 0.05), cr.m, [0, ey, ez - 0.01]);
    }
    if (e === "oni") {
      cr.b.add(ball(0.13, 1, 1.05, 0.5), cr.m, [0, ey, ez]);
      for (const s of [-1, 1]) {
        cr.b.cyl(0.004, 0.035, 0.18, 8, cr.accent, [s * 0.1, ey + 0.17, ez - 0.02], [0, 0, s * -0.4]);
        body.add(ball(0.028, 1.3, 0.8, 0.6), 0x120404, [s * 0.05, ey + 0.025, ez - 0.062], [0, 0, s * 0.35]);
        cr.b.cyl(0.013, 0.002, 0.06, 6, 0xffffff, [s * 0.045, ey - 0.085, ez - 0.055]);
      }
      body.box(0.12, 0.02, 0.02, 0x120404, [0, ey - 0.06, ez - 0.055]);
    }
  }

  // --- headlights ---
  use(front, "head");
  {
    const lens = hexNum(col("headlights").hex);
    const d = key("headlights");
    const y0 = 1.86;
    const z = -5.58;
    for (const s of [-1, 1]) {
      const x0 = s * 0.944;
      /** a round projector: chrome ring, dark bowl, lit lens */
      const eye = (x: number, y: number, r: number, ring = true) => {
        if (ring) shiny.add(new THREE.TorusGeometry(r, r * 0.14, 8, 28), CH, [x0 + s * x, y0 + y, z - 0.045]);
        shiny.cyl(r, r * 0.6, 0.06, 16, 0x9aa0a6, [x0 + s * x, y0 + y, z - 0.015], AZ);
        head.add(ball(r * 0.88, 1, 1, 0.3), lens, [x0 + s * x, y0 + y, z - 0.03]);
      };
      const pane = (x: number, y: number, w: number, h: number, rot = 0) => {
        shiny.rbox(w + 0.03, h + 0.03, 0.05, 0.02, CH, [x0 + s * x, y0 + y, z - 0.02], [0, 0, s * rot]);
        body.rbox(w, h, 0.05, 0.02, 0x22252a, [x0 + s * x, y0 + y, z - 0.026], [0, 0, s * rot]);
        head.rbox(w * 0.78, h * 0.72, 0.05, 0.03, lens, [x0 + s * x, y0 + y, z - 0.033], [0, 0, s * rot]);
      };
      const bezel = (w: number, h: number, dark = true) => (dark ? body : shiny).rbox(w, h, 0.07, 0.05, dark ? 0x141518 : C, [x0, y0, z + 0.015]);
      switch (d) {
        case "round4":
          bezel(0.4, 0.24, false);
          eye(-0.1, 0, 0.085);
          eye(0.1, 0, 0.085);
          break;
        case "rect":
          bezel(0.42, 0.26);
          pane(0, 0, 0.36, 0.19);
          break;
        case "tiger":
          bezel(0.42, 0.26);
          pane(0, 0.01, 0.36, 0.12, 0.32);
          break;
        case "biground":
          bezel(0.4, 0.4, false);
          eye(0, 0, 0.16);
          break;
        case "six":
          bezel(0.42, 0.32, false);
          for (const y of [-0.07, 0.07]) for (const x of [-0.13, 0, 0.13]) eye(x, y, 0.055);
          break;
        case "oval":
          bezel(0.42, 0.24, false);
          head.add(ball(0.17, 1, 0.52, 0.3), lens, [x0, y0, z - 0.03]);
          break;
        case "led":
          bezel(0.42, 0.26);
          for (const x of [-0.13, -0.04, 0.05, 0.14]) head.rbox(0.07, 0.06, 0.04, 0.012, lens, [x0 + s * x, y0 + 0.03, z - 0.03]);
          head.rbox(0.38, 0.02, 0.04, 0.008, 0xffffff, [x0, y0 - 0.08, z - 0.03]);
          break;
        case "quadled":
          bezel(0.42, 0.32);
          for (const y of [-0.075, 0.075]) for (const x of [-0.1, 0.1]) {
            eye(x, y, 0.05, false);
            head.add(new THREE.TorusGeometry(0.064, 0.008, 6, 24), 0xffffff, [x0 + s * x, y0 + y, z - 0.03]);
          }
          break;
        case "stack":
          bezel(0.26, 0.46, false);
          eye(0, 0.11, 0.09);
          eye(0, -0.11, 0.09);
          break;
        default:
          bezel(0.42, 0.24);
          pane(-0.1, 0, 0.16, 0.16);
          pane(0.1, 0, 0.16, 0.16);
          if (d === "guard") for (const y of [-0.06, 0, 0.06]) shiny.cyl(0.009, 0.009, 0.42, 8, CH, [x0, y0 + y, z - 0.08], AX);
      }
      // amber indicator beside it
      strip.rbox(0.07, 0.17, 0.05, 0.02, 0xff7a08, [x0 + s * 0.24, y0, z + 0.03], [0, s * -0.5, 0]);
    }
  }

  // --- fog lamps and corner poles ---
  use(front, "bumper");
  {
    const lens = hexNum(col("fog").hex);
    const d = key("fog");
    const y = 0.42;
    const z = -6.28;
    const lamp = (x: number, r: number, cross = false) => {
      shiny.cyl(r * 1.12, r * 0.7, 0.12, 16, CH, [x, y, z + 0.05], AZ);
      shiny.cyl(0.02, 0.02, 0.2, 8, C, [x, y + r, z + 0.08]);
      head.add(ball(r, 1, 1, 0.3), lens, [x, y, z - 0.005]);
      if (cross) for (const a of [-1, 1]) body.box(r * 2, 0.02, 0.012, 0x0c0c0e, [x, y, z - r * 0.3 - 0.01], [0, 0, a * 0.78]);
    };
    // brackets carrying the lamps from the chassis
    if (d !== "none") for (const x of [-0.6, 0.6]) body.box(0.06, 0.05, 0.95, 0x17181b, [x, y - 0.03, z + 0.56]);
    if (d === "pair") for (const x of [-0.72, 0.72]) lamp(x, 0.11);
    if (d === "four") for (const x of [-0.8, -0.5, 0.5, 0.8]) lamp(x, 0.1);
    if (d === "six") for (const x of [-0.95, -0.57, -0.19, 0.19, 0.57, 0.95]) lamp(x, 0.11);
    if (d === "marchal") for (const x of [-0.7, 0.7]) lamp(x, 0.15, true);
    if (d === "square") for (const x of [-0.72, 0.72]) {
      shiny.rbox(0.32, 0.17, 0.1, 0.03, CH, [x, y, z + 0.05]);
      head.rbox(0.27, 0.12, 0.04, 0.02, lens, [x, y, z]);
    }
    if (d === "bar") {
      body.rbox(1.5, 0.1, 0.08, 0.02, 0x101114, [0, y, z + 0.05]);
      for (let x = -0.7; x <= 0.71; x += 0.07) head.rbox(0.05, 0.06, 0.03, 0.01, lens, [x, y, z]);
    }
    const p = metal("poles");
    const k = key("poles");
    const pole = (x: number, h: number, zz = -5.75, y0 = 1.25) => {
      p.b.cyl(0.012, 0.018, h, 8, p.m, [x, y0 + h / 2, zz]);
      return y0 + h;
    };
    if (k === "corner" || k === "pair") for (const x of k === "pair" ? [-1.3, 1.3] : [-1.3]) {
      const t = pole(x, 1.05);
      strip.add(ball(0.045, 1, 1.4, 1), 0x20e070, [x, t + 0.04, -5.75]);
    }
    if (k === "flags") for (const x of [-1.32, 1.32]) {
      const t = pole(x, 1.5);
      for (const [q, c] of [[0, 0xc8202a], [1, 0xf4f3ee], [2, 0x1f4fa8]] as const) gloss.box(0.02, 0.2, 0.36, c, [x, t - 0.12 - q * 0.22, -5.55]);
    }
    if (k === "feather") for (const x of [-1.32, 1.32]) {
      const t = pole(x, 1.35);
      p.b.add(ball(0.06), p.accent, [x, t, -5.75]);
      for (let a = 0; a < 12; a++) gloss.box(0.02, 0.42, 0.02, a % 2 ? GOLD : 0xc8202a, [x + Math.cos((a / 12) * 6.283) * 0.07, t - 0.24, -5.75 + Math.sin((a / 12) * 6.283) * 0.07], [Math.sin((a / 12) * 6.283) * -0.2, 0, Math.cos((a / 12) * 6.283) * 0.2]);
    }
    if (k === "antenna") {
      use(front, "roof");
      for (const x of [-1.05, 1.05]) {
        p.b.cyl(0.006, 0.014, 2.3, 8, p.m, [x, 4.8, -3.75], [-0.18, 0, x > 0 ? -0.08 : 0.08]);
        p.b.cyl(0.035, 0.035, 0.2, 10, p.accent, [x, 3.95, -3.6]);
      }
    }
  }

  // --- sun visor ---
  use(front, "visor");
  {
    const m = metal("visor");
    switch (key("visor")) {
      case "long":
        m.b.rbox(2.9, 0.16, 1.3, 0.06, m.m, [0, 3.74, -5.6], [0.25, 0, 0]);
        row(-1.25, 1.25, 0.25, 3.92, -6.24, "z", 0.07);
        break;
      case "double":
        // two tiers stepping forward and down, clear of the roof andon
        m.b.rbox(2.7, 0.18, 0.8, 0.07, m.m, [0, 3.72, -5.4], [0.32, 0, 0]);
        m.b.rbox(2.85, 0.12, 0.7, 0.05, m.hi, [0, 3.56, -5.82], [0.32, 0, 0]);
        row(-1.15, 1.15, 0.23, 3.83, -5.78, "z", 0.07);
        row(-1.25, 1.25, 0.25, 3.67, -6.17, "z", 0.065);
        break;
      case "fringe": {
        m.b.rbox(2.7, 0.18, 0.8, 0.07, m.m, [0, 3.72, -5.4], [0.32, 0, 0]);
        let k = 0;
        for (let x = -1.25; x <= 1.26; x += 0.1) body.box(0.06, 0.26, 0.02, k++ % 2 ? 0xd42a1a : GOLD, [x, 3.7, -5.8]);
        row(-1.15, 1.15, 0.23, 3.86, -5.8, "z", 0.06);
        break;
      }
      case "hood":
        m.b.rbox(2.75, 0.14, 1.15, 0.06, m.m, [0, 3.76, -5.48], [0.18, 0, 0]);
        for (const x of [-1.37, 1.37]) m.b.rbox(0.08, 0.5, 1.05, 0.03, m.hi, [x, 3.55, -5.45], [0.18, 0, 0]);
        m.b.rbox(2.8, 0.06, 0.08, 0.02, m.accent, [0, 3.86, -6.05]);
        row(-1.2, 1.2, 0.24, 3.76, -6.09, "z", 0.06);
        break;
      case "wing":
        m.b.rbox(3.3, 0.14, 1.0, 0.06, m.m, [0, 3.74, -5.45], [0.3, 0, 0]);
        for (const x of [-1.65, 1.65]) m.b.rbox(0.08, 0.42, 0.9, 0.03, m.hi, [x, 3.62, -5.45], [0.3, 0, 0]);
        row(-1.44, 1.44, 0.24, 3.9, -5.93, "z", 0.07);
        break;
      case "none":
        break;
      case "comb":
        m.b.rbox(2.72, 0.12, 0.85, 0.05, m.m, [0, 3.78, -5.42], [0.28, 0, 0]);
        for (let x = -1.32; x <= 1.33; x += 0.12) m.b.rbox(0.025, 0.3, 0.5, 0.01, m.hi, [x, 3.72, -5.62], [0.28, 0, 0]);
        row(-1.2, 1.2, 0.24, 3.92, -5.84, "z", 0.055);
        break;
      case "lantern":
        m.b.rbox(2.72, 0.14, 0.85, 0.06, m.m, [0, 3.76, -5.42], [0.3, 0, 0]);
        for (let x = -1.2; x <= 1.21; x += 0.3) {
          strip.add(ball(0.085, 1, 1.2, 1), 0xd82a16, [x, 3.52, -5.86]);
          body.cyl(0.045, 0.045, 0.03, 10, 0x111111, [x, 3.63, -5.86]);
        }
        break;
      case "aero":
        gloss.rbox(2.6, 0.1, 0.62, 0.05, 0x121316, [0, 3.62, -5.55], [0.42, 0, 0]);
        shiny.rbox(2.56, 0.02, 0.03, 0.01, m.m, [0, 3.53, -5.84]);
        break;
      default:
        m.b.rbox(2.7, 0.18, 0.8, 0.07, m.m, [0, 3.72, -5.4], [0.32, 0, 0]);
        row(-1.15, 1.15, 0.23, 3.83, -5.78, "z", 0.07);
        if (key("visor") === "lamps") row(-1.1, 1.1, 0.22, 3.62, -5.76, "z", 0.06);
    }
  }

  // --- cab roof ---
  use(front, "roof");
  {
    const m = metal("roof");
    const design = key("roof");
    m.b.rbox(2.36, 0.5, 0.9, 0.1, m.m, [0, 3.98, -4.75]);
    m.b.rbox(2.5, 0.08, 1.0, 0.03, m.hi, [0, 4.25, -4.75]);
    front.panel(2.2, 0.42, andon, 0, 3.98, -5.212, Math.PI);
    row(-1.1, 1.1, 0.22, 4.31, -5.22, "z", 0.06);
    if (design === "crown") {
      m.b.rbox(2.6, 1.0, 0.36, 0.1, m.m, [0, 4.72, -5.02]);
      m.b.rbox(2.8, 0.12, 0.42, 0.05, m.hi, [0, 5.24, -5.02]);
      for (const x of [-1.42, 1.42]) m.b.rbox(0.1, 1.2, 0.34, 0.04, m.hi, [x, 4.66, -5.02], [0, 0, x > 0 ? -0.4 : 0.4]);
      m.b.rbox(0.16, 0.9, 0.3, 0.05, m.accent, [0, 4.72, -5.2]);
      row(-1.15, 1.15, 0.23, 4.95, -5.22, "z", 0.08);
      row(-1.15, 1.15, 0.23, 4.5, -5.22, "z", 0.07);
    } else if (design === "horns") {
      m.b.rbox(1.6, 0.12, 0.5, 0.04, m.m, [0, 4.33, -4.7]);
      for (const [x, len] of [
        [-0.5, 0.9],
        [0, 1.15],
        [0.5, 0.75],
      ]) {
        m.b.cyl(0.17, 0.04, len, 12, m.hi, [x, 4.5, -4.6 - len / 2], [-Math.PI / 2, 0, 0]);
        m.b.cyl(0.18, 0.18, 0.03, 12, m.accent, [x, 4.5, -4.6 - len], [Math.PI / 2, 0, 0]);
      }
    } else if (design === "double") {
      m.b.rbox(2.3, 0.5, 0.55, 0.08, m.m, [0, 4.56, -4.9]);
      m.b.rbox(2.42, 0.07, 0.6, 0.03, m.hi, [0, 4.84, -4.9]);
      front.panel(2.1, 0.4, andon, 0, 4.56, -5.187, Math.PI);
      row(-1.05, 1.05, 0.21, 4.88, -5.2, "z", 0.06);
    } else if (design === "star") {
      m.b.rbox(0.12, 0.5, 0.12, 0.03, m.m, [0, 4.55, -4.9]);
      const pts: [number, number][] = [];
      for (let k = 0; k < 10; k++) {
        const a = Math.PI / 2 + (k / 10) * Math.PI * 2;
        const r = k % 2 ? 0.26 : 0.62;
        pts.push([Math.cos(a) * r, 5.25 + Math.sin(a) * r]);
      }
      for (let k = 0; k < 10; k++) {
        const [x0, y0] = pts[k];
        const [x1, y1] = pts[(k + 1) % 10];
        const len = Math.hypot(x1 - x0, y1 - y0);
        m.b.box(len + 0.06, 0.1, 0.14, k % 2 ? m.hi : m.m, [(x0 + x1) / 2, (y0 + y1) / 2, -4.95], [0, 0, Math.atan2(y1 - y0, x1 - x0)]);
        spot(x0, y0, -5.03, "z", 0.065);
        spot((x0 + x1) / 2, (y0 + y1) / 2, -5.03, "z", 0.05);
      }
      m.b.cyl(0.18, 0.18, 0.1, 5, m.accent, [0, 5.25, -4.95], AZ);
    } else if (design === "deflector") {
      m.b.rbox(2.35, 0.08, 1.4, 0.03, m.m, [0, 4.62, -4.45], [-0.5, 0, 0]);
      for (const x of [-1.17, 1.17]) m.b.rbox(0.06, 0.5, 1.2, 0.02, m.hi, [x, 4.5, -4.4], [-0.5, 0, 0]);
      m.b.rbox(2.4, 0.06, 0.08, 0.02, m.accent, [0, 4.95, -3.85]);
      row(-1.1, 1.1, 0.22, 4.97, -3.92, "z", 0.06);
    } else if (design === "triple") {
      for (const [w, y, z] of [
        [2.7, 4.55, -5.1],
        [2.35, 4.95, -4.95],
        [2.0, 5.35, -4.8],
      ]) {
        m.b.rbox(w, 0.34, 0.28, 0.08, m.m, [0, y, z]);
        m.b.rbox(w + 0.12, 0.07, 0.32, 0.03, m.hi, [0, y + 0.19, z]);
        row(-w / 2 + 0.15, w / 2 - 0.15, 0.22, y, z - 0.15, "z", 0.065);
      }
      for (const x of [-1.38, 1.38]) m.b.rbox(0.08, 1.3, 0.26, 0.03, m.hi, [x * 0.92, 4.95, -4.95], [0, 0, x > 0 ? -0.5 : 0.5]);
    } else if (design === "lightbar") {
      m.b.rbox(2.4, 0.32, 0.3, 0.08, m.m, [0, 4.46, -4.85]);
      for (const x of [-0.9, -0.3, 0.3, 0.9]) {
        m.b.cyl(0.16, 0.16, 0.1, 14, m.hi, [x, 4.46, -5.02], AZ);
        head.cyl(0.12, 0.12, 0.1, 14, 0xfff4cf, [x, 4.46, -5.06], AZ);
      }
    } else if (design === "shachi") {
      m.b.rbox(2.5, 0.16, 0.5, 0.05, m.m, [0, 4.33, -4.8]);
      for (const s of [-1, 1]) {
        // tiger-fish: head down on the ridge, body arching up to a fanned tail
        const path = new THREE.CatmullRomCurve3([[0.72, 4.5], [0.98, 4.62], [1.06, 4.92], [0.9, 5.22], [0.86, 5.5]].map(([x, y]) => new THREE.Vector3(s * x, y, -4.85)));
        for (let k = 0; k <= 16; k++) {
          const t = k / 16;
          const p = path.getPoint(t);
          m.b.add(ball(0.17 * (1 - t * 0.72), 1, 1, 0.8), k % 2 ? m.hi : GOLD, [p.x, p.y, p.z]);
        }
        for (const a of [-0.7, -0.25, 0.2, 0.65]) m.b.add(slab([[0, 0], [0.08, 0.16], [0.03, 0.42], [-0.06, 0.16]], 0.04, 0.01), GOLD, [s * 0.86, 5.46, -4.85], [0, 0, a]);
        for (let k = 0; k < 5; k++) m.b.cyl(0.003, 0.035, 0.2, 6, m.hi, [s * (1.16 + Math.sin(k * 0.8) * 0.04), 4.62 + k * 0.17, -4.85], [0, 0, s * -1.1]);
        body.add(ball(0.03), 0x101010, [s * 0.66, 4.58, -4.97]);
      }
      row(-1.1, 1.1, 0.22, 4.33, -5.07, "z", 0.05);
    } else if (design === "wingcrown") {
      for (const s of [-1, 1]) for (const g of wing(8, 1.25, 0.12, 1.35)) {
        if (s < 0) g.rotateY(Math.PI).translate(0, 0, 0);
        m.b.add(g, s < 0 ? m.m : m.m, [s * 0.35, 4.35, -4.9]);
      }
      m.b.add(ball(0.24, 1, 1, 0.5), m.accent, [0, 4.55, -4.98]);
      for (const s of [-1, 1]) for (let k = 0; k < 6; k++) spot(s * (0.7 + Math.cos(0.12 + k * 0.24) * 0.62), 4.4 + Math.sin(0.12 + k * 0.24) * 0.9, -4.98, "z", 0.05);
    } else if (design === "beacons") {
      for (const x of [-0.95, 0.95]) {
        m.b.cyl(0.13, 0.15, 0.08, 14, m.hi, [x, 4.33, -4.75]);
        strip.cyl(0.1, 0.11, 0.2, 14, 0xff8a10, [x, 4.47, -4.75]);
        strip.add(ball(0.1, 1, 0.5, 1), 0xff8a10, [x, 4.57, -4.75]);
      }
    } else if (design === "fan") {
      const n = 11;
      for (let k = 0; k < n; k++) {
        const a = Math.PI * (0.1 + (0.8 * k) / (n - 1));
        m.b.add(slab([[-0.03, 0.1], [-0.15, 1.08], [0, 1.16], [0.15, 1.08], [0.03, 0.1]], 0.05, 0.012), k % 2 ? m.accent : m.m, [0, 4.25, -4.92 - (k % 2) * 0.03], [0, 0, a - Math.PI / 2]);
        spot(Math.cos(a) * 1.13, 4.25 + Math.sin(a) * 1.13, -5.0, "z", 0.055);
      }
      m.b.add(ball(0.13, 1, 1, 0.6), m.hi, [0, 4.34, -5.0]);
    }
  }

  // --- mirrors ---
  use(front, "mirror");
  {
    const m = metal("mirrors");
    const design = key("mirrors");
    for (const x of [-1.38, 1.38]) {
      if (design === "bus") {
        m.b.cyl(0.03, 0.03, 1.2, 6, m.m, [x * 1.02, 2.3, -5.9], [1.05, 0, 0]);
        m.b.cyl(0.03, 0.03, 0.5, 6, m.m, [x, 1.75, -5.55], [0.3, 0, 0]);
        body.cyl(0.22, 0.22, 0.06, 14, 0x1b1c1f, [x * 1.05, 2.6, -6.38], AZ);
        m.b.cyl(0.24, 0.24, 0.04, 14, m.hi, [x * 1.05, 2.6, -6.34], AZ);
        continue;
      }
      if (design === "modern") {
        m.b.rbox(0.24, 0.62, 0.16, 0.07, m.m, [x * 1.06, 2.75, -5.62]);
        for (const y of [2.5, 3.0]) body.cyl(0.02, 0.02, 0.26, 8, 0x111214, [x * 0.97, y, -5.52], AX);
        front.panel(0.18, 0.5, mirrorMat, x * 1.06, 2.75, -5.535);
        strip.rbox(0.03, 0.03, 0.12, 0.01, 0xff7a08, [x * 1.15, 2.6, -5.66]);
        continue;
      }
      m.b.cyl(0.018, 0.018, 1.0, 8, m.m, [x, 2.0, -5.6], [0.62, 0, 0]);
      if (design === "round") {
        m.b.add(ball(0.17, 1, 1, 0.5), m.hi, [x, 2.5, -5.92]);
        front.panel(0.24, 0.24, mirrorMat, x, 2.5, -5.83);
        continue;
      }
      front.panel(design === "big" ? 0.24 : 0.15, design === "big" ? 0.56 : 0.3, mirrorMat, x, design === "big" ? 2.55 : design === "double" ? 2.5 : 2.45, design === "big" ? -5.862 : design === "double" ? -5.867 : -5.847);
      if (design === "big") {
        body.rbox(0.26, 0.6, 0.08, 0.03, 0x1b1c1f, [x, 2.55, -5.94]);
        m.b.rbox(0.32, 0.66, 0.05, 0.03, m.hi, [x, 2.55, -5.89]);
        m.b.rbox(0.36, 0.06, 0.1, 0.02, m.accent, [x, 2.9, -5.92]);
      } else if (design === "double") {
        m.b.cyl(0.025, 0.025, 0.9, 6, m.m, [x, 2.15, -5.55], [0.3, 0, 0]);
        body.rbox(0.24, 0.46, 0.08, 0.03, 0x1b1c1f, [x, 2.5, -5.94]);
        m.b.rbox(0.26, 0.48, 0.04, 0.02, m.hi, [x, 2.5, -5.89]);
      } else {
        body.rbox(0.18, 0.34, 0.08, 0.03, 0x1b1c1f, [x, 2.45, -5.92]);
        m.b.rbox(0.2, 0.36, 0.04, 0.02, m.hi, [x, 2.45, -5.87]);
      }
      if (design === "crown") {
        m.b.cyl(0.11, 0.13, 0.08, 10, m.accent, [x, 2.68, -5.92]);
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          m.b.box(0.035, 0.12, 0.035, m.accent, [x + Math.cos(a) * 0.1, 2.77, -5.92 + Math.sin(a) * 0.1]);
        }
        spot(x, 2.82, -5.92, "y", 0.05);
        spot(x, 2.68, -6.06, "z", 0.04);
      }
      if (design === "lamps") {
        for (let t = -0.4; t <= 0.41; t += 0.2) spot(x + Math.sign(x) * 0.05, 2.0 + 0.814 * t, -5.6 - 0.581 * t, "x", 0.05);
      }
    }
  }

  // --- exhaust stacks ---
  use(front, "stack");
  {
    const m = metal("stacks");
    const design = key("stacks");
    for (const x of [-1.07, 1.07]) {
      switch (design) {
        case "none":
          break;
        case "tall":
          m.b.cyl(0.12, 0.12, 4.6, 10, m.m, [x, 3.45, -3.12]);
          m.b.cyl(0.15, 0.12, 0.3, 10, m.accent, [x, 5.85, -3.12]);
          break;
        case "bent":
          m.b.cyl(0.12, 0.12, 3.5, 10, m.m, [x, 2.9, -3.12]);
          m.b.cyl(0.12, 0.12, 0.8, 10, m.m, [x, 4.9, -2.81], [0.9, 0, 0]);
          m.b.cyl(0.15, 0.12, 0.26, 10, m.accent, [x, 5.15, -2.5], [0.9, 0, 0]);
          break;
        case "rings":
          m.b.cyl(0.13, 0.13, 4.0, 10, m.m, [x, 3.15, -3.12]);
          m.b.cyl(0.17, 0.13, 0.32, 10, m.accent, [x, 5.3, -3.12]);
          for (const y of [3.2, 3.8, 4.4]) m.b.cyl(0.18, 0.18, 0.1, 12, m.accent, [x, y, -3.12]);
          break;
        case "six":
          for (const [dx, h] of [
            [0, 4.2],
            [-0.26, 3.8],
            [-0.52, 3.4],
          ]) {
            const xx = x + Math.sign(x) * dx;
            m.b.cyl(0.1, 0.1, h, 10, m.m, [xx, 1.15 + h / 2, -3.08]);
            m.b.cyl(0.13, 0.1, 0.26, 10, m.accent, [xx, 1.15 + h, -3.08]);
          }
          break;
        case "fat":
          m.b.cyl(0.2, 0.2, 3.6, 12, m.m, [x, 2.95, -3.12]);
          m.b.cyl(0.28, 0.2, 0.36, 12, m.accent, [x, 4.92, -3.12]);
          break;
          case "chop":
          m.b.cyl(0.13, 0.13, 3.7, 14, m.m, [x, 3.0, -3.12]);
          m.b.add(new THREE.CylinderGeometry(0.135, 0.135, 0.4, 20, 1, true), m.accent, [x, 4.98, -3.12]);
          body.add(new THREE.CircleGeometry(0.14, 20).scale(1, 1.4, 1), 0x0a0a0a, [x, 5.12, -3.1], [-0.75, 0, 0]);
          m.b.add(new THREE.TorusGeometry(0.14, 0.014, 6, 24).scale(1, 1.35, 1), m.hi, [x, 5.12, -3.1], [-0.75, 0, 0]);
          break;
        case "cobra":
          m.b.cyl(0.12, 0.12, 3.6, 14, m.m, [x, 2.95, -3.12]);
          for (let k = 0; k < 5; k++) m.b.add(ball(0.12 + k * 0.022, 1, 0.8, 1), k === 4 ? m.accent : m.m, [x + Math.sign(x) * k * 0.055, 4.75 + k * 0.07 - k * k * 0.006, -3.12]);
          m.b.cyl(x > 0 ? 0.12 : 0.24, x > 0 ? 0.24 : 0.12, 0.2, 18, m.accent, [x + Math.sign(x) * 0.3, 4.98, -3.12], [0, 0, Math.PI / 2 + (x > 0 ? 0 : 0)]);
          break;
        case "grate":
          m.b.cyl(0.12, 0.12, 4.0, 14, m.m, [x, 3.15, -3.12]);
          m.b.cyl(0.15, 0.12, 0.3, 14, m.accent, [x, 5.25, -3.12]);
          plate.tile(Tile.Diamond).cyl(0.17, 0.17, 1.7, 14, m.m, [x, 3.7, -3.12]);
          for (const y of [2.85, 4.55]) m.b.cyl(0.18, 0.18, 0.05, 14, m.accent, [x, y, -3.12]);
          break;
      default:
          m.b.cyl(0.12, 0.12, 3.7, 10, m.m, [x, 3.0, -3.12]);
          m.b.cyl(0.15, 0.12, 0.3, 10, m.accent, [x, 4.95, -3.12]);
          if (design === "quad") {
            m.b.cyl(0.12, 0.12, 4.3, 10, m.m, [x, 3.3, -2.8]);
            m.b.cyl(0.15, 0.12, 0.3, 10, m.accent, [x, 5.55, -2.8]);
            m.b.box(0.1, 0.08, 0.36, m.hi, [x, 4.2, -2.96]);
          }
      }
    }
  }

  // --- fuel tanks ---
  use(front, "tank");
  {
    const m = metal("tank");
    for (const x of [-0.98, 0.98]) {
      switch (key("tank")) {
        case "square":
          m.b.rbox(0.52, 0.62, 1.15, 0.12, m.m, [x, 0.92, -1.7]);
          break;
        case "box":
          plate.tile(Tile.Diamond).rbox(0.52, 0.62, 1.15, 0.02, m.m, [x, 0.92, -1.7]);
          for (const z of [-2.0, -1.4]) m.b.rbox(0.03, 0.14, 0.09, 0.01, m.accent, [x + Math.sign(x) * 0.27, 1.05, z]);
          break;
        case "barrel": {
          gloss.cyl(0.33, 0.33, 1.1, 18, 0xe8dcc0, [x, 0.92, -1.7], AZ);
          for (const z of [-2.1, -1.95, -1.45, -1.3]) gloss.add(new THREE.TorusGeometry(0.335, 0.022, 6, 28), 0xb08a40, [x, 0.92, z]);
          const t = cached("sake", () => canvasTexture(60, 40, (g) => {
            g.fillStyle = "#efe6cf";
            g.fillRect(0, 0, 60, 40);
            g.fillStyle = "#b81a22";
            g.font = "900 26px 'Noto Sans JP', sans-serif";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText("寿", 30, 21);
          }));
          U.panel(0.44, 0.34, keep(matte({ map: t })), x + Math.sign(x) * 0.345, 0.94, -1.7, Math.sign(x) * (Math.PI / 2));
          break;
        }
        default:
          m.b.cyl(0.32, 0.32, 1.1, 20, m.m, [x, 0.92, -1.7], AZ);
          for (const s of [-1, 1]) m.b.add(ball(0.32, 1, 1, 0.2), m.hi, [x, 0.92, -1.7 + s * 0.55]);
          for (const z of [-2.05, -1.35]) (key("tank") === "bands" ? m.b : body).add(new THREE.TorusGeometry(0.325, 0.02, 6, 28), key("tank") === "bands" ? m.accent : 0x26282c, [x, 0.92, z]);
      }
    }
  }

  // --- side skirts ---
  use(back, "guard");
  {
    const m = metal("guard");
    for (const x of [-1.25, 1.25]) {
      switch (key("guard")) {
        case "funadeco":
          m.b.rbox(0.32, 0.75, 4.7, 0.16, m.m, [x * 1.04, 0.98, -0.55]);
          m.b.rbox(0.36, 0.1, 4.74, 0.04, m.accent, [x * 1.04, 1.38, -0.55]);
          break;
        case "bars":
          m.b.rbox(0.1, 0.08, 4.6, 0.03, m.m, [x, 1.32, -0.55]);
          m.b.rbox(0.1, 0.08, 4.6, 0.03, m.m, [x, 0.78, -0.55]);
          for (let z = -2.75; z <= 1.66; z += 0.35) m.b.box(0.06, 0.54, 0.06, m.hi, [x, 1.05, z]);
          break;
        case "double":
          m.b.rbox(0.12, 0.14, 4.6, 0.05, m.m, [x, 1.25, -0.55]);
          m.b.rbox(0.12, 0.14, 4.6, 0.05, m.m, [x, 0.9, -0.55]);
          break;
        case "plain":
          m.b.box(0.08, 0.6, 4.6, m.m, [x, 0.98, -0.55]);
          break;
        case "fins":
          m.b.rbox(0.1, 0.1, 4.6, 0.03, m.m, [x, 1.36, -0.55]);
          m.b.rbox(0.1, 0.1, 4.6, 0.03, m.m, [x, 0.74, -0.55]);
          for (let z = -2.6; z <= 1.6; z += 0.42) m.b.box(0.07, 0.6, 0.2, m.hi, [x, 1.05, z], [0.5, 0, 0]);
          break;
        case "lamps":
          m.b.rbox(0.14, 0.2, 4.6, 0.05, m.m, [x, 1.28, -0.55]);
          m.b.rbox(0.14, 0.2, 4.6, 0.05, m.m, [x, 0.86, -0.55]);
          break;
          case "mirror":
          m.b.rbox(0.05, 0.86, 4.6, 0.02, m.m, [x, 0.9, -0.55]);
          m.b.rbox(0.09, 0.05, 4.62, 0.02, m.accent, [x, 1.33, -0.55]);
          m.b.rbox(0.09, 0.05, 4.62, 0.02, m.accent, [x, 0.47, -0.55]);
          break;
        case "wave": {
          const p: P2[] = [[-2.3, 1.36]];
          p.push([2.3, 1.36]);
          for (let q = 46; q >= -46; q -= 2) p.push([q / 20, 0.66 + Math.sin(q * 0.41) * 0.13]);
          m.b.add(slab(p, 0.1, 0.02), m.m, [x, 0, -0.55], [0, Math.PI / 2, 0]);
          m.b.rbox(0.14, 0.06, 4.62, 0.02, m.accent, [x, 1.36, -0.55]);
          break;
        }
        case "led":
          m.b.rbox(0.1, 0.6, 4.6, 0.04, m.m, [x, 0.98, -0.55]);
          led(0.03, 0.04, 4.5, x + Math.sign(x) * 0.055, 1.12, -0.55);
          led(0.03, 0.04, 4.5, x + Math.sign(x) * 0.055, 0.8, -0.55);
          break;
        case "aero":
          gloss.rbox(0.1, 1.0, 4.62, 0.05, m.m, [x * 0.99, 0.82, -0.55]);
          shiny.rbox(0.03, 0.03, 4.5, 0.01, CH, [x * 1.03, 1.18, -0.55]);
          break;
      default:
          m.b.rbox(0.14, 0.42, 4.6, 0.07, m.m, [x, 1.06, -0.55]);
          m.b.rbox(0.16, 0.08, 4.62, 0.03, m.accent, [x, 1.3, -0.55]);
      }
    }
    // lamps along the guards (both sides)
    const g = key("guard");
    const gx = g === "funadeco" ? 1.47 : 1.33;
    const gy = g === "bars" || g === "fins" ? 1.36 : g === "double" ? 1.25 : g === "funadeco" ? 1.0 : g === "lamps" ? 1.28 : 1.06;
    if (g !== "led" && g !== "aero") for (let z = -2.6; z <= 1.6; z += semi ? 0.27 : 0.38) {
      spot(-gx, gy, z, "x", 0.07);
      spot(gx, gy, z, "x", 0.07);
      if (g === "lamps") {
        spot(-gx, 0.86, z + 0.19, "x", 0.07);
        spot(gx, 0.86, z + 0.19, "x", 0.07);
      }
    }
  }

  // --- rear bumper ---
  use(back, "rear");
  let face = 6.06;
  let tailY = 0.98;
  {
    const m = metal("rbumper");
    switch (key("rbumper")) {
      case "sandan":
        m.b.rbox(2.8, 0.25, 0.5, 0.08, m.m, [0, 1.2, 5.75]);
        m.b.rbox(2.9, 0.3, 0.7, 0.08, m.hi, [0, 0.9, 5.85]);
        m.b.rbox(3.0, 0.28, 0.9, 0.08, m.m, [0, 0.6, 5.95]);
        face = 6.2;
        tailY = 0.9;
        row(-1.3, 1.3, 0.2, 0.6, 6.41, "z", 0.065);
        row(-1.2, 1.2, 0.24, 1.2, 6.01, "z", 0.06);
        break;
      case "funadeco":
        m.b.rbox(3.0, 0.8, 0.8, 0.3, m.m, [0, 0.82, 5.85]);
        m.b.rbox(3.1, 0.12, 0.86, 0.05, m.hi, [0, 1.26, 5.85]);
        m.b.rbox(2.6, 0.2, 0.7, 0.08, m.hi, [0, 0.38, 5.95]);
        for (const x of [-1.55, 1.55]) m.b.rbox(0.3, 0.7, 0.6, 0.12, m.m, [x, 0.86, 5.75], [0, x > 0 ? -0.4 : 0.4, 0]);
        face = 6.26;
        tailY = 0.95;
        row(-1.25, 1.25, 0.25, 0.6, 6.25, "z", 0.065);
        break;
      case "ladder":
        m.b.rbox(2.8, 0.25, 0.5, 0.08, m.m, [0, 1.15, 5.75]);
        m.b.rbox(3.0, 0.28, 0.8, 0.08, m.m, [0, 0.55, 5.9]);
        for (const x of [-0.32, 0.32]) m.b.cyl(0.035, 0.035, 0.7, 6, m.hi, [x, 0.85, 6.2]);
        for (const y of [0.72, 0.98]) m.b.cyl(0.03, 0.03, 0.66, 6, m.hi, [0, y, 6.2], AX);
        face = 6.0;
        tailY = 1.15;
        row(-1.3, 1.3, 0.26, 0.55, 6.31, "z", 0.065);
        break;
      case "straight":
        m.b.rbox(2.7, 0.45, 0.45, 0.12, m.m, [0, 0.85, 5.78]);
        m.b.rbox(2.8, 0.08, 0.5, 0.03, m.hi, [0, 1.1, 5.78]);
        face = 6.0;
        tailY = 0.85;
        break;
      case "kaku":
        m.b.rbox(2.9, 0.8, 0.6, 0.05, m.m, [0, 0.9, 5.8]);
        m.b.rbox(2.95, 0.08, 0.64, 0.02, m.hi, [0, 1.32, 5.8]);
        face = 6.1;
        tailY = 1.1;
        row(-1.32, 1.32, 0.22, 0.72, 6.11, "z", 0.07);
        break;
      case "mikado": {
        const p = bothSides([[0, 1.02], [0.8, 1.04], [1.35, 1.24], [1.72, 1.62], [1.62, 1.12], [1.4, 0.78], [0.9, 0.58], [0, 0.52]]);
        m.b.add(slab(p, 0.5, 0.05), m.m, [0, 0, 5.8]);
        led(1.7, 0.03, 0.03, 0, 0.5, 6.0);
        for (const s of [-1, 1]) led(0.62, 0.03, 0.03, s * 1.13, 0.62, 6.0, [0, 0, s * 0.42]);
        face = 6.06;
        tailY = 0.85;
        break;
      }
      case "stepped":
        for (let k = 0; k < 5; k++) {
          m.b.rbox(2.72 + k * 0.08, 0.14, 0.42 + k * 0.13, 0.035, k % 2 ? m.hi : m.m, [0, 1.34 - k * 0.2, 5.66 + k * 0.065]);
          led(2.55 + k * 0.08, 0.022, 0.02, 0, 1.25 - k * 0.2, 5.86 + k * 0.125);
        }
        body.box(2.6, 0.24, 0.05, 0x101114, [0, 1.14, 6.03]);
        face = 6.06;
        tailY = 1.14;
        break;
      case "tall":
        plate.tile(Tile.Brushed).rbox(2.95, 1.05, 0.42, 0.06, m.m, [0, 0.98, 5.8]);
        for (const y of [0.46, 1.5]) m.b.rbox(3.0, 0.07, 0.48, 0.03, m.accent, [0, y, 5.8]);
        face = 6.02;
        tailY = 1.05;
        row(-1.3, 1.3, 0.2, 0.66, 6.02, "z", 0.055);
        break;
      default:
        m.b.rbox(2.9, 0.64, 0.52, 0.16, m.m, [0, 0.86, 5.8]);
        m.b.rbox(3.0, 0.12, 0.58, 0.05, m.hi, [0, 1.22, 5.8]);
        m.b.rbox(2.4, 0.16, 0.32, 0.05, m.hi, [0, 0.43, 5.84]);
        for (const x of [-1.55, 1.55]) m.b.rbox(0.42, 0.14, 0.5, 0.05, m.hi, [x, 1.36, 5.8], [0, 0, x > 0 ? 0.45 : -0.45]);
        row(-1.3, 1.3, 0.2, 0.62, 6.08, "z", 0.065);
        if (key("rbumper") === "bigwings") {
          for (const x of [-1.62, 1.62]) {
            m.b.rbox(0.14, 1.2, 0.46, 0.05, m.m, [x, 1.9, 5.8], [0, 0, x > 0 ? -0.25 : 0.25]);
            m.b.rbox(0.18, 0.08, 0.5, 0.03, m.accent, [x - Math.sign(x) * 0.14, 2.5, 5.8]);
            for (let k = 0; k < 4; k++) spot(x - Math.sign(x) * (0.03 + k * 0.07), 1.5 + k * 0.27, 6.04, "z", 0.065);
          }
        }
    }
  }
  {
    const tail = back.tail;
    const c = col("tail");
    const red = hexNum(c.hex);
    const alt = c.hues ? hexNum(c.hues[1]) : red;
    const z = face + 0.01;
    const round = (xs: number[], y: number, r: number) =>
      xs.forEach((x, i) => {
        shiny.add(new THREE.TorusGeometry(r * 1.06, r * 0.12, 8, 24), CH, [x, y, z + 0.02]);
        tail.add(ball(r * 0.98, 1, 1, 0.35), Math.abs(x) > 1.0 && i % 2 === 0 ? alt : red, [x, y, z + 0.015]);
        back.tailAt(x, y, z + 0.07);
      });
    switch (key("tail")) {
      case "round8":
        round([-1.3, -1.06, -0.82, -0.58, 0.58, 0.82, 1.06, 1.3], tailY, 0.1);
        break;
      case "rect":
        for (const x of [-1.08, -0.6, 0.6, 1.08]) {
          tail.box(0.4, 0.22, 0.08, Math.abs(x) > 1 ? alt : red, [x, tailY, z]);
          back.tailAt(x, tailY, z + 0.07);
        }
        break;
      case "stacked":
        round([-1.24, -1.0, -0.76, 0.76, 1.0, 1.24], tailY + 0.11, 0.09);
        round([-1.24, -1.0, -0.76, 0.76, 1.0, 1.24], tailY - 0.11, 0.09);
        break;
      case "big":
        round([-1.12, -0.7, 0.7, 1.12], tailY, 0.17);
        break;
      case "row12":
        round([-1.35, -1.18, -1.01, -0.84, -0.67, -0.5, 0.5, 0.67, 0.84, 1.01, 1.18, 1.35], tailY, 0.075);
        break;
      case "grid":
        for (const sx of [-1, 1])
          for (const dy of [0.1, -0.1])
            for (const ax of [0.62, 0.9, 1.18]) {
              const x = sx * ax;
              tail.box(0.24, 0.16, 0.08, ax > 1 && dy > 0 ? alt : red, [x, tailY + dy, z]);
              back.tailAt(x, tailY + dy, z + 0.07);
            }
        break;
      case "rocket":
        for (const x of [-1.15, -0.8, 0.8, 1.15]) {
          shiny.cyl(0.12, 0.1, 0.2, 16, CH, [x, tailY, z - 0.02], AZ);
          tail.cyl(0.1, 0.015, 0.3, 16, Math.abs(x) > 1 ? alt : red, [x, tailY, z + 0.2], [-Math.PI / 2, 0, 0]);
          back.tailAt(x, tailY, z + 0.2);
        }
        break;
      case "led":
        shiny.rbox(2.56, 0.17, 0.05, 0.02, CH, [0, tailY, z]);
        tail.rbox(2.46, 0.09, 0.05, 0.02, red, [0, tailY, z + 0.02]);
        for (const x of [-1.1, -0.6, 0, 0.6, 1.1]) back.tailAt(x, tailY, z + 0.07);
        break;
      case "ring":
        for (const x of [-1.12, -0.74, 0.74, 1.12]) {
          tail.add(new THREE.TorusGeometry(0.12, 0.026, 8, 30), Math.abs(x) > 1 ? alt : red, [x, tailY, z + 0.02]);
          tail.add(ball(0.04, 1, 1, 0.4), red, [x, tailY, z + 0.02]);
          back.tailAt(x, tailY, z + 0.07);
        }
        break;
      case "sakura":
        for (const x of [-1.12, -0.72, 0.72, 1.12]) {
          for (let k = 0; k < 5; k++) {
            const a = (k / 5) * Math.PI * 2 + Math.PI / 2;
            tail.add(ball(0.075, 1, 0.66, 0.35), red, [x + Math.cos(a) * 0.085, tailY + Math.sin(a) * 0.085, z + 0.015], [0, 0, a]);
          }
          tail.add(ball(0.03, 1, 1, 0.6), 0xffb040, [x, tailY, z + 0.04]);
          back.tailAt(x, tailY, z + 0.07);
        }
        break;
      default:
        round([-1.24, -0.95, -0.66, 0.66, 0.95, 1.24], tailY, 0.12);
    }
  }

  {
    const fc = col("flaps");
    const flapTex = cached(`flap-${key("flaps")}-${fc.id}`, () => canvasTexture(32, 36, (g) => drawFlap(g, FLAP_TEXT[key("flaps")] ?? "夢", fc), 8));
    const flapMat = keep(matte({ map: flapTex, side: THREE.DoubleSide, roughness: 0.55 }));
    use(back, null);
    const last = spec.axles[spec.axles.length - 1][0];
    const fz = Math.min(box.z1 - 0.12, last + T + 0.16);
    for (const x of [-1, 1]) {
      U.panel(0.62, 0.72, flapMat, x * (box.w / 2 - 0.34), 0.56, fz);
      shiny.rbox(0.66, 0.05, 0.04, 0.015, CH, [x * (box.w / 2 - 0.34), 0.93, fz]);
      shiny.rbox(0.62, 0.04, 0.03, 0.01, CH, [x * (box.w / 2 - 0.34), 0.21, fz]);
    }
  }


  // ------------------------------------------------------------------------
  // cargo box
  // ------------------------------------------------------------------------
  const murals: TruckModel["murals"] = [];
  const lit = key("murallight");
  const litCol = new THREE.Color(col("murallight").hex);
  const muralMat = (map: THREE.Texture) => {
    const m = keep(new THREE.MeshPhysicalMaterial({ map, roughness: 0.5, clearcoat: 0.8, clearcoatRoughness: 0.08, emissive: litCol, emissiveMap: map, emissiveIntensity: 0 }));
    murals.push({ mat: m, day: lit === "back" ? 0.3 : 0, night: lit === "back" ? 1.15 : lit === "tubes" ? 0.42 : 0.04 });
    return m;
  };
  use(back, null);
  {
    const H = box.y1 - box.y0;
    const L = box.z1 - box.z0;
    const W = box.w;
    const cy = (box.y0 + box.y1) / 2;
    const cz = (box.z0 + box.z1) / 2;
    const skin = keep(skinMaterial(key("skin"), col("skin")));
    const core = new THREE.Mesh(metreBox(W - 0.04, H - 0.04, L - 0.04).translate(0, cy, cz), skin);
    back.group.add(core);
    // extruded rails, corner posts and castings
    for (const s of [-1, 1]) {
      shiny.rbox(0.09, 0.13, L, 0.03, C, [s * (W / 2 - 0.03), box.y1 - 0.05, cz]);
      shiny.rbox(0.08, 0.16, L, 0.03, C, [s * (W / 2 - 0.03), box.y0 + 0.07, cz]);
      for (const z of [box.z0 + 0.05, box.z1 - 0.05]) shiny.rbox(0.13, H, 0.13, 0.03, CH, [s * (W / 2 - 0.045), cy, z]);
      // wing hinge line, drop-side latches
      body.box(0.012, 0.012, L - 0.3, 0x2a2c30, [s * (W / 2 - 0.016), box.y0 + 0.5, cz]);
      for (let z = box.z0 + 0.8; z < box.z1 - 0.5; z += 1.5) {
        shiny.rbox(0.03, 0.18, 0.07, 0.01, CH, [s * (W / 2 - 0.005), box.y0 + 0.4, z]);
        shiny.cyl(0.012, 0.012, 0.16, 8, C, [s * (W / 2 + 0.012), box.y0 + 0.42, z]);
      }
      if (key("marker") === "line") for (let z = box.z0 + 0.6; z < box.z1 - 0.3; z += 0.9) strip.rbox(0.04, 0.04, 0.4, 0.015, hexNum(col("marker").hex), [s * (W / 2 - 0.05), box.y0 - 0.04, z]);
    }
    body.box(W - 0.3, 0.12, L - 0.2, DARK, [0, box.y0 - 0.05, cz]);
    // refrigeration-like marker and hoses on the front wall
    shiny.rbox(W - 0.5, 0.05, 0.05, 0.02, C, [0, box.y0 + 1.1, box.z0 - 0.02]);

    // side murals
    const kind = key("side");
    const frameSide = col("side");
    if (kind !== "plain") {
      const mh = H - 0.62;
      const my = box.y0 + 0.52 + mh / 2 - 0.02;
      const full = L - 0.3;
      const mw = Math.min(full, mh * 3.35);
      // on long trailers the rest of the side carries the truck's name
      const rest = full - mw - 0.14;
      for (const s of [-1, 1]) {
        const side = s > 0 ? "r" : "l";
        const tex = cached(`mural-${kind}-${side === "l" && kind === "fujin" ? "l" : "r"}-${frameSide.id}-${kind === "name" ? key("andon") : ""}`, () =>
          canvasTexture(256, 84, (g) => {
            setFrame(frameSide.hex);
            (SIDES[kind] ?? SIDES.fuji)(g, side, ANDON_TEXT[key("andon")] ?? "東海道 丸");
          }, 6),
        );
        const mz = rest > 1.5 ? box.z1 - 0.15 - mw / 2 : cz;
        const mat = muralMat(tex);
        const ry = (s * Math.PI) / 2;
        U.panel(mw, mh, mat, s * (W / 2 - 0.012), my, mz, ry);
        if (rest > 1.5) {
          const nt = cached(`mural-name-${frameSide.id}-${key("andon")}-${rest.toFixed(1)}`, () =>
            canvasTexture((84 * rest) / mh, 84, (g) => {
              setFrame(frameSide.hex);
              SIDES.name(g, "r", ANDON_TEXT[key("andon")] ?? "東海道 丸", (84 * rest) / mh);
            }, 6),
          );
          U.panel(rest, mh, muralMat(nt), s * (W / 2 - 0.012), my, box.z0 + 0.15 + rest / 2, ry);
        }
        if (lit === "tubes") for (const y of [my - mh / 2 - 0.03, my + mh / 2 + 0.03]) strip.box(0.03, 0.035, full, hexNum(col("murallight").hex), [s * (W / 2 + 0.005), y, cz]);
      }
    }
    // rear doors
    const rk = key("rear");
    const rf = col("rear");
    const dw = W - 0.3;
    const dh = H - 0.3;
    if (rk !== "plain") {
      const t = cached(`rear-${rk}-${rf.id}`, () =>
        canvasTexture(100, 116, (g) => {
          setFrame(rf.hex);
          (REARS[rk] ?? REARS.koi)(g);
        }, 8),
      );
      U.panel(dw, dh, muralMat(t), 0, cy, box.z1 - 0.012);
      if (lit === "tubes") for (const y of [cy - dh / 2 - 0.02, cy + dh / 2 + 0.02]) strip.box(dw, 0.035, 0.03, hexNum(col("murallight").hex), [0, y, box.z1 + 0.005]);
    }
    body.box(0.018, dh, 0.012, 0x0c0d10, [0, cy, box.z1 - 0.008]);
    for (const x of [-0.62, -0.2, 0.2, 0.62].map((q) => (q * W) / 2.5)) {
      shiny.cyl(0.02, 0.02, dh + 0.1, 10, CH, [x, cy, box.z1 + 0.05]);
      for (const y of [box.y0 + 0.16, cy + 0.3, box.y1 - 0.2]) shiny.rbox(0.1, 0.05, 0.06, 0.012, C, [x, y, box.z1 + 0.025]);
      shiny.rbox(0.03, 0.05, 0.34, 0.012, C, [x + 0.05, box.y0 + 0.95, box.z1 + 0.06], [0, Math.PI / 2, 0]);
    }
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) shiny.rbox(0.16, 0.07, 0.03, 0.01, C, [s * (W / 2 - 0.1), box.y0 + 0.35 + (k * (H - 0.7)) / 3, box.z1 + 0.012]);
    // number plate and reflectors
    body.rbox(0.5, 0.26, 0.02, 0.01, 0x1f6b3a, [0, Math.max(0.5, box.y0 - 0.18), box.z1 + 0.28]);

    // ladder
    const lm = metal("ladder");
    const lk = key("ladder");
    const ladder = (x: number, w: number) => {
      for (const s of [-1, 1]) lm.b.cyl(0.024, 0.024, H + 0.2, 10, lm.m, [x + (s * w) / 2, cy, box.z1 + 0.16]);
      for (let y = box.y0 + 0.15, k = 0; y < box.y1 + 0.05; y += 0.33, k++) {
        lm.b.cyl(0.017, 0.017, w, 8, lk === "wide" ? lm.accent : lm.hi, [x, y, box.z1 + 0.16], AX);
        if (lk === "lit") spot(x + (k % 2 ? w / 2 : -w / 2), y, box.z1 + 0.2, "z", 0.045);
      }
    };
    const lx = W / 2 - 0.22;
    if (lk === "right" || lk === "lit") ladder(lx, 0.3);
    if (lk === "both") for (const s of [-1, 1]) ladder(s * lx, 0.3);
    if (lk === "wide") ladder(lx - 0.12, 0.52);
  }

  // --- top rail along both sides ---
  use(back, "boxtop");
  {
    const m = metal("rail");
    const L = box.z1 - box.z0;
    const cz = (box.z0 + box.z1) / 2;
    for (const s of [-1, 1]) {
      const x = s * 1.27;
      const side = (p: P2[], c: number) => m.b.add(slab(p, 0.07, 0.015), c, [x, 0, cz], [0, Math.PI / 2, 0]);
      switch (key("rail")) {
        case "double":
          for (const y of [4.12, 4.34]) m.b.rbox(0.1, 0.11, L, 0.03, m.m, [x, y, cz]);
          for (let z = box.z0 + 0.6; z < box.z1 - 0.2; z += 0.42) spot(x + s * 0.06, 4.12, z, "x", 0.05);
          break;
        case "wave": {
          const p: P2[] = [[L / 2, 4.12], [-L / 2, 4.12]];
          for (let q = 0; q <= 120; q++) p.push([-L / 2 + (L * q) / 120, 4.38 + Math.abs(Math.sin((q / 120) * L * 2.1)) * 0.2]);
          side(p.reverse(), m.m);
          m.b.rbox(0.1, 0.05, L, 0.02, m.accent, [x, 4.13, cz]);
          break;
        }
        case "crown":
          m.b.rbox(0.1, 0.16, L, 0.04, m.m, [x, 4.24, cz]);
          for (let z = box.z0 + 0.3; z < box.z1; z += 0.3) m.b.cyl(0.004, 0.06, 0.26, 8, m.accent, [x, 4.44, z]);
          break;
        case "box":
          m.b.rbox(0.09, 0.34, L, 0.03, m.m, [x, 4.27, cz]);
          for (let z = box.z0 + 0.45, k = 0; z < box.z1 - 0.2; z += 0.62, k++) strip.rbox(0.02, 0.2, 0.54, 0.01, new THREE.Color(lampHues[k % lampHues.length]).multiplyScalar(0.5).getHex(), [x + s * 0.045, 4.27, z]);
          break;
        default:
          m.b.rbox(0.1, 0.16, L, 0.04, m.m, [x, 4.24, cz]);
      }
      const n = Math.round((L - 0.6) / 0.5);
      if (key("rail") !== "box") for (let k = 0; k <= n; k++) spot(x + s * 0.06, 4.3, box.z0 + 0.3 + ((L - 0.6) * k) / n, "x", 0.065);
    }
  }

  // --- crown on the front of the box ---
  use(back, "boxfront");
  {
    const m = metal("headboard");
    const z = -2.5;
    switch (key("headboard")) {
      case "none":
        break;
      case "tall":
        m.b.rbox(2.6, 1.15, 0.16, 0.05, m.m, [0, 4.85, z]);
        m.b.rbox(2.72, 0.1, 0.24, 0.04, m.accent, [0, 5.44, z]);
        for (const s of [-1, 1]) m.b.rbox(0.1, 1.35, 0.22, 0.04, m.hi, [s * 1.36, 4.9, z], [0, 0, -s * 0.14]);
        for (const [y, k] of [[4.55, 0], [4.88, 1], [5.2, 0]] as const) for (const dz of [-0.1, 0.1]) row(-1.15 + k * 0.1, 1.15, 0.23, y, z + dz, "z", 0.055);
        break;
      case "sunrise":
        for (let k = 0; k < 17; k++) {
          const a = (Math.PI * (k + 0.5)) / 17;
          const l = 1.05 + (k % 2) * 0.3;
          m.b.add(slab([[-0.05, 0.3], [-0.11, l * 0.9], [0, l], [0.11, l * 0.9], [0.05, 0.3]], 0.07, 0.014), k % 2 ? m.accent : m.m, [0, 4.25, z], [0, 0, a - Math.PI / 2]);
          for (const dz of [-0.06, 0.06]) if (k % 2) spot(Math.cos(a) * (l - 0.12), 4.25 + Math.sin(a) * (l - 0.12), z + dz, "z", 0.05);
        }
        for (const dz of [-1, 1]) gloss.add(ball(0.42, 1, 1, 0.2), 0xc01822, [0, 4.32, z + dz * 0.04]);
        break;
      case "wings":
        for (const s of [-1, 1]) for (const g of wing(9, 1.35, 0.25, 1.5, 0.2)) m.b.add(s < 0 ? g.rotateY(Math.PI) : g, m.m, [s * 0.35, 4.3, z]);
        m.b.rbox(2.5, 0.14, 0.2, 0.05, m.accent, [0, 4.32, z]);
        for (const s of [-1, 1]) for (let k = 0; k < 7; k++) for (const dz of [-0.1, 0.1]) spot(s * (0.45 + Math.cos(0.3 + k * 0.19) * 1.05), 4.35 + Math.sin(0.3 + k * 0.19) * 1.05, z + dz, "z", 0.045);
        break;
      case "castle":
        for (const [w, y, h] of [[1.55, 4.35, 0.5], [1.15, 4.95, 0.42], [0.75, 5.45, 0.36]]) {
          // flared eaves, white wall below
          const e = bothSides([[0, h * 0.95], [w * 0.3, h * 0.62], [w * 0.7, h * 0.36], [w, h * 0.42], [w * 1.0, h * 0.24], [w * 0.7, h * 0.14], [0, h * 0.2]]);
          gloss.box(w * 1.3, 0.34, 0.16, 0xf2efe6, [0, y - 0.02, z]);
          for (let k = -2; k <= 2; k++) body.box(0.07, 0.16, 0.18, 0x15161a, [k * w * 0.22, y - 0.02, z]);
          m.b.add(slab(e, 0.36, 0.02), m.m, [0, y + 0.1, z]);
          for (const s of [-1, 1]) for (const dz of [-0.2, 0.2]) spot(s * w * 0.97, y + 0.1 + h * 0.33, z + dz, "z", 0.05);
        }
        for (const s of [-1, 1]) m.b.cyl(0.004, 0.05, 0.26, 8, GOLD, [s * 0.2, 5.95, z], [0, 0, s * 0.5]);
        break;
      case "steps":
        for (let k = 0; k < 4; k++) {
          const w = 2.6 - k * 0.6;
          m.b.rbox(w, 0.3, 0.2, 0.05, k % 2 ? m.hi : m.m, [0, 4.42 + k * 0.3, z]);
          m.b.rbox(w + 0.08, 0.05, 0.26, 0.02, m.accent, [0, 4.57 + k * 0.3, z]);
          for (const dz of [-0.11, 0.11]) row(-w / 2 + 0.14, w / 2 - 0.13, 0.2, 4.42 + k * 0.3, z + dz, "z", 0.05);
        }
        break;
      default:
        m.b.rbox(2.6, 0.62, 0.14, 0.05, m.m, [0, 4.55, z]);
        m.b.rbox(2.74, 0.08, 0.2, 0.03, m.hi, [0, 4.88, z]);
        for (const dz of [-0.09, 0.09]) row(-1.2, 1.2, 0.24, 4.55, z + dz, "z", 0.06);
    }
  }

  // --- rear crown and sign ---
  use(back, "crown");
  {
    const m = metal("rearcrown");
    const rs = key("rearsign");
    const sign = rs === "same" ? signOf(ANDON_TEXT[key("andon")] ?? "東海道 丸", andonC) : signOf(REAR_TEXT[rs] ?? "ありがとう", col("rearsign"));
    m.b.rbox(2.55, 0.62, 0.3, 0.06, m.m, [0, 4.62, 5.3]);
    m.b.rbox(2.64, 0.06, 0.36, 0.02, m.hi, [0, 4.95, 5.3]);
    m.b.rbox(2.64, 0.06, 0.36, 0.02, m.hi, [0, 4.3, 5.3]);
    back.panel(2.36, 0.48, sign, 0, 4.62, 5.455);
    const ck = key("rearcrown");
    if (ck === "std") row(-1.15, 1.15, 0.23, 5.0, 5.42, "z", 0.055);
    if (ck === "tall") {
      m.b.rbox(2.5, 0.85, 0.16, 0.05, m.m, [0, 5.38, 5.25]);
      m.b.rbox(2.62, 0.08, 0.24, 0.03, m.accent, [0, 5.83, 5.25]);
      row(-1.1, 1.1, 0.22, 5.2, 5.34, "z", 0.055);
      row(-1.1, 1.1, 0.22, 5.56, 5.34, "z", 0.055);
    }
    if (ck === "wing") for (const s of [-1, 1]) {
      for (const g of wing(7, 0.95, 0.5, 1.75, 0.16)) m.b.add(s < 0 ? g.rotateY(Math.PI) : g, m.m, [s * 0.95, 4.95, 5.3]);
      for (let k = 0; k < 5; k++) spot(s * (0.95 + Math.cos(0.55 + k * 0.24) * 0.72), 4.95 + Math.sin(0.55 + k * 0.24) * 0.72, 5.36, "z", 0.045);
    }
    if (ck === "roof") {
      // karahafu: the undulating gable of temple gates
      const top: P2[] = [];
      for (let q = 0; q <= 20; q++) {
        const x = (q / 20) * 1.55;
        top.push([x, 5.02 + 0.55 * Math.exp(-((x / 0.62) ** 2)) + 0.16 * (x / 1.55) ** 5]);
      }
      const under = top.map(([x, y]): P2 => [x, y - 0.16]).reverse();
      m.b.add(slab(bothSides([...top, ...under]), 0.55, 0.03), m.m, [0, 0, 5.3]);
      m.b.add(ball(0.13, 1, 1.2, 0.8), m.accent, [0, 5.66, 5.42]);
      for (let q = 2; q <= 20; q += 3) for (const s of [-1, 1]) spot(s * top[q][0], top[q][1] - 0.08, 5.59, "z", 0.045);
    }
    if (ck === "fan") for (let k = 0; k < 11; k++) {
      const a = Math.PI * (0.08 + (0.84 * k) / 10);
      m.b.add(slab([[-0.03, 0.1], [-0.13, 0.92], [0, 1.0], [0.13, 0.92], [0.03, 0.1]], 0.05, 0.012), k % 2 ? m.accent : m.m, [0, 4.93, 5.28 + (k % 2) * 0.03], [0, 0, a - Math.PI / 2]);
      spot(Math.cos(a) * 0.98, 4.93 + Math.sin(a) * 0.98, 5.36, "z", 0.05);
    }
  }
  // lamps up the rear posts
  use(back, null);
  {
    const x = box.w / 2 - 0.05;
    for (let y = box.y0 + 0.3; y <= box.y1 - 0.15; y += 0.34) for (const s of [-1, 1]) spot(s * x, y, box.z1 + 0.04, "z", 0.055);
    const lk = key("lamps");
    if (lk === "loaded" || lk === "dense") {
      const step = lk === "dense" ? 0.28 : 0.5;
      for (let z = box.z0 + 0.35; z <= box.z1 - 0.2; z += step) for (const s of [-1, 1]) {
        spot(s * (box.w / 2 + 0.02), box.y0 + 0.16, z, "x", 0.05);
        if (lk === "dense") spot(s * (box.w / 2 + 0.02), box.y1 - 0.16, z, "x", 0.045);
      }
      for (let y = box.y0 + 0.4; y <= box.y1 - 0.2; y += step) for (const s of [-1, 1]) {
        spot(s * (box.w / 2 + 0.03), y, box.z0 + 0.06, "x", 0.05);
        if (lk === "dense") spot(s * (box.w / 2 + 0.03), y, box.z1 - 0.06, "x", 0.05);
      }
    }
  }

  // ------------------------------------------------------------------------
  // meshes
  // ------------------------------------------------------------------------
  const cabinMat = keep(matte({ vertexColors: true, roughness: 0.75 }));
  // the cabin light tints everything inside by its own colour
  cabinMat.emissive.set(col("cabinlight").hex);
  cabinMat.emissiveIntensity = 0;
  cabinMat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "totalEmissiveRadiance *= vColor;");
  };
  const headMat = keep(basic({ vertexColors: true }));
  const stripMat = keep(basic({ vertexColors: true }));
  const brakeMat = keep(basic({ vertexColors: true }));
  const lightMats = [0, 1, 2].map(() => keep(basic({ vertexColors: true })));
  const glowMats = [0, 1, 2].map(() => keep(new THREE.PointsMaterial({ map: glowTex, size: 0.4, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.3 })));
  const brakeGlow = keep(new THREE.PointsMaterial({ map: glowTex, size: 0.9, color: 0xff3020, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));

  const lampKind = key("lamps");
  const bigger = lampKind === "big" ? 1.35 : 1;
  const tmp = new THREE.Color();
  const starPts = Array.from({ length: 10 }, (_, k): P2 => {
    const a = (k / 10) * Math.PI * 2 + Math.PI / 2;
    const r = k % 2 ? 0.5 : 1.25;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
  const points = (pts: number[], cols: number[] | null, mat: THREE.PointsMaterial) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    if (cols) g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    const p = new THREE.Points(g, mat);
    p.renderOrder = 2;
    return p;
  };
  // a lens for each direction it can face, drawn at the origin with the light pointing +y
  const lens = (r: number): THREE.BufferGeometry => {
    switch (lampKind) {
      case "square":
        return new THREE.BoxGeometry(r * 1.8, 0.05, r * 1.8).translate(0, 0.03, 0);
      case "crystal":
        return new THREE.IcosahedronGeometry(r * 1.15, 0).scale(1, 0.75, 1).translate(0, 0.03, 0);
      case "tri":
        return new THREE.CylinderGeometry(r * 1.2, r * 1.3, 0.05, 3).translate(0, 0.03, 0);
      case "bullet":
        return new THREE.SphereGeometry(r * 0.9, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 2.6, 1);
      case "star":
        return slab(starPts.map(([x, y]): P2 => [x * r, y * r]), 0.05, 0.008).rotateX(-Math.PI / 2).translate(0, 0.03, 0);
      case "tube":
        return new THREE.CapsuleGeometry(r * 0.36, r * 2.4, 3, 10).rotateX(Math.PI / 2).translate(0, 0.035, 0);
      default:
        return new THREE.SphereGeometry(r, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.62, 1);
    }
  };
  const lensCache = new Map<number, THREE.BufferGeometry>();
  let count = 0;
  for (const u of semi ? [front, back] : [front]) {
    const gb = [new GeoBuilder(), new GeoBuilder(), new GeoBuilder()];
    const pts: number[][] = [[], [], []];
    const cols: number[][] = [[], [], []];
    u.shiny.frame(null);
    for (const { p, dir, r: r0 } of u.spots) {
      const k = count++;
      const gi = k % 3;
      const r = r0 * bigger;
      const h = lampHues[k % lampHues.length];
      let g = lensCache.get(r);
      if (!g) lensCache.set(r, (g = lens(r)));
      const sx = Math.sign(p.x) || 1;
      const sz = Math.sign(p.z - (box.z0 + box.z1) / 2 * (dir === "z" && p.z > cab.z + 1 ? 0 : 0)) || 1;
      const face = dir === "z" ? (u === front && semi ? -1 : sz) : sx;
      const rot: V3 | undefined = dir === "x" ? [0, 0, -face * (Math.PI / 2)] : dir === "z" ? [face * (Math.PI / 2), 0, 0] : undefined;
      gb[gi].add(g, h, [p.x, p.y, p.z], rot);
      u.shiny.cyl(r * 1.16, r * 1.22, 0.03, 8, 0xdfe4ea, [p.x, p.y, p.z], rot);
      pts[gi].push(p.x + (dir === "x" ? face * 0.07 : 0), p.y + (dir === "y" ? 0.07 : 0), p.z + (dir === "z" ? face * 0.07 : 0));
      tmp.setHex(h);
      cols[gi].push(tmp.r, tmp.g, tmp.b);
    }
    for (const [b, mt] of [
      [u.body, vertexMat],
      [u.shiny, chromeMat],
      [u.gloss, glossMat],
      [u.plate, steelPlate],
      [u.head, headMat],
      [u.strip, stripMat],
      [u.tail, brakeMat],
      [u.cabin, cabinMat],
      [gb[0], lightMats[0]],
      [gb[1], lightMats[1]],
      [gb[2], lightMats[2]],
    ] as const) if (!b.empty) u.group.add(new THREE.Mesh(b.build(), mt));
    pts.forEach((p, i) => p.length && u.group.add(points(p, cols[i], glowMats[i])));
    if (u.tailPts.length) u.group.add(points(u.tailPts, null, brakeGlow));
  }
  for (const g of lensCache.values()) g.dispose();
  for (const a of axles) for (const c of a.children) if (c.userData.strip) (c as THREE.Mesh).material = stripMat;

  // ------------------------------------------------------------------------
  // underglow neon: tubes under the chassis and pools of light on the ground
  // ------------------------------------------------------------------------
  const neon: TruckModel["neon"] = { mode: key("neon"), hues: (col("neon").hues ?? [col("neon").hex]).map((h) => new THREE.Color(h)), tubes: null, pools: [] };
  const noseZ = nose?.z ?? cab.z;
  const total = box.z1 - noseZ;
  if (neon.mode !== "none") {
    if (neon.mode === "double" && neon.hues.length === 1) {
      const hsl = { h: 0, s: 0, l: 0 };
      neon.hues[0].getHSL(hsl);
      neon.hues.push(new THREE.Color().setHSL((hsl.h + 0.22) % 1, Math.max(0.8, hsl.s), Math.max(0.5, hsl.l)));
    }
    const tubeMat = keep(basic({ color: neon.hues[0] }));
    const tubes = new GeoBuilder();
    const mid = (noseZ + box.z1) / 2;
    for (const x of [-0.9, 0.9]) tubes.cyl(0.03, 0.03, total - 0.8, 8, 0xffffff, [x, 0.5, mid], AZ);
    for (const z of [noseZ + 0.4, box.z1 - 0.4]) tubes.cyl(0.03, 0.03, 1.8, 8, 0xffffff, [0, 0.5, z], AX);
    group.add(new THREE.Mesh(tubes.build(), tubeMat));
    neon.tubes = tubeMat;
    // pools spill out on both sides of the truck, where they can be seen
    const n = Math.max(4, Math.round(total / 1.5));
    const poolGeo = new THREE.PlaneGeometry(5, 5).rotateX(-Math.PI / 2);
    for (let i = 0; i < n; i++) {
      const m = keep(new THREE.MeshBasicMaterial({ map: poolTex, color: neon.hues[0], transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }));
      for (const x of [-0.8, 0.8]) {
        const pool = new THREE.Mesh(poolGeo, m);
        pool.position.set(x, 0.05, noseZ + 0.9 + ((total - 1.8) * i) / (n - 1));
        pool.renderOrder = 1;
        pool.userData.sharedGeometry = !(i === 0 && x === -0.8);
        group.add(pool);
      }
      neon.pools.push(m);
    }
  }

  const shadow = blobShadow(spec.width + 0.4, spec.length + 0.6);
  shadow.userData.sharedGeometry = true;
  shadow.position.z = (noseZ + box.z1) / 2;
  group.add(shadow);
  group.add(front.group);
  let trailer: THREE.Group | null = null;
  if (semi) {
    trailer = new THREE.Group();
    trailer.position.z = spec.pin!;
    back.group.position.z = -spec.pin!;
    trailer.add(back.group);
    group.add(trailer);
  }
  const light = key("cabinlight");
  return {
    group, spec, own, lightMats, glowMats, brakeMat, brakeGlow, headMat, stripMat, signMats, murals,
    cabin: { mat: cabinMat, power: light === "bright" ? 1.5 : light === "soft" ? 0.55 : 0 },
    wheels: axles, trailer, effect: key("effect"), neon,
  };

}

const tmpCol = new THREE.Color();

/**
 * Animates the marker lamps (per the "efeito" part) and the underglow neon.
 * `size` scales the glow sprites (canvas size, PS1 buffer, night).
 */
export function animateTruck(t: TruckModel, time: number, size: number, night: boolean): void {
  let lv: number[];
  switch (t.effect) {
    case "blink": {
      const on = Math.floor(time * 2.4) % 2 === 0 ? 1 : 0.32;
      lv = [on, on, on];
      break;
    }
    case "alt": {
      const p = Math.floor(time * 3) % 2;
      lv = [0, 1, 2].map((i) => ((i % 2) === p ? 1 : 0.4));
      break;
    }
    case "breathe": {
      const v = 0.62 + 0.38 * Math.sin(time * 2.2);
      lv = [v, v, v];
      break;
    }
    case "steady":
      lv = [1, 1, 1];
      break;
    case "twinkle":
      lv = [3.1, 4.3, 5.7].map((f, i) => (Math.sin(time * f + i * 2) > 0.2 ? 1 : 0.35));
      break;
    case "strobe": {
      const ph = (time * 1.6) % 1;
      const on = (ph < 0.06 || (ph > 0.14 && ph < 0.2)) ? 1 : 0.3;
      lv = [on, on, on];
      break;
    }
    case "wave":
      lv = [0, 1, 2].map((i) => 0.3 + 0.7 * Math.max(0, Math.cos(time * 3.2 - (i * Math.PI * 2) / 3)) ** 2);
      break;
    case "random":
      lv = [0, 1, 2].map((i) => (Math.sin(Math.floor(time * 5) * (12.9 + i * 7.7)) * 43758.5) % 1).map((v) => (Math.abs(v) > 0.45 ? 1 : 0.3));
      break;
    case "heartbeat": {
      const ph = (time * 0.9) % 1;
      const v = Math.max(Math.exp(-(((ph - 0.12) / 0.06) ** 2)), 0.8 * Math.exp(-(((ph - 0.34) / 0.07) ** 2)));
      lv = [0.3 + 0.7 * v, 0.3 + 0.7 * v, 0.3 + 0.7 * v];
      break;
    }
    default: {
      const c = Math.floor(time * 6) % 3;
      lv = [0, 1, 2].map((i) => (i === c ? 1 : 0.5));
    }
  }
  // lamps are real light sources: above 1 they bloom
  const power = night ? 2.6 : 1.5;
  t.lightMats.forEach((m, i) => m.color.setScalar(lv[i] * power));
  t.glowMats.forEach((m, i) => {
    m.opacity = (night ? 0.3 : 0.1) * lv[i];
    m.size = 0.42 * size;
  });
  t.headMat.color.setScalar(night ? 4.5 : 1.25);
  t.stripMat.color.setScalar(night ? 2 : 1.1);
  for (const m of t.signMats) m.color.setScalar(night ? 1.5 : 1.05);
  for (const m of t.murals) m.mat.emissiveIntensity = night ? m.night : m.day;
  t.cabin.mat.emissiveIntensity = t.cabin.power * (night ? 1 : 0.5);
  const n = t.neon;
  if (!n.tubes) return;
  const hue = (k: number) => {
    if (n.hues.length === 1) return tmpCol.copy(n.hues[0]);
    const f = (((time * 0.5 + k) % n.hues.length) + n.hues.length) % n.hues.length;
    const i = Math.floor(f);
    return tmpCol.copy(n.hues[i]).lerp(n.hues[(i + 1) % n.hues.length], f - i);
  };
  const base = night ? 0.5 : 0.16;
  n.pools.forEach((m, i) => {
    let v = 1;
    if (n.mode === "pulse") v = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * 3));
    if (n.mode === "breathe") v = 0.06 + 0.94 * (0.5 + 0.5 * Math.sin(time * 1.1)) ** 1.5;
    if (n.mode === "chase") v = 0.25 + 0.75 * Math.max(0, Math.cos(((time * 1.6 - i / n.pools.length) % 1) * Math.PI * 2));
    if (n.mode === "alt") v = (i < n.pools.length / 2) === (Math.floor(time * 2) % 2 === 0) ? 1 : 0.15;
    if (n.mode === "strobe") {
      const ph = (time * 1.4) % 1;
      v = ph < 0.07 || (ph > 0.15 && ph < 0.22) ? 1 : 0.1;
    }
    m.color.copy(n.mode === "double" ? n.hues[i < n.pools.length / 2 ? 0 : 1] : hue(i * 0.15));
    m.opacity = base * v;
  });
  const tv = n.mode === "pulse" ? 0.55 + 0.45 * Math.sin(time * 3) : n.mode === "strobe" ? n.pools[0].opacity / base : 1;
  n.tubes.color.copy(hue(0)).multiplyScalar(tv * 2);
}

/** Frees a truck's geometries and its own materials (shared textures stay cached). */
export function disposeTruck(t: TruckModel): void {
  t.group.traverse((o) => {
    const g = (o as THREE.Mesh).geometry;
    if (g && !(o.userData.sharedGeometry as boolean)) g.dispose();
  });
  for (const m of t.own) m.dispose();
}
