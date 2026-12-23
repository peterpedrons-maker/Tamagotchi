import * as THREE from "three";
import type { Colour } from "./garage";

/** The hand-painted art of the dekotora: murals, light boxes, stripes and mud flaps. */

// Painted textures
// ---------------------------------------------------------------------------

type G = CanvasRenderingContext2D;

export function rays(g: G, cx: number, cy: number, r: number, n: number, a: string, b: string): void {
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
export function waves(g: G, y: number, w: number, h: number, step: number, seed = 1): void {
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

export function petals(g: G, w: number, h: number, n: number, seed: number): void {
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

export function goldCloud(g: G, x: number, y: number, s: number): void {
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
export let frameCol = "#f6cf48";

export function shade(hex: string, k: number): string {
  const c = new THREE.Color(hex);
  if (k > 0) c.lerp(new THREE.Color(1, 1, 1), k);
  else c.multiplyScalar(1 + k);
  return `#${c.getHexString()}`;
}

export function frame(g: G, w: number, h: number): void {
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

export function koi(g: G, x: number, y: number, s: number, body: string, spot: string, flip = 1): void {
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
export function stripes(g: G, w: number, P: Colour, design: string): void {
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



/** Rear andon (light box) with the truck's name. */
export function drawAndon(g: G, text: string, c: Colour): void {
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



/** Mud flap with a kanji. */
export function drawFlap(g: G, kanji: string, c: Colour): void {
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

export const JP = "'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";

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

export function sakuraFlower(g: G, x: number, y: number, r: number, col = "#f8b4cd"): void {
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

export function stars(g: G, w: number, h: number, n: number, seed: number): void {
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
export function dragon(g: G, pts: [number, number][], r: number, body: string, belly: string, headScale = 1): void {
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

export function pearl(g: G, x: number, y: number, r: number): void {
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

export function burst(g: G, x: number, y: number, r: number, col: string, n = 16): void {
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

export function torii(g: G, x: number, y: number, s: number): void {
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

// ---------------------------------------------------------------------------
// Murals of the realistic version
// ---------------------------------------------------------------------------

/** Gold leaf: warm squares with darker joints and worn spots. */
function goldLeaf(g: G, w: number, h: number, seed = 3): void {
  const rnd = seeded(seed);
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#c79a3c");
  bg.addColorStop(0.5, "#e6c266");
  bg.addColorStop(1, "#b98a30");
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 14) {
    for (let x = 0; x < w; x += 14) {
      g.fillStyle = `rgba(${rnd() < 0.5 ? "90,56,8" : "255,236,170"},${rnd() * 0.16})`;
      g.fillRect(x, y, 14, 14);
      g.fillStyle = "rgba(110,70,14,0.22)";
      g.fillRect(x, y, 14, 0.4);
      g.fillRect(x, y, 0.4, 14);
    }
  }
}

/** Soft brushed blob with a dark rim, for painted flesh, cloth and clouds. */
function daub(g: G, x: number, y: number, rx: number, ry: number, a: number, light: string, dark: string): void {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(rx, ry);
  const gr = g.createRadialGradient(-0.3, -0.35, 0.05, 0, 0, 1);
  gr.addColorStop(0, light);
  gr.addColorStop(1, dark);
  g.fillStyle = gr;
  g.beginPath();
  g.arc(0, 0, 1, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

/** Limb of tapering daubs from one joint to the next. */
function limb(g: G, pts: [number, number, number][], light: string, dark: string): void {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, r0] = pts[i];
    const [x1, y1, r1] = pts[i + 1];
    const n = Math.max(3, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 1.2));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const bulge = 1 + 0.18 * Math.sin(t * Math.PI);
      daub(g, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, (r0 + (r1 - r0) * t) * bulge, (r0 + (r1 - r0) * t) * bulge, 0, light, dark);
    }
  }
}

function scrollCloud(g: G, x: number, y: number, s: number, col: string, ink: string): void {
  for (const [dx, dy, r] of [
    [0, 0, 9],
    [12, -4, 11],
    [25, 0, 9],
    [37, 3, 7],
    [-11, 4, 7],
  ]) {
    daub(g, x + dx * s, y + dy * s, r * s, r * s * 0.86, 0, "#ffffff", col);
    g.strokeStyle = ink;
    g.lineWidth = 0.7 * s;
    g.beginPath();
    for (let a = 0; a < Math.PI * 3.2; a += 0.2) {
      const q = r * s * (0.86 - a * 0.075);
      g.lineTo(x + dx * s + Math.cos(a + 0.6) * q, y + dy * s + Math.sin(a + 0.6) * q * 0.86);
    }
    g.stroke();
  }
}

/** The wind god (right side) and the thunder god (left side) on gold leaf. */
function drawSideFujin(g: G, side = "r"): void {
  goldLeaf(g, 256, 84, side === "r" ? 3 : 8);
  const wind = side === "r";
  const skin = wind ? ["#8fc49a", "#2f6b48"] : ["#f3e3cf", "#b98f74"];
  for (let k = 0; k < 7; k++) scrollCloud(g, 14 + k * 38, 74 - (k % 3) * 6, 0.9, "#8a8d96", "#2a2c34");
  const cx = 128;
  const cy = 42;
  if (wind) {
    // the bag of winds, held over the shoulders
    g.lineCap = "round";
    for (const [w, c] of [
      [15, "#4a5a58"],
      [12, "#eef0e8"],
      [5, "#b9c6bf"],
    ] as [number, string][]) {
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(cx - 42, cy - 2);
      g.bezierCurveTo(cx - 60, cy - 44, cx + 66, cy - 44, cx + 44, cy - 2);
      g.stroke();
    }
    g.lineCap = "butt";
  } else {
    // the ring of drums
    for (let k = 0; k < 9; k++) {
      const a = Math.PI * (0.92 + (k / 8) * 1.16);
      const x = cx + Math.cos(a) * 43;
      const y = cy + 2 + Math.sin(a) * 34;
      daub(g, x, y, 8, 8, 0, "#fff8e2", "#b0803a");
      g.strokeStyle = "#7a1a14";
      g.lineWidth = 1.6;
      g.beginPath();
      g.arc(x, y, 7.6, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = "#2a1410";
      for (let q = 0; q < 3; q++) {
        const b = (q / 3) * Math.PI * 2;
        g.beginPath();
        g.arc(x + Math.cos(b) * 2.6, y + Math.sin(b) * 2.6, 1.8, 0, Math.PI * 2);
        g.fill();
      }
    }
  }
  // streaming scarf
  g.strokeStyle = wind ? "#c23a2a" : "#2f7d5c";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(cx - 80, cy + 20);
  g.bezierCurveTo(cx - 50, cy - 18, cx - 34, cy + 30, cx - 14, cy + 2);
  g.bezierCurveTo(cx + 12, cy - 24, cx + 40, cy + 34, cx + 86, cy + 8);
  g.stroke();
  g.strokeStyle = "rgba(246,207,72,0.8)";
  g.lineWidth = 0.9;
  g.stroke();
  // running legs, torso, arms
  limb(g, [[cx - 4, cy + 14, 8], [cx - 24, cy + 22, 6], [cx - 36, cy + 34, 4], [cx - 45, cy + 32, 3]], skin[0], skin[1]);
  limb(g, [[cx + 6, cy + 14, 8], [cx + 24, cy + 16, 6], [cx + 28, cy + 32, 4], [cx + 38, cy + 35, 3]], skin[0], skin[1]);
  daub(g, cx, cy + 2, 14, 13, 0, skin[0], skin[1]);
  daub(g, cx, cy + 10, 12, 9, 0, skin[0], skin[1]);
  limb(g, [[cx - 11, cy - 5, 5.5], [cx - 28, cy - 10, 4.4], [cx - 42, cy - 2, 3.4]], skin[0], skin[1]);
  limb(g, [[cx + 11, cy - 5, 5.5], [cx + 28, cy - 12, 4.4], [cx + 43, cy - 3, 3.4]], skin[0], skin[1]);
  // tiger-skin kilt
  g.fillStyle = "#e0912a";
  g.beginPath();
  g.moveTo(cx - 15, cy + 8);
  g.quadraticCurveTo(cx, cy + 14, cx + 15, cy + 8);
  g.lineTo(cx + 20, cy + 20);
  g.quadraticCurveTo(cx, cy + 27, cx - 20, cy + 20);
  g.fill();
  g.strokeStyle = "#2a1408";
  g.lineWidth = 1.3;
  for (let k = -3; k <= 3; k++) {
    g.beginPath();
    g.moveTo(cx + k * 5, cy + 12);
    g.quadraticCurveTo(cx + k * 5 + 2, cy + 16, cx + k * 5.6, cy + 21);
    g.stroke();
  }
  // wild hair, horned head
  const rnd = seeded(21);
  for (let k = 0; k < 34; k++) {
    const a = -Math.PI * (0.02 + 0.96 * (k / 33));
    g.strokeStyle = k % 3 ? "#8a3a18" : "#d9762a";
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * 6, cy - 15 + Math.sin(a) * 6);
    g.quadraticCurveTo(cx + Math.cos(a) * 14, cy - 16 + Math.sin(a) * 13, cx + Math.cos(a) * (15 + rnd() * 6) + 5, cy - 15 + Math.sin(a) * (13 + rnd() * 6));
    g.stroke();
  }
  daub(g, cx, cy - 14, 9.5, 9, 0, skin[0], skin[1]);
  for (const k of [-1, 1]) {
    g.fillStyle = "#f4e6b8";
    g.beginPath();
    g.moveTo(cx + k * 4, cy - 21);
    g.quadraticCurveTo(cx + k * 9, cy - 25, cx + k * 8, cy - 32);
    g.quadraticCurveTo(cx + k * 5, cy - 27, cx + k * 1.5, cy - 22);
    g.fill();
    g.fillStyle = "#fffbe8";
    g.beginPath();
    g.ellipse(cx + k * 3.6, cy - 15.5, 2.5, 1.9, k * 0.3, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#1a0a06";
    g.beginPath();
    g.arc(cx + k * 3.3, cy - 15.3, 1, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#2a1008";
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(cx + k * 1.2, cy - 17);
    g.quadraticCurveTo(cx + k * 4, cy - 20.5, cx + k * 7.6, cy - 18.4);
    g.stroke();
  }
  g.fillStyle = "#7a1410";
  g.beginPath();
  g.ellipse(cx, cy - 8.8, 5, 2.8, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#fffbe8";
  for (const k of [-3.2, -1.1, 1.1, 3.2]) g.fillRect(cx + k - 0.8, cy - 11, 1.6, Math.abs(k) > 2 ? 3.6 : 1.8);
  frame(g, 256, 84);
}

/** A red-crowned crane in flight; `s` = scale, `f` = ±1 heading. */
function crane(g: G, x: number, y: number, s: number, f = 1, tilt = 0): void {
  g.save();
  g.translate(x, y);
  g.scale(s * f, s);
  g.rotate(tilt);
  const feather = (a: number, l: number, w: number, tip: string) => {
    g.save();
    g.rotate(a);
    const gr = g.createLinearGradient(0, 0, l, 0);
    gr.addColorStop(0, "#ffffff");
    gr.addColorStop(0.72, "#eef1f6");
    gr.addColorStop(0.78, tip);
    gr.addColorStop(1, tip);
    g.fillStyle = gr;
    g.strokeStyle = "rgba(90,100,120,0.55)";
    g.lineWidth = 0.35;
    g.beginPath();
    g.moveTo(0, -w * 0.3);
    g.quadraticCurveTo(l * 0.7, -w, l, 0);
    g.quadraticCurveTo(l * 0.7, w * 0.7, 0, w * 0.4);
    g.fill();
    g.stroke();
    g.restore();
  };
  for (let k = 0; k < 9; k++) feather(-2.5 + k * 0.13, 26 - k * 1.2, 2.6, "#1a1c24");
  for (let k = 0; k < 5; k++) feather(2.72 + k * 0.1, 12, 1.8, "#1a1c24");
  g.strokeStyle = "#3a3a40";
  g.lineWidth = 0.7;
  g.beginPath();
  g.moveTo(-6, 1);
  g.lineTo(-24, 3.4);
  g.moveTo(-6, 1.6);
  g.lineTo(-23, 5);
  g.stroke();
  daub(g, 0, 0, 8.5, 3.6, -0.06, "#ffffff", "#c9d2de");
  g.strokeStyle = "#1a1c24";
  g.lineWidth = 1.9;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(7, -0.6);
  g.quadraticCurveTo(13, -1.4, 18, -4);
  g.stroke();
  daub(g, 19, -4.4, 1.9, 1.5, -0.3, "#ffffff", "#d9dde4");
  g.fillStyle = "#d21f22";
  g.beginPath();
  g.ellipse(19, -5.5, 1.3, 0.7, -0.3, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#c9a24a";
  g.beginPath();
  g.moveTo(20.4, -5);
  g.lineTo(25.5, -5.8);
  g.lineTo(20.4, -3.9);
  g.fill();
  for (let k = 0; k < 9; k++) feather(-1.9 + k * 0.12, 29 - k * 1.5, 2.8, "#1a1c24");
  g.restore();
  g.lineCap = "butt";
}

function drawSideCrane(g: G): void {
  goldLeaf(g, 256, 84, 12);
  const sun = g.createRadialGradient(196, 30, 4, 196, 30, 26);
  sun.addColorStop(0, "#e8412c");
  sun.addColorStop(1, "#b01a1c");
  g.fillStyle = sun;
  g.beginPath();
  g.arc(196, 30, 25, 0, Math.PI * 2);
  g.fill();
  // blue river with gold ripples along the foot
  g.fillStyle = "#1d3f86";
  g.beginPath();
  g.moveTo(0, 66);
  for (let x = 0; x <= 256; x += 4) g.lineTo(x, 66 + Math.sin(x / 19) * 4);
  g.lineTo(256, 84);
  g.lineTo(0, 84);
  g.fill();
  g.strokeStyle = "#d9b552";
  g.lineWidth = 0.6;
  for (let k = 0; k < 5; k++) {
    g.beginPath();
    for (let x = 0; x <= 256; x += 3) g.lineTo(x, 70 + k * 3 + Math.sin(x / 19 + k * 0.35) * 3.4);
    g.stroke();
  }
  scrollCloud(g, 30, 62, 0.8, "#e0d2a0", "#8a6a20");
  scrollCloud(g, 214, 64, 0.7, "#e0d2a0", "#8a6a20");
  crane(g, 176, 46, 1.25, 1, -0.12);
  crane(g, 112, 34, 1.05, 1, -0.22);
  crane(g, 60, 50, 0.95, 1, -0.05);
  crane(g, 74, 20, 0.6, 1, -0.2);
  crane(g, 28, 24, 0.5, 1, -0.1);
  crane(g, 140, 15, 0.45, 1, -0.2);
  frame(g, 256, 84);
}

/** A peony: layers of ruffled petals. */
function peony(g: G, x: number, y: number, r: number, light: string, dark: string, seed = 1): void {
  const rnd = seeded(seed);
  for (let ring = 0; ring < 5; ring++) {
    const q = r * (1 - ring * 0.18);
    const n = 9 - ring;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + ring * 0.5 + rnd() * 0.2;
      const px = x + Math.cos(a) * q * 0.55;
      const py = y + Math.sin(a) * q * 0.5;
      daub(g, px, py, q * 0.5, q * 0.42, a, light, dark);
      g.strokeStyle = "rgba(255,240,235,0.5)";
      g.lineWidth = r * 0.02;
      g.beginPath();
      g.ellipse(px, py, q * 0.48, q * 0.4, a, -1.1, 1.1);
      g.stroke();
    }
  }
  for (let k = 0; k < 14; k++) {
    g.fillStyle = "#ffd75a";
    g.beginPath();
    g.arc(x + (rnd() - 0.5) * r * 0.36, y + (rnd() - 0.5) * r * 0.3, r * 0.035, 0, Math.PI * 2);
    g.fill();
  }
}

function leafSpray(g: G, x: number, y: number, r: number, seed: number): void {
  const rnd = seeded(seed);
  for (let k = 0; k < 9; k++) {
    const a = (k / 9) * Math.PI * 2 + rnd() * 0.4;
    g.save();
    g.translate(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.86);
    g.rotate(a);
    const gr = g.createLinearGradient(0, 0, r * 0.7, 0);
    gr.addColorStop(0, "#0f3a24");
    gr.addColorStop(1, "#4a9a5a");
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(-r * 0.2, 0);
    g.quadraticCurveTo(r * 0.2, -r * 0.24, r * 0.6, 0);
    g.quadraticCurveTo(r * 0.2, r * 0.24, -r * 0.2, 0);
    g.fill();
    g.strokeStyle = "rgba(200,230,170,0.6)";
    g.lineWidth = 0.4;
    g.beginPath();
    g.moveTo(-r * 0.2, 0);
    g.lineTo(r * 0.55, 0);
    g.stroke();
    g.restore();
  }
}

function blackLacquer(g: G, w: number, h: number): void {
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#1c1418");
  bg.addColorStop(1, "#070608");
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  const rnd = seeded(77);
  for (let k = 0; k < w * 3; k++) {
    g.fillStyle = `rgba(230,190,90,${rnd() * 0.5})`;
    g.fillRect(rnd() * w, rnd() * h, 0.6, 0.6);
  }
}

function drawSidePeony(g: G): void {
  blackLacquer(g, 256, 84);
  for (const [x, y, r, l, d, k] of [
    [48, 46, 30, "#ff8a8a", "#9a1026", 1],
    [128, 34, 24, "#fff4f4", "#d58aa0", 2],
    [204, 50, 32, "#ff7a86", "#8a0c22", 3],
    [92, 68, 15, "#ffd0dc", "#c04a72", 4],
    [160, 70, 14, "#ff9a9a", "#a01830", 5],
    [240, 18, 13, "#fff4f4", "#d58aa0", 6],
    [12, 14, 13, "#ffd0dc", "#c04a72", 7],
  ] as [number, number, number, string, string, number][]) {
    leafSpray(g, x, y, r * 0.98, k * 5);
    peony(g, x, y, r, l, d, k * 3);
  }
  goldCloud(g, 90, 14, 0.7);
  goldCloud(g, 176, 12, 0.6);
  frame(g, 256, 84);
}

/** Rows of claw-tipped waves with a small Fuji far away. */
function drawSideHokusai(g: G): void {
  const sky = g.createLinearGradient(0, 0, 0, 60);
  sky.addColorStop(0, "#c9b489");
  sky.addColorStop(1, "#efe3c2");
  g.fillStyle = sky;
  g.fillRect(0, 0, 256, 84);
  // Fuji
  g.fillStyle = "#2f4f7c";
  g.beginPath();
  g.moveTo(130, 56);
  g.quadraticCurveTo(152, 44, 162, 31);
  g.lineTo(169, 31);
  g.quadraticCurveTo(178, 44, 202, 56);
  g.fill();
  g.fillStyle = "#f6f4ea";
  g.beginPath();
  g.moveTo(155.5, 40);
  g.lineTo(162, 31);
  g.lineTo(169, 31);
  g.lineTo(175.5, 40);
  g.lineTo(171, 38);
  g.lineTo(167, 42);
  g.lineTo(163, 38);
  g.fill();
  const rnd = seeded(5);
  const wave = (x: number, y: number, s: number, f: number) => {
    g.save();
    g.translate(x, y);
    g.scale(s * f, s);
    const body = g.createLinearGradient(0, -40, 0, 20);
    body.addColorStop(0, "#3f7fae");
    body.addColorStop(1, "#0f2f62");
    g.fillStyle = body;
    g.beginPath();
    g.moveTo(-60, 24);
    g.bezierCurveTo(-40, 14, -26, -30, 8, -40);
    g.bezierCurveTo(28, -44, 40, -30, 36, -16);
    g.bezierCurveTo(28, -28, 14, -26, 8, -12);
    g.bezierCurveTo(2, 6, 24, 16, 60, 24);
    g.fill();
    // stripes following the swell
    for (let k = 0; k < 6; k++) {
      g.strokeStyle = k % 2 ? "#e9efe6" : "#163f78";
      g.lineWidth = k % 2 ? 1.1 : 1.8;
      g.beginPath();
      g.moveTo(-52 + k * 7, 24);
      g.bezierCurveTo(-34 + k * 6, 10, -20 + k * 4.4, -24 + k * 3, 8 + k * 0.6, -35 + k * 4);
      g.stroke();
    }
    // foam claws along the crest
    g.fillStyle = "#f7f5ea";
    for (let k = 0; k <= 26; k++) {
      const t = k / 26;
      const px = 8 * (1 - t) ** 3 + 3 * 30 * t * (1 - t) ** 2 + 3 * 44 * t * t * (1 - t) + 36 * t ** 3 - 10 * (1 - t);
      const py = -39 * (1 - t) ** 3 - 3 * 46 * t * (1 - t) ** 2 - 3 * 32 * t * t * (1 - t) - 14 * t ** 3;
      const r = 1.8 + rnd() * 1.8;
      g.beginPath();
      g.arc(px, py, r, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.moveTo(px - 1.2, py);
      g.quadraticCurveTo(px + 3 + t * 2, py + 2, px + 2 + rnd() * 3, py + 6 + rnd() * 4);
      g.quadraticCurveTo(px - 0.5, py + 4, px - 1.2, py);
      g.fill();
    }
    for (let k = 0; k < 26; k++) {
      g.beginPath();
      g.arc(20 + rnd() * 40, -44 + rnd() * 34, 0.4 + rnd() * 0.8, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  };
  wave(222, 66, 0.72, -1);
  wave(98, 66, 0.6, 1);
  g.fillStyle = "#123468";
  g.fillRect(0, 74, 256, 10);
  wave(52, 72, 1.25, 1);
  wave(190, 82, 0.8, -1);
  wave(128, 90, 0.85, 1);
  // a slender boat riding the trough
  g.fillStyle = "#d9b56a";
  g.beginPath();
  g.moveTo(132, 68);
  g.quadraticCurveTo(158, 76, 186, 62);
  g.quadraticCurveTo(160, 82, 132, 68);
  g.fill();
  g.fillStyle = "#23345a";
  for (let k = 0; k < 6; k++) {
    g.beginPath();
    g.arc(146 + k * 5, 70 - k * 0.6, 1.8, 0, Math.PI * 2);
    g.fill();
  }
  frame(g, 256, 84);
}

function mapleLeaf(g: G, x: number, y: number, r: number, a: number, c: string): void {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.fillStyle = c;
  g.beginPath();
  for (let k = 0; k < 7; k++) {
    const t = -Math.PI / 2 + (k - 3) * 0.72;
    const l = r * (1 - Math.abs(k - 3) * 0.13);
    g.lineTo(Math.cos(t - 0.36) * r * 0.32, Math.sin(t - 0.36) * r * 0.32);
    g.lineTo(Math.cos(t - 0.1) * l * 0.7, Math.sin(t - 0.1) * l * 0.7);
    g.lineTo(Math.cos(t) * l, Math.sin(t) * l);
    g.lineTo(Math.cos(t + 0.1) * l * 0.7, Math.sin(t + 0.1) * l * 0.7);
  }
  g.closePath();
  g.fill();
  g.strokeStyle = "rgba(60,8,4,0.55)";
  g.lineWidth = r * 0.05;
  g.beginPath();
  for (let k = 0; k < 7; k++) {
    const t = -Math.PI / 2 + (k - 3) * 0.72;
    g.moveTo(0, 0);
    g.lineTo(Math.cos(t) * r * 0.75, Math.sin(t) * r * 0.75);
  }
  g.moveTo(0, 0);
  g.lineTo(0, r * 0.7);
  g.stroke();
  g.restore();
}

function river(g: G, w: number, h: number): void {
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#123a7a");
  bg.addColorStop(1, "#0a2050");
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(226,190,96,0.75)";
  g.lineWidth = 0.7;
  for (let k = -4; k < h / 5 + 6; k++) {
    g.beginPath();
    for (let x = 0; x <= w; x += 3) g.lineTo(x, k * 5 + Math.sin(x / 24 + k * 0.42) * 6 + Math.sin(x / 9 + k) * 0.9);
    g.stroke();
  }
}

function scatterLeaves(g: G, w: number, h: number, n: number, r: number, seed: number): void {
  const rnd = seeded(seed);
  const cols = ["#c8241c", "#e2502a", "#f08a2a", "#f2b83a", "#a0141c"];
  for (let k = 0; k < n; k++) mapleLeaf(g, rnd() * w, rnd() * h, r * (0.6 + rnd() * 0.8), rnd() * 6.3, cols[Math.floor(rnd() * cols.length)]);
}

function drawSideMaple(g: G): void {
  river(g, 256, 84);
  // a branch reaching in from the top
  g.strokeStyle = "#2a1a14";
  for (const [x0, y0, x1, y1, x2, y2, w] of [
    [-4, 8, 50, 22, 118, 10, 4],
    [40, 18, 66, 34, 92, 36, 2],
    [260, 2, 214, 18, 176, 14, 3.4],
    [220, 14, 204, 30, 186, 36, 1.8],
  ]) {
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(x1, y1, x2, y2);
    g.stroke();
  }
  scatterLeaves(g, 256, 40, 46, 8.5, 9);
  scatterLeaves(g, 256, 84, 40, 6.5, 31);
  frame(g, 256, 84);
}

/** The truck's name in huge brush letters over a sunburst. */
function drawSideName(g: G, _side = "r", text = "東海道 丸", w = 256): void {
  g.fillStyle = "#8a0f18";
  g.fillRect(0, 0, w, 84);
  rays(g, w / 2, 46, w * 0.7, 40, "#a8161f", "#76101a");
  const chars = [...text.replace(/\s/g, "")];
  const size = Math.min(62, (w - 16) / chars.length);
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `900 ${size}px ${JP}`;
  g.lineJoin = "round";
  const step = Math.min(size * 1.08, (w - 12) / chars.length);
  chars.forEach((c, i) => {
    const x = w / 2 + (i - (chars.length - 1) / 2) * step;
    g.lineWidth = size * 0.16;
    g.strokeStyle = "#1a0406";
    g.strokeText(c, x + 1, 45);
    g.lineWidth = size * 0.08;
    g.strokeStyle = "#f4d77a";
    g.strokeText(c, x, 44);
    const gr = g.createLinearGradient(0, 16, 0, 72);
    gr.addColorStop(0, "#fffbe8");
    gr.addColorStop(0.5, "#f0bc3a");
    gr.addColorStop(0.52, "#a86a10");
    gr.addColorStop(1, "#ffe28a");
    g.fillStyle = gr;
    g.fillText(c, x, 44);
  });
  frame(g, w, 84);
}

/** A back street of signs after rain. */
function drawSideNight(g: G): void {
  g.fillStyle = "#07070f";
  g.fillRect(0, 0, 256, 84);
  const rnd = seeded(15);
  const cols = ["#ff3a8a", "#3ad8ff", "#ffb020", "#7aff8a", "#c06aff", "#ff4a3a"];
  const words = ["酒場", "寿司", "ラーメン", "カラオケ", "喫茶", "居酒屋", "麻雀", "食堂", "銀座", "夢", "スナック", "焼鳥"];
  for (let x = 0, k = 0; x < 256; k++) {
    const w = 14 + rnd() * 16;
    const top = 4 + rnd() * 22;
    g.fillStyle = k % 2 ? "#141426" : "#1c1a30";
    g.fillRect(x, top, w, 64 - top);
    for (let y = top + 4; y < 52; y += 6) for (let q = x + 2; q < x + w - 3; q += 5) if (rnd() < 0.4) {
      g.fillStyle = "rgba(255,214,140,0.7)";
      g.fillRect(q, y, 2.6, 3);
    }
    const c = cols[Math.floor(rnd() * cols.length)];
    const word = [...words[k % words.length]];
    const h = word.length * 8 + 4;
    const sx = x + w * 0.5 - 5;
    const sy = 16 + rnd() * 14;
    g.shadowColor = c;
    g.shadowBlur = 14;
    g.fillStyle = k % 3 ? "#0c0c16" : c;
    g.fillRect(sx, sy, 10, h);
    g.strokeStyle = c;
    g.lineWidth = 1;
    g.strokeRect(sx, sy, 10, h);
    g.fillStyle = k % 3 ? c : "#fff8f0";
    g.font = `bold 7px ${JP}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    word.forEach((ch, i) => g.fillText(ch, sx + 5, sy + 6.5 + i * 8));
    g.shadowBlur = 0;
    x += w;
  }
  // wet street mirrors the signs
  g.save();
  g.globalAlpha = 0.4;
  g.translate(0, 128);
  g.scale(1, -1);
  g.filter = "blur(6px)";
  g.drawImage(g.canvas, 0, (g.canvas.height * 44) / 84, g.canvas.width, (g.canvas.height * 20) / 84, 0, 44, 256, 20);
  g.restore();
  g.filter = "none";
  frame(g, 256, 84);
}

function drawRearCrane(g: G): void {
  goldLeaf(g, 100, 116, 6);
  g.fillStyle = "#c01c20";
  g.beginPath();
  g.arc(52, 44, 34, 0, Math.PI * 2);
  g.fill();
  crane(g, 46, 62, 1.7, 1, -0.25);
  scrollCloud(g, 16, 102, 1, "#e0d2a0", "#8a6a20");
  scrollCloud(g, 62, 106, 0.9, "#e0d2a0", "#8a6a20");
  frame(g, 100, 116);
  seam(g);
}

function drawRearPeony(g: G): void {
  blackLacquer(g, 100, 116);
  for (const [x, y, r, l, d, k] of [
    [48, 50, 36, "#ff8488", "#94102a", 1],
    [74, 94, 20, "#fff4f4", "#d58aa0", 2],
    [20, 96, 17, "#ffd0dc", "#c04a72", 3],
    [84, 18, 14, "#ffd0dc", "#c04a72", 4],
  ] as [number, number, number, string, string, number][]) {
    leafSpray(g, x, y, r * 0.98, k * 7);
    peony(g, x, y, r, l, d, k * 3);
  }
  frame(g, 100, 116);
  seam(g);
}

function drawRearMaple(g: G): void {
  river(g, 100, 116);
  scatterLeaves(g, 100, 116, 44, 10, 5);
  frame(g, 100, 116);
  seam(g);
}

/** The hannya-like mask of a demon. */
function drawRearOni(g: G): void {
  g.fillStyle = "#120708";
  g.fillRect(0, 0, 100, 116);
  const glow = g.createRadialGradient(50, 62, 6, 50, 62, 66);
  glow.addColorStop(0, "#8a1a14");
  glow.addColorStop(1, "rgba(20,4,6,0)");
  g.fillStyle = glow;
  g.fillRect(0, 0, 100, 116);
  for (const k of [-1, 1]) {
    // horns
    const h = g.createLinearGradient(0, 40, 0, 6);
    h.addColorStop(0, "#c9a24a");
    h.addColorStop(1, "#fff6d0");
    g.fillStyle = h;
    g.beginPath();
    g.moveTo(50 + k * 12, 38);
    g.quadraticCurveTo(50 + k * 34, 28, 50 + k * 30, 6);
    g.quadraticCurveTo(50 + k * 44, 26, 50 + k * 27, 45);
    g.fill();
    // ears
    daub(g, 50 + k * 35, 62, 5, 9, k * 0.3, "#e0523a", "#5a0c0c");
  }
  daub(g, 50, 58, 34, 32, 0, "#f0604a", "#7a0f12");
  daub(g, 50, 80, 24, 24, 0, "#e65742", "#7a0f12");
  for (const k of [-1, 1]) {
    daub(g, 50 + k * 19, 70, 10, 8, k * 0.4, "#ff8a6a", "#b02a20");
    // heavy brows
    daub(g, 50 + k * 15, 47, 14, 6, k * -0.42, "#ff7a5a", "#8a1212");
    g.fillStyle = "#1a0505";
    g.beginPath();
    g.ellipse(50 + k * 15, 56, 10, 6, k * -0.25, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#f6d25a";
    g.beginPath();
    g.ellipse(50 + k * 15, 56, 7.4, 4.2, k * -0.25, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#120303";
    g.beginPath();
    g.arc(50 + k * 14, 56, 2.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#1a0505";
    g.beginPath();
    g.ellipse(50 + k * 5, 73, 3, 2.2, 0, 0, Math.PI * 2);
    g.fill();
  }
  daub(g, 50, 68, 8, 9, 0, "#ff8a6a", "#a82018");
  g.fillStyle = "#1a0304";
  g.beginPath();
  g.moveTo(26, 82);
  g.quadraticCurveTo(50, 74, 74, 82);
  g.quadraticCurveTo(68, 101, 50, 101);
  g.quadraticCurveTo(32, 101, 26, 82);
  g.fill();
  g.fillStyle = "#fff6dc";
  for (let k = -4; k <= 4; k++) {
    g.fillRect(50 + k * 4.4 - 1.9, 80.4 - Math.abs(k) * -0.35, 3.8, 5);
    g.fillRect(50 + k * 3.6 - 1.6, 95.5 - Math.abs(k) * 1.1, 3.2, 4);
  }
  for (const k of [-1, 1]) {
    g.beginPath();
    g.moveTo(50 + k * 20 - 3, 81);
    g.lineTo(50 + k * 20 + 3, 82);
    g.lineTo(50 + k * 18, 95);
    g.fill();
    g.beginPath();
    g.moveTo(50 + k * 14 - 3, 98);
    g.lineTo(50 + k * 14 + 3, 97);
    g.lineTo(50 + k * 16, 85);
    g.fill();
  }
  frame(g, 100, 116);
  seam(g);
}

type SideArt = (g: G, side?: string, text?: string, w?: number) => void;

export const SIDES: Record<string, SideArt> = {
  fujin: drawSideFujin,
  crane: drawSideCrane,
  peony: drawSidePeony,
  hokusai: drawSideHokusai,
  maple: drawSideMaple,
  name: drawSideName,
  night: drawSideNight,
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

export const REARS: Record<string, (g: G) => void> = {
  crane: drawRearCrane,
  peony: drawRearPeony,
  maple: drawRearMaple,
  oni: drawRearOni,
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

export const REAR_TEXT: Record<string, string> = {
  okaeri: "おかえり",
  arigato: "ありがとう",
  oseki: "お先に",
  anzen: "安全運転",
  kokyo: "故郷",
  tenjo: "天上天下",
  rakuen: "楽園",
};

export const ANDON_TEXT: Record<string, string> = {
  ryujin: "龍神",
  hanabi: "花火師",
  tabibito: "旅人",
  umi: "海峡",
  setsugekka: "雪月花",
  kaido: "街道一",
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

export const FLAP_TEXT: Record<string, string> = { yume: "夢", otoko: "男", ryu: "龍", samurai: "侍", matsuri: "祭", hana: "華", oni: "鬼", tora: "虎", sakura: "桜", honoo: "炎", tamashii: "魂", iki: "粋", kaze: "風", tsuki: "月", umi: "海", ai: "愛", kizuna: "絆", mai: "舞" };


export function setFrame(hex: string): void {
  frameCol = hex;
}
