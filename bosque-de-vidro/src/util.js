import * as THREE from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';

const perlin = new ImprovedNoise();

/** Deterministic random generator so the bosque looks the same every visit. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const noise3 = (x, y, z) => perlin.noise(x, y, z);
export function fbm(x, y, z, oct = 4) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * perlin.noise(x * f, y * f, z * f); a *= 0.5; f *= 2.03; }
  return s;
}
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function smoothstep(e0, e1, x) { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
export const lerp = (a, b, t) => a + (b - a) * t;

/** Regular octagon with a flat face toward +z. */
export const OCT_APOTHEM_DIR = Array.from({ length: 8 }, (_, i) => [Math.sin(i * Math.PI / 4), Math.cos(i * Math.PI / 4)]);
export function insideOct(x, z, apothem) { return OCT_APOTHEM_DIR.every(([nx, nz]) => x * nx + z * nz <= apothem); }
export function octVertex(i, circumR, y) { const a = Math.PI / 8 + i * Math.PI / 4; return new THREE.Vector3(circumR * Math.sin(a), y, circumR * Math.cos(a)); }

function canvasTex(size, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); draw(g, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 4;
  if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}

/** A rosette of small oval leaves, pale so per-instance colour can tint it. */
export function leafSprigTexture() {
  return canvasTex(256, (g, s) => {
    const R = rng(5); const c = s / 2;
    const leaves = [];
    for (let i = 0; i < 26; i++) { const a = R() * Math.PI * 2, d = 18 + R() * 78; leaves.push([a, d, 30 + R() * 26, R()]); }
    leaves.sort((p, q) => q[1] - p[1]);
    leaves.forEach(([a, d, len, r]) => {
      g.save(); g.translate(c + Math.cos(a) * d * .55, c + Math.sin(a) * d * .55); g.rotate(a + (r - .5) * .8);
      const grd = g.createLinearGradient(-len / 2, 0, len / 2, 0); grd.addColorStop(0, '#b9c9a2'); grd.addColorStop(.6, '#f2f7e8'); grd.addColorStop(1, '#ffffff');
      g.fillStyle = grd; g.beginPath(); g.ellipse(0, 0, len / 2, len * .3, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(120,140,95,.7)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-len * .45, 0); g.lineTo(len * .4, 0); g.stroke();
      g.restore();
    });
  });
}

/** Condensation: droplets and streaks on mostly clear glass. */
export function dropsTexture(seed, density, fog) {
  return canvasTex(1024, (g, s) => {
    const R = rng(seed);
    g.clearRect(0, 0, s, s);
    if (fog) { const gr = g.createLinearGradient(0, 0, 0, s); gr.addColorStop(0, `rgba(240,246,240,${fog})`); gr.addColorStop(1, `rgba(240,246,240,${fog * .25})`); g.fillStyle = gr; g.fillRect(0, 0, s, s); }
    for (let i = 0; i < density; i++) {
      const x = R() * s, y = R() * s, r = 1 + Math.pow(R(), 4) * 9;
      g.fillStyle = 'rgba(20,30,25,.16)'; g.beginPath(); g.arc(x + r * .2, y + r * .3, r, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,.1)'; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x - r * .35, y - r * .35, r * .3, 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < density / 60; i++) {
      const x = R() * s, y0 = R() * s * .7, l = 60 + R() * 220;
      g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 2 + R() * 2; g.beginPath(); g.moveTo(x, y0); g.bezierCurveTo(x + 4, y0 + l * .3, x - 4, y0 + l * .7, x + 2, y0 + l); g.stroke();
      if (fog) { g.save(); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 7; g.strokeStyle = 'rgba(0,0,0,.6)'; g.stroke(); g.restore(); }
    }
  }, { repeat: true });
}

export function softSpriteTexture() {
  return canvasTex(128, (g, s) => {
    const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
  });
}

export function woodTexture() {
  return canvasTex(1024, (g, s) => {
    const R = rng(9);
    g.fillStyle = '#3a2819'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 260; i++) {
      const y = R() * s, a = .05 + R() * .12; g.strokeStyle = R() < .5 ? `rgba(20,12,6,${a})` : `rgba(140,96,60,${a * .7})`; g.lineWidth = 1 + R() * 3;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= s; x += 32) g.lineTo(x, y + Math.sin(x * .01 + i) * 6 + (R() - .5) * 2); g.stroke();
    }
  }, { repeat: true });
}

export function gravelTexture() {
  return canvasTex(1024, (g, s) => {
    const R = rng(21); g.fillStyle = '#2a2a24'; g.fillRect(0, 0, s, s);
    const cols = ['#c98a4b', '#d9a86a', '#b07a45', '#e5c897', '#9a948a', '#a36a3c', '#7d7a73', '#eadbc0', '#5c5a52'];
    for (let i = 0; i < 2600; i++) {
      const x = R() * s, y = R() * s, r = 5 + R() * 16; const c = cols[(R() * cols.length) | 0];
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x + 2, y + 3, r, r * .7, 0, 0, Math.PI * 2); g.fill();
      const gr = g.createRadialGradient(x - r * .3, y - r * .3, 0, x, y, r); gr.addColorStop(0, '#f6ead6'); gr.addColorStop(.4, c); gr.addColorStop(1, '#2a2118');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, r, r * .7, R(), 0, Math.PI * 2); g.fill();
    }
  }, { repeat: true });
}

export function waterfallTexture() {
  return canvasTex(256, (g, s) => {
    const R = rng(33); g.clearRect(0, 0, s, s);
    for (let i = 0; i < 90; i++) { const x = s * .2 + R() * s * .6, y = R() * s, l = 20 + R() * 70; g.strokeStyle = `rgba(255,255,255,${.25 + R() * .6})`; g.lineWidth = 1 + R() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .5) * 3, y + l); g.stroke(); }
  }, { repeat: true });
}

export function wingTexture() {
  return canvasTex(128, (g, s) => {
    g.translate(0, s / 2);
    const gr = g.createLinearGradient(0, 0, s, 0); gr.addColorStop(0, '#7a3a12'); gr.addColorStop(.3, '#e9a640'); gr.addColorStop(1, '#f6d37c');
    g.fillStyle = gr; g.beginPath(); g.ellipse(s * .5, -s * .14, s * .48, s * .3, -.3, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(s * .4, s * .2, s * .32, s * .22, .5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2b1608'; g.beginPath(); g.arc(s * .8, -s * .26, s * .06, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#3a1f0c'; g.lineWidth = 3; g.beginPath(); g.ellipse(s * .5, -s * .14, s * .48, s * .3, -.3, 0, Math.PI * 2); g.stroke();
  });
}

// ---------------------------------------------------------------------------
// Wind: shared uniforms that bend leaves, grass and ferns in the vertex shader.
export const windU = { uTime: { value: 0 }, uWind: { value: 0.2 } };
const WIND_FACTOR = { leaf: '1.0', height: 'max(position.y, 0.0)', blade: 'position.y * position.y' };
export function addWind(mat, mode, amp) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = windU.uTime; sh.uniforms.uWind = windU.uWind;
    sh.vertexShader = 'uniform float uTime;\nuniform float uWind;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      vec4 mvPosition = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      vec4 wpW = modelMatrix * mvPosition;
      float wf = ${WIND_FACTOR[mode]} * ${amp.toFixed(4)};
      float gust = 0.55 + 0.45 * sin(uTime * 0.7 + wpW.x * 0.8 + wpW.z * 0.3);
      vec2 sway = vec2(sin(uTime * 1.9 + wpW.x * 2.3 + wpW.z * 1.7) + 0.35 * sin(uTime * 5.3 + wpW.z * 6.0), 0.6 * cos(uTime * 1.5 + wpW.z * 2.1));
      wpW.xz += sway * wf * (0.12 + uWind * 1.1) * gust + vec2(1.0, 0.35) * uWind * uWind * wf * 0.9;
      mvPosition = viewMatrix * wpW;
      gl_Position = projectionMatrix * mvPosition;`);
  };
  mat.customProgramCacheKey = () => 'wind-' + mode + amp;
  return mat;
}

/** Flowers: tiny pink/white petals, tinted per instance. */
export function blossomTexture() {
  return canvasTex(128, (g, s) => {
    const c = s / 2;
    for (let i = 0; i < 5; i++) { g.save(); g.translate(c, c); g.rotate(i / 5 * Math.PI * 2); const gr = g.createLinearGradient(0, 0, 0, -s * .42); gr.addColorStop(0, '#fff3c8'); gr.addColorStop(.3, '#ffffff'); gr.addColorStop(1, '#f4eef0'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, -s * .22, s * .13, s * .21, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
    g.fillStyle = '#f2c94c'; g.beginPath(); g.arc(c, c, s * .07, 0, Math.PI * 2); g.fill();
  });
}

/** Maple: a cluster of small palmate leaves. */
export function mapleTexture() {
  return canvasTex(256, (g, s) => {
    const R = rng(17);
    for (let k = 0; k < 9; k++) {
      const x = s * (.25 + R() * .5), y = s * (.25 + R() * .5), r = s * (.1 + R() * .06), rot = R() * 6.28;
      g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = R() < .5 ? '#ffffff' : '#f1e6dc'; g.beginPath();
      for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, rr = r * (i % 2 ? .45 : 1); g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      g.fill(); g.strokeStyle = 'rgba(150,110,90,.6)'; g.lineWidth = 1.2; for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r * .9, Math.sin(a) * r * .9); g.stroke(); }
      g.restore();
    }
  });
}

export function grassBladeGeometry() {
  const w = 0.5, P = [[-w, 0], [w, 0], [-w * .7, .4], [w * .7, .4], [-w * .35, .75], [w * .35, .75], [0, 1]];
  const pos = [], colr = [], idx = [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6];
  P.forEach(([x, y]) => { pos.push(x, y, 0); const t = y; colr.push(.35 + t * .65, .45 + t * .55, .3 + t * .5); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

export function cloudTexture() {
  return canvasTex(256, (g, s) => {
    const R = rng(44);
    for (let i = 0; i < 26; i++) { const x = s * (.2 + R() * .6), y = s * (.35 + R() * .35), r = s * (.1 + R() * .16); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  });
}
