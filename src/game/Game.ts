import * as THREE from "three";
import { type CarSpec, makeCar, pickCarSpec } from "./traffic";
import { setBuildingLights } from "./buildings";
import { natureMat, setNatureTime } from "./nature";
import { loadQuality, Post, QUALITY, type Quality, saveQuality } from "./post";
import { animateTruck, disposeTruck, makeTruck, partPoint, type TruckModel } from "./truck";
import { TRUCK, type TruckId, TRUCKS, type TruckSpec, truckStats } from "./trucks";
import { AREAS, cloneLook, colourOf, type Fit, type Garage, loadGarage, lookOf, MAX_STYLE, PALETTES as PART_PALETTES, saveGarage, shapeOf, type Slot, SLOT, slotsOf, styleOf, type TruckLook } from "./garage";
import { CAR_LEN, makeTrain, setTrainLights, type Train } from "./railway";
import { setTextureTime } from "./surfaces";
import { Sfx, type Track as Song } from "./sfx";
import { Workshop } from "./workshop";
import { loadSky, makeEnvironment, makeSky } from "./sky";
import { canPromptInstall, isInstalled, isIOS, onInstallChange, promptInstall } from "../install";
import { loadRetro, RetroFilter, saveRetro } from "./retro";
import { DECK_H, DEPART_S, DEPOT_LAT, LANES, lodChunk, type Chunk, TRAIN_TRACKS, Track, VIADUCT_LAT } from "./track";
import {
  FREE_LANDS,
  FREE_LENGTHS,
  FREE_SEASONS,
  FREE_TIMES,
  FREE_TRAFFIC,
  type FreeSettings,
  freeStage,
  loadBest,
  loadFree,
  loadUnlocked,
  PALETTES,
  type Palette,
  saveBest,
  saveFree,
  saveUnlocked,
  STAGES,
  type Stage,
} from "./stages";

/**
 * Relaxed lane driving in the spirit of the PS1 dekotora games: the truck
 * follows its lane by itself, the player only changes lanes (and picks a
 * cruising gear). Overtaking pays a little, scraping another car costs a
 * little, and every delivery pays the freight into a wallet kept for the
 * future garage.
 */

/** Shown on the title screen so a stale cached page is easy to spot. */
const VERSION = "1.1 · motorista";

/** Stations along the route ribbon: position, kanji, name. */

import { ICON, TIME_ICON } from "./icons";

/** chrome-framed signboard title: brush kanji + latin */
const plate = (jp: string, en: string, cls = "panel-title") => `<div class="${cls}"><span class="jp">${jp}</span><span class="pt-en">${en}</span></div>`;
/** a lit toggle switch */
const sw = (on: boolean) => `<span class="sw${on ? " on" : ""}"><i></i><em>${on ? "SIM" : "NÃO"}</em></span>`;
/** red rubber stamp */
const hanko = (t: string, cls = "") => `<span class="hanko${cls ? ` ${cls}` : ""}">${t}</span>`;

const TRUCK_ICON = `<svg viewBox="0 0 40 22" width="34" height="19"><rect x="1" y="3" width="25" height="13" rx="1.5" fill="#d9dee5" stroke="#15161a" stroke-width="1.6"/><rect x="4" y="5.5" width="19" height="8" fill="#c8202a"/><circle cx="13.5" cy="9.5" r="3" fill="#ffd23f"/><path d="M26 6h7l5 5v5H26z" fill="#f4f3ee" stroke="#15161a" stroke-width="1.6"/><path d="M29 8h3.5l3 3H29z" fill="#3d6f86"/><circle cx="8" cy="17.5" r="3" fill="#15161a"/><circle cx="20" cy="17.5" r="3" fill="#15161a"/><circle cx="33" cy="17.5" r="3" fill="#15161a"/><g fill="#ffd23f"><circle cx="4" cy="2" r="1"/><circle cx="9" cy="2" r="1"/><circle cx="14" cy="2" r="1"/><circle cx="19" cy="2" r="1"/><circle cx="24" cy="2" r="1"/></g></svg>`;

const GAUGE_MAX = 120;
const GAUGE_A0 = -225 + 90; // needle drawn pointing up; 0 km/h at the lower left
const GAUGE_SWEEP = 270;

/** Chrome-ringed analogue speedometer, 0–120 km/h, with a digital readout. */
function speedometerSvg(): string {
  const ticks: string[] = [];
  for (let v = 0; v <= GAUGE_MAX; v += 5) {
    const a = ((-225 + (v / GAUGE_MAX) * GAUGE_SWEEP) * Math.PI) / 180;
    const major = v % 20 === 0;
    const r0 = major ? 38 : 42;
    const c = v >= 100 ? "#ff4a3d" : "#f4efe0";
    ticks.push(`<line x1="${60 + Math.cos(a) * r0}" y1="${60 + Math.sin(a) * r0}" x2="${60 + Math.cos(a) * 47}" y2="${60 + Math.sin(a) * 47}" stroke="${c}" stroke-width="${major ? 2.6 : 1.2}"/>`);
    if (major) ticks.push(`<text x="${60 + Math.cos(a) * 29}" y="${60 + Math.sin(a) * 29 + 3.5}" fill="${c}" font-size="10" text-anchor="middle">${v}</text>`);
  }
  return `<svg viewBox="0 0 120 120">
    <defs>
      <linearGradient id="chr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#9aa3ad"/><stop offset=".55" stop-color="#5d6670"/><stop offset="1" stop-color="#e9edf1"/></linearGradient>
      <radialGradient id="face" cx=".5" cy=".4" r=".65"><stop offset="0" stop-color="#2a2730"/><stop offset="1" stop-color="#0c0b0f"/></radialGradient>
    </defs>
    <circle cx="60" cy="60" r="58" fill="url(#chr)" stroke="#15161a" stroke-width="3"/>
    <circle cx="60" cy="60" r="51" fill="url(#face)"/>
    <path d="M ${60 + Math.cos((15 * Math.PI) / 180) * 47} ${60 + Math.sin((15 * Math.PI) / 180) * 47} A 47 47 0 0 0 ${60 + Math.cos((-15 * Math.PI) / 180) * 47} ${60 + Math.sin((-15 * Math.PI) / 180) * 47}" stroke="#c8202a" stroke-width="5" fill="none" opacity=".55"/>
    ${ticks.join("")}
    <text x="60" y="44" fill="#f2c94c" font-size="8" text-anchor="middle" class="jp">速度</text>
    <g class="needle" transform="rotate(${GAUGE_A0} 60 60)"><path d="M58.4 62 L60 14 L61.6 62 Z" fill="#ff3b2e" stroke="#7a0d0d" stroke-width=".6"/></g>
    <circle cx="60" cy="60" r="7" fill="url(#chr)" stroke="#15161a" stroke-width="1.5"/>
    <rect x="38" y="76" width="44" height="20" rx="4" fill="#120f0a" stroke="#f2c94c" stroke-width="1"/>
    <text x="60" y="91.5" fill="#ffcf4a" font-size="15" text-anchor="middle" class="num">0</text>
    <text x="60" y="106" fill="#f4efe0" font-size="7" text-anchor="middle">km/h</text>
  </svg>`;
}

/** Camera modes cycled by the CÂMERA button / C key. */
const CAMERAS = [
  { id: "chase", label: "ATRÁS" },
  { id: "far", label: "LONGE" },
  { id: "aerial", label: "AÉREA" },
  { id: "side", label: "LATERAL" },
  { id: "front", label: "FRENTE" },
  { id: "orbit", label: "CINEMA" },
  { id: "cab", label: "PARA-CHOQUE" },
] as const;

function loadCamMode(): number {
  try {
    const v = Number(localStorage.getItem("dekotora-cam"));
    return Number.isInteger(v) && v >= 0 && v < CAMERAS.length ? v : 0;
  } catch {
    return 0;
  }
}

const BOUNCE_TIME = 0.55;
const FOLLOW_GAP = 8; // bumper-to-bumper metres kept behind slower traffic
const OVERTAKE_PAY = 120;
const STREAK_WINDOW = 7;
const BUMP_COST = 600;
const WALLET_KEY = "dekotora-wallet";
const STAGE_KEY = "dekotora-stage";
const MAX_CARS = 24;

const GFX_LABEL: Record<Quality, string> = { low: "LEVES", medium: "MÉDIOS", high: "ALTOS", ultra: "ULTRA" };

type State = "title" | "map" | "loading" | "play" | "over";

interface Car {
  mesh: THREE.Group;
  /** braking behind slower traffic (brake lights) */
  slowing: boolean;
  spec: CarSpec;
  s: number;
  lat: number;
  targetLat: number;
  speed: number;
  /** true while the car is behind the truck */
  behind: boolean;
  laneTimer: number;
  wobble: number;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, parent: HTMLElement, html = ""): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  e.className = cls;
  if (html) e.innerHTML = html;
  parent.appendChild(e);
  return e;
}

const yen = (n: number) => `¥${Math.round(n).toLocaleString("pt-BR")}`;

/** Frees the GPU buffers of a scenery group (shared model geometries are left alone). */
function disposeGroup(g: THREE.Object3D): void {
  g.traverse((o) => {
    const inst = o as THREE.InstancedMesh;
    if (inst.isInstancedMesh) {
      inst.dispose();
      return;
    }
    const m = o as THREE.Mesh;
    if (m.isMesh || (o as THREE.Points).isPoints || (o as THREE.LineSegments).isLineSegments) {
      m.geometry.dispose();
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      for (const mat of mats) {
        const mm = mat as THREE.MeshBasicMaterial;
        if (mm.map instanceof THREE.CanvasTexture && !mm.map.userData.shared) mm.map.dispose();
      }
    }
  });
}

export class Game {
  private root: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(70, 9 / 16, 0.4, 5200);
  private sun: THREE.DirectionalLight;
  private sunOffset = new THREE.Vector3(-0.5, 1, 0.42).normalize().multiplyScalar(140);
  /** the truck's headlights, on at night */
  private headlight: THREE.SpotLight;
  private stageIdx = 0;
  private mode: "career" | "free" = "career";
  private free = loadFree();
  /** which road is built right now ("c2" = career stage 3, "f…" = a free drive) */
  private loadedKey = "";
  private screenId = "";
  private screenToken = 0;
  private maxStreak = 0;
  private tripTime = 0;
  private stage: Stage = STAGES[0];
  private palette: Palette = PALETTES.day;
  private unlocked = loadUnlocked();
  private best = loadBest();
  private track!: Track;
  private chunks: Chunk[] = [];
  private land: THREE.Group | null = null;
  private sea: THREE.Mesh | null = null;
  private quality: Quality = loadQuality();
  private post = new Post(QUALITY[this.quality].samples);
  /** automatic resolution scale, lowered when the device cannot keep up */
  private resScale = 1;
  private slowTime = 0;
  private sky: THREE.Group | null = null;
  private envTex: THREE.Texture | null = null;
  private truck!: TruckModel;
  /** Workshop: parts owned and fitted; `trying` is the part previewed in the shop. */
  private garage: Garage = loadGarage();
  /** The truck being driven, or the one on show in the garage. */
  private spec: TruckSpec = TRUCK[this.garage.truck];
  private showing: TruckId = this.garage.truck;
  /** heading of the trailer relative to the tractor, and the last road heading */
  private hitch = 0;
  private lastYaw = 0;
  private shopSlot: Slot = "cab";
  private trying: Fit | null = null;
  private cars: Car[] = [];
  private trains: Train[] = [];
  private hudEl!: HTMLElement;
  /** the trip is frozen behind the pause menu */
  private paused = false;
  private retro = new RetroFilter();
  private retroOn = loadRetro();
  private toggleRetro = () => {};
  private toggleMute = () => {};
  private sfx = new Sfx();
  private rand = Math.random;

  private state: State = "title";
  private s = 40;
  private lane = 1;
  private lat = LANES[1];
  private laneFrom = LANES[1];
  private laneT = 1;
  /** a blocked lane change: the truck leans over and comes back */
  private bounce = 0;
  private bumpDir = 1;
  private latVel = 0;
  /** Driving out of the departure shed, on the road, or pulling into the arrival shed. */
  private phase: "depart" | "road" | "arrive" = "depart";
  private gear = 1;
  private speed = 0;
  private earnedOvertakes = 0;
  private overtakes = 0;
  private streak = 0;
  private streakTimer = 0;
  private bumps = 0;
  private wallet = 0;
  private shake = 0;
  private braking = 0;
  private time = 0;
  private camLat = LANES[1];
  /** Index into CAMERAS, the previous one, and the 0→1 blend between them. */
  private camMode = loadCamMode();
  private camPrev = 0;
  private camBlend = 1;
  private camPose = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 60 };
  private camPose2 = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 60 };
  private touch: { x: number; y: number; id: number } | null = null;

  private hud!: {
    money: HTMLElement;
    wallet: HTMLElement;
    gears: HTMLElement[];
    streak: HTMLElement;
    speed: HTMLElement;
    km: HTMLElement;
    marker: HTMLElement;
    from: HTMLElement;
    to: HTMLElement;
    radio: HTMLElement;
    popups: HTMLElement;
    overlay: HTMLElement;
    overlayBody: HTMLElement;
  };

  private v1 = new THREE.Vector3();
  private needle!: HTMLElement;
  private routeFill!: HTMLElement;

  constructor(root: HTMLElement) {
    this.root = root;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.className = "game-canvas";
    root.appendChild(this.renderer.domElement);
    natureMat.alphaToCoverage = QUALITY[this.quality].samples > 0;

    this.scene.background = null;
    this.scene.fog = new THREE.Fog(0xffffff, 60, 1200);
    this.headlight = new THREE.SpotLight(0xfff0d0, 2600, 150, 0.42, 0.6, 1.6);
    this.scene.add(this.headlight, this.headlight.target);
    this.sun = new THREE.DirectionalLight(0xfff0d2, 5);
    this.sun.castShadow = true;
    const sc = this.sun.shadow.camera;
    sc.left = -52;
    sc.right = 52;
    sc.top = 52;
    sc.bottom = -52;
    sc.near = 10;
    sc.far = 420;
    const sh = QUALITY[this.quality].shadow;
    this.sun.shadow.mapSize.set(sh, sh);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.05;
    this.scene.add(this.sun, this.sun.target);

    this.setTruck(lookOf(this.garage));

    try {
      this.stageIdx = Math.min(this.unlocked - 1, Math.max(0, Number(localStorage.getItem(STAGE_KEY)) || 0));
    } catch {
      this.stageIdx = 0;
    }
    this.loadStage(STAGES[this.stageIdx], `c${this.stageIdx}`);
    for (let i = 0; i < MAX_CARS; i++) this.cars.push(this.spawnCar(null));
    // a Shinkansen overtaking on the near track, local trains coming the other way
    this.trains = [makeTrain("bullet", 1, 1), makeTrain("local", -1, 0)];
    this.trains[0].wait = 4;
    this.trains[1].wait = 12;
    for (const t of this.trains) for (const c of t.cars) this.scene.add(c);
    this.placeInitialTraffic();

    try {
      this.wallet = Number(localStorage.getItem(WALLET_KEY)) || 0;
    } catch {
      this.wallet = 0;
    }

    this.sfx.init();
    this.sfx.onTrack = (t) => this.showSong(t);
    this.buildHud();
    this.bindInput();
    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.showPress();
    onInstallChange(() => this.renderInstall());

    let last = performance.now();
    let before = last;
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      let left = dt;
      while (left > 0) {
        const step = Math.min(left, 1 / 30);
        this.update(step);
        left -= step;
      }
      this.render(dt);
      this.watchSpeed((now - before) / 1000);
      before = now;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // --- setup ----------------------------------------------------------------

  /** Builds the road, scenery, sky and light of a stage (replacing the previous one). */
  private loadStage(stage: Stage, key: string): void {
    this.loadedKey = key;
    this.stage = stage;
    this.palette = PALETTES[this.stage.time];
    const p = this.palette;
    for (const c of this.chunks) {
      this.scene.remove(c.group);
      disposeGroup(c.group);
    }
    if (this.sky) {
      this.scene.remove(this.sky);
      disposeGroup(this.sky);
    }
    if (this.land) {
      this.scene.remove(this.land);
      this.land.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
    }
    if (this.sea) {
      this.scene.remove(this.sea);
      this.sea.geometry.dispose();
    }
    const q = QUALITY[this.quality];
    this.track = new Track(this.stage, q.plants);
    this.chunks = this.track.buildChunks();
    for (const c of this.chunks) this.scene.add(c.group);
    this.land = this.track.buildLand();
    this.scene.add(this.land);
    this.sea = this.track.buildSea();
    if (this.sea) this.scene.add(this.sea);

    const fog = this.scene.fog as THREE.Fog;
    fog.color.setHex(p.haze).multiplyScalar(p.hazeGain);
    fog.near = p.fogStart;
    fog.far = p.fogDepth;
    this.sun.color.setHex(p.sun);
    this.sun.intensity = p.sunPower;
    // the shadow-casting light follows the sun, but never so low that shadows run off the map
    this.sunOffset.set(p.sunDir[0], Math.max(0.3 * Math.hypot(p.sunDir[0], p.sunDir[2]), p.sunDir[1]), p.sunDir[2]).normalize().multiplyScalar(200);
    this.headlight.visible = p.night;
    this.scene.environmentIntensity = p.ambient;
    setBuildingLights(p.night || p.id === "sunset");
    setTrainLights(p.night || p.id === "sunset");
    // the sky photo may still be on its way; it pops in when ready
    const token = ++this.skyToken;
    void loadSky(p.sky).then(() => {
      if (token === this.skyToken) this.buildSky();
    });
    for (const car of this.cars) this.lightCar(car);
    // parked in the departure shed
    this.s = DEPART_S;
    this.lat = this.camLat = DEPOT_LAT;
    this.phase = "depart";
  }

  private skyToken = 0;

  private buildSky(): void {
    const p = this.palette;
    if (this.sky) {
      this.scene.remove(this.sky);
      disposeGroup(this.sky);
    }
    const day = p.id === "day" || p.id === "morning";
    this.sky = makeSky(p, { fujiAngle: day ? 0.75 : 0.4, season: this.stage.season, seed: this.stage.seed, seaAngle: this.track.seaAngle });
    this.scene.add(this.sky);
    this.envTex?.dispose();
    this.envTex = makeEnvironment(this.renderer, p);
    this.scene.environment = this.envTex;
  }

  private lightCar(car: Car): void {
    (car.mesh.userData.lights as ((night: boolean, brake: boolean) => void) | undefined)?.(this.palette.night, car.slowing);
  }

  /** Rebuilds what depends on the graphics level. */
  private applyQuality(): void {
    const q = QUALITY[this.quality];
    this.post.dispose();
    this.post = new Post(q.samples);
    natureMat.alphaToCoverage = q.samples > 0;
    natureMat.needsUpdate = true;
    this.sun.shadow.map?.dispose();
    this.sun.shadow.map = null;
    this.sun.shadow.mapSize.set(q.shadow, q.shadow);
    this.loadStage(this.stage, this.loadedKey);
  }

  private setQuality(q: Quality): void {
    this.quality = q;
    saveQuality(q);
    this.resScale = 1;
    this.applyQuality();
    this.resize();
  }

  /**
   * Keeps the game fluid on weak phones: after a couple of slow seconds the
   * picture is drawn at a lower resolution, and it climbs back when there is
   * room again.
   */
  private watchSpeed(dt: number): void {
    if (this.state !== "play" || this.paused || document.hidden || dt > 0.5) return;
    this.slowTime += dt > 1 / 38 ? dt : dt < 1 / 55 ? -dt * 0.5 : 0;
    this.slowTime = Math.max(-14, this.slowTime);
    if (this.slowTime > 2 && this.resScale > 0.55) {
      this.resScale = Math.max(0.55, this.resScale * 0.85);
      this.slowTime = 0;
      this.resize();
    } else if (this.slowTime <= -14 && this.resScale < 1) {
      this.resScale = Math.min(1, this.resScale * 1.1);
      this.slowTime = 0;
      this.resize();
    }
  }

  private resize(): void {
    const w = this.root.clientWidth || window.innerWidth;
    const h = this.root.clientHeight || window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, QUALITY[this.quality].short / Math.min(w, h)) * this.resScale;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.post.bloom = QUALITY[this.quality].bloom;
    this.post.setSize(this.renderer.domElement.width, this.renderer.domElement.height);
    this.retro.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1 ? 72 : 54;
    this.camera.updateProjectionMatrix();
  }

  private buildHud(): void {
    const hud = el("div", "hud", this.root);
    this.hudEl = hud;
    const top = el("div", "hud-top", hud);
    // lacquered fare chip
    const moneyBox = el("div", "plate fare", top);
    el("span", "plate-tag", moneyBox, "運賃");
    const money = el("div", "score", moneyBox, "¥0");
    const wallet = document.createElement("div");
    // this stage's road: departure, destination and the little truck in between
    const route = el("div", "hud-route", top);
    const ends = el("div", "ends", route);
    const from = el("span", "from", ends);
    const to = el("span", "to", ends);
    const bar = el("div", "bar", route);
    const fill = el("div", "fill", bar);
    const marker = el("div", "marker", bar);
    marker.innerHTML = TRUCK_ICON;
    const pause = el("button", "pause-btn", top);
    pause.setAttribute("aria-label", "Pausa");
    pause.innerHTML = "<i></i><i></i>";
    pause.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.pause();
    });
    const radio = el("div", "hud-radio", hud);
    radio.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.sfx.unlock();
      this.sfx.nextTrack();
    });
    const streak = el("div", "hud-streak", hud);
    const bottom = el("div", "hud-bottom", hud);
    // analogue speedometer
    const gauge = el("div", "gauge", bottom);
    gauge.innerHTML = speedometerSvg();
    // gear lamps tucked under the speedometer
    const gearRow = el("div", "gear-row", gauge);
    const gears = [0, 1, 2].map((g) => el("span", "gear", gearRow, String(g + 1)));
    const needle = gauge.querySelector(".needle") as SVGElement as unknown as HTMLElement;
    const speed = gauge.querySelector(".num") as unknown as HTMLElement;
    // green expressway distance sign
    const km = el("div", "hud-km", bottom);
    const btns = el("div", "hud-btns", bottom);
    const cam = el("button", "round-btn cam", btns);
    cam.innerHTML = `${ICON.camera}<span>CÂMERA</span>`;
    cam.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.cycleCamera();
    });
    const horn = el("button", "round-btn horn", btns);
    horn.innerHTML = `${ICON.horn}<span>BUZINA</span>`;
    horn.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.sfx.horn();
    });
    this.needle = needle;
    this.routeFill = fill;
    const popups = el("div", "popups", hud);
    this.toggleMute = () => {
      this.sfx.unlock();
      this.sfx.setMuted(!this.sfx.muted);
    };
    this.toggleRetro = () => {
      this.retroOn = !this.retroOn;
      saveRetro(this.retroOn);
    };
    const overlay = el("div", "overlay", this.root);
    const overlayBody = el("div", "overlay-body", overlay);
    this.hud = { money, wallet, gears, streak, speed, km, marker, from, to, radio, popups, overlay, overlayBody };
  }

  private bindInput(): void {
    const area = this.root;
    area.addEventListener("pointerdown", (e) => {
      if (this.state === "title" && this.screenId === "press") {
        this.sfx.unlock();
        this.showMain();
        return;
      }
      if (this.inGarage) this.shopSwipe = { x: e.clientX, y: e.clientY, id: e.pointerId };
      if (this.state !== "play" || this.paused) return;
      this.touch = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    area.addEventListener("pointerup", (e) => {
      // workshop: swipe sideways to flip through the shapes
      const sw = this.shopSwipe;
      this.shopSwipe = null;
      if (sw && sw.id === e.pointerId && this.inGarage) {
        const dx = e.clientX - sw.x;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - sw.y) * 1.3) {
          if (this.screenId === "shop") this.shopActions()[dx < 0 ? "s-next" : "s-prev"]?.();
          else this.hud.overlayBody.querySelector<HTMLButtonElement>(`[data-a="${dx < 0 ? "next" : "prev"}"]`)?.click();
        }
        return;
      }
      const t = this.touch;
      this.touch = null;
      if (!t || t.id !== e.pointerId || this.state !== "play" || this.paused) return;
      const dx = e.clientX - t.x;
      const dy = e.clientY - t.y;
      if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx) * 1.3) {
        this.shiftGear(dy < 0 ? 1 : -1);
      } else if (Math.abs(dx) > 30) {
        this.changeLane(dx > 0 ? 1 : -1);
      } else {
        // a simple tap: left or right half of the screen
        this.changeLane(e.clientX < area.clientWidth / 2 ? -1 : 1);
      }
    });
    area.addEventListener("pointercancel", () => (this.touch = null));
    // leaving the app (call, notification, home button) pauses the trip
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && this.state === "play") this.pause();
    });
    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      if (e.key === "f" || e.key === "F") this.toggleRetro();
      if (this.state === "play" && (e.key === "Escape" || e.key === "p" || e.key === "P")) {
        if (this.paused) this.resume();
        else this.pause();
        return;
      }
      if (this.paused) return;
      if (this.state !== "play") {
        if (this.screenId === "press" && (e.key === " " || e.key === "Enter")) this.showMain();
        else if (this.screenId === "trucks" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) this.hud.overlayBody.querySelector<HTMLButtonElement>(`[data-a="${e.key === "ArrowLeft" ? "prev" : "next"}"]`)?.click();
        else if (this.screenId === "shop" && e.key !== "Escape" && e.key !== "Backspace") this.shopKey(e.key);
        else if (e.key === "Escape" || e.key === "Backspace") {
          if (this.screenId === "howto") this.showOptions();
          else if (this.inGarage) this.leaveShop();
          else if (["career", "free", "options"].includes(this.screenId)) this.showMain();
          else if (this.screenId === "main") this.showPress();
        }
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "a") this.changeLane(-1);
      if (e.key === "ArrowRight" || e.key === "d") this.changeLane(1);
      if (e.key === "ArrowUp" || e.key === "w") this.shiftGear(1);
      if (e.key === "ArrowDown" || e.key === "s") this.shiftGear(-1);
      if (e.key === "h" || e.key === "H") this.sfx.horn();
      if (e.key === "r" || e.key === "R") this.sfx.nextTrack();
      if (e.key === "c" || e.key === "C") this.cycleCamera();
    });
  }

  // --- flow -------------------------------------------------------------------
  //
  // Menu screens replace each other with a short slide (see `screen`):
  // press start → main menu → career (stage map) / free mode (trip setup) / options.

  /** Replaces the overlay with a new screen: the old one slides out, the new one slides in. */
  private screen(id: string, classes: string, html: string, actions: Record<string, () => void> = {}, animate = true): void {
    const body = this.hud.overlayBody;
    const ov = this.hud.overlay;
    const token = ++this.screenToken;
    const shown = ov.classList.contains("show") && !ov.classList.contains("closing") && body.childElementCount > 0;
    const apply = () => {
      if (token !== this.screenToken) return;
      this.screenId = id;
      ov.className = `overlay show ${classes}`;
      body.classList.remove("leaving", "entering");
      body.innerHTML = html;
      this.menuButtons(actions);
      if (animate) {
        void body.offsetWidth; // restart the entry animation
        body.classList.add("entering");
      }
      this.renderInstall();
    };
    if (shown && animate) {
      body.classList.add("leaving");
      setTimeout(apply, 170);
    } else apply();
  }

  /** Wires the overlay's `[data-a]` buttons (taps must not reach the driving controls). */
  private menuButtons(actions: Record<string, () => void>): void {
    this.hud.overlayBody.querySelectorAll<HTMLElement>("[data-a]").forEach((b) => {
      b.addEventListener("pointerdown", (e) => e.stopPropagation());
      b.addEventListener("click", () => {
        if (this.hud.overlayBody.classList.contains("leaving")) return;
        this.sfx.unlock();
        this.sfx.click();
        actions[b.dataset.a!]?.();
      });
    });
  }

  /** Back to the menus (from the game or the results). */
  private toMenus(): void {
    this.state = "title";
    this.sfx.menuMusic();
    this.hudEl.classList.add("hidden");
  }

  /** Press start: the logo over the orbiting truck. */
  private showPress(): void {
    this.toMenus();
    this.screen(
      "press",
      "title press",
      `<div class="press-logo">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
        <div class="subtitle">ROTA LENDÁRIA</div>
      </div>
      <div class="press-foot">
        <div class="cta"><span>TOQUE PARA COMEÇAR</span></div>
        <div class="install-slot"></div>
        <div class="version">v${VERSION}</div>
      </div>`,
    );
  }

  private showMain(): void {
    this.toMenus();
    const done = this.best.filter((b) => b > 0).length;
    const st = STAGES[this.stageIdx];
    this.screen(
      "main",
      "title main",
      `<div class="title-top">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
      </div>
      <div class="title-menu">
        <button class="menu-btn mode career" data-a="career">
          <span class="mb-icon">${ICON.cargo}</span>
          <span class="mb-text"><span class="mb-main">CARREIRA</span>
          <span class="mb-sub">${done ? `${done} de ${STAGES.length} etapas · ${st.from[1]} → ${st.to[1]}` : `Tóquio → Osaka em ${STAGES.length} etapas`}</span></span>
          <span class="mb-jp">経歴</span>
        </button>
        <button class="menu-btn mode free" data-a="free">
          <span class="mb-icon">${ICON.wheel}</span>
          <span class="mb-text"><span class="mb-main">MODO LIVRE</span>
          <span class="mb-sub">Paisagem, horário e trânsito</span></span>
          <span class="mb-jp">自由</span>
        </button>
        <button class="menu-btn mode trucks" data-a="trucks">
          <span class="mb-icon">${ICON.truck}</span>
          <span class="mb-text"><span class="mb-main">GARAGEM</span>
          <span class="mb-sub">${this.spec.name} · ${this.garage.trucks.length} de ${TRUCKS.length} caminhões</span></span>
          <span class="mb-jp">車庫</span>
        </button>
        <button class="menu-btn mode shop" data-a="shop">
          <span class="mb-icon">${ICON.wrench}</span>
          <span class="mb-text"><span class="mb-main">OFICINA</span>
          <span class="mb-sub">Peças e pintura · estilo +${styleOf(lookOf(this.garage))}% no frete</span></span>
          <span class="mb-jp">整備</span>
        </button>
        <button class="menu-btn opt-btn" data-a="opt">${ICON.gear}<span class="mb-main">OPÇÕES</span></button>
        <div class="title-foot">
          <span class="wallet-chip">${ICON.yen} ${yen(this.wallet)}</span>
          <span class="version">v${VERSION}</span>
        </div>
      </div>`,
      { career: () => this.showCareer(), free: () => this.showFree(), trucks: () => this.showTrucks(), shop: () => this.showShop(), opt: () => this.showOptions() },
    );
  }

  /** Career: continue, or pick any unlocked stage of the Tōkaidō. */
  private showCareer(): void {
    this.toMenus();
    const st = STAGES[this.stageIdx];
    const fresh = this.unlocked === 1 && !(this.best[0] > 0);
    const cards = STAGES.map((s, i) => {
      const p = PALETTES[s.time];
      const locked = i >= this.unlocked;
      const done = (this.best[i] ?? 0) > 0;
      return `<button class="stage-card t-${p.id}${locked ? " locked" : ""}${i === this.stageIdx ? " current" : ""}" data-a="s${i}">
        <span class="st-num"><b>${i + 1}</b></span>
        <span class="st-body">
          <span class="st-route"><span class="jp">${s.from[0]}</span> → <span class="jp">${s.to[0]}</span></span>
          <span class="st-names">${s.from[1]} → ${s.to[1]} · ${s.km} km</span>
          <span class="st-title">${s.title}</span>
          <span class="st-meta">${TIME_ICON[p.id]} ${p.label} · frete ${yen(s.pay)}${done ? ` · recorde ${yen(this.best[i])}` : ""}</span>
        </span>
        <span class="st-state">${locked ? ICON.lock : done ? hanko("済") : `<span class="st-go">${ICON.play}</span>`}</span>
      </button>`;
    }).join("");
    const actions: Record<string, () => void> = {
      go: () => this.playCareer(this.stageIdx),
      back: () => this.showMain(),
    };
    STAGES.forEach((_, i) => {
      actions[`s${i}`] = () => (i < this.unlocked ? this.playCareer(i) : this.popup("TERMINE A ETAPA ANTERIOR", "crash"));
    });
    this.screen(
      "career",
      "title map",
      `<div class="map-head">
        ${plate("経歴", "CARREIRA", "map-title")}
        <div class="map-sub">Tóquio → Osaka · carteira ${yen(this.wallet)}</div>
      </div>
      <button class="menu-btn primary" data-a="go">
        <span class="mb-main">${ICON.play} ${fresh ? "COMEÇAR" : "CONTINUAR"}</span>
        <span class="mb-sub">Etapa ${this.stageIdx + 1} · ${st.from[1]} → ${st.to[1]}</span>
      </button>
      <div class="stage-list">${cards}</div>
      <button class="menu-btn back" data-a="back"><span class="mb-main">${ICON.back} VOLTAR</span></button>`,
      actions,
    );
    setTimeout(() => this.hud.overlayBody.querySelector(`.stage-card[data-a="s${this.stageIdx}"]`)?.scrollIntoView({ block: "nearest" }), 200);
  }

  /** Free mode: build your own drive. Rows cycle through their values. */
  private showFree(animate = true): void {
    this.toMenus();
    const f = this.free;
    const p = PALETTES[FREE_TIMES[f.time]];
    const row = (key: string, label: string, value: string) =>
      `<button class="opt-row cyc" data-a="${key}"><span class="or-label">${label}</span><b><i>${ICON.chevL}</i> ${value} <i>${ICON.chevR}</i></b></button>`;
    const cycle = (k: keyof FreeSettings, n: number) => () => {
      f[k] = (f[k] + 1) % n;
      saveFree(f);
      this.showFree(false);
    };
    this.screen(
      "free",
      "title sub",
      `<div class="panel wide">
        ${plate("自由", "MODO LIVRE")}
        <div class="panel-sub">Sem frete nem pressa: só a estrada. Toque para trocar.</div>
        ${row("land", "Paisagem", FREE_LANDS[f.land].label)}
        ${row("time", "Horário", `${TIME_ICON[p.id]} ${p.label}`)}
        ${row("season", "Estação", FREE_SEASONS[f.season].label)}
        ${row("traffic", "Trânsito", FREE_TRAFFIC[f.traffic].label)}
        ${row("length", "Distância", `${FREE_LENGTHS[f.length] / 1000} km`)}
        <button class="menu-btn primary" data-a="go"><span class="mb-main">${ICON.play} PARTIR</span></button>
        <button class="menu-btn back" data-a="back"><span class="mb-main">${ICON.back} VOLTAR</span></button>
      </div>`,
      {
        land: cycle("land", FREE_LANDS.length),
        time: cycle("time", FREE_TIMES.length),
        season: cycle("season", FREE_SEASONS.length),
        traffic: cycle("traffic", FREE_TRAFFIC.length),
        length: cycle("length", FREE_LENGTHS.length),
        go: () => this.playFree(),
        back: () => this.showMain(),
      },
      animate,
    );
  }

  // --- workshop -----------------------------------------------------------------

  /**
   * Where the shop camera looks for each part: `a` = angle round the truck
   * (0 = behind, π = in front, π/2 = right-hand side), `r` = distance (0 = the
   * whole truck), `y`/`z` = the point looked at.
   */
  private static TRUCK_VIEW = { a: 2.45, r: 0, y: 2, z: 0, h: 1.4 };
  private static SHOP_VIEW: Record<Slot, { a: number; r: number; y: number; z: number; h?: number }> = {
    cab: { a: 2.55, r: 0, y: 2, z: -1.6 },
    grille: { a: 3.0, r: 7.5, y: 1.8, z: -5.6 },
    headlights: { a: 2.8, r: 7.5, y: 1.8, z: -5.6 },
    fbumper: { a: 2.7, r: 8.5, y: 1.0, z: -6.0, h: 0.6 },
    visor: { a: 2.75, r: 8.5, y: 3.6, z: -5.4 },
    roof: { a: 2.6, r: 9.5, y: 4.2, z: -4.8 },
    mirrors: { a: 2.35, r: 8.5, y: 2.3, z: -5.6 },
    andon: { a: 2.95, r: 9, y: 4.0, z: -5.0 },
    side: { a: 1.62, r: 0, y: 2.8, z: 1.2 },
    guard: { a: 1.75, r: 9, y: 1.0, z: -0.5, h: 0.5 },
    stacks: { a: 1.9, r: 9.5, y: 4.3, z: -3.1, h: 2.4 },
    wheels: { a: 1.7, r: 6.5, y: 0.6, z: -3.4, h: 0.2 },
    flaps: { a: 0.85, r: 7.5, y: 0.6, z: 4.4, h: 0.3 },
    rear: { a: 0.28, r: 11, y: 2.7, z: 5.5 },
    rbumper: { a: 0.45, r: 7.5, y: 0.9, z: 6.0, h: 0.4 },
    tail: { a: 0.22, r: 7, y: 1.0, z: 6.1, h: 0.5 },
    lamps: { a: 0.95, r: 0, y: 2, z: 0 },
    effect: { a: 1.25, r: 0, y: 2, z: 0 },
    neon: { a: 1.25, r: 13, y: 0.6, z: 0 },
    crest: { a: 3.0, r: 5.5, y: 1.85, z: -5.6 },
    fog: { a: 2.85, r: 6.5, y: 0.6, z: -6.1, h: 0.4 },
    poles: { a: 2.6, r: 9.5, y: 2.0, z: -5.7 },
    interior: { a: 2.9, r: 5.2, y: 2.9, z: -5.3, h: 0.5 },
    skin: { a: 1.7, r: 0, y: 2.6, z: 1.2 },
    headboard: { a: 2.5, r: 10.5, y: 4.8, z: -2.5 },
    rail: { a: 1.85, r: 11, y: 4.2, z: 0 },
    fender: { a: 1.5, r: 6.5, y: 0.9, z: 3.4, h: 0.3 },
    tank: { a: 1.65, r: 6, y: 0.9, z: -1.7, h: 0.3 },
    hubs: { a: 1.75, r: 4.6, y: 0.6, z: -3.4, h: 0.15 },
    rearcrown: { a: 0.4, r: 9.5, y: 4.9, z: 5.4 },
    rearsign: { a: 0.2, r: 7.5, y: 4.6, z: 5.4 },
    ladder: { a: 0.5, r: 9.5, y: 2.6, z: 5.6 },
    murallight: { a: 1.25, r: 0, y: 2, z: 0 },
    marker: { a: 1.25, r: 12, y: 0.7, z: 0, h: 0.4 },
    cabinlight: { a: 2.75, r: 6.2, y: 2.8, z: -5.2, h: 0.5 },
  };

  private get inGarage(): boolean {
    return this.screenId === "shop" || this.screenId === "trucks";
  }

  private shopAngle = 0.4;
  /** direction the shape card slides in from on the next redraw */
  private shopSlide: "" | "l" | "r" = "";
  private shopFlash = false;
  private shopSwipe: { x: number; y: number; id: number } | null = null;
  private shopDist = 0;
  private shopLook = new THREE.Vector3();
  /** The workshop interior (built the first time the shop opens). */
  private workshop: Workshop | null = null;
  private preShopFov = 0;

  /** The fit shown on the current part: the preview if any, else what is fitted. */
  private shopFit(): Fit {
    return this.trying ?? lookOf(this.garage)[this.shopSlot];
  }

  /**
   * The workshop, NFSU2-style: one row of arrows per level — area (front, side,
   * rear, lights), the part, its shape — then the colours of that shape.
   */
  private showShop(animate = true): void {
    const def = SLOT[this.shopSlot];
    if (!this.inGarage) {
      this.preShopFov = this.camera.fov;
      this.shopAngle = Game.SHOP_VIEW[this.shopSlot].a + 0.9;
      this.shopDist = 0;
      this.shopLook.set(0, 0, 0);
    }
    this.enterWorkshop();
    this.toMenus();
    const area = AREAS.find((a) => a.id === def.area)!;
    const areaIdx = AREAS.indexOf(area);
    const parts = slotsOf(def.area);
    const partIdx = parts.indexOf(def);
    const fitted = lookOf(this.garage)[this.shopSlot];
    const fit = this.shopFit();
    const shape = shapeOf(this.shopSlot, fit.s)!;
    const shapeIdx = def.shapes.indexOf(shape);
    const owned = this.garage.owned.includes(shape.id);
    const style = styleOf(lookOf(this.garage));
    const palette = PART_PALETTES[def.palette];
    const status = owned
      ? fitted.s === fit.s
        ? `<span class="sh-tag on">INSTALADO</span>`
        : `<span class="sh-tag">${ICON.check} SEU</span>`
      : `<span class="sh-price${shape.price > this.wallet ? " dear" : ""}">${yen(shape.price)}</span>`;
    const colours =
      def.palette === "none"
        ? ""
        : `<div class="shop-colours">
            <span class="sc-label">COR <b>${colourOf(this.shopSlot, fit.c).name}</b></span>
            <div class="sc-row">${palette
              .map((c) => {
                const fill = c.hues ? `linear-gradient(135deg, ${c.hues.join(", ")})` : c.s1 ? `linear-gradient(180deg, ${c.hex} 55%, ${c.s1} 55%)` : c.hex;
                return `<button class="sc${c.id === fit.c ? " on" : ""}" data-a="c-${c.id}" style="background:${fill}" aria-label="${c.name}"></button>`;
              })
              .join("")}</div>
          </div>`;
    const same = fitted.s === fit.s && fitted.c === fit.c;
    let act: string;
    if (same) act = `<button class="big-btn alt" data-a="act" disabled>INSTALADO NO CAMINHÃO</button>`;
    else if (owned) act = `<button class="big-btn" data-a="act">INSTALAR</button>`;
    else if (shape.price <= this.wallet) act = `<button class="big-btn buy" data-a="act">COMPRAR E INSTALAR · ${yen(shape.price)}</button>`;
    else act = `<button class="big-btn alt" data-a="act" disabled>FALTAM ${yen(shape.price - this.wallet)}</button>`;
    const dots = (n: number, k: number) => `<span class="ns-dots">${Array.from({ length: n }, (_, q) => `<i class="${q === k ? "on" : ""}"></i>`).join("")}</span>`;
    const strip = (cls: string, prev: string, next: string, mid: string) =>
      `<div class="nav-strip ${cls}"><button class="chev" data-a="${prev}" aria-label="anterior">${ICON.chevL}</button><div class="ns-mid">${mid}</div><button class="chev" data-a="${next}" aria-label="próximo">${ICON.chevR}</button></div>`;
    const slide = this.shopSlide;
    this.shopSlide = "";
    this.screen(
      "shop",
      "title sub shop",
      `<div class="shop-top">
        <button class="shop-back" data-a="back" aria-label="voltar">${ICON.back}</button>
        <div class="shop-title"><span class="jp">整備工場</span>OFICINA</div>
        <div class="shop-chips">
          <span class="wallet-chip">${ICON.yen} ${yen(this.wallet)}</span>
          <span class="style-chip${this.shopFlash ? " flash" : ""}">${ICON.star} ESTILO +${style}%<i style="width:${(style / MAX_STYLE) * 100}%"></i></span>
        </div>
      </div>
      <div class="shop-panel">
        ${strip("area", "a-prev", "a-next", `<span class="jp">${area.jp}</span><b>${area.label.toUpperCase()}</b>${dots(AREAS.length, areaIdx)}`)}
        ${strip("part", "p-prev", "p-next", `<b>${def.label}</b><span class="ns-n">${partIdx + 1}/${parts.length}</span>`)}
        <div class="shape-card${slide ? ` slide-${slide}` : ""}">
          <button class="chev big" data-a="s-prev" aria-label="formato anterior">${ICON.chevL}</button>
          <div class="sh-mid">
            <div class="sh-name">${shape.name}</div>
            <div class="sh-meta">${status}<span class="sh-style">${shape.style ? `estilo +${shape.style}%` : "de fábrica"}</span></div>
            <div class="sh-desc">${shape.desc}</div>
            <div class="sh-pos"><i style="width:${((shapeIdx + 1) / def.shapes.length) * 100}%"></i></div>
            <div class="sh-n">${shapeIdx + 1} / ${def.shapes.length}</div>
          </div>
          <button class="chev big" data-a="s-next" aria-label="próximo formato">${ICON.chevR}</button>
        </div>
        ${colours}
        ${act}
      </div>`,
      this.shopActions(),
      animate,
    );
    this.shopFlash = false;
    // keep the chosen colour in view (the row is rebuilt on every change)
    setTimeout(() => {
      const row = this.hud.overlayBody.querySelector<HTMLElement>(".sc-row");
      const on = row?.querySelector<HTMLElement>(".sc.on");
      if (row && on) row.scrollLeft = on.offsetLeft - row.offsetLeft - row.clientWidth / 2 + on.offsetWidth / 2;
    }, animate ? 200 : 0);
  }

  private shopActions(): Record<string, () => void> {
    const def = SLOT[this.shopSlot];
    const areaIdx = AREAS.findIndex((a) => a.id === def.area);
    const parts = slotsOf(def.area);
    const step = (n: number, i: number, d: number) => (i + d + n) % n;
    const goSlot = (s: Slot) => {
      this.tryFit(null);
      this.shopSlot = s;
      this.sfx.click();
      navigator.vibrate?.(6);
      this.showShop(false);
    };
    const goShape = (d: number) => {
      const fit = this.shopFit();
      const i = def.shapes.findIndex((p) => p.key === fit.s);
      const next = def.shapes[step(def.shapes.length, i, d)];
      this.shopSlide = d > 0 ? "r" : "l";
      this.tryFit({ s: next.key, c: fit.c });
      this.sfx.click();
      navigator.vibrate?.(6);
      this.showShop(false);
    };
    const a: Record<string, () => void> = {
      back: () => this.leaveShop(),
      act: () => this.shopAct(),
      "a-prev": () => goSlot(slotsOf(AREAS[step(AREAS.length, areaIdx, -1)].id)[0].id),
      "a-next": () => goSlot(slotsOf(AREAS[step(AREAS.length, areaIdx, 1)].id)[0].id),
      "p-prev": () => goSlot(parts[step(parts.length, parts.indexOf(def), -1)].id),
      "p-next": () => goSlot(parts[step(parts.length, parts.indexOf(def), 1)].id),
      "s-prev": () => goShape(-1),
      "s-next": () => goShape(1),
    };
    for (const c of PART_PALETTES[def.palette]) {
      a[`c-${c.id}`] = () => {
        this.tryFit({ s: this.shopFit().s, c: c.id });
        this.showShop(false);
      };
    }
    return a;
  }

  /** Keyboard in the shop: ←/→ shape, ↑/↓ part, Enter installs. */
  private shopKey(k: string): void {
    const map: Record<string, string> = { ArrowLeft: "s-prev", ArrowRight: "s-next", ArrowUp: "p-prev", ArrowDown: "p-next", Enter: "act", q: "a-prev", e: "a-next" };
    const act = map[k];
    if (act) this.shopActions()[act]?.();
  }

  /** Shows a fit on the current part without buying it (null: back to what is fitted). */
  private tryFit(fit: Fit | null): void {
    const fitted = lookOf(this.garage)[this.shopSlot];
    if (fit && fit.s === fitted.s && fit.c === fitted.c) fit = null;
    if (fit === this.trying || (fit && this.trying && fit.s === this.trying.s && fit.c === this.trying.c)) return;
    this.trying = fit;
    const look = cloneLook(lookOf(this.garage));
    if (fit) look[this.shopSlot] = { ...fit };
    this.setTruck(look);
  }

  private shopAct(): void {
    const fit = this.trying;
    if (!fit) return;
    const shape = shapeOf(this.shopSlot, fit.s)!;
    if (!this.garage.owned.includes(shape.id)) {
      if (shape.price > this.wallet) return;
      this.wallet -= shape.price;
      try {
        localStorage.setItem(WALLET_KEY, String(this.wallet));
      } catch {
        /* storage unavailable */
      }
      this.garage.owned.push(shape.id);
    }
    this.sfx.horn();
    lookOf(this.garage)[this.shopSlot] = { ...fit };
    saveGarage(this.garage);
    this.trying = null;
    this.shopFlash = true;
    this.showShop(false);
    navigator.vibrate?.([20, 40, 20]);
  }

  private enterWorkshop(): void {
    this.workshop ??= new Workshop();
    this.workshop.environment(this.renderer);
  }

  /** The garage: walk along the trucks, buy one, take one out. */
  private showTrucks(animate = true): void {
    if (!this.inGarage) {
      this.preShopFov = this.camera.fov;
      this.shopAngle = Game.TRUCK_VIEW.a + 1.1;
      this.shopDist = 0;
      this.shopLook.set(0, 0, 0);
    }
    this.enterWorkshop();
    this.toMenus();
    const t = TRUCK[this.showing];
    const idx = TRUCKS.indexOf(t);
    const owned = this.garage.trucks.includes(t.id);
    const inUse = this.garage.truck === t.id;
    const status = inUse ? `<span class="sh-tag on">EM USO</span>` : owned ? `<span class="sh-tag">${ICON.check} SEU</span>` : `<span class="sh-price${t.price > this.wallet ? " dear" : ""}">${yen(t.price)}</span>`;
    const act = inUse
      ? ""
      : owned
        ? `<button class="big-btn" data-a="act">USAR ESTE</button>`
        : t.price <= this.wallet
          ? `<button class="big-btn buy" data-a="act">COMPRAR · ${yen(t.price)}</button>`
          : `<button class="big-btn alt" data-a="act" disabled>FALTAM ${yen(t.price - this.wallet)}</button>`;
    const bars = truckStats(t)
      .map((b) => `<div class="tk-stat"><span>${b.label}</span><i><u style="width:${Math.round(b.v * 100)}%"></u></i><b>${b.text}</b></div>`)
      .join("");
    const slide = this.shopSlide;
    this.shopSlide = "";
    const go = (d: number) => () => {
      this.showing = TRUCKS[(idx + d + TRUCKS.length) % TRUCKS.length].id;
      this.shopSlide = d > 0 ? "r" : "l";
      this.sfx.click();
      navigator.vibrate?.(6);
      this.setTruck(lookOf(this.garage, this.showing), this.showing);
      this.showTrucks(false);
    };
    this.screen(
      "trucks",
      "title sub shop trucks",
      `<div class="shop-top">
        <button class="shop-back" data-a="back" aria-label="voltar">${ICON.back}</button>
        <div class="shop-title"><span class="jp">車庫</span>GARAGEM</div>
        <div class="shop-chips"><span class="wallet-chip">${ICON.yen} ${yen(this.wallet)}</span></div>
      </div>
      <div class="shop-panel">
        <div class="shape-card tk-card${slide ? ` slide-${slide}` : ""}">
          <button class="chev big" data-a="prev" aria-label="caminhão anterior">${ICON.chevL}</button>
          <div class="sh-mid">
            <div class="tk-jp">${t.jp}</div>
            <div class="sh-name">${t.name}</div>
            <div class="sh-meta">${status}<span class="sh-style">${t.kind}</span></div>
            <div class="sh-desc">${t.desc}</div>
            <div class="sh-n">${idx + 1} / ${TRUCKS.length}</div>
          </div>
          <button class="chev big" data-a="next" aria-label="próximo caminhão">${ICON.chevR}</button>
        </div>
        <div class="tk-stats">${bars}</div>
        ${act}
        ${owned ? `<button class="big-btn alt tk-tune" data-a="tune">${ICON.wrench} ENFEITAR NA OFICINA</button>` : ""}
      </div>`,
      {
        back: () => this.leaveShop(),
        prev: go(-1),
        next: go(1),
        act: () => this.takeTruck(),
        tune: () => {
          this.takeTruck(false);
          this.showShop();
        },
      },
      animate,
    );
  }

  /** Buys the truck on show if needed and makes it the one to drive. */
  private takeTruck(redraw = true): void {
    const t = TRUCK[this.showing];
    if (!this.garage.trucks.includes(t.id)) {
      if (t.price > this.wallet) return;
      this.wallet -= t.price;
      try {
        localStorage.setItem(WALLET_KEY, String(this.wallet));
      } catch {
        /* storage unavailable */
      }
      this.garage.trucks.push(t.id);
      navigator.vibrate?.([20, 40, 20]);
    }
    if (this.garage.truck !== t.id) this.sfx.horn();
    this.garage.truck = t.id;
    saveGarage(this.garage);
    if (redraw) this.showTrucks(false);
  }

  /** Spins the wheels and lets a semi-trailer swing in behind the tractor. */
  private rollTruck(truck: TruckModel, dt: number): void {
    for (const w of truck.wheels) w.rotation.x -= (this.speed * dt) / (w.userData.radius as number);
    const yaw = truck.group.rotation.y;
    const turn = Math.atan2(Math.sin(yaw - this.lastYaw), Math.cos(yaw - this.lastYaw));
    this.lastYaw = yaw;
    if (!truck.trailer) return;
    // the trailer keeps its heading and is drawn back into line as it is pulled along
    this.hitch = Math.max(-0.5, Math.min(0.5, this.hitch - turn));
    this.hitch *= Math.exp((-this.speed * dt) / 6.5);
    truck.trailer.rotation.y = this.hitch;
  }

  private leaveShop(): void {
    this.tryFit(null);
    if (this.showing !== this.garage.truck || this.spec.id !== this.garage.truck) {
      this.showing = this.garage.truck;
      this.setTruck(lookOf(this.garage));
    }
    if (this.preShopFov) {
      this.camera.fov = this.preShopFov;
      this.camera.updateProjectionMatrix();
    }
    this.showMain();
  }

  private showOptions(animate = true): void {
    this.screen(
      "options",
      "title sub",
      `<div class="panel">
        ${plate("設定", "OPÇÕES")}
        <button class="opt-row" data-a="sound"><span class="or-ico">${this.sfx.muted ? ICON.soundOff : ICON.soundOn}</span><span class="or-label">Som e música</span>${sw(!this.sfx.muted)}</button>
        <button class="opt-row" data-a="retro"><span class="or-ico">${ICON.tv}</span><span class="or-label">Filtro PS1 <small>imagem de TV antiga</small></span>${sw(this.retroOn)}</button>
        <button class="opt-row cyc" data-a="gfx"><span class="or-ico">${ICON.star}</span><span class="or-label">Gráficos <small>menos = mais rápido</small></span><b><i>${ICON.chevL}</i> ${GFX_LABEL[this.quality]} <i>${ICON.chevR}</i></b></button>
        <button class="opt-row" data-a="howto"><span class="or-ico">${ICON.help}</span><span class="or-label">Como jogar</span><span class="or-go">${ICON.chevR}</span></button>
        <div class="opt-credits">Músicas: PeriTune (CC BY 4.0) · 音楽：魔王魂<br>Fotos: ambientCG e Poly Haven (CC0)<br>Motorista: Microsoft Rocketbox (MIT)</div>
        <div class="install-slot"></div>
        <button class="menu-btn back" data-a="back"><span class="mb-main">${ICON.back} VOLTAR</span></button>
      </div>`,
      {
        sound: () => {
          this.toggleMute();
          this.showOptions(false);
        },
        retro: () => {
          this.toggleRetro();
          this.showOptions(false);
        },
        gfx: () => {
          const all = Object.keys(GFX_LABEL) as Quality[];
          this.setQuality(all[(all.indexOf(this.quality) + 1) % all.length]);
          this.showOptions(false);
        },
        howto: () => this.showHowTo(),
        back: () => this.showMain(),
      },
      animate,
    );
  }

  private showHowTo(): void {
    this.screen(
      "howto",
      "title sub",
      `<div class="panel">
        ${plate("遊び方", "COMO JOGAR")}
        <ul class="howto">
          <li>${ICON.lanes}<span><b>Toque</b> à esquerda ou à direita da tela (ou deslize) para trocar de faixa</span></li>
          <li>${ICON.gears}<span><b>Deslize</b> para cima ou para baixo para mudar a marcha</span></li>
          <li>${ICON.truck}<span>O caminhão segue a faixa e freia sozinho atrás dos carros</span></li>
          <li>${ICON.cargo}<span><b>Carreira:</b> entregue a carga de cada etapa; ultrapassagens seguidas rendem um extra e raspar em outro carro custa a lataria</span></li>
          <li>${ICON.wheel}<span><b>Modo livre:</b> monte a viagem que quiser e só aproveite a estrada</span></li>
          <li>${ICON.pause}<span>O botão de pausa, no canto de cima, abre som, filtro, reiniciar e menu</span></li>
          <li>${ICON.gear}<span>No teclado: setas, C (câmera), H (buzina), R (rádio), F (filtro), Esc ou P (pausa)</span></li>
        </ul>
        <button class="menu-btn back" data-a="back"><span class="mb-main">${ICON.back} VOLTAR</span></button>
      </div>`,
      { back: () => this.showOptions() },
    );
  }

  /** An install button (Chrome) or a hint for Safari on the iPhone, where the screen has a slot for it. */
  private renderInstall(): void {
    const slot = this.hud.overlayBody.querySelector<HTMLElement>(".install-slot");
    if (!slot) return;
    if (isInstalled()) slot.innerHTML = "";
    else if (canPromptInstall()) {
      slot.innerHTML = `<button class="install-btn">${ICON.install} INSTALAR O JOGO</button>`;
      const b = slot.querySelector("button")!;
      b.addEventListener("pointerdown", (e) => e.stopPropagation());
      b.addEventListener("click", () => void promptInstall());
    } else if (isIOS()) {
      slot.innerHTML = `<div class="install-hint">Para instalar no iPhone: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b></div>`;
    } else slot.innerHTML = "";
  }

  private playCareer(i: number): void {
    this.mode = "career";
    this.stageIdx = i;
    try {
      localStorage.setItem(STAGE_KEY, String(i));
    } catch {
      /* storage unavailable */
    }
    const st = STAGES[i];
    this.drive(`c${i}`, st, `<span class="shield"><b>${i + 1}</b></span> ETAPA ${i + 1}`, st.title, `<span class="jp">${st.from[0]}</span> → <span class="jp">${st.to[0]}</span>`, `${ICON.cargo} Carga: ${st.cargo}`);
  }

  private playFree(): void {
    this.mode = "free";
    const st = freeStage(this.free);
    const p = PALETTES[st.time];
    this.drive(`f${st.seed}`, st, `${ICON.wheel} MODO LIVRE`, FREE_LANDS[this.free.land].label, `<span class="jp">自由</span>`, `${TIME_ICON[p.id]} ${p.label} · ${FREE_SEASONS[this.free.season].label} · ${st.km} km`);
  }

  /** Intro card with racing stripes; builds the road if it is not the one already loaded, then drives off. */
  private drive(key: string, st: Stage, head: string, title: string, route: string, line: string): void {
    this.state = "loading";
    this.screen(
      "intro",
      "intro",
      `<div class="stage-intro">
        <div class="stripes"><i></i><i></i><i></i></div>
        <div class="st-n">${head}</div>
        <div class="st-r">${route}</div>
        <div class="st-t">${title}</div>
        <div class="st-l">${line}</div>
        <div class="loading-line">CARREGANDO…</div>
      </div>`,
    );
    const t0 = performance.now();
    setTimeout(() => {
      if (key !== this.loadedKey) this.loadStage(st, key);
      // keep the card up long enough to be read
      setTimeout(() => this.start(), Math.max(250, 1700 - (performance.now() - t0)));
    }, 750);
  }

  private start(): void {
    this.state = "play";
    this.sfx.unlock();
    this.sfx.startRadio();
    // fade the intro card away
    this.screenToken++;
    this.screenId = "";
    const ov = this.hud.overlay;
    ov.classList.add("closing");
    setTimeout(() => {
      if (this.state === "play") ov.className = "overlay";
    }, 450);
    this.hudEl.classList.remove("hidden", "ended");
    this.hudEl.classList.add("intro");
    this.hudEl.classList.toggle("free", this.mode === "free");
    this.paused = false;
    this.hud.from.innerHTML = `<b class="jp">${this.stage.from[0]}</b>${this.stage.from[1]}`;
    this.hud.to.innerHTML = `${this.stage.to[1]}<b class="jp">${this.stage.to[0]}</b>`;
    this.s = DEPART_S;
    this.phase = "depart";
    this.lane = 3;
    this.lat = this.laneFrom = this.camLat = DEPOT_LAT;
    this.laneT = 1;
    this.bounce = 0;
    this.gear = 1;
    this.speed = 0;
    this.earnedOvertakes = 0;
    this.overtakes = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.streakTimer = 0;
    this.bumps = 0;
    this.tripTime = 0;
    this.placeInitialTraffic();
    this.paintGears();
    this.sfx.startEngine();
    const st = this.stage;
    if (this.mode === "career") {
      this.popup(`ETAPA ${this.stageIdx + 1} · ${st.from[1]} → ${st.to[1]}`, "gear");
      setTimeout(() => this.state === "play" && this.popup(`CARGA: ${st.cargo.toUpperCase()}`, "near"), 1400);
    } else {
      this.popup(`MODO LIVRE · ${FREE_LANDS[this.free.land].label.toUpperCase()}`, "gear");
    }
    this.tutorial();
  }

  /** First drive ever: a few hints on the controls. */
  private tutorial(): void {
    try {
      if (localStorage.getItem("dekotora-tutorial")) return;
      localStorage.setItem("dekotora-tutorial", "1");
    } catch {
      return;
    }
    const tips = [
      `${ICON.lanes} TOQUE À ESQUERDA OU À DIREITA DA TELA PARA TROCAR DE FAIXA`,
      `${ICON.gears} DESLIZE PARA CIMA OU PARA BAIXO PARA MUDAR A MARCHA`,
      `${ICON.camera} CÂMERA TROCA O ÂNGULO · BOA VIAGEM!`,
    ];
    const box = el("div", "tutorial", this.hudEl);
    tips.forEach((t, k) =>
      setTimeout(() => {
        box.innerHTML = t;
        box.classList.add("show");
      }, 3000 + k * 4200),
    );
    setTimeout(() => box.remove(), 3000 + tips.length * 4200);
  }

  /** Freezes the trip behind a small menu (button, Esc/P, or leaving the app). */
  private pause(): void {
    if (this.state !== "play" || this.paused) return;
    this.paused = true;
    this.touch = null;
    this.sfx.pause(true);
    this.hudEl.classList.add("paused");
    this.showPause(true);
  }

  private showPause(animate: boolean): void {
    const st = this.stage;
    const left = Math.max(0, ((this.track.trip - this.s) / this.track.trip) * st.km);
    this.screen(
      "pause",
      "pause",
      `<div class="panel pause-panel sign">
        <div class="sign-head"><span class="jp">休憩</span><span class="sign-en"><b>PAUSA</b><small>ÁREA DE DESCANSO</small></span></div>
        <div class="sign-picto">${ICON.cup}${ICON.fuel}${ICON.parking}</div>
        <div class="sign-dest"><span>${this.mode === "career" ? `Etapa ${this.stageIdx + 1} · ` : ""}<span class="jp">${st.to[0]}</span> ${st.to[1]}</span><b>${left.toFixed(1)} km</b></div>
        <button class="menu-btn primary" data-a="resume"><span class="mb-main">${ICON.play} CONTINUAR</span></button>
        <button class="opt-row" data-a="sound"><span class="or-ico">${this.sfx.muted ? ICON.soundOff : ICON.soundOn}</span><span class="or-label">Som e música</span>${sw(!this.sfx.muted)}</button>
        <button class="opt-row" data-a="retro"><span class="or-ico">${ICON.tv}</span><span class="or-label">Filtro PS1</span>${sw(this.retroOn)}</button>
        <div class="pause-row">
          <button class="menu-btn" data-a="restart"><span class="mb-main">${ICON.restart} REINICIAR</span></button>
          <button class="menu-btn" data-a="quit"><span class="mb-main">${ICON.torii} MENU</span></button>
        </div>
      </div>`,
      {
        resume: () => this.resume(),
        sound: () => {
          this.toggleMute();
          this.showPause(false);
        },
        retro: () => {
          this.toggleRetro();
          this.showPause(false);
        },
        restart: () => this.leaveTrip(() => (this.mode === "career" ? this.playCareer(this.stageIdx) : this.playFree())),
        quit: () => this.leaveTrip(() => this.showMain()),
      },
      animate,
    );
  }

  private resume(): void {
    if (!this.paused) return;
    this.paused = false;
    this.sfx.pause(false);
    this.hudEl.classList.remove("paused");
    this.screenToken++;
    this.screenId = "";
    const ov = this.hud.overlay;
    ov.classList.add("closing");
    setTimeout(() => {
      if (this.state === "play" && !this.paused) ov.className = "overlay";
    }, 300);
  }

  /** Abandons the trip from the pause menu: the truck goes back to the depot it left. */
  private leaveTrip(next: () => void): void {
    this.paused = false;
    this.sfx.pause(false);
    this.sfx.stopEngine();
    this.hudEl.classList.remove("paused");
    this.state = "over";
    this.s = DEPART_S;
    this.lat = this.laneFrom = this.camLat = DEPOT_LAT;
    this.speed = 0;
    this.latVel = 0;
    this.phase = "depart";
    next();
  }

  private freight(): number {
    return Math.round((Math.round(Math.min(1, this.s / this.track.trip) * this.stage.pay)) * this.spec.pay / 100) * 100;
  }

  /** Extra freight for a flashy truck (career only: free mode pays nothing). */
  private styleBonus(): number {
    return this.mode === "career" ? Math.round((this.freight() * styleOf(lookOf(this.garage))) / 100) : 0;
  }

  private earnings(): number {
    return Math.max(0, this.freight() + this.styleBonus() + this.earnedOvertakes - this.bumps * BUMP_COST);
  }

  /** Builds the dekotora with the given parts and swaps it into the scene. */
  private setTruck(look: TruckLook, id: TruckId = this.garage.truck): void {
    this.spec = TRUCK[id];
    const old = this.truck as TruckModel | undefined;
    const t = makeTruck(look, this.spec);
    t.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && !m.userData.noShadow && !(m.material as THREE.Material).transparent) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    if (old) {
      t.group.position.copy(old.group.position);
      t.group.rotation.copy(old.group.rotation);
      (old.group.parent ?? this.scene).add(t.group);
      old.group.removeFromParent();
      disposeTruck(old);
    } else this.scene.add(t.group);
    this.truck = t;
  }

  private end(): void {
    this.state = "over";
    this.touch = null;
    this.sfx.stopEngine();
    this.sfx.menuMusic();
    this.hudEl.classList.add("ended");
    if (this.mode === "free") this.endFree();
    else this.endCareer();
  }

  private endFree(): void {
    const st = this.stage;
    const min = Math.floor(this.tripTime / 60);
    const sec = Math.floor(this.tripTime % 60);
    this.screen(
      "over",
      "over",
      `<div class="over-title win">VIAGEM CONCLUÍDA!</div>
      <div class="slip">
      <div class="slip-head"><span class="jp">走行記録</span><b>DIÁRIO DE BORDO</b></div>
      <div class="sub-title">Modo livre · ${FREE_LANDS[this.free.land].label} · ${st.km} km</div>
      ${hanko("無事", "big")}
      <div class="stats">
        <div><span>Tempo de viagem</span><b>${min}:${String(sec).padStart(2, "0")}</b></div>
        <div><span>Ultrapassagens</span><b>${this.overtakes}</b></div>
        <div><span>Maior sequência</span><b>×${Math.max(1, this.maxStreak)}</b></div>
        <div class="${this.bumps ? "neg" : ""}"><span>Raspadas</span><b>${this.bumps}</b></div>
      </div>
      </div>
      <div class="rec">NO MODO LIVRE O DINHEIRO NÃO VAI PARA A CARTEIRA</div>
      <div class="over-btns">
        <button class="big-btn" data-a="again">${ICON.play} DE NOVO</button>
        <button class="big-btn alt" data-a="setup">${ICON.gear} AJUSTAR</button>
        <button class="big-btn alt" data-a="menu">${ICON.torii} MENU</button>
      </div>`,
      { again: () => this.playFree(), setup: () => this.showFree(), menu: () => this.showMain() },
    );
  }

  private endCareer(): void {
    const total = this.earnings();
    this.wallet += total;
    try {
      localStorage.setItem(WALLET_KEY, String(this.wallet));
    } catch {
      /* storage unavailable */
    }
    const i = this.stageIdx;
    const record = total > (this.best[i] ?? 0);
    if (record) {
      this.best[i] = total;
      saveBest(this.best);
    }
    const opened = i + 2 > this.unlocked && i + 1 < STAGES.length;
    if (opened) {
      this.unlocked = i + 2;
      saveUnlocked(this.unlocked);
    }
    const last = i === STAGES.length - 1;
    const st = this.stage;
    this.screen(
      "over",
      "over",
      `<div class="over-title win">${last ? "ROTA COMPLETA!" : "ENTREGA CONCLUÍDA!"}</div>
      <div class="slip">
      <div class="slip-head"><span class="jp">運送伝票</span><b>RECIBO DE ENTREGA</b></div>
      <div class="sub-title">Etapa ${i + 1} · ${st.from[1]} → ${st.to[1]} · ${st.km} km</div>
      ${hanko(last ? "完走" : "完了", "big")}
      <div class="stats">
        <div><span>Frete (${st.cargo})</span><b>${yen(this.freight())}</b></div>
        ${this.styleBonus() ? `<div><span>Estilo do caminhão (+${styleOf(lookOf(this.garage))}%)</span><b>+${yen(this.styleBonus())}</b></div>` : ""}
        <div><span>Ultrapassagens (${this.overtakes})</span><b>+${yen(this.earnedOvertakes)}</b></div>
        ${this.bumps ? `<div class="neg"><span>Lataria (${this.bumps})</span><b>−${yen(this.bumps * BUMP_COST)}</b></div>` : ""}
        <div class="sum"><span>Total da viagem</span><b>${yen(total)}</b></div>
      </div>
      </div>
      <div class="final">${ICON.yen}${yen(this.wallet)}</div>
      <div class="rec">NA CARTEIRA${record ? " · NOVO RECORDE DA ETAPA" : ""}</div>
      ${opened ? `<div class="unlock">ETAPA ${i + 2} LIBERADA: ${STAGES[i + 1].title.toUpperCase()}</div>` : ""}
      ${last ? `<div class="unlock">Você levou a carga de Tóquio a Osaka. Uma lenda do Tōkaidō!</div>` : ""}
      <div class="over-btns">
        ${last ? "" : `<button class="big-btn" data-a="next">PRÓXIMA ETAPA ${ICON.next}</button>`}
        <button class="big-btn alt" data-a="again">${ICON.restart} REPETIR</button>
        <button class="big-btn alt" data-a="map">${ICON.route} ETAPAS</button>
      </div>`,
      { next: () => this.playCareer(i + 1), again: () => this.playCareer(i), map: () => this.showCareer() },
    );
    if (!last) {
      this.stageIdx = Math.min(this.unlocked - 1, i + 1);
      try {
        localStorage.setItem(STAGE_KEY, String(this.stageIdx));
      } catch {
        /* storage unavailable */
      }
    }
    this.hud.wallet.innerHTML = `<span class="jp">財布</span> CARTEIRA ${yen(this.wallet)}`;
  }

  // --- controls -----------------------------------------------------------------

  private changeLane(dir: number): void {
    if (this.phase !== "road" || this.laneT < 0.65 || this.bounce > 0) return;
    const next = this.lane + dir;
    if (next < 0 || next >= LANES.length) return;
    // is there a car alongside in that lane?
    const blocker = this.cars.find((c) => {
      if (c.s < -9000) return false;
      const reach = (this.spec.length + c.spec.length) / 2 + 1.2;
      return Math.abs(c.lat - LANES[next]) < 2.2 && Math.abs(c.s - this.s) < reach;
    });
    if (blocker) {
      // lean over, scrape, come back
      this.bounce = BOUNCE_TIME;
      this.bumpDir = dir;
      this.bumpInto(blocker, LANES[next]);
      return;
    }
    this.laneFrom = this.lat;
    this.lane = next;
    this.laneT = 0;
    this.sfx.laneChange();
    navigator.vibrate?.(8);
  }

  private shiftGear(dir: number): void {
    const g = Math.max(0, Math.min(this.spec.gears.length - 1, this.gear + dir));
    if (g === this.gear) return;
    this.gear = g;
    this.paintGears();
    navigator.vibrate?.(14);
    this.popup(`MARCHA ${g + 1} · ${Math.round(this.spec.gears[g] * 3.6)} km/h`, "gear");
  }

  private paintGears(): void {
    this.hud.gears.forEach((e, i) => e.classList.toggle("on", i === this.gear));
  }

  private bumpInto(car: Car, towards: number): void {
    this.bumps++;
    this.streak = 0;
    this.streakTimer = 0;
    this.shake = 0.35;
    car.wobble = 0.6 * Math.sign(towards - this.lat || 1);
    this.sfx.bump();
    navigator.vibrate?.(60);
    this.popup(`LATARIA −${yen(BUMP_COST)}`, "crash");
  }

  // --- traffic ----------------------------------------------------------------

  private spawnCar(car: Car | null): Car {
    const spec = pickCarSpec(this.rand());
    const color = spec.colors[Math.floor(this.rand() * spec.colors.length)];
    if (car) this.scene.remove(car.mesh);
    const mesh = makeCar(spec, color);
    mesh.rotation.order = "YXZ";
    this.scene.add(mesh);
    const fresh: Car = {
      mesh,
      slowing: false,
      spec,
      s: -9999,
      lat: 0,
      targetLat: 0,
      speed: spec.speed[0] + this.rand() * (spec.speed[1] - spec.speed[0]),
      behind: false,
      laneTimer: 4 + this.rand() * 8,
      wobble: 0,
    };
    this.lightCar(fresh);
    return fresh;
  }

  /** Lane free of other cars (and of the truck) around s? */
  private laneFree(lat: number, s: number, gap: number, self?: Car): boolean {
    if (Math.abs(this.lat - lat) < 2.2 && Math.abs(this.s - s) < gap + this.spec.length / 2) return false;
    if (this.laneT < 1 && Math.abs(LANES[this.lane] - lat) < 1 && Math.abs(this.s - s) < gap + this.spec.length / 2) return false;
    return !this.cars.some((o) => o !== self && o.s > -9000 && Math.abs(o.targetLat - lat) < 1 && Math.abs(o.s - s) < gap);
  }

  private placeCar(car: Car, s: number): void {
    for (let tries = 0; tries < 6; tries++) {
      const lat = LANES[Math.floor(this.rand() * LANES.length)];
      if (this.laneFree(lat, s, 28, car)) {
        car.s = s;
        car.lat = car.targetLat = lat;
        car.behind = false;
        car.wobble = 0;
        return;
      }
    }
    car.s = -9999;
  }

  private placeInitialTraffic(): void {
    for (let i = 0; i < this.cars.length; i++) {
      this.cars[i] = this.spawnCar(this.cars[i]);
      this.cars[i].s = -9999;
    }
    let s = this.s + 80;
    for (const car of this.cars) {
      this.placeCar(car, s);
      s += 35 + this.rand() * 30;
    }
  }

  private activeCars(): number {
    const [a, b] = this.stage.traffic;
    return Math.min(MAX_CARS, Math.round(a + (b - a) * Math.min(1, this.s / this.track.trip)));
  }

  private updateTraffic(dt: number): void {
    const active = this.activeCars();
    const truckLat = this.lat;
    this.cars.forEach((car, idx) => {
      const rel = car.s - this.s;
      if (car.s < -9000 || rel < -70 || rel > 800) {
        if (idx >= active) {
          car.s = -9999;
          car.mesh.visible = false;
          return;
        }
        const fresh = this.spawnCar(car);
        this.cars[idx] = fresh;
        this.placeCar(fresh, this.s + 280 + this.rand() * 300);
        return;
      }
      car.mesh.visible = true;
      // keep a safe gap behind slower cars and behind the truck
      let speed = car.speed;
      for (const o of this.cars) {
        if (o === car || o.s < -9000) continue;
        const d = o.s - car.s;
        if (d > 0 && d < 22 && Math.abs(o.lat - car.lat) < 2.2) speed = Math.min(speed, o.speed * 0.97);
      }
      const dTruck = this.s - car.s;
      if (dTruck > 0 && dTruck < 26 && Math.abs(truckLat - car.lat) < 2.4) speed = Math.min(speed, this.speed * 0.96);
      const slow = speed < car.speed - 0.4;
      if (slow !== car.slowing) {
        car.slowing = slow;
        this.lightCar(car);
      }
      car.s += speed * dt;
      const wheels = car.mesh.userData.wheels as THREE.Object3D[] | undefined;
      if (wheels) for (const w of wheels) w.rotation.x -= (speed * dt) / ((w.userData.r as number) || 0.32);
      car.laneTimer -= dt;
      if (car.laneTimer <= 0) {
        car.laneTimer = 5 + this.rand() * 9;
        const li = LANES.findIndex((l) => Math.abs(l - car.targetLat) < 0.5);
        const ni = li + (this.rand() < 0.5 ? -1 : 1);
        if (ni >= 0 && ni < LANES.length && this.laneFree(LANES[ni], car.s, 20, car)) car.targetLat = LANES[ni];
      }
      const d = car.targetLat - car.lat;
      car.lat += Math.sign(d) * Math.min(Math.abs(d), 1.4 * dt);
      car.wobble *= Math.exp(-dt * 4);
    });
  }

  // --- gameplay -------------------------------------------------------------

  private update(dt: number): void {
    if (this.paused) return;
    this.time += dt;
    if (this.state === "play") {
      this.tripTime += dt;
      const track = this.track;
      if (this.phase === "depart") {
        // pull out of the shed and down the yard onto the right-hand lane
        this.lat = track.departLat(this.s);
        this.latVel = (track.departLat(this.s + 0.5) - track.departLat(this.s - 0.5)) * this.speed;
        if (this.s > DEPART_S + 80) {
          this.phase = "road";
          this.hudEl.classList.remove("intro");
          this.lat = this.laneFrom = LANES[3];
          this.lane = 3;
          this.laneT = 1;
        }
      } else if (this.phase === "arrive") {
        if (this.laneT < 1) this.updateLane(dt);
        else {
          this.lat = Math.max(this.lat, track.arriveLat(this.s));
          this.latVel = (track.arriveLat(this.s + 0.5) - track.arriveLat(this.s - 0.5)) * this.speed;
        }
      } else {
        this.updateLane(dt);
        if (this.s >= track.trip) {
          // past the finish gate: keep right and turn into the depot
          this.phase = "arrive";
          if (this.lane !== 3) {
            this.laneFrom = this.lat;
            this.lane = 3;
            this.laneT = 0;
          }
          this.popup(`CHEGADA · ${this.stage.free ? "FIM DA VIAGEM" : `${this.stage.to[0]}営業所`}`, "gear");
        }
      }
      // cruise at the chosen gear, but never into the car ahead
      let target = this.spec.gears[this.gear];
      // a heavy truck with a small engine loses speed on the climbs
      const slope = track.slopeAt(this.s + this.spec.length / 2);
      const weak = 1 - this.spec.pull;
      if (slope > 0) target *= Math.max(0.55, 1 - slope * 4.2 * weak);
      if (this.phase === "depart") target = Math.min(target, 9);
      if (this.phase === "arrive") {
        // brake to stop inside the shed
        const left = Math.max(0, track.arriveS - this.s);
        target = Math.min(target, 13, Math.sqrt(2 * 2.2 * left));
      }
      for (const car of this.cars) {
        if (car.s < -9000) continue;
        const overlap = Math.abs(car.lat - this.lat) < (this.spec.width + car.spec.width) / 2 + 0.2;
        const gap = car.s - this.s - (this.spec.length + car.spec.length) / 2;
        if (overlap && gap > -2 && gap < 45) target = Math.min(target, Math.max(0, car.speed + (gap - FOLLOW_GAP) * 0.55));
      }
      this.braking = Math.max(0, this.braking - dt);
      if (this.speed < target) this.speed = Math.min(target, this.speed + this.spec.accel * Math.max(0.3, 1.15 - (this.speed / this.spec.gears[2]) * 0.55 - Math.max(0, slope) * 6 * weak) * dt);
      else if (this.speed > target + 0.3) {
        this.speed = Math.max(target, this.speed - this.spec.brake * dt);
        this.braking = 0.25;
      }
      this.s += this.speed * dt;
      if (this.streakTimer > 0) {
        this.streakTimer -= dt;
        if (this.streakTimer <= 0) this.streak = 0;
      }
      this.checkOvertakes();
      if (this.phase === "arrive" && (this.s >= track.arriveS - 0.4 || (this.speed < 0.25 && this.s > track.arriveS - 3))) {
        this.speed = 0;
        this.end();
      }
    } else if (this.state === "over") {
      this.speed = Math.max(0, this.speed - 6 * dt);
      this.s += this.speed * dt;
      this.braking = 0.2;
      if (this.phase !== "arrive") this.updateLane(dt);
    }
    this.shake = Math.max(0, this.shake - dt * 1.6);
    this.updateTraffic(dt);
    this.updateTrains(dt);
  }

  private updateTrains(dt: number): void {
    const { track } = this;
    for (const t of this.trains) {
      if (!t.active) {
        t.wait -= dt;
        for (const c of t.cars) c.visible = false;
        if (t.wait > 0) continue;
        t.active = true;
        t.s = t.dir > 0 ? this.s - 380 : this.s + 700;
      }
      t.s += t.dir * t.speed * dt;
      const tail = t.s - t.dir * t.cars.length * (CAR_LEN + 0.4);
      if ((t.dir > 0 && tail > this.s + 650) || (t.dir < 0 && t.s < this.s - 120)) {
        t.active = false;
        t.wait = 8 + this.rand() * 16;
        continue;
      }
      const lat = VIADUCT_LAT + TRAIN_TRACKS[t.track];
      t.cars.forEach((c, k) => {
        const sc = t.s - t.dir * (k * (CAR_LEN + 0.4) + CAR_LEN / 2);
        c.visible = sc > 5 && sc < track.trip + 800 && track.viaductOpen(sc);
        if (!c.visible) return;
        track.pos(sc, lat, c.position, DECK_H + 0.75);
        const forward = t.dir > 0 !== Boolean(c.userData.flip);
        c.rotation.set(Math.atan(track.slopeAt(sc)) * (forward ? 1 : -1), -track.headingAt(sc) + (forward ? Math.PI : 0), 0);
      });
    }
  }

  private updateLane(dt: number): void {
    const before = this.lat;
    if (this.bounce > 0) {
      // half-way towards the blocked lane and back
      this.bounce = Math.max(0, this.bounce - dt);
      const t = 1 - this.bounce / BOUNCE_TIME;
      this.lat = LANES[this.lane] + Math.sin(t * Math.PI) * 1.1 * this.bumpDir;
    } else if (this.laneT < 1) {
      this.laneT = Math.min(1, this.laneT + dt / this.spec.lane);
      const e = this.laneT * this.laneT * (3 - 2 * this.laneT);
      this.lat = this.laneFrom + (LANES[this.lane] - this.laneFrom) * e;
    } else {
      this.lat = LANES[this.lane];
    }
    this.latVel = this.latVel * 0.75 + ((this.lat - before) / dt) * 0.25;
  }

  private checkOvertakes(): void {
    for (const car of this.cars) {
      if (car.s < -9000) continue;
      const rel = car.s - this.s;
      const reach = (this.spec.length + car.spec.length) / 2;
      if (!car.behind && rel < -reach) {
        car.behind = true;
        this.streak = this.streakTimer > 0 ? Math.min(5, this.streak + 1) : 1;
        this.maxStreak = Math.max(this.maxStreak, this.streak);
        this.streakTimer = STREAK_WINDOW;
        const pay = OVERTAKE_PAY * this.streak;
        this.earnedOvertakes += pay;
        this.overtakes++;
        this.sfx.overtake();
        this.popup(`ULTRAPASSAGEM +${yen(pay)}`, this.streak > 1 ? "close" : "near");
      } else if (car.behind && rel > reach) {
        car.behind = false;
      }
    }
  }

  private popup(text: string, kind: string): void {
    const p = el("div", `popup ${kind}`, this.hud.popups, text);
    setTimeout(() => p.remove(), 1300);
  }

  private songTimer = 0;

  private showSong(t: Song): void {
    this.hud.radio.innerHTML = `<span class="band">FM 82.5</span><span class="note">${ICON.note}</span><span class="song"><b>${t.title}</b> · ${t.artist}</span><span class="skip">▶▶</span>`;
    this.hud.radio.classList.add("show");
    window.clearTimeout(this.songTimer);
    this.songTimer = window.setTimeout(() => this.hud.radio.classList.remove("show"), 6000);
  }

  // --- rendering --------------------------------------------------------------

  private render(dt: number): void {
    const { track, truck, camera } = this;
    // truck
    track.pos(this.s, this.lat, truck.group.position);
    truck.group.rotation.order = "YXZ";
    // on the yard the truck points along its path; on the road it just leans into lane changes
    const steer = this.phase === "road" ? this.latVel * 0.02 : Math.atan2(this.latVel, Math.max(2, this.speed));
    truck.group.rotation.set(Math.atan(track.slopeAt(this.s)), -track.headingAt(this.s) - steer, this.latVel * this.spec.roll);
    this.rollTruck(truck, dt);
    // point sprites are sized for the canvas; shrink them for the 240-line PS1 buffer
    const pk = this.retroOn ? Math.min(1, 240 / Math.max(1, this.renderer.domElement.height)) : 1;
    const onShow = this.state === "title" && this.inGarage;
    animateTruck(truck, this.time, onShow ? 0.5 : pk, this.palette.night || onShow);
    if (this.headlight.visible) {
      track.pos(this.s + 6, this.lat, this.headlight.position, 2.6);
      track.pos(this.s + 34, this.lat * 0.9, this.headlight.target.position, 0);
    }
    const stop = this.braking > 0;
    const dark = this.palette.night || onShow;
    truck.brakeMat.color.setScalar(stop ? 4 : dark ? 1.3 : 0.55);
    truck.brakeGlow.opacity = stop ? 0.7 : 0;
    truck.brakeGlow.size = 0.9 * pk;

    for (const car of this.cars) {
      if (car.s < -9000) {
        car.mesh.visible = false;
        continue;
      }
      track.pos(car.s, car.lat + car.wobble * 0.4, car.mesh.position);
      car.mesh.rotation.set(Math.atan(track.slopeAt(car.s)), -track.headingAt(car.s) + car.wobble * 0.15, 0);
    }

    // camera
    const inShop = onShow && this.workshop !== null;
    this.post.exposure = inShop ? 1 : this.palette.exposure;
    if (inShop) {
      // the truck stands in the workshop
      const ws = this.workshop!;
      if (truck.group.parent !== ws.scene) ws.scene.add(truck.group);
      // centred on the bay whatever the length
      const mid = ((this.spec.nose?.z ?? this.spec.cab.z) + this.spec.box.z1) / 2;
      truck.group.position.set(0, 0, -mid);
      truck.group.rotation.set(0, 0, 0);
      if (truck.trailer) truck.trailer.rotation.y = 0;
      ws.update(this.time);
    } else if (truck.group.parent !== this.scene) this.scene.add(truck.group);
    if (inShop) {
      // swing round to the part being changed, with a gentle sway; close-ups for small parts
      const choosing = this.screenId === "trucks";
      const view = choosing ? Game.TRUCK_VIEW : Game.SHOP_VIEW[this.shopSlot];
      const target = view.a + Math.sin(this.time * 0.35) * (view.r ? 0.08 : choosing ? 0.5 : 0.18);
      const k = Math.min(1, dt * 2.2);
      this.shopAngle += (target - this.shopAngle) * k;
      const a = this.shopAngle;
      const portrait = camera.aspect < 1;
      const close = view.r ? 1 : 0;
      const fov = portrait ? (close ? 58 : 66) : 50;
      // the picture is centred on the part of the screen the panel leaves free
      const el = this.hud.overlay;
      const sw = el.clientWidth || 1;
      const sh = el.clientHeight || 1;
      const panel = el.querySelector(".shop-panel")?.getBoundingClientRect();
      const bar = el.querySelector(".shop-top")?.getBoundingClientRect();
      const x1 = panel && !portrait ? panel.left : sw;
      const y0 = bar && portrait ? bar.bottom : 0;
      const y1 = panel && portrait ? panel.top : sh;
      const tan = Math.tan((fov * Math.PI) / 360);
      const free = { w: tan * camera.aspect * Math.max(0.2, x1 / sw), h: tan * Math.max(0.2, (y1 - y0) / sh) };
      const long = this.spec.length * Math.abs(Math.sin(a));
      const deep = this.spec.length * Math.abs(Math.cos(a));
      const want = view.r
        ? (view.r * 0.42) / Math.min(free.w, free.h * 1.15)
        : Math.max((long / 2 + 1.9) / free.w, 3.1 / free.h) + deep * 0.38;
      this.shopDist = this.shopDist ? this.shopDist + (want - this.shopDist) * k : want;
      const r = this.shopDist;
      if (close) partPoint(this.shopSlot, view.y, view.z, this.spec, this.v1).z += truck.group.position.z;
      else this.v1.set(0, 2.5, 0);
      this.shopLook.lerp(this.v1, this.shopLook.lengthSq() ? k : 1);
      // behind the truck is +z, its right-hand side +x; stay inside the walls
      const camY = this.shopLook.y + (close ? (view.h ?? 1.4) + r * 0.1 : Math.min(3.6, r * 0.16));
      const fit = Math.min(1, 16.8 / Math.max(0.1, Math.abs(Math.sin(a) * r)), 26 / Math.max(0.1, Math.abs(this.shopLook.z + Math.cos(a) * r)));
      camera.position.set(Math.sin(a) * r * fit, Math.min(7.4, camY), this.shopLook.z + Math.cos(a) * r * fit);
      // a work lamp between the camera and the part lights up dark bits under the box
      const focus = this.workshop?.focus;
      if (focus) {
        focus.position.lerpVectors(this.shopLook, camera.position, 0.35);
        focus.position.y += 0.6;
        focus.intensity += ((close ? 3.2 : 0) - focus.intensity) * k;
      }
      camera.lookAt(this.shopLook);
      const ox = Math.round(sw / 2 - x1 / 2);
      const oy = Math.round(sh / 2 - (y0 + y1) / 2);
      const cv = camera.view;
      if (!cv?.enabled || cv.offsetX !== ox || cv.offsetY !== oy || cv.fullWidth !== sw || cv.fullHeight !== sh) camera.setViewOffset(sw, sh, ox, oy, sw, sh);
      // clip away poles and trees standing between the camera and the truck
      const near = 0.4;
      if (Math.abs(camera.fov - fov) > 0.05 || camera.near !== near) {
        camera.fov = fov;
        camera.near = near;
        camera.updateProjectionMatrix();
      }
    } else if (this.state === "title") {
      if (camera.view?.enabled) camera.clearViewOffset();
      if (camera.near !== 0.4) {
        camera.near = 0.4;
        camera.updateProjectionMatrix();
      }
      // slow sway around the back of the parked truck
      const a = Math.sin(this.time * 0.25) * 1.1;
      const back = camera.aspect < 1 ? 19 : 14;
      track.pos(this.s - Math.cos(a) * back, this.lat + Math.sin(a) * 7.5, camera.position, 4.2);
      const t = truck.group.position;
      camera.lookAt(t.x, t.y + 3.2, t.z);
    } else {
      this.camLat += (this.lat * (this.phase === "road" ? 0.75 : 1) - this.camLat) * Math.min(1, dt * 3);
      this.camBlend = Math.min(1, this.camBlend + dt / 0.7);
      const a = this.cameraPose(this.camMode, this.camPose);
      if (this.camBlend < 1) {
        const b = this.cameraPose(this.camPrev, this.camPose2);
        const k = this.camBlend * this.camBlend * (3 - 2 * this.camBlend);
        a.pos.lerpVectors(b.pos, a.pos, k);
        a.look.lerpVectors(b.look, a.look, k);
        a.fov = b.fov + (a.fov - b.fov) * k;
      }
      camera.position.copy(a.pos);
      if (this.shake > 0) {
        const k = this.shake * 0.5;
        camera.position.x += (this.rand() - 0.5) * k;
        camera.position.y += (this.rand() - 0.5) * k;
      }
      camera.lookAt(a.look);
      if (Math.abs(camera.fov - a.fov) > 0.05) {
        camera.fov = a.fov;
        camera.updateProjectionMatrix();
      }
    }
    this.sky?.position.set(camera.position.x, 0, camera.position.z);
    if (this.sea) {
      this.sea.position.x = camera.position.x;
      this.sea.position.z = camera.position.z;
    }

    // the sun's shadow box follows the truck (a little ahead of it)
    track.pos(this.s + 28, this.lat, this.v1);
    this.sun.target.position.copy(this.v1);
    this.sun.position.copy(this.v1).add(this.sunOffset);

    // only keep nearby scenery chunks visible
    const view = QUALITY[this.quality].view;
    for (const c of this.chunks) {
      const d = Math.max(0, c.s0 - this.s, this.s - c.s1);
      if (this.s > c.s1 + 160) c.group.visible = false;
      else lodChunk(c, d, view);
    }
    for (const car of this.cars) (car.mesh.userData.setLod as ((near: boolean) => void) | undefined)?.(Math.abs(car.s - this.s) < 90);

    setTextureTime(this.time);
    setNatureTime(this.time);
    const scene = inShop ? this.workshop!.scene : this.scene;
    // only the PS1 filter wants hard pixels
    const look = this.retroOn ? "pixelated" : "auto";
    const canvas = this.renderer.domElement;
    if (canvas.style.imageRendering !== look) canvas.style.imageRendering = look;
    if (this.retroOn) this.retro.render(this.renderer, (t) => this.post.render(this.renderer, scene, camera, t));
    else this.post.render(this.renderer, scene, camera);
    this.updateHud();
    if (this.state === "play") this.sfx.updateEngine(this.speed / this.spec.gears[2], this.spec.pitch);
  }

  /** Where camera mode `mode` wants to be this frame (track-relative, follows the truck). */
  private cameraPose(mode: number, out: { pos: THREE.Vector3; look: THREE.Vector3; fov: number }) {
    const { track } = this;
    const s = this.s;
    const portrait = this.camera.aspect < 1;
    const extra = Math.max(-2, this.spec.length - 11.4);
    const speedFov = (this.speed / this.spec.gears[2]) * 4;
    // under a shed roof: bring the high cameras down through the open door
    const shed = this.state === "title" ? 0 : this.shedFactor();
    switch (CAMERAS[mode].id) {
      case "far":
        track.pos(s - 30 - extra * 0.8 + shed * 12, this.camLat * (0.8 + shed * 0.2), out.pos, 14 - shed * 9.5);
        track.pos(s + 45, this.camLat * 0.6, out.look, 1.5);
        out.fov = (portrait ? 70 : 52) + speedFov;
        break;
      case "aerial": {
        // high above, looking down the road at the truck and the traffic ahead
        track.pos(s - 14, this.lat * 0.5, out.pos, 46);
        track.pos(s + 16, this.lat * 0.6, out.look, 0);
        out.fov = portrait ? 64 : 46;
        break;
      }
      case "side": {
        // just outside the guard rail, level with the side murals
        const side = this.lat > 0 ? -1 : 1;
        track.pos(s + 2, side * 12, out.pos, 3.4);
        track.pos(s + 0.5, this.lat, out.look, 2.6);
        out.fov = (portrait ? 80 : 58) + Math.max(0, extra) * 2.4;
        break;
      }
      case "front": {
        // ahead of the cab, looking back at the truck's face
        track.pos(s + 17 + extra * 0.6, this.lat + 3.2, out.pos, 2.2);
        track.pos(s - 1, this.lat, out.look, 2.4);
        out.fov = portrait ? 74 : 52;
        break;
      }
      case "orbit": {
        const a = this.time * 0.22;
        const r = (portrait ? 19 : 16) + extra * 0.9;
        // stay over the road: woods and houses begin just past the guard rail
        const wide = this.lat + Math.sin(a) * r;
        const lat = Math.max(-11, Math.min(11, wide));
        const cut = Math.abs(wide - lat);
        track.pos(s + Math.cos(a) * r, lat, out.pos, 5.5 + Math.sin(a * 0.7) * 1.5 + cut * 0.12);
        track.pos(s, this.lat, out.look, 2.4);
        out.fov = (portrait ? 70 : 52) + cut * 1.6;
        break;
      }
      case "cab":
        // low "bumper" view just ahead of the cab
        track.pos(s - (this.spec.nose?.z ?? this.spec.cab.z) + 0.6, this.lat + 0.4, out.pos, 2.7);
        track.pos(s + 40, this.lat * 0.9 + 0.4, out.look, 2.0);
        out.fov = (portrait ? 80 : 62) + speedFov;
        break;
      default:
        track.pos(s - 17 - extra * 0.75 + shed * 3, this.camLat, out.pos, 8.2 - shed * 3.8);
        track.pos(s + 34, this.camLat * 0.8, out.look, 1.6);
        out.fov = (portrait ? 72 : 54) + speedFov;
    }
    return out;
  }

  /** 1 while the truck is inside (or just entering/leaving) a depot shed, 0 on the road. */
  private shedFactor(): number {
    const out = Math.min(1, Math.max(0, (DEPART_S + 38 - this.s) / 12));
    const inn = Math.min(1, Math.max(0, (this.s - (this.track.arriveS - 34)) / 14));
    return Math.max(out, inn);
  }

  private cycleCamera(): void {
    if (this.state !== "play") return;
    this.camPrev = this.camMode;
    this.camMode = (this.camMode + 1) % CAMERAS.length;
    this.camBlend = CAMERAS[this.camMode].id === "cab" || CAMERAS[this.camPrev].id === "cab" ? 1 : 0;
    try {
      localStorage.setItem("dekotora-cam", String(this.camMode));
    } catch {
      /* storage may be unavailable */
    }
    this.popup(`CÂMERA: ${CAMERAS[this.camMode].label}`, "gear");
  }

  private lastHud = "";

  private updateHud(): void {
    const kmh = Math.round(this.speed * 3.6);
    const trip = this.track.trip;
    const left = Math.max(0, ((trip - this.s) / trip) * this.stage.km);
    const money = this.earnings();
    const key = `${money}|${kmh}|${left.toFixed(1)}|${this.streak}`;
    if (key === this.lastHud) return;
    this.lastHud = key;
    this.hud.money.textContent = yen(money);
    this.hud.speed.textContent = String(kmh);
    this.needle.setAttribute("transform", `rotate(${GAUGE_A0 + (Math.min(kmh, GAUGE_MAX) / GAUGE_MAX) * GAUGE_SWEEP} 60 60)`);
    this.hud.km.innerHTML = `<span class="jp">${this.stage.to[0]}</span><span class="en">${this.stage.to[1]}</span><b>${left.toFixed(1)}<small> km</small></b>`;
    const f = `${Math.max(0, Math.min(1, this.s / trip)) * 100}%`;
    this.hud.marker.style.left = f;
    this.routeFill.style.width = f;
    if (this.streak > 1) {
      this.hud.streak.classList.add("show");
      this.hud.streak.innerHTML = `<span class="jp">連続</span> SEQUÊNCIA <b>×${this.streak}</b>`;
    } else {
      this.hud.streak.classList.remove("show");
    }
  }
}
