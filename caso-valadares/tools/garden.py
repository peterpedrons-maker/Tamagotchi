"""The front garden of the house: fountain, bandstand, hedges, gate and what the guests left parked there."""
import numpy as np
from kit import *
from props import *
RING = np.linspace(0, 2 * np.pi, 49)
bar = lambda x, y0, y1, z, r=.012: M(np.array([[x + a * r, y, z + b * r] for y in (y0, y1) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]), [[0, 5, 1], [0, 4, 5], [1, 6, 2], [1, 5, 6], [2, 7, 3], [2, 6, 7], [3, 4, 0], [3, 7, 4]]).hard()
def disc(r0, r1, y, n=60, k=10):
    a = np.linspace(0, 2 * np.pi, n, endpoint=False); q = np.linspace(r0, r1, k); V = np.concatenate([np.c_[np.sin(a) * s, np.full(n, y), np.cos(a) * s] for s in q]); return M(V, orient(V, grid_f(n, k, True), np.tile([0, 1., 0], (len(V), 1))))
def rumpled(w, h, d, seed, s=.22):
    """A clipped hedge: a box whose surface is broken up like dense foliage."""
    m = box(w, h, d, .06, s=s); v = m.v; k = np.sin(v[:, 0] * 9 + seed) * np.sin(v[:, 1] * 11 + seed * 2) * np.cos(v[:, 2] * 10); m.v = v + np.c_[np.sign(v[:, 0]) * k, k * (v[:, 1] > .2), np.sign(v[:, 2]) * k] * .07; m.uv = None; return m
def lump(r, seed, k=.13, n=3):
    """A rounded mass of foliage, never quite a ball. The game covers it with leaves."""
    b = ball(1., n); v = b.v; g = np.random.default_rng(seed); a = g.uniform(0, 6.28, 3); return M(v * (1 + k * np.sin(v[:, :1] * 5 + a[0]) * np.sin(v[:, 1:2] * 6 + a[1]) * np.cos(v[:, 2:] * 5 + a[2]) + k * .4 * np.sin(v[:, :1] * 13 + a[1]) * np.cos(v[:, 2:] * 12 + a[0])) * r, b.f)
FLOWER = dict(azul=1.5, rosa=2.5, roxo=3.5)
def bush(R, x, z, r, seed, bloom=None, flat=1.):
    """A garden shrub: a few masses grown together; hydrangeas carry their heads of flowers on top."""
    g = np.random.default_rng(seed); L = [(0, r * .55 * flat, 0, r * .92)] + [(np.sin(a) * r * .52, r * g.uniform(.38, .62) * flat, np.cos(a) * r * .52, r * g.uniform(.50, .66)) for a in np.arange(5) * 1.257 + g.uniform(0, 1.2)]; R.many('bush', [lump(q, seed * 7 + i, .10, 2).t(x + a, y, z + b) for i, (a, y, b, q) in enumerate(L)], list(g.uniform(.80, 1.02, len(L))))
    R.add('stone', box(r * .95, r * .8, r * .95, .001, s=9), .3, x=x, z=z)
    if bloom is None: return
    H, T_, C = [], [], []
    for i in range(60):
        if len(C) >= int(11 * (r / .45) ** 1.6): break
        a, e = g.uniform(0, 6.28), np.arcsin(g.uniform(.12, .98)); d = np.array([np.sin(a) * np.cos(e), np.sin(e), np.cos(a) * np.cos(e)]); q = max((np.dot(np.array([p[0], p[1], p[2]]), d) + np.sqrt(max(np.dot(np.array(p[:3]), d) ** 2 - np.dot(p[:3], p[:3]) + p[3] ** 2, 0)) for p in L)); p = d * q * 1.01
        if any(np.linalg.norm(p - o) < .15 for o in C): continue
        C.append(p); s = g.uniform(.070, .100); H.append(M(ball(1., 1).v * [s, s * .80, s], ball(1., 1).f).t(x + p[0], p[1], z + p[2])); T_.append(bloom + g.uniform(-.05, .06))
    R.many('bloom', H, T_, cast=False)
def curb(R, pts, w=.13, h=.10):
    """Low edging stones laid along a line, each a little different."""
    P = np.asarray(pts, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; g = np.random.default_rng(len(P) + int(d[-1] * 100)); s = 0
    while s < d[-1] - .1:
        l = min(g.uniform(.26, .40), d[-1] - s); q = s + l / 2; x, z = np.interp(q, d, P[:, 0]), np.interp(q, d, P[:, 1]); x2, z2 = np.interp(q + .02, d, P[:, 0]), np.interp(q + .02, d, P[:, 1]); R.add('stone', box(l - .018, h * g.uniform(.85, 1.15), w * g.uniform(.9, 1.1), .014), g.uniform(.95, 1.25), x=x, z=z, ry=float(np.degrees(np.arctan2(-(z2 - z), x2 - x))) + g.uniform(-2, 2), walk=False); s += l
def bench(R, x, z, ry):
    P = at(x, 0, z, ry); [R.add('wood', P(box(1.5, .035, .085, .006), 0, .44, -.17 + i * .105), 1.15) for i in range(4)]; [R.add('wood', P(box(1.5, .085, .030, .006), 0, .56 + i * .12, -.235 - i * .02), 1.2) for i in range(3)]
    for sg in (1, -1): R.add('iron', P(tube(curve([[sg * .66, 0, .20], [sg * .66, .22, .14], [sg * .66, .43, .19], [sg * .66, .43, -.19], [sg * .66, .60, -.24], [sg * .66, .88, -.30]], 18), .017, 6)), 1.2); R.add('iron', P(tube(curve([[sg * .66, .43, -.16], [sg * .66, .20, -.12], [sg * .66, 0, -.24]], 8), .017, 6)), 1.2); R.add('iron', P(tube(curve([[sg * .66, .43, .19], [sg * .66, .64, .20], [sg * .66, .66, .08], [sg * .66, .64, -.24]], 12), .014, 6)), 1.2)
def urn(R, x, z, y, k, tone, seed):
    R.add('stone', box(.52 * k, y, .52 * k, .02), 1.2, x=x, z=z); R.add('stone', lathe([(.16 * k, 0), (.17 * k, .04), (.07 * k, .10), (.09 * k, .16), (.25 * k, .30), (.30 * k, .50), (.33 * k, .54), (.28 * k, .54), (.0, .48)], 26), 1.3, x=x, y=y, z=z, walk=False); g = np.random.default_rng(seed); F, T = [], []
    for i in range(26):
        a, q = g.uniform(0, 6.28), np.sqrt(g.uniform(0, 1)) * .30 * k; [F.append(blade(.085, .036, .25, .5, 4, .3).t(ry=e * 72).t(x + np.sin(a) * q, y + .58 + .16 * (1 - q / .3) + g.uniform(0, .05), z + np.cos(a) * q)) for e in range(5)]; T += [tone + g.uniform(-.1, .12)] * 5
    R.many('dye', F, T, two=True, cast=False, walk=False); R.many('leaf', [blade(.34, .035, 1.2, .9, 5).t(x, y + .50, z, a) for a in range(0, 360, 20)], two=True, cast=False, walk=False)

def garden(R):
    g = np.random.default_rng(31)
    # paths to both sides, each ending in a round court; the drive where the guests stopped
    for sg in (1, -1): p = plane(3.4, 1.5, .14); p.uv = None; R.add('cobble', p, 1.05, x=sg * 2.95, y=.022, z=4.05); R.add('cobble', disc(.02, 3.0, .030, 64, 18), 1.05, x=sg * 7.2, z=4.8); R.add('stone', join(disc(2.98, 3.14, .055, 64, 2)), 1.2, x=sg * 7.2, z=4.8, walk=False)
    for sg in (1, -1):
        for a, b in ((-1.75, 3.24), (4.86, 8.62)): curb(R, [[sg * 1.37, a], [sg * 1.37, b]])
        for zz in (3.24, 4.86): curb(R, [[sg * 1.5, zz], [sg * 4.42, zz]])
        curb(R, [[sg * 1.5, 8.62], [sg * 8.5, 8.62]])
    p = plane(17, 2.1, .16); p.uv = None; R.add('cobble', p, .9, y=.018, z=9.75)
    # ---- fountain
    x, z = 7.2, 4.8; T = lambda m, y=0: m.t(x, y, z); R.add('stone', T(lathe([(1.42, 0), (1.42, .10), (1.30, .14), (1.27, .40), (1.40, .46), (1.42, .54), (1.22, .54), (1.18, .20), (0, .18)], 56)), 1.25); R.add('water', T(disc(.02, 1.20, .44, 56, 12)), 1., cast=False, walk=False)
    R.add('stone', T(lathe([(.34, .18), (.30, .50), (.13, .60), (.11, .84), (.17, .92), (.13, 1.0), (.30, 1.10), (.66, 1.24), (.70, 1.30), (.62, 1.30), (.12, 1.20), (.09, 1.30), (.07, 1.62), (.11, 1.68), (.24, 1.78), (.30, 1.84), (.25, 1.85), (0, 1.80)], 44)), 1.3); R.add('water', T(disc(.02, .61, 1.275, 40, 5)), 1., cast=False, walk=False); R.add('stone', T(lathe([(0, 1.80), (.05, 1.84), (.06, 1.92), (.03, 2.0), (.05, 2.06), (0, 2.12)], 16)), 1.35)
    W = []
    for i in range(12): a = i * np.pi / 6; s = np.linspace(0, 1, 9); W.append(T(tube(np.c_[np.sin(a) * (.66 + .30 * s), 1.29 + .07 * s - .92 * s * s, np.cos(a) * (.66 + .30 * s)], .012 - .004 * s, 5)))
    for i in range(6): a = i * np.pi / 3 + .3; s = np.linspace(0, 1, 7); W.append(T(tube(np.c_[np.sin(a) * (.28 + .20 * s), 1.84 + .05 * s - .60 * s * s, np.cos(a) * (.28 + .20 * s)], .010 - .003 * s, 5)))
    R.many('glass', W, [1.35] * len(W), cast=False, walk=False); R.many('gold', [T(lathe([(0, 0), (.016, 0), (.016, .003), (0, .003)], 10).t(np.sin(a) * q, .19, np.cos(a) * q)) for a, q in zip(g.uniform(0, 6.28, 26), g.uniform(.45, 1.1, 26))], cast=False, walk=False); R.spot('chafariz', [x, .9, z], [x - 1.9, 1.75, z + .9], [x, .75, z], 44); R.light(x, 1.0, z + 1.5, 1.1, .3)
    bench(R, 9.55, 4.8, -90); bench(R, 7.2, 7.12, 180)
    # ---- bandstand
    x, z, r, n = -7.2, 4.8, 2.15, 8; T = lambda m, y=0: m.t(x, y, z); R.add('planks', T(disc(.02, r + .12, .045, 48, 14)), 1.1); R.add('stone', T(lathe([(r + .12, 0), (r + .14, .05), (r + .10, .052)], 48)), 1.2, walk=False); A = np.radians(22.5 + np.arange(n) * 45); C = np.c_[np.sin(A) * r, np.cos(A) * r]
    for i in range(n):
        a, b = C[i], C[(i + 1) % n]; m_, l = (a + b) / 2, np.linalg.norm(b - a); ang = np.degrees(np.arctan2(m_[0], m_[1])); E = lambda m, y=0: m.t(ry=ang).t(x + m_[0], y, z + m_[1]); R.add('ivory', T(lathe([(.085, 0), (.085, .14), (.05, .20), (.042, 1.2), (.05, 2.1), (.075, 2.18), (.08, 2.26)], 12).t(a[0], 0, a[1])), 1.15)
        R.add('ivory', E(box(l, .13, .08, .008), 2.26), 1.15); t = np.linspace(0, 1, 15); R.add('ivory', E(tube(np.c_[-l / 2 + t * l, 2.24 - .34 * (np.abs(t * 2 - 1)) ** 2.2, 0 * t], .018, 6)), 1.1)
        if not 60 < ang < 120: R.add('ivory', E(box(l - .12, .05, .07, .008), .86), 1.2); R.add('ivory', E(box(l - .12, .04, .05, .006), .14), 1.1); [R.add('ivory', E(tube([[q - .07, .17, 0], [q + .07, .87, 0]], .012, 5)), 1.1) for q in np.linspace(-l / 2 + .16, l / 2 - .16, 7)]; [R.add('ivory', E(tube([[q + .07, .17, 0], [q - .07, .87, 0]], .012, 5)), 1.1) for q in np.linspace(-l / 2 + .16, l / 2 - .16, 7)]
    k = 30; a_ = np.linspace(0, 2 * np.pi, 48, endpoint=False); fl = 1 + .035 * np.cos(a_ * 8); V = np.concatenate([np.c_[np.sin(a_) * (r + .42) * (1 - t) * fl, np.full(48, 2.38 + 1.25 * t ** .8 + .10 * np.sin(t * 3.14)), np.cos(a_) * (r + .42) * (1 - t) * fl] for t in np.linspace(0, .985, 14)]); R.add('roof', T(M(V, orient(V, grid_f(48, 14, True), V * [1, 0, 1] + [0, 1, 0]))), 1.15, two=True); R.add('ivory', T(lathe([(r + .40, 2.33), (r + .46, 2.36), (r + .44, 2.42), (r + .36, 2.42)], 48)), 1.1); R.add('iron', T(lathe([(.10, 3.60), (.12, 3.70), (.04, 3.76), (.07, 3.86), (.02, 3.94), (0, 4.25)], 14)), 1.2)
    R.add('iron', T(tube([[0, 2.35, 0], [0, 3.5, 0]], .008, 5)), 1.1); R.add('lamp', T(lathe([(.07, 0), (.12, .12), (.10, .26), (.05, .30)], 10), 2.06), 1., cast=False, walk=False); R.add('iron', T(lathe([(.14, .28), (.04, .40), (0, .42)], 10), 2.06), 1.2, walk=False); R.light(x, 2.12, z, 3.2, .14); bulbs = [T(ball(.030, 1).t(np.sin(q) * (r + .10), 2.20 + .05 * np.sin(q * 16), np.cos(q) * (r + .10))) for q in np.linspace(0, 6.28, 40, endpoint=False)]; R.many('lamp', bulbs, [1.] * 40, cast=False, walk=False)
    P = at(x - .35, 0, z - .1); R.add('iron', P(lathe([(.24, .05), (.22, .07), (.03, .12), (.028, .70), (.34, .72), (.35, .74), (0, .745)], 26)), 1.25); chair(R, x - .55, z + .75, 172, 'leather'); chair(R, x - .30, z - .95, 8, 'leather'); [flute(R, x - .35 + a, .745, z - .1 + b, f_) for a, b, f_ in ((.10, .12, False), (-.12, -.10, True))]; R.add('dye', cushion(.24, .025, .15, 3, 14), 2.6, x=x - .30, y=.758, z=z + .12 - .3, ry=25, walk=False); R.spot('coreto', [x - .3, 1.05, z], [x + 1.75, 1.75, z + .35], [x - .35, .85, z - .1], 44)
    # ---- Inspector Barros's car, black, well kept
    P = at(5.4, 0, 9.78, 90); pr = np.array([(-2.05, .34), (-2.12, .55), (-2.05, .78), (-1.75, .92), (-1.20, .98), (.75, .98), (1.15, .97), (1.85, .90), (2.05, .74), (2.10, .52), (2.02, .34)]); nz, nx = len(pr), 15; pr = np.c_[curve(np.c_[pr, 0 * pr[:, 0]], 44)[:, :2]]; pv = []
    for u in np.linspace(-1, 1, 21): e = (1 - abs(u) ** 5 * .10); pv.append(np.c_[np.full(44, u * .80 * 1), .34 + (pr[:, 1] - .34) * (1 - .16 * abs(u) ** 6), pr[:, 0] * (1 - .05 * abs(u) ** 4)])
    V = np.concatenate(pv); q = M(V, orient(V, grid_f(44, 21), V - [0, .55, 0])); R.add('ink', P(q), 1.6, two=True)
    for sg in (1, -1): fan = np.array([[sg * .80, p[1], p[0] * .95] for p in np.c_[pr[:, 0], .34 + (pr[:, 1] - .34) * .84]]); V = np.r_[[[sg * .80, .6, 0]], fan]; R.add('ink', P(M(V, orient(V, [[0, i + 1, i + 2] for i in range(43)], np.tile([sg, 0, 0.], (45, 1))))), 1.5, two=True)
    cab = np.array([(-1.10, .95), (-.92, 1.28), (-.62, 1.43), (.10, 1.46), (.42, 1.36), (.86, .96)]); cb = curve(np.c_[cab, 0 * cab[:, 0]], 24)[:, :2]; V = np.concatenate([np.c_[np.full(24, u * (.72 - .10 * 0)) * (1 - .14 * (cb[:, 1] - .95) / .5), cb[:, 1], cb[:, 0]] for u in np.linspace(-1, 1, 13)]); R.add('ink', P(M(V, orient(V, grid_f(24, 13), V - [0, 1.0, 0]))), 1.6, two=True)
    for sg in (1, -1):
        V = np.r_[[[sg * .68, 1.15, -.1]], np.c_[sg * .72 * (1 - .14 * (cb[:, 1] - .95) / .5), cb[:, 1], cb[:, 0]]]; R.add('ink', P(M(V, orient(V, [[0, i + 1, i + 2] for i in range(23)], np.tile([sg, 0, 0.], (25, 1))))), 1.5, two=True); [R.add('night', P(box(.012, .27, l, .004), sg * .690, 1.04, c), 1.1, walk=False) for c, l in ((-.50, .52), (.10, .50))]; R.add('metal', P(box(.014, .022, 3.3, .004), sg * .805, .74, 0), 1.3, walk=False)
        for zz in (-1.28, 1.30): w = lathe([(.0, -.08), (.20, -.09), (.31, -.08), (.33, 0), (.31, .08), (.20, .09), (.18, .06), (0, .07)], 26).t(rz=-90 * sg); R.add('ink', P(w, sg * .74, .33, zz), .7); R.add('metal', P(lathe([(0, .10), (.10, .095), (.16, .075), (.17, .065)], 22).t(rz=-90 * sg), sg * .74, .33, zz), 1.25, walk=False); aa = np.linspace(-.1, np.pi + .1, 18); R.add('ink', P(tube(np.c_[np.full(18, sg * .77), .36 + np.sin(aa) * .40, zz + np.cos(aa) * .42], .075, 8)), 1.6)
        R.add('metal', P(lathe([(0, .05), (.11, .02), (.12, 0)], 20).t(rx=90), sg * .56, .74, 2.02), 1.3, walk=False); R.add('lamp', P(ball(.085, 2), sg * .56, .74, 2.02), .5, cast=False, walk=False); R.add('petal', P(ball(.05, 2), sg * .62, .70, -2.06), 1.2, cast=False, walk=False)
    for zz, sg in ((2.14, 1), (-2.14, -1)): R.add('metal', P(tube(curve([[-.80, .44, zz - sg * .14], [-.6, .44, zz], [.6, .44, zz], [.80, .44, zz - sg * .14]], 14), .05, 8)), 1.35)
    [R.add('metal', P(box(.62, .018, .02, .004), 0, .56 + i * .045, 2.09 - i * .012), 1.3, walk=False) for i in range(5)]; R.add('night', P(box(1.16, .30, .012, .003), 0, 1.0, .72, 0, -48), 1.2, walk=False); R.add('petal', P(lathe([(.06, 0), (.055, .07), (.03, .10), (0, .11)], 16), 0, 1.465, -.2), 1.3, walk=False); R.spot('carro', P(M([[0, 0, 0]], [[0, 0, 0]]), -.3, 1.05, .6).v[0], [4.0, 1.75, 7.55], [5.7, .75, 9.8], 46)
    # ---- Lia's bicycle, leaning on the hedge
    P = at(-4.7, 0, 8.95, 84); L = lambda m: P(m.t(rz=-9)); q = RING
    for zz in (-.52, .52): R.add('ink', L(tube(np.c_[0 * q, .34 + np.cos(q) * .33, zz + np.sin(q) * .33], .017, 6, caps=False)), .8); R.many('metal', [L(tube([[0, .34, zz], [0, .34 + np.cos(a) * .32, zz + np.sin(a) * .32]], .0022, 3)) for a in np.linspace(0, 6.28, 18, endpoint=False)], [1.2] * 18, walk=False)
    for pts in ([[0, .34, -.52], [0, .30, -.08], [0, .80, -.18]], [[0, .30, -.08], [0, .72, .36]], [[0, .74, -.17], [0, .80, .34]], [[0, .34, -.52], [0, .76, -.17]], [[0, .34, .52], [0, .60, .40], [0, .98, .32]]): R.add('dye', L(tube(pts, .015, 6)), 2.5)
    R.add('leather', L(cushion(.15, .06, .24, 2.6, 12)).t(0, 0, 0) if False else P(cushion(.15, .06, .24, 2.6, 12), .13, .84, -.20), .8, walk=False); R.add('metal', L(tube(curve([[-.26, .98, .12], [-.24, 1.02, .28], [0, .98, .33], [.24, 1.02, .28], [.26, .98, .12]], 16), .010, 6)), 1.3); R.add('straw', L(box(.30, .20, .22, .02).t(0, .78, .50)), 1.1); R.add('leather', L(box(.20, .15, .13, .02).t(0, .86, .50)), 1.4, walk=False); R.spot('bicicleta', [-4.7, .85, 8.95], [-3.3, 1.55, 7.6], [-4.7, .6, 8.95], 42)
    # ---- wall, railings, gate
    zf = 11.2; F, B_ = [], []
    for sg in (1, -1): R.add('stone', box(9.9, .62, .34, .02, s=.5), 1.05, x=sg * 6.75, z=zf); R.add('stone', box(9.9, .09, .44, .02, s=.5), 1.25, x=sg * 6.75, y=.62, z=zf); [B_.append(bar(sg * (2.0 + i * .19), .70, 2.0 + .10 * (i % 2), zf)) for i in range(50)]; [R.add('iron', box(9.7, .04, .04, .005, s=.6), 1.2, x=sg * 6.75, y=y, z=zf) for y in (.86, 1.82)]
    R.many('iron', B_, [1.2] * len(B_)); R.many('iron', [lathe([(.028, 0), (.018, .05), (0, .12)], 5).t(sg * (2.0 + i * .19), 2.0 + .10 * (i % 2), zf) for sg in (1, -1) for i in range(50)], [1.2] * 100, walk=False)
    for x_ in (-11.6, -6.7, -1.72, 1.72, 6.7, 11.6):
        big = abs(x_) < 2; h = 2.7 if big else 2.2; R.add('stone', box(.56, h, .56, .03), 1.2, x=x_, z=zf); R.add('stone', box(.74, .14, .74, .02), 1.35, x=x_, y=h, z=zf)
        if big: R.add('iron', lathe([(.05, 0), (.03, .10), (.10, .14), (.13, .40), (.04, .52), (0, .60)], 6), 1.2, x=x_, y=h + .14, z=zf, two=True); R.add('lamp', lathe([(.085, 0), (.115, .24)], 6), 1., x=x_, y=h + .29, z=zf, cast=False); R.light(x_ * .9, h + .4, zf - .5, 2.2, .14)
        else: R.add('stone', ball(.24, 2), 1.3, x=x_, y=h + .34, z=zf)
    G = [bar(sg * (.10 + i * .15), .10, 2.25 + .55 * (1 - ((.10 + i * .15) / 1.4) ** 2), zf) for sg in (1, -1) for i in range(9)]; R.many('iron', G, [1.3] * 18); t = np.linspace(-1.4, 1.4, 26); R.add('iron', tube(np.c_[t, 2.25 + .55 * (1 - (t / 1.4) ** 2), 0 * t + zf], .026, 7), 1.3); [R.add('iron', box(2.8, .05, .05, .006), 1.3, y=y, z=zf) for y in (.10, .95, 1.10)]
    for sg in (1, -1): [R.add('iron', tube(np.c_[sg * .70 + np.sin(q[:41] * k_) * .11 * (1 - q[:41] / 8), 1.62 + d * np.cos(q[:41] * k_) * .11 * (1 - q[:41] / 8) + d * .16, 0 * q[:41] + zf], .012, 5), 1.3, walk=False) for d in (1, -1) for k_ in (1.6,)]
    p = plane(9, 5, .3); p.uv = None; R.add('cobble', p, .75, y=.0, z=13.9, walk=False)
    # clipped hedges down both sides, dark trees behind them
    for sg in (1, -1):
        R.add('bush', rumpled(1.1, 2.3, 15.0, 1 + sg, .24), .78, x=sg * 11.7, z=3.6); R.add('stone', box(.6, 1.9, 15.2, .001, s=9), .3, x=sg * 11.7, z=3.6)   # the hedge's heart: leaves alone do not stop anyone
        for i in range(7): r_ = g.uniform(1.3, 1.9); X_, Y_, Z_ = sg * g.uniform(12.8, 13.8), g.uniform(2.9, 3.9), -3 + i * 2.3; R.many('bush', [lump(r_ * q, 40 + i * 5 + int(q * 10), .14).t(X_ + a * r_, Y_ + b_ * r_, Z_ + c * r_) for a, b_, c, q in ((0, 0, 0, 1.), (.1, .75, .5, .68), (-.15, .55, -.62, .62), (-sg * .55, .1, .1, .62))], list(g.uniform(.45, .7, 4)), walk=False); R.add('wood', tube([[X_, 0, Z_], [X_ + .1, Y_, Z_]], .16, 8), .6, walk=False)
        urn(R, sg * 1.95, 8.35, .62, 1., [2.6, 4.6][sg > 0], 7 + sg); urn(R, sg * 4.6, 2.75, .45, .85, [1.7, 4.7][sg > 0], 17 + sg)
        # low box edging round the courts
        for i in range(24):
            a = np.radians(i * 15 + g.uniform(-4, 4)); q_ = g.uniform(3.50, 3.72); X, Z = sg * 7.2 + np.sin(a) * q_, 4.8 + np.cos(a) * q_
            if abs(X) < 4.7 and abs(Z - 4.05) < 1.35 or Z > 7.9 and abs(X) < 6.4: continue
            bush(R, X, Z, g.uniform(.32, .46), 300 + i + 40 * (sg > 0), [None, FLOWER['azul'], None, FLOWER['rosa']][i % 4] if sg > 0 else [None, FLOWER['roxo'], None][i % 3], g.uniform(.85, 1.1))
        F, T_ = [], []
        for i in range(150):
            a, q_ = g.uniform(0, 6.28), g.uniform(3.95, 4.7); X, Z = sg * 7.2 + np.sin(a) * q_, 4.8 + np.cos(a) * q_
            if abs(X) < 4.2 or abs(X) > 11 or Z > 8.6: continue
            hh = g.uniform(.14, .32); t_ = [2.72, 2.45, 1.7, 4.75][int(a * 2) % 4]; [F.append(blade(.075, .030, .25, .45, 3, .3).t(ry=e * 60).t(X, hh, Z)) for e in range(6)]; T_ += [t_] * 6
        R.many('dye', F, T_, two=True, cast=False)
    # where grass may grow and what keeps the rain off; the game reads this (engine/yard.js)
    R.yard = dict(rects=[[-1.45, 1.45, -5, 11], [-9.2, 9.2, 8.55, 11], [-4.7, -1.2, 3.17, 4.93], [1.2, 4.7, 3.17, 4.93], [-2.0, 2.0, -5, -1.7], [-15, 15, -12, -4.0], [-15, 15, 10.6, 20]], discs=[[7.2, 4.8, 3.2], [-7.2, 4.8, 3.2]], roofs=[dict(x=-7.2, z=4.8, r=2.60, y=2.40, top=3.75), dict(x=0, z=-3.2, hx=1.80, hz=1.10, y=4.15, top=4.6)])
    R.door('hall', 0, -1.62, 0, **R.entry); R.solid(-14, 14, 12, -12, -3.7); R.solid(-1.9, 1.9, 4.2, -4.6, -2.0); R.solid(3.2, 7.7, 1.5, 8.9, 10.7)
