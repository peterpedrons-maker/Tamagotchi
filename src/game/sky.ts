import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { basic } from "./materials";
import { pixelTexture } from "./pixel";
import { mulberry32 } from "./rand";
import type { Palette } from "./stages";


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

const backdropTex: { hills?: THREE.Texture; mountains?: THREE.Texture } = {};

/** Loads the panorama strips used behind the scenery (call once before the sky is built). */
export async function loadBackdrops(): Promise<void> {
  const loader = new THREE.TextureLoader();
  const base = `${import.meta.env.BASE_URL}textures/`;
  await Promise.all(
    (["hills", "mountains"] as const).map(async (name) => {
      const t = await loader.loadAsync(`${base}${name}.png`);
      t.wrapS = THREE.RepeatWrapping;
      t.magFilter = THREE.NearestFilter;
      t.minFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      backdropTex[name] = t;
    }),
  );
}

/** An open cylinder showing a 360° panorama strip; its bottom sinks well below the horizon. */
function backdrop(tex: THREE.Texture | undefined, radius: number, height: number, bottom: number, turn: number, order: number): THREE.Mesh {
  const geo = new THREE.CylinderGeometry(radius, radius, height, 96, 1, true);
  geo.translate(0, bottom + height / 2, 0);
  geo.rotateY(turn);
  const mesh = new THREE.Mesh(
    geo,
    basic({ map: tex, transparent: true, alphaTest: 0.4, side: THREE.BackSide, fog: false, depthWrite: false }),
  );
  mesh.renderOrder = order;
  return mesh;
}

/** Sky dome, sun or moon, photo backdrops (with Mt. Fuji), clouds and stars, tinted for the time of day; follows the camera. */
export function makeSky(p: Palette, fujiAngle = 0.9): THREE.Group {
  const group = new THREE.Group();

  // gradient dome
  const dome = new THREE.SphereGeometry(1500, 24, 16);
  const pos = dome.getAttribute("position");
  const colors = new Float32Array(pos.count * 3);
  const top = new THREE.Color(p.skyTop);
  const mid = new THREE.Color(p.skyMid);
  const hor = new THREE.Color(p.haze);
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

  const rand = mulberry32(42);
  if (p.night) {
    // stars: square pixels of a few sizes
    const sp: number[] = [];
    const sc: number[] = [];
    for (let k = 0; k < 700; k++) {
      const a = rand() * Math.PI * 2;
      const y = 0.08 + Math.pow(rand(), 0.7) * 0.9;
      const r = Math.sqrt(1 - y * y);
      sp.push(Math.cos(a) * r * 1400, y * 1400, Math.sin(a) * r * 1400);
      const b = 0.45 + rand() * 0.55;
      c.setRGB(b, b, b * (0.9 + rand() * 0.2));
      sc.push(c.r, c.g, c.b);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
    sg.setAttribute("color", new THREE.Float32BufferAttribute(sc, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, fog: false, depthWrite: false }));
    stars.renderOrder = -9.8;
    group.add(stars);
  }

  // sun or moon
  const sunDir = new THREE.Vector3(...p.sunDir).normalize();
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: p.night ? moonTexture() : sunTexture(), color: p.sunSprite, fog: false, depthWrite: false, transparent: true }));
  sun.position.copy(sunDir).multiplyScalar(1350);
  sun.scale.setScalar(p.sunSize);
  sun.renderOrder = -9.5;
  group.add(sun);

  // photographic backdrops (Poly Haven CC0 panoramas): far hazy mountains, Mt. Fuji, then forested hills
  const far = backdrop(backdropTex.mountains, 1420, 325, -30, 0.6, -9.3);
  (far.material as THREE.MeshBasicMaterial).color.setHex(p.farTint);
  group.add(far);
  const fuji = new GeoBuilder();
  const fa = fujiAngle;
  fuji.cone(330, 300, 12, 0x8aa3bd, [Math.sin(fa) * 1300, 120, -Math.cos(fa) * 1300]);
  fuji.cone(124, 110, 12, 0xf4f7fa, [Math.sin(fa) * 1300, 215, -Math.cos(fa) * 1300]);
  const mGeo = fuji.build();
  // aerial perspective: blend each vertex towards the haze near the ground
  const mc = mGeo.getAttribute("color") as THREE.BufferAttribute;
  const mp = mGeo.getAttribute("position") as THREE.BufferAttribute;
  const tint = new THREE.Color(p.farTint);
  for (let i = 0; i < mc.count; i++) {
    const t = Math.min(1, Math.max(0, (mp.getY(i) + 30) / 150));
    c.setRGB(mc.getX(i), mc.getY(i), mc.getZ(i)).multiply(tint).lerp(hor, 0.55 * (1 - t));
    mc.setXYZ(i, c.r, c.g, c.b);
  }
  const mMesh = new THREE.Mesh(mGeo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
  mMesh.renderOrder = -9.2;
  group.add(mMesh);
  const near = backdrop(backdropTex.hills, 1000, 180, -20, 2.4, -9);
  (near.material as THREE.MeshBasicMaterial).color.setHex(p.farTint).multiplyScalar(p.night ? 0.8 : 0.97);
  group.add(near);

  // pixel clouds
  const cloudTex = [cloudTexture(3), cloudTexture(8), cloudTexture(15), cloudTexture(21)];
  const clouds = p.night ? 7 : 16;
  for (let k = 0; k < clouds; k++) {
    const a = (k / clouds) * Math.PI * 2 + rand() * 0.3;
    const r = 900 + rand() * 300;
    const mat = new THREE.SpriteMaterial({ map: cloudTex[k % cloudTex.length], color: p.cloudTint, fog: false, depthWrite: false, transparent: true, opacity: p.night ? 0.6 : 1 });
    const cl = new THREE.Sprite(mat);
    const sc = 170 + rand() * 150;
    cl.scale.set(sc, sc * (20 / 48), 1);
    cl.position.set(Math.sin(a) * r, 230 + rand() * 260, -Math.cos(a) * r);
    cl.renderOrder = -8;
    group.add(cl);
  }
  return group;
}

function moonTexture(): THREE.CanvasTexture {
  return pixelTexture(32, 32, (g) => {
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 32; x++) {
        const d = Math.hypot(x + 0.5 - 16, y + 0.5 - 16);
        if (d <= 7) {
          // a few darker seas on the disc
          const sea = Math.hypot(x - 13, y - 14) < 2.6 || Math.hypot(x - 18.5, y - 18) < 2;
          g.fillStyle = sea ? "#d8d4c2" : "#fffbea";
          g.fillRect(x, y, 1, 1);
        } else if (d <= 11) {
          g.fillStyle = `rgba(220,228,255,${0.22 - (d - 7) * 0.05})`;
          g.fillRect(x, y, 1, 1);
        }
      }
    }
  });
}
