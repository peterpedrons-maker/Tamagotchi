"""Chapter 2, Sereno do Mato Dentro: the square on Saint Anthony's night and the Grande Hotel Sereno."""
import numpy as np
from kit import *
from props import *
from doors import doorway, gap
from rooms import room, table_lamp, sconce, bulbs, panel
from office import telephone, saint
from garden import bench, disc
P0 = lambda P, a, b, c: P(M([[0, 0, 0]], [[0, 0, 0]]), a, b, c).v[0]
WHITE, BLUE, YELLOW, RED, GREEN = 5.93, .42, 4.62, 2.46, 3.44

# ---------- the town ----------
def shutter(h, w=.42):
    n = int((h - .16) / .10); return join(*[box(.05, h, .035, .004).t(a, 0, 0) for a in (-w / 2 + .025, w / 2 - .025)], *[box(w - .1, .07, .033, .004).t(0, y, 0) for y in (0, h * .5 - .035, h - .07)], *[box(w - .09, .078, .010, .002, False).t(rx=-34).t(0, .11 + j * .10, 0) for j in range(n)])
def opening(R, put, q, y, w, h, col, lit=0., door=False, open_=24, seed=0, node=None):
    """A colonial window: segmental arch, painted frame, sashes and louvred shutters."""
    f = lambda m, a=0, b=0, c=0: put(m, q + a, y + b, c); t = np.linspace(-1, 1, 15); A = [(x * (w / 2 + .13), .20 * (1 - x * x)) for x in t]
    for sg in (1, -1): R.add('dye', f(box(.13, h, .11, .012), sg * (w / 2 + .065), 0, .02), col + .06)
    R.add('dye', f(extrude([(-w / 2 - .13, -.02)] + [(a, b + .11) for a, b in A] + [(w / 2 + .13, -.02)], .13), 0, h, .03), col + .06)
    if not door: R.add('dye', f(box(w + .40, .10, .20, .012), 0, -.10, .05), col + .10)
    if door: return
    if node: R.node(node, P0(lambda m, a, b, c: put(m, a, b, c), q, y, -.05))
    R.add('lamp' if lit else 'night', f(sheet(w, h, .3), 0, h / 2, -.10), .30 + .55 * lit, cast=False)
    R.add('dye', f(box(.05, h, .045, .004), 0, 0, -.05), 5.8); R.many('dye', [f(box(w, .030, .035, .004), 0, h * i / 5, -.05) for i in range(1, 5)] + [f(box(.026, h, .035, .004), a * w / 4, 0, -.05) for a in (-1, 1)], [5.8] * 6); R.end()
    for sg in (1, -1): R.add('dye', put(shutter(h, w / 2).t(sg * w / 4, 0, 0).t(0, 0, 0, -sg * open_), q + sg * (w / 2 + .10), y, .09), col)
    if lit: R.light(*f(M([[0, 0, 0]], [[0, 0, 0]]), 0, h * .5, .85).v[0], 1.3 * lit, .25)
def tiles(R, put, q0, q1, y, out=.75, back=3., rise=1.5):
    """A tiled slope over a wall, with its row of round eave tiles and the painted boards under them."""
    u, v = np.meshgrid(np.linspace(q0 - .35, q1 + .35, int((q1 - q0) / .22)), np.linspace(0, 1, 18)); V = np.c_[u.ravel(), (rise * v ** 1.12).ravel(), (out - (out + back) * v).ravel()]; g = M(V, orient(V, grid_f(u.shape[1], 18), np.tile([0, 1., .3], (len(V), 1)))); R.add('roof', put(g, 0, y), 1.15)
    n = int((q1 - q0 + .7) / .25); a = np.linspace(0, np.pi, 7); arc = lambda k: M(*(lambda m: (m.v, m.f))(tube([[0, 0, 0], [0, .03, -.32]], .075 * k, 8)))
    R.many('roof', [put(arc(1.), q0 - .35 + (i + .5) * (q1 - q0 + .7) / n, y + .02, out + .02) for i in range(n)], [1.35 + .25 * (i % 3 == 0) for i in range(n)])
    R.add('dye', put(box(q1 - q0 + .7, .05, out - .02, .006), (q0 + q1) / 2, y - .10, out / 2), 5.7); R.many('dye', [put(box(.08, .12, out - .06, .008), q0 - .2 + i * (q1 - q0 + .4) / (n // 3), y - .20, out / 2) for i in range(n // 3 + 1)], [5.55] * (n // 3 + 1))
def facade(R, a, b, h, col, holes, base=.75, tone=1.):
    L = float(np.hypot(b[0] - a[0], b[1] - a[1])); put = R.wall(a, b, holes, 'plaster', 0, h, dado=0, step=.22, skirt=False, corn=False, tone=tone)
    D = sorted((q0, q1) for q0, q1, y0, _ in holes if y0 <= .01); q = 0
    for q0, q1 in D + [(L, L)]:
        if q0 - q > .1: R.add('dye', put(box(q0 - q, base, .07, .012, s=.4), (q + q0) / 2, 0, .035), col)
        q = q1
    for x in (.14, L - .14): R.add('dye', put(box(.30, h - .15, .10, .014, s=.5), x, .0, .05), col + .05)
    R.add('dye', put(box(L, .16, .14, .014, s=.6), L / 2, h - .30, .07), col + .10); return put, L
def lantern(R, put, q, y, power=1.5):
    R.add('iron', put(tube(curve([[0, 0, .02], [0, .16, .10], [0, .20, .34], [0, .12, .40]], 14), .014, 6), q, y), 1.2, walk=False); R.add('iron', put(lathe([(.02, .30), (.12, .24), (.13, .22), (.09, .22)], 6), q, y - .18, .40), 1.2, walk=False); R.add('lamp', put(lathe([(.065, 0), (.10, .22)], 6), q, y - .18, .40), 1., cast=False, walk=False); R.add('iron', put(lathe([(0, -.03), (.07, 0), (.07, .015)], 6), q, y - .18, .40), 1.2, walk=False); R.light(*P0(lambda m, a, b, c: put(m, a, b, c), q, y - .08, .55), power, .10)
def sign(R, put, tex, q, y, w, h, off=.10):
    R.add('darkwood', put(box(w + .10, h + .10, .05, .012), q, y - h / 2 - .05, off - .03), 1.1, walk=False); R.node('tex_' + tex, P0(lambda m, a, b, c: put(m, a, b, c), q, y, off)); R.add('tex', put(sheet(w, h, .12), q, y, off + .002), 1., walk=False, cast=False); R.end()
FLAGS = (.62, 1.72, 2.62, 3.66, 4.80, 5.95)
def flags(R, a, b, sag=.5, n=None):
    """Swallow-tailed paper flags of a June party."""
    a, b = np.array(a, float), np.array(b, float); d = b - a; n = n or int(np.linalg.norm(d) / .30); t = np.linspace(0, 1, 26); L = a + d * t[:, None]; L[:, 1] -= sag * 4 * t * (1 - t); R.add('ivory', tube(L, .006, 4), .8, cast=False, walk=False); ry = np.degrees(np.arctan2(-d[2], d[0])); F, T = [], []; g = np.random.default_rng(int(abs(a.sum() + b.sum()) * 100))
    for i in range(n):
        u = (i + .5) / n; p = a + d * u; p[1] -= sag * 4 * u * (1 - u); z = g.uniform(-.05, .07); F.append(M([[-.115, 0, 0], [.115, 0, 0], [.115, -.31, z], [0, -.22, z * .8], [-.115, -.31, z]], [[0, 3, 1], [1, 3, 2], [0, 4, 3]]).t(*p, ry)); T.append(FLAGS[(i + int(a[0] * 3)) % 6])
    R.many('dye', F, T, two=True, cast=False, walk=False)
def paper_lamp(R, x, y, z, k=1., tone=2.6, light=0):
    """A paper lantern in the shape of a hot-air balloon."""
    m = lathe([(0, .30), (.10, .27), (.20, .12), (.17, -.04), (.06, -.22), (.055, -.24)], 8); m = M(m.v * k, m.f).hard(); a = np.degrees(np.arctan2(m.v[:, 0], m.v[:, 2])).reshape(-1, 3).mean(1) // 45 % 2; R.add('dye', m, np.repeat(np.where(a > 0, tone, 4.85), 3), x=x, y=y, z=z, ry=11, cast=False, walk=False, tess=None); R.add('lamp', ball(.045 * k, 1), 1., x=x, y=y - .25 * k, z=z, cast=False, walk=False)
    if light: R.light(x, y - .30 * k, z, light, .12)
def tongue(h, w, seed):
    """One lick of flame, twisted as it rises."""
    g = np.random.default_rng(seed); t = np.linspace(0, 1, 12); a, b = g.uniform(0, 6.28), g.uniform(.6, 1.2); r = w * np.sin(np.pi * np.clip(t * .92 + .10, 0, 1)) ** .8 * (1 - t * .72); return tube(np.c_[np.sin(a + t * 4 * b) * .10 * h * t, h * t, np.cos(a + t * 4 * b) * .10 * h * t], np.maximum(r, .002), 8)
def bonfire(R, x, z):
    """Saint Anthony's fire is square: logs laid two by two, and the flames up the middle."""
    g = np.random.default_rng(13); n = 9
    for i in range(n):
        s = .74 - .036 * i; y = .10 + i * .165
        for sg in (1, -1): L = s * 2 + .24; c = np.linspace(-L / 2, L / 2, 7); m = tube(np.c_[c, g.normal(0, .010, 7), g.normal(0, .010, 7)], .086 * g.uniform(.86, 1.12), 9); m = m if i % 2 else m.t(ry=90); o = (0, sg * s) if i % 2 else (sg * s, 0); R.add('darkwood', m, g.uniform(.9, 1.5), x=x + o[0], y=y, z=z + o[1])
    R.node('fx', (0, 0, 0))
    for i in range(17): a, q = i * 2.4, .46 * np.sqrt(i / 17); R.add('flame', tongue(g.uniform(1.5, 2.5) * (1.15 - q), .27 * (1.1 - q), i), 1., x=x + np.sin(a) * q, y=.35, z=z + np.cos(a) * q, cast=False, walk=False)
    for i in range(0): a = i * 1.05; R.add('lamp', tongue(g.uniform(.8, 1.35), .13, 40 + i), 1.1, x=x + np.sin(a) * .16, y=.40, z=z + np.cos(a) * .16, cast=False, walk=False)
    R.end(); R.many('ink', [ball(g.uniform(.03, .07), 1).t(x + g.normal(0, .5), .03, z + g.normal(0, .5)) for _ in range(40)], list(g.uniform(.6, 1.6, 40)), walk=False)
    for k in range(18): a = k / 18 * 6.283; R.add('stone', M(ball(.15, 1).v * [1, .62, .85], ball(.15, 1).f), g.uniform(.7, 1.1), x=x + np.sin(a) * 1.36, y=.04, z=z + np.cos(a) * 1.36, ry=g.uniform(0, 360))
    R.light(x, 1.55, z, 11., .30, key=True); R.light(x, 2.6, z, 9., .30)
def stall(R, x, z, ry, a, b, sg_tex, goods):
    """A fair stall: striped awning, cloth over the counter, and something to win or to eat."""
    P = at(x, 0, z, ry); w, d = 2.3, 1.3
    for sx in (1, -1):
        for zz, h in ((d / 2, 2.12), (-d / 2, 2.55)): R.add('wood', P(tube([[sx * w / 2, 0, zz], [sx * w / 2, h, zz]], .036, 8)), 1.1)
    n = 11; q = [M([[u0, 2.60, -d / 2 - .12], [u1, 2.60, -d / 2 - .12], [u1, 2.10, d / 2 + .34], [u0, 2.10, d / 2 + .34]], [[0, 3, 2], [0, 2, 1]]) for u0, u1 in ((-w / 2 - .12 + (w + .24) * i / n, -w / 2 - .12 + (w + .24) * (i + 1) / n) for i in range(n))]
    for i, m in enumerate(q):
        c = np.linspace(0, 1, 7); u0, u1 = m.v[0, 0], m.v[1, 0]; V = np.concatenate([[[u0 + (u1 - u0) * s, 2.10, d / 2 + .342] for s in c], [[u0 + (u1 - u0) * s, 2.10 - .15 - .06 * np.sin(np.pi * s), d / 2 + .35] for s in c]]); R.add('dye', P(join(bisect(m.v, m.f, .3), M(V, orient(V, grid_f(7, 2), np.tile([0, 0, 1.], (14, 1)))).hard())), a if i % 2 else b, two=True)
    R.add('wood', P(box(w - .04, .05, .56, .008), 0, .92, .34), 1.3); nu = 40; u = np.linspace(-w / 2, w / 2, nu); V = np.concatenate([np.c_[u, np.full(nu, y), .63 + .022 * np.sin(u * 19) * k] for y, k in ((.925, .1), (.62, .7), (.30, 1.), (.08, 1.2))]); R.add('dye', P(M(V, orient(V, grid_f(nu, 4), np.tile([0, 0, 1.], (len(V), 1))))), a, two=True); R.add('dye', P(box(w, .14, .02, .004), 0, .78, .655), b)
    R.add('darkwood', P(box(w - .1, .92, .02, .004), 0, 0, .08), .7); sign(R, lambda m, q_, y, o=0.: P(m, q_, y, d / 2 + .37 + o), sg_tex, 0, 1.76, 1.02, .25, .02); goods(R, P); bulbs(R, P0(P, -w / 2, 2.12, d / 2 + .02), P0(P, w / 2, 2.12, d / 2 + .02), .10, 7); R.light(*P0(P, 0, 1.86, .42), 2.1, .12)
def buns(R, P):
    g = np.random.default_rng(4); y = .97
    for x in (-.72, -.12): R.add('straw', P(lathe([(0, 0), (.22, 0), (.27, .08), (.28, .09), (.25, .08), (.21, .012)], 22), x, y, .36), 1., walk=False); R.many('dye', [P(M(ball(.052, 2).v * [1, .78, 1], ball(.052, 2).f), x + np.sin(i * 2.4) * .19 * np.sqrt((i % 11) / 11), y + .06 + .062 * (i // 11), .36 + np.cos(i * 2.4) * .19 * np.sqrt((i % 11) / 11)) for i in range(26)], [6.86 + .07 * g.random() for _ in range(26)], walk=False)
    R.add('metal', P(lathe([(0, 0), (.15, 0), (.17, .04), (.17, .30), (.18, .31), (.10, .35), (.02, .36), (.02, .39), (0, .40)], 26), .52, y, .32), .9, walk=False); [R.add('china', P(lathe([(0, .006), (.032, .006), (.038, .07), (.034, .07), (.028, .012), (0, .012)], 14), .80 + .10 * (i % 2), y, .22 + .11 * (i // 2)), 1.05, walk=False) for i in range(6)]
def fishing(R, P):
    y = .97; R.add('dye', P(box(1.5, .16, .44, .02), 0, y - .01, .36), 6.5, walk=False); R.add('straw', P(box(1.42, .02, .38, .004), 0, y + .14, .36), 1.2, walk=False); g = np.random.default_rng(9)
    for i in range(11): x, z = -.62 + i * .124, .36 + g.uniform(-.13, .13); f = extrude([(0, 0), (.05, .035), (.10, .03), (.13, 0), (.16, .035), (.16, -.035), (.13, 0), (.10, -.03), (.05, -.035)], .012); R.add('dye', P(f.t(rz=90 + g.uniform(-25, 25)), x, y + .13, z, g.uniform(-40, 40)), FLAGS[i % 5] + .1, walk=False)
    for i in range(3): R.add('wood', P(tube([[0, 0, 0], [.02, .8, .10]], .008, 5), .92, y, .22 + i * .08, i * 20), 1.3, walk=False)
    for i, t in enumerate((2.6, .6, 4.7, 3.5)): R.add('dye', P(cushion(.17, .19, .13, 2.6, 12), -.72 + i * .46, 1.62, -.42), t, walk=False); R.add('dye', P(ball(.062, 2), -.72 + i * .46, 1.78, -.40), t + .1, walk=False); [R.add('dye', P(ball(.026, 1), -.72 + i * .46 + sx * .045, 1.83, -.40), t, walk=False) for sx in (1, -1)]
    R.add('wood', P(box(2.2, .03, .24, .004), 0, 1.50, -.45), 1.2, walk=False)
def mast(R, x, z):
    """The saint's pole: striped ribbon, fruit at the foot and the painted banner on top."""
    t = np.linspace(0, 1, 60); R.add('wood', tube(np.c_[0 * t, 7.4 * t, 0 * t], .065 - .02 * t, 10), 1.2, x=x, z=z); a = t * 7 * 6.283; R.add('dye', tube(np.c_[np.sin(a) * (.072 - .02 * t), 7.0 * t + .2, np.cos(a) * (.072 - .02 * t)], .017, 5, caps=False), 2.6, x=x, z=z, walk=False)
    R.add('stone', lathe([(.62, 0), (.60, .16), (.40, .18), (.38, .32), (.10, .34)], 12).hard(), 1.1, x=x, z=z); g = np.random.default_rng(2); R.many('dye', [ball(.07, 1).t(x + np.sin(i * .9) * .28, .38 + .05 * (i % 2), z + np.cos(i * .9) * .28) for i in range(14)], [[1.7, 3.7, 4.7][i % 3] for i in range(14)], walk=False)
    b = at(x, 6.7, z, 12); R.node('tex_santo_antonio', P0(b, 0, 0, .10)); R.add('tex', b(sheet(.92, 1.20, .1), 0, 0, .10), 1., walk=False, two=True, cast=False); R.end(); R.add('gold', b(frame(.92, 1.20, .05, .03), 0, 0, .08), 1.2, walk=False); R.add('gold', b(ball(.10, 2), 0, .80, 0), 1.1, walk=False)
def accordion(R, P):
    for sg in (1, -1): R.add('dye', P(box(.10, .34, .20, .014), sg * .20, 0, 0, 0, 0, sg * 6), 2.4, walk=False); R.many('ivory', [P(box(.006, .024, .07, .001), sg * .255, .05 + i * .028, .02) for i in range(9)], walk=False)
    R.many('ink', [P(box(.010, .30, .17, .001), -.14 + i * .028, .015, 0) for i in range(11)], [1. + .9 * (i % 2) for i in range(11)], walk=False)

@room(34, 30, 13)
def praca(R):
    m = plane(34, 30, .20); m.uv = None; R.add('cobble', m, 1.05); z0 = -9.2; w = 15.; g = np.random.default_rng(6)
    # ---- the hotel
    up = [1.7, 4.6, 7.5, 10.4, 13.3]; dn = [1.7, 4.6, 10.4, 13.3]; H = 7.3
    put, _ = facade(R, (-w / 2, z0), (w / 2, z0), H, BLUE, [gap(7.5, 1.7, 2.75)] + [(a - .55, a + .55, 1.05, 2.85) for a in dn] + [(a - .55, a + .55, 4.35, 6.35) for a in up])
    lit = {1.7: (.8, 0), 4.6: (1., .55), 7.5: (0, .9), 10.4: (1., 1.05), 13.3: (.55, 0)}
    for a in dn: opening(R, put, a, 1.05, 1.1, 1.8, BLUE, lit[a][0], open_=22 + a)
    for a in up: opening(R, put, a, 4.35, 1.1, 2.0, BLUE, lit[a][1], open_=30 - a, node='janela7' if a == 10.4 else None)
    opening(R, put, 7.5, 0, 1.7, 2.75, BLUE, door=True); R.add('dye', put(box(w, .14, .16, .014, s=.6), w / 2, 3.60, .08), BLUE + .10)
    # room 7: a hat and a pair of shoulders behind the curtain, every night
    hat = [(-.30, 0), (-.29, .22), (-.10, .33), (-.10, .40), (-.13, .50), (-.24, .52), (-.24, .55), (-.12, .56), (-.10, .70), (.10, .70), (.12, .56), (.24, .55), (.24, .52), (.13, .50), (.10, .40), (.10, .33), (.29, .22), (.30, 0)]; R.node('silhueta', P0(lambda m, a, b, c: put(m, a, b, c), 10.4, 4.6, -.085)); R.add('ink', put(extrude([(a * 1.15, b * 1.5) for a, b in hat], .004), 10.52, 4.38, -.085), 1.6, cast=False, walk=False); R.end()
    R.node('cortina_7', P0(lambda m, a, b, c: put(m, a, b, c), 10.4, 4.6, -.075))
    for sg in (1, -1): u = np.linspace(0, 1, 12); V = np.concatenate([np.c_[sg * (.54 - .40 * u * (1 - .55 * y ** 2)), np.full(12, 4.36 + 1.98 * y), -.075 + .012 * np.sin(u * 20)] for y in np.linspace(0, 1, 9)]); R.add('lace', put(M(V, orient(V, grid_f(12, 9), np.tile([0, 0, 1.], (len(V), 1)))), 10.4, 0), 1., two=True, cast=False, walk=False)
    R.end()
    # the balcony, the sign, and a black sash over the party flags
    R.add('stone', put(box(12.4, .14, .86, .02, s=.5), w / 2, 4.02, .43), 1.15); [R.add('stone', put(box(.14, .30, .60, .02), a, 3.72, .30), 1.2) for a in (1.6, 4.4, 6.1, 8.9, 10.6, 13.4)]
    xs = np.linspace(1.35, 13.65, 76); R.many('iron', [put(lathe([(.010, 0), (.016, .12), (.010, .30), (.018, .52), (.010, .84)], 5), a, 4.16, .80) for a in xs], [1.2] * len(xs), walk=False); R.add('iron', put(box(12.4, .045, .06, .006, s=.5), w / 2, 5.0, .80), 1.3, walk=False)
    sign(R, put, 'placa_hotel', 7.5, 3.42, 3.5, .52, .22)
    x = np.linspace(-1, 1, 40)
    for sg in (1, -1): X = np.linspace(0, 1, 26); V = np.concatenate([np.c_[sg * X * 2.5 + 7.5, 5.02 - .34 * np.sin(np.pi * X) - y * (.20 + .16 * np.sin(np.pi * X)), .86 + .03 * np.sin(y * 9 + X * 16)] for y in np.linspace(0, 1, 7)]); R.add('dye', put(M(V, orient(V, grid_f(26, 7), np.tile([0, 0, 1.], (len(V), 1)))), 0, 0), 7.30, two=True, walk=False)
    [R.add('dye', put(blade(.30, .10, .1, .1, 6, .3).t(rx=90).t(rz=a), 7.5, 4.98, .92), 7.36, two=True, walk=False) for a in (0, 70, 145, 215, 290, 25, -25)]
    doorway(R, put, 7.5, 'recepcao', w=1.7, h=2.75, glass=True, double=True, mat='wood')
    for a in (6.05, 8.95): lantern(R, put, a, 2.55, 2.0)
    for i in range(2): R.add('stone', put(box(3.2 - i * .5, .07, 1.3 - i * .4, .02), 7.5, i * .07, .50 - i * .12), 1.15)
    tiles(R, put, 0, w, H, .85, 3.4, 1.9)
    # ---- the chapel, on the right
    cx = 11.6; a, b = (cx, -6.4), (cx, .4); pc, L = facade(R, a, b, 6.6, YELLOW, [gap(3.4, 1.5, 2.9), (1.0, 1.9, 3.6, 5.2), (4.9, 5.8, 3.6, 5.2)], tone=1.05)
    opening(R, pc, 3.4, 0, 1.5, 2.9, YELLOW, door=True); [opening(R, pc, q, 3.6, .9, 1.6, YELLOW, .7) for q in (1.45, 5.35)]; doorway(R, pc, 3.4, 'capela', w=1.5, h=2.9, double=True, mat='wood')
    t = np.linspace(0, 1, 24); half = [(3.6 - 3.0 * s - .25 * np.sin(s * np.pi * 3), 2.3 * s + .20 * np.sin(s * np.pi * 2)) for s in t]; gable = [(-u, v) for u, v in half] + [(u, v) for u, v in half[::-1]]
    R.add('plaster', pc(extrude(gable, .30), 3.4, 6.45, -.10), 1.08); [R.add('dye', pc(tube(np.array([[sg * u, v, .06] for u, v in half]), .085, 8), 3.4, 6.45), YELLOW + .08, walk=False) for sg in (1, -1)]; R.add('dye', pc(frame(.62, .62, .12, .06), 3.4, 5.55, .02), YELLOW + .1, walk=False); R.add('lamp', pc(sheet(.62, .62, .2), 3.4, 5.55, .02), .7, cast=False, walk=False); R.add('dye', pc(box(.09, .95, .09, .01), 3.4, 8.75, 0), 5.9); R.add('dye', pc(box(.55, .09, .09, .01), 3.4, 9.30, 0), 5.9)
    # its bell tower
    P = at(cx + 1.1, 0, 1.95, -90); R.add('plaster', P(box(2.5, 8.0, 2.4, .02, s=.4)), 1.05); [R.add('dye', P(box(.28, 8.0, .28, .02, s=.5), sx * 1.15, 0, 1.12), YELLOW + .05) for sx in (1, -1)]; [R.add('dye', P(box(2.8, .16, 2.7, .02), 0, y, 0), YELLOW + .12) for y in (5.4, 7.9)]
    R.add('ink', P(sheet(1.0, 1.7, .2), 0, 6.65, 1.205), 1., cast=False); R.add('dye', P(frame(1.0, 1.7, .10, .06), 0, 6.65, 1.21), YELLOW + .1); R.add('copper', P(lathe([(.0, .52), (.12, .50), (.17, .36), (.22, .12), (.31, .0), (.28, 0), (.2, .1)], 22), 0, 6.30, 1.32), 1.1, two=True); R.add('wood', P(tube([[-.5, 0, 0], [.5, 0, 0]], .05, 7), 0, 6.88, 1.32), 1.2); R.add('roof', P(lathe([(1.95, 0), (1.3, .5), (.95, 1.0), (.35, 1.7), (.06, 2.3), (0, 2.6)], 4).t(ry=45), 0, 8.06, 0), 1.1)
    opening(R, lambda m, q, y=0, o=0.: P(m, q, y, 1.2 + o), 0, 2.6, .8, 1.3, YELLOW, .4)
    [lantern(R, pc, q, 2.7, 1.8) for q in (2.1, 4.7)]
    for i in range(2): R.add('stone', pc(box(3.0 - i * .5, .07, 1.2 - i * .4, .02), 3.4, i * .07, .45 - i * .12), 1.15)
    # ---- a row of low houses on the left: the notary's office in the middle
    X = -11.6; row = [(-6.6, -2.4, 3.9, GREEN, 'c'), (-2.4, 2.6, 4.4, RED, 'n'), (2.6, 6.8, 3.8, BLUE + .1, 'c'), (6.8, 11.4, 4.2, YELLOW, 'c')]
    for i, (za, zb, h, col, kd) in enumerate(row):
        L = zb - za; mid = L / 2; wq = (mid - 1.55, mid + 1.55); ho = [(q - .45, q + .45, 1.0, 2.6) for q in wq] + [gap(mid, 1.1, 2.6)]; ph, _ = facade(R, (X, zb), (X, za), h, col, ho)
        [opening(R, ph, q, 1.0, .9, 1.6, col, [.0, .9, .5, 0, .8, .3, 0, .6][i * 2 + j], open_=20 + 7 * j) for j, q in enumerate(wq)]; opening(R, ph, mid, 0, 1.1, 2.6, col, door=True); tiles(R, ph, 0, L, h, .65, 2.4, 1.3)
        doorway(R, ph, mid, 'cartorio' if kd == 'n' else f'casa{i}', w=1.1, h=2.6, mat='wood', shut=kd != 'n')
        if kd != 'n': R.add('ink', ph(sheet(1.1, 2.6, .3), mid, 1.3, -.22), 1., cast=False)
        else: sign(R, ph, 'placa_cartorio', mid, 3.42, 2.3, .46, .12); lantern(R, ph, mid + .95, 2.5, 1.9)
        R.add('stone', ph(box(1.7, .08, .6, .02), mid, 0, .30), 1.15)
    # ---- more roofs behind, a lookout with a low wall in front, and the valley under the fog
    for x, z, ww, h, ry, col in ((-14.8, -11.5, 5, 5.2, 90, GREEN), (13.6, 6.6, 6, 4.4, -90, RED), (13.8, 11.6, 4.4, 4.0, -90, BLUE)):
        P = at(x, 0, z, ry); q = lambda m, a, y=0, o=0., P=P: P(m, a, y, o); R.add('plaster', P(box(ww, h, 3.4, .02, s=.5), 0, 0, -1.7), .95); [opening(R, q, a, 1.0, .9, 1.6, col, .7 * (k % 2)) for k, a in enumerate(np.linspace(-ww / 2 + 1.1, ww / 2 - 1.1, 3))]; tiles(R, q, -ww / 2, ww / 2, h, .6, 3., 1.4); R.add('dye', q(box(ww, .7, .08, .01, s=.5), 0, 0, .03), col)
    zf = 12.4; R.add('stone', box(25, .72, .40, .02, s=.5), 1.05, z=zf); R.add('stone', box(25.2, .10, .56, .02, s=.5), 1.3, y=.72, z=zf); [R.add('stone', box(.62, 1.12, .62, .02), 1.2, x=x, z=zf) for x in (-12, -4, 4, 12)]; [R.add('stone', ball(.26, 2), 1.3, x=x, y=1.38, z=zf) for x in (-4, 4)]
    for k, (z, h, tn) in enumerate(((15.5, 2.2, 1.1), (19, 4.0, .9), (23, 6.4, .7))): x_ = np.linspace(-34, 34, 90); y_ = h * (.55 + .45 * np.sin(x_ * .16 + k * 2.1) * np.cos(x_ * .07 + k)); V = np.concatenate([np.c_[x_, np.full(90, -3.), np.full(90, z)], np.c_[x_, y_, np.full(90, z + 1.5)]]); R.add('bush', M(V, orient(V, grid_f(90, 2), np.tile([0, .4, -1.], (180, 1)))), tn, walk=False, cast=False)
    # ---- the party
    bonfire(R, 2.7, 1.2); mast(R, -3.4, 2.2); T = (-3.4, 6.1, 2.2)
    poles = [(-8.6, 8.6), (8.6, 8.6), (-8.4, -4.6), (8.2, -4.6)]
    for x, z in poles: R.add('wood', tube([[x, 0, z], [x, 4.3, z]], [.06, .045], 8), 1.1); R.add('dye', ball(.08, 1), 4.7, x=x, y=4.36, z=z, walk=False)
    for x, z in poles: flags(R, (x, 4.2, z), T, .55); bulbs(R, (x, 4.05, z), (T[0], T[1] - .35, T[2]), .60, 11, 1)
    flags(R, P0(put, 1.4, 5.05, .9), (-8.4, 4.2, -4.6), .3); flags(R, P0(put, 13.6, 5.05, .9), (8.2, 4.2, -4.6), .3); flags(R, (-8.6, 4.2, 8.6), (8.6, 4.2, 8.6), .9); flags(R, (-8.4, 4.2, -4.6), (8.2, 4.2, -4.6), 1.0); flags(R, (8.2, 4.2, -4.6), (8.6, 4.2, 8.6), .8); flags(R, (-8.4, 4.2, -4.6), (-8.6, 4.2, 8.6), .8)
    for x, y, z, k, t, l in ((-5.8, 3.45, 5.2, 1.1, 2.6, 1.3), (5.2, 2.95, -4.6, 1.2, 1.7, 1.4), (-2.6, 2.95, -4.6, 1.1, 3.6, 1.4), (3.2, 3.0, 8.6, 1.15, .6, 1.3), (-3.8, 3.0, 8.6, 1.1, 2.5, 1.2), (8.35, 3.1, 3.2, 1.1, 2.6, 1.2)): paper_lamp(R, x, y, z, k, t, l); R.add('ivory', tube([[x, y + .3 * k, z], [x, y + .75, z]], .004, 4), 1., walk=False, cast=False)
    stall(R, -7.6, 6.2, 118, 2.46, 5.92, 'placa_quitanda', buns); stall(R, 7.4, 6.6, -128, .46, 4.75, 'placa_pescaria', fishing)
    bench(R, -.6, 5.2, 172); bench(R, 5.9, 3.4, -112); bench(R, -5.4, -1.6, 70)
    # the accordion player went inside to play at the wake
    P = at(.4, 0, -2.0, 30); R.add('wood', P(lathe([(0, .44), (.17, .44), (.17, .40), (0, .39)], 18)), 1.3); [R.add('wood', P(tube([[np.sin(q) * .11, .41, np.cos(q) * .11], [np.sin(q) * .19, 0, np.cos(q) * .19]], .016, 6)), 1.2) for q in (0, 2.09, 4.19)]; accordion(R, lambda m, a=0, b_=0, c=0, r=0, rx=0, rz=0: P(m, a, b_ + .445, c, r, rx, rz))
    R.spot('sanfona', P0(P, 0, .6, 0), P0(P, .15, 1.35, 1.35), None, 30); R.spot('fogueira', [2.7, 1.0, 1.2], [.6, 1.6, 3.8], [2.7, 1.0, 1.2], 46); burnt = lambda m, a=0, b=0, c=0, **k: m.t(a, b, c, **k).t(-3.4, 1.50, 2.2, ry=14); R.node('tex_testamento', (-3.4, 1.50, 2.2)); R.add('tex', burnt(sheet(.21, .18, .03).t(rz=-9), .02, 0, .092), 1., two=True, walk=False, cast=False); R.end(); R.spot('mastro', [-3.38, 1.50, 2.32], [-3.02, 1.66, 3.42], [-3.40, 1.52, 2.2], 36, [-3.0, 3.5]); R.wspot('janela7', put, 10.4, 5.2, 6.5, 26, -1.2, -3.2); R.spots['janela7']['stand'] = [2.2, -5.4]
    for x, y, z, k in ((-9, 17, -26, 2.6), (7, 21, -30, 2.2), (17, 14, 24, 2.4), (-15, 18, 26, 2.0)): m = lathe([(0, .30), (.10, .27), (.20, .12), (.17, -.04), (.06, -.22)], 8); R.add('lamp', M(m.v * k, m.f), .62, x=x, y=y, z=z, cast=False, walk=False)  # paper balloons already up in the fog
    for i, (x, z) in enumerate(((-9.9, 4.5), (-9.9, -3.5), (9.9, -7.6), (-9.0, -8.2), (9.6, 9.6), (10.2, 4.0))): plant(R, x, z, 0, ['broad', 'fern', 'palm'][i % 3], 1.25, seed=80 + i, potmat='terracotta')
    R.inside = (0, 4.); R.moon((-.35, -.8, .45), .62); R.person('iris', .2, 8.8, 180, 'stand')

# ---------- the lobby ----------
def parrot(R, x, y, z, ry):
    """Excelência, on a brass stand with a tray for seeds. The head and the bird move on their own."""
    P = at(x, 0, z, ry); R.add('gold', P(lathe([(0, 0), (.19, 0), (.185, .02), (.06, .045), (.018, .07), (.013, y - .30), (.02, y - .28), (.012, y - .26), (.011, y - .02), (0, y)], 24)), .95); R.add('gold', P(lathe([(.012, 0), (.17, .012), (.185, .035), (.18, .035), (.012, .010)], 28), 0, y - .32, 0), 1.05, walk=False); g = np.random.default_rng(3)
    # the seed is heaped to the brim, and it gives way to a finger; what lies at the bottom comes up through it
    R.node('alpiste', P0(P, 0, y - .306, 0)); dome = lambda r: .034 * np.cos(np.clip(r / .178, 0, 1) * np.pi / 2) ** .6; R.add('straw', P(lathe([(.012, dome(.012)), *[(r, dome(r)) for r in np.linspace(.03, .176, 9)]], 30), 0, y - .306, 0), 1.05, walk=False)
    sp = [(np.sin(i * 2.4) * .168 * np.sqrt(i / 230), np.cos(i * 2.4) * .168 * np.sqrt(i / 230)) for i in range(6, 230)]; R.many('straw', [P(M(ball(.0066, 1).v * [1, .7, 1.7], ball(.0066, 1).f).t(ry=g.uniform(0, 180)), a, y - .306 + dome(np.hypot(a, b)) + .001, b) for a, b in sp], [g.uniform(.8, 1.75) for _ in sp], walk=False); R.end()
    n = P0(P, .035, y - .300, .105); R.node('estrela', n); a_ = lambda k, r, h, o=0.: np.c_[np.sin(np.arange(k) * 2 * np.pi / k + o) * r, np.full(k, h), np.cos(np.arange(k) * 2 * np.pi / k + o) * r]; hull = trimesh.convex.convex_hull(np.r_[a_(8, .54, .34, np.pi / 8), a_(8, .80, .22), a_(16, 1., .03, np.pi / 16), a_(16, 1., -.02, np.pi / 16), a_(8, .56, -.44, np.pi / 8), [[0, -.86, 0]]] * .024); R.add('gem', M(hull.vertices, hull.faces).hard().t(rx=24), 1.35, x=n[0], y=n[1], z=n[2], walk=False, tess=None); R.end()
    R.add('wood', P(tube([[-.19, y, 0], [.19, y, 0]], .013, 8)), 1.3, walk=False)
    Q = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m, a, y + .012 + b, c, r, rx, rz); R.node('papagaio', P0(Q, 0, 0, 0)); t = np.linspace(0, 1, 16); bd = tube(np.c_[0 * t, .22 * t - .01, .035 * np.sin(t * 2.2) - .055 * (1 - t) ** 2], .058 * np.sin(np.pi * np.clip(t * .80 + .14, 0, 1)) ** .7, 14); R.add('dye', Q(bd), 3.60, walk=False)
    for sg in (1, -1): R.many('dye', [Q(blade(.17 - .02 * i, .034, .1, .05, 6, .3).t(rx=108 - 7 * i).t(ry=sg * 14), sg * (.046 - .006 * i), .155 - .016 * i, -.015 - .006 * i) for i in range(4)], [3.50, 3.44, .52, 2.62], two=True, walk=False)
    R.many('dye', [Q(blade(.24 - .02 * abs(i), .020, .1, 0, 6, .2).t(rx=74).t(ry=180 + i * 6), 0, .035, -.045) for i in (-2, -1, 0, 1, 2)], [3.48, .5, 2.6, .5, 3.48], two=True, walk=False); [R.add('iron', Q(tube(curve([[sg * .022, .03, .0], [sg * .024, .0, .014], [sg * .024, -.020, .010]], 6), .006, 5)), 1.8, walk=False) for sg in (1, -1)]; R.end()
    h = P0(Q, 0, .215, .030); R.node('papagaio_cabeca', h); H = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: Q(m, a, .235 + b, .036 + c, r, rx, rz); R.add('dye', H(M(ball(.046, 3).v * [.92, 1., 1.08], ball(.046, 3).f)), 3.64, walk=False); R.add('dye', H(M(ball(.034, 2).v * [1, .8, 1], ball(.034, 2).f), 0, .018, .020), 4.80, walk=False); R.add('dye', H(M(ball(.026, 2).v * [1.25, .6, .9], ball(.026, 2).f), 0, .034, .022), .62, walk=False)
    R.add('ink', H(tube(curve([[0, .012, .040], [0, .014, .066], [0, -.004, .078], [0, -.026, .070]], 9), np.linspace(.020, .003, 9), 9)), 2.2, walk=False); [R.add('ivory', H(ball(.0125, 2), sg * .036, .008, .022), 1., walk=False) for sg in (1, -1)]; [R.add('ink', H(ball(.0075, 2), sg * .044, .009, .026), 1., walk=False) for sg in (1, -1)]; R.end()
def wreath(R, P, r=.42, tex=None):
    g = np.random.default_rng(8); F, T, L = [], [], []
    for i in range(90): a = i / 90 * 6.283; L.append(P(blade(.20, .04, .4, .3, 5).t(ry=g.uniform(-50, 50)).t(rx=g.uniform(-50, 10)).t(rz=0), np.sin(a) * r + g.normal(0, .03), np.cos(a) * r + g.normal(0, .03), .02))
    for i in range(26):
        a = i / 26 * 6.283 + g.uniform(-.1, .1); q = r + g.normal(0, .035); s = g.uniform(.055, .075); t = [5.92, 3.85, 5.8, 2.6][i % 4] if i % 4 != 1 else 3.80
        for k in range(8): F.append(P(blade(s, s * .38, .3, .45, 4, .2).t(ry=k * 45).t(rx=90), np.sin(a) * q, np.cos(a) * q, .07)); T.append([5.93, 5.80, 2.62, 5.90][i % 4])
        F.append(P(ball(.016, 1), np.sin(a) * q, np.cos(a) * q, .085)); T.append(4.75)
    R.many('leaf', L, two=True, walk=False); R.many('dye', F, T, two=True, walk=False)
def keyrack(R, put, q, y, cols=4, rows=3, c=.27, h=.30):
    """Pigeonholes with a brass number, a hook and a key each; the one for room 7 is never empty."""
    w, H = cols * c, rows * h; R.add('darkwood', put(box(w + .12, H + .12, .02, .004), q, y - .06, .012), .55, walk=False); [R.add('darkwood', put(box(.022, H, .16, .003), q - w / 2 + i * c, y, .10), 1.2, walk=False) for i in range(cols + 1)]; [R.add('darkwood', put(box(w + .02, .022, .16, .003), q, y + j * h - .011, .10), 1.25, walk=False) for j in range(rows + 1)]
    R.add('darkwood', put(box(w + .16, .07, .22, .012), q, y + H, .11), 1.35, walk=False); R.add('darkwood', put(box(w + .16, .06, .22, .012), q, y - .07, .11), 1.35, walk=False); g = np.random.default_rng(7); n = 0
    for j in range(rows):
        for i in range(cols):
            n += 1; x, b = q - w / 2 + (i + .5) * c, y + (rows - 1 - j) * h; R.add('gold', put(lathe([(0, .004), (.022, .003), (.024, 0)], 16).t(rx=90), x, b + h - .035, .185), 1.15, walk=False)
            if n != 7 and g.random() < .62: K = lambda m: put(m, x + .02, b + h - .075, .185); R.add('gold', K(tube(np.c_[np.sin(np.linspace(0, 6.283, 14)) * .014, np.cos(np.linspace(0, 6.283, 14)) * .014, np.zeros(14)], .0035, 5, caps=False)), 1.2, walk=False); R.add('gold', K(box(.006, .065, .005, .001).t(0, -.078, 0)), 1.2, walk=False); R.add('gold', K(box(.018, .014, .004, .001).t(.008, -.076, 0)), 1.2, walk=False)
            if n == 7: [R.add('ivory', put(box(.17, .004, .11, .001).t(rx=0), x + g.normal(0, .01), b + .014 + k * .0055, .11), 1.1 + .1 * (k % 2), walk=False) for k in range(17)]
            elif g.random() < .4: R.add('ivory', put(box(.15, .10, .004, .001).t(rz=g.uniform(-14, 14)), x, b + .014, .09), 1.1, walk=False)
def suitcase(R, x, y, z, ry, w=.62, h=.42, d=.19, tone=6.4):
    P = at(x, y, z, ry); R.add('dye', P(box(w, h, d, .03)), tone); [R.add('leather', P(box(.045, h + .012, d + .012, .008), a, -.004, 0), 1.2, walk=False) for a in (-w * .28, w * .28)]; R.add('gold', P(box(w + .006, .012, d + .008, .002), 0, h * .62, 0), .9, walk=False); R.add('leather', P(tube(curve([[-.07, h, 0], [-.05, h + .05, 0], [.05, h + .05, 0], [.07, h, 0]], 10), .011, 7)), 1., walk=False)

@room(9.4, 7.4, 3.7)
def recepcao(R):
    W, D = 4.7, 3.7; R.shell('tile', beams=4, ctone=.95); K = dict(mat='plaster', dado=1.12, dadomat='azulejo', trim='darkwood')
    B, Rt, F, L = R.walls([[], [gap(5.35, 1.7, 2.5)], [gap(4.7, 1.7, 2.6), (1.0, 2.1, 1.0, 2.75), (7.3, 8.4, 1.0, 2.75)], [gap(2.3)]], **K)
    for q in (1.55, 7.85): R.window(F, q, 1.1, 1.0, 1.75, 2, 4, 'velvet', mat='darkwood', view=3.)
    doorway(R, F, 4.7, 'praca', w=1.7, h=2.6, glass=True, double=True, sky=True); doorway(R, Rt, 5.35, 'velorio', w=1.7, h=2.5, double=True); doorway(R, L, 2.3, 'cozinhah')
    # black drapes tied back at the door of the wake
    for sg in (1, -1):
        nu, nv = 30, 22; u, t = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); wd = .62 * (1 - .50 * np.exp(-((t - .62) / .17) ** 2)); X = sg * 1.12 - sg * u * wd; V = np.c_[X.ravel(), (2.85 * (1 - t) + .02).ravel(), (.13 + .035 * np.sin(u * 30 + t * 2)).ravel()]; R.add('dye', Rt(M(V, orient(V, grid_f(nu, nv), np.tile([0, 0, 1.], (len(V), 1)))), 5.35, 0), 7.34, two=True, walk=False); R.add('gold', Rt(tube([[sg * 1.13, 1.12, .06], [sg * .98, 1.09, .19], [sg * .80, 1.12, .12]], .012, 7), 5.35, 0), 1., walk=False)
    R.add('gold', Rt(tube([[-1.3, 2.90, .13], [1.3, 2.90, .13]], .018, 10), 5.35, 0), 1., walk=False); X = np.linspace(-1, 1, 40); V = np.concatenate([np.c_[X * 1.14, 2.88 - y * (.34 + .10 * np.cos(X * 3.1416 * 2)), .17 + .02 * np.sin(X * 30)] for y in np.linspace(0, 1, 7)]); R.add('dye', Rt(M(V, orient(V, grid_f(40, 7), np.tile([0, 0, 1.], (len(V), 1)))), 5.35, 0), 7.42, two=True, walk=False)
    # ---- the counter
    x0, x1, zc = -4.7, .75, -1.35; w = x1 - x0; cx = (x0 + x1) / 2; R.add('darkwood', box(w, 1.02, .52, .014, s=.3), 1.0, x=cx, z=zc); R.add('stone', box(w + .10, .055, .70, .016, s=.3), 1.35, x=cx + .03, y=1.02, z=zc); R.add('darkwood', box(w + .04, .12, .58, .012, s=.3), 1.25, x=cx, z=zc); n = 6
    for i in range(n): R.add('darkwood', frame(w / n - .24, .56, .035, .022), 1.35, x=x0 + w * (i + .5) / n, y=.58, z=zc + .262); R.add('azulejo', sheet(w / n - .26, .54, .1), 1., x=x0 + w * (i + .5) / n, y=.58, z=zc + .268)
    R.add('gold', tube([[x0 + .1, .20, zc + .42], [x1 - .05, .20, zc + .42]], .017, 8), 1., walk=False); y = 1.075
    R.add('gold', lathe([(0, 0), (.055, 0), (.055, .010), (.042, .014), (.050, .020), (.047, .040), (.030, .055), (0, .060)], 26), 1.1, x=-.55, y=y, z=zc + .16, walk=False); R.add('gold', ball(.008, 1), 1.2, x=-.55, y=y + .066, z=zc + .16, walk=False)
    R.node('item_registro', (-1.55, y, zc + .08)); R.add('leather', box(.58, .030, .40, .006), 1.1, x=-1.55, y=y, z=zc + .08, walk=False); [R.add('ivory', box(.27, .022, .37, .008), 1.05, x=-1.55 + sg * .138, y=y + .028, z=zc + .08, walk=False) for sg in (1, -1)]; R.end()
    R.node('tex_registro', (-1.55, y + .053, zc + .08)); R.add('tex', plane(.53, .36, .03), 1., x=-1.55, y=y + .0525, z=zc + .08, walk=False); R.end(); R.spot('registro', [-1.55, y + .05, zc + .08], [-1.52, 1.80, zc + .62], [-1.55, y + .04, zc + .06], 34, [-1.5, zc + .95])
    R.add('gold', lathe([(0, 0), (.028, 0), (.030, .036), (.012, .042)], 14), 1., x=-1.12, y=y, z=zc - .06, walk=False); R.add('petal', tube(curve([[0, .03, 0], [.02, .15, .02], [.06, .26, .03]], 10), np.interp(np.linspace(0, 1, 10), [0, .4, .8, 1], [.002, .004, .017, .001]), 6), 1.4, x=-1.12, y=y, z=zc - .06, walk=False)
    banker_lamp(R, -2.35, y, zc - .02, 8, 1.3); telephone(R, at(-3.15, y, zc + .02, 14)); R.add('china', lathe([(0, 0), (.05, 0), (.045, .02), (.10, .13), (.09, .22), (.05, .26), (.07, .30)], 22), 1.1, x=-4.15, y=y, z=zc, walk=False); flowers(R, -4.15, y, zc, .72, 5.82, 5)
    sg_ = at(.18, y, zc + .10, -10); R.add('darkwood', sg_(box(.34, .025, .10, .004)), 1.2, walk=False); R.node('tex_aviso', P0(sg_, 0, .13, .0)); R.add('tex', sg_(sheet(.32, .22, .04).t(rx=-12), 0, .135, 0), 1., two=True, walk=False); R.end(); R.spot('aviso', P0(sg_, 0, .14, 0), P0(sg_, .05, .42, .78), None, 30, [.25, zc + .95])
    # behind it: keys and letters, the clock, the house rules
    keyrack(R, B, 2.95, 1.36); R.wspot('chaves', B, 2.95, 1.80, 2.05, 34, .1, .10); R.spots['chaves']['stand'] = [-1.7, zc + .95]
    R.add('darkwood', B(lathe([(0, .03), (.20, .03), (.235, .02), (.25, 0)], 30).t(rx=90), 1.15, 2.35, .01), 1.3, walk=False); R.node('tex_relogio2', P0(lambda m, a, b, c: B(m, a, b, c), 1.15, 2.35, .05)); R.add('tex', B(sheet(.36, .36, .05), 1.15, 2.35, .045), 1., walk=False); R.end(); picture(R, B, 4.75, 2.10, .60, .76, 'fundador'); picture(R, B, 6.0, 2.62, .70, .52, 'paisagem2'); picture(R, L, 6.35 - 1.1, 2.62, .62, .48, 'navio'); bookc = at(-4.1, 0, -3.42, 0); R.add('darkwood', bookc(box(.9, 1.0, .40, .012)), 1.1); R.add('china', bookc(lathe([(0, 0), (.09, 0), (.10, .05), (.06, .16), (.03, .20), (0, .22)], 22), -.2, 1.0, 0), 1., walk=False); [cup(R, -4.05 + i * .16, 1.0, -3.36) for i in range(3)]
    # ---- stairs to the rooms, along the back on the right
    n = 11; sx = 1.55; zs = -3.05
    for i in range(n):
        x = sx + i * .28; h = (i + 1) * .175; R.add('darkwood', box(.30, .04, 1.15, .008), 1.25, x=x, y=h - .04, z=zs); R.add('boiserie', box(.27, h - .04, 1.12, .002), .80, x=x, z=zs); R.add('runner', box(.285, .010, .66, .003), 1., x=x, y=h, z=zs)
        R.add('darkwood', lathe([(.014, 0), (.024, .06), (.013, .14), (.026, .36), (.013, .54), (.020, .66), (.014, .80)], 8), 1.15, x=x, y=h, z=zs + .52, walk=i < 3)
    R.add('darkwood', tube([[sx - .05, .97, zs + .52], [sx + (n - 1) * .28 + .1, .97 + (n - .4) * .175, zs + .52]], .036, 9), 1.3, walk=False); R.add('darkwood', lathe([(.075, 0), (.075, .18), (.05, .22), (.06, .82), (.075, .88), (.075, 1.0), (.04, 1.04), (.065, 1.11), (0, 1.18)], 18), 1.2, x=sx - .20, z=zs + .52); R.door('quarto7', sx - .30, zs, -90)
    R.solid(sx - .2, 4.7, 3.7, -3.7, zs + .6); R.solid(-4.7, x1, 1.1, zc - .3, zc + .3)
    # ---- where guests wait, and where the party and the funeral met
    rug(R, .35, 1.35, 3.2, 2.3, 0); armchair(R, -3.55, 2.75, 128, 'velvet', 1.05, .95); armchair(R, -2.05, 3.05, 188, 'velvet', 1.05, .95); side_table(R, -2.85, 2.95, .27, .54); table_lamp(R, -2.85, .54, 2.95, 1.1, .85)
    suitcase(R, 1.85, 0, 3.22, 8); suitcase(R, 1.80, .42, 3.22, -6, .50, .34, .18, 2.36); suitcase(R, 2.42, 0, 3.10, -28, .44, .52, .17, 7.55)
    parrot(R, 1.55, 1.42, -.92, 28); q = P0(at(1.55, 0, -.92, 28), 0, 1.45, .1); R.spot('papagaio', q, [q[0] + .55, 1.62, q[2] + 1.05], [q[0], 1.40, q[2] - .05], 30, [2.0, .15])
    # the wreath that arrived before the body, its ribbon, a box of paper flags someone was told to take down
    P = at(4.42, 0, -1.55, -72); [R.add('wood', P(tube([[a, 0, b], [a * .3, 1.55, -.12]], .015, 6)), 1.2) for a, b in ((-.36, .12), (.36, .12), (0, -.42))]; wreath(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz).t(rx=-6), 0, 1.02, .06), .40); R.node('tex_faixa', P0(P, 0, .92, .20)); R.add('tex', P(sheet(.86, .17, .04).t(rz=-13).t(rx=-6), 0, .92, .19), 1., two=True, walk=False); R.end(); R.spot('coroa', P0(P, 0, 1.0, .1), P0(P, .15, 1.35, 1.75), P0(P, 0, .98, .1), 32)
    R.add('straw', box(.62, .34, .44, .012), .9, x=-4.25, z=.35); g = np.random.default_rng(5); FT = [(M([[-.10, 0, 0], [.10, 0, 0], [.10, -.27, 0], [0, -.19, 0], [-.10, -.27, 0]], [[0, 3, 1], [1, 3, 2], [0, 4, 3]]).t(ry=g.uniform(0, 360), rx=g.uniform(20, 160)).t(-4.25 + g.uniform(-.24, .24), .40 + g.uniform(0, .08), .35 + g.uniform(-.15, .15)), FLAGS[i % 6]) for i in range(24)]; R.many('dye', [a for a, _ in FT], [b for _, b in FT], two=True, walk=False)
    flags(R, (-4.62, 3.05, .4), (-1.6, 3.3, 3.55), .30); flags(R, (-1.6, 3.3, 3.55), (1.4, 3.35, 3.55), .35)
    hook_rack(R, F, 2.95, 1.80, .95, (('hat', 7.35), ('coat', 7.42), ('hat', 6.5), ('hat', 7.5))); picture(R, Rt, 2.35, 2.05, .95, .72, 'paisagem1'); picture(R, L, 4.05, 2.1, .62, .80, 'santo_antonio'); plant(R, 4.25, 3.25, 0, 'palm', .95, seed=2, potmat='terracotta'); plant(R, -4.3, 3.4, 0, 'fern', .85, seed=6, potmat='terracotta')
    P = at(-4.55, 1.28, .85, 90); R.add('darkwood', P(box(.42, .03, .16, .005), 0, 0, 0), 1.3, walk=False); saint(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m, a, b + .03, c, r, rx, rz), 1.05); candlestick(R, *P0(P, .14, .03, .02), h=.10, power=.2)
    for q in (3.6, 6.35): sconce(R, L, q, 2.15, .5)
    sconce(R, Rt, 3.55, 2.15, .5); sconce(R, F, 6.35, 2.2, .45); sconce(R, F, 3.05 - .35, 2.45, .3); chandelier(R, .3, 1.2, 2.72, 8, .50, 4.2, crystal=False); chandelier(R, -2.2, -2.3, 2.85, 5, .32, 1.7, crystal=False); R.moon((.3, -.7, -1), .7)
    R.person('leta', -1.35, -2.25, 8, 'stand'); R.person('tonico', 3.1, .35, -100, 'stand')
