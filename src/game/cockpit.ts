import * as THREE from "three";
import { pixelTexture } from "./pixel";

/**
 * The view from the driver's seat of the dekotora: a right-hand-drive
 * cab-over interior dressed the way Japanese art-truck drivers do it, with
 * tufted gold brocade (kinkazan) on the dashboard, doors and ceiling, a fringed
 * curtain across the top of the windscreen and a little chandelier. White
 * work gloves on the wheel, a live speedometer, and the two fender mirrors out
 * front showing the traffic behind (each one a small render target).
 *
 * Everything lives in its own scene, in truck-local coordinates (nose
 * towards -Z, driver on the right at +X), and is drawn after the world with a
 * cleared depth buffer, like a first-person weapon.
 */

/** Driver's eye, truck-local. */
export const EYE = new THREE.Vector3(0.55, 2.95, -4.15);
/** Where the driver looks (far ahead, a little down). */
export const LOOK = new THREE.Vector3(0.45, -3.2, -40);

const SKIN = 0xd9a27c;
const GLOVE = 0xf2f0ea;
const SLEEVE = 0x26324a;
const GOLD = 0xd9a92c;

/** Pixel-art kinkazan: deep red quilting with gold diamonds and buttons. */
function brocadeTexture(): THREE.CanvasTexture {
  const tex = pixelTexture(16, 16, (g) => {
    g.fillStyle = "#7a1020";
    g.fillRect(0, 0, 16, 16);
    // quilted cushions: lighter centre of each diamond
    g.fillStyle = "#94182a";
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const d = Math.abs(x - 8) + Math.abs(y - 8);
        if (d < 5) g.fillRect(x, y, 1, 1);
      }
    }
    // gold stitching along the diamond edges
    g.fillStyle = "#e0b040";
    for (let k = 0; k < 16; k++) {
      g.fillRect(k, k, 1, 1);
      g.fillRect(15 - k, k, 1, 1);
    }
    // buttons where the seams cross, and a gold flower in each cushion
    g.fillStyle = "#ffe08a";
    g.fillRect(0, 0, 1, 1);
    g.fillRect(15, 0, 1, 1);
    g.fillRect(8, 7, 1, 3);
    g.fillRect(7, 8, 3, 1);
    g.fillStyle = "#5a0814";
    g.fillRect(8, 8, 1, 1);
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function gaugeTexture(): THREE.CanvasTexture {
  return pixelTexture(48, 48, (g) => {
    g.fillStyle = "#121014";
    g.beginPath();
    g.arc(24, 24, 23, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#c9ccd2";
    g.lineWidth = 2;
    g.beginPath();
    g.arc(24, 24, 22, 0, Math.PI * 2);
    g.stroke();
    for (let v = 0; v <= 120; v += 10) {
      const a = ((-225 + (v / 120) * 270) * Math.PI) / 180;
      g.fillStyle = v >= 100 ? "#ff4a3d" : "#f4efe0";
      const r0 = v % 20 === 0 ? 14 : 17;
      for (let r = r0; r <= 19; r++) g.fillRect(Math.round(24 + Math.cos(a) * r), Math.round(24 + Math.sin(a) * r), 1, 1);
    }
    g.fillStyle = "#f2c94c";
    g.fillRect(19, 32, 10, 5);
  });
}

const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
};

/** Brocade material with its own texture repeat (texels about 12 cm). */
function brocade(base: THREE.CanvasTexture, repeatX: number, repeatY: number): THREE.MeshLambertMaterial {
  const t = base.clone();
  t.repeat.set(repeatX, repeatY);
  t.needsUpdate = true;
  return new THREE.MeshLambertMaterial({ map: t, emissive: 0x2a0408 });
}

export interface Mirror {
  mesh: THREE.Mesh;
  target: THREE.WebGLRenderTarget;
  cam: THREE.PerspectiveCamera;
  /** truck-local camera position and look-at point */
  from: THREE.Vector3;
  to: THREE.Vector3;
}

export class Cockpit {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(70, 1, 0.03, 30);
  readonly hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  readonly sun = new THREE.DirectionalLight(0xffffff, 1);
  readonly mirrors: Mirror[] = [];
  private wheel = new THREE.Group();
  private needle: THREE.Mesh;
  private chandelier = new THREE.Group();
  private hands: THREE.Object3D[] = [];
  private arms: THREE.Mesh[] = [];
  private shoulders = [new THREE.Vector3(0.12, 2.3, -4.05), new THREE.Vector3(0.98, 2.3, -4.05)];
  private steer = 0;
  private swing = 0;
  private swingVel = 0;
  private v = new THREE.Vector3();

  constructor() {
    const { scene } = this;
    scene.add(this.hemi, this.sun, this.sun.target);
    const base = brocadeTexture();
    const dark = new THREE.MeshLambertMaterial({ color: 0x1b1b20 });
    const chromeM = new THREE.MeshPhongMaterial({ color: 0xc9d0d8, shininess: 80, specular: 0xffffff, flatShading: true });
    const gold = new THREE.MeshPhongMaterial({ color: GOLD, shininess: 60, specular: 0xfff0c0, flatShading: true });

    // dashboard: a long padded shelf under the windscreen, tilted towards the driver
    scene.add(box(2.36, 0.34, 0.62, brocade(base, 14, 2), 0, 2.24, -5.17, -0.12));
    scene.add(box(2.36, 0.7, 0.3, brocade(base, 14, 4), 0, 1.75, -5.0));
    // gauge binnacle in front of the wheel, with the speedometer
    scene.add(box(0.42, 0.2, 0.22, dark, 0.55, 2.47, -5.12, -0.45));
    const gauge = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.14), new THREE.MeshBasicMaterial({ map: gaugeTexture() }));
    gauge.position.set(0.55, 2.53, -5.0);
    gauge.rotation.x = -0.45;
    scene.add(gauge);
    const needleGeo = new THREE.BoxGeometry(0.006, 0.052, 0.003);
    needleGeo.translate(0, 0.024, 0);
    this.needle = new THREE.Mesh(needleGeo, new THREE.MeshBasicMaterial({ color: 0xff3b2e }));
    const pivot = new THREE.Group();
    pivot.position.set(0.55, 2.53, -4.995);
    pivot.rotation.x = -0.45;
    pivot.add(this.needle);
    scene.add(pivot);
    // a brocade-covered tissue box on the dash (a classic)
    scene.add(box(0.26, 0.1, 0.14, brocade(base, 2, 1), -0.35, 2.47, -5.15, -0.12, 0.3));
    scene.add(box(0.08, 0.03, 0.03, new THREE.MeshLambertMaterial({ color: 0xffffff }), -0.35, 2.54, -5.15, 0, 0.3));

    // windscreen frame: A-pillars, header, sill
    const pillar = new THREE.MeshLambertMaterial({ color: 0x5a1020, emissive: 0x1a0306 });
    for (const x of [-1.19, 1.19]) scene.add(box(0.06, 1.3, 0.1, pillar, x, 3.0, -5.42));
    scene.add(box(2.46, 0.22, 0.3, dark, 0, 3.66, -5.36));
    scene.add(box(2.4, 0.05, 0.1, chromeM, 0, 2.42, -5.46));
    // fringed curtain across the top of the windscreen, with gold tassels
    scene.add(box(2.24, 0.2, 0.04, brocade(base, 14, 1.3), 0, 3.46, -5.38));
    for (let x = -1.06; x <= 1.06; x += 0.1) {
      scene.add(box(0.025, 0.1, 0.025, gold, x, 3.32, -5.38));
      scene.add(box(0.04, 0.035, 0.04, gold, x, 3.26, -5.38));
    }
    // ceiling and doors in brocade; side window frames
    scene.add(box(2.46, 0.06, 2.3, brocade(base, 14, 13), 0, 3.76, -4.4));
    for (const s of [-1, 1]) {
      scene.add(box(0.06, 1.1, 2.1, brocade(base, 12, 6), s * 1.2, 1.92, -4.42));
      scene.add(box(0.05, 0.03, 2.1, gold, s * 1.17, 2.48, -4.42));
      scene.add(box(0.1, 0.18, 2.1, dark, s * 1.2, 3.62, -4.42));
      scene.add(box(0.1, 1.3, 0.12, dark, s * 1.2, 3.0, -3.42));
    }

    // little chandelier hanging from the ceiling
    this.chandelier.position.set(-0.05, 3.73, -4.95);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.16, 4), gold);
    chain.position.y = -0.08;
    this.chandelier.add(chain);
    const crystal = new THREE.MeshBasicMaterial({ color: 0xfff2c8 });
    const drop = new THREE.Mesh(new THREE.OctahedronGeometry(0.045), crystal);
    drop.position.y = -0.2;
    drop.scale.y = 1.6;
    this.chandelier.add(drop);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.022), crystal);
      d.position.set(Math.cos(a) * 0.07, -0.19, Math.sin(a) * 0.07);
      d.scale.y = 1.8;
      this.chandelier.add(d);
    }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.008, 4, 12), gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.16;
    this.chandelier.add(ring);
    scene.add(this.chandelier);

    // steering wheel: almost flat, like a big truck's, on a column into the dash
    this.wheel.position.set(0.55, 2.5, -4.86);
    this.wheel.rotation.set(-1.0, 0, 0, "XYZ");
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.028, 6, 20), new THREE.MeshPhongMaterial({ color: 0xc0283a, emissive: 0x30060a, shininess: 50, specular: 0xffd0d0, flatShading: true }));
    this.wheel.add(rim);
    for (const a of [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.02), chromeM);
      spoke.rotation.z = a;
      spoke.position.set(-Math.sin(a) * 0.11, -Math.cos(a) * 0.11, 0);
      this.wheel.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 10), gold);
    hub.rotation.x = Math.PI / 2;
    this.wheel.add(hub);
    scene.add(this.wheel);
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.5, 8), dark);
    column.position.set(0.55, 2.32, -5.03);
    column.rotation.x = 0.57;
    scene.add(column);

    // white work gloves at ten to two, and the driver's sleeves
    const glove = new THREE.MeshLambertMaterial({ color: GLOVE, emissive: 0x4a4a46 });
    for (const a of [-0.95, 0.95]) {
      const h = new THREE.Group();
      h.position.set(Math.sin(a) * 0.23, Math.cos(a) * 0.23, 0.01);
      h.rotation.z = -a;
      h.add(box(0.075, 0.1, 0.07, glove, 0, 0, 0.015));
      h.add(box(0.06, 0.04, 0.06, new THREE.MeshLambertMaterial({ color: SKIN }), 0, -0.07, 0.02));
      this.wheel.add(h);
      this.hands.push(h);
    }
    const sleeve = new THREE.MeshLambertMaterial({ color: SLEEVE });
    for (let k = 0; k < 2; k++) {
      const g = new THREE.BoxGeometry(0.075, 0.075, 1);
      g.translate(0, 0, 0.5);
      const arm = new THREE.Mesh(g, sleeve);
      scene.add(arm);
      this.arms.push(arm);
    }

    // fender mirrors out front, each showing a little render of the road behind
    for (const s of [1, -1]) {
      const x = s * 1.78;
      const target = new THREE.WebGLRenderTarget(48, 84, { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter });
      const geo = new THREE.PlaneGeometry(0.2, 0.36);
      // a mirror shows the scene flipped left-right
      const uv = geo.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: target.texture }));
      mesh.position.set(x, 2.82, -5.9);
      mesh.rotation.y = s * 0.35;
      scene.add(mesh);
      const frame = box(0.25, 0.41, 0.05, dark, x, 2.82, -5.93, 0, s * 0.35);
      scene.add(frame);
      const stay = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.9, 5), chromeM);
      stay.position.set(x - s * 0.12, 2.4, -5.75);
      stay.rotation.x = 0.5;
      scene.add(stay);
      const cam = new THREE.PerspectiveCamera(26, 48 / 84, 0.5, 260);
      this.mirrors.push({ mesh, target, cam, from: new THREE.Vector3(s * 1.6, 2.9, -5.6), to: new THREE.Vector3(s * 2.3, 1.8, 30) });
    }

    scene.traverse((o) => {
      o.frustumCulled = false;
    });
  }

  /** Matches the cockpit lights to the world's (colours set per stage, sun direction per frame). */
  setLights(hemiSky: THREE.Color, hemiGround: THREE.Color, hemi: number, sun: THREE.Color, sunPower: number, night: boolean): void {
    this.hemi.color.copy(hemiSky);
    this.hemi.groundColor.copy(hemiGround);
    this.hemi.intensity = hemi * (night ? 1.6 : 0.9);
    this.sun.color.copy(sun);
    this.sun.intensity = sunPower * 0.7;
  }

  /**
   * Per frame: `latVel` is the truck's sideways speed (lane changes turn the
   * wheel and swing the chandelier), `kmh` drives the needle.
   */
  update(dt: number, latVel: number, kmh: number, time: number, speed: number, sunLocal: THREE.Vector3, aspect: number): void {
    const target = THREE.MathUtils.clamp(-latVel * 0.45, -1.3, 1.3);
    this.steer += (target - this.steer) * Math.min(1, dt * 8);
    this.wheel.rotation.z = this.steer;
    this.needle.rotation.z = -((-135 + (Math.min(kmh, 120) / 120) * 270) * Math.PI) / 180;
    // chandelier: a damped pendulum pushed by the lane changes and the road
    this.swingVel += (-this.swing * 30 + latVel * 0.9 - this.swingVel * 2.2) * dt;
    this.swing += this.swingVel * dt;
    this.chandelier.rotation.z = this.swing + Math.sin(time * 9) * 0.01 * Math.min(1, speed / 20);
    // arms from the shoulders to the gloves
    this.wheel.updateMatrixWorld(true);
    this.arms.forEach((arm, k) => {
      const wrist = this.hands[k].localToWorld(this.v.set(0, -0.08, 0.03));
      const sh = this.shoulders[k];
      arm.position.copy(sh);
      arm.lookAt(wrist);
      arm.scale.set(1, 1, sh.distanceTo(wrist));
    });
    // head: a little bob with the road
    const bob = Math.sin(time * 7.3) * 0.006 * Math.min(1, speed / 15);
    this.camera.position.set(EYE.x, EYE.y + bob, EYE.z);
    this.camera.lookAt(LOOK.x - this.steer * 0.8, LOOK.y, LOOK.z);
    this.camera.fov = aspect < 1 ? 82 : 64;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.sun.position.copy(sunLocal).multiplyScalar(10);
  }
}
