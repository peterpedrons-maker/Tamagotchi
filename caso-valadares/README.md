# Caso Valadares: A Estrela de Minas

Jogo de investigação em 3D, em estilo ilustrado: contorno a tinta, cores contínuas e luz pintada. Capítulo 1 completo: seis cômodos, sete personagens, dezessete pistas, deduções e acusação final.

```
npm install
npm run dev
```

## Onde mexer
- `src/data/case1.js`: **toda a história** (pistas, falas, reações, deduções, culpado e final). Dá para mudar sem tocar no motor.
- `src/engine/looks.js`: tecidos e cores de cada pessoa.
- `src/engine/papers.js`: cartas, fotos e bilhetes.
- `src/engine/`: motor (`ink` traço, paletas e cor, `figure` corpo e tecidos, `motion` andar, poses e expressões, `room` cenários, `world` palco, `camera`, `nav`, `sound`).
- `src/main.js`: regras do jogo e interface.

## Como a arte é gerada
Os arquivos de `src/gen/` são gerados por `tools/` (Python: numpy, scipy, scikit-image, trimesh, embreex, shapely, mapbox_earcut).
- `build_people.py [nomes]`: veste cada pessoa. As roupas passam por uma simulação de pano (`drape.py`) que as assenta sobre o corpo e apaga o que ficaria escondido por baixo. Precisa dos dados do MakeHuman.
- `build_rooms.py [nomes]`: constrói os cômodos e calcula a luz.
- `doors.py`: abre o vão das portas, monta as folhas e a passagem que mostra o cômodo vizinho.
- `pics.cjs`: tira as fotos e retratos da família dentro do próprio jogo (com `vite preview --port 4196` rodando).

Corpos de base: MakeHuman (dados CC0). Roupas, cabelos, animação, cenários, texto e som são deste projeto.
