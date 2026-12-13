import * as THREE from "three";
import { mulberry32 } from "./rand";

/**
 * Pixel-art ground textures. The terrain is coloured per vertex (zone colours)
 * and gets a small 32×32 pixel tile on top, projected from above in world
 * space so it never stretches. Tiles live in one texture array (one layer per
 * ground type).
 *
 * Texel encoding: alpha 255 → the RGB is a brightness multiplier for the vertex
 * colour (204 = unchanged); alpha 0 → the RGB is an absolute colour (flowers,
 * pebbles, foam), which keeps its own hue whatever the zone colour is.
 */
export const enum Tile {
  Flowers = 0,
  Grass = 1,
  Asphalt = 2,
  Sand = 3,
  Water = 4,
  Gravel = 5,
  Rows = 6,
  Dirt = 7,
}
const TILE_COUNT = 8;
const N = 32;
/** World metres covered by one tile (8 texels per metre). */
const TILE_SIZE = 4;

function buildTiles(): THREE.DataArrayTexture {
  const data = new Uint8Array(N * N * 4 * TILE_COUNT);
  const rand = mulberry32(77);
  const set = (layer: number, x: number, y: number, r: number, g: number, b: number, abs = false) => {
    const i = ((layer * N + ((y + N) % N)) * N + ((x + N) % N)) * 4;
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    data[i + 3] = abs ? 0 : 255;
  };
  const mul = (layer: number, x: number, y: number, k: number) => {
    const v = Math.max(0, Math.min(255, Math.round(204 * k)));
    set(layer, x, y, v, v, v);
  };
  // a cheap tileable value noise
  const grid = (cells: number, seed: number) => {
    const r = mulberry32(seed);
    const g = Array.from({ length: cells * cells }, r);
    return (x: number, y: number) => {
      const fx = (x / N) * cells;
      const fy = (y / N) * cells;
      const x0 = Math.floor(fx);
      const y0 = Math.floor(fy);
      const tx = fx - x0;
      const ty = fy - y0;
      const at = (a: number, b: number) => g[(((b % cells) + cells) % cells) * cells + (((a % cells) + cells) % cells)];
      const top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx;
      const bot = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx;
      return top + (bot - top) * ty;
    };
  };
  const clumps = grid(8, 5);
  const fine = grid(16, 9);

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const c = clumps(x, y);
      const f = fine(x, y);
      // grass: clumpy light/dark patches with a few blade highlights
      const grass = 0.84 + c * 0.22 + (rand() < 0.08 ? 0.1 : 0) - (rand() < 0.06 ? 0.08 : 0);
      mul(Tile.Grass, x, y, grass);
      mul(Tile.Flowers, x, y, grass);
      // asphalt: fine grain, a few darker tar spots
      mul(Tile.Asphalt, x, y, 0.94 + f * 0.08 + (rand() < 0.05 ? 0.07 : 0) - (rand() < 0.03 ? 0.08 : 0));
      // sand: soft ripples
      mul(Tile.Sand, x, y, 0.95 + Math.sin((y + c * 6) * 0.8) * 0.03 + (rand() - 0.5) * 0.05);
      // water: horizontal glints
      const wave = Math.sin(x * 0.55 + Math.sin(y * 0.9) * 2 + y * 1.7);
      mul(Tile.Water, x, y, 0.95 + (wave > 0.86 ? 0.22 : 0) + c * 0.05);
      // gravel / rock: coarse speckle
      mul(Tile.Gravel, x, y, 0.82 + rand() * 0.28 + c * 0.08);
      // crop rows: alternating furrows
      const row = (y >> 2) % 2 === 0;
      mul(Tile.Rows, x, y, (row ? 1.08 : 0.84) + (rand() - 0.5) * 0.08 + c * 0.05);
      // dirt
      mul(Tile.Dirt, x, y, 0.88 + c * 0.16 + (rand() - 0.5) * 0.08);
    }
  }
  // flowers: 2×2-ish blossoms in absolute colours
  const blossoms: [number, number, number][] = [
    [250, 250, 245],
    [255, 214, 72],
    [245, 150, 190],
    [190, 150, 235],
  ];
  for (let k = 0; k < 22; k++) {
    const x = Math.floor(rand() * N);
    const y = Math.floor(rand() * N);
    const [r, g, b] = blossoms[Math.floor(rand() * blossoms.length)];
    set(Tile.Flowers, x, y, r, g, b, true);
    if (rand() < 0.6) set(Tile.Flowers, x + 1, y, r, g, b, true);
    if (rand() < 0.4) set(Tile.Flowers, x, y + 1, r * 0.85, g * 0.85, b * 0.85, true);
  }
  // white foam specks on the water, pale pebbles on the gravel
  for (let k = 0; k < 10; k++) set(Tile.Water, Math.floor(rand() * N), Math.floor(rand() * N), 235, 245, 250, true);
  for (let k = 0; k < 14; k++) set(Tile.Gravel, Math.floor(rand() * N), Math.floor(rand() * N), 196, 192, 182, true);

  const tex = new THREE.DataArrayTexture(data, N, N, TILE_COUNT);
  tex.format = THREE.RGBAFormat;
  tex.type = THREE.UnsignedByteType;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

let tiles: THREE.DataArrayTexture | null = null;

/**
 * Lambert material for the terrain: vertex colours × pixel tile chosen by the
 * per-vertex `tile` attribute, with shadows, lighting and fog from three.js.
 */
export function terrainMaterial(): THREE.MeshLambertMaterial {
  tiles ??= buildTiles();
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const tileTex = tiles;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.tileTex = { value: tileTex };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float tile;\nvarying vec3 vGroundPos;\nvarying float vTile;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGroundPos = position;\nvTile = tile;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nuniform highp sampler2DArray tileTex;\nvarying vec3 vGroundPos;\nvarying float vTile;",
      )
      .replace(
        "#include <color_fragment>",
        `vec4 tileTexel = texture(tileTex, vec3(vGroundPos.xz / ${TILE_SIZE.toFixed(1)}, floor(vTile + 0.5)));
        diffuseColor.rgb = tileTexel.a > 0.5 ? diffuseColor.rgb * vColor * tileTexel.rgb * 1.25 : tileTexel.rgb;`,
      );
  };
  mat.customProgramCacheKey = () => "terrain-tiles";
  return mat;
}

/**
 * Small pixel texture painted with `draw` on a w×h grid and shown with hard
 * (nearest) pixels — used for walls, cloud sprites and the sun.
 */
export function pixelTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestMipmapLinearFilter;
  return tex;
}
