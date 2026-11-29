// Game rules and save data. No rendering here.
import { rng, clamp } from './util.js';

export const BIOMES = {
  costa:    { label: 'Costa',            desc: 'Sol forte e vento do mar. Areia e seixos claros; o musgo sofre para crescer.',
              weather: { sol: 3, nublado: 1.5, chuva: 1, tempestade: 1.2, vento: 3, neblina: 0.8 }, temp: 0.65,
              ground: ['#3a3527', '#a3ac5c'], rock: ['#2b2a27', '#8a857a'], moss: 0.5, grass: 1.1, sand: 0.8, spires: 0.5, bg: [0.32, 0.25, 0.3] },
  campo:    { label: 'Campo',            desc: 'Ensolarado e aberto. Grama alta e flores; chuvas curtas.',
              weather: { sol: 4, nublado: 2, chuva: 1.4, tempestade: 0.5, vento: 1.5, neblina: 0.3 }, temp: 0.6,
              ground: ['#33361d', '#b2b84e'], rock: ['#2a2723', '#857c6c'], moss: 0.7, grass: 1.8, sand: 0.2, spires: 0.4, bg: [0.2, 0.4, 0.3] },
  floresta: { label: 'Floresta',         desc: 'Equilibrada. Sombra, chuvas regulares e muitos bichos.',
              weather: { sol: 2.5, nublado: 2, chuva: 2, tempestade: 0.6, vento: 1, neblina: 1 }, temp: 0.5,
              ground: ['#1d3a16', '#77a83c'], rock: ['#1d201e', '#727a73'], moss: 1.1, grass: 1, sand: 0, spires: 1, bg: [0.27, 0.4, 0.2] },
  vale:     { label: 'Vale das névoas',  desc: 'Úmido e enevoado. Musgo e samambaias crescem rápido; pouco sol.',
              weather: { sol: 1, nublado: 3, chuva: 3, tempestade: 1, vento: 0.5, neblina: 3.5 }, temp: 0.45,
              ground: ['#163614', '#5f9a3a'], rock: ['#1a1f1d', '#5f6a64'], moss: 1.5, grass: 0.6, sand: 0, spires: 1.3, bg: [0.33, 0.35, 0.18] },
  montanha: { label: 'Montanha',         desc: 'Frio, ventoso e iluminado. Pedras altas; tempestades fortes.',
              weather: { sol: 2.2, nublado: 2, chuva: 1, tempestade: 1.3, vento: 3, neblina: 1.5 }, temp: 0.3,
              ground: ['#2a3324', '#8ea06a'], rock: ['#24272a', '#8f959a'], moss: 0.8, grass: 0.8, sand: 0, spires: 1.8, bg: [0.38, 0.15, 0.25] },
};

export const SPECIES = {
  junipero: { label: 'Junípero', desc: 'Resistente ao sol e ao vento. Copas em nuvens bem definidas.', moist: [35, 75], sunLove: 1, windTol: 0.85, speed: 1,
              pal: ['#11280c', '#74ad3b', '#a8b648', '#0c1d08'], flat: 0.45 },
  bordo:    { label: 'Bordo-japonês', desc: 'Folhas vermelhas. Gosta de umidade e meia-sombra; sofre com ventania e sol forte.', moist: [50, 90], sunLove: 0.55, windTol: 0.35, speed: 1.15,
              pal: ['#8a2414', '#f2703c', '#f8b048', '#521509'], flat: 0.6, maple: true },
  pinheiro: { label: 'Pinheiro-negro', desc: 'Cresce devagar e fica imponente. Aguenta frio, vento e seca.', moist: [25, 65], sunLove: 0.9, windTol: 1, speed: 0.8,
              pal: ['#0b1f10', '#3f7a3c', '#6d9a52', '#07140a'], flat: 0.3 },
};

export const COMPANIONS = {
  ra:      { label: 'Rã-musgo', desc: 'Adora chuva e pedras com musgo.' },
  carpas:  { label: 'Carpas-anãs', desc: 'Nadam em volta da ilha e deixam o lago vivo.' },
  caracol: { label: 'Caracol-âmbar', desc: 'Sobe o tronco devagar e come folhas caídas.' },
};

/** Animals: some can be chosen at the start, the rest arrive when the bosque meets their needs. */
export const ANIMALS = {
  ra:        { label: 'Rã-musgo',           hint: 'Aparece com musgo plantado e muita umidade.' },
  carpas:    { label: 'Carpas-anãs',        hint: 'Chegam quando a harmonia do bosque passa de 80.' },
  caracol:   { label: 'Caracol-âmbar',      hint: 'Vem atrás das folhas que você poda.' },
  camaroes:  { label: 'Camarões-cristal',   hint: 'Surgem no lago depois de muitas horas de chuva.' },
  borboleta: { label: 'Borboleta-de-cobre', hint: 'Visita bosques com azaleias e dias de sol.' },
  vagalumes: { label: 'Vaga-lumes',         hint: 'Aparecem em noites secas sobre bastante musgo.' },
};

export const PLANTS = {
  musgo:     { label: 'Musgo',     cost: 1, desc: 'Cobre o chão. Segura a umidade.' },
  grama:     { label: 'Grama',     cost: 1, desc: 'Tufos que dançam com o vento.' },
  samambaia: { label: 'Samambaia', cost: 2, desc: 'Gosta de sombra e umidade.' },
  cogumelo:  { label: 'Cogumelos', cost: 2, desc: 'Brilham à noite.' },
  azaleia:   { label: 'Azaleia',   cost: 3, desc: 'Flores rosadas que atraem borboletas.' },
};

export const STAGES = [
  { at: 0, label: 'Muda' }, { at: 0.2, label: 'Bonsai jovem' }, { at: 0.45, label: 'Bonsai adulto' }, { at: 0.7, label: 'Bonsai ancião' }, { at: 0.92, label: 'Bonsai lendário' },
];
export const stageOf = g => { let s = STAGES[0]; STAGES.forEach(x => { if (g >= x.at) s = x; }); return s; };

export const DAY_SECONDS = { normal: 360, rapido: 60 };   // real seconds per in-game day
const SAVE_KEY = 'bosque-de-vidro-save-v1';
const OPT_KEY = 'bosque-de-vidro-options-v1';

export function loadOptions() { try { return { quality: 'media', speed: 'normal', ...JSON.parse(localStorage.getItem(OPT_KEY) || '{}') }; } catch { return { quality: 'media', speed: 'normal' }; } }
export function saveOptions(o) { try { localStorage.setItem(OPT_KEY, JSON.stringify(o)); } catch { /* storage unavailable */ } }
export function loadSave() { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); return s && s.version === 1 ? s : null; } catch { return null; } }
export function writeSave(s) { try { s.lastReal = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch { /* storage unavailable */ } }
export function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ } }

export function newGame({ worldSeed, region, species, companion, name }) {
  return {
    version: 1, name: name || 'Meu bosque', worldSeed, region, species, companion,
    hour: 7, day: 1, growth: 0.03, health: 80, moist: 60, harmony: 50, seeds: 6,
    plants: [], prune: {}, wild: {}, prunes: 0,
    animals: { [companion]: true }, stats: { rainHours: 0, sunHours: 0, dryNights: 0 },
    weather: 'sol', weatherLeft: 3, createdAt: Date.now(), lastReal: Date.now(),
  };
}

export function pickWeather(biome, R = Math.random, current) {
  const w = BIOMES[biome].weather; const keys = Object.keys(w).filter(k => k !== current);
  const tot = keys.reduce((s, k) => s + w[k], 0); let r = R() * tot;
  for (const k of keys) { r -= w[k]; if (r <= 0) return k; }
  return keys[0];
}

/**
 * Advance the simulation by `hours` of game time. `wx` is the live weather mix
 * ({rain, sun, wind, cloud, storm}); offline catch-up passes the preset values.
 * Returns events (new animals, stage ups) for the UI.
 */
export function simulate(s, hours, wx, isNight) {
  const sp = SPECIES[s.species]; const events = [];
  const counts = plantCounts(s);
  // soil moisture
  const evaporation = (isNight ? 0.4 : 1.6) * (0.4 + wx.sun) * (1 + wx.wind * 0.8) * (1 - Math.min(counts.musgo, 8) * 0.04);
  s.moist = clamp(s.moist + (wx.rain * 9 - evaporation) * hours, 0, 100);
  // health: moisture in the species' range, light, wind tolerance
  const [lo, hi] = sp.moist; const mOk = s.moist < lo ? 1 - (lo - s.moist) / 40 : s.moist > hi ? 1 - (s.moist - hi) / 30 : 1;
  const windHurt = Math.max(0, wx.wind - sp.windTol) * 0.8;
  const sunHurt = sp.sunLove < 0.7 ? Math.max(0, wx.sun - 0.8) * (0.7 - sp.sunLove) * 2 : 0;
  const target = clamp(100 * (clamp(mOk, 0, 1) - windHurt - sunHurt), 5, 100);
  s.health += (target - s.health) * Math.min(1, hours * 0.08);
  // growth (only by day, needs light)
  if (!isNight) {
    const light = 0.35 + 0.65 * Math.min(1, wx.sun * (sp.sunLove >= 0.7 ? 1.2 : 1.6));
    const before = stageOf(s.growth);
    s.growth = clamp(s.growth + hours * 0.0026 * sp.speed * (s.health / 100) * light * (0.7 + s.harmony / 330), 0, 1);
    const after = stageOf(s.growth); if (after !== before) events.push({ type: 'stage', label: after.label });
    for (let k = 0; k < 12; k++) s.wild[k] = Math.min(3, (s.wild[k] || 0) + hours * 0.012);
  }
  // harmony: care, variety, overgrowth
  const variety = Object.values(counts).filter(v => v > 0).length;
  const wildAvg = Object.values(s.wild).reduce((a, b) => a + b, 0) / 12;
  const hTarget = clamp(30 + variety * 8 + Object.keys(s.animals).length * 5 + s.health * 0.2 - wildAvg * 12, 0, 100);
  s.harmony += (hTarget - s.harmony) * Math.min(1, hours * 0.05);
  // weather memory for animal arrivals
  s.stats.rainHours += wx.rain > 0.3 ? hours : 0;
  s.stats.sunHours += !isNight && wx.sun > 0.7 ? hours : 0;
  if (isNight && wx.rain < 0.1) s.stats.dryNights += hours / 10;
  // wind brings seeds
  s.seedAcc = (s.seedAcc || 0) + hours * (0.12 + wx.wind * 0.5);
  while (s.seedAcc >= 1) { s.seedAcc -= 1; s.seeds = Math.min(30, s.seeds + 1); }
  // arrivals
  const arrive = (id, ok) => { if (!s.animals[id] && ok) { s.animals[id] = true; events.push({ type: 'animal', id, label: ANIMALS[id].label }); } };
  arrive('ra', counts.musgo >= 2 && s.moist > 60);
  arrive('camaroes', s.stats.rainHours >= 10);
  arrive('caracol', s.prunes >= 4);
  arrive('borboleta', counts.azaleia >= 1 && s.stats.sunHours >= 8);
  arrive('vagalumes', counts.musgo >= 3 && s.stats.dryNights >= 1);
  arrive('carpas', s.harmony >= 80);
  return events;
}
export function plantCounts(s) { const c = { musgo: 0, grama: 0, samambaia: 0, cogumelo: 0, azaleia: 0 }; s.plants.forEach(p => { c[p.type] = (c[p.type] || 0) + 1; }); return c; }

// ---------- region names ----------
const NAMES = {
  costa: [['Enseada', 'Praia', 'Costa', 'Baía'], ['do Vento', 'das Garças', 'Serena', 'de Sal', 'das Conchas', 'Dourada']],
  campo: [['Campos', 'Planície', 'Prado', 'Colinas'], ['de Âmbar', 'do Sol', 'Dourados', 'das Abelhas', 'Altas', 'do Trigo']],
  floresta: [['Bosque', 'Floresta', 'Mata', 'Arvoredo'], ['Antigo', 'dos Musgos', 'das Corujas', 'Profundo', 'do Orvalho', 'Verde']],
  vale: [['Vale', 'Ravina', 'Grota', 'Brejo'], ['das Névoas', 'do Orvalho', 'Sombrio', 'da Lua', 'das Samambaias', 'Úmido']],
  montanha: [['Picos', 'Serra', 'Encosta', 'Cume'], ['de Ardósia', 'do Vento', 'Gelados', 'das Águias', 'de Granito', 'Altos']],
};
export function regionName(biome, seed) { const R = rng(seed); const [a, b] = NAMES[biome]; return `${a[(R() * a.length) | 0]} ${b[(R() * b.length) | 0]}`; }
