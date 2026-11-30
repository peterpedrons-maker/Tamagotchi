// Suspect portraits (viewBox 0 0 120 130) with four expressions each.
// Light comes from the upper left (the library window), so faces and clothes
// are shaded on the right and get a cool rim light on the left edge.
const OUT = '#2a1a14';
let uid = 0;

const BROWS = {
  neutral: ['M44.5 50.5 Q50 46.8 56.5 49.6', 'M63.5 49.6 Q70 46.8 75.5 50.5'],
  suspicious: ['M44.5 51 Q50 49.8 56.5 50.6', 'M63.5 48 Q70 43.6 75.5 47.4'],
  nervous: ['M44.5 47.6 Q50 49.8 56.5 47', 'M63.5 47 Q70 49.8 75.5 47.6'],
  surprised: ['M44.5 45.6 Q50 40.6 56.5 45', 'M63.5 45 Q70 40.6 75.5 45.6'],
};

function eye(cx, mirror, expr, p, id) {
  const s = mirror ? -1 : 1, X = dx => (cx + dx * s).toFixed(2);
  const white = `M${X(-5.6)} 58 Q${X(0)} 53.4 ${X(5.6)} 57.6 Q${X(0)} 61.6 ${X(-5.6)} 58 Z`;
  const look = expr === 'nervous' ? 1.8 : expr === 'suspicious' ? 0.8 * s : 0;
  const r = expr === 'surprised' ? 2.1 : 2.6;
  const iris = `<g clip-path="url(#${id}e${mirror ? 'r' : 'l'})"><circle cx="${(cx + look).toFixed(2)}" cy="58" r="${r}" fill="url(#${id}i)"/><circle cx="${(cx + look).toFixed(2)}" cy="58" r="${r * 0.48}" fill="#120c0a"/><circle cx="${(cx + look + 0.9).toFixed(2)}" cy="57" r=".85" fill="#fff"/></g>`;
  const lid = expr === 'suspicious'
    ? `<path d="M${X(-6.2)} 52 L${X(6.2)} 52 L${X(6.2)} 57.5 Q${X(0)} 55.6 ${X(-6.2)} 58.2 Z" fill="url(#${id}s)"/><path d="M${X(-5.8)} 58.1 Q${X(0)} 55.6 ${X(5.8)} 57.5" stroke="${OUT}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
    : `<path d="M${X(-5.9)} 58 Q${X(0)} 52.9 ${X(5.8)} 57.4" stroke="${OUT}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M${X(5.4)} 57.3 L${X(6.9)} 56.2" stroke="${OUT}" stroke-width="1" stroke-linecap="round"/>
       <path d="M${X(-5)} 55 Q${X(0)} 51.4 ${X(5)} 54.4" stroke="${p.skinShade}" stroke-width=".8" fill="none"/>`;
  const lower = `<path d="M${X(-4.4)} 59.8 Q${X(0)} 61.9 ${X(4.4)} 59.6" stroke="${OUT}" stroke-width=".5" stroke-opacity=".45" fill="none"/>`;
  const big = expr === 'surprised' ? ` transform="translate(${cx} 58) scale(1.22) translate(${-cx} -58)"` : '';
  return `<clipPath id="${id}e${mirror ? 'r' : 'l'}"><path d="${white}"/></clipPath><g${big}><path d="${white}" fill="#fbf7f1"/>${iris}${lid}${lower}</g>`;
}

function mouth(kind, p) {
  const lip = p.lip;
  switch (kind) {
    case 'smile': return `<path d="M52.5 75 Q60 82 67.5 75 Q60 78.6 52.5 75 Z" fill="${lip}"/><path d="M52.5 75 Q60 79.4 67.5 75" stroke="${OUT}" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M56 79.6 Q60 80.8 64 79.6" stroke="#fff" stroke-opacity=".3" stroke-width=".8" fill="none"/>`;
    case 'smirk': return `<path d="M54.5 77 Q62 80.2 67.5 73.6 Q61 77.4 54.5 77 Z" fill="${lip}"/><path d="M54 76.6 Q62 79.2 68 73.4" stroke="${OUT}" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M67.6 73.4 Q69 74.2 68.6 75.6" stroke="${OUT}" stroke-width=".7" fill="none"/>`;
    case 'flat': return `<ellipse cx="60" cy="78.6" rx="4.4" ry="1.5" fill="${lip}"/><path d="M54.5 77 Q60 77.9 65.5 77" stroke="${OUT}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    case 'side': return `<ellipse cx="61" cy="78" rx="4" ry="1.3" fill="${lip}"/><path d="M54.5 77.4 Q61 77.8 66.4 75.4" stroke="${OUT}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    case 'wavy': return `<ellipse cx="60" cy="78.8" rx="5" ry="1.4" fill="${lip}"/><path d="M53 77.4 Q55.5 75.6 58 77.4 Q60.5 79.2 63 77.4 Q65.5 75.6 67.5 77.4" stroke="${OUT}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    default: return `<ellipse cx="60" cy="77.8" rx="3.8" ry="4.6" fill="#5a1f1f" stroke="${OUT}" stroke-width="1.1"/><ellipse cx="60" cy="80.2" rx="2.4" ry="1.4" fill="#c25a5a"/><path d="M57.2 74.4 L62.8 74.4" stroke="#fff" stroke-width="1.2" stroke-opacity=".8"/>`;
  }
}

export function portrait(p, expr = 'neutral') {
  const id = `pt${uid++}`;
  const mk = { neutral: p.mouth, suspicious: 'side', nervous: 'wavy', surprised: 'open' }[expr];
  const [bl, br] = BROWS[expr];
  return `<svg viewBox="0 0 120 130" aria-hidden="true">
    <defs>
      <radialGradient id="${id}s" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${p.skinHi}"/><stop offset=".65" stop-color="${p.skin}"/><stop offset="1" stop-color="${p.skinShade}"/></radialGradient>
      <linearGradient id="${id}c" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${p.clothesHi}"/><stop offset="1" stop-color="${p.clothes}"/></linearGradient>
      <radialGradient id="${id}b" cx=".3" cy=".25" r=".95"><stop offset="0" stop-color="${p.bgHi}"/><stop offset=".7" stop-color="${p.bg}"/><stop offset="1" stop-color="#120e16"/></radialGradient>
      <radialGradient id="${id}i" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${p.irisHi}"/><stop offset="1" stop-color="${p.iris}"/></radialGradient>
      <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.hairHi}"/><stop offset=".55" stop-color="${p.hair}"/><stop offset="1" stop-color="${p.hairShade}"/></linearGradient>
      <pattern id="${id}t" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3 L3 0" stroke="#fff" stroke-opacity=".05" stroke-width=".6"/></pattern>
    </defs>
    <rect width="120" height="130" fill="url(#${id}b)"/>
    <ellipse cx="34" cy="30" rx="34" ry="26" fill="#fff" opacity=".05"/>
    ${(p.back || '').replaceAll('HAIR', `url(#${id}h)`)}
    <path d="M6 130 C10 103 34 94 60 94 C86 94 110 103 114 130 Z" fill="url(#${id}c)" stroke="${OUT}" stroke-width="1.3"/>
    <path d="M6 130 C10 103 34 94 60 94 C86 94 110 103 114 130 Z" fill="url(#${id}t)"/>
    <path d="M78 98 C96 104 108 112 112 128 L114 130 L84 130 Z" fill="#000" opacity=".2"/>
    ${p.clothesDetail || ''}
    <path d="M49 74 L49 97 Q60 104 71 97 L71 74 Z" fill="url(#${id}s)"/>
    <ellipse cx="60" cy="83" rx="13" ry="6" fill="#000" opacity=".22"/>
    ${p.neck || ''}
    <g><ellipse cx="35.6" cy="59" rx="4.4" ry="6.6" fill="url(#${id}s)" stroke="${OUT}" stroke-width="1.1"/><path d="M36.4 55.6 Q34 59 36.6 62.6" stroke="${p.skinShade}" stroke-width="1" fill="none"/>
       <ellipse cx="84.4" cy="59" rx="4.4" ry="6.6" fill="url(#${id}s)" stroke="${OUT}" stroke-width="1.1"/><path d="M83.6 55.6 Q86 59 83.4 62.6" stroke="${p.skinShade}" stroke-width="1" fill="none"/></g>
    <ellipse cx="60" cy="57" rx="24.5" ry="28.5" fill="url(#${id}s)" stroke="${OUT}" stroke-width="1.3"/>
    <path d="M70 31 Q86 44 84.4 61 Q82.6 79 64 85.4 Q77 72 77.4 56 Q77.4 40 70 31 Z" fill="#000" opacity=".1"/>
    <ellipse cx="51" cy="39.5" rx="9" ry="4.6" fill="#fff" opacity=".13"/>
    <ellipse cx="46" cy="65" rx="5.6" ry="3.6" fill="#fff" opacity=".14"/>
    <circle cx="45" cy="68.5" r="5" fill="#e0866f" opacity="${expr === 'nervous' ? 0.55 : 0.3}"/><circle cx="75" cy="68.5" r="5" fill="#e0866f" opacity="${expr === 'nervous' ? 0.5 : 0.24}"/>
    ${eye(51, false, expr, p, id)}${eye(69, true, expr, p, id)}
    <path d="${bl}" stroke="${p.brow}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="${br}" stroke="${p.brow}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M58.6 57 Q57.6 64 56.4 68.4" stroke="#000" stroke-opacity=".16" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M56 68.8 Q57.8 71 60 70.6 Q62.2 71 64 68.8" stroke="${OUT}" stroke-width=".9" stroke-opacity=".65" fill="none" stroke-linecap="round"/>
    <ellipse cx="58.2" cy="66.6" rx="1.4" ry="2.2" fill="#fff" opacity=".2"/>
    ${mouth(mk, p)}
    ${(p.front || '').replaceAll('HAIR', `url(#${id}h)`)}
    ${p.extra || ''}
    <path d="M37.4 46 Q34.6 58 39 70.6" stroke="#cfe3ff" stroke-opacity=".35" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <path d="M11 126 C14 108 30 99 46 96.6" stroke="#cfe3ff" stroke-opacity=".25" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    ${expr === 'nervous' ? `<path d="M85 42 Q88.4 48.6 85 52 Q81.6 48.6 85 42 Z" fill="#cfeaf7" stroke="${OUT}" stroke-width=".6"/><ellipse cx="84" cy="48.6" rx=".8" ry="1.4" fill="#fff"/>` : ''}
  </svg>`;
}

const pearls = [44, 48, 52, 56, 60, 64, 68, 72, 76].map((x, i) => { const y = (99 + Math.sin(i / 8 * Math.PI) * 4.5).toFixed(1); return `<circle cx="${x}" cy="${y}" r="2.3" fill="#f7f1e6" stroke="#b9a88e" stroke-width=".5"/><circle cx="${x - 0.7}" cy="${(y - 0.7).toFixed(1)}" r=".7" fill="#fff"/>`; }).join('');

export const LOOKS = {
  celeste: {
    bg: '#3e3150', bgHi: '#6a5688', skin: '#e3b08e', skinHi: '#fadcc4', skinShade: '#b9805f', iris: '#4c6a5a', irisHi: '#8fb39d', lip: '#c4707a', brow: '#9a948e',
    hair: '#dcd7d0', hairHi: '#ffffff', hairShade: '#a8a29a', clothes: '#4e3870', clothesHi: '#8f6fbf', mouth: 'smirk',
    back: '<circle cx="60" cy="23.5" r="12" fill="HAIR" stroke="#2a1a14" stroke-width="1.3"/><path d="M51 22 Q60 14.6 69 22 M53 27 Q60 21 67 27" stroke="#b5aea5" stroke-width="1.1" fill="none"/><path d="M58 12 Q63 10 66 13" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/>',
    front: '<path d="M35 55 C33 28 50 24 60 24 C72 24 87 28 85 55 C80 41 70 36 60 36 C50 36 40 41 35 55 Z" fill="HAIR" stroke="#2a1a14" stroke-width="1.3"/><g stroke="#a8a29a" stroke-width=".9" fill="none" opacity=".9"><path d="M40 46 Q46 36 56 33"/><path d="M44 40 Q52 31 62 30"/><path d="M64 31 Q74 32 80 40"/><path d="M68 35 Q78 38 82 47"/></g><path d="M44 33 Q52 27 60 27" stroke="#fff" stroke-width="1.6" fill="none" opacity=".75"/>',
    clothesDetail: `<path d="M12 130 C16 108 38 99 52 103 L60 130 Z M108 130 C104 108 82 99 68 103 L60 130 Z" fill="#c9b6e6" opacity=".92"/>
      <path d="M20 125 Q34 112 48 108 M28 129 Q40 118 54 114 M100 125 Q86 112 72 108" stroke="#9c86c0" stroke-width="1.2" fill="none"/>
      <path d="M14 128 Q30 116 46 111" stroke="#fff" stroke-opacity=".3" stroke-width="1" fill="none"/>`,
    extra: pearls + '<circle cx="35" cy="67.6" r="2.4" fill="#f7f1e6" stroke="#b9a88e" stroke-width=".5"/><circle cx="85" cy="67.6" r="2.4" fill="#f7f1e6" stroke="#b9a88e" stroke-width=".5"/><path d="M73 44 Q76 45 78 48" stroke="#b9805f" stroke-width=".6" fill="none" opacity=".6"/><path d="M42 72 Q44 74 46 74" stroke="#b9805f" stroke-width=".6" fill="none" opacity=".6"/>',
  },
  otavio: {
    bg: '#4a3420', bgHi: '#8a6436', skin: '#dba680', skinHi: '#f6d0ad', skinShade: '#b07a56', iris: '#5a3a22', irisHi: '#9a6a3e', lip: '#b56a5c', brow: '#231915',
    hair: '#2a1f1a', hairHi: '#6a5448', hairShade: '#120c0a', clothes: '#9a6a18', clothesHi: '#e0ac46', mouth: 'smirk',
    front: '<path d="M35 54 C33 28 48 20 62 21 C78 22 88 32 85 51 C80 38 68 32 56 34 C48 35 40 42 35 54 Z" fill="HAIR" stroke="#2a1a14" stroke-width="1.3"/><g stroke="#5a4a40" stroke-width=".9" fill="none"><path d="M42 40 Q54 28 70 27"/><path d="M48 34 Q62 25 78 30"/><path d="M38 47 Q46 38 58 33"/></g><path d="M56 25 Q68 24 77 31" stroke="#8a7464" stroke-width="2" fill="none"/>'
      + '<path d="M49 71.4 C53 67 58 68 60 70 C62 68 67 67 71 71.4 C67 74.6 63 72.6 60 71.8 C57 72.6 53 74.6 49 71.4 Z" fill="#231915"/><path d="M52 70.4 Q56 69 59 70.4" stroke="#5a4a40" stroke-width=".6" fill="none"/>',
    clothesDetail: `<path d="M51 96 L41 130 M69 96 L79 130" stroke="#6a4810" stroke-width="2.2"/><path d="M51 96 L60 114 L69 96 Z" fill="#f6efe2"/><path d="M56 104 L60 114 L64 104" stroke="#d9cfbf" stroke-width=".8" fill="none"/>
      <path d="M84 110 L95 107.6 L96.4 116.4 L85.4 118.4 Z" fill="#a8434e"/><path d="M86 109.6 L89 108.4 L90 112" stroke="#d2707a" stroke-width=".8" fill="none"/>
      <path d="M24 122 Q30 112 40 108 M96 120 Q90 112 82 108" stroke="#6a4810" stroke-width="1" fill="none" opacity=".7"/><circle cx="63" cy="122" r="1.6" fill="#f0d38a"/>`,
    neck: '<path d="M50.6 98.6 L60 103.4 L50.6 108.2 Z M69.4 98.6 L60 103.4 L69.4 108.2 Z" fill="#a8434e" stroke="#2a1a14" stroke-width=".9"/><circle cx="60" cy="103.4" r="2" fill="#7a2832"/><path d="M52 100 L57 102.6" stroke="#d2707a" stroke-width=".7"/>',
  },
  lia: {
    bg: '#24495a', bgHi: '#4b8aa4', skin: '#c99370', skinHi: '#eabd98', skinShade: '#9c6a4c', iris: '#3a2a1a', irisHi: '#8a6234', lip: '#b5615a', brow: '#4a2a1c',
    hair: '#5a3322', hairHi: '#9a5e3e', hairShade: '#2e190f', clothes: '#a8946a', clothesHi: '#e6d6ae', mouth: 'smile',
    back: '<path d="M30 84 C24 48 34 19 60 19 C86 19 96 48 90 84 Q81 90 75 84 L45 84 Q39 90 30 84 Z" fill="HAIR" stroke="#2a1a14" stroke-width="1.3"/><g stroke="#2e190f" stroke-width=".9" fill="none" opacity=".7"><path d="M34 70 Q32 50 38 36"/><path d="M86 70 Q88 50 82 36"/><path d="M32 82 Q30 74 31 64"/><path d="M88 82 Q90 74 89 64"/></g>',
    front: '<path d="M36 50 C38 28 52 23 62 24 C75 25 85 34 84 50 C76 41 70 37 60 39 C52 40 44 44 36 50 Z" fill="HAIR"/><g stroke="#2e190f" stroke-width=".9" fill="none" opacity=".75"><path d="M42 44 Q48 36 56 34"/><path d="M60 38 Q70 34 78 38"/><path d="M48 41 Q54 34 62 33"/></g><path d="M47 29 Q57 25 70 29" stroke="#b97a54" stroke-width="2" fill="none"/>'
      + '<path d="M80 34 L92 22" stroke="#e8c26a" stroke-width="2.6" stroke-linecap="round"/><path d="M91 23 L94 20" stroke="#3a2a1a" stroke-width="2.6" stroke-linecap="round"/><path d="M80.4 34 L82 32.4" stroke="#f3c0a0" stroke-width="2.6" stroke-linecap="round"/>',
    clothesDetail: `<path d="M60 97 L60 130" stroke="#7d6a44" stroke-width="1.4"/><path d="M47 96 L35 118 L52 112 Z M73 96 L85 118 L68 112 Z" fill="#9c875d" stroke="#2a1a14" stroke-width="1"/>
      <path d="M53 97 L60 107 L67 97 Z" fill="#2f6a78"/><path d="M56 99 L60 104" stroke="#5c9db0" stroke-width=".8"/>
      <circle cx="54" cy="116" r="1.5" fill="#5a4a2e"/><circle cx="54" cy="124" r="1.5" fill="#5a4a2e"/><path d="M22 124 Q28 116 36 114 M98 124 Q92 116 84 114" stroke="#7d6a44" stroke-width="1" fill="none"/>`,
    extra: '<circle cx="51" cy="58" r="7.4" fill="rgba(255,255,255,.1)" stroke="#2a1a14" stroke-width="1.6"/><circle cx="69" cy="58" r="7.4" fill="rgba(255,255,255,.1)" stroke="#2a1a14" stroke-width="1.6"/><path d="M58.4 58 L61.6 58 M43.6 57 L36.6 55 M76.4 57 L83.4 55" stroke="#2a1a14" stroke-width="1.5"/><path d="M46.4 54 L49 51.6 M64.4 54 L67 51.6" stroke="#fff" stroke-width="1.3" opacity=".75" stroke-linecap="round"/>'
      + '<circle cx="64" cy="70" r=".5" fill="#7a4a30"/><circle cx="66" cy="68.6" r=".45" fill="#7a4a30"/><circle cx="55" cy="69.6" r=".5" fill="#7a4a30"/><circle cx="53.6" cy="68.2" r=".45" fill="#7a4a30"/>',
  },
  severino: {
    bg: '#2f3427', bgHi: '#5a6448', skin: '#b97c58', skinHi: '#dea27a', skinShade: '#8e5a3c', iris: '#2a2420', irisHi: '#6a5a4a', lip: '#9a5a4a', brow: '#d4cfc8',
    hair: '#aaa49b', hairHi: '#e6e2dc', hairShade: '#6e6962', clothes: '#100e12', clothesHi: '#34303a', mouth: 'flat',
    back: '<path d="M33 46 Q29 54 32 64 Q36 66 38 60 Q37 52 40 46 Z" fill="HAIR" stroke="#2a1a14" stroke-width="1.1"/><path d="M87 46 Q91 54 88 64 Q84 66 82 60 Q83 52 80 46 Z" fill="HAIR" stroke="#2a1a14" stroke-width="1.1"/>',
    front: '<ellipse cx="52" cy="35" rx="10" ry="4.4" fill="#fff" opacity=".24"/><path d="M48 31 Q60 27 72 31" stroke="#000" stroke-opacity=".08" stroke-width="3" fill="none"/><path d="M44 48 Q50 44 56 45 M64 45 Q70 44 76 48" stroke="#8e5a3c" stroke-width=".7" fill="none" opacity=".7"/><path d="M48 84 Q60 88 72 84" stroke="#8e5a3c" stroke-width=".7" fill="none" opacity=".5"/>',
    clothesDetail: `<path d="M50 95 L60 121 L70 95 Z" fill="#f4efe6" stroke="#2a1a14" stroke-width="1"/><path d="M56 100 L60 121" stroke="#d9d2c6" stroke-width=".7"/>
      <path d="M50 95 L40 130 M70 95 L80 130" stroke="#3a353d" stroke-width="2.2"/><path d="M44 106 L52 100 M76 106 L68 100" stroke="#4a454e" stroke-width="1" opacity=".8"/>
      <circle cx="60" cy="112" r="1.1" fill="#2a1a14"/><circle cx="60" cy="118" r="1.1" fill="#2a1a14"/><path d="M86 118 L94 116" stroke="#f4efe6" stroke-width="2"/>`,
    neck: '<path d="M51.6 98.6 L60 102.4 L51.6 106.2 Z M68.4 98.6 L60 102.4 L68.4 106.2 Z" fill="#050406"/><path d="M53 100 L57 101.8" stroke="#3a353d" stroke-width=".6"/>',
  },
};
