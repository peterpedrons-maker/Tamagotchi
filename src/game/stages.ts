import type { Zone } from "./track";

/** Light, sky and haze of one time of day. */
export interface Palette {
  id: "morning" | "day" | "golden" | "sunset" | "night";
  label: string;
  icon: string;
  /** photo dome in public/sky, its brightness and tint */
  sky: string;
  skyGain: number;
  skyTint: number;
  /** haze: colour of the horizon, brightness, where it starts, how fast it thickens (m) */
  haze: number;
  hazeGain: number;
  fogStart: number;
  fogDepth: number;
  /** sun or moon light */
  sun: number;
  sunPower: number;
  /** direction towards the sun / moon (world space, the road starts towards -z) */
  sunDir: [number, number, number];
  /** light coming from the sky, and the colour the ground bounces back */
  ambient: number;
  ground: number;
  exposure: number;
  night: boolean;
}

export const PALETTES: Record<Palette["id"], Palette> = {
  morning: {
    id: "morning",
    label: "MANHÃ",
    icon: "🌄",
    sky: "morning",
    skyGain: 1.05,
    skyTint: 0xfff6ee,
    haze: 0xdfe3e2,
    hazeGain: 0.95,
    fogStart: 60,
    fogDepth: 1150,
    sun: 0xffd9a8,
    sunPower: 7.5,
    sunDir: [0.78, 0.36, 0.5],
    ambient: 1.05,
    ground: 0x6c6a5c,
    exposure: 0.86,
    night: false,
  },
  day: {
    id: "day",
    label: "DIA",
    icon: "☀️",
    sky: "day",
    skyGain: 1.15,
    skyTint: 0xffffff,
    haze: 0xc3d6ea,
    hazeGain: 1.05,
    fogStart: 90,
    fogDepth: 1700,
    sun: 0xfff1da,
    sunPower: 9.5,
    sunDir: [-0.5, 0.86, 0.5],
    ambient: 0.85,
    ground: 0x77746a,
    exposure: 0.78,
    night: false,
  },
  golden: {
    id: "golden",
    label: "TARDE",
    icon: "🌤️",
    sky: "golden",
    skyGain: 1.1,
    skyTint: 0xfff0da,
    haze: 0xecd6b4,
    hazeGain: 1.0,
    fogStart: 50,
    fogDepth: 1050,
    sun: 0xffb464,
    sunPower: 8.5,
    sunDir: [-0.9, 0.24, -0.36],
    ambient: 0.9,
    ground: 0x7a6248,
    exposure: 1.02,
    night: false,
  },
  sunset: {
    id: "sunset",
    label: "PÔR DO SOL",
    icon: "🌅",
    sky: "sunset",
    skyGain: 1.9,
    skyTint: 0xffeadd,
    haze: 0xdcaa94,
    hazeGain: 0.62,
    fogStart: 40,
    fogDepth: 1300,
    sun: 0xffa060,
    sunPower: 5.5,
    sunDir: [-0.42, 0.13, -1],
    ambient: 1.1,
    ground: 0x54504e,
    exposure: 1.1,
    night: false,
  },
  night: {
    id: "night",
    label: "NOITE",
    icon: "🌙",
    sky: "night",
    skyGain: 0.8,
    skyTint: 0xb4c8ff,
    haze: 0x2c3c5c,
    hazeGain: 0.9,
    fogStart: 30,
    fogDepth: 800,
    sun: 0x9fb6ff,
    sunPower: 1.5,
    sunDir: [0.5, 0.4, -0.85],
    ambient: 2.6,
    ground: 0x1c2028,
    exposure: 1.45,
    night: true,
  },
};

export interface Stage {
  /** kanji, name */
  from: [string, string];
  to: [string, string];
  title: string;
  cargo: string;
  /** distance shown to the player, km */
  km: number;
  /** length of the road in metres */
  length: number;
  seed: number;
  /** weights for the scenery zones */
  zones: Partial<Record<Zone, number>>;
  time: Palette["id"];
  /** cars on the road at the start and at the end of the stage */
  traffic: [number, number];
  /** freight paid for the delivery */
  pay: number;
  /** 1 = normal curves / hills */
  curvy: number;
  hills: number;
  season: "spring" | "summer" | "autumn";
  /** tea plantations instead of rice and vegetable fields */
  tea?: boolean;
  /** landscape at the departure depot (= where the previous stage arrived) and at the arrival */
  startZone?: Zone;
  endZone?: Zone;
  /** a free-mode drive (no freight, no route) */
  free?: boolean;
}

/** The Tōkaidō, Tokyo → Osaka, in six legs. */
export const STAGES: Stage[] = [
  {
    from: ["東京", "TÓQUIO"],
    to: ["小田原", "ODAWARA"],
    title: "Saída da capital",
    cargo: "Eletrônicos de Akihabara",
    km: 80,
    length: 5000,
    seed: 1998,
    startZone: "town",
    endZone: "coast",
    zones: { town: 4, fields: 2, forest: 1 },
    time: "morning",
    traffic: [14, 20],
    pay: 32000,
    curvy: 0.8,
    hills: 0.7,
    season: "spring",
  },
  {
    from: ["小田原", "ODAWARA"],
    to: ["静岡", "SHIZUOKA"],
    title: "Litoral de Suruga",
    cargo: "Peixe fresco de Numazu",
    km: 95,
    length: 6000,
    seed: 2101,
    startZone: "coast",
    endZone: "fields",
    zones: { coast: 4, mountain: 1, forest: 1, town: 1 },
    time: "day",
    traffic: [11, 15],
    pay: 40000,
    curvy: 1.1,
    hills: 1,
    season: "summer",
  },
  {
    from: ["静岡", "SHIZUOKA"],
    to: ["浜松", "HAMAMATSU"],
    title: "Campos de chá",
    cargo: "Chá verde de Makinohara",
    km: 75,
    length: 5500,
    seed: 3307,
    startZone: "fields",
    endZone: "coast",
    zones: { fields: 4, forest: 2, town: 1 },
    time: "golden",
    traffic: [10, 14],
    pay: 36000,
    curvy: 1,
    hills: 1.2,
    season: "summer",
    tea: true,
  },
  {
    from: ["浜松", "HAMAMATSU"],
    to: ["名古屋", "NAGOYA"],
    title: "Pôr do sol no lago Hamana",
    cargo: "Pianos de Hamamatsu",
    km: 95,
    length: 6000,
    seed: 4409,
    startZone: "coast",
    endZone: "town",
    zones: { coast: 2, fields: 2, town: 2 },
    time: "sunset",
    traffic: [12, 17],
    pay: 44000,
    curvy: 1,
    hills: 0.8,
    season: "summer",
  },
  {
    from: ["名古屋", "NAGOYA"],
    to: ["京都", "QUIOTO"],
    title: "Serra de Suzuka à noite",
    cargo: "Peças de carro de Toyota",
    km: 135,
    length: 6500,
    seed: 5521,
    startZone: "town",
    endZone: "town",
    zones: { mountain: 3, forest: 3, fields: 1 },
    time: "night",
    traffic: [8, 12],
    pay: 52000,
    curvy: 1.35,
    hills: 1.5,
    season: "autumn",
  },
  {
    from: ["京都", "QUIOTO"],
    to: ["大阪", "OSAKA"],
    title: "Luzes de Osaka",
    cargo: "Doces de Quioto para Dōtonbori",
    km: 45,
    length: 5000,
    seed: 6613,
    startZone: "town",
    endZone: "town",
    zones: { town: 5, fields: 1 },
    time: "night",
    traffic: [16, 22],
    pay: 40000,
    curvy: 0.9,
    hills: 0.6,
    season: "autumn",
  },
];

const UNLOCK_KEY = "dekotora-stages";
const BEST_KEY = "dekotora-best";

/** How many stages are open (at least the first one). */
export function loadUnlocked(): number {
  try {
    const v = Number(localStorage.getItem(UNLOCK_KEY));
    return Math.max(1, Math.min(STAGES.length, Number.isInteger(v) ? v : 1));
  } catch {
    return 1;
  }
}

export function saveUnlocked(n: number): void {
  try {
    localStorage.setItem(UNLOCK_KEY, String(n));
  } catch {
    /* storage unavailable */
  }
}

export function loadBest(): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(BEST_KEY) || "[]");
    return Array.isArray(v) ? v.map((x) => Number(x) || 0) : [];
  } catch {
    return [];
  }
}

export function saveBest(best: number[]): void {
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify(best));
  } catch {
    /* storage unavailable */
  }
}

/** Where each city sits on the HUD ribbon: evenly spaced, one leg per stage. */
export function routeStations(): [number, string, string][] {
  const out: [number, string, string][] = [[0, STAGES[0].from[0], STAGES[0].from[1]]];
  STAGES.forEach((s, i) => out.push([(i + 1) / STAGES.length, s.to[0], s.to[1]]));
  return out;
}

export function routeFraction(stage: number, t: number): number {
  return (stage + Math.min(1, Math.max(0, t))) / STAGES.length;
}

// --- free mode -----------------------------------------------------------------

export interface FreeLand {
  label: string;
  zones: Partial<Record<Zone, number>>;
  tea?: boolean;
  curvy: number;
  hills: number;
}

export const FREE_LANDS: FreeLand[] = [
  { label: "Mista", zones: { fields: 1, forest: 1, town: 1, coast: 1, mountain: 1 }, curvy: 1, hills: 1 },
  { label: "Cidade", zones: { town: 5, fields: 1 }, curvy: 0.85, hills: 0.6 },
  { label: "Litoral", zones: { coast: 4, forest: 1, town: 1 }, curvy: 1.1, hills: 1 },
  { label: "Campos", zones: { fields: 4, forest: 1, town: 1 }, curvy: 0.9, hills: 0.8 },
  { label: "Campos de chá", zones: { fields: 4, forest: 2, town: 1 }, tea: true, curvy: 1, hills: 1.2 },
  { label: "Serra", zones: { mountain: 3, forest: 3 }, curvy: 1.35, hills: 1.5 },
];
export const FREE_TIMES: Palette["id"][] = ["morning", "day", "golden", "sunset", "night"];
export const FREE_SEASONS: { label: string; id: Stage["season"] }[] = [
  { label: "Primavera", id: "spring" },
  { label: "Verão", id: "summer" },
  { label: "Outono", id: "autumn" },
];
export const FREE_TRAFFIC: { label: string; cars: [number, number] }[] = [
  { label: "Leve", cars: [7, 10] },
  { label: "Normal", cars: [12, 16] },
  { label: "Pesado", cars: [18, 24] },
];
export const FREE_LENGTHS = [4000, 6000, 9000];

export interface FreeSettings {
  land: number;
  time: number;
  season: number;
  traffic: number;
  length: number;
}

const FREE_KEY = "dekotora-free";

export function loadFree(): FreeSettings {
  const def: FreeSettings = { land: 0, time: 1, season: 0, traffic: 1, length: 1 };
  try {
    const v = JSON.parse(localStorage.getItem(FREE_KEY) || "{}");
    const lim = { land: FREE_LANDS.length, time: FREE_TIMES.length, season: FREE_SEASONS.length, traffic: FREE_TRAFFIC.length, length: FREE_LENGTHS.length };
    for (const k of Object.keys(lim) as (keyof FreeSettings)[]) {
      const n = Number(v[k]);
      if (Number.isInteger(n) && n >= 0 && n < lim[k]) def[k] = n;
    }
  } catch {
    /* defaults */
  }
  return def;
}

export function saveFree(f: FreeSettings): void {
  try {
    localStorage.setItem(FREE_KEY, JSON.stringify(f));
  } catch {
    /* storage unavailable */
  }
}

/** A one-off road built from the free-mode settings (a new layout every time). */
export function freeStage(f: FreeSettings): Stage {
  const land = FREE_LANDS[f.land];
  const length = FREE_LENGTHS[f.length];
  return {
    from: ["出発", "PARTIDA"],
    to: ["終点", "CHEGADA"],
    title: `Viagem livre · ${land.label}`,
    cargo: "",
    km: length / 1000,
    length,
    seed: 10000 + Math.floor(Math.random() * 90000),
    zones: land.zones,
    time: FREE_TIMES[f.time],
    traffic: FREE_TRAFFIC[f.traffic].cars,
    pay: 0,
    curvy: land.curvy,
    hills: land.hills,
    season: FREE_SEASONS[f.season].id,
    tea: land.tea,
    free: true,
    endZone: (Object.entries(land.zones) as [Zone, number][]).reduce((m, w) => (w[1] > m[1] ? w : m))[0],
  };
}
