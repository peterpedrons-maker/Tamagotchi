"""Chapter 5, the Colégio São Longuinho: the first case by daylight. A school in the holidays, with five children in it, or so says the register."""
import numpy as np
from kit import *
import props
from props import *
from doors import doorway, gap, leaf
from rooms import room
from ward import P0, oil, globe_lamp, label, tall, blanket
from clinic import skeleton
from train import tex, flat, g_
UP = 5.85      # the same yard, seen from upstairs
OCHRE, LINE, WHITE, YARD = 4.60, 3.38, 5.92, 5.5      # glass of tone YARD shows the playground (paints.js, recreio)

def sash(R, put, q, w=1.5, y=1.02, h=2.10, ajar=0, side=1, view=YARD):
    """A school window: white, wide, three panes by four, one leaf ajar because somebody was hot."""
    for x in (-w / 2, w / 2): R.add('dye', put(box(.08, h + .12, .17, .006), q + x, y - .05, -.04), WHITE)
    R.add('dye', put(box(w + .26, .10, .09, .010), q, y + h, .02), WHITE + .03); R.add('stone', put(box(w + .28, .055, .26, .012), q, y - .07, .06), 1.4); R.add('dye', put(box(.05, h, .05, .004), q, y, -.06), WHITE)
    for k in (.25, .5, .75): R.add('dye', put(box(w, .032, .04, .004), q, y + h * k, -.06), WHITE)
    for s in (-1, 1): R.add('dye', put(box(.028, h, .034, .004), q + s * w * .25, y, -.06), WHITE)
    R.add('night', put(sheet(w, h, .3), q, y + h / 2, -.085), view, cast=False)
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
    if 'l' in goods: R.add('dye', top(box(.16, .018, .22, .003), -.26, .02, 9), g.choice([2.42, 3.44, .42, 1.5]), walk=False); R.add('ivory', top(box(.15, .012, .21, .002).t(0, .003), -.256, .02, 9), 1.05, walk=False)
    if 'c' in goods: R.add('ivory', top(box(.30, .006, .21, .001), .22, .03, -6), 1.1, walk=False); R.add('wood', top(tube([[0, .012, 0], [.13, .012, .03]], .0045, 6), .24, .02), 1.5, walk=False); [R.add('ink', top(box(g.uniform(.05, .11), .0008, .0022, .0002), .13 + (i % 2) * .15, -.045 + .021 * (i // 2), -6).t(0, .0075), .6, walk=False, cast=False) for i in range(12)]
    if 'm' in goods: R.add('dye', P(M(ball(.040, 3).v * [1, .92, 1], ball(.040, 3).f), .02, .790, -.15), 2.48, walk=False); R.add('wood', P(tube([[0, 0, 0], [.004, .020, .002]], .002, 5), .02, .822, -.15), .8, walk=False); R.add('leaf', P(blade(.03, .008, .3, .6, 5, .1), .022, .835, -.15, 40), 1., two=True, walk=False)
    if 'b' in goods: Q = lambda m, a=0, b=0, c=0: P(m, a - .47, b, c + .30); R.add('leather', Q(box(.10, .25, .32, .02), 0, .06), 1.5, walk=False); R.add('leather', Q(box(.112, .15, .33, .02), 0, .17), 1.2, walk=False); [R.add('gold', Q(box(.006, .03, .022, .002), -.058, .17, c), 1., walk=False) for c in (-.09, .09)]; R.add('leather', Q(tube(curve([[0, .31, -.10], [0, .44, 0], [0, .31, .10]], 10), .008, 6)), 1., walk=False)
    if 'p' in goods: # a paper boat
        V = np.array([[-.07, .045, 0], [.07, .045, 0], [-.04, 0, .018], [.04, 0, .018], [-.04, 0, -.018], [.04, 0, -.018], [0, .075, 0], [0, .012, .0]]); R.add('ivory', T(M(V, [[0, 2, 3], [0, 3, 1], [0, 5, 4], [0, 1, 5], [2, 4, 5], [2, 5, 3], [2, 3, 6], [4, 6, 5]], True), .30, .030, -.08, 28), 1.15, two=True, walk=False)
    return P

def satchels(R, put, q, n=6, y=1.18, tones=(2.40, 3.42, .44, 1.48, 4.52, 6.4), gone=()):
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
    for i in range(5): lx = .50 + .055 * i; R.add('ivory', P(tube([[lx, .12, -.22 + .02 * i], [lx + .02, 1.52 + .05 * (i % 3), -.30]], .030, 14)), g.uniform(.8, 1.1), walk=False); R.add('dye', P(tube([[lx + .010, .80, -.262 + .010 * i], [lx + .011, .84, -.264 + .010 * i]], .0325, 14)), (2.4, 3.4, .4)[i % 3], walk=False)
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
    [R.add('dye', T(box(.155 - .006 * i, .024, .22 - .008 * i, .003), -.52, y + .0245 * i, -.05, 12 * i - 8), (.40, 3.42, 1.46, 5.7)[i], walk=False) for i in range(4)]; ap = M(ball(.041, 3).v * [1, .92, 1], ball(.041, 3).f); R.add('dye', T(ap, .18, y + .037, .16), 2.52, walk=False); R.add('wood', T(tube([[0, 0, 0], [.005, .024, .002]], .0024, 5), .18, y + .070, .16), .8, walk=False)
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
    for i, (a, h_, tn) in enumerate(((-.36, .15, 2.45), (-.24, .11, 4.62), (-.13, .18, .5), (.0, .13, 3.5))): R.add('glass', S(lathe([(0, 0), (.032, 0), (.036, .01), (.036, h_), (.018, h_ + .03), (.018, h_ + .06)], 18), a, y, .02), 1., cast=False, two=True, walk=False); R.add('dye', S(lathe([(0, .004), (.031, .004), (.033, .012), (.033, h_ * .6), (0, h_ * .6)], 16), a, y, .02), tn, walk=False)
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
    tex(R, lambda m, a=0, b=0, c=0: P(m.t(rx=-14), .52 + a, 1.55 + b, -.02 + c), 'partitura_valsa', 0, 0, .30, .22, .0); R.add('ivory', P(box(.30, .012, .03, .002), .52, 1.375, .04), 1., walk=False)
    R.spot('pianola', P0(P, 0, .95, .15), P0(P, .06, 1.36, 1.35), P0(P, 0, .90, .15), 44, [px + .05, pz + 1.65]); R.spot('rolo', P0(P, 0, .965, .16), P0(P, .02, 1.10, .74), P0(P, 0, .955, .16), 36, [px + .05, pz + 1.55]); R.spot('aspirador', (.10, .16, -2.55), (.62, 1.30, -1.05), (-.12, .20, -2.62), 46, [.65, -1.2])
    # rolls in their boxes, on a low shelf
    H = at(-3.75, 0, -D + .24, 0); R.add('wood', H(box(1.05, .78, .34, .010)), 1.1); R.add('wood', H(box(1.12, .03, .40, .010), 0, .78), 1.4); [R.add(('dye'), H(box(.055, .30, .055, .003), -.44 + .063 * i, .43, .165), (2.4, 6.5, 3.42, .4, 4.5, 1.45)[(i * 5) % 6], walk=False) for i in range(14) if i != 9]; [R.add('dye', H(box(.055, .30, .055, .003), -.44 + .063 * i, .07, .165), (6.5, 2.4, 1.45, 3.42)[(i * 3) % 4], walk=False) for i in range(14)]; R.add('ink', H(box(.98, .32, .02, .002), 0, .41, .158), 1., walk=False); R.add('ink', H(box(.98, .32, .02, .002), 0, .05, .158), 1., walk=False)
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
    for k_, (a, c, tn) in enumerate(((-.32, -.30, .46), (.22, -.32, 2.42), (.30, -.22, 4.5))): R.add('dye', T(lathe([(0, 0), (.038, 0), (.040, .10), (.036, .10), (.034, .01)], 18), a, y, c), tn, two=True, walk=False); [R.add('wood', T(tube([[0, .02, 0], [g.uniform(-.035, .035), .20 + g.uniform(-.02, .03), g.uniform(-.035, .035)]], .0042, 6), a, y, c), g.uniform(1.1, 1.7), walk=False) for _ in range(4)]
    [R.add('dye', T(tube([[0, .007, 0], [.075, .007, 0]], .0065, 7), g.uniform(-.95, .95), y, g.uniform(-.36, .36), g.uniform(0, 360)), t, walk=False) for t in (2.5, .5, 3.5, 4.7, 1.6, 6.3, 2.7, .3, 3.4, 4.6)]
    lo = M(ball(.10, 3).v * [1.35, .62, .72], ball(.10, 3).f); R.add('dye', T(lo, -.42, y + .055, .26, 20), 4.40, walk=False); [R.add('dye', T(tube(curve([[-.012, .054, -.040], [0, .062, 0], [.012, .054, .040]], 8), .007, 6), -.42 + d_ * .94, y + .053 - abs(d_) * .10, .26 - d_ * .34, 40), 4.70, walk=False) for d_ in (-.06, 0, .06)]; R.node('miolo', P0(T, -.24, y, .26)); R.add('ivory', T(M(ball(.055, 2).v * [1.0, .55, .85], ball(.055, 2).f), -.24, y + .028, .26), .98, walk=False); [R.add('ink' if i % 3 else 'ivory', T(ball(.006, 1), -.20 + g.normal(0, .06), y + .005, .26 + g.normal(0, .05)), 1.3, walk=False, cast=False) for i in range(18)]; R.end(); R.spot('desenhos', (tx, y, tz), (tx - .95, 1.72, tz + .55), (tx - .05, y - .04, tz), 50, [tx - 1.15, tz + .5]); R.spot('miolo', P0(T, -.24, y, .26), P0(T, -.24, y + .50, -.26), P0(T, -.30, y, .20), 40, [tx - 1.1, tz - .1])
    for s in (-1, 1): R.add('wood', T(box(1.9, .03, .24, .008), 0, .36, s * .66), 1.3); [R.add('wood', T(box(.05, .36, .20, .006), a * .8, 0, s * .66), 1.1) for a in (-1, 1)]
    easel(R, 1.15, 2.35, 215, 'des_barco'); R.spot('cavalete', (1.15, 1.0, 2.35), (.35, 1.45, 1.05), (1.15, .98, 2.32), 44, [.25, 1.0])
    # ---- five portraits of the benefactor, from life. In all five he is leaving
    for i in range(5): qx = 1.35 + 1.05 * i; w_, h_ = .60, .80; y_ = 2.02 + (.06, -.05, .04, -.03, .05)[i]; R.add('dye', Rt(box(w_ + .06, h_ + .06, .012, .003), qx, y_ - h_ / 2 - .03, .006), (4.5, 2.4, .42, 3.4, 1.48)[i], walk=False); R.node('tex_costas%d' % i, P0(Rt, qx, y_, .016)); R.add('tex', Rt(sheet(w_, h_, .05), qx, y_, .016), 1., walk=False, cast=False); R.end(); [R.add('gold', Rt(ball(.008, 1), qx + s * .27, y_ + .37, .018), 1.1, walk=False) for s in (-1, 1)]
    label(R, Rt, 'pl_benfeitor', 3.45, 2.72, 1.50, .20, ground=5.7); R.wspot('retratos', Rt, 3.45, 2.05, 3.1, 58); R.spots['retratos']['stand'] = [W - 1.05, 2.35]
    # ---- front wall: the band that never agrees
    K = lambda m, a=0, b=0, c=0: F(m, 4.6 + a, b, c + .24); R.add('wood', K(box(2.3, .80, .44, .010), 0, 0), 1.05); R.add('wood', K(box(2.38, .035, .50, .010), 0, .80), 1.4); [R.add('wood', K(frame(.70, .62, .05, .02), -.75 + .75 * i, .42, .222), 1.35, walk=False) for i in range(3)]; y = .836
    dr = lathe([(0, 0), (.17, 0), (.175, .01), (.175, .20), (.17, .21)], 30); R.add('dye', K(dr, -.80, y, 0), 2.44, walk=False); R.add('ivory', K(lathe([(0, .214), (.165, .214), (.172, .206)], 30), -.80, y, 0), 1.05, walk=False); [R.add('gold', K(lathe([(.176, b), (.184, b + .008), (.176, b + .018)], 30), -.80, y, 0), 1., walk=False) for b in (.0, .195)]; [R.add('wood', K(tube([[-.92, y + .222, .10 + .05 * s], [-.66, y + .222, -.06 + .05 * s]], .007, 7)), 1.5, walk=False) for s in (0, 1)]
    for i in range(8): R.add('dye', K(box(.040, .014, .30 - .022 * i, .003), -.28 + .052 * i, y + .035, 0), (2.5, 1.55, 4.7, 3.5, 3.7, .5, .4, 2.7)[i], walk=False)
    [R.add('wood', K(box(.44, .035, .022, .004), -.10, y, c), 1.2, walk=False) for c in (-.08, .08)]; a = np.radians([90, 210, 330, 90]); R.add('metal', K(tube(np.c_[np.cos(a[:3]) * .11, np.sin(a[:3]) * .11, 0 * a[:3]], .007, 7, True), .52, y + .10, .02), 1.3, walk=False); R.add('gold', K(lathe([(0, .03), (.02, .03), (.075, .008), (.095, 0)], 28), .85, y, .06), 1.1, two=True, walk=False); R.add('gold', K(lathe([(0, .03), (.02, .03), (.075, .008), (.095, 0)], 28).t(rx=68), .92, y + .09, -.10), 1.1, two=True, walk=False)
    R.wspot('banda', F, 4.6, .95, 1.75, 50); R.spots['banda']['stand'] = [W - 4.6, D - 1.7]; fF = lambda q_, y_, w_, h_, n: (R.add('wood', F(frame(w_ + .07, h_ + .07, .045, .03), q_, y_, .008), 1.2, walk=False), tex(R, F, n, q_, y_, w_, h_, .014)); fF(4.6, 1.95, .92, .66, 'coral'); fF(6.7, 2.0, .56, .74, 'hino')
    plant(R, W - .50, -D + .50, 0, 'fern', 1.0, seed=8, potmat='terracotta'); globe_lamp(R, 0, .3, 3.0, 3.95, .35, 1.8); R.solid(px - .85, px + .85, 1.4, -D, pz + .35); enamel_(R)

# ---------- the corridor ----------
def flags(R, a, b, sag=.32, n=13, k=0, tones=(2.52, 4.74, 3.50, .62, 1.58, 5.8)):
    """Little paper flags of Saint John, a month late in coming down."""
    a, b = np.array(a, float), np.array(b, float); t = np.linspace(0, 1, 24); L = a + (b - a) * t[:, None]; L[:, 1] -= sag * 4 * t * (1 - t); R.add('ivory', tube(L, .004, 4), 1., cast=False, walk=False); ry = np.degrees(np.arctan2(-(b - a)[2], (b - a)[0])); F, T = [], []; g = g_(70 + k)
    for i in range(n): u = (i + .5) / n; p = a + (b - a) * u; p[1] -= sag * 4 * u * (1 - u); F.append(M([[-.085, 0, 0], [.085, 0, 0], [.085, -.25, .02], [0, -.17, .012], [-.085, -.25, .02]], [[0, 3, 1], [1, 3, 2], [0, 4, 3]]).t(rx=g.uniform(-16, 16)).t(*p, ry)); T.append(tones[(i + k) % len(tones)])
    R.many('dye', F, T, two=True, cast=False, walk=False)

def broom(R, x, z, ry, lean=9):
    P = lambda m, a=0, b=0, c=0: at(x, 0, z, ry)(m.t(a, b, c).t(rx=-lean)); R.add('wood', P(tube([[0, .26, 0], [0, 1.45, 0]], .012, 8)), 1.4); R.add('straw', P(lathe([(.075, 0), (.070, .10), (.036, .27), (.016, .33)], 14)), 1.1); [R.add('dye', P(lathe([(r_, b), (r_ + .003, b + .008), (r_, b + .016)], 14)), 2.5, walk=False) for r_, b in ((.054, .17), (.043, .22))]

def clay_filter(R, x, z, ry):
    """The clay filter of every Brazilian house: water from the top half falls, clean and cold, into the bottom one."""
    P = at(x, 0, z, ry); R.add('wood', P(box(.46, .04, .42, .008), 0, .70), 1.3); [R.add('wood', P(box(.045, .70, .045, .006), a * .19, 0, c * .17), 1.1) for a in (-1, 1) for c in (-1, 1)]; R.add('wood', P(box(.40, .025, .36, .006), 0, .22), 1.2); K = 'terracotta'
    R.add(K, P(lathe([(0, 0), (.125, 0), (.140, .02), (.148, .15), (.140, .27), (.146, .28), (.146, .30), (0, .30)], 32), 0, .74), 1.25); R.add(K, P(lathe([(.128, 0), (.146, .02), (.150, .15), (.142, .26), (.150, .27), (.150, .29), (0, .29)], 32), 0, 1.045), 1.35); R.add(K, P(lathe([(.155, 0), (.150, .02), (.07, .05), (.022, .062), (.030, .085), (0, .10)], 28), 0, 1.335), 1.2)
    R.add('metal', P(tube([[0, .79, .14], [0, .79, .20]], .010, 8)), 1.2, walk=False); R.add('dye', P(box(.012, .05, .018, .003), 0, .79, .195), 2.5, walk=False); R.add('metal', P(tube([[0, .79, .195], [0, .765, .205]], .008, 8)), 1.2, walk=False)
    for a, c, t in ((-.13, .14, .62), (.14, .13, 2.5)): R.add('dye', P(lathe([(0, 0), (.032, 0), (.034, .07), (.031, .07), (.029, .006), (0, .006)], 18), a, .74, c), t, two=True, walk=False); R.add('dye', P(tube(curve([[.033, .015, 0], [.058, .035, 0], [.033, .058, 0]], 8), .005, 6), a, .74, c, 40), t, walk=False)

def doll(P, R, a, b, c, ry=0, dress=2.55, k=1.):
    """A rag doll that has been waiting on that shelf since before the war."""
    Q = lambda m, x=0, y=0, z=0: P(M(m.v * k, m.f), a + x * k, b + y * k, c + z * k, ry); R.add('dye', Q(lathe([(0, 0), (.075, 0), (.070, .02), (.028, .12), (.020, .13), (0, .13)], 20)), dress, walk=False); h = ball(.042, 2); R.add('dye', Q(h, 0, .165, 0), 6.90, walk=False); R.add('dye', Q(M(h.v * [1.08, 1.02, 1.05], h.f), 0, .174, -.010), 4.42, walk=False)
    for s in (-1, 1): R.add('dye', Q(tube([[s * .022, .112, 0], [s * .070, .060, .020]], .009, 7)), 6.90, walk=False); R.add('ivory', Q(tube([[s * .022, .012, .04], [s * .026, .006, .115]], .011, 7)), 1.1, walk=False); R.add('ink', Q(ball(.0052, 1), s * .015, .168, .040), 1., walk=False); R.add('dye', Q(tube(curve([[s * .040, .175, -.01], [s * .060, .140, .0], [s * .056, .105, .012]], 7), .010, 6)), 4.42, walk=False)

def lost_and_found(R, x, z, ry, w=2.7):
    """The one institution in the building that has never failed: whatever is lost here is, sooner or later, on these shelves."""
    P = at(x, 0, z, ry); K = 'wood'; d, h = .46, 2.30; R.add(K, P(box(w, .66, d, .010)), 1.05); [R.add(K, P(frame(.80, .46, .05, .02), a, .34, d / 2 + .002), 1.3, walk=False) for a in (-.88, 0, .88)]; R.add(K, P(box(w + .06, .035, d + .05, .010), 0, .66), 1.35); [R.add(K, P(box(.05, h - .7, d, .006), s * (w / 2 - .025), .69), 1.1) for s in (-1, 1)]; R.add(K, P(box(w - .06, h - .72, .02, .003), 0, .69, -d / 2 + .02), .95, walk=False); R.add(K, P(box(w + .10, .10, d + .08, .014), 0, h - .02), 1.4); R.add(K, P(box(w - .06, .025, d - .05, .004), 0, 1.44, -.01), 1.25)
    for a in (-w / 6, w / 6): R.add(K, P(box(.035, h - .72, .035, .005), a, .69, d / 2 - .02), 1.3)
    R.add('glass', P(sheet(w - .08, h - .74, .5), 0, .69 + (h - .74) / 2, d / 2 - .02), 1., cast=False, walk=False); y0, y1 = .695, 1.466; tag = lambda a, b, c: R.add('ivory', P(box(.052, .032, .002, .001).t(rz=-8), a, b, c), 1.15, walk=False)
    # below: a top hat, a boot, teeth, a cage, an umbrella with somebody's name on it
    R.add('ink', P(lathe([(.135, 0), (.132, .008), (.088, .012), (.084, .15), (.090, .165), (0, .168)], 28), -1.12, y0, 0), 1.6, walk=False); R.add('dye', P(lathe([(.0885, .014), (.0885, .04)], 28), -1.12, y0, 0), 2.45, two=True, walk=False)
    R.add('leather', P(lathe([(0, 0), (.042, 0), (.046, .05), (.045, .22), (.050, .23), (.043, .23)], 16), -.80, y0 + .012, -.05), 1.1, two=True, walk=False); b_ = ball(.05, 2); R.add('leather', P(M(b_.v * [.92, .75, 1.75], b_.f), -.80, y0 + .036, .015), 1.1, walk=False)
    R.add('glass', P(lathe([(0, .004), (.036, .004), (.042, .11)], 20), -.62, y0, .08), 1., two=True, cast=False, walk=False); [R.add('dye', P(tube(np.c_[np.cos(np.linspace(.1, 3.04, 9)) * .022, np.full(9, .030 + .016 * j), np.sin(np.linspace(.1, 3.04, 9)) * .020], .006, 6), -.62, y0, .075), 2.8, walk=False) for j in (0, 1)]; R.add('ivory', P(tube(np.c_[np.cos(np.linspace(.1, 3.04, 9)) * .022, np.full(9, .038), np.sin(np.linspace(.1, 3.04, 9)) * .021], .0045, 6), -.62, y0, .076), 1.3, walk=False)
    C = lambda m, a=0, b=0, c=0: P(m, -.16 + a, y0 + b, -.02 + c); R.add('gold', C(lathe([(0, 0), (.13, 0), (.13, .02), (.125, .022)], 24)), 1., walk=False); [R.add('gold', C(tube(curve([[np.sin(a) * .125, .02, np.cos(a) * .125], [np.sin(a) * .125, .26, np.cos(a) * .125], [np.sin(a) * .06, .36, np.cos(a) * .06], [0, .385, 0]], 9), .0028, 4)), 1., walk=False) for a in np.linspace(0, 2 * np.pi, 14, endpoint=False)]; R.add('gold', C(tube(np.c_[np.cos(np.linspace(0, 6.28, 14)) * .022, .41 + np.sin(np.linspace(0, 6.28, 14)) * .022, np.zeros(14)], .003, 5)), 1., walk=False)
    R.add('dye', P(M(ball(.095, 3).v, ball(.095, 3).f), .30, y0 + .095, .02), 2.5, walk=False); R.add('dye', P(M(ball(.0965, 3).v * [1, .28, 1], ball(.0965, 3).f), .30, y0 + .095, .02), 5.8, walk=False); doll(P, R, .62, y0, .03, -12); doll(P, R, .84, y0, -.03, 10, .6, .85)
    U = lambda m: P(m, 1.20, y0, -.10); [R.add('dye', U(tube([[-.02 + .05 * i, 0, .0], [.03 * i - .02, .62, -.03]], [.026, .012], 9)), t, walk=False) for i, t in enumerate((3.44, .42, 2.45))]; [R.add('wood', U(tube(curve([[.03 * i - .02, .62, -.03], [.03 * i - .02, .70, -.03], [.03 * i - .01, .735, .0], [.03 * i, .70, .03]], 9), .009, 6)), 1.5, walk=False) for i in range(3)]
    # above: a horn, one glove of every pair, a windmill, a kite, spectacles, a wig
    H = lambda m, a=0, b=0, c=0: P(m, -1.08 + a, y1 + .06 + b, c); R.add('gold', H(lathe([(.012, 0), (.014, .20), (.028, .30), (.085, .38), (.080, .38), (.02, .29)], 22).t(rz=-90), -.16, .02, 0), 1.05, two=True, walk=False); R.add('gold', H(tube(np.c_[np.cos(np.linspace(0, 12.4, 40)) * .052, .02 + np.sin(np.linspace(0, 12.4, 40)) * .052, np.linspace(-.02, .03, 40)], .009, 7), -.02), 1.05, walk=False)
    for i, t in enumerate((2.45, 7.5, 3.5, 6.4)):
        X = -.66 + .115 * i; R.add('dye', P(M(ball(.036, 2).v * [1, 1.25, .35], ball(.036, 2).f), X, y1 + .055, .06), t, walk=False); [R.add('dye', P(tube([[X - .024 + .016 * j, y1 + .085, .06], [X - .032 + .021 * j, y1 + .145 - .008 * abs(j - 1.4), .062]], .0085, 6)), t, walk=False) for j in range(4)]; R.add('dye', P(tube([[X + .028, y1 + .045, .06], [X + .054, y1 + .085, .064]], .009, 6)), t, walk=False)
    R.add('straw', P(M(ball(.085, 3).v * [1, .80, 1.05], ball(.085, 3).f), -.08, y1 + .07, 0), 1.4, walk=False); [R.add('straw', P(tube(curve([[-.08 + s * .07, y1 + .08, .02], [-.08 + s * .10, y1 + .03, .05], [-.08 + s * .09, y1 + .008, .10]], 8), .022, 8)), 1.4, walk=False) for s in (-1, 1)]
    for i in range(4): a = i * np.pi / 2 + .3; R.add('dye', P(M([[0, 0, 0], [np.cos(a) * .10, np.sin(a) * .10, .03], [np.cos(a + .8) * .11, np.sin(a + .8) * .11, .0]], [[0, 1, 2]]), .24, y1 + .30, .05), (2.55, 4.75, .62, 3.5)[i], two=True, walk=False)
    R.add('wood', P(tube([[.24, y1, .04], [.24, y1 + .30, .045]], .0055, 6)), 1.5, walk=False); R.add('china', P(lathe([(0, 0), (.040, 0), (.030, .06), (.026, .10), (.030, .11)], 16), .24, y1, .04), 1.1, two=True, walk=False)
    ks = np.array([[0, .24, 0], [.15, 0, 0], [0, -.24, 0], [-.15, 0, 0]]); [R.add('dye', P(M([ks[i], ks[(i + 1) % 4], [0, 0, 0]], [[0, 1, 2]]).t(rx=-14, rz=12), .62, y1 + .30, -.08), t, two=True, walk=False) for i, t in enumerate((2.52, 4.75, .6, 3.5))]; R.add('dye', P(tube(curve([[.57, y1 + .08, -.05], [.66, y1 + .04, .02], [.74, y1 + .02, .06], [.84, y1 + .015, .04]], 14), .004, 5)), 2.5, walk=False)
    for j in range(3): X = 1.02 + .09 * (j % 3); R.add('gold', P(tube([[X, y1 + .012, .05], [X + .02, y1 + .012, .14]], .005, 6)), 1., walk=False); R.add('gold', P(tube(np.c_[X + np.cos(np.linspace(0, 6.28, 12)) * .018, np.full(12, y1 + .012), .035 + np.sin(np.linspace(0, 6.28, 12)) * .018], .004, 5)), 1., walk=False)
    for a, b, c in ((-1.12, y0 + .09, .10), (-.80, y0 + .16, .05), (.30, y0 + .02, .13), (.62, y0 + .02, .16), (1.20, y0 + .30, .02), (-.20, y1 + .03, .11), (.62, y1 + .20, .03), (-1.06, y1 + .03, .08), (-.16, y0 + .05, .13)): tag(a, b, c)
    tex(R, P, 'achados', 0, h + .20, 1.70, .26, .06); R.add('wood', P(box(1.78, .34, .03, .008), 0, h + .03, .035), 1.2, walk=False); return P

@room(16.0, 4.6, 4.2)
def corredore(R):
    W, D = 8.0, 2.3; props.rn = g_(521); g = g_(522); R.shell('checker', 'ivory', tone=1.10, beams=0, ctone=.90); xb, xf = lambda x: x + W, lambda x: W - x; win = (-6.3, -4.0, -1.7); BAND = 1.33
    B, Rt, F, L = R.walls([[gap(xb(-5.0)), gap(xb(1.5))], [], [(xf(x) - .75, xf(x) + .75, 1.02, 3.12) for x in win] + [gap(xf(1.0)), gap(xf(3.7))], [gap(D, 1.8, 2.5), (D - .9, D + .9, 2.62, 3.42)]], mat='ivory', dado=0, trim='wood', tone=.90, step=.13, corn=False); cornice(R, (B, Rt, F, L)); cy = lambda q, w=1.06: (q - w / 2 - .11, q + w / 2 + .11)
    for put, l, cuts in ((B, 2 * W, [cy(xb(-5.0)), cy(xb(1.5))]), (Rt, 2 * D, []), (F, 2 * W, [cy(xf(1.0)), cy(xf(3.7))]), (L, 2 * D, [cy(D, 1.8)])): oil(R, put, l, cuts, h=1.18, tone=BAND, line=3.40)
    d = (-.30, -.80, -.95)
    for i, x in enumerate(win): sash(R, F, xf(x), ajar=(0, 0, 55)[i], side=1); beam(R, x, 1.1, 1.5, 2.0, D - .06, d, 3.2, .8); R.light(x, 2.1, D - .55, 1.05, .45, 'cool')
    R.moon(d, 1.05); doorway(R, B, xb(-5.0), 'sala', mat='wood', glass=True); doorway(R, B, xb(1.5), 'musica', mat='wood', glass=True); doorway(R, F, xf(1.0), 'refeitorio', mat='wood'); doorway(R, F, xf(3.7), 'diretoriae', mat='wood'); doorway(R, L, D, 'patio', w=1.8, h=2.5, double=True, mat='wood')
    for n, put, q in (('pl_sala', B, xb(-5.0)), ('pl_musica', B, xb(1.5)), ('pl_refeitorio', F, xf(1.0)), ('pl_diretoria', F, xf(3.7))): label(R, put, n, q, 2.60, .62, .16, ground=5.7)
    # the fanlight over the way out
    R.add('night', L(sheet(1.8, .8, .3), D, 3.02, -.10), YARD, cast=False); [R.add('ivory', L(tube([[D, 2.64, -.05], [D + np.cos(a) * .88, 2.64 + np.sin(a) * .76, -.05]], .014, 6), 0, 0), 1.1, walk=False) for a in np.linspace(.35, np.pi - .35, 5)]; R.add('ivory', L(tube(np.c_[D + np.cos(np.linspace(0, np.pi, 24)) * .42, 2.64 + np.sin(np.linspace(0, np.pi, 24)) * .36, np.full(24, -.05)], .014, 6), 0, 0), 1.1, walk=False); R.add('wood', L(frame(1.86, .86, .09, .06), D, 3.02, .0), 1.25, walk=False)
    # ---- lost and found, and the clock over it
    P = lost_and_found(R, -1.75, -D + .26, 0); R.spot('achados', P0(P, 0, 1.35, .2), P0(P, .10, 1.62, 2.45), P0(P, 0, 1.36, .2), 56, [-1.75, .65]); R.spot('achados2', P0(P, .55, 1.0, .1), P0(P, .55, 1.40, 1.25), P0(P, .52, 1.10, .1), 46, [-1.2, -.35])
    ck = lathe([(0, .02), (.19, .02), (.20, .045), (.225, .05), (.235, .03), (.235, 0), (0, 0)], 36).t(rx=90); R.add('darkwood', B(ck, xb(-1.75), 3.15, .0), 1.6, walk=False); tex(R, B, 'relogio_esc', xb(-1.75), 3.15, .37, .37, .026)
    # ---- the stairs, and a banister polished by three generations of trousers
    n = 11; sx, zs, wd = 4.35, -D + .66, 1.20
    for i in range(n): x = sx + i * .27; h = (i + 1) * .175; R.add('wood', box(.29, .04, wd, .008), 1.45, x=x, y=h - .04, z=zs); R.add('ivory', box(.26, h - .04, wd - .04, .002), .92, x=x, z=zs); R.add('wood', lathe([(.014, 0), (.022, .06), (.013, .14), (.024, .36), (.013, .54), (.014, .80)], 8), 1.2, x=x, y=h, z=zs + wd / 2 - .06, walk=i < 3)
    top = n * .175; R.add('wood', box(W - sx - n * .27 + .16, .04, wd, .008), 1.45, x=(W + sx + n * .27 - .16) / 2, y=top - .04, z=zs); R.add('ivory', box(W - sx - n * .27 + .16, top - .04, wd - .04, .002), .92, x=(W + sx + n * .27 - .16) / 2, z=zs); zr = zs + wd / 2 - .06; R.add('wood', tube([[sx - .10, .98, zr], [sx + (n - 1) * .27 + .1, .98 + (n - .45) * .175, zr], [W - .02, .98 + (n - .45) * .175, zr]], .038, 10), 1.8, walk=False); R.add('wood', lathe([(.07, 0), (.07, .18), (.048, .22), (.056, .82), (.07, .88), (.07, 1.0), (.036, 1.04), (.075, 1.12), (.075, 1.16), (0, 1.22)], 18), 1.4, x=sx - .22, z=zr)
    [R.add('wood', lathe([(.014, 0), (.022, .06), (.013, .14), (.024, .36), (.013, .54), (.014, .80)], 8), 1.2, x=sx + (n + .1 + i * .8) * .27, y=top, z=zr, walk=False) for i in range(3)]
    dq = zs + D; [R.add(mt, Rt(m, dq - .41, top, .03), tn, walk=False, cast=mt != 'glass') for mt, m, tn in leaf(.82, 1.92, False, 'wood')]; R.add('wood', Rt(frame(.84, 1.94, .10, .05), dq, top + .97, .02), 1.25, walk=False); label(R, Rt, 'pl_dormitorio', dq, top + 2.14, .56, .14, ground=5.7); R.door('dormitorio', sx - .42, zs, -90); R.solid(sx - .2, W, 3.8, -D, zs + wd / 2)
    label(R, B, 'nao_escorregar', xb(3.45), 1.75, .54, .32, ground=5.7); R.wspot('corrimao', B, xb(3.45), 1.72, 1.3, 40); R.spots['corrimao']['stand'] = [3.45, -.7]
    # ---- the corner of Seu Belarmino: a chair, the keys, the bell of the inspectors, his lunch tin
    T = at(6.55, 0, D - .36, 180); R.add('wood', T(box(1.0, .035, .52, .010), 0, .72), 1.35); [R.add('wood', T(box(.045, .72, .045, .006), a * .45, 0, c * .21), 1.1) for a in (-1, 1) for c in (-1, 1)]; R.add('wood', T(box(.86, .12, .44, .006), 0, .60), 1.1); y = .756
    R.add('gold', T(lathe([(.060, 0), (.056, .012), (.040, .055), (.028, .085), (0, .095)], 22), -.30, y, .05), 1.05, walk=False); R.add('darkwood', T(lathe([(.012, .09), (.016, .11), (.013, .17), (.020, .20), (0, .22)], 14), -.30, y, .05), 1.4, walk=False); R.add('metal', T(box(.20, .09, .13, .02), .28, y, .02, 12), 1.2, walk=False); R.add('metal', T(tube(curve([[.24, y + .09, .02], [.27, y + .135, .015], [.33, y + .09, .01]], 8), .004, 5)), 1.2, walk=False); flat(R, T, 'caderno_bedel', .0, y + .004, .04, .17, .24, -8); R.add('wood', T(tube([[0, 0, 0], [.14, 0, .03]], .004, 6), .10, y + .008, .10), 1.6, walk=False)
    chair(R, 6.30, D - 1.05, 20, 'leather'); K = lambda m, a=0, b=0, c=0: F(m, xf(6.55) + a, 1.62 + b, c); R.add('wood', K(box(.86, .52, .025, .008), 0, 0, .012), 1.15, walk=False); hk = [(a, b) for b in (.40, .18) for a in np.linspace(-.35, .35, 6)]
    for i, (a, b) in enumerate(hk):
        R.add('gold', K(tube(curve([[a, b, .02], [a, b - .008, .05], [a, b + .014, .055]], 6), .004, 5)), 1., walk=False)
        if i != 8: R.add('metal', K(tube(np.c_[a + np.cos(np.linspace(0, 6.28, 12)) * .016, b - .020 + np.sin(np.linspace(0, 6.28, 12)) * .016, np.full(12, .046)], .0036, 5)), 1.2, walk=False); R.add('metal', K(box(.007, .075, .005, .001), a, b - .110, .046), 1.2, walk=False); R.add('metal', K(box(.024, .016, .004, .001), a + .010, b - .108, .046), 1.2, walk=False)
    tex(R, F, 'pl_chaves', xf(6.55), 2.215, .52, .09, .030); R.wspot('chaves', F, xf(6.55), 1.90, 1.45, 40); R.spots['chaves']['stand'] = [6.75, .75]; R.spot('mesabedel', P0(T, 0, y, .05), P0(T, .04, y + .62, .82), P0(T, 0, y - .02, .02), 42, [7.3, .85]); broom(R, 7.72, D - .30, 200); Bk = at(7.55, 0, 1.15); R.add('metal', Bk(lathe([(0, 0), (.12, 0), (.155, .26), (.160, .265), (.150, .26), (.115, .012), (0, .012)], 24)), 1.2, two=True)
    # ---- notices, the clay filter, the box for the Sunday letters
    q = xb(-3.62) ; bd = lambda n, a, b, w_, h_, rz=0: (R.add('ivory', F(sheet(w_, h_, .05).t(rz=rz), xf(-.32) + a, b, .040), 1., walk=False), tex(R, F, n, xf(-.32) + a, b, w_, h_, .043, rz), R.add('dye', F(ball(.009, 1), xf(-.32) + a, b + h_ * .44, .048), 2.5, walk=False))
    R.add('straw', F(box(1.20, 1.00, .02, .003), xf(-.32), 1.42, .010), .9, walk=False); R.add('wood', F(frame(1.20, 1.00, .06, .035), xf(-.32), 1.92, .010), 1.25, walk=False); bd('horario_sino', -.34, 1.98, .40, .56, 1); bd('aviso_perua', .20, 1.99, .46, .60, -2); bd('aviso_osvaldo', -.33, 1.58, .34, .20, -3); bd('aviso_gol', .26, 1.56, .30, .18, 4); R.wspot('avisos', F, xf(-.32), 1.88, 1.35, 46); R.spots['avisos']['stand'] = [-.32, .75]
    clay_filter(R, 2.62, -D + .30, 0); R.wspot('filtro', B, xb(2.62), 1.05, 1.5, 44); R.spots['filtro']['stand'] = [2.62, -.75]
    Cx = lambda m, a=0, b=0, c=0: F(m, xf(2.35) + a, 1.12 + b, c); R.add('dye', Cx(box(.44, .34, .20, .012), 0, 0, .10), 2.46); R.add('dye', Cx(box(.47, .035, .23, .010), 0, .335, .112), 2.52, walk=False); R.add('ink', Cx(box(.26, .018, .012, .003), 0, .275, .198), 1., walk=False); tex(R, F, 'cx_cartas', xf(2.35), 1.265, .34, .17, .204); [R.add('ivory', Cx(box(.20, .11, .004, .001).t(rz=t), a, .27, .195 + .004 * i), 1.15, walk=False) for i, (a, t) in enumerate(((-.03, 8), (.05, -11)))]; R.wspot('cartas', F, xf(2.35), 1.32, 1.05, 38); R.spots['cartas']['stand'] = [2.35, .85]
    # ---- the gallery of the grateful: classes of other years, and a frame that has been waiting for its photograph since 1946
    fr = lambda put, n, q, y_, w_, h_: (R.add('wood', put(frame(w_ + .07, h_ + .07, .045, .03), q, y_, .008), 1.2, walk=False), tex(R, put, n, q, y_, w_, h_, .014)); [fr(B, 'turma%d' % yv, xb(x), 1.92 + (.03 if i % 2 else -.02), .62, .46) for i, (yv, x) in enumerate(((1921, -7.4), (1933, -6.55)))]; fr(B, 'turma1938', xb(.42), 1.94, .62, .46)
    q = xb(3.45); R.add('gold', B(frame(.66, .84, .085, .05), xb(-3.72), 2.10, .010), 1.05, walk=False); tex(R, B, 'benf_vazio', xb(-3.72), 2.10, .64, .82, .014); label(R, B, 'pl_benf', xb(-3.72), 1.47, .62, .17, ground=5.7); R.wspot('benf', B, xb(-3.72), 1.95, 1.45, 44); R.spots['benf']['stand'] = [-3.72, -.4]
    label(R, L, 'nao_correr', D + 1.62, 1.95, .60, .22, ground=5.7); plant(R, -W + .42, -D + .42, 0, 'fern', .95, seed=5, potmat='terracotta'); bn = at(-2.85, 0, D - .24, 180)
    R.add('wood', bn(box(3.6, .04, .30, .010), 0, .42), 1.4); [R.add('wood', bn(box(.05, .42, .26, .008), a, 0), 1.1) for a in (-1.65, 0, 1.65)]; R.add('dye', bn(M(ball(.085, 3).v * [1, .62, 1.1], ball(.085, 3).f), -.9, .50, 0), .46, walk=False); R.add('dye', bn(blade(.10, .075, .1, .3, 6, .1), -.9, .475, .06), .40, two=True, walk=False); [R.add('dye', bn(box(.15, .022, .21, .003), .75, .46 + .023 * i, 0, 9 * i), (2.42, 3.44, 4.5)[i], walk=False) for i in range(3)]
    # ---- thirty metres of paper flags, and a paper plane that never came down
    for i in range(6): x = -7.0 + 1.9 * i; flags(R, [x, 3.62, -D + .05], [x + (1.0 if i % 2 else -.6) + .6, 3.62, D - .05], .22, 14, i)
    for x in (-4.2, 1.0): globe_lamp(R, x, 0, 3.05, 4.15, .35, 1.6)
    V = np.array([[0, 0, .17], [-.09, .02, -.12], [-.012, .0, -.12], [0, -.045, -.11], [.012, 0, -.12], [.09, .02, -.12]]); R.add('ivory', at(1.06, 3.225, .02, 30)(M(V, [[0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 5, 4]], True)), 1.2, two=True, walk=False)
    R.solid(-3.15, -.35, 2.4, -D, -D + .55); enamel_(R)

# ---------- the dormitory ----------
def cot(R, x, z, who, wool, seed=0, night=True):
    """A child's iron bed, head to the window. Whoever sleeps here is written on the foot of it."""
    P = at(x, 0, z, 0); w, l = .82, 1.72; e = WHITE - .06
    for sz, h in ((-1, .98), (1, .74)):
        path = np.array([[-w / 2, 0, 0], [-w / 2, h - .14, 0], [-w / 2 + .035, h - .04, 0], [-w / 2 + .13, h, 0], [w / 2 - .13, h, 0], [w / 2 - .035, h - .04, 0], [w / 2, h - .14, 0], [w / 2, 0, 0]]); R.add('dye', P(tube(path, .019, 9), 0, .02, sz * l / 2), e); R.add('dye', P(tube([[-w / 2, .32, 0], [w / 2, .32, 0]], .013, 7), 0, 0, sz * l / 2), e); R.many('dye', [P(tube([[0, .32, 0], [0, h, 0]], .0075, 5), i * w / 5.2, 0, sz * l / 2) for i in (-2, -1, 0, 1, 2)], [e] * 5, walk=False)
    [R.add('dye', P(box(.032, .06, l, .005), s * w / 2, .28, 0), e) for s in (-1, 1)]; R.add('cloth', P(cushion(w - .05, .18, l - .05, 9, 20), 0, .405, 0), 1.15); y = .505; R.add('cloth', P(cushion(.52, .12, .32, 3.0), 0, y + .05, -.64, 0, -10), 1.35, walk=False)
    R.add('dye', P(blanket(w, 1.24, .20, n=30, m=22, seed=seed), 0, y + .004, -.40), wool, two=True, walk=False); R.add('cloth', P(blanket(w + .012, .22, .185, n=8, m=22, seed=seed, slack=.3, out=.042), 0, y + .012, -.46), 1.35, two=True, walk=False)
    R.add('dye', P(box(.30, .11, .010, .004), 0, .60, l / 2 + .022), 5.7, walk=False); tex(R, P, 'cama_' + who, 0, .655, .27, .09, l / 2 + .030)
    if night: C = lambda m, a=0, b=0, c=0, r=0: P(m, .70 + a, b, -.62 + c, r); [R.add('wood', C(box(.36, .085, .34, .004), 0, .02 + .105 * i), 1.2 + .1 * (i % 2)) for i in range(4)]; R.add('wood', C(box(.38, .02, .36, .004), 0, .435), 1.45); return P, C
    return P, None

@room(14.4, 6.4, 3.6)
def dormitorioe(R):
    W, D = 7.2, 3.2; props.rn = g_(531); g = g_(532); R.shell('planks', 'ivory', tone=1.25, beams=0, ctone=.90); xs = (-5.4, -2.75, -.1, 2.45, 4.95); names = ('tiao', 'marta', 'bento', 'cosme', 'damiao'); xb, xf = lambda x: x + W, lambda x: W - x; wy, wh, ww = 1.10, 1.80, 1.30
    B, Rt, F, L = R.walls([[(xb(x) - ww / 2, xb(x) + ww / 2, wy, wy + wh) for x in xs], [gap(4.6, .86, 2.0)], [gap(xf(-5.7))], []], mat='ivory', dado=0, trim='wood', tone=.90, step=.13, corn=False); cornice(R, (B, Rt, F, L), None)
    for put, l, cuts in ((B, 2 * W, []), (Rt, 2 * D, [(4.06, 5.14)]), (F, 2 * W, [(xf(-5.7) - .64, xf(-5.7) + .64)]), (L, 2 * D, [])): oil(R, put, l, cuts, h=1.0, tone=.66, line=2.52)
    [R.add('wood', box(.16, .18, 2 * D, .012), 1.05, x=x, y=3.42) for x in (-4.1, 0, 4.1)]; d = (.22, -.80, 1)
    for i, x in enumerate(xs): sash(R, B, xb(x), ww, wy, wh, ajar=(0, 0, 40, 0, 0)[i], side=1, view=UP); beam(R, x, wy + .1, ww, wh - .1, -D + .06, d, 3.0, .7); R.light(x, 2.0, -D + .55, .95, .45, 'cool')
    R.moon(d, 1.05); doorway(R, F, xf(-5.7), 'corredore', mat='wood'); doorway(R, Rt, 4.6, 'sotao', w=.86, h=2.0, mat='wood')
    for i, (x, n) in enumerate(zip(xs, names)): R.wspot('jan_' + n, B, xb(x), wy + wh / 2 - .05, 1.55, 52); R.spots['jan_' + n]['stand'] = [x - .78 if i else x + 1.25, -1.35]
    z = -D + .98; beds = {n: cot(R, x, z, n, w_, i) for i, (n, x, w_) in enumerate(zip(names, xs, (.44, 2.48, 3.46, 1.52, 4.62)))}; y = .455
    for (n, (P, C)), x in zip(beds.items(), xs): R.spot('cama_' + n, P0(P, .2, .5, -.2), P0(P, .62, 1.55, 1.85), P0(P, .20, .52, -.28), 50, [x + .55, z + 1.75])
    # Tiao: the ledger, the stamp, the money box, contracts at arm's length
    P, C = beds['tiao']; R.add('dye', C(box(.16, .028, .22, .003), -.06, y, .02, 8), 2.40, walk=False); R.add('gold', C(box(.14, .09, .10, .008), .08, y, -.08, -10), .9, walk=False); R.add('ink', C(box(.045, .004, .008, .001), .08, y + .090, -.08, -10), 1., walk=False); R.add('wood', C(lathe([(.018, 0), (.018, .012), (.007, .018), (.012, .05), (0, .058)], 14), .10, y, .10), 1.4, walk=False); tex(R, B, 'contrato', xb(xs[0]) + 1.02, 1.72, .26, .36, .012, -2); tex(R, B, 'contrato2', xb(xs[0]) + 1.32, 1.80, .22, .30, .010, 3)
    # Marta: books by height, spectacles, an alarm clock that is right
    P, C = beds['marta']; [R.add('dye', C(box(.20 - .012 * i, .030, .26 - .018 * i, .003), -.04, y + .031 * i, 0, (3, -2, 4, 0, -3)[i]), (3.42, .42, 2.44, 6.4, 4.5)[i], walk=False) for i in range(5)]; [R.add('gold', C(tube(np.c_[s * .022 - .04 + np.cos(np.linspace(0, 6.28, 16)) * .017, np.full(16, y + .162), .02 + np.sin(np.linspace(0, 6.28, 16)) * .017], .0022, 5)), 1., walk=False) for s in (-1, 1)]
    R.add('dye', C(lathe([(0, 0), (.050, 0), (.055, .02), (.050, .04), (0, .042)], 24).t(rx=90), .11, y + .065, .06), 2.5, walk=False); R.add('ivory', C(lathe([(0, 0), (.043, 0)], 20).t(rx=90), .11, y + .065, .104), 1.2, walk=False); [R.add('ink', C(tube([[0, 0, 0], [a, b, 0]], .002, 4), .11, y + .065, .107), 1., walk=False) for a, b in ((.020, .014), (-.006, .032))]; [R.add('gold', C(ball(.016, 1), .11 + s * .034, y + .122, .08), 1., walk=False) for s in (-1, 1)]; tex(R, B, 'tabela_marta', xb(xs[1]) + 1.02, 1.74, .34, .34, .012, 1)
    # Bento: a ball, and a suitcase that has been packed since March
    P, C = beds['bento']; R.add('dye', C(ball(.095, 3), 0, y + .095, .0), 1.54, walk=False); [R.add('ivory', C(tube(np.c_[np.cos(t_ := np.linspace(0, 6.28, 28)) * .096, np.sin(t_) * .096, 0 * t_], .003, 5).t(ry=a, rx=b), 0, y + .095, 0), 1.1, walk=False) for a, b in ((0, 0), (90, 0), (0, 90))]
    Sx = lambda m, a=0, b=0, c=0: at(xs[2] - .10, 0, z + 1.18, 6)(m, a, b, c); R.add('leather', Sx(box(.54, .36, .18, .02), 0, .01), 1.35); [R.add('leather', Sx(box(.045, .375, .195, .008), a, .004), .9, walk=False) for a in (-.17, .17)]; [R.add('gold', Sx(box(.03, .035, .008, .003), a, .22, .098), 1., walk=False) for a in (-.17, .17)]; R.add('leather', Sx(tube(curve([[-.07, .37, 0], [-.05, .415, 0], [.05, .415, 0], [.07, .37, 0]], 10), .011, 7)), .8, walk=False); tex(R, Sx, 'etiqueta_bento', 0, .20, .17, .11, .0935); R.spot('mala_bento', P0(Sx, 0, .22, .09), P0(Sx, .18, .72, .92), P0(Sx, 0, .20, .05), 40, [xs[2] + .6, z + 2.4])
    # the twins: half a telephone each
    a_, b_ = P0(beds['cosme'][1], .13, y + .037, .13), P0(beds['damiao'][0], -.33, .655, -.50); can = lathe([(0, 0), (.036, 0), (.036, .10), (.033, .10), (.033, .004)], 20)
    for p, s in ((a_, 1), (b_, -1)): R.add('metal', can.t(rz=90 * s).t(p[0], p[1], p[2]), 1.2, two=True, walk=False); R.add('dye', lathe([(.0368, .02), (.0368, .08)], 20).t(rz=90 * s).t(p[0], p[1], p[2]), 2.5, walk=False)
    t = np.linspace(0, 1, 20); Lk = a_ + (b_ - a_) * t[:, None]; Lk[:, 1] -= .02 * 4 * t * (1 - t); R.add('ivory', tube(Lk, .0028, 4), 1., walk=False); R.spot('telefone_lata', (a_ + b_) / 2, (a_ + b_) / 2 + [-.1, .85, 1.35], (a_ + b_) / 2 + [0, -.02, 0], 46, [(xs[3] + xs[4]) / 2 + .02, -1.0])
    for n, s in (('cosme', 1), ('damiao', -1)): C = beds[n][1]; [R.add('dye', C(M(ball(.014, 1).v, ball(.014, 1).f), s * (-.10 + .045 * i), y + .014, -.05 + .05 * (i % 3)), (2.5, .5, 3.5, 4.7, 1.55)[i], walk=False) for i in range(5)]; T_ = lambda m, a=0, b=0, c=0: C(m, s * .06 + a, y + b, .10 + c); R.add('dye', T_(lathe([(.003, 0), (.030, .035), (.034, .05), (.012, .062), (.008, .08), (0, .082)], 18)), (1.55, 4.65)[s < 0], walk=False)
    # ---- the wall of heights beside the door: a ruler, and everybody's birthday
    q = xf(-4.62); R.add('wood', F(box(.32, .90, .018, .004), q, .72, .010), 1.5, walk=False); tex(R, F, 'alturas', q, 1.17, .29, .87, .022); R.wspot('alturas', F, q, 1.17, 1.05, 48); R.spots['alturas']['stand'] = [-4.62, 1.75]
    # ---- washstand: basins, a jug, a mirror at three heights, and the toothbrushes
    S = at(-2.35, 0, D - .32, 180); R.add('wood', S(box(2.6, .035, .52, .010), 0, .66), 1.35); [R.add('wood', S(box(.05, .66, .05, .006), a, 0, c * .20), 1.1) for a in (-1.22, 0, 1.22) for c in (-1, 1)]; R.add('wood', S(box(2.44, .03, .42, .006), 0, .16), 1.15)
    for a in (-.85, 0, .85): R.add('dye', S(lathe([(0, .004), (.10, .004), (.175, .075), (.200, .080), (.200, .088), (.170, .084), (.095, .014), (0, .014)], 30), a, .695, .02), WHITE, two=True); R.add('dye', S(lathe([(.199, .079), (.204, .084), (.199, .089)], 30), a, .695, .02), .45, walk=False); R.add('dye', S(lathe([(.128, 0), (0, 0)], 24), a, .728, .02), .84, walk=False, cast=False)
    R.add('dye', S(lathe([(0, 0), (.085, 0), (.110, .10), (.100, .20), (.058, .27), (.070, .33), (.062, .33), (.050, .27)], 26), -.42, .695, -.04), WHITE, two=True, walk=False); R.add('dye', S(tube(curve([[.06, .28, 0], [.15, .25, 0], [.14, .15, 0], [.10, .10, 0]], 12), .010, 7), -.42, .695, -.04), .45, walk=False); R.node('escovas', P0(S, .42, .695, .02))
    tn = (.5, 2.5, 3.5, 1.55, 4.7, 5.8)
    for i in range(6): a = .28 + .068 * i; k = .72 if i == 5 else 1.; R.add('dye', S(lathe([(0, 0), (.026 * k, 0), (.028 * k, .075 * k), (.025 * k, .075 * k), (.023 * k, .006), (0, .006)], 16), a, .695, .10 - .06 * (i % 2)), tn[i], two=True, walk=False); tt = [np.array([.004, .01, 0]) * k, np.array([.026, .15, .008]) * k]; R.add('wood' if i % 2 else 'ivory', S(tube(tt, .0038 * k, 6), a, .695, .10 - .06 * (i % 2)), 1.2, walk=False); R.add('ivory', S(box(.010, .026, .010, .002).t(rz=-9), a + .033 * k, .695 + .122 * k, .10 - .06 * (i % 2) + .008), 1.3, walk=False)
    R.end(); R.spot('escovas', P0(S, .45, .75, .07), P0(S, .42, 1.12, .92), P0(S, .44, .74, .05), 34, [-2.75, 1.55])
    for a, yy, w_ in ((-.85, 1.50, .34), (0, 1.62, .34), (.85, 1.40, .34)): R.add('wood', S(frame(w_ + .03, .46, .03, .02), a, yy, -.300), 1.3, walk=False); R.add('mirror', S(sheet(w_, .43, .2), a, yy, -.296), 1., walk=False, cast=False)
    for i in range(5): X = -1.15 + .56 * i; nu, nv = 12, 10; u, v = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(0, 1, nv)); V = np.c_[(u * .10).ravel(), (-v * .42).ravel(), (.225 + .010 * np.sin(u * 7 + i) * v).ravel()]; R.add('dye', S(M(V, orient(V, grid_f(nu, nv), np.tile([0, 0, 1.], (len(V), 1)))), X, .655, .03), (5.8, 2.6, 5.8, .7, 5.8)[i], two=True, walk=False)
    # ---- the beds nobody uses, rolled
    from ward import ward_bed; [ward_bed(R, x, D - 1.08, False, 0, made='rolled', seed=i) for i, x in enumerate((1.75, 3.05))]; R.spot('camasvazias', (2.4, .6, D - 1.0), (2.2, 1.7, -.05), (2.4, .5, D - 1.0), 54, [2.3, .55])
    # ---- toys: the box, the horse, blocks in a tower that says something, a rug, a kite against the ceiling
    rug(R, 5.15, 1.45, 2.2, 1.7, 8); X = at(6.25, 0, D - .42, 180); R.add('dye', X(box(.95, .42, .50, .012)), 3.44); [R.add('dye', X(box(.05, .43, .515, .006), a, 0), 4.60, walk=False) for a in (-.38, .38)]; R.add('dye', X(box(.98, .035, .53, .010).t(0, 0, .26).t(rx=-62), 0, .42, -.255), 3.52); g2 = g_(77); [R.add('dye', X(ball(g2.uniform(.05, .08), 2), g2.uniform(-.34, .34), .42, g2.uniform(-.12, .15)), t, walk=False) for t in (2.5, .5, 4.7, 1.55, 5.8)]; doll(X, R, .26, .42, .12, -20, 2.6, .9); tex(R, X, 'pl_bau', 0, .23, .52, .13, .258)
    H = at(5.05, 0, 1.35, -118); hb = ball(.15, 3); R.add('dye', H(M(hb.v * [.78, .80, 1.65], hb.f), 0, .50, 0), WHITE - .02); R.add('dye', H(tube(curve([[0, .54, .17], [0, .72, .27], [0, .83, .32]], 9), np.linspace(.095, .062, 9), 14)), WHITE - .02); R.add('dye', H(M(ball(.062, 3).v * [.85, .85, 1.75], ball(.062, 3).f).t(rx=28), 0, .82, .385), WHITE - .02, walk=False); [R.add('dye', H(tube([[s * .075, .44, c], [s * .115, .10, c * 1.55]], [.036, .020], 9)), WHITE - .02) for s in (-1, 1) for c in (-.15, .15)]
    for s in (-1, 1): R.add('dye', H(tube(np.c_[np.full(24, s * .13), .10 - .055 * np.cos(np.linspace(-1.25, 1.25, 24)) + .055, np.linspace(-.46, .50, 24)][:, [0, 1, 2]] + np.c_[np.zeros(24), .09 * np.linspace(-1, 1, 24) ** 2 - .06, np.zeros(24)], .018, 8)), 2.48); R.add('ink', H(ball(.009, 1), s * .045, .845, .40), 1., walk=False); R.add('dye', H(blade(.055, .022, .2, .2, 5, .1), s * .030, .885, .33), WHITE - .02, two=True, walk=False)
    R.add('dye', H(M(ball(.115, 3).v * [.92, .30, .95], ball(.115, 3).f), 0, .625, -.02), 2.5, walk=False); [R.add('straw', H(tube(curve([[0, .90 - .055 * i, .285 - .022 * i], [s * .05, .87 - .055 * i, .265 - .022 * i], [s * .075, .80 - .055 * i, .25 - .022 * i]], 6), .012, 5)), 1.4, walk=False) for i in range(6) for s in (-1, 1)]; [R.add('straw', H(tube(curve([[a, .55, -.24], [a * 1.5, .50, -.34], [a * 2, .32, -.37]], 7), .012, 5)), 1.4, walk=False) for a in (-.02, 0, .02)]; R.spot('cavalinho', (5.05, .55, 1.35), (3.75, 1.35, .35), (5.05, .50, 1.35), 48, [3.65, .3])
    bl = ((-.13, 0, 'N', 2.5, 8), (.0, 0, 'I', 4.7, -5), (.13, 0, 'N', .55, 4), (.005, .115, 'A', 3.5, 12)); Bq = at(4.05, 0, 2.35, 190); [R.add('dye', Bq(box(.11, .11, .11, .006), a, b, 0, r_), t, walk=False) for a, b, l_, t, r_ in bl]; [tex(R, lambda m, a_=0, b__=0, c_=0, A=a, B_=b, r__=r_: Bq(m.t(a_, b__, c_), A, B_, 0, r__), 'bloco_' + str(i), 0, .055, .085, .085, .0565) for i, (a, b, l_, t, r_) in enumerate(bl)]; R.spot('blocos', P0(Bq, 0, .1, .05), P0(Bq, .16, .62, .92), P0(Bq, 0, .09, 0), 36, [3.75, 1.35])
    Kt = lambda m: m.t(rx=62, rz=14).t(-3.6, 3.12, 1.0, 30); ks = np.array([[0, .52, 0], [.34, .08, 0], [0, -.48, 0], [-.34, .08, 0]]); [R.add('dye', Kt(M([ks[i], ks[(i + 1) % 4], [0, .08, .03]], [[0, 1, 2]])), t, two=True, walk=False) for i, t in enumerate((2.52, .6, 4.74, 3.5))]; R.add('dye', tube(curve([[-3.75, 3.0, .62], [-3.5, 2.72, .40], [-3.7, 2.45, .30], [-3.45, 2.2, .22], [-3.55, 2.0, .20]], 24), .005, 5), 2.5, walk=False)
    for i, (x, zz, ln) in enumerate(((-.9, .2, .50), (-.45, .55, .72), (.05, .25, .42), (.45, .6, .62), (.85, .15, .52))): # paper stars
        yy = 3.58 - ln; R.add('ivory', tube([[x, 3.58, zz], [x, yy + .10, zz]], .002, 4), 1., walk=False, cast=False); a = np.arange(10) * np.pi / 5 + np.pi / 2; rr = np.where(np.arange(10) % 2, .042, .105); V = np.r_[np.c_[np.cos(a) * rr, np.sin(a) * rr, 0 * a], [[0, 0, .022], [0, 0, -.022]]]; fc = [[k, (k + 1) % 10, 10] for k in range(10)] + [[(k + 1) % 10, k, 11] for k in range(10)]; R.add('dye', M(V, fc, True).t(ry=25 * i).t(x, yy, zz), (4.78, 5.8, 4.70, 2.6, 4.78)[i], two=True, walk=False)
    # the middle of the room: a round mat, a low table, and a game of draughts nobody is winning
    rg = lathe([(0, .012), (1.18, .012), (1.20, .006), (1.20, 0)], 56); [R.add('dye', at(.45, 0, .45)(lathe([(a, .013 + .0012 * i), (b, .013 + .0012 * i)], 56)), t, walk=False, cast=False) for i, (a, b, t) in enumerate(((0, .22, 4.68), (.22, .46, 2.46), (.46, .70, 5.7), (.70, .96, .50), (.96, 1.20, 3.46)))]
    Tb = at(.45, .012, .45, 24); R.add('wood', Tb(lathe([(0, .40), (.44, .40), (.45, .415), (.44, .43), (0, .43)], 36)), 1.4); [R.add('wood', Tb(tube([[np.cos(a) * .36, 0, np.sin(a) * .36], [np.cos(a) * .26, .40, np.sin(a) * .26]], .020, 7)), 1.1) for a in (.5, 2.07, 3.64, 5.21)]
    [R.add('wood' if (i + j) % 2 else 'ivory', Tb(box(.056, .012, .056, .001), -.17 + .057 * i, .43, -.17 + .057 * j), (1.1 if (i + j) % 2 else 1.05), walk=False) for i in range(7) for j in range(7)]; g3 = g_(9)
    for k_ in range(11): i, j = g3.integers(0, 7, 2); R.add('dye', Tb(lathe([(0, 0), (.020, 0), (.020, .010), (0, .011)], 14), -.17 + .057 * i, .442, -.17 + .057 * j), (2.5, .45)[k_ % 2], walk=False)
    for a, t in ((40, 2.5), (215, .52), (300, 4.62)): St = at(.45 + np.cos(np.radians(a)) * .80, .012, .45 + np.sin(np.radians(a)) * .80, a); R.add('dye', St(lathe([(0, .26), (.15, .26), (.155, .275), (.15, .29), (0, .29)], 24)), t); [R.add('wood', St(tube([[np.cos(q_) * .13, 0, np.sin(q_) * .13], [np.cos(q_) * .09, .26, np.sin(q_) * .09]], .013, 6)), 1.2) for q_ in (0, 2.09, 4.19)]
    R.spot('damas', (.45, .45, .45), (.30, 1.35, 1.42), (.45, .42, .42), 44, [-.35, 1.75])
    # what they drew when it rained
    for i, (n, x, yy, w_, h_, rz) in enumerate((('par_gato', -3.55, 2.50, .40, .30, 3), ('par_sino', -.95, 1.86, .30, .40, -4), ('par_peixe', 1.95, 2.02, .42, .31, 2), ('par_perpetua', 2.62, 1.96, .32, .42, -3), ('par_foguete', 3.25, 2.05, .30, .40, 5))): tex(R, F, n, xf(x), yy, w_, h_, .010 + .001 * i, rz)
    R.wspot('desenhos_par', F, xf(2.6), 1.95, 1.7, 46); R.spots['desenhos_par']['stand'] = [2.4, .6]
    # slippers in pairs, a line of socks, the rules, light
    for x, t in zip(xs, (.42, 2.44, 6.36, 1.46, 4.52)): [R.add('dye', at(x - .56 + .11 * s, 0, z + .30, 172 + 9 * s)(M(ball(.045, 2).v * [.95, .62, 2.0], ball(.045, 2).f), 0, .026, 0), t, walk=False) for s in (0, 1)]
    R.add('wood', F(frame(.52, .66, .045, .03), xf(.35), 1.95, .008), 1.2, walk=False); tex(R, F, 'regras_dorm', xf(.35), 1.95, .50, .64, .014); R.wspot('regras', F, xf(.35), 1.93, 1.2, 40); R.spots['regras']['stand'] = [.35, 1.9]
    a_, b_ = np.array([-W + .04, 2.45, -1.7]), np.array([-W + .04, 2.45, 1.9]); t = np.linspace(0, 1, 24); Lk = a_ + (b_ - a_) * t[:, None] + [.10, 0, 0]; Lk[:, 1] -= .10 * 4 * t * (1 - t); R.add('ivory', tube(Lk, .005, 5), 1., walk=False)
    for i in range(9): u = (i + .7) / 9.6; p = a_ + (b_ - a_) * u + [.10, 0, 0]; p[1] -= .10 * 4 * u * (1 - u); sk = tube(curve([[0, 0, 0], [0, -.15, 0], [0, -.20, .02], [0, -.215, .085]], 10), np.r_[np.full(7, .032), .034, .030, .020], 9); R.add('dye', M(sk.v * [.45, 1, 1], sk.f).t(*p), (2.5, 2.5, .5, 5.8, 3.5, 1.55, 4.7, .62, 5.8)[i], walk=False); R.add('wood', box(.010, .05, .014, .002).t(p[0], p[1] - .03, p[2]), 1.5, walk=False)
    ar = at(-W + .30, 0, .35, 90); R.add('wood', ar(box(1.75, 1.62, .48, .012)), 1.05); R.add('wood', ar(box(1.83, .05, .53, .012), 0, 1.62), 1.4)
    for i in range(5): a = -.70 + .35 * i; R.add('dye', ar(box(.325, 1.46, .022, .006), a, .09, .245), (.44, 2.48, 3.46, 1.52, 4.62)[i], walk=False); R.add('gold', ar(ball(.012, 1), a + .12, .86, .268), 1., walk=False); [R.add('ink', ar(box(.16, .008, .004, .001), a, 1.36 - .03 * k_, .2575), 1., walk=False) for k_ in range(3)]
    R.spot('armarios', P0(ar, 0, 1., .2), P0(ar, .10, 1.55, 2.35), P0(ar, 0, 1.0, .2), 48, [-W + 2.6, .6])
    for x in (-2.7, 2.7): globe_lamp(R, x, .4, 2.70, 3.55, .35, 1.6)
    enamel_(R)
