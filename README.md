# Dekotora · Rota Lendária

Protótipo de jogo de caminhão dekotora em 3D low-poly, inspirado em
*Bakusou Dekotora Densetsu* (Art Truck Battle, PS1, 1998).

Leve o caminhão decorado de Tóquio a Osaka: arraste o dedo (ou use as setas) para
dirigir, passe raspando nos carros para fazer combo e não bata três vezes.

- Three.js, low-poly com sombreamento facetado
- O caminhão, a estrada e as montanhas são feitos por código; carros, árvores e prédios são modelos CC0
- Trilha sonora composta para o jogo (shamisen, koto, shakuhachi e taiko com samples reais do
  soundfont FluidR3) e efeitos sonoros gravados; créditos em `public/audio/CREDITS.txt`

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
- Casas e prédios: [LowPoly Buildings](https://opengameart.org/content/lowpoly-buildings), de Quaternius

Os modelos foram convertidos para GLB com as cores embutidas e simplificados (veja `public/models/CREDITS.txt`).

## Publicação

O GitHub Pages do repositório serve o branch `main`. A versão compilada (`npm run build`,
pasta `dist/`, sem o `sw.js`) vai para a pasta `dekotora/` do `main`:
https://peterpedrons-maker.github.io/Tamagotchi/dekotora/
