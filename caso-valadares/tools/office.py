"""Íris' own office, on the first floor over a bakery in Belo Horizonte. What hangs on its walls depends on what she has solved."""
import numpy as np
from kit import *
from props import *
from doors import doorway, gap
from rooms import room, table_lamp
P0 = lambda f, *p: f(M([[0, 0, 0]], [[0, 0, 0]]), *p).v[0]
def pinned(R, put, node, q, y, w, h, off=.034, rz=0, pin=1.35):
    """A sheet on a cork board that can come and go."""
    R.node(node, P0(put, q, y, off)); R.add('tex', put(sheet(w, h, .1).t(rz=rz), q, y, off), 1., walk=False, cast=False); R.end()
    if pin: R.node('p_' + node.replace('tex_', ''), P0(put, q, y + h / 2 - .02, off)); R.add('balloon', put(ball(.013, 2), q, y + h / 2 - .02, off + .012), pin, walk=False); R.end()
def cork(R, put, q, y, w, h):
    R.add('wood', put(frame(w, h, .055, .035), q, y, .010), 1.3, walk=False); R.node(f'tex_cortica@', P0(put, q, y, .02)) if False else None; m = sheet(w, h, .12); m.uv = None; R.add('straw', put(m, q, y, .020), .78, walk=False)
def telephone(R, P):
    """The body stays; the receiver is a part of its own, so it can jump when the bell rings."""
    R.add('iron', P(cushion(.20, .10, .17, 3), 0, .05, 0), .7, walk=False); R.add('iron', P(lathe([(.03, 0), (.022, .05)], 14), 0, .09, 0), .8, walk=False); R.add('ivory', P(lathe([(0, .004), (.052, .002), (.055, -.004)], 28), 0, .083, .084, 0, 62), 1.1, walk=False); R.many('ink', [P(ball(.0068, 1), np.sin(q) * .038, .0885 + np.cos(q) * .018, .088) for q in np.linspace(.4, 5.7, 10)], walk=False)
    R.node('fone', P0(P, 0, .14, 0)); R.add('iron', P(tube(curve([[-.14, -.012, 0], [-.10, .018, 0], [0, .026, 0], [.10, .018, 0], [.14, -.012, 0]], 18), np.interp(np.linspace(0, 1, 18), [0, .12, .22, .5, .78, .88, 1], [.034, .032, .017, .015, .017, .032, .034]), 14), 0, .14, 0), .75, walk=False); R.end()
    R.add('ink', P(tube(curve([[-.09, .03, -.06], [-.20, .008, -.10], [-.26, .006, -.02], [-.36, .006, -.12]], 24), .005, 6)), 1., walk=False)
def typewriter(R, P):
    R.add('iron', P(box(.34, .06, .32, .012), 0, 0, .02), .9, walk=False); R.add('iron', P(box(.30, .09, .13, .02), 0, .05, -.06), 1., walk=False); R.add('iron', P(tube([[-.20, 0, 0], [.20, 0, 0]], .022, 14), 0, .155, -.09), .6, walk=False); [R.add('metal', P(tube([[sg * .20, 0, 0], [sg * .225, 0, 0]], .028, 12), 0, .155, -.09), 1., walk=False) for sg in (1, -1)]
    R.many('ivory', [P(lathe([(0, .004), (.011, .003), (.011, -.004)], 10), -.13 + i * .029 + j * .008, .068 + j * .013 * -1 + .026, .06 + j * .032) for j in range(4) for i in range(9)], [1.1] * 36, walk=False); R.add('metal', P(tube([[-.2, 0, 0], [-.26, .035, .03]], .005, 6), 0, .165, -.09), 1., walk=False)
    pg = plane(.21, .24, .02); pg.v[:, 1] = .10 * ((pg.v[:, 2] - .12) / .24) ** 2; pg.uv = None; R.add('ivory', P(pg.t(rx=68), 0, .245, -.115), 1.1, two=True, walk=False)
def radio(R, P):
    R.add('wood', P(box(.42, .27, .20, .03)), 1.25, walk=False); R.add('velvet', P(sheet(.20, .17, .04), -.085, .145, .1015), 1.5, walk=False); R.many('gold', [P(box(.003, .17, .006, .001), -.165 + i * .032, .06, .102) for i in range(6)], walk=False); R.add('lamp', P(sheet(.13, .055, .03), .105, .19, .1015), .62, cast=False, walk=False); [R.add('gold', P(lathe([(0, .02), (.017, .018), (.019, 0)], 16).t(rx=90), x, .085, .10), 1., walk=False) for x in (.065, .145)]
def cabinet(R, x, z, ry, n=3, w=.52, h=1.06):
    P = at(x, 0, z, ry); R.add('dye', P(box(w, h, .56, .012)), 3.42); H = (h - .06) / n
    for i in range(n): R.add('dye', P(box(w - .05, H - .035, .02, .006), 0, .04 + i * H, .285), 3.52, walk=False); R.add('metal', P(tube(curve([[-.06, 0, 0], [-.05, 0, .03], [.05, 0, .03], [.06, 0, 0]], 10), .007, 6), 0, .04 + (i + .42) * H, .295), 1.1, walk=False); R.add('ivory', P(box(.11, .045, .006, .001), 0, .04 + (i + .62) * H, .296), 1.1, walk=False)
    return P
def blinds(R, put, q, y, w, h, open_=.55):
    n = int(h * open_ / .052); R.add('ivory', put(box(w + .06, .05, .06, .006), q, y + h - .02, .03), .95, walk=False); R.many('ivory', [put(box(w, .003, .046, .0005).t(rx=34), q, y + h - .05 - i * .052, .035) for i in range(n)], [.92] * n, walk=False); [R.add('cloth', put(tube([[0, 0, 0], [0, -h * open_ - .1 * k, 0]], .003, 4), q + sg * w * .36, y + h, .062), 1., walk=False) for k, sg in enumerate((1, -1))]
def medal(R, node, x, y, z, kind):
    """The little things she keeps on the shelf, one for each kind of merit."""
    P0_ = at(x, y, z, -90); P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P0_(M(m.t(a, b, c, r, rx, rz).v * 1.5, m.f, m.flat, m.uv)); R.node(node, (x, y, z)); L = lambda pr, n=26: lathe(pr, n); A = lambda mt, m, t=1., **k: R.add(mt, m, t, walk=False, **k)
    if kind == 'estrela':
        A('darkwood', P(box(.13, .035, .10, .008)), 1.3); A('gold', P(L([(.022, .035), (.008, .05), (.008, .085), (.02, .095)]))); t = np.arange(11) * np.pi / 5; r = np.where(np.arange(11) % 2, .034, .080); V = np.c_[np.sin(t) * r, np.cos(t) * r + .165, 0 * t]; F = []; v = [[0, .165, .032], [0, .165, -.032], *V[:10]]
        for i in range(10): a, b = 2 + i, 2 + (i + 1) % 10; F += [[0, b, a], [1, a, b]]
        A('gem', P(M(np.array(v), np.array(F), True)), 1.2)
    elif kind == 'santo': saint(R, P, 1.)
    elif kind == 'taca': A('gold', P(L([(0, 0), (.045, 0), (.042, .012), (.012, .03), (.010, .075), (.045, .10), (.062, .16), (.066, .19), (.058, .19), (.04, .11), (0, .10)]))); [A('gold', P(tube(curve([[sg * .058, .17, 0], [sg * .10, .165, 0], [sg * .085, .11, 0], [sg * .045, .105, 0]], 10), .006, 6))) for sg in (1, -1)]
    elif kind == 'lupa': A('darkwood', P(box(.12, .02, .07, .006)), 1.3); A('gold', P(tube(np.c_[np.sin(np.linspace(0, 6.283, 33)) * .055, np.cos(np.linspace(0, 6.283, 33)) * .055 + .145, 0 * np.linspace(0, 1, 33)], .007, 7, caps=False))); A('glass', P(lathe([(0, .002), (.053, .002)], 26).t(rx=90), 0, .145, 0), 1., cast=False); A('darkwood', P(tube([[0, .02, 0], [0, .085, 0]], .010, 8)), 1.5)
    elif kind == 'relogio': A('darkwood', P(box(.13, .15, .07, .012)), 1.4); A('gold', P(frame(.09, .09, .012, .01), 0, .08, .036)); A('ivory', P(sheet(.09, .09, .04), 0, .08, .0365), 1.1); A('ink', P(box(.004, .036, .003, .0005), 0, .08, .039)); A('ink', P(box(.004, .026, .003, .0005).t(rz=-110), 0, .08, .039))
    elif kind == 'gato': A('cat', P(M(ball(.05, 3).v * [1, .8, 1.25], ball(.05, 3).f), 0, .04, 0), 1.); A('cat', P(ball(.034, 3), 0, .105, .035), 1.); [A('cat', P(lathe([(.012, 0), (0, .03)], 6), sg * .018, .128, .032), 1.) for sg in (1, -1)]; [A('eye', P(ball(.005, 1), sg * .012, .110, .066), 1.) for sg in (1, -1)]; A('cat', P(tube(curve([[.03, .02, -.05], [.075, .015, -.02], [.07, .015, .04]], 10), .008, 6)))
    elif kind == 'linha': A('wood', P(L([(0, 0), (.036, 0), (.036, .010), (.02, .014), (.02, .086), (.036, .09), (.036, .10), (0, .10)])), 1.4); A('velvet', P(L([(.020, .016), (.034, .02), (.034, .08), (.020, .084)])), 1.6); A('metal', P(tube([[-.05, .02, .03], [.045, .115, .035]], .0018, 5)), 1.3)
    elif kind == 'vela': A('gold', P(L([(0, 0), (.05, 0), (.052, .01), (.014, .016), (.012, .03), (0, .03)]))); A('ivory', P(L([(0, .03), (.013, .03), (.012, .14), (0, .143)], 14)), 1.1); A('ink', P(tube([[0, .14, 0], [.002, .158, 0]], .0014, 4)))
    R.end()
def saint(R, P, k=1.):
    """A small carved saint, a book in the hand. Hollow, as it turns out."""
    A = lambda mt, m, t=1., **q: R.add(mt, m, t, walk=False, **q); K = lambda m: M(m.v * k, m.f, m.flat, m.uv)
    A('darkwood', P(K(lathe([(0, 0), (.060, 0), (.058, .018), (.046, .026), (.046, .034), (0, .034)], 8))), 1.2); rb = lathe([(.046, .034), (.043, .08), (.034, .14), (.036, .17), (.026, .195), (.012, .205)], 26); a = np.arctan2(rb.v[:, 0], rb.v[:, 2]); rb.v[:, [0, 2]] *= (1 + .06 * np.sin(a * 9 + rb.v[:, 1] * 30))[:, None]; A('wood', P(K(rb)), 1.35); A('gold', P(K(lathe([(.0475, .036), (.0465, .046)], 26))), 1., two=True)
    A('ivory', P(K(ball(.0195, 3)), 0, .222 * k, .004 * k), .86); A('darkwood', P(K(M(ball(.0205, 3).v * [1, .9, 1], ball(.0205, 3).f)), 0, .229 * k, -.003 * k), .8); t = np.linspace(0, 6.283, 25); A('gold', P(K(tube(np.c_[np.sin(t) * .034, np.cos(t) * .034 + .232, 0 * t - .014], .0022, 5, caps=False))), 1.2)
    for sg in (1, -1): A('wood', P(K(tube(curve([[sg * .030, .175, 0], [sg * .042, .140, .014], [sg * .012, .128, .040]], 10), np.linspace(.013, .009, 10), 9))), 1.2)
    A('leather', P(K(box(.034, .044, .012, .002)).t(rx=-20), 0, .108 * k, .044 * k), 1.5)

@room(7.0, 5.4, 3.1)
def escritorio(R):
    W, D = 3.5, 2.7; R.shell('planks', beams=3, ctone=.85); wq = (4.15, 5.75); c = [(-W, -D), (W, -D), (W, D), (-W, D)]; K = dict(dado=.92, dadomat='wood', trim='wood')
    B = R.wall(c[0], c[1], [(a - .55, a + .55, .95, 2.60) for a in wq], mat='brick', dado=0, trim='wood'); Rt = R.wall(c[1], c[2], [], mat='plaster', **K); F = R.wall(c[2], c[3], [gap(2.9)], mat='plaster', **K); L = R.wall(c[3], c[0], [], mat='plaster', **K)
    for a in wq: R.window(B, a, 1.10, .95, 1.65, 2, 3, curtain=None, tone=2.); R.parts[-1]['tone'][:] = 2.; blinds(R, B, a, .95, 1.10, 1.65, .30 if a < 5 else .52)
    rug(R, .1, .55, 2.7, 1.9); doorway(R, F, 2.9, 'rua', glass=True, theme='corredor', mat='wood')
    # the desk: lamp, telephone, typewriter, too many papers
    x, z = 1.45, -1.25; desk(R, x, z, 0, 1.75, .85); P = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: at(x, 0, z)(m, a, b, c, r, rx, rz); y = .775
    banker_lamp(R, x - .62, y, z - .18, 25, 1.35); T = at(x + .60, y, z + .10, -24); telephone(R, T); typewriter(R, at(x - .02, y, z - .10, 176)); g = np.random.default_rng(8)
    for i in range(9): R.add('ivory', box(.21, .0014, .29, .0004), g.uniform(.95, 1.2), x=x + (-.52 if i % 3 else .30) + g.uniform(-.07, .07), y=y + .001 + i * .0016, z=z + .20 + g.uniform(-.05, .05), ry=g.uniform(-28, 28), walk=False)
    for i in range(4): R.add('book', box(.17, .030, .23, .004), .7 + i * .2, x=x + .62, y=y + i * .031, z=z - .26, ry=g.uniform(-9, 9), walk=False)
    R.add('china', lathe([(0, 0), (.030, 0), (.040, .07), (.037, .07), (.026, .006), (0, .006)], 20), 1.1, x=x - .28, y=y + .012, z=z + .27, walk=False); R.add('ink', lathe([(0, 0), (.036, 0)], 18), 1., x=x - .28, y=y + .068, z=z + .27, walk=False)
    chair(R, x + .05, z - .72, 8); R.spot('telefone', P0(T, 0, .08, 0), P0(T, .10, .62, .85), P0(T, 0, .06, 0), 30, [x + .62, z + .80]); R.spot('maquina', [x, y + .1, z - .1], [x + .02, 1.62, z + .72], [x, y + .10, z - .06], 34, [x, z + .80])
    # the wall of the culprits, the map, the board of loose ends
    q = 3.62; cork(R, L, q, 1.62, 2.10, 1.18); R.wspot('culpados', L, q, 1.60, 2.05, 40)
    for i in range(3):
        a = q - .66 + i * .66; R.node(f'tex_vaga{i + 1}', P0(L, a, 1.66, .034)); R.add('tex', L(sheet(.40, .50, .1), a, 1.66, .034), 1., walk=False, cast=False); R.end()
    pinned(R, L, 'tex_preso1', q - .66, 1.66, .42, .52, .040, 3); pinned(R, L, 'tex_manchete1', q - .62, 1.24, .30, .20, .038, -5, 0)
    pinned(R, L, 'tex_preso2', q, 1.66, .42, .52, .040, -2); pinned(R, L, 'tex_manchete2', q + .05, 1.235, .30, .20, .038, 4, 0)
    pinned(R, L, 'tex_preso3', q + .66, 1.66, .42, .52, .040, 2); pinned(R, L, 'tex_manchete3', q + .70, 1.24, .30, .20, .038, -4, 0)
    a = 1.42; R.add('darkwood', L(frame(1.42, 1.26, .06, .035), a, 1.66, .010), 1.35, walk=False); R.node('tex_minas', P0(L, a, 1.66, .02)); R.add('tex', L(sheet(1.42, 1.26, .12), a, 1.66, .022), 1., walk=False); R.end(); R.wspot('mapa', L, a, 1.64, 1.75, 42)
    b = 1.72; cork(R, B, b, 1.66, 1.62, .98); R.wspot('pontas', B, b, 1.64, 1.70, 40); PT = [(-.50, .14, -4), (.02, -.14, 3), (.50, .12, 5)]
    for (dx, dy, rz), n in zip(PT, ('santo', 'bilhetes', 'recorte')): pinned(R, B, 'tex_ponta_' + n, b + dx, 1.66 + dy, .46 if n == 'bilhetes' else .32, .36 if n == 'bilhetes' else .42 if n == 'recorte' else .38, .036, rz)
    for i, (u, v) in enumerate(((0, 1), (1, 2), (0, 2))): p, r = (np.array([b + PT[k][0], 1.66 + PT[k][1] + .17]) for k in (u, v)); t = np.linspace(0, 1, 14)[:, None]; C = p + (r - p) * t; C[:, 1] -= .035 * 4 * (t * (1 - t))[:, 0]; R.node(f'fio{i + 1}', P0(B, *p, .05)); R.add('velvet', B(tube(np.c_[C, np.full(14, .052)], .0038, 6), 0, 0), 2.1, walk=False); R.end()
    for pt, u, yy, pw in ((L, 3.62, 2.44, .85), (L, 1.42, 2.52, .8), (B, b, 2.40, .75)): # a brass lamp over each board
        R.add('gold', pt(tube(curve([[0, -.03, .01], [0, .05, .08], [0, .06, .22], [0, .01, .27]], 12), .009, 7), u, yy), 1., walk=False); R.add('gold', pt(tube([[-.26, 0, 0], [.26, 0, 0]], .034, 14), u, yy, .28), .9, walk=False, cast=False); R.add('lamp', pt(box(.48, .006, .040, .001), u, yy - .036, .28), .9, walk=False, cast=False); [R.light(*P0(pt, u + sg, yy - .10, .50), pw * .5, .10) for sg in (-.38, .38)]
    P = cabinet(R, -2.75, -D + .34, 0); radio(R, lambda m, a=0, b_=0, c_=0, r=0, rx=0, rz=0: P(m, a, b_ + 1.062, c_ + .02, r, rx, rz)); R.spot('radio', [-2.75, 1.2, -D + .42], [-2.55, 1.55, -D + 1.55], [-2.75, 1.18, -D + .34], 30); cabinet(R, -2.20, -D + .34, 0); R.add('dye', box(.30, .24, .36, .01), 6.5, x=-2.20, y=1.062, z=-D + .32, ry=6, walk=False)
    plant(R, -.62, -2.30, 0, 'fern', .95, seed=12)
    # shelf of small victories
    P = at(W - .20, 0, .35, -90); w, h, d = 1.62, 2.16, .30
    for a in (-w / 2, w / 2): R.add('darkwood', P(box(.05, h, d, .008), a, 0, 0), 1.1)
    R.add('darkwood', P(box(w, h, .02, .004), 0, 0, -d / 2 + .012), .65); R.add('darkwood', P(box(w + .10, .06, d + .06, .012), 0, h, .01), 1.3); ys = (.06, .50, .94, 1.36, 1.76)
    for yy in ys: R.add('darkwood', P(box(w - .04, .030, d - .02, .004), 0, yy, 0), 1.2)
    for yy, hh in ((.075, .41), (.515, .41)): books(R, P, w - .10, hh, d, yy + .012)
    top = [('estrela', -.48, 2), ('taca', 0, 2), ('lupa', .48, 2), ('relogio', -.52, 1), ('linha', -.17, 1), ('gato', .18, 1), ('vela', .52, 1)]
    for n, a, k in top: X = P0(P, a, ys[2 + k] + .016, .03); medal(R, 'm_' + n, *X, n)
    X = P0(P, .02, ys[2] + .016, .03); medal(R, 'm_santo', *X, 'santo'); books(R, lambda m, a=0, b_=0, c_=0, r=0, rx=0, rz=0: P(m, a - .50, b_, c_, r, rx, rz), .50, .37, d, ys[2] + .016); R.add('china', P(lathe([(.0, 0), (.035, 0), (.03, .012), (.062, .06), (.066, .09), (.03, .15), (.028, .17), (.04, .185)], 18), .55, ys[2] + .016, .02), .8, walk=False)
    R.spot('estante', P0(P, 0, 1.45, .10), P0(P, 0, 1.52, 1.75), P0(P, 0, 1.40, 0), 42); R.light(*P0(P, 0, 2.45, .70), .55, .08)
    armchair(R, 2.86, -1.72, -52); floor_lamp(R, 3.20, 1.42, .75); side_table(R, 3.16, -.92, .20, .52); R.add('china', lathe([(0, 0), (.03, 0), (.045, .05), (.042, .05), (0, .004)], 20), 1.1, x=3.16, y=.52, z=-.92, walk=False)
    # the sofa bed: a blanket, a pillow, and the shape of someone who works late
    P = at(2.42, 0, D - .46, 180); w = 1.86; R.add('darkwood', P(box(w, .10, .74, .012), 0, .10, 0), 1.05); [R.add('darkwood', P(lathe([(.018, 0), (.030, .10)], 9), a, 0, b), 1.) for a in (-w / 2 + .07, w / 2 - .07) for b in (-.30, .30)]
    [R.add('dye', P(cushion(w / 2 - .10, .19, .62, 4.2, 20), sx * (w / 4 - .05), .29, .05), 3.42) for sx in (-1, 1)]; R.add('dye', P(cushion(w - .10, .50, .20, 4.5, 24), 0, .52, -.27, 0, -8), 3.38); [R.add('dye', P(cushion(.17, .40, .74, 3.6, 18), sx * (w / 2 - .02), .36, 0), 3.36) for sx in (-1, 1)]
    q = plane(.80, .92, .05); u = q.v[:, 2]; q.v[:, 1] = np.where(u > .31, -(u - .31) * 1.7, 0) + .010 * np.sin(q.v[:, 0] * 14 + 1) * np.sin(u * 9); q.v[:, 2] = np.where(u > .31, .335 + .012 * np.sin(q.v[:, 0] * 18), u); q.uv = None; R.add('dye', P(q, -.40, .400, .07), 2.45, two=True, walk=False); [R.add('dye', P(box(.78, .003, .022, .001), -.40, .406, .07 + k), 5.8, walk=False) for k in (-.34, -.28, .14)]
    R.add('cloth', P(cushion(.44, .14, .34, 2.8, 18), .52, .45, .02, 18, 0, -10), 1.25, walk=False); R.spot('sofa', P0(P, 0, .60, .20), P0(P, .35, 1.62, 2.15), P0(P, 0, .42, 0), 42, [2.2, 1.30])
    # the wardrobe and its glass
    P = at(-2.15, 0, D - .31, 180); R.add('darkwood', P(box(1.5, 2.16, .56, .014)), 1.); R.add('darkwood', P(box(1.62, .10, .66, .014), 0, 2.16, 0), 1.35); R.add('darkwood', P(box(1.58, .10, .62, .012)), 1.2)
    for sx in (-.37, .37): R.add('darkwood', P(frame(.56, 1.82, .05, .026), sx, 1.14, .28), 1.4); R.add('gold', P(ball(.018), sx * .16, 1.10, .31), 1.)
    R.add('mirror', P(sheet(.54, 1.78, .3), -.37, 1.14, .283), .8, walk=False); R.spot('guarda_roupa', [-2.15, 1.2, D - .62], [-2.0, 1.45, .55], [-2.15, 1.15, D - .6], 40); R.add('dye', lathe([(.20, 0), (.20, .16), (.185, .17), (0, .17)], 26), 6.6, x=-2.5, y=2.27, z=D - .30, walk=False); R.add('dye', box(.44, .15, .30, .015), 2.4, x=-1.86, y=2.26, z=D - .30, ry=8, walk=False)
    hook_rack(R, F, 4.55, 1.80, .62, (('hat', 7.35), ('coat', 7.45))); picture(R, F, 1.08, 1.75, .62, .46, 'paisagem2')
    # one plain lamp over it all
    R.add('ink', tube([[0, R.h - .18, 0], [0, 2.42, 0]], .006, 6), 1., x=.1, z=.3, cast=False, walk=False); R.add('dye', lathe([(.03, .16), (.06, .13), (.21, .0), (.215, -.005)], 34), 3.40, x=.1, y=2.28, z=.3, two=True, cast=False, walk=False); R.add('lamp', ball(.045, 2), 1.1, x=.1, y=2.30, z=.3, cast=False, walk=False); R.light(.1, 2.24, .3, 1.75, .06, key=True)
    R.light(1.45, 1.6, -2.35, .30, .2, 'moon' if False else 'warm'); R.moon((-.25, -.55, 1), .9)
