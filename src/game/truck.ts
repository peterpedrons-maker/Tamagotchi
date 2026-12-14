import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { basic, canvasTexture, lambert } from "./materials";
import { blobShadow, vertexMat } from "./models";
import { type Colour, colourOf, DEFAULT_LOOK, type Slot, type TruckLook } from "./garage";

/**
 * The player's dekotora: a Japanese cab-over truck with an aluminium wing box,
 * built from simple shapes but dressed PS1-style with painted textures (cab
 * face, doors, murals) plus lots of chrome and round marker lamps that glow.
 * Origin at ground centre, nose towards -Z.
 */

export interface TruckModel {
  group: THREE.Group;
  /** materials and geometries made for this truck only (freed by disposeTruck) */
  own: THREE.Material[];
  /** Three chasing lamp groups: body materials and their glow halos. */
  lightMats: THREE.MeshBasicMaterial[];
  glowMats: THREE.PointsMaterial[];
  brakeMat: THREE.MeshBasicMaterial;
  brakeGlow: THREE.PointsMaterial;
  /** marker lamp pattern ("efeito das luzes") */
  effect: string;
  /** underglow neon: tube material, ground pools, colours and pattern */
  neon: { mode: string; hues: THREE.Color[]; tubes: THREE.MeshBasicMaterial | null; pools: THREE.MeshBasicMaterial[] };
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

/** Colour of the mural frames (set just before a mural is painted). */
let frameCol = "#f6cf48";

function shade(hex: string, k: number): string {
  const c = new THREE.Color(hex);
  if (k > 0) c.lerp(new THREE.Color(1, 1, 1), k);
  else c.multiplyScalar(1 + k);
  return `#${c.getHexString()}`;
}

function frame(g: G, w: number, h: number): void {
  g.strokeStyle = shade(frameCol, -0.6);
  g.lineWidth = 6;
  g.strokeRect(3, 3, w - 6, h - 6);
  g.strokeStyle = frameCol;
  g.lineWidth = 3;
  g.strokeRect(3, 3, w - 6, h - 6);
  g.strokeStyle = shade(frameCol, 0.6);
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
function drawSideFuji(g: G): void {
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
}

/** Rear doors: red & white rays, leaping koi, waves and blossoms. */
function drawRearKoi(g: G): void {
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
}

/** The cab's stripe design, across the face and both doors (y = 56..112 of 120). */
function stripes(g: G, w: number, P: Colour, design: string): void {
  const s1 = P.s1 ?? "#1f4fa8";
  const s2 = P.s2 ?? "#c8282b";
  switch (design) {
    case "double":
      g.fillStyle = s1;
      g.fillRect(0, 58, w, 5);
      g.fillRect(0, 66, w, 5);
      g.fillStyle = s2;
      g.fillRect(0, 74, w, 2);
      break;
    case "wide":
      g.fillStyle = s1;
      g.fillRect(0, 56, w, 18);
      g.fillStyle = s2;
      g.fillRect(0, 63.5, w, 3);
      break;
    case "wave":
      g.fillStyle = s1;
      g.beginPath();
      g.moveTo(0, 74);
      for (let x = 0; x <= w; x += 2) g.lineTo(x, 61 + Math.sin(x / 7) * 3.5);
      g.lineTo(w, 74);
      g.closePath();
      g.fill();
      g.strokeStyle = s2;
      g.lineWidth = 2;
      g.beginPath();
      for (let x = 0; x <= w; x += 2) g.lineTo(x, 76 + Math.sin(x / 7 + 1.2) * 2);
      g.stroke();
      break;
    case "flames": {
      g.fillStyle = s2;
      g.fillRect(0, 104, w, 8);
      for (const [col, k] of [
        [s2, 1],
        [s1, 0.62],
      ] as const) {
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(0, 112);
        for (let x = 0; x < w; x += 12) {
          const h = (28 + ((x * 7) % 17)) * k;
          g.quadraticCurveTo(x + 2, 112 - h * 0.5, x + 6, 112 - h);
          g.quadraticCurveTo(x + 7, 112 - h * 0.45, x + 12, 112 - 4 * k);
        }
        g.lineTo(w, 112);
        g.closePath();
        g.fill();
      }
      break;
    }
    case "plain":
      g.fillStyle = s2;
      g.fillRect(0, 66, w, 2);
      break;
    case "sakura":
      g.fillStyle = s1;
      g.fillRect(0, 60, w, 11);
      for (let x = 6; x < w; x += 15) {
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
          g.fillStyle = "#f8b4cd";
          g.beginPath();
          g.arc(x + Math.cos(a) * 2.6, 65.5 + Math.sin(a) * 2.6, 2.2, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = "#f6cf48";
        g.fillRect(x - 0.8, 64.7, 1.6, 1.6);
      }
      g.fillStyle = s2;
      g.fillRect(0, 72, w, 2);
      break;
    case "seigaiha":
      g.save();
      g.beginPath();
      g.rect(0, 57, w, 17);
      g.clip();
      g.fillStyle = s1;
      g.fillRect(0, 57, w, 17);
      for (let y = 60; y < 80; y += 4) {
        for (let x = ((y - 60) / 4) % 2 ? 4 : 0; x < w + 8; x += 8) {
          for (const [r, c] of [
            [4, s2],
            [2.8, s1],
            [1.6, s2],
          ] as const) {
            g.fillStyle = c;
            g.beginPath();
            g.arc(x, y, r, Math.PI, 0);
            g.fill();
          }
        }
      }
      g.restore();
      g.fillStyle = s2;
      g.fillRect(0, 74, w, 2);
      break;
    case "rays":
      g.save();
      g.beginPath();
      g.rect(0, 56, w, 56);
      g.clip();
      for (const cx of [0, w]) {
        for (let k = 0; k < 9; k++) {
          const a0 = Math.PI + (k / 9) * Math.PI;
          const a1 = a0 + Math.PI / 18;
          g.fillStyle = k % 2 ? s1 : s2;
          g.beginPath();
          g.moveTo(cx, 112);
          g.lineTo(cx + Math.cos(a0) * 90, 112 + Math.sin(a0) * 90);
          g.lineTo(cx + Math.cos(a1) * 90, 112 + Math.sin(a1) * 90);
          g.closePath();
          g.fill();
        }
      }
      g.restore();
      break;
    case "checker":
      for (let y = 0; y < 2; y++) {
        for (let x = 0; x < w; x += 6) {
          g.fillStyle = (x / 6 + y) % 2 ? s1 : s2;
          g.fillRect(x, 60 + y * 6, 6, 6);
        }
      }
      g.fillStyle = s1;
      g.fillRect(0, 73, w, 2);
      break;
    case "tiger":
      for (let x = -10; x < w; x += 14) {
        g.fillStyle = s2;
        g.beginPath();
        g.moveTo(x, 112);
        g.lineTo(x + 9, 112);
        g.lineTo(x + 14, 60);
        g.closePath();
        g.fill();
        g.fillStyle = s1;
        g.beginPath();
        g.moveTo(x + 2, 112);
        g.lineTo(x + 6, 112);
        g.lineTo(x + 11, 78);
        g.closePath();
        g.fill();
      }
      break;
    case "kumadori":
      for (const [col, lw, dy] of [
        [s1, 7, 0],
        [s2, 3, 0],
      ] as const) {
        g.strokeStyle = col;
        g.lineWidth = lw;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(-4, 100 + dy);
        g.bezierCurveTo(w * 0.25, 52, w * 0.45, 96, w * 0.6, 64);
        g.bezierCurveTo(w * 0.7, 46, w * 0.85, 80, w + 4, 58);
        g.stroke();
        g.beginPath();
        g.moveTo(-4, 76);
        g.quadraticCurveTo(w * 0.3, 64, w * 0.42, 74);
        g.stroke();
      }
      break;
    default:
      g.fillStyle = s1;
      g.fillRect(0, 60, w, 9);
      g.fillStyle = s2;
      g.fillRect(0, 70, w, 3);
  }
}

/** Cab face: tinted windscreen with sun strip, white cab, stripes, headlights. */
function drawCabFront(g: G, P: Colour, stripe: string): void {
  g.fillStyle = P.hex;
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
  stripes(g, 120, P, stripe);
  // grille opening and headlight recesses (the parts themselves are separate meshes)
  g.fillStyle = "#1a1c20";
  g.fillRect(22, 74, 76, 30);
  g.fillStyle = "#f59a1a";
  g.fillRect(4, 104, 16, 6);
  g.fillRect(100, 104, 16, 6);
  // lower panel
  g.fillStyle = "#2a2d33";
  g.fillRect(0, 112, 120, 8);
}

/** Cab door: window and door on the left of the image (the front of the cab). */
function drawCabSide(g: G, P: Colour, stripe: string): void {
  g.fillStyle = P.hex;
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
  stripes(g, 110, P, stripe);
  // door shut lines, handle, little sakura crest
  g.strokeStyle = P.line ?? "#8e8f8c";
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
}

/** Rear andon (light box) with the truck's name. */
function drawAndon(g: G, text: string, c: Colour): void {
  const bg = g.createLinearGradient(0, 0, 0, 26);
  bg.addColorStop(0, c.hex);
  bg.addColorStop(1, c.s1 ?? c.hex);
  g.fillStyle = bg;
  g.fillRect(0, 0, 128, 26);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 2;
  g.strokeRect(2, 2, 124, 22);
  g.fillStyle = c.ink ?? "#fff1a8";
  g.font = `bold ${text.length > 3 ? 15 : 17}px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 64, 14);
}

/** Side mural: red and white rays from a huge rising sun. */
function drawSideSun(g: G): void {
  rays(g, 128, 100, 320, 40, "#c8202a", "#f6ead0");
  g.fillStyle = "#d5141e";
  g.beginPath();
  g.arc(128, 100, 46, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 3;
  g.beginPath();
  g.arc(128, 100, 49, 0, Math.PI * 2);
  g.stroke();
  goldCloud(g, 22, 22, 6);
  goldCloud(g, 210, 18, 5);
  goldCloud(g, 62, 58, 4);
  goldCloud(g, 186, 60, 4);
  petals(g, 256, 84, 16, 21);
  frame(g, 256, 84);
  g.fillStyle = "#14141a";
  g.fillRect(118, 8, 20, 30);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 1;
  g.strokeRect(118.5, 8.5, 19, 29);
  g.fillStyle = "#f6cf48";
  g.font = "bold 12px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("日", 128, 16);
  g.fillText("本", 128, 30);
}

/** Side mural: one giant curling wave with foam claws, boats and a small Fuji. */
function drawSideWave(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 84);
  sky.addColorStop(0, "#d9cfb0");
  sky.addColorStop(1, "#f3ead2");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 84);
  // small Fuji in the trough
  g.fillStyle = "#2a4a86";
  g.beginPath();
  g.moveTo(150, 70);
  g.lineTo(176, 46);
  g.lineTo(202, 70);
  g.fill();
  g.fillStyle = "#f4f6fb";
  g.beginPath();
  g.moveTo(170, 52);
  g.lineTo(176, 46);
  g.lineTo(182, 52);
  g.lineTo(178, 54);
  g.lineTo(174, 51);
  g.closePath();
  g.fill();
  // the big wave, rising from the left and curling to the right
  const body = (col: string, k: number) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, 84);
    g.lineTo(0, 46 + k * 6);
    g.quadraticCurveTo(30 + k * 6, 2 + k * 8, 92 - k * 6, 10 + k * 8);
    g.quadraticCurveTo(122 - k * 8, 16 + k * 6, 118 - k * 8, 34 + k * 4);
    g.quadraticCurveTo(104 - k * 6, 24 + k * 4, 92 - k * 6, 36 + k * 4);
    g.quadraticCurveTo(76, 62, 150, 84);
    g.closePath();
    g.fill();
  };
  body("#163a72", 0);
  body("#2a5c9e", 1);
  body("#163a72", 2);
  // foam claws along the crest
  g.fillStyle = "#ffffff";
  for (let t = 0; t <= 1; t += 0.05) {
    const x = 30 + t * 88;
    const y = 8 + Math.sin(t * Math.PI) * -2 + t * t * 26;
    for (let k = 0; k < 3; k++) {
      g.beginPath();
      g.arc(x + k * 1.8, y - k * 1.6 + (t > 0.8 ? k * 3 : 0), 1.6 - k * 0.3, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.strokeStyle = "#e8f0fa";
  g.lineWidth = 1.2;
  for (let k = 0; k < 4; k++) {
    g.beginPath();
    g.moveTo(4, 60 + k * 6);
    g.quadraticCurveTo(36 + k * 4, 22 + k * 8, 84 - k * 4, 22 + k * 7);
    g.stroke();
  }
  // boats with rowers
  for (const [x, y, r] of [
    [140, 72, -0.15],
    [214, 66, 0.12],
  ]) {
    g.save();
    g.translate(x, y);
    g.rotate(r);
    g.fillStyle = "#e8d6a6";
    g.beginPath();
    g.moveTo(-18, 0);
    g.lineTo(18, -3);
    g.lineTo(14, 3);
    g.lineTo(-14, 4);
    g.closePath();
    g.fill();
    g.fillStyle = "#2a2a30";
    for (let k = -12; k <= 10; k += 4) g.fillRect(k, -4, 2, 3);
    g.restore();
  }
  waves(g, 70, 256, 84, 12, 9);
  frame(g, 256, 84);
}

/** Side mural: a koi pond with lotus pads and flowers. */
function drawSideKoi(g: G): void {
  const water = g.createLinearGradient(0, 0, 0, 84);
  water.addColorStop(0, "#1d7470");
  water.addColorStop(1, "#0c3a40");
  g.fillStyle = water;
  g.fillRect(0, 0, 256, 84);
  g.strokeStyle = "rgba(200,240,235,0.35)";
  g.lineWidth = 1;
  for (const [x, y, r] of [
    [40, 20, 10],
    [120, 60, 14],
    [200, 26, 12],
    [236, 66, 8],
    [80, 44, 8],
  ]) {
    for (let k = 0; k < 2; k++) {
      g.beginPath();
      g.ellipse(x, y, r + k * 6, (r + k * 6) * 0.4, 0, 0, Math.PI * 2);
      g.stroke();
    }
  }
  // lotus pads and flowers
  for (const [x, y, r] of [
    [24, 66, 11],
    [96, 16, 9],
    [168, 70, 12],
    [226, 14, 9],
    [140, 34, 7],
  ]) {
    g.fillStyle = "#3f8f3a";
    g.beginPath();
    g.arc(x, y, r, 0.3, Math.PI * 2 - 0.1);
    g.lineTo(x, y);
    g.fill();
    g.strokeStyle = "#2a6a2a";
    g.stroke();
  }
  for (const [x, y] of [
    [30, 60],
    [174, 62],
    [100, 12],
  ]) {
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI - Math.PI;
      g.fillStyle = k % 2 ? "#f6a6c6" : "#fbd3e2";
      g.beginPath();
      g.ellipse(x + Math.cos(a) * 3, y + Math.sin(a) * 3, 2.2, 4.5, a + Math.PI / 2, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#f6cf48";
    g.fillRect(x - 1, y - 2, 2, 2);
  }
  koi(g, 60, 34, 0.9, "#f07a1a", "#ffffff");
  koi(g, 130, 52, 1.0, "#ffffff", "#e0381c", -1);
  koi(g, 196, 44, 0.85, "#f6cf48", "#1a1a1a");
  koi(g, 236, 36, 0.6, "#e0381c", "#ffffff", -1);
  koi(g, 92, 70, 0.6, "#ffffff", "#1a1a1a");
  petals(g, 256, 84, 14, 31);
  frame(g, 256, 84);
}

/** Side mural: blue night, full moon, cherry branches and a pagoda. */
function drawSideMoon(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 84);
  sky.addColorStop(0, "#0b0f2e");
  sky.addColorStop(1, "#2a3478");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 84);
  let s = 7;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  g.fillStyle = "#ffffff";
  for (let i = 0; i < 40; i++) g.fillRect(rnd() * 256, rnd() * 60, 1, 1);
  const glow = g.createRadialGradient(176, 30, 10, 176, 30, 40);
  glow.addColorStop(0, "rgba(255,240,190,0.55)");
  glow.addColorStop(1, "rgba(255,240,190,0)");
  g.fillStyle = glow;
  g.fillRect(120, 0, 120, 84);
  g.fillStyle = "#f6ecc0";
  g.beginPath();
  g.arc(176, 30, 19, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "rgba(200,180,120,0.35)";
  g.beginPath();
  g.arc(170, 26, 4, 0, Math.PI * 2);
  g.arc(182, 36, 3, 0, Math.PI * 2);
  g.fill();
  // pagoda silhouette
  g.fillStyle = "#0a0c1e";
  for (let k = 0; k < 4; k++) {
    const y = 80 - k * 11;
    const w = 26 - k * 4;
    g.beginPath();
    g.moveTo(86 - w, y);
    g.quadraticCurveTo(86, y - 6, 86 + w, y);
    g.lineTo(86 + w * 0.6, y - 4);
    g.lineTo(86 - w * 0.6, y - 4);
    g.closePath();
    g.fill();
    g.fillRect(86 - w * 0.45, y - 1, w * 0.9, 4);
  }
  g.fillRect(85, 26, 2, 12);
  // cherry branches from the corners
  const branch = (x0: number, y0: number, pts: number[][]) => {
    g.strokeStyle = "#2a1410";
    g.lineCap = "round";
    let px = x0;
    let py = y0;
    pts.forEach(([x, y], i) => {
      g.lineWidth = 4 - i * 0.8;
      g.beginPath();
      g.moveTo(px, py);
      g.lineTo(x, y);
      g.stroke();
      for (let k = 0; k < 7; k++) {
        const bx = x + (rnd() - 0.5) * 16;
        const by = y + (rnd() - 0.5) * 10;
        g.fillStyle = k % 3 ? "#f2a0c0" : "#fde0ea";
        g.beginPath();
        g.arc(bx, by, 2 + rnd() * 1.5, 0, Math.PI * 2);
        g.fill();
      }
      px = x;
      py = y;
    });
  };
  branch(0, 4, [
    [26, 14],
    [50, 12],
    [70, 24],
    [84, 20],
  ]);
  branch(256, 70, [
    [232, 60],
    [214, 66],
    [200, 56],
  ]);
  petals(g, 256, 84, 22, 41);
  frame(g, 256, 84);
}

/** Rear doors: a red Fuji at the end of summer, with golden clouds. */
function drawRearFuji(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 116);
  sky.addColorStop(0, "#f2b45a");
  sky.addColorStop(0.6, "#f6dc9a");
  sky.addColorStop(1, "#7fa6c9");
  g.fillStyle = sky;
  g.fillRect(0, 0, 100, 116);
  g.fillStyle = "#b8321e";
  g.beginPath();
  g.moveTo(-6, 96);
  g.quadraticCurveTo(30, 60, 44, 28);
  g.lineTo(56, 28);
  g.quadraticCurveTo(70, 60, 106, 96);
  g.closePath();
  g.fill();
  g.fillStyle = "#7a1c12";
  for (let k = 0; k < 5; k++) {
    g.beginPath();
    g.moveTo(46 + k * 2, 32);
    g.lineTo(30 + k * 9, 92);
    g.lineTo(33 + k * 9, 92);
    g.closePath();
    g.fill();
  }
  g.fillStyle = "#f4f6fb";
  g.beginPath();
  g.moveTo(44, 28);
  g.lineTo(56, 28);
  g.lineTo(60, 36);
  g.lineTo(55, 33);
  g.lineTo(50, 38);
  g.lineTo(45, 33);
  g.lineTo(40, 36);
  g.closePath();
  g.fill();
  goldCloud(g, 14, 20, 4);
  goldCloud(g, 70, 14, 5);
  goldCloud(g, 22, 70, 4);
  waves(g, 92, 100, 116, 12, 5);
  frame(g, 100, 116);
  g.fillStyle = "rgba(0,0,0,0.35)";
  g.fillRect(49.5, 6, 1, 104);
}

/** Rear doors: tiger stripes and a pair of glaring eyes. */
function drawRearTiger(g: G): void {
  g.fillStyle = "#f0a020";
  g.fillRect(0, 0, 100, 116);
  g.fillStyle = "#f6d070";
  g.beginPath();
  g.ellipse(50, 66, 30, 40, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#18181c";
  for (let k = 0; k < 7; k++) {
    const y = 8 + k * 15;
    for (const side of [-1, 1]) {
      const x0 = side < 0 ? 0 : 100;
      g.beginPath();
      g.moveTo(x0, y);
      g.lineTo(50 + side * (14 + (k % 2) * 6), y + 5);
      g.lineTo(x0, y + 9);
      g.closePath();
      g.fill();
    }
  }
  g.fillStyle = "#f4f3ee";
  g.beginPath();
  g.ellipse(50, 86, 18, 12, 0, 0, Math.PI * 2);
  g.fill();
  for (const x of [32, 68]) {
    g.fillStyle = "#d8f04a";
    g.beginPath();
    g.ellipse(x, 48, 10, 6, x < 50 ? 0.25 : -0.25, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#18181c";
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = "#18181c";
    g.fillRect(x - 1.5, 42, 3, 12);
  }
  g.fillStyle = "#c8202a";
  g.beginPath();
  g.moveTo(44, 76);
  g.lineTo(56, 76);
  g.lineTo(50, 82);
  g.closePath();
  g.fill();
  g.fillStyle = "#18181c";
  g.font = "bold 16px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("虎", 50, 104);
  frame(g, 100, 116);
  g.fillStyle = "rgba(0,0,0,0.35)";
  g.fillRect(49.5, 6, 1, 104);
}

/** Side mural: golden folding fans over a red ground with waves. */
function drawSideFans(g: G): void {
  const bg = g.createLinearGradient(0, 0, 0, 84);
  bg.addColorStop(0, "#9a1018");
  bg.addColorStop(1, "#d42a2a");
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 84);
  // seigaiha (wave scales) pattern, faint
  g.strokeStyle = "rgba(255,210,120,0.25)";
  g.lineWidth = 1;
  for (let y = 0; y < 90; y += 8) {
    for (let x = (y / 8) % 2 ? 8 : 0; x < 270; x += 16) {
      for (const r of [7, 4.5, 2]) {
        g.beginPath();
        g.arc(x, y, r, Math.PI, 0);
        g.stroke();
      }
    }
  }
  const fan = (cx: number, cy: number, r: number, a: number, face: string) => {
    g.save();
    g.translate(cx, cy);
    g.rotate(a);
    const n = 12;
    for (let k = 0; k < n; k++) {
      const a0 = Math.PI * (1.1 + (k / n) * 0.8);
      const a1 = Math.PI * (1.1 + ((k + 1) / n) * 0.8);
      g.fillStyle = k % 2 ? face : shade(face, -0.18);
      g.beginPath();
      g.moveTo(Math.cos(a0) * r * 0.3, Math.sin(a0) * r * 0.3);
      g.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
      g.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
      g.lineTo(Math.cos(a1) * r * 0.3, Math.sin(a1) * r * 0.3);
      g.closePath();
      g.fill();
    }
    g.strokeStyle = "#5a3208";
    g.lineWidth = 1.2;
    g.beginPath();
    g.arc(0, 0, r, Math.PI * 1.1, Math.PI * 1.9);
    g.stroke();
    g.fillStyle = "#d5141e";
    g.beginPath();
    g.arc(0, -r * 0.62, r * 0.16, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#3a2008";
    for (let k = 0; k <= n; k++) {
      const a0 = Math.PI * (1.1 + (k / n) * 0.8);
      g.fillRect(Math.cos(a0) * r * 0.28 - 0.5, Math.sin(a0) * r * 0.28 - 0.5, 1, 1);
    }
    g.restore();
  };
  fan(48, 66, 44, -0.25, "#f3c53c");
  fan(128, 58, 38, 0.1, "#f4f0e0");
  fan(206, 70, 46, 0.3, "#f3c53c");
  fan(90, 84, 30, 0.6, "#f2a0c0");
  fan(168, 86, 30, -0.5, "#f2a0c0");
  petals(g, 256, 84, 18, 41);
  frame(g, 256, 84);
}

/** Side mural: Raijin's storm, black clouds and golden lightning. */
function drawSideThunder(g: G): void {
  const bg = g.createLinearGradient(0, 0, 0, 84);
  bg.addColorStop(0, "#140f2e");
  bg.addColorStop(1, "#3a1f6a");
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 84);
  let sd = 9;
  const rnd = () => ((sd = (sd * 9301 + 49297) % 233280) / 233280);
  // swirling clouds
  for (let k = 0; k < 14; k++) {
    const x = rnd() * 256;
    const y = 8 + rnd() * 40;
    const r = 8 + rnd() * 12;
    g.fillStyle = k % 2 ? "#2c2650" : "#463c78";
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#7a6ab8";
    g.lineWidth = 1.2;
    g.beginPath();
    g.arc(x, y, r * 0.6, 0.4, Math.PI * 1.6);
    g.stroke();
  }
  const bolt = (x: number, y: number, len: number) => {
    g.strokeStyle = "#fff6b0";
    g.lineWidth = 3.4;
    g.shadowColor = "#ffd23a";
    g.shadowBlur = 6;
    g.beginPath();
    g.moveTo(x, y);
    let cx = x;
    let cy = y;
    while (cy < y + len) {
      cx += (rnd() - 0.5) * 18;
      cy += 6 + rnd() * 6;
      g.lineTo(cx, cy);
    }
    g.stroke();
    g.shadowBlur = 0;
    g.strokeStyle = "#f3c53c";
    g.lineWidth = 1.2;
    g.stroke();
  };
  bolt(40, 20, 64);
  bolt(120, 30, 56);
  bolt(200, 16, 70);
  bolt(160, 40, 40);
  // taiko drums ring of Raijin
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    const x = 84 + Math.cos(a) * 22;
    const y = 34 + Math.sin(a) * 16;
    g.fillStyle = "#c8202a";
    g.beginPath();
    g.arc(x, y, 5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#f3c53c";
    g.beginPath();
    g.arc(x, y, 2.4, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = "#f3c53c";
  g.font = "bold 20px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("雷神", 226, 66);
  frame(g, 256, 84);
}

/** Rear doors: rising sun rays. */
function drawRearSun(g: G): void {
  rays(g, 50, 70, 140, 28, "#c8202a", "#f6ead0");
  g.fillStyle = "#d5141e";
  g.beginPath();
  g.arc(50, 70, 24, 0, Math.PI * 2);
  g.fill();
  goldCloud(g, 16, 22, 5);
  goldCloud(g, 70, 30, 4);
  g.fillStyle = "#14141a";
  g.fillRect(40, 92, 20, 18);
  g.fillStyle = "#f6cf48";
  g.font = "bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("旭", 50, 101);
  frame(g, 100, 116);
  g.fillStyle = "rgba(0,0,0,0.35)";
  g.fillRect(49.5, 6, 1, 104);
}

/** Rear doors: a rough sea climbing the doors. */
function drawRearWaves(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 116);
  sky.addColorStop(0, "#f2e6c0");
  sky.addColorStop(1, "#c9d8e0");
  g.fillStyle = sky;
  g.fillRect(0, 0, 100, 116);
  g.fillStyle = "#d5141e";
  g.beginPath();
  g.arc(72, 24, 12, 0, Math.PI * 2);
  g.fill();
  waves(g, 40, 100, 116, 16, 13);
  goldCloud(g, 16, 18, 4);
  frame(g, 100, 116);
  g.fillStyle = "rgba(0,0,0,0.35)";
  g.fillRect(49.5, 6, 1, 104);
}

/** Front grille in the chosen plating (one texture per design and colour). */
function drawGrille(g: G, design: string, metal: string): void {
  const W = 96;
  const H = 36;
  const hi = shade(metal, 0.55);
  const lo = shade(metal, -0.45);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, hi);
  gr.addColorStop(0.5, lo);
  gr.addColorStop(1, hi);
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#16181c";
  switch (design) {
    case "honeycomb":
      g.fillRect(4, 4, W - 8, H - 8);
      g.fillStyle = gr;
      for (let y = 5; y < H - 4; y += 5) {
        for (let x = 5 + ((y / 5) % 2) * 3; x < W - 5; x += 6) {
          g.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            g.lineTo(x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.6);
          }
          g.closePath();
          g.fill();
        }
      }
      g.fillStyle = "#16181c";
      for (let y = 5; y < H - 4; y += 5) for (let x = 5 + ((y / 5) % 2) * 3; x < W - 5; x += 6) g.fillRect(x - 1, y - 1, 2, 2);
      break;
    case "vertical":
      for (let x = 6; x < W - 6; x += 7) g.fillRect(x, 4, 3, H - 8);
      break;
    case "mesh":
      g.fillRect(4, 4, W - 8, H - 8);
      g.strokeStyle = hi;
      g.lineWidth = 1.4;
      for (let k = -H; k < W; k += 6) {
        g.beginPath();
        g.moveTo(k, 4);
        g.lineTo(k + H, H - 4);
        g.moveTo(k + H, 4);
        g.lineTo(k, H - 4);
        g.stroke();
      }
      g.strokeStyle = metal;
      g.lineWidth = 4;
      g.strokeRect(2, 2, W - 4, H - 4);
      break;
    case "emblem":
      for (let y = 5; y < H - 4; y += 4) g.fillRect(4, y, W - 8, 2);
      rays(g, W / 2, H / 2, 40, 16, "rgba(200,32,42,0.85)", "rgba(246,207,72,0.85)");
      g.fillStyle = metal;
      g.fillRect(0, 0, W, 3);
      g.fillRect(0, H - 3, W, 3);
      g.fillStyle = "#f6cf48";
      g.beginPath();
      g.arc(W / 2, H / 2, 11, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#c8202a";
      g.beginPath();
      g.arc(W / 2, H / 2, 8, 0, Math.PI * 2);
      g.fill();
      break;
    case "twin":
      for (let y = 4; y < H - 3; y += 4.5) g.fillRect(4, y, W - 8, 2);
      g.fillStyle = gr;
      g.fillRect(0, H / 2 - 3, W, 6);
      g.fillStyle = "#f6cf48";
      g.fillRect(W / 2 - 14, H / 2 - 1.5, 28, 3);
      break;
    case "kanji":
      for (let y = 4; y < H - 3; y += 5) g.fillRect(4, y, W - 8, 2.5);
      g.fillStyle = "#15161a";
      g.fillRect(W / 2 - 22, 6, 44, H - 12);
      g.fillStyle = "#f6cf48";
      g.font = "bold 20px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("一番", W / 2, H / 2 + 1);
      break;
    case "dots":
      for (let y = 6; y < H - 4; y += 5) for (let x = 6 + ((y / 5) % 2) * 2.5; x < W - 5; x += 5) {
        g.beginPath();
        g.arc(x, y, 1.7, 0, Math.PI * 2);
        g.fill();
      }
      break;
    default:
      // horizontal slats (also under the lamp row of the "lamps" grille)
      for (let y = 4; y < H - 3; y += 5) g.fillRect(4, y, W - 8, 2.5);
      if (design === "slats") {
        g.fillStyle = "#f6cf48";
        g.beginPath();
        g.arc(W / 2, H / 2, 6, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = "#c8202a";
        g.beginPath();
        g.arc(W / 2, H / 2, 3.6, 0, Math.PI * 2);
        g.fill();
      }
  }
}

/** One headlight cluster (left side; mirrored for the right), on a transparent ground. */
function drawHeadlight(g: G, design: string, lens: string): void {
  const W = 32;
  const H = 44;
  g.clearRect(0, 0, W, H);
  const chromeRim = (draw: () => void) => {
    g.fillStyle = "#c9ced4";
    draw();
  };
  const glass = (x: number, y: number, w: number, h: number) => {
    g.fillStyle = lens;
    g.fillRect(x, y, w, h);
    g.fillStyle = "rgba(255,255,255,0.55)";
    g.fillRect(x + 1, y + 1, Math.max(2, w * 0.3), Math.max(2, h * 0.3));
  };
  const disc = (x: number, y: number, r: number) => {
    g.fillStyle = "#c9ced4";
    g.beginPath();
    g.arc(x, y, r + 2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = lens;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "rgba(255,255,255,0.6)";
    g.beginPath();
    g.arc(x - r * 0.35, y - r * 0.35, r * 0.35, 0, Math.PI * 2);
    g.fill();
  };
  switch (design) {
    case "round4":
      disc(9, 15, 6.5);
      disc(23, 15, 6.5);
      g.fillStyle = "#f59a1a";
      g.fillRect(4, 30, 24, 6);
      break;
    case "rect":
      chromeRim(() => g.fillRect(1, 8, 30, 22));
      glass(3, 10, 26, 18);
      g.fillStyle = "#f59a1a";
      g.fillRect(4, 33, 24, 5);
      break;
    case "tiger":
      g.fillStyle = "#c9ced4";
      g.beginPath();
      g.moveTo(1, 10);
      g.lineTo(31, 18);
      g.lineTo(31, 32);
      g.lineTo(1, 28);
      g.closePath();
      g.fill();
      g.fillStyle = lens;
      g.beginPath();
      g.moveTo(3, 13);
      g.lineTo(29, 20);
      g.lineTo(29, 30);
      g.lineTo(3, 26);
      g.closePath();
      g.fill();
      g.fillStyle = "rgba(255,255,255,0.55)";
      g.fillRect(5, 15, 8, 3);
      g.fillStyle = "#f59a1a";
      g.fillRect(4, 34, 24, 5);
      break;
    case "six":
      for (const y of [11, 25]) for (const x of [6, 16, 26]) disc(x, y, 4);
      g.fillStyle = "#f59a1a";
      g.fillRect(4, 35, 24, 5);
      break;
    case "oval":
      g.fillStyle = "#c9ced4";
      g.beginPath();
      g.ellipse(16, 19, 15, 10, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = lens;
      g.beginPath();
      g.ellipse(16, 19, 13, 8, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "rgba(255,255,255,0.6)";
      g.beginPath();
      g.ellipse(11, 16, 4, 2.5, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#f59a1a";
      g.fillRect(4, 34, 24, 5);
      break;
    case "guard":
      chromeRim(() => g.fillRect(1, 2, 30, 34));
      glass(4, 5, 24, 13);
      glass(4, 21, 24, 13);
      g.fillStyle = "#e8ecf0";
      for (let x = 5; x < 30; x += 5) g.fillRect(x, 3, 1.6, 32);
      g.fillStyle = "#f59a1a";
      g.fillRect(4, 38, 24, 5);
      break;
    case "biground":
      disc(16, 18, 12);
      g.fillStyle = "#f59a1a";
      g.fillRect(6, 35, 20, 5);
      break;
    default:
      chromeRim(() => g.fillRect(1, 2, 30, 34));
      glass(4, 5, 24, 13);
      glass(4, 21, 24, 13);
      g.fillStyle = "#f59a1a";
      g.fillRect(4, 38, 24, 5);
  }
}

/** Mud flap with a kanji. */
function drawFlap(g: G, kanji: string, c: Colour): void {
  g.fillStyle = c.hex;
  g.fillRect(0, 0, 32, 36);
  g.fillStyle = c.ink ?? "#ffffff";
  g.font = "bold 15px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(kanji, 16, 18);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 1.5;
  g.strokeRect(2, 2, 28, 32);
}

// ---------------------------------------------------------------------------
// More murals (v0.15)
// ---------------------------------------------------------------------------

const JP = "'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";

function seeded(seed: number): () => number {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

function vplate(g: G, x: number, y: number, chars: string[], size = 11): void {
  const h = chars.length * (size + 4) + 6;
  g.fillStyle = "#14141a";
  g.fillRect(x, y, size + 4, h);
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 1;
  g.strokeRect(x + 0.5, y + 0.5, size + 3, h - 1);
  g.fillStyle = "#f6cf48";
  g.font = `bold ${size}px ${JP}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  chars.forEach((c, i) => g.fillText(c, x + (size + 4) / 2, y + 3 + (size + 4) * (i + 0.5)));
}

function sakuraFlower(g: G, x: number, y: number, r: number, col = "#f8b4cd"): void {
  g.fillStyle = col;
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
    g.beginPath();
    g.arc(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.5, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = "#e04f86";
  g.beginPath();
  g.arc(x, y, r * 0.22, 0, Math.PI * 2);
  g.fill();
}

function stars(g: G, w: number, h: number, n: number, seed: number): void {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 5 ? "rgba(255,255,255,0.8)" : "#fff6c0";
    const s = rnd() < 0.15 ? 2 : 1;
    g.fillRect(rnd() * w, rnd() * h, s, s);
  }
}

function seam(g: G): void {
  g.fillStyle = "rgba(0,0,0,0.35)";
  g.fillRect(49.5, 6, 1, 104);
}

/** A dragon following a path of points (body tapers to the tail at the start). */
function dragon(g: G, pts: [number, number][], r: number, body: string, belly: string, headScale = 1): void {
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [x, y] = pts[i];
    const k = 0.35 + 0.65 * (i / (n - 1));
    g.fillStyle = body;
    g.beginPath();
    g.arc(x, y, r * k, 0, Math.PI * 2);
    g.fill();
  }
  // scales and the spine fringe
  for (let i = 1; i < n - 1; i += 2) {
    const [x, y] = pts[i];
    const k = 0.35 + 0.65 * (i / (n - 1));
    g.strokeStyle = belly;
    g.lineWidth = 1;
    g.beginPath();
    g.arc(x, y + r * k * 0.2, r * k * 0.55, 0.15 * Math.PI, 0.85 * Math.PI);
    g.stroke();
    const [px, py] = pts[i - 1];
    const ang = Math.atan2(y - py, x - px) - Math.PI / 2;
    g.fillStyle = "#e0381c";
    g.beginPath();
    g.moveTo(x + Math.cos(ang) * r * k * 0.8, y + Math.sin(ang) * r * k * 0.8);
    g.lineTo(x + Math.cos(ang) * r * k * 1.5, y + Math.sin(ang) * r * k * 1.5);
    g.lineTo(px + Math.cos(ang) * r * k * 0.8, py + Math.sin(ang) * r * k * 0.8);
    g.closePath();
    g.fill();
  }
  // head
  const [hx, hy] = pts[n - 1];
  const [qx, qy] = pts[n - 2];
  g.save();
  g.translate(hx, hy);
  g.rotate(Math.atan2(hy - qy, hx - qx));
  g.scale(headScale, headScale);
  g.fillStyle = body;
  g.beginPath();
  g.ellipse(r * 0.6, 0, r * 1.5, r * 0.9, 0, 0, Math.PI * 2);
  g.fill();
  // snout and open jaw
  g.fillStyle = belly;
  g.beginPath();
  g.moveTo(r * 1.4, r * 0.1);
  g.lineTo(r * 2.6, r * 0.5);
  g.lineTo(r * 1.2, r * 0.8);
  g.closePath();
  g.fill();
  g.fillStyle = "#8a1010";
  g.beginPath();
  g.moveTo(r * 1.4, r * 0.15);
  g.lineTo(r * 2.3, r * 0.45);
  g.lineTo(r * 1.4, r * 0.55);
  g.closePath();
  g.fill();
  // horns and whiskers
  g.strokeStyle = "#f6cf48";
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(r * 0.2, -r * 0.6);
  g.quadraticCurveTo(-r * 0.8, -r * 1.6, -r * 1.6, -r * 1.3);
  g.moveTo(r * 0.6, -r * 0.7);
  g.quadraticCurveTo(-r * 0.2, -r * 1.9, -r * 1.0, -r * 1.9);
  g.stroke();
  g.strokeStyle = "#ffffff";
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(r * 2.0, r * 0.1);
  g.bezierCurveTo(r * 2.8, -r * 0.6, r * 3.2, r * 0.4, r * 3.8, -r * 0.3);
  g.moveTo(r * 2.0, r * 0.6);
  g.bezierCurveTo(r * 2.8, r * 1.4, r * 3.2, r * 0.8, r * 3.8, r * 1.5);
  g.stroke();
  // eye and mane
  g.fillStyle = "#f6f040";
  g.beginPath();
  g.arc(r * 0.9, -r * 0.3, r * 0.28, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#111";
  g.fillRect(r * 0.85, -r * 0.5, r * 0.12, r * 0.4);
  g.fillStyle = "#e0381c";
  for (let k = 0; k < 4; k++) {
    g.beginPath();
    g.moveTo(-r * 0.4, -r * 0.3 + k * r * 0.35);
    g.lineTo(-r * 1.6, -r * 0.6 + k * r * 0.5);
    g.lineTo(-r * 0.2, k * r * 0.35);
    g.closePath();
    g.fill();
  }
  g.restore();
}

function pearl(g: G, x: number, y: number, r: number): void {
  g.fillStyle = "rgba(255,120,40,0.85)";
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2;
    g.beginPath();
    g.moveTo(x + Math.cos(a - 0.3) * r, y + Math.sin(a - 0.3) * r);
    g.quadraticCurveTo(x + Math.cos(a) * r * 2.4, y + Math.sin(a) * r * 2.4 - r, x + Math.cos(a + 0.3) * r, y + Math.sin(a + 0.3) * r);
    g.fill();
  }
  const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
  gr.addColorStop(0, "#ffffff");
  gr.addColorStop(0.5, "#f6e07a");
  gr.addColorStop(1, "#d89a1a");
  g.fillStyle = gr;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

function drawSideDragon(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 84);
  sky.addColorStop(0, "#14102a");
  sky.addColorStop(0.6, "#3a1f4a");
  sky.addColorStop(1, "#6a2a3a");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 84);
  // lightning-lit clouds
  g.fillStyle = "rgba(200,190,230,0.25)";
  const rnd = seeded(41);
  for (let i = 0; i < 26; i++) {
    g.beginPath();
    g.arc(rnd() * 256, 50 + rnd() * 40, 8 + rnd() * 10, 0, Math.PI * 2);
    g.fill();
  }
  goldCloud(g, 30, 18, 5);
  goldCloud(g, 120, 70, 5);
  goldCloud(g, 200, 18, 4);
  const pts: [number, number][] = [];
  for (let x = 16; x <= 192; x += 4) pts.push([x, 46 + Math.sin(x * 0.055 + 1.2) * 16]);
  dragon(g, pts, 8, "#2f8a3a", "#c8e070");
  pearl(g, 222, 30, 7);
  frame(g, 256, 84);
  vplate(g, 238, 40, ["龍"]);
}

function drawSideTiger(g: G): void {
  g.fillStyle = "#e9e3b8";
  g.fillRect(0, 0, 256, 84);
  // bamboo grove
  const rnd = seeded(17);
  for (let i = 0; i < 14; i++) {
    const x = 6 + i * 18 + rnd() * 8;
    const w = 4 + rnd() * 3;
    g.fillStyle = i % 2 ? "#6fa24a" : "#4f8a36";
    g.fillRect(x, 0, w, 84);
    g.fillStyle = "#2f5a22";
    for (let y = 8 + rnd() * 10; y < 84; y += 16) g.fillRect(x - 1, y, w + 2, 1.5);
    g.fillStyle = "#5e9a3a";
    g.beginPath();
    g.ellipse(x + w + 6, 14 + rnd() * 30, 8, 2.2, -0.4, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = "#8a7a4a";
  g.fillRect(0, 72, 256, 12);
  // tiger crouching, facing right
  g.fillStyle = "#e88a1a";
  g.beginPath();
  g.ellipse(112, 54, 52, 16, -0.05, 0, Math.PI * 2);
  g.fill();
  for (const [x, f] of [
    [72, 0],
    [92, 1],
    [140, 0],
    [154, 1],
  ]) {
    g.fillStyle = f ? "#d07812" : "#e88a1a";
    g.fillRect(x, 58, 10, 16);
    g.fillStyle = "#f4f0e4";
    g.fillRect(x - 1, 72, 12, 4);
  }
  // tail curling up
  g.strokeStyle = "#e88a1a";
  g.lineWidth = 5;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(62, 52);
  g.bezierCurveTo(40, 46, 44, 18, 30, 20);
  g.stroke();
  // head
  g.fillStyle = "#e88a1a";
  g.beginPath();
  g.arc(172, 40, 17, 0, Math.PI * 2);
  g.fill();
  for (const ex of [162, 182]) {
    g.beginPath();
    g.arc(ex, 25, 5, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = "#f4f0e4";
  g.beginPath();
  g.ellipse(176, 48, 10, 7, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#18181c";
  // stripes over the body and face
  for (let x = 74; x < 160; x += 10) {
    g.beginPath();
    g.moveTo(x, 39);
    g.quadraticCurveTo(x + 5, 50, x - 1, 62);
    g.lineTo(x + 3, 62);
    g.quadraticCurveTo(x + 8, 50, x + 4, 39);
    g.closePath();
    g.fill();
  }
  for (const [x, y] of [
    [160, 36],
    [160, 44],
    [184, 36],
    [184, 44],
  ]) g.fillRect(x - 3, y, 7, 2);
  for (const ex of [166, 180]) {
    g.fillStyle = "#d8f04a";
    g.beginPath();
    g.ellipse(ex, 38, 4, 2.6, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#111";
    g.fillRect(ex - 0.6, 35.5, 1.2, 5);
  }
  g.fillStyle = "#c8202a";
  g.beginPath();
  g.moveTo(172, 45);
  g.lineTo(180, 45);
  g.lineTo(176, 49);
  g.closePath();
  g.fill();
  frame(g, 256, 84);
  vplate(g, 236, 12, ["猛", "虎"]);
}

function drawSideCastle(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 84);
  sky.addColorStop(0, "#5a3a8a");
  sky.addColorStop(0.5, "#e8705a");
  sky.addColorStop(1, "#f6c86a");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 84);
  g.fillStyle = "#f6e070";
  g.beginPath();
  g.arc(190, 52, 14, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#7a4a7a";
  g.beginPath();
  g.moveTo(0, 62);
  for (let x = 0; x <= 256; x += 16) g.lineTo(x, 52 + Math.sin(x * 0.07) * 6);
  g.lineTo(256, 84);
  g.lineTo(0, 84);
  g.fill();
  // castle: stone base, white walls, three roofs with gold ornaments
  const cx = 100;
  g.fillStyle = "#5a5a62";
  g.beginPath();
  g.moveTo(cx - 34, 70);
  g.lineTo(cx - 26, 54);
  g.lineTo(cx + 26, 54);
  g.lineTo(cx + 34, 70);
  g.fill();
  const tiers: [number, number, number][] = [
    [54, 26, 10],
    [42, 20, 9],
    [31, 14, 8],
  ];
  for (const [y, hw, h] of tiers) {
    g.fillStyle = "#f4f2ea";
    g.fillRect(cx - hw + 4, y - h, (hw - 4) * 2, h);
    g.fillStyle = "#18181c";
    for (let x = cx - hw + 8; x < cx + hw - 6; x += 6) g.fillRect(x, y - h + 3, 2, 3);
    g.fillStyle = "#2a3a3e";
    g.beginPath();
    g.moveTo(cx - hw - 4, y - h + 1);
    g.quadraticCurveTo(cx - hw + 2, y - h - 2, cx - hw + 6, y - h - 5);
    g.lineTo(cx + hw - 6, y - h - 5);
    g.quadraticCurveTo(cx + hw - 2, y - h - 2, cx + hw + 4, y - h + 1);
    g.fill();
  }
  g.fillStyle = "#2a3a3e";
  g.beginPath();
  g.moveTo(cx - 10, 18);
  g.lineTo(cx, 10);
  g.lineTo(cx + 10, 18);
  g.fill();
  g.fillStyle = "#f6cf48";
  g.fillRect(cx - 12, 15, 3, 3);
  g.fillRect(cx + 9, 15, 3, 3);
  // sakura trees in front
  const rnd = seeded(23);
  for (const tx of [26, 52, 150, 176, 216]) {
    g.fillStyle = "#4a2a22";
    g.fillRect(tx - 1.5, 66, 3, 14);
    for (let k = 0; k < 14; k++) {
      g.fillStyle = k % 3 ? "#f8b4cd" : "#f6d6e2";
      g.beginPath();
      g.arc(tx + (rnd() - 0.5) * 26, 62 + (rnd() - 0.5) * 12, 4 + rnd() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }
  petals(g, 256, 84, 26, 29);
  frame(g, 256, 84);
  vplate(g, 236, 12, ["天", "守"]);
}

function burst(g: G, x: number, y: number, r: number, col: string, n = 16): void {
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    for (let d = 0.3; d <= 1; d += 0.18) {
      g.fillStyle = d > 0.85 ? "#ffffff" : col;
      const s = d > 0.85 ? 1.6 : 1.2;
      g.fillRect(x + Math.cos(a) * r * d - s / 2, y + Math.sin(a) * r * d - s / 2, s, s);
    }
  }
  g.fillStyle = "#fff6c0";
  g.fillRect(x - 1, y - 1, 2, 2);
}

function drawSideHanabi(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 84);
  sky.addColorStop(0, "#060a20");
  sky.addColorStop(1, "#1a2050");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 84);
  stars(g, 256, 50, 40, 5);
  const shots: [number, number, number, string][] = [
    [40, 24, 16, "#ff5a6a"],
    [96, 16, 13, "#5ad0ff"],
    [150, 26, 18, "#f6cf48"],
    [205, 18, 12, "#9aff6a"],
    [70, 40, 9, "#ff9a2a"],
    [180, 42, 8, "#e07aff"],
  ];
  for (const [x, y, r, c] of shots) burst(g, x, y, r, c, 18);
  // river and reflections
  g.fillStyle = "#0c1640";
  g.fillRect(0, 62, 256, 22);
  for (const [x, , , c] of shots) {
    g.fillStyle = c;
    for (let y = 66; y < 82; y += 3) g.fillRect(x - 4 + ((y * 7) % 5), y, 8 - ((y * 3) % 4), 1);
  }
  // arched bridge with lanterns
  g.strokeStyle = "#2a1a12";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(110, 64);
  g.quadraticCurveTo(150, 46, 190, 64);
  g.stroke();
  g.lineWidth = 1.5;
  for (let x = 116; x <= 184; x += 8) {
    const y = 64 - (1 - ((x - 150) / 40) ** 2) * 9;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x, y - 5);
    g.stroke();
  }
  for (let x = 6; x < 100; x += 10) {
    g.fillStyle = "#ff6a2a";
    g.beginPath();
    g.ellipse(x, 60, 2.5, 3.2, 0, 0, Math.PI * 2);
    g.fill();
  }
  frame(g, 256, 84);
  vplate(g, 236, 12, ["花", "火"]);
}

function drawSideGalaxy(g: G): void {
  const sky = g.createLinearGradient(0, 0, 256, 84);
  sky.addColorStop(0, "#050818");
  sky.addColorStop(0.5, "#1a1048");
  sky.addColorStop(1, "#070a22");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 84);
  const rnd = seeded(77);
  // the Milky Way band, diagonal
  for (let i = 0; i < 160; i++) {
    const t = rnd();
    const x = t * 256;
    const y = 74 - t * 64 + (rnd() - 0.5) * 22;
    const c = ["rgba(170,140,255,0.10)", "rgba(255,170,220,0.09)", "rgba(200,230,255,0.12)"][i % 3];
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, 3 + rnd() * 7, 0, Math.PI * 2);
    g.fill();
  }
  stars(g, 256, 84, 130, 9);
  for (let i = 0; i < 6; i++) {
    const x = 20 + rnd() * 210;
    const y = 8 + rnd() * 68;
    g.fillStyle = "#ffffff";
    g.fillRect(x - 3, y - 0.5, 6, 1);
    g.fillRect(x - 0.5, y - 3, 1, 6);
  }
  // shooting star
  const sg = g.createLinearGradient(150, 12, 200, 30);
  sg.addColorStop(0, "rgba(255,255,255,0)");
  sg.addColorStop(1, "#ffffff");
  g.strokeStyle = sg;
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(150, 12);
  g.lineTo(200, 30);
  g.stroke();
  // ringed planet
  g.fillStyle = "#e88a5a";
  g.beginPath();
  g.arc(60, 30, 9, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "#f6d6a0";
  g.lineWidth = 1.5;
  g.beginPath();
  g.ellipse(60, 30, 16, 4, -0.3, 0, Math.PI * 2);
  g.stroke();
  frame(g, 256, 84);
  vplate(g, 236, 12, ["銀", "河"]);
}

function torii(g: G, x: number, y: number, s: number): void {
  g.fillStyle = "#d42a1a";
  g.fillRect(x - 13 * s, y - 30 * s, 3.5 * s, 30 * s);
  g.fillRect(x + 9.5 * s, y - 30 * s, 3.5 * s, 30 * s);
  g.fillRect(x - 15 * s, y - 25 * s, 30 * s, 2.5 * s);
  g.fillStyle = "#18181c";
  g.beginPath();
  g.moveTo(x - 20 * s, y - 33 * s);
  g.quadraticCurveTo(x, y - 30 * s, x + 20 * s, y - 33 * s);
  g.lineTo(x + 19 * s, y - 30 * s);
  g.lineTo(x - 19 * s, y - 30 * s);
  g.closePath();
  g.fill();
  g.fillStyle = "#d42a1a";
  g.fillRect(x - 17 * s, y - 30 * s, 34 * s, 2.5 * s);
  g.fillRect(x - 1.5 * s, y - 28 * s, 3 * s, 4 * s);
}

function drawSideTorii(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 60);
  sky.addColorStop(0, "#f07a5a");
  sky.addColorStop(0.7, "#f6c06a");
  sky.addColorStop(1, "#f6e0a0");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 60);
  g.fillStyle = "#fff0b0";
  g.beginPath();
  g.arc(84, 52, 18, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#8a4a6a";
  g.beginPath();
  g.moveTo(0, 56);
  g.lineTo(30, 44);
  g.lineTo(60, 54);
  g.lineTo(120, 46);
  g.lineTo(160, 56);
  g.lineTo(0, 60);
  g.fill();
  const sea = g.createLinearGradient(0, 56, 0, 84);
  sea.addColorStop(0, "#3a5aa0");
  sea.addColorStop(1, "#14285a");
  g.fillStyle = sea;
  g.fillRect(0, 56, 256, 28);
  for (let y = 58; y < 84; y += 2.5) {
    g.fillStyle = "rgba(255,230,150,0.8)";
    const w = 30 - (y - 58) * 0.4;
    g.fillRect(84 - w / 2 + ((y * 13) % 7) - 3, y, w * (0.5 + ((y * 7) % 5) / 10), 1);
  }
  torii(g, 168, 74, 1.25);
  g.fillStyle = "rgba(212,42,26,0.35)";
  g.fillRect(152, 74, 5, 8);
  g.fillRect(180, 74, 5, 8);
  for (const [x, y] of [
    [40, 18],
    [52, 24],
    [210, 14],
  ]) {
    g.strokeStyle = "#3a2030";
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(x - 4, y - 1.5);
    g.quadraticCurveTo(x - 1.5, y + 1, x, y);
    g.quadraticCurveTo(x + 1.5, y + 1, x + 4, y - 1.5);
    g.stroke();
  }
  frame(g, 256, 84);
  vplate(g, 236, 12, ["厳", "島"]);
}

function drawRearDragon(g: G): void {
  const bg = g.createLinearGradient(0, 0, 0, 116);
  bg.addColorStop(0, "#1a1030");
  bg.addColorStop(1, "#5a1a2a");
  g.fillStyle = bg;
  g.fillRect(0, 0, 100, 116);
  goldCloud(g, 18, 20, 4);
  goldCloud(g, 70, 96, 5);
  goldCloud(g, 24, 80, 4);
  const pts: [number, number][] = [];
  for (let t = 0; t <= 1; t += 0.025) {
    const y = 108 - t * 82;
    pts.push([50 + Math.sin(t * Math.PI * 3.2) * 28, y]);
  }
  dragon(g, pts, 6.5, "#2f8a3a", "#c8e070", 1.1);
  pearl(g, 78, 14, 6);
  frame(g, 100, 116);
  seam(g);
}

function drawRearHanabi(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 116);
  sky.addColorStop(0, "#060a20");
  sky.addColorStop(1, "#22205a");
  g.fillStyle = sky;
  g.fillRect(0, 0, 100, 116);
  stars(g, 100, 80, 30, 3);
  burst(g, 34, 30, 20, "#ff5a6a", 20);
  burst(g, 72, 46, 16, "#5ad0ff", 18);
  burst(g, 30, 70, 10, "#f6cf48", 14);
  burst(g, 76, 16, 9, "#9aff6a", 12);
  g.fillStyle = "#0c1640";
  g.fillRect(0, 92, 100, 24);
  for (let x = 8; x < 100; x += 12) {
    g.fillStyle = "#ff6a2a";
    g.beginPath();
    g.ellipse(x, 92, 3, 4, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "rgba(255,106,42,0.4)";
    g.fillRect(x - 2, 98, 4, 10);
  }
  frame(g, 100, 116);
  seam(g);
}

function drawRearSakura(g: G): void {
  const bg = g.createLinearGradient(0, 0, 0, 116);
  bg.addColorStop(0, "#f6d6e2");
  bg.addColorStop(1, "#e88aae");
  g.fillStyle = bg;
  g.fillRect(0, 0, 100, 116);
  g.fillStyle = "#f6f2f4";
  g.beginPath();
  g.arc(64, 40, 22, 0, Math.PI * 2);
  g.fill();
  // branches
  g.strokeStyle = "#3a2420";
  g.lineCap = "round";
  for (const [w, pts] of [
    [6, [0, 96, 30, 78, 52, 70, 96, 30]],
    [3, [30, 78, 22, 52, 34, 26]],
    [3, [52, 70, 70, 88, 92, 92]],
    [2, [70, 52, 84, 60]],
  ] as [number, number[]][]) {
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.stroke();
  }
  const rnd = seeded(31);
  for (const [x, y] of [
    [30, 78],
    [52, 70],
    [74, 50],
    [90, 34],
    [22, 52],
    [34, 26],
    [70, 88],
    [92, 92],
    [84, 60],
    [10, 90],
  ]) {
    for (let k = 0; k < 4; k++) sakuraFlower(g, x + (rnd() - 0.5) * 14, y + (rnd() - 0.5) * 12, 3.5 + rnd() * 2, k % 2 ? "#ffffff" : "#f8b4cd");
  }
  petals(g, 100, 116, 16, 7);
  g.fillStyle = "#c8202a";
  g.fillRect(8, 8, 14, 30);
  g.fillStyle = "#ffffff";
  g.font = `bold 11px ${JP}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("夜", 15, 16);
  g.fillText("桜", 15, 30);
  frame(g, 100, 116);
  seam(g);
}

function drawRearTorii(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 80);
  sky.addColorStop(0, "#f07a5a");
  sky.addColorStop(1, "#f6e0a0");
  g.fillStyle = sky;
  g.fillRect(0, 0, 100, 80);
  g.fillStyle = "#fff0b0";
  g.beginPath();
  g.arc(50, 70, 20, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#24407a";
  g.fillRect(0, 78, 100, 38);
  for (let y = 80; y < 112; y += 3) {
    g.fillStyle = "rgba(255,230,150,0.7)";
    g.fillRect(50 - (30 - (y - 80) * 0.5) / 2, y, 30 - (y - 80) * 0.5, 1);
  }
  torii(g, 50, 96, 1.9);
  frame(g, 100, 116);
  seam(g);
}

function drawRearKanji(g: G): void {
  g.fillStyle = "#14141a";
  g.fillRect(0, 0, 100, 116);
  // flames rising from the bottom
  const rnd = seeded(53);
  for (const [col, hk] of [
    ["#c8202a", 1],
    ["#f07a1a", 0.7],
    ["#f6cf48", 0.4],
  ] as [string, number][]) {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, 116);
    for (let x = 0; x <= 100; x += 10) {
      g.lineTo(x + 5, 116 - (30 + rnd() * 40) * hk);
      g.lineTo(x + 10, 116 - 8 * hk);
    }
    g.lineTo(100, 116);
    g.fill();
  }
  g.font = `900 34px ${JP}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineWidth = 5;
  g.strokeStyle = "#f6cf48";
  g.fillStyle = "#c8202a";
  for (const [c, y] of [
    ["男", 30],
    ["道", 66],
  ] as [string, number][]) {
    g.strokeText(c, 50, y);
    g.fillText(c, 50, y);
  }
  frame(g, 100, 116);
  seam(g);
}

const SIDES: Record<string, (g: G) => void> = {
  fuji: drawSideFuji,
  sun: drawSideSun,
  wave: drawSideWave,
  koi: drawSideKoi,
  moon: drawSideMoon,
  fans: drawSideFans,
  thunder: drawSideThunder,
  dragon: drawSideDragon,
  tiger: drawSideTiger,
  castle: drawSideCastle,
  hanabi: drawSideHanabi,
  galaxy: drawSideGalaxy,
  torii: drawSideTorii,
};

const REARS: Record<string, (g: G) => void> = {
  koi: drawRearKoi,
  fuji: drawRearFuji,
  tiger: drawRearTiger,
  sun: drawRearSun,
  waves: drawRearWaves,
  dragon: drawRearDragon,
  hanabi: drawRearHanabi,
  sakura: drawRearSakura,
  torii: drawRearTorii,
  kanji: drawRearKanji,
};

const ANDON_TEXT: Record<string, string> = {
  tokaido: "東海道 丸",
  ichiban: "一番星",
  yume: "夢街道",
  otoko: "男一匹",
  hokuto: "北斗星",
  bakuso: "爆走一番",
  aishu: "哀愁",
  tenka: "天下御免",
  ippiki: "一匹狼",
  naniwa: "浪花丸",
  inazuma: "稲妻",
  ryuko: "竜虎",
  yozakura: "夜桜",
  fujin: "風神",
};

const FLAP_TEXT: Record<string, string> = { yume: "夢", otoko: "男", ryu: "龍", samurai: "侍", matsuri: "祭", hana: "華", oni: "鬼", tora: "虎", sakura: "桜", honoo: "炎", tamashii: "魂", iki: "粋" };

/** Painted textures are made once per variant and shared between rebuilds. */
const texCache = new Map<string, THREE.CanvasTexture>();
function cachedTex(key: string, w: number, h: number, draw: (g: G) => void): THREE.CanvasTexture {
  let t = texCache.get(key);
  if (!t) {
    t = canvasTexture(w, h, draw);
    texCache.set(key, t);
  }
  return t;
}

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

/** Soft pool of light on the ground under the underglow neon. */
const poolTex = canvasTexture(
  32,
  32,
  (g) => {
    const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.55, "rgba(255,255,255,0.7)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 32, 32);
  },
  1,
);

// chrome and glass reflect a soft environment (set by setEnvironment); every
// plating (chrome, gold, black chrome, anodised colours) is a vertex tint
let envTex: THREE.Texture | null = null;
let chromeMaterial: THREE.MeshStandardMaterial | null = null;
function chromeMat(): THREE.MeshStandardMaterial {
  chromeMaterial ??= new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.92, roughness: 0.22, flatShading: true, envMapIntensity: 1.05, envMap: envTex });
  return chromeMaterial;
}

export function setEnvironment(env: THREE.Texture): void {
  envTex = env;
  if (chromeMaterial) {
    chromeMaterial.envMap = env;
    chromeMaterial.needsUpdate = true;
  }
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

const hexNum = (h: string) => new THREE.Color(h).getHex();

type V3 = [number, number, number];
type LampDir = "x" | "z" | "y";
type LampSpot = [x: number, y: number, z: number, dir: LampDir, r: number];

export function makeTruck(look: TruckLook = DEFAULT_LOOK): TruckModel {
  const group = new THREE.Group();
  const own: THREE.Material[] = [];
  const col = (s: Slot) => colourOf(s, look[s].c);
  const key = (s: Slot) => look[s].s;
  const paint = col("cab");
  const body = new GeoBuilder();
  const shiny = new GeoBuilder();
  /** always-lit bits (lenses of light bars) */
  const bright = new GeoBuilder();
  const C = 0xc9cfd6; // chrome tint
  const CH = 0xf2f4f7;
  const GOLD = 0xf0c23a;
  const TIRE = 0x1a1a1d;
  const AX: V3 = [0, 0, Math.PI / 2];
  const AZ: V3 = [Math.PI / 2, 0, 0];
  /** Plating of a part: metals go on the reflective builder, white paint on the body. */
  const metal = (s: Slot) => {
    const c = col(s);
    const m = hexNum(c.hex);
    const hi = new THREE.Color(m).lerp(new THREE.Color(1, 1, 1), 0.3).getHex();
    const b = c.id === "white" ? body : shiny;
    /** accent for tips and trims: gold, or chrome on gold parts */
    const accent = c.id === "gold" ? CH : GOLD;
    return { b, m, hi, accent };
  };
  const lampSpots: LampSpot[] = [];
  const spot = (x: number, y: number, z: number, dir: LampDir, r = 0.08) => lampSpots.push([x, y, z, dir, r]);
  const row = (x0: number, x1: number, step: number, y: number, z: number, dir: LampDir, r = 0.08) => {
    for (let x = x0; x <= x1 + 1e-6; x += step) spot(x, y, z, dir, r);
  };

  // ------------------------------------------------------------------------
  // chassis, cab shell, wing box (not customisable)
  // ------------------------------------------------------------------------
  body.box(2.0, 0.45, 10.4, 0x1f2023, [0, 0.95, 0]);
  shiny.cyl(0.33, 0.33, 1.5, 14, CH, [-1.0, 1.0, -1.7], AZ);
  shiny.cyl(0.2, 0.2, 0.9, 10, C, [1.0, 1.0, -1.4], AZ);
  body.rbox(2.46, 2.5, 2.25, 0.16, hexNum(paint.hex), [0, 2.42, -4.42]);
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

  // ------------------------------------------------------------------------
  // wheels
  // ------------------------------------------------------------------------
  {
    const w = metal("wheels");
    const design = key("wheels");
    const wheel = (x: number, z: number, dual: boolean) => {
      const out = Math.sign(x);
      const face = x + out * (dual ? 0.33 : 0.22);
      body.cyl(0.55, 0.55, dual ? 0.64 : 0.42, 18, TIRE, [x, 0.55, z], AX);
      body.cyl(0.42, 0.42, dual ? 0.66 : 0.44, 18, 0x2a2a2e, [x, 0.55, z], AX);
      const nuts = (rad: number) => {
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          w.b.box(0.05, 0.05, 0.05, w.hi, [face + out * 0.04, 0.55 + Math.sin(a) * rad, z + Math.cos(a) * rad]);
        }
      };
      switch (design) {
        case "spokes":
        case "star": {
          const n = design === "star" ? 5 : 6;
          body.cyl(0.36, 0.36, 0.04, 16, 0x15161a, [face, 0.55, z], AX);
          w.b.cyl(0.38, 0.38, 0.05, 16, w.m, [face - out * 0.01, 0.55, z], AX);
          for (let k = 0; k < n; k++) {
            const a = (k / n) * Math.PI * 2;
            w.b.box(0.06, design === "star" ? 0.16 : 0.07, 0.34, w.hi, [face + out * 0.03, 0.55 + Math.sin(a) * 0.17, z + Math.cos(a) * 0.17], [-a, 0, 0]);
          }
          w.b.cyl(0.1, 0.13, 0.14, 10, w.hi, [face + out * 0.06, 0.55, z], AX);
          break;
        }
        case "vented":
          w.b.cyl(0.36, 0.36, 0.05, 16, w.m, [face, 0.55, z], AX);
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + 0.2;
            body.cyl(0.06, 0.06, 0.06, 8, 0x111114, [face + out * 0.01, 0.55 + Math.sin(a) * 0.24, z + Math.cos(a) * 0.24], AX);
          }
          w.b.cyl(0.12, 0.16, 0.12, 10, w.hi, [face + out * 0.05, 0.55, z], AX);
          break;
        case "turbine":
          body.cyl(0.36, 0.36, 0.04, 16, 0x15161a, [face, 0.55, z], AX);
          w.b.cyl(0.4, 0.4, 0.05, 18, w.m, [face - out * 0.01, 0.55, z], AX);
          for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            w.b.box(0.05, 0.05, 0.22, w.hi, [face + out * 0.03, 0.55 + Math.sin(a) * 0.22, z + Math.cos(a) * 0.22], [-a + 0.9, 0, 0]);
          }
          w.b.cyl(0.11, 0.11, 0.12, 10, w.accent, [face + out * 0.05, 0.55, z], AX);
          break;
        case "mesh":
          body.cyl(0.36, 0.36, 0.04, 16, 0x15161a, [face, 0.55, z], AX);
          w.b.cyl(0.39, 0.39, 0.05, 18, w.m, [face - out * 0.01, 0.55, z], AX);
          for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            w.b.box(0.035, 0.035, 0.36, w.hi, [face + out * 0.03, 0.55 + Math.sin(a) * 0.16, z + Math.cos(a) * 0.16], [-a + (k % 2 ? 0.35 : -0.35), 0, 0]);
          }
          w.b.cyl(0.09, 0.12, 0.12, 10, w.hi, [face + out * 0.05, 0.55, z], AX);
          break;
        case "deep":
          w.b.cyl(0.45, 0.45, 0.06, 20, w.hi, [face + out * 0.02, 0.55, z], AX);
          body.cyl(0.33, 0.33, 0.07, 16, 0x101013, [face + out * 0.03, 0.55, z], AX);
          w.b.cyl(0.15, 0.2, 0.1, 10, w.m, [face + out * 0.05, 0.55, z], AX);
          w.b.cyl(0.06, 0.06, 0.06, 8, w.accent, [face + out * 0.11, 0.55, z], AX);
          break;
        case "dome":
          w.b.ico(0.38, w.m, [face, 0.55, z], [0.32, 1, 1]);
          w.b.cyl(0.06, 0.08, 0.06, 8, w.accent, [face + out * 0.12, 0.55, z], AX);
          break;
        default:
          w.b.cyl(0.36, 0.36, 0.05, 16, w.hi, [face, 0.55, z], AX);
          w.b.cyl(0.14, 0.2, 0.16, 10, w.m, [face + out * 0.05, 0.55, z], AX);
          nuts(0.25);
      }
    };
    for (const x of [-1.03, 1.03]) {
      wheel(x, -3.75, false);
      wheel(x * 0.98, 2.45, true);
      wheel(x * 0.98, 3.75, true);
    }
  }

  // ------------------------------------------------------------------------
  // front bumper
  // ------------------------------------------------------------------------
  {
    const m = metal("fbumper");
    switch (key("fbumper")) {
      case "funadeco":
        m.b.rbox(3.0, 0.8, 0.8, 0.3, m.m, [0, 0.82, -5.85]);
        m.b.rbox(3.1, 0.12, 0.86, 0.05, m.hi, [0, 1.26, -5.85]);
        m.b.rbox(2.6, 0.2, 0.7, 0.08, m.hi, [0, 0.38, -5.95]);
        for (const x of [-1.55, 1.55]) m.b.rbox(0.3, 0.7, 0.6, 0.12, m.m, [x, 0.86, -5.75], [0, x > 0 ? 0.4 : -0.4, 0]);
        row(-1.25, 1.25, 0.25, 0.82, -6.26, "z", 0.075);
        row(-1.0, 1.0, 0.25, 1.06, -6.22, "z", 0.06);
        break;
      case "sandan":
        m.b.rbox(3.0, 0.28, 0.9, 0.08, m.m, [0, 0.55, -5.85]);
        m.b.rbox(2.9, 0.3, 0.7, 0.08, m.hi, [0, 0.86, -5.75]);
        m.b.rbox(2.8, 0.25, 0.5, 0.08, m.m, [0, 1.15, -5.65]);
        row(-1.3, 1.3, 0.26, 0.55, -6.31, "z", 0.07);
        row(-1.2, 1.2, 0.3, 0.86, -6.11, "z", 0.07);
        row(-1.1, 1.1, 0.275, 1.15, -5.91, "z", 0.06);
        break;
      case "kaku":
        m.b.rbox(2.9, 0.75, 0.6, 0.05, m.m, [0, 0.85, -5.75]);
        m.b.rbox(2.95, 0.08, 0.64, 0.02, m.hi, [0, 1.24, -5.75]);
        row(-1.2, 1.2, 0.3, 0.7, -6.06, "z", 0.08);
        row(-1.2, 1.2, 0.3, 1.0, -6.06, "z", 0.08);
        break;
      case "duckbill":
        m.b.rbox(2.9, 0.5, 0.55, 0.12, m.m, [0, 0.95, -5.72]);
        m.b.rbox(2.95, 0.08, 0.6, 0.03, m.hi, [0, 1.22, -5.72]);
        // the "duck bill": a wide flat lip pushing forward in the middle
        m.b.rbox(1.9, 0.1, 1.1, 0.05, m.m, [0, 0.66, -6.2]);
        for (const x of [-1.2, 1.2]) m.b.rbox(0.9, 0.1, 0.8, 0.05, m.m, [x, 0.66, -6.0], [0, x > 0 ? -0.5 : 0.5, 0]);
        m.b.rbox(1.95, 0.05, 0.06, 0.02, m.accent, [0, 0.72, -6.74]);
        row(-0.85, 0.85, 0.17, 0.74, -6.72, "y", 0.06);
        row(-1.2, 1.2, 0.3, 0.95, -6.01, "z", 0.07);
        break;
      case "bullbar":
        m.b.rbox(2.8, 0.5, 0.5, 0.14, m.m, [0, 0.86, -5.7]);
        for (const y of [0.75, 1.45]) m.b.cyl(0.05, 0.05, 2.7, 8, m.hi, [0, y, -6.12], AX);
        for (const x of [-1.25, -0.45, 0.45, 1.25]) m.b.cyl(0.045, 0.045, 0.85, 8, m.hi, [x, 1.1, -6.12]);
        for (const x of [-1.25, 1.25]) m.b.cyl(0.04, 0.04, 0.45, 6, m.m, [x, 0.8, -5.92], AZ);
        for (const x of [-0.85, 0.85]) {
          m.b.cyl(0.13, 0.13, 0.12, 12, m.hi, [x, 1.56, -6.12], AZ);
          bright.cyl(0.1, 0.1, 0.06, 12, 0xfff4cf, [x, 1.56, -6.2], AZ);
        }
        row(-1.0, 1.0, 0.25, 0.75, -6.19, "z", 0.06);
        break;
      case "spoiler":
        m.b.rbox(2.8, 0.45, 0.5, 0.14, m.m, [0, 0.92, -5.7]);
        m.b.rbox(3.0, 0.06, 0.9, 0.02, m.hi, [0, 0.62, -5.85]);
        row(-1.2, 1.2, 0.3, 0.92, -5.96, "z", 0.07);
        break;
      default:
        m.b.rbox(2.8, 0.55, 0.5, 0.16, m.m, [0, 0.86, -5.7]);
        m.b.rbox(2.9, 0.12, 0.56, 0.05, m.hi, [0, 1.17, -5.7]);
        m.b.rbox(2.5, 0.14, 0.4, 0.05, m.hi, [0, 0.52, -5.78]);
        row(-1.2, 1.2, 0.3, 0.86, -5.97, "z", 0.08);
        if (key("fbumper") === "wings") {
          for (const x of [-1.6, 1.6]) {
            m.b.rbox(0.42, 0.14, 0.5, 0.05, m.hi, [x, 1.3, -5.7], [0, 0, x > 0 ? 0.45 : -0.45]);
            m.b.rbox(0.1, 0.62, 0.1, 0.03, m.m, [x * 0.92, 1.5, -5.7]);
            spot(x * 0.92, 1.88, -5.76, "z", 0.07);
            spot(x * 0.92, 1.6, -5.76, "z", 0.06);
          }
        }
    }
  }

  // ------------------------------------------------------------------------
  // grille and headlights (over the painted cab face)
  // ------------------------------------------------------------------------
  {
    const m = metal("grille");
    const design = key("grille");
    const big = design === "emblem";
    const gw = big ? 1.5 : 1.42;
    const gh = big ? 0.62 : 0.52;
    m.b.rbox(gw + 0.1, gh + 0.1, 0.07, 0.03, m.m, [0, 1.835, -5.575]);
    const gTex = cachedTex(`grille-${design}-${col("grille").id}`, 96, 36, (g) => drawGrille(g, design, col("grille").hex));
    const gMat = lambert({ map: gTex, flatShading: false });
    own.push(gMat);
    group.add(plane(gw, gh, gMat, 0, 1.835, -5.615, Math.PI));
    if (design === "lamps") row(-0.6, 0.6, 0.15, 1.835, -5.63, "z", 0.045);
    const lens = col("headlights");
    const hTex = cachedTex(`head-${key("headlights")}-${lens.id}`, 32, 44, (g) => drawHeadlight(g, key("headlights"), lens.hex));
    const hMat = lambert({ map: hTex, flatShading: false, transparent: true, alphaTest: 0.5 });
    own.push(hMat);
    // seen from the front the truck's left (-x) is on the right of the picture
    group.add(plane(0.34, 0.46, hMat, 0.944, 1.86, -5.558, Math.PI));
    group.add(plane(0.34, 0.46, hMat, -0.944, 1.86, -5.558, Math.PI, true));
  }

  // ------------------------------------------------------------------------
  // sun visor
  // ------------------------------------------------------------------------
  {
    const m = metal("visor");
    switch (key("visor")) {
      case "long":
        m.b.rbox(2.9, 0.16, 1.3, 0.06, m.m, [0, 3.74, -5.6], [0.25, 0, 0]);
        row(-1.25, 1.25, 0.25, 3.92, -6.24, "z", 0.07);
        break;
      case "double":
        // two tiers stepping forward and down, clear of the roof andon
        m.b.rbox(2.7, 0.18, 0.8, 0.07, m.m, [0, 3.72, -5.4], [0.32, 0, 0]);
        m.b.rbox(2.85, 0.12, 0.7, 0.05, m.hi, [0, 3.56, -5.82], [0.32, 0, 0]);
        row(-1.15, 1.15, 0.23, 3.83, -5.78, "z", 0.07);
        row(-1.25, 1.25, 0.25, 3.67, -6.17, "z", 0.065);
        break;
      case "fringe": {
        m.b.rbox(2.7, 0.18, 0.8, 0.07, m.m, [0, 3.72, -5.4], [0.32, 0, 0]);
        let k = 0;
        for (let x = -1.25; x <= 1.26; x += 0.1) body.box(0.06, 0.26, 0.02, k++ % 2 ? 0xd42a1a : GOLD, [x, 3.7, -5.8]);
        row(-1.15, 1.15, 0.23, 3.86, -5.8, "z", 0.06);
        break;
      }
      case "hood":
        m.b.rbox(2.75, 0.14, 1.15, 0.06, m.m, [0, 3.76, -5.48], [0.18, 0, 0]);
        for (const x of [-1.37, 1.37]) m.b.rbox(0.08, 0.5, 1.05, 0.03, m.hi, [x, 3.55, -5.45], [0.18, 0, 0]);
        m.b.rbox(2.8, 0.06, 0.08, 0.02, m.accent, [0, 3.86, -6.05]);
        row(-1.2, 1.2, 0.24, 3.76, -6.09, "z", 0.06);
        break;
      case "wing":
        m.b.rbox(3.3, 0.14, 1.0, 0.06, m.m, [0, 3.74, -5.45], [0.3, 0, 0]);
        for (const x of [-1.65, 1.65]) m.b.rbox(0.08, 0.42, 0.9, 0.03, m.hi, [x, 3.62, -5.45], [0.3, 0, 0]);
        row(-1.44, 1.44, 0.24, 3.9, -5.93, "z", 0.07);
        break;
      case "none":
        break;
      default:
        m.b.rbox(2.7, 0.18, 0.8, 0.07, m.m, [0, 3.72, -5.4], [0.32, 0, 0]);
        row(-1.15, 1.15, 0.23, 3.83, -5.78, "z", 0.07);
        if (key("visor") === "lamps") row(-1.1, 1.1, 0.22, 3.62, -5.76, "z", 0.06);
    }
  }

  // ------------------------------------------------------------------------
  // cab roof
  // ------------------------------------------------------------------------
  const andonC = col("andon");
  const andonTex = cachedTex(`andon-${key("andon")}-${andonC.id}`, 128, 26, (g) => drawAndon(g, ANDON_TEXT[key("andon")] ?? "東海道 丸", andonC));
  const andon = basic({ map: andonTex });
  own.push(andon);
  {
    const m = metal("roof");
    const design = key("roof");
    m.b.rbox(2.36, 0.5, 0.9, 0.1, m.m, [0, 3.98, -4.75]);
    m.b.rbox(2.5, 0.08, 1.0, 0.03, m.hi, [0, 4.25, -4.75]);
    group.add(plane(2.2, 0.42, andon, 0, 3.98, -5.21, Math.PI));
    row(-1.1, 1.1, 0.22, 4.31, -5.22, "z", 0.06);
    if (design === "crown") {
      m.b.rbox(2.6, 1.0, 0.36, 0.1, m.m, [0, 4.72, -5.02]);
      m.b.rbox(2.8, 0.12, 0.42, 0.05, m.hi, [0, 5.24, -5.02]);
      for (const x of [-1.42, 1.42]) m.b.rbox(0.1, 1.2, 0.34, 0.04, m.hi, [x, 4.66, -5.02], [0, 0, x > 0 ? -0.4 : 0.4]);
      m.b.rbox(0.16, 0.9, 0.3, 0.05, m.accent, [0, 4.72, -5.2]);
      row(-1.15, 1.15, 0.23, 4.95, -5.22, "z", 0.08);
      row(-1.15, 1.15, 0.23, 4.5, -5.22, "z", 0.07);
    } else if (design === "horns") {
      m.b.rbox(1.6, 0.12, 0.5, 0.04, m.m, [0, 4.33, -4.7]);
      for (const [x, len] of [
        [-0.5, 0.9],
        [0, 1.15],
        [0.5, 0.75],
      ]) {
        m.b.cyl(0.17, 0.04, len, 12, m.hi, [x, 4.5, -4.6 - len / 2], [-Math.PI / 2, 0, 0]);
        m.b.cyl(0.18, 0.18, 0.03, 12, m.accent, [x, 4.5, -4.6 - len], [Math.PI / 2, 0, 0]);
      }
    } else if (design === "double") {
      m.b.rbox(2.3, 0.5, 0.55, 0.08, m.m, [0, 4.56, -4.9]);
      m.b.rbox(2.42, 0.07, 0.6, 0.03, m.hi, [0, 4.84, -4.9]);
      group.add(plane(2.1, 0.4, andon, 0, 4.56, -5.185, Math.PI));
      row(-1.05, 1.05, 0.21, 4.88, -5.2, "z", 0.06);
    } else if (design === "star") {
      m.b.rbox(0.12, 0.5, 0.12, 0.03, m.m, [0, 4.55, -4.9]);
      const pts: [number, number][] = [];
      for (let k = 0; k < 10; k++) {
        const a = Math.PI / 2 + (k / 10) * Math.PI * 2;
        const r = k % 2 ? 0.26 : 0.62;
        pts.push([Math.cos(a) * r, 5.25 + Math.sin(a) * r]);
      }
      for (let k = 0; k < 10; k++) {
        const [x0, y0] = pts[k];
        const [x1, y1] = pts[(k + 1) % 10];
        const len = Math.hypot(x1 - x0, y1 - y0);
        m.b.box(len + 0.06, 0.1, 0.14, k % 2 ? m.hi : m.m, [(x0 + x1) / 2, (y0 + y1) / 2, -4.95], [0, 0, Math.atan2(y1 - y0, x1 - x0)]);
        spot(x0, y0, -5.03, "z", 0.065);
        spot((x0 + x1) / 2, (y0 + y1) / 2, -5.03, "z", 0.05);
      }
      m.b.cyl(0.18, 0.18, 0.1, 5, m.accent, [0, 5.25, -4.95], AZ);
    } else if (design === "deflector") {
      m.b.rbox(2.35, 0.08, 1.4, 0.03, m.m, [0, 4.62, -4.45], [-0.5, 0, 0]);
      for (const x of [-1.17, 1.17]) m.b.rbox(0.06, 0.5, 1.2, 0.02, m.hi, [x, 4.5, -4.4], [-0.5, 0, 0]);
      m.b.rbox(2.4, 0.06, 0.08, 0.02, m.accent, [0, 4.95, -3.85]);
      row(-1.1, 1.1, 0.22, 4.97, -3.92, "z", 0.06);
    } else if (design === "triple") {
      for (const [w, y, z] of [
        [2.7, 4.55, -5.1],
        [2.35, 4.95, -4.95],
        [2.0, 5.35, -4.8],
      ]) {
        m.b.rbox(w, 0.34, 0.28, 0.08, m.m, [0, y, z]);
        m.b.rbox(w + 0.12, 0.07, 0.32, 0.03, m.hi, [0, y + 0.19, z]);
        row(-w / 2 + 0.15, w / 2 - 0.15, 0.22, y, z - 0.15, "z", 0.065);
      }
      for (const x of [-1.38, 1.38]) m.b.rbox(0.08, 1.3, 0.26, 0.03, m.hi, [x * 0.92, 4.95, -4.95], [0, 0, x > 0 ? -0.5 : 0.5]);
    } else if (design === "lightbar") {
      m.b.rbox(2.4, 0.32, 0.3, 0.08, m.m, [0, 4.46, -4.85]);
      for (const x of [-0.9, -0.3, 0.3, 0.9]) {
        m.b.cyl(0.16, 0.16, 0.1, 14, m.hi, [x, 4.46, -5.02], AZ);
        bright.cyl(0.12, 0.12, 0.1, 14, 0xfff4cf, [x, 4.46, -5.06], AZ);
      }
    }
  }

  // ------------------------------------------------------------------------
  // fender mirrors
  // ------------------------------------------------------------------------
  {
    const m = metal("mirrors");
    const design = key("mirrors");
    for (const x of [-1.38, 1.38]) {
      if (design === "bus") {
        m.b.cyl(0.03, 0.03, 1.2, 6, m.m, [x * 1.02, 2.3, -5.9], [1.05, 0, 0]);
        m.b.cyl(0.03, 0.03, 0.5, 6, m.m, [x, 1.75, -5.55], [0.3, 0, 0]);
        body.cyl(0.22, 0.22, 0.06, 14, 0x1b1c1f, [x * 1.05, 2.6, -6.38], AZ);
        m.b.cyl(0.24, 0.24, 0.04, 14, m.hi, [x * 1.05, 2.6, -6.34], AZ);
        continue;
      }
      m.b.cyl(0.025, 0.025, 1.0, 6, m.m, [x, 2.0, -5.6], [0.62, 0, 0]);
      if (design === "big") {
        body.rbox(0.26, 0.6, 0.08, 0.03, 0x1b1c1f, [x, 2.55, -5.94]);
        m.b.rbox(0.32, 0.66, 0.05, 0.03, m.hi, [x, 2.55, -5.89]);
        m.b.rbox(0.36, 0.06, 0.1, 0.02, m.accent, [x, 2.9, -5.92]);
      } else if (design === "double") {
        m.b.cyl(0.025, 0.025, 0.9, 6, m.m, [x, 2.15, -5.55], [0.3, 0, 0]);
        body.rbox(0.24, 0.46, 0.08, 0.03, 0x1b1c1f, [x, 2.5, -5.94]);
        m.b.rbox(0.26, 0.48, 0.04, 0.02, m.hi, [x, 2.5, -5.89]);
      } else {
        body.rbox(0.18, 0.34, 0.08, 0.03, 0x1b1c1f, [x, 2.45, -5.92]);
        m.b.rbox(0.2, 0.36, 0.04, 0.02, m.hi, [x, 2.45, -5.87]);
      }
      if (design === "crown") {
        m.b.cyl(0.11, 0.13, 0.08, 10, m.accent, [x, 2.68, -5.92]);
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          m.b.box(0.035, 0.12, 0.035, m.accent, [x + Math.cos(a) * 0.1, 2.77, -5.92 + Math.sin(a) * 0.1]);
        }
        spot(x, 2.82, -5.92, "y", 0.05);
        spot(x, 2.68, -6.06, "z", 0.04);
      }
      if (design === "lamps") {
        for (let t = -0.4; t <= 0.41; t += 0.2) spot(x + Math.sign(x) * 0.05, 2.0 + 0.814 * t, -5.6 - 0.581 * t, "x", 0.05);
      }
    }
  }

  // ------------------------------------------------------------------------
  // exhaust stacks
  // ------------------------------------------------------------------------
  {
    const m = metal("stacks");
    const design = key("stacks");
    for (const x of [-1.07, 1.07]) {
      switch (design) {
        case "none":
          break;
        case "tall":
          m.b.cyl(0.12, 0.12, 4.6, 10, m.m, [x, 3.45, -3.12]);
          m.b.cyl(0.15, 0.12, 0.3, 10, m.accent, [x, 5.85, -3.12]);
          break;
        case "bent":
          m.b.cyl(0.12, 0.12, 3.5, 10, m.m, [x, 2.9, -3.12]);
          m.b.cyl(0.12, 0.12, 0.8, 10, m.m, [x, 4.9, -2.81], [0.9, 0, 0]);
          m.b.cyl(0.15, 0.12, 0.26, 10, m.accent, [x, 5.15, -2.5], [0.9, 0, 0]);
          break;
        case "rings":
          m.b.cyl(0.13, 0.13, 4.0, 10, m.m, [x, 3.15, -3.12]);
          m.b.cyl(0.17, 0.13, 0.32, 10, m.accent, [x, 5.3, -3.12]);
          for (const y of [3.2, 3.8, 4.4]) m.b.cyl(0.18, 0.18, 0.1, 12, m.accent, [x, y, -3.12]);
          break;
        case "six":
          for (const [dx, h] of [
            [0, 4.2],
            [-0.26, 3.8],
            [-0.52, 3.4],
          ]) {
            const xx = x + Math.sign(x) * dx;
            m.b.cyl(0.1, 0.1, h, 10, m.m, [xx, 1.15 + h / 2, -3.08]);
            m.b.cyl(0.13, 0.1, 0.26, 10, m.accent, [xx, 1.15 + h, -3.08]);
          }
          break;
        case "fat":
          m.b.cyl(0.2, 0.2, 3.6, 12, m.m, [x, 2.95, -3.12]);
          m.b.cyl(0.28, 0.2, 0.36, 12, m.accent, [x, 4.92, -3.12]);
          break;
        default:
          m.b.cyl(0.12, 0.12, 3.7, 10, m.m, [x, 3.0, -3.12]);
          m.b.cyl(0.15, 0.12, 0.3, 10, m.accent, [x, 4.95, -3.12]);
          if (design === "quad") {
            m.b.cyl(0.12, 0.12, 4.3, 10, m.m, [x, 3.3, -2.8]);
            m.b.cyl(0.15, 0.12, 0.3, 10, m.accent, [x, 5.55, -2.8]);
            m.b.box(0.1, 0.08, 0.36, m.hi, [x, 4.2, -2.96]);
          }
      }
    }
  }

  // ------------------------------------------------------------------------
  // side guards ("sode" bumpers) between the wheels
  // ------------------------------------------------------------------------
  {
    const m = metal("guard");
    for (const x of [-1.25, 1.25]) {
      switch (key("guard")) {
        case "funadeco":
          m.b.rbox(0.32, 0.75, 4.7, 0.16, m.m, [x * 1.04, 0.98, -0.55]);
          m.b.rbox(0.36, 0.1, 4.74, 0.04, m.accent, [x * 1.04, 1.38, -0.55]);
          break;
        case "bars":
          m.b.rbox(0.1, 0.08, 4.6, 0.03, m.m, [x, 1.32, -0.55]);
          m.b.rbox(0.1, 0.08, 4.6, 0.03, m.m, [x, 0.78, -0.55]);
          for (let z = -2.75; z <= 1.66; z += 0.35) m.b.box(0.06, 0.54, 0.06, m.hi, [x, 1.05, z]);
          break;
        case "double":
          m.b.rbox(0.12, 0.14, 4.6, 0.05, m.m, [x, 1.25, -0.55]);
          m.b.rbox(0.12, 0.14, 4.6, 0.05, m.m, [x, 0.9, -0.55]);
          break;
        case "plain":
          m.b.box(0.08, 0.6, 4.6, m.m, [x, 0.98, -0.55]);
          break;
        case "fins":
          m.b.rbox(0.1, 0.1, 4.6, 0.03, m.m, [x, 1.36, -0.55]);
          m.b.rbox(0.1, 0.1, 4.6, 0.03, m.m, [x, 0.74, -0.55]);
          for (let z = -2.6; z <= 1.6; z += 0.42) m.b.box(0.07, 0.6, 0.2, m.hi, [x, 1.05, z], [0.5, 0, 0]);
          break;
        case "lamps":
          m.b.rbox(0.14, 0.2, 4.6, 0.05, m.m, [x, 1.28, -0.55]);
          m.b.rbox(0.14, 0.2, 4.6, 0.05, m.m, [x, 0.86, -0.55]);
          break;
        default:
          m.b.rbox(0.14, 0.42, 4.6, 0.07, m.m, [x, 1.06, -0.55]);
          m.b.rbox(0.16, 0.08, 4.62, 0.03, m.accent, [x, 1.3, -0.55]);
      }
    }
    // lamps along the guards (both sides)
    const g = key("guard");
    const gx = g === "funadeco" ? 1.47 : 1.33;
    const gy = g === "bars" || g === "fins" ? 1.36 : g === "double" ? 1.25 : g === "funadeco" ? 1.0 : g === "lamps" ? 1.28 : 1.06;
    for (let z = -2.6; z <= 1.6; z += 0.38) {
      spot(-gx, gy, z, "x", 0.07);
      spot(gx, gy, z, "x", 0.07);
      if (g === "lamps") {
        spot(-gx, 0.86, z + 0.19, "x", 0.07);
        spot(gx, 0.86, z + 0.19, "x", 0.07);
      }
    }
  }

  // ------------------------------------------------------------------------
  // rear bumper and tail lamps
  // ------------------------------------------------------------------------
  let face = 6.06;
  let tailY = 0.98;
  {
    const m = metal("rbumper");
    switch (key("rbumper")) {
      case "sandan":
        m.b.rbox(2.8, 0.25, 0.5, 0.08, m.m, [0, 1.2, 5.75]);
        m.b.rbox(2.9, 0.3, 0.7, 0.08, m.hi, [0, 0.9, 5.85]);
        m.b.rbox(3.0, 0.28, 0.9, 0.08, m.m, [0, 0.6, 5.95]);
        face = 6.2;
        tailY = 0.9;
        row(-1.3, 1.3, 0.2, 0.6, 6.41, "z", 0.065);
        row(-1.2, 1.2, 0.24, 1.2, 6.01, "z", 0.06);
        break;
      case "funadeco":
        m.b.rbox(3.0, 0.8, 0.8, 0.3, m.m, [0, 0.82, 5.85]);
        m.b.rbox(3.1, 0.12, 0.86, 0.05, m.hi, [0, 1.26, 5.85]);
        m.b.rbox(2.6, 0.2, 0.7, 0.08, m.hi, [0, 0.38, 5.95]);
        for (const x of [-1.55, 1.55]) m.b.rbox(0.3, 0.7, 0.6, 0.12, m.m, [x, 0.86, 5.75], [0, x > 0 ? -0.4 : 0.4, 0]);
        face = 6.26;
        tailY = 0.95;
        row(-1.25, 1.25, 0.25, 0.6, 6.25, "z", 0.065);
        break;
      case "ladder":
        m.b.rbox(2.8, 0.25, 0.5, 0.08, m.m, [0, 1.15, 5.75]);
        m.b.rbox(3.0, 0.28, 0.8, 0.08, m.m, [0, 0.55, 5.9]);
        for (const x of [-0.32, 0.32]) m.b.cyl(0.035, 0.035, 0.7, 6, m.hi, [x, 0.85, 6.2]);
        for (const y of [0.72, 0.98]) m.b.cyl(0.03, 0.03, 0.66, 6, m.hi, [0, y, 6.2], AX);
        face = 6.0;
        tailY = 1.15;
        row(-1.3, 1.3, 0.26, 0.55, 6.31, "z", 0.065);
        break;
      case "straight":
        m.b.rbox(2.7, 0.45, 0.45, 0.12, m.m, [0, 0.85, 5.78]);
        m.b.rbox(2.8, 0.08, 0.5, 0.03, m.hi, [0, 1.1, 5.78]);
        face = 6.0;
        tailY = 0.85;
        break;
      case "kaku":
        m.b.rbox(2.9, 0.8, 0.6, 0.05, m.m, [0, 0.9, 5.8]);
        m.b.rbox(2.95, 0.08, 0.64, 0.02, m.hi, [0, 1.32, 5.8]);
        face = 6.1;
        tailY = 1.1;
        row(-1.32, 1.32, 0.22, 0.72, 6.11, "z", 0.07);
        break;
      default:
        m.b.rbox(2.9, 0.64, 0.52, 0.16, m.m, [0, 0.86, 5.8]);
        m.b.rbox(3.0, 0.12, 0.58, 0.05, m.hi, [0, 1.22, 5.8]);
        m.b.rbox(2.4, 0.16, 0.32, 0.05, m.hi, [0, 0.43, 5.84]);
        for (const x of [-1.55, 1.55]) m.b.rbox(0.42, 0.14, 0.5, 0.05, m.hi, [x, 1.36, 5.8], [0, 0, x > 0 ? 0.45 : -0.45]);
        row(-1.3, 1.3, 0.2, 0.62, 6.08, "z", 0.065);
        if (key("rbumper") === "bigwings") {
          for (const x of [-1.62, 1.62]) {
            m.b.rbox(0.14, 1.2, 0.46, 0.05, m.m, [x, 1.9, 5.8], [0, 0, x > 0 ? -0.25 : 0.25]);
            m.b.rbox(0.18, 0.08, 0.5, 0.03, m.accent, [x - Math.sign(x) * 0.14, 2.5, 5.8]);
            for (let k = 0; k < 4; k++) spot(x - Math.sign(x) * (0.03 + k * 0.07), 1.5 + k * 0.27, 6.04, "z", 0.065);
          }
        }
    }
    // mud flaps behind the rear wheels
    const fc = col("flaps");
    const flapTex = cachedTex(`flap-${key("flaps")}-${fc.id}`, 32, 36, (g) => drawFlap(g, FLAP_TEXT[key("flaps")] ?? "夢", fc));
    const flapMat = lambert({ map: flapTex, flatShading: false, side: THREE.DoubleSide });
    own.push(flapMat);
    for (const x of [-1.0, 1.0]) group.add(plane(0.78, 0.9, flapMat, x, 0.56, 4.62));
  }
  const tail = new GeoBuilder();
  const tailPts: number[] = [];
  {
    const c = col("tail");
    const red = hexNum(c.hex);
    const alt = c.hues ? hexNum(c.hues[1]) : red;
    const z = face + 0.01;
    const round = (xs: number[], y: number, r: number) =>
      xs.forEach((x, i) => {
        tail.cyl(r, r, 0.08, 14, Math.abs(x) > 1.0 && i % 2 === 0 ? alt : red, [x, y, z], AZ);
        tailPts.push(x, y, z + 0.07);
      });
    switch (key("tail")) {
      case "round8":
        round([-1.3, -1.06, -0.82, -0.58, 0.58, 0.82, 1.06, 1.3], tailY, 0.1);
        break;
      case "rect":
        for (const x of [-1.08, -0.6, 0.6, 1.08]) {
          tail.box(0.4, 0.22, 0.08, Math.abs(x) > 1 ? alt : red, [x, tailY, z]);
          tailPts.push(x, tailY, z + 0.07);
        }
        break;
      case "stacked":
        round([-1.24, -1.0, -0.76, 0.76, 1.0, 1.24], tailY + 0.11, 0.09);
        round([-1.24, -1.0, -0.76, 0.76, 1.0, 1.24], tailY - 0.11, 0.09);
        break;
      case "big":
        round([-1.12, -0.7, 0.7, 1.12], tailY, 0.17);
        break;
      case "row12":
        round([-1.35, -1.18, -1.01, -0.84, -0.67, -0.5, 0.5, 0.67, 0.84, 1.01, 1.18, 1.35], tailY, 0.075);
        break;
      case "grid":
        for (const sx of [-1, 1])
          for (const dy of [0.1, -0.1])
            for (const ax of [0.62, 0.9, 1.18]) {
              const x = sx * ax;
              tail.box(0.24, 0.16, 0.08, ax > 1 && dy > 0 ? alt : red, [x, tailY + dy, z]);
              tailPts.push(x, tailY + dy, z + 0.07);
            }
        break;
      default:
        round([-1.24, -0.95, -0.66, 0.66, 0.95, 1.24], tailY, 0.12);
    }
  }

  // ------------------------------------------------------------------------
  // painted faces
  // ------------------------------------------------------------------------
  const flat = (map: THREE.Texture) => {
    const m = lambert({ map, flatShading: false });
    own.push(m);
    return m;
  };
  const stripe = key("cab");
  const cabFront = cachedTex(`front-${paint.id}-${stripe}`, 120, 120, (g) => drawCabFront(g, paint, stripe));
  const cabSide = cachedTex(`side-${paint.id}-${stripe}`, 110, 120, (g) => drawCabSide(g, paint, stripe));
  const frameSide = col("side");
  const sideMural = cachedTex(`mural-${key("side")}-${frameSide.id}`, 256, 84, (g) => {
    frameCol = frameSide.hex;
    (SIDES[key("side")] ?? drawSideFuji)(g);
  });
  const frameRear = col("rear");
  const rearMural = cachedTex(`rear-${key("rear")}-${frameRear.id}`, 100, 116, (g) => {
    frameCol = frameRear.hex;
    (REARS[key("rear")] ?? drawRearKoi)(g);
  });
  group.add(plane(2.36, 2.42, flat(cabFront), 0, 2.42, -5.552, Math.PI));
  // the door is drawn on the left of the image: mirror it on the right-hand side
  group.add(plane(2.12, 2.42, flat(cabSide), 1.234, 2.42, -4.42, Math.PI / 2, true));
  group.add(plane(2.12, 2.42, flat(cabSide), -1.234, 2.42, -4.42, -Math.PI / 2));
  const side = flat(sideMural);
  group.add(plane(7.75, 2.6, side, 1.257, 2.78, 1.45, Math.PI / 2));
  group.add(plane(7.75, 2.6, side, -1.257, 2.78, 1.45, -Math.PI / 2));
  group.add(plane(2.3, 2.72, flat(rearMural), 0, 2.76, 5.512));
  group.add(plane(2.35, 0.48, andon, 0, 4.76, 5.535));

  group.add(new THREE.Mesh(body.build(), vertexMat));
  group.add(new THREE.Mesh(shiny.build(), chromeMat()));
  const brightMat = basic({ vertexColors: true });
  own.push(brightMat);
  group.add(new THREE.Mesh(bright.build(), brightMat));

  // ------------------------------------------------------------------------
  // marker lamps in 3 groups (+ glow halos), animated by animateTruck
  // ------------------------------------------------------------------------
  // the fixed rows: top edges of the box, box crown, rear frame, posts, andon box
  for (let z = -2.2; z <= 5.3; z += 0.55) {
    spot(-1.33, 4.38, z, "x", 0.09);
    spot(1.33, 4.38, z, "x", 0.09);
  }
  row(-1.2, 1.2, 0.24, 4.62, -2.28, "z", 0.08);
  row(-1.15, 1.15, 0.23, 4.36, 5.64, "z", 0.08);
  for (let y = 1.5; y <= 4.1; y += 0.32) {
    spot(-1.27, y, 5.58, "z", 0.07);
    spot(1.27, y, 5.58, "z", 0.07);
  }
  row(-1.1, 1.1, 0.275, 5.12, 5.36, "y", 0.07);
  const lampKind = key("lamps");
  if (lampKind === "loaded") {
    // a second ring round the bottom of the box and up its front corners
    for (let z = -2.2; z <= 5.3; z += 0.55) {
      spot(-1.33, 1.45, z, "x", 0.08);
      spot(1.33, 1.45, z, "x", 0.08);
    }
    for (let y = 1.7; y <= 4.0; y += 0.33) {
      spot(-1.36, y, -2.58, "x", 0.07);
      spot(1.36, y, -2.58, "x", 0.07);
    }
  }
  const groups = [new GeoBuilder(), new GeoBuilder(), new GeoBuilder()];
  const halos: number[][] = [[], [], []];
  const haloCols: number[][] = [[], [], []];
  const hues = (col("lamps").hues ?? [col("lamps").hex]).map(hexNum);
  const tmp = new THREE.Color();
  const scale = lampKind === "big" ? 1.35 : 1;
  lampSpots.forEach(([x, y, z, dir, r0], k) => {
    const gi = k % 3;
    const h = hues[k % hues.length];
    const r = r0 * scale;
    const rot = dir === "x" ? AX : dir === "z" ? AZ : undefined;
    if (lampKind === "square") groups[gi].box(r * 1.8, 0.07, r * 1.8, h, [x, y, z], rot);
    else if (lampKind === "crystal") groups[gi].ico(r * 1.15, h, [x, y, z], dir === "x" ? [0.6, 1, 1] : dir === "z" ? [1, 1, 0.6] : [1, 0.6, 1]);
    else if (lampKind === "tri") groups[gi].cyl(r * 1.3, r * 1.3, 0.07, 3, h, [x, y, z], rot);
    else if (lampKind === "bullet") groups[gi].cyl(r * 0.7, r, 0.22, 10, h, [x, y, z], rot);
    else groups[gi].cyl(r, r, 0.07, 10, h, [x, y, z], rot);
    const out = lampKind === "bullet" ? 0.14 : 0.06;
    halos[gi].push(x + (dir === "x" ? Math.sign(x) * out : 0), y + (dir === "y" ? out : 0), z + (dir === "z" ? Math.sign(z) * out : 0));
    tmp.setHex(h);
    haloCols[gi].push(tmp.r, tmp.g, tmp.b);
  });
  const lightMats = groups.map(() => basic({ vertexColors: true }));
  own.push(...lightMats);
  groups.forEach((gb, i) => group.add(new THREE.Mesh(gb.build(), lightMats[i])));
  const glowMats = halos.map(() => new THREE.PointsMaterial({ map: glowTex, size: 0.85, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }));
  own.push(...glowMats);
  halos.forEach((pts, i) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(haloCols[i], 3));
    const p = new THREE.Points(geo, glowMats[i]);
    p.renderOrder = 2;
    group.add(p);
  });

  // tail / brake lamps
  const brakeMat = basic({ vertexColors: true, color: 0x777777 });
  own.push(brakeMat);
  group.add(new THREE.Mesh(tail.build(), brakeMat));
  const bg = new THREE.BufferGeometry();
  bg.setAttribute("position", new THREE.Float32BufferAttribute(tailPts, 3));
  const brakeGlow = new THREE.PointsMaterial({ map: glowTex, size: 1.3, color: 0xff3020, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const bp = new THREE.Points(bg, brakeGlow);
  bp.renderOrder = 2;
  group.add(bp);
  own.push(brakeGlow);

  // ------------------------------------------------------------------------
  // underglow neon: tubes under the chassis and pools of light on the ground
  // ------------------------------------------------------------------------
  const neon: TruckModel["neon"] = { mode: key("neon"), hues: (col("neon").hues ?? [col("neon").hex]).map((h) => new THREE.Color(h)), tubes: null, pools: [] };
  if (neon.mode !== "none") {
    const tubeMat = basic({ color: neon.hues[0] });
    own.push(tubeMat);
    const tubes = new GeoBuilder();
    for (const x of [-0.98, 0.98]) tubes.box(0.06, 0.06, 10, 0xffffff, [x, 0.68, 0]);
    for (const z of [-5.1, 5.1]) tubes.box(1.9, 0.06, 0.06, 0xffffff, [0, 0.68, z]);
    group.add(new THREE.Mesh(tubes.build(), tubeMat));
    neon.tubes = tubeMat;
    // pools spill out on both sides of the truck, where they can be seen
    const poolGeo = new THREE.PlaneGeometry(3.4, 3.4).rotateX(-Math.PI / 2);
    for (let i = 0; i < 5; i++) {
      const m = new THREE.MeshBasicMaterial({ map: poolTex, color: neon.hues[0], transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending });
      own.push(m);
      for (const x of [-1.25, 0, 1.25]) {
        const pool = new THREE.Mesh(poolGeo, m);
        pool.position.set(x, 0.05, -4.6 + i * 2.3);
        pool.renderOrder = 1;
        pool.userData.sharedGeometry = !(i === 0 && x === 0);
        group.add(pool);
      }
      neon.pools.push(m);
    }
  }

  const shadow = blobShadow(2.7, 11.6);
  shadow.userData.sharedGeometry = true;
  group.add(shadow);
  return { group, own, lightMats, glowMats, brakeMat, brakeGlow, effect: key("effect"), neon };
}

const tmpCol = new THREE.Color();

/**
 * Animates the marker lamps (per the "efeito" part) and the underglow neon.
 * `size` scales the glow sprites (canvas size, PS1 buffer, night).
 */
export function animateTruck(t: TruckModel, time: number, size: number, night: boolean): void {
  let lv: number[];
  switch (t.effect) {
    case "blink": {
      const on = Math.floor(time * 2.4) % 2 === 0 ? 1 : 0.32;
      lv = [on, on, on];
      break;
    }
    case "alt": {
      const p = Math.floor(time * 3) % 2;
      lv = [0, 1, 2].map((i) => ((i % 2) === p ? 1 : 0.4));
      break;
    }
    case "breathe": {
      const v = 0.62 + 0.38 * Math.sin(time * 2.2);
      lv = [v, v, v];
      break;
    }
    case "steady":
      lv = [1, 1, 1];
      break;
    case "twinkle":
      lv = [3.1, 4.3, 5.7].map((f, i) => (Math.sin(time * f + i * 2) > 0.2 ? 1 : 0.35));
      break;
    case "strobe": {
      const ph = (time * 1.6) % 1;
      const on = (ph < 0.06 || (ph > 0.14 && ph < 0.2)) ? 1 : 0.3;
      lv = [on, on, on];
      break;
    }
    default: {
      const c = Math.floor(time * 6) % 3;
      lv = [0, 1, 2].map((i) => (i === c ? 1 : 0.5));
    }
  }
  const dim = night ? 0.5 : 0.3;
  t.lightMats.forEach((m, i) => m.color.setScalar(lv[i]));
  t.glowMats.forEach((m, i) => {
    m.opacity = Math.max(0.08, dim + (0.85 - dim) * ((lv[i] - 0.5) / 0.5));
    m.size = 0.85 * size;
  });
  const n = t.neon;
  if (!n.tubes) return;
  const hue = (k: number) => {
    if (n.hues.length === 1) return tmpCol.copy(n.hues[0]);
    const f = (((time * 0.5 + k) % n.hues.length) + n.hues.length) % n.hues.length;
    const i = Math.floor(f);
    return tmpCol.copy(n.hues[i]).lerp(n.hues[(i + 1) % n.hues.length], f - i);
  };
  const base = night ? 1 : 0.7;
  n.pools.forEach((m, i) => {
    let v = 1;
    if (n.mode === "pulse") v = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * 3));
    if (n.mode === "chase") v = 0.25 + 0.75 * Math.max(0, Math.cos(((time * 1.6 - i / 5) % 1) * Math.PI * 2));
    if (n.mode === "alt") v = (i < 2.5) === (Math.floor(time * 2) % 2 === 0) ? 1 : 0.15;
    if (n.mode === "strobe") {
      const ph = (time * 1.4) % 1;
      v = ph < 0.07 || (ph > 0.15 && ph < 0.22) ? 1 : 0.1;
    }
    m.color.copy(hue(i * 0.15));
    m.opacity = base * v;
  });
  const tv = n.mode === "pulse" ? 0.55 + 0.45 * Math.sin(time * 3) : n.mode === "strobe" ? n.pools[0].opacity / base : 1;
  n.tubes.color.copy(hue(0)).multiplyScalar(tv);
}

/** Frees a truck's geometries and its own materials (shared textures stay cached). */
export function disposeTruck(t: TruckModel): void {
  t.group.traverse((o) => {
    const g = (o as THREE.Mesh).geometry;
    if (g && !(o.userData.sharedGeometry as boolean)) g.dispose();
  });
  for (const m of t.own) m.dispose();
}
