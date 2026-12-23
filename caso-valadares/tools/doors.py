"""Doors: a real opening with its lining and casing, panelled leaves on hinges, and a glimpse of the next room behind them."""
import numpy as np
from kit import *
from props import *

def gap(q, w=1.06, h=2.25): return (q - w / 2, q + w / 2, 0, h)      # what the wall leaves open for a door at q

def leaf(w, h, glass=False, mat='darkwood', tone=1.):
    """One door leaf, hinged at x = 0 and reaching to x = w. Panelled on both faces."""
    st, t = .105, .046; cols = 2 if w > .85 and not glass else 1; L = []; A = lambda m, tn=1., mt=mat: L.append((mt, m, tn * tone))
    for x in (st / 2, w - st / 2): A(box(st, h, t, .004).t(x), 1.12)
    A(box(w - 2 * st, .21, t - .002, .004).t(w / 2), 1.08); A(box(w - 2 * st, .13, t - .002, .004).t(w / 2, .82), 1.08); A(box(w - 2 * st, .12, t - .002, .004).t(w / 2, h - .12), 1.08); R_ = [(.21, .82), (.95, h - .12)] if glass else [(.21, .82), (.95, 1.62), (1.72, h - .12)]
    if not glass: A(box(w - 2 * st, .10, t - .002, .004).t(w / 2, 1.62), 1.08)
    cw = (w - 2 * st - (cols - 1) * .09) / cols
    if cols == 2: A(box(.09, h - .3, t - .003, .004).t(w / 2, .15), 1.08)
    for i in range(cols):
        cx = st + cw / 2 + i * (cw + .09)
        for a, b in R_:
            if glass and a > .9:
                A(sheet(cw, b - a, .4).t(cx, (a + b) / 2, 0), 1., 'glass'); [A(box(.022, b - a, .026, .003).t(cx + (k - 1) * cw / 3 + cw / 6, a), 1.15) for k in (1, 2)] if cw > .5 else A(box(.022, b - a, .026, .003).t(cx, a), 1.15); n = max(2, round((b - a) / .30)); [A(box(cw, .020, .026, .003).t(cx, a + (b - a) * k / n), 1.15) for k in range(1, n)]
            else: A(box(cw, b - a, .016, .002).t(cx, a), .72); A(box(cw - .055, b - a - .055, .036, .013).t(cx, a + .0275), 1.02); [A(frame(cw - .024, b - a - .024, .012, .010).t(cx, (a + b) / 2, sg * .010, 0 if sg > 0 else 180), 1.3) for sg in (1, -1)]
    for sg in (1, -1):
        K = lambda m, tn=1.: A(m.t(ry=0 if sg > 0 else 180).t(w - .055, 1.0, sg * t / 2), tn / tone, 'gold'); K(box(.042, .20, .006, .003).t(0, -.12), .8); K(lathe([(0, 0), (.022, 0), (.020, .006), (.009, .010), (.009, .030), (.026, .040), (.030, .054), (.022, .068), (0, .072)], 18).t(rx=90)); K(ball(.006, 1).t(0, -.07, .006), .4)
    return L

THEMES = {  # floor, wall, lower wall, light of what lies beyond
    'hall': ('checker', 'paper', 'wood', 'warm'), 'biblioteca': ('parquet', 'damask', 'wood', 'warm'), 'salao': ('parquet', 'gilt', 'boiserie', 'warm'),
    'cozinha': ('tile', 'plaster', 'azulejo', 'warm'), 'jardim': ('terracotta', 'plaster', 'stone', 'cool'), 'quarto': ('planks', 'floral', 'boiserie', 'warm'), 'galeria': ('planks', 'paper', 'wood', 'warm'),
    'jantar': ('parquet', 'damask', 'wood', 'warm'), 'lavabo': ('tile', 'floral', 'azulejo', 'warm'), 'corredor': ('planks', 'paper', 'wood', 'warm'), 'banheiro': ('checker', 'plaster', 'azulejo', 'warm'), 'adega': ('stone', 'brick', 'brick', 'warm')}

def beyond(R, put, q, w, h, to):
    """A short piece of the next room, seen through the open door."""
    fl, up, low, kind = THEMES[to]; W, H, a, b = w / 2 + .20, h + .30, -.24, -2.05; c = np.array([q, H / 2, (a + b) / 2])
    def side(Q, mat, tone=1., size=.16): m = quads([Q], size); m = M(m.v, orient(m.v, m.f, np.tile(c, (len(m.v), 1)) - m.v)); R.add(mat, wl(m), tone)
    o = put(M([[0, 0, 0], [1, 0, 0], [0, 0, 1]], [[0, 1, 2]]), 0, 0, 0).v; ex, ez = o[1] - o[0], o[2] - o[0]; wl = lambda m: M(o[0] + m.v[:, :1] * ex + m.v[:, 1:2] * [0, 1, 0] + m.v[:, 2:] * ez, m.f, m.flat, m.uv)
    x0, x1, d = q - W, q + W, .95
    side([[x0, 0, a], [x1, 0, a], [x1, 0, b], [x0, 0, b]], fl, 1., .12); side([[x0, H, a], [x1, H, a], [x1, H, b], [x0, H, b]], 'plaster', .8, .3)
    for A_, B_ in (((x0, a), (x0, b)), ((x1, a), (x1, b)), ((x0, b), (x1, b))): side([[A_[0], 0, A_[1]], [B_[0], 0, B_[1]], [B_[0], d, B_[1]], [A_[0], d, A_[1]]], low, 1.); side([[A_[0], d, A_[1]], [B_[0], d, B_[1]], [B_[0], H, B_[1]], [A_[0], H, A_[1]]], up, 1.)
    trim = 'boiserie' if low == 'boiserie' else 'wood'; E = lambda m, x=0, y=0, z=0, ry=0, rx=0, rz=0: put(m.t(ry=ry, rx=rx, rz=rz), q + x, y, b + z)
    for y, hh, dd in ((0, .13, .025), (d - .03, .06, .035), (H - .12, .12, .08)): R.add(trim, E(box(2 * W, hh, dd, .006), 0, y, dd / 2), 1.1, walk=False); [R.add(trim, put(box(dd, hh, a - b, .006), x, y, (a + b) / 2), 1.1, walk=False) for x in (x0 + dd / 2, x1 - dd / 2)]
    p = put(M([[0, 0, 0]], [[0, 0, 0]]), q, H - .35, -.95).v[0]; R.light(*p, 1.25 if kind == 'warm' else .8, .12)
    if to == 'biblioteca':
        def P(m, a_=0, b_=0, c_=0, r=0, rx=0, rz=0): return E(m, a_, b_, c_ + .20, r, rx, rz)
        R.add('darkwood', P(box(2 * W - .04, .12, .36, .008)), 1.)
        for i in range(5): y = .12 + i * .42; R.add('darkwood', P(box(2 * W - .04, .03, .34, .004), 0, y), 1.15); books(R, P, 2 * W - .10, .39, .34, y + .03)
        R.add('darkwood', P(box(2 * W, .10, .42, .012), 0, 2.22), 1.25)
    elif to == 'jardim':
        R.add('night', E(sheet(2 * W - .16, H - 1.12, .3), 0, .95 + (H - 1.12) / 2, .012), 1., cast=False); [R.add('iron', E(box(.035, H - 1.1, .035, .004), x, .95, .02), 1.2, walk=False) for x in np.linspace(-W + .08, W - .08, 4)]; [R.add('iron', E(box(2 * W - .14, .03, .035, .004), 0, y, .02), 1.2, walk=False) for y in np.linspace(.95, H - .15, 4)]
        for i, (x, k, kd) in enumerate(((-W + .24, 1.0, 'broad'), (W - .22, .95, 'fern'), (.05, .55, 'broad'))): v = E(M([[0, 0, 0]], [[0, 0, 0]]), x, 0, .28).v[0]; plant(R, v[0], v[2], 0, kd, k, seed=90 + i, potmat='brick')
    elif to == 'salao':
        picture(R, lambda m, qq, y, o_=0.: E(m, qq, y, o_), 0, 1.75, .8, .62, 'natureza')
        for i, (x, y) in enumerate(((-W + .22, 2.02), (W - .24, 1.9), (W - .12, 2.2))): v = E(M([[0, 0, 0]], [[0, 0, 0]]), x, y, .3).v[0]; balloon(R, *v, .95, [.7, 1.4, 1.][i], 1.0)
    elif to == 'cozinha':
        for j, y in enumerate((1.28, 1.70)):
            R.add('wood', E(box(2 * W - .2, .03, .20, .004), 0, y, .11), 1.25, walk=False)
            for i in range(4): x = (i - 1.5) * (2 * W - .4) / 3; R.add('china' if j else 'copper', E(lathe([(0, 0), (.08, .002), (.125, .016), (.128, .018), (.08, .010), (0, .008)], 24), x, y + .16, .035, 0, 80) if j else E(lathe([(0, 0), (.06, 0), (.065, .10), (.070, .105), (.05, .11), (0, .12)], 20), x, y + .03, .11), 1., walk=False)
    else:
        picture(R, lambda m, qq, y, o_=0.: E(m, qq, y, o_), 0, 1.72, .62, .78, 'botanica' if to == 'galeria' else {'salao': 'navio', 'cozinha': 'botanica'}.get(R.name, 'mapa'))
        R.add('darkwood', E(box(2 * W - .30, .05, .32, .01), 0, .74, .18), 1.3, walk=False); [R.add('darkwood', E(lathe([(.014, 0), (.024, .3), (.018, .74)], 9), x, 0, zz), 1., walk=False) for x in (-W + .22, W - .22) for zz in (.07, .29)]
        flowers(R, *E(M([[0, 0, 0]], [[0, 0, 0]]), .12, .79, .18).v[0], k=.7, tone=3.75, seed=5)

def doorway(R, put, q, to, w=1.06, h=2.25, mat='darkwood', glass=False, double=False, shut=False, theme=None, trim=None, spawn=None, key=''):
    """Fills the hole gap(q, w, h). shut: closed for good (front and service doors)."""
    trim = trim or mat; T = .24
    for sg in (1, -1):
        R.add(trim, put(box(.026, h, T, .004), q + sg * (w / 2 - .013), 0, -T / 2), .95); R.add(trim, put(box(.125, h + .04, .036, .008), q + sg * (w / 2 + .050), 0, .016), 1.2); R.add(trim, put(box(.030, h + .03, .052, .010), q + sg * (w / 2 + .098), 0, .022), 1.35); R.add(trim, put(box(.150, .22, .058, .008), q + sg * (w / 2 + .052), 0, .026), 1.25)
        R.add('gold', put(ball(.020, 1), q + sg * (w / 2 + .052), h + .10, .055), .9, walk=False)
    R.add(trim, put(box(w, .026, T, .004), q, h - .026, -T / 2), .95); R.add(trim, put(box(w + .27, .15, .045, .010, s=.045), q, h + .02, .022), 1.2); R.add(trim, put(box(w + .33, .035, .085, .008), q, h + .005, .035), 1.35); R.add(trim, put(box(w + .42, .045, .15, .012), q, h + .17, .060), 1.35); R.add(trim, put(box(w + .34, .03, .10, .008), q, h + .145, .045), 1.2); R.add(trim, put(box(w, .020, T + .02, .006), q, 0, -T / 2), 1.2)
    leaves = []; off = -.075 if shut else -T + .03; lw = (w - .056) / (2 if double else 1); rest = 0 if shut else 64
    for sg in ((1, -1) if double else (1,)):
        hx = q - sg * (w / 2 - .028); c = put(M([[0, 0, 0]], [[0, 0, 0]]), hx, 0, off).v[0]; name = f'porta_{to}{key}_{"ab"[sg < 0]}'
        if not shut: R.node(name, c); leaves.append([name, sg * 34.])
        for mt, m, tn in leaf(lw - .004, h - .045, glass, mat):
            if sg < 0: m = M(m.v * [-1, 1, 1], m.f[:, ::-1], m.flat, m.uv)
            R.add(mt, put(m.t(ry=sg * rest), hx, .022, off), tn, walk=shut, cast=mt != 'glass')
        if not shut: R.end()
    if shut: return
    beyond(R, put, q, w, h, theme or to); p, c = (put(M([[0, 0, z]], [[0, 0, 0]]), q, 0).v[0] for z in (.3, 0)); R.door(to, float(c[0]), float(c[2]), float(np.degrees(np.arctan2(*(p - c)[[0, 2]]))), spawn, leaves)
