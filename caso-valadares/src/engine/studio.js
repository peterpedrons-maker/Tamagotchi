// The examining table: one piece of evidence held up to the light, free to turn, with things to find on it.
import * as THREE from 'three';
import { loadRoom } from './room.js';
import { OUT, GLASS, PAINT } from './ink.js';
import { paperTexture } from './papers.js';
const V3 = THREE.Vector3, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), DIST = 3.4;

function printTexture() {
  const s = 128, cv = document.createElement('canvas'); cv.width = cv.height = s; const g = cv.getContext('2d'); g.translate(s / 2, s / 2); g.lineCap = 'round'; g.lineWidth = 3.1; g.strokeStyle = '#fff';
  for (let i = 0; i < 9; i++) { const rx = 5 + i * 5.1, ry = 6 + i * 6.4; for (const [a, b] of i < 3 ? [[.3, 5.9]] : [[.35 + .1 * (i % 3), 1.3], [1.55, 2.9 - .08 * i], [3.25, 6.15]]) { g.beginPath(); for (let t = a; t <= b; t += .08) { const w = 1 + .05 * Math.sin(t * 3 + i); g.lineTo(Math.cos(t) * rx * w, Math.sin(t) * ry * w - 2 + Math.sin(t * 2) * i * .5); } g.stroke(); } }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; return t;
}

export function createStudio(W) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1, .1, 20), hold = new THREE.Group(), turn = new THREE.Group(); scene.add(hold); hold.add(turn); cam.position.set(0, 0, DIST);
  const shared = { time: W.shared.time, flash: { value: 0 }, camPos: { value: cam.position }, cut: { value: new THREE.Vector4() }, torch: { value: new THREE.Vector4() }, powder: { value: 0 } };
  let set = null, cur = null, radius = 1, lids = [], prints = [], tex = null;
  const s = { yaw: 0, pitch: 0, ty: 0, tp: 0, vy: 0, zoom: 1, tz: 1, pan: new V3(), tpan: new V3(), open: 0, to: 0, powder: false, idle: 0, rect: [0, 0, 1, 1] }, q = new THREE.Quaternion(), tmp = new V3(), X = new V3(1, 0, 0), Y = new V3(0, 1, 0);
  const load = () => set ||= loadRoom('itens', shared).then(r => { for (const n of Object.values(r.nodes)) n.visible = true; r.group.children.slice().forEach(c => c.removeFromParent()); return r; }).catch(e => { set = null; throw e; });
  const orient = () => hold.quaternion.setFromAxisAngle(X, s.pitch).multiply(q.setFromAxisAngle(Y, s.yaw));

  return {
    s, scene, cam, load, get item() { return cur; },
    /** model: node name; photo: texture put on the snapshot; view: [yaw, pitch]; marks: [{ key, p, n, print }] */
    async show({ model, photo, view = [.35, .35], open = false, details = [] }) {
      const R = await load(), node = R.nodes[model] ||= Object.entries(R.nodes).filter(([k]) => k.endsWith('@' + model)).reduce((g, [, o]) => { o.position.set(0, 0, 0); g.add(o); return g; }, new THREE.Group()); cur = null; turn.clear(); prints.forEach(p => p.removeFromParent()); prints = []; node.position.set(0, 0, 0); turn.add(node); lids = Object.entries(R.nodes).filter(([k]) => k.startsWith('lid_' + model)).map(([, o]) => o); for (const l of lids) { l.userData.at ??= l.position.clone(); l.position.copy(l.userData.at); l.rotation.set(0, 0, 0); }
      if (photo) node.traverse(o => { const u = o.material?.uniforms?.tPaper, k = o.parent && Object.entries(R.nodes).find(([, n]) => n === o.parent)?.[0]; if (u && k?.startsWith('tex_f_')) u.value = paperTexture(k.includes('_b@') ? 'f_relogio_b' : photo); });
      turn.updateWorldMatrix(true, true); const box = new THREE.Box3(); hold.quaternion.identity(); hold.position.set(0, 0, 0); hold.updateMatrixWorld(true); box.setFromObject(node); radius = box.getSize(tmp).length() / 2;
      const sh = R.META.sheets[model], marks = details.map(d => { let p, n; if (d.uv) { const [w, h, ox, oy, oz] = sh, bk = d.back ? -1 : 1; p = [((d.uv[0] - .5) * w) * bk + ox, (.5 - d.uv[1]) * h + oy, oz + .04 * bk]; n = [0, 0, bk]; } else [p, n] = R.META.marks[model][d.at || d.key]; return { ...d, p: new V3(...p), n: new V3(...n).normalize(), lid: d.lid && lids[0] }; });
      tex ||= printTexture(); for (const m of marks) if (m.po) { const d = new THREE.Mesh(new THREE.PlaneGeometry(.25, .30), new THREE.ShaderMaterial({ ...GLASS, side: THREE.DoubleSide, uniforms: { ...PAINT, map: { value: tex }, k: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `${OUT}\nuniform sampler2D map; uniform float k; varying vec2 vUv; void main(){ float a = texture2D(map, vUv).a * k * smoothstep(.5, .34, length(vUv - .5)); if (a < .01) discard; emitGlass(paint(.86, 5., 1.), a); }` })); d.position.copy(m.p).addScaledVector(m.n, .03); d.quaternion.setFromUnitVectors(new V3(0, 0, 1), m.n); d.renderOrder = 9; if (m.lid) d.position.sub(m.lid.userData.at); (m.lid || turn).add(d); prints.push(d); }
      Object.assign(s, { yaw: view[0] - 1.6, pitch: view[1], ty: view[0], tp: view[1], vy: 0, zoom: .72, tz: open ? .78 : 1, open: open ? 1 : 0, to: open ? 1 : 0, powder: false, idle: 0 }); s.pan.set(0, 0, 0); s.tpan.set(0, 0, 0); shared.powder.value = 0; cur = { model, marks, view }; return cur;
    },
    drag(dx, dy) { s.ty += dx * .0095 / Math.sqrt(s.zoom); s.tp = clamp(s.tp + dy * .0085 / Math.sqrt(s.zoom), -1.55, 1.55); s.vy = dx * .0095; s.idle = -1e9; if (s.tpan.lengthSq() > 0) s.tpan.multiplyScalar(.94); },
    zoom(f) { s.tz = clamp(s.tz * f, .7, 3.6); s.idle = -1e9; if (s.tz < 1.15) s.tpan.set(0, 0, 0); },
    reset() { const [y, p] = cur.view; s.ty += Math.atan2(Math.sin(y - s.ty), Math.cos(y - s.ty)); s.tp = p; s.tz = 1; s.tpan.set(0, 0, 0); s.vy = 0; },
    /** a mark's place and direction right now, following the lid if it is on one */
    place(m) { if (!m.lid) return m; m.lid.updateMatrix(); return { p: m.p.clone().sub(m.lid.userData.at).applyMatrix4(m.lid.matrix), n: m.n.clone().transformDirection(m.lid.matrix) }; },
    focus(k) { const m = this.place(k), y = -Math.atan2(m.n.x, m.n.z); s.ty += Math.atan2(Math.sin(y - s.ty), Math.cos(y - s.ty)); if (Math.abs(m.n.y) > .97) s.ty = 0; s.tp = clamp(Math.atan2(m.n.y, Math.hypot(m.n.x, m.n.z)), -1.55, 1.55) * .92; s.tz = 2.1; s.vy = 0; s.idle = -1e9; s.tpan.copy(m.p).applyQuaternion(new THREE.Quaternion().setFromAxisAngle(X, s.tp).multiply(new THREE.Quaternion().setFromAxisAngle(Y, s.ty))).negate(); s.tpan.z = 0; },
    flip() { s.ty += Math.PI; s.vy = 0; s.idle = -1e9; if (['xicara', 'joias', 'sonifero', 'joia'].includes(cur?.model)) { s.ty -= Math.PI; s.tp = s.tp > -.6 ? -1.25 : cur.view[1]; } },
    open(on = true) { s.to = on ? 1 : 0; if (on) { s.tz = .78; s.tpan.set(0, 0, 0); } }, powder(on) { s.powder = on; },
    /** where a mark sits on screen; facing > 0 means it can be seen */
    spot(k) { const m = this.place(k); tmp.copy(m.n).applyQuaternion(hold.quaternion); const f = tmp.z; tmp.copy(m.p).applyQuaternion(hold.quaternion).add(hold.position).project(cam); const [w, h] = W.size(); return { x: (tmp.x + 1) / 2 * w, y: (1 - tmp.y) / 2 * h, facing: f }; },
    tick(dt, calm) {
      if (!cur) return; s.idle += dt; if (!calm && s.idle > 2.5) s.ty += dt * .22; if (s.idle < 0) { s.ty += s.vy * .6; s.vy *= Math.exp(-dt * 7); } const a = 1 - Math.exp(-dt * 9), b = 1 - Math.exp(-dt * 5); s.yaw += (s.ty - s.yaw) * a; s.pitch += (s.tp - s.pitch) * a; s.zoom += (s.tz - s.zoom) * b; s.pan.lerp(s.tpan, b); s.open += (s.to - s.open) * (1 - Math.exp(-dt * 4)); shared.powder.value += ((s.powder ? 1 : 0) - shared.powder.value) * b; prints.forEach(p => { p.material.uniforms.k.value = shared.powder.value; });
      for (const l of lids) { if (cur.model === 'joias') l.rotation.x = -1.95 * s.open; else { l.position.y = l.userData.at.y + .30 * Math.sin(Math.min(1, s.open * 1.4) * 1.57); l.position.x = l.userData.at.x - .46 * s.open * s.open; l.rotation.z = .55 * s.open; } }
      orient(); hold.position.copy(s.pan); const [vw, vh] = W.size(), [x, y, w, h] = s.rect, half = .47 * Math.min(w * 1.08, h); cam.aspect = vw / vh; cam.fov = 2 * Math.atan(vh / 2 * radius / (DIST * half * s.zoom)) * 180 / Math.PI; cam.setViewOffset(vw, vh, vw / 2 - (x + w / 2), vh / 2 - (y + h / 2), vw, vh); cam.updateMatrixWorld();
    },
    render() { const u = W.ink.mat.uniforms, r = u.rainy.value; u.rainy.value = 0; u.studio.value = 1 + shared.powder.value * .85; W.ink.render(scene, cam); u.studio.value = 0; u.rainy.value = r; },
  };
}
