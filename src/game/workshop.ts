import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { GeoBuilder } from "./geo";
import { basic, canvasTexture, matte } from "./materials";
import { vertexMat } from "./roadside";
import { Tile } from "./surfaces";
import { glowTex } from "./truck";

/**
 * The tuning garage (デコトラ整備) where the truck is dressed up: a dark,
 * closed shop with a glossy floor that mirrors the truck, a ring of chasing
 * LEDs round the display bay, spotlights with light shafts, neon tubes along
 * the walls, a pegboard tool wall, tyre racks and a wall of chrome parts.
 * The truck stands at the origin, nose towards -Z; the camera orbits inside.
 */

const W = 36; // across (x)
const L = 56; // along the truck (z)
const H = 8.5;
const RING = 9; // radius of the LED ring round the bay

const NEON_A = 0xff3aa8; // pink, left wall
const NEON_B = 0x2ee6ff; // cyan, right wall

/** The floor overlay: dark polished concrete, hazard ring, bay lines, stencil. */
const floorTex = canvasTexture(
  W * 10,
  L * 10,
  (g) => {
    g.fillStyle = "#5a5c61";
    g.fillRect(0, 0, W * 10, L * 10);
    let s = 3;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 5200; i++) {
      g.fillStyle = rnd() < 0.5 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.12)";
      g.fillRect(rnd() * W * 10, rnd() * L * 10, 2, 2);
    }
    // concrete slab joints
    g.strokeStyle = "rgba(0,0,0,0.45)";
    g.lineWidth = 1;
    for (let x = 0; x <= W * 10; x += 50) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, L * 10);
      g.stroke();
    }
    for (let y = 0; y <= L * 10; y += 50) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(W * 10, y);
      g.stroke();
    }
    // the display bay: darker disc with a yellow/black hazard ring (1 m = 10 px)
    const cx = W * 5;
    const cy = L * 5;
    g.fillStyle = "#3a3c41";
    g.beginPath();
    g.arc(cx, cy, RING * 10 - 4, 0, Math.PI * 2);
    g.fill();
    const n = 64;
    for (let k = 0; k < n; k++) {
      g.fillStyle = k % 2 ? "#15161a" : "#e8b81e";
      g.beginPath();
      g.arc(cx, cy, RING * 10 + 7, (k / n) * Math.PI * 2, ((k + 1) / n) * Math.PI * 2);
      g.arc(cx, cy, RING * 10 + 2, ((k + 1) / n) * Math.PI * 2, (k / n) * Math.PI * 2, true);
      g.closePath();
      g.fill();
    }
    // bay lines and a stencil at the door end
    g.fillStyle = "#e8b81e";
    for (const x of [cx - 112, cx + 108]) g.fillRect(x, 40, 4, L * 10 - 80);
    g.fillStyle = "rgba(232,232,232,0.5)";
    g.font = "bold 34px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("整 備", cx, cy + 160);
    // oil stains
    for (const [x, y, r] of [
      [140, 176, 14],
      [160, 230, 10],
      [60, 90, 8],
      [240, 320, 12],
    ]) {
      g.fillStyle = "rgba(0,0,0,0.35)";
      g.beginPath();
      g.ellipse(x, y, r, r * 0.7, 0.4, 0, Math.PI * 2);
      g.fill();
    }
  },
  2,
);

const neonSign = canvasTexture(220, 48, (g) => {
  g.fillStyle = "#08080c";
  g.fillRect(0, 0, 220, 48);
  g.shadowColor = "#ff3aa8";
  g.shadowBlur = 10;
  g.strokeStyle = "#ff8ad0";
  g.lineWidth = 2;
  g.strokeRect(4, 4, 212, 40);
  g.fillStyle = "#ffd6f0";
  g.font = "bold 26px 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("デコトラ整備", 110, 25);
});

const garageSign = canvasTexture(200, 40, (g) => {
  g.fillStyle = "#0a0b0e";
  g.fillRect(0, 0, 200, 40);
  g.shadowColor = "#2ee6ff";
  g.shadowBlur = 8;
  g.fillStyle = "#bff6ff";
  g.font = "bold 24px 'Arial Black', Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("TŌKAIDŌ GARAGE", 100, 22);
});

const pegboard = canvasTexture(160, 64, (g) => {
  g.fillStyle = "#3b3226";
  g.fillRect(0, 0, 160, 64);
  g.fillStyle = "#1c1712";
  for (let y = 3; y < 64; y += 5) for (let x = 3; x < 160; x += 5) g.fillRect(x, y, 1, 1);
  // tool silhouettes outlined in white, tools in red and chrome
  const tool = (x: number, y: number, w: number, h: number, c: string) => {
    g.fillStyle = "#e8e8e8";
    g.fillRect(x - 1, y - 1, w + 2, h + 2);
    g.fillStyle = c;
    g.fillRect(x, y, w, h);
  };
  for (let k = 0; k < 9; k++) tool(6 + k * 6, 8, 3, 18 + (k % 3) * 4, "#c9cfd6");
  for (let k = 0; k < 5; k++) tool(64 + k * 9, 8, 5, 14, k % 2 ? "#c8202a" : "#c9cfd6");
  tool(112, 8, 22, 6, "#c8202a");
  tool(112, 20, 30, 4, "#c9cfd6");
  tool(140, 8, 12, 12, "#f0a020");
  for (let k = 0; k < 12; k++) tool(8 + k * 12, 40, 7, 4 + (k % 4), "#c9cfd6");
  tool(10, 52, 40, 5, "#2f6fb0");
  tool(60, 52, 30, 5, "#c8202a");
  tool(100, 50, 50, 8, "#c9cfd6");
});

const posterA = canvasTexture(60, 84, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 84);
  sky.addColorStop(0, "#1b1446");
  sky.addColorStop(1, "#e2503a");
  g.fillStyle = sky;
  g.fillRect(0, 0, 60, 84);
  g.fillStyle = "#15171b";
  g.fillRect(8, 46, 36, 16);
  g.fillRect(44, 50, 10, 12);
  const cols = ["#ffb020", "#ff3b2e", "#4fe36a", "#3aa0ff", "#ff6ad5"];
  for (let k = 0; k < 11; k++) {
    g.fillStyle = cols[k % cols.length];
    g.fillRect(9 + k * 4, 44, 2, 2);
    g.fillRect(9 + k * 4, 63, 2, 2);
  }
  g.fillStyle = "#f6cf48";
  g.font = "bold 13px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "center";
  g.fillText("一番星", 30, 20);
  g.font = "bold 7px Arial, sans-serif";
  g.fillText("ART TRUCK NIGHT", 30, 32);
  g.strokeStyle = "#f6cf48";
  g.strokeRect(1.5, 1.5, 57, 81);
});

const posterB = canvasTexture(60, 84, (g) => {
  g.fillStyle = "#f4efe0";
  g.fillRect(0, 0, 60, 84);
  g.fillStyle = "#c8202a";
  g.fillRect(0, 0, 60, 18);
  g.fillStyle = "#ffffff";
  g.font = "bold 10px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("電飾パーツ", 30, 9);
  const cols = ["#ffb020", "#ff3b2e", "#4fe36a", "#3aa0ff", "#ff6ad5", "#ffe14a"];
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 4; k++) {
      g.fillStyle = cols[(r * 4 + k) % cols.length];
      g.beginPath();
      g.arc(10 + k * 13, 30 + r * 12, 4.5, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.fillStyle = "#15171b";
  g.font = "bold 8px Arial, sans-serif";
  g.fillText("SALE ¥980~", 30, 78);
});

/** Soft vertical gradient for the fake light shafts under the spotlights. */
const shaftTex = canvasTexture(
  8,
  64,
  (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, "rgba(255,255,255,0.55)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 8, 64);
  },
  1,
);

/** Floor reflection: a few taps blur it with distance, as polished concrete does. */
const SHEEN = {
  name: "FloorSheen",
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
  vertexShader: "uniform mat4 textureMatrix; varying vec4 vUv; void main() { vUv = textureMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: /* glsl */ `
    uniform vec3 color; uniform sampler2D tDiffuse; varying vec4 vUv;
    void main() {
      vec2 uv = vUv.xy / vUv.w;
      vec3 c = vec3(0.0);
      for (int i = 0; i < 9; i++) {
        float a = float(i) * 2.4;
        c += min(texture2D(tDiffuse, uv + vec2(cos(a), sin(a) * 1.8) * sqrt(float(i)) * 0.0016).rgb, vec3(6.0));
      }
      gl_FragColor = vec4(c / 9.0 * color, 1.0);
    }`,
};

export class Workshop {
  readonly scene = new THREE.Scene();
  /** a work lamp held near the part being changed (close-ups only) */
  readonly focus = new THREE.PointLight(0xfff4e0, 0, 16, 1);
  private ringMats: THREE.MeshBasicMaterial[] = [];
  private ringGlow: THREE.PointsMaterial[] = [];
  private neonGlow: THREE.PointsMaterial[] = [];
  private mirror: Reflector;
  private env: THREE.Texture | null = null;

  constructor() {
    const { scene } = this;
    scene.background = new THREE.Color(0x060709);
    
    scene.add(new THREE.HemisphereLight(0xc4ccdc, 0x5a5450, 1.5));
    scene.add(this.focus);
    // four spotlights on the truck from the corners of the ceiling, one casting shadows
    const spots: [number, number, number, number][] = [
      [-8, H - 0.6, -9, 0xfff2dc],
      [8, H - 0.6, -9, 0xfff2dc],
      [-8, H - 0.6, 9, 0xffe8d0],
      [8, H - 0.6, 9, 0xffe8d0],
    ];
    spots.forEach(([x, y, z, c], k) => {
      const sp = new THREE.SpotLight(c, 48, 60, 0.95, 0.9, 1);
      sp.position.set(x, y, z);
      sp.target.position.set(x * 0.15, 1.5, z * 0.2);
      if (k === 0) {
        sp.castShadow = true;
        sp.shadow.mapSize.set(1024, 1024);
        sp.shadow.bias = -0.0008;
        sp.shadow.normalBias = 0.05;
        sp.shadow.camera.near = 2;
        sp.shadow.camera.far = 30;
      }
      scene.add(sp, sp.target);
    });
    // coloured fill from the neon walls
    const pink = new THREE.PointLight(NEON_A, 26, 26, 1);
    pink.position.set(-W / 2 + 2, 5, 0);
    const cyan = new THREE.PointLight(NEON_B, 26, 26, 1);
    cyan.position.set(W / 2 - 2, 5, 0);
    scene.add(pink, cyan);

    // glossy floor: a mirror under a semi-transparent concrete overlay
    this.mirror = new Reflector(new THREE.PlaneGeometry(W, L), { textureWidth: 768, textureHeight: 768, color: 0xa8aab0, clipBias: 0.003, shader: SHEEN });
    this.mirror.rotation.x = -Math.PI / 2;
    scene.add(this.mirror);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, L), new THREE.MeshStandardMaterial({ map: floorTex, transparent: true, opacity: 0.74, roughness: 0.42, envMapIntensity: 0.5 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const b = new GeoBuilder();
    const hw = W / 2;
    const hl = L / 2;
    const STEEL = 0x3a3f48;
    const DARK = 0x34373e;
    // walls: dark concrete dado, charcoal corrugated metal, brick at the far end
    b.tile(Tile.Concrete);
    for (const x of [-hw, hw]) b.box(0.4, 1.3, L, 0x4a4b4f, [x, 0.65, 0]);
    b.tile(Tile.Siding);
    for (const x of [-hw, hw]) b.box(0.3, H - 1.3, L, DARK, [x, 1.3 + (H - 1.3) / 2, 0]);
    b.tile(Tile.Block).box(W, H, 0.4, 0x5a3a32, [0, H / 2, -hl]);
    // the near end: a closed roll-up door between brick piers
    b.box(8, H, 0.4, 0x5a3a32, [-hw + 4, H / 2, hl]);
    b.box(8, H, 0.4, 0x5a3a32, [hw - 4, H / 2, hl]);
    b.tile(Tile.Siding).box(W - 16, H - 1.2, 0.3, 0x5c6066, [0, (H - 1.2) / 2, hl - 0.1]);
    b.tile(-1).box(W - 15.6, 1.2, 0.8, 0x2a2c30, [0, H - 0.6, hl - 0.3]);
    for (const x of [-(W - 16) / 2, (W - 16) / 2]) {
      for (let k = 0; k < 10; k++) b.box(0.4, 0.5, 0.5, k % 2 ? 0x15161a : 0xe8b81e, [x, 0.25 + k * 0.5, hl - 0.4]);
    }
    // ceiling with steel beams and rows of light boxes
    b.tile(Tile.Concrete).box(W + 0.8, 0.4, L + 0.8, 0x5a5d66, [0, H + 0.2, 0]);
    b.tile(-1);
    for (let z = -hl + 4; z < hl; z += 8) {
      b.box(W, 0.6, 0.4, STEEL, [0, H - 0.3, z]);
      for (const x of [-hw + 0.4, hw - 0.4]) b.box(0.6, H, 0.6, STEEL, [x, H / 2, z]);
    }
    for (const x of [-9, 9]) b.box(0.4, 0.5, L, STEEL, [x, H - 0.25, 0]);
    const tubes = new GeoBuilder();
    for (let z = -hl + 8; z < hl - 2; z += 8) {
      for (const x of [-12, 12]) {
        b.box(1.4, 0.2, 3.4, 0x1a1b1f, [x, H - 0.1, z]);
        tubes.box(1.1, 0.05, 3.1, 0xe6f0ff, [x, H - 0.22, z]);
      }
    }
    // spotlight housings
    for (const [x, , z] of spots) {
      b.box(0.1, 0.6, 0.1, STEEL, [x, H - 0.3, z]);
      b.cyl(0.35, 0.5, 0.8, 10, 0x15161a, [x, H - 0.8, z], [Math.sign(z) * 0.5, 0, -Math.sign(x) * 0.5]);
      tubes.cyl(0.38, 0.38, 0.05, 10, 0xfff6e0, [x - Math.sign(x) * 0.2, H - 1.15, z - Math.sign(z) * 0.2], [Math.sign(z) * 0.5, 0, -Math.sign(x) * 0.5]);
    }

    // left wall: pegboard tool wall over a row of red tool chests and a workbench
    const chest = (z: number, c: number) => {
      b.box(1.0, 1.1, 2.0, c, [-hw + 0.8, 0.55, z]);
      for (let k = 0; k < 5; k++) b.box(0.03, 0.05, 1.8, 0xc9cfd6, [-hw + 1.31, 0.2 + k * 0.2, z]);
      b.box(1.05, 0.06, 2.05, 0x15161a, [-hw + 0.8, 1.12, z]);
      b.box(0.9, 0.9, 2.0, c, [-hw + 0.75, 1.6, z]);
    };
    chest(-12, 0xc8202a);
    chest(-9.8, 0xc8202a);
    chest(-7.6, 0x1f4fa8);
    b.box(1.2, 0.1, 6, 0x6a5038, [-hw + 0.9, 1.0, -2.6]);
    for (const z of [-5.4, 0.2]) b.box(1.0, 1.0, 0.1, 0x2a2c30, [-hw + 0.9, 0.5, z]);
    b.box(0.3, 0.25, 0.4, 0x2f6fb0, [-hw + 1.1, 1.17, -4.6]);
    // tyre rack
    for (const y of [0.6, 2.0, 3.4]) b.box(1.2, 0.08, 8, 0x3a3e46, [-hw + 0.9, y, 9]);
    for (const y of [0.6, 2.0, 3.4]) {
      for (let k = 0; k < 6; k++) {
        b.cyl(0.55, 0.55, 0.38, 12, 0x141416, [-hw + 0.9, y + 0.6, 5.8 + k * 1.25], [Math.PI / 2, 0, 0]);
        b.cyl(0.3, 0.3, 0.4, 10, 0x2e2e33, [-hw + 0.9, y + 0.6, 5.8 + k * 1.25], [Math.PI / 2, 0, 0]);
      }
    }
    // right wall: shelves of chrome parts and lamps, oil drums, compressor
    for (const y of [1.3, 2.7, 4.1]) b.box(1.0, 0.08, 16, 0x3a3e46, [hw - 0.75, y, -3]);
    for (const z of [-11, -3, 5]) b.box(0.08, 4.4, 0.08, 0x15161a, [hw - 0.3, 2.2, z]);
    const chrome = new GeoBuilder();
    for (const z of [-8, -3, 2]) chrome.rbox(0.5, 0.45, 3.6, 0.12, 0xdfe4ea, [hw - 0.75, 1.6, z]);
    for (const z of [-9.5, -6.5, -3.5, -0.5, 2.5]) chrome.rbox(0.4, 0.5, 2.4, 0.1, 0xc9cfd6, [hw - 0.75, 3.0, z]);
    for (const z of [-10, -7, -4, -1, 2]) chrome.cyl(0.14, 0.14, 1.1, 10, 0xf2f4f7, [hw - 0.75, 4.7, z]);
    chrome.rbox(0.3, 1.0, 6, 0.12, 0xdfe4ea, [hw - 0.4, 6.1, -3]);
    for (const [x, z, c] of [
      [hw - 1.1, 9, 0x1f4fa8],
      [hw - 2.1, 9.4, 0xc8202a],
      [hw - 1.2, 10.2, 0x2f7d4f],
      [hw - 2.3, 10.6, 0x1f4fa8],
    ] as const) {
      b.cyl(0.42, 0.42, 1.0, 12, c, [x, 0.5, z]);
      b.cyl(0.43, 0.43, 0.05, 12, 0xc9cfd6, [x, 1.0, z]);
    }
    b.box(1.0, 0.9, 1.6, 0x2f7d4f, [hw - 1.3, 0.45, 14]);
    b.cyl(0.45, 0.45, 1.6, 12, 0x2f7d4f, [hw - 1.3, 1.4, 14], [Math.PI / 2, 0, 0]);
    // a two-post lift in the far corner and a jack by the bay
    for (const z of [-15, -10]) {
      b.box(0.5, 4.2, 0.5, 0xc8202a, [-8, 2.1, z]);
      b.box(0.8, 0.2, 0.8, 0xc8202a, [-8, 0.1, z]);
    }
    b.box(1.4, 0.12, 0.3, 0xe8b81e, [-7.2, 0.9, -15]);
    b.box(1.4, 0.12, 0.3, 0xe8b81e, [-7.2, 0.9, -10]);
    b.box(0.6, 0.3, 1.6, 0xc8202a, [6.5, 0.2, 11]);
    b.box(0.08, 0.08, 1.4, 0x15161a, [6.5, 0.55, 12.2], [0.6, 0, 0]);
    // neon tubes along both side walls and up the columns
    const neon = new GeoBuilder();
    const glowA: number[] = [];
    const glowB: number[] = [];
    for (const [x, col, pts] of [
      [-hw + 0.25, NEON_A, glowA],
      [hw - 0.25, NEON_B, glowB],
    ] as const) {
      neon.box(0.1, 0.1, L - 2, col, [x, 6.4, 0]);
      for (let z = -hl + 1.5; z < hl - 1; z += 2.4) pts.push(x, 6.4, z);
      for (let z = -hl + 4; z < hl; z += 8) {
        neon.box(0.1, 4.6, 0.1, col, [x + Math.sign(-x) * 0.35, 3.9, z + 0.45]);
        for (let y = 1.8; y < 6.2; y += 1.4) pts.push(x + Math.sign(-x) * 0.35, y, z + 0.45);
      }
    }

    // LED ring round the display bay, in three chasing groups
    const groups = [new GeoBuilder(), new GeoBuilder(), new GeoBuilder()];
    const ringPts: number[][] = [[], [], []];
    const N = 72;
    for (let k = 0; k < N; k++) {
      const a = (k / N) * Math.PI * 2;
      const x = Math.cos(a) * (RING - 0.35);
      const z = Math.sin(a) * (RING - 0.35);
      groups[k % 3].box(0.28, 0.06, 0.28, 0xffffff, [x, 0.05, z], [0, -a, 0]);
      ringPts[k % 3].push(x, 0.15, z);
    }

    const shell = new THREE.Mesh(b.build(), vertexMat);
    shell.receiveShadow = true;
    shell.castShadow = true;
    scene.add(shell);
    scene.add(new THREE.Mesh(tubes.build(), basic({ vertexColors: true, color: new THREE.Color(3, 3, 3) })));
    scene.add(new THREE.Mesh(neon.build(), basic({ vertexColors: true, color: new THREE.Color(3, 3, 3) })));
    scene.add(new THREE.Mesh(chrome.build(), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 0.12 })));
    groups.forEach((gb) => {
      const m = basic({ color: 0xff3aa8 });
      this.ringMats.push(m);
      scene.add(new THREE.Mesh(gb.build(), m));
    });
    const points = (pts: number[], color: number, size: number, opacity = 0.9) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      const m = new THREE.PointsMaterial({ map: glowTex, size, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
      scene.add(new THREE.Points(g, m));
      return m;
    };
    this.ringGlow = ringPts.map((p) => points(p, 0xff3aa8, 1.4));
    this.neonGlow = [points(glowA, NEON_A, 2.6, 0.7), points(glowB, NEON_B, 2.6, 0.7)];
    // shelf lamps
    const lampPts: number[] = [];
    const lampCols: number[] = [];
    const hues = [0xffb020, 0xff3b2e, 0x4fe36a, 0x3aa0ff, 0xff6ad5, 0xffe14a];
    const bulbs = new GeoBuilder();
    const c = new THREE.Color();
    for (let k = 0; k < 22; k++) {
      const z = -10.6 + k * 0.7;
      bulbs.cyl(0.1, 0.1, 0.12, 8, hues[k % hues.length], [hw - 0.75, 4.25, z]);
      lampPts.push(hw - 0.8, 4.3, z);
      c.setHex(hues[k % hues.length]);
      lampCols.push(c.r, c.g, c.b);
    }
    scene.add(new THREE.Mesh(bulbs.build(), basic({ vertexColors: true })));
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.Float32BufferAttribute(lampPts, 3));
    lg.setAttribute("color", new THREE.Float32BufferAttribute(lampCols, 3));
    scene.add(new THREE.Points(lg, new THREE.PointsMaterial({ map: glowTex, size: 0.9, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
    // ceiling light boxes and spot lenses glow a little
    const tubePts: number[] = [];
    for (let z = -hl + 8; z < hl - 2; z += 8) for (const x of [-12, 12]) tubePts.push(x, H - 0.5, z);
    points(tubePts, 0xe6f0ff, 5, 0.15);

    // fake light shafts from the spotlights onto the truck
    const shaftMat = new THREE.MeshBasicMaterial({ map: shaftTex, color: 0xfff0d8, transparent: true, opacity: 0.045, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    for (const [x, y, z] of spots) {
      // apex at the lamp, opening downwards onto the truck (the gradient is bright at the apex)
      const from = new THREE.Vector3(x, y - 0.9, z);
      const to = new THREE.Vector3(x * 0.15, 0, z * 0.2);
      const dir = to.clone().sub(from);
      const len = dir.length();
      const geo = new THREE.ConeGeometry(3.2, len, 16, 1, true).translate(0, -len / 2, 0);
      const shaft = new THREE.Mesh(geo, shaftMat);
      shaft.position.copy(from);
      shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.normalize());
      shaft.renderOrder = 3;
      scene.add(shaft);
    }

    // signs and posters
    const decal = (tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, ry: number, glow = false) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow ? basic({ map: tex }) : matte({ map: tex }));
      m.position.set(x, y, z);
      m.rotation.y = ry;
      scene.add(m);
    };
    decal(neonSign, 11, 2.4, 0, 6.2, -hl + 0.25, 0, true);
    points([0, 6.2, -hl + 0.6], NEON_A, 14, 0.12);
    decal(garageSign, 8, 1.6, -hw + 0.22, 7.4, -6, Math.PI / 2, true);
    decal(pegboard, 10, 4, -hw + 0.22, 4.2, -6, Math.PI / 2);
    decal(posterA, 1.5, 2.1, -hw + 0.24, 4.0, 2.4, Math.PI / 2);
    decal(posterB, 1.5, 2.1, hw - 0.18, 6.2, 8, -Math.PI / 2);
    decal(posterA, 1.5, 2.1, hw - 0.18, 6.2, 11, -Math.PI / 2);
  }

  /** Chasing LED ring and breathing neon. */
  update(time: number): void {
    const step = Math.floor(time * 7) % 3;
    const hue = (time * 0.06) % 1;
    this.ringMats.forEach((m, i) => {
      m.color.setHSL((hue + i * 0.04) % 1, 0.9, i === step ? 0.62 : 0.3);
      this.ringGlow[i].color.copy(m.color);
      m.color.multiplyScalar(i === step ? 3 : 1);
      this.ringGlow[i].opacity = i === step ? 0.4 : 0.1;
    });
    const breathe = 0.22 + Math.sin(time * 1.7) * 0.05;
    for (const m of this.neonGlow) m.opacity = breathe;
  }

  /** Reflection map for the chrome while the truck is in the shop. */
  environment(renderer: THREE.WebGLRenderer): THREE.Texture {
    if (!this.env) {
      const pm = new THREE.PMREMGenerator(renderer);
      this.env = pm.fromScene(Workshop.envScene(), 0.01).texture;
      this.scene.environment = this.env;
      this.scene.environmentIntensity = 1;
      pm.dispose();
    }
    return this.env;
  }

  /** A small dark room with neon and lamp blobs, for the chrome reflections in the shop. */
  static envScene(): THREE.Scene {
    const env = new THREE.Scene();
    env.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), new THREE.MeshBasicMaterial({ color: 0x9a9ea8, side: THREE.BackSide })));
    const blob = (x: number, y: number, z: number, sx: number, sy: number, sz: number, c: number, power = 1) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), new THREE.MeshBasicMaterial());
      m.material.color.setHex(c).multiplyScalar(power);
      m.position.set(x, y, z);
      env.add(m);
    };
    blob(-8, 2, 0, 0.3, 0.3, 14, NEON_A, 2.5);
    blob(8, 2, 0, 0.3, 0.3, 14, NEON_B, 2.5);
    // long soft boxes along the ceiling and walls draw clean highlights on the chrome
    for (const x of [-5, 0, 5]) blob(x, 7, 0, 0.9, 0.1, 13, 0xf4f8ff, 9);
    for (const x of [-8.5, 8.5]) blob(x, 0.4, 0, 0.1, 1.6, 12, 0xd8e0ea, 1.3);
    for (const z of [-8.5, 8.5]) blob(0, 1.6, z, 9, 2.6, 0.1, 0xf4f0e8, 1.8);
    
    blob(0, -3, 0, 16, 0.1, 16, 0x7a7c84);
    return env;
  }
}
