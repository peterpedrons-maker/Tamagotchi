"""Chapter 4, the night train: what every carriage is made of, the dining car and the corridor of the sleeping car.
The engine is at -x and pulls that way: baggage, galley, dining car, sleeping car, and at +x the open platform at the tail."""
import numpy as np
from kit import *
import props
from props import *
from doors import doorway, gap
from rooms import room
from ward import P0, label
from hotel import suitcase
g_ = lambda s: np.random.default_rng(s)
VIEW = 7.      # glass of this tone shows the land going by (paints.js, night_train)
def tex(R, put, name, q, y, w, h, off=.012, rz=0, rx=0): R.node('tex_' + name, P0(put, q, y, off)); R.add('tex', put(sheet(w, h, .05).t(rz=rz, rx=rx), q, y, off), 1., walk=False, cast=False); R.end()
def flat(R, P, name, a, b, c, w, h, ry=0): R.node('tex_' + name, P0(P, a, b, c)); R.add('tex', P(plane(w, h, .03), a, b, c, ry), 1., walk=False, cast=False); R.end()

def vault(R, spring, rise, ribs):
    """The arched ceiling of a carriage, from wall to wall, painted cream between ribs of wood."""
    D = R.d / 2; n = 28; a = np.linspace(-1, 1, n); prof = np.c_[spring + rise * np.sqrt(np.clip(1 - np.abs(a) ** 2.6, 0, 1)), a * D]; xs = np.linspace(-R.w / 2, R.w / 2, int(R.w / .14)); X, K = np.meshgrid(xs, np.arange(n)); V = np.c_[X.ravel(), prof[K.ravel(), 0], prof[K.ravel(), 1]]; f = grid_f(len(xs), n); R.add('plaster', M(V, orient(V, f, np.c_[0 * V[:, 0], spring - 1 - V[:, 1], -V[:, 2]])), .74)
    for x in ribs: R.add('wood', tube(np.c_[np.full(n, x), prof[:, 0] - .012, prof[:, 1] * .995], .030, 6), 1.15, walk=False)
    for s in (-1, 1): R.add('wood', box(R.w, .10, .07, .012, s=.4), 1.2, y=spring - .06, z=s * (D - .035), walk=False); R.add('gold', box(R.w, .012, .012, .002, s=.4), 1., y=spring - .075, z=s * (D - .066), walk=False)

def pane(R, put, q, w=1.24, y=.92, h=.98, blind=.26, cloth=2.36, seed=0, drapes=True):
    """A carriage window: round-cornered frame, brass catches, a roller blind left where somebody left it, short curtains tied back."""
    for x in (-w / 2, w / 2): R.add('darkwood', put(box(.075, h + .16, .13, .012), q + x, y - .08, .0), 1.5)
    R.add('darkwood', put(box(w + .15, .075, .13, .012), q, y + h, .0), 1.55); R.add('darkwood', put(box(w + .22, .045, .20, .012), q, y - .05, .035), 1.7); R.add('darkwood', put(box(w, .030, .034, .004), q, y + h * .70, -.045), 1.5)
    R.add('night', put(sheet(w, h, .3), q, y + h / 2, -.075), VIEW, cast=False); [R.add('gold', put(box(.05, .022, .022, .004), q + s * w * .22, y + h * .70 + .028, -.022), 1., walk=False) for s in (-1, 1)]
    for sx in (-1, 1):
        for sy in (0, 1): m = lathe([(.0, 0), (.09, 0), (.09, .01), (0, .01)], 4); R.add('darkwood', put(box(.085, .085, .02, .004).t(rz=45), q + sx * (w / 2 - .030), y + sy * h - .042, -.035), 1.15, walk=False)
    if blind: b = sheet(w - .03, blind, .1); b.uv = None; R.add('dye', put(b, q, y + h - blind / 2, -.028), 6.62, two=True, walk=False); R.add('darkwood', put(tube([[-w / 2 + .02, 0, 0], [w / 2 - .02, 0, 0]], .010, 7), q, y + h - blind, -.028), 1.3, walk=False); R.add('gold', put(ball(.013, 1), q, y + h - blind - .045, -.026), 1., walk=False); R.add('ivory', put(tube([[0, 0, 0], [0, -.04, 0]], .003, 4), q, y + h - blind, -.027), 1., walk=False)
    if drapes:
        R.add('gold', put(tube([[-w / 2 - .20, y + h + .10, .075], [w / 2 + .20, y + h + .10, .075]], .011, 8), q, 0), 1., walk=False); [R.add('gold', put(ball(.022, 1), q + s * (w / 2 + .21), y + h + .10, .075), 1., walk=False) for s in (-1, 1)]; nu, nv = 34, 20; H = h + .20
        for sg in (1, -1):
            u, t = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); wd = .30 * (1 - .52 * np.exp(-((t - .64) / .17) ** 2)); Xx = sg * (w / 2 + .19) - sg * u * wd; Z = .075 + .020 * np.sin(u * 30 + t * 2 + seed) * (.6 + .4 * t); Y = y + h + .10 - H * t; V = np.c_[Xx.ravel(), Y.ravel(), Z.ravel()]; f = grid_f(nu, nv); R.add('dye', put(M(V, orient(V, f, np.tile([0, 0, 1.], (len(V), 1)))), q, 0), cloth, two=True, walk=False)
            R.add('gold', put(tube(curve([[sg * (w / 2 + .21), y + h * .47, .04], [sg * (w / 2 + .10), y + h * .43, .115], [sg * (w / 2 - .0), y + h * .47, .07]], 9), .009, 6), q, 0), 1., walk=False)

def panels(R, put, x0, x1, y0, y1, mat='wood', line=True, tone=.92):
    """A panel of veneer with a brass thread let into it, corners stepped in the manner of 1930."""
    w, h = x1 - x0, y1 - y0; cx = (x0 + x1) / 2; R.add(mat, put(box(w, h, .014, .005), cx, y0, .0), tone, walk=False)
    if line and w > .2 and h > .2: a, b, s = w / 2 - .045, h - .09, .035; pts = [[-a + s, 0], [a - s, 0], [a - s, s], [a, s], [a, b - s], [a - s, b - s], [a - s, b], [-a + s, b], [-a + s, b - s], [-a, b - s], [-a, s], [-a + s, s]]; R.add('gold', put(tube([[p, q, .016] for p, q in pts], .0044, 5, True), cx, y0 + .045), 1., walk=False, cast=False)

def rack(R, put, q0, q1, y=2.02, goods=(), seed=0):
    """The brass luggage rack over the windows, with its net."""
    L = q1 - q0; c = (q0 + q1) / 2; [R.add('gold', put(tube([[-L / 2, 0, z], [L / 2, 0, z]], .009, 7), c, y), 1., walk=False) for z in (.30, .20, .10)]; n = max(2, round(L / 1.2) + 1)
    for i in range(n): x = q0 + L * i / (n - 1); R.add('gold', put(tube(curve([[0, -.12, .01], [0, -.02, .16], [0, .035, .315]], 9), .010, 7), x, y), 1.1, walk=False)
    for i in range(int(L / .07)): x = q0 + .035 + i * .07; R.add('ivory', put(tube([[0, .004, .02], [0, -.010, .15], [0, .002, .30]], .0018, 3), x, y), .8, walk=False, cast=False)

def tulip(R, put, q, y, power=.7):
    """A wall lamp: brass arm, frosted tulip."""
    R.add('gold', put(lathe([(0, 0), (.045, 0), (.040, .012), (.012, .02)], 16).t(rx=90), q, y, .012), 1., walk=False); R.add('gold', put(tube(curve([[0, 0, .02], [0, -.03, .08], [0, .02, .115]], 9), .008, 7), q, y), 1., walk=False); R.add('lamp', put(lathe([(.016, 0), (.040, .03), (.046, .07), (.060, .115)], 18), q, y + .02, .115), .86, cast=False, walk=False, two=True); p = P0(put, q, y + .16, .22); R.light(*p, power, .06)

def dome(R, x, y, z=0, power=2.2, r=.17):
    """A bowl of milk glass flat against the ceiling."""
    R.add('gold', lathe([(r + .03, .0), (r + .03, -.02), (r, -.035)], 26), 1., x=x, y=y, z=z, walk=False, two=True); R.add('lamp', lathe([(r, -.03), (r * .92, -.075), (r * .55, -.115), (0, -.128)], 26), .92, x=x, y=y, z=z, cast=False, walk=False, two=True); R.add('gold', ball(.016, 1), 1., x=x, y=y - .135, z=z, walk=False); R.light(x, y - .30, z, power, .14)

def cloth_top(R, P, w, d, h=.76, drop=.24, seed=0):
    """A starched cloth over a rectangular table, corners falling in folds."""
    n = 26; m = 7; per = []; hw, hd = w / 2, d / 2; r = .03
    for i in range(4 * n):
        k, t = i // n, (i % n) / n; per.append([[-hw + w * t, -hd], [hw, -hd + d * t], [hw - w * t, hd], [-hw, hd - d * t]][k])
    per = np.array(per); out = per / np.linalg.norm(per / [hw, hd], axis=1, keepdims=True); nrm = per / [hw, hd]; nrm = np.where(np.abs(nrm) > .98, np.sign(nrm), 0) + 1e-6; nrm /= np.linalg.norm(nrm, axis=1, keepdims=True); s = np.linspace(0, 1, len(per), endpoint=False); corner = np.exp(-((np.abs((s * 4) % 1 - .0)) / .10) ** 2) + np.exp(-((1 - (s * 4) % 1) / .10) ** 2); rows = [np.c_[per[:, 0] * k, np.full(len(per), h), per[:, 1] * k] for k in (.001, .5, .9, 1.)]
    for j in range(1, m + 1): t = j / m; o = .006 + t * (.012 + .040 * corner + .010 * np.sin(s * 2 * np.pi * 19 + seed)); rows.append(np.c_[per[:, 0] + nrm[:, 0] * o, h - .006 - t * (drop + .10 * corner), per[:, 1] + nrm[:, 1] * o])
    V = np.concatenate(rows); f = grid_f(len(per), len(rows), True); R.add('cloth', P(M(V, orient(V, f, V - [0, h - .5, 0]))), 1.0, two=True)

def table_lamp_(R, x, y, z, tone=2.42, power=.70):
    P = at(x, y, z); R.add('gold', P(lathe([(0, 0), (.052, 0), (.050, .010), (.014, .022), (.008, .05), (.008, .19)], 18)), 1., walk=False); R.add('lamp', P(lathe([(.088, .155), (.050, .265)], 22)), .66, cast=False, walk=False, two=True); [R.add('dye', P(tube(np.c_[np.cos(a_) * q, 0 * a_ + b, np.sin(a_) * q], .004, 5, True)), tone, walk=False) for q, b in ((.088, .155), (.050, .265)) for a_ in [np.linspace(0, 6.283, 25)[:-1]]]; R.light(x, y + .21, z, power, .05)

def place_set(R, P, x, z, ry=0, used=False, y=.766):
    """A plate, its cutlery and a folded napkin; or what is left after supper."""
    Q = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz), x, y, z, ry); R.add('china', Q(lathe([(0, .004), (.075, .004), (.115, .015), (.118, .015), (.078, 0), (0, 0)], 26)), 1.05, walk=False); a = np.linspace(0, 6.283, 33)[:-1]; R.add('gold', Q(tube(np.c_[np.cos(a) * .108, 0 * a + .0145, np.sin(a) * .108], .0016, 4, True)), 1., walk=False)
    for s in (-1, 1): R.add('metal', Q(tube([[s * .148, .004, -.09], [s * .148, .004, .07]], .0036, 5)), 1.2, walk=False); R.add('metal', Q(box(.018, .003, .055, .001), s * .148, .002, -.095), 1.2, walk=False)
    if used: g = g_(int(abs(x * 100 + z * 999)) + 3); [R.add('straw', Q(ball(.004, 1), *(g.uniform(-.06, .06), .008, g.uniform(-.06, .06))), 1., walk=False) for _ in range(9)]; R.add('dye', Q(cushion(.12, .03, .10, 2.4, 10), .20, .015, .03, 30), 5.95, walk=False)
    else: R.add('dye', Q(lathe([(.001, .13), (.030, .06), (.045, .0)], 7), 0, .012, 0), 5.97, walk=False, two=True)

@room(12.6, 3.7, 2.95)
def restaurante(R):
    W, D = 6.3, 1.85; props.rn = g_(71); g = g_(72); SP = 2.28; dz = .30
    f = plane(W * 2, D * 2, .075); f.uv = None; R.add('planks', f, .95); B, Rt, F, L = R.walls([[(x + W - .62, x + W + .62, .92, 1.90) for x in (-3.0 + 2.05 * i for i in range(5)) if x < 6], [gap(D + dz, .92, 2.05)], [(W - x - .62, W - x + .62, .92, 1.90) for x in (-3.0 + 2.05 * i for i in range(5))] + [(W + 5.05 - .4, W + 5.05 + .4, 1.05, 1.90)], [gap(D - dz, .92, 2.05)]], mat='wood', dado=.84, dadomat='darkwood', skirt=True, corn=False, tone=.80)
    XS = [-3.0 + 2.05 * i for i in range(5)]; vault(R, SP, .62, [-W + .04, *[x + 1.025 for x in XS[:-1]], -4.02, W - .04])
    for i, x in enumerate(XS): pane(R, B, x + W, blind=(.26, .10, .40, .22, .30)[i], seed=i); pane(R, F, W - x, blind=(.18, .34, .12, .26, .20)[i], seed=i + 9)
    pane(R, F, W + 5.05, w=.8, y=1.05, h=.85, blind=.12, seed=4, drapes=False)
    for put, s in ((B, 1), (F, -1)):
        for i in range(4): q = (XS[i] + 1.025) * s + W; panels(R, put, q - .19, q + .19, .95, 2.08); tulip(R, put, q, 1.66, .34)
        for i in range(5): q = XS[i] * s + W; panels(R, put, q - .55, q + .55, 1.98, 2.17, line=False, tone=1.0); [R.add('gold', put(box(.012, .13, .012, .002), q + k * .05, 2.01, .012), 1., walk=False) for k in (-2, -1, 0, 1, 2)]
    [dome(R, x, SP + .60, 0, 2.2) for x in (-1.98, 2.12, 5.2)]; dome(R, -5.2, SP + .60, 0, 2.0); R.moon((.35, -.50, 1), 1.0)
    rn_ = plane(W * 2 - 2.8, .98, .07); R.add('runner', rn_, 1., x=1.30, y=.010, z=dz, walk=False)
    # ---- tables: four by the left window, two by the right; the last one is laid for nobody
    for i, x in enumerate(XS):
        for z, dd in ((-D + .56, 1.02), (D - .42, .74)):
            back = z < 0; P = at(x, 0, z); cloth_top(R, P, .92, dd, seed=i); R.add('iron', P(lathe([(.17, 0), (.16, .02), (.035, .05), (.030, .70), (.10, .74)], 18)), 1.2); table_lamp_(R, x, .766, z + (-.40 if back else .27))
            for sx in (-1, 1):
                for zz in ((-.24, .24) if back else (0.,)): chair(R, x + sx * .70, z + zz, -90 * sx)
    A = at(XS[0], 0, -D + .56); [place_set(R, A, s * .28, zz, -90 * s) for s in (-1, 1) for zz in (-.24, .24)]; flute(R, XS[0] + .12, .766, -D + .50, False); flowers(R, XS[0] - .02, .766, -D + .42, .42, 3.6, 5, n=9)
    A = at(XS[1], 0, -D + .56); [place_set(R, A, s * .28, zz, -90 * s, True) for s in (-1, 1) for zz in ((.24,) if s < 0 else (-.24, .24))]; cup(R, XS[1] + .10, .766, -D + .62); cup(R, XS[1] - .26, .766, -D + .34, tipped=True); bottle(R, XS[1] - .02, .766, -D + .46, .27)
    # the salesman of miracles: cards, an egg, and the thimble it should be under
    A = at(XS[2], .766, -D + .56); [R.add('ivory', A(box(.062, .0014, .088, .0004), -.20 + i * .034, .001 + i * .0013, .08 + .012 * i, -28 + i * 13), 1.1, walk=False) for i in range(5)]; R.add('dye', A(box(.064, .020, .090, .002), .18, .0, .20, 16), 2.42, walk=False); [R.add('gold', A(lathe([(.034, 0), (.026, .062), (.024, .066), (0, .068)], 18), k, .0, -.10 + .03 * abs(k) * 10), 1., walk=False, two=True) for k in (-.13, .0, .13)]; e = ball(.024, 3); R.add('china', A(M(e.v * [1, 1.28, 1], e.f), .06, .030, .28, 0, 0, 74), 1.1, walk=False); R.add('dye', A(lathe([(.150, 0), (.152, .006), (.086, .012), (.083, .125), (.0, .128)], 26), -.02, .0, .02 - .33), 7.12, walk=False) if False else None
    A = at(XS[3], 0, -D + .56); [place_set(R, A, s * .28, zz, -90 * s) for s in (-1, 1) for zz in (-.24, .24)]; flowers(R, XS[3], .766, -D + .42, .42, 5.7, 8, n=9)
    # tea for the voice: ginger, honey, a lemon with three drops missing, and a signed photograph propped on the sugar bowl
    A = at(XS[4], .766, -D + .56); teapot(R, XS[4] + .02, .766, -D + .56, 40, .9); cup(R, XS[4] - .22, .766, -D + .66); jar(R, XS[4] + .20, .766, -D + .38, .09, .034, 4.62, 4.75); R.add('dye', A(M(ball(.028, 3).v * [1.2, 1, 1], ball(.028, 3).f), -.12, .028, .30), 4.86, walk=False); [R.add('straw', A(cushion(.05 + .02 * i, .024, .03, 2.2, 10), .10 + .03 * i, .012, .30 - .05 * i, 40 * i), .9, walk=False) for i in range(3)]
    R.node('tex_foto_gloria', P0(A, .27, .09, .22)); R.add('tex', A(sheet(.13, .18, .02), .27, .090, .22, -110, -12), 1., walk=False, cast=False, two=True); R.end()
    for i, x in enumerate(XS):
        A = at(x, 0, D - .42); u = i in (0, 3)
        if i != 2: [place_set(R, A, s * .28, 0, -90 * s, u) for s in (-1, 1)]
        if u: cup(R, x + .10, .766, D - .58)
        else: flute(R, x - .08, .766, D - .52, False)
    A = at(XS[2], .766, D - .42); flat(R, A, 'jornal_trem', -.05, .003, -.02, .56, .40, 172); R.add('ivory', A(lathe([(0, 0), (.055, 0), (.060, .012), (.056, .012), (.052, .004), (0, .004)], 20), .28, 0, -.18), 1., walk=False); R.add('metal', A(tube([[.10, .008, .12], [.22, .010, .02]], .004, 5)), 1., walk=False); a = np.linspace(0, 6.283, 21); [R.add('gold', A(tube(np.c_[np.cos(a) * .022 + k, 0 * a + .008, np.sin(a) * .022 - .22], .0022, 4, True)), 1., walk=False) for k in (-.03, .03)]
    # ---- the bar at the engine end
    x0, x1 = -W + .55, -4.12; cx, bw = (x0 + x1) / 2, x1 - x0; zf = -.52; R.add('darkwood', box(bw, 1.02, .10, .01), 1.1, x=cx, z=zf); R.add('darkwood', box(.10, 1.02, D + zf - .06, .01), 1.1, x=x1 - .05, z=(-D + zf) / 2); top = 1.02; R.add('stone', box(bw + .10, .045, .46, .012), 1.5, x=cx + .02, y=top, z=zf - .10); R.add('stone', box(.40, .045, D + zf - .2, .012), 1.5, x=x1 - .13, y=top, z=(-D + zf) / 2 - .1); y = top + .046; Fz = at(cx, 0, zf + .051)
    for i in range(3): a = -bw / 2 + bw * (i + .5) / 3; panels(R, Fz, a - bw / 6 + .04, a + bw / 6 - .04, .14, .92, mat='wood', tone=1.05)
    R.add('gold', tube([[x0, .16, zf + .20], [x1 + .02, .16, zf + .20]], .020, 10), 1.); [R.add('gold', tube([[x, .16, zf + .20], [x, .16, zf + .04]], .012, 7), 1., walk=False) for x in (x0 + .1, cx, x1 - .1)]; R.solid(x0, x1, 1.3, -D, zf + .1)
    # coffee machine, all brass and eagle
    C = at(x0 + .34, y, zf - .14); R.add('copper', C(lathe([(0, 0), (.15, 0), (.15, .03), (.125, .05), (.125, .44), (.135, .455), (.10, .52), (.04, .56), (.0, .57)], 30)), 1.1); [R.add('gold', C(tube(np.c_[np.cos(a_) * .130, 0 * a_ + b, np.sin(a_) * .130], .007, 5, True)), 1., walk=False) for b in (.10, .27, .42) for a_ in [np.linspace(0, 6.283, 33)[:-1]]]; R.add('gold', C(ball(.026, 2), 0, .59, 0), 1., walk=False)
    for s in (-1, 1): R.add('gold', C(tube([[s * .05, .15, .12], [s * .05, .15, .19], [s * .05, .11, .195]], .010, 7)), 1., walk=False); R.add('darkwood', C(tube([[s * .05, .165, .16], [s * .05, .205, .16]], .009, 6)), 1.2, walk=False); R.add('gold', C(tube(curve([[s * .06, .56, 0], [s * .13, .60, 0], [s * .17, .56, 0]], 8), np.linspace(.013, .003, 8), 6)), 1., walk=False)
    R.add('china', C(lathe([(0, 0), (.055, 0), (.055, .006), (0, .008)], 20).t(rx=90), 0, .34, .127), 1.1, walk=False); R.add('ink', C(box(.003, .034, .003, .0005), .0, .34, .137, 0, 0, -40), 1., walk=False)
    for i in range(5): R.add('china', lathe([(0, 0), (.022, 0), (.036, .045), (.034, .045), (.020, .004), (0, .004)], 18), 1.05, x=cx + .02 + .085 * i, y=y, z=zf - .02 - .02 * (i % 2), walk=False)
    P = at(x1 - .16, y, -1.02, 12); R.add('glass', P(lathe([(.135, .015), (.135, .09), (.11, .15), (.05, .185), (0, .195)], 26)), 1., cast=False, walk=False); R.add('gold', P(ball(.014, 1), 0, .205, 0), 1., walk=False); R.add('metal', P(lathe([(0, 0), (.15, 0), (.155, .012), (0, .012)], 26)), 1.2, walk=False); [R.add('cake', P(ball(.030, 2), .058 * np.cos(k), .042, .058 * np.sin(k)), 1., walk=False) for k in np.arange(6) * 1.047]; R.add('cake', P(ball(.030, 2), 0, .075, 0), 1., walk=False)
    B_ = lambda q: q + W
    R.add('gold', B(frame(1.10, .84, .05, .035), B_(cx - .02), 1.62, .01), 1., walk=False); R.add('mirror', B(sheet(1.02, .76, .1), B_(cx - .02), 1.62, .014), 1., walk=False); tulip(R, B, B_(x1 - .16), 1.72, .7)
    for yy in (1.14,): R.add('darkwood', B(box(bw - .05, .030, .20, .006), B_(cx), yy, .10), 1.2, walk=False); [bottle(R, x0 + .12 + .105 * i, yy + .03, -D + .11, g.uniform(.22, .30), g.uniform(.7, 1.5)) for i in range(12)]
    # egg basket, with fewer eggs than it says
    P = at(cx + .10, y, zf - .22); a = np.linspace(0, 6.283, 40); [R.add('straw', P(tube(np.c_[np.cos(a) * (.085 + .008 * k), .012 + .018 * k + .003 * np.sin(a * 12 + k * 3), np.sin(a) * (.085 + .008 * k)], .009, 5)), 1. + .1 * (k % 2), walk=False) for k in range(4)]; [R.add('china', P(M(e.v * [1, 1.2, 1], e.f), .04 * np.cos(k * 2.1), .055, .04 * np.sin(k * 2.1), 0, 20, 60 * k), 1.05, walk=False) for k in range(3)]; tex(R, at(cx + .10, y, zf - .075), 'pl_ovos', 0, .052, .11, .07, 0, 0, -14)
    # ---- ends: name of the car, clock, map of the line, menu, a poster of the woman nobody recognises
    for put, q, to in ((L, D - dz, 'copa'), (Rt, D + dz, 'carro')): doorway(R, put, q, to, w=.92, h=2.05, glass=True, mat='wood')
    P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: Rt(m.t(a, 0, c, r, rx, rz), D + dz, 2.56 + b, .02); R.add('darkwood', P(lathe([(0, 0), (.150, 0), (.155, .02), (.135, .035), (.130, .02)], 32).t(rx=90)), 1.3, walk=False); R.node('tex_relogio_trem', P0(P, 0, 0, .026)); R.add('tex', P(sheet(.255, .255, .05), 0, 0, .026), 1., walk=False, cast=False); R.end(); c = P0(P, 0, 0, .04); R.spot('relogio_trem', c, c + [-1.05, -.35, .10], None, 26)
    tex(R, Rt, 'cartaz_novela', D - .86, 1.52, .62, .88); R.add('gold', Rt(frame(.62, .88, .03, .022), D - .86, 1.52, .004), 1., walk=False); c = P0(Rt, D - .86, 1.52, .03); R.spot('cartaz_novela', c, c + [-1.35, .10, .12], None, 40)
    tex(R, F, 'linha_mapa', W + 3.98, 1.52, .86, .52); R.add('wood', F(frame(.86, .52, .035, .022), W + 3.98, 1.52, .004), 1.4, walk=False); c = P0(F, W + 3.98, 1.52, .03); R.spot('linha_mapa', c, c + [.10, .06, -1.0], None, 38)
    A = at(XS[1], .766, D - .42); R.node('tex_cardapio', P0(A, .02, .10, -.10)); R.add('tex', A(sheet(.15, .21, .02), .02, .105, -.10, 196, -9), 1., walk=False, cast=False, two=True); R.end()
    q = P0(at(XS[4], .766, -D + .56), 0, .05, .1); R.spot('cha_voz', q, q + [.10, .50, .80], None, 36); q = P0(at(XS[2], .766, -D + .56), 0, .03, .1); R.spot('copos', q, q + [-.08, .62, .72], None, 36); q = np.array([cx + .1, y + .05, zf - .1]); R.spot('bar', q, q + [.35, .38, 1.15], None, 40)
    label(R, L, 'pl_restaurante', D - dz, 2.30, .86, .16, ground=None) if False else tex(R, L, 'pl_restaurante', D - dz, 2.42, .80, .16)

@room(12.6, 1.86, 2.75)
def carro(R):
    """The corridor: windows on one side, eight doors on the other, and everybody's shoes."""
    W, D = 6.3, .93; props.rn = g_(81); g = g_(82); SP = 2.22; f = plane(W * 2, D * 2, .075); f.uv = None; R.add('planks', f, .9)
    DX = [-5.15 + 1.36 * i for i in range(8)]; NUM = [2, 3, 4, 5, 6, 7, 8, 9]; OPEN = {4: 'cabine4', 5: 'cabine5', 9: 'cabine9'}; WX = [-4.7 + 1.62 * i for i in range(7)]
    B, Rt, F, L = R.walls([[gap(x + W, .74, 2.0) for x in DX], [gap(D, .86, 2.05)], [(W - x - .56, W - x + .56, .92, 1.88) for x in WX], [gap(D, .86, 2.05)]], mat='wood', dado=.84, dadomat='darkwood', skirt=True, corn=False, tone=.80); vault(R, SP, .50, [-W + .04, *[x + .81 for x in WX[:-1]], W - .04])
    for i, x in enumerate(WX): pane(R, F, W - x, w=1.12, h=.96, blind=(.20, .55, .12, .30, .08, .42, .22)[i], cloth=3.32, seed=i)
    R.add('gold', tube([[-W + .5, .90, D - .10], [W - .5, .90, D - .10]], .015, 9), 1.); [R.add('gold', tube([[x, .90, D - .10], [x, .87, D - .01]], .009, 6), 1., walk=False) for x in [w + .81 for w in WX[:-1]]]
    for i, x in enumerate(DX):
        n = NUM[i]; doorway(R, B, x + W, OPEN.get(n, 'cab%d' % n), w=.74, h=2.0, mat='wood', shut=n not in OPEN)
        tex(R, B, 'num%d' % n, x + W, 1.66, .13, .13, -.045 if n not in OPEN else -.078); 
        if i < 7: q = x + .68 + W; panels(R, B, q - .15, q + .15, .95, 2.06); (tulip(R, B, q, 1.70, .32) if i % 2 == 0 else tex(R, B, ('aviso_porta', 'horario_trem', 'aviso_freio')[i // 2], q, 1.56, .22, .30, .024))
    [dome(R, x, SP + .48, 0, 1.7, .14) for x in (-4.0, -.2, 3.7)]; R.moon((-.3, -.55, -1), .55); rn_ = plane(W * 2 - .7, .80, .07); R.add('runner', rn_, 1., y=.010, walk=False); doorway(R, L, D, 'restaurante', w=.86, h=2.05, glass=True, mat='wood'); doorway(R, Rt, D, 'varandat', w=.86, h=2.05, glass=True, mat='wood')
    # shoes left out for polishing: every pair says who sleeps behind the door
    def shoes(x, z, tone, L_=.27, w=.088, heel=.016, boot=0., mud=False, ry=0, tip=False):
        for s in (-1, 1):
            P = at(x + s * .062, .012, z, ry + s * 5); m = cushion(w, .075, L_, 2.6, 20); v = m.v.copy(); t = (v[:, 2] / L_ + .5); v[:, 1] = np.maximum(v[:, 1], -.024) * (1.05 - .45 * t) + heel * (1 - t) * 1.2; v[:, 0] *= .92 + .25 * np.sin(t * 3.0) - .22 * np.clip(t - .7, 0, 1) * 2; R.add('dye', P(M(v, m.f), 0, .034, 0), tone, walk=False); R.add('ink', P(M(ball(.030, 2).v * [.95, .42, 1.9], ball(.03, 2).f), 0, .064 + heel, -L_ * .20), .7, walk=False); R.add('darkwood', P(box(w * .55, .020 + heel, .06, .004), 0, -.008, -L_ * .36), .7, walk=False)
            if boot: R.add('dye', P(lathe([(.044, 0), (.047, boot * .5), (.052, boot), (.047, boot), (.042, boot * .5)], 18), 0, .06, -L_ * .22), tone, walk=False, two=True)
            if mud: [R.add('stone', P(box(.010, .008, .012, .002), g.uniform(-.03, .03), -.006, g.uniform(-.10, .10), g.uniform(0, 90)), 1.6, walk=False) for _ in range(5)]
    zz = -D + .15; shoes(DX[1] + .06, zz, 6.22); shoes(DX[2] + .02, zz, 2.34, .235, .074, .050); shoes(DX[3] - .08, zz, 7.10, .235, .074, .050, mud=True, ry=9); shoes(DX[5] + .04, zz, 6.46, .28, .096); shoes(DX[6], zz, 7.16, .245, .082, boot=.10)
    # the chief's corner: folding seat, cap, lantern, a board of bells and the punch he is ashamed of
    x = 5.72; R.add('leather', at(x - .05, 0, D - .30)(cushion(.40, .06, .34, 4, 14), 0, .50, 0), .9); R.add('wood', box(.42, .03, .36, .008), 1.2, x=x - .05, y=.44, z=D - .30); [R.add('iron', tube([[x - .05 + s * .17, .44, D - .42], [x - .05 + s * .17, .06, D - .10]], .010, 6), 1.1) for s in (-1, 1)]
    q = -W + .42; P = at(x - .05, .53, D - .30); R.add('dye', P(lathe([(0, .075), (.115, .080), (.125, .070), (.098, .045), (.098, 0)], 30), 0, 0, .02), 0.26, walk=False, two=True); R.add('gold', P(tube(np.c_[np.cos(a_) * .099, 0 * a_ + .012, np.sin(a_) * .099 + .02], .006, 5, True)), 1., walk=False) if (a_ := np.linspace(0, 6.283, 33)[:-1]) is not None else None; m = lathe([(.0, 0), (.10, 0), (.10, .005), (0, .006)], 24); R.add('ink', P(M(m.v * [1, 1, .55], m.f), 0, .004, -.095, 0, 14), 1.3, walk=False)
    tex(R, Rt, 'quadro_leitos', D - .66, 1.56, .34, .46); R.add('wood', Rt(frame(.34, .46, .030, .024), D - .66, 1.56, .004), 1.4, walk=False); c = P0(Rt, D - .66, 1.56, .02); R.spot('quadro_leitos', c, c + [-.86, .06, .16], None, 36)
    tex(R, L, 'pl_leitos', D, 2.42, .70, .15); R.add('iron', at(-W + .30, 0, -D + .16)(lathe([(0, 0), (.06, 0), (.065, .02), (.065, .40), (.045, .46), (.018, .48), (.018, .52), (0, .52)], 18)), 1.); R.add('dye', at(-W + .30, 0, -D + .16)(lathe([(.0665, .02), (.067, .40), (.047, .46)], 18)), 2.52, walk=False)
    # a suitcase nobody claims, a hat box
    suitcase(R, -5.86, 0, D - .24, 6, .52, .36, .17, 6.36); suitcase(R, -5.84, .365, D - .25, -8, .42, .27, .15, 3.34)
    for i, n in ((2, 4), (3, 5), (7, 9)): c = np.array([DX[i], 1.35, -D + .02]); R.spot('porta%d' % n, c, c + [.12, .10, 1.35], None, 46)
    c = np.array([DX[3] - .08, .06, zz]); R.spot('sapatos', c, c + [.10, .62, .80], None, 40)
