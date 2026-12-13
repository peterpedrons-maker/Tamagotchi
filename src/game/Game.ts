import * as THREE from "three";
import { type CarSpec, makeCar, pickCarSpec } from "./models";
import { makeTruck, setEnvironment, type TruckModel } from "./truck";
import { setTextureTime } from "./pixel";
import { Sfx, type Track as Song } from "./sfx";
import { HAZE, makeSky } from "./sky";
import { LANES, TRIP, Track } from "./track";

/**
 * Relaxed lane driving in the spirit of the PS1 dekotora games: the truck
 * follows its lane by itself, the player only changes lanes (and picks a
 * cruising gear). Overtaking pays a little, scraping another car costs a
 * little, and every delivery pays the freight into a wallet kept for the
 * future garage.
 */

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

const TRIP_KM = 42;
/** Cruising speeds, m/s (≈ 70 / 90 / 110 km/h). */
const GEARS = [19.5, 25, 30.5];
const ACCEL = 3.2;
const BRAKE = 7;
const LANE_TIME = 0.6; // seconds for a lane change
const BOUNCE_TIME = 0.55;
const TRUCK_L = 11.2;
const TRUCK_W = 2.5;
const FOLLOW_GAP = 8; // bumper-to-bumper metres kept behind slower traffic
const FREIGHT_PER_KM = 600;
const OVERTAKE_PAY = 120;
const STREAK_WINDOW = 7;
const BUMP_COST = 600;
const WALLET_KEY = "dekotora-wallet";

type State = "title" | "play" | "over";

interface Car {
  mesh: THREE.Group;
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

export class Game {
  private root: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(70, 9 / 16, 0.5, 2200);
  private sun: THREE.DirectionalLight;
  private sunOffset = new THREE.Vector3(-0.5, 1, 0.42).normalize().multiplyScalar(140);
  private track = new Track();
  private chunks: { group: THREE.Group; s0: number; s1: number }[];
  private sky: THREE.Group;
  private truck: TruckModel;
  private cars: Car[] = [];
  private hudEl!: HTMLElement;
  private muteBtn!: HTMLElement;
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
  private overAt = 0;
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
    radio: HTMLElement;
    popups: HTMLElement;
    overlay: HTMLElement;
    overlayBody: HTMLElement;
  };

  private v1 = new THREE.Vector3();

  constructor(root: HTMLElement) {
    this.root = root;
    THREE.ColorManagement.enabled = false;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.domElement.className = "game-canvas";
    root.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color(HAZE);
    this.scene.fog = new THREE.Fog(HAZE, 90, 480);
    this.scene.add(new THREE.HemisphereLight(0xd6e8ff, 0x6a7a4c, 1.55));
    this.sun = new THREE.DirectionalLight(0xfff0d2, 2.9);
    this.sun.castShadow = true;
    const sc = this.sun.shadow.camera;
    sc.left = -60;
    sc.right = 60;
    sc.top = 60;
    sc.bottom = -60;
    sc.near = 10;
    sc.far = 320;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.06;
    this.scene.add(this.sun, this.sun.target);

    setEnvironment(this.makeEnvironment());
    this.sky = makeSky();
    this.scene.add(this.sky);
    this.chunks = this.track.buildChunks();
    for (const c of this.chunks) this.scene.add(c.group);

    this.truck = makeTruck();
    this.truck.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && !(m.material as THREE.Material).transparent) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    this.scene.add(this.truck.group);

    for (let i = 0; i < 20; i++) this.cars.push(this.spawnCar(null));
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

  // --- setup ----------------------------------------------------------------

  /** A soft sky / ground gradient, pre-filtered for the truck's chrome reflections. */
  private makeEnvironment(): THREE.Texture {
    const env = new THREE.Scene();
    const geo = new THREE.SphereGeometry(10, 32, 16);
    const pos = geo.getAttribute("position");
    const col = new Float32Array(pos.count * 3);
    const sky = new THREE.Color(0x86acd8);
    const hor = new THREE.Color(0xd2dade);
    const ground = new THREE.Color(0x6f7466);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 10;
      if (y > 0) c.copy(hor).lerp(sky, Math.min(1, y * 1.6));
      else c.copy(hor).lerp(ground, Math.min(1, -y * 2.5));
      col.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    env.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    // a bright sun blob so the chrome gets a highlight
    const sunBlob = new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    sunBlob.position.set(-4.5, 7, 3.5);
    env.add(sunBlob);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const tex = pmrem.fromScene(env, 0.02).texture;
    pmrem.dispose();
    return tex;
  }

  private resize(): void {
    const w = this.root.clientWidth || window.innerWidth;
    const h = this.root.clientHeight || window.innerHeight;
    // render at a modest resolution and scale up with hard pixels: a light
    // pixel-art grain without the wobbly PS1 effects
    const ratio = Math.min(window.devicePixelRatio || 1, Math.max(0.3, 440 / Math.min(w, h)));
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1 ? 72 : 54;
    this.camera.updateProjectionMatrix();
  }

  private buildHud(): void {
    const hud = el("div", "hud", this.root);
    this.hudEl = hud;
    const top = el("div", "hud-top", hud);
    const moneyBox = el("div", "hud-score", top);
    const money = el("div", "score", moneyBox, "¥0");
    const wallet = el("div", "best", moneyBox);
    const gearBox = el("div", "hud-gears", top);
    el("span", "gl", gearBox, "MARCHA");
    const gears = [0, 1, 2].map((g) => el("span", "gear", gearBox, String(g + 1)));
    const route = el("div", "hud-route", hud);
    el("span", "city", route, "TÓQUIO");
    const bar = el("div", "bar", route);
    const marker = el("div", "marker", bar);
    el("span", "city", route, "OSAKA");
    const radio = el("div", "hud-radio", hud);
    radio.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.sfx.unlock();
      this.sfx.nextTrack();
    });
    const streak = el("div", "hud-streak", hud);
    const bottom = el("div", "hud-bottom", hud);
    const speedBox = el("div", "hud-speed", bottom);
    const speed = el("span", "num", speedBox, "0");
    el("span", "unit", speedBox, "km/h");
    const km = el("div", "hud-km", bottom);
    const btns = el("div", "hud-btns", bottom);
    const cam = el("button", "horn cam", btns, "CÂMERA");
    cam.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.cycleCamera();
    });
    const horn = el("button", "horn", btns, "BUZINA");
    horn.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      this.sfx.horn();
    });
    const popups = el("div", "popups", hud);
    const mute = el("button", "mute menu", this.root);
    this.muteBtn = mute;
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
    const overlay = el("div", "overlay", this.root);
    const overlayBody = el("div", "overlay-body", overlay);
    this.hud = { money, wallet, gears, streak, speed, km, marker, radio, popups, overlay, overlayBody };
  }

  private bindInput(): void {
    const area = this.root;
    area.addEventListener("pointerdown", (e) => {
      if (this.state !== "play") {
        if (this.state === "title" || this.time - this.overAt > 1.2) this.start();
        return;
      }
      this.touch = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    area.addEventListener("pointerup", (e) => {
      const t = this.touch;
      this.touch = null;
      if (!t || t.id !== e.pointerId || this.state !== "play") return;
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
    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      if (this.state !== "play") {
        if ((e.key === " " || e.key === "Enter") && (this.state === "title" || this.time - this.overAt > 1.2)) this.start();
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

  private showTitle(): void {
    this.hud.overlay.classList.add("show", "title");
    this.sfx.menuMusic();
    this.muteBtn.classList.add("menu");
    this.hudEl.classList.add("hidden");
    this.hud.overlayBody.innerHTML = `
      <div class="title-top">
        <div class="logo">DEKOTORA</div>
        <div class="subtitle">Rota Lendária · Tóquio → Osaka</div>
      </div>
      <div class="title-bottom">
      <ul class="howto">
        <li><b>Toque</b> à esquerda ou à direita (ou deslize) para trocar de faixa</li>
        <li><b>Deslize</b> para cima ou para baixo para mudar a marcha</li>
        <li><b>CÂMERA</b> troca o ângulo: atrás, longe, aérea, lateral, frente, cinema e para-choque</li>
        <li>Ultrapasse com calma, aproveite a paisagem e entregue a carga</li>
      </ul>
      <div class="cta">TOQUE PARA COMEÇAR</div>
      ${this.wallet ? `<div class="rec">CARTEIRA ${yen(this.wallet)}</div>` : ""}
      </div>`;
    this.hud.wallet.textContent = `CARTEIRA ${yen(this.wallet)}`;
  }

  private start(): void {
    this.state = "play";
    this.sfx.unlock();
    this.sfx.startRadio();
    this.muteBtn.classList.remove("menu");
    this.hud.overlay.classList.remove("show", "title", "over");
    this.hudEl.classList.remove("hidden", "ended");
    this.s = 40;
    this.lane = 1;
    this.lat = this.laneFrom = this.camLat = LANES[1];
    this.laneT = 1;
    this.bounce = 0;
    this.gear = 1;
    this.speed = 0;
    this.earnedOvertakes = 0;
    this.overtakes = 0;
    this.streak = 0;
    this.streakTimer = 0;
    this.bumps = 0;
    this.placeInitialTraffic();
    this.paintGears();
    this.sfx.startEngine();
  }

  private freight(): number {
    return Math.round(Math.min(1, this.s / TRIP) * TRIP_KM * FREIGHT_PER_KM);
  }

  private earnings(): number {
    return Math.max(0, this.freight() + this.earnedOvertakes - this.bumps * BUMP_COST);
  }

  private end(): void {
    this.state = "over";
    this.overAt = this.time;
    this.touch = null;
    this.sfx.stopEngine();
    this.sfx.menuMusic();
    const total = this.earnings();
    this.wallet += total;
    try {
      localStorage.setItem(WALLET_KEY, String(this.wallet));
    } catch {
      /* storage unavailable */
    }
    this.hud.overlay.classList.add("show", "over");
    this.muteBtn.classList.add("menu");
    this.hudEl.classList.add("ended");
    this.hud.overlayBody.innerHTML = `
      <div class="over-title win">ENTREGA CONCLUÍDA!</div>
      <div class="sub-title">Tóquio → Osaka · ${TRIP_KM} km</div>
      <div class="stats">
        <div><span>Frete</span><b>${yen(this.freight())}</b></div>
        <div><span>Ultrapassagens (${this.overtakes})</span><b>+${yen(this.earnedOvertakes)}</b></div>
        ${this.bumps ? `<div class="neg"><span>Lataria (${this.bumps})</span><b>−${yen(this.bumps * BUMP_COST)}</b></div>` : ""}
        <div class="sum"><span>Total da viagem</span><b>${yen(total)}</b></div>
      </div>
      <div class="final">${yen(this.wallet)}</div>
      <div class="rec">NA CARTEIRA · EM BREVE: OFICINA PARA ENFEITAR O CAMINHÃO</div>
      <div class="cta">TOQUE PARA UMA NOVA VIAGEM</div>`;
    this.hud.wallet.textContent = `CARTEIRA ${yen(this.wallet)}`;
  }

  // --- controls -----------------------------------------------------------------

  private changeLane(dir: number): void {
    if (this.laneT < 0.65 || this.bounce > 0) return;
    const next = this.lane + dir;
    if (next < 0 || next >= LANES.length) return;
    // is there a car alongside in that lane?
    const blocker = this.cars.find((c) => {
      if (c.s < -9000) return false;
      const reach = (TRUCK_L + c.spec.length) / 2 + 1.2;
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
  }

  private shiftGear(dir: number): void {
    const g = Math.max(0, Math.min(GEARS.length - 1, this.gear + dir));
    if (g === this.gear) return;
    this.gear = g;
    this.paintGears();
    this.popup(`MARCHA ${g + 1} · ${Math.round(GEARS[g] * 3.6)} km/h`, "gear");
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
    mesh.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && !(m.material as THREE.Material).transparent) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    this.scene.add(mesh);
    return {
      mesh,
      spec,
      s: -9999,
      lat: 0,
      targetLat: 0,
      speed: spec.speed[0] + this.rand() * (spec.speed[1] - spec.speed[0]),
      behind: false,
      laneTimer: 4 + this.rand() * 8,
      wobble: 0,
    };
  }

  /** Lane free of other cars (and of the truck) around s? */
  private laneFree(lat: number, s: number, gap: number, self?: Car): boolean {
    if (Math.abs(this.lat - lat) < 2.2 && Math.abs(this.s - s) < gap + TRUCK_L / 2) return false;
    if (this.laneT < 1 && Math.abs(LANES[this.lane] - lat) < 1 && Math.abs(this.s - s) < gap + TRUCK_L / 2) return false;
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
    return Math.round(12 + 6 * Math.min(1, this.s / TRIP));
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
      car.s += speed * dt;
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
    this.time += dt;
    if (this.state === "play") {
      this.updateLane(dt);
      // cruise at the chosen gear, but never into the car ahead
      let target = GEARS[this.gear];
      for (const car of this.cars) {
        if (car.s < -9000) continue;
        const overlap = Math.abs(car.lat - this.lat) < (TRUCK_W + car.spec.width) / 2 + 0.2;
        const gap = car.s - this.s - (TRUCK_L + car.spec.length) / 2;
        if (overlap && gap > -2 && gap < 45) target = Math.min(target, Math.max(0, car.speed + (gap - FOLLOW_GAP) * 0.55));
      }
      this.braking = Math.max(0, this.braking - dt);
      if (this.speed < target) this.speed = Math.min(target, this.speed + ACCEL * dt);
      else if (this.speed > target + 0.3) {
        this.speed = Math.max(target, this.speed - BRAKE * dt);
        this.braking = 0.25;
      }
      this.s += this.speed * dt;
      if (this.streakTimer > 0) {
        this.streakTimer -= dt;
        if (this.streakTimer <= 0) this.streak = 0;
      }
      this.checkOvertakes();
      if (this.s >= TRIP) this.end();
    } else if (this.state === "over") {
      this.speed = Math.max(0, this.speed - 6 * dt);
      this.s += this.speed * dt;
      this.braking = 0.2;
      this.updateLane(dt);
    }
    this.shake = Math.max(0, this.shake - dt * 1.6);
    this.updateTraffic(dt);
  }

  private updateLane(dt: number): void {
    const before = this.lat;
    if (this.bounce > 0) {
      // half-way towards the blocked lane and back
      this.bounce = Math.max(0, this.bounce - dt);
      const t = 1 - this.bounce / BOUNCE_TIME;
      this.lat = LANES[this.lane] + Math.sin(t * Math.PI) * 1.1 * this.bumpDir;
    } else if (this.laneT < 1) {
      this.laneT = Math.min(1, this.laneT + dt / LANE_TIME);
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
      const reach = (TRUCK_L + car.spec.length) / 2;
      if (!car.behind && rel < -reach) {
        car.behind = true;
        this.streak = this.streakTimer > 0 ? Math.min(5, this.streak + 1) : 1;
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
    this.hud.radio.innerHTML = `<span class="note">♪</span><span class="song"><b>${t.title}</b> · ${t.artist}</span><span class="skip">▶▶</span>`;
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
    truck.group.rotation.set(Math.atan(track.slopeAt(this.s)), -track.headingAt(this.s) - this.latVel * 0.02, this.latVel * 0.008);
    const chase = Math.floor(this.time * 6) % 3;
    truck.lightMats.forEach((m, i) => m.color.setScalar(i === chase ? 1 : 0.5));
    truck.glowMats.forEach((m, i) => (m.opacity = i === chase ? 0.85 : 0.3));
    truck.brakeMat.color.setScalar(this.braking > 0 ? 1 : 0.45);
    truck.brakeGlow.opacity = this.braking > 0 ? 0.9 : 0;

    for (const car of this.cars) {
      if (car.s < -9000) {
        car.mesh.visible = false;
        continue;
      }
      track.pos(car.s, car.lat + car.wobble * 0.4, car.mesh.position);
      car.mesh.rotation.set(Math.atan(track.slopeAt(car.s)), -track.headingAt(car.s) + car.wobble * 0.15, 0);
    }

    // camera
    if (this.state === "title") {
      // slow sway around the back of the parked truck
      const a = Math.sin(this.time * 0.25) * 1.1;
      const back = camera.aspect < 1 ? 19 : 14;
      track.pos(this.s - Math.cos(a) * back, this.lat + Math.sin(a) * 7.5, camera.position, 4.2);
      const t = truck.group.position;
      camera.lookAt(t.x, t.y + 3.2, t.z);
    } else {
      this.camLat += (this.lat * 0.75 - this.camLat) * Math.min(1, dt * 3);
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
    this.sky.position.set(camera.position.x, camera.position.y - 20, camera.position.z);

    // the sun's shadow box follows the truck (a little ahead of it)
    track.pos(this.s + 28, this.lat, this.v1);
    this.sun.target.position.copy(this.v1);
    this.sun.position.copy(this.v1).add(this.sunOffset);

    // only keep nearby scenery chunks visible
    for (const c of this.chunks) c.group.visible = c.s1 > this.s - 60 && c.s0 < this.s + 560;

    setTextureTime(this.time);
    this.renderer.render(this.scene, camera);
    this.updateHud();
    if (this.state === "play") this.sfx.updateEngine(this.speed / GEARS[2]);
  }

  /** Where camera mode `mode` wants to be this frame (track-relative, follows the truck). */
  private cameraPose(mode: number, out: { pos: THREE.Vector3; look: THREE.Vector3; fov: number }) {
    const { track } = this;
    const s = this.s;
    const portrait = this.camera.aspect < 1;
    const speedFov = (this.speed / GEARS[2]) * 4;
    switch (CAMERAS[mode].id) {
      case "far":
        track.pos(s - 30, this.camLat * 0.8, out.pos, 14);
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
        track.pos(s + 2, side * 12.5, out.pos, 3.4);
        track.pos(s + 0.5, this.lat, out.look, 2.6);
        out.fov = portrait ? 80 : 58;
        break;
      }
      case "front": {
        // ahead of the cab, looking back at the truck's face
        track.pos(s + 17, this.lat + 3.2, out.pos, 2.2);
        track.pos(s - 1, this.lat, out.look, 2.4);
        out.fov = portrait ? 74 : 52;
        break;
      }
      case "orbit": {
        const a = this.time * 0.22;
        const r = portrait ? 19 : 16;
        track.pos(s + Math.cos(a) * r, this.lat + Math.sin(a) * r, out.pos, 5.5 + Math.sin(a * 0.7) * 2);
        track.pos(s, this.lat, out.look, 2.4);
        out.fov = portrait ? 70 : 52;
        break;
      }
      case "cab":
        // low "bumper" view just ahead of the cab
        track.pos(s + 6.1, this.lat + 0.4, out.pos, 2.7);
        track.pos(s + 40, this.lat * 0.9 + 0.4, out.look, 2.0);
        out.fov = (portrait ? 80 : 62) + speedFov;
        break;
      default:
        track.pos(s - 17, this.camLat, out.pos, 8.2);
        track.pos(s + 34, this.camLat * 0.8, out.look, 1.6);
        out.fov = (portrait ? 72 : 54) + speedFov;
    }
    return out;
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
    const left = Math.max(0, ((TRIP - this.s) / TRIP) * TRIP_KM);
    const money = this.earnings();
    const key = `${money}|${kmh}|${left.toFixed(1)}|${this.streak}`;
    if (key === this.lastHud) return;
    this.lastHud = key;
    this.hud.money.textContent = yen(money);
    this.hud.speed.textContent = String(kmh);
    this.hud.km.textContent = `OSAKA ${left.toFixed(1)} km`;
    this.hud.marker.style.left = `${Math.min(100, (this.s / TRIP) * 100)}%`;
    if (this.streak > 1) {
      this.hud.streak.classList.add("show");
      this.hud.streak.textContent = `SEQUÊNCIA x${this.streak}`;
    } else {
      this.hud.streak.classList.remove("show");
    }
  }
}
