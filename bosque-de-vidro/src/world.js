import * as THREE from 'three';
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  rng, fbm, noise3, clamp, smoothstep, lerp, insideOct, octVertex,
  leafSprigTexture, dropsTexture, softSpriteTexture, woodTexture, gravelTexture, waterfallTexture, wingTexture,
} from './util.js';

// ---- terrarium dimensions (1 unit ≈ 30 cm) ----
export const GLASS_A = 0.92;                        // apothem of the glass octagon
const C = GLASS_A / Math.cos(Math.PI / 8);           // circumradius
export const WALL_H = 1.6;
const ROOF_H = 2.06, ROOF_A = 0.5, ROOF_C = ROOF_A / Math.cos(Math.PI / 8);
export const WATER = 0.24;                           // water level
const SUB_TOP = 0.09;                                 // gravel substrate top
const INNER = 0.895;                                  // usable apothem inside the glass

const col = h => new THREE.Color(h);
const tmpC = new THREE.Color();
function mixCol(a, b, t) { return tmpC.copy(a).lerp(b, clamp(t, 0, 1)); }

export function groundH(x, z) {
  const back = smoothstep(0.45, -0.55, z);
  let h = 0.13 + 0.22 * back;
  h += 0.13 * Math.exp(-((x + 0.38) ** 2 + (z + 0.12) ** 2) / 0.06);
  h += 0.06 * Math.exp(-((x - 0.22) ** 2 + (z - 0.04) ** 2) / 0.02);
  h += 0.035 * fbm(x * 3.2, 0.5, z * 3.2);
  h -= 0.05 * smoothstep(0.35, 0.85, z);
  return Math.max(h, SUB_TOP + 0.005);
}

// ---------------------------------------------------------------------------
export function buildWorld(scene, maxAniso) {
  const W = { prunable: [], pads: [], swayers: [], mushrooms: [], update: [] };
  const R = rng(1234);

  // ---------- room: table, base, background bokeh ----------
  const wood = woodTexture(); wood.repeat.set(2, 1.2); wood.anisotropy = maxAniso;
  const table = new THREE.Mesh(new THREE.BoxGeometry(8, 0.2, 5), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.55, metalness: 0 }));
  table.position.y = -0.14; table.receiveShadow = true; scene.add(table);

  const metal = new THREE.MeshStandardMaterial({ color: 0x15181a, roughness: 0.35, metalness: 0.7 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(C + 0.03, C + 0.04, 0.045, 8, 1, false, Math.PI / 8), metal);
  base.position.y = -0.02; base.receiveShadow = true; base.castShadow = true; scene.add(base);

  const soft = softSpriteTexture();
  const bokehCols = ['#2f5a34', '#47703b', '#6a5a35', '#1f3b2a', '#8aa86a'];
  for (let i = 0; i < 18; i++) {
    const m = new THREE.SpriteMaterial({ map: soft, color: bokehCols[i % bokehCols.length], transparent: true, opacity: 0.18 + R() * 0.22, depthWrite: false, fog: false });
    const s = new THREE.Sprite(m); const a = R() * Math.PI * 2, d = 4 + R() * 3;
    s.position.set(Math.sin(a) * d, -0.2 + R() * 3.2, Math.cos(a) * d); s.scale.setScalar(1 + R() * 2.4); scene.add(s);
  }

  // ---------- substrate (gravel cross-section seen through the front glass) ----------
  const grav = gravelTexture(); grav.repeat.set(6, 0.5); grav.anisotropy = maxAniso;
  const subC = 0.915 / Math.cos(Math.PI / 8);
  const sub = new THREE.Mesh(new THREE.CylinderGeometry(subC, subC, SUB_TOP, 8, 1, true, Math.PI / 8), new THREE.MeshStandardMaterial({ map: grav, roughness: 0.9 }));
  sub.position.y = SUB_TOP / 2; scene.add(sub);

  // ---------- terrain ----------
  {
    const N = 170, pos = [], colr = [], idx = [], map = new Int32Array((N + 1) * (N + 1)).fill(-1);
    const soilD = col('#1d1712'), soilW = col('#2c271f'), mossD = col('#264b1b'), mossL = col('#8fc04c'), mossY = col('#b9cf5a');
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      const x = -1 + 2 * i / N, z = -1 + 2 * j / N;
      if (!insideOct(x, z, INNER + 0.03)) continue;
      const h = groundH(x, z); map[j * (N + 1) + i] = pos.length / 3; pos.push(x, h, z);
      const n = fbm(x * 6, 1.7, z * 6), n2 = noise3(x * 18, 3.1, z * 18);
      let c;
      if (h < WATER - 0.01) c = mixCol(soilW, col('#4a4234'), 0.5 + n);
      else {
        const m = smoothstep(-0.15, 0.25, n + 0.15);
        c = mixCol(soilD, mixCol(mossD, mossL, 0.45 + n2 * 0.6).clone(), m);
        if (n2 > 0.35) c = mixCol(c.clone(), mossY, 0.4);
        const shore = smoothstep(WATER + 0.03, WATER - 0.005, h); c = mixCol(c.clone(), soilW, shore);
      }
      colr.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = map[j * (N + 1) + i], b = map[j * (N + 1) + i + 1], c = map[(j + 1) * (N + 1) + i], d = map[(j + 1) * (N + 1) + i + 1];
      if (a < 0 || b < 0 || c < 0 || d < 0) continue;
      const [ax, , az] = [pos[a * 3], 0, pos[a * 3 + 2]], [dx, , dz] = [pos[d * 3], 0, pos[d * 3 + 2]];
      if (!insideOct(ax, az, INNER + .02) && !insideOct(dx, dz, INNER + .02)) continue;
      idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
    const terrain = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    terrain.receiveShadow = true; scene.add(terrain); W.terrain = terrain;
  }

  // ---------- rocks ----------
  const rocks = [];
  function makeRock(seed, x, z, h, w, opts = {}) {
    const Rr = rng(seed);
    const geo = mergeVertices(new THREE.IcosahedronGeometry(1, opts.detail ?? 5));
    const p = geo.attributes.position; const v = new THREE.Vector3(); const o = Rr() * 50;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = fbm(v.x * 1.5 + o, v.y * 1.5, v.z * 1.5 + o, 5);
      const ridge = 1 - Math.abs(noise3(v.x * 3 + o, v.y * 3, v.z * 3));
      const stri = noise3(v.x * 9 + o, v.y * 1.6, v.z * 9);
      let r = 1 + 0.36 * n + 0.14 * ridge + 0.09 * stri + 0.03 * noise3(v.x * 22 + o, v.y * 6, v.z * 22);
      let y = v.y;
      const taper = opts.spire ? 1 - 0.62 * smoothstep(-0.3, 1, y) : 1;
      v.multiplyScalar(r); v.x *= w * taper; v.z *= w * taper * (opts.depth ?? 0.85);
      v.y = Math.max(v.y, -0.2) * h * (opts.spire ? 0.55 : 0.6);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal, colr = [];
    const g1 = col(opts.dark ?? '#1d201e'), g2 = col(opts.light ?? '#6b736d'), mD = col('#2d5a1e'), mL = col('#a3cf58');
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const ny = nrm.getY(i);
      const s = 0.5 + 0.5 * noise3(v.x * 14 + o, v.y * 3.5, v.z * 14) * 1.3;
      const cav = smoothstep(-0.25, 0.25, fbm(v.x * 5 + o, v.y * 5, v.z * 5));
      let c = mixCol(g1, g2, s * 0.8 + 0.05 + (ny > 0 ? ny * 0.15 : 0)).clone().multiplyScalar(0.45 + 0.55 * cav);
      const moss = smoothstep(0.4, 0.8, ny) * smoothstep(-0.25, 0.2, fbm(v.x * 4 + o, v.y * 4, v.z * 4)) * (opts.moss ?? 1);
      if (moss > 0) c = mixCol(c, mixCol(mD, mL, 0.3 + s * 0.7).clone(), moss);
      colr.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }));
    m.position.set(x, groundH(x, z) - 0.02, z); m.rotation.y = Rr() * Math.PI * 2;
    m.castShadow = true; m.receiveShadow = true; scene.add(m); rocks.push(m); return m;
  }
  makeRock(11, 0.42, -0.52, 1.3, 0.33, { spire: true });
  makeRock(12, 0.12, -0.66, 0.95, 0.24, { spire: true });
  makeRock(13, -0.64, -0.5, 0.8, 0.25, { spire: true });
  makeRock(14, 0.72, -0.12, 0.6, 0.22, { spire: true });
  makeRock(15, 0.66, -0.55, 0.7, 0.18, { spire: true, light: '#7c847e' });
  const frogRock = makeRock(21, 0.22, 0.05, 0.16, 0.13, { detail: 4, moss: 1.3 });
  makeRock(22, -0.06, 0.14, 0.1, 0.08, { detail: 4 });
  makeRock(23, 0.56, 0.18, 0.12, 0.09, { detail: 4 });
  makeRock(24, -0.68, 0.14, 0.1, 0.1, { detail: 4 });
  makeRock(25, 0.38, -0.08, 0.14, 0.08, { detail: 4 });
  W.rocks = rocks;

  // ---------- tapered bark tubes ----------
  const barkMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  function branch(points, r0, r1, seed, seg = 80, rad = 14) {
    const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0.5);
    const fr = curve.computeFrenetFrames(seg, false);
    const pos = [], colr = [], idx = [];
    const dk = col('#2a2018'), md = col('#5e4a38'), lt = col('#a8957a');
    for (let i = 0; i <= seg; i++) {
      const t = i / seg, P = curve.getPointAt(t), N = fr.normals[i], B = fr.binormals[i];
      const r = lerp(r0, r1, Math.pow(t, 0.75)) * (1 + 0.1 * Math.sin(t * 23 + seed));
      for (let j = 0; j <= rad; j++) {
        const a = j / rad * Math.PI * 2;
        const bump = 1 + 0.14 * noise3(t * 26 + seed, Math.cos(a) * 1.5, Math.sin(a) * 1.5);
        const dx = N.x * Math.cos(a) + B.x * Math.sin(a), dy = N.y * Math.cos(a) + B.y * Math.sin(a), dz = N.z * Math.cos(a) + B.z * Math.sin(a);
        pos.push(P.x + dx * r * bump, P.y + dy * r * bump, P.z + dz * r * bump);
        const s = 0.5 + 0.5 * noise3(Math.cos(a) * 2.5 + seed, Math.sin(a) * 2.5, t * 40);
        let c = mixCol(dk, md, s * 1.2).clone();
        const jin = smoothstep(0.75, 1, Math.cos(a - 2.2)) * smoothstep(0.1, 0.25, t) * smoothstep(0.8, 0.55, t);
        c = mixCol(c, lt, Math.max(jin * 0.85, (bump - 1) * 2));
        if (dy > 0.5 && t < 0.3) c = mixCol(c.clone(), col('#4f7a2c'), 0.35 * smoothstep(0.5, 0.9, dy));
        colr.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, b = a + rad + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, barkMat); m.castShadow = true; m.receiveShadow = true; scene.add(m); return { mesh: m, curve };
  }

  // ---------- foliage pads (thousands of leaf sprigs) ----------
  const leafTex = leafSprigTexture(); leafTex.anisotropy = maxAniso;
  const leafMat = new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.75 });
  const leafDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTex, alphaTest: 0.5 });
  const leafGeo = new THREE.PlaneGeometry(1, 1);
  const coreMat = new THREE.MeshStandardMaterial({ color: 0x0e1f0a, roughness: 1 });
  function pad(center, r, seed, palette, prunable) {
    const Rp = rng(seed); const ry = r * 0.55; const n = Math.round(r * r * 60000);
    const group = new THREE.Group(); group.position.set(...center); scene.add(group);
    const core = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), coreMat); core.scale.set(r * 0.9, ry * 0.85, r * 0.9); core.position.y = -ry * 0.1; core.castShadow = true; group.add(core);
    const inst = new THREE.InstancedMesh(leafGeo, leafMat, n); inst.customDepthMaterial = leafDepth; inst.castShadow = true; inst.receiveShadow = true;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const dark = col(palette[0]), light = col(palette[1]), warm = col(palette[2]);
    const positions = [];
    for (let i = 0; i < n; i++) {
      const u = Rp() * 2 - 1, th = Rp() * Math.PI * 2, d = Math.pow(Rp(), 0.33);
      const sx = Math.sqrt(1 - u * u) * Math.cos(th), sz = Math.sqrt(1 - u * u) * Math.sin(th);
      const lobe = 1 + 0.18 * noise3(sx * 2 + seed, u * 2, sz * 2);
      p.set(sx * r * d * lobe, u * ry * d * lobe + (u < 0 ? u * ry * 0.25 : 0), sz * r * d * lobe);
      e.set(Rp() * Math.PI, Rp() * Math.PI * 2, Rp() * Math.PI); q.setFromEuler(e);
      const sc = (0.03 + Rp() * 0.022) * (0.8 + r); s.set(sc, sc, sc);
      m4.compose(p, q, s); inst.setMatrixAt(i, m4);
      const lt = 0.15 + 0.6 * (u * 0.5 + 0.5) + 0.3 * d - 0.2 + (Rp() - 0.5) * 0.3;
      let c = mixCol(dark, light, lt).clone(); if (Rp() < 0.12) c = mixCol(c, warm, 0.5).clone();
      inst.setColorAt(i, c); positions.push(p.clone());
    }
    inst.instanceMatrix.needsUpdate = true; inst.instanceColor.needsUpdate = true; group.add(inst);
    const padObj = { group, inst, core, r, ry, positions, removed: new Set(), phase: Rp() * 6, amp: 0.012 + Rp() * 0.01, base: group.position.clone() };
    W.pads.push(padObj); if (prunable) { core.userData.pad = padObj; W.prunable.push(core); }
    return padObj;
  }

  // ---------- the bonsai ----------
  const bx = -0.36, bz = -0.12, b = groundH(bx, bz) - 0.03;
  const trunk = branch([[bx, b - 0.02, bz], [bx + 0.08, b + 0.18, bz + 0.04], [bx - 0.08, b + 0.38, bz + 0.08], [bx - 0.14, b + 0.55, bz - 0.02], [bx - 0.02, b + 0.75, bz - 0.08], [bx + 0.14, b + 0.86, bz - 0.02]], 0.075, 0.024, 1, 110, 18);
  branch([[bx - 0.08, b + 0.38, bz + 0.08], [bx - 0.18, b + 0.42, bz + 0.15], [bx - 0.27, b + 0.47, bz + 0.2]], 0.03, 0.012, 2);
  branch([[bx - 0.14, b + 0.55, bz - 0.02], [bx - 0.25, b + 0.64, bz - 0.08], [bx - 0.33, b + 0.7, bz - 0.13]], 0.026, 0.011, 3);
  branch([[bx - 0.02, b + 0.75, bz - 0.08], [bx + 0.14, b + 0.8, bz - 0.17], [bx + 0.3, b + 0.83, bz - 0.2]], 0.025, 0.01, 4);
  branch([[bx + 0.08, b + 0.18, bz + 0.04], [bx + 0.16, b + 0.27, bz + 0.12], [bx + 0.27, b + 0.32, bz + 0.2]], 0.024, 0.01, 5);
  [[bx - 0.16, b - 0.06, bz + 0.1], [bx + 0.17, b - 0.06, bz + 0.04], [bx - 0.05, b - 0.07, bz - 0.2], [bx - 0.18, b - 0.06, bz - 0.12]].forEach((end, i) => branch([[bx, b + 0.03, bz], [(bx + end[0]) / 2, b + 0.01, (bz + end[2]) / 2], end], 0.04, 0.01, 10 + i, 30, 10));
  const bonsaiPal = ['#132a0e', '#78b23e', '#a9b84a'];
  pad([bx - 0.28, b + 0.5, bz + 0.21], 0.17, 101, bonsaiPal, true);
  pad([bx - 0.34, b + 0.74, bz - 0.14], 0.15, 102, bonsaiPal, true);
  pad([bx + 0.31, b + 0.87, bz - 0.2], 0.17, 103, bonsaiPal, true);
  pad([bx + 0.13, b + 0.93, bz - 0.03], 0.24, 104, bonsaiPal, true);
  pad([bx + 0.28, b + 0.35, bz + 0.21], 0.12, 105, bonsaiPal, true);
  W.snailCurve = trunk.curve;

  // ---------- younger tree behind ----------
  const tx = 0.08, tz = -0.22, tb = groundH(tx, tz) - 0.02;
  branch([[tx, tb, tz], [tx + 0.03, tb + 0.2, tz], [tx - 0.02, tb + 0.38, tz - 0.02], [tx + 0.04, tb + 0.52, tz - 0.04]], 0.03, 0.012, 20, 60, 10);
  branch([[tx - 0.02, tb + 0.38, tz - 0.02], [tx + 0.1, tb + 0.42, tz], [tx + 0.18, tb + 0.44, tz + 0.02]], 0.014, 0.006, 21, 30, 8);
  const youngPal = ['#1b3d17', '#93c95a', '#c2d46a'];
  pad([tx + 0.05, tb + 0.56, tz - 0.04], 0.15, 201, youngPal, false);
  pad([tx + 0.19, tb + 0.46, tz + 0.02], 0.09, 202, youngPal, false);
  pad([0.64, 0.86, -0.42], 0.13, 203, ['#2c5229', '#a7c98a', '#c8d99c'], false);
  pad([-0.66, 0.82, -0.46], 0.12, 204, ['#2c5229', '#a7c98a', '#c8d99c'], false);

  // ---------- ferns ----------
  function frondGeo(len, seed) {
    const Rf = rng(seed); const pos = [], colr = [];
    const dk = col('#2f5f22'), lt = col('#b9dc76');
    const at = t => [len * t, len * (0.55 * Math.sin(t * Math.PI * 0.7) - 0.45 * t * t), 0];
    const N = 26;
    for (let i = 2; i < N; i++) {
      const t = i / N, [x, y] = at(t), [x2, y2] = at(t + 0.01); const tx = (x2 - x), ty = (y2 - y); const tl = Math.hypot(tx, ty); const ux = tx / tl, uy = ty / tl;
      const pl = len * 0.15 * Math.sin(Math.PI * Math.min(1, t * 1.08)) * (0.9 + Rf() * 0.2), pw = pl * 0.22;
      for (const side of [1, -1]) {
        const fwd = 0.35; const tipx = x + ux * pl * fwd, tipy = y + uy * pl * fwd - pl * 0.08, tipz = side * pl;
        const ax = x - ux * pw, ay = y - uy * pw, bx2 = x + ux * pw, by2 = y + uy * pw, mz = side * pl * 0.45;
        const quad = [[x, y, 0], [ax + ux * pl * 0.15, ay + uy * pl * .15, mz], [tipx, tipy, tipz], [bx2 + ux * pl * 0.2, by2 + uy * pl * .2, mz]];
        [[0, 1, 2], [0, 2, 3]].forEach(tri => tri.forEach(k => { pos.push(...quad[k]); const c = mixCol(dk, lt, 0.25 + t * 0.5 + (k === 2 ? 0.15 : 0) + Rf() * 0.1); colr.push(c.r, c.g, c.b); }));
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.computeVertexNormals(); return g;
  }
  const fernMat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 });
  function fern(x, z, size, n, seed) {
    const Rf = rng(seed); const geos = [];
    for (let i = 0; i < n; i++) {
      const g = frondGeo(size * (0.7 + Rf() * 0.5), seed * 10 + i);
      const m = new THREE.Matrix4().makeRotationY(i / n * Math.PI * 2 + Rf() * 0.5).multiply(new THREE.Matrix4().makeRotationZ(0.2 + Rf() * 0.35));
      g.applyMatrix4(m); geos.push(g);
    }
    const mesh = new THREE.Mesh(mergeGeometries(geos), fernMat); mesh.position.set(x, groundH(x, z) - 0.01, z); mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh);
    W.swayers.push({ obj: mesh, phase: Rf() * 6, amp: 0.03 });
  }
  fern(0.62, -0.28, 0.26, 9, 31); fern(0.8, 0.02, 0.2, 7, 32); fern(-0.78, -0.12, 0.22, 8, 33); fern(0.3, -0.3, 0.16, 7, 34); fern(-0.15, -0.4, 0.18, 7, 35); fern(0.78, -0.42, 0.18, 6, 36);

  // ---------- moss carpet: instanced domes ----------
  {
    const dome = new THREE.SphereGeometry(1, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2);
    const n = 26000; const inst = new THREE.InstancedMesh(dome, new THREE.MeshStandardMaterial({ roughness: 1 }), n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const d = col('#173512'), l = col('#6ea23a'), y = col('#a3b947'); let k = 0, guard = 0;
    while (k < n && guard++ < n * 6) {
      const x = (R() * 2 - 1) * INNER, z = (R() * 2 - 1) * INNER; if (!insideOct(x, z, INNER - 0.01)) continue;
      const h = groundH(x, z); if (h < WATER + 0.006) continue;
      const nn = fbm(x * 6, 1.7, z * 6); if (nn < -0.12 && R() < 0.7) continue;
      const sc = 0.005 + Math.pow(R(), 2.6) * 0.026;
      p.set(x, h - sc * 0.3, z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), R() * 6); s.set(sc, sc * (0.35 + R() * 0.4), sc);
      m4.compose(p, q, s); inst.setMatrixAt(k, m4);
      let c = mixCol(d, l, 0.35 + noise3(x * 16, 2, z * 16) * 0.8 + R() * 0.25).clone(); if (R() < 0.15) c = mixCol(c, y, 0.5).clone();
      inst.setColorAt(k, c); k++;
    }
    inst.count = k; inst.receiveShadow = true; inst.castShadow = true; scene.add(inst);
    // moss sporophytes: tiny stalks with capsules
    const stalk = new THREE.CylinderGeometry(0.0012, 0.0016, 0.035, 4); stalk.translate(0, 0.0175, 0);
    const cap = new THREE.SphereGeometry(0.0035, 6, 4); cap.scale(1, 1.6, 1); cap.translate(0, 0.037, 0);
    const spo = new THREE.InstancedMesh(mergeGeometries([stalk, cap]), new THREE.MeshStandardMaterial({ color: 0x7a5530, roughness: 0.6 }), 220); let ks = 0;
    for (let i = 0; i < 2000 && ks < 220; i++) {
      const x = (R() * 2 - 1) * INNER, z = (R() * 2 - 1) * INNER; if (!insideOct(x, z, INNER - 0.02)) continue; const h = groundH(x, z); if (h < WATER + 0.01) continue;
      if (fbm(x * 6, 1.7, z * 6) < 0) continue;
      p.set(x, h, z); q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.4, 0, (R() - 0.5) * 0.4)); s.setScalar(0.7 + R() * 0.6); m4.compose(p, q, s); spo.setMatrixAt(ks++, m4);
    }
    spo.count = ks; scene.add(spo);
  }

  // ---------- glow mushrooms ----------
  {
    const mushMat = new THREE.MeshStandardMaterial({ color: 0xe3dcc6, roughness: 0.5, emissive: new THREE.Color('#5cf0dc'), emissiveIntensity: 0 });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xf2ecdf, roughness: 0.6 });
    [[-0.22, -0.05], [-0.2, -0.03], [-0.24, -0.02], [0.5, -0.2], [0.52, -0.22]].forEach(([x, z], i) => {
      const s = 0.7 + (i % 3) * 0.25; const h = groundH(x, z);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.004 * s, 0.006 * s, 0.03 * s, 8), stemMat); stem.position.set(x, h + 0.015 * s, z);
      const capm = new THREE.Mesh(new THREE.SphereGeometry(0.016 * s, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mushMat); capm.scale.y = 0.6; capm.position.set(x, h + 0.029 * s, z);
      stem.castShadow = capm.castShadow = true; scene.add(stem, capm);
    });
    W.mushMat = mushMat;
  }

  // ---------- water: volume, surface, pebbles ----------
  {
    const wC = 0.913 / Math.cos(Math.PI / 8), hgt = WATER - SUB_TOP;
    const vol = new THREE.Mesh(new THREE.CylinderGeometry(wC, wC, hgt, 8, 1, true, Math.PI / 8), new THREE.MeshPhysicalMaterial({ color: 0x3c7169, transparent: true, opacity: 0.34, roughness: 0.1, envMapIntensity: 0.3, depthWrite: false, side: THREE.DoubleSide }));
    vol.position.y = SUB_TOP + hgt / 2; vol.renderOrder = 2; scene.add(vol);
    const surfGeo = new THREE.CircleGeometry(wC, 8, Math.PI / 8); surfGeo.rotateX(-Math.PI / 2);
    const surfMat = new THREE.MeshPhysicalMaterial({ color: 0x2f5f58, transparent: true, opacity: 0.42, roughness: 0.06, metalness: 0, ior: 1.33, specularIntensity: 0.5, envMapIntensity: 0.35, depthWrite: false });
    const surf = new THREE.Mesh(surfGeo, surfMat); surf.position.y = WATER; surf.renderOrder = 3; scene.add(surf);
    W.waterSurface = surf; W.waterMat = surfMat;

    const pg = mergeVertices(new THREE.IcosahedronGeometry(1, 2)); const pp = pg.attributes.position; const v = new THREE.Vector3();
    for (let i = 0; i < pp.count; i++) { v.fromBufferAttribute(pp, i); v.multiplyScalar(1 + 0.18 * noise3(v.x * 2, v.y * 2, v.z * 2)); pp.setXYZ(i, v.x, v.y * 0.6, v.z * 0.85); }
    pg.computeVertexNormals();
    const n = 1700; const inst = new THREE.InstancedMesh(pg, new THREE.MeshStandardMaterial({ roughness: 0.45 }), n);
    const pal = ['#c98a4b', '#d9a86a', '#b07a45', '#e5c897', '#9a948a', '#a36a3c', '#7d7a73', '#eadbc0', '#cdb38f'].map(col);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); let k = 0;
    for (let i = 0; i < n * 8 && k < n; i++) {
      const x = (R() * 2 - 1) * INNER, z = (R() * 2 - 1) * INNER; if (!insideOct(x, z, INNER)) continue;
      const h = groundH(x, z); if (h > WATER + 0.02) continue;
      const sc = 0.009 + Math.pow(R(), 1.6) * 0.026;
      p.set(x, h + sc * 0.25, z); q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.3, R() * 6, (R() - 0.5) * 0.3)); s.set(sc, sc, sc);
      m4.compose(p, q, s); inst.setMatrixAt(k, m4); inst.setColorAt(k, pal[(R() * pal.length) | 0].clone().multiplyScalar(0.42 + R() * 0.3)); k++;
    }
    inst.count = k; inst.receiveShadow = true; inst.castShadow = true; scene.add(inst);
  }

  // ---------- waterfall from the big spire ----------
  {
    const wt = waterfallTexture(); wt.repeat.set(1, 1.6);
    const mat = new THREE.MeshBasicMaterial({ map: wt, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide, color: 0xf4fbf8 });
    const top = 0.98, bottom = groundH(0.3, -0.34) + 0.02;
    const fall = new THREE.Mesh(new THREE.PlaneGeometry(0.05, top - bottom, 1, 8), mat);
    const fp = fall.geometry.attributes.position; for (let i = 0; i < fp.count; i++) { const y = fp.getY(i); const t = (y + (top - bottom) / 2) / (top - bottom); fp.setZ(i, (1 - t) * (1 - t) * 0.05); fp.setX(i, fp.getX(i) * (1 + (1 - t) * 0.8)); }
    fall.position.set(0.3, (top + bottom) / 2, -0.3); scene.add(fall); W.waterfallTex = wt; W.waterfallBase = new THREE.Vector3(0.3, bottom, -0.26);
  }

  // ---------- glass ----------
  {
    const wallTex = dropsTexture(7, 520, 0); wallTex.anisotropy = maxAniso;
    const roofTex = dropsTexture(8, 1400, 0.32); roofTex.anisotropy = maxAniso;
    const gMat = (map, extra = {}) => new THREE.MeshPhysicalMaterial({ map, transparent: true, roughness: 0.05, metalness: 0, ior: 1.5, envMapIntensity: 0.9, side: THREE.DoubleSide, depthWrite: false, color: 0xffffff, ...extra });
    const quad = (a, b, c, d, u0, u1, v0, v1, pos, uv) => { pos.push(...a.toArray(), ...b.toArray(), ...c.toArray(), ...a.toArray(), ...c.toArray(), ...d.toArray()); uv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1); };
    const wp = [], wu = [], rp = [], ru = [];
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      quad(octVertex(i, C, 0), octVertex(j, C, 0), octVertex(j, C, WALL_H), octVertex(i, C, WALL_H), i, i + 1, 0, 2, wp, wu);
      quad(octVertex(i, C, WALL_H), octVertex(j, C, WALL_H), octVertex(j, ROOF_C, ROOF_H), octVertex(i, ROOF_C, ROOF_H), i, i + 1, 0, 1, rp, ru);
    }
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; const a = new THREE.Vector3(0, ROOF_H, 0); const p1 = octVertex(i, ROOF_C, ROOF_H), p2 = octVertex(j, ROOF_C, ROOF_H); rp.push(...a.toArray(), ...p1.toArray(), ...p2.toArray()); ru.push(.5, .5, 0, 0, 1, 0); }
    const mk = (p, u) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
    const walls = new THREE.Mesh(mk(wp, wu), gMat(wallTex, { opacity: 1 })); walls.renderOrder = 5; scene.add(walls);
    const roof = new THREE.Mesh(mk(rp, ru), gMat(roofTex)); roof.renderOrder = 5; scene.add(roof);
    W.glass = [walls, roof];

    // black metal frame
    const edges = [];
    const ring = (r, y) => { for (let i = 0; i < 8; i++) edges.push([octVertex(i, r, y), octVertex((i + 1) % 8, r, y)]); };
    ring(C, 0.003); ring(C, WALL_H); ring(ROOF_C, ROOF_H); ring(C, WATER + 0.03);
    for (let i = 0; i < 8; i++) { edges.push([octVertex(i, C, 0), octVertex(i, C, WALL_H)]); edges.push([octVertex(i, C, WALL_H), octVertex(i, ROOF_C, ROOF_H)]); }
    const geos = edges.map(([a, b2]) => { const d = new THREE.Vector3().subVectors(b2, a); const g = new THREE.CylinderGeometry(0.0075, 0.0075, d.length() + 0.012, 6); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); g.translate((a.x + b2.x) / 2, (a.y + b2.y) / 2, (a.z + b2.z) / 2); return g; });
    const frame = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ color: 0x0d0f0e, roughness: 0.4, metalness: 0.6 })); frame.castShadow = true; scene.add(frame);
  }

  // ---------- lamp above the roof ----------
  {
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 40), metal); lamp.position.y = ROOF_H + 0.18; scene.add(lamp);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(0.3, 40), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color('#fff4dc'), emissiveIntensity: 4 }));
    glow.rotation.x = Math.PI / 2; glow.position.y = ROOF_H + 0.152; scene.add(glow); W.lampGlow = glow;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 2, 6), metal); rod.position.y = ROOF_H + 1.2; scene.add(rod);
    // light shafts
    const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const rayMat = new THREE.MeshBasicMaterial({ color: 0xfff3d6, alphaMap: new THREE.CanvasTexture(c), transparent: true, opacity: 0.045, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.75, 40, 1, true), rayMat); cone.position.y = ROOF_H + 0.1 - 0.875; cone.renderOrder = 6; scene.add(cone); W.rays = rayMat;
  }

  // ---------- frog on the mossy rock ----------
  {
    const rc = new THREE.Raycaster(new THREE.Vector3(0.22, 3, 0.05), new THREE.Vector3(0, -1, 0)); frogRock.updateMatrixWorld(); const hit = rc.intersectObject(frogRock)[0];
    const top = hit ? hit.point : new THREE.Vector3(0.22, 0.4, 0.05);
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
    frog.traverse(o => { o.castShadow = true; });
    frog.position.copy(top); frog.rotation.y = 0.5; scene.add(frog);
    W.frog = { group: frog, base: top.clone(), hop: 0, body };
  }

  // ---------- snail on the trunk ----------
  {
    const t = 0.24, P = W.snailCurve.getPointAt(t), T = W.snailCurve.getTangentAt(t);
    const snail = new THREE.Group();
    const sc2 = document.createElement('canvas'); sc2.width = sc2.height = 128; const sg = sc2.getContext('2d'); sg.fillStyle = '#c88a45'; sg.fillRect(0, 0, 128, 128); sg.strokeStyle = '#5a3416'; sg.lineWidth = 5; sg.beginPath(); for (let a = 0; a < 18; a += 0.1) { const rr = a * 3.4; const px = 64 + Math.cos(a) * rr, py = 64 + Math.sin(a) * rr; a ? sg.lineTo(px, py) : sg.moveTo(px, py); } sg.stroke();
    const shellTex = new THREE.CanvasTexture(sc2); shellTex.colorSpace = THREE.SRGBColorSpace;
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.012, 20, 14), new THREE.MeshPhysicalMaterial({ map: shellTex, roughness: 0.3, clearcoat: 0.7 })); shell.scale.set(1, 1, 0.75); shell.rotation.y = Math.PI / 2;
    const bodyS = new THREE.Mesh(new THREE.CapsuleGeometry(0.004, 0.022, 4, 8), new THREE.MeshStandardMaterial({ color: 0xd9c7a2, roughness: 0.4 }));
    bodyS.rotation.z = Math.PI / 2; bodyS.position.set(0.004, -0.01, 0); snail.add(shell, bodyS);
    snail.position.copy(P).add(new THREE.Vector3(0.0, 0, 0.074)); snail.lookAt(P.clone().add(T)); snail.rotateY(Math.PI / 2);
    scene.add(snail); W.snail = snail;
  }

  // ---------- water life ----------
  {
    const shrimpMat = new THREE.MeshPhysicalMaterial({ color: 0xe9714e, roughness: 0.3, transparent: true, opacity: 0.9, clearcoat: 0.5 });
    const arc = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.012, 0, 0), new THREE.Vector3(0, 0.005, 0), new THREE.Vector3(0.012, 0.001, 0), new THREE.Vector3(0.016, -0.004, 0)]);
    const shrimpGeo = new THREE.TubeGeometry(arc, 12, 0.0035, 8, false);
    W.shrimp = Array.from({ length: 4 }, (_, i) => { const m = new THREE.Mesh(shrimpGeo, shrimpMat); scene.add(m); return { m, a: i * 1.6, r: 0.25 + i * 0.12, sp: 0.15 + i * 0.04, y: 0.13 + i * 0.02 }; });
    const fishGeo = new THREE.SphereGeometry(0.02, 16, 10); fishGeo.scale(1, 0.4, 0.33);
    const tail = new THREE.ConeGeometry(0.008, 0.014, 4); tail.rotateZ(Math.PI / 2); tail.translate(-0.026, 0, 0);
    const fishMat = new THREE.MeshPhysicalMaterial({ color: 0xdfe7ee, roughness: 0.2, metalness: 0.3, clearcoat: 1 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xe0563f, roughness: 0.4 });
    W.fish = Array.from({ length: 3 }, (_, i) => { const g = new THREE.Group(); g.add(new THREE.Mesh(fishGeo, fishMat), new THREE.Mesh(tail, tailMat)); scene.add(g); return { g, a: i * 2.1, r: 0.45 + i * 0.1, sp: 0.35 + i * 0.07, y: 0.17 + i * 0.022 }; });
  }

  // ---------- butterfly ----------
  {
    const wing = new THREE.PlaneGeometry(0.05, 0.05); wing.translate(0.025, 0, 0);
    const wmat = new THREE.MeshStandardMaterial({ map: wingTexture(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.6 });
    const bfly = new THREE.Group(); const l = new THREE.Mesh(wing, wmat), r = new THREE.Mesh(wing, wmat); r.scale.x = -1;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.003, 0.025, 4, 6), new THREE.MeshStandardMaterial({ color: 0x2a1a0e })); body.rotation.x = Math.PI / 2;
    const wings = new THREE.Group(); wings.add(l, r); wings.rotation.x = -Math.PI / 2; bfly.add(wings, body); scene.add(bfly);
    W.butterfly = { g: bfly, l, r };
  }

  // ---------- mist, fireflies, falling leaves ----------
  {
    W.mist = [];
    for (let i = 0; i < 30; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xeef4ec, transparent: true, opacity: 0, depthWrite: false }));
      const ang = R() * 6.28, d = R() * 0.7; m.position.set(Math.sin(ang) * d, 0.35 + R() * 1.3, Math.cos(ang) * d - 0.1);
      m.scale.setScalar(0.5 + R() * 0.7); m.renderOrder = 4; scene.add(m);
      W.mist.push({ s: m, base: m.position.clone(), ph: R() * 6, a: 0.025 + R() * 0.05, life: -1 });
    }
    const n = 34, ff = new Float32Array(n * 3); W.flies = Array.from({ length: n }, () => ({ x: (R() * 2 - 1) * 0.7, y: 0.3 + R() * 1.1, z: (R() * 2 - 1) * 0.6, ph: R() * 6, sp: 0.3 + R() * 0.5 }));
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(ff, 3));
    W.fliesMat = new THREE.PointsMaterial({ map: soft, color: 0xe4f59a, size: 0.06, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    W.fliesPts = new THREE.Points(fg, W.fliesMat); W.fliesPts.renderOrder = 7; scene.add(W.fliesPts);
    const fl = new THREE.PlaneGeometry(0.03, 0.03); W.falling = [];
    for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(fl, new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.5, side: THREE.DoubleSide, color: 0x8cc35a })); m.visible = false; scene.add(m); W.falling.push({ m, v: new THREE.Vector3(), spin: new THREE.Vector3(), alive: false }); }
  }

  return W;
}
