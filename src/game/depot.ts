import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { basic, canvasTexture, matte } from "./materials";
import { vertexMat } from "./roadside";
import { Tile } from "./surfaces";
import { glowTex } from "./truck";

/**
 * The freight depot (営業所) where every stage starts and ends: a steel shed
 * with corrugated walls, open at both ends so the truck drives straight
 * through, with the company sign over the road, a prefab office, pallets,
 * a forklift and a vending machine. Built in its own frame: x = metres away
 * from the road (the shed is centred on x = 0), y up, z along the road with
 * -z pointing in the direction of travel.
 */

/** Shed size: width across the road, length along it, wall height. */
export const SHED = { w: 14, l: 30, h: 7.5 };

const signCache = new Map<string, THREE.CanvasTexture>();

function signTexture(branch: string, city: string): THREE.CanvasTexture {
  const key = `${branch}|${city}`;
  let t = signCache.get(key);
  if (t) return t;
  t = canvasTexture(240, 40, (g) => {
    g.fillStyle = "#f4f3ee";
    g.fillRect(0, 0, 240, 40);
    g.fillStyle = "#1f4fa8";
    g.fillRect(0, 0, 240, 5);
    g.fillRect(0, 35, 240, 5);
    // company mark: a red circle with a white wing
    g.fillStyle = "#c8202a";
    g.beginPath();
    g.arc(22, 20, 13, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.moveTo(12, 23);
    g.quadraticCurveTo(22, 8, 34, 14);
    g.quadraticCurveTo(24, 16, 16, 26);
    g.closePath();
    g.fill();
    g.fillStyle = "#15171b";
    g.font = "bold 17px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.fillText(`東海道運送 ${branch}`, 42, 16);
    g.fillStyle = "#1f4fa8";
    g.font = "bold 9px 'Arial Black', Arial, sans-serif";
    g.fillText(`TŌKAIDŌ TRANSPORTES · ${city}`, 43, 30);
  });
  signCache.set(key, t);
  return t;
}

const bannerTex = canvasTexture(64, 24, (g) => {
  g.fillStyle = "#1f7a3a";
  g.fillRect(0, 0, 64, 24);
  g.fillStyle = "#ffffff";
  g.fillRect(6, 9, 12, 6);
  g.fillRect(9, 6, 6, 12);
  g.font = "bold 12px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textBaseline = "middle";
  g.textAlign = "left";
  g.fillText("安全第一", 22, 13);
});

const vendTex = canvasTexture(20, 36, (g) => {
  g.fillStyle = "#e8eef4";
  g.fillRect(0, 0, 20, 36);
  g.fillStyle = "#1f4fa8";
  g.fillRect(0, 0, 20, 4);
  const cans = ["#c8202a", "#f0a020", "#2e7d4f", "#1f4fa8", "#6a3a1a", "#e0e0e0"];
  for (let r = 0; r < 3; r++) {
    g.fillStyle = "#cfd8e0";
    g.fillRect(2, 6 + r * 7, 16, 6);
    for (let k = 0; k < 5; k++) {
      g.fillStyle = cans[(r * 5 + k) % cans.length];
      g.fillRect(3 + k * 3, 7 + r * 7, 2, 4);
    }
  }
  g.fillStyle = "#15171b";
  g.fillRect(3, 28, 14, 5);
});

export interface DepotOptions {
  /** branch name in kanji, e.g. "東京営業所" */
  branch: string;
  /** city in Latin letters, e.g. "TÓQUIO" */
  city: string;
  night: boolean;
}

export function makeDepot(o: DepotOptions): THREE.Group {
  const g = new THREE.Group();
  const b = new GeoBuilder();
  const { w, l, h } = SHED;
  const hw = w / 2;
  const hl = l / 2;
  const STEEL = 0x4a5a6e;
  const WALL = 0xb9c4cc;
  const TRIM = 0x2f6fb0;
  const CONC = 0xa9a79f;

  // floor slab and kerb
  b.tile(Tile.Concrete).box(w + 1, 0.16, l + 1, CONC, [0, 0.08, 0]);
  // corrugated long walls with a blue trim, the road side stops short of the roof
  b.tile(Tile.Siding).box(0.2, h, l, WALL, [hw, h / 2, 0]);
  b.box(0.2, h - 2.6, l, WALL, [-hw, (h - 2.6) / 2 + 2.6, 0]);
  b.tile(-1).box(0.24, 0.5, l, TRIM, [hw, h - 0.25, 0]);
  b.box(0.24, 0.5, l, TRIM, [-hw, h - 0.25, 0]);
  // low wall on the road side (the upper part is open, for light), with windows
  b.tile(Tile.Concrete).box(0.3, 1.1, l, CONC, [-hw, 0.55, 0]);
  // steel columns and roof trusses every 7.5 m
  b.tile(-1);
  for (let z = -hl; z <= hl + 0.01; z += 7.5) {
    for (const x of [-hw, hw]) b.box(0.4, h, 0.4, STEEL, [x, h / 2, z]);
    b.box(w, 0.35, 0.3, STEEL, [0, h - 0.1, z]);
    for (const s of [-1, 1]) b.box(hw + 0.3, 0.25, 0.25, STEEL, [s * hw * 0.5, h + 1.0, z], [0, 0, s * -0.28]);
  }
  // gable roof (ridge along the road)
  b.tile(Tile.Siding).roof(l + 1.2, w + 1.4, 2.2, 0x8d9aa6, [0, h, 0], [0, Math.PI / 2, 0]).ceiling(l + 1.2, w + 1.4, 2.2, 0xd6dce0, [0, h - 0.06, 0], [0, Math.PI / 2, 0]);
  // roll-up doors rolled up at both ends
  b.tile(-1);
  for (const z of [-hl, hl]) {
    b.box(w - 1, 0.7, 0.6, 0x9aa3ab, [0, h - 0.6, z]);
    b.box(w - 1, 0.12, 0.5, 0xf0c23a, [0, h - 1.0, z]);
    // yellow-black hazard posts at the door jambs
    for (const x of [-hw + 0.6, hw - 0.6]) {
      for (let k = 0; k < 4; k++) b.box(0.32, 0.3, 0.32, k % 2 ? 0x15161a : 0xf0c23a, [x, 0.3 + k * 0.3, z]);
    }
  }
  // fluorescent strips under the trusses
  const tube = new GeoBuilder();
  for (let z = -hl + 3.75; z < hl; z += 7.5) {
    for (const x of [-3, 3]) tube.box(0.18, 0.1, 3.2, 0xf4f8ff, [x, h - 0.45, z]);
  }
  // pallets with wrapped boxes along the far wall
  b.tile(Tile.Planks);
  for (let z = -hl + 2.5; z < hl - 2; z += 2.6) {
    if ((z * 7) % 3 < 0.9) continue;
    b.box(1.6, 0.18, 1.2, 0xa07848, [hw - 1.2, 0.25, z]);
  }
  b.tile(-1);
  for (let z = -hl + 2.5; z < hl - 2; z += 2.6) {
    if ((z * 7) % 3 < 0.9) continue;
    const tall = 0.8 + (((z * 13) % 5) / 5) * 1.2;
    b.box(1.4, tall, 1.05, (z * 3) % 2 < 1 ? 0xc9a46a : 0xd8d2c4, [hw - 1.2, 0.34 + tall / 2, z]);
  }
  // forklift by the far wall
  const fx = hw - 3.2;
  const fz = -2;
  b.box(1.1, 0.8, 1.8, 0xf0a020, [fx, 0.75, fz]);
  b.box(1.0, 0.08, 1.0, 0x15161a, [fx, 2.2, fz + 0.2]);
  for (const x of [-0.45, 0.45]) b.box(0.08, 1.5, 0.08, 0x15161a, [fx + x, 1.5, fz + 0.6]);
  b.box(0.12, 2.3, 0.12, 0x2a2c30, [fx - 0.3, 1.3, fz - 1.0]);
  b.box(0.12, 2.3, 0.12, 0x2a2c30, [fx + 0.3, 1.3, fz - 1.0]);
  for (const x of [-0.3, 0.3]) b.box(0.15, 0.05, 1.1, 0x2a2c30, [fx + x, 0.2, fz - 1.5]);
  for (const [x, z] of [
    [-0.55, -0.5],
    [0.55, -0.5],
    [-0.55, 0.6],
    [0.55, 0.6],
  ]) {
    b.cyl(0.25, 0.25, 0.2, 10, 0x15161a, [fx + x, 0.3, fz + z], [0, 0, Math.PI / 2]);
  }
  // prefab office at the front corner, by the road
  const ox = hw + 3.6;
  const oz = 2;
  b.tile(Tile.Siding).box(4.6, 2.7, 6, 0xe8e6dc, [ox, 1.45, oz]);
  b.tile(-1).box(4.8, 0.2, 6.2, 0x6e7680, [ox, 2.9, oz]);
  b.box(0.05, 1.0, 1.4, 0x3d6f86, [ox + 2.32, 1.7, oz - 1.2]);
  b.box(0.05, 1.0, 1.4, 0x3d6f86, [ox + 2.32, 1.7, oz + 1.2]);
  // vending machines beside the office
  b.box(1.0, 1.85, 0.8, 0xe8eef4, [ox + 0.9, 0.95, oz + 3.6]);
  b.box(1.0, 1.85, 0.8, 0xc8202a, [ox - 0.2, 0.95, oz + 3.6]);
  // traffic cones along the yard
  for (let k = 0; k < 4; k++) {
    const cz = -hl - 6 - k * 4;
    b.cone(0.3, 0.75, 8, 0xf06a1a, [-hw - 1, 0.4, cz]);
    b.box(0.5, 0.06, 0.5, 0x15161a, [-hw - 1, 0.03, cz]);
  }
  // company sign on two posts, facing the road
  for (const z of [-4, 4]) b.box(0.3, 9.8, 0.3, STEEL, [-hw - 1.2, 4.9, z]);
  const shed = new THREE.Mesh(b.build(), vertexMat);
  shed.castShadow = true;
  shed.receiveShadow = true;
  g.add(shed);
  g.add(new THREE.Mesh(tube.build(), basic({ vertexColors: true, color: new THREE.Color(2.5, 2.5, 2.5) })));

  const sign = new THREE.Mesh(new THREE.PlaneGeometry(12, 2), o.night ? basic({ map: signTexture(o.branch, o.city), color: 0xd8dde2 }) : matte({ map: signTexture(o.branch, o.city) }));
  sign.position.set(-hw - 1.4, 8.6, 0);
  sign.rotation.y = -Math.PI / 2;
  g.add(sign);
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(4, 1.5), matte({ map: bannerTex }));
  banner.position.set(hw - 0.12, 5.2, 0);
  banner.rotation.y = -Math.PI / 2;
  g.add(banner);
  const vend = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.6), o.night ? basic({ map: vendTex }) : matte({ map: vendTex }));
  vend.position.set(ox + 0.9, 1.0, oz + 3.19);
  vend.rotation.y = Math.PI;
  g.add(vend);

  if (o.night) {
    const pts: number[] = [];
    for (let z = -hl + 3.75; z < hl; z += 7.5) for (const x of [-3, 3]) pts.push(x, h - 0.7, z);
    for (const z of [-hl - 0.4, hl + 0.4]) for (const x of [-hw + 1, hw - 1]) pts.push(x, h - 1.4, z);
    pts.push(ox + 0.9, 1.4, oz + 3.1, ox - 0.2, 1.4, oz + 3.1, -hw - 1.4, 9.8, 0);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    g.add(new THREE.Points(pg, depotGlow));
  }
  return g;
}

const depotGlow = new THREE.PointsMaterial({ map: glowTex, size: 2.6, opacity: 0.5, color: 0xfff0cc, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
