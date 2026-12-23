import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { basic, canvasTexture } from "./materials";
import { texturedMaterial, Tile } from "./surfaces";

/** Expressway furniture: guard rails, poles, lamps, signs, block walls. */

/** Matte painted / concrete / earthen parts (vertex colours + surface layers). */
export const vertexMat = texturedMaterial({ roughness: 0.68 });
/** Galvanised steel. */
export const steelMat = texturedMaterial({ roughness: 0.42, metalness: 0.85 });
/** Seen from both sides (roofs from inside, thin sheets). */
export const sheetMat = texturedMaterial({ roughness: 0.62, side: THREE.DoubleSide });

/** Round shadow blob for things without a real shadow. */
export function blobShadow(w: number, l: number): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.25, l * 1.12).rotateX(-Math.PI / 2), blobMat);
  m.position.y = 0.025;
  m.renderOrder = 1;
  return m;
}
const blobTex = canvasTexture(128, 128, (g) => {
  const d = g.createRadialGradient(64, 64, 18, 64, 64, 64);
  d.addColorStop(0, "rgba(0,0,0,.72)");
  d.addColorStop(0.6, "rgba(0,0,0,.45)");
  d.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = d;
  g.fillRect(0, 0, 128, 128);
}, 1);
const blobMat = basic({ map: blobTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });

/** Extrudes a profile (x, y pairs) one metre along Z, centred. */
function extrude(profile: [number, number][], both = true): THREE.BufferGeometry {
  const p: number[] = [];
  const q = (a: [number, number], b: [number, number]) =>
    p.push(a[0], a[1], 0.5, b[0], b[1], 0.5, b[0], b[1], -0.5, a[0], a[1], 0.5, b[0], b[1], -0.5, a[0], a[1], -0.5);
  for (let i = 0; i < profile.length - 1; i++) {
    q(profile[i], profile[i + 1]);
    if (both) q(profile[i + 1], profile[i]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}

const GALV = 0xb4b8ba;

/** One metre of W-beam rail (two waves), scaled along Z per segment. Faces -x and +x. */
export const railPiece = (() => {
  const wave: [number, number][] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    wave.push([0.05 * Math.cos(t * Math.PI * 4) * 0.8, 0.47 + t * 0.33]);
  }
  return new GeoBuilder().add(extrude(wave), GALV).build();
})();

/** Post with block-out and an amber/white reflector. */
export const railPost = new GeoBuilder()
  .cyl(0.057, 0.057, 0.92, 10, GALV, [0, 0.42, 0])
  .cyl(0.06, 0.02, 0.03, 10, GALV, [0, 0.89, 0])
  .box(0.12, 0.2, 0.1, GALV, [0, 0.64, 0])
  .build();

export const reflector = new GeoBuilder().cyl(0.045, 0.045, 0.02, 12, 0xffb02a, [0, 0.98, 0], [Math.PI / 2, 0, 0]).cyl(0.052, 0.052, 0.012, 12, 0x22252a, [0, 0.98, 0], [Math.PI / 2, 0, 0]).build();

/** Concrete utility pole with cross arms (9.0 and 8.2 m), insulators, transformer and cables. */
export const pole = (() => {
  const b = new GeoBuilder();
  const C = 0x8d8c86;
  b.tile(Tile.Concrete).cyl(0.13, 0.19, 10.4, 12, C, [0, 5.2, 0]);
  b.tile(-1);
  b.box(2.5, 0.09, 0.09, 0x74787a, [0, 9.0, 0.16]);
  b.box(1.7, 0.09, 0.09, 0x74787a, [0, 8.2, 0.16]);
  for (const [x, y] of [[-1.1, 9.0], [1.1, 9.0], [0.7, 8.2], [-0.7, 8.2], [0, 10.4]]) {
    b.cyl(0.05, 0.07, 0.2, 8, 0xe2e0d8, [x, y + 0.14, 0.16]);
    b.cyl(0.08, 0.08, 0.03, 8, 0xe2e0d8, [x, y + 0.12, 0.16]);
  }
  b.cyl(0.3, 0.3, 0.85, 16, 0x9a9d9c, [0.46, 7.2, 0]);
  b.cyl(0.32, 0.32, 0.06, 16, 0x8a8d8c, [0.46, 7.64, 0]);
  b.box(0.5, 0.06, 0.08, 0x74787a, [0.2, 6.9, 0]);
  b.box(0.3, 0.5, 0.24, 0xc9c8c0, [-0.02, 5.9, 0.24]);
  for (let k = 0; k < 7; k++) b.box(0.42, 0.025, 0.03, 0x5f6264, [0, 2.2 + k * 0.45, 0], [0, k % 2 ? 0 : Math.PI / 2, 0]);
  // yellow and black guard at the foot
  for (let k = 0; k < 4; k++) b.cyl(0.196, 0.198, 0.22, 12, k % 2 ? 0x17181a : 0xe0b01c, [0, 0.6 + k * 0.22, 0]);
  return b.build();
})();

/** Expressway lamp: tapered column with a curved arm towards -x and an LED head. */
export const LAMP_HEAD = new THREE.Vector3(-3.1, 9.62, 0);
export const roadLamp = (() => {
  const b = new GeoBuilder();
  const C = 0x9da3a6;
  b.cyl(0.075, 0.13, 8.2, 12, C, [0, 4.1, 0]);
  b.cyl(0.17, 0.2, 0.5, 12, C, [0, 0.25, 0]);
  let px = 0;
  let py = 8.2;
  for (let k = 1; k <= 8; k++) {
    const t = k / 8;
    const x = -2.6 * t;
    const y = 8.2 + 1.5 * Math.sin((t * Math.PI) / 2);
    const len = Math.hypot(x - px, y - py) + 0.04;
    b.cyl(0.06, 0.066, len, 8, C, [(x + px) / 2, (y + py) / 2, 0], [0, 0, Math.atan2(-(x - px), y - py)]);
    px = x;
    py = y;
  }
  b.rbox(0.95, 0.11, 0.34, 0.05, 0x767c80, [-3.0, 9.7, 0]);
  return b.build();
})();
/** The lit panel under the head. */
export const lampPanel = new THREE.BoxGeometry(0.7, 0.03, 0.24).translate(LAMP_HEAD.x, LAMP_HEAD.y + 0.01, 0);
export const lampOff = new THREE.MeshStandardMaterial({ color: 0xd8dcd8, roughness: 0.3 });
export const lampOn = basic({ color: new THREE.Color(1, 0.86, 0.62).multiplyScalar(14) });

/** Concrete block wall along a house lot, one metre long; scaled along Z. */
export const blockWall = new GeoBuilder()
  .tile(Tile.Block)
  .box(0.15, 1.2, 1, 0xa8a59c, [0, 0.6, 0])
  .tile(Tile.Concrete)
  .box(0.2, 0.08, 1, 0x9a978e, [0, 1.24, 0])
  .build();

/** Drinks machine; front towards +z. */
export const vending = new GeoBuilder()
  .rbox(1.0, 1.85, 0.75, 0.04, 0xc3201c, [0, 0.95, -0.38])
  .box(0.86, 0.85, 0.02, 0xdfe9ee, [0, 1.38, 0.005])
  .box(0.86, 0.42, 0.02, 0x17181a, [0, 0.42, 0.005])
  .box(0.2, 0.3, 0.025, 0xb9bdc0, [0.3, 0.8, 0.008])
  .build();

/** Curved traffic mirror. */
export const mirror = new GeoBuilder()
  .cyl(0.045, 0.045, 2.9, 10, 0xd8641c, [0, 1.45, 0])
  .cyl(0.42, 0.42, 0.06, 24, 0xd8641c, [0, 2.75, 0.05], [Math.PI / 2, 0, 0])
  .cyl(0.36, 0.36, 0.02, 24, 0x9fb0b8, [0, 2.75, 0.09], [Math.PI / 2, 0, 0])
  .build();

/** Parked farm truck stand-ins are in traffic.ts; here only hay rolls and a greenhouse. */
export const greenhouse = (() => {
  const b = new GeoBuilder();
  const R = 2.6;
  const L = 22;
  const arc: [number, number][] = [];
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14) * Math.PI;
    arc.push([-Math.cos(a) * R, 0.9 + Math.sin(a) * 1.9]);
  }
  const g = extrude([[-R, 0], ...arc, [R, 0]], false).scale(1, 1, L);
  b.add(g, 0xdfe5e4);
  for (let z = -L / 2; z <= L / 2 + 0.01; z += 1.1) {
    for (let i = 0; i < 14; i++) {
      const [x0, y0] = arc[i];
      const [x1, y1] = arc[i + 1];
      b.box(Math.hypot(x1 - x0, y1 - y0) + 0.03, 0.035, 0.035, 0x9aa1a3, [(x0 + x1) / 2, (y0 + y1) / 2 + 0.02, z], [0, 0, Math.atan2(y1 - y0, x1 - x0)]);
    }
  }
  for (const s of [-1, 1]) {
    b.box(R * 2, 0.95, 0.05, 0xd2dad8, [0, 0.48, (s * L) / 2]);
    b.cyl(1.9, R, 0.05, 20, 0xd2dad8, [0, 0.95, (s * L) / 2], [Math.PI / 2, 0, 0]);
    b.box(1.6, 1.9, 0.06, 0x7d8688, [0, 0.95, (s * L) / 2 + s * 0.03]);
  }
  return b.build();
})();

// ---------------------------------------------------------------------------
// Signs
// ---------------------------------------------------------------------------

const JP = "'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
const signCache = new Map<string, THREE.CanvasTexture>();

function cached(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  let t = signCache.get(key);
  if (!t) signCache.set(key, (t = canvasTexture(w, h, draw, 1)));
  return t;
}

function plate(g: CanvasRenderingContext2D, w: number, h: number, bg: string, fg = "#ffffff", r = 26): void {
  g.fillStyle = bg;
  g.beginPath();
  g.roundRect(0, 0, w, h, r);
  g.fill();
  g.strokeStyle = fg;
  g.lineWidth = 7;
  g.beginPath();
  g.roundRect(11, 11, w - 22, h - 22, r - 8);
  g.stroke();
}

/** Green expressway sign: kanji, Latin name and distance. */
export function guideSign(jp: string, latin: string, km: string): THREE.CanvasTexture {
  return cached(`g|${jp}|${km}`, 1024, 384, (g) => {
    plate(g, 1024, 384, "#0b6b45");
    g.fillStyle = "#ffffff";
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.font = `800 150px ${JP}`;
    g.fillText(jp, 62, 150, 560);
    g.font = "700 74px Rubik, Arial, sans-serif";
    g.fillText(latin, 66, 292, 560);
    g.textAlign = "right";
    g.font = "800 176px Rubik, Arial, sans-serif";
    g.fillText(km, 860, 205, 300);
    g.font = "700 78px Rubik, Arial, sans-serif";
    g.fillText("km", 972, 246);
  });
}

/** Blue sign for the end of the stage. */
export function exitSign(jp: string, latin: string, label: string): THREE.CanvasTexture {
  return cached(`x|${jp}|${label}`, 1024, 384, (g) => {
    plate(g, 1024, 384, "#0b6b45");
    g.fillStyle = "#e9c21c";
    g.beginPath();
    g.roundRect(52, 50, 300, 92, 16);
    g.fill();
    g.fillStyle = "#14161a";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `800 66px ${JP}`;
    g.fillText("出口 EXIT", 202, 98, 280);
    g.fillStyle = "#ffffff";
    g.textAlign = "left";
    g.font = `800 140px ${JP}`;
    g.fillText(jp, 60, 222, 620);
    g.font = "700 66px Rubik, Arial, sans-serif";
    g.fillText(latin, 64, 326, 560);
    g.textAlign = "right";
    g.font = `700 54px Rubik, ${JP}`;
    g.fillText(label, 960, 326, 420);
    // arrow
    g.strokeStyle = "#ffffff";
    g.lineWidth = 26;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(780, 250);
    g.lineTo(890, 130);
    g.moveTo(800, 122);
    g.lineTo(896, 122);
    g.lineTo(896, 220);
    g.stroke();
  });
}

export function billboardTexture(title: string, sub: string, bg: string, fg: string): THREE.CanvasTexture {
  return cached(`b|${title}`, 1024, 430, (g) => {
    const d = g.createLinearGradient(0, 0, 1024, 430);
    d.addColorStop(0, bg);
    d.addColorStop(1, bg);
    g.fillStyle = d;
    g.fillRect(0, 0, 1024, 430);
    g.globalAlpha = 0.12;
    g.fillStyle = fg;
    for (let i = 0; i < 40; i++) {
      g.save();
      g.translate(830, 215);
      g.rotate((i / 40) * Math.PI * 2);
      g.fillRect(-9, 0, 18, 700);
      g.restore();
    }
    g.globalAlpha = 1;
    g.fillStyle = fg;
    g.textAlign = "left";
    g.textBaseline = "middle";
    g.font = `900 150px Bungee, ${JP}`;
    g.fillText(title, 60, 168, 900);
    g.font = `700 66px Rubik, ${JP}`;
    g.fillText(sub, 64, 316, 900);
  });
}
