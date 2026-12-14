/**
 * The workshop (oficina): parts for the dekotora, bought with the wallet.
 * Every slot has a free starting part; the others cost money and add
 * "estilo", a bonus on the freight of career deliveries (a flashier truck
 * gets the better-paying jobs).
 */

export type Slot = "paint" | "side" | "rear" | "lamps" | "andon" | "chrome";

export interface SlotInfo {
  id: Slot;
  label: string;
  jp: string;
}

export const SLOTS: SlotInfo[] = [
  { id: "paint", label: "Pintura", jp: "塗装" },
  { id: "side", label: "Mural lateral", jp: "側面" },
  { id: "rear", label: "Porta traseira", jp: "後扉" },
  { id: "lamps", label: "Luzes", jp: "電飾" },
  { id: "andon", label: "Placa (andon)", jp: "行灯" },
  { id: "chrome", label: "Cromados", jp: "鍍金" },
];

export interface Part {
  id: string;
  slot: Slot;
  name: string;
  desc: string;
  price: number;
  /** freight bonus, in percent, while equipped */
  style: number;
  /** colour swatch(es) for the card */
  swatch: string[];
}

export const PARTS: Part[] = [
  // cab paint
  { id: "paint-white", slot: "paint", name: "Branco pérola", desc: "Cabine branca com faixas azul e vermelha.", price: 0, style: 0, swatch: ["#f4f3ee", "#1f4fa8", "#c8282b"] },
  { id: "paint-red", slot: "paint", name: "Vermelho laca", desc: "Vermelho brilhante com faixas douradas.", price: 18000, style: 3, swatch: ["#c41e2a", "#f6cf48", "#1a1a1e"] },
  { id: "paint-jade", slot: "paint", name: "Verde jade", desc: "Verde profundo com faixas brancas e ouro.", price: 24000, style: 4, swatch: ["#1f7a5c", "#f4f3ee", "#f6cf48"] },
  { id: "paint-navy", slot: "paint", name: "Azul-marinho", desc: "Azul escuro com faixas brancas e vermelhas.", price: 24000, style: 4, swatch: ["#1d2f6b", "#f4f3ee", "#d5141e"] },
  { id: "paint-black", slot: "paint", name: "Preto e ouro", desc: "Preto profundo com filetes de ouro: o clássico dos chefões.", price: 34000, style: 5, swatch: ["#18181c", "#f6cf48", "#c8202a"] },
  // side murals
  { id: "side-fuji", slot: "side", name: "Fuji e grous", desc: "Monte Fuji ao amanhecer, sol nascente e grous.", price: 0, style: 0, swatch: ["#3d6fc0", "#f2a24a", "#d5141e"] },
  { id: "side-sun", slot: "side", name: "Sol nascente", desc: "Raios vermelhos e brancos de ponta a ponta.", price: 26000, style: 4, swatch: ["#c8202a", "#f6ead0", "#f6cf48"] },
  { id: "side-wave", slot: "side", name: "Grande onda", desc: "Ondas enormes com espuma, barcos e o Fuji ao fundo.", price: 38000, style: 5, swatch: ["#1b3f7a", "#f4f0e0", "#7fa6c9"] },
  { id: "side-koi", slot: "side", name: "Lago das carpas", desc: "Carpas coloridas nadando entre flores de lótus.", price: 34000, style: 5, swatch: ["#17605e", "#f07a1a", "#f4f3ee"] },
  { id: "side-moon", slot: "side", name: "Sakura ao luar", desc: "Noite azul, lua cheia e galhos de cerejeira.", price: 44000, style: 6, swatch: ["#151a45", "#f2e6b0", "#f2a0c0"] },
  // rear doors
  { id: "rear-koi", slot: "rear", name: "Carpa saltando", desc: "A carpa sobe a cachoeira: perseverança.", price: 0, style: 0, swatch: ["#c8202a", "#f6ead0", "#ffffff"] },
  { id: "rear-fuji", slot: "rear", name: "Fuji vermelho", desc: "O Fuji vermelho do fim de verão, com nuvens douradas.", price: 20000, style: 3, swatch: ["#b8321e", "#f2a24a", "#f6cf48"] },
  { id: "rear-tiger", slot: "rear", name: "Olhos do tigre", desc: "Listras de tigre e um olhar que assusta quem vem atrás.", price: 28000, style: 4, swatch: ["#f0a020", "#18181c", "#f4f3ee"] },
  // marker lamps
  { id: "lamps-rainbow", slot: "lamps", name: "Arco-íris", desc: "Luzes de todas as cores.", price: 0, style: 0, swatch: ["#ffb020", "#4fe36a", "#3aa0ff", "#ff6ad5"] },
  { id: "lamps-amber", slot: "lamps", name: "Âmbar clássico", desc: "Todas âmbar, como os dekotora dos anos 70.", price: 12000, style: 2, swatch: ["#ffb020", "#ffcf4a"] },
  { id: "lamps-ruby", slot: "lamps", name: "Rubi", desc: "Vermelho e laranja, quente na noite.", price: 14000, style: 2, swatch: ["#ff3b2e", "#ff7a2a"] },
  { id: "lamps-ice", slot: "lamps", name: "Azul-gelo", desc: "Azul e branco gelado.", price: 16000, style: 3, swatch: ["#3aa0ff", "#bfe6ff"] },
  // andon plate
  { id: "andon-tokaido", slot: "andon", name: "東海道 丸", desc: "Tōkaidō-maru: o nome de estrada do caminhão.", price: 0, style: 0, swatch: ["#d61f2a", "#fff1a8"] },
  { id: "andon-ichiban", slot: "andon", name: "一番星", desc: "Ichibanboshi: a primeira estrela da noite.", price: 10000, style: 2, swatch: ["#1d2f6b", "#fff1a8"] },
  { id: "andon-yume", slot: "andon", name: "夢街道", desc: "Yume Kaidō: a estrada dos sonhos.", price: 10000, style: 2, swatch: ["#6a1a8a", "#ffe0f0"] },
  { id: "andon-otoko", slot: "andon", name: "男一匹", desc: "Otoko ippiki: um homem sozinho na estrada.", price: 14000, style: 3, swatch: ["#18181c", "#f6cf48"] },
  // chrome extras
  { id: "chrome-std", slot: "chrome", name: "Padrão", desc: "Para-choques, viseira e coroas de fábrica.", price: 0, style: 0, swatch: ["#c9cfd6", "#f2f4f7"] },
  { id: "chrome-stacks", slot: "chrome", name: "Quatro escapamentos", desc: "Mais um par de chaminés com pontas douradas.", price: 30000, style: 4, swatch: ["#f2f4f7", "#f0c23a"] },
  { id: "chrome-crown", slot: "chrome", name: "Coroa alta", desc: "Coroa de cromo alta sobre a cabine, cheia de luzes.", price: 45000, style: 6, swatch: ["#c9cfd6", "#ffb020", "#ff3b2e"] },
  { id: "chrome-gold", slot: "chrome", name: "Tudo dourado", desc: "Todo o cromado banhado a ouro. Ostentação total.", price: 70000, style: 9, swatch: ["#f0c23a", "#ffe08a"] },
];

export type TruckLook = Record<Slot, string>;

export const DEFAULT_LOOK: TruckLook = {
  paint: "paint-white",
  side: "side-fuji",
  rear: "rear-koi",
  lamps: "lamps-rainbow",
  andon: "andon-tokaido",
  chrome: "chrome-std",
};

export function part(id: string): Part | undefined {
  return PARTS.find((p) => p.id === id);
}

export function slotParts(slot: Slot): Part[] {
  return PARTS.filter((p) => p.slot === slot);
}

export interface Garage {
  owned: string[];
  look: TruckLook;
}

const KEY = "dekotora-garage";

export function loadGarage(): Garage {
  const free = PARTS.filter((p) => p.price === 0).map((p) => p.id);
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null") as Partial<Garage> | null;
    const owned = new Set([...free, ...(Array.isArray(raw?.owned) ? raw!.owned.filter((id) => part(id)) : [])]);
    const look = { ...DEFAULT_LOOK };
    for (const s of SLOTS) {
      const id = raw?.look?.[s.id];
      if (id && owned.has(id) && part(id)?.slot === s.id) look[s.id] = id;
    }
    return { owned: [...owned], look };
  } catch {
    return { owned: free, look: { ...DEFAULT_LOOK } };
  }
}

export function saveGarage(g: Garage): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(g));
  } catch {
    /* storage unavailable */
  }
}

/** Freight bonus in percent for a look. */
export function styleOf(look: TruckLook): number {
  return SLOTS.reduce((sum, s) => sum + (part(look[s.id])?.style ?? 0), 0);
}

export const MAX_STYLE = SLOTS.reduce((sum, s) => sum + Math.max(...slotParts(s.id).map((p) => p.style)), 0);
