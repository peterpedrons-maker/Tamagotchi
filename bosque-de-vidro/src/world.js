import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, fbm, noise3, clamp, smoothstep, lerp, softSpriteTexture, woodTexture, waterfallTexture, wingTexture } from './util.js';
import { mixCol } from './flora.js';
import { BIOMES } from './game.js';

// ---- the suiban: a wide, shallow ceramic tray (1 unit ≈ 25 cm) ----
export const HX = 1.9, HZ = 1.2, CORNER = 0.38;
export const WATER = 0.07;
const FLOOR = -0.05, RIM = 0.15;

export function sdTray(x, z) {
  const qx = Math.abs(x) - HX + CORNER, qz = Math.abs(z) - HZ + CORNER;
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - CORNER;
}
// terrain shape, re-seeded for every new world
const T = { ix: -0.25, iz: -0.15, isx: 1.15, isz: 0.62, ih: 0.44, hx: 1.05, hz: -0.55, hh: 0.36, bx: -1.2, bz: -0.72, bh: 0.26, o: 0 };
export function setTerrain(seed, biome) {
  const R = rng(seed + 99); const side = R() < 0.5 ? 1 : -1; const B = BIOMES[biome];
  Object.assign(T, {
    ix: -0.15 * side + (R() - 0.5) * 0.2, iz: -0.12 + (R() - 0.5) * 0.08, isx: 1.0 + R() * 0.3, isz: 0.55 + R() * 0.12, ih: 0.4 + R() * 0.08,
    hx: side * (0.9 + R() * 0.3), hz: -0.5 - R() * 0.15, hh: (0.25 + R() * 0.15) * (0.6 + B.spires * 0.35),
    bx: -side * (1.0 + R() * 0.3), bz: -0.62 - R() * 0.15, bh: (0.18 + R() * 0.12) * (0.6 + B.spires * 0.35), o: R() * 50,
  });
}
export function groundH(x, z) {
  const isl = Math.exp(-(((x - T.ix) / T.isx) ** 2 + ((z - T.iz) / T.isz) ** 2) * 1.6);
  const hill = Math.exp(-(((x - T.hx) / 0.52) ** 2 + ((z - T.hz) / 0.42) ** 2) * 1.4);
  const back = Math.exp(-(((x - T.bx) / 0.55) ** 2 + ((z - T.bz) / 0.36) ** 2) * 1.5);
  let h = -0.035 + T.ih * isl + T.hh * hill + T.bh * back;
  h += 0.05 * fbm(x * 2.2 + T.o, 0.3, z * 2.2) + 0.014 * fbm(x * 9, 1, z * 9 + T.o);
  h -= 0.12 * smoothstep(-0.3, 0, sdTray(x, z));
  return Math.max(h, FLOOR + 0.012);
}
export const bonsaiSpot = () => { const x = T.ix + 0.05, z = T.iz + 0.02; return new THREE.Vector3(x, groundH(x, z) - 0.03, z); };
export const onLand = (x, z, minH = WATER + 0.01) => sdTray(x, z) < -0.05 && groundH(x, z) >= minH;

const col = h => new THREE.Color(h);
function roundRect(hx, hz, r) {
  const s = new THREE.Shape();
  s.moveTo(-hx + r, -hz); s.lineTo(hx - r, -hz); s.quadraticCurveTo(hx, -hz, hx, -hz + r); s.lineTo(hx, hz - r); s.quadraticCurveTo(hx, hz, hx - r, hz);
  s.lineTo(-hx + r, hz); s.quadraticCurveTo(-hx, hz, -hx, hz - r); s.lineTo(-hx, -hz + r); s.quadraticCurveTo(-hx, -hz, -hx + r, -hz);
  return s;
}
function landSampler(minH = WATER + 0.008, margin = 0.05, avoid) {
  return R => { for (let i = 0; i < 40; i++) { const x = (R() * 2 - 1) * HX, z = (R() * 2 - 1) * HZ; if (sdTray(x, z) > -margin) continue; if (avoid && avoid(x, z)) continue; const h = groundH(x, z); if (h >= minH) return [x, h, z]; } return null; };
}

export function buildWorld(root, F, { seed, biome, maxAniso }) {
  const B = BIOMES[biome]; const W = { rocks: [], wetMats: [...F.wetMats], planted: [] };
  setTerrain(seed, biome);
  const R = rng(seed);
  const soft = softSpriteTexture();
  const spot = bonsaiSpot(); W.spot = spot;
  const nearBonsai = (x, z) => Math.hypot(x - spot.x, z - spot.z) < 0.14;

  // ---------- garden around the plinth, themed by region ----------
  const wood = woodTexture(); wood.repeat.set(3, 1); wood.anisotropy = maxAniso;
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.5, 3.1), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.6 }));
  plinth.position.y = -0.31; plinth.receiveShadow = true; plinth.castShadow = true; root.add(plinth); W.wetMats.push(plinth.material);
  const groundCol = biome === 'costa' ? '#b5a27a' : biome === 'campo' ? '#5d5a2c' : biome === 'montanha' ? '#4a4f45' : '#2b3a24';
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshStandardMaterial({ color: groundCol, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.56; ground.receiveShadow = true; root.add(ground); W.wetMats.push(ground.material);
  const stones = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.05, 7), new THREE.MeshStandardMaterial({ color: 0x6d6a62, roughness: 0.9 }), 26);
  { const m4 = new THREE.Matrix4(); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + R() * 0.1, d = 3.3 + R() * 0.5; m4.compose(new THREE.Vector3(Math.sin(a) * d, -0.54, Math.cos(a) * d * 0.8), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, R() * 3, 0)), new THREE.Vector3(0.35 + R() * 0.2, 1, 0.3 + R() * 0.15)); stones.setMatrixAt(i, m4); } }
  stones.receiveShadow = true; root.add(stones); W.wetMats.push(stones.material);
  const [bh, bs, bl] = B.bg;
  for (let i = 0; i < 46; i++) {
    const a = R() * Math.PI * 2, d = 9 + R() * 9;
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: new THREE.Color().setHSL(bh + (R() - 0.5) * 0.08, bs + R() * 0.15, bl * (0.4 + R() * 0.6)), transparent: true, opacity: 0.85, depthWrite: false }));
    m.position.set(Math.sin(a) * d, 0.5 + R() * 3.5, Math.cos(a) * d); m.scale.set(3 + R() * 5, 3 + R() * 5, 1); root.add(m);
  }
  if (biome === 'montanha') {
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI * 0.85 + i * 0.22 + R() * 0.1, d = 22 + R() * 4, h = 6 + R() * 6;
      const g = new THREE.ConeGeometry(4 + R() * 3, h, 7, 4); const p = g.attributes.position; const cs = [];
      for (let k = 0; k < p.count; k++) { const y = (p.getY(k) + h / 2) / h; p.setX(k, p.getX(k) * (1 + 0.12 * noise3(k, y, i))); const c = y > 0.62 ? col('#e8edf0') : mixCol(col('#3c4a52'), col('#6b7b84'), y); cs.push(c.r, c.g, c.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true })); m.position.set(Math.sin(a) * d, h / 2 - 0.6, Math.cos(a) * d); root.add(m);
    }
  }
  if (biome === 'costa') {
    const sea = new THREE.Mesh(new THREE.RingGeometry(9, 40, 64), new THREE.MeshStandardMaterial({ color: 0x3f7f8c, roughness: 0.25, metalness: 0.1 }));
    sea.rotation.x = -Math.PI / 2; sea.position.y = -0.53; root.add(sea);
  }

  // ---------- the tray ----------
  {
    const shape = roundRect(HX + 0.08, HZ + 0.08, CORNER + 0.08); shape.holes.push(roundRect(HX, HZ, CORNER));
    const rimGeo = new THREE.ExtrudeGeometry(shape, { depth: RIM - FLOOR + 0.02, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 24 });
    rimGeo.rotateX(-Math.PI / 2); rimGeo.translate(0, FLOOR - 0.02, 0);
    const glaze = new THREE.MeshPhysicalMaterial({ color: 0x35565f, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.15, sheen: 0.3, sheenColor: new THREE.Color('#9fc3c8') });
    const rim = new THREE.Mesh(rimGeo, glaze); rim.castShadow = true; rim.receiveShadow = true; root.add(rim);
    const bottom = new THREE.Mesh(new THREE.ShapeGeometry(roundRect(HX + 0.08, HZ + 0.08, CORNER + 0.08), 24), glaze); bottom.rotation.x = -Math.PI / 2; bottom.position.y = FLOOR - 0.021; root.add(bottom);
    const feet = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.05, 0.14), glaze, 4);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz], i) => feet.setMatrixAt(i, new THREE.Matrix4().makeTranslation(sx * (HX - 0.25), FLOOR - 0.045, sz * (HZ - 0.15))));
    root.add(feet);
  }

  // ---------- terrain ----------
  {
    const NX = 230, NZ = 150, pos = [], colr = [], idx = [], map = new Int32Array((NX + 1) * (NZ + 1)).fill(-1);
    const soilD = col('#1e1812'), soilW = col('#2f2a22'), sand = col(biome === 'costa' ? '#bba57c' : '#6d6150'), mossD = col(B.ground[0]), mossL = col(B.ground[1]), mossY = col('#a9bd4c');
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
      const x = -HX + 2 * HX * i / NX, z = -HZ + 2 * HZ * j / NZ;
      if (sdTray(x, z) > 0.01) continue;
      const h = groundH(x, z); map[j * (NX + 1) + i] = pos.length / 3; pos.push(x, h, z);
      const n = fbm(x * 5, 1.7, z * 5), n2 = noise3(x * 16, 3.1, z * 16);
      let c;
      if (h < WATER - 0.012) c = mixCol(soilW, sand, 0.4 + n * 1.2 + B.sand * 0.3);
      else {
        c = mixCol(soilD, mixCol(mossD, mossL, 0.45 + n2 * 0.6), smoothstep(-0.2, 0.2, n + 0.18 * B.moss));
        if (n2 > 0.35) c = mixCol(c, mossY, 0.35);
        c = mixCol(c, B.sand > 0.5 ? sand : soilW, smoothstep(WATER + 0.035 + B.sand * 0.04, WATER, h));
      }
      colr.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const a = map[j * (NX + 1) + i], b = map[j * (NX + 1) + i + 1], c = map[(j + 1) * (NX + 1) + i], d = map[(j + 1) * (NX + 1) + i + 1];
      if (a < 0 || b < 0 || c < 0 || d < 0) continue; idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
    const terrain = new THREE.Mesh(g, mat); terrain.receiveShadow = true; root.add(terrain); W.terrain = terrain; W.wetMats.push(mat);
  }

  // ---------- rocks ----------
  const rockMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }); W.wetMats.push(rockMat);
  function makeRock(rs, x, z, h, w, opts = {}) {
    const Rr = rng(rs);
    const geo = mergeVertices(new THREE.IcosahedronGeometry(1, opts.detail ?? 5));
    const p = geo.attributes.position; const v = new THREE.Vector3(); const o = Rr() * 50;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = fbm(v.x * 1.5 + o, v.y * 1.5, v.z * 1.5 + o, 5), ridge = 1 - Math.abs(noise3(v.x * 3 + o, v.y * 3, v.z * 3)), stri = noise3(v.x * 9 + o, v.y * 1.6, v.z * 9);
      const r = 1 + 0.36 * n + 0.14 * ridge + 0.09 * stri + 0.03 * noise3(v.x * 22 + o, v.y * 6, v.z * 22);
      const taper = opts.spire ? 1 - 0.62 * smoothstep(-0.3, 1, v.y) : 1;
      v.multiplyScalar(r); v.x *= w * taper; v.z *= w * taper * 0.85; v.y = Math.max(v.y, -0.2) * h * (opts.spire ? 0.55 : 0.6);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal, colr = [];
    const g1 = col(B.rock[0]), g2 = col(B.rock[1]), mD = col(B.ground[0]), mL = col(B.ground[1]);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const ny = nrm.getY(i);
      const s = 0.5 + 0.65 * noise3(v.x * 14 + o, v.y * 3.5, v.z * 14);
      const cav = smoothstep(-0.25, 0.25, fbm(v.x * 5 + o, v.y * 5, v.z * 5));
      let c = mixCol(g1, g2, s * 0.8 + 0.05 + (ny > 0 ? ny * 0.15 : 0)).multiplyScalar(0.45 + 0.55 * cav);
      const moss = smoothstep(0.4, 0.8, ny) * smoothstep(-0.25, 0.2, fbm(v.x * 4 + o, v.y * 4, v.z * 4)) * (opts.moss ?? 1) * B.moss;
      if (moss > 0) c = mixCol(c, mixCol(mD, mL, 0.3 + s * 0.7), moss);
      if (biome === 'montanha' && v.y > h * 0.4 && ny > 0.5) c = mixCol(c, col('#eef2f4'), smoothstep(0.5, 0.85, ny) * 0.8);
      colr.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
    const m = new THREE.Mesh(geo, rockMat); m.position.set(x, groundH(x, z) - 0.02, z); m.rotation.y = Rr() * Math.PI * 2;
    m.castShadow = true; m.receiveShadow = true; root.add(m); W.rocks.push(m); return { m, top: m.position.y + h * 0.55 };
  }
  const spires = [];
  const nSp = Math.round(2 + B.spires * 2);
  for (let i = 0; i < nSp; i++) {
    const near = i % 2 ? [T.bx, T.bz] : [T.hx, T.hz];
    const x = near[0] + (R() - 0.5) * 0.6, z = near[1] + (R() - 0.5) * 0.25;
    if (sdTray(x, z) > -0.15 || Math.hypot(x - spot.x, z - spot.z) < 0.45) continue;
    spires.push(makeRock(seed + 11 + i, x, z, (0.55 + R() * 0.8) * (0.7 + B.spires * 0.3), 0.18 + R() * 0.16, { spire: true }));
  }
  for (let i = 0; i < 6; i++) {
    const pt = landSampler(WATER + 0.005, 0.15, (x, z) => Math.hypot(x - spot.x, z - spot.z) < 0.35)(R); if (!pt) continue;
    makeRock(seed + 40 + i, pt[0], pt[2], 0.08 + R() * 0.12, 0.07 + R() * 0.07, { detail: 4, moss: 1.2 });
  }
  // the frog's rock: by the water, in front of the island
  let frogRock = null;
  for (let i = 0; i < 400 && !frogRock; i++) { const x = T.ix + (R() - 0.5) * 1.2, z = T.iz + 0.3 + R() * 0.4; const h = groundH(x, z); if (h > WATER - 0.01 && h < WATER + 0.05 && sdTray(x, z) < -0.2) frogRock = makeRock(seed + 21, x, z, 0.16, 0.14, { detail: 4, moss: 1.3 }); }

  // ---------- native vegetation ----------
  const sampleMoss = landSampler(WATER + 0.008, 0.04, nearBonsai);
  F.moss(root, Math.round(20000 * B.moss), R2 => { const p = sampleMoss(R2); if (!p) return null; return fbm(p[0] * 5, 1.7, p[2] * 5) < -0.15 && R2() < 0.75 ? null : p; }, B.ground, seed + 1, Math.round(200 * B.moss));
  const sampleGrass = landSampler(WATER + 0.02, 0.05, nearBonsai);
  F.grass(root, Math.round(8000 * B.grass), R2 => { const p = sampleGrass(R2); if (!p) return null; const patch = noise3(p[0] * 3.5, 9, p[2] * 3.5); return patch < 0.05 ? null : [...p, (0.5 + patch) * (biome === 'campo' ? 1.6 : 1)]; }, biome === 'campo' ? ['#7a7a2e', '#d8c56a'] : biome === 'costa' ? ['#6f7a3a', '#c8c27a'] : ['#3d6e2a', '#a7c25a'], seed + 2);
  const nFerns = Math.round(3 + B.moss * 4);
  for (let i = 0; i < nFerns; i++) { const pt = landSampler(WATER + 0.03, 0.1, (x, z) => Math.hypot(x - spot.x, z - spot.z) < 0.4)(R); if (pt) F.fern(root, pt[0], pt[1], pt[2], 0.18 + R() * 0.12, 6 + Math.round(R() * 3), seed + 30 + i); }
  // small native trees on the back hills
  [[T.bx, T.bz], [T.hx, T.hz + 0.25]].forEach(([x0, z0], i) => {
    const x = x0 + (R() - 0.5) * 0.3, z = z0 + (R() - 0.5) * 0.15; if (!onLand(x, z, WATER + 0.05)) return;
    const y = groundH(x, z) - 0.02, h = 0.4 + R() * 0.25; const Rt = rng(seed + 300 + i);
    F.branch(root, [[x, y, z], [x + 0.03, y + h * 0.4, z], [x - 0.02, y + h * 0.75, z + 0.01], [x + 0.02, y + h, z]], 0.035, 0.01, seed + i, 40, 10);
    const pal = biome === 'montanha' || biome === 'costa' ? ['#0f2414', '#4f8a4a', '#7aa860', '#0a1a0e'] : ['#173d16', '#7fb04c', '#a9c25a', '#0d220c'];
    for (let k = 0; k < 4; k++) F.pad(root, new THREE.Vector3(x + (Rt() - 0.5) * 0.08, y + h * (0.45 + k * 0.18), z + (Rt() - 0.5) * 0.06), 0.15 - k * 0.025, seed * 10 + k + i * 7, pal, { flat: 0.35 });
  });

  // ---------- stone lantern ----------
  {
    let lx = T.ix - 0.55, lz = T.iz + 0.3; for (let i = 0; i < 30 && !onLand(lx, lz, WATER + 0.03); i++) { lx = T.ix + (R() - 0.5) * 1.2; lz = T.iz + (R() - 0.3) * 0.5; }
    const ly = groundH(lx, lz) - 0.01; const stone = new THREE.MeshStandardMaterial({ color: 0x8a877e, roughness: 0.95 }); W.wetMats.push(stone);
    const g = new THREE.Group(); const add = (geo, y) => { const m = new THREE.Mesh(geo, stone); m.position.y = y; m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    add(new THREE.CylinderGeometry(0.05, 0.06, 0.025, 6), 0.012); add(new THREE.CylinderGeometry(0.018, 0.022, 0.11, 8), 0.08);
    add(new THREE.CylinderGeometry(0.045, 0.035, 0.022, 6), 0.145); add(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 6), 0.18);
    add(new THREE.ConeGeometry(0.07, 0.045, 6), 0.226); add(new THREE.SphereGeometry(0.012, 10, 8), 0.256);
    const light = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.036, 6), new THREE.MeshStandardMaterial({ color: 0x221a10, emissive: new THREE.Color('#ffb85c'), emissiveIntensity: 0 }));
    light.position.y = 0.18; light.scale.set(1.05, 1, 1.05); g.add(light);
    g.position.set(lx, ly, lz); g.scale.setScalar(1.3); root.add(g);
    const pl = new THREE.PointLight(0xffb05a, 0, 0.9, 2); pl.position.set(lx, ly + 0.24, lz); root.add(pl);
    W.lantern = { mat: light.material, light: pl };
  }

  // ---------- water surface, pebbles, rain rings ----------
  {
    const surfGeo = new THREE.ShapeGeometry(roundRect(HX, HZ, CORNER), 24); surfGeo.rotateX(-Math.PI / 2);
    const surfMat = new THREE.MeshPhysicalMaterial({ color: biome === 'costa' ? 0x2a6a6a : 0x24504a, transparent: true, opacity: 0.6, roughness: 0.05, metalness: 0, ior: 1.33, specularIntensity: 0.8, envMapIntensity: 0.7, depthWrite: false });
    const surf = new THREE.Mesh(surfGeo, surfMat); surf.position.y = WATER; surf.renderOrder = 3; surf.receiveShadow = true; root.add(surf);
    W.waterSurface = surf; W.waterMat = surfMat;
    const pg = mergeVertices(new THREE.IcosahedronGeometry(1, 2)); const pp = pg.attributes.position; const v = new THREE.Vector3();
    for (let i = 0; i < pp.count; i++) { v.fromBufferAttribute(pp, i); v.multiplyScalar(1 + 0.18 * noise3(v.x * 2, v.y * 2, v.z * 2)); pp.setXYZ(i, v.x, v.y * 0.6, v.z * 0.85); }
    pg.computeVertexNormals();
    const n = Math.round(2600 * (1 + B.sand * 0.5)); const inst = new THREE.InstancedMesh(pg, new THREE.MeshStandardMaterial({ roughness: 0.45 }), n); W.wetMats.push(inst.material);
    const pal = ['#c98a4b', '#d9a86a', '#b07a45', '#e5c897', '#9a948a', '#a36a3c', '#7d7a73', '#eadbc0', '#cdb38f'].map(col);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); let k = 0;
    for (let i = 0; i < n * 10 && k < n; i++) {
      const x = (R() * 2 - 1) * HX, z = (R() * 2 - 1) * HZ; if (sdTray(x, z) > -0.03) continue;
      const h = groundH(x, z); if (h > WATER + 0.025) continue;
      const sc = 0.01 + Math.pow(R(), 1.6) * 0.03;
      p.set(x, h + sc * 0.25, z); q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.3, R() * 6, (R() - 0.5) * 0.3)); s.set(sc, sc, sc);
      m4.compose(p, q, s); inst.setMatrixAt(k, m4); inst.setColorAt(k, pal[(R() * pal.length) | 0].clone().multiplyScalar(0.45 + R() * 0.3)); k++;
    }
    inst.count = k; inst.receiveShadow = true; inst.castShadow = true; root.add(inst);
    const ringGeo = new THREE.RingGeometry(0.8, 1, 24);
    W.rings = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xe6f2f0, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = WATER + 0.002; m.renderOrder = 4; m.visible = false; root.add(m); return { m, t: 1 }; });
  }

  // ---------- waterfall off the tallest spire ----------
  {
    const wt = waterfallTexture(); wt.repeat.set(1, 2);
    const mat = new THREE.MeshBasicMaterial({ map: wt, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide, color: 0xf4fbf8 });
    const tall = spires.sort((a, b) => b.top - a.top)[0];
    W.waterfallTex = wt; W.waterfallMat = mat;
    if (tall && tall.top > 0.7) {
      const x = tall.m.position.x - Math.sign(tall.m.position.x) * 0.12, z = tall.m.position.z + 0.18, top = tall.top * 0.75, bottom = groundH(x, z + 0.05) + 0.01;
      if (top - bottom > 0.2) {
        const fall = new THREE.Mesh(new THREE.PlaneGeometry(0.06, top - bottom, 1, 10), mat);
        const fp = fall.geometry.attributes.position; for (let i = 0; i < fp.count; i++) { const t = (fp.getY(i) + (top - bottom) / 2) / (top - bottom); fp.setZ(i, (1 - t) * (1 - t) * 0.07); fp.setX(i, fp.getX(i) * (1 + (1 - t) * 0.9)); }
        fall.position.set(x, (top + bottom) / 2, z); root.add(fall);
      }
    }
  }

  // ---------- animals (shown when they live here) ----------
  {
    const top = frogRock ? new THREE.Vector3(frogRock.m.position.x, frogRock.top - 0.02, frogRock.m.position.z) : spot.clone().add(new THREE.Vector3(0.3, 0, 0.3));
    if (frogRock) { const rc = new THREE.Raycaster(new THREE.Vector3(top.x, 3, top.z), new THREE.Vector3(0, -1, 0)); frogRock.m.updateMatrixWorld(); const hit = rc.intersectObject(frogRock.m)[0]; if (hit) top.copy(hit.point); }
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
    frog.traverse(o => { o.castShadow = true; }); frog.position.copy(top); frog.rotation.y = 0.3; frog.scale.setScalar(1.4); root.add(frog);
    W.frog = { group: frog, base: top.clone(), hop: 0, body };

    const shrimpMat = new THREE.MeshPhysicalMaterial({ color: 0xe9714e, roughness: 0.3, clearcoat: 0.5 });
    const arc = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.014, 0, 0), new THREE.Vector3(0, 0.006, 0), new THREE.Vector3(0.014, 0.001, 0), new THREE.Vector3(0.019, -0.005, 0)]);
    const shrimpGeo = new THREE.TubeGeometry(arc, 12, 0.004, 8, false);
    W.shrimp = Array.from({ length: 5 }, (_, i) => { const m = new THREE.Mesh(shrimpGeo, shrimpMat); root.add(m); return { m, a: i * 1.3, sp: 0.12 + i * 0.03 }; });
    const fishGeo = new THREE.SphereGeometry(0.03, 16, 10); fishGeo.scale(1, 0.38, 0.32);
    const tail = new THREE.ConeGeometry(0.012, 0.022, 4); tail.rotateZ(Math.PI / 2); tail.translate(-0.04, 0, 0);
    const koi = [0xf2f0ea, 0xf07a2a, 0xe8e2d8, 0xd9472b].map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.25, clearcoat: 1 }));
    W.fish = Array.from({ length: 4 }, (_, i) => { const g = new THREE.Group(); const tl = new THREE.Mesh(tail, koi[(i + 1) % 4]); g.add(new THREE.Mesh(fishGeo, koi[i]), tl); root.add(g); return { g, tail: tl, a: i * 1.6, sp: 0.18 + i * 0.04, dir: 1 }; });

    const wing = new THREE.PlaneGeometry(0.06, 0.06); wing.translate(0.03, 0, 0);
    const wmat = new THREE.MeshStandardMaterial({ map: wingTexture(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.6 });
    W.butterflies = [0, 1].map(i => {
      const g = new THREE.Group(); const l = new THREE.Mesh(wing, wmat), r = new THREE.Mesh(wing, wmat); r.scale.x = -1;
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.003, 0.03, 4, 6), new THREE.MeshStandardMaterial({ color: 0x2a1a0e })); body.rotation.x = Math.PI / 2;
      const wings = new THREE.Group(); wings.add(l, r); wings.rotation.x = -Math.PI / 2; g.add(wings, body); root.add(g); return { g, l, r, ph: i * 2.7 };
    });
  }

  // ---------- mist, fireflies, falling leaves ----------
  {
    W.mist = [];
    for (let i = 0; i < 34; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xeef4ec, transparent: true, opacity: 0, depthWrite: false }));
      m.position.set((R() * 2 - 1) * HX * 0.9, 0.12 + R() * 0.6, (R() * 2 - 1) * HZ * 0.9); m.scale.setScalar(0.6 + R() * 0.9); m.renderOrder = 5; root.add(m);
      W.mist.push({ s: m, base: m.position.clone(), ph: R() * 6 });
    }
    const n = 46, ff = new Float32Array(n * 3); W.flies = Array.from({ length: n }, () => ({ x: (R() * 2 - 1) * 1.6, y: 0.15 + R() * 1.2, z: (R() * 2 - 1) * 1.0, ph: R() * 6, sp: 0.3 + R() * 0.5 }));
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(ff, 3));
    W.fliesMat = new THREE.PointsMaterial({ map: soft, color: 0xe4f59a, size: 0.07, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    W.fliesPts = new THREE.Points(fg, W.fliesMat); W.fliesPts.renderOrder = 7; root.add(W.fliesPts);
    const fl = new THREE.PlaneGeometry(0.035, 0.035); W.falling = [];
    const leafM = new THREE.MeshStandardMaterial({ map: F.leafTex, alphaTest: 0.5, side: THREE.DoubleSide, color: 0x8cc35a });
    const mapleM = new THREE.MeshStandardMaterial({ map: F.mapleTex, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xe0602e });
    for (let i = 0; i < 80; i++) { const m = new THREE.Mesh(fl, i % 3 ? leafM : mapleM); m.visible = false; root.add(m); W.falling.push({ m, v: new THREE.Vector3(), spin: new THREE.Vector3(), alive: false }); }
  }

  // ---------- planting ----------
  W.addPlant = (type, x, z, ps) => {
    const g = new THREE.Group(); root.add(g); const y = groundH(x, z);
    const near = r => R2 => { const a = R2() * 6.28, d = Math.sqrt(R2()) * r; const px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; return onLand(px, pz, WATER + 0.005) ? [px, groundH(px, pz), pz] : null; };
    if (type === 'musgo') F.moss(g, 260, near(0.13), ['#1d4416', '#86bd45'], ps, 14);
    else if (type === 'grama') F.grass(g, 160, near(0.1), ['#3d6e2a', '#b5cf62'], ps);
    else if (type === 'samambaia') F.fern(g, x, y, z, 0.2, 8, ps);
    else if (type === 'cogumelo') F.mushrooms(g, x, y, z, ps, groundH);
    else if (type === 'azaleia') F.azalea(g, x, y, z, 0.1, ps);
    W.planted.push(g); return g;
  };
  return W;
}
