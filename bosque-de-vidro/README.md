# Bosque de Vidro

Jogo zen em 3D: um bosque em miniatura numa grande bandeja de cerâmica (suiban),
ao ar livre, com bonsai, lago, bichinhos e clima de verdade: sol, nuvens, chuva,
tempestade com raios, ventania e neblina.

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
- Regar, Podar (toque nas copas do bonsai), Clima, Noite/Dia, Habitantes
- O clima também muda sozinho a cada 1–2 minutos
- Tocar na rã ou no lago

## Estrutura

- `src/main.js`: renderer, câmera orbital, luzes, dia/noite, interações e HUD
- `src/world.js`: monta a bandeja, terreno, pedras, bonsai, bordo, azaleias, musgo, grama, lago e bichos
- `src/weather.js`: céu, nuvens, chuva, raios, vento e superfícies molhadas
- `?still` na URL desliga a animação e expõe `window.__bosque.step()` (para screenshots automáticos)
- `src/util.js`: ruído, números aleatórios com semente e texturas desenhadas em canvas
- `public/waternormals.jpg`: textura de ondas da água (exemplos do three.js, MIT)
