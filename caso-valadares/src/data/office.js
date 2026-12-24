// O escritório da Íris: telefonemas, mural, pontas soltas e guarda-roupa. Como nos casos, toda a história mora aqui.
export const OFFICE = {
  sofa: ['Sofá de dia, cama quando o caso aperta. A manta é da vó, e a mola do meio tem opinião própria.', 'Sol na janela e pão saindo do forno lá embaixo. Dormir agora seria quase um crime.'],
  name: 'Escritório da Íris', place: 'Belo Horizonte, em cima de uma padaria',
  // ---- telefonemas: when = condição (ver office.js) ----
  calls: {
    comeco: { who: 'barros', where: 'Ao telefone', lines: [
      ['iris', 'Íris, investigações. Se for engano, conte assim mesmo.'],
      ['nervous', 'Detetive, é o Barros. Estou num casarão, no meio de um temporal, com um cofre vazio e um bolo inteiro.'],
      ['iris', 'E qual dos dois preocupa o senhor?'],
      ['suspicious', 'O bolo está sob vigilância. O diamante, não está em lugar nenhum. E o dono da festa não acorda.'],
      ['iris', 'Não deixe ninguém sair.'],
      ['neutral', 'Ninguém quer sair. A senhorita não viu a chuva. O endereço está no mapa. Traga guarda-chuva.']] },
    volta: { who: 'barros', where: 'Ao telefone', lines: [
      ['happy', 'Detetive! O formulário voltou. Escreveram: “Vítima e ladrão não podem ser a mesma pessoa.”'],
      ['iris', 'E o que o senhor respondeu?'],
      ['neutral', 'Mandei a fatia da ponta em anexo. Descanse. Se alguém sumir com alguma coisa em Minas, a senhorita vai ser a primeira a saber.']] },
    volta2: { who: 'barros', where: 'Ao telefone', lines: [
      ['happy', 'Detetive! O feijão do falecido chegou à delegacia. Com couve e torresmo, conforme o regulamento.'],
      ['iris', 'Que regulamento?'],
      ['neutral', 'O que eu escrevi hoje de manhã.'],
      ['sad', 'O delegado repetiu duas vezes. Pediu para eu não contar quem era.']] },
    chamado3: { who: 'barros', where: 'Ao telefone, cochichando', lines: [
      ['nervous', 'Detetive. É o Barros. Fale baixo, que aqui tem freira.'],
      ['iris', 'Onde é aqui, inspetor?'],
      ['sad', 'Sanatório Boa Vista. Me internaram. Foram só seis pamonhas.'],
      ['iris', 'Boa Vista? Como a companhia que comprou Sereno?'],
      ['suspicious', 'Isso eu não sei. Eu sei que o meu vizinho de leito evaporou. A cama dele está feita. Ninguém faz a cama antes de evaporar.'],
      ['iris', 'Estou indo.'],
      ['neutral', 'A senhorita já almoçou? Não venha sem almoçar. …Irmã! Eu estava só… limpando o telefone.']] },
    chamado4: { who: 'barros', where: 'Ao telefone, de uma estação', lines: [
      ['neutral', 'Detetive. Falo da estação de Boa Vista. O carro não pega. Eu falei com ele, e nada.'],
      ['iris', 'O Noturno sai às dez e quarenta, inspetor.'],
      ['suspicious', 'Uma passagem em nome de Ninguém. E a senhorita vai viajar com ela.'],
      ['iris', 'Alguém comprou esse leito para alguém. Eu quero saber quem bate à porta.'],
      ['sad', 'Vá na frente. Eu alcanço o trem na estrada. Deixei um embrulho na sua cabine.'],
      ['iris', 'Pamonha?'],
      ['neutral', 'São três. A do meio é minha. É para eu ter um motivo para chegar.']] },
    volta4: { who: 'barros', where: 'Ao telefone', lines: [
      ['sad', 'Detetive, hoje às oito eu liguei o rádio. Puseram uma marcha no lugar da novela.'],
      ['iris', 'O senhor está bem?'],
      ['neutral', 'Estou. Só fiquei sentado um pouco. O menino de Santa Rita do Pinhal ganhou manta nova. Dona Filó mandou retrato.'],
      ['suspicious', 'Uma coisa não me sai da cabeça. O caminhão dizia Colégio. Quem é que manda um santo para a escola?'],
      ['iris', 'Alguém que gosta de criança, inspetor. Ou que quer que a gente pense isso.']] },
    volta3: { who: 'barros', where: 'Ao telefone', lines: [
      ['happy', 'Detetive! Recebi alta. O doutor me olhou de óculos novos e disse: “O senhor é o Barros? Achei que fosse maior.”'],
      ['iris', 'E o coração?'],
      ['neutral', 'Está ótimo. Grande. Ele mandou eu parar de correr atrás dos outros.'],
      ['iris', 'E o senhor vai parar?'],
      ['happy', 'Vou andar depressa. A senhorita já almoçou?']] },
    segredo_barros: { who: 'barros', where: 'Ao telefone', lines: [
      ['suspicious', 'Detetive, li o seu bilhete sobre o Sacristão. Li duas vezes, de porta fechada.'],
      ['iris', 'E o que vai fazer com ele?'],
      ['neutral', 'Arquivei. Naquela gaveta que emperra. Faz onze anos que ninguém abre.'],
      ['sad', 'Minha mãe rezava para um dos santos que voltaram. Isso não entra no relatório.'],
      ['happy', 'Mandei uma capa da delegacia para a senhorita. Está seca. É o maior elogio que nós temos.']] },
    segredo_severino: { who: 'severino', where: 'Ao telefone', lines: [
      ['neutral', 'Boa noite, detetive. Telefono a respeito de um prato que a senhorita achou, examinou e devolveu ao armário.'],
      ['iris', 'Não me lembro de prato nenhum.'],
      ['happy', 'Exatamente. É um prazer falar com alguém preciso.'],
      ['neutral', 'Tomei a liberdade de lhe mandar um casaco. O forro foi feito por freiras. Elas também não se lembram de nada.'],
      ['sad', 'Faltam dois santos, detetive. Depois disso, talvez eu aceite o relógio de ouro.']] },
  },
  silent: ['Só o tom de linha. Belo Horizonte inteira dorme, ou finge.', 'Ninguém na linha. A telefonista manda lembranças.', 'Mudo. Lá embaixo, o padeiro acabou de ligar o forno.'],
  type: ['Máquina de escrever', 'O relatório começa bem: “A chuva não ajudou.” Depois disso, só três cafés e um desenho do Barros de chapéu.'],
  type2: ['Máquina de escrever', 'Relatório do caso Valadares, última linha: “Ladrão: a vítima. Vítima: a mesma. Prejuízo: um bolo.” O arquivo devolveu com um ponto de interrogação.'],
  type3: ['Máquina de escrever', 'Relatório de Sereno, última linha: “Vítima: sessenta quilos de feijão. Testemunha: um papagaio.” Desta vez o arquivo devolveu sem ponto de interrogação. Acho que desistiram.'],
  type4: ['Máquina de escrever', 'Relatório da serra, última linha: “Réu: em pé. Vítima: um hospital inteiro. Prova: um raio X do que não estava lá.” O arquivo mandou perguntar se eu estou dormindo bem.'],
  type5: ['Máquina de escrever', 'Relatório do Noturno, última linha: “Passageiros no quadro: oito. Pessoas: seis. Atraso: quatro minutos, por decisão do chefe.” O arquivo perguntou se o neném vai depor.'],

  // ---- o mural: um retrato por caso ----
  cases: [
    { id: 'cap1', n: 1, title: 'A Estrela de Minas', town: 'Casarão Valadares', at: [512, 640], date: '11 de maio de 1957', room: 'fachada', text: 'Uma festa de setenta anos, um cofre aberto e um diamante que sumiu entre o chá e o bolo.', who: 'Dr. Augusto Valadares', role: 'Dono da casa, vítima e ladrão', face: 'augusto',
      why: 'A Estrela era de vidro desde 1948. Na segunda-feira, um homem do museu diria isso em voz alta. Ele preferiu roubar a si mesmo a ver a esposa passar vergonha.',
      how: 'Tomou quatro doses do sonífero dela, adiantou a própria inocência e enterrou a pedra num vaso do jardim de inverno.', end: 'Ninguém foi preso. O bolo não resistiu.', verdict: 'Perdoado antes da sobremesa' },
    { id: 'cap2', n: 2, title: 'O Homem com V', town: 'Sereno do Mato Dentro', at: [745, 268], date: '13 de junho de 1957', need: 'cap1', room: 'praca', text: 'Um telegrama sem assinatura, um velório em noite de festa e um nome que a família Valadares jura não conhecer.', who: 'Fausto Leme', role: 'Tabelião, orador e padrinho de meia cidade', face: 'fausto',
      why: 'Vendeu quatro terrenos do Seu V., certo de que um homem que ninguém via também não ia reclamar. Só não contava que o dono fosse dona.',
      how: 'Treinou uma assinatura só e a copiou quatro vezes. No velório, a cidade olhou para os foguetes. Ele olhou para o testamento, esbarrou na tampa e saiu com um pedaço do morto no sapato.', end: 'O falecido foi servido com couve e torresmo.', verdict: 'Preso com um feijão no sapato' },
    { id: 'cap3', n: 3, title: 'O Leito 9', town: 'Sanatório Boa Vista', at: [420, 330], date: '19 de julho de 1957', need: 'cap2', room: 'portaria', text: 'Um paciente recebeu visita a semana inteira e sumiu da cama. Ninguém concorda sobre a cara dele.', who: 'Comendador Aristeu', role: 'Paciente, contador de histórias e dono da Companhia Boa Vista', face: 'aristeu',
      why: 'Sarou em 1949 e não havia ninguém à espera dele na porta. Ficou. Depois descobriu que um homem deitado pode comprar uma serra inteira sem ninguém desconfiar.',
      how: 'Trocou o remédio dos outros por água com açúcar, vendeu as ampolas com o nome de batatas e comprou a água de que o sanatório vivia. Tudo a menos de trinta e dois passos da cama.', end: 'O leito 9 agora é de quem precisar.', verdict: 'Preso em pé, por conta própria' },
    { id: 'cap4', n: 4, title: 'O Noturno', town: 'Em algum ponto da linha do trem', at: [235, 505], date: '25 de julho de 1957', need: 'cap3', room: 'bagagem', text: 'Uma passagem de vagão-leito em nome de Ninguém, doze caixas de batata que não levam batata e um trem que nunca atrasou.', who: 'Glória Magnani', role: 'Estrela do rádio, viúva nas horas vagas', face: 'gloria',
      why: 'A novela acabou e ninguém telefonou, a não ser um homem muito educado. Ele oferecia uma viagem por mês, um véu e um papel. Era o único papel que restava.',
      how: 'Comprou dois leitos com uma porta no meio e trocou de pessoa em quatro minutos. Desceu do trem para cem fãs e subiu por trás para ninguém. O bagageiro viu as etiquetas novas. Ela chorou, serviu um café e o pregou numa caixa com três furos.', end: 'Onze santos voltaram para casa. Um neném também.', verdict: 'Presa por um erro de dicção, que não foi dela' },
  ],

  // ---- pontas soltas: coisas que não ajudam caso nenhum ----
  secrets: {
    santo: { room: 'adega', title: 'Santo de madeira', short: 'Um santo antigo, escondido na palha de uma caixa da adega.', text: 'Um santo de madeira, do tamanho de uma garrafa, deitado na palha como quem espera transporte. Não ajuda em nada no caso do diamante. Mas ninguém guarda santo na adega.',
      details: [
        { key: 'oco', title: 'Santo do pau oco', text: 'Oco por dentro, como os que levavam ouro escondido. Este leva um papelzinho: “Capela das Mercês, altar da esquerda. Falta desde 1949.”' },
        { key: 'cera', title: 'Cera nova', text: 'A madeira tem dois séculos. A cera tem uma semana. Alguém passou horas cuidando de um santo que não é seu.' },
        { key: 'livro', title: 'Livro na mão', text: 'Um cantinho foi colado há pouco, com tanto capricho que só a luz de lado mostra.' }] },
    bilhetes: { room: 'corredor', title: 'Quatro passagens', short: 'Passagens de ônibus marcando a página de um livro de orações, no corredor de cima.', text: 'Quatro passagens de ônibus marcam a página de um livro de orações esquecido na cadeira: Prados, Congonhas, Catas Altas e Tiradentes. Ninguém nesta família anda de ônibus.',
      details: [
        { key: 'quinta', uv: [.27, .36], title: 'Sempre quinta-feira', text: 'Quatro viagens, quatro quintas-feiras. É o dia de folga de alguém.' },
        { key: 'verso', uv: [.42, .50], back: true, title: 'Contas no verso', text: '“Ida 6h10, volta 17h40. Café do doutor: na mesa às 5h. Ele não repara.” Quem escreveu planeja até a própria ausência.' }] },
    recorte: { room: 'cozinha', title: 'Recorte de jornal', short: 'Uma notícia dobrada entre os potes da cozinha, com um erro corrigido a lápis.', text: 'Notícia de abril: santos roubados de igrejas reaparecem no altar, um por um, mais limpos do que saíram. O jornal chama o autor de “Sacristão”. Alguém corrigiu a ortografia a lápis.',
      details: [
        { key: 'lapis', uv: [.55, .88], title: 'Com certeza', text: 'Separado, sem dó. Quem corrige jornal guardado para si mesmo não suporta coisa fora do lugar.' },
        { key: 'verso', uv: [.45, .60], back: true, title: 'Lista no verso', text: '“Faltam três: Mercês, Bom Jesus e o menor de todos.” Não é lista de quem rouba. É lista de quem devolve.' }] },
  },
  links: [
    { pair: ['santo', 'recorte'], title: 'O santo ia, não vinha', text: 'O santo da adega não foi roubado para a casa. Está de saída. Falta desde 1949, foi encerado esta semana, e a próxima parada é o altar da esquerda.' },
    { pair: ['bilhetes', 'recorte'], title: 'Uma cidade por quinta', text: 'Cada passagem bate com uma notícia: o santo volta, e na mesma quinta alguém volta para casa às 17h40.' },
    { pair: ['santo', 'bilhetes'], title: 'Uma mão enluvada', text: 'Encera como quem lustra prata, viaja na folga e deixa o café na mesa antes de sair. Nesta história, só uma pessoa faz as três coisas.' },
  ],
  solved: { title: 'O Sacristão', pic: 'severino', text: ['Severino. Trinta e um anos de casa, luvas brancas e quintas-feiras livres.', 'Durante anos, ladrões levaram santos das igrejas de Minas para enfeitar a sala de gente rica. Severino serve café nessas salas. Ele reconhece, espera, tira de lá e leva de volta. De ônibus.', 'Pela lei, é furto. Pela conta dele, faltam três. E só você sabe.'],
    ask: 'O que a Íris faz com isso?',
    keep: { label: 'Guardar segredo', sub: 'Uma ponta solta que fica solta', done: 'Você tirou a linha do mural e guardou no bolso. Algumas gavetas ficam melhores fechadas.' },
    tell: { label: 'Contar ao Inspetor Barros', sub: 'Ele tem o direito de saber', done: 'Você escreveu um bilhete curto e mandou para a delegacia. Agora é com o Barros. E com a consciência dele.' } },
  boardEmpty: 'Aqui ficam as pontas soltas: coisas estranhas que não ajudam caso nenhum. Por enquanto, só cortiça.',

  // ---- guarda-roupa: [tom, trama, paleta, brilho] de cada tecido; need = o que libera ----
  // fits = em que peça deste conjunto entram a cor da blusa, do cachecol e da calça: [nome da aba, tecido, trama]
  outfits: { label: 'Roupa', list: [
    { id: 'sobretudo', set: '', name: 'Sobretudo', text: 'Gola alta, cachecol e bota. A roupa de sempre, com os bolsos de sempre.', fits: { blusa: ['Blusa', 'sweater'], cachecol: ['Cachecol', 'scarf'], calca: ['Calça', 'trousers'] } },
    { id: 'trench', set: 'trench', name: 'Capa e gravata', text: 'Camisa, gravata e uma capa que já viu muito filme.', fits: { blusa: ['Camisa', 'shirt', 4], cachecol: ['Gravata', 'tie', 6, .5], calca: ['Calça', 'trousers'] } },
    { id: 'saia', set: 'saia', name: 'Saia xadrez', text: 'Gola alta, saia rodada e um casaco que gira junto.', fits: { blusa: ['Blusa', 'sweater'], calca: ['Saia', 'skirt'] } },
    { id: 'japona', set: 'japona', name: 'Japona curta', text: 'Casaco de marinheiro. Minas não tem mar, mas tem vento.', fits: { blusa: ['Blusa', 'sweater'], cachecol: ['Cachecol', 'scarf'], calca: ['Calça', 'trousers'] } },
    { id: 'colete', set: 'colete', name: 'Três peças', text: 'Colete, gravata-borboleta e nenhuma vontade de sorrir para a foto.', need: ['medalha', 'digital', 'Medalha “Mão na massa”'], fits: { blusa: ['Camisa', 'shirt', 4], cachecol: ['Gravata', 'tie', 6, .8], calca: ['Calça', 'trousers'] } },
    { id: 'gala', set: 'gala', name: 'Noite de festa', text: 'Vestido de veludo, pérolas e casaco longo. Os bolsos continuam fundos.', need: ['caso', 'cap1', 'Resolva “A Estrela de Minas”'], fits: { blusa: ['Vestido', 'dress', 5, .35] } }] },
  hair: { label: 'Penteado', list: [
    { id: 'wavy', name: 'Solto', text: 'Ondas soltas, repartido de lado.' }, { id: 'rabo', name: 'Rabo de cavalo', text: 'Preso no alto. Bom para correr atrás de alguém.' }, { id: 'coque', name: 'Coque baixo', text: 'Dois grampos e muita convicção.' }, { id: 'bob', name: 'Chanel', text: 'Franja reta e corte no queixo. Ninguém discute com esse cabelo.' },
    { id: 'tranca', name: 'Trança', text: 'Por cima do ombro, bem apertada, como um bom álibi.', need: ['medalha', 'prosa', 'Medalha “Boa de prosa”'] }, { id: 'curto', name: 'Curtinho', text: 'Curto na nuca, atrevido na frente.', need: ['medalha', 'mentira', 'Medalha “Nariz comprido”'] }] },
  dye: { label: 'Cor do cabelo', list: [
    { id: 'castanho', name: 'Castanho', set: {} }, { id: 'preto', name: 'Preto', set: { hair: [.24, 0, 12, .62], brow: [.18, 0, 12, 0] } }, { id: 'ruivo', name: 'Ruivo', set: { hair: [.52, 0, 17, .55], brow: [.34, 0, 17, 0] } }, { id: 'loiro', name: 'Loiro', set: { hair: [.74, 0, 15, .50], brow: [.44, 0, 15, 0] } },
    { id: 'vinho', name: 'Vinho', need: ['medalha', 'costura', 'Medalha “Alta-costura”'], set: { hair: [.40, 0, 3, .60], brow: [.28, 0, 17, 0] } }, { id: 'prata', name: 'Prata', need: ['medalha', 'noite', 'Medalha “A noite inteira”'], set: { hair: [.84, 0, 13, .40], brow: [.42, 0, 13, 0] } }] },
  clothes: {
    casaco: { label: 'Casaco', list: [
      { id: 'azul', name: 'O de sempre', text: 'Tweed azul. Já viu mais chuva do que o mar.', set: {} },
      { id: 'camelo', name: 'Camelo', text: 'Para parecer que o caso vai bem.', set: { coat: [.80, 2, 15, 0], trim: [.62, 2, 15, 0], button: [.92, 0, 6, 0] } },
      { id: 'carvao', name: 'Risca de giz', text: 'Impõe respeito até sentada.', set: { coat: [.62, 7, 16, 0], trim: [.40, 2, 16, 0] } },
      { id: 'xadrez', name: 'Xadrez ruivo', text: 'Escocês de nome, mineiro de alfaiate.', need: ['medalha', 'bolso', 'Medalha “Casaco pesado”'], set: { coat: [.86, 11, 17, 0], trim: [.52, 2, 17, 0] } },
      { id: 'musgo', name: 'Verde-musgo', text: 'Bom para jardins, vasos e tocaias.', need: ['medalha', 'digital', 'Medalha “Mão na massa”'], set: { coat: [.70, 1, 4, 0], trim: [.42, 5, 4, .2] } },
      { id: 'estrela', name: 'Noite de Estrela', text: 'Veludo azul-noite com botões de vidro. Presente de Dona Celeste.', need: ['caso', 'cap1', 'Resolva “A Estrela de Minas”'], set: { coat: [.62, 5, 7, .3], trim: [.92, 6, 5, .6], button: [.98, 6, 7, .8] } },
      { id: 'serra', name: 'Neblina da serra', text: 'Lã verde-escura, forro florido. Por dentro do punho, uma violeta bordada à mão.', need: ['caso', 'cap2', 'Resolva “O Homem com V”'], set: { coat: [.58, 2, 4, .1], trim: [.88, 1, 13, .1], button: [.80, 6, 5, .8] } },
      { id: 'geada', name: 'Geada da serra', text: 'Lã cinza-clara, quentíssima. A Irmã Custódia contou os pontos.', need: ['caso', 'cap3', 'Resolva “O Leito 9”'], set: { coat: [.86, 2, 12, .1], trim: [.96, 3, 6, .1], button: [.60, 6, 3, .8] } },
      { id: 'lince', name: 'Três estrelas', text: 'Marfim. Só usa quem não derrama café nem prova.', need: ['medalha', 'lince', 'Medalha “Sem um erro”'], set: { coat: [.96, 4, 6, .2], trim: [.70, 2, 15, 0], button: [.66, 6, 5, .8] } },
      { id: 'sacristia', name: 'Sacristia', text: 'Vinho escuro, costura de freira. Ninguém se lembra de ter feito.', need: ['segredo', 'keep', 'Um segredo que ainda está solto'], set: { coat: [.60, 5, 3, .3], trim: [.90, 6, 5, .6], button: [.66, 6, 5, .8] } },
      { id: 'delegacia', name: 'Capa da delegacia', text: 'Cinza-chuva e seca por dentro. O maior elogio que o Barros tem.', need: ['segredo', 'tell', 'Um segredo que ainda está solto'], set: { coat: [.72, 4, 12, .15], trim: [.34, 2, 12, 0], button: [.62, 6, 5, .8] } }] },
    blusa: { label: 'Blusa', list: [
      { id: 'creme', name: 'Creme', set: {} }, { id: 'vinho', name: 'Vinho', set: { sweater: [.66, 3, 3, 0] } }, { id: 'verde', name: 'Garrafa', set: { sweater: [.62, 3, 4, 0] } }, { id: 'azul', name: 'Azul-claro', set: { sweater: [.86, 3, 7, 0] } }, { id: 'preta', name: 'Preta', set: { sweater: [.40, 3, 12, 0] } }] },
    cachecol: { label: 'Cachecol', list: [
      { id: 'laranja', name: 'Laranja', set: {} }, { id: 'marfim', name: 'Marfim', set: { scarf: [.95, 3, 6, 0] } }, { id: 'verde', name: 'Verde', set: { scarf: [.78, 3, 4, 0] } }, { id: 'ouro', name: 'Mostarda', set: { scarf: [.82, 3, 5, 0] } }, { id: 'xadrez', name: 'Xadrez', set: { scarf: [.90, 11, 3, 0] } }, { id: 'noite', name: 'Azul-noite', set: { scarf: [.60, 3, 7, 0] } }] },
    calca: { label: 'Calça', list: [
      { id: 'grafite', name: 'Grafite', set: {} }, { id: 'marrom', name: 'Marrom', set: { trousers: [.56, 2, 11, 0] } }, { id: 'marinho', name: 'Marinho', set: { trousers: [.52, 2, 14, 0] } }, { id: 'risca', name: 'Risca de giz', set: { trousers: [.56, 7, 16, 0] } }, { id: 'areia', name: 'Areia', set: { trousers: [.78, 2, 15, 0] } }] },
  },
  locked: 'Resolva primeiro o Capítulo 1',
  news: { coat: 'Tem coisa nova no guarda-roupa', letter: 'Passaram um telegrama por baixo da porta' },
};
