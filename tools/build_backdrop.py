# Turns a Poly Haven equirectangular panorama (tonemapped JPG) into a 360° horizon strip
# with the sky cut out. Usage:
#   python3 tools/build_backdrop.py autumn_hill_view.jpg public/textures/hills.png 1700 2140 2048 0.12 e0ffd0
#   python3 tools/build_backdrop.py alps_field.jpg public/textures/mountains.png 1380 1900 2048 0.5 c8dcff
# args: source, output, first row, last row (of the 8192x4096 image), output width, base haze, tint (hex)
import sys
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
src, out, y0, y1, W, haze_amt, tint = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), float(sys.argv[6]), sys.argv[7]
im = Image.open(src).convert("RGB").crop((0, y0, 8192, y1))
H = round((y1 - y0) * W / 8192)
a = np.asarray(im.resize((W, H), Image.LANCZOS)).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lum = 0.3 * r + 0.59 * g + 0.11 * b
mx, mn = a.max(-1), a.min(-1)
sat = (mx - mn) / (mx + 1)
sky = ((b > r + 8) & (lum > 110)) | ((lum > 175) & (sat < 0.22))
# per column: first row (from top) where the next 3 rows are all land
top = np.zeros(W, int)
for x in range(W):
    col = ~sky[:, x]
    for y in range(H - 3):
        if col[y] and col[y + 1] and col[y + 2]:
            top[x] = y
            break
    else:
        top[x] = H
# smooth the skyline a little (median 5, wrapping)
pad = np.concatenate([top[-2:], top, top[:2]])
top = np.array([int(np.median(pad[i:i + 5])) for i in range(W)])
alpha = np.zeros((H, W), np.float32)
for x in range(W):
    alpha[min(top[x], int(H * 0.72)):, x] = 1
    if top[x] > 0:
        alpha[top[x] - 1, x] = 0.5
haze = np.array([0xcf, 0xe0, 0xea], np.float32)
tintc = np.array([int(tint[i:i + 2], 16) for i in (0, 2, 4)], np.float32)
# grade: slight green push towards the game palette, then aerial haze that thickens downwards
a = a * (tintc / 255.0) * 1.15
yy = np.linspace(0, 1, H)[:, None, None]
h = np.clip(haze_amt + (1 - haze_amt) * np.clip((yy - 0.55) / 0.45, 0, 1) ** 1.5, 0, 1)
a = a * (1 - h) + haze * h
a = np.clip(a, 0, 255)
rgb = Image.fromarray(a.astype(np.uint8)).quantize(48, method=Image.MEDIANCUT, dither=Image.NONE).convert("RGB")
o = np.dstack([np.asarray(rgb), (alpha * 255).astype(np.uint8)])
Image.fromarray(o, "RGBA").save(out, optimize=True)
print(out, W, H)
