import * as THREE from "three";
import { type CarSpec, makeCar, makeTruck, pickCarSpec, type TruckModel } from "./models";
import { Sfx } from "./sfx";
import { HAZE, makeSky } from "./sky";
import { LANES, RAIL_LAT, ROAD_HALF, TRIP, Track } from "./track";

const TRIP_KM = 42;
const BASE_SPEED = 27; // m/s (~97 km/h)
const END_SPEED = 37; // m/s (~133 km/h)
const ACCEL = 6.5;
const TRUCK_L = 11.2;
const TRUCK_W = 2.5;
const LAT_LIMIT = RAIL_LAT - 1.4;
const STEER_RATE = 11; // m/s of lateral movement at most
const STEER_SPAN = 17; // metres of lateral travel for a full-width drag
const CENTRIFUGAL = 0.3;
const NEAR_GAP = 1.1;
const CLOSE_GAP = 0.35;
const COMBO_WINDOW = 4;
const START_HP = 3;
const BEST_KEY = "dekotora-best";

type State = "title" | "play" | "over";

interface Car {
  mesh: THREE.Group;
  spec: CarSpec;
  s: number;
  lat: number;
  targetLat: number;
  speed: number;
  passed: boolean;
  minGap: number;
  wrecked: number;
  spin: number;
  laneTimer: number;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, parent: HTMLElement, html = ""): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  e.className = cls;
  if (html) e.innerHTML = html;
  parent.appendChild(e);
  return e;
}

export class Game {
  private root: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(70, 9 / 16, 0.5, 2200);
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
  private lat = LANES[1];
  private targetLat = LANES[1];
  private latVel = 0;
  private speed = 0;
  private hp = START_HP;
  private score = 0;
  private combo = 0;
  private comboTimer = 0;
  private bestCombo = 0;
  private nearMisses = 0;
  private best = 0;
  private invuln = 0;
  private shake = 0;
  private braking = 0;
  private time = 0;
  private overAt = 0;
  private camLat = LANES[1];
  private keys = new Set<string>();
  private dragging = false;
  private lastX = 0;

  private sparks: THREE.Points;
  private sparkVel: THREE.Vector3[] = [];
  private sparkLife: number[] = [];

  // HUD
  private hud!: {
    score: HTMLElement;
    best: HTMLElement;
    hp: HTMLElement[];
    combo: HTMLElement;
    comboLabel: HTMLElement;
    comboBar: HTMLElement;
    speed: HTMLElement;
    km: HTMLElement;
    marker: HTMLElement;
    popups: HTMLElement;
    overlay: HTMLElement;
    overlayBody: HTMLElement;
  };

  private v1 = new THREE.Vector3();
  private v2 = new THREE.Vector3();

  constructor(root: HTMLElement) {
    this.root = root;
    THREE.ColorManagement.enabled = false;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.domElement.className = "game-canvas";
    root.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color(HAZE);
    this.scene.fog = new THREE.Fog(HAZE, 70, 430);
    this.scene.add(new THREE.HemisphereLight(0xe4f0ff, 0x5d6b45, 2.1));
    const sun = new THREE.DirectionalLight(0xfff1d6, 2.4);
    sun.position.set(-0.45, 1, 0.35);
    this.scene.add(sun);

    this.sky = makeSky();
    this.scene.add(this.sky);
    this.chunks = this.track.buildChunks();
    for (const c of this.chunks) this.scene.add(c.group);

    this.truck = makeTruck();
    this.scene.add(this.truck.group);

    for (let i = 0; i < 22; i++) this.cars.push(this.spawnCar(null));
    this.placeInitialTraffic();

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(60 * 3), 3));
    this.sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: 0xffd34a, size: 3, sizeAttenuation: false }));
    this.sparks.frustumCulled = false;
    for (let i = 0; i < 60; i++) {
      this.sparkVel.push(new THREE.Vector3());
      this.sparkLife.push(0);
    }
    this.scene.add(this.sparks);

    try {
      this.best = Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {
      this.best = 0;
    }

    this.sfx.init();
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

  private resize(): void {
    const w = this.root.clientWidth || window.innerWidth;
    const h = this.root.clientHeight || window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1 ? 74 : 56;
    this.camera.updateProjectionMatrix();
  }

  private buildHud(): void {
    const hud = el("div", "hud", this.root);
    this.hudEl = hud;
    const top = el("div", "hud-top", hud);
    const scoreBox = el("div", "hud-score", top);
    const score = el("div", "score", scoreBox, "0");
    const best = el("div", "best", scoreBox);
    const hpBox = el("div", "hud-hp", top);
    const hp = Array.from({ length: START_HP }, () => el("span", "lamp on", hpBox));
    const route = el("div", "hud-route", hud);
    el("span", "city", route, "TÓQUIO");
    const bar = el("div", "bar", route);
    const marker = el("div", "marker", bar);
    el("span", "city", route, "OSAKA");
    const combo = el("div", "hud-combo", hud);
    const comboLabel = el("div", "label", combo);
    const comboBar = el("div", "combo-bar", combo);
    el("div", "fill", comboBar);
    const bottom = el("div", "hud-bottom", hud);
    const speedBox = el("div", "hud-speed", bottom);
    const speed = el("span", "num", speedBox, "0");
    el("span", "unit", speedBox, "km/h");
    const km = el("div", "hud-km", bottom);
    const horn = el("button", "horn", bottom, "BUZINA");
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
    this.hud = { score, best, hp, combo, comboLabel, comboBar, speed, km, marker, popups, overlay, overlayBody };
  }

  private bindInput(): void {
    const area = this.root;
    area.addEventListener("pointerdown", (e) => {
      if (this.state !== "play") {
        if (this.state === "title" || this.time - this.overAt > 0.8) this.start();
        return;
      }
      this.dragging = true;
      this.lastX = e.clientX;
      area.setPointerCapture?.(e.pointerId);
    });
    area.addEventListener("pointermove", (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      this.lastX = e.clientX;
      this.targetLat += (dx / area.clientWidth) * STEER_SPAN;
    });
    const up = () => (this.dragging = false);
    area.addEventListener("pointerup", up);
    area.addEventListener("pointercancel", up);
    window.addEventListener("keydown", (e) => {
      this.keys.add(e.key);
      if (e.key === "h" || e.key === "H") this.sfx.horn();
      if ((e.key === " " || e.key === "Enter") && this.state !== "play" && (this.state === "title" || this.time - this.overAt > 0.8)) this.start();
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.key));
  }

  // --- flow -------------------------------------------------------------------

  private showTitle(): void {
    this.hud.overlay.classList.add("show", "title");
    this.sfx.playMusic("title");
    this.muteBtn.classList.add("menu");
    this.hudEl.classList.add("hidden");
    this.hud.overlayBody.innerHTML = `
      <div class="title-top">
        <div class="logo">DEKOTORA</div>
        <div class="subtitle">Rota Lendária · Tóquio → Osaka</div>
      </div>
      <div class="title-bottom">
      <ul class="howto">
        <li><b>Arraste</b> o dedo para dirigir (ou use as setas)</li>
        <li><b>Passe raspando</b> nos carros para fazer combo</li>
        <li>3 batidas e o caminhão quebra</li>
      </ul>
      <div class="cta">TOQUE PARA COMEÇAR</div>
      ${this.best ? `<div class="rec">RECORDE ${this.best.toLocaleString("pt-BR")}</div>` : ""}
      </div>`;
    this.hud.best.textContent = `REC ${this.best.toLocaleString("pt-BR")}`;
  }

  private start(): void {
    this.state = "play";
    this.sfx.unlock();
    this.sfx.playMusic("drive", 0.6);
    this.muteBtn.classList.remove("menu");
    this.hud.overlay.classList.remove("show", "title", "over");
    this.hudEl.classList.remove("hidden", "ended");
    this.s = 40;
    this.lat = this.targetLat = this.camLat = LANES[1];
    this.speed = 0;
    this.hp = START_HP;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.bestCombo = 0;
    this.nearMisses = 0;
    this.invuln = 0;
    this.placeInitialTraffic();
    this.hud.hp.forEach((l) => l.classList.add("on"));
    this.sfx.startEngine();
  }

  private end(won: boolean): void {
    this.state = "over";
    this.overAt = this.time;
    this.dragging = false;
    this.sfx.stopEngine();
    this.sfx.gameOver(won);
    if (won) this.score += this.hp * 1000;
    const score = Math.floor(this.score);
    const record = score > this.best;
    if (record) {
      this.best = score;
      try {
        localStorage.setItem(BEST_KEY, String(score));
      } catch {
        /* storage unavailable */
      }
    }
    const kmDone = Math.min(TRIP_KM, (this.s / TRIP) * TRIP_KM);
    this.hud.overlay.classList.add("show", "over");
    this.muteBtn.classList.add("menu");
    this.hudEl.classList.add("ended");
    this.hud.overlayBody.innerHTML = `
      <div class="over-title ${won ? "win" : "lose"}">${won ? "ENTREGA CONCLUÍDA!" : "CAMINHÃO QUEBROU!"}</div>
      <div class="final">${score.toLocaleString("pt-BR")}</div>
      ${record ? `<div class="new-rec">NOVO RECORDE!</div>` : `<div class="rec">RECORDE ${this.best.toLocaleString("pt-BR")}</div>`}
      <div class="stats">
        <div><span>Distância</span><b>${kmDone.toFixed(1)} km</b></div>
        <div><span>Raspadas</span><b>${this.nearMisses}</b></div>
        <div><span>Maior combo</span><b>x${this.bestCombo}</b></div>
        ${won ? `<div><span>Bônus de lataria</span><b>+${this.hp * 1000}</b></div>` : ""}
      </div>
      <div class="cta">TOQUE PARA JOGAR DE NOVO</div>`;
    this.hud.best.textContent = `REC ${this.best.toLocaleString("pt-BR")}`;
  }

  // --- traffic ----------------------------------------------------------------

  private pickSpec(): CarSpec {
    return pickCarSpec(this.rand());
  }

  private spawnCar(car: Car | null): Car {
    const spec = this.pickSpec();
    const color = spec.colors[Math.floor(this.rand() * spec.colors.length)];
    if (car) this.scene.remove(car.mesh);
    const mesh = makeCar(spec, color);
    mesh.rotation.order = "YXZ";
    this.scene.add(mesh);
    const c: Car = {
      mesh,
      spec,
      s: -9999,
      lat: 0,
      targetLat: 0,
      speed: spec.speed[0] + this.rand() * (spec.speed[1] - spec.speed[0]),
      passed: false,
      minGap: Infinity,
      wrecked: 0,
      spin: 0,
      laneTimer: 3 + this.rand() * 6,
    };
    return c;
  }

  private laneFree(lat: number, s: number, gap: number, self?: Car): boolean {
    return !this.cars.some((o) => o !== self && o.s > -9000 && Math.abs(o.targetLat - lat) < 1 && Math.abs(o.s - s) < gap);
  }

  private placeCar(car: Car, s: number): boolean {
    for (let tries = 0; tries < 6; tries++) {
      const lat = LANES[Math.floor(this.rand() * LANES.length)];
      if (this.laneFree(lat, s, 26, car)) {
        car.s = s;
        car.lat = car.targetLat = lat;
        car.passed = false;
        car.minGap = Infinity;
        car.wrecked = 0;
        car.spin = 0;
        return true;
      }
    }
    car.s = -9999;
    return false;
  }

  private placeInitialTraffic(): void {
    for (let i = 0; i < this.cars.length; i++) {
      this.cars[i] = this.spawnCar(this.cars[i]);
      this.cars[i].s = -9999;
    }
    let s = this.s + 70;
    for (const car of this.cars) {
      this.placeCar(car, s);
      s += 30 + this.rand() * 25;
    }
  }

  private activeCars(): number {
    return Math.round(14 + 8 * Math.min(1, this.s / TRIP));
  }

  private updateTraffic(dt: number): void {
    const active = this.activeCars();
    this.cars.forEach((car, idx) => {
      const rel = car.s - this.s;
      if (car.s < -9000 || rel < -60 || rel > 800 || (car.wrecked > 0 && (car.wrecked -= dt) <= 0)) {
        if (idx >= active) {
          car.s = -9999;
          car.mesh.visible = false;
          return;
        }
        const fresh = this.spawnCar(car);
        this.cars[idx] = fresh;
        this.placeCar(fresh, this.s + 260 + this.rand() * 300);
        return;
      }
      car.mesh.visible = true;
      if (car.wrecked > 0) {
        car.speed = Math.max(0, car.speed - 14 * dt);
        car.spin += Math.sign(car.spin || 1) * dt * 4;
      } else {
        // follow slower cars, occasionally change lanes
        let speed = car.speed;
        for (const o of this.cars) {
          if (o === car || o.s < -9000) continue;
          const d = o.s - car.s;
          if (d > 0 && d < 20 && Math.abs(o.lat - car.lat) < 2.2) speed = Math.min(speed, o.speed * 0.98);
        }
        car.s += speed * dt;
        car.laneTimer -= dt;
        if (car.laneTimer <= 0) {
          car.laneTimer = 4 + this.rand() * 7;
          const li = LANES.findIndex((l) => Math.abs(l - car.targetLat) < 0.5);
          const dir = this.rand() < 0.5 ? -1 : 1;
          const ni = li + dir;
          if (ni >= 0 && ni < LANES.length && this.laneFree(LANES[ni], car.s, 18, car)) car.targetLat = LANES[ni];
        }
        const d = car.targetLat - car.lat;
        car.lat += Math.sign(d) * Math.min(Math.abs(d), 1.5 * dt);
        return;
      }
      car.s += car.speed * dt;
      car.lat += Math.sign(car.targetLat - car.lat) * Math.min(Math.abs(car.targetLat - car.lat), 5 * dt);
    });
  }

  // --- gameplay -------------------------------------------------------------

  private update(dt: number): void {
    this.time += dt;
    const progress = Math.min(1, this.s / TRIP);
    if (this.state === "play") {
      const max = BASE_SPEED + (END_SPEED - BASE_SPEED) * progress;
      const offroad = Math.abs(this.lat) > ROAD_HALF - TRUCK_W / 2 + 0.25;
      const cap = offroad ? max * 0.72 : max;
      this.braking = Math.max(0, this.braking - dt);
      if (this.speed < cap) this.speed = Math.min(cap, this.speed + ACCEL * dt);
      else {
        this.speed = Math.max(cap, this.speed - 9 * dt);
        this.braking = 0.2;
      }

      let steer = 0;
      if (this.keys.has("ArrowLeft") || this.keys.has("a")) steer -= 1;
      if (this.keys.has("ArrowRight") || this.keys.has("d")) steer += 1;
      this.targetLat += steer * STEER_RATE * dt;
      this.targetLat -= this.track.curveAt(this.s) * this.speed * this.speed * CENTRIFUGAL * dt;
      this.targetLat = THREE.MathUtils.clamp(this.targetLat, -LAT_LIMIT, LAT_LIMIT);
      const d = this.targetLat - this.lat;
      const step = Math.sign(d) * Math.min(Math.abs(d), STEER_RATE * dt);
      this.lat += step;
      this.latVel = this.latVel * 0.8 + (step / dt) * 0.2;
      if (Math.abs(this.lat) >= LAT_LIMIT - 0.02 && this.speed > 5) {
        // scraping the guardrail
        this.speed -= 6 * dt;
        if (this.rand() < 0.5) this.emitSparks(this.s + 2, Math.sign(this.lat) * (LAT_LIMIT + 1.2), 1.0, 2);
        this.shake = Math.max(this.shake, 0.12);
      }

      this.s += this.speed * dt;
      this.score += this.speed * dt * 0.25;
      this.invuln = Math.max(0, this.invuln - dt);
      if (this.comboTimer > 0) {
        this.comboTimer -= dt;
        if (this.comboTimer <= 0) this.combo = 0;
      }
      this.checkCars();
      if (this.s >= TRIP) this.end(true);
    } else if (this.state === "over") {
      this.speed = Math.max(0, this.speed - 10 * dt);
      this.s += this.speed * dt;
      this.braking = 0.2;
    }
    this.shake = Math.max(0, this.shake - dt * 1.6);
    this.updateTraffic(dt);
    this.updateSparks(dt);
  }

  private checkCars(): void {
    for (const car of this.cars) {
      if (car.s < -9000 || car.wrecked > 0) continue;
      const rel = car.s - this.s;
      const reach = (TRUCK_L + car.spec.length) / 2;
      const gap = Math.abs(car.lat - this.lat) - (TRUCK_W + car.spec.width) / 2;
      if (Math.abs(rel) < reach) {
        car.minGap = Math.min(car.minGap, gap);
        if (gap < -0.15 && this.invuln <= 0) {
          this.crash(car);
          continue;
        }
      }
      if (!car.passed && rel < -reach) {
        car.passed = true;
        if (car.minGap < NEAR_GAP) this.nearMiss(car.minGap);
      } else if (car.passed && rel > reach) {
        car.passed = false;
        car.minGap = Infinity;
      }
    }
  }

  private crash(car: Car): void {
    const before = this.speed;
    this.hp--;
    this.combo = 0;
    this.comboTimer = 0;
    this.speed *= 0.45;
    this.braking = 1;
    this.invuln = 1.6;
    this.shake = 0.7;
    car.wrecked = 2.5;
    car.passed = true;
    car.speed = Math.max(car.speed, before * 0.85);
    car.spin = car.lat > this.lat ? 1 : -1;
    car.targetLat = THREE.MathUtils.clamp(car.lat + Math.sign(car.lat - this.lat || 1) * 4, -LAT_LIMIT, LAT_LIMIT);
    this.emitSparks(car.s - car.spec.length / 2, (car.lat + this.lat) / 2, 1.2, 24);
    this.sfx.crash();
    navigator.vibrate?.(140);
    this.popup("BATEU!", "crash");
    this.hud.hp.forEach((l, i) => l.classList.toggle("on", i < this.hp));
    if (this.hp <= 0) this.end(false);
  }

  private nearMiss(gap: number): void {
    this.combo++;
    this.comboTimer = COMBO_WINDOW;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    this.nearMisses++;
    const close = gap < CLOSE_GAP;
    const pts = (close ? 250 : 100) * this.combo;
    this.score += pts;
    this.sfx.nearMiss(this.combo, close);
    this.popup(`${close ? "POR UM FIO!" : "RASPANDO!"} +${pts}`, close ? "close" : "near");
  }

  private popup(text: string, kind: string): void {
    const p = el("div", `popup ${kind}`, this.hud.popups, text);
    setTimeout(() => p.remove(), 1100);
  }

  private emitSparks(s: number, lat: number, height: number, n: number): void {
    const p = this.track.pos(s, lat, this.v1, height);
    const attr = this.sparks.geometry.getAttribute("position") as THREE.BufferAttribute;
    let made = 0;
    for (let i = 0; i < this.sparkLife.length && made < n; i++) {
      if (this.sparkLife[i] > 0) continue;
      this.sparkLife[i] = 0.3 + this.rand() * 0.4;
      attr.setXYZ(i, p.x, p.y, p.z);
      this.sparkVel[i].set((this.rand() - 0.5) * 10, 2 + this.rand() * 6, (this.rand() - 0.5) * 10);
      made++;
    }
    attr.needsUpdate = true;
  }

  private updateSparks(dt: number): void {
    const attr = this.sparks.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < this.sparkLife.length; i++) {
      if (this.sparkLife[i] <= 0) {
        attr.setXYZ(i, 0, -1e5, 0);
        continue;
      }
      this.sparkLife[i] -= dt;
      const v = this.sparkVel[i];
      v.y -= 20 * dt;
      attr.setXYZ(i, attr.getX(i) + v.x * dt, attr.getY(i) + v.y * dt, attr.getZ(i) + v.z * dt);
    }
    attr.needsUpdate = true;
  }

  // --- rendering --------------------------------------------------------------

  private render(dt: number): void {
    const { track, truck, camera } = this;
    // truck
    track.pos(this.s, this.lat, truck.group.position);
    truck.group.rotation.order = "YXZ";
    truck.group.rotation.set(Math.atan(track.slopeAt(this.s)), -track.headingAt(this.s) - this.latVel * 0.012, this.latVel * 0.006);
    truck.group.visible = this.invuln <= 0 || Math.floor(this.time * 12) % 2 === 0;
    const chase = Math.floor(this.time * 7) % 3;
    truck.lightMats.forEach((m, i) => m.color.setScalar(i === chase ? 1 : 0.42));
    truck.brakeMat.color.setScalar(this.braking > 0 ? 1 : 0.45);

    for (const car of this.cars) {
      if (car.s < -9000) {
        car.mesh.visible = false;
        continue;
      }
      track.pos(car.s, car.lat, car.mesh.position);
      car.mesh.rotation.set(Math.atan(track.slopeAt(car.s)), -track.headingAt(car.s) + car.spin, 0);
    }

    // camera
    if (this.state === "title") {
      // slow sway around the back of the parked truck (stays over the road, clear of poles)
      const a = Math.sin(this.time * 0.3) * 1.15;
      const back = camera.aspect < 1 ? 19 : 14;
      track.pos(this.s - Math.cos(a) * back, this.lat + Math.sin(a) * 7.5, camera.position, 3.8);
      const t = truck.group.position;
      camera.lookAt(t.x, t.y + 3.0, t.z);
    } else {
      this.camLat += (this.lat * 0.7 - this.camLat) * Math.min(1, dt * 5);
      track.pos(this.s - 16.5, this.camLat, camera.position, 8.4);
      track.pos(this.s + 30, this.camLat * 0.85, this.v2, 1.2);
      if (this.shake > 0) {
        const k = this.shake * 0.6;
        camera.position.x += (this.rand() - 0.5) * k;
        camera.position.y += (this.rand() - 0.5) * k;
      }
      camera.lookAt(this.v2);
      const fovBase = camera.aspect < 1 ? 74 : 56;
      const fov = fovBase + (this.speed / END_SPEED) * 6;
      if (Math.abs(camera.fov - fov) > 0.05) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
    }
    this.sky.position.set(camera.position.x, camera.position.y - 20, camera.position.z);

    // only keep nearby scenery chunks visible
    for (const c of this.chunks) c.group.visible = c.s1 > this.s - 80 && c.s0 < this.s + 520;

    this.renderer.render(this.scene, camera);
    this.updateHud();
    if (this.state === "play") this.sfx.updateEngine(this.speed / END_SPEED);
  }

  private lastHud = "";

  private updateHud(): void {
    const kmh = Math.round(this.speed * 3.6);
    const left = Math.max(0, ((TRIP - this.s) / TRIP) * TRIP_KM);
    const score = Math.floor(this.score);
    const key = `${score}|${kmh}|${left.toFixed(1)}|${this.combo}|${Math.ceil(this.comboTimer * 20)}`;
    if (key === this.lastHud) return;
    this.lastHud = key;
    this.hud.score.textContent = score.toLocaleString("pt-BR");
    this.hud.speed.textContent = String(kmh);
    this.hud.km.textContent = `OSAKA ${left.toFixed(1)} km`;
    this.hud.marker.style.left = `${Math.min(100, (this.s / TRIP) * 100)}%`;
    if (this.combo > 1) {
      this.hud.combo.classList.add("show");
      this.hud.comboLabel.textContent = `COMBO x${this.combo}`;
      (this.hud.comboBar.firstChild as HTMLElement).style.width = `${(this.comboTimer / COMBO_WINDOW) * 100}%`;
    } else {
      this.hud.combo.classList.remove("show");
    }
  }
}
