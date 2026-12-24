"""The ballroom of the Grande Hotel Sereno, decorated for Saint Anthony's dance and then, in one afternoon, for a wake."""
import numpy as np
from kit import *
from props import *
from doors import doorway, gap
from rooms import room, sconce, panel
from wing import long_cloth, plate, column, candelabra, medallion
from hotel import FLAGS, wreath, buns, paper_lamp, P0
g0 = np.random.default_rng; ring = lambda r, y, n=44: np.c_[np.sin(np.linspace(0, 2 * np.pi, n)) * r, np.full(n, y), np.cos(np.linspace(0, 2 * np.pi, n)) * r]

def hang(R, put, pts, tone=7.34, mat='dye', sway=.03, seed=0):
    """Cloth thrown over something: pts are (q0, q1, y_top, y_bottom_at_q0, y_bottom_at_q1)."""
    q0, q1, y1, a, b = pts; nu, nv = int((q1 - q0) / .045) + 2, 20; u, t = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); lo = a + (b - a) * u + .05 * np.sin(u * 9 + seed)
    V = np.c_[(q0 + (q1 - q0) * u + .02 * np.sin(t * 5 + seed) * t).ravel(), (y1 + (lo - y1) * t).ravel(), (.03 + 1.5 * sway * (1 + np.sin(u * (q1 - q0) * 17 + 1.6 * t + seed + .8 * np.sin(u * 7 + seed)) + .35 * np.sin(u * (q1 - q0) * 41 + seed)) * (.35 + .65 * t)).ravel()]; R.add(mat, put(M(V, orient(V, grid_f(nu, nv), np.tile([0, 0, 1.], (len(V), 1)))), 0, 0), tone, two=True, walk=False)

def mourning_flags(R, a, b, sag=.4, n=None, black=2, seed=0):
    """Party flags, one in every few swapped for black paper."""
    a, b = np.array(a, float), np.array(b, float); d = b - a; n = n or int(np.linalg.norm(d) / .29); t = np.linspace(0, 1, 26); L = a + d * t[:, None]; L[:, 1] -= sag * 4 * t * (1 - t); R.add('ivory', tube(L, .006, 4), .8, cast=False, walk=False); ry = np.degrees(np.arctan2(-d[2], d[0])); F, T = [], []; g = g0(seed + 5)
    for i in range(n):
        u = (i + .5) / n; p = a + d * u; p[1] -= sag * 4 * u * (1 - u); z = g.uniform(-.05, .07); F.append(M([[-.115, 0, 0], [.115, 0, 0], [.115, -.31, z], [0, -.22, z * .8], [-.115, -.31, z]], [[0, 3, 1], [1, 3, 2], [0, 4, 3]]).t(*p, ry)); T.append(7.30 if i % black == 0 else FLAGS[(i + seed) % 6])
    R.many('dye', F, T, two=True, cast=False, walk=False)

def post(R, x, z, h, r):
    R.add('boiserie', box(r * 3, .30, r * 3, .012), 1.1, x=x, z=z); R.add('boiserie', lathe([(r * 1.4, .30), (r * 1.4, .36), (r * 1.1, .42), (r, .48), (r * 1.06, 1.20), (r * 1.25, 1.24), (r * 1.25, 1.30), (r, 1.34), (r * .84, h - .62), (r * 1.1, h - .58), (r * 1.1, h - .52), (r * .9, h - .48), (r * 1.7, h - .28), (r * 1.7, h - .20)], 30), 1.12, x=x, z=z); [R.add('gold', tube(ring(r * k, y) + [x, 0, z], .013, 6, caps=False), 1., walk=False) for k, y in ((1.27, 1.27), (1.12, h - .55))]

def torchere(R, x, z, h=1.32, power=.9):
    """A tall church candlestick with a thick candle that has been weeping for hours."""
    P = at(x, 0, z, 20); R.add('gold', P(lathe([(0, 0), (.17, 0), (.17, .02), (.13, .035), (.10, .07), (.035, .10), (.028, .20), (.050, .25), (.028, .30), (.020, h * .50), (.042, h * .54), (.020, h * .58), (.022, h - .10), (.045, h - .07), (.026, h - .04), (.085, h), (.080, h + .012), (0, h + .008)], 30)), 1., cast=False)
    c = .30 + .07 * np.sin(x * 9 + z * 5); R.add('ivory', P(lathe([(0, 0), (.034, 0), (.033, c - .01), (.024, c), (0, c - .012)], 20), 0, h + .008, 0), 1.12, walk=False); g = g0(int(abs(x * 31 + z * 17)))
    for i in range(6): a, l = i * 1.05 + g.uniform(-.2, .2), g.uniform(.05, c * .8); R.add('ivory', P(tube([[np.sin(a) * .031, c - .008, np.cos(a) * .031], [np.sin(a) * .036, c - l * .6, np.cos(a) * .036], [np.sin(a) * .036, c - l, np.cos(a) * .036]], [.003, .004, .007], 6), 0, h + .008, 0), 1.2, walk=False)
    R.node('fx', (0, 0, 0)); R.add('flame', P(lathe([(.001, 0), (.013, .020), (.007, .050), (0, .078)], 10), 0, h + c + .004, 0), 1.1, cast=False, walk=False); R.end(); R.light(x, h + c + .20, z, power, .06); R.light(x - .20, h + c * .5, z * .82, power * .16, .05)

def coffin(R, x, y, z, ry):
    """Eight-sided, varnished, with too many handles. The lid does not sit quite straight."""
    L, w0, w1, w2, H = 2.04, .20, .345, .17, .40; O = np.array([(-w0, -L / 2), (w0, -L / 2), (w1, -L * .16), (w2, L / 2), (-w2, L / 2), (-w1, -L * .16)]); P = at(x, y, z, ry)
    def ring_(k, h): return np.c_[O[:, 0] * k, np.full(6, h), O[:, 1] * (1 - (1 - k) * .34)]
    def shell(rows): V = np.concatenate([ring_(k, h) for k, h in rows]); return quads([[V[r * 6 + i], V[r * 6 + (i + 1) % 6], V[(r + 1) * 6 + (i + 1) % 6], V[(r + 1) * 6 + i]] for r in range(len(rows) - 1) for i in range(6)], .14)
    fix = lambda m, c=(0, .2, 0), s=1: M(m.v, orient(m.v, m.f, s * (m.v - np.array(c))), m.flat); dy = 1.12
    R.add('darkwood', P(fix(shell([(.90, 0), (.94, .02), (1., .10), (1., H - .05), (1.06, H - .045), (1.06, H)]))), .82); R.add('cloth', P(fix(shell([(.93, H), (.90, H - .02), (.86, .06)]), (0, .2, 0), -1)), 1.05, two=True); flo = ring_(.90, .06); R.add('cloth', P(fix(quads([[flo[5], flo[0], flo[1], flo[2]], [flo[5], flo[2], flo[3], flo[4]]], .14), (0, -1, 0))), .9)
    top = ring_(1.0, H + .002); inn = ring_(.93, H + .002); R.add('darkwood', P(fix(quads([[top[i], top[(i + 1) % 6], inn[(i + 1) % 6], inn[i]] for i in range(6)], .14), (0, -1, 0))), 1.3)
    for sg in (1, -1):
        for zz in (-.72, -.18, .40):
            q = np.interp(zz, [-L / 2, -L * .16, L / 2], [w0, w1, w2]) + .012; tl = np.degrees(np.arctan2(np.interp(zz, [-L / 2, -L * .17, -L * .15, L / 2], [w1 - w0, w1 - w0, w2 - w1, w2 - w1]) * sg, L * (.34 if zz < -L * .16 else .66)))
            R.add('gold', P(tube(curve([[0, .03, -.10], [.045, .0, -.075], [.05, -.02, 0], [.045, .0, .075], [0, .03, .10]], 16) * [sg, 1, 1], .010, 7), sg * q, H * .52, zz, tl), 1.1, walk=False); [R.add('gold', P(lathe([(0, .012), (.018, .010), (.028, 0)], 16).t(rz=-90 * sg), sg * q - sg * .012, H * .52 + .03, zz + k, tl), 1., walk=False) for k in (-.10, .10)]
    # what lies inside, under a sheet drawn up to the chin that is not there
    g = g0(3); sack = lambda a, b, h, l, s: cushion(a, h, l, 2.7, 16)
    for i, (zz, a, l, h) in enumerate(((-.62, .34, .46, .24), (-.14, .50, .48, .27), (.32, .38, .46, .24), (.72, .28, .40, .20))): R.add('straw', P(cushion(a, h, l, 2.6, 16), (-.015, .02, -.01, .01)[i], .06 + h * .46, zz, (4, -5, 6, -3)[i]), [1.15, 1.25, 1.1, 1.2][i], walk=False); R.add('ivory', P(tube(curve([[-.03, 0, 0], [0, .02, .01], [.03, 0, 0]], 8), .006, 5), 0, .06 + h * .95, zz + l * .42), .9, walk=False)
    B, T = [], []
    for i in range(420): zz = g.uniform(-.92, .92); q = np.interp(zz, [-1.02, -.33, 1.02], [.16, .29, .13]); B.append(P(M(ball(.0085, 1).v * [1.5, .8, 1], ball(.0085, 1).f), g.uniform(-q, q), .066 + abs(g.normal(0, .02)), zz, g.uniform(0, 360))); T.append(1.12 + g.uniform(0, .10))
    R.many('dye', B, T, walk=False)
    # somebody dressed it: a collar and a good knot on the sack where the chest would be, and a tear lower down
    ch = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz), -.015, .06 + .24 * .97, -.62 + .03); top_ = .06 + .27 * .97
    for sg in (1, -1): R.add('ivory', P(blade(.13, .055, .2, .1, 5, .1).t(rx=8).t(ry=sg * 118), sg * .01, .06 + .24 * .985, -.70), 1.35, two=True, walk=False)
    R.add('dye', P(M(ball(.024, 3).v * [1, .7, 1.1], ball(.024, 3).f), 0, .06 + .24 * 1.0, -.665), 3.46, walk=False); R.add('dye', P(extrude(np.array([(-.014, 0), (.014, 0), (.038, -.30), (0, -.35), (-.038, -.30)])[::-1], .008).t(rx=-90).t(rx=-3), 0, .06 + .24 * 1.01, -.655), 3.46, two=True, walk=False); [R.add('dye', P(box(.05, .003, .010, .001, base=False).t(ry=24), 0, top_ + .010 - .004 * k, -.60 + .062 * k), 4.75, walk=False) for k in range(4)]
    sp = [(g.normal(.10, .030) + .10 * u, .06 + .27 * (1.0 - .9 * u ** 2.4) + .006, -.10 + g.normal(0, .035) + .06 * u) for u in g.uniform(0, 1, 110)]; R.many('dye', [P(M(ball(.0100, 1).v * [1.5, .8, 1], ball(.0100, 1).f).t(ry=g.uniform(0, 360)), *q) for q in sp], [.05 + g.uniform(0, .10) for _ in sp], walk=False)
    # the lid
    R.node('tampa', P0(P, 0, H + .004, 0)); Q = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz).t(ry=5.5, rz=1.2), .045, H + .012, -.03)
    R.add('darkwood', Q(fix(shell([(1.05, 0), (1.05, .035), (.90, .085), (.70, .10)]), (0, -.5, 0))), .80); cap = ring_(.70, .10); R.add('darkwood', Q(fix(quads([[cap[5], cap[0], cap[1], cap[2]], [cap[5], cap[2], cap[3], cap[4]]], .14), (0, -1, 0))), .88); rim = ring_(1.05, .0); R.add('darkwood', Q(fix(quads([[rim[5], rim[0], rim[1], rim[2]], [rim[5], rim[2], rim[3], rim[4]]], .14), (0, 1, 0))), .8)
    R.add('gold', Q(box(.035, .014, .62, .004), 0, .10, -.22), 1.15, walk=False, cast=False); R.add('gold', Q(box(.24, .014, .035, .004), 0, .1005, -.36), 1.15, walk=False, cast=False); R.add('gold', Q(box(.20, .010, .085, .003), 0, .10, .34), 1., walk=False, cast=False); R.node('tex_plaquinha@tampa', P0(Q, 0, .115, .34)); R.add('tex', Q(plane(.185, .072, .03), 0, .1115, .34), 1., walk=False, cast=False); R.end(); R.end()

def easel(R, x, z, ry, tex, w=.58, h=.78, y=1.32):
    P = at(x, 0, z, ry); [R.add('wood', P(tube([[a, 0, b], [a * .25, y + .52, -.10]], .017, 7)), 1.1) for a, b in ((-.40, .16), (.40, .16), (0, -.52))]; R.add('wood', P(box(.74, .035, .07, .006), 0, y - h / 2 - .06, .035), 1.2, walk=False)
    F = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz).t(rx=-8), 0, y, .035); R.add('gilt', F(frame(w, h, .075, .045)), 1.2, walk=False); R.node('tex_' + tex, P0(F, 0, 0, .02)); R.add('tex', F(sheet(w, h, .05), 0, 0, .012), 1., walk=False); R.end(); R.add('darkwood', F(box(w, h, .012, .002, base=False), 0, 0, -.012), .7, walk=False)
    V = lambda u: np.c_[np.linspace(-.40, .42, 30), .36 + .06 * u + .03 * np.sin(np.linspace(0, 6, 30)) - np.linspace(0, .22, 30), np.full(30, .045 + .01 * np.sin(np.linspace(0, 9, 30)))]; m = np.concatenate([V(-1), V(0), V(1)]); R.add('dye', F(M(m, orient(m, grid_f(30, 3), np.tile([0, 0, 1.], (90, 1))))), 7.30, two=True, walk=False)   # a black sash across the corner
    return F

def ribbon_wreath(R, x, z, ry, tex, r=.40, y=1.05):
    P = at(x, 0, z, ry); [R.add('wood', P(tube([[a, 0, b], [a * .3, y + .52, -.12]], .015, 6)), 1.2) for a, b in ((-.36, .12), (.36, .12), (0, -.42))]; wreath(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz).t(rx=-6), 0, y, .06), r)
    R.node('tex_' + tex, P0(P, 0, y - .10, .20)); R.add('tex', P(sheet(.92, .18, .04).t(rz=-9).t(rx=-6), 0, y - .10, .275), 1., two=True, walk=False); R.end(); return P

def upright_piano(R, x, z, ry):
    P = at(x, 0, z, ry); W = 'darkwood'; R.add(W, P(box(1.46, 1.20, .34, .014), 0, 0, -.16), .95); R.add(W, P(box(1.50, .045, .42, .012), 0, 1.20, -.14), 1.25); R.add(W, P(box(1.46, .10, .34, .012), 0, .62, .16), 1.1); R.add(W, P(box(1.40, .04, .26, .010), 0, .72, .17), 1.35)
    for sg in (1, -1): R.add(W, P(box(.055, .16, .34, .010), sg * .70, .66, .16), 1.2); R.add(W, P(lathe([(.03, 0), (.045, .03), (.028, .08), (.042, .30), (.026, .54), (.045, .62)], 14), sg * .64, 0, .27), 1.15); R.add(W, P(frame(.52, .32, .03, .016), sg * .33, .98, .012), 1.35, walk=False); R.add('gold', P(tube(curve([[0, 0, 0], [0, -.02, .09], [0, .05, .11]], 10), .008, 6), sg * .58, 1.02, .02), 1., walk=False); candle = P0(P, sg * .58, 1.07, .13); R.add('ivory', lathe([(0, 0), (.012, 0), (.011, .10), (0, .10)], 10), 1.1, x=candle[0], y=candle[1], z=candle[2], walk=False)
    R.add(W, P(frame(1.24, .44, .035, .016), 0, .33, .012), 1.3, walk=False); [R.add('gold', P(box(.03, .012, .12, .004), k, .06, .08), 1., walk=False) for k in (-.09, .09)]; R.add('dye', P(box(1.50, .008, .30, .003), 0, 1.246, -.13), 7.36, walk=False); hang(R, lambda m, a=0, b=0, c=0, **k: P(m, a, b, c + .065), (-.42, .55, 1.25, .92, 1.02), 7.36, sway=.012)
    return P

@room(13.4, 10.4, 4.7)
def velorio(R):
    W, D = 6.7, 5.2; R.shell('parquet', beams=0, ctone=.95); K = dict(mat='damask', dado=1.10, dadomat='wood', trim='wood'); fw = (2.75, 6.10, 9.45)
    B, Rt, F, L = R.walls([[], [], [(q - .8, q + .8, .50, 3.30) for q in fw], [gap(3.55, 1.7, 2.5)]], **K)
    doorway(R, L, 3.55, 'recepcao', w=1.7, h=2.5, double=True); zd = D - 3.55
    for x in np.linspace(-W + 2.68, W - 2.68, 4): R.add('darkwood', box(.20, .20, 2 * D, .014, s=.4), 1., x=x, y=R.h - .20, z=0, walk=False)
    for q in fw:
        R.window(F, q, 1.6, .50, 2.8, 3, 6, None, mat='darkwood', view=3.); R.add('dye', F(box(1.72, .05, .30, .008), q, .44, .10), 6.3, walk=False)
        for sg in (1, -1):  # black over the hotel's red curtains
            hang(R, lambda m, a=0, b=0, c=0, s=sg, q=q: F(m, q + s * 1.03 + a, b, .10 + c), (-.24, .24, 3.62, .04, .04), 2.40, sway=.035, seed=q); hang(R, lambda m, a=0, b=0, c=0, s=sg, q=q: F(m, q + s * .86 + a, b, .17 + c), (-.17, .17, 3.60, .10, .10), 7.44, sway=.03, seed=q + 1)
        R.add('gold', F(tube([[-1.38, 3.64, .20], [1.38, 3.64, .20]], .022, 10), q, 0), 1., walk=False); [R.add('gold', F(ball(.05, 2), q + s * 1.40, 3.64, .20), 1., walk=False) for s in (1, -1)]
        X = np.linspace(-1, 1, 60); V = np.concatenate([np.c_[X * 1.26, 3.62 - y * (.30 + .16 * np.abs(np.cos(X * np.pi * 1.5))), .25 + .025 * np.sin(X * 34) * y] for y in np.linspace(0, 1, 7)]); R.add('dye', F(M(V, orient(V, grid_f(60, 7), np.tile([0, 0, 1.], (len(V), 1)))), q, 0), 7.42, two=True, walk=False)
        p = P0(F, q, 1.9, .5); R.light(*p, .75, .3)
    R.wspot('janelas', F, 6.10, 1.75, 2.9, 44, .5, .05); R.spots['janelas']['stand'] = [.6, 3.9]
    # ---- the little stage where the band was going to play
    x0 = 4.75; zs = 3.1; R.add('planks', box(W - x0, .34, 2 * zs, .012, s=.3), 1.05, x=(x0 + W) / 2, z=0); R.add('darkwood', box(.05, .36, 2 * zs + .08, .010, s=.3), 1.2, x=x0 - .02, z=0); R.many('gold', [ball(.028, 1).t(x0 - .055, .20, z) for z in np.linspace(-zs + .2, zs - .2, 18)], [1.] * 18, walk=False)
    R.add('darkwood', box(.36, .17, 1.2, .010), 1.1, x=x0 - .20, z=-2.1); mk = D  # q along the right wall runs from the back
    R.node('tex_telao', P0(Rt, mk, 2.10, .06)); R.add('tex', Rt(sheet(4.9, 2.75, .16), mk, 1.92, .05), 1., walk=False); R.end(); R.add('gilt', Rt(frame(4.9, 2.75, .13, .07), mk, 1.92, .04), 1.1, walk=False)
    hang(R, lambda m, a=0, b=0, c=0: Rt(m, mk + a, b, .13 + c), (-2.62, 2.62, 3.62, 1.36, 3.02), 7.46, sway=.035, seed=2)   # and the black cloth that did not quite cover it
    for sg in (1, -1): hang(R, lambda m, a=0, b=0, c=0, s=sg: Rt(m, mk + s * 2.86 + a, b, .22 + c), (-.36, .36, 3.80, .36, .36), 2.46, sway=.05, seed=sg); post(R, x0 + .28, sg * (zs + .42), R.h, .13)
    X = np.linspace(-1, 1, 90); V = np.concatenate([np.c_[X * 3.24, 3.86 - y * (.34 + .20 * np.abs(np.cos(X * np.pi * 2.5))), .34 + .035 * np.sin(X * 60) * y] for y in np.linspace(0, 1, 8)]); R.add('dye', Rt(M(V, orient(V, grid_f(90, 8), np.tile([0, 0, 1.], (len(V), 1)))), mk, 0), 2.54, two=True, walk=False); R.add('gold', Rt(tube([[-3.26, 3.86, .32], [3.26, 3.86, .32]], .024, 10), mk, 0), 1., walk=False)
    g = g0(12); [R.add('straw', box(.80, .38, .44, .03), [.95, 1.1, 1.][i], x=x, y=.34 + y, z=z, ry=r) for i, (x, y, z, r) in enumerate(((5.75, 0, -2.45, 82), (5.80, .38, -2.40, 96), (5.55, 0, -1.75, 60)))]
    P = at(5.75, .34, 2.30, -78); [R.add('wood', P(box(.05, 1.75, .04, .004), k, 0, -.05), 1.) for k in (-.55, .55)]; R.node('tex_noivos', P0(P, 0, .9, 0)); R.add('tex', P(sheet(1.24, 1.66, .08), 0, .90, 0), 1., two=True, walk=False); R.end()   # the painted bride and groom with holes for faces
    # ---- the coffin, on its trestles, and everything a coffin brings along
    cx, cz, cy = 3.05, 0., .66
    for zz in (-.62, .62): R.add('darkwood', box(.78, .06, .10, .008), 1.1, x=cx, y=cy - .06, z=zz); [R.add('darkwood', tube([[cx + s * .20, cy - .04, zz], [cx + s * .36, 0, zz + k * .16]], .020, 7), 1.) for s in (1, -1) for k in (1, -1)]
    nu = 170; a = np.linspace(0, 1, nu, endpoint=False); per = np.array([(-.44, -1.08), (.44, -1.08), (.44, 1.08), (-.44, 1.08), (-.44, -1.08)]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(per, axis=0), axis=1))]; C = np.c_[np.interp(a * s[-1], s, per[:, 0]), np.interp(a * s[-1], s, per[:, 1])]; N = norm(C * [1.6, .6]); rows = []
    for t in np.linspace(0, 1, 9): o = .004 + t * (.05 + .030 * np.sin(a * 2 * np.pi * 34)); rows.append(np.c_[cx + C[:, 0] + N[:, 0] * o, np.full(nu, cy + .004 - t * (cy - .05)), cz + C[:, 1] + N[:, 1] * o])
    V = np.concatenate(rows); R.add('dye', M(V, orient(V, grid_f(nu, 9, True), V - [cx, 0, cz])), 7.32, two=True); q = plane(.88, 2.16, .12); q.uv = None; R.add('dye', q, 7.40, x=cx, y=cy + .004, z=cz); R.many('gold', [ball(.013, 1).t(*(rows[-1][i] + [0, .015, 0])) for i in range(0, nu, 3)], [1.] * len(range(0, nu, 3)), walk=False)
    coffin(R, cx, cy + .006, cz, 180); R.spot('caixao', [cx, cy + .46, cz], [cx - 1.05, 2.05, cz + .35], [cx, cy + .30, cz - .02], 46, [cx - 1.0, cz + .30])
    for x, z in ((cx - .72, -1.38), (cx + .78, -1.38), (cx - .72, 1.38), (cx + .78, 1.38)): torchere(R, x, z)
    P = at(cx + .86, 0, 0, -90); R.add('darkwood', P(box(.40, .07, .30, .010)), 1.2); R.add('darkwood', P(box(.28, .06, .20, .008), 0, .07, 0), 1.3); R.add('darkwood', P(box(.065, 1.86, .045, .006), 0, .12, 0), 1.1); R.add('darkwood', P(box(.86, .065, .045, .006), 0, 1.50, 0), 1.1); [R.add('gold', P(ball(.035, 2), a, b, 0), 1.1, walk=False) for a, b in ((.43, 1.532), (-.43, 1.532), (0, 1.99))]; R.add('gold', P(lathe([(.10, .002), (.105, .012), (.125, .004)], 30).t(rx=90), 0, 1.53, .022), 1., walk=False)
    for i, (x, z, k, t) in enumerate(((cx - .10, -1.66, 1.05, 5.93), (cx + .15, 1.70, 1.05, 5.93), (cx - .50, -2.20, .92, 4.82), (cx + 1.15, 1.95, .95, 2.78), (cx + 1.15, -1.9, .95, 2.78))): h = (.52, .52, .34, .40, .40)[i]; R.add('darkwood', box(.30, h, .30, .012), 1.05, x=x, z=z); flowers(R, x, h, z, k, t, i + 3, 'terracotta' if i > 1 else 'china')
    q = np.linspace(-1, 1, 24); [R.add('petal', blade(.05, .035, .3, .5, 4), 1. + .4 * (i % 2), x=cx - .5 + g.uniform(-.7, .9), y=.012, z=g.uniform(-1.9, 1.9), ry=g.uniform(0, 360), walk=False, two=True) for i in range(20)]
    # the kneeler
    P = at(1.75, 0, -.50, 90); R.add('darkwood', P(box(.62, .14, .30, .012), 0, 0, -.16), 1.1); R.add('velvet', P(cushion(.54, .08, .26, 4, 14), 0, .17, -.16), .95); [R.add('darkwood', P(box(.05, .82, .07, .008), s * .28, 0, .16), 1.15) for s in (1, -1)]; R.add('darkwood', P(box(.68, .045, .22, .010), 0, .82, .14), 1.3); R.add('darkwood', P(box(.52, .40, .02, .003), 0, .26, .16), .9); R.add('ivory', P(box(.11, .02, .15, .004), .08, .866, .14, 12), .9, walk=False); a = np.linspace(0, 6.283, 34); R.many('ink', [P(ball(.006, 1), -.13 + np.sin(t) * .055, .872, .14 + np.cos(t) * .035) for t in a], [1.6] * 34, walk=False)
    # the cushion on which two things lay until twenty to nine
    sx, sz = 2.05, 1.62; R.add('gilt', lathe([(0, 0), (.20, 0), (.19, .03), (.07, .08), (.045, .16), (.07, .30), (.05, .50), (.08, .74), (.21, .80), (.21, .84), (0, .84)], 30), 1.05, x=sx, z=sz); R.add('velvet', cushion(.36, .09, .32, 3.4, 20), 1.05, x=sx, y=.885, z=sz, ry=14, walk=False); [R.add('gold', lathe([(0, .02), (.014, .012), (.010, 0), (.016, -.05), (0, -.05)], 10), 1.1, x=sx + a, y=.885, z=sz + b, walk=False) for a, b in ((.20, .11), (-.12, .20), (.12, -.20), (-.20, -.11))]
    e = at(sx + .055, .925, sz - .02, -18); R.node('item_estojo', P0(e, 0, .03, 0)); R.add('leather', e(box(.10, .032, .085, .006)), .55, walk=False); R.add('velvet', e(cushion(.082, .014, .068, 4, 12), 0, .034, 0), .8, walk=False); R.add('gold', e(frame(.10, .085, .004, .004).t(rx=90), 0, .031, 0), 1.1, walk=False); R.add('leather', e(box(.10, .026, .085, .006).t(rx=-104), 0, .045, -.060), .55, walk=False); R.add('ivory', e(sheet(.084, .070, .04).t(rx=-14), 0, .078, -.040), .95, two=True, walk=False); R.end()
    R.node('tex_marca_papel', (sx - .07, .932, sz + .03)); R.add('tex', plane(.105, .140, .03), 1., x=sx - .062, y=.9385, z=sz + .035, ry=30, walk=False); R.end(); R.spot('almofada', [sx, .93, sz], [sx - .42, 1.52, sz + .42], [sx, .92, sz], 36, [sx - .75, sz + .55])
    easel(R, 4.02, -2.75 + .55, -62, 'retrato_v'); q = P0(at(4.02, 0, -2.2, -62), 0, 1.32, .05); R.spot('retrato', q, P0(at(4.02, 0, -2.2, -62), .05, 1.50, 1.75), q, 34, [3.05, -2.80])
    # ---- wreaths, each with an opinion
    for i, (x, z, r, t) in enumerate(((3.92, 2.62, -118, 'faixa2'), (2.75, 3.30, -150, 'faixa3'))): P = ribbon_wreath(R, x, z, r, t, .40 - .03 * i); q = P0(P, 0, .98, .12); R.spot('coroa' + str(i + 2), q, P0(P, .10, 1.35, 1.7), q, 34)
    # ---- chairs from every room of the hotel, left as people jumped up and ran to the windows
    rug(R, -2.05, zd, 6.4, 1.35, 0, 'runner', .010)
    C = [(.30, -1.65, 92, 'velvet'), (.28, -2.40, 78, 'straw'), (.45, -3.15, 95, 'leather'), (.55, .55, 60, 'velvet'), (.25, 3.05, 24, 'straw'), (-1.05, 3.35, -4, 'velvet'), (-.85, -1.70, 88, 'leather'), (-.95, -2.45, 97, 'velvet'), (-.80, -.90, 108, 'straw'), (-2.35, 3.05, 40, 'straw'), (-2.05, -.85, 76, 'velvet'), (-2.10, -1.75, 93, 'straw'), (.35, -.85, 84, 'leather')]
    for x, z, r, m in C: chair(R, x, z, r, m)
    P = at(-.85, .53, -1.70, 60); R.add('ivory', P(box(.17, .002, .17, .0005), 0, .005, 0, 20), 1.15, walk=False); P = at(-2.10, .53, -1.75, 30); R.add('dye', P(lathe([(0, .11), (.07, .11), (.085, .09), (.09, .012), (.16, .004), (.165, 0), (.09, 0), (0, 0)], 26)), 7.36, walk=False); R.add('dye', P(lathe([(.0915, .014), (.0905, .038)], 26)), 2.4, walk=False)   # a handkerchief, a hat
    fan = [M([[0, 0, 0], [np.sin(t) * .19, .19 * np.cos(t), .006 * (i % 2)], [np.sin(t + .2) * .19, .19 * np.cos(t + .2), .006 * ((i + 1) % 2)]], [[0, 2, 1]]).t(rx=90) for i, t in enumerate(np.arange(-1., 1., .2))]; R.many('dye', [at(.28, .535, -2.40, 80)(m) for m in fan], [2.6 + .1 * (i % 2) for i in range(len(fan))], two=True, walk=False)
    # ---- along the back wall: supper, because grief is hungry work
    tx, tz = -2.35, -4.42; long_cloth(R, tx, tz, 3.5, .86, seed=2); P = at(tx, .785 - .97, tz - .30, 0); buns(R, lambda m, a=0, b=0, c=0, *r, **k: P(m, a * 1.05 - .55, b, c, *r, **k)); y = .785
    for r_, h_, y_ in ((.21, .11, y + .07), (.14, .09, y + .18)): R.add('cake', lathe([(0, 0), (r_, 0), (r_ + .004, h_ * .5), (r_, h_ - .012), (r_ - .014, h_), (0, h_)], 40), 1.1, x=tx + .92, y=y_, z=tz + .02, walk=False); n = int(r_ * 80); R.many('cake', [ball(.016, 1).t(tx + .92 + np.sin(a) * r_, y_ + .012, tz + .02 + np.cos(a) * r_) for a in np.linspace(0, 6.283, n, endpoint=False)], [1.4] * n, walk=False)
    R.add('china', lathe([(0, 0), (.10, 0), (.04, .02), (.035, .05), (.23, .062), (.24, .072), (0, .068)], 34), 1., x=tx + .92, y=y, z=tz + .02, walk=False); R.add('dye', at(tx + .92, y + .275, tz + .02, 25)(box(.03, .085, .03, .004)), 2.6, walk=False); R.add('dye', ball(.018, 1), 1.75, x=tx + .92, y=y + .372, z=tz + .02, walk=False)   # Saint Anthony lost a little of himself on the way
    for i in range(3): bottle(R, tx + 1.30 + .11 * i, y, tz - .20 + .05 * (i % 2), .30 + .02 * i)
    for i in range(7): R.add('glass', lathe([(0, .004), (.018, .004), (.024, .055), (.022, .055), (.016, .010), (0, .010)], 14), 1., x=tx + 1.24 + .085 * (i % 4), y=y, z=tz + .06 + .10 * (i // 4), walk=False, two=True, cast=False)
    for i in range(4): plate(R, tx - 1.45 + .02 * (i % 2), y + .012 * i, tz + .12, .115)
    R.add('copper', lathe([(0, 0), (.16, 0), (.20, .05), (.21, .16), (.20, .17), (.19, .05), (0, .03)], 30), 1.1, x=tx - 1.45, y=y, z=tz - .20, walk=False); R.add('ivory', lathe([(0, .13), (.19, .13)], 26), 1.05, x=tx - 1.45, y=y, z=tz - .20, walk=False); candelabra(R, tx + .30 + .12, y, tz - .24, .42, .8); R.spot('mesa', [tx, .85, tz], [tx + .55, 1.85, tz + 2.0], [tx + .05, .90, tz], 46, [tx + .5, tz + 1.05])
    # ---- the mirror, covered as it should be
    R.add('gilt', B(frame(1.62, 1.95, .13, .07), 4.35, 2.42, .03), 1.15, walk=False); R.add('mirror', B(sheet(1.60, 1.93, .2), 4.35, 2.42, .035), 1., walk=False); hang(R, lambda m, a=0, b=0, c=0: B(m, 4.35 + a, b, .09 + c), (-.98, .95, 3.56, 1.72, 1.30), 7.46, sway=.028, seed=4); R.wspot('espelho', B, 4.35, 2.25, 2.7, 42, .1, .0); R.spots['espelho']['stand'] = [-2.3, -3.1]
    # ---- piano, closed; clock, stopped
    P = upright_piano(R, 1.55, -4.78, 0); candelabra(R, 1.10, 1.25, -4.92, .34, .55); R.node('tex_partitura', P0(P, .12, 1.0, .05)); R.add('tex', P(sheet(.40, .29, .05).t(rx=-10), .06, 1.42, -.02), 1., two=True, walk=False); R.end(); st = at(1.55, 0, -3.95); R.add('velvet', st(cushion(.40, .09, .32, 4, 14), 0, .47, 0), .9); [R.add('darkwood', st(lathe([(.018, 0), (.026, .10), (.016, .30), (.024, .44)], 10), a, 0, b), 1.) for a in (.15, -.15) for b in (.11, -.11)]
    q = P0(P, .06, 1.42, 0); R.spot('partitura', q, P0(P, .10, 1.62, .95), q, 32, [1.95, -3.75]); grandfather(R, -5.55, -4.88, 0); R.spot('relogio', [-5.55, 1.86, -4.72], [-5.35, 1.78, -3.25], [-5.55, 1.72, -4.8], 36, [-5.2, -3.6]); bw = at(-5.55, 1.42, -4.68); [R.add('dye', bw(tube(curve([[0, 0, 0], [s * .10, .06, .01], [s * .13, 0, .02], [s * .08, -.03, .01], [0, 0, 0]], 16), .011, 6)), 7.30, walk=False) for s in (1, -1)]; [R.add('dye', bw(tube([[0, 0, .01], [s * .05, -.22, .02]], .010, 5)), 7.30, walk=False) for s in (1, -1)]
    # ---- left wall: the book everybody signs, the price of tears, coats
    P = at(-5.55, 0, .20 - .55, 90); R.add('darkwood', P(box(.46, .06, .40, .010)), 1.1); R.add('darkwood', P(lathe([(.09, .05), (.05, .12), (.035, .3), (.06, .55), (.035, .8), (.06, .98)], 18)), 1.1); T = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz).t(rx=24), 0, 1.04, 0); R.add('darkwood', T(box(.62, .035, .46, .008)), 1.3); R.add('darkwood', T(box(.62, .05, .03, .005), 0, .0, .22), 1.4); R.add('leather', T(box(.54, .02, .38, .005), 0, .035, -.01), .5, walk=False); R.node('tex_condolencias', P0(T, 0, .07, 0)); R.add('tex', T(plane(.50, .35, .03), 0, .062, -.01), 1., walk=False); R.end(); R.many('ivory', [T(box(.245, .010, .35, .003), s * .128, .050, -.01) for s in (1, -1)], [1.] * 2, walk=False); q = P0(T, 0, .06, 0); R.spot('condolencias', q, P0(P, .05, 1.78, .62), q, 34)
    R.add('gold', P(lathe([(0, 0), (.026, 0), (.028, .034), (.012, .040)], 14), .24, 1.09, -.16), 1., walk=False); R.add('petal', P(tube(curve([[0, .03, 0], [.02, .15, .02], [.06, .26, .03]], 10), np.interp(np.linspace(0, 1, 10), [0, .4, .8, 1], [.002, .004, .017, .001]), 6), .24, 1.09, -.16), 1.4, walk=False)
    hook_rack(R, L, 7.05, 1.80, 1.25, (('hat', 7.4), ('coat', 7.42), ('coat', 6.36), ('hat', 6.5), ('hat', 7.35))); picture(R, L, 5.55, 2.42, .80, .60, 'paisagem1'); plant(R, -6.15, 4.65, 0, 'palm', 1.05, seed=4, potmat='terracotta')
    side_table(R, 3.05, -3.55, .24, .62); c = at(3.05, .62, -3.55, -24); R.add('wood', c(tube([[0, 0, -.05], [0, .20, -.09]], .006, 5)), 1., walk=False); R.node('tex_tabela', P0(c, 0, .14, 0)); R.add('tex', c(sheet(.24, .32, .04).t(rx=-10), 0, .17, 0), 1., two=True, walk=False); R.end(); R.add('china', c(lathe([(0, .004), (.05, .004), (.07, .02), (.066, .02), (.045, .010), (0, .010)], 22), .13, 0, .10), 1., walk=False); [R.add('gold', c(lathe([(0, 0), (.012, 0), (.012, .002), (0, .002)], 12), .12 + .012 * i, .010 + .002 * i, .10), 1.2, walk=False) for i in range(4)]; q = P0(c, 0, .16, 0); R.spot('tabela', q, P0(c, .04, .42, .85), q, 30, [2.75, -2.95])
    # ---- above: half a party
    for i, (x, bl) in enumerate(((-5.2, 3), (-3.55, 2), (-1.9, 3), (-.25, 2), (1.4, 2))): mourning_flags(R, (x, 4.42, -D + .1), (x + .25, 4.42, D - .1), .42 + .05 * (i % 2), None, bl, i)
    mourning_flags(R, (3.0, 4.42, -D + .1), (2.6, .34, -4.75), .10, 14, 9, 7); paper_lamp(R, -4.4, 3.55, -2.9, 1.2, 2.62, .5); paper_lamp(R, -4.35, 3.62, 3.4, 1.15, 3.62, .5); paper_lamp(R, .55, 3.55, 3.5, 1.2, 1.72, .5); paper_lamp(R, .5, 3.6, -3.3, 1.1, .62)
    P = at(-3.55, 0, 4.15, 18); [R.add('wood', P(tube([[s * .30, 0, k * .42], [s * .20, 2.05, k * .05]], .022, 7)), 1.15) for s in (1, -1) for k in (1, -1)]; [R.add('wood', P(box(.60 - .035 * i, .03, .11, .005), 0, .30 + .34 * i, .36 - .061 * i), 1.25, walk=i < 2) for i in range(6)]; R.add('wood', P(box(.46, .035, .24, .006), 0, 2.05, 0), 1.3, walk=False)
    R.add('straw', P(box(.36, .20, .20, .010), 0, 2.085, 0), .95, walk=False); FT = [(M([[-.10, 0, 0], [.10, 0, 0], [.10, -.27, 0], [0, -.19, 0], [-.10, -.27, 0]], [[0, 3, 1], [1, 3, 2], [0, 4, 3]]).t(ry=g.uniform(0, 360), rx=g.uniform(20, 160)).t(g.uniform(-.13, .13), 2.29 + g.uniform(0, .06), g.uniform(-.06, .06))) for i in range(16)]; R.many('dye', [P(m) for m in FT], [7.3 if i % 3 else FLAGS[i % 6] for i in range(16)], two=True, walk=False)
    chandelier(R, -1.9, .1, 3.05, 10, .66, 5.0); medallion(R, -1.9, .1, .75)
    for q in (1.9, 7.2): sconce(R, B, q, 2.35, .6)
    for q in (1.35, 9.25 - .6): sconce(R, L, q, 2.35, .6)
    sconce(R, Rt, 1.05, 2.35, .6); sconce(R, Rt, 2 * D - 1.05, 2.35, .6); sconce(R, F, 4.42, 2.45, .5); sconce(R, F, 7.78, 2.45, .5); R.light(5.6, 3.4, 0, 2.2, .2); R.moon((.15, -.6, -1), .55); R.light(cx - 1.25, .95, -1.75, .30, .1); R.light(cx - 1.0, .95, 2.2, .30, .1)
    R.solid(x0, W, 4.7, -zs - .1, zs + .1); R.solid(cx - .5, cx + .5, 1.3, -1.2, 1.2); R.solid(tx - 1.8, tx + 1.8, 1.2, -D, tz + .45)
    R.person('jussara', 1.10, -1.45, 85, 'clasp'); R.person('vidal', 1.15, 2.35, 128, 'hands'); R.person('anacleto', -4.6, 2.85 + .15, 118, 'stand'); R.person('barros', -4.50, -3.55, 48, 'stand')
