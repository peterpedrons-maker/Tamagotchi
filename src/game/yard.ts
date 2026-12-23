import * as THREE from "three";
import { GeoBuilder } from "./geo";
import { canvasTexture, matte } from "./materials";
import { vertexMat } from "./roadside";
import { DEPART_S, DEPOT_LAT, type Track } from "./track";

/**
 * The depot yards as the driver meets them: where the truck may go, the painted
 * arrows into the shed, the parking bay and the cones along the edges.
 */

/** Guard rail (a little inside its posts). */
const RAIL = 8.45;
const SHED_IN = [DEPOT_LAT - 6.2, DEPOT_LAT + 2.9];
const YARD_R = DEPOT_LAT + 6;
/** How exactly the truck must stand in the bay to finish the delivery. */
export const BAY = { along: 6.5, across: 3.2 };

const mix = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));

export function rightLimit(track: Track, s: number): number {
  const a = track.arriveS;
  if (Math.abs(s - DEPART_S) < 15.4 || Math.abs(s - a) < 15.4) return SHED_IN[1];
  if (s < DEPART_S + 95) return s < DEPART_S + 48 ? YARD_R : mix(YARD_R, RAIL, (s - DEPART_S - 48) / 44);
  if (s > track.trip + 10) return mix(RAIL, YARD_R, (s - track.trip - 12) / 34);
  return RAIL;
}

export function leftLimit(track: Track, s: number, lat: number): number {
  if (lat > 11) {
    // in the yard: shed wall, then the line of cones by the door
    const d = s - DEPART_S;
    if (d < 15.4) return SHED_IN[0];
    if (d < 36) return DEPOT_LAT - 7.4;
    const e = track.arriveS - s;
    if (e < 15.4) return SHED_IN[0];
    if (e < 44) return mix(SHED_IN[0], 9.5, (e - 15.4) / 28);
  }
  return -RAIL;
}

/** The slab of the shed is a step up from the yard. */
export function slabHeight(track: Track, s: number, lat: number): number {
  if (lat < DEPOT_LAT - 8) return 0;
  const d = Math.min(Math.abs(s - DEPART_S), Math.abs(s - track.arriveS));
  return 0.16 * Math.min(1, Math.max(0, (18.5 - d) / 4));
}

const arrowTex = canvasTexture(64, 96, (g) => {
  g.clearRect(0, 0, 64, 96);
  g.fillStyle = "#ffffff";
  g.beginPath();
  g.moveTo(32, 4);
  g.lineTo(60, 44);
  g.lineTo(42, 44);
  g.lineTo(42, 92);
  g.lineTo(22, 92);
  g.lineTo(22, 44);
  g.lineTo(4, 44);
  g.closePath();
  g.fill();
});
arrowTex.userData.shared = true;
arrowTex.userData.shared = true;
const bayTex = canvasTexture(128, 256, (g) => {
  g.clearRect(0, 0, 128, 256);
  g.strokeStyle = "#ffd23f";
  g.lineWidth = 7;
  g.strokeRect(6, 6, 116, 244);
  g.fillStyle = "rgba(255,210,63,0.16)";
  g.fillRect(6, 6, 116, 244);
  g.fillStyle = "#ffd23f";
  g.textAlign = "center";
  g.font = "bold 54px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
  g.fillText("停", 64, 116);
  g.fillText("車", 64, 180);
});

bayTex.userData.shared = true;

bayTex.userData.shared = true;

/** Paint and cones for both yards. The arrows light up a little so they can be read at night. */
export function makeYards(track: Track): THREE.Group {
  const g = new THREE.Group();
  const paint = (map: THREE.Texture, color: number, glow: number) =>
    matte({ map, color, emissive: color, emissiveMap: map, emissiveIntensity: glow, transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const arrowMat = paint(arrowTex, 0xf4f1e4, track.night ? 0.5 : 0.12);
  const bayMat = paint(bayTex, 0xffffff, track.night ? 0.6 : 0.25);
  const arrow = new THREE.PlaneGeometry(1.7, 3.4).rotateX(-Math.PI / 2);
  const lay = (geo: THREE.BufferGeometry, mat: THREE.Material, s: number, lat: number, turn: number, lift: number) => {
    const m = new THREE.Mesh(geo, mat);
    track.pos(s, lat, m.position, lift);
    m.rotation.order = "YXZ";
    m.rotation.set(Math.atan(track.slopeAt(s)), -track.headingAt(s) - turn, 0);
    m.receiveShadow = true;
    m.renderOrder = 2;
    g.add(m);
  };
  const along = (path: (s: number) => number, from: number, to: number) => {
    for (let s = from; s <= to; s += 9) lay(arrow, arrowMat, s, path(s), Math.atan((path(s + 1) - path(s - 1)) / 2), 0.1);
  };
  along((s) => track.departLat(s), DEPART_S + 22, DEPART_S + 74);
  along((s) => track.arriveLat(s), track.trip + 6, track.arriveS - 20);
  lay(new THREE.PlaneGeometry(4.2, 20).rotateX(-Math.PI / 2), bayMat, track.arriveS - 0.5, DEPOT_LAT, 0, 0.19);

  const b = new GeoBuilder();
  const v = new THREE.Vector3();
  const cone = (s: number, lat: number) => {
    track.pos(s, lat, v, 0.06);
    b.box(0.46, 0.06, 0.46, 0x15161a, [v.x, v.y + 0.03, v.z]);
    b.cone(0.19, 0.72, 12, 0xe8560f, [v.x, v.y + 0.42, v.z]);
    b.cyl(0.095, 0.13, 0.13, 12, 0xf2f2ee, [v.x, v.y + 0.46, v.z]);
  };
  const row = (from: number, to: number, step: number, at: (s: number) => number) => {
    for (let s = from; s <= to; s += step) cone(s, at(s));
  };
  // closing in on the carriageway, opening off it, and the mouth of the shed
  row(DEPART_S + 50, DEPART_S + 90, 4, (s) => rightLimit(track, s) + 0.5);
  row(track.trip + 14, track.trip + 44, 4, (s) => rightLimit(track, s) + 0.5);
  row(track.arriveS - 42, track.arriveS - 18, 4, (s) => leftLimit(track, s, 20) - 0.5);
  const cones = new THREE.Mesh(b.build(), vertexMat);
  cones.castShadow = cones.receiveShadow = true;
  g.add(cones);
  return g;
}
