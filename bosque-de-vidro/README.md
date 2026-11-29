# Bosque de Vidro

Jogo zen em 3D sobre fazer um bonsai crescer.

Cada novo jogo gera um mundo fictício (um mapa ilustrado com regiões, rios e
montanhas). Você escolhe a região onde vai plantar, a espécie de árvore e o
primeiro habitante. A partir daí o tempo passa sozinho: dia e noite, e um clima
aleatório que depende da região (sol, nublado, chuva, tempestade, ventania,
neblina). Você não controla o clima; você cuida do bosque.

## Objetivo

Levar o bonsai de **muda** a **bonsai lendário** (muda → jovem → adulto →
ancião → lendário). Ele cresce mais rápido com saúde e harmonia altas.

- **Saúde** depende da umidade do solo estar na faixa que a espécie gosta, de
  luz e de vento/sol que ela tolera.
- **Harmonia** sobe com variedade de plantas, habitantes e poda; cai quando os
  galhos crescem desordenados.
- **Sementes** chegam com o vento (ventanias trazem mais) e servem para plantar.
- **Habitantes** chegam sozinhos quando o bosque atende o que eles precisam
  (veja o Caderno no jogo).

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
```

`?still` na URL desliga a animação e expõe `window.__bosque.step()` para
screenshots automáticos.

## Estrutura

- `src/main.js`: telas (menu, criação de mundo, jogo, pausa, opções), câmera, luz, loop e HUD
- `src/game.js`: regras: regiões, espécies, plantas, habitantes, simulação e salvamento
- `src/mapgen.js`: gerador de mundo e mapa ilustrado
- `src/world.js`: a bandeja, terreno, pedras e vegetação nativa de cada região, bichos e plantio
- `src/bonsai.js`: o bonsai do jogador, reconstruído conforme cresce
- `src/flora.js`: peças de plantas (galhos, copas, samambaias, musgo, grama, azaleias, cogumelos)
- `src/weather.js`: céu, nuvens, chuva, raios, vento e superfícies molhadas
- `src/util.js`: ruído, números aleatórios com semente, texturas e vento nas plantas
