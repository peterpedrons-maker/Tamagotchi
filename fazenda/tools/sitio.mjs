// Reads the farm out of the map (mapa/mundo.js, mapa/pintura.js), so that the 3D land and the drawn one are the same place: the shore of the
// lagoon, the paths, every tree and coffee bush. Writes gen/sitio.js in the farm's own metres (map minus SITIO0).  node tools/sitio.mjs
import { writeFileSync } from 'node:fs';
import { SITIO0, CAFE } from '../mapa/mundo.js';
import { arvores, lagoa, vias, piso } from '../mapa/pintura.js';
const [ox, oz] = SITIO0, n = v => +v.toFixed(2), P = (x, z) => [n(x - ox), n(z - oz)], perto = (x, z, m = 0) => x > -8 - m && x < 80 + m && z > 74 - m && z < 176 + m;
const A = arvores().filter(a => perto(a.x, a.z)).map(a => [...P(a.x, a.z), n(a.r), n(a.s), a.e || 1, a.fruta ? 'fruta' : a.palma ? 'palma' : /ef/.test(a.c[0]) ? 'ipe' : a.c[0] === '#4d8a3c' ? 'escura' : 'clara']);
const V = vias.filter(v => v.L.some(p => perto(...p))).map(v => [v.w, ...v.L.filter(p => perto(...p, 8)).map(p => P(...p))]);
const i0 = lagoa.reduce((b, p, i) => p[0] > lagoa[b][0] ? i : b, 0), L = [...lagoa.slice(i0), ...lagoa.slice(0, i0)].filter(p => p[0] < 110).map(p => P(...p));
const C = []; for (const [x0, z0, x1, z1] of CAFE) for (let z = z0 + .8, j = 0; z < z1; z += 1.9, j++) for (let x = x0 + .8; x < x1; x += 1.25) { const X = x + (j % 2) * .5, Z = z + Math.sin(x * .24 + 1) * .5; if (perto(X, Z) && !piso(4, X, Z)) C.push(P(X, Z)); }
writeFileSync(new URL('../gen/sitio.js', import.meta.url), `// written by tools/sitio.mjs from the map: do not edit by hand\n/** x, z, radius, chance, stage, kind */\nexport const ARVORES = ${JSON.stringify(A)};\n/** width, points */\nexport const VIAS = ${JSON.stringify(V)};\n/** the shore on this side, north to south or south to north; the water lies to the east */\nexport const MARGEM = ${JSON.stringify(L)};\nexport const CAFEZAL = ${JSON.stringify(C)};\n`);
console.log(A.length, 'trees', V.length, 'paths', L.length, 'shore points', C.length, 'coffee');
