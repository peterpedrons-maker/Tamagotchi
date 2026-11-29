import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildWorld, groundH, WATER } from './world.js';
import { clamp, lerp } from './util.js';

const host = document.getElementById('app');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const DAY_BG = new THREE.Color('#121a16'), NIGHT_BG = new THREE.Color('#05080d');
scene.background = DAY_BG.clone();
scene.fog = new THREE.Fog(scene.background, 5, 13);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.4;

const camera = new THREE.PerspectiveCamera(48, 1, 0.02, 40);
camera.position.set(0.15, 1.0, 2.15);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.72, 0);
controls.enableDamping = true; controls.dampingFactor = 0.07;
controls.enablePan = false;
controls.minDistance = 0.9; controls.maxDistance = 5.2;
controls.minPolarAngle = 0.25; controls.maxPolarAngle = 1.62;
controls.rotateSpeed = 0.55; controls.zoomSpeed = 0.9;
controls.autoRotate = !reduce; controls.autoRotateSpeed = 0.25;
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
let idleTimer;
controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(idleTimer); hideHint(); });
controls.addEventListener('end', () => { clearTimeout(idleTimer); if (!reduce) idleTimer = setTimeout(() => { controls.autoRotate = true; }, 9000); });

// ---------- lights ----------
const hemi = new THREE.HemisphereLight(0xe2ecd8, 0x18200f, 0.3); scene.add(hemi);
const lamp = new THREE.SpotLight(0xfff2da, 26, 6, 0.62, 0.85, 1.6);
lamp.position.set(0, 2.2, 0.05); lamp.target.position.set(0, 0.3, 0.05);
lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0004; lamp.shadow.normalBias = 0.02; lamp.shadow.camera.near = 0.3; lamp.shadow.camera.far = 3.5; lamp.shadow.radius = 4;
scene.add(lamp, lamp.target);
const fill = new THREE.DirectionalLight(0xcfe0ff, 0.35); fill.position.set(-2, 2.5, 3); scene.add(fill);
const moon = new THREE.DirectionalLight(0x7f9de0, 0); moon.position.set(1.5, 3, 1); scene.add(moon);
const fireflyLights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xd8f28a, 0, 0.9, 2); scene.add(l); return l; });

const maxAniso = renderer.capabilities.getMaxAnisotropy();
const W = buildWorld(scene, Math.min(8, maxAniso));

new THREE.TextureLoader().load('./waternormals.jpg', t => {
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
  W.waterMat.normalMap = t; W.waterMat.normalScale.set(0.18, 0.18); W.waterMat.needsUpdate = true;
});

// ---------- post ----------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.55, 0.88);
composer.addPass(bloom);
composer.addPass(new OutputPass());

function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false); composer.setSize(w, h); composer.setPixelRatio(renderer.getPixelRatio());
  camera.aspect = w / h;
  camera.fov = w / h < 0.75 ? 52 : 42;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(host); resize();

// ---------- state + HUD ----------
const S = { hum: 68, lux: 80, har: 74, night: 0, nightTarget: 0, prune: false };
const el = id => document.getElementById(id);
let toastTimer;
function toast(msg) { const t = el('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }
function hud() {
  [['Hum', S.hum], ['Lux', S.lux], ['Har', S.har]].forEach(([id, v]) => { el('m' + id).style.width = v + '%'; el('v' + id).textContent = Math.round(v); });
  el('when').textContent = (S.nightTarget ? 'Noite' : 'Manhã') + ' · dia 12';
}
function hideHint() { el('hint').classList.add('gone'); }
setTimeout(hideHint, 7000);

el('tSpray').addEventListener('click', () => {
  W.mist.forEach((m, i) => { if (i % 2 === 0) { m.life = 0; m.s.position.set((Math.random() - 0.5) * 1.2, 1.45 + Math.random() * 0.2, (Math.random() - 0.5) * 1.0); } });
  S.hum = clamp(S.hum + 14, 0, 100); S.har = clamp(S.har + 1, 0, 100);
  toast(S.hum > 90 ? 'O musgo está encharcado. Espere um pouco.' : 'Névoa fresca. O musgo agradece.');
});
el('tPrune').addEventListener('click', e => {
  S.prune = !S.prune; e.currentTarget.setAttribute('aria-pressed', S.prune); host.classList.toggle('pruning', S.prune);
  toast(S.prune ? 'Toque nas copas do bonsai para podar.' : 'Tesoura guardada.');
});
el('tLight').addEventListener('click', e => {
  S.nightTarget = S.nightTarget ? 0 : 1; e.currentTarget.setAttribute('aria-pressed', !!S.nightTarget);
  el('lightLabel').textContent = S.nightTarget ? 'Dia' : 'Noite';
  toast(S.nightTarget ? 'Anoiteceu. Os vaga-lumes acordaram.' : 'Bom dia. A borboleta voltou.');
});
const sheet = el('sheet');
const setSheet = open => { sheet.classList.toggle('open', open); el('tLife').setAttribute('aria-expanded', open); };
el('tLife').addEventListener('click', () => setSheet(!sheet.classList.contains('open')));
el('closeSheet').addEventListener('click', () => setSheet(false));
el('tReset').addEventListener('click', () => { flyTo = { pos: new THREE.Vector3(0.15, 1.0, 2.15), target: new THREE.Vector3(0, 0.72, 0), t: 0 }; });

// ---------- taps (distinguished from drags) ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let down = null, flyTo = null;
renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
renderer.domElement.addEventListener('pointerup', e => {
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
  if (moved > 8 || dt > 400) return;
  if (sheet.classList.contains('open')) { setSheet(false); return; }
  const r = renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const frogHit = ray.intersectObject(W.frog.group, true)[0];
  if (frogHit) { W.frog.hop = 0.75; S.har = clamp(S.har + 1, 0, 100); toast('A rã-musgo pulou. Ela está contente.'); return; }
  if (S.prune) {
    const hit = ray.intersectObjects(W.prunable, false)[0];
    if (hit) { prune(hit.object.userData.pad, hit.point); return; }
  }
  const water = ray.intersectObject(W.waterSurface)[0];
  if (water) { ripple = { p: water.point.clone(), t: 0 }; W.fish.forEach(f => { f.sp *= -1; }); toast('Os peixinhos se espalham.'); return; }
  const any = ray.intersectObjects([W.terrain, ...W.rocks], false)[0];
  if (any) { flyTo = { pos: camera.position.clone().lerp(any.point, 0.45), target: any.point.clone(), t: 0 }; }
});
let ripple = null;

function prune(pad, point) {
  const local = pad.group.worldToLocal(point.clone()); const m4 = new THREE.Matrix4(); let n = 0;
  pad.positions.forEach((p, i) => { if (n < 70 && !pad.removed.has(i) && p.distanceTo(local) < 0.075) { pad.removed.add(i); pad.inst.getMatrixAt(i, m4); m4.scale(new THREE.Vector3(0, 0, 0)); pad.inst.setMatrixAt(i, m4); n++; } });
  pad.inst.instanceMatrix.needsUpdate = true;
  let spawned = 0;
  for (const f of W.falling) { if (f.alive || spawned > 12) continue; f.alive = true; f.m.visible = true; f.m.position.copy(point).add(new THREE.Vector3((Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.04, (Math.random() - 0.5) * 0.06)); f.v.set((Math.random() - 0.5) * 0.08, 0.02, (Math.random() - 0.5) * 0.08); f.spin.set(Math.random() * 4, Math.random() * 4, Math.random() * 4); spawned++; }
  S.har = clamp(S.har + 2, 0, 100);
  toast(n ? 'Podado. O bonsai ganha forma.' : 'Esse galho já está bem podado.');
}

// ---------- loop ----------
const clock = new THREE.Clock(); let t = 0, hudT = 0;
const ffPos = W.fliesPts.geometry.attributes.position;
function frame() {
  const dt = Math.min(0.05, clock.getDelta()); t += dt;
  S.night += (S.nightTarget - S.night) * Math.min(1, dt * 1.2);
  S.hum = clamp(S.hum - dt * 0.35, 20, 100); S.lux = clamp(80 - S.night * 55, 0, 100);
  const n = S.night, d = 1 - n;

  // lighting
  lamp.intensity = lerp(26, 1.2, n); lamp.color.setHSL(lerp(0.11, 0.6, n), lerp(0.5, 0.4, n), 0.9);
  hemi.intensity = lerp(0.3, 0.1, n); hemi.color.set(d > 0.5 ? 0xe2ecd8 : 0x7f93c8);
  fill.intensity = lerp(0.35, 0.05, n); moon.intensity = lerp(0, 0.5, n);
  scene.environmentIntensity = lerp(0.4, 0.1, n);
  scene.background.copy(DAY_BG).lerp(NIGHT_BG, n); scene.fog.color.copy(scene.background);
  W.lampGlow.material.emissiveIntensity = lerp(4, 0.15, n);
  W.rays.opacity = 0.07 * d;
  bloom.strength = lerp(0.32, 0.95, n); bloom.threshold = lerp(0.88, 0.35, n);
  W.mushMat.emissiveIntensity = n * (1.4 + 0.3 * Math.sin(t * 1.3));

  // foliage sway
  W.pads.forEach(p => { p.group.rotation.z = Math.sin(t * 0.7 + p.phase) * p.amp * (reduce ? 0 : 1); p.group.rotation.x = Math.sin(t * 0.55 + p.phase * 1.7) * p.amp * 0.6 * (reduce ? 0 : 1); });
  W.swayers.forEach(s => { s.obj.rotation.z = Math.sin(t * 0.9 + s.phase) * s.amp * (reduce ? 0 : 1); });

  // water
  if (W.waterMat.normalMap) { W.waterMat.normalMap.offset.set(t * 0.012, t * 0.008); }
  W.waterfallTex.offset.y = (t * 1.2) % 1;
  W.shrimp.forEach(s => { const a = s.a + t * s.sp; const x = Math.sin(a) * s.r * 0.9, z = 0.42 + Math.cos(a * 0.7) * 0.28; const y = Math.max(groundH(x, z) + 0.012, s.y); s.m.position.set(x, Math.min(y, WATER - 0.02), z); s.m.rotation.y = -a + Math.PI / 2; });
  W.fish.forEach(f => { const a = f.a + t * f.sp; const x = Math.sin(a) * f.r, z = 0.45 + Math.cos(a) * 0.24; f.g.position.set(x, f.y + Math.sin(t * 2 + f.a) * 0.01, z); const dx = Math.cos(a) * f.r * f.sp, dz = -Math.sin(a) * 0.24 * f.sp; f.g.rotation.y = Math.atan2(-dz, dx); f.g.children[1].rotation.y = Math.sin(t * 12 + f.a) * 0.4; });
  if (ripple) { ripple.t += dt; if (ripple.t > 1.2) ripple = null; }
  if (W.waterMat.normalMap) W.waterMat.normalScale.setScalar(0.18 + (ripple ? 0.5 * (1 - ripple.t / 1.2) : 0));

  // frog
  const fr = W.frog; fr.hop = Math.max(0, fr.hop - dt); const hp = fr.hop > 0 ? Math.sin((1 - fr.hop / 0.75) * Math.PI) : 0;
  fr.group.position.y = fr.base.y + hp * 0.09; fr.group.rotation.y = 0.5 + hp * 1.2; fr.body.scale.y = 0.68 + Math.sin(t * 3) * 0.02;

  // butterfly (day) / fireflies (night)
  const b = W.butterfly; const ba = t * 0.35; b.g.visible = d > 0.05;
  b.g.position.set(Math.sin(ba) * 0.45 + 0.1, 0.95 + Math.sin(ba * 1.7) * 0.18 + Math.sin(t * 5) * 0.01, Math.cos(ba * 0.8) * 0.3 + 0.05); b.g.rotation.y = -ba + Math.PI / 2;
  const flap = Math.sin(t * 16) * 1.0; b.l.rotation.y = flap; b.r.rotation.y = -flap;
  W.fliesMat.opacity = n;
  W.flies.forEach((f, i) => { const x = f.x + Math.sin(t * f.sp + f.ph) * 0.12, y = f.y + Math.sin(t * f.sp * 0.7 + f.ph * 2) * 0.1, z = f.z + Math.cos(t * f.sp * 0.9 + f.ph) * 0.12; ffPos.setXYZ(i, x, y, z); if (i < 3) { fireflyLights[i].position.set(x, y, z); fireflyLights[i].intensity = n * 0.35 * (0.5 + 0.5 * Math.sin(t * 1.8 + f.ph * 3)); } });
  ffPos.needsUpdate = true; W.fliesMat.size = 0.05 + 0.015 * Math.sin(t * 2);

  // mist
  W.mist.forEach(m => {
    if (m.life >= 0) { m.life += dt; const k = m.life / 6; m.s.material.opacity = 0.22 * Math.sin(Math.PI * Math.min(1, k)); m.s.position.y -= dt * 0.08; m.s.scale.setScalar(0.6 + k * 0.8); if (k >= 1) { m.life = -1; m.s.position.copy(m.base); } }
    else { m.s.position.x = m.base.x + Math.sin(t * 0.08 + m.ph) * 0.15; m.s.position.y = m.base.y + Math.sin(t * 0.11 + m.ph) * 0.05; m.s.material.opacity = m.a * (0.6 + 0.4 * S.hum / 100) * (0.75 + 0.25 * Math.sin(t * 0.3 + m.ph)); }
  });

  // falling leaves
  W.falling.forEach(f => { if (!f.alive) return; f.v.y -= dt * 0.25; f.v.y = Math.max(f.v.y, -0.18); f.m.position.addScaledVector(f.v, dt); f.m.position.x += Math.sin(t * 3 + f.spin.x) * dt * 0.05; f.m.rotation.x += f.spin.x * dt; f.m.rotation.y += f.spin.y * dt; if (f.m.position.y < groundH(f.m.position.x, f.m.position.z) + 0.005) { f.alive = false; f.m.visible = false; } });

  // camera fly-to (tap on the scene)
  if (flyTo) { flyTo.t = Math.min(1, flyTo.t + dt * 1.2); const e = 1 - Math.pow(1 - flyTo.t, 3); camera.position.lerp(flyTo.pos, e * 0.12); controls.target.lerp(flyTo.target, e * 0.12); if (flyTo.t >= 1) flyTo = null; }

  controls.update(dt);
  composer.render();
  hudT += dt; if (hudT > 0.25) { hud(); hudT = 0; }
  requestAnimationFrame(frame);
}
hud(); frame();
window.__bosque = { S, camera, controls };
