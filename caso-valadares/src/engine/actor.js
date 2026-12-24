// A person on stage: figure + motion + what they hold + how the lamps of the room reach them.
import * as THREE from 'three';
import { OUT, PAINT, GLASS } from './ink.js';
import { loadFigure } from './figure.js';
import { createMotion } from './motion.js';
import { POSES } from './poses.js';
import { PALM, links, slab, seat, solidIn, palmOf } from './grip.js';
import { growHair } from './hair.js';
const V3 = THREE.Vector3, Q = THREE.Quaternion;

const HELD = { value: 1 }; // how lit the things in people's hands are
const propMat = (tone, ramp, shine = 0, see = 1) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...PAINT, dim: HELD }, ...(see < 1 ? GLASS : {}),
  vertexShader: 'varying vec3 vN; varying float vZ; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; vN = normalMatrix * normal; gl_Position = projectionMatrix * v; }',
  fragmentShader: `${OUT} uniform float dim; varying vec3 vN; varying float vZ; void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(n.z), 2.); float t = ${tone.toFixed(2)} * (.62 + .38 * n.y) + ${shine.toFixed(2)} * (f + smoothstep(.90, .95, n.y * .5 + n.x * .6 + n.z * .4)); t *= dim; ${see < 1 ? `emitGlass(paint(t, ${ramp}., .4), clamp(${see.toFixed(2)} + f + smoothstep(.90, .95, n.y * .5 + n.x * .6 + n.z * .4), 0., .95));` : `emit(t, 0., ${ramp}., .4, 1., n, vZ, .71);`} }` });
function flute() { const g = new THREE.Group(), pts = [[0, -.095], [.030, -.095], [.030, -.092], [.004, -.086], [.0035, -.02], [.012, -.004], [.022, .03], [.024, .07], [.020, .115]].map(p => new THREE.Vector2(...p)); g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 20), propMat(.75, 7, .5, .30))); const w = new THREE.Mesh(new THREE.LatheGeometry([[0, .0], [.012, .0], [.0205, .032], [.0222, .066], [0, .067]].map(p => new THREE.Vector2(...p)), 18), propMat(.86, 5, .2)); g.add(w); return g; }
function notebook() { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(.115, .010, .165), propMat(.45, 3))); const p = new THREE.Mesh(new THREE.BoxGeometry(.108, .008, .158), propMat(1, 6)); p.position.y = .008; g.add(p); for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(.075 - (i % 3) * .012, .001, .0025), propMat(.2, 0)); l.position.set(0, .0127, -.055 + i * .015); g.add(l); } return g; }
function pencil() { const g = new THREE.Group(), a = new THREE.Mesh(new THREE.CylinderGeometry(.0042, .0042, .13, 7), propMat(.75, 5)), b = new THREE.Mesh(new THREE.ConeGeometry(.0042, .016, 7), propMat(.3, 6)); b.rotation.x = Math.PI; b.position.y = -.073; g.add(a, b); return g; }
function lamp() { const g = new THREE.Group(), tube = new THREE.Mesh(new THREE.CylinderGeometry(.017, .016, .15, 16), propMat(.55, 3, .4)), head = new THREE.Mesh(new THREE.CylinderGeometry(.030, .018, .045, 18), propMat(.8, 1, .5)), glass = new THREE.Mesh(new THREE.CylinderGeometry(.0265, .0265, .003, 18), new THREE.ShaderMaterial({ uniforms: { ...PAINT }, vertexShader: 'varying float vZ; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; gl_Position = projectionMatrix * v; }', fragmentShader: `${OUT} varying float vZ; void main(){ emit(1.05, 0., 1., .9, 1., vec3(0., 0., 1.), vZ, .72); }` })); head.position.y = .095; glass.position.y = .119; g.add(tube, head, glass); return g; }
// what each pose holds: the hand, the thing, where it lies in that hand and its solid shape
const TORCH = [.53, 0, .85], NIB = .081, PEN = { y: [-.025, -.042, .001], g: [.102, .051, .0375] }, curled = { 2: [.30, .60, .30], 3: [.55, .80, .40], 4: [.80, 1.0, .55], 5: [.95, 1.1, .60] };
const FLUTE = links([[0, -.090, 0, .0045], [0, -.020, 0, .0045], [0, -.004, 0, .0125], [0, .030, 0, .0225], [0, .070, 0, .0245], [0, .115, 0, .0205]]), inHand = ['R', flute, seat([0, 0, 1], [0, 1, 0], [.080, PALM + .008, .034]), FLUTE];
const BOOK = seat([0, 1, 0], [0, 0, 1], [.1040, PALM + .0062, .004]), PENCIL = (() => { const y = new V3(...PEN.y).normalize(), g = new V3(...PEN.g).addScaledVector(y, .045); return seat(PEN.y, [0, 0, 1], g.toArray()); })();
const HOLD = { glass: [inHand], toast: [inHand], lamp: [['R', lamp, seat(TORCH, [0, 1, 0], [.078 + .53 * .02, PALM + .0172, .85 * .02]), links([[0, -.075, 0, .0162], [0, .060, 0, .0172], [0, .075, 0, .019], [0, .117, 0, .030]])]], notes: [['L', notebook, BOOK, slab(.0575, .0085, .0825)], ['R', pencil, PENCIL, links([[0, -.065, 0, .0042], [0, .065, 0, .0042]]), curled]] };
{ // the pencil touches the page: the writing hand is placed from the hand that holds the book
  const L = POSES.notes.L, R = POSES.notes.R, basis = (o, x) => { const h = new V3(o.hand[0] * x, o.hand[1], o.hand[2]).normalize(), n = new V3(o.palm[0] * x, o.palm[1], o.palm[2]); n.addScaledVector(h, -n.dot(h)).normalize(); return new THREE.Matrix4().makeBasis(h, n, new V3().crossVectors(h, n)); };
  const page = new V3(-.012, .0125, .006).applyMatrix4(BOOK).applyMatrix4(basis(L, 1)).add(new V3(...L.at)), nib = new V3(0, -NIB, 0).applyMatrix4(PENCIL).applyMatrix4(basis(R, -1)); page.sub(nib); R.at = [-page.x, page.y, page.z];
}

export async function createActor(who, shared, wear = {}) {
  const dressed = wear.set ? `${who}_${wear.set}` : who, fig = await loadFigure(who, shared, dressed); let locks = await growHair(who, fig, shared, dressed, wear.hair); const air = new THREE.Vector4(), mo = createMotion(fig), wind = new V3(), a = { who, fig, mo, get locks() { return locks; }, root: fig.root, heading: 0, speed: 0, turn: 0, held: [], pose: 'stand' };
  const wq = new Q(), up = new V3(), tq = new Q(), un = new THREE.Matrix4();
  fig.busy = s => a.held.some(h => h.s === s && a.pose !== 'notes') || (a.pose === 'notes' && s === 'L');
  a.setPose = name => { a.held.forEach(h => h.obj.removeFromParent()); a.held = []; a.pose = name; const own = HOLD[name] ? { ...POSES[name] } : POSES[name] || null; for (const [s, make, place, shape, most] of HOLD[name] || []) { const obj = make(); obj.traverse(o => { o.frustumCulled = false; }); obj.matrixAutoUpdate = false; fig.root.add(obj); a.held.push({ s, obj, place }); own[s] = { ...own[s], fit: null, grip: solidIn(fig.B, s, fig.kh, place, shape, most) }; } mo.setPose(own); };
  let fresh = true; a.place = (x, y, z, yaw) => { fresh = true; a.root.position.set(x, y, z); a.heading = yaw; a.root.rotation.y = yaw; mo.resetCloth(); locks.reset(); };
  /** another hairstyle on the same head */
  a.comb = async style => { const n = await growHair(who, fig, shared, dressed, style); n.look.copy(locks.look); locks.dispose(); locks = n; locks.reset(); };
  // lamps add up to one soft key light; the moon fills in
  const key = new V3(), t = new V3();
  a.light = (lights, dt) => {
    const p = a.root.position; key.set(0, 0, 0); let warm = 0, sum = .0; const D = shared.day?.value || 0; for (const l of lights) { if (l.kind === 'moon') { t.set(-l.d[0], -l.d[1], -l.d[2]); const w = l.power * (.05 + .9 * D); key.addScaledVector(t, w); sum += w; continue; } t.set(l.p[0] - p.x, l.p[1] - p.y - 1.3, l.p[2] - p.z); const d2 = t.lengthSq(), w = l.power / (d2 + .8); t.normalize(); if (t.y < .1) t.y = .1; key.addScaledVector(t, w); warm += w; sum += w; }
    if (key.lengthSq() < 1e-6) key.set(.3, .8, .5); key.y = Math.max(key.y, key.length() * .28); key.normalize(); if (a.lit) { key.addScaledVector(a.lit, .55); key.normalize(); } /* in a close-up a little light comes from the camera's side */ const hor = Math.hypot(key.x, key.z); if (hor < .45) { const s = .45 / Math.max(hor, 1e-3); key.x = hor < .02 ? .3 : key.x * s; key.z = hor < .02 ? .35 : key.z * s; key.normalize(); }
    if (D) { warm = warm * (1 - .6 * D) + .9 * D; sum += 1.4 * D; } const k = dt ? 1 - Math.exp(-dt * 3) : 1, o = fig.own; o.keyDir.value.lerp(key, k).normalize(); const w = Math.min(.92, warm / (warm + .30)), b = .74 + .42 * Math.min(1, sum / 1.6) + (a.lit ? .24 : 0); o.warmth.value += (w - o.warmth.value) * k; o.fillUp.value += (b - o.fillUp.value) * k;
    // when the power is out only the moon and Íris's lamp are left
    const pw = shared.power.value, B = shared.beamP.value; let d = .20 + .80 * pw; if (B.w > .01) { t.set(p.x - B.x, 1.2 - B.y, p.z - B.z); const l = t.length(); d += B.w * THREE.MathUtils.smoothstep(t.divideScalar(l || 1).dot(shared.beamD.value), .78, .95) * .85 / (1 + l * l * .10) * (l > .5 ? 1 : 0); } if (shared.ghost.value) { if (a.gone !== undefined) { a.gone = Math.min(1, a.gone + dt * .85); o.dim.value = -a.gone; } else o.dim.value = .10; } else { a.gone = undefined; o.dim.value += (Math.min(1, d) - o.dim.value) * (dt ? 1 - Math.exp(-dt * 7) : 1); } HELD.value = Math.max(.25, pw);
  };
  a.update = (dt, look) => {
    a.root.rotation.y = a.heading; { const p = a.root.position, g = fig.floor && !mo.getPose()?.seat ? fig.floor.body(p.x, p.z) : 0; p.y += (Math.min(g, fig.floor?.top || .20) - p.y) * (fresh ? 1 : 1 - Math.exp(-dt * 11)); fresh = false; } mo.state.far = shared.camPos.value.distanceTo(a.root.position) > 9; wind.set(0, 0, 0); mo.update(dt, a.speed, look, a.turn, wind); mo.cloth(dt, wind); a.root.updateMatrixWorld(true); const W = shared.wind.value; locks.rest(shared.camPos.value.distanceTo(a.root.position) > 7); locks.step(dt, W); fig.capsules();
    if (a.held.length) { un.copy(a.root.matrixWorld).invert(); for (const h of a.held) { palmOf(fig.B, h.s, fig.kh, h.obj.matrix).multiply(h.place).premultiply(un); h.obj.matrixWorldNeedsUpdate = true; } }
  };
  a.head = (out = new V3()) => { fig.B.head.getWorldPosition(out); out.y += .055 * fig.kh; return out; };
  a.setPose('stand'); return a;
}
