// Suspect portraits (viewBox 0 0 120 130) with four expressions each.
const OUT = '#2a1a14';
let uid = 0;

const BROWS = {
  neutral: 'M45 50 Q51 47 56 50 M64 50 Q69 47 75 50',
  suspicious: 'M45 51 L56 49.5 M64 47 Q69 44 75 47',
  nervous: 'M45 48 Q51 50 56 47 M64 47 Q69 50 75 48',
  surprised: 'M45 46 Q51 41 56 46 M64 46 Q69 41 75 46',
};
const MOUTH = {
  neutral: m => m,
  suspicious: () => 'M54 77 Q61 78 67 75',
  nervous: () => 'M53 77 Q56 75 59 77 Q62 79 65 77 Q67 76 68 77',
  surprised: () => null,
};

function eyes(expr, id) {
  if (expr === 'suspicious') return `<path d="M46 57.5 L56 57.5 M64 57.5 L74 57.5" stroke="${OUT}" stroke-width="1.4"/><ellipse cx="51" cy="59.4" rx="2.4" ry="1.7" fill="${OUT}"/><ellipse cx="69" cy="59.4" rx="2.4" ry="1.7" fill="${OUT}"/>`;
  if (expr === 'surprised') return `<ellipse cx="51" cy="58" rx="4" ry="4.8" fill="#fff" stroke="${OUT}" stroke-width=".8"/><ellipse cx="69" cy="58" rx="4" ry="4.8" fill="#fff" stroke="${OUT}" stroke-width=".8"/><circle cx="51" cy="58.6" r="2" fill="${OUT}"/><circle cx="69" cy="58.6" r="2" fill="${OUT}"/>`;
  const look = expr === 'nervous' ? 1.6 : 0;
  return `<ellipse cx="51" cy="58" rx="3.3" ry="3.8" fill="#fff"/><ellipse cx="69" cy="58" rx="3.3" ry="3.8" fill="#fff"/>
    <ellipse cx="${51 + look}" cy="58.4" rx="2.3" ry="2.8" fill="${OUT}"/><ellipse cx="${69 + look}" cy="58.4" rx="2.3" ry="2.8" fill="${OUT}"/>
    <circle cx="${51.9 + look}" cy="57.2" r=".9" fill="#fff"/><circle cx="${69.9 + look}" cy="57.2" r=".9" fill="#fff"/>
    <path d="M47 55.4 Q51 53.6 55 55.4 M65 55.4 Q69 53.6 73 55.4" stroke="${OUT}" stroke-width="1" fill="none"/>`;
}

export function portrait(p, expr = 'neutral') {
  const id = `pt${uid++}`;
  const mouthPath = expr === 'neutral' ? p.mouth : MOUTH[expr](p.mouth);
  const mouth = mouthPath ? `<path d="${mouthPath}" stroke="${OUT}" stroke-width="1.8" fill="none" stroke-linecap="round"/>` : `<ellipse cx="60" cy="77.5" rx="3.2" ry="4" fill="#6e2a26" stroke="${OUT}" stroke-width="1.1"/>`;
  return `<svg viewBox="0 0 120 130" aria-hidden="true">
    <defs>
      <radialGradient id="${id}s" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${p.skinHi}"/><stop offset="1" stop-color="${p.skin}"/></radialGradient>
      <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.clothesHi}"/><stop offset="1" stop-color="${p.clothes}"/></linearGradient>
      <radialGradient id="${id}b" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="${p.bgHi}"/><stop offset="1" stop-color="${p.bg}"/></radialGradient>
    </defs>
    <rect width="120" height="130" fill="url(#${id}b)"/>
    ${p.back || ''}
    <path d="M6 130 C10 103 34 94 60 94 C86 94 110 103 114 130 Z" fill="url(#${id}c)" stroke="${OUT}" stroke-width="1.3"/>
    ${p.clothesDetail || ''}
    <path d="M49 76 L49 97 Q60 104 71 97 L71 76 Z" fill="${p.skin}"/><path d="M49 84 Q60 92 71 84 L71 78 L49 78 Z" fill="#000" opacity=".18"/>
    ${p.neck || ''}
    <ellipse cx="36" cy="59" rx="4.2" ry="6.4" fill="url(#${id}s)" stroke="${OUT}" stroke-width="1.1"/><ellipse cx="84" cy="59" rx="4.2" ry="6.4" fill="url(#${id}s)" stroke="${OUT}" stroke-width="1.1"/>
    <path d="M36 56 Q60 92 84 56 Q84 85 60 86 Q36 85 36 56 Z" fill="#000" opacity="0"/>
    <ellipse cx="60" cy="57" rx="24.5" ry="28.5" fill="url(#${id}s)" stroke="${OUT}" stroke-width="1.3"/>
    <path d="M40 70 Q60 92 80 70 Q74 84 60 85.5 Q46 84 40 70 Z" fill="#000" opacity=".08"/>
    <circle cx="45" cy="68" r="4.8" fill="#e0866f" opacity="${expr === 'nervous' ? 0.5 : 0.3}"/><circle cx="75" cy="68" r="4.8" fill="#e0866f" opacity="${expr === 'nervous' ? 0.5 : 0.3}"/>
    ${eyes(expr)}
    <path d="${BROWS[expr]}" stroke="${p.browCol || OUT}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M60 60 Q56.5 68 61 69.5" stroke="#000" stroke-opacity=".28" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    ${mouth}
    ${p.front || ''}
    ${p.extra || ''}
    ${expr === 'nervous' ? `<path d="M83 44 Q86 50 83 53 Q80 50 83 44 Z" fill="#bfe3f2" stroke="${OUT}" stroke-width=".6"/>` : ''}
  </svg>`;
}

export const LOOKS = {
  celeste: { bg: '#3e3150', bgHi: '#5d4a78', skin: '#e3b08e', skinHi: '#f8d9bf', clothes: '#5c427f', clothesHi: '#8f6fbf', browCol: '#8f8a86', mouth: 'M54 76 Q62 79 67 74',
    back: '<circle cx="60" cy="24" r="11.5" fill="#e8e4df" stroke="#2a1a14" stroke-width="1.3"/><path d="M52 22 Q60 16 68 22" stroke="#bfb8ae" stroke-width="1.2" fill="none"/>',
    front: '<path d="M35 55 C33 29 50 24 60 24 C72 24 87 29 85 55 C80 41 70 36 60 36 C50 36 40 41 35 55 Z" fill="#ece8e2" stroke="#2a1a14" stroke-width="1.3"/><path d="M43 37 Q52 31 60 33 M64 33 Q74 32 80 40 M40 45 Q46 38 54 36" stroke="#c9c3bb" stroke-width="1.1" fill="none"/>',
    clothesDetail: '<path d="M12 130 C16 108 38 99 52 103 L60 130 Z M108 130 C104 108 82 99 68 103 L60 130 Z" fill="#cbb9e6" opacity=".9"/><path d="M20 124 Q36 110 50 108 M100 124 Q84 110 70 108" stroke="#a892c9" stroke-width="1.2" fill="none"/>',
    extra: [44, 48, 52, 56, 60, 64, 68, 72, 76].map((x, i) => `<circle cx="${x}" cy="${(99 + Math.sin(i / 8 * Math.PI) * 4.5).toFixed(1)}" r="2.3" fill="#fbf6ee" stroke="#c9b9a0" stroke-width=".6"/>`).join('') + '<circle cx="35" cy="67" r="2.2" fill="#fbf6ee" stroke="#c9b9a0" stroke-width=".5"/><circle cx="85" cy="67" r="2.2" fill="#fbf6ee" stroke="#c9b9a0" stroke-width=".5"/>' },
  otavio: { bg: '#4a3420', bgHi: '#77562f', skin: '#dba680', skinHi: '#f3caa4', clothes: '#a87420', clothesHi: '#d9a43e', mouth: 'M53 75 Q61 80 68 73',
    front: '<path d="M35 54 C33 29 48 21 62 22 C78 23 88 33 85 51 C80 39 68 33 56 35 C48 36 40 43 35 54 Z" fill="#231915" stroke="#2a1a14" stroke-width="1.3"/><path d="M57 25 Q70 25 79 34" stroke="#6a5448" stroke-width="2" fill="none"/><path d="M49 71 C53 67 58 68 60 70 C62 68 67 67 71 71 C67 74 63 72 60 71.5 C57 72 53 74 49 71 Z" fill="#231915"/>',
    clothesDetail: '<path d="M51 96 L42 130 M69 96 L78 130" stroke="#7a5214" stroke-width="2"/><path d="M51 96 L60 113 L69 96 Z" fill="#f6efe2"/><path d="M84 110 L94 108 L95 116 L85 118 Z" fill="#a8434e"/>',
    neck: '<path d="M51 99 L60 103.5 L51 108 Z M69 99 L60 103.5 L69 108 Z" fill="#a8434e" stroke="#2a1a14" stroke-width=".9"/><circle cx="60" cy="103.5" r="1.8" fill="#7a2832"/>' },
  lia: { bg: '#24495a', bgHi: '#3a6d84', skin: '#c99370', skinHi: '#e8b892', clothes: '#b9a47a', clothesHi: '#e2d0a6', mouth: 'M53 75 Q60 80 67 75',
    back: '<path d="M30 84 C24 49 34 20 60 20 C86 20 96 49 90 84 Q81 90 75 84 L45 84 Q39 90 30 84 Z" fill="#5a3322" stroke="#2a1a14" stroke-width="1.3"/>',
    front: '<path d="M36 50 C38 29 52 24 62 25 C75 26 85 35 84 50 C76 42 70 38 60 40 C52 41 44 44 36 50 Z" fill="#5a3322"/><path d="M48 30 Q58 26 70 30" stroke="#7d4a32" stroke-width="2" fill="none"/><path d="M80 34 L92 22" stroke="#e8c26a" stroke-width="2.6" stroke-linecap="round"/><path d="M92 22 L94 20" stroke="#3a2a1a" stroke-width="2.6" stroke-linecap="round"/>',
    clothesDetail: '<path d="M60 96 L60 130" stroke="#8a7650" stroke-width="1.4"/><path d="M47 96 L36 117 L52 112 Z M73 96 L84 117 L68 112 Z" fill="#a8946c" stroke="#2a1a14" stroke-width="1"/><path d="M53 97 L60 106 L67 97 Z" fill="#2f6a78"/>',
    extra: '<circle cx="51" cy="58" r="7.2" fill="rgba(255,255,255,.14)" stroke="#2a1a14" stroke-width="1.6"/><circle cx="69" cy="58" r="7.2" fill="rgba(255,255,255,.14)" stroke="#2a1a14" stroke-width="1.6"/><path d="M58.2 58 L61.8 58 M43.8 57 L37 55 M76.2 57 L83 55" stroke="#2a1a14" stroke-width="1.5"/><path d="M47 54 L49 52" stroke="#fff" stroke-width="1.2" opacity=".7"/>' },
  severino: { bg: '#2f3427', bgHi: '#4b5340', skin: '#b97c58', skinHi: '#d99d76', clothes: '#121014', clothesHi: '#2c2730', browCol: '#cfcac3', mouth: 'M55 77 L65 77',
    back: '<ellipse cx="37" cy="52" rx="6" ry="9" fill="#a9a39a" stroke="#2a1a14" stroke-width="1.1"/><ellipse cx="83" cy="52" rx="6" ry="9" fill="#a9a39a" stroke="#2a1a14" stroke-width="1.1"/>',
    front: '<ellipse cx="53" cy="36" rx="9" ry="4" fill="#fff" opacity=".22"/><path d="M50 30 Q60 27 70 30" stroke="#000" stroke-opacity=".08" stroke-width="3" fill="none"/>',
    clothesDetail: '<path d="M50 95 L60 121 L70 95 Z" fill="#f4efe6" stroke="#2a1a14" stroke-width="1"/><path d="M50 95 L41 130 M70 95 L79 130" stroke="#3a353d" stroke-width="2"/><circle cx="60" cy="115" r="1.2" fill="#2a1a14"/>',
    neck: '<path d="M52 99 L60 102.5 L52 106 Z M68 99 L60 102.5 L68 106 Z" fill="#0b0a0c"/>' },
};
