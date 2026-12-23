import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type V3 = [number, number, number];

const tmpColor = new THREE.Color();
const tmpMatrix = new THREE.Matrix4();
const tmpQuat = new THREE.Quaternion();
const tmpEuler = new THREE.Euler();

/**
 * Paints a whole (non-indexed) geometry one flat colour via a `color` attribute,
 * and tags it with a texture layer (`tile` = layer + 1, 0 = untextured; see pixel.ts).
 */
function paint(geo: THREE.BufferGeometry, color: number, tile: number): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute("uv");
  const count = g.getAttribute("position").count;
  const arr = new Float32Array(count * 3);
  tmpColor.setHex(color);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = tmpColor.r;
    arr[i * 3 + 1] = tmpColor.g;
    arr[i * 3 + 2] = tmpColor.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(arr, 3));
  g.setAttribute("tile", new THREE.BufferAttribute(new Float32Array(count).fill(tile < 0 ? 0 : tile + 1), 1));
  return g;
}

/** Adds an untextured `tile` attribute (0) to geometries that lack one. */
export function ensureTile(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  if (!geo.getAttribute("tile")) {
    geo.setAttribute("tile", new THREE.BufferAttribute(new Float32Array(geo.getAttribute("position").count), 1));
  }
  return geo;
}

/**
 * Builds a low-poly model out of flat-coloured primitives and merges them into
 * one geometry (one draw call per model).
 */
export class GeoBuilder {
  private parts: THREE.BufferGeometry[] = [];
  private layer = -1;
  /** extra transform for the parts added while it is set (see `frame`) */
  private fr: THREE.Matrix4 | null = null;

  /** `detail` multiplies the segments of round parts. */
  constructor(private detail = 1) {}

  /** Applies `m` after placing each following part (null = none). */
  frame(m: THREE.Matrix4 | null): this {
    this.fr = m;
    return this;
  }

  /** Texture layer for the parts added after this call (-1 = plain colour). */
  tile(layer: number): this {
    this.layer = layer;
    return this;
  }

  private place(geo: THREE.BufferGeometry, color: number, pos: V3, rot?: V3): this {
    const g = paint(geo, color, this.layer);
    tmpEuler.set(rot?.[0] ?? 0, rot?.[1] ?? 0, rot?.[2] ?? 0);
    tmpQuat.setFromEuler(tmpEuler);
    tmpMatrix.compose(new THREE.Vector3(...pos), tmpQuat, new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(tmpMatrix);
    if (this.fr) g.applyMatrix4(this.fr);
    this.parts.push(g);
    return this;
  }

  box(w: number, h: number, d: number, color: number, pos: V3, rot?: V3): this {
    return this.place(new THREE.BoxGeometry(w, h, d), color, pos, rot);
  }

  /** Box with bevelled edges (radius r). */
  rbox(w: number, h: number, d: number, r: number, color: number, pos: V3, rot?: V3): this {
    return this.place(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2) * 0.999), color, pos, rot);
  }

  get empty(): boolean {
    return this.parts.length === 0;
  }

  cyl(rTop: number, rBottom: number, h: number, seg: number, color: number, pos: V3, rot?: V3): this {
    return this.place(new THREE.CylinderGeometry(rTop, rBottom, h, seg < 6 ? seg : Math.round(seg * this.detail)), color, pos, rot);
  }

  cone(r: number, h: number, seg: number, color: number, pos: V3, rot?: V3): this {
    return this.place(new THREE.ConeGeometry(r, h, seg), color, pos, rot);
  }

  ico(r: number, color: number, pos: V3, scale: V3 = [1, 1, 1]): this {
    const g = new THREE.IcosahedronGeometry(r, 0);
    g.scale(...scale);
    return this.place(g, color, pos);
  }

  /** Gable roof: ridge runs along X, width w (Z), height h, length l. */
  roof(l: number, w: number, h: number, color: number, pos: V3, rot?: V3): this {
    const x = l / 2;
    const z = w / 2;
    // prettier-ignore
    const p = [
      // front slope (+z)
      -x, 0, z,  x, 0, z,  x, h, 0,   -x, 0, z,  x, h, 0,  -x, h, 0,
      // back slope (-z)
      x, 0, -z,  -x, 0, -z,  -x, h, 0,   x, 0, -z,  -x, h, 0,  x, h, 0,
      // gables
      -x, 0, -z,  -x, 0, z,  -x, h, 0,
      x, 0, z,  x, 0, -z,  x, h, 0,
    ];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.computeVertexNormals();
    return this.place(g, color, pos, rot);
  }

  /** Underside of a gable roof, seen from inside. */
  ceiling(l: number, w: number, h: number, color: number, pos: V3, rot?: V3): this {
    const x = l / 2;
    const z = w / 2;
    // prettier-ignore
    const p = [
      -x, 0, z,  x, h, 0,  x, 0, z,   -x, 0, z,  -x, h, 0,  x, h, 0,
      x, 0, -z,  -x, h, 0,  -x, 0, -z,   x, 0, -z,  x, h, 0,  -x, h, 0,
    ];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.computeVertexNormals();
    return this.place(g, color, pos, rot);
  }

  /** Hipped roof (yosemune / irimoya look): eaves l × w at y = 0, ridge along X of length `ridge`. */
  hip(l: number, w: number, h: number, ridge: number, color: number, pos: V3): this {
    const x = l / 2;
    const z = w / 2;
    const r = ridge / 2;
    // prettier-ignore
    const p = [
      -x, 0, z,  x, 0, z,  r, h, 0,   -x, 0, z,  r, h, 0,  -r, h, 0,
      x, 0, -z,  -x, 0, -z,  -r, h, 0,   x, 0, -z,  -r, h, 0,  r, h, 0,
      -x, 0, -z,  -x, 0, z,  -r, h, 0,
      x, 0, z,  x, 0, -z,  r, h, 0,
    ];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.computeVertexNormals();
    return this.place(g, color, pos);
  }

  /** Adds any geometry (its uv is dropped). */
  add(geo: THREE.BufferGeometry, color: number, pos: V3 = [0, 0, 0], rot?: V3): this {
    return this.place(geo.clone(), color, pos, rot);
  }

  build(): THREE.BufferGeometry {
    if (!this.parts.length) return new THREE.BufferGeometry();
    const merged = mergeGeometries(this.parts, false);
    if (!merged) throw new Error("GeoBuilder: merge failed");
    merged.computeBoundingSphere();
    return merged;
  }
}
