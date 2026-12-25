"""Chapter 5, the Colégio São Longuinho: the first case by daylight. A school in the holidays, with five children in it, or so says the register."""
import numpy as np
from kit import *
import props
from props import *
from doors import doorway, gap
from rooms import room
from ward import P0, oil, globe_lamp, label, tall
from clinic import skeleton
from train import tex, flat, g_
OCHRE, LINE, WHITE, YARD = 4.60, 3.38, 5.92, 5.5      # glass of tone YARD shows the playground (paints.js, recreio)

def sash(R, put, q, w=1.5, y=1.02, h=2.10, ajar=0, side=1):
    """A school window: white, wide, three panes by four, one leaf ajar because somebody was hot."""
    for x in (-w / 2, w / 2): R.add('dye', put(box(.08, h + .12, .17, .006), q + x, y - .05, -.04), WHITE)
    R.add('dye', put(box(w + .26, .10, .09, .010), q, y + h, .02), WHITE + .03); R.add('stone', put(box(w + .28, .055, .26, .012), q, y - .07, .06), 1.4); R.add('dye', put(box(.05, h, .05, .004), q, y, -.06), WHITE)
    for k in (.25, .5, .75): R.add('dye', put(box(w, .032, .04, .004), q, y + h * k, -.06), WHITE)
    for s in (-1, 1): R.add('dye', put(box(.028, h, .034, .004), q + s * w * .25, y, -.06), WHITE)
    R.add('night', put(sheet(w, h, .3), q, y + h / 2, -.085), YARD, cast=False)
    if ajar: # a leaf swung into the room, with its brass hook
        c, s = np.cos(np.radians(ajar)), np.sin(np.radians(ajar)); f = lambda m: put(m.t(-side * w / 4).t(ry=side * ajar), q + side * w / 2 - side * .02, y + h * .5, -.03); hh = h * .5 - .03
        [R.add('dye', f(box(.045, hh, .036, .004).t(x)), WHITE + .02) for x in (-w / 4 + .02, w / 4 - .02)]; [R.add('dye', f(box(w / 2, .045, .036, .004).t(0, b)), WHITE + .02) for b in (0, hh / 2 - .02, hh - .045)]; R.add('glass', f(sheet(w / 2 - .06, hh - .06, .4).t(0, hh / 2)), 1., cast=False, two=True, walk=False)

def sunbeam(R, z, y, w, h, x, d, L=3.4, tone=.8):
    """beam(), for a window in the right-hand wall."""
    d = np.array(d, float); d /= np.linalg.norm(d)
    for k in (-.32, 0, .32): a = np.array([[x, y + h, z + k * w - .10 * w], [x, y, z + k * w + .10 * w]]); V = np.array([a[0], a[0] + d * L, a[1] + d * L, a[1]]); R.add('beam', M(V, [[0, 1, 2], [0, 2, 3]], False, np.array([[0, 0], [1, 0], [1, 1], [0, 1.]])), tone, cast=False, two=True, walk=False, tess=None)

def cornice(R, puts, y=None):
    """Plain mouldings, painted when there is paint left, and a rail to hang things from."""
    y = y or R.h
    for put, l in zip(puts, (R.w, R.d, R.w, R.d)): R.add('ivory', put(box(l, .07, .13, .010, s=.6), l / 2, y - .07, .065), 1.12, walk=False); R.add('ivory', put(box(l, .06, .07, .010, s=.6), l / 2, y - .13, .035), 1.0, walk=False); R.add('wood', put(box(l, .035, .030, .006, s=.6), l / 2, y - .52, .015), 1.3, walk=False)

def carteira(R, x, z, ry, seed=0, goods=''):
    """A desk for two on iron legs, with the bench of the one in front. Generations have signed it with a compass point."""
    P = at(x, 0, z, ry); g = g_(900 + seed); t = g.uniform(1.02, 1.22); w = 1.12; T = lambda m, a=0, b=0, c=0, r=0: P(m.t(a, b, c, r).t(rx=8), 0, .70, -.02)
    R.add('wood', T(box(w, .028, .42, .008)), t); R.add('wood', P(box(w, .026, .09, .005), 0, .728, -.265), t * 1.08); R.add('wood', P(box(w - .06, .018, .34, .004), 0, .56, -.05), t * .8); R.add('wood', P(box(w - .06, .15, .016, .004), 0, .56, -.225), t * .9)
    for s in (-1, 1):
        f = lambda pts, r=.014: R.add('iron', P(tube(curve(pts, 12), r, 7)), 1.2); X = s * (w / 2 - .06); f([[X, .70, -.24], [X, .42, -.10], [X, .16, -.24], [X, .02, -.30]]); f([[X, .68, .14], [X, .40, .02], [X, .16, .16], [X, .02, .26]]); f([[X, .16, -.22], [X, .10, .0], [X, .16, .15]], .010); R.add('iron', P(tube(np.c_[np.full(20, X), .40 + .055 * np.sin(np.linspace(0, 6.28, 20)), -.045 + .055 * np.cos(np.linspace(0, 6.28, 20))], .008, 6)), 1.2, walk=False)
        R.add('china', P(lathe([(0, 0), (.020, 0), (.026, .010), (.021, .012), (.016, .002)], 16), s * .28, .753, -.265), 1.1, walk=False); R.add('ink', P(lathe([(0, 0), (.015, 0)], 12), s * .28, .7585, -.265), 1., walk=False, cast=False)
    B = lambda m, a=0, b=0, c=0: P(m, a, b, c + .56); R.add('wood', B(box(w - .04, .026, .28, .008), 0, .43), t * 1.05); [R.add('wood', B(box(w - .04, .085, .020, .006).t(rx=-9), 0, b, .155 + (b - .55) * .16), t) for b in (.56, .69)]
    for s in (-1, 1): X = s * (w / 2 - .12); R.add('iron', B(tube(curve([[X, .02, -.12], [X, .22, -.02], [X, .43, -.10]], 9), .013, 7)), 1.2); R.add('iron', B(tube(curve([[X, .02, .16], [X, .24, .08], [X, .43, .11], [X, .60, .150], [X, .775, .180]], 14), .013, 7)), 1.2)
    top = lambda m, a, c, r=0: T(m, a, .029, c, r)
    if 'l' in goods: R.add('dye', top(box(.16, .018, .22, .003), -.26, .02, 9), g.choice([2.42, 3.44, 7.42, 1.5]), walk=False); R.add('ivory', top(box(.15, .012, .21, .002).t(0, .003), -.256, .02, 9), 1.05, walk=False)
    if 'c' in goods: R.add('ivory', top(box(.30, .006, .21, .001), .22, .03, -6), 1.1, walk=False); R.add('wood', top(tube([[0, .012, 0], [.13, .012, .03]], .0045, 6), .24, .02), 1.5, walk=False); [R.add('ink', top(box(g.uniform(.05, .11), .0008, .0022, .0002), .13 + (i % 2) * .15, -.045 + .021 * (i // 2), -6).t(0, .0075), .6, walk=False, cast=False) for i in range(12)]
    if 'm' in goods: R.add('dye', P(M(ball(.040, 3).v * [1, .92, 1], ball(.040, 3).f), .02, .790, -.15), 2.48, walk=False); R.add('wood', P(tube([[0, 0, 0], [.004, .020, .002]], .002, 5), .02, .822, -.15), .8, walk=False); R.add('leaf', P(blade(.03, .008, .3, .6, 5, .1), .022, .835, -.15, 40), 1., two=True, walk=False)
    if 'b' in goods: Q = lambda m, a=0, b=0, c=0: P(m, a - .47, b, c + .30); R.add('leather', Q(box(.10, .25, .32, .02), 0, .06), 1.5, walk=False); R.add('leather', Q(box(.112, .15, .33, .02), 0, .17), 1.2, walk=False); [R.add('gold', Q(box(.006, .03, .022, .002), -.058, .17, c), 1., walk=False) for c in (-.09, .09)]; R.add('leather', Q(tube(curve([[0, .31, -.10], [0, .44, 0], [0, .31, .10]], 10), .008, 6)), 1., walk=False)
    if 'p' in goods: # a paper boat
        V = np.array([[-.07, .045, 0], [.07, .045, 0], [-.04, 0, .018], [.04, 0, .018], [-.04, 0, -.018], [.04, 0, -.018], [0, .075, 0], [0, .012, .0]]); R.add('ivory', T(M(V, [[0, 2, 3], [0, 3, 1], [0, 5, 4], [0, 1, 5], [2, 4, 5], [2, 5, 3], [2, 3, 6], [4, 6, 5]], True), .30, .030, -.08, 28), 1.15, two=True, walk=False)
    return P

def satchels(R, put, q, n=6, y=1.18, tones=(2.40, 3.42, 7.44, 1.48, 4.52, 6.4), gone=()):
    """Coat pegs at a child's height. Five smocks, and a peg with nothing on it that is as worn as the others."""
    w = n * .30; R.add('wood', put(box(w, .12, .028, .008), q, y, .014), 1.15, walk=False)
    for i in range(n):
        x = q + (i - (n - 1) / 2) * .30; R.add('gold', put(tube(curve([[0, 0, .02], [0, -.02, .07], [0, .025, .09]], 8), .007, 6), x, y + .05), 1., walk=False)
        if i in gone: continue
        nu, nv = 30, 16; u, v = np.meshgrid(np.linspace(0, 2 * np.pi, nu, endpoint=False), np.linspace(0, 1, nv)); wd = .028 + .070 * sstep(0, .16, v) + .034 * v; V = np.c_[(np.sin(u) * wd).ravel(), (-v * .60).ravel(), (.082 + np.cos(u) * (.022 + .026 * sstep(0, .2, v)) * (1 + .28 * np.sin(u * 5 + v * 2 + i))).ravel()]; R.add('dye', put(M(V, orient(V, grid_f(nu, nv, True), V - [0, 0, .082])), x, y + .035), tones[i % len(tones)], two=True, walk=False)
        [R.add('ivory', put(blade(.075, .030, 0, 0, 5, .1).t(rx=90).t(rz=s * 28), x + s * .020, y - .005, .150), 1.1, two=True, walk=False) for s in (-1, 1)]

def dunce(R, P, k=1.):
    """The tall paper hat of another century, with an ear on each side."""
    def ear(s):
        t, u = np.meshgrid(np.linspace(0, 1, 12), np.linspace(-1, 1, 7)); wd = .034 * np.sin(np.pi * np.clip(t * .86 + .10, 0, 1)) ** .8; V = np.c_[(s * (.030 + .075 * t ** 1.4) + u * wd * .55 * s).ravel(), (.17 + .20 * t - u * wd * .40).ravel(), (.030 * u ** 2 - .012 + .02 * t).ravel()] * k; return M(V, orient(V, grid_f(12, 7), np.tile([0, 0, 1.], (len(V), 1)))), V
    b = lathe([(.098, 0), (.094, .006), (.052, .19), (.004, .385)], 30); R.add('ivory', P(M(b.v * k, b.f)), 1.08, two=True, walk=False)
    for s in (-1, 1): e, V = ear(s); R.add('ivory', P(e), 1.05, two=True, walk=False); m = M(V * [.985, .995, 1] + [s * .001, .0, .005], e.f); m.v[:, :2] = m.v[:, :2] * .82 + V.mean(0)[:2] * .18; R.add('dye', P(m), 2.72, two=True, walk=False, cast=False)

def rope(R, pts, r=.0075, tone=2.52): R.add('dye', tube(curve(pts, 70), r, 7), tone, walk=False)

def armoire(R, x, z, ry, w=1.62, h=2.42, d=.74):
    """Where the maps are kept. Both doors open, one map missing, and on the floor of it a very good cushion."""
    P = at(x, 0, z, ry); t = .035; K = 'darkwood'; R.add(K, P(box(w, .10, d, .01)), 1.3); R.add(K, P(box(w + .10, .07, d + .06, .014), 0, h - .02, .02), 1.6); R.add(K, P(box(w + .02, .10, .05, .01), 0, h - .11, d / 2 - .02), 1.4); [R.add(K, P(box(t, h - .12, d, .006), s * (w / 2 - t / 2), .10), 1.2) for s in (-1, 1)]; R.add(K, P(box(w - .06, h - .2, .02, .003), 0, .10, -d / 2 + .02), .85)
    R.add(K, P(box(w - .07, .025, .36, .004), 0, 1.80, -.16), 1.2); g = g_(31)
    for i in range(9): # rolls of the world, standing on the shelf and leaning in the corner
        lx = -.66 + .15 * i; r = g.uniform(.026, .042); R.add('ivory', P(tube([[lx, 1.86, -.32], [lx + g.uniform(-.02, .02), 1.86, .0]], r, 14)), g.uniform(.8, 1.12), walk=False); R.add('wood', P(tube([[lx, 1.86, -.34], [lx, 1.86, .04]], .010, 8)), 1.3, walk=False)
    for i in range(5): lx = .50 + .055 * i; R.add('ivory', P(tube([[lx, .12, -.22 + .02 * i], [lx + .02, 1.52 + .05 * (i % 3), -.30]], .030, 14)), g.uniform(.8, 1.1), walk=False); R.add('dye', P(tube([[lx + .010, .80, -.262 + .010 * i], [lx + .011, .84, -.264 + .010 * i]], .0325, 14)), (2.4, 3.4, 7.4)[i % 3], walk=False)
    # three holes at the height of the nose of somebody sitting down
    R.node('porta_mapa_a', P0(P, -w / 2, 0, d / 2)); lw = w / 2 - .01
    def door(s, ang):
        f = lambda m, a=0, b=0, c=0: P(m.t(a - s * lw / 2, b, c).t(ry=s * ang), s * w / 2, .12, d / 2 + .012); hh = h - .27; R.add(K, f(box(lw, hh, .030, .005)), 1.15); [R.add(K, f(frame(lw - .16, .92, .035, .022), 0, b, .015), 1.5, walk=False) for b in (.56, 1.62)]; [R.add(K, f(box(lw - .24, .84, .014, .005), 0, b - .42, .018), 1.0, walk=False) for b in (.56, 1.62)]; R.add('gold', f(ball(.016, 2), s * -1 * (lw / 2 - .05), 1.06, .035), 1., walk=False); return f
    door(-1, 104); R.end(); f = door(1, 96); [R.add('ink', f(lathe([(0, 0), (.011, 0)], 14).t(rx=90), -.10 + .10 * i, .82 + .014 * (i == 1), .0265), 1., walk=False, cast=False) for i in range(3)]
    R.node('almofada_e', P0(P, -.22, .10, .02)); R.add('floral', P(cushion(.50, .16, .46, 3.0), -.22, .17, .02, 8), 1.25, walk=False); R.end(); return P

@room(10.4, 8.2, 4.1)
def sala(R):
    W, D = 5.2, 4.1; props.rn = g_(501); g = g_(502); R.shell('planks', 'ivory', tone=1.22, beams=0, ctone=.90); wq = (1.55, 3.75, 5.95)
    B, Rt, F, L = R.walls([[], [(q - .75, q + .75, 1.02, 3.12) for q in wq], [gap(8.8)], []], mat='ivory', dado=0, trim='wood', tone=.90, step=.13, corn=False); cornice(R, (B, Rt, F, L)); cy = [(8.8 - .64, 8.8 + .64)]
    for put, l, cuts in ((B, 2 * W, []), (Rt, 2 * D, []), (F, 2 * W, cy), (L, 2 * D, [])): oil(R, put, l, cuts, h=.98, tone=OCHRE, line=LINE)
    for i, q in enumerate(wq): sash(R, Rt, q, ajar=(0, 62, 0)[i], side=-1); sunbeam(R, q - D, 1.1, 1.5, 2.0, W - .06, (-1, -.80, .22), 3.6)
    R.moon((-1, -.80, .22), 1.05); [R.light(W - .55, 2.1, q - D, 1.15, .45, 'cool') for q in wq]; doorway(R, F, 8.8, 'corredore', mat='wood', glass=True)
    # ---- the platform, from where authority sees better, and the blackboard: one hundred lines before anybody was awake
    bz = -D + .02; R.add('planks', box(6.6, .17, 1.75, .014), 1.05, x=.35, z=-D + .885); R.add('wood', box(6.62, .03, .05, .008), 1.3, x=.35, y=.155, z=-D + 1.765, walk=False); bx, by, bw, bh = .55, 1.80, 4.60, 1.72; q = bx + W
    R.add('dye', B(box(bw, bh, .024, .003), q, by - bh / 2, .012), 3.10, walk=False); R.node('tex_cem_linhas', P0(B, q, by, .040)); R.add('tex', B(sheet(bw - .06, bh - .06, .12), q, by, .040), 1.75, walk=False, cast=False); R.end(); R.add('wood', B(frame(bw + .15, bh + .15, .085, .05), q, by, .01), 1.25, walk=False); R.add('wood', B(box(bw + .10, .022, .13, .006), q, by - bh / 2 - .085, .085), 1.3, walk=False)
    for i in range(7): R.add('ivory', B(tube([[0, 0, 0], [g.uniform(.03, .075), 0, .006]], .0062, 7), q - 1.9 + .30 * i + g.uniform(-.08, .08), by - bh / 2 - .056, .095 + g.uniform(-.02, .02)), 1.2, walk=False)
    for x in (1.35, -1.05): R.add('wood', B(box(.17, .022, .055, .005), q + x, by - bh / 2 - .062, .095), 1.4, walk=False); R.add('dye', B(box(.165, .026, .052, .008), q + x, by - bh / 2 - .040, .095), 6.38, walk=False)
    R.many('ivory', [B(ball(.006, 1).t(0, 0, 0), q + g.normal(0, 1.1), .176 - .0, .10 + abs(g.normal(0, .08))) for _ in range(46)], walk=False, cast=False) # what the chalk left on the boards
    R.spot('quadro', P0(B, q, by, .04), P0(B, q, by - .05, 3.55), P0(B, q, by - .06, .04), 50, [bx, -D + 2.7]); R.spot('linhas', P0(B, q - 1.55, by + .28, .04), P0(B, q - 1.50, by + .25, 1.02), P0(B, q - 1.55, by + .26, .04), 40, [bx - 1.5, -D + 1.3])
    # the alphabet, over everything, so that nobody can say they were not told
    ab = 'AEIOU'; [tex(R, B, 'abc%d' % i, q - 2.02 + 1.01 * i, 3.22, .92, .46, .012) for i in range(5)]; R.add('wood', B(box(5.2, .022, .022, .004), q, 2.962, .012), 1.3, walk=False)
    # ---- the teacher's desk, on the platform, to one side
    dx, dz, dy = -1.55, -D + 1.18, .17; T = at(dx, dy, dz, 0); R.add('wood', T(box(1.45, .035, .68, .010), 0, .74), 1.35); [R.add('wood', T(box(.05, .74, .05, .008), a * .66, 0, c * .28), 1.1) for a in (-1, 1) for c in (-1, 1)]; R.add('wood', T(box(1.30, .42, .025, .006), 0, .30, .27), 1.15); [R.add('wood', T(box(.40, .13, .59, .008), a * .44, .60, 0), 1.2) for a in (-1, 1)]; [R.add('gold', T(ball(.013, 1), a * .44, .665, -.302), 1., walk=False) for a in (-1, 1)]
    y = .775; bell = lathe([(0, .052), (.012, .050), (.038, .040), (.052, .014), (.056, 0), (.050, 0)], 26); R.add('gold', T(bell, .48, y + .012, .10), 1.1, walk=False); R.add('darkwood', T(lathe([(0, 0), (.066, 0), (.066, .010), (0, .012)], 24), .48, y, .10), 1.2, walk=False); R.add('gold', T(lathe([(0, .052), (.007, .052), (.007, .064), (0, .066)], 10), .48, y + .012, .10), 1., walk=False)
    R.add('dye', T(box(.21, .035, .29, .005), -.20, y, .02, 6), 2.34, walk=False); R.add('ivory', T(box(.20, .028, .28, .003), -.195, y + .0035, .02, 6), 1.05, walk=False); flat(R, T, 'chamada', -.20, y + .0365, .02, .19, .27, 186)
    [R.add('dye', T(box(.155 - .006 * i, .024, .22 - .008 * i, .003), -.52, y + .0245 * i, -.05, 12 * i - 8), (7.40, 3.42, 1.46, 5.7)[i], walk=False) for i in range(4)]; ap = M(ball(.041, 3).v * [1, .92, 1], ball(.041, 3).f); R.add('dye', T(ap, .18, y + .037, .16), 2.52, walk=False); R.add('wood', T(tube([[0, 0, 0], [.005, .024, .002]], .0024, 5), .18, y + .070, .16), .8, walk=False)
    R.add('wood', T(tube([[-.02, .008, -.20], [.60, .008, -.12]], .008, 7), 0, y), 1.45, walk=False);
    C = at(dx + .04, dy, dz - .56, 6); R.add('wood', C(box(.42, .03, .40, .012), 0, .44), 1.2); [R.add('wood', C(box(.036, .44, .036, .006), a * .18, 0, c * .17), 1.1) for a in (-1, 1) for c in (-1, 1)]; [R.add('wood', C(box(.036, .52, .034, .006).t(rx=-6), a * .18, .46, -.19), 1.1) for a in (-1, 1)]; [R.add('wood', C(box(.36, .065, .018, .006).t(rx=-6), 0, .60 + .15 * i, -.205 - .016 * i), 1.25) for i in range(3)]
    R.spot('mesa', P0(T, 0, y, 0), P0(T, .10, 1.62, .98), P0(T, 0, y - .06, 0), 46, [dx, dz + 1.35])
    # ---- the armoire of the maps, where Dona Perpetua spent a quarter of an hour
    ax, az = -4.25, -2.36; A = armoire(R, ax, az, 58); R.node('chapeu_b', P0(A, .16, .10, .20)); dunce(R, lambda m, a=0, b=0, c=0, r=0: A(m.t(a, b, c, r).t(rx=-7, rz=-9), -.22, .248, .03, 0), 1.12); R.end()
    R.node('corda', P0(A, .2, .02, .8)); a = np.linspace(0, 1, 11); rope(R, [P0(A, *p) for p in ((-.30, .115, .30), (-.10, .110, .36), (.05, .02, .46), (.20, .014, .74), (-.06, .014, .92), (-.36, .014, .80), (-.30, .014, .56), (.02, .014, .60), (.36, .014, .86), (.52, .014, 1.12), (.30, .014, 1.28))]); R.add('wood', A(tube([[0, 0, 0], [-.13, 0, .04]], .015, 9), .30, .018, 1.28), 1.4, walk=False); R.add('wood', A(tube([[0, 0, 0], [.03, .0, .12]], .015, 9), -.30, .120, .18), 1.4, walk=False)
    R.end()
    R.spot('armario', P0(A, -.05, .7, .1), P0(A, .10, 1.52, 2.25), P0(A, -.02, .70, .1), 46, list(np.round(P0(A, .10, 0, 1.75)[[0, 2]], 2))); R.spot('chapeu', P0(A, .18, .2, .16), P0(A, .22, .95, .95), P0(A, .10, .20, .16), 40, list(np.round(P0(A, .10, 0, 1.55)[[0, 2]], 2)))
    # the world, face up on the floor, as somebody dropped it
    mw, mh = 2.05, 1.32; u, v = np.meshgrid(np.linspace(0, 1, 60), np.linspace(0, 1, 40)); s_ = lambda a, b, r: np.exp(-(((u - a) / r) ** 2 + ((v - b) / r) ** 2)); H = .006 + .012 * (np.sin(u * 21 + v * 6) * .5 + .5) * (.3 + .7 * v) + .10 * s_(.16, .30, .10) + .13 * s_(.80, .74, .13) + .05 * s_(.52, .22, .16) + .02 * np.sin(v * 17 + u * 4) ** 2 * u; X, Z = (u - .5) * mw * .93 + .03 * np.sin(v * 9), (v - .5) * mh * .92 + .03 * np.sin(u * 11); V = np.c_[X.ravel(), H.ravel(), Z.ravel()]; f = grid_f(60, 40); m = M(V, orient(V, f, np.tile([0, 1., 0], (len(V), 1))), False, np.c_[u.ravel(), v.ravel()])
    mx, mz = -3.00, -.98; P = at(mx, 0, mz, 34); R.node('tex_mapa_mundi', (mx, 0, mz)); R.add('tex', P(m), 1., walk=False, cast=False, two=True); R.end(); [R.add('wood', P(tube([[-mw / 2, .016, 0], [mw / 2, .016, 0]], .014, 9), 0, 0, s * mh * .47), 1.3, walk=False) for s in (-1, 1)]; [R.add('wood', P(ball(.022, 2), a * mw / 2, .022, s * mh * .47), 1.2, walk=False) for a in (-1, 1) for s in (-1, 1)]
    R.spot('mapa', (mx, .03, mz), (mx + .35, 1.62, mz + 1.10), (mx, 0, mz - .02), 50, [mx + .9, mz + 1.25])
    # ---- twelve desks for a school of sixty; five of them in use
    G = {(0, 0): 'lcb', (1, 0): 'cm', (2, 0): 'lp', (0, 1): 'c', (1, 1): 'lb', (2, 2): 'p'}
    for r in range(3):
        for c in range(3): x, z = -1.55 + 1.95 * c, -.55 + 1.32 * r; carteira(R, x + g.uniform(-.04, .04), z + g.uniform(-.03, .03), g.uniform(-2, 2), r * 3 + c, G.get((c, r), ''))
    tex_ = at(.40, 0, .77); R.spot('carteira', (.40, .74, -.55), (.62, 1.42, .28), (.42, .72, -.60), 46, [1.40, .05])
    # ---- the chair somebody brought to the board, and nobody stood on
    C = at(bx + 2.72, .17, -D + .62, -24); R.node('cadeira_pe', P0(C, 0, 0, 0)); R.add('wood', C(box(.34, .026, .33, .010), 0, .36), 1.45); [R.add('wood', C(box(.030, .36, .030, .005), a * .14, 0, c * .135), 1.3) for a in (-1, 1) for c in (-1, 1)]; [R.add('wood', C(box(.030, .36, .028, .005).t(rx=-6), a * .14, .37, -.15), 1.3) for a in (-1, 1)]; [R.add('wood', C(box(.28, .055, .016, .005).t(rx=-6), 0, .48 + .13 * i, -.165 - .013 * i), 1.45) for i in range(2)]; R.end(); R.spot('cadeira', P0(C, 0, .38, 0), P0(C, .10, 1.10, .85), P0(C, 0, .33, 0), 38, [bx + 2.55, -D + 2.2])
    # ---- left wall: the cabinet of science, the oldest pupil, the frame of butterflies
    S = at(-W + .24, 0, 1.35, 90); R.add('wood', S(box(1.9, .84, .42, .010)), 1.05); R.add('wood', S(box(1.98, .035, .47, .010), 0, .84), 1.4); [R.add('wood', S(frame(.56, .64, .05, .02), -.62 + .62 * i, .44, .212), 1.35, walk=False) for i in range(3)]; [R.add('gold', S(ball(.013, 1), -.40 + .62 * i, .46, .24), 1., walk=False) for i in range(3)]
    y = .875; globe_ = S; R.add('glass', S(lathe([(0, 0), (.13, 0), (.135, .02), (.135, .26), (.12, .32), (0, .36)], 26), -.66, y, .0), 1., cast=False, two=True, walk=False); R.add('darkwood', S(lathe([(0, 0), (.15, 0), (.15, .02), (0, .022)], 26), -.66, y - .002, 0), 1.3, walk=False); R.add('leaf', S(ball(.055, 2), -.66, y + .07, .01), .9, walk=False); [R.add('leaf', S(ball(.022, 1), -.66 + s * .035, y + .115, .035), 1.1, walk=False) for s in (-1, 1)]; [R.add('ink', S(ball(.008, 1), -.66 + s * .035, y + .125, .054), 1., walk=False) for s in (-1, 1)] # the toad Professor Pestana does not look at
    for i, (a, h_, tn) in enumerate(((-.36, .15, 2.45), (-.24, .11, 4.62), (-.13, .18, 7.5), (.0, .13, 3.5))): R.add('glass', S(lathe([(0, 0), (.032, 0), (.036, .01), (.036, h_), (.018, h_ + .03), (.018, h_ + .06)], 18), a, y, .02), 1., cast=False, two=True, walk=False); R.add('dye', S(lathe([(0, .004), (.031, .004), (.033, .012), (.033, h_ * .6), (0, h_ * .6)], 16), a, y, .02), tn, walk=False)
    M_ = lambda m, a=0, b=0, c=0: S(m, a + .30, b + y, c); R.add('iron', M_(box(.15, .022, .13, .008)), 1.2, walk=False); R.add('gold', M_(tube(curve([[0, .02, -.04], [0, .13, -.055], [0, .23, -.02]], 9), .012, 8)), 1., walk=False); R.add('gold', M_(tube([[0, .10, .045], [0, .29, -.045]], .019, 14)), 1.1, walk=False); R.add('ink', M_(tube([[0, .285, -.043], [0, .315, -.057]], .014, 12)), 1., walk=False); R.add('metal', M_(box(.09, .006, .08, .002), 0, .075, .03), 1.2, walk=False)
    pile(R, *P0(S, .66, y, .0), 4, 7); skeleton(R, -W + .42, 2.92, 96, hat=False); bz_ = 2.92
    label(R, L, 'pl_osvaldo', 2 * D - (bz_ + D), 1.10 + .92, .34, .10, ground=5.7); fr = lambda q, y_, w_, h_, n, t=1.2: (R.add('wood', L(frame(w_ + .07, h_ + .07, .045, .03), q, y_, .008), t, walk=False), tex(R, L, n, q, y_, w_, h_, .014))
    qz = lambda z: D - z; fr(qz(1.75), 2.08, .86, .62, 'borboletas'); fr(qz(.72), 2.10, .62, .84, 'tabuada'); R.spot('ciencia', P0(S, 0, 1.2, .1), P0(S, .10, 1.62, 2.10), P0(S, 0, 1.28, 0), 50, [-W + 2.3, 1.35]); R.spot('esqueleto', (-W + .42, 1.35, 2.92), (-W + 2.05, 1.50, 2.55), (-W + .45, 1.22, 2.92), 48, [-W + 1.75, 2.6])
    # ---- front wall: pegs, the clock, the saint of lost things with his only rule
    satchels(R, F, 6.35, 6, gone=(4,)); R.wspot('cabides', F, 6.35, 1.0, 1.9, 44); R.spots['cabides']['stand'] = [W - 6.35, D - 1.9]
    ck = lathe([(0, .02), (.19, .02), (.20, .045), (.225, .05), (.235, .03), (.235, 0), (0, 0)], 40).t(rx=90); R.add('darkwood', F(ck, 6.35, 2.75, .0), 1.6, walk=False); tex(R, F, 'relogio_esc', 6.35, 2.75, .37, .37, .026)
    N = lambda m, a=0, b=0, c=0, r=0: F(m.t(ry=r), 3.15 + a, 1.62 + b, c); R.add('wood', N(box(.50, .035, .24, .008), 0, 0, .12), 1.35, walk=False); [R.add('wood', N(extrude([(0, 0), (0, -.17), (.15, 0)], .022).t(ry=-90), s * .17, 0, .02), 1.2, walk=False) for s in (-1, 1)]
    R.add('dye', N(lathe([(0, 0), (.050, 0), (.050, .016), (.030, .022), (.044, .05), (.036, .16), (.030, .205), (.012, .222), (0, .222)], 22), 0, .035, .12), 1.36, walk=False); R.add('ivory', N(M(ball(.027, 2).v * [.92, 1.1, .95], ball(.027, 2).f), 0, .278, .122), .95, walk=False); R.add('gold', N(tube(np.c_[np.sin(np.linspace(0, 6.28, 25)) * .045, .30 + np.cos(np.linspace(0, 6.28, 25)) * .045, np.full(25, .10)], .0035, 6)), 1.1, walk=False); R.add('dye', N(tube([[.02, .16, .15], [.075, .215, .165]], [.012, .009], 8)), 1.36, walk=False); R.add('flame', N(M(ball(.007, 1).v * [1, 2.2, 1], ball(.007, 1).f), .082, .245, .168), 1., walk=False, cast=False)
    R.add('dye', N(M(ball(.022, 2).v * [.95, 1.25, .8], ball(.022, 2).f), 0, .258, .134), 6.30, walk=False); R.add('dye', N(M(ball(.028, 2).v * [.98, .75, 1], ball(.028, 2).f), 0, .292, .116), 6.30, walk=False)
    flowers(R, *P0(N, .17, .035, .12), .42, 4.7, 5); R.add('ivory', N(lathe([(0, 0), (.016, 0), (.016, .06), (0, .062)], 12), -.17, .035, .13), 1.1, walk=False); label(R, F, 'pl_longuinho', 3.15, 1.24, .62, .30, ground=5.7); R.wspot('santo', F, 3.15, 1.62, 1.25, 40); R.spots['santo']['stand'] = [W - 3.15, D - 1.45]
    fF = lambda q, y_, w_, h_, n: (R.add('wood', F(frame(w_ + .07, h_ + .07, .045, .03), q, y_, .008), 1.2, walk=False), tex(R, F, n, q, y_, w_, h_, .014)); fF(4.55, 2.10, .74, .54, 'turma57'); fF(1.35, 1.98, 1.05, .78, 'brasil_esc'); globe(R, W - .62, -D + .62)
    # rain boots, a ball nobody admits to, and light
    [R.add('rubber', at(W - .45 - .0 * i, 0, 2.75 + .16 * i, -90 + 6 * i)(lathe([(0, 0), (.045, 0), (.05, .02), (.047, .20), (.050, .21), (.044, .21)], 18)), 1.4, two=True, walk=False) for i in range(2)]; R.add('dye', ball(.105, 3), 1.52, x=-4.55, y=.105, z=3.72, walk=False)
    for x in (-2.3, 2.3): globe_lamp(R, x, .2, 3.05, 4.05, .35, 1.6)
    R.solid(dx - .8, dx + .8, 1.0, dz - .4, dz + .4); R.solid(ax - .6, ax + .5, 2.4, az - .8, az + .7); enamel_(R)

def enamel_(R):
    from ward import enamel; enamel(R)

# ---------- the music room ----------
def small_chair(R, x, z, ry, k=1., tone=1.35):
    C = lambda m, a=0, b=0, c=0: at(x, 0, z, ry)(m.t(a, b, c, k=1.)); h = .36 * k; R.add('wood', C(box(.33, .024, .32, .010), 0, h), tone); [R.add('wood', C(box(.028, h, .028, .005), a * .135, 0, c * .13), tone * .9) for a in (-1, 1) for c in (-1, 1)]; [R.add('wood', C(box(.028, .34, .026, .005).t(rx=-6), a * .135, h + .02, -.145), tone * .9) for a in (-1, 1)]; [R.add('wood', C(box(.27, .055, .016, .005).t(rx=-6), 0, h + .13 + .12 * i, -.158 - .012 * i), tone) for i in range(2)]

def stand(R, x, z, ry, name=None, h=1.02):
    P = at(x, 0, z, ry); R.add('iron', P(tube([[0, .12, 0], [0, h, 0]], .009, 7)), 1.3); [R.add('iron', P(tube(curve([[0, .16, 0], [np.sin(a) * .12, .10, np.cos(a) * .12], [np.sin(a) * .22, .012, np.cos(a) * .22]], 7), .008, 6)), 1.3) for a in (.5, 2.6, 4.7)]
    T = lambda m, a=0, b=0, c=0: P(m.t(a, b, c).t(rx=-24), 0, h, 0); R.add('iron', T(box(.44, .30, .010, .003), 0, .0, -.01), 1.15); R.add('iron', T(box(.44, .012, .050, .003), 0, .0, .015), 1.3, walk=False)
    if name: tex(R, T, name, 0, .155, .36, .26, .004)

def pianola(R, x, z, ry):
    """The piano that needs nobody. Its little doors are open: behind them a roll of paper full of holes knows the whole waltz, mistake included."""
    P = at(x, 0, z, ry); w, K = 1.58, 'darkwood'; A = lambda m, a=0, b=0, c=0, t=1.2, mat=K, **k: R.add(mat, P(m, a, b, c), t, **k)
    A(box(w, .10, .62, .012), t=1.0); A(box(w - .04, .56, .30, .010), 0, .10, -.14); [A(box(.055, 1.30, .60, .012), s * (w / 2 - .03), .04, 0, t=1.35) for s in (-1, 1)]; A(box(w, .045, .66, .014), 0, 1.33, .0, t=1.7); A(box(w - .10, .24, .05, .006), 0, 1.08, .10, t=1.1); A(box(w - .10, .62, .03, .006), 0, .72, -.30, t=.8)
    A(box(w - .06, .06, .34, .010), 0, .66, .17, t=1.3); [A(box(.075, .16, .36, .02), s * (w / 2 - .035), .66, .20, t=1.5) for s in (-1, 1)]; [A(lathe([(.040, 0), (.048, .05), (.028, .10), (.040, .34), (.030, .52), (.046, .56), (.046, .62)], 16), s * (w / 2 - .06), .04, .30, t=1.4) for s in (-1, 1)]
    A(box(1.30, .020, .15, .004), 0, .722, .255, 1.15, 'ivory', walk=False); R.many('ink', [P(box(.0022, .0016, .15, .0002), -.65 + 1.30 * i / 52, .7415, .255) for i in range(1, 52)], walk=False, cast=False); bl = [i for i in range(51) if i % 7 not in (1, 4)]; R.many('ink', [P(box(.014, .014, .092, .002), -.65 + 1.30 * (i + 1) / 52, .741, .226) for i in bl], walk=False)
    A(box(w - .20, .035, .03, .006), 0, .74, .165, 2.42, 'dye', walk=False); A(box(w - .10, .34, .03, .006), 0, .76, .125, t=1.05)
    # the opening: spool above, spool below, the paper stretched over a brass bar with eighty-eight mouths
    A(box(.46, .34, .02, .002), 0, .80, .142, .6, 'ink', walk=False); [A(frame(.50, .40, .03, .03), 0, .97, .135, 1.7, walk=False)]; R.node('tex_rolo_valsa', P0(P, 0, .965, .162)); R.add('tex', P(sheet(.28, .20, .03), 0, .965, .162), 1.2, walk=False, cast=False); R.end()
    for b in (.835, 1.095): A(tube([[-.17, 0, 0], [.17, 0, 0]], .026, 14), 0, b, .158, 1.1, 'ivory', walk=False); [A(lathe([(0, 0), (.040, 0), (.040, .010), (0, .012)], 20).t(rz=90), s * .155, b, .158, 1., 'gold', walk=False) for s in (-1, 1)]
    A(tube([[-.16, 0, 0], [.16, 0, 0]], .0075, 8), 0, .962, .170, 1.2, 'gold', walk=False); f = lambda s: lambda m: P(m.t(-s * .125).t(ry=s * 112), s * .262, .80, .165)
    for s in (-1, 1): R.add(K, f(s)(box(.25, .34, .018, .004)), 1.6, walk=False); R.add('gold', f(s)(ball(.009, 1).t(-s * .10, .17, .014)), 1., walk=False)
    # the pedals folded away: nobody was pumping. A rubber hose goes in where the bellows are
    [A(box(.16, .025, .20, .006), s * .11, .12, .10, 1.2, 'rubber', walk=False) for s in (-1, 1)]; A(lathe([(.034, 0), (.046, 0), (.046, .03), (.030, .035)], 18).t(rx=90), .46, .30, .015, 1., 'gold', walk=False)
    y = 1.375; Q = lambda m, a=0, b=0, c=0: P(m, -.52 + a, y + b, .02 + c); pm = np.array([[-.075, 0, .06], [.075, 0, .06], [.075, 0, -.06], [-.075, 0, -.06], [-.030, .23, .025], [.030, .23, .025], [.030, .23, -.025], [-.030, .23, -.025]]); R.add('wood', Q(M(pm, [[0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7], [4, 5, 6], [4, 6, 7]], True)), 1.6, walk=False); R.add('ivory', Q(box(.036, .17, .004, .001).t(rx=-8), 0, .03, .052), 1.1, walk=False); R.node('metro', P0(Q, 0, .04, .060)); R.add('metal', Q(tube([[0, .03, .056], [.045, .20, .040]], .003, 6)), 1.2, walk=False); R.add('gold', Q(box(.018, .016, .008, .002), .034, .150, .044), 1., walk=False); R.end(); return P

def vacuum(R, P0_, x, z, ry):
    """A torpedo on two runners, the pride of the budget of 1949, a long way from any carpet."""
    P = at(x, 0, z, ry); b = lathe([(0, -.30), (.05, -.295), (.095, -.26), (.115, -.18), (.118, .14), (.105, .20), (.070, .235), (.040, .245), (.036, .275), (0, .275)], 30).t(rx=90); R.add('dye', P(b, 0, .165, 0), 3.52); [R.add('metal', P(lathe([(.119, 0), (.124, .008), (.119, .016)], 30).t(rx=90), 0, .165, c), 1.2, walk=False) for c in (-.17, .11)]
    [R.add('metal', P(tube(curve([[s * .085, .045, -.30], [s * .085, .012, -.22], [s * .085, .012, .20], [s * .085, .055, .29]], 14), .010, 8)), 1.2) for s in (-1, 1)]; [R.add('metal', P(tube([[s * .085, .015, c], [s * .070, .075, c]], .007, 6)), 1.2, walk=False) for s in (-1, 1) for c in (-.13, .11)]; R.add('metal', P(tube(curve([[0, .28, -.10], [0, .335, -.05], [0, .335, .05], [0, .28, .10]], 10), .010, 7)), 1.2, walk=False)
    h = P(M(np.array([[0, .165, .26]]), [[0, 0, 0]])).v[0]; pts = [h, h + (P0_ - h) * .18 + [0, -.04, 0], (h + P0_) / 2 + [.10, -.13 + .02, .16], P0_ + [0, -.10, .22], P0_]; c = curve(pts, 90); c[:, 1] = np.maximum(c[:, 1], .032); R.add('rubber', tube(c, .021 + .003 * (np.arange(90) % 2), 10), 1.4, walk=False)
    co = curve([P(M(np.array([[0, .15, -.30]]), [[0, 0, 0]])).v[0], [x + .1, .012, z + .55], [x + .75, .012, z + .35], [x + 1.0, .012, z - .2], [x + .72, .012, -3.05], [x + .70, .25, -3.33]], 60); R.add('ink', tube(co, .0055, 6), 1.2, walk=False); return P

def easel(R, x, z, ry, name, w=.52, h=.68):
    P = at(x, 0, z, ry); [R.add('wood', P(tube([[s * .30, 0, .16], [s * .04, 1.52, -.06]], .013, 7)), 1.3) for s in (-1, 1)]; R.add('wood', P(tube([[0, 0, -.46], [0, 1.46, -.07]], .012, 7)), 1.2); R.add('wood', P(box(.62, .030, .060, .006), 0, .62, .09), 1.4); T = lambda m, a=0, b=0, c=0: P(m.t(a, b, c).t(rx=-8), 0, .65, .095); R.add('wood', T(box(w + .08, h + .06, .014, .004), 0, 0, -.012), 1.1); tex(R, T, name, 0, h / 2 + .03, w, h, .006); return P

@room(8.8, 7.0, 4.0)
def musica(R):
    W, D = 4.4, 3.5; props.rn = g_(511); g = g_(512); R.shell('parquet', 'ivory', tone=1.15, beams=0, ctone=.90); wq = (5.15, 7.25)
    B, Rt, F, L = R.walls([[(q - .75, q + .75, 1.02, 3.12) for q in wq], [], [gap(1.5)], []], mat='ivory', dado=0, trim='wood', tone=.90, step=.13, corn=False); cornice(R, (B, Rt, F, L))
    for put, l, cuts in ((B, 2 * W, []), (Rt, 2 * D, []), (F, 2 * W, [(.86, 2.14)]), (L, 2 * D, [])): oil(R, put, l, cuts, h=.98, tone=3.52, line=1.52)
    d = (-.28, -.80, 1)
    for i, q in enumerate(wq): sash(R, B, q, ajar=(0, 48)[i], side=1); beam(R, q - W, 1.1, 1.5, 2.0, -D + .06, d, 3.4, .8); R.light(q - W, 2.1, -D + .55, 1.15, .45, 'cool')
    R.moon(d, 1.05); doorway(R, F, 1.5, 'corredore', mat='wood', glass=True)
    for q in wq: # thin yellow curtains
        for s in (-1, 1): nu, nv = 26, 16; u, t = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); X = s * (.98 - u * (.36 - .05 * np.sin(t * 3))); V = np.c_[X.ravel(), (3.30 - 2.42 * t).ravel(), (.13 + .028 * np.sin(u * 26 + t * 2 + q) * (.5 + .5 * t)).ravel()]; R.add('dye', B(M(V, orient(V, grid_f(nu, nv), np.tile([0, 0, 1.], (len(V), 1)))), q, 0), 4.80, two=True, walk=False)
        R.add('gold', B(tube([[-1.05, 3.30, .13], [1.05, 3.30, .13]], .012, 8), q, 0), 1., walk=False)
    # ---- the piano that plays by itself, and what was breathing for it
    px, pz = -1.55, -D + .42; P = pianola(R, px, pz, 0); mouth = P0(P, .46, .30, .05); vacuum(R, mouth, .10, -2.55, 28)
    S = at(px + .02, 0, pz + .86, 20); R.add('darkwood', S(lathe([(.17, .46), (.175, .48), (.17, .50), (0, .51)], 26)), 1.4); R.add('leather', S(lathe([(0, .54), (.10, .535), (.155, .515), (.165, .50)], 26)), 1.5, walk=False); R.add('metal', S(tube([[0, .16, 0], [0, .46, 0]], .020, 9)), 1.1); [R.add('darkwood', S(tube(curve([[0, .20, 0], [np.sin(a) * .13, .16, np.cos(a) * .13], [np.sin(a) * .22, .015, np.cos(a) * .22]], 8), .016, 7)), 1.3) for a in (0, 2.09, 4.19)]
    tex(R, lambda m, a=0, b=0, c=0: P(m.t(rx=-14), .52 + a, 1.55 + b, -.02 + c), 'partitura', 0, 0, .30, .22, .0); R.add('ivory', P(box(.30, .012, .03, .002), .52, 1.375, .04), 1., walk=False)
    R.spot('pianola', P0(P, 0, .95, .15), P0(P, .06, 1.36, 1.35), P0(P, 0, .90, .15), 44, [px + .05, pz + 1.65]); R.spot('rolo', P0(P, 0, .965, .16), P0(P, .02, 1.10, .74), P0(P, 0, .955, .16), 36, [px + .05, pz + 1.55]); R.spot('aspirador', (.10, .16, -2.55), (.62, 1.30, -1.05), (-.12, .20, -2.62), 46, [.65, -1.2])
    # rolls in their boxes, on a low shelf
    H = at(-3.75, 0, -D + .24, 0); R.add('wood', H(box(1.05, .78, .34, .010)), 1.1); R.add('wood', H(box(1.12, .03, .40, .010), 0, .78), 1.4); [R.add(('dye'), H(box(.055, .30, .055, .003), -.44 + .063 * i, .43, .165), (2.4, 6.5, 3.42, 7.4, 4.5, 1.45)[(i * 5) % 6], walk=False) for i in range(14) if i != 9]; [R.add('dye', H(box(.055, .30, .055, .003), -.44 + .063 * i, .07, .165), (6.5, 2.4, 1.45, 3.42)[(i * 3) % 4], walk=False) for i in range(14)]; R.add('ink', H(box(.98, .32, .02, .002), 0, .41, .158), 1., walk=False); R.add('ink', H(box(.98, .32, .02, .002), 0, .05, .158), 1., walk=False)
    from ward import bust; Bt = H; b = ball(.075, 3); [R.add('ivory', Bt(M(b.v * k_, b.f), -.30 + a, .81 + h_, c), 1.05, walk=False) for k_, a, h_, c in (([.86, 1.1, .95], 0, .27, .01), ([1.05, .72, 1.0], 0, .315, -.02), ([1.6, .60, .85], 0, .10, 0))]; R.add('ivory', Bt(lathe([(0, 0), (.075, 0), (.070, .03), (.045, .05), (.050, .09), (.040, .20), (0, .21)], 20), -.30, .81, 0), 1.05, walk=False); [R.add('ivory', Bt(ball(.026, 1), -.30 + s * .066, 1.06 + .03 * j, -.01), 1.05, walk=False) for s in (-1, 1) for j in (0, 1)]; pile(R, *P0(H, .28, .81, 0), 3, 9)
    # ---- the green board with its staves: five chalks in one holder draw five lines at a time
    q = 2.9; R.add('dye', L(box(2.9, 1.30, .024, .003), q, 1.12, .012), 3.10, walk=False); R.node('tex_pauta', P0(L, q, 1.77, .040)); R.add('tex', L(sheet(2.84, 1.24, .12), q, 1.77, .040), 1.75, walk=False, cast=False); R.end(); R.add('wood', L(frame(3.05, 1.45, .085, .05), q, 1.77, .01), 1.25, walk=False); R.add('wood', L(box(3.0, .022, .15, .006), q, 1.03, .095), 1.3, walk=False)
    Rg = lambda m, a=0, b=0, c=0: L(m.t(a, b, c).t(ry=174), q + .55, 1.052, .125); R.node('regrador', P0(Rg, 0, 0, 0)); R.add('wood', Rg(box(.21, .026, .030, .006), 0, .010), 1.7, walk=False); R.add('wood', Rg(tube([[0, .025, 0], [0, .045, .10]], .012, 9)), 1.6, walk=False)
    for i in range(5): X = -.084 + .042 * i; R.add('metal', Rg(lathe([(.0075, 0), (.0085, .006), (.0085, .022), (.0065, .026)], 12).t(rx=-90), X, .022, -.012), 1.1, walk=False); R.add('ivory', Rg(tube([[X, .022, -.018], [X, .022, -.018 - (.030, .022, .026, .019, .028)[i]]], .0062, 8)), 1.2, walk=False)
    R.end(); [R.add('ivory', L(tube([[0, 0, 0], [g.uniform(.03, .07), 0, .004]], .0062, 7), q - 1.1 + .28 * i, 1.060, .10), 1.2, walk=False) for i in range(4)]; R.spot('pauta', P0(L, q, 1.75, .04), P0(L, q, 1.72, 2.5), P0(L, q, 1.70, .04), 46, [-W + 2.3, D - q]); R.spot('regrador', P0(Rg, 0, 0, 0), P0(Rg, -.05, .34, -.46), P0(Rg, 0, .0, 0), 32, [-W + 1.3, D - q - .55])
    # ---- a half moon of chairs and stands: somebody still sets out six
    for i in range(6): a = np.radians(-68 + 27.2 * i); cx, cz = -1.35 + np.sin(a) * 1.75, -.55 + np.cos(a) * 1.75; small_chair(R, cx, cz, np.degrees(a) + 180 + g.uniform(-5, 5)); a2 = a; sx, sz = -1.35 + np.sin(a) * 1.18, -.55 + np.cos(a) * 1.18; i in (1, 4) and stand(R, sx, sz, np.degrees(a), 'partitura2', .86)
    R.spot('cadeiras', (-1.35, .4, 1.0), (.95, 1.75, 2.75), (-1.45, .35, .75), 54, [.95, 2.4])
    # ---- the corner for drawing: long table, jars of brushes, bread that is not for eating
    tx, tz = 2.55, .35; T = at(tx, 0, tz, 90); R.add('wood', T(box(2.2, .035, .86, .010), 0, .62), 1.35); [R.add('wood', T(box(.06, .62, .06, .008), a * 1.0, 0, c * .36), 1.1) for a in (-1, 1) for c in (-1, 1)]; R.add('wood', T(box(2.0, .07, .70, .006), 0, .54), 1.0); y = .656
    for i, (a, c, r, nm) in enumerate(((-.70, -.16, 188, 'des_casa'), (-.10, .10, 170, 'des_sopa'), (.62, -.10, 185, 'des_sapo'))): flat(R, T, nm, a, y + .002, c, .38, .28, r)
    for k_, (a, c, tn) in enumerate(((-.32, -.30, 7.46), (.22, -.32, 2.42), (.30, -.22, 4.5))): R.add('dye', T(lathe([(0, 0), (.038, 0), (.040, .10), (.036, .10), (.034, .01)], 18), a, y, c), tn, two=True, walk=False); [R.add('wood', T(tube([[0, .02, 0], [g.uniform(-.035, .035), .20 + g.uniform(-.02, .03), g.uniform(-.035, .035)]], .0042, 6), a, y, c), g.uniform(1.1, 1.7), walk=False) for _ in range(4)]
    [R.add('dye', T(tube([[0, .007, 0], [.075, .007, 0]], .0065, 7), g.uniform(-.95, .95), y, g.uniform(-.36, .36), g.uniform(0, 360)), t, walk=False) for t in (2.5, 7.5, 3.5, 4.7, 1.6, 6.3, 2.7, 7.3, 3.4, 4.6)]
    lo = M(ball(.10, 3).v * [1.35, .62, .72], ball(.10, 3).f); R.add('dye', T(lo, -.42, y + .055, .26, 20), 4.40, walk=False); [R.add('dye', T(tube(curve([[-.012, .054, -.040], [0, .062, 0], [.012, .054, .040]], 8), .007, 6), -.42 + d_ * .94, y + .053 - abs(d_) * .10, .26 - d_ * .34, 40), 4.70, walk=False) for d_ in (-.06, 0, .06)]; R.node('miolo', P0(T, -.24, y, .26)); R.add('ivory', T(M(ball(.055, 2).v * [1.0, .55, .85], ball(.055, 2).f), -.24, y + .028, .26), .98, walk=False); [R.add('ink' if i % 3 else 'ivory', T(ball(.006, 1), -.20 + g.normal(0, .06), y + .005, .26 + g.normal(0, .05)), 1.3, walk=False, cast=False) for i in range(18)]; R.end(); R.spot('desenhos', (tx, y, tz), (tx - .95, 1.72, tz + .55), (tx - .05, y - .04, tz), 50, [tx - 1.15, tz + .5]); R.spot('miolo', P0(T, -.24, y, .26), P0(T, -.24, y + .50, -.26), P0(T, -.30, y, .20), 40, [tx - 1.1, tz - .1])
    for s in (-1, 1): R.add('wood', T(box(1.9, .03, .24, .008), 0, .36, s * .66), 1.3); [R.add('wood', T(box(.05, .36, .20, .006), a * .8, 0, s * .66), 1.1) for a in (-1, 1)]
    easel(R, 1.15, 2.35, 215, 'des_barco'); R.spot('cavalete', (1.15, 1.0, 2.35), (.35, 1.45, 1.05), (1.15, .98, 2.32), 44, [.25, 1.0])
    # ---- five portraits of the benefactor, from life. In all five he is leaving
    for i in range(5): qx = 1.35 + 1.05 * i; w_, h_ = .60, .80; y_ = 2.02 + (.06, -.05, .04, -.03, .05)[i]; R.add('dye', Rt(box(w_ + .06, h_ + .06, .012, .003), qx, y_ - h_ / 2 - .03, .006), (4.5, 2.4, 7.42, 3.4, 1.48)[i], walk=False); R.node('tex_costas%d' % i, P0(Rt, qx, y_, .016)); R.add('tex', Rt(sheet(w_, h_, .05), qx, y_, .016), 1., walk=False, cast=False); R.end(); [R.add('gold', Rt(ball(.008, 1), qx + s * .27, y_ + .37, .018), 1.1, walk=False) for s in (-1, 1)]
    label(R, Rt, 'pl_benfeitor', 3.45, 2.72, 1.50, .20, ground=5.7); R.wspot('retratos', Rt, 3.45, 2.05, 3.1, 58); R.spots['retratos']['stand'] = [W - 1.05, 2.35]
    # ---- front wall: the band that never agrees
    K = lambda m, a=0, b=0, c=0: F(m, 4.6 + a, b, c + .24); R.add('wood', K(box(2.3, .80, .44, .010), 0, 0), 1.05); R.add('wood', K(box(2.38, .035, .50, .010), 0, .80), 1.4); [R.add('wood', K(frame(.70, .62, .05, .02), -.75 + .75 * i, .42, .222), 1.35, walk=False) for i in range(3)]; y = .836
    dr = lathe([(0, 0), (.17, 0), (.175, .01), (.175, .20), (.17, .21)], 30); R.add('dye', K(dr, -.80, y, 0), 2.44, walk=False); R.add('ivory', K(lathe([(0, .214), (.165, .214), (.172, .206)], 30), -.80, y, 0), 1.05, walk=False); [R.add('gold', K(lathe([(.176, b), (.184, b + .008), (.176, b + .018)], 30), -.80, y, 0), 1., walk=False) for b in (.0, .195)]; [R.add('wood', K(tube([[-.92, y + .222, .10 + .05 * s], [-.66, y + .222, -.06 + .05 * s]], .007, 7)), 1.5, walk=False) for s in (0, 1)]
    for i in range(8): R.add('dye', K(box(.040, .014, .30 - .022 * i, .003), -.28 + .052 * i, y + .035, 0), (2.5, 1.55, 4.7, 3.5, 3.7, 7.5, 7.4, 2.7)[i], walk=False)
    [R.add('wood', K(box(.44, .035, .022, .004), -.10, y, c), 1.2, walk=False) for c in (-.08, .08)]; a = np.radians([90, 210, 330, 90]); R.add('metal', K(tube(np.c_[np.cos(a[:3]) * .11, np.sin(a[:3]) * .11, 0 * a[:3]], .007, 7, True), .52, y + .10, .02), 1.3, walk=False); R.add('gold', K(lathe([(0, .03), (.02, .03), (.075, .008), (.095, 0)], 28), .85, y, .06), 1.1, two=True, walk=False); R.add('gold', K(lathe([(0, .03), (.02, .03), (.075, .008), (.095, 0)], 28).t(rx=68), .92, y + .09, -.10), 1.1, two=True, walk=False)
    R.wspot('banda', F, 4.6, .95, 1.75, 50); R.spots['banda']['stand'] = [W - 4.6, D - 1.7]; fF = lambda q_, y_, w_, h_, n: (R.add('wood', F(frame(w_ + .07, h_ + .07, .045, .03), q_, y_, .008), 1.2, walk=False), tex(R, F, n, q_, y_, w_, h_, .014)); fF(4.6, 1.95, .92, .66, 'coral'); fF(6.7, 2.0, .56, .74, 'hino')
    plant(R, W - .50, -D + .50, 0, 'fern', 1.0, seed=8, potmat='terracotta'); globe_lamp(R, 0, .3, 3.0, 3.95, .35, 1.8); R.solid(px - .85, px + .85, 1.4, -D, pz + .35); enamel_(R)
