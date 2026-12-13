import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { basic, canvasTexture, lambert } from "./materials";
import { blobShadow, vertexMat } from "./models";

/**
 * The player's dekotora: a Japanese cab-over truck with an aluminium wing box,
 * built from simple shapes but dressed PS1-style with painted textures (cab
 * face, doors, murals) plus lots of chrome and round marker lamps that glow.
 * Origin at ground centre, nose towards -Z.
 */

export interface TruckModel {
  group: THREE.Group;
  /** Three chasing lamp groups: body materials and their glow halos. */
  lightMats: THREE.MeshBasicMaterial[];
  glowMats: THREE.PointsMaterial[];
  brakeMat: THREE.MeshBasicMaterial;
  brakeGlow: THREE.PointsMaterial;
}

// ---------------------------------------------------------------------------
// Painted textures
// ---------------------------------------------------------------------------

type G = CanvasRenderingContext2D;

function rays(g: G, cx: number, cy: number, r: number, n: number, a: string, b: string): void {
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

/** Hokusai-like breaking waves with foam claws along the bottom of a panel. */
function waves(g: G, y: number, w: number, h: number, step: number, seed = 1): void {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const deep = g.createLinearGradient(0, y, 0, h);
  deep.addColorStop(0, "#1f5fae");
  deep.addColorStop(1, "#0d2c66");
  g.fillStyle = deep;
  g.fillRect(0, y, w, h - y);
  for (let row = 0; row < 4; row++) {
    const yy = y + row * step * 0.62;
    for (let x = -step + (row % 2) * (step / 2); x < w + step; x += step) {
      g.fillStyle = row % 2 ? "#2f74c4" : "#255fb0";
      g.beginPath();
      g.arc(x, yy + step * 0.55, step * 0.55, Math.PI, 0);
      g.fill();
      g.strokeStyle = "#f4f7fb";
      g.lineWidth = 1.6;
      g.beginPath();
      g.arc(x, yy + step * 0.55, step * 0.55, Math.PI * 1.08, Math.PI * 1.75);
      g.stroke();
      // foam claws
      g.fillStyle = "#ffffff";
      for (let k = 0; k < 3; k++) {
        const a = Math.PI * (1.2 + k * 0.17);
        g.beginPath();
        g.arc(x + Math.cos(a) * step * 0.55, yy + step * 0.55 + Math.sin(a) * step * 0.55, 1.1 + rnd() * 0.8, 0, Math.PI * 2);
        g.fill();
      }
    }
  }
}

function petals(g: G, w: number, h: number, n: number, seed: number): void {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) {
    const x = rnd() * w;
    const y = rnd() * h * 0.7;
    const r = 1.6 + rnd() * 1.4;
    g.fillStyle = i % 4 ? "#f8b4cd" : "#ffffff";
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      g.beginPath();
      g.arc(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7, r * 0.6, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#e04f86";
    g.fillRect(x - 0.5, y - 0.5, 1, 1);
  }
}

function goldCloud(g: G, x: number, y: number, s: number): void {
  g.fillStyle = "#f3c53c";
  g.strokeStyle = "#8a5a12";
  g.lineWidth = 1;
  for (const [dx, dy, r] of [
    [0, 0, 1],
    [1.1, -0.35, 0.8],
    [2.0, 0.05, 0.9],
    [-1.0, 0.1, 0.7],
  ]) {
    g.beginPath();
    g.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    g.fill();
    g.stroke();
  }
  g.fillRect(x - 1.3 * s, y, 4 * s, 0.9 * s);
}

function frame(g: G, w: number, h: number): void {
  g.strokeStyle = "#6e430c";
  g.lineWidth = 6;
  g.strokeRect(3, 3, w - 6, h - 6);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 3;
  g.strokeRect(3, 3, w - 6, h - 6);
  g.strokeStyle = "#fff4c2";
  g.lineWidth = 1;
  g.strokeRect(5, 5, w - 10, h - 10);
}

function koi(g: G, x: number, y: number, s: number, body: string, spot: string, flip = 1): void {
  g.save();
  g.translate(x, y);
  g.scale(flip * s, s);
  g.rotate(-0.35);
  g.fillStyle = body;
  g.strokeStyle = "#1a1a1a";
  g.lineWidth = 0.8;
  g.beginPath();
  g.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  g.beginPath();
  g.moveTo(-13, 0);
  g.lineTo(-27, -9);
  g.lineTo(-23, 0);
  g.lineTo(-27, 9);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = spot;
  g.beginPath();
  g.ellipse(2, -2, 6, 3.5, 0.2, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.ellipse(-7, 1, 3.5, 2.5, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#111";
  g.beginPath();
  g.arc(11, -2, 1.2, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

/** Side panel of the wing box: dawn sky, Mt Fuji, rising sun, cranes, waves. */
const sideMural = canvasTexture(256, 84, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 84);
  sky.addColorStop(0, "#14306e");
  sky.addColorStop(0.45, "#3d6fc0");
  sky.addColorStop(0.75, "#f2a24a");
  sky.addColorStop(1, "#f6d27a");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 84);
  // rising sun with rays on the right third
  g.save();
  g.beginPath();
  g.rect(160, 0, 96, 84);
  g.clip();
  rays(g, 212, 40, 130, 22, "rgba(200,32,42,0.9)", "rgba(255,236,200,0.9)");
  g.restore();
  g.fillStyle = "#d5141e";
  g.beginPath();
  g.arc(212, 40, 17, 0, Math.PI * 2);
  g.fill();
  // Mt Fuji
  g.fillStyle = "#2a3c78";
  g.beginPath();
  g.moveTo(40, 66);
  g.lineTo(98, 18);
  g.lineTo(110, 18);
  g.lineTo(172, 66);
  g.closePath();
  g.fill();
  g.fillStyle = "#f4f6fb";
  g.beginPath();
  g.moveTo(82, 31);
  g.lineTo(98, 18);
  g.lineTo(110, 18);
  g.lineTo(127, 31);
  for (let x = 127; x >= 82; x -= 5) g.lineTo(x, 31 + ((x / 5) % 2 ? 4 : 0));
  g.closePath();
  g.fill();
  goldCloud(g, 28, 20, 5);
  goldCloud(g, 140, 46, 4);
  goldCloud(g, 60, 52, 4);
  // cranes
  for (const [x, y, k] of [
    [130, 16, 1],
    [150, 24, 0.8],
  ]) {
    g.save();
    g.translate(x, y);
    g.scale(k, k);
    g.strokeStyle = "#ffffff";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-9, -3);
    g.quadraticCurveTo(-3, 2, 0, 0);
    g.quadraticCurveTo(3, 2, 9, -3);
    g.stroke();
    g.fillStyle = "#d5141e";
    g.fillRect(-1, -1, 2, 2);
    g.restore();
  }
  waves(g, 62, 256, 84, 13, 7);
  koi(g, 30, 64, 0.7, "#f07a1a", "#ffffff");
  petals(g, 256, 84, 30, 11);
  frame(g, 256, 84);
  // kanji plate: Tōkaidō, the old Tokyo–Kyoto road
  g.fillStyle = "#14141a";
  g.fillRect(236, 10, 14, 50);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 1;
  g.strokeRect(236.5, 10.5, 13, 49);
  g.fillStyle = "#f6cf48";
  g.font = "bold 11px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  ["東", "海", "道"].forEach((c, i) => g.fillText(c, 243, 19 + i * 15));
});

/** Rear doors: red & white rays, leaping koi, waves and blossoms. */
const rearMural = canvasTexture(100, 116, (g) => {
  rays(g, 50, 54, 120, 24, "#c8202a", "#f6ead0");
  g.fillStyle = "#d5141e";
  g.beginPath();
  g.arc(50, 54, 20, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 2;
  g.beginPath();
  g.arc(50, 54, 22, 0, Math.PI * 2);
  g.stroke();
  koi(g, 52, 56, 1.2, "#ffffff", "#e0381c");
  goldCloud(g, 14, 18, 4);
  goldCloud(g, 74, 24, 4);
  waves(g, 86, 100, 116, 14, 3);
  petals(g, 100, 116, 18, 5);
  frame(g, 100, 116);
  // centre seam of the two doors
  g.fillStyle = "rgba(0,0,0,0.35)";
  g.fillRect(49.5, 6, 1, 104);
});

/** Cab face: tinted windscreen with sun strip, white cab, stripes, headlights. */
const cabFront = canvasTexture(120, 120, (g) => {
  g.fillStyle = "#f4f3ee";
  g.fillRect(0, 0, 120, 120);
  // windscreen
  const ws = g.createLinearGradient(0, 8, 0, 52);
  ws.addColorStop(0, "#1b3d4f");
  ws.addColorStop(0.5, "#3d6f86");
  ws.addColorStop(1, "#1a2b38");
  g.fillStyle = "#15171b";
  g.fillRect(5, 6, 110, 50);
  g.fillStyle = ws;
  g.fillRect(8, 9, 104, 44);
  // sun strip with kanji
  g.fillStyle = "#0f4a3a";
  g.fillRect(8, 9, 104, 9);
  g.fillStyle = "#f6cf48";
  g.font = "bold 7px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("夢 街 道", 60, 13.8);
  // reflections
  g.fillStyle = "rgba(255,255,255,0.22)";
  g.beginPath();
  g.moveTo(20, 53);
  g.lineTo(42, 19);
  g.lineTo(54, 19);
  g.lineTo(32, 53);
  g.fill();
  g.beginPath();
  g.moveTo(64, 53);
  g.lineTo(80, 19);
  g.lineTo(85, 19);
  g.lineTo(69, 53);
  g.fill();
  // centre pillar, wipers, dashboard figures
  g.fillStyle = "#15171b";
  g.fillRect(59, 9, 2, 44);
  g.strokeStyle = "#111";
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(22, 52);
  g.lineTo(52, 44);
  g.moveTo(68, 52);
  g.lineTo(98, 44);
  g.stroke();
  // blue & red stripes
  g.fillStyle = "#1f4fa8";
  g.fillRect(0, 60, 120, 9);
  g.fillStyle = "#c8282b";
  g.fillRect(0, 70, 120, 3);
  // grille
  const gr = g.createLinearGradient(0, 76, 0, 100);
  gr.addColorStop(0, "#f2f5f8");
  gr.addColorStop(0.5, "#8d97a2");
  gr.addColorStop(1, "#e4e9ee");
  g.fillStyle = gr;
  g.fillRect(24, 76, 72, 26);
  g.fillStyle = "#2b2f36";
  for (let y = 79; y < 100; y += 4) g.fillRect(27, y, 66, 2);
  g.fillStyle = "#f6cf48";
  g.beginPath();
  g.arc(60, 89, 5, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#c8202a";
  g.beginPath();
  g.arc(60, 89, 3, 0, Math.PI * 2);
  g.fill();
  // quad headlights + amber indicators
  for (const x of [4, 100]) {
    g.fillStyle = "#c9ced4";
    g.fillRect(x, 78, 16, 22);
    g.fillStyle = "#fffbe6";
    g.fillRect(x + 2, 80, 12, 8);
    g.fillRect(x + 2, 90, 12, 8);
    g.fillStyle = "rgba(160,190,220,0.6)";
    g.fillRect(x + 3, 81, 4, 3);
    g.fillRect(x + 3, 91, 4, 3);
  }
  g.fillStyle = "#f59a1a";
  g.fillRect(4, 104, 16, 6);
  g.fillRect(100, 104, 16, 6);
  // lower panel
  g.fillStyle = "#2a2d33";
  g.fillRect(0, 112, 120, 8);
});

/** Cab door: window and door on the left of the image (the front of the cab). */
const cabSide = canvasTexture(110, 120, (g) => {
  g.fillStyle = "#f4f3ee";
  g.fillRect(0, 0, 110, 120);
  // door window and quarter glass
  g.fillStyle = "#15171b";
  g.fillRect(6, 6, 74, 46);
  const ws = g.createLinearGradient(0, 8, 80, 52);
  ws.addColorStop(0, "#3d6f86");
  ws.addColorStop(1, "#162633");
  g.fillStyle = ws;
  g.fillRect(9, 9, 68, 40);
  g.fillStyle = "rgba(255,255,255,0.2)";
  g.beginPath();
  g.moveTo(14, 49);
  g.lineTo(34, 9);
  g.lineTo(44, 9);
  g.lineTo(24, 49);
  g.fill();
  g.fillStyle = "#15171b";
  g.fillRect(84, 10, 20, 36);
  g.fillStyle = "#33505f";
  g.fillRect(86, 12, 16, 32);
  // stripes, matching the face
  g.fillStyle = "#1f4fa8";
  g.fillRect(0, 60, 110, 9);
  g.fillStyle = "#c8282b";
  g.fillRect(0, 70, 110, 3);
  // door shut lines, handle, little sakura crest
  g.strokeStyle = "#8e8f8c";
  g.lineWidth = 1;
  g.strokeRect(4.5, 4.5, 78, 104);
  g.fillStyle = "#9aa2aa";
  g.fillRect(62, 78, 14, 4);
  g.fillStyle = "#e05a8c";
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
    g.beginPath();
    g.arc(30 + Math.cos(a) * 5, 90 + Math.sin(a) * 5, 4, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = "#f6cf48";
  g.beginPath();
  g.arc(30, 90, 2.5, 0, Math.PI * 2);
  g.fill();
  // steps
  g.fillStyle = "#2a2d33";
  g.fillRect(0, 110, 110, 10);
  g.fillStyle = "#b9c0c7";
  g.fillRect(10, 112, 40, 3);
});

/** Rear andon (light box) with the truck's name. */
const andonTex = canvasTexture(128, 26, (g) => {
  const bg = g.createLinearGradient(0, 0, 0, 26);
  bg.addColorStop(0, "#d61f2a");
  bg.addColorStop(1, "#8d0f17");
  g.fillStyle = bg;
  g.fillRect(0, 0, 128, 26);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 2;
  g.strokeRect(2, 2, 124, 22);
  g.fillStyle = "#fff1a8";
  g.font = "bold 17px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("東海道 丸", 64, 14);
});

const flapTex = canvasTexture(32, 36, (g) => {
  g.fillStyle = "#c8202a";
  g.fillRect(0, 0, 32, 36);
  g.fillStyle = "#ffffff";
  g.font = "bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("夢", 16, 18);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 1.5;
  g.strokeRect(2, 2, 28, 32);
});

export const glowTex = canvasTexture(
  32,
  32,
  (g) => {
    const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.25, "rgba(255,255,255,0.55)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 32, 32);
  },
  1,
);

// chrome and glass reflect a soft sky environment (set by setEnvironment)
const chromeMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.92, roughness: 0.2, flatShading: true, envMapIntensity: 1.05 });

export function setEnvironment(env: THREE.Texture): void {
  chromeMat.envMap = env;
  chromeMat.needsUpdate = true;
}

function plane(w: number, h: number, mat: THREE.Material, x: number, y: number, z: number, ry = 0, mirror = false): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(w, h);
  if (mirror) {
    // flip the image, not the geometry (scaling by -1 turns the face inwards)
    const uv = geo.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  }
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.y = ry;
  return m;
}

export function makeTruck(): TruckModel {
  const group = new THREE.Group();
  const body = new GeoBuilder();
  const shiny = new GeoBuilder();
  const C = 0xc9cfd6; // chrome tint
  const CH = 0xf2f4f7;
  const GOLD = 0xf0c23a;
  const TIRE = 0x1a1a1d;
  const AX: [number, number, number] = [0, 0, Math.PI / 2];
  const AZ: [number, number, number] = [Math.PI / 2, 0, 0];

  // chassis, wheels (dual rear axles), fuel tank, air tanks
  body.box(2.0, 0.45, 10.4, 0x1f2023, [0, 0.95, 0]);
  const wheel = (x: number, z: number, dual: boolean) => {
    const out = Math.sign(x);
    body.cyl(0.55, 0.55, dual ? 0.64 : 0.42, 18, TIRE, [x, 0.55, z], AX);
    body.cyl(0.42, 0.42, dual ? 0.66 : 0.44, 18, 0x2a2a2e, [x, 0.55, z], AX);
    shiny.cyl(0.36, 0.36, 0.05, 16, CH, [x + out * (dual ? 0.33 : 0.22), 0.55, z], AX);
    shiny.cyl(0.14, 0.2, 0.16, 10, C, [x + out * (dual ? 0.38 : 0.27), 0.55, z], AX);
    // hub nut ring
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      shiny.box(0.05, 0.05, 0.05, CH, [x + out * (dual ? 0.37 : 0.26), 0.55 + Math.sin(a) * 0.25, z + Math.cos(a) * 0.25]);
    }
  };
  for (const x of [-1.03, 1.03]) {
    wheel(x, -3.75, false);
    wheel(x * 0.98, 2.45, true);
    wheel(x * 0.98, 3.75, true);
  }
  shiny.cyl(0.33, 0.33, 1.5, 14, CH, [-1.0, 1.0, -1.7], AZ);
  shiny.cyl(0.2, 0.2, 0.9, 10, C, [1.0, 1.0, -1.4], AZ);

  // cab shell (faces are covered by the painted planes below)
  body.rbox(2.46, 2.5, 2.25, 0.16, 0xf4f3ee, [0, 2.42, -4.42]);
  // big chrome front bumper with fog lamps and a lip
  shiny.rbox(2.8, 0.55, 0.5, 0.16, C, [0, 0.86, -5.7]);
  shiny.rbox(2.9, 0.12, 0.56, 0.05, CH, [0, 1.17, -5.7]);
  shiny.rbox(2.5, 0.14, 0.4, 0.05, CH, [0, 0.52, -5.78]);
  // chrome sun visor over the windscreen, with a lamp row
  shiny.rbox(2.7, 0.18, 0.8, 0.07, CH, [0, 3.72, -5.4], [0.32, 0, 0]);
  // fender mirrors on long stays, under-mirror
  for (const x of [-1.38, 1.38]) {
    shiny.cyl(0.025, 0.025, 1.0, 6, C, [x, 2.0, -5.6], [0.62, 0, 0]);
    body.rbox(0.18, 0.34, 0.08, 0.03, 0x1b1c1f, [x, 2.45, -5.92]);
    shiny.rbox(0.2, 0.36, 0.04, 0.02, C, [x, 2.45, -5.87]);
  }
  // roof: chrome crown with andon frame
  shiny.rbox(2.36, 0.5, 0.9, 0.1, C, [0, 3.98, -4.75]);
  shiny.rbox(2.5, 0.08, 1.0, 0.03, CH, [0, 4.25, -4.75]);
  // yamato exhaust stacks behind the cab, with gold tips
  for (const x of [-1.07, 1.07]) {
    shiny.cyl(0.12, 0.12, 3.7, 10, CH, [x, 3.0, -3.12]);
    shiny.cyl(0.15, 0.12, 0.3, 10, GOLD, [x, 4.95, -3.12]);
  }

  // aluminium wing box with chrome trims and corner posts
  shiny.rbox(2.5, 2.95, 8.1, 0.1, 0xa9b1ba, [0, 2.78, 1.45]);
  for (const x of [-1.27, 1.27]) {
    shiny.rbox(0.1, 0.16, 8.15, 0.04, CH, [x, 4.24, 1.45]);
    shiny.rbox(0.1, 0.16, 8.15, 0.04, CH, [x, 1.32, 1.45]);
    for (const z of [-2.58, 5.48]) shiny.rbox(0.14, 3.0, 0.14, 0.04, CH, [x, 2.78, z]);
  }
  // roof crown at the front of the box (seen over the cab from behind)
  shiny.rbox(2.7, 0.8, 0.32, 0.1, C, [0, 4.62, -2.45]);
  shiny.rbox(2.95, 0.12, 0.36, 0.05, CH, [0, 5.04, -2.45]);
  for (const x of [-1.42, 1.42]) shiny.rbox(0.1, 1.0, 0.3, 0.04, CH, [x, 4.5, -2.45], [0, 0, x > 0 ? -0.35 : 0.35]);
  // rear: frame, locking bars, ladder, andon box
  shiny.rbox(2.7, 0.2, 0.18, 0.06, CH, [0, 4.28, 5.52]);
  for (const x of [-0.78, -0.3, 0.3, 0.78]) {
    shiny.cyl(0.035, 0.035, 2.55, 6, CH, [x, 2.75, 5.58]);
    shiny.box(0.09, 0.34, 0.09, C, [x + 0.08, 2.2, 5.63]);
  }
  for (const x of [1.02, 1.32]) shiny.cyl(0.03, 0.03, 2.9, 6, CH, [x, 2.6, 5.66]);
  for (let y = 1.3; y < 4.0; y += 0.35) shiny.cyl(0.022, 0.022, 0.32, 5, CH, [1.17, y, 5.66], AX);
  shiny.rbox(2.55, 0.68, 0.34, 0.1, C, [0, 4.76, 5.36]);
  // side guards ("sode"): chrome skirts between the wheels
  for (const x of [-1.25, 1.25]) {
    shiny.rbox(0.14, 0.42, 4.6, 0.07, C, [x, 1.06, -0.55]);
    shiny.rbox(0.16, 0.08, 4.62, 0.03, GOLD, [x, 1.3, -0.55]);
  }
  // fishtail rear bumper: layered chrome with swept-up fins
  shiny.rbox(2.9, 0.64, 0.52, 0.16, C, [0, 0.86, 5.8]);
  shiny.rbox(3.0, 0.12, 0.58, 0.05, CH, [0, 1.22, 5.8]);
  shiny.rbox(2.4, 0.16, 0.32, 0.05, CH, [0, 0.43, 5.84]);
  for (const x of [-1.55, 1.55]) shiny.rbox(0.42, 0.14, 0.5, 0.05, CH, [x, 1.36, 5.8], [0, 0, x > 0 ? 0.45 : -0.45]);

  group.add(new THREE.Mesh(body.build(), vertexMat));
  group.add(new THREE.Mesh(shiny.build(), chromeMat));

  // painted faces
  const flat = (map: THREE.Texture) => lambert({ map, flatShading: false });
  group.add(plane(2.36, 2.42, flat(cabFront), 0, 2.42, -5.552, Math.PI));
  // the door is drawn on the left of the image: mirror it on the right-hand side
  group.add(plane(2.12, 2.42, flat(cabSide), 1.234, 2.42, -4.42, Math.PI / 2, true));
  group.add(plane(2.12, 2.42, flat(cabSide), -1.234, 2.42, -4.42, -Math.PI / 2));
  const side = flat(sideMural);
  group.add(plane(7.75, 2.6, side, 1.257, 2.78, 1.45, Math.PI / 2));
  group.add(plane(7.75, 2.6, side, -1.257, 2.78, 1.45, -Math.PI / 2));
  group.add(plane(2.3, 2.72, flat(rearMural), 0, 2.76, 5.512));
  const andon = basic({ map: andonTex });
  group.add(plane(2.35, 0.48, andon, 0, 4.76, 5.535));
  group.add(plane(2.2, 0.42, andon, 0, 3.98, -5.21, Math.PI));
  const flapMat = lambert({ map: flapTex, flatShading: false, side: THREE.DoubleSide });
  for (const x of [-1.0, 1.0]) group.add(plane(0.78, 0.9, flapMat, x, 0.56, 4.62));

  // ------------------------------------------------------------------------
  // round marker lamps in 3 chasing groups (+ glow halos)
  // ------------------------------------------------------------------------
  const groups = [new GeoBuilder(), new GeoBuilder(), new GeoBuilder()];
  const halos: number[][] = [[], [], []];
  const haloCols: number[][] = [[], [], []];
  const hues = [0xffb020, 0xff3b2e, 0x4fe36a, 0x3aa0ff, 0xffe14a, 0xff6ad5];
  const tmp = new THREE.Color();
  let k = 0;
  /** dir: "x" lamps face sideways, "z" face back/forward, "y" sit on top. */
  const lamp = (x: number, y: number, z: number, dir: "x" | "z" | "y", r = 0.09, hue?: number) => {
    const gi = k % 3;
    const h = hue ?? hues[k % hues.length];
    const rot = dir === "x" ? AX : dir === "z" ? AZ : undefined;
    groups[gi].cyl(r, r, 0.07, 10, h, [x, y, z], rot);
    halos[gi].push(x + (dir === "x" ? Math.sign(x) * 0.06 : 0), y + (dir === "y" ? 0.05 : 0), z + (dir === "z" ? Math.sign(z) * 0.06 : 0));
    tmp.setHex(h);
    haloCols[gi].push(tmp.r, tmp.g, tmp.b);
    k++;
  };
  // along the top edges of the box and the side guards
  for (let z = -2.2; z <= 5.3; z += 0.55) {
    lamp(-1.33, 4.38, z, "x");
    lamp(1.33, 4.38, z, "x");
  }
  for (let z = -2.6; z <= 1.6; z += 0.38) {
    lamp(-1.33, 1.06, z, "x", 0.07);
    lamp(1.33, 1.06, z, "x", 0.07);
  }
  // box crown and cab crown, facing back / forward
  for (let x = -1.2; x <= 1.21; x += 0.24) lamp(x, 4.62, -2.28, "z", 0.08);
  for (let x = -1.1; x <= 1.11; x += 0.22) lamp(x, 4.31, -5.22, "z", 0.06);
  for (let x = -1.15; x <= 1.16; x += 0.23) lamp(x, 3.83, -5.78, "z", 0.07);
  // rear frame top, both rear posts, andon box edge
  for (let x = -1.15; x <= 1.16; x += 0.23) lamp(x, 4.36, 5.64, "z", 0.08);
  for (let y = 1.5; y <= 4.1; y += 0.32) {
    lamp(-1.27, y, 5.58, "z", 0.07);
    lamp(1.27, y, 5.58, "z", 0.07);
  }
  for (let x = -1.1; x <= 1.11; x += 0.275) lamp(x, 5.12, 5.36, "y", 0.07);
  // front bumper and rear bumper lamp rows
  for (let x = -1.2; x <= 1.21; x += 0.3) lamp(x, 0.86, -5.97, "z", 0.08, 0xffb020);
  for (let x = -1.3; x <= 1.31; x += 0.2) lamp(x, 0.62, 6.08, "z", 0.065);
  const lightMats = groups.map(() => basic({ vertexColors: true }));
  groups.forEach((gb, i) => group.add(new THREE.Mesh(gb.build(), lightMats[i])));
  const glowMats = halos.map(() => new THREE.PointsMaterial({ map: glowTex, size: 0.85, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }));
  halos.forEach((pts, i) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(haloCols[i], 3));
    const p = new THREE.Points(geo, glowMats[i]);
    p.renderOrder = 2;
    group.add(p);
  });

  // round tail / brake lamps on the rear bumper
  const tail = new GeoBuilder();
  const tailPts: number[] = [];
  for (const x of [-1.24, -0.95, -0.66, 0.66, 0.95, 1.24]) {
    tail.cyl(0.12, 0.12, 0.08, 14, 0xff2a1a, [x, 0.98, 6.07], AZ);
    tailPts.push(x, 0.98, 6.14);
  }
  const brakeMat = basic({ vertexColors: true, color: 0x777777 });
  group.add(new THREE.Mesh(tail.build(), brakeMat));
  const bg = new THREE.BufferGeometry();
  bg.setAttribute("position", new THREE.Float32BufferAttribute(tailPts, 3));
  const brakeGlow = new THREE.PointsMaterial({ map: glowTex, size: 1.3, color: 0xff3020, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const bp = new THREE.Points(bg, brakeGlow);
  bp.renderOrder = 2;
  group.add(bp);

  group.add(blobShadow(2.7, 11.6));
  return { group, lightMats, glowMats, brakeMat, brakeGlow };
}
