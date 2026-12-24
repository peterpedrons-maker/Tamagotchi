# Íris na roça (demonstração)

Teste de animação para um futuro jogo de fazenda com visão isométrica, no visual do Pocketful of Lies.
São duas partes, trocadas no alto da tela: a **Lida** (arar, plantar, regar, colher e levar a caixa) e o **Combate**.
A cena se mostra sozinha até alguém tocar nos controles.

## Lida

Os botões de baixo, ou as teclas 1 a 5, mandam a Íris até o canteiro mais próximo. Se nenhum precisar daquele trabalho, um deles é preparado na hora.
J, espaço ou clique fazem o que a terra pede; com a caixa nas mãos, pousam a caixa. WASD ou o dedo na tela andam.

## Combate

| | Teclado e mouse | Toque |
|---|---|---|
| Andar | WASD ou setas | arrastar o dedo na tela |
| Sequência de três golpes | J ou clique, três vezes | Facão |
| Golpe com salto | K, ou segurar J ou o clique | Salto |
| Esquiva | espaço, L ou botão direito | Esquiva |
| Aproximar a câmera | roda do mouse | botão "Câmera perto" |

## Rodar

Não há etapa de compilação, mas os módulos precisam de um servidor: `python3 -m http.server` nesta pasta e abrir `http://localhost:8000`.

## Onde mexer

- `js/work.js`: os trabalhos (`WORK`), escritos como os golpes, e as ferramentas: enxada, regador e saquinho de sementes. As mãos são medidas a partir do chão, e `on` prende a mão esquerda à ferramenta.
- `js/plot.js`: canteiros, plantas, colheita e caixa. `js/lida.js`: o que cada canteiro pede, o caminho até ele e o efeito de cada movimento.
- `js/hero.js`: os golpes da Íris (`ACTS`), escritos como poses no tempo, com alcance e força.
- `js/foe.js`: os espantalhos. `js/farm.js`: a fazenda. `js/fx.js`: rastro do facão, palha e poeira.
- `js/main.js`: regras, câmera, controles e a luta automática.
- `engine/motion.js`: como o corpo obedece a esses golpes. `limb` cuida dos braços e `step` das pernas, os dois com limites de junta (ombro, cotovelo, pulso, quadril, tornozelo), então uma pose exagerada em `ACTS` é contida em vez de deformar a personagem.
- `engine/` e `gen/`: motor de desenho e a personagem, copiados do Pocketful of Lies (branch `ccr-bd622982-lr3dvy`, pasta `caso-valadares/`), com ajustes para golpes de corpo inteiro.

Com `#combate` no endereço, a página abre no combate. Com `#quadro` (combate) ou `#quadro-lida`, o relógio para e a cena avança por `__jogo.G.tick(segundos)` e `__jogo.G.draw()`, para testes e gravação.

## Créditos

- Música: "Moil", de Ruskerdax (CC0). Efeitos: gravações CC0 do OpenGameArt.
- Three.js (licença MIT, em `vendor/LICENSE-three.txt`).
