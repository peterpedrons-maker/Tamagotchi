# Íris na roça

Jogo de fazenda em visão isométrica, com criação de animais, melhoria de construções e combate à noite. Sem história: é o ciclo clássico de plantar, criar, vender, melhorar e defender.

## Como se joga

- **De dia:** arar, plantar, regar e colher; pegar ovos, dar milho e feno, tirar leite e fazer carinho nos bichos. O que se colhe vai para a caixa, e a caixa se leva até a venda.
- **Venda:** sementes (cenoura, beterraba, mandioca), ração, galinhas, vacas e ferramentas melhores.
- **Placas com martelo:** casa, galinheiro, curral, cata-vento e roça têm níveis, e cada nível muda a construção na tela.
- **De noite:** a partir das 20h os espantalhos se levantam e vão para as plantas. Íris puxa o facão do bolso quando um chega perto. Dormir em casa passa o dia; às 2h da manhã, ou sem vida, ela apaga e perde umas moedas.

| | Teclado e mouse | Toque |
|---|---|---|
| Andar | WASD ou setas | arrastar o dedo na tela |
| Fazer o que a etiqueta diz | E, J, espaço ou clique | botão grande |
| Escolher a semente | 1, 2, 3 | botões das sementes |
| Atacar (três golpes) | J ou clique, três vezes | Facão |
| Golpe com salto | K, ou segurar J ou o clique | Salto |
| Esquiva | espaço, L ou botão direito | Esquiva |

O jogo se salva sozinho no navegador (`localStorage`). "Ver a fazenda pronta" abre tudo no nível máximo, sem salvar.

## Rodar

Não há etapa de compilação, mas os módulos precisam de um servidor: `python3 -m http.server` nesta pasta e abrir `http://localhost:8000`.

## Onde mexer

- `js/game.js`: preços, dias, níveis das construções, missões, painéis e o salvamento. É aqui que se ajusta o equilíbrio.
- `js/lida.js`: o que dá para fazer perto da Íris, o caminho até lá e o efeito de cada movimento.
- `js/work.js`: os movimentos do trabalho (`WORK`) e as ferramentas. As mãos são medidas a partir do chão.
- `js/plot.js`: canteiros, plantas, colheita e caixa. `js/bicho.js`: como galinhas e vacas vivem e se movem. `js/pele.js`: pelo, penas e couro delas. `js/build.js`: construções, venda e placas.
- `js/hero.js`: os golpes da Íris (`ACTS`), escritos como poses no tempo, com alcance e força.
- `js/foe.js`: os espantalhos. `js/farm.js`: a fazenda. `js/fx.js`: rastro do facão, palha e poeira.
- `js/main.js`: câmera, céu e luz, a noite dos espantalhos e os controles.
- `engine/motion.js`: como o corpo obedece a esses golpes. `limb` cuida dos braços e `step` das pernas, os dois com limites de junta (ombro, cotovelo, pulso, quadril, tornozelo), então uma pose exagerada em `ACTS` é contida em vez de deformar a personagem.
- `engine/` e `gen/`: motor de desenho e a personagem, copiados do Pocketful of Lies (branch `ccr-bd622982-lr3dvy`, pasta `caso-valadares/`), com ajustes para golpes de corpo inteiro.

Com `#quadro` no endereço o relógio para, e a cena avança por `__jogo.G.tick(segundos)` e `__jogo.G.draw()`, para testes e gravação.

## Créditos

- Música: "Moil", de Ruskerdax (CC0). Efeitos: gravações CC0 do OpenGameArt.
- Three.js (licença MIT, em `vendor/LICENSE-three.txt`).
- `tools/`: a argila digital de onde saem os corpos dos animais (`gen/vaca.js` e `gen/galinha.js`). Para mudar um deles: `npm i meshoptimizer` fora do projeto, `MESHOPT=<pasta>/node_modules/meshoptimizer/index.js node tools/vaca.mjs`. O jogo não usa esta pasta.
