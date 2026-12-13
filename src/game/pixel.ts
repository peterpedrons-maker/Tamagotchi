import * as THREE from "three";

/**
 * Pixel-art textures. All surfaces share one texture array of 64×64 tiles
 * (public/textures/tiles.png, built by tools/build_textures.py from CC0
 * ambientCG photos plus a few hand-drawn tiles). A tile is a brightness
 * multiplier for the vertex colour, so the same "plaster" tile works for a
 * cream wall and a grey one; pixels with alpha 128 are absolute colours
 * (flowers, foam).
 *
 * - Terrain: projected from above in world space (attribute `tile` = layer).
 * - Props: box-projected in object space (attribute `tile` = layer + 1, 0 = none),
 *   scaled by the instance size so texels stay the same size in the world.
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
  Roof = 8,
  Siding = 9,
  Plaster = 10,
  Concrete = 11,
  Rock = 12,
  Bark = 13,
  Foliage = 14,
  Planks = 15,
  Bricks = 16,
  Paving = 17,
}
const TILE_COUNT = 18;
const N = 64;
/** World metres covered by one tile, per layer. */
const SCALE = [4, 4, 3, 3, 6, 2, 6, 3, 2.2, 2.4, 3, 3, 4, 1.6, 2.4, 2, 2.4, 3];

const tileTex = new THREE.DataArrayTexture(new Uint8Array(N * N * 4 * TILE_COUNT).fill(128), N, N, TILE_COUNT);
tileTex.format = THREE.RGBAFormat;
tileTex.type = THREE.UnsignedByteType;
tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
tileTex.magFilter = THREE.NearestFilter;
tileTex.minFilter = THREE.NearestMipmapLinearFilter;
tileTex.generateMipmaps = true;
tileTex.needsUpdate = true;

/** Loads the tile strip into the texture array (call once before the game starts). */
export async function loadTiles(): Promise<void> {
  const img = new Image();
  img.src = `${import.meta.env.BASE_URL}textures/tiles.png`;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = N;
  c.height = N * TILE_COUNT;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(img, 0, 0);
  const data = g.getImageData(0, 0, N, N * TILE_COUNT).data;
  tileTex.image.data = new Uint8Array(data.buffer.slice(0));
  tileTex.needsUpdate = true;
}

const shared = {
  tileTex: { value: tileTex },
  tileScale: { value: SCALE.map((s) => 1 / s) },
  time: { value: 0 },
};

/** Advances the water animation. */
export function setTextureTime(t: number): void {
  shared.time.value = t;
}

const SAMPLE = `
vec3 shadeTile(vec3 base, vec2 uv, int layer) {
  if (layer == ${Tile.Water}) uv += vec2(time * 0.05, time * 0.012);
  vec4 t = texture(tileTex, vec3(uv * tileScale[layer], float(layer)));
  return t.a > 0.75 ? base * t.rgb * 2.0 : t.rgb;
}`;

const FRAG_HEAD = `
uniform highp sampler2DArray tileTex;
uniform float tileScale[${TILE_COUNT}];
uniform float time;
varying vec3 vTexPos;
varying vec3 vTexNormal;
varying float vTile;
${SAMPLE}`;

function patch(mat: THREE.Material, mode: "ground" | "box", key: string): void {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    const scaleDecl =
      mode === "ground"
        ? "float texScale = 1.0;"
        : `
#ifdef USE_INSTANCING
        float texScale = length(instanceMatrix[0].xyz);
#else
        float texScale = length(modelMatrix[0].xyz);
#endif
`;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>\nattribute float tile;\nvarying vec3 vTexPos;\nvarying vec3 vTexNormal;\nvarying float vTile;\n${mode === "ground" ? "attribute float lat;\nvarying float vLat;" : ""}`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
${scaleDecl}
        vTexPos = position * texScale;
        vTexNormal = normal;
        vTile = tile;
        ${mode === "ground" ? "vLat = lat;" : ""}`,
      );
    const body =
      mode === "ground"
        ? `{
          int layer = int(vTile + 0.5);
          vec3 c = shadeTile(diffuseColor.rgb * vColor, vTexPos.xz, layer);
          if (layer == ${Tile.Asphalt}) {
            // darker wheel tracks and a faint oil line along every lane
            float lc = (floor((vLat + 7.2) / 3.6) + 0.5) * 3.6 - 7.2;
            float off = abs(vLat - lc);
            float track = 1.0 - 0.13 * (1.0 - smoothstep(0.18, 0.42, abs(off - 0.88)));
            float oil = 1.0 - 0.07 * (1.0 - smoothstep(0.1, 0.35, off));
            c *= track * oil;
          }
          diffuseColor.rgb = c;
        }`
        : `{
          int layer = int(vTile + 0.5) - 1;
          vec3 base = diffuseColor.rgb * vColor;
          if (layer >= 0) {
            vec3 n = abs(vTexNormal);
            vec2 uv = n.y > max(n.x, n.z) ? vTexPos.xz : (n.x > n.z ? vec2(vTexPos.z, vTexPos.y) : vTexPos.xy);
            base = shadeTile(base, uv, layer);
          }
          diffuseColor.rgb = base;
        }`;
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${FRAG_HEAD}${mode === "ground" ? "\nvarying float vLat;" : ""}`)
      .replace("#include <color_fragment>", body);
  };
  mat.customProgramCacheKey = () => key;
}

/** Terrain: vertex colours × tile projected from above (attribute `tile` = layer). */
export function terrainMaterial(): THREE.MeshLambertMaterial {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  patch(mat, "ground", "tiles-ground");
  return mat;
}

/** Props: vertex colours × box-projected tile (attribute `tile` = layer + 1, 0 = plain colour). */
export function texturedMaterial(params: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, ...params });
  patch(mat, "box", `tiles-box-${params.side ?? 0}-${params.alphaTest ?? 0}`);
  return mat;
}

/**
 * Small pixel texture painted with `draw` on a w×h grid and shown with hard
 * (nearest) pixels — used for cloud sprites, the sun and grass tufts.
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
