// The player's bonsai, rebuilt from (species, growth, wildness) so it visibly grows over time.
import * as THREE from 'three';
import { rng, lerp, clamp } from './util.js';
import { SPECIES } from './game.js';
import { groundH } from './world.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function buildBonsai(parent, F, { species, growth, seed, wild = {}, spot, snail }) {
  const sp = SPECIES[species]; const g = clamp(growth, 0, 1); const R = rng(seed);
  const group = new THREE.Group(); parent.add(group);
  const prunable = [];
  const shape = species === 'pinheiro' ? { amp: 0.5, h: 1.1, spread: 0.85 } : species === 'bordo' ? { amp: 0.8, h: 0.92, spread: 1.05 } : { amp: 1, h: 1, spread: 1 };
  const H = lerp(0.26, 1.42, Math.pow(g, 0.8)) * shape.h;
  const amp = lerp(0.025, 0.14, g) * shape.amp;
  const r0 = lerp(0.018, 0.16, Math.pow(g, 0.9)), r1 = lerp(0.006, 0.045, g);
  const B = (x, y, z) => V(spot.x + x, spot.y + y, spot.z + z);
  const trunkPts = [B(0, 0, 0), B(amp, 0.21 * H, amp * 0.4), B(-amp * 0.9, 0.44 * H, amp * 0.15), B(-amp * 0.3, 0.66 * H, -amp * 0.5), B(amp, 0.84 * H, -amp * 0.3), B(amp * 0.4, H, 0)];
  const trunk = F.branch(group, trunkPts, r0, r1, seed, g < 0.2 ? 50 : 120, g < 0.2 ? 10 : 20);

  const padOpts = (k) => {
    const w = wild[k] || 0;
    const pal = sp.pal.slice(); if (w > 1) pal[1] = '#9fc95e';
    return { prunable: true, flat: sp.flat * (1 + w * 0.35), mat: sp.maple ? F.mapleMat : undefined, depth: sp.maple ? F.mapleDepth : undefined, density: (sp.maple ? 30000 : 48000) * (1 - w * 0.18), size: sp.maple ? 1.15 : species === 'pinheiro' ? 0.85 : 1, pal, w };
  };
  const addPad = (center, r, k, ps) => {
    const o = padOpts(k); const pr = r * (1 + o.w * 0.28);
    const p = F.pad(group, center, pr, ps, o.pal, o); p.k = k; p.core.userData.pad = p; prunable.push(p.core); return p;
  };

  // apex
  addPad(B(amp * 0.4, H + lerp(0.03, 0.12, g), 0), lerp(0.08, 0.34, g) * shape.spread, 11, seed + 900);
  // branches: few on a sapling, up to eight on an old tree
  const nb = clamp(Math.round(1 + g * 7.4), 1, 8); const golden = 2.39996;
  for (let k = 0; k < nb; k++) {
    const t = 0.3 + k * (0.6 / nb); const P = trunk.getPointAt(t);
    const ang = k * golden + 0.6 + seed * 0.01;
    const len = lerp(0.1, 0.82, g) * (1 - k / Math.max(nb, 2) * 0.45) * (0.85 + R() * 0.3) * shape.spread;
    const dir = V(Math.cos(ang), species === 'pinheiro' ? -0.08 : 0, Math.sin(ang) * 0.75);
    const rt = lerp(r0, r1, Math.pow(t, 0.7)) * 0.42;
    const mid = P.clone().addScaledVector(dir, len * 0.5).add(V(0, 0.04 + R() * 0.05, 0));
    const end = P.clone().addScaledVector(dir, len).add(V(0, -0.03 + R() * 0.08, 0));
    F.branch(group, [P, mid, end], rt, rt * 0.3, seed + 10 + k, g < 0.3 ? 16 : 40, g < 0.3 ? 6 : 10);
    const pr = lerp(0.07, 0.34, g) * (1 - k / Math.max(nb, 2) * 0.32) * (0.85 + R() * 0.25) * shape.spread;
    addPad(end.clone().add(V(0, 0.04, 0)), pr, k, seed + 910 + k);
    if (g > 0.35 && R() < 0.65) {
      const sdir = dir.clone().applyAxisAngle(V(0, 1, 0), (R() < 0.5 ? 1 : -1) * (0.7 + R() * 0.5));
      const send = mid.clone().addScaledVector(sdir, len * 0.4).add(V(0, 0.04, 0));
      F.branch(group, [mid, mid.clone().lerp(send, 0.5).add(V(0, 0.03, 0)), send], rt * 0.5, rt * 0.2, seed + 30 + k, 24, 8);
      addPad(send.clone().add(V(0, 0.04, 0)), pr * 0.62, k, seed + 930 + k);
    }
  }
  // surface roots (nebari) once it has some age
  if (g > 0.12) {
    const nr = 3 + Math.round(g * 5);
    for (let k = 0; k < nr; k++) {
      const a = k / nr * Math.PI * 2 + R() * 0.4, d = (0.1 + R() * 0.1) * (0.6 + g); const ex = spot.x + Math.cos(a) * d, ez = spot.z + Math.sin(a) * d;
      F.branch(group, [B(0, 0.06 * g + 0.01, 0), B(Math.cos(a) * d * 0.4, 0.03, Math.sin(a) * d * 0.4), V(ex, groundH(ex, ez) - 0.015, ez)], r0 * 0.45, 0.008, seed + 50 + k, 20, 8);
    }
  }
  // the snail lives on the trunk
  let snailObj = null;
  if (snail) {
    const P = trunk.getPointAt(0.2); const T = trunk.getTangentAt(0.2);
    const sc2 = document.createElement('canvas'); sc2.width = sc2.height = 128; const sg = sc2.getContext('2d'); sg.fillStyle = '#c88a45'; sg.fillRect(0, 0, 128, 128); sg.strokeStyle = '#5a3416'; sg.lineWidth = 5; sg.beginPath(); for (let a = 0; a < 18; a += 0.1) { const rr = a * 3.4; const px = 64 + Math.cos(a) * rr, py = 64 + Math.sin(a) * rr; a ? sg.lineTo(px, py) : sg.moveTo(px, py); } sg.stroke();
    const shellTex = new THREE.CanvasTexture(sc2); shellTex.colorSpace = THREE.SRGBColorSpace;
    snailObj = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.016, 20, 14), new THREE.MeshPhysicalMaterial({ map: shellTex, roughness: 0.3, clearcoat: 0.7 })); shell.scale.set(1, 1, 0.75); shell.rotation.y = Math.PI / 2;
    const bodyS = new THREE.Mesh(new THREE.CapsuleGeometry(0.005, 0.03, 4, 8), new THREE.MeshStandardMaterial({ color: 0xd9c7a2, roughness: 0.4 })); bodyS.rotation.z = Math.PI / 2; bodyS.position.set(0.006, -0.013, 0);
    snailObj.add(shell, bodyS); const out = V(T.z, 0, -T.x).normalize(); if (out.z < 0) out.negate();
    snailObj.position.copy(P).addScaledVector(out, r0 * 0.95 + 0.012); snailObj.scale.setScalar(clamp(0.6 + g, 0.6, 1.2)); group.add(snailObj);
  }

  const pads = prunable.map(c => c.userData.pad);
  return {
    group, prunable, pads, H, top: spot.y + H, growth: g,
    dispose() { group.traverse(o => { if (o.geometry) o.geometry.dispose(); }); parent.remove(group); },
  };
}
