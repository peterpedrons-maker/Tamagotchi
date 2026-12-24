"""Chapter 3, Sanatorio Boa Vista: the cure gallery, open to the mountains and the frost, and the linen room, which remembers everybody's size."""
import numpy as np
from kit import *
import props
from props import *
from doors import doorway, gap
from rooms import room
from outfit import grid_f, orient
from hotel import opening, tiles, facade, lantern, sign
from leta import tilted
from ward import P0 as P0_, WHITE, MINT, BRICK, WOOL, oil, label, globe_lamp, enamel, blanket, tall, wheelchair
from clinic import tex, flat, radiator
def P0(put, a=0, b=0, c=0): return P0_(put, a, b, c)
g_ = lambda s: np.random.default_rng(s); up = lambda V: np.tile([0, 1., 0], (len(V), 1)); fwd = lambda V: np.tile([0, 0, 1.], (len(V), 1))

def pyjama(R, P, kind, tone=.62, w=.40, seed=0):
    """Striped pyjamas, frozen as stiff as a board. The origin is the line they hang from."""
    g = g_(seed); n = 9; dx = w / n; k = g.uniform(-.05, .05); bow = lambda x, y: .035 * np.cos(x * 5) + k * y
    def strip(x0, x1, y0, y1, i): V = np.array([[x, y, bow(x, y) + z] for z in (.012, -.012) for y in np.linspace(y0, y1, 6) for x in (x0, x1)]); f = grid_f(2, 6); m1, m2 = M(V[:12], orient(V[:12], f, fwd(V[:12]))), M(V[12:], orient(V[12:], f, -fwd(V[12:]))); [R.add('dye', P(m), tone if i % 2 else 5.95, two=True, walk=False) for m in (m1, m2)]
    for i in range(n):
        x0 = -w / 2 + i * dx; mid = abs(x0 + dx / 2)
        if kind == 'shirt': strip(x0, x0 + dx, -.045 if mid < .06 else -.012, -.66, i)
        else: strip(x0, x0 + dx, 0, -.34 if i == n // 2 else -.96, i)
    if kind == 'shirt':
        for s in (-1, 1): # sleeves straight out: it was windy when it froze
            a = np.radians(g.uniform(10, 30)); d = np.array([np.cos(a) * s, -np.sin(a)]); q = np.array([d[1], -d[0]]) * s; o = np.array([s * w / 2, -.085])
            for i in range(4): c = [o + d * l + q * (-.075 + .0375 * (i + e)) for l in (-.02, .46) for e in (0, 1)]; V = np.array([[*p, bow(p[0], p[1])] for p in c]); f = np.array([[0, 2, 1], [1, 2, 3]]); R.add('dye', P(M(V, orient(V, f, fwd(V)))), tone if i % 2 else 5.95, two=True, walk=False)
        R.many('ivory', [P(ball(.011, 1), 0, -.14 - .13 * i, bow(0, -.2) + .018) for i in range(4)], walk=False)
def icicles(R, pts, seed=0, lo=.05, hi=.26):
    g = g_(seed); F = []
    for p in pts: L = g.uniform(lo, hi) * g.uniform(.4, 1); r = .008 + L * .055; F.append(lathe([(0, -L), (r * .45, -L * .55), (r, 0), (0, .004)], 6).t(*p))
    R.many('frost', F, [1.35] * len(F), walk=False, cast=False)
def araucaria(R, x, z, y0, H, k=1., seed=0):
    """The mountain pine: a bare mast, and a chandelier on top."""
    g = g_(seed); lean = g.uniform(-.15, .15, 2); R.add('darkwood', tube([[x, y0, z], [x + lean[0] * .4, y0 + H * .5, z + lean[1] * .4], [x + lean[0], y0 + H, z + lean[1]]], [.19 * k, .13 * k, .06 * k], 9), .75, walk=False); B, T, F = [], [], []
    for t, (h, r, n) in enumerate(((.66, 1.7, 7), (.76, 2.15, 9), (.86, 1.85, 8), (.95, 1.15, 6))):
        for i in range(n):
            a = i / n * 6.283 + t * .5 + g.uniform(-.15, .15); q = r * k * g.uniform(.85, 1.1); y = y0 + H * h; c = np.array([x + lean[0] * h, y, z + lean[1] * h]); d = np.array([np.sin(a), 0, np.cos(a)]); p = curve([c, c + d * q * .5 + [0, .02 * q, 0], c + d * q * .88 + [0, .22 * q, 0], c + d * q + [0, .42 * q, 0]], 9); B.append(tube(p, np.linspace(.045, .022, 9) * k, 5)); b = ball(1., 1)
            for u, s in ((8, .34), (7, .24), (6, .17)): e = p[u]; T.append(M(b.v * [s * k, s * .62 * k, s * k], b.f).t(*(e + [0, .06 * k, 0]))); F.append(M(np.c_[b.v[:, 0] * s * .86 * k, np.maximum(b.v[:, 1], 0) * s * .60 * k + .015, b.v[:, 2] * s * .86 * k], b.f).t(*(e + [0, .075 * k, 0])))
    R.many('darkwood', B, [.75] * len(B), walk=False); R.many('bush', T, [.9] * len(T), walk=False); R.many('frost', F, [.95] * len(F), walk=False, cast=False)
def cure_chair(R, x, z, ry, n, tone=WOOL, made='folded', seed=0, at_=12):
    """A long wicker chair with arms wide enough for a book, a cup and an argument."""
    P = at(x, 0, z, ry); g = g_(seed); w = .66
    for s in (-1, 1):
        R.add('wood', P(tube(curve([[s * w / 2, .74, -.80], [s * w / 2, .40, -.34], [s * w / 2, .33, .10], [s * w / 2, .36, .84]], 14), .026, 8)), 1.15); R.add('wood', P(box(.12, .026, .74, .010), s * (w / 2 + .03), .60, -.14), 1.35); [R.add('wood', P(tube([[s * (w / 2 + .03), 0, a], [s * (w / 2 + .03), b, a]], .022, 8)), 1.1) for a, b in ((-.44, .60), (.18, .60), (.78, .35))]; R.add('wood', P(tube([[s * (w / 2 + .03), .20, -.44], [s * (w / 2 + .03), .20, .78]], .015, 6)), 1.)
    c = curve([[0, .98, -.96], [0, .72, -.78], [0, .42, -.34], [0, .36, .10], [0, .385, .86]], 40); u = np.linspace(-1, 1, 9); V = np.concatenate([np.c_[u * (w / 2 - .01), p[1] - .018 * (1 - u ** 2), np.full(9, p[2])] for p in c]); f = grid_f(9, 40); R.add('straw', P(M(V, orient(V, f, up(V) + [0, 0, .6]))), 1.05, two=True)
    V = np.concatenate([np.c_[u * (w / 2 - .05), p[1] + .060 * (1 - np.abs(u) ** 4) + .008 * np.sin(i * 1.3), np.full(9, p[2])] for i, p in enumerate(c[3:38])]); f = grid_f(9, 35); R.add('dye', P(M(V, orient(V, f, up(V) + [0, 0, .6]))), 5.85, two=True, walk=False); R.add('cloth', P(cushion(.46, .10, .26, 3.), 0, .90, -.77, 0, 57), 1.3, walk=False)
    if made == 'folded': [R.add('dye', P(box(.50 - .02 * i, .05, .34, .022), .01 * i, .455 + .048 * i, .48, g.uniform(-3, 3)), tone + (.10 if i == 1 else 0), walk=False) for i in range(2)]; R.add('frost', P(M(np.c_[b_ := plane(.44, .29, .05).v][:, :3], plane(.44, .29, .05).f), .01, .555, .48), 1.1, walk=False, cast=False)
    elif made == 'thrown':
        nu, nv = 18, 30; a, t = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(0, 1, nv)); q = c[(at_ + t.ravel() * (39 - at_)).astype(int)]; o = np.clip(np.abs(a.ravel()) * .50 - w / 2 + .02, 0, 1); V = np.c_[np.clip(a.ravel() * .50, -w / 2 - .02, w / 2 + .02) + np.sign(a.ravel()) * o * .15, q[:, 1] + .105 - o * 1.9 + .022 * np.sin(a.ravel() * 6 + t.ravel() * 9) * (o == 0), q[:, 2] + .03 * np.sin(a.ravel() * 4)]; f = grid_f(nu, nv); R.add('dye', P(M(V, orient(V, f, up(V) + np.c_[np.sign(V[:, 0]) * (o > 0) * 3, 0 * o, 0 * o]))), tone, two=True, walk=False)
    return P

def spyglass(R, x, z, ry):
    """The director's telescope. It has been pointing at the wall since the inauguration."""
    P = at(x, 0, z, ry); [R.add('wood', P(tube([[0, 1.10, 0], [np.sin(a) * .34, 0, np.cos(a) * .34]], [.016, .020], 7)), 1.2) for a in (.5, 2.6, 4.7)]; R.add('gold', P(lathe([(0, 1.08), (.045, 1.08), (.045, 1.14), (.018, 1.17), (0, 1.17)], 16)), 1.); Q = tilted(P, 0, 1.23, 0, rx=8)
    for r, a, b, m in ((.052, -.42, .10, 'gold'), (.042, .10, .34, 'leather'), (.032, .34, .52, 'gold')): R.add(m, Q(lathe([(0, a), (r, a), (r, b), (0, b)], 20).t(rx=90)), 1.1, walk=False)
    [R.add('gold', Q(lathe([(r, a), (r + .010, a), (r + .010, a + .03), (r, a + .03)], 20).t(rx=90)), 1.2, walk=False) for r, a in ((.052, -.42), (.052, .07), (.042, .31), (.032, .50))]; R.add('glass', Q(lathe([(0, .003), (.046, 0)], 20).t(rx=-90), 0, 0, -.424), 1., walk=False, cast=False)

@room(24, 22, 9.5)
def varanda(R):
    W, z0 = 9.6, -4.4; zr = -.72; yg = -.62; g = g_(77); props.rn = g_(78); GRN = MINT - .22; H = 6.6
    # ---- the house: warm windows below, dark ones above
    q = lambda x: x + W; lx = (-8.15, -5.7, -3.25, 3.25, 5.7, 8.15); put, _ = facade(R, (-W, z0), (W, z0), H, GRN, [gap(q(0), 1.7, 2.6)] + [(q(x) - .56, q(x) + .56, 1.05, 2.75) for x in lx] + [(q(x) - .5, q(x) + .5, 4.55, 5.95) for x in lx], tone=1.1)
    for x, l in zip(lx, (.55, .9, .7, 1., .6, .85)): opening(R, put, q(x), 1.05, 1.12, 1.7, GRN, l, open_=14)
    [opening(R, put, q(x), 4.55, 1., 1.4, GRN, .5 if x == 5.7 else 0, open_=40) for x in lx]; doorway(R, put, q(0), 'enfermaria', w=1.7, h=2.6, glass=True, double=True, mat='wood'); tiles(R, put, 0, 2 * W, H, .7, 3., 1.7)
    R.solid(-12, 12, 9, -11, z0)
    # ---- the gallery itself: old boards, turned posts, a wooden lace under the eaves
    L = 2 * W; dz = zr - z0; m = plane(L, dz + .2, .10); m.uv = None; R.add('planks', m, 1.02, z=z0 + dz / 2 + .1); R.add('wood', box(L, .14, .06, .008, s=.5), 1.2, y=-.13, z=zr + .22); R.add('stone', box(L, .55, .12, .01, s=.4), .95, y=-.68, z=zr + .12)
    y1, y2 = 3.55, 2.92; sl = np.degrees(np.arctan2(y1 - y2, dz + .5)); m = plane(L + .4, dz + .75, .16); m.uv = None; R.add('boiserie', m.t(rx=180).t(rx=sl), .95, y=(y1 + y2) / 2 + .02, z=z0 + dz / 2 + .28, walk=False); tiles(R, lambda m, a, y=0, o=0.: m.t(a - W, y, o + zr + .10), 0, L, y2 + .13, .55, dz + .1, .86)
    [R.add('wood', box(.09, .13, dz + .55, .01).t(rx=sl), 1.1, x=x, y=(y1 + y2) / 2 - .13, z=z0 + dz / 2 + .22, walk=False) for x in np.linspace(-W + .2, W - .2, 11)]
    px = [-9.4, -7.35, -5.3, -3.25, -1.2, 1.2, 3.25, 5.3, 7.35, 9.4]; R.add('dye', box(L, .16, .12, .012, s=.5), WHITE, y=2.66, z=zr, walk=False)
    for x in px: R.add('dye', lathe([(.085, 0), (.085, .16), (.055, .20), (.055, .30), (.070, .36), (.045, .46), (.052, 1.3), (.045, 2.12), (.068, 2.20), (.05, 2.26), (.075, 2.36), (.085, 2.40), (.085, 2.68)], 14), WHITE, x=x, z=zr); [R.add('dye', extrude([(0, 0), (.40, 0), (.40, -.04), (.20, -.09), (.09, -.22), (.05, -.42), (0, -.42)] if s > 0 else [(0, 0), (0, -.42), (-.05, -.42), (-.09, -.22), (-.20, -.09), (-.40, -.04), (-.40, 0)], .035), WHITE, x=x + s * .05, y=2.66, z=zr, walk=False) for s in (-1, 1) if abs(x + s) < 9.6]
    n = int(L / .19); R.many('dye', [extrude([(-.085, .16), (-.085, .02), (-.05, -.03), (0, -.10), (.05, -.03), (.085, .02), (.085, .16)], .022).t(-W + (i + .5) * L / n, 2.84, zr + .46) for i in range(n)], [WHITE] * n, walk=False)
    for a, b in zip(px[:-1], px[1:]): # the railing, and in the middle a little gate that is shut at night
        gate = a == -1.2; w = b - a - .16; c = (a + b) / 2; R.add('dye', box(w, .055, .09, .012, s=.4), WHITE, x=c, y=.90, z=zr); R.add('dye', box(w, .045, .05, .008, s=.4), WHITE, x=c, y=.12, z=zr); k = int(w / .125); R.many('dye', [box(.032, .76, .032, .004).t(a + .08 + (i + .5) * w / k, .15, zr) for i in range(k)], [WHITE] * k); m = plane(w, .07, .05); R.add('frost', m, 1.15, x=c, y=.958, z=zr, walk=False, cast=False)
        if gate: R.add('dye', box(.06, .90, .06, .008), WHITE, x=c, y=.06, z=zr + .01); R.add('iron', tube(curve([[-.09, .74, zr + .05], [0, .66, zr + .08], [.09, .74, zr + .05], [.05, .80, zr + .05], [-.05, .80, zr + .05]], 20), .010, 6, True), 1.3, walk=False); R.add('gold', box(.07, .08, .03, .008), 1., x=.0, y=.58, z=zr + .08, walk=False)
    for s in (-1, 1): # both ends are shut with a glazed screen against the wind
        E_ = at(s * (W - .06), 0, z0 + dz / 2, -90 * s); w = dz - .10; R.add('dye', E_(box(w, .92, .05, .008, s=.5)), WHITE); [R.add('dye', E_(frame(w / 3 - .10, .62, .04, .02), (i - 1) * w / 3, .47, .026), WHITE, walk=False) for i in range(3)]; [R.add('dye', E_(box(.06, 1.75, .06, .006), -w / 2 + w / 3 * i, .92, 0), WHITE, walk=False) for i in range(4)]; [R.add('dye', E_(box(w, .05, .06, .006), 0, yy_, 0), WHITE, walk=False) for yy_ in (1.78, 2.62)]; R.add('glass', E_(sheet(w, 1.7, .4), 0, 1.77, 0), 1., two=True, walk=False, cast=False); R.solid(s * (W - .06) - .04, s * (W - .06) + .04, 2.7, z0, zr)
    label(R, lambda m, a=0, b=0, c=0: m.t(-a, b, -c, 180).t(0, 0, zr - .035), 'geada', -.62, .56, .54, .232, .03); R.solid(-W, W, .95, zr - .05, zr + .05)
    # ---- who lies where: six long chairs, one of them turned towards something else
    cz = -3.18; num = lambda x, n: label(R, put, f'n{n}', q(x), 1.0 + 1.98, .17, .17)
    C = [(-8.35, 2, 'folded', 0), (-6.35, 3, 'folded', 2), (-4.05, 5, 'thrown', -3), (3.05, 7, 'folded', 3), (5.35, 8, 'thrown', 27), (7.75, 10, 'folded', -2)]
    for i, (x, n, made, ry) in enumerate(C):
        P = cure_chair(R, x, cz, ry, n, (WOOL, MINT, BRICK)[i % 3] if n != 8 else 5.05, made, i, 12 if n != 8 else 21); label(R, put, f'n{n}', q(x), 3.02, .19, .19)
        if n == 8: # the arms are worn pale; under the cushion, something that sees far
            [R.add('straw', P(box(.10, .004, .34, .001), s * .36, .626, -.06), 1.55, walk=False) for s in (-1, 1)]; R.node('binoculo', P0(P, .12, .56, -.36)); T_ = tilted(P, .12, .555, -.36, ry=34, rx=-28); [(R.add('ink', T_(lathe([(0, 0), (.024, 0), (.020, .05), (.015, .055), (.017, .085), (0, .085)], 16).t(rx=90), s * .027), 1.6, walk=False), R.add('gold', T_(lathe([(.0245, 0), (.0245, .008), (.018, .009)], 16).t(rx=90), s * .027), 1., walk=False)) for s in (-1, 1)]; R.add('gold', T_(box(.03, .012, .03, .003), 0, -.004, .035), 1., walk=False); R.end()
            R.spot('cadeira8', P0(P, .1, .5, -.2), P0(P, 1.02, 1.42, 1.12), P0(P, .04, .50, -.28), 42, [P0(P, .95, 0, .9)[0], P0(P, .95, 0, .9)[2]])
        if n == 10: [R.add('straw', P(blade(.16, .045, .5, .5, 6), .02 + .05 * j, .53 + .02 * j, -.05, 40 + 70 * j), 1.25, two=True, walk=False) for j in range(4)]; R.spot('cadeira10', P0(P, 0, .5, 0), P0(P, -.55, 1.40, 1.25), P0(P, .03, .48, .05), 40, [P0(P, -.6, 0, 1.45)[0], P0(P, -.6, 0, 1.45)[2]])
    # frozen coffee, frozen dominoes
    for x, z in ((-7.35, -3.35), (6.55, -3.5)): S = at(x, 0, z); R.add('straw', S(lathe([(.20, 0), (.16, .22), (.20, .50), (.22, .52), (0, .525)], 18)), 1.1); cup(R, x + .03, .53, z + .02)
    S = at(-5.2, 0, -2.45); R.add('wood', S(lathe([(0, .60), (.36, .60), (.36, .56), (0, .55)], 26)), 1.3); [R.add('wood', S(tube([[np.sin(a) * .10, .56, np.cos(a) * .10], [np.sin(a) * .26, 0, np.cos(a) * .26]], .018, 7)), 1.1) for a in (.4, 2.5, 4.6)]; [chair(R, -5.2 + a, -2.45 + b, r, 'straw') for a, b, r in ((-.72, .16, 100), (.10, -.78, 6))]
    a = np.array([(-.20, -.02, 90), (-.12, -.02, 90), (-.04, -.02, 90), (.045, -.005, 0), (.045, .07, 0), (.045, .15, 0), (-.03, .18, 90), (.19, .16, 20), (.21, .10, 35), (-.20, .20, -15)]); R.many('ivory', [S(box(.036, .012, .072, .003), x, .60, z, r) for x, z, r in a], [1.15] * len(a), walk=False); R.many('ink', [S(box(.030, .002, .003, .0005), x, .612, z, r) for x, z, r in a], walk=False); R.spot('domino', P0(S, 0, .6, 0), P0(S, .12, 1.36, .62), P0(S, 0, .6, .04), 36, [-4.95, -1.62])
    spyglass(R, -9.05, -2.35, 160); fr = -1.72; label(R, put, 'regras', q(1.55), 1.72, .52, .687); R.wspot('regras', put, q(1.55), 1.72, 1.35, 38); label(R, put, 'termometro', q(-1.45), 1.72, .15, .60); R.wspot('termometro', put, q(-1.45), 1.70, 1.05, 40); R.spots['termometro']['stand'] = [-1.45, z0 + 1.05]; R.spots['regras']['stand'] = [1.6, z0 + 1.35]
    for x in (-1.35, 1.35): lantern(R, put, q(x), 2.42, 1.5)
    for x in (-5.6, 5.6): globe_lamp(R, x, -2.2, 2.62, 3.32, .8, 1.5)
    # a stand of spare blankets and stone water bottles
    S = at(1.75, 0, -4.10); [R.add('wood', S(box(.04, .98, .34, .006), s * .42), 1.1) for s in (-1, 1)]; [R.add('wood', S(box(.86, .03, .34, .006), 0, y, 0), 1.25) for y in (.10, .50, .96)]; [R.add('dye', S(box(.70, .07, .28, .028), 0, y + .075 * i, 0), (WOOL, MINT, 5.05, BRICK)[(i + k) % 4], walk=False) for k, y in enumerate((.13, .53)) for i in range(4)]; [R.add('china', S(cushion(.13, .11, .22, 2.6), -.26 + .19 * i, 1.045, .0), 1.1, walk=False) for i in range(3)]
    for i, x in enumerate((-8.4, -6.9, -3.7, 4.3, 6.3, 8.4)): # geraniums dressed for the night
        p = at(x, 0, zr - .30); R.add('terracotta', p(lathe([(0, 0), (.10, 0), (.135, .20), (.15, .20), (.15, .24), (.12, .24), (.11, .21), (0, .21)], 20)), 1.1)
        if i % 3 == 1: [R.add('leaf', p(blade(.16, .05, .6, 1.2, 6), 0, .22, 0, a), .9, two=True, walk=False) for a in range(0, 360, 40)]; [R.add('petal', p(ball(.032, 1), .07 * np.sin(a), .36, .07 * np.cos(a)), .9, walk=False) for a in range(6)]
        else: e = np.linspace(0, 6.283, 19); V = np.concatenate([np.c_[np.sin(e) * r * (1 + .10 * np.cos(e * 6)), np.full(19, y), np.cos(e) * r * (1 + .10 * np.cos(e * 6))] for r, y in ((.135, .16), (.17, .27), (.15, .42), (.05, .56), (.075, .63))]); R.add('ivory', p(M(V, orient(V, grid_f(19, 5), V * [1, 0, 1] + 1e-6))), .92, two=True, walk=False); R.add('straw', p(tube(np.c_[np.sin(e) * .058, 0 * e + .555, np.cos(e) * .058], .008, 5, True)), 1., walk=False)
    icicles(R, [(x, y2 + .09, zr + .66 + g.uniform(-.02, .02)) for x in np.arange(-W, W, .13) if g.random() < .72], 5)
    # ---- the garden, white and without a single footprint
    m = plane(40, 13.4, .30); X, Z = m.v[:, 0], m.v[:, 2] + 6.2; m.v[:, 1] = yg + .05 * np.sin(X * .9 + Z * .6) + .04 * np.sin(X * 2.1 - Z * 1.3) + .22 * np.clip((np.abs(X) - 7) / 5, 0, 1) ** 2; m.uv = None; yy = lambda x, z: yg + .05 * np.sin(x * .9 + z * .6) + .04 * np.sin(x * 2.1 - z * 1.3) + .22 * np.clip((abs(x) - 7) / 5, 0, 1) ** 2; R.add('frost', M(np.c_[m.v[:, 0], m.v[:, 1], m.v[:, 2] + 6.2], m.f), 1.)
    [R.add('stone', box(2.1, .16, .34, .02), 1.2, y=yg + .04 + .15 * i, z=zr + 1.05 - .30 * i) for i in range(3)]; [R.add('frost', plane(2.06, .30, .1), 1.2, y=yg + .206 + .15 * i, z=zr + 1.05 - .30 * i, walk=False, cast=False) for i in range(3)]
    for i in range(9): z = 1.15 + i * .92; x = .35 * np.sin(i * .8); R.add('stone', M(lathe([(0, .05), (.36, .05), (.40, .0)], 9).v * [1, 1, .8], lathe([(0, .05), (.36, .05), (.40, .0)], 9).f), .8, x=x, y=yy(x, z) - .005, z=z, ry=i * 40)
    F = []
    for i in range(620):
        x, z = g.uniform(-11.6, 11.6), g.uniform(.2, 11.4)
        if abs(x) < 1.1 and z < 9.6: continue
        k = g.uniform(.6, 1.5); [F.append(blade(.17 * k, .013, .5, 1.6, 3).t(x + g.uniform(-.04, .04), yy(x, z) - .01, z + g.uniform(-.04, .04), g.uniform(0, 360))) for _ in range(4)]
    n0 = len(R.parts); R.many('frost', F, [g.uniform(1.05, 1.35) for _ in F], two=True, cast=False, walk=False)
    for p_ in R.parts[n0:]: p_['id'] = 255 # one white mass: a line round every blade would look like tracks
    for x, z, k in ((-3.1, .55, .55), (-4.6, .6, .62), (-6.4, .5, .5), (3.0, .6, .6), (4.5, .55, .5), (6.2, .6, .62), (8.3, .7, .7), (-8.4, .7, .7), (-10.4, 6.5, 1.1), (10.6, 3.2, 1.0)): b = ball(1., 3); d = 1 + .10 * np.sin(b.v[:, 0] * 9 + x) * np.sin(b.v[:, 1] * 8) * np.sin(b.v[:, 2] * 9 + z); v = b.v * d[:, None] * [k * 1.2, k * .8, k]; R.add('bush', M(v, b.f), .9, x=x, y=yy(x, z) + .25 * k, z=z); cp = v.copy(); cp[:, 1] = np.where(v[:, 1] > (.20 + .08 * np.sin(v[:, 0] / k * 5 + z) * np.cos(v[:, 2] / k * 4)) * k, v[:, 1] + .03, .06 * k); cp[:, [0, 2]] *= .97; R.add('frost', M(cp, b.f), 1.05, x=x, y=yy(x, z) + .25 * k, z=z, walk=False, cast=False)
    # washing day was yesterday: everything on the line has gone stiff
    a, b = np.array([-7.6, yg + 1.92, 4.7]), np.array([-2.3, yg + 1.92, 3.5]); d = b - a; ry = -np.degrees(np.arctan2(d[2], d[0])); ln = np.array([a + d * t - [0, .16 * 4 * t * (1 - t), 0] for t in np.linspace(0, 1, 30)]); R.add('ivory', tube(ln, .007, 5), .8, walk=False); [R.add('wood', tube([[p[0], yg - .1, p[2]], [p[0], p[1] + .12, p[2]]], .04, 8), 1.) for p in (a, b)]; [R.add('wood', tube([p - np.append(d[[0]], [0, d[2]]) * 0 + [0, .02, -.3], p + [0, .02, .3]], .025, 7), 1., walk=False) for p in (a, b)]
    for i, (t, kd, tn) in enumerate(((.13, 'shirt', .62), (.31, 'trousers', .62), (.51, 'shirt', 2.62), (.70, 'trousers', 2.62), (.87, 'shirt', 3.62))): p = a + d * t - [0, .16 * 4 * t * (1 - t) + .02, 0]; Q = lambda m, x=0, y=0, z=0, r=0, p=p: m.t(x, y, z).t(*p, ry=ry); pyjama(R, Q, kd, tn, seed=i); [R.add('wood', Q(box(.018, .09, .022, .003), s * .13, -.04, 0), 1.3, walk=False) for s in (-1, 1)]
    pyjama(R, lambda m: m.t(-1.95, yy(-1.95, 4.6) + .95, 4.6, 24), 'trousers', 3.62, seed=9); R.spot('varal', [-4.8, yg + 1.4, 4.1], [-3.4, 1.62, -.35], [-4.6, yg + 1.35, 4.1], 44, [-3.4, zr - .50])
    # the tap that brings the mountain's water, with the water still in the air
    S = at(3.6, yy(3.6, 3.9), 3.9); R.add('stone', S(lathe([(.95, 0), (.95, .10), (.80, .14), (.30, .18), (.22, .24), (.20, .62), (.30, .70), (.78, .84), (.86, .92), (.86, .98), (.78, .97), (.70, .90), (0, .86)], 34)), 1.15, two=True); R.add('stone', S(lathe([(.10, .86), (.08, 1.15), (.13, 1.28), (.36, 1.36), (.40, 1.42), (.34, 1.42), (0, 1.38)], 24)), 1.2, two=True); R.add('frost', S(lathe([(0, .935), (.77, .935)], 34)), 1.3, walk=False, cast=False); R.add('frost', S(lathe([(.06, 1.38), (.045, 1.62), (.075, 1.74), (.05, 1.80), (0, 1.86)], 12)), 1.4, walk=False)
    icicles(R, [P0(S, np.sin(a) * r, y, np.cos(a) * r) for r, y, n in ((.385, 1.40, 26), (.85, .93, 44)) for a in np.linspace(0, 6.28, n)], 8, .10, .42); R.spot('fonte', P0(S, 0, 1.1, 0), [3.2, 1.75, -.30], P0(S, 0, .95, 0), 38, [3.2, zr - .52])
    lp = at(-1.75, yy(-1.75, 6.9), 6.9); R.add('iron', lp(lathe([(.13, 0), (.13, .08), (.06, .16), (.04, .30), (.032, 2.5), (.05, 2.56), (0, 2.58)], 12)), 1.2); R.add('lamp', lp(lathe([(.09, 2.60), (.14, 2.92), (0, 2.92)], 6)), 1., cast=False, walk=False); R.add('iron', lp(lathe([(.19, 2.92), (.10, 3.06), (.02, 3.12), (0, 3.18)], 6)), 1.2, walk=False); R.light(*P0(lp, 0, 2.72, 0), 3.4, .12)
    # ---- wall, gate, pines
    zf = 10.6; [R.add('stone', box(b - a, .85, .36, .02, s=.5), .95, x=(a + b) / 2, y=yg, z=zf) or R.add('frost', plane(b - a, .40, .15), 1.15, x=(a + b) / 2, y=yg + .87, z=zf, walk=False, cast=False) for a, b in ((-19.5, -1.3), (1.3, 19.5))]
    for s in (-1, 1): R.add('stone', box(.52, 1.6, .52, .02), 1.05, x=s * 1.45, y=yg, z=zf); R.add('stone', ball(.24, 2), 1.2, x=s * 1.45, y=yg + 1.80, z=zf); R.many('iron', [tube([[s * (.10 + .15 * i), yg + .1, zf], [s * (.10 + .15 * i), yg + 1.25 + .035 * i, zf]], .012, 5) for i in range(8)], [1.2] * 8, walk=False); [R.add('iron', tube([[s * .06, yg + h, zf], [s * 1.2, yg + h, zf]], .016, 6), 1.2, walk=False) for h in (.22, 1.05)]
    for x, z, h, k, s in ((-9.2, 8.6, 8.4, 1.15, 1), (-12.3, 13.5, 9.6, 1.25, 2), (-5.6, 15.5, 8.2, 1.1, 3), (1.6, 17.5, 8.8, 1.1, 5), (10.9, 8.8, 7.6, 1.0, 7)): araucaria(R, x, z, -.9, h, k, s)
    # ---- the slope behind, where the spring is, and four stakes with red rags on them
    u, v = np.meshgrid(np.linspace(-24, 24, 78), np.linspace(10.8, 24, 26)); hh = lambda x, z: -1.0 + 3.3 * np.exp(-((x - 8.2) / 5.2) ** 2 - ((z - 19) / 4.6) ** 2) + 1.6 * np.exp(-((x + 9) / 7) ** 2 - ((z - 21) / 4) ** 2) + .10 * np.sin(x * 1.3) * np.sin(z * 1.1); V = np.c_[u.ravel(), hh(u, v).ravel(), v.ravel()]; R.add('frost', M(V, orient(V, grid_f(78, 26), up(V))), .80, walk=False)
    for x, z in ((5.6, 16.6), (7.6, 15.9), (10.4, 16.2), (8.9, 18.3)): y = hh(x, z); R.add('wood', tube([[x, y - .1, z], [x, y + 1.05, z]], .035, 6), 1.2, walk=False); R.add('dye', M([[0, 0, 0], [.52, -.10, .06], [0, -.34, 0]], [[0, 2, 1]]), 2.8, x=x, y=y + 1.03, z=z, two=True, walk=False)
    sx, sz = 8.0, 17.2; S = at(sx, hh(sx, sz) - .1, sz, 180); R.add('stone', S(box(1.1, 1.0, .8, .03)), 1.15, walk=False); R.add('roof', S(extrude([(-.75, 0), (.75, 0), (0, .55)], 1.05), 0, .98, 0), 1.1, walk=False); R.add('ink', S(sheet(.42, .55, .2), 0, .42, .41), 1., walk=False, cast=False); R.add('lamp', S(ball(.10, 1), .42, .78, .48), 1., walk=False, cast=False); R.light(*P0(S, .42, .78, .75), 1.5, .1)
    for i in range(26):
        x, z = g.uniform(-15, 15), g.uniform(12.4, 19)
        if 4 < x < 12 and z < 18: continue
        k = g.uniform(.5, 1.1); b = ball(1., 1); R.add('bush', M(b.v * [k * 1.2, k * .8, k], b.f), .75, x=x, y=hh(x, z) + .2, z=z, walk=False)
    # ---- the mountains, all round
    n = 84; a = np.linspace(-np.pi, np.pi, n); V = np.concatenate([np.c_[np.sin(a) * 30, np.full(n, y), np.cos(a) * 30 - 3] for y in (-7, 0, 8, 18, 30)]); R.add('night', M(V, orient(V, grid_f(n, 5), -V * [1, 0, 1])), 4., two=True, walk=False, cast=False); e = np.linspace(0, 1, 6); V = np.concatenate([np.c_[np.sin(a) * 30 * r, np.full(n, 30.), np.cos(a) * 30 * r - 3] for r in e]); R.add('night', M(V, orient(V, grid_f(n, 6), -up(V))), 4., two=True, walk=False, cast=False)
    R.wspot('serra', put, q(0), 1.6, 2.2, 60); R.spots['serra'] = dict(at=[2.5, 1.1, zr], eye=[1.95, 1.72, zr - .55], look=[5.6, 2.35, 12.], fov=58, stand=[1.7, zr - .50]); R.spot('geada', [0, .6, zr], [-.10, 1.75, zr - .75], [.25, -.55, 3.4], 58, [0, zr - .62])
    sign(R, put, 'placa_san', q(0), 5.15, 3.9, .4875, .16); R.inside = (0, -1.6); R.moon((-.46, -.66, -.80), 1.05); enamel(R)

# ---------- the linen room ----------
def stack(R, P, x, y, z, w, d, n, tone, g, mat='dye', ribbon=2.55, h=.036):
    """Folded cloth, one rounded edge to the front."""
    for i in range(n): R.add(mat, P(box(w * g.uniform(.96, 1.), h, d * g.uniform(.96, 1.), h * .42), x + g.uniform(-.006, .006), y + i * (h + .002), z + g.uniform(-.004, .006), g.uniform(-1.2, 1.2)), tone + (g.uniform(-.05, .05) if mat == 'dye' else 0), walk=False)
    if ribbon: t = n * (h + .002); R.add('dye', P(box(.022, t + .008, d + .014, .003), x, y - .002, z), ribbon, walk=False)
@room(6.6, 5.6, 3.6)
def rouparia(R):
    W, D = 3.3, 2.8; props.rn = g_(91); g = g_(17); R.shell('tile', beams=0, ctone=1.05); dq = 1.35; wq = 1.55
    B, Rt, F, L = R.walls([[], [(wq - .56, wq + .56, 1.18, 3.24)], [gap(dq, .98)], []], mat='plaster', dado=0, skirt=False, corn=False, tone=1.08); oil(R, F, 2 * W, [(dq - .62, dq + .62)]); oil(R, L, 2 * D, []); oil(R, Rt, 2 * D, [(wq - .68, wq + .68)]); oil(R, B, 2 * W, []); m = Rt(sheet(1.36, 1.10, .1), wq, .55, .006); m.uv = None; R.add('dye', m, MINT, walk=False, cast=False); tall(R, Rt, wq); R.moon((-1, -.75, .22), 1.5); doorway(R, F, dq, 'enfermaria', w=.98, mat='wood')
    # ---- the wall of linen
    bw, bh = 6.4, 2.95; Q = at(0, 0, -D + .28); nx, ny = 6, 6; cw = bw / nx; R.add('boiserie', Q(box(bw, bh, .03, .004), 0, 0, -.25), .7); [R.add('wood', Q(box(.045, bh, .52, .008), -bw / 2 + cw * i, 0, 0), 1.15) for i in range(nx + 1)]; ys = [.10, .60, 1.05, 1.50, 1.95, 2.40, bh]; [R.add('wood', Q(box(bw, .032, .52, .006, s=.4), 0, y - .032, 0), 1.25) for y in ys]; R.add('wood', Q(box(bw + .10, .10, .60, .014, s=.4), 0, bh, .02), 1.35); R.add('wood', Q(box(bw, .07, .50, .008, s=.4), 0, 0, 0), 1.)
    tags = {(0, 3): 'et_lencois', (1, 3): 'et_lencois', (2, 3): 'et_fronhas', (3, 3): 'et_p', (4, 3): 'et_m', (5, 3): 'et_g', (0, 1): 'et_cob', (1, 1): 'et_cob', (3, 1): 'et_toalhas', (5, 1): 'et_remendo'}
    for i in range(nx):
        for j in range(ny):
            x = -bw / 2 + cw * (i + .5); y = ys[j]; f = ys[j + 1] - y - .05
            if (i, j) in tags: R.add('ivory', Q(box(.30, .098, .008, .002), x, y - .066, .262), 1.1, walk=False); tex(R, lambda m, a, b, c: Q(m, a, b, c), tags[i, j], x, y - .017, .285, .089, .268)
            if (i, j) == (4, 4): cat_ = (x, y); continue
            if j <= 1: # wool, heavy, at the bottom
                [stack(R, Q, x + s * .245, y, .02, .44, .42, int(g.integers(3, 6)), (WOOL, MINT, 5.05, BRICK)[(i + j + (s > 0)) % 4], g, 'dye', 5.9, .066) for s in (-1, 1)]
            elif j == 3 and i >= 3: # pyjamas by size: the middle pile is the shortest
                [stack(R, Q, x + s * .245, y, .02, .40, .38, (7, 2, 6)[i - 3] - (s > 0), (.62, 3.62, 2.62)[i - 3], g, 'dye', 5.9, .040) for s in (-1, 1)]
            elif g.random() < .10: stack(R, Q, x - .2, y, .02, .44, .42, 3, 1.25, g, 'cloth')
            else: [stack(R, Q, x + s * .245, y, .02, .44, .42, int(np.clip(g.integers(4, 9), 2, f // .038)), 1.2 + g.uniform(-.06, .1), g, 'cloth', (2.55, .55, 3.5)[(i + j) % 3]) for s in (-1, 1)]
    cat(R, *P0(Q, cat_[0], 0, .06)[[0, 2]], 24, cat_[1]) ; R.spot('gatinho', P0(Q, cat_[0], cat_[1] + .2, .1), P0(Q, cat_[0] - .25, cat_[1] + .25, 1.5), P0(Q, cat_[0], cat_[1] + .20, .05), 34, [cat_[0] - .2, -D + 1.7]); R.wspot('prateleiras', B, W + 1.6, 1.75, 1.75, 50); R.spots['prateleiras']['stand'] = [1.55, -D + 1.55]
    lx = -1.75; lad = tilted(at(lx, 0, -D + .92), rx=-9); [R.add('wood', lad(box(.05, 2.95, .07, .008), s * .24), 1.2) for s in (-1, 1)]; [R.add('wood', lad(tube([[-.24, y, 0], [.24, y, 0]], .017, 8)), 1.3, walk=False) for y in np.arange(.28, 2.8, .30)]; R.add('metal', tube([[-W + .1, 2.86, -D + .60], [W - .1, 2.86, -D + .60]], .014, 8), 1.2, walk=False)
    # ---- the pigeonholes: what each one was wearing when he came in
    pw, ph = 3.3, 1.72; C = at(-W + .20, .62, .75, 90); R.add('wood', at(-W + .20, 0, .75, 90)(box(pw, .62, .38, .010)), 1.05); R.add('wood', C(box(pw, ph, .03, .004), 0, 0, -.17), .8); cx = lambda i: -pw / 2 + pw / 5 * (i + .5); [R.add('wood', C(box(.035, ph, .38, .006), -pw / 2 + pw / 5 * i, 0, 0), 1.15) for i in range(6)]; [R.add('wood', C(box(pw, .034, .38, .006), 0, y, 0), 1.25) for y in (0, .86, ph)]; [R.add('wood', at(-W + .20, 0, .75, 90)(frame(.98, .46, .05, .022), a, .32, .192), 1.3, walk=False) for a in (-1.08, 0, 1.08)]
    def shoes(P, tn=1., lie=False):
        for s in (-1, 1): prof = [(0, 0), (.042, .005), (.045, .04), (.036, .075), (0, .085)]; m = lathe(prof, 14); v = m.v * [1, 1, 2.6]; v[:, 1] *= np.where(v[:, 2] > 0, 1 - 3.6 * np.clip(v[:, 2], 0, .12), 1.12); R.add('leather', P(M(v, m.f), s * .06, 0, .02, s * 5), tn, walk=False); R.add('ink', P(box(.085, .012, .235, .005), s * .06, -.002, .02, s * 5), 1., walk=False)
    def hat_(P, tone, mat='dye', band=6.1): h = lathe([(.150, .0), (.155, .006), (.088, .012), (.086, .080), (.064, .104), (0, .092)], 24); R.add(mat, P(M(h.v * [.9, 1, 1.05], h.f)), tone, two=True, walk=False); R.add('dye', P(lathe([(.0895, .014), (.0885, .034)], 24)), band, two=True, walk=False)
    for i in range(10):
        X, Y = cx(i % 5), (.886 if i < 5 else .034); S = lambda m, a=0, b=0, c=0, r=0, X=X, Y=Y: C(m, X + a, Y + b, c, r); n = i + 1; label(R, C, f'n{n}', X, (ph if i < 5 else .86) + .017, .066, .066, .205)
        if n in (1, 4, 6): continue
        if n == 9: # a clerk's jacket, folded by its owner: the cuffs have ink, the sleeves have covers
            for k, (t_, w_) in enumerate(((6.30, .44), (6.42, .43), (6.30, .42))): R.add('dye', S(box(w_, .055, .26, .022), 0, .055 * k, .0, 1.5 * k), t_, walk=False)
            [R.add('ink', S(box(.085, .022, .24, .009), s * .115, .168, .0, s * 4), 1.7, walk=False) for s in (-1, 1)]; [R.add('ivory', S(box(.080, .018, .022, .004), s * .125, .170, .126, s * 4), 1., walk=False) for s in (-1, 1)]; R.add('cake', S(tube([[-.05, .176, .09], [.05, .176, .12]], .0045, 6)), 1.1, walk=False); R.node('tex_carta_dir', P0(S, 0, .20, 0)); R.add('tex', S(plane(.16, .21, .03), .01, .196, -.01, 96), 1., walk=False, cast=False); R.end(); R.node('chapeu9', P0(S, 0, .20, -.10)); n0 = len(R.parts); hat_(lambda m: S(m, .0, .200, -.03, 10), 7.30, band=.35); [q.update(cast=False) for q in R.parts[n0:]]; R.end()
            continue
        if n == 8: # 1946: nobody has touched it since
            stack(R, S, 0, 0, 0, .44, .26, 3, 7.35, g, 'dye', None, .055); hat_(lambda m: S(m, .02, .17, 0, -14), 7.45, band=7.1); [R.add('lace', S(M(V_ := np.array([[.31 * s_, .80, .16], [.31 * s_, .52, .16], [.06 * s_, .80, .15]]), orient(V_, np.array([[0, 1, 2]]), fwd(V_)))), 1., two=True, walk=False, cast=False) for s_ in (-1, 1)]; continue
        tn = (0, 3.42, 6.66, 0, .40, 0, 2.38, 0, 0, 6.55)[i]; stack(R, S, 0, 0, 0, .44, .26, 2 + i % 3, tn, g, 'dye', None, .055); y_ = (2 + i % 3) * .057
        if i % 2: shoes(lambda m, a=0, b=0, c=0, r=0: S(m, a, y_ + b + .004, c, r), .9 + .1 * i)
        else: hat_(lambda m: S(m, 0, y_ + .004, 0, 20 * i), (0, 0, 6.72, 0, 6.45, 0, 7.2)[i], 'straw' if i == 2 else 'dye')
        if n == 10: hat_(lambda m: S(m, -.05, y_ + .10, 0, 9), 6.50, band=2.3)
    R.spot('escaninhos', P0(C, 0, .9, .2), P0(C, .10, 1.10, 2.75), P0(C, 0, .80, 0), 56, [-W + 2.1, .75]); R.spot('escaninho9', P0(C, cx(3), .25, .1), P0(C, cx(3) - .10, .62, 1.25), P0(C, cx(3), .24, .0), 34, [-W + 1.45, .75 - cx(3)]); R.spot('escaninho8', P0(C, cx(2), .25, .1), P0(C, cx(2) + .10, .62, 1.25), P0(C, cx(2), .26, .0), 34, [-W + 1.45, .75 - cx(2)])
    # ---- the ironing table in the middle: a sheet half folded, the list, the string
    tx, tz = .62, .10; T = at(tx, 0, tz); [R.add('wood', T(box(.08, .80, .08, .010), sx * .92, 0, sz * .36), 1.1) for sx in (-1, 1) for sz in (-1, 1)]; R.add('wood', T(box(1.90, .10, .78, .010), 0, .70, 0), 1.15); R.add('wood', T(box(2.06, .035, .92, .010), 0, .80, 0), 1.3); R.add('cloth', T(cushion(1.30, .040, .90, 10, 26), -.36, .846, 0), 1.15, walk=False); y = .868
    nu, nv = 30, 26; u, v = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(0, 1, nv)); zz = -.34 + v * 1.12; ov = np.clip(zz - .47, 0, 1); V = np.c_[(u * .46 - .44).ravel(), (y + .006 + .006 * np.sin(u * 7 + v * 9) * (ov == 0) - ov).ravel(), (np.minimum(zz, .475) + .018 * np.sin(u * 13) * (ov > 0) * np.clip(ov * 6, 0, 1) + (ov > 0) * .012).ravel()]; R.add('cloth', T(M(V, orient(V, grid_f(nu, nv), up(V) + np.c_[0 * ov.ravel(), 0 * ov.ravel(), 4. * (ov.ravel() > 0)]))), 1.32, two=True, walk=False); [R.add('dye', T(box(.90, .003, .012, .001), -.44, y + .010, -.30 + .03 * k), 2.5, walk=False) for k in range(2)]
    I_ = tilted(T, -.70, y + .012, .08, ry=60); base_ = [(-.055, -.10), (.055, -.10), (.060, 0), (.040, .09), (0, .135), (-.040, .09), (-.060, 0)]; R.add('iron', I_(extrude([(a, -b) for a, b in base_], .075).t(rx=-90, y=.045)), 1.4, walk=False); R.add('gold', I_(extrude([(a * .93, -b * .93) for a, b in base_], .018).t(rx=-90, y=.092)), 1., walk=False); R.add('lamp', I_(box(.012, .02, .10, .002), .0615, .03, -.02), .9, walk=False, cast=False); [R.add('iron', I_(tube([[0, .10, z_], [0, .16, z_]], .007, 6)), 1.3, walk=False) for z_ in (-.07, .06)]; R.add('wood', I_(tube([[0, .165, -.09], [0, .168, .08]], [.014, .016], 9)), 1.3, walk=False)
    K = tilted(T, .52, .836, .06, ry=-6); R.add('leather', K(box(.58, .018, .41, .004)), 1.1, walk=False); R.add('ivory', K(box(.55, .014, .385, .003), 0, .016, 0), 1.1, walk=False); flat(R, K, 'rol_san', 0, .0325, 0, .54, .371); R.add('cake', K(tube([[.18, .040, .13], [.31, .044, .06]], .0045, 6)), 1.1, walk=False); R.spot('rol', P0(K, 0, .03, 0), P0(K, 0, .74, .20), P0(K, 0, .03, .0), 38, [tx + .50, tz + .98])
    # the ball of string every bundle is tied with, and the scissors that cut the last piece
    S = at(tx + .88, .836, tz + .30); t = np.linspace(0, 1, 420); a1 = t * 6.283 * 17; a2 = t * 6.283 * 3.2; v = np.c_[np.cos(a1), np.sin(a1) * np.cos(a2), np.sin(a1) * np.sin(a2)] * .052; R.add('straw', S(ball(.050, 2), 0, .052, 0), 1., walk=False); R.add('straw', S(tube(v, .0042, 5), 0, .052, 0), 1.35, walk=False); R.add('straw', S(tube(curve([[.03, .01, .04], [-.04, .005, .10], [-.13, .005, .06], [-.20, .005, .10]], 20), .0036, 5)), 1.35, walk=False)
    X_ = at(tx + .66, .838, tz + .36, 60); [R.add('metal', X_(tube(np.array([[0, .004, 0], [s * .012, .004, .11]]), [.006, .002], 5)), 1.3, walk=False) for s in (-1, 1)]; [R.add('iron', X_(tube(np.c_[np.cos(e_ := np.linspace(0, 6.283, 15)) * .020 + s * .024, 0 * e_ + .004, np.sin(e_) * .026 - .055], .004, 5, True)), 1.3, walk=False) for s in (-1, 1)]; R.spot('barbante', P0(S, 0, .05, 0), P0(S, .10, .50, .50), P0(S, -.07, .03, .03), 34, [tx + 1.0, tz + 1.0])
    # ---- by the window, the machine that embroiders somebody else's initials
    S = at(W - .36, 0, .62, -90); R.add('wood', S(box(1.02, .035, .48, .008), 0, .74, 0), 1.35); R.add('wood', S(box(.98, .10, .44, .008), 0, .64, 0), 1.1)
    for s in (-1, 1): R.add('iron', S(tube(curve([[s * .42, .64, -.17], [s * .36, .38, -.06], [s * .43, .14, -.18], [s * .44, .0, -.21]], 14), .013, 6)), 1.2); R.add('iron', S(tube(curve([[s * .42, .64, .17], [s * .36, .38, .06], [s * .43, .14, .18], [s * .44, .0, .21]], 14), .013, 6)), 1.2); R.add('iron', S(tube([[s * .39, .36, -.06], [s * .39, .36, .06]], .011, 6)), 1.2)
    R.add('iron', S(tube([[-.40, .20, 0], [.40, .20, 0]], .012, 6)), 1.2); R.add('iron', S(box(.34, .016, .24, .004).t(rx=-10), 0, .10, .02), 1.3); wh = np.linspace(0, 6.283, 25); R.add('iron', S(tube(np.c_[0 * wh + .30, .38 + np.sin(wh) * .15, np.cos(wh) * .15], .010, 6, True)), 1.3, walk=False)
    M_ = tilted(S, -.02, .775, -.04); R.add('ink', M_(box(.36, .022, .15, .008)), 1.5, walk=False); R.add('ink', M_(tube(curve([[.15, .02, 0], [.15, .17, 0], [.13, .225, 0], [.06, .235, 0], [-.12, .225, 0], [-.155, .20, 0]], 22), np.r_[np.linspace(.040, .032, 10), np.linspace(.032, .034, 12)], 12)), 1.5, walk=False); R.add('metal', M_(tube([[-.150, .20, 0], [-.150, .035, 0]], .007, 7)), 1.3, walk=False); R.add('metal', M_(lathe([(0, 0), (.062, 0), (.066, .008), (.062, .022), (0, .022)], 24).t(rz=-90), .185, .175, 0), 1.2, walk=False); R.add('gold', M_(tube([[-.08, .185, .031], [.10, .185, .031]], .003, 4)), 1.2, walk=False); [R.add('dye', M_(lathe([(.012, 0), (.012, .04), (0, .04)], 12), a, .262, 0), t_, walk=False) for a, t_ in ((-.02, 2.6), (.05, .6))]
    flat(R, S, 'bordado', -.22, .800, .10, .20, .15, 6); st_ = plane(.34, .44, .04); st_.v[:, 1] = .012 - np.clip(st_.v[:, 2] - .175, 0, 1) * 1.6; st_.v[:, 2] = np.minimum(st_.v[:, 2], .19); st_.uv = None; R.add('cloth', S(st_, -.22, .782, .10, 6), 1.3, two=True, walk=False); chair(R, W - 1.02, .62, 90, 'straw'); tex(R, Rt, 'conta_linha', D + .92 + .22, 1.70, .25, .327, .014, 2); R.add('gold', Rt(ball(.009, 1), D + 1.14, 1.845, .02), 1., walk=False); R.spot('costura', P0(S, -.1, .85, .05), P0(S, -.42, 1.36, .85), P0(S, -.12, .86, .0), 40, [W - 1.15, -.18]); R.wspot('conta', Rt, D + 1.14, 1.70, .95, 34); R.spots['conta']['stand'] = [W - .95, 1.45]
    rail = lambda y: R.add('metal', Rt(tube([[0, 0, .07], [.70, 0, .07]], .009, 7), 4.45, y), 1.2, walk=False)
    for k, y_ in enumerate((1.62, 1.12)): rail(y_); nu, nv = 14, 12; u, v = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(0, 1, nv)); V = np.c_[(u * .25).ravel(), (-v * .40).ravel(), (.084 + .007 * np.sin(u * 9 + k) * v).ravel()]; R.add('cloth', Rt(M(V, orient(V, grid_f(nu, nv), fwd(V))), 4.80, y_), 1.3, two=True, walk=False); tex(R, Rt, 'bordado', 4.80, y_ - .27, .17, .1275, .100)
    # ---- how to fold a sheet, and the basket where the week ends up
    label(R, F, 'dobra', 3.55, 1.88, .98, .713); R.wspot('dobra', F, 3.55, 1.86, 1.5, 40); R.spots['dobra']['stand'] = [W - 3.55, D - 1.25]
    bx, bz = -.95, D - .52; S = at(bx, 0, bz); R.add('straw', S(lathe([(0, .02), (.30, .02), (.37, .58), (.40, .60), (.38, .63), (.34, .60), (.27, .06)], 30)), 1.05, two=True); [R.add('straw', S(tube(curve([[s * .37, .50, -.08], [s * .47, .54, 0], [s * .37, .50, .08]], 10), .014, 6)), 1.2, walk=False) for s in (-1, 1)]
    for i in range(9): a = i * 2.4; r = .16 if i else 0; b = cushion(.30, .15, .24, 2.4, 14); R.add('dye' if i % 3 else 'cloth', S(b, np.sin(a) * r, .52 + .05 * (i % 3), np.cos(a) * r, a * 57, 12), ((1.25, .62, 5.95)[i % 3]) if i % 3 else 1.25, walk=False)
    for k, (a, tn, ln) in enumerate(((25, .62, .30), (150, 2.62, .40), (265, 3.62, .36))): # three sleeves over the edge: short, long, in between
        for j in range(5): x0 = -.07 + .028 * j; e = np.linspace(0, 1, 12); z_ = np.where(e < .3, .26 + e / .3 * .15, .415); y_ = np.where(e < .3, .63 + .02 * np.sin(e / .3 * 3.14), .63 - (e - .3) / .7 * ln); V = np.concatenate([np.c_[np.full(12, x0 + d_), y_, z_] for d_ in (0, .028)]); f = grid_f(12, 2); R.add('dye', S(M(V, orient(V, f, np.tile([0, .6, 1.], (24, 1)))), 0, 0, 0, a), tn if j % 2 else 5.95, two=True, walk=False)
    R.spot('cesto', [bx, .6, bz], [bx + .15, 1.45, bz - 1.15], [bx, .48, bz], 40, [bx + .15, bz - 1.10])
    S = at(-W + .45, 0, -1.42); R.add('iron', S(lathe([(0, .10), (.19, .10), (.22, .14), (.20, .52), (.24, .56), (.24, .60), (0, .61)], 22)), 1.2); [R.add('iron', S(tube([[np.sin(a) * .15, .12, np.cos(a) * .15], [np.sin(a) * .21, 0, np.cos(a) * .21]], .016, 6)), 1.2) for a in (.5, 2.6, 4.7)]; R.add('iron', S(box(.14, .12, .02, .006), .0, .22, .205), 1.5, walk=False); R.many('lamp', [S(box(.016, .07, .006, .002), -.04 + .027 * i, .245, .217) for i in range(4)], [.9] * 4, walk=False, cast=False); R.light(-W + .75, .45, -1.05, .5, .1)
    for a in (-60, 70): J = tilted(S, np.sin(np.radians(a)) * .10, .612, np.cos(np.radians(a)) * .10, ry=a); R.add('iron', J(extrude([(p * .8, -q_ * .8) for p, q_ in base_], .05).t(rx=-90, y=.025)), 1.45, walk=False); R.add('wood', J(tube([[0, .115, -.06], [0, .117, .05]], .013, 8)), 1.3, walk=False); [R.add('iron', J(tube([[0, .05, z_], [0, .112, z_]], .006, 5)), 1.3, walk=False) for z_ in (-.05, .04)]
    R.add('iron', tube(curve([[-W + .45, .60, -1.50], [-W + .45, 1.7, -1.50], [-W + .40, 2.4, -1.50], [-W + .02, 2.55, -1.50]], 20), .055, 10), 1.1, walk=False)
    # ---- the airer on its pulleys, sheets drying near the ceiling
    for z in (.55, 1.05, 1.55): R.add('wood', tube([[-1.75, 3.02, z], [1.25, 3.02, z]], .018, 8), 1.2, walk=False)
    [R.add('wood', box(.05, .05, 1.2, .008), 1.2, x=x, y=2.98, z=1.05, walk=False) for x in (-1.75, 1.25)]; [R.add('straw', tube([[x, 3.02, 1.05], [x, 3.6, 1.05]], .006, 5), 1.2, walk=False) for x in (-1.75, 1.25)]
    for z, x0, x1, tn in ((.55, -1.6, -.1, 1.25), (1.05, -.7, 1.1, 1.3), (1.55, -1.55, .2, 1.25)): nu = int((x1 - x0) / .05); u, v = np.meshgrid(np.linspace(x0, x1, nu), np.linspace(-1, 1, 21)); V = np.c_[u.ravel(), (3.045 - np.abs(v) * .62 + .010 * np.sin(u * 3)).ravel(), (z + np.sign(v) * np.minimum(np.abs(v) * .4, .022) + .012 * np.sin(u * 8 + v) * np.abs(v)).ravel()]; R.add('cloth', M(V, orient(V, grid_f(nu, 21), np.c_[0 * u.ravel(), 1 - np.abs(v.ravel()), 3 * v.ravel()])), tn, two=True, walk=False)
    globe_lamp(R, .5, -.55, 2.62, 3.6, .75, 4.6); radiator(R, W - .15, -1.85, -90, 9) ; enamel(R)
