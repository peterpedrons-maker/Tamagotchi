import * as THREE from "three";
import { makeTruck, setEnvironment, type TruckModel } from "../game/truck";
import { setTextureTime } from "../game/pixel";
import { Sfx, type Track as Song } from "../game/sfx";
import { HAZE, makeSky } from "../game/sky";
import { loadRetro, RetroFilter, saveRetro } from "../game/retro";
import { CHUNK, WorldBuilder } from "./build";
import { Driver, type DriveInput } from "./drive";
import { Land, RC, type Region } from "./region";

/**
 * Open-world test: free driving (or the "piloto de faixa" lane assist) around
 * a real piece of Japan built from OpenStreetMap — Fuji, Shizuoka.
 */

const VERSION = "mundo 0.1 · Fuji";
/** Direction of Mt. Fuji's summit from the region's centre (radians from north towards east). */
const FUJI_ANGLE = Math.atan2(4.8, 24.4);
const VIEW = 560;
const CAMERAS = [
  { id: "chase", label: "ATRÁS" },
  { id: "far", label: "LONGE" },
  { id: "aerial", label: "AÉREA" },
  { id: "side", label: "LATERAL" },
  { id: "front", label: "FRENTE" },
  { id: "orbit", label: "CINEMA" },
  { id: "cab", label: "PARA-CHOQUE" },
] as const;
const CLASS_NAMES = ["Via expressa", "Rodovia nacional", "Estrada principal", "Estrada", "Rua", "Rua local"];
const MAP_COLORS = ["#4f8de8", "#e0573f", "#f0a33a", "#f2d24a", "#ffffff", "#e6e1d6"];
const MAP_WIDTH = [5, 4.5, 4, 3.5, 3, 2];
const LAND_COLORS: Record<number, string> = {
  [Land.Grass]: "#7fae5a",
  [Land.Farm]: "#b7c873",
  [Land.Forest]: "#4d7f43",
  [Land.Water]: "#5b93cf",
  [Land.Sea]: "#3f78b8",
  [Land.Sand]: "#e2d2a0",
  [Land.Urban]: "#b8b2a6",
  [Land.Scrub]: "#7d8a5d",
  [Land.Tea]: "#5d8c44",
};

type State = "title" | "play";

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, parent: HTMLElement, html = ""): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  e.className = cls;
  if (html) e.innerHTML = html;
  parent.appendChild(e);
  return e;
}

const GAUGE_MAX = 120;
const GAUGE_A0 = -225 + 90;
const GAUGE_SWEEP = 270;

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
    ${ticks.join("")}
    <text x="60" y="44" fill="#f2c94c" font-size="8" text-anchor="middle" class="jp">速度</text>
    <g class="cruise" transform="rotate(${GAUGE_A0} 60 60)"><path d="M56 9 L64 9 L60 15 Z" fill="#7dff9a" stroke="#0c3a16" stroke-width=".6"/></g>
    <g class="needle" transform="rotate(${GAUGE_A0} 60 60)"><path d="M58.4 62 L60 14 L61.6 62 Z" fill="#ff3b2e" stroke="#7a0d0d" stroke-width=".6"/></g>
    <circle cx="60" cy="60" r="7" fill="url(#chr)" stroke="#15161a" stroke-width="1.5"/>
    <rect x="38" y="76" width="44" height="20" rx="4" fill="#120f0a" stroke="#f2c94c" stroke-width="1"/>
    <text x="60" y="91.5" fill="#ffcf4a" font-size="15" text-anchor="middle" class="num">0</text>
    <text x="60" y="106" fill="#f4efe0" font-size="7" text-anchor="middle">km/h</text>
  </svg>`;
}

export class WorldGame {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(60, 9 / 16, 0.5, 2400);
  private sun: THREE.DirectionalLight;
  private sunOffset = new THREE.Vector3(-0.5, 1, 0.42).normalize().multiplyScalar(140);
  private sky: THREE.Group;
  private truck: TruckModel;
  private builder: WorldBuilder;
  private chunks = new Map<number, { group: THREE.Group; cx: number; cz: number }>();
  private drive: Driver;
  private sfx = new Sfx();
  private retro = new RetroFilter();
  private retroOn = loadRetro();
  private state: State = "title";
  private time = 0;
  private camMode = 0;
  private camYaw = 0;
  private camPos = new THREE.Vector3();
  private camLook = new THREE.Vector3();
  private camInit = false;
  private keys = new Set<string>();
  private hold = { left: false, right: false, gas: false, brake: false };
  private hud!: {
    root: HTMLElement;
    road: HTMLElement;
    mode: HTMLElement;
    intent: HTMLElement;
    speed: HTMLElement;
    needle: Element;
    cruise: Element;
    map: HTMLCanvasElement;
    popups: HTMLElement;
    radio: HTMLElement;
    overlay: HTMLElement;
    body: HTMLElement;
    assistBtn: HTMLElement;
    mute: HTMLElement;
    retro: HTMLElement;
  };
  private songTimer = 0;
  private frame = 0;
  private lastRoad = "";
  private stuck = 0;

  constructor(private root: HTMLElement, private region: Region) {
    THREE.ColorManagement.enabled = false;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.domElement.className = "game-canvas";
    root.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color(HAZE);
    this.scene.fog = new THREE.Fog(HAZE, 120, VIEW - 20);
    this.scene.add(new THREE.HemisphereLight(0xd6e8ff, 0x6a7a4c, 1.55));
    this.sun = new THREE.DirectionalLight(0xfff0d2, 2.9);
    this.sun.castShadow = true;
    const sc = this.sun.shadow.camera;
    sc.left = -70;
    sc.right = 70;
    sc.top = 70;
    sc.bottom = -70;
    sc.near = 10;
    sc.far = 340;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.06;
    this.scene.add(this.sun, this.sun.target);

    setEnvironment(this.makeEnvironment());
    this.sky = makeSky(FUJI_ANGLE);
    this.scene.add(this.sky);

    this.truck = makeTruck();
    this.truck.group.rotation.order = "YXZ";
    this.truck.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && !(m.material as THREE.Material).transparent) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    this.scene.add(this.truck.group);

    this.builder = new WorldBuilder(region);
    this.drive = new Driver(region);
    const sp = region.spawn;
    this.drive.place(sp.x, sp.z, sp.yaw);
    this.drive.onEvent = (e, info) => this.assistEvent(e, info);
    this.drive.onBump = (f) => {
      if (this.state !== "play") return;
      this.sfx.bump();
      navigator.vibrate?.(Math.min(120, f * 6));
      this.popup("PANCADA!", "crash");
    };
    this.camYaw = sp.yaw;
    try {
      const v = Number(localStorage.getItem("dekotora-world-cam"));
      if (Number.isInteger(v) && v >= 0 && v < CAMERAS.length) this.camMode = v;
    } catch {
      /* storage unavailable */
    }

    this.sfx.init();
    this.sfx.onTrack = (t) => this.showSong(t);
    this.buildHud();
    this.bindInput();
    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.updateChunks(true);
    this.showTitle();

    let last = performance.now();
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
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  private makeEnvironment(): THREE.Texture {
    const env = new THREE.Scene();
    const geo = new THREE.SphereGeometry(10, 32, 16);
    const pos = geo.getAttribute("position");
    const col = new Float32Array(pos.count * 3);
    const skyC = new THREE.Color(0x86acd8);
    const hor = new THREE.Color(0xd2dade);
    const ground = new THREE.Color(0x6f7466);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 10;
      if (y > 0) c.copy(hor).lerp(skyC, Math.min(1, y * 1.6));
      else c.copy(hor).lerp(ground, Math.min(1, -y * 2.5));
      col.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    env.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const blob = new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    blob.position.set(-4.5, 7, 3.5);
    env.add(blob);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const tex = pmrem.fromScene(env, 0.02).texture;
    pmrem.dispose();
    return tex;
  }

  private resize(): void {
    const w = this.root.clientWidth || window.innerWidth;
    const h = this.root.clientHeight || window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, Math.max(0.3, 440 / Math.min(w, h)));
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.retro.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // ------------------------------------------------------------------ HUD

  private buildHud(): void {
    const root = el("div", "hud world-hud", this.root);
    const top = el("div", "w-top", root);
    const place = el("div", "plate w-place", top);
    el("span", "plate-tag", place, "地域");
    el("div", "w-region", place, `<span class="jp">富士</span> FUJI · SHIZUOKA`);
    const road = el("div", "w-road", place, "");
    const mapBox = el("div", "w-map", top);
    const map = el("canvas", "", mapBox);
    el("span", "w-north", mapBox, "北");
    const mode = el("div", "w-mode", root);
    const intent = el("div", "w-intent", root);
    const radio = el("div", "hud-radio", root);
    radio.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.sfx.unlock();
      this.sfx.nextTrack();
    });
    const popups = el("div", "popups", root);
    el("div", "w-osm", root, "Mapa © OpenStreetMap");

    const bottom = el("div", "w-bottom", root);
    const left = el("div", "w-left", bottom);
    const gauge = el("div", "gauge", left);
    gauge.innerHTML = speedometerSvg();
    const steerRow = el("div", "w-pad", left);
    const mkHold = (parent: HTMLElement, cls: string, html: string, key: keyof typeof this.hold, tap?: () => void) => {
      const b = el("button", `w-btn ${cls}`, parent, html);
      const on = (e: Event) => {
        e.stopPropagation();
        e.preventDefault();
        this.sfx.unlock();
        this.hold[key] = true;
        b.classList.add("down");
        tap?.();
      };
      const off = () => {
        this.hold[key] = false;
        b.classList.remove("down");
      };
      b.addEventListener("pointerdown", on);
      b.addEventListener("pointerup", off);
      b.addEventListener("pointerleave", off);
      b.addEventListener("pointercancel", off);
      b.addEventListener("contextmenu", (e) => e.preventDefault());
      return b;
    };
    mkHold(steerRow, "steer", "◀", "left", () => this.drive.assist && this.drive.nudge(1));
    mkHold(steerRow, "steer", "▶", "right", () => this.drive.assist && this.drive.nudge(-1));

    const right = el("div", "w-right", bottom);
    const btns = el("div", "w-small", right);
    const mkBtn = (cls: string, html: string, fn: () => void) => {
      const b = el("button", `round-btn ${cls}`, btns, html);
      b.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        this.sfx.unlock();
        fn();
      });
      return b;
    };
    const assistBtn = mkBtn("cam w-assist", `<span class="jp">自動</span><span>PILOTO</span>`, () => this.toggleAssist());
    mkBtn("cam", `<span class="jp">カメラ</span><span>CÂMERA</span>`, () => this.cycleCamera());
    mkBtn("horn", `<span class="jp">警笛</span><span>BUZINA</span>`, () => this.sfx.horn());
    const pedals = el("div", "w-pad", right);
    mkHold(pedals, "pedal brake", `<span class="jp">ブレーキ</span>FREIO`, "brake");
    mkHold(pedals, "pedal gas", `<span class="jp">アクセル</span>ACELERAR`, "gas");

    const mute = el("button", "mute menu", this.root);
    const paintMute = () => {
      mute.textContent = this.sfx.muted ? "SOM: NÃO" : "SOM: SIM";
      mute.classList.toggle("off", this.sfx.muted);
    };
    paintMute();
    mute.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.sfx.unlock();
      this.sfx.setMuted(!this.sfx.muted);
      paintMute();
    });
    const retro = el("button", "mute retro menu", this.root);
    const paintRetro = () => {
      retro.textContent = this.retroOn ? "FILTRO PS1: SIM" : "FILTRO PS1: NÃO";
      retro.classList.toggle("off", !this.retroOn);
    };
    paintRetro();
    retro.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.retroOn = !this.retroOn;
      saveRetro(this.retroOn);
      paintRetro();
    });
    const overlay = el("div", "overlay", this.root);
    const body = el("div", "overlay-body", overlay);
    this.hud = {
      root,
      road,
      mode,
      intent,
      speed: gauge.querySelector(".num") as unknown as HTMLElement,
      needle: gauge.querySelector(".needle")!,
      cruise: gauge.querySelector(".cruise")!,
      map,
      popups,
      radio,
      overlay,
      body,
      assistBtn,
      mute,
      retro,
    };
    this.paintMode();
  }

  private showTitle(): void {
    this.hud.overlay.classList.add("show", "title");
    this.hud.root.classList.add("hidden");
    this.sfx.menuMusic();
    this.hud.body.innerHTML = `
      <div class="title-top">
        <div class="logo-jp">デコトラ街道</div>
        <div class="logo">DEKOTORA</div>
        <div class="subtitle">Mundo aberto · teste · Fuji, Shizuoka</div>
      </div>
      <div class="title-bottom">
      <ul class="howto">
        <li>Estradas reais de <b>Fuji (Shizuoka)</b>, do mapa do OpenStreetMap, em tamanho real</li>
        <li><b>◀ ▶</b> viram o volante, <b>ACELERAR</b> e <b>FREIO</b> (segure o freio parado para dar ré)</li>
        <li><b>PILOTO</b> liga o piloto de faixa: o caminhão segue a estrada sozinho, ◀ ▶ trocam de faixa e, na faixa da ponta, viram no próximo cruzamento; os pedais ajustam a velocidade</li>
        <li>No teclado: setas ou WASD, P = piloto, C = câmera, H = buzina</li>
      </ul>
      <div class="cta">TOQUE PARA COMEÇAR</div>
      <div class="version">versão ${VERSION} · mapa © OpenStreetMap</div>
      </div>`;
  }

  private start(): void {
    if (this.state === "play") return;
    this.state = "play";
    this.sfx.unlock();
    this.sfx.startRadio();
    this.sfx.startEngine();
    this.hud.overlay.classList.remove("show", "title");
    this.hud.root.classList.remove("hidden");
    this.hud.mute.classList.remove("menu");
    this.hud.retro.classList.remove("menu");
    this.drive.setAssist(true);
    this.paintMode();
  }

  private toggleAssist(): void {
    if (this.state !== "play") return;
    if (this.drive.assist) {
      this.drive.setAssist(false);
      this.popup("DIREÇÃO LIVRE", "gear");
    } else if (this.drive.setAssist(true)) {
      this.popup("PILOTO DE FAIXA", "gear");
    }
    this.paintMode();
  }

  private paintMode(): void {
    const a = this.drive.assist;
    this.hud.assistBtn.classList.toggle("on", a);
    this.hud.root.classList.toggle("assist", a);
    this.hud.mode.innerHTML = a
      ? `<span class="jp">自動</span> PILOTO DE FAIXA · ${Math.round(this.drive.cruise * 3.6)} km/h`
      : `<span class="jp">手動</span> DIREÇÃO LIVRE`;
  }

  private assistEvent(e: string, info?: string): void {
    if (this.state !== "play") return;
    if (e === "noroad") this.popup("SEM ESTRADA AQUI: DIREÇÃO LIVRE", "crash");
    else if (e === "wrongway") this.popup("CONTRAMÃO! VIRE O CAMINHÃO", "crash");
    else if (e === "deadend") this.popup("FIM DA ESTRADA", "crash");
    else if (e === "lane") this.sfx.laneChange();
    else if (e === "turned" && info) this.popup(info, "near");
    this.paintMode();
  }

  private cycleCamera(): void {
    if (this.state !== "play") return;
    this.camMode = (this.camMode + 1) % CAMERAS.length;
    try {
      localStorage.setItem("dekotora-world-cam", String(this.camMode));
    } catch {
      /* storage unavailable */
    }
    this.popup(`CÂMERA: ${CAMERAS[this.camMode].label}`, "gear");
  }

  private popup(text: string, kind: string): void {
    const p = el("div", `popup ${kind}`, this.hud.popups);
    p.textContent = text;
    setTimeout(() => p.remove(), 1500);
  }

  private showSong(t: Song): void {
    this.hud.radio.innerHTML = `<span class="band">FM 82.5</span><span class="note">♪</span><span class="song"><b>${t.title}</b> · ${t.artist}</span><span class="skip">▶▶</span>`;
    this.hud.radio.classList.add("show");
    window.clearTimeout(this.songTimer);
    this.songTimer = window.setTimeout(() => this.hud.radio.classList.remove("show"), 6000);
  }

  // ------------------------------------------------------------------ input

  private bindInput(): void {
    this.root.addEventListener("pointerdown", () => {
      if (this.state === "title") this.start();
    });
    window.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      if (this.state === "title") {
        if (k === " " || k === "enter") this.start();
        if (k === "f") this.hud.retro.dispatchEvent(new Event("pointerdown"));
        return;
      }
      if (e.repeat) return;
      this.keys.add(k);
      if (this.drive.assist && (k === "arrowleft" || k === "a")) this.drive.nudge(1);
      if (this.drive.assist && (k === "arrowright" || k === "d")) this.drive.nudge(-1);
      if (k === "p") this.toggleAssist();
      if (k === "c") this.cycleCamera();
      if (k === "h") this.sfx.horn();
      if (k === "r") this.sfx.nextTrack();
      if (k === "f") this.hud.retro.dispatchEvent(new Event("pointerdown"));
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.key.toLowerCase()));
    window.addEventListener("blur", () => {
      this.keys.clear();
      for (const k of Object.keys(this.hold) as (keyof typeof this.hold)[]) this.hold[k] = false;
    });
  }

  private input(): DriveInput {
    const k = this.keys;
    const left = this.hold.left || k.has("arrowleft") || k.has("a");
    const right = this.hold.right || k.has("arrowright") || k.has("d");
    const gas = this.hold.gas || k.has("arrowup") || k.has("w");
    const brake = this.hold.brake || k.has("arrowdown") || k.has("s") || k.has(" ");
    return { steer: (left ? 1 : 0) - (right ? 1 : 0), throttle: gas ? 1 : 0, brake: brake ? 1 : 0 };
  }

  // ------------------------------------------------------------------ loop

  private update(dt: number): void {
    this.time += dt;
    if (this.state !== "play") return;
    const inp = this.input();
    if (this.drive.assist) {
      const before = Math.round(this.drive.cruise * 3.6);
      if (inp.throttle) this.drive.cruise = Math.min(31, this.drive.cruise + 5 * dt);
      if (inp.brake) this.drive.cruise = Math.max(0, this.drive.cruise - 8 * dt);
      if (Math.round(this.drive.cruise * 3.6) !== before) this.paintMode();
    }
    const wasAssist = this.drive.assist;
    this.drive.update(dt, inp);
    // the assist pushing against something: hand the wheel back to the player
    if (this.drive.assist && Math.abs(this.drive.speed) < 0.4 && this.drive.cruise > 2) {
      this.stuck += dt;
      if (this.stuck > 2.5) {
        this.drive.setAssist(false);
        this.popup("CAMINHO BLOQUEADO: DIREÇÃO LIVRE", "crash");
      }
    } else this.stuck = 0;
    if (wasAssist !== this.drive.assist) this.paintMode();
    this.sfx.updateEngine(Math.min(1, Math.abs(this.drive.speed) / 31));
  }

  private updateChunks(all = false): void {
    const cx = Math.floor(this.drive.x / CHUNK);
    const cz = Math.floor(this.drive.z / CHUNK);
    const r = Math.ceil(VIEW / CHUNK);
    const want: { key: number; cx: number; cz: number; d: number }[] = [];
    for (let i = -r; i <= r; i++) {
      for (let j = -r; j <= r; j++) {
        const x = (cx + j + 0.5) * CHUNK - this.drive.x;
        const z = (cz + i + 0.5) * CHUNK - this.drive.z;
        const d = Math.hypot(x, z);
        if (d > VIEW + CHUNK * 0.75) continue;
        const key = (cz + i) * 100003 + (cx + j);
        if (!this.chunks.has(key)) want.push({ key, cx: cx + j, cz: cz + i, d });
      }
    }
    want.sort((a, b) => a.d - b.d);
    const budget = all ? want.length : 1;
    for (const c of want.slice(0, budget)) {
      const group = this.builder.build(c.cx, c.cz);
      this.scene.add(group);
      this.chunks.set(c.key, { group, cx: c.cx, cz: c.cz });
    }
    for (const [key, c] of this.chunks) {
      const d = Math.hypot((c.cx + 0.5) * CHUNK - this.drive.x, (c.cz + 0.5) * CHUNK - this.drive.z);
      if (d > VIEW + CHUNK * 2) {
        this.scene.remove(c.group);
        c.group.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh && !(m as unknown as THREE.InstancedMesh).isInstancedMesh) m.geometry.dispose();
          if ((o as THREE.LineSegments).isLineSegments) (o as THREE.LineSegments).geometry.dispose();
          if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
        });
        this.chunks.delete(key);
      }
    }
  }

  private local(fwd: number, left: number, up: number, out: THREE.Vector3, yaw = this.drive.yaw): THREE.Vector3 {
    const d = this.drive;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    const lx = -Math.cos(yaw), lz = Math.sin(yaw);
    return out.set(d.x + fx * fwd + lx * left, d.y + up, d.z + fz * fwd + lz * left);
  }

  private render(dt: number): void {
    this.frame++;
    this.updateChunks();
    const d = this.drive;
    const T = this.truck;
    T.group.position.set(d.x, d.y, d.z);
    T.group.rotation.set(d.pitch, d.yaw, -d.steer * Math.min(1, Math.abs(d.speed) / 20) * 0.05);
    const chase = Math.floor(this.time * 6) % 3;
    T.lightMats.forEach((m, i) => m.color.setScalar(i === chase ? 1 : 0.5));
    const pk = this.retroOn ? Math.min(1, 240 / Math.max(1, this.renderer.domElement.height)) : 1;
    T.glowMats.forEach((m, i) => {
      m.opacity = i === chase ? 0.85 : 0.3;
      m.size = 0.85 * pk;
    });
    const braking = this.state === "play" && (this.input().brake > 0 || (d.assist && d.speed > d.cruise + 0.5));
    T.brakeMat.color.setScalar(braking ? 1 : 0.45);
    T.brakeGlow.opacity = braking ? 0.9 : 0;
    T.brakeGlow.size = 1.3 * pk;

    // camera
    let dy = d.yaw - this.camYaw;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    this.camYaw += dy * Math.min(1, dt * 3.2);
    const portrait = this.camera.aspect < 1;
    const pos = new THREE.Vector3();
    const look = new THREE.Vector3();
    let fov = portrait ? 72 : 54;
    const title = this.state === "title";
    const mode = title ? "orbit" : CAMERAS[this.camMode].id;
    switch (mode) {
      case "far":
        this.local(-32, 0, 15, pos, this.camYaw);
        this.local(40, 0, 1.5, look, this.camYaw);
        fov = portrait ? 70 : 52;
        break;
      case "aerial":
        this.local(-16, 0, 52, pos, this.camYaw);
        this.local(18, 0, 0, look, this.camYaw);
        fov = portrait ? 66 : 48;
        break;
      case "side":
        this.local(2, 12.5, 3.4, pos);
        this.local(0.5, 0, 2.6, look);
        fov = portrait ? 80 : 58;
        break;
      case "front":
        this.local(17, -3.2, 2.2, pos);
        this.local(-1, 0, 2.4, look);
        fov = portrait ? 74 : 52;
        break;
      case "orbit": {
        const a = this.time * 0.2;
        const r = portrait ? 19 : 16;
        this.local(Math.cos(a) * r, Math.sin(a) * r, 5.5 + Math.sin(a * 0.7) * 2, pos);
        this.local(0, 0, 2.4, look);
        fov = portrait ? 70 : 52;
        break;
      }
      case "cab":
        this.local(6.1, 0.4, 2.7, pos);
        this.local(40, 0.4, 2.0, look);
        fov = portrait ? 80 : 62;
        break;
      default:
        this.local(-17, 0, 8.2, pos, this.camYaw);
        this.local(30, 0, 1.6, look, this.camYaw);
    }
    fov += (Math.abs(d.speed) / 31) * 4;
    if (!this.camInit || mode === "cab" || mode === "side" || mode === "front") {
      this.camPos.copy(pos);
      this.camLook.copy(look);
      this.camInit = true;
    } else {
      const k = Math.min(1, dt * 8);
      this.camPos.lerp(pos, k);
      this.camLook.lerp(look, k);
    }
    const cam = this.camera;
    cam.position.copy(this.camPos);
    cam.lookAt(this.camLook);
    if (Math.abs(cam.fov - fov) > 0.05) {
      cam.fov += (fov - cam.fov) * Math.min(1, dt * 4);
      cam.updateProjectionMatrix();
    }

    this.sky.position.set(cam.position.x, cam.position.y - 20, cam.position.z);
    this.sun.target.position.set(d.x, d.y, d.z);
    this.sun.position.copy(this.sun.target.position).add(this.sunOffset);

    setTextureTime(this.time);
    if (this.retroOn) this.retro.render(this.renderer, this.scene, cam);
    else this.renderer.render(this.scene, cam);
    if (this.state === "play") this.updateHud();
  }

  private updateHud(): void {
    const d = this.drive;
    const kmh = Math.round(Math.abs(d.speed) * 3.6);
    this.hud.speed.textContent = String(kmh);
    this.hud.needle.setAttribute("transform", `rotate(${GAUGE_A0 + (Math.min(kmh, GAUGE_MAX) / GAUGE_MAX) * GAUGE_SWEEP} 60 60)`);
    const ck = d.cruise * 3.6;
    this.hud.cruise.setAttribute("transform", `rotate(${GAUGE_A0 + (Math.min(ck, GAUGE_MAX) / GAUGE_MAX) * GAUGE_SWEEP} 60 60)`);
    (this.hud.cruise as HTMLElement).style.display = d.assist ? "" : "none";
    const r = d.onRoad;
    const name = r ? r.way.name || CLASS_NAMES[r.way.cls] : "Fora da estrada";
    if (name !== this.lastRoad) {
      this.lastRoad = name;
      this.hud.road.textContent = name;
    }
    const intent = d.assist && d.turnIntent !== 0 ? (d.turnIntent > 0 ? "◀ VIRAR À ESQUERDA NO PRÓXIMO CRUZAMENTO" : "VIRAR À DIREITA NO PRÓXIMO CRUZAMENTO ▶") : "";
    if (this.hud.intent.textContent !== intent) {
      this.hud.intent.textContent = intent;
      this.hud.intent.classList.toggle("show", !!intent);
    }
    if (this.frame % 3 === 0) this.drawMap();
  }

  private drawMap(): void {
    const cv = this.hud.map;
    const size = cv.clientWidth || 140;
    const px = Math.round(size * Math.min(2, window.devicePixelRatio || 1));
    if (cv.width !== px) {
      cv.width = px;
      cv.height = px;
    }
    const g = cv.getContext("2d")!;
    const R = this.region;
    const d = this.drive;
    const scale = px / 2 / 240; // 240 m from the centre to the edge
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = "#7fae5a";
    g.fillRect(0, 0, px, px);
    g.save();
    g.translate(px / 2, px / 2);
    g.rotate(d.yaw);
    g.scale(scale, scale);
    g.translate(-d.x, -d.z);
    // land cover, coarse
    const step = 24;
    for (let z = Math.floor((d.z - 340) / step) * step; z < d.z + 340; z += step) {
      for (let x = Math.floor((d.x - 340) / step) * step; x < d.x + 340; x += step) {
        const l = R.inside(x, z) ? R.landAt(x + step / 2, z + step / 2) : Land.Grass;
        if (l === Land.Grass) continue;
        g.fillStyle = LAND_COLORS[l];
        g.fillRect(x, z, step + 1, step + 1);
      }
    }
    // roads, minor first
    const { nx, nz } = R;
    for (let cls = RC.Minor; cls >= RC.Motorway; cls--) {
      g.strokeStyle = MAP_COLORS[cls];
      g.lineWidth = MAP_WIDTH[cls] / scale / 1.3;
      g.lineCap = "round";
      g.beginPath();
      R.eachSegment(d.x, d.z, 340, (w, k) => {
        if (w.cls !== cls) return;
        g.moveTo(nx[w.n[k]], nz[w.n[k]]);
        g.lineTo(nx[w.n[k + 1]], nz[w.n[k + 1]]);
      });
      g.stroke();
    }
    g.restore();
    // the truck
    g.fillStyle = "#ff3b2e";
    g.strokeStyle = "#15161a";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(px / 2, px / 2 - 9);
    g.lineTo(px / 2 + 6, px / 2 + 7);
    g.lineTo(px / 2, px / 2 + 3);
    g.lineTo(px / 2 - 6, px / 2 + 7);
    g.closePath();
    g.fill();
    g.stroke();
    // north marker rotates with the map
    const nEl = cv.parentElement!.querySelector(".w-north") as HTMLElement;
    const a = d.yaw;
    const rr = size / 2 - 10;
    nEl.style.transform = `translate(${-Math.sin(-a) * rr}px, ${-Math.cos(-a) * rr}px)`;
  }
}
