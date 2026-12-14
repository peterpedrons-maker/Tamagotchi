import * as THREE from "three";
import {
  billboardTexture,
  broadleaf,
  bush,
  conifer,
  grassTuft,
  HOUSES,
  kenneyBuilding,
  ROOF_COLORS,
  WALL_COLORS,
  pole,
  railPiece,
  railPost,
  sakuraTree,
  signTexture,
  tuftMat,
  vertexMat,
} from "./models";
import { GeoBuilder } from "./geo";
import { blockWall, tunnelPortal, viaductDeck, viaductMast, viaductPier } from "./railway";
import { Tile, terrainMaterial, texturedMaterial } from "./pixel";
import { lambert } from "./materials";
import { model } from "./assets";
import { mulberry32 } from "./rand";
import { glowTex } from "./truck";
import { PALETTES, type Stage } from "./stages";
import { makeDepot } from "./depot";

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
const CHUNK = 30; // segments per scenery chunk (150 m)

const PINES = ["PineTree_1", "PineTree_2", "PineTree_3"];
const COMMON = ["CommonTree_1", "CommonTree_2", "CommonTree_3", "CommonTree_5"];
const AUTUMN = ["CommonTree_Autumn_1", "CommonTree_Autumn_3"];
const BIRCH = ["BirchTree_1", "BirchTree_2"];
const BUSHES = ["Bush_1", "Bush_2", "BushBerries_1"];
const K_OFFICES = ["a", "b", "d", "f", "g", "i", "k", "skyscraper-a"].map((n) => `office-${n}`);
const BOATS = ["boat-fishing-small", "boat-fishing-small", "boat-sail-a", "boat-tug-a", "boat-tug-c", "boat-house-c", "buoy-flag"];
/** Kenney houses that fit a 10 m lot. */
const K_ROW_HOUSES = ["a", "c", "e", "h", "i", "j", "o", "s"].map((n) => `house-${n}`);
const K_FACTORIES = ["h", "i", "k", "o", "s"].map((n) => `factory-${n}`);
const SAKURA = ["CommonTree_1", "CommonTree_2", "CommonTree_3"];
/** Utility poles: every POLE_EVERY segments, POLE_LAT metres from the centre line. */
const POLE_EVERY = 8;
/** Local street layout (distances from the centre line, metres). */
const STREET = { walkIn: 12.4, roadIn: 14.6, roadOut: 20.4, walkOut: 22.2, backIn: 43, backOut: 48 };
/** Cross streets: one segment wide, every CROSS_EVERY segments. */
const CROSS_EVERY = 14;
const CROSS_AT = 7;
/** Yaw that turns the Kenney light's arm (+Z in the model) towards the road for the right-hand side. */
const LIGHT_YAW = Math.PI / 2;
const POLE_LAT = 14;

export type Zone = "fields" | "forest" | "town" | "coast" | "mountain";

/** Lateral positions of the terrain ribbon's vertex columns (metres from the centre line). */
const COLS = [-95, -42, -18, -10.5, -8.6, -7.2, 7.2, 8.6, 10.5, 18, 42, 95];
const NC = COLS.length;

export { mulberry32 };

function smoothNoise(seed: number): (x: number) => number {
  const r = mulberry32(seed);
  const vals = Array.from({ length: 512 }, r);
  return (x: number) => {
    const i = Math.floor(x);
    const t = x - i;
    const a = vals[((i % 512) + 512) % 512];
    const b = vals[(((i + 1) % 512) + 512) % 512];
    const u = (1 - Math.cos(t * Math.PI)) / 2;
    return a + (b - a) * u;
  };
}

interface Landmark {
  kind: "sign" | "overpass" | "finish" | "billboard" | "depot";
  s: number;
  lat?: number;
  text?: string[];
  colors?: [string, string];
}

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
  private rand: () => number;

  constructor(readonly stage: Stage) {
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
    this.buildCurves();
    this.buildZones();
    this.buildTerrainOffsets();
    this.buildLandmarks();
  }

  private buildCurves(): void {
    const { n, rand } = this;
    let i = 50; // straight start
    let last = 0;
    while (i < n) {
      const len = 50 + Math.floor(rand() * 70);
      const strengths = [0, 0.0016, 0.0028, 0.0042];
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

  private buildTerrainOffsets(): void {
    const { n } = this;
    const nl = smoothNoise(11);
    const nr = smoothNoise(29);
    const raw = new Float32Array(n * NC);
    const profile = (zone: Zone, nz: number, left: boolean): [number, number, number] => {
      switch (zone) {
        case "fields":
          return [-1.0, -1.2 + nz * 1.5, nz * 5];
        case "forest":
          return [0.8, 3 + nz * 6, 10 + nz * 18];
        case "mountain":
          return [3, 10 + nz * 10, 34 + nz * 30];
        case "town":
          return [-0.4, -0.4, 1 + nz * 4];
        case "coast":
          return left ? [-2.8, -5.5, -5.5] : [0.8, 3 + nz * 6, 10 + nz * 18];
      }
    };
    for (let i = 0; i < n; i++) {
      const s = i * SEG;
      const [l18, l42, l95] = profile(this.zoneL[i], nl(s / 90), true);
      const [r18, r42, r95] = profile(this.zoneR[i], nr(s / 90), false);
      const row = [l95, l42, l18, -0.15, 0, 0, 0, 0, -0.15, r18, r42, r95];
      raw.set(row, i * NC);
    }
    // smooth along the road so zone changes become slopes, not cliffs
    const W = 6;
    for (let i = 0; i < n; i++) {
      for (let c = 0; c < NC; c++) {
        let sum = 0;
        let cnt = 0;
        for (let k = -W; k <= W; k++) {
          const j = i + k;
          if (j < 0 || j >= n) continue;
          sum += raw[j * NC + c];
          cnt++;
        }
        this.off[i * NC + c] = sum / cnt;
      }
    }
    // level ground on the right for the depot yards (fading in and out)
    for (let i = 0; i < n; i++) {
      const s = i * SEG;
      const d = Math.min(...this.yards().map(([a, b]) => (s < a ? a - s : s > b ? s - b : 0)));
      const k = Math.max(0, 1 - d / 40);
      if (!k) continue;
      for (let c = 7; c < NC; c++) {
        const flat = c === NC - 1 ? this.off[i * NC + c] * 0.4 : -0.05;
        this.off[i * NC + c] += (flat - this.off[i * NC + c]) * k;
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
      this.landmarks.push({ kind: "sign", s, text: [stage.to[1], `${left} km`] });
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
    const row = i * NC;
    if (lat <= COLS[0]) return this.off[row];
    for (let c = 0; c < NC - 1; c++) {
      if (lat <= COLS[c + 1]) {
        const t = (lat - COLS[c]) / (COLS[c + 1] - COLS[c]);
        return this.off[row + c] + (this.off[row + c + 1] - this.off[row + c]) * t;
      }
    }
    return this.off[row + NC - 1];
  }

  // --- mesh building --------------------------------------------------------

  /** Builds the scenery in chunks so off-screen parts can be hidden. */
  buildChunks(): { group: THREE.Group; s0: number; s1: number }[] {
    const out: { group: THREE.Group; s0: number; s1: number }[] = [];
    for (let i0 = 0; i0 < this.n - 1; i0 += CHUNK) {
      const i1 = Math.min(i0 + CHUNK, this.n - 1);
      out.push({ group: this.buildChunk(i0, i1), s0: i0 * SEG, s1: i1 * SEG });
    }
    return out;
  }

  private stripColor(i: number, strip: number): number {
    const left = strip < 5;
    const zone = left ? this.zoneL[i] : this.zoneR[i];
    const outer = strip === 0 || strip === 10;
    const mid = strip === 1 || strip === 9;
    const alt = (i >> 1) & 1;
    if (strip === 5) return alt ? 0x4b4e53 : 0x484b50;
    if (strip === 4 || strip === 6) return 0x6c6d6b;
    if (strip === 3 || strip === 7) return zone === "coast" && left ? 0xcbb886 : 0x7f8b4e;
    if (zone === "coast" && left) {
      if (strip === 2) return alt ? 0xd8c48f : 0xd2be88;
      return ((i >> 2) & 1) ? 0x3d7db3 : 0x4588be;
    }
    if (strip === 2 || strip === 8) {
      if (zone === "mountain") return alt ? 0x6f7d52 : 0x68764c;
      return alt ? 0x5c9440 : 0x578e3c;
    }
    switch (zone) {
      case "fields": {
        if (this.stage.tea) {
          // dark, glossy rows of tea bushes
          if (mid || outer) return ((i >> 2) & 1) ? 0x3f7a31 : 0x467f36;
          return 0x4f8a3a;
        }
        if (mid || outer) {
          const p = (i >> 2) % 4;
          return p === 3 ? 0x6b8c34 : [0x9cc24a, 0x8fbb3f, 0xa8c757][p];
        }
        return 0x7aa83a;
      }
      case "forest":
        return alt ? 0x3f7a35 : 0x3b7432;
      case "mountain":
        return outer ? (alt ? 0x66725a : 0x5f6b53) : alt ? 0x4d7a3a : 0x497537;
      case "town":
        return mid ? (alt ? 0x77a24c : 0x72a049) : 0x6b9a48;
      default:
        return 0x5c9440;
    }
  }

  /** Pixel tile drawn over each terrain strip (see pixel.ts). */
  private stripTile(i: number, strip: number): Tile {
    const left = strip < 5;
    const zone = left ? this.zoneL[i] : this.zoneR[i];
    if (strip === 5) return Tile.Asphalt;
    if (strip === 4 || strip === 6) return Tile.Gravel;
    if (zone === "coast" && left) return strip >= 2 ? Tile.Sand : Tile.Water;
    if (strip === 3 || strip === 7 || strip === 2 || strip === 8) return zone === "fields" || zone === "town" ? Tile.Flowers : Tile.Grass;
    switch (zone) {
      case "fields":
        return Tile.Rows;
      case "mountain":
        return strip === 0 || strip === 10 ? Tile.Gravel : Tile.Grass;
      case "town":
        return Tile.Flowers;
      default:
        return Tile.Grass;
    }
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

  private buildChunk(i0: number, i1: number): THREE.Group {
    const group = new THREE.Group();
    const v = new THREE.Vector3();
    const col = new THREE.Color();

    // terrain ribbon (one flat-coloured quad per segment per strip)
    const pos: number[] = [];
    const colors: number[] = [];
    const tiles: number[] = [];
    const lats: number[] = [];
    const corner = (i: number, c: number) => {
      const h = this.h[i];
      const lat = COLS[c];
      return [this.x[i] + Math.cos(h) * lat, this.y[i] + this.off[i * NC + c], this.z[i] + Math.sin(h) * lat];
    };
    for (let i = i0; i < i1; i++) {
      for (let c = 0; c < NC - 1; c++) {
        const a = corner(i, c);
        const b = corner(i, c + 1);
        const cc = corner(i + 1, c + 1);
        const d = corner(i + 1, c);
        // two triangles wound counter-clockwise seen from above
        pos.push(...a, ...b, ...cc, ...a, ...cc, ...d);
        col.setHex(this.stripColor(i, c));
        const tile = this.stripTile(i, c);
        for (let k = 0; k < 6; k++) {
          colors.push(col.r, col.g, col.b);
          tiles.push(tile);
        }
        // lateral offset of each corner (a, b, cc, a, cc, d) for the wheel-track shading
        lats.push(COLS[c], COLS[c + 1], COLS[c + 1], COLS[c], COLS[c + 1], COLS[c]);
      }
    }
    const tg = new THREE.BufferGeometry();
    tg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    tg.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    tg.setAttribute("tile", new THREE.Float32BufferAttribute(tiles, 1));
    tg.setAttribute("lat", new THREE.Float32BufferAttribute(lats, 1));
    tg.computeVertexNormals();
    tg.computeBoundingSphere();
    const ground = new THREE.Mesh(tg, terrainMat);
    ground.receiveShadow = true;
    group.add(ground);

    // lane markings
    const lp: number[] = [];
    const quad = (sa: number, sb: number, lat: number, w: number) => {
      const p1 = this.pos(sa, lat - w, v, 0.04).toArray();
      const p2 = this.pos(sa, lat + w, v, 0.04).toArray();
      const p3 = this.pos(sb, lat + w, v, 0.04).toArray();
      const p4 = this.pos(sb, lat - w, v, 0.04).toArray();
      lp.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
    };
    for (let i = i0; i < i1; i++) {
      const sa = i * SEG;
      const sb = sa + SEG;
      quad(sa, sb, -ROAD_HALF + 0.35, 0.12);
      quad(sa, sb, ROAD_HALF - 0.35, 0.12);
      if (i % 4 < 2) for (const lat of [-LANE_W, 0, LANE_W]) quad(sa, sb, lat, 0.13);
    }
    // local streets beside the expressway: a frontage road with sidewalks, a back
    // street and cross streets in towns; a gravel farm road through the fields
    const sp: number[] = [];
    const sc: number[] = [];
    const st: number[] = [];
    const sl: number[] = [];
    const pt = (s: number, lat: number, lift: number) => {
      const i = Math.min(this.n - 2, Math.max(0, Math.floor(s / SEG)));
      return this.pos(s, lat, v, this.groundOffset(i, lat) + lift).toArray();
    };
    /** Patch between arc positions sa..sb and lateral offsets la..lb (la < lb). */
    const patch = (sa: number, sb: number, la: number, lb: number, lift: number, tile: Tile, color: number) => {
      col.setHex(color);
      const steps = Math.max(1, Math.ceil((lb - la) / 6));
      for (let k = 0; k < steps; k++) {
        const a0 = la + ((lb - la) * k) / steps;
        const a1 = la + ((lb - la) * (k + 1)) / steps;
        const p1 = pt(sa, a0, lift);
        const p2 = pt(sa, a1, lift);
        const p3 = pt(sb, a1, lift);
        const p4 = pt(sb, a0, lift);
        sp.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
        for (let q = 0; q < 6; q++) {
          sc.push(col.r, col.g, col.b);
          st.push(tile);
        }
        sl.push(a0, a1, a1, a0, a1, a0);
      }
    };
    /** Same, mirrored to the given side of the road. */
    const sidePatch = (side: number, sa: number, sb: number, d0: number, d1: number, lift: number, tile: Tile, color: number) =>
      side > 0 ? patch(sa, sb, d0, d1, lift, tile, color) : patch(sa, sb, -d1, -d0, lift, tile, color);
    const mark = (side: number, sa: number, sb: number, d: number, w: number) => {
      const lat = side * d;
      const p1 = pt(sa, lat - w, 0.1);
      const p2 = pt(sa, lat + w, 0.1);
      const p3 = pt(sb, lat + w, 0.1);
      const p4 = pt(sb, lat - w, 0.1);
      lp.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
    };
    for (let i = i0; i < i1; i++) {
      const sa = i * SEG;
      const sb = sa + SEG;
      for (const side of [-1, 1]) {
        const z = this.streetZone(i, side);
        if (z === "town") {
          sidePatch(side, sa, sb, STREET.walkIn, STREET.roadIn, 0.12, Tile.Paving, 0xbdb8ac);
          sidePatch(side, sa, sb, STREET.roadIn, STREET.roadOut, 0.07, Tile.Asphalt, 0x55585d);
          sidePatch(side, sa, sb, STREET.roadOut, STREET.walkOut, 0.12, Tile.Paving, 0xbdb8ac);
          sidePatch(side, sa, sb, STREET.backIn - 1.2, STREET.backIn, 0.12, Tile.Paving, 0xb3aea2);
          sidePatch(side, sa, sb, STREET.backIn, STREET.backOut, 0.07, Tile.Asphalt, 0x585b60);
          sidePatch(side, sa, sb, STREET.backOut, STREET.backOut + 1.2, 0.12, Tile.Paving, 0xb3aea2);
          if (i % 2 === 0) mark(side, sa + 0.5, sb - 0.5, (STREET.roadIn + STREET.roadOut) / 2, 0.08);
          // cross streets every CROSS_EVERY segments, from the frontage road to the back street and beyond
          if (i % CROSS_EVERY === CROSS_AT) {
            sidePatch(side, sa, sb, STREET.walkOut, STREET.backIn - 1.2, 0.075, Tile.Asphalt, 0x55585d);
            sidePatch(side, sa, sb, STREET.backOut + 1.2, 82, 0.075, Tile.Asphalt, 0x55585d);
          }
        } else if (side > 0 && this.inYard(sa)) {
          // concrete yard from the road edge to behind the shed
          sidePatch(side, sa, sb, ROAD_HALF, 36, 0.06, Tile.Paving, 0xa9a79f);
          if (i % 2 === 0) mark(side, sa + 0.5, sb - 0.5, 16, 0.1);
        } else if (z === "fields") {
          sidePatch(side, sa, sb, STREET.roadIn, STREET.roadIn + 4, 0.06, Tile.Gravel, 0xa39a84);
          if (i % CROSS_EVERY === CROSS_AT) sidePatch(side, sa, sb, STREET.roadIn + 4, 60, 0.06, Tile.Dirt, 0x9a8a6c);
        }
      }
    }
    if (sp.length) {
      const sg = new THREE.BufferGeometry();
      sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
      sg.setAttribute("color", new THREE.Float32BufferAttribute(sc, 3));
      sg.setAttribute("tile", new THREE.Float32BufferAttribute(st, 1));
      sg.setAttribute("lat", new THREE.Float32BufferAttribute(sl, 1));
      sg.computeVertexNormals();
      sg.computeBoundingSphere();
      const streetMesh = new THREE.Mesh(sg, streetMat);
      streetMesh.receiveShadow = true;
      group.add(streetMesh);
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
    lg.computeBoundingSphere();
    const lines = new THREE.Mesh(lg, lineMat);
    lines.receiveShadow = true;
    group.add(lines);

    // instanced props
    const rails: THREE.Matrix4[] = [];
    const posts: THREE.Matrix4[] = [];
    const props = new Map<THREE.BufferGeometry, { m: THREE.Matrix4; c: number }[]>();
    const addProp = (geo: THREE.BufferGeometry, m: THREE.Matrix4, c = 1) => {
      let list = props.get(geo);
      if (!list) props.set(geo, (list = []));
      list.push({ m, c });
    };
    const pick = (names: string[]) => model(names[Math.floor(rand() * names.length)]);
    // night lights: street lamp heads and lit windows
    const night = this.night;
    const lamps: number[] = [];
    const win: number[] = [];
    const winCol: number[] = [];
    const wv = new THREE.Vector3();
    const building = (geo: THREE.BufferGeometry, m: THREE.Matrix4, c: number) => {
      addProp(geo, m, c);
      if (!night) return;
      if (!geo.boundingBox) geo.computeBoundingBox();
      const bb = geo.boundingBox!;
      const sx = new THREE.Vector3().setFromMatrixColumn(m, 0).length();
      const w = (bb.max.x - bb.min.x) * sx;
      const h = (bb.max.y - bb.min.y) * sx;
      const cols = Math.max(1, Math.floor(w / 2.8));
      const rows = Math.max(1, Math.floor(h / 3.3));
      const warm = rand() < 0.75;
      for (let r = 0; r < rows; r++) {
        for (let k = 0; k < cols; k++) {
          if (rand() > 0.42) continue;
          const fx = (k + 0.5) / cols;
          const fy = Math.min(0.85, (r + 0.45) / rows);
          wv.set(bb.min.x + (bb.max.x - bb.min.x) * (0.12 + fx * 0.76), bb.min.y + (bb.max.y - bb.min.y) * fy * (rows > 1 ? 1 : 0.55), bb.max.z + 0.04 / sx);
          wv.applyMatrix4(m);
          win.push(wv.x, wv.y, wv.z);
          col.setHex(warm ? (rand() < 0.8 ? 0xffc46a : 0xff9a4a) : 0xcfe6ff);
          winCol.push(col.r, col.g, col.b);
        }
      }
    };
    const poles: THREE.Matrix4[] = [];
    const decks: THREE.Matrix4[] = [];
    const piers: THREE.Matrix4[] = [];
    const masts: THREE.Matrix4[] = [];
    const portals: THREE.Matrix4[] = [];
    /** Keep trees and houses out from under the viaduct. */
    const underViaduct = (side: number, dist: number) => side < 0 && Math.abs(dist + VIADUCT_LAT) < 8;
    const wires: number[] = [];
    const tufts: THREE.Matrix4[] = [];
    const walls: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    dummy.rotation.order = "YXZ";
    const rand = mulberry32(i0 * 7 + 3);

    const place = (s: number, lat: number, yaw = 0, sx = 1, sy = 1, sz = 1, lift = 0) => {
      const i = Math.min(this.n - 2, Math.max(0, Math.floor(s / SEG)));
      this.pos(s, lat, dummy.position, this.groundOffset(i, lat) + lift);
      dummy.rotation.set(0, -this.headingAt(s) + yaw, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      return dummy.matrix.clone();
    };

    for (let i = i0; i < i1; i++) {
      const s = i * SEG;
      const slope = (this.y[i + 1] - this.y[i]) / SEG;
      for (const side of [-1, 1]) {
        // the right-hand rail opens where the driveways to the depots are
        if (side > 0 && this.inYard(s)) continue;
        this.pos(s + SEG / 2, side * RAIL_LAT, dummy.position);
        dummy.rotation.set(Math.atan(slope), -this.headingAt(s + SEG / 2), 0);
        dummy.scale.set(1, 1, SEG + 0.05);
        dummy.updateMatrix();
        rails.push(dummy.matrix.clone());
        posts.push(place(s, side * RAIL_LAT));
      }
      // Shinkansen viaduct: deck pieces, piers every 4 segments, catenary masts, tunnel portals
      if (this.viaductOpen(s)) {
        this.pos(s + SEG / 2, VIADUCT_LAT, dummy.position, DECK_H);
        dummy.rotation.set(Math.atan(slope), -this.headingAt(s + SEG / 2), 0);
        dummy.scale.set(1, 1, SEG + 0.05);
        dummy.updateMatrix();
        decks.push(dummy.matrix.clone());
        const g = this.groundOffset(i, VIADUCT_LAT);
        if (i % 4 === 0 && g < DECK_H - 1.5) piers.push(place(s, VIADUCT_LAT, 0, 1, DECK_H - g - 0.4, 1));
        if (i % 10 === 5) masts.push(place(s, VIADUCT_LAT, 0, 1, 1, 1, DECK_H - this.groundOffset(i, VIADUCT_LAT)));
      }
      if (i > 0 && this.viaductOpen(s) !== this.viaductOpen(s - SEG)) {
        portals.push(place(s, VIADUCT_LAT, 0, 1, 1, 1, DECK_H - this.groundOffset(i, VIADUCT_LAT) - 1));
      }
      const zl = this.zoneL[i];
      const zr = this.zoneR[i];
      for (const side of [-1, 1]) {
        if (side > 0 && this.inYard(s, 8)) continue;
        const zone = side < 0 ? zl : zr;
        const sea = zone === "coast" && side < 0;
        if (sea) {
          // a few palms on the beach strip
          if (rand() < 0.12) {
            const sc = 2.4 + rand() * 0.8;
            addProp(pick(["PalmTree_1", "PalmTree_2"]), place(s, -(12.5 + rand() * 4.5), rand() * 6, sc, sc, sc));
          }
          // fishing boats, tugs and sailing boats out at sea, a cargo ship on the horizon
          if (rand() < 0.045) {
            const name = BOATS[Math.floor(rand() * BOATS.length)];
            const sc = 2.1 + rand() * 0.4;
            addProp(model(name), place(s + rand() * SEG, -(44 + rand() * 46), rand() * 6, sc, sc, sc, -0.4));
          } else if (rand() < 0.006) {
            addProp(model("ship-cargo-a"), place(s, -(85 + rand() * 8), Math.PI / 2 + (rand() - 0.5) * 0.3, 4, 4, 4, -0.6));
          }
          continue;
        }
        // grass tufts close to the road
        const tuftCount = zone === "fields" || zone === "town" ? 4 : zone === "forest" ? 3 : 2;
        for (let k = 0; k < tuftCount; k++) {
          const sc = 0.7 + rand() * 0.6;
          const span = this.streetZone(i, side) ? 2.8 : 22;
          tufts.push(place(s + rand() * SEG, side * (9.4 + rand() * span), rand() * 6, sc, sc * (0.8 + rand() * 0.4), sc));
        }
        const density = zone === "forest" ? 1.5 : zone === "mountain" ? 1.1 : zone === "fields" ? 0.3 : 0.3;
        let count = Math.floor(density + rand());
        while (count-- > 0) {
          const dist = 13 + rand() * 80;
          const lat = side * dist;
          if (underViaduct(side, dist)) continue;
          // keep the streets and the house lots clear
          const sz = this.streetZone(i, side);
          if (sz === "town" && dist < 64) continue;
          if (sz === "fields" && dist < 30) continue;
          const shade = 0.85 + rand() * 0.25;
          const ss = s + rand() * SEG;
          if (dist > 42) {
            // far rows: cheap procedural trees
            const geo = zone === "fields" || zone === "town" ? (rand() < 0.7 ? broadleaf : bush) : rand() < 0.65 ? conifer : broadleaf;
            const sc = 0.8 + rand() * 0.6;
            addProp(geo, place(ss, lat, rand() * 6, sc, sc * (0.9 + rand() * 0.3), sc), shade);
            continue;
          }
          // near rows: Quaternius models
          const r = rand();
          let geo: THREE.BufferGeometry;
          const autumn = this.stage.season === "autumn";
          if (zone === "forest") geo = r < 0.45 ? pick(PINES) : r < (autumn ? 0.55 : 0.9) ? pick(COMMON) : pick(AUTUMN);
          else if (zone === "mountain") geo = r < 0.6 ? pick(PINES) : r < (autumn ? 0.68 : 0.88) ? pick(BIRCH) : pick(AUTUMN);
          else geo = r < 0.3 ? pick(COMMON) : r < 0.5 ? sakuraTree(SAKURA[Math.floor(rand() * SAKURA.length)]) : r < 0.85 ? pick(BUSHES) : pick(BIRCH);
          const bushy = BUSHES.some((n) => model(n) === geo);
          const sc = bushy ? 1.6 + rand() * 0.8 : 2.6 + rand() * 0.9;
          addProp(geo, place(ss, lat, rand() * 6, sc, sc * (0.9 + rand() * 0.25), sc), shade);
        }
        if (zone === "mountain" && rand() < 0.08) {
          const sc = 3 + rand() * 4;
          addProp(model("Rock_Moss_2"), place(s, side * (11.5 + rand() * 6), rand() * 6, sc, sc * 0.8, sc));
        }
        if (zone === "coast" && side > 0 && rand() < 0.04) {
          addProp(model("Rock_Moss_2"), place(s, side * (11.5 + rand() * 4), rand() * 6, 3, 2.4, 3));
        }
        if (this.poleZone(i, side) && i % POLE_EVERY === 0) {
          poles.push(place(s, side * POLE_LAT));
          if (this.poleZone(i + POLE_EVERY, side)) this.addWires(wires, i, side);
        }
        // Kenney street lights along the guard rail in towns, arm over the road
        if (zone === "town" && i % 7 === 3) {
          const m = place(s, side * 9.7, side > 0 ? LIGHT_YAW : -LIGHT_YAW, 12, 12, 12);
          addProp(model("light-curved"), m);
          if (night) {
            const head = lampHead().clone().applyMatrix4(m);
            lamps.push(head.x, head.y - 0.15, head.z);
          }
        }
        // trees lining the road in towns and fields: cherry blossom in spring, maples in autumn
        const season = this.stage.season;
        if ((zone === "town" || zone === "fields") && rand() < (season === "spring" ? 0.16 : 0.07)) {
          const sc = 2.3 + rand() * 0.7;
          const d = this.streetZone(i, side) ? 10.8 + rand() * 1.2 : 11.5 + rand() * 4;
          const geo = season === "autumn" ? pick(AUTUMN) : season === "spring" || rand() < 0.4 ? sakuraTree(SAKURA[Math.floor(rand() * SAKURA.length)]) : pick(COMMON);
          addProp(geo, place(s + rand() * SEG, side * d, rand() * 6, sc, sc, sc));
        }
        // houses in lots along the local streets, front to the street, behind a block wall
        const facing = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        const sz = this.streetZone(i, side);
        const nearCross = Math.abs((i % CROSS_EVERY) - CROSS_AT) <= 1;
        const shade = () => 0.94 + rand() * 0.1;
        const kRoof = () => ROOF_COLORS[Math.floor(rand() * ROOF_COLORS.length)];
        const kWall = () => WALL_COLORS[Math.floor(rand() * WALL_COLORS.length)];
        /** A house whose front sits `front` metres from the centre line. */
        const house = (front: number) => {
          if (rand() < 0.5) {
            const name = K_ROW_HOUSES[Math.floor(rand() * K_ROW_HOUSES.length)];
            const sc = 6.2 + rand() * 0.5;
            building(kenneyBuilding(name, kRoof(), kWall()), place(s, side * (front + 3.5), facing, sc, sc, sc), shade());
          } else {
            building(HOUSES[Math.floor(rand() * HOUSES.length)], place(s, side * (front + 4.8), facing, 1, 1, 1), shade());
          }
        };
        const lotWall = (d: number) => {
          for (const dz of [-3.3, 3.3]) walls.push(place(s + dz, side * d, 0, 1, 1, 3.4));
        };
        if (sz === "town" && i % 2 === 0 && !nearCross) {
          // row A on the frontage road
          lotWall(STREET.walkOut + 0.3);
          house(STREET.walkOut + 1.0);
          // row B on the back street: houses, or offices and small factories
          const r = rand();
          if (r < 0.2) {
            const name = K_OFFICES[Math.floor(rand() * K_OFFICES.length)];
            const sc = 9 + rand() * 1.5;
            building(kenneyBuilding(name, kRoof(), kWall()), place(s, side * (STREET.backOut + 1.4 + 5.5), facing, sc, sc, sc), shade());
          } else if (r < 0.3) {
            const name = K_FACTORIES[Math.floor(rand() * K_FACTORIES.length)];
            const sc = 9 + rand() * 1.5;
            building(kenneyBuilding(name, kRoof(), kWall()), place(s, side * (STREET.backOut + 1.4 + 6.5), facing, sc, sc, sc), shade());
          } else if (r < 0.92) {
            lotWall(STREET.backOut + 1.5);
            house(STREET.backOut + 2.2);
          }
          // the odd tall block further back
          if (rand() < 0.12) {
            const name = K_OFFICES[Math.floor(rand() * K_OFFICES.length)];
            const sc = 10 + rand() * 2;
            building(kenneyBuilding(name, kRoof(), kWall()), place(s, side * (70 + rand() * 12), facing, sc, sc, sc), shade());
          }
        } else if (sz === "fields" && i % 6 === 0 && !nearCross && rand() < 0.4) {
          // farmhouse on the farm road, sometimes with a small barn
          house(STREET.roadIn + 4.8);
          if (rand() < 0.35) {
            const sc = 7;
            building(kenneyBuilding("factory-k", kRoof(), kWall()), place(s + 9, side * (STREET.roadIn + 12), facing, sc, sc, sc), shade());
          }
        }
      }
    }

    const inst = (geo: THREE.BufferGeometry, mat: THREE.Material, mats: THREE.Matrix4[], cast = true) => {
      if (!mats.length) return;
      const m = new THREE.InstancedMesh(geo, mat, mats.length);
      mats.forEach((mm, k) => m.setMatrixAt(k, mm));
      m.computeBoundingSphere();
      m.castShadow = cast;
      m.receiveShadow = true;
      group.add(m);
    };
    inst(railPiece, vertexMat, rails, false);
    inst(railPost, vertexMat, posts, false);
    inst(pole, vertexMat, poles);
    inst(viaductDeck, vertexMat, decks);
    inst(viaductPier, vertexMat, piers);
    inst(viaductMast, vertexMat, masts);
    inst(tunnelPortal, vertexMat, portals);
    inst(blockWall, vertexMat, walls);
    for (const [geo, list] of props) {
      const m = new THREE.InstancedMesh(geo, geo.userData.imported ? propMat : vertexMat, list.length);
      list.forEach((t, k) => {
        m.setMatrixAt(k, t.m);
        m.setColorAt(k, col.setRGB(t.c, t.c, t.c));
      });
      m.computeBoundingSphere();
      m.castShadow = true;
      m.receiveShadow = true;
      group.add(m);
    }
    if (tufts.length) {
      const tm = new THREE.InstancedMesh(grassTuft, tuftMat, tufts.length);
      tufts.forEach((m, k) => tm.setMatrixAt(k, m));
      tm.computeBoundingSphere();
      tm.receiveShadow = true;
      group.add(tm);
    }
    if (wires.length) {
      const wg = new THREE.BufferGeometry();
      wg.setAttribute("position", new THREE.Float32BufferAttribute(wires, 3));
      wg.computeBoundingSphere();
      group.add(new THREE.LineSegments(wg, wireMat));
    }

    if (lamps.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(lamps, 3));
      group.add(new THREE.Points(g, lampGlowMat));
    }
    if (win.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(win, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(winCol, 3));
      group.add(new THREE.Points(g, windowMat));
    }

    // landmarks
    for (const lm of this.landmarks) {
      if (lm.s < i0 * SEG || lm.s >= i1 * SEG) continue;
      group.add(this.buildLandmark(lm));
    }
    return group;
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
        const sag = Math.sin(t * Math.PI) * 0.9;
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
    const concrete = 0xa7a8a3;
    const b = new BuildHelper(g);
    switch (lm.kind) {
      case "sign":
      case "finish": {
        for (const x of [-9.6, 9.6]) b.box(0.35, 7.8, 0.35, 0x8b8e8a, x, 3.9, 0);
        b.box(19.6, 0.4, 0.4, 0x8b8e8a, 0, 7.6, 0);
        const text = lm.kind === "finish" ? [this.stage.to[1], this.stage.free ? "FIM DA VIAGEM" : "FIM DA ETAPA"] : lm.text!;
        const tex = signTexture(text, lm.kind === "finish" ? "#c8202a" : "#1f6f43");
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.4), this.night ? new THREE.MeshBasicMaterial({ map: tex, color: 0xb8c0c8 }) : lambert({ map: tex }));
        panel.position.set(lm.kind === "finish" ? 0 : 3.4, 6.4, 0.25);
        g.add(panel);
        break;
      }
      case "overpass": {
        b.box(70, 1.3, 9, concrete, 0, 7.8, 0, Tile.Concrete);
        b.box(70, 0.9, 0.3, 0xc3c4bf, 0, 8.9, 4.4, Tile.Concrete);
        b.box(70, 0.9, 0.3, 0xc3c4bf, 0, 8.9, -4.4, Tile.Concrete);
        b.box(70, 0.25, 9.05, 0x8d8e89, 0, 7.15, 0, Tile.Concrete);
        for (const x of [-11, 11]) b.box(1.4, 7.2, 1.4, 0x989994, x, 3.6, 0, Tile.Concrete);
        break;
      }
      case "depot": {
        const depot = makeDepot({ branch: lm.text![0], city: lm.text![1], night: this.night });
        depot.position.x = DEPOT_LAT;
        g.add(depot);
        break;
      }
      case "billboard": {
        const lat = lm.lat ?? 24;
        const i = Math.floor(lm.s / SEG);
        const base = this.groundOffset(i, lat);
        for (const dx of [-3, 3]) b.box(0.35, 9, 0.35, 0x6b6e6a, lat + dx, base + 4.5, 0);
        const panel = new THREE.Mesh(
          new THREE.PlaneGeometry(10, 4.2),
          this.night
            ? new THREE.MeshBasicMaterial({ map: billboardTexture(lm.text![0], lm.text![1], lm.colors![0], lm.colors![1]) })
            : lambert({ map: billboardTexture(lm.text![0], lm.text![1], lm.colors![0], lm.colors![1]) }),
        );
        panel.position.set(lat, base + 8, 0.2);
        panel.rotation.y = lat > 0 ? -0.35 : 0.35;
        g.add(panel);
        break;
      }
    }
    b.flush();
    return g;
  }
}

const terrainMat = terrainMaterial();
const streetMat = terrainMaterial();
streetMat.polygonOffset = true;
streetMat.polygonOffsetFactor = -1;
streetMat.polygonOffsetUnits = -1;
const lineMat = lambert({ color: 0xe9e9e2, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const wireMat = new THREE.LineBasicMaterial({ color: 0x2b2a28 });
/** Night: halos on the street lamps, and square lit windows. */
const lampGlowMat = new THREE.PointsMaterial({ map: glowTex, size: 5, color: 0xffd38a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
const windowMat = new THREE.PointsMaterial({ size: 0.95, vertexColors: true });
let lampHeadPt: THREE.Vector3 | null = null;
/** The lamp head of the Kenney street light, in model space (its arm reaches along +Z). */
function lampHead(): THREE.Vector3 {
  if (lampHeadPt) return lampHeadPt;
  const geo = model("light-curved");
  if (!geo.boundingBox) geo.computeBoundingBox();
  const bb = geo.boundingBox!;
  lampHeadPt = new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.max.y - (bb.max.y - bb.min.y) * 0.06, bb.max.z - (bb.max.z - bb.min.z) * 0.12);
  return lampHeadPt;
}

/** Imported models: simplified meshes can have flipped faces, so draw both sides. */
const propMat = texturedMaterial({ side: THREE.DoubleSide });

/** Tiny helper: collects coloured (optionally textured) boxes for one landmark into one mesh. */
class BuildHelper {
  private b = new GeoBuilder();
  constructor(private parent: THREE.Group) {}
  box(w: number, h: number, d: number, c: number, x: number, y: number, z: number, tile = -1): void {
    this.b.tile(tile).box(w, h, d, c, [x, y, z]);
  }
  flush(): void {
    if (this.b.empty) return;
    const m = new THREE.Mesh(this.b.build(), vertexMat);
    m.castShadow = true;
    m.receiveShadow = true;
    this.parent.add(m);
  }
}
