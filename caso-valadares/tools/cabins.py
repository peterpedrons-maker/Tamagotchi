"""Chapter 4, the sleeping compartments: number 9 (nobody's, so Iris's), 4 (flowers, costumes, a woman in disguise who minds
not being recognised) and 5 (a widow's, too tidy). All three share a shell; 4 and 5 share a door."""
import numpy as np
from kit import *
import props
from props import *
from doors import doorway, gap
from rooms import room
from ward import P0, blanket
from hotel import suitcase
from train import vault, pane, panels, rack, tulip, dome, table_lamp_, tex, flat, g_, VIEW
W, D, SP = 1.80, 1.60, 2.22
DOOR = (.74, 2.0); LINK = (.66, 1.92)

def shell(R, door_x, link=0, blind=.2, cloth=3.32, power=1.9, drapes=True, mat='wood', carpet=None):
    """Floor, walls, vault, window, the door to the corridor and, where there is one, the door to the next compartment."""
    f = plane(W * 2, D * 2, .075); f.uv = None; R.add('planks', f, .92); lz = .92; holes = [[(W - .62, W + .62, .92, 1.90)], [gap(lz + D, *LINK)] if link > 0 else [], [gap(W - door_x, *DOOR)], [gap(D - lz, *LINK)] if link < 0 else []]
    B, Rt, F, L = R.walls(holes, mat=mat, dado=.84, dadomat='darkwood', skirt=True, corn=False, tone=.84); vault(R, SP, .50, [-W + .04, 0, W - .04]); pane(R, B, W, blind=blind, cloth=cloth, seed=int(link) + 3, drapes=drapes); doorway(R, F, W - door_x, 'carro', w=DOOR[0], h=DOOR[1], mat='wood')
    if link:
        put, q = (Rt, lz + D) if link > 0 else (L, D - lz); doorway(R, put, q, 'cabine5' if link > 0 else 'cabine4', w=LINK[0], h=LINK[1], mat='wood'); hx = q - LINK[0] / 2 + .030
        for hy in (.42, 1.52): R.add('gold', put(tube([[0, 0, 0], [0, .11, 0]], .010, 10), hx, hy, -.066), 1., walk=False); [R.add('gold', put(ball(.012, 1), hx, hy + k, -.066), 1., walk=False) for k in (-.004, .114)]; [R.add('gold', put(box(.034, .10, .004, .001), hx + d, hy + .005, -.074), .9, walk=False) for d in (.024,)]; [R.add('ink', put(ball(.004, 1), hx + .024 + a, hy + b, -.071), 1.4, walk=False) for a in (-.008, .008) for b in (.03, .08)]
        R.add('dye', put(box(.008, .17, .003, .001), hx + .010, 1.33, -.079), 4.35, walk=False); R.add('dye', put(M(ball(.010, 2).v * [.8, 1.2, .4], ball(.010, 2).f), hx + .010, 1.33, -.078), 4.40, walk=False); R.add('dye', put(M(ball(.03, 2).v * [1, .05, .8], ball(.03, 2).f), hx + .04, .006, .02), 4.30, walk=False)
    
    if carpet is None: R.add('runner', plane(1.5, 2.5, .06), 1., y=.010, z=.1, walk=False)
    else:
        for k, (w_, l_, t_) in enumerate(((1.44, 2.44, carpet), (1.32, 2.32, 4.55), (1.27, 2.27, carpet + .06), (1.10, 2.10, 4.55), (1.07, 2.07, carpet))): m = plane(w_, l_, .08); m.uv = None; R.add('dye', m, t_, y=.008 + .0012 * k, z=.1, walk=False, cast=False)
    if mat != 'wood': [(R.add('wood', put(box(.10, SP - .86, .022, .006), q, .85), 1.1, walk=False), R.add('gold', put(box(.010, SP - .90, .006, .002), q, .87, .022), 1., walk=False)) for put, Q in ((B, (.05, W - .90, W + .90, 2 * W - .05)), (Rt, (.05, 2 * D - .05)), (L, (.05, 2 * D - .05)), (F, (.05, 2 * W - .05))) for q in Q]
    dome(R, 0, SP + .48, .25, power, .15); R.moon((.10, -.50, 1), .9); return B, Rt, F, L

def berth(R, side, wool=3.40, pillow=True, seed=0, upper='shut', made='slept'):
    """The lower berth along a side wall, head to the window, and the upper one folded into the panelling or let down."""
    w, l = .90, 1.98; x = side * (W - .47); P = at(x, 0, -D + .06 + l / 2); wl = Rt_ = side; hz = l / 2
    R.add('darkwood', P(box(w, .36, l, .012), 0, .04, 0), 1.15); R.add('wood', P(box(w + .02, .05, l + .02, .012), 0, .38, 0), 1.25); fr = at(x - side * (w / 2 + .012), 0, -D + .06 + l / 2, -90 * side)
    for k in (-1, 1): panels(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: fr(m, a, b, c, r, rx, rz), k * l / 4 - l / 4 + .05, k * l / 4 + l / 4 - .05, .09, .34, mat='wood', tone=1.05); R.add('gold', fr(tube(curve([[-.05, 0, 0], [-.04, -.028, .022], [.04, -.028, .022], [.05, 0, 0]], 9), .006, 6), k * l / 4, .235, .022), 1., walk=False)
    R.add('darkwood', P(box(w, .52, .045, .012), 0, .40, hz - .01), 1.3); R.add('gold', P(tube([[-w / 2, .935, 0], [w / 2, .935, 0]], .012, 8), 0, 0, hz - .01), 1., walk=False); R.add('cloth', P(cushion(w - .04, .19, l - .08, 9, 26), 0, .51, -.02), 1.12); y = .608
    if pillow: R.add('cloth', P(cushion(.60, .15, .38, 3.0), 0, y + .055, -hz + .24, 0, -12), 1.34, walk=False)
    if made == 'flat': R.add('dye', P(blanket(w, 1.46, .15, seed=seed, slack=.0), 0, y + .006, -.52), wool, two=True, walk=False); R.add('cloth', P(blanket(w + .012, .24, .15, n=14, seed=seed, slack=0, out=.044), 0, y + .014, -.58), 1.35, two=True, walk=False)
    elif made == 'left': R.add('dye', P(blanket(w, 1.10, .16, seed=seed, slack=2.4, lump=lambda X, v: .11 * np.exp(-((v - .07) / .07) ** 2) * (1 + .6 * np.sin(X * 11))), .02, y + .006, -.12, 3), wool, two=True, walk=False); R.add('cloth', P(blanket(w - .05, .34, .13, n=18, seed=seed + 2, slack=3., lump=lambda X, v: .10 * np.sin(v * 3.14) * (1 + .5 * np.sin(X * 14))), .01, y + .012, -.40, 5), 1.35, two=True, walk=False)
    else: R.add('dye', P(blanket(w, 1.42, .15, seed=seed), 0, y + .006, -.48), wool, two=True, walk=False); R.add('cloth', P(blanket(w + .010, .24, .14, n=16, seed=seed, out=.046), 0, y + .016, -.54), 1.35, two=True, walk=False)
    for k in (-.30, .30): R.add('dye', P(blanket(w + .004, .055, .15, n=6, seed=seed, slack=.0, out=.036), 0, y + .012, .60 + k * .18), 6.62, two=True, walk=False) if made != 'left' else None
    U = at(side * W, 1.50, -D + .06 + hz, -90 * side)      # +z of this frame looks into the room, x runs along the berth
    if upper == 'shut':
        R.add('wood', U(box(l, .62, .16, .02), 0, 0, .10, 0, 7), 1.12); q = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: U(m.t(a, b, c, r, rx, rz).t(rx=7), 0, 0, .18); panels(R, q, -l / 2 + .10, l / 2 - .10, .07, .55, tone=1.2)
        for k in (-1, 1): R.add('gold', q(lathe([(0, 0), (.030, 0), (.028, .010), (.010, .016), (.010, .032), (.020, .040), (0, .046)], 16).t(rx=90), k * .30, .53, .012), 1., walk=False)
    else:
        R.add('wood', U(box(l, .07, .74, .015), 0, .02, .39), 1.15); R.add('wood', U(box(l, .16, .03, .008), 0, .06, .75), 1.3); [R.add('gold', U(tube([[k * (l / 2 - .06), .10, .74], [k * (l / 2 - .06), .74, .03]], .007, 6)), 1., walk=False) for k in (-1, 1)]
    R.solid(*sorted((side * (W - .92), side * W)), 1.0, -D, -D + l + .1)
    return P, y, U

def washstand(R, P):
    """Mahogany box, marble top, a basin let into it, brass tap, and a mirror that has seen every kind of face."""
    R.add('wood', P(box(.52, .80, .38, .01), 0, 0, 0), 1.05); Q = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz), 0, 0, .195); panels(R, Q, -.23, .23, .06, .70, mat='darkwood', tone=1.3); R.add('gold', Q(ball(.014, 1), .19, .42, .03), 1., walk=False)
    R.add('stone', P(box(.56, .035, .42, .008), 0, .80, 0), 1.5); R.add('china', P(lathe([(.165, .012), (.150, .014), (.142, .002), (.09, -.012), (0, -.016)], 30), 0, .842, .01), 1.1, walk=False, two=True); R.add('gold', P(lathe([(.166, .0), (.172, .006), (.166, .012)], 30), 0, .838, .01), 1., walk=False)
    R.add('gold', P(tube(curve([[0, 0, 0], [0, .12, 0], [0, .15, .05], [0, .11, .10]], 12), .010, 8), 0, .836, -.165), 1., walk=False); [R.add('gold', P(lathe([(0, 0), (.014, 0), (.010, .03), (.022, .04), (0, .048)], 12), k * .085, .836, -.16), 1., walk=False) for k in (-1, 1)]
    R.add('gold', P(tube([[-.20, 0, 0], [.20, 0, 0]], .007, 6), 0, .60, .235), 1., walk=False)
    R.add('cloth', P(box(.26, .32, .012, .004), -.02, .29, .238), 1.3, walk=False); R.add('dye', P(box(.262, .03, .014, .003), -.02, .34, .238), 3.45, walk=False)

def glass_over(R, put, q, y, w=.42, h=.56):
    R.add('gold', put(frame(w, h, .035, .030), q, y, .006), 1., walk=False); R.add('mirror', put(sheet(w, h, .08), q, y, .012), 1., walk=False, cast=False)

def shelf_table(R, w=.80, d=.44, y=.74, x=0.):
    """The folding table under the window."""
    P = at(x, 0, -D + d / 2 + .05); R.add('wood', P(box(w, .030, d, .010), 0, y, 0), 1.3); R.add('gold', P(box(w + .006, .010, d + .006, .003), 0, y + .010, 0), 1., walk=False); [R.add('gold', P(tube([[s * w * .36, y - .01, d * .30], [s * w * .36, y - .34, -d * .42]], .010, 7)), 1., walk=False) for s in (-1, 1)]; R.add('darkwood', P(box(w * .9, .06, .03, .006), 0, y - .36, -d / 2 + .01), 1.2, walk=False); return at(x, y + .030, -D + d / 2 + .05), y + .030

def gown(R, P, tone, L=1.36, flare=.24, trim=None, collar=True, seed=0):
    """A dress on a hanger: shoulders, waist, a skirt in deep folds, two empty sleeves."""
    nu, nv = 72, 34; u, v = np.meshgrid(np.linspace(0, 2 * np.pi, nu, endpoint=False), np.linspace(0, 1, nv)); wd = np.interp(v, [0, .03, .09, .20, .31, .36, .60, 1.], [.045, .115, .165, .150, .108, .112, .112 + flare * .55, .112 + flare]); dp = np.interp(v, [0, .03, .09, .20, .31, .36, 1.], [.030, .045, .062, .075, .055, .060, .105]); fold = sstep(.34, .60, v) * .13 * np.sin(u * 9 + seed + v * 1.6)
    V = np.c_[(np.sin(u) * wd * (1 + fold)).ravel(), (-v * L).ravel(), (np.cos(u) * dp * (1 + fold * 2.4)).ravel()]; f = grid_f(nu, nv, True); R.add('dye', P(M(V, orient(V, f, V * [1, 0, 1] + 1e-6))), tone, two=True, walk=False)
    for sg in (1, -1): R.add('dye', P(tube(curve([[sg * .120, -.075, 0], [sg * .190, -.20, .012], [sg * .205, -.42, .022], [sg * .190, -.60, .035]], 14), np.linspace(.052, .036, 14), 12)), tone + .04, walk=False); trim and R.add('dye', P(lathe([(.036, 0), (.042, .012), (.036, .026)], 16), sg * .190, -.615, .035), trim, walk=False)
    a = np.linspace(0, 2 * np.pi, 41)[:-1]; R.add('dye', P(tube(np.c_[np.sin(a) * .112, 0 * a - L * .333, np.cos(a) * .060], .014, 7, True)), trim or tone + .1, walk=False)
    if collar: R.add('dye', P(tube(np.c_[np.sin(a) * .052, 0 * a - .012, np.cos(a) * .040], .012, 6, True)), trim or tone + .1, walk=False)
    R.add('gold', P(tube(curve([[0, .01, 0], [0, .06, 0], [.022, .085, 0], [.0, .11, 0], [-.018, .10, 0]], 12), .0045, 6)), 1., walk=False)

def hatbox(R, x, y, z, r=.17, h=.17, tone=2.55, band=6.8):
    P = at(x, y, z); R.add('dye', P(lathe([(0, 0), (r, 0), (r, h * .75), (0, h * .75)], 34)), tone, walk=False); R.add('dye', P(lathe([(r + .006, h * .60), (r + .007, h), (0, h + .004)], 34)), tone + .10, walk=False); R.add('dye', P(lathe([(r + .009, h * .62), (r + .010, h * .74)], 34)), band, walk=False); R.add('dye', P(tube(curve([[-r * .5, h, 0], [0, h + .06, 0], [r * .5, h, 0]], 9), .006, 6)), band, walk=False)

def boa(R, pts, tone, seed=1, k=1.):
    """A feather boa."""
    g = g_(seed); C = curve(pts, 60); F = []; T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    for i in range(330): j = g.integers(0, 60); d = g.normal(size=3); d -= T[j] * (d @ T[j]); d /= np.linalg.norm(d) + 1e-6; e = d * .8 + T[j] * .35 - np.array([0, .25, 0]); L_ = k * g.uniform(.05, .085); ry = np.degrees(np.arctan2(e[0], e[2])); rx = -np.degrees(np.arctan2(e[1], np.hypot(e[0], e[2]))); F.append(blade(L_, .024, .3, .2, 4, .2).t(rx=rx).t(ry=ry).t(*C[j]))
    R.many('dye', F, list(int(tone) + np.clip(tone % 1 + g.uniform(-.14, .14, len(F)), .06, .94)), two=True, walk=False); R.add('dye', tube(C, .018 * k, 7), tone, walk=False)

def key(R, P, tag=None):
    a = np.linspace(0, 6.283, 21)[:-1]; R.add('gold', P(tube(np.c_[np.cos(a) * .018, 0 * a + .004, np.sin(a) * .018], .0035, 5, True)), 1., walk=False); R.add('gold', P(tube([[0, .004, .018], [0, .004, .080]], .0036, 6)), 1., walk=False); [R.add('gold', P(box(.018, .005, .006, .001), .010, .002, z), 1., walk=False) for z in (.064, .076)]

def tray(R, P):
    R.add('metal', P(lathe([(0, 0), (.165, 0), (.175, .014), (.170, .015), (.160, .005), (0, .005)], 34)), 1.2, walk=False)

@room(W * 2, D * 2, 2.75)
def cabine9(R):
    """Nobody's compartment. What belongs to Iris fits in one suitcase; everything else was waiting for somebody."""
    props.rn = g_(91); B, Rt, F, L = shell(R, -.35, 0, .12, 3.36, carpet=3.30); P, y, U = berth(R, 1, 3.38, seed=4)
    # the pillow, a sugared almond and a card from a very polite voice
    c = P0(P, -.10, y + .15, -.40); R.node('cartao9', c); R.add('ivory', P(box(.150, .002, .098, .0005), -.12, y + .030, -.36, 250), 1.2, walk=False); R.end(); R.node('tex_cartao_ninguem@cartao9', c); R.add('tex', P(plane(.146, .094, .02), -.12, y + .0335, -.36, 250), 1., walk=False, cast=False); R.end(); [R.add('dye', P(M(ball(.012, 2).v * [1, .7, 1.5], ball(.012, 2).f), -.20 - .03 * k, y + .036, -.27 + .02 * k, 40 * k), t, walk=False) for k, t in enumerate((2.86, 6.95))]; R.spot('cama9', c - [0, .10, 0], c + [-.62, .52, .20], None, 34)
    # the table: the ticket in nobody's name, the key, coffee, and tamales with a note from the inspector
    T, ty = shelf_table(R, .84, .46, x=-.22); table_lamp_(R, -.56, ty, -D + .20, 3.42, .8); flat(R, T, 'passagem_ninguem', .02, .004, .06, .25, .115, 12); key(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: T(m.t(a, b, c, r, rx, rz), -.18, 0, .10, 70)); cup(R, .12, ty, -D + .16)
    Q = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: T(m.t(a, b, c, r, rx, rz), .27, 0, -.02, -14); [R.add('dye', Q(cushion(.080, .046, .155, 3.2, 14), k * .078, .024 + (.044 if k == 0 else 0), 0), 4.70 + .05 * k, walk=False) for k in (-.5, .5, 0)]; [R.add('ivory', Q(tube(np.c_[np.cos(a) * (.085 if k else .0), .035 + np.sin(a) * .042, 0 * a + z] if False else [[-.10, .02, z], [-.04, .07, z], [0, .094, z], [.04, .07, z], [.10, .02, z]], .003, 5)), 1., walk=False) for a in [0] for k, z in ((1, -.03), (1, .03))]
    R.node('tex_bilhete_pamonha', P0(T, .27, .11, .10)); R.add('tex', T(sheet(.13, .10, .02), .27, .058, .085, -12, -22), 1., walk=False, cast=False, two=True); R.end()
    q = P0(T, 0, .03, .05); R.spot('mesa9', q, q + [.10, .58, .62], None, 38); R.spot('janela9', [0, 1.42, -D], [0, 1.44, .10], [0, 1.40, -D - .4], 52); chair(R, -.62, -D + .82, 160)
    # opposite: basin, mirror, hooks, and the rack with the one suitcase
    S = at(-W + .22, 0, .10, 90); washstand(R, S); glass_over(R, L, D - .10, 1.40); tulip(R, L, D - .48, 1.52, .5); tulip(R, Rt, D - 1.34, 1.18, .40) if False else None; q = P0(L, D - .10, 1.32, .02); R.spot('pia9', q, q + [1.05, .10, .10], None, 40)
    R.add('glass', S(lathe([(0, .004), (.028, .004), (.032, .095)], 16), .20, .836, -.08), 1., walk=False, cast=False, two=True); R.add('dye', S(M(cushion(.07, .028, .045, 3, 12).v, cushion(.07, .028, .045, 3, 12).f), -.20, .852, .06, 20), 2.90, walk=False)
    hook_rack(R, L, D - 1.0, 1.72, .62, (('hat', .34), ('none', 0), ('none', 0))); U_ = at(-W + .11, .10, 1.02, 0, ); R.add('dye', U_(lathe([(.004, .06), (.030, .22), (.046, .60), (.034, .78), (.012, .80)], 14), 0, 0, 0, 0, 0, 3), 2.40, walk=False); R.add('metal', U_(tube([[0, 0, 0], [0, .10, 0]], .005, 6), 0, 0, 0, 0, 0, 3), 1., walk=False); R.add('darkwood', U_(tube(curve([[0, .80, 0], [0, .95, 0], [.04, 1.0, 0], [.08, .95, 0]], 12), .011, 8), 0, 0, 0, 0, 0, 3), 1.2, walk=False)
    rack(R, L, D - .75, D + .85, 1.94); suitcase(R, -W + .20, 1.955, -.42, 90, .60, .30, .30, 0.34); hatbox(R, -W + .18, 1.965, .20, .15, .14, 3.46)
    # the bell for the attendant, the light switch, the number inside the door
    tex(R, F, 'num9', W + .35, 2.18, .11, .11, .05); R.add('gold', Rt(lathe([(0, 0), (.032, 0), (.028, .010), (.012, .012), (.010, .020), (0, .022)], 18).t(rx=90), D + .62, 1.25, .004), 1., walk=False); tex(R, Rt, 'aviso_campainha', D + .62, 1.48, .20, .24)
    # under the door
    c = np.array([-.35, .012, D - .30]); R.node('envelope9', c); R.add('ivory', box(.19, .004, .115, .001), 1.15, x=c[0], y=c[1], z=c[2], ry=197, walk=False); R.end(); R.node('tex_envelope_ninguem@envelope9', c); R.add('tex', plane(.186, .111, .02).t(ry=197), 1., x=c[0], y=c[1] + .0055, z=c[2], walk=False, cast=False); R.end(); R.spot('envelope9', c, c + [.10, .72, -.50], None, 32)

@room(W * 2, D * 2, 2.75)
def cabine4(R):
    """The star of the wireless travels incognito, with eleven pieces of luggage."""
    props.rn = g_(41); g = g_(42); B, Rt, F, L = shell(R, .30, 1, .20, 2.36, 2.0, mat='floral'); P, y, U = berth(R, -1, 2.52, seed=7, upper='open', made='left')
    # upper berth: hat boxes; lower: tomorrow's scripts and a fan of letters
    for i, (a, r, h, t, b) in enumerate(((-.70, .19, .18, 2.66, 6.9), (-.24, .17, .20, 4.70, 2.4), (.24, .20, .15, 6.70, 2.35), (.70, .16, .19, 2.40, 4.8))): q = P0(U, a, .095, .36); hatbox(R, *q, r, h, t, b)
    q = P0(U, .24, .245, .36); hatbox(R, *q, .15, .13, 2.80, 6.8)
    A = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: P(m.t(a, b, c, r, rx, rz), .05, y + .060, .56)
    for i, (n, a, c, r) in enumerate((('roteiro112', .06, -.10, 104), ('roteiro113', .02, .16, 82))): R.add('ivory', A(box(.215, .016, .295, .002), a, .012 * i, c, r), 1.1, walk=False); R.node('tex_' + n, P0(A, a, .03 + .012 * i, c)); R.add('tex', A(plane(.21, .29, .03), a, .0175 + .012 * i, c, r), 1., walk=False, cast=False); R.end()
    R.add('dye', A(tube([[0, 0, 0], [.14, .0, .06]], .005, 6), .02, .036, -.02), 2.36, walk=False); q = P0(A, 0, .02, .05); R.spot('roteiro', q, q + [.66, .72, .10], None, 34)
    # the dressing table under the window
    T, ty = shelf_table(R, 1.06, .48, x=.28); m = at(.28, ty, -D + .17); R.add('gold', m(frame(.30, .38, .022, .02), 0, .25, 0, 0, -8), 1., walk=False); R.add('mirror', m(sheet(.29, .37, .06), 0, .25, .006, 0, -8), 1., walk=False, cast=False); R.add('gold', m(lathe([(0, 0), (.09, 0), (.08, .012), (.012, .02), (.010, .07)], 20), 0, 0, 0), 1., walk=False)
    [R.add('lamp', m(ball(.018, 2), sx * .175, .10 + .10 * k, .015), .95, walk=False, cast=False) for sx in (-1, 1) for k in range(4)]; R.light(.28, ty + .30, -D + .42, .95, .10)
    for a, c, t, h, r in ((-.42, .02, 2.8, .05, .034), (-.33, .10, 4.75, .035, .028), (-.40, .14, 6.8, .045, .030), (.40, .10, 2.4, .06, .026)): R.add('dye', T(lathe([(0, 0), (r, 0), (r, h), (0, h)], 22), a, 0, c), t, walk=False); R.add('gold', T(lathe([(r + .001, h * .72), (r + .002, h + .004), (0, h + .008)], 22), a, 0, c), 1., walk=False)
    R.add('glass', T(lathe([(0, 0), (.028, 0), (.036, .03), (.030, .062), (.008, .070), (.008, .09)], 18), .30, 0, .02), 1., walk=False, cast=False); R.add('dye', T(ball(.020, 2), .30, .10, .02), 2.6, walk=False); R.add('ivory', T(lathe([(0, 0), (.050, 0), (.052, .03), (0, .032)], 26), -.20, 0, .13), 1.1, walk=False); R.add('dye', T(M(ball(.044, 2).v * [1, .45, 1], ball(.044, 2).f), -.20, .045, .13), 2.92, walk=False)
    q = P0(T, .10, .01, .15); R.node('cilios4', q); R.add('dye', T(box(.110, .012, .058, .003), .10, .001, .15, -12), 0.24, walk=False); [R.add('ink', T(tube(curve([[k * .024 - .015, .015, 0], [k * .024, .015, -.010 ], [k * .024 + .015, .015, 0]], 7), .0014, 4), .10, 0, .15, -12), 1., walk=False) for k in (-1, 1)]; [R.add('ink', T(tube([[k * .024 + (j - 3) * .0045, .015, -.008], [k * .024 + (j - 3) * .006, .016, -.020]], .0007, 3), .10, 0, .15, -12), 1., walk=False) for k in (-1, 1) for j in range(7)]; R.add('metal', T(cushion(.022, .014, .072, 3, 12), .205, .008, .16, 28), 1.4, walk=False); R.add('dye', T(lathe([(0, 0), (.007, 0), (.006, .014), (0, .015)], 10).t(rx=90), .222, .008, .192, 28), 2.3, walk=False); R.end(); R.spot('cilios4', q, q + [.06, .42, .40], None, 32)
    round_ = at(.36, 0, -D + .92); R.add('velvet', round_(cushion(.40, .10, .40, 2.3, 20), 0, .46, 0), 1.); [R.add('gold', round_(tube(curve([[np.sin(k) * .13, .44, np.cos(k) * .13], [np.sin(k) * .20, .22, np.cos(k) * .20], [np.sin(k) * .18, .01, np.cos(k) * .18]], 9), .011, 7)), 1.) for k in (.8, 2.37, 3.94, 5.5)]
    # flowers from admirers she pretends not to have
    flowers(R, 1.02, ty - .0, -D + .22, .62, 2.62, 11, n=20) if False else None; a4 = at(1.36, 0, -D + .32); R.add('darkwood', a4(box(.46, .52, .40, .01)), 1.2); flowers(R, 1.28, .55, -D + .34, .92, 2.70, 11, n=26); flowers(R, 1.55, .55, -D + .24, .60, 6.84, 12, n=16); flowers(R, 1.20, .0, -D + .74, 1.0, 4.72, 13, vase='metal', n=28); flowers(R, -.72, .0, D - .20, 1.15, 6.80, 14, vase='metal', n=30); R.node('tex_cartao_fa', P0(a4, -.10, .60, .16)); R.add('tex', a4(sheet(.12, .08, .02), -.13, .585, .18, -18, -14), 1., walk=False, cast=False, two=True); R.end()
    # the wardrobe trunk, open like a book, against the right wall: it used to stand in front of the other door
    X = at(W - .30, 0, -.30, -90); R.add('dye', X(box(.60, 1.24, .05, .012), 0, .02, -.24), 2.32); [R.add('dye', X(box(.05, 1.24, .44, .012), s * .30, .02, -.02), 2.34) for s in (-1, 1)]; [R.add('dye', X(box(.60, .05, .44, .012), 0, b, -.02), 2.36) for b in (.02, 1.22)]; [R.add('gold', X(box(.07, .07, .02, .004), s * .295, b, .20), 1., walk=False) for s in (-1, 1) for b in (.03, 1.19)]; R.add('gold', X(tube([[-.27, 0, 0], [.27, 0, 0]], .009, 7), 0, 1.13, -.02), 1., walk=False)
    [R.add('dye', X(M(lathe([(.055, 0), (.075, -.10), (.060, -.35), (.105, -.92)], 20).v * [.55, 1, 1.5], lathe([(.055, 0), (.075, -.10), (.060, -.35), (.105, -.92)], 20).f), a, 1.10, -.02), t, two=True, walk=False) for a, t in ((-.20, 4.62), (-.10, 2.70), (.01, 6.86), (.11, 0.40), (.21, 2.45))]
    P_ = at(W - .30, 0, -.30, -90); tex(R, P_, 'etiqueta_mala', .0, .20, .16, .11, .215, -8) if False else None
    # what is hung up: a gown, a boa, dark glasses and the headscarf of a woman who does not want to be noticed
    G = Rt; gown(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: F(m.t(a, b, c, r, rx, rz), W + .98, 1.86, .15), 4.66, 1.40, .26, 6.9, seed=2); R.add('darkwood', F(box(.76, .10, .025, .006), W + 1.02, 1.93, .012), 1.25, walk=False); R.add('gold', F(tube([[0, .04, .02], [0, .04, .16]], .007, 6), W + .98, 1.92), 1., walk=False); fz = P0(F, W + 1.32, 1.95, .09); boa(R, [fz + [0, -.72, .0], fz + [.03, -.30, -.02], fz + [0, .04, -.02], fz + [-.10, -.20, -.03], fz + [-.13, -.82, -.02]], 2.74)
    # by the connecting door: the case that has been dragged aside, the scrape it left, and the tea
    suitcase(R, W - .24, 0, .42, 84, .58, .40, .20, 2.36); a = np.linspace(0, 1, 26); [R.add('ivory', tube(np.c_[W - .13 - dx - .07 * np.sin(a * 2.2), 0 * a + .009, .70 + a * (.50 - dx * .2)], .0050, 4), .80, walk=False, cast=False) for dx in (0, .030, .215, .245)]
    q = P0(Rt, .92 + D - LINK[0] / 2 + .05, 1.50, -.07); R.spot('dobradica4', q, q + [-.56, .06, .16], None, 30); q = np.array([W - .24, .26, .48]); R.spot('mala4', q, q + [-.98, .92, .50], None, 42)
    s = at(-.72, 0, .86); R.add('darkwood', s(lathe([(.02, 0), (.15, .012), (.022, .04), (.018, .50), (.05, .53)], 20)), 1.2); R.add('wood', s(lathe([(0, .53), (.21, .53), (.215, .545), (.20, .555), (0, .555)], 30)), 1.3); tr = at(-.72, .556, .86); tray(R, tr); teapot(R, -.76, .562, .82, 200, .72); cup(R, -.63, .562, .92); R.add('dye', tr(lathe([(0, 0), (.026, 0), (.028, .05), (.022, .058), (0, .06)], 18), -.02, .006, .11), 4.66, walk=False); [R.add('dye', tr(M(ball(.021, 2).v * [1, .5, 1], ball(.021, 2).f), .08 + .02 * k, .014, -.06 + .03 * k), 4.88, walk=False) for k in range(2)]; q = P0(tr, 0, .04, 0); R.spot('cha4', q, q + [.36, .56, -.52], None, 34)
    glass_over(R, F, W - 1.12, 1.45, .40, .58) if False else None; tex(R, F, 'num4', W - .30, 2.18, .11, .11, .05); tulip(R, Rt, D + .22, 1.60, .55); tulip(R, L, D - .84, 1.60, .45)
    tex(R, L, 'foto_gloria', D - .84, 1.28, .14, .19, .02, 4); tex(R, L, 'foto_gloria2', D - 1.06, 1.36, .13, .17, .02, -7); q = P0(L, D - .92, 1.32, .02); R.spot('fotos4', q, q + [.92, .06, .06], None, 34)

@room(W * 2, D * 2, 2.75)
def cabine5(R):
    """The widow's compartment: blind down, bed made, grief laid out in straight lines."""
    props.rn = g_(51); g = g_(52); B, Rt, F, L = shell(R, -.30, -1, .95, 7.16, 1.3, mat='damask', carpet=7.16); P, y, U = berth(R, 1, 7.34, seed=9, made='flat'); K = 7.10
    T, ty = shelf_table(R, .84, .44, x=-.20); table_lamp_(R, -.52, ty, -D + .20, 7.3, .85)
    # the late husband, in a frame that still has its price; ribbon, handkerchiefs, syrup, one cup of ginger tea
    c = P0(T, .02, .12, -.02); R.node('retrato5', c); fr = lambda m, a=0, b=0, z=0, r=0, rx=0, rz=0: T(m.t(a, b, z, r, rx, rz), .02, .115, -.02, 6, -9); R.add('gold', fr(frame(.17, .215, .020, .016)), 1., walk=False); R.add('ink', fr(box(.17, .21, .006, .001), 0, -.105, -.008), 1., walk=False); R.add('dye', fr(tube(curve([[.03, .118, .014], [.085, .075, .016], [.098, .02, .014]], 8), .008, 6)), K, walk=False); R.end(); R.node('tex_retrato_finado@retrato5', c); R.add('tex', fr(sheet(.165, .21, .02), 0, 0, .004), 1., walk=False, cast=False); R.end(); R.spot('retrato5', c, c + [-.02, .10, .62], None, 32)
    [R.add('cloth', T(box(.12, .006, .12, .002), .26, .006 * k, .06, k * 2), 1.4 - .02 * (k % 2), walk=False) for k in range(7)]; R.add('bottle', T(lathe([(0, 0), (.026, 0), (.028, .01), (.028, .085), (.010, .10), (.012, .13), (0, .132)], 16), -.16, 0, -.06), .8, walk=False); R.node('tex_xarope', P0(T, -.16, .05, -.03)); R.add('tex', T(sheet(.040, .046, .01), -.16, .050, -.0310), 1., walk=False, cast=False); R.end()
    cup(R, -.06, ty, -D + .40); q = np.array([-.06, ty + .04, -D + .40]); R.spot('xicara5', q, q + [.12, .48, .46], None, 30); R.add('dye', T(M(ball(.020, 2).v * [1, .5, 1], ball(.020, 2).f), .04, .010, .12), 4.88, walk=False)
    # the veil on its stand
    X = at(-W + .22, 0, .12, 90); washstand(R, X); glass_over(R, L, D - .12, 1.42); R.add('dye', L(sheet(.44, .58, .05), D - .12, 1.42, .030), 7.22, walk=False, two=True); v = X; R.add('cloth', v(M(lathe([(.045, 0), (.040, .05), (.070, .11), (.078, .17), (.060, .235), (0, .262)], 24).v * [1, 1, 1.12], lathe([(.045, 0), (.040, .05), (.070, .11), (.078, .17), (.060, .235), (0, .262)], 24).f), -.10, .842, -.03), 1.25, walk=False); R.add('dye', v(lathe([(.150, .175), (.152, .182), (.084, .190), (.080, .262), (.0, .275)], 32), -.10, .842, -.03, 0, 4), K, walk=False, two=True)
    nu, nv = 60, 16; u, t = np.meshgrid(np.linspace(0, 2 * np.pi, nu, endpoint=False), np.linspace(0, 1, nv)); rr = (.150 + .012 * t + .010 * np.sin(u * 11) * t); V = np.c_[(np.sin(u) * rr).ravel(), (.178 - .30 * t).ravel(), (np.cos(u) * rr).ravel()]; f = grid_f(nu, nv, True); j = f % nu; keep = np.array([(((q > nu * .13) & (q < nu * .87)) | (q == int(nu * .13))).all() for q in j]); R.node('veu5', P0(v, -.10, 1.0, -.03)); R.add('dye', v(M(V, orient(V, f[keep], V * [1, 0, 1] + 1e-6)), -.10, .842, -.03), 7.30, two=True, walk=False); R.end(); q = P0(v, -.10, 1.02, 0); R.spot('veu5', q, q + [.80, .14, .26], None, 34)
    # the mourning dress, with a fringe of ballast and one petal on its hem
    dz = W - 1.12; gown(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: F(m.t(a, b, c, r, rx, rz), dz, 1.84, .16), K, 1.46, .25, 7.26, seed=5); R.add('darkwood', F(box(.70, .10, .025, .006), dz, 1.91, .012), 1.25, walk=False); R.add('gold', F(tube([[0, .04, .02], [0, .04, .17]], .007, 6), dz, 1.90), 1., walk=False); hem = P0(F, dz, .40, .24)
    for i in range(16): a = g.uniform(-1.3, 1.3); r_ = P0(F, dz + np.sin(a) * g.uniform(.24, .36), .385 + g.uniform(0, .035), .16 + np.cos(a) * g.uniform(.100, .125)); R.add('stone', ball(.0065 + .003 * g.random(), 1), 1.5, x=r_[0], y=r_[1], z=r_[2], walk=False)
    for i in range(9): r_ = P0(F, dz + g.uniform(-.30, .30), .006, .18 + g.uniform(-.08, .14)); R.add('stone', box(.012, .008, .010, .002), 1.5, x=r_[0], y=r_[1] - .003, z=r_[2], ry=g.uniform(0, 90), walk=False)
    p = P0(F, dz + .10, .42, .268); R.add('dye', blade(.045, .030, .3, .3, 5, .2).t(rx=-60), 2.74, x=p[0], y=p[1], z=p[2], ry=170, two=True, walk=False); p = P0(F, dz - .12, .012, .30); R.add('dye', blade(.045, .030, .2, .2, 5, .2), 2.80, x=p[0], y=p[1], z=p[2], ry=40, two=True, walk=False); R.spot('vestido5', hem, hem + [-.22, .42, -.86], None, 36)
    # rosary on the berth rail, a prayer book that opens at the wrong page, and a suitcase with nothing in it
    q = P0(P, .02, y + .045, .30); R.add('ink', P(box(.13, .035, .19, .006), .02, y + .020, .34, 24), 1.4, walk=False); R.add('gold', P(box(.05, .002, .006, .0005), .02, y + .056, .34, 24), 1., walk=False); R.add('gold', P(box(.006, .002, .07, .0005), .02, y + .056, .34, 24), 1., walk=False); a = np.linspace(0, 6.283, 34)[:-1]; [R.add('ink', P(ball(.0062, 1), .02 + np.cos(k) * .15 + .02 * np.sin(k * 3), y + .024, .33 + np.sin(k) * .17), 1.6, walk=False) for k in a]; R.spot('leito5', q, q + [-.72, .74, .12], None, 38)
    suitcase(R, -W + .22, 0, -1.06, 90, .50, .34, .17, 7.18); q = P0(L, D - .92 - LINK[0] / 2 + .05, 1.50, -.07); R.spot('dobradica5', q, q + [.56, .06, -.16], None, 30)
    rack(R, Rt, D + .52, D + 1.30, 1.94); hatbox(R, W - .18, 1.965, .96, .16, .15, 7.22, 7.6); tulip(R, Rt, D + .86, 1.52, .40); tex(R, F, 'num5', W + .30, 2.18, .11, .11, .05); tex(R, F, 'aviso_silencio', W + 1.14, 1.52, .22, .30, .02)
