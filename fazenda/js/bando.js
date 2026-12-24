// Many of the same thing, drawn in one go: trees, bushes, weeds, plants. Only those near the camera are sent to the graphics card.
import * as THREE from 'three';
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), Z = new THREE.Vector3();
export class Bando {
  constructor(scene, geo, mat, max = 64) { this.L = []; this.m = new THREE.InstancedMesh(geo, mat, max); this.m.frustumCulled = false; this.m.castShadow = this.m.receiveShadow = true; this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.m.count = 0; this.m.visible = false; this.max = max; scene.add(this.m); }
  /** x, z, which way it is turned, how big, how high. The thing given back may be moved about: tx, tz lean it, sy stretches it, off hides it. */
  add(x, z, ry = 0, s = 1, y = 0) { const o = { x, z, y, ry, s, sy: 1, tx: 0, tz: 0, off: false }; this.L.push(o); return o; }
  drop(o) { const i = this.L.indexOf(o); if (i >= 0) this.L.splice(i, 1); }
  draw(x, z, r) { let n = 0; for (const o of this.L) { if (o.off || o.veil || Math.abs(o.x - x) > r || Math.abs(o.z - z) > r || n >= this.max) continue; M.compose(P.set(o.x, o.y, o.z), Q.setFromEuler(E.set(o.tz, o.ry, -o.tx, 'XZY')), Z.set(o.s / Math.sqrt(o.sy), o.s * o.sy, o.s / Math.sqrt(o.sy))); this.m.setMatrixAt(n++, M); } this.m.count = n; this.m.visible = n > 0; if (n) this.m.instanceMatrix.needsUpdate = true; }
}
