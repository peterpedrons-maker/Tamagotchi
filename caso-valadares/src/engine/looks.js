// Fabrics and colours of each person. [albedo, weave, ramp, shine]
// weaves: 0 plain, 1 herringbone tweed, 2 twill, 3 cable knit, 4 poplin, 5 velvet, 6 satin, 7 pinstripe, 8 wool felt, 9 silk crepe, 10 fur, 11 tartan
const W = { plain: 0, tweed: 1, twill: 2, knit: 3, poplin: 4, velvet: 5, satin: 6, pinstripe: 7, felt: 8, crepe: 9, fur: 10, tartan: 11, stripe: 12 };
const base = {
  skin: [.97, 0, 8, .08], hair: [.55, 0, 12, .55], brow: [.22, 0, 12, 0], whisker: [.34, 0, 12, .3], shirt: [.98, W.poplin, 6, .02], glove: [1.0, W.poplin, 6, 0],
  sweater: [.80, W.knit, 6, 0], trousers: [.50, W.twill, 16, 0], coat: [.62, W.tweed, 14, 0], trim: [.66, W.twill, 14, 0], satin: [.40, W.satin, 16, .9], scarf: [.92, W.knit, 2, 0], tie: [.50, W.satin, 3, .5],
  vest: [.50, W.twill, 16, .1], dress: [.52, W.crepe, 3, .3], skirt: [.62, W.tartan, 4, 0], felt: [.55, W.felt, 15, 0], fur: [.95, W.fur, 6, 0], leather: [.30, 0, 11, .75],
};
// face: [blush, shaved beard, eyeshadow, lines that age has left], lip: colour and strength, iris: eye colour
export const LOOKS = {
  iris: { hair: [.26, 0, 11, .60], brow: [.24, 0, 11, 0], face: [.55, 0, .16, 0.0], lip: [.70, .24, .24, .60], iris: [.40, .52, .66], leather: [.34, 0, 11, .8] },
  lia: { face: [.80, 0, .10, 0.0], lip: [.80, .32, .30, .55], iris: [.46, .30, .14], skin: [.97, 0, 9, .08], hair: [.46, 0, 17, .45], brow: [.28, 0, 17, 0], coat: [.78, W.knit, 5, 0], trim: [.70, W.knit, 5, 0], skirt: [.60, W.tartan, 4, 0], tie: [.55, W.satin, 2, .5], leather: [.40, 0, 3, .8] },
  celeste: { face: [.60, 0, .34, 0.55], lip: [.74, .12, .20, .80], iris: [.36, .56, .54], hair: [.86, 0, 13, .35], brow: [.45, 0, 13, 0], dress: [.60, W.velvet, 3, .3], skirt: [.60, W.velvet, 3, .3], satin: [.62, W.satin, 3, 1.], leather: [.40, 0, 3, .8] },
  otavio: { face: [.75, .60, 0, 0.25], lip: [.72, .36, .32, .40], iris: [.40, .46, .24], hair: [.50, 0, 11, .8], brow: [.36, 0, 11, 0], whisker: [.46, 0, 11, .3], coat: [.95, W.twill, 6, 0], trim: [.9, W.twill, 6, 0], satin: [.86, W.satin, 6, .5], trousers: [.42, W.twill, 14, 0], tie: [.40, W.satin, 3, .8] },
  severino: { face: [.35, .20, 0, 0.85], lip: [.56, .28, .24, .45], iris: [.32, .19, .11], skin: [.97, 0, 10, .1], hair: [.80, 0, 13, .2], brow: [.66, 0, 13, 0], coat: [.42, W.twill, 16, .1], satin: [.34, W.satin, 16, 1.], vest: [.62, W.pinstripe, 5, .1], trousers: [.52, W.pinstripe, 16, 0], tie: [.26, W.satin, 16, .8] },
  barros: { face: [.80, .75, 0, 0.4], lip: [.70, .36, .30, .40], iris: [.40, .24, .12], skin: [.97, 0, 9, .08], hair: [.42, 0, 12, .4], coat: [.80, W.twill, 15, 0], trim: [.74, W.twill, 15, 0], trousers: [.50, W.twill, 11, 0], tie: [.55, W.satin, 2, .5], felt: [.50, W.felt, 11, 0] },
  augusto: { face: [.95, .15, 0, 1.0], lip: [.74, .40, .38, .40], iris: [.38, .52, .66], hair: [.95, 0, 13, .2], brow: [.86, 0, 13, 0], whisker: [.95, 0, 13, .2], coat: [.56, W.velvet, 3, .4], satin: [.38, W.satin, 16, 1.], trousers: [.48, W.twill, 16, 0], tie: [.44, W.satin, 5, .6] },
  // Sereno do Mato Dentro
  leta: { face: [.45, 0, .06, .72], lip: [.70, .30, .28, .45], iris: [.38, .52, .66], hair: [.80, 0, 13, .3], brow: [.52, 0, 13, 0], skirt: [.44, W.twill, 16, 0], coat: [.52, W.tweed, 16, 0], trim: [.46, W.twill, 16, 0], vest: [.58, W.crepe, 3, .15], tie: [.36, W.satin, 16, .7], leather: [.30, 0, 11, .8], button: [.80, W.satin, 5, .8] },
  fausto: { face: [.75, .45, 0, .40], lip: [.72, .36, .32, .40], iris: [.36, .26, .14], skin: [.97, 0, 8, .08], hair: [.62, 0, 13, .8], brow: [.40, 0, 13, 0], whisker: [.60, 0, 13, .3], coat: [.70, W.pinstripe, 15, .05], trim: [.64, W.twill, 15, 0], vest: [.66, W.crepe, 5, .2], trousers: [.66, W.pinstripe, 15, 0], tie: [.52, W.satin, 4, .7] },
  jussara: { face: [.70, 0, .40, .45], lip: [.80, .12, .18, .85], iris: [.32, .20, .12], skin: [.97, 0, 9, .08], hair: [.34, 0, 12, .4], brow: [.24, 0, 12, 0], dress: [.46, W.crepe, 16, .15], skirt: [.46, W.crepe, 16, .15], satin: [.62, W.satin, 3, 1.], felt: [.34, W.crepe, 16, .2], leather: [.28, 0, 12, .9] },
  vidal: { face: [.65, .25, 0, .62], lip: [.72, .40, .36, .35], iris: [.40, .50, .40], hair: [.88, 0, 13, .25], brow: [.74, 0, 13, 0], whisker: [.88, 0, 13, .2], coat: [.62, W.tweed, 4, 0], trim: [.54, W.twill, 4, 0], vest: [.84, W.crepe, 6, .1], trousers: [.62, W.twill, 11, 0], tie: [.52, W.satin, 3, .7] },
  anacleto: { face: [.20, .55, .30, .20], lip: [.74, .50, .48, .30], iris: [.44, .52, .60], hair: [.34, 0, 12, .9], brow: [.24, 0, 12, 0], coat: [.50, W.felt, 16, 0], trim: [.44, W.felt, 16, 0], sweater: [.72, W.knit, 5, 0], scarf: [.62, W.tartan, 3, 0], trousers: [.62, W.twill, 16, 0], glove: [.62, W.knit, 15, 0] },
  tonico: { face: [.60, 0, 0, 0], lip: [.62, .30, .26, .45], iris: [.30, .18, .10], skin: [.97, 0, 10, .1], hair: [.30, 0, 12, .3], coat: [.62, W.felt, 3, 0], trim: [.70, W.satin, 5, .6], button: [.90, W.satin, 5, .9], trousers: [.46, W.twill, 16, 0], tie: [.30, W.satin, 16, .8] },
  // Sanatorio Boa Vista
  aristeu: { face: [.90, .25, 0, .95], lip: [.72, .36, .34, .40], iris: [.40, .52, .60], hair: [.92, 0, 13, .2], brow: [.90, 0, 13, 0], whisker: [.95, 0, 13, .25], coat: [.50, W.velvet, 14, .4], satin: [.62, W.satin, 5, .9], shirt: [.62, W.stripe, 3, 0], trousers: [.62, W.stripe, 3, 0], felt: [.62, W.stripe, 3, 0], trim: [.86, W.felt, 6, 0], leather: [.5, 0, 3, .3] },
  custodia: { face: [.50, 0, 0, .75], lip: [.66, .32, .28, .35], iris: [.36, .26, .16], skin: [.97, 0, 9, .08], brow: [.50, 0, 13, 0], dress: [.50, W.felt, 14, 0], shirt: [1.34, W.poplin, 6, .05], leather: [.26, 0, 12, .7] },
  norma: { face: [.55, 0, .30, .10], lip: [.78, .22, .20, .70], iris: [.36, .24, .12], skin: [.97, 0, 9, .1], hair: [.30, 0, 12, .5], brow: [.24, 0, 12, 0], dress: [1.26, W.poplin, 6, .03], skirt: [1.26, W.poplin, 6, .03], shirt: [1.32, W.poplin, 6, .03], coat: [.60, W.knit, 3, 0], trim: [.52, W.knit, 3, 0], tie: [.52, W.satin, 3, .4], leather: [.92, 0, 6, .5] },
  heitor: { face: [.55, .35, 0, .40], lip: [.72, .36, .32, .40], iris: [.44, .54, .66], hair: [.74, 0, 13, .9], brow: [.44, 0, 13, 0], whisker: [.46, 0, 13, .4], coat: [1.24, W.poplin, 6, .03], trim: [1.20, W.poplin, 6, .03], shirt: [.90, W.poplin, 14, .02], trousers: [.52, W.pinstripe, 16, 0], tie: [.56, W.satin, 5, .8], leather: [.30, 0, 12, 1.] },
  olimpia: { face: [.85, 0, .26, .55], lip: [.76, .20, .26, .70], iris: [.42, .54, .66], hair: [.97, 0, 6, .35], brow: [.70, 0, 13, 0], dress: [.66, W.velvet, 13, .35], skirt: [.66, W.velvet, 13, .35], satin: [.70, W.satin, 3, .9], felt: [.60, W.felt, 13, 0], tie: [.62, W.felt, 5, .2], trim: [.80, 0, 5, .2], fur: [.70, W.fur, 11, 0], glove: [.95, W.satin, 6, .3], leather: [.34, 0, 16, .8] },
  inacio: { face: [.45, .70, 0, .25], lip: [.70, .38, .34, .35], iris: [.38, .28, .14], skin: [.97, 0, 9, .08], hair: [.36, 0, 12, .3], brow: [.26, 0, 12, 0], dress: [.62, W.felt, 11, 0], skirt: [.62, W.felt, 11, 0], lace: [.95, 0, 6, 0], felt: [.72, W.felt, 4, 0] },
};
// what the other outfits of Iris are made of
Object.assign(LOOKS, Object.fromEntries(Object.entries({
  iris_trench: { coat: [.80, W.twill, 15, 0], trim: [.70, W.twill, 15, 0], shirt: [.98, W.poplin, 6, .02], tie: [.56, W.satin, 3, .5], trousers: [.50, W.twill, 16, 0], button: [.40, 0, 11, .5] },
  iris_saia: { coat: [.66, W.tweed, 4, 0], trim: [.52, W.velvet, 4, .15], sweater: [.92, W.knit, 6, 0], skirt: [.72, W.tartan, 3, 0], trousers: [.34, 0, 16, .1], leather: [.36, 0, 11, .8] },
  iris_japona: { coat: [.56, W.felt, 14, 0], trim: [.50, W.felt, 14, 0], sweater: [.84, W.knit, 6, 0], scarf: [.80, W.knit, 3, 0], trousers: [.74, W.twill, 15, 0], button: [.80, W.satin, 5, .8] },
  iris_gala: { coat: [.50, W.felt, 12, .1], trim: [.42, W.satin, 12, 1.], satin: [.42, W.satin, 12, 1.], dress: [.58, W.velvet, 3, .35], button: [1.3, 0, 6, .9], leather: [.24, 0, 12, .9] },
  iris_colete: { coat: [.62, W.pinstripe, 16, .05], trim: [.40, W.satin, 16, .8], satin: [.40, W.satin, 16, .8], vest: [.66, W.crepe, 5, .25], tie: [.40, W.satin, 3, .8], shirt: [.98, W.poplin, 6, .02], trousers: [.56, W.pinstripe, 16, 0] },
}).map(([k, v]) => [k, { ...LOOKS.iris, ...v }])));
LOOKS.barros_pijama = { ...LOOKS.barros, coat: [.62, W.stripe, 3, 0], trim: [.60, W.felt, 3, 0], trousers: [.62, W.stripe, 3, 0], button: [.95, 0, 6, .4] }; // the ward dresses him
export const lookOf = (who, mat) => LOOKS[who]?.[mat] || base[mat] || [.5, 0, 0, 0];
