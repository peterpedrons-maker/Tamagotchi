"""Two places that exist only in the scenes between chapters: the cell of whoever was arrested by mistake, and the yard of a school at dawn."""
import numpy as np
from kit import *
import props
from props import *
from doors import doorway, gap
from rooms import room
from ward import P0
from hotel import facade, opening, tiles, sign, lantern
from garden import bench
from train import tex, flat, g_
from cargo import crate

@room(3.6, 5.6, 2.9)
def cela(R):
    W, D = 1.8, 2.8; props.rn = g_(171); g = g_(172); R.shell('stone', tone=.95, ctone=.62); wq = 2.45
    B, Rt, F, L = R.walls([[(wq - .42, wq + .42, 1.72, 2.36)], [], [], []], mat='plaster', dado=0, skirt=False, corn=False, tone=.90)
    for put, l in ((B, 2 * W), (Rt, 2 * D), (F, 2 * W), (L, 2 * D)): m = put(sheet(l, 1.18, .12), l / 2, .59, .006); m.uv = None; R.add('dye', m, 4.30, walk=False, cast=False); R.add('dye', put(box(l, .030, .010, .002, s=.4), l / 2, 1.18, .004), 4.12, walk=False)
    # one window, too high to be of any use, with five bars and the moon in it
    R.add('night', B(sheet(.96, .74, .2), wq, 2.04, -.30), .55, cast=False, walk=False); [R.add('iron', B(tube([[a, 1.70, -.10], [a, 2.38, -.10]], .013, 8), wq, 0), 1.1, walk=False) for a in np.linspace(-.30, .30, 5)]
    R.add('stone', B(box(1.0, .07, .20, .012), wq, 1.66, -.02), 1.1, walk=False); d = (-.20, -.62, 1); R.moon(d, 2.4); R.light(.10, 2.1, -1.75, 1.15, .30, 'cool'); beam(R, wq - W, 1.74, .80, .60, -D + .02, d, 2.7, 1.15)
    # the plank: two chains, a blanket nobody unfolded
    R.add('wood', box(2.55, .055, .56, .010, s=.3), .95, x=-.42, y=.415, z=-D + .30); R.add('iron', box(2.55, .05, .025, .004), 1., x=-.42, y=.410, z=-D + .585, walk=False)
    for x in (-1.45, .72):
        t = np.linspace(0, 1, 13); [R.add('iron', M(lathe([(.012, -.004), (.017, 0), (.012, .004)], 10).v * [1, 1, 1.5], lathe([(.012, -.004), (.017, 0), (.012, .004)], 10).f), 1.1, x=x, y=.47 + .66 * a, z=-D + .56 - .54 * a, rx=40, rz=90 * (i % 2), walk=False) for i, a in enumerate(t)]; R.add('iron', B(box(.09, .09, .02, .004), x + W, 1.09, .01), 1., walk=False)
    [R.add('dye', cushion(.44 - .02 * i, .06, .36, 3.), (6.42, 6.34)[i], x=-1.38, y=.500 + .055 * i, z=-D + .29, ry=3 * i, walk=False) for i in range(2)]
    # tallies of the one before: he got to eleven, and stopped to think
    for k in range(3):
        for i in range(5 if k < 2 else 1): m = box(.006, .10, .003, .001) if i < 4 else box(.006, .16, .003, .001).t(rz=62); R.add('ivory', L(m, 3.55 + k * .17 + i * .024 if i < 4 else 3.655 + k * .17, 1.36 if i < 4 else 1.375, .004), .95, walk=False, cast=False)
    # a bucket, a mug on the floor
    R.add('metal', lathe([(0, .004), (.105, .004), (.14, .27), (.146, .275), (.150, .27), (.112, 0)], 26), .8, x=1.42, z=-D + .32, two=True); a = np.linspace(0, np.pi, 14); R.add('iron', tube(np.c_[np.cos(a) * .145, .27 - np.sin(a) * .10, np.sin(a) * .08], .005, 5), 1.2, x=1.42, z=-D + .32, walk=False)
    R.add('dye', lathe([(0, .004), (.036, .004), (.038, .08), (.042, .082), (.040, 0)], 20), 6.86, x=-1.45, z=-1.62, two=True, walk=False)
    # the bars, and a door of bars that is shut
    zb = -.55; xs = np.linspace(-W + .12, W - .12, 17); R.many('iron', [tube([[x, 0, zb], [x, 2.9, zb]], .0125, 8) for x in xs], [1.] * len(xs)); [R.add('iron', box(2 * W, .05, .026, .004, s=.4), 1.1, y=y, z=zb, walk=False) for y in (.12, 1.06, 2.24)]
    for x in (.12, 1.22): R.add('iron', box(.045, 2.2, .045, .006, s=.4), 1.2, x=x, y=.06, z=zb + .01)
    R.add('iron', box(.14, .20, .05, .008), 1.35, x=.21, y=.98, z=zb + .03, walk=False); R.add('gold', lathe([(0, 0), (.016, 0), (.016, .008), (0, .010)], 12).t(rx=90), .9, x=.21, y=1.09, z=zb + .056, walk=False)
    # the corridor: a lamp under a tin shade
    R.add('iron', tube([[-.7, 2.9, 1.2], [-.7, 2.42, 1.2]], .007, 6), 1., walk=False); R.add('dye', lathe([(.03, 2.46), (.05, 2.42), (.20, 2.33), (.19, 2.325), (.05, 2.41)], 26), 3.30, x=-.7, z=1.2, walk=False, two=True, cast=False); R.add('lamp', ball(.05, 2), 1., x=-.7, y=2.33, z=1.2, cast=False, walk=False); R.light(-.7, 2.2, 1.2, 2.6, .10)

@room(30, 24, 9.5)
def patio(R):
    z0 = -6.2; w = 17.; H = 7.0; COL = 3.46; props.rn = g_(191); g = g_(192); q = lambda x: x + w / 2
    m = plane(30, 22, .16); m.uv = None; R.add('stone', m, 1.0)
    dn = (-6.9, -4.7, -2.5, 2.5, 4.7, 6.9); put, _ = facade(R, (-w / 2, z0), (w / 2, z0), H, COL, [gap(q(0), 1.8, 2.8)] + [(q(x) - .60, q(x) + .60, 1.15, 2.95) for x in dn] + [(q(x) - .55, q(x) + .55, 4.35, 5.95) for x in (*dn, 0)], tone=1.14)
    for x in dn: opening(R, put, q(x), 1.15, 1.2, 1.8, COL, 0, open_=9)
    for x in (*dn, 0): opening(R, put, q(x), 4.35, 1.1, 1.6, COL, .55 if x == 4.7 else 0, open_=22 + x * 2)
    opening(R, put, q(0), 0, 1.8, 2.8, COL, door=True); doorway(R, put, q(0), 'escola', w=1.8, h=2.8, glass=False, double=True, mat='wood', shut=True); tiles(R, put, 0, w, H, .85, 3.4, 1.9); sign(R, put, 'pl_colegio', q(0), 3.86, 3.2, .52, .16)
    for i in range(3): R.add('stone', put(box(3.6 - i * .5, .12, 1.7 - i * .45, .02, s=.4), q(0), i * .12, .85 - i * .225), 1.12)
    for x in (-1.45, 1.45): lantern(R, put, q(x), 2.75, 2.4)
    R.add('stone', put(box(w, .12, .12, .012, s=.6), w / 2, 3.42, .06), 1.2, walk=False); R.moon((-.42, -.72, -.62), .85)
    # the bell of every day, with its rope
    x = q(-3.6); R.add('iron', put(tube(curve([[0, 0, .01], [0, .12, .14], [0, .06, .30]], 9), .014, 7), x, 2.72), 1.2, walk=False); R.add('gold', put(lathe([(.014, .20), (.06, .195), (.085, .12), (.10, .035), (.14, 0), (.13, 0), (.085, .06)], 28), x, 2.52, .30), 1., walk=False, two=True); R.add('ivory', put(tube([[0, 0, 0], [.01, -.55, 0], [0, -1.1, 0]], .008, 6), x, 2.55, .30), .95, walk=False)
    # hopscotch, with the stone still on number one
    A = at(-2.5, 0, -1.9, 14); st = lambda x0, z0_, x1, z1: R.add('ivory', A(tube(np.c_[np.linspace(x0, x1, 7) + g.normal(0, .006, 7), np.full(7, .003), np.linspace(z0_, z1, 7) + g.normal(0, .006, 7)], .011, 4)), 1.25, walk=False, cast=False); K = .42
    for i, (cx, n) in enumerate(((0, 1), (0, 1), (0, 2), (0, 1), (0, 2), (0, 1))):
        z1 = 1.3 - i * K; [(st(x - K / 2, z1, x - K / 2, z1 - K), st(x + K / 2, z1, x + K / 2, z1 - K), st(x - K / 2, z1 - K, x + K / 2, z1 - K), st(x - K / 2, z1, x + K / 2, z1)) for x in ((0,) if n == 1 else (-K / 2, K / 2))]
    a = np.linspace(0, np.pi, 18); R.add('ivory', A(tube(np.c_[np.cos(a) * .46, np.full(18, .003), 1.3 - 6 * K - np.sin(a) * .50], .011, 4)), 1.25, walk=False, cast=False); st(-.46, 1.3 - 6 * K, .46, 1.3 - 6 * K); R.add('stone', A(cushion(.07, .025, .06, 2.6, 10), .03, .014, 1.08), 1.6, walk=False)
    # the tree and its swing
    tx, tz = -6.6, -2.2; R.add('darkwood', tube(curve([[tx, 0, tz], [tx + .1, 1.4, tz], [tx + .02, 2.9, tz + .1], [tx + .3, 4.2, tz + .1]], 16), np.linspace(.27, .13, 16), 11), .95); R.add('darkwood', tube(curve([[tx, 2.75, tz + .05], [tx + 1.0, 3.35, tz + .2], [tx + 2.6, 3.62, tz + .35]], 12), np.linspace(.13, .055, 12), 9), .95)
    for i in range(20): a = i * 2.4; r = .5 + 1.35 * np.sqrt((i + .5) / 20); R.add('bush', ball(g.uniform(.62, .95), 2), g.uniform(.8, 1.1), x=tx + .5 + np.cos(a) * r * 1.35, y=4.5 + g.uniform(-.35, .95), z=tz + .1 + np.sin(a) * r, walk=False)
    R.node('balanco', (tx + 1.9, 3.48, tz + .28)); [R.add('ivory', tube([[tx + 1.9 + s, 3.48, tz + .28], [tx + 1.9 + s, .56, tz + .28]], .009, 5), .8, walk=False) for s in (-.23, .23)]; R.add('wood', box(.56, .03, .20, .006), 1.2, x=tx + 1.9, y=.54, z=tz + .28, walk=False); R.end()
    bench(R, 6.4, z0 + .55, 0)
    # the yard wall with its iron gate, and the dark behind it
    for (a, b) in (((8.5, z0), (8.5, 5.6)), ((-8.5, 5.6), (-8.5, z0))): f = R.wall(a, b, [], 'plaster', 0, 2.3, dado=0, step=.24, skirt=False, corn=False, tone=1.0); l = 11.8; R.add('stone', f(box(l, .12, .34, .02, s=.5), l / 2, 2.28, -.05), 1.1); R.add('dye', f(box(l, .60, .05, .01, s=.5), l / 2, 0, .02), COL)
    # number twelve, which was not to be opened
    P = at(2.30, 0, z0 + 2.35, -16); R.node('caixa', P0(P, 0, 0, 0)); crate(R, P, 12, seed=12); [R.add('straw', P(blade(.13, .006, .5, .4, 5, .1), g.uniform(-.45, .45), .735, g.choice([-1, 1]) * .345, g.uniform(0, 360)), 1.4, two=True, walk=False) for _ in range(14)]; R.end()
    for nm, a, b, ww, hh in (('caixa12', -.24, .42, .34, .40),): R.node(f'tex_{nm}@caixa', P0(P, a, b, .3535)); R.add('tex', P(sheet(ww, hh, .05), a, b, .3535), 1., walk=False, cast=False); R.end()
    [R.add('straw', at(2.30 + g.normal(0, .6), .004, z0 + 2.95 + g.normal(0, .25), g.uniform(0, 360))(blade(.11, .006, .2, .2, 4, .1)), 1.3, two=True, walk=False) for _ in range(22)]
    # what the day left behind: a skipping rope, a slate, puddles
    a = np.linspace(0, 1, 60); R.add('dye', tube(np.c_[4.4 + a * 1.2, .012 + 0 * a, -1.6 + .22 * np.sin(a * 9)], .010, 6), 2.55, walk=False); [R.add('wood', tube([[x, .02, z], [x + s * .13, .02, z + .02]], .015, 8), 1.3, walk=False) for x, z, s in ((4.4, -1.6, -1), (5.6, -1.6 + .22 * np.sin(9), 1))]
