/**
 * The workshop (oficina): the dekotora is split into real truck parts, grouped
 * by area (front, side, rear, lights). Every part has several shapes (bought
 * with the wallet) and, once a shape is chosen, a colour (free). Shapes add
 * "estilo", a bonus on the freight of career deliveries. Bought shapes fit
 * every truck; each truck remembers its own look.
 */

import { TRUCK, type TruckId, TRUCKS } from "./trucks";

export type Area = "front" | "side" | "rear" | "lights";

export const AREAS: { id: Area; label: string; jp: string }[] = [
  { id: "front", label: "Frente", jp: "前" },
  { id: "side", label: "Lateral", jp: "横" },
  { id: "rear", label: "Traseira", jp: "後" },
  { id: "lights", label: "Luzes", jp: "電飾" },
];

export type Slot =
  | "cab"
  | "grille"
  | "headlights"
  | "fbumper"
  | "visor"
  | "roof"
  | "mirrors"
  | "andon"
  | "side"
  | "guard"
  | "stacks"
  | "wheels"
  | "flaps"
  | "rear"
  | "rbumper"
  | "tail"
  | "lamps"
  | "effect"
  | "neon"
  | "crest"
  | "fog"
  | "poles"
  | "interior"
  | "skin"
  | "headboard"
  | "rail"
  | "tank"
  | "fender"
  | "hubs"
  | "rearcrown"
  | "ladder"
  | "rearsign"
  | "murallight"
  | "marker"
  | "cabinlight";

/** A colour choice. `hex` is the main colour; some palettes carry extras. */
export interface Colour {
  id: string;
  name: string;
  hex: string;
  /** stripe colours and shut-line colour (cab paint) */
  s1?: string;
  s2?: string;
  line?: string;
  /** ink colour (andon text) */
  ink?: string;
  /** several hues (marker lamps, rainbow neon) */
  hues?: string[];
}

export type Palette = "paint" | "skin" | "cloth" | "glow" | "metal" | "lens" | "tail" | "frame" | "andon" | "flap" | "lamp" | "neon" | "none";

export const PALETTES: Record<Palette, Colour[]> = {
  paint: [
    { id: "white", name: "Branco pérola", hex: "#f4f3ee", s1: "#1f4fa8", s2: "#c8282b", line: "#8e8f8c" },
    { id: "red", name: "Vermelho laca", hex: "#c41e2a", s1: "#f6cf48", s2: "#1a1a1e", line: "#7a1018" },
    { id: "jade", name: "Verde jade", hex: "#1f7a5c", s1: "#f4f3ee", s2: "#f6cf48", line: "#0f4a38" },
    { id: "navy", name: "Azul-marinho", hex: "#1d2f6b", s1: "#f4f3ee", s2: "#d5141e", line: "#0e1a40" },
    { id: "black", name: "Preto e ouro", hex: "#18181c", s1: "#f6cf48", s2: "#c8202a", line: "#3a3a40" },
    { id: "purple", name: "Roxo imperial", hex: "#5a1f7a", s1: "#f6cf48", s2: "#f4f3ee", line: "#320f45" },
    { id: "gold", name: "Amarelo-ouro", hex: "#f2b51c", s1: "#18181c", s2: "#c8202a", line: "#9a6a08" },
    { id: "pink", name: "Rosa sakura", hex: "#f08cb0", s1: "#f4f3ee", s2: "#8a1f4a", line: "#a8506e" },
    { id: "orange", name: "Laranja", hex: "#e8641c", s1: "#f4f3ee", s2: "#18181c", line: "#9a3a0a" },
    { id: "silver", name: "Prata", hex: "#b9c0c8", s1: "#1d2f6b", s2: "#c8202a", line: "#6e767e" },
    { id: "sky", name: "Azul-céu", hex: "#4a9ad8", s1: "#f4f3ee", s2: "#1d2f6b", line: "#2a5f8e" },
    { id: "wine", name: "Vinho", hex: "#6a1024", s1: "#e8c98a", s2: "#f4f3ee", line: "#3a0812" },
    { id: "teal", name: "Turquesa", hex: "#138a94", s1: "#f4f3ee", s2: "#f08a24", line: "#0a5058" },
    { id: "graphite", name: "Grafite", hex: "#4a4e55", s1: "#e8641c", s2: "#f4f3ee", line: "#24272b" },
  ],
  skin: [
    { id: "alu", name: "Alumínio", hex: "#cfd4d9" },
    { id: "chrome", name: "Espelhado", hex: "#f2f4f7" },
    { id: "gold", name: "Dourado", hex: "#e8b838" },
    { id: "white", name: "Branco", hex: "#f2f1ec" },
    { id: "red", name: "Vermelho", hex: "#a81822" },
    { id: "navy", name: "Azul-marinho", hex: "#1a2a62" },
    { id: "black", name: "Preto", hex: "#1a1a1e" },
    { id: "jade", name: "Verde jade", hex: "#1a6a50" },
  ],
  cloth: [
    { id: "red", name: "Vermelho e ouro", hex: "#a8141e", s1: "#e8b838" },
    { id: "purple", name: "Roxo e ouro", hex: "#58207a", s1: "#e8b838" },
    { id: "navy", name: "Azul e prata", hex: "#1c2f7a", s1: "#cfd6de" },
    { id: "green", name: "Verde e ouro", hex: "#14604a", s1: "#e8b838" },
    { id: "gold", name: "Dourado", hex: "#c89a2c", s1: "#fff0b8" },
    { id: "black", name: "Preto e prata", hex: "#1c1c20", s1: "#cfd6de" },
  ],
  glow: [
    { id: "white", name: "Branca", hex: "#f2f6ff" },
    { id: "warm", name: "Amarela", hex: "#ffcf80" },
    { id: "blue", name: "Azul", hex: "#4aa0ff" },
    { id: "green", name: "Verde", hex: "#4aff90" },
    { id: "pink", name: "Rosa", hex: "#ff6ac0" },
    { id: "red", name: "Vermelha", hex: "#ff3a30" },
    { id: "purple", name: "Roxa", hex: "#a860ff" },
  ],
  metal: [
    { id: "chrome", name: "Cromado", hex: "#eef1f5" },
    { id: "gold", name: "Dourado", hex: "#f0c23a" },
    { id: "black", name: "Cromo negro", hex: "#3a3c42" },
    { id: "red", name: "Vermelho", hex: "#d03440" },
    { id: "blue", name: "Azul", hex: "#3a6ad0" },
    { id: "white", name: "Branco", hex: "#fbfbf6" },
    { id: "rose", name: "Ouro rosé", hex: "#e8a890" },
    { id: "purple", name: "Roxo", hex: "#8a4ad0" },
    { id: "green", name: "Verde", hex: "#2aa860" },
  ],
  lens: [
    { id: "white", name: "Branca", hex: "#fffbe6" },
    { id: "yellow", name: "Amarela", hex: "#ffd84a" },
    { id: "xenon", name: "Xenon azul", hex: "#bfe0ff" },
  ],
  tail: [
    { id: "red", name: "Vermelha", hex: "#ff2a1a" },
    { id: "amber", name: "Vermelha e âmbar", hex: "#ff2a1a", hues: ["#ff2a1a", "#ffa020"] },
    { id: "smoke", name: "Fumê", hex: "#8a1a16" },
  ],
  frame: [
    { id: "gold", name: "Moldura dourada", hex: "#f6cf48" },
    { id: "silver", name: "Moldura prata", hex: "#dfe4ea" },
    { id: "red", name: "Moldura vermelha", hex: "#d61f2a" },
    { id: "black", name: "Moldura preta", hex: "#202024" },
    { id: "blue", name: "Moldura azul", hex: "#2f5fc0" },
  ],
  andon: [
    { id: "red", name: "Vermelho", hex: "#d61f2a", s1: "#8d0f17", ink: "#fff1a8" },
    { id: "blue", name: "Azul", hex: "#2a4aa0", s1: "#121f55", ink: "#fff1a8" },
    { id: "purple", name: "Roxo", hex: "#8a2ab0", s1: "#3f0d5a", ink: "#ffe0f0" },
    { id: "black", name: "Preto", hex: "#2a2a30", s1: "#0c0c0e", ink: "#f6cf48" },
    { id: "green", name: "Verde", hex: "#1f8a4a", s1: "#0c3f20", ink: "#f4f3ee" },
    { id: "gold", name: "Dourado", hex: "#f6cf48", s1: "#b8860b", ink: "#2a1a08" },
  ],
  flap: [
    { id: "red", name: "Vermelho", hex: "#c8202a", ink: "#ffffff" },
    { id: "black", name: "Preto", hex: "#18181c", ink: "#f6cf48" },
    { id: "blue", name: "Azul", hex: "#1d3f9a", ink: "#ffffff" },
    { id: "white", name: "Branco", hex: "#f4f3ee", ink: "#c8202a" },
    { id: "green", name: "Verde", hex: "#1f7a4a", ink: "#ffffff" },
    { id: "gold", name: "Dourado", hex: "#f0c23a", ink: "#18181c" },
  ],
  lamp: [
    { id: "rainbow", name: "Arco-íris", hex: "#ffb020", hues: ["#ffb020", "#ff3b2e", "#4fe36a", "#3aa0ff", "#ffe14a", "#ff6ad5"] },
    { id: "amber", name: "Âmbar", hex: "#ffb020", hues: ["#ffb020", "#ffc640", "#ff9a10"] },
    { id: "ruby", name: "Rubi", hex: "#ff3b2e", hues: ["#ff3b2e", "#ff6a2a", "#ff2050"] },
    { id: "ice", name: "Azul-gelo", hex: "#3aa0ff", hues: ["#3aa0ff", "#bfe6ff", "#6ac8ff"] },
    { id: "emerald", name: "Esmeralda", hex: "#3ad86a", hues: ["#3ad86a", "#8af0a0", "#20b858"] },
    { id: "sakura", name: "Sakura", hex: "#ff7ac8", hues: ["#ff7ac8", "#ffc0e0", "#ff4aa8"] },
    { id: "white", name: "Branco", hex: "#f4f6ff", hues: ["#f4f6ff", "#fff4d8"] },
    { id: "violet", name: "Violeta", hex: "#a05aff", hues: ["#a05aff", "#d0a0ff", "#7a3aff"] },
  ],
  neon: [
    { id: "pink", name: "Rosa", hex: "#ff3aa8" },
    { id: "blue", name: "Azul", hex: "#2e9bff" },
    { id: "green", name: "Verde", hex: "#3aff7a" },
    { id: "purple", name: "Roxo", hex: "#a04aff" },
    { id: "red", name: "Vermelho", hex: "#ff2a2a" },
    { id: "white", name: "Branco", hex: "#eaf2ff" },
    { id: "rainbow", name: "Arco-íris", hex: "#ff3aa8", hues: ["#ff3aa8", "#ffb020", "#3aff7a", "#2e9bff", "#a04aff"] },
  ],
  none: [{ id: "-", name: "", hex: "#ffffff" }],
};

export interface Shape {
  /** unique id: `${slot}.${key}` */
  id: string;
  key: string;
  name: string;
  desc: string;
  price: number;
  /** freight bonus, in percent, while fitted */
  style: number;
}

export interface SlotDef {
  id: Slot;
  area: Area;
  label: string;
  jp: string;
  palette: Palette;
  /** default colour id */
  colour: string;
  shapes: Shape[];
}

type ShapeRow = [key: string, name: string, desc: string, price: number, style: number];

function slot(id: Slot, area: Area, label: string, jp: string, palette: Palette, colour: string, rows: ShapeRow[]): SlotDef {
  return { id, area, label, jp, palette, colour, shapes: rows.map(([key, name, desc, price, style]) => ({ id: `${id}.${key}`, key, name, desc, price, style })) };
}

export const SLOTS: SlotDef[] = [
  // --- front -------------------------------------------------------------------
  slot("cab", "front", "Pintura da cabine", "キャブ塗装", "paint", "white", [
    ["classic", "Faixas clássicas", "Faixa larga com filete embaixo, como os caminhões dos anos 70.", 0, 0],
    ["double", "Faixa dupla", "Duas faixas paralelas de ponta a ponta.", 12000, 2],
    ["wide", "Faixa larga", "Uma faixa grossa com filete no meio.", 14000, 2],
    ["wave", "Faixa de ondas", "Faixa ondulada, como as ondas de Hokusai.", 18000, 3],
    ["flames", "Chamas", "Labaredas subindo da base da cabine.", 26000, 4],
    ["plain", "Lisa", "Só a cor, com um filete fino.", 6000, 1],
    ["sakura", "Faixa de sakura", "Faixa com flores de cerejeira.", 16000, 3],
    ["seigaiha", "Seigaiha", "Faixa com o padrão de escamas de onda (青海波).", 18000, 3],
    ["rays", "Raios do sol", "Raios saindo dos cantos de baixo da cabine.", 22000, 4],
    ["checker", "Ichimatsu", "Faixa xadrez tradicional (市松).", 14000, 2],
    ["tiger", "Listras de tigre", "Listras pontudas subindo pela cabine.", 24000, 4],
    ["kumadori", "Kumadori", "Traços curvos como a maquiagem do kabuki (隈取).", 26000, 4],
    ["twotone", "Dois tons", "Metade de baixo na segunda cor.", 12000, 2],
    ["arrow", "Flecha", "Uma seta larga que nasce no emblema.", 16000, 3],
    ["wings", "Asas", "Asas pintadas saindo da grade.", 26000, 4],
    ["ukigumo", "Nuvens", "Nuvens de gravura em volta da cabine (雲).", 22000, 4],
    ["splash", "Respingo", "Pinceladas de tinta (墨).", 18000, 3],
  ]),
  slot("grille", "front", "Grade frontal", "グリル", "metal", "chrome", [
    ["slats", "Lâminas horizontais", "A grade de fábrica, com o emblema no meio.", 0, 0],
    ["honeycomb", "Colmeia", "Malha de favos de mel.", 14000, 2],
    ["vertical", "Barras verticais", "Barras grossas em pé, estilo americano.", 16000, 2],
    ["mesh", "Malha diagonal", "Malha cruzada em diagonal.", 15000, 2],
    ["emblem", "Emblema grande", "Grade larga com um sol dourado enorme.", 24000, 3],
    ["lamps", "Grade de luzes", "Lâminas com uma fileira de lâmpadas.", 30000, 4],
    ["twin", "Dois andares", "Duas fileiras de lâminas com uma barra no meio.", 16000, 2],
    ["kanji", "Kanji 一番", "Grade com o kanji 一番 em dourado.", 22000, 3],
    ["dots", "Perfurada", "Chapa cheia de furos redondos.", 14000, 2],
    ["bars3", "Três barras", "Três barras largas de aço polido.", 12000, 2],
    ["chrys", "Crisântemo", "Um crisântemo de pétalas cromadas (菊).", 26000, 4],
    ["tusk", "Presas", "Barras que descem em ponta, como presas.", 20000, 3],
  ]),
  slot("headlights", "front", "Faróis", "ヘッドライト", "lens", "white", [
    ["square", "Quadrados duplos", "Dois faróis quadrados de cada lado.", 0, 0],
    ["round4", "Redondos quádruplos", "Quatro faróis redondos, estilo clássico.", 12000, 2],
    ["rect", "Retangular único", "Um farol largo de cada lado.", 10000, 1],
    ["tiger", "Olho de tigre", "Faróis inclinados de olhar bravo.", 18000, 3],
    ["biground", "Redondo grande", "Um farolzão redondo com aro cromado.", 16000, 2],
    ["six", "Seis redondos", "Três faróis pequenos em cima de três.", 16000, 3],
    ["oval", "Olho de gato", "Faróis ovais deitados.", 12000, 2],
    ["guard", "Com grade protetora", "Quadrados duplos atrás de barras cromadas.", 14000, 2],
    ["led", "LED em linha", "Lentes de LED com filete de luz embaixo.", 24000, 4],
    ["quadled", "Quatro LEDs", "Quatro projetores com aro aceso.", 26000, 4],
    ["stack", "Empilhados", "Dois faróis redondos, um sobre o outro.", 12000, 2],
  ]),
  slot("fbumper", "front", "Para-choque dianteiro", "フロントバンパー", "metal", "chrome", [
    ["std", "Padrão", "Para-choque de fábrica com lâmpadas.", 0, 0],
    ["funadeco", "Funadeco", "O para-choque fundo em forma de barco (舟デコ).", 34000, 5],
    ["sandan", "Três níveis", "Três degraus de cromo, um sobre o outro (三段).", 30000, 4],
    ["kaku", "Quadrado com luzes", "Bloco reto com duas fileiras de lâmpadas (角).", 26000, 4],
    ["spoiler", "Spoiler baixo", "Baixo, com lábio rente ao chão.", 18000, 2],
    ["wings", "Com asas", "Pontas viradas para cima com lâmpadas.", 28000, 4],
    ["duckbill", "Bico de pato", "O centro avança como um bico (アヒル口).", 26000, 4],
    ["bullbar", "Quebra-mato", "Para-choque com grade de tubos na frente.", 22000, 3],
    ["tall", "Chapa alta", "Uma chapa alta de inox escovado até a grade.", 24000, 3],
    ["mikado", "Asa de gaivota", "Lâmina larga que sobe nas pontas, com luzes embaixo.", 36000, 5],
    ["stepped", "Escadinha", "Cinco degraus finos com filetes de luz.", 38000, 6],
    ["aero", "Aero", "Peça lisa e curva, na cor escolhida.", 16000, 2],
  ]),
  slot("visor", "front", "Viseira", "サンバイザー", "metal", "chrome", [
    ["std", "Padrão", "Viseira cromada sobre o para-brisa, com lâmpadas.", 0, 0],
    ["long", "Longa", "Comprida, avançando bem sobre o para-brisa.", 12000, 2],
    ["double", "Dupla", "Duas viseiras empilhadas (二段).", 18000, 3],
    ["lamps", "Com duas fileiras", "Duas fileiras de lâmpadas na borda.", 16000, 3],
    ["wing", "Asa larga", "Mais larga que a cabine, com aletas.", 22000, 3],
    ["none", "Sem viseira", "Para-brisa limpo.", 2000, 0],
    ["fringe", "Com franja", "Viseira com lâminas penduradas na borda.", 18000, 3],
    ["hood", "Capuz curvo", "Viseira arredondada que envolve o topo da cabine.", 20000, 3],
    ["comb", "Pente", "Lâminas verticais ao longo de toda a borda.", 20000, 3],
    ["lantern", "Com lanterninhas", "Uma fileira de lanternas vermelhas de festival.", 22000, 4],
    ["aero", "Aero escura", "Viseira lisa e curva, sem lâmpadas.", 10000, 1],
  ]),
  slot("roof", "front", "Teto da cabine", "キャブ屋根", "metal", "chrome", [
    ["std", "Coroa baixa", "A coroa de fábrica com o letreiro.", 0, 0],
    ["crown", "Coroa alta", "Coroa alta com aletas e duas fileiras de luzes.", 40000, 6],
    ["horns", "Buzinas yankee", "Três cornetas cromadas sobre o teto (ヤンキーホーン).", 26000, 4],
    ["double", "Letreiro duplo", "Dois letreiros empilhados.", 24000, 3],
    ["lightbar", "Barra de faróis", "Barra com faróis redondos grandes.", 22000, 3],
    ["star", "Estrela", "Uma estrela cromada enorme sobre o teto (一番星).", 30000, 5],
    ["deflector", "Defletor", "Defletor de ar alto com lâmpadas na borda.", 18000, 3],
    ["triple", "Coroa tripla", "Três coroas em escada, cada uma com luzes.", 46000, 6],
    ["shachi", "Shachihoko", "O par de peixes-tigre dourados dos castelos (鯱).", 60000, 8],
    ["wingcrown", "Coroa de asas", "Asas abertas saindo do letreiro.", 52000, 7],
    ["beacons", "Giroflex", "Dois giroflex âmbar sobre a coroa.", 16000, 2],
    ["fan", "Leque", "Um leque cromado aberto, com luzes nas pontas (扇).", 48000, 7],
  ]),
  slot("mirrors", "front", "Retrovisores", "ミラー", "metal", "chrome", [
    ["std", "Haste longa", "Retrovisores de para-lama em hastes finas.", 0, 0],
    ["double", "Haste dupla", "Duas hastes e espelho maior.", 8000, 1],
    ["bus", "Estilo ônibus", "Braço curvo para a frente e espelho redondo.", 14000, 2],
    ["lamps", "Com luzes", "Hastes cheias de lâmpadas.", 16000, 3],
    ["big", "Espelhos grandes", "Espelhos altos com moldura grossa.", 10000, 1],
    ["crown", "Com coroinha", "Cada espelho com uma coroinha de luzes.", 18000, 3],
    ["round", "Redondos", "Espelhos redondos cromados em haste curta.", 9000, 1],
    ["modern", "Aerodinâmicos", "Carcaça lisa na cor do metal, com pisca.", 12000, 2],
  ]),
  slot("crest", "front", "Emblema", "エンブレム", "metal", "gold", [
    ["none", "Sem emblema", "Grade limpa.", 0, 0],
    ["sun", "Sol", "Um sol com raios.", 8000, 1],
    ["sakura", "Sakura", "A flor de cinco pétalas.", 10000, 2],
    ["kiku", "Crisântemo", "Dezesseis pétalas (菊).", 14000, 2],
    ["oni", "Oni", "A cara do demônio com chifres.", 18000, 3],
    ["tomoe", "Mitsudomoe", "As três vírgulas do tambor do trovão (三つ巴).", 14000, 2],
    ["fuji", "Monte Fuji", "A montanha dentro de um anel.", 12000, 2],
    ["tsuru", "Grou", "O grou dentro do círculo (鶴丸).", 16000, 3],
    ["star", "Estrela", "Estrela de cinco pontas.", 8000, 1],
  ]),
  slot("fog", "front", "Faróis auxiliares", "フォグランプ", "lens", "yellow", [
    ["none", "Sem auxiliares", "Só os faróis principais.", 0, 0],
    ["pair", "Par redondo", "Dois faróis de neblina no para-choque.", 8000, 1],
    ["four", "Quatro redondos", "Quatro faróis em linha.", 14000, 2],
    ["square", "Par quadrado", "Dois faróis retangulares.", 8000, 1],
    ["six", "Seis redondos", "Uma fileira completa de seis.", 22000, 3],
    ["bar", "Barra de LED", "Barra fina de LED entre os faróis.", 20000, 3],
    ["marchal", "Com capa", "Dois faróis grandes com grade em X.", 16000, 3],
  ]),
  slot("poles", "front", "Hastes de canto", "コーナーポール", "metal", "chrome", [
    ["none", "Sem hastes", "Nada nos cantos.", 0, 0],
    ["corner", "Haste com luz", "Uma haste com luz verde no canto esquerdo.", 5000, 1],
    ["pair", "Par de hastes", "Uma de cada lado, com luz na ponta.", 9000, 1],
    ["flags", "Bandeirinhas", "Hastes com bandeiras de festival.", 12000, 2],
    ["antenna", "Antenas CB", "Duas antenas compridas no teto.", 10000, 2],
    ["feather", "Penacho", "Hastes com franja dourada (馬簾).", 18000, 3],
  ]),
  slot("interior", "front", "Interior da cabine", "内装", "cloth", "red", [
    ["none", "De fábrica", "Interior preto simples.", 0, 0],
    ["curtain", "Cortinas", "Cortina com franja em volta do para-brisa.", 12000, 2],
    ["kinkazan", "Kinkazan", "Forro de veludo bordado no painel e nas portas (金華山).", 22000, 3],
    ["chandelier", "Lustre", "Forro completo e um lustre de cristal.", 36000, 5],
    ["lantern", "Lanternas", "Cortina e três lanternas de papel.", 24000, 4],
    ["omamori", "Amuletos", "Amuletos e pompons no para-brisa (お守り).", 10000, 2],
  ]),
  slot("andon", "front", "Letreiro (andon)", "行灯", "andon", "red", [
    ["tokaido", "東海道 丸", "Tōkaidō-maru: o nome de estrada do caminhão.", 0, 0],
    ["ichiban", "一番星", "Ichibanboshi: a primeira estrela da noite.", 8000, 1],
    ["yume", "夢街道", "Yume Kaidō: a estrada dos sonhos.", 8000, 1],
    ["otoko", "男一匹", "Otoko ippiki: um homem sozinho na estrada.", 10000, 2],
    ["hokuto", "北斗星", "Hokutosei: a Ursa Maior que guia à noite.", 10000, 2],
    ["bakuso", "爆走一番", "Bakusō ichiban: o mais veloz da estrada.", 12000, 2],
    ["aishu", "哀愁", "Aishū: a melancolia do estradeiro.", 10000, 2],
    ["tenka", "天下御免", "Tenka gomen: com licença do mundo inteiro.", 14000, 3],
    ["ippiki", "一匹狼", "Ippiki ōkami: o lobo solitário.", 12000, 2],
    ["naniwa", "浪花丸", "Naniwa-maru: o barco de Osaka.", 10000, 2],
    ["inazuma", "稲妻", "Inazuma: o relâmpago.", 10000, 2],
    ["ryuko", "竜虎", "Ryūko: o dragão e o tigre.", 14000, 3],
    ["yozakura", "夜桜", "Yozakura: cerejeiras à noite.", 12000, 2],
    ["fujin", "風神", "Fūjin: o deus do vento.", 12000, 2],
    ["ryujin", "龍神", "Ryūjin: o deus dragão do mar.", 14000, 3],
    ["hanabi", "花火師", "Hanabishi: o mestre dos fogos.", 12000, 2],
    ["tabibito", "旅人", "Tabibito: o viajante.", 10000, 2],
    ["umi", "海峡", "Kaikyō: o estreito, como nas canções enka.", 10000, 2],
    ["setsugekka", "雪月花", "Setsugekka: neve, lua e flores.", 16000, 3],
    ["kaido", "街道一", "Kaidō ichi: o melhor da estrada.", 12000, 2],
  ]),
  // --- side --------------------------------------------------------------------
  slot("side", "side", "Painel lateral (mural)", "サイドパネル", "frame", "gold", [
    ["fuji", "Fuji e grous", "Monte Fuji ao amanhecer, sol nascente e grous.", 0, 0],
    ["sun", "Sol nascente", "Raios vermelhos e brancos de ponta a ponta.", 22000, 3],
    ["wave", "Grande onda", "Ondas enormes com espuma, barcos e o Fuji ao fundo.", 34000, 5],
    ["koi", "Lago das carpas", "Carpas coloridas entre flores de lótus.", 30000, 4],
    ["moon", "Sakura ao luar", "Noite azul, lua cheia e galhos de cerejeira.", 38000, 5],
    ["fans", "Leques dourados", "Leques abertos sobre um fundo vermelho.", 30000, 4],
    ["thunder", "Raijin", "Raios e nuvens de tempestade do deus do trovão.", 36000, 5],
    ["dragon", "Dragão e pérola", "Um dragão serpenteando atrás da pérola em chamas.", 44000, 6],
    ["tiger", "Tigre no bambu", "O tigre espreitando no bambuzal.", 40000, 5],
    ["castle", "Castelo e sakura", "Castelo japonês entre cerejeiras ao entardecer.", 36000, 5],
    ["hanabi", "Fogos de verão", "Fogos de artifício sobre o rio (花火).", 32000, 4],
    ["galaxy", "Via Láctea", "A estrada das estrelas (銀河).", 34000, 5],
    ["torii", "Torii no mar", "O portal vermelho na maré ao pôr do sol.", 34000, 5],
    ["fujin", "Fūjin e Raijin", "O vento e o trovão, um de cada lado, em fundo dourado.", 48000, 7],
    ["crane", "Mil grous", "Um bando de grous sobre nuvens douradas.", 38000, 5],
    ["peony", "Leão e peônias", "Peônias enormes em fundo preto (牡丹).", 40000, 6],
    ["hokusai", "Mar de Hokusai", "Fileiras de ondas e o Fuji pequeno ao longe.", 42000, 6],
    ["maple", "Rio de outono", "Folhas de bordo num rio azul (紅葉).", 34000, 5],
    ["plain", "Lisa", "Sem mural: só o acabamento do baú.", 0, 0],
    ["name", "Nome gigante", "O nome do caminhão em letras enormes.", 20000, 3],
    ["night", "Bairro de néon", "Letreiros de uma rua à noite (歌舞伎町).", 36000, 5],
  ]),
  slot("guard", "side", "Saia lateral", "サイドバンパー", "metal", "chrome", [
    ["std", "Padrão", "Saia cromada entre as rodas com filete dourado.", 0, 0],
    ["funadeco", "Funadeco", "Saia funda e curva em forma de barco.", 26000, 4],
    ["bars", "Grade de barras", "Trilhos com barras verticais.", 18000, 3],
    ["double", "Trilho duplo", "Dois trilhos cromados.", 14000, 2],
    ["plain", "Painel liso", "Painel baixo e liso.", 8000, 1],
    ["fins", "Aletas", "Aletas inclinadas entre dois trilhos.", 20000, 3],
    ["lamps", "Trilho de luzes", "Dois trilhos, cada um com lâmpadas.", 24000, 4],
    ["mirror", "Espelho", "Chapa espelhada alta, de roda a roda.", 24000, 4],
    ["wave", "Ondas", "Recorte em ondas com filete dourado.", 28000, 4],
    ["led", "Friso de LED", "Chapa lisa com uma linha de luz contínua.", 30000, 5],
    ["aero", "Aero", "Saia fechada até embaixo, na cor escolhida.", 18000, 2],
  ]),
  slot("skin", "side", "Acabamento do baú", "箱", "skin", "alu", [
    ["panel", "Painéis lisos", "Chapas de alumínio com frisos.", 0, 0],
    ["uroko", "Uroko", "Inox em escamas, que brilha a cada curva (ウロコ).", 40000, 6],
    ["ribbed", "Corrugado", "Chapa com nervuras verticais.", 14000, 2],
    ["mirror", "Espelhado", "Chapa polida como espelho.", 32000, 5],
    ["wood", "Madeira", "Laterais de ripas, como os antigos.", 18000, 3],
    ["rivet", "Rebites", "Painéis com fileiras de rebites.", 16000, 2],
  ]),
  slot("headboard", "side", "Coroa do baú", "箱前デコ", "metal", "chrome", [
    ["std", "Coroa simples", "Uma chapa cromada na frente do baú.", 0, 0],
    ["none", "Sem coroa", "Baú limpo.", 2000, 0],
    ["tall", "Coroa alta", "Chapa alta com três fileiras de luzes.", 38000, 5],
    ["sunrise", "Sol nascente", "Raios cromados abertos atrás da cabine.", 46000, 7],
    ["wings", "Asas", "Duas asas subindo dos cantos.", 42000, 6],
    ["castle", "Castelo", "Telhado de castelo com pontas curvas (天守).", 56000, 8],
    ["steps", "Escadaria", "Três degraus que sobem até o meio.", 40000, 6],
  ]),
  slot("rail", "side", "Friso superior", "サイドマーカー台", "metal", "chrome", [
    ["std", "Friso reto", "Friso com uma fileira de luzes.", 0, 0],
    ["double", "Friso duplo", "Dois frisos com luzes desencontradas.", 18000, 3],
    ["wave", "Ondulado", "Friso recortado em ondas.", 26000, 4],
    ["crown", "Coroinhas", "Pontas em toda a borda.", 30000, 5],
    ["box", "Caixa de luz", "Uma faixa de acrílico iluminada.", 34000, 5],
  ]),
  slot("fender", "side", "Para-lamas dos eixos", "フェンダー", "metal", "chrome", [
    ["none", "De fábrica", "Para-lamas pretos simples.", 0, 0],
    ["round", "Arco cromado", "Um arco polido sobre cada roda.", 16000, 2],
    ["full", "Inox inteiro", "Cobertura contínua sobre os dois eixos.", 24000, 4],
    ["lamps", "Arco com luzes", "Arcos com lâmpadas na borda.", 30000, 5],
    ["half", "Meia cobertura", "Só a parte de trás da roda.", 9000, 1],
  ]),
  slot("tank", "side", "Tanque e caixa", "燃料タンク", "metal", "chrome", [
    ["round", "Cilíndrico", "Tanque redondo polido.", 0, 0],
    ["square", "Quadrado", "Tanque de cantos arredondados.", 8000, 1],
    ["bands", "Com cintas", "Cilindro com cintas douradas.", 14000, 2],
    ["box", "Caixa de inox", "Caixa de ferramentas polida com fechos.", 12000, 2],
    ["barrel", "Barril de saquê", "Tanque vestido de barril de festa (酒樽).", 26000, 4],
  ]),
  slot("stacks", "side", "Escapamentos", "煙突", "metal", "chrome", [
    ["twin", "Duplo", "Duas chaminés atrás da cabine, pontas douradas.", 0, 0],
    ["quad", "Quádruplo", "Mais um par de chaminés, mais alto.", 26000, 4],
    ["tall", "Duplo alto", "Duas chaminés bem altas.", 16000, 2],
    ["bent", "Curvados", "Chaminés com a ponta virada para trás.", 20000, 3],
    ["fat", "Grossos", "Duas chaminés largas com bocas grandes.", 22000, 3],
    ["none", "Sem chaminés", "Escapamento por baixo.", 2000, 0],
    ["rings", "Com anéis", "Chaminés com anéis dourados de enfeite.", 22000, 3],
    ["six", "Seis chaminés", "Três de cada lado, em escada.", 34000, 5],
    ["chop", "Corte inclinado", "Chaminés cortadas em diagonal.", 20000, 3],
    ["cobra", "Cobra", "Ponta larga virada para os lados.", 24000, 4],
    ["grate", "Com protetor", "Chaminés com protetor perfurado.", 20000, 3],
  ]),
  slot("wheels", "side", "Rodas", "ホイール", "metal", "chrome", [
    ["disc", "Disco", "Disco cromado com porcas.", 0, 0],
    ["spokes", "Raios", "Seis raios retos.", 14000, 2],
    ["star", "Estrela", "Cinco raios largos em estrela.", 16000, 2],
    ["vented", "Ventilada", "Disco com furos redondos.", 12000, 1],
    ["dome", "Calota abaulada", "Calota lisa e brilhante.", 18000, 3],
    ["turbine", "Turbina", "Muitas pás curvas, como uma turbina.", 18000, 3],
    ["mesh", "Malha", "Doze raios finos cruzados.", 16000, 2],
    ["deep", "Aro fundo", "Aro largo e centro afundado.", 14000, 2],
    ["forged", "Forjada 10 furos", "Roda de alumínio forjado com dez furos, como as americanas.", 20000, 3],
    ["concave", "Côncava", "Raios finos que afundam no centro.", 24000, 4],
    ["lit", "Disco iluminado", "Disco com anel de luz em volta.", 32000, 5],
    ["steel", "Aço simples", "Roda de aço comum, sem calota.", 2000, 0],
  ]),
  slot("hubs", "side", "Cubos das rodas", "スピンナー", "metal", "chrome", [
    ["none", "Simples", "Cubo de fábrica.", 0, 0],
    ["cone", "Cones", "Cones polidos no centro.", 8000, 1],
    ["spike", "Espetos", "Pontas compridas (スピンナー).", 16000, 3],
    ["caps", "Capas de porca", "Uma capa pontuda em cada porca.", 12000, 2],
    ["bar", "Barra em S", "Barra de enfeite que gira com a roda.", 14000, 2],
    ["led", "Anel de LED", "Um anel de luz no cubo.", 22000, 4],
  ]),
  slot("flaps", "side", "Para-lamas (lameiros)", "泥除け", "flap", "red", [
    ["yume", "夢", "Yume: sonho.", 0, 0],
    ["otoko", "男", "Otoko: homem.", 4000, 1],
    ["ryu", "龍", "Ryū: dragão.", 6000, 1],
    ["samurai", "侍", "Samurai.", 6000, 1],
    ["matsuri", "祭", "Matsuri: festa.", 6000, 1],
    ["hana", "華", "Hana: flor, esplendor.", 6000, 1],
    ["oni", "鬼", "Oni: o demônio.", 6000, 1],
    ["tora", "虎", "Tora: tigre.", 6000, 1],
    ["sakura", "桜", "Sakura: cerejeira.", 6000, 1],
    ["honoo", "炎", "Honō: chama.", 6000, 1],
    ["tamashii", "魂", "Tamashii: alma.", 6000, 1],
    ["iki", "粋", "Iki: estilo, elegância.", 6000, 1],
    ["kaze", "風", "Kaze: vento.", 6000, 1],
    ["tsuki", "月", "Tsuki: lua.", 6000, 1],
    ["umi", "海", "Umi: mar.", 6000, 1],
    ["ai", "愛", "Ai: amor.", 6000, 1],
    ["kizuna", "絆", "Kizuna: laço.", 6000, 1],
    ["mai", "舞", "Mai: dança.", 6000, 1],
  ]),
  // --- rear --------------------------------------------------------------------
  slot("rear", "rear", "Porta traseira (mural)", "後扉", "frame", "gold", [
    ["koi", "Carpa saltando", "A carpa sobe a cachoeira: perseverança.", 0, 0],
    ["fuji", "Fuji vermelho", "O Fuji vermelho do fim de verão.", 18000, 3],
    ["tiger", "Olhos do tigre", "Listras de tigre e um olhar que assusta quem vem atrás.", 24000, 4],
    ["sun", "Sol nascente", "Raios vermelhos e brancos.", 16000, 2],
    ["waves", "Mar bravo", "Ondas e espuma subindo pela porta.", 22000, 3],
    ["dragon", "Dragão", "Um dragão enrolado com a pérola.", 30000, 5],
    ["hanabi", "Fogos", "Fogos de artifício sobre a cidade.", 22000, 3],
    ["sakura", "Galho de sakura", "Um galho florido sobre fundo rosa.", 20000, 3],
    ["torii", "Torii", "Portal vermelho no mar ao pôr do sol.", 24000, 4],
    ["kanji", "男道", "Otokomichi: o caminho do homem, em letras de fogo.", 20000, 3],
    ["crane", "Grou", "Um grou de asas abertas diante do sol.", 26000, 4],
    ["peony", "Peônia", "Uma peônia vermelha em fundo preto.", 26000, 4],
    ["maple", "Bordo", "Folhas vermelhas sobre a água.", 22000, 3],
    ["oni", "Máscara de oni", "A máscara do demônio (鬼面).", 32000, 5],
    ["plain", "Lisa", "Só o acabamento do baú.", 0, 0],
  ]),
  slot("rearcrown", "rear", "Coroa traseira", "リアデコ", "metal", "chrome", [
    ["std", "Letreiro simples", "A caixa do letreiro sobre a porta.", 0, 0],
    ["tall", "Alta", "Chapa alta com duas fileiras de luzes.", 30000, 5],
    ["wing", "Asas", "Aletas abertas dos dois lados.", 32000, 5],
    ["roof", "Telhado", "Telhadinho curvo de templo (唐破風).", 44000, 7],
    ["fan", "Leque", "Leque cromado sobre o letreiro.", 40000, 6],
  ]),
  slot("rearsign", "rear", "Letreiro traseiro", "後行灯", "andon", "red", [
    ["same", "Igual ao da frente", "Repete o letreiro da cabine.", 0, 0],
    ["okaeri", "おかえり", "Okaeri: bem-vindo de volta.", 8000, 1],
    ["arigato", "ありがとう", "Arigatō: obrigado.", 8000, 1],
    ["oseki", "お先に", "Osaki ni: com licença, vou na frente.", 8000, 1],
    ["anzen", "安全運転", "Anzen unten: direção segura.", 6000, 1],
    ["kokyo", "故郷", "Furusato: a terra natal.", 10000, 2],
    ["tenjo", "天上天下", "Tenjō tenge: no céu e na terra.", 14000, 3],
    ["rakuen", "楽園", "Rakuen: paraíso.", 10000, 2],
  ]),
  slot("ladder", "rear", "Escada traseira", "ハシゴ", "metal", "chrome", [
    ["right", "Lado direito", "Escada cromada à direita da porta.", 0, 0],
    ["none", "Sem escada", "Porta limpa.", 1000, 0],
    ["both", "Dos dois lados", "Uma escada de cada lado.", 12000, 2],
    ["wide", "Larga", "Escada larga com degraus dourados.", 14000, 2],
    ["lit", "Com luzes", "Degraus com lâmpadas nas pontas.", 22000, 4],
  ]),
  slot("rbumper", "rear", "Para-choque traseiro", "リアバンパー", "metal", "chrome", [
    ["fishtail", "Rabo de peixe", "Camadas de cromo com aletas para cima.", 0, 0],
    ["sandan", "Três níveis", "Três degraus de cromo (三段).", 28000, 4],
    ["straight", "Reto", "Simples e baixo.", 8000, 1],
    ["kaku", "Quadrado com luzes", "Bloco reto com duas fileiras de lâmpadas.", 24000, 4],
    ["bigwings", "Asas grandes", "Aletas altas com lâmpadas nas pontas.", 32000, 5],
    ["funadeco", "Funadeco", "Fundo e curvo como um barco.", 30000, 5],
    ["ladder", "Com escada", "Dois níveis com degraus de cromo no meio.", 22000, 3],
    ["mikado", "Asa de gaivota", "Lâmina que sobe nas pontas com luzes embaixo.", 34000, 5],
    ["stepped", "Escadinha", "Cinco degraus finos com filetes de luz.", 36000, 6],
    ["tall", "Chapa alta", "Chapa larga de inox com as lanternas embutidas.", 22000, 3],
  ]),
  slot("tail", "rear", "Lanternas e luz de freio", "テールランプ", "tail", "red", [
    ["round6", "6 redondas", "Seis lanternas redondas.", 0, 0],
    ["round8", "8 redondas", "Oito lanternas em fila.", 10000, 2],
    ["rect", "Retangulares", "Quatro lanternas retangulares.", 8000, 1],
    ["stacked", "Duas fileiras", "Duas fileiras de lanternas pequenas.", 12000, 2],
    ["big", "Redondas grandes", "Quatro lanternas grandes.", 12000, 2],
    ["row12", "Fileira longa", "Doze lanternas de ponta a ponta.", 16000, 3],
    ["grid", "Grade de lanternas", "Duas grades de 3 por 2.", 14000, 2],
    ["rocket", "Foguete", "Lanternas compridas e pontudas, dos anos 60.", 16000, 3],
    ["led", "Barra de LED", "Uma linha vermelha contínua de ponta a ponta.", 22000, 4],
    ["ring", "Anéis", "Quatro anéis de luz.", 20000, 3],
    ["sakura", "Flor de cerejeira", "Lanternas em forma de sakura.", 24000, 4],
  ]),
  // --- lights ------------------------------------------------------------------
  slot("lamps", "lights", "Luzes de marcação", "マーカーランプ", "lamp", "rainbow", [
    ["round", "Redondas", "Lâmpadas redondas pequenas.", 0, 0],
    ["big", "Redondas grandes", "Lâmpadas maiores e mais fortes.", 16000, 2],
    ["bullet", "Bala", "Lâmpadas compridas em forma de bala.", 18000, 3],
    ["square", "Quadradas", "Lâmpadas quadradas.", 14000, 2],
    ["loaded", "Carregado", "Uma fileira a mais em volta do baú.", 30000, 5],
    ["crystal", "Cristal", "Lâmpadas lapidadas como joias.", 22000, 3],
    ["tri", "Triangulares", "Lâmpadas de três pontas.", 16000, 2],
    ["star", "Estrela", "Lâmpadas em forma de estrela.", 20000, 3],
    ["dense", "Fileira dupla", "O dobro de lâmpadas em volta do baú.", 42000, 7],
    ["tube", "Tubos", "Tubos curtos de néon no lugar das lâmpadas.", 26000, 4],
  ]),
  slot("murallight", "lights", "Luz dos murais", "パネル照明", "glow", "white", [
    ["none", "Sem luz", "Os murais só aparecem de dia.", 0, 0],
    ["tubes", "Tubos embutidos", "Fluorescentes em cima e embaixo dos murais.", 18000, 4],
    ["back", "Painel aceso", "O mural inteiro aceso por trás, como um letreiro.", 36000, 7],
  ]),
  slot("marker", "lights", "Luz das rodas", "路肩灯", "glow", "white", [
    ["none", "Sem luz", "Rodas no escuro.", 0, 0],
    ["wheels", "Nas rodas", "Uma luz sobre cada roda.", 10000, 2],
    ["line", "Linha inteira", "Luzes sob o baú, de ponta a ponta.", 18000, 3],
  ]),
  slot("cabinlight", "lights", "Luz da cabine", "室内灯", "glow", "warm", [
    ["none", "Apagada", "Cabine escura.", 0, 0],
    ["soft", "Suave", "Uma luz fraca no teto.", 5000, 1],
    ["bright", "Forte", "Interior todo iluminado.", 9000, 2],
  ]),
  slot("effect", "lights", "Efeito das luzes", "点滅", "none", "-", [
    ["chase", "Sequencial", "As luzes correm em sequência.", 0, 0],
    ["blink", "Pisca juntas", "Todas piscam ao mesmo tempo.", 6000, 1],
    ["alt", "Alternado", "Metade pisca de cada vez.", 6000, 1],
    ["breathe", "Respiração", "Acendem e apagam devagar.", 8000, 1],
    ["steady", "Fixas", "Sempre acesas no máximo.", 4000, 1],
    ["twinkle", "Cintilante", "Cada grupo pisca num ritmo diferente.", 8000, 2],
    ["strobe", "Estrobo", "Flashes rápidos, de duas em duas.", 10000, 2],
    ["wave", "Onda", "Uma onda de luz percorre o caminhão.", 10000, 2],
    ["random", "Festival", "As luzes acendem ao acaso, como num matsuri.", 10000, 2],
    ["heartbeat", "Coração", "Duas batidas e uma pausa.", 8000, 1],
  ]),
  slot("neon", "lights", "Neon de baixo (xenon)", "アンダーネオン", "neon", "pink", [
    ["none", "Sem neon", "Sem luz embaixo do caminhão.", 0, 0],
    ["steady", "Contínuo", "Tubos de neon acesos embaixo do chassi.", 20000, 3],
    ["pulse", "Pulsante", "O neon pulsa devagar.", 24000, 4],
    ["chase", "Sequencial", "A luz corre da frente para trás.", 28000, 4],
    ["alt", "Alternado", "Frente e traseira acendem em turnos.", 24000, 4],
    ["strobe", "Estrobo", "Flashes rápidos embaixo do caminhão.", 26000, 4],
    ["breathe", "Respiração lenta", "O neon some e volta devagar.", 22000, 3],
    ["double", "Duas cores", "Metade de cada cor vizinha.", 30000, 5],
  ]),
];

export const SLOT: Record<Slot, SlotDef> = Object.fromEntries(SLOTS.map((s) => [s.id, s])) as Record<Slot, SlotDef>;

export function slotsOf(area: Area): SlotDef[] {
  return SLOTS.filter((s) => s.area === area);
}

export function shapeOf(slotId: Slot, key: string): Shape | undefined {
  return SLOT[slotId].shapes.find((s) => s.key === key);
}

export function colourOf(slotId: Slot, id: string): Colour {
  const pal = PALETTES[SLOT[slotId].palette];
  return pal.find((c) => c.id === id) ?? pal[0];
}

/** What is fitted on (or previewed in) one slot: a shape key and a colour id. */
export interface Fit {
  s: string;
  c: string;
}

export type TruckLook = Record<Slot, Fit>;

export const DEFAULT_LOOK: TruckLook = Object.fromEntries(SLOTS.map((s) => [s.id, { s: s.shapes[0].key, c: s.colour }])) as TruckLook;

export function cloneLook(look: TruckLook): TruckLook {
  return JSON.parse(JSON.stringify(look)) as TruckLook;
}

export interface Garage {
  /** owned shape ids (`slot.key`), shared by every truck */
  owned: string[];
  /** owned trucks and the one in use */
  trucks: TruckId[];
  truck: TruckId;
  /** what each truck is wearing */
  looks: Partial<Record<TruckId, TruckLook>>;
}

const KEY = "dekotora-garage3";
const OLD_KEY = "dekotora-garage2";
const FIRST: TruckId = "kaze";

const FREE = SLOTS.flatMap((s) => s.shapes.filter((p) => p.price === 0).map((p) => p.id));

/** Factory look of each model: its own paint and body. */
const FACTORY: Record<TruckId, Partial<Record<Slot, Partial<Fit>>>> = {
  kaze: { cab: { c: "sky" }, side: { s: "plain" }, rear: { s: "plain" }, skin: { c: "alu" } },
  hayate: {},
  showa: { cab: { c: "wine" }, skin: { c: "alu" } },
  raijin: { cab: { c: "navy" } },
  kabuto: { cab: { c: "black" } },
  ryuo: { cab: { c: "red" } },
};

export function factoryLook(id: TruckId): TruckLook {
  const look = cloneLook(DEFAULT_LOOK);
  for (const [k, f] of Object.entries(FACTORY[id])) Object.assign(look[k as Slot], f);
  return look;
}

/** The look of a truck (the current one by default). */
export function lookOf(g: Garage, id: TruckId = g.truck): TruckLook {
  return (g.looks[id] ??= factoryLook(id));
}

/** Keeps only owned shapes and known colours of a saved look. */
function cleanLook(raw: Partial<TruckLook> | undefined, id: TruckId, owned: Set<string>): TruckLook {
  const look = factoryLook(id);
  for (const s of SLOTS) {
    const f = raw?.[s.id];
    if (f && shapeOf(s.id, f.s) && owned.has(`${s.id}.${f.s}`)) look[s.id].s = f.s;
    if (f && PALETTES[s.palette].some((c) => c.id === f.c)) look[s.id].c = f.c;
  }
  return look;
}

export function loadGarage(): Garage {
  const fresh = (): Garage => ({ owned: [...FREE], trucks: [FIRST], truck: FIRST, looks: { [FIRST]: factoryLook(FIRST) } });
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null") as Partial<Garage> | null;
    if (!raw) {
      // saves from before there were several trucks: the old one is the 10-ton
      const old = JSON.parse(localStorage.getItem(OLD_KEY) || "null") as { owned?: string[]; look?: TruckLook } | null;
      if (!old) return fresh();
      const owned = new Set([...FREE, ...(Array.isArray(old.owned) ? old.owned : [])]);
      const g: Garage = { owned: [...owned], trucks: [FIRST, "hayate"], truck: "hayate", looks: { hayate: cleanLook(old.look, "hayate", owned) } };
      saveGarage(g);
      return g;
    }
    const owned = new Set([...FREE, ...(Array.isArray(raw.owned) ? raw.owned : [])]);
    const trucks = TRUCKS.map((t) => t.id).filter((id) => id === FIRST || raw.trucks?.includes(id));
    const truck = raw.truck && TRUCK[raw.truck] && trucks.includes(raw.truck) ? raw.truck : FIRST;
    const looks: Garage["looks"] = {};
    for (const id of trucks) looks[id] = cleanLook(raw.looks?.[id], id, owned);
    return { owned: [...owned], trucks, truck, looks };
  } catch {
    return fresh();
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
  return SLOTS.reduce((sum, s) => sum + (shapeOf(s.id, look[s.id].s)?.style ?? 0), 0);
}

export const MAX_STYLE = SLOTS.reduce((sum, s) => sum + Math.max(...s.shapes.map((p) => p.style)), 0);
