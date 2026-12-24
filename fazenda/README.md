# Íris na roça (demonstração)

Teste de combate para um futuro jogo de fazenda com visão isométrica, no visual do Pocketful of Lies.
A cena luta sozinha até alguém tocar nos controles.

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

- `js/hero.js`: os golpes da Íris (`ACTS`), escritos como poses no tempo, com alcance e força.
- `js/foe.js`: os espantalhos. `js/farm.js`: a fazenda. `js/fx.js`: rastro do facão, palha e poeira.
- `js/main.js`: regras, câmera, controles e a luta automática.
- `engine/motion.js`: como o corpo obedece a esses golpes. `limb` cuida dos braços e `step` das pernas, os dois com limites de junta (ombro, cotovelo, pulso, quadril, tornozelo), então uma pose exagerada em `ACTS` é contida em vez de deformar a personagem.
- `engine/` e `gen/`: motor de desenho e a personagem, copiados do Pocketful of Lies (branch `ccr-bd622982-lr3dvy`, pasta `caso-valadares/`), com ajustes para golpes de corpo inteiro.

Com `#quadro` no endereço, o relógio para e a cena avança por `__jogo.G.tick(segundos)` e `__jogo.G.draw()`, para testes e gravação.

## Créditos

- Música: "Moil", de Ruskerdax (CC0). Efeitos: gravações CC0 do OpenGameArt.
- Three.js (licença MIT, em `vendor/LICENSE-three.txt`).
