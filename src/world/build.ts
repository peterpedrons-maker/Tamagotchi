import * as THREE from "three";
import { Tile, terrainMaterial, texturedMaterial } from "../game/pixel";
import { lambert } from "../game/materials";
import { model } from "../game/assets";
import { pole } from "../game/models";
import { mulberry32 } from "../game/rand";
import { Land, RC, type Region, type Way } from "./region";

/** Scenery chunk size (metres). */
export const CHUNK = 200;

const groundMat = terrainMaterial();
const roadMat = terrainMaterial();
roadMat.polygonOffset = true;
roadMat.polygonOffsetFactor = -1;
roadMat.polygonOffsetUnits = -2;
const markMat = lambert({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
const propMat = texturedMaterial();
const treeMat = texturedMaterial({ side: THREE.DoubleSide });
const wallMat = treeMat;
const wireMat = new THREE.LineBasicMaterial({ color: 0x2b2a28 });

/** Draw order lift per road class so overlapping junctions don't flicker. */
const LIFT = [0.14, 0.12, 0.11, 0.1, 0.09, 0.08];
const ASPHALT = [0x4a4d52, 0x4d5055, 0x4f5257, 0x51545a, 0x53565b, 0x5a5c60];
const WHITE = 0xe9e9e2;
const YELLOW = 0xe0b12f;

const LAND_STYLE: Record<number, [Tile, number, number]> = {
  // tile, colour, alternate colour
  [Land.Grass]: [Tile.Flowers, 0x5c9440, 0x578e3c],
  [Land.Farm]: [Tile.Rows, 0x9cc24a, 0x8fbb3f],
  [Land.Forest]: [Tile.Grass, 0x3f7a35, 0x3b7432],
  [Land.Water]: [Tile.Water, 0x3d7db3, 0x4588be],
  [Land.Sea]: [Tile.Water, 0x2f6fa8, 0x3577ae],
  [Land.Sand]: [Tile.Sand, 0xd8c48f, 0xd2be88],
  [Land.Urban]: [Tile.Gravel, 0x9d978a, 0x8f8a7e],
  [Land.Scrub]: [Tile.Grass, 0x6f7d52, 0x68764c],
  [Land.Tea]: [Tile.Rows, 0x4c7d34, 0x467530],
};

const ROOFS = [0x47515e, 0x3b4148, 0x2f4f6a, 0x5b5a56, 0x8a4630, 0x3f5d55, 0x6b6e72];
const WALLS = [0xf1ebdc, 0xe6dbc2, 0xdcd8cf, 0xd2c2a2, 0xf4f1ea, 0xc8cdd0, 0xb9b2a4];
const BLOCKS = [0xd9d6cf, 0xc9c4b8, 0xe3ddd0, 0xb8bcbf, 0xcfc2ab, 0xa9aca8];
const METAL = [0x7b8f99, 0x6f8478, 0x9aa1a4, 0x8a8f7c, 0x5f7a8c];

const PINES = ["PineTree_1", "PineTree_2", "PineTree_3"];
const COMMON = ["CommonTree_1", "CommonTree_2", "CommonTree_3", "CommonTree_5"];
const BUSHES = ["Bush_1", "Bush_2", "BushBerries_1"];

/** Streams triangles with per-vertex colour and texture layer into typed arrays. */
class Writer {
  pos: number[] = [];
  nor: number[] = [];
  col: number[] = [];
  tile: number[] = [];
  lat: number[] = [];
  private c = new THREE.Color();
  constructor(private ground: boolean) {}

  tri(a: number[], b: number[], c: number[], color: number, tile: number, la = 0, lb = 0, lc = 0): void {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    this.c.setHex(color);
    for (const p of [a, b, c]) {
      this.pos.push(p[0], p[1], p[2]);
      this.nor.push(nx, ny, nz);
      this.col.push(this.c.r, this.c.g, this.c.b);
      this.tile.push(this.ground ? tile : tile + 1);
    }
    if (this.ground) this.lat.push(la, lb, lc);
  }

  /** Quad a-b-c-d (counter-clockwise seen from the front). */
  quad(a: number[], b: number[], c: number[], d: number[], color: number, tile: number, la = 0, lb = 0, lc = 0, ld = 0): void {
    this.tri(a, b, c, color, tile, la, lb, lc);
    this.tri(a, c, d, color, tile, la, lc, ld);
  }

  /** Oriented box: centre (x, z), base y, size w × h × d, rotated by `a` about Y. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, a: number, color: number, tile: number, top = color): void {
    const c = Math.cos(a), s = Math.sin(a);
    const P = (u: number, v: number, yy: number) => [x + u * c - v * s, yy, z + u * s + v * c];
    const hw = w / 2, hd = d / 2;
    const p = [P(-hw, -hd, 0), P(hw, -hd, 0), P(hw, hd, 0), P(-hw, hd, 0)];
    const q = p.map((v) => [v[0], y + h, v[2]]);
    for (const v of p) v[1] = y;
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      this.quad(p[j], p[i], q[i], q[j], color, tile);
    }
    this.quad(q[0], q[3], q[2], q[1], top, tile);
  }

  /** Gable roof over a w × d footprint (ridge along w), eaves at y, ridge height rh. */
  gable(x: number, y: number, z: number, w: number, d: number, rh: number, a: number, color: number, over = 0.45): void {
    const c = Math.cos(a), s = Math.sin(a);
    const P = (u: number, v: number, yy: number) => [x + u * c - v * s, yy, z + u * s + v * c];
    const hw = w / 2 + over, hd = d / 2 + over;
    const e1 = P(-hw, -hd, y), e2 = P(hw, -hd, y), e3 = P(hw, hd, y), e4 = P(-hw, hd, y);
    const r1 = P(-hw, 0, y + rh), r2 = P(hw, 0, y + rh);
    this.quad(e1, r1, r2, e2, color, Tile.Roof);
    this.quad(e3, r2, r1, e4, color, Tile.Roof);
    const g1 = P(-w / 2, -d / 2, y), g2 = P(-w / 2, d / 2, y), g3 = P(-w / 2, 0, y + rh * (d / 2) / hd);
    const g4 = P(w / 2, d / 2, y), g5 = P(w / 2, -d / 2, y), g6 = P(w / 2, 0, y + rh * (d / 2) / hd);
    this.tri(g1, g2, g3, 0xd6cdb8, Tile.Plaster);
    this.tri(g4, g5, g6, 0xd6cdb8, Tile.Plaster);
  }

  mesh(mat: THREE.Material, cast = true): THREE.Mesh | null {
    if (!this.pos.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("tile", new THREE.Float32BufferAttribute(this.tile, 1));
    if (this.ground) g.setAttribute("lat", new THREE.Float32BufferAttribute(this.lat, 1));
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat);
    m.castShadow = cast;
    m.receiveShadow = true;
    return m;
  }
}

/** Per-way cached geometry: unit left normals with miter scale, cumulative distance. */
interface WayGeo {
  lx: Float32Array;
  lz: Float32Array;
  miter: Float32Array;
  dist: Float32Array;
  /** node is a junction (markings and sidewalks stop short of it) */
  junction: Uint8Array;
}

export class WorldBuilder {
  private wayGeo = new Map<number, WayGeo>();

  constructor(private region: Region) {}

  geo(w: Way): WayGeo {
    let g = this.wayGeo.get(w.id);
    if (g) return g;
    const { nx, nz } = this.region;
    const n = w.n.length;
    g = { lx: new Float32Array(n), lz: new Float32Array(n), miter: new Float32Array(n), dist: new Float32Array(n), junction: new Uint8Array(n) };
    for (let k = 0; k < n; k++) {
      const a = w.n[Math.max(0, k - 1)], b = w.n[k], c = w.n[Math.min(n - 1, k + 1)];
      let d1x = nx[b] - nx[a], d1z = nz[b] - nz[a];
      let d2x = nx[c] - nx[b], d2z = nz[c] - nz[b];
      const l1 = Math.hypot(d1x, d1z), l2 = Math.hypot(d2x, d2z);
      if (l1 > 1e-6) { d1x /= l1; d1z /= l1; } else { d1x = d2x / (l2 || 1); d1z = d2z / (l2 || 1); }
      if (l2 > 1e-6) { d2x /= l2; d2z /= l2; } else { d2x = d1x; d2z = d1z; }
      let tx = d1x + d2x, tz = d1z + d2z;
      const tl = Math.hypot(tx, tz) || 1;
      tx /= tl; tz /= tl;
      g.lx[k] = tz;
      g.lz[k] = -tx;
      const cos = tx * d2x + tz * d2z;
      g.miter[k] = 1 / Math.max(0.5, cos);
      if (k > 0) g.dist[k] = g.dist[k - 1] + l1;
      g.junction[k] = this.region.nodeWays[b].length > 1 ? 1 : 0;
    }
    this.wayGeo.set(w.id, g);
    return g;
  }

  /** Builds the scenery of chunk (cx, cz). */
  build(cx: number, cz: number): THREE.Group {
    const R = this.region;
    const group = new THREE.Group();
    const x0 = cx * CHUNK, z0 = cz * CHUNK;
    const rand = mulberry32((cx * 7919) ^ (cz * 104729) ^ 0x5eed);
    const inChunk = (x: number, z: number) => x >= x0 && x < x0 + CHUNK && z >= z0 && z < z0 + CHUNK;

    // ---------------------------------------------------------------- ground
    const ground = new Writer(true);
    const cell = R.cell;
    const n = CHUNK / cell;
    const landAt = (x: number, z: number): Land => {
      if (R.inside(x, z)) return R.landAt(x, z);
      return z > R.bounds[3] - 1 ? Land.Sea : Land.Grass;
    };
    const wet = (l: Land) => l === Land.Sea || l === Land.Water;
    const cornerY = (x: number, z: number) => {
      let w = 0;
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) if (wet(landAt(x + dx * 2, z + dz * 2))) w++;
      return w === 4 ? -0.55 : w > 0 ? -0.2 : 0;
    };
    const ys = new Float32Array((n + 1) * (n + 1));
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) ys[i * (n + 1) + j] = cornerY(x0 + j * cell, z0 + i * cell);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = x0 + j * cell, z = z0 + i * cell;
        const l = landAt(x + cell / 2, z + cell / 2);
        const [tile0, c0, c1] = LAND_STYLE[l];
        let tile = tile0;
        let color = (i + j) & 1 ? c0 : c1;
        if (l === Land.Grass && rand() < 0.5) tile = Tile.Grass;
        if (l === Land.Urban && rand() < 0.35) [tile, color] = [Tile.Grass, 0x6a9446];
        const y00 = ys[i * (n + 1) + j], y10 = ys[i * (n + 1) + j + 1], y01 = ys[(i + 1) * (n + 1) + j], y11 = ys[(i + 1) * (n + 1) + j + 1];
        ground.quad([x, y00, z], [x, y01, z + cell], [x + cell, y11, z + cell], [x + cell, y10, z], color, tile, 50, 50, 50, 50);
      }
    }
    const gm = ground.mesh(groundMat, false);
    if (gm) group.add(gm);

    // ---------------------------------------------------------------- roads
    const road = new Writer(true);
    const marks = new Writer(false);
    const walls = new Writer(false);
    const poles: THREE.Matrix4[] = [];
    const wires: number[] = [];
    const dummy = new THREE.Object3D();
    const doneWays = new Set<number>();
    R.eachSegment(x0 + CHUNK / 2, z0 + CHUNK / 2, CHUNK * 0.75, (w) => {
      if (doneWays.has(w.id)) return;
      doneWays.add(w.id);
      this.buildWay(w, inChunk, road, marks, walls, poles, wires, dummy);
    });
    for (const [wr, mat, cast] of [[road, roadMat, false], [marks, markMat, false], [walls, wallMat, true]] as const) {
      const m = wr.mesh(mat, cast);
      if (m) group.add(m);
    }
    if (poles.length) group.add(instanced(pole, propMat, poles));
    if (wires.length) {
      const wg = new THREE.BufferGeometry();
      wg.setAttribute("position", new THREE.Float32BufferAttribute(wires, 3));
      group.add(new THREE.LineSegments(wg, wireMat));
    }

    // ---------------------------------------------------------------- buildings
    const bw = new Writer(false);
    const occupied = new Set<number>();
    const occKey = (x: number, z: number) => Math.floor(x / 5) * 100003 + Math.floor(z / 5);
    for (const b of R.buildings) {
      if (b.x < x0 - 60 || b.x > x0 + CHUNK + 60 || b.z < z0 - 60 || b.z > z0 + CHUNK + 60) continue;
      const r = Math.max(b.w, b.d) / 2;
      for (let x = b.x - r; x <= b.x + r; x += 5) for (let z = b.z - r; z <= b.z + r; z += 5) occupied.add(occKey(x, z));
      if (!inChunk(b.x, b.z)) continue;
      const br = mulberry32(Math.floor(b.x * 13 + b.z * 7));
      const pick = <T,>(a: T[]) => a[Math.floor(br() * a.length)];
      if (b.kind === 0) {
        const h = b.levels * 2.8;
        const wall = pick(WALLS);
        bw.box(b.x, 0, b.z, b.w, h, b.d, b.a, wall, br() < 0.3 ? Tile.Siding : Tile.Plaster);
        const along = b.w >= b.d;
        bw.gable(b.x, h, b.z, along ? b.w : b.d, along ? b.d : b.w, Math.min(b.w, b.d) * 0.32, along ? b.a : b.a + Math.PI / 2, pick(ROOFS));
        // a dark window band per floor on the long sides
        for (let f = 0; f < b.levels; f++) bw.box(b.x, f * 2.8 + 1.0, b.z, b.w * 0.6, 1.1, b.d + 0.08, b.a, 0x2b3f55, -1);
      } else if (b.kind === 1) {
        const h = b.levels * 3.2;
        bw.box(b.x, 0, b.z, b.w, h, b.d, b.a, pick(BLOCKS), Tile.Concrete, 0x8e8f8a);
        for (let f = 0; f < b.levels; f++) bw.box(b.x, f * 3.2 + 1.1, b.z, b.w + 0.08, 1.2, b.d + 0.08, b.a, f === 0 ? 0x405566 : 0x2f4356, -1);
        bw.box(b.x, h, b.z, b.w, 0.5, b.d, b.a, 0xb5b4ae, Tile.Concrete);
      } else if (b.kind === 2) {
        const h = 5 + Math.min(4, b.levels * 1.5);
        const c = pick(METAL);
        bw.box(b.x, 0, b.z, b.w, h, b.d, b.a, c, Tile.Siding);
        const along = b.w >= b.d;
        bw.gable(b.x, h, b.z, along ? b.w : b.d, along ? b.d : b.w, Math.min(b.w, b.d) * 0.1, along ? b.a : b.a + Math.PI / 2, 0x8b9196, 0.2);
      } else {
        const h = 4.5;
        bw.box(b.x, 0, b.z, b.w, 0.8, b.d, b.a, 0x9a958a, Tile.Concrete);
        bw.box(b.x, 0.8, b.z, b.w * 0.9, h, b.d * 0.9, b.a, 0x7a4d2e, Tile.Planks);
        const along = b.w >= b.d;
        bw.gable(b.x, h + 0.8, b.z, along ? b.w : b.d, along ? b.d : b.w, Math.min(b.w, b.d) * 0.5, along ? b.a : b.a + Math.PI / 2, 0x3b4148, 1.4);
      }
    }
    const bm = bw.mesh(propMat);
    if (bm) group.add(bm);

    // ---------------------------------------------------------------- trees
    const trees = new Map<string, THREE.Matrix4[]>();
    const hit = {} as import("./region").RoadHit;
    const addTree = (name: string, x: number, z: number, s: number) => {
      let list = trees.get(name);
      if (!list) trees.set(name, (list = []));
      dummy.position.set(x, 0, z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      list.push(dummy.matrix.clone());
    };
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = x0 + (j + 0.5) * cell, z = z0 + (i + 0.5) * cell;
        const l = landAt(x, z);
        const p = l === Land.Forest ? 0.75 : l === Land.Scrub ? 0.3 : l === Land.Grass ? 0.06 : l === Land.Urban ? 0.025 : l === Land.Farm ? 0.012 : 0;
        if (rand() >= p) continue;
        const tx = x + (rand() - 0.5) * cell * 0.8, tz = z + (rand() - 0.5) * cell * 0.8;
        if (occupied.has(occKey(tx, tz))) continue;
        const near = R.nearest(tx, tz, 0, 14, hit);
        if (near && near.dist < near.way.width / 2 + 3) continue;
        if (l === Land.Scrub) addTree(BUSHES[Math.floor(rand() * BUSHES.length)], tx, tz, 1 + rand() * 0.6);
        else addTree((l === Land.Forest && rand() < 0.55 ? PINES : COMMON)[Math.floor(rand() * 3)], tx, tz, 0.9 + rand() * 0.5);
      }
    }
    for (const [name, list] of trees) group.add(instanced(model(name), treeMat, list));
    return group;
  }

  private buildWay(
    w: Way,
    inChunk: (x: number, z: number) => boolean,
    road: Writer,
    marks: Writer,
    walls: Writer,
    poles: THREE.Matrix4[],
    wires: number[],
    dummy: THREE.Object3D,
  ): void {
    const R = this.region;
    const g = this.geo(w);
    const { nx, nz, nh } = R;
    const half = w.width / 2;
    const lift = LIFT[w.cls];
    const asphalt = ASPHALT[w.cls];
    const paved = w.lanes * w.lw;
    const urbanStreet = w.cls >= RC.Primary && w.cls <= RC.Tertiary && !w.bridge && !w.link;
    // odd lane counts: shift so the shader's wheel tracks line up with lanes
    const latShift = w.oneway && w.lanes % 2 === 1 ? 1.8 : 0;

    for (let k = 0; k < w.n.length - 1; k++) {
      const a = w.n[k], b = w.n[k + 1];
      const L = g.dist[k + 1] - g.dist[k];
      const pieces = Math.max(1, Math.ceil(L / 16));
      for (let p = 0; p < pieces; p++) {
        const t0 = p / pieces, t1 = (p + 1) / pieces;
        const mx = nx[a] + (nx[b] - nx[a]) * (t0 + t1) / 2;
        const mz = nz[a] + (nz[b] - nz[a]) * (t0 + t1) / 2;
        if (!inChunk(mx, mz)) continue;
        // interpolated centre, normal and height at both ends of the piece
        const at = (t: number) => {
          const x = nx[a] + (nx[b] - nx[a]) * t;
          const z = nz[a] + (nz[b] - nz[a]) * t;
          const h = nh[a] + (nh[b] - nh[a]) * t;
          let lx = g.lx[k] * (1 - t) + g.lx[k + 1] * t;
          let lz = g.lz[k] * (1 - t) + g.lz[k + 1] * t;
          const ll = Math.hypot(lx, lz) || 1;
          const m = g.miter[k] * (1 - t) + g.miter[k + 1] * t;
          lx = (lx / ll) * m;
          lz = (lz / ll) * m;
          return { x, z, h, lx, lz, d: g.dist[k] + L * t };
        };
        const A = at(t0), B = at(t1);
        const P = (q: typeof A, off: number, y: number) => [q.x + q.lx * off, q.h + y, q.z + q.lz * off];
        // road surface
        road.quad(P(A, half, lift), P(A, -half, lift), P(B, -half, lift), P(B, half, lift), asphalt, Tile.Asphalt, half + latShift, -half + latShift, -half + latShift, half + latShift);

        // markings (not right at junctions)
        const nearJ = (q: typeof A) => (g.junction[k] && q.d - g.dist[k] < 14) || (g.junction[k + 1] && g.dist[k + 1] - q.d < 14);
        const nearEnd = nearJ(A) || nearJ(B);
        if (w.cls !== RC.Minor && !nearEnd) {
          const line = (off: number, width: number, color: number, dashed: boolean) => {
            if (dashed && Math.floor(((A.d + B.d) / 2) / 6) % 2 === 1) return;
            const y = lift + 0.015;
            marks.quad(P(A, off + width / 2, y), P(A, off - width / 2, y), P(B, off - width / 2, y), P(B, off + width / 2, y), color, -1);
          };
          const edge = paved / 2 - 0.25;
          if (w.cls <= RC.Secondary || w.oneway) {
            line(edge, 0.15, WHITE, false);
            line(-edge, 0.15, WHITE, false);
          }
          if (w.oneway) {
            for (let i = 1; i < w.lanes; i++) line(paved / 2 - i * w.lw, 0.13, WHITE, true);
          } else if (w.lanes >= 2) {
            line(0, 0.15, w.cls <= RC.Primary ? YELLOW : WHITE, w.cls > RC.Primary);
            const side = Math.floor(w.lanes / 2);
            for (let i = 1; i < side; i++) {
              line(i * w.lw, 0.13, WHITE, true);
              line(-i * w.lw, 0.13, WHITE, true);
            }
          }
        }

        // raised: embankment slopes or bridge parapets and piers
        const hA = A.h, hB = B.h;
        if (hA > 0.3 || hB > 0.3) {
          for (const s of [1, -1]) {
            const ea = P(A, s * half, lift), eb = P(B, s * half, lift);
            if (w.bridge) {
              const ta = [ea[0], ea[1] + 0.9, ea[2]], tb = [eb[0], eb[1] + 0.9, eb[2]];
              const ua = P(A, s * half, lift - 1.1), ub = P(B, s * half, lift - 1.1);
              if (s > 0) {
                walls.quad(eb, ea, ta, tb, 0xc3c4bf, Tile.Concrete);
                walls.quad(ub, ua, ea, eb, 0x9a9b96, Tile.Concrete);
              } else {
                walls.quad(ea, eb, tb, ta, 0xc3c4bf, Tile.Concrete);
                walls.quad(ua, ub, eb, ea, 0x9a9b96, Tile.Concrete);
              }
            } else {
              // grassy embankment down to the ground
              const fa = P(A, s * (half + hA * 1.6 + 0.3), 0), fb = P(B, s * (half + hB * 1.6 + 0.3), 0);
              fa[1] = 0.02;
              fb[1] = 0.02;
              if (s > 0) road.quad(fa, ea, eb, fb, 0x5f8f41, Tile.Grass, 50, 50, 50, 50);
              else road.quad(ea, fa, fb, eb, 0x5f8f41, Tile.Grass, 50, 50, 50, 50);
            }
          }
          if (w.bridge) {
            // underside and a pier every ~24 m
            road.quad(P(A, -half, lift - 1.1), P(A, half, lift - 1.1), P(B, half, lift - 1.1), P(B, -half, lift - 1.1), 0x8d8e89, Tile.Concrete, 50, 50, 50, 50);
            if (Math.floor(A.d / 24) !== Math.floor(B.d / 24) && Math.min(hA, hB) > 2) {
              const ang = Math.atan2(B.z - A.z, B.x - A.x);
              walls.box(B.x, -0.5, B.z, 1.6, B.h + lift - 0.6, Math.max(2, w.width * 0.55), ang, 0x989994, Tile.Concrete);
            }
          }
        }
        // motorway: concrete barrier on both edges
        if (w.cls === RC.Motorway && !w.bridge) {
          for (const s of [1, -1]) {
            const ea = P(A, s * (half - 0.2), lift), eb = P(B, s * (half - 0.2), lift);
            const ta = [ea[0], ea[1] + 0.8, ea[2]], tb = [eb[0], eb[1] + 0.8, eb[2]];
            if (s > 0) walls.quad(eb, ea, ta, tb, 0xc8c9c4, Tile.Concrete);
            else walls.quad(ea, eb, tb, ta, 0xc8c9c4, Tile.Concrete);
          }
        }
        // sidewalks along town streets
        if (urbanStreet && R.landAt(mx, mz) === Land.Urban && !nearEnd) {
          for (const s of [1, -1]) {
            const i0 = s * half, i1 = s * (half + 2.4);
            const y = lift + 0.16;
            const pa = P(A, i0, y), pb = P(B, i0, y), qa = P(A, i1, y), qb = P(B, i1, y);
            if (s > 0) {
              road.quad(qa, pa, pb, qb, 0xbdb8ac, Tile.Paving, 50, 50, 50, 50);
              walls.quad(P(B, i0, lift), P(A, i0, lift), pa, pb, 0xb3ada0, Tile.Concrete);
            } else {
              road.quad(pa, qa, qb, pb, 0xbdb8ac, Tile.Paving, 50, 50, 50, 50);
              walls.quad(P(A, i0, lift), P(B, i0, lift), pb, pa, 0xb3ada0, Tile.Concrete);
            }
          }
        }
        // utility poles along streets, with wires to the previous pole
        if ((w.cls >= RC.Secondary) && !w.bridge && hA < 0.3 && R.landAt(mx, mz) !== Land.Sea) {
          const every = 32;
          if (Math.floor(A.d / every) !== Math.floor(B.d / every)) {
            const off = half + (urbanStreet && R.landAt(mx, mz) === Land.Urban ? 2.0 : 1.0);
            const px = B.x + B.lx * off, pz = B.z + B.lz * off;
            dummy.position.set(px, 0, pz);
            const ll = Math.hypot(B.lx, B.lz) || 1;
            const ax = B.lx / ll, az = B.lz / ll;
            dummy.rotation.set(0, Math.atan2(ax, az) + Math.PI / 2, 0);
            dummy.scale.setScalar(1);
            dummy.updateMatrix();
            poles.push(dummy.matrix.clone());
            const back = Math.max(0, B.d - every);
            const prev = this.pointAt(w, back);
            if (prev) {
              const qx = prev.x + prev.lx * off, qz = prev.z + prev.lz * off;
              for (const [dx, h] of [[-1.1, 8.95], [1.1, 8.95], [0.7, 8.15]] as const) {
                const ox = ax * dx, oz = az * dx;
                wires.push(qx + ox, h, qz + oz, px + ox, h, pz + oz);
              }
            }
          }
        }
      }
    }
  }

  /** Centre point and left normal at distance d along way w. */
  pointAt(w: Way, d: number): { x: number; z: number; lx: number; lz: number; h: number } | null {
    const g = this.geo(w);
    const { nx, nz, nh } = this.region;
    for (let k = 0; k < w.n.length - 1; k++) {
      if (d > g.dist[k + 1]) continue;
      const L = g.dist[k + 1] - g.dist[k] || 1;
      const t = Math.max(0, (d - g.dist[k]) / L);
      const a = w.n[k], b = w.n[k + 1];
      return {
        x: nx[a] + (nx[b] - nx[a]) * t,
        z: nz[a] + (nz[b] - nz[a]) * t,
        h: nh[a] + (nh[b] - nh[a]) * t,
        lx: g.lx[k] * (1 - t) + g.lx[k + 1] * t,
        lz: g.lz[k] * (1 - t) + g.lz[k + 1] * t,
      };
    }
    return null;
  }
}

function instanced(geo: THREE.BufferGeometry, mat: THREE.Material, mats: THREE.Matrix4[]): THREE.InstancedMesh {
  const m = new THREE.InstancedMesh(geo, mat, mats.length);
  mats.forEach((mm, k) => m.setMatrixAt(k, mm));
  m.computeBoundingSphere();
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
