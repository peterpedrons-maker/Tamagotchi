/**
 * A playable region built from OpenStreetMap data by tools/build_region.py:
 * a road graph with lanes and heights (bridges, ramps), real building
 * footprints and a 10 m land-cover grid.
 *
 * World frame: x = east, z = south (north is -z), metres, origin at the
 * centre of the region.
 */

export const enum RC {
  Motorway = 0,
  Trunk = 1,
  Primary = 2,
  Secondary = 3,
  Tertiary = 4,
  Minor = 5,
}

export const enum Land {
  Grass = 0,
  Farm = 1,
  Forest = 2,
  Water = 3,
  Sea = 4,
  Sand = 5,
  Urban = 6,
  Scrub = 7,
  Tea = 8,
}

export interface Way {
  id: number;
  cls: RC;
  link: boolean;
  lanes: number;
  oneway: boolean;
  bridge: boolean;
  tunnel: boolean;
  name: string;
  /** node indices */
  n: Int32Array;
  /** lane width */
  lw: number;
  /** full paved width (lanes + shoulders) */
  width: number;
}

export interface Building {
  x: number;
  z: number;
  w: number;
  d: number;
  /** angle of the w side, radians, from +x towards +z */
  a: number;
  levels: number;
  kind: number;
}

export interface RoadHit {
  way: Way;
  /** segment index within the way (between n[k] and n[k+1]) */
  k: number;
  /** 0..1 along the segment */
  t: number;
  /** distance from the centre line */
  dist: number;
  /** signed lateral offset, positive = left of the way's node direction */
  lat: number;
  /** surface height */
  h: number;
  /** unit direction of the segment (node order) */
  dx: number;
  dz: number;
}

const GRID = 40;

export class Region {
  name = "";
  attribution = "";
  bounds = [0, 0, 0, 0];
  nx!: Float32Array;
  nz!: Float32Array;
  nh!: Float32Array;
  ways: Way[] = [];
  buildings: Building[] = [];
  spawn = { x: 0, z: 0, yaw: 0 };
  land!: Uint8Array;
  gw = 0;
  gh = 0;
  cell = 10;
  /** ways touching each node: [way index, position in way] */
  nodeWays: [number, number][][] = [];
  private grid = new Map<number, number[]>();
  private bgrid = new Map<number, Building[]>();
  private gx0 = 0;
  private gz0 = 0;

  static async load(base: string, name: string): Promise<Region> {
    const r = new Region();
    const [data, img] = await Promise.all([
      fetch(`${base}${name}.json`).then((res) => {
        if (!res.ok) throw new Error(`region ${name}: ${res.status}`);
        return res.json();
      }),
      new Promise<HTMLImageElement>((ok, fail) => {
        const im = new Image();
        im.onload = () => ok(im);
        im.onerror = () => fail(new Error("land map"));
        im.src = `${base}${name}-land.png`;
      }),
    ]);
    r.init(data, img);
    return r;
  }

  private init(d: any, img: HTMLImageElement): void {
    this.name = d.name;
    this.attribution = d.attribution;
    this.bounds = d.bounds;
    this.cell = d.cell;
    [this.gw, this.gh] = d.grid;
    const nodes: number[] = d.nodes;
    const N = nodes.length / 3;
    this.nx = new Float32Array(N);
    this.nz = new Float32Array(N);
    this.nh = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      this.nx[i] = nodes[i * 3] / 10;
      this.nz[i] = nodes[i * 3 + 1] / 10;
      this.nh[i] = nodes[i * 3 + 2] / 10;
    }
    this.nodeWays = Array.from({ length: N }, () => []);
    const SHOULDER = [2.2, 1.0, 0.8, 0.5, 0.4, 0.3];
    d.ways.forEach((w: any[], id: number) => {
      const [cls, link, lanes, oneway, bridge, tunnel, nameIx, n] = w;
      const minorSingle = cls === RC.Minor || (!oneway && lanes === 1);
      const lw = cls === RC.Motorway ? 3.6 : minorSingle ? (cls === RC.Minor ? 4.4 : 5.2) : cls === RC.Tertiary ? 3.1 : 3.3;
      const way: Way = {
        id,
        cls,
        link: !!link,
        lanes,
        oneway: !!oneway,
        bridge: !!bridge,
        tunnel: !!tunnel,
        name: d.names[nameIx] ?? "",
        n: Int32Array.from(n),
        lw,
        width: lanes * lw + 2 * SHOULDER[cls],
      };
      this.ways.push(way);
      n.forEach((node: number, k: number) => this.nodeWays[node].push([id, k]));
    });
    const b: number[] = d.buildings;
    for (let i = 0; i < b.length; i += 7) {
      this.buildings.push({ x: b[i] / 10, z: b[i + 1] / 10, w: b[i + 2] / 10, d: b[i + 3] / 10, a: (b[i + 4] * Math.PI) / 180, levels: b[i + 5], kind: b[i + 6] });
    }
    this.spawn = { x: d.spawn[0], z: d.spawn[1], yaw: d.spawn[2] };
    for (const bb of this.buildings) {
      const r = Math.max(bb.w, bb.d) / 2;
      for (let gz = Math.floor((bb.z - r) / 50); gz <= Math.floor((bb.z + r) / 50); gz++) {
        for (let gx = Math.floor((bb.x - r) / 50); gx <= Math.floor((bb.x + r) / 50); gx++) {
          const key = gz * 100003 + gx;
          let list = this.bgrid.get(key);
          if (!list) this.bgrid.set(key, (list = []));
          list.push(bb);
        }
      }
    }

    // land cover (class = red / 20)
    const c = document.createElement("canvas");
    c.width = this.gw;
    c.height = this.gh;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, this.gw, this.gh).data;
    this.land = new Uint8Array(this.gw * this.gh);
    for (let i = 0; i < this.land.length; i++) this.land[i] = Math.round(px[i * 4] / 20);

    // spatial grid of road segments
    this.gx0 = this.bounds[0];
    this.gz0 = this.bounds[1];
    this.ways.forEach((w, wi) => {
      for (let k = 0; k < w.n.length - 1; k++) {
        const a = w.n[k];
        const bb = w.n[k + 1];
        const r = w.width / 2 + 2;
        const x0 = Math.floor((Math.min(this.nx[a], this.nx[bb]) - r - this.gx0) / GRID);
        const x1 = Math.floor((Math.max(this.nx[a], this.nx[bb]) + r - this.gx0) / GRID);
        const z0 = Math.floor((Math.min(this.nz[a], this.nz[bb]) - r - this.gz0) / GRID);
        const z1 = Math.floor((Math.max(this.nz[a], this.nz[bb]) + r - this.gz0) / GRID);
        for (let gz = z0; gz <= z1; gz++) {
          for (let gx = x0; gx <= x1; gx++) {
            const key = gz * 10000 + gx;
            let list = this.grid.get(key);
            if (!list) this.grid.set(key, (list = []));
            list.push(wi * 4096 + k);
          }
        }
      }
    });
  }

  /** Buildings whose grid cells cover (x, z) ± r. */
  buildingsNear(x: number, z: number, r: number): Building[] {
    const out = new Set<Building>();
    for (let gz = Math.floor((z - r) / 50); gz <= Math.floor((z + r) / 50); gz++) {
      for (let gx = Math.floor((x - r) / 50); gx <= Math.floor((x + r) / 50); gx++) {
        const list = this.bgrid.get(gz * 100003 + gx);
        if (list) for (const b of list) out.add(b);
      }
    }
    return [...out];
  }

  landAt(x: number, z: number): Land {
    const j = Math.floor((x - this.bounds[0]) / this.cell);
    const i = Math.floor((z - this.bounds[1]) / this.cell);
    if (i < 0 || j < 0 || i >= this.gh || j >= this.gw) return Land.Sea;
    return this.land[i * this.gw + j] as Land;
  }

  inside(x: number, z: number, margin = 0): boolean {
    const [x0, z0, x1, z1] = this.bounds;
    return x > x0 + margin && x < x1 - margin && z > z0 + margin && z < z1 - margin;
  }

  /** Road segments whose grid cells cover (x, z) ± r. Calls fn(way, k). */
  eachSegment(x: number, z: number, r: number, fn: (w: Way, k: number) => void): void {
    const x0 = Math.floor((x - r - this.gx0) / GRID);
    const x1 = Math.floor((x + r - this.gx0) / GRID);
    const z0 = Math.floor((z - r - this.gz0) / GRID);
    const z1 = Math.floor((z + r - this.gz0) / GRID);
    const seen = new Set<number>();
    for (let gz = z0; gz <= z1; gz++) {
      for (let gx = x0; gx <= x1; gx++) {
        const list = this.grid.get(gz * 10000 + gx);
        if (!list) continue;
        for (const id of list) {
          if (seen.has(id)) continue;
          seen.add(id);
          fn(this.ways[Math.floor(id / 4096)], id % 4096);
        }
      }
    }
  }

  /** Projection of (x, z) on segment k of way w. */
  project(w: Way, k: number, x: number, z: number, out: RoadHit): RoadHit {
    const a = w.n[k];
    const b = w.n[k + 1];
    const ax = this.nx[a];
    const az = this.nz[a];
    let dx = this.nx[b] - ax;
    let dz = this.nz[b] - az;
    const L = Math.hypot(dx, dz) || 1e-6;
    dx /= L;
    dz /= L;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L));
    const px = ax + dx * L * t;
    const pz = az + dz * L * t;
    // left of travel (node order): (dz, -dx)
    const lat = (x - px) * dz - (z - pz) * dx;
    out.way = w;
    out.k = k;
    out.t = t;
    out.dist = Math.hypot(x - px, z - pz);
    out.lat = lat;
    out.h = this.nh[a] + (this.nh[b] - this.nh[a]) * t;
    out.dx = dx;
    out.dz = dz;
    return out;
  }

  /**
   * Nearest road under / around (x, z). `y` prefers the road at that height
   * (so a truck on a bridge stays on the bridge). Returns null if none within r.
   */
  nearest(x: number, z: number, y: number, r: number, out: RoadHit, filter?: (w: Way) => boolean): RoadHit | null {
    let best = Infinity;
    let found = false;
    const tmp = {} as RoadHit;
    this.eachSegment(x, z, r, (w, k) => {
      if (filter && !filter(w)) return;
      this.project(w, k, x, z, tmp);
      if (tmp.dist > r) return;
      const score = tmp.dist + Math.max(0, Math.abs(tmp.h - y) - 1.2) * 12;
      if (score < best) {
        best = score;
        found = true;
        Object.assign(out, tmp);
      }
    });
    return found ? out : null;
  }

  /** Height of the surface at (x, z) for something currently at height y. */
  surface(x: number, z: number, y: number, hit: RoadHit): { h: number; road: RoadHit | null } {
    const r = this.nearest(x, z, y, 14, hit);
    if (r && r.dist <= r.way.width / 2 + 0.4 && r.h <= y + 1.6) return { h: r.h, road: r };
    return { h: 0, road: null };
  }
}

/**
 * Lane centre offsets (positive = left of the direction of travel) for driving
 * along `w` in direction `dir` (+1 = node order), leftmost lane first.
 * Japan drives on the left.
 */
export function laneOffsets(w: Way): number[] {
  if (w.oneway) {
    return Array.from({ length: w.lanes }, (_, i) => ((w.lanes - 1) / 2 - i) * w.lw);
  }
  if (w.lanes === 1) return [w.lw * 0.22];
  const n = Math.max(1, Math.floor(w.lanes / 2));
  return Array.from({ length: n }, (_, i) => (n - 0.5 - i) * w.lw);
}
