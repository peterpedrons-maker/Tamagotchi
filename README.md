# Dekotora · Rota Lendária

Protótipo de jogo de caminhão dekotora em 3D low-poly, inspirado em
*Bakusou Dekotora Densetsu* (Art Truck Battle, PS1, 1998).

Dois modos, escolhidos no menu principal (as telas deslizam de uma para a outra):

- **Carreira:** a viagem de Tóquio a Osaka, etapa por etapa, com frete, carteira e recordes
- **Modo livre:** você monta a viagem (paisagem, horário, estação, trânsito e distância),
  uma estrada nova a cada partida, sem frete nem pressa
- **Oficina:** uma garagem de tuning onde o dinheiro da carreira compra peças
  (`src/game/garage.ts`, interior em `src/game/workshop.ts`). O caminhão é dividido em
  19 peças com os nomes reais, em quatro áreas, com 165 formatos no total (13 murais
  laterais, 10 murais traseiros, 12 faixas de cabine, 14 letreiros, 12 lameiras...):
  - **Frente:** pintura da cabine, grade frontal, faróis, para-choque dianteiro,
    viseira, teto da cabine, retrovisores e letreiro (andon)
  - **Lateral:** painel lateral (mural), saia lateral, escapamentos, rodas e para-lamas
  - **Traseira:** porta traseira (mural), para-choque traseiro, lanternas e luz de freio
  - **Luzes:** luzes de marcação, efeito das luzes e neon de baixo

  A navegação é por setas, no estilo NFSU2: duas faixas finas para a área e a
  peça, e um cartão grande para o formato (dá para arrastar o dedo para o lado
  para trocar de formato). Cada formato é comprado uma vez, e depois a cor é
  escolhida de graça. Dá para ver no caminhão antes de comprar; a câmera vai até a
  peça. Cada formato instalado soma "estilo", um bônus em % no frete da carreira

A carreira é uma viagem tranquila de Tóquio a Osaka pela Tōkaidō, dividida em 6 etapas
(`src/game/stages.ts`), cada uma com paisagem, carga, horário do dia e trânsito próprios:

| Etapa | Rota | Paisagem | Horário |
| --- | --- | --- | --- |
| 1 | Tóquio → Odawara | cidade e cerejeiras | manhã |
| 2 | Odawara → Shizuoka | litoral de Suruga | dia |
| 3 | Shizuoka → Hamamatsu | campos de chá | tarde |
| 4 | Hamamatsu → Nagoya | litoral e lago Hamana | pôr do sol |
| 5 | Nagoya → Quioto | serra de Suzuka no outono | noite |
| 6 | Quioto → Osaka | cidade com trânsito pesado | noite |

Cada viagem sai de um galpão da transportadora (`src/game/depot.ts`), atravessa o pátio
até a rodovia e, depois do pórtico de chegada, entra no galpão do destino e para lá
dentro. As etapas são contínuas: a paisagem em que uma termina é a mesma em que a
seguinte começa (`startZone`/`endZone` em `stages.ts`), e o galpão de saída de uma etapa
é o de chegada da anterior (Odawara no litoral, Shizuoka nos campos de chá, Hamamatsu
no lago Hamana...).

Terminar uma etapa libera a próxima; o progresso, os recordes e a carteira ficam salvos
no navegador. À noite acendem os postes, as janelas, as lanternas dos carros e os faróis
do caminhão.

Dá para instalar como app (manifesto, ícones e o service worker `public/app-sw.js`,
que busca sempre a versão nova e guarda uma cópia para jogar sem internet). No Android,
use o botão "INSTALAR O JOGO" da tela de título; no iPhone, Compartilhar → Adicionar à
Tela de Início.

A direção é livre: botões de virar (ou um volante, nas opções) e pedais na tela, ou setas/WASD e espaço para frear, câmbio
automático de 7 marchas e ré segurando o freio parado. O caminhão tem peso: demora a
embalar, sofre na subida, inclina e abre a curva se entrar rápido demais. O jogador sai
do galpão, pega a rodovia e estaciona no galpão de destino. Ultrapassar rende um extra,
bater em carro ou guard-rail custa a lataria, e o frete vai para a carteira, que paga
os caminhões e os enfeites da oficina.

- Física de caminhão (`src/game/physics.ts`): modelo de bicicleta dinâmico com pneus que
  saturam, elipse de aderência, torque de diesel, arrasto, rampa, freio-motor, suspensão
  (rolagem e arfagem) e semirreboque articulado; com os botões, uma ajuda segura
  parte da curva e endireita ao soltar (desligável); pátios e limites da pista em `src/game/yard.ts`
- Three.js com materiais físicos (PBR), luz HDR, céu fotográfico, neblina, bloom e tom
  de cinema (`src/game/post.ts`); quatro níveis de gráficos nas opções e resolução automática
- Texturas de chão, paredes e telhados feitas de fotos CC0 do [ambientCG](https://ambientcg.com)
  (`tools/build_surfaces.py`); árvores, grama e flores (`tools/build_nature.py`) e céus
  (`tools/build_skies.py`) com material CC0 do [Poly Haven](https://polyhaven.com)
- Seis caminhões (4 t, 10 t, clássico, teto alto, bicudo V8 e carreta articulada) com
  potência, peso, velocidade, freio, direção, estabilidade e frete diferentes (`src/game/trucks.ts`)
- Oficina com 35 peças e mais de 300 formatos (`src/game/garage.ts`, `src/game/truck.ts`)
- Trânsito com 19 veículos japoneses modelados para o jogo (`tools/build_traffic.py`)
- Cidades com ruas laterais, calçadas, ruas transversais e muros de lote; sítios ligados à
  rodovia por estradas de terra
- Painel limpo: frete, barra da etapa e botão de pausa em cima; volante, pedais, velocímetro com a marcha, placa de distância, câmera e buzina embaixo; placa amarela avisa a curva e a velocidade segura. A pausa (botão, Esc ou P, ou ao sair do app) tem som, filtro, reiniciar e menu
- Interface no estilo dekotora: janelas com moldura cromada e lâmpadas que piscam em sequência, títulos em letreiro (andon) com kanji de pincel, ícones próprios, etapas como placas de rodovia nacional (国道) com carimbo hanko ao concluir, pausa como placa verde de área de descanso e resultado como recibo de entrega carimbado
- Filtro PS1 opcional (nas opções, na pausa ou tecla F): imagem de 240 linhas, cor de 15 bits com
  pontilhado, leve borrão de vídeo composto e linhas de varredura
- Viaduto do Shinkansen ao lado da rodovia (com túneis nos morros) e barcos no mar
- HUD de painel de caminhão: velocímetro analógico, placas laqueadas, rota Tōkaidō com
  estações, placa verde de rodovia e rádio com visor
- Sete câmeras (botão CÂMERA ou tecla C): atrás, longe, aérea, lateral, frente, cinema e
  para-choque
- Rádio com peças de koto, shakuhachi e shamisen de [PeriTune](https://peritune.com)
  (CC BY 4.0) e músicas japonesas com voz do Maou-Damashii (音楽：魔王魂); créditos em
  `public/audio/CREDITS.txt`
- Motorista realista ao volante: avatar da biblioteca Microsoft Rocketbox (MIT), sentado e
  empacotado por `tools/build_driver.py`; licença em `public/models/CREDITS.txt`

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

## Publicação

O GitHub Pages do repositório serve o branch `main`. A versão compilada (`npm run build`,
pasta `dist/`, sem o `sw.js`) vai para a pasta `dekotora/` do `main`:
https://peterpedrons-maker.github.io/Tamagotchi/dekotora/
