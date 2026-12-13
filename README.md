# Dekotora · Rota Lendária

Protótipo de jogo de caminhão dekotora em 3D low-poly com visual de PlayStation 1,
inspirado em *Bakusou Dekotora Densetsu* (Art Truck Battle, PS1, 1998).

Leve o caminhão decorado de Tóquio a Osaka: arraste o dedo (ou use as setas) para
dirigir, passe raspando nos carros para fazer combo e não bata três vezes.

- Three.js, renderizado em baixa resolução e ampliado sem suavização
- Efeitos PS1 nos shaders: vértices "tremendo" na grade de pixels e cor de 15 bits com dithering
- Todos os modelos (caminhão, carros, árvores, casas, montanhas) são feitos por código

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
