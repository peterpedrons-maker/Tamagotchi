// Close-up illustrations shown when the player inspects a clue (viewBox 0 0 320 300).
// They reuse the gradients defined in the scene's <defs>.

const wrap = inner => `<svg viewBox="0 0 320 300" role="img">${inner}<rect width="320" height="300" fill="url(#vignette)" opacity=".7"/></svg>`;
const deskBg = `<rect width="320" height="300" fill="url(#woodTop)"/><rect width="320" height="300" fill="url(#grainWood)"/><rect x="18" y="18" width="284" height="264" rx="4" fill="url(#inlay)"/><rect x="18" y="18" width="284" height="264" rx="4" fill="none" stroke="#d1a04a" stroke-width="2" opacity=".7"/><rect x="26" y="26" width="268" height="248" fill="none" stroke="#d1a04a" stroke-width=".8" stroke-dasharray="2 4" opacity=".5"/>`;
const floorBg = `<rect width="320" height="300" fill="url(#floor)"/><rect width="320" height="300" fill="url(#grainWood)"/>${[40, 100, 160, 220, 280].map(x => `<line x1="${x}" y1="0" x2="${x - 30}" y2="300" stroke="#20110a" stroke-width="2" opacity=".6"/>`).join('')}`;
const wallBg = `<rect width="320" height="300" fill="url(#wall)"/><rect width="320" height="300" fill="url(#damask)"/>`;

export const CLOSEUPS = {
  xicara: () => wrap(`${deskBg}
    <ellipse cx="168" cy="176" rx="118" ry="44" fill="#6b4024" opacity=".85"/><ellipse cx="150" cy="170" rx="40" ry="10" fill="#c9905c" opacity=".55"/>
    <ellipse cx="200" cy="186" rx="10" ry="3" fill="#fff" opacity=".25"/>
    <ellipse cx="112" cy="150" rx="74" ry="24" fill="#000" opacity=".3" filter="url(#softer)"/>
    <ellipse cx="110" cy="140" rx="70" ry="22" fill="url(#porcelain)"/><ellipse cx="110" cy="137" rx="46" ry="13" fill="#e8e1d4"/>
    <ellipse cx="110" cy="140" rx="66" ry="19" fill="none" stroke="#d1a04a" stroke-width="2"/>
    <g transform="rotate(-70 200 150)">
      <path d="M160 110 C160 92 240 92 244 110 L236 168 C230 190 172 190 166 168 Z" fill="url(#porcelain)"/>
      <ellipse cx="202" cy="108" rx="42" ry="10" fill="#d9d0c0"/><ellipse cx="202" cy="108" rx="36" ry="7" fill="#6b4024"/>
      <path d="M244 118 C270 112 274 150 240 152" stroke="#efe9df" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M166 128 Q202 140 238 128" stroke="#d1a04a" stroke-width="2" fill="none"/>
      ${[[180, 150], [202, 156], [224, 150], [190, 170], [214, 172]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="3" ry="5.5" transform="rotate(${a}) translate(0 -5)" fill="#6a93c9"/>`).join('')}<circle r="2.4" fill="#f2cf5a"/></g>`).join('')}
    </g>
    ${Array.from({ length: 22 }, (_, i) => `<rect x="${160 + (i * 37) % 70}" y="${150 + (i * 23) % 26}" width="2.4" height="2.4" fill="#fff" opacity=".85" transform="rotate(${i * 30} ${160 + (i * 37) % 70} ${150 + (i * 23) % 26})"/>`).join('')}
    <g transform="translate(230 200)">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse rx="3.4" ry="7" transform="rotate(${a}) translate(0 -7)" fill="#fbf7ee"/>`).join('')}<circle r="4" fill="#f2c94c"/></g>`),

  carta: open => wrap(`${deskBg}
    ${open ? `
    <g transform="rotate(-3 160 150)">
      <rect x="48" y="48" width="226" height="190" fill="#000" opacity=".35" filter="url(#softer)"/>
      <path d="M44 40 L276 40 L276 120 L268 128 L276 138 L262 150 L276 162 L266 176 L276 186 L270 200 L276 232 L44 232 Z" fill="url(#paper)"/>
      <path d="M44 120 L276 122" stroke="#cdbf9f" stroke-width="1" opacity=".7"/>
      <text font-family="Caveat, 'Segoe Script', cursive" font-size="21" fill="#2a3a66">
        <tspan x="62" y="76">Meu querido Augusto,</tspan>
        <tspan x="62" y="104">não posso mais esconder</tspan>
        <tspan x="62" y="132">isso da família. Amanhã</tspan>
        <tspan x="62" y="160">conto tudo ao Dr. Paiva,</tspan>
        <tspan x="62" y="188">mesmo que custe a</tspan>
        <tspan x="62" y="216" opacity=".35">e…</tspan>
      </text>
      <circle cx="236" cy="208" r="16" fill="#a8434e"/><circle cx="236" cy="208" r="11" fill="none" stroke="#7a2832" stroke-width="2"/><text x="236" y="214" text-anchor="middle" font-family="Fraunces, serif" font-weight="800" font-size="15" fill="#7a2832">V</text>
    </g>` : `
    <g transform="rotate(-8 160 150)">
      <rect x="84" y="90" width="150" height="110" fill="#000" opacity=".35" filter="url(#softer)"/>
      <path d="M80 84 L240 84 L240 130 L232 138 L240 148 L228 158 L240 170 L232 180 L240 196 L80 196 Z" fill="url(#paper)"/>
      <path d="M80 140 L240 140" stroke="#cdbf9f" stroke-width="1.4"/>
      <path d="M96 104 L208 104 M96 118 L196 118 M96 160 L210 160 M96 174 L180 174" stroke="#2a3a66" stroke-width="1.6" opacity=".35"/>
      <circle cx="160" cy="140" r="17" fill="#a8434e"/><circle cx="160" cy="140" r="12" fill="none" stroke="#7a2832" stroke-width="2"/><text x="160" y="146" text-anchor="middle" font-family="Fraunces, serif" font-weight="800" font-size="16" fill="#7a2832">V</text>
    </g>`}`),

  relogio: open => wrap(`<rect width="320" height="300" fill="url(#woodDark)"/><rect width="320" height="300" fill="url(#grainWood)" opacity=".8"/>
    <circle cx="160" cy="84" r="70" fill="url(#brass)"/><circle cx="160" cy="84" r="60" fill="#f3e9d2"/>
    ${['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].map((n, i) => { const a = i / 12 * Math.PI * 2; return `<text x="${(160 + Math.sin(a) * 47).toFixed(1)}" y="${(88 - Math.cos(a) * 47).toFixed(1)}" text-anchor="middle" font-family="Fraunces, serif" font-size="11" font-weight="700" fill="#3a2418">${n}</text>`; }).join('')}
    <path d="M160 84 L132 68" stroke="#1d130c" stroke-width="5" stroke-linecap="round"/><path d="M160 84 L204 84" stroke="#1d130c" stroke-width="3" stroke-linecap="round"/><circle cx="160" cy="84" r="5" fill="#1d130c"/>
    <rect x="96" y="168" width="128" height="132" rx="40" fill="#120905"/>
    <path d="M160 168 L160 248" stroke="url(#brass)" stroke-width="4"/><circle cx="160" cy="262" r="24" fill="url(#brass)"/><circle cx="152" cy="254" r="7" fill="#fff" opacity=".35"/>
    ${open ? `
      <path d="M96 168 L60 190 L60 300 L96 300 Z" fill="#3a2114" stroke="url(#brass)" stroke-width="3"/>
      ${[[142, 214], [176, 230], [150, 246]].map(([x, y]) => `<g transform="translate(${x} ${y})" opacity=".8">${[3, 6, 9, 12].map(r => `<ellipse rx="${r}" ry="${r * 1.25}" fill="none" stroke="#d9e6f2" stroke-width="1.1" stroke-dasharray="${r} 2"/>`).join('')}</g>`).join('')}
      <path d="M160 248 L178 236" stroke="#e8d8b4" stroke-width="3" stroke-linecap="round"/><text x="196" y="232" font-family="Karla, sans-serif" font-size="12" fill="#e8d8b4">pêndulo travado</text>`
    : `<rect x="96" y="168" width="128" height="132" rx="40" fill="rgba(200,220,240,.12)" stroke="url(#brass)" stroke-width="4"/><path d="M112 186 L132 290" stroke="#fff" stroke-width="5" opacity=".1"/><circle cx="210" cy="232" r="5" fill="url(#brass)"/>`}`),

  quadro: moved => wrap(`${wallBg}
    ${moved ? `
      <rect x="86" y="54" width="148" height="176" rx="6" fill="#6c7378"/>
      <rect x="92" y="60" width="136" height="164" rx="4" fill="#2b2f33"/>
      <rect x="100" y="68" width="120" height="148" rx="3" fill="#5a1f2a"/><rect x="100" y="68" width="120" height="148" rx="3" fill="url(#vignette)"/>
      <ellipse cx="160" cy="150" rx="34" ry="14" fill="#3e121b"/><ellipse cx="160" cy="146" rx="26" ry="8" fill="#7a2c3a"/>
      <text x="160" y="196" text-anchor="middle" font-family="Karla, sans-serif" font-size="12" fill="#e8c9cf" opacity=".85">vazio</text>
      <path d="M234 54 L292 74 L292 214 L234 230 Z" fill="#8c9398"/><circle cx="266" cy="140" r="16" fill="#c9ced2"/><circle cx="266" cy="140" r="11" fill="#7a8187"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<line x1="${(266 + Math.sin(a) * 12).toFixed(1)}" y1="${(140 - Math.cos(a) * 12).toFixed(1)}" x2="${(266 + Math.sin(a) * 15).toFixed(1)}" y2="${(140 - Math.cos(a) * 15).toFixed(1)}" stroke="#40464b" stroke-width="1"/>`; }).join('')}
      <g transform="rotate(-24 40 200)"><rect x="-4" y="110" width="88" height="104" rx="3" fill="url(#brass)"/><rect x="4" y="118" width="72" height="88" fill="#24321f"/></g>`
    : `<g transform="rotate(5 160 150)">
      <rect x="66" y="30" width="188" height="234" rx="6" fill="#000" opacity=".4" filter="url(#softer)" transform="translate(6 8)"/>
      <rect x="66" y="30" width="188" height="234" rx="6" fill="url(#brass)"/>
      ${Array.from({ length: 20 }, (_, i) => `<circle cx="${76 + i * 8.8}" cy="38" r="2.4" fill="#f7dc8c"/><circle cx="${76 + i * 8.8}" cy="256" r="2.4" fill="#f7dc8c"/>`).join('')}
      <rect x="82" y="46" width="156" height="202" fill="#24321f"/>
      <ellipse cx="160" cy="236" rx="64" ry="34" fill="#1f3a28"/><path d="M128 214 L160 236 L192 214 L184 250 L136 250 Z" fill="#f4efe6"/><path d="M152 220 L160 232 L168 220 Z" fill="#7a2030"/>
      <ellipse cx="160" cy="146" rx="34" ry="40" fill="#dba783"/>
      <path d="M124 140 C120 104 140 96 150 100 M196 140 C200 104 180 96 170 100" stroke="#e8e4de" stroke-width="11" stroke-linecap="round" fill="none"/>
      <ellipse cx="160" cy="112" rx="18" ry="7" fill="#fff" opacity=".25"/>
      <path d="M134 168 C146 160 154 162 160 166 C166 162 174 160 186 168 C176 176 168 174 160 172 C152 174 144 176 134 168 Z" fill="#efebe4"/>
      <circle cx="146" cy="146" r="3.4" fill="#1a1410"/><circle cx="174" cy="146" r="3.4" fill="#1a1410"/>
      <path d="M138 134 Q146 128 154 134 M166 134 Q174 128 182 134" stroke="#bdb6ab" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="136" cy="162" r="7" fill="#e0866f" opacity=".3"/><circle cx="184" cy="162" r="7" fill="#e0866f" opacity=".3"/>
      <rect x="82" y="46" width="156" height="202" fill="url(#vignette)" opacity=".7"/>
    </g>`}`),

  brinco: () => wrap(`${floorBg}
    <ellipse cx="166" cy="196" rx="54" ry="12" fill="#000" opacity=".45" filter="url(#softer)"/>
    <path d="M160 110 C126 70 166 40 186 66 C196 80 186 96 174 98" stroke="url(#brass)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M174 98 L180 110" stroke="url(#brass)" stroke-width="5" stroke-linecap="round"/><path d="M178 112 L192 104" stroke="#8a5c1f" stroke-width="3" stroke-linecap="round"/>
    <circle cx="160" cy="154" r="44" fill="url(#porcelain)"/><circle cx="160" cy="154" r="44" fill="url(#moonGlow)" opacity=".5"/>
    <circle cx="144" cy="136" r="13" fill="#fff"/><ellipse cx="176" cy="176" rx="14" ry="8" fill="#e7dccd" opacity=".8"/>
    <rect x="148" y="104" width="24" height="10" rx="3" fill="url(#brass)"/>
    <path d="M228 96 L232 108 L244 112 L232 116 L228 128 L224 116 L212 112 L224 108 Z" fill="#fff" opacity=".9"/>`),

  augusto: () => wrap(`<rect width="320" height="300" fill="url(#leather)"/><rect width="320" height="300" fill="url(#leatherHi)"/>
    ${[[60, 60], [160, 50], [260, 60], [110, 110], [210, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#3a120d"/>`).join('')}
    <path d="M40 300 C50 230 110 214 160 214 C210 214 270 230 280 300 Z" fill="url(#velvet)"/><path d="M136 216 L160 270 L184 216 Z" fill="#f4efe6"/><path d="M148 222 L160 240 L172 222 Z" fill="#7a2030"/>
    <g transform="rotate(-14 160 150)">
      <ellipse cx="160" cy="146" rx="62" ry="72" fill="url(#skin)"/>
      <path d="M100 150 C90 90 126 78 140 84 M220 150 C230 90 194 78 180 84" stroke="#ece8e2" stroke-width="20" stroke-linecap="round" fill="none"/>
      <ellipse cx="148" cy="98" rx="24" ry="10" fill="#fff" opacity=".3"/>
      <path d="M126 146 Q138 154 150 146 M170 146 Q182 154 194 146" stroke="#3a2016" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M118 176 C134 162 152 166 160 172 C168 166 186 162 202 176 C186 190 170 186 160 182 C150 186 134 190 118 176 Z" fill="#f3f0ea" stroke="#bdb6ab" stroke-width="1.5"/>
      <ellipse cx="160" cy="196" rx="9" ry="6" fill="#7a3a2a"/>
      <circle cx="120" cy="168" r="12" fill="#e0866f" opacity=".35"/><circle cx="200" cy="168" r="12" fill="#e0866f" opacity=".35"/>
    </g>
    <g class="zzz" font-family="Fraunces, Georgia, serif" font-weight="800" fill="#f4ead9"><text x="226" y="92" font-size="22">z</text><text x="246" y="66" font-size="30">z</text><text x="268" y="36" font-size="38">Z</text></g>`),
};
