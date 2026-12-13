import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { model } from "./assets";
import { basic, canvasTexture, lambert } from "./ps1";

export const vertexMat = lambert({ vertexColors: true });
const shadowTex = canvasTexture(32, 32, (g) => {
  const grd = g.createRadialGradient(16, 16, 2, 16, 16, 16);
  grd.addColorStop(0, "rgba(0,0,0,0.55)");
  grd.addColorStop(0.7, "rgba(0,0,0,0.35)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
});
const shadowMat = basic({ map: shadowTex, transparent: true, depthWrite: false });
const shadowGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

export function blobShadow(w: number, l: number): THREE.Mesh {
  const m = new THREE.Mesh(shadowGeo, shadowMat);
  m.scale.set(w * 1.35, 1, l * 1.15);
  m.position.y = 0.04;
  m.renderOrder = 1;
  return m;
}

// ---------------------------------------------------------------------------
// Dekotora truck
// ---------------------------------------------------------------------------

function drawRays(g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, n: number, a: string, b: string): void {
  const r = Math.hypot(w, h) * 1.2;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 1) / n) * Math.PI * 2;
    g.fillStyle = i % 2 ? a : b;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r);
    g.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
    g.closePath();
    g.fill();
  }
}

function drawWaves(g: CanvasRenderingContext2D, y: number, w: number, h: number, step: number): void {
  g.fillStyle = "#1c4c9a";
  g.fillRect(0, y, w, h - y);
  for (let row = 0; row < 4; row++) {
    const yy = y + row * step * 0.7;
    for (let x = -step + (row % 2) * (step / 2); x < w + step; x += step) {
      g.fillStyle = row % 2 ? "#2d6cc0" : "#235aa8";
      g.beginPath();
      g.arc(x, yy + step * 0.5, step * 0.5, Math.PI, 0);
      g.fill();
      g.strokeStyle = "#e9f1f7";
      g.lineWidth = 2;
      g.beginPath();
      g.arc(x, yy + step * 0.5, step * 0.5, Math.PI * 1.05, Math.PI * 1.7);
      g.stroke();
    }
  }
}

function goldFrame(g: CanvasRenderingContext2D, w: number, h: number): void {
  g.strokeStyle = "#7a4a10";
  g.lineWidth = 6;
  g.strokeRect(3, 3, w - 6, h - 6);
  g.strokeStyle = "#f0c23a";
  g.lineWidth = 3;
  g.strokeRect(3, 3, w - 6, h - 6);
}

function sakura(g: CanvasRenderingContext2D, w: number, h: number, n: number, seed: number): void {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) {
    const x = rnd() * w;
    const y = rnd() * h * 0.6;
    g.fillStyle = i % 3 ? "#f6a9c8" : "#ffffff";
    g.fillRect(Math.floor(x), Math.floor(y), 3, 3);
    g.fillStyle = "#e0558f";
    g.fillRect(Math.floor(x) + 1, Math.floor(y) + 1, 1, 1);
  }
}

const rearMural = canvasTexture(96, 112, (g) => {
  drawRays(g, 48, 58, 96, 112, 20, "#c8202a", "#f3e6c8");
  g.fillStyle = "#d4161f";
  g.beginPath();
  g.arc(48, 58, 22, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#ff5a3c";
  g.beginPath();
  g.arc(43, 52, 8, 0, Math.PI * 2);
  g.fill();
  drawWaves(g, 82, 96, 112, 16);
  sakura(g, 96, 112, 14, 3);
  goldFrame(g, 96, 112);
});

const sideMural = canvasTexture(256, 80, (g) => {
  const grd = g.createLinearGradient(0, 0, 0, 80);
  grd.addColorStop(0, "#123a7a");
  grd.addColorStop(1, "#2f8fbf");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 80);
  // sun + rays on the right
  g.save();
  g.beginPath();
  g.rect(150, 0, 106, 80);
  g.clip();
  drawRays(g, 214, 34, 110, 80, 18, "#c8202a", "#f3e6c8");
  g.restore();
  g.fillStyle = "#d4161f";
  g.beginPath();
  g.arc(214, 34, 18, 0, Math.PI * 2);
  g.fill();
  // golden cloud swirls
  g.strokeStyle = "#f0c23a";
  g.lineWidth = 3;
  for (const [cx, cy] of [
    [40, 22],
    [80, 16],
    [120, 26],
  ]) {
    g.beginPath();
    g.arc(cx, cy, 9, Math.PI * 0.2, Math.PI * 1.9);
    g.stroke();
    g.beginPath();
    g.arc(cx + 4, cy, 4, 0, Math.PI * 1.5);
    g.stroke();
  }
  // koi
  for (const [x, y, c] of [
    [56, 48, "#f07a1a"],
    [110, 44, "#f2f2f2"],
  ] as const) {
    g.fillStyle = c;
    g.beginPath();
    g.ellipse(x, y, 16, 7, -0.15, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(x - 14, y + 2);
    g.lineTo(x - 26, y - 6);
    g.lineTo(x - 24, y + 10);
    g.fill();
    g.fillStyle = "#c8202a";
    g.fillRect(x - 2, y - 4, 8, 4);
    g.fillStyle = "#111";
    g.fillRect(x + 11, y - 2, 2, 2);
  }
  drawWaves(g, 58, 256, 80, 14);
  sakura(g, 256, 80, 26, 11);
  goldFrame(g, 256, 80);
});

export interface TruckModel {
  group: THREE.Group;
  lightMats: THREE.MeshBasicMaterial[];
  brakeMat: THREE.MeshBasicMaterial;
}

const CHROME = 0xc7ccd3;
const CHROME_HI = 0xeef1f4;
const DARK = 0x1b1c1f;

/** Cab-over dekotora seen mostly from behind; origin at ground centre, nose towards -Z. */
export function makeTruck(): TruckModel {
  const group = new THREE.Group();
  const b = new GeoBuilder();

  // chassis + wheels
  b.box(2.2, 0.5, 10.6, DARK, [0, 0.9, 0]);
  for (const z of [-3.7, 2.4, 3.75]) {
    for (const x of [-1.02, 1.02]) {
      b.box(0.56, 1.06, 1.06, 0x151515, [x, 0.53, z]);
      b.box(0.05, 0.56, 0.56, CHROME_HI, [x * 1.27, 0.53, z]);
    }
  }
  // cab (cab-over), white with blue/red stripes
  b.box(2.46, 2.55, 2.3, 0xf1f0ea, [0, 2.38, -4.35]);
  b.box(2.5, 0.34, 2.34, 0x1f4fa8, [0, 1.55, -4.35]);
  b.box(2.5, 0.12, 2.34, 0xc8282b, [0, 1.85, -4.35]);
  b.box(2.32, 1.0, 0.06, 0x223548, [0, 2.95, -5.5]);
  for (const x of [-1.24, 1.24]) b.box(0.05, 0.9, 1.3, 0x223548, [x, 2.95, -4.6]);
  // visor + roof crown
  b.box(2.6, 0.18, 0.7, CHROME, [0, 3.62, -5.35], [0.25, 0, 0]);
  b.box(2.4, 0.55, 0.9, CHROME, [0, 3.95, -4.8]);
  b.box(2.6, 0.5, 0.35, CHROME_HI, [0, 0.82, -5.62]);
  // exhaust stacks
  for (const x of [-1.0, 1.0]) b.cyl(0.11, 0.11, 2.9, 6, CHROME_HI, [x, 3.0, -3.05]);
  // cargo box (aluminium wing body) + chrome trims
  b.box(2.5, 2.9, 8.0, 0xaeb6bf, [0, 2.75, 1.4]);
  for (const x of [-1.27, 1.27]) {
    b.box(0.08, 0.14, 8.1, CHROME_HI, [x, 4.22, 1.4]);
    b.box(0.08, 0.14, 8.1, CHROME_HI, [x, 1.3, 1.4]);
  }
  b.box(2.6, 0.16, 0.12, CHROME_HI, [0, 4.24, 5.42]);
  for (const x of [-1.27, 1.27]) b.box(0.12, 2.95, 0.12, CHROME_HI, [x, 2.75, 5.42]);
  b.box(2.5, 0.1, 8.0, 0x9aa2ab, [0, 4.21, 1.4]);
  // decorative chrome side bumpers + rear deco bumper
  for (const x of [-1.2, 1.2]) b.box(0.12, 0.22, 4.2, CHROME, [x, 1.05, -0.3]);
  b.box(2.75, 0.55, 0.36, CHROME, [0, 0.82, 5.62]);
  b.box(2.75, 0.1, 0.4, CHROME_HI, [0, 1.12, 5.62]);
  // red mud flaps, long, dekotora style
  for (const x of [-1.0, 1.0]) b.box(0.72, 0.75, 0.04, 0xc8202a, [x, 0.48, 4.6]);

  group.add(new THREE.Mesh(b.build(), vertexMat));

  // murals
  const rear = new THREE.Mesh(new THREE.PlaneGeometry(2.36, 2.75), lambert({ map: rearMural }));
  rear.position.set(0, 2.75, 5.41);
  group.add(rear);
  for (const side of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(7.7, 2.6), lambert({ map: sideMural }));
    m.position.set(side * 1.262, 2.75, 1.4);
    m.rotation.y = side * Math.PI * 0.5;
    group.add(m);
  }

  // marker lights in 3 chasing groups (vertex colour = hue, material colour = on/off)
  const groups = [new GeoBuilder(), new GeoBuilder(), new GeoBuilder()];
  const hues = [0xffb020, 0xff3b2e, 0x4fe36a, 0x3aa0ff, 0xffe14a];
  let k = 0;
  const lamp = (x: number, y: number, z: number, s = 0.17) => {
    groups[k % 3].box(s, s, s, hues[k % hues.length], [x, y, z]);
    k++;
  };
  for (let z = -2.4; z <= 5.2; z += 0.84) {
    lamp(-1.32, 4.32, z);
    lamp(1.32, 4.32, z);
  }
  for (let x = -1.1; x <= 1.11; x += 0.44) lamp(x, 4.36, 5.45);
  for (let z = -2.0; z <= 1.6; z += 0.6) {
    lamp(-1.28, 1.05, z, 0.15);
    lamp(1.28, 1.05, z, 0.15);
  }
  for (let x = -1.2; x <= 1.21; x += 0.3) lamp(x, 0.82, 5.82, 0.16);
  // crown lamps on the cab roof
  for (let x = -1.05; x <= 1.06; x += 0.35) lamp(x, 4.3, -4.8, 0.2);
  const lightMats = groups.map(() => basic({ vertexColors: true }));
  groups.forEach((gb, i) => group.add(new THREE.Mesh(gb.build(), lightMats[i])));

  // tail / brake lamps
  const tail = new GeoBuilder();
  for (const x of [-1.05, -0.75, 0.75, 1.05]) tail.box(0.22, 0.22, 0.08, 0xff2a1a, [x, 1.38, 5.47]);
  const brakeMat = basic({ vertexColors: true, color: 0x777777 });
  group.add(new THREE.Mesh(tail.build(), brakeMat));

  group.add(blobShadow(2.6, 11));
  return { group, lightMats, brakeMat };
}

// ---------------------------------------------------------------------------
// Traffic
// ---------------------------------------------------------------------------

export type CarKind = "kei" | "bus" | "boxtruck" | "model";

export interface CarSpec {
  kind: CarKind;
  /** Kenney Car Kit model name (kind "model"). */
  model?: string;
  length: number;
  width: number;
  speed: [number, number];
  colors: number[];
  weight: number;
}

const ANY = [0xffffff];
export const CAR_SPECS: CarSpec[] = [
  { kind: "model", model: "sedan", length: 4.4, width: 1.8, speed: [17, 22], colors: ANY, weight: 14 },
  { kind: "model", model: "hatchback-sports", length: 4.2, width: 1.75, speed: [18, 23], colors: ANY, weight: 8 },
  { kind: "model", model: "suv", length: 4.6, width: 1.85, speed: [16, 21], colors: ANY, weight: 10 },
  { kind: "model", model: "taxi", length: 4.5, width: 1.8, speed: [16, 21], colors: ANY, weight: 9 },
  { kind: "model", model: "van", length: 4.7, width: 1.8, speed: [15, 20], colors: ANY, weight: 9 },
  { kind: "model", model: "truck", length: 5.0, width: 1.85, speed: [15, 20], colors: ANY, weight: 7 },
  { kind: "model", model: "delivery", length: 5.8, width: 2.1, speed: [14, 18], colors: ANY, weight: 7 },
  { kind: "model", model: "garbage-truck", length: 6.2, width: 2.25, speed: [13, 16], colors: ANY, weight: 2 },
  { kind: "model", model: "police", length: 4.6, width: 1.8, speed: [18, 22], colors: ANY, weight: 2 },
  { kind: "model", model: "ambulance", length: 5.6, width: 2.0, speed: [17, 21], colors: ANY, weight: 2 },
  { kind: "kei", length: 3.4, width: 1.48, speed: [13, 17], colors: [0xf3f3ef, 0xdad8cf], weight: 10 },
  { kind: "bus", length: 11, width: 2.45, speed: [14, 18], colors: [0xe9e3cf], weight: 6 },
  { kind: "boxtruck", length: 8, width: 2.3, speed: [14, 18], colors: [0x2f62b4, 0x2f8a4e, 0xd9d9d4], weight: 6 },
];

export function pickCarSpec(r: number): CarSpec {
  const total = CAR_SPECS.reduce((a, c) => a + c.weight, 0);
  let x = r * total;
  for (const c of CAR_SPECS) if ((x -= c.weight) < 0) return c;
  return CAR_SPECS[0];
}

const GLASS = 0x26384a;
const TAIL = 0xd8231c;
const geoCache = new Map<string, THREE.BufferGeometry>();

function wheels(b: GeoBuilder, w: number, zs: number[], r = 0.34): void {
  for (const z of zs) for (const x of [-w / 2 + 0.12, w / 2 - 0.12]) b.box(0.26, r * 2, r * 2, 0x141414, [x, r, z]);
}

function carGeometry(spec: CarSpec, color: number): THREE.BufferGeometry {
  const kind = spec.kind;
  const key = `${spec.model ?? kind}:${color}`;
  const hit = geoCache.get(key);
  if (hit) return hit;
  if (spec.model) {
    const src = model(spec.model);
    const size = src.boundingBox!.getSize(new THREE.Vector3());
    const k = spec.width / size.x;
    const geo = src.clone().scale(k, k, spec.length / size.z);
    geo.computeBoundingSphere();
    geoCache.set(key, geo);
    return geo;
  }
  const b = new GeoBuilder();
  switch (kind) {
    case "kei":
      b.box(1.48, 1.3, 1.3, color, [0, 1.0, -1.05]);
      b.box(1.4, 0.55, 0.06, GLASS, [0, 1.35, -1.71]);
      b.box(1.4, 0.45, 0.06, GLASS, [0, 1.4, -0.4]);
      b.box(1.48, 0.12, 2.1, 0x8a8c8e, [0, 0.62, 0.65]);
      for (const x of [-0.7, 0.7]) b.box(0.06, 0.4, 2.1, color, [x, 0.88, 0.65]);
      b.box(1.48, 0.4, 0.06, color, [0, 0.88, 1.68]);
      for (const x of [-0.55, 0.55]) b.box(0.25, 0.15, 0.06, TAIL, [x, 0.62, 1.71]);
      wheels(b, 1.48, [-1.05, 1.1], 0.3);
      break;
    case "bus":
      b.box(2.45, 2.7, 11, color, [0, 1.75, 0]);
      b.box(2.47, 0.35, 11.02, 0x2e7d4f, [0, 1.0, 0]);
      b.box(2.47, 0.85, 9.4, GLASS, [0, 2.35, -0.4]);
      b.box(2.1, 0.7, 0.06, GLASS, [0, 2.4, 5.51]);
      b.box(2.2, 0.25, 0.06, 0x2e7d4f, [0, 1.25, 5.51]);
      for (const x of [-1.0, 1.0]) b.box(0.25, 0.4, 0.06, TAIL, [x, 0.95, 5.51]);
      wheels(b, 2.45, [-3.6, 3.4], 0.48);
      break;
    case "boxtruck":
      b.box(2.2, 2.0, 1.9, 0xf0efe8, [0, 1.55, -3.05]);
      b.box(2.0, 0.75, 0.06, GLASS, [0, 2.1, -4.0]);
      b.box(2.0, 0.4, 7.9, 0x222222, [0, 0.75, 0]);
      b.box(2.3, 2.6, 5.8, color, [0, 2.25, 1.05]);
      b.box(2.32, 0.3, 5.82, 0xf0efe8, [0, 3.2, 1.05]);
      for (const x of [-0.95, 0.95]) b.box(0.25, 0.25, 0.06, TAIL, [x, 0.85, 3.96]);
      wheels(b, 2.2, [-3.0, 2.6], 0.45);
      break;
  }
  const geo = b.build();
  geoCache.set(key, geo);
  return geo;
}

export function makeCar(spec: CarSpec, color: number): THREE.Group {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(carGeometry(spec, color), vertexMat));
  g.add(blobShadow(spec.width, spec.length));
  return g;
}

// ---------------------------------------------------------------------------
// Scenery pieces (unit-ish geometries used by InstancedMesh)
// ---------------------------------------------------------------------------

export const conifer = new GeoBuilder()
  .box(0.45, 1.6, 0.45, 0x5b3c22, [0, 0.8, 0])
  .cone(2.3, 4.6, 6, 0x2e6a33, [0, 3.6, 0])
  .cone(1.6, 3.4, 6, 0x377a3a, [0, 5.6, 0])
  .build();

export const broadleaf = new GeoBuilder()
  .box(0.5, 2.2, 0.5, 0x5b3c22, [0, 1.1, 0])
  .ico(2.6, 0x4c8c38, [0, 4.0, 0], [1, 0.85, 1])
  .ico(1.6, 0x5a9a40, [1.2, 5.0, 0.4], [1, 0.85, 1])
  .build();

export const bush = new GeoBuilder().ico(1.3, 0x3f7a32, [0, 0.7, 0], [1.3, 0.7, 1]).build();

export const pole = new GeoBuilder()
  .cyl(0.13, 0.18, 10, 5, 0x8c8578, [0, 5, 0])
  .box(2.4, 0.14, 0.14, 0x5d5a55, [0, 9.0, 0])
  .box(1.6, 0.12, 0.12, 0x5d5a55, [0, 8.2, 0])
  .build();

export const railPiece = new GeoBuilder().box(0.08, 0.34, 1, 0xd4d6d2, [0, 0.62, 0]).build();
export const railPost = new GeoBuilder().box(0.13, 0.75, 0.13, 0x8b8e8a, [0, 0.38, 0]).build();

/** Unit box with its base at y=0 (houses / apartments are scaled per instance). */
export const unitBox = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
export const unitRoof = new GeoBuilder().roof(1, 1, 1, 0xffffff, [0, 0, 0]).build();

export const apartmentTex = canvasTexture(16, 16, (g) => {
  g.fillStyle = "#c9c6bc";
  g.fillRect(0, 0, 16, 16);
  for (let y = 1; y < 16; y += 4) {
    for (let x = 1; x < 16; x += 4) {
      g.fillStyle = (x * 7 + y * 3) % 5 === 0 ? "#e8d68a" : "#3b4d62";
      g.fillRect(x, y, 2, 2);
    }
  }
  g.fillStyle = "#a9a69c";
  for (let y = 3; y < 16; y += 4) g.fillRect(0, y, 16, 1);
});
apartmentTex.wrapS = apartmentTex.wrapT = THREE.RepeatWrapping;

export function signTexture(lines: string[], bg = "#1f6f43"): THREE.CanvasTexture {
  return canvasTexture(128, 48, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 128, 48);
    g.strokeStyle = "#f2f2ee";
    g.lineWidth = 2;
    g.strokeRect(3, 3, 122, 42);
    g.fillStyle = "#f2f2ee";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "bold 15px Arial, sans-serif";
    g.fillText(lines[0], 64, lines.length > 1 ? 17 : 24);
    if (lines[1]) {
      g.font = "bold 12px Arial, sans-serif";
      g.fillText(lines[1], 64, 34);
    }
  });
}

export function billboardTexture(text: string, sub: string, bg: string, fg: string): THREE.CanvasTexture {
  return canvasTexture(96, 40, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 96, 40);
    g.fillStyle = fg;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "bold 16px Arial Black, Arial, sans-serif";
    g.fillText(text, 48, 16);
    g.font = "bold 9px Arial, sans-serif";
    g.fillText(sub, 48, 32);
  });
}
