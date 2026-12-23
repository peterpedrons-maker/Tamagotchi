// Capítulo 1 — A Estrela de Minas. TODA a história mora neste arquivo: dá para mudar falas, pistas,
// deduções e até o culpado sem tocar no motor do jogo.
//
// Uma fala é [humor, texto] ou uma conversa: [[humor, texto], ['iris', texto], [humor, texto]...].
// No fim de uma reação pode vir { note } ou { clue }: o que Íris ganha com ela.
// Uma pergunta com `need` só aparece quando Íris já tem aquela pista, fala ou conclusão.
export const CASE = {
  id: 'cap1', chapter: 'Capítulo 1', title: 'A Estrela de Minas', start: 'fachada', needDeductions: 6,
  intro: [
    'Casarão Valadares, interior de Minas, maio de 1957. Chove como se a chuva tivesse sido convidada.',
    'Na festa de setenta anos, o Dr. Augusto Valadares faltou ao próprio bolo. Foi achado na biblioteca, num sono que nem trovão resolve.',
    'O cofre atrás do retrato estava aberto. E a Estrela de Minas, o diamante da família, não estava em lugar nenhum.',
    'O Inspetor Barros, que tinha ido pelo bolo, telefonou para você. Os convidados foram revistados e mandados para casa. Sobrou a família.',
  ],
  rooms: { hall: 'Hall de entrada', biblioteca: 'Biblioteca', salao: 'Salão de festas', jantar: 'Sala de jantar', lavabo: 'Lavabo', corredor: 'Corredor de cima', banheiro: 'Banheiro', adega: 'Adega', cozinha: 'Cozinha', jardim: 'Jardim de inverno', quarto: 'Quarto de Dona Celeste', fachada: 'Jardim da frente' },

  // ---- pistas: after = o que se descobre depois de mexer no objeto ----
  // como cada prova é guardada: foto (local), papel ou objeto; `form` = [antes, depois] de mexer
  kit: {
    photos: ['augusto', 'bandeja', 'relogio', 'quadro'], papers: ['carta', 'metade', 'bloco', 'nota', 'vale', 'foto', 'mata', 'gaveta'], things: ['xicara', 'gravata', 'brinco', 'luvas', 'joias', 'sonifero', 'vaso'], late: ['vaso', 'gaveta'],
    form: { augusto: ['f_augusto'], bandeja: ['f_bandeja'], relogio: ['f_relogio', 'f_relogio2'], quadro: ['f_quadro', 'f_quadro2'], vaso: ['f_vaso', 'joia'], gaveta: ['f_gaveta', 'recibo'] }, thumb: { joias: ['joias', 'joias2'], sonifero: ['sonifero', 'sonifero2'] },
  },
  finale: { room: 'biblioteca', at: [.6, 2.2, Math.PI], end: [[2.6, 1.75, 2.7], [-1.0, 1.0, .9], 46], other: ['barros', 'lia'] }, ask: 'Converse com a família e mostre as provas que encontrar.',
  clues: {
    augusto: { room: 'biblioteca', title: 'Dr. Augusto, dormindo', text: 'Pulso calmo, ronco de barítono, bigode com cheiro de camomila. Setenta anos hoje, e passou metade da festa assim.' },
    xicara: { room: 'biblioteca', title: 'Xícara derrubada', text: 'Chá de camomila, já frio. No pires, uns grãozinhos brancos que não chegaram a derreter.' },
    carta: { room: 'biblioteca', title: 'Meia carta', text: '“Caro Dr. Augusto, o museu me pede o laudo para segunda-feira. Não posso assinar, pois a Estrela de Minas é…” O resto foi rasgado. Lacre vermelho com a letra V.' },
    relogio: { room: 'biblioteca', title: 'Relógio parado', text: 'O relógio de pêndulo marca 22h15 e não anda mais. A portinhola de vidro está só encostada.', after: 'O pêndulo foi preso, e há marcas de dedos finos nos ponteiros. Este relógio não parou: foi parado.' },
    quadro: { room: 'biblioteca', title: 'Retrato torto', text: 'O patriarca está torto na parede. Numa casa em que alguém passa os guardanapos a ferro, isso chama a atenção.', after: 'Atrás dele, o cofre, aberto e vazio. Fechadura inteira, sem um arranhão. Quem abriu sabia a combinação.' },
    brinco: { room: 'biblioteca', title: 'Brinco de pérola', text: 'Uma pérola com fecho de ouro, caída no chão, bem embaixo do cofre. O gancho está torto.' },
    foto: { room: 'salao', title: 'Foto do brinde', text: 'Embaixo, a letra de Lia: “Brinde da vovó, 22h15!” Dona Celeste ergue a taça, com Otávio colado nela. Falta um brinco.' },
    vale: { room: 'salao', title: 'Vale no guardanapo', text: '“Devo ao Sr. Nogueira doze contos. Pago até sexta. Otávio Valadares.” Doze contos. Isso não é conta de bar.' },
    bloco: { room: 'hall', title: 'Bloco do telefone', text: 'O recado foi arrancado, mas o lápis marcou a folha de baixo: “22h05, Nogueira. Até sexta!!!” Três exclamações. Não era um convite para jantar.' },
    bandeja: { room: 'cozinha', title: 'Bandeja do chá', text: 'O bule de camomila está limpo por dentro. Seja o que for aquele pó, não saiu daqui.' },
    nota: { room: 'cozinha', title: 'Nota de entrega', text: '“Armazém São José: 3 caixas de tomate e 1 barra de gelo. Entregue às 21h35. Recebido por: Severino.”' },
    mata: { room: 'jantar', title: 'Mata-borrão', text: 'No aparador, entre os cartões da mesa. A folha bebeu tinta duas vezes: uns nomes fortes por cima e, por baixo, já pálidas, umas linhas compridas e ao contrário.' },
    gravata: { room: 'banheiro', title: 'Gravata de reserva', text: 'Vinho, com listras douradas, pendurada ao lado do espelho. Passada, engomada e cheirando a ferro quente. Está esperando alguém desde a tarde.' },
    pratinho: { room: 'biblioteca', title: 'Pratinho de bolo', text: 'Porcelana da festa, farelo fresco e um garfo lambido, no chão ao lado da poltrona. Antes do apagão, isto não estava aqui. O inspetor jura que não foi ele. Jura até demais.', dark: true },
    vaso: { room: 'jardim', title: 'Orquídea recém-plantada', item: 'Pedra enterrada', text: 'A terra deste vaso está fofa e escura. A dos outros está seca, e cada um tem uma etiqueta com a data da próxima troca.', after: 'A Estrela de Minas! Só que há uma bolhinha de ar bem no meio. Diamante não tem bolha. Isto é vidro.' },
    luvas: { room: 'jardim', title: 'Luvas de jardim', text: 'Luvas pequenas, com um “C” bordado no punho. Há terra ainda úmida nas pontas dos dedos.' },
    joias: { room: 'quarto', title: 'Caixa de joias', text: 'Uma caixinha de nogueira com um cartão: “Para minha Celeste, com fecho de ouro desta vez. Seu Augusto.” Está destrancada.', after: 'Um colar e um único brinco de pérola, com fecho de ouro. O lugar do par está vazio.' },
    sonifero: { room: 'quarto', title: 'Latinha de sonífero', text: '“Pó Bom Sono. Uma dose ao deitar.” A tampa é de encaixe. Leve demais para uma lata nova.', after: 'Pó branco, de grãos miúdos. Faltam umas quatro doses. A receita está no nome de Celeste Valadares.' },
    gaveta: { room: 'quarto', title: 'Gaveta da escrivaninha', item: 'Recibo de 1948', text: 'A gaveta do meio está emperrada, como se alguém a fechasse sempre às pressas.', after: 'Um recibo de 1948: “Gema Estrela de Minas. Entregue réplica em vidro. Vendedora: C. V. Comprador: V. Valadares.” Quem é V. Valadares?' },
    metade: { room: 'hall', title: 'A outra metade da carta', text: '“…de vidro, como já lhe disse uma vez. Desta vez, terei de dizer também ao museu. Sinto muito. Vidal, joalheiro.”', hidden: true },
  },

  // ---- detalhes para achar girando o item na mão: at = ponto do objeto (tools/items.py) ou uv = lugar no papel (back = verso);
  // po = só aparece com o pó de digitais; open = só com a tampa aberta ----
  details: {
    augusto: [{ key: 'oculos', uv: [.50, .33], title: 'Bem acomodado', text: 'Óculos retos, costas apoiadas, mãos descansando. Quem é derrubado pelo sono costuma cair de qualquer jeito. Ele parece ter escolhido a poltrona.' }],
    xicara: [
      { key: 'graos', title: 'Grãos no pires', text: 'Miúdos, brancos e sem cheiro. Açúcar já teria derretido no chá quente.' },
      { key: 'fundo', title: 'Marca da porcelana', text: '“Serra Azul, Minas, 1909.” O ano do casamento. É a xícara de estimação do doutor, e a casa inteira sabe disso.' },
      { key: 'digital', po: true, title: 'Digital na xícara', text: 'Um polegar largo, com uma cicatriz em meia-lua. É a única digital da louça: Severino serve de luvas.' }],
    carta: [
      { key: 'lacre', uv: [.78, .76], title: 'Lacre com um V', text: 'Cera de primeira, sinete antigo. Numa casa cheia de Valadares, um V não ajuda muito.' },
      { key: 'rasgo', uv: [.45, .965], title: 'Rasgo recente', text: 'As fibras ainda estão claras. A carta foi rasgada hoje, num gesto só, por alguém com pressa ou com raiva.' },
      { key: 'verso', uv: [.40, .42], back: true, title: 'Anotação a lápis', text: '“Outra vez isto? A. V.” A letra é do doutor. Não parece susto. Parece cansaço.' }],
    relogio: [{ key: 'hora', uv: [.52, .30], title: 'Ponteiros', text: 'O das horas está um fio fora do lugar para 22h15. Alguém empurrou só o dos minutos, e torceu para ninguém reparar.' }],
    quadro: [{ key: 'moldura', uv: [.20, .50], title: 'Moldura', text: 'Há um risco fresco e um fiapo de ouro na madeira, na altura de uma orelha. Alguém empurrou este quadro com o corpo inteiro.' }],
    brinco: [
      { key: 'gancho', title: 'Gancho torto', text: 'Ouro novo, macio, puxado para fora. Enganchou em alguma coisa, e a dona nem sentiu.' },
      { key: 'violeta', title: 'Florzinha no fecho', text: 'Cinco pétalas esmaltadas de azul: uma violeta. Joia feita sob encomenda, para uma pessoa só.' }],
    foto: [
      { key: 'pose', uv: [.50, .36], title: 'Sorriso ensaiado', text: 'O sorriso é de festa. Os olhos, não: estão fixos na câmera, como quem confere se ela está mesmo funcionando.' },
      { key: 'verso', uv: [.42, .56], back: true, title: 'Verso da foto', text: '“Revelada às 22h20. 1 brinco só?” Lia reparou. E não contou para ninguém.' }],
    vale: [
      { key: 'mancha', uv: [.83, .66], title: 'Marca de taça', text: 'Um círculo de champanhe por cima da tinta. O negócio foi fechado em plena festa.' },
      { key: 'verso', uv: [.45, .60], back: true, title: 'Contas no verso', text: '“2 a bola, 6 mil bolas (!!)”, “pedir ao papai? não”, “pedir à Lia? pior”. Bolas? Que jogo é esse?' }],
    bloco: [
      { key: 'lapis', title: 'Lápis mordido', text: 'Marcas de dente fundas e recentes. Quem falou ao telefone não estava se divertindo.' },
      { key: 'recado', uv: [.50, .42], title: 'Letra afundada', text: 'Escrito com força, em pé, com o fone preso no ombro. “22h05” está sublinhado duas vezes.' },
      { key: 'verso', uv: [.45, .36], back: true, title: 'Lista de telefones', text: '“Nogueira Máquinas, 22.” Um agiota com nome de oficina? E, mais embaixo: “Padaria: não atender!”' }],
    bandeja: [{ key: 'bule', uv: [.55, .33], title: 'Bule', text: 'Tampa seca, bico limpo, nem um grão. O chá saiu daqui inocente.' }],
    nota: [
      { key: 'hora', uv: [.48, .55], title: 'Hora da entrega', text: '21h35. Conferir, assinar e carregar uma barra de gelo leva uns cinco minutos. Nesse tempo, a cozinha ficou sozinha.' },
      { key: 'verso', uv: [.45, .44], back: true, title: 'Manchas de água', text: 'O gelo pingou no papel enquanto Severino assinava. A nota é verdadeira, e molhada.' }],
    mata: [
      { key: 'nomes', uv: [.76, .36], title: 'Os nomes por cima', text: '“Vidal, Nogueira, Dr. Paiva, D. Amélia”: os cartões da mesa, escritos às seis da tarde. Estão por cima das outras linhas. O que está embaixo secou antes.' },
      { key: 'verso', uv: [.42, .42], back: true, title: 'A carta que a folha bebeu', text: 'Pelo avesso, as letras se endireitam: “Senhor Diretor do Museu, lamento informar que a Estrela foi furtada na noite de 11 de maio. Peço que não se incomode em vir.” Muito educado. E muito adiantado.' }],
    gravata: [
      { key: 'alfinete', title: 'Dois alfinetes', text: 'Os alfinetes de passar ainda estão no lugar. Ninguém experimentou esta gravata, nem por educação.' },
      { key: 'etiqueta', title: 'Bilhete no avesso', text: '“Para hoje. Passada às 16h. Severino.” Preso com o carinho de quem já sabe que não vai adiantar.' },
      { key: 'dobra', title: 'Ponta engomada', text: 'Lisa, sem uma ruga. Gravata que passa por um pescoço, mesmo que seja por um minuto, nunca mais fica assim.' }],
    pratinho: [
      { key: 'migalhas', title: 'Migalhas', text: 'Ainda úmidas. Quem comeu foi no escuro, com pressa, e não deixou nem a cobertura.' },
      { key: 'garfo', title: 'Garfo da sala de jantar', text: 'É dos garfos novos, de prata. O faqueiro da festa era outro. Alguém conhece bem as gavetas desta casa.' },
      { key: 'digital', po: true, title: 'Digital no cabo', text: 'Um polegar largo, com uma cicatriz em meia-lua. No escuro, ninguém lembra de limpar o garfo.' }],
    vaso: [
      { key: 'bolha', title: 'Bolhinha de ar', text: 'Presa bem no meio da pedra. Diamante nasce debaixo da terra; bolha nasce em forno de vidraceiro.' },
      { key: 'aresta', title: 'Quina riscada', text: 'Uma das quinas está gasta, com um risquinho prateado, como tinta de espelho. Alguém já testou esta pedra. Faz tempo.' }],
    luvas: [
      { key: 'mono', title: 'Um C bordado', text: 'Fio dourado, ponto caprichado. Bordado de presente, não de loja.' },
      { key: 'terra', title: 'Terra nas pontas', text: 'Escura, úmida e com fiapos de raiz. É terra de vaso, não de canteiro.' },
      { key: 'forro', title: 'Costas esticadas', text: 'O tecido está repuxado e marcado pelos nós dos dedos. As luvas são pequenas. A última mão que entrou aqui, não.' }],
    joias: [
      { key: 'fundo', title: 'Etiqueta da joalheria', text: '“Vidal, joalheiro. Par nº 57, com violeta.” Vidal. Mais um V nesta história.' },
      { key: 'par', open: true, title: 'O lugar vazio', text: 'Dois encaixes no veludo, e só um ocupado. O outro ainda está fundo: o par saiu daqui hoje.' },
      { key: 'digital', po: true, lid: true, title: 'Digitais na tampa', text: 'Uma mão pequena, muitas vezes. E, por baixo do laço, um polegar largo com uma cicatriz em meia-lua: o de quem embrulhou o presente.' }],
    sonifero: [
      { key: 'fundo', title: 'Etiqueta da farmácia', text: 'Trinta doses, compradas em 6 de maio, segunda-feira. Era para estar quase cheia.' },
      { key: 'nivel', open: true, title: 'Nível do pó', text: 'A beirada está toda respingada. Quem toma todo dia não faz essa bagunça. Quem nunca usou, faz.' },
      { key: 'digital', po: true, lid: true, title: 'Digitais na lata', text: 'Uma mão pequena, de sempre. E, bem na borda da tampa, um polegar largo, com uma cicatriz em meia-lua.' }],
    gaveta: [
      { key: 'comprador', uv: [.60, .80], title: 'V. Valadares', text: 'Assinatura firme, sem pressa. Quem assinou assim já tinha usado esse nome outras vezes.' },
      { key: 'verso', uv: [.50, .45], back: true, title: 'Carimbo do banco', text: '“Hipoteca quitada, 4 de novembro de 1948.” Um dia depois da venda. A pedra virou telhado.' }],
    metade: [
      { key: 'vidal', uv: [.50, .66], title: 'Assinatura', text: '“Vidal, joalheiro.” Então o V do lacre é dele.' },
      { key: 'verso', uv: [.45, .52], back: true, title: 'Rascunho de manchete', text: '“Escândalo no casarão?”, riscado. “Forte demais.” Lia começou a escrever a notícia e não conseguiu.' }],
  },

  // ---- falas importantes: viram bilhetes no casaco ----
  notes: {
    n_hall: { who: 'lia', title: 'Lia e o corredor', text: 'Quem passou pelo hall: o avô subiu para trocar a gravata e desceu com a mesma; Severino levou a bandeja às 21h40; o avô foi “ver a chuva” no jardim às 21h45; a avó voltou da cozinha com um copo d’água.' },
    n_lia: { who: 'lia', title: 'Lia e o relógio', text: 'Ouviu o relógio da biblioteca bater às dez. Às 22h15, na hora do brinde, ele não bateu.' },
    n_brinde: { who: 'celeste', title: 'Celeste e o brinde', text: 'Diz que às 22h15 em ponto estava no salão, propondo o brinde. Repete a hora sem que ninguém pergunte.' },
    n_puxao: { who: 'otavio', title: 'Otávio e o brinde', text: 'O brinde não estava no programa. Às 22h10 a mãe apareceu pálida, puxou o filho pelo braço e exigiu uma foto.' },
    n_fone: { who: 'otavio', title: 'Otávio ao telefone', text: 'Às 22h05, do telefone do hall, viu a porta da biblioteca se fechar e sentiu perfume de violeta.' },
    n_porta: { who: 'severino', title: 'Severino e a xícara', text: 'Deixou a xícara servida e sozinha por cinco minutos, às 21h35. Na volta, Dona Celeste saía da cozinha com um copo d’água.' },
    n_cofre: { who: 'severino', title: 'Severino e o cofre', text: 'Só o doutor e Dona Celeste sabem a combinação.' },
    n_vazio: { who: 'celeste', title: 'Celeste e o cofre', text: 'Pega na mentira, admitiu: às 22h05 esteve na biblioteca. Jura que o cofre já estava aberto, e já estava vazio.' },
    n_mentira: { who: 'lia', title: 'Lia e o brinco', text: 'Pega na mentira, admitiu: na hora da foto, viu que faltava um brinco na avó. Resolveu não perguntar.' },
    n_bonde: { who: 'severino', title: 'Severino e a cozinha vazia', text: 'Pego na mentira, admitiu: não ficou ao lado do chá. Entre 21h35 e 21h40, qualquer pessoa da casa podia passar pela cozinha.' },
    n_escuta: { who: 'severino', title: 'Atrás da porta do jardim', text: 'Severino aconselhou Dona Celeste a contar onde esteve. Ela mudou de assunto. Ele também sabe do brinco.' },
    n_ronco: { who: 'barros', title: 'Atrás da porta da biblioteca', text: 'Barros perguntou se guardavam bolo para o doutor. O ronco parou. Quando ele disse que não, voltou.' },
    n_sapato: { who: 'severino', title: 'Severino e os sapatos', text: 'Encontrou o doutor dormindo com terra nos sapatos. Achou indigno e limpou.' },
  },

  // ---- deduções: qualquer par listado em `pairs` serve; need = detalhes que precisam ter sido vistos antes ----
  deductions: {
    hora: { title: 'O relógio foi parado', pairs: [['relogio', 'n_lia']], text: 'Às dez ele bateu; às 22h15, não. Alguém o prendeu nesse meio-tempo e empurrou os ponteiros para a frente. Queria que o crime tivesse hora marcada.' },
    carta: { title: 'Notícia velha', pairs: [['carta', 'metade']], text: 'As metades se encaixam: a Estrela do cofre era de vidro. E não era novidade para o doutor, que já tinha sido avisado uma vez. Na segunda-feira, o museu também saberia.' },
    vidro: { title: 'Nove anos de vidro', pairs: [['gaveta', 'vaso'], ['gaveta', 'metade'], ['gaveta', 'carta']], text: 'Dona Celeste vendeu a pedra em 1948 para salvar a casa, e pôs uma cópia no lugar. O que sumiu hoje não valia nada. A não ser para quem guardava o segredo.' },
    presenca: { title: 'Ela passou por lá', pairs: [['brinco', 'foto'], ['foto', 'joias'], ['brinco', 'joias'], ['brinco', 'n_fone'], ['quadro', 'brinco']], text: 'O brinco caiu na biblioteca antes do brinde. Dona Celeste esteve lá e mentiu sobre isso. Falta saber se ela esvaziou o cofre ou se já o encontrou vazio.' },
    alibi: { title: 'Um álibi emprestado', pairs: [['relogio', 'n_puxao'], ['foto', 'n_puxao'], ['n_brinde', 'n_puxao']], text: 'O brinde foi inventado às pressas, na mesma hora marcada no relógio, e com Otávio agarrado pelo braço. O álibi não era para ela. Uma mãe só faz isso quando acha que o filho precisa.' },
    sorvete: { title: 'O vício de Otávio', pairs: [['vale', 'bloco']], text: 'Nogueira não é agiota: vende máquinas. Seis mil bolas a dois cruzeiros cada… Otávio não está jogando. Está comprando uma máquina de sorvete, escondido, e morre de vergonha de trabalhar.' },
    sono: { title: 'Da latinha para a xícara', pairs: [['xicara', 'sonifero'], ['augusto', 'sonifero'], ['bandeja', 'sonifero']], text: 'O pó do pires é o do quarto de Dona Celeste. Como o bule está limpo, ele foi posto direto na xícara. Alguém subiu, pegou a lata e voltou.' },
    polegar: { title: 'O polegar com cicatriz', pairs: [['sonifero', 'joias'], ['xicara', 'joias']], need: { sonifero: 'digital', xicara: 'digital', joias: 'digital' }, text: 'A mesma meia-lua em dois lugares. Quem embrulhou o presente de Dona Celeste foi o Dr. Augusto. Então esse polegar é dele, inclusive onde não devia estar.' },
    terra: { title: 'A luva não serve', pairs: [['vaso', 'luvas']], need: { luvas: 'forro' }, text: 'Quem enterrou a pedra usou as luvas de Dona Celeste, mas tinha a mão grande demais para elas. Não foi a dona. Foi alguém que queria sujar pouco e entendia menos ainda de orquídeas.' },
    antes: { title: 'Um furto com hora marcada', pairs: [['mata', 'quadro'], ['mata', 'carta'], ['mata', 'metade']], need: { mata: 'verso' }, text: 'Alguém contou ao museu que a Estrela tinha sido furtada, e contou antes das seis da tarde. Nenhum ladrão entrou nesta casa. Alguém aqui dentro já sabia que o cofre ia amanhecer vazio, e ainda pediu desculpas pelo incômodo.' },
    troca: { title: 'A gravata que ficou', pairs: [['gravata', 'n_hall']], text: 'O doutor subiu para trocar de gravata e nem tocou na outra. Ninguém sobe uma escada daquelas aos setenta anos para mudar de ideia. Ele foi fazer alguma coisa lá em cima, e a gravata foi a desculpa.' },
    acordado: { title: 'Um sono muito atento', pairs: [['pratinho', 'n_ronco'], ['pratinho', 'augusto'], ['pratinho', 'xicara'], ['pratinho', 'joias'], ['augusto', 'n_ronco']], need: { pratinho: 'digital' }, text: 'Quem dorme de verdade não para de roncar quando falam de bolo, e muito menos levanta no escuro para buscar uma fatia. O remédio já passou faz tempo. Alguém prefere que a casa inteira pense que não.' },
    passeio: { title: 'Um passeio na chuva', pairs: [['n_hall', 'vaso'], ['n_hall', 'luvas'], ['n_sapato', 'vaso'], ['n_sapato', 'luvas'], ['n_hall', 'n_sapato']], text: 'Antes de dormir, o Dr. Augusto esteve no jardim de inverno. Todo mundo viu ou soube, e ninguém achou que valia a pena contar. Afinal, ele é a vítima.' },
  },

  people: {
    lia: { name: 'Lia', role: 'A neta jornalista',
      hello: [['happy', 'Detetive Íris! Lia Valadares, Diário de Minas. Uma palavrinha para os leitores?'], ['iris', 'Boa noite.'], ['happy', '“Detetive evita comentar o caso.” Perfeito. Já tenho o segundo parágrafo.']],
      hurt: [['suspicious', 'Isso é tudo? Detetive, no jornal a gente confere antes de acusar.'], ['neutral', 'Vou escrever o horóscopo. Volte quando tiver fonte.']], closed: ['Estou no meio de uma frase. Volte depois.', 'Sem comentários. Viu como é ruim?'],
      again: ['Voltou! Tem manchete ou veio só pelo meu charme?', 'Fala devagar, que eu estou sem borracha.', 'Pode perguntar. Eu respondo quase tudo com quase toda a verdade.'],
      ask: [
        { q: 'Onde você estava às dez?', a: [['neutral', 'No salão, brigando com o tripé. Ele ganhou o primeiro assalto.'], ['iris', 'E antes disso?'], ['happy', 'No hall, ouvindo conversa alheia. Na minha família chamam de falta de educação. No jornal chamam de fonte.']] },
        { q: 'Quem passou por aqui?', a: [['happy', 'Todo mundo! Vovô subiu para trocar a gravata e desceu com a mesma. Severino passou com a bandeja às 21h40. Vovô foi ver a chuva no jardim, às 21h45, assobiando.'], ['iris', 'Mais alguém?'], ['neutral', 'Vovó, voltando da cozinha com um copo d’água e cara de velório. E titio umas três vezes, namorando o telefone. É um corredor muito movimentado para uma família que diz que não se fala.']], note: 'n_hall' },
        { q: 'Notou alguma coisa estranha?', lie: { proofs: ['foto', 'brinco', 'joias'], caught: [['nervous', 'Está bem! Faltava um brinco na vovó. Eu vi pela lente.'], ['iris', 'E não achou que valia contar.'], ['sad', 'Eu escrevi no verso da foto. É o que faço quando não quero dizer em voz alta.']], note: 'n_mentira' }, a: [['suspicious', 'O relógio da biblioteca. Bate de quinze em quinze minutos e dá para ouvir do salão. Bateu às dez. Às 22h15 eu estava com o dedo no botão da câmera, esperando a batida para fazer a foto.'], ['iris', 'E?'], ['suspicious', 'E nada. Nunca vi um relógio perder a deixa.']], note: 'n_lia' },
        { q: 'O jornal anda bem?', a: [['nervous', 'O jornal, sim. Eu, nem tanto. Meu editor disse que, sem uma manchete até o fim do mês, me passa para o horóscopo.'], ['iris', 'Um roubo na família ajudaria.'], ['happy', 'Ajudaria muito! …Isso soou péssimo, não soou? Risca. Risca isso.']] },
        { q: 'Você sabia e não me contou.', need: 'metade', a: [['sad', 'Eu escrevi a notícia, detetive. Inteirinha. Ficou ótima.'], ['iris', 'E não mandou.'], ['sad', 'Aí lembrei que a “fraude do casarão” me ensinou a ler. Vou de horóscopo mesmo. Áries: evite cofres.']] },
      ],
      react: {
        mata: [['happy', 'Escrito ao contrário! Eu fazia isso no meu diário, para a vovó não ler.'], ['iris', 'E funcionava?'], ['neutral', 'Ela tem espelho, detetive.']],
        gravata: ['happy', 'Vovô ficou dez minutos lá em cima por causa dessa gravata e desceu com a outra. Os homens desta família demoram muito para não decidir nada.'],
        carta: [['nervous', 'Ah. Essa carta.'], ['iris', 'Você conhece “essa carta”.'], ['nervous', 'Conheço metade dela. Achei no cesto de papel do hall, já rasgada, juro pela minha máquina de escrever! Toma. Eu ia publicar. Depois eu ia queimar. Depois você chegou.'], { clue: 'metade' }],
        relogio: [['suspicious', 'Parado em 22h15? Mas ele não bateu às 22h15. Eu estava lá, de dedo duro no botão.'], { note: 'n_lia' }],
        brinco: ['neutral', 'Parece da vovó. Só que os dela sempre foram de prata. Ou ela enriqueceu, ou vovô aprontou alguma coisa romântica.'],
        joias: ['happy', '“Com fecho de ouro desta vez.” Quarenta e oito anos de casados, e ele ainda deixa bilhete. Eu não ganho nem bom-dia.'],
        foto: [['happy', 'Essa é minha! Ficou boa, né? Olha a cara do titio: parece que foi sequestrado.'], ['iris', 'Sua avó costuma puxar as pessoas assim?'], ['neutral', 'Vovó? Ela pede desculpa até para a cadeira.']],
        gaveta: ['surprised', '“V. Valadares”? Não existe nenhum. Eu fiz a árvore da família para o jornal, com raiz e tudo. Ou eu errei, ou alguém podou um galho.'],
        vaso: [['surprised', 'A Estrela, no vaso, e de vidro?! Me empresta o lápis. Não, me empresta dois.'], ['iris', 'Sem publicar.'], ['sad', 'Você é uma pessoa muito cruel, detetive.']],
        vale: ['happy', 'Doze contos! Titio, titio. A gente devia cobrar ingresso para ver ele explicar isso.'],
        bloco: ['neutral', 'Letra do tio Otávio. Três exclamações é o jeito dele de rezar.'],
        sonifero: ['neutral', 'Da vovó. Ela diz que não faz efeito. Vovô diz que faz, sim: desde que ela toma, quem não dorme é ele, preocupado.'],
        luvas: ['happy', 'Bordado meu! Tinha nove anos. Sangrei em cada letra, e olha que é uma letra só.'],
        xicara: ['neutral', 'A sagrada xícara de 1909. Quando eu tinha seis anos, lasquei a borda. O caso foi abafado.'],
        augusto: ['sad', 'Ele ronca em dó maior quando está bem. Hoje está em dó maior. É a única coisa que me deixa calma.'],
        metade: ['sad', 'Já falei dessa. Se você contar que eu tive escrúpulos, eu nego.'],
      }, other: [['neutral', 'Isso não dá nem nota de rodapé.'], ['happy', 'Não sei o que é, mas “misterioso objeto intriga detetive” cabe em duas colunas.'], ['suspicious', 'Se eu disser que não sei, você acredita ou anota?']] },

    barros: { name: 'Inspetor Barros', role: 'Polícia de Minas', inspector: true,
      hello: [['happy', 'Detetive! Graças a Deus. Estou neste caso há uma hora e já descobri que o pão de queijo da cozinha é uma coisa séria.'], ['iris', 'E sobre o roubo?'], ['neutral', 'Ah, isso eu deixei para você. Não quis atrapalhar.']],
      again: ['E então, detetive? Eu segurei a porta. Ela não fugiu.', 'Voltou cedo. Ou tarde. Meu relógio parou em 1939 e eu me acostumei.', 'Estou de olho em todos. Principalmente no bolo.'],
      ask: [
        { q: 'O que já se sabe?', a: [['neutral', 'O doutor tomou o chá e apagou. O cofre está aberto, sem arrombamento. Deram pela falta dele às dez e meia, na hora do bolo.'], ['iris', 'E a pedra?'], ['neutral', 'O museu vinha buscar na segunda, com perito e tudo. Agora vão encontrar um cofre muito bem ventilado.']] },
        { q: 'Quem são os suspeitos?', a: [['suspicious', 'A esposa, que é um doce. O filho, que deve dinheiro. A neta, que quer manchete. E o mordomo, que é mordomo.'], ['iris', 'Isso não é motivo.'], ['neutral', 'Na academia era.']] },
        { q: 'O que o senhor acha?', a: [['neutral', 'Eu acho que a família está escondendo alguma coisa.'], ['iris', 'Toda família esconde alguma coisa.'], ['happy', 'A minha esconde a sobremesa. Por isso eu saio tanto a trabalho.']] },
        { q: 'O senhor já interrogou alguém?', a: [['happy', 'O gato. Chama-se Delegado, então comecei por ele, por respeito à hierarquia.'], ['iris', 'E ele?'], ['neutral', 'Invocou o direito de lamber a própria pata.']] },
      ], react: {}, other: [['neutral', 'Bonito. Não entendi, mas bonito.']] },

    celeste: { name: 'Dona Celeste', role: 'A esposa',
      hello: [['neutral', 'Detetive. Que gentileza vir com esse tempo. Cuidado com a samambaia: ela é ciumenta.'], ['iris', 'A senhora parece calma.'], ['happy', 'Tenho sessenta e oito anos e criei o Otávio. Calma é só o que sobrou.']],
      hurt: [['suspicious', 'Minha filha, eu tenho idade para ser acusada direito.'], ['neutral', 'Vou conversar com a samambaia. Ela não aponta o dedo.']], closed: ['Agora não, detetive. Estou ofendida, e isso leva um tempinho.', 'A samambaia e eu ainda estamos conversando sobre você.'],
      again: ['Pois não? Já mexeu em tudo ou falta alguma gaveta?', 'Ainda por aqui? Que dedicação. Que inconveniente.', 'Sente-se. As orquídeas não gostam de quem investiga em pé.'],
      ask: [
        { q: 'Onde a senhora estava?', lie: { proofs: ['brinco', 'n_fone', 'joias', 'quadro'], caught: [['nervous', 'Eu… entrei. Um minuto. Às dez e cinco.'], ['iris', 'E o cofre?'], ['sad', 'Aberto. E vazio, detetive. Eu juro pela minha coleção inteira de orquídeas. Eu cheguei depois.']], note: 'n_vazio' }, a: [['neutral', 'Aqui e ali. Uma anfitriã é como um garçom que não recebe gorjeta. Às 22h15 em ponto eu estava no salão, propondo o brinde. Às 22h15.'], ['iris', 'A senhora já disse a hora.'], ['neutral', 'Na minha idade, a gente repete.']], note: 'n_brinde' },
        { q: 'Quem prepara o chá do doutor?', a: [['neutral', 'Severino, há trinta e um anos. Augusto diz que o meu fica “aguado”.'], ['iris', 'E fica?'], ['happy', 'Fica. Dá um trabalho danado fazer aguado daquele jeito.']] },
        { q: 'O que a Estrela significa para a família?', a: [['sad', 'Na seca de 48, quando esta casa quase se foi, todo mundo dizia: “Ao menos temos a Estrela.”'], ['iris', 'E tinham.'], ['neutral', 'É engraçado, detetive. Uma pedra não precisa fazer nada para segurar uma família em pé. Basta ninguém olhar muito de perto.']] },
        { q: 'A senhora esteve na biblioteca.', need: 'presenca', a: [['nervous', 'Entrei para chamar meu marido. Ele roncava. Achei indelicado acordar.'], ['iris', 'O cofre estava aberto?'], ['sad', '…Eu arrumei o que pude. Casa desarrumada dá má impressão à polícia.'], ['iris', 'Arrumou para quem?'], ['suspicious', 'Próxima pergunta, detetive.']] },
        { q: 'Por que vendeu a pedra?', need: 'vidro', a: [['sad', 'Porque diamante não segura goteira. O banco já tinha medido as janelas.'], ['iris', 'E nunca contou ao seu marido.'], ['sad', 'Todo ano eu decidia contar. Todo ano ele tirava a Estrela do cofre para mostrar às visitas, todo prosa. Você teria coragem?']] },
      ],
      react: {
        mata: [['neutral', 'Usei esse mata-borrão às seis, para os cartões da mesa.'], ['iris', 'Já tinha alguma coisa escrita nele?'], ['nervous', 'Tinha umas linhas pálidas. Achei que fosse discurso, e resolvi não estragar a surpresa.']],
        gravata: ['happy', 'Fui eu que escolhi. Quarenta e oito anos de casada, e ele nunca usou uma gravata que eu escolhi. Hoje eu cheguei a ter esperança.'],
        brinco: [['nervous', 'Pérolas? Muita gente usa pérolas. É quase um uniforme.'], ['iris', 'Com uma violeta esmaltada no fecho?'], ['suspicious', 'Um uniforme de muito bom gosto.']],
        foto: [['neutral', 'Saí bem. O Otávio saiu com cara de Otávio.'], ['iris', 'Falta um brinco na senhora.'], ['nervous', 'É mesmo? Que olhos bons você tem. Deve ser cansativo.']],
        joias: ['sad', 'Ele me deu na terça. Fingiu que tinha achado na rua. Quarenta e oito anos, e o homem ainda não aprendeu a mentir.'],
        carta: ['suspicious', 'Correspondência do meu marido. Eu não leio, detetive. No máximo, passo os olhos.'],
        metade: [['sad', 'Então ele leu isso hoje. Leu, dobrou e veio me tirar para dançar.'], ['iris', 'Ele não disse nada?'], ['sad', 'Disse que eu estava bonita.']],
        xicara: ['neutral', 'A xícara dele. Se quiser saber do chá, pergunte ao Severino. Se quiser saber do resto, também.'],
        sonifero: [['nervous', 'É meu. Tomo uma dose por noite, e nem sempre.'], ['iris', 'Faltam umas quatro.'], ['surprised', 'Quatro? Mas eu… eu abri essa lata na segunda.']],
        relogio: [['suspicious', '22h15? Pois veja que coincidência. Nesse minuto, eu e meu filho estávamos diante de quarenta pessoas.'], ['iris', 'A senhora e seu filho.'], ['nervous', 'Eu, meu filho e quarenta pessoas. Sim.'], { note: 'n_brinde' }],
        vaso: [['surprised', 'No meu vaso?!'], ['iris', 'Alguém trocou a orquídea hoje.'], ['angry', 'Em maio? Ninguém troca uma Cattleya em maio! Setembro, detetive. Setembro! Isso não foi roubo, foi barbárie.']],
        luvas: ['suspicious', 'São minhas. Ou eram. Olhe só o estado, parece que um boi experimentou.'],
        gaveta: [['sad', 'Onde você… Ah. Naquela gaveta que emperra. Eu devia ter mandado consertar. Ou queimar.'], ['iris', 'Quem é V. Valadares?'], ['nervous', 'Um cavalheiro que pagou em dinheiro e não fez perguntas. Aprenda com ele.']],
        vale: ['sad', 'Doze contos. Ah, meu filho. Não mostre isso ao inspetor. Por favor.'],
        bloco: ['nervous', 'Esse telefone vive ocupado. Qualquer um pode ter ligado. Qualquer um mesmo. Escreva aí: qualquer um.'],
        quadro: ['neutral', 'Meu sogro. Torto ele ficava melhor. Em vida, era insuportavelmente reto.'],
        augusto: ['sad', 'Deixe dormir. Ele fica tão bonito quando não está explicando nada.'],
      }, other: [['neutral', 'Que coisinha curiosa. Pode devolver aonde achou.'], ['happy', 'Não vejo o que isso tenha comigo. Aceita uma muda?'], ['suspicious', 'Você sempre anda com os bolsos cheios assim?']] },

    otavio: { name: 'Otávio', role: 'O filho boa-vida',
      hello: [['happy', 'Detetive! Champanhe?'], ['iris', 'Estou trabalhando.'], ['happy', 'Então são duas para mim. Alguém nesta casa precisa manter a média.']],
      hurt: [['sad', 'Magoou. Eu minto o tempo todo, mas desta vez não.'], ['neutral', 'Preciso de uma taça e de um minuto. Nessa ordem.']], closed: ['Ainda magoado. Tente depois da próxima taça.', 'Estou fazendo beiço, detetive. Respeite.'],
      again: ['De novo você! Vou começar a achar que é paixão.', 'Pergunte. Eu sou um livro aberto. Meio molhado, mas aberto.', 'Se for para me prender, espere eu terminar a taça.'],
      ask: [
        { q: 'Onde você estava às dez?', lie: { proofs: ['bloco', 'vale'], caught: [['surprised', 'Onde você… Está bem. Às dez e cinco eu estava no hall, pendurado no telefone.'], ['iris', 'E viu alguma coisa?'], ['suspicious', 'Vi a porta da biblioteca se fechar. Devagarinho. E ficou um perfume de violeta. Não me faça dizer de quem.']], note: 'n_fone' }, a: [['happy', 'No salão, sendo encantador. Tenho testemunhas, se alguma ainda estiver em pé.'], ['iris', 'A noite toda?'], ['nervous', 'Quase toda. Um homem tem o direito de… arejar.']] },
        { q: 'Como foi esse brinde?', a: [['neutral', 'Esquisito. Não estava no programa. Às 22h10 mamãe apareceu branca feito vela, me agarrou pelo braço e mandou parar a música.'], ['iris', 'E mandou tirar uma foto.'], ['suspicious', '“Fique do meu lado e sorria.” Mamãe não me segurava assim desde que eu tentei fugir com o circo. Eu tinha trinta e quatro anos.']], note: 'n_puxao' },
        { q: 'Você se dá bem com seu pai?', a: [['neutral', 'Ele diz que eu tenho “potencial”. Diz isso desde 1923.'], ['iris', 'É um elogio.'], ['sad', 'Aos seis anos, era. Aos quarenta, é um diagnóstico.']] },
        { q: 'Sabe a combinação do cofre?', a: [['happy', 'Eu? Papai muda de assunto quando eu olho para o quadro.'], ['iris', 'Isso não incomoda?'], ['neutral', 'Detetive, eu também não me contaria.']] },
        { q: 'Máquina de sorvete, Otávio?', need: 'sorvete', a: [['surprised', 'Fale baixo! Italiana. Quatro sabores. Nogueira me fez um preço.'], ['iris', 'Por que esconder?'], ['nervous', 'Porque nesta casa todos acham que eu jogo. Têm pena, mas entendem. Se souberem que eu trabalho, vão criar expectativa.']] },
      ],
      react: {
        mata: ['happy', 'Eu só assino vales, detetive. E vale a gente não enxuga: assina e sai andando.'],
        gravata: ['neutral', 'Papai usa a mesma gravata desde a Revolução de 30. Subir para trocar já foi um acontecimento político.'],
        vale: [['nervous', 'Ah. Isso é… uma dívida de cavalheiro.'], ['iris', 'De jogo?'], ['nervous', 'De jogo! Isso. Jogo. Cartas. Roleta. Essas coisas em que eu sou péssimo.']],
        bloco: [['nervous', 'Está bem. Às 22h05 eu estava no hall, implorando prazo ao telefone.'], ['iris', 'E viu alguma coisa.'], ['suspicious', 'Vi a porta da biblioteca se fechar, bem devagar. E senti perfume de violeta.'], ['iris', 'E não ia me contar.'], ['sad', 'Eu conheço esse perfume, detetive. Ele me levava para a escola.'], { note: 'n_fone' }],
        quadro: ['surprised', 'O cofre, aberto sem um arranhão? Então não fui eu. Eu teria usado um pé de cabra e chorado no meio.'],
        relogio: ['suspicious', '22h15, a hora do brinde? Mamãe, que nunca chegou na hora nem ao próprio casamento, de repente virou relojoeira.'],
        carta: ['neutral', 'Papel caro, lacre de cera… Quando alguém gasta tanto para escrever, é notícia ruim.'],
        metade: [['surprised', 'De vidro?! Eu passei a vida pedindo crédito com base naquela pedra!'], ['iris', 'E davam?'], ['happy', 'Até hoje, sim. Vamos manter isso entre nós.']],
        foto: ['nervous', 'Olha a minha cara. Ela estava apertando o meu braço, sabia? Ficou a marca. Cinco dedinhos.'],
        vaso: ['surprised', 'No vaso das orquídeas? Quem fez isso não tem amor à vida. Eu uma vez encostei numa folha e fiquei sem mesada.'],
        brinco: ['nervous', 'Não sei de quem é. E, se eu souber, não sei.'],
        sonifero: ['neutral', 'Mamãe guarda no quarto. Eu mesmo só uso champanhe, que tem o mesmo efeito e melhor companhia.'],
        luvas: ['happy', 'Pequenas demais para mim. Já tentei. Não pergunte.'],
        gaveta: ['surprised', 'Mamãe vendeu? A nossa santa mãe? …Estou com tanto orgulho que preciso me sentar.'],
        joias: ['happy', 'Papai comprou isso e ficou uma semana assobiando. Ele assobia quando esconde alguma coisa. É de dar dó.'],
        augusto: ['sad', 'Fica estranho ele quieto assim. A gente briga tanto que o silêncio parece falta de educação.'],
      }, other: [['happy', 'Não faço ideia. Mas brindo a isso.'], ['neutral', 'Parece caro. Não é meu.'], ['suspicious', 'Se está quebrado, já estava.']] },

    severino: { name: 'Severino', role: 'O mordomo',
      hello: [['neutral', 'Boa noite, detetive. Limpou os pés?'], ['iris', 'Limpei.'], ['neutral', 'Então podemos falar de crime.']],
      hurt: [['suspicious', 'Detetive, eu posso ser muitas coisas. Impreciso, não.'], ['neutral', 'Com licença. Há uma colher que confia em mim.']], closed: ['No momento, estou lustrando a minha dignidade.', 'Volte mais tarde. E limpe os pés.'],
      again: ['Às ordens, detetive. Só não às ordens demais.', 'Voltou. Deixei a cadeira no lugar de propósito.', 'Se for demorar, eu passo um café. Se não for, também.'],
      ask: [
        { q: 'Como foi o chá do doutor?', lie: { proofs: ['nota', 'n_hall'], caught: [['nervous', 'A nota do gelo. Naturalmente. Eu mesmo a guardei. Que decepção comigo.'], ['iris', 'O senhor deixou o chá sozinho.'], ['sad', 'Cinco minutos. Em trinta e um anos, foram os únicos. E olhe no que deu.']], note: 'n_bonde' }, a: [['neutral', 'Servi às 21h30 e levei às 21h40. Camomila, sem açúcar, na xícara de 1909. Como em todas as noites desde 1926.'], ['iris', 'Ele disse alguma coisa?'], ['suspicious', 'Disse “obrigado, Severino, foi um prazer”. Em trinta e um anos, ele sempre parou no “obrigado”.']] },
        { q: 'A xícara ficou sozinha?', a: [['nervous', 'Por cinco minutos. Às 21h35 chegou o gelo, e gelo não espera.'], ['iris', 'E quando voltou?'], ['nervous', 'Dona Celeste saía da cozinha com um copo d’água. E, se me permite, com um pão de queijo na outra mão. Ela me fez jurar segredo sobre o pão de queijo.']], note: 'n_porta' },
        { q: 'Quem sabe a combinação do cofre?', a: [['neutral', 'O doutor e Dona Celeste.'], ['iris', 'E o senhor, que tira o pó do quadro?'], ['neutral', 'Eu tiro o pó olhando para o outro lado. É uma técnica.']], note: 'n_cofre' },
        { q: 'O senhor gosta de trabalhar aqui?', a: [['neutral', 'O doutor quer me aposentar no mês que vem. Com relógio de ouro e discurso.'], ['iris', 'O senhor ficou magoado?'], ['sad', 'Detetive, eu tenho sessenta e nove anos e sei onde fica cada colher desta casa. Lá fora, eu não sei onde fica nenhuma.']] },
        { q: 'Limpou mais alguma coisa hoje?', need: 'luvas', a: [['neutral', 'A prata, os vidros, o corrimão. E um par de sapatos.'], ['iris', 'Sapatos de quem?'], ['nervous', 'Um bom mordomo não comenta sapato alheio.'], ['iris', 'Severino.'], ['sad', 'Do doutor. Estavam sujos de terra. Um homem pode ser encontrado dormindo no próprio aniversário, mas não daquele jeito.']], note: 'n_sapato' },
      ],
      react: {
        mata: [['neutral', 'Folha nova. Eu mesmo a coloquei depois do almoço.'], ['iris', 'E quem escreve com tinta nesta casa?'], ['suspicious', 'O doutor, a senhora, e a menina Lia, quando quer parecer mais velha.']],
        gravata: [['neutral', 'Passei às quatro e prendi com dois alfinetes.'], ['iris', 'Os alfinetes ainda estão aqui.'], ['sad', 'Então ela não foi nem cogitada. Peço um minuto, detetive.']],
        xicara: [['nervous', 'Pó? No meu chá? Detetive, eu coo essa camomila duas vezes.'], ['iris', 'Ninguém está culpando o chá.'], ['neutral', 'Agradeço em nome dele.'], { note: 'n_porta' }],
        bandeja: ['neutral', 'Pode cheirar o bule à vontade. Ele não tem nada a esconder. É o único nesta casa.'],
        nota: ['neutral', 'Três caixas de tomate, que ninguém pediu, e o gelo do Sr. Otávio. Digo, do champanhe do Sr. Otávio.'],
        relogio: [['suspicious', 'Parado? Eu dei corda hoje cedo.'], ['iris', 'Relógios velhos param.'], ['angry', 'Esse, não. Atravessou duas revoluções e o casamento da prima Zulmira. Alguém parou com ele.']],
        quadro: [['neutral', 'Torto. Eu vi. Estou me contendo desde as dez e meia.'], ['iris', 'Obrigada por não mexer.'], ['neutral', 'Não agradeça. Está me custando anos de vida.'], { note: 'n_cofre' }],
        sonifero: ['suspicious', 'De Dona Celeste. Dura um mês, e ela não derrama um grão. Quem mexeu nisso nunca segurou uma colher de medida.'],
        luvas: ['suspicious', 'Lavei hoje cedo e pendurei. Estavam limpas e, sobretudo, estavam menores.'],
        gaveta: ['sad', '1948. O banco veio medir as janelas. Depois não veio mais, e Dona Celeste passou um mês sem olhar para o retrato do sogro. Eu tirei as minhas conclusões e guardei com a prataria.'],
        brinco: ['neutral', 'O doutor buscou na terça. Escondeu na minha lata de farinha. Fizemos pão com muita cautela naquela semana.'],
        joias: ['happy', 'Ele mesmo embrulhou. Levou quarenta minutos e cortou o polegar, como em todo Natal. Eu ofereci ajuda. Ele ofereceu a porta.'],
        vaso: [['surprised', 'No jardim de inverno? Com terra no piso?'], ['iris', 'O senhor está preocupado com o piso.'], ['neutral', 'Alguém precisa estar.']],
        foto: ['neutral', 'O Sr. Otávio está com a gravata torta. Dona Celeste está com um brinco a menos. Eu estou ao fundo, fingindo que não vejo nenhuma das duas coisas.'],
        vale: ['sad', 'Já paguei a padaria por ele duas vezes. Se contar, eu nego. Tenho uma reputação de frieza a zelar.'],
        carta: ['neutral', 'Chegou no correio da tarde. O doutor leu em pé, dobrou e me perguntou como iam as orquídeas. Em trinta e um anos, ele nunca tinha perguntado das orquídeas.'],
        augusto: ['sad', 'Cobri com a manta duas vezes. Ele chuta. Sempre chutou.'],
      }, other: [['neutral', 'Lamento, detetive. Não é do meu serviço.'], ['suspicious', 'Prefiro não encostar. Acabei de trocar as luvas.'], ['neutral', 'Isso eu não vi. E, se vi, espanei.']] },
  },

  // quando ainda faltam n conclusões
  few(n) { const N = ['', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis'][n]; return `Calma. Acusar alguém desta família sem estar com tudo amarrado me rende uma transferência para a divisa. Traga ${n < this.needDeductions ? 'mais ' : ''}${N} ${n > 1 ? 'conclusões costuradas' : 'conclusão costurada'}.`; },

  // ---- conversa solta que se ouve ao passar ----
  chatter: {
    hall: [
      [['barros', 'A senhorita está me desenhando?'], ['lia', 'Só o chapéu. O resto não coube.']],
      [['lia', 'Inspetor, isso é farelo no seu bigode?'], ['barros', 'É prova. Não toque.']],
      [['barros', 'Será que ainda vão cortar o bolo?'], ['lia', 'O senhor já perguntou, inspetor.'], ['barros', 'A situação pode ter evoluído.']],
      [['lia', '“Noite de horror no casarão.” Muito forte?'], ['barros', 'Bote “noite de fome”.']],
    ],
    salao: [[['otavio', 'Festa boa é assim: todo mundo foi embora e ninguém levou o champanhe.']], [['otavio', 'Trinta taças. Eu contei. Vinte e oito. Vinte e sete.']], [['otavio', 'Se alguém perguntar, eu estou de luto. Pelo bolo.']]],
    cozinha: [[['severino', 'Alguém guardou uma colher de chá com as de sobremesa. O mundo está acabando.']], [['severino', 'Quarenta convidados, trinta e nove guardanapos. Eu vou descobrir quem foi.']], [['severino', 'Não é ronco, é trovão. …Não. É ronco.']]],
    jardim: [[['celeste', 'Não se assuste, minha filha. É só chuva.'], ['celeste', 'Estou falando com a orquídea, detetive.']], [['celeste', 'Setenta anos. E ele inventa de dormir logo hoje.']], [['celeste', 'Polícia na casa e eu sem oferecer nem um cafezinho.']]],
    jantar: [[['celeste', 'Escrevi cada cartão à mão. Ninguém sentou.']], [['severino', 'O garfo de peixe está do lado errado. Eu sinto daqui.']]],
    corredor: [[['lia', 'Este espelho me engorda. Vou pôr no jornal.']], [['lia', 'Quem é que risca um espelho sempre no mesmo lugar?']]],
    quarto: [[['celeste', 'Este quarto já foi mais arrumado. Eu também.']]],
    biblioteca: [[['barros', 'Doutor, se quiser dar uma pista, ronque duas vezes.']], [['barros', 'O Delegado está me olhando. Eu não fiz nada.']]],
  },
  // conversa a dois, quando a casa junta duas pessoas no mesmo cômodo
  duets: [
    [['lia', 'Titio, sorria.'], ['otavio', 'Estou sorrindo desde 1923.']],
    [['otavio', 'Lia, você colocaria o seu tio no jornal?'], ['lia', 'Só na página policial ou na de festas. Escolha.']],
    [['severino', 'A senhora aceita um chá?'], ['celeste', 'Hoje não, Severino. Hoje ninguém quer chá.']],
    [['otavio', 'Tem alguma coisa doce nesta cozinha?'], ['severino', 'O temperamento do senhor, quando quer dinheiro.']],
  ],

  // ---- onde cada pessoa está ----
  at: { lia: 'hall', barros: 'hall', celeste: 'jardim', otavio: 'salao', severino: 'cozinha', augusto: 'biblioteca' },

  // A casa viva: conforme Íris junta provas, a família muda de lugar. [a partir de quantas provas, { quem: [cômodo, x, z, para onde olha, pose] }]
  life: [
    [6, { lia: ['salao', 1.0, 2.35, 100, 'notes'], severino: ['jardim', .30, .30, 78, 'hands'] }],
    [11, { lia: ['corredor', .75, -.40, 180, 'notes'], barros: ['biblioteca', .25, 1.45, -110, 'hands'], otavio: ['cozinha', -.55, 2.15, 165, 'glass'], celeste: ['jantar', .30, 2.05, 180, 'clasp'], severino: ['cozinha', .30, -.72, 10, 'hands'] }],
    [17, { celeste: ['quarto', .35, -1.0, 215, 'clasp'], severino: ['jantar', 1.70, 1.85, 180, 'hands'] }],
  ],
  // enquanto Íris não está falando com eles, andam um pouco: [x, z, para onde olham, pose]
  steps: {
    hall: { lia: [[-2.75, .55, 60, 'notes'], [-2.30, 3.0, 70, 'notes'], [1.70, -1.4, -150, 'notes']], barros: [[1.75, 3.1, -60, 'stand'], [2.30, .35, -80, 'hands']] },
    salao: { otavio: [[2.35, 1.75, -50, 'glass'], [-1.2, -1.75, 180, 'glass'], [5.1, -.6, 90, 'glass'], [.2, .4, 20, 'glass']], lia: [[1.0, 2.35, 100, 'notes'], [-4.2, .3, 60, 'notes']] },
    cozinha: { severino: [[.30, -.72, 0, 'hands'], [.95, -1.75, 180, 'hands'], [-1.2, -1.5, 180, 'hands']], otavio: [[-.55, 2.15, 165, 'glass'], [1.4, 2.1, 200, 'glass']] },
    jardim: { celeste: [[1.35, .55, -40, 'clasp'], [-1.45, -.7, -100, 'clasp'], [.25, -.15, 180, 'clasp']], severino: [[.30, .30, 78, 'hands'], [2.0, 2.0, 200, 'hands']] },
    jantar: { celeste: [[.30, 2.05, 180, 'clasp'], [-2.6, -2.2, 0, 'clasp'], [2.7, .9, -100, 'clasp']], severino: [[1.70, 1.85, 180, 'hands'], [.6, -2.35, 0, 'hands'], [-2.9, .4, 90, 'hands']] },
    corredor: { lia: [[.75, -.40, 180, 'notes'], [-3.4, .1, 60, 'notes'], [3.6, .1, -80, 'notes']] },
    quarto: { celeste: [[.35, -1.0, 215, 'clasp'], [.3, 1.05, 180, 'clasp']] },
  },
  // Atrás da porta: [cômodo, a partir de que fase, quem está lá, falas, nota, o que dizem se Íris entra sem escutar]
  ears: [
    { room: 'jardim', phase: 1, note: 'n_escuta', lines: [['severino', 'suspicious', 'Se me permite, a senhora devia contar onde esteve.'], ['celeste', 'neutral', 'Eu devia muitas coisas, Severino.'], ['severino', 'nervous', 'E o brinco?'], ['celeste', 'suspicious', 'Que brinco?'], ['severino', 'neutral', 'Exatamente, senhora.']], hush: [['severino', '…e foi assim que eu tirei a mancha do tapete.']] },
    { room: 'salao', phase: 1, lines: [['lia', 'surprised', 'Doze contos, titio?'], ['otavio', 'nervous', 'Fale baixo! É um investimento.'], ['lia', 'suspicious', 'Em quê?'], ['otavio', 'nervous', 'Em quatro sabores.'], ['lia', 'surprised', 'O quê?'], ['otavio', 'neutral', 'Nada. Não publique.']], hush: [['otavio', 'Falávamos do tempo! Que tempo, hein?']] },
    { room: 'cozinha', phase: 2, lines: [['otavio', 'neutral', 'Severino, por hipótese. Quanto sorvete cabe na nossa adega?'], ['severino', 'suspicious', 'Por hipótese, nenhum. A chave da adega é minha.'], ['otavio', 'sad', 'Você destrói sonhos com muita educação.'], ['severino', 'neutral', 'Trinta e um anos de prática, senhor.']], hush: [['severino', 'O Sr. Otávio veio ver onde fica a cozinha.']] },
    { room: 'biblioteca', phase: 2, note: 'n_ronco', snore: true, lines: [['barros', 'neutral', 'Cá entre nós, doutor: eu não faço a menor ideia.'], ['barros', 'happy', 'Mas o bolo está bonito. Será que guardaram um pedaço para o senhor?'], ['', '', 'O ronco para.'], ['barros', 'suspicious', '…Doutor?'], ['barros', 'neutral', 'Não, não guardaram.'], ['', '', 'O ronco volta, um pouco mais triste.']], hush: [['barros', 'Eu não estava conversando com ele. Estava interrogando.']] },
  ],
  // o que cada um diz quando a luz cai
  dark: { lia: 'Isto é um presente para o jornal.', barros: 'Eu não estou com medo. Estou parado por estratégia.', celeste: 'Ninguém se mexe. Tem vaso no chão.', otavio: 'Se alguma coisa sumir agora, eu quero testemunhas.', severino: 'O quadro de luz fica na adega, detetive. Eu iria, mas alguém precisa segurar a prataria.' },

  // A noite: a linha do tempo que Íris monta na caderneta e depois vê acontecer. know = o que ela precisa ter para saber que algo houve
  night: {
    lead: 'Quem estava onde? Complete a noite com o que descobriu. Depois feche os olhos e veja se a cena se sustenta.',
    rows: [
      { h: '21h35', what: 'Assina o recibo do gelo', know: ['nota'], who: 'severino', room: 'cozinha', pose: 'hands', text: 'Às nove e trinta e cinco, uma barra de gelo entrou por uma porta, e a atenção de Severino saiu pela outra.' },
      { h: '21h45', what: 'Vai ver a chuva, assobiando', know: ['n_hall', 'n_sapato'], who: 'augusto', room: 'jardim', pose: 'stand', text: 'Às nove e quarenta e cinco, o aniversariante foi ver a chuva. Assobiava. Ninguém perguntou por quê.' },
      { h: '22h00', what: 'Briga com um tripé', know: ['n_lia', 'foto'], who: 'lia', room: 'salao', pose: 'notes', text: 'Às dez em ponto, o relógio bateu, e Lia perdeu o primeiro assalto para um tripé.' },
      { h: '22h05', what: 'Cochicha ao telefone', know: ['bloco', 'n_fone'], who: 'otavio', room: 'hall', pose: 'stand', text: 'Às dez e cinco, Otávio pediu mais prazo, e uma porta se fechou devagarinho às costas dele.' },
      { h: '22h05', what: 'Perde uma coisa e não percebe', know: ['brinco', 'n_vazio'], who: 'celeste', room: 'biblioteca', pose: 'clasp', text: 'Do outro lado da mesma porta, uma pérola caiu no tapete. Não fez barulho nenhum.' },
      { h: '22h15', what: 'Pede um brinde fora do programa', know: ['foto', 'n_brinde', 'n_puxao'], who: 'celeste', room: 'salao', pose: 'toast', text: 'E, às dez e quinze, todos sorriram para a fotografia. Um sorriso custou mais que os outros.' },
    ],
    rooms: ['hall', 'salao', 'biblioteca', 'cozinha', 'jardim', 'quarto'], who: ['augusto', 'celeste', 'otavio', 'lia', 'severino'],
    // onde a pessoa fica em cada cômodo: x, z, para onde olha
    marks: { hall: [2.55, -.10, 20], salao: [-1.0, .9, 25], biblioteca: [2.55, .35, -30], cozinha: [.30, -.72, 10], jardim: [-1.2, -.2, 40], quarto: [.3, -.3, 10] },
    wrong: 'Não. A cena não se sustenta. Alguém está no lugar errado, ou no lugar de outra pessoa.',
    done: ['A noite inteira', 'Lado a lado, as cenas deixam um buraco. Todos na casa sabem dizer onde os outros estavam, menos um. De uma pessoa ninguém disse nada depois das dez, porque ninguém achou que precisava perguntar.'],
  },

  // ---- detalhes para olhar, sem valor de prova; o terceiro texto aparece quando alguém mexe ----
  looks: {
    gato: ['O gato', 'Preto, elegante e nada disposto a depor. Chama-se Delegado.'],
    globo: ['Globo terrestre', 'Alguém marcou Minas Gerais com um pontinho dourado. O resto do mundo está empoeirado.', 'Gira macio. Por baixo do Japão, alguém escreveu a lápis: “Augusto, um dia a gente vai.”'],
    lareira: ['Lareira', 'O fogo estala, satisfeito. Nas cinzas, só lenha. Quem quis sumir com alguma coisa hoje não pensou no lugar mais óbvio.'],
    retrato_familia: ['Retrato da família', 'Dr. Augusto e Dona Celeste no dia em que compraram o casarão. Ele olha para a casa. Ela olha para o preço.', 'Atrás, só parede e um prego torto. Nem todo quadro tem vida dupla.'],
    escada: ['Escadaria', 'Leva ao andar de cima. O quarto degrau range em lá bemol, e a família inteira sabe pular.'],
    piano: ['Piano de cauda', 'A partitura aberta é “Feitiço da Vila”. Alguém deixou uma taça em cima. Severino ainda não sabe.'],
    bolo: ['Bolo de aniversário', 'Três andares, setenta velinhas. Falta um pedacinho de glacê, do tamanho exato do dedo de um inspetor.'],
    champanhe: ['Torre de champanhe', 'Trinta taças equilibradas por fé. Melhor investigar de longe.'],
    gramofone: ['Gramofone', 'O disco parou no meio de um samba. Alguém levantou a agulha com pressa.', 'O samba volta do meio do compasso. Por um instante, a festa parece que nem parou.'],
    fogao: ['Fogão de lenha', 'Ainda quente. Cheira a café, pão de queijo e segredo.'],
    fonte: ['Fonte', 'A água cai sem pressa. É o único lugar da casa em que ninguém fala mais alto que o outro.'],
    lugares: ['Mesa posta', 'Cartões escritos à mão, taças alinhadas e nenhum prato sujo. O jantar ia ser depois do bolo. O bolo ia ser depois do discurso. O discurso dormiu.'],
    espelho: ['Espelho do lavabo', 'Boa luz, boa moldura e um bilhete na saboneteira: “As toalhas bordadas são para olhar. Severino.”'],
    espelho_riscado: ['Espelho do corredor', 'No canto de baixo, uns risquinhos finos e paralelos, todos do mesmo tamanho. Não foi gato, não foi acidente e não é de hoje. Alguém ficou aqui, tentando a mesma coisa várias vezes.'],
    banheira: ['Banheira', 'Pés de leão e torneira de latão. A casa inteira diz que toma banho rápido. A tábua com livro e sabonete diz outra coisa.'],
    barril: ['Barril', '“Valadares, 1922.” Vinho da casa. Otávio jura que ajudou a fazer. Severino jura que ele ajudou a acabar.'],
    chave: ['Quadro de luz', 'Chave de faca, do tempo em que eletricidade se ligava com coragem. Com uma chuva destas, é bom saber onde fica.', 'A chave desce com um estalo, e a casa inteira acende. Lá em cima, alguém arrasta um pé, bem depressa. Depois, silêncio.', 'O raio jogou a chave para cima, e a casa apagou junto. Ela parece esperar uma mão com pouco juízo.'],
    mala: ['Mala antiga', 'Couro gasto e poeira de décadas, menos no fecho. Alguém ainda a abre de vez em quando.', 'Uma foto de dois meninos de gravata, abraçados. Embaixo, a lápis: “Augusto e V., 1899.” Quem escondeu isto na adega não queria esquecer. Só não queria que perguntassem.'],
    chafariz: ['Chafariz', 'Ligado, debaixo de um temporal. É a família Valadares em forma de água.'],
    coreto: ['Coreto', 'A banda ia tocar aqui. Com a chuva, foi tocar lá dentro, e as partituras ficaram. Uma delas está assinada: “Para Celeste. Desafinem com carinho. A.”'],
    carro: ['Carro do inspetor', 'Estacionado torto, com o vidro aberto e três sacos de pão de queijo no banco. Vazios. O caso começou pelas testemunhas.'],
    bicicleta: ['Bicicleta de Lia', 'Na cestinha, um bloco ensopado: “Manchetes possíveis”. São onze. Dez estão riscadas, e a chuva cuidou da outra.'],
    casamento: ['Foto de casamento', '“1909.” Ela ri, ele olha para ela. Nenhum dos dois achou que a câmera fosse importante.', 'Atrás do quadro, um trevo seco preso com alfinete. Está ali há quase cinquenta anos.'],
    cama: ['Cama de dossel', 'Dois travesseiros, um bem mais amassado que o outro.', 'Embaixo dele, um lenço bordado, ainda úmido, com perfume de violeta. Alguém subiu aqui hoje para chorar sem plateia.'],
  },

  // ---- a acusação: quem, por quê, o relógio e uma prova tirada do casaco ----
  accuse: {
    wait: 'Sem pressa. A chuva não vai a lugar nenhum, e o bolo, infelizmente, também não.',
    ask: [['suspicious', 'Certo. Vou reunir todo mundo na biblioteca. O bolo vai ter que esperar. Eu também, infelizmente.'], ['suspicious', 'Diga, detetive: quem tirou a Estrela de Minas do cofre?']],
    who: [['celeste', 'Dona Celeste'], ['otavio', 'Otávio'], ['lia', 'Lia'], ['severino', 'Severino'], ['augusto', 'Dr. Augusto'], ['gato', 'O gato']], culprit: 'augusto',
    wrong: {
      celeste: [['neutral', 'Fui ao jardim e voltei em dois minutos. Ela confessou tudo.'], ['iris', 'Confessou?'], ['suspicious', 'Tudo. Até perguntei onde está a pedra. “Joguei no rio.” Detetive, com esta chuva, e o sapato dela está seco. Ela está mentindo para ser presa. Quem é que faz uma coisa dessas?']],
      otavio: [['neutral', 'Ele riu até perceber que era sério. Aí riu mais um pouco, de nervoso.'], ['sad', 'A telefonista confirma: das dez e três às dez e dez ele estava na linha, implorando. Ela disse que foi a melhor parte do plantão.']],
      lia: [['neutral', 'Quarenta convidados viram a moça apanhar de um tripé das dez às dez e quinze.'], ['sad', 'E ela pediu para eu soletrar “acusada”. Era para a legenda.']],
      severino: [['neutral', 'Perguntei se ele tinha roubado a pedra. Ele perguntou se eu tinha limpado os pés.'], ['sad', 'Um de nós dois tinha a consciência limpa, detetive. E não era eu.']],
      gato: [['suspicious', 'O Delegado?'], ['neutral', 'Acesso à biblioteca, movimentos silenciosos, nenhum remorso… Faz sentido. Mas não tenho algema desse tamanho. Tente outro.']],
    }, joke: ['gato'],
    stunned: [['surprised', 'A vítima?'], ['iris', 'A vítima.'], ['suspicious', 'Detetive, o homem está roncando no local do crime.'], ['iris', 'É um álibi muito bom, não é?']],
    steps: [
      { ask: ['suspicious', 'E por que alguém roubaria o próprio cofre?'], options: [['seguro', 'Para receber o seguro'], ['segredo', 'Para proteger o segredo de outra pessoa'], ['atencao', 'Para animar a festa'], ['castigo', 'Para dar uma lição no filho']], right: 'segredo', miss: 'O motivo não era bem esse. Mas já que estamos aqui, vamos em frente.' },
      { ask: ['neutral', 'E o relógio? Ele não ia parar o relógio dormindo.'], options: [['celeste', 'Foi Dona Celeste'], ['otavio', 'Foi Otávio'], ['severino', 'Foi Severino'], ['augusto', 'Foi ele mesmo, antes de dormir']], right: 'celeste', miss: 'Errou de relojoeiro, detetive. Mas não se preocupe: nesta família, alguém sempre se acusa.' },
    ],
    proofAsk: ['suspicious', 'Muito bem. Agora me dê uma prova. Uma que eu possa pôr no relatório sem o delegado rir. O delegado gente, não o gato.'], proofs: ['sonifero', 'xicara', 'luvas', 'joias'], proofMiss: 'Essa prova não fecha a porta sozinha. Por sorte, a família adora falar.',
  },
  // quem está em cena no final
  stage: [{ id: 'augusto', at: [-1.95, .45, .55], yaw: 62, pose: 'awake', seated: true }, { id: 'celeste', at: [-.55, 0, 1.95], yaw: 165, pose: 'clasp' }, { id: 'barros', at: [1.35, 0, 1.25], yaw: 235, pose: 'stand' }, { id: 'otavio', at: [.45, 0, 2.35], yaw: 190, pose: 'glass' }, { id: 'lia', at: [1.65, 0, .10], yaw: 270, pose: 'notes' }, { id: 'severino', at: [.35, 0, -1.55], yaw: 330, pose: 'hands' }],
  ending: [
    ['barros', 'suspicious', 'Dr. Augusto, pode parar de roncar. O senhor saiu do ritmo faz uns cinco minutos.'],
    ['augusto', 'neutral', '…Já cortaram o bolo?'],
    ['iris', '', 'O senhor pegou o sonífero da sua esposa, enterrou a Estrela num vaso e foi dormir no local do crime.'],
    ['augusto', 'happy', 'Quatro doses. Eu minto muito mal, detetive. Achei mais seguro estar dormindo quando começassem as perguntas.'],
    ['celeste', 'surprised', 'Augusto! Você se roubou?'],
    ['augusto', 'sad', 'Segunda-feira vinha o homem do museu. Ele ia olhar para a pedra por dez segundos e dizer, em voz alta, o que eu levei sete anos para não dizer.'],
    ['celeste', 'sad', 'Você sabia que era vidro.'],
    ['augusto', 'neutral', 'Desde 1950. Diamante risca espelho, Celeste. Estraguei o do corredor sem conseguir um risco que prestasse. Se você não contava, é porque doía. Então ninguém ia ficar sabendo.'],
    ['celeste', 'sad', 'Em 48 o banco já tinha medido as janelas. E hoje, quando vi o cofre vazio e você dormindo… pensei que tivesse sido o Otávio.'],
    ['otavio', 'surprised', 'Eu?! Mamãe parou o relógio e inventou um brinde… por mim? É a coisa mais bonita e mais ofensiva que já me fizeram.'],
    ['severino', 'neutral', 'Eu limpei os sapatos do doutor e destruí uma prova. Queria registrar que faria de novo. Estavam um horror.'],
    ['lia', 'happy', 'Deixa eu ver se entendi: vovô se roubou para proteger a vovó, que mentiu para proteger o titio, que pela primeira vez na vida não tinha feito nada.'],
    ['augusto', 'happy', 'Eu sempre disse às visitas que a estrela de Minas era minha. Nunca disse que estava falando da pedra.'],
    ['celeste', 'happy', 'Setenta anos, e ainda me sai com uma dessas. Alguém corte esse bolo antes que eu chore em cima dele.'],
    ['barros', 'happy', 'Um roubo, nenhum ladrão e uma casa inteira de mentirosos. Vou precisar de um formulário maior. E da fatia da ponta.'],
    ['iris', '', 'Só falta uma coisa. O recibo de 1948. Quem é V. Valadares, doutor?'],
    ['augusto', 'nervous', 'V.? Não faço ideia. Nunca ouvi esse nome na vida.'],
    ['barros', 'suspicious', 'O senhor tem razão, doutor. O senhor mente muito mal.'],
  ],
  finalMusicAt: 12,
  next: 'Continua no Capítulo 2',
  chapters: [{ n: 1, title: 'A Estrela de Minas', text: 'Um casarão, uma tempestade e um diamante que sumiu entre o chá e o bolo.', room: 'fachada' }, { n: 2, title: 'O Homem com V', text: 'Um nome que ninguém conhece. E alguém que conhece.', soon: true }],
  tips: ['As portas desta casa são grossas. As vozes, felizmente, também.', 'Quem é acusado sem prova costuma ir conversar com uma samambaia.', 'Nesta casa, todo mundo mente. Alguns até por bons motivos.', 'O gato chama-se Delegado. Ele não aceita suborno, só sardinha.', 'Severino sabe quantas colheres existem no casarão. Não teste.', 'Dona Celeste conversa com as orquídeas. Elas são ótimas ouvintes.', 'O Inspetor Barros trabalha melhor de estômago cheio. Ninguém nunca viu.', 'Otávio foi eleito três vezes a alma da festa. Nunca o corpo presente.', 'Lia já foi expulsa de um batizado por fazer perguntas ao padre.', 'O casarão tem onze relógios. Dez deles concordam.', 'Diz a lenda que o quarto degrau range só para os culpados.'],
  news: { paper: 'Diário de Minas', date: 'Minas Gerais, domingo, 12 de maio de 1957', head: 'Vítima confessa: roubou a si mesma e foi dormir', sub: 'Detetive Íris desvenda o furto mais carinhoso da história de Minas', by: 'Por Lia Valadares', text: 'O Dr. Augusto Valadares, de 70 anos, sumiu com o próprio diamante para poupar a esposa de um vexame. A pedra era de vidro; o vexame, também. Ninguém foi preso. O bolo não resistiu. A polícia procura agora quem assinou “V. Valadares” em um recibo de 1948. Esta repórter continua longe do horóscopo.' },
};
