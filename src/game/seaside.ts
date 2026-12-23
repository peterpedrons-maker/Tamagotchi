import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { mulberry32 } from "./rand";
import { Tile } from "./surfaces";

/** Shoreline props: boats, wave breakers and rocks. */

/** Hull lofted between a transom and a raked bow (length along Z, bow at -z). */
function hull(l: number, w: number, h: number, rake: number, sheer: number): THREE.BufferGeometry {
  const N = 14;
  const M = 9;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const half = (w / 2) * Math.pow(1 - Math.pow(t, 3.2), 0.8);
    for (let k = 0; k < M; k++) {
      const a = (k / (M - 1)) * 2 - 1;
      const up = Math.pow(Math.abs(a), 1.6);
      const y = -h * 0.35 + up * h * (1 + sheer * t * t) + (1 - up) * t ** 5 * h * 0.8;
      pos.push(Math.sign(a) * half * Math.pow(Math.abs(a), 0.55), y, l / 2 - t * l - up * t * rake);
    }
  }
  for (let i = 0; i < N; i++) for (let k = 0; k < M - 1; k++) {
    const a = i * M + k;
    idx.push(a, a + 1, a + M, a + 1, a + M + 1, a + M);
  }
  // transom and deck
  for (let k = 1; k < M - 1; k++) idx.push(0, k + 1, k);
  const dk = pos.length / 3;
  for (let i = 0; i <= N; i++) for (const k of [0, M - 1]) {
    const q = (i * M + k) * 3;
    pos.push(pos[q] * 0.96, pos[q + 1] - h * 0.18, pos[q + 2]);
  }
  for (let i = 0; i < N; i++) {
    const a = dk + i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const f = g.toNonIndexed();
  f.computeVertexNormals();
  return f;
}

/** Small coastal fishing boat. */
export const boat = (() => {
  const b = new GeoBuilder();
  b.add(hull(11, 2.9, 1.5, 1.2, 0.7), 0xe8eaea);
  b.box(2.95, 0.12, 6.4, 0x1c4f86, [0, 0.72, 2.0]);
  b.rbox(1.8, 1.7, 2.2, 0.08, 0xf0f1ef, [0, 1.6, 1.2]);
  b.box(1.84, 0.55, 1.9, 0x10181c, [0, 1.95, 1.15]);
  b.box(2.1, 0.1, 2.7, 0xdfe1df, [0, 2.5, 1.2]);
  b.cyl(0.05, 0.07, 3.6, 8, 0xd8dada, [0, 4.2, 1.6]);
  b.cyl(0.04, 0.04, 3.0, 6, 0xd8dada, [0, 3.3, 3.2], [1.0, 0, 0]);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) b.ico(0.22, 0xe8641c, [s * 1.4, 0.75, 0.2 + k * 1.3]);
  for (let k = 0; k < 4; k++) b.ico(0.13, 0xf4f6ee, [0, 2.95, -2.6 + k * 1.4]);
  b.cyl(0.02, 0.02, 7, 4, 0x3a3c3e, [0, 3.2, -0.6], [Math.PI / 2, 0, 0]);
  return b.build();
})();

/** Container ship on the horizon. */
export const cargoShip = (() => {
  const b = new GeoBuilder();
  b.add(hull(150, 24, 15, 7, 0.25), 0x24384e);
  b.box(20, 17, 11, 0xe9eae6, [0, 20, 58]);
  b.box(24, 2.6, 4, 0xe9eae6, [0, 28, 54]);
  b.box(20.4, 1.3, 0.4, 0x182026, [0, 27.6, 52.2]);
  b.cyl(2, 2.4, 9, 14, 0xb8301f, [0, 31, 62]);
  const r = mulberry32(4);
  const C = [0xb0402c, 0x2f6a94, 0x3e7a55, 0xc7862c, 0x9aa0a4, 0x7a3d2c];
  for (let z = -56; z < 46; z += 13) for (let x = -2; x <= 2; x++) {
    const h = 1 + Math.floor(r() * 4);
    for (let q = 0; q < h; q++) b.box(4.1, 3.6, 12, C[Math.floor(r() * C.length)], [x * 4.4, 13.6 + q * 3.7, z]);
  }
  return b.build();
})();

/** Four-legged concrete wave breaker, as on every Japanese coast. */
export const tetrapod = (() => {
  const b = new GeoBuilder().tile(Tile.Concrete);
  const C = 0x8f8d86;
  b.ico(0.62, C, [0, 0.75, 0]);
  const legs: [number, number][] = [[0, 0], [1.91, 0], [1.91, 2.09], [1.91, 4.19]];
  for (const [tilt, az] of legs) {
    const d = new THREE.Vector3(Math.sin(tilt) * Math.sin(az), Math.cos(tilt), Math.sin(tilt) * Math.cos(az));
    const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d));
    b.cyl(0.34, 0.55, 1.25, 14, C, [d.x * 0.75, 0.75 + d.y * 0.75, d.z * 0.75], [e.x, e.y, e.z]);
  }
  return b.build();
})();

/** Weathered boulder, ~2 m across. */
export const rockGeo = (() => {
  const g = new THREE.IcosahedronGeometry(1, 4);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const n = (x: number, y: number, z: number) => Math.sin(x * 2.3 + Math.sin(y * 3.1 + z)) * Math.cos(z * 2.7 + Math.sin(x * 1.9)) * Math.cos(y * 2.2 + x);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.26 * n(v.x, v.y, v.z) + 0.1 * n(v.x * 2.9, v.y * 2.9, v.z * 2.9) + 0.04 * n(v.x * 7, v.y * 7, v.z * 7);
    // flat broken faces
    const q = Math.min(k, 1.02 / Math.max(Math.abs(v.x * 0.8 + v.y * 0.6), Math.abs(v.z * 0.9 - v.y * 0.4), 0.55));
    p.setXYZ(i, v.x * q * 1.15, v.y * q * 0.8, v.z * q);
  }
  g.computeVertexNormals();
  return new GeoBuilder().tile(Tile.Rock).add(g, 0x6d6a60).build();
})();
