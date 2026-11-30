# Caso Valadares

Jogo de investigação leve e charmoso, em capítulos. Em cada capítulo há um crime,
locais para examinar, pistas, suspeitos para interrogar e, no fim, uma acusação.

Toda a arte é vetorial (SVG) e desenhada por código, então a câmera pode dar zoom
em qualquer ponto da cena sem precisar de imagens extras.

## Rodar

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # gera dist/
```

## Estrutura

- `src/data/case1.js`: o capítulo (textos, pistas, locais, falas e reações). Novos capítulos são novos arquivos de dados.
- `src/art/library.js`: a biblioteca do casarão (cenário em camadas, luz, chuva)
- `src/art/closeups.js`: as ilustrações de perto de cada pista, algumas com ação (desdobrar, abrir, afastar)
- `src/art/portraits.js`: retratos dos suspeitos com quatro expressões
- `src/main.js`: câmera (zoom, pinça, arrastar), visão de perto, caderno, interrogatório e abertura
