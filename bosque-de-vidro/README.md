# Bosque de Vidro

Jogo zen em 3D: um bosque em miniatura dentro de um terrário de vidro. Você cuida
das plantas, da água e dos bichinhos que moram ali.

Feito com [Three.js](https://threejs.org) (WebGL) e Vite. Roda no navegador,
inclusive no celular. Toda a cena é gerada por código: pedras, bonsai, musgo,
samambaias, água e criaturas.

## Rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera dist/
```

## Controles

- Arrastar: girar a câmera · pinça / roda do mouse: zoom
- Tocar na cena: aproxima a câmera daquele ponto · botão "Centralizar" volta
- Borrifar, Podar (toque nas copas do bonsai), Noite/Dia, Habitantes
- Tocar na rã ou no lago

## Estrutura

- `src/main.js`: renderer, câmera orbital, luzes, dia/noite, interações e HUD
- `src/world.js`: monta o terrário (vidro, terreno, pedras, bonsai, musgo, água, bichos)
- `src/util.js`: ruído, números aleatórios com semente e texturas desenhadas em canvas
- `public/waternormals.jpg`: textura de ondas da água (exemplos do three.js, MIT)
