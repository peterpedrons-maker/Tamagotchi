import * as THREE from "three";
import { Tile, TILE_COUNT, TILE_MEAN, TILE_SCALE } from "./surfaces.gen";

export { Tile } from "./surfaces.gen";

/**
 * Photographic PBR surfaces. Every ground, wall and roof shares two texture
 * arrays (colour, and normal + roughness; built by tools/build_surfaces.py from
 * CC0 ambientCG scans). A layer is divided by its mean colour and multiplied by
 * the vertex colour, so one "plaster" serves cream and grey walls alike.
 *
 * - Props: box-projected in object space (attribute `tile` = layer + 1, 0 = plain
 *   colour), scaled by the instance size so the grain keeps its real size.
 * - Terrain: four blended layers in road space (`splat`), rock on steep slopes.
 * - Road: asphalt with worn wheel tracks and painted markings.
 */

const SRC = 512;

function arrayTexture(srgb: boolean): THREE.DataArrayTexture {
  const t = new THREE.DataArrayTexture(new Uint8Array(4 * TILE_COUNT).fill(128), 1, 1, TILE_COUNT);
  t.format = THREE.RGBAFormat;
  t.type = THREE.UnsignedByteType;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

const colTex = arrayTexture(true);
const nrmTex = arrayTexture(false);

async function fill(tex: THREE.DataArrayTexture, file: string, size: number): Promise<void> {
  const img = new Image();
  img.src = `${import.meta.env.BASE_URL}textures/${file}`;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  const out = new Uint8Array(size * size * 4 * TILE_COUNT);
  for (let i = 0; i < TILE_COUNT; i++) {
    g.drawImage(img, 0, i * SRC, SRC, SRC, 0, 0, size, size);
    const px = g.getImageData(0, 0, size, size).data;
    // rows bottom-up, so v grows towards the top of the picture
    for (let y = 0; y < size; y++) out.set(px.subarray(y * size * 4, (y + 1) * size * 4), (i * size + (size - 1 - y)) * size * 4);
  }
  tex.image = { data: out, width: size, height: size, depth: TILE_COUNT };
  tex.dispose();
  tex.needsUpdate = true;
}

/** Loads both atlases (call once before the game starts). */
export async function loadSurfaces(size = SRC): Promise<void> {
  await Promise.all([fill(colTex, "surf_c.jpg", size), fill(nrmTex, "surf_n.jpg", size)]);
}

const shared = {
  surfC: { value: colTex },
  surfN: { value: nrmTex },
  surfK: { value: TILE_MEAN.map((m, i) => new THREE.Vector4(1 / m[0], 1 / m[1], 1 / m[2], 1 / TILE_SCALE[i])) },
  surfTime: { value: 0 },
};

/** Advances the water. */
export function setTextureTime(t: number): void {
  shared.surfTime.value = t;
}

const HEAD = /* glsl */ `
uniform mediump sampler2DArray surfC;
uniform mediump sampler2DArray surfN;
uniform vec4 surfK[${TILE_COUNT}];
uniform float surfTime;
vec3 sNrm = vec3(0.0, 0.0, 1.0);
float sRough = -1.0;
vec2 sUv = vec2(0.0);
// tangent frame from screen derivatives (no tangents needed, works with instancing)
mat3 surfFrame(vec3 eye, vec3 n, vec2 uv) {
  vec3 q0 = dFdx(eye), q1 = dFdy(eye);
  vec2 st0 = dFdx(uv), st1 = dFdy(uv);
  vec3 q1p = cross(q1, n), q0p = cross(n, q0);
  vec3 T = q1p * st0.x + q0p * st1.x;
  vec3 B = q1p * st0.y + q0p * st1.y;
  float d = max(dot(T, T), dot(B, B));
  float s = d == 0.0 ? 0.0 : inversesqrt(d);
  return mat3(T * s, B * s, n);
}
vec3 unpackN(vec2 xy) {
  vec2 n = xy * 2.0 - 1.0;
  return vec3(n, sqrt(max(0.05, 1.0 - dot(n, n))));
}
`;

const NORMAL_END = /* glsl */ `
if (sRough >= 0.0) normal = normalize(surfFrame(-vViewPosition, normal, sUv) * sNrm);
`;

type Shader = THREE.WebGLProgramParametersWithUniforms;

function inject(shader: Shader, o: { vHead: string; vBody: string; fHead: string; body: string; matte?: boolean }): void {
  Object.assign(shader.uniforms, shared);
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", `#include <common>\n${o.vHead}`)
    .replace("#include <begin_vertex>", `#include <begin_vertex>\n${o.vBody}`);
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", `#include <common>\n${HEAD}${o.fHead}`)
    .replace("#include <color_fragment>", o.body)
    .replace("#include <roughnessmap_fragment>", "float roughnessFactor = sRough >= 0.0 ? sRough : roughness;")
    .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n${NORMAL_END}`);
  // leaves and soil scatter light instead of mirroring the sky at grazing angles
  if (o.matte) shader.fragmentShader = shader.fragmentShader.replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularColor *= 0.18;\nmaterial.specularF90 = 0.1;");
}

/**
 * Props: vertex colours × box-projected surface (attribute `tile` = layer + 1, 0 = plain).
 * With `roadUv` the texture follows the attribute `road` instead (streets, yards).
 */
export function texturedMaterial(params: THREE.MeshStandardMaterialParameters = {}, roadUv = false): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0, ...params });
  mat.onBeforeCompile = (shader) =>
    inject(shader, {
      vHead: `attribute float tile;\n${roadUv ? "attribute vec2 road;" : ""}\nvarying vec3 vTexPos;\nvarying vec3 vTexNormal;\nvarying float vTile;`,
      vBody: `
#ifdef USE_INSTANCING
        vec3 texScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
#else
        vec3 texScale = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
#endif
        vTexPos = ${roadUv ? "vec3(road.x, 0.0, -road.y)" : "position * texScale"};
        vTexNormal = ${roadUv ? "vec3(0.0, 1.0, 0.0)" : "normal"};
        vTile = tile;`,
      fHead: "varying vec3 vTexPos;\nvarying vec3 vTexNormal;\nvarying float vTile;",
      body: /* glsl */ `{
        diffuseColor.rgb *= vColor.rgb;
        int layer = int(vTile + 0.5) - 1;
        if (layer >= 0) {
          vec3 n = abs(vTexNormal);
          vec2 uv = n.y > max(n.x, n.z) * 0.9 ? vec2(vTexPos.x, -vTexPos.z * sign(vTexNormal.z + 1e-4)) : (n.x > n.z ? vTexPos.zy : vTexPos.xy);
          sUv = uv * surfK[layer].a;
          vec3 c = texture(surfC, vec3(sUv, float(layer))).rgb;
          vec3 nr = texture(surfN, vec3(sUv, float(layer))).rgb;
          // big soft stains so large walls are never one flat tone
          float macro = texture(surfC, vec3(uv * 0.043 + 0.37, ${Tile.Plaster}.0)).g * surfK[${Tile.Plaster}].g;
          diffuseColor.rgb *= min(c * surfK[layer].rgb, vec3(3.0)) * mix(1.0, macro, 0.35);
          sNrm = unpackN(nr.xy);
          sRough = nr.z;
        }
      }`,
    });
  mat.customProgramCacheKey = () => (roadUv ? "surf-flat" : "surf-box");
  return mat;
}

/**
 * Terrain: attributes `splat` (grass, forest floor, tilled soil, sand) and `road`
 * (lateral offset, distance), vertex colour = tint of the blended layers.
 */
export function terrainMaterial(): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
  mat.onBeforeCompile = (shader) =>
    inject(shader, {
      vHead: "attribute vec4 splat;\nattribute vec2 road;\nvarying vec4 vSplat;\nvarying vec2 vRoad;\nvarying vec3 vUpN;",
      vBody: "vSplat = splat; vRoad = road; vUpN = normal;",
      fHead: /* glsl */ `
varying vec4 vSplat;
varying vec2 vRoad;
varying vec3 vUpN;
void addLayer(int layer, float w, vec2 dx, vec2 dy, inout vec3 c, inout vec3 nr) {
  if (w < 0.01) return;
  float k = surfK[layer].a;
  vec3 uv = vec3(vRoad * k, float(layer));
  c += w * textureGrad(surfC, uv, dx * k, dy * k).rgb * surfK[layer].rgb;
  nr += w * textureGrad(surfN, uv, dx * k, dy * k).rgb;
}
`,
      body: /* glsl */ `{
        vec2 dx = dFdx(vRoad), dy = dFdy(vRoad);
        float n1 = texture(surfC, vec3(vRoad * 0.021, ${Tile.Flowers}.0)).g * surfK[${Tile.Flowers}].g;
        float n2 = texture(surfC, vec3(vRoad.yx * 0.0057 + 0.3, ${Tile.Flowers}.0)).g * surfK[${Tile.Flowers}].g;
        // sharpen the blends with noise so borders look grown, not airbrushed
        vec4 w = max(vSplat + (vec4(n1, 2.0 - n1, n2, 2.0 - n2) - 1.0) * 0.35 * step(0.02, vSplat), 0.0);
        w = w * w * w;
        float rock = smoothstep(0.86, 0.70, normalize(vUpN).y + (n1 - 1.0) * 0.06) * (1.0 - vSplat.w);
        w *= (1.0 - rock) / max(1e-4, w.x + w.y + w.z + w.w);
        float far = smoothstep(55.0, 100.0, abs(vRoad.x));
        vec3 c = vec3(0.0), nr = vec3(0.0);
        addLayer(${Tile.Grass}, w.x, dx, dy, c, nr);
        addLayer(${Tile.Litter}, w.y * (1.0 - far), dx, dy, c, nr);
        addLayer(${Tile.Canopy}, w.y * far, dx, dy, c, nr);
        addLayer(${Tile.Rows}, w.z, dx, dy, c, nr);
        addLayer(${Tile.Sand}, w.w, dx, dy, c, nr);
        addLayer(${Tile.Rock}, rock, dx, dy, c, nr);
        vec3 tint = mix(vColor.rgb, vec3(0.19, 0.18, 0.14), rock);
        diffuseColor.rgb = tint * min(c, vec3(3.0)) * mix(1.0, n1 * n2, 0.55);
        sNrm = unpackN(nr.xy);
        sRough = max(0.9, nr.z);
        sUv = vRoad;
      }`,
      matte: true,
    });
  mat.customProgramCacheKey = () => "surf-terrain";
  return mat;
}

/** Expressway surface with its markings; attribute `road` = (lateral offset, distance). */
export function roadMaterial(): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.85 });
  mat.onBeforeCompile = (shader) =>
    inject(shader, {
      vHead: "attribute vec2 road;\nvarying vec2 vRoad;",
      vBody: "vRoad = road;",
      fHead: /* glsl */ `
varying vec2 vRoad;
float band(float x, float c, float w, float aa) { return 1.0 - smoothstep(w - aa, w + aa, abs(x - c)); }
`,
      body: /* glsl */ `{
        const int A = ${Tile.Asphalt};
        sUv = vRoad * surfK[A].a;
        vec3 g = texture(surfC, vec3(sUv, float(A))).rgb * surfK[A].rgb;
        vec3 nr = texture(surfN, vec3(sUv, float(A))).rgb;
        float m1 = texture(surfC, vec3(vRoad * vec2(0.05, 0.012), ${Tile.Plaster}.0)).g * surfK[${Tile.Plaster}].g;
        float m2 = texture(surfC, vec3(vRoad * vec2(0.11, 0.004) + 0.4, ${Tile.Flowers}.0)).g * surfK[${Tile.Flowers}].g;
        float ax = abs(vRoad.x);
        float lc = (floor(clamp(vRoad.x, -7.19, 7.19) / 3.6) + 0.5) * 3.6;
        float off = abs(vRoad.x - lc);
        float inLane = step(ax, 7.2);
        float track = (1.0 - smoothstep(0.16, 0.62, abs(off - 0.9))) * inLane;
        float oil = (1.0 - smoothstep(0.05, 0.5, off)) * inLane;
        // resurfaced stretches change tone every so often
        float patchId = floor(vRoad.y / 145.0);
        float tone = 0.92 + 0.16 * fract(sin(patchId * 91.7) * 43758.5);
        vec3 c = vec3(0.088, 0.088, 0.092) * tone * g * mix(1.0, m1, 0.5) * mix(1.0, m2, 0.12);
        c *= 1.0 - 0.2 * track - 0.12 * oil;
        // construction joints between lanes, and dust gathering at the kerbs
        float ja = fwidth(vRoad.x) + 0.004;
        c *= 1.0 - 0.45 * band(mod(vRoad.x + 1.8, 3.6), 1.72, 0.018, ja) * inLane;
        c = mix(c, vec3(0.16, 0.145, 0.12) * g, smoothstep(6.9, 8.6, ax) * 0.55);
        float rough = nr.z - 0.17 * track - 0.06 * oil;
        // thermoplastic markings, scuffed by the tyres
        float aa = max(fwidth(vRoad.x), 0.003) * 0.75;
        float ay = max(fwidth(vRoad.y), 0.01) * 0.75;
        float solid = band(ax, 6.95, 0.1, aa);
        float d = mod(vRoad.y, 20.0);
        float dash = smoothstep(0.0, ay, d) * (1.0 - smoothstep(8.0 - ay, 8.0, d));
        float lanes = (band(vRoad.x, 0.0, 0.08, aa) + band(ax, 3.6, 0.08, aa)) * dash;
        float paint = clamp(solid + lanes, 0.0, 1.0);
        float wear = smoothstep(0.35, 0.85, g.r * mix(1.0, m2, 0.35) + 0.12);
        paint *= mix(0.55, 1.0, wear);
        c = mix(c, vec3(0.62, 0.62, 0.59) * mix(0.8, 1.0, m1), paint);
        diffuseColor.rgb = c;
        sNrm = unpackN(mix(nr.xy, vec2(0.5), paint * 0.6));
        sRough = clamp(mix(rough, 0.55, paint), 0.3, 1.0);
      }`,
    });
  mat.customProgramCacheKey = () => "surf-road";
  return mat;
}

/** Sea and ponds: two scrolling wave layers over a dark, mirror-like body of water. */
export function waterMaterial(color = 0x0b2a33): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.09, metalness: 0, envMapIntensity: 1.1 });
  mat.onBeforeCompile = (shader) =>
    inject(shader, {
      vHead: "varying vec2 vW;",
      vBody: `
#ifdef USE_INSTANCING
        vW = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xz;
#else
        vW = (modelMatrix * vec4(position, 1.0)).xz;
#endif`,
      fHead: "varying vec2 vW;",
      body: /* glsl */ `{
        float t = surfTime;
        vec2 a = texture(surfN, vec3(vW * 0.043 + vec2(t * 0.017, t * 0.011), ${Tile.Water}.0)).xy;
        vec2 b = texture(surfN, vec3(vW.yx * 0.0193 + vec2(-t * 0.009, t * 0.011), ${Tile.Water}.0)).xy;
        vec2 n = (a + b - 1.0) * 2.0;
        float d = length(vViewPosition);
        n *= 0.2 / (1.0 + d * 0.006);
        sNrm = normalize(vec3(n, 1.0));
        sRough = 0.06 + min(0.3, d * 0.0006);
        sUv = vW;
      }`,
    });
  mat.customProgramCacheKey = () => "surf-water";
  return mat;
}

// ---------------------------------------------------------------------------
// Atmosphere: exponential haze that glows towards the sun. scene.fog.near = where
// it starts, scene.fog.far = distance over which it thickens (1/e). A material may
// define FOG_K to be more or less affected.
// ---------------------------------------------------------------------------

THREE.ShaderChunk.fog_fragment = /* glsl */ `
#ifdef USE_FOG
  float fogD = max(0.0, vFogDepth - fogNear) / fogFar;
  #ifdef FOG_K
    fogD *= float(FOG_K);
  #endif
  float fogFactor = 1.0 - exp(-fogD);
  vec3 fogC = fogColor;
  #if defined(STANDARD) && NUM_DIR_LIGHTS > 0
    float fogS = max(0.0, dot(normalize(-vViewPosition), directionalLights[0].direction));
    fogC += directionalLights[0].color * (0.035 * pow(fogS, 5.0) + 0.05 * pow(fogS, 40.0));
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogC, fogFactor);
#endif
`;
