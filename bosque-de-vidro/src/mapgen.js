// Fictional world generation + an illustrated, watercolour-style map drawn on a 2D canvas.
import { rng, fbm, clamp } from './util.js';
import { BIOMES, regionName } from './game.js';

export function generateWorld(seed) {
  const R = rng(seed); const ox = R() * 100, oy = R() * 100, mx = R() * 100, my = R() * 100;
  const cx = 0.5 + (R() - 0.5) * 0.08, cy = 0.5 + (R() - 0.5) * 0.08;
  const height = (u, v) => {
    const dx = (u - cx) / 0.46, dy = (v - cy) / 0.46; const d = Math.hypot(dx, dy * 0.92);
    return fbm(u * 3.2 + ox, v * 3.2 + oy, 0.5, 5) * 1.05 + 0.5 - 1.05 * d * d;
  };
  const moist = (u, v) => clamp(0.5 + fbm(u * 2.4 + mx, v * 2.4 + my, 1.5, 4) * 1.4 + (height(u, v) < 0.12 ? 0.08 : 0), 0, 1);
  const biomeAt = (u, v) => { const h = height(u, v); if (h < 0) return 'mar'; if (h < 0.06) return 'costa'; if (h > 0.48) return 'montanha'; const m = moist(u, v); return m > 0.62 ? 'vale' : m > 0.42 ? 'floresta' : 'campo'; };

  // regions: try to get one of each biome, then fill
  const regions = []; const far = (u, v) => regions.every(r => Math.hypot(r.u - u, (r.v - v) * 0.8) > 0.15);
  const order = ['floresta', 'vale', 'montanha', 'campo', 'costa', 'floresta', 'campo', 'vale'];
  order.forEach((want, i) => {
    for (let t = 0; t < 400; t++) {
      const u = 0.12 + R() * 0.76, v = 0.14 + R() * 0.72; const b = biomeAt(u, v);
      if ((b === want || (t > 300 && b !== 'mar')) && far(u, v)) { regions.push({ id: i, u, v, biome: b, name: regionName(b, seed * 31 + i), seed: (seed * 131 + i * 17) >>> 0 }); break; }
    }
  });
  // rivers: walk downhill from high ground to the sea
  const rivers = [];
  for (let k = 0; k < 4; k++) {
    let best = null; for (let t = 0; t < 200; t++) { const u = 0.15 + R() * 0.7, v = 0.15 + R() * 0.7, h = height(u, v); if (h > 0.4 && h < 0.6 && (!best || R() < 0.1)) best = [u, v]; }
    if (!best) continue; const pts = [best]; let [u, v] = best;
    for (let s = 0; s < 220; s++) {
      const e = 0.004, h0 = height(u, v); if (h0 < -0.01) break;
      const gx = (height(u + e, v) - height(u - e, v)) / (2 * e), gy = (height(u, v + e) - height(u, v - e)) / (2 * e); const gl = Math.hypot(gx, gy) || 1;
      u -= (gx / gl) * 0.008 + (R() - 0.5) * 0.004; v -= (gy / gl) * 0.008 + (R() - 0.5) * 0.004; pts.push([u, v]);
    }
    if (pts.length > 12) rivers.push(pts);
  }
  return { seed, height, moist, biomeAt, regions, rivers, title: worldTitle(seed) };
}
function worldTitle(seed) { const R = rng(seed * 7 + 3); const a = ['Terras', 'Ilha', 'Reino', 'Arquipélago', 'Continente']; const b = ['de Kaze', 'de Mori', 'de Yuki', 'do Orvalho', 'das Garças', 'do Musgo', 'de Ishi', 'do Silêncio']; return `${a[(R() * a.length) | 0]} ${b[(R() * b.length) | 0]}`; }

const BCOL = { mar: [126, 172, 180], costa: [222, 205, 160], campo: [182, 178, 118], floresta: [116, 152, 92], vale: [98, 136, 110], montanha: [160, 150, 136] };

/** Draw the map; returns marker positions in CSS pixels for hit-testing. */
export function drawMap(canvas, world, selected) {
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  // map rectangle (keeps the world square-ish on any screen)
  const pad = 4, side = Math.max(120, Math.min(w, h) - pad * 2), mx0 = (w - side) / 2, my0 = (h - side) / 2;
  const M = { x: mx0, y: my0, s: side }; const U = u => M.x + u * M.s, V = v => M.y + v * M.s;

  g.clearRect(0, 0, w, h);
  // painted terrain at low resolution, upscaled smoothly (watercolour softness)
  const res = 150; const off = document.createElement('canvas'); off.width = off.height = res; const og = off.getContext('2d'); const img = og.createImageData(res, res);
  for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
    const u = i / res, v = j / res, hh = world.height(u, v), b = world.biomeAt(u, v); let c = BCOL[b].slice();
    if (b === 'mar') { const deep = clamp(-hh * 2.2, 0, 1); c = c.map((x, k) => x - deep * [60, 70, 60][k]); if (hh > -0.035) c = c.map(x => x + 22); }
    else {
      const e = 1 / res; const sx = world.height(u + e, v) - world.height(u - e, v), sy = world.height(u, v + e) - world.height(u, v - e);
      const shade = clamp(1 - (sx + sy) * 18, 0.65, 1.12); c = c.map(x => x * shade);
      if (hh < 0.012) c = c.map(x => x * 0.82);
      if (b === 'montanha' && hh > 0.62) c = c.map(x => x + (235 - x) * clamp((hh - 0.62) * 5, 0, 0.85));
    }
    const n = (fbm(u * 40, v * 40, 3, 2)) * 14; const o = (j * res + i) * 4;
    img.data[o] = clamp(c[0] + n, 0, 255); img.data[o + 1] = clamp(c[1] + n, 0, 255); img.data[o + 2] = clamp(c[2] + n, 0, 255); img.data[o + 3] = 255;
  }
  og.putImageData(img, 0, 0);
  g.save(); g.beginPath(); g.roundRect(M.x, M.y, M.s, M.s, 18); g.clip();
  g.imageSmoothingQuality = 'high'; g.drawImage(off, M.x, M.y, M.s, M.s);
  // coast contour + wave strokes
  const R = rng(world.seed + 5);
  g.lineWidth = 1; g.strokeStyle = 'rgba(70,90,95,.35)';
  for (let k = 0; k < 220; k++) { const u = R(), v = R(); const hh = world.height(u, v); if (hh < -0.02 && hh > -0.12) { g.beginPath(); g.arc(U(u), V(v), 5, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); } }
  // rivers
  world.rivers.forEach(pts => { g.strokeStyle = 'rgba(70,120,140,.85)'; g.lineCap = 'round'; for (let i = 1; i < pts.length; i++) { g.lineWidth = 0.6 + i / pts.length * 2.4; g.beginPath(); g.moveTo(U(pts[i - 1][0]), V(pts[i - 1][1])); g.lineTo(U(pts[i][0]), V(pts[i][1])); g.stroke(); } });
  // glyphs
  for (let k = 0; k < 900; k++) {
    const u = R(), v = R(), b = world.biomeAt(u, v), x = U(u), y = V(v);
    if (b === 'montanha' && k % 2) { g.fillStyle = 'rgba(250,246,236,.85)'; g.strokeStyle = 'rgba(70,62,55,.75)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 6, y + 4); g.lineTo(x, y - 6); g.lineTo(x + 6, y + 4); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + 1.5, y + 4); g.stroke(); }
    else if ((b === 'floresta' || b === 'vale') && k % 3) { g.fillStyle = b === 'vale' ? 'rgba(52,92,70,.75)' : 'rgba(58,98,48,.75)'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.arc(x + 3, y + 1, 2.2, 0, 7); g.fill(); }
    else if (b === 'campo' && k % 4 === 0) { g.strokeStyle = 'rgba(120,110,50,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 1.5, y - 4); g.moveTo(x + 2, y); g.lineTo(x + 2.5, y - 4); g.stroke(); }
  }
  if (world.biomeAt) { g.fillStyle = 'rgba(255,255,255,.18)'; for (let k = 0; k < 40; k++) { const u = R(), v = R(); if (world.biomeAt(u, v) === 'vale') { g.beginPath(); g.ellipse(U(u), V(v), 16, 5, 0, 0, 7); g.fill(); } } }
  g.restore();
  // frame
  g.strokeStyle = 'rgba(80,64,44,.6)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(M.x, M.y, M.s, M.s, 18); g.stroke();
  g.strokeStyle = 'rgba(80,64,44,.25)'; g.beginPath(); g.roundRect(M.x + 5, M.y + 5, M.s - 10, M.s - 10, 14); g.stroke();
  // compass
  const cx = M.x + M.s - 34, cy = M.y + M.s - 36; g.strokeStyle = 'rgba(80,64,44,.7)'; g.fillStyle = 'rgba(80,64,44,.7)'; g.lineWidth = 1;
  g.beginPath(); g.moveTo(cx, cy - 18); g.lineTo(cx + 5, cy); g.lineTo(cx, cy + 18); g.lineTo(cx - 5, cy); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(cx, cy - 18); g.lineTo(cx + 5, cy); g.lineTo(cx - 5, cy); g.fill();
  g.font = '700 11px "Shippori Mincho", Georgia, serif'; g.textAlign = 'center'; g.fillText('N', cx, cy - 22);

  // region markers
  const markers = world.regions.map(r => ({ r, x: U(r.u), y: V(r.v) }));
  markers.forEach(({ r, x, y }) => {
    const sel = selected === r.id;
    g.fillStyle = sel ? '#b3402a' : 'rgba(250,246,236,.95)'; g.strokeStyle = 'rgba(60,45,30,.85)'; g.lineWidth = sel ? 2 : 1.4;
    g.beginPath(); g.arc(x, y, sel ? 9 : 7, 0, 7); g.fill(); g.stroke();
    g.fillStyle = sel ? '#fff' : '#5a4632'; g.beginPath(); g.arc(x, y, sel ? 3.5 : 2.5, 0, 7); g.fill();
    g.font = `${sel ? 700 : 500} 11.5px "Shippori Mincho", Georgia, serif`; const tw = g.measureText(r.name).width;
    const lx = clamp(x, M.x + tw / 2 + 10, M.x + M.s - tw / 2 - 10), ly = y - 16;
    g.fillStyle = sel ? 'rgba(179,64,42,.92)' : 'rgba(250,246,236,.85)'; g.beginPath(); g.roundRect(lx - tw / 2 - 7, ly - 11, tw + 14, 18, 9); g.fill();
    g.fillStyle = sel ? '#fff' : '#3d2f22'; g.textAlign = 'center'; g.fillText(r.name, lx, ly + 2);
  });
  return { markers, rect: M };
}
