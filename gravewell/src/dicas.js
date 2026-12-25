// O que falta fazer agora, com pistas em três graus. Só vale o que a jogadora já poderia saber.
const p=(ok,t,...d)=>({ok,t,d});const h=(G,k)=>(G.inv[k]||0)>0||!!(G.F.usada||{})[k],ab=(G,id)=>!G.W.over[id]?.locked;
/* onde fica cada objetivo; [id] = lugar secreto, só aparece no mapa depois de todas as pistas */
const ALVO={1:['planta','registro','doses','r_enf','armario_rem','alavanca','caldeira','banheira','carta','orgao','altar','tome','armario_br','gerador','caixa_ch','tome',['cama13'],'quadro_mc','cabine'],2:['diario','relogio2','bonecas','velas','tumba','sino','elev'],3:['bomba','balanca','molde','chapa3','gaveta_f','veias','cofre3','porta_cor','arteria','saida3']};
export const METAS={
1:G=>{const F=G.F,mc=h(G,'chave_mc')||F.lift;return[
 p(h(G,'mapa')||F.registro||F.doses||F.rem,'Pegar a planta da ala, na parede da recepção.','A planta vira o seu mapa. Nele, o círculo vermelho mostra aonde ir.'),
 p(F.registro||F.leitos||F.doses||F.rem,'Ler o livro de registro, no balcão.','Se eu nasci aqui, meu nome está nesse livro.'),
 p(F.doses||F.rem||h(G,'chave_cir'),'Descobrir na enfermaria quem cuidava do Leito 13.','Leia os papéis na mesa da enfermeira.','A partir daí você não estará mais sozinha. Repare onde dá para se esconder.'),
 p(F.tom1||F.rem||mc,'Atender o interfone da enfermaria.','Alguém está chamando. Espere Anselmo ir embora e volte lá.'),
 p(F.rem,'Abrir o armário de remédios da enfermaria.','São quatro números. O bilhete preso com alfinete diz de quem.','Placas dos falecidos: quem morreu e quando. Papel dobrado: em que leito cada um dormia. Doses da noite: quantas gotas por leito.','Ponha os quatro mortos em ordem de data. Para cada um, ache o leito e depois as gotas daquele leito. As gotas, nessa ordem, são o segredo.'),
 p(F.alav,'Entrar na Cirurgia com a chave nova.','A porta da Cirurgia tem uma cruz gravada.','Procure entre os instrumentos, perto do corpo na mesa.'),
 p(F.ralo,'Esvaziar as banheiras da hidroterapia.','A caldeira controla o ralo. Ela precisa da alavanca.',`O tanque A tem de ficar com exatamente ${G.S.T?.[3]} litros.`,'Encha o menor com o do meio, devolva ao A e repita: a sobra que fica nos tanques é o que muda a conta.'),
 p(F.ch13,'Ver o que ficou no fundo da banheira.','Volte à hidroterapia. Alguém segura uma chave.'),
 p(F.carta,'Entrar no Quarto 13.','A chave nº 13 abre a porta.','Leia tudo o que está lá dentro. E olhe a cama.'),
 p(F.altar,'Descobrir o que o altar da capela esconde.','A carta do Quarto 13 diz qual hino tocar e como.','O quadro de hinos dá os números de cima para baixo. O hinário dá as notas de cada número.','Toque as seis notas do hino certo começando pela última.'),
 p(F.chmc,'Pegar o que está dentro do altar.','O altar da capela se abriu.'),
 p(F.tom2||mc,'Entrar no Isolamento e achar Tomé.','A chave do altar abre a porta de ferro, no fim do Corredor Norte ou do Corredor Sul.','O Isolamento é a porta do norte, no corredor fechado. Fale com ele pela grade.'),
 p(F.brinq||mc,'Achar a manivela do gerador, na Escola.','O armário dos brinquedos abre com a ordem dos seis cabides. O quadro-negro dá as pistas.','Falta uma pista no quadro: a que Tomé lembrou. Está nos seus documentos.','Escreva seis lugares e comece pela pista que gruda dois bichos ou diz quantos cabides há entre eles. Depois teste as pontas.'),
 p(F.forca||mc,'Ligar o gerador na Casa de Força.','Encaixe a manivela no volante. A folha na bancada diz quantos ampères.',`São ${G.S.amp?.t} ampères. Isolamento e Central já somam ${(G.S.amp?.a[0]||0)+(G.S.amp?.a[1]||0)}: procure o que completa o resto.`,'Capela e Lavanderia nunca juntas. Cirurgia só com a Caldeira. O barulho chama Anselmo: escolha antes onde se esconder.'),
 p(F.cela||mc,'Abrir a caixa de chaves da Central.','Com a força ligada, a porta da Central destrava.','Os três números são ramais de interfone. Cada interfone tem o seu na plaqueta.','Ele reza na Capela, lava as crianças na Hidroterapia e acordou na Cirurgia. Os interfones ficam na parede dessas salas.'),
 p(F.tom3||mc,'Levar a chave da cela para Tomé.','Ele prometeu a chave do monta-cargas em troca.'),
 p(F.fusP||h(G,'fusivel'),'Achar um fusível para o quadro do monta-cargas.','Alguém o escondeu de propósito, num quarto.','Apalpe o colchão da cama 13.'),
 p(F.lift,'Ligar o monta-cargas.','O quadro fica ao lado da cabine e pede o fusível e a chave.'),
 p(0,'Sobreviver até o monta-cargas chegar e entrar nele.','Dê voltas longe da porta. A cabine demora menos de um minuto.')]},
2:G=>{const F=G.F;return[
 p(F.dia,'Entender que lugar é este.','Procure o diário da Baronesa na sala de costura.'),
 p(F.rel,'Acertar o relógio parado do salão.','O diário conta a que horas a menina chegou e quanto tempo passou depois.','Some tudo à hora da chegada: os minutos da costura e as horas do velório.','O espelho avisa que nesta casa a hora é a do reflexo: vire o ponteiro ao contrário. Três e dez vira oito e cinquenta.'),
 p(F.bon,'Dar a cada boneca do ateliê a sua flor.','Os retratos dizem quem nasceu em que ano: a que chora, a que ri, a que grita, a que dorme.','Há três pistas de flores: no livro da biblioteca, no prato do jantar e na tabuleta do canteiro.','Faça uma tabela com os quatro anos e as quatro flores e risque o que cada pista proíbe. Só sobra uma combinação.'),
 p(F.vel,'Acender as velas certas na cripta.','A lista das lápides dá a idade de cada uma, na ordem dos candelabros.','Só ficam acesas as que viveram exatos vinte e oito anos.','Cada vela mexe nas duas vizinhas. Comece em qualquer uma e corrija a anterior com a seguinte, dando a volta no círculo.'),
 p(F.tum,'Abrir a tumba que se mexeu.','A tampa cedeu na cripta.'),
 p(F.sino,'Tocar o sino da torre.','A chave da torre é um osso. A torre fica no fim da galeria.'),
 p(0,'Fugir para o monta-cargas.','Fica do outro lado do castelo. Se ela chegar perto, pare e prenda o ar.')]},
3:G=>{const F=G.F;return[
 p(F.bom,'Fazer a bomba do banco de sangue funcionar.','A regra da transfusão está na mesa ao lado. As provas estão no berçário.','As placas das incubadoras dizem que fita é de que ano. As provas dizem o sangue de cada fita.','Só no soro 1 é A, só no soro 2 é B, nos dois é AB, em nenhum é O. Ligue de 1890 até 1974.'),
 p(F.bal||F.pc1,'Achar o coração que ainda está cheio, no museu.','São nove, um pesa diferente, e a balança aguenta três pesagens.','Comece com três contra três. O lado que se mexe mostra onde ele está.','Na segunda pesagem, troque três do prato pelos três que ficaram de fora: assim você descobre se ele é leve ou pesado. A terceira é um contra um.'),
 p(F.mao||F.pc2,'Fazer uma mão de cera.','A cera está no vestiário. O molde está na sala das mãos.','A fornalha amolece a cera, e ela endurece em meio minuto.','Deixe as portas do caminho abertas antes de derreter: garganta, corredor úmido, sala das mãos.'),
 p(F.chapa,'Montar a chapa no anfiteatro.','A chave do anfiteatro sai da bomba de sangue. Falta um pedaço da chapa.','O pedaço está no tanque da sala das mãos. Depois lave-se.','Monte primeiro a fileira de cima inteira, depois a coluna da esquerda, e gire o que sobrou.'),
 p(F.corte,'Pegar a chave que ela engoliu.','O corpo está na câmara fria.','É preciso o bisturi da mesa de aula. Vai sujar muito: a pia do preparo fica perto.'),
 p(F.mv,'Abrir a mão fechada da sala de preparo.','Falta sangue nas veias dela. O painel fica na parede.','Gire as peças até ligar a entrada da esquerda à saída da direita.','Comece pelas duas pontas e deixe o meio para o fim. Nem todas as peças são usadas.'),
 p(F.cof||F.pc3,'Abrir o cofre do Barão.','O diário na mesa dele explica o segredo.','As alturas estão no batente da porta do quarto de Helena, pela cor da fita.','Ano → fita (placas do berçário) → altura (batente). Use só o último algarismo, na ordem do diário.'),
 p(F.porta3,'Levar as três partes à porta viva, na garganta.','O coração, a mão e o olho.'),
 p(F.morto,F.livre?'Cortar as três artérias do coração.':'Cortar as três artérias do coração. Ou antes ver o que há na gaveta do quarto.','Cada corte cobre você de sangue. A pia da garganta fica logo na saída.',F.livre?'Corte, saia, lave-se, volte.':'O bilhete perto da fornalha explica o que falta para isso acabar de verdade.'),
 p(0,'Sair pelo escoadouro.','Porta à direita do coração, no fundo. Não pare.')]}};
export const meta=G=>{const L=METAS[G.cap](G);const i=L.findIndex(q=>!q.ok);const j=i<0?L.length-1:i,a=ALVO[G.cap][j];return{i,...L[j],n:L.length,a:Array.isArray(a)?a[0]:a,seg:Array.isArray(a)}};
