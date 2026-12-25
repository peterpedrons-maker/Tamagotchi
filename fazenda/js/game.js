// The farm as a business: the days, what things cost and bring in, what gets built, the panels where it is decided, and the save.
import { CAMPO, CAIXA, depth } from './sitio.js';
import { SIGNS, SHOP, LOTS } from './build.js';
import { LIXO } from './plot.js';
import { createLar, procura } from './lar.js';
const $ = i => document.getElementById(i), KEY = 'iris-na-roca-2', plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
/** `dias`: nights with watered earth until it is ripe. */
export const CROPS = { cenoura: { nome: 'Cenoura', um: 'cenoura', custo: 4, vale: 11, dias: 2 }, beterraba: { nome: 'Beterraba', um: 'beterraba', custo: 8, vale: 25, dias: 4 }, mandioca: { nome: 'Mandioca', um: 'mandioca', custo: 14, vale: 50, dias: 6 } };
const PRICE = { cenoura: 11, beterraba: 25, mandioca: 50, ovo: 14, leite: 45, queijo: 90, laranja: 9 };
/** Every building: what the next level costs (coins, wood, stone) and brings. Index 0 is level 0; `pede` is what must stand first. */
export const BUILD = {
  casa: { nome: 'Casa', fazer: 'Reformar a casa', nv: [, , { custo: 300, m: 25, p: 10, t: 'Casa maior, com cozinha: fogão a lenha, pia e geladeira. Por fora, telhado novo e varanda com rede.', b: 'Dá para cozinhar, e +50 de fôlego' }, { custo: 900, m: 50, p: 30, t: 'Quarto separado com cama larga, sala com sofá, livros e mesa para quatro. Bandeirinhas no terreiro.', b: '+60 de fôlego e um sofá para descansar' }] },
  galinheiro: { nome: 'Galinheiro', fazer: 'Melhorar o galinheiro', novo: 'Construir o galinheiro', nv: [, { custo: 120, m: 14, p: 4, t: 'Casinha de madeira e cerca. Já vem com duas galinhas!', b: 'Cabem 4 galinhas' }, { custo: 260, m: 24, p: 8, t: 'Paredes pintadas, telhado de telha e mais ninhos.', b: 'Cabem 6 galinhas' }, { custo: 520, m: 36, p: 16, t: 'O melhor galinheiro da região, com galo no telhado.', b: 'Cabem 9 galinhas, e os ovos vão sozinhos para a caixa de venda' }] },
  curral: { nome: 'Curral', fazer: 'Aumentar o curral', novo: 'Construir o curral', nv: [, { custo: 280, m: 30, p: 10, t: 'Um abrigo de madeira com cerca. Já vem com uma vaca!', b: 'Cabem 2 vacas' }, { custo: 720, m: 50, p: 24, t: 'Curral grande, silo e o pasto cercado ao lado.', b: 'Cabem 4 vacas, que pastam sozinhas e não gastam ração' }] },
  catavento: { nome: 'Cata-vento', fazer: 'Melhorar o cata-vento', novo: 'Construir o cata-vento', nv: [, { custo: 320, m: 16, p: 16, t: 'Puxa água do poço durante a madrugada.', b: 'Rega 40 canteiros toda manhã' }, { custo: 680, m: 24, p: 30, t: 'Torre mais alta e canos até o fim do campo.', b: 'Rega o campo inteiro toda manhã' }] },
  celeiro: { nome: 'Celeiro', novo: 'Construir o celeiro', pede: 'curral', nv: [, { custo: 780, m: 70, p: 30, t: 'O celeirão vermelho, perto do píer.', b: 'Todo mato cortado vira ração' }] },
  queijaria: { nome: 'Queijaria', novo: 'Construir a queijaria', pede: 'curral', nv: [, { custo: 640, m: 40, p: 30, t: 'Uma casinha branca só para o leite.', b: 'O leite vira queijo, que vale o dobro' }] },
  pomar: { nome: 'Pomar', novo: 'Plantar o pomar', pede: 'galinheiro', nv: [, { custo: 380, m: 6, p: 0, t: 'Dez pés de laranja atrás da casa.', b: 'Laranjas para colher a cada dois dias' }] },
  estufa: { nome: 'Estufa', novo: 'Construir a estufa', pede: 'catavento', nv: [, { custo: 860, m: 40, p: 34, t: 'Vidro, ferro e mudas fortes.', b: 'Tudo o que se planta nasce um dia adiantado' }] },
};
/** Better tools. The plain ones she has from the first day. */
const TOOLS = { enxada: { nome: 'Enxada larga', custo: 180, t: 'Ara três canteiros a cada golpe.' }, regador: { nome: 'Regador grande', custo: 240, t: 'Carrega o dobro e molha três fileiras.' }, marreta: { nome: 'Marreta pesada', custo: 160, t: 'Quebra pedra com um golpe, e até rocha.' } };
const ROOM = { galinhas: [0, 4, 6, 9], vacas: [0, 2, 4] }, HEN = 50, COW = 260, FEED = 20, WOOD = 35, STONE = 45;
/** What each piece of work takes out of her. */
const TIRE = { rocar: 1, catar: 0, quebrar: 3, cortar: 3, arar: 2, plantar: 1, regar: 1 };

// ---------- the land on the first day: what lies about, always in the same places ----------
const dice = a => () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const NC = Math.round((CAMPO[2] - CAMPO[0]) / CAMPO[4]), NL = Math.round((CAMPO[3] - CAMPO[1]) / CAMPO[4]), WILD = { curral: [6.9, 13.4, -3, 4], pasto: [15.5, 28, -6.5, 4], galinheiro: [-10.6, -5.6, -2, 5.3] };
/** A letter for each bed: '.' bare, else what lies on it. Little of it near the path, more at the far end. */
const wildField = () => { const r = dice(77); let s = ''; for (let l = 0; l < NL; l++) for (let c = 0; c < NC; c++) { const far = Math.min(1, (l + Math.abs(c - 3) * .35) / 9), k = r(), q = r(); s += k > .46 + .34 * far ? '.' : q < .66 ? 'm' : q < .79 ? 'g' : q < .91 ? 'p' : q < .975 || l < 6 ? 't' : 'r'; } return s; };
const wildYard = () => { const r = dice(5), L = []; for (const b of [...Object.values(LOTS), ...Object.values(WILD)]) { const n = (b[1] - b[0]) * (b[3] - b[2]) * .17; for (let i = 0; i < n; i++) { const x = +(b[0] + r() * (b[1] - b[0])).toFixed(2), z = +(b[2] + r() * (b[3] - b[2])).toFixed(2), k = r(); if (depth(x, z) > -1.5 || L.some(o => Math.hypot(o[1] - x, o[2] - z) < .8) || Object.values(SIGNS).some(s => Math.hypot(s[0] - x, s[1] - z) < 1.1)) continue; L.push([k < .74 ? 0 : k < .85 ? 1 : k < .94 ? 2 : 3, x, z]); } } return L; };
const zero = { v: 2, dia: 1, h: 6.5, moedas: 60, madeira: 0, pedra: 0, racao: 0, agua: 24, folego: 140, sementes: { cenoura: 0, beterraba: 0, mandioca: 0 }, bolso: {}, guarda: {}, caixa: {}, ganhou: 0, ouviu: 0, nv: { casa: 1, galinheiro: 0, curral: 0, catavento: 0, celeiro: 0, queijaria: 0, pomar: 0, estufa: 0 }, tem: {}, galinhas: [], vacas: [], comeu: { galinhas: false, vacas: false }, ovos: [], fruta: 0, passo: 0, fez: {} };
/** The first day: a run-down house, 60 coins, the plain tools, and the land. */
const fresh = () => ({ ...structuredClone(zero), campo: wildField(), chao: wildYard(), roca: [] });
/** Everything built, to look at. */
const full = () => ({ ...structuredClone(zero), dia: 84, moedas: 4200, madeira: 60, pedra: 45, racao: 60, sementes: { cenoura: 24, beterraba: 24, mandioca: 24 }, guarda: { cenoura: 9, beterraba: 6, mandioca: 4, ovo: 8, queijo: 3, laranja: 6 }, ganhou: 18600, nv: { casa: 3, galinheiro: 3, curral: 2, catavento: 2, celeiro: 1, queijaria: 1, pomar: 1, estufa: 1 }, tem: { enxada: true, regador: true, marreta: true }, agua: 48, folego: 250, galinhas: [0, 1, 2, 3, 4, 0, 1, 2].map(c => ({ c, a: 4 })), vacas: [0, 1, 2, 3].map(c => ({ c, a: 3, m: c < 2 })), fruta: 2, campo: '', chao: [], roca: Array.from({ length: NC * NL }, (_, i) => { const l = Math.floor(i / NC); return [i, Math.floor(l / 2) % 3, 1, l % 4 < 2 ? 9 : l % 4 === 2 ? 2 : 1, 1]; }), passo: 99 });
/** What to do next, and where: text, when it is done, the place the arrow points to. */
const STEPS = [
  ['Abra espaço no campo: corte mato, junte galhos e quebre pedras. Segure a ação para continuar.', f => (f.rocar || 0) + (f.catar || 0) + (f.quebrar || 0) + (f.cortar || 0) >= 8, [CAMPO[0] + 3, CAMPO[1] + 2]],
  ['Are 9 canteiros com a enxada.', f => f.arar >= 9, [CAMPO[0] + 3, CAMPO[1] + 2]],
  ['Vá até o píer, na lagoa, e compre sementes na canoa do mercado. Ela fica das 7h às 18h.', f => f.comprar >= 1, SHOP],
  ['Plante as sementes. Cada movimento cobre três canteiros lado a lado.', f => f.plantar >= 6, [CAMPO[0] + 3, CAMPO[1] + 2]],
  ['Regue o que plantou. O regador se enche no poço ou na lagoa.', f => f.regar >= 6, [CAMPO[0] + 3, CAMPO[1] + 2]],
  ['Limpe mais um pouco, se quiser, entre em casa e durma na cama. As plantas crescem de noite, se a terra estiver molhada.', f => f.dormir >= 1, SIGNS.casa],
  ['Regue todo dia até as cenouras ficarem prontas, e colha.', f => f.colher >= 3, [CAMPO[0] + 3, CAMPO[1] + 2]],
  ['Ponha a colheita na caixa vermelha. O dinheiro chega na manhã seguinte.', f => f.entregar >= 1, CAIXA],
  ['Junte moedas, madeira e pedra, e construa o galinheiro na placa do martelo.', (f, S) => S.nv.galinheiro >= 1, SIGNS.galinheiro],
  ['Dê milho às galinhas e pegue os ovos de manhã.', f => f.ovo >= 2, [-6.5, 2.8]],
  ['Construa o curral. Ele vem com uma vaca.', (f, S) => S.nv.curral >= 1, SIGNS.curral],
  ['Tire leite da vaca de manhã.', f => f.leite >= 1, [10, 1]],
  ['Erga o cata-vento, para ele regar por você.', (f, S) => S.nv.catavento >= 1, SIGNS.catavento],
  ['Reforme a casa. O projeto está pregado na parede, lá dentro.', (f, S) => S.nv.casa >= 2, SIGNS.casa],
  ['Aumente o curral e abra o pasto.', (f, S) => S.nv.curral >= 2, SIGNS.curral],
  ['Construa o celeiro, a queijaria, o pomar e a estufa.', (f, S) => S.nv.celeiro && S.nv.queijaria && S.nv.pomar && S.nv.estufa, null],
  ['Faça a última reforma da casa.', (f, S) => S.nv.casa >= 3, SIGNS.casa]];

// ---------- little drawings ----------
const ink = 'stroke="#17120f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const ART = {
  cenoura: `<path d="M15 12c4-1 8 1 9 4 0 6-9 14-12 16-3-3-6-9-4-15 1-3 4-5 7-5z" transform="rotate(24 16 20)" fill="#ea8029" ${ink}/><path d="M17 12c-4-3-5-7-4-10 3 1 5 3 5 6 1-4 4-6 7-6 0 4-3 8-6 10z" fill="#7da33f" ${ink}/>`,
  beterraba: `<circle cx="16" cy="20" r="8" fill="#a52c4a" ${ink}/><path d="M16 28v4" ${ink}/><path d="M15 12C9 9 8 5 9 2c5 1 7 5 7 9 0-5 3-8 7-9 1 4-1 8-6 10z" fill="#7da33f" ${ink}/>`,
  mandioca: `<path d="M12 11c4-2 8 0 8 4 0 7-1 13-5 17-4-3-7-13-6-17 0-2 1-3 3-4z" fill="#9b6238" ${ink}/><path d="M11 18l5-1M13 25l4-1" ${ink} fill="none"/><path d="M15 11V7M15 7L8 6M15 7l-4-5M15 7l5-5M15 7l8-1" ${ink} fill="none"/>`,
  ovo: `<path d="M16 5c5 0 9 9 9 15a9 9 0 0 1-18 0c0-6 4-15 9-15z" fill="#fff3dc" ${ink}/>`, leite: `<path d="M12 4h8v5l3 5v15H9V14l3-5z" fill="#fff" ${ink}/><path d="M9 18h14v6H9z" fill="#62a2d1" ${ink}/>`,
  racao: `<path d="M9 9c-4 6-4 21 0 21h14c4 0 4-15 0-21z" fill="#d6b27c" ${ink}/><path d="M9 9l-2-5 5 2 4-3 4 3 5-2-2 5z" fill="#d6b27c" ${ink}/><path d="M16 15v9M13 17l3 2 3-2M13 21l3 2 3-2" ${ink} fill="none"/>`, moeda: `<circle cx="16" cy="16" r="12" fill="#f2b632" ${ink}/><circle cx="16" cy="16" r="7.500" fill="#ffd769" ${ink}/>`,
  galinha: `<path d="M5 14c1 9 7 13 12 13 6 0 10-5 9-14l-2-6-4 1c0 5-4 7-7 7-4 0-6-2-8-1z" fill="#fff3dc" ${ink}/><path d="M20 8c0-4 4-5 6-2l-1 4z" fill="#c23a2b" ${ink}/><path d="M26 11l4 2-4 2z" fill="#f2b632" ${ink}/><circle cx="23.500" cy="11.500" r="1" fill="#17120f"/><path d="M14 27v4M18 27v4" ${ink}/>`,
  vaca: `<path d="M8 11c-4-1-6 0-7 3 3 2 5 2 7 1zM24 11c4-1 6 0 7 3-3 2-5 2-7 1z" fill="#d8c7a8" ${ink}/><path d="M9 10c2-4 12-4 14 0l1 10c0 6-3 9-8 9s-8-3-8-9z" fill="#fffaf0" ${ink}/><path d="M9 11c4-2 6 1 5 5l-5 2z" fill="#4a4552"/><path d="M9 20c4-2 10-2 14 0 1 6-3 9-7 9s-8-3-7-9z" fill="#eb9a8a" ${ink}/><circle cx="12.500" cy="15.500" r="1.400" fill="#17120f"/><circle cx="19.500" cy="15.500" r="1.400" fill="#17120f"/>`,
  facao: `<path d="M20 2c5 3 6 9 2 14l-7 8-4-3z" fill="#cfd3dc" ${ink}/><path d="M11 21l4 3-5 6c-2 1-4-1-3-3z" fill="#8d3f1f" ${ink}/>`, enxada: `<path d="M24 4L9 29" ${ink} stroke-width="5"/><path d="M24 4L9 29" stroke="#b98f60" stroke-width="2"/><path d="M26 3c-6-2-13 1-15 6l9 2z" fill="#cfd3dc" ${ink}/>`, regador: `<path d="M9 14h13v14H9z" fill="#4c86c6" ${ink}/><path d="M22 22l6-9M26 11l5 3" ${ink} fill="none"/><path d="M11 14c0-9 10-9 10 0" ${ink} fill="none"/>`,
  madeira: `<path d="M5 13l17-7 5 5-17 8z" fill="#c08d55" ${ink}/><path d="M5 13l5 6v7l-5-6z" fill="#8a5632" ${ink}/><path d="M10 19l17-8v7l-17 8z" fill="#a8743f" ${ink}/>`,
  pedra: `<path d="M5 21l4-10 9-5 8 6 3 10-6 6H10z" fill="#aab0b8" ${ink}/><path d="M9 11l8 4 9-3M17 15l-2 13" ${ink} fill="none"/>`,
  laranja: `<circle cx="16" cy="19" r="10" fill="#ea8029" ${ink}/><path d="M16 9c0-4 4-7 9-6-1 5-5 7-9 6z" fill="#7da33f" ${ink}/>`,
  queijo: `<path d="M3 17L20 7c6 1 9 5 9 10z" fill="#ffd769" ${ink}/><path d="M3 17h26v9H3z" fill="#f2b632" ${ink}/><circle cx="10" cy="22" r="1.800" fill="#17120f"/><circle cx="20" cy="21" r="2.200" fill="#17120f"/>`,
  marreta: `<path d="M20 11L7 30" ${ink} stroke-width="5"/><path d="M20 11L7 30" stroke="#b98f60" stroke-width="2"/><path d="M11 5l15 9-5 7L7 11z" fill="#cfd3dc" ${ink}/>`,
  cama: `<path d="M3 8v20M3 24h26v4M29 24v-6c0-3-2-4-5-4H12v10" fill="#c23a2b" ${ink}/><path d="M4 15h7v6H4z" fill="#fff3dc" ${ink}/>`,
  panela: `<path d="M6 14h20v9c0 4-3 6-6 6h-8c-3 0-6-2-6-6z" fill="#4a4552" ${ink}/><path d="M4 14h24M2 17h4M26 17h4" ${ink} fill="none"/><path d="M12 9c-2-2 2-3 0-6M19 9c-2-2 2-3 0-6" ${ink} fill="none"/>`,
  radio: `<path d="M5 13h22v16H5z" fill="#8d3f1f" ${ink}/><circle cx="12" cy="20" r="4.500" fill="#f1d47a" ${ink}/><path d="M20 18h4M20 22h4M22 13l5-10" ${ink} fill="none"/>`,
  machado: `<path d="M20 6L8 30" ${ink} stroke-width="5"/><path d="M20 6L8 30" stroke="#b98f60" stroke-width="2"/><path d="M13 5c5-3 10-2 14 2-1 5-4 8-9 9 0-4-2-8-5-11z" fill="#cfd3dc" ${ink}/>`,
  foice: `<path d="M12 20L7 30" ${ink} stroke-width="5"/><path d="M12 20L7 30" stroke="#b98f60" stroke-width="2"/><path d="M12 20C7 8 16 1 28 6c-9-1-14 4-11 13z" fill="#cfd3dc" ${ink}/>`,
  casa: `<path d="M6 15h20v14H6z" fill="#fff3dc" ${ink}/><path d="M3 16L16 4l13 12z" fill="#d8682c" ${ink}/><path d="M13 20h6v9h-6z" fill="#3f79bd" ${ink}/>`,
};
export const icon = n => `<svg viewBox="0 0 32 34" aria-hidden="true">${ART[n]}</svg>`;
const coins = n => `<span class="preco">${icon('moeda')}${n}</span>`;

export function createGame({ L, animals, builds, snd, say, G, pop, pens }) {
  let S = fresh(), keep = true, panel = null, last = []; const F = L.field, P = F.cells, on = L.on, sum = o => Object.values(o).reduce((a, b) => a + b, 0), worth = o => Object.entries(o).reduce((a, [k, n]) => a + Math.round(PRICE[k] * (k === procura(S) ? 1.25 : 1)) * n, 0);
  const K = { get S() { return S; }, get open() { return !!panel; }, get lifeMax() { return 5; }, get energy() { return [0, 140, 190, 250][S.nv.casa]; }, get can() { return S.tem.regador ? 48 : 24; } };

  // ---------- save ----------
  const pack = () => { S.campo = P.map(p => p.lixo ? p.lixo.kind === 'rocha' ? 'r' : p.lixo.kind[0] : '.').join(''); S.chao = F.lixo.filter(q => !q.cell).map(q => [LIXO.indexOf(q.kind), q.x, q.z]); S.roca = P.filter(p => p.tilled || p.seeded).map(p => [p.i, Object.keys(CROPS).indexOf(p.kind), +p.seeded, p.age, +(p.wet > .3)]); S.ovos = L.eggs.map(e => e.nest); animals.hens.forEach((h, i) => { S.galinhas[i] = { c: h.c, a: h.love, p: h.petted }; }); animals.cows.forEach((h, i) => { S.vacas[i] = { c: h.c, a: h.love, p: h.petted, m: h.milk }; }); S.pes = builds.trees.map(o => +!o.off); return S; };
  K.save = () => { if (!keep) return; try { localStorage.setItem(KEY, JSON.stringify(pack())); } catch { /* private window: the game goes on without a save */ } };
  K.saved = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); return o?.v === 2 ? o : null; } catch { return null; } };
  /** Puts the whole farm in the state of a save. */
  K.load = (o, write = true) => {
    keep = write; S = { ...structuredClone(zero), ...o, nv: { ...zero.nv, ...o.nv }, guarda: { ...o.guarda }, sementes: { ...zero.sementes, ...o.sementes } }; L.reset(); F.reset(); animals.clear(); pens.vacas = S.nv.curral > 1 ? pens.pasto : pens.curral; bed(); for (const n in BUILD) builds.set(n, S.nv[n]); offers();
    [...(S.campo || '')].forEach((c, i) => { const k = { m: 'mato', g: 'galho', p: 'pedra', t: 'toco', r: 'rocha' }[c]; if (k && P[i]) F.put(k, P[i].x, P[i].z, P[i]); }); for (const [k, x, z] of S.chao || []) F.put(LIXO[k], x, z); for (const [i, k, s, a, w] of S.roca || []) { const p = P[i]; if (!p) continue; p.kind = Object.keys(CROPS)[k]; p.need = CROPS[p.kind].dias; p.want = p.till = 1; p.seeded = !!s; p.age = a; p.wet = p.wetNow = w ? 1 : 0; p.look(); if (p.seeded && p.wet && p.stage < 0) p.set(0); p.pop = 1; p.live = true; }
    tune(); for (const h of S.galinhas) { const a = animals.hen(h.c); a.love = h.a; a.petted = !!h.p; } for (const c of S.vacas) { const a = animals.cow(c.c); a.love = c.a; a.petted = !!c.p; a.milk = !!c.m; } for (const i of S.ovos) L.egg(i); builds.trees.forEach((t, i) => { t.off = !(S.nv.pomar && (S.pes ? S.pes[i] : 1)); }); G.hero.life = K.lifeMax; L.seed = Object.keys(CROPS).find(k => S.sementes[k] > 0) || 'cenoura'; hud();
  };
  /** Where the cows lie down: in the corral, or at the far end of the pasture. */
  const bed = () => S.nv.curral > 1 ? animals.doors.vacas.set(18.4, 0, -4.2) : animals.doors.vacas.set(10.4, 0, -2.6);
  const tune = () => { L.power.enxada = S.tem.enxada ? 2 : 1; L.power.regador = S.tem.regador ? 2 : 1; L.power.marreta = S.tem.marreta ? 2 : 1; }, offers = () => { for (const n in BUILD) builds.offer(n, !!on.sign(n)); };
  K.start = how => K.load(how === 'nova' ? fresh() : how === 'pronta' ? full() : K.saved() || fresh(), how !== 'pronta');

  // ---------- what her work brings ----------
  const did = K.did = (w, n = 1) => { S.fez[w] = (S.fez[w] || 0) + n; goal(); };
  const goal = () => { const was = S.passo; while (S.passo < STEPS.length && STEPS[S.passo][1](S.fez, S)) S.passo++; if (S.passo !== was) snd.chime(1); $('meta').hidden = S.passo >= STEPS.length; if (S.passo < STEPS.length) $('meta-t').textContent = STEPS[S.passo][0]; K.where = STEPS[S.passo]?.[2] || null; K.goalText = STEPS[S.passo]?.[0] || ''; };
  const give = (k, n, p) => { S[k] += n; if (p) pop(`+${n}`, p, k); };
  on.label = () => S.sementes[L.seed] > 0 ? `Plantar ${CROPS[L.seed].um}` : 'Plantar'; on.seeds = () => sum(S.sementes) > 0; on.water = () => S.agua > 0; on.full = () => S.agua >= K.can; on.goods = () => sum(S.bolso) > 0;
  on.canPlant = () => { if (S.sementes[L.seed] > 0) return true; const k = Object.keys(CROPS).find(k => S.sementes[k] > 0); if (k) { L.seed = k; hud(); return true; } say('Sem sementes. A canoa do mercado, no píer, tem.'); snd.no(); return false; };
  on.sow = (k, p) => { if (!(S.sementes[k] > 0)) return false; S.sementes[k]--; p.need = CROPS[k].dias; p.age = S.nv.estufa ? 1 : 0; did('plantar'); hud(); return true; };
  /** Has she the strength, and the tool, for this? */
  on.able = (w, o) => { if (o?.kind === 'rocha' && !S.tem.marreta) { say('Essa rocha pede uma marreta pesada. A canoa vende.'); snd.no(); return false; } if (S.folego >= (TIRE[w] || 0) || !TIRE[w]) return true; say('Íris está sem fôlego. Durma para descansar.'); snd.no(); return false; };
  on.tire = w => { if (!TIRE[w]) return; S.folego = Math.max(0, S.folego - TIRE[w]); breath(); };
  on.hungry = () => ({ galinhas: !S.comeu.galinhas && S.galinhas.length, vacas: S.nv.curral === 1 && !S.comeu.vacas && S.vacas.length });
  on.canFeed = w => { if (S.racao >= S[w].length) return true; say('Falta ração. A canoa do mercado tem.'); snd.no(); return false; };
  on.sign = n => { const b = BUILD[n]; if (n === 'casa' || b.pede && !S.nv[b.pede]) return null; return b.nv[S.nv[n] + 1] ? (S.nv[n] ? b.fazer : b.novo) : null; };
  on.unload = () => { const L2 = Object.entries(S.bolso).flatMap(([k, n]) => Array(n).fill(k)); const v = worth(S.bolso), n = L2.length; for (const [k, m] of Object.entries(S.bolso)) S.caixa[k] = (S.caixa[k] || 0) + m; S.bolso = {}; hud(); say(`${plural(n, 'produto', 'produtos')} na caixa. Amanhã cedo chegam ${v} moedas.`); return L2.sort(() => Math.random() - .5).slice(0, 8); };
  const pocket = (k, p, n = 1) => { S.bolso[k] = (S.bolso[k] || 0) + n; if (p) pop(`+${n}`, p, k); hud(); };
  on.did = (w, o, p) => {
    if (w === 'colher' || w === 'ovo') pocket(o === 'ovo' ? 'ovo' : o, p); else if (w === 'fruta') pocket('laranja', p, 3); else if (w === 'leite') pocket(S.nv.queijaria ? 'queijo' : 'leite', { x: o.x, y: 1.6, z: o.z }); else if (w === 'racao') { S.racao -= S[o].length; S.comeu[o] = true; } else if (w === 'amor') { o.petted = true; o.love = Math.min(5, o.love + 1); } else if (w === 'encher') { S.agua = K.can; } else if (w === 'regar') { S.agua = Math.max(0, S.agua - o); if (!S.agua) say('O regador secou.'); }
    else if (w === 'rocar') { if (S.nv.celeiro) give('racao', 1, p); } else if (w === 'catar') give('madeira', 2, p); else if (w === 'quebrar') give('pedra', o === 'rocha' ? 8 : 2, p); else if (w === 'cortar') give('madeira', 5, p); hud(); did(w, w === 'arar' || w === 'regar' ? o : 1); if (!['arar', 'rocar', 'regar'].includes(w)) K.save(); };
  on.built = n => { S.nv[n]++; const b = BUILD[n], lot = LOTS[n]; if (lot) F.clean([lot[0] - .4, lot[1] + .4, lot[2] - .4, lot[3] + .6]); if (WILD[n]) F.clean(WILD[n]); if (n === 'curral' && S.nv.curral > 1) F.clean(WILD.pasto); builds.set(n, S.nv[n], true); offers();
    if (n === 'galinheiro' && S.nv[n] === 1) { for (const c of [0, 1]) { S.galinhas.push({ c, a: 0 }); animals.hen(c); } S.comeu.galinhas = false; S.racao += 6; } if (n === 'curral') { if (S.nv.curral === 1) { S.vacas.push({ c: 0, a: 0 }); animals.cow(0); S.comeu.vacas = true; } else { pens.vacas = pens.pasto; bed(); animals.cows.forEach((c, i) => c.place(18.5 + i * 2.4, -1 + (i % 2) * 2)); } } if (n === 'pomar') for (const t of builds.trees) t.off = false; if (n === 'casa') { S.folego = K.energy; }
    G.onBuilt?.(n); snd.chime(1.2); say(`${b.nome}: ${b.nv[S.nv[n]].b.replace(/^[A-Z]/, c => c.toLowerCase())}!`); did('melhorar'); hud(); K.save(); };

  // ---------- the days ----------
  /** One night goes by. `fell`: she did not walk to bed by herself. */
  K.dawn = ({ fell = false } = {}) => {
    const R = [], v = worth(S.caixa), n = sum(S.caixa); if (fell) R.push(['cama', 'Você caiu no sono no sítio e acordou cansada.']); if (n) { S.moedas += v; S.ganhou += v; S.caixa = {}; R.push(['moeda', `A venda de ${plural(n, 'produto', 'produtos')} rendeu ${v} moedas.`]); did('vender'); }
    S.dia++; S.h = 6; for (const p of P) p.dawn(); const ripe = P.filter(p => p.ripe).length; if (ripe) R.push(['cenoura', `${plural(ripe, 'canteiro pronto', 'canteiros prontos')} para colher.`]);
    // the land goes on by itself: weeds come back to what is left alone, the wind brings down twigs
    const idle = P.filter(p => !p.lixo && !p.tilled); for (let i = 0; i < Math.min(3, Math.floor(idle.length / 25)); i++) { const p = idle[Math.floor(Math.random() * idle.length)]; if (!p.lixo) F.put(Math.random() < .8 ? 'mato' : 'galho', p.x, p.z, p); } const free = F.lixo.filter(q => !q.cell).length; for (let i = 0, k = 0; i < 40 && k < (free < 45 ? 5 : 0); i++) { const x = -24 + Math.random() * 54, z = -24 + Math.random() * 62; if (depth(x, z) > -2 || x > CAMPO[0] - 1 && x < CAMPO[2] + 1 && z > CAMPO[1] - 1 && z < CAMPO[3] + 1) continue; const g = G.free(x, z); if (!g) continue; F.put(Math.random() < .5 ? 'galho' : Math.random() < .5 ? 'pedra' : 'mato', +x.toFixed(2), +z.toFixed(2)); k++; }
    if (S.galinhas.length) { if (S.comeu.galinhas) { let e = 0; for (const h of animals.hens) e += h.love >= 5 && Math.random() < .5 ? 2 : 1; if (S.nv.galinheiro > 2) { S.caixa.ovo = (S.caixa.ovo || 0) + e; R.push(['ovo', `${plural(e, 'ovo já está', 'ovos já estão')} na caixa de venda.`]); } else { for (let i = 0; i < e; i++) L.egg(L.eggs.length + i); R.push(['ovo', `${plural(e, 'ovo', 'ovos')} nos ninhos.`]); } } else R.push(['galinha', 'As galinhas ficaram com fome e não botaram.']); }
    if (S.vacas.length) { if (S.comeu.vacas || S.nv.curral > 1) { for (const c of animals.cows) c.milk = true; R.push(['vaca', `${S.vacas.length === 1 ? 'A vaca está' : 'As vacas estão'} com leite.`]); } else R.push(['vaca', 'O cocho ficou vazio: hoje não tem leite.']); }
    if (S.nv.pomar && S.dia % 2 === 0) { for (const t of builds.trees) t.off = false; R.push(['laranja', 'As laranjas estão maduras.']); } const w = [0, 40, 999][S.nv.catavento]; if (w) { let q = 0; for (const p of P) if (p.seeded && !p.ripe && q < w) { p.wet = 1; p.live = true; q++; } if (q) R.push(['regador', `O cata-vento regou ${plural(q, 'canteiro', 'canteiros')}.`]); }
    for (const a of [...animals.hens, ...animals.cows]) a.petted = false; S.comeu = { galinhas: false, vacas: false }; S.folego = Math.round(K.energy * (fell ? .6 : 1)); if (!fell) did('dormir'); hud(); K.save(); last = R; return R;
  };
  K.morning = () => show(`<h2>Dia ${S.dia}</h2><ul class="lista">${(last.length ? last : [['casa', 'Bom dia! Tudo calmo na fazenda.']]).map(([i, t]) => `<li>${icon(i)}<span>${t}</span></li>`).join('')}</ul><div class="fim"><button class="papel forte" data-x="fecha">Começar o dia</button></div>`);
  K.tick = dt => { S.h += dt * .034; builds.canoa.here = S.h >= 7 && S.h < 18; if (Math.floor(S.h * 6) !== K.m) { K.m = Math.floor(S.h * 6); clock(); } };

  // ---------- panels ----------
  const box = $('painel'), show = html => { $('painel-c').innerHTML = html; const was = box.hidden; box.hidden = false; panel = true; if (was) { snd.tap(); box.querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); } };
  K.close = () => { if (!panel) return; box.hidden = true; panel = null; document.activeElement?.blur(); snd.tap(); };
  const row = (i, n, t, price, id, off, tag = '', many = 0) => `<li>${icon(i)}<span><b>${n}</b>${tag ? ` <em>${tag}</em>` : ''}<small>${t}</small></span>${many ? `<button class="papel" data-x="${id}:${many}" ${S.moedas < price * many ? 'disabled' : ''} aria-label="Comprar ${many}">${many}×</button>` : ''}<button class="papel" data-x="${id}" ${off ? 'disabled' : ''}>${off && typeof off === 'string' ? off : coins(price)}</button></li>`;
  const shop = () => { const roomH = ROOM.galinhas[S.nv.galinheiro] - S.galinhas.length, roomC = ROOM.vacas[S.nv.curral] - S.vacas.length, m = S.moedas; show(`<header><h2>Canoa do mercado</h2>${coins(m)}<button class="x" data-x="fecha" aria-label="Fechar">✕</button></header><div class="cols"><section><h3>Sementes e materiais</h3><ul class="lista">${Object.entries(CROPS).map(([k, c]) => row(k, `Semente de ${c.um}`, `Pronta em ${c.dias} dias, vende por ${c.vale}`, c.custo, 's:' + k, m < c.custo, `tem ${S.sementes[k]}`, 6)).join('')}${row('madeira', 'Madeira', 'Cinco tábuas', WOOD, 'madeira', m < WOOD, `tem ${S.madeira}`)}${row('pedra', 'Pedra', 'Cinco blocos', STONE, 'pedra', m < STONE, `tem ${S.pedra}`)}</ul></section><section><h3>Bichos e ferramentas</h3><ul class="lista">${row('racao', 'Saco de ração', '10 porções para os bichos', FEED, 'racao', m < FEED, `tem ${S.racao}`)}${row('galinha', 'Galinha', S.nv.galinheiro ? roomH > 0 ? 'Bota um ovo por dia se comer' : 'O galinheiro está cheio' : 'Primeiro construa o galinheiro', HEN, 'galinha', !S.nv.galinheiro ? 'Sem lugar' : roomH <= 0 ? 'Cheio' : m < HEN, S.nv.galinheiro ? `${S.galinhas.length} de ${ROOM.galinhas[S.nv.galinheiro]}` : '')}${row('vaca', 'Vaca', S.nv.curral ? roomC > 0 ? 'Dá leite toda manhã' : 'O curral está cheio' : 'Primeiro construa o curral', COW, 'vaca', !S.nv.curral ? 'Sem lugar' : roomC <= 0 ? 'Cheio' : m < COW, S.nv.curral ? `${S.vacas.length} de ${ROOM.vacas[S.nv.curral]}` : '')}${Object.entries(TOOLS).map(([k, t]) => row(k, t.nome, t.t, t.custo, 't:' + k, S.tem[k] ? 'Já tem' : m < t.custo)).join('')}</ul></section></div>`); };
  const lacks = x => { const L2 = []; if (S.moedas < x.custo) L2.push(plural(x.custo - S.moedas, 'moeda', 'moedas')); if (S.madeira < x.m) L2.push(`${x.m - S.madeira} de madeira`); if (S.pedra < x.p) L2.push(`${x.p - S.pedra} de pedra`); return L2; }, need = (k, n) => n ? `<span class="preco ${S[k === 'moeda' ? 'moedas' : k] < n ? 'curto' : ''}">${icon(k)}${n}</span>` : '';
  const build = n => { const b = BUILD[n], lv = S.nv[n], x = b.nv[lv + 1], max = b.nv.length - 1, stars = max > 1 ? `<span class="nivel" aria-label="Nível ${lv} de ${max}">${Array.from({ length: max }, (_, i) => `<i class="${i < lv ? 'tem' : ''}"></i>`).join('')}</span>` : ''; if (!x) return `<div class="obra"><div>${stars}<p><b>No nível máximo.</b></p></div></div>`; const f = lacks(x); return `<div class="obra"><div>${stars}<p><b>${x.t}</b></p><p class="ganha">${x.b}</p><p class="gasta">${need('moeda', x.custo)}${need('madeira', x.m)}${need('pedra', x.p)}</p></div><button class="papel forte" data-x="obra:${n}" ${f.length ? 'disabled' : ''}>${lv ? 'Melhorar' : n === 'pomar' ? 'Plantar' : 'Construir'}</button></div>${f.length ? `<p class="falta">Falta: ${f.join(', ')}.</p>` : ''}`; };
  const head = t => `<header><h2>${t}</h2>${coins(S.moedas)}<button class="x" data-x="fecha" aria-label="Fechar">✕</button></header>`;
  on.panel = (w, n) => { if (w === 'loja') shop(); else if (w === 'placa') show(head(BUILD[n].nome) + build(n)); else if (w === 'casa') G.enter('casa'); else if (lar[w]) lar[w](); };
  const lar = createLar({ K, G, L, snd, say, icon, show, head, build, hud: () => hud(), pop, TOOLS, CROPS, PRICE, onde: 'na canoa' });
  box.addEventListener('click', e => {
    if (e.target === box) return K.close(); const b = e.target.closest('[data-x]'); if (!b || b.disabled) return; const [a, n, q] = b.dataset.x.split(':'); if (a === 'fecha') return K.close(); if (a === 'lar') return lar.click([n, q]); if (a === 'dorme') { K.close(); G.sleep(); return; } if (a === 'obra') { const x = BUILD[n].nv[S.nv[n] + 1]; if (lacks(x).length) return; S.moedas -= x.custo; S.madeira -= x.m; S.pedra -= x.p; hud(); K.close(); if (n === 'casa') on.built('casa'); else L.build(n); return; }
    if (a === 's') { const m = +q || 1; S.moedas -= CROPS[n].custo * m; S.sementes[n] += m; L.seed = n; did('comprar', m); } if (a === 'racao') { S.moedas -= FEED; S.racao += 10; } if (a === 'madeira') { S.moedas -= WOOD; S.madeira += 5; } if (a === 'pedra') { S.moedas -= STONE; S.pedra += 5; } if (a === 'galinha') { S.moedas -= HEN; const c = S.galinhas.length % 5; S.galinhas.push({ c, a: 0 }); animals.hen(c); goal(); } if (a === 'vaca') { S.moedas -= COW; const c = S.vacas.length; S.vacas.push({ c, a: 0 }); animals.cow(c); goal(); } if (a === 't') { S.moedas -= TOOLS[n].custo; S.tem[n] = true; tune(); if (n === 'regador') S.agua = K.can; }
    snd.coin(0); hud(); const y = box.firstElementChild.scrollTop; shop(); box.firstElementChild.scrollTop = y; box.querySelector(`[data-x="${b.dataset.x}"]:not(:disabled)`)?.focus({ preventScroll: true }); K.save();
  });

  // ---------- what is always on the screen ----------
  const clock = () => { const h = S.h % 24, m = Math.floor((h % 1) * 6) * 10; $('hora').textContent = `Dia ${S.dia}, ${String(Math.floor(h)).padStart(2, '0')}:${String(m).padStart(2, '0')}`; $('ceu').style.setProperty('--u', String(Math.min(1, Math.max(0, (S.h - 6) / 20)))); $('ceu').classList.toggle('noite', S.h >= 19.2); };
  const breath = () => { const u = S.folego / K.energy, e = $('folego'); e.style.setProperty('--u', u.toFixed(3)); e.classList.toggle('pouco', u < .25); e.setAttribute('aria-label', `Fôlego: ${S.folego} de ${K.energy}`); $('agua').style.setProperty('--u', (S.agua / K.can).toFixed(3)); $('agua').setAttribute('aria-label', `Água no regador: ${S.agua} de ${K.can}`); };
  const hud = K.hud = () => { builds.hay.visible = S.nv.curral > 0 && S.comeu.vacas; $('moedas').textContent = S.moedas; const n = sum(S.bolso), c = sum(S.caixa); $('na-caixa').textContent = [n ? `No bolso: ${n} (vale ${worth(S.bolso)})` : '', c ? `Na caixa: ${worth(S.caixa)} moedas amanhã` : ''].filter(Boolean).join(' · '); $('mat').innerHTML = [['madeira', S.madeira], ['pedra', S.pedra], ['racao', S.racao]].map(([k, v]) => `<span class="preco" title="${k === 'racao' ? 'ração' : k}">${icon(k)}${v}</span>`).join(''); $('sementes').innerHTML = Object.entries(CROPS).map(([k, c], i) => `<button class="papel" data-s="${k}" aria-pressed="${L.seed === k}" aria-label="${c.nome}: ${S.sementes[k]} sementes">${icon(k)}<b>${S.sementes[k]}</b><kbd>${i + 1}</kbd></button>`).join(''); K.hearts(); breath(); clock(); goal(); };
  K.hearts = () => { const n = G.hero.life, m = K.lifeMax; $('vida').innerHTML = Array.from({ length: m }, (_, i) => `<i class="${i < n ? '' : 'foi'}"></i>`).join(''); $('vida').setAttribute('aria-label', `Vida: ${n} de ${m}`); $('vida').hidden = !G.treino; };
  K.pick = k => { L.seed = k; snd.tap(); hud(); }; $('sementes').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { b.blur(); K.pick(b.dataset.s); } });
  return K;
}
