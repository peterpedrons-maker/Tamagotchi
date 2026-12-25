"""The larger house: the real ballroom and the rooms around it (dining room, washroom, upstairs corridor, bathroom, cellar)."""
import numpy as np
from kit import *
from props import *
from doors import doorway, gap
from office import saint
from rooms import ROOMS, room, pilaster, panel, bulbs, paper, sconce, table_lamp
P0 = lambda f, *p: f(M([[0, 0, 0]], [[0, 0, 0]]), *p).v[0]      # where a point of a wall or of a piece of furniture is in the room
RING = np.linspace(0, 2 * np.pi, 49)
ring = lambda r, y=0.: np.c_[np.sin(RING) * r, np.full(49, y), np.cos(RING) * r]

def long_cloth(R, x, z, w, d, h=.78, ry=0, drop=.60, seed=0):
    """A long table under a cloth that falls in folds to near the floor."""
    P = at(x, 0, z, ry); q = plane(w, d, .10); q.uv = None; R.add('cloth', P(q, 0, h, 0), 1.08); a, b = w / 2, d / 2; L = np.r_[[[t, b] for t in np.linspace(-a, a, int(w / .045))], [[a, -t] for t in np.linspace(-b, b, int(d / .045))], [[-t, -b] for t in np.linspace(-a, a, int(w / .045))], [[-a, t] for t in np.linspace(-b, b, int(d / .045))]]; n = len(L); s = np.arange(n) * .045; N = L / np.maximum(np.abs(L / [a, b]).max(1, keepdims=True), 1e-6); N = np.where(np.abs(np.abs(L) - [a, b]) < 1e-3, np.sign(L), 0.); N = N / np.linalg.norm(N, axis=1, keepdims=True); V = []
    for t in np.linspace(0, 1, 9): o = .004 + t * (.030 + .022 * np.sin(s * 19 + seed) + .010 * np.sin(s * 43)); V.append(np.c_[L[:, 0] + N[:, 0] * o, np.full(n, h - t * drop), L[:, 1] + N[:, 1] * o])
    V = np.concatenate(V); f = grid_f(n, 9, True); R.add('cloth', P(M(V, orient(V, f, V * [1, 0, 1]))), 1.02, two=True); R.add('darkwood', P(box(w - .1, .05, d - .1, .01), 0, h - .06, 0), 1.); return P
def plate(R, x, y, z, r=.125, tone=1.): R.add('china', lathe([(0, 0), (r * .62, 0), (r, .018), (r * 1.01, .020), (r * .62, .008), (0, .007)], 32), tone, x=x, y=y, z=z, walk=False); R.add('gold', tube(ring(r * .985, .0195), .0010, 4, caps=False), 1., x=x, y=y, z=z, walk=False)
def cutlery(R, P, x, y, z):
    for i, dx in enumerate((-.155, .155, .175)): R.add('metal', P(tube([[0, 0, -.08], [0, .001, .02], [0, .002, .075]], [.003, .003, [.010, .006, .009][i]], 6), x + dx, y + .004, z), 1.25, walk=False, cast=False)
def candelabra(R, x, y, z, h=.42, power=.7):
    P = at(x, y, z); R.add('gold', P(lathe([(0, 0), (.075, 0), (.07, .014), (.025, .03), (.012, .07), (.022, h * .45), (.010, h * .55), (.016, h * .9), (.026, h), (0, h)], 20)), walk=False)
    for a, r_, y_ in ((0, 0, h), (0, .13, h * .82), (90, .13, h * .82), (180, .13, h * .82), (270, .13, h * .82)):
        q = np.radians(a); X, Z = np.sin(q) * r_, np.cos(q) * r_
        if r_: R.add('gold', P(tube(curve([[0, h * .55, 0], [X * .6, h * .52, Z * .6], [X, y_, Z]], 10), .006, 6)), walk=False)
        R.add('ivory', P(lathe([(0, 0), (.010, 0), (.0095, .13), (0, .132)], 10), X, y_, Z), 1.15, walk=False); R.node('fx', (0, 0, 0)); R.add('flame', P(lathe([(.001, 0), (.0085, .013), (.004, .030), (0, .046)], 9), X, y_ + .134, Z), 1.1, cast=False, walk=False); R.end()
    R.light(x, y + h + .18, z, power, .10)
def medallion(R, x, z, r):
    y = R.h - .002; T = lambda m: m.t(x, 0, z); R.add('boiserie', T(lathe([(r, 0), (r * .98, -.04), (r * .92, -.05), (r * .89, -.015), (r * .76, -.012), (r * .73, -.05), (r * .68, -.06), (r * .64, -.02), (r * .28, -.02), (r * .24, -.06), (.16, -.09), (0, -.09)], 64)).t(0, y, 0), 1.05, cast=False, walk=False); R.many('boiserie', [blade(r * .3, r * .07, .15, .10, 7, .5).t(rx=180).t(0, y - .023, r * .28).t(ry=a).t(x, 0, z) for a in range(0, 360, 24)], [1.25] * 15, cast=False, walk=False, two=True); a_ = np.linspace(0, 2 * np.pi, 61); R.add('gold', tube(np.c_[np.sin(a_) * r * .83 + x, np.full(61, y - .018), np.cos(a_) * r * .83 + z], .016, 6, caps=False), 1., cast=False, walk=False)
def column(R, x, z, h, r=.23):
    R.add('boiserie', box(r * 3, .16, r * 3, .012), 1.1, x=x, z=z); R.add('boiserie', lathe([(r * 1.35, .16), (r * 1.38, .22), (r * 1.1, .28), (r * 1.05, .34), (r, .40), (r * .86, h - .62), (r * .98, h - .60), (r * .98, h - .56), (r * .86, h - .54)], 34), 1.12, x=x, z=z); n = 16; R.many('boiserie', [box(.030, h - 1.12, .018, .001, s=.8).t(0, .48, r * .94).t(ry=i * 360 / n).t(x, 0, z) for i in range(n)], [1.3] * n, walk=False)
    R.many('gold', [blade(.30, .09, .9, 1.3, 7, .3).t(rx=-28).t(0, h - .60, r * .80).t(ry=a).t(x, 0, z) for a in range(0, 360, 45)], [1.] * 8, two=True, walk=False); R.add('boiserie', box(r * 3.1, .14, r * 3.1, .012), 1.2, x=x, y=h - .26, z=z, walk=False); R.add('gold', tube(ring(r * 1.0, h - .585) + [x, 0, z], .016, 6, caps=False), 1., walk=False)

def drums(R, x, y, z, ry):
    P = at(x, y, z, ry); dr = lambda r, h, t: [(t, lathe([(r * .98, 0), (r, .01), (r, h - .01), (r * .98, h)], 34)), ('ivory', lathe([(0, h - .004), (r * .97, h - .004)], 30))]
    for (a, b, c, rx, r, h, t) in ((0, .30, .10, 90, .29, .36, 2.45), (.42, .42, -.22, 8, .19, .17, 2.45), (-.44, .26, -.26, 0, .22, .38, 2.45), (-.15, .66, .02, 16, .14, .17, 2.45), (.17, .66, .02, 16, .14, .17, 2.45)):
        for mt, m in dr(r, h, 'dye'): R.add(mt, P(m, a, b, c, 0, rx), t if mt == 'dye' else 1.1)
        for yy in (.012, h - .012): R.add('gold', P(tube(ring(r * 1.01, yy), .008, 6, caps=False), a, b, c, 0, rx), 1., walk=False)
    for a, c, h_ in ((-.62, .14, 1.12), (.68, .06, 1.22)): R.add('metal', P(tube([[a, 0, c], [a, h_, c]], .009, 6)), 1.1); R.add('gold', P(lathe([(0, .016), (.04, .012), (.22, 0), (.04, .008)], 34), a, h_, c, 0, 12), 1.1, two=True, walk=False)
def bass(R, x, y, z, ry):
    P = at(x, y, z, ry); t = np.linspace(0, 1, 40); w = .30 * np.interp(t, [0, .06, .22, .42, .50, .62, .80, .94, 1], [.35, .80, 1., .74, .62, .70, .78, .50, .12]); O = [(a, b * 1.02) for a, b in zip(w, t)] + [(-a, b * 1.02) for a, b in zip(w[::-1], t[::-1])]; Q = lambda m, *a, **k: P(m.t(*a, **k).t(0, .16, 0).t(rz=16).t(0, 0, 0, 0, -12))
    R.add('wood', Q(extrude(O, .20)), 1.55); R.add('darkwood', Q(box(.055, 1.25, .035, .008), 0, .56, .125), .6); R.add('darkwood', Q(box(.075, .20, .06, .010), 0, 1.78, .12), 1.1); R.many('gold', [Q(tube([[a, .22, .125], [a * .55, 1.80, .155]], .0022, 4)) for a in (-.026, -.009, .009, .026)], walk=False); R.add('darkwood', Q(box(.12, .10, .035, .006), 0, .30, .11), .8, walk=False); R.add('metal', Q(tube([[0, -.17, 0], [0, .02, 0]], .008, 6)), 1.)
    for sg in (1, -1): R.add('ink', Q(tube(curve([[sg * .13, .36, .102], [sg * .10, .45, .102], [sg * .14, .54, .102]], 9), .007, 5)), 1., walk=False)
def stand(R, x, y, z, ry, trumpet=False):
    P = at(x, y, z, ry); R.add('iron', P(tube([[0, 0, 0], [0, 1.02, 0]], .010, 6)), 1.3); [R.add('iron', P(tube([[0, .16, 0], [np.sin(q) * .26, 0, np.cos(q) * .26]], .008, 6)), 1.2) for q in np.radians((0, 120, 240))]; R.add('iron', P(box(.46, .32, .010, .003), 0, 1.0, -.01, 0, -22), 1.4, walk=False); R.add('ivory', P(box(.19, .26, .006, .001), -.10, 1.04, .012, 0, -22), 1.1, walk=False); R.add('ivory', P(box(.19, .26, .006, .001), .10, 1.04, .012, 0, -22), 1., walk=False)

def festa(R, bx, bz2, P):
    # only in the opening film: the seventy candles, and the chair of the man whose birthday it is
    R.node('festa_velas', (bx, .9, bz2)); C, F, T_ = [], [], []
    for r_, y_, n in ((.243, .939, 34), (.158, 1.079, 22), (.090, 1.199, 14)):
        for i in range(n): q = (i + .5 * (n == 22)) / n * 2 * np.pi; C.append(P(lathe([(.0042, 0), (.0042, .058), (0, .059)], 7), np.sin(q) * r_, y_, np.cos(q) * r_)); T_.append([.62, 1.6, 2.7, 5.7][i % 4]); F.append(P(lathe([(0, .060), (.0052, .067), (.0046, .074), (0, .090)], 7), np.sin(q) * r_, y_, np.cos(q) * r_))
    R.many('dye', C, T_, walk=False, cast=False); R.many('flame', F, [1.] * 70, walk=False, cast=False); R.end()
    cz = -4.50; K = at(bx, 0, cz, 0); R.node('festa_cadeira', (bx, 0, cz)); [R.add('gilt', K(lathe([(.014, 0), (.024, .06), (.017, .22), (.026, .43)], 12), sx * .25, 0, sz), 1.1, walk=False) for sx in (1, -1) for sz in (.22, -.20)]
    R.add('gilt', K(box(.58, .06, .52, .014), 0, .41, 0), 1.1, walk=False); R.add('velvet', K(cushion(.53, .10, .48, 4, 16), 0, .50, .01), 1.15, walk=False); q = np.linspace(-1, 1, 25); BK = np.c_[q * .25, 1.30 + .13 * np.cos(q * 1.57), np.full(25, -.25)]
    [R.add('gilt', K(tube(curve([[sx * .25, .40, -.20], [sx * .25, .90, -.23], [sx * .25, 1.30, -.25]], 10), .022, 9)), 1.1, walk=False) for sx in (1, -1)]; R.add('gilt', K(tube(BK, .026, 9)), 1.15, walk=False); R.add('velvet', K(extrude([(-.235, .62), (.235, .62)] + [(k * .235, 1.29 + .115 * np.cos(k * 1.57)) for k in q[::-1]], .05).t(0, 0, -.255)), 1.05, walk=False); R.add('gilt', K(lathe([(0, .05), (.05, .035), (.07, 0)], 18).t(rx=90), 0, 1.42, -.235), 1.3, walk=False)
    for sx in (1, -1): R.add('gilt', K(tube(curve([[sx * .25, .84, -.22], [sx * .29, .80, .02], [sx * .28, .70, .20], [sx * .25, .43, .20]], 14), .020, 8)), 1.1, walk=False)
    # a bow on the back and a paper crown waiting on the seat
    [R.add('dye', K(blade(.17, .10, .5, .9, 6, .1).t(ry=k), 0, 1.16, -.19), 5.8, two=True, walk=False) for k in (62, 118, -62, -118)]; R.add('dye', K(ball(.032, 2), 0, 1.17, -.175), 5.8, walk=False); [R.add('dye', K(sheet(.045, .30, .1).t(rz=k), k * .004, 1.00, -.180), 5.8, two=True, walk=False) for k in (14, -14)]
    k = np.linspace(0, 2 * np.pi, 81); zz = np.abs(((k / (2 * np.pi) * 10) % 1) * 2 - 1); lo, hi = np.c_[np.sin(k) * .092, np.zeros(81), np.cos(k) * .092], np.c_[np.sin(k) * .102, .060 + .062 * zz, np.cos(k) * .102]; V = np.r_[lo, hi]; f = [t for i in range(80) for t in ([i, i + 1, i + 81], [i + 1, i + 82, i + 81])]
    R.add('gold', K(M(V, orient(V, f, np.r_[lo, lo] * [1, 0, 1])), .02, .555, .03, 20), 1.5, two=True, walk=False); R.many('dye', [K(ball(.012, 1), .02 + np.sin(a) * .098, .585, .03 + np.cos(a) * .098) for a in np.linspace(0, 6.283, 10, endpoint=False)], [1.6, 4.7] * 5, walk=False); R.end()

@room(18, 12, 6.2)
def salao(R):
    W, D, H = 9., 6., 6.2; fx = [-6.8, -3.4, 0, 3.4]; R.shell('parquet', beams=0, ctone=.95, step=.12)
    B, Rt, F, L = R.walls([[gap(12.85, 1.6, 2.5)], [], [(W - x - .9, W - x + .9, .30, 4.10) for x in fx], [gap(10.2, 1.6, 2.5)]], mat='gilt', dado=1.0, dadomat='boiserie', trim='boiserie', step=.14); Q = lambda x: W - x
    for x in fx: R.window(F, Q(x), 1.8, .30, 3.8, 3, 6, mat='boiserie'); beam(R, x, .55, 1.8, 3.4, D - .05, (-.15, -.7, -1), 4.2)
    R.moon((-.15, -.7, -1), 1.1); Hp = H - .30
    for pt, qs in ((B, (.4, 3.3, 6.2, 9.1, 11.55, 14.2, 17.5)), (F, [Q(x) for x in (-8.55, -5.1, -1.7, 1.7, 5.1, 8.5)]), (L, (.5, 3.2, 6.9, 8.9, 11.55)), (Rt, (.5, 11.5))): [pilaster(R, pt, a, Hp, .30) for a in qs]
    for pt, a, w_ in ((B, 1.85, 2.2), (B, 4.75, 2.2), (B, 7.65, 2.2), (B, 10.32, 1.8), (B, 15.85, 2.5), (L, 1.85, 2.0), (L, 5.05, 3.0)): panel(R, pt, a, 3.35, w_, 4.1)
    # the great mirror, facing the band
    R.add('gold', L(frame(2.3, 2.9, .13, .07), 5.05, 2.75, .01), 1.05, walk=False); R.add('mirror', L(sheet(2.3, 2.9, .2), 5.05, 2.75, .02), 1., walk=False); t_ = np.linspace(-1, 1, 24); R.add('gold', L(extrude([(-.80, 0)] + [(q_ * .80, .34 * np.cos(q_ * 1.57) + .04 * np.cos(q_ * 9)) for q_ in t_] + [(.80, 0)], .06), 5.05, 4.30, .03), 1.1, walk=False)
    for x in (-5.4, 0, 5.0): medallion(R, x, 0, 1.5)
    # an inlaid star in the middle of the floor: this is where people dance
    y = .004; cx, cz = -1.2, .1; R.add('darkwood', lathe([(2.42, y), (2.60, y)], 90), .9, x=cx, z=cz, walk=False, cast=False); R.add('gold', lathe([(2.36, y), (2.40, y)], 90), .8, x=cx, z=cz, walk=False, cast=False)
    for i in range(16): a, l = np.radians(i * 22.5), [2.3, 1.45][i % 2]; q = [np.array([np.sin(a + s_) * r_, y + .001, np.cos(a + s_) * r_]) for s_, r_ in ((0, .02), (.20, l * .36), (0, l), (-.20, l * .36))]; V = np.array(q); f = np.array([[0, 1, 2]]); g_ = np.array([[0, 2, 3]]); R.add('darkwood', M(V, orient(V, f, np.tile([0, 1., 0], (4, 1)))).hard(), .8, x=cx, z=cz, walk=False, cast=False); R.add('wood', M(V, orient(V, g_, np.tile([0, 1., 0], (4, 1)))).hard(), 1.5, x=cx, z=cz, walk=False, cast=False)
    # ---- the stage
    sx, sw, sd, sh = 7.35, 3.3, 7.4, .46; R.add('darkwood', box(sw, sh, sd, .02), 1.1, x=sx); R.add('planks', plane(sw - .04, sd - .04, .10), 1.15, x=sx, y=sh + .002, walk=False); [R.add('boiserie', frame(.92, .26, .03, .016), 1.15, x=sx - sw / 2 - .001, y=.24, z=z_, ry=-90, walk=False) for z_ in np.linspace(-3.0, 3.0, 6)]
    for i in range(2): R.add('darkwood', box(.30, .15 * (2 - i), 1.1, .012), 1.25, x=sx - sw / 2 - .16 - i * .30, z=3.0)
    R.many('lamp', [ball(.05, 2).t(sx - sw / 2 + .10, sh + .03, z_) for z_ in np.linspace(-3.3, 3.3, 12)], [.9] * 12, cast=False, walk=False); [R.light(sx - sw / 2 + .25, sh + .25, z_, .55, .15) for z_ in (-2.4, 0, 2.4)]
    nu, nv = 210, 12; u, v = np.meshgrid(np.linspace(-5.9, 5.9, nu), np.linspace(0, 1, nv)); V = np.c_[(8.86 - .10 * np.sin(u * 11) - .04 * np.sin(u * 27)).ravel(), (.02 + 5.5 * (1 - v)).ravel(), u.ravel()]; R.add('velvet', M(V, orient(V, grid_f(nu, nv), np.tile([-1., 0, 0], (len(V), 1)))), 1.05, two=True)
    for sg in (1, -1): column(R, 5.62, sg * 4.15, H - .1)
    for k in range(5): # swags across the stage
        a, b = -4. + k * 1.6, -4. + (k + 1) * 1.6; t = np.linspace(0, 1, 26); s_ = np.linspace(0, 1, 10); T, S = np.meshgrid(t, s_); V = np.c_[(5.75 + .05 * np.sin(S * 18)).ravel() * 1, (5.35 - S * (.32 + 2.1 * T * (1 - T))).ravel(), (a + (b - a) * T).ravel()]; R.add('velvet', M(V, orient(V, grid_f(26, 10), np.tile([-1., 0, 0], (len(V), 1)))), 1.15, two=True, walk=False)
    R.add('gold', tube([[5.75, 5.36, -4.1], [5.75, 5.36, 4.1]], .035, 10), 1., walk=False)
    drums(R, 7.9, sh, -.2, -90); bass(R, 7.6, sh, 2.1, -76); [stand(R, x, sh, z, -90) for x, z in ((6.6, -2.3), (6.6, -1.3), (6.7, 1.1))]; [chair(R, x, z, -90) for x, z in ()]
    for x, z, a in ((7.35, -2.3, -90), (7.35, -1.3, -84)): n0 = len(R.parts); chair(R, x, z, a); [p['m'].v.__iadd__([0, sh, 0]) for p in R.parts[n0:]]
    P = at(7.35, sh + .53, -2.3, -30); R.add('gold', P(tube(curve([[-.22, .02, 0], [.05, .02, 0], [.14, .02, .03], [.05, .02, .07], [-.10, .02, .07], [-.16, .02, .03], [0, .03, 0], [.18, .03, 0], [.26, .03, 0]], 40), np.r_[np.full(34, .007), np.linspace(.008, .055, 6)], 9)), 1.15, walk=False); P = at(7.35, sh + .53, -1.3, 20); R.add('gold', P(tube(curve([[-.05, .02, -.16], [-.02, .03, 0], [0, .03, .16], [.06, .03, .19], [.10, .04, .12], [.12, .10, .06]], 30), np.linspace(.008, .050, 30), 10)), 1.05, walk=False)
    R.add('metal', tube([[5.98, sh, .15], [5.98, sh + 1.45, .15]], .010, 7), 1.2); R.add('metal', lathe([(.13, 0), (.12, .02), (0, .03)], 22), 1., x=5.98, y=sh, z=.15); R.add('metal', cushion(.09, .15, .07, 3.), 1.25, x=5.98, y=sh + 1.52, z=.15, walk=False); R.node('tex_setenta', (0, 0, 0)); R.add('tex', sheet(1.5, 1.15, .1), 1., x=8.66, y=3.7, z=0, ry=-90, two=True, walk=False); R.end()
    # ---- piano, by the stage
    P = at(3.9, 0, -3.15, 24); O = [(-.75, .55), (.75, .55), (.75, -.30), (.62, -.85), (.30, -1.15), (-.05, -1.32), (-.45, -1.30), (-.70, -1.05), (-.75, -.5)]; from_ = curve([(x, z, 0) for x, z in O[2:]], 26)[:, :2]; O = [(-.75, .55), (.75, .55)] + [tuple(p) for p in from_]
    body = extrude([(x, -z) for x, z in O], .26).t(rx=-90); R.add('darkwood', P(body, 0, .75, 0), .62); lid = extrude([(x, -z) for x, z in O], .025).t(rx=-90); R.add('darkwood', P(lid.t(.75, 0, 0), -.75, .90, 0, 0, 0, 28), .8)
    R.add('gold', P(M(lid.v * [.92, .1, .92], lid.f, True), 0, .885, 0), .7, walk=False); R.add('darkwood', P(tube([[0, 0, 0], [0, .74, 0]], .010, 6), .62, .88, -.25, 0, 0, 6), 1.2); R.add('darkwood', P(box(1.5, .05, .26, .008), 0, .66, .64), .7); K = [P(box(.0255, .02, .15, .002), -.67 + i * .0268, .71, .66) for i in range(51)]; R.many('ivory', K, walk=False); R.many('ink', [P(box(.014, .018, .095, .002), -.67 + (i + .5) * .0268, .727, .635) for i in range(50) if i % 7 not in (2, 6)], walk=False)
    for sx_, sz in ((-.6, .40), (.6, .40), (-.2, -.95)): R.add('darkwood', P(lathe([(.02, 0), (.03, .04), (.03, .10), (.045, .16), (.07, .62)], 14), sx_, 0, sz), .8)
    R.add('darkwood', P(box(.70, .26, .02, .004), 0, .93, .30, 0, -14), .9, walk=False); R.add('ivory', P(sheet(.40, .24, .1), 0, 1.07, .325, 0, -14), 1., walk=False); R.add('velvet', P(cushion(.62, .10, .34, 4), 0, .48, 1.12), 1.)
    for a in (-.24, .24):
        for b in (-.11, .11): R.add('darkwood', P(lathe([(.014, 0), (.022, .43)], 9), a, 0, 1.12 + b), .9)
    candlestick(R, *P0(P, .52, .90, .30), .20, .15); R.spot('piano', [3.95, 1.05, -2.9], [3.0, 1.95, -.7], [3.9, .9, -3.2], 44)
    # ---- the buffet under the back wall
    bz = -5.15; long_cloth(R, -3.2, bz, 6.2, .95, .80); g = np.random.default_rng(17)
    for x in (-5.6, -.8): candelabra(R, x, .80, bz - .15, .46, .8)
    flowers(R, -3.2, .80, bz - .12, 1.5, 2.72, 4, n=34)
    for x, kd in ((-5.0, 0), (-4.2, 1), (-2.35, 2), (-1.5, 0)):
        c = lathe([(0, 0), (.9, 0), (1., .05), (1.02, .06), (.92, .01), (0, .008)], 44); c.v = c.v * [.30, .5, .22]; R.add('metal', c, 1.15, x=x, y=.802, z=bz + .10, walk=False); n = 16; T = [(np.sin(q * 2.4) * .22 * np.sqrt(q / n), np.cos(q * 2.4) * .15 * np.sqrt(q / n)) for q in range(n)]
        if kd == 0: R.many('dye', [ball(.034, 2).t(x + a, .84 + g.uniform(0, .02), bz + .10 + b) for a, b in T], [6.60] * n, walk=False)
        elif kd == 1: R.many('dye', [box(.075, .040, .055, .008).t(ry=g.uniform(-20, 20)).t(x + a, .82, bz + .10 + b) for a, b in T], [5.7, 1.5] * (n // 2), walk=False)
        else: R.many('dye', [ball(.042, 2).t(x + a, .85 + g.uniform(0, .03), bz + .10 + b) for a, b in T], [1.6, 2.5, 3.6, 4.7] * (n // 4), walk=False)
    [plate(R, -5.65 + i * .008, .802 + i * .012, bz + .28) for i in range(7)]; [flute(R, -.65 + (i % 4) * .075, .802, bz + .12 + (i // 4) * .075, i % 3 == 0) for i in range(12)]; [bottle(R, x, .802, bz - .22) for x in (-1.9, -1.78, -4.65)]; R.add('metal', lathe([(.09, 0), (.13, .20), (.135, .205), (.12, .20), (.085, .01)], 30), 1.2, x=-1.15, y=.802, z=bz - .20, two=True, walk=False); bottle(R, -1.15, .86, -5.35)
    # ---- cake and champagne
    bx, bz2 = -1.2, -3.35; round_table(R, bx, bz2, .74); y = .765; T = [(.30, .16), (.21, .14), (.13, .12)]; P = at(bx, 0, bz2); R.add('china', P(lathe([(0, 0), (.36, 0), (.38, .016), (.35, .010), (0, .012)], 40), 0, y, 0), 1., walk=False); y += .014
    for r_, h_ in T:
        R.add('cake', P(lathe([(0, 0), (r_, 0), (r_ + .004, h_ * .5), (r_, h_ - .012), (r_ - .014, h_), (0, h_)], 44), 0, y, 0), 1.1, walk=False); n = int(r_ * 90); R.many('cake', [P(ball(.017, 1), np.sin(a) * r_, y + .012, np.cos(a) * r_) for a in np.linspace(0, 6.283, n, endpoint=False)], [1.4] * n, walk=False); g_ = np.linspace(0, 6.283, n * 4 + 1); R.add('petal', P(tube(np.c_[np.sin(g_) * (r_ + .006), y + h_ * .72 - .028 * np.abs(np.sin(g_ * n / 6)), np.cos(g_) * (r_ + .006)], .0055, 6)), 1.1, walk=False); R.many('petal', [P(ball(.018, 1), np.sin(a) * (r_ - .022), y + h_ + .008, np.cos(a) * (r_ - .022)) for a in np.linspace(.2, 6.48, 9, endpoint=False)], walk=False); y += h_
    R.node('tex_setenta', (0, 0, 0)); R.add('tex', P(sheet(.17, .13, .05), 0, y + .075, .0), 1., two=True, walk=False); R.end(); R.spot('bolo', [bx, 1.1, bz2], [bx + .5, 1.55, bz2 + 1.55], [bx, 1.02, bz2], 38)
    for i in range(6): a = np.radians(i * 60 + 20); plate(R, bx + np.sin(a) * .56, .762, bz2 + np.cos(a) * .56, .085)
    festa(R, bx, bz2, P)
    tx, tz = 1.15, -3.45; round_table(R, tx, tz, .56)
    for lv, n in ((0, 4), (1, 3), (2, 2), (3, 1)):
        for i in range(n):
            for j in range(n): flute(R, tx + (i - (n - 1) / 2) * .062, .76 + lv * .208, tz - .07 + (j - (n - 1) / 2) * .062)
    bottle(R, tx + .33, .76, tz + .17); bottle(R, tx + .25, .76, tz + .31); R.spot('champanhe', [tx, 1.35, tz - .05], [tx - .5, 1.6, tz + 1.5], [tx, 1.2, tz - .05], 36)
    # ---- Lia's camera and the photograph
    c = np.array([-1.2, 1.34, -.65])
    R.node('tripe', (-1.2, 0, -.65)) # it moves in the opening film: she fights with it
    for a in (30, 150, 270): q = np.radians(a); R.add('wood', tube([c - [0, .04, 0], [c[0] + np.sin(q) * .42, .0, c[2] + np.cos(q) * .42]], [.016, .011], 8), 1.2)
    P = at(*c, 180); R.add('leather', P(box(.17, .13, .07, .010), 0, -.03, -.02), .7, walk=False); bl = [.052, .044, .050, .040, .046, .036, .042, .032, .036]; R.many('leather', [P(box(b * 2, b * 2, .012, .002), 0, .035 - b, .022 + i * .013) for i, b in enumerate(bl)], [.45, .7] * 4 + [.45], walk=False); R.add('metal', P(lathe([(0, .02), (.022, .02), (.028, .024), (.028, 0)], 22).t(rx=90), 0, .035, .138), 1.1, walk=False); R.add('glass', P(ball(.018, 2), 0, .035, .150), 1.2, cast=False, walk=False); R.add('metal', P(lathe([(.01, 0), (.075, .035), (.078, .037), (.012, .004)], 26).t(rx=90), .17, .10, .02), 1.2, walk=False); R.add('metal', P(tube([[.10, .02, 0], [.17, .10, .02]], .006, 7)), 1., walk=False); R.end()
    fx_, fz = -3.55, -2.05; side_table(R, fx_, fz, .28, .70); paper(R, 'foto', fx_, .704, fz, .20, .24, 14); R.spot('foto', [fx_, .70, fz], [fx_ + .03, 1.16, fz + .18], None, 32)
    # ---- card table
    kx, kz = 3.3, 2.35; P = at(kx, 0, kz); R.add('darkwood', P(box(1.0, .05, 1.0, .012), 0, .70, 0), 1.1); R.add('velvet', P(box(.88, .006, .88, .002), 0, .748, 0), .8)
    for a in (-.42, .42):
        for b in (-.42, .42): R.add('darkwood', P(lathe([(.016, 0), (.03, .62), (.036, .70)], 10), a, 0, b), 1.)
    chair(R, kx, kz - .85, 0); chair(R, kx + .9, kz, -90); chair(R, kx - .45, kz + .9, 158); g = np.random.default_rng(5); R.many('ivory', [P(box(.058, .0012, .088, .0003), *p, g.uniform(-40, 40)) for p in [(-.05 + i * .03, .7552 + i * .0012, -.18 + g.normal(0, .02)) for i in range(5)] + [(.26, .7552 + i * .0012, .18) for i in range(9)] + [(-.30, .7552, .10), (-.27, .7564, .14)]], walk=False)
    for i, (a, b, nn, t) in enumerate(((.18, -.02, 7, .8), (.24, -.05, 4, 1.4), (.13, .06, 5, 1.0), (-.28, -.18, 6, .8))): R.many('petal' if i % 2 else 'balloon', [P(lathe([(0, 0), (.020, 0), (.021, .001), (.021, .0035), (0, .0045)], 18), a, .7552 + j * .0045, b) for j in range(nn)], [t] * nn, walk=False)
    vx, vz = kx - .04, kz + .19; paper(R, 'vale', vx, .7565, vz, .19, .125, -7); R.spot('vale', [vx, .757, vz], [vx - .02, 1.14, vz + .20], None, 30); flute(R, kx - .34, .754, kz + .27, True); R.add('china', P(lathe([(0, 0), (.05, 0), (.055, .018), (.045, .018), (.042, .006), (0, .006)], 22), .36, .754, .34), .7, walk=False)
    # ---- gramophone
    P = at(-8.35, 0, -1.55, 80); R.add('darkwood', P(box(.62, .72, .48, .014)), 1.1); R.add('darkwood', P(frame(.44, .50, .035, .018), 0, .37, .245), 1.4); R.add('wood', P(box(.42, .16, .40, .01), 0, .72, 0), 1.3); R.node('disco', P0(P, 0, .885, 0)); R.add('ink', P(lathe([(0, .008), (.145, .008), (.145, 0)], 36), 0, .885, 0), 1., walk=False); R.add('petal', P(lathe([(0, .0095), (.045, .0095)], 24), 0, .885, 0), .9, walk=False); R.add('ivory', P(box(.03, .0015, .012, .0004), .025, .8945, 0), 1.2, walk=False); R.end(); R.add('gold', P(tube(curve([[-.17, .88, -.13], [-.17, 1.06, -.15], [-.10, 1.18, -.10]], 9), .014, 8)), 1., walk=False); hr = lathe([(.018, 0), (.030, .10), (.060, .20), (.12, .29), (.20, .35), (.235, .355)], 40); hr.v[:, [0, 2]] *= (1 + .045 * np.cos(np.arctan2(hr.v[:, 0], hr.v[:, 2]) * 8) * np.clip(hr.v[:, 1] / .3, 0, 1))[:, None]; R.add('gold', P(hr, -.10, 1.16, -.10, 20, 52), 1.1, two=True); R.spot('gramofone', [-8.25, 1.2, -1.5], [-6.95, 1.55, -.75], [-8.3, 1.12, -1.55], 40)
    # ---- guests' tables by the windows: the party stopped in the middle of a sentence
    for i, (x, z, ch) in enumerate(((-6.6, 3.7, (20, 140, 262)), (-3.3, 4.15, (70, 190, 310)), (.35, 4.1, (0, 118, 240)), (-6.9, .55, (30, 150, 270)))):
        round_table(R, x, z, .58); candlestick(R, x, .765, z, .26, .30); [flute(R, x + np.sin(a) * .34, .765, z + np.cos(a) * .34, i % 2 == 0) for a in (.6 + i, 2.9 + i, 4.6 + i)]; plate(R, x + .22, .764, z - .26, .095); R.add('cake', box(.09, .07, .06, .008), 1.15, x=x + .22, y=.775, z=z - .26, ry=30, walk=False)
        for k, a in enumerate(ch): q = np.radians(a); chair(R, x + np.sin(q) * (.98 + .10 * ((i + k) % 2)), z + np.cos(q) * (.98 + .10 * ((i + k) % 2)), a + 180 + [0, 22, -14][(i + k) % 3])
    # a shawl on a chair back, a lost shoe, a fan on the floor
    R.add('dye', cushion(.085, .05, .24, 2.7, 14), 2.35, x=-4.6, y=.03, z=2.5, ry=130, walk=False); R.add('dye', tube([[0, 0, 0], [0, .06, .02]], [.006, .012], 6), 2.35, x=-4.69, y=.0, z=2.58, walk=False)
    R.many('dye', [blade(.24, .020, 0, .06, 4, .1).t(ry=a).t(1.9, .012, .9) for a in np.linspace(-62, 62, 13)], [2.8, 5.8] * 6 + [2.8], two=True, walk=False)
    # presents
    Pg = at(-8.45, 0, 4.15, 90); R.add('darkwood', Pg(box(1.5, .04, .55, .01), 0, .70, 0), 1.3); [R.add('darkwood', Pg(lathe([(.014, 0), (.024, .4), (.02, .70)], 9), a, 0, b), 1.) for a in (-.66, .66) for b in (-.2, .2)]
    for (x_, y_, z_, w_, h_, d_, t1, t2, r_) in ((-.46, .74, 0, .34, .22, .30, 2.6, 4.75, 8), (.02, .74, .04, .28, .16, .26, .55, 5.8, -12), (.42, .74, -.05, .24, .28, .22, 3.55, 2.7, 5), (-.44, .96, 0, .22, .12, .20, 5.85, 2.55, -14), (.02, .90, .04, .18, .11, .17, 4.7, .5, 20), (.70, 0, .42, .36, .30, .36, 1.6, 5.8, 14)):
        R.add('dye', Pg(box(w_, h_, d_, .004), x_, y_, z_, r_), t1, walk=False); R.add('dye', Pg(box(w_ + .004, h_ + .004, .028, .002), x_, y_, z_, r_), t2, walk=False); R.add('dye', Pg(box(.028, h_ + .004, d_ + .004, .002), x_, y_, z_, r_), t2, walk=False); R.many('dye', [Pg(blade(.075, .024, .5, 1.1, 5, .1), x_, y_ + h_, z_, r_ + k_ * 90 + 45) for k_ in range(4)], [t2] * 4, two=True, walk=False)
    for i, (x, z, k) in enumerate(((-8.4, 5.4, 1.25), (-8.45, -5.35, 1.2), (5.2, -5.45, 1.15), (5.25, 5.4, 1.2), (.95, -5.5, 1.1))): plant(R, x, z, 0, 'palm', k, seed=i + 11)
    for x, z, k, t in ((2.2, -5.45, 1.5, 5.75), (-8.5, .75, 1.5, 2.72), (1.75, 5.55, 1.4, 1.7), (-5.1, 5.55, 1.4, 2.72)): R.add('boiserie', lathe([(.20, 0), (.20, .06), (.15, .10), (.13, .16), (.12, .82), (.16, .88), (.20, .92), (.20, .97), (0, .97)], 24), 1.05, x=x, z=z); flowers(R, x, .97, z, k, t, int(abs(x) * 10), n=30)
    for a, b in (((-8.8, 5.2, -5.8), (-3, 5.35, -5.8)), ((-3, 5.35, -5.8), (2.8, 5.35, -5.8)), ((-8.8, 5.2, 5.75), (-3.4, 5.35, 5.75)), ((-3.4, 5.35, 5.75), (1.9, 5.35, 5.75)), ((-8.8, 5.2, -5.7), (-8.8, 5.2, 5.7))): bunting(R, a, b, .55, 22)
    for i, (x, y, z) in enumerate([(-2.6, 2.3, -4.9), (-2.85, 2.6, -4.8), (-2.35, 2.65, -4.95), (.3, 2.4, -5.0), (.55, 2.65, -4.9), (-8.2, 2.4, 3.2), (-8.1, 2.75, 3.4), (4.9, 2.5, 4.4), (5.0, 2.8, 4.2), (-4.3, 5.6, -1.5), (-3.9, 5.7, 2.1), (2.3, 5.65, 1.2), (1.7, 5.7, -1.9), (-6.4, 5.6, .9)]): balloon(R, x, y, z, 1.1, [.7, 1.4, 1.][i % 3], 1.2 if y < 4 else .7)
    g = np.random.default_rng(9); R.many('balloon', [plane(.022, .012, .1).t(g.normal(-1.2, 2.4), .008 + g.uniform(0, .002), g.normal(0, 1.8), g.uniform(0, 180)) for _ in range(320)], list(g.choice([.6, 1., 1.5], 320)), walk=False, cast=False)
    for a in (3.3 + 1.45, 9.1 - 1.45): sconce(R, B, a, 2.55, .8)
    for a in (Q(-5.1), Q(-1.7), Q(1.7), Q(5.1)): sconce(R, lambda m, q, y=0, o=0.: F(m, q, y, o + .06), a, 2.3, .6)
    picture(R, B, 1.85, 2.9, 1.5, 1.1, 'paisagem2'); picture(R, B, 15.85, 2.6, 1.6, 1.2, 'natureza'); picture(R, B, 10.32, 2.9, 1.1, .85, 'navio')
    doorway(R, L, 10.2, 'hall', w=1.6, h=2.5, glass=True, double=True, trim='boiserie'); doorway(R, B, 12.85, 'jantar', w=1.6, h=2.5, glass=True, double=True, trim='boiserie')
    for x, n, r_, p in ((-5.4, 14, 1.0, 9.), (0, 16, 1.2, 12.), (5.0, 14, 1.0, 8.)): chandelier(R, x, 0, 4.15, n, r_, p); R.light(x, 2.6, 0, 1.8, .4)
    R.person('otavio', 2.35, 1.75, -50, 'glass'); R.solid(5.75, 9, 2.6, -3.7, 3.7)

@room(8.4, 6.0, 3.8)
def jantar(R):
    W, D = 4.2, 3.; R.shell('parquet', beams=0, ctone=.95); wq = (1.9, 6.0); B, Rt, F, L = R.walls([[(a - .75, a + .75, .60, 2.95) for a in wq], [], [gap(2.7, 1.6, 2.5)], [gap(1.1)]], mat='damask', dado=1.0, dadomat='wood', trim='wood')
    for a in wq: R.window(B, a, 1.5, .60, 2.35, 2, 5); beam(R, a - W, .7, 1.5, 2.1, -D + .05, (.12, -.66, 1), 2.8)
    R.moon((.12, -.66, 1), 1.2); medallion(R, 0, 0, 1.25); rug(R, 0, -.05, 5.6, 3.1)
    # the long table, abandoned at the coffee
    P = long_cloth(R, 0, -.05, 4.3, 1.25, .78, 0, .42, 3); g = np.random.default_rng(21); y = .782
    seats = [(-1.65, 1), (-.85, 1), (-.05, 1), (.75, 1), (1.55, 1), (-1.65, -1), (-.85, -1), (-.05, -1), (.75, -1), (1.55, -1)]
    for i, (x, sg) in enumerate(seats):
        x += .05; z = -.05 + sg * .43; R.node('lugar', (x, y, z)) if i == 8 else None; plate(R, x, y, z); cutlery(R, at(x, 0, z, 0 if sg > 0 else 180), 0, y, 0); flute(R, x + .15, y, z - sg * .20, i % 3 == 0, .9); push = [.0, .16, .05, .30, .10, .02, .22, .0, .12, .06][i]; R.end(); chair(R, x + (.12 if i == 3 else 0), -.05 + sg * (.92 + push), (180 if sg > 0 else 0) + [0, 14, 0, -26, 6, 0, -12, 0, 8, 0][i])
        R.node('lugar', (x, y, z)) if i == 8 else None
        cd = extrude([(-.045, 0), (0, .045), (.045, 0), (.040, 0), (0, .040), (-.040, 0)], .001); R.add('ivory', box(.085, .046, .004, .001), 1.2, x=x, y=y + .004, z=z - sg * .16, rx=-14 * sg, walk=False)
        if i % 2: R.add('cake', box(.07, .05, .05, .006), 1.1, x=x + .02, y=y + .01, z=z, ry=20 * i, walk=False); R.add('petal', ball(.012, 1), 1., x=x + .02, y=y + .068, z=z, walk=False)
        else: q = cushion(.16, .05, .12, 2.4, 14); R.add('cloth', q, .95, x=x - .02, y=y + .03, z=z + sg * .02, ry=g.uniform(-40, 40), walk=False)
        R.end()
    for q in R.parts: q['cast'] = q['cast'] and q['node'] != 'lugar'
    for x, a in ((-2.62, 90), (2.62, -90)): plate(R, x * .77, y, -.05); cutlery(R, at(x * .77, 0, -.05, 90), 0, y, 0); chair(R, x + (.12 if x < 0 else .02), -.05, a)
    candelabra(R, -1.05, y, -.05, .40, .8); candelabra(R, 1.05, y, -.05, .40, .8); flowers(R, 0, y, -.05, .95, 2.72, 12, n=26); R.add('metal', lathe([(.9, 0), (1., .02), (1.02, .06), (.95, .02), (0, .012)], 40).t(k=1.), 1.) if False else None
    for x in (-.45, .42): c = lathe([(0, 0), (.9, 0), (1., .05), (1.02, .06), (.92, .01), (0, .008)], 40); c.v = c.v * [.20, .5, .13]; R.add('metal', c, 1.2, x=x, y=y, z=-.05, walk=False); R.many('dye', [ball(.026, 2).t(x + np.sin(q * 2.4) * .11 * np.sqrt(q / 9), y + .035, -.05 + np.cos(q * 2.4) * .07 * np.sqrt(q / 9)) for q in range(9)], [2.45, 1.6, 4.7] * 3, walk=False)
    # sideboard with the writing things: the place cards were written here
    sq = 6.35; P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: F(m.t(a, 0, c, r, rx, rz), sq, b, .30); R.add('darkwood', P(box(2.1, .84, .52, .014), 0, .04, 0), 1.05); R.add('darkwood', P(box(2.24, .05, .60, .014), 0, .88, 0), 1.35)
    for a in (-.70, 0, .70): R.add('darkwood', P(frame(.52, .56, .045, .022), a, .44, .262), 1.4); R.add('gold', P(ball(.018), a + .18, .46, .285))
    R.add('leather', P(box(.52, .008, .36, .003), .10, .931, .02), .8, walk=False); q = P0(P, .02, .9405, .04); R.node('item_mata', q); R.add('darkwood', P(box(.13, .014, .070, .005).t(0, 0, 0, 14), .02, .966, .04), 1.2, walk=False); bl = plane(.118, .075, .01); bl.v[:, 1] = .024 * (np.cos(bl.v[:, 0] * 22) * -1 + 1) + .0; bl.uv = None; R.add('ivory', P(bl.t(ry=14), .02, .945, .04), 1., two=True, walk=False); R.add('gold', P(ball(.012, 2), .02, .990, .04), 1., walk=False); R.end(); R.spot('mata', q, P0(P, .02, 1.42, .36), None, 28)
    R.add('gold', P(lathe([(0, 0), (.026, 0), (.028, .034), (.012, .040)], 16), .28, .938, -.08), 1., walk=False); R.add('petal', P(tube(curve([[0, .03, 0], [.02, .14, .02], [.07, .24, .02]], 10), np.interp(np.linspace(0, 1, 10), [0, .4, .8, 1], [.002, .004, .016, .001]), 6), .28, .938, -.08), 1.3, walk=False); [R.add('ivory', P(box(.088, .0016, .050, .0004).t(0, 0, 0, 6 * i - 8), .22 + .004 * i, .940 + i * .0022, .10), 1.2, walk=False) for i in range(5)]
    R.add('metal', P(lathe([(0, 0), (.10, 0), (.05, .03), (.12, .08), (.16, .15), (.14, .20), (.15, .205), (.03, .26), (.015, .285), (0, .29)], 34), -.72, .93, 0), 1.15, walk=False); table_lamp(R, *P0(P, .86, .93, -.04), 1.1, .95); [bottle(R, *P0(P, -.34 + i * .10, .93, -.12), .27, 1.1) for i in range(2)]
    picture(R, F, sq, 2.10, 1.25, .92, 'natureza'); sconce(R, F, 4.55, 2.0, .5)
    # china cabinet and hearth side
    P = at(W - .28, 0, -.55, -90); R.add('darkwood', P(box(1.7, .80, .46, .014)), 1.); R.add('darkwood', P(box(1.78, .05, .52, .012), 0, .80, 0), 1.3); R.add('darkwood', P(box(1.7, 1.55, .03, .004), 0, .85, -.20), .6)
    for a in (-.84, 0, .84): R.add('darkwood', P(box(.05, 1.55, .34, .006), a, .85, -.04), 1.15)
    R.add('darkwood', P(box(1.84, .10, .46, .014), 0, 2.40, -.02), 1.35); [R.add('darkwood', P(frame(.66, .56, .045, .022), a, .42, .235), 1.4) for a in (-.42, .42)]; [R.add('glass', P(sheet(.76, 1.50, .3), a, 1.62, .13), 1., cast=False, walk=False) for a in (-.42, .42)]
    for j, yy in enumerate((1.02, 1.46, 1.90)):
        R.add('darkwood', P(box(1.62, .022, .28, .004), 0, yy, -.05), 1.2, walk=False)
        for i in range(6): a = -.70 + i * .28; R.add('china', P(lathe([(0, 0), (.07, .002), (.115, .015), (.118, .017), (.07, .010), (0, .008)], 26).t(rx=80), a, yy + .14, -.14), [1., .9][i % 2], walk=False); (R.add('china', P(lathe([(0, 0), (.022, 0), (.036, .045), (.034, .045), (.02, .004)], 16), a, yy + .022, .02), 1.1, walk=False) if j != 1 else flute(R, *P0(P, a, yy + .022, .02), False))
    picture(R, Rt, 5.05, 2.0, .72, .92, 'botanica'); plant(R, 3.75, 2.55, 0, 'palm', .95, seed=5); plant(R, -3.7, -2.5, 0, 'fern', 1., seed=6); picture(R, B, 3.95, 2.0, .80, .62, 'paisagem1'); sconce(R, L, 2.2, 2.0, .5); picture(R, L, 3.6, 1.95, .66, .84, 'mapa')
    # tea trolley
    P = at(-3.55, 0, -1.35, 84); [R.add('gold', P(tube([[a, .06, b], [a, .80, b]], .010, 7)), 1.) for a in (-.36, .36) for b in (-.20, .20)]; [R.add('darkwood', P(box(.76, .022, .44, .004), 0, yy, 0), 1.3) for yy in (.26, .72)]; [R.add('iron', P(lathe([(.012, -.012), (.055, -.010), (.055, .010), (.012, .012)], 18).t(rz=90), a, .055, b), 1.2, walk=False) for a in (-.36, .36) for b in (-.20, .20)]; teapot(R, *P0(P, -.12, .742, 0), 30, 1.); [R.add('china', P(lathe([(0, 0), (.022, 0), (.036, .045), (.034, .045), (.02, .004)], 16), .10 + (i % 2) * .10, .742, -.10 + (i // 2) * .11), 1.1, walk=False) for i in range(4)]
    chandelier(R, 0, -.05, 2.62, 12, .72, 5.4); R.spot('lugares', [-1.6, .9, .38], [-2.35, 1.55, 1.65], [-1.2, .78, .1], 38)
    doorway(R, F, 2.7, 'salao', w=1.6, h=2.5, glass=True, double=True); doorway(R, L, 1.1, 'cozinha')

@room(2.7, 2.5, 2.9)
def lavabo(R):
    W, D = 1.35, 1.25; R.shell('tile', beams=0, ctone=.95); B, Rt, F, L = R.walls([[], [], [gap(1.05, .86, 2.1)], []], mat='floral', dado=1.18, dadomat='azulejo', trim='boiserie')
    # marble sink under a big mirror
    P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: B(m.t(a, 0, c, r, rx, rz), 1.35, b, 0); R.add('darkwood', P(box(1.15, .74, .46, .014), 0, .04, .24), 1.05); [R.add('darkwood', P(frame(.44, .52, .035, .018), a, .42, .472), 1.4) for a in (-.27, .27)]; [R.add('gold', P(ball(.014), a, .44, .49)) for a in (-.07, .07)]; R.add('stone', P(box(1.24, .045, .54, .012), 0, .78, .26), 1.4)
    b_ = lathe([(.215, .02), (.20, .015), (.185, -.03), (.12, -.075), (.02, -.09), (0, -.09)], 40); b_.v[:, 0] *= 1.15; R.add('china', P(b_, 0, .815, .28), 1.1, two=True, walk=False); R.add('ink', P(lathe([(0, 0), (.02, 0)], 14), 0, .728, .28), 1., walk=False)
    for sg in (0,): R.add('gold', P(tube(curve([[0, 0, 0], [0, .16, 0], [0, .20, .06], [0, .15, .12]], 12), .013, 9), 0, .82, .06), 1.1, walk=False)
    for sg in (1, -1): R.add('gold', P(lathe([(.018, 0), (.016, .05), (.030, .055), (.030, .07), (0, .075)], 16), sg * .13, .82, .07), 1.1, walk=False)
    R.add('gold', P(frame(.86, 1.05, .07, .045), 0, 1.66, .01), 1.05, walk=False); R.add('mirror', P(sheet(.86, 1.05, .1), 0, 1.66, .02), 1., walk=False); [sconce(R, B, 1.35 + sg * .74, 1.62, .75) for sg in (1, -1)]
    R.add('dye', P(cushion(.09, .035, .06, 3), -.42, .845, .36), 2.8, walk=False); R.add('china', P(lathe([(0, 0), (.05, 0), (.07, .014), (.065, .012), (0, .006)], 22), -.42, .826, .36), 1., walk=False); flowers(R, *P0(P, .43, .825, .20), .5, 2.75, 3, n=14); [R.add('dye', P(box(.20, .035, .13, .012), -.40, .826 + i * .035, .15), [5.9, .6][i % 2], walk=False) for i in range(3)]
    R.spot('espelho', [0, 1.5, -1.15], [.12, 1.52, .32], [0, 1.45, -1.24], 48)
    # high-cistern water closet
    P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: Rt(m.t(a, 0, c, r, rx, rz), 1.55, b, 0); s = lathe([(.13, 0), (.10, .06), (.09, .22), (.17, .36), (.20, .40), (.17, .40), (.10, .26), (0, .22)], 34); s.v[:, 2] *= 1.25; R.add('china', P(s, 0, 0, .36), 1.1); st = lathe([(.20, 0), (.205, .012), (.19, .026), (.115, .026), (.12, 0)], 34); st.v[:, 2] *= 1.25; R.add('darkwood', P(st, 0, .40, .36), 1.4, walk=False); R.add('darkwood', P(box(.46, .30, .20, .012), 0, 1.98, .11), 1.2, walk=False); R.add('gold', P(tube([[0, .40, .08], [0, 1.98, .08]], .018, 9)), 1., walk=False); R.add('gold', P(tube([[.17, 2.0, .20], [.17, 1.32, .20]], .003, 4)), 1., walk=False); R.add('ivory', P(lathe([(0, 0), (.014, .01), (.012, .05), (0, .06)], 12), .17, 1.27, .20), 1.2, walk=False); R.add('ivory', P(lathe([(.02, -.05), (.05, -.05), (.05, .05), (.02, .05)], 24).t(rz=90), .52, .86, .08), 1.2, walk=False)
    # basket, umbrella plant, picture, hooks
    R.add('straw', lathe([(0, 0), (.12, 0), (.15, .28), (.16, .29), (.14, .28), (.11, .02)], 26), 1., x=-1.10, z=.55, two=True); g = np.random.default_rng(2); R.many('ivory', [ball(.035, 1).t(-1.10 + g.normal(0, .05), .20 + g.uniform(0, .08), .55 + g.normal(0, .05)) for _ in range(6)], walk=False); plant(R, -1.08, -.95, 0, 'fern', .6, seed=8); picture(R, L, 1.35, 1.85, .46, .60, 'botanica'); hook_rack(R, F, 2.15, 1.75, .5, (('hat', 7.35), ('coat', 6.6))); R.add('dye', plane(.8, .55, .05), 2.6, x=0, y=.012, z=-.25, walk=False)
    doorway(R, F, 1.05, 'hall', w=.86, h=2.1); R.light(0, 2.35, 0, 1.5, .18, key=True); R.add('lamp', ball(.10, 2), .9, y=2.42, cast=False, walk=False); R.add('gold', tube([[0, 2.52, 0], [0, 2.9, 0]], .008, 6), 1., walk=False)

@room(10.4, 2.7, 3.2)
def corredor(R):
    W, D = 5.2, 1.35; R.shell('planks', beams=5); sh = (7.7,); B, Rt, F, L = R.walls([[gap(3.3), gap(8.4)], [(.70, 2.0, .75, 2.55)], [gap(5.2, 1.5, 2.1), gap(8.55)], []], mat='paper', dado=1.0); R.window(Rt, 1.35, 1.3, .75, 1.8, 2, 4, 'lace'); R.moon((-1, -.6, .1), 1.2); beam(R, 0, .8, 1.3, 1.6, -5.1, (0, -.6, 1), .1) if False else None
    m = plane(9.0, 1.15, .07); R.add('rug', m, 1., y=.011, walk=False); e = [plane(.06, .010, .2).t(sg * 4.53, .008, q) for sg in (1, -1) for q in np.linspace(-.56, .56, 26)]; R.many('ivory', e, walk=False)
    doorway(R, B, 3.3, 'quarto', mat='boiserie'); doorway(R, F, 5.2, 'hall', w=1.5, h=2.1, double=True, glass=True); R.add('stone', F(box(1.6, .03, .26, .004), 5.2, -.03, -.35), 1., walk=False); doorway(R, B, 8.4, 'otavio', shut=True); doorway(R, F, 8.55, 'lia', shut=True)
    # the scratched mirror over its console
    q = 5.85; P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: B(m.t(a, 0, c, r, rx, rz), q, b, 0); R.add('gold', P(frame(.80, 1.10, .08, .05), 0, 1.72, .01), 1.05, walk=False); R.add('mirror', P(sheet(.80, 1.10, .1), 0, 1.72, .02), 1., walk=False); g = np.random.default_rng(12)
    S = []
    for i in range(9): a, b = g.uniform(-.06, .30), 1.36 + i * .030; l = g.uniform(.05, .13); S.append(P(tube([[a, b, .0225], [a + l, b + g.normal(0, .010), .0225]], [.0016, .0007], 4)))
    R.many('ivory', S, [1.5] * 9, walk=False, cast=False); R.add('darkwood', P(box(1.05, .045, .34, .01), 0, .84, .18), 1.35); [R.add('darkwood', P(tube(curve([[a, .84, .30], [a * 1.05, .50, .33], [a * .9, .06, .28], [a * 1.04, .01, .32]], 12), .020, 8)), 1.1) for a in (-.44, .44)]; flowers(R, *P0(P, -.32, .885, .16), .62, 5.78, 14, n=18); table_lamp(R, *P0(P, .34, .885, .16), 1.2, .8); c = P0(P, .10, 1.50, .03); R.spot('espelho_riscado', c, c + [-.30, .08, .62], None, 36)
    # two chairs, portraits, clock
    chair(R, -4.55, -.98, 12); chair(R, .95, .98, 176); picture(R, F, 6.9, 1.95, .62, .80, 'mapa'); picture(R, F, 3.35, 1.95, .80, .60, 'navio'); picture(R, F, 1.7, 1.9, .62, .78, 'botanica'); picture(R, B, 1.45, 1.95, .95, .72, 'paisagem2'); picture(R, B, 9.75, 1.95, .55, .72, 'botanica'); picture(R, L, 1.35, 1.95, .95, .72, 'paisagem1'); plant(R, -4.75, .90, 0, 'palm', .85, seed=3); plant(R, 4.7, -.95, 0, 'fern', .9, seed=4)
    for pt, a in ((B, 4.55), (B, 7.1), (F, 7.65), (F, 2.5)): sconce(R, pt, a, 1.95, .85)
    # a prayer book left on the chair, with something marking the page
    P = at(.95, .515, .96, 164); R.add('leather', P(box(.135, .012, .185, .004), 0, .0, 0), .55, walk=False); R.add('ivory', P(box(.125, .024, .175, .002), 0, .012, 0), .95, walk=False); R.add('leather', P(box(.135, .010, .185, .004), 0, .036, 0), .55, walk=False); R.add('gold', P(box(.012, .002, .070, .0005), 0, .0462, 0), 1., walk=False); R.add('gold', P(box(.044, .002, .012, .0005), 0, .0462, -.014), 1., walk=False)
    q = P0(P, .02, .030, .115); R.node('tex_bilhetes', q); R.add('tex', P(plane(.128, .100, .02), .02, .026, .108, 6), 1., walk=False, cast=False); R.end(); R.spot('bilhetes', q, P0(P, .05, .62, .46), P0(P, .01, .02, .05), 30)
    R.add('dye', cushion(.10, .06, .26, 2.8, 14), 6.55, x=3.45, y=.035, z=-1.05, ry=6, walk=False); R.add('dye', cushion(.10, .06, .26, 2.8, 14), 6.55, x=3.60, y=.035, z=-1.04, ry=-4, walk=False)
    for x in (-2.6, 2.3): R.add('lamp', lathe([(.05, 0), (.15, .06), (.16, .16), (.08, .22), (.03, .23)], 26), .82, x=x, y=2.52, cast=False, walk=False); R.add('gold', tube([[x, 2.74, 0], [x, 3.2, 0]], .008, 6), 1., walk=False); R.light(x, 2.50, 0, 2.3, .18, key=x < 0)

@room(4.4, 3.6, 3.2)
def banheiro(R):
    W, D = 2.2, 1.8; R.shell('checker', beams=0, ctone=.95); B, Rt, F, L = R.walls([[(1.45, 2.65, 1.15, 2.55)], [gap(2.8)], [], []], mat='plaster', dado=1.42, dadomat='azulejo', trim='boiserie'); R.window(B, 2.05, 1.2, 1.15, 1.4, 2, 3, 'lace', mat='boiserie'); R.moon((-.1, -.7, 1), 1.3); beam(R, -.15, 1.2, 1.2, 1.3, -D + .05, (-.1, -.7, 1), 2.)
    # claw-foot tub along the left wall
    x, z = -1.55, .25; n = 56; a = np.linspace(0, 2 * np.pi, n, endpoint=False); rows = [(.30, .16, .0), (.62, .20, .0), (.86, .34, .0), (.97, .52, .0), (1.03, .60, .02), (1.0, .615, .02), (.93, .59, .0), (.84, .38, 0), (.58, .25, 0), (.001, .23, 0)]; ov = lambda k, y, _: np.c_[np.sin(a) * .40 * k, np.full(n, y) + (.10 * np.clip(-np.cos(a), 0, 1) ** 2 if y > .5 else 0), np.cos(a) * .82 * k]; V = np.concatenate([ov(*r_) for r_ in rows[:6]]); R.add('china', M(V, orient(V, grid_f(n, 6, True), V - [0, .45, 0])), 1.12, x=x, z=z); V = np.concatenate([ov(*r_) for r_ in rows[5:]]); R.add('china', M(V, orient(V, grid_f(n, 5, True), [0, .7, 0] - V)), 1.05, x=x, z=z, two=True)
    for sx in (1, -1):
        for sz in (1, -1): R.add('gold', tube(curve([[sx * .24, .24, sz * .48], [sx * .31, .16, sz * .55], [sx * .28, .05, sz * .56], [sx * .32, .02, sz * .60]], 10), [.034] * 4 + [.026] * 4 + [.034] * 2, 9), 1., x=x, z=z)
    w_ = lathe([(0, 0), (.80, 0)], 40); w_.v = w_.v * [.42, 1, .88]; R.add('glass', w_, 1.1, x=x, y=.47, z=z, cast=False, walk=False); g = np.random.default_rng(4); R.many('ivory', [ball(g.uniform(.03, .07), 1).t(x + g.normal(0, .12), .475, z + .30 + g.normal(0, .16)) for _ in range(34)], [1.35] * 34, walk=False); R.add('gold', tube(curve([[x - .05, .95, z - .98], [x - .05, 1.0, z - .84], [x - .05, .92, z - .74]], 9), .018, 9), 1.1, walk=False); [R.add('gold', lathe([(.022, 0), (.020, .05), (.036, .056), (.036, .07), (0, .076)], 16), 1.1, x=x - .05 + sg * .11, y=.95, z=z - .92, walk=False) for sg in (1, -1)]; R.add('gold', tube([[x - .05, 0, z - .96], [x - .05, .98, z - .96]], .016, 8), .9)
    R.add('wood', box(.94, .03, .16, .006), 1.4, x=x, y=.63, z=z + .10, walk=False); R.add('dye', cushion(.09, .035, .06, 3), 2.8, x=x + .16, y=.68, z=z + .10, walk=False); R.add('book', box(.15, .03, .10, .003), 1.3, x=x - .14, y=.66, z=z + .10, ry=12, walk=False)
    # wash-stand and medicine cabinet on the front wall: the tie hangs here
    q = 2.35; P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: F(m.t(a, 0, c, r, rx, rz), q, b, 0); R.add('china', P(lathe([(.15, 0), (.13, .04), (.08, .10), (.075, .60), (.13, .70)], 26), 0, 0, .24), 1.1); R.add('china', P(cushion(.66, .16, .48, 6, 26), 0, .78, .26), 1.15); s = lathe([(.20, .0), (.18, -.03), (.08, -.06), (0, -.065)], 34); s.v[:, 0] *= 1.15; R.add('stone', P(s, 0, .862, .28), 1.1, two=True, walk=False); [R.add('gold', P(lathe([(.018, 0), (.016, .05), (.030, .055), (.030, .07), (0, .075)], 16), a, .86, .08), 1.1, walk=False) for a in (-.14, .14)]; R.add('gold', P(tube(curve([[0, 0, 0], [0, .10, 0], [0, .13, .05], [0, .09, .11]], 12), .012, 8), 0, .86, .07), 1.1, walk=False)
    R.add('boiserie', P(box(.66, .80, .15, .010), 0, 1.30, .075), 1.15, walk=False); R.add('mirror', P(sheet(.54, .68, .1), 0, 1.70, .155), 1., walk=False); R.add('gold', P(frame(.54, .68, .035, .018), 0, 1.70, .150), 1., walk=False); sconce(R, F, q - .62, 1.72, .8); sconce(R, F, q + .62, 1.72, .8)
    hz = P0(P, .98, 1.46, .055); R.node('item_gravata', hz); P2 = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: F(m.t(a, 0, c, r, rx, rz), q + .98, b, 0)
    for sg, l, dz in ((1, .52, 0), (-1, .40, -.012)): V = np.array([(-.018, 0), (.018, 0), (.040, -l + .05), (0, -l), (-.040, -l + .05)]); R.add('dye', P2(extrude(V[::-1], .006), sg * .026, 1.50, .062 + dz, 0, 0, sg * 1.5), 2.42, walk=False); R.many('dye', [P2(box(.052 - .02 * (k / 6), .010, .001, .0003), sg * .026, 1.50 - .10 - k * .055, .066 + dz, 0, 0, 28) for k in range(6)], [4.7] * 6, walk=False)
    R.end(); R.add('gold', P2(tube([[-.16, 1.505, .062], [.16, 1.505, .062]], .008, 7)), 1.05, walk=False); [R.add('gold', P2(tube([[a, 1.505, .0], [a, 1.505, .062]], .007, 6)), 1., walk=False) for a in (-.15, .15)]; R.spot('gravata', P0(P2, 0, 1.28, .07), P0(P2, -.16, 1.36, .92), P0(P2, 0, 1.27, .06), 38)
    [R.add('gold', P(lathe([(0, 0), (.028, 0), (.03, .07), (.02, .078)], 16), .25, .862, .16), 1., walk=False)]; R.add('glass', P(lathe([(0, 0), (.026, 0), (.030, .09), (.028, .09), (.024, .006), (0, .006)], 20), -.25, .862, .16), 1., cast=False, walk=False)
    # towel ladder, stool, scales, laundry
    [R.add('gold', Rt(tube([[a, 0, .12], [a, 1.35, .12]], .012, 7), .95, 0), 1.) for a in (-.32, .32)]; [R.add('gold', Rt(tube([[-.32, yy, .12], [.32, yy, .12]], .010, 7), .95, 0), 1.) for yy in (.5, .9, 1.32)]; t = plane(.44, 1.05, .04); t.v[:, 1] = .012 * np.sin(t.v[:, 0] * 40); t.uv = None; R.add('dye', Rt(t.t(rx=90), .95, .82, .15), 5.9, two=True, walk=False); R.add('dye', Rt(box(.44, .06, .006, .001), .95, .42, .152), 2.6, walk=False)
    R.add('straw', lathe([(0, 0), (.20, 0), (.24, .50), (.25, .52), (.22, .52), (.19, .02)], 30), 1., x=-1.85, z=-1.42, two=True); R.many('dye', [cushion(.24, .10, .20, 2.4, 14).t(-1.85 + g.normal(0, .04), .48 + i * .05, -1.42 + g.normal(0, .04), 40 * i) for i in range(3)], [5.85, .6, 5.9], walk=False); R.add('wood', lathe([(0, .44), (.17, .44), (.175, .47), (0, .475)], 28), 1.3, x=.1, z=-1.35); [R.add('wood', tube([[.1 + np.sin(b) * .10, .44, -1.35 + np.cos(b) * .10], [.1 + np.sin(b) * .15, 0, -1.35 + np.cos(b) * .15]], .014, 7), 1.1) for b in np.radians((45, 135, 225, 315))]; R.add('dye', cushion(.28, .05, .22, 3), .62, x=.1, y=.50, z=-1.35, walk=False); m = plane(.75, 1.05, .05); m.uv = None; R.add('dye', m, .72, x=-.75, y=.012, z=.05, walk=False); plant(R, -.75, -1.45, 0, 'fern', .85, seed=9); picture(R, Rt, 2.75, 2.15, .50, .38, 'botanica') if False else None; picture(R, L, 1.6, 2.15, .70, .52, 'navio')
    R.spot('banheira', [x + .1, .75, z], [.35, 1.65, 1.1], [x, .55, z + .05], 44); doorway(R, Rt, 2.8, 'quarto', mat='boiserie'); R.add('lamp', ball(.13, 3), .85, y=2.55, cast=False, walk=False); R.add('gold', tube([[0, 2.68, 0], [0, 3.2, 0]], .010, 7), 1., walk=False); R.light(0, 2.48, 0, 2.6, .18, key=True)

@room(6.6, 4.8, 2.7)
def adega(R):
    W, D = 3.3, 2.4; R.shell('stone', ceil='brick', tone=.8, beams=4, ctone=.55); B, Rt, F, L = R.walls([[], [], [gap(5.5, .95, 2.1)], []], mat='brick', dado=0, trim='darkwood', corn=False, skirt=False, tone=.95); g = np.random.default_rng(6)
    # racks of bottles along the back wall
    for x in (-2.2, -.55, 1.10):
        P = at(x, 0, -D + .24); R.add('wood', P(box(1.52, 2.0, .03, .004), 0, 0, -.20), .55); [R.add('wood', P(box(.045, 2.0, .40, .005), a, 0, 0), 1.) for a in (-.75, 0, .75)]; [R.add('wood', P(box(1.52, .035, .40, .005), 0, y, 0), 1.1) for y in (.02, .40, .80, 1.20, 1.60, 1.98)]
        for r_ in range(5):
            for c in range(10):
                if g.random() < .16: continue
                a = -.675 + c * .15; b = lathe([(0, 0), (.040, 0), (.041, .16), (.030, .20), (.014, .235), (.014, .29), (.017, .292), (.017, .305), (0, .305)], 14).t(rx=90); R.add('bottle', P(b, a, .085 + r_ * .395 + (.0 if c % 2 else .10), -.12), g.uniform(.6, 1.1), walk=False); R.add('gold' if (r_ + c) % 3 else 'petal', P(lathe([(.0175, .27), (.0178, .306), (0, .308)], 10).t(rx=90), a, .085 + r_ * .395 + (.0 if c % 2 else .10), -.12), .9, walk=False)
    # barrels lying on their cradles
    for i, z in enumerate((-1.05, .25, 1.55)):
        P = at(W - .62, 0, z, -90); b = lathe([(0, -.40), (.24, -.40), (.27, -.38), (.335, 0), (.27, .38), (.24, .40), (0, .40)], 36).t(rx=90); b.v[:, 1] += .46; R.add('wood', P(b), .95); [R.add('iron', P(lathe([(r_, y0), (r_ + .008, y0), (r_ + .008, y0 + .045), (r_, y0 + .045)], 36).t(rx=90), 0, .46, 0), 1.3, walk=False) for r_, y0 in ((.268, -.36), (.318, -.19), (.318, .145), (.268, .315))]; [R.add('wood', P(box(.70, .14, .10, .01), 0, 0, c), .8) for c in (-.22, .22)]; R.add('gold', P(tube(curve([[0, 0, 0], [0, 0, .06], [0, -.03, .09]], 8), .012, 7), 0, .30, .40), 1., walk=False); R.add('ivory', P(box(.16, .09, .004, .001), 0, .56, .402), .9, walk=False)
    R.spot('barril', [W - 1.0, .6, .25], [1.0, 1.25, 1.35], [W - .7, .5, .25], 42)
    # the fuse box
    P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: L(m.t(a, 0, c, r, rx, rz), 1.75, b, 0); R.add('darkwood', P(box(.62, .84, .05, .008), 0, 1.10, .025), .8, walk=False); R.add('ivory', P(box(.50, .70, .02, .004), 0, 1.17, .06), .75, walk=False)
    for i, a in enumerate((-.14, 0, .14)): R.add('china', P(cushion(.095, .20, .05, 5), a, 1.36, .085), 1.1, walk=False); R.add('metal', P(box(.012, .15, .012, .003), a, 1.285, .112), 1.2, walk=False); R.add('china', P(lathe([(0, 0), (.028, 0), (.030, .02), (.022, .034), (0, .036)], 18).t(rx=90), a, 1.72, .07), 1.1, walk=False)
    c = P0(P, 0, 1.36, .13); R.node('chave_geral', c); R.add('metal', P(tube([[-.16, 1.36, .13], [.16, 1.36, .13]], .010, 8)), 1.2, walk=False); [R.add('metal', P(tube([[a, 1.36, .13], [a, 1.22, .19]], .008, 6)), 1.2, walk=False) for a in (-.14, .14)]; R.add('leather', P(tube([[-.17, 1.21, .195], [.17, 1.21, .195]], .019, 10)), .55, walk=False); R.end(); R.spot('chave', c, P0(P, -.12, 1.52, 1.12), P0(P, 0, 1.38, .08), 40); [R.add('iron', P(tube([[a, 1.92, .03], [a, 2.7, .03]], .014, 7)), 1.2, walk=False) for a in (-.12, 0, .12)]
    # the old suitcase nobody claims
    sx, sz = -1.55, 1.62; P = at(sx, 0, sz, 158); R.add('wood', P(box(1.05, .30, .62, .010)), .95); R.add('leather', P(box(.78, .15, .50, .02), 0, .30, 0), 1.); h = P0(P, 0, .45, -.24); R.add('ivory', P(box(.70, .010, .42, .002), 0, .425, 0), .9, walk=False); q = P0(P, .05, .4375, .02); R.node('tex_irmaos', q); R.add('tex', P(plane(.20, .26, .03), .05, .437, .02, 10), 1., walk=False); R.node('mala_tampa', h); R.add('leather', P(box(.78, .11, .50, .02), 0, .45, 0), 1.08, walk=False)
    for a in (-.24, .24): R.add('leather', P(box(.045, .115, .512, .004), a, .449, 0), .55, walk=False); R.add('gold', P(box(.05, .05, .012, .003), a, .425, .254), 1., walk=False)
    R.add('leather', P(tube(curve([[-.09, .45, .255], [-.07, .45, .30], [.07, .45, .30], [.09, .45, .255]], 12), .012, 8)), .6, walk=False); R.add('ivory', P(box(.15, .002, .10, .0005), .02, .5605, .05, 14), 1.1, walk=False); R.add('dye', P(box(.10, .002, .08, .0005), -.12, .5605, -.10, -22), 2.6, walk=False); R.end(); R.spot('mala', P0(P, 0, .5, 0), P0(P, .18, 1.42, .92), P0(P, 0, .46, 0), 42)
    # shelves of preserves, a table with a candle, crates, cobwebs of straw
    for y in (.95, 1.40): R.add('wood', F(box(1.9, .035, .26, .005), 2.2, y, .13), 1.1); [jar(R, *P0(F, 1.45 + i * .215, y + .035, .13), [.17, .21, .15][i % 3], .055, [2.5, 1.6, 3.6, 4.6][i % 4], [6.4, 4.7][i % 2]) for i in range(8)]
    P = at(.55, 0, .75); R.add('wood', P(lathe([(0, 0), (.24, 0), (.29, .38), (.24, .76), (0, .76)], 30)), 1.05); [R.add('iron', P(tube(ring(r_, y), .012, 6, caps=False)), 1.2, walk=False) for r_, y in ((.262, .14), (.262, .62))]; candlestick(R, .48, .762, .72, .16, .9); bottle(R, .66, .762, .84); flute(R, .66, .762, .62, False); R.add('book', box(.20, .03, .15, .003), 1.2, x=.42, y=.762, z=.90, ry=20, walk=False)
    for x, z, a, k in ((-2.85, -.55, 8, 1.), (-2.80, -.52, 22, .8)): R.add('wood', box(.52 * k, .36 * k, .42 * k, .006), 1.05, x=x, y=0 if k == 1 else .36, z=z, ry=a)
    # packed in straw on the topmost crate: something that is not on the list
    P = at(-2.80, .648, -.52, 78); [R.add('wood', P(box(.36, .13, .014, .002), 0, 0, sg * .13), 1.2, walk=False) for sg in (1, -1)]; [R.add('wood', P(box(.014, .13, .26, .002), sg * .173, 0, 0), 1.2, walk=False) for sg in (1, -1)]; gs = np.random.default_rng(4); R.many('straw', [P(tube(curve([[0, 0, 0], [.04, .02, .01], [.09, .0, .02]], 5), .0022, 4).t(rx=gs.uniform(-30, 30)).t(ry=gs.uniform(0, 360)), gs.uniform(-.13, .13), gs.uniform(.03, .10), gs.uniform(-.09, .09)) for _ in range(90)], list(gs.uniform(.9, 1.5, 90)), walk=False, cast=False)
    q = P0(P, 0, .13, 0); R.node('item_santo', q); saint(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz).t(rx=-90).t(ry=90).t(rx=10), .12, .095, 0), 1.); R.end(); R.spot('santo', q, P0(P, .0, .72, .42), P0(P, 0, .10, 0), 30)
    R.add('dye', cushion(.50, .55, .42, 3.2, 20), 6.7, x=1.55, y=.27, z=2.05, ry=20); R.add('dye', cushion(.44, .48, .38, 3.2, 20), 6.6, x=2.05, y=.24, z=2.12, ry=60)
    doorway(R, F, 5.5, 'cozinha', w=.95, h=2.1, mat='wood')
    for x, z, p in ((-1.4, .3, 2.6), (1.5, -.3, 2.6)): R.add('lamp', lathe([(.03, .10), (.06, .05), (.05, .0), (0, -.02)], 16), 1., x=x, y=2.20, z=z, cast=False, walk=False); R.add('iron', lathe([(.02, .16), (.16, .06), (.165, .05), (.04, .12)], 26), 1.3, x=x, y=2.22, z=z, two=True, walk=False); R.add('iron', tube([[x, 2.36, z], [x, 2.7, z]], .007, 5), 1., walk=False); R.light(x, 2.16, z, p, .10, key=x < 0)
