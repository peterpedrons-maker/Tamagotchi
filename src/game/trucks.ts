/**
 * The trucks: six Japanese cab-overs, bonnets and tractors with their own
 * bodywork, strength and handling. Names are made up; proportions follow the
 * usual 4-ton, 10-ton and tractor classes. Lengths in metres, nose at -Z.
 */

export type TruckId = "kaze" | "hayate" | "showa" | "raijin" | "kabuto" | "ryuo";

export interface TruckSpec {
  id: TruckId;
  name: string;
  jp: string;
  kind: string;
  desc: string;
  price: number;
  /** engine power (PS) and torque (kgf·m), as in a brochure */
  ps: number;
  torque: number;
  /** half-loaded weight, tonnes */
  mass: number;
  /** speed limiter, m/s */
  top: number;
  /** full braking, m/s² */
  brake: number;
  /** steering lock (degrees), how fast the wheel turns (locks per second) and the hardest cornering it takes (m/s²) */
  lock: number;
  quick: number;
  grip: number;
  /** how much the body leans, radians per m/s² */
  roll: number;
  /** freight multiplier (it carries more) */
  pay: number;
  /** engine sound pitch */
  pitch: number;
  /** overall length and width */
  length: number;
  width: number;
  /** cab: face z, width, length, bottom and height of the shell, style */
  cab: { z: number; w: number; l: number; y: number; h: number; r: number; rake: number; bow: number; hi: number; style: "small" | "std" | "retro" | "modern" | "bonnet" };
  /** bonnet in front of the cab (its nose z), if any */
  nose?: { z: number; w: number; h: number };
  /** cargo box: front and rear z, width, floor and top */
  box: { z0: number; z1: number; w: number; y0: number; y1: number };
  tyre: number;
  /** axle positions; the second value is true for dual wheels */
  axles: [z: number, dual: boolean][];
  /** z of the kingpin when the box is a semi-trailer */
  pin?: number;
}

export const TRUCKS: TruckSpec[] = [
  {
    id: "kaze",
    name: "KAZE 4T",
    jp: "風",
    kind: "Médio de 4 toneladas",
    desc: "Pequeno e ágil: a direção é leve e ele vira num espaço curto. Leva pouca carga.",
    price: 0,
    ps: 210,
    torque: 72,
    mass: 6.5,
    top: 29.5,
    brake: 7.2,
    lock: 42,
    quick: 3.4,
    grip: 4.3,
    roll: 0.007,
    pay: 0.85,
    pitch: 1.18,
    length: 8.6,
    width: 2.25,
    cab: { z: -4.2, w: 2.14, l: 1.85, y: 0.95, h: 2.05, r: 0.16, rake: 0.3, bow: 0.06, hi: 0, style: "small" },
    box: { z0: -2.02, z1: 4.05, w: 2.24, y0: 1.08, y1: 3.4 },
    tyre: 0.43,
    axles: [
      [-3.25, false],
      [2.35, true],
    ],
  },
  {
    id: "hayate",
    name: "HAYATE 10T",
    jp: "疾風",
    kind: "Pesado de 10 toneladas, baú asa",
    desc: "O dekotora clássico: equilibrado em tudo, com muito espaço para enfeitar.",
    price: 90000,
    ps: 330,
    torque: 130,
    mass: 12.5,
    top: 30.5,
    brake: 6.4,
    lock: 41,
    quick: 2.6,
    grip: 3.9,
    roll: 0.008,
    pay: 1,
    pitch: 1,
    length: 11.4,
    width: 2.5,
    cab: { z: -5.55, w: 2.46, l: 2.25, y: 1.17, h: 2.5, r: 0.17, rake: 0.2, bow: 0.05, hi: 0, style: "std" },
    box: { z0: -2.6, z1: 5.5, w: 2.5, y0: 1.3, y1: 4.25 },
    tyre: 0.52,
    axles: [
      [-4.35, false],
      [2.75, true],
      [4.05, true],
    ],
  },
  {
    id: "showa",
    name: "SHŌWA 77",
    jp: "昭和",
    kind: "Clássico dos anos 70",
    desc: "Cabine redonda e motor antigo: devagar na subida, mas rende muito estilo na chegada.",
    price: 140000,
    ps: 270,
    torque: 105,
    mass: 12.5,
    top: 28,
    brake: 5.2,
    lock: 38,
    quick: 2.1,
    grip: 3.4,
    roll: 0.013,
    pay: 1.2,
    pitch: 0.86,
    length: 11.0,
    width: 2.46,
    cab: { z: -5.35, w: 2.36, l: 2.1, y: 1.12, h: 2.3, r: 0.42, rake: 0.12, bow: 0.12, hi: 0, style: "retro" },
    box: { z0: -2.6, z1: 5.3, w: 2.46, y0: 1.3, y1: 4.0 },
    tyre: 0.52,
    axles: [
      [-4.05, false],
      [2.55, true],
      [3.85, true],
    ],
  },
  {
    id: "raijin",
    name: "RAIJIN HR",
    jp: "雷神",
    kind: "Pesado moderno, teto alto",
    desc: "Motor de 460 cv e freios fortes: acelera e segura a velocidade na serra.",
    price: 260000,
    ps: 460,
    torque: 221,
    mass: 14,
    top: 33,
    brake: 7.4,
    lock: 43,
    quick: 2.9,
    grip: 4.2,
    roll: 0.006,
    pay: 1.35,
    pitch: 0.95,
    length: 11.9,
    width: 2.5,
    cab: { z: -5.8, w: 2.49, l: 2.35, y: 1.05, h: 2.62, r: 0.24, rake: 0.42, bow: 0.13, hi: 0.72, style: "modern" },
    box: { z0: -2.7, z1: 5.75, w: 2.5, y0: 1.22, y1: 4.4 },
    tyre: 0.52,
    axles: [
      [-4.55, false],
      [3.0, true],
      [4.3, true],
    ],
  },
  {
    id: "kabuto",
    name: "KABUTO V8",
    jp: "兜",
    kind: "Bicudo com motor V8",
    desc: "O mais rápido da estrada. O capô comprido pede calma nas curvas.",
    price: 380000,
    ps: 540,
    torque: 255,
    mass: 14,
    top: 35.5,
    brake: 6,
    lock: 36,
    quick: 2.2,
    grip: 3.7,
    roll: 0.01,
    pay: 1.5,
    pitch: 0.8,
    length: 12.2,
    width: 2.5,
    cab: { z: -4.2, w: 2.3, l: 2.05, y: 1.1, h: 2.5, r: 0.2, rake: 0.22, bow: 0.06, hi: 0, style: "bonnet" },
    nose: { z: -5.72, w: 1.7, h: 1.3 },
    box: { z0: -1.6, z1: 5.8, w: 2.5, y0: 1.3, y1: 4.25 },
    tyre: 0.54,
    axles: [
      [-4.93, false],
      [3.0, true],
      [4.35, true],
    ],
  },
  {
    id: "ryuo",
    name: "RYŪŌ TRAILER",
    jp: "竜王",
    kind: "Cavalo mecânico com carreta",
    desc: "Dezesseis metros de luzes. Leva a maior carga e paga o melhor frete, mas é pesado de guiar.",
    price: 520000,
    ps: 520,
    torque: 255,
    mass: 20,
    top: 31,
    brake: 5.2,
    lock: 36,
    quick: 2,
    grip: 3.4,
    roll: 0.011,
    pay: 1.9,
    pitch: 0.76,
    length: 16.4,
    width: 2.5,
    cab: { z: -8.0, w: 2.49, l: 2.3, y: 1.08, h: 2.6, r: 0.2, rake: 0.32, bow: 0.1, hi: 0.5, style: "modern" },
    box: { z0: -4.6, z1: 8.0, w: 2.5, y0: 1.38, y1: 4.35 },
    tyre: 0.52,
    axles: [
      [-6.75, false],
      [-3.75, true],
      [-2.5, true],
      [4.7, true],
      [6.0, true],
    ],
    pin: -3.1,
  },
];

export const TRUCK: Record<TruckId, TruckSpec> = Object.fromEntries(TRUCKS.map((t) => [t.id, t])) as Record<TruckId, TruckSpec>;

/** Brochure bars, 0–1. */
export function truckStats(t: TruckSpec): { label: string; v: number; text: string }[] {
  const n = (v: number, a: number, b: number) => Math.max(0.08, Math.min(1, (v - a) / (b - a)));
  return [
    { label: "Potência", v: n(t.ps, 120, 560), text: `${t.ps} cv` },
    { label: "Arrancada", v: n(t.ps / t.mass, 14, 40), text: `${t.torque} kgf·m` },
    { label: "Velocidade", v: n(t.top, 24, 36), text: `${Math.round(t.top * 3.6)} km/h` },
    { label: "Direção", v: n(t.quick, 1.4, 3.6), text: t.quick >= 2.9 ? "leve" : t.quick >= 2.4 ? "média" : "pesada" },
    { label: "Estabilidade", v: n(t.grip - t.roll * 60, 2.2, 4), text: `${(t.grip / 9.81).toFixed(2).replace(".", ",")} g` },
    { label: "Freio", v: n(t.brake, 4, 7.6), text: `${t.brake.toFixed(1).replace(".", ",")} m/s²` },
    { label: "Carga", v: n(t.pay, 0.5, 1.95), text: `frete ×${t.pay.toFixed(2).replace(".", ",")}` },
  ];
}
