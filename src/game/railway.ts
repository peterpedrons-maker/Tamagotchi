import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { canvasTexture } from "./materials";
import { vertexMat } from "./roadside";
import { Tile } from "./surfaces";

/**
 * Elevated Shinkansen line beside the highway: unit pieces for the viaduct
 * (instanced per segment) and trains with lofted noses and painted flanks.
 */

const CONCRETE = 0xa3a19a;

/** One metre of deck (scaled along Z per segment): box girder, parapets, ballast and two tracks. */
export const viaductDeck = (() => {
  const b = new GeoBuilder().tile(Tile.Concrete);
  b.box(11, 0.35, 1, CONCRETE, [0, 0.4, 0]);
  b.box(6.4, 1.3, 1, CONCRETE, [0, -0.35, 0]);
  for (const s of [-1, 1]) {
    b.box(2.3, 0.2, 1, CONCRETE, [s * 4.1, 0.05, 0], [0, 0, s * 0.2]);
    b.box(0.22, 1.55, 1, 0xb0aea6, [s * 5.4, 1.3, 0]);
    b.box(0.34, 0.12, 1, 0xb6b4ac, [s * 5.4, 2.1, 0]);
  }
  b.tile(Tile.Concrete).box(9.8, 0.16, 1, 0x8d8b84, [0, 0.64, 0]);
  b.tile(-1);
  for (const t of [-2.2, 2.2]) {
    b.tile(Tile.Concrete).box(2.4, 0.2, 1, 0x9a9890, [t, 0.74, 0]);
    b.tile(-1);
    for (const r of [-0.72, 0.72]) b.box(0.08, 0.16, 1, 0x6a5f55, [t + r, 0.9, 0]);
  }
  return b.build();
})();

/** Unit-height pier (scaled to reach the ground). */
export const viaductPier = new GeoBuilder()
  .tile(Tile.Concrete)
  .rbox(2.7, 1, 1.9, 0.02, CONCRETE, [0, 0.5, 0])
  .build();
export const viaductCap = new GeoBuilder().tile(Tile.Concrete).box(6.2, 1.0, 2.2, CONCRETE, [0, -1.4, 0]).box(4.4, 0.7, 2.1, CONCRETE, [0, -2.1, 0]).build();

/** Catenary mast with brackets over both tracks. */
export const viaductMast = new GeoBuilder()
  .cyl(0.12, 0.15, 6.4, 10, 0x8f9598, [-5.0, 3.6, 0])
  .cyl(0.12, 0.15, 6.4, 10, 0x8f9598, [5.0, 3.6, 0])
  .box(10.2, 0.2, 0.2, 0x8f9598, [0, 6.6, 0])
  .box(10.2, 0.08, 0.08, 0x8f9598, [0, 7.1, 0])
  .box(0.06, 1.1, 0.06, 0x55585c, [-2.2, 6.1, 0])
  .box(0.06, 1.1, 0.06, 0x55585c, [2.2, 6.1, 0])
  .build();

/** Tunnel portal where the line enters a hill. */
export const tunnelPortal = new GeoBuilder()
  .tile(Tile.Concrete)
  .box(14, 3.2, 1.6, 0x9f9d95, [0, 8.6, 0])
  .box(2.2, 7.2, 1.6, 0x9f9d95, [-5.9, 3.5, 0])
  .box(2.2, 7.2, 1.6, 0x9f9d95, [5.9, 3.5, 0])
  .box(14.6, 0.4, 2.1, 0xaeaca4, [0, 10.3, 0])
  .tile(-1)
  .box(9.8, 7.2, 0.3, 0x050506, [0, 3.5, 0])
  .build();

export interface Train {
  cars: THREE.Object3D[];
  /** Arc position of the leading car, direction (+1 same as the truck), speed m/s. */
  s: number;
  dir: number;
  speed: number;
  track: number;
  active: boolean;
  wait: number;
}

/** Length of one car along the track (metres). */
export const CAR_LEN = 24;

interface Livery {
  base: string;
  stripes: [number, number, string][];
  nose: string;
  sharp: number;
  lit: string;
}

/** Side texture: windows, doors and stripes (y: 0 roof edge … 1 sill). */
function flank(l: Livery, emissive: boolean): THREE.CanvasTexture {
  return canvasTexture(1024, 160, (g) => {
    g.fillStyle = emissive ? "#000" : l.base;
    g.fillRect(0, 0, 1024, 160);
    if (!emissive)
      for (const [y, h, c] of l.stripes) {
        g.fillStyle = c;
        g.fillRect(0, y, 1024, h);
      }
    for (let i = 0; i < 18; i++) {
      if (i === 1 || i === 16) continue;
      const x = 32 + i * 54;
      g.fillStyle = emissive ? l.lit : "#10181e";
      g.beginPath();
      g.roundRect(x, 46, 36, 32, 7);
      g.fill();
    }
    if (emissive) return;
    g.strokeStyle = "rgba(20,30,40,.55)";
    g.lineWidth = 2;
    for (const x of [84, 894]) {
      g.strokeRect(x, 30, 40, 118);
      g.fillStyle = "#10181e";
      g.fillRect(x + 13, 46, 14, 30);
    }
    g.fillStyle = "rgba(0,0,0,.35)";
    g.fillRect(0, 0, 3, 160);
    g.fillRect(1021, 0, 3, 160);
  }, 1);
}

const LIVERIES: Record<"bullet" | "local", Livery> = {
  bullet: { base: "#eef2f4", stripes: [[88, 12, "#1a4fa0"], [106, 4, "#1a4fa0"]], nose: "#eef2f4", sharp: 9.5, lit: "#ffe9c0" },
  local: { base: "#c9ced0", stripes: [[84, 22, "#e8731a"], [20, 9, "#e8731a"]], nose: "#c9ced0", sharp: 0.7, lit: "#fff0d0" },
};
const mats = new Map<string, THREE.MeshStandardMaterial[]>();
export function setTrainLights(on: boolean): void {
  for (const m of mats.values()) m[0].emissiveIntensity = on ? 1.6 : 0;
}

/** Cross-section of the body as a ring of points; `k` squeezes it towards the nose tip. */
function section(k: number, w: number, h: number): [number, number][] {
  const pts: [number, number][] = [];
  const N = 20;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    const e = 0.32;
    const sgn = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), e);
    const x = (sgn(Math.cos(a)) * w) / 2;
    const y = (sgn(Math.sin(a)) * h) / 2;
    pts.push([x * (0.25 + 0.75 * Math.pow(k, 0.55)), 0.55 + (y + h / 2) * (0.22 + 0.78 * k)]);
  }
  return pts;
}

function carBody(l: Livery, nose: boolean, w: number, h: number): THREE.BufferGeometry {
  const L = CAR_LEN - 0.5;
  const rows: { z: number; k: number }[] = [{ z: L / 2, k: 1 }];
  if (nose) {
    const s = l.sharp;
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      rows.push({ z: -L / 2 + s * (1 - t), k: Math.pow(Math.max(0, Math.cos((t * Math.PI) / 2)), l.sharp > 2 ? 0.8 : 0.25) });
    }
  } else rows.push({ z: -L / 2, k: 1 });
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const M = 21;
  for (const r of rows) {
    section(r.k, w, h).forEach(([x, y]) => {
      pos.push(x, y, r.z);
      uv.push(0.5 - r.z / L, Math.min(1, Math.max(0, (y - 0.55) / h)));
    });
  }
  for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < M - 1; i++) {
    const a = j * M + i;
    idx.push(a, a + 1, a + M, a + 1, a + M + 1, a + M);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const under = new GeoBuilder()
  .box(2.6, 0.55, 21, 0x3a3d40, [0, 0.5, 0])
  .box(2.2, 0.35, 0.3, 0x2a2c2e, [0, 1.6, CAR_LEN / 2 - 0.1])
  .box(1.6, 0.35, 5, 0xb9bdbf, [0, 4.15, 3])
  .box(1.6, 0.35, 4, 0xb9bdbf, [0, 4.15, -4])
  .build();
const cockpit = (() => {
  const g = new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  return g;
})();
const glass = new THREE.MeshStandardMaterial({ color: 0x080c10, roughness: 0.06, metalness: 0.2 });
const headMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.9, 2.6) });

function car(kind: "bullet" | "local", nose: boolean, flip: boolean): THREE.Object3D {
  const l = LIVERIES[kind];
  let m = mats.get(kind);
  if (!m) {
    const map = flank(l, false);
    const em = flank(l, true);
    m = [new THREE.MeshStandardMaterial({ map, roughness: 0.25, metalness: kind === "local" ? 0.6 : 0.05, emissive: 0xffffff, emissiveMap: em, emissiveIntensity: 0, side: THREE.DoubleSide })];
    mats.set(kind, m);
  }
  const g = new THREE.Group();
  const w = kind === "bullet" ? 3.36 : 2.95;
  const h = 3.55;
  const body = new THREE.Mesh(carBody(l, nose, w, h), m[0]);
  body.castShadow = true;
  g.add(body, new THREE.Mesh(under, vertexMat));
  if (nose) {
    const win = new THREE.Mesh(cockpit, glass);
    if (kind === "bullet") {
      win.scale.set(1.0, 0.75, 2.3);
      win.position.set(0, 3.15, -CAR_LEN / 2 + 7.4);
      win.rotation.x = -0.2;
    } else {
      win.scale.set(1.25, 1.0, 0.12);
      win.position.set(0, 2.55, -CAR_LEN / 2 + 0.36);
    }
    g.add(win);
    for (const s of [-1, 1]) {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), headMat);
      lamp.position.set(s * 0.8, kind === "bullet" ? 1.75 : 1.5, -CAR_LEN / 2 + (kind === "bullet" ? 2.6 : 0.32));
      g.add(lamp);
    }
  }
  g.rotation.order = "YXZ";
  g.userData.flip = flip;
  return g;
}

/** A Shinkansen (nose, 6 cars, nose) or a silver and orange local train. */
export function makeTrain(kind: "bullet" | "local", dir: number, track: number): Train {
  const mid = kind === "bullet" ? 6 : 3;
  const cars = [car(kind, true, false), ...Array.from({ length: mid }, () => car(kind, false, false)), car(kind, true, true)];
  return { cars, s: 0, dir, speed: kind === "bullet" ? 62 : 34, track, active: false, wait: 0 };
}
