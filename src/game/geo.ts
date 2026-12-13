import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type V3 = [number, number, number];

const tmpColor = new THREE.Color();
const tmpMatrix = new THREE.Matrix4();
const tmpQuat = new THREE.Quaternion();
const tmpEuler = new THREE.Euler();

/** Paints a whole (non-indexed) geometry one flat colour via a `color` attribute. */
function paint(geo: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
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
  return g;
}

/**
 * Builds a low-poly model out of flat-coloured primitives and merges them into
 * one geometry (one draw call per model).
 */
export class GeoBuilder {
  private parts: THREE.BufferGeometry[] = [];

  private place(geo: THREE.BufferGeometry, color: number, pos: V3, rot?: V3): this {
    const g = paint(geo, color);
    tmpEuler.set(rot?.[0] ?? 0, rot?.[1] ?? 0, rot?.[2] ?? 0);
    tmpQuat.setFromEuler(tmpEuler);
    tmpMatrix.compose(new THREE.Vector3(...pos), tmpQuat, new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(tmpMatrix);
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
    return this.place(new THREE.CylinderGeometry(rTop, rBottom, h, seg), color, pos, rot);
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
  roof(l: number, w: number, h: number, color: number, pos: V3): this {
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
    return this.place(g, color, pos);
  }

  build(): THREE.BufferGeometry {
    const merged = mergeGeometries(this.parts, false);
    if (!merged) throw new Error("GeoBuilder: merge failed");
    merged.computeBoundingSphere();
    return merged;
  }
}
