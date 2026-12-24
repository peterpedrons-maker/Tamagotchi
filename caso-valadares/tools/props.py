"""Furniture and objects of the Valadares house. Every function places one piece in a Room."""
import numpy as np
from kit import *
rn = np.random.default_rng(23)
def at(x, y, z, ry=0): return lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: m.t(a, b, c, r, rx, rz).t(x, y, z, ry)

def books(R, P, w, h, d, y, lean=.12):
    """A row of books standing on a shelf of width w."""
    x = -w / 2 + .01; B, T, G = [], [], []
    while x < w / 2 - .03:
        t = rn.uniform(.018, .052); hh = h * rn.uniform(.66, .93); dd = d * rn.uniform(.70, .92)
        if rn.random() < .05: x += rn.uniform(.03, .10); continue
        if x + t > w / 2: break
        tone = rn.choice([.45, .7, .95, 1.25, 1.7], p=[.25, .3, .2, .15, .1]); B.append(P(box(t * .96, hh, dd, 0), x + t / 2, y, d / 2 - dd / 2 - .03 + 0 * dd, rz=rn.choice([0, 0, 0, 0, -4]))); T.append(tone)
        for q in ((.80, .012), (.16, .012)) if t > .028 else (): G.append(P(box(t, hh * q[1] * 1.6, .004, .001), x + t / 2, y + hh * q[0], d / 2 - .028))
        x += t
    R.many('book', B, T, walk=False); 
    if G: R.many('gold', G, walk=False)

def bookcase(R, x, z, ry, w=1.6, h=2.9, d=.36, n=6, things=True):
    P = at(x, 0, z, ry)
    for q in (-w / 2, w / 2): R.add('darkwood', P(box(.06, h, d, .008), q, 0, 0), 1.); R.add('darkwood', P(lathe([(.030, .18), (.034, .24), (.022, .30), (.022, h - .42), (.034, h - .34), (.030, h - .28)], 10), q, 0, d / 2 + .004), 1.3)
    R.add('darkwood', P(box(w, h, .03, .004), 0, 0, -d / 2 + .02), .55); R.add('darkwood', P(box(w + .16, .10, d + .10, .014), 0, h, .02), 1.2); R.add('darkwood', P(box(w + .24, .04, d + .16, .01), 0, h + .10, .03), 1.35); R.add('darkwood', P(box(w + .06, .16, d + .04, .01), 0, 0, .01), 1.)
    H = (h - .2) / n
    for i in range(n):
        y = .16 + H * i; R.add('darkwood', P(box(w - .04, .030, d - .03, .004), 0, y, 0), 1.15); g = rn.random()
        if things and i in (2, 4) and g < .55:
            books(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0, P=P: P(m, a - w * .16, b, c, r, rx, rz), w * .58, H - .03, d, y + .03); R.add('china', P(lathe([(.0, 0), (.035, 0), (.03, .012), (.062, .06), (.066, .09), (.03, .15), (.028, .17), (.04, .185)], 18), w * .30, y + .03, .02), .8, walk=False)
        else: books(R, P, w - .10, H - .03, d, y + .03)

def desk(R, x, z, ry, w=1.7, d=.85, h=.77):
    P = at(x, 0, z, ry); R.add('darkwood', P(box(w, .045, d, .014), 0, h - .045, 0), 1.25); R.add('leather', P(box(w - .30, .006, d - .24, .002), 0, h - .002, 0), .9); R.add('gold', P(frame(w - .30, d - .24, .008, .004), 0, h + .002, 0, rx=-90), 1.)
    for sg in (1, -1):
        R.add('darkwood', P(box(.44, h - .12, d - .10, .01), sg * (w / 2 - .27), .07, 0), .95); R.add('darkwood', P(box(.48, .07, d - .06, .012), sg * (w / 2 - .27), 0, 0), 1.1)
        for i in range(3):
            y = .12 + i * .20
            for c, r in ((d / 2 - .05, 0), (-d / 2 + .05, 180)): R.add('darkwood', P(frame(.34, .15, .018, .014), sg * (w / 2 - .27), y + .085, c, r), 1.35); R.add('gold', P(lathe([(.0, .02), (.012, .018), (.012, .008), (.005, .0)], 12).t(rx=90), sg * (w / 2 - .27), y + .085, c + (.004 if r == 0 else -.004), r), 1.)
    R.add('darkwood', P(box(w - .9, .10, d - .16, .008), 0, h - .15, 0), 1.)

def banker_lamp(R, x, y, z, ry, power=1.1):
    P = at(x, y, z, ry); R.add('gold', P(lathe([(0, 0), (.085, 0), (.085, .012), (.06, .022), (.018, .034), (.010, .06), (.010, .30), (.016, .31), (.006, .335)], 24))); n = 24; a = np.linspace(-np.pi * .5, np.pi * .5, n); L = np.linspace(-.13, .13, 14); u, v = np.meshgrid(a, L); V = np.c_[v.ravel(), (np.cos(u) * .062).ravel(), (np.sin(u) * .080).ravel()]; f = grid_f(n, 14); R.add('lamp', P(M(V, orient(V, f, V * [0, 1, 1])), 0, .285, .03, 0, 12), .62, cast=False, two=True, walk=False)
    R.add('gold', P(tube([[-.135, 0, 0], [.135, 0, 0]], .008), 0, .347, .03), 1., walk=False); R.light(*P(M([[0, .27, .05]], [[0, 0, 0]])).v[0], power, .05)

def armchair(R, x, z, ry, mat='leather', tone=1., k=1.):
    P0 = at(x, 0, z, ry); P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P0(m, a * k, b * k, c * k, r, rx, rz); R.add(mat, P(cushion(.62 * k, .20 * k, .66 * k, 5), 0, .36, .04), tone * 1.1); R.add(mat, P(box(.74 * k, .22 * k, .70 * k, .03), 0, .14, 0), tone * .8)
    R.add(mat, P(cushion(.74 * k, .92 * k, .22 * k, 4.5), 0, .74, -.32, 0, -9), tone)
    for sg in (1, -1):
        R.add(mat, P(cushion(.17 * k, .46 * k, .76 * k, 5), sg * .42, .38, .0), tone * .95); R.add(mat, P(tube([[0, 0, -.36 * k], [0, .01, .0], [0, 0, .37 * k]], np.array([.085, .092, .088]) * k, 16), sg * .43, .60, .0), tone * 1.1); R.add(mat, P(cushion(.12 * k, .50 * k, .30 * k, 3.6), sg * .37, .88, -.22, 0, -6), tone)
        for zz in (-.28, .30): R.add('darkwood', P(lathe([(.020, 0), (.028, .05), (.036, .14)], 12), sg * .36, 0, zz), 1.)
        R.many('gold', [P(ball(.0085 * k, 1), sg * (.43 + .07 * np.cos(q)), .60 + .078 * np.sin(q), .377) for q in np.linspace(-.6, 3.7, 11)], walk=False)
    R.many(mat, [P(ball(.013 * k, 1), xx, yy, -.215 - (yy - .74) * .16) for yy in (.66, .80, .94, 1.06) for xx in np.linspace(-.24, .24, 5 if yy in (.66, .94) else 4)], [.5] * 18, walk=False)

def side_table(R, x, z, r=.26, h=.56):
    P = at(x, 0, z); R.add('darkwood', P(lathe([(0, h - .03), (r * .9, h - .03), (r, h - .02), (r, h - .006), (r * .96, h), (0, h)], 32)), 1.25); R.add('darkwood', P(lathe([(.03, .16), (.045, .22), (.024, .30), (.030, .42), (.05, h - .03)], 14)), 1.)
    for i in range(3): a = i * 120; R.add('darkwood', P(tube(curve([[0, .20, .02], [0, .15, .12], [0, .03, .20], [0, .012, .25]], 9), [.022] * 4 + [.018] * 5, 8), 0, 0, 0, a), 1.)

def cup(R, x, y, z, tipped=False, saucer=True, k=1.):
    P = at(x, y, z, 24); c = lathe([(0, .004), (.018, .004), (.019, 0), (.022, .004), (.030, .018), (.038, .040), (.041, .056), (.0395, .056), (.036, .040), (.028, .018), (0, .010)], 32); hd = tube(curve([[.036, .044, 0], [.058, .046, 0], [.060, .026, 0], [.032, .018, 0]], 12), .0032, 8)
    if saucer: R.add('china', P(lathe([(0, 0), (.036, 0), (.038, .003), (.070, .013), (.0705, .015), (.036, .006), (0, .005)], 40)), 1., walk=False); R.add('gold', P(tube(np.c_[np.sin(np.linspace(0, 6.284, 40)) * .068, np.full(40, .0148), np.cos(np.linspace(0, 6.284, 40)) * .068], .0009, 5, caps=False)), 1., walk=False)
    if tipped: R.add('china', P(join(c, hd).t(0, .036, 0, 30, 0, -82), .055, .008, -.004), 1., walk=False); R.add('gold', P(M(*(lambda q: (q.v, q.f))(tube(np.c_[np.sin(np.linspace(0, 6.284, 32)) * .0405, np.full(32, .056), np.cos(np.linspace(0, 6.284, 32)) * .0405], .0009, 5, caps=False))).t(0, .036, 0, 30, 0, -82), .055, .008, -.004), 1., walk=False)
    else: R.add('china', P(join(c, hd), 0, .005, 0), 1., walk=False); R.add('water', P(lathe([(0, .044), (.0372, .044)], 24), 0, .005, 0), .5, walk=False)

def puddle(R, x, y, z, r=.06):
    a = np.linspace(0, 2 * np.pi, 40, endpoint=False); q = r * (1 + .28 * np.sin(a * 3 + 1) + .14 * np.sin(a * 5)); V = np.r_[[[0, .0022, 0]], np.c_[np.sin(a) * q * .92, np.full(40, .002), np.cos(a) * q * .8], np.c_[np.sin(a) * q, np.zeros(40), np.cos(a) * q * .88]]; f = [[0, i + 1, (i + 1) % 40 + 1] for i in range(40)]; f += [t for i in range(40) for t in ([i + 1, i + 41, (i + 1) % 40 + 41], [i + 1, (i + 1) % 40 + 41, (i + 1) % 40 + 1])]; R.add('water', at(x, y, z)(M(V, f)), .8, walk=False)

def grandfather(R, x, z, ry):
    P = at(x, 0, z, ry); W = 'darkwood'; R.add(W, P(box(.56, .42, .34, .014)), 1.); R.add(W, P(frame(.34, .22, .024, .014), 0, .23, .17), 1.35); R.add(W, P(box(.62, .06, .38, .01)), 1.2); R.add(W, P(box(.62, .05, .38, .012), 0, .42, 0), 1.25)
    for sg in (1, -1): R.add(W, P(box(.07, 1.06, .26, .006), sg * .175, .47, 0), 1.); R.add(W, P(lathe([(.014, 0), (.02, .03), (.013, .08), (.013, .92), (.02, .98), (.014, 1.02)], 10), sg * .20, .48, .135), 1.4)
    R.add(W, P(box(.42, 1.06, .02, .003), 0, .47, -.12), .35); R.add(W, P(box(.62, .05, .38, .012), 0, 1.53, 0), 1.25); R.add(W, P(box(.54, .56, .32, .012), 0, 1.58, 0), 1.); R.add(W, P(box(.64, .05, .40, .012), 0, 2.14, 0), 1.3)
    t = np.linspace(-1, 1, 24); top = [(q * .30, .13 * np.cos(q * np.pi * .5) ** .6 + .02 * np.cos(q * 9)) for q in t]; R.add(W, P(extrude([(-.30, 0)] + top + [(.30, 0)], .30), 0, 2.19, 0), 1.15); R.many('gold', [P(ball(.035), q, 2.24 + (.12 if q == 0 else 0), .06) for q in (-.27, 0, .27)])
    R.add('gold', P(lathe([(.225, 0), (.225, .012), (.205, .018), (.200, .010), (.2, 0)], 48).t(rx=90), 0, 1.86, .162), 1.); R.node('tex_mostrador', (0, 0, 0)); R.add('tex', P(sheet(.40, .40, .2), 0, 1.86, .1655), walk=False); R.end()
    c = P(M([[0, 1.36, 0]], [[0, 0, 0]])).v[0]; R.node('pendulo', c); R.add('gold', P(box(.012, .62, .006, .001), 0, .74, .02), 1., walk=False); R.add('gold', P(lathe([(0, .012), (.05, .010), (.066, .002), (.066, -.002), (0, -.008)], 36).t(rx=90), 0, .72, .028), 1.15, walk=False); R.end()
    for q in (-.085, .085): R.add('gold', P(lathe([(0, 0), (.026, 0), (.026, .20), (0, .20)], 16), q, .92, -.03), .8, walk=False); R.add('metal', P(tube([[q, 1.12, -.03], [q, 1.52, -.03]], .003, 5)), 1., walk=False)
    h = P(M([[-.145, 0, .13]], [[0, 0, 0]])).v[0]; R.node('relogio_porta', h); R.add(W, P(frame(.25, .98, .028, .020), 0, 1.0, .13), 1.35, walk=False); R.add('glass', P(sheet(.25, .98, .4), 0, 1.0, .136), 1., cast=False, two=True, walk=False); R.add('gold', P(ball(.011), .135, 1.02, .152), walk=False); R.end()

def picture(R, put, q, y, w, h, tex=None, node=None, tone=1., t=.07, hinge=0):
    c = put(M([[0, 0, 0]], [[0, 0, 0]]), q + hinge * (w / 2 + t), y, 0).v[0]
    if node: R.node(node, c)
    R.add('gold', put(frame(w, h, t, .045), q, y, .012), .95, walk=False); keep = R.cur; R.node(('tex_' if tex else 'x_') + (tex or 'x') + (('@' + node) if node else ''), c) if tex else None; R.add('tex' if tex else 'velvet', put(sheet(w, h, .12), q, y, .028), tone, walk=False); R.cur = keep; R.end()

def fireplace(R, x, z, ry, w=1.7, power=2.0):
    P = at(x, 0, z, ry); S = 'stone'
    for sg in (1, -1): R.add(S, P(box(.24, 1.06, .34, .016), sg * (w / 2 - .12), 0, .17), 1.15); R.add(S, P(frame(.11, .74, .022, .014), sg * (w / 2 - .12), .56, .34), 1.3); R.add(S, P(box(.30, .14, .40, .014), sg * (w / 2 - .12), 0, .20), 1.2); R.add(S, P(lathe([(.05, 0), (.075, .02), (.07, .06), (.05, .08)], 16), sg * (w / 2 - .12), 1.02, .22), 1.3)
    R.add(S, P(box(w, .26, .34, .014), 0, .94, .17), 1.1); R.add(S, P(box(w + .24, .07, .48, .018), 0, 1.20, .22), 1.35); R.add(S, P(box(w + .12, .05, .42, .014), 0, 1.15, .19), 1.2); a = np.linspace(-1, 1, 20); R.add(S, P(extrude([(-.42, 0)] + [(q * .42, .11 * np.sin(np.pi * (q + 1) / 2) ** .7) for q in a] + [(.42, 0)], .03), 0, 1.0, .35), 1.35)
    R.add('brick', P(box(w - .48, .92, .03, .002), 0, .02, .02), .5)
    for sg in (1, -1): R.add('brick', P(box(.03, .92, .32, .002), sg * (w / 2 - .25), .02, .17), .6)
    R.add('stone', P(box(w + .30, .06, .60, .014), 0, 0, .50), .9); R.add('iron', P(box(w - .5, .03, .30, .004), 0, .05, .17), .8)
    for i, (xx, yy, zz, r, l) in enumerate([(-.10, .16, .12, 82, .62), (.12, .17, .22, 97, .56), (.0, .27, .17, 74, .50)]): R.add('darkwood', P(tube([[0, 0, -l / 2], [0, .015, 0], [0, 0, l / 2]], [.048, .055, .046], 10), xx, yy, zz, r), .8, walk=False)
    for sg in (1, -1): R.add('gold', P(lathe([(.03, 0), (.015, .05), (.014, .26), (.03, .29), (.012, .33), (.022, .37), (0, .40)], 14), sg * .36, .06, .38), 1.)
    R.node('fx', (0, 0, 0))
    for i in range(9): h = rn.uniform(.20, .40); R.add('flame', P(lathe([(.012, 0), (.045, h * .22), (.034, h * .55), (.012, h * .85), (0, h)], 9), rn.uniform(-.24, .24), .20, .17 + rn.uniform(-.06, .06), 0, rn.uniform(-8, 8), rn.uniform(-12, 12)), rn.uniform(.75, 1.1), cast=False, walk=False)
    R.end(); R.light(*P(M([[0, .42, .42]], [[0, 0, 0]])).v[0], power, .12)

def candlestick(R, x, y, z, h=.24, power=.16):
    P = at(x, y, z); R.add('gold', P(lathe([(0, 0), (.05, 0), (.05, .01), (.02, .025), (.010, .05), (.018, h * .4), (.009, h * .5), (.012, h - .03), (.028, h - .01), (.028, h), (0, h)], 18)), walk=False); R.add('ivory', P(lathe([(0, 0), (.011, 0), (.0105, .12), (0, .122)], 12), 0, h, 0), 1.1, walk=False); R.node('fx', (0, 0, 0)); R.add('flame', P(lathe([(.001, 0), (.0075, .012), (.004, .028), (0, .042)], 9), 0, h + .126, 0), 1.1, cast=False, walk=False); R.end()
    if power: R.light(*(np.array([x, y + h + .16, z])), power, .02)

def chandelier(R, x, z, y=2.5, n=8, r=.52, power=3.2, crystal=True):
    P = at(x, y, z); R.add('gold', P(tube([[0, .12, 0], [0, R.h - y, 0]], .010, 8))); R.add('gold', P(lathe([(0, -.16), (.03, -.14), (.05, -.10), (.02, -.05), (.07, .0), (.075, .03), (.02, .08), (.03, .14), (0, .17)], 20))); R.add('gold', P(lathe([(0, 0), (.09, 0), (.06, .04), (.012, .06)], 20), 0, R.h - y - .06, 0)); D = []
    for i in range(n):
        a = 360 * i / n; R.add('gold', P(tube(curve([[0, .0, .05], [0, -.12, r * .45], [0, -.06, r * .9], [0, .05, r]], 14), .009, 7), 0, 0, 0, a)); q = np.radians(a); X, Z = np.sin(q) * r, np.cos(q) * r; R.add('gold', P(lathe([(0, 0), (.035, .005), (.04, .016), (.013, .018)], 14), X, .05, Z)); R.add('ivory', P(lathe([(0, 0), (.011, 0), (.011, .09), (0, .092)], 9), X, .066, Z), 1.2); R.node('fx', (0, 0, 0)); R.add('flame', P(lathe([(.002, 0), (.013, .02), (.007, .045), (0, .066)], 9), X, .16, Z), 1.1, cast=False); R.end()
        if crystal:
            for j in range(5): t = (j + .5) / 5; b = np.radians(a + 360 / n * t); rr = r * (1 - .10 * np.sin(np.pi * t)); D.append(P(lathe([(0, 0), (.010, .013), (0, .034)], 5), np.sin(b) * rr, .02 - .10 * np.sin(np.pi * t), np.cos(b) * rr))
            D.append(P(lathe([(0, 0), (.013, .020), (0, .055)], 6), X, -.03, Z))
    if D: R.many('gem', D, [.8] * len(D), cast=False)
    R.light(x, y + .12, z, power, .32, key=True)

def rug(R, x, z, w, d, ry=0, mat='rug', y=.012):
    m = plane(w, d, .07).t(x, y, z, ry); R.add(mat, m, 1., walk=False); e = []
    for sg in (1, -1) if mat != 'round' else ():
        for q in np.linspace(-w / 2 + .01, w / 2 - .01, int(w / .035)): e.append(plane(.010, .06, .2).t(q + rn.normal(0, .003), .006, sg * (d / 2 + .03), rn.normal(0, 6)).t(x, 0, z, ry))
    if e: R.many('ivory', e, walk=False)

def globe(R, x, z):
    P = at(x, 0, z); R.add('darkwood', P(lathe([(.02, .28), (.035, .36), (.018, .44), (.03, .52)], 12)), 1.)
    for i in range(3): R.add('darkwood', P(tube(curve([[0, .34, .02], [0, .24, .15], [0, .04, .22]], 9), .018, 8), 0, 0, 0, 120 * i), 1.)
    a = np.linspace(-2.2, 1.0, 30); R.add('gold', P(tube(np.c_[np.sin(a) * .27, .82 + np.cos(a) * .27, 0 * a], .010, 8), rz=0)); R.node('globo', (x, .82, z)); b = lathe([(np.sin(t) * .235, -np.cos(t) * .235) for t in np.linspace(.001, np.pi - .001, 24)], 40); b.uv = np.c_[np.arctan2(b.v[:, 0], b.v[:, 2]) / 6.2832 + .5, b.v[:, 1] / .47 + .5]; R.add('rug', P(b, 0, .82, 0, 0, 0, -20), 7.); R.end()

def plant(R, x, z, y=0, kind='fern', k=1., pot=True, seed=0, potmat='china'):
    g = np.random.default_rng(seed + 5); P = at(x, y, z); H = .30 * k if pot else 0
    if pot:
        pm, sm = lathe([(0, 0), (.10, 0), (.115, .02), (.15, .22), (.17, .27), (.17, .30), (.145, .30), (.14, .26), (0, .26)], 26), lathe([(0, .012), (.10, .008), (.143, 0)], 18); R.add(potmat, P(M(pm.v * k, pm.f)), .9); R.add('soil', P(M(sm.v * k, sm.f), 0, .262 * k, 0), 1., walk=False)
    L, T = [], []
    if kind == 'fern':
        for i in range(24):
            a = i * 137.5; l = k * g.uniform(.42, .68); t = np.linspace(0, 1, 12); lift = g.uniform(.6, 1.35); c = np.c_[0 * t, l * (lift * t - .95 * t * t), l * t]
            for j in range(1, 12):
                s = k * .085 * np.sin(np.pi * (t[j] * .9 + .06)) ** .8
                for sg in (1, -1): L.append(P(blade(s, s * .20, .5, .1, 3).t(ry=sg * 72).t(*c[j]), 0, H, 0, a)); T.append(.75 + .5 * t[j] + g.uniform(-.1, .1))
            L.append(P(tube(c, .0035 * k, 4), 0, H, 0, a)); T.append(.7)
    elif kind == 'palm':
        for i in range(9):
            a = i * 137.5; l = k * g.uniform(.8, 1.15); t = np.linspace(0, 1, 15); lift = 1.5 - i * .10; c = np.c_[0 * t, .25 * k + l * (lift * t - 1.05 * t * t), l * t * .9]; L.append(P(tube(c, np.linspace(.010, .003, 15) * k, 5), 0, H, 0, a)); T.append(.8)
            for j in range(3, 15):
                s = k * .30 * np.sin(np.pi * (t[j] * .75 + .18))
                for sg in (1, -1): L.append(P(blade(s, s * .075, .7, .25, 5).t(ry=sg * (62 - 30 * t[j])).t(*c[j]), 0, H, 0, a)); T.append(.7 + .5 * t[j])
    elif kind == 'broad':
        for i in range(13): a = i * 137.5; h = k * g.uniform(.25, .75); l = k * g.uniform(.26, .40); L.append(P(tube(curve([[0, 0, 0], [0, h * .6, .04 * k], [0, h, .12 * k]], 7), .007 * k, 5), 0, H, 0, a)); T.append(.7); L.append(P(blade(l, l * .34, .75, .5, 9).t(0, h, .12 * k), 0, H, 0, a)); T.append(g.uniform(.8, 1.3))
    elif kind == 'orchid':
        for i in range(5): L.append(P(blade(.20 * k, .035 * k, .7, .5, 6), 0, H, 0, i * 75 + 20)); T.append(.8)
        F = []
        for q in range(2):
            s = curve([[0, 0, 0], [.02 * (1 - 2 * q), .20, .01], [.07 * (1 - 2 * q), .38, .04], [.17 * (1 - 2 * q), .43, .09]], 14) * k; L.append(P(tube(s, .0035 * k, 5), 0, H, 0, 30 * q)); T.append(.7)
            for j in (6, 8, 10, 12, 13):
                for e in range(5): F.append(P(blade(.045 * k, .020 * k, .25, .0, 6, .1).t(ry=0, rx=0).t(rx=-90 + 0).t(rz=72 * e).t(*(s[j] + [0, 0, .012])), 0, H, 0, 30 * q))
                F.append(P(ball(.008 * k, 1).t(*(s[j] + [0, 0, .020])), 0, H, 0, 30 * q))
        R.many('petal', F, [1.1] * len(F), walk=False, two=True)
    R.many('leaf', L, T, two=True, walk=kind == 'palm' and False)

def chair(R, x, z, ry, mat='velvet'):
    P = at(x, 0, z, ry); W = 'darkwood'
    for sx in (1, -1): R.add(W, P(lathe([(.012, 0), (.018, .08), (.014, .2), (.021, .42)], 10), sx * .19, 0, .19), 1.); R.add(W, P(tube(curve([[sx * .19, 0, -.22], [sx * .19, .44, -.19], [sx * .175, .98, -.28]], 10), .016, 8)), 1.)
    R.add(W, P(box(.44, .05, .44, .01), 0, .42, 0), 1.1); R.add(mat, P(cushion(.42, .09, .42, 4, 14), 0, .485, 0), 1.1); a = np.linspace(-1, 1, 12); R.add(W, P(tube(np.c_[a * .19, .98 + .05 * np.cos(a * 1.57), -.28 - .02 * np.cos(a * 1.57)], .018, 8)), 1.1); R.add(mat, P(cushion(.27, .32, .035, 3, 12), 0, .80, -.245, 0, -7), .95)

def round_table(R, x, z, r=.62, h=.76, cloth=True):
    P = at(x, 0, z)
    if cloth:
        n = 72; a = np.linspace(0, 2 * np.pi, n, endpoint=False); rows = [(0.001, h)] + [(r * q, h) for q in (.35, .7, .97)] + [(r + .008, h - .012)] + [(r + .02 + .05 * t, h - .02 - t * (h - .10)) for t in np.linspace(.08, 1, 9)]; V = np.concatenate([np.c_[np.sin(a) * (q + max(0, (h - y) - .03) * .06 * np.sin(a * 9)), np.full(n, y), np.cos(a) * (q + max(0, (h - y) - .03) * .06 * np.sin(a * 9))] for q, y in rows]); f = grid_f(n, len(rows), True); R.add('cloth', P(M(V, orient(V, f, V - [0, h - .3, 0]))), 1.1, two=True)
    else: R.add('wood', P(lathe([(0, h - .04), (r, h - .04), (r + .01, h - .02), (r, h), (0, h)], 40)), 1.2); R.add('wood', P(lathe([(.18, 0), (.16, .04), (.06, .10), (.05, .5), (.10, h - .04)], 18)), 1.)

def flute(R, x, y, z, fill=True, tone=1.):
    P = at(x, y, z); R.add('glass', P(lathe([(0, 0), (.030, 0), (.028, .003), (.004, .008), (.0035, .085), (.014, .105), (.023, .150), (.022, .205), (.0205, .205), (.0215, .150), (.012, .107), (0, .100)], 18)), 1.1 * tone, cast=False, walk=False)
    if fill: R.add('lamp', P(lathe([(0, .102), (.012, .108), (.0205, .148), (.0207, .180), (0, .180)], 14)), .55, cast=False, walk=False)

def bottle(R, x, y, z, h=.31, tone=1.): P = at(x, y, z, rn.uniform(0, 360)); R.add('bottle', P(lathe([(0, 0), (.040, 0), (.042, .01), (.042, h * .55), (.030, h * .68), (.014, h * .80), (.014, h * .96), (.017, h * .965), (.017, h), (0, h)], 22)), tone, walk=False); R.add('ivory', P(lathe([(.0424, h * .16), (.0428, h * .162), (.0428, h * .44), (.0424, h * .442)], 22, .5)), 1., walk=False); R.add('gold', P(lathe([(.0148, h * .78), (.0152, h * .79), (.0182, h * .96), (.0182, h * 1.004), (0, h * 1.006)], 18)), .8, walk=False)

def cat(R, x, z, ry, y=0):
    """A sitting black cat, sculpted from blended ellipsoids."""
    from skimage.measure import marching_cubes
    E = [((0, .115, -.02), (.080, .115, .100), 0), ((0, .200, .020), (.058, .095, .062), 0), ((0, .075, -.075), (.095, .075, .085), 0), ((0, .310, .050), (.052, .046, .052), 0), ((0, .296, .088), (.026, .020, .022), 0), ((.045, .045, .010), (.034, .042, .075), 0), ((-.045, .045, .010), (.034, .042, .075), 0), ((.028, .095, .066), (.018, .100, .020), 0), ((-.028, .095, .066), (.018, .100, .020), 0), ((.029, .012, .088), (.020, .013, .030), 0), ((-.029, .012, .088), (.020, .013, .030), 0), ((0, .262, .036), (.040, .050, .040), 0)]
    h = .0055; G = np.stack(np.meshgrid(np.arange(-.13, .13, h), np.arange(-.01, .42, h), np.arange(-.19, .15, h), indexing='ij'), -1); sd = None
    for c, r, _ in E: q = (G - c) / r; d = (np.linalg.norm(q, axis=-1) - 1) * min(r); k = .022; sd = d if sd is None else (lambda t: d * t + sd * (1 - t) - k * t * (1 - t))(np.clip(.5 + .5 * (sd - d) / k, 0, 1))
    for sg in (1, -1): p = G - [sg * .032, .345, .045]; ear = np.maximum(np.abs(p[..., 0] - sg * p[..., 1] * .15) * 1.0 + p[..., 1] * .42 - .021, np.maximum(np.abs(p[..., 2]) - .010, -p[..., 1] - .01)); sd = np.minimum(sd, ear)
    v, f, _, _ = marching_cubes(gaussian_filter(sd, .7), 0, spacing=(h, h, h)); v += [-.13, -.01, -.19]; m = M(v, orient(v, f, v - [0, .14, 0])); P = at(x, y, z, ry); R.add('cat', P(m), 1.); R.node('rabo', P(M([[.0, .03, -.13]], [[0, 0, 0]])).v[0]); R.add('cat', P(tube(curve([[0, .03, -.12], [.07, .022, -.17], [.15, .020, -.10], [.165, .022, .02], [.12, .030, .09]], 26), np.linspace(.021, .012, 26), 10)), 1.1); R.end()
    for sg in (1, -1):
        R.add('eye', P(ball(.0125, 2).t(sg * .021, .318, .0905)), 1., walk=False); R.add('ink', P(ball(.0125, 1).t(k=1), k=1) if False else P(M(ball(1., 1).v * [.0030, .0092, .003], ball(1., 1).f), sg * .0215, .318, .1025), 1., walk=False)
        for q in (-1, 0, 1): R.add('ivory', P(tube([[sg * .012, .296, .106], [sg * .055, .300 + q * .010, .108], [sg * .085, .296 + q * .020, .100]], .0007, 4)), 1.2, walk=False)
    R.add('petal', P(ball(.005, 1), 0, .305, .1095), .9, walk=False)

def teapot(R, x, y, z, ry=0, k=1., mat='china'):
    P0 = at(x, y, z, ry); P = lambda m, *a, **q: P0(M(m.t(*a, **q).v * k, m.f, m.flat)); R.add(mat, P(lathe([(0, 0), (.045, 0), (.05, .008), (.080, .045), (.088, .080), (.072, .118), (.040, .135), (.040, .139), (0, .139)], 32)), 1., walk=False); R.add(mat, P(lathe([(.041, .138), (.043, .142), (.030, .156), (.008, .162), (.006, .170), (.013, .178), (.009, .190), (0, .192)], 24)), 1., walk=False); R.add(mat, P(tube(curve([[.075, .050, 0], [.115, .065, 0], [.130, .105, 0], [.155, .128, 0]], 14), np.linspace(.019, .009, 14), 12)), 1., walk=False); R.add(mat, P(tube(curve([[-.066, .115, 0], [-.125, .125, 0], [-.135, .075, 0], [-.080, .040, 0]], 16), .0075, 9)), 1., walk=False); a = np.linspace(0, 6.284, 40)
    for yy, rr in ((.045, .0806), (.118, .0726)): R.add('gold', P(tube(np.c_[np.sin(a) * rr, np.full(40, yy), np.cos(a) * rr], .0012, 5, caps=False)), 1., walk=False)

def bunting(R, a, b, sag=.4, n=11):
    a, b = np.array(a, float), np.array(b, float); t = np.linspace(0, 1, 30); L = a + (b - a) * t[:, None]; L[:, 1] -= sag * 4 * t * (1 - t); R.add('ivory', tube(L, .005, 5), 1., cast=False); F, T = [], []; ry = np.degrees(np.arctan2(-(b - a)[2], (b - a)[0]))
    for i in range(n): u = (i + .5) / n; p = a + (b - a) * u; p[1] -= sag * 4 * u * (1 - u); F.append(M([[-.10, 0, 0], [.10, 0, 0], [0, -.24, .01]], [[0, 2, 1]]).t(*p, ry)); T.append([.7, 1.5][i % 2])
    R.many('balloon', F, T, two=True, cast=False)

def balloon(R, x, y, z, k=1., tone=1., string=.9):
    P = at(x, y, z); R.add('balloon', P(M(lathe([(0, -.15), (.012, -.145), (.008, -.135), (.07, -.09), (.115, .0), (.108, .07), (.07, .125), (0, .148)], 20).v * k, lathe([(0, -.15), (.012, -.145), (.008, -.135), (.07, -.09), (.115, .0), (.108, .07), (.07, .125), (0, .148)], 20).f)), tone, walk=False); R.add('ivory', P(tube(curve([[0, -.15 * k, 0], [.02, -.15 - string * .5, .02], [-.01, -.15 - string, 0]], 10), .0016, 4)), .9, cast=False, walk=False)

# ---------- things that make the rooms feel lived in. dye(palette, lightness): palettes 0 blue 1 orange 2 wine 3 green 4 gold 5 ivory 6 camel 7 charcoal ----------
def dye(p, l=.6): return p + min(.95, max(.06, l))
def flowers(R, x, y, z, k=1., tone=2.7, seed=0, vase='china', n=24):
    """A vase with a full bouquet; every bloom has an open outer ring and a cupped heart."""
    g = np.random.default_rng(seed); P = at(x, y, z); body = curve([(.050, 0, 0), (.064, .03, 0), (.094, .10, 0), (.086, .17, 0), (.046, .235, 0), (.058, .268, 0)], 20)[:, :2]; m = lathe([(0, 0), (.046, 0)] + [tuple(q) for q in body] + [(.050, .268), (.040, .23), (0, .20)], 30); R.add(vase, P(M(m.v * k, m.f)), 1., walk=False); F, T, L = [], [], []; n = int(n * .8)
    for i in range(n):
        a, e = i * 2.39996 + g.uniform(-.2, .2), np.sqrt((i + .5) / n); c = k * np.array([np.sin(a) * e * .185, .315 + .185 * (1 - e * e) + g.uniform(-.012, .012), np.cos(a) * e * .185]); s = k * g.uniform(.050, .066); L.append(P(tube(curve([[0, .22 * k, 0], c * [.5, .92, .5], c], 5), .0026 * k, 4))); t = int(tone) + np.clip(tone % 1 + g.uniform(-.16, .14), .08, .93); tilt = 52 * e; B = lambda m: P(m.t(rx=tilt).t(ry=np.degrees(a)), *c)
        for q in range(6): F.append(B(blade(s, s * .36, .30, .42, 5, .2).t(ry=q * 60))); T.append(t)
        for q in range(4): F.append(B(blade(s * .62, s * .27, .2, 1.1, 4, .3).t(ry=q * 90 + 20))); T.append(int(tone) + min(.94, t % 1 + .16))
        F.append(B(ball(s * .17, 1).t(0, s * .20, 0))); T.append(4.75)
    for i in range(16): L.append(P(blade(.17 * k, .030 * k, .8, .75, 6), 0, .25 * k, 0, i * 22.5 + g.uniform(-9, 9)))
    R.many('dye', F, T, two=True, walk=False); R.many('leaf', L, two=True, walk=False)

def floor_lamp(R, x, z, power=.9, tone=.62):
    P = at(x, 0, z); R.add('gold', P(lathe([(0, 0), (.15, 0), (.145, .018), (.05, .035), (.016, .06), (.012, .70), (.024, .73), (.012, .76), (.010, 1.42), (0, 1.43)], 22)), .9); n = 40; a = np.linspace(0, 2 * np.pi, n, endpoint=False); s = lathe([(.24, 0), (.20, .13), (.11, .25), (.075, .27)], n); s.v[:, [0, 2]] *= (1 + .035 * np.abs(np.sin(np.arctan2(s.v[:, 0], s.v[:, 2]) * 5)))[:, None]; R.add('lamp', P(s, 0, 1.36, 0), tone, cast=False, two=True, walk=False)
    R.many('gold', [P(tube([[np.sin(q) * .245, 1.36, np.cos(q) * .245], [np.sin(q) * .245, 1.315, np.cos(q) * .245]], .0028, 4)) for q in np.linspace(0, 6.283, 34, endpoint=False)], walk=False, cast=False); R.light(x, 1.42, z, power, .08)

def hook_rack(R, put, q, y=1.75, w=.9, things=(('coat', 7.45), ('coat', 6.55), ('hat', 7.35))):
    R.add('darkwood', put(box(w, .11, .025, .006), q, y, .012), 1.25, walk=False); n = len(things)
    for i, (kd, t) in enumerate(things):
        x = q + (i - (n - 1) / 2) * w / n; R.add('gold', put(tube(curve([[0, 0, .02], [0, -.02, .08], [0, .03, .10]], 8), .007, 6), x, y + .05), 1., walk=False)
        if kd == 'none': continue
        if kd == 'hat': R.add('dye', put(M(lathe([(.165, 0), (.168, .006), (.095, .014), (.092, .085), (.07, .115), (0, .10)], 28).v * [1, 1, .85], lathe([(.165, 0), (.168, .006), (.095, .014), (.092, .085), (.07, .115), (0, .10)], 28).f).t(rx=72), x, y + .06, .10), t, two=True, walk=False); continue
        nu, nv = 30, 18; u, v = np.meshgrid(np.linspace(0, 2 * np.pi, nu, endpoint=False), np.linspace(0, 1, nv)); wd = (.035 + .115 * sstep(0, .14, v) + .03 * v) * (.75 if kd == 'apron' else 1); L = .62 if kd == 'apron' else .98; V = np.c_[(np.sin(u) * wd).ravel(), (-v * L).ravel(), (.10 + np.cos(u) * (.03 + .035 * sstep(0, .2, v)) * (1 + .22 * np.sin(u * 5 + v * 2))).ravel()]; R.add('dye', put(M(V, orient(V, grid_f(nu, nv, True), V - [0, 0, .10] * np.ones((len(V), 1)) - np.c_[0 * V[:, 0], V[:, 1], 0 * V[:, 0]])), x, y + .035), t, two=True, walk=False)
        if kd == 'coat': [R.add('dye', put(tube(curve([[sg * .105, -.10, .11], [sg * .165, -.24, .115], [sg * .175, -.45, .12], [sg * .160, -.64, .13]], 12), np.linspace(.048, .038, 12), 12), x, y + .035), t - .06, walk=False) for sg in (1, -1)]; [R.add('dye', put(blade(.24, .045, 0, 0, 5, .1).t(rx=90).t(rz=sg * 12), x + sg * .035, y - .02, .185), t + .06, two=True, walk=False) for sg in (1, -1)]; t != 5.80 and R.many('gold', [put(ball(.010, 1), x + .012, y - .34 - j * .13, .195) for j in range(4)], walk=False)

def jar(R, x, y, z, h=.16, r=.05, tone=5.8, lid=6.4): P = at(x, y, z); R.add('dye', P(lathe([(0, 0), (r, 0), (r * 1.05, .01), (r * 1.05, h * .74), (r * .8, h * .86), (0, h * .86)], 22)), tone, walk=False); R.add('dye', P(lathe([(r * .86, h * .84), (r * .88, h * .86), (r * .88, h * .98), (0, h)], 20)), lid, walk=False)

def pile(R, x, y, z, n=4, seed=0, k=1.):
    g = np.random.default_rng(seed + 40)
    for i in range(n): w = k * g.uniform(.17, .25); R.add('book', box(w, .036, w * .72, .004), g.choice([.6, .9, 1.3, 1.6]), x=x + g.normal(0, .008), y=y + i * .037, z=z + g.normal(0, .008), ry=g.uniform(-24, 24), walk=False)

def ivy(R, put, q0, q1, y0, y1, n=130, seed=0, off=.05):
    """Climbing plant with a trellis of its own stems."""
    g = np.random.default_rng(seed); L, T = [], []
    for s in range(max(3, int((q1 - q0) / .28))):
        x = g.uniform(q0, q1); t = np.linspace(0, 1, 26); pth = np.c_[x + .16 * np.sin(t * 7 + s) * t, y0 + (y1 - y0) * g.uniform(.6, 1.) * t, off * .5 + 0 * t]; L.append(tube(pth, np.linspace(.010, .003, 26), 5)); T.append(.6)
        for j in range(3, 26):
            for _ in range(2): z = g.uniform(.06, .105); L.append(blade(z, z * .46, .35, .1, 4).t(rx=g.uniform(35, 80), rz=g.uniform(-70, 70)).t(pth[j, 0] + g.normal(0, .05), pth[j, 1] + g.normal(0, .03), off + g.uniform(0, .05))); T.append(g.uniform(.65, 1.35))
    R.many('leaf', [put(m, 0, 0) for m in L], T, two=True, walk=False, cast=False)
def beam(R, q, y, w, h, z, d, L=3.2, tone=1.):
    """Moonlight falling from a window at (q, y): three slanted veils along direction d."""
    d = np.array(d, float); d /= np.linalg.norm(d)
    for k in (-.32, 0, .32): a = np.array([[q + k * w - .10 * w, y + h, z], [q + k * w + .10 * w, y, z]]); V = np.array([a[0], a[0] + d * L, a[1] + d * L, a[1]]); R.add('beam', M(V, [[0, 1, 2], [0, 2, 3]], False, np.array([[0, 0], [1, 0], [1, 1], [0, 1.]])), tone, cast=False, two=True, walk=False, tess=None)
