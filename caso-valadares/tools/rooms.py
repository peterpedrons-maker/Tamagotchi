"""The seven sets of A Estrela de Minas."""
import numpy as np
from kit import *
from props import *
ROOMS = {}
def room(w, d, h):
    def wrap(f):
        def make(): R = Room(f.__name__, w, d, h); f(R); return R
        ROOMS[f.__name__] = make; return f
    return wrap
def paper(R, tex, x, y, z, w, h, ry=0): R.node('tex_' + tex, (x, y, z)); R.add('tex', plane(w, h, .03), 1., x=x, y=y, z=z, ry=ry, walk=False); R.end()
def sconce(R, put, q, y=1.95, power=.55):
    R.add('gold', put(lathe([(0, 0), (.055, 0), (.050, .014), (.015, .020)], 18).t(rx=90), q, y, 0), walk=False)
    for sg in (1, -1): R.add('gold', put(tube(curve([[0, 0, .01], [sg * .06, -.05, .08], [sg * .10, .02, .10]], 10), .007, 7), q, y), walk=False); R.add('ivory', put(lathe([(0, 0), (.010, 0), (.010, .07), (0, .072)], 10), q + sg * .10, y + .02, .10), 1.1, walk=False); R.node('fx', (0, 0, 0)); R.add('flame', put(lathe([(.002, 0), (.012, .018), (.006, .04), (0, .06)], 9), q + sg * .10, y + .095, .10), 1.1, cast=False, walk=False); R.end()
    p = put(M([[0, 0, 0]], [[0, 0, 0]]), q, y + .13, .14).v[0]; R.light(*p, power, .05)
def table_lamp(R, x, y, z, power=1., k=1.):
    P = at(x, y, z); R.add('china', P(lathe([(0, 0), (.06 * k, 0), (.05 * k, .02 * k), (.085 * k, .10 * k), (.07 * k, .18 * k), (.02 * k, .24 * k), (.016 * k, .28 * k)], 24)), .8, walk=False); R.add('lamp', P(lathe([(.075 * k, .48 * k), (.15 * k, .27 * k)], 28)), .72, cast=False, two=True, walk=False); R.light(x, y + .36 * k, z, power, .06)

@room(7.6, 9.0, 4.2)
def hall(R):
    R.shell('checker', beams=4); W, D = 3.8, 4.5
    B, Rt, F, L = R.walls([[(2.5, 5.1, 2.35, 3.9)], [], [], []], dado=1.05)
    # stair to the bedrooms
    n = 12
    for i in range(n): R.add('stone', box(2.3, .175, .30, .012), 1.05, y=i * .175, z=-1.1 - i * .27); R.add('darkwood', box(2.3, .175 * i, .27, .002), .8, z=-1.1 - i * .27) if i else None; R.add('runner', box(1.2, .012, .27, .003), 1., y=(i + 1) * .175, z=-1.095 - i * .27); R.add('runner', box(1.2, .165, .012, .003), .8, y=i * .175 + .008, z=-.950 - i * .27); R.add('gold', tube([[-.63, 0, 0], [.63, 0, 0]], .008, 7), 1., y=(i + 1) * .175 + .016, z=-1.225 - i * .27)
    for sg in (1, -1):
        for i in range(n): R.add('wood', lathe([(.016, 0), (.026, .06), (.014, .13), (.030, .34), (.014, .52), (.024, .62), (.016, .74)], 9), 1.2, x=sg * 1.10, y=(i + 1) * .175, z=-1.1 - i * .27)
        R.add('darkwood', tube([[sg * 1.10, .98, -.96], [sg * 1.10, .98 + 11 * .175, -.96 - 11 * .27]], .042, 10), 1.3); R.add('darkwood', lathe([(.09, 0), (.09, .22), (.06, .26), (.07, .80), (.085, .86), (.085, .98), (.05, 1.02), (.075, 1.10), (.06, 1.18), (0, 1.21)], 20), 1.2, x=sg * 1.10, z=-.88)
        # bronze lamp figures on the newels
        R.add('lamp', ball(.085, 2), .85, x=sg * 1.10, y=1.32, z=-.88, cast=False); R.light(sg * 1.10, 1.34, -.88, .55, .09)
    R.add('darkwood', box(2.4, .10, 1.0, .01), 1.1, y=2.05, z=-4.2)
    R.window(B, 3.8, 2.6, 2.35, 1.55, 4, 3, None); R.moon((.15, -.75, 1), .9); R.door('quarto', 0, -.62, 0)
    picture(R, B, 1.25, 2.5, .72, .95, 'paisagem1'); picture(R, B, 6.35, 2.5, .72, .95, 'paisagem2')
    R.doorway(L, 3.0, 'biblioteca'); R.doorway(L, 7.0, 'jardim', glass=True); R.doorway(Rt, 6.0, 'salao', w=1.5, h=2.5, glass=True); R.doorway(Rt, 2.0, 'cozinha')
    # front door with stained glass
    R.add('darkwood', F(box(1.7, 2.6, .06, .006), 3.8, 0, -.05), 1.)
    for sg in (1, -1):
        R.add('gem', F(sheet(.46, 1.15, .1), 3.8 + sg * .40, 1.72, -.012), .8, cast=False, walk=False); R.add('darkwood', F(frame(.46, 1.15, .05, .03), 3.8 + sg * .40, 1.72, -.015), 1.35); R.add('darkwood', F(frame(.46, .62, .05, .03), 3.8 + sg * .40, .58, -.015), 1.35); R.add('gold', F(ball(.035), 3.8 + sg * .07, 1.05, .03)); R.add('darkwood', F(box(.15, 2.65, .10, .012), 3.8 + sg * .93, 0, .03), 1.2)
        for y in np.linspace(1.3, 2.15, 5): R.add('iron', F(box(.46, .010, .008, .001), 3.8 + sg * .40, y, -.006), 1., walk=False)
        sconce(R, F, 3.8 + sg * 1.65)
    R.add('darkwood', F(box(2.2, .18, .14, .014), 3.8, 2.62, .03), 1.3)
    rug(R, 0, 1.9, 1.9, 3.6, 0, 'runner')
    # telephone table
    x, z = 3.45, -.55; P = at(x, 0, z, -90); R.add('darkwood', P(box(.95, .035, .42, .01), 0, .76, 0), 1.3); R.add('darkwood', P(box(.86, .12, .36, .008), 0, .64, 0), 1.)
    for a in (-.40, .40):
        for c in (-.15, .15): R.add('darkwood', P(lathe([(.014, 0), (.02, .1), (.013, .3), (.024, .6)], 10), a, 0, c), 1.1)
    R.add('iron', P(cushion(.20, .10, .17, 3), -.24, .855, -.02), .7, walk=False); R.add('iron', P(lathe([(.03, 0), (.022, .05)], 14), -.24, .895, -.02), .8, walk=False); R.add('ivory', P(lathe([(0, .004), (.052, .002), (.055, -.004)], 28), -.24, .888, .064, 0, 62), 1.1, walk=False); R.many('ink', [P(ball(.0068, 1), -.24 + np.sin(q) * .038, .8935 + np.cos(q) * .018, .066 + np.cos(q) * -.034 * .0) for q in np.linspace(.4, 5.7, 10)], walk=False)
    R.add('iron', P(tube(curve([[-.14, -.012, 0], [-.10, .018, 0], [0, .026, 0], [.10, .018, 0], [.14, -.012, 0]], 18), np.interp(np.linspace(0, 1, 18), [0, .12, .22, .5, .78, .88, 1], [.034, .032, .017, .015, .017, .032, .034]), 14), -.24, .945, -.02), .75, walk=False)
    R.add('leather', P(box(.20, .010, .26, .002), .18, .795, .02, 8), .6, walk=False); paper(R, 'bloco', *P(M([[.18, .8065, .02]], [[0, 0, 0]])).v[0], .18, .24, -90 + 8); R.add('gold', P(tube([[0, 0, -.07], [0, 0, .05], [0, 0, .07]], [.004, .004, .0006], 6), .325, .800, .03, 24), 1., walk=False)
    plant(R, 3.25, -1.55, 0, 'fern', .9, seed=4); R.add('gold', Rt(frame(.62, .92, .06, .04), 3.95, 1.75, .01), 1.1, walk=False); R.add('mirror', Rt(sheet(.62, .92, .2), 3.95, 1.75, .02), 1., walk=False)
    c = P(M([[.18, .81, .02]], [[0, 0, 0]])).v[0]; R.spot('bloco', c, [c[0] - .34, 1.42, c[2] + .0], None, 30)
    # long-case furniture on the left, coats, umbrellas
    P = at(-3.45, 0, -.6, 90); R.add('darkwood', P(box(1.3, .85, .46, .012)), 1.); R.add('stone', P(box(1.4, .035, .52, .01), 0, .85, 0), 1.35)
    for a in (-.32, .32): R.add('darkwood', P(frame(.50, .62, .04, .02), a, .43, .235), 1.4); R.add('gold', P(ball(.018), a * .25, .46, .25))
    table_lamp(R, -3.45, .885, -.98, .9); R.add('china', P(lathe([(0, 0), (.06, 0), (.055, .02), (.11, .12), (.10, .22), (.05, .27), (.07, .31)], 24), .12, .885, 0), 1.1, walk=False)
    g = np.random.default_rng(3); R.many('petal', [P(ball(.030, 1), .12 + g.normal(0, .07), 1.27 + g.normal(0, .05), g.normal(0, .06)) for _ in range(26)], list(g.uniform(.8, 1.3, 26)), walk=False); R.many('leaf', [P(blade(.14, .022, .6, .8, 5), .12, 1.17, 0, a) for a in range(0, 360, 30)], walk=False, two=True)
    picture(R, L, 5.1, 2.15, .95, 1.15, 'retrato_familia', None)
    R.add('gold', at(-3.35, 0, 3.9)(lathe([(0, 0), (.13, 0), (.13, .02), (.115, .03), (.13, .50), (.14, .52), (.12, .52), (.105, .04)], 24)), .8)
    for i, a in enumerate((-8, 6, 14)): R.add('cloth', at(-3.35, .04, 3.9)(tube([[0, 0, 0], [0, .62, 0], [0, .70, 0]], [.018, .035, .012], 9), 0, 0, 0, i * 110, a), .35 + .2 * i, walk=False); R.add('wood', at(-3.35, .04, 3.9)(tube(curve([[0, .68, 0], [0, .84, 0], [.04, .89, 0], [.07, .84, 0]], 10), .011, 7), 0, 0, 0, i * 110, a), 1.3, walk=False)
    plant(R, 3.2, 4.0, 0, 'palm', .95, seed=2)
    chandelier(R, 0, 1.2, 3.0, 10, .62, 5.4); R.person('lia', -2.75, .55, 80, 'notes'); R.person('barros', 1.75, 3.1, 200, 'stand')
    R.wspot('retrato_familia', L, 5.1, 2.1, 2.0, 40); R.spot('escada', [0, 1.4, -1.8], [1.6, 1.7, 1.6], [0, 1.6, -2.5], 45)

@room(8.4, 6.8, 3.7)
def biblioteca(R):
    R.shell('parquet', beams=5); B, Rt, F, L = R.walls([[(3.3, 5.1, .75, 2.95)], [(2.98, 3.42, 1.42, 1.86)], [], []], dado=.95); W, D = 4.2, 3.4
    R.window(B, 4.2, 1.8, .75, 2.2, 3, 4); R.moon((.12, -.62, 1), 1.5)
    for x in (-3.0, -1.52 - .0): pass
    for x in (-2.95, 2.95): bookcase(R, x, -D + .20, 0, 1.75, 3.0)
    for z in (-2.2, 2.05): bookcase(R, -W + .20, z, 90, 1.70, 3.0)
    bookcase(R, W - .20, 1.85, -90, 2.0, 3.0); bookcase(R, -1.4, D - .20, 180, 1.8, 3.0)
    fireplace(R, -W, -.10, 90, 1.7, 2.2); picture(R, L, 3.5, 2.05, 1.05, .78, 'paisagem1'); candlestick(R, -W + .24, 1.27, -.72); candlestick(R, -W + .24, 1.27, .52); R.add('china', lathe([(0, 0), (.05, 0), (.04, .02), (.075, .10), (.05, .18), (.06, .21)], 22), .7, x=-W + .24, y=1.27, z=-.1, walk=False)
    rug(R, -.1, .15, 4.3, 3.0)
    desk(R, .15, -1.55, 0); chair(R, .15, -2.35, 0, 'leather'); y = .772
    banker_lamp(R, -.42, y, -1.62, 18, 1.6); cup(R, .38, y, -1.40, True); puddle(R, .50, y + .001, -1.36, .075); paper(R, 'carta', .02, y + .004, -1.32, .15, .20, 9); R.spot('xicara', [.42, y + .03, -1.40], [.62, 1.12, -.92], None, 26); R.spot('carta', [.02, y, -1.32], [.06, 1.30, -1.10], None, 26)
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
    x, z = 3.05, .25; R.add('ivory', ball(.0075, 2), 1.25, x=x, y=.0205, z=z, walk=False); R.add('gold', tube(curve([[0, .008, 0], [.006, .013, .002], [.014, .010, .004], [.018, .003, .004]], 10), .0014, 7), 1.1, x=x, y=.017, z=z, walk=False); R.add('gold', lathe([(.0032, 0), (.0038, .003), (0, .005)], 12), 1.1, x=x, y=.026, z=z, walk=False); R.spot('brinco', [x, .02, z], [x - .20, .26, z + .20], None, 24)
    # sleeping place
    armchair(R, -1.95, .55, 62); side_table(R, -1.55, 1.45, .25, .55); cup(R, -1.62, .552, 1.40, False); R.add('gold', tube(np.c_[np.sin(np.linspace(0, 6.28, 24)) * .018, 0 * np.linspace(0, 1, 24), np.cos(np.linspace(0, 6.28, 24)) * .018], .002, 6), 1., x=-1.46, y=.555, z=1.50, walk=False); armchair(R, -1.75, -1.35, 118, 'velvet', 1.05, .95); R.person('augusto', -1.95, .55, 62, 'sleep', .45); R.spot('augusto', [-1.88, 1.05, .60], [-.75, 1.42, 1.35], [-1.92, .98, .58], 34)
    cat(R, -2.75, .72, 62 + 180 - 150, .012); R.spot('gato', [-2.75, .30, .72], [-1.95, .50, 1.28], [-2.75, .20, .72], 34)
    globe(R, 1.75, 2.55); R.spot('globo', [1.75, .95, 2.55], [.95, 1.35, 1.75], [1.75, .75, 2.55], 40); plant(R, 3.75, -.62 + .0, 0, 'fern', .8, seed=1) if False else None; plant(R, -3.7, 3.0, 0, 'broad', 1., seed=7)
    # ladder
    for sg in (1, -1): R.add('wood', tube([[3.45, .0, 1.5 + sg * .20], [3.86, 2.75, 1.5 + sg * .17]], .020, 8), 1.3)
    for t in np.linspace(.10, .94, 9): R.add('wood', tube([[3.45 + .41 * t, 2.75 * t, 1.5 - .20], [3.45 + .41 * t, 2.75 * t, 1.5 + .20]], .014, 7), 1.2)
    paper(R, 'jornal', -.75, .016, 1.05, .30, .40, 28); R.add('book', box(.20, .035, .14, .004), 1.5, x=-1.05, y=.014, z=1.25, ry=-20, walk=False)
    R.doorway(F, 1.9 + .3, 'hall'); chandelier(R, 0, .1, 2.65, 8, .50, 3.4)
    R.wspot('lareira', L, 3.5, .95, 2.4, 42, 0, .3)

@room(10.4, 8.0, 4.5)
def salao(R):
    R.shell('parquet', beams=0, ctone=.95); q = [1.9, 5.2, 8.5]; B, Rt, F, L = R.walls([[(a - .8, a + .8, .35, 3.35) for a in q], [], [], []], dado=.85); W, D = 5.2, 4.
    for a in q: R.window(B, a, 1.6, .35, 3.0, 3, 5)
    R.moon((-.15, -.7, 1), 1.0); a_ = np.linspace(0, 2 * np.pi, 61)
    for r_ in (1.1, 1.35): R.add('plaster', tube(np.c_[np.sin(a_) * r_, np.full(61, R.h - .01), np.cos(a_) * r_], .03, 8, caps=False), 1.2, cast=False)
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
    for i in range(6): a = i * 60 + 20; R.add('china', P(lathe([(0, 0), (.05, 0), (.085, .012), (.05, .005), (0, .004)], 26), np.sin(np.radians(a)) * .54, .762, np.cos(np.radians(a)) * .54), 1.1, walk=False)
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
    P = at(-4.7, 0, -2.4, 75); R.add('darkwood', P(box(.62, .72, .48, .014)), 1.1); R.add('darkwood', P(frame(.44, .50, .035, .018), 0, .37, .245), 1.4); R.add('wood', P(box(.42, .16, .40, .01), 0, .72, 0), 1.3); R.add('ink', P(lathe([(0, .008), (.145, .008), (.145, 0)], 36), 0, .885, 0), 1., walk=False); R.add('petal', P(lathe([(0, .0095), (.045, .0095)], 24), 0, .885, 0), .9, walk=False); R.add('gold', P(tube(curve([[-.17, .88, -.13], [-.17, 1.06, -.15], [-.10, 1.18, -.10]], 9), .014, 8)), 1., walk=False); n = 40; aa = np.linspace(0, 2 * np.pi, n, endpoint=False); hr = lathe([(.018, 0), (.030, .10), (.060, .20), (.12, .29), (.20, .35), (.235, .355)], n); hr.v[:, [0, 2]] *= (1 + .045 * np.cos(np.arctan2(hr.v[:, 0], hr.v[:, 2]) * 8) * np.clip(hr.v[:, 1] / .3, 0, 1))[:, None]; R.add('gold', P(hr, -.10, 1.16, -.10, 20, 52), 1.1, two=True); R.spot('gramofone', [-4.6, 1.2, -2.3], [-3.3, 1.55, -1.45], [-4.65, 1.12, -2.35], 40)
    round_table(R, -3.3, 2.7, .52); chair(R, -4.05, 2.35, 65); chair(R, -2.6, 3.05, -115); candlestick(R, -3.3, .765, 2.7, .28, .35); flute(R, -3.05, .765, 2.62); flute(R, -3.52, .765, 2.85, False)
    for i, (x, z, k) in enumerate(((-4.7, 3.5, 1.1), (4.75, -3.45, 1.), (4.8, 3.5, 1.05))): plant(R, x, z, 0, 'palm', k, seed=i + 11)
    bunting(R, (-5.1, 3.55, -3.7), (0, 3.75, -3.75), .45, 14); bunting(R, (0, 3.75, -3.75), (5.1, 3.55, -3.7), .45, 14); bunting(R, (-5.1, 3.6, 3.6), (-5.1, 3.6, -3.6), .5, 15); bunting(R, (5.1, 3.6, -3.6), (5.1, 3.6, 3.6), .5, 15)
    for i, (x, y, z) in enumerate([(-2.2, 2.0, -2.9), (-2.45, 2.28, -2.75), (-2.0, 2.35, -2.95), (2.0, 2.05, -3.1), (2.28, 2.3, -3.0), (-4.7, 2.2, .4), (-4.62, 2.5, .65), (4.7, 2.25, .5), (4.6, 2.5, .2)]): balloon(R, x, y, z, 1.05, [.7, 1.4, 1.][i % 3], 1.1)
    g = np.random.default_rng(9); R.many('balloon', [plane(.022, .012, .1).t(g.uniform(-3, 3), .006 + g.uniform(0, .002), g.uniform(-3, 2), g.uniform(0, 180)) for _ in range(150)], list(g.choice([.6, 1., 1.5], 150)), walk=False, cast=False)
    for a in (2.0, 6.0): sconce(R, Rt, a, 2.0, .7); sconce(R, F, 1.6 + a, 2.0, .7)
    picture(R, Rt, 4.0, 2.05, 1.3, .95, 'paisagem2'); picture(R, F, 5.6, 2.05, 1.2, .9, 'paisagem1'); R.doorway(L, 2.6, 'hall', w=1.5, h=2.5); rug(R, 0, .2, 4.6, 3.2)
    chandelier(R, 0, 0, 3.05, 12, .85, 8.5); R.person('otavio', 2.25, 1.55, -60, 'glass')

@room(6.8, 5.8, 3.2)
def cozinha(R):
    R.shell('tile', beams=4); B, Rt, F, L = R.walls([[], [(2.2, 3.6, 1.15, 2.25)], [], []], mat='plaster', dado=1.45, dadomat='tile', trim='wood') if False else R.walls([[], [(2.2, 3.6, 1.15, 2.25)], [], []], mat='plaster', dado=0, skirt=True, corn=False); W, D = 3.4, 2.9
    for put, l, hs in ((B, 6.8, [(4.75, 5.85)]), (Rt, 5.8, []), (F, 6.8, []), (L, 5.8, [(1.2, 2.4)])):
        x = 0
        for a, b in hs + [(l, l)]:
            if a - x > .1: m = put(sheet(a - x, 1.12, .07), (x + a) / 2, .56, .012); m.uv = None; R.add('china', m, 1., walk=False); R.add('wood', put(box(a - x, .035, .04, .006), (x + a) / 2, 1.12, .02), 1.2)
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
    R.doorway(B, 5.3, 'servico', w=.95); R.doors.pop(); P = at(2.75, 0, -1.55, -20) if False else at(.75, 0, -D + .36); R.add('wood', P(box(.60, .34, .42, .004)), 1.2)
    for y in (.06, .19): R.add('wood', P(box(.64, .09, .45, .004), 0, y, 0), .95)
    g = np.random.default_rng(8); R.many('balloon', [P(ball(.045, 2), g.uniform(-.22, .22), .36, g.uniform(-.14, .14)) for _ in range(12)], list(g.uniform(.7, 1.2, 12)), walk=False); R.many('leaf', [P(blade(.24, .035, .4, 1., 5), g.uniform(-.2, .2), .33, g.uniform(-.1, .1), g.uniform(0, 360)) for _ in range(12)], walk=False, two=True)
    R.add('wood', B(box(.24, .32, .014, .003), 4.35, 1.36, .012), .9, walk=False); c = B(M([[0, 0, 0]], [[0, 0, 0]]), 4.35, 1.51, .030).v[0]; R.node('tex_nota', c); R.add('tex', B(sheet(.19, .25, .03), 4.35, 1.505, .030), 1., walk=False); R.end(); R.add('metal', B(box(.07, .03, .014, .003), 4.35, 1.625, .030), 1.2, walk=False); R.wspot('nota', B, 4.35, 1.505, .62, 30)
    R.doorway(L, 1.8, 'hall'); R.spot('fogao', [-1.45, 1.1, -2.4], [-.4, 1.7, -.2], [-1.45, 1.15, -2.5], 45)
    y = 2.05; R.add('iron', tube([[.25, y + .2, .35], [.25, 3.2, .35]], .008, 6), 1.); R.add('china', lathe([(.03, .20), (.05, .17), (.22, .02), (.225, .0), (.20, .02), (.04, .16)], 32), .9, x=.25, y=y, z=.35, two=True); R.add('lamp', ball(.05, 2), 1., x=.25, y=y + .02, z=.35, cast=False); R.light(.25, y - .03, .35, 3.4, .10, key=True); R.light(.25, 2.75, .35, .9, .3)
    g = np.random.default_rng(6)
    for i in range(3): x = -.35 + i * .16; R.many('ivory', [ball(.026, 1).t(x + g.normal(0, .02), 2.55 - j * .045, -D + .16 + g.normal(0, .015)) for j in range(8)], [1.] * 8, walk=False)
    R.person('severino', .30, -.72, 10, 'hands')

@room(7.6, 6.4, 3.9)
def jardim(R):
    R.shell('stone', ceil=None); W, D = 3.8, 3.2; B, Rt, F, L = R.walls([[(0.02, 7.58, .62, 3.0)], [(.02, 3.0, .62, 3.0)], [(4.2, 7.58, .62, 3.0)], [(.02, 6.38, .62, 3.0)]], mat='plaster', dado=0, y1=3.0, corn=False)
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
    R.moon((.35, -1, .30), 1.9)
    # fountain
    P = at(.2, 0, -1.35); R.add('stone', P(lathe([(.72, 0), (.76, .04), (.70, .08), (.70, .34), (.78, .38), (.78, .44), (.66, .44), (.64, .16), (0, .14)], 40)), 1.2); R.add('water', P(lathe([(0, .375), (.655, .375)], 36)), 1., walk=False, cast=False); R.add('stone', P(lathe([(.14, .14), (.10, .30), (.07, .52), (.10, .68), (.12, .72), (.34, .80), (.36, .84), (.30, .84), (.06, .78), (.05, .95), (.09, 1.02), (.05, 1.10), (0, 1.13)], 28)), 1.25); R.add('water', P(lathe([(.06, .825), (.31, .825)], 28)), 1.1, walk=False, cast=False); R.node('fx', (0, 0, 0)); a = np.linspace(0, 6.283, 14, endpoint=False); R.many('water', [P(tube(curve([[np.sin(q) * .33, .83, np.cos(q) * .33], [np.sin(q) * .40, .72, np.cos(q) * .40], [np.sin(q) * .43, .38, np.cos(q) * .43]], 8), .005, 5)) for q in a], [1.6] * 14, cast=False, walk=False); R.end(); R.spot('fonte', [.2, .95, -1.35], [-1.1, 1.55, .35], [.2, .65, -1.35], 40)
    # potting bench
    P = at(-2.95, 0, -1.55, 90); R.add('wood', P(box(1.7, .05, .62, .008), 0, .80, 0), 1.2); R.add('wood', P(box(1.6, .03, .52, .006), 0, .28, 0), .95)
    for sx in (-.76, .76):
        for sz in (-.24, .24): R.add('wood', P(box(.06, .80, .06, .006), sx, 0, sz), 1.)
    c = P(M([[-.35, .85, .02]], [[0, 0, 0]])).v[0]; k = 1.0; pot = lathe([(0, 0), (.075, 0), (.085, .015), (.115, .15), (.135, .16), (.135, .195), (.115, .195), (.108, .165), (0, .165)], 32); R.add('china', M(pot.v, pot.f), .85, x=c[0], y=c[1], z=c[2], walk=False)
    g = np.random.default_rng(12); s_ = plane(.22, .22, .012); rr = np.hypot(s_.v[:, 0], s_.v[:, 2]); s_.v[:, 1] = .014 * np.cos(np.clip(rr / .11, 0, 1) * 1.57) + g.normal(0, .0022, len(s_.v)); s_.v[:, [0, 2]] *= np.minimum(1, .109 / np.maximum(rr, 1e-6))[:, None]; s_.uv = None; R.node('terra', c + [0, .170, 0]); R.add('soil', s_, 1.1, x=c[0], y=c[1] + .170, z=c[2], walk=False); R.end(); plant(R, c[0], c[2], c[1] + .15, 'orchid', .95, False, seed=3)
    gem = lathe([(0, -.030), (.030, 0), (.030, .004), (.018, .014), (0, .014)], 9); gem = M(gem.v * 1.05, gem.f).hard(); R.node('joia', c + [.0, .150, .052]); R.add('gem', gem, 1.4, x=c[0] + .055 * np.sin(np.pi / 2), y=c[1] + .150, z=c[2] + .02, rx=20, walk=False); R.end()
    R.many('soil', [ball(g.uniform(.004, .010), 1).t(c[0] + g.normal(0, .11) + .05, .853, c[2] + g.normal(0, .12)) for _ in range(40)], walk=False); R.spot('vaso', c + [.02, .20, 0], c + [.52, .62, .20], c + [.02, .20, 0], 32)
    # gloves
    for i, (a, b, r_) in enumerate(((.28, .05, 20), (.46, .10, -28))):
        c2 = P(M([[a, .862, b]], [[0, 0, 0]])).v[0]; G = [cushion(.085, .024, .10, 3)] + [tube([[x, 0, -.035], [x * 1.15, .004, -.085], [x * 1.2, .001, -.105 - .014 * (1 - abs(x) / .04)]], [.0105, .010, .006], 9) for x in (-.032, -.011, .011, .032)] + [tube([[.034, 0, .015], [.062, .004, -.010], [.074, .0, -.036]], [.011, .010, .006], 9), lathe([(.030, 0), (.034, .02), (.040, .075), (.037, .075), (.028, .02)], 18).t(rx=90).t(0, 0, .035)]; G[-1].v[:, 1] *= .42
        R.many('leather', [m.t(ry=90 + r_).t(*c2) for m in G], [1.5] * len(G), walk=False)
    c = P(M([[.37, .86, .08]], [[0, 0, 0]])).v[0]; R.spot('luvas', c, c + [.42, .52, .12], None, 30)
    cn = at(*P(M([[.70, .85, -.10]], [[0, 0, 0]])).v[0], 20); R.add('metal', cn(lathe([(0, 0), (.09, 0), (.092, .01), (.085, .17), (.06, .19), (.055, .19)], 28)), 1., walk=False); R.add('metal', cn(tube([[.08, .04, 0], [.17, .12, 0], [.25, .22, 0]], [.018, .012, .010], 10)), 1., walk=False); R.add('metal', cn(tube(curve([[-.07, .16, 0], [-.12, .22, 0], [-.02, .27, 0], [.05, .19, 0]], 14), .007, 7)), 1., walk=False)
    for i, a in enumerate((-.55, -.1, .35, .62)): R.add('brick', P(lathe([(0, 0), (.07, 0), (.10, .14), (.112, .14), (.112, .17), (.095, .17), (.088, .14)], 22), a, .31, 0), .9 + .1 * i, walk=False)
    # iron bench
    P = at(2.35, 0, .55, -62); R.many('iron', [P(box(1.3, .018, .045, .003), 0, .44, -.18 + i * .065) for i in range(7)], [1.4] * 7)
    for sx in (-.62, .62): R.add('iron', P(tube(curve([[sx, 0, .24], [sx, .24, .16], [sx, .44, .22], [sx, .64, .20], [sx, .66, -.05], [sx, .60, -.22]], 20), .016, 8)), 1.4); R.add('iron', P(tube(curve([[sx, 0, -.26], [sx, .44, -.20], [sx, .92, -.32]], 12), .016, 8)), 1.4)
    t = np.linspace(-1, 1, 24); R.add('iron', P(tube(np.c_[t * .62, .92 + .10 * np.cos(t * 1.57), -.32 + 0 * t], .014, 8)), 1.4); R.many('iron', [P(tube([[x, .46, -.21], [x, .92 + .10 * np.cos(x / .62 * 1.57), -.32]], .007, 6)) for x in np.linspace(-.5, .5, 11)], [1.4] * 11)
    # jungle
    spots = [(-3.3, 2.7, 'palm', 1.25), (3.25, -2.7, 'palm', 1.3), (-3.35, -2.75, 'broad', 1.35), (3.35, -1.6, 'fern', 1.2), (1.75, -2.75, 'broad', 1.15), (-1.35, -2.8, 'fern', 1.25), (-2.35, -2.8, 'palm', .85), (-3.35, .1, 'broad', 1.1), (-3.3, 1.15, 'fern', 1.1), (-1.9, 2.75, 'broad', 1.2), (-.6, 2.85, 'fern', 1.05), (3.3, 1.75, 'broad', 1.0), (.5, 2.85, 'fern', .8)]
    for i, (x, z, kd, k_) in enumerate(spots): plant(R, x, z, 0, kd, k_, seed=20 + i, potmat=['china', 'brick', 'stone'][i % 3])
    g = np.random.default_rng(7)
    for i in range(9):
        x = g.uniform(-3.4, 3.4); z = [-3.05, 3.05][i % 2] if i < 6 else g.uniform(-2.4, 2.4); L_ = []; y0 = 3.0 if i < 6 else 3.5
        for j in range(18): L_.append(blade(g.uniform(.06, .11), .028, .4, .2, 4).t(rx=60).t(x + .05 * np.sin(j * .9 + i), y0 - j * .065, z + .03 * np.cos(j * 1.7), j * 137))
        R.many('leaf', L_, list(g.uniform(.7, 1.3, 18)), two=True, cast=False, walk=False)
    for i, (x, z) in enumerate(((-1.7, .4), (1.6, -1.0), (.2, 1.7))):
        y = 2.35 + .1 * i; R.add('iron', tube([[x, y + .22, z], [x, 3.62, z]], .005, 5), 1., cast=False); R.add('iron', lathe([(.09, .16), (.02, .23), (0, .24)], 6), 1.2, x=x, y=y, z=z, cast=False); R.add('iron', lathe([(0, -.012), (.075, -.012), (.075, 0)], 6), 1.2, x=x, y=y, z=z, cast=False); R.add('lamp', lathe([(.062, 0), (.078, .16)], 6), .8, x=x, y=y, z=z, cast=False); R.light(x, y + .08, z, [1.7, 1.5, 1.7][i], .08, key=i == 0)
    R.doorway(Rt, 4.7, 'hall', glass=True); rug(R, 0, 0, .01, .01, 0, 'round') if False else None; R.person('celeste', 1.35, .55, -65, 'clasp')

@room(7.0, 6.0, 3.3)
def quarto(R):
    R.shell('parquet', beams=0, ctone=.95); W, D = 3.5, 3.0; B, Rt, F, L = R.walls([[(4.35, 5.85, .60, 2.65)], [], [], []], mat='floral', dado=.90); R.window(B, 5.1, 1.5, .60, 2.05, 2, 4, 'lace'); R.moon((-.2, -.62, 1), 1.4)
    # canopy bed, head against the left wall
    P = at(-2.25, 0, -.55, 90); w, l = 1.75, 2.15
    for sx in (-1, 1):
        for sz in (-1, 1): R.add('darkwood', P(lathe([(.045, 0), (.06, .04), (.04, .12), (.055, .30), (.055, .55), (.03, .62), (.045, .90), (.026, 1.4), (.034, 2.15), (.05, 2.20), (.02, 2.26), (0, 2.34)], 16), sx * w / 2, 0, sz * l / 2), 1.15)
        R.add('darkwood', P(box(.05, .20, l, .008), sx * w / 2, .30, 0), 1.1); R.add('darkwood', P(box(.05, .06, l, .008), sx * w / 2, 2.14, 0), 1.1)
    for sz in (-1, 1): R.add('darkwood', P(box(w, .20, .05, .008), 0, .30, sz * l / 2), 1.1); R.add('darkwood', P(box(w, .06, .05, .008), 0, 2.14, sz * l / 2), 1.1)
    t = np.linspace(-1, 1, 24); R.add('darkwood', P(extrude([(-w / 2, 0)] + [(q * w / 2, .62 + .22 * np.cos(q * 1.57)) for q in t] + [(w / 2, 0)], .05), 0, .40, -l / 2), 1.2); R.add('cloth', P(cushion(w - .06, .26, l - .08, 7, 26), 0, .56, 0), 1.1); q = plane(w + .22, l * .72, .05); u = np.abs(q.v[:, 0]) - (w / 2 - .04); g = np.random.default_rng(2); q.v[:, 1] = np.where(u > 0, -u * 2.4, 0) + .012 * np.sin(q.v[:, 0] * 9 + 1) * np.sin(q.v[:, 2] * 7); q.v[:, 0] = np.where(u > 0, np.sign(q.v[:, 0]) * (w / 2 + .01 + .012 * np.sin(q.v[:, 2] * 22)), q.v[:, 0]); q.uv = None; R.add('velvet', P(q, 0, .715, .26), 1.15, two=True)
    for sx in (-.40, .40): R.add('cloth', P(cushion(.66, .18, .42, 2.8), sx, .76, -.78, 0, -18), 1.25)
    nu = 60; a = np.linspace(-1, 1, nu); cp = []
    for y in np.linspace(0, 1, 5): cp.append(np.c_[a * w / 2, 2.20 + .16 * np.cos(a * 1.57) - 0 * y + 0 * a, np.full(nu, (y - .5) * l)])
    V = np.concatenate(cp); R.add('lace', P(M(V, orient(V, grid_f(nu, 5), np.tile([0, 1., 0], (len(V), 1))))), 1.1, two=True, cast=False)
    for sx in (-1, 1):
        for sz in (-1, 1): u, v = np.meshgrid(np.linspace(0, 1, 26), np.linspace(0, 1, 22)); wd = .52 * (1 - .55 * np.exp(-((v - .62) / .2) ** 2)); X = sx * (w / 2 + .02 + .022 * np.sin(u * 30)); Z = sz * (l / 2 - .03) - sz * u * wd; Y = 2.18 - v * 1.86; V = np.c_[X.ravel(), Y.ravel(), Z.ravel()]; R.add('lace', P(M(V, orient(V, grid_f(26, 22), np.tile([sx, 0, 0.], (len(V), 1))))), 1.1, two=True, cast=False)
    # nightstand
    x, z = -3.18, 1.02; R.add('darkwood', box(.46, .58, .44, .01), 1.1, x=x, z=z); R.add('stone', box(.50, .025, .48, .008), 1.35, x=x, y=.58, z=z); R.add('darkwood', frame(.30, .16, .025, .016), 1.4, x=x + .232, y=.46, z=z, ry=90); R.add('gold', ball(.014), 1., x=x + .25, y=.46, z=z); table_lamp(R, x - .08, .605, z - .10, 1.0, .85)
    c = np.array([x + .13, .605, z + .10]); R.add('metal', lathe([(0, 0), (.040, 0), (.040, .036), (.037, .036), (.037, .004)], 32), 1., x=c[0], y=c[1], z=c[2], walk=False); R.add('ivory', lathe([(0, .024), (.0368, .020)], 24), 1.2, x=c[0], y=c[1], z=c[2], walk=False); R.node('tampa', c + [0, .036, 0]); R.add('metal', lathe([(.042, -.012), (.042, .004), (.039, .007), (0, .007)], 32), 1.1, x=c[0], y=c[1] + .036, z=c[2], walk=False); R.node('tex_rotulo@tampa', c + [0, .036, 0]); R.add('tex', plane(.062, .062, .02), 1., x=c[0], y=c[1] + .0445, z=c[2], ry=90, walk=False); R.end(); R.add('glass', lathe([(0, 0), (.028, 0), (.032, .10), (.030, .10), (.026, .006), (0, .006)], 24), 1., x=x - .12, y=.605, z=z + .13, cast=False, walk=False); R.spot('sonifero', c, c + [.34, .30, .02], None, 26)
    # vanity
    P = at(W - .30, 0, .25, -90); R.add('darkwood', P(box(1.25, .04, .50, .01), 0, .74, 0), 1.3)
    for sx in (-.45, .45): R.add('darkwood', P(box(.32, .46, .44, .01), sx, .28, 0), 1.05); [R.add('darkwood', P(frame(.22, .15, .02, .014), sx, y, .222), 1.45) for y in (.40, .62)]; [R.add('gold', P(ball(.012), sx, y, .238)) for y in (.40, .62)]; [R.add('darkwood', P(lathe([(.014, 0), (.026, .28)], 9), sx + a, 0, b), 1.) for a in (-.13, .13) for b in (-.18, .18)]
    a = np.linspace(0, 2 * np.pi, 49); ov = lambda r_: np.c_[np.sin(a) * .30 * r_, np.cos(a) * .40 * r_, 0 * a]; R.add('gold', P(tube(ov(1.05), .024, 10, caps=False), 0, 1.28, -.18), 1.); V = np.r_[[[0, 0, 0]], ov(1.)[:-1]]; R.add('mirror', P(M(V, orient(V, [[0, i + 1, (i + 1) % 48 + 1] for i in range(48)], np.tile([0, 0, 1.], (49, 1)))), 0, 1.28, -.175), 1.); [R.add('darkwood', P(tube([[sx, .78, -.19], [sx, 1.30, -.19]], .014, 8)), 1.3) for sx in (-.35, .35)]
    for i, (sx, sz, h_, r_) in enumerate(((-.46, -.08, .11, .028), (-.38, .02, .075, .034), (-.52, .06, .09, .022))): R.add('gem' if i != 1 else 'glass', P(lathe([(0, 0), (r_, 0), (r_ * 1.1, h_ * .3), (r_ * .8, h_ * .6), (.008, h_ * .7), (.008, h_ * .8)], 8 if i == 0 else 20), sx, .78, sz), .9, walk=False, cast=False); R.add('gold', P(ball(.013), sx, .78 + h_ * .9, sz), 1., walk=False)
    J = at(*P(M([[.28, .78, .02]], [[0, 0, 0]])).v[0], -90); R.add('darkwood', J(box(.26, .015, .18, .003)), 1.2, walk=False)
    for sg in (1, -1): R.add('darkwood', J(box(.26, .075, .010, .002), 0, .01, sg * .085), 1.4, walk=False); R.add('darkwood', J(box(.010, .075, .18, .002), sg * .125, .01, 0), 1.4, walk=False)
    R.add('velvet', J(cushion(.24, .03, .16, 6), 0, .026, 0), 1.3, walk=False); hp = J(M([[0, .087, -.09]], [[0, 0, 0]])).v[0]; R.node('caixa_tampa', hp); R.add('darkwood', J(box(.27, .028, .19, .008), 0, .087, 0), 1.5, walk=False); R.add('gold', J(box(.03, .03, .006, .002), 0, .075, .094), 1., walk=False); R.end()
    e = J(M([[-.05, .050, .02]], [[0, 0, 0]])).v[0]; R.add('ivory', ball(.0085, 2), 1.3, x=e[0], y=e[1], z=e[2], walk=False); R.add('gold', tube(curve([[0, .008, 0], [.006, .014, .002], [.015, .011, .004], [.019, .003, .004]], 10), .0016, 7), 1.1, x=e[0], y=e[1], z=e[2], walk=False); pr_ = J(M([[.05, .046, 0]], [[0, 0, 0]])).v[0]; tt = np.linspace(0, 6.283, 34, endpoint=False); R.many('ivory', [ball(.0045, 1).t(pr_[0] + np.sin(q) * .045, pr_[1] + .002, pr_[2] + np.cos(q) * .036) for q in tt], [1.2] * 34, walk=False); c = J(M([[0, .06, 0]], [[0, 0, 0]])).v[0]; R.spot('joias', c, c + [-.42, .42, .05], None, 28)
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
    R.add('mirror', P(sheet(.54, 1.80, .3), .37, 1.16, .293), .8, walk=False); plant(R, 3.1, -2.55, 0, 'fern', .95, seed=31); rug(R, .55, .15, 2.9, 2.2); picture(R, Rt, 1.35, 1.75, .55, .70, 'paisagem2'); picture(R, L, 2.2 - .0, 1.95, .50, .62, 'casamento') if False else None; picture(R, F, 1.95 + .0, 1.95, .72, .54, 'casamento'); R.wspot('casamento', F, 1.95, 1.9, 1.35, 34); sconce(R, Rt, 4.6, 1.85, .45)
    R.doorway(F, 5.4, 'hall'); chandelier(R, .4, .1, 2.45, 6, .38, 2.6); R.spot('cama', [-2.0, .9, -.5], [.3, 1.8, 1.2], [-2.2, .95, -.5], 46)

@room(30, 26, 12)
def fachada(R):
    g = np.random.default_rng(3); m = plane(30, 20, .26); m.uv = None; m.v[:, 1] = -.02 + .05 * np.sin(m.v[:, 0] * .7) * np.sin(m.v[:, 2] * .5) * np.clip((np.abs(m.v[:, 0]) - 2) / 3, 0, 1); R.add('grass', m, 1.); p = plane(2.6, 14.5, .12); p.uv = None; R.add('cobble', p, 1.1, y=.015, z=3.6)
    z0 = -4.2; w = 13.; put = R.wall((-w / 2, z0), (w / 2, z0), [(6.5 - .8, 6.5 + .8, .5, 3.3)] + [(a - .55, a + .55, 1.35, 3.25) for a in (1.6, 3.9, 9.1, 11.4)] + [(a - .55, a + .55, 5.0, 7.1) for a in (1.6, 3.9, 6.5, 9.1, 11.4)], 'plaster', 0, 7.9, dado=0, step=.18, skirt=False, corn=False, tone=1.25); L = lambda *a, **k: R.light(*a, **k)
    R.add('stone', put(box(w + .1, .62, .10, .02), w / 2, 0, .04), .9); R.add('stone', put(box(w + .2, .16, .16, .02), w / 2, 4.05, .06), 1.2); R.add('stone', put(box(w + .5, .30, .34, .03), w / 2, 7.75, .12), 1.3)
    for q in (0.12, 5.2 - .4, 8.2, w - .12): R.add('stone', put(box(.34, 7.3, .12, .015), q, .55, .05), 1.15)
    lit = {(9.1, 0): 1., (1.6, 1): .6, (6.5, 1): .9, (11.4, 1): .0, (3.9, 0): 1.1, (11.4, 0): .75, (1.6, 0): .0, (3.9, 1): 0, (9.1, 1): .55}
    for (a, f_), p_ in lit.items():
        y, h = (1.35, 1.9) if f_ == 0 else (5.0, 2.1); R.add('stone', put(frame(1.1, h, .13, .07), a, y + h / 2, .01), 1.35); t = np.linspace(-1, 1, 18); R.add('stone', put(extrude([(-.72, 0)] + [(q * .72, .24 * np.cos(q * 1.57)) for q in t] + [(.72, 0)], .12), a, y + h + .10, .06), 1.3); R.add('lamp' if p_ else 'night', put(sheet(1.1, h, .25), a, y + h / 2, -.10), .35 + .5 * p_, cast=False)
        for i in (-.18, .18): R.add('ivory', put(box(.03, h, .04, .004), a + i * 1.02, y, -.05), 1.1)
        for i in range(1, 5): R.add('ivory', put(box(1.1, .026, .035, .004), a, y + h * i / 5, -.05), 1.1)
        for sg in (1, -1): S = join(box(.50, h, .035, .004), *[box(.42, .012, .012, .002).t(0, .10 + j * .10, .022) for j in range(int(h * 10) - 1)]); R.add('book', put(S.t(sg * .25, 0, 0, 0).t(0, 0, 0, -sg * 24), a + sg * .60, y, .10), 1.1)
        if p_: R.light(*put(M([[0, 0, 0]], [[0, 0, 0]]), a, y + h * .5, .9).v[0], 1.5 * p_, .25)
        if f_:
            for i in range(9): R.add('iron', put(lathe([(.012, 0), (.02, .3), (.012, .6)], 6), a - .62 + i * .155, 4.35, .42), 1.3)
            R.add('iron', put(box(1.42, .04, .05, .006), a, 4.95, .42), 1.3); R.add('stone', put(box(1.6, .10, .56, .02), a, 4.26, .26), 1.3)
    # door, porch
    R.add('darkwood', put(box(1.6, 2.8, .08, .01), 6.5, .5, -.10), 1.1)
    for sg in (1, -1): R.add('lamp', put(sheet(.42, 1.2, .3), 6.5 + sg * .38, 2.35, -.052), .7, cast=False); R.add('darkwood', put(frame(.42, 1.2, .05, .03), 6.5 + sg * .38, 2.35, -.055), 1.4); R.add('darkwood', put(frame(.42, .7, .05, .03), 6.5 + sg * .38, 1.1, -.055), 1.4)
    for i in range(3): R.add('stone', put(box(3.6 - i * .3, .17, 2.6 - i * .32, .02), 6.5, i * .17, 1.0), 1.2)
    for sg in (1, -1):
        R.add('stone', put(lathe([(.24, 0), (.24, .10), (.19, .16), (.17, .24), (.15, 2.9), (.19, 3.0), (.24, 3.06), (.24, 3.16)], 26), 6.5 + sg * 1.35, .5, 1.75), 1.35); q = put(M([[0, 0, 0]], [[0, 0, 0]]), 6.5 + sg * 1.35, 2.7, 1.2).v[0]
        R.add('iron', put(lathe([(.10, .20), (.02, .30), (0, .32)], 6), 6.5 + sg * 1.05, 2.72, .35), 1.2); R.add('lamp', put(lathe([(.065, 0), (.09, .20)], 6), 6.5 + sg * 1.05, 2.72, .35), 1., cast=False); R.light(*put(M([[0, 0, 0]], [[0, 0, 0]]), 6.5 + sg * 1.05, 2.8, .55).v[0], 2.2, .1)
    R.add('stone', put(box(3.5, .28, 2.2, .03), 6.5, 3.68, .95), 1.35)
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
    R.moon((.45, -.8, -.55), .75); R.person('iris', .35, 4.1, 172, 'stand')
