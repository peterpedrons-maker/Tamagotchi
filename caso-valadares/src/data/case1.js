// Capítulo 1 — A Estrela de Minas. TODA a história mora neste arquivo: dá para mudar falas, pistas,
// deduções e até o culpado sem tocar no motor do jogo.
export const CASE = {
  id: 'cap1', chapter: 'Capítulo 1', title: 'A Estrela de Minas', start: 'hall', needDeductions: 3,
  intro: [
    'Casarão Valadares, interior de Minas, 1957. Noite de chuva.',
    'Na festa de 70 anos, o Dr. Augusto Valadares sumiu antes do bolo. Foi achado na biblioteca, dormindo um sono pesado demais.',
    'E o diamante da família, a Estrela de Minas, não está mais no cofre.',
    'O Inspetor Barros chamou você, detetive Íris. Desde as dez da noite, ninguém saiu desta casa.',
  ],
  rooms: { hall: 'Hall de entrada', biblioteca: 'Biblioteca', salao: 'Salão de festas', cozinha: 'Cozinha', jardim: 'Jardim de inverno', quarto: 'Quarto de Dona Celeste', fachada: 'Casarão Valadares' },

  // ---- pistas: act = botão de ação que mexe no objeto; after = o que se descobre depois dela ----
  clues: {
    augusto: { room: 'biblioteca', title: 'Dr. Augusto, dormindo', text: 'Pulso calmo, respiração lenta, ronco de trovão. Ninguém dorme assim por cansaço. O bigode cheira a camomila.' },
    xicara: { room: 'biblioteca', title: 'Xícara derrubada', text: 'Chá de camomila, já frio. No pires, uns grãozinhos brancos que não dissolveram. Alguém pôs alguma coisa no chá do doutor.' },
    carta: { room: 'biblioteca', title: 'Meia carta', text: '“Caro Dr. Augusto, examinei a pedra conforme seu pedido. Lamento informar que a Estrela de Minas é…” O resto foi rasgado. Lacre vermelho com a letra V.' },
    relogio: { room: 'biblioteca', title: 'Relógio parado', text: 'O relógio de pêndulo marca 22h15 e não anda mais. A portinhola de vidro está encostada.', after: 'O pêndulo foi preso com a mão, e há marcas de dedo nos ponteiros. Alguém escolheu essa hora.' },
    quadro: { room: 'biblioteca', title: 'Retrato torto', text: 'O retrato do patriarca está torto. Um quadro desse peso não entorta sozinho, e a parede em volta está limpa demais.', after: 'Atrás dele, o cofre, aberto e vazio. A fechadura está inteira: quem abriu sabia a combinação.' },
    brinco: { room: 'biblioteca', title: 'Brinco de pérola', text: 'Uma pérola com fecho de ouro, caída bem embaixo do cofre. O gancho entortou: saiu num puxão, de quem estava com pressa.' },
    foto: { room: 'salao', title: 'Foto do brinde', text: 'Foto instantânea, ainda com cheiro de química. Embaixo, a letra de Lia: “Brinde da vovó, 22h15 em ponto!” Dona Celeste ergue a taça. Só uma das orelhas tem brinco.' },
    vale: { room: 'salao', title: 'Vale de jogo', text: '“Devo ao Sr. Nogueira doze contos de réis. Pago até sexta. Otávio Valadares.” Escrito nas costas de um guardanapo, com mancha de champanhe.' },
    bloco: { room: 'hall', title: 'Bloco do telefone', text: 'O recado foi arrancado, mas o lápis marcou a folha de baixo: “22h05, Nogueira. Até sexta, sem falta!!!”' },
    bandeja: { room: 'cozinha', title: 'Bandeja do chá', text: 'O bule de camomila está limpo: nada de pó branco aqui dentro. O que quer que tenha sido, foi direto na xícara do doutor.' },
    nota: { room: 'cozinha', title: 'Nota de entrega', text: '“Armazém São José: 3 caixas de tomate e 1 barra de gelo. Entregue às 21h35. Recebido por: Severino.”' },
    vaso: { room: 'jardim', title: 'Orquídea recém-plantada', item: 'Pedra enterrada', text: 'A terra deste vaso está fofa e escura; a dos outros, seca. Quem troca orquídea de vaso no meio de uma festa?', after: 'A Estrela de Minas! Só que… há uma bolhinha de ar bem no meio da pedra. Diamante não tem bolha. Isto é vidro.' },
    luvas: { room: 'jardim', title: 'Luvas de jardim', text: 'Terra ainda úmida nas pontas dos dedos. São luvas pequenas, com um “C” bordado no punho.' },
    joias: { room: 'quarto', title: 'Caixa de joias', text: 'Uma caixinha de nogueira com um cartão: “Para minha Celeste, com fecho de ouro desta vez. Seu Augusto.” Está destrancada.', after: 'Um colar e um único brinco de pérola, com fecho de ouro. O lugar do par está vazio.' },
    sonifero: { room: 'quarto', title: 'Latinha de sonífero', text: '“Pó Bom Sono. Uma dose ao deitar.” A tampa é de encaixe. Pesa menos do que uma lata cheia deveria.', after: 'Faltam pelo menos três doses, e o pó é branco, de grãos miúdos. A receita está no nome de Celeste Valadares.' },
    gaveta: { room: 'quarto', title: 'Gaveta da escrivaninha', item: 'Recibo de 1948', text: 'A gaveta do meio está emperrada, como se alguém a fechasse sempre às pressas.', after: 'Um recibo de 1948: “Vendida a gema Estrela de Minas. Entregue réplica em vidro lapidado. Vendedora: C. V. Comprador: V. Valadares.” Ninguém da família tem nome com V.' },
    metade: { room: 'hall', title: 'A outra metade da carta', text: '“…é uma réplica de vidro, muito bem-feita. A verdadeira deve ter sido trocada há anos. Se quiser, conto tudo ao Dr. Paiva amanhã cedo. Vidal, joalheiro.”', hidden: true },
  },

  // ---- o que o Inspetor Barros diz quando falta mexer em alguma coisa (nada na tela avisa) ----
  nudge: {
    relogio: 'Aquele relógio parado me incomoda. A portinhola de vidro não estava encostada por acaso. Eu enfiaria a mão ali.',
    quadro: 'Um quadro torto me dá aflição. Se eu fosse você, punha a mão na moldura e empurrava para ver o que acontece.',
    vaso: 'Terra fofa é terra mexida. Quando eu era menino, cavava com os dedos mesmo.',
    joias: 'Caixinha de joias fechada não conta nada. Já levantou a tampa?',
    sonifero: 'Latinha se julga por dentro. Puxe a tampa para cima e dê uma olhada.',
    gaveta: 'Gaveta emperrada é gaveta com segredo. Puxe com vontade.',
  },

  // ---- detalhes para achar girando o item na mão: at = ponto do objeto (tools/items.py) ou uv = lugar no papel (back = verso);
  // po = só aparece com o pó de digitais; open = só com a tampa aberta ----
  details: {
    augusto: [{ key: 'oculos', uv: [.50, .33], title: 'De óculos no rosto', text: 'Ele dormiu de óculos, no meio da leitura. O sono veio de repente, sem dar tempo nem de tirá-los.' }],
    xicara: [
      { key: 'graos', title: 'Grãos no pires', text: 'Miúdos, brancos e sem cheiro. Açúcar já teria derretido no chá quente. Isto não é açúcar.' },
      { key: 'fundo', title: 'Marca da porcelana', text: '“Serra Azul, Minas, 1909.” O ano do casamento. É a xícara de estimação do doutor: todos na casa sabem qual é a dele.' },
      { key: 'digital', po: true, title: 'Digital na xícara', text: 'Um polegar largo, com uma cicatriz pequena. É do próprio doutor. Quem mexeu no chá nem precisou pegar na xícara.' }],
    carta: [
      { key: 'lacre', uv: [.78, .76], title: 'Lacre com um V', text: 'Cera de primeira, sinete de joalheiro. O V pode ser um nome… ou um sobrenome.' },
      { key: 'rasgo', uv: [.45, .965], title: 'Rasgo recente', text: 'As fibras ainda estão soltas e claras. A carta foi rasgada hoje, com a mão, num gesto só.' },
      { key: 'verso', uv: [.40, .42], back: true, title: 'Anotação a lápis', text: '“Outra vez isto? A. V.” É a letra do doutor. Outra vez? Então não é a primeira vez que ele ouve falar do assunto.' }],
    relogio: [{ key: 'hora', uv: [.52, .30], title: 'Ponteiros', text: 'O das horas está um fio fora do lugar para 22h15. Num relógio que parou sozinho, os dois ponteiros combinam.' }],
    quadro: [{ key: 'moldura', uv: [.20, .50], title: 'Moldura', text: 'A borda da esquerda está gasta e brilhante. Este quadro é afastado há anos, sempre pelo mesmo lado.' }],
    brinco: [
      { key: 'gancho', title: 'Gancho torto', text: 'Ouro novo, macio, entortado para fora. Enganchou em alguma coisa alta: um batente de porta, ou a borda de um cofre.' },
      { key: 'violeta', title: 'Florzinha no fecho', text: 'Cinco pétalas esmaltadas de azul. É uma violeta. Joia sob encomenda, feita para alguém em especial.' }],
    foto: [
      { key: 'pose', uv: [.50, .36], title: 'Meio de lado', text: 'Num brinde, todo mundo olha para a frente. Ela virou o rosto bem na hora do clique, como quem esconde um lado.' },
      { key: 'verso', uv: [.42, .56], back: true, title: 'Verso da foto', text: '“Revelada às 22h20. 1 brinco só?” Lia também reparou, e não contou para ninguém.' }],
    vale: [
      { key: 'mancha', uv: [.83, .66], title: 'Marca de taça', text: 'Um círculo de champanhe por cima da tinta. A dívida foi assinada antes, no meio da festa.' },
      { key: 'verso', uv: [.45, .60], back: true, title: 'Contas no verso', text: '“Pedir ao papai? não. Pedir à Lia? pior.” Quem planeja pedir dinheiro emprestado não está contando com um diamante.' }],
    bloco: [
      { key: 'lapis', title: 'Lápis mordido', text: 'A ponta está gasta de um lado só: foi com ele que o recado apareceu. As marcas de dente são de quem ouve má notícia.' },
      { key: 'recado', uv: [.50, .42], title: 'Letra afundada', text: 'A folha de cima foi escrita com força, em pé, com o fone no ombro..' }],
    bandeja: [{ key: 'bule', uv: [.55, .33], title: 'Bule', text: 'Tampa seca e bico limpo. O chá saiu daqui sem nada além de camomila.' }],
    nota: [
      { key: 'hora', uv: [.48, .55], title: 'Hora da entrega', text: '21h35. Conferir, assinar e carregar uma barra de gelo leva uns cinco minutos. Nesse tempo, a cozinha ficou vazia.' },
      { key: 'verso', uv: [.45, .44], back: true, title: 'Manchas de água', text: 'O gelo pingou no papel enquanto Severino assinava. A história dele bate com a entrega.' }],
    vaso: [
      { key: 'bolha', title: 'Bolhinha de ar', text: 'Presa bem no meio da pedra. Diamante nasce debaixo da terra; bolha nasce em forno de vidraceiro.' },
      { key: 'aresta', title: 'Aresta gasta', text: 'As quinas estão arredondadas de tanto pano e polimento. Um diamante não se gasta assim nem em cem anos.' }],
    luvas: [
      { key: 'mono', title: 'Um C bordado', text: 'Fio dourado, ponto caprichado. Bordado de presente, não de loja.' },
      { key: 'terra', title: 'Terra nas pontas', text: 'Escura, úmida e com fiapos de raiz. É terra de vaso, não de canteiro.' },
      { key: 'forro', title: 'Costas da luva', text: 'Limpas e secas. Quem usou as luvas cavou depressa e pouco: só a ponta dos dedos entrou na terra.' }],
    joias: [
      { key: 'fundo', title: 'Etiqueta da joalheria', text: '“Vidal, joalheiro. Par nº 57, com violeta.” Vidal… Um nome com V.' },
      { key: 'par', open: true, title: 'O lugar vazio', text: 'Dois encaixes no veludo, e só um ocupado. O outro ainda está fundo: o par saiu daqui hoje.' },
      { key: 'digital', po: true, lid: true, title: 'Digitais na tampa', text: 'Uma mão pequena, várias vezes, e por cima uma mão grande. Um presente aberto muitas vezes, com carinho.' }],
    sonifero: [
      { key: 'fundo', title: 'Etiqueta da farmácia', text: 'Trinta doses, compradas em 6 de maio, segunda-feira. Ainda era para estar quase cheia.' },
      { key: 'nivel', open: true, title: 'Nível do pó', text: 'A marca na lata mostra onde o pó estava. Falta bem mais que uma colherada, e a beirada está toda respingada.' },
      { key: 'digital', po: true, lid: true, title: 'Digitais na lata', text: 'Só uma mão, pequena, de ponta a ponta. Ninguém mais abriu esta latinha.' }],
    gaveta: [
      { key: 'comprador', uv: [.60, .80], title: 'V. Valadares', text: 'A assinatura é firme e sem pressa. Quem assinou assim já tinha usado esse nome outras vezes.' },
      { key: 'verso', uv: [.50, .45], back: true, title: 'Carimbo do banco', text: '“Hipoteca quitada, 4 de novembro de 1948.” Um dia depois da venda da pedra. O dinheiro salvou a casa.' }],
    metade: [
      { key: 'vidal', uv: [.50, .66], title: 'Assinatura', text: '“Vidal, joalheiro.” Então o V do lacre é dele.' },
      { key: 'verso', uv: [.45, .52], back: true, title: 'Rascunho de manchete', text: '“Escândalo no casarão?”, riscado. “Forte demais.” Lia começou a escrever a notícia e parou.' }],
  },

  // ---- falas importantes: viram bilhetes no casaco ----
  notes: {
    n_lia: { who: 'lia', title: 'Lia e o relógio', text: 'Ouviu o relógio da biblioteca bater às dez. Às 22h15, na hora do brinde, ele não bateu.' },
    n_brinde: { who: 'celeste', title: 'Celeste e o brinde', text: 'Garante que às 22h15 em ponto estava no salão, propondo o brinde na frente de todos.' },
    n_porta: { who: 'severino', title: 'Severino e a bandeja', text: 'Deixou a xícara servida e sozinha às 21h35, enquanto recebia o gelo. Dona Celeste passou pela cozinha nessa hora.' },
    n_cofre: { who: 'severino', title: 'Severino e o cofre', text: 'Só o doutor e Dona Celeste sabem a combinação.' },
    n_fone: { who: 'otavio', title: 'Otávio ao telefone', text: 'Às 22h05 estava no hall, ao telefone. Viu a porta da biblioteca se fechar e sentiu perfume de violeta.' },
  },

  // ---- deduções: qualquer par listado em `pairs` serve ----
  deductions: {
    hora: { title: 'O relógio mente', pairs: [['relogio', 'n_lia']], text: 'Se o relógio estivesse andando às 22h15, teria batido o quarto de hora. Ele foi parado antes, e os ponteiros foram postos em 22h15 de propósito. O roubo aconteceu entre 22h e 22h15.' },
    alibi: { title: 'Um álibi com hora marcada', pairs: [['relogio', 'n_brinde'], ['foto', 'n_brinde']], text: 'Quem mexeu nos ponteiros queria que todos olhassem para as 22h15. Só ajuda uma pessoa: a que tinha a casa inteira de testemunha nesse minuto.' },
    brinco: { title: 'O brinco já tinha caído', pairs: [['brinco', 'foto'], ['foto', 'joias'], ['brinco', 'joias']], text: 'Na foto das 22h15, falta um brinco em Dona Celeste. Ele estava no chão da biblioteca, embaixo do cofre. Ela passou por lá antes do brinde.' },
    carta: { title: 'O segredo do joalheiro', pairs: [['carta', 'metade']], text: 'As duas metades se encaixam: a Estrela de Minas do cofre era de vidro. O doutor tinha acabado de descobrir e ia contar tudo ao advogado pela manhã.' },
    sono: { title: 'O sono veio do quarto', pairs: [['xicara', 'sonifero'], ['augusto', 'sonifero'], ['sonifero', 'n_porta']], text: 'Os grãos do pires são o pó da latinha. E a xícara ficou sozinha na cozinha às 21h35, tempo de sobra para três colheradas.' },
    vidro: { title: 'A Estrela de vidro', pairs: [['gaveta', 'vaso'], ['gaveta', 'metade'], ['gaveta', 'carta'], ['vaso', 'metade']], text: 'A pedra verdadeira foi vendida em 1948, e a família guardou uma cópia sem saber. Ninguém roubou um diamante hoje: alguém escondeu uma mentira de nove anos.' },
    terra: { title: 'Mãos de jardineira', pairs: [['vaso', 'luvas']], text: 'A pedra foi enterrada às pressas por alguém que entende de orquídeas, usando as próprias luvas.' },
  },

  people: {
    lia: { name: 'Lia', role: 'A neta jornalista',
      hello: ['happy', 'Oi! Lia Valadares, do Diário de Minas. Você se importa se eu anotar umas coisinhas enquanto você investiga?'],
      ask: [
        { q: 'Onde você estava às dez?', a: ['neutral', 'Aqui no hall, ouvindo conversa alheia. Ossos do ofício. Às dez fui para o salão buscar a câmera: vovó queria foto do brinde às 22h15 em ponto. Ela repetiu a hora umas três vezes.'] },
        { q: 'Notou alguma coisa estranha?', a: ['suspicious', 'O relógio da biblioteca. Ele bate de quinze em quinze minutos, e dá pra ouvir do salão. Bateu às dez. Às 22h15 eu estava com o dedo no botão da câmera, esperando… e nada.'], note: 'n_lia' },
        { q: 'Como é a sua família?', a: ['happy', 'Vovô é teimoso e doce. Vovó manda em tudo sem levantar a voz. Tio Otávio deve dinheiro até pro padeiro. E o Severino sabe de tudo, mas só conta se você perguntar direito.'] },
      ],
      react: {
        carta: ['nervous', 'Tá bom, tá bom! Achei a outra metade no cesto de papel do hall. Eu ia publicar. Toma, fica com ela. Mas a carta já estava rasgada quando eu cheguei, juro!', { clue: 'metade' }],
        relogio: ['suspicious', 'Parado em 22h15? Mas ele não bateu às 22h15! Eu estava esperando a batida pra tirar a foto.', { note: 'n_lia' }],
        brinco: ['neutral', 'Parece da vovó. Mas os dela sempre tiveram fecho de prata… A não ser que o vovô tenha dado um par novo de aniversário de casamento.'],
        joias: ['surprised', 'Fecho de ouro? Então o par era novo! Eu nem reparei.'],
        foto: ['happy', 'Essa é minha! Saiu boa, né? Reparou que a vovó ficou de lado? Ela nunca fica de lado em foto.'],
        gaveta: ['surprised', '“V. Valadares”? Não existe nenhum. Eu fiz a árvore genealógica da família pro jornal. Isso daria uma manchete.'],
        vaso: ['surprised', 'A Estrela no meio das orquídeas? E de vidro?! Me empresta o seu lápis.'],
        vale: ['neutral', 'Doze contos? Esse mês ele até que se comportou.'],
      }, other: ['neutral', 'Hm, isso não me diz nada. Mas posso anotar?'] },
    barros: { name: 'Inspetor Barros', role: 'Polícia de Minas', inspector: true,
      hello: ['happy', 'Detetive Íris! Que bom. Eu já interroguei o bolo, e ele não sabe de nada. Olhe os cômodos, converse com a família e costure uma pista na outra, aí no seu casaco. Quando tiver certeza, me procure.'],
      ask: [
        { q: 'O que já se sabe?', a: ['neutral', 'O doutor tomou o chá de sempre e apagou. O cofre está vazio e não foi arrombado. As portas estão trancadas desde as dez. O diamante ainda está nesta casa.'] },
        { q: 'Quem são os suspeitos?', a: ['suspicious', 'A esposa, Dona Celeste, no jardim de inverno. O filho Otávio, no salão. A neta Lia, aqui no hall. E o mordomo Severino, na cozinha. Todos muito educados. É isso que me preocupa.'] },
      ], react: {}, other: ['neutral', 'Interessante. Já tentou costurar isso com outra pista?'] },
    celeste: { name: 'Dona Celeste', role: 'A esposa',
      hello: ['neutral', 'Detetive, que bom que veio. Meu marido dorme como um anjo. Já aquele diamante, receio que não volte sozinho.'],
      ask: [
        { q: 'Onde a senhora estava?', a: ['neutral', 'Aqui, com as minhas orquídeas. Elas não gostam de barulho de festa. E às 22h15 em ponto eu estava no salão, propondo o brinde. Há uma foto, inclusive. Todos viram.'], note: 'n_brinde' },
        { q: 'Quem prepara o chá do doutor?', a: ['neutral', 'O Severino, há trinta e um anos. Augusto não aceita de mais ninguém. Diz que o meu fica aguado.'] },
        { q: 'O que o diamante significa para a família?', a: ['sad', 'Quando a seca de 48 quase levou esta casa, todo mundo dizia: “ao menos temos a Estrela”. É engraçado como uma pedra segura uma família em pé. Mesmo sem fazer nada.'] },
      ],
      react: {
        brinco: ['nervous', 'Pérolas? Ah… muitas senhoras usam pérolas, detetive. Eu nem entrei na biblioteca hoje.'],
        foto: ['nervous', 'Saí de lado. Que pena. O brinco? Deve ter caído na dança.'],
        joias: ['nervous', 'O Augusto me deu nesta semana. Eu… devo ter perdido o par na festa. Ainda não tive coragem de contar a ele.'],
        carta: ['suspicious', 'Um “V”? Nesta casa todo mundo é Valadares. Até o gato, se deixassem.'],
        metade: ['sad', 'Então ele já sabia. Ele leu isso hoje e ainda assim me tirou para dançar.'],
        xicara: ['neutral', 'Augusto toma camomila toda noite. Pergunte ao Severino.'],
        sonifero: ['nervous', 'Eu durmo mal, detetive. Nesta idade, quem não dorme mal? Três doses? Devo ter derramado.'],
        relogio: ['suspicious', '22h15? Pois veja: nesse minuto eu estava com a taça na mão, diante de quarenta pessoas.', { note: 'n_brinde' }],
        vaso: ['surprised', 'No meu vaso?! Que… que lugar estranho para se guardar uma joia.'],
        luvas: ['nervous', 'São minhas, claro. Tudo aqui é meu. Uma orquídea não escolhe hora para trocar de vaso.'],
        gaveta: ['sad', 'Onde… onde você achou isso? Foi há muito tempo. Havia uma hipoteca. É só o que eu vou dizer.'],
      }, other: ['neutral', 'Não vejo o que isso tenha a ver comigo, detetive. Quer uma muda de orquídea?'] },
    otavio: { name: 'Otávio', role: 'O filho boa-vida',
      hello: ['happy', 'Detetive! Aceita um champanhe? Não? Mais pra mim, então.'],
      ask: [
        { q: 'Onde você estava às dez?', a: ['happy', 'Aqui, animando a festa! Pergunte a qualquer um. Quer dizer, a qualquer um que ainda estivesse em pé.'] },
        { q: 'Você se dá bem com seu pai?', a: ['sad', 'Ele diz que eu tenho “potencial”. Fala isso desde 1931. Mas é meu pai, detetive. Eu nunca daria nem um susto nele. Bom, só o susto da conta do bar.'] },
        { q: 'Sabe a combinação do cofre?', a: ['neutral', 'Eu? Papai troca de assunto quando eu entro na biblioteca. Só mamãe sabe. E olhe lá.'] },
      ],
      react: {
        vale: ['nervous', 'Ah. Isso. É uma… aposta entre cavalheiros. Eu devo, sim! Mas quem deve não rouba diamante, detetive. Quem deve pede emprestado à irmã.'],
        bloco: ['nervous', 'Tá bem, confesso: às 22h05 eu estava no hall, implorando prazo por telefone. Vi a porta da biblioteca se fechar devagarinho. E senti um perfume de violeta. Não quis falar porque… porque eu conheço esse perfume.', { note: 'n_fone' }],
        quadro: ['surprised', 'O cofre, aberto? Sem arrombar? Então não fui eu mesmo. Eu teria usado um pé de cabra.'],
        relogio: ['suspicious', '22h15? Nessa hora mamãe fazia o brinde. Ela mandou parar até a música. Nunca vi tanta pontualidade.'],
        carta: ['suspicious', 'Tem cara de assunto de advogado. E assunto de advogado tem cara de problema.'],
        metade: ['surprised', 'De vidro?! Eu cresci pedindo empréstimo com base naquela pedra!'],
        foto: ['happy', 'Olha eu ali atrás, de gravata torta. Mamãe está linda. Meio de lado, mas linda.'],
        vaso: ['surprised', 'No meio das plantas? Eu procurei até dentro do piano!'],
      }, other: ['happy', 'Não faço ideia, detetive. Mas brindo a isso.'] },
    severino: { name: 'Severino', role: 'O mordomo',
      hello: ['neutral', 'Sirvo esta família há trinta e um anos, detetive. Estou às suas ordens. Só peço que não encoste no fogão.'],
      ask: [
        { q: 'Como foi o chá do doutor?', a: ['neutral', 'Servi a xícara às 21h30 e levei a bandeja às 21h40, como todas as noites. Ele agradeceu e pediu para ficar sozinho com uma carta.'] },
        { q: 'A xícara ficou sozinha?', a: ['nervous', 'Por uns minutos, sim. Às 21h35 tocaram na porta de serviço: era o gelo do armazém. Quando voltei, Dona Celeste estava saindo da cozinha. Tinha vindo buscar… um copo d’água, disse ela.'], note: 'n_porta' },
        { q: 'Quem sabe a combinação do cofre?', a: ['suspicious', 'O doutor e Dona Celeste. Mais ninguém. Eu tiro o pó do quadro, mas olho para o outro lado.'], note: 'n_cofre' },
      ],
      react: {
        xicara: ['nervous', 'Grãos brancos? Eu jamais… O chá saiu limpo do bule. Mas a xícara ficou servida enquanto eu atendia a porta.', { note: 'n_porta' }],
        bandeja: ['neutral', 'Pode examinar o bule à vontade. Está como deixei.'],
        nota: ['neutral', '21h35, exatamente. Assinei e voltei. Dona Celeste estava de saída da cozinha.', { note: 'n_porta' }],
        relogio: ['suspicious', 'Parado? Eu dei corda nele hoje de manhã. Aquele relógio não para, detetive. Param com ele.'],
        quadro: ['neutral', 'Só o doutor e Dona Celeste sabem a combinação.', { note: 'n_cofre' }],
        sonifero: ['sad', 'É da patroa. Eu mesmo busco na farmácia. Uma latinha dura dois meses. Esta é de segunda-feira.'],
        luvas: ['suspicious', 'Lavei essas luvas hoje cedo. Estavam limpas, no gancho.'],
        gaveta: ['sad', '1948… Foi o ano em que o banco veio medir as janelas. E, de repente, não veio mais. Eu nunca perguntei.'],
        brinco: ['neutral', 'O doutor encomendou um par assim. Buscou na terça, todo prosa.'],
      }, other: ['neutral', 'Lamento, detetive. Disso eu não tenho notícia.'] },
  },

  // ---- onde cada pessoa está ----
  at: { lia: 'hall', barros: 'hall', celeste: 'jardim', otavio: 'salao', severino: 'cozinha', augusto: 'biblioteca' },

  // ---- detalhes para olhar, sem valor de prova; o terceiro texto aparece quando alguém mexe ----
  looks: {
    gato: ['O gato', 'Preto, elegante e nada disposto a depor. Chama-se Delegado.'],
    globo: ['Globo terrestre', 'Alguém marcou Minas Gerais com um pontinho dourado. O resto do mundo está empoeirado.', 'Gira macio. Por baixo do Japão, alguém escreveu a lápis: “Augusto, um dia a gente vai.”'],
    lareira: ['Lareira', 'O fogo estala. Nenhum papel queimado nas cinzas: a outra metade da carta não veio parar aqui.'],
    retrato_familia: ['Retrato da família', 'Dr. Augusto e Dona Celeste no dia em que compraram o casarão. Ela sorri, mas aperta as mãos com força.', 'Atrás, só parede e um prego torto. Nem todo quadro esconde um cofre.'],
    escada: ['Escadaria', 'Leva ao quarto de Dona Celeste. O tapete range no quarto degrau.'],
    piano: ['Piano de cauda', 'A partitura aberta é “Feitiço da Vila”. Alguém deixou uma taça em cima. Severino vai ter um infarto.'],
    bolo: ['Bolo de aniversário', 'Três andares, setenta velinhas e ninguém teve coragem de cortar. Está com uma cara ótima.'],
    champanhe: ['Torre de champanhe', 'Trinta taças equilibradas. Melhor investigar de longe.'],
    gramofone: ['Gramofone', 'O disco parou no meio de um samba. Foi quando deram pela falta do doutor.', 'O samba volta do meio do compasso. Por um instante, a festa parece que nem parou.'],
    fogao: ['Fogão de lenha', 'Ainda quente. Cheira a café, pão de queijo e segredo.'],
    fonte: ['Fonte', 'A água cai sem pressa. Dá para entender por que Dona Celeste se esconde aqui.'],
    casamento: ['Foto de casamento', '“1909.” Ela ri, ele olha para ela. Nenhum dos dois olha para a câmera.', 'Atrás do quadro, um trevo seco preso com alfinete. Está ali há quase cinquenta anos.'],
    cama: ['Cama de dossel', 'Dois travesseiros, um bem mais amassado que o outro.', 'Embaixo dele, um lenço bordado, ainda úmido, com perfume de violeta. Alguém chorou aqui hoje.'],
  },

  accuse: {
    culprit: 'celeste',
    motives: [['vidro', 'Esconder que a Estrela era de vidro'], ['divida', 'Pagar uma dívida de jogo'], ['jornal', 'Conseguir uma grande reportagem'], ['magoa', 'Vingar trinta e um anos de serviço']], motive: 'vidro',
    proofs: [['foto', 'A foto do brinde'], ['vale', 'O vale de jogo'], ['nota', 'A nota de entrega'], ['bandeja', 'A bandeja do chá']], proof: 'foto',
    wrong: {
      otavio: 'Otávio perde a cor, mas Barros balança a cabeça: “Às 22h05 ele estava pendurado no telefone. A telefonista confirma cada súplica. E ele não sabe a combinação.”',
      lia: 'Lia ri de nervoso. Barros coça o bigode: “Ela estava montando a câmera na frente de quarenta convidados. E quem rouba não guarda metade da carta para publicar.”',
      severino: 'Severino endireita a gravata, ofendido em silêncio. Barros suspira: “A patrulha viu o homem lavando panela até as dez e meia. E, em 31 anos, nunca faltou uma colher.”',
    },
    wrongMotive: 'O motivo não convenceu ninguém, mas a acusação ficou de pé.', wrongProof: 'A prova era fraca; Barros precisou completar o raciocínio.',
  },
  ending: [
    ['celeste', 'sad', 'Está bem. Fui eu. Em 48 o banco ia levar a casa. Vendi a Estrela e pus uma cópia de vidro no lugar. Nove anos com medo de uma pedra.'],
    ['celeste', 'sad', 'Hoje chegou a carta do joalheiro. Eu só queria mais uma noite. Uma festa inteira sem ele saber o que eu fiz.'],
    ['augusto', 'neutral', '…Celeste? Que barulheira. Eu sei da pedra desde 1950, mulher. Vidro não corta espelho. Achei que, se você não contava, era porque doía.'],
    ['celeste', 'surprised', 'Você sabia? E esse tempo todo você… você mostrava a Estrela às visitas!'],
    ['augusto', 'happy', 'Mostrava, ué. Eu sempre disse que a estrela de Minas era a minha. Nunca disse que era a pedra. Agora, alguém corta esse bolo?'],
    ['barros', 'happy', 'Caso encerrado, e sem ninguém preso. Só uma coisa me tira o sono, detetive: o recibo de 1948.'],
    ['barros', 'suspicious', '“Comprador: V. Valadares.” Não existe nenhum Valadares com V. Então quem está com a verdadeira Estrela de Minas?'],
  ],
  next: 'Continua no Capítulo 2',
  chapters: [{ n: 1, title: 'A Estrela de Minas', text: 'Um casarão, uma tempestade e um diamante que sumiu entre o chá e o bolo.', room: 'fachada' }, { n: 2, title: 'O Homem com V', text: 'Quem comprou a verdadeira Estrela, em 1948?', soon: true }],
  tips: ['O verso de um papel às vezes conta mais que a frente.', 'O pó só pega digital em coisa lisa: louça, lata, madeira encerada.', 'Quadro, tampa, portinhola, terra: ninguém avisa o que está solto. Mexa.', 'O gato gosta de carinho. O gramofone, de corda.', 'Mostre as pistas para mais de uma pessoa. Cada uma lembra de uma coisa.', 'Empacou? O Inspetor Barros sempre tem uma dica.', 'Todo mundo nesta casa esconde alguma coisa. Quase ninguém é culpado.', 'O nome do gato é Delegado. Ele não aceita suborno.'],
  news: { paper: 'Diário de Minas', date: 'Minas Gerais, domingo, 12 de maio de 1957', head: 'Estrela de Minas era de vidro, e o doutor já sabia', sub: 'Detetive Íris resolve o caso do casarão antes de cortarem o bolo', by: 'Por Lia Valadares', text: 'A festa de 70 anos do Dr. Augusto Valadares terminou com abraço, chuva e bolo de três andares. Ninguém foi preso. O Inspetor Barros procura agora quem assinou “V. Valadares” em um recibo de 1948.' },
};
