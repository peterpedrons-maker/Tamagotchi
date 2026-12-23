import * as THREE from "three";
import { mulberry32 } from "./rand";
import type { Palette } from "./stages";
import { texturedMaterial, Tile } from "./surfaces";

/**
 * Sky and far landscape: a photographic HDR dome (Poly Haven CC0, packed by
 * tools/build_skies.py), two rings of eroded, forested mountains and Mt. Fuji,
 * all lit by the same sun as the road and faded by the same haze.
 */

const cache = new Map<string, THREE.Texture>();

export async function loadSky(name: string): Promise<THREE.Texture> {
  const hit = cache.get(name);
  if (hit) return hit;
  const t = await new THREE.TextureLoader().loadAsync(`${import.meta.env.BASE_URL}sky/${name}.jpg`);
  t.wrapS = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  cache.set(name, t);
  return t;
}

/** The dome. For reflections (`env`) the ground fills the lower half and the sun is capped. */
export function makeDome(p: Palette, env = false): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      map: { value: cache.get(p.sky) ?? null },
      sunA: { value: Math.atan2(p.sunDir[0], -p.sunDir[2]) },
      gain: { value: p.skyGain },
      cap: { value: env ? 9 : 60 },
      haze: { value: new THREE.Color(p.haze).multiplyScalar(p.hazeGain) },
      tint: { value: new THREE.Color(p.skyTint) },
      ground: { value: env ? new THREE.Color(p.ground) : new THREE.Color(p.haze).multiplyScalar(p.hazeGain) },
      flat_: { value: env ? 0.4 : 1 },
    },
    vertexShader: "varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `
      uniform sampler2D map; uniform float sunA, gain, cap, flat_; uniform vec3 haze, ground, tint; varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float e = degrees(asin(clamp(d.y, -1.0, 1.0)));
        float u = 0.5 + (atan(d.x, -d.z) - sunA) / 6.2831853;
        vec3 q = pow(texture2D(map, vec2(u, clamp((e + 6.0) / 96.0, 0.004, 0.998))).rgb, vec3(2.2));
        vec3 c = min(q / max(vec3(0.004), 1.0 - q), vec3(cap)) * gain * tint;
        c = mix(c, haze, (1.0 - smoothstep(0.0, 9.0, e)) * 0.8 * flat_);
        c = mix(c, ground, smoothstep(1.0, -4.0, e));
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(env ? 50 : 3400, 48, 32), mat);
  m.renderOrder = -10;
  m.frustumCulled = false;
  return m;
}

// ---------------------------------------------------------------------------
// Mountains
// ---------------------------------------------------------------------------

function valueNoise(seed: number): (x: number, y: number) => number {
  const r = mulberry32(seed);
  const T = Float32Array.from({ length: 4096 }, () => r());
  const at = (x: number, y: number) => T[((((x * 73) ^ (y * 151)) % 4096) + 4096) % 4096];
  return (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    let fx = x - xi;
    let fy = y - yi;
    fx = fx * fx * (3 - 2 * fx);
    fy = fy * fy * (3 - 2 * fy);
    const a = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * fx;
    const b = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * fx;
    return a + (b - a) * fy;
  };
}

/** Sharp crests and branching valleys. */
function ridged(n: (x: number, y: number) => number, x: number, y: number, octaves: number): number {
  let sum = 0;
  let amp = 0.5;
  let carry = 1;
  for (let o = 0; o < octaves; o++) {
    let v = 1 - Math.abs(n(x + o * 17.3, y - o * 9.1) * 2 - 1);
    v *= v * carry;
    carry = Math.min(1, v * 1.8);
    sum += v * amp;
    amp *= 0.5;
    x = x * 2.03 + y * 0.31;
    y = y * 2.03 - x * 0.16;
  }
  return sum;
}

function ring(r0: number, r1: number, rows: number, cols: number, height: (x: number, z: number, t: number) => number, colour: (h: number, slope: number, c: THREE.Color) => void, tile: number): THREE.BufferGeometry {
  const pos = new Float32Array((rows + 1) * (cols + 1) * 3);
  for (let j = 0; j <= rows; j++) {
    const t = j / rows;
    const r = r0 + (r1 - r0) * t;
    for (let i = 0; i <= cols; i++) {
      const a = ((i % cols) / cols) * Math.PI * 2;
      const x = Math.sin(a) * r;
      const z = -Math.cos(a) * r;
      pos.set([x, height(x, z, t), z], (j * (cols + 1) + i) * 3);
    }
  }
  const idx: number[] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = j * (cols + 1) + i;
      const b = a + cols + 1;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // weld the seam
  const nr = g.getAttribute("normal") as THREE.BufferAttribute;
  for (let j = 0; j <= rows; j++) {
    const a = j * (cols + 1);
    const n = new THREE.Vector3(nr.getX(a) + nr.getX(a + cols), nr.getY(a) + nr.getY(a + cols), nr.getZ(a) + nr.getZ(a + cols)).normalize();
    nr.setXYZ(a, n.x, n.y, n.z);
    nr.setXYZ(a + cols, n.x, n.y, n.z);
  }
  const col = new Float32Array(pos.length);
  const c = new THREE.Color();
  for (let i = 0; i < pos.length / 3; i++) {
    colour(pos[i * 3 + 1], nr.getY(i), c);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.setAttribute("tile", new THREE.BufferAttribute(new Float32Array(pos.length / 3).fill(tile + 1), 1));
  return g;
}

const FOREST = { spring: [0x2f4229, 0x3f5232], summer: [0x243a20, 0x33482a], autumn: [0x4a3a20, 0x5f4322] } as const;

/** Fuji's silhouette: a concave cone, gullies cut by radial ridges, a ragged snow cap. */
function fujiGeometry(R: number, H: number): THREE.BufferGeometry {
  const n = valueNoise(77);
  return ring(
    2,
    R,
    56,
    220,
    (x, z, t) => {
      const a = Math.atan2(x, z);
      const p = Math.pow(1 - t, 2.1) * 0.78 + Math.pow(1 - t, 1.1) * 0.22;
      const crater = t < 0.035 ? (0.035 - t) * 1.1 : 0;
      const rib = ridged(n, Math.cos(a) * 7 + 20, Math.sin(a) * 7 + t * 1.6 + 20, 4) - 0.35;
      return H * (p - crater) + rib * H * 0.06 * Math.min(1, t * 9) * (1.1 - t);
    },
    (h, slope, c) => {
      const k = h / H;
      const line = 0.56 + (1 - slope) * 0.35;
      if (k > line) c.setHex(0xf4f6fa);
      else if (k > 0.3) c.setHex(0x54505a).lerp(new THREE.Color(0x3f4a3c), Math.min(1, (0.5 - k) * 5));
      else c.setHex(0x34472e);
    },
    -1,
  );
}

const mountainMats = new Map<string, THREE.MeshStandardMaterial>();
function mountainMat(k: string, plain = false): THREE.MeshStandardMaterial {
  const key = `${k}${plain}`;
  let m = mountainMats.get(key);
  if (!m) {
    m = texturedMaterial({ roughness: 1 });
    (m as unknown as { defines: Record<string, string> }).defines = { STANDARD: "", FOG_K: k };
    m.customProgramCacheKey = () => `surf-box-fog${k}`;
    mountainMats.set(key, m);
  }
  return m;
}

export interface SkyOptions {
  fujiAngle?: number;
  season: "spring" | "summer" | "autumn";
  seed: number;
  /** heading towards the open sea: no mountains there */
  seaAngle?: number | null;
}

/** Dome, mountains and Mt. Fuji; follows the camera. */
export function makeSky(p: Palette, o: SkyOptions): THREE.Group {
  const group = new THREE.Group();
  group.add(makeDome(p));
  const n = valueNoise(o.seed % 9973);
  const [lo, hi] = FOREST[o.season].map((h) => new THREE.Color(h));
  const wood = (top: number) => (h: number, slope: number, c: THREE.Color) => {
    c.copy(lo).lerp(hi, Math.min(1, Math.max(0, h / top)) * 0.7 + (1 - slope) * 0.2);
  };
  /** 0 towards the open sea, 1 inland */
  const inland = (x: number, z: number) => {
    if (o.seaAngle === undefined || o.seaAngle === null) return 1;
    const d = Math.abs(((Math.atan2(x, -z) - o.seaAngle + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
    const t = Math.min(1, Math.max(0, (d - 0.75) / 0.5));
    return t * t * (3 - 2 * t);
  };
  const near = new THREE.Mesh(
    ring(
      880,
      1500,
      34,
      460,
      (x, z, t) => -26 + inland(x, z) * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.5) * (30 + 210 * ridged(n, x / 520 + 9, z / 520 + 9, 5)) - Math.max(0, t - 0.8) * 300,
      wood(170),
      Tile.Canopy,
    ),
    mountainMat("0.95"),
  );
  group.add(near);
  const far = new THREE.Mesh(
    ring(
      1500,
      2600,
      36,
      460,
      (x, z, t) => -40 + inland(x, z) * Math.sin(Math.min(1, t * 1.2) * Math.PI * 0.5) * (50 + 520 * ridged(n, x / 900 + 40, z / 900 + 40, 6)) - Math.max(0, t - 0.8) * 500,
      wood(420),
      Tile.Canopy,
    ),
    mountainMat("0.9"),
  );
  group.add(far);
  const a = o.fujiAngle ?? 0.6;
  const fuji = new THREE.Mesh(fujiGeometry(1500, 640), mountainMat("0.62", true));
  fuji.position.set(Math.sin(a) * 2750, -30, -Math.cos(a) * 2750);
  group.add(fuji);
  group.traverse((x) => {
    x.frustumCulled = x === fuji;
  });
  return group;
}

/** Pre-filtered sky + ground for image based lighting and reflections. */
export function makeEnvironment(renderer: THREE.WebGLRenderer, p: Palette): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = makeDome(p, true);
  scene.add(dome);
  // a dark treeline and road under the horizon give chrome something to bend
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(40, 40, 5, 48, 1, true).translate(0, 0.6, 0),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(p.ground).multiplyScalar(0.55), side: THREE.BackSide }),
  );
  scene.add(band);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(9, 80).rotateX(-Math.PI / 2).translate(0, -3, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(p.ground).multiplyScalar(0.8) }));
  scene.add(road);
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(scene, 0, 0.1, 100).texture;
  pm.dispose();
  for (const m of [dome, band, road]) {
    m.geometry.dispose();
    (m.material as THREE.Material).dispose();
  }
  return tex;
}
