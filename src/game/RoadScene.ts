import Phaser from "phaser";
import { Sfx } from "./sfx";

/**
 * Neon Hauler — road prototype. Classic segment-based pseudo-3D road
 * (OutRun style): the track is a list of short segments with curve/hill
 * values, projected near-to-far every frame. The player's dekotora truck
 * stays centred while the road moves under it. Points come from distance
 * plus near misses ("raspando"), which chain into a combo.
 */

const WIDTH = 540;
const HEIGHT = 960;
const HORIZON_Y = 372;
const TRUCK_Y = 905;
const PROJ = WIDTH / 2;

const SEG = 200;
const RUMBLE = 3;
const LANES = 4;
const ROAD_WIDTH = 560;
const CAMERA_HEIGHT = 1000;
const CAMERA_DEPTH = 1 / Math.tan((100 / 2) * (Math.PI / 180));
const PLAYER_Z = (CAMERA_DEPTH * CAMERA_HEIGHT * PROJ) / (TRUCK_Y - HORIZON_Y);
const DRAW_DISTANCE = 200;
const FOG_DENSITY = 4.5;
const CENTRIFUGAL = 0.3;

const BASE_MAX_SPEED = 10500;
const END_MAX_SPEED = 14500;
const TRIP_DISTANCE = 1_100_000;
const TRIP_KM = 42;
const TRAFFIC = 110;

const PLAYER_W = 0.4;
const NEAR_MARGIN = 0.09;
const CLOSE_CALL_GAP = 0.035;
const COLLIDE_FORGIVE = 0.85;
const COMBO_WINDOW = 4;
const START_HP = 3;

const FOG = 0x3a1450;
const DISPLAY_FONT = "Bungee, 'Arial Black', Impact, sans-serif";
const BODY_FONT = "Rubik, system-ui, sans-serif";
const COLORS = {
  light: { road: 0x2b2539, grass: 0x150d26, rumble: 0xff2d95, lane: 0xe8e6ff },
  dark: { road: 0x262033, grass: 0x110a20, rumble: 0x22e3ff, lane: -1 },
};

const CAR_TYPES = [
  { key: "car-sedan", worldW: 0.34 },
  { key: "car-taxi", worldW: 0.34 },
  { key: "car-van", worldW: 0.36 },
  { key: "car-kei", worldW: 0.32 },
] as const;

const BILLBOARDS = [
  { key: "bb-ramen", text: "RAMEN", fill: 0xff3d6e, ink: "#fff3c4" },
  { key: "bb-karaoke", text: "KARAOKE", fill: 0x7b3dff, ink: "#9ff8ff" },
  { key: "bb-24h", text: "24H", fill: 0x0fb5a8, ink: "#fffbe0" },
  { key: "bb-dekotora", text: "DEKOTORA", fill: 0xffb020, ink: "#2a0f3a" },
];

interface ScreenPoint {
  world: { y: number; z: number };
  camera: { x: number; y: number; z: number };
  screen: { x: number; y: number; w: number; scale: number };
}

interface RoadSprite {
  key: string;
  offset: number;
  worldW: number;
  flip: boolean;
}

interface Segment {
  index: number;
  p1: ScreenPoint;
  p2: ScreenPoint;
  curve: number;
  sprites: RoadSprite[];
  dark: boolean;
  clip: number;
  looped: boolean;
  fog: number;
}

interface Car {
  z: number;
  offset: number;
  speed: number;
  key: string;
  worldW: number;
  prevDz: number;
  hit: boolean;
}

interface Streak {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

type State = "title" | "play" | "over";

const easeIn = (a: number, b: number, p: number) => a + (b - a) * Math.pow(p, 2);
const easeInOut = (a: number, b: number, p: number) => a + (b - a) * (-Math.cos(p * Math.PI) / 2 + 0.5);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function lerpColor(a: number, b: number, t: number): number {
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  return (Math.round(lerp(ar, br, t)) << 16) | (Math.round(lerp(ag, bg, t)) << 8) | Math.round(lerp(ab, bb, t));
}

function newPoint(y: number, z: number): ScreenPoint {
  return { world: { y, z }, camera: { x: 0, y: 0, z: 0 }, screen: { x: 0, y: 0, w: 0, scale: 0 } };
}

export class RoadScene extends Phaser.Scene {
  private segments: Segment[] = [];
  private trackLength = 0;
  private cars: Car[] = [];
  private carsBySeg = new Map<number, Car[]>();

  private road!: Phaser.GameObjects.Graphics;
  private streakGfx!: Phaser.GameObjects.Graphics;
  private spritePool: Phaser.GameObjects.Image[] = [];
  private poolIndex = 0;
  private skyFar!: Phaser.GameObjects.TileSprite;
  private skyNear!: Phaser.GameObjects.TileSprite;
  private truck!: Phaser.GameObjects.Image;
  private underglow!: Phaser.GameObjects.Ellipse;
  private sparks!: Phaser.GameObjects.Particles.ParticleEmitter;
  private flash!: Phaser.GameObjects.Rectangle;

  private hudScore!: Phaser.GameObjects.Text;
  private hudCombo!: Phaser.GameObjects.Text;
  private hudComboBar!: Phaser.GameObjects.Graphics;
  private hudSpeed!: Phaser.GameObjects.Text;
  private hudKm!: Phaser.GameObjects.Text;
  private hudProgress!: Phaser.GameObjects.Graphics;
  private hudHp: Phaser.GameObjects.Arc[] = [];
  private overlay!: Phaser.GameObjects.Container;
  private overlayTitle!: Phaser.GameObjects.Text;
  private overlayText!: Phaser.GameObjects.Text;
  private overlayHint!: Phaser.GameObjects.Text;

  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private sfx = new Sfx();
  private streaks: Streak[] = [];

  private state: State = "title";
  private position = 0;
  private playerX = 0;
  private speed = 0;
  private maxSpeed = BASE_MAX_SPEED;
  private distance = 0;
  private score = 0;
  private combo = 0;
  private bestCombo = 0;
  private nearMisses = 0;
  private comboTimer = 0;
  private hp = START_HP;
  private invuln = 0;
  private pendingSteer = 0;
  private steerVisual = 0;
  private lastPointerX = 0;
  private lightFrame = 0;
  private lightTimer = 0;
  private overReadyAt = 0;

  constructor() {
    super("road");
  }

  create(): void {
    this.state = "title";
    this.position = 0;
    this.playerX = -0.25;
    this.speed = 0;
    this.maxSpeed = BASE_MAX_SPEED;
    this.distance = 0;
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.nearMisses = 0;
    this.comboTimer = 0;
    this.hp = START_HP;
    this.invuln = 0;
    this.pendingSteer = 0;
    this.steerVisual = 0;
    this.streaks = [];
    this.spritePool = [];
    this.hudHp = [];

    this.bakeTextures();
    this.buildTrack();
    this.buildTraffic();
    this.buildBackground();

    this.road = this.add.graphics().setDepth(0);
    for (let i = 0; i < 150; i++) {
      this.spritePool.push(this.add.image(0, 0, "spark").setOrigin(0.5, 1).setVisible(false));
    }
    this.streakGfx = this.add.graphics().setDepth(1500).setBlendMode(Phaser.BlendModes.ADD);

    this.underglow = this.add
      .ellipse(WIDTH / 2, TRUCK_Y - 4, this.truckWidthPx() * 1.25, 34, 0x22e3ff, 0.45)
      .setDepth(1590)
      .setBlendMode(Phaser.BlendModes.ADD);
    this.truck = this.add.image(WIDTH / 2, TRUCK_Y, "truck-0").setOrigin(0.5, 1).setDepth(1600);
    this.truck.setDisplaySize(this.truckWidthPx(), (this.truckWidthPx() * this.truck.height) / this.truck.width);

    this.sparks = this.add.particles(0, 0, "spark", {
      lifespan: 420,
      speed: { min: 120, max: 320 },
      scale: { start: 1.3, end: 0 },
      alpha: { start: 1, end: 0 },
      blendMode: "ADD",
      emitting: false,
    });
    this.sparks.setDepth(1700);

    this.flash = this.add.rectangle(WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT, 0xff2244, 0).setDepth(1900);

    this.buildHud();
    this.buildOverlay();
    this.showTitle();

    this.cursors = this.input.keyboard?.createCursorKeys();
    this.input.on("pointerdown", (p: Phaser.Input.Pointer) => this.onPointerDown(p));
    this.input.on("pointermove", (p: Phaser.Input.Pointer) => {
      if (!p.isDown || this.state !== "play") return;
      this.pendingSteer += p.x - this.lastPointerX;
      this.lastPointerX = p.x;
    });
  }

  // ---------- textures ----------

  private bakeTextures(): void {
    if (this.textures.exists("spark")) return;

    let g = this.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(4, 4, 4);
    g.generateTexture("spark", 8, 8);
    g.destroy();

    for (let f = 0; f < 3; f++) this.bakeTruck(`truck-${f}`, f);
    this.bakeCar("car-sedan", 0xd9dbe6, "sedan");
    this.bakeCar("car-taxi", 0xffc21a, "taxi");
    this.bakeCar("car-van", 0x5f7fa8, "van");
    this.bakeCar("car-kei", 0xe8f0f2, "kei");

    // street lamp: pole on the left, arm reaching right (flip for the other side)
    g = this.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0x2a2238, 1);
    g.fillRect(8, 30, 6, 230);
    g.fillRect(8, 26, 52, 5);
    g.fillStyle(0xffd27a, 0.12);
    g.fillCircle(60, 34, 26);
    g.fillStyle(0xffd27a, 0.25);
    g.fillCircle(60, 34, 14);
    g.fillStyle(0xfff4d6, 1);
    g.fillRoundedRect(48, 30, 24, 8, 3);
    g.generateTexture("lamp", 90, 260);
    g.destroy();

    for (const bb of BILLBOARDS) this.bakeBillboard(bb.key, bb.text, bb.fill, bb.ink);

    // skylines + far mountain (Fuji)
    this.bakeSkyline("sky-near", 1080, 190, 0x1a0f2e, 0.32, 101);
    this.bakeFarLayer("sky-far", 1080, 230);
  }

  private bakeTruck(key: string, frame: number): void {
    const w = 220;
    const h = 262;
    const g = this.make.graphics({ x: 0, y: 0 }, false);
    const bulbs = [0xff3b3b, 0xffb020, 0x3bff7a, 0x3bc8ff, 0xff4fd8];
    const bulb = (x: number, y: number, r: number, i: number) => {
      const c = bulbs[(i + frame) % bulbs.length];
      const lit = (i + frame) % 3 !== 0;
      g.fillStyle(c, lit ? 0.28 : 0.08);
      g.fillCircle(x, y, r * 2.2);
      g.fillStyle(lit ? c : lerpColor(c, 0x000000, 0.6), 1);
      g.fillCircle(x, y, r);
      if (lit) {
        g.fillStyle(0xffffff, 0.7);
        g.fillCircle(x - r * 0.3, y - r * 0.3, r * 0.35);
      }
    };

    // shadow + dual rear tyres
    g.fillStyle(0x000000, 0.45);
    g.fillEllipse(w / 2, h - 6, w * 0.95, 18);
    g.fillStyle(0x0d0b12, 1);
    g.fillRoundedRect(18, h - 52, 46, 48, 6);
    g.fillRoundedRect(w - 64, h - 52, 46, 48, 6);

    // trailer body (chrome-silver box)
    g.fillStyle(0x9aa1b3, 1);
    g.fillRoundedRect(14, 40, w - 28, 170, 6);
    g.fillStyle(0xc9ced8, 1);
    g.fillRoundedRect(20, 46, w - 40, 158, 4);

    // painted rear-door mural: rising sun over waves
    g.fillStyle(0x1b2a6b, 1);
    g.fillRect(26, 56, w - 52, 140);
    g.fillStyle(0xff5a3a, 1);
    g.fillCircle(w / 2, 118, 38);
    g.fillStyle(0xffd27a, 0.9);
    g.fillCircle(w / 2, 118, 26);
    for (let i = 0; i < 4; i++) {
      g.fillStyle(i % 2 === 0 ? 0x2f7bff : 0xf4f7ff, 1);
      g.fillEllipse(w / 2, 168 + i * 9, w - 60 - i * 6, 14);
    }
    g.fillStyle(0x1b2a6b, 1);
    g.fillRect(26, 190, w - 52, 6);
    // door split + chrome hinges
    g.fillStyle(0x0d0b12, 0.8);
    g.fillRect(w / 2 - 1.5, 56, 3, 140);
    g.fillStyle(0xe6e9f0, 1);
    for (const y of [70, 120, 170]) {
      g.fillRect(28, y, 10, 5);
      g.fillRect(w - 38, y, 10, 5);
    }

    // top andon sign
    g.fillStyle(0xff2d95, 0.25);
    g.fillRoundedRect(50, 2, w - 100, 40, 8);
    g.fillStyle(0xfff2b0, 1);
    g.fillRoundedRect(58, 8, w - 116, 28, 5);
    g.fillStyle(0xff2d95, 1);
    for (let i = 0; i < 5; i++) {
      const cx = 74 + i * 18;
      g.fillTriangle(cx, 14, cx + 8, 22, cx, 30);
      g.fillTriangle(cx, 14, cx - 8, 22, cx, 30);
    }

    // marker bulbs: top row + both sides
    let i = 0;
    for (let x = 24; x <= w - 24; x += 17) bulb(x, 44, 4.2, i++);
    for (let y = 62; y <= 196; y += 17) {
      bulb(17, y, 3.6, i);
      bulb(w - 17, y, 3.6, i + 2);
      i++;
    }

    // chrome bumper with a row of lamps
    g.fillStyle(0x7d8496, 1);
    g.fillRoundedRect(4, 208, w - 8, 26, 6);
    g.fillStyle(0xeef1f7, 1);
    g.fillRoundedRect(6, 209, w - 12, 12, 5);
    for (let k = 0; k < 9; k++) {
      const x = 22 + k * ((w - 44) / 8);
      const c = k % 2 === 0 ? 0xff2a2a : 0xffa820;
      const lit = (k + frame) % 2 === 0 || k === 0 || k === 8;
      g.fillStyle(c, lit ? 0.3 : 0.1);
      g.fillCircle(x, 226, 10);
      g.fillStyle(lit ? c : lerpColor(c, 0, 0.55), 1);
      g.fillCircle(x, 226, 5.5);
    }

    // chrome mud flaps
    g.fillStyle(0xdfe3ea, 1);
    g.fillRect(24, h - 30, 34, 22);
    g.fillRect(w - 58, h - 30, 34, 22);
    g.fillStyle(0xff2d95, 1);
    g.fillRect(24, h - 22, 34, 3);
    g.fillRect(w - 58, h - 22, 34, 3);

    g.generateTexture(key, w, h);
    g.destroy();
  }

  private bakeCar(key: string, color: number, kind: "sedan" | "taxi" | "van" | "kei"): void {
    const w = 130;
    const h = kind === "van" || kind === "kei" ? 120 : 96;
    const g = this.make.graphics({ x: 0, y: 0 }, false);
    const shade = lerpColor(color, 0x000000, 0.35);

    g.fillStyle(0x000000, 0.4);
    g.fillEllipse(w / 2, h - 4, w * 0.95, 12);
    g.fillStyle(0x0b0a10, 1);
    g.fillRect(12, h - 20, 22, 16);
    g.fillRect(w - 34, h - 20, 22, 16);

    if (kind === "sedan" || kind === "taxi") {
      g.fillStyle(shade, 1);
      g.fillRoundedRect(30, 14, w - 60, 34, { tl: 14, tr: 14, bl: 0, br: 0 });
      g.fillStyle(0x1d2a4a, 1);
      g.fillRoundedRect(36, 19, w - 72, 24, { tl: 10, tr: 10, bl: 2, br: 2 });
      g.fillStyle(0x9fc4ff, 0.25);
      g.fillTriangle(40, 42, 60, 21, 70, 21);
      g.fillStyle(color, 1);
      g.fillRoundedRect(8, 46, w - 16, 38, 8);
      if (kind === "taxi") {
        g.fillStyle(0xfff7e0, 1);
        g.fillRoundedRect(w / 2 - 16, 4, 32, 12, 3);
        g.fillStyle(0x2a2a2a, 1);
        g.fillRect(w / 2 - 10, 8, 20, 4);
      }
    } else if (kind === "van") {
      g.fillStyle(color, 1);
      g.fillRoundedRect(10, 6, w - 20, h - 28, 10);
      g.fillStyle(0x1d2a4a, 1);
      g.fillRoundedRect(22, 14, w - 44, 34, 6);
      g.fillStyle(shade, 1);
      g.fillRect(w / 2 - 1, 52, 2, h - 80);
    } else {
      // kei truck: small cab + cargo bed with crates
      g.fillStyle(color, 1);
      g.fillRoundedRect(28, 8, w - 56, 40, 6);
      g.fillStyle(0x1d2a4a, 1);
      g.fillRoundedRect(36, 14, w - 72, 26, 4);
      g.fillStyle(0x8a6a44, 1);
      g.fillRect(16, 44, 46, 30);
      g.fillRect(66, 50, 46, 24);
      g.fillStyle(shade, 1);
      g.fillRect(8, 74, w - 16, 22);
    }

    // tail lights with glow + plate + bumper
    const tlY = h - 46;
    for (const x of [16, w - 36]) {
      g.fillStyle(0xff1e3c, 0.22);
      g.fillRoundedRect(x - 6, tlY - 6, 32, 22, 8);
      g.fillStyle(0xff2e48, 1);
      g.fillRoundedRect(x, tlY, 20, 10, 3);
    }
    g.fillStyle(0xf2f2e6, 1);
    g.fillRect(w / 2 - 14, h - 40, 28, 12);
    g.fillStyle(0x1b1b22, 1);
    g.fillRoundedRect(6, h - 26, w - 12, 8, 3);

    g.generateTexture(key, w, h);
    g.destroy();
  }

  private bakeBillboard(key: string, label: string, fill: number, ink: string): void {
    const w = 200;
    const h = 190;
    const dt = this.textures.addDynamicTexture(key, w, h);
    if (!dt) return;
    const g = this.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0x221a30, 1);
    g.fillRect(40, 90, 10, 100);
    g.fillRect(w - 50, 90, 10, 100);
    g.fillStyle(fill, 0.22);
    g.fillRoundedRect(0, 0, w, 100, 14);
    g.fillStyle(lerpColor(fill, 0x000000, 0.55), 1);
    g.fillRoundedRect(8, 8, w - 16, 84, 10);
    g.lineStyle(5, fill, 1);
    g.strokeRoundedRect(10, 10, w - 20, 80, 10);
    g.lineStyle(2, 0xffffff, 0.6);
    g.strokeRoundedRect(10, 10, w - 20, 80, 10);
    dt.draw(g);
    const t = this.make.text(
      {
        x: w / 2,
        y: 50,
        text: label,
        style: { fontFamily: DISPLAY_FONT, fontSize: label.length > 6 ? "26px" : "38px", color: ink },
      },
      false
    );
    t.setOrigin(0.5);
    t.setShadow(0, 0, ink, 10, true, true);
    dt.draw(t);
    g.destroy();
    t.destroy();
  }

  private bakeSkyline(key: string, w: number, h: number, color: number, windowChance: number, seed: number): void {
    const rng = new Phaser.Math.RandomDataGenerator([String(seed)]);
    const g = this.make.graphics({ x: 0, y: 0 }, false);
    const winColors = [0xffd27a, 0x6ef2ff, 0xff6ad5, 0xfff4d6];
    let x = 0;
    while (x < w) {
      const bw = rng.between(34, 92);
      const bh = rng.between(50, h - 20);
      const top = h - bh;
      g.fillStyle(lerpColor(color, 0x2a1848, rng.realInRange(0, 0.5)), 1);
      g.fillRect(x, top, bw - 2, bh);
      for (let wy = top + 8; wy < h - 6; wy += 10) {
        for (let wx = x + 5; wx < x + bw - 8; wx += 9) {
          if (rng.frac() < windowChance) {
            g.fillStyle(rng.pick(winColors), rng.realInRange(0.45, 0.9));
            g.fillRect(wx, wy, 4, 5);
          }
        }
      }
      if (rng.frac() < 0.3) {
        const c = rng.pick([0xff2d95, 0x22e3ff, 0xffb020]);
        const sw = Math.min(bw - 10, 50);
        g.fillStyle(c, 0.25);
        g.fillRoundedRect(x + 3, top - 16, sw + 6, 16, 4);
        g.fillStyle(c, 1);
        g.fillRoundedRect(x + 6, top - 13, sw, 10, 3);
      }
      if (rng.frac() < 0.25) {
        g.fillStyle(0xff3b3b, 1);
        g.fillCircle(x + bw / 2, top - 6, 2);
        g.fillStyle(0x2a1848, 1);
        g.fillRect(x + bw / 2 - 1, top - 4, 2, 4);
      }
      x += bw;
    }
    g.generateTexture(key, w, h);
    g.destroy();
  }

  private bakeFarLayer(key: string, w: number, h: number): void {
    const g = this.make.graphics({ x: 0, y: 0 }, false);
    // Mt. Fuji silhouette with snow cap
    const cx = w * 0.62;
    g.fillStyle(0x2a1546, 1);
    g.fillTriangle(cx - 340, h, cx - 46, 40, cx + 46, 40);
    g.fillTriangle(cx + 340, h, cx - 46, 40, cx + 46, 40);
    g.fillRect(cx - 46, 40, 92, h - 40);
    g.fillStyle(0xd9c8ff, 0.9);
    g.fillTriangle(cx - 46, 40, cx + 46, 40, cx, 30);
    g.fillTriangle(cx - 46, 40, cx - 96, 92, cx - 20, 70);
    g.fillTriangle(cx + 46, 40, cx + 96, 92, cx + 20, 70);
    g.fillTriangle(cx - 46, 40, cx + 46, 40, cx, 86);
    // low far hills
    g.fillStyle(0x221139, 1);
    for (let i = 0; i < 9; i++) {
      const hx = (i / 9) * w;
      g.fillEllipse(hx + 60, h, 260, 120 + (i % 3) * 30);
    }
    g.generateTexture(key, w, h);
    g.destroy();
  }

  // ---------- track ----------

  private lastY(): number {
    return this.segments.length === 0 ? 0 : this.segments[this.segments.length - 1].p2.world.y;
  }

  private addSegment(curve: number, y: number): void {
    const n = this.segments.length;
    this.segments.push({
      index: n,
      p1: newPoint(this.lastY(), n * SEG),
      p2: newPoint(y, (n + 1) * SEG),
      curve,
      sprites: [],
      dark: Math.floor(n / RUMBLE) % 2 === 1,
      clip: 0,
      looped: false,
      fog: 1,
    });
  }

  private addRoad(enter: number, hold: number, leave: number, curve: number, hill: number): void {
    const startY = this.lastY();
    const endY = startY + hill * SEG;
    const total = enter + hold + leave;
    for (let n = 0; n < enter; n++) this.addSegment(easeIn(0, curve, n / enter), easeInOut(startY, endY, n / total));
    for (let n = 0; n < hold; n++) this.addSegment(curve, easeInOut(startY, endY, (enter + n) / total));
    for (let n = 0; n < leave; n++) this.addSegment(easeInOut(curve, 0, n / leave), easeInOut(startY, endY, (enter + hold + n) / total));
  }

  private buildTrack(): void {
    this.segments = [];
    const S = 25, M = 50, L = 100;
    for (let lap = 0; lap < 2; lap++) {
      this.addRoad(M, M, M, 0, 0);
      this.addRoad(M, M, M, 2, 10);
      this.addRoad(S, M, S, 0, -5);
      this.addRoad(M, L, M, -3, 0);
      this.addRoad(S, S, S, 0, 20);
      this.addRoad(S, S, S, 0, -20);
      this.addRoad(M, M, M, 4, 0);
      this.addRoad(S, M, S, -2, 15);
      this.addRoad(L, L, L, 0, 0);
      this.addRoad(M, M, M, -4, -10);
      this.addRoad(S, M, S, 3, 0);
      this.addRoad(M, M, M, 0, 15);
      this.addRoad(M, M, M, -2, 0);
      this.addRoad(L, M, L, 0, -this.lastY() / SEG);
    }
    this.trackLength = this.segments.length * SEG;

    const rng = new Phaser.Math.RandomDataGenerator(["neon-hauler"]);
    for (let n = 10; n < this.segments.length; n += 9) {
      this.segments[n].sprites.push({ key: "lamp", offset: -1.32, worldW: 0.36, flip: false });
      this.segments[n].sprites.push({ key: "lamp", offset: 1.32, worldW: 0.36, flip: true });
    }
    for (let n = 30; n < this.segments.length; n += rng.between(28, 60)) {
      const bb = rng.pick(BILLBOARDS);
      const side = rng.frac() < 0.5 ? -1 : 1;
      this.segments[n].sprites.push({ key: bb.key, offset: side * rng.realInRange(1.7, 2.1), worldW: 0.75, flip: false });
    }
  }

  private buildTraffic(): void {
    this.cars = [];
    for (let i = 0; i < TRAFFIC; i++) {
      const type = Phaser.Utils.Array.GetRandom(CAR_TYPES as unknown as (typeof CAR_TYPES)[number][]);
      const lane = Phaser.Math.Between(0, LANES - 1);
      const z = Phaser.Math.Between(40, this.segments.length - 1) * SEG;
      this.cars.push({
        z,
        offset: -0.75 + lane * 0.5 + Phaser.Math.FloatBetween(-0.04, 0.04),
        speed: Phaser.Math.Between(3600, 7600),
        key: type.key,
        worldW: type.worldW,
        prevDz: 0,
        hit: false,
      });
    }
  }

  private findSegment(z: number): Segment {
    return this.segments[Math.floor(z / SEG) % this.segments.length];
  }

  // ---------- background / HUD ----------

  private buildBackground(): void {
    const sky = this.add.graphics().setDepth(-20);
    sky.fillGradientStyle(0x07041a, 0x07041a, 0x5a1868, 0x5a1868, 1);
    sky.fillRect(0, 0, WIDTH, HORIZON_Y + 10);
    sky.fillStyle(COLORS.dark.grass, 1);
    sky.fillRect(0, HORIZON_Y, WIDTH, HEIGHT - HORIZON_Y);
    for (let i = 0; i < 70; i++) {
      sky.fillStyle(0xffffff, Phaser.Math.FloatBetween(0.2, 0.8));
      sky.fillCircle(Phaser.Math.Between(0, WIDTH), Phaser.Math.Between(0, HORIZON_Y - 120), Phaser.Math.FloatBetween(0.5, 1.4));
    }
    // moon
    sky.fillStyle(0xfff0d8, 0.08);
    sky.fillCircle(110, 170, 70);
    sky.fillStyle(0xfff0d8, 0.15);
    sky.fillCircle(110, 170, 50);
    sky.fillStyle(0xfff3e2, 1);
    sky.fillCircle(110, 170, 34);

    this.skyFar = this.add.tileSprite(WIDTH / 2, HORIZON_Y + 4, WIDTH, 230, "sky-far").setOrigin(0.5, 1).setDepth(-15);
    this.skyNear = this.add.tileSprite(WIDTH / 2, HORIZON_Y + 4, WIDTH, 190, "sky-near").setOrigin(0.5, 1).setDepth(-14);
    const glow = this.add.graphics().setDepth(-13).setBlendMode(Phaser.BlendModes.ADD);
    glow.fillGradientStyle(0xff2d95, 0xff2d95, 0xff2d95, 0xff2d95, 0, 0, 0.35, 0.35);
    glow.fillRect(0, HORIZON_Y - 70, WIDTH, 76);
  }

  private buildHud(): void {
    const font = DISPLAY_FONT;
    const panel = this.add.graphics().setDepth(2000);
    panel.fillStyle(0x0a0518, 0.72);
    panel.fillRoundedRect(10, 10, WIDTH - 20, 104, 16);
    panel.lineStyle(2, 0xff2d95, 0.5);
    panel.strokeRoundedRect(10, 10, WIDTH - 20, 104, 16);

    this.hudScore = this.add
      .text(28, 22, "0", { fontFamily: font, fontSize: "34px", color: "#fff6fb" })
      .setDepth(2001)
      .setShadow(0, 0, "#ff2d95", 12, true, true);
    this.hudCombo = this.add
      .text(28, 62, "", { fontFamily: font, fontSize: "18px", color: "#22e3ff" })
      .setDepth(2001)
      .setShadow(0, 0, "#22e3ff", 8, true, true);
    this.hudComboBar = this.add.graphics().setDepth(2001);

    for (let i = 0; i < START_HP; i++) {
      this.hudHp.push(this.add.circle(WIDTH - 40 - i * 28, 36, 9, 0xff2d95).setDepth(2001).setStrokeStyle(2, 0xffc2e2, 0.8));
    }
    this.hudSpeed = this.add
      .text(WIDTH - 28, 56, "0 km/h", { fontFamily: font, fontSize: "18px", color: "#ffd27a" })
      .setOrigin(1, 0)
      .setDepth(2001);

    this.hudProgress = this.add.graphics().setDepth(2001);
    this.hudKm = this.add
      .text(WIDTH / 2, 120, "", { fontFamily: BODY_FONT, fontStyle: "800", fontSize: "14px", color: "#d9c8ff" })
      .setOrigin(0.5, 0)
      .setDepth(2001)
      .setShadow(0, 1, "#000", 3, true, true);
  }

  private buildOverlay(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0x07041a, 0.72);
    bg.fillRect(0, 0, WIDTH, HEIGHT);
    this.overlayTitle = this.add
      .text(WIDTH / 2, HEIGHT * 0.2, "", { fontFamily: DISPLAY_FONT, fontSize: "46px", color: "#ffe9f6", align: "center" })
      .setOrigin(0.5)
      .setShadow(0, 0, "#ff2d95", 18, true, true);
    this.overlayText = this.add
      .text(WIDTH / 2, HEIGHT * 0.44, "", { fontFamily: BODY_FONT, fontStyle: "800", fontSize: "22px", color: "#ffffff", align: "center", lineSpacing: 10 })
      .setOrigin(0.5)
      .setShadow(0, 0, "#7b3dff", 8, true, true);
    this.overlayHint = this.add
      .text(WIDTH / 2, HEIGHT * 0.72, "", { fontFamily: DISPLAY_FONT, fontSize: "24px", color: "#22e3ff", align: "center" })
      .setOrigin(0.5)
      .setShadow(0, 0, "#22e3ff", 10, true, true);
    this.tweens.add({ targets: this.overlayHint, alpha: 0.35, duration: 650, yoyo: true, repeat: -1 });
    this.overlay = this.add.container(0, 0, [bg, this.overlayTitle, this.overlayText, this.overlayHint]).setDepth(3000);
  }

  private showTitle(): void {
    this.overlayTitle.setText("NEON\nHAULER");
    this.overlayText.setText(
      "Entrega noturna: Tóquio → Osaka\n\n" +
        "Arraste o dedo para dirigir\n" +
        "Passe RASPANDO nos carros\npara fazer combo\n" +
        "3 batidas e o caminhão quebra"
    );
    this.overlayHint.setText("TOQUE PARA COMEÇAR");
    this.overlay.setVisible(true);
  }

  private onPointerDown(p: Phaser.Input.Pointer): void {
    this.lastPointerX = p.x;
    if (this.state === "title") {
      this.state = "play";
      this.overlay.setVisible(false);
      this.sfx.startEngine();
      this.sfx.horn();
    } else if (this.state === "over" && this.time.now >= this.overReadyAt) {
      this.scene.restart();
    }
  }

  private truckWidthPx(): number {
    return PLAYER_W * ROAD_WIDTH * (CAMERA_DEPTH / PLAYER_Z) * PROJ;
  }

  // ---------- simulation ----------

  update(time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    const playerSegment = this.findSegment(this.position + PLAYER_Z);
    const speedPercent = this.speed / END_MAX_SPEED;

    if (this.state === "title") {
      this.speed = lerp(this.speed, 4200, dt);
      this.playerX = lerp(this.playerX, -0.25, dt * 2);
    } else if (this.state === "play") {
      const dx = dt * 2 * (this.speed / this.maxSpeed);
      const pxPerUnit = ROAD_WIDTH * (CAMERA_DEPTH / PLAYER_Z) * PROJ;
      this.playerX += this.pendingSteer / pxPerUnit;
      this.steerVisual = lerp(this.steerVisual, Phaser.Math.Clamp(this.pendingSteer, -18, 18), 0.3);
      this.pendingSteer = 0;
      if (this.cursors?.left.isDown) {
        this.playerX -= dx * 1.3;
        this.steerVisual = lerp(this.steerVisual, -10, 0.3);
      }
      if (this.cursors?.right.isDown) {
        this.playerX += dx * 1.3;
        this.steerVisual = lerp(this.steerVisual, 10, 0.3);
      }
      this.playerX -= dx * (this.speed / this.maxSpeed) * playerSegment.curve * CENTRIFUGAL;

      const progress = Phaser.Math.Clamp(this.distance / TRIP_DISTANCE, 0, 1);
      this.maxSpeed = lerp(BASE_MAX_SPEED, END_MAX_SPEED, progress);
      this.speed += (this.maxSpeed / 4) * dt;

      if (Math.abs(this.playerX) > 1) {
        const limit = this.maxSpeed / 3;
        if (this.speed > limit) this.speed -= (this.maxSpeed / 1.5) * dt;
        this.truck.y = TRUCK_Y + Phaser.Math.Between(-2, 2);
      }
      if (Math.abs(this.playerX) > 1.18) {
        this.playerX = Math.sign(this.playerX) * 1.18;
        this.speed *= 0.97;
        this.cameras.main.shake(60, 0.003);
      }
      this.speed = Phaser.Math.Clamp(this.speed, 0, this.maxSpeed);

      this.distance += this.speed * dt;
      this.score += ((this.speed * dt) / 100) * (1 + this.combo * 0.05);

      if (this.combo > 0) {
        this.comboTimer -= dt;
        if (this.comboTimer <= 0) this.combo = 0;
      }
      this.invuln = Math.max(0, this.invuln - dt);
      this.sfx.updateEngine(this.speed / END_MAX_SPEED);

      if (this.distance >= TRIP_DISTANCE) this.endRun(true);
    }

    this.position = (this.position + this.speed * dt) % this.trackLength;
    this.updateCars(dt);
    if (this.state === "play") this.checkTraffic();

    // parallax skyline drifts against the curve
    const drift = playerSegment.curve * speedPercent * dt * 60;
    this.skyFar.tilePositionX += drift * 0.35;
    this.skyNear.tilePositionX += drift * 0.9;

    this.updateTruckVisual(time, dt);
    this.updateStreaks(dt, speedPercent);
    this.render();
    this.updateHud();
  }

  private updateCars(dt: number): void {
    // cars in the same lane don't drive through each other: the faster one tails the slower
    for (const a of this.cars) {
      for (const b of this.cars) {
        if (a === b || Math.abs(a.offset - b.offset) > 0.2 || a.speed <= b.speed) continue;
        let gap = b.z - a.z;
        if (gap < 0) gap += this.trackLength;
        if (gap < SEG * 2.5) a.speed = b.speed;
      }
    }
    for (const car of this.cars) {
      car.z += car.speed * dt;
      if (car.z >= this.trackLength) {
        car.z -= this.trackLength;
        car.hit = false;
      }
    }
  }

  private wrapDz(dz: number): number {
    const half = this.trackLength / 2;
    if (dz > half) return dz - this.trackLength;
    if (dz < -half) return dz + this.trackLength;
    return dz;
  }

  private checkTraffic(): void {
    const playerZ = (this.position + PLAYER_Z) % this.trackLength;
    for (const car of this.cars) {
      const dz = this.wrapDz(car.z - playerZ);
      const dx = Math.abs(car.offset - this.playerX);
      const touch = (PLAYER_W + car.worldW) / 2;

      // "crossed" catches a pass that jumped the whole overlap window in one slow frame
      const crossed = car.prevDz > 0 && dz <= 0 && car.prevDz < SEG * 3;
      const overlapping = Math.abs(dz) < 130 || crossed;
      const hitbox = dx < touch * COLLIDE_FORGIVE;
      if (!car.hit && overlapping && hitbox && this.invuln <= 0 && (dz > 0 || this.speed > car.speed)) {
        this.crash(car);
      } else if (!car.hit && crossed && !hitbox && dx < touch + NEAR_MARGIN) {
        this.nearMiss(car, dx - touch);
      }
      car.prevDz = dz;
    }
  }

  private nearMiss(car: Car, gap: number): void {
    const close = gap < CLOSE_CALL_GAP;
    this.combo += 1;
    this.nearMisses += 1;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    this.comboTimer = COMBO_WINDOW;
    const pts = 50 * this.combo * (close ? 2 : 1);
    this.score += pts;

    const side = car.offset < this.playerX ? -1 : 1;
    const sx = WIDTH / 2 + side * this.truckWidthPx() * 0.5;
    this.sparks.setParticleTint(close ? 0xffd27a : 0x22e3ff);
    this.sparks.explode(close ? 26 : 14, sx, TRUCK_Y - 60);
    this.sfx.nearMiss(this.combo);
    this.cameras.main.shake(70, 0.002 + Math.min(this.combo, 15) * 0.0002);
    try {
      navigator.vibrate?.(close ? [10, 20, 10] : 12);
    } catch {
      // haptics unavailable
    }
    this.popup(sx - side * 40, TRUCK_Y - 210, `${close ? "POR UM FIO!" : "RASPANDO!"}  +${pts}`, close ? "#ffd27a" : "#22e3ff", close);
  }

  private crash(car: Car): void {
    car.hit = true;
    car.offset += car.offset < this.playerX ? -0.15 : 0.15;
    this.hp -= 1;
    this.combo = 0;
    this.invuln = 1.3;
    this.speed = Math.min(this.speed, car.speed * 0.6);
    this.sfx.crash();
    this.cameras.main.shake(320, 0.02);
    this.flash.setAlpha(0.45);
    this.tweens.add({ targets: this.flash, alpha: 0, duration: 350 });
    this.sparks.setParticleTint(0xff7a3a);
    this.sparks.explode(40, WIDTH / 2, TRUCK_Y - 120);
    try {
      navigator.vibrate?.([40, 30, 60]);
    } catch {
      // haptics unavailable
    }
    this.popup(WIDTH / 2, TRUCK_Y - 260, "BATEU!", "#ff4466", true);
    if (this.hp <= 0) this.endRun(false);
  }

  private popup(x: number, y: number, text: string, color: string, big: boolean): void {
    const t = this.add
      .text(x, y, text, { fontFamily: DISPLAY_FONT, fontSize: big ? "28px" : "20px", color })
      .setOrigin(0.5)
      .setDepth(2500)
      .setShadow(0, 0, color, 12, true, true)
      .setScale(0.6);
    this.tweens.add({ targets: t, scale: 1, duration: 120, ease: "Back.Out" });
    this.tweens.add({ targets: t, y: y - 70, alpha: 0, delay: 350, duration: 500, onComplete: () => t.destroy() });
  }

  private endRun(won: boolean): void {
    this.state = "over";
    this.sfx.stopEngine();
    this.sfx.gameOver(won);
    this.speed = won ? this.speed : 0;
    const score = Math.floor(this.score);
    let best = score;
    try {
      best = Math.max(score, Number(localStorage.getItem("neon-hauler-best") ?? 0));
      localStorage.setItem("neon-hauler-best", String(best));
    } catch {
      // storage unavailable
    }
    const km = Math.floor((this.distance / TRIP_DISTANCE) * TRIP_KM);
    this.overlayTitle.setText(won ? "ENTREGA\nCONCLUÍDA!" : "O CAMINHÃO\nQUEBROU!");
    this.overlayTitle.setFontSize(won ? 40 : 36);
    this.overlayText.setText(
      `Pontos: ${score}\n` +
        `Recorde: ${best}\n\n` +
        `Raspadas: ${this.nearMisses}\n` +
        `Maior combo: x${this.bestCombo}\n` +
        `Distância: ${km} de ${TRIP_KM} km`
    );
    this.overlayHint.setText("TOQUE PARA JOGAR DE NOVO");
    this.overlay.setVisible(true);
    this.overReadyAt = this.time.now + 800;
  }

  // ---------- rendering ----------

  private project(p: ScreenPoint, camX: number, camY: number, camZ: number): void {
    p.camera.x = -camX;
    p.camera.y = p.world.y - camY;
    p.camera.z = p.world.z - camZ;
    p.screen.scale = CAMERA_DEPTH / p.camera.z;
    p.screen.x = Math.round(WIDTH / 2 + p.screen.scale * p.camera.x * PROJ);
    p.screen.y = Math.round(HORIZON_Y - p.screen.scale * p.camera.y * PROJ);
    p.screen.w = Math.round(p.screen.scale * ROAD_WIDTH * PROJ);
  }

  private render(): void {
    const g = this.road;
    g.clear();
    this.poolIndex = 0;

    const baseSegment = this.findSegment(this.position);
    const basePercent = (this.position % SEG) / SEG;
    const playerSegment = this.findSegment(this.position + PLAYER_Z);
    const playerPercent = ((this.position + PLAYER_Z) % SEG) / SEG;
    const playerY = lerp(playerSegment.p1.world.y, playerSegment.p2.world.y, playerPercent);

    let maxy = HEIGHT;
    let x = 0;
    let dx = -(baseSegment.curve * basePercent);
    const len = this.segments.length;

    for (let n = 0; n < DRAW_DISTANCE; n++) {
      const seg = this.segments[(baseSegment.index + n) % len];
      seg.looped = seg.index < baseSegment.index;
      seg.fog = 1 / Math.pow(Math.E, Math.pow(n / DRAW_DISTANCE, 2) * FOG_DENSITY);
      seg.clip = maxy;
      const camZ = this.position - (seg.looped ? this.trackLength : 0);
      this.project(seg.p1, this.playerX * ROAD_WIDTH - x, playerY + CAMERA_HEIGHT, camZ);
      this.project(seg.p2, this.playerX * ROAD_WIDTH - x - dx, playerY + CAMERA_HEIGHT, camZ);
      x += dx;
      dx += seg.curve;

      if (seg.p1.camera.z <= CAMERA_DEPTH || seg.p2.screen.y >= seg.p1.screen.y || seg.p2.screen.y >= maxy) continue;
      this.drawSegment(g, seg);
      maxy = seg.p2.screen.y;
    }

    // cars bucketed by segment, then sprites drawn far → near
    this.carsBySeg.clear();
    if (this.state !== "title") {
      for (const car of this.cars) {
        const idx = Math.floor(car.z / SEG) % len;
        const list = this.carsBySeg.get(idx);
        if (list) list.push(car);
        else this.carsBySeg.set(idx, [car]);
      }
    }

    for (let n = DRAW_DISTANCE - 1; n > 0; n--) {
      const seg = this.segments[(baseSegment.index + n) % len];
      const fogMix = 1 - seg.fog;
      for (const s of seg.sprites) {
        const scale = seg.p1.screen.scale;
        const sx = seg.p1.screen.x + scale * s.offset * ROAD_WIDTH * PROJ;
        this.drawSprite(s.key, s.worldW, scale, sx, seg.p1.screen.y, seg.clip, n, fogMix, s.flip);
      }
      const cars = this.carsBySeg.get(seg.index);
      if (!cars) continue;
      for (const car of cars) {
        const pct = (car.z % SEG) / SEG;
        const scale = lerp(seg.p1.screen.scale, seg.p2.screen.scale, pct);
        const sx = lerp(seg.p1.screen.x, seg.p2.screen.x, pct) + scale * car.offset * ROAD_WIDTH * PROJ;
        const sy = lerp(seg.p1.screen.y, seg.p2.screen.y, pct);
        const img = this.drawSprite(car.key, car.worldW, scale, sx, sy, seg.clip, n, fogMix, false);
        if (img && car.hit) img.setTint(0xff7070);
      }
    }

    for (let i = this.poolIndex; i < this.spritePool.length; i++) this.spritePool[i].setVisible(false);
  }

  private drawSegment(g: Phaser.GameObjects.Graphics, seg: Segment): void {
    const c = seg.dark ? COLORS.dark : COLORS.light;
    const mix = 1 - seg.fog;
    const x1 = seg.p1.screen.x, y1 = seg.p1.screen.y, w1 = seg.p1.screen.w;
    const x2 = seg.p2.screen.x, y2 = seg.p2.screen.y, w2 = seg.p2.screen.w;
    const r1 = w1 / 10, r2 = w2 / 10;

    g.fillStyle(lerpColor(c.grass, FOG, mix), 1);
    g.fillRect(0, y2, WIDTH, y1 - y2 + 1);

    const quad = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number, dx: number, dy: number, color: number) => {
      g.fillStyle(color, 1);
      g.fillPoints([{ x: ax, y: ay }, { x: bx, y: by }, { x: cx, y: cy }, { x: dx, y: dy }], true);
    };

    const rumble = lerpColor(c.rumble, FOG, mix * 0.8);
    quad(x1 - w1 - r1, y1, x1 - w1, y1, x2 - w2, y2, x2 - w2 - r2, y2, rumble);
    quad(x1 + w1 + r1, y1, x1 + w1, y1, x2 + w2, y2, x2 + w2 + r2, y2, rumble);
    quad(x1 - w1, y1, x1 + w1, y1, x2 + w2, y2, x2 - w2, y2, lerpColor(c.road, FOG, mix));

    if (c.lane >= 0) {
      const l1 = w1 / 34, l2 = w2 / 34;
      const lw1 = (w1 * 2) / LANES, lw2 = (w2 * 2) / LANES;
      const laneColor = lerpColor(c.lane, FOG, mix);
      for (let lane = 1; lane < LANES; lane++) {
        const lx1 = x1 - w1 + lw1 * lane;
        const lx2 = x2 - w2 + lw2 * lane;
        quad(lx1 - l1 / 2, y1, lx1 + l1 / 2, y1, lx2 + l2 / 2, y2, lx2 - l2 / 2, y2, laneColor);
      }
    }
  }

  private drawSprite(
    key: string,
    worldW: number,
    scale: number,
    x: number,
    y: number,
    clip: number,
    n: number,
    fogMix: number,
    flip: boolean
  ): Phaser.GameObjects.Image | null {
    if (scale <= 0 || this.poolIndex >= this.spritePool.length) return null;
    const destW = worldW * ROAD_WIDTH * scale * PROJ;
    if (destW < 1.5 || destW > WIDTH * 3) return null;
    const img = this.spritePool[this.poolIndex++];
    img.setTexture(key).setVisible(true).setFlipX(flip);
    const destH = (destW * img.frame.height) / img.frame.width;
    img.setPosition(x, y).setDisplaySize(destW, destH).setDepth(100 + (DRAW_DISTANCE - n));

    if (clip < y) {
      const visible = clip - (y - destH);
      if (visible <= 0) {
        img.setVisible(false);
        return null;
      }
      img.setCrop(0, 0, img.frame.width, img.frame.height * (visible / destH));
    } else {
      img.setCrop();
    }
    img.setTint(lerpColor(0xffffff, 0x5a2a7a, fogMix));
    img.setAlpha(fogMix > 0.85 ? Math.max(0, (1 - fogMix) / 0.15) : 1);
    return img;
  }

  private updateTruckVisual(time: number, dt: number): void {
    this.lightTimer += dt;
    if (this.lightTimer > 0.14) {
      this.lightTimer = 0;
      this.lightFrame = (this.lightFrame + 1) % 3;
      this.truck.setTexture(`truck-${this.lightFrame}`);
    }
    const speedRatio = this.speed / END_MAX_SPEED;
    const offroad = Math.abs(this.playerX) > 1;
    this.truck.y = TRUCK_Y + Math.sin(time * 0.03) * speedRatio * 1.6 + (offroad ? Phaser.Math.Between(-2, 2) : 0);
    this.truck.rotation = Phaser.Math.Clamp(this.steerVisual * 0.004, -0.06, 0.06);
    this.steerVisual *= 0.85;
    this.truck.setAlpha(this.invuln > 0 && Math.floor(time / 90) % 2 === 0 ? 0.35 : 1);
    this.underglow.setAlpha(0.3 + Math.sin(time * 0.006) * 0.12);
  }

  private updateStreaks(dt: number, speedPercent: number): void {
    const g = this.streakGfx;
    g.clear();
    if (this.state === "play" && speedPercent > 0.55 && Math.random() < (speedPercent - 0.5) * 2.2) {
      const side = Math.random() < 0.5 ? -1 : 1;
      const sx = WIDTH / 2 + side * Phaser.Math.Between(120, 270);
      const sy = Phaser.Math.Between(HORIZON_Y + 60, HEIGHT - 120);
      const dirX = sx - WIDTH / 2;
      const dirY = sy - HORIZON_Y;
      const len = Math.hypot(dirX, dirY);
      const v = 900 + speedPercent * 900;
      this.streaks.push({ x: sx, y: sy, vx: (dirX / len) * v, vy: (dirY / len) * v, life: 0.35 });
    }
    this.streaks = this.streaks.filter((s) => (s.life -= dt) > 0);
    for (const s of this.streaks) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      g.lineStyle(2, 0xbfe9ff, Math.min(1, s.life * 3) * 0.6);
      g.lineBetween(s.x, s.y, s.x - s.vx * 0.04, s.y - s.vy * 0.04);
    }
  }

  private updateHud(): void {
    this.hudScore.setText(`${Math.floor(this.score)}`);
    this.hudSpeed.setText(`${Math.round(this.speed / 100)} km/h`);
    this.hudHp.forEach((c, i) => c.setFillStyle(i < this.hp ? 0xff2d95 : 0x3a2440, 1).setAlpha(i < this.hp ? 1 : 0.5));

    this.hudComboBar.clear();
    if (this.combo > 1) {
      this.hudCombo.setText(`COMBO x${this.combo}`);
      this.hudCombo.setColor(this.combo >= 10 ? "#ff4fd8" : this.combo >= 5 ? "#ffd27a" : "#22e3ff");
      this.hudComboBar.fillStyle(0xffffff, 0.15);
      this.hudComboBar.fillRect(28, 88, 150, 4);
      this.hudComboBar.fillStyle(0x22e3ff, 1);
      this.hudComboBar.fillRect(28, 88, 150 * (this.comboTimer / COMBO_WINDOW), 4);
    } else {
      this.hudCombo.setText(this.combo === 1 ? "COMBO x1" : "");
    }

    const progress = Phaser.Math.Clamp(this.distance / TRIP_DISTANCE, 0, 1);
    const px = 200, pw = 150, py = 98;
    const g = this.hudProgress;
    g.clear();
    g.fillStyle(0xffffff, 0.15);
    g.fillRoundedRect(px, py, pw, 6, 3);
    g.fillStyle(0xff2d95, 1);
    g.fillRoundedRect(px, py, Math.max(6, pw * progress), 6, 3);
    g.fillStyle(0xffd27a, 1);
    g.fillCircle(px + pw * progress, py + 3, 6);
    const remaining = Math.max(0, TRIP_KM - (this.distance / TRIP_DISTANCE) * TRIP_KM);
    this.hudKm.setText(this.state === "play" ? `Osaka: ${remaining.toFixed(1)} km` : "");
  }
}
