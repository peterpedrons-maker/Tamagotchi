import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { model } from "./assets";
import { vertexMat } from "./models";
import { Tile } from "./pixel";

/**
 * Elevated Shinkansen line beside the highway: unit pieces for the viaduct
 * (instanced per segment) and trains built from the Kenney Train Kit (CC0).
 */

const CONCRETE = 0xc2c0b8;

/** One metre of deck (scaled along Z per segment): slab, parapets, ballast and two tracks. */
export const viaductDeck = (() => {
  const b = new GeoBuilder().tile(Tile.Concrete);
  b.box(10.4, 1.2, 1, CONCRETE, [0, 0, 0]);
  b.box(0.35, 1.5, 1, 0xd0cec6, [-5.05, 1.3, 0]);
  b.box(0.35, 1.5, 1, 0xd0cec6, [5.05, 1.3, 0]);
  b.box(11, 0.25, 1, 0x9c9a92, [0, -0.62, 0]);
  b.tile(Tile.Gravel).box(9.6, 0.16, 1, 0x8a847a, [0, 0.66, 0]);
  b.tile(-1);
  for (const t of [-2.2, 2.2]) for (const r of [-0.72, 0.72]) b.box(0.12, 0.16, 1, 0x5c5f63, [t + r, 0.82, 0]);
  return b.build();
})();

/** Unit-height pier (scaled to reach the ground). */
export const viaductPier = new GeoBuilder().tile(Tile.Concrete).box(2.6, 1, 1.8, CONCRETE, [0, 0.5, 0]).build();

/** Catenary mast with a cross arm over both tracks. */
export const viaductMast = new GeoBuilder()
  .box(0.22, 6.2, 0.22, 0x8f9296, [-4.6, 3.1, 0])
  .box(5.6, 0.16, 0.16, 0x8f9296, [-1.9, 5.9, 0])
  .box(0.06, 0.6, 0.06, 0x55585c, [-2.2, 5.5, 0])
  .box(0.06, 0.6, 0.06, 0x55585c, [2.2, 5.5, 0])
  .build();

/** Concrete tunnel portal where the line enters a hill. */
export const tunnelPortal = new GeoBuilder()
  .tile(Tile.Concrete)
  .box(13, 9.5, 1.6, 0xb5b3ab, [0, 4.75, 0])
  .tile(-1)
  .box(9.6, 6.6, 1.8, 0x16171a, [0, 3.9, 0])
  .build();

export interface Train {
  cars: THREE.Mesh[];
  /** Arc position of the leading car, direction (+1 same as the truck), speed m/s. */
  s: number;
  dir: number;
  speed: number;
  track: number;
  active: boolean;
  wait: number;
}

/** Length of one car along the track (metres). */
export const CAR_LEN = 17.5;

function carMesh(name: string, flip: boolean, width: number, height: number): THREE.Mesh {
  const geo = model(name);
  const size = geo.boundingBox!.getSize(new THREE.Vector3());
  const m = new THREE.Mesh(geo, vertexMat);
  // Kenney trains face +Z; the game's forward is -Z
  m.scale.set(width / size.x, height / size.y, CAR_LEN / size.z);
  m.rotation.order = "YXZ";
  m.userData.flip = flip;
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** A Shinkansen (nose, 6 cars, nose) or a red local train (cab, 3 cars, cab). */
export function makeTrain(kind: "bullet" | "local", dir: number, track: number): Train {
  const cars: THREE.Mesh[] = [];
  if (kind === "bullet") {
    cars.push(carMesh("train-electric-bullet-a", false, 3.4, 4.2));
    for (let k = 0; k < 6; k++) cars.push(carMesh("train-electric-bullet-b", false, 3.4, 4.2));
    cars.push(carMesh("train-electric-bullet-a", true, 3.4, 4.2));
  } else {
    cars.push(carMesh("train-electric-city-a", false, 3.0, 4.4));
    for (let k = 0; k < 3; k++) cars.push(carMesh("train-electric-city-c", false, 3.0, 4.4));
    cars.push(carMesh("train-electric-city-a", true, 3.0, 4.4));
  }
  return { cars, s: 0, dir, speed: kind === "bullet" ? 62 : 34, track, active: false, wait: 0 };
}

/** Concrete block wall (ブロック塀) along a house lot, one metre long; scaled along Z. */
export const blockWall = new GeoBuilder()
  .tile(Tile.Concrete)
  .box(0.18, 1.15, 1, 0xc9c6bc, [0, 0.575, 0])
  .box(0.26, 0.08, 1, 0xa9a69c, [0, 1.19, 0])
  .build();
