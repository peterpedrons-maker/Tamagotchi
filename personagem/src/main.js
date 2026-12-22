import * as THREE from 'three';
import { createInk } from './ink.js';
import { loadCharacter } from './character.js';
import { createMotion } from './motion.js';
import { createStreet, RADIUS } from './street.js';

const $ = id => document.getElementById(id), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = (dt, k) => 1 - Math.exp(-dt * k);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, params = new URLSearchParams(location.search);
const canvas = $('view');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, .04, 120);
const shared = { time: { value: 0 }, rain: { value: 1 }, keyDir: { value: new THREE.Vector3(-.42, .62, .66).normalize() }, camPos: { value: camera.position }, focus: { value: new THREE.Vector3() },
  lamps: { value: [[-3.4, 2.9, -2.6], [5.2, 2.9, -5.8], [-6.8, 2.9, 5.6], [6.4, 2.9, 4.4]].map(a => new THREE.Vector3(...a)) } };
const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .006; sun.shadow.radius = 2.5; Object.assign(sun.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: .5, far: 9 }); scene.add(sun, sun.target);
const ink = createInk(renderer);

// ---------- size: a whole number of device pixels per drawn pixel keeps the stipple even ----------
let grain = 1.3;
function resize() {
  const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 3), n = Math.max(1, Math.round(grain * dpr)); const iw = Math.ceil(w * dpr / n), ih = Math.ceil(h * dpr / n);
  renderer.setPixelRatio(1); renderer.setSize(iw, ih, false); canvas.style.width = iw * n / dpr + 'px'; canvas.style.height = ih * n / dpr + 'px'; ink.resize(iw, ih); camera.aspect = iw / ih; camera.fov = camera.aspect < .8 ? 38 : 30; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ---------- input ----------
const keys = new Set(), stick = { x: 0, y: 0, id: null }; let runOn = false, extra = null;
const typing = e => /INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range';
addEventListener('keydown', e => { if (typing(e)) return; const k = e.code; keys.add(k); if (/Arrow|Space/.test(k)) e.preventDefault(); if (!e.repeat) { const f = { Digit1: 'corpo', Digit2: 'rosto', Digit3: 'maos', Digit4: 'pes' }[k]; if (f) focusOn(f); if (k === 'KeyB') toggle('bare'); if (k === 'KeyC') toggle('coat'); } });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); });
const pad = $('stick'), knob = $('knob');
pad.addEventListener('pointerdown', e => { stick.id = e.pointerId; pad.setPointerCapture(e.pointerId); moveStick(e); });
const moveStick = e => { if (e.pointerId !== stick.id) return; const r = pad.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / (R * .72), y = (e.clientY - r.top - R) / (R * .72); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = y; knob.style.transform = `translate(${x * R * .55}px, ${y * R * .55}px)`; };
pad.addEventListener('pointermove', moveStick); const endStick = e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; } }; pad.addEventListener('pointerup', endStick); pad.addEventListener('pointercancel', endStick);

// ---------- camera ----------
const cam = { yaw: .42, pitch: .06, dist: 4.6, h: .86, tYaw: .42, tPitch: .06, tDist: 4.6, tH: .86, focus: 'corpo', at: new THREE.Vector3(0, .86, 0) };
const FOCUS = { corpo: { d: 4.6, p: .05 }, rosto: { d: 1.05, p: .02 }, maos: { d: .95, p: .22, side: -1.05 }, pes: { d: 1.25, p: .34, side: .55 } };
let heading = 0;
function focusOn(f) { cam.focus = f; const o = FOCUS[f]; cam.tDist = o.d * (f === 'corpo' && camera.aspect < .8 ? .82 : 1); cam.tPitch = o.p; let y = heading + (o.side ?? .35); cam.tYaw = cam.yaw + Math.atan2(Math.sin(y - cam.yaw), Math.cos(y - cam.yaw)); document.querySelectorAll('[data-focus]').forEach(b => b.setAttribute('aria-pressed', b.dataset.focus === f)); }
document.querySelectorAll('[data-focus]').forEach(b => b.addEventListener('click', () => focusOn(b.dataset.focus)));
const pts = new Map(); let pinch = 0, mid = 0;
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY, e.button]); pinch = 0; $('hint').classList.add('gone'); });
canvas.addEventListener('pointermove', e => {
  const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY;
  if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = (a[1] + b[1]) / 2; if (pinch) { zoom(pinch / d); lift((m - mid) * .9); } pinch = d; mid = m; return; }
  if (p[2] === 2 || e.shiftKey && p[2] === 0) { lift(dy); return; }
  cam.tYaw -= dx * .0065; cam.tPitch = clamp(cam.tPitch + dy * .005, -.32, 1.25);
});
const up = e => { pts.delete(e.pointerId); pinch = 0; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', e => e.preventDefault());
const zoom = k => { cam.tDist = clamp(cam.tDist * k, .42, 9); $('hint').classList.add('gone'); };
const lift = dy => { cam.focus = 'livre'; cam.tH = clamp(cam.tH + dy * cam.dist * .0011, .04, 1.62); document.querySelectorAll('[data-focus]').forEach(b => b.setAttribute('aria-pressed', false)); };
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -120, 120) * .0016)); }, { passive: false });
for (const [id, k] of [['zin', .82], ['zout', 1.22]]) $(id).addEventListener('click', () => zoom(k));

// ---------- options ----------
const opt = { coat: true, bare: false, rain: true }; let ch, mo;
function apply() { if (!ch) return; ch.meshes.coat.visible = opt.coat; ch.material.uniforms.coatOn.value = +opt.coat; ch.meshes.boots.visible = !opt.bare; ch.meshes.bare.visible = opt.bare; street.rain.visible = opt.rain; shared.rain.value = opt.rain ? 1 : 0; for (const k of ['coat', 'rain']) $('o-' + k).setAttribute('aria-pressed', opt[k]); $('o-boots').setAttribute('aria-pressed', !opt.bare); }
function toggle(k) { opt[k] = !opt[k]; apply(); }
$('o-coat').addEventListener('click', () => toggle('coat')); $('o-boots').addEventListener('click', () => toggle('bare')); $('o-rain').addEventListener('click', () => toggle('rain'));
$('run').addEventListener('click', () => { runOn = !runOn; $('run').setAttribute('aria-pressed', runOn); });
$('grain').addEventListener('input', e => { grain = +e.target.value; resize(); });

// ---------- loop ----------
const street = createStreet(scene, shared); const pos = new THREE.Vector3(), vel = new THREE.Vector3(), want = new THREE.Vector3(), wind = new THREE.Vector3(), tmp = new THREE.Vector3(); let speed = 0, turn = 0, liftY = .032, auto = 0;
function step(dt) {
  shared.time.value += dt; let ix = stick.x, iy = -stick.y; if (keys.has('KeyD') || keys.has('ArrowRight')) ix++; if (keys.has('KeyA') || keys.has('ArrowLeft')) ix--; if (keys.has('KeyW') || keys.has('ArrowUp')) iy++; if (keys.has('KeyS') || keys.has('ArrowDown')) iy--; if (extra) [ix, iy] = extra;
  const l = Math.hypot(ix, iy), mag = Math.min(1, l), run = runOn || keys.has('ShiftLeft') || keys.has('ShiftRight'); if (mag > .05) $('hint').classList.add('gone');
  const top = mag < .05 ? 0 : run ? 3.3 * Math.max(.75, mag) : 1.25 * Math.max(.55, mag); const s = Math.sin(cam.yaw), c = Math.cos(cam.yaw); if (l > .05) want.set((ix * c - iy * s) / l, 0, (-ix * s - iy * c) / l);
  speed += (top - speed) * ease(dt, top > speed ? 4.5 : 6.5); if (speed < .02) speed = 0; let d = 0; if (mag > .05) { d = Math.atan2(want.x, want.z) - heading; d = Math.atan2(Math.sin(d), Math.cos(d)); heading += d * ease(dt, 7); } turn += (clamp(d, -1, 1) - turn) * ease(dt, 6);
  vel.set(Math.sin(heading), 0, Math.cos(heading)).multiplyScalar(speed * Math.max(.25, Math.cos(d))); pos.addScaledVector(vel, dt); const r = Math.hypot(pos.x, pos.z); if (r > RADIUS) pos.multiplyScalar(RADIUS / r); for (const p of shared.lamps.value) { const dx = pos.x - p.x, dz = pos.z - p.z, q = Math.hypot(dx, dz); if (q < .42) { pos.x = p.x + dx / q * .42; pos.z = p.z + dz / q * .42; } }
  liftY += ((opt.bare ? 0 : .032) - liftY) * ease(dt, 20); ch.root.position.set(pos.x, liftY, pos.z); ch.root.rotation.y = heading; const t = shared.time.value; wind.set(Math.sin(t * .7) * 1.0 + Math.sin(t * 1.9) * .5 + .5, 0, Math.cos(t * .5) * .8); if (calm) wind.set(0, 0, 0);
  // motion first, then cloth reacts to where the body really is
  mo.update(dt, speed * Math.max(.25, Math.cos(d)), camera.position, turn, wind); mo.cloth(dt, wind); mo.hair(dt);
  // camera
  ch.root.updateMatrixWorld(true); const g = tmp.set(pos.x, 0, pos.z); const f = cam.focus; if (f === 'corpo') cam.tH = .84 + liftY; else if (f === 'rosto') { g.copy(ch.B.head.getWorldPosition(tmp)); cam.tH = g.y + .035; } else if (f === 'maos') { g.copy(ch.B['finger3-1.R'].getWorldPosition(tmp)); cam.tH = g.y + .02; g.x = g.x * .8 + pos.x * .2; g.z = g.z * .8 + pos.z * .2; } else if (f === 'pes') { cam.tH = opt.bare ? .10 : .15; g.x += Math.sin(heading) * .10; g.z += Math.cos(heading) * .10; }
  const k = ease(dt, 9), kf = ease(dt, speed > .1 ? 14 : 8); cam.yaw += (cam.tYaw - cam.yaw) * k; cam.pitch += (cam.tPitch - cam.pitch) * k; cam.dist += (cam.tDist - cam.dist) * ease(dt, 6); cam.at.x += vel.x * dt * .9; cam.at.z += vel.z * dt * .9; cam.at.x += (g.x - cam.at.x) * kf; cam.at.z += (g.z - cam.at.z) * kf; cam.at.y += (cam.tH - cam.at.y) * ease(dt, 7);
  // the control bar covers the lower part of small screens: raise the subject a little
  const cp = Math.cos(cam.pitch); camera.position.set(cam.at.x + Math.sin(cam.yaw) * cp * cam.dist, Math.max(.05, cam.at.y + Math.sin(cam.pitch) * cam.dist), cam.at.z + Math.cos(cam.yaw) * cp * cam.dist); const off = camera.aspect < .8 ? cam.dist * .045 : cam.dist * .012; camera.lookAt(cam.at.x, cam.at.y - off, cam.at.z); shared.focus.value.copy(cam.at);
  sun.target.position.set(pos.x, .8, pos.z); sun.position.copy(sun.target.position).addScaledVector(shared.keyDir.value, 4.5);
  // eyes follow the bones; nothing else to do
}
let last = 0; function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; step(dt); ink.render(scene, camera); }

(async () => {
  try {
    ch = await loadCharacter(shared); scene.add(ch.root); mo = createMotion(ch); apply(); focusOn('corpo'); cam.yaw = cam.tYaw; cam.dist = cam.tDist; for (let i = 0; i < 40; i++) step(1 / 60); $('load').classList.add('gone'); setTimeout(() => $('hint').classList.add('gone'), 9000);
    window.__p = { step, render: () => ink.render(scene, camera), cam, opt, apply, focusOn, ch, mo, ink, shared, pos, drive: v => { extra = v; }, setRun: v => { runOn = v; }, face: h => { heading = h; }, grain: v => { grain = v; resize(); }, get heading() { return heading; } };
    if (!params.has('still')) requestAnimationFrame(loop);
  } catch (e) { console.error(e); $('load').textContent = 'Não consegui montar a personagem neste navegador. Tente atualizar o navegador ou abrir em outro.'; }
})();
