import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildWorld, groundH, WATER, HX, HZ } from './world.js';
import { createWeather, ORDER, PRESETS } from './weather.js';
import { clamp, lerp } from './util.js';

const host = document.getElementById('app');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// ?still: no animation loop; frames are advanced by window.__bosque.step() (used for automated screenshots)
const STILL = new URLSearchParams(location.search).has('still');

// ---------- renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
renderer.setPixelRatio(pixelRatio);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xcfe3ea, 0.03);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;

const camera = new THREE.PerspectiveCamera(50, 1, 0.03, 80);
const HOME = { pos: new THREE.Vector3(0.35, 1.35, 3.05), target: new THREE.Vector3(-0.18, 0.85, -0.05) };
camera.position.copy(HOME.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(HOME.target);
controls.enableDamping = true; controls.dampingFactor = 0.07;
controls.enablePan = false;
controls.minDistance = 0.7; controls.maxDistance = 9;
controls.minPolarAngle = 0.2; controls.maxPolarAngle = 1.5;
controls.rotateSpeed = 0.55; controls.zoomSpeed = 0.9;
controls.autoRotate = !reduce; controls.autoRotateSpeed = 0.2;
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
let idleTimer;
controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(idleTimer); hideHint(); });
controls.addEventListener('end', () => { clearTimeout(idleTimer); if (!reduce) idleTimer = setTimeout(() => { controls.autoRotate = true; }, 10000); });

// ---------- lights ----------
const hemi = new THREE.HemisphereLight(0xcfe3ea, 0x2a2a1c, 0.5); scene.add(hemi);
const SUN_DIR = new THREE.Vector3(-0.45, 0.8, 0.4).normalize();
const sun = new THREE.DirectionalLight(0xfff0d6, 3.2);
sun.position.copy(SUN_DIR).multiplyScalar(6); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 14 });
scene.add(sun, sun.target);
const moon = new THREE.DirectionalLight(0x9db4ff, 0); moon.position.set(3, 5, 2); scene.add(moon);
const fireflyLights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xd8f28a, 0, 1.2, 2); scene.add(l); return l; });

const maxAniso = renderer.capabilities.getMaxAnisotropy();
const W = buildWorld(scene, Math.min(8, maxAniso));
const weather = createWeather(scene, W);

new THREE.TextureLoader().load('./waternormals.jpg', t => {
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 3);
  W.waterMat.normalMap = t; W.waterMat.normalScale.set(0.15, 0.15); W.waterMat.needsUpdate = true;
});

// ---------- post ----------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.25, 0.5, 0.9);
composer.addPass(bloom);
composer.addPass(new OutputPass());

function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false); composer.setPixelRatio(pixelRatio); composer.setSize(w, h);
  camera.aspect = w / h; camera.fov = w / h < 0.75 ? 52 : 40; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(host); resize();

// ---------- state + HUD ----------
const S = { hum: 62, lux: 85, har: 74, night: 0, nightTarget: 0, prune: false };
const el = id => document.getElementById(id);
let toastTimer;
function toast(msg) { const t = el('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2800); }
function hud() {
  [['Hum', S.hum], ['Lux', S.lux], ['Har', S.har]].forEach(([id, v]) => { el('m' + id).style.width = v + '%'; el('v' + id).textContent = Math.round(v); });
  el('when').textContent = (S.nightTarget ? 'Noite' : 'Manhã') + ' · dia 12';
  const p = PRESETS[weather.name]; el('wxLabel').textContent = p.label; el('wxIcon').setAttribute('href', '#i-' + p.icon);
}
function hideHint() { el('hint').classList.add('gone'); }
setTimeout(hideHint, 7000);

const WEATHER_MSG = {
  sol: 'O sol voltou. As folhas aproveitam a luz.', nublado: 'Nuvens chegando. O ar fica mais fresco.',
  chuva: 'Começou a chover. O lago agradece.', tempestade: 'Tempestade! Os bichinhos se abrigam.',
  vento: 'Ventania. Segure as folhas soltas.', neblina: 'Neblina cobrindo o bosque.',
};
let autoWeather = 70;
function setWeather(n, announce = true) { weather.set(n); autoWeather = 70 + Math.random() * 50; if (announce) toast(WEATHER_MSG[n]); hud(); }

el('tWater').addEventListener('click', () => {
  weather.water(new THREE.Vector3(-0.35, 1.9, -0.1));
  S.hum = clamp(S.hum + 12, 0, 100); S.har = clamp(S.har + 1, 0, 100);
  toast(S.hum > 92 ? 'A terra já está encharcada.' : 'Regado. O musgo brilha de novo.');
});
el('tPrune').addEventListener('click', e => {
  S.prune = !S.prune; e.currentTarget.setAttribute('aria-pressed', S.prune); host.classList.toggle('pruning', S.prune);
  toast(S.prune ? 'Toque nas copas do bonsai para podar.' : 'Tesoura guardada.');
});
el('tWeather').addEventListener('click', () => setWeather(ORDER[(ORDER.indexOf(weather.name) + 1) % ORDER.length]));
el('tLight').addEventListener('click', e => {
  S.nightTarget = S.nightTarget ? 0 : 1; e.currentTarget.setAttribute('aria-pressed', !!S.nightTarget);
  el('lightLabel').textContent = S.nightTarget ? 'Dia' : 'Noite';
  toast(S.nightTarget ? 'Anoiteceu. A lanterna acendeu.' : 'Bom dia.');
});
const sheet = el('sheet');
const setSheet = open => { sheet.classList.toggle('open', open); el('tLife').setAttribute('aria-expanded', open); };
el('tLife').addEventListener('click', () => setSheet(!sheet.classList.contains('open')));
el('closeSheet').addEventListener('click', () => setSheet(false));
let flyTo = null;
el('tReset').addEventListener('click', () => { flyTo = { pos: HOME.pos.clone(), target: HOME.target.clone(), t: 0 }; });

// ---------- taps (distinguished from drags) ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let down = null;
renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
renderer.domElement.addEventListener('pointerup', e => {
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
  if (moved > 8 || dt > 400) return;
  if (sheet.classList.contains('open')) { setSheet(false); return; }
  const r = renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  if (ray.intersectObject(W.frog.group, true)[0]) { W.frog.hop = 0.75; S.har = clamp(S.har + 1, 0, 100); toast('A rã-musgo pulou. Ela está contente.'); return; }
  if (S.prune) { const hit = ray.intersectObjects(W.prunable, false)[0]; if (hit) { prune(hit.object.userData.pad, hit.point); return; } }
  const water = ray.intersectObject(W.waterSurface)[0];
  const land = ray.intersectObjects([W.terrain, ...W.rocks], false)[0];
  if (water && (!land || water.distance < land.distance)) { W.rings.slice(0, 3).forEach((rr, i) => { rr.t = i * 0.25; rr.size = 1.6; rr.m.position.set(water.point.x, WATER + 0.002, water.point.z); rr.m.visible = true; }); W.fish.forEach(f => { f.dir *= -1; }); toast('Os peixes se espalham.'); return; }
  if (land) flyTo = { pos: camera.position.clone().lerp(land.point, 0.5), target: land.point.clone(), t: 0 };
});

function prune(pad, point) {
  const local = pad.group.worldToLocal(point.clone()); const m4 = new THREE.Matrix4(); let n = 0;
  pad.positions.forEach((p, i) => { if (n < 90 && !pad.removed.has(i) && p.distanceTo(local) < 0.09) { pad.removed.add(i); pad.inst.getMatrixAt(i, m4); m4.scale(new THREE.Vector3(0, 0, 0)); pad.inst.setMatrixAt(i, m4); n++; } });
  pad.inst.instanceMatrix.needsUpdate = true;
  dropLeaves(point, 14, false);
  S.har = clamp(S.har + 2, 0, 100);
  toast(n ? 'Podado. O bonsai ganha forma.' : 'Esse galho já está bem podado.');
}
function dropLeaves(at, count, gust) {
  let spawned = 0;
  for (const f of W.falling) { if (f.alive || spawned >= count) continue; f.alive = true; f.m.visible = true; f.m.position.copy(at).add(new THREE.Vector3((Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.1)); f.v.set((Math.random() - 0.5) * 0.08 + (gust ? 0.5 : 0), 0.02, (Math.random() - 0.5) * 0.08); f.spin.set(Math.random() * 5, Math.random() * 5, Math.random() * 5); spawned++; }
}

// ---------- loop ----------
const clock = new THREE.Clock(); let t = 0, hudT = 0, perfT = 0, perfN = 0;
const ffPos = W.fliesPts.geometry.attributes.position;
function frame(fixedDt) {
  const dt = fixedDt ?? Math.min(0.05, clock.getDelta()); t += dt;
  S.night += (S.nightTarget - S.night) * Math.min(1, dt * 0.8);
  const n = S.night, d = 1 - n;
  const wx = weather.update(dt, t, n);

  // automatic weather changes
  autoWeather -= dt; if (autoWeather < 0) { const options = ORDER.filter(o => o !== weather.name); setWeather(options[(Math.random() * options.length) | 0]); }

  // meters respond to the weather
  S.hum = clamp(S.hum + (wx.rain * 2.2 - wx.sun * 0.35 * d - 0.1) * dt, 15, 100);
  S.lux = clamp(lerp(S.lux, 100 * wx.sun * d, dt * 0.5), 0, 100);

  // light
  sun.intensity = 3.2 * wx.sun * d; sun.color.setRGB(1, lerp(0.92, 0.97, wx.cloud), lerp(0.82, 0.95, wx.cloud));
  moon.intensity = 0.45 * n * (1 - wx.cloud * 0.6);
  hemi.color.copy(weather.out.hor); hemi.intensity = (0.45 + 0.35 * wx.cloud) * (1 - n * 0.75);
  scene.environmentIntensity = 0.35 * (1 - 0.75 * n) * (0.7 + 0.3 * wx.sun);
  scene.fog.color.copy(weather.out.hor).lerp(new THREE.Color('#dfe6e2'), wx.fog * 1.5 * d); scene.fog.density = wx.fog * (1 + n * 0.3);
  renderer.toneMappingExposure = lerp(1.0, 1.25, wx.cloud * d);
  bloom.strength = lerp(0.22, 0.9, n); bloom.threshold = lerp(0.92, 0.3, n);
  W.mushMat.emissiveIntensity = n * (1.4 + 0.3 * Math.sin(t * 1.3));
  W.lantern.mat.emissiveIntensity = n * 3.2 * (0.9 + 0.1 * Math.sin(t * 9)); W.lantern.light.intensity = n * 0.7;

  // water
  if (W.waterMat.normalMap) W.waterMat.normalMap.offset.set(t * (0.01 + wx.wind * 0.04), t * 0.006);
  W.waterfallTex.offset.y = (t * 1.3) % 1;
  W.shrimp.forEach((s, i) => { const a = s.a + t * s.sp; const x = Math.sin(a) * 1.2, z = 0.75 + Math.cos(a * 1.3) * 0.22; s.m.position.set(x, Math.max(groundH(x, z) + 0.01, WATER - 0.06), z); s.m.rotation.y = -a; });
  W.fish.forEach(f => { f.a += dt * f.sp * f.dir; const a = f.a; const x = Math.sin(a) * 1.35, z = 0.72 + Math.cos(a * 2) * 0.2; const y = WATER - 0.03 + Math.sin(t * 2 + a) * 0.006; const nx = Math.sin(a + 0.05 * f.dir) * 1.35, nz = 0.72 + Math.cos((a + 0.05 * f.dir) * 2) * 0.2; f.g.position.set(x, y, z); f.g.rotation.y = Math.atan2(-(nz - z), nx - x); f.tail.rotation.y = Math.sin(t * 12 + a) * 0.4; });

  // frog: hides under the rain, hops when tapped
  const fr = W.frog; fr.hop = Math.max(0, fr.hop - dt); const hp = fr.hop > 0 ? Math.sin((1 - fr.hop / 0.75) * Math.PI) : 0;
  fr.group.position.y = fr.base.y + hp * 0.12; fr.group.rotation.y = 0.3 + hp * 1.2; fr.body.scale.y = 0.68 + Math.sin(t * (3 + wx.rain * 3)) * 0.02;

  // butterflies (sunny days), fireflies (dry nights)
  W.butterflies.forEach((b, i) => {
    const show = d * clamp(wx.sun * 1.4 - wx.rain * 2 - Math.max(0, wx.wind - 0.6) * 2, 0, 1); b.g.visible = show > 0.1;
    const ba = t * 0.3 + b.ph; b.g.position.set(Math.sin(ba) * 1.0 - 0.1, 0.9 + Math.sin(ba * 1.7) * 0.3 + Math.sin(t * 5 + i) * 0.015, Math.cos(ba * 0.8) * 0.5); b.g.rotation.y = -ba + Math.PI / 2;
    const flap = Math.sin(t * 16 + i) * 1.0; b.l.rotation.y = flap; b.r.rotation.y = -flap;
  });
  const fly = n * clamp(1 - wx.rain * 2, 0, 1); W.fliesMat.opacity = fly;
  W.flies.forEach((f, i) => { const x = f.x + Math.sin(t * f.sp + f.ph) * 0.15, y = f.y + Math.sin(t * f.sp * 0.7 + f.ph * 2) * 0.12, z = f.z + Math.cos(t * f.sp * 0.9 + f.ph) * 0.15; ffPos.setXYZ(i, x, y, z); if (i < 3) { fireflyLights[i].position.set(x, y, z); fireflyLights[i].intensity = fly * 0.4 * (0.5 + 0.5 * Math.sin(t * 1.8 + f.ph * 3)); } });
  ffPos.needsUpdate = true;

  // mist hugging the water and moss
  W.mist.forEach(m => { m.s.position.x = m.base.x + Math.sin(t * (0.05 + wx.wind * 0.3) + m.ph) * 0.3; m.s.position.y = m.base.y + Math.sin(t * 0.1 + m.ph) * 0.04; m.s.material.opacity = (0.02 + wx.fog * 0.5 + S.hum / 100 * 0.03) * (0.7 + 0.3 * Math.sin(t * 0.3 + m.ph)) * (1 - wx.wind * 0.6); });

  // leaves blown by strong wind
  if (wx.wind > 0.6 && Math.random() < dt * wx.wind * 3) { const p = W.pads[(Math.random() * W.pads.length) | 0]; dropLeaves(p.group.position, 2, true); }
  W.falling.forEach(f => { if (!f.alive) return; f.v.y = Math.max(f.v.y - dt * 0.25, -0.2); f.v.x += wx.wind * dt * 0.6; f.m.position.addScaledVector(f.v, dt); f.m.position.x += Math.sin(t * 3 + f.spin.x) * dt * 0.05; f.m.rotation.x += f.spin.x * dt; f.m.rotation.y += f.spin.y * dt; const p = f.m.position; const floor = Math.abs(p.x) < HX && Math.abs(p.z) < HZ ? Math.max(groundH(p.x, p.z), WATER) : -0.55; if (p.y < floor + 0.003 || p.x > 4) { f.alive = false; f.m.visible = false; } });

  // camera fly-to
  if (flyTo) { flyTo.t = Math.min(1, flyTo.t + dt * 1.2); const e = 1 - Math.pow(1 - flyTo.t, 3); camera.position.lerp(flyTo.pos, e * 0.12); controls.target.lerp(flyTo.target, e * 0.12); if (flyTo.t >= 1) flyTo = null; }

  controls.update(dt);
  composer.render();

  // adaptive quality: drop resolution if the phone struggles
  perfT += dt; perfN++;
  if (!STILL && perfT > 2.5) { const fps = perfN / perfT; if (fps < 32 && pixelRatio > 1) { pixelRatio = Math.max(1, pixelRatio - 0.25); renderer.setPixelRatio(pixelRatio); resize(); } perfT = 0; perfN = 0; }
  hudT += dt; if (hudT > 0.25) { hud(); hudT = 0; }
  if (!STILL) requestAnimationFrame(() => frame());
}
hud(); frame(STILL ? 0.016 : undefined);
window.__bosque = { S, camera, controls, weather, setWeather, step: (n = 1, dt = 0.05) => { for (let i = 0; i < n; i++) frame(dt); } };
