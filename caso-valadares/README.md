# Caso Valadares: A Estrela de Minas

Jogo de investigação em 3D, em estilo ilustrado: contorno a tinta, cores contínuas e luz pintada. Capítulo 1 completo: seis cômodos, sete personagens, dezessete provas para guardar nos bolsos do casaco e examinar na mão, conclusões e acusação final. Nada na tela avisa o que está solto: o jogador puxa, empurra, cava e esfrega para descobrir.

```
npm install
npm run dev
```

## Onde mexer
- `src/data/case1.js`: **toda a história** (pistas, detalhes dos itens, falas, reações, deduções, culpado e final). Dá para mudar sem tocar no motor. Uma fala pode ser uma conversa de ida e volta com a Íris; perguntas com `need` só surgem depois de uma descoberta; `chatter` é a conversa solta que se ouve ao passar.
- `src/engine/looks.js`: tecidos e cores de cada pessoa.
- `src/engine/papers.js`: cartas, fotos e bilhetes.
- `src/engine/`: motor (`ink` traço, paletas e cor, `figure` corpo e tecidos, `motion` andar, poses e expressões, `room` cenários, `world` palco, `camera`, `nav`, `sound`).
- `src/ui/`: telas. `coat` (um lado do casaco aberto, com bolsos, linha vermelha, caderneta, item na mão), `motes` (terra, pó e faíscas), `menus` (título, pausa, opções, planta, jornal), `icons` (os ícones e o emblema do jogo), `prizes` (conquistas), `kit` (botões).
- `src/engine/shades.js`: a encenação do título (silhuetas nas janelas e o guarda-chuva).
- `src/engine/studio.js`: a mesa de análise, onde um item gira em 3D.
- `src/save.js`: progresso, opções e melhor resultado, guardados no navegador.
- `src/hands.js`: o que se mexe com o dedo nos closes (quadros, portinha, gaveta, tampas, terra). As peças de cada cômodo ficam em `PARTS`, no `world.js`.
- `src/engine/sound.js`: música por cômodo, sons ambientes, efeitos e o instrumento de cada personagem.
- `src/main.js`: regras do jogo, andar, conversas, acusação e o gesto de abrir o casaco (`COAT`).

## Como a arte é gerada
Os arquivos de `src/gen/` são gerados por `tools/` (Python: numpy, scipy, scikit-image, trimesh, embreex, shapely, mapbox_earcut).
- `build_people.py [nomes]`: veste cada pessoa. As roupas passam por uma simulação de pano (`drape.py`) que as assenta sobre o corpo e apaga o que ficaria escondido por baixo. Precisa dos dados do MakeHuman.
- `build_rooms.py [nomes]`: constrói os cômodos e calcula a luz.
- `items.py`: os objetos do casaco e os pontos de detalhe de cada um (cômodo `itens`).
- `doors.py`: abre o vão das portas, monta as folhas e a passagem que mostra o cômodo vizinho.
- `pics.cjs`: tira as fotos e retratos da família dentro do próprio jogo (com `vite preview --port 4196` rodando).
- `shades.cjs`: recorta as silhuetas da família para as janelas do título.
- `thumbs.cjs`: miniaturas dos itens, pessoas e cômodos para os menus. Rode depois de `pics.cjs` e de um novo build.

## Publicar
`npm run build` gera a pasta `dist/`, um site estático que roda em qualquer endereço, inclusive no GitHub Pages. `public/app.webmanifest`, os ícones e `sw.js` deixam o jogo ser instalado na tela inicial do celular e abrir sem internet depois da primeira vez.

## Como o som é gerado
- `score.py [faixas]`: a partitura inteira, escrita em Python e tocada pelo `fluidsynth` com o banco de instrumentos MuseScore General (MIT). Gera as músicas de `public/som/`.
- `sounds.py <pasta>`: recorta e limpa as gravações, junta os toques musicais e gera `efeitos.mp3`, os sons ambientes e `src/gen/fx.js`. A pasta deve ter os pacotes abaixo, já extraídos.

Gravações, todas CC0, do OpenGameArt: 50 RPG sound effects (Kenney), 100 CC0 SFX e 100 CC0 SFX #2, 100 CC0 metal and wood SFX, Various sound effects, Fantozzi's footsteps, 10 book page flips, Opening and closing a map, Door lock sounds, Pencil sounds, Cat purr/meow, Amb rain loop 1, Rain long thunder e Fireplace sound loop.

## Origem
Corpos de base: MakeHuman (dados CC0). Roupas, cabelos, animação, cenários, texto e música são deste projeto.
