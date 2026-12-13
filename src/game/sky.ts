import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { basic } from "./materials";
import { pixelTexture } from "./pixel";
import { mulberry32 } from "./rand";

export const HAZE = 0xcfe0ea;

/** Direction the sun is drawn in (world space, fixed; the road winds around it). */
const SUN_DIR = new THREE.Vector3(-0.42, 0.36, -1).normalize();

function sunTexture(): THREE.CanvasTexture {
  return pixelTexture(32, 32, (g) => {
    // pixel-art sun: soft stepped halo + bright disc
    const rings: [number, string][] = [
      [15, "rgba(255,244,214,0.10)"],
      [13, "rgba(255,244,214,0.18)"],
      [11, "rgba(255,246,222,0.32)"],
      [8, "rgba(255,250,235,0.75)"],
      [6, "#fffdf4"],
    ];
    for (const [r, c] of rings) {
      g.fillStyle = c;
      for (let y = 0; y < 32; y++) {
        for (let x = 0; x < 32; x++) {
          const d = Math.hypot(x + 0.5 - 16, y + 0.5 - 16);
          if (d <= r && d > r - 2.2) g.fillRect(x, y, 1, 1);
          if (r === 6 && d <= r) g.fillRect(x, y, 1, 1);
        }
      }
    }
  });
}

function cloudTexture(seed: number): THREE.CanvasTexture {
  const rand = mulberry32(seed);
  const W = 48;
  const H = 20;
  const blobs = Array.from({ length: 5 + Math.floor(rand() * 3) }, (_, k) => ({
    x: 8 + (k / 6) * 32 + rand() * 4,
    y: 12 - rand() * 4,
    r: 4 + rand() * 4.5,
  }));
  return pixelTexture(W, H, (g) => {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        let inside = false;
        let top = false;
        for (const b of blobs) {
          const d = Math.hypot((x - b.x) / 1.15, y - b.y);
          if (d < b.r && y < 16) inside = true;
          if (d < b.r - 1.3 && y < b.y - 0.5) top = true;
        }
        if (!inside) continue;
        g.fillStyle = y >= 14 ? "#d5e1ec" : top ? "#ffffff" : "#eef3f8";
        g.fillRect(x, y, 1, 1);
      }
    }
  });
}

/** Sky dome, sun, layered hazy mountains (with Mt. Fuji) and pixel clouds; follows the camera. */
export function makeSky(): THREE.Group {
  const group = new THREE.Group();

  // gradient dome
  const dome = new THREE.SphereGeometry(1500, 24, 16);
  const pos = dome.getAttribute("position");
  const colors = new Float32Array(pos.count * 3);
  const top = new THREE.Color(0x3a7fd8);
  const mid = new THREE.Color(0x8cc0ee);
  const hor = new THREE.Color(HAZE);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / 1500;
    if (t < 0.04) c.copy(hor);
    else if (t < 0.3) c.copy(hor).lerp(mid, (t - 0.04) / 0.26);
    else c.copy(mid).lerp(top, Math.min(1, (t - 0.3) / 0.5));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  dome.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const domeMesh = new THREE.Mesh(dome, basic({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  domeMesh.renderOrder = -10;
  group.add(domeMesh);

  // sun
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTexture(), fog: false, depthWrite: false, transparent: true }));
  sun.position.copy(SUN_DIR).multiplyScalar(1350);
  sun.scale.setScalar(260);
  sun.renderOrder = -9.5;
  group.add(sun);

  // three mountain rings, paler with distance, fading into the haze at their feet
  const rand = mulberry32(42);
  const mountains = new GeoBuilder();
  const ring = (r: number, count: number, w: [number, number], h: [number, number], color: number) => {
    for (let k = 0; k < count; k++) {
      const a = (k / count) * Math.PI * 2 + rand() * 0.12;
      const ww = w[0] + rand() * (w[1] - w[0]);
      const hh = h[0] + rand() * (h[1] - h[0]);
      mountains.cone(ww, hh, 5 + Math.floor(rand() * 3), color, [Math.sin(a) * r, hh / 2 - 30, -Math.cos(a) * r], [0, rand() * 6, 0]);
    }
  };
  ring(1220, 44, [150, 260], [120, 230], 0xa9bfcc);
  ring(1040, 36, [120, 220], [80, 160], 0x8eabb8);
  ring(860, 30, [100, 190], [45, 110], 0x6f9488);
  // Mt. Fuji, off to the right of the starting direction
  const fa = 0.9;
  mountains.cone(440, 380, 12, 0x7c98b6, [Math.sin(fa) * 1300, 160, -Math.cos(fa) * 1300]);
  mountains.cone(160, 138, 12, 0xf4f7fa, [Math.sin(fa) * 1300, 282, -Math.cos(fa) * 1300]);
  const mGeo = mountains.build();
  // aerial perspective: blend each vertex towards the haze near the ground
  const mc = mGeo.getAttribute("color") as THREE.BufferAttribute;
  const mp = mGeo.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < mc.count; i++) {
    const t = Math.min(1, Math.max(0, (mp.getY(i) + 30) / 150));
    c.setRGB(mc.getX(i), mc.getY(i), mc.getZ(i)).lerp(hor, 0.55 * (1 - t));
    mc.setXYZ(i, c.r, c.g, c.b);
  }
  const mMesh = new THREE.Mesh(mGeo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
  mMesh.renderOrder = -9;
  group.add(mMesh);

  // pixel clouds
  const cloudTex = [cloudTexture(3), cloudTexture(8), cloudTexture(15), cloudTexture(21)];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2 + rand() * 0.3;
    const r = 900 + rand() * 300;
    const mat = new THREE.SpriteMaterial({ map: cloudTex[k % cloudTex.length], fog: false, depthWrite: false, transparent: true });
    const cl = new THREE.Sprite(mat);
    const sc = 170 + rand() * 150;
    cl.scale.set(sc, sc * (20 / 48), 1);
    cl.position.set(Math.sin(a) * r, 230 + rand() * 260, -Math.cos(a) * r);
    cl.renderOrder = -8;
    group.add(cl);
  }
  return group;
}
