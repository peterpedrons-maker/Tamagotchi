import * as THREE from 'three';
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  rng, fbm, noise3, clamp, smoothstep, lerp,
  leafSprigTexture, softSpriteTexture, woodTexture, waterfallTexture, wingTexture,
  addWind, blossomTexture, mapleTexture, grassBladeGeometry,
} from './util.js';

// ---- the suiban: a wide, shallow ceramic tray (1 unit ≈ 25 cm) ----
export const HX = 1.9, HZ = 1.2, CORNER = 0.38;   // inner half-size and corner radius
export const WATER = 0.07;                         // water level inside the tray
const FLOOR = -0.05, RIM = 0.15;

export function sdTray(x, z) {
  const qx = Math.abs(x) - HX + CORNER, qz = Math.abs(z) - HZ + CORNER;
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - CORNER;
}
export function groundH(x, z) {
  const isl = Math.exp(-(((x + 0.25) / 1.15) ** 2 + ((z + 0.15) / 0.62) ** 2) * 1.6);
  const hill = Math.exp(-(((x - 1.05) / 0.52) ** 2 + ((z + 0.55) / 0.42) ** 2) * 1.4);
  const back = Math.exp(-(((x + 1.2) / 0.55) ** 2 + ((z + 0.72) / 0.36) ** 2) * 1.5);
  let h = -0.035 + 0.44 * isl + 0.36 * hill + 0.26 * back;
  h += 0.05 * fbm(x * 2.2, 0.3, z * 2.2) + 0.014 * fbm(x * 9, 1, z * 9);
  h -= 0.12 * smoothstep(-0.3, 0, sdTray(x, z));
  return Math.max(h, FLOOR + 0.012);
}

const col = h => new THREE.Color(h);
const tmpC = new THREE.Color();
const mixCol = (a, b, t) => tmpC.copy(a).lerp(b, clamp(t, 0, 1)).clone();
function roundRect(hx, hz, r) {
  const s = new THREE.Shape();
  s.moveTo(-hx + r, -hz); s.lineTo(hx - r, -hz); s.quadraticCurveTo(hx, -hz, hx, -hz + r); s.lineTo(hx, hz - r); s.quadraticCurveTo(hx, hz, hx - r, hz);
  s.lineTo(-hx + r, hz); s.quadraticCurveTo(-hx, hz, -hx, hz - r); s.lineTo(-hx, -hz + r); s.quadraticCurveTo(-hx, -hz, -hx + r, -hz);
  return s;
}
function randOnLand(R, minH = WATER + 0.006, margin = 0.06) {
  for (let i = 0; i < 60; i++) { const x = (R() * 2 - 1) * HX, z = (R() * 2 - 1) * HZ; if (sdTray(x, z) > -margin) continue; const h = groundH(x, z); if (h >= minH) return [x, h, z]; }
  return null;
}

export function buildWorld(scene, maxAniso) {
  const W = { prunable: [], pads: [], falling: [], rocks: [], wetMats: [] };
  const R = rng(4321);
  const soft = softSpriteTexture();

  // ---------- garden: plinth, ground, stepping stones, distant blurred trees ----------
  const wood = woodTexture(); wood.repeat.set(3, 1); wood.anisotropy = maxAniso;
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.5, 3.1), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.6 }));
  plinth.position.y = -0.31; plinth.receiveShadow = true; plinth.castShadow = true; scene.add(plinth); W.wetMats.push(plinth.material);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshStandardMaterial({ color: 0x2b3a24, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.56; ground.receiveShadow = true; scene.add(ground); W.wetMats.push(ground.material);
  const stones = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.05, 7), new THREE.MeshStandardMaterial({ color: 0x6d6a62, roughness: 0.9 }), 26);
  { const m4 = new THREE.Matrix4(); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + R() * 0.1, d = 3.3 + R() * 0.5; m4.compose(new THREE.Vector3(Math.sin(a) * d, -0.54, Math.cos(a) * d * 0.8), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, R() * 3, 0)), new THREE.Vector3(0.35 + R() * 0.2, 1, 0.3 + R() * 0.15)); stones.setMatrixAt(i, m4); } }
  stones.receiveShadow = true; scene.add(stones); W.wetMats.push(stones.material);
  for (let i = 0; i < 46; i++) {
    const a = R() * Math.PI * 2, d = 9 + R() * 9;
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: new THREE.Color().setHSL(0.25 + R() * 0.08, 0.35 + R() * 0.2, 0.12 + R() * 0.14), transparent: true, opacity: 0.85, depthWrite: false }));
    m.position.set(Math.sin(a) * d, 0.5 + R() * 3.5, Math.cos(a) * d); m.scale.set(3 + R() * 5, 3 + R() * 5, 1); scene.add(m);
  }

  // ---------- the tray ----------
  {
    const shape = roundRect(HX + 0.08, HZ + 0.08, CORNER + 0.08); shape.holes.push(roundRect(HX, HZ, CORNER));
    const rimGeo = new THREE.ExtrudeGeometry(shape, { depth: RIM - FLOOR + 0.02, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 24 });
    rimGeo.rotateX(-Math.PI / 2); rimGeo.translate(0, FLOOR - 0.02, 0);
    const glaze = new THREE.MeshPhysicalMaterial({ color: 0x35565f, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.15, sheen: 0.3, sheenColor: new THREE.Color('#9fc3c8') });
    const rim = new THREE.Mesh(rimGeo, glaze); rim.castShadow = true; rim.receiveShadow = true; scene.add(rim);
    const bottom = new THREE.Mesh(new THREE.ShapeGeometry(roundRect(HX + 0.08, HZ + 0.08, CORNER + 0.08), 24), glaze); bottom.rotation.x = -Math.PI / 2; bottom.position.y = FLOOR - 0.021; scene.add(bottom);
    const feet = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.05, 0.14), glaze, 4);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz], i) => feet.setMatrixAt(i, new THREE.Matrix4().makeTranslation(sx * (HX - 0.25), FLOOR - 0.045, sz * (HZ - 0.15))));
    scene.add(feet);
  }

  // ---------- terrain ----------
  {
    const NX = 230, NZ = 150, pos = [], colr = [], idx = [], map = new Int32Array((NX + 1) * (NZ + 1)).fill(-1);
    const soilD = col('#1e1812'), soilW = col('#2f2a22'), sand = col('#6d6150'), mossD = col('#1d3f15'), mossL = col('#76a83c'), mossY = col('#a9bd4c');
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
      const x = -HX + 2 * HX * i / NX, z = -HZ + 2 * HZ * j / NZ;
      if (sdTray(x, z) > 0.01) continue;
      const h = groundH(x, z); map[j * (NX + 1) + i] = pos.length / 3; pos.push(x, h, z);
      const n = fbm(x * 5, 1.7, z * 5), n2 = noise3(x * 16, 3.1, z * 16);
      let c;
      if (h < WATER - 0.012) c = mixCol(soilW, sand, 0.4 + n * 1.2);
      else {
        c = mixCol(soilD, mixCol(mossD, mossL, 0.45 + n2 * 0.6), smoothstep(-0.2, 0.2, n + 0.18));
        if (n2 > 0.35) c = mixCol(c, mossY, 0.35);
        c = mixCol(c, soilW, smoothstep(WATER + 0.035, WATER, h));
      }
      colr.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const a = map[j * (NX + 1) + i], b = map[j * (NX + 1) + i + 1], c = map[(j + 1) * (NX + 1) + i], d = map[(j + 1) * (NX + 1) + i + 1];
      if (a < 0 || b < 0 || c < 0 || d < 0) continue; idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
    const terrain = new THREE.Mesh(g, mat); terrain.receiveShadow = true; scene.add(terrain); W.terrain = terrain; W.wetMats.push(mat);
  }

  // ---------- rocks ----------
  const rockMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }); W.wetMats.push(rockMat);
  function makeRock(seed, x, z, h, w, opts = {}) {
    const Rr = rng(seed);
    const geo = mergeVertices(new THREE.IcosahedronGeometry(1, opts.detail ?? 5));
    const p = geo.attributes.position; const v = new THREE.Vector3(); const o = Rr() * 50;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = fbm(v.x * 1.5 + o, v.y * 1.5, v.z * 1.5 + o, 5), ridge = 1 - Math.abs(noise3(v.x * 3 + o, v.y * 3, v.z * 3)), stri = noise3(v.x * 9 + o, v.y * 1.6, v.z * 9);
      const r = 1 + 0.36 * n + 0.14 * ridge + 0.09 * stri + 0.03 * noise3(v.x * 22 + o, v.y * 6, v.z * 22);
      const taper = opts.spire ? 1 - 0.62 * smoothstep(-0.3, 1, v.y) : 1;
      v.multiplyScalar(r); v.x *= w * taper; v.z *= w * taper * (opts.depth ?? 0.85); v.y = Math.max(v.y, -0.2) * h * (opts.spire ? 0.55 : 0.6);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal, colr = [];
    const g1 = col(opts.dark ?? '#1d201e'), g2 = col(opts.light ?? '#727a73'), mD = col('#1f4a17'), mL = col('#8cbc48');
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const ny = nrm.getY(i);
      const s = 0.5 + 0.65 * noise3(v.x * 14 + o, v.y * 3.5, v.z * 14);
      const cav = smoothstep(-0.25, 0.25, fbm(v.x * 5 + o, v.y * 5, v.z * 5));
      let c = mixCol(g1, g2, s * 0.8 + 0.05 + (ny > 0 ? ny * 0.15 : 0)).multiplyScalar(0.45 + 0.55 * cav);
      const moss = smoothstep(0.4, 0.8, ny) * smoothstep(-0.25, 0.2, fbm(v.x * 4 + o, v.y * 4, v.z * 4)) * (opts.moss ?? 1);
      if (moss > 0) c = mixCol(c, mixCol(mD, mL, 0.3 + s * 0.7), moss);
      colr.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
    const m = new THREE.Mesh(geo, rockMat); m.position.set(x, groundH(x, z) - 0.02, z); m.rotation.y = Rr() * Math.PI * 2;
    m.castShadow = true; m.receiveShadow = true; scene.add(m); W.rocks.push(m); return m;
  }
  makeRock(11, 1.0, -0.6, 1.5, 0.36, { spire: true });
  makeRock(12, 0.68, -0.78, 1.0, 0.25, { spire: true });
  makeRock(13, 1.38, -0.5, 0.75, 0.22, { spire: true });
  makeRock(14, -1.25, -0.78, 0.95, 0.27, { spire: true });
  makeRock(15, -0.85, -0.85, 0.6, 0.18, { spire: true });
  const frogRock = makeRock(21, 0.38, 0.34, 0.16, 0.14, { detail: 4, moss: 1.3 });
  makeRock(22, -0.02, 0.32, 0.1, 0.09, { detail: 4 });
  makeRock(23, 0.72, 0.05, 0.13, 0.1, { detail: 4 });
  makeRock(24, -1.05, 0.25, 0.12, 0.12, { detail: 4 });
  makeRock(25, 0.15, -0.55, 0.2, 0.12, { detail: 4 });
  makeRock(26, -0.68, 0.38, 0.08, 0.08, { detail: 4 });

  // ---------- bark tubes ----------
  const barkMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }); W.wetMats.push(barkMat);
  function branch(points, r0, r1, seed, seg = 70, rad = 14, tone = 0) {
    const curve = new THREE.CatmullRomCurve3(points.map(p => p instanceof THREE.Vector3 ? p : new THREE.Vector3(...p)), false, 'catmullrom', 0.5);
    const fr = curve.computeFrenetFrames(seg, false); const pos = [], colr = [], idx = [];
    const dk = col(tone ? '#2b2420' : '#2a2018'), md = col(tone ? '#5d5149' : '#5e4a38'), lt = col('#b3a184'), mossC = col('#4f7a2c');
    for (let i = 0; i <= seg; i++) {
      const t = i / seg, P = curve.getPointAt(t), N = fr.normals[i], B = fr.binormals[i];
      const r = lerp(r0, r1, Math.pow(t, 0.7)) * (1 + 0.1 * Math.sin(t * 23 + seed));
      for (let j = 0; j <= rad; j++) {
        const a = j / rad * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        const bump = 1 + 0.16 * noise3(t * 30 + seed, ca * 1.5, sa * 1.5) + 0.06 * noise3(t * 90, ca * 4, sa * 4 + seed);
        const dx = N.x * ca + B.x * sa, dy = N.y * ca + B.y * sa, dz = N.z * ca + B.z * sa;
        pos.push(P.x + dx * r * bump, P.y + dy * r * bump, P.z + dz * r * bump);
        const s = 0.5 + 0.5 * noise3(ca * 2.5 + seed, sa * 2.5, t * 45);
        let c = mixCol(dk, md, s * 1.2);
        const jin = tone ? 0 : smoothstep(0.75, 1, Math.cos(a - 2.2)) * smoothstep(0.08, 0.2, t) * smoothstep(0.75, 0.5, t);
        c = mixCol(c, lt, Math.max(jin * 0.85, (bump - 1) * 1.8));
        if (dy > 0.45) c = mixCol(c, mossC, 0.4 * smoothstep(0.45, 0.9, dy) * (1 - t));
        colr.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, b = a + rad + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, barkMat); m.castShadow = true; m.receiveShadow = true; scene.add(m); return curve;
  }

  // ---------- foliage pads ----------
  const leafTex = leafSprigTexture(); leafTex.anisotropy = maxAniso;
  const leafMat = addWind(new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.7 }), 'leaf', 0.022);
  const leafDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTex, alphaTest: 0.5 });
  const mapleTex = mapleTexture(); mapleTex.anisotropy = maxAniso;
  const mapleMat = addWind(new THREE.MeshStandardMaterial({ map: mapleTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.65 }), 'leaf', 0.03);
  const mapleDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: mapleTex, alphaTest: 0.5 });
  const leafGeo = new THREE.PlaneGeometry(1, 1);
  function pad(center, r, seed, palette, opts = {}) {
    const Rp = rng(seed); const ry = r * (opts.flat ?? 0.5); const n = Math.min(4800, Math.round(r * r * (opts.density ?? 48000)));
    const group = new THREE.Group(); group.position.copy(center); scene.add(group);
    const core = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: palette[3] || 0x0e1f0a, roughness: 1 }));
    core.scale.set(r * 0.86, ry * 0.8, r * 0.86); core.position.y = -ry * 0.1; core.castShadow = true; group.add(core);
    const inst = new THREE.InstancedMesh(leafGeo, opts.mat || leafMat, n); inst.customDepthMaterial = opts.depth || leafDepth; inst.castShadow = true; inst.receiveShadow = true;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const dark = col(palette[0]), light = col(palette[1]), warm = col(palette[2]); const positions = [];
    for (let i = 0; i < n; i++) {
      const u = Rp() * 2 - 1, th = Rp() * Math.PI * 2, d = Math.pow(Rp(), 0.3);
      const sx = Math.sqrt(1 - u * u) * Math.cos(th), sz = Math.sqrt(1 - u * u) * Math.sin(th);
      const lobe = 1 + 0.22 * noise3(sx * 2 + seed, u * 2, sz * 2);
      p.set(sx * r * d * lobe, u * ry * d * lobe + (u < 0 ? u * ry * 0.2 : 0), sz * r * d * lobe);
      e.set(Rp() * Math.PI, Rp() * Math.PI * 2, Rp() * Math.PI); q.setFromEuler(e);
      const sc = (0.032 + Rp() * 0.024) * (0.85 + r * 0.8) * (opts.size ?? 1); s.set(sc, sc, sc);
      m4.compose(p, q, s); inst.setMatrixAt(i, m4);
      const lt = 0.12 + 0.62 * (u * 0.5 + 0.5) + 0.3 * d - 0.2 + (Rp() - 0.5) * 0.32;
      let c = mixCol(dark, light, lt); if (Rp() < 0.14) c = mixCol(c, warm, 0.55);
      inst.setColorAt(i, c); positions.push(p.clone());
    }
    inst.instanceMatrix.needsUpdate = true; inst.instanceColor.needsUpdate = true; group.add(inst);
    const padObj = { group, inst, core, r, ry, positions, removed: new Set() };
    W.pads.push(padObj); if (opts.prunable) { core.userData.pad = padObj; W.prunable.push(core); }
    return padObj;
  }

  // ---------- the big bonsai (procedural) ----------
  {
    const Rb = rng(77); const bx = -0.42, bz = -0.12, by = groundH(bx, bz) - 0.04;
    const B = (x, y, z) => new THREE.Vector3(bx + x, by + y, bz + z);
    const trunkPts = [B(0, 0, 0), B(0.13, 0.3, 0.06), B(-0.12, 0.62, 0.02), B(-0.04, 0.92, -0.08), B(0.14, 1.16, -0.04), B(0.06, 1.4, 0.0)];
    const trunk = branch(trunkPts, 0.15, 0.045, 1, 140, 22); W.snailCurve = trunk;
    const pal = ['#11280c', '#74ad3b', '#a8b648', '#0c1d08'];
    pad(B(0.06, 1.52, 0), 0.36, 900, pal, { prunable: true, flat: 0.45 });
    const golden = 2.39996;
    for (let k = 0; k < 8; k++) {
      const t = 0.3 + k * 0.083; const P = trunk.getPointAt(t);
      const ang = k * golden + 0.6, len = lerp(0.85, 0.42, k / 7) * (0.85 + Rb() * 0.3);
      const dir = new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang) * 0.75);
      const rt = lerp(0.15, 0.045, Math.pow(t, 0.7)) * 0.42;
      const mid = P.clone().addScaledVector(dir, len * 0.5).add(new THREE.Vector3(0, 0.06 + Rb() * 0.05, 0));
      const end = P.clone().addScaledVector(dir, len).add(new THREE.Vector3(0, -0.03 + Rb() * 0.08, 0));
      branch([P, mid, end], rt, rt * 0.3, 10 + k, 40, 10);
      const pr = lerp(0.36, 0.24, k / 7) * (0.85 + Rb() * 0.25);
      pad(end.clone().add(new THREE.Vector3(0, 0.05, 0)), pr, 910 + k, pal, { prunable: true, flat: 0.42 });
      if (Rb() < 0.65) {
        const sdir = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), (Rb() < 0.5 ? 1 : -1) * (0.7 + Rb() * 0.5));
        const send = mid.clone().addScaledVector(sdir, len * 0.4).add(new THREE.Vector3(0, 0.04, 0));
        branch([mid, mid.clone().lerp(send, 0.5).add(new THREE.Vector3(0, 0.03, 0)), send], rt * 0.5, rt * 0.2, 30 + k, 24, 8);
        pad(send.clone().add(new THREE.Vector3(0, 0.04, 0)), pr * 0.62, 930 + k, pal, { prunable: true, flat: 0.45 });
      }
    }
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * Math.PI * 2 + Rb() * 0.4, d = 0.25 + Rb() * 0.2; const ex = bx + Math.cos(a) * d, ez = bz + Math.sin(a) * d;
      branch([B(0, 0.08, 0), B(Math.cos(a) * d * 0.4, 0.04, Math.sin(a) * d * 0.4), new THREE.Vector3(ex, groundH(ex, ez) - 0.02, ez)], 0.07, 0.012, 50 + k, 24, 10);
    }
  }

  // ---------- red Japanese maple ----------
  {
    const mx = 0.46, mz = -0.22, my = groundH(mx, mz) - 0.02;
    const M = (x, y, z) => new THREE.Vector3(mx + x, my + y, mz + z);
    const trunk = branch([M(0, 0, 0), M(0.04, 0.22, 0), M(-0.03, 0.45, 0.02), M(0.02, 0.62, -0.02)], 0.05, 0.018, 60, 60, 12, 1);
    const pal = ['#5a120c', '#e0552e', '#f29a3a', '#3a0b07'];
    const opts = { mat: mapleMat, depth: mapleDepth, flat: 0.6, density: 30000, size: 1.15 };
    pad(M(0.02, 0.72, -0.02), 0.24, 960, pal, opts);
    [[0.22, 0.5, 0.06, 0.16], [-0.2, 0.46, -0.04, 0.15], [0.05, 0.4, 0.18, 0.13], [0.1, 0.58, -0.18, 0.14]].forEach(([x, y, z, r], i) => {
      const P = trunk.getPointAt(0.45 + i * 0.1); branch([P, P.clone().lerp(M(x, y, z), 0.5).add(new THREE.Vector3(0, 0.03, 0)), M(x, y, z)], 0.016, 0.006, 70 + i, 20, 8, 1);
      pad(M(x, y + 0.04, z), r, 961 + i, pal, opts);
    });
  }

  // ---------- small pines on the back hills ----------
  [[-1.2, -0.55, 0.62, 300], [1.25, -0.2, 0.5, 301], [-0.95, -0.62, 0.42, 302]].forEach(([x, z, h, seed]) => {
    const y = groundH(x, z) - 0.02; const Rt = rng(seed);
    branch([[x, y, z], [x + 0.03, y + h * 0.4, z], [x - 0.02, y + h * 0.75, z + 0.01], [x + 0.02, y + h, z]], 0.035, 0.01, seed, 40, 10);
    const pal = ['#0f2414', '#4f8a4a', '#7aa860', '#0a1a0e'];
    for (let k = 0; k < 4; k++) pad(new THREE.Vector3(x + (Rt() - 0.5) * 0.08, y + h * (0.45 + k * 0.18), z + (Rt() - 0.5) * 0.06), 0.16 - k * 0.03, seed * 10 + k, pal, { flat: 0.35 });
  });

  // ---------- azaleas in bloom ----------
  {
    const bloomMat = addWind(new THREE.MeshStandardMaterial({ map: blossomTexture(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6 }), 'leaf', 0.02);
    const flowers = []; const m4 = new THREE.Matrix4();
    const pinks = ['#f28aa8', '#f6b3c6', '#e85d8a', '#fbd3de'].map(col);
    [[-0.95, -0.25, 0.14], [0.08, 0.12, 0.11], [-0.12, -0.5, 0.12], [-1.25, 0.05, 0.1], [0.95, 0.22, 0.09]].forEach(([x, z, r], i) => {
      const h = groundH(x, z); if (h < WATER + 0.01) return;
      const c = new THREE.Vector3(x, h + r * 0.35, z);
      pad(c, r, 500 + i, ['#14300f', '#5f9636', '#86a83e', '#0c1d08'], { flat: 0.6, density: 40000 });
      const Rf = rng(600 + i);
      for (let k = 0; k < 160; k++) {
        const u = Rf() * 0.9 + 0.1, th = Rf() * 6.28;
        flowers.push([new THREE.Vector3(c.x + Math.sqrt(1 - u * u) * Math.cos(th) * r * 1.02, c.y + u * r * 0.62, c.z + Math.sqrt(1 - u * u) * Math.sin(th) * r * 1.02),
          new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + (Rf() - 0.5) * 0.8, 0, Rf() * 6)), new THREE.Vector3().setScalar(0.03 + Rf() * 0.015), pinks[(Rf() * 4) | 0]]);
      }
    });
    const fi = new THREE.InstancedMesh(leafGeo, bloomMat, flowers.length);
    flowers.forEach(([pp, qq, ss, cc], i) => { m4.compose(pp, qq, ss); fi.setMatrixAt(i, m4); fi.setColorAt(i, cc); });
    fi.castShadow = true; scene.add(fi);
  }

  // ---------- ferns ----------
  function frondGeo(len, seed) {
    const Rf = rng(seed); const pos = [], colr = []; const dk = col('#2a5a1e'), lt = col('#a9d06a');
    const at = t => [len * t, len * (0.55 * Math.sin(t * Math.PI * 0.7) - 0.45 * t * t), 0];
    const N = 26;
    for (let i = 2; i < N; i++) {
      const t = i / N, [x, y] = at(t), [x2, y2] = at(t + 0.01); const tl = Math.hypot(x2 - x, y2 - y); const ux = (x2 - x) / tl, uy = (y2 - y) / tl;
      const pl = len * 0.15 * Math.sin(Math.PI * Math.min(1, t * 1.08)) * (0.9 + Rf() * 0.2), pw = pl * 0.22;
      for (const side of [1, -1]) {
        const tipx = x + ux * pl * 0.35, tipy = y + uy * pl * 0.35 - pl * 0.08, tipz = side * pl, mz = side * pl * 0.45;
        const quad = [[x, y, 0], [x - ux * pw + ux * pl * 0.15, y - uy * pw + uy * pl * 0.15, mz], [tipx, tipy, tipz], [x + ux * pw + ux * pl * 0.2, y + uy * pw + uy * pl * 0.2, mz]];
        [[0, 1, 2], [0, 2, 3]].forEach(tri => tri.forEach(k => { pos.push(...quad[k]); const c = mixCol(dk, lt, 0.25 + t * 0.5 + (k === 2 ? 0.15 : 0) + Rf() * 0.1); colr.push(c.r, c.g, c.b); }));
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.computeVertexNormals(); return g;
  }
  const fernMat = addWind(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 }), 'height', 0.35);
  function fern(x, z, size, n, seed) {
    const h = groundH(x, z); if (h < WATER + 0.01) return;
    const Rf = rng(seed); const geos = [];
    for (let i = 0; i < n; i++) { const g = frondGeo(size * (0.7 + Rf() * 0.5), seed * 10 + i); g.applyMatrix4(new THREE.Matrix4().makeRotationY(i / n * Math.PI * 2 + Rf() * 0.5).multiply(new THREE.Matrix4().makeRotationZ(0.2 + Rf() * 0.35))); geos.push(g); }
    const mesh = new THREE.Mesh(mergeGeometries(geos), fernMat); mesh.position.set(x, h - 0.01, z); mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh);
  }
  fern(0.78, -0.4, 0.3, 9, 31); fern(1.2, -0.05, 0.22, 7, 32); fern(-0.75, -0.52, 0.26, 8, 33); fern(0.35, -0.6, 0.2, 7, 34);
  fern(-1.45, -0.35, 0.24, 8, 35); fern(1.45, -0.7, 0.2, 6, 36); fern(-0.2, -0.75, 0.22, 7, 37); fern(-0.62, 0.15, 0.18, 6, 38);

  // ---------- moss cushions + sporophytes ----------
  {
    const dome = new THREE.SphereGeometry(1, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2);
    const n = 24000; const inst = new THREE.InstancedMesh(dome, new THREE.MeshStandardMaterial({ roughness: 1 }), n); W.wetMats.push(inst.material);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const d = col('#163311'), l = col('#6aa036'), y = col('#a3b947'); let k = 0;
    for (let tries = 0; k < n && tries < n * 4; tries++) {
      const pt = randOnLand(R, WATER + 0.008, 0.04); if (!pt) continue; const [x, h, z] = pt;
      if (fbm(x * 5, 1.7, z * 5) < -0.15 && R() < 0.75) continue;
      const sc = 0.007 + Math.pow(R(), 2.6) * 0.032;
      p.set(x, h - sc * 0.3, z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), R() * 6); s.set(sc, sc * (0.35 + R() * 0.4), sc);
      m4.compose(p, q, s); inst.setMatrixAt(k, m4);
      let c = mixCol(d, l, 0.35 + noise3(x * 16, 2, z * 16) * 0.8 + R() * 0.25); if (R() < 0.15) c = mixCol(c, y, 0.5);
      inst.setColorAt(k, c); k++;
    }
    inst.count = k; inst.receiveShadow = true; inst.castShadow = true; scene.add(inst);
    const stalk = new THREE.CylinderGeometry(0.0012, 0.0016, 0.035, 4); stalk.translate(0, 0.0175, 0);
    const cap = new THREE.SphereGeometry(0.0035, 6, 4); cap.scale(1, 1.6, 1); cap.translate(0, 0.037, 0);
    const spo = new THREE.InstancedMesh(mergeGeometries([stalk, cap]), new THREE.MeshStandardMaterial({ color: 0x7a5530, roughness: 0.6 }), 260); let ks = 0;
    for (let i = 0; i < 3000 && ks < 260; i++) { const pt = randOnLand(R, WATER + 0.01); if (!pt || fbm(pt[0] * 5, 1.7, pt[2] * 5) < 0) continue; m4.compose(new THREE.Vector3(...pt), q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.4, 0, (R() - 0.5) * 0.4)), s.setScalar(0.7 + R() * 0.6)); spo.setMatrixAt(ks++, m4); }
    spo.count = ks; scene.add(spo);
  }

  // ---------- grass tufts ----------
  {
    const gmat = addWind(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), 'blade', 0.06);
    const n = 9000; const inst = new THREE.InstancedMesh(grassBladeGeometry(), gmat, n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); let k = 0;
    const g1 = col('#3d6e2a'), g2 = col('#a7c25a');
    for (let tries = 0; k < n && tries < n * 5; tries++) {
      const pt = randOnLand(R, WATER + 0.02, 0.05); if (!pt) continue; const [x, h, z] = pt;
      const patch = noise3(x * 3.5, 9, z * 3.5); if (patch < 0.05) continue;
      for (let j = 0; j < 6 && k < n; j++) {
        p.set(x + (R() - 0.5) * 0.04, h - 0.005, z + (R() - 0.5) * 0.04); q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.5, R() * 6.28, (R() - 0.5) * 0.5));
        s.set(0.01 + R() * 0.006, 0.05 + R() * 0.07 * (0.5 + patch), 1); m4.compose(p, q, s); inst.setMatrixAt(k, m4); inst.setColorAt(k, mixCol(g1, g2, R())); k++;
      }
    }
    inst.count = k; inst.receiveShadow = true; scene.add(inst);
  }

  // ---------- glow mushrooms ----------
  {
    const mushMat = new THREE.MeshStandardMaterial({ color: 0xe3dcc6, roughness: 0.5, emissive: new THREE.Color('#5cf0dc'), emissiveIntensity: 0 });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xf2ecdf, roughness: 0.6 });
    [[-0.22, 0.04], [-0.2, 0.06], [-0.25, 0.07], [0.62, -0.35], [0.64, -0.37], [-0.66, -0.3]].forEach(([x, z], i) => {
      const s = 0.8 + (i % 3) * 0.3, h = groundH(x, z);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.004 * s, 0.006 * s, 0.03 * s, 8), stemMat); stem.position.set(x, h + 0.015 * s, z);
      const capm = new THREE.Mesh(new THREE.SphereGeometry(0.016 * s, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mushMat); capm.scale.y = 0.6; capm.position.set(x, h + 0.029 * s, z);
      stem.castShadow = capm.castShadow = true; scene.add(stem, capm);
    });
    W.mushMat = mushMat;
  }

  // ---------- stone lantern ----------
  {
    const lx = -0.98, lz = 0.18, ly = groundH(lx, lz) - 0.01; const stone = new THREE.MeshStandardMaterial({ color: 0x8a877e, roughness: 0.95 }); W.wetMats.push(stone);
    const g = new THREE.Group(); const add = (geo, y) => { const m = new THREE.Mesh(geo, stone); m.position.y = y; m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    add(new THREE.CylinderGeometry(0.05, 0.06, 0.025, 6), 0.012); add(new THREE.CylinderGeometry(0.018, 0.022, 0.11, 8), 0.08);
    add(new THREE.CylinderGeometry(0.045, 0.035, 0.022, 6), 0.145); add(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 6), 0.18);
    add(new THREE.ConeGeometry(0.07, 0.045, 6), 0.226); add(new THREE.SphereGeometry(0.012, 10, 8), 0.256);
    const light = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.036, 6), new THREE.MeshStandardMaterial({ color: 0x221a10, emissive: new THREE.Color('#ffb85c'), emissiveIntensity: 0 }));
    light.position.y = 0.18; light.scale.set(1.05, 1, 1.05); g.add(light);
    g.position.set(lx, ly, lz); g.scale.setScalar(1.3); scene.add(g);
    const pl = new THREE.PointLight(0xffb05a, 0, 0.9, 2); pl.position.set(lx, ly + 0.24, lz); scene.add(pl);
    W.lantern = { mat: light.material, light: pl };
  }

  // ---------- water surface, pebbles, rain rings ----------
  {
    const surfGeo = new THREE.ShapeGeometry(roundRect(HX, HZ, CORNER), 24); surfGeo.rotateX(-Math.PI / 2);
    const surfMat = new THREE.MeshPhysicalMaterial({ color: 0x24504a, transparent: true, opacity: 0.6, roughness: 0.05, metalness: 0, ior: 1.33, specularIntensity: 0.8, envMapIntensity: 0.7, depthWrite: false });
    const surf = new THREE.Mesh(surfGeo, surfMat); surf.position.y = WATER; surf.renderOrder = 3; surf.receiveShadow = true; scene.add(surf);
    W.waterSurface = surf; W.waterMat = surfMat;
    const pg = mergeVertices(new THREE.IcosahedronGeometry(1, 2)); const pp = pg.attributes.position; const v = new THREE.Vector3();
    for (let i = 0; i < pp.count; i++) { v.fromBufferAttribute(pp, i); v.multiplyScalar(1 + 0.18 * noise3(v.x * 2, v.y * 2, v.z * 2)); pp.setXYZ(i, v.x, v.y * 0.6, v.z * 0.85); }
    pg.computeVertexNormals();
    const n = 2600; const inst = new THREE.InstancedMesh(pg, new THREE.MeshStandardMaterial({ roughness: 0.45 }), n); W.wetMats.push(inst.material);
    const pal = ['#c98a4b', '#d9a86a', '#b07a45', '#e5c897', '#9a948a', '#a36a3c', '#7d7a73', '#eadbc0', '#cdb38f'].map(col);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); let k = 0;
    for (let i = 0; i < n * 10 && k < n; i++) {
      const x = (R() * 2 - 1) * HX, z = (R() * 2 - 1) * HZ; if (sdTray(x, z) > -0.03) continue;
      const h = groundH(x, z); if (h > WATER + 0.025) continue;
      const sc = 0.01 + Math.pow(R(), 1.6) * 0.03;
      p.set(x, h + sc * 0.25, z); q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.3, R() * 6, (R() - 0.5) * 0.3)); s.set(sc, sc, sc);
      m4.compose(p, q, s); inst.setMatrixAt(k, m4); inst.setColorAt(k, pal[(R() * pal.length) | 0].clone().multiplyScalar(0.45 + R() * 0.3)); k++;
    }
    inst.count = k; inst.receiveShadow = true; inst.castShadow = true; scene.add(inst);
    const ringGeo = new THREE.RingGeometry(0.8, 1, 24);
    W.rings = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xe6f2f0, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = WATER + 0.002; m.renderOrder = 4; m.visible = false; scene.add(m); return { m, t: 1 }; });
  }

  // ---------- waterfall off the big spire ----------
  {
    const wt = waterfallTexture(); wt.repeat.set(1, 2);
    const mat = new THREE.MeshBasicMaterial({ map: wt, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide, color: 0xf4fbf8 });
    const x = 0.86, z = -0.36, top = 1.12, bottom = groundH(x, z + 0.05) + 0.01;
    const fall = new THREE.Mesh(new THREE.PlaneGeometry(0.07, top - bottom, 1, 10), mat);
    const fp = fall.geometry.attributes.position; for (let i = 0; i < fp.count; i++) { const t = (fp.getY(i) + (top - bottom) / 2) / (top - bottom); fp.setZ(i, (1 - t) * (1 - t) * 0.07); fp.setX(i, fp.getX(i) * (1 + (1 - t) * 0.9)); }
    fall.position.set(x, (top + bottom) / 2, z); scene.add(fall); W.waterfallTex = wt; W.waterfallMat = mat; W.waterfallBase = new THREE.Vector3(x, bottom, z + 0.06);
  }

  // ---------- frog ----------
  {
    const rc = new THREE.Raycaster(new THREE.Vector3(0.38, 3, 0.34), new THREE.Vector3(0, -1, 0)); frogRock.updateMatrixWorld(); const hit = rc.intersectObject(frogRock)[0];
    const top = hit ? hit.point : new THREE.Vector3(0.38, 0.2, 0.34);
    const frog = new THREE.Group(); const skin = new THREE.MeshPhysicalMaterial({ color: 0x6f9d3a, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.2 });
    const belly = new THREE.MeshStandardMaterial({ color: 0xe4ecc4, roughness: 0.5 }); const black = new THREE.MeshPhysicalMaterial({ color: 0x0a0b08, roughness: 0.1, clearcoat: 1 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.03, 24, 16), skin); body.scale.set(1, 0.68, 1.2); body.position.y = 0.022; frog.add(body);
    const bel = new THREE.Mesh(new THREE.SphereGeometry(0.026, 20, 12), belly); bel.scale.set(1, 0.5, 1.1); bel.position.set(0, 0.014, 0.008); frog.add(bel);
    [-1, 1].forEach(sd => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0095, 16, 12), skin); eye.position.set(sd * 0.015, 0.04, 0.02); frog.add(eye);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.0062, 12, 10), black); pupil.position.set(sd * 0.017, 0.042, 0.026); frog.add(pupil);
      const leg = new THREE.Mesh(new THREE.SphereGeometry(0.014, 14, 10), skin); leg.scale.set(0.8, 0.5, 1.3); leg.position.set(sd * 0.026, 0.008, -0.012); frog.add(leg);
      const arm = new THREE.Mesh(new THREE.SphereGeometry(0.007, 10, 8), skin); arm.scale.set(0.8, 0.6, 1.4); arm.position.set(sd * 0.02, 0.005, 0.03); frog.add(arm);
    });
    frog.traverse(o => { o.castShadow = true; }); frog.position.copy(top); frog.rotation.y = 0.3; frog.scale.setScalar(1.4); scene.add(frog);
    W.frog = { group: frog, base: top.clone(), hop: 0, body };
  }

  // ---------- snail on the trunk ----------
  {
    const P = W.snailCurve.getPointAt(0.2);
    const sc2 = document.createElement('canvas'); sc2.width = sc2.height = 128; const sg = sc2.getContext('2d'); sg.fillStyle = '#c88a45'; sg.fillRect(0, 0, 128, 128); sg.strokeStyle = '#5a3416'; sg.lineWidth = 5; sg.beginPath(); for (let a = 0; a < 18; a += 0.1) { const rr = a * 3.4; const px = 64 + Math.cos(a) * rr, py = 64 + Math.sin(a) * rr; a ? sg.lineTo(px, py) : sg.moveTo(px, py); } sg.stroke();
    const shellTex = new THREE.CanvasTexture(sc2); shellTex.colorSpace = THREE.SRGBColorSpace;
    const snail = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.016, 20, 14), new THREE.MeshPhysicalMaterial({ map: shellTex, roughness: 0.3, clearcoat: 0.7 })); shell.scale.set(1, 1, 0.75); shell.rotation.y = Math.PI / 2;
    const bodyS = new THREE.Mesh(new THREE.CapsuleGeometry(0.005, 0.03, 4, 8), new THREE.MeshStandardMaterial({ color: 0xd9c7a2, roughness: 0.4 })); bodyS.rotation.z = Math.PI / 2; bodyS.position.set(0.006, -0.013, 0);
    snail.add(shell, bodyS); snail.position.copy(P).add(new THREE.Vector3(0.02, 0, 0.15)); scene.add(snail);
  }

  // ---------- water life ----------
  {
    const shrimpMat = new THREE.MeshPhysicalMaterial({ color: 0xe9714e, roughness: 0.3, clearcoat: 0.5 });
    const arc = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.014, 0, 0), new THREE.Vector3(0, 0.006, 0), new THREE.Vector3(0.014, 0.001, 0), new THREE.Vector3(0.019, -0.005, 0)]);
    const shrimpGeo = new THREE.TubeGeometry(arc, 12, 0.004, 8, false);
    W.shrimp = Array.from({ length: 5 }, (_, i) => { const m = new THREE.Mesh(shrimpGeo, shrimpMat); scene.add(m); return { m, a: i * 1.3, sp: 0.12 + i * 0.03 }; });
    const fishGeo = new THREE.SphereGeometry(0.03, 16, 10); fishGeo.scale(1, 0.38, 0.32);
    const tail = new THREE.ConeGeometry(0.012, 0.022, 4); tail.rotateZ(Math.PI / 2); tail.translate(-0.04, 0, 0);
    const koi = [0xf2f0ea, 0xf07a2a, 0xe8e2d8, 0xd9472b].map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.25, clearcoat: 1 }));
    W.fish = Array.from({ length: 4 }, (_, i) => { const g = new THREE.Group(); const tl = new THREE.Mesh(tail, koi[(i + 1) % 4]); g.add(new THREE.Mesh(fishGeo, koi[i]), tl); scene.add(g); return { g, tail: tl, a: i * 1.6, sp: 0.18 + i * 0.04, dir: 1 }; });
  }

  // ---------- butterflies ----------
  {
    const wing = new THREE.PlaneGeometry(0.06, 0.06); wing.translate(0.03, 0, 0);
    const wmat = new THREE.MeshStandardMaterial({ map: wingTexture(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.6 });
    W.butterflies = [0, 1].map(i => {
      const g = new THREE.Group(); const l = new THREE.Mesh(wing, wmat), r = new THREE.Mesh(wing, wmat); r.scale.x = -1;
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.003, 0.03, 4, 6), new THREE.MeshStandardMaterial({ color: 0x2a1a0e })); body.rotation.x = Math.PI / 2;
      const wings = new THREE.Group(); wings.add(l, r); wings.rotation.x = -Math.PI / 2; g.add(wings, body); scene.add(g); return { g, l, r, ph: i * 2.7 };
    });
  }

  // ---------- mist, fireflies, falling leaves ----------
  {
    W.mist = [];
    for (let i = 0; i < 34; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xeef4ec, transparent: true, opacity: 0, depthWrite: false }));
      m.position.set((R() * 2 - 1) * HX * 0.9, 0.12 + R() * 0.6, (R() * 2 - 1) * HZ * 0.9); m.scale.setScalar(0.6 + R() * 0.9); m.renderOrder = 5; scene.add(m);
      W.mist.push({ s: m, base: m.position.clone(), ph: R() * 6, life: -1 });
    }
    const n = 46, ff = new Float32Array(n * 3); W.flies = Array.from({ length: n }, () => ({ x: (R() * 2 - 1) * 1.6, y: 0.15 + R() * 1.2, z: (R() * 2 - 1) * 1.0, ph: R() * 6, sp: 0.3 + R() * 0.5 }));
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(ff, 3));
    W.fliesMat = new THREE.PointsMaterial({ map: soft, color: 0xe4f59a, size: 0.07, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    W.fliesPts = new THREE.Points(fg, W.fliesMat); W.fliesPts.renderOrder = 7; scene.add(W.fliesPts);
    const fl = new THREE.PlaneGeometry(0.035, 0.035);
    for (let i = 0; i < 80; i++) { const m = new THREE.Mesh(fl, new THREE.MeshStandardMaterial({ map: i % 3 ? leafTex : mapleTex, alphaTest: 0.5, side: THREE.DoubleSide, color: i % 3 ? 0x8cc35a : 0xe0602e })); m.visible = false; scene.add(m); W.falling.push({ m, v: new THREE.Vector3(), spin: new THREE.Vector3(), alive: false }); }
  }
  return W;
}
