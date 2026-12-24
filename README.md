# Tamagotchi

Jogos feitos no navegador, sem instalação. Cada pasta é um jogo independente.

| Jogo | Pasta | O que é |
|---|---|---|
| **Fim da Linha** | [`fimdalinha/`](fimdalinha/) | Tower defense em 3D isométrico (Three.js): o carrinho de ouro anda sozinho no trilho, você monta torres e se reforça nas estações. |
| **Gravewell Sanatorium** | [`gravewell/`](gravewell/) | Terror de perseguição em 3D com visual de PS1 (Three.js): sem armas, você foge, se esconde e resolve puzzles num sanatório construído sobre um castelo. Três capítulos, cada um com o seu perseguidor. Código em `gravewell/src`, gerado com `gravewell/build.sh`. A pasta `novo-jogo/` só leva o link antigo para cá. |
| **Pocketful of Lies** | [`pocketful-of-lies/`](pocketful-of-lies/) | Jogo de investigação em 3D ilustrado (Three.js), dublado em português: ande pelo casarão, interrogue a família, guarde as provas no casaco e acuse o culpado. Código-fonte e créditos das músicas na pasta `caso-valadares/` do branch `ccr-bd622982-lr3dvy`. |
| **Íris na roça** (demonstração) | [`fazenda/`](fazenda/) | Teste de combate para um futuro jogo de fazenda com visão isométrica, no visual do Pocketful of Lies: Íris luta de facão contra espantalhos no terreiro. |
| **Dekotora** | [`dekotora/`](dekotora/) | Viagem tranquila de caminhão dekotora em 3D low-poly (Three.js), com sombras, texturas em pixel art e rádio de músicas japonesas: troque de faixa e entregue a carga de Tóquio a Osaka. Código-fonte no branch `claude/novo-jogo-4bsdmr`. |
| **Lanterna** | [`lanterna/`](lanterna/) | RPG de ação em pixel art com esqueleto animado, combos, habilidades e chefe final. |
| **Pesca** | [`pesca/`](pesca/) | Primeiro protótipo, um RPG de pescaria. |

## Jogar

Com o GitHub Pages ligado no branch `main`, os jogos ficam em:

- https://peterpedrons-maker.github.io/Tamagotchi/fimdalinha/
- https://peterpedrons-maker.github.io/Tamagotchi/gravewell/
- https://peterpedrons-maker.github.io/Tamagotchi/pocketful-of-lies/
- https://peterpedrons-maker.github.io/Tamagotchi/dekotora/
- https://peterpedrons-maker.github.io/Tamagotchi/lanterna/
- https://peterpedrons-maker.github.io/Tamagotchi/pesca/

Para rodar localmente, abra o `index.html` de cada pasta no navegador (o Fim da Linha baixa o Three.js de um CDN, então precisa de internet).
