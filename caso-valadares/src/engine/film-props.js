// The few things that exist only in the opening scene: a tray of glasses, the marks on the dial of the safe, the stone, a strip of light.
import * as THREE from 'three';
import { OUT, PAINT, GLASS } from './ink.js';
import { propMat, flute } from './actor.js';
import { palmOf } from './grip.js';
const V3 = THREE.Vector3, V2 = THREE.Vector2;
const lathe = (L, n, m) => new THREE.Mesh(new THREE.LatheGeometry(L.map(p => new V2(...p)), n), m);
const SAFE = new V3(4.155, 1.68, -.20), SEAT = new V3(4.330, 1.520, -.20);

export function filmProps(W) {
  const all = new THREE.Group(), carried = [], M = new THREE.Matrix4(), a = new V3(), b = new V3(); W.scene.add(all);
  const fx = (frag, uniforms = {}) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, ...GLASS, uniforms: { ...PAINT, ...uniforms }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `${OUT} varying vec2 vU; ${frag}` });
  const tray = new THREE.Group(); { tray.add(lathe([[0, 0], [.165, 0], [.178, .016], [.182, .016], [.170, -.005], [0, -.005]], 40, propMat(.95, 7, .5))); for (const [x, z] of [[0, 0], [.09, .03], [-.07, .07], [-.06, -.07], [.05, -.09]]) { const f = flute(); f.position.set(x, .096, z); tray.add(f); } }
  const dial = new THREE.Group(); { const face = lathe([[0, .008], [.050, .008], [.054, 0]], 32, propMat(.80, 1, .4)); dial.add(face); for (let i = 0; i < 20; i++) { const long = i % 5 === 0, t = new THREE.Mesh(new THREE.BoxGeometry(.0022, .001, long ? .012 : .006), propMat(.12, 0)); t.position.set(Math.sin(i * Math.PI / 10) * (long ? .041 : .044), .0088, Math.cos(i * Math.PI / 10) * (long ? .041 : .044)); t.rotation.y = i * Math.PI / 10; dial.add(t); } dial.add(lathe([[0, .034], [.017, .032], [.020, .010]], 14, propMat(.62, 1, .6))); dial.rotation.z = Math.PI / 2; }
  const cut = new THREE.Group(), glint = { value: 0 }; { const g = new THREE.OctahedronGeometry(.026, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > .012) p.setY(i, .012); } g.computeVertexNormals(); const f = g.toNonIndexed(); f.computeVertexNormals();
    cut.add(new THREE.Mesh(f, new THREE.ShaderMaterial({ uniforms: { ...PAINT, glint }, vertexShader: 'varying vec3 vN; varying float vZ; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; vN = normalMatrix * normal; gl_Position = projectionMatrix * v; }', fragmentShader: `${OUT} uniform float glint; varying vec3 vN; varying float vZ; void main(){ vec3 n = normalize(vN); float f = abs(dot(n, normalize(vec3(.35 + .3 * sin(glint), .6, .7)))); vec3 c = mix(vec3(.10, .26, .66), vec3(.82, .95, 1.), smoothstep(.35, .98, f)); emitC(c, 0., 1., n, vZ, .83); }` })));
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), fx('uniform float glint; void main(){ vec2 q = vU - .5; float d = length(q) * 2., s = pow(max(0., 1. - d), 3.) * .55 + pow(max(0., 1. - abs(q.x) * 2.), 6.) * pow(max(0., 1. - abs(q.y) * 34.), 2.) * .8 + pow(max(0., 1. - abs(q.y) * 2.), 6.) * pow(max(0., 1. - abs(q.x) * 34.), 2.) * .8; s *= .8 + .2 * sin(glint * 2.); emitGlass(vec3(.55, .78, 1.), clamp(s, 0., .9)); }', { glint })); halo.renderOrder = 8; halo.name = 'halo'; cut.add(halo); }
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.9), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...PAINT, k: { value: 0 } }, vertexShader: 'varying float vZ; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); vZ = -v.z; gl_Position = projectionMatrix * v; }', fragmentShader: `${OUT} uniform float k; varying float vZ; void main(){ emit(.10 + .95 * k, 0., 2., 1., .5, vec3(0., 0., 1.), vZ, .31); }` }));
  const doce = new THREE.Mesh(new THREE.IcosahedronGeometry(.021, 2), propMat(.34, 12, .25)); let holder = null;
  const P = {
    at: [SEAT.x, SEAT.y, SEAT.z],
    /** a brigadeiro on its way to somebody's mouth */ sweet(actor, on) { holder = on ? actor : null; if (on && !doce.parent) all.add(doce); doce.visible = on; },
    clear() { carried.length = 0; holder = null; for (const o of [doce, tray, dial, cut, strip]) o.removeFromParent(); },
    tray(actor) { all.add(tray); carried.push([actor, tray]); },
    safe(door) { door.updateWorldMatrix(true, false); dial.position.copy(door.worldToLocal(SAFE.clone())); door.add(dial); },
    dial(r) { dial.rotation.x = r; },
    /** the stone on its cushion until the hand has closed on it */
    gem(on, taken, t, actor) { cut.visible = on && taken < .98; if (!cut.parent) all.add(cut); glint.value = t * 2.2; cut.rotation.y = .4; cut.position.copy(SEAT); if (taken > 0) { palmOf(actor.fig.B, 'R', actor.fig.kh, M); a.setFromMatrixPosition(M); cut.position.lerp(a, taken * .5); } cut.scale.setScalar(1 - .35 * taken); const h = cut.getObjectByName('halo'); h.quaternion.copy(W.camera.quaternion).premultiply(cut.quaternion.clone().invert()); h.visible = taken < .5; P.at = [cut.position.x - .03, cut.position.y + .05, cut.position.z + .02]; },
    /** the light of the hall behind the open door */
    halo() { strip.position.set(2.1, 1.35, 4.25); all.add(strip); }, glow(k) { strip.material.uniforms.k.value = k; },
    follow() { if (holder) { const B = holder.fig.B; doce.position.copy(B['finger2-3.R'].getWorldPosition(a)).add(B['finger1-3.R'].getWorldPosition(b)).multiplyScalar(.5); doce.position.y -= .012; } for (const [who, o] of carried) { palmOf(who.fig.B, 'R', who.fig.kh, M); o.position.setFromMatrixPosition(M); let top = o.position.y + .024; for (const n of ['1-3', '2-3', '3-3', '4-3', '5-3']) { const e = who.fig.B[`finger${n}.R`].getWorldPosition(a), g = who.fig.B[`finger${n[0]}-2.R`].getWorldPosition(b); top = Math.max(top, e.y + Math.max(0, e.y - g.y) * .9 + .009); } o.position.y = top + .006; /* on the fingertips, never through them */ o.rotation.set(0, who.heading, 0); } },
  };
  return P;
}
