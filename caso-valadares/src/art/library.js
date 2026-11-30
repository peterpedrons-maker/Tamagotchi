// The library of the Valadares house, drawn as layered vector art (400 × 520 units).
// Everything is plain SVG so the camera can zoom anywhere and stay sharp.

let seed = 11;
const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const f = n => n.toFixed(1);

export const DEFS = `
<defs>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22403f"/><stop offset=".6" stop-color="#2c4f4d"/><stop offset="1" stop-color="#203a39"/></linearGradient>
  <pattern id="damask" width="34" height="40" patternUnits="userSpaceOnUse">
    <path d="M17 4 C21 10 27 12 17 20 C7 12 13 10 17 4 Z" fill="#a9cbbd" opacity=".22"/>
    <path d="M17 20 C19 26 24 28 17 34 C10 28 15 26 17 20 Z" fill="none" stroke="#a9cbbd" stroke-width=".8" opacity=".3"/>
    <circle cx="0" cy="20" r="1.6" fill="#a9cbbd" opacity=".3"/><circle cx="34" cy="20" r="1.6" fill="#a9cbbd" opacity=".3"/>
    <path d="M0 0 Q8 6 0 12 M34 0 Q26 6 34 12" stroke="#a9cbbd" stroke-width=".6" fill="none" opacity=".2"/>
  </pattern>
  <pattern id="grainWood" width="60" height="14" patternUnits="userSpaceOnUse">
    <path d="M0 3 Q15 1 30 3 T60 3 M0 8 Q18 10 34 7 T60 8 M0 12 Q10 11 22 12.5 T60 12" stroke="#000" stroke-width=".6" fill="none" opacity=".18"/>
    <ellipse cx="42" cy="7.5" rx="3" ry="1.2" fill="none" stroke="#000" stroke-width=".5" opacity=".18"/>
  </pattern>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#83512f"/><stop offset="1" stop-color="#4c2b18"/></linearGradient>
  <linearGradient id="woodDark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#341d11"/><stop offset=".45" stop-color="#5e3823"/><stop offset=".55" stop-color="#5a3521"/><stop offset="1" stop-color="#2f1a0f"/></linearGradient>
  <linearGradient id="woodTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a06a42"/><stop offset="1" stop-color="#7a4a2c"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f2e1c"/><stop offset=".5" stop-color="#6a4027"/><stop offset="1" stop-color="#3a2013"/></linearGradient>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1a30"/><stop offset=".7" stop-color="#243a60"/><stop offset="1" stop-color="#34507a"/></linearGradient>
  <linearGradient id="curtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e2230"/><stop offset=".18" stop-color="#a94352"/><stop offset=".34" stop-color="#7a2834"/><stop offset=".55" stop-color="#b24b5a"/><stop offset=".74" stop-color="#7a2834"/><stop offset="1" stop-color="#9d3a48"/></linearGradient>
  <linearGradient id="leather" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a4433"/><stop offset=".6" stop-color="#6d281d"/><stop offset="1" stop-color="#461711"/></linearGradient>
  <radialGradient id="leatherHi" cx=".35" cy=".25" r=".6"><stop offset="0" stop-color="#e08a6a" stop-opacity=".45"/><stop offset="1" stop-color="#e08a6a" stop-opacity="0"/></radialGradient>
  <linearGradient id="velvet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f7550"/><stop offset="1" stop-color="#1e3d29"/></linearGradient>
  <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dc8c"/><stop offset=".5" stop-color="#d1a04a"/><stop offset="1" stop-color="#8a5c1f"/></linearGradient>
  <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d9c66"/><stop offset=".7" stop-color="#2a6340"/><stop offset="1" stop-color="#1b4029"/></linearGradient>
  <linearGradient id="inlay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5a3c"/><stop offset="1" stop-color="#244a31"/></linearGradient>
  <linearGradient id="porcelain" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9d2c6"/></linearGradient>
  <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf5e6"/><stop offset="1" stop-color="#e2d6bb"/></linearGradient>
  <linearGradient id="moonBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9cdf2" stop-opacity=".28"/><stop offset="1" stop-color="#b9cdf2" stop-opacity="0"/></linearGradient>
  <linearGradient id="rug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a2b37"/><stop offset="1" stop-color="#4a1a24"/></linearGradient>
  <radialGradient id="lampGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe3a3" stop-opacity=".75"/><stop offset=".35" stop-color="#ffc66a" stop-opacity=".22"/><stop offset="1" stop-color="#ffb24a" stop-opacity="0"/></radialGradient>
  <radialGradient id="moonGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f4e7c5" stop-opacity=".55"/><stop offset="1" stop-color="#f4e7c5" stop-opacity="0"/></radialGradient>
  <radialGradient id="holeLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#000" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="holeSoft" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="vignette" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="glossV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="skin" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#f6cfae"/><stop offset="1" stop-color="#d79c79"/></radialGradient>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4"/></filter>
  <filter id="softer" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 0 0 0 .42  0 0 0 0 .35  0 0 0 .55 0"/>
  </filter>
  <mask id="dark">
    <rect y="-130" width="400" height="800" fill="#fff"/>
    <ellipse cx="312" cy="392" rx="170" ry="150" fill="url(#holeLamp)"/>
    <ellipse cx="205" cy="200" rx="90" ry="140" fill="url(#holeSoft)"/>
    <ellipse cx="235" cy="440" rx="120" ry="60" fill="url(#holeSoft)"/>
  </mask>
  <clipPath id="winClip"><path d="M164 258 L164 120 A41 41 0 0 1 246 120 L246 258 Z"/></clipPath>
</defs>`;

function books() {
  const cols = ['#8c2f39', '#2f5b6b', '#c8922e', '#3f6b45', '#6b4a8c', '#a8574a', '#d9c7a2', '#244a5a', '#7a2f24', '#b0893c', '#4e3b2a', '#5d7a8c'];
  const shelfY = [118, 174, 230, 286, 342]; let s = '';
  shelfY.forEach((sy, si) => {
    const top = si === 0 ? 80 : shelfY[si - 1] + 7; let x = 18;
    s += `<rect x="16" y="${top - 1}" width="106" height="${sy - top + 1}" fill="#1c0f08"/>`;
    while (x < 118) {
      const r = R();
      if (si === 1 && x > 84 && x < 92) { s += globe(x + 11, sy); x += 24; continue; }
      if (si === 3 && x > 30 && x < 38) { // a stack lying flat
        for (let k = 0; k < 4; k++) { const c = cols[(R() * cols.length) | 0]; s += `<rect x="${f(x)}" y="${f(sy - 6 - k * 6)}" width="${f(22 - k * 2)}" height="5.6" rx="1" fill="${c}"/><rect x="${f(x)}" y="${f(sy - 3.6 - k * 6)}" width="${f(22 - k * 2)}" height=".8" fill="#000" opacity=".25"/>`; }
        x += 26; continue;
      }
      if (si === 4 && x > 96 && x < 104) { s += `<path d="M${f(x)} ${sy} L${f(x)} ${sy - 18} L${f(x + 6)} ${sy - 18} L${f(x + 6)} ${sy - 6} L${f(x + 14)} ${sy - 6} L${f(x + 14)} ${sy} Z" fill="url(#brass)"/>`; x += 16; continue; }
      const w = 4.6 + R() * 6.5, h = Math.min(sy - top - 3, 26 + R() * 18), c = cols[(r * cols.length) | 0];
      if (x + w > 120) break;
      const lean = R() < 0.07 ? (R() < 0.5 ? -1 : 1) * (6 + R() * 6) : 0;
      const band = R() < 0.6 ? `<rect x="${f(x)}" y="${f(sy - h + 4)}" width="${f(w)}" height="1.6" fill="#f2cf7a" opacity=".6"/><rect x="${f(x)}" y="${f(sy - h + 7)}" width="${f(w)}" height=".7" fill="#f2cf7a" opacity=".45"/>` : '';
      const label = R() < 0.4 ? `<rect x="${f(x + w * 0.22)}" y="${f(sy - h * 0.55)}" width="${f(w * 0.56)}" height="${f(h * 0.18)}" fill="#efe3c4" opacity=".75" rx=".5"/>` : '';
      s += `<g transform="rotate(${f(lean)} ${f(x + (lean > 0 ? w : 0))} ${sy})"><rect x="${f(x)}" y="${f(sy - h)}" width="${f(w)}" height="${f(h)}" fill="${c}" rx="1"/><rect x="${f(x)}" y="${f(sy - h)}" width="${f(w * 0.25)}" height="${f(h)}" fill="#fff" opacity=".1"/><rect x="${f(x + w * 0.8)}" y="${f(sy - h)}" width="${f(w * 0.2)}" height="${f(h)}" fill="#000" opacity=".22"/>${band}${label}</g>`;
      x += w + (lean ? 4 : 0.5);
    }
    s += `<rect x="12" y="${sy}" width="114" height="7" fill="url(#wood)"/><rect x="12" y="${sy}" width="114" height="1.4" fill="#b07a4c" opacity=".7"/><rect x="16" y="${sy + 7}" width="106" height="4" fill="#000" opacity=".35"/>`;
  });
  return s;
}
function globe(cx, sy) {
  return `<g><path d="M${cx - 7} ${sy} L${cx + 7} ${sy} L${cx + 4} ${sy - 4} L${cx - 4} ${sy - 4} Z" fill="url(#brass)"/><path d="M${cx} ${sy - 4} L${cx} ${sy - 8}" stroke="url(#brass)" stroke-width="1.6"/>
    <circle cx="${cx}" cy="${sy - 19}" r="11" fill="#2f6a78"/><path d="M${cx - 9} ${sy - 24} Q${cx - 2} ${sy - 18} ${cx + 3} ${sy - 27} Q${cx + 8} ${sy - 21} ${cx + 9} ${sy - 15} Q${cx + 2} ${sy - 12} ${cx - 3} ${sy - 15} Z" fill="#c9b27a"/>
    <path d="M${cx - 13} ${sy - 19} A13 13 0 0 0 ${cx + 9} ${sy - 9}" stroke="url(#brass)" stroke-width="1.4" fill="none"/><circle cx="${cx - 4}" cy="${sy - 24}" r="3" fill="#fff" opacity=".25"/></g>`;
}

function rug() {
  const cx = 236, cy = 484; let s = `<ellipse cx="${cx}" cy="${cy}" rx="174" ry="35" fill="#e8d6b0" opacity=".5"/><ellipse cx="${cx}" cy="${cy}" rx="172" ry="34" fill="url(#rug)"/>`;
  s += `<ellipse cx="${cx}" cy="${cy}" rx="163" ry="30.5" fill="none" stroke="#d8a24c" stroke-width="1.6" opacity=".8"/><ellipse cx="${cx}" cy="${cy}" rx="150" ry="26" fill="none" stroke="#d8a24c" stroke-width="1.6" opacity=".8"/>`;
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2, x = cx + Math.cos(a) * 156.5, y = cy + Math.sin(a) * 28.2; s += `<path d="M${f(x)} ${f(y - 2.6)} L${f(x + 3.4)} ${f(y)} L${f(x)} ${f(y + 2.6)} L${f(x - 3.4)} ${f(y)} Z" fill="${i % 2 ? '#2f5b6b' : '#e2b866'}" opacity=".85"/>`; }
  s += `<ellipse cx="${cx}" cy="${cy}" rx="120" ry="19" fill="none" stroke="#2f5b6b" stroke-width="1" opacity=".55"/>`;
  s += `<ellipse cx="${cx}" cy="${cy}" rx="62" ry="11.5" fill="#2f5b6b" opacity=".75"/><ellipse cx="${cx}" cy="${cy}" rx="54" ry="9.5" fill="none" stroke="#e2b866" stroke-width="1"/>`;
  s += `<path d="M${cx - 50} ${cy} Q${cx} ${cy - 16} ${cx + 50} ${cy} Q${cx} ${cy + 16} ${cx - 50} ${cy} Z" fill="#8c3040" opacity=".9"/><ellipse cx="${cx}" cy="${cy}" rx="14" ry="3.4" fill="#e2b866"/>`;
  for (const k of [-1, 1]) { s += `<path d="M${cx + k * 90} ${cy - 3} q${k * 8} 3 0 6 q${k * -8} -3 0 -6 Z" fill="#e2b866" opacity=".8"/><circle cx="${cx + k * 30}" cy="${cy}" r="2" fill="#e2b866"/><circle cx="${cx + k * 104}" cy="${cy}" r="2.4" fill="#2f5b6b"/>`; }
  for (let i = 0; i < 60; i++) { const a = Math.PI * 0.08 + i / 59 * Math.PI * 0.84, x = cx + Math.cos(a) * 172, y = cy + Math.sin(a) * 34; s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + Math.cos(a) * 5)}" y2="${f(y + Math.sin(a) * 4)}" stroke="#e8d6b0" stroke-width=".8" opacity=".7"/>`; }
  return s;
}

function rain() {
  let s = ''; for (let i = 0; i < 34; i++) { const x = 160 + R() * 92, y = 76 + R() * 190, d = (R() * -0.8).toFixed(2); s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - 3)}" y2="${f(y + 13)}" style="animation-delay:${d}s"/>`; }
  let drops = ''; for (let i = 0; i < 26; i++) { const x = 166 + R() * 78, y = 90 + R() * 160, r = 0.7 + R() * 1.4; drops += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#cfe0ff" opacity=".35"/><circle cx="${f(x - r * 0.3)}" cy="${f(y - r * 0.3)}" r="${f(r * 0.35)}" fill="#fff" opacity=".7"/>`; }
  return `<g class="rain">${s}</g>${drops}`;
}

function planks() {
  let s = '';
  for (let x = -300; x <= 700; x += 40) s += `<line x1="${f(200 + (x - 200) * 0.3)}" y1="372" x2="${x}" y2="520"/>`;
  [384, 400, 420, 446, 478, 516].forEach((y, i) => { s += `<line x1="0" y1="${y}" x2="400" y2="${y}" opacity="${0.25 + i * 0.05}"/>`; });
  return `<g stroke="#20110a" stroke-width="1.1" opacity=".7">${s}</g>`;
}

function augusto() {
  // the host of the party, deeply asleep in his armchair
  return `<g id="augusto">
    <path d="M40 394 C42 386 56 382 66 382 C80 382 94 388 96 396 L104 452 L32 452 Z" fill="url(#velvet)"/>
    <path d="M58 384 L66 412 L74 384" fill="#f4efe6"/><path d="M62 388 L66 396 L70 388 Z" fill="#7a2030"/>
    <path d="M48 392 L60 420 M84 392 L72 420" stroke="#173322" stroke-width="2.6" fill="none"/>
    <path d="M70 404 Q80 410 88 404" stroke="url(#brass)" stroke-width="1" fill="none"/>
    <ellipse cx="58" cy="430" rx="9" ry="6" fill="url(#skin)"/><ellipse cx="74" cy="432" rx="9" ry="6" fill="url(#skin)"/>
    <path d="M40 448 C60 444 96 446 116 458 L136 492 L124 498 L104 470 C88 462 60 464 40 462 Z" fill="#2c2632"/>
    <path d="M44 450 C66 450 96 456 112 470 L118 496 L106 500 L96 474 C80 468 60 466 44 464 Z" fill="#3a3340"/>
    <path d="M118 494 L140 492 Q146 496 140 500 L118 502 Z" fill="#1a1414"/><path d="M106 498 L124 500 Q128 504 122 507 L104 506 Z" fill="#1a1414"/>
    <g transform="rotate(-16 64 372)">
      <ellipse cx="64" cy="374" rx="14" ry="16" fill="url(#skin)" stroke="#4a2a1c" stroke-width=".8"/>
      <path d="M50 372 C48 358 56 354 60 356 M78 372 C80 358 72 354 68 356" stroke="#ece8e2" stroke-width="5" stroke-linecap="round" fill="none"/>
      <ellipse cx="60" cy="362" rx="5" ry="2.4" fill="#fff" opacity=".35"/>
      <path d="M56 375 Q59 377 62 375 M66 375 Q69 377 72 375" stroke="#3a2016" stroke-width="1.2" fill="none" stroke-linecap="round"/>
      <path d="M52 382 C56 378 61 379 64 381 C67 379 72 378 76 382 C72 386 67 385 64 384 C61 385 56 386 52 382 Z" fill="#f3f0ea" stroke="#bdb6ab" stroke-width=".5"/>
      <ellipse cx="64" cy="387" rx="2.2" ry="1.4" fill="#7a3a2a"/>
      <circle cx="54" cy="379" r="3" fill="#e0866f" opacity=".35"/><circle cx="74" cy="379" r="3" fill="#e0866f" opacity=".35"/>
    </g>
    <g class="zzz" font-family="Fraunces, Georgia, serif" font-weight="800" fill="#f4ead9"><text x="82" y="352" font-size="9">z</text><text x="90" y="340" font-size="12">z</text><text x="100" y="324" font-size="15">Z</text></g>
  </g>`;
}

export function libraryScene() {
  seed = 11;
  return `
  <g id="layer-wall">
    <rect y="-130" width="400" height="140" fill="#17120f"/>
    ${Array.from({ length: 5 }, (_, i) => `<rect x="${i * 88 - 12}" y="-130" width="16" height="130" fill="#2a1a10"/><rect x="${i * 88 - 12}" y="-130" width="3" height="130" fill="#4a2e1c"/>`).join('')}
    <rect y="-22" width="400" height="22" fill="#2a1a10"/><rect y="-6" width="400" height="6" fill="#3e2416"/>
    <rect width="400" height="330" fill="url(#wall)"/>
    <rect width="400" height="300" fill="url(#damask)"/>
    <rect y="20" width="400" height="80" fill="#000" opacity=".12"/>
    <rect width="400" height="14" fill="#2e1a10"/><rect y="14" width="400" height="5" fill="#5b3622"/>
    ${Array.from({ length: 40 }, (_, i) => `<rect x="${i * 10 + 2}" y="14" width="5" height="4" fill="#3e2416"/>`).join('')}
    <rect y="19" width="400" height="2" fill="#93613f" opacity=".7"/>
    <rect y="292" width="400" height="80" fill="url(#wood)"/><rect y="292" width="400" height="80" fill="url(#grainWood)"/>
    <rect y="288" width="400" height="8" fill="#6e4430"/><rect y="288" width="400" height="1.6" fill="#b07a4c"/>
    ${[[140, 60], [210, 60], [356, 44]].map(([x, w]) => `<rect x="${x}" y="306" width="${w}" height="52" rx="3" fill="#000" opacity=".12"/><rect x="${x}" y="306" width="${w}" height="52" rx="3" fill="none" stroke="#2c170c" stroke-width="2"/><rect x="${x + 1}" y="307" width="${w - 2}" height="1" fill="#b07a4c" opacity=".5"/>`).join('')}
  </g>
  <g id="layer-floor">
    <rect y="372" width="400" height="290" fill="url(#floor)"/>
    <rect y="372" width="400" height="290" fill="url(#grainWood)" opacity=".7"/>
    <rect y="520" width="400" height="142" fill="#2a160c"/><rect y="520" width="400" height="142" fill="url(#grainWood)" opacity=".6"/>
    ${[548, 590, 640].map(y => `<line x1="0" y1="${y}" x2="400" y2="${y}" stroke="#1a0d06" stroke-width="1.2" opacity=".6"/>`).join('')}
    ${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 40 - 260}" y1="520" x2="${i * 52 - 360}" y2="662" stroke="#1a0d06" stroke-width="1.1" opacity=".55"/>`).join('')}
    ${planks()}
    <rect y="372" width="400" height="8" fill="#000" opacity=".3"/>
    <polygon points="168,268 244,268 330,520 140,520" fill="url(#moonBeam)" style="mix-blend-mode:screen"/>
    <ellipse cx="238" cy="488" rx="176" ry="36" fill="#000" opacity=".25" filter="url(#soft)"/>
    ${rug()}
  </g>

  <g id="window">
    <path d="M154 268 L154 118 A51 51 0 0 1 256 118 L256 268 Z" fill="#2c180d"/>
    <path d="M160 268 L160 120 A45 45 0 0 1 250 120 L250 268 Z" fill="#4a2c1a"/>
    <g clip-path="url(#winClip)">
      <rect x="160" y="70" width="92" height="200" fill="url(#sky)"/>
      <circle cx="222" cy="112" r="34" fill="url(#moonGlow)"/>
      <circle cx="222" cy="112" r="11" fill="#f4e7c5"/><circle cx="218" cy="109" r="2" fill="#e2d2a8"/><circle cx="226" cy="115" r="1.4" fill="#e2d2a8"/>
      <path d="M160 150 Q180 140 196 148 Q214 136 232 146 Q244 140 252 146 L252 160 L160 160 Z" fill="#2e4468" opacity=".7"/>
      <path d="M160 222 Q186 204 208 216 Q230 200 252 212 L252 270 L160 270 Z" fill="#101b2e"/>
      <path d="M170 224 L176 198 L182 224 Z M188 218 L195 186 L202 218 Z M232 214 L238 192 L244 214 Z" fill="#0b1424"/>
      ${rain()}
      <rect class="flash" x="160" y="70" width="92" height="200" fill="#e8f0ff"/>
    </g>
    <path d="M205 76 L205 268 M164 168 L246 168 M164 222 L246 222" stroke="#3a2214" stroke-width="3.5"/>
    <path d="M206 76 L206 268" stroke="#93613f" stroke-width=".8" opacity=".6"/>
    <path d="M168 92 Q172 84 180 80" stroke="#fff" stroke-width="2" opacity=".18" fill="none"/>
    <rect x="146" y="266" width="118" height="10" rx="2" fill="#6e4430"/><rect x="146" y="266" width="118" height="2" fill="#b07a4c"/><rect x="150" y="276" width="110" height="4" fill="#000" opacity=".3"/>
    <g id="cat" transform="translate(176 232)">
      <path d="M0 34 C-2 16 4 8 12 7 L13 0 L18 6 L23 0 L25 8 C32 11 33 22 30 34 Z" fill="#141018"/>
      <path d="M28 34 C40 34 44 24 39 17" stroke="#141018" stroke-width="4.2" fill="none" stroke-linecap="round" class="tail"/>
      <g class="blink"><ellipse cx="14" cy="15" rx="2" ry="1.5" fill="#f2cf5a"/><ellipse cx="21" cy="15" rx="2" ry="1.5" fill="#f2cf5a"/>
      <path d="M14 14 L14 16.4 M21 14 L21 16.4" stroke="#141018" stroke-width=".7"/></g>
    </g>
  </g>
  <g id="curtains">
    <path class="sway" d="M124 36 L170 36 C164 120 174 210 162 300 C150 306 132 306 116 300 C126 210 118 120 124 36 Z" fill="url(#curtain)"/>
    <path class="sway sway2" d="M286 36 L240 36 C246 120 236 210 248 300 C260 306 278 306 294 300 C284 210 292 120 286 36 Z" fill="url(#curtain)"/>
    <path d="M118 210 Q140 222 166 206" stroke="url(#brass)" stroke-width="3" fill="none"/><path d="M292 210 Q270 222 244 206" stroke="url(#brass)" stroke-width="3" fill="none"/>
    <circle cx="118" cy="210" r="3.5" fill="url(#brass)"/><circle cx="292" cy="210" r="3.5" fill="url(#brass)"/>
    <path d="M116 26 L294 26 L294 50 ${Array.from({ length: 9 }, (_, i) => `Q${289 - i * 20} 62 ${284 - i * 20} 50`).join(' ')} Q${119} 58 116 50 Z" fill="#c8922e"/>
    <path d="M116 26 L294 26 L294 31 L116 31 Z" fill="#9c6c1e"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${284 - i * 20} 50 L${284 - i * 20} 60" stroke="#9c6c1e" stroke-width="1"/><circle cx="${284 - i * 20}" cy="61.5" r="1.8" fill="#e8b44c"/>`).join('')}
    <rect x="110" y="21" width="190" height="6" rx="3" fill="url(#brass)"/><circle cx="110" cy="24" r="4.5" fill="url(#brass)"/><circle cx="300" cy="24" r="4.5" fill="url(#brass)"/>
  </g>

  <g id="bookshelf">
    <rect x="8" y="62" width="122" height="312" fill="url(#woodDark)"/>
    <rect x="8" y="62" width="122" height="312" fill="url(#grainWood)" opacity=".6"/>
    ${books()}
    <rect x="4" y="54" width="130" height="10" rx="2" fill="url(#woodTop)"/><rect x="4" y="54" width="130" height="2" fill="#c08a5c"/>
    <rect x="8" y="64" width="6" height="310" fill="#000" opacity=".25"/><rect x="18" y="64" width="22" height="310" fill="url(#glossV)"/><ellipse cx="69" cy="376" rx="66" ry="5" fill="#000" opacity=".5" filter="url(#soft)"/>
    <g transform="translate(96 40)"><path d="M3 14 L21 14 L18 24 L6 24 Z" fill="#a8574a"/><rect x="2" y="12" width="20" height="3" rx="1" fill="#c06a5a"/>
      <path d="M12 13 C6 3 2 1 -2 -6 M12 13 C12 3 14 -4 16 -10 M12 13 C17 5 23 1 28 0 M12 13 C8 6 9 0 6 -4" stroke="#4f8a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="-1" cy="-5" rx="4" ry="2" fill="#5f9a52" transform="rotate(-30 -1 -5)"/><ellipse cx="16" cy="-9" rx="4" ry="2" fill="#5f9a52" transform="rotate(-70 16 -9)"/><ellipse cx="27" cy="0" rx="4" ry="2" fill="#5f9a52"/></g>
  </g>

  <g id="chandelier">
    <path d="M200 -130 L200 -64" stroke="#3a2a18" stroke-width="2"/>
    <ellipse cx="200" cy="-60" rx="8" ry="4" fill="url(#brass)"/>
    <path d="M160 -44 Q200 -26 240 -44 M172 -44 Q200 -34 228 -44" stroke="url(#brass)" stroke-width="2.4" fill="none"/>
    <path d="M200 -58 L200 -30" stroke="url(#brass)" stroke-width="3"/><circle cx="200" cy="-28" r="4" fill="url(#brass)"/>
    ${[160, 180, 200, 220, 240].map((x, i) => `<rect x="${x - 2}" y="-58" width="4" height="12" rx="1" fill="#efe6d2"/><path d="M${x} -60 Q${x + 1.4} -63 ${x} -65 Q${x - 1.4} -63 ${x} -60 Z" fill="#3a2a18"/>${Array.from({ length: 3 }, (_, k) => `<path d="M${x - 1.6} ${-42 + k * 5} L${x} ${-38 + k * 5} L${x + 1.6} ${-42 + k * 5} L${x} ${-46 + k * 5} Z" fill="#cfe0f2" opacity=".55"/>`).join('')}`).join('')}
  </g>
  <g id="paintingWrap"><g id="painting" transform="rotate(5 326 66)">
    <rect x="288" y="24" width="76" height="86" rx="3" fill="#000" opacity=".35" filter="url(#soft)" transform="translate(3 4)"/>
    <rect x="288" y="24" width="76" height="86" rx="3" fill="url(#brass)"/>
    <rect x="292" y="28" width="68" height="78" rx="2" fill="none" stroke="#7a521c" stroke-width="1.2"/>
    <rect x="297" y="33" width="58" height="68" fill="#24321f"/>
    <ellipse cx="326" cy="100" rx="24" ry="14" fill="#1f3a28"/><path d="M314 92 L326 100 L338 92" fill="#f4efe6"/>
    <ellipse cx="326" cy="66" rx="12" ry="14" fill="#dba783"/>
    <path d="M313 64 C312 52 318 50 321 51 M339 64 C340 52 334 50 331 51" stroke="#e8e4de" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M317 74 C321 71 324 72 326 73.5 C328 72 331 71 335 74 C331 77 328 76 326 75.5 C324 76 321 77 317 74 Z" fill="#efebe4"/>
    <circle cx="321" cy="66" r="1.3" fill="#1a1410"/><circle cx="331" cy="66" r="1.3" fill="#1a1410"/>
    <rect x="297" y="33" width="58" height="68" fill="url(#vignette)" opacity=".6"/>
  </g></g>

  <g id="clock">
    <rect x="300" y="140" width="54" height="236" fill="#000" opacity=".3" filter="url(#soft)" transform="translate(4 4)"/>
    <path d="M298 138 Q327 108 356 138 L356 150 L298 150 Z" fill="#5e3823"/><circle cx="327" cy="118" r="4" fill="url(#brass)"/>
    <rect x="302" y="148" width="50" height="228" fill="url(#woodDark)"/><rect x="302" y="148" width="50" height="228" fill="url(#grainWood)" opacity=".6"/>
    <rect x="296" y="146" width="62" height="6" fill="#7a4a2e"/><rect x="296" y="146" width="62" height="1.5" fill="#b07a4c"/>
    <circle cx="327" cy="176" r="19" fill="url(#brass)"/><circle cx="327" cy="176" r="16" fill="#f3e9d2"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<line x1="${f(327 + Math.sin(a) * 13)}" y1="${f(176 - Math.cos(a) * 13)}" x2="${f(327 + Math.sin(a) * 15)}" y2="${f(176 - Math.cos(a) * 15)}" stroke="#3a2418" stroke-width="${i % 3 ? 0.6 : 1.4}"/>`; }).join('')}
    <path d="M327 176 L319.5 171.5" stroke="#1d130c" stroke-width="2" stroke-linecap="round"/><path d="M327 176 L339 176" stroke="#1d130c" stroke-width="1.3" stroke-linecap="round"/><circle cx="327" cy="176" r="1.6" fill="#1d130c"/>
    <rect x="312" y="206" width="30" height="124" rx="13" fill="#140b06"/>
    <rect x="312" y="206" width="30" height="124" rx="13" fill="none" stroke="url(#brass)" stroke-width="1.4"/>
    <path d="M327 212 L327 296" stroke="url(#brass)" stroke-width="2"/><circle cx="327" cy="304" r="10" fill="url(#brass)"/><circle cx="324" cy="301" r="3" fill="#fff" opacity=".4"/>
    <path d="M316 214 L320 324" stroke="#fff" stroke-width="2" opacity=".08"/>
    <rect x="298" y="372" width="58" height="8" fill="#3a2114"/><rect x="302" y="148" width="18" height="228" fill="url(#glossV)"/>
  </g>
  <g id="fern" transform="translate(370 300)">
    <ellipse cx="0" cy="77" rx="14" ry="3" fill="#000" opacity=".45" filter="url(#soft)"/><path d="M-10 60 L10 60 L7 76 L-7 76 Z" fill="#7a3f2c"/><rect x="-12" y="58" width="24" height="4" rx="1" fill="#93503a"/>
    ${Array.from({ length: 9 }, (_, i) => { const a = -2.6 + i * 0.32, l = 34 + (i % 3) * 8; return `<path d="M0 58 Q${f(Math.cos(a) * l * 0.5)} ${f(58 + Math.sin(a) * l * 0.7 - 10)} ${f(Math.cos(a) * l)} ${f(58 + Math.sin(a) * l * 0.9)}" stroke="#3f7a3f" stroke-width="3" fill="none" stroke-linecap="round"/>`; }).join('')}
  </g>

  <g id="armchair">
    <ellipse cx="68" cy="506" rx="66" ry="10" fill="#000" opacity=".4" filter="url(#soft)"/>
    <path d="M16 404 C14 368 34 356 66 356 C100 356 118 368 116 404 L116 458 L16 458 Z" fill="url(#leather)"/>
    <path d="M16 404 C14 368 34 356 66 356 C100 356 118 368 116 404 L116 458 L16 458 Z" fill="url(#leatherHi)"/>
    ${[[36, 374], [54, 370], [76, 370], [96, 374], [44, 392], [66, 390], [88, 392]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#3a120d"/><path d="M${x - 6} ${y - 4} L${x} ${y} L${x + 6} ${y - 4}" stroke="#3a120d" stroke-width=".6" fill="none" opacity=".6"/>`).join('')}
  </g>
  ${augusto()}
  <g id="armchair-front">
    <rect x="4" y="414" width="28" height="60" rx="13" fill="url(#leather)"/><rect x="100" y="414" width="28" height="60" rx="13" fill="url(#leather)"/>
    <ellipse cx="18" cy="418" rx="12" ry="5" fill="#b05a44" opacity=".5"/><ellipse cx="114" cy="418" rx="12" ry="5" fill="#b05a44" opacity=".5"/>
    <rect x="10" y="470" width="112" height="13" rx="4" fill="#5a2018"/>
    <path d="M18 482 L20 500 M114 482 L112 500" stroke="#2a150c" stroke-width="5" stroke-linecap="round"/>
  </g>

  <g id="desk">
    <ellipse cx="240" cy="486" rx="120" ry="10" fill="#000" opacity=".45" filter="url(#soft)"/>
    <path d="M140 396 L338 396 L354 418 L124 418 Z" fill="url(#woodTop)"/>
    <path d="M152 399 L328 399 L340 414 L140 414 Z" fill="url(#inlay)"/>
    <path d="M152 399 L328 399 L340 414 L140 414 Z" fill="none" stroke="#d1a04a" stroke-width=".8" opacity=".7"/>
    <path d="M124 418 L354 418 L354 424 L124 424 Z" fill="#5b3622"/><path d="M124 418 L354 418" stroke="#c08a5c" stroke-width="1"/>
    <rect x="132" y="424" width="214" height="58" fill="url(#woodDark)"/><rect x="132" y="424" width="214" height="58" fill="url(#grainWood)" opacity=".6"/><rect x="132" y="424" width="214" height="26" fill="url(#gloss)"/>
    ${[[142, 432], [246, 432], [142, 456], [246, 456]].map(([x, y]) => `<rect x="${x}" y="${y}" width="90" height="20" rx="2" fill="#000" opacity=".12"/><rect x="${x}" y="${y}" width="90" height="20" rx="2" fill="none" stroke="#2a170d" stroke-width="1.5"/><path d="M${x + 38} ${y + 10} Q${x + 45} ${y + 15} ${x + 52} ${y + 10}" stroke="url(#brass)" stroke-width="2" fill="none"/>`).join('')}
    <!-- books, photo frame, inkwell -->
    <rect x="300" y="384" width="8" height="12" fill="#2f5b6b"/><rect x="292" y="388" width="30" height="5" fill="#8c2f39" rx="1"/><rect x="294" y="383" width="26" height="5" fill="#c8922e" rx="1"/>
    <g transform="translate(150 378)"><rect width="16" height="18" rx="1" fill="url(#brass)"/><rect x="2" y="2" width="12" height="14" fill="#d9c7a2"/><circle cx="8" cy="8" r="3" fill="#a07a5a"/><path d="M3 16 Q8 10 13 16" fill="#6b4a3a"/></g>
    <g transform="translate(178 388)"><rect width="10" height="8" rx="2" fill="#1d1a24"/><rect x="2" y="-2" width="6" height="3" fill="url(#brass)"/><path d="M8 -2 Q16 -14 20 -18" stroke="#efe3c4" stroke-width="1.6" fill="none"/></g>
    <g id="glasses" transform="translate(168 404) rotate(-8)"><circle cx="0" cy="0" r="4" fill="rgba(220,235,255,.25)" stroke="#2a1a14" stroke-width="1"/><circle cx="10" cy="0" r="4" fill="rgba(220,235,255,.25)" stroke="#2a1a14" stroke-width="1"/><path d="M4 0 L6 0 M-4 -1 L-10 3 M14 -1 L18 4" stroke="#2a1a14" stroke-width="1"/><path d="M-2 -2 L0 -3.4 M8 -2 L10 -3.4" stroke="#fff" stroke-width=".7" opacity=".8"/></g>
    <g id="pipe" transform="translate(288 394)"><path d="M0 0 L14 -3" stroke="#2a1a14" stroke-width="2" stroke-linecap="round"/><path d="M12 -6 L20 -6 L19 1 Q16 3 13 1 Z" fill="#6b3a22"/><ellipse cx="16" cy="-6" rx="4" ry="1.2" fill="#1a0f09"/></g>
    <!-- torn letter -->
    <g id="letter"><path d="M200 404 L228 400 L226 404 L231 406 L228 409 L233 412 L206 415 Z" fill="url(#paper)"/>
      <path d="M204 406 L222 403.5 M205 409 L224 406.5 M206 412 L218 410.5" stroke="#6b5a48" stroke-width=".5"/><circle cx="216" cy="411" r="2.6" fill="#a8434e"/><circle cx="215.4" cy="410.4" r=".8" fill="#e07a84"/></g>
    <!-- pen -->
    <path d="M240 411 L262 403" stroke="#1d130c" stroke-width="2.2" stroke-linecap="round"/><path d="M257.5 404.6 L262 403" stroke="url(#brass)" stroke-width="2.2" stroke-linecap="round"/>
    <!-- tipped teacup and spill -->
    <g id="teacup"><ellipse cx="282" cy="410" rx="22" ry="4" fill="#6b4024" opacity=".9"/><ellipse cx="278" cy="409" rx="6" ry="1.4" fill="#c9905c" opacity=".7"/>
      <ellipse cx="268" cy="405" rx="12" ry="3.4" fill="url(#porcelain)"/><ellipse cx="268" cy="404.4" rx="8" ry="2" fill="#e9e2d6"/>
      <g transform="rotate(-72 285 401)"><path d="M277 396 C277 390 293 390 295 396 L293 405 C291 410 279 410 277 405 Z" fill="url(#porcelain)"/><path d="M279 398 Q286 401 293 398" stroke="#5b86b8" stroke-width="1" fill="none"/><path d="M292 394 C298 392 300 399 294 401" stroke="#efe9df" stroke-width="2" fill="none"/></g></g>
    <!-- banker's lamp -->
    <g id="lamp">
      <rect x="310" y="390" width="28" height="6" rx="2" fill="url(#brass)"/>
      <path d="M324 390 L324 374" stroke="url(#brass)" stroke-width="2.6"/>
      <path d="M302 377 Q324 358 346 377 L342 382 L306 382 Z" fill="url(#shade)"/>
      <path d="M306 378 Q324 364 342 378" stroke="#8fd1a0" stroke-width="1" fill="none" opacity=".6"/>
      <path d="M306 382 L342 382" stroke="#fff1c2" stroke-width="2.4"/>
    </g>
  </g>

  <g id="newspaper" transform="translate(196 498) rotate(-10)">
    <path d="M2 4 L48 0 L50 16 L4 20 Z" fill="#000" opacity=".3" filter="url(#soft)"/>
    <path d="M0 0 L46 -4 L48 12 L2 16 Z" fill="#ece3cf"/><path d="M24 -2 L26 14" stroke="#cfc3a6" stroke-width=".8"/>
    <text x="3" y="3.6" font-family="Fraunces, serif" font-weight="800" font-size="4.2" fill="#2a1a14" transform="rotate(-5 3 3)">DIÁRIO DE MINAS</text>
    <path d="M4 8 L22 6.4 M4 10.4 L22 8.8 M4 12.8 L18 11.4 M28 5 L44 3.6 M28 7.4 L44 6 M28 9.8 L42 8.6" stroke="#6b5a48" stroke-width=".6"/>
    <rect x="29" y="10.6" width="12" height="4" fill="#9a8c74" transform="rotate(-5 29 10.6)"/>
  </g>
  <g id="earring" transform="translate(146 496)">
    <ellipse cx="0" cy="3" rx="5" ry="1.6" fill="#000" opacity=".35"/>
    <circle cx="0" cy="0" r="3.6" fill="url(#porcelain)"/><circle cx="-1.1" cy="-1.1" r="1.1" fill="#fff"/>
    <path d="M0 -3.6 C-2 -8 2 -10 3 -7" stroke="url(#brass)" stroke-width="1.1" fill="none"/>
    <path class="glint" d="M5 -6 L6 -3 L9 -2 L6 -1 L5 2 L4 -1 L1 -2 L4 -3 Z" fill="#fff"/>
  </g>

  <g id="lighting" pointer-events="none">
    <rect y="-130" width="400" height="800" fill="#0a0612" opacity=".55" mask="url(#dark)"/>
    <g class="flicker" style="mix-blend-mode:screen"><ellipse cx="322" cy="398" rx="150" ry="122" fill="url(#lampGlow)"/></g>
    <g class="flash" style="mix-blend-mode:screen">
      <rect y="-130" width="400" height="800" fill="#cfdcff" opacity=".1"/>
      <polygon points="150,382 262,382 340,520 96,520" fill="#e3ecff" opacity=".42"/>
      <path d="M206 382 L218 520 M128 450 L300 450" stroke="#1a1426" stroke-width="7" opacity=".55"/>
    </g>
    <g stroke="#fff4d6" stroke-linecap="round" opacity=".35"><path d="M196 386 L210 384" stroke-width="1"/><path d="M228 392 L250 389" stroke-width=".8"/><path d="M172 398 L186 396" stroke-width=".8"/></g>
    <g class="dust">${Array.from({ length: 16 }, () => `<circle cx="${f(270 + R() * 110)}" cy="${f(320 + R() * 90)}" r="${f(0.5 + R() * 0.8)}" fill="#ffe7b0" style="animation-delay:${f(R() * -8)}s"/>`).join('')}</g>
    <rect y="-130" width="400" height="800" fill="url(#vignette)"/>
    <rect y="-130" width="400" height="800" filter="url(#grain)" opacity=".5" style="mix-blend-mode:overlay"/>
  </g>`;
}
