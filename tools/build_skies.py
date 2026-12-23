"""
Packs Poly Haven CC0 pure-sky HDRIs into light JPEG domes.

  python tools/build_skies.py <folder with *.hdr (4k)>

Only the part above -6° is kept. Colour is stored as (x / (1 + x)) ^ (1 / 2.2)
so highlights up to ~50x white survive in 8 bits; the shader inverts it. The
image is rolled so the sun sits in the middle column.
"""
import os, sys
import numpy as np
from PIL import Image

SRC, ROOT = sys.argv[1], os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIES = {  # file, target median of the sky, width
    "morning": ("evening_road_01_puresky", 0.62, 3072),
    "day": ("kloofendal_48d_partly_cloudy_puresky", 0.5, 3072),
    "golden": ("drackenstein_quarry_puresky", 0.55, 3072),
    "sunset": ("belfast_sunset_puresky", 0.4, 3072),
    "night": ("kloppenheim_02_puresky", 0.05, 3072),
}


def rgbe(p):
    f = open(p, "rb")
    while f.readline().strip():
        pass
    r = f.readline().split()
    H, W = int(r[1]), int(r[3])
    b = np.frombuffer(f.read(), np.uint8)
    out = np.zeros((H, W, 4), np.uint8)
    i = 0
    for y in range(int(H * 0.54)):
        i += 4
        for c in range(4):
            x = 0
            while x < W:
                n = int(b[i])
                if n > 128:
                    n -= 128; out[y, x:x + n, c] = b[i + 1]; i += 2
                else:
                    out[y, x:x + n, c] = b[i + 1:i + 1 + n]; i += 1 + n
                x += n
    return out[..., :3].astype(np.float32) * np.exp2(out[..., 3].astype(np.float32) - 136)[..., None]


only = sys.argv[2:]
for key, (name, med, w) in SKIES.items():
    if only and key not in only:
        continue
    h = rgbe(f"{SRC}/{name}_4k.hdr")
    H, W, _ = h.shape
    keep = int(round(H * 96 / 180))
    h = h[:keep]
    lum = h.mean(2)
    k = W // w
    small = h[: keep // k * k].reshape(keep // k, k, w, k, 3).mean((1, 3)) if W % w == 0 else np.stack(
        [np.asarray(Image.fromarray(h[..., c]).resize((w, round(keep * w / W)), Image.BOX)) for c in range(3)], 2)
    sl = small.mean(2)
    hor = int(sl.shape[0] * 90 / 96)
    box = sl[:hor].reshape(-1)
    # sun: brightest 1.5° patch
    s8 = np.asarray(Image.fromarray(np.minimum(sl[:hor], 500)).resize((w // 12, hor // 12), Image.BOX))
    sy, sx = np.unravel_index(s8.argmax(), s8.shape)
    az, el = (sx + 0.5) / s8.shape[1], 90 * (1 - (sy + 0.5) / s8.shape[0])
    small = np.roll(small, w // 2 - int(az * w), 1)
    x = small * (med / np.median(box))
    avg = x[:hor].reshape(-1, 3).mean(0)
    hz = x[int(hor * 0.94):hor].reshape(-1, 3); hz = np.minimum(hz, 4)
    enc = (x / (1 + x)) ** (1 / 2.2)
    im = Image.fromarray((np.clip(enc, 0, 1) * 255 + 0.5).astype(np.uint8))
    p = f"{ROOT}/public/sky/{key}.jpg"
    os.makedirs(os.path.dirname(p), exist_ok=True)
    im.save(p, quality=88 if key != "night" else 90, subsampling=0)
    print(key, im.size, os.path.getsize(p) // 1024, "KB sun elevation %.1f" % el, "avg", np.round(avg, 2), "horizon median", np.round(np.median(hz, 0), 3))
