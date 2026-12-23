// The curly cord between a telephone and its receiver. It borrows the paint of the receiver and is laid out anew while she talks.
import * as THREE from 'three';
const V3 = THREE.Vector3, RINGS = 440, SIDES = 5, TURNS = 62, WIRE = .0027, COIL = .0080;
export function createCord(like) {
  const N = (RINGS + 1) * SIDES, g = new THREE.BufferGeometry(), src = like.geometry.attributes, I = [], fill = (a, k, T, unit) => { const o = new T(N * k); for (let i = 0; i < N; i++) for (let j = 0; j < k; j++) o[i * k + j] = a.array[j]; return new THREE.BufferAttribute(o, k, unit); };
  const pos = new Float32Array(N * 3), nor = new Float32Array(N * 3); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); for (const k of ['att', 'lit', 'uv']) g.setAttribute(k, fill(src[k], src[k].itemSize, src[k].array.constructor, src[k].normalized));
  for (let i = 0; i < RINGS; i++) for (let j = 0; j < SIDES; j++) { const a = i * SIDES + j, b = i * SIDES + (j + 1) % SIDES; I.push(a, b, a + SIDES, b, b + SIDES, a + SIDES); } g.setIndex(I);
  const mesh = new THREE.Mesh(g, [].concat(like.material)[0]); mesh.frustumCulled = false; const P = Array.from({ length: RINGS + 1 }, () => new V3()), d = new V3(), u = new V3(), v = new V3(), up = new V3(0, 1, 0), side = new V3(1, .15, .35).normalize(), t = new V3(), a1 = new V3(), a2 = new V3();
  return { mesh, dispose() { mesh.removeFromParent(); g.dispose(); },
    /** hangs from one point to the other, the slack a little below; `via` leads it round whatever stands in between */ lay(from, to, sag, via) {
      const C = via && new THREE.CatmullRomCurve3([from, ...via, to], false, 'centripetal'); if (C) C.arcLengthDivisions = 40; d.subVectors(to, from).normalize(); u.crossVectors(d, up).normalize(); v.crossVectors(u, d); P.forEach((p, i) => { const s = i / RINGS, w = s * TURNS * 6.2832, r = COIL * Math.min(1, s * 14, (1 - s) * 14); if (C) { C.getPointAt(s, p); C.getTangentAt(s, d); u.crossVectors(d, side).normalize(); v.crossVectors(u, d); } else { p.lerpVectors(from, to, s); p.y -= sag * 4 * s * (1 - s); } p.addScaledVector(u, Math.cos(w) * r).addScaledVector(v, Math.sin(w) * r); });
      P.forEach((p, i) => { t.subVectors(P[Math.min(RINGS, i + 1)], P[Math.max(0, i - 1)]).normalize(); a1.crossVectors(t, up).normalize(); a2.crossVectors(a1, t); for (let j = 0; j < SIDES; j++) { const w = j / SIDES * 6.2832, o = (i * SIDES + j) * 3; for (const [k, c] of [[0, 'x'], [1, 'y'], [2, 'z']]) { const n = a1[c] * Math.cos(w) + a2[c] * Math.sin(w); nor[o + k] = n; pos[o + k] = p[c] + n * WIRE; } } }); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
    } };
}
