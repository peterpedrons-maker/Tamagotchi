import type { Zone } from "./track";

/** Light, sky and haze of one time of day. */
export interface Palette {
  id: "morning" | "day" | "golden" | "sunset" | "night";
  label: string;
  icon: string;
  /** sky dome: top, middle, horizon (the horizon is also the fog colour) */
  skyTop: number;
  skyMid: number;
  haze: number;
  fogNear: number;
  fogFar: number;
  hemiSky: number;
  hemiGround: number;
  hemi: number;
  sun: number;
  sunPower: number;
  /** direction towards the sun / moon (world space) */
  sunDir: [number, number, number];
  sunSprite: number;
  sunSize: number;
  /** tint multiplied into the photo backdrops, Mt. Fuji and the clouds */
  farTint: number;
  cloudTint: number;
  /** chrome reflections: sky, horizon, ground */
  env: [number, number, number];
  night: boolean;
}

export const PALETTES: Record<Palette["id"], Palette> = {
  morning: {
    id: "morning",
    label: "MANHÃ",
    icon: "🌄",
    skyTop: 0x5f97d6,
    skyMid: 0xa9cbe8,
    haze: 0xe4e3e0,
    fogNear: 80,
    fogFar: 430,
    hemiSky: 0xdfe8f6,
    hemiGround: 0x6d7a54,
    hemi: 1.5,
    sun: 0xffe6c4,
    sunPower: 2.5,
    sunDir: [0.55, 0.42, -0.72],
    sunSprite: 0xfff1d8,
    sunSize: 250,
    farTint: 0xf2eee8,
    cloudTint: 0xfff4ec,
    env: [0x93b6dc, 0xe6e2dc, 0x6f7466],
    night: false,
  },
  day: {
    id: "day",
    label: "DIA",
    icon: "☀️",
    skyTop: 0x3a7fd8,
    skyMid: 0x8cc0ee,
    haze: 0xcfe0ea,
    fogNear: 90,
    fogFar: 480,
    hemiSky: 0xd6e8ff,
    hemiGround: 0x6a7a4c,
    hemi: 1.55,
    sun: 0xfff0d2,
    sunPower: 2.9,
    sunDir: [-0.42, 0.36, -1],
    sunSprite: 0xffffff,
    sunSize: 260,
    farTint: 0xffffff,
    cloudTint: 0xffffff,
    env: [0x86acd8, 0xd2dade, 0x6f7466],
    night: false,
  },
  golden: {
    id: "golden",
    label: "TARDE",
    icon: "🌤️",
    skyTop: 0x4876b8,
    skyMid: 0xd8c4a0,
    haze: 0xf4cf96,
    fogNear: 80,
    fogFar: 450,
    hemiSky: 0xffd9a8,
    hemiGround: 0x6e5c3a,
    hemi: 1.3,
    sun: 0xffb866,
    sunPower: 2.9,
    sunDir: [-0.75, 0.22, -0.6],
    sunSprite: 0xffe2a0,
    sunSize: 300,
    farTint: 0xffd8a8,
    cloudTint: 0xffdca8,
    env: [0x9aa8bc, 0xf4cc90, 0x6e5c40],
    night: false,
  },
  sunset: {
    id: "sunset",
    label: "PÔR DO SOL",
    icon: "🌅",
    skyTop: 0x34407e,
    skyMid: 0xc8708a,
    haze: 0xf29a62,
    fogNear: 70,
    fogFar: 420,
    hemiSky: 0xffb08a,
    hemiGround: 0x4c3c3c,
    hemi: 1.05,
    sun: 0xff9a5a,
    sunPower: 2.2,
    sunDir: [-0.2, 0.1, -1],
    sunSprite: 0xffc070,
    sunSize: 360,
    farTint: 0xe0907a,
    cloudTint: 0xffa888,
    env: [0x6a5a9a, 0xf2a070, 0x4a3c3c],
    night: false,
  },
  night: {
    id: "night",
    label: "NOITE",
    icon: "🌙",
    skyTop: 0x03050f,
    skyMid: 0x0c1430,
    haze: 0x1a2546,
    fogNear: 50,
    fogFar: 380,
    hemiSky: 0x6a80c0,
    hemiGround: 0x22222e,
    hemi: 0.8,
    sun: 0xa8bcff,
    sunPower: 0.7,
    sunDir: [0.5, 0.55, -0.8],
    sunSprite: 0xf4f0dc,
    sunSize: 90,
    farTint: 0x2c3658,
    cloudTint: 0x39436a,
    env: [0x16203c, 0x2a3458, 0x0c0e14],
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
