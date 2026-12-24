# Pocketful of Lies

Jogo de investigação em 3D, em estilo ilustrado: contorno a tinta, cores contínuas e luz pintada. Três capítulos completos e dublados em português: **A Estrela de Minas** (o casarão), **O Homem com V** (a cidade de Sereno) e **O Leito 9** (o sanatório). As provas são guardadas nos bolsos do casaco e examinadas na mão, e cada capítulo termina com conclusões e acusação. Nada na tela avisa o que está solto: o jogador puxa, empurra, cava e esfrega para descobrir.

```
npm install
npm run dev
```

## Onde mexer
- `src/data/case1.js`, `case2.js`, `case3.js`: **toda a história** de cada capítulo (pistas, detalhes dos itens, falas, reações, deduções, culpado e final). Dá para mudar sem tocar no motor. Uma fala pode ser uma conversa de ida e volta com a Íris; perguntas com `need` só surgem depois de uma descoberta; `chatter` é a conversa solta que se ouve ao passar.
  - `life` e `steps`: a casa viva, isto é, para onde cada pessoa vai conforme Íris junta provas, e os passos que dá pelo cômodo. `ears`: conversas atrás das portas. `lie`, dentro de uma pergunta: o que desmente a resposta. `dark`: o que dizem no apagão. `night`: as seis horas da reconstituição.
- `src/story.js`: as regras de tudo isso (quem está onde, escutar, mentira, apagão, reconstituição).
- `src/office.js` e `src/data/office.js`: o escritório da Íris (telefonemas, mapa de Minas, culpados, pontas soltas, estante e guarda-roupa) e **os textos dele**. Os casos do mapa ficam em `cases`, as pistas secretas em `secrets`, as ligações entre elas em `links` e as roupas em `clothes`. O contorno de Minas está em `src/data/minas.js` (IBGE, via click_that_hood). A sala é feita por `tools/office.py`.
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
- `voz/`: **experiência guardada, fora do jogo** (o sotaque agradou menos que o do Supertonic 3; as gravações estão no commit cbd4102): dubla a família e o inspetor com o [Qwen3-TTS 1.7B](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base) (Apache-2.0), que roda no processador. As vozes são inventadas a partir de uma descrição (`cast.py`), não copiam ninguém. Ordem, com os modelos `VoiceDesign/` e `Base/` em `PASTA`:
  1. `gen.py` cria candidatas a voz de cada personagem; as escolhidas ficam em `PASTA/refs.json`.
  2. `lines.py PASTA` lista as falas. `say.py` escreve "ti", "di", "te" e "de" como se fala no Brasil ("detetchivi"), porque sem isso o modelo sai com sotaque estrangeiro.
  3. `dub.py PASTA guide PASTA/full/g.json 4 12` e o mesmo com `h.json` gravam duas tomadas de cada fala, seguindo a emoção dela. O modo `clone` também existe, mas escorrega para o sotaque de Portugal. `fast.py` é um laço enxuto que dá o mesmo resultado do original em um terço do tempo.
  4. `rate.py` dá nota a cada tomada (naturalidade pelo UTMOS, palavras entendidas pelo Whisper, semelhança com a voz de referência e sotaque: um reconhecedor de fonemas conta o “s” chiado e as vogais engolidas de Portugal) e `pack.py` fica com a melhor de cada fala e gera `public/som/voz_*.mp3` e `src/gen/vox.js`.
- `voices.py <pasta do Supertonic> <cache> <pasta do Whisper> [--again]`: a dublagem que está no jogo, com o [Supertonic 3](https://github.com/supertone-inc/supertonic) (código MIT, modelo OpenRAIL-M). A tabela `ACT` com as marcações de pausa vale para as duas. **Mudou uma fala no `case1.js`? Grave de novo**, senão ela aparece só como texto. A boca dos personagens segue o som (`lips.js` e `mouth`, em `sound.js`).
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
- **Roupas e penteados da Íris.** Cada roupa é um corpo inteiro (`iris_trench`, `iris_saia`, `iris_japona`, `iris_colete`, `iris_gala` em `tools/people.py`; a de sempre é `iris`), sempre com um casaco que abre do lado esquerdo, porque é ali que ficam os bolsos. O jogo só baixa a que ela está usando. Os seis penteados são assentados sobre cada roupa (`python3 build_hair.py iris iris_saia ...` → `src/gen/hair_iris*.js`), então refaça os cabelos depois de mexer numa roupa. O que está livre e o que se ganha fica em `outfits`, `hair` e `dye`, em `src/data/office.js`; as cores de cada roupa ficam em `src/engine/looks.js`; as miniaturas saem de `node tools/thumbs.cjs src/gen/thumbs.js roupas,cabelos`.
- Saia comprida ou casaco abotoado encurtam o passo (`tight` em `figure.js`, `narrow` em `motion.js`) e o pano acompanha o joelho (`carry`).
