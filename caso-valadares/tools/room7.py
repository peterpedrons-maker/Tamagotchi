"""Room 7 of the Grande Hotel Sereno: thirty years of a guest nobody has spoken to. Everything is paid for, ironed and unused."""
import numpy as np
from kit import *
from props import *
from doors import doorway, gap, THEMES
from rooms import room, table_lamp, sconce
from office import radio
from outfit import grid_f, orient
from hotel import P0
THEMES.update(quarto7=('planks', 'paper', 'wood', 'warm'))
BLACK, GREY = 7.36, 7.55

def loft(ys, rx, rz, n=28, z0=None):
    """A body of ellipses, one per height."""
    a = np.linspace(0, 2 * np.pi, n); z0 = np.zeros(len(ys)) if z0 is None else z0; V = np.concatenate([np.c_[np.cos(a) * w, np.full(n, y), np.sin(a) * d + o] for y, w, d, o in zip(ys, rx, rz, z0)]); C = np.concatenate([np.c_[np.cos(a), 0 * a, np.sin(a)] for _ in ys]); return M(V, orient(V, grid_f(n, len(ys)), C))

def dummy(R, P):
    """A tailor's dummy with its back to the room: jacket, collar, hat. From the square it is a man at the window."""
    y = np.array([.80, .92, 1.04, 1.16, 1.28, 1.38, 1.45, 1.49]); R.add('dye', P(loft(y, [.235, .215, .195, .200, .222, .232, .195, .080], [.150, .138, .125, .130, .140, .135, .110, .070])), BLACK, two=True)
    R.add('dye', P(loft([.50, .64, .80], [.262, .250, .235], [.165, .160, .150])), BLACK, two=True)
    for sg in (1, -1): R.add('dye', P(tube(curve([[sg * .205, 1.42, 0], [sg * .268, 1.30, .005], [sg * .285, 1.05, .015], [sg * .272, .80, .03]], 14), np.linspace(.066, .046, 14), 12)), BLACK, walk=False)
    R.add('dye', P(tube(np.c_[np.sin(np.linspace(-2.2, 2.2, 20) + np.pi) * .085, 1.485 + .02 * np.cos(np.linspace(-2.2, 2.2, 20)), np.cos(np.linspace(-2.2, 2.2, 20) + np.pi) * .075], .020, 8)), 7.46, walk=False)
    [R.add('dye', P(box(.020, .92, .006, .002), 0, .52, -.158 + .012 * k), 7.20, walk=False) for k in (0,)]
    R.add('cloth', P(lathe([(.062, 0), (.058, .05), (.054, .10), (.045, .125), (0, .13)], 20), 0, 1.47, 0), .9); R.add('darkwood', P(lathe([(.020, 0), (.012, .03), (.024, .05), (0, .07)], 14), 0, 1.595, 0), 1.2)
    R.add('dye', P(lathe([(0, .135), (.070, .130), (.098, .115), (.102, .06), (.106, .012), (.185, .0), (.195, .008), (.186, .012), (.110, .020)], 34), 0, 1.64, 0, 0, 5), 7.30, two=True); R.add('dye', P(lathe([(.1045, .014), (.1055, .045), (.1035, .046)], 34), 0, 1.64, 0, 0, 5), 2.30, walk=False)
    R.add('darkwood', P(lathe([(.018, 0), (.022, .30), (.016, .50)], 12), 0, .06, 0), 1.2); [R.add('darkwood', P(tube(curve([[0, .16, 0], [np.sin(q) * .12, .10, np.cos(q) * .12], [np.sin(q) * .24, .015, np.cos(q) * .24]], 8), .014, 7)), 1.2) for q in (.5, 2.6, 4.7)]

def shoe(R, P, tone=7.32):
    z = np.r_[0, .002, .006, .014, np.linspace(.03, .26, 11), .272, .280, .285]; w = np.interp(z, [0, .002, .006, .014, .03, .08, .13, .20, .25, .272, .280, .285], [.002, .012, .021, .028, .033, .034, .032, .046, .041, .030, .020, .003]); h = np.interp(z, [0, .002, .006, .014, .08, .13, .17, .22, .26, .275, .285], [.052, .066, .074, .080, .082, .072, .055, .044, .036, .026, .006]); a = np.linspace(0, np.pi, 13)
    V = np.concatenate([np.c_[np.cos(a) * ww, .016 + np.sin(a) ** .7 * hh, np.full(13, zz)] for zz, ww, hh in zip(z, w, h)]); C = np.tile(np.c_[np.cos(a), np.sin(a) + .2, 0 * a], (len(z), 1)); R.add('dye', P(M(V, orient(V, grid_f(13, len(z)), C))), tone, two=True, walk=False)
    out = np.concatenate([np.c_[w * 1.10 + .002, z], np.c_[-(w * 1.10 + .002), z][::-1]]); m = extrude(out, .010); R.add('dye', P(m.t(rx=90).t(0, .015, 0)), 6.80, walk=False); R.add('ink', P(box(.052, .015, .062, .003).t(0, 0, .038)), 1.2, walk=False)
    R.add('ink', P(lathe([(0, 0), (.021, 0)], 16).t(0, 0, 0)).__class__(P(M(lathe([(0, 0), (.021, 0)], 16).v * [1, 1, 2.0], lathe([(0, 0), (.021, 0)], 16).f), 0, .0985, .068).v, lathe([(0, 0), (.021, 0)], 16).f), .8, two=True, walk=False, cast=False); [R.add('dye', P(tube([[-.014, 0, 0], [.014, 0, 0]], .0022, 5), 0, .092 - k * .010, .112 + k * .013), 7.62, walk=False) for k in range(3)]

def brass_bed(R, P, w, l):
    for sz, hh in ((-1, 1.18), (1, .82)):
        for sx in (-1, 1): R.add('gold', P(tube([[0, 0, 0], [0, hh, 0]], .022, 12), sx * w / 2, 0, sz * l / 2), .95); R.add('gold', P(ball(.036, 2), sx * w / 2, hh + .03, sz * l / 2), 1.1, walk=False)
        for y in (.36, hh - .14, hh - .02): R.add('gold', P(tube([[-w / 2, y, 0], [w / 2, y, 0]], .013, 9), 0, 0, sz * l / 2), 1.)
        n = 8; [R.add('gold', P(tube([[0, .36, 0], [0, hh - .02, 0]], .0085, 7), -w / 2 + w * (i + .5) / n, 0, sz * l / 2), 1., walk=False) for i in range(n)]
        R.add('gold', P(tube(np.c_[np.cos(np.linspace(0, np.pi, 24)) * .24, np.sin(np.linspace(0, np.pi, 24)) * .13 + hh - .02, 0 * np.linspace(0, 1, 24)], .010, 8), 0, 0, sz * l / 2), 1.05, walk=False)
    [R.add('darkwood', P(box(.05, .12, l, .006), sx * w / 2, .26, 0), 1.) for sx in (-1, 1)]; R.add('cloth', P(cushion(w - .04, .24, l - .06, 8, 26), 0, .46, 0), 1.05)
    # a counterpane drawn tight as a drum: nobody has ever sat on it
    q = plane(w + .34, l * .78, .045); u = np.abs(q.v[:, 0]) - (w / 2 + .01); q.v[:, 1] = np.where(u > 0, -u * 2.2, 0); q.v[:, 0] = np.where(u > 0, np.sign(q.v[:, 0]) * (w / 2 + .016), q.v[:, 0]); q.uv = None; R.add('dye', P(q, 0, .592, .22), 2.36, two=True, walk=False)
    for k in np.linspace(-.42, .42, 5): R.add('dye', P(box(.012, .003, l * .77, .001), k * w, .592, .22), 4.62, walk=False)
    for k in np.linspace(-.44, .44, 7): R.add('dye', P(box(w * .99, .003, .012, .001), 0, .5925, .22 + k * l * .77), 4.62, walk=False)
    f = plane(w + .30, .30, .045); u = np.abs(f.v[:, 0]) - (w / 2 + .012); f.v[:, 1] = np.where(u > 0, -u * 2.2, 0); f.v[:, 0] = np.where(u > 0, np.sign(f.v[:, 0]) * (w / 2 + .020), f.v[:, 0]); f.uv = None; R.add('cloth', P(f, 0, .598, -.44), 1.3, two=True, walk=False); R.add('cloth', P(cushion(w - .22, .15, .40, 3.2), 0, .60, -.76, 0, -14), 1.28)

def stones(R, P):
    g = np.random.default_rng(7)
    for i, (x, mat, tn, k) in enumerate(((-.38, 'gem', 1.0, 1.), (-.20, 'dye', 4.55, .9), (-.03, 'gem', 1.0, 1.25), (.16, 'dye', 3.55, .8), (.35, 'dye', 2.6, 1.))):
        for j in range(5): h = g.uniform(.05, .10) * k; R.add(mat, P(lathe([(.013 * k, 0), (.015 * k, h * .7), (0, h)], 6).t(rx=g.uniform(-28, 28), rz=g.uniform(-28, 28)), x + g.uniform(-.022, .022), .012, g.uniform(-.015, .015)), tn, walk=False)
        b = ball(.045 * k, 1); b = M(b.v * [1.1, .45, .8] * (1 + g.uniform(-.12, .12, (len(b.v), 1))), b.f); R.add('stone', P(b, x, .012, 0), .8, walk=False); R.add('ivory', P(sheet(.07, .025, .03), x, .0, .092), 1.1, walk=False)

@room(7.2, 6.0, 3.25)
def quarto7(R):
    W, D = 3.6, 3.0; R.shell('planks', beams=3, ctone=.95); A, wa, B_, wb = 4.95, 1.36, 1.65, 1.05
    B, Rt, F, L = R.walls([[(A - wa / 2, A + wa / 2, .30, 2.55), (B_ - wb / 2, B_ + wb / 2, 1.0, 2.55)], [], [gap(1.85)], []], mat='paper', dado=.95, dadomat='wood', trim='darkwood')
    R.window(B, A, wa, .30, 2.25, 2, 5, None, mat='darkwood', view=3.); R.window(B, B_, wb, 1.0, 1.55, 2, 4, 'velvet', mat='darkwood', view=3.); R.moon((-.34, -.64, 1), 1.9); beam(R, A - W, .62, 1.1, 1.8, -2.92, (-.34, -.64, 1), 2.6)
    # ---- the guest, and the lace that hides him
    x = A - W; R.node('manequim', (x, 0, -2.66)); dummy(R, at(x, 0, -2.66, 8)); R.end()
    zc = -2.30; x0, x1 = x - .98, x + .92; R.add('gold', tube([[x0 - .12, 2.78, zc], [x1 + .08, 2.78, zc]], .016, 10), 1., walk=False); [R.add('gold', ball(.032, 2), 1.1, x=q, y=2.78, z=zc, walk=False) for q in (x0 - .13, x1 + .09)]; [R.add('gold', tube([[q, 2.78, zc], [q, 2.80, -3.0]], .009, 6), 1., walk=False) for q in (x0 - .06, x1 + .03)]
    nu, nv = 90, 26; u, t = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); V = np.c_[(x0 + (x1 - x0) * u).ravel(), (2.76 - 2.70 * t).ravel(), (zc + (.030 + .022 * t) * np.sin(u * 62) + .010 * np.sin(u * 17 + t * 3)).ravel()]
    R.node('cortina7', (x0, 1.4, zc)); R.add('lace', M(V, orient(V, grid_f(nu, nv), np.tile([0, 0, 1.], (len(V), 1)))), 1.0, two=True, cast=False, walk=False); W2 = V[V[:, 1] < 1.30] - [0, 0, .035]; k2 = len(W2) // nu; R.add('cloth', M(W2, orient(W2, grid_f(nu, k2), np.tile([0, 0, 1.], (len(W2), 1)))), 1.15, two=True, cast=False, walk=False); R.add('lace', M(V - [0, 0, .05], orient(V, grid_f(nu, nv), np.tile([0, 0, 1.], (len(V), 1)))), .9, two=True, cast=False, walk=False); [R.add('gold', tube(np.c_[0 * np.linspace(0, 1, 13), np.cos(np.linspace(0, 2 * np.pi, 13)) * .024, np.sin(np.linspace(0, 2 * np.pi, 13)) * .024], .003, 5), 1.1, x=x0 + (x1 - x0) * k, y=2.775, z=zc, walk=False, cast=False) for k in np.linspace(.02, .98, 13)]; R.end()
    R.solid(x0, x1, 2.7, -3.0, zc + .06); R.spot('cortina7', [x, 1.35, zc], [x - .25, 1.62, -.10], [x, 1.32, zc], 44, [x - .1, -1.45])
    # ---- the bed, the shoes in front of it, the table at its side
    P = at(-2.42, 0, .62, 90); brass_bed(R, P, 1.22, 2.10); R.spot('cama7', [-2.3, .75, .62], [-.35, 1.78, 1.55], [-2.55, .62, .55], 44, [-.95, .75]); R.solid(-3.5, -1.35, 1.0, 0, 1.24)
    c = np.array([-1.62, 0, 1.52]); R.node('item_sapatos', c); [shoe(R, at(c[0] + sg * .06, .002, c[2] + .10, 180 + sg * 4)) for sg in (1, -1)]; R.end(); R.spot('sapatos', [-1.62, .10, 1.50], [-1.10, .82, 1.95], [-1.62, .05, 1.50], 34, [-.85, 1.9])
    x, z = -3.30, 1.68; N = at(x, 0, z, 90); R.add('darkwood', N(box(.46, .60, .42, .01)), 1.05); R.add('stone', N(box(.50, .025, .46, .008), 0, .60, 0), 1.3); [R.add('darkwood', N(frame(.34, .24, .025, .016), 0, .17, .212), 1.35)]; table_lamp(R, x - .06, .625, z - .10, 1.05, .82)
    n = P0(N, 0, .47, .21); R.node('gaveta7', n); R.add('darkwood', N(box(.40, .15, .022, .005), 0, .40, .215), 1.5, walk=False); R.add('gold', N(ball(.014), 0, .475, .238), 1., walk=False); R.add('wood', N(box(.37, .012, .36, .003), 0, .405, .03), 1.2, walk=False); [R.add('wood', N(box(.010, .09, .36, .002), sg * .18, .41, .03), 1.1, walk=False) for sg in (1, -1)]
    hk = plane(.21, .19, .015); hk.v[:, 1] += .004 * np.sin(hk.v[:, 0] * 44) * np.sin(hk.v[:, 2] * 38 + 1); hk.uv = None; R.node('item_lenco@gaveta7', P0(N, 0, .425, .10)); R.add('cloth', N(hk, 0, .424, .10, 12), 1.35, two=True, walk=False); vb = [ball(.0100, 1).t(.045 + .019 * np.cos(q * 1.257 + .3), .4315, .055 + .019 * np.sin(q * 1.257 + .3)) for q in range(5)]; R.many('dye', [N(b) for b in vb], [.66, .72, .66, .74, .68], walk=False); R.add('dye', N(ball(.006, 1), .045, .437, .055), 4.8, walk=False); R.add('leaf', N(tube([[.045, .4315, .065], [.038, .4315, .100], [.022, .4315, .130]], .0022, 5)), 1.4, walk=False); R.node('gaveta7', n); R.end()
    R.spot('gaveta7', P0(N, 0, .50, .30), P0(N, .10, 1.10, .80), P0(N, 0, .44, .20), 34, [-2.35, 2.05]); R.add('glass', N(lathe([(.026, 0), (.030, .10)], 20), .13, .625, .10), 1., walk=False, cast=False); R.add('book', N(box(.13, .032, .19, .004), .12, .625, -.11, 12), 1.1, walk=False)
    # ---- the desk under the other window: ink, a stamp, thirty years of receipts
    x, z = B_ - W, -2.42; desk(R, x, z, 0, 1.45, .74); y = .775; g = np.random.default_rng(3); banker_lamp(R, x - .50, y, z - .14, 20, 1.25); chair(R, x + .05, z + .74, 176, 'leather')
    for i, (a, b_) in enumerate(((-.12, 9), (.09, 13), (.30, 7))): [R.add('ivory', box(.17, .0016, .115, .0004), .95 + .08 * (k % 3), x=x + .20 + a + g.uniform(-.004, .004), y=y + k * .0019, z=z - .20 + g.uniform(-.004, .004), ry=g.uniform(-3, 3), walk=False) for k in range(b_)]; R.add('dye', box(.172, .002, .010, .0005), 2.4, x=x + .20 + a, y=y + b_ * .0019, z=z - .20, walk=False)
    R.node('tex_conta7', (x - .02, y + .003, z + .12)); R.add('tex', plane(.25, .19, .03), 1., x=x - .02, y=y + .003, z=z + .12, ry=4, walk=False, cast=False); R.end(); R.node('tex_rol', (x + .33, y + .003, z + .12)); R.add('tex', plane(.19, .27, .03), 1., x=x + .33, y=y + .003, z=z + .10, ry=-7, walk=False, cast=False); R.end()
    R.add('gem', lathe([(.030, 0), (.034, .012), (.030, .040), (.016, .046), (.016, .056)], 8), 1., x=x - .24, y=y, z=z - .04, walk=False, cast=False); R.add('ink', lathe([(0, 0), (.015, 0)], 14), 1., x=x - .24, y=y + .055, z=z - .04, walk=False); R.add('petal', tube(curve([[0, .03, 0], [.02, .13, .01], [.07, .23, .02]], 10), np.interp(np.linspace(0, 1, 10), [0, .4, .8, 1], [.002, .004, .015, .001]), 6), 1.3, x=x - .24, y=y, z=z - .04, walk=False)
    R.add('darkwood', lathe([(0, 0), (.020, 0), (.022, .012), (.010, .020), (.012, .050), (.018, .062), (0, .074)], 18), 1.2, x=x + .14, y=y, z=z - .02, walk=False); R.spot('escrivaninha', [x + .1, y + .05, z + .1], [x + .12, 1.52, z + .62], [x + .12, y, z + .04], 36, [x + .72, z + .86])
    # ---- the wardrobe: hollow, two doors, seven of the same
    Q = at(W - .34, 0, -1.02, -90); w, h, d = 1.5, 2.18, .58
    [R.add('darkwood', Q(box(.04, h, d, .006), sx * (w / 2 - .02), 0, 0), 1.) for sx in (1, -1)]; R.add('darkwood', Q(box(w, h, .02, .004), 0, 0, -d / 2 + .012), .7); R.add('darkwood', Q(box(w + .10, .10, d + .10, .014), 0, h, 0), 1.3); R.add('darkwood', Q(box(w + .06, .10, d + .05, .012)), 1.2); R.add('darkwood', Q(box(w - .06, .02, d - .04, .004), 0, 1.92, 0), 1.); R.add('gold', Q(tube([[-w / 2, 1.84, 0], [w / 2, 1.84, 0]], .012, 8)), 1., walk=False)
    for i in range(7):
        a = -w / 2 + .15 + i * .20; b = cushion(.085, .82, .42, 3.0, 16); R.add('dye', Q(b, a, 1.30, 0), 7.50, walk=False); R.add('dye', Q(tube(curve([[a + .035, 1.66, .13], [a + .052, 1.40, .17], [a + .050, 1.05, .16]], 10), np.linspace(.040, .030, 10), 9)), 7.60, walk=False); R.add('ivory', Q(box(.030, .10, .05, .006), a, 1.62, .17), 1.2, walk=False); R.add('dye', Q(box(.018, .24, .006, .002), a, 1.38, .212), 2.32, walk=False); R.add('metal', Q(tube([[a, 1.70, 0], [a, 1.80, 0], [a, 1.86, .012]], .003, 5)), 1.2, walk=False)
    [R.add('dye', Q(lathe([(0, .10), (.07, .095), (.09, .08), (.095, .012), (.165, 0), (.172, .006)], 26), a, 1.945, .02), t_, two=True, walk=False) for a, t_ in ((-.46, 7.3), (0, 7.34), (.46, 7.3))]
    for sg, nm in ((-1, 'porta7a'), (1, 'porta7b')):
        dw = w / 2 - .012; R.node(nm, P0(Q, sg * (w / 2 - .008), 1.0, d / 2 + .012)); cx = sg * (w / 2 - .010 - dw / 2); R.add('darkwood', Q(box(dw, h - .14, .026, .005), cx, .12, d / 2 + .014), 1.05, walk=False); [R.add('darkwood', Q(frame(dw - .16, hh, .030, .018), cx, yy, d / 2 + .028), 1.45, walk=False) for hh, yy in ((1.05, 1.45), (.58, .52))]; R.add('gold', Q(ball(.018), sg * .045, 1.12, d / 2 + .045), 1., walk=False); R.end()
    R.light(W - 1.15, 1.95, -1.02, .55, 1.6); R.solid(W - .66, W, 2.2, -1.80, -.24); R.spot('armario7', P0(Q, 0, 1.25, .34), P0(Q, -.25, 1.50, 2.05), P0(Q, 0, 1.18, .1), 46, [1.55, -1.0]); [R.add(m_, Q(box(a, b, c_, .012), px, 2.28 + py, 0), t_, walk=False) for m_, a, b, c_, px, py, t_ in (('leather', .72, .24, .40, -.26, 0, 1.), ('leather', .52, .18, .34, -.24, .24, 1.4), ('straw', .42, .30, .36, .44, 0, .9))]
    # ---- the washstand: a razor that never met a beard
    Q = at(W - .28, 0, .78, -90); R.add('darkwood', Q(box(.86, .74, .44, .012)), 1.05); R.add('stone', Q(box(.94, .035, .50, .010), 0, .74, 0), 1.35); R.add('stone', Q(box(.94, .22, .022, .008), 0, .775, -.235), 1.3); [R.add('darkwood', Q(frame(.32, .52, .03, .018), sx, .38, .222), 1.4) for sx in (-.21, .21)]; [R.add('gold', Q(ball(.012), sx * .05, .42, .245), 1.) for sx in (-1, 1)]
    R.add('china', Q(lathe([(0, .004), (.07, .004), (.09, .02), (.155, .085), (.172, .092), (.170, .098), (.150, .090), (.085, .028), (0, .018)], 34), -.05, .775, .02), 1.1, two=True, walk=False); J = lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: Q(m, a - .32, b + .775, c - .06, r, rx, rz); R.add('china', J(lathe([(0, 0), (.055, 0), (.050, .015), (.085, .09), (.075, .17), (.045, .215), (.055, .25), (.058, .262)], 26)), 1.1, two=True, walk=False); R.add('china', J(tube(curve([[-.05, .22, 0], [-.12, .21, 0], [-.125, .13, 0], [-.075, .07, 0]], 12), .009, 7)), 1.1, walk=False)
    a = np.linspace(0, 2 * np.pi, 41); ov = lambda r_: np.c_[np.sin(a) * .23 * r_, np.cos(a) * .30 * r_, 0 * a]; R.add('gold', Q(tube(ov(1.05), .020, 9, caps=False), 0, 1.45, -.255), 1.); V = np.r_[[[0, 0, 0]], ov(1.)[:-1]]; R.add('mirror', Q(M(V, orient(V, [[0, i + 1, (i + 1) % 40 + 1] for i in range(40)], np.tile([0, 0, 1.], (41, 1)))), 0, 1.45, -.252), 1.)
    R.add('ivory', Q(lathe([(0, 0), (.020, 0), (.016, .03), (.020, .055)], 16), .24, .775, .06), 1.2, walk=False); R.add('cloth', Q(lathe([(.018, .055), (.026, .085), (.022, .105), (0, .112)], 18), .24, .775, .06), 1.2, walk=False); R.add('metal', Q(box(.018, .004, .13, .001), .33, .778, .08, 24), 1.3, walk=False); R.add('ivory', Q(box(.016, .010, .12, .003), .325, .777, .16, 40), 1.1, walk=False); R.add('dye', Q(cushion(.075, .026, .050, 3.4, 14), .14, .79, .13, 12), 4.75, walk=False); R.add('cloth', Q(cushion(.30, .05, .20, 5, 14), .30, .80, -.11), 1.3, walk=False)
    R.solid(W - .52, W, 1.0, .33, 1.24); R.spot('lavatorio', P0(Q, .1, .90, .10), P0(Q, .10, 1.42, .92), P0(Q, .06, .80, .04), 40, [2.35, .8]); sconce(R, Rt, D + 1.42, 2.0, .35)
    # ---- a game of chess against himself, in the middle of the room
    cx, cz = .62, .55; rug(R, .45, .55, 2.7, 2.1, 0); round_table(R, cx, cz, .40, .74, False); s_ = .043; bx = lambda i, j: (cx + (i - 3.5) * s_, cz + (j - 3.5) * s_); R.add('darkwood', box(.40, .022, .40, .005), .9, x=cx, y=.742, z=cz, walk=False); y = .764
    for mat, k, tn in (('ivory', 0, 1.1), ('leather', 1, .8)): R.many(mat, [box(s_, .0024, s_, .0002).t(bx(i, j)[0], y, bx(i, j)[1]) for i in range(8) for j in range(8) if (i + j) % 2 == k], [tn] * 32, walk=False, cast=False)
    pw = [(.011, 0), (.012, .006), (.006, .014), (.005, .026), (.009, .030), (.008, .038), (0, .044)]; big = lambda h_: [(.013, 0), (.014, .008), (.007, .018), (.006, h_ * .6), (.012, h_ * .72), (.008, h_ * .8), (.010, h_ * .92), (0, h_)]
    for mat, tn, L_ in (('ivory', 1.25, [(0, 6, 0), (1, 6, 0), (3, 4, 0), (5, 5, 0), (6, 6, 0), (7, 6, 0), (4, 7, .078), (3, 7, .070), (0, 7, .050), (5, 7, .060), (2, 5, .055)]), ('ink', 1.6, [(0, 1, 0), (2, 1, 0), (4, 3, 0), (5, 1, 0), (6, 2, 0), (4, 0, .078), (1, 4, .070), (7, 0, .050), (2, 0, .060), (5, 2, .055)])): R.many(mat, [lathe(big(h_) if h_ else pw, 12).t(bx(i, j)[0], y + .0024, bx(i, j)[1]) for i, j, h_ in L_], [tn] * len(L_), walk=False)
    [R.add('ivory', lathe(pw, 12), 1.25, x=cx + .27, y=.742, z=cz + a_, walk=False) for a_ in (-.10, -.05, 0, .05)]; chair(R, cx - .02, cz + .82, 4, 'velvet'); chair(R, cx + .04, cz - .84, 183, 'velvet'); R.spot('xadrez', [cx, .82, cz], [cx - .52, 1.42, cz + .52], [cx, .76, cz], 34, [cx - .82, cz + .45])
    # ---- the wireless by the door, with its face to the wood
    tx, tz = .55, 2.62; side_table(R, tx, tz, .30, .62); R.node('item_radio7', (tx, .62, tz)); radio(R, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: at(tx, .62, tz, 8)(m, a, b, c, r, rx, rz)); R.many('ink', [at(tx, .62, tz, 188)(box(.27, .010, .008, .002), 0, .085 + k * .024, .099) for k in range(6)], [1.] * 6, walk=False); R.add('ink', at(tx, .62, tz, 188)(tube(curve([[.17, .04, .10], [.20, .01, .16], [.27, .004, .12], [.30, -.10, .02], [.31, -.45, .0]], 16), .004, 6)), 1.2, walk=False); R.end(); R.spot('radio7', [tx, .85, tz], [tx - .72, 1.42, tz - .92], [tx, .80, tz], 36, [tx - .1, tz - .85])
    doorway(R, F, 1.85, 'recepcao', theme='corredor', mat='darkwood'); R.node('tex_silencio', P0(F, .82, 1.42, .02)); R.add('tex', F(sheet(.17, .30, .04).t(rz=3), .82, 1.42, .016), 1., walk=False); R.end()
    # the supper tray: licked clean, with thanks
    tx, tz = 3.05, 2.42; R.add('darkwood', box(.56, .05, .40, .008), 1.15, x=tx, y=.50, z=tz); [R.add('darkwood', lathe([(.016, 0), (.022, .30), (.016, .50)], 9), 1.1, x=tx + a, z=tz + b) for a in (-.24, .24) for b in (-.16, .16)]; R.add('metal', box(.48, .010, .32, .004), 1.1, x=tx, y=.55, z=tz, walk=False); R.add('gold', tube([[tx - .23, .568, tz - .155], [tx + .23, .568, tz - .155], [tx + .23, .568, tz + .155], [tx - .23, .568, tz + .155]], .005, 6, closed=True, caps=False), 1., walk=False)
    R.add('china', lathe([(0, 0), (.07, 0), (.12, .012), (.122, .017), (.078, .006), (0, .006)], 40), 1.1, x=tx - .06, y=.560, z=tz, walk=False); cup(R, tx + .14, .560, tz + .07); [R.add('metal', box(.012, .003, .17, .001), 1.3, x=tx - .06 + a, y=.572, z=tz, ry=4, walk=False) for a in (-.018, .018)]; R.node('tex_obrigado', (tx + .13, .562, tz - .08)); R.add('tex', plane(.13, .085, .03), 1., x=tx + .13, y=.5625, z=tz - .08, ry=196, walk=False, cast=False); R.end(); R.spot('bandeja7', [tx, .62, tz], [tx - .45, 1.35, tz - .62], [tx, .56, tz], 32, [2.55, 1.75])
    # ---- the left wall: the diggings, the gold pan, the stones
    picture(R, L, D - .62, 1.86, .92, .68, 'garimpo'); R.wspot('mapa7', L, D - .62, 1.86, 1.55, 40); R.spots['mapa7']['stand'] = [-1.05, .2]
    q = D + 1.42; R.add('darkwood', L(box(1.05, .035, .21, .006), q, 1.36, .11), 1.25); [R.add('gold', L(tube(curve([[0, -.14, .01], [0, -.10, .10], [0, 0, .17]], 8), .008, 6), q + a, 1.36), 1., walk=False) for a in (-.40, .40)]; stones(R, lambda m, a=0, b=0, c=0: L(m.t(a, b, c), q, 1.385, .105)); R.wspot('minerais', L, q + .16, 1.70, 1.62, 40); R.spots['minerais']['stand'] = [-2.55, -1.30]
    R.add('copper', L(lathe([(.02, .0), (.10, .018), (.24, .070), (.262, .075), (.255, .082), (.10, .030), (0, .012)], 40).t(rx=90), q, 2.12, .0), 1.0, two=True, walk=False); bookcase(R, -3.40, -1.42, 90, .95, 1.05, .30, 2, False)
    # ---- company
    armchair(R, -.72, 2.42, 160, 'leather', 1.05, .92); floor_lamp(R, -1.42, 2.66, .55); plant(R, -.55, -2.62, 0, 'palm', .80, seed=21, potmat='terracotta'); picture(R, F, 4.15, 1.95, .62, .48, 'navio'); picture(R, Rt, D + 2.42, 1.90, .50, .62, 'santo_antonio'); sconce(R, F, 5.35, 2.0, .35)
    chandelier(R, .45, .45, 2.55, 5, .34, 1.9, crystal=False)
