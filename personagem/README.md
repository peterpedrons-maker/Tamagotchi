# Íris na chuva

Visualizador 3D de uma personagem original, com o visual de nanquim pontilhado: poucos tons, contorno a tinta e um laranja de destaque.

- `npm install && npm run dev` abre a página; `npm run build` gera `dist/`.
- `src/ink.js`: contorno e pontilhado. `src/character.js`: esqueleto e tecidos. `src/motion.js`: andar, correr, piscar e simulação do casaco, cachecol e cabelo. `src/street.js`: a praça.
- `src/character-data.js` é gerado por `python3 tools/build_character.py` (precisa de numpy, scipy, scikit-image, trimesh, embreex e de uma cópia do repositório MakeHuman; o caminho fica em `tools/body.py`).

O corpo parte da malha base, das formas e do esqueleto do [MakeHuman](https://github.com/makehumancommunity/makehuman), liberados em CC0. Roupas, botas, cachecol, cabelo, movimento e cenário foram feitos aqui.
