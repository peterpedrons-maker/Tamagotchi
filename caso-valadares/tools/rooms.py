"""The seven sets of A Estrela de Minas."""
import numpy as np
from kit import *
from props import *
from doors import doorway, gap, leaf
ROOMS = {}
def room(w, d, h):
    def wrap(f):
        def make(): R = Room(f.__name__, w, d, h); f(R); return R
        ROOMS[f.__name__] = make; return f
    return wrap
def pilaster(R, put, q, h, w=.26, mat='boiserie'):
    R.add(mat, put(box(w, h - .50, .05, .008), q, .16, .022), 1.08); R.add(mat, put(box(w - .10, h - 1.05, .02, .006), q, .45, .050), 1.2, walk=False); R.add(mat, put(box(w + .06, .20, .085, .010), q, 0, .036), 1.15); R.add(mat, put(box(w + .07, .10, .09, .012), q, h - .36, .040), 1.2, walk=False); R.add('gold', put(box(w + .03, .030, .075, .006), q, h - .41, .038), 1., walk=False); R.many('gold', [put(tube(curve([[sg * .02, 0, 0], [sg * .10, .03, .01], [sg * .13, .0, .015], [sg * .10, -.03, .01], [sg * .08, -.005, .01]], 14), .009, 6), q, h - .47, .075) for sg in (1, -1)], walk=False)
def panel(R, put, q, y, w, h, tone=1.): R.add('gold', put(frame(w, h, .022, .014), q, y, .0), tone, walk=False)
def bulbs(R, a, b, sag, n, light=0):
    a, b = np.array(a, float), np.array(b, float); t = np.linspace(0, 1, 40); L = a + (b - a) * t[:, None]; L[:, 1] -= sag * 4 * t * (1 - t); R.add('ink', tube(L, .006, 5), 1., cast=False, walk=False); u = (np.arange(n) + .5) / n; C = a + (b - a) * u[:, None]; C[:, 1] -= sag * 4 * u * (1 - u) + .045; R.many('lamp', [ball(.030, 1).t(*c) for c in C], [1.] * n, cast=False, walk=False)
    for c in C[np.linspace(0, n - 1, light + 2).astype(int)[1:-1]] if light else (): R.light(*c, .7, .1)
def paper(R, tex, x, y, z, w, h, ry=0): R.node('tex_' + tex, (x, y, z)); R.add('tex', plane(w, h, .03), 1., x=x, y=y, z=z, ry=ry, walk=False); R.end()
def sconce(R, put, q, y=1.95, power=.55):
    R.add('gold', put(lathe([(0, 0), (.055, 0), (.050, .014), (.015, .020)], 18).t(rx=90), q, y, 0), walk=False)
    for sg in (1, -1): R.add('gold', put(tube(curve([[0, 0, .01], [sg * .06, -.05, .08], [sg * .10, .02, .10]], 10), .007, 7), q, y), walk=False); R.add('ivory', put(lathe([(0, 0), (.010, 0), (.010, .07), (0, .072)], 10), q + sg * .10, y + .02, .10), 1.1, walk=False); R.node('fx', (0, 0, 0)); R.add('flame', put(lathe([(.002, 0), (.012, .018), (.006, .04), (0, .06)], 9), q + sg * .10, y + .095, .10), 1.1, cast=False, walk=False); R.end()
    for sg in (1, -1): R.add('lamp', put(lathe([(.062, 0), (.052, .05), (.034, .10)], 20), q + sg * .10, y + .085, .10), .86, cast=False, two=True, walk=False)
    p = put(M([[0, 0, 0]], [[0, 0, 0]]), q, y + .13, .14).v[0]; R.light(*p, power, .05)
def table_lamp(R, x, y, z, power=1., k=1.):
    P = at(x, y, z); R.add('china', P(lathe([(0, 0), (.06 * k, 0), (.05 * k, .02 * k), (.085 * k, .10 * k), (.07 * k, .18 * k), (.02 * k, .24 * k), (.016 * k, .28 * k)], 24)), .8, walk=False); R.add('lamp', P(lathe([(.075 * k, .48 * k), (.15 * k, .27 * k)], 28)), .72, cast=False, two=True, walk=False); R.light(x, y + .36 * k, z, power, .06)

@room(7.6, 9.0, 5.2)
def hall(R):
    R.shell('checker', beams=4); W, D = 3.8, 4.5
    B, Rt, F, L = R.walls([[(2.5, 5.1, 2.35, 4.55)], [gap(6.0, 1.6, 2.5), gap(2.0), (.08, .88, 3.15, 4.95)], [gap(3.8, 1.7, 2.6)], [gap(3.0), gap(7.0), (8.12, 8.92, 3.15, 4.95)]], dado=1.05)
    # grand stair: one flight up to a landing, then two that part to the bedroom doors
    n = 9
    for i in range(n): R.add('stone', box(2.3, .175, .30, .012), 1.05, y=i * .175, z=-1.1 - i * .27); R.add('boiserie', box(2.3, .175 * i, .27, .002), .75, z=-1.1 - i * .27) if i else None; R.add('runner', box(1.2, .012, .27, .003), 1., y=(i + 1) * .175, z=-1.095 - i * .27); R.add('runner', box(1.2, .165, .012, .003), .8, y=i * .175 + .008, z=-.950 - i * .27); R.add('gold', tube([[-.63, 0, 0], [.63, 0, 0]], .008, 7), 1., y=(i + 1) * .175 + .016, z=-1.225 - i * .27)
    for sg in (1, -1):
        for i in range(n): R.add('wood', lathe([(.016, 0), (.026, .06), (.014, .13), (.030, .34), (.014, .52), (.024, .62), (.016, .74)], 9), 1.2, x=sg * 1.10, y=(i + 1) * .175, z=-1.1 - i * .27)
        R.add('darkwood', tube([[sg * 1.10, .98, -.96], [sg * 1.10, .98 + 8.6 * .175, -.96 - 8.6 * .27], [sg * 1.10, .98 + 9 * .175, -3.52]], .042, 10), 1.3); R.add('darkwood', lathe([(.09, 0), (.09, .22), (.06, .26), (.07, .80), (.085, .86), (.085, .98), (.05, 1.02), (.075, 1.10), (.06, 1.18), (0, 1.21)], 20), 1.2, x=sg * 1.10, z=-.88)
        # bronze lamp figures on the newels
        R.add('lamp', ball(.085, 2), .85, x=sg * 1.10, y=1.32, z=-.88, cast=False); R.light(sg * 1.10, 1.34, -.88, .55, .09)
    top = n * .175; R.add('stone', box(2.4, .07, .99, .01), 1.05, y=top - .07, z=-4.0); R.add('boiserie', box(2.4, top - .07, .97, .002), .75, z=-4.0); R.add('runner', box(1.2, .012, .95, .003), 1., y=top, z=-3.99)
    for sg in (1, -1):
        R.add('darkwood', lathe([(.075, 0), (.075, .20), (.05, .24), (.06, .78), (.075, .84), (.075, .96), (.045, 1.0), (.065, 1.07), (0, 1.15)], 18), 1.2, x=sg * 1.16, y=top, z=-3.54, walk=False)
        for i in range(9):
            x, y = sg * (1.335 + i * .27), top + (i + 1) * .175; R.add('stone', box(.30, .175, .97, .012), 1.05, x=x, y=y - .175, z=-4.0); R.add('boiserie', box(.27, y - .175, .95, .002), .75, x=x, z=-4.0); R.add('runner', box(.27, .012, .60, .003), 1., x=x, y=y, z=-4.02); R.add('wood', lathe([(.016, 0), (.026, .06), (.014, .13), (.030, .34), (.014, .52), (.024, .62), (.016, .76)], 9), 1.2, x=x, y=y, z=-3.56, walk=False)
        R.add('darkwood', tube([[sg * 1.16, top + 1.0, -3.56], [sg * 3.78, top + 1.0 + 9.4 * .175, -3.56]], .040, 10), 1.3, walk=False)
        for i in range(3): w_, y1 = .74, top - .32 + i * .50; R.add('boiserie', frame(w_ - .12, y1 - .30, .024, .014), 1.05, x=sg * (1.62 + i * .80), y=.20 + (y1 - .30) / 2 + .05, z=-3.522, walk=False)
    R.solid(-1.2, 1.2, 1.0, -1.6, -.85); R.solid(-1.2, 1.2, 2.7, -3.5, -1.6); R.solid(-3.8, 3.8, 3.6, -4.5, -3.5)
    up = lambda pt: lambda m, q, y=0, o_=0.: pt(m, q, y + 3.15, o_)
    doorway(R, up(L), 8.52, 'cima1', w=.80, h=1.80, shut=True); doorway(R, up(Rt), .48, 'cima2', w=.80, h=1.80, shut=True)
    R.window(B, 3.8, 2.6, 2.35, 2.2, 4, 4, None); R.moon((.15, -.75, 1), .9); R.door('quarto', 0, -.62, 0)
    doorway(R, L, 3.0, 'biblioteca'); doorway(R, L, 7.0, 'jardim', glass=True); doorway(R, Rt, 6.0, 'salao', w=1.6, h=2.5, glass=True, double=True); doorway(R, Rt, 2.0, 'cozinha')
    picture(R, F, 6.75, 2.75, .95, .72, 'navio'); picture(R, F, .95, 2.35, .74, .94, 'mapa'); picture(R, L, 1.25, 2.2, .62, .80, 'botanica'); picture(R, Rt, 8.15, 2.2, 1.0, .78, 'natureza'); hook_rack(R, F, 6.75, 1.88, 1.05)
    for q in (4.18, 6.05): sconce(R, L, q, 2.25, .42)
    for q in (4.55, 7.35): sconce(R, Rt, q, 2.3, .42)
    # front door with stained glass
    doorway(R, F, 3.8, 'frente', w=1.7, h=2.6, glass=True, double=True, shut=True); R.add('night', F(sheet(1.7, 2.6, .3), 3.8, 1.3, -.20), 1., cast=False)
    for sg in (1, -1): sconce(R, F, 3.8 + sg * 1.45)
    m = plane(1.35, .62, .1).t(0, .010, 4.02); m.uv = None; R.add('straw', m, .8, walk=False)
    rug(R, 0, 1.9, 1.9, 3.6, 0, 'runner')
    # telephone table
    x, z = 3.45, -.55; P = at(x, 0, z, -90); R.add('darkwood', P(box(.95, .035, .42, .01), 0, .76, 0), 1.3); R.add('darkwood', P(box(.86, .12, .36, .008), 0, .64, 0), 1.)
    for a in (-.40, .40):
        for c in (-.15, .15): R.add('darkwood', P(lathe([(.014, 0), (.02, .1), (.013, .3), (.024, .6)], 10), a, 0, c), 1.1)
    R.add('iron', P(cushion(.20, .10, .17, 3), -.24, .855, -.02), .7, walk=False); R.add('iron', P(lathe([(.03, 0), (.022, .05)], 14), -.24, .895, -.02), .8, walk=False); R.add('ivory', P(lathe([(0, .004), (.052, .002), (.055, -.004)], 28), -.24, .888, .064, 0, 62), 1.1, walk=False); R.many('ink', [P(ball(.0068, 1), -.24 + np.sin(q) * .038, .8935 + np.cos(q) * .018, .066 + np.cos(q) * -.034 * .0) for q in np.linspace(.4, 5.7, 10)], walk=False)
    R.add('iron', P(tube(curve([[-.14, -.012, 0], [-.10, .018, 0], [0, .026, 0], [.10, .018, 0], [.14, -.012, 0]], 18), np.interp(np.linspace(0, 1, 18), [0, .12, .22, .5, .78, .88, 1], [.034, .032, .017, .015, .017, .032, .034]), 14), -.24, .945, -.02), .75, walk=False)
    R.node('item_bloco', P(M([[.18, .80, .02]], [[0, 0, 0]])).v[0]); R.add('leather', P(box(.20, .010, .26, .002), .18, .795, .02, 8), .6, walk=False); R.end(); paper(R, 'bloco', *P(M([[.18, .8065, .02]], [[0, 0, 0]])).v[0], .18, .24, -90 + 8); R.add('gold', P(tube([[0, 0, -.07], [0, 0, .05], [0, 0, .07]], [.004, .004, .0006], 6), .325, .800, .03, 24), 1., walk=False)
    plant(R, 3.38, -1.42, 0, 'fern', .75, seed=4); R.add('gold', Rt(frame(.62, .92, .06, .04), 3.95, 1.75, .01), 1.1, walk=False); R.add('mirror', Rt(sheet(.62, .92, .2), 3.95, 1.75, .02), 1., walk=False)
    c = P(M([[.18, .81, .02]], [[0, 0, 0]])).v[0]; R.spot('bloco', c, [c[0] - .34, 1.42, c[2] + .0], None, 30)
    # long-case furniture on the left, coats, umbrellas
    P = at(-3.45, 0, -.6, 90); R.add('darkwood', P(box(1.3, .85, .46, .012)), 1.); R.add('stone', P(box(1.4, .035, .52, .01), 0, .85, 0), 1.35)
    for a in (-.32, .32): R.add('darkwood', P(frame(.50, .62, .04, .02), a, .43, .235), 1.4); R.add('gold', P(ball(.018), a * .25, .46, .25))
    table_lamp(R, -3.45, .885, -.98, .9); R.add('china', P(lathe([(0, 0), (.06, 0), (.055, .02), (.11, .12), (.10, .22), (.05, .27), (.07, .31)], 24), .12, .885, 0), 1.1, walk=False)
    g = np.random.default_rng(3); R.many('petal', [P(ball(.030, 1), .12 + g.normal(0, .07), 1.27 + g.normal(0, .05), g.normal(0, .06)) for _ in range(26)], list(g.uniform(.8, 1.3, 26)), walk=False); R.many('leaf', [P(blade(.14, .022, .6, .8, 5), .12, 1.17, 0, a) for a in range(0, 360, 30)], walk=False, two=True)
    picture(R, L, 5.1, 2.15, .95, 1.15, 'retrato_familia', 'familia', hinge=-1); R.add('iron', L(tube([[0, 0, 0], [.004, .004, .022], [.016, .022, .034]], [.007, .006, .010], 8), 5.1, 2.32, .002), 2.2, walk=False)
    R.add('gold', at(-3.35, 0, 3.9)(lathe([(0, 0), (.13, 0), (.13, .02), (.115, .03), (.13, .50), (.14, .52), (.12, .52), (.105, .04)], 24)), .8)
    for i, a in enumerate((-8, 6, 14)): R.add('cloth', at(-3.35, .04, 3.9)(tube([[0, 0, 0], [0, .62, 0], [0, .70, 0]], [.018, .035, .012], 9), 0, 0, 0, i * 110, a), .35 + .2 * i, walk=False); R.add('wood', at(-3.35, .04, 3.9)(tube(curve([[0, .68, 0], [0, .84, 0], [.04, .89, 0], [.07, .84, 0]], 10), .011, 7), 0, 0, 0, i * 110, a), 1.3, walk=False)
    plant(R, 3.2, 4.0, 0, 'palm', .95, seed=2)
    chandelier(R, 0, 1.2, 3.35, 12, .74, 5.4); chandelier(R, 0, 1.2, 3.72, 6, .40, .5); R.person('lia', -2.75, .55, 80, 'notes'); R.person('barros', 1.75, 3.1, 200, 'stand')
    R.wspot('retrato_familia', L, 5.1, 2.1, 2.0, 40); R.spot('escada', [0, 1.4, -1.8], [1.6, 1.7, 1.6], [0, 1.6, -2.5], 45)

@room(8.4, 6.8, 3.7)
def biblioteca(R):
    R.shell('parquet', beams=5); B, Rt, F, L = R.walls([[(3.3, 5.1, .75, 2.95)], [(2.98, 3.42, 1.42, 1.86)], [gap(2.2)], []], mat='damask', dado=.95); W, D = 4.2, 3.4
    R.window(B, 4.2, 1.8, .75, 2.2, 3, 4); R.moon((.12, -.62, 1), 1.5)
    for x in (-3.0, -1.52 - .0): pass
    for x in (-2.95, 2.95): bookcase(R, x, -D + .20, 0, 1.75, 3.0)
    for z in (-2.2, 2.05): bookcase(R, -W + .20, z, 90, 1.70, 3.0)
    bookcase(R, W - .20, 1.85, -90, 2.0, 3.0); bookcase(R, -1.4, D - .20, 180, 1.8, 3.0)
    fireplace(R, -W, -.10, 90, 1.7, 2.2); picture(R, L, 3.5, 2.05, 1.05, .78, 'paisagem1'); candlestick(R, -W + .24, 1.27, -.72); candlestick(R, -W + .24, 1.27, .52); R.add('china', lathe([(0, 0), (.05, 0), (.04, .02), (.075, .10), (.05, .18), (.06, .21)], 22), .7, x=-W + .24, y=1.27, z=-.1, walk=False)
    rug(R, -.1, .15, 4.3, 3.0)
    desk(R, .15, -1.55, 0); chair(R, .15, -2.35, 0, 'leather'); y = .772
    banker_lamp(R, -.42, y, -1.62, 18, 1.6); R.node('item_xicara', (.42, y, -1.40)); cup(R, .38, y, -1.40, True); R.end(); puddle(R, .50, y + .001, -1.36, .075); paper(R, 'carta', .02, y + .004, -1.32, .15, .20, 9); R.spot('xicara', [.42, y + .03, -1.40], [.62, 1.12, -.92], None, 26); R.spot('carta', [.02, y, -1.32], [.06, 1.30, -1.10], None, 26)
    R.add('wood', box(.13, .05, .09, .005), 1.2, x=.72, y=y, z=-1.75, ry=-14, walk=False); R.add('gold', lathe([(0, 0), (.022, 0), (.024, .03), (.012, .036)], 16), 1., x=.70, y=y + .05, z=-1.75, walk=False); R.add('petal', tube(curve([[0, .03, 0], [.02, .14, .02], [.07, .24, .02]], 10), np.interp(np.linspace(0, 1, 10), [0, .4, .8, 1], [.002, .004, .016, .001]), 6), 1.3, x=.70, y=y + .05, z=-1.75, walk=False)
    for i, (w, t) in enumerate(((.25, 1.4), (.22, .6), (.20, 1.))): R.add('book', box(w, .035, w * .72, .004), t, x=-.12, y=y + i * .036, z=-1.80, ry=7 * i - 5, walk=False)
    R.add('gold', tube(np.c_[np.sin(np.linspace(0, 6.28, 30)) * .04, 0 * np.linspace(0, 1, 30), np.cos(np.linspace(0, 6.28, 30)) * .04], .004, 7), 1., x=-.72, y=y + .006, z=-1.30, walk=False); R.add('glass', lathe([(0, .003), (.030, .001), (.039, -.002)], 24), 1., x=-.72, y=y + .006, z=-1.30, cast=False, walk=False); R.add('darkwood', tube([[0, 0, .04], [0, 0, .13]], .007, 8), 1.2, x=-.72, y=y + .006, z=-1.30, ry=40, walk=False)
    grandfather(R, W - .20, -2.35, -90); R.wspot('relogio', Rt, 1.05, 1.55, 1.75, 40, .1)
    # portrait and safe
    H = lambda m, *a: Rt(m, *a); R.add('iron', H(box(.44, .44, .02, .002), 3.2, 1.42, -.30), .5, walk=False)
    for sg in (1, -1): R.add('iron', H(box(.02, .44, .30, .002), 3.2 + sg * .22, 1.42, -.15), .7, walk=False); R.add('iron', H(box(.44, .02, .30, .002), 3.2, 1.64 + sg * .22 - .01, -.15), .7, walk=False)
    R.add('iron', H(frame(.42, .42, .035, .018), 3.2, 1.64, .0), 1.2, walk=False); R.add('velvet', H(cushion(.20, .05, .16, 3), 3.2, 1.462, -.14), 1.3, walk=False)
    c = H(M([[0, 0, 0]], [[0, 0, 0]]), 2.99, 1.64, .012).v[0]; R.node('cofre_porta', c); R.add('iron', H(box(.40, .40, .028, .006), 3.2, 1.44, .012), 1.1, walk=False); R.add('gold', H(lathe([(.045, 0), (.045, .010), (.03, .018), (0, .02)], 24).t(rx=90), 3.2, 1.68, .026), 1., walk=False); R.add('gold', H(tube([[-.04, 0, 0], [.04, 0, 0]], .006, 7), 3.2, 1.56, .034), 1., walk=False); R.end()
    R.node('quadro', H(M([[0, 0, 0]], [[0, 0, 0]]), 2.79, 1.72, .045).v[0]); R.add('gold', H(frame(.68, .88, .075, .045), 3.2, 1.72, .045), .95, walk=False); R.add('darkwood', H(box(.70, .90, .012, .002), 3.2, 1.27, .046), .5, walk=False); R.node('tex_retrato@quadro', H(M([[0, 0, 0]], [[0, 0, 0]]), 2.79, 1.72, .045).v[0]); R.add('tex', H(sheet(.68, .88, .08), 3.2, 1.72, .062), 1., walk=False); R.end(); R.wspot('quadro', Rt, 3.2, 1.68, 1.45, 42, -.15, .02); sconce(R, Rt, 2.32, 1.95, .5); sconce(R, Rt, 4.10, 1.95, .5)
    # pearl earring
    x, z = 3.05, .25; R.node('item_brinco', (x, .02, z)); R.add('ivory', ball(.0075, 2), 1.25, x=x, y=.0205, z=z, walk=False); R.add('gold', tube(curve([[0, .008, 0], [.006, .013, .002], [.014, .010, .004], [.018, .003, .004]], 10), .0014, 7), 1.1, x=x, y=.017, z=z, walk=False); R.add('gold', lathe([(.0032, 0), (.0038, .003), (0, .005)], 12), 1.1, x=x, y=.026, z=z, walk=False); R.end(); R.spot('brinco', [x, .02, z], [x - .20, .26, z + .20], None, 24)
    # sleeping place
    armchair(R, -1.95, .55, 62); side_table(R, -1.55, 1.45, .25, .55); cup(R, -1.62, .552, 1.40, False); R.add('gold', tube(np.c_[np.sin(np.linspace(0, 6.28, 24)) * .018, 0 * np.linspace(0, 1, 24), np.cos(np.linspace(0, 6.28, 24)) * .018], .002, 6), 1., x=-1.46, y=.555, z=1.50, walk=False); armchair(R, -1.75, -1.35, 118, 'velvet', 1.05, .95); R.person('augusto', -1.95, .55, 62, 'sleep', .45); R.spot('augusto', [-1.88, 1.05, .60], [-.75, 1.42, 1.35], [-1.92, .98, .58], 34)
    cat(R, -2.75, .72, 62 + 180 - 150, .012); R.spot('gato', [-2.75, .30, .72], [-1.95, .50, 1.28], [-2.75, .20, .72], 34)
    globe(R, .45, 2.78); R.spot('globo', [.45, .95, 2.78], [-.25, 1.40, 1.75], [.45, .78, 2.78], 40); plant(R, 3.75, -.62 + .0, 0, 'fern', .8, seed=1) if False else None; plant(R, -3.7, 3.0, 0, 'broad', 1., seed=7)
    # ladder
    for sg in (1, -1): R.add('wood', tube([[3.45, .0, 1.5 + sg * .20], [3.86, 2.75, 1.5 + sg * .17]], .020, 8), 1.3)
    for t in np.linspace(.10, .94, 9): R.add('wood', tube([[3.45 + .41 * t, 2.75 * t, 1.5 - .20], [3.45 + .41 * t, 2.75 * t, 1.5 + .20]], .014, 7), 1.2)
    paper(R, 'jornal', -.75, .016, 1.05, .30, .40, 28); R.add('book', box(.20, .035, .14, .004), 1.5, x=-1.05, y=.014, z=1.25, ry=-20, walk=False)
    doorway(R, F, 2.2, 'hall'); beam(R, 0, .95, 1.8, 1.95, -3.35, (.12, -.62, 1))
    for x in np.linspace(-3.0, 3.0, 5): R.add('darkwood', box(.12, .13, 6.8, .010), .9, x=x, y=R.h - .13)
    floor_lamp(R, -2.62, -2.0, .9); picture(R, F, 3.72, 2.0, .70, .88, 'mapa'); pile(R, -1.02, .012, -2.05, 6, 1); pile(R, 3.62, .012, -.95, 7, 2); pile(R, -.62, .775, -1.80, 3, 3, .8); pile(R, -3.45, .012, .98, 4, 4)
    sconce(R, F, 3.1, 1.95, .45)
    chandelier(R, 0, .1, 2.65, 8, .50, 3.4)
    R.wspot('lareira', L, 3.5, .95, 2.4, 42, 0, .3)

@room(10.4, 8.0, 4.5)
def salao(R):
    R.shell('parquet', beams=0, ctone=.95); q = [1.9, 5.2, 8.5]; B, Rt, F, L = R.walls([[(a - .8, a + .8, .35, 3.35) for a in q], [], [], [gap(2.6, 1.6, 2.5)]], mat='gilt', dado=.95, dadomat='boiserie', trim='boiserie'); W, D = 5.2, 4.
    for a in q: R.window(B, a, 1.6, .35, 3.0, 3, 5, mat='boiserie'); beam(R, a - 5.2, .55, 1.6, 2.7, -3.95, (-.15, -.7, 1), 3.6)
    R.moon((-.15, -.7, 1), 1.0); a_ = np.linspace(0, 2 * np.pi, 61)
    R.add('boiserie', lathe([(1.45, 0), (1.42, -.035), (1.34, -.045), (1.30, -.015), (1.12, -.012), (1.08, -.05), (1.00, -.06), (.95, -.02), (.40, -.02), (.34, -.06), (.16, -.09), (0, -.09)], 64), 1.05, y=R.h - .002, cast=False, walk=False); R.many('boiserie', [blade(.42, .10, .15, .10, 7, .5).t(rx=180).t(0, R.h - .025, .42).t(ry=a) for a in range(0, 360, 24)], [1.25] * 15, cast=False, walk=False, two=True); R.add('gold', tube(np.c_[np.sin(a_) * 1.21, np.full(61, R.h - .02), np.cos(a_) * 1.21], .014, 6, caps=False), 1., cast=False, walk=False)
    H_ = R.h - .30
    for pt, qs in ((B, (.55, 3.55, 6.85, 9.85)), (Rt, (.45, 3.0, 5.0, 7.55)), (F, (.45, 2.55, 4.65, 6.55, 8.65, 9.95)), (L, (.45, 4.05, 6.05, 7.55))): [pilaster(R, pt, a, H_) for a in qs]
    for pt, a, w_ in ((Rt, 1.72, 2.0), (Rt, 6.28, 2.0), (F, 1.5, 1.55), (F, 3.6, 1.55), (F, 7.6, 1.55), (L, 6.8, .95)): panel(R, pt, a, 2.42, w_, 2.45)
    R.add('gold', L(frame(1.15, 1.85, .09, .05), 5.05, 2.25, .01), 1.05, walk=False); R.add('mirror', L(sheet(1.15, 1.85, .2), 5.05, 2.25, .02), 1., walk=False); t_ = np.linspace(-1, 1, 20); R.add('gold', L(extrude([(-.42, 0)] + [(q_ * .42, .20 * np.cos(q_ * 1.57) + .03 * np.cos(q_ * 8)) for q_ in t_] + [(.42, 0)], .05), 5.05, 3.24, .03), 1.1, walk=False)
    for x_, z_, sd in ((-4.82, .15, 1), (1.65, 3.62, 2), (4.80, -.25, 3)): R.add('boiserie', lathe([(.20, 0), (.20, .06), (.15, .10), (.13, .16), (.12, .82), (.16, .88), (.20, .92), (.20, .97), (0, .97)], 24), 1.05, x=x_, z=z_); flowers(R, x_, .97, z_, 1.45, [2.72, 5.75, 1.7][sd - 1], sd, n=34)
    # presents by the wall
    Pg = at(4.62, 0, .62, -90); R.add('darkwood', Pg(box(.95, .04, .46, .01), 0, .70, 0), 1.3); [R.add('darkwood', Pg(lathe([(.014, 0), (.024, .4), (.02, .70)], 9), x_, 0, z_), 1.) for x_ in (-.40, .40) for z_ in (-.17, .17)]
    for (x_, y_, z_, w_, h_, d_, t1, t2, r_) in ((-.26, .74, 0, .30, .20, .28, 2.6, 4.75, 8), (.12, .74, .04, .24, .14, .24, .55, 5.8, -12), (.36, .74, -.05, .18, .24, .18, 3.55, 2.7, 5), (-.24, .94, 0, .20, .11, .18, 5.85, 2.55, -14), (.12, .88, .04, .15, .10, .15, 4.7, .5, 20)):
        R.add('dye', Pg(box(w_, h_, d_, .004), x_, y_, z_, r_), t1, walk=False); R.add('dye', Pg(box(w_ + .004, h_ + .004, .028, .002), x_, y_, z_, r_), t2, walk=False); R.add('dye', Pg(box(.028, h_ + .004, d_ + .004, .002), x_, y_, z_, r_), t2, walk=False); R.many('dye', [Pg(blade(.075, .024, .5, 1.1, 5, .1), x_, y_ + h_, z_, r_ + k_ * 90 + 45) for k_ in range(4)], [t2] * 4, two=True, walk=False)
    # grand piano
    P = at(3.25, 0, -2.0, -35); O = [(-.75, .55), (.75, .55), (.75, -.30), (.62, -.85), (.30, -1.15), (-.05, -1.32), (-.45, -1.30), (-.70, -1.05), (-.75, -.5)]; from_ = curve([(x, z, 0) for x, z in O[2:]], 26)[:, :2]; O = [(-.75, .55), (.75, .55)] + [tuple(p) for p in from_]
    R.add('darkwood', P(extrude([(x, -z) for x, z in O], .26).t(rx=-90 + 180) if False else extrude([(x, -z) for x, z in O], .26).t(rx=-90), 0, .75, 0), .62); lid = extrude([(x, -z) for x, z in O[:]], .025).t(rx=-90); R.add('darkwood', P(lid.t(.75, 0, 0), -.75, .90, 0, 0, 0, 28), .8)
    R.add('gold', P(M(lid.v * [.92, .1, .92], lid.f, True), 0, .885, 0), .7, walk=False); R.add('darkwood', P(tube([[0, 0, 0], [0, .74, 0]], .010, 6), .62, .88, -.25, 0, 0, 6), 1.2); R.add('darkwood', P(box(1.5, .05, .26, .008), 0, .66, .64), .7); K = [P(box(.0255, .02, .15, .002), -.67 + i * .0268, .71, .66) for i in range(51)]; R.many('ivory', K, walk=False); R.many('ink', [P(box(.014, .018, .095, .002), -.67 + (i + .5) * .0268, .727, .635) for i in range(50) if i % 7 not in (2, 6)], walk=False)
    for sx, sz in ((-.6, .40), (.6, .40), (-.2, -.95)): R.add('darkwood', P(lathe([(.02, 0), (.03, .04), (.03, .10), (.045, .16), (.07, .62)], 14), sx, 0, sz), .8)
    R.add('darkwood', P(box(.70, .26, .02, .004), 0, .93, .30, 0, -14), .9, walk=False); paper(R, 'partitura', *P(M([[0, .965, .345]], [[0, 0, 0]])).v[0], .01, .01) if False else None; R.add('ivory', P(sheet(.40, .24, .1), 0, 1.07, .325, 0, -14), 1., walk=False); R.add('velvet', P(cushion(.62, .10, .34, 4), 0, .48, 1.12), 1.)
    for sx in (-.24, .24):
        for sz in (-.11, .11): R.add('darkwood', P(lathe([(.014, 0), (.022, .43)], 9), sx, 0, 1.12 + sz), .9)
    candlestick(R, *(P(M([[.52, .90, .30]], [[0, 0, 0]])).v[0]), .20, .15); R.spot('piano', [3.25, 1.05, -1.9], [1.75, 1.75, .45], [3.25, .95, -1.9], 42)
    # cake
    round_table(R, -1.3, -2.1, .70); y = .765; T = [(.30, .16), (.21, .14), (.13, .12)]; P = at(-1.3, 0, -2.1); R.add('china', P(lathe([(0, 0), (.36, 0), (.38, .016), (.35, .010), (0, .012)], 40), 0, y, 0), 1., walk=False); y += .014
    for r_, h_ in T:
        R.add('cake', P(lathe([(0, 0), (r_, 0), (r_ + .004, h_ * .5), (r_, h_ - .012), (r_ - .014, h_), (0, h_)], 44), 0, y, 0), 1.1, walk=False); n = int(r_ * 90); R.many('cake', [P(ball(.017, 1), np.sin(a) * r_, y + .012, np.cos(a) * r_) for a in np.linspace(0, 6.283, n, endpoint=False)], [1.4] * n, walk=False); g_ = np.linspace(0, 6.283, n * 4 + 1); R.add('petal', P(tube(np.c_[np.sin(g_) * (r_ + .006), y + h_ * .72 - .028 * np.abs(np.sin(g_ * n / 6)), np.cos(g_) * (r_ + .006)], .0055, 6)), 1.1, walk=False)
        R.many('petal', [P(ball(.018, 1), np.sin(a) * (r_ - .022), y + h_ + .008, np.cos(a) * (r_ - .022)) for a in np.linspace(.2, 6.48, 9, endpoint=False)], walk=False); y += h_
    R.node('tex_setenta', (0, 0, 0)); R.add('tex', P(sheet(.17, .13, .05), 0, y + .075, .0), 1., two=True, walk=False); R.end(); R.spot('bolo', [-1.3, 1.1, -2.1], [-.8, 1.55, -.55], [-1.3, 1.02, -2.1], 38)
    for i in range(6): a = i * 60 + 20; R.add('china', P(lathe([(0, 0), (.05, 0), (.085, .012), (.05, .005), (0, .004)], 26), np.sin(np.radians(a)) * .54, .762, np.cos(np.radians(a)) * .54), 1.1, walk=False, cast=False)
    # champagne
    round_table(R, .95, -2.55, .52); P = at(.95, .76, -2.55); 
    for lv, n in ((0, 4), (1, 3), (2, 2), (3, 1)):
        for i in range(n):
            for j in range(n): flute(R, .95 + (i - (n - 1) / 2) * .062, .76 + lv * .208, -2.62 + (j - (n - 1) / 2) * .062)
    bottle(R, 1.28, .76, -2.38); bottle(R, 1.20, .76, -2.24); R.spot('champanhe', [.95, 1.35, -2.6], [.45, 1.6, -1.05], [.95, 1.2, -2.6], 36)
    # camera on tripod and the toast photograph
    c = np.array([-1.15, 1.34, .95])
    for a in (30, 150, 270): q = np.radians(a); R.add('wood', tube([c - [0, .04, 0], [c[0] + np.sin(q) * .42, .0, c[2] + np.cos(q) * .42]], [.016, .011], 8), 1.2)
    P = at(*c, 180); R.add('leather', P(box(.17, .13, .07, .010), 0, -.03, -.02), .7, walk=False); bl = [.052, .044, .050, .040, .046, .036, .042, .032, .036]; R.many('leather', [P(box(b * 2, b * 2, .012, .002), 0, .035 - b, .022 + i * .013) for i, b in enumerate(bl)], [.45, .7] * 4 + [.45], walk=False); R.add('metal', P(lathe([(0, .02), (.022, .02), (.028, .024), (.028, 0)], 22).t(rx=90), 0, .035, .138), 1.1, walk=False); R.add('glass', P(ball(.018, 2), 0, .035, .150), 1.2, cast=False, walk=False); R.add('metal', P(lathe([(.01, 0), (.075, .035), (.078, .037), (.012, .004)], 26).t(rx=90), .17, .10, .02), 1.2, walk=False); R.add('metal', P(tube([[.10, .02, 0], [.17, .10, .02]], .006, 7)), 1., walk=False)
    side_table(R, -2.05, 1.25, .28, .70); paper(R, 'foto', -2.05, .704, 1.25, .20, .24, 14); R.spot('foto', [-2.05, .70, 1.25], [-2.02, 1.16, 1.43], None, 32)
    # card table
    P = at(3.2, 0, 2.05); R.add('darkwood', P(box(1.0, .05, 1.0, .012), 0, .70, 0), 1.1); R.add('velvet', P(box(.88, .006, .88, .002), 0, .748, 0), .8)
    for sx in (-.42, .42):
        for sz in (-.42, .42): R.add('darkwood', P(lathe([(.016, 0), (.03, .62), (.036, .70)], 10), sx, 0, sz), 1.)
    chair(R, 3.2, 1.20, 0); chair(R, 4.10, 2.05, -90); chair(R, 2.75, 2.95, 158); g = np.random.default_rng(5); R.many('ivory', [P(box(.058, .0012, .088, .0003), *p, g.uniform(-40, 40)) for p in [(-.05 + i * .03, .7552 + i * .0012, -.18 + g.normal(0, .02)) for i in range(5)] + [(.26, .7552 + i * .0012, .18) for i in range(9)] + [(-.30, .7552, .10), (-.27, .7564, .14)]], walk=False)
    for i, (cx, cz, nn, t) in enumerate(((.18, -.02, 7, .8), (.24, -.05, 4, 1.4), (.13, .06, 5, 1.0), (-.28, -.18, 6, .8))): R.many('petal' if i % 2 else 'balloon', [P(lathe([(0, 0), (.020, 0), (.021, .001), (.021, .0035), (0, .0045)], 18), cx, .7552 + j * .0045, cz) for j in range(nn)], [t] * nn, walk=False)
    paper(R, 'vale', 3.16, .7565, 2.24, .19, .125, -7); R.spot('vale', [3.16, .757, 2.24], [3.14, 1.14, 2.44], None, 30); flute(R, 2.86, .754, 2.32, True); R.add('china', P(lathe([(0, 0), (.05, 0), (.055, .018), (.045, .018), (.042, .006), (0, .006)], 22), .36, .754, .34), .7, walk=False)
    # gramophone
    P = at(-4.7, 0, -2.4, 75); R.add('darkwood', P(box(.62, .72, .48, .014)), 1.1); R.add('darkwood', P(frame(.44, .50, .035, .018), 0, .37, .245), 1.4); R.add('wood', P(box(.42, .16, .40, .01), 0, .72, 0), 1.3); R.node('disco', P(M([[0, .885, 0]], [[0, 0, 0]])).v[0]); R.add('ink', P(lathe([(0, .008), (.145, .008), (.145, 0)], 36), 0, .885, 0), 1., walk=False); R.add('petal', P(lathe([(0, .0095), (.045, .0095)], 24), 0, .885, 0), .9, walk=False); R.add('ivory', P(box(.03, .0015, .012, .0004), .025, .8945, 0), 1.2, walk=False); R.end(); R.add('gold', P(tube(curve([[-.17, .88, -.13], [-.17, 1.06, -.15], [-.10, 1.18, -.10]], 9), .014, 8)), 1., walk=False); n = 40; aa = np.linspace(0, 2 * np.pi, n, endpoint=False); hr = lathe([(.018, 0), (.030, .10), (.060, .20), (.12, .29), (.20, .35), (.235, .355)], n); hr.v[:, [0, 2]] *= (1 + .045 * np.cos(np.arctan2(hr.v[:, 0], hr.v[:, 2]) * 8) * np.clip(hr.v[:, 1] / .3, 0, 1))[:, None]; R.add('gold', P(hr, -.10, 1.16, -.10, 20, 52), 1.1, two=True); R.spot('gramofone', [-4.6, 1.2, -2.3], [-3.3, 1.55, -1.45], [-4.65, 1.12, -2.35], 40)
    round_table(R, -3.3, 2.7, .52); chair(R, -4.05, 2.35, 65); chair(R, -2.6, 3.05, -115); candlestick(R, -3.3, .765, 2.7, .28, .35); flute(R, -3.05, .765, 2.62); flute(R, -3.52, .765, 2.85, False)
    for i, (x, z, k) in enumerate(((-4.7, 3.5, 1.1), (4.75, -3.45, 1.), (4.8, 3.5, 1.05))): plant(R, x, z, 0, 'palm', k, seed=i + 11)
    bunting(R, (-5.1, 3.55, -3.7), (0, 3.75, -3.75), .45, 14); bunting(R, (0, 3.75, -3.75), (5.1, 3.55, -3.7), .45, 14); bunting(R, (-5.1, 3.6, 3.6), (-5.1, 3.6, -3.6), .5, 15); bunting(R, (5.1, 3.6, -3.6), (5.1, 3.6, 3.6), .5, 15)
    for i, (x, y, z) in enumerate([(-2.2, 2.0, -2.9), (-2.45, 2.28, -2.75), (-2.0, 2.35, -2.95), (2.0, 2.05, -3.1), (2.28, 2.3, -3.0), (-4.55, 2.25, 3.2), (-4.45, 2.55, 3.35), (4.7, 2.25, .5), (4.6, 2.5, .2)]): balloon(R, x, y, z, 1.05, [.7, 1.4, 1.][i % 3], 1.1)
    g = np.random.default_rng(9); R.many('balloon', [plane(.022, .012, .1).t(g.uniform(-3, 3), .006 + g.uniform(0, .002), g.uniform(-3, 2), g.uniform(0, 180)) for _ in range(150)], list(g.choice([.6, 1., 1.5], 150)), walk=False, cast=False)
    for a in (2.0, 6.0): sconce(R, Rt, a, 2.0, .7); sconce(R, F, 1.6 + a, 2.0, .7)
    picture(R, Rt, 4.0, 2.25, 1.4, 1.02, 'paisagem2'); picture(R, F, 5.6, 2.25, 1.35, 1.05, 'natureza'); doorway(R, L, 2.6, 'hall', w=1.6, h=2.5, glass=True, double=True, trim='boiserie'); rug(R, 0, .2, 4.6, 3.2)
    chandelier(R, 0, 0, 3.05, 12, .85, 8.5); R.person('otavio', 2.25, 1.55, -60, 'glass')

@room(6.8, 5.8, 3.2)
def cozinha(R):
    R.shell('tile', beams=4); B, Rt, F, L = R.walls([[gap(5.3, .95)], [(2.2, 3.6, 1.15, 2.25)], [], [gap(1.8)]], mat='plaster', dado=0, skirt=True, corn=False); W, D = 3.4, 2.9
    for put, l, hs in ((B, 6.8, [(4.75, 5.85)]), (Rt, 5.8, []), (F, 6.8, []), (L, 5.8, [(1.2, 2.4)])):
        x = 0
        for a, b in hs + [(l, l)]:
            if a - x > .1: m = put(sheet(a - x, 1.12, .07), (x + a) / 2, .56, .012); m.uv = None; R.add('azulejo', m, 1., walk=False); R.add('wood', put(box(a - x, .035, .04, .006), (x + a) / 2, 1.12, .02), 1.2)
            x = b
    R.window(Rt, 2.9, 1.4, 1.15, 1.1, 2, 2, None); R.moon((-1, -.55, .12), 1.1)
    for sg in (1, -1): V = plane(.42, 1.15, .05); V.v[:, 1] = .018 * np.sin(V.v[:, 0] * 60); V.uv = None; R.add('cloth', Rt(V.t(rx=90), 2.9 + sg * .55, 1.72, .07), 1.2, two=True, walk=False)
    # stove
    P = at(-1.45, 0, -D + .42, 0); R.add('iron', P(box(1.6, .74, .72, .016), 0, .12, 0), .8); R.add('iron', P(box(1.7, .05, .80, .012), 0, .86, 0), 1.15); R.add('gold', P(tube([[-.82, 0, 0], [.82, 0, 0]], .014, 9), 0, .82, .46), 1.)
    for sx in (-.70, .70):
        for sz in (-.28, .28): R.add('iron', P(lathe([(.03, 0), (.045, .13)], 10), sx, 0, sz), .8)
    for sx in (-.42, .42): R.add('iron', P(frame(.56, .42, .035, .022), sx, .46, .362), 1.5); R.add('gold', P(tube([[-.10, 0, 0], [.10, 0, 0]], .010, 7), sx, .62, .40), 1.)
    R.add('lamp', P(sheet(.30, .10, .1), -.42, .44, .366), .85, cast=False, walk=False); R.light(*P(M([[-.42, .44, .75]], [[0, 0, 0]])).v[0], .55, .08)
    for sx in (-.45, .05, .5): R.add('iron', P(lathe([(.13, .006), (.13, 0), (.06, .008), (0, .008)], 26), sx, .91, 0), 1.6, walk=False)
    R.add('copper', P(lathe([(0, 0), (.15, 0), (.155, .02), (.155, .20), (.165, .205), (.15, .205), (.145, .02)], 30), -.45, .92, 0), 1.); R.add('copper', P(tube(curve([[.155, .16, 0], [.25, .17, 0], [.42, .18, 0]], 8), .010, 7), -.45, .92, 0, 60), .9); teapot(R, -1.0 + .1, .92, -D + .45, 30, 1.5, 'iron'); R.add('iron', tube([[-1.45, .9, -D + .2], [-1.45, 3.2, -D + .2]], .085, 14), .8)
    R.add('plaster', at(-1.45, 0, -D + .40)(M(*(lambda m: (m.v * np.c_[1 - .42 * np.clip((m.v[:, 1]) / .75, 0, 1), np.ones(len(m.v)), 1 - .3 * np.clip(m.v[:, 1] / .75, 0, 1)], m.f, True))(box(1.95, .75, .85, .01))), 0, 2.05, 0), .9); R.add('wood', box(2.05, .10, .92, .012), 1.2, x=-1.45, y=1.97, z=-D + .42)
    pr = B; R.add('iron', pr(tube([[-.85, 0, .10], [.85, 0, .10]], .010, 7), 1.95, 1.80), 1.3)
    for i, (q, r_) in enumerate(((1.25, .13), (1.62, .10), (1.95, .15), (2.32, .085), (2.62, .11))): y = 1.74; R.add('copper', pr(lathe([(0, 0), (r_, 0), (r_ + .004, .010), (r_ + .012, .055), (r_ + .018, .056), (r_, .012)], 28).t(rx=90), q, y - .30 - r_, .055), 1.1, walk=False); R.add('copper', pr(box(.022, .28, .008, .002), q, y - .28, .095), .9, walk=False)
    # table
    P = at(.25, 0, .35); R.add('wood', P(box(2.1, .06, 1.0, .012), 0, .74, 0), 1.25); R.add('wood', P(box(1.9, .12, .84, .008), 0, .62, 0), 1.)
    for sx in (-.92, .92):
        for sz in (-.38, .38): R.add('wood', P(lathe([(.035, 0), (.05, .06), (.032, .16), (.05, .34), (.036, .50), (.05, .64)], 14), sx, 0, sz), 1.1)
    c = np.array([-.18, .80, .42]); a = np.linspace(0, 2 * np.pi, 49); e = np.c_[np.sin(a) * .29, 0 * a, np.cos(a) * .20]; tr = lathe([(0, 0), (.9, 0), (1., .06), (1.02, .06), (.92, -.0), (0, -.006)], 48); tr.v = tr.v * [.29, .25, .20]; R.add('metal', tr, 1.1, x=c[0], y=c[1] + .003, z=c[2], walk=False)
    for sg in (1, -1): R.add('gold', tube(curve([[sg * .27, .015, -.05], [sg * .33, .035, 0], [sg * .27, .015, .05]], 9), .006, 7), 1., x=c[0], y=c[1], z=c[2], walk=False)
    teapot(R, c[0] + .06, c[1] + .006, c[2] - .02, -155, .95); R.add('china', lathe([(0, 0), (.03, 0), (.045, .03), (.04, .06), (.032, .062)], 24), 1., x=c[0] - .15, y=c[1] + .006, z=c[2] - .06, walk=False); R.add('cloth', box(.16, .008, .11, .002), 1.2, x=c[0] - .10, y=c[1] + .005, z=c[2] + .09, ry=12, walk=False); R.add('metal', tube([[0, 0, 0], [0, .002, .09], [0, .001, .12]], [.002, .002, .009], 7), 1.2, x=c[0] - .10, y=c[1] + .017, z=c[2] + .04, ry=30, walk=False); R.spot('bandeja', c + [0, .06, 0], c + [.02, .55, .62], None, 34)
    g = np.random.default_rng(4); R.add('wood', box(.42, .025, .28, .006), .85, x=.75, y=.80, z=.30, ry=-10, walk=False); R.many('balloon', [ball(.036, 2).t(.72 + g.normal(0, .07), .86, .30 + g.normal(0, .05)) for _ in range(5)], [.8] * 5, walk=False); R.add('metal', box(.20, .022, .003, .001), 1.2, x=.80, y=.826, z=.41, ry=20, rx=80, walk=False); lf = cushion(.30, .13, .15, 2.6); R.add('wood', lf, 1.7, x=.95, y=.885, z=.62 - .0, ry=30, walk=False)
    for i in range(3): R.add('china', lathe([(0, 0), (.07, 0), (.12, .018), (.122, .020), (.07, .007), (0, .007)], 32), 1., x=.35, y=.80 + i * .010, z=.62 - .5, walk=False)
    chair(R, -.35, 1.20, 180, 'cloth'); chair(R, .85, 1.22, 172, 'cloth')
    # dresser with china
    P = at(-W + .26, 0, -.85, 90); R.add('wood', P(box(1.55, .88, .50, .014)), 1.); R.add('wood', P(box(1.62, .04, .55, .01), 0, .88, 0), 1.3); R.add('wood', P(box(1.55, 1.35, .03, .004), 0, .92, -.22), .6)
    for a in (-.50, 0, .50): R.add('wood', P(frame(.36, .60, .035, .02), a, .42, .255), 1.4); R.add('ivory', P(ball(.017), a + .14, .46, .275))
    for a in (-.76, .76): R.add('wood', P(box(.03, 1.40, .28, .006), a, .92, -.10), 1.1)
    R.add('wood', P(box(1.70, .08, .36, .012), 0, 2.32, -.09), 1.3)
    for j, y in enumerate((1.30, 1.75)):
        R.add('wood', P(box(1.50, .025, .26, .004), 0, y, -.10), 1.2)
        for i in range(6): R.add('china', P(lathe([(0, 0), (.08, .002), (.13, .016), (.133, .018), (.08, .010), (0, .008)], 32).t(rx=80), -.62 + i * .25, y + .155, -.16), [1., .9][i % 2], walk=False); R.add('china', P(lathe([(0, 0), (.022, 0), (.036, .045), (.034, .045), (.02, .004)], 18), -.62 + i * .25, y + .025, -.01), 1.1, walk=False)
    for i, (h_, r_) in enumerate(((.22, .07), (.19, .062), (.16, .055), (.13, .048))): R.add('china', P(lathe([(0, 0), (r_, 0), (r_ + .003, .01), (r_ + .003, h_ * .85), (r_ + .008, h_ * .86), (r_ + .006, h_ * .93), (.012, h_), (.014, h_ + .018), (0, h_ + .026)], 26), -.55 + i * .17, .92, .02), 1., walk=False)
    # fridge, sink
    P = at(W - .40, 0, -2.15 + .0, -90); R.add('ivory', P(cushion(.78, 1.62, .68, 9, 26), 0, .90, 0), 1.25); R.add('metal', P(tube(curve([[0, -.13, 0], [0, -.06, .04], [0, .06, .04], [0, .13, 0]], 12), .011, 8), .27, 1.05, .34), 1.2); R.add('metal', P(box(.30, .03, .012, .003), -.08, 1.45, .338), 1.1, walk=False); R.add('ink', P(box(.70, .10, .60, .01)), 1.)
    P = at(W - .30, 0, .15, -90); R.add('wood', P(box(1.5, .80, .54, .012)), .95); R.add('stone', P(box(1.58, .05, .60, .012), 0, .80, 0), 1.3); R.add('china', P(frame(.56, .36, .03, .05), .15, .83, .02, 0, -90), 1.2); R.add('ink', P(plane(.54, .34), .15, .853, .02), .6, walk=False); R.add('metal', P(tube(curve([[0, 0, 0], [0, .22, 0], [0, .28, .08], [0, .22, .15]], 12), .012, 8), .15, .85, -.22), 1.2)
    for a in (-.38, .38): R.add('wood', P(frame(.58, .56, .04, .02), a, .42, .27), 1.35)
    bottle(R, W - .35, .85, .75, .28); bottle(R, W - .25, .85, .64, .24, 1.4)
    # service door with the delivery
    doorway(R, B, 5.3, 'servico', w=.95, mat='wood', shut=True); P = at(2.75, 0, -1.55, -20) if False else at(.75, 0, -D + .36); R.add('wood', P(box(.60, .34, .42, .004)), 1.2)
    for y in (.06, .19): R.add('wood', P(box(.64, .09, .45, .004), 0, y, 0), .95)
    g = np.random.default_rng(8); R.many('balloon', [P(ball(.045, 2), g.uniform(-.22, .22), .36, g.uniform(-.14, .14)) for _ in range(12)], list(g.uniform(.7, 1.2, 12)), walk=False); R.many('leaf', [P(blade(.24, .035, .4, 1., 5), g.uniform(-.2, .2), .33, g.uniform(-.1, .1), g.uniform(0, 360)) for _ in range(12)], walk=False, two=True)
    R.add('wood', B(box(.24, .32, .014, .003), 4.35, 1.36, .012), .9, walk=False); c = B(M([[0, 0, 0]], [[0, 0, 0]]), 4.35, 1.51, .030).v[0]; R.node('tex_nota', c); R.add('tex', B(sheet(.19, .25, .03), 4.35, 1.505, .030), 1., walk=False); R.end(); R.add('metal', B(box(.07, .03, .014, .003), 4.35, 1.625, .030), 1.2, walk=False); R.wspot('nota', B, 4.35, 1.505, .62, 30)
    doorway(R, L, 1.8, 'hall', mat='wood')
    # pantry wall
    for j, y in enumerate((1.42, 1.86)):
        R.add('wood', F(box(2.7, .035, .24, .005), 3.3, y, .12), 1.25); [R.add('iron', F(tube(curve([[0, -.16, .01], [0, -.05, .06], [0, 0, .20]], 8), .009, 6), 3.3 + x, y), 1.2, walk=False) for x in (-1.1, 0, 1.1)]
        for i in range(9): x, h_ = 2.12 + i * .295, [.17, .21, .14, .19][(i + j) % 4]; v = F(M([[0, 0, 0]], [[0, 0, 0]]), x, y + .035, .12).v[0]; jar(R, *v, h_, [.056, .048, .066][i % 3], [5.8, 1.6, 3.6, 5.6, 2.5, 4.6, 6.6][(i * 3 + j) % 7], [6.4, 4.7, 5.9][i % 3])
    R.add('dye', F(lathe([(.185, 0), (.19, .02), (.175, .035), (.165, .02), (0, .02)], 40).t(rx=90), 3.3, 2.52, 0), 2.5, walk=False); R.node('tex_relogio2', (0, 0, 0)); R.add('tex', F(sheet(.33, .33, .1), 3.3, 2.52, .026), 1., walk=False); R.end()
    R.node('tex_calendario', (0, 0, 0)); R.add('tex', F(sheet(.27, .38, .1), 1.25, 1.72, .012), 1., walk=False); R.end(); hook_rack(R, F, 5.75, 1.72, .72, (('apron', 5.85), ('apron', 2.6)))
    for i, (x, z, k_) in enumerate(((2.95, 2.45, 1.), (2.50, 2.52, .85), (2.86, 2.05, .8))):
        sk = cushion(.44 * k_, .60 * k_, .38 * k_, 3.2, 22); sk.v[:, [0, 2]] *= (1 - .45 * np.clip((sk.v[:, 1] / (.30 * k_) - .55) / .45, 0, 1))[:, None] * (1 + .04 * np.sin(sk.v[:, 1:2] * 30 + sk.v[:, :1] * 14)); R.add('dye', sk, 6.72, x=x, y=.29 * k_, z=z, ry=20 * i); R.add('dye', lathe([(.05, 0), (.045, .03), (.10, .09), (.085, .09), (.03, .04)], 16), 6.6, x=x, y=.55 * k_, z=z, walk=False, two=True)
    R.add('straw', lathe([(0, 0), (.17, 0), (.22, .16), (.235, .17), (.225, .18), (.16, .02)], 30), 1., x=1.95, z=2.55, two=True); gp = np.random.default_rng(15); R.many('dye', [ball(.05, 2).t(1.95 + gp.normal(0, .08), .16 + gp.uniform(0, .05), 2.55 + gp.normal(0, .08)) for _ in range(12)], list(6.35 + gp.uniform(0, .3, 12)), walk=False)
    R.add('wood', tube([[-3.22, .30, 2.70], [-3.30, 1.55, 2.84]], .013, 8), 1.3, walk=False); R.many('straw', [tube([[-3.22 + a, .32, 2.70 + b], [-3.20 + a * 3.2, .02, 2.68 + b * 2]], .007, 4) for a in np.linspace(-.04, .04, 9) for b in (-.012, .012)], [1.2] * 18, walk=False)
    for i in range(3): v = Rt(M([[0, 0, 0]], [[0, 0, 0]]), 2.48 + i * .42, 1.14, .07).v[0]; plant(R, v[0], v[2], v[1], 'broad' if i % 2 else 'fern', .42, seed=70 + i, potmat='brick')
    gh = np.random.default_rng(31)
    for i in range(5): x = -2.95 + i * .20 if i < 3 else 1.2 + (i - 3) * .22; z = -D + .30; y0 = 2.62; R.many('leaf' if i % 2 else 'dye', [blade(gh.uniform(.16, .28), .018, .2, .1, 4).t(rx=gh.uniform(62, 88)).t(ry=gh.uniform(0, 360)).t(x, y0, z) for _ in range(16)], [1.] * 16 if i % 2 else [3.5] * 16, two=True, walk=False, cast=False); R.add('dye', tube([[x, y0 + .12, z], [x, y0 - .02, z]], .006, 5), 6.5, walk=False)
    R.spot('fogao', [-1.45, 1.1, -2.4], [-.4, 1.7, -.2], [-1.45, 1.15, -2.5], 45)
    y = 2.05; R.add('iron', tube([[.25, y + .2, .35], [.25, 3.2, .35]], .008, 6), 1.); R.add('china', lathe([(.03, .20), (.05, .17), (.22, .02), (.225, .0), (.20, .02), (.04, .16)], 32), .9, x=.25, y=y, z=.35, two=True); R.add('lamp', ball(.05, 2), 1., x=.25, y=y + .02, z=.35, cast=False); R.light(.25, y - .03, .35, 3.4, .10, key=True); R.light(.25, 2.75, .35, .9, .3)
    g = np.random.default_rng(6)
    for i in range(3): x = -.35 + i * .16; R.many('ivory', [ball(.026, 1).t(x + g.normal(0, .02), 2.55 - j * .045, -D + .16 + g.normal(0, .015)) for j in range(8)], [1.] * 8, walk=False)
    R.person('severino', .30, -.72, 10, 'hands')

@room(7.6, 6.4, 3.9)
def jardim(R):
    R.shell('terracotta', ceil=None); W, D = 3.8, 3.2; B, Rt, F, L = R.walls([[(0.02, 7.58, .62, 3.0)], [(.02, 3.0, .62, 3.0), gap(4.7)], [(4.2, 7.58, .62, 3.0)], [(.02, 6.38, .62, 3.0)]], mat='brick', trim='stone', dado=0, y1=3.0, corn=False, tone=.92)
    for pt, a, b in ((B, 0, 7.6), (Rt, 0, 3.0), (F, 4.2, 7.6), (L, 0, 6.4)): R.add('stone', pt(box(b - a, .05, .20, .010), (a + b) / 2, .58, .02), 1.25)
    for pt, a, b in ((Rt, 3.0, 6.4), (F, 0, 4.2)): R.add('stone', pt(box(b - a, .10, .12, .012), (a + b) / 2, 2.92, .03), 1.3)
    def glass(put, a, b, n):
        for i in range(n + 1): x = a + (b - a) * i / n; R.add('iron', put(box(.055, 2.42, .06, .006), x, .60, .0), 1.2)
        for y, t in ((.60, .08), (1.35, .035), (2.10, .035), (2.92, .09)): R.add('iron', put(box(b - a, t, .06, .006), (a + b) / 2, y, 0), 1.2)
        R.add('night', put(sheet(b - a, 2.36, .3), (a + b) / 2, 1.80, -.03), 1., cast=False)
        w = (b - a) / n
        for i in range(n):
            t = np.linspace(0, np.pi, 13); R.add('iron', put(tube(np.c_[np.cos(t) * w / 2, np.sin(t) * w * .42, 0 * t], .010, 6), a + w * (i + .5), 2.45, 0), 1.2, walk=False)
    glass(B, .03, 7.57, 7); glass(Rt, .03, 3.0, 3); glass(F, 4.2, 7.57, 3); glass(L, .03, 6.37, 6)
    # glass roof
    for i in range(9): x = -W + 7.6 * i / 8; R.add('iron', tube(curve([[x, 2.98, -D], [x, 3.55, -D * .5], [x, 3.75, 0], [x, 3.55, D * .5], [x, 2.98, D]], 18), .024, 6), 1.1, cast=False)
    for z, y in ((0, 3.75), (-1.6, 3.55), (1.6, 3.55)): R.add('iron', tube([[-W, y, z], [W, y, z]], .020, 6), 1.1, cast=False)
    c_ = curve([[0, 2.98, -D], [0, 3.55, -D * .5], [0, 3.75, 0], [0, 3.55, D * .5], [0, 2.98, D]], 18); xx = np.linspace(-W, W, 20); V = np.concatenate([np.c_[xx, np.full(20, c[1] + .02), np.full(20, c[2])] for c in c_]); R.add('night', M(V, orient(V, grid_f(20, 18), np.tile([0, -1., 0], (len(V), 1)))), 1., cast=False)
    R.moon((.35, -1, .30), 1.05)
    for sx in (-1, 1): V = np.array([[sx * (W + .02), 2.98, 0.]] + [[sx * (W + .02), c[1], c[2]] for c in c_]); fc = np.array([[0, i, i + 1] for i in range(1, len(V) - 1)]); R.add('night', M(V, orient(V, fc, np.tile([-sx, 0, 0.], (len(V), 1)))), 1., cast=False); [R.add('iron', tube([[sx * W, 2.98, z], [sx * W, np.interp(z, c_[:, 2], c_[:, 1]), z]], .016, 6), 1.1, cast=False) for z in (-1.6, 0, 1.6)]
    ivy(R, Rt, 3.05, 4.0, 0, 2.95, seed=1); ivy(R, Rt, 5.42, 6.35, 0, 2.9, seed=2); ivy(R, F, .2, 1.9, 0, 2.95, seed=3); ivy(R, F, 2.7, 4.1, 0, 2.7, seed=4)
    gb = np.random.default_rng(44); R.many('dye', [F(blade(.055, .024, .2, .5, 4, .3).t(ry=k * 72), x + gb.normal(0, .012), y + gb.normal(0, .012), .10 + gb.uniform(0, .04), 0) if False else F(blade(.050, .024, .2, .5, 4, .3).t(rx=90).t(rz=k * 72), x, y, .10) for x, y in zip(gb.uniform(.2, 4.0, 46), gb.uniform(1.2, 2.85, 46)) for k in range(5)], list(np.repeat(2.55 + gb.uniform(0, .35, 46), 5)), two=True, walk=False, cast=False)
    bulbs(R, (-3.7, 2.95, -2.9), (3.6, 2.92, 2.9), .38, 17, 3); bulbs(R, (-3.7, 2.95, 2.9), (3.7, 2.95, -2.9), .38, 17, 2)
    # tea for two in wicker chairs
    Pt = at(-1.75, 0, 1.55); R.add('iron', Pt(lathe([(0, .70), (.40, .70), (.41, .715), (.40, .73), (0, .73)], 36)), 1.3); R.add('iron', Pt(lathe([(.20, 0), (.18, .02), (.03, .05), (.022, .4), (.04, .70)], 16)), 1.2); R.add('dye', Pt(lathe([(.275, .731), (.27, .736), (0, .739)], 40)), 5.85, walk=False); cup(R, -1.92, .737, 1.42); cup(R, -1.58, .737, 1.70); teapot(R, -1.72, .737, 1.60, 40, .8); flowers(R, -1.95, .737, 1.68, .45, 4.7, 8, n=14)
    for x_, z_, r_ in ((-2.45, 1.75, 105), (-1.15, 1.10, -58)):
        Pc = at(x_, 0, z_, r_); tb = np.linspace(-2.2, 2.2, 26); nu, nv = 26, 9; u_, v_ = np.meshgrid(tb, np.linspace(0, 1, nv)); rr = .27 + .05 * v_; hh = .40 + v_ * (.20 + .34 * np.cos(u_ / 2.2 * 1.57) ** .8); V = np.c_[(np.sin(u_) * rr).ravel(), hh.ravel(), (-np.cos(u_) * rr).ravel()]; R.add('straw', Pc(M(V, orient(V, grid_f(nu, nv), V * [1, 0, 1]))), 1., two=True); R.add('straw', Pc(tube(np.c_[np.sin(tb) * .32, .40 + .20 + .34 * np.cos(tb / 2.2 * 1.57) ** .8, -np.cos(tb) * .32], .020, 8)), 1.15); R.add('straw', Pc(lathe([(0, .38), (.27, .38), (.285, .40), (.27, .42), (0, .42)], 30)), .95); R.add('dye', Pc(cushion(.44, .09, .42, 3.4), 0, .455, 0), 2.6); [R.add('straw', Pc(tube([[a * .20, 0, b * .20], [a * .19, .39, b * .19]], .018, 8)), .85) for a in (1, -1) for b in (1, -1)]
    for i, (x_, z_, t_) in enumerate(((.95, -2.55, 2.7), (-.72, -1.0, 1.7), (1.12, -1.05, 2.75), (-.2, 2.75, 2.6), (3.35, 2.15, 5.85), (-3.45, 2.0, 1.65))): flowers(R, x_, .0, z_, 1.15, t_, 20 + i, 'brick', 22)
    # fountain
    P = at(.2, 0, -1.35); R.add('stone', P(lathe([(.72, 0), (.76, .04), (.70, .08), (.70, .34), (.78, .38), (.78, .44), (.66, .44), (.64, .16), (0, .14)], 40)), 1.2); R.add('water', P(lathe([(0, .375), (.655, .375)], 36)), 1., walk=False, cast=False); R.add('stone', P(lathe([(.14, .14), (.10, .30), (.07, .52), (.10, .68), (.12, .72), (.34, .80), (.36, .84), (.30, .84), (.06, .78), (.05, .95), (.09, 1.02), (.05, 1.10), (0, 1.13)], 28)), 1.25); R.add('water', P(lathe([(.06, .825), (.31, .825)], 28)), 1.1, walk=False, cast=False); R.node('fx', (0, 0, 0)); a = np.linspace(0, 6.283, 14, endpoint=False); R.many('water', [P(tube(curve([[np.sin(q) * .33, .83, np.cos(q) * .33], [np.sin(q) * .40, .72, np.cos(q) * .40], [np.sin(q) * .43, .38, np.cos(q) * .43]], 8), .005, 5)) for q in a], [1.6] * 14, cast=False, walk=False); R.end(); R.spot('fonte', [.2, .95, -1.35], [-1.1, 1.55, .35], [.2, .65, -1.35], 40)
    # potting bench
    P = at(-2.95, 0, -1.55, 90); R.add('wood', P(box(1.7, .05, .62, .008), 0, .80, 0), 1.2); R.add('wood', P(box(1.6, .03, .52, .006), 0, .28, 0), .95)
    for sx in (-.76, .76):
        for sz in (-.24, .24): R.add('wood', P(box(.06, .80, .06, .006), sx, 0, sz), 1.)
    c = P(M([[-.35, .85, .02]], [[0, 0, 0]])).v[0]; k = 1.0; pot = lathe([(0, 0), (.075, 0), (.085, .015), (.115, .15), (.135, .16), (.135, .195), (.118, .195), (.112, .165), (.098, .095), (0, .095)], 32); R.add('china', M(pot.v, pot.f), .85, x=c[0], y=c[1], z=c[2], walk=False)
    g = np.random.default_rng(12); s_ = plane(.22, .22, .012); rr = np.hypot(s_.v[:, 0], s_.v[:, 2]); s_.v[:, 1] = .014 * np.cos(np.clip(rr / .11, 0, 1) * 1.57) + g.normal(0, .0022, len(s_.v)); s_.v[:, [0, 2]] *= np.minimum(1, .104 / np.maximum(rr, 1e-6))[:, None]; s_.uv = None; R.node('terra', c + [0, .170, 0]); R.add('soil', s_, 1.1, x=c[0], y=c[1] + .170, z=c[2], walk=False); R.end(); plant(R, c[0], c[2], c[1] + .15, 'orchid', .95, False, seed=3)
    gem = lathe([(0, -.030), (.030, 0), (.030, .004), (.018, .014), (0, .014)], 9); gem = M(gem.v * 1.05, gem.f).hard(); R.node('joia', c + [.0, .150, .052]); R.add('gem', gem, 1.4, x=c[0] + .055 * np.sin(np.pi / 2), y=c[1] + .150, z=c[2] + .02, rx=20, walk=False); R.end()
    R.many('soil', [ball(g.uniform(.004, .010), 1).t(c[0] + g.normal(0, .11) + .05, .853, c[2] + g.normal(0, .12)) for _ in range(40)], walk=False); R.spot('vaso', c + [.02, .20, 0], c + [.52, .62, .20], c + [.02, .20, 0], 32)
    # gloves
    R.node('item_luvas', P(M([[.37, .86, .08]], [[0, 0, 0]])).v[0])
    for i, (a, b, r_) in enumerate(((.28, .05, 20), (.46, .10, -28))):
        c2 = P(M([[a, .862, b]], [[0, 0, 0]])).v[0]; G = [cushion(.085, .024, .10, 3)] + [tube([[x, 0, -.035], [x * 1.15, .004, -.085], [x * 1.2, .001, -.105 - .014 * (1 - abs(x) / .04)]], [.0105, .010, .006], 9) for x in (-.032, -.011, .011, .032)] + [tube([[.034, 0, .015], [.062, .004, -.010], [.074, .0, -.036]], [.011, .010, .006], 9), lathe([(.030, 0), (.034, .02), (.040, .075), (.037, .075), (.028, .02)], 18).t(rx=90).t(0, 0, .035)]; G[-1].v[:, 1] *= .42
        R.many('leather', [m.t(ry=90 + r_).t(*c2) for m in G], [1.5] * len(G), walk=False)
    R.end(); c = P(M([[.37, .86, .08]], [[0, 0, 0]])).v[0]; R.spot('luvas', c, c + [.42, .52, .12], None, 30)
    cn = at(*P(M([[.70, .85, -.10]], [[0, 0, 0]])).v[0], 20); R.add('metal', cn(lathe([(0, 0), (.09, 0), (.092, .01), (.085, .17), (.06, .19), (.055, .19)], 28)), 1., walk=False); R.add('metal', cn(tube([[.08, .04, 0], [.17, .12, 0], [.25, .22, 0]], [.018, .012, .010], 10)), 1., walk=False); R.add('metal', cn(tube(curve([[-.07, .16, 0], [-.12, .22, 0], [-.02, .27, 0], [.05, .19, 0]], 14), .007, 7)), 1., walk=False)
    for i, a in enumerate((-.55, -.1, .35, .62)): R.add('brick', P(lathe([(0, 0), (.07, 0), (.10, .14), (.112, .14), (.112, .17), (.095, .17), (.088, .14)], 22), a, .31, 0), .9 + .1 * i, walk=False)
    # iron bench
    P = at(3.12, 0, -.20, -90); R.many('iron', [P(box(1.3, .018, .045, .003), 0, .44, -.18 + i * .065) for i in range(7)], [1.4] * 7)
    for sx in (-.62, .62): R.add('iron', P(tube(curve([[sx, 0, .24], [sx, .24, .16], [sx, .44, .22], [sx, .64, .20], [sx, .66, -.05], [sx, .60, -.22]], 20), .016, 8)), 1.4); R.add('iron', P(tube(curve([[sx, 0, -.26], [sx, .44, -.20], [sx, .92, -.32]], 12), .016, 8)), 1.4)
    t = np.linspace(-1, 1, 24); R.add('iron', P(tube(np.c_[t * .62, .92 + .10 * np.cos(t * 1.57), -.32 + 0 * t], .014, 8)), 1.4); R.many('iron', [P(tube([[x, .46, -.21], [x, .92 + .10 * np.cos(x / .62 * 1.57), -.32]], .007, 6)) for x in np.linspace(-.5, .5, 11)], [1.4] * 11)
    # jungle
    spots = [(-3.3, 2.7, 'palm', 1.25), (3.25, -2.7, 'palm', 1.3), (-3.35, -2.75, 'broad', 1.35), (3.35, -1.6, 'fern', 1.2), (1.75, -2.75, 'broad', 1.15), (-1.35, -2.8, 'fern', 1.25), (-2.35, -2.8, 'palm', .85), (-3.35, .1, 'broad', 1.1), (-3.3, 1.15, 'fern', 1.1), (-1.9, 2.75, 'broad', 1.2), (-.6, 2.85, 'fern', 1.05), (3.3, 2.85, 'broad', 1.0), (.5, 2.85, 'fern', .8)]
    for i, (x, z, kd, k_) in enumerate(spots): plant(R, x, z, 0, kd, k_, seed=20 + i, potmat=['china', 'brick', 'stone'][i % 3])
    g = np.random.default_rng(7)
    for i in range(9):
        x = g.uniform(-3.4, 3.4); z = [-3.05, 3.05][i % 2] if i < 6 else g.uniform(-2.4, 2.4); L_ = []; y0 = 3.0 if i < 6 else 3.5
        for j in range(18): L_.append(blade(g.uniform(.06, .11), .028, .4, .2, 4).t(rx=60).t(x + .05 * np.sin(j * .9 + i), y0 - j * .065, z + .03 * np.cos(j * 1.7), j * 137))
        R.many('leaf', L_, list(g.uniform(.7, 1.3, 18)), two=True, cast=False, walk=False)
    for i, (x, z) in enumerate(((-1.7, .4), (1.6, -1.0), (.2, 1.7))):
        y = 2.35 + .1 * i; R.add('iron', tube([[x, y + .22, z], [x, 3.62, z]], .005, 5), 1., cast=False); R.add('iron', lathe([(.09, .16), (.02, .23), (0, .24)], 6), 1.2, x=x, y=y, z=z, cast=False); R.add('iron', lathe([(0, -.012), (.075, -.012), (.075, 0)], 6), 1.2, x=x, y=y, z=z, cast=False); R.add('lamp', lathe([(.062, 0), (.078, .16)], 6), .8, x=x, y=y, z=z, cast=False); R.light(x, y + .08, z, [1.7, 1.5, 1.7][i], .08, key=i == 0)
    doorway(R, Rt, 4.7, 'hall', glass=True, mat='boiserie'); rug(R, 0, 0, .01, .01, 0, 'round') if False else None; R.person('celeste', 1.35, .55, -65, 'clasp')

@room(7.0, 6.0, 3.3)
def quarto(R):
    R.shell('planks', beams=0, ctone=.95); W, D = 3.5, 3.0; B, Rt, F, L = R.walls([[(4.35, 5.85, .60, 2.65)], [], [gap(5.4)], []], mat='floral', dado=.90, dadomat='boiserie', trim='boiserie'); R.window(B, 5.1, 1.5, .60, 2.05, 2, 4, 'lace', mat='boiserie'); beam(R, 1.6, .75, 1.5, 1.85, -2.95, (-.2, -.62, 1), 2.8); R.moon((-.2, -.62, 1), 1.4)
    # canopy bed, head against the left wall
    P = at(-2.25, 0, -.55, 90); w, l = 1.75, 2.15
    for sx in (-1, 1):
        for sz in (-1, 1): R.add('darkwood', P(lathe([(.045, 0), (.06, .04), (.04, .12), (.055, .30), (.055, .55), (.03, .62), (.045, .90), (.026, 1.4), (.034, 2.15), (.05, 2.20), (.02, 2.26), (0, 2.34)], 16), sx * w / 2, 0, sz * l / 2), 1.15)
        R.add('darkwood', P(box(.05, .20, l, .008), sx * w / 2, .30, 0), 1.1); R.add('darkwood', P(box(.05, .06, l, .008), sx * w / 2, 2.14, 0), 1.1)
    for sz in (-1, 1): R.add('darkwood', P(box(w, .20, .05, .008), 0, .30, sz * l / 2), 1.1); R.add('darkwood', P(box(w, .06, .05, .008), 0, 2.14, sz * l / 2), 1.1)
    t = np.linspace(-1, 1, 24); R.add('darkwood', P(extrude([(-w / 2, 0)] + [(q * w / 2, .62 + .22 * np.cos(q * 1.57)) for q in t] + [(w / 2, 0)], .05), 0, .40, -l / 2), 1.2); R.add('cloth', P(cushion(w - .06, .26, l - .08, 7, 26), 0, .56, 0), 1.1); q = plane(w + .22, l * .72, .05); u = np.abs(q.v[:, 0]) - (w / 2 - .04); g = np.random.default_rng(2); q.v[:, 1] = np.where(u > 0, -u * 2.4, 0) + .012 * np.sin(q.v[:, 0] * 9 + 1) * np.sin(q.v[:, 2] * 7); q.v[:, 0] = np.where(u > 0, np.sign(q.v[:, 0]) * (w / 2 + .01 + .012 * np.sin(q.v[:, 2] * 22)), q.v[:, 0]); q.uv = None; R.add('velvet', P(q, 0, .715, .26), 1.15, two=True)
    for sx in (-.40, .40):
        if sx > 0: R.node('travesseiro', P(M([[sx, .70, -.98]], [[0, 0, 0]])).v[0])
        R.add('cloth', P(cushion(.66, .18, .42, 2.8), sx, .76, -.78, 0, -18), 1.25, cast=sx < 0); R.end()
    hk = plane(.22, .20, .02); hk.v[:, 1] += .006 * np.sin(hk.v[:, 0] * 40) * np.sin(hk.v[:, 2] * 33 + 1); hk.uv = None; R.add('dye', P(hk, .36, .712, -.72, 24), 14.95, two=True, walk=False); vb = [ball(.011, 1).t(.36 + .02 * np.cos(q * 1.257), .722, -.72 + .02 * np.sin(q * 1.257)) for q in range(5)]; R.many('dye', [P(b) for b in vb], [14.45] * 5, walk=False)
    nu = 60; a = np.linspace(-1, 1, nu); cp = []
    for y in np.linspace(0, 1, 5): cp.append(np.c_[a * w / 2, 2.20 + .16 * np.cos(a * 1.57) - 0 * y + 0 * a, np.full(nu, (y - .5) * l)])
    V = np.concatenate(cp); R.add('lace', P(M(V, orient(V, grid_f(nu, 5), np.tile([0, 1., 0], (len(V), 1))))), 1.1, two=True, cast=False)
    for sx in (-1, 1):
        for sz in (-1, 1): u, v = np.meshgrid(np.linspace(0, 1, 26), np.linspace(0, 1, 22)); wd = .52 * (1 - .55 * np.exp(-((v - .62) / .2) ** 2)); X = sx * (w / 2 + .02 + .022 * np.sin(u * 30)); Z = sz * (l / 2 - .03) - sz * u * wd; Y = 2.18 - v * 1.86; V = np.c_[X.ravel(), Y.ravel(), Z.ravel()]; R.add('lace', P(M(V, orient(V, grid_f(26, 22), np.tile([sx, 0, 0.], (len(V), 1))))), 1.1, two=True, cast=False)
    # nightstand
    x, z = -3.18, 1.02; R.add('darkwood', box(.46, .58, .44, .01), 1.1, x=x, z=z); R.add('stone', box(.50, .025, .48, .008), 1.35, x=x, y=.58, z=z); R.add('darkwood', frame(.30, .16, .025, .016), 1.4, x=x + .232, y=.46, z=z, ry=90); R.add('gold', ball(.014), 1., x=x + .25, y=.46, z=z); table_lamp(R, x - .08, .605, z - .10, 1.0, .85)
    c = np.array([x + .13, .605, z + .10]); R.node('item_sonifero', c); R.add('metal', lathe([(0, 0), (.040, 0), (.040, .036), (.037, .036), (.037, .004)], 32), 1., x=c[0], y=c[1], z=c[2], walk=False); R.add('ivory', lathe([(0, .024), (.0368, .020)], 24), 1.2, x=c[0], y=c[1], z=c[2], walk=False); R.node('tampa', c + [0, .036, 0]); R.add('metal', lathe([(.042, -.012), (.042, .004), (.039, .007), (0, .007)], 32), 1.1, x=c[0], y=c[1] + .036, z=c[2], walk=False); R.node('tex_rotulo@tampa', c + [0, .036, 0]); R.add('tex', plane(.062, .062, .02), 1., x=c[0], y=c[1] + .0445, z=c[2], ry=90, walk=False); R.end(); R.add('glass', lathe([(0, 0), (.028, 0), (.032, .10), (.030, .10), (.026, .006), (0, .006)], 24), 1., x=x - .12, y=.605, z=z + .13, cast=False, walk=False); R.spot('sonifero', c, c + [.34, .30, .02], None, 26)
    # vanity
    P = at(W - .30, 0, .25, -90); R.add('darkwood', P(box(1.25, .04, .50, .01), 0, .74, 0), 1.3)
    for sx in (-.45, .45): R.add('darkwood', P(box(.32, .46, .44, .01), sx, .28, 0), 1.05); [R.add('darkwood', P(frame(.22, .15, .02, .014), sx, y, .222), 1.45) for y in (.40, .62)]; [R.add('gold', P(ball(.012), sx, y, .238)) for y in (.40, .62)]; [R.add('darkwood', P(lathe([(.014, 0), (.026, .28)], 9), sx + a, 0, b), 1.) for a in (-.13, .13) for b in (-.18, .18)]
    a = np.linspace(0, 2 * np.pi, 49); ov = lambda r_: np.c_[np.sin(a) * .30 * r_, np.cos(a) * .40 * r_, 0 * a]; R.add('gold', P(tube(ov(1.05), .024, 10, caps=False), 0, 1.28, -.18), 1.); V = np.r_[[[0, 0, 0]], ov(1.)[:-1]]; R.add('mirror', P(M(V, orient(V, [[0, i + 1, (i + 1) % 48 + 1] for i in range(48)], np.tile([0, 0, 1.], (49, 1)))), 0, 1.28, -.175), 1.); [R.add('darkwood', P(tube([[sx, .78, -.19], [sx, 1.30, -.19]], .014, 8)), 1.3) for sx in (-.35, .35)]
    for i, (sx, sz, h_, r_) in enumerate(((-.46, -.08, .11, .028), (-.38, .02, .075, .034), (-.52, .06, .09, .022))): R.add('gem' if i != 1 else 'glass', P(lathe([(0, 0), (r_, 0), (r_ * 1.1, h_ * .3), (r_ * .8, h_ * .6), (.008, h_ * .7), (.008, h_ * .8)], 8 if i == 0 else 20), sx, .78, sz), .9, walk=False, cast=False); R.add('gold', P(ball(.013), sx, .78 + h_ * .9, sz), 1., walk=False)
    J = at(*P(M([[.28, .78, .02]], [[0, 0, 0]])).v[0], -90); R.node('item_joias', J(M([[0, 0, 0]], [[0, 0, 0]])).v[0]); R.add('darkwood', J(box(.26, .015, .18, .003)), 1.2, walk=False)
    for sg in (1, -1): R.add('darkwood', J(box(.26, .075, .010, .002), 0, .01, sg * .085), 1.4, walk=False); R.add('darkwood', J(box(.010, .075, .18, .002), sg * .125, .01, 0), 1.4, walk=False)
    R.add('velvet', J(cushion(.24, .03, .16, 6), 0, .026, 0), 1.3, walk=False); hp = J(M([[0, .087, -.09]], [[0, 0, 0]])).v[0]; R.node('caixa_tampa', hp); R.add('darkwood', J(box(.27, .028, .19, .008), 0, .087, 0), 1.5, walk=False); R.add('gold', J(box(.03, .03, .006, .002), 0, .075, .094), 1., walk=False); R.node('item_joias', J(M([[0, 0, 0]], [[0, 0, 0]])).v[0])
    e = J(M([[-.05, .050, .02]], [[0, 0, 0]])).v[0]; R.add('ivory', ball(.0085, 2), 1.3, x=e[0], y=e[1], z=e[2], walk=False); R.add('gold', tube(curve([[0, .008, 0], [.006, .014, .002], [.015, .011, .004], [.019, .003, .004]], 10), .0016, 7), 1.1, x=e[0], y=e[1], z=e[2], walk=False); pr_ = J(M([[.05, .046, 0]], [[0, 0, 0]])).v[0]; tt = np.linspace(0, 6.283, 34, endpoint=False); R.many('ivory', [ball(.0045, 1).t(pr_[0] + np.sin(q) * .045, pr_[1] + .002, pr_[2] + np.cos(q) * .036) for q in tt], [1.2] * 34, walk=False); R.end(); c = J(M([[0, .06, 0]], [[0, 0, 0]])).v[0]; R.spot('joias', c, c + [-.42, .42, .05], None, 28)
    R.add('velvet', P(lathe([(0, .40), (.20, .40), (.225, .43), (.225, .47), (.19, .50), (0, .505)], 30), 0, 0, .62), 1.1); R.add('darkwood', P(lathe([(.14, 0), (.05, .06), (.04, .30), (.18, .40)], 20), 0, 0, .62), 1.1); table_lamp(R, W - .30, .78, .78, .8, .75)
    # writing desk with the drawer
    P = at(1.55 - .0, 0, D - .32, 180); R.add('darkwood', P(box(1.15, .03, .54, .008), 0, .75, 0), 1.3)
    for sx in (-.52, .52): R.add('darkwood', P(box(.05, .15, .48, .005), sx, .60, 0), 1.); [R.add('darkwood', P(lathe([(.013, 0), (.024, .30), (.018, .60)], 10), sx, 0, b), 1.1) for b in (-.20, .20)]
    R.add('darkwood', P(box(1.0, .15, .02, .004), 0, .60, -.23), .9); R.add('darkwood', P(box(.04, .15, .46, .004), .0 - .24, .60, 0), 1.); R.add('darkwood', P(box(.04, .15, .46, .004), .24, .60, 0), 1.); R.add('darkwood', P(box(1.05, .30, .16, .008), 0, .78, -.18), 1.1); [R.add('darkwood', P(box(.24, .12, .02, .003), a, b, -.095), 1.5) for a in (-.36, -.11, .14, .39) for b in (.79, .925)]
    for a, nm in ((-.375, None), (.375, None), (0, 'gaveta')):
        w_ = .26 if nm is None else .43; c = P(M([[a, .60, .23]], [[0, 0, 0]])).v[0]
        if nm: R.node(nm, c)
        R.add('darkwood', P(box(w_, .135, .022, .005), a, .608, .245), 1.5, walk=False); R.add('gold', P(ball(.014), a, .675, .265), 1., walk=False)
        if nm:
            R.add('wood', P(box(w_ - .02, .012, .40, .003), a, .612, .04), 1.2, walk=False); [R.add('wood', P(box(.010, .09, .40, .002), a + sg * (w_ / 2 - .015), .615, .04), 1.1, walk=False) for sg in (1, -1)]; c2 = P(M([[a, .632, .10]], [[0, 0, 0]])).v[0]; R.node('tex_recibo@gaveta', c); R.add('tex', P(plane(.20, .15, .03), a, .634, .09, 6), 1., walk=False); R.node(nm, c); R.many('ivory', [P(box(.16, .002, .11, .0004), a - .08, .6255 + i * .002, .0, 14 * i) for i in range(3)], walk=False); R.end(); R.spot('gaveta', c2, P(M([[0, 1.32, .66]], [[0, 0, 0]])).v[0], P(M([[0, .65, .28]], [[0, 0, 0]])).v[0], 34)
    chair(R, 1.0, D - 1.15, 20, 'velvet'); R.add('leather', P(box(.30, .010, .22, .003), .05, .78, .08), 1., walk=False); R.add('gold', P(lathe([(0, 0), (.02, 0), (.022, .03), (.01, .036)], 14), .36, .78, .08), 1., walk=False)
    # wardrobe, pictures, rug
    P = at(-1.1, 0, -D + .33, 0); R.add('darkwood', P(box(1.5, 2.2, .58, .014)), 1.); R.add('darkwood', P(box(1.62, .10, .68, .014), 0, 2.2, 0), 1.35); R.add('darkwood', P(box(1.58, .10, .64, .012)), 1.2); t = np.linspace(-1, 1, 22); R.add('darkwood', P(extrude([(-.7, 0)] + [(q * .7, .22 * np.cos(q * 1.57)) for q in t] + [(.7, 0)], .06), 0, 2.29, .26), 1.2)
    for sx in (-.37, .37): R.add('darkwood', P(frame(.56, 1.86, .05, .026), sx, 1.16, .29), 1.4); R.add('gold', P(ball(.018), sx * .16, 1.12, .32), 1.)
    R.add('mirror', P(sheet(.54, 1.80, .3), .37, 1.16, .293), .8, walk=False); plant(R, 3.1, -2.55, 0, 'fern', .95, seed=31); rug(R, .55, .15, 2.9, 2.2); picture(R, Rt, 1.35, 1.75, .55, .70, 'paisagem2'); picture(R, L, 2.2 - .0, 1.95, .50, .62, 'casamento') if False else None; picture(R, F, 1.95 + .0, 1.95, .72, .54, 'casamento', 'casamento', hinge=-1); R.many('leaf', [F(M(ball(.017, 2).v * [1, 1, .22], ball(.017, 2).f).t(.019 * np.cos(q * 1.5708 + .5), .019 * np.sin(q * 1.5708 + .5), 0), 1.95, 1.97, .008) for q in range(4)], [1.5] * 4, walk=False); R.add('leaf', F(tube([[0, 0, 0], [.004, -.03, 0], [.014, -.055, 0]], [.003, .003, .003], 6), 1.95, 1.97, .008), 1.2, walk=False); R.add('gold', F(ball(.006, 1), 1.95, 1.97, .014), 1.6, walk=False); R.wspot('casamento', F, 1.95, 1.9, 1.35, 34); sconce(R, Rt, 4.6, 1.85, .45)
    doorway(R, F, 5.4, 'hall', mat='boiserie', theme='galeria')
    for i, (x_, k_, t_) in enumerate(((-1.45, 1., 2.6), (-.78, 1.15, 5.8), (-1.45, .8, .6))): R.add('dye', lathe([(0, 0), (.19 * k_, 0), (.19 * k_, .15), (.20 * k_, .15), (.20 * k_, .19), (0, .195)], 34), t_, x=x_, y=2.31 + (.195 if i == 2 else 0), z=-2.78, walk=False); R.add('dye', lathe([(.1915 * k_, .06), (.1915 * k_, .085)], 34), [4.75, 2.6, 5.8][i], x=x_, y=2.31 + (.195 if i == 2 else 0), z=-2.78, walk=False)
    armchair(R, 2.62, -1.75, -42, 'velvet', 1.05, .92); side_table(R, 2.05, -2.45, .22, .56); flowers(R, 2.05, .56, -2.45, .85, 5.8, 6); pile(R, 1.98, .562, -2.30, 2, 8, .6) if False else None
    flowers(R, *at(1.55, 0, D - .32, 180)(M([[-.36, 1.08, -.18]], [[0, 0, 0]])).v[0], .55, 2.75, 9, n=16); R.add('book', box(.22, .035, .16, .004), 1.3, x=-1.75, y=.75, z=-.25, ry=24, walk=False)
    for i, a in enumerate((-8, 14)): R.add('dye', cushion(.085, .055, .23, 2.8, 14), 2.65, x=-.98 + i * .13, y=.030, z=-.05 + i * .03, ry=80 + a, walk=False); R.add('dye', ball(.022, 1), 5.85, x=-.90 + i * .13, y=.062, z=-.05 + i * .03, walk=False)
    picture(R, L, 1.1, 1.85, .46, .60, 'botanica'); picture(R, F, 3.7, 1.95, .62, .48, 'paisagem1'); chandelier(R, .4, .1, 2.45, 6, .38, 2.6); R.spot('cama', [-2.0, .9, -.5], [.3, 1.8, 1.2], [-2.2, .95, -.5], 46)

@room(30, 26, 12)
def fachada(R):
    g = np.random.default_rng(3); m = plane(30, 20, .26); m.uv = None; m.v[:, 1] = -.02 + .05 * np.sin(m.v[:, 0] * .7) * np.sin(m.v[:, 2] * .5) * np.clip((np.abs(m.v[:, 0]) - 2) / 3, 0, 1); R.add('grass', m, 1.); p = plane(2.6, 14.5, .12); p.uv = None; R.add('cobble', p, 1.1, y=.015, z=3.6)
    z0 = -4.2; w = 13.; put = R.wall((-w / 2, z0), (w / 2, z0), [(6.5 - .8, 6.5 + .8, .5, 3.3)] + [(a - .55, a + .55, 1.35, 3.25) for a in (1.6, 3.9, 9.1, 11.4)] + [(a - .55, a + .55, 5.0, 7.1) for a in (1.6, 3.9, 6.5, 9.1, 11.4)], 'plaster', 0, 7.9, dado=0, step=.18, skirt=False, corn=False, tone=1.25); L = lambda *a, **k: R.light(*a, **k)
    R.add('stone', put(box(w + .1, .62, .10, .02), w / 2, 0, .04), .9); R.add('stone', put(box(w + .2, .16, .16, .02), w / 2, 4.05, .06), 1.2); R.add('stone', put(box(w + .5, .30, .34, .03), w / 2, 7.75, .12), 1.3)
    for q in (0.12, 5.2 - .4, 8.2, w - .12): R.add('stone', put(box(.34, 7.3, .12, .015), q, .55, .05), 1.15)
    lit = {(9.1, 0): 1., (1.6, 1): .6, (6.5, 1): .9, (11.4, 1): .0, (3.9, 0): 1.1, (11.4, 0): .75, (1.6, 0): .0, (3.9, 1): 0, (9.1, 1): .55}
    for (a, f_), p_ in lit.items():
        y, h = (1.35, 1.9) if f_ == 0 else (5.0, 2.1); R.add('stone', put(frame(1.1, h, .13, .07), a, y + h / 2, .01), 1.35); t = np.linspace(-1, 1, 18); R.add('stone', put(extrude([(-.72, 0)] + [(q * .72, .24 * np.cos(q * 1.57)) for q in t] + [(.72, 0)], .12), a, y + h + .10, .06), 1.3); R.add('lamp' if p_ else 'night', put(sheet(1.1, h, .25), a, y + h / 2, -.10), .35 + .5 * p_, cast=False)
        for i in (-.18, .18): R.add('darkwood', put(box(.042, h, .04, .004), a + i * 1.02, y, -.05), 1.5)
        for i in range(1, 5): R.add('darkwood', put(box(1.1, .036, .035, .004), a, y + h * i / 5, -.05), 1.5)
        for sg in (1, -1):
            ns = int((h - .16) / .088); S = join(*[box(.055, h, .04, .004).t(x_, 0, 0) for x_ in (-.2225, .2225)], *[box(.40, .07, .038, .004).t(0, y_, 0) for y_ in (0, h * .5 - .035, h - .07)]); sl = join(*[box(.39, .070, .010, .002, False).t(rx=-34).t(0, .10 + j * .088, 0) for j in range(ns)]); fp = lambda m, tn: R.add('book', put(m.t(sg * .25, 0, 0, 0).t(0, 0, 0, -sg * 24), a + sg * .60, y, .10), tn); fp(S, 1.2); fp(sl, .95)
        if not f_:
            R.add('stone', put(box(1.25, .20, .26, .012), a, y - .36, .20), 1.05); gf = np.random.default_rng(int(a * 10)); FL, FT = [], []
            for k_ in range(30):
                x_, y_, z_ = a + gf.uniform(-.56, .56), y - .10 + gf.uniform(0, .20), .20 + gf.uniform(-.09, .12); t_ = [2.7, 1.7, 5.85][k_ % 3]
                for e_ in range(5): FL.append(put(blade(.090, .042, .2, .6, 4, .3).t(ry=e_ * 72 + k_ * 9), x_, y_, z_)); FT.append(t_)
            R.many('dye', FL, FT, two=True, cast=False); R.many('leaf', [put(blade(.15, .026, .7, .8, 4).t(ry=gf.uniform(0, 360)), a + gf.uniform(-.56, .56), y - .17, .20 + gf.uniform(-.08, .1)) for _ in range(34)], two=True, cast=False)
        if p_: R.light(*put(M([[0, 0, 0]], [[0, 0, 0]]), a, y + h * .5, .9).v[0], 1.5 * p_, .25)
        if f_:
            for i in range(9): R.add('iron', put(lathe([(.012, 0), (.02, .3), (.012, .6)], 6), a - .62 + i * .155, 4.35, .42), 1.3)
            R.add('iron', put(box(1.42, .04, .05, .006), a, 4.95, .42), 1.3); R.add('stone', put(box(1.6, .10, .56, .02), a, 4.26, .26), 1.3)
    # door, porch
    pu = lambda m, q, y=0, o_=0.: put(m, q, y + .5, o_); doorway(R, pu, 6.5, 'entrada', w=1.6, h=2.8, glass=True, double=True, shut=True); R.add('lamp', put(sheet(1.6, 2.8, .3), 6.5, 1.9, -.22), .72, cast=False)
    for i in range(3): R.add('stone', put(box(3.6 - i * .3, .17, 2.6 - i * .32, .02), 6.5, i * .17, 1.0), 1.2)
    for sg in (1, -1):
        R.add('stone', put(lathe([(.24, 0), (.24, .10), (.19, .16), (.17, .24), (.15, 2.9), (.19, 3.0), (.24, 3.06), (.24, 3.16)], 26), 6.5 + sg * 1.35, .5, 1.75), 1.35); q = put(M([[0, 0, 0]], [[0, 0, 0]]), 6.5 + sg * 1.35, 2.7, 1.2).v[0]
        R.add('iron', put(lathe([(.10, .20), (.02, .30), (0, .32)], 6), 6.5 + sg * 1.05, 2.72, .35), 1.2); R.add('lamp', put(lathe([(.065, 0), (.09, .20)], 6), 6.5 + sg * 1.05, 2.72, .35), 1., cast=False); R.light(*put(M([[0, 0, 0]], [[0, 0, 0]]), 6.5 + sg * 1.05, 2.8, .55).v[0], 2.2, .1)
    R.add('stone', put(box(3.5, .28, 2.2, .03), 6.5, 3.68, .95), 1.35)
    # pediment over the door, bougainvillea climbing the left side, moon
    R.add('plaster', put(extrude([(-2.3, 0), (2.3, 0), (0, 1.35)], .30), 6.5, 8.02, .10), 1.25); [R.add('stone', put(box(np.hypot(2.5, 1.46), .16, .42, .02, False).t(rz=-sg * np.degrees(np.arctan2(1.46, 2.5))), 6.5 + sg * 1.25, 8.02 + .76, .14), 1.35) for sg in (1, -1)]; R.add('stone', put(lathe([(.36, 0), (.36, .06), (.29, .08), (.27, .02)], 36).t(rx=90), 6.5, 8.50, .25), 1.35); R.add('lamp', put(lathe([(0, .01), (.28, .01)], 30).t(rx=90), 6.5, 8.50, .26), .8, cast=False)
    gm = np.random.default_rng(77); ivy(R, put, .05, 1.0, .5, 7.2, seed=5, off=.18); ivy(R, put, 4.35, 5.15, .5, 5.6, seed=6, off=.18); FL, FT = [], []
    for k_ in range(420):
        u_ = gm.uniform(0, 1); lf_ = k_ % 5 < 3; y_ = .9 + (6.6 if lf_ else 4.9) * u_ ** .8; x_ = (.5 if lf_ else 4.72) + gm.normal(0, .20 + .16 * u_); z_ = .20 + abs(gm.normal(0, .10)); t_ = 2.45 + gm.uniform(0, .4)
        for e_ in range(3): FL.append(put(blade(.125, .066, .25, .5, 4, .25).t(rx=55).t(rz=e_ * 120 + gm.uniform(0, 60)), x_, y_, z_)); FT.append(t_)
    R.many('dye', FL, FT, two=True, cast=False); R.add('lamp', ball(1.35, 3), 1.1, x=8.5, y=27, z=-26, cast=False)
    # flower beds along the path
    for sg in (1, -1):
        FL, FT, LF = [], [], []
        for k_ in range(90):
            x_, z_ = sg * gm.uniform(2.5, 3.5), gm.uniform(-2.2, 9.); hh = gm.uniform(.16, .34); t_ = [2.72, 4.75, 5.9, 1.7][int(z_ * 1.3) % 4]; LF.append(tube([[x_, 0, z_], [x_ + gm.normal(0, .02), hh, z_]], .006, 4)); [LF.append(blade(.15, .025, .6, .8, 4).t(x_, .02, z_, a_)) for a_ in gm.uniform(0, 360, 3)]
            for e_ in range(6): FL.append(blade(.075, .030, .25, .45, 4, .3).t(ry=e_ * 60).t(x_, hh, z_)); FT.append(t_)
        R.many('dye', FL, FT, two=True, cast=False); R.many('leaf', LF, two=True, cast=False)
    # roof
    V = np.array([[-w / 2 - .6, 0, 1.0], [w / 2 + .6, 0, 1.0], [w / 2 - 1.8, 2.3, -3.], [-w / 2 + 1.8, 2.3, -3.]]); u, v = np.meshgrid(np.linspace(0, 1, 60), np.linspace(0, 1, 20)); q = ((1 - v) * (1 - u))[..., None] * V[0] + ((1 - v) * u)[..., None] * V[1] + (v * u)[..., None] * V[2] + (v * (1 - u))[..., None] * V[3]; q = q.reshape(-1, 3); R.add('roof', M(q, orient(q, grid_f(60, 20), np.tile([0, 1., .3], (1200, 1)))), 1.1, y=8.0, z=z0)
    for x in (-3.6, 3.9): R.add('brick', box(.7, 1.7, .6, .02), .9, x=x, y=9.0, z=z0 - 1.6); R.add('stone', box(.86, .12, .76, .02), 1.2, x=x, y=10.7, z=z0 - 1.6)
    # wings
    for sg in (1, -1): R.add('plaster', box(4.6, 4.6, 4., .02), 1.05, x=sg * 8.9, z=z0 - 1.6, tess=.4); R.add('stone', box(4.8, .2, 4.2, .02), 1.2, x=sg * 8.9, y=4.6, z=z0 - 1.6, tess=.4); R.add('stone', frame(.95, 1.7, .12, .07), 1.3, x=sg * 8.6, y=2.2, z=z0 + .41); R.add('lamp' if sg < 0 else 'night', sheet(.95, 1.7, .3), .8, x=sg * 8.6, y=2.2, z=z0 + .43, cast=False)
    # trees, shrubs, lamps
    def bigpalm(x, z, h, k, seed):
        s_ = np.linspace(0, 1, 26); c = np.c_[x + .5 * s_ ** 2 * (1 if x > 0 else -1), h * s_, z + 0 * s_]; R.add('wood', tube(c, (.17 - .06 * s_) * (1 + .06 * np.sin(s_ * 120)), 11), .7); r = np.random.default_rng(seed); Ls, Ts = [], []
        for i in range(17):
            a = i * 137.5; l = k * r.uniform(1.8, 2.5); t = np.linspace(0, 1, 17); lift = 1.1 - i * .085; cc = np.c_[0 * t, l * (lift * t - 1.05 * t * t), l * t * .95]; Ls.append(tube(cc, np.linspace(.025, .006, 17), 5).t(*c[-1], a)); Ts.append(.8)
            for j in range(2, 17):
                sz = k * .75 * np.sin(np.pi * (t[j] * .75 + .18))
                for sg in (1, -1): Ls.append(blade(sz, sz * .06, .9, .15, 4).t(ry=sg * (66 - 30 * t[j])).t(*cc[j]).t(*c[-1], a)); Ts.append(.7 + .5 * t[j])
        R.many('leaf', Ls, Ts, two=True)
    for i, (x, z, h, k) in enumerate(((-6.2, 1.2, 6.6, 1.25), (6.6, .3, 7.4, 1.3), (-9.6, -1.2, 8.2, 1.3), (9.9, 3.2, 6., 1.2))): bigpalm(x, z, h, k, i)
    for i in range(26):
        sg = 1 if i % 2 else -1; z = -2.6 + (i // 2) * .95; r_ = g.uniform(.36, .50); b = ball(1., 3); n_ = b.v * (1 + .10 * np.sin(b.v[:, :1] * 11 + i) * np.sin(b.v[:, 1:2] * 13) * np.cos(b.v[:, 2:] * 12)); R.add('leaf', M(n_ * [r_, r_ * .9, r_], b.f), g.uniform(.7, 1.0), x=sg * 1.85, y=.26, z=z)
    for i, (sg, z) in enumerate(((1, 1.5), (-1, 1.5), (1, 6.), (-1, 6.))): x = sg * 2.5; R.add('iron', lathe([(.13, 0), (.12, .08), (.05, .16), (.035, .5), (.03, 2.3), (.05, 2.36), (.02, 2.45)], 12), 1.2, x=x, z=z); R.add('iron', lathe([(.13, .34), (.03, .46), (0, .50)], 6), 1.2, x=x, y=2.42, z=z); R.add('lamp', lathe([(.07, 0), (.12, .33)], 6), .95, x=x, y=2.44, z=z, cast=False); R.light(x, 2.6, z, 2.6, .12, key=i == 0)
    for i in range(16): x = g.uniform(3.2, 13) * g.choice([-1, 1]); plant(R, x, g.uniform(-3.4, 6), 0, 'broad' if i % 2 else 'fern', g.uniform(1.2, 1.9), False, seed=60 + i)
    # Íris's umbrella: the game puts it in her hand (pivot = the hand)
    R.node('guarda_chuva', (0, 0, 0)); nu, nv = 97, 15; A = np.linspace(0, 2 * np.pi, nu); rr = np.linspace(0, 1, nv); gore = np.abs(np.sin(A * 4)); V = []
    for q in rr: rad = .60 * np.sin(q * 1.18) / np.sin(1.18) * (1 - .055 * gore * q); V.append(np.c_[np.cos(A) * rad, .62 + .30 * np.cos(q * 1.32) - .02 * gore * q ** 3, np.sin(A) * rad])
    V = np.concatenate(V); f = grid_f(nu, nv); R.add('velvet', M(V, orient(V, f, V - [0, .1, 0])), 1.25, two=True, cast=False, walk=False)
    for i in range(8): t_ = np.linspace(0, 1, 12); a_ = i * np.pi / 4; rad = .60 * np.sin(t_ * 1.18) / np.sin(1.18); R.add('iron', tube(np.c_[np.cos(a_) * rad, .612 + .30 * np.cos(t_ * 1.32), np.sin(a_) * rad], .0045, 5), 1.2, cast=False, walk=False); R.add('gold', ball(.011, 1), 1.2, x=float(np.cos(a_) * .605), y=.690, z=float(np.sin(a_) * .605), cast=False, walk=False)
    R.add('iron', tube(np.array([[0, -.10, 0], [0, .95, 0]]), .0075, 8), 1.1, cast=False, walk=False); R.add('gold', lathe([(.012, .92), (.010, .95), (0, 1.0)], 10), 1.2, cast=False, walk=False); t_ = np.linspace(0, np.pi, 14); R.add('wood', tube(np.r_[[[0, .06, 0], [0, -.10, 0]], np.c_[.045 - .045 * np.cos(t_), -.12 - .045 * np.sin(t_), 0 * t_]], .0135, 9), 1.3, cast=False, walk=False); R.end()
    R.moon((.45, -.8, -.55), .75); R.person('iris', .35, 4.1, 172, 'stand')
