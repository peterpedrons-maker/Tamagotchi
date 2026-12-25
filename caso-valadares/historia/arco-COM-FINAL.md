# O arco inteiro, até o fim (rascunho 2)

> **Atenção: este arquivo conta o final do jogo, inclusive quem morre.** Nada disto está no jogo ainda.

## A ideia
O título é uma promessa: todo mundo mente, e Íris guarda as mentiras dos outros no casaco. No último capítulo a última mentira é dela, dita por amor, e não há bolso para ela.

São **dez capítulos em três partes**. Até o nono são casos fechados, com culpado próprio. Por baixo corre um fio só: alguém compra o que é dos outros (terras, remédios, santos, gente) sem nunca aparecer. Os capítulos do meio (5, 6 e 7) podem trocar de ordem, sair ou ganhar companhia sem quebrar o fio; o 4, o 8, o 9 e o 10 não.

| Cap. | Lugar | O jeito novo de investigar | O fio |
|---|---|---|---|
| **Parte 1: casos soltos** | | | |
| 1 | A casa Valadares | reconstituição | Severino, o “Sacristão”, devolve santos roubados. Faltam três. |
| 2 | Sereno | comparar assinaturas | Quem comprou as terras foi a Companhia Boa Vista. Faltam dois. |
| 3 | O sanatório | radiografias contra a luz | O dono da Companhia só vendia. As caixas seguem no noturno. Continuam faltando dois. |
| **Parte 2: o fio aparece** | | | |
| 4 | O trem noturno | o lugar anda: a cada estação alguém desce, e a prova pode descer junto | As caixas levam santos, e o destinatário tem sempre um nome diferente. |
| 5 | A escola | testemunhas crianças: desenhos, bilhetes e segredos trocados | Uma escola inteira mantida por um benfeitor que ninguém viu. |
| 6 | O circo | desmontar truques de mágica | Um truque esconde a carga. Severino recupera o santo das Mercês. Falta um, o menor de todos. |
| 7 | A rádio, durante a novela ao vivo | ouvir: separar sons numa gravação | O benfeitor ganha uma voz. O jogador já a ouviu antes, sem saber. |
| **Parte 3: o fio aperta** | | | |
| 8 | A ilha do farol, com tempestade | sem telefone e sem o Barros: Íris fica sozinha | Primeiro ensaio da falta dele. Ela o contradiz em voz alta, e ninguém responde. |
| 9 | O Carnaval | máscaras: reconhecer gente pelo jeito, e não pela cara | Voltam pessoas dos casos antigos. O benfeitor ganha um rosto, e é um rosto querido. O Barros é afastado da polícia por ficar do lado dela. |
| 10 | O último bolso | tudo o que se aprendeu, sem ajuda | A casa do colecionador. O último santo. O fim. |

## Quem morre
**Severino**, no começo do capítulo 10. Devolveu o último santo, o da igreja onde foi batizado. Íris o encontra sentado no primeiro banco, de luvas brancas dobradas no colo. É quinta-feira. Ninguém o matou: ele tinha terminado. É uma morte triste e em paz, e prepara a outra.

**O Inspetor Barros**, no fim do capítulo 10. Já não tem distintivo e veio mesmo assim. Entra na frente de um tiro que era para Íris. É uma bala de 32, a mesma da história que ele ouviu o Comendador contar cem vezes no capítulo 3 e que lá era mentira. Ele faz a piada antes dela. Depois pergunta: “Dessa vez eu prendi o certo?” Não prendeu, o homem está fugindo pelo corredor. Íris diz: “Prendeu.”

## Depois
- Íris pega o culpado sozinha, sem piada, na acusação mais curta do jogo.
- O casaco abre pela última vez. Num bolso está a caderneta do Barros. Dá para girar e abrir como qualquer prova. Dentro, em todos os casos, ele anotou o nome certo antes dela e riscou, porque achou que era engano. Na última página: “Perguntar à Íris se ela almoçou.”
- Todos os capítulos começam com o telefone e a voz dele. A última cena é o escritório de manhã. O telefone toca. Ela demora a atender. É um caso novo. Ela põe o chapéu dele no cabide, ao lado do casaco, e sai.
- Créditos com as fotos da parede.

## Regras para a morte valer
1. **Severino e o Barros não dependem do jogador.** Nada de final bom escondido para eles: ninguém deve achar que matou o Barros por ter deixado uma pista para trás. As **outras** mortes do capítulo 10 dependem, sim: ver “O que cada caso deixa”.
2. **Sem sangue e sem susto.** O tom do jogo continua o mesmo. O que falta depois é o barulho dele.
3. **Ele precisa ser amado antes.** Um pouco menos bobo a cada capítulo: no 3 ele percebe a verdade primeiro e ninguém escuta.
4. **O jogador precisa de sinais**, visíveis só na segunda vez.

## Sinais para plantar desde já
- **Cap. 3:** a bala de 32 contada muitas vezes, com o Barros sabendo de cor. A caderneta dele aparece pela primeira vez, e ele não deixa Íris ler. O médico manda cuidar do coração, e todo mundo passa a achar que o perigo é a pamonha.
- **Cap. 3:** ele pergunta se ela já comeu. Passa a perguntar em todos.
- **Cap. 4:** Severino pede a Íris que guarde as luvas de reserva.
- **Cap. 5:** o Barros promete ao Bento voltar para a festa de São João do ano que vem. (Detalhes em `capitulo5-COM-FINAL.md`.)
- **Cap. 6:** um mágico faz sumir a caderneta e devolve. O Barros não acha graça, e é a única vez que ele não ri.
- **Cap. 7:** a voz dele fica gravada num disco da rádio. Volta no escritório, depois do fim.
- **Cap. 8:** ele não está. O jogador precisa sentir falta e ficar aliviado quando ele volta, com um guarda-chuva quebrado.
- **Cap. 9:** sem distintivo, ele continua se apresentando como inspetor. Ninguém corrige.

## O que cada caso deixa (já está no jogo, capítulos 1 a 3)
Palavras em `src/data/honor.js`, regras em `src/honor.js`. Nada se desfaz, só um jogo novo.

| | Acertou | Errou |
|---|---|---|
| **Pessoa** | quem foi salvo deve um favor (telefone do escritório, uma vez) | inocente preso até o fim; escreve da cadeia; falta nas cenas dos próximos capítulos |
| **Culpado** | preso ou perdoado | solto; volta mais à frente e atrapalha |
| **Ferramenta** | lupa (1), lanterna (2), estetoscópio (3) | nenhuma |
| **Nome no caso seguinte** | gente que conta mais | 3 provas a mais, uma acusação só, perguntas recusadas; resolver esse caso limpa o nome |

### Ainda por fazer, conforme os capítulos chegarem
- **Cap. 4:** ferramenta, favor, perguntas recusadas e perguntas a mais do próprio trem. Primeira volta de um culpado solto (o do 1 não serve de vilão; os do 2 e do 3, sim): some com uma prova numa das estações. Se Severino estiver preso, o pedido das luvas chega por carta.
- **Severino preso (erro no cap. 1):** ele precisa sair para devolver os santos. Ideia: alguém paga a fiança com um santo antigo e não assina. É o único preso que sai, e isso vira pista do fio.
- **Cap. 9:** os presos por engano fazem falta no baile, um lugar vazio para cada um.
- **Cap. 10:** cada pessoa salva aparece na hora do aperto e protege alguém. **Cada lugar vazio é uma pessoa que morre no lugar dela.** Quem acertou tudo perde só Severino e o Barros. Quem errou tudo chega sozinho.
