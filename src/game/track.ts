import * as THREE from "three";
import { type Building, city, thinMat, torii, wallMat } from "./buildings";
import { makeDepot } from "./depot";
import { GeoBuilder } from "./geo";
import { matte } from "./materials";
import { plant, type PlantName } from "./nature";
import { mulberry32 } from "./rand";
import { tunnelPortal, viaductCap, viaductDeck, viaductMast, viaductPier } from "./railway";
import {
  billboardTexture,
  blockWall,
  exitSign,
  greenhouse,
  guideSign,
  lampOff,
  lampOn,
  lampPanel,
  LAMP_HEAD,
  mirror,
  pole,
  railPiece,
  railPost,
  reflector,
  roadLamp,
  steelMat,
  vending,
  vertexMat,
} from "./roadside";
import { boat, cargoShip, rockGeo, tetrapod } from "./seaside";
import { PALETTES, type Stage } from "./stages";
import { roadMaterial, terrainMaterial, texturedMaterial, Tile, waterMaterial } from "./surfaces";

export const SEG = 5;
export const LANE_W = 3.6;
export const ROAD_HALF = LANE_W * 2;
export const LANES = [-5.4, -1.8, 1.8, 5.4];
export const RAIL_LAT = 8.7;
/** Elevated Shinkansen viaduct on the left of the highway (centre line, deck height). */
export const VIADUCT_LAT = -34;
export const DECK_H = 9;
/** The two tracks on the viaduct, relative to its centre. */
export const TRAIN_TRACKS = [-2.2, 2.2];
const EXTRA = 900;
/** The depot shed sits this far right of the centre line; the truck parks inside it. */
export const DEPOT_LAT = 24;
/** Where the truck waits in the departure shed. */
export const DEPART_S = 70;
/** Arrival shed: this far past the finish gate. */
const ARRIVE_AFTER = 110;
const CHUNK = 20; // segments per scenery chunk (100 m)
/** Sea level (the road is at 0 along the coast). */
const SEA = -4.6;

/** Utility poles: every POLE_EVERY segments, POLE_LAT metres from the centre line. */
const POLE_EVERY = 7;
const POLE_LAT = 12.3;
/** Local street layout (distances from the centre line, metres). */
const STREET = { walkIn: 13.2, roadIn: 14.9, roadOut: 20.6, walkOut: 22.2, backIn: 43, backOut: 48.4 };
/** Cross streets: one segment wide, every CROSS_EVERY segments. */
const CROSS_EVERY = 12;
const CROSS_AT = 7;
/** Lots along a block: distance of their centres from the cross street's start (m). */
const LOTS = [10.5, 21.5, 32.5, 43.5, 54.5];

export type Zone = "fields" | "forest" | "town" | "coast" | "mountain";
const ZONES: Zone[] = ["fields", "forest", "town", "coast", "mountain"];

/** Distance of the terrain ribbon's vertex columns from the centre line; the last one is a skirt. */
const D = [8.9, 10.3, 12.4, 14.6, 17.5, 21, 26, 32, 39, 47, 57, 70, 85, 103, 125, 150, 160];
const ND = D.length;
/** Columns of `off`: left side (far → near), then right side (near → far). */
const NC = ND * 2;

export { mulberry32 };

interface Landmark {
  kind: "sign" | "overpass" | "finish" | "billboard" | "depot" | "torii";
  s: number;
  lat?: number;
  text?: string[];
  colors?: [string, string];
}

export interface Chunk {
  group: THREE.Group;
  /** full plant models, grass */
  near: THREE.Group;
  /** plant impostors */
  far: THREE.Group;
  s0: number;
  s1: number;
}

/** Shows the right level of detail of a chunk whose middle is `dist` metres away. */
export function lodChunk(c: Chunk, dist: number, view: number): void {
  c.group.visible = dist < view;
  if (!c.group.visible) return;
  const near = dist < 170;
  c.near.visible = near;
  c.far.visible = !near;
}

/** Ground tints per season: grass, forest floor, distant canopy, rice. */
const TINT = {
  spring: { grass: 0x5a6a30, dry: 0x7d7a48, litter: 0x5d5238, canopy: 0x56683c, rice: 0x7f9a4a, hedge: 0x5e7040 },
  summer: { grass: 0x4a5f29, dry: 0x657038, litter: 0x514a30, canopy: 0x43592f, rice: 0x7e9c3c, hedge: 0x4f6636 },
  autumn: { grass: 0x6a6836, dry: 0x8a7a46, litter: 0x7a5a34, canopy: 0x74602f, rice: 0xb99a44, hedge: 0x66683a },
} as const;

export class Track {
  readonly n: number;
  readonly x: Float32Array;
  readonly y: Float32Array;
  readonly z: Float32Array;
  readonly h: Float32Array;
  readonly curve: Float32Array;
  readonly zoneL: Zone[] = [];
  readonly zoneR: Zone[] = [];
  /** Per segment, per column: height of the terrain relative to the road. */
  readonly off: Float32Array;
  readonly landmarks: Landmark[] = [];
  /** metres of road from the start to the finish gate */
  readonly trip: number;
  readonly night: boolean;
  /** where the truck stops inside the arrival shed */
  readonly arriveS: number;
  /** direction in which the sea opens (radians, heading), or null */
  seaAngle: number | null = null;
  private rand: () => number;
  /** smoothed share of each zone per segment: [side][zone * n + i] */
  private mix: [Float32Array, Float32Array];
  private noise: (x: number, y: number) => number;
  /** how built-up the stage is (0..1) */
  private urban: number;

  constructor(readonly stage: Stage, readonly plants = 1) {
    this.rand = mulberry32(stage.seed);
    this.trip = stage.length;
    this.night = PALETTES[stage.time].night;
    this.arriveS = this.trip + ARRIVE_AFTER;
    const n = Math.ceil((this.trip + EXTRA) / SEG) + 2;
    this.n = n;
    this.x = new Float32Array(n);
    this.y = new Float32Array(n);
    this.z = new Float32Array(n);
    this.h = new Float32Array(n);
    this.curve = new Float32Array(n);
    this.off = new Float32Array(n * NC);
    this.noise = noise2(stage.seed + 5);
    const total = Object.values(stage.zones).reduce((a, b) => a + b, 0);
    this.urban = (stage.zones.town ?? 0) / total;
    this.buildCurves();
    this.buildZones();
    this.mix = [this.zoneMix(this.zoneL), this.zoneMix(this.zoneR)];
    this.flattenCoast();
    this.buildTerrainOffsets();
    this.buildLandmarks();
  }

  private buildCurves(): void {
    const { n, rand } = this;
    let i = 50; // straight start
    let last = 0;
    while (i < n) {
      const len = 50 + Math.floor(rand() * 70);
      const strengths = [0, 0.0014, 0.0025, 0.0036];
      let target = strengths[Math.floor(rand() * strengths.length)] * this.stage.curvy * (rand() < 0.5 ? -1 : 1);
      if (Math.sign(target) === Math.sign(last) && rand() < 0.6) target = -target;
      last = target;
      for (let k = 0; k < len && i < n; k++, i++) {
        const t = k / len;
        const ease = t < 0.25 ? t / 0.25 : t > 0.75 ? (1 - t) / 0.25 : 1;
        this.curve[i] = target * (ease * ease * (3 - 2 * ease));
      }
    }
    let hd = 0;
    let px = 0;
    let pz = 0;
    for (let k = 0; k < n; k++) {
      const s = k * SEG;
      this.x[k] = px;
      this.z[k] = pz;
      this.h[k] = hd;
      this.y[k] = this.stage.hills * (11 * Math.sin(s / 430 + this.stage.seed) + 5 * Math.sin(s / 170 + 2) - 11 * Math.sin(this.stage.seed) - 5 * Math.sin(2));
      hd += this.curve[k] * SEG;
      px += Math.sin(hd) * SEG;
      pz -= Math.cos(hd) * SEG;
    }
    // the road never dips below its lowest coast level (the sea is a flat plane)
    const min = Math.min(...this.y);
    for (let k = 0; k < n; k++) this.y[k] -= min;
  }

  private buildZones(): void {
    const { n, rand } = this;
    const weights = Object.entries(this.stage.zones) as [Zone, number][];
    const total = weights.reduce((a, [, w]) => a + w, 0);
    const draw = (): Zone => {
      let r = rand() * total;
      for (const [z, w] of weights) if ((r -= w) < 0) return z;
      return weights[0][0];
    };
    let i = 0;
    let prev: Zone = "town";
    while (i < n) {
      const len = 60 + Math.floor(rand() * 50);
      let z: Zone;
      // start where the previous stage ended, arrive where the next one starts
      if (i === 0) z = this.stage.startZone ?? weights.reduce((m, w) => (w[1] > m[1] ? w : m))[0];
      else if (i * SEG > this.trip - 350) z = this.stage.endZone ?? "town";
      else {
        // a different zone each time when the stage has more than one
        let tries = 0;
        do z = draw();
        while (z === prev && weights.length > 1 && ++tries < 12);
      }
      prev = z;
      for (let k = 0; k < len && i < n; k++, i++) {
        // the sea is always on the left (Pacific side), the right side stays wooded
        this.zoneL[i] = z;
        this.zoneR[i] = z === "coast" ? "forest" : z;
      }
    }
  }


  /** Box-blurred zone weights, so landscapes melt into each other over ~100 m. */
  private zoneMix(zones: Zone[]): Float32Array {
    const { n } = this;
    const out = new Float32Array(n * ZONES.length);
    const W = 10;
    ZONES.forEach((z, k) => {
      let sum = 0;
      const at = (i: number) => (zones[Math.min(n - 1, Math.max(0, i))] === z ? 1 : 0);
      for (let i = -W; i <= W; i++) sum += at(i);
      for (let i = 0; i < n; i++) {
        out[k * n + i] = sum / (2 * W + 1);
        sum += at(i + W + 1) - at(i - W);
      }
    });
    return out;
  }

  /** Brings the road down to sea level where the coast is, and finds the open side. */
  private flattenCoast(): void {
    const { n } = this;
    const m = new Float32Array(n);
    let sx = 0;
    let sz = 0;
    for (let i = 0; i < n; i++) {
      if (this.zoneL[i] !== "coast") continue;
      m[i] = 1;
      sx -= Math.cos(this.h[i]);
      sz -= Math.sin(this.h[i]);
    }
    if (!sx && !sz) return;
    this.seaAngle = Math.atan2(sx, -sz);
    const W = 60;
    const soft = new Float32Array(n);
    // widen, then blur
    for (let i = 0; i < n; i++) {
      let s = 0;
      for (let k = -W; k <= W; k += 3) {
        const j = Math.min(n - 1, Math.max(0, i + k));
        s += m[j] || m[Math.min(n - 1, j + 20)] || m[Math.max(0, j - 20)] ? 1 : 0;
      }
      soft[i] = s / 41;
    }
    // two running averages: no steps left in the slope
    for (let pass = 0; pass < 2; pass++) {
      const src = soft.slice();
      const at = (i: number) => src[Math.min(n - 1, Math.max(0, i))];
      let sum = 0;
      for (let k = -24; k <= 24; k++) sum += at(k);
      for (let i = 0; i < n; i++) {
        soft[i] = sum / 49;
        sum += at(i + 25) - at(i - 24);
      }
    }
    for (let i = 0; i < n; i++) {
      const t = Math.min(1, soft[i] * 1.6);
      this.y[i] *= 1 - t * t * (3 - 2 * t);
    }
  }

  /** Height of the land `d` metres to one side, relative to the road. */
  private profile(zone: Zone, left: boolean, d: number, s: number): number {
    const nz = this.noise(s / 260 + (left ? 0 : 50), d / 210);
    const nf = this.noise(s / 46 + (left ? 9 : 70), d / 38) - 0.5;
    const ramp = (a: number, b: number) => {
      const t = Math.min(1, Math.max(0, (d - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const base = ramp(8.8, 11.5);
    switch (zone) {
      case "fields":
        return -1.0 * base + ramp(110, 420) * (6 + nz * 46) + nf * ramp(100, 160) * 5;
      case "town":
        return -0.35 * base + ramp(130, 520) * nz * 40;
      case "forest":
        return base * 0.5 + ramp(11, 150) * (12 + nz * 24) + ramp(130, 520) * (20 + nz * 80) + nf * ramp(12, 40) * 5;
      case "mountain":
        return ramp(10.4, 12.3) * 2.5 + ramp(11.5, 130) * (30 + nz * 44) + ramp(100, 460) * (30 + nz * 130) + nf * ramp(13, 40) * 9;
      case "coast":
        if (!left) return base * 0.5 + ramp(11, 150) * (10 + nz * 26) + ramp(130, 520) * (20 + nz * 80) + nf * ramp(12, 40) * 5;
        return -0.8 * base - ramp(12, 31) * 4.4 - ramp(29, 60) * 5 + nf * ramp(14, 20) * 0.5;
    }
  }

  private land(i: number, left: boolean, d: number): number {
    const m = this.mix[left ? 0 : 1];
    let h = 0;
    for (let k = 0; k < ZONES.length; k++) {
      const w = m[k * this.n + i];
      if (w > 0) h += w * this.profile(ZONES[k], left, d, i * SEG);
    }
    return h;
  }

  private buildTerrainOffsets(): void {
    const { n } = this;
    const yards = this.yards();
    for (let i = 0; i < n; i++) {
      const s = i * SEG;
      // level ground on the right for the depot yards (fading in and out)
      const gap = Math.min(...yards.map(([a, b]) => (s < a ? a - s : s > b ? s - b : 0)));
      const yard = Math.max(0, 1 - gap / 40);
      for (let k = 0; k < ND; k++) {
        const skirt = k === ND - 1 ? 5 : 0;
        this.off[i * NC + (ND - 1 - k)] = this.land(i, true, D[k]) - skirt;
        let r = this.land(i, false, D[k]);
        if (yard > 0) r += (-0.05 - r) * yard * Math.min(1, Math.max(0, (75 - D[k]) / 25));
        this.off[i * NC + ND + k] = r - skirt;
      }
    }
  }

  /** Arc-length spans of the two depot yards (right side of the road). */
  yards(): [number, number][] {
    return [
      [DEPART_S - 30, DEPART_S + 95],
      [this.trip + 10, this.arriveS + 30],
    ];
  }

  /** Inside a depot yard (on the right side)? */
  inYard(s: number, margin = 0): boolean {
    return this.yards().some(([a, b]) => s > a - margin && s < b + margin);
  }

  /** Lateral position on the drive out of the departure shed onto the right lane. */
  departLat(s: number): number {
    const t = Math.min(1, Math.max(0, (s - (DEPART_S + 18)) / 60));
    return DEPOT_LAT + (LANES[3] - DEPOT_LAT) * t * t * (3 - 2 * t);
  }

  /** Lateral position on the way from the right lane into the arrival shed. */
  arriveLat(s: number): number {
    const t = Math.min(1, Math.max(0, (s - (this.trip + 18)) / 60));
    return LANES[3] + (DEPOT_LAT - LANES[3]) * t * t * (3 - 2 * t);
  }


  private buildLandmarks(): void {
    const { rand } = this;
    const { trip, stage } = this;
    for (let s = 1060; s < trip - 300; s += 1000) {
      const left = Math.max(1, Math.round(((trip - s) / trip) * stage.km));
      this.landmarks.push({ kind: "sign", s, text: [stage.to[0], stage.to[1], String(left)] });
    }
    for (let s = 620; s < trip - 400; s += 1300 + rand() * 900) {
      const side = rand() < 0.5 ? -1 : 1;
      const i = Math.floor(s / SEG);
      const z = side < 0 ? this.zoneL[i] : this.zoneR[i];
      if (z === "forest" || z === "mountain") this.landmarks.push({ kind: "torii", s, lat: side * 13.2 });
    }
    for (const f of [0.1, 0.29, 0.48, 0.61, 0.77, 0.91]) this.landmarks.push({ kind: "overpass", s: Math.round((f * trip) / SEG) * SEG });
    this.landmarks.push({ kind: "finish", s: trip });
    // the depots: leave the branch you arrived at last time, arrive at the next one
    this.landmarks.push({ kind: "depot", s: DEPART_S, text: [stage.free ? "本社" : `${stage.from[0]}営業所`, stage.from[1]] });
    this.landmarks.push({ kind: "depot", s: this.arriveS, text: [stage.free ? "支店" : `${stage.to[0]}営業所`, stage.to[1]] });
    const ads: [string, string, string, string][] = [
      ["RAMEN", "ICHIBAN - 2 km", "#c8202a", "#fff4d8"],
      ["DEKO PARTS", "CROMADOS E LUZES", "#f0c23a", "#1b1c1f"],
      ["ONSEN", "AGUAS TERMAIS", "#1f4fa8", "#ffffff"],
      ["TRUCK STOP", "COMBUSTIVEL 24H", "#2e7d4f", "#ffffff"],
      ["SUSHI", "MARE ALTA", "#f3f3ef", "#c8202a"],
    ];
    for (let i = 0; i < this.n; i += 1) {
      if (this.zoneL[i] === "fields" && rand() < 0.02) {
        const ad = ads[Math.floor(rand() * ads.length)];
        this.landmarks.push({
          kind: "billboard",
          s: i * SEG,
          lat: rand() < 0.5 || this.inYard(i * SEG, 30) ? -26 : 27,
          text: [ad[0], ad[1]],
          colors: [ad[2], ad[3]],
        });
        i += 40;
      }
    }
  }


  // --- queries --------------------------------------------------------------

  private idx(s: number): [number, number] {
    const f = s / SEG;
    let i = Math.floor(f);
    if (i < 0) i = 0;
    if (i > this.n - 2) i = this.n - 2;
    return [i, f - i];
  }

  headingAt(s: number): number {
    const [i, t] = this.idx(s);
    return this.h[i] + (this.h[i + 1] - this.h[i]) * t;
  }

  curveAt(s: number): number {
    const [i] = this.idx(s);
    return this.curve[i];
  }

  slopeAt(s: number): number {
    const [i] = this.idx(s);
    return (this.y[i + 1] - this.y[i]) / SEG;
  }

  /** World position of a point `lat` metres right of the centre line at distance `s`. */
  pos(s: number, lat: number, out: THREE.Vector3, height = 0): THREE.Vector3 {
    const [i, t] = this.idx(s);
    const h = this.h[i] + (this.h[i + 1] - this.h[i]) * t;
    const cx = this.x[i] + (this.x[i + 1] - this.x[i]) * t;
    const cy = this.y[i] + (this.y[i + 1] - this.y[i]) * t;
    const cz = this.z[i] + (this.z[i + 1] - this.z[i]) * t;
    return out.set(cx + Math.cos(h) * lat, cy + height, cz + Math.sin(h) * lat);
  }

  /** False where the viaduct runs inside a hill (a tunnel). */
  viaductOpen(s: number): boolean {
    const i = Math.min(this.n - 2, Math.max(0, Math.floor(s / SEG)));
    return this.groundOffset(i, VIADUCT_LAT) < DECK_H - 1.2;
  }


  /** Terrain height relative to the road at segment i and lateral offset lat. */
  groundOffset(i: number, lat: number): number {
    const d = Math.abs(lat);
    if (d <= D[0]) return 0;
    const row = i * NC;
    const at = (k: number) => this.off[row + (lat < 0 ? ND - 1 - k : ND + k)];
    if (d >= D[ND - 2]) return this.land(i, lat < 0, d);
    let k = 0;
    while (d > D[k + 1]) k++;
    return at(k) + ((at(k + 1) - at(k)) * (d - D[k])) / (D[k + 1] - D[k]);
  }

  /** Town or fields with a local street on this side (needs a few segments of the same zone). */
  streetZone(i: number, side: number): Zone | null {
    if (i < 0 || i >= this.n) return null;
    const zones = side < 0 ? this.zoneL : this.zoneR;
    const z = zones[i];
    if (side > 0 && this.inYard(i * SEG, 15)) return null;
    if (z !== "town" && z !== "fields") return null;
    // fade out where the terrain starts to climb into the next zone
    for (const k of [-4, 4]) {
      const j = i + k;
      if (j >= 0 && j < this.n && zones[j] !== z && zones[j] !== "town" && zones[j] !== "fields") return null;
    }
    return z;
  }

  private poleZone(i: number, side: number): boolean {
    if (i < 0 || i >= this.n) return false;
    const z = side < 0 ? this.zoneL[i] : this.zoneR[i];
    if (side > 0 && this.inYard(i * SEG, 10)) return false;
    return z === "town" || z === "fields";
  }

  /** Share of a zone at segment i on one side. */
  private share(i: number, left: boolean, z: Zone): number {
    return this.mix[left ? 0 : 1][ZONES.indexOf(z) * this.n + i];
  }

  // --- mesh building --------------------------------------------------------

  /** Builds the scenery in chunks so off-screen parts can be hidden. */
  buildChunks(): Chunk[] {
    const out: Chunk[] = [];
    for (let i0 = 0; i0 < this.n - 1; i0 += CHUNK) out.push(this.buildChunk(i0, Math.min(i0 + CHUNK, this.n - 1)));
    return out;
  }

  /** Surface mix (grass, forest floor, soil, sand) and tint at a terrain vertex. */
  private cover(i: number, left: boolean, d: number, out: { w: number[]; c: THREE.Color }): void {
    const T = TINT[this.stage.season];
    const f = this.share(i, left, "forest") + (left ? 0 : this.share(i, left, "coast"));
    const mt = this.share(i, left, "mountain");
    const sea = left ? this.share(i, left, "coast") : 0;
    const n = this.noise(i / 9 + (left ? 0 : 33), d / 14);
    const wood = Math.min(1, Math.max(0, (d - 13 + n * 6) / 10)) * Math.min(1, f + mt);
    const sand = sea * Math.min(1, Math.max(0, (d - 11.5) / 4));
    out.w[1] = wood * (1 - sand);
    out.w[3] = sand;
    out.w[2] = 0;
    out.w[0] = Math.max(0, 1 - out.w[1] - sand);
    const far = Math.min(1, Math.max(0, (d - 60) / 40));
    out.c.setHex(T.grass).lerp(tc.setHex(T.dry), n * 0.75);
    out.c.lerp(tc.setHex(T.litter).lerp(tc2.setHex(T.canopy), far), out.w[1]);
    if (sand > 0) out.c.lerp(tc.setHex(d > 26 ? 0x77684f : 0xbfa985), sand);
  }

  private buildChunk(i0: number, i1: number): Chunk {
    const group = new THREE.Group();
    const near = new THREE.Group();
    const far = new THREE.Group();
    group.add(near, far);
    const v = new THREE.Vector3();
    const col = new THREE.Color();
    const rand = mulberry32(this.stage.seed * 31 + i0 * 7 + 3);
    const season = this.stage.season;
    const night = this.night;

    // --- terrain ribbon ---
    {
      const pos: number[] = [];
      const colors: number[] = [];
      const splat: number[] = [];
      const road: number[] = [];
      const nrm: number[] = [];
      const idx: number[] = [];
      const c = { w: [0, 0, 0, 0], c: new THREE.Color() };
      const nv = new THREE.Vector3();
      for (let i = i0; i <= i1; i++) {
        const cs = Math.cos(this.h[i]);
        const sn = Math.sin(this.h[i]);
        const ip = Math.min(this.n - 1, i + 1);
        const im = Math.max(0, i - 1);
        for (let k = 0; k < NC; k++) {
          const left = k < ND;
          const kd = left ? ND - 1 - k : k - ND;
          const lat = left ? -D[kd] : D[kd];
          const o = this.off[i * NC + k];
          pos.push(this.x[i] + cs * lat, this.y[i] + o, this.z[i] + sn * lat);
          road.push(lat, i * SEG);
          this.cover(i, left, D[kd], c);
          splat.push(...c.w);
          colors.push(c.c.r, c.c.g, c.c.b);
          // normal from the height differences across and along the road
          const ka = left ? Math.max(0, k - 1) : Math.max(ND, k - 1);
          const kb = left ? Math.min(ND - 1, k + 1) : Math.min(NC - 1, k + 1);
          const la = left ? -D[ND - 1 - ka] : D[ka - ND];
          const lb = left ? -D[ND - 1 - kb] : D[kb - ND];
          const dl = (this.off[i * NC + kb] - this.off[i * NC + ka]) / (lb - la);
          const ds = (this.y[ip] + this.off[ip * NC + k] - this.y[im] - this.off[im * NC + k]) / ((ip - im) * SEG);
          // along = (sin h, 0, -cos h), across = (cos h, 0, sin h)
          nv.set(-dl * cs - ds * sn, 1, -dl * sn + ds * cs).normalize();
          nrm.push(nv.x, nv.y, nv.z);
        }
      }
      for (let i = 0; i < i1 - i0; i++) {
        for (let k = 0; k < NC - 1; k++) {
          if (k === ND - 1) continue; // the road goes here
          const a = i * NC + k;
          idx.push(a, a + 1, a + NC + 1, a, a + NC + 1, a + NC);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      g.setAttribute("splat", new THREE.Float32BufferAttribute(splat, 4));
      g.setAttribute("road", new THREE.Float32BufferAttribute(road, 2));
      g.setIndex(idx);
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, terrainMat);
      m.receiveShadow = true;
      group.add(m);
    }

    // --- carriageway ---
    {
      const lats = [-9, -7.2, -3.6, 0, 3.6, 7.2, 9];
      const pos: number[] = [];
      const road: number[] = [];
      const nrm: number[] = [];
      const idx: number[] = [];
      for (let i = i0; i <= i1; i++) {
        const sl = this.slopeAt(Math.min(this.n - 2, i) * SEG);
        for (const lat of lats) {
          pos.push(this.x[i] + Math.cos(this.h[i]) * lat, this.y[i], this.z[i] + Math.sin(this.h[i]) * lat);
          nrm.push(-sl * Math.sin(this.h[i]), 1, sl * Math.cos(this.h[i]));
          road.push(lat, i * SEG);
        }
      }
      const M = lats.length;
      for (let i = 0; i < i1 - i0; i++) for (let k = 0; k < M - 1; k++) {
        const a = i * M + k;
        idx.push(a, a + 1, a + M + 1, a, a + M + 1, a + M);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
      g.setAttribute("road", new THREE.Float32BufferAttribute(road, 2));
      g.setIndex(idx);
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, roadMat);
      m.receiveShadow = true;
      group.add(m);
    }

    // --- flat patches laid over the terrain: streets, yards, lots, fields ---
    const flat = { p: [] as number[], c: [] as number[], t: [] as number[], r: [] as number[] };
    const wet = { p: [] as number[] };
    const lp: number[] = [];
    const pt = (s: number, lat: number, lift: number) => {
      const i = Math.min(this.n - 2, Math.max(0, Math.floor(s / SEG)));
      const t = Math.min(1, Math.max(0, s / SEG - i));
      const g = this.groundOffset(i, lat) * (1 - t) + this.groundOffset(i + 1, lat) * t;
      return this.pos(s, lat, v, g + lift).toArray();
    };
    /** Patch between arc positions sa..sb, `d0`..`d1` metres out on one side. */
    const patch = (side: number, sa: number, sb: number, d0: number, d1: number, lift: number, tile: Tile, color: number, water = false) => {
      col.setHex(color);
      const [la, lb] = side > 0 ? [d0, d1] : [-d1, -d0];
      const nl = Math.max(1, Math.ceil((lb - la) / 5));
      const ns = Math.max(1, Math.round((sb - sa) / SEG));
      for (let q = 0; q < ns; q++) {
        const s0 = sa + ((sb - sa) * q) / ns;
        const s1 = sa + ((sb - sa) * (q + 1)) / ns;
        for (let k = 0; k < nl; k++) {
          const a0 = la + ((lb - la) * k) / nl;
          const a1 = la + ((lb - la) * (k + 1)) / nl;
          const p1 = pt(s0, a0, lift);
          const p2 = pt(s0, a1, lift);
          const p3 = pt(s1, a1, lift);
          const p4 = pt(s1, a0, lift);
          if (water) {
            wet.p.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
            continue;
          }
          flat.p.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
          flat.r.push(a0, s0, a1, s0, a1, s1, a0, s0, a1, s1, a0, s1);
          for (let z = 0; z < 6; z++) {
            flat.c.push(col.r, col.g, col.b);
            flat.t.push(tile + 1);
          }
        }
      }
    };
    const mark = (side: number, sa: number, sb: number, d: number, w: number, lift = 0.1) => {
      const lat = side * d;
      const p1 = pt(sa, lat - w, lift);
      const p2 = pt(sa, lat + w, lift);
      const p3 = pt(sb, lat + w, lift);
      const p4 = pt(sb, lat - w, lift);
      lp.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
    };

    // --- instances ---
    type Item = { m: THREE.Matrix4; c: number };
    const solid = new Map<THREE.BufferGeometry, { mat: THREE.Material; cast: boolean; list: Item[] }>();
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, m: THREE.Matrix4, c = 1, cast = true) => {
      let e = solid.get(geo);
      if (!e) solid.set(geo, (e = { mat, cast, list: [] }));
      e.list.push({ m, c });
    };
    const plants = new Map<PlantName, Item[]>();
    const distant = new Map<PlantName, Item[]>();
    const small = new Map<PlantName, Item[]>();
    const put = (map: Map<PlantName, Item[]>, name: PlantName, m: THREE.Matrix4, c = 1) => {
      let l = map.get(name);
      if (!l) map.set(name, (l = []));
      l.push({ m, c });
    };
    const dummy = new THREE.Object3D();
    dummy.rotation.order = "YXZ";
    const place = (s: number, lat: number, yaw = 0, sx = 1, sy = 1, sz = 1, lift = 0) => {
      const i = Math.min(this.n - 2, Math.max(0, Math.floor(s / SEG)));
      const t = Math.min(1, Math.max(0, s / SEG - i));
      const g = this.groundOffset(i, lat) * (1 - t) + this.groundOffset(i + 1, lat) * t;
      this.pos(s, lat, dummy.position, g + lift);
      dummy.rotation.set(0, -this.headingAt(s) + yaw, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      return dummy.matrix.clone();
    };
    /** Piece following the road's slope, stretched to one segment. */
    const along = (s: number, lat: number, height: number) => {
      this.pos(s + SEG / 2, lat, dummy.position, height);
      dummy.rotation.set(Math.atan(this.slopeAt(s)), -this.headingAt(s + SEG / 2), 0);
      dummy.scale.set(1, 1, SEG + 0.06);
      dummy.updateMatrix();
      return dummy.matrix.clone();
    };
    const build = (b: Building, m: THREE.Matrix4, c = 1) => {
      for (const p of b.parts) add(p.geo, p.mat, m, p.mat === wallMat ? c : 1, p.shadow);
    };
    const tree = (name: PlantName, s: number, lat: number, scale = 1, c = 0.9 + rand() * 0.2) => {
      put(plants, name, place(s, lat, rand() * 6.28, scale, scale * (0.92 + rand() * 0.2), scale), c);
    };
    const pickP = (names: readonly PlantName[]) => names[Math.floor(rand() * names.length)];
    // a few species and house models per chunk keep the number of draw calls low
    const some = <X,>(list: X[], n: number) => {
      const l = [...list];
      const out: X[] = [];
      while (out.length < n && l.length) out.push(...l.splice(Math.floor(rand() * l.length), 1));
      return out;
    };
    const wild: PlantName[] = season === "autumn" ? some<PlantName>(["maple1", "maple2", "ginkgo1", "broad2", "maple1"], 3) : some<PlantName>(["broad1", "broad2", "broad3"], 2);
    const cedars = some<PlantName>(["cedar1", "cedar2", "cedar3"], 2);
    const blossoms: PlantName[] = season === "spring" ? some<PlantName>(["sakura1", "sakura2", "sakura3"], 2) : season === "summer" ? ["broad3", "broad1"] : ["ginkgo1", "maple1"];
    const shrubs = some<PlantName>(["shrub1", "shrub2", "shrub3"], 2);
    const pines = some<PlantName>(["pine1", "pine2"], 2);
    const houses = [...some(city.oldHouses, this.urban > 0.6 ? 1 : 2), ...some(city.newHouses, 2)];
    const shops = some(city.shops, 2);
    const flats = some(city.apartments, 1);
    const towers = some(city.towers, 1);
    const wires: number[] = [];
    const pools: THREE.Matrix4[] = [];

    const lamp = (s: number, side: number) => {
      const m = place(s, side * 9.55, side > 0 ? 0 : Math.PI);
      add(roadLamp, steelMat, m, 1, false);
      add(lampPanel, night ? lampOn : lampOff, m, 1, false);
      if (night) pools.push(place(s, side * (9.55 + LAMP_HEAD.x), 0, 1, 1, 1, 0.05));
    };

    for (let i = i0; i < i1; i++) {
      const s = i * SEG;
      for (const side of [-1, 1]) {
        // the right-hand rail opens where the driveways to the depots are
        if (side > 0 && this.inYard(s)) continue;
        add(railPiece, steelMat, along(s, side * RAIL_LAT, 0), 1, false);
        for (const q of [0, SEG / 2]) add(railPost, steelMat, place(s + q, side * (RAIL_LAT + 0.1)), 1, false);
        if (i % 4 === 0) add(reflector, vertexMat, place(s, side * (RAIL_LAT + 0.1)), 1, false);
      }
      // Shinkansen viaduct
      if (this.viaductOpen(s)) {
        add(viaductDeck, vertexMat, along(s, VIADUCT_LAT, DECK_H));
        const g = this.groundOffset(i, VIADUCT_LAT);
        if (i % 5 === 0 && g < DECK_H - 3) {
          add(viaductPier, vertexMat, place(s, VIADUCT_LAT, 0, 1, DECK_H - g - 1.4, 1));
          add(viaductCap, vertexMat, place(s, VIADUCT_LAT, 0, 1, 1, 1, DECK_H - g));
        }
        if (i % 9 === 4) add(viaductMast, steelMat, place(s, VIADUCT_LAT, 0, 1, 1, 1, DECK_H - g), 1, false);
      }
      if (i > 0 && this.viaductOpen(s) !== this.viaductOpen(s - SEG)) {
        add(tunnelPortal, vertexMat, place(s, VIADUCT_LAT, 0, 1, 1, 1, DECK_H - this.groundOffset(i, VIADUCT_LAT) - 0.6));
      }

      for (const side of [-1, 1]) {
        const left = side < 0;
        const zone = left ? this.zoneL[i] : this.zoneR[i];
        const yard = !left && this.inYard(s);
        if (yard) {
          // concrete yard from the road edge to behind the shed
          patch(side, s, s + SEG, 8.9, 37, 0.07, Tile.Concrete, 0x8a8983);
          if (i % 2 === 0) mark(side, s + 0.5, s + SEG - 0.5, 16, 0.07);
          continue;
        }
        if (side > 0 && this.inYard(s, 8)) continue;
        const sea = zone === "coast" && left;
        const st = this.streetZone(i, side);
        const under = (d: number) => left && Math.abs(d + VIADUCT_LAT) < 8.5;

        // verge: grass tufts, wild flowers, pampas grass
        if (!sea) {
          const span = st ? 2.6 : 16;
          const count = Math.round((st ? 4 : 15) * this.plants);
          for (let k = 0; k < count; k++) {
            const d = 9.3 + Math.pow(rand(), 1.9) * span;
            const r = rand();
            const name: PlantName = season === "autumn" && r < 0.12 && !st ? "susuki" : season !== "autumn" && r < 0.14 ? "flowers1" : r < 0.6 ? "grass1" : "grass2";
            const sc = name === "susuki" ? 0.8 + rand() * 0.4 : 0.6 + rand() * 0.6;
            put(small, name, place(s + rand() * SEG, side * d, rand() * 6, sc, sc, sc), 0.85 + rand() * 0.25);
          }
        }

        if (sea) {
          // beach pines, tetrapods along the shore, boats
          if (rand() < 0.3) tree(pickP(pines), s + rand() * SEG, -(12 + rand() * 4), 0.7 + rand() * 0.45);
          if (rand() < 0.5 * this.plants) put(small, "grass2", place(s + rand() * SEG, -(9.6 + rand() * 4), rand() * 6, 0.8, 0.8, 0.8), 1);
          if ((i >> 4) % 3 === 1) {
            for (let k = 0; k < 4; k++) add(tetrapod, vertexMat, place(s + rand() * SEG, -(26 + rand() * 4.5), rand() * 6, 1, 1, 1, 0.35 + rand() * 0.5), 0.8 + rand() * 0.3);
          }
          const r = rand();
          const afloat = (d: number) => SEA - this.groundOffset(i, -d) - this.y[i];
          if (r < 0.028) {
            const d = 60 + rand() * 120;
            add(boat, vertexMat, place(s, -d, rand() * 6, 1, 1, 1, afloat(d)));
          } else if (r < 0.033) add(cargoShip, vertexMat, place(s, -380 - rand() * 160, rand() < 0.5 ? 0.2 : 3.3, 1, 1, 1, afloat(450)), 1, false);
          continue;
        }

        // woods
        const wood = zone === "forest" || zone === "mountain" || (zone === "coast" && !left);
        if (wood) {
          let count = Math.floor(1.7 + rand());
          while (count-- > 0) {
            const d = 14 + Math.pow(rand(), 1.2) * 52;
            if (under(d)) continue;
            const r = rand();
            const ss = s + rand() * SEG;
            // plantations of cedar in blocks, mixed woods between them
            const block = this.noise(s / 70 + (left ? 5 : 25), d / 60) > (zone === "mountain" ? 0.45 : 0.55);
            const name = block && r < 0.9 ? pickP(cedars) : r < 0.12 ? pickP(pines) : pickP(wild);
            if (name.startsWith("cedar")) {
              const sc = 0.95 + rand() * 0.4;
              put(plants, name, place(ss, side * d, rand() * 6.28, sc * 1.35, sc * 0.95, sc * 1.35), 0.95 + rand() * 0.25);
            } else tree(name, ss, side * d, 0.85 + rand() * 0.5);
          }
          if (rand() < 0.5) tree(pickP(shrubs), s + rand() * SEG, side * (11.6 + rand() * 5), 0.8 + rand() * 0.6);
          if (zone === "forest" && Math.floor(i / 9) % 7 === 2) for (let k = 0; k < 2; k++) tree("bamboo1", s + rand() * SEG, side * (13.5 + rand() * 9), 0.9 + rand() * 0.3);
          for (let k = 0; k < 2; k++) {
            const d = 66 + rand() * 80;
            put(distant, rand() < 0.5 ? cedars[0] : wild[0], place(s + rand() * SEG, side * d, 0, 1.1 + rand() * 0.4, 1.1 + rand() * 0.5, 1.1), 0.8 + rand() * 0.25);
          }
        } else if (rand() < 0.35) {
          // clumps of trees at the far edge of the plain
          const d = 100 + rand() * 50;
          for (let k = 0; k < 3; k++) put(distant, rand() < 0.6 ? wild[0] : cedars[0], place(s + rand() * 9, side * (d + rand() * 8), 0, 1 + rand() * 0.4, 1 + rand() * 0.4, 1), 0.8 + rand() * 0.3);
        }
        if (zone === "mountain") {
          // retaining wall at the foot of the cutting
          if (this.share(i, left, "mountain") > 0.95 && Math.floor(i / 16) % 3 !== 2) add(cutWall, vertexMat, along(s, side * 10.7, 0));
          else if (rand() < 0.2) {
            const sc = 0.7 + rand() * 1.6;
            add(rockGeo, vertexMat, place(s, side * (11.5 + rand() * 5), rand() * 6, sc, sc * 0.8, sc), 0.8 + rand() * 0.3);
          }
        }
        if (this.poleZone(i, side) && i % POLE_EVERY === 0) {
          add(pole, vertexMat, place(s, side * POLE_LAT), 1);
          if (this.poleZone(i + POLE_EVERY, side)) this.addWires(wires, i, side);
        }
        if (zone === "town" ? i % 8 === 3 : night && i % 12 === 3) lamp(s, side);
        if (st === "town") this.town(i, side, { patch, mark, place, add, build, tree, put, rand, houses, shops, flats, towers, blossoms, wild, shrubs, small, distant });
        else if (st === "fields") this.fields(i, side, { patch, place, add, build, tree, put, rand, houses, blossoms, wild, shrubs, small });
      }
    }

    // --- flush ---
    const inst = (parent: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.Material, list: Item[], cast: boolean, tint: boolean, depth?: THREE.Material) => {
      const m = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((t, k) => {
        m.setMatrixAt(k, t.m);
        if (tint) m.setColorAt(k, col.setRGB(t.c, t.c, t.c));
      });
      m.computeBoundingSphere();
      m.castShadow = cast;
      m.receiveShadow = true;
      if (depth) m.customDepthMaterial = depth;
      parent.add(m);
    };
    for (const [geo, e] of solid) inst(group, geo, e.mat, e.list, e.cast, e.list.some((x) => x.c !== 1));
    for (const [name, list] of plants) {
      const p = plant(name);
      inst(near, p.geo, p.mat, list, true, true, p.depth);
      inst(far, p.far, p.mat, list, false, true);
    }
    for (const [name, list] of distant) inst(group, plant(name).far, plant(name).mat, list, false, true);
    for (const [name, list] of small) inst(near, plant(name).geo, plant(name).mat, list, false, true);
    if (flat.p.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(flat.p, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(flat.c, 3));
      g.setAttribute("tile", new THREE.Float32BufferAttribute(flat.t, 1));
      g.setAttribute("road", new THREE.Float32BufferAttribute(flat.r, 2));
      g.computeVertexNormals();
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, flatMat);
      m.receiveShadow = true;
      group.add(m);
    }
    if (wet.p.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(wet.p, 3));
      g.computeVertexNormals();
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, paddyMat);
      m.receiveShadow = true;
      group.add(m);
    }
    if (lp.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
      g.computeVertexNormals();
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, lineMat);
      m.receiveShadow = true;
      group.add(m);
    }
    if (wires.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(wires, 3));
      g.computeBoundingSphere();
      group.add(new THREE.LineSegments(g, wireMat));
    }
    if (pools.length) {
      const m = new THREE.InstancedMesh(poolGeo, poolMat, pools.length);
      pools.forEach((x, k) => m.setMatrixAt(k, x));
      m.computeBoundingSphere();
      m.renderOrder = 2;
      group.add(m);
    }
    for (const lm of this.landmarks) if (lm.s >= i0 * SEG && lm.s < i1 * SEG) group.add(this.buildLandmark(lm));
    group.matrixAutoUpdate = near.matrixAutoUpdate = far.matrixAutoUpdate = false;
    return { group, near, far, s0: i0 * SEG, s1: i1 * SEG };
  }

  /** One segment of town: streets, pavements, and the lots whose centre falls in it. */
  private town(i: number, side: number, k: TownKit): void {
    const s = i * SEG;
    const e = s + SEG;
    const { rand } = k;
    const phase = (((i - CROSS_AT) % CROSS_EVERY) + CROSS_EVERY) % CROSS_EVERY;
    const PAVE = 0xa5a197;
    const ASPH = 0x4a4b4d;
    k.patch(side, s, e, STREET.walkIn, STREET.roadIn, 0.13, Tile.Paving, PAVE);
    k.patch(side, s, e, STREET.roadIn, STREET.roadOut, 0.07, Tile.Asphalt, ASPH);
    k.patch(side, s, e, STREET.roadOut, STREET.walkOut, 0.13, Tile.Paving, PAVE);
    k.patch(side, s, e, STREET.backIn - 1.2, STREET.backIn, 0.12, Tile.Concrete, 0x9d9a92);
    k.patch(side, s, e, STREET.backIn, STREET.backOut, 0.07, Tile.Asphalt, ASPH);
    k.patch(side, s, e, STREET.backOut, STREET.backOut + 1.2, 0.12, Tile.Concrete, 0x9d9a92);
    if (i % 2 === 0) k.mark(side, s + 0.5, e - 0.5, (STREET.roadIn + STREET.roadOut) / 2, 0.06);
    for (const d of [STREET.roadIn + 0.25, STREET.roadOut - 0.25]) k.mark(side, s, e, d, 0.05);
    const facing = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    if (phase === 0) {
      k.patch(side, s, e, STREET.walkOut, STREET.backIn - 1.2, 0.075, Tile.Asphalt, ASPH);
      k.patch(side, s, e, STREET.backOut + 1.2, 92, 0.075, Tile.Asphalt, ASPH);
      // zebra crossing and a convex mirror at the corner
      for (let q = 0; q < 6; q++) k.mark(side, s + 0.3 + q * 0.8, s + 0.7 + q * 0.8, STREET.walkOut + 1.3, 1.1, 0.11);
      k.add(mirror, vertexMat, k.place(s - 0.4, side * (STREET.walkOut + 0.4), facing + 0.6));
      return;
    }
    // what stands on this block is decided once per block, so big sites get several lots
    const block = Math.floor((i - CROSS_AT) / CROSS_EVERY);
    const r = mulberry32(block * 97 + (side > 0 ? 13 : 57) + this.stage.seed);
    const kind = r();
    const kindB = r();
    const s0 = (block * CROSS_EVERY + CROSS_AT) * SEG;
    const here = (x: number) => s0 + x >= s && s0 + x < e;
    const tone = () => 0.86 + rand() * 0.2;
    // row A, on the frontage road
    k.patch(side, s, e, STREET.walkOut, STREET.backIn - 1.2, 0.05, rand() < 0.5 ? Tile.Gravel : Tile.Concrete, 0x8d887c);
    if (kind < 0.13 && here(LOTS[1])) k.build(city.konbini, k.place(s0 + LOTS[1] + 1, side * (STREET.walkOut + 0.4), facing));
    else if (kind >= 0.13 && kind < 0.21 && here(LOTS[1])) k.build(city.fuel, k.place(s0 + LOTS[1] + 2, side * (STREET.walkOut + 0.4), facing));
    const bigLots = kind < 0.21 ? 3 : 0;
    LOTS.forEach((x, j) => {
      if (j < bigLots || !here(x)) return;
      const c = s0 + x;
      if (rand() < 0.2 + this.urban * 0.5) {
        k.build(k.shops[Math.floor(rand() * k.shops.length)], k.place(c, side * (STREET.walkOut + 0.5), facing), tone());
        if (rand() < 0.5) k.add(vending, vertexMat, k.place(c + 4.9, side * (STREET.walkOut + 0.7), facing));
      } else {
        k.build(k.houses[Math.floor(rand() * k.houses.length)], k.place(c, side * (STREET.walkOut + 2.1), facing), tone());
        for (const dz of [-3.6, 3.9]) k.add(blockWall, vertexMat, k.place(c + dz, side * (STREET.walkOut + 0.3), 0, 1, 1, dz < 0 ? 3.4 : 2.9));
        for (const dz of [-3.4, 3.2]) if (rand() < 0.7) k.tree(k.shrubs[Math.floor(rand() * k.shrubs.length)], c + dz, side * (STREET.walkOut + 1.15), 0.55 + rand() * 0.25);
      }
    });
    // row B, on the back street
    k.patch(side, s, e, STREET.backOut + 1.2, 64, 0.05, rand() < 0.5 ? Tile.Gravel : Tile.Concrete, 0x8d887c);
    const front = side * (STREET.backOut + 1.7);
    if (kindB < 0.18 + this.urban * 0.25) {
      if (here(LOTS[1])) k.build(k.flats[0], k.place(s0 + LOTS[1], front, facing), tone());
      if (here(LOTS[3])) k.build(k.flats[0], k.place(s0 + LOTS[3] + 1, front, facing), tone());
    } else if (kindB < 0.2 + this.urban * 0.62) {
      if (here(LOTS[0])) k.build(k.towers[0], k.place(s0 + LOTS[0] + 4, front, facing), tone());
      if (here(LOTS[3])) k.build(k.towers[0], k.place(s0 + LOTS[3], front, facing + Math.PI * 2), tone());
    } else if (kindB > 0.93) {
      if (here(LOTS[2])) k.build(city.warehouses[block % 3 < 0 ? 0 : block % 3], k.place(s0 + LOTS[2], front, facing), tone());
    } else {
      for (const x of LOTS) if (here(x)) k.build(k.houses[Math.floor(rand() * k.houses.length)], k.place(s0 + x, side * (STREET.backOut + 2.6), facing), tone());
    }
    // skyline and roofs further back
    if (phase % 3 === 1) {
      const d = 74 + rand() * 40;
      if (rand() < 0.25 + this.urban * 0.6) k.build(rand() < 0.5 ? k.towers[0] : k.flats[0], k.place(s, side * d, facing), tone());
      else for (let q = 0; q < 2; q++) k.build(k.houses[q % k.houses.length], k.place(s + q * 3, side * (72 + q * 17 + rand() * 4), facing + (rand() < 0.5 ? 0 : Math.PI)), tone());
    }
    if (rand() < 0.3) k.put(k.distant, k.wild[0], k.place(s, side * (66 + rand() * 60), 0, 0.8, 0.8, 0.8), 0.9);
    // street trees on the inner pavement
    if (i % 3 === 1) k.tree(k.blossoms[0], s + 2.5, side * (STREET.walkIn - 1.6), 0.62 + rand() * 0.15);
  }

  /** One segment of farmland: a farm road, and parcels between the farm tracks. */
  private fields(i: number, side: number, k: FieldKit): void {
    const s = i * SEG;
    const e = s + SEG;
    const { rand } = k;
    const { season, tea } = this.stage;
    const T = TINT[season];
    const phase = (((i - CROSS_AT) % CROSS_EVERY) + CROSS_EVERY) % CROSS_EVERY;
    const roadOut = STREET.roadIn + 3.6;
    k.patch(side, s, e, STREET.roadIn, roadOut, 0.06, Tile.Asphalt, 0x6a6860);
    if (phase === 0) {
      k.patch(side, s + 0.6, e - 0.6, roadOut, 104, 0.06, Tile.Dirt, 0x7c6a4e);
      return;
    }
    const block = Math.floor((i - CROSS_AT) / CROSS_EVERY);
    const half = phase <= 5 ? 0 : 1;
    // last segment of a parcel leaves a grass bank
    const end = phase === 5 || phase === 11 ? 1.2 : 0;
    const start = phase === 6 ? 0.4 : 0;
    const strips = [
      [roadOut + 1.2, 44],
      [45.6, 71],
      [72.6, 101],
    ];
    strips.forEach(([d0, d1], q) => {
      const r = mulberry32(block * 211 + half * 17 + q * 5 + (side > 0 ? 3 : 71) + this.stage.seed);
      const what = r();
      const a = s + start;
      const b = e - end;
      const near = q === 0;
      if (tea ? what < 0.8 : false) {
        // clipped tea rows following the road
        k.patch(side, a, b, d0, d1, 0.05, Tile.Dirt, 0x54462f);
        for (let d = d0 + 1; d < d1 - 0.6; d += 1.95) {
          for (let z = a + 1; z < b - 0.4; z += 2) k.put(k.small, "tea", k.place(z, side * d), 0.9 + rand() * 0.14);
        }
        return;
      }
      if (near && half === 1 && what > 0.8) {
        // farmhouse with its garden
        k.patch(side, a, b, d0, d1, 0.05, Tile.Gravel, 0x8f8870);
        if (phase === 8) {
          k.build(k.houses[0], k.place(s, side * (d0 + 5), side > 0 ? -Math.PI / 2 : Math.PI / 2), 0.95);
          k.tree(k.wild[0], s + 7, side * (d0 + 4), 0.8);
          k.tree(k.blossoms[0], s - 7.5, side * (d0 + 3), 0.8);
          k.build(city.oldHouses[4], k.place(s + 9.5, side * (d0 + 14), side > 0 ? -Math.PI / 2 : Math.PI / 2, 0.7, 0.62, 0.7), 0.9);
        }
        if (phase >= 7 && phase <= 10) for (const z of [1, 3]) k.put(k.small, "hedge", k.place(s + z, side * (d0 + 0.6)), 1);
        return;
      }
      if (what < 0.62) {
        if (season === "spring") {
          // freshly planted paddies mirror the sky
          k.patch(side, a, b, d0, d1, 0.03, Tile.Water, 0, true);
          if (near) for (let d = d0 + 0.7; d < d1; d += 1.5) for (let z = a + 0.6; z < b; z += 1.3 / this.plants) k.put(k.small, "rice", k.place(z, side * d, 0, 0.42, 0.42, 0.42), 1.1);
          return;
        }
        k.patch(side, a, b, d0, d1, near ? 0.12 : 0.5, Tile.Grass, T.rice);
        if (near) for (let d = d0 + 0.5; d < d1; d += 1.15 / this.plants) for (let z = a + 0.5; z < b; z += 1.1) k.put(k.small, "rice", k.place(z + rand() * 0.3, side * d, rand() * 6, 1, 1, 1), 0.85 + rand() * 0.3);
      } else if (what < 0.8) {
        k.patch(side, a, b, d0, d1, 0.06, Tile.Rows, 0x6d563c);
        if (near) for (let d = d0 + 0.7; d < d1; d += 1.4) for (let z = a + 0.5; z < b; z += 1.1 / this.plants) k.put(k.small, "shrub3", k.place(z, side * d, rand() * 6, 0.26, 0.3, 0.26), 1);
      } else if (what < 0.9) {
        k.patch(side, a, b, d0, d1, 0.05, Tile.Dirt, 0x7a684c);
        if (phase === 3 || phase === 9) for (let d = d0 + 3.4; d < d1 - 2; d += 6.4) k.add(greenhouse, thinMat, k.place(s + 1, side * d), 1);
      } else {
        for (let q2 = 0; q2 < 5; q2++) k.put(k.small, season === "autumn" ? "susuki" : "grass1", k.place(s + rand() * SEG, side * (d0 + rand() * (d1 - d0)), rand() * 6), 1);
      }
    });
    // grass on the banks, and a line of cherry trees or maples by the road now and then
    if (this.plants > 0.5) for (let q = 0; q < 3; q++) k.put(k.small, "grass2", k.place(s + rand() * SEG, side * (roadOut + 0.3 + rand() * 0.6), rand() * 6, 0.7, 0.6, 0.7), 1);
    if (Math.floor(i / 24) % 3 === 1 && i % 2 === 0) k.tree(k.blossoms[i % 4 ? 0 : 1], s, side * (11.4 + rand() * 0.8), 0.72 + rand() * 0.25);
  }

  /** The land beyond the road ribbon, one coarse grid for the whole stage. */
  buildLand(): THREE.Group {
    const out = new THREE.Group();
    const CELL = 34;
    const REACH = 760;
    let x0 = Infinity;
    let x1 = -Infinity;
    let z0 = Infinity;
    let z1 = -Infinity;
    for (let i = 0; i < this.n; i++) {
      x0 = Math.min(x0, this.x[i]);
      x1 = Math.max(x1, this.x[i]);
      z0 = Math.min(z0, this.z[i]);
      z1 = Math.max(z1, this.z[i]);
    }
    x0 -= REACH;
    z0 -= REACH;
    const w = Math.ceil((x1 + REACH - x0) / CELL) + 1;
    const d = Math.ceil((z1 + REACH - z0) / CELL) + 1;
    const best = new Float32Array(w * d).fill(Infinity);
    const seg = new Int32Array(w * d).fill(-1);
    const R = Math.ceil(REACH / CELL);
    for (let i = 0; i < this.n; i += 4) {
      const cx = Math.round((this.x[i] - x0) / CELL);
      const cz = Math.round((this.z[i] - z0) / CELL);
      for (let a = Math.max(0, cz - R); a <= Math.min(d - 1, cz + R); a++) {
        for (let b = Math.max(0, cx - R); b <= Math.min(w - 1, cx + R); b++) {
          const dx = x0 + b * CELL - this.x[i];
          const dz = z0 + a * CELL - this.z[i];
          const q = dx * dx + dz * dz;
          if (q < best[a * w + b]) {
            best[a * w + b] = q;
            seg[a * w + b] = i;
          }
        }
      }
    }
    const pos = new Float32Array(w * d * 3);
    const col = new Float32Array(w * d * 3);
    const splat = new Float32Array(w * d * 4);
    const road = new Float32Array(w * d * 2);
    const c = { w: [0, 0, 0, 0], c: new THREE.Color() };
    const T = TINT[this.stage.season];
    const parcels = this.stage.tea ? [0x48602c, 0x546c30, 0x6f7a44, 0x7d6d4c] : [T.rice, T.grass, T.dry, 0x7d6a4c, T.rice];
    for (let a = 0; a < d; a++) {
      for (let b = 0; b < w; b++) {
        const k = a * w + b;
        const x = x0 + b * CELL;
        const z = z0 + a * CELL;
        const i = Math.max(0, seg[k]);
        const dist = Math.sqrt(best[k]);
        const left = (x - this.x[i]) * Math.cos(this.h[i]) + (z - this.z[i]) * Math.sin(this.h[i]) < 0;
        const t = Math.min(1, Math.max(0, (dist - 200) / 420));
        let y = this.y[i] * (1 - t) + (seg[k] < 0 ? -30 : this.land(i, left, Math.max(20, dist)));
        // stay under the detailed ribbon
        if (dist < 178) y -= dist < 128 ? 7 : 1.4;
        pos.set([x, y, z], k * 3);
        this.cover(i, left, Math.max(110, dist), c);
        const plain = this.share(i, left, "fields") + this.share(i, left, "town");
        if (plain > 0.5) {
          const h = this.noise(x / 260, z / 260);
          if (h > 0.62) {
            c.w = [0, 1, 0, 0];
            c.c.setHex(T.canopy);
          } else c.c.lerp(tc.setHex(parcels[Math.abs((b * 7 + a * 13 + ((a * b) >> 2)) % parcels.length)]), 0.8);
        }
        col.set([c.c.r, c.c.g, c.c.b], k * 3);
        splat.set(c.w, k * 4);
        c.w = [0, 0, 0, 0];
        road.set([x + 20000, z], k * 2);
      }
    }
    // tiles of 16 × 16 cells so distant ones are culled
    const B = 16;
    const full = new THREE.BufferGeometry();
    full.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const all: number[] = [];
    for (let a = 0; a < d - 1; a++) for (let b = 0; b < w - 1; b++) {
      const k = a * w + b;
      all.push(k, k + w, k + 1, k + 1, k + w, k + w + 1);
    }
    full.setIndex(all);
    full.computeVertexNormals();
    full.setAttribute("color", new THREE.BufferAttribute(col, 3));
    full.setAttribute("splat", new THREE.BufferAttribute(splat, 4));
    full.setAttribute("road", new THREE.BufferAttribute(road, 2));
    for (let a0 = 0; a0 < d - 1; a0 += B) {
      for (let b0 = 0; b0 < w - 1; b0 += B) {
        const idx: number[] = [];
        const box = new THREE.Box3();
        for (let a = a0; a < Math.min(d - 1, a0 + B); a++) {
          for (let b = b0; b < Math.min(w - 1, b0 + B); b++) {
            const k = a * w + b;
            // skip what lies under the ribbon or out of reach
            const near = Math.max(best[k], best[k + 1], best[k + w], best[k + w + 1]);
            const mn = Math.min(best[k], best[k + 1], best[k + w], best[k + w + 1]);
            if (near < 95 * 95 || mn > REACH * REACH) continue;
            idx.push(k, k + w, k + 1, k + 1, k + w, k + w + 1);
            box.expandByPoint(tv.fromArray(pos, k * 3));
            box.expandByPoint(tv.fromArray(pos, (k + w + 1) * 3));
          }
        }
        if (!idx.length) continue;
        const g = new THREE.BufferGeometry();
        for (const n of ["position", "normal", "color", "splat", "road"]) g.setAttribute(n, full.getAttribute(n));
        g.setIndex(idx);
        g.boundingSphere = box.expandByScalar(30).getBoundingSphere(new THREE.Sphere());
        out.add(new THREE.Mesh(g, terrainMat));
      }
    }
    return out;
  }

  /** The sea: one big disc that follows the camera (its waves are fixed to the world). */
  buildSea(): THREE.Mesh | null {
    if (this.seaAngle === null) return null;
    const m = new THREE.Mesh(new THREE.CircleGeometry(3200, 64).rotateX(-Math.PI / 2), seaMat);
    m.position.y = SEA;
    m.receiveShadow = false;
    m.frustumCulled = false;
    return m;
  }

  /** Three sagging power lines from the pole at segment i to the next one. */
  private addWires(out: number[], i: number, side: number): void {
    const v = new THREE.Vector3();
    const j = i + POLE_EVERY;
    const lat = side * POLE_LAT;
    const g0 = this.groundOffset(i, lat);
    const g1 = this.groundOffset(Math.min(this.n - 2, j), lat);
    const STEPS = 6;
    // crossarm ends (see `pole` in models.ts): upper arm ±1.1 m at 9.0, lower ±0.7 m at 8.2
    for (const [dx, h] of [
      [-1.1, 8.95],
      [1.1, 8.95],
      [0.7, 8.15],
    ] as const) {
      let prev: number[] | null = null;
      for (let k = 0; k <= STEPS; k++) {
        const t = k / STEPS;
        const s = (i + t * POLE_EVERY) * SEG;
        const sag = Math.sin(t * Math.PI) * 0.7;
        const p = this.pos(s, lat + dx, v, g0 + (g1 - g0) * t + h - sag).toArray();
        if (prev) out.push(...prev, ...p);
        prev = p;
      }
    }
  }


  private buildLandmark(lm: Landmark): THREE.Object3D {
    const g = new THREE.Group();
    this.pos(lm.s, 0, g.position);
    g.rotation.y = -this.headingAt(lm.s);
    const b = new GeoBuilder();
    const st = new GeoBuilder();
    const flush = () => {
      for (const [k, mat] of [
        [b, vertexMat],
        [st, steelMat],
      ] as const) {
        if (k.empty) continue;
        const m = new THREE.Mesh(k.build(), mat);
        m.castShadow = true;
        m.receiveShadow = true;
        g.add(m);
      }
    };
    const panel = (tex: THREE.Texture, w: number, h: number) => {
      const m = matte({ map: tex, roughness: 0.4 });
      if (this.night) {
        m.emissive.set(0xffffff);
        m.emissiveMap = tex;
        m.emissiveIntensity = 0.55;
      }
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    };
    switch (lm.kind) {
      case "sign":
      case "finish": {
        const S = 0x9da3a6;
        for (const x of [-9.9, 9.9]) {
          st.cyl(0.2, 0.24, 7.9, 14, S, [x, 3.95, 0]);
          b.tile(Tile.Concrete).box(1.0, 0.5, 1.0, 0x9d9b94, [x, 0.2, 0]);
        }
        for (const y of [6.3, 7.7]) st.cyl(0.13, 0.13, 19.8, 12, S, [0, y, 0], [0, 0, Math.PI / 2]);
        for (let q = -9; q < 9; q += 1.5) st.cyl(0.05, 0.05, 2.05, 6, S, [q + 0.75, 7.0, 0], [0, 0, q % 3 ? 0.82 : -0.82]);
        const fin = lm.kind === "finish";
        const tex = fin ? exitSign(this.stage.to[0], this.stage.to[1], this.stage.free ? "FIM DA VIAGEM" : "FIM DA ETAPA") : guideSign(lm.text![0], lm.text![1], lm.text![2]);
        const p = panel(tex, 8.8, 3.3);
        p.position.set(fin ? 2.4 : 3.4, 7.0, 0.24);
        g.add(p);
        st.box(8.9, 3.4, 0.08, 0x868c90, [p.position.x, 7.0, 0.18]);
        break;
      }
      case "overpass": {
        const C = 0x9b9992;
        b.tile(Tile.Concrete).box(90, 0.35, 9.4, C, [0, 9.0, 0]);
        for (const z of [-3.4, -1.15, 1.15, 3.4]) b.tile(-1).box(90, 1.25, 0.35, [0x5f7d76, 0x7a8a94, 0x8a5a48][Math.floor(lm.s / 5) % 3], [0, 8.2, z]);
        b.tile(Tile.Concrete);
        for (const s of [-1, 1]) {
          b.box(90, 0.95, 0.25, 0xa9a79f, [0, 9.6, s * 4.55]);
          b.box(1.5, 0.9, 8.4, C, [s * 11.6, 7.15, 0]);
          for (const z of [-2.6, 2.6]) b.cyl(0.6, 0.6, 8.6, 20, C, [s * 11.6, 2.6, z]);
          st.box(90, 0.06, 0.06, 0x9da3a6, [0, 10.4, s * 4.55]);
        }
        for (let x = -44; x <= 44; x += 2) for (const s of [-1, 1]) st.box(0.05, 0.42, 0.05, 0x9da3a6, [x, 10.2, s * 4.55]);
        // clearance plate
        b.tile(-1);
        for (let q = 0; q < 14; q++) b.box(0.52, 0.3, 0.03, q % 2 ? 0x17181a : 0xe0b01c, [-3.4 + q * 0.52, 7.75, 3.6]);
        break;
      }
      case "depot": {
        const depot = makeDepot({ branch: lm.text![0], city: lm.text![1], night: this.night });
        depot.position.x = DEPOT_LAT;
        g.add(depot);
        break;
      }
      case "torii": {
        const lat = lm.lat!;
        const base = this.groundOffset(Math.floor(lm.s / SEG), lat);
        const t = new THREE.Mesh(torii, vertexMat);
        t.position.set(lat, base - 0.1, 0);
        t.rotation.y = lat > 0 ? -Math.PI / 2 : Math.PI / 2;
        t.castShadow = true;
        t.receiveShadow = true;
        g.add(t);
        for (let q = 0; q < 5; q++) b.tile(Tile.Concrete).box(1.4, 0.16, 2.8, 0x8d8b84, [lat + Math.sign(lat) * (1 + q * 1.4), base + 0.05 + q * 0.12, 0]);
        break;
      }
      case "billboard": {
        const lat = lm.lat ?? 24;
        const base = this.groundOffset(Math.floor(lm.s / SEG), lat);
        for (const dx of [-3.4, 0, 3.4]) st.cyl(0.13, 0.16, 6.4, 10, 0x8f9598, [lat + dx, base + 3.2, -0.25]);
        for (let k = 0; k < 4; k++) st.box(10, 0.08, 0.08, 0x8f9598, [lat, base + 5.4 + k * 1.2, -0.15]);
        const p = panel(billboardTexture(lm.text![0], lm.text![1], lm.colors![0], lm.colors![1]), 10, 4.2);
        p.position.set(lat, base + 7.2, 0);
        p.castShadow = true;
        g.add(p);
        break;
      }
    }
    flush();
    return g;
  }
}

interface FieldKit {
  patch(side: number, sa: number, sb: number, d0: number, d1: number, lift: number, tile: Tile, color: number, water?: boolean): void;
  place(s: number, lat: number, yaw?: number, sx?: number, sy?: number, sz?: number, lift?: number): THREE.Matrix4;
  add(geo: THREE.BufferGeometry, mat: THREE.Material, m: THREE.Matrix4, c?: number, cast?: boolean): void;
  build(b: Building, m: THREE.Matrix4, c?: number): void;
  tree(name: PlantName, s: number, lat: number, scale?: number, c?: number): void;
  put(map: Map<PlantName, { m: THREE.Matrix4; c: number }[]>, name: PlantName, m: THREE.Matrix4, c?: number): void;
  rand: () => number;
  houses: Building[];
  blossoms: PlantName[];
  wild: PlantName[];
  shrubs: PlantName[];
  small: Map<PlantName, { m: THREE.Matrix4; c: number }[]>;
}
interface TownKit extends FieldKit {
  mark(side: number, sa: number, sb: number, d: number, w: number, lift?: number): void;
  shops: Building[];
  flats: Building[];
  towers: Building[];
  distant: Map<PlantName, { m: THREE.Matrix4; c: number }[]>;
}

const tc = new THREE.Color();
const tc2 = new THREE.Color();
const tv = new THREE.Vector3();
const terrainMat = terrainMaterial();
const roadMat = roadMaterial();
const over = { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 };
const flatMat = texturedMaterial({ roughness: 0.9, ...over }, true);
const paddyMat = waterMaterial(0x2a2a1c);
paddyMat.polygonOffset = true;
paddyMat.polygonOffsetFactor = -1;
paddyMat.polygonOffsetUnits = -1;
const seaMat = waterMaterial(0x0c2c36);
const lineMat = matte({ color: 0xb9b9b2, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const wireMat = new THREE.LineBasicMaterial({ color: 0x141414, transparent: true, opacity: 0.75 });

/** Retaining wall of precast blocks, one metre long (scaled along Z). */
const cutWall = new GeoBuilder()
  .tile(Tile.Block)
  .box(0.9, 3.0, 1, 0x9a988f, [0, 1.3, 0])
  .tile(Tile.Concrete)
  .box(1.1, 0.25, 1, 0xa9a79e, [0, 2.85, 0])
  .build();

/** Warm light pools under the street lamps. */
const poolGeo = new THREE.PlaneGeometry(21, 25).rotateX(-Math.PI / 2);
const poolMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  polygonOffset: true,
  polygonOffsetFactor: -3,
  polygonOffsetUnits: -3,
  vertexShader: "varying vec2 vUv; void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",
  fragmentShader: "varying vec2 vUv; void main() { float d = 1.0 - min(1.0, length(vUv)); gl_FragColor = vec4(vec3(0.17, 0.125, 0.07) * d * d * 1.3, 1.0); }",
});

function noise2(seed: number): (x: number, y: number) => number {
  const r = mulberry32(seed);
  const T = Float32Array.from({ length: 1024 }, () => r());
  const at = (x: number, y: number) => T[((x * 57 + y * 131) % 1024 + 1024) % 1024];
  return (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    let u = x - xi;
    let w = y - yi;
    u = u * u * (3 - 2 * u);
    w = w * w * (3 - 2 * w);
    const a = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * u;
    const b = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * u;
    return a + (b - a) * w;
  };
}
