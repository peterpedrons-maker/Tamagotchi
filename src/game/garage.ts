/**
 * The workshop (oficina): the dekotora is split into real truck parts, grouped
 * by area (front, side, rear, lights). Every part has several shapes (bought
 * with the wallet) and, once a shape is chosen, a colour (free). Shapes add
 * "estilo", a bonus on the freight of career deliveries.
 */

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
  | "neon";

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

export type Palette = "paint" | "metal" | "lens" | "tail" | "frame" | "andon" | "flap" | "lamp" | "neon" | "none";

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
  ],
  metal: [
    { id: "chrome", name: "Cromado", hex: "#eef1f5" },
    { id: "gold", name: "Dourado", hex: "#f0c23a" },
    { id: "black", name: "Cromo negro", hex: "#3a3c42" },
    { id: "red", name: "Vermelho", hex: "#d03440" },
    { id: "blue", name: "Azul", hex: "#3a6ad0" },
    { id: "white", name: "Branco", hex: "#fbfbf6" },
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
  ]),
  slot("mirrors", "front", "Retrovisores", "ミラー", "metal", "chrome", [
    ["std", "Haste longa", "Retrovisores de para-lama em hastes finas.", 0, 0],
    ["double", "Haste dupla", "Duas hastes e espelho maior.", 8000, 1],
    ["bus", "Estilo ônibus", "Braço curvo para a frente e espelho redondo.", 14000, 2],
    ["lamps", "Com luzes", "Hastes cheias de lâmpadas.", 16000, 3],
    ["big", "Espelhos grandes", "Espelhos altos com moldura grossa.", 10000, 1],
    ["crown", "Com coroinha", "Cada espelho com uma coroinha de luzes.", 18000, 3],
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
  ]),
  slot("guard", "side", "Saia lateral", "サイドバンパー", "metal", "chrome", [
    ["std", "Padrão", "Saia cromada entre as rodas com filete dourado.", 0, 0],
    ["funadeco", "Funadeco", "Saia funda e curva em forma de barco.", 26000, 4],
    ["bars", "Grade de barras", "Trilhos com barras verticais.", 18000, 3],
    ["double", "Trilho duplo", "Dois trilhos cromados.", 14000, 2],
    ["plain", "Painel liso", "Painel baixo e liso.", 8000, 1],
    ["fins", "Aletas", "Aletas inclinadas entre dois trilhos.", 20000, 3],
    ["lamps", "Trilho de luzes", "Dois trilhos, cada um com lâmpadas.", 24000, 4],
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
  ]),
  slot("rbumper", "rear", "Para-choque traseiro", "リアバンパー", "metal", "chrome", [
    ["fishtail", "Rabo de peixe", "Camadas de cromo com aletas para cima.", 0, 0],
    ["sandan", "Três níveis", "Três degraus de cromo (三段).", 28000, 4],
    ["straight", "Reto", "Simples e baixo.", 8000, 1],
    ["kaku", "Quadrado com luzes", "Bloco reto com duas fileiras de lâmpadas.", 24000, 4],
    ["bigwings", "Asas grandes", "Aletas altas com lâmpadas nas pontas.", 32000, 5],
    ["funadeco", "Funadeco", "Fundo e curvo como um barco.", 30000, 5],
    ["ladder", "Com escada", "Dois níveis com degraus de cromo no meio.", 22000, 3],
  ]),
  slot("tail", "rear", "Lanternas e luz de freio", "テールランプ", "tail", "red", [
    ["round6", "6 redondas", "Seis lanternas redondas.", 0, 0],
    ["round8", "8 redondas", "Oito lanternas em fila.", 10000, 2],
    ["rect", "Retangulares", "Quatro lanternas retangulares.", 8000, 1],
    ["stacked", "Duas fileiras", "Duas fileiras de lanternas pequenas.", 12000, 2],
    ["big", "Redondas grandes", "Quatro lanternas grandes.", 12000, 2],
    ["row12", "Fileira longa", "Doze lanternas de ponta a ponta.", 16000, 3],
    ["grid", "Grade de lanternas", "Duas grades de 3 por 2.", 14000, 2],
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
  ]),
  slot("effect", "lights", "Efeito das luzes", "点滅", "none", "-", [
    ["chase", "Sequencial", "As luzes correm em sequência.", 0, 0],
    ["blink", "Pisca juntas", "Todas piscam ao mesmo tempo.", 6000, 1],
    ["alt", "Alternado", "Metade pisca de cada vez.", 6000, 1],
    ["breathe", "Respiração", "Acendem e apagam devagar.", 8000, 1],
    ["steady", "Fixas", "Sempre acesas no máximo.", 4000, 1],
    ["twinkle", "Cintilante", "Cada grupo pisca num ritmo diferente.", 8000, 2],
    ["strobe", "Estrobo", "Flashes rápidos, de duas em duas.", 10000, 2],
  ]),
  slot("neon", "lights", "Neon de baixo (xenon)", "アンダーネオン", "neon", "pink", [
    ["none", "Sem neon", "Sem luz embaixo do caminhão.", 0, 0],
    ["steady", "Contínuo", "Tubos de neon acesos embaixo do chassi.", 20000, 3],
    ["pulse", "Pulsante", "O neon pulsa devagar.", 24000, 4],
    ["chase", "Sequencial", "A luz corre da frente para trás.", 28000, 4],
    ["alt", "Alternado", "Frente e traseira acendem em turnos.", 24000, 4],
    ["strobe", "Estrobo", "Flashes rápidos embaixo do caminhão.", 26000, 4],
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
  /** owned shape ids (`slot.key`) */
  owned: string[];
  look: TruckLook;
}

const KEY = "dekotora-garage2";
const OLD_KEY = "dekotora-garage";

const FREE = SLOTS.flatMap((s) => s.shapes.filter((p) => p.price === 0).map((p) => p.id));

/** Turns a save from the first workshop (one part per slot) into the new parts. */
function migrate(old: { owned?: string[]; look?: Record<string, string> }): Garage {
  const look = cloneLook(DEFAULT_LOOK);
  const owned = new Set(FREE);
  const ids = new Set(old.owned ?? []);
  const fitted = Object.values(old.look ?? {});
  const take = (slotId: Slot, key: string, fit: boolean) => {
    owned.add(`${slotId}.${key}`);
    if (fit) look[slotId].s = key;
  };
  for (const id of ids) {
    const [kind, key] = id.split("-");
    if ((kind === "side" || kind === "rear" || kind === "andon") && shapeOf(kind, key)) take(kind, key, fitted.includes(id));
  }
  if (ids.has("chrome-stacks")) take("stacks", "quad", fitted.includes("chrome-stacks"));
  if (ids.has("chrome-crown")) take("roof", "crown", fitted.includes("chrome-crown"));
  if (fitted.includes("chrome-gold")) for (const s of SLOTS) if (s.palette === "metal") look[s.id].c = "gold";
  const paint = (old.look?.paint ?? "").replace("paint-", "");
  if (PALETTES.paint.some((c) => c.id === paint)) look.cab.c = paint;
  const lamps = (old.look?.lamps ?? "").replace("lamps-", "");
  if (PALETTES.lamp.some((c) => c.id === lamps)) look.lamps.c = lamps;
  return { owned: [...owned], look };
}

export function loadGarage(): Garage {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null") as Partial<Garage> | null;
    if (!raw) {
      const old = JSON.parse(localStorage.getItem(OLD_KEY) || "null") as { owned?: string[]; look?: Record<string, string> } | null;
      if (old) {
        const g = migrate(old);
        saveGarage(g);
        return g;
      }
    }
    const owned = new Set([...FREE, ...(Array.isArray(raw?.owned) ? raw!.owned : [])]);
    const look = cloneLook(DEFAULT_LOOK);
    for (const s of SLOTS) {
      const f = raw?.look?.[s.id];
      if (f && shapeOf(s.id, f.s) && owned.has(`${s.id}.${f.s}`)) look[s.id].s = f.s;
      if (f && PALETTES[s.palette].some((c) => c.id === f.c)) look[s.id].c = f.c;
    }
    return { owned: [...owned], look };
  } catch {
    return { owned: [...FREE], look: cloneLook(DEFAULT_LOOK) };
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
