"""
Builds public/textures/tiles.png: a vertical strip of 64x64 pixel-art tiles
used by the game's texture array (see src/game/pixel.ts for the layer order).

Most tiles come from CC0 photo textures by ambientCG (https://ambientcg.com),
downscaled, contrast-boosted and reduced to a small palette so they read as
pixel art. A few are drawn here procedurally.

Usage:  python3 tools/build_textures.py <dir with ambientCG *_Color.jpg files>
(download e.g. https://ambientcg.com/get?file=Grass004_1K-JPG.zip and extract
<Id>_1K-JPG_Color.jpg as <Id>.jpg into that directory)

Encoding: RGB = per-channel brightness multiplier for the vertex colour
(128 = unchanged, 255 ≈ 2x) when alpha is 255; alpha 128 marks "absolute"
pixels (flowers, foam) whose RGB is the final colour.
"""
import math
import random
import sys

from PIL import Image, ImageEnhance, ImageFilter

N = 64
SRC = sys.argv[1] if len(sys.argv) > 1 else "."

# (name, ambientCG id or None, contrast, colours)
LAYERS = [
    ("flowers", "Grass004", 1.5, 24),
    ("grass", "Grass004", 1.5, 24),
    ("asphalt", "Asphalt031", 2.4, 16),
    ("sand", "Ground080", 1.8, 16),
    ("water", None, 0, 0),
    ("gravel", "Gravel041", 1.2, 20),
    ("rows", None, 0, 0),
    ("dirt", "Ground054", 1.8, 16),
    ("roof", None, 0, 0),
    ("siding", "WoodSiding008", 1.9, 14),
    ("plaster", "Plaster007", 1.4, 16),
    ("concrete", "Concrete048", 1.7, 16),
    ("rock", "Rock051", 1.3, 20),
    ("bark", "Bark001", 1.4, 14),
    ("foliage", None, 0, 0),
    ("planks", "Planks037A", 1.5, 14),
    ("bricks", "Bricks105", 1.3, 16),
    ("paving", "PavingStones138", 1.3, 16),
]


def multiplier_tile(img: Image.Image) -> list:
    """RGB image → list of (r,g,b,a) multipliers normalised to the mean colour."""
    px = [img.getpixel((x, y)) for y in range(N) for x in range(N)]
    mean = [sum(p[c] for p in px) / len(px) for c in range(3)]
    out = []
    for p in px:
        m = [min(2.0, p[c] / max(1.0, mean[c])) for c in range(3)]
        out.append(tuple(int(round(v * 127.5)) for v in m) + (255,))
    return out


def from_photo(ident: str, contrast: float, colours: int) -> list:
    img = Image.open(f"{SRC}/{ident}.jpg").convert("RGB")
    img = img.resize((N, N), Image.BOX)
    img = ImageEnhance.Contrast(img).enhance(contrast)
    img = img.filter(ImageFilter.UnsharpMask(radius=1, percent=60, threshold=1))
    img = img.quantize(colors=colours, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    return multiplier_tile(img)


def value_noise(cells: int, seed: int):
    r = random.Random(seed)
    g = [r.random() for _ in range(cells * cells)]

    def at(x, y):
        return g[(y % cells) * cells + (x % cells)]

    def f(x, y):
        fx, fy = x / N * cells, y / N * cells
        x0, y0 = int(fx), int(fy)
        tx, ty = fx - x0, fy - y0
        top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx
        bot = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx
        return top + (bot - top) * ty

    return f


def gray(k: float) -> tuple:
    v = max(0, min(255, int(round(k * 127.5))))
    return (v, v, v, 255)


def water() -> list:
    rnd = random.Random(4)
    clumps = value_noise(4, 5)
    out = [gray(0.9 + clumps(x, y) * 0.16) for y in range(N) for x in range(N)]
    # short horizontal glints, a few with white foam
    for _ in range(46):
        x, y, ln = rnd.randrange(N), rnd.randrange(N), rnd.randrange(2, 7)
        for k in range(ln):
            out[y * N + (x + k) % N] = gray(1.25)
        if rnd.random() < 0.25:
            out[y * N + x] = (236, 246, 252, 128)
    return out


def kawara() -> list:
    """Japanese pan-and-roll roof tiles: vertical rolls, horizontal courses."""
    rnd = random.Random(3)
    out = []
    W, H = 8, 16  # roll width, course height (px)
    for y in range(N):
        for x in range(N):
            u = (x % W) / W
            v = (y % H) / H
            roll = math.sin(u * math.pi)  # rounded roll profile
            k = 0.7 + roll * 0.45
            if u < 0.12:
                k = 0.55  # gap between rolls
            if v > 0.86:
                k *= 0.62  # shadow under the next course
            elif v < 0.12:
                k *= 1.12  # lit tile lip
            k *= 0.96 + rnd.random() * 0.08
            out.append(gray(k))
    return out


def rows(grass: list) -> list:
    out = []
    for y in range(N):
        furrow = (y // 4) % 2 == 0
        for x in range(N):
            r, g, b, a = grass[y * N + x]
            k = 1.14 if furrow else 0.8
            out.append((min(255, int(r * k)), min(255, int(g * k)), min(255, int(b * k)), 255))
    return out


def foliage() -> list:
    """Clumps of leaves: light tops, dark gaps."""
    rnd = random.Random(11)
    big = value_noise(8, 21)
    small = value_noise(16, 22)
    out = []
    for y in range(N):
        for x in range(N):
            v = big(x, y) * 0.6 + small(x, y) * 0.4
            k = 0.7 if v < 0.38 else 0.9 if v < 0.55 else 1.1 if v < 0.7 else 1.3
            if rnd.random() < 0.05:
                k += 0.18
            out.append(gray(k))
    return out


def add_flowers(tile: list) -> list:
    rnd = random.Random(7)
    out = list(tile)
    colours = [(250, 250, 244), (255, 214, 72), (245, 150, 190), (190, 150, 235), (255, 120, 90)]
    for _ in range(34):
        x, y = rnd.randrange(N), rnd.randrange(N)
        c = rnd.choice(colours)
        out[y * N + x] = c + (128,)
        if rnd.random() < 0.7:
            out[y * N + (x + 1) % N] = c + (128,)
        if rnd.random() < 0.5:
            dark = tuple(int(v * 0.8) for v in c)
            out[((y + 1) % N) * N + x] = dark + (128,)
    return out


def main() -> None:
    tiles = {}
    for name, ident, contrast, colours in LAYERS:
        if ident:
            tiles[name] = from_photo(ident, contrast, colours)
    tiles["water"] = water()
    tiles["roof"] = kawara()
    tiles["rows"] = rows(tiles["grass"])
    tiles["foliage"] = foliage()
    tiles["flowers"] = add_flowers(tiles["flowers"])
    strip = Image.new("RGBA", (N, N * len(LAYERS)))
    for i, (name, *_rest) in enumerate(LAYERS):
        tile = Image.new("RGBA", (N, N))
        tile.putdata(tiles[name])
        strip.paste(tile, (0, i * N))
    out = "public/textures/tiles.png"
    strip.save(out, optimize=True)
    print("wrote", out, [n for n, *_ in LAYERS])


if __name__ == "__main__":
    main()
