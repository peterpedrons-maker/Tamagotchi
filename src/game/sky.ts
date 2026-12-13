import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { basic, ps1 } from "./ps1";
import { mulberry32 } from "./track";

export const HAZE = 0xc9dce6;

/** Sky dome, distant mountain ring (with Mt. Fuji) and clouds; follows the camera. */
export function makeSky(): THREE.Group {
  const group = new THREE.Group();

  // gradient dome
  const dome = new THREE.SphereGeometry(1500, 16, 12);
  const pos = dome.getAttribute("position");
  const colors = new Float32Array(pos.count * 3);
  const top = new THREE.Color(0x2f6fd0);
  const mid = new THREE.Color(0x7fb2e6);
  const hor = new THREE.Color(HAZE);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / 1500;
    if (t < 0.05) c.copy(hor);
    else if (t < 0.35) c.copy(hor).lerp(mid, (t - 0.05) / 0.3);
    else c.copy(mid).lerp(top, Math.min(1, (t - 0.35) / 0.5));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  dome.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const domeMesh = new THREE.Mesh(dome, basic({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  domeMesh.renderOrder = -10;
  group.add(domeMesh);

  const rand = mulberry32(42);
  const mountains = new GeoBuilder();
  const far = (r: number, a: number, w: number, h: number, color: number) => {
    mountains.cone(w, h, 5, color, [Math.sin(a) * r, h / 2 - 30, -Math.cos(a) * r], [0, rand() * 6, 0]);
  };
  for (let k = 0; k < 40; k++) {
    const a = (k / 40) * Math.PI * 2 + rand() * 0.1;
    far(1150, a, 140 + rand() * 120, 90 + rand() * 120, rand() < 0.5 ? 0x86a3ad : 0x7e9ba6);
  }
  for (let k = 0; k < 28; k++) {
    const a = (k / 28) * Math.PI * 2 + rand() * 0.2;
    far(900, a, 110 + rand() * 90, 50 + rand() * 70, rand() < 0.5 ? 0x7d9c8e : 0x75958a);
  }
  // Mt. Fuji, off to the right of the starting direction
  const fa = 0.9;
  mountains.cone(420, 360, 9, 0x6f8fb0, [Math.sin(fa) * 1300, 150, -Math.cos(fa) * 1300]);
  mountains.cone(150, 128, 9, 0xf2f5f8, [Math.sin(fa) * 1300, 268, -Math.cos(fa) * 1300]);
  const mMat = ps1(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
  const mMesh = new THREE.Mesh(mountains.build(), mMat);
  mMesh.renderOrder = -9;
  group.add(mMesh);

  const clouds = new GeoBuilder();
  for (let k = 0; k < 14; k++) {
    const a = rand() * Math.PI * 2;
    const r = 800 + rand() * 400;
    const y = 220 + rand() * 200;
    const x = Math.sin(a) * r;
    const z = -Math.cos(a) * r;
    for (let p = 0; p < 4; p++) {
      clouds.ico(30 + rand() * 30, p % 2 ? 0xffffff : 0xeef3f8, [x + (rand() - 0.5) * 120, y + rand() * 20, z + (rand() - 0.5) * 60], [1.8, 0.6, 1.2]);
    }
  }
  const cMesh = new THREE.Mesh(clouds.build(), basic({ vertexColors: true, fog: false }));
  cMesh.renderOrder = -8;
  group.add(cMesh);
  return group;
}
