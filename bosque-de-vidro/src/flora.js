// Reusable plant builders: bark tubes, leaf pads, ferns, moss, grass, azaleas, mushrooms.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, noise3, clamp, smoothstep, lerp, leafSprigTexture, mapleTexture, blossomTexture, addWind, grassBladeGeometry } from './util.js';

const col = h => new THREE.Color(h);
const tmpC = new THREE.Color();
export const mixCol = (a, b, t) => tmpC.copy(a).lerp(b, clamp(t, 0, 1)).clone();

export function createFlora(maxAniso, density = 1) {
  const F = { density };
  const leafTex = leafSprigTexture(); leafTex.anisotropy = maxAniso;
  const mapleTex = mapleTexture(); mapleTex.anisotropy = maxAniso;
  F.leafTex = leafTex; F.mapleTex = mapleTex;
  F.leafMat = addWind(new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.7 }), 'leaf', 0.022);
  F.leafDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTex, alphaTest: 0.5 });
  F.mapleMat = addWind(new THREE.MeshStandardMaterial({ map: mapleTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.65 }), 'leaf', 0.03);
  F.mapleDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: mapleTex, alphaTest: 0.5 });
  F.bloomMat = addWind(new THREE.MeshStandardMaterial({ map: blossomTexture(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6 }), 'leaf', 0.02);
  F.barkMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  F.fernMat = addWind(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 }), 'height', 0.35);
  F.grassMat = addWind(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), 'blade', 0.06);
  F.mossMat = new THREE.MeshStandardMaterial({ roughness: 1 });
  F.mushMat = new THREE.MeshStandardMaterial({ color: 0xe3dcc6, roughness: 0.5, emissive: new THREE.Color('#5cf0dc'), emissiveIntensity: 0 });
  F.stemMat = new THREE.MeshStandardMaterial({ color: 0xf2ecdf, roughness: 0.6 });
  F.sporeMat = new THREE.MeshStandardMaterial({ color: 0x7a5530, roughness: 0.6 });
  F.wetMats = [F.barkMat, F.mossMat];
  const coreMats = {};
  const coreMat = c => coreMats[c] || (coreMats[c] = new THREE.MeshStandardMaterial({ color: c, roughness: 1 }));
  const leafGeo = new THREE.PlaneGeometry(1, 1); F.leafGeo = leafGeo;
  const dome = new THREE.SphereGeometry(1, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2);
  const blade = grassBladeGeometry();
  const stalk = new THREE.CylinderGeometry(0.0012, 0.0016, 0.035, 4); stalk.translate(0, 0.0175, 0);
  const cap = new THREE.SphereGeometry(0.0035, 6, 4); cap.scale(1, 1.6, 1); cap.translate(0, 0.037, 0);
  const sporeGeo = mergeGeometries([stalk, cap]);

  F.branch = (parent, points, r0, r1, seed, seg = 70, rad = 14, tone = 0) => {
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
    const m = new THREE.Mesh(g, F.barkMat); m.castShadow = true; m.receiveShadow = true; parent.add(m); return curve;
  };

  F.pad = (parent, center, r, seed, palette, opts = {}) => {
    const Rp = rng(seed); const ry = r * (opts.flat ?? 0.5); const n = Math.max(40, Math.min(4800, Math.round(r * r * (opts.density ?? 48000) * density)));
    const group = new THREE.Group(); group.position.copy(center); parent.add(group);
    const core = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), coreMat(palette[3] || '#0e1f0a'));
    core.scale.set(r * 0.86, ry * 0.8, r * 0.86); core.position.y = -ry * 0.1; core.castShadow = true; group.add(core);
    const inst = new THREE.InstancedMesh(leafGeo, opts.mat || F.leafMat, n); inst.customDepthMaterial = opts.depth || F.leafDepth; inst.castShadow = true; inst.receiveShadow = true;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const dark = col(palette[0]), light = col(palette[1]), warm = col(palette[2]); const positions = [];
    const sizeK = (0.85 + r * 0.8) * (opts.size ?? 1) / Math.sqrt(density);
    for (let i = 0; i < n; i++) {
      const u = Rp() * 2 - 1, th = Rp() * Math.PI * 2, d = Math.pow(Rp(), 0.3);
      const sx = Math.sqrt(1 - u * u) * Math.cos(th), sz = Math.sqrt(1 - u * u) * Math.sin(th);
      const lobe = 1 + 0.22 * noise3(sx * 2 + seed, u * 2, sz * 2);
      p.set(sx * r * d * lobe, u * ry * d * lobe + (u < 0 ? u * ry * 0.2 : 0), sz * r * d * lobe);
      e.set(Rp() * Math.PI, Rp() * Math.PI * 2, Rp() * Math.PI); q.setFromEuler(e);
      const sc = (0.032 + Rp() * 0.024) * sizeK; s.set(sc, sc, sc);
      m4.compose(p, q, s); inst.setMatrixAt(i, m4);
      const lt = 0.12 + 0.62 * (u * 0.5 + 0.5) + 0.3 * d - 0.2 + (Rp() - 0.5) * 0.32;
      let c = mixCol(dark, light, lt); if (Rp() < 0.14) c = mixCol(c, warm, 0.55);
      inst.setColorAt(i, c); positions.push(p.clone());
    }
    inst.instanceMatrix.needsUpdate = true; inst.instanceColor.needsUpdate = true; group.add(inst);
    return { group, inst, core, r, ry, positions, removed: new Set() };
  };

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
  F.fern = (parent, x, y, z, size, n, seed) => {
    const Rf = rng(seed); const geos = [];
    for (let i = 0; i < n; i++) { const g = frondGeo(size * (0.7 + Rf() * 0.5), seed * 10 + i); g.applyMatrix4(new THREE.Matrix4().makeRotationY(i / n * Math.PI * 2 + Rf() * 0.5).multiply(new THREE.Matrix4().makeRotationZ(0.2 + Rf() * 0.35))); geos.push(g); }
    const mesh = new THREE.Mesh(mergeGeometries(geos), F.fernMat); geos.forEach(g => g.dispose()); mesh.position.set(x, y - 0.01, z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };

  /** Scatter moss domes. `sample()` returns [x, y, z] or null. */
  F.moss = (parent, count, sample, palette, seed, spores = 0) => {
    const R = rng(seed); const n = Math.round(count * density);
    const inst = new THREE.InstancedMesh(dome, F.mossMat, n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const d = col(palette[0]), l = col(palette[1]), y = col('#a3b947'); let k = 0;
    for (let tries = 0; k < n && tries < n * 4; tries++) {
      const pt = sample(R); if (!pt) continue; const [x, h, z] = pt;
      const sc = 0.007 + Math.pow(R(), 2.6) * 0.032;
      p.set(x, h - sc * 0.3, z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), R() * 6); s.set(sc, sc * (0.35 + R() * 0.4), sc);
      m4.compose(p, q, s); inst.setMatrixAt(k, m4);
      let c = mixCol(d, l, 0.35 + noise3(x * 16, 2, z * 16) * 0.8 + R() * 0.25); if (R() < 0.15) c = mixCol(c, y, 0.5);
      inst.setColorAt(k, c); k++;
    }
    inst.count = k; inst.receiveShadow = true; inst.castShadow = true; parent.add(inst);
    if (spores) {
      const spo = new THREE.InstancedMesh(sporeGeo, F.sporeMat, spores); let ks = 0;
      for (let i = 0; i < spores * 6 && ks < spores; i++) { const pt = sample(R); if (!pt) continue; m4.compose(new THREE.Vector3(...pt), q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.4, 0, (R() - 0.5) * 0.4)), s.setScalar(0.7 + R() * 0.6)); spo.setMatrixAt(ks++, m4); }
      spo.count = ks; parent.add(spo);
    }
    return inst;
  };

  F.grass = (parent, count, sample, palette, seed) => {
    const R = rng(seed); const n = Math.round(count * density);
    const inst = new THREE.InstancedMesh(blade, F.grassMat, n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); let k = 0;
    const g1 = col(palette[0]), g2 = col(palette[1]);
    for (let tries = 0; k < n && tries < n * 3; tries++) {
      const pt = sample(R); if (!pt) continue; const [x, h, z] = pt; const tall = pt[3] ?? 1;
      for (let j = 0; j < 6 && k < n; j++) {
        p.set(x + (R() - 0.5) * 0.04, h - 0.005, z + (R() - 0.5) * 0.04); q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.5, R() * 6.28, (R() - 0.5) * 0.5));
        s.set(0.01 + R() * 0.006, (0.05 + R() * 0.06) * tall, 1); m4.compose(p, q, s); inst.setMatrixAt(k, m4); inst.setColorAt(k, mixCol(g1, g2, R())); k++;
      }
    }
    inst.count = k; inst.receiveShadow = true; parent.add(inst); return inst;
  };

  F.azalea = (parent, x, y, z, r, seed) => {
    const c = new THREE.Vector3(x, y + r * 0.35, z);
    const p = F.pad(parent, c, r, seed, ['#14300f', '#5f9636', '#86a83e', '#0c1d08'], { flat: 0.6, density: 40000 });
    const pinks = ['#f28aa8', '#f6b3c6', '#e85d8a', '#fbd3de'].map(col); const Rf = rng(seed + 1); const n = Math.round(160 * Math.max(0.6, density));
    const fi = new THREE.InstancedMesh(leafGeo, F.bloomMat, n); const m4 = new THREE.Matrix4();
    for (let k = 0; k < n; k++) {
      const u = Rf() * 0.9 + 0.1, th = Rf() * 6.28;
      m4.compose(new THREE.Vector3(c.x + Math.sqrt(1 - u * u) * Math.cos(th) * r * 1.02, c.y + u * r * 0.62, c.z + Math.sqrt(1 - u * u) * Math.sin(th) * r * 1.02),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + (Rf() - 0.5) * 0.8, 0, Rf() * 6)), new THREE.Vector3().setScalar(0.03 + Rf() * 0.015));
      fi.setMatrixAt(k, m4); fi.setColorAt(k, pinks[(Rf() * 4) | 0]);
    }
    fi.castShadow = true; parent.add(fi); return p;
  };

  F.mushrooms = (parent, x, y, z, seed, groundAt) => {
    const R = rng(seed);
    for (let i = 0; i < 4; i++) {
      const mx = x + (R() - 0.5) * 0.06, mz = z + (R() - 0.5) * 0.06, h = groundAt ? groundAt(mx, mz) : y, s = 0.8 + R() * 0.7;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.004 * s, 0.006 * s, 0.03 * s, 8), F.stemMat); stem.position.set(mx, h + 0.015 * s, mz);
      const capm = new THREE.Mesh(new THREE.SphereGeometry(0.016 * s, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), F.mushMat); capm.scale.y = 0.6; capm.position.set(mx, h + 0.029 * s, mz);
      stem.castShadow = capm.castShadow = true; parent.add(stem, capm);
    }
  };

  return F;
}
