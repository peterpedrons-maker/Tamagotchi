"""Chapter 3, Sanatorio Boa Vista: the ward with its ten beds and the entrance hall."""
import numpy as np
from kit import *
import props
from props import *
from doors import doorway, gap
from rooms import room, table_lamp
from office import telephone
P0 = lambda P, a, b, c: P(M([[0, 0, 0]], [[0, 0, 0]]), a, b, c).v[0]
WHITE, MINT, BRICK, WOOL = 5.90, 3.66, 2.42, 6.42

def oil(R, put, L, cuts, h=1.32, tone=MINT, line=BRICK):
    """The band of washable paint every hospital has, with its thin red line."""
    x = 0
    for a, b in sorted(cuts) + [(L, L)]:
        if a - x > .05: m = put(sheet(a - x, h, .10), (x + a) / 2, h / 2, .006); m.uv = None; R.add('dye', m, tone, walk=False, cast=False); R.add('dye', put(box(a - x, .026, .012, .003), (x + a) / 2, h, .006), line, walk=False); R.add('stone', put(box(a - x, .11, .022, .005), (x + a) / 2, 0, .011), 1.2, walk=False)
        x = b
def label(R, put, tex, q, y, w, h, off=.02, rz=0, ground=WHITE):
    """An enamel plate with four screws."""
    R.add('dye', put(box(w + .02, h + .02, .008, .003).t(0, -h / 2 - .01).t(rz=rz), q, y, off - .006), ground, walk=False); R.node('tex_' + tex, P0(put, q, y, off)); R.add('tex', put(sheet(w, h, .05).t(rz=rz), q, y, off + .004), 1., walk=False, cast=False); R.end()
def enamel(R):
    """White paint is its own material: the dyes have no true white."""
    for p in R.parts:
        if p['mat'] == MATS.index('dye') and 5.7 < p['tone'].min() and p['tone'].max() < 6.05: p['mat'] = MATS.index('ivory'); p['tone'] = 1.06 + (p['tone'] - 5.9) * 1.6
def globe_lamp(R, x, z, y, H, lit=1., power=2.):
    """Milk glass on a brass rod."""
    R.add('gold', tube([[x, y + .16, z], [x, H, z]], .011, 7), .9, walk=False); R.add('gold', lathe([(0, .19), (.05, .19), (.075, .13), (.07, .12)], 18), 1., x=x, y=y, z=z, walk=False); R.add('gold', lathe([(.07, 0), (.07, .03), (0, .04)], 14), .9, x=x, y=H - .04, z=z, walk=False)
    R.add('lamp' if lit else 'china', M(ball(.155, 3).v * [1, .86, 1], ball(.155, 3).f), .55 + .4 * lit if lit else 1.1, x=x, y=y, z=z, cast=False, walk=False)
    if lit: R.light(x, y - .02, z, power * lit, .14)

# ---------- beds ----------
def blanket(w, l, drop, n=64, m=30, lump=None, seed=0, slack=.5, out=.030):
    """A blanket over the mattress: it falls at the sides, and rises over whoever is under it."""
    g = np.random.default_rng(seed); u, v = np.meshgrid(np.linspace(-1, 1, m), np.linspace(0, 1, n)); s = u * (w / 2 + drop); over = np.abs(s) - w / 2; X = np.where(over > 0, np.sign(s) * (w / 2 + out + .012 * (1 + np.sin(v * 19 + seed)) * np.clip(over / drop, 0, 1)), s); Y = np.where(over > 0, -over, 0.); Z = v * l
    top = np.clip(1 - np.abs(s) / (w / 2), 0, 1) ** .55 * (over <= 0)
    if lump is not None: Y = Y + top * lump(X, v)
    Y = Y + top * slack * .012 * (np.sin(u * 5 + v * 13 + seed) + np.sin(v * 27 - u * 4 + seed * 2)); Y = np.where(over > 0, Y, np.maximum(Y, .004)); V = np.c_[X.ravel(), Y.ravel(), Z.ravel()]; f = grid_f(m, n); return M(V, orient(V, f, np.tile([0, 1., 0], (len(V), 1)) + np.c_[np.sign(X.ravel()) * (over.ravel() > 0) * 3, np.zeros(len(V)), np.zeros(len(V))]))
def sleeper(side=1, curl=.5):
    """Someone asleep on one side, knees drawn up: shoulders, hip, knees."""
    def h(x, v): c = .06 * side * np.sin(v * 5); return .30 * np.exp(-((v - .10) / .13) ** 2 - ((x - c) / .23) ** 2) + .27 * np.exp(-((v - .42) / .16) ** 2 - ((x - c * 1.5) / .19) ** 2) + .20 * np.exp(-((v - .66) / .13) ** 2 - ((x - .14 * side * curl * 2) / .15) ** 2) + .10 * np.exp(-((v - .90) / .10) ** 2 - ((x - c) / .12) ** 2) + .10 * np.exp(-((v - .55) / .42) ** 4 - (x / .24) ** 2)
    return h
def ward_bed(R, x, z, back, n, wool=WOOL, who=None, made='slept', seed=0):
    """White iron, a crank nobody oils, and the number at the head. The head is against the wall."""
    P = at(x, 0, z, 0 if back else 180); w, l = .92, 2.0; e = WHITE - .06; g = np.random.default_rng(seed + 50)
    for sz, h in ((-1, 1.16), (1, .84)):
        path = np.array([[-w / 2, 0, 0], [-w / 2, h - .16, 0], [-w / 2 + .035, h - .05, 0], [-w / 2 + .14, h, 0], [w / 2 - .14, h, 0], [w / 2 - .035, h - .05, 0], [w / 2, h - .16, 0], [w / 2, 0, 0]]); R.add('dye', P(tube(path, .021, 10), 0, .02, sz * l / 2), e)
        R.add('dye', P(tube([[-w / 2, .34, 0], [w / 2, .34, 0]], .015, 8), 0, 0, sz * l / 2), e); R.many('dye', [P(tube([[0, .34, 0], [0, h + (.0 if abs(i) < 2.6 else -.02), 0]], .0085, 6), i * w / 6.4, 0, sz * l / 2) for i in range(-2, 3)], [e] * 5, walk=False)
        for sx in (-1, 1): R.add('rubber', P(lathe([(0, 0), (.026, 0), (.026, .03), (.016, .036)], 10), sx * w / 2, 0, sz * l / 2), 1., walk=False)
    [R.add('dye', P(box(.035, .07, l, .006), sx * w / 2, .30, 0), e) for sx in (-1, 1)]
    if made == 'rolled': # an empty bed, its mattress rolled up
        [R.add('metal', P(tube([[-w / 2, .36, 0], [w / 2, .36, 0]], .006, 5), 0, 0, -l / 2 + l * (i + .5) / 13), 1., walk=False) for i in range(13)]; t = np.linspace(0, 5.2 * np.pi, 90); r_ = .075 + .0125 * t; c = np.c_[r_ * np.cos(t), r_ * np.sin(t)]; V = np.concatenate([np.c_[np.full(90, sx * .43), c[:, 1] + .66, c[:, 0]] for sx in (-1, 0, 1)]); R.add('floral', P(M(V, grid_f(90, 3)), 0, .0, -.52), 1.2, two=True); R.add('cloth', P(box(.60, .10, .34, .03), 0, .37, .30), 1.25)
    else:
        R.add('cloth', P(cushion(w - .05, .20, l - .05, 9, 26), 0, .437, 0), 1.15); y = .552
        if n == 9: # what is under the pillow of a man who left in a hurry and tidied up first
            rb = P0(P, .02, y, -.70); R.add('cloth', P(lathe([(0, -.045), (.036, -.045), (.038, 0), (.036, .045), (0, .045)], 22).t(rz=90), .02, y + .036, -.70, 14), 1.45, walk=False); [R.add('cloth', P(lathe([(r_, .046), (r_ + .003, .047)], 22).t(rz=90), .02, y + .036, -.70, 14), .9, walk=False, two=True) for r_ in (.010, .020, .029)]; R.add('cloth', P(box(.088, .003, .16, .001), .03, y + .003, -.60, 14), 1.4, walk=False); R.node('travesseiro9', P0(P, 0, y + .02, -.93))
        R.add('cloth', P(cushion(.62, .14 if who is None else .11, .38, 3.0), 0, y + .045, -.77, 0, -10), 1.32, walk=False, cast=n != 9)
        if n == 9: R.end()
        lump = who if who else None
        if made == 'envelope': # nobody makes a bed like this at three in the morning
            R.add('dye', P(blanket(w, 1.50, .26, seed=3, slack=.0), 0, y + .004, -.52), wool, two=True, walk=False); R.add('cloth', P(blanket(w + .012, .30, .24, n=14, seed=3, slack=0, out=.044), 0, y + .012, -.60), 1.35, two=True, walk=False)
            for sg in (1, -1): R.add('cloth', P(M([[sg * (w / 2 + .004), 0, 0], [sg * (w / 2 + .004), 0, -.44], [0, .004, 0]], [[0, 1, 2]] if sg > 0 else [[0, 2, 1]]), 0, y + .018, .97), 1.3, walk=False, two=True)
        elif made == 'left': # thrown back
            if n == 8: R.node('manta8b', P0(P, 0, y, 0))
            R.add('dye', P(blanket(w, 1.05, .22, seed=seed, slack=2.2, lump=lambda X, v: .10 * np.exp(-((v - .06) / .06) ** 2) * (1 + .6 * np.sin(X * 11))), .05, y + .006, -.05, 4), wool, two=True, walk=False, cast=n != 8); R.add('cloth', P(blanket(w - .06, .34, .16, n=18, seed=seed + 2, slack=3., lump=lambda X, v: .10 * np.sin(v * 3.14) * (1 + .5 * np.sin(X * 14))), .03, y + .012, -.33, 7), 1.35, two=True, walk=False, cast=n != 8)
            if n == 8: R.end()
        else:
            R.add('dye', P(blanket(w, 1.42, .24, seed=seed, lump=lump), 0, y + .006, -.45), wool, two=True, walk=False); R.add('cloth', P(blanket(w + .010, .22, .22, n=16, seed=seed, out=.046, lump=lump and (lambda X, v: lump(X, v * .15))), 0, y + .016, -.50), 1.35, two=True, walk=False)
            if who: # a nightcap is all one sees of the patient
                sd = 1 if seed % 2 else -1; R.add('floral' if seed % 3 else 'cloth', P(M(ball(.115, 2).v * [.92, .95, 1.1], ball(.115, 2).f), .05 * sd, y + .135, -.72), 1.15, walk=False); R.add('cloth', P(tube(curve([[0, .05, -.05], [.04 * sd, .09, -.13], [.13 * sd, .05, -.17], [.17 * sd, -.05, -.17]], 12), np.linspace(.085, .016, 12), 10), .05 * sd, y + .135, -.72), 1.15, walk=False); R.add('cloth', P(ball(.026, 1), .05 * sd + .17 * sd, y + .075, -.89), 1.3, walk=False)
    if not n: return P      # a bed of the school: no number, no fever
    if n != 6: label(R, P, f'n{n}', 0, 1.07, .17, .17, -l / 2 + .032)
    else: # one nail gone: the plate has swung round the other, and a 6 hangs there as a 9
        z_ = -l / 2 + .032; q = P0(P, 0, 1.10, z_); R.add('iron', P(ball(.009, 1), 0, 1.10, z_ + .010), 1.3, walk=False); R.add('ink', P(ball(.006, 1), 0, 1.245, z_ - .004), 1., walk=False); R.node('placa6', q); R.add('dye', P(box(.19, .19, .008, .003), 0, .925, z_ - .006), WHITE, walk=False); R.end(); R.node('tex_n6@placa6', q); R.add('tex', P(sheet(.17, .17, .05).t(rz=187), 0, 1.02, z_ + .004), 1., walk=False, cast=False); R.end()
    # the chart, on its hook at the foot
    R.add('darkwood', P(box(.23, .31, .010, .003).t(rx=-4), 0, .44, l / 2 + .030), 1.1, walk=False); tex = {9: 'ficha9', 8: 'ficha8'}.get(n, 'ficha'); R.node('tex_' + tex, P0(P, 0, .58, l / 2 + .04)); R.add('tex', P(sheet(.205, .27, .05).t(rx=-4), 0, .585, l / 2 + .040), 1., walk=False, cast=False); R.end(); R.add('metal', P(box(.07, .022, .018, .004), 0, .725, l / 2 + .036), 1., walk=False)
    return P
def bedside(R, x, z, back, goods=None):
    P = at(x, 0, z, 0 if back else 180); R.add('dye', P(box(.40, .66, .36, .010), 0, .06, 0), WHITE - .10); R.add('stone', P(box(.44, .028, .40, .006), 0, .72, 0), 1.4); [R.add('dye', P(box(.35, h, .012, .004), 0, y, .180), WHITE - .02, walk=False) for y, h in ((.10, .36), (.49, .19))]; [R.add('metal', P(tube([[-.05, 0, 0], [.05, 0, 0]], .007, 6), 0, y, .197), 1.1, walk=False) for y in (.585, .40)]; y = .75
    if goods: goods(P, y)
    else: R.add('bottle', P(lathe([(0, 0), (.036, 0), (.040, .02), (.040, .12), (.020, .15), (.022, .19)], 16), -.10, y, -.06), 1.4, walk=False); R.add('glass', P(lathe([(0, .004), (.024, .004), (.030, .085)], 14), .02, y, .04), 1., walk=False, two=True); R.add('china', P(lathe([(0, 0), (.05, 0), (.062, .035), (.058, .036), (.045, .008), (0, .008)], 18), .12, y, -.04), 1., walk=False)
def rail_curtain(R, pts, spans, y=2.18, tone=WHITE - .06):
    """A steel rail on hangers and what hangs from it. spans: (from, to, folds) in metres along the rail."""
    p = np.array([[a, y, b] for a, b in pts], float); R.add('metal', tube(p, .011, 8), 1.1, walk=False); seg = np.linalg.norm(np.diff(p, axis=0), axis=1); T = np.r_[0, np.cumsum(seg)]; pos = lambda t: np.stack([np.interp(t, T, p[:, k]) for k in range(3)], 1)
    for a, b, k, *nm in spans:
        if nm: R.node(nm[0], pos(np.array([a]))[0])
        n = max(16, int(k * 9)); t = np.linspace(a, b, n); c = pos(t); d = np.gradient(c, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; nn = np.c_[-d[:, 2], np.zeros(n), d[:, 0]]; w = np.sin(np.linspace(0, k * 2 * np.pi, n)); rows = 9; V = []
        for j in range(rows): f = j / (rows - 1); V.append(c - [0, .03 + f * 1.62, 0] + nn * (w * (.028 + .030 * f) + .012 * np.sin(t * 7 + f * 3))[:, None])
        V = np.concatenate(V); R.add('dye', M(V, grid_f(n, rows)), tone, two=True); q = pos(np.linspace(a, b, max(3, int(k)))); R.many('metal', [ball(.011, 1).t(*(r - [0, .018, 0])) for r in q], walk=False)
        if nm: R.end()
def screen(R, x, z, ry, n=3, w=.56, h=1.62, tone=MINT - .10):
    P = at(x, 0, z, ry); c = np.array([0., 0.]); a = 0.
    for i in range(n):
        a = 26 if i % 2 else -26; d = np.array([np.cos(np.radians(a)), -np.sin(np.radians(a))]); m = c + d * w / 2; Q = lambda k, dx=0, y=0, dz=0: P(k.t(dx, y, dz).t(m[0], 0, m[1], a)); [R.add('dye', Q(tube([[sx * w / 2, .03, 0], [sx * w / 2, h, 0]], .014, 8)), WHITE - .05) for sx in (-1, 1)]; [R.add('dye', Q(tube([[-w / 2, yy, 0], [w / 2, yy, 0]], .011, 7)), WHITE - .05) for yy in (.20, h - .04)]
        X = np.linspace(-1, 1, 40); V = np.concatenate([np.c_[X * (w / 2 - .02), np.full(40, .22 + (h - .28) * k), .012 * np.sin(X * 26) * (1 + .3 * np.sin(k * 5))] for k in np.linspace(0, 1, 7)]); R.add('dye', Q(M(V, grid_f(40, 7))), tone, two=True); c = c + d * w
def wheelchair(R, x, z, ry):
    P = at(x, 0, z, ry); g = 'metal'
    for sx in (-1, 1):
        R.add('rubber', P(tube(np.c_[np.zeros(33), .31 + .30 * np.sin(np.linspace(0, 2 * np.pi, 33)), .30 * np.cos(np.linspace(0, 2 * np.pi, 33))], .016, 8, True), sx * .30, 0, -.10), 1.); R.add(g, P(tube(np.c_[np.zeros(33), .31 + .245 * np.sin(np.linspace(0, 2 * np.pi, 33)), .245 * np.cos(np.linspace(0, 2 * np.pi, 33))], .007, 6, True), sx * .335, 0, -.10), 1.2, walk=False)
        R.many(g, [P(tube([[0, .31, 0], [0, .31 + .29 * np.sin(a), .29 * np.cos(a)]], .0035, 4), sx * .30, 0, -.10) for a in np.linspace(0, 2 * np.pi, 17)[:-1]], walk=False); R.add(g, P(ball(.026, 1), sx * .30, .31, -.10), 1.1); R.add('rubber', P(tube(np.c_[np.zeros(17), .09 + .08 * np.sin(np.linspace(0, 2 * np.pi, 17)), .08 * np.cos(np.linspace(0, 2 * np.pi, 17))], .012, 7, True), sx * .24, 0, .40), 1.)
        R.add('wood', P(box(.055, .030, .42, .010), sx * .265, .72, -.03), 1.2); R.add(g, P(tube([[0, .47, .36], [0, .70, .14], [0, .70, -.22], [0, .46, -.24]], .011, 7), sx * .262), 1.1); R.add(g, P(tube([[0, .47, .36], [0, .17, .42], [0, .09, .40]], .011, 7), sx * .24), 1.1); R.add(g, P(tube(curve([[0, .46, -.24], [0, .92, -.30], [0, 1.0, -.38], [0, .99, -.46]], 12), .012, 8), sx * .235), 1.1); R.add('wood', P(box(.15, .022, .22, .008).t(rx=16), sx * .12, .12, .50), 1.1)
    R.add('straw', P(box(.47, .035, .46, .012), 0, .455, .06), 1.); R.add('straw', P(box(.45, .50, .028, .010).t(rx=-8), 0, .49, -.22), 1.); R.add('dye', P(cushion(.42, .08, .40, 4), 0, .52, .06), BRICK, walk=False)
def stove(R, x, z, H):
    """A cast iron column stove, awake all night."""
    P = at(x, 0, z, 35); R.add('stone', P(box(1.0, .05, 1.0, .012)), 1.0); [R.add('iron', P(tube(curve([[a, .16, b], [a * 1.35, .09, b * 1.35], [a * 1.5, .05, b * 1.5]], 7), .020, 7)), 1.2) for a in (-.15, .15) for b in (-.15, .15)]
    R.add('iron', P(lathe([(0, .15), (.24, .15), (.27, .18), (.27, .24), (.23, .27), (.215, .62), (.235, .92), (.27, .95), (.27, .99), (.20, 1.06), (.10, 1.13), (.075, 1.16)], 28)), 1.15); [R.add('iron', P(lathe([(.222 + .01 * i, y), (.238 + .01 * i, y + .02), (.222 + .01 * i, y + .04)], 28)), 1.5, walk=False) for i, y in enumerate((.40, .62, .80))]; R.add('iron', tube(curve([[x, 1.12, z], [x, 2.4, z], [x, H, z]], 14), .062, 14), 1.05); [R.add('iron', lathe([(.064, 0), (.076, .012), (.064, .024)], 16), 1.4, x=x, y=y, z=z, walk=False) for y in (1.62, 2.42, 3.2)]
    R.add('iron', P(box(.20, .20, .02, .008), 0, .40, .232), 1.5, walk=False); R.many('lamp', [P(box(.022, .13, .006, .002), -.06 + .04 * i, .435, .243) for i in range(4)], [.9] * 4, walk=False, cast=False); R.add('metal', P(tube([[-.03, .52, .262], [.05, .52, .27]], .008, 6)), 1.2, walk=False); R.light(*P0(P, 0, .48, .55), 1.9, .12); teapot(R, x, 1.16, z, 60, 1.35, 'iron')
    B = at(x - .02, 0, z + .74); R.add('metal', B(lathe([(0, 0), (.13, 0), (.17, .26), (.175, .265), (.12, .01)], 22)), .9); g = np.random.default_rng(2); [R.add('darkwood', B(tube([[g.uniform(-.05, .05), .06, g.uniform(-.05, .05)], [g.uniform(-.12, .12), .48, g.uniform(-.12, .12)]], .030, 7)), g.uniform(.9, 1.5), walk=False) for _ in range(6)]
def trolley(R, x, z, ry, seed=0):
    """The medicine trolley: enamel, casters, and one wheel that squeaks."""
    P = at(x, 0, z, ry); g = np.random.default_rng(seed)
    for sx in (-1, 1):
        for sz in (-1, 1): R.add('dye', P(tube([[sx * .38, .09, sz * .21], [sx * .38, .92, sz * .21]], .013, 8)), WHITE); R.add('rubber', P(lathe([(0, -.012), (.045, -.012), (.045, .012), (0, .012)], 14).t(rz=90), sx * .38, .046, sz * .21), 1., walk=False)
    for y in (.30, .84): R.add('dye', P(box(.80, .022, .46, .008), 0, y, 0), WHITE); R.add('dye', P(tube([[-.39, y + .07, -.22], [.39, y + .07, -.22], [.39, y + .07, .22], [-.39, y + .07, .22]], .007, 6, True)), WHITE - .04, walk=False)
    R.add('dye', P(tube([[-.38, .90, -.21], [-.50, .97, -.21], [-.50, .97, .21], [-.38, .90, .21]], .012, 8)), WHITE)
    for i in range(9): a, b = -.30 + .15 * (i % 5), -.12 + .13 * (i // 5); h = g.uniform(.08, .15); R.add('bottle', P(lathe([(0, 0), (.026, 0), (.028, .01), (.028, h * .7), (.012, h * .85), (.013, h)], 14), a, .862, b), g.uniform(.8, 1.7), walk=False); R.add('wood', P(lathe([(.011, 0), (.012, .022), (0, .024)], 10), a, .862 + h, b), 1.2, walk=False)
    R.add('metal', P(box(.24, .035, .13, .012), .20, .862, .12), 1.2, walk=False); R.add('cloth', P(box(.26, .09, .30, .03), -.18, .322, 0), 1.3); R.add('cloth', P(box(.24, .07, .28, .03), -.17, .412, .01), 1.2); R.add('china', P(lathe([(0, 0), (.09, 0), (.14, .09), (.147, .092), (.095, .01)], 24), .18, .322, 0), 1.05)

# ---------- the ward ----------
XS = (-6.0, -3.2, -.4, 2.4, 5.2)
def tall(R, put, q, lit=4.):
    """Tall sashes with a hopper open at the top: fresh air, by order of the doctor."""
    w, y, h = 1.12, 1.18, 2.06
    for x in (-w / 2, w / 2): R.add('dye', put(box(.07, h + .10, .16, .006), q + x, y - .05, -.04), WHITE)
    R.add('dye', put(box(w + .22, .08, .08, .010), q, y + h, .02), WHITE + .03); R.add('stone', put(box(w + .24, .05, .20, .010), q, y - .06, .04), 1.35); R.add('dye', put(box(.036, h, .04, .004), q, y, -.06), WHITE); [R.add('dye', put(box(w, .030, .04, .004), q, y + k, -.06), WHITE) for k in (.52, 1.04, 1.54)]
    R.add('night', put(sheet(w, h, .3), q, y + h / 2, -.085), lit, cast=False)
@room(17.0, 7.8, 4.3)
def enfermaria(R):
    W, D = 8.5, 3.9; props.rn = np.random.default_rng(31); R.shell('checker', tone=1.5, beams=0, ctone=1.05); wx = (-4.6, -1.8, 1.0, 3.8); cut = lambda q: (q - .56, q + .56, 1.18, 3.24)
    bq = [x + W for x in wx]; fq = [W - x for x in wx]; B, Rt, F, L = R.walls([[cut(q) for q in bq] + [gap(15.95, .98)], [gap(3.9, 1.7, 2.6)], [cut(q) for q in fq], [gap(3.9, 1.7, 2.5)]], mat='plaster', dado=0, skirt=False, corn=False, tone=1.08)
    oil(R, B, 17, [(15.95 - .62, 15.95 + .62)] + [(q - .68, q + .68) for q in bq], 1.32); oil(R, F, 17, [(q - .68, q + .68) for q in fq], 1.32); oil(R, Rt, 7.8, [(2.92, 4.88)]); oil(R, L, 7.8, [(2.92, 4.88)])
    for put, qs in ((B, bq), (F, fq)):
        for q in qs: tall(R, put, q); m = put(sheet(1.36, 1.10, .1), q, .55, .006); m.uv = None; R.add('dye', m, MINT, walk=False, cast=False)
    for put, l in ((B, 17), (F, 17), (Rt, 7.8), (L, 7.8)): R.add('dye', put(box(l, .09, .10, .012, s=.4), l / 2, 4.21, .05), WHITE, walk=False); R.add('dye', put(box(l, .05, .05, .008, s=.4), l / 2, 3.52, .025), WHITE - .05, walk=False)
    for x in (-7.4, -4.6, -1.8, 1.0, 3.8, 6.6): R.add('dye', box(.22, .20, 7.8, .014, s=.5), WHITE - .10, x=x, y=4.10)
    doorway(R, L, 3.9, 'portaria', w=1.7, h=2.5, double=True, mat='wood'); doorway(R, Rt, 3.9, 'varanda', w=1.7, h=2.6, glass=True, double=True, mat='wood'); doorway(R, B, 15.95, 'rouparia', w=.98, mat='wood')
    label(R, L, 'pl_silencio', 3.9, 2.98, .92, .20); label(R, Rt, 'pl_varanda', 3.9, 3.06, .92, .20)
    who = {1: sleeper(1), 2: sleeper(-1, .3), 4: sleeper(1, .7), 5: sleeper(-1), 7: sleeper(1, .4)}
    for i, x in enumerate(XS):
        n = i + 1; ward_bed(R, x, -2.84, True, n, who=who.get(n), wool=(WOOL, 2.36)[i % 2], seed=n, made='slept')
        n = i + 6; ward_bed(R, x, 2.84, False, n, who=who.get(n), wool=(WOOL, 2.36)[i % 2] if n != 8 else 3.34, seed=n, made={6: 'rolled', 9: 'envelope', 8: 'left', 10: 'left'}.get(n, 'slept'))
    for i, x in enumerate(XS): bedside(R, x + .80, -3.62, True)
    bedside(R, XS[0] + .80, 3.62, False); bedside(R, XS[1] + .80, 3.62, False)
    # bed 8: eleven years of furniture
    def eight(P, y):
        R.add('wood', P(box(.24, .16, .12, .02), -.05, y, -.08), 1.3, walk=False); R.add('straw', P(box(.10, .11, .006, .002), -.09, y + .024, -.018), 1.3, walk=False); R.add('gold', P(lathe([(0, 0), (.014, 0), (.012, .012), (0, .013)], 12).t(rx=90), .03, y + .08, -.02), 1., walk=False)
        R.add('darkwood', P(lathe([(0, 0), (.052, 0), (.056, .014), (.045, .024), (0, .026)], 22), .13, y, .09), 1.2, walk=False); R.add('gold', P(lathe([(0, 0), (.0085, 0), (.0085, .016), (.005, .026), (0, .030)], 12), .13, y + .028, .09), 1.1, walk=False); R.add('glass', P(lathe([(.040, .02), (.041, .07), (.030, .095), (0, .106)], 20), .13, y + .004, .09), 1., walk=False, two=True)
    bedside(R, XS[2] + .80, 3.62, False, eight); P8 = at(XS[2], 0, 2.84, 180); rug(R, XS[2] - .82, 2.35, .62, 1.15, 0); picture(R, F, W - XS[2] - .24, 1.92, .30, .38, 'fundador'); picture(R, F, W - XS[2] + .22, 1.80, .26, .20, 'navio'); bookcase(R, XS[2] - .86, 3.72, 180, w=.62, h=1.12, d=.24, n=3); R.add('china', lathe([(0, 0), (.04, 0), (.06, .06), (.045, .10), (.05, .12)], 18), 1., x=XS[2] - .86, y=1.14, z=3.70, walk=False); flowers(R, XS[2] - .86, 1.14, 3.70, .42, 2.6, 4)
    R.node('item_chinelos', (XS[2] - .80, .03, 2.0))
    for sx, zz, r in ((-.10, 0, -6), (.10, .05, 9)): Q = at(XS[2] - .80 + sx, .02, 1.98 + zz, 180 + r); R.add('leather', Q(M(cushion(.095, .05, .27, 2.6).v, cushion(.095, .05, .27, 2.6).f), 0, .025, 0), 1.2, walk=False); R.add('velvet', Q(cushion(.098, .075, .14, 2.4), 0, .055, .065), 1.1, walk=False)
    R.end(); R.spot('chinelos', [XS[2] - .80, .10, 1.98], [XS[2] - 1.02, .98, 1.02], [XS[2] - .80, .06, 1.96], 40, [XS[2] - 1.15, 1.05])
    def legs(X, v): flat_ = lambda q, a, b, e: np.clip((q - a) / e, 0, 1) ** 1.2 * np.clip((b - q) / e, 0, 1) ** 1.2; r = np.exp(-(np.abs(X) / .27) ** 6); return r * (.27 - .055 * np.exp(-(X / .045) ** 2)) * flat_(v, .14, .86, .13) + .07 * r * np.exp(-((v - .62) / .07) ** 2)
    R.node('manta8', P0(P8, 0, .56, 0)); R.add('dye', P8(blanket(.92, 1.34, .24, seed=8, lump=legs, slack=1.2), 0, .562, -.36), 3.34, two=True, walk=False, cast=False); R.add('cloth', P8(blanket(.93, .20, .22, n=16, seed=8, out=.046, lump=lambda X, v: legs(X, v * .15) + .008), 0, .572, -.42), 1.35, two=True, walk=False, cast=False); R.end()
    # bed 9: the tidiest thing in the building
    def nine(P, y): R.add('china', P(lathe([(0, 0), (.055, 0), (.095, .014), (.097, .017), (.05, .006), (0, .006)], 26), .0, y, .03), 1., walk=False); g = np.random.default_rng(1); R.many('cake', [P(box(.012, .008, .010, .002), g.normal(0, .035), y + .010, .03 + g.normal(0, .03)) for _ in range(12)], list(g.uniform(.7, 1.2, 12)), walk=False); R.add('metal', P(tube([[0, 0, 0], [.05, .003, .02], [.13, .002, .05]], [.004, .003, .008], 7), -.03, y + .017, .02), 1.2, walk=False); R.add('glass', P(lathe([(0, .004), (.024, .004), (.030, .085)], 14), -.14, y, -.08), 1., walk=False, two=True); R.add('cloth', P(box(.10, .006, .10, .002), .13, y, -.09), 1.4, walk=False)
    bedside(R, XS[3] + .80, 3.62, False, nine); x9 = XS[3]; rail_curtain(R, [(x9 - .86, 3.86), (x9 - .86, 1.36), (x9 + 1.12, 1.36), (x9 + 1.12, 3.86)], [(.05, .62, 7), (4.55, 4.98 + 1.3, 9)])
    x8 = XS[2]; rail_curtain(R, [(x8 - 1.36, 3.86), (x8 - 1.36, 1.36), (x8 + 1.10, 1.36), (x8 + 1.10, 3.86)], [(.05, .55, 7), (1.9, 2.5, 5), (5.75, 7.42, 12, 'cortina8')], tone=3.46)
    # the bell wires run along the wall over every bed on this side; the second one belongs to a room where nobody sleeps
    for k, yy in enumerate((3.34, 3.41)): R.add('ink', tube([[-8.44, yy, 3.875], [6.1 - k * .5, yy, 3.875]], .0045, 5), 1.6, walk=False); [R.add('china', lathe([(0, 0), (.016, 0), (.011, .012), (.015, .024), (0, .026)], 10).t(rx=-90), 1., x=x, y=yy, z=3.90, walk=False) for x in np.arange(-8.0, 6.0, 1.4)]
    for x in XS: R.add('cloth', tube([[x + .42, 3.34, 3.868], [x + .42, 1.66, 3.862]], .0045, 5), .9, walk=False); R.add('wood', lathe([(0, 0), (.012, .004), (.017, .022), (.010, .046), (0, .056)], 12), 1.2, x=x + .42, y=1.61, z=3.862, walk=False)
    sx, sz = x8 + .70, 3.850; tw = np.linspace(0, 1, 60); path = np.c_[sx + .010 * np.sin(tw * 9) + 0 * tw, 3.41 - tw * 2.42, sz - .012 * np.sin(tw * 3.14)]; [R.add('dye', tube(path + np.c_[.0028 * np.cos(tw * 210 + a), 0 * tw, .0028 * np.sin(tw * 210 + a)], .0032, 5), t, walk=False) for a, t in ((0, 2.60), (3.14, 5.7))]
    R.add('dye', tube(np.c_[sx + .020 * np.sin(e := np.linspace(0, 6.3, 17)), 3.41 + .014 * np.cos(e), 3.872 + .012 * np.cos(e * 2)], .006, 6), 2.60, walk=False); lp = np.linspace(0, 6.283, 25); R.add('dye', tube(np.c_[sx + .045 * np.sin(lp), .925 + .075 * np.cos(lp), 0 * lp + sz], .0055, 6, True), 2.60, walk=False)
    R.spot('cortina8', [x8 + 1.08, 1.75, 3.35], [x8 + 2.35, 1.62, 1.75], [x8 + .72, 1.80, 3.66], 58, [x8 + 2.05, 1.05])
    # bed 10: an inspector on a diet
    def ten(P, y): R.add('straw', P(tube(curve([[-.11, .02, 0], [0, .032, .01], [.10, .02, 0]], 9), [.012, .028, .034, .036, .036, .034, .03, .024, .010], 10), -.02, y, .06), 1.2, walk=False); R.add('straw', P(tube(curve([[-.10, .02, 0], [0, .03, -.01], [.09, .02, 0]], 9), [.012, .026, .032, .034, .034, .032, .028, .022, .010], 10), .02, y, -.02), 1.05, walk=False); R.add('straw', P(tube(curve([[-.08, .02, 0], [0, .03, 0], [.09, .02, .01]], 9), [.012, .026, .032, .034, .034, .032, .028, .022, .010], 10), 0, y + .045, .02), 1.3, walk=False); R.add('ivory', P(lathe([(0, 0), (.03, 0), (.034, .07), (.030, .072)], 14), .15, y, -.09), 1., walk=False)
    bedside(R, XS[4] + .80, 3.62, False, ten); hook_rack(R, F, W - XS[4], 1.86, .62, (('coat', 6.62), ('hat', 6.5)))
    # bed 3 wants no visits; an empty 6
    screen(R, XS[2] - .82, -1.55, 8, 3); wheelchair(R, -7.55, 2.75, 40); trolley(R, -4.6, 1.16, 12, 4)
    # the night post: a table under a green lamp, and a very good novel
    T = at(-.9, 0, -.25, 0); R.add('wood', T(box(1.55, .05, .78, .012), 0, .73, 0), 1.2); R.add('wood', T(box(1.42, .11, .66, .008), 0, .62, 0), 1.); [R.add('wood', T(lathe([(.022, 0), (.030, .05), (.026, .30), (.034, .62)], 12), sx * .68, 0, sz * .30), 1.1) for sx in (-1, 1) for sz in (-1, 1)]; y = .783
    banker_lamp(R, -1.35, y, -.42, 12, 3.4); telephone(R, at(-.30, y, -.40, -18)); R.node('tex_plantao', P0(T, -.02, .80, .02)); R.add('leather', T(box(.50, .020, .34, .005), -.02, .782, .04), 1., walk=False); R.add('tex', T(plane(.47, .315, .03), -.02, .803, .04), 1., walk=False); R.end(); Q = T
    R.add('dye', T(box(.135, .032, .20, .004), .46, y, .14, 24), 2.30, walk=False); R.add('ivory', T(box(.128, .024, .194, .002), .463, y + .004, .14, 24), 1.1, walk=False); R.node('tex_romance', P0(T, .46, .82, .14)); R.add('tex', T(plane(.130, .195, .03), .46, y + .034, .14, 24), 1., walk=False); R.end()
    R.add('gold', T(lathe([(0, 0), (.04, 0), (.036, .012), (.045, .03), (.030, .055), (0, .06)], 22), -.30, y, .26), 1.1, walk=False); cup(R, -1.10, y, .02 - .25); R.add('dye', T(ball(.055, 2), .66, y + .054, -.20), 2.5, walk=False); R.add('dye', T(ball(.045, 2), .58, y + .045, -.27), 4.62, walk=False); [R.add('metal', T(tube([[.52, y + .05, -.17 + .03 * i], [.80, y + .10, -.24 + .05 * i]], .0035, 5)), 1.1, walk=False) for i in (0, 1)]; chair(R, -.9, .52, 180, 'leather')
    stove(R, 4.0, -.05, 4.3)
    # over the doors, and on the end walls
    Cx = lambda put, q, y, k: (R.add('darkwood', put(box(.05 * k, .56 * k, .022, .004), q, y, .012), 1.1, walk=False), R.add('darkwood', put(box(.34 * k, .05 * k, .022, .004), q, y + .36 * k, .012), 1.1, walk=False)); Cx(Rt, 3.9, 3.28, 1.)
    R.add('darkwood', L(box(1.10, .86, .03, .008), 1.60, 1.52, .015), 1.1, walk=False); R.node('tex_temperaturas', P0(L, 1.6, 1.95, .04)); R.add('tex', L(sheet(1.0, .76, .06), 1.60, 1.95, .034), 1., walk=False); R.end(); picture(R, L, 6.3, 2.12, .62, .78, 'santo_antonio'); plant(R, -8.0, -3.35, 0, 'palm', .95, seed=5, potmat='terracotta'); plant(R, 7.95, 3.35, 0, 'fern', 1.0, seed=8, potmat='terracotta'); cabinet_glass(R, 8.26, -1.9, -90)
    # five lamps, two awake
    for x, on in ((-6.4, .55), (-3.4, 0), (-.9, .0), (2.1, .75), (6.0, .55)): globe_lamp(R, x, 0, 3.0, 4.3, on, 9.0)
    R.moon((.35, -.62, 1), 1.5); R.moon((-.30, -.62, -1), 1.1); R.light(-1.35, 1.35, -.2, 1.3, .1)
    R.spot('placa6', [XS[0], 1.02, 3.80], [XS[0] + .12, 1.62, 2.10], [XS[0], 1.03, 3.80], 34, [XS[0] + .05, .95]); R.spot('ficha9', [x9, .585, 1.80], [x9 + .02, 1.02, 1.12], [x9, .575, 1.80], 34, [x9 + .55, .92]); R.spot('ficha8', [x8, .585, 1.80], [x8 + .02, 1.02, 1.12], [x8, .575, 1.80], 34, [x8 - .15, .92]); R.spot('leito10', [XS[4], .60, 2.7], [XS[4] - .2, 1.92, .60], [XS[4] + .1, .62, 2.95], 48, [XS[4] - .5, .95])
    R.spot('plantao', [-.92, .80, -.21], [-.92, 1.52, .16], [-.92, .80, -.22], 34, [-.35, .72]); R.spot('romance', [-.44, .82, -.11], [-.40, 1.36, .26], [-.44, .80, -.12], 32, [.10, .55]); R.wspot('temperaturas', L, 1.6, 1.95, 1.55, 42); R.spot('estufa', [4.0, .90, -.05], [2.75, 1.60, -1.15], [3.98, .82, -.02], 46, [2.95, -.85])
    R.spot('leito9', [x9, .60, 2.7], [x9 - .20, 1.92, .55], [x9, .55, 2.75], 44, [x9 - .1, 1.0]); R.spot('leito8', [x8, .60, 2.7], [x8 + .3, 1.92, .60], [x8, .72, 2.95], 46, [x8, 1.0]); enamel(R)
def cabinet_glass(R, x, z, ry, w=1.1, h=1.9, d=.36, seed=3):
    """A white steel cabinet with glass doors, full of brown bottles."""
    P = at(x, 0, z, ry); g = np.random.default_rng(seed); e = WHITE - .04; [R.add('dye', P(box(.03, h - .12, d, .004), sx * (w / 2 - .015), .12, 0), e) for sx in (-1, 1)]; R.add('dye', P(box(w, h - .12, .02, .003), 0, .12, -d / 2 + .01), e - .08); [R.add('dye', P(box(w, .028, d, .005), 0, y, 0), e) for y in (.12, .62, 1.02, 1.42, h - .02)]; [R.add('dye', P(tube([[0, 0, 0], [0, .12, 0]], .018, 8), sx * (w / 2 - .06), 0, sz * (d / 2 - .06)), e) for sx in (-1, 1) for sz in (-1, 1)]
    for sx in (-1, 1): R.add('dye', P(frame(w / 2 - .01, h - .18, .045, .022), sx * w / 4, .14 + (h - .18) / 2, d / 2), e); R.add('glass', P(sheet(w / 2 - .09, h - .26, .3), sx * w / 4, .14 + (h - .18) / 2, d / 2 + .006), 1., cast=False)
    R.add('metal', P(tube([[.04, 0, 0], [.04, .14, 0]], .007, 6), 0, .98, d / 2 + .03), 1.2, walk=False)
    for y in (.148, .648, 1.048, 1.448):
        a = -w / 2 + .09
        while a < w / 2 - .08:
            r = g.uniform(.022, .042); hh = g.uniform(.10, .26); k = g.random()
            if k < .16: a += .09; continue
            if k < .30: R.add('cloth', P(box(.13, .07, .20, .02), a + .05, y, -.02), g.uniform(1.1, 1.4), walk=False); a += .17; continue
            R.add('bottle' if k < .78 else 'china', P(lathe([(0, 0), (r, 0), (r * 1.04, .01), (r * 1.04, hh * .68), (r * .42, hh * .84), (r * .46, hh)], 14), a, y, g.uniform(-.06, .05)), g.uniform(.7, 1.7), walk=False); R.add('ivory', P(sheet(r * 1.3, hh * .26, .2), a, y + hh * .36, g.uniform(-.02, .0) + r * 1.06 + .05), 1.1, walk=False, cast=False) if False else None; a += r * 2 + g.uniform(.012, .05)

# ---------- the entrance hall ----------
def bust(R, x, z, ry, H=1.18):
    """The founder, in marble, moustache included."""
    P = at(x, 0, z, ry); R.add('stone', P(box(.46, .10, .46, .012)), 1.1); R.add('stone', P(box(.34, H - .20, .34, .010), 0, .10, 0), 1.25); R.add('stone', P(box(.44, .10, .44, .014), 0, H - .10, 0), 1.35); a = lambda m, *t, tn=1.45: R.add('stone', P(m, *t), tn, walk=False); q = lambda r, s: M(ball(r, 3).v * s, ball(r, 3).f)
    a(lathe([(0, 0), (.10, 0), (.09, .03), (.05, .06), (.05, .09)], 22), 0, H, 0); a(q(.20, [1.18, .72, .66]), 0, H + .20, -.01); a(tube([[0, .26, 0], [0, .40, .012]], [.066, .058], 16), 0, H, 0); a(q(.105, [.86, 1.14, .98]), 0, H + .50, .025); a(q(.108, [.90, .80, 1.0]), 0, H + .555, .0, tn=1.2); a(q(.024, [.8, 1.3, 1.2]), 0, H + .49, .130); [a(q(.022, [1., .7, .6]), sx * .036, H + .525, .112, tn=.9) for sx in (-1, 1)]; [a(tube(curve([[0, 0, 0], [sx * .035, -.010, .004], [sx * .075, .012, -.022]], 9), [.012, .015, .016, .015, .013, .010, .008, .005, .002], 8), 0, H + .455, .124, tn=1.15) for sx in (-1, 1)]; [a(q(.024, [.5, 1.1, .8]), sx * .092, H + .50, .015) for sx in (-1, 1)]
    for sx in (-1, 1): a(extrude([(0, .10), (sx * .07, .16), (sx * .11, .06), (sx * .02, -.08)], .02), 0, H + .20, .135, tn=1.2)
def sofa(R, x, z, ry, w=1.9, tone=1.1):
    P = at(x, 0, z, ry); L = 'leather'; R.add(L, P(box(w, .20, .78, .05), 0, .14, 0), tone); n = 3; [R.add(L, P(cushion((w - .30) / n - .01, .19, .66, 5), (i - 1) * (w - .30) / n, .40, .04), tone * 1.12) for i in range(n)]
    R.add(L, P(box(w - .1, .52, .20, .08), 0, .32, -.32, 0, -8), tone); [R.add(L, P(tube([[0, 0, -.38], [0, 0, .36]], .115, 18), sx * (w / 2 - .06), .56, 0), tone) for sx in (-1, 1)]; [R.add(L, P(box(.18, .40, .74, .04), sx * (w / 2 - .06), .14, 0), tone) for sx in (-1, 1)]; [R.add('darkwood', P(lathe([(.022, 0), (.036, .14)], 10), sx * (w / 2 - .12), 0, sz * .30), 1.) for sx in (-1, 1) for sz in (-1, 1)]
    R.add('dye', P(blanket(.60, .74, .0, n=30, m=16, slack=2.), .42, .502, -.26), 2.40, two=True, walk=False); R.add('floral', P(cushion(.44, .15, .30, 2.8).t(rx=62), -.62, .66, -.12), 1.2, walk=False)
def scale(R, x, z, ry):
    """The doctor's balance, with a rod for measuring how tall people say they are."""
    P = at(x, 0, z, ry); e = WHITE - .03; R.add('iron', P(box(.40, .09, .56, .03)), 1.2); R.add('rubber', P(box(.32, .012, .40, .004), 0, .092, .04), 1.); R.add('dye', P(box(.10, 1.32, .07, .012), 0, .09, -.22), e); R.add('dye', P(box(.44, .035, .035, .006), .05, 1.38, -.20), e); R.add('metal', P(box(.46, .016, .012, .003), .05, 1.425, -.18), 1.2, walk=False); R.add('iron', P(box(.035, .06, .04, .006), -.02, 1.395, -.17), 1.4, walk=False); R.add('iron', P(box(.025, .045, .035, .006), .16, 1.40, -.17), 1.4, walk=False); R.add('metal', P(box(.022, .72, .012, .003), 0, 1.40, -.235), 1.1); R.add('metal', P(box(.022, .012, .26, .003), 0, 1.86, -.11), 1.2, walk=False)
@room(9.8, 8.4, 4.1)
def portaria(R):
    W, D = 4.9, 4.2; props.rn = np.random.default_rng(12); R.shell('checker', tone=1.5, beams=0, ctone=1.0); fw = (1.45, 8.35)
    B, Rt, F, L = R.walls([[gap(1.35), gap(8.35)], [gap(4.7, 1.7, 2.5)], [gap(4.9, 1.9, 2.75)] + [(q - .62, q + .62, 1.02, 2.92) for q in fw], [gap(2.05), gap(5.6)]], mat='plaster', dado=0, skirt=False, corn=True, trim='wood', tone=1.12)
    G = 1.42; oil(R, B, 9.8, [(.70, 2.0), (7.70, 9.0)], G); oil(R, Rt, 8.4, [(3.72, 5.68)], G); oil(R, F, 9.8, [(3.82, 5.98)] + [(q - .74, q + .74) for q in fw], G); oil(R, L, 8.4, [(1.40, 2.70), (4.95, 6.25)], G)
    for q in fw: R.window(F, q, 1.24, 1.02, 1.90, 2, 4, 'velvet', mat='wood', view=4.); m = F(sheet(1.48, .94, .1), q, .47, .006); m.uv = None; R.add('dye', m, MINT, walk=False, cast=False)
    doorway(R, F, 4.9, 'rua3', w=1.9, h=2.7, glass=True, double=True, mat='wood', shut=True, front=True); R.add('night', F(sheet(1.86, 2.6, .3), 4.9, 1.34, -.24), 4., cast=False, walk=False)
    doorway(R, Rt, 4.7, 'enfermaria', w=1.7, h=2.5, double=True, mat='wood'); doorway(R, B, 1.35, 'capelas', mat='wood'); doorway(R, B, 8.35, 'diretoria', mat='wood'); doorway(R, L, 2.05, 'farmacia', mat='wood'); doorway(R, L, 5.6, 'raiosx', mat='wood')
    for put, q, y, t in ((Rt, 4.7, 2.94, 'pl_enfermaria'), (B, 1.35, 2.70, 'pl_capela'), (B, 8.35, 2.70, 'pl_diretoria'), (L, 2.05, 2.70, 'pl_farmacia'), (L, 5.6, 2.70, 'pl_raiosx')): label(R, put, t, q, y, .92, .20)
    # the chain and padlock on the front doors
    c = np.array([[-.09, 1.04, .02], [-.06, .92, .05], [0, .88, .06], [.06, .92, .05], [.09, 1.04, .02]]); pc = curve(c, 17); [R.add('metal', F(tube(np.c_[np.cos(np.linspace(0, 6.28, 9)) * .017, np.sin(np.linspace(0, 6.28, 9)) * .010, 0 * np.linspace(0, 1, 9)], .0035, 5, True).t(rz=(i % 2) * 60, ry=(i % 2) * 70), 4.9 + p[0], p[1], p[2] - .05), 1.1, walk=False) for i, p in enumerate(pc)]; R.add('gold', F(box(.05, .055, .022, .008), 4.9, .81, .02), 1., walk=False)
    # ---- the desk, and behind it the board of bells
    zc = -2.35; x0, x1 = -2.35, 1.75; w = x1 - x0; cx = (x0 + x1) / 2; R.add('wood', box(w, 1.0, .56, .014, s=.3), .95, x=cx, z=zc); R.add('stone', box(w + .12, .05, .74, .016, s=.3), 1.45, x=cx, y=1.0, z=zc + .02); R.add('wood', box(w + .05, .12, .62, .012, s=.3), 1.2, x=cx, z=zc); n = 6; y = 1.052
    for i in range(n): R.add('wood', frame(w / n - .12, .66, .035, .022), 1.3, x=x0 + w * (i + .5) / n, y=.56, z=zc + .285); R.add('dye', box(w / n - .20, .56, .010, .004), 3.52, x=x0 + w * (i + .5) / n, y=.28, z=zc + .280)
    R.add('darkwood', B(box(1.98, 1.08, .09, .014), 4.75, 1.42, .045), 1.1, walk=False); R.node('tex_sinos', P0(B, 4.75, 1.98, .10)); R.add('tex', B(sheet(1.84, .92, .08), 4.75, 1.96, .094), 1., walk=False); R.end(); R.add('darkwood', B(box(2.10, .07, .14, .014), 4.75, 2.50, .06), 1.3, walk=False)
    for i in range(3): R.add('gold', B(lathe([(0, .05), (.030, .045), (.055, .015), (.066, -.02), (.062, -.022), (.045, .010), (0, .03)], 22), 4.35 + i * .40, 2.66, .14), 1.1, walk=False); R.add('iron', B(tube(curve([[0, .06, -.10], [0, .11, -.05], [0, .05, 0]], 9), .007, 6), 4.35 + i * .40, 2.66, .14), 1.2, walk=False)
    banker_lamp(R, -1.75, y, zc - .02, 8, 1.5); telephone(R, at(1.25, y, zc + .02, -16)); R.node('tex_visitas', P0(at(-.35, y, zc + .08), 0, .05, 0)); R.add('leather', box(.60, .030, .42, .006), 1., x=-.35, y=y, z=zc + .08, walk=False); R.add('tex', plane(.55, .38, .03), 1., x=-.35, y=y + .0315, z=zc + .08, walk=False); R.end(); R.add('gold', lathe([(0, 0), (.055, 0), (.055, .010), (.042, .014), (.050, .020), (.047, .040), (.030, .055), (0, .060)], 26), 1.1, x=.42, y=y, z=zc + .20, walk=False); R.add('bottle', lathe([(0, 0), (.028, 0), (.030, .036), (.012, .042)], 14), 1., x=.05, y=y, z=zc + .02, walk=False); flowers(R, .82, y, zc - .02, .62, 5.85, 9)
    sg_ = at(-1.18, y, zc + .16, 8); R.add('wood', sg_(box(.30, .025, .10, .004)), 1.1, walk=False); R.node('tex_regra', P0(sg_, 0, .13, .0)); R.add('tex', sg_(sheet(.28, .20, .04).t(rx=-12), 0, .125, 0), 1., two=True, walk=False); R.end()
    # ---- the founder, the balance, a chair with wheels
    bust(R, 2.55, -3.62, 0); scale(R, 4.42, 2.75, -90); wheelchair(R, 4.10, -2.55, -62); label(R, Rt, 'pl_altura', 6.95, 2.12, .40, .26, ground=WHITE)
    # ---- where one waits: the sofa under the window, a lamp, magazines from before the war
    rug(R, -2.95, 2.55, 2.5, 1.7, 0); sofa(R, -3.05, 3.50, 180); side_table(R, -4.38, 3.45, .25, .56); table_lamp(R, -4.38, .56, 3.45, 1.5, .85); armchair(R, -4.05, 1.72 - .55, 62, 'leather', 1.05, .92); R.add('wood', box(.95, .04, .50, .012), 1.2, x=-2.90, y=.40, z=2.35); [R.add('wood', tube([[-2.90 + a * .41, 0, 2.35 + b * .20], [-2.90 + a * .39, .40, 2.35 + b * .18]], .018, 8), 1.1) for a in (-1, 1) for b in (-1, 1)]; pile(R, -3.10, .44, 2.35, 4, seed=3); cup(R, -2.62, .44, 2.40)
    # ---- benefactors: one wall, one lady
    for i, (q, yy, ww, hh) in enumerate(((3.05, 2.22, .52, .66), (3.72, 2.14, .44, .56), (3.68, 2.86, .40, .30), (4.32, 2.30, .50, .62))): picture(R, L, q, yy, ww, hh, ('benfeitora', 'benfeitora', 'paisagem1', 'benfeitora')[i]); R.add('gold', L(box(.20, .035, .006, .002), q, yy - hh / 2 - .13, .012), 1.1, walk=False)
    # ---- galoshes and umbrellas by the door, notices, plants
    hook_rack(R, F, 6.85, 1.86, .80, (('coat', 6.45), ('hat', 7.4), ('coat', 7.42))); [R.add('rubber', at(-1.62 - .20 * i, 0, 3.98, 180 + 6 * (-1) ** i)(M(cushion(.10, .13, .27, 3.).v, cushion(.10, .13, .27, 3.).f), 0, .065, 0), 1., walk=False) for i in range(4)]
    R.add('wood', Rt(box(1.18, .92, .03, .008), 1.72, 1.55, .015), 1.1, walk=False); R.node('tex_mural3', P0(Rt, 1.72, 2.01, .04)); R.add('tex', Rt(sheet(1.10, .84, .06), 1.72, 2.01, .034), 1., walk=False); R.end(); plant(R, 4.35, 3.72, 0, 'palm', 1.05, seed=3, potmat='terracotta'); plant(R, -4.4, -3.65 + .0, 0, 'fern', .95, seed=11, potmat='terracotta'); plant(R, 1.55, 3.80, 0, 'fern', .8, seed=14, potmat='terracotta')
    globe_lamp(R, 0, .9, 3.0, 4.1, .8, 11.); globe_lamp(R, -.3, -2.6, 2.95, 4.1, .55, 8.0); globe_lamp(R, 3.4, .9, 3.05, 4.1, 0); globe_lamp(R, -3.3, .9, 3.05, 4.1, 0); R.moon((.32, -.62, -1), 1.3)
    R.solid(x0, x1, 1.1, zc - .3, zc + .3)
    R.wspot('mural', Rt, 1.72, 2.01, 1.6, 44); R.spot('balanca', [4.42, 1.35, 2.75], [3.10, 1.72, 2.10], [4.42, 1.15, 2.75], 48, [3.2, 2.45]); R.spot('fundador', [2.55, 1.65, -3.62], [2.75, 1.72, -2.05], [2.55, 1.45, -3.62], 44, [2.7, -2.0]); R.wspot('benfeitoras', L, 3.70, 2.30, 2.2, 48); R.spot('sofa', [-3.05, .55, 3.40], [-1.75, 1.66, 1.75], [-3.05, .48, 3.42], 50, [-1.70, 2.95]); R.spot('porta', [0, 1.0, 4.18], [.35, 1.52, 2.75], [0, 1.02, 4.18], 44, [.2, 3.05])
    q = P0(B, 4.75, 1.96, .10); R.spot('sinos', q, [q[0] + .1, 2.0, q[2] + 2.0], q, 34, [-.2, zc + 1.0]); R.spot('visitas', [-.35, y + .03, zc + .08], [-.32, 1.80, zc + .66], [-.35, y + .02, zc + .06], 34, [-.35, zc + 1.0]); enamel(R)
