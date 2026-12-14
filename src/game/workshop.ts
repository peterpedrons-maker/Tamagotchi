import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { basic, canvasTexture, lambert } from "./materials";
import { vertexMat } from "./models";
import { Tile } from "./pixel";
import { glowTex } from "./truck";

/**
 * The workshop (整備工場) interior where the truck is dressed up: a big steel
 * shed with a painted concrete floor, green dado walls, skylights and pendant
 * lamps, tool cabinets, tyre stacks, oil drums, a workbench and a wall of
 * dekotora parts (chrome bumpers, marker lamps, mudflaps). The truck stands
 * at the origin, nose towards -Z; the camera orbits inside.
 */

const W = 34; // across (x)
const L = 46; // along the truck (z)
const H = 11;

function poster(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  return canvasTexture(w, h, draw);
}

const shopSign = poster(200, 40, (g) => {
  g.fillStyle = "#15171b";
  g.fillRect(0, 0, 200, 40);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 3;
  g.strokeRect(3, 3, 194, 34);
  g.fillStyle = "#f6cf48";
  g.font = "bold 22px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("デコトラ 整備工場", 100, 21);
});

const safetyBanner = poster(120, 30, (g) => {
  g.fillStyle = "#1f7a3a";
  g.fillRect(0, 0, 120, 30);
  g.fillStyle = "#ffffff";
  g.fillRect(8, 11, 14, 8);
  g.fillRect(11, 8, 8, 14);
  g.font = "bold 16px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillText("安全第一", 30, 16);
});

const partsPoster = poster(60, 80, (g) => {
  g.fillStyle = "#f4efe0";
  g.fillRect(0, 0, 60, 80);
  g.fillStyle = "#c8202a";
  g.fillRect(0, 0, 60, 16);
  g.fillStyle = "#ffffff";
  g.font = "bold 10px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("電飾パーツ", 30, 8);
  const cols = ["#ffb020", "#ff3b2e", "#4fe36a", "#3aa0ff", "#ff6ad5", "#ffe14a"];
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 4; k++) {
      g.fillStyle = cols[(r * 4 + k) % cols.length];
      g.beginPath();
      g.arc(10 + k * 13, 26 + r * 13, 4.5, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.fillStyle = "#15171b";
  g.font = "bold 8px Arial, sans-serif";
  g.fillText("SALE ¥980~", 30, 74);
});

const truckPoster = poster(80, 56, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 56);
  sky.addColorStop(0, "#1b2a5a");
  sky.addColorStop(1, "#e2603a");
  g.fillStyle = sky;
  g.fillRect(0, 0, 80, 56);
  g.fillStyle = "#15171b";
  g.fillRect(10, 26, 50, 18);
  g.fillRect(60, 30, 12, 14);
  const cols = ["#ffb020", "#ff3b2e", "#4fe36a", "#3aa0ff"];
  for (let k = 0; k < 14; k++) {
    g.fillStyle = cols[k % cols.length];
    g.fillRect(11 + k * 4, 24, 2, 2);
  }
  g.fillStyle = "#f6cf48";
  g.font = "bold 11px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "center";
  g.fillText("一番星", 40, 14);
  g.strokeStyle = "#f6cf48";
  g.strokeRect(1.5, 1.5, 77, 53);
});

const daylight = poster(8, 8, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 8);
  gr.addColorStop(0, "#dfefff");
  gr.addColorStop(1, "#f6f2e4");
  g.fillStyle = gr;
  g.fillRect(0, 0, 8, 8);
});

export class Workshop {
  readonly scene = new THREE.Scene();
  private lampMats: THREE.PointsMaterial[] = [];

  constructor() {
    const { scene } = this;
    scene.background = new THREE.Color(0x1a1c22);
    const hemi = new THREE.HemisphereLight(0xfff4e0, 0x7a7466, 1.7);
    scene.add(hemi);
    // daylight through the skylights, casting the truck's shadow on the floor
    const sun = new THREE.DirectionalLight(0xfff1d6, 1.6);
    sun.position.set(-8, 30, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    const sc = sun.shadow.camera;
    sc.left = -14;
    sc.right = 14;
    sc.top = 14;
    sc.bottom = -14;
    sc.near = 5;
    sc.far = 60;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.05;
    scene.add(sun, sun.target);
    const fill = new THREE.DirectionalLight(0xbfd8ff, 0.45);
    fill.position.set(10, 8, -20);
    scene.add(fill);

    const b = new GeoBuilder();
    const hw = W / 2;
    const hl = L / 2;
    const STEEL = 0x3d4a5c;
    // floor: concrete with a painted work bay and walkways
    b.tile(Tile.Concrete).box(W, 0.2, L, 0x9c9a93, [0, -0.1, 0]);
    b.tile(-1);
    const line = (x: number, z: number, w: number, l: number, c = 0xf0c23a) => b.box(w, 0.02, l, c, [x, 0.01, z]);
    line(-4.2, 0, 0.18, 16);
    line(4.2, 0, 0.18, 16);
    line(0, -8, 8.58, 0.18);
    line(0, 8, 8.58, 0.18);
    for (let z = -hl + 2; z < hl - 1; z += 2.4) line(-hw + 4, z, 0.5, 1.2, 0x2f7d4f);
    // oil stains under the truck
    for (const [x, z, r] of [
      [0.6, -3, 1.2],
      [-0.4, 2.5, 0.9],
      [0.2, 6, 0.7],
    ]) {
      b.cyl(r, r, 0.02, 12, 0x55534d, [x, 0.015, z]);
    }
    // walls: green dado, corrugated metal above, a band of windows high up
    b.tile(Tile.Plaster);
    for (const x of [-hw, hw]) b.box(0.3, 1.6, L, 0x2f6e52, [x, 0.8, 0]);
    for (const z of [-hl, hl]) b.box(W, 1.6, 0.3, 0x2f6e52, [0, 0.8, z]);
    b.tile(Tile.Siding);
    for (const x of [-hw, hw]) b.box(0.25, H - 1.6, L, 0xc3cbd2, [x, 1.6 + (H - 1.6) / 2, 0]);
    b.box(W, H - 1.6, 0.25, 0xc3cbd2, [0, 1.6 + (H - 1.6) / 2, -hl]);
    // back wall with a big open roll-up door
    const door = 14;
    for (const s of [-1, 1]) b.box((W - door) / 2, H - 1.6, 0.25, 0xc3cbd2, [s * (door / 2 + (W - door) / 4), 1.6 + (H - 1.6) / 2, hl]);
    b.box(door, H - 8.5, 0.25, 0xc3cbd2, [0, 8.5 + (H - 8.5) / 2, hl]);
    b.tile(-1).box(door + 0.4, 0.9, 0.9, 0x8d969e, [0, 8.1, hl - 0.4]);
    for (const x of [-door / 2, door / 2]) {
      for (let k = 0; k < 8; k++) b.box(0.4, 0.5, 0.4, k % 2 ? 0x15161a : 0xf0c23a, [x, 0.25 + k * 0.5, hl - 0.1]);
    }
    // columns and roof trusses
    for (let z = -hl; z <= hl + 0.01; z += 9.2) {
      for (const x of [-hw + 0.3, hw - 0.3]) b.box(0.5, H, 0.5, STEEL, [x, H / 2, z]);
      b.box(W, 0.45, 0.35, STEEL, [0, H - 0.2, z]);
      for (const s of [-1, 1]) b.box(hw, 0.3, 0.3, STEEL, [(s * hw) / 2, H + 1.2, z], [0, 0, -s * 0.14]);
      b.box(0.25, 1.4, 0.25, STEEL, [0, H + 0.6, z]);
    }
    b.tile(Tile.Siding).roof(L + 1, W + 1, 2.6, 0x7d8894, [0, H, 0]);
    b.tile(-1);
    // tool cabinets along the left wall
    const cab = (x: number, z: number, c: number) => {
      b.box(1.2, 1.5, 2.2, c, [x, 0.75, z]);
      for (let k = 0; k < 5; k++) b.box(0.02, 0.06, 1.9, 0x15161a, [x + 0.61, 0.25 + k * 0.27, z]);
      b.box(1.25, 0.08, 2.25, 0x2a2c30, [x, 1.52, z]);
    };
    cab(-hw + 1.2, -12, 0xc8202a);
    cab(-hw + 1.2, -9.6, 0xc8202a);
    cab(-hw + 1.2, -7.2, 0x1f4fa8);
    // workbench with a vice and tools
    b.box(1.4, 0.1, 5, 0x8a6a44, [-hw + 1.3, 1.0, -2]);
    for (const z of [-4.3, 0.3]) for (const x of [-hw + 0.8, -hw + 1.8]) b.box(0.1, 1.0, 0.1, 0x2a2c30, [x, 0.5, z]);
    b.box(0.3, 0.25, 0.4, 0x3d6f86, [-hw + 1.4, 1.17, -3.6]);
    b.box(0.08, 1.4, 4.2, 0x6e7680, [-hw + 0.25, 2.3, -2]);
    for (let k = 0; k < 9; k++) b.box(0.05, 0.4 + (k % 3) * 0.15, 0.06, 0xc9cfd6, [-hw + 0.35, 2.4, -3.8 + k * 0.45]);
    // tyre stacks and oil drums in the corners
    const tyres = (x: number, z: number, n: number) => {
      for (let k = 0; k < n; k++) {
        b.cyl(0.55, 0.55, 0.4, 14, 0x1a1a1d, [x, 0.2 + k * 0.42, z]);
        b.cyl(0.3, 0.3, 0.42, 10, 0x3a3a3e, [x, 0.2 + k * 0.42, z]);
      }
    };
    tyres(-hw + 1.4, 6, 5);
    tyres(-hw + 2.6, 6.4, 4);
    tyres(-hw + 1.4, 7.4, 3);
    for (const [x, z, c] of [
      [hw - 1.2, 12, 0x1f4fa8],
      [hw - 2.2, 12.4, 0xc8202a],
      [hw - 1.3, 13.2, 0x2f7d4f],
      [hw - 2.4, 13.6, 0x1f4fa8],
    ] as const) {
      b.cyl(0.42, 0.42, 1.0, 12, c, [x, 0.5, z]);
      b.cyl(0.43, 0.43, 0.05, 12, 0xd0d4d8, [x, 1.0, z]);
    }
    // the parts wall on the right: shelves with chrome bumpers, visors and mudflaps
    for (const y of [1.2, 2.6, 4.0]) b.box(1.0, 0.08, 14, 0x6e7680, [hw - 0.7, y, -4]);
    for (const z of [-11, -4, 3]) b.box(0.08, 4.2, 0.08, 0x2a2c30, [hw - 0.25, 2.1, z]);
    const chrome = new GeoBuilder();
    for (const z of [-9, -4.5]) chrome.rbox(0.5, 0.45, 3.4, 0.12, 0xdfe4ea, [hw - 0.7, 1.5, z]);
    for (const z of [-9.5, -6.5, -3.5, -0.5]) chrome.rbox(0.4, 0.5, 2.4, 0.1, 0xc9cfd6, [hw - 0.7, 2.9, z]);
    for (const z of [-10, -7, -4, -1]) chrome.cyl(0.14, 0.14, 1.0, 10, 0xf2f4f7, [hw - 0.7, 4.55, z], [0, 0, 0]);
    chrome.rbox(0.3, 1.0, 5, 0.12, 0xdfe4ea, [hw - 0.3, 6.2, -4]);
    for (const z of [6, 8, 10]) {
      b.box(0.05, 1.1, 0.9, 0xc8202a, [hw - 0.2, 2.2, z]);
      b.box(0.06, 0.12, 0.95, 0xf0c23a, [hw - 0.2, 2.8, z]);
    }
    // hydraulic lift posts beside the bay, compressor, ladder
    for (const z of [-6, 6]) {
      b.box(0.5, 4.5, 0.5, 0x2f6fb0, [-6.2, 2.25, z]);
      b.box(0.7, 0.2, 0.7, 0x2f6fb0, [-6.2, 0.1, z]);
      b.box(1.6, 0.12, 0.3, 0xf0c23a, [-5.4, 0.9, z]);
    }
    b.box(1.0, 0.9, 1.6, 0x2f7d4f, [hw - 1.5, 0.45, 17]);
    b.cyl(0.45, 0.45, 1.6, 12, 0x2f7d4f, [hw - 1.5, 1.4, 17], [Math.PI / 2, 0, 0]);
    for (const x of [-0.3, 0.3]) b.box(0.08, 3.6, 0.08, 0xd0d4d8, [-hw + 0.5 + x, 1.8, 14], [0.12, 0, 0]);
    for (let k = 0; k < 8; k++) b.box(0.6, 0.05, 0.05, 0xd0d4d8, [-hw + 0.5, 0.3 + k * 0.42, 14 - 0.05 * k]);
    // fire extinguishers
    for (const [x, z] of [
      [-hw + 0.5, -16],
      [hw - 0.5, 15],
    ]) {
      b.cyl(0.16, 0.16, 0.7, 10, 0xd5141e, [x, 0.35, z]);
    }
    // pendant lamps: a cord and a cone shade per truss bay
    const lampPts: number[] = [];
    for (let z = -hl + 4.6; z < hl; z += 9.2) {
      for (const x of [-7, 0, 7]) {
        b.box(0.04, 2.6, 0.04, 0x15161a, [x, H - 1.3, z]);
        b.cone(0.75, 0.55, 10, 0x2f6e52, [x, H - 2.8, z]);
        lampPts.push(x, H - 3.15, z);
      }
    }
    const shell = new THREE.Mesh(b.build(), vertexMat);
    shell.receiveShadow = true;
    shell.castShadow = true;
    scene.add(shell);
    const chromeMesh = new THREE.Mesh(chrome.build(), new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: 0xffffff, flatShading: true }));
    scene.add(chromeMesh);

    // glowing lamp bulbs and the shelf of marker lamps
    const glow = (pts: number[], cols: number[] | null, size: number) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      if (cols) g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
      const m = new THREE.PointsMaterial({ map: glowTex, size, color: cols ? 0xffffff : 0xfff1c8, vertexColors: !!cols, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      this.lampMats.push(m);
      scene.add(new THREE.Points(g, m));
    };
    glow(lampPts, null, 3.2);
    const markers: number[] = [];
    const mcols: number[] = [];
    const hues = [0xffb020, 0xff3b2e, 0x4fe36a, 0x3aa0ff, 0xff6ad5, 0xffe14a];
    const c = new THREE.Color();
    for (let k = 0; k < 18; k++) {
      markers.push(hw - 0.75, 4.3, -10.6 + k * 0.7);
      c.setHex(hues[k % hues.length]);
      mcols.push(c.r, c.g, c.b);
    }
    glow(markers, mcols, 0.9);
    const bulbs = new GeoBuilder();
    for (let k = 0; k < 18; k++) bulbs.cyl(0.1, 0.1, 0.12, 8, hues[k % hues.length], [hw - 0.75, 4.25, -10.6 + k * 0.7]);
    scene.add(new THREE.Mesh(bulbs.build(), basic({ vertexColors: true })));

    // daylight in the open door and the skylights
    const outside = new THREE.Mesh(new THREE.PlaneGeometry(door, 8.5), basic({ map: daylight }));
    outside.position.set(0, 4.25, hl + 0.3);
    outside.rotation.y = Math.PI;
    scene.add(outside);
    for (let z = -hl + 4.6; z < hl; z += 9.2) {
      for (const s of [-1, 1]) {
        const sky = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), basic({ color: 0xe6f0f8 }));
        sky.position.set(s * 6, H + 1.15, z);
        sky.rotation.set(-Math.PI / 2, 0, s * -0.16);
        scene.add(sky);
      }
    }
    // signs and posters
    const decal = (tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, ry: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lambert({ map: tex }));
      m.position.set(x, y, z);
      m.rotation.y = ry;
      scene.add(m);
    };
    decal(shopSign, 12, 2.4, 0, 8.4, -hl + 0.2, 0);
    decal(safetyBanner, 6, 1.5, 0, 9.6, hl - 0.2, Math.PI);
    decal(partsPoster, 1.5, 2, -hw + 0.2, 4.2, -9, Math.PI / 2);
    decal(truckPoster, 2.4, 1.7, -hw + 0.2, 4.4, 3, Math.PI / 2);
    decal(truckPoster, 2.4, 1.7, hw - 0.2, 6.6, 9, -Math.PI / 2);
  }

  update(time: number): void {
    // the marker lamps on the parts shelf chase like on a truck
    const m = this.lampMats[1];
    if (m) m.opacity = 0.65 + Math.sin(time * 6) * 0.3;
  }
}
