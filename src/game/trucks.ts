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
  /** cruising speeds of the three gears, m/s */
  gears: [number, number, number];
  accel: number;
  brake: number;
  /** seconds for a lane change, and how much the body leans */
  lane: number;
  roll: number;
  /** 0–1: how well it holds its speed uphill */
  pull: number;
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
    desc: "Pequeno e ágil: troca de faixa num instante. Leva pouca carga.",
    price: 0,
    ps: 210,
    torque: 72,
    gears: [19.5, 25, 29.5],
    accel: 3.5,
    brake: 8,
    lane: 0.48,
    roll: 0.007,
    pull: 0.45,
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
    gears: [19.5, 25, 30.5],
    accel: 3.2,
    brake: 7,
    lane: 0.6,
    roll: 0.008,
    pull: 0.6,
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
    gears: [18.5, 23.5, 28],
    accel: 2.5,
    brake: 5.8,
    lane: 0.75,
    roll: 0.013,
    pull: 0.35,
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
    gears: [20.5, 27, 33],
    accel: 4.2,
    brake: 8.4,
    lane: 0.56,
    roll: 0.006,
    pull: 0.85,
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
    desc: "O mais rápido da estrada. O capô comprido pede calma nas trocas de faixa.",
    price: 380000,
    ps: 540,
    torque: 255,
    gears: [21, 28.5, 35.5],
    accel: 4.6,
    brake: 6.6,
    lane: 0.72,
    roll: 0.01,
    pull: 0.92,
    pay: 1.5,
    pitch: 0.8,
    length: 12.9,
    width: 2.5,
    cab: { z: -4.35, w: 2.3, l: 2.05, y: 1.1, h: 2.55, r: 0.2, rake: 0.22, bow: 0.06, hi: 0, style: "bonnet" },
    nose: { z: -6.3, w: 1.9, h: 1.42 },
    box: { z0: -1.75, z1: 6.25, w: 2.5, y0: 1.3, y1: 4.25 },
    tyre: 0.54,
    axles: [
      [-5.15, false],
      [3.4, true],
      [4.75, true],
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
    gears: [19, 25, 31],
    accel: 2.3,
    brake: 5.6,
    lane: 0.92,
    roll: 0.011,
    pull: 0.7,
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
    { label: "Subida", v: t.pull, text: `${t.torque} kgf·m` },
    { label: "Velocidade", v: n(t.gears[2], 24, 36), text: `${Math.round(t.gears[2] * 3.6)} km/h` },
    { label: "Dirigibilidade", v: n(1 / t.lane, 0.8, 2.15), text: `${t.lane.toFixed(2).replace(".", ",")} s/faixa` },
    { label: "Freio", v: n(t.brake, 4, 8.6), text: `${t.brake.toFixed(1).replace(".", ",")} m/s²` },
    { label: "Carga", v: n(t.pay, 0.5, 1.95), text: `frete ×${t.pay.toFixed(2).replace(".", ",")}` },
  ];
}
