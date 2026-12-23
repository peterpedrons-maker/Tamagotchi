import * as THREE from "three";
import type { Colour } from "./garage";
import { canvasTexture } from "./materials";
import { sakuraFlower, stripes } from "./murals";
import type { TruckSpec } from "./trucks";

/**
 * The cab shell: one smooth skin that runs from the right door round the
 * rounded front corners to the left door. A single canvas wraps it (paint,
 * stripes, door lines) and the windows are cut out of that canvas, so the
 * glass and the interior behind them are real.
 */

type G = CanvasRenderingContext2D;
type Cab = TruckSpec["cab"];

/** Canvas units per metre (the stripe art is drawn on a 120-unit high cab). */
const U = 48;

interface Ring {
  x: number;
  z: number;
  /** distance along the outline, metres */
  d: number;
  /** 0 at the back of the cab, 1 at the front */
  f: number;
}

/** Outline seen from above: back of the right door → front → back of the left door. */
function outline(c: Cab): Ring[] {
  const hw = c.w / 2;
  const r = c.r;
  const pts: [number, number][] = [];
  const side = 10;
  for (let i = 0; i < side; i++) pts.push([hw, c.z + c.l - ((c.l - r) * i) / side]);
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    pts.push([hw - r + Math.cos(a) * r, c.z + r - Math.sin(a) * r]);
  }
  const front = 14;
  for (let i = 1; i < front; i++) pts.push([hw - r - ((c.w - 2 * r) * i) / front, c.z]);
  for (let i = 8; i >= 0; i--) {
    const a = (i / 8) * (Math.PI / 2);
    pts.push([-(hw - r + Math.cos(a) * r), c.z + r - Math.sin(a) * r]);
  }
  for (let i = side - 1; i >= 0; i--) pts.push([-hw, c.z + c.l - ((c.l - r) * i) / side]);
  let d = 0;
  return pts.map(([x, z], i) => {
    // the face bows: its middle is furthest forward
    const f = 1 - (z - c.z) / c.l;
    const zz = z + c.bow * (x / hw) ** 2 * f;
    if (i) d += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
    return { x, z: zz, d, f };
  });
}

/** Skin of a cab (or of a high roof on top of it), `off` metres inside the real surface. */
export function shell(c: Cab, off = 0, cap = true): THREE.BufferGeometry {
  const ring = outline(c);
  const total = ring[ring.length - 1].d;
  const rows = 26;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const round = Math.min(0.14, c.h * 0.3);
  const put = (p: Ring, t: number) => {
    const y = t * c.h;
    const lean = c.rake * Math.max(0, (t - 0.42) / 0.58) ** 1.25;
    const over = Math.max(0, (y - (c.h - round)) / round);
    const inset = round * (1 - Math.sqrt(Math.max(0, 1 - over * over))) + off;
    const tumble = 1 - 0.035 * Math.max(0, (t - 0.45) / 0.55);
    const hw = c.w / 2;
    const x = p.x * tumble * ((hw - inset) / hw);
    const back = c.z + c.l;
    const z = back - (back - p.z - lean * p.f) * ((c.l - inset) / c.l);
    pos.push(x, c.y + y - (over ? 0 : 0), z);
  };
  for (let j = 0; j <= rows; j++) {
    // finer rows where the roof edge curls over
    const t = j < 18 ? (j / 18) * (1 - round / c.h) : 1 - round / c.h + (round / c.h) * Math.sin(((j - 18) / (rows - 18)) * (Math.PI / 2));
    for (const p of ring) {
      put(p, t);
      uv.push(p.d / total, t);
    }
  }
  const n = ring.length;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < n - 1; i++) {
      const a = j * n + i;
      idx.push(a, a + 1, a + n, a + 1, a + n + 1, a + n);
    }
  }
  if (cap) {
    // roof and back wall, painted plain (the uv points at a spot of bare paint)
    const top = rows * n;
    const mid = pos.length / 3;
    pos.push(0, c.y + c.h + 0.025, c.z + c.l * 0.55);
    uv.push(0.5, 0.995);
    for (let i = 0; i < n - 1; i++) idx.push(top + i, top + i + 1, mid);
    idx.push(top + n - 1, top, mid);
    const b0 = pos.length / 3;
    for (let j = 0; j <= rows; j++) {
      for (const k of [0, n - 1]) {
        const o = (j * n + k) * 3;
        pos.push(pos[o], pos[o + 1], pos[o + 2]);
        uv.push(0.5, 0.995);
      }
    }
    for (let j = 0; j < rows; j++) {
      const a = b0 + j * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function roundRect(g: G, x: number, y: number, w: number, h: number, r: number): void {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

/** Extra stripe designs drawn over the whole wrap (w units wide, `cx` = nose). */
function bigArt(g: G, w: number, cx: number, P: Colour, design: string): boolean {
  const s1 = P.s1 ?? "#1f4fa8";
  const s2 = P.s2 ?? "#c8282b";
  const both = (draw: () => void) => {
    for (const k of [1, -1]) {
      g.save();
      g.translate(cx, 0);
      g.scale(k, 1);
      draw();
      g.restore();
    }
  };
  switch (design) {
    case "twotone":
      g.fillStyle = s1;
      g.fillRect(0, 70, w, 50);
      g.fillStyle = s2;
      g.fillRect(0, 67.5, w, 2.5);
      return true;
    case "arrow":
      both(() => {
        g.fillStyle = s1;
        g.beginPath();
        g.moveTo(0, 74);
        g.lineTo(60, 58);
        g.lineTo(w, 58);
        g.lineTo(w, 72);
        g.lineTo(66, 72);
        g.lineTo(0, 96);
        g.fill();
        g.fillStyle = s2;
        g.beginPath();
        g.moveTo(20, 92);
        g.lineTo(68, 75);
        g.lineTo(w, 75);
        g.lineTo(w, 78);
        g.lineTo(70, 78);
        g.fill();
      });
      return true;
    case "wings":
      both(() => {
        for (let k = 0; k < 7; k++) {
          g.fillStyle = k % 2 ? s2 : s1;
          g.beginPath();
          g.moveTo(34, 98 - k * 4);
          g.quadraticCurveTo(80, 92 - k * 7, 176 - k * 13, 62 + k * 5);
          g.quadraticCurveTo(110, 84 - k * 3, 40, 102 - k * 4);
          g.fill();
        }
      });
      return true;
    case "ukigumo": {
      let s = 5;
      const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      for (let x = -10; x < w + 20; x += 21) {
        const y = 66 + rnd() * 26;
        for (const [col, d] of [
          [s2, 1.6],
          [s1, 0],
        ] as const) {
          g.fillStyle = col;
          for (const [dx, dy, r] of [
            [0, 0, 7],
            [9, -3, 8],
            [18, 1, 6],
            [-8, 3, 5],
            [26, 4, 4],
          ]) {
            g.beginPath();
            g.arc(x + dx, y + dy, r + d, 0, Math.PI * 2);
            g.fill();
          }
        }
        g.strokeStyle = P.hex;
        g.lineWidth = 0.9;
        for (const [dx, dy, r] of [
          [9, -2, 4.5],
          [0, 1, 3.6],
          [18, 2, 3.2],
        ]) {
          g.beginPath();
          g.arc(x + dx, y + dy, r, Math.PI * 0.8, Math.PI * 2.3);
          g.stroke();
        }
      }
      return true;
    }
    case "splash": {
      let s = 11;
      const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      for (const col of [s1, s2]) {
        g.fillStyle = col;
        for (let k = 0; k < 90; k++) {
          const x = rnd() * w;
          const len = 8 + rnd() * 46;
          g.save();
          g.translate(x, 62 + rnd() * 40);
          g.rotate(-0.16 + rnd() * 0.1);
          g.globalAlpha = 0.55 + rnd() * 0.45;
          g.beginPath();
          g.ellipse(0, 0, len / 2, 0.5 + rnd() * 1.7, 0, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
      }
      return true;
    }
  }
  return false;
}

/** The wrap: paint with the windows cut out. */
export function cabWrap(c: Cab, P: Colour, design: string): THREE.CanvasTexture {
  const ring = outline(c);
  const total = ring[ring.length - 1].d * U;
  const cx = total / 2;
  const H = 120;
  const arc = (c.r * Math.PI) / 2;
  const side = (c.l - c.r + arc / 2) * U; // door length to the middle of the corner
  const front = total - side * 2;
  const small = c.style === "small";
  const retro = c.style === "retro";
  const modern = c.style === "modern";
  return canvasTexture(total, H, (g) => {
    g.fillStyle = P.hex;
    g.fillRect(0, 0, total, H);
    if (!bigArt(g, total, cx, P, design)) {
      // right door, face, left door: the art mirrors about the nose
      for (const [x, w, flip] of [
        [0, side, true],
        [side, front, false],
        [side + front, side, false],
      ] as const) {
        g.save();
        g.beginPath();
        g.rect(x - 0.3, 0, w + 0.6, H);
        g.clip();
        g.translate(flip ? x + w : x, 0);
        g.scale(flip ? -1 : 1, 1);
        stripes(g, w, P, design);
        g.restore();
      }
    }
    // lower valance in dark plastic
    g.fillStyle = "#1b1c1f";
    g.fillRect(0, modern ? 108 : 112, total, 14);
    if (modern) {
      // the black mask that joins the windscreen and the grille
      g.fillStyle = "#101114";
      roundRect(g, cx - front * 0.47, 58, front * 0.94, 5, 2);
      g.fill();
    }

    /** draws the seal and cuts the opening */
    const glass = (path: () => void) => {
      g.lineJoin = "round";
      path();
      g.strokeStyle = "#0c0d0f";
      g.lineWidth = 3.4;
      g.stroke();
      g.save();
      g.globalCompositeOperation = "destination-out";
      path();
      g.fill();
      g.restore();
    };
    // windscreen
    const wTop = modern ? 7 : retro ? 13 : 9;
    const wBot = modern ? 57 : retro ? 48 : small ? 56 : 53;
    const half = front / 2 - (retro ? 7 : modern ? 2.5 : 4.5);
    if (retro) {
      for (const k of [-1, 1]) {
        glass(() => {
          g.beginPath();
          const a = cx + k * 1.6;
          const b = cx + k * half;
          g.moveTo(a, wTop);
          g.lineTo(b - k * 9, wTop);
          g.quadraticCurveTo(b, wTop, b, wTop + 9);
          g.lineTo(b, wBot - 5);
          g.quadraticCurveTo(b, wBot, b - k * 5, wBot);
          g.lineTo(a, wBot);
          g.closePath();
        });
      }
    } else {
      glass(() => {
        g.beginPath();
        const a = half - 2.5;
        g.moveTo(cx - a + 5, wTop);
        g.lineTo(cx + a - 5, wTop);
        g.quadraticCurveTo(cx + a, wTop, cx + a, wTop + 5);
        g.lineTo(cx + half, wBot - 5);
        g.quadraticCurveTo(cx + half, wBot, cx + half - 5, wBot);
        g.lineTo(cx - half + 5, wBot);
        g.quadraticCurveTo(cx - half, wBot, cx - half, wBot - 5);
        g.lineTo(cx - a, wTop + 5);
        g.quadraticCurveTo(cx - a, wTop, cx - a + 5, wTop);
        g.closePath();
      });
    }
    // sun strip printed on the glass
    if (!modern) {
      g.fillStyle = "#0f4a3a";
      g.fillRect(cx - half + 8, wTop + 0.5, half * 2 - 16, 6.5);
      if (retro) g.clearRect(cx - 1, wTop, 0, 0);
      g.fillStyle = "#f6cf48";
      g.font = "bold 5.4px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("安 全 運 転", cx, wTop + 4);
    }

    // doors: `k` = +1 for the left-hand door (after the nose), -1 for the right
    for (const k of [1, -1]) {
      const at = (d: number) => cx + k * (front / 2 + d);
      const doorF = 3;
      const doorB = Math.min(side - 5, side * (small ? 0.9 : 0.78));
      const top = modern ? 9 : retro ? 13 : 9;
      const sill = modern ? 56 : retro ? 48 : 52;
      const drop = retro ? 0 : 7;
      glass(() => {
        g.beginPath();
        g.moveTo(at(doorF + 7), top);
        g.lineTo(at(doorB - 8), top);
        g.quadraticCurveTo(at(doorB - 4), top, at(doorB - 4), top + 4);
        g.lineTo(at(doorB - 4), sill - 3);
        g.quadraticCurveTo(at(doorB - 4), sill, at(doorB - 7), sill);
        g.lineTo(at(doorB * 0.52), sill);
        g.lineTo(at(doorB * 0.42), sill + drop);
        g.lineTo(at(doorF + 5), sill + drop);
        g.quadraticCurveTo(at(doorF + 2), sill + drop, at(doorF + 2.4), sill + drop - 4);
        g.lineTo(at(doorF + 5), top + 4);
        g.quadraticCurveTo(at(doorF + 5.4), top, at(doorF + 7), top);
        g.closePath();
      });
      // quarter-light divider
      g.fillStyle = "#0c0d0f";
      const q = at(doorB * 0.42);
      if (!modern) g.fillRect(q - 0.7, top, 1.4, sill + drop - top);
      // small rear window
      if (side - doorB > 14) {
        glass(() => {
          const a = at(doorB + 3.5);
          const b = at(side - 5);
          roundRect(g, Math.min(a, b), top + 2, Math.abs(b - a), sill - top - 6, 2.5);
        });
      }
      // shut lines: a dark gap with a lit edge
      const line = (w: number, off: number, col: string) => {
        g.strokeStyle = col;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(at(doorF) + off, 5);
        g.lineTo(at(doorF) + off, 96);
        g.lineTo(at(doorF + 5) + off, 109 + off);
        g.lineTo(at(doorB) + off, 109 + off);
        g.lineTo(at(doorB) + off, 5);
        g.closePath();
        g.stroke();
      };
      line(0.5, 0.55, "rgba(255,255,255,0.35)");
      line(0.75, 0, "rgba(8,8,10,0.85)");
      if (design !== "plain" && design !== "wings") {
        for (const [ox, oy, r] of [
          [0, 0, 6],
          [10, 7, 4],
        ]) sakuraFlower(g, at(doorB * 0.42 + ox), 88 + oy, r);
      }
    }
  }, 6);
}
