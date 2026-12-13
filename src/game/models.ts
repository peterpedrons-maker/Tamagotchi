import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { model } from "./assets";
import { basic, canvasTexture, lambert } from "./materials";
import { pixelTexture, texturedMaterial, Tile } from "./pixel";

/** Vertex-coloured, optionally pixel-textured material shared by most models. */
export const vertexMat = texturedMaterial();
const shadowTex = canvasTexture(32, 32, (g) => {
  const grd = g.createRadialGradient(16, 16, 2, 16, 16, 16);
  grd.addColorStop(0, "rgba(0,0,0,0.38)");
  grd.addColorStop(0.7, "rgba(0,0,0,0.22)");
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

const andonTex = canvasTexture(128, 24, (g) => {
  g.fillStyle = "#b3121b";
  g.fillRect(0, 0, 128, 24);
  g.strokeStyle = "#f0c23a";
  g.lineWidth = 2;
  g.strokeRect(2, 2, 124, 20);
  g.fillStyle = "#ffe27a";
  g.font = "bold 15px 'Arial Black', Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("DEKOTORA", 64, 13);
});

// chrome and glass reflect a soft sky environment (set by setEnvironment)
const chromeMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.9, roughness: 0.24, flatShading: true, envMapIntensity: 1.0 });
const glassMat = new THREE.MeshStandardMaterial({ color: 0x1c2c3d, metalness: 0.4, roughness: 0.08, flatShading: true });

export function setEnvironment(env: THREE.Texture): void {
  chromeMat.envMap = env;
  glassMat.envMap = env;
  chromeMat.needsUpdate = glassMat.needsUpdate = true;
}

/** Cab-over dekotora, seen mostly from behind; origin at ground centre, nose towards -Z. */
export function makeTruck(): TruckModel {
  const group = new THREE.Group();
  const body = new GeoBuilder();
  const shiny = new GeoBuilder();
  const glass = new GeoBuilder();
  const C = 0xc9cfd6; // chrome tint
  const CH = 0xf2f4f7;
  const TIRE = 0x1c1c1f;
  const AXIS_X: [number, number, number] = [0, 0, Math.PI / 2];
  const AXIS_Z: [number, number, number] = [Math.PI / 2, 0, 0];

  // chassis, wheels (dual rear axles), fuel tank
  body.box(2.0, 0.45, 10.4, 0x222326, [0, 0.95, 0]);
  const wheel = (x: number, z: number, dual: boolean) => {
    const out = Math.sign(x);
    body.cyl(0.54, 0.54, dual ? 0.62 : 0.4, 16, TIRE, [x, 0.54, z], AXIS_X);
    shiny.cyl(0.33, 0.33, 0.05, 12, CH, [x + out * (dual ? 0.32 : 0.21), 0.54, z], AXIS_X);
    shiny.cyl(0.12, 0.16, 0.12, 8, C, [x + out * (dual ? 0.36 : 0.25), 0.54, z], AXIS_X);
  };
  for (const x of [-1.03, 1.03]) {
    wheel(x, -3.75, false);
    wheel(x * 0.98, 2.45, true);
    wheel(x * 0.98, 3.75, true);
  }
  shiny.cyl(0.32, 0.32, 1.5, 12, CH, [-1.02, 1.0, -1.7], AXIS_Z);

  // cab
  body.rbox(2.46, 2.5, 2.25, 0.2, 0xf3f2ec, [0, 2.42, -4.42]);
  body.rbox(2.5, 0.34, 2.29, 0.08, 0x1f4fa8, [0, 1.6, -4.42]);
  body.rbox(2.5, 0.1, 2.29, 0.04, 0xc8282b, [0, 1.86, -4.42]);
  glass.rbox(2.26, 1.05, 0.1, 0.05, 0, [0, 2.98, -5.53], [0.08, 0, 0]);
  for (const x of [-1.235, 1.235]) glass.rbox(0.06, 0.92, 1.3, 0.04, 0, [x, 2.98, -4.7]);
  shiny.rbox(1.7, 0.55, 0.1, 0.05, C, [0, 1.98, -5.55]);
  for (let k = 0; k < 4; k++) shiny.box(1.6, 0.04, 0.12, 0x8d949c, [0, 1.8 + k * 0.12, -5.6]);
  for (const x of [-0.95, 0.95]) body.rbox(0.42, 0.24, 0.08, 0.06, 0xfff2bf, [x, 1.32, -5.56]);
  shiny.rbox(2.75, 0.55, 0.45, 0.14, C, [0, 0.85, -5.68]);
  // visor, fender mirrors, roof andon frame
  shiny.rbox(2.62, 0.16, 0.72, 0.06, CH, [0, 3.66, -5.38], [0.3, 0, 0]);
  for (const x of [-1.35, 1.35]) {
    shiny.cyl(0.025, 0.025, 0.9, 5, C, [x, 2.0, -5.55], [0.6, 0, 0]);
    body.rbox(0.16, 0.3, 0.08, 0.03, 0x1b1c1f, [x, 2.4, -5.85]);
  }
  shiny.rbox(2.3, 0.55, 0.8, 0.1, C, [0, 3.98, -4.8]);
  // exhaust stacks
  for (const x of [-1.06, 1.06]) shiny.cyl(0.12, 0.12, 3.6, 8, CH, [x, 3.0, -3.12]);

  // aluminium wing body with chrome trims
  shiny.rbox(2.5, 2.95, 8.1, 0.12, 0xa9b1ba, [0, 2.78, 1.45]);
  for (const x of [-1.27, 1.27]) {
    shiny.rbox(0.1, 0.16, 8.15, 0.04, CH, [x, 4.24, 1.45]);
    shiny.rbox(0.1, 0.16, 8.15, 0.04, CH, [x, 1.32, 1.45]);
  }
  // roof crown above the cab (visible over the box from behind)
  shiny.rbox(2.7, 0.75, 0.3, 0.1, C, [0, 4.6, -2.45]);
  shiny.rbox(2.9, 0.12, 0.34, 0.05, CH, [0, 5.0, -2.45]);
  // rear frame, locking bars and rear andon
  for (const x of [-1.27, 1.27]) shiny.rbox(0.16, 3.0, 0.16, 0.05, CH, [x, 2.78, 5.52]);
  shiny.rbox(2.7, 0.2, 0.18, 0.06, CH, [0, 4.28, 5.52]);
  for (const x of [-0.82, -0.32, 0.32, 0.82]) {
    shiny.cyl(0.035, 0.035, 2.55, 6, CH, [x, 2.75, 5.58]);
    shiny.box(0.08, 0.32, 0.08, C, [x + 0.08, 2.2, 5.62]);
  }
  shiny.rbox(2.5, 0.62, 0.32, 0.1, C, [0, 4.74, 5.36]);
  // side deco bumpers + fishtail rear bumper
  for (const x of [-1.24, 1.24]) shiny.rbox(0.16, 0.3, 4.4, 0.07, C, [x, 1.05, -0.35]);
  shiny.rbox(2.85, 0.62, 0.5, 0.16, C, [0, 0.85, 5.78]);
  shiny.rbox(2.95, 0.12, 0.56, 0.05, CH, [0, 1.2, 5.78]);
  shiny.rbox(2.4, 0.16, 0.3, 0.05, CH, [0, 0.42, 5.82]);
  // long red mud flaps with chrome edge
  for (const x of [-1.0, 1.0]) {
    body.box(0.78, 0.86, 0.04, 0xc8202a, [x, 0.55, 4.62]);
    shiny.box(0.8, 0.08, 0.06, CH, [x, 0.13, 4.62]);
  }

  group.add(new THREE.Mesh(body.build(), vertexMat));
  group.add(new THREE.Mesh(shiny.build(), chromeMat));
  group.add(new THREE.Mesh(glass.build(), glassMat));

  // murals + rear andon
  const rear = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.7), lambert({ map: rearMural, flatShading: false }));
  rear.position.set(0, 2.75, 5.512);
  group.add(rear);
  for (const side of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(7.7, 2.55), lambert({ map: sideMural, flatShading: false }));
    m.position.set(side * 1.256, 2.78, 1.45);
    m.rotation.y = side * Math.PI * 0.5;
    group.add(m);
  }
  const andon = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.44), basic({ map: andonTex }));
  andon.position.set(0, 4.74, 5.525);
  group.add(andon);

  // marker lamps in 3 chasing groups (vertex colour = hue, material colour = on/off)
  const groups = [new GeoBuilder(), new GeoBuilder(), new GeoBuilder()];
  const hues = [0xffb020, 0xff3b2e, 0x4fe36a, 0x3aa0ff, 0xffe14a];
  let k = 0;
  const lamp = (x: number, y: number, z: number, sx = 0.16, sy = 0.16, sz = 0.16) => {
    groups[k % 3].rbox(sx, sy, sz, 0.05, hues[k % hues.length], [x, y, z]);
    k++;
  };
  for (let z = -2.2; z <= 5.3; z += 0.75) {
    lamp(-1.34, 4.38, z);
    lamp(1.34, 4.38, z);
  }
  for (let x = -1.2; x <= 1.21; x += 0.3) lamp(x, 5.1, -2.45, 0.18, 0.18, 0.18);
  for (let x = -1.05; x <= 1.06; x += 0.35) lamp(x, 4.36, 5.6);
  for (let z = -2.3; z <= 1.7; z += 0.5) {
    lamp(-1.34, 1.05, z, 0.08, 0.14, 0.2);
    lamp(1.34, 1.05, z, 0.08, 0.14, 0.2);
  }
  for (let x = -1.15; x <= 1.16; x += 0.23) lamp(x, 0.72, 6.04, 0.14, 0.14, 0.06);
  for (let x = -1.05; x <= 1.06; x += 0.35) lamp(x, 4.32, -4.8, 0.2, 0.2, 0.2);
  const lightMats = groups.map(() => basic({ vertexColors: true }));
  groups.forEach((gb, i) => group.add(new THREE.Mesh(gb.build(), lightMats[i])));

  // round tail / brake lamps on the rear bumper
  const tail = new GeoBuilder();
  for (const x of [-1.2, -0.92, -0.64, 0.64, 0.92, 1.2]) tail.cyl(0.11, 0.11, 0.08, 12, 0xff2a1a, [x, 0.98, 6.05], AXIS_Z);
  const brakeMat = basic({ vertexColors: true, color: 0x777777 });
  group.add(new THREE.Mesh(tail.build(), brakeMat));

  group.add(blobShadow(2.7, 11.5));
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
  .tile(Tile.Bark)
  .box(0.45, 1.6, 0.45, 0x6b4a2c, [0, 0.8, 0])
  .tile(Tile.Foliage)
  .cone(2.3, 4.6, 6, 0x2e6a33, [0, 3.6, 0])
  .cone(1.6, 3.4, 6, 0x377a3a, [0, 5.6, 0])
  .build();

export const broadleaf = new GeoBuilder()
  .tile(Tile.Bark)
  .box(0.5, 2.2, 0.5, 0x6b4a2c, [0, 1.1, 0])
  .tile(Tile.Foliage)
  .ico(2.6, 0x4c8c38, [0, 4.0, 0], [1, 0.85, 1])
  .ico(1.6, 0x5a9a40, [1.2, 5.0, 0.4], [1, 0.85, 1])
  .build();

export const bush = new GeoBuilder().tile(Tile.Foliage).ico(1.3, 0x3f7a32, [0, 0.7, 0], [1.3, 0.7, 1]).build();

export const pole = new GeoBuilder()
  .tile(Tile.Concrete)
  .cyl(0.13, 0.18, 10, 5, 0x9c968a, [0, 5, 0])
  .tile(-1)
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

// ---------------------------------------------------------------------------
// Japanese houses and sakura
// ---------------------------------------------------------------------------

/**
 * Two-storey Japanese house: tiled gable roof with deep eaves, a ground-floor
 * eave band, a wooden balcony on the upper floor and sliding windows.
 * Front faces +Z; origin at ground centre.
 */
function japaneseHouse(wall: number, roof: number, trim: number, wide: boolean, siding = false): THREE.BufferGeometry {
  const b = new GeoBuilder();
  const W = wide ? 9 : 7.4;
  const D = 6.6;
  const GLASS = 0x2b3f55;
  const LIT = 0x5d7b96;
  const WOOD = 0x7a4d2e;
  const wallTile = siding ? Tile.Siding : Tile.Plaster;
  // foundation, floors
  b.tile(Tile.Concrete).box(W + 0.2, 0.45, D + 0.2, 0x8f8c84, [0, 0.22, 0]);
  b.tile(wallTile).box(W, 2.75, D, wall, [0, 1.8, 0]);
  b.box(W - 0.6, 2.6, D - 0.6, wall, [0, 4.55, -0.1]);
  // ground floor eave (small tiled roof band all round)
  b.tile(Tile.Roof).box(W + 1.1, 0.22, D + 1.1, roof, [0, 3.18, 0]);
  b.tile(-1).box(W + 0.7, 0.18, D + 0.7, 0x2a2c30, [0, 3.05, 0]);
  // main gable roof, ridge along X, with overhang
  b.tile(Tile.Roof).roof(W + 1.6, D + 1.8, 1.9, roof, [0, 5.85, -0.1]);
  b.tile(-1).box(W + 1.6, 0.18, D + 1.8, 0x2a2c30, [0, 5.84, -0.1]);
  b.box(W + 1.7, 0.22, 0.36, 0x2f3236, [0, 7.78, -0.1]);
  // ground floor: sliding door, windows with frames
  const zf = D / 2 + 0.03;
  b.tile(Tile.Planks).box(1.9, 2.15, 0.06, WOOD, [-W / 2 + 1.6, 1.53, zf]);
  b.tile(-1);
  b.box(0.08, 2.0, 0.08, 0x3a2a1c, [-W / 2 + 1.6, 1.53, zf + 0.04]);
  b.box(2.4, 1.25, 0.06, GLASS, [W / 2 - 2.0, 1.95, zf]);
  b.box(2.55, 0.12, 0.1, trim, [W / 2 - 2.0, 1.28, zf + 0.03]);
  b.box(0.06, 1.25, 0.08, trim, [W / 2 - 2.0, 1.95, zf + 0.04]);
  // upper floor: balcony door + window, wooden balcony with railing
  const zu = (D - 0.6) / 2 - 0.1 + 0.03;
  b.box(2.6, 1.9, 0.06, LIT, [-0.9, 4.45, zu]);
  b.box(0.06, 1.9, 0.08, trim, [-0.9, 4.45, zu + 0.04]);
  b.box(1.3, 1.0, 0.06, GLASS, [W / 2 - 1.5, 4.8, zu]);
  const bw = W - 1.6;
  b.tile(Tile.Planks);
  b.box(bw, 0.16, 1.25, WOOD, [-0.3, 3.5, zu + 0.62]);
  b.box(bw, 0.1, 0.1, WOOD, [-0.3, 4.42, zu + 1.2]);
  b.box(bw, 0.1, 0.1, WOOD, [-0.3, 3.92, zu + 1.2]);
  for (let x = -bw / 2; x <= bw / 2 + 0.01; x += bw / 6) b.box(0.08, 0.9, 0.08, WOOD, [-0.3 + x, 3.98, zu + 1.2]);
  for (const x of [-bw / 2 - 0.3, bw / 2 - 0.3]) b.box(0.1, 0.9, 1.2, WOOD, [x, 3.98, zu + 0.62]);
  b.tile(-1);
  // laundry pole and air-con unit for everyday life
  b.box(bw * 0.8, 0.04, 0.04, 0x9aa0a6, [-0.3, 5.0, zu + 1.0]);
  b.box(0.8, 0.55, 0.3, 0xe8e8e2, [W / 2 - 1.0, 0.75, zf + 0.15]);
  // side windows
  for (const x of [-W / 2 - 0.03, W / 2 + 0.03]) {
    b.box(0.06, 1.0, 1.4, GLASS, [x, 1.95, 0.6]);
    b.box(0.06, 0.9, 1.2, GLASS, [x * ((W - 0.6) / W), 4.7, -0.4]);
  }
  return b.build();
}

/** Four colour schemes of the Japanese house (walls, roof tiles, trims). */
export const HOUSES: THREE.BufferGeometry[] = [
  japaneseHouse(0xebe3cf, 0x3f4c5e, 0xcfc8b6, false),
  japaneseHouse(0xd9d6cf, 0x4b4f55, 0xf2efe6, true),
  japaneseHouse(0xd8c49c, 0x8e3f2e, 0x6b4a30, false),
  japaneseHouse(0xb98a60, 0x2f5866, 0xe6dccb, true, true),
  japaneseHouse(0xe2dccb, 0x55524e, 0x7a4d2e, false, true),
];

const sakuraCache = new Map<string, THREE.BufferGeometry>();

/** A Quaternius broadleaf tree recoloured as a cherry tree in bloom. */
export function sakuraTree(name: string): THREE.BufferGeometry {
  const hit = sakuraCache.get(name);
  if (hit) return hit;
  const geo = model(name).clone();
  const c = geo.getAttribute("color") as THREE.BufferAttribute;
  const pinks = [new THREE.Color(0xf7b9cf), new THREE.Color(0xf29dbc), new THREE.Color(0xfbd3e1)];
  for (let i = 0; i < c.count; i += 3) {
    const r = c.getX(i);
    const g = c.getY(i);
    const b2 = c.getZ(i);
    if (g > r * 1.05 && g > b2) {
      // leaves: pick a pink per triangle so the canopy keeps its facets
      const p = pinks[(i / 3) % 3 | 0];
      const k = 0.85 + Math.min(0.25, g * 0.4);
      for (let v = 0; v < 3; v++) c.setXYZ(i + v, Math.min(1, p.r * k), Math.min(1, p.g * k), Math.min(1, p.b * k));
    } else {
      // trunk: a bit darker and redder, like cherry bark
      for (let v = 0; v < 3; v++) c.setXYZ(i + v, r * 0.85, g * 0.7, b2 * 0.7);
    }
  }
  geo.userData.imported = true;
  sakuraCache.set(name, geo);
  return geo;
}

// ---------------------------------------------------------------------------
// Grass tufts (alpha-tested crossed quads with a pixel texture)
// ---------------------------------------------------------------------------

const tuftTex = pixelTexture(16, 12, (g) => {
  let seed = 5;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const greens = ["#3f7a2c", "#4f8f34", "#64a63e", "#7dbb4a"];
  for (let k = 0; k < 15; k++) {
    const x = 1 + Math.floor(rnd() * 14);
    const h = 4 + Math.floor(rnd() * 8);
    const lean = rnd() < 0.5 ? -1 : 1;
    for (let y = 0; y < h; y++) {
      g.fillStyle = greens[Math.min(3, Math.floor((y / h) * 4))];
      g.fillRect(x + (y > h * 0.6 ? lean : 0), 11 - y, 1, 1);
    }
  }
  // a few flower heads
  for (const [x, y, c] of [
    [4, 3, "#fff6e8"],
    [11, 2, "#ffd84a"],
  ] as const) {
    g.fillStyle = c;
    g.fillRect(x, y, 2, 1);
  }
});

export const tuftMat = lambert({ map: tuftTex, alphaTest: 0.5, flatShading: false });

/**
 * Two crossed 1.4 × 1.05 m quads, each also added back-to-front so both sides
 * are front faces; all normals point up so the tuft is lit like the ground.
 */
export const grassTuft = (() => {
  const a = new THREE.PlaneGeometry(1.4, 1.05).translate(0, 0.5, 0);
  const quads = [a, a.clone().rotateY(Math.PI / 2), a.clone().rotateY(Math.PI), a.clone().rotateY(-Math.PI / 2)].map((g) => g.toNonIndexed());
  const pos = new Float32Array(quads.flatMap((g) => Array.from(g.getAttribute("position").array)));
  const uv = new Float32Array(quads.flatMap((g) => Array.from(g.getAttribute("uv").array)));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const n = new Float32Array(pos.length);
  for (let i = 1; i < n.length; i += 3) n[i] = 1;
  geo.setAttribute("normal", new THREE.BufferAttribute(n, 3));
  geo.computeBoundingSphere();
  return geo;
})();
