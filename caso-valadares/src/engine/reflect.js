// Real reflections. Every looking-glass in a room is found from its own geometry; when it is in view, a second camera
// standing on the far side of the glass draws the room through it, people, lamps and ink lines included. Polished floors
// use the same idea with a softer, cheaper picture. The scene materials read the result through `uniforms`.
import * as THREE from 'three';
import { createInk } from './ink.js';
import { DETAIL } from './figure.js';
const V3 = THREE.Vector3, V4 = THREE.Vector4, MAX = 2;
export const REFLECT = () => ({ tMir: { value: Array(MAX).fill(null) }, mirO: { value: Array.from({ length: MAX }, () => new V4()) }, mirU: { value: Array.from({ length: MAX }, () => new V4()) }, mirV: { value: Array.from({ length: MAX }, () => new V4()) }, tFloor: { value: null }, floorM: { value: new THREE.Matrix4() }, floorK: { value: 0 } });

/** Flat mirrors of a mesh: middle, axes and half sizes. */
export function findMirrors(pos, att, idx, kind) {
  const L = [], a = new V3(), b = new V3(), c = new V3(), n = new V3(), at = (v, i) => v.fromArray(pos, i * 3);
  for (let i = 0; i < idx.length; i += 3) {
    if (att[idx[i] * 4 + 1] !== kind) continue; at(a, idx[i]); at(b, idx[i + 1]); at(c, idx[i + 2]); n.subVectors(b, a).cross(c.clone().sub(a)); if (n.length() < 1e-7) continue; n.normalize(); const d = n.dot(a);
    let m = L.find(m => m.n.dot(n) > .99 && Math.abs(m.n.dot(a) - m.d) < .02 && m.box.distanceToPoint(a) < .25); if (!m) L.push(m = { n: n.clone(), d, box: new THREE.Box3() }); m.box.expandByPoint(a).expandByPoint(b).expandByPoint(c); }
  // a sheet modelled in strips is still one glass
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (L[i].n.dot(L[j].n) > .99 && Math.abs(L[i].d - L[j].d) < .02 && L[i].box.clone().expandByScalar(.03).intersectsBox(L[j].box)) { L[i].box.union(L[j].box); L.splice(j, 1); j = i; }
  return L.map(({ n, box }) => { const o = box.getCenter(new V3()), up = new V3(0, 1, 0), u = new V3().crossVectors(up, n).normalize(), v = new V3().crossVectors(n, u), s = box.getSize(new V3()); return { o, n, u, v, hu: (Math.abs(u.x) * s.x + Math.abs(u.z) * s.z) / 2, hv: s.y / 2 }; });
}

export function createReflect(W) {
  const { renderer, scene, camera, shared } = W, R = shared.reflect, cam = new THREE.PerspectiveCamera(), slots = [], pt = new V3(), eye = new V3(), rel = new V3(), M = new THREE.Matrix4(), hidden = [];
  const STEPS = [128, 192, 288, 432, 640, 960, 1400]; let floorT = null, lookDir = new V3(), up = new V3(), plane = new THREE.Plane(), clip = new V4(), q = new V4(), fr = new THREE.Frustum(), sphere = new THREE.Sphere();
  const slot = i => slots[i] ||= { ink: createInk(renderer), out: new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }), w: 0, h: 0, px: 0 };
  const R_ = { floor: true, glass: 1400, every: 1, count: 0 }; let n = 0, lastRoom = null, had = false;

  /** How tall the glass is on the screen, in drawn pixels; 0 when it cannot be seen. */
  function seen(m, ih) {
    eye.copy(camera.position); const dist = rel.subVectors(eye, m.o).dot(m.n); if (dist < .06) return 0; sphere.center.copy(m.o); sphere.radius = Math.hypot(m.hu, m.hv); if (!fr.intersectsSphere(sphere)) return 0;
    const d = Math.max(.3, eye.distanceTo(m.o) - sphere.radius * .5); return 2 * Math.max(m.hu, m.hv) / d / (2 * Math.tan(camera.fov * Math.PI / 360)) * ih; }

  function throughGlass(m, i, need) {
    const s = slot(i); let px = STEPS.find(x => x >= need * 1.1) || STEPS[STEPS.length - 1]; px = Math.min(px, R_.glass); if (px > s.px || px < s.px / 2.4 || s.of !== m) { const k = px / Math.max(m.hu, m.hv); s.w = Math.max(16, Math.round(m.hu * k)); s.h = Math.max(16, Math.round(m.hv * k)); s.px = px; s.of = m; s.ink.resize(s.w, s.h, 1); s.out.setSize(s.w, s.h); }
    const dist = rel.subVectors(camera.position, m.o).dot(m.n), x = rel.dot(m.u), y = rel.dot(m.v); cam.position.copy(camera.position).addScaledVector(m.n, -2 * dist); M.makeBasis(pt.copy(m.u).negate(), m.v, rel.copy(m.n).negate()); cam.quaternion.setFromRotationMatrix(M); // looks out of the glass, into the room
    cam.projectionMatrix.makePerspective(-m.hu + x, m.hu + x, m.hv - y, -m.hv - y, dist + .002, 60); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
    const U = s.ink.mat.uniforms, I = W.ink.mat.uniforms; U.vign.value = 0; U.time.value = I.time.value; U.flash.value = I.flash.value; s.ink.render(scene, cam, s.out); return s.out.texture;
  }

  function polished(iw, ih) {
    if (!floorT) { const o = { count: 2, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true }; floorT = new THREE.WebGLRenderTarget(4, 4, o); } const w = Math.round(iw * .42), h = Math.round(ih * .42); if (floorT.width !== w || floorT.height !== h) floorT.setSize(w, h);
    camera.getWorldDirection(lookDir); lookDir.y *= -1; up.set(0, 1, 0).applyQuaternion(camera.quaternion); up.y *= -1; cam.position.copy(camera.position); cam.position.y *= -1; cam.up.copy(up); cam.lookAt(pt.copy(cam.position).add(lookDir)); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); cam.projectionMatrix.copy(camera.projectionMatrix);
    cam.projectionMatrix.elements[8] *= -1; R.floorM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
    // nothing under the floor: the near plane lies on it
    plane.normal.set(0, 1, 0); plane.constant = -.012; plane.applyMatrix4(cam.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const e = cam.projectionMatrix.elements; q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); clip.multiplyScalar(2 / clip.dot(q)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    renderer.setRenderTarget(floorT); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null); R.tFloor.value = floorT.textures[0]; cam.up.set(0, 1, 0);
  }

  /** Draws what the glasses in view show. Call right before the picture itself. */
  R_.render = (iw, ih, shade = true) => {
    if (W.room === lastRoom && had && ++n % R_.every) return false; lastRoom = W.room; had = false; // lighter pictures keep a reflection for a moment
    R.mirO.value.forEach(v => v.set(0, 0, 0, 0)); R.floorK.value = 0; const room = W.room; R_.count = 0; if (!room) return false; camera.updateMatrixWorld(); fr.setFromProjectionMatrix(M.multiplyMatrices(camera.projectionMatrix, M.copy(camera.matrixWorld).invert()));
    const L = (R_.glass ? room.mirrors : []).map(m => [m, seen(m, ih)]).filter(x => x[1] > 14).sort((a, b) => b[1] - a[1]).slice(0, MAX), floor = R_.floor && room.gloss && camera.position.y > .12; if (!L.length && !floor) return false;
    // Íris is always there for the glass, even when the picture leaves her out; then she casts no shadow
    const who = W.player.root, was = who.visible; if (!was) { who.visible = true; who.traverse(o => { if (o.castShadow) { o.castShadow = false; hidden.push(o); } }); }
    const cut = shared.cut.value.w, at = shared.camPos.value; shared.cut.value.w = 0; shared.camPos.value = cam.position; R.tMir.value.fill(null); R.tFloor.value = null; let first = shade; const once = () => { renderer.shadowMap.autoUpdate = first; first = false; };
    const extras = W.staged ? W.people.filter(p => p.extra && p.actor.root.visible) : []; for (const p of extras) p.actor.root.visible = false; /* in a filmed scene the glass is far away: the guests are drawn once */ const made = L.map(([m, px], i) => { once(); return throughGlass(m, i, px); }); for (const p of extras) p.actor.root.visible = true; if (floor) { once(); DETAIL.mirrored = true; polished(iw, ih); DETAIL.mirrored = false; }
    L.forEach(([m], i) => { R.tMir.value[i] = made[i]; R.mirO.value[i].set(m.o.x, m.o.y, m.o.z, 1); R.mirU.value[i].set(m.u.x, m.u.y, m.u.z, m.hu); R.mirV.value[i].set(m.v.x, m.v.y, m.v.z, m.hv); }); if (floor) R.floorK.value = room.gloss; R_.count = L.length;
    shared.cut.value.w = cut; shared.camPos.value = at; if (!was) { who.visible = false; for (const o of hidden) o.castShadow = true; hidden.length = 0; renderer.shadowMap.autoUpdate = true; } return had = true;
  };
  /** The glass someone at p stands in front of, if any, and where their own eyes are in it. */
  R_.facing = (p, heading, head, out) => { for (const m of W.room?.mirrors || []) { const d = rel.subVectors(head, m.o).dot(m.n); if (d < .15 || d > 2.2 || Math.abs(rel.dot(m.u)) > m.hu + .15 || Math.abs(rel.dot(m.v)) > m.hv + .35) continue; if (-(Math.sin(heading) * m.n.x + Math.cos(heading) * m.n.z) < .55) continue; return out.copy(head).addScaledVector(m.n, -2 * d); } return null; };
  return R_;
}
