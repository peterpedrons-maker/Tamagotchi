# Dekotora · Rota Lendária

Protótipo de jogo de caminhão dekotora em 3D low-poly, inspirado em
*Bakusou Dekotora Densetsu* (Art Truck Battle, PS1, 1998).

Uma viagem tranquila de Tóquio a Osaka. Como no jogo do PS1, o caminhão segue a faixa
sozinho: você só troca de faixa (toque à esquerda/direita, deslize ou use as setas) e
escolhe a marcha (deslize para cima/baixo ou setas ↑/↓). Ultrapassar rende um extra,
raspar em outro carro custa a lataria, e o frete de cada entrega vai para a carteira,
que vai pagar os enfeites da futura oficina.

- Three.js, low-poly com sombras em tempo real e leve granulado de pixel
- Texturas em pixel art no chão, nas casas, telhados, árvores, postes e viadutos, feitas a
  partir de fotos CC0 do [ambientCG](https://ambientcg.com) (`tools/build_textures.py`,
  créditos em `public/textures/CREDITS.txt`); tufos de grama, mar animado, marcas de pneu
  no asfalto e cromado com reflexo do céu
- O caminhão dekotora é feito por código, com texturas pintadas no estilo PS1 (cabine,
  portas, murais, andon) e lanternas redondas com brilho
- Cidades com ruas laterais, calçadas, ruas transversais e muros de lote; sítios ligados à
  rodovia por estradas de terra
- Fundo com fotos panorâmicas CC0 do [Poly Haven](https://polyhaven.com) (morros e
  montanhas, `tools/build_backdrop.py`) e o Monte Fuji
- Filtro PS1 opcional (botão ou tecla F): imagem de 240 linhas, cor de 15 bits com
  pontilhado, leve borrão de vídeo composto e linhas de varredura
- Viaduto do Shinkansen ao lado da rodovia (com túneis nos morros) e barcos no mar
- HUD de painel de caminhão: velocímetro analógico, placas laqueadas, rota Tōkaidō com
  estações, placa verde de rodovia e rádio com visor
- Sete câmeras (botão CÂMERA ou tecla C): atrás, longe, aérea, lateral, frente, cinema e
  para-choque
- A estrada e as casas japonesas são feitas por código; carros, caminhões,
  árvores, casas e prédios das cidades são modelos CC0 (Kenney e Quaternius)
- Rádio do caminhão com músicas japonesas do Maou-Damashii (音楽：魔王魂) e efeitos
  sonoros gravados; créditos em `public/audio/CREDITS.txt`

## Mundo aberto (teste, etapa 1)

Abra com `?mundo` no fim do endereço (ou pelo link na tela de título):
https://peterpedrons-maker.github.io/Tamagotchi/dekotora/?mundo

- Região de teste: Fuji (Shizuoka), com as estradas e os prédios reais do
  OpenStreetMap em escala 1:1 (código em `src/world/`)
- Piloto de faixa (segue a faixa, troca de faixa e vira nos cruzamentos) ou
  direção livre com volante, acelerador, freio e ré
- Os dados da região são gerados por `tools/build_region.py` a partir de
  arquivos baixados do Overpass:
  `python3 -I tools/build_region.py <pasta-osm> public/world fuji`

Dados do mapa © colaboradores do OpenStreetMap, licença ODbL
(https://www.openstreetmap.org/copyright). Os arquivos `public/world/fuji*`
são derivados desses dados e seguem a mesma licença.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Créditos dos modelos 3D (CC0)

- Carros: [Car Kit](https://opengameart.org/content/car-kit), de Kenney
- Árvores, arbustos e pedras: [Ultimate Nature Pack](https://opengameart.org/content/low-poly-nature-pack-1), de Quaternius
- Casas, prédios, fábricas e postes de luz: City Kit (Suburban, Commercial, Industrial, Roads), de [Kenney](https://kenney.nl)
- Caminhões do trânsito: Retro Urban Kit, de [Kenney](https://kenney.nl)
- Shinkansen e trem local no viaduto: Train Kit, de [Kenney](https://kenney.nl)
- Barcos no mar: Watercraft Kit, de [Kenney](https://kenney.nl)

Os modelos foram convertidos para GLB com as cores embutidas e simplificados (veja `public/models/CREDITS.txt`).

## Publicação

O GitHub Pages do repositório serve o branch `main`. A versão compilada (`npm run build`,
pasta `dist/`, sem o `sw.js`) vai para a pasta `dekotora/` do `main`:
https://peterpedrons-maker.github.io/Tamagotchi/dekotora/
