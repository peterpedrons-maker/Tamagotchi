import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';
import { createFlora } from './flora.js';
import { buildWorld, groundH, onLand, WATER, HX, HZ } from './world.js';
import { buildBonsai } from './bonsai.js';
import { createWeather, PRESETS } from './weather.js';
import { generateWorld, drawMap } from './mapgen.js';
import { BIOMES, SPECIES, COMPANIONS, ANIMALS, PLANTS, STAGES, stageOf, DAY_SECONDS, loadOptions, saveOptions, loadSave, writeSave, clearSave, newGame, pickWeather, simulate, plantCounts } from './game.js';
import { clamp, lerp } from './util.js';

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STILL = new URLSearchParams(location.search).has('still');
const opts = loadOptions();
const QUALITY = { baixa: { pr: 1, density: 0.5, tilt: 0, bloom: false, shadow: 1024 }, media: { pr: 1.5, density: 0.8, tilt: 1.4, bloom: true, shadow: 2048 }, alta: { pr: 2, density: 1, tilt: 2, bloom: true, shadow: 2048 } };
const Q = () => QUALITY[opts.quality] || QUALITY.media;

// ---------- renderer, camera, post ----------
const host = $('app');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
let pixelRatio = Math.min(window.devicePixelRatio || 1, Q().pr);
renderer.setPixelRatio(pixelRatio);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);
const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xcfe3ea, 0.03);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(50, 1, 0.03, 80);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.dampingFactor = 0.07; controls.enablePan = false;
controls.minDistance = 0.45; controls.maxDistance = 9; controls.minPolarAngle = 0.2; controls.maxPolarAngle = 1.5;
controls.rotateSpeed = 0.55; controls.zoomSpeed = 0.9; controls.autoRotateSpeed = 0.2;
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
let idleTimer;
controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(idleTimer); $('hint').classList.add('gone'); });
controls.addEventListener('end', () => { clearTimeout(idleTimer); if (!reduce) idleTimer = setTimeout(() => { controls.autoRotate = true; }, 12000); });

const hemi = new THREE.HemisphereLight(0xcfe3ea, 0x2a2a1c, 0.5); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d6, 3.2); sun.castShadow = true;
sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 14 });
sun.shadow.mapSize.set(Q().shadow, Q().shadow);
scene.add(sun, sun.target);
const moon = new THREE.DirectionalLight(0x9db4ff, 0); moon.position.set(3, 5, 2); scene.add(moon);
const fireflyLights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xd8f28a, 0, 1.2, 2); scene.add(l); return l; });

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.25, 0.5, 0.9); composer.addPass(bloom);
const tiltH = new ShaderPass(HorizontalTiltShiftShader), tiltV = new ShaderPass(VerticalTiltShiftShader);
composer.addPass(tiltH); composer.addPass(tiltV);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, vig: { value: 0.35 }, sat: { value: 1.08 }, warm: { value: 0.03 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vig, sat, warm; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(vec3(l), c.rgb, sat); c.rgb += vec3(warm, warm * 0.4, -warm) * l;
      vec2 d = vUv - 0.5; c.rgb *= 1.0 - vig * dot(d, d) * 1.8; gl_FragColor = c; }`,
});
composer.addPass(grade);
function applyQuality() {
  const q = Q(); pixelRatio = Math.min(window.devicePixelRatio || 1, q.pr); renderer.setPixelRatio(pixelRatio);
  bloom.enabled = q.bloom; tiltH.enabled = tiltV.enabled = q.tilt > 0; resize();
}
function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h, false); composer.setPixelRatio(pixelRatio); composer.setSize(w, h);
  camera.aspect = w / h; camera.fov = w / h < 0.75 ? 52 : 40; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(host); applyQuality();

// ---------- world lifecycle ----------
let G = null;   // { root, F, W, weather, bonsai, save, demo }
const waterTex = new THREE.TextureLoader().load('./waternormals.jpg', t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 3); });

function disposeWorld() {
  if (!G) return;
  G.root.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach(m => { Object.values(m).forEach(v => { if (v && v.isTexture && v !== waterTex) v.dispose(); }); m.dispose(); }); });
  scene.remove(G.root); G = null;
}
function buildGame(save, demo = false) {
  disposeWorld();
  const root = new THREE.Group(); scene.add(root);
  const F = createFlora(maxAniso, Q().density);
  const W = buildWorld(root, F, { seed: save.region.seed, biome: save.region.biome, maxAniso });
  W.waterMat.normalMap = waterTex; W.waterMat.normalScale.set(0.15, 0.15); W.waterMat.needsUpdate = true;
  save.plants.forEach(p => W.addPlant(p.type, p.x, p.z, p.seed));
  const weather = createWeather(root, W); weather.snap(save.weather);
  G = { root, F, W, weather, save, demo, bonsai: null };
  rebuildBonsai();
  home();
  return G;
}
function rebuildBonsai() {
  if (G.bonsai) G.bonsai.dispose();
  const s = G.save;
  G.bonsai = buildBonsai(G.root, G.F, { species: s.species, growth: s.growth, seed: s.region.seed + 7, wild: s.wild, spot: G.W.spot, snail: !!s.animals.caracol });
}
function homeView() {
  const sp = G.W.spot, H = G.bonsai ? G.bonsai.H : 0.5; const d = 1.0 + H * 1.55;
  return { target: new THREE.Vector3(sp.x, sp.y + 0.08 + H * 0.55, sp.z), pos: new THREE.Vector3(sp.x + d * 0.22, sp.y + 0.25 + H * 0.75, sp.z + d) };
}
function home() { const h = homeView(); camera.position.copy(h.pos); controls.target.copy(h.target); controls.update(); }

// ---------- screens ----------
function show(screen) { document.body.dataset.screen = screen; if (screen === 'game') { $('hint').classList.remove('gone'); setTimeout(() => $('hint').classList.add('gone'), 6000); } }
let toastTimer;
function toast(msg, long) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), long ? 5200 : 3000); }

function demoSave() {
  const s = newGame({ worldSeed: 7, region: { name: 'Bosque dos Musgos', biome: 'floresta', seed: 4321, u: 0.5, v: 0.5 }, species: 'junipero', companion: 'ra', name: 'Bosque de Vidro' });
  Object.assign(s, { growth: 0.78, hour: 16.6, weather: 'sol', animals: { ra: true, carpas: true, caracol: true, borboleta: true, vagalumes: true, camaroes: true } });
  s.plants = [{ type: 'azaleia', x: 0.1, z: 0.2, seed: 1 }, { type: 'azaleia', x: -0.7, z: 0.05, seed: 2 }, { type: 'cogumelo', x: -0.15, z: 0.12, seed: 3 }, { type: 'samambaia', x: 0.45, z: -0.25, seed: 4 }];
  return s;
}
function refreshMenu() {
  const s = loadSave(); $('btnContinue').hidden = !s;
  if (s) $('continueInfo').textContent = `${s.name} · ${stageOf(s.growth).label} · dia ${s.day}`;
}
function toMenu() {
  if (G && !G.demo) writeSave(G.save);
  const s = loadSave();
  buildGame(s ? JSON.parse(JSON.stringify(s)) : demoSave(), true);
  G.save.hour = 16.6; controls.autoRotate = !reduce;
  refreshMenu(); show('menu');
}

// Continue: catch up on the time that passed while the game was closed
function continueGame() {
  const s = loadSave(); if (!s) return;
  const hours = Math.min(72, (Date.now() - s.lastReal) / 1000 / DAY_SECONDS[opts.speed] * 24);
  const report = { rain: 0, events: [] }; const before = s.growth;
  for (let h = 0; h < Math.floor(hours); h++) {
    s.hour += 1; if (s.hour >= 24) { s.hour -= 24; s.day++; }
    s.weatherLeft -= 1; if (s.weatherLeft <= 0) { s.weather = pickWeather(s.region.biome, Math.random, s.weather); s.weatherLeft = 2 + Math.random() * 5; if (PRESETS[s.weather].rain > 0) report.rain++; }
    const night = s.hour < 6 || s.hour >= 19;
    report.events.push(...simulate(s, 1, PRESETS[s.weather], night));
  }
  buildGame(s); show('game'); controls.autoRotate = false;
  if (hours >= 1) {
    const grew = Math.round((s.growth - before) * 1000) / 10;
    const bits = [`Passaram ${Math.floor(hours)} horas no bosque.`];
    if (report.rain) bits.push(`Choveu ${report.rain}×.`); if (grew > 0) bits.push(`O bonsai cresceu ${grew}%.`);
    report.events.filter(e => e.type === 'animal').forEach(e => bits.push(`${e.label} chegou!`));
    toast(bits.join(' '), true);
  } else toast(`Bem-vindo de volta a ${s.region.name}.`);
}

// ---------- new game wizard ----------
const NG = { world: null, region: null, species: null, companion: null };
function wizardStep(step) { document.body.dataset.step = step; show('wizard'); }
function newWorld() { NG.world = generateWorld((Math.random() * 1e9) | 0); NG.region = null; $('worldTitle').textContent = NG.world.title; renderMap(); renderRegionCard(); }
let mapMarkers = [];
function renderMap() { mapMarkers = drawMap($('map'), NG.world, NG.region ? NG.region.id : -1).markers; }
const bars = w => { const max = Math.max(...Object.values(w)); return [['Sol', w.sol], ['Chuva', w.chuva + w.tempestade * 0.5], ['Vento', w.vento + w.tempestade * 0.5], ['Neblina', w.neblina]].map(([l, v]) => `<div class="cbar"><span>${l}</span><i style="--v:${Math.min(1, v / max)}"></i></div>`).join(''); };
function renderRegionCard() {
  const card = $('regionCard');
  if (!NG.region) { card.innerHTML = '<p class="muted">Toque numa região do mapa para ver como é o clima e a natureza de lá.</p>'; $('btnRegion').disabled = true; return; }
  const b = BIOMES[NG.region.biome];
  card.innerHTML = `<div class="rc-head"><b>${NG.region.name}</b><span class="tag">${b.label}</span></div><p>${b.desc}</p><div class="cbars">${bars(b.weather)}</div>`;
  $('btnRegion').disabled = false;
}
$('map').addEventListener('click', e => {
  const r = $('map').getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
  let best = null, bd = 34; mapMarkers.forEach(m => { const d = Math.hypot(m.x - x, m.y - y); if (d < bd) { bd = d; best = m.r; } });
  if (best) { NG.region = best; renderMap(); renderRegionCard(); }
});
const FIT = { junipero: ['campo', 'costa', 'montanha'], bordo: ['vale', 'floresta'], pinheiro: ['montanha', 'costa', 'campo'] };
function renderSpecies() {
  $('speciesList').innerHTML = Object.entries(SPECIES).map(([id, s]) => {
    const good = FIT[id].includes(NG.region.biome);
    return `<button class="pick ${NG.species === id ? 'on' : ''}" data-id="${id}" type="button"><span class="swatch" style="background:${s.pal[1]}"></span><span><b>${s.label}</b><small>${s.desc}</small><em class="${good ? 'good' : 'hard'}">${good ? 'Combina com esta região' : 'Desafio nesta região'}</em></span></button>`;
  }).join('');
  $('btnSpecies').disabled = !NG.species;
}
$('speciesList').addEventListener('click', e => { const b = e.target.closest('.pick'); if (!b) return; NG.species = b.dataset.id; renderSpecies(); });
function renderCompanions() {
  const colors = { ra: '#7aa344', carpas: '#f07a2a', caracol: '#c88a45' };
  $('companionList').innerHTML = Object.entries(COMPANIONS).map(([id, c]) => `<button class="pick ${NG.companion === id ? 'on' : ''}" data-id="${id}" type="button"><span class="swatch" style="background:${colors[id]}"></span><span><b>${c.label}</b><small>${c.desc}</small></span></button>`).join('');
  $('btnCompanion').disabled = !NG.companion;
}
$('companionList').addEventListener('click', e => { const b = e.target.closest('.pick'); if (!b) return; NG.companion = b.dataset.id; renderCompanions(); });

$('btnNew').addEventListener('click', () => { if (loadSave()) $('confirmNew').hidden = false; else startWizard(); });
$('confirmYes').addEventListener('click', () => { $('confirmNew').hidden = true; startWizard(); });
$('confirmNo').addEventListener('click', () => { $('confirmNew').hidden = true; });
function startWizard() { NG.species = null; NG.companion = null; wizardStep('map'); newWorld(); }
$('btnReroll').addEventListener('click', newWorld);
$('btnRegion').addEventListener('click', () => { wizardStep('species'); renderSpecies(); });
$('btnSpecies').addEventListener('click', () => { wizardStep('companion'); renderCompanions(); });
$('btnCompanion').addEventListener('click', () => { wizardStep('name'); $('bosqueName').value = `Bosque ${NG.region.name.split(' ').slice(1).join(' ')}`.trim(); });
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => { const to = b.dataset.back; if (to === 'menu') show('menu'); else { wizardStep(to); if (to === 'map') renderMap(); } }));
$('btnPlant').addEventListener('click', () => {
  const r = NG.region; const s = newGame({ worldSeed: NG.world.seed, region: { name: r.name, biome: r.biome, seed: r.seed, u: r.u, v: r.v }, species: NG.species, companion: NG.companion, name: $('bosqueName').value.trim() || 'Meu bosque' });
  s.weather = pickWeather(r.biome); clearSave(); writeSave(s);
  $('loading').hidden = false;
  setTimeout(() => { buildGame(s); $('loading').hidden = true; show('game'); controls.autoRotate = false; toast(`Você plantou um ${SPECIES[s.species].label.toLowerCase()} em ${r.name}. Cuide bem dele.`, true); }, 60);
});
$('btnContinue').addEventListener('click', () => { $('loading').hidden = false; setTimeout(() => { continueGame(); $('loading').hidden = true; }, 60); });

// ---------- options ----------
function renderOptions() {
  document.querySelectorAll('[data-opt]').forEach(b => b.setAttribute('aria-pressed', opts[b.dataset.opt] === b.dataset.val));
}
document.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
  opts[b.dataset.opt] = b.dataset.val; saveOptions(opts); renderOptions();
  if (b.dataset.opt === 'quality') { applyQuality(); sun.shadow.mapSize.set(Q().shadow, Q().shadow); sun.shadow.map?.dispose(); sun.shadow.map = null; }
}));
$('btnOptions').addEventListener('click', () => { renderOptions(); $('options').hidden = false; });
$('btnOptions2').addEventListener('click', () => { renderOptions(); $('options').hidden = false; });
$('closeOptions').addEventListener('click', () => { $('options').hidden = true; });

// ---------- in-game tools ----------
let mode = null;   // null | 'prune' | {plant}
function setMode(m) {
  mode = m; $('tPrune').setAttribute('aria-pressed', m === 'prune'); host.classList.toggle('aiming', !!m);
  $('modeBar').hidden = !m; $('modeText').textContent = m === 'prune' ? 'Toque nas copas do bonsai para podar' : m ? `Toque no chão para plantar: ${PLANTS[m.plant].label}` : '';
}
$('modeCancel').addEventListener('click', () => setMode(null));
$('tWater').addEventListener('click', () => {
  const s = G.save; G.weather.water(new THREE.Vector3(G.W.spot.x, G.bonsai.top + 0.4, G.W.spot.z));
  s.moist = clamp(s.moist + 14, 0, 100);
  toast(s.moist > 92 ? 'A terra está encharcada. Cuidado com o excesso.' : 'Regado. O solo agradece.');
});
$('tPrune').addEventListener('click', () => setMode(mode === 'prune' ? null : 'prune'));
const sheetOpen = id => { ['plantSheet', 'bookSheet'].forEach(x => $(x).classList.toggle('open', x === id)); };
$('tPlant').addEventListener('click', () => { renderPlantSheet(); sheetOpen($('plantSheet').classList.contains('open') ? null : 'plantSheet'); });
$('tBook').addEventListener('click', () => { renderBook(); sheetOpen($('bookSheet').classList.contains('open') ? null : 'bookSheet'); });
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => sheetOpen(null)));
function renderPlantSheet() {
  const s = G.save; $('seedCount').textContent = s.seeds;
  $('plantList').innerHTML = Object.entries(PLANTS).map(([id, p]) => `<button class="plant" data-id="${id}" type="button" ${s.seeds < p.cost ? 'disabled' : ''}><b>${p.label}</b><small>${p.desc}</small><span class="cost">${p.cost} ${p.cost > 1 ? 'sementes' : 'semente'}</span></button>`).join('');
}
$('plantList').addEventListener('click', e => { const b = e.target.closest('.plant'); if (!b || b.disabled) return; sheetOpen(null); setMode({ plant: b.dataset.id }); });
function renderBook() {
  const s = G.save; const sp = SPECIES[s.species];
  $('bookHead').innerHTML = `<b>${s.name}</b><small>${sp.label} em ${s.region.name} (${BIOMES[s.region.biome].label.toLowerCase()}) · dia ${s.day}</small>`;
  $('animalList').innerHTML = Object.entries(ANIMALS).map(([id, a]) => {
    const has = !!s.animals[id];
    return `<li class="critter ${has ? '' : 'locked'}"><div class="dot"><span></span></div><div><b>${has ? a.label : '???'}</b><small>${has ? 'Mora no seu bosque.' : a.hint}</small></div><span class="mood">${has ? 'Presente' : 'Ainda não'}</span></li>`;
  }).join('');
}
$('tPause').addEventListener('click', () => { writeSave(G.save); $('pause').hidden = false; });
$('resume').addEventListener('click', () => { $('pause').hidden = true; });
$('quit').addEventListener('click', () => { $('pause').hidden = true; sheetOpen(null); setMode(null); toMenu(); });

// ---------- taps in the 3D view ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let down = null, flyTo = null;
renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
renderer.domElement.addEventListener('pointerup', e => {
  if (!down || document.body.dataset.screen !== 'game') { down = null; return; }
  const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
  if (moved > 8 || dt > 450) return;
  if ($('plantSheet').classList.contains('open') || $('bookSheet').classList.contains('open')) { sheetOpen(null); return; }
  const r = renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera); const s = G.save, W = G.W;
  if (W.frog.group.visible && ray.intersectObject(W.frog.group, true)[0]) { W.frog.hop = 0.75; toast('A rã-musgo pulou. Ela está contente.'); return; }
  if (mode === 'prune') {
    const hit = ray.intersectObjects(G.bonsai.prunable, false)[0];
    if (hit) prune(hit.object.userData.pad, hit.point); else toast('Toque numa copa do bonsai.');
    return;
  }
  const land = ray.intersectObjects([W.terrain, ...W.rocks], false)[0];
  if (mode && mode.plant) {
    if (!land || land.object !== W.terrain) { toast('Escolha um ponto de terra firme.'); return; }
    const { x, z } = land.point; const p = PLANTS[mode.plant];
    if (!onLand(x, z, WATER + 0.008)) { toast('Aí é água. Escolha terra firme.'); return; }
    if (Math.hypot(x - W.spot.x, z - W.spot.z) < 0.14) { toast('Muito perto do tronco. Deixe espaço para as raízes.'); return; }
    if (s.seeds < p.cost) { toast('Faltam sementes. O vento traz mais com o tempo.'); setMode(null); return; }
    const seed = (Math.random() * 1e6) | 0; W.addPlant(mode.plant, x, z, seed); s.plants.push({ type: mode.plant, x, z, seed }); s.seeds -= p.cost;
    toast(`${p.label} plantado. Sementes: ${s.seeds}.`); writeSave(s);
    if (s.seeds < p.cost) setMode(null);
    return;
  }
  const water = ray.intersectObject(W.waterSurface)[0];
  if (water && (!land || water.distance < land.distance)) { W.rings.slice(0, 3).forEach((rr, i) => { rr.t = i * 0.25; rr.size = 1.6; rr.m.position.set(water.point.x, WATER + 0.002, water.point.z); rr.m.visible = true; }); W.fish.forEach(f => { f.dir *= -1; }); return; }
  if (land) flyTo = { pos: camera.position.clone().lerp(land.point, 0.5), target: land.point.clone(), t: 0 };
});
$('tHome').addEventListener('click', () => { const h = homeView(); flyTo = { ...h, t: 0 }; });

function prune(pad, point) {
  const s = G.save; const local = pad.group.worldToLocal(point.clone()); const m4 = new THREE.Matrix4(); let n = 0;
  pad.positions.forEach((p, i) => { if (n < 90 && !pad.removed.has(i) && p.distanceTo(local) < 0.09) { pad.removed.add(i); pad.inst.getMatrixAt(i, m4); m4.scale(new THREE.Vector3(0, 0, 0)); pad.inst.setMatrixAt(i, m4); n++; } });
  pad.inst.instanceMatrix.needsUpdate = true; dropLeaves(point, 14, false);
  const wasWild = (s.wild[pad.k] || 0) > 0.8; s.wild[pad.k] = 0; s.prunes++; s.harmony = clamp(s.harmony + (wasWild ? 4 : 1), 0, 100);
  toast(wasWild ? 'Bom corte! O galho estava desordenado.' : 'Podado. O bonsai ganha forma.');
}
function dropLeaves(at, count, gust) {
  let spawned = 0;
  for (const f of G.W.falling) { if (f.alive || spawned >= count) continue; f.alive = true; f.m.visible = true; f.m.position.copy(at).add(new THREE.Vector3((Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.1)); f.v.set((Math.random() - 0.5) * 0.08 + (gust ? 0.5 : 0), 0.02, (Math.random() - 0.5) * 0.08); f.spin.set(Math.random() * 5, Math.random() * 5, Math.random() * 5); spawned++; }
}

// ---------- HUD ----------
const ICON = { sol: 'sun', nublado: 'cloud', chuva: 'rain', tempestade: 'storm', vento: 'wind', neblina: 'fog' };
function hud() {
  if (!G || G.demo) return; const s = G.save;
  const hh = Math.floor(s.hour), mm = Math.floor((s.hour - hh) * 60);
  $('hName').textContent = s.name; $('hWhen').textContent = `Dia ${s.day} · ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  $('wxLabel').textContent = PRESETS[s.weather].label; $('wxIcon').setAttribute('href', '#i-' + ICON[s.weather]);
  const st = stageOf(s.growth); const next = STAGES.find(x => x.at > s.growth);
  $('stage').textContent = st.label; $('growBar').style.width = `${next ? (s.growth - st.at) / (next.at - st.at) * 100 : 100}%`;
  [['Moist', s.moist], ['Health', s.health], ['Har', s.harmony]].forEach(([id, v]) => { $('m' + id).style.width = v + '%'; $('v' + id).textContent = Math.round(v); });
  $('seedChip').textContent = s.seeds;
}

// ---------- loop ----------
const clock = new THREE.Clock(); let t = 0, hudT = 0, saveT = 0, perfT = 0, perfN = 0, wildHintT = 0;
function frame(fixedDt) {
  const dt = fixedDt ?? Math.min(0.05, clock.getDelta()); t += dt;
  if (!G || document.body.dataset.screen === 'wizard') { if (!STILL) requestAnimationFrame(() => frame()); return; }
  const s = G.save, W = G.W, playing = document.body.dataset.screen === 'game' && $('pause').hidden;

  // time of day
  if (playing) { s.hour += dt * 24 / DAY_SECONDS[opts.speed]; if (s.hour >= 24) { s.hour -= 24; s.day++; } }
  const phi = (s.hour - 6) / 12 * Math.PI, alt = Math.sin(phi);
  const n = clamp(1 - (alt + 0.1) / 0.25, 0, 1), d = 1 - n, dusk = d * clamp(1 - alt / 0.4, 0, 1);
  const sunDir = new THREE.Vector3(-Math.cos(phi) * 0.9, Math.max(alt, 0.06) * 0.95 + 0.05, 0.45).normalize();
  sun.position.copy(sunDir).multiplyScalar(6);

  // weather (random, by region)
  if (playing) { s.weatherLeft -= dt * 24 / DAY_SECONDS[opts.speed]; if (s.weatherLeft <= 0) { s.weather = pickWeather(s.region.biome, Math.random, s.weather); s.weatherLeft = 2 + Math.random() * 5; G.weather.set(s.weather); toast(WEATHER_MSG[s.weather]); } }
  const wx = G.weather.update(dt, t, n, dusk, sunDir);

  // simulation
  if (playing) {
    const events = simulate(s, dt * 24 / DAY_SECONDS[opts.speed], wx, n > 0.5);
    events.forEach(e => {
      if (e.type === 'stage') toast(`Seu bonsai virou ${e.label.toLowerCase()}!`, true);
      if (e.type === 'animal') { toast(`${e.label} chegou ao seu bosque!`, true); if (e.id === 'caracol') rebuildBonsai(); }
    });
    if (Math.abs(s.growth - G.bonsai.growth) > 0.015) rebuildBonsai();
    wildHintT -= dt; const wildMax = Math.max(0, ...Object.values(s.wild)); if (wildMax > 1.6 && wildHintT < 0) { toast('Alguns galhos estão crescendo desordenados. Hora de podar.'); wildHintT = 90; }
    saveT += dt; if (saveT > 8) { writeSave(s); saveT = 0; }
  }

  // light
  sun.intensity = 3.2 * wx.sun * d * (0.55 + 0.45 * clamp(alt * 2, 0, 1)); sun.color.setRGB(1, lerp(0.92, 0.72, dusk) + wx.cloud * 0.05, lerp(0.82, 0.52, dusk) + wx.cloud * 0.12);
  moon.intensity = 0.45 * n * (1 - wx.cloud * 0.6);
  hemi.color.copy(G.weather.out.hor); hemi.intensity = (0.45 + 0.35 * wx.cloud) * (1 - n * 0.75);
  scene.environmentIntensity = 0.35 * (1 - 0.75 * n) * (0.7 + 0.3 * wx.sun);
  scene.fog.color.copy(G.weather.out.hor).lerp(new THREE.Color('#dfe6e2'), wx.fog * 1.5 * d); scene.fog.density = wx.fog * (1 + n * 0.3);
  renderer.toneMappingExposure = lerp(1.0, 1.25, wx.cloud * d);
  bloom.strength = lerp(0.22, 0.9, n); bloom.threshold = lerp(0.92, 0.3, n);
  G.F.mushMat.emissiveIntensity = n * (1.4 + 0.3 * Math.sin(t * 1.3));
  W.lantern.mat.emissiveIntensity = n * 3.2 * (0.9 + 0.1 * Math.sin(t * 9)); W.lantern.light.intensity = n * 0.7;
  grade.uniforms.warm.value = 0.02 + dusk * 0.06; grade.uniforms.sat.value = lerp(1.1, 0.95, wx.cloud);
  const camDist = camera.position.distanceTo(controls.target);
  const tilt = Q().tilt * (0.25 + Math.min(camDist, 6) * 0.22);
  tiltH.uniforms.h.value = tilt / host.clientWidth; tiltV.uniforms.v.value = tilt / host.clientHeight; tiltH.uniforms.r.value = tiltV.uniforms.r.value = 0.5;

  // creatures
  const A = s.animals;
  if (W.waterMat.normalMap) W.waterMat.normalMap.offset.set(t * (0.01 + wx.wind * 0.04), t * 0.006);
  W.waterfallTex.offset.y = (t * 1.3) % 1;
  W.shrimp.forEach(sh => { sh.m.visible = !!A.camaroes; const a = sh.a + t * sh.sp; const x = Math.sin(a) * 1.2, z = 0.78 + Math.cos(a * 1.3) * 0.2; sh.m.position.set(x, Math.max(groundH(x, z) + 0.01, WATER - 0.06), z); sh.m.rotation.y = -a; });
  W.fish.forEach(f => { f.g.visible = !!A.carpas; f.a += dt * f.sp * f.dir; const a = f.a; const x = Math.sin(a) * 1.35, z = 0.78 + Math.cos(a * 2) * 0.18; const y = WATER - 0.03 + Math.sin(t * 2 + a) * 0.006; const nx = Math.sin(a + 0.05 * f.dir) * 1.35, nz = 0.78 + Math.cos((a + 0.05 * f.dir) * 2) * 0.18; f.g.position.set(x, y, z); f.g.rotation.y = Math.atan2(-(nz - z), nx - x); f.tail.rotation.y = Math.sin(t * 12 + a) * 0.4; });
  const fr = W.frog; fr.group.visible = !!A.ra; fr.hop = Math.max(0, fr.hop - dt); const hp = fr.hop > 0 ? Math.sin((1 - fr.hop / 0.75) * Math.PI) : 0;
  fr.group.position.y = fr.base.y + hp * 0.12; fr.group.rotation.y = 0.3 + hp * 1.2; fr.body.scale.y = 0.68 + Math.sin(t * (3 + wx.rain * 3)) * 0.02;
  const counts = plantCounts(s);
  W.butterflies.forEach((b, i) => {
    const show = A.borboleta ? d * clamp(wx.sun * 1.4 - wx.rain * 2 - Math.max(0, wx.wind - 0.6) * 2, 0, 1) : 0; b.g.visible = show > 0.1 && (i === 0 || counts.azaleia > 1);
    const ba = t * 0.3 + b.ph; b.g.position.set(W.spot.x + Math.sin(ba) * 0.9, W.spot.y + 0.4 + Math.sin(ba * 1.7) * 0.25 + Math.sin(t * 5 + i) * 0.015, W.spot.z + 0.15 + Math.cos(ba * 0.8) * 0.45); b.g.rotation.y = -ba + Math.PI / 2;
    const flap = Math.sin(t * 16 + i); b.l.rotation.y = flap; b.r.rotation.y = -flap;
  });
  const fly = A.vagalumes ? n * clamp(1 - wx.rain * 2, 0, 1) : 0; W.fliesMat.opacity = fly; const ffPos = W.fliesPts.geometry.attributes.position;
  W.flies.forEach((f, i) => { const x = f.x + Math.sin(t * f.sp + f.ph) * 0.15, y = f.y + Math.sin(t * f.sp * 0.7 + f.ph * 2) * 0.12, z = f.z + Math.cos(t * f.sp * 0.9 + f.ph) * 0.15; ffPos.setXYZ(i, x, y, z); if (i < 3) { fireflyLights[i].position.set(x, y, z); fireflyLights[i].intensity = fly * 0.4 * (0.5 + 0.5 * Math.sin(t * 1.8 + f.ph * 3)); } });
  ffPos.needsUpdate = true;
  W.mist.forEach(m => { m.s.position.x = m.base.x + Math.sin(t * (0.05 + wx.wind * 0.3) + m.ph) * 0.3; m.s.position.y = m.base.y + Math.sin(t * 0.1 + m.ph) * 0.04; m.s.material.opacity = (0.02 + wx.fog * 0.5 + (n > 0.3 && n < 0.9 ? 0.04 : 0)) * (0.7 + 0.3 * Math.sin(t * 0.3 + m.ph)) * (1 - wx.wind * 0.6); });
  if (wx.wind > 0.6 && Math.random() < dt * wx.wind * 3) { const p = G.bonsai.pads[(Math.random() * G.bonsai.pads.length) | 0]; if (p) dropLeaves(p.group.position, 2, true); }
  W.falling.forEach(f => { if (!f.alive) return; f.v.y = Math.max(f.v.y - dt * 0.25, -0.2); f.v.x += wx.wind * dt * 0.6; f.m.position.addScaledVector(f.v, dt); f.m.position.x += Math.sin(t * 3 + f.spin.x) * dt * 0.05; f.m.rotation.x += f.spin.x * dt; f.m.rotation.y += f.spin.y * dt; const p = f.m.position; const floor = Math.abs(p.x) < HX && Math.abs(p.z) < HZ ? Math.max(groundH(p.x, p.z), WATER) : -0.55; if (p.y < floor + 0.003 || p.x > 4) { f.alive = false; f.m.visible = false; } });

  if (flyTo) { flyTo.t = Math.min(1, flyTo.t + dt * 1.2); const e = 1 - Math.pow(1 - flyTo.t, 3); camera.position.lerp(flyTo.pos, e * 0.12); controls.target.lerp(flyTo.target, e * 0.12); if (flyTo.t >= 1) flyTo = null; }
  controls.update(dt);
  composer.render();

  perfT += dt; perfN++;
  if (!STILL && perfT > 2.5) { const fps = perfN / perfT; if (fps < 30 && pixelRatio > 1) { pixelRatio = Math.max(1, pixelRatio - 0.25); renderer.setPixelRatio(pixelRatio); resize(); } perfT = 0; perfN = 0; }
  hudT += dt; if (hudT > 0.25) { hud(); hudT = 0; }
  if (!STILL) requestAnimationFrame(() => frame());
}
const WEATHER_MSG = {
  sol: 'O sol apareceu.', nublado: 'O céu fechou. Nuvens chegando.', chuva: 'Começou a chover.',
  tempestade: 'Tempestade chegando! O vento vai sacudir os galhos.', vento: 'Ventania. O vento traz sementes.', neblina: 'Uma neblina cobriu o bosque.',
};
document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.demo) writeSave(G.save); });
window.addEventListener('pagehide', () => { if (G && !G.demo) writeSave(G.save); });

// ---------- boot ----------
toMenu();
$('loading').hidden = true;
frame(STILL ? 0.016 : undefined);
window.__bosque = {
  get G() { return G; }, get markers() { return mapMarkers; }, camera, controls, NG, opts, rebuildBonsai: () => rebuildBonsai(),
  step: (k = 1, dt = 0.05) => { for (let i = 0; i < k; i++) frame(dt); },
};
