// The world of the farm game: ONE continuous piece of land around a great lagoon. The screens are windows cut out of it, side by side,
// so that whoever leaves a screen by one edge goes on at the very same spot of the next one.
// Metres; x to the east, z to the south, one origin for everything. `e` is the stage of the game in which a thing exists (1 beginning .. 4 all).
// The 3D farm keeps its own coordinates: add SITIO0 to them.

/** speeds: metres a second for Íris; seconds of play in a game hour; metres a game hour for everybody else */
export const RITMO = { corrida: 6, horaEmSegundos: 33, passo: 230 };
export const MUNDO = { x0: 0, x1: 220, z0: -8, z1: 165 }, SITIO0 = [27, 122];

export const TELAS = {
  sitio: { nome: 'Sítio da Íris', r: [0, 92, 62, 165], fala: 'Seu pedaço de terra na beira da lagoa. Começa com uma casa velha e um campo grande tomado pelo mato: 240 canteiros para abrir aos poucos.' },
  cafe: { nome: 'Morro do Café', r: [0, 48, 62, 92], fala: 'Morro em degraus, com café, pomar e o terreiro de secar grãos. Aqui se compram mudas.' },
  mata: { nome: 'Mata das Ruínas', r: [0, -8, 44, 48], perigo: 1, fala: 'O único lugar com combate, só para quem quiser. Dá madeira rara e peças antigas.' },
  nascente: { nome: 'Nascente', r: [44, -8, 92, 48], fala: 'Onde a água nasce: cachoeira, gruta com minério e uma bica quente que devolve o fôlego.' },
  oficios: { nome: 'Beco dos Ofícios', r: [92, -8, 152, 48], fala: 'Quem faz as coisas mora nas duas margens do rio: ferreiro, carpinteiro, oleiro e moleira.' },
  campo: { nome: 'Campo dos Ventos', r: [152, -8, 220, 48], fala: 'Campo aberto, com torres de vento, animais à venda e uma raia de corrida.' },
  ladeira: { nome: 'Ladeira das Cores', r: [166, 48, 220, 112], fala: 'As casas coloridas sobem o morro em quatro degraus. Padaria embaixo, capela no alto.' },
  barra: { nome: 'Barra do Farol', r: [130, 112, 220, 165], fala: 'A lagoa encontra o mar. Dunas, farol com biblioteca e o porto da balsa, por onde chega gente nova.' },
  palafitas: { nome: 'Palafitas', r: [62, 112, 130, 165], fala: 'Casas sobre a água, ligadas por passarelas. O mercado flutuante vende sementes e compra a colheita.' },
  lagoa: { nome: 'Lagoa e Ilha da Festa', r: [62, 48, 166, 112], fala: 'De canoa se corta caminho para qualquer margem. As festas acontecem na ilha do meio.' },
};

export const LAGOA = [[70, 56], [86, 49], [104, 45], [126, 43.5], [146, 47], [163, 55], [174, 68], [177, 84], [173, 99], [166, 113], [152, 126], [138, 133], [124, 138], [104, 138], [88, 133], [73, 123], [59, 113], [50, 106], [51, 95], [57, 84], [59, 70]];
export const ILHA = [[92, 80], [96, 71], [106, 67], [118, 66], [129, 71], [133, 80], [129, 90], [117, 94], [104, 93], [95, 88]];
export const MAR = [[146, 176], [150, 163], [164, 156], [178, 155], [191, 151], [202, 144], [209, 133], [226, 126], [240, 126], [240, 176]];
export const POCAS = [[[67, 13], [77, 13], [81, 18], [78, 23], [70, 24], [64, 20]], [[53, 19], [57, 17.4], [60, 19.4], [58.6, 22.6], [54, 22.8]], [[173, 148.5], [177, 147], [180, 149.4], [176.4, 151.4]], [[140, 158.6], [144, 157.6], [146, 160], [142, 161.6]]];
/** width, centre line */
export const RIOS = [[5, [71, 18], [78, 20.6], [86, 24], [98, 23], [109, 23], [115, 31], [118, 40], [119, 48], [120, 57]], [6, [156, 104], [164, 111], [171, 124], [180, 138], [186, 154], [190, 164]]];
export const SERRA = [[-6, 8.6], [14, 10], [30, 7.6], [46, 10], [60, 11.4], [84, 11.4], [98, 8.4], [120, 6.4], [138, 2.6], [150, -2], [162, -10]];
export const CASCATA = 72;

export const CAMINHOS = [
  [3, [28, 127.4], [28, 116], [25.4, 104], [29, 92], [35, 82], [33, 70], [42, 58], [52, 47], [62, 38], [78, 36], [94, 38], [110, 38], [126, 36], [140, 35], [152, 32.6], [168, 35], [181, 42], [187, 50], [191, 59], [191, 70]],
  [2.8, [191, 70], [193, 79.6], [203.6, 81], [205, 87]], [2.8, [205, 87], [203, 96.4], [190.4, 97], [188, 103]],
  [3, [188, 103], [185, 114], [174.5, 122.4], [165, 131.4], [158, 138], [146, 144], [130, 146], [112, 145], [92, 140.6], [75, 132], [62, 128.4], [46, 127.6], [28, 127.4]],
  [1.8, [22.3, 118.4], [25, 121.4], [28, 125]], [1.8, [27, 127.4], [24, 134], [20, 135]], [2, [26, 104.6], [38, 104.4], [47, 103]],
  [1.8, [15, 84.8], [24, 86], [32, 86]], [1.8, [12, 57.4], [26, 58.8], [40, 59.4]],
  [2.2, [57, 42], [44, 40], [31, 38], [18, 32.6]], [1.8, [31, 38], [35, 26], [30, 14]],
  [1.8, [64, 37], [59, 31], [60, 25]], [1.8, [59, 31], [51.6, 33.4]], [2, [80, 36], [85, 29], [86, 19], [87, 13]],
  [2.2, [126, 36], [127, 26], [119, 18.4], [107, 17]], [2, [127, 26], [134, 23.6], [143, 26.6]], [2, [128, 36], [128.4, 43]], [1.8, [105, 35.4], [105.6, 38]],
  [2.2, [170, 35.4], [169.6, 26], [172, 19.6], [186, 18.6], [206, 18.6]],
  [2, [191, 63.6], [198, 64.6], [207, 63.6]], [1.8, [190, 61.4], [180, 61]], [1.8, [183, 78.4], [192, 78.6]], [1.8, [201, 79.6], [212, 78.6]], [1.8, [187, 95.4], [181, 94]], [1.8, [204, 96], [214, 95.6]], [2, [188, 106], [203, 108.6]], [1.8, [187, 108], [180, 108.4]],
  [2.2, [184, 115], [193, 126.6], [201, 134.6]], [2.2, [146, 144], [142.6, 151], [147, 155.6], [154, 156.4]], [1.6, [143, 152], [136, 157]],
  [2, [104, 143], [104, 140]], [2, [91, 140.4], [87, 150], [82, 152]], [1.8, [112, 145], [113, 150], [108, 151]],
  [2.2, [112, 82], [112, 92]], [2.2, [112, 82], [122, 73], [123, 69.6]], [2.2, [112, 82], [129, 82]], [2.2, [112, 82], [96, 82]],
];
export const LARGOS = [[190, 107, 5.4, 'pedra'], [112, 81, 7.6, 'terra'], [24.4, 82.6, 3.4, 'cimento']];
/** retaining walls: z of the foot, from x, to x, stairs at x, what it is made of */
export const MUROS = [[67, 168, 226, 191, 'pedra'], [84, 170, 226, 205, 'pedra'], [101, 168, 226, 188.4, 'pedra'], [62.4, -6, 72, 38.6, 'barro'], [76, -6, 66, 33.4, 'barro'], [89, -6, 64, 30.6, 'barro']];
/** decks and bridges: from, to, width, stage */
export const PONTES = [[112.4, 38, 122.6, 36.8, 3.4, 1], [85, 29, 86, 18.6, 2.4, 1], [176, 121, 166, 130.4, 3.4, 1], [104, 141, 104, 121, 2.6, 1], [86, 126, 124, 126, 2.6, 1], [86, 126, 86, 119, 2, 1], [46, 103, 55, 102.4, 2, 1], [128.4, 42, 128, 51, 2, 1], [182, 94, 171, 92.4, 2, 1], [153, 156, 158.6, 163.6, 2.6, 1], [112, 91, 112, 98, 2, 2], [129, 82, 137, 82, 2, 2], [96, 82, 88, 82, 2, 2], [123, 70, 124, 62.6, 2, 2]];
/** ways of the canoes */
export const CANOAS = [[[55, 102.4], [70, 98], [80, 86], [88, 82]], [[128, 51], [126, 57], [124, 62.6]], [[171, 92.4], [156, 90], [137, 82]], [[86, 119], [92, 108], [106, 102], [112, 98]]];
export const CANOA_ETAPA = 2;

// id, name, x, z, width, depth, roof, wall, stage, shape   (the door is always on the south side)
export const CASAS = [
  ['casa', 'Sua casa', 22.3, 115, 7, 5.4, 'telha', 'azul', 1], ['galinheiro', 'Galinheiro', 19.2, 121.3, 3.4, 2.6, 'madeira', 'tabua', 2], ['curral', 'Curral', 37, 116.2, 6.4, 4.6, 'telha', 'tabua', 2], ['queijaria', 'Cozinha de queijos e doces', 11.6, 113.6, 5.6, 4.6, 'telha', 'branca', 3], ['celeiro', 'Celeiro', 37, 99, 7, 6, 'vinho', 'vermelha', 3, 'oitao'], ['estufa', 'Estufa', 8, 124, 6.4, 5, 'vidro', 'vidro', 4],
  ['bento', 'Sítio do Bento', 14.6, 81.4, 8, 5.4, 'telha', 'amarela', 1], ['cema', 'Casa da Dona Cema', 12, 54.2, 6, 4.8, 'palha', 'branca', 2],
  ['ruinas', 'Forte em ruínas', 17, 25, 15, 9.6, 'ruina', 'pedra', 1], ['ulisses', 'Cabana do Ulisses', 50.4, 30, 5.6, 4.6, 'madeira', 'tabua', 3, 'oitao'],
  ['ferraria', 'Ferraria do Tião', 107, 13, 8.4, 5.6, 'ardosia', 'pedra', 1], ['moinho', 'Moinho da Inês', 105, 32, 7, 5.2, 'palha', 'pedra', 3], ['carpintaria', 'Carpintaria do Jorge', 134, 19.6, 8, 6, 'madeira', 'tabua', 1, 'oitao'], ['olaria', 'Olaria do Caio', 145, 23, 7, 5, 'telha', 'barro', 4],
  ['rancho', 'Rancho da Nina', 164, 22.6, 8, 5.6, 'telha', 'branca', 1], ['estabulo', 'Estábulo', 185, 14, 9, 6.4, 'vinho', 'vermelha', 2, 'oitao'], ['granja', 'Granja da Cida', 206, 14, 8, 5.4, 'palha', 'amarela', 2],
  ['capela', 'Capela', 207, 58, 7, 7.6, 'telha', 'branca', 1, 'capela'], ['escola', 'Escola', 178.6, 57, 9, 5.6, 'ardosia', 'amarela', 2], ['casaazul', 'Casa azul', 183.4, 75, 6, 5, 'telha', 'anil', 2, 'oitao'], ['casaamarela', 'Casa amarela', 200, 75, 6.2, 5, 'telha', 'amarela', 2], ['casarosa', 'Casa rosa', 212, 75, 6, 5, 'ardosia', 'rosa', 3, 'oitao'],
  ['botica', 'Botica', 187, 92, 6.6, 5, 'telha', 'verde', 2], ['armarinho', 'Armarinho da Tereza', 197, 91.6, 6.4, 5, 'telha', 'lilas', 3, 'oitao'], ['casadoutor', 'Casa do doutor', 214, 92.4, 6.4, 5, 'telha', 'turquesa', 2], ['padaria', 'Padaria da Zefa', 203, 106, 8, 5, 'telha', 'laranja', 1], ['prefeitura', 'Casa da vila', 178.6, 105.4, 6.4, 4.6, 'telha', 'branca', 1],
  ['farol', 'Farol e biblioteca', 192, 122.6, 7.6, 5.4, 'telha', 'branca', 3], ['porto', 'Porto da balsa', 149, 151.4, 8.4, 5, 'ardosia', 'turquesa', 1], ['casaamaro', 'Casa do Amaro', 135, 153.6, 6, 4.8, 'telha', 'amarela', 1],
  ['mercado', 'Mercado flutuante', 104, 117.6, 13, 6, 'lona', 'aberta', 1], ['pescador', 'Casa do Chico pescador', 92.6, 121.4, 6.6, 5, 'palha', 'anil', 1, 'oitao'], ['pensao', 'Pensão da Lurdes', 118.4, 121.2, 9.4, 5.6, 'telha', 'laranja', 1], ['boteco', 'Boteco do Quim', 82, 148.6, 8, 5.4, 'telha', 'verde', 2],
  ['barracao', 'Barracão da festa', 109, 71.6, 9, 4.4, 'palha', 'aberta', 2],
];

/** the great field in front of the house, there from the first day: x0, z0, x1, z1, side of a bed (the 3D game reads it from here) */
export const CAMPO = [30, 130.8, 48, 150, 1.2];
/** other fields: x0, z0, x1, z1, stage, crop */
export const ROCAS = [];
export const CAFE = [[2, 65, 28, 73.4], [39, 65.6, 53, 73.4], [18, 49.6, 36, 56], [2, 91.4, 21, 97]], POMAR = [[2, 101, 18, 108, 3], [40, 78.6, 52, 87, 1]], ARROZ = [[98, 153, 111, 163], [112.4, 153, 125, 163]];
export const CERCAS = [[[16.4, 120], [16.4, 127.4], [21.6, 127.4], [21.6, 125], 2], [[21.6, 122.6], [21.6, 120], [21, 120], 2], [[34, 119], [34, 126], [37, 126], 2], [[39.4, 126], [40.4, 126], [40.4, 119], [40, 119], 2], [[43, 115], [54, 115], [56, 119], [56, 125.6], [43, 125.6], [43, 122], 3], [[43, 119.4], [43, 115], 3],
  [[176, 24], [176, 21], [195, 21], [195, 32], [176, 32], [176, 27.4], 1], [[201, 21], [214, 21], [214, 27], [201, 27], [201, 25.6], 2], [[201, 23], [201, 21], 2]];
export const RAIA = [204, 38, 11.5, 6];

/** kind, x, z, stage */
export const COISAS = [['poco', 23.4, 129.9, 1], ['caixa', 31, 117.4, 1], ['catavento', 13.6, 128, 3], ['feno', 52, 118, 3], ['vaca', 37, 121.6, 2], ['vaca', 47, 118, 3], ['vaca', 51, 122.6, 3], ['galinha', 18, 124.8, 2], ['galinha', 19.8, 125.6, 2], ['galinha', 18.6, 126.4, 2], ['placa', 44, 130, 1],
  ['espantalho', 27, 27, 1], ['espantalho', 11, 34, 1], ['espantalho', 34, 17, 1], ['espantalho', 24, 35, 1], ['bau', 27, 13.6, 1], ['pedra', 38, 32, 1], ['toco', 8, 41, 1], ['coluna', 28, 21, 1], ['coluna', 5.6, 33, 1], ['coluna', 24, 16.4, 1],
  ['gruta', 87, 11.4, 1], ['queda', 72, 11, 1], ['vapor', 57, 20, 1], ['pedra', 64, 26.4, 1], ['pedra', 80, 28.6, 1], ['pedra', 92, 14, 1],
  ['bigorna', 112.6, 16.6, 1], ['roda', 110.4, 30.6, 3], ['toras', 139.6, 17, 1], ['toras', 128.6, 16, 1], ['forno', 150, 27.6, 4], ['forno', 146.6, 29.6, 4], ['barril', 101.4, 15.8, 1], ['caixote', 113.4, 19.6, 1],
  ['torre', 157, 12, 1], ['torre', 196, 8, 1], ['torre', 215.6, 34, 1], ['vaca', 181, 24.6, 1], ['vaca', 189, 28.6, 1], ['vaca', 183.4, 29.4, 1], ['cavalo', 191, 24, 2], ['cavalo', 204, 32.4, 2], ['galinha', 205, 24, 2], ['galinha', 208, 23, 2], ['galinha', 210.6, 25, 2], ['feno', 172.6, 14, 1],
  ['chafariz', 190, 107, 2], ['banco', 186.4, 103.8, 1], ['banco', 194, 110.6, 1], ['poste', 194.6, 103.6, 1], ['poste', 208, 66, 1], ['banco', 215, 63.4, 1], ['luneta', 218, 64, 2], ['varal', 207, 81, 2], ['varal', 208, 98, 2], ['canteiro', 184, 64.6, 2], ['canteiro', 215, 80.6, 2], ['balanco', 172.6, 62.6, 2],
  ['farol', 203, 132, 1], ['duna', 166, 147, 1], ['duna', 184, 145, 1], ['duna', 192, 141, 1], ['duna', 172, 143.4, 1], ['duna', 212, 122.6, 1], ['guarda', 176, 153.6, 2], ['guarda', 183, 151.6, 2], ['balsa', 165.6, 160.4, 1], ['caixote', 155, 151.6, 1], ['caixote', 156.6, 152.8, 1], ['barco', 196, 151, 1],
  ['loja', 97.6, 130.4, 1], ['loja', 110.8, 130.6, 1], ['loja', 95.6, 114.6, 2], ['loja', 112, 113.6, 3], ['barco', 88.6, 116, 1], ['barco', 125, 129, 1], ['caixote', 101.4, 142.8, 1], ['poste', 107, 142.4, 1], ['varal', 90.4, 128.4, 1],
  ['mastro', 112, 81, 2], ['fogueira', 106.4, 85, 2], ['barraca', 119, 86.6, 3], ['barraca', 104, 78, 3], ['barraca', 120, 77.6, 3], ['banco', 112, 87.4, 2], ['vitoria', 82, 70, 1], ['vitoria', 77, 100, 1], ['vitoria', 146, 104, 1], ['vitoria', 152, 66, 1], ['vitoria', 63, 92, 1], ['vitoria', 142, 58, 1], ['barco', 146, 76, 2], ['barco', 84, 93, 2]];

// what every place is for: what one does there, hours, day off, kind
export const LUGARES = {
  casa: ['Dormir, guardar coisas, cozinhar e salvar o jogo.', 'Sempre aberta', '', 'Casa'], galinheiro: ['Galinhas e ovos.', 'Sempre', '', 'Criação'], curral: ['Vacas, ovelhas e porcos.', 'Sempre', '', 'Criação'], queijaria: ['Leite vira queijo, fruta vira doce. Tudo vale mais.', 'Sempre', '', 'Produção'], celeiro: ['Guarda ração, sementes e a colheita grande.', 'Sempre', '', 'Produção'], estufa: ['Planta qualquer coisa em qualquer estação.', 'Sempre', '', 'Produção'],
  mercado: ['Sementes da estação, sacola maior e compra da colheita. Os barcos trazem novidades.', '8h às 18h', 'domingo', 'Loja'], ferraria: ['Compra e melhora as ferramentas: enxada, regador, machado, picareta e facão.', '9h às 17h', 'quinta', 'Loja'], carpintaria: ['Faz as obras do sítio e a sua canoa.', '10h às 16h', 'domingo', 'Loja'], olaria: ['Telha, tijolo e vasos para as obras maiores.', '9h às 16h', 'domingo', 'Loja'], bento: ['Mudas de café e de fruta, e conselhos de plantio.', '8h às 16h', 'domingo', 'Loja'],
  rancho: ['Vaca, ovelha, porco, remédio e escova para os bichos.', '10h às 16h', 'segunda', 'Loja'], granja: ['Galinhas, patos e milho.', '9h às 15h', 'domingo', 'Loja'], pescador: ['Vara, isca e compra de peixe.', '7h às 15h', 'sábado', 'Loja'], padaria: ['Pão e bolo que devolvem a energia.', '6h às 17h', 'segunda', 'Loja'], botica: ['Remédios e tratamento quando você exagera no trabalho.', '9h às 16h', 'quarta', 'Loja'], armarinho: ['Roupas novas para a Íris e fios de lã.', '10h às 17h', 'domingo', 'Loja'], pensao: ['Almoço, janta e novidades. Os viajantes dormem aqui.', '11h às 22h', '', 'Loja'], boteco: ['Petiscos, música e sinuca à noite.', '16h às 24h', 'segunda', 'Loja'], cema: ['Chás, ervas e benzeduras.', '9h às 17h', '', 'Loja'],
  porto: ['Cartas, encomendas grandes e a balsa que traz moradores novos.', '6h às 19h', '', 'Vila'], farol: ['Livros com receitas, plantas e segredos da pesca. À noite, a luz guia os barcos.', '8h às 18h', 'segunda', 'Vila'], prefeitura: ['Quadro de pedidos dos moradores e obras da vila.', '9h às 16h', 'domingo', 'Vila'], capela: ['Missa no domingo e casamentos.', '7h às 18h', '', 'Vila'], escola: ['As crianças de manhã. Aulas de cozinha e música à noite.', '8h às 12h', 'domingo', 'Vila'], barracao: ['Baile, concurso e comida nos dias de festa.', 'Nos dias de festa', '', 'Vila'],
  moinho: ['Milho e trigo viram farinha e ração.', '9h às 17h', 'domingo', 'Produção'], estabulo: ['O cavalo e as aulas de montaria.', '8h às 17h', '', 'Criação'], ruinas: ['Combate: quanto mais fundo, melhor a recompensa.', 'Melhor de dia', '', 'Combate'],
  casaazul: ['Família da Vera e do Mauro.', '9h às 20h', '', 'Morada'], casaamarela: ['Casa da Helena e da Sônia.', '9h às 20h', '', 'Morada'], casarosa: ['Casa da Dalva.', '9h às 20h', '', 'Morada'], casadoutor: ['Casa do doutor Renato.', '18h às 21h', '', 'Morada'], casaamaro: ['Casa do seu Amaro.', '18h às 21h', '', 'Morada'], ulisses: ['Troca pedras raras por mapas e histórias.', '12h às 19h', '', 'Morada'],
};

/** spots out of doors: x, z, name */
export const PONTOS = { largo: [190, 111, 'Largo da ladeira'], banco: [186.6, 105.4, 'Banco do largo'], fonte: [193, 107.4, 'Fonte do largo'], escadaria: [202, 97.2, 'Escadaria'], mirante: [214, 65, 'Mirante da capela'], patio: [177, 62.6, 'Pátio da escola'], deque: [110, 126, 'Passarela do mercado'], pier: [86, 121, 'Píer dos pescadores'], cais: [155.4, 159.4, 'Cais da balsa'], prainha: [179, 154, 'Praia da barra'], ilha: [112, 84, 'Terreiro da ilha'], boiada: [183, 26.6, 'Pasto do rancho'], poleiro: [204, 25.4, 'Galinhas da granja'], raia: [192, 38, 'Raia de corrida'], cafezal: [28.4, 70, 'Cafezal'], ipe: [38, 84, 'Sombra do pomar'], forja: [114, 18.6, 'Bigorna da ferraria'], lenha: [130, 23.6, 'Pilha de lenha'], trilha: [48, 45, 'Trilha da mata'], cascata: [79.6, 30.6, 'Pé da cachoeira'], bica: [60.6, 24, 'Bica quente'], arrozal: [111.6, 151.6, 'Arrozal'] };

// id, name, what they do, home, stage of arrival, shirt, hair, day (hour place | …; * is home; + marks who can be courted), afternoon of a Sunday
export const GENTE = [
  ['zefa', 'Zefa', 'Padeira', 'padaria', 1, '#3f78b5', '#e2b23c', '5 padaria|13 banco|15 padaria|18 capela|19 *', 'banco'],
  ['bento', 'Bento', 'Cafeicultor antigo', 'bento', 1, '#3f9a78', '#ecd58a', '6 cafezal|11 *|13 cafezal|16 largo|18 pensao|20 *', 'largo'],
  ['nina', 'Nina +', 'Cuida dos animais', 'rancho', 1, '#d8646b', '#23202b', '6 boiada|10 rancho|16 raia|18 pensao|20 *', 'prainha'],
  ['tiao', 'Tião', 'Ferreiro', 'ferraria', 1, '#6b5a4a', '#1d1a1c', '9 forja|12 *|13 forja|17 pensao|21 *', 'pier'],
  ['jorge', 'Jorge', 'Carpinteiro', 'carpintaria', 1, '#b5562e', '#7b7670', '7 lenha|10 carpintaria|16 lenha|18 *', 'trilha'],
  ['alcides', 'Alcides', 'Dono do mercado flutuante', 'mercado', 1, '#f0ead8', '#5b4a3e', '9 mercado|18 largo|19 pensao|21 *', 'banco'],
  ['neide', 'Neide', 'Cuida das contas do mercado', 'mercado', 1, '#8c5aa0', '#7a3c22', '8 deque|9 mercado|14 fonte|16 mercado|18 *', 'fonte'],
  ['lurdes', 'Lurdes', 'Dona da pensão', 'pensao', 1, '#c2453a', '#b9b4ac', '8 mercado|10 pensao|15 banco|16 pensao', 'banco'],
  ['elias', 'Padre Elias', 'Padre da capela', 'capela', 1, '#37323a', '#dcd8d0', '7 capela|10 escadaria|12 *|14 banco|16 capela', 'escadaria'],
  ['odete', 'Odete', 'Cuida da Casa da vila', 'prefeitura', 1, '#c98a2c', '#3b2a22', '9 prefeitura|12 pensao|13 prefeitura|16 deque|18 *', 'largo'],
  ['chico', 'Chico', 'Pescador', 'pescador', 1, '#4a86a8', '#d9d4c8', '5 pier|9 pescador|15 pier|18 pensao|21 *', 'pier'],
  ['amaro', 'Amaro', 'Chefe da balsa', 'casaamaro', 1, '#33466b', '#9a948a', '6 porto|12 cais|13 porto|19 *', 'largo'],
  ['rosa', 'Rosa', 'Doceira, esposa do Bento', 'bento', 2, '#d98aa0', '#cfcac2', '8 bento|10 mercado|12 *|15 banco|18 *', 'capela'],
  ['davi', 'Davi +', 'Neto do Bento, sonha com um pomar', 'bento', 2, '#7da23c', '#4a2d1c', '7 cafezal|12 ipe|14 arrozal|17 boteco|21 *', 'prainha'],
  ['iara', 'Iara +', 'Aprendiz de ferreira', 'ferraria', 2, '#d9772e', '#1f1b20', '9 forja|14 ipe|15 forja|18 largo|20 *', 'cascata'],
  ['cida', 'Cida', 'Granjeira', 'granja', 2, '#e0b13a', '#5b2f1c', '6 poleiro|9 granja|15 poleiro|17 mercado|18 *', 'deque'],
  ['pipo', 'Pipo', 'Filho da Cida', 'granja', 2, '#4fa3a0', '#5b2f1c', '8 escola|12 *|14 boiada|16 patio|18 *', 'patio'],
  ['olavo', 'Olavo', 'Vaqueiro, pai da Nina', 'rancho', 2, '#8a5a34', '#a59f95', '5 boiada|10 estabulo|12 *|14 estabulo|18 boteco|21 *', 'boiada'],
  ['marina', 'Marina +', 'Cozinheira da pensão', 'pensao', 2, '#f3ece0', '#8c2f1c', '7 deque|9 pensao|14 deque|17 pensao', 'prainha'],
  ['juca', 'Juca', 'Neto da Zefa', 'padaria', 2, '#d6503c', '#1d1a1c', '8 escola|12 *|14 pier|16 patio|18 *', 'patio'],
  ['vera', 'Vera', 'Carteira', 'casaazul', 2, '#e8c23f', '#2a2021', '8 porto|10 escadaria|11 rancho|13 ferraria|15 porto|17 *', 'fonte'],
  ['mauro', 'Mauro', 'Marinheiro da balsa', 'casaazul', 2, '#50628c', '#3a2a20', '7 cais|12 pensao|13 cais|17 boteco|20 *', 'pier'],
  ['lina', 'Lina', 'Filha da Vera', 'casaazul', 2, '#e58fb0', '#2a2021', '8 escola|12 *|14 patio|16 fonte|18 *', 'patio'],
  ['quim', 'Quim', 'Dono do boteco', 'boteco', 2, '#a03a34', '#2b2320', '10 mercado|12 *|15 boteco', 'banco'],
  ['renato', 'Renato +', 'Doutor', 'casadoutor', 2, '#f6f4ee', '#4b3424', '9 botica|12 pensao|13 botica|16 trilha|18 *', 'mirante'],
  ['cema', 'Dona Cema', 'Benzedeira', 'cema', 2, '#6d8f4e', '#efece6', '7 trilha|9 cema|15 cascata|17 *', 'trilha'],
  ['helena', 'Helena +', 'Professora', 'casaamarela', 2, '#4f77c0', '#6b3a22', '8 escola|13 banco|15 escola|17 escadaria|18 *', 'mirante'],
  ['sonia', 'Sônia', 'Enfermeira', 'casaamarela', 3, '#bfe0e6', '#241d20', '9 botica|13 *|14 botica|17 mercado|18 *', 'fonte'],
  ['dalva', 'Dalva', 'Toca o sino e conta as novidades', 'casarosa', 3, '#7a5aa8', '#e6e2da', '7 capela|10 deque|12 *|14 banco|17 capela|19 *', 'banco'],
  ['nilo', 'Nilo +', 'Violeiro', 'pensao', 3, '#2f8f8a', '#1f1a1a', '10 largo|13 *|15 deque|18 boteco|23 *', 'largo'],
  ['ramiro', 'Ramiro', 'Fotógrafo viajante', 'pensao', 3, '#b59a5c', '#6b625a', '7 mirante|11 arrozal|13 *|15 cascata|18 *', 'mirante'],
  ['bia', 'Bia +', 'Filha do Alcides', 'mercado', 3, '#ef8a4a', '#d79b3a', '9 farol|12 *|14 mercado|17 prainha|19 *', 'prainha'],
  ['gil', 'Gil +', 'Faroleiro e bibliotecário', 'farol', 3, '#5f8f5a', '#7a2f1a', '8 farol|12 prainha|13 farol|18 largo|19 *', 'farol'],
  ['tereza', 'Tereza', 'Costureira', 'armarinho', 3, '#b04a7a', '#b8b2a8', '8 deque|10 armarinho|17 capela|19 *', 'fonte'],
  ['alice', 'Alice +', 'Desenha roupas', 'armarinho', 3, '#78c0b8', '#2a1c2a', '10 armarinho|13 fonte|15 armarinho|17 largo|19 *', 'deque'],
  ['ines', 'Inês', 'Moleira', 'moinho', 3, '#cfa24a', '#4a3a30', '8 moinho|12 forja|13 moinho|17 mercado|18 *', 'deque'],
  ['zito', 'Zito', 'Moleiro e tocador de sanfona', 'moinho', 3, '#8f3f3a', '#3a302a', '8 moinho|16 pier|18 boteco|22 *', 'largo'],
  ['ulisses', 'Ulisses', 'Ermitão', 'ulisses', 3, '#7d7a5a', '#d8d4ca', '9 cascata|12 *|16 bica|19 *', 'mirante'],
  ['caio', 'Caio +', 'Oleiro: faz telha e tijolo', 'olaria', 4, '#c8963a', '#c08a3a', '7 forja|9 olaria|14 raia|17 boteco|20 *', 'cascata'],
  ['jonas', 'Jonas +', 'Canoeiro, filho do Chico', 'pescador', 4, '#e9e4d4', '#33241c', '6 pier|10 cais|12 *|14 prainha|18 boteco|21 *', 'prainha'],
];

export const FESTAS = [
  ['Primavera', 1, 'Lavagem da ladeira', 'ladeira'], ['Primavera', 13, 'Dia da troca de sementes', 'palafitas'], ['Primavera', 24, 'Florada do café', 'cafe'],
  ['Verão', 4, 'Procissão das canoas', 'lagoa'], ['Verão', 15, 'Corrida de canoa', 'lagoa'], ['Verão', 26, 'Noite do farol', 'barra'],
  ['Outono', 7, 'Corrida na raia', 'campo'], ['Outono', 16, 'Feira da colheita', 'lagoa'], ['Outono', 25, 'Concurso de bichos', 'campo'],
  ['Inverno', 10, 'Festa junina na ilha', 'lagoa'], ['Inverno', 19, 'Festival de pipas', 'campo'], ['Inverno', 27, 'Noite das lanternas na água', 'lagoa'],
];
export const ETAPAS = ['Começo', 'A vila acorda', 'Vila animada', 'Vila cheia'];
