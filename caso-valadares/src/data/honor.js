// O nome da Íris: o que um caso deixa para os próximos. Acertar rende uma ferramenta, um favor e gente que fala mais;
// errar deixa um inocente preso, um culpado solto e um delegado sem paciência. Nada disto se desfaz, a não ser o nome:
// o nome fica limpo de novo quando o caso seguinte é resolvido. O culpado que ficou solto nunca é nomeado aqui.
export const HONOR = {
  more: 3, // provas a mais que o Barros pede quando o nome está manchado
  tools: {
    cap1: { id: 'lupa', icon: 'lens', name: 'Lupa do Dr. Augusto', from: 'Foi com ela que ele descobriu que a Estrela era de vidro.', does: 'Ao examinar um item, mostra onde ainda há um detalhe escondido.' },
    cap2: { id: 'lanterna', icon: 'bulb', name: 'Lanterna de garimpo', from: 'Dona Leta andou com ela por quarenta e cinco anos.', does: 'Ao entrar num lugar, avisa se ainda há prova por ali.' },
    cap3: { id: 'estetoscopio', icon: 'ear', name: 'Estetoscópio do Dr. Heitor', from: 'Ele já tem óculos. Agora acha que ouve bem.', does: 'Na frente de uma porta, diz quem está do outro lado.' },
    cap4: { id: 'alicate', icon: 'heart', name: 'Alicate do Seu Abílio', from: 'Fura em forma de coração. Veio com um bilhete: “Para a senhorita, atrasado”.', does: 'Ao mostrar uma prova a alguém, marca com um coração as que mexem com a pessoa.' },
  },
  favors: {
    cap1: { who: 'celeste', name: 'Dona Celeste', where: 'Casarão Valadares', icon: 'cuffs', kind: 'chance', does: 'Convence o delegado a aceitar mais uma acusação',
      hello: ['happy', 'Detetive! A samambaia manda lembranças. O delegado janta aqui aos domingos. Quer que eu peça alguma coisa a ele?'],
      done: ['happy', 'Falei com o delegado na hora do doce. Homem de boca cheia só sabe dizer que sim. A senhora tem mais uma chance.'] },
    cap2: { who: 'jussara', name: 'Jussara', where: 'Sereno do Mato Dentro', icon: 'check', kind: 'alibi', does: 'Confirma ou não o álibi de uma pessoa',
      hello: ['neutral', 'Meu bem, eu já chorei em toda casa desta serra. Diga um nome, e eu lhe digo onde essa pessoa estava.'],
      yes: ['happy', 'Essa pessoa pode riscar. Estava onde disse que estava, e com testemunha.'], no: ['sad', 'Dessa ninguém soube me dizer nada, meu bem. E olhe que eu perguntei chorando.'],
      murky: { cap2: 'vidal', cap3: 'inacio', cap4: 'pericles' } }, // também sem álibi, para a resposta não entregar ninguém
    cap3: { who: 'norma', name: 'Norma', where: 'Sanatório Boa Vista', icon: 'lens', kind: 'proof', does: 'Encontra uma prova que você ainda não achou',
      hello: ['suspicious', 'Eu sempre leio o fim primeiro. Quer que eu diga o que a senhora deixou para trás?'],
      done: ['happy', 'Estava na página que a senhora pulou. Mandei pelo primeiro trem. Agora leia direito.'] },
    cap4: { who: 'jovino', name: 'Jovino', where: 'Gran Circo Bartolo', icon: 'cuffs', kind: 'chance', does: 'Faz sumir uma acusação errada: você ganha mais uma chance',
      hello: ['happy', 'Freguesa! Estreei no domingo. O ovo sumiu na hora certa. Quer que eu suma com alguma coisa para a senhora?'],
      done: ['happy', 'O delegado jura que assinou um papel. Ninguém acha o papel. A senhora tem mais uma chance. Tcharam.'] },
  },
  phone: { ask: 'Tem gente que deve um favor à Íris. Cada favor só pode ser usado uma vez.', none: 'Guarde este favor. Ele só serve com um caso em andamento.', keep: 'Guardar o favor' },
  // ---- quando o caso anterior acabou mal: perguntas que ninguém quer responder [pergunta]: resposta ----
  shut: {
    cap2: {
      leta: { 3: ['suspicious', 'Eu li o jornal, detetive. A última família que lhe contou da herança ficou com um parente a menos.'] },
      tonico: { 1: ['nervous', 'Vi, dona. Mas a última pessoa que confiou na senhora foi parar no jornal. Eu prefiro parar na escada.'] },
      vidal: { 0: ['nervous', 'Perdão, eu prefiro não lembrar. Quem lembra das coisas perto da senhora acaba preso. Perdão.'] } },
    cap3: {
      custodia: { 3: ['suspicious', 'A senhora errou de pessoa em Sereno. Eu não falo de chave com quem erra de pessoa.'] },
      norma: { 1: ['suspicious', 'Eu li sobre Sereno. A detetive erra no último capítulo. Não vou ser personagem disso.'] },
      olimpia: { 3: ['sad', 'Eu ouvi coisas, meu bem. Mas ouvir, perto da senhora, virou profissão de risco.'] } },
    cap4: {
      jovino: { 1: ['nervous', 'Freguesa, saiu no jornal o que acontece com quem ajuda a senhora. Sobre leite eu não comento.'] },
      pericles: { 3: ['suspicious', 'Eu entendo de tecido. A senhora, pelo que li, entende mal de gente. Não opino.'] },
      quirino: { 3: ['nervous', 'O livro está aí, dona. Eu não falo mais de peso. No último caso, quem falou desceu a serra.'] } },
  },
  // ---- quando o caso anterior acabou bem: perguntas a mais ----
  open: {
    cap2: {
      leta: { q: 'A senhora leu sobre o casarão?', a: [['neutral', 'Li. A senhora podia ter prendido o mordomo. Todo mundo teria aplaudido.'], ['iris', 'Não tinha sido ele.'], ['neutral', 'Pois é. Então repare numa coisa. Em velório, quem tem saudade fica perto do morto. Quem tem pressa fica perto dos papéis.']] },
      jussara: { q: 'Já ouviu falar de mim?', a: [['happy', 'Ouvi, meu bem. Uma família inteira em casa, e ninguém preso à toa.'], ['iris', 'Então me diga quem, aqui, não chorou.'], ['suspicious', 'Chorar, todos choraram. Mas depois dos foguetes um deles mudou de tom. Antes era teatro. Depois era medo.']] } },
    cap3: {
      norma: { q: 'A senhora ouviu falar de Sereno?', a: [['neutral', 'Ouvi. Um morto de feijão e uma prova no sapato. Eu teria cortado por exagero.'], ['iris', 'Aconteceu.'], ['suspicious', 'É o que me irrita. Então anote: aqui tem gente que só passa mal quando tem plateia. De madrugada, eu nunca ouvi um gemido.']] },
      custodia: { q: 'A senhora confia em mim, irmã?', a: [['neutral', 'Confio em quem acerta o nome. A senhora acertou em Sereno.'], ['iris', 'Então me diga o que não bate nas suas contas.'], ['suspicious', 'As ampolas batem. Batem demais. Conta de hospital nunca fecha certinho, minha filha. Quando fecha, foi alguém que fechou.']] } },
    cap4: {
      jovino: { q: 'Você soube do sanatório?', a: [['happy', 'Soube! O homem deitado que andava! Isso é número de primeira, freguesa.'], ['iris', 'E aqui no trem, quem faria um número desses?'], ['neutral', 'Repare nos aplausos. Quem é do palco nunca vira as costas para a gente. Tem uma pessoa de luto neste trem que sai de cena de frente.']] },
      quirino: { q: 'O senhor já ouviu falar de mim?', a: [['happy', 'Ouvi, dona! A senhora pôs um comendador para andar!'], ['iris', 'Então me ajude. Quem o senhor nunca viu junto?'], ['neutral', 'Ih. Agora que a senhora falou… Neste trem todo mundo se encontra no corredor. Só duas pessoas é que nunca pediram licença uma à outra.']] } },
  },
  // ---- o aviso do Barros, no lugar das duas acusações ----
  stake: {
    cap2: [['sad', 'Um aviso, detetive. O delegado ainda fala do casarão. Desta vez ele só aceita um nome.'], ['suspicious', 'Um só. Se estiver errado, ele fecha o caso com quem estiver mais perto da porta.']],
    cap3: [['sad', 'Um aviso, detetive. O delegado ainda fala de Sereno. Desta vez ele só aceita um nome.'], ['suspicious', 'Um só. Se estiver errado, desce a serra quem estiver acordado.']],
    cap4: [['sad', 'Um aviso, detetive. O delegado ainda fala do sanatório. Desta vez ele só aceita um nome.'], ['suspicious', 'Um só. Se estiver errado, desce algemado na Capital quem tiver a mala mais leve.']] },
  few: ['suspicious', 'Depois do último caso, detetive, o delegado quer mais provas do que o normal. Eu também não gosto. Mas quero.'],
  extra: ['happy', 'E Dona Celeste telefonou ao delegado. Ele se engasgou com o doce e deu mais uma chance à senhora.'],
  // ---- quando a pessoa presa por engano faria falta na cena final: [linha]: quem fala no lugar ----
  absent: { cap2: { celeste: { 15: ['augusto', 'sad', 'A Celeste não veio, Violeta. Está presa por uma coisa que não fez.'], 16: ['leta', 'sad', 'Eu soube. Então a pedra espera por ela. E a detetive, eu imagino, também não dorme.'] } },
    cap4: { severino: { 18: ['barros', 'suspicious', 'Um homem desses eu reconheceria até no escuro. …Eu acho.'], 27: ['abilio', 'neutral', 'O trem volta às nove. Vazio não volta. Eu deixo cada um na sua estação.'], 28: ['barros', 'suspicious', 'O senhor sabe os endereços?'], 29: ['abilio', 'neutral', 'Santo tem parada certa, inspetor. Basta perguntar quem está sentindo falta.'] } } },
  byline: { lia: 'Por Lia Valadares, por carta, da cadeia' },
  // ---- cartas da cadeia ----
  letters: {
    cap1: {
      celeste: 'Detetive, aqui é limpo e me tratam bem. Pedi uma janela e me deram uma parede. Se a senhora passar perto de casa, diga à samambaia que eu volto. Não precisa dizer quando.',
      otavio: 'Detetive, contei a verdade a semana inteira e ninguém acreditou. É justo. Gastei a minha parte antes. A telefonista me escreve às terças. Ela sabe onde eu estava.',
      lia: 'Detetive, estou escrevendo uma reportagem sobre a cadeia, por dentro. É a melhor coisa que já fiz. Eu trocaria tudo por uma tarde no bonde. Lia, três letras.',
      severino: 'Prezada detetive, organizei os talheres daqui. São quatro colheres. As quintas-feiras continuam livres, mas agora não vou a lugar nenhum. Havia três visitas que eu precisava fazer. Ficam para depois.' },
    cap2: {
      leta: 'Detetive, o café aqui é às sete, e fraco. Ensinei a cozinheira. Trinta e um anos sem fechar o hotel, e fechou por minha causa. Não respondo a perguntas. A senhora já fez as suas.',
      tonico: 'Dona, contei aos outros presos que fugi três vezes. Eles acreditaram. A verdade eu contei uma vez só, para a senhora. Não acreditaram.',
      jussara: 'Meu bem, choro de graça desde que cheguei. Os outros reclamam do barulho. Um deles chorou junto, e nem era parente de ninguém.',
      vidal: 'Perdão pela letra, a mesa balança. Perdão por escrever. Eu só queria dizer que não fui eu. Perdão se já disse.',
      anacleto: 'Detetive, atendo aqui das nove às onze. Todos têm a mesma doença que eu: medo. Receitei janela aberta. Não autorizaram.' },
    cap3: {
      custodia: 'Minha filha, aqui conto passos. São quatro até a grade. No sanatório, ninguém está contando as ampolas, e isso me tira o sono. A senhora também devia perder o seu.',
      norma: 'Detetive, terminei o livro. No último capítulo prendem a enfermeira, e o leitor sabe que não foi ela. O leitor sempre sabe. O 7 ainda ronca?',
      heitor: 'Minha cara senhora, o hotel é modesto, mas o serviço é constante. Ainda não me disseram o dia da saída. Assinei tudo o que trouxeram.',
      olimpia: 'Meu bem, aqui ninguém repara nas minhas luvas, e isso é um descanso. Mas à noite faz frio de um jeito que luva não resolve.',
      inacio: 'Irmã em Cristo, perdoei a cela, o carcereiro e a sopa. Para a senhora, reservei uma dezena inteira. Está quase no fim.' },
    cap4: {
      abilio: 'Senhorita, aqui o relógio da parede está adiantado sete minutos, e ninguém faz nada. Escrevo às 15h02. Quando receber, desconte o correio. O trem tem saído na hora?',
      filo: 'Moça, aqui eu rezo para uma parede. Dá quase na mesma. A senhora sabe se alguém está abrindo a igreja? A chave fica embaixo do vaso que não tem planta.',
      pericles: 'Prezada senhora, a cela é de 1911, autêntica. Eu mereço uma cela, reconheço. Só não mereço esta, por este motivo. Um perito repara nessas coisas.',
      jovino: 'Freguesa, fiz sumir a chave do carcereiro. Devolvi. Ele nem riu. Se passar pelo circo, diga que eu me atrasei. Seu Abílio vai entender a gravidade.',
      severino: 'Prezada detetive, encontrei as colheres já organizadas. Alguém daqui tem salvação. Peço a gentileza de guardar as luvas mais um pouco. As caixas, imagino, seguiram viagem.' } },
  // ---- telefonema do Barros depois de um caso que acabou mal ----
  calls: {
    falha1: { who: 'barros', where: 'Ao telefone', lines: [
      ['sad', 'Detetive. O formulário voltou aprovado. Nunca tinham aprovado um meu.'],
      ['iris', 'E isso é ruim?'],
      ['sad', 'É a primeira vez que eu queria um carimbo de errado.'],
      ['suspicious', 'Quem fez isso está solto, dormindo bem. E o delegado pediu para a senhorita ter mais cuidado com o próximo nome.'],
      ['neutral', 'A senhorita acerta o próximo. Eu disse isso a ele. Não me faça engolir, que eu já jantei.']] },
    falha2: { who: 'barros', where: 'Ao telefone', lines: [
      ['sad', 'Detetive, passei em Sereno. Ninguém me ofereceu broa.'],
      ['iris', 'Nem uma?'],
      ['sad', 'Olharam para o meu chapéu e fecharam a janela. Tem uma cama vazia naquela cidade, e fui eu que levei a pessoa.'],
      ['neutral', 'A gente errou junto, detetive. Só que quem está preso não é nenhum de nós dois.']] },
    falha3: { who: 'barros', where: 'Ao telefone', lines: [
      ['sad', 'Recebi alta, detetive. Saí pela porta da frente. Teve gente que saiu pela de trás, de algema.'],
      ['iris', 'Eu sei, inspetor.'],
      ['neutral', 'O doutor disse que o meu coração está ótimo. Eu disse que ele escutou no dia errado.']] },
    falha4: { who: 'barros', where: 'Ao telefone', lines: [
      ['sad', 'Detetive, liguei o rádio às oito. Desliguei às oito e um.'],
      ['iris', 'O senhor nunca perdeu um capítulo.'],
      ['sad', 'Ela chorou igualzinho. Tosse, pausa, tosse. E eu com o lenço dela no bolso, seco.'],
      ['neutral', 'Da próxima vez a gente acerta. Eu só peço que não demore muito, detetive. Eu ando com pouco fôlego para esperar.']] } },
  news: { letter: 'Chegou uma carta da cadeia. Está no mural dos culpados', tool: 'Chegou um pacote para a Íris' },
};
