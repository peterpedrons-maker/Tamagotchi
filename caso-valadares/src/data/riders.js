// The other passengers of the night train: they eat, doze, knit and look out of the window. Nobody suspects them of anything.
// [who, x, z, yaw, pose, mood]. Those who sit are placed on their chairs; `as` in engine/looks.js says whose body each one has.
const sit = (table, z, side, back = .76) => [-3 + 2.05 * table + side * back, z, -90 * side], B = z => -1.29 + z * .24, F = 1.43;
export const RIDERS = {
  restaurante: [
    ['viajante', ...sit(1, B(-1), 1), 'jornal'], ['senhora', ...sit(1, B(1), -1), 'trico'],
    ['moca', ...sit(3, B(1), -1), 'xicara', 'happy'], ['recruta', ...sit(3, B(1), 1), 'mesa', 'happy'], ['viajante2', ...sit(3, B(-1), -1), 'cochilo', 'sleep'],
    ['senhora2', ...sit(0, B(1), 1), 'mesa'], ['menino', ...sit(0, B(1), -1, .66), 'mesa', 'happy'],
    ['roceiro', ...sit(0, F, 1), 'cochilo', 'sleep'], ['moca2', ...sit(3, F, 1), 'xicara'], ['viajante3', ...sit(3, F, -1), 'jornal'],
  ],
  plataforma: [
    [['senhora2', -2.2, .55, 60, 'clasp', 'sad'], ['recruta2', -1.5, .95, -120, 'stand'], ['roceiro2', -5.2, -.75, 150, 'stand'], ['viajante3', 4.3, -.55, 20, 'hands'], ['moca3', 3.7, .10, 130, 'clasp']],
    [['moca2', -1.1, -.75, 60, 'clasp', 'happy'], ['moca3', -1.65, -.15, 75, 'hands', 'happy'], ['senhora', -.9, .35, 85, 'clasp', 'happy'], ['recruta2', -2.3, -.65, 75, 'stand', 'surprised'], ['menino', .1, .85, 100, 'stand', 'happy'], ['roceiro2', 4.4, -.60, -80, 'stand']],
    [['roceiro2', -4.6, -.55, 90, 'stand'], ['senhora2', 3.9, -.45, -60, 'clasp'], ['viajante3', -1.7, .30, 170, 'hands', 'nervous']],
    [['roceiro2', 4.2, -.30, -70, 'stand', 'happy'], ['moca3', 3.5, .55, 40, 'clasp'], ['menino', 1.9, -.45, 0, 'hands', 'happy']],
  ],
};
/** Who is in a room, ready for the stage. */
export const riders = (room, town = 0) => { /* the soldier gets off at the second stop */ const L = RIDERS[room]; return !L ? [] : (Array.isArray(L[0][0]) ? L[town] : L.filter(p => town < 2 || p[0] !== 'recruta')).map(([id, x, z, yaw, pose, expr]) => ({ id, at: [x, 0, z], yaw, pose, expr, extra: true })); };
