# Pocketful of Lies

Capítulo 1: A Estrela de Minas. Jogo de investigação em 3D, em estilo ilustrado: contorno a tinta, cores contínuas e luz pintada. Capítulo 1 completo: dublado em português, onze cômodos e um jardim, sete personagens, vinte provas para guardar nos bolsos do casaco e examinar na mão, conclusões e acusação final. Nada na tela avisa o que está solto: o jogador puxa, empurra, cava e esfrega para descobrir.

```
npm install
npm run dev
```

## Onde mexer
- `src/data/case1.js`: **toda a história** (pistas, detalhes dos itens, falas, reações, deduções, culpado e final). Dá para mudar sem tocar no motor. Uma fala pode ser uma conversa de ida e volta com a Íris; perguntas com `need` só surgem depois de uma descoberta; `chatter` é a conversa solta que se ouve ao passar.
  - `life` e `steps`: a casa viva, isto é, para onde cada pessoa vai conforme Íris junta provas, e os passos que dá pelo cômodo. `ears`: conversas atrás das portas. `lie`, dentro de uma pergunta: o que desmente a resposta. `dark`: o que dizem no apagão. `night`: as seis horas da reconstituição.
- `src/story.js`: as regras de tudo isso (quem está onde, escutar, mentira, apagão, reconstituição).
- `src/engine/looks.js`: tecidos e cores de cada pessoa.
- `src/engine/papers.js`: cartas, fotos e bilhetes.
- `src/engine/`: motor (`ink` traço, paletas e cor, `figure` corpo e tecidos, `motion` andar, poses e expressões, `room` cenários, `world` palco, `camera`, `nav`, `sound`).
- `src/ui/`: telas. `coat` (um lado do casaco aberto, com bolsos, linha vermelha, caderneta, item na mão), `motes` (terra, pó e faíscas), `menus` (título, pausa, opções, planta, jornal), `icons` (os ícones e o emblema do jogo), `prizes` (conquistas), `kit` (botões).
- `src/engine/shades.js`: a encenação do título (silhuetas nas janelas e o guarda-chuva).
- `src/engine/studio.js`: a mesa de análise, onde um item gira em 3D.
- `src/save.js`: progresso, opções e melhor resultado, guardados no navegador.
- `src/hands.js`: o que se mexe com o dedo nos closes (quadros, portinha, gaveta, tampas, terra). As peças de cada cômodo ficam em `PARTS`, no `world.js`.
- `src/engine/sound.js`: música por cômodo, sons ambientes, efeitos e as falas (`speak`). Cada cena tem suas músicas, que tocam inteiras e deixam a chuva respirar entre uma e outra.
- `src/main.js`: regras do jogo, andar, conversas, acusação e o gesto de abrir o casaco (`COAT`).

## Como a arte é gerada
Os arquivos de `src/gen/` são gerados por `tools/` (Python: numpy, scipy, scikit-image, trimesh, embreex, shapely, mapbox_earcut).
- `build_people.py [nomes]`: veste cada pessoa. As roupas passam por uma simulação de pano (`drape.py`) que as assenta sobre o corpo e apaga o que ficaria escondido por baixo. Precisa dos dados do MakeHuman.
- `build_rooms.py [nomes]`: constrói os cômodos e calcula a luz.
- `tools/stationery.py`: gera as molduras a nanquim e a fibra do papel da interface; o resultado fica nas variáveis CSS marcadas `stationery` em `index.html`.
- `src/engine/reflect.js`: espelhos de verdade e piso encerado. Acha sozinho todo vidro com o material `mirror`; o brilho de cada piso fica em `GLOSS`, em `src/engine/room.js`.
- `src/engine/hair.js`: o cabelo. Cada cabeça guarda de 200 a 500 mechas-guia (`tools/build_hair.py` → `src/gen/hair.js`) com peso, vento e colisão; os fios nascem ao longo delas na placa de vídeo. Quantidade e grossura por penteado em `CUT`.
- `src/engine/director.js`: a câmera das conversas. Escolhe entre plano aberto, por cima do ombro e rosto de quem fala, e corta conforme as falas.
- `tools/build_solids.py`: gera `src/gen/solids.js`, o contorno de tudo em que a Íris pode esbarrar. Rode depois de mudar um cenário (leva segundos). O movimento usa isso em `src/engine/nav.js`.
- `items.py`: os objetos do casaco e os pontos de detalhe de cada um (cômodo `itens`).
- `doors.py`: abre o vão das portas, monta as folhas e a passagem que mostra o cômodo vizinho.
- `pics.cjs`: tira as fotos e retratos da família dentro do próprio jogo (com `vite preview --port 4196` rodando).
- `shades.cjs`: recorta as silhuetas da família para as janelas do título.
- `thumbs.cjs`: miniaturas dos itens, pessoas e cômodos para os menus. Rode depois de `pics.cjs` e de um novo build.
- `plans.cjs`: fotografa cada cômodo de cima para o mapa (`src/gen/plans.js`). Rode depois de mudar um cenário e de um novo build. A posição de cada cômodo na casa está em `src/ui/plan.js`.

## Publicar
`npm run build` gera a pasta `dist/`, um site estático que roda em qualquer endereço, inclusive no GitHub Pages. `public/app.webmanifest`, os ícones e `sw.js` deixam o jogo ser instalado na tela inicial do celular e abrir sem internet depois da primeira vez.

## Tela
O jogo foi pensado para o celular deitado. O primeiro toque pede tela cheia e trava a posição horizontal onde o navegador deixa (`wide`, em `src/main.js`); com o celular em pé, aparece o aviso para virar. No iPhone, a tela cheia vem de instalar na tela inicial.

## Como o som é gerado
- `voices.py <pasta do Supertonic> <cache> <pasta do Whisper> [--again]`: dubla todas as falas do caso (`lines.mjs` as lista). Usa o [Supertonic 3](https://github.com/supertone-inc/supertonic) (código MIT, modelo OpenRAIL-M) pelo `sherpa-onnx`, com uma voz para cada personagem. Cada fala é lida três vezes; fica a tomada de melodia mais viva que o Whisper ainda entende. A tabela `ACT` guarda as marcações de cena: onde a voz faz pausa. Gera `public/som/voz_*.mp3` e `src/gen/vox.js`. A boca dos personagens segue o som (`mouth`, em `sound.js`). **Mudou uma fala no `case1.js`? Rode de novo**, senão ela aparece só como texto.
- `music.py <pasta>`: corta, nivela e empacota as músicas (`public/som/m_*.mp3`).
- `sounds.py <pastas>`: recorta as gravações e gera `efeitos.mp3`, os sons ambientes e `src/gen/fx.js`. Usa `score.py` só para as notas de piano e harpa da casa (MuseScore General, MIT).

### Músicas
| Arquivo | Música | Autoria | Licença |
|---|---|---|---|
| `m_malandros` | [Trouble Makers](https://opengameart.org/content/trouble-makers-coolriff-jazz) | Matthew Pablo | CC BY 3.0 |
| `m_saul` | [A Conversation with Saul](https://opengameart.org/content/a-conversation-with-saul-jazzblues-shuffle) | Matthew Pablo | CC BY 3.0 |
| `m_azedo` | [Deliciously Sour](https://opengameart.org/content/deliciously-sour) | Matthew Pablo | CC BY 3.0 |
| `m_delirio` | [Lurid Delusion](https://opengameart.org/content/lurid-delusion) | Matthew Pablo | CC BY 3.0 |
| `m_manha` | [A Cloudy Morning](https://opengameart.org/content/a-cloudy-morning-jazz) | Matthew Pablo | CC BY 3.0 |
| `m_cafe` | [Coffee Black](https://opengameart.org/content/coffee-black) | GrimFrenzy | CC BY 3.0 |
| `m_tomo` | [From Tome to Tome](https://opengameart.org/content/from-tome-to-tome) | el-corleo | CC BY 3.0 |
| `m_labuta` | [Moil](https://opengameart.org/content/moil) | Ruskerdax | CC0 |

Mudanças: volume nivelado, começo e fim suavizados, compressão em mp3; "Moil" foi encurtada. O fim de "Trouble Makers" também toca quando uma conclusão é costurada. Licença: https://creativecommons.org/licenses/by/3.0/

### Efeitos
Gravações, todas CC0, do OpenGameArt: 50 RPG sound effects, 54 casino sound effects e 85 short music jingles (Kenney), Door open, door close set (qubodup), 100 CC0 SFX, 100 CC0 SFX #2, 100 CC0 metal and wood SFX, Various sound effects, Various paper sound effects, Fantozzi's footsteps, Footsteps: leather, cloth, armor, 10 book page flips, Opening and closing a map, Door lock sounds, Pencil sounds, Cat purr/meow, Rain on window loop, Rain gutter loop, Rain long thunder e Fireplace sound loop.

## Origem
Corpos de base: MakeHuman (dados CC0). Roupas, cabelos, animação, cenários e texto são deste projeto.

## O jardim na chuva

- `src/engine/yard.js` espalha grama, folhas e pétalas sobre a malha assada e faz a chuva cair no próprio mundo: telhados e guarda-chuva seguram a água. As áreas pavimentadas e os telhados vêm de `R.yard`, em `tools/garden.py`.
- `src/engine/brolly.js` cuida do guarda-chuva: fecha, sacode e leva ao lado do corpo no coreto; abre de novo ao sair.
- `tools/build_people.py` costura o casaco da Íris duas vezes, aberto e abotoado (`buttoned`); o jogo passa de um para o outro (`shut`).
