# Íris na roça

Jogo de fazenda em visão isométrica. Começa num sítio abandonado na beira de uma lagoa, com 60 moedas, as ferramentas simples, nenhum bicho e um campo de 240 canteiros tomado pelo mato. Dali se constrói tudo.

O sítio é o mesmo do mapa em `mapa/`: medidas, caminhos, árvores, margem e lugar de cada construção saem de `mapa/mundo.js`.

## Como se joga

- **Limpar:** mato (foice), galhos, pedras (marreta) e tocos (machado). Galhos e tocos dão madeira, pedras dão pedra. O campo inteiro pode ser usado desde o primeiro dia, mas não precisa.
- **Plantar:** arar, semear, regar e colher. O regador se enche no poço ou na lagoa. As plantas crescem de noite, se a terra estiver molhada.
- **Vender:** a colheita vai no bolso até a caixa vermelha, e o dinheiro chega na manhã seguinte. Na mercearia o dinheiro sai na hora.
- **Casa:** dá para entrar. Ela começa com cama, caixa de ferramentas e um canto para guardar as coisas, e cresce em três níveis.
- **Vila:** a estrada a leste do sítio leva à Vila das Palafitas: mercearia, padaria, pensão, oficina e casa do campo, cada uma com interior, dono, horário e dia de folga. A casa de quem mora ali só abre com alguém dentro.
- **Moradores:** onze, com família, rotina por hora e dia da semana, conversa, presente e amizade. O relógio para dentro das casas e nos painéis.
- **Construir:** as placas com martelo erguem galinheiro, curral, cata-vento, celeiro, queijaria, pomar e estufa, e a casa tem três níveis. Custa moedas, madeira e pedra.
- **Fôlego:** o trabalho pesado cansa, e dormir recupera. Às 2h da manhã ela cai no sono sozinha e acorda cansada.
- **Combate:** o sítio é sempre seguro. Por enquanto a luta fica em "Treinar o combate", na abertura, até a mata existir.

| | Teclado e mouse | Toque |
|---|---|---|
| Andar | WASD ou setas | arrastar o dedo na tela |
| Fazer o que a etiqueta diz (segurar continua) | E, J, espaço ou clique | botão grande |
| Escolher a semente | 1, 2, 3 | botões das sementes |
| Treino: atacar (três golpes) | J ou clique, três vezes | Facão |
| Treino: golpe com salto | K, ou segurar J ou o clique | Salto |
| Treino: esquiva | espaço, L ou botão direito | Esquiva |

O jogo se salva sozinho no navegador (`localStorage`). "Ver a fazenda pronta" abre tudo no nível máximo, sem salvar.

## Rodar

Não há etapa de compilação, mas os módulos precisam de um servidor: `python3 -m http.server` nesta pasta e abrir `http://localhost:8000`.

## Onde mexer

- `js/game.js`: preços, dias, níveis das construções, missões, painéis e o salvamento. É aqui que se ajusta o equilíbrio.
- `js/lida.js`: o que dá para fazer perto da Íris, o caminho até lá e o efeito de cada movimento.
- `js/work.js`: os movimentos do trabalho (`WORK`) e as ferramentas. As mãos são medidas a partir do chão.
- `js/plot.js`: o campo, o que está largado nele, as plantas e a colheita. `js/bicho.js`: como galinhas e vacas vivem e se movem. `js/pele.js`: pelo, penas e couro delas. `js/build.js`: construções e placas.
- `js/hero.js`: os golpes da Íris (`ACTS`), escritos como poses no tempo, com alcance e força.
- `js/foe.js`: os espantalhos. `js/sitio.js`: o sítio (chão, lagoa, píer, árvores, poço, cercas), com as medidas do mapa. `js/bando.js`: desenha de uma vez muitas cópias da mesma coisa, só as que estão perto. `js/fx.js`: rastro do facão, palha e poeira.
- `js/agua.js`: a lagoa: ondas, fundo que aparece no raso, reflexo (só do que passou por `reflect`), brilho do sol e espuma.
- `js/veu.js`: o que fica entre a câmera e a Íris (árvore, casa, celeiro) vira vidro por inteiro.
- `js/cidade.js`: a vila vista de fora: prédios, praça, píeres, horários das lojas e os caminhos por onde as pessoas andam.
- `js/gente.js`: os moradores: quem são, família, rotina (`GENTE`), o que dizem e quando cada porta abre (`porta`). Onde alguém está depende só do dia e da hora (`onde`), então ninguém fica em dois lugares.
- `js/salas.js`: os interiores da vila. `js/casa.js`: a casa da Íris nos três níveis. `js/comodo.js`: como um interior aparece e se anda nele. `js/movel.js`: os móveis.
- `js/vendas.js`: conversa, presentes, balcões das lojas e o mural. `js/lar.js`: os painéis da casa da Íris.
- `js/enfeite.js`: o que dá vida ao sítio e não se trabalha: flores, samambaias, bananeiras, lenha, varal, caixotes, borboletas, pássaros, patos e vaga-lumes. Cada grupo de objetos aparece conforme as construções (`group`).
- `js/main.js`: câmera, céu e luz, o treino de combate e os controles.
- `engine/motion.js`: como o corpo obedece a esses golpes. `limb` cuida dos braços e `step` das pernas, os dois com limites de junta (ombro, cotovelo, pulso, quadril, tornozelo), então uma pose exagerada em `ACTS` é contida em vez de deformar a personagem.
- `engine/` e `gen/`: motor de desenho e a personagem, copiados do Pocketful of Lies (branch `ccr-bd622982-lr3dvy`, pasta `caso-valadares/`), com ajustes para golpes de corpo inteiro.

Com `#quadro` no endereço o relógio para, e a cena avança por `__jogo.G.tick(segundos)` e `__jogo.G.draw()`, para testes e gravação.

## Créditos

- Música: "Moil", de Ruskerdax (CC0). Efeitos: gravações CC0 do OpenGameArt.
- Three.js (licença MIT, em `vendor/LICENSE-three.txt`).
- `tools/gente.mjs` e `tools/moradores.py`: criam os corpos, roupas e cabelos dos moradores.
- `tools/`: a argila digital de onde saem os corpos dos animais (`gen/vaca.js` e `gen/galinha.js`). Para mudar um deles: `npm i meshoptimizer` fora do projeto, `MESHOPT=<pasta>/node_modules/meshoptimizer/index.js node tools/vaca.mjs`. `tools/sitio.mjs` lê o mapa e escreve `gen/sitio.js` (árvores, caminhos, margem): rode `node tools/sitio.mjs` depois de mudar o mapa. O jogo não usa esta pasta.
