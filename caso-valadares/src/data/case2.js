// Capítulo 2 — O Homem com V. Em construção: lugares, objetos e o relógio. O roteiro inteiro está em historia/.
// Mesmo formato do capítulo 1, com três coisas a mais:
//   clock  a hora em que Íris chega e as camas em que ela pode descansar
//   when   onde cada pessoa está de noite e de dia: [cômodo, x, z, direção, pose]; null = onde o cenário a pôs; [] = fora de vista
//   shut   portas que não abrem: um texto, ou [abre às, fecha às, texto fora de hora]
const P = (name, role, hello, again) => ({ name, role, hello, again, closed: again, ask: [], react: {}, other: [['neutral', 'E isso é meu?']] });
export const CASE = {
  id: 'cap2', chapter: 'Capítulo 2', title: 'O Homem com V', start: 'praca', needDeductions: 6, noMap: true, startAt: [.2, 8.6, Math.PI],
  goal: G => !G.rooms.includes('recepcao') ? 'Entre no Grande Hotel Sereno' : !G.rooms.includes('velorio') ? 'Vá ao velório de V. Valadares' : 'Descubra quem era V. Valadares',
  intro: [
    'Sereno do Mato Dentro, serra de Minas, 13 de junho de 1957. Noite de Santo Antônio, neblina e quentão.',
    'O telegrama não tinha assinatura: “V. Valadares. Velório hoje, 20h. Traga o casaco.”',
    'Você passou um mês procurando esse homem. Ele acaba de facilitar o serviço: não vai mais sair do lugar.',
  ],
  shots: [[[-3.4, 1.5, 9.4], [1.2, 2.2, -4], 46], [[3.6, 2.0, 5.2], [-1.4, 1.6, -2], 44], [[.2, 1.6, 6.2], [.2, 3.0, -6], 46]],
  rooms: { praca: 'Praça da Matriz', recepcao: 'Recepção do hotel', velorio: 'Salão do velório', quarto7: 'Quarto 7', cozinhah: 'Cozinha do hotel', quartoleta: 'Quarto da gerente', cartorio: 'Cartório', capela: 'Capelinha' },

  clock: { start: 20 * 60 + 50, first: 4, day: 13, month: 'junho', beds: { cama7: 'quarto7' }, wake: [-.95, 1.55, 1.7] },
  shut: {
    cartorio: [8, 17, 'Fechado. Na porta: “Abrimos às 8h. Morte não é desculpa para chegar antes.”'],
    capela: [5, 19, 'Trancada. Pela fresta sai cheiro de vela e de cera nova. De manhã alguém abre.'],
    quartoleta: [6, 18, 'Trancado. Na porta, uma plaquinha: “Gerência. Bata duas vezes e desista.” De dia ela trabalha. A porta, menos.'],
  },
  when: {
    noite: { leta: null, tonico: null, jussara: null, vidal: null, anacleto: null, barros: null, fausto: ['praca', -1.9, 2.6, 60, 'stand'] },
    dia: { leta: null, tonico: ['praca', 1.0, -2.2, 25, 'stand'], jussara: ['recepcao', 1.2, 1.3, 200, 'stand'], vidal: ['praca', -2.6, 3.4, 110, 'stand'], anacleto: null, barros: ['cozinhah', 1.95, .70, -95, 'stand'], fausto: ['cartorio', -1.72, -.42, 0, 'stand'] },
  },
  at: { leta: 'recepcao', tonico: 'recepcao', jussara: 'velorio', vidal: 'velorio', anacleto: 'velorio', barros: 'velorio', fausto: 'praca' },
  hours: { // o que Íris pensa quando olha a hora
    noite: ['A cidade inteira está acordada, e metade dela está de luto.', 'Noite de santo. Ninguém tem pressa, muito menos o falecido.', 'Tarde demais para visita, cedo demais para confissão.'],
    dia: ['A fogueira virou cinza. As pessoas, ressaca.', 'De dia a neblina sobe e as mentiras ficam mais nítidas.', 'Hora de repartição. Ou do que passa por isso em Sereno.'],
  },

  looks: {
    // praça
    sanfona: ['Sanfona', 'Uma sanfona só, para a quermesse e para o velório. Quando toca xote, alguém do salão reclama. Quando toca marcha fúnebre, reclamam na praça.'],
    fogueira: ['Fogueira', 'Lenha empilhada em quadrado, como manda Santo Antônio. Dá para sentir o calor daqui. Neste frio, é a pessoa mais simpática da cidade.'],
    mastro: ['Mastro do santo', 'O santo lá em cima, de cabeça para cima. Em Sereno, quem quer marido vira a imagem ao contrário. Hoje ninguém teve coragem, em respeito ao morto.'],
    janela7: ['A janela do quarto 7', 'Luz acesa, cortina de renda. Atrás dela, um chapéu e dois ombros. Para quem está sendo velado no salão, o Seu V. tem ótima postura.'],
    // recepção
    registro: ['Livro de registro', 'Hóspedes desde 1931. O quarto 7 nunca muda de nome: “V. Valadares”, mês a mês, a mesma letra inclinada.'],
    aviso: ['Aviso na parede', 'O hotel comunica o falecimento do hóspede do 7 e a mudança do baile para velório. O preço da entrada foi mantido.'],
    chaves: ['Quadro de chaves', 'Doze ganchos. Onze vazios, por causa da festa. A chave 7 está no lugar, brilhando de nova. As outras têm trinta anos de dedo.'],
    papagaio: ['Excelência', 'O papagaio me olha de lado e decide que eu não valho uma frase. O comedouro está cheio até a borda.'],
    coroa: ['Coroa de flores', '“Ao Seu V., saudades eternas. Os inquilinos.” As saudades vieram com nota fiscal.'],
    // velório
    janelas: ['Janelas do salão', 'Daqui se vê a fogueira inteira. Às 20h40 estavam todos aqui, com o nariz no vidro e as costas para o caixão.'],
    caixao: ['Caixão', 'Madeira boa, alças de bronze. A tampa está meio palmo torta. Quem fecha um caixão com esse capricho todo não erra a tampa.'],
    almofada: ['Almofada de veludo', 'Vazia, com a marca de um peso pequeno e lapidado. Eu conheço essa marca. Já corri um casarão inteiro atrás dela.'],
    retrato: ['Retrato do falecido', 'O pintor caprichou no paletó, no chapéu e na sombra do chapéu. Do rosto, só a sombra.'],
    coroa2: ['Coroa da Prefeitura', '“Ao contribuinte exemplar.” Nunca vi uma fita de luto tão sincera.'], coroa3: ['Coroa sem nome', 'Flor simples, de quintal. É a única que não veio da floricultura, e a única sem cartão.'],
    mesa: ['Mesa do café', 'Pão de queijo, broa e café. Num velório mineiro, o morto é o segundo assunto.'],
    espelho: ['Espelho coberto', 'Pano preto, como manda o costume, para a alma não se perder no reflexo. O pano está ao contrário, com a etiqueta para fora.'],
    partitura: ['Piano', 'Na estante, uma valsa. Por cima, a lápis: “hoje, devagar”.'],
    relogio: ['Relógio parado', 'Pararam o ponteiro na hora da morte, como manda o costume. Por sorte, eu não confio em relógio de parede desde maio.'],
    condolencias: ['Livro de condolências', 'Duas páginas de saudade. “Homem reservado.” “Muito reservado.” “Que reserva!” Ninguém conta uma única conversa.'],
    tabela: ['Tabela da carpideira', 'Choro simples, choro com soluço, desmaio. O desmaio é cobrado à parte e exige colchão.'],
    // cozinha
    fornalha: ['Portinhola do fogão', 'Uma portinhola de ferro ao lado do fogo. Está morna, e tem uma ponta de papel presa na fresta. Papel, em fogão a lenha, só se for para acender. O fogo está aceso desde 1931.', 'Rascunhos de atestado. Gripe, tristeza, engasgo, coração com interrogação, coração. O doutor não encontrou a causa da morte. Ele escolheu.'],
    tabuleiro: ['Tabuleiro de pão de queijo', 'Trinta e cinco lugares, três vazios. Um inspetor de folga deixa rastro.'],
    filtro: ['Filtro de barro', 'Água fresca, com gosto de moringa e de infância. A única coisa desta casa que filtra alguma coisa.'],
    sinetas: ['Quadro de sinetas', 'Doze sinetas, uma por quarto. Onze estão polidas de tanto tocar. A do 7 tem poeira de anos. Hóspede bom é hóspede que não chama.'],
    contas: ['Contas da casa', 'Açougue, lavanderia, chaves. Tudo na mesma letra, e em tudo o mesmo borrão, como se a manga fosse atrás da caneta apagando o caminho.'],
    compotas: ['Prateleira de compotas', 'Goiaba, laranja-da-terra, figo, cidra, e um vidro com etiqueta em branco. Em Minas, até doce guarda segredo.'],
    sacos: ['Sacos de mantimento', 'Cinco sacos de feijão no estrado e, no meio, um lugar vazio com o contorno marcado no pó. Alguém comeu sessenta quilos esta semana. Ou deu outro uso.'],
    // cartório
    balas: ['Pote de balas', 'Balas para os afilhados. Pela quantidade, ele espera a cidade inteira. Pela lista na parede, com razão.'],
    canetas: ['Estojo de canetas', 'Dez canetas em fila, cada uma com sua tinta. Uma para casamento, uma para batizado. A preta de pena fina está mais gasta que as outras.'],
    mataborrao: ['Mata-borrão', 'O mata-borrão guarda tudo ao contrário. Viro a cabeça: “V. Valadares”. E de novo. E de novo. Nove vezes. Ninguém precisa treinar o próprio nome.'],
    lampiao: ['Lampião de leitura', 'Um lampião forte com uma chapa de vidro na frente. Serve para ler papel velho contra a luz. Serve também para copiar o que está embaixo.'],
    prensa: ['Prensa de copiar', 'Ferro fundido, papel úmido, uma volta na roda. O que entra um sai dois. No papel, um carimbo: “Confere com o original”. Ele não diz qual.'],
    livros: ['Livros de registro', 'Todos os nascimentos, terras e brigas de cerca de Sereno, por ano, sem uma falha. Só há um vão na fileira, e o volume que falta está logo ali, aberto no atril.'],
    livro1912: ['Registro de 1912', 'Garimpo do Sereno, 1912. A folha 46 diz “continua na 47”. A seguinte é a 49. No meio, um toquinho de papel, cortado com lâmina e com paciência.'],
    escrituras: ['Quatro escrituras', 'Quatro terrenos vendidos por V. Valadares em dois anos, todos para a mesma companhia. Emoldurados na parede, como quem não tem nada a esconder.'],
    afilhados: ['Parede dos afilhados', 'Faustinho, Fausta, Faustino, Faustolino, Infausto. O homem não batizou uma cidade. Carimbou.'],
    poleiro: ['Poleiro vazio', 'Alpiste fresco no chão e três penas. O papagaio do hotel passa a semana aqui. Imagino o que ele ouve.'],
    cabide: ['Cabide', 'Paletó claro, chapéu claro. Ele se veste para ser visto de longe, e com carinho.'],
    cofre: ['Cofre', 'Cofre de ferro com paninho de renda e vaso de flor em cima. É o cofre mais simpático que já me recusou alguma coisa.'],
    // quarto da gerente
    violetas: ['Vasos de violeta', 'Sete vasos na janela, todos da mesma flor. Quem gosta de flor tem variedade. Quem tem sete iguais está insistindo em alguma coisa.'],
    tricot: ['Cadeira de balanço', 'Um tricô comprido demais para um cachecol e estreito demais para um cobertor. As agulhas estão trocadas de lado. '],
    maquina: ['Máquina de costura', 'Um retalho de lã preta debaixo da agulha. Barra de paletó, tamanho de homem. A gerente não usa paletó. Eu uso, e reconheço uma barra bem feita.'],
    pedestal: ['Pedestal sem dono', 'Pé de madeira, haste de ferro, regulagem de altura. Falta tudo que se põe em cima. No pó do chão, a marca de um segundo pé, do mesmo tamanho.'],
    camaleta: ['Cama da gerente', 'Colcha de retalhos e um fundo bem no meio do colchão. Uma pessoa só, durante muitos anos. Neste hotel, é a cama mais honesta.'],
    codigo: ['Livro de leis', 'Um código pesado, aberto no inventário, com um trecho sublinhado duas vezes. Leitura estranha para antes de dormir. A não ser que a pessoa não esteja com sono.'],
    cartas: ['Maços de cartas', 'Três maços amarrados com fita. Sobrescrito completo, selo nenhum. Quatrocentas e doze cartas para o mesmo irmão, e nem uma foi ao correio.'],
    balanca: ['Balança de precisão', 'Balança de ourives, com pesos em quilate. Serve para diamante. Para farinha, a cozinha tem outra.'],
    agrimensor: ['Planta do terreno', 'Alguém mediu o quintal do hotel para um dono novo. No meio da planta, à mão, por cima: “E a minha horta?” É a pergunta mais brava que já vi em letra tão calma.'],
    oratorio: ['Oratório', 'Um oratório de duas portinhas, pintado de azul e vermelho. Está fechado. Nesta cidade, até santo tem hora de atender.', 'Não tem santo. Tem dois pequenos de gravata, abraçados. Eu já vi esta fotografia, na adega de um casarão. Na outra cópia, a legenda era diferente.'],
    botas: ['Botas de garimpo', 'Botas de garimpo número trinta e quatro, com o cascalho ainda na sola. Pequenas demais para as histórias que contam do homem.'],
    // capelinha
    teto: ['Céu pintado', 'O forro é um céu de tábua, com anjos de todos os humores. Um deles pisca. O pintor morava aqui, claramente.'],
    altar: ['Altar', 'Ouro nas colunas, renda na mesa, flor trocada hoje cedo. Santo Antônio no meio, como manda a data. À direita, uma ausência.'],
    nicho: ['Nicho vazio', 'No pó, a marca de uma base de oito lados. O santo saiu há pouco, pela porta, e deixou um bilhete. Eu conheço poucos ladrões que pedem licença.'],
    velas: ['Veleiro', 'Vinte e uma velas, todas acesas esta manhã, todas da mesma altura quando novas. Uma pessoa só acendeu tudo isto. É muita promessa ou muita culpa.'],
    exvotos: ['Sala dos milagres', 'Pernas de cera, tabuinhas pintadas, maridos pedidos e devolvidos. Uma delas: “O barranco caiu. Eu, não. V. V., 1912.” Então alguém esteve lá. E teve medo.'],
    confessionario: ['Confessionário', 'Cortina de veludo, cheiro de madeira e, juro, de queijo. A cortina do meio está puxada até o canto.', 'Três pães de queijo a menos na cozinha, um prato com farelo aqui dentro. O inspetor encontrou o único lugar da cidade onde comer escondido já vem com perdão.'],
    lapide: ['Lápide', 'Encomenda da casa. O nome está pronto, o mês está pronto, e depois só “Aqui”. O marmorista está esperando alguém resolver o resto da frase.'],
    sino: ['Corda do sino', 'Um puxão chama a cidade inteira. Vou guardar para quando eu tiver alguma coisa para dizer.'],
    esmolas: ['Caixa de esmolas', 'Para as almas e para o telhado. Pelas goteiras, as almas estão ganhando.'],
    // quarto 7
    cortina7: ['Porta da sacada', 'Cortina de renda até o chão. Do outro lado, a praça. Do lado de cá, uma sombra de chapéu que não se mexe nem para respirar.', 'Boa noite, Seu V. Paletó de lã, chapéu de feltro, colarinho engomado. E, por dentro, um manequim de costura. Há trinta anos a cidade tira o chapéu para um cabide.'],
    cama7: ['Cama do quarto 7', 'A colcha está esticada como couro de tambor, e o colchão não tem marca de corpo. Se eu deitar, vou ser a primeira.'],
    sapatos: ['Sapatos', 'Um par de sapatos pretos, engraxados com carinho. Viro um deles: a sola está lisa e clara. Nunca pisaram na rua.'],
    gaveta7: ['Criado-mudo', 'Um livro, um copo d’água sem marca de boca e uma gaveta.', 'Um lenço antigo, lavado muitas vezes. No canto, uma violeta bordada à mão. É a única coisa usada deste quarto.'],
    escrivaninha: ['Escrivaninha', 'Recibos em pilhas, amarrados por ano. Todos com a mesma assinatura e o mesmo borrão de tinta. E um rol de roupa: sete camisas limpas, mandadas lavar assim mesmo.'],
    armario7: ['Guarda-roupa', 'Um guarda-roupa de duas portas. Pelas frestas sai cheiro de naftalina.', 'Sete paletós iguais, sete gravatas iguais, três chapéus iguais. Homem de hábitos. Ou alguém comprou tudo no mesmo dia.'],
    lavatorio: ['Lavatório', 'Pincel seco, navalha com o fio de fábrica e um sabonete com o nome ainda em relevo. O Seu V. fazia a barba por correspondência.'],
    xadrez: ['Partida de xadrez', 'Uma partida pela metade, e bem jogada dos dois lados. Só a cadeira das brancas tem o veludo gasto.'],
    radio7: ['Rádio', 'O rádio está virado para a porta, encostado na madeira. Quem ouve rádio de costas para o quarto? Alguém que quer ser ouvido do corredor.'],
    bandeja7: ['Bandeja do jantar', 'Prato limpo, talher cruzado e um bilhete: “Estava ótimo. Obrigado. V.” O defunto jantou bem. E lavou o prato.'],
    mapa7: ['Mapa do garimpo', '“Garimpo do Sereno, 1912.” Quatro lotes pintados à mão. Quem desenhou andou por ali: até as pedras do rio têm nome.'],
    minerais: ['Pedras e bateia', 'Cristal, topázio, turmalina, e uma bateia de cobre gasta no fundo. As coisas de garimpo são as únicas com história neste quarto.'],
  },

  people: {
    leta: P('Dona Leta', 'A gerente do hotel', [['neutral', 'O hotel está lotado. Santo Antônio.'], ['iris', 'Eu vim pelo velório.'], ['neutral', 'Então é a detetive. Sobrou um quarto, o 7. O hóspede não vai reclamar.'], ['iris', 'O 7 não era o dele?'], ['suspicious', 'Era. Troquei o lençol. Café das seis às nove.']], ['Fale rápido. Tenho doze quartos e um defunto.', 'Se é toalha, está no corredor. Se é pergunta, também.']),
    tonico: P('Tonico', 'O porteiro', [['happy', 'A senhora conheceu o Seu V.? Eu conheci. Conversava muito comigo, ele.'], ['iris', 'Sobre o quê?'], ['nervous', 'Ah, sobre… reservas. Era muito reservado.']], ['Quer ajuda com a mala? A senhora não tem mala. Eu ajudo mesmo assim.', 'Boa hora! Qualquer hora é boa. Eu fico aqui em todas.']),
    jussara: P('Jussara', 'A carpideira', [['sad', 'Ai, que homem! Que homem bom!'], ['iris', 'A senhora o conhecia?'], ['neutral', 'Desde as três da tarde, meu bem. Até a meia-noite é bandeira um.']], ['Fala baixo, que eu estou entre dois soluços.', 'Desmaio só com hora marcada.']),
    vidal: P('Vidal', 'O joalheiro', [['nervous', 'Perdão. Eu esbarrei na senhora?'], ['iris', 'Eu é que cheguei perto.'], ['nervous', 'Perdão mesmo assim. Vidal, joias e consertos. Já trocamos… correspondência, creio.']], ['Perdão, a senhora falou comigo?', 'Estou procurando um lugar onde eu não atrapalhe. Ainda não achei.']),
    anacleto: P('Dr. Anacleto', 'O médico', [['nervous', 'A senhora está pálida. Ou sou eu? Alguém aqui está pálido.'], ['iris', 'O senhor assinou o atestado?'], ['nervous', 'Coração. Foi o coração. É quase sempre o coração, não é?']], ['Não chegue tão perto, pode ser gripe. Sua ou minha.', 'Estou com um sopro. Não sei onde, mas estou.']),
    barros: P('Inspetor Barros', 'De folga', [['happy', 'Detetive! Que coincidência! Eu vim pela quermesse.'], ['iris', 'O senhor está com os olhos vermelhos, inspetor.'], ['sad', 'É a fumaça. E a carpideira. Ela é muito boa.']], ['Hoje eu não sou polícia, sou turista. Provou a broa?', 'Um homem tão bom, detetive. Não o conheci, mas a gente sente.']),
    fausto: P('Fausto Leme', 'O tabelião', [['happy', 'A famosa Dona Íris! Fausto Leme, cartório de notas, e padrinho de metade desta praça.'], ['iris', 'E a outra metade?'], ['happy', 'Afilhados do meu pai. Em que posso ajudar? Se for papel, é comigo. Se for santo, é ali no mastro.']], ['Sempre às ordens! Caneta azul ou preta?', 'A senhora ainda está de pé? Sente, tome um quentão. O luto é longo.']),
  },
  tips: ['A neblina de Sereno chega às seis e só paga a conta de manhã.', 'O relógio do velório parou por respeito. O seu, não.', 'Papagaio não mente. Repete.'],
  clues: {}, notes: {}, details: {}, deductions: {}, life: [], ears: [], duets: [], steps: {}, dark: {}, night: {},
  chatter: { velorio: [[['jussara', 'Ai, que homem! …Que horas são?'], ['anacleto', 'Não olhe o pulso, que eu fico nervoso.']]], recepcao: [[['tonico', 'Dona Leta, o defunto pediu café?'], ['leta', 'Tonico, vá varrer.']]] },
};
