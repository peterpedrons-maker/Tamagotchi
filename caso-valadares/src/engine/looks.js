// Fabrics and colours of each person. [albedo, weave, ramp, shine]
// weaves: 0 plain, 1 herringbone tweed, 2 twill, 3 cable knit, 4 poplin, 5 velvet, 6 satin, 7 pinstripe, 8 wool felt, 9 silk crepe, 10 fur, 11 tartan
const W = { plain: 0, tweed: 1, twill: 2, knit: 3, poplin: 4, velvet: 5, satin: 6, pinstripe: 7, felt: 8, crepe: 9, fur: 10, tartan: 11 };
const base = {
  skin: [.97, 0, 0, .08], hair: [.30, 0, 0, .55], brow: [.10, 0, 0, 0], whisker: [.22, 0, 0, .3], shirt: [.98, W.poplin, 6, .02], glove: [1.02, W.poplin, 6, 0],
  sweater: [.80, W.knit, 0, 0], trousers: [.36, W.twill, 0, 0], coat: [.56, W.tweed, 0, 0], trim: [.60, W.twill, 0, 0], satin: [.34, W.satin, 0, .9], scarf: [.92, W.knit, 2, 0], tie: [.50, W.satin, 3, .5],
  vest: [.50, W.twill, 0, .1], dress: [.52, W.crepe, 3, .3], skirt: [.62, W.tartan, 4, 0], felt: [.50, W.felt, 0, 0], fur: [.95, W.fur, 6, 0], leather: [.20, 0, 0, .75],
};
export const LOOKS = {
  iris: { skinTone: .97, eye: 0 },
  lia: { skinTone: .80, hair: [.22, 0, 0, .6], coat: [.70, W.knit, 5, 0], trim: [.62, W.knit, 5, 0], skirt: [.60, W.tartan, 4, 0], tie: [.55, W.satin, 2, .5], leather: [.26, 0, 3, .8], brow: [.06, 0, 0, 0] },
  celeste: { skinTone: 1.0, hair: [.86, 0, 6, .35], brow: [.42, 0, 0, 0], dress: [.58, W.velvet, 3, .3], skirt: [.58, W.velvet, 3, .3], satin: [.62, W.satin, 3, 1.], leather: [.35, 0, 3, .8] },
  otavio: { skinTone: .92, hair: [.16, 0, 0, .95], coat: [.96, W.twill, 6, 0], trim: [.9, W.twill, 6, 0], satin: [.90, W.satin, 6, .6], trousers: [.26, W.twill, 0, 0], tie: [.16, W.satin, 0, .8] },
  severino: { skinTone: .52, hair: [.80, 0, 6, .2], brow: [.62, 0, 0, 0], coat: [.24, W.twill, 0, .1], satin: [.18, W.satin, 0, 1.], vest: [.62, W.pinstripe, 5, .1], trousers: [.30, W.pinstripe, 0, 0], tie: [.14, W.satin, 0, .8] },
  barros: { skinTone: .86, hair: [.18, 0, 0, .4], coat: [.84, W.twill, 6, 0], trim: [.78, W.twill, 6, 0], trousers: [.38, W.twill, 0, 0], tie: [.55, W.satin, 2, .5], felt: [.44, W.felt, 5, 0] },
  augusto: { skinTone: .98, hair: [.98, 0, 6, .2], brow: [.85, 0, 6, 0], whisker: [.98, 0, 6, .2], coat: [.52, W.velvet, 3, .4], satin: [.30, W.satin, 0, 1.], trousers: [.34, W.twill, 0, 0], tie: [.40, W.satin, 5, .6] },
};
export const lookOf = (who, mat) => LOOKS[who]?.[mat] || base[mat] || [.5, 0, 0, 0];
