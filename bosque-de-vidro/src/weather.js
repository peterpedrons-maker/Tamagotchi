import * as THREE from 'three';
import { windU, cloudTexture, clamp, lerp } from './util.js';
import { HX, HZ, WATER, groundH, sdTray } from './world.js';

export const PRESETS = {
  sol:        { label: 'Sol',         icon: 'sun',   cloud: 0.15, rain: 0,    wind: 0.15, fog: 0.03,  sun: 1,    storm: 0 },
  nublado:    { label: 'Nublado',     icon: 'cloud', cloud: 0.7,  rain: 0,    wind: 0.3,  fog: 0.045, sun: 0.42, storm: 0 },
  chuva:      { label: 'Chuva',       icon: 'rain',  cloud: 0.92, rain: 0.55, wind: 0.35, fog: 0.07,  sun: 0.22, storm: 0 },
  tempestade: { label: 'Tempestade',  icon: 'storm', cloud: 1,    rain: 1,    wind: 1,    fog: 0.09,  sun: 0.1,  storm: 1 },
  vento:      { label: 'Ventania',    icon: 'wind',  cloud: 0.4,  rain: 0,    wind: 0.9,  fog: 0.035, sun: 0.85, storm: 0 },
  neblina:    { label: 'Neblina',     icon: 'fog',   cloud: 0.55, rain: 0,    wind: 0.05, fog: 0.24,  sun: 0.35, storm: 0 },
};
export const ORDER = ['sol', 'nublado', 'chuva', 'tempestade', 'vento', 'neblina'];
const KEYS = ['cloud', 'rain', 'wind', 'fog', 'sun', 'storm'];

const C = h => new THREE.Color(h);
const SKY = {
  clear: [C('#4f88c4'), C('#cfe3ea')], over: [C('#7b8892'), C('#b7c0c3')], storm: [C('#262e35'), C('#4f585e')],
  night: [C('#03060f'), C('#121c2d')], nightStorm: [C('#010204'), C('#080b10')],
};

export function createWeather(scene, W) {
  const cur = { ...PRESETS.sol }; let target = PRESETS.sol; let name = 'sol';
  const out = { wet: 0, flash: 0, top: new THREE.Color(), hor: new THREE.Color() };

  // ---------- sky dome ----------
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, bot: { value: new THREE.Color('#141a12') }, sunDir: { value: new THREE.Vector3(-0.45, 0.8, 0.4).normalize() }, sunCol: { value: new THREE.Color('#fff0d0') }, sunAmt: { value: 1 }, flash: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top, hor, bot, sunDir, sunCol; uniform float sunAmt, flash; varying vec3 vDir;
      void main(){ vec3 d = normalize(vDir); float y = d.y;
        vec3 c = y > 0.0 ? mix(hor, top, pow(clamp(y,0.0,1.0), 0.55)) : mix(hor, bot, pow(clamp(-y,0.0,1.0), 0.35));
        float s = max(dot(d, sunDir), 0.0); c += sunCol * sunAmt * (pow(s, 900.0) * 6.0 + pow(s, 14.0) * 0.35);
        c += vec3(0.75, 0.8, 1.0) * flash * (0.6 + 0.4 * y);
        gl_FragColor = vec4(c, 1.0); }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), skyMat); sky.renderOrder = -1; scene.add(sky);

  // ---------- clouds ----------
  const cTex = cloudTexture(); const clouds = [];
  for (let i = 0; i < 20; i++) {
    const g = new THREE.Group(); const a = i / 20 * Math.PI * 2 + Math.random() * 0.3, d = 11 + Math.random() * 10;
    g.position.set(Math.sin(a) * d, 5.5 + Math.random() * 4, Math.cos(a) * d);
    for (let k = 0; k < 6; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cTex, color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false, fog: false })); s.position.set((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 2); s.scale.set(4 + Math.random() * 4, 2 + Math.random() * 1.5, 1); g.add(s); }
    scene.add(g); clouds.push(g);
  }

  // ---------- rain ----------
  const N = 4200; const rpos = new Float32Array(N * 6); const drops = [];
  for (let i = 0; i < N; i++) drops.push({ x: (Math.random() * 2 - 1) * 3.2, y: Math.random() * 5.5 - 0.5, z: (Math.random() * 2 - 1) * 2.6, v: 5 + Math.random() * 2.5 });
  const rgeo = new THREE.BufferGeometry(); rgeo.setAttribute('position', new THREE.BufferAttribute(rpos, 3));
  const rmat = new THREE.LineBasicMaterial({ color: 0xc8d6de, transparent: true, opacity: 0, depthWrite: false });
  const rain = new THREE.LineSegments(rgeo, rmat); rain.frustumCulled = false; rain.renderOrder = 8; scene.add(rain);
  // local shower for the watering can
  const SN = 500; const spos = new Float32Array(SN * 6); const sdrops = Array.from({ length: SN }, () => ({ x: 0, y: -10, z: 0, v: 3 + Math.random() }));
  const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute('position', new THREE.BufferAttribute(spos, 3));
  const smat = new THREE.LineBasicMaterial({ color: 0xdfeaf0, transparent: true, opacity: 0.7, depthWrite: false });
  const shower = new THREE.LineSegments(sgeo, smat); shower.frustumCulled = false; shower.renderOrder = 8; scene.add(shower);
  let showerT = 0; const showerAt = new THREE.Vector3();

  // ---------- lightning ----------
  const boltMat = new THREE.LineBasicMaterial({ color: 0xeef3ff, transparent: true, opacity: 0, fog: false });
  const bolt = new THREE.Line(new THREE.BufferGeometry(), boltMat); scene.add(bolt);
  const flashLight = new THREE.DirectionalLight(0xdfe8ff, 0); flashLight.position.set(2, 6, -4); scene.add(flashLight);
  let nextStrike = 4;
  function strike() {
    const pts = []; let x = (Math.random() - 0.5) * 18, y = 12, z = -12 - Math.random() * 6;
    while (y > 0.5) { pts.push(new THREE.Vector3(x, y, z)); x += (Math.random() - 0.5) * 1.6; y -= 0.6 + Math.random() * 0.9; }
    bolt.geometry.dispose(); bolt.geometry = new THREE.BufferGeometry().setFromPoints(pts);
    out.flash = 1; out.flashT = 0;
  }

  // ---------- rings on the water ----------
  let ringAcc = 0; const v3 = new THREE.Vector3();
  function spawnRing(x, z, size = 1) { const r = W.rings.find(q => q.t >= 1); if (!r) return; r.t = 0; r.size = size; r.m.position.x = x; r.m.position.z = z; r.m.visible = true; }
  function randomWaterPoint(cx = 0, cz = 0, rad = 0) {
    for (let i = 0; i < 12; i++) { const x = rad ? cx + (Math.random() * 2 - 1) * rad : (Math.random() * 2 - 1) * HX, z = rad ? cz + (Math.random() * 2 - 1) * rad : (Math.random() * 2 - 1) * HZ; if (sdTray(x, z) < -0.05 && groundH(x, z) < WATER - 0.004) return [x, z]; }
    return null;
  }

  // remember the dry look of every material that gets wet
  W.wetMats.forEach(m => { m.userData.baseRough = m.roughness; m.userData.baseColor = m.color.clone(); });

  function set(n) { name = n; target = PRESETS[n]; }
  function water(at) { showerT = 2.8; showerAt.copy(at); sdrops.forEach(d => { d.x = at.x + (Math.random() - 0.5) * 0.9; d.z = at.z + (Math.random() - 0.5) * 0.7; d.y = at.y + 0.6 + Math.random() * 1.2; }); }

  function update(dt, t, night, dusk = 0, sunDir = null) {
    const k = 1 - Math.exp(-dt / 3.5);
    KEYS.forEach(key => { cur[key] = lerp(cur[key], target[key], k); });
    const n = night;

    // sky colours
    const dayTop = SKY.clear[0].clone().lerp(SKY.over[0], cur.cloud).lerp(SKY.storm[0], clamp(cur.storm * 0.9 + cur.rain * 0.35, 0, 1));
    const dayHor = SKY.clear[1].clone().lerp(SKY.over[1], cur.cloud).lerp(SKY.storm[1], clamp(cur.storm * 0.9 + cur.rain * 0.35, 0, 1));
    const nTop = SKY.night[0].clone().lerp(SKY.nightStorm[0], cur.cloud * 0.7), nHor = SKY.night[1].clone().lerp(SKY.nightStorm[1], cur.cloud * 0.7);
    const duskK = dusk * (1 - cur.cloud * 0.7);
    dayHor.lerp(new THREE.Color('#f0a46e'), duskK * 0.75); dayTop.lerp(new THREE.Color('#5b5a8c'), duskK * 0.45);
    out.top.copy(dayTop).lerp(nTop, n); out.hor.copy(dayHor).lerp(nHor, n);
    if (sunDir) skyMat.uniforms.sunDir.value.copy(sunDir);
    skyMat.uniforms.sunCol.value.set('#fff0d0').lerp(new THREE.Color('#ff9a50'), dusk);
    const fogHor = out.hor.clone().lerp(new THREE.Color('#dfe6e2'), cur.fog * 1.5 * (1 - n));
    skyMat.uniforms.top.value.copy(out.top); skyMat.uniforms.hor.value.copy(fogHor);
    skyMat.uniforms.bot.value.copy(fogHor).multiplyScalar(0.35);
    skyMat.uniforms.sunAmt.value = (1 - n) * clamp(1 - cur.cloud * 1.05, 0, 1);

    // lightning
    out.flash = Math.max(0, out.flash - dt * 2.6);
    if (cur.storm > 0.5) { nextStrike -= dt; if (nextStrike < 0) { strike(); nextStrike = 3 + Math.random() * 6; } }
    const fl = out.flash > 0 ? out.flash * (0.6 + 0.4 * Math.sin(t * 70)) : 0;
    skyMat.uniforms.flash.value = fl; flashLight.intensity = fl * 7; boltMat.opacity = out.flash > 0.55 ? 1 : 0;

    // clouds
    const ccol = new THREE.Color('#ffffff').lerp(new THREE.Color('#5c646b'), clamp(cur.storm * 0.8 + cur.rain * 0.4, 0, 1)).lerp(new THREE.Color('#1a2130'), n * 0.85);
    clouds.forEach((g, i) => {
      g.position.x += (0.08 + cur.wind * 0.9) * dt; if (g.position.x > 24) g.position.x = -24;
      g.children.forEach(s => { s.material.opacity = clamp(0.12 + cur.cloud * 0.75, 0, 0.92); s.material.color.copy(ccol); });
    });

    // rain
    const windX = 0.6 + cur.wind * 2.2;
    const active = Math.floor(N * cur.rain); rmat.opacity = 0.18 + 0.35 * cur.rain * (1 - n * 0.4);
    for (let i = 0; i < active; i++) {
      const d = drops[i]; d.y -= d.v * dt; d.x += windX * dt * 0.35;
      if (d.y < -0.55 || d.x > 3.2) { d.y = 4.8 + Math.random() * 0.6; d.x = (Math.random() * 2 - 1) * 3.2 - windX * 0.3; d.z = (Math.random() * 2 - 1) * 2.6; }
      const o = i * 6, len = 0.09; rpos[o] = d.x; rpos[o + 1] = d.y; rpos[o + 2] = d.z; rpos[o + 3] = d.x - windX * 0.35 * len / d.v * 6; rpos[o + 4] = d.y + len; rpos[o + 5] = d.z;
    }
    rgeo.setDrawRange(0, active * 2); rgeo.attributes.position.needsUpdate = true;
    ringAcc += dt * cur.rain * 55;
    while (ringAcc > 1) { ringAcc--; const p = randomWaterPoint(); if (p) spawnRing(p[0], p[1], 0.7 + Math.random() * 0.6); }

    // shower (watering can)
    showerT = Math.max(0, showerT - dt); shower.visible = showerT > 0;
    if (showerT > 0) {
      sdrops.forEach((d, i) => { d.y -= d.v * dt; if (d.y < groundH(d.x, d.z) && showerT > 0.6) { d.y = showerAt.y + 0.6 + Math.random() * 0.4; } const o = i * 6; spos[o] = d.x; spos[o + 1] = d.y; spos[o + 2] = d.z; spos[o + 3] = d.x; spos[o + 4] = d.y + 0.05; spos[o + 5] = d.z; });
      sgeo.attributes.position.needsUpdate = true; smat.opacity = 0.7 * Math.min(1, showerT);
      if (Math.random() < dt * 25) { const p = randomWaterPoint(showerAt.x, showerAt.z, 0.6); if (p) spawnRing(p[0], p[1], 0.6); }
    }
    W.rings.forEach(r => { if (r.t >= 1) return; r.t = Math.min(1, r.t + dt * 1.4); const s = (0.008 + r.t * 0.05) * r.size; r.m.scale.setScalar(s); r.m.material.opacity = 0.55 * (1 - r.t); if (r.t >= 1) r.m.visible = false; });

    // wind + wet surfaces
    windU.uTime.value = t; windU.uWind.value = cur.wind;
    const wetTarget = cur.rain > 0.1 || showerT > 0 ? 1 : 0;
    out.wet += (wetTarget - out.wet) * dt * (wetTarget ? 0.25 : 0.03);
    W.wetMats.forEach(m => { m.roughness = m.userData.baseRough * (1 - 0.55 * out.wet); m.color.copy(m.userData.baseColor).multiplyScalar(1 - 0.3 * out.wet); });
    if (W.waterMat.normalMap) W.waterMat.normalScale.setScalar(0.1 + cur.wind * 0.35 + cur.rain * 0.45);
    W.waterfallMat.opacity = 0.65 + cur.rain * 0.3;
    return cur;
  }

  function snap(n) { name = n; target = PRESETS[n]; KEYS.forEach(k => { cur[k] = target[k]; }); }
  return { update, set, snap, water, get name() { return name; }, cur, out, PRESETS };
}
