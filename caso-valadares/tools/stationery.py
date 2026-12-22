"""Prints the CSS variables of the interface's paper goods: hand-inked frames (for border-image) and the paper grain.
python3 tools/stationery.py > /tmp/vars.css, then paste over the block marked `stationery` in index.html."""
import base64, io, sys, urllib.parse
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
N = 96
def ring(rng, inset, amp, open_bottom=False):
    """a square drawn by hand: points along each side, a little off, joined by curves"""
    a, b = inset, N - inset; k = 7; t = np.linspace(a, b, k); P = [(x, a) for x in t[:-1]] + [(b, y) for y in t[:-1]] + [(x, b) for x in t[::-1][:-1]] + [(a, y) for y in t[::-1][:-1]]
    P = np.array(P) + rng.normal(0, amp, (len(P), 2)); M = (P + np.roll(P, -1, 0)) / 2; d = f'M{M[-1][0]:.1f} {M[-1][1]:.1f}'
    for p, m in zip(P, M): d += f'Q{p[0]:.1f} {p[1]:.1f} {m[0]:.1f} {m[1]:.1f}'
    return d + 'z'
def frame(seed, fill, ink, w=5., amp=.75, inset=2.5):
    r = np.random.default_rng(seed); out, inn = ring(r, inset, amp), ring(r, inset + w, amp * .9)
    s = f"<svg xmlns='http://www.w3.org/2000/svg' width='{N}' height='{N}' viewBox='0 0 {N} {N}'><path fill='{fill}' d='{out}'/><path fill='{ink}' fill-rule='evenodd' d='{out}{inn}'/></svg>"; return 'url("data:image/svg+xml,' + urllib.parse.quote(s, safe=" ='/:,.-()") + '")'
def disc(seed, fill, ink, w=6.):
    r = np.random.default_rng(seed); q = np.linspace(0, 2 * np.pi, 13)[:-1]
    def c(R): P = np.c_[48 + np.cos(q) * R, 48 + np.sin(q) * R] + r.normal(0, .8, (12, 2)); M = (P + np.roll(P, -1, 0)) / 2; return f'M{M[-1][0]:.1f} {M[-1][1]:.1f}' + ''.join(f'Q{p[0]:.1f} {p[1]:.1f} {m[0]:.1f} {m[1]:.1f}' for p, m in zip(P, M)) + 'z'
    o = c(47); s = f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {N} {N}'><path fill='{fill}' d='{o}'/><path fill='{ink}' fill-rule='evenodd' d='{o}{c(47 - w)}'/></svg>"; return 'url("data:image/svg+xml,' + urllib.parse.quote(s, safe=" ='/:,.-()") + '")'
def grain(n=180):
    r = np.random.default_rng(3); im = Image.new('L', (n * 3, n * 3), 0); d = ImageDraw.Draw(im)
    for _ in range(240):  # fibres, tiled
        x, y = r.uniform(n, 2 * n, 2); a = r.uniform(0, 6.28); L = r.uniform(4, 16); b = a + r.normal(0, .5); pts = [(x, y), (x + np.cos(a) * L, y + np.sin(a) * L), (x + np.cos(a) * L + np.cos(b) * L, y + np.sin(a) * L + np.sin(b) * L)]; v = int(r.uniform(5, 15))
        for i in (-n, 0, n):
            for j in (-n, 0, n): d.line([(p + i, q + j) for p, q in pts], fill=v)
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(.5)).crop((n, n, 2 * n, 2 * n))).astype(float); a += np.abs(r.normal(0, 4, (n, n))); s = r.random((n, n)) > .9985; a[s] += 42
    o = np.zeros((n, n, 4), 'u1'); o[..., :3] = (92, 62, 30); o[..., 3] = a.clip(0, 90); f = io.BytesIO(); Image.fromarray(o).save(f, 'WEBP', quality=40, alpha_quality=45, method=6); return 'url("data:image/webp;base64,' + base64.b64encode(f.getvalue()).decode() + '")'
INK, PAPER, RED = '#17120f', '#f1e7d0', '#c23a2b'
print('\n'.join(f'--{k}:{v};' for k, v in {'f-paper': frame(1, PAPER, INK), 'f-red': frame(2, RED, INK), 'f-ink': frame(4, INK, INK, 3, 1.1), 'f-kraft': frame(5, '#d3aa68', INK), 'f-thin': frame(6, PAPER, INK, 3.2, .6), 'f-wine': frame(7, '#7a2340', '#2a0813', 4.2), 'd-paper': disc(8, PAPER, INK), 'd-red': disc(9, RED, INK), 'grain': grain()}.items()))
