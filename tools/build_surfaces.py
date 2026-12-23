"""
Builds the PBR surface atlases of the game from CC0 ambientCG photo sets
(https://ambientcg.com) plus a few procedural height fields (roof tiles, block
wall, ceramic tile, corrugated steel, water, forest canopy).

  python tools/build_surfaces.py <folder with extracted ambientCG 1K-JPG sets>

Output: public/textures/surf_c.jpg (sRGB colour × soft AO), surf_n.jpg
(normal x, normal y, roughness), one 512 px tile per layer, stacked vertically,
and src/game/surfaces.gen.ts (mean linear colour per layer).
"""
import glob, os, sys
import numpy as np
from PIL import Image

SRC = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = 512
rng = np.random.default_rng(7)


def load(name, kind, mode="RGB"):
    f = glob.glob(f"{SRC}/{name}/*_{kind}.jpg")
    if not f:
        return None
    im = Image.open(f[0]).convert(mode)
    w, h = im.size
    if w == 2 * h:  # repeat to a square
        s = Image.new(mode, (w, w)); s.paste(im, (0, 0)); s.paste(im, (0, h)); im = s
    if h == 2 * w:
        s = Image.new(mode, (h, h)); s.paste(im, (0, 0)); s.paste(im, (w, 0)); im = s
    return np.asarray(im.resize((N, N), Image.LANCZOS)).astype(np.float32) / 255


def photo(name, rough=None, ao=0.6, sat=1.0, gain=1.0, nk=1.0, flat=0.0, rot=False):
    c = load(name, "Color")
    n = load(name, "NormalGL")
    r = load(name, "Roughness", "L")
    a = load(name, "AmbientOcclusion", "L")
    if flat:  # remove big low-frequency stains that would tile visibly
        lo = blur(c, 64)
        c = c - (lo - lo.mean((0, 1))) * flat
    g = c.mean(2, keepdims=True)
    c = np.clip((g + (c - g) * sat) * gain, 0, 1)
    if a is not None:
        c = c * (1 - ao + ao * a[..., None])
    n[..., :2] = (n[..., :2] - 0.5) * nk + 0.5
    if rough is not None:
        r = np.clip(r - r.mean() + rough, 0.04, 1)
    if rot:
        c = np.rot90(c); r = np.rot90(r); n = np.rot90(n).copy()
        nx, ny = n[..., 0].copy(), n[..., 1].copy()
        n[..., 0], n[..., 1] = 1 - ny, nx
    return c, n[..., :2], r


def blur(x, s):
    f = np.fft.fftfreq(N)
    k = np.exp(-2 * (np.pi * s / 2) ** 2 * (f[:, None] ** 2 + f[None] ** 2))
    if x.ndim == 2:
        return np.fft.ifft2(np.fft.fft2(x) * k).real.astype(np.float32)
    return np.stack([blur(x[..., i], s) for i in range(x.shape[2])], 2)


def noise(s, seed=0):
    r = np.random.default_rng(seed).standard_normal((N, N)).astype(np.float32)
    b = blur(r, s)
    return (b - b.mean()) / b.std()


def fbm(s, o=4, seed=0):
    return sum(noise(s / 2 ** i, seed + i) / 1.8 ** i for i in range(o))


def normal(h, k):
    """height (in pixels of depth) → normal xy, v axis pointing up the image"""
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5 * k
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5 * k
    l = np.sqrt(dx * dx + dy * dy + 1)
    return np.stack([-dx / l, dy / l], 2) * 0.5 + 0.5


Y, X = np.mgrid[0:N, 0:N].astype(np.float32) / N


def grey(v, tint=(1, 1, 1)):
    return np.clip(v[..., None] * np.array(tint, np.float32), 0, 1)


def kawara():
    """Glazed Japanese S-tiles: 8 columns, 8 courses, each tile overlapping the next"""
    cols, rows = 8, 8
    u = X * cols
    v = Y * rows
    fu, fv = u % 1, v % 1
    # S profile: wide shallow trough + narrow round roll
    roll = np.clip(1 - ((fu - 0.17) / 0.17) ** 2, 0, 1) ** 0.5
    trough = -0.35 * np.sin(np.clip((fu - 0.34) / 0.66, 0, 1) * np.pi)
    h = roll * 0.9 + trough
    h = h * 14 + fv * 9  # each course rises towards its lower edge
    ids = (np.floor(u) * 7 + np.floor(v) * 13).astype(int) % 64
    var = np.random.default_rng(3).normal(0, 1, 64)[ids]
    edge = np.clip(1 - np.abs(fv - 0.985) / 0.03, 0, 1)
    ao = 1 - 0.65 * np.clip(1 - fv / 0.14, 0, 1) - 0.35 * edge
    ao *= 0.75 + 0.25 * np.clip((h - h.min()) / 12, 0, 1)
    c = (0.55 + 0.05 * var + 0.03 * fbm(20, 4, 5)) * np.clip(ao, 0.15, 1)
    r = 0.42 + 0.04 * var + 0.05 * noise(6, 9)
    return grey(c), normal(h, 1.0), r


def grid(w, hgt, gap, off, depth=5, base=0.62, var=0.05, joint=0.5, seed=4, rough=0.7):
    v = Y * hgt
    u = X * w + (np.floor(v) % 2) * off
    fu, fv = u % 1, v % 1
    gx, gy = gap * w, gap * hgt
    e = np.minimum(np.minimum(fu, 1 - fu) / gx, np.minimum(fv, 1 - fv) / gy)
    m = np.clip(e, 0, 1)
    ids = ((np.floor(u) % w) * 31 + np.floor(v) * 17).astype(int) % 256
    vv = np.random.default_rng(seed).normal(0, 1, 256)[ids]
    c = (base + var * vv + 0.02 * fbm(10, 4, seed)) * (joint + (1 - joint) * m)
    h = m * depth + 0.3 * noise(2, seed)
    return grey(c), normal(h, 0.6), rough + 0.1 * (1 - m) + 0.03 * vv


def corrugated():
    n = 12
    p = (X * n) % 1
    prof = np.clip((np.abs(p - 0.5) - 0.17) / 0.12, 0, 1)
    prof = prof * prof * (3 - 2 * prof)
    h = prof * 13
    base, _, _ = photo("CorrugatedSteel007A", ao=0)
    lum = base.mean(2); lum = lum / lum.mean()
    streak = blur(np.random.default_rng(2).standard_normal((N, N)).astype(np.float32), 1)
    streak = np.fft.ifft2(np.fft.fft2(streak) * np.exp(-((np.fft.fftfreq(N)[:, None] * 260) ** 2))).real
    streak /= streak.std()
    c = 0.62 * lum * (0.86 + 0.14 * prof) + 0.018 * streak
    return grey(c), normal(h, 0.9), 0.45 + 0.04 * noise(8, 3)


def water():
    h = np.zeros((N, N), np.float32)
    r = np.random.default_rng(12)
    for _ in range(90):
        k = r.integers(1, 26)
        a = r.normal(0.2, 0.9)
        kx, ky = int(round(k * np.cos(a))), int(round(k * np.sin(a)))
        if not kx and not ky:
            continue
        ph = 2 * np.pi * (kx * X + ky * Y) + r.uniform(0, 6.28)
        h += (1 - np.abs(np.sin(ph / 2))) ** 1.6 / (kx * kx + ky * ky) ** 0.5
    return grey(np.full((N, N), 0.5) + 0.02 * noise(20, 1)), normal(h * 9, 1.0), np.full((N, N), 0.08)


def canopy():
    """Forest seen from afar: packed round crowns"""
    r = np.random.default_rng(5)
    pts = r.uniform(0, 1, (420, 2)); rad = r.uniform(0.028, 0.055, 420); tone = r.normal(0, 1, 420)
    h = np.zeros((N, N), np.float32); t = np.zeros((N, N), np.float32)
    for (px, py), R, tn in zip(pts, rad, tone):
        dx = np.abs(X - px); dx = np.minimum(dx, 1 - dx)
        dy = np.abs(Y - py); dy = np.minimum(dy, 1 - dy)
        q = np.clip(1 - (dx * dx + dy * dy) / (R * R), 0, 1) ** 0.5 * R * 14
        m = q > h; h = np.where(m, q, h); t = np.where(m, tn, t)
    d = fbm(6, 4, 8)
    h2 = h * 38 + d * 2.2
    s = np.clip(h / h.max(), 0, 1)
    c = (0.30 + 0.30 * s ** 1.3 + 0.045 * t * (s > 0.1) + 0.05 * d)
    col = np.clip(c[..., None] * np.array([0.93, 1.05, 0.72]), 0, 1)
    return col, normal(h2, 0.9), np.full((N, N), 0.92)


def furrows():
    c, n, r = photo("Ground103", sat=0.9)
    p = (X * 8) % 1
    h = 0.5 - 0.5 * np.cos(p * 2 * np.pi)
    c = c * (0.55 + 0.6 * h[..., None])
    nn = normal(h * 16, 0.9)
    return np.clip(c, 0, 1), np.clip(n + nn - 0.5, 0, 1), r


def meadow():
    a, na, ra = photo("Grass004", sat=0.95)
    b, nb, rb = photo("Ground037", sat=0.85)
    m = np.clip(fbm(60, 4, 21) * 0.5 + 0.25, 0, 1)[..., None]
    c = a * (1 - m) + b * m
    return c, na * (1 - m) + nb * m, ra * (1 - m[..., 0]) + rb * m[..., 0]


def siding():
    """Printed exterior panels: long horizontal boards with fine stone grain"""
    c, n, r = grid(2, 10, 0.004, 0.5, depth=6, base=0.7, var=0.012, joint=0.55, seed=11, rough=0.72)
    g = fbm(3, 3, 14)
    return np.clip(c + 0.022 * g[..., None], 0, 1), np.clip(n + (normal(g * 1.6, 0.6) - 0.5), 0, 1), r


LAYERS = [
    ("Flowers", 5, meadow),
    ("Grass", 4, lambda: photo("Grass004", sat=0.92, flat=0.7)),
    ("Asphalt", 3.2, lambda: photo("Asphalt031", rough=0.86, nk=0.8, flat=1.0)),
    ("Sand", 4, lambda: photo("Ground054", flat=0.8)),
    ("Water", 14, water),
    ("Gravel", 2.2, lambda: photo("Gravel041", sat=0.7)),
    ("Rows", 5.6, furrows),
    ("Dirt", 3.5, lambda: photo("Ground103")),
    ("Roof", 2.3, kawara),
    ("Siding", 2.4, corrugated),
    ("Plaster", 3.4, lambda: photo("Plaster001", rough=0.9, nk=1.2, flat=0.5)),
    ("Concrete", 4, lambda: photo("Concrete034", rough=0.88, nk=1.1, flat=0.4)),
    ("Rock", 5, lambda: photo("Rock063", sat=0.7)),
    ("Bark", 1.6, lambda: photo("Bark014")),
    ("Litter", 3.4, lambda: photo("ScatteredLeaves009", sat=0.8, gain=0.75, flat=0.6)),
    ("Planks", 1.9, lambda: photo("Planks037A", gain=1.3)),
    ("Tiles", 1.6, lambda: grid(8, 20, 0.004, 0.5, depth=4, base=0.66, var=0.035, joint=0.62, rough=0.34)),
    ("Paving", 2.4, lambda: grid(8, 8, 0.006, 0.5, depth=4, base=0.6, var=0.05, joint=0.55, seed=9, rough=0.85)),
    ("Block", 1.95, lambda: grid(5, 10, 0.006, 0.5, depth=5, base=0.62, var=0.03, joint=0.6, seed=6, rough=0.93)),
    ("Canopy", 46, canopy),
    ("Panel", 4.4, siding),
    ("Diamond", 1.2, lambda: photo("DiamondPlate008C", rough=0.42, ao=0.5)),
    ("Brushed", 1.6, lambda: photo("Metal009", rough=0.34)),
]

cols, nrs, means = [], [], []
for name, scale, fn in LAYERS:
    c, n, r = fn()
    c = np.clip(np.broadcast_to(c, (N, N, 3)), 0, 1)
    lin = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    means.append(lin.mean((0, 1)))
    cols.append(c)
    nrs.append(np.dstack([n, np.clip(r, 0.04, 1)]))
    print(name, scale, np.round(means[-1], 3))
out = f"{ROOT}/public/textures"
Image.fromarray((np.concatenate(cols) * 255 + 0.5).astype(np.uint8)).save(f"{out}/surf_c.jpg", quality=86, subsampling=0)
Image.fromarray((np.concatenate(nrs) * 255 + 0.5).astype(np.uint8)).save(f"{out}/surf_n.jpg", quality=88, subsampling=0)
with open(f"{ROOT}/src/game/surfaces.gen.ts", "w") as f:
    f.write("// Generated by tools/build_surfaces.py\n")
    f.write("export const enum Tile {\n" + "".join(f"  {n} = {i},\n" for i, (n, _, _) in enumerate(LAYERS)) + "}\n\n")
    f.write(f"export const TILE_COUNT = {len(LAYERS)};\n/** World metres covered by one tile, per layer. */\n")
    f.write("export const TILE_SCALE = [" + ", ".join(str(s) for _, s, _ in LAYERS) + "];\n")
    f.write("/** Mean linear colour per layer (the texture is divided by it, then tinted). */\nexport const TILE_MEAN: [number, number, number][] = [\n")
    f.write("".join(f"  [{m[0]:.4f}, {m[1]:.4f}, {m[2]:.4f}],\n" for m in means) + "];\n")
