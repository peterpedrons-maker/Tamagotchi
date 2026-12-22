// Small things that fly off under the finger: soil, powder, sparks, and rings where something was tapped.
import { $ } from './kit.js';
export function createMotes(calm) {
  const cv = $('motes'), g = cv.getContext('2d'); let L = [], w = 0, h = 0, k = 1, dirty = false; const R = (a, b) => a + Math.random() * (b - a);
  const size = () => { w = innerWidth; h = innerHeight; k = Math.min(2, devicePixelRatio || 1); cv.width = w * k; cv.height = h * k; }; size(); addEventListener('resize', size);
  const add = o => { if (L.length < 260) L.push({ t: 0, vx: 0, vy: 0, g: 0, ...o }); };
  return {
    soil(x, y, n = 5) { if (calm) n = 1; while (n--) add({ k: 'dot', x: x + R(-12, 12), y: y + R(-8, 8), vx: R(-95, 95), vy: R(-190, -40), g: 620, r: R(1.5, 4.6), d: R(.4, .8), c: ['#2b1711', '#4a2a1c', '#6d422b', '#160b0c'][Math.floor(R(0, 4))] }); },
    powder(x, y, n = 3) { if (calm) n = 1; while (n--) add({ k: 'puff', x: x + R(-16, 16), y: y + R(-16, 16), vx: R(-14, 14), vy: R(-6, 26), r: R(5, 15), d: R(.5, 1.1), c: '#e9e6ff' }); },
    spark(x, y, n = 12) { if (calm) n = 4; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + R(-.2, .2), v = R(50, 170); add({ k: 'star', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: R(3, 7), d: R(.35, .8), c: i % 3 ? '#ffd98a' : '#fff7df' }); } },
    glint(x, y) { add({ k: 'star', x, y, r: 11, d: .9, c: '#fff3cf', still: true }); },
    ring(x, y, c = '#d9a24e', r = 22) { add({ k: 'ring', x, y, r, d: .42, c }); },
    tick(dt) {
      if (!L.length) { if (dirty) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); dirty = false; } return; } dirty = true; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
      L = L.filter(p => (p.t += dt) < p.d); for (const p of L) { const u = p.t / p.d; p.vy += p.g * dt; if (!p.still) { const f = p.k === 'dot' ? 1 : Math.exp(-dt * 4); p.vx *= f; p.vy *= f; } p.x += p.vx * dt; p.y += p.vy * dt; g.fillStyle = g.strokeStyle = p.c;
        if (p.k === 'dot') { g.globalAlpha = 1 - u * u; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill(); } else if (p.k === 'puff') { g.globalAlpha = .22 * (1 - u); g.beginPath(); g.arc(p.x, p.y, p.r * (1 + u), 0, 6.3); g.fill(); } else if (p.k === 'ring') { g.globalAlpha = 1 - u; g.lineWidth = 2.5 * (1 - u) + .5; g.beginPath(); g.arc(p.x, p.y, p.r * (.35 + .65 * u), 0, 6.3); g.stroke(); }
        else { const r = p.r * (p.still ? Math.sin(u * 3.14) : 1 - u); g.globalAlpha = 1; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * .7854 + (p.still ? u : 0), q = i % 2 ? r * .28 : r; g.lineTo(p.x + Math.cos(a) * q, p.y + Math.sin(a) * q); } g.fill(); } } g.globalAlpha = 1;
    },
  };
}
