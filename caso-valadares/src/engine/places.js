// What the weather is like in each place out of doors. Everything not listed here has a roof.
export const OUTDOORS = { fachada: { rain: 1, fog: 0, wind: [2.6, 0, .9, 1.1], coat: 1 }, praca: { rain: 0, fog: 1, wind: [.5, 0, .3, .32], coat: 0 }, varanda: { rain: 0, fog: .38, wind: [.9, 0, .4, .45], coat: 0 }, varandat: { rain: 0, fog: 0, wind: [2.1, 0, .7, .9], coat: 0 }, plataforma: { rain: 0, fog: .30, wind: [.7, 0, .3, .35], coat: 0 }, patio: { rain: 0, fog: .22, wind: [.8, 0, .3, .4], coat: 0 } };
/** aboard the night train the floor sways and the land goes by */
export const ABOARD = new Set(['restaurante', 'carro', 'cabine9', 'cabine4', 'cabine5', 'copa', 'bagagem', 'varandat']);
export const open = name => !!OUTDOORS[name], stormy = name => !!OUTDOORS[name]?.rain;
