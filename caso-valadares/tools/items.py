"""Every piece of evidence as an object to hold: one node per item, centred on its own spot and scaled to about one unit.
marks = named points on an item (position, outward normal); the texts that go with them live in src/data/case1.js."""
import numpy as np, trimesh
from kit import *
from outfit import grid_f, orient
from props import cup

GAP = 3.
class Set(Room):
    def __init__(s): super().__init__('itens', 60, 4, 3); s.marks, s.sheets, s.count = {}, {}, 0
    def item(s, id, fn, size=1.):
        S = Room(id, 1, 1); S.marks = {}; S.sheet = None; S.mark = lambda n, p, d=(0, 0, 1): S.marks.__setitem__(n, [list(map(float, p)), list(map(float, d))]); fn(S)
        V = np.concatenate([p['m'].v for p in S.parts]); lo, hi = V.min(0), V.max(0); c = (lo + hi) / 2; k = size / np.linalg.norm(hi - lo) * 1.6; o = np.array([s.count * GAP - 24., 0, 0]); s.count += 1; T = lambda v: (np.asarray(v) - c) * k + o
        s.nodes[id] = [float(x) for x in o]
        for n, pv in S.nodes.items(): b, *up = n.split('@'); s.nodes[f'{b}@{up[0] + "_" + id if up else id}' if b.startswith('tex_') else f'{b}_{id}@{id}'] = [float(x) for x in (T(pv) if not b.startswith('tex_') or up else o)]
        for p in S.parts:
            n = p['node']; p['m'].v = T(p['m'].v)
            if n: b, *up = n.split('@'); n = f'{b}@{up[0] + "_" + id if up else id}' if b.startswith('tex_') else f'{b}_{id}@{id}'
            p['node'] = n or id; s.oid = s.oid % 250 + 1; p['id'] = s.oid; s.parts.append(p)
        s.marks[id] = {n: [((np.array(p) - c) * k).round(4).tolist(), d] for n, (p, d) in S.marks.items()}
        if S.sheet: s.sheets[id] = [round(x * k, 4) for x in S.sheet] + ((np.zeros(3) - c) * k).round(4).tolist()

def leafs(S, tex, w, h, bend=.03, folds=(), thick=0., back=True, ear=.0, seed=0):
    """A sheet of paper seen from both sides. Facing +z, slightly curled, with creases where it was folded."""
    g = np.random.default_rng(seed); ph = g.uniform(0, 6, 3); m = sheet(w, h, w / 26); x, y = m.v[:, 0] / w, m.v[:, 1] / h
    z = bend * w * (np.cos(x * 2.4 + .3) - .8 + .35 * np.sin(y * 3 + ph[0]) * x + .10 * np.sin(x * 9 + ph[1]) * np.sin(y * 7 + ph[2]))
    for q in folds: z = z - .035 * w * np.exp(-np.abs(y - q) * 9)
    if ear: d = np.clip((x + .5) + (.5 - y) - (2 - ear), 0, 1) if False else np.clip(ear - ((.5 - x) + (.5 - y)), 0, 1); z = z + d * w * 1.1
    m.v[:, 2] = z; S.sheet = [w, h]; e = max(thick, w * .004)
    S.node('tex_' + tex, (0, 0, 0)); S.add('tex', M(m.v.copy(), m.f, False, m.uv), 1., cast=False); S.end()
    if back: b = M(m.v - [0, 0, e], m.f[:, ::-1], False, np.c_[1 - m.uv[:, 0], m.uv[:, 1]]); S.node('tex_' + tex + '_b', (0, 0, 0)); S.add('tex', b, 1., cast=False); S.end()
    return m, e
def card_edge(S, m, e, mat='ivory', tone=1.):
    """Closes the rim of a thick card."""
    nx = len(np.unique(m.v[:, 0].round(6))); ny = len(m.v) // nx; I = np.arange(nx * ny).reshape(ny, nx); L = np.r_[I[0], I[1:, -1], I[-1, -2::-1], I[-2:0:-1, 0]]; A = m.v[L]; n = len(L); V = np.r_[A, A - [0, 0, e]]; F = [t for i in range(n) for t in ([i, (i + 1) % n, i + n], [(i + 1) % n, (i + 1) % n + n, i + n])]; S.add(mat, M(V, orient(V, np.array(F), V * [1, 1, 0])), tone, cast=False)

ring = lambda r, y, n=48: np.c_[np.sin(np.linspace(0, 2 * np.pi, n)) * r, np.full(n, y), np.cos(np.linspace(0, 2 * np.pi, n)) * r]

def xicara(S):
    cup(S, 0, 0, 0, True) if False else cup(S, 0, 0, 0)
    prof = np.array([(.022, .004), (.030, .018), (.038, .040), (.041, .056)]); r = lambda y: np.interp(y, prof[:, 1], prof[:, 0]) + .0004
    F, T, L = [], [], []
    for i in range(7):
        a = i * 360 / 7 + 12; y = .005 + .037 + .003 * (-1) ** i; R0 = r(y - .005)
        for q in range(5): b = q * 72 + 20; F.append(ball(.0030, 1).t(0, 0, 0).t(R0 * 0 + .0036 * np.cos(np.radians(b)), y + .0036 * np.sin(np.radians(b)), 0)); T.append(.55 if i % 2 else 2.62)
        for m in F[-5:]: m.v[:, 2] = m.v[:, 2] * .22 + R0; m.v = m.t(ry=a).v
        c = ball(.0016, 1); c.v[:, 2] = c.v[:, 2] * .4 + R0 + .0006; c.v[:, 1] += y; F.append(c.t(ry=a)); T.append(4.7)
        lf = ball(.0034, 1); lf.v[:, 1] = lf.v[:, 1] * .45 + y - .0085; lf.v[:, 2] = lf.v[:, 2] * .2 + r(y - .0135) - .0002; L.append(lf.t(ry=a + 3))
    S.many('dye', F, T); S.many('leaf', L); S.add('gold', tube(ring(.0406, .0612), .0009, 6, caps=False)); S.add('gold', tube(ring(.0225, .0085), .0006, 6, caps=False))
    g = np.random.default_rng(3); a = g.uniform(.2, 1.5, 34); d = g.uniform(.043, .062, 34); S.many('ivory', [ball(g.uniform(.0005, .0011), 1).t(np.sin(q) * e, .0062 + (e - .036) * .19, np.cos(q) * e) for q, e in zip(a, d)], [1.3] * 34)
    m = plane(.036, .036, .004).t(rx=180, y=-.0006); S.node('tex_marca', (0, 0, 0)); S.add('tex', m, 1., cast=False); S.end()
    S.mark('graos', (.040, .010, .034), (.35, .8, .35)); S.mark('fundo', (0, -.001, 0), (0, -1, 0)); S.mark('alca', (.060, .044, .026), (.7, .2, .7)); S.mark('digital', (-.028, .046, .028), (-.7, 0, .7))
def brinco(S):
    a = np.linspace(-.5, 1, 24); S.add('ivory', ball(.0085, 4), 1.3); S.add('gold', lathe([(0, .0125), (.0022, .0125), (.0026, .0108), (.0052, .0092), (.0072, .0062), (.0066, .0060), (0, .0082)], 32), 1.05)
    P = curve([[0, .012, 0], [0, .0165, 0], [.0030, .0225, .0004], [.0098, .0228, .0030], [.0128, .0160, .0060], [.0098, .0098, .0085], [.0150, .0052, .0090]], 34); S.add('gold', tube(P, np.interp(np.linspace(0, 1, 34), [0, .1, .9, 1], [.0011, .00085, .0007, .0003]), 10), 1.); S.add('gold', tube(ring(.0017, 0, 20) @ Rm(rx=90).T + [0, .0150, 0], .0005, 6, caps=False), 1.1)
    F = []
    for q in range(5): b = ball(.00115, 1); b.v[:, 1] *= .35; F.append(b.t(0, 0, .0014).t(ry=q * 72)); 
    S.many('dye', [m.t(rx=52).t(0, .0086, .0050) for m in F], [.45] * 5); c = ball(.0006, 1).t(0, .0089, .0053); S.add('dye', c, 4.8)
    S.mark('violeta', (0, .0086, .0056), (0, .6, .8)); S.mark('gancho', (.0128, .0100, .0092), (.4, 0, .9))
def luvas(S):
    def one(x, ry, flip, rz):
        G = [cushion(.085, .026, .10, 3, 26)] + [tube(curve([[q, 0, -.030], [q * 1.12, .006, -.070], [q * 1.2, .002, -.108 - .012 * (1 - abs(q) / .04)]], 12), np.linspace(.0112, .0092, 12), 12) for q in (-.032, -.011, .011, .032)] + [ball(.0092, 2).t(q * 1.2, .002, -.108 - .012 * (1 - abs(q) / .04)) for q in (-.032, -.011, .011, .032)] + [tube(curve([[.034, 0, .020], [.060, .004, -.004], [.074, .002, -.034]], 10), np.linspace(.0118, .0095, 10), 12), ball(.0095, 2).t(.074, .002, -.034)]
        cu = lathe([(.030, 0), (.033, .015), (.036, .03), (.044, .08), (.041, .081), (.030, .03), (.026, .01)], 36).t(rx=90); cu.v[:, 1] *= .40; cu.v[:, 1] += .004 * np.sin(cu.v[:, 0] * 160) * np.clip((cu.v[:, 2] - .03) * 20, 0, 1); G.append(cu.t(0, 0, .030)); P = lambda m: M(m.v * [flip, 1, 1], m.f[:, ::-1] if flip < 0 else m.f, m.flat, m.uv).t(ry=ry).t(x, 0 if flip > 0 else .012, 0, rz=rz).t(rx=90)
        S.many('leather', [P(m) for m in G], [1.55] * len(G)); st = [P(tube(curve([[q, .0135, -.028], [q * 1.02, .0142, .002], [q * .9, .0138, .024]], 8), .0011, 5)) for q in (-.022, 0, .022)]; S.many('dye', st, [2.25] * 3); S.add('dye', P(M(ring(.0405, 0, 40) * [1, 0, .40] @ Rm(rx=90).T + [0, .0, .106], np.zeros((0, 3), int))) if False else P(tube(ring(.0425, 0, 40) @ Rm(rx=90).T * [1, .42, 1] + [0, .001, .104], .0016, 6, caps=False)), 2.3)
        g = np.random.default_rng(int(x * 1000) + 90); bits = [ball(g.uniform(.0016, .0040), 1).t(q * 1.2 + g.normal(0, .0065), .008 + g.normal(0, .003), -.102 + g.normal(0, .010)) for q in (-.032, -.011, .011, .032) for _ in range(9)]; S.many('soil', [P(m) for m in bits], [.9] * len(bits)); return P
    A = one(-.055, 14, -1, 0); B = one(.060, -16, 1, 0)
    m = plane(.030, .030, .004); m.v[:, 1] += .0225 - 3. * m.v[:, 0] ** 2; m.v[:, 2] += .088; S.node('tex_mono', (0, 0, 0)); S.add('tex', B(m), 1., cast=False); S.end(); q = lambda p: B(M([p], [[0, 0, 0]])).v[0]
    S.mark('mono', q([0, .022, .088]), (0, 0, 1)); S.mark('terra', q([.013, .014, -.112]), (0, 0, 1)); w = A(M([[0, -.014, .02]], [[0, 0, 0]])).v[0]; S.mark('forro', w, (0, 0, -1))
def joia(S):
    a = lambda n, r, y, o=0.: np.c_[np.sin(np.arange(n) * 2 * np.pi / n + o) * r, np.full(n, y), np.cos(np.arange(n) * 2 * np.pi / n + o) * r]
    P = np.r_[a(8, .54, .34, np.pi / 8), a(8, .80, .22), a(16, 1., .03, np.pi / 16), a(16, 1., -.02, np.pi / 16), a(8, .56, -.44, np.pi / 8), a(8, .74, -.24), [[0, -.86, 0]]]; h = trimesh.convex.convex_hull(P); S.add('gem', M(h.vertices, h.faces).hard(), 1.35, tess=None)
    S.many('ivory', [ball(.036, 2).t(.10, .343, .06), ball(.014, 1).t(.17, .343, .12), ball(.010, 1).t(.05, .343, .13)], [1.3] * 3); g = np.random.default_rng(2); S.many('soil', [ball(g.uniform(.012, .030), 1).t(np.sin(q) * 1.0, g.uniform(-.05, .05), np.cos(q) * 1.0) for q in g.uniform(2.6, 5.2, 16)], [.9] * 16)
    S.mark('bolha', (.10, .35, .06), (0, 1, 0)); S.mark('aresta', (.62, .20, .62), (.55, .5, .55)); S.mark('terra', (-.98, 0, -.2), (-1, 0, -.2))
def joias(S):
    S.add('darkwood', box(.26, .015, .18, .003), 1.2)
    for sg in (1, -1): S.add('darkwood', box(.26, .075, .010, .002).t(0, .01, sg * .085), 1.4); S.add('darkwood', box(.010, .075, .18, .002).t(sg * .125, .01, 0), 1.4)
    for sx in (1, -1):
        for sz in (1, -1): S.add('gold', ball(.010, 2).t(sx * .118, -.004, sz * .078), 1.); S.add('gold', box(.028, .03, .028, .003).t(sx * .1195, .004, sz * .0795), .9)
    S.add('velvet', cushion(.24, .04, .16, 7, 26).t(0, .030, 0), 1.3); hp = (0, .087, -.09); S.node('lid', hp); S.add('darkwood', box(.27, .012, .19, .005).t(0, .105, 0), 1.5); [S.add('darkwood', b, 1.45) for b in (box(.27, .020, .010, .002).t(0, .086, .090), box(.27, .020, .010, .002).t(0, .086, -.090), box(.010, .020, .18, .002).t(.130, .086, 0), box(.010, .020, .18, .002).t(-.130, .086, 0))]; S.add('velvet', box(.245, .003, .165, .001).t(0, .1025, 0), 1.2)
    vi = [blade(.026, .011, .1, .1, 5, .15).t(ry=q * 72).t(0, .1185, 0) for q in range(5)]; S.many('gold', vi, [1.1] * 5, two=True); S.add('gold', ball(.0055, 2).t(0, .120, 0), 1.2); S.add('gold', frame(.20, .12, .008, .004).t(rx=-90).t(0, .117, 0), 1.); S.add('gold', box(.034, .034, .006, .002).t(0, .070, .096), 1.); S.end()
    S.add('ivory', ball(.0085, 3).t(-.055, .060, .025), 1.3); S.add('gold', tube(curve([[0, .008, 0], [.006, .014, .002], [.015, .011, .004], [.019, .003, .004]], 12), .0013, 8).t(-.055, .060, .025), 1.1); S.add('velvet', lathe([(0, .0004), (.0115, .0004), (.0125, .0016), (.0135, .0004)], 24).t(-.055, .0502, -.030), .55)
    t = np.linspace(0, 6.283, 34, endpoint=False); S.many('ivory', [ball(.0050, 2).t(.055 + np.sin(q) * .046, .0535, np.cos(q) * .050) for q in t], [1.2] * 34); S.add('gold', box(.012, .006, .006, .001).t(.055, .051, .052), 1.)
    m = plane(.15, .09, .01).t(rx=180, y=-.0012); S.node('tex_joalheria', (0, 0, 0)); S.add('tex', m, 1., cast=False); S.end(); q = sheet(.10, .064, .008).t(rx=-8).t(-.062, .046, .098); q.v[:, 2] = np.maximum(q.v[:, 2], .0935); S.node('tex_cartao', (0, 0, 0)); S.add('tex', q, 1., cast=False); S.end()
    S.mark('cartao', (-.062, .046, .100), (0, .1, 1)); S.mark('fundo', (0, -.002, 0), (0, -1, 0)); S.mark('par', (-.055, .056, -.030), (0, 1, .25)); S.mark('digital', (.085, .118, .055), (0, 1, .1))
def sonifero(S):
    S.add('metal', lathe([(0, 0), (.040, 0), (.0405, .0015), (.0405, .028), (.039, .029), (.039, .036), (.0365, .036), (.0365, .004), (0, .004)], 64), 1.05); m = lathe([(0, .0232), (.010, .0230), (.020, .0218), (.030, .0180), (.0362, .0150)], 40); g = np.random.default_rng(1); S.add('ivory', m, 1.25)
    S.add('gold', tube(ring(.0406, .005), .0006, 6, caps=False)); S.add('gold', tube(ring(.0406, .024), .0006, 6, caps=False)); S.many('ivory', [ball(g.uniform(.0005, .0011), 1).t(np.sin(q) * .0385, .0368, np.cos(q) * .0385) for q in g.uniform(0, 6.28, 22)], [1.3] * 22)
    S.node('lid', (0, .036, 0)); S.add('metal', lathe([(.0420, .028), (.0422, .0405), (.0395, .0430), (0, .0430)], 64), 1.1); S.add('metal', lathe([(0, .0405), (.0395, .0405), (.0405, .028)], 48), .8); S.add('gold', tube(ring(.0415, .0412), .0007, 6, caps=False)); S.end(); S.node('tex_rotulo@lid', (0, .036, 0)); S.add('tex', plane(.066, .066, .008).t(y=.0436), 1., cast=False); S.end(); S.node('tex_receita', (0, 0, 0)); S.add('tex', plane(.062, .062, .008).t(rx=180, y=-.0006), 1., cast=False); S.end()
    S.mark('nivel', (.012, .024, .010), (0, 1, .2)); S.mark('fundo', (0, -.001, 0), (0, -1, 0)); S.mark('digital', (0, .036, .042), (0, .1, 1))
def bloco(S):
    S.add('leather', box(.205, .265, .012, .004, base=False).t(0, 0, -.012), .75); S.add('ivory', box(.182, .242, .010, .001, base=False).t(0, 0, -.002), 1.); m = sheet(.18, .24, .012); S.sheet = [.18, .24]; S.node('tex_bloco', (0, 0, 0)); S.add('tex', m.t(z=.0036), 1., cast=False); S.end()
    b = sheet(.15, .20, .02); S.node('tex_bloco_b', (0, 0, 0)); S.add('tex', b.t(ry=180).t(z=-.0186), 1., cast=False); S.end(); g = np.random.default_rng(1); q = np.linspace(-.088, .088, 40); st = np.c_[q, .1155 + g.uniform(-.002, .003, 40), np.full(40, .0046)]; S.add('ivory', tube(st, g.uniform(.0008, .0020, 40), 5), 1.2)
    P = lambda m: m.t(rz=14).t(.045, -.142, .006); S.add('dye', P(tube([[-.075, 0, 0], [.050, 0, 0]], .0042, 6)), 4.55); S.add('ivory', P(tube([[.050, 0, 0], [.062, 0, 0]], [.0042, .0015], 6)), .85); S.add('ink', P(tube([[.062, 0, 0], [.066, 0, 0]], [.0015, .0003], 6)), 1.); S.add('metal', P(tube([[-.083, 0, 0], [-.075, 0, 0]], .0045, 10)), 1.); S.add('dye', P(tube([[-.092, 0, 0], [-.083, 0, 0]], .0041, 10)), 2.5); S.mark('lapis', P(M([[-.02, 0, .006]], [[0, 0, 0]])).v[0], (0, 0, 1))
def nota(S): m, e = leafs(S, 'nota', .19, .25, .05, (), ear=.10, seed=4)
def fotoid(S): m, e = leafs(S, 'foto', .20, .24, .035, thick=.003, seed=2); card_edge(S, m, e)
def local(S): m, e = leafs(S, 'f_relogio', .22, .25, .03, thick=.003, seed=7); card_edge(S, m, e)

def pratinho(S):
    S.add('china', lathe([(0, 0), (.052, 0), (.060, .004), (.088, .013), (.090, .0155), (.086, .0150), (.058, .0068), (0, .0060)], 56), 1.05); S.add('gold', tube(ring(.0885, .0156), .0010, 6, caps=False)); g = np.random.default_rng(12)
    w = [ball(g.uniform(.0016, .0046), 1).t(g.normal(-.012, .020), .0085, g.normal(.004, .018)) for _ in range(46)]; S.many('soil', w[:26], [1.9] * 26); S.many('ivory', w[26:], [1.3] * 20); S.add('ivory', cushion(.030, .008, .012, 2.4, 12).t(-.020, .010, -.022, ry=30), 1.35)
    P = lambda m: m.t(ry=-34).t(.018, .0125, .006); S.add('metal', P(tube(curve([[0, .004, .090], [0, .006, .040], [0, .001, .004], [0, .0015, -.012]], 16), [.0032] * 3 + [.0024] * 10 + [.0030] * 3, 8)), 1.15); S.add('metal', P(box(.017, .0016, .016, .0006).t(0, .0008, -.020)), 1.15); S.many('metal', [P(tube([[q, .0016, -.026], [q, .0030, -.052]], [.0012, .0007], 6)) for q in (-.0066, -.0022, .0022, .0066)], [1.15] * 4)
    e = P(M([[0, .010, .062]], [[0, 0, 0]])).v[0]; S.mark('garfo', P(M([[0, .003, -.044]], [[0, 0, 0]])).v[0], (0, 1, 0)); S.mark('migalhas', (-.022, .012, .008), (0, 1, .1)); S.mark('digital', e, (0, 1, .15))
def gravata(S):
    f = lambda sg, l, z, tw: extrude(np.array([(-.016, .09), (.016, .09), (.040, -l + .045), (0, -l), (-.040, -l + .045)])[::-1], .005).t(rz=sg * tw).t(sg * .012, 0, z)
    A, B = f(1, .20, .004, 5), f(-1, .15, -.006, -4); S.add('dye', A, 2.42); S.add('dye', B, 2.36); S.add('dye', tube(curve([[-.012, .088, -.006], [-.010, .104, -.001], [.006, .106, .003], [.013, .088, .006]], 12), .013, 10), 2.40)
    for k in range(7):
        w = .036 + .040 * (k / 6); y = .055 - k * .032; S.add('dye', box(w, .0055, .0008, .0002, base=False).t(rz=26).t(0, y, .0070).t(rz=5).t(.012, 0, .004), 4.7)
    pins = [(-.004, .030), (.022, -.060)]
    for x, y in pins: S.add('metal', tube([[x - .020, y + .006, .012], [x + .020, y - .006, .013]], .0009, 6), 1.25); S.add('ivory', ball(.0034, 2).t(x - .021, y + .0065, .012), 1.3)
    m = sheet(.052, .036, .008).t(ry=180).t(-.004, -.045, -.0135); S.node('tex_etiqueta', (0, 0, 0)); S.add('tex', m, 1., cast=False); S.end(); S.mark('alfinete', (-.004, .030, .013), (0, 0, 1)); S.mark('etiqueta', (-.004, -.045, -.0135), (0, 0, -1)); S.mark('dobra', (.012, -.180, .008), (0, -.1, 1))

def santo(S, card='santo_ficha'):
    from office import saint
    saint(S, lambda m, a=0, b=0, c=0, r=0, rx=0, rz=0: m.t(a, b, c, r, rx, rz), 1.); S.add('ink', lathe([(0, 0), (.036, 0)], 30).t(rx=180, y=-.0012), .8, two=True); S.add('wood', tube(ring(.037, -.0012), .0026, 6, caps=False), 1.0)
    m = plane(.050, .034, .006).t(rx=180).t(0, -.0032, .002, 14); S.node('tex_' + card, (0, 0, 0)); S.add('tex', m, 1., cast=False); S.end(); S.mark('oco', (0, -.004, 0), (0, -1, 0)); S.mark('cera', (.030, .165, .020), (.6, .2, .8)); S.mark('livro', (0, .108, .055), (0, .1, 1))

def relogio_bolso(S):
    """Íris's own watch: a hunter case with the lid on a hinge, three hands that move, and a chain."""
    r = .0245; S.add('gold', lathe([(0, -.0065), (.012, -.0062), (.0205, -.0040), (.0240, -.0010), (.0246, .0012), (.0236, .0030), (.0216, .0034), (.0212, .0024), (0, .0022)], 64).t(rx=90), 1.0)
    S.many('gold', [box(.0011, .0034, .0012, .0002, base=False).t(np.sin(a) * .0245, np.cos(a) * .0245, .0004) .__class__((Rm(0, 0, -np.degrees(a)) @ box(.0011, .0012, .0034, .0002, base=False).v.T).T + [np.sin(a) * .0246, np.cos(a) * .0246, .0002], box(.0011, .0012, .0034, .0002, base=False).f) for a in np.linspace(0, 2 * np.pi, 60, endpoint=False)], [1.35] * 60)
    S.node('tex_mostrador_bolso', (0, 0, 0)); S.add('tex', sheet(.0424, .0424, .004).t(0, 0, .0027), 1., cast=False); S.end()
    hand = lambda pts, z: extrude(np.array(pts), .0004).t(0, 0, z)
    S.node('segundo', (0, -.0098, .0031)); S.add('ink', hand([(-.0002, -.0014), (.0002, -.0014), (.0001, .0044), (-.0001, .0044)], .0030).t(0, -.0098, 0), 1., cast=False); S.end()
    S.node('hora', (0, 0, .0036)); S.add('ink', hand([(-.0006, -.0022), (.0006, -.0022), (.0007, .0050), (.0018, .0070), (0, .0118), (-.0018, .0070), (-.0007, .0050)], .0034), 1., cast=False); S.end()
    S.node('minuto', (0, 0, .0042)); S.add('ink', hand([(-.0005, -.0030), (.0005, -.0030), (.0006, .0105), (.0013, .0125), (0, .0180), (-.0013, .0125), (-.0006, .0105)], .0040), 1., cast=False); S.add('gold', ball(.0012, 2).t(0, 0, .0046), 1.); S.end()
    S.add('gold', tube([[0, r, 0], [0, r + .0035, 0]], [.0026, .0022], 12), .9); S.add('gold', lathe([(0, 0), (.0030, .0002), (.0036, .0014), (.0036, .0036), (.0028, .0050), (0, .0054)], 16).t(0, r + .0032, 0), 1.2); S.add('gold', tube(np.c_[np.sin(np.linspace(-2.6, 2.6, 34)) * .0072, r + .0088 + np.cos(np.linspace(-2.6, 2.6, 34)) * .0072, 0 * np.linspace(0, 1, 34)], .00095, 8), 1.05)
    P = curve([[0, r + .0160, 0], [.0100, r + .0170, .001], [.0230, r + .0080, 0], [.0330, -.0010 + r * .4, -.001], [.0350, -.0120, 0], [.0310, -.0260, .001], [.0200, -.0330, 0], [.0070, -.0345, 0]], 40)
    for i in range(0, 39): d = P[i + 1] - P[i]; a = np.degrees(np.arctan2(d[1], d[0])); q = np.linspace(0, 2 * np.pi, 13); l = np.linalg.norm(d); S.add('gold', tube(np.c_[np.cos(q) * l * .72, np.sin(q) * (.00125 if i % 2 else .0004), np.sin(q) * (.0004 if i % 2 else .00125)], .00042, 5, caps=False).t(rz=a).t(*((P[i] + P[i + 1]) / 2)), 1.05)
    S.add('gold', tube([[.0070 - .0035, -.0345 - .001, 0], [.0070 + .0035, -.0345 + .001, 0]], .0010, 8), 1.1)
    # the lid, hinged on the left; her grandmother had a sentence put inside it
    h = (-r - .0004, 0, .0032); S.node('lid', h); S.add('gold', lathe([(0, .0086), (.0090, .0083), (.0170, .0068), (.0222, .0044), (.0240, .0030), (.0236, .0026), (.0215, .0038), (.0165, .0060), (0, .0076)], 64).t(rx=90), 1.0, two=True); S.add('gold', tube(np.c_[np.sin(np.linspace(0, 6.2832, 60)) * .0176, np.cos(np.linspace(0, 6.2832, 60)) * .0176, np.full(60, .0067)], .00045, 6, caps=False), 1.35)
    for k in range(6): a = k * np.pi / 3; v = blade(.0074, .0042, .12, .2, 6, .3); S.add('gold', M(np.c_[v.v[:, 0], v.v[:, 2] * np.sign(v.v[:, 2].sum() or 1), v.v[:, 1] * .3], v.f).t(0, .0022, .0080).t(rz=np.degrees(a)), 1.45, two=True)
    S.add('gold', ball(.0016, 2).t(0, 0, .0086), 1.5); S.add('gold', tube([[-r - .0004, -.0045, .0030], [-r - .0004, .0045, .0030]], .0011, 8), .9)
    S.node('tex_dedicatoria@lid', h); S.add('tex', sheet(.0330, .0330, .004).t(ry=180).t(0, 0, .0056), 1., cast=False); S.end()

def estrela(S):
    """The real stone: the same cut as the glass one, without the bubble, with chaff on its edge."""
    a = lambda n, r, y, o=0.: np.c_[np.sin(np.arange(n) * 2 * np.pi / n + o) * r, np.full(n, y), np.cos(np.arange(n) * 2 * np.pi / n + o) * r]
    P = np.r_[a(8, .54, .34, np.pi / 8), a(8, .80, .22), a(16, 1., .03, np.pi / 16), a(16, 1., -.02, np.pi / 16), a(8, .56, -.44, np.pi / 8), a(8, .74, -.24), [[0, -.86, 0]]]; h = trimesh.convex.convex_hull(P); S.add('gem', M(h.vertices, h.faces).hard(), 1.45, tess=None); g = np.random.default_rng(5)
    S.many('straw', [M(ball(.060, 1).v * [1, .45, 1.7], ball(.060, 1).f).t(ry=g.uniform(0, 180), rz=g.uniform(-30, 30)).t(np.sin(q) * 1.0, g.uniform(-.10, .08), np.cos(q) * 1.0) for q in g.uniform(.5, 1.5, 7)], [1.3] * 7); S.mark('limpa', (.10, .35, .06), (0, 1, 0)); S.mark('casca', (.86, 0, .50), (.86, .1, .5))
def feijao(S):
    m = ball(1., 5); x, y, z = m.v.T; k = np.exp(-(x / .42) ** 2) * np.clip(z, 0, 1); S.add('dye', M(np.c_[x * 1.0, y * .60, z * .62 - .26 * k + .12 * x * x], m.f), .05)
    S.add('ivory', M(ball(.13, 3).v * [1.35, .62, .22] + [0, 0, .375], ball(.13, 3).f), 1.2); S.add('ink', M(ball(.05, 2).v * [1.9, .5, .3] + [0, 0, .402], ball(.05, 2).f), 1.); g = np.random.default_rng(4)
    S.many('ivory', [ball(g.uniform(.006, .015), 1).t(-.42 + g.normal(0, .15), .565 + g.uniform(-.05, .0), g.normal(0, .12)) for _ in range(22)], [1.3] * 22); S.mark('polvilho', (-.42, .56, 0), (-.2, 1, .1))
def lenco(S):
    """A square of old linen, folded in four and opened again."""
    n = 40; u, v = np.meshgrid(np.linspace(-.5, .5, n), np.linspace(-.5, .5, n)); z = .020 * np.exp(-np.abs(u) * 22) + .020 * np.exp(-np.abs(v) * 22) + .010 * np.sin(u * 13 + 1) * np.sin(v * 9) + .035 * np.cos(u * 3.) ; w = .24; V = np.c_[(u * w).ravel(), (-v * w).ravel(), (z * w * 1.6).ravel()]; f = grid_f(n, n); UV = np.c_[(u + .5).ravel(), (v + .5).ravel()]; f = orient(V, f, np.tile([0, 0, 1.], (n * n, 1))); S.sheet = [w, w]
    S.node('tex_lenco', (0, 0, 0)); S.add('tex', M(V, f, False, UV), 1., cast=False); S.end(); S.node('tex_lenco_b', (0, 0, 0)); S.add('tex', M(V - [0, 0, .0012], f[:, ::-1], False, np.c_[1 - UV[:, 0], UV[:, 1]]), 1., cast=False); S.end()
PAPERS2 = [('telegrama', 'telegrama', .20, .143, dict(bend=.05, folds=(0.,), seed=11)), ('conta7', 'conta7', .20, .15, dict(bend=.04, folds=(), seed=12)), ('acougue', 'acougue', .15, .22, dict(bend=.05, folds=(.1,), seed=13)), ('rascunhos', 'rascunhos', .20, .146, dict(bend=.08, folds=(-.1, .2), seed=14)), ('escritura', 'escritura3', .17, .229, dict(bend=.03, folds=(-.17, .17), seed=15)),
           ('contraluz', 'contraluz', .21, .15, dict(bend=.02, folds=(), seed=16)), ('mataborrao', 'mataborrao', .22, .14, dict(bend=.02, folds=(), thick=.003, seed=17)), ('folha47', 'folha47', .165, .225, dict(bend=.06, folds=(-.25, 0., .25), seed=18)), ('testamento', 'testamento', .19, .163, dict(bend=.09, folds=(.1,), seed=19))]

PAPERS3 = [('cola', 'cola', .20, .14, dict(bend=.05, folds=(), seed=20)), ('bilhete10', 'bilhete10', .20, .143, dict(bend=.06, folds=(0.,), seed=21)), ('ficha9', 'ficha9', .16, .2133, dict(bend=.02, folds=(), seed=22)), ('plantao', 'plantao', .215, .1451, dict(bend=.03, folds=(), seed=23)), ('rol_san', 'rol_san', .215, .1478, dict(bend=.03, folds=(), seed=24)), ('conta_linha', 'conta_linha', .165, .2158, dict(bend=.07, folds=(-.17, .17), seed=25)),
           ('receituario', 'receituario', .215, .1451, dict(bend=.03, folds=(), seed=26)), ('carta_frei', 'carta_frei', .165, .206, dict(bend=.06, folds=(0.,), seed=27)), ('donativos', 'donativos', .215, .145, dict(bend=.03, folds=(), seed=28)), ('proposta', 'proposta', .165, .221, dict(bend=.03, folds=(-.17, .17), seed=29)), ('razao', 'razao', .165, .221, dict(bend=.03, folds=(), seed=30)), ('carta_dir', 'carta_dir', .17, .2186, dict(bend=.05, folds=(-.17, .17), seed=31)),
           ('trio', 'trio', .21, .1575, dict(bend=.05, folds=(), seed=32)), ('mesma', 'mesma', .21, .1575, dict(bend=.05, folds=(), seed=33)), ('sem_bala', 'sem_bala', .21, .1575, dict(bend=.05, folds=(), seed=34)), ('chapa_chave', 'chapa_chave', .17, .2204, dict(bend=.05, folds=(), seed=35)), ('chapa_alta', 'chapa_alta', .17, .2204, dict(bend=.05, folds=(), seed=36))]
def chapas3(S):
    """Three films fanned like a hand of cards, held by a clip."""
    for i, (t, a, dx) in enumerate((('chapa_comendador', 13, .075), ('chapa_tropeiro', 1, .004), ('chapa_moca', -12, -.068))):
        w, h = .15, .1944; m = sheet(w, h, w / 20); x, y = m.v[:, 0] / w, m.v[:, 1] / h; m.v[:, 2] = .05 * w * (np.cos(x * 2.4 + .3) - .8); q = lambda k: k.t(rz=a).t(dx, -abs(dx) * .16, i * .006); S.node('tex_' + t, (0, 0, 0)); S.add('tex', q(M(m.v.copy(), m.f, False, m.uv)), 1., cast=False); S.end(); S.add('ink', q(M(m.v - [0, 0, .0008], m.f[:, ::-1])), 1.1, two=True)
        if i == 2: S.mark('moca', q(M([[0, .012, .004]], [[0, 0, 0]])).v[0], (0, 0, 1))
        if i == 1: S.mark('tropeiro', q(M([[.030, .062, .004]], [[0, 0, 0]])).v[0], (0, 0, 1))
def chinelos(S):
    """A pair of velvet slippers, one lying on its side so the sole can be read."""
    g = np.random.default_rng(5)
    for sx, k in ((-.055, 0), (.055, 1)):
        P = lambda m: m.t(0, 0, 0, 180).t(rz=0).t(sx, 0, .012 * k, -5 if k else 6)
        sole = cushion(.094, .014, .27, 2.6); S.add('leather', P(sole.t(0, .008, 0)), .95); S.add('leather', P(cushion(.088, .010, .262, 2.6).t(0, .019, 0)), 1.35); v = cushion(.098, .085, .155, 2.4); S.add('velvet', P(M(v.v * [1, 1, 1] + [0, .036, .058], v.f)), 1.1); S.add('velvet', P(M(cushion(.099, .020, .03, 2.4).v + [0, .058, -.016], cushion(.099, .020, .03, 2.4).f)), 1.4)
        S.add('leather', P(M(ball(1., 3).v * [.030, .0016, .042] + [.012, .0010, -.095], ball(1., 3).f)), .55); S.add('leather', P(M(ball(1., 3).v * [.026, .0016, .036] + [0, .0010, .085], ball(1., 3).f)), .62) # where the sole is worn through its colour
        S.many('ivory', [P(ball(g.uniform(.0010, .0026), 0).t(g.normal(0, .024), .0006, g.normal(.03, .06))) for _ in range(70)] + [P(ball(g.uniform(.0014, .0030), 0).t(sg * .046, .006, g.uniform(-.08, .10))) for sg in (-1, 1) for _ in range(22)], [1.35] * 114)
        if k: S.mark('sola', P(M([[.012, -.001, -.095]], [[0, 0, 0]])).v[0], (0, -1, 0)); S.mark('cal', P(M([[.049, .006, .02]], [[0, 0, 0]])).v[0], (-1, -.35, 0) if P(M([[1, 0, 0]], [[0, 0, 0]])).v[0][0] < 0 else (1, -.35, 0))
def ampola(S):
    """The third one: a sealed glass tube, a little clearer than it should be, and somebody very interested in it."""
    A = lambda m: m.t(rz=-18); S.add('dye', A(lathe([(0, -.073), (.0255, -.073), (.0290, -.067), (.0290, .024), (0, .025)], 36)), 7.82); S.add('dye', A(lathe([(.0288, .025), (.0290, .040), (.0212, .056), (.0094, .064), (.0084, .092), (.0124, .102), (.0056, .116), (0, .1175)], 36)), 5.99); S.add('dye', A(lathe([(.0303, -.030), (.0306, -.030), (.0306, .018), (.0303, .018)], 40)), 5.93, two=True); [S.add('ink', A(box(.026, .0022, .0006, .0002).t(0, y, .0308)), 1.) for y in (-.018, -.010, -.002, .006)]
    S.many('cake', [A(M(ball(.004, 1).v * [1, 1.6, .6], ball(.004, 1).f).t(np.sin(a) * .0305, y, np.cos(a) * .0305)) for a, y in ((.5, .035), (.9, .024), (.62, .046), (2.2, .03))], [1.1] * 4); an = lambda a, y, r: A(join(ball(.0032, 1), ball(.0024, 1).t(.0050), ball(.0028, 1).t(-.0052)).t(0, 0, .0325, 0, 0, r).t(ry=a)).t(0, 0, 0)
    S.many('ink', [join(ball(.0032, 1), ball(.0024, 1).t(.0050), ball(.0028, 1).t(-.0052)).t(0, 0, 0, 0, 0, r).t(np.sin(a) * .032, y, np.cos(a) * .032, np.degrees(a)).t(rz=-18) for a, y, r in ((.75, .050, 70), (-.5, .038, 20), (1.6, .045, 110))], [1.] * 3)
    S.mark('gruda', A(M([[np.sin(.62) * .031, .036, np.cos(.62) * .031]], [[0, 0, 0]])).v[0], (.58, .1, .8)); S.mark('solda', A(M([[0, .108, .010]], [[0, 0, 0]])).v[0], (.3, .6, .75))

PAPERS4 = [('passagem_ninguem', 'passagem_ninguem', .20, .092, dict(bend=.03, folds=(), seed=40)), ('envelope_ninguem', 'envelope_ninguem', .20, .12, dict(bend=.03, folds=(), seed=41)), ('roteiro112', 'roteiro112', .165, .2279, dict(bend=.05, folds=(), ear=.06, seed=42)), ('retrato_finado', 'retrato_finado', .165, .2094, dict(bend=.02, folds=(), seed=43)), ('etiqueta_dupla', 'etiqueta_dupla', .20, .1333, dict(bend=.09, folds=(), seed=44)), ('livro_carga', 'livro_carga', .22, .1578, dict(bend=.03, folds=(), seed=45)),
           ('telegrama_barros4', 'telegrama_barros4', .20, .136, dict(bend=.05, folds=(0.,), seed=46)), ('chapa_est', 'chapa_est', .20, .165, dict(bend=.035, folds=(), seed=47)), ('toalha_altar', 'toalha_altar', .20, .20, dict(bend=.10, folds=(-.2, .2), seed=48)), ('recibos12', 'recibos12', .20, .1429, dict(bend=.04, folds=(), seed=49)), ('laudo_branco', 'laudo_branco', .165, .2213, dict(bend=.04, folds=(-.17, .17), seed=50)), ('carta_circo', 'carta_circo', .165, .2175, dict(bend=.05, folds=(0.,), seed=51)), ('foto_gloria', 'foto_gloria', .155, .2146, dict(bend=.03, folds=(), seed=52)),
           ('fala_soldado', 'fala_soldado', .20, .15, dict(bend=.04, folds=(), seed=53)), ('fala_telefone', 'fala_telefone', .20, .15, dict(bend=.04, folds=(), seed=54)), ('dois_leitos', 'dois_leitos', .20, .15, dict(bend=.04, folds=(), seed=55)), ('menino_madeira', 'menino_madeira', .20, .15, dict(bend=.04, folds=(), seed=56))]
def itens():
    R = Set(); R.moon((0, -1, 0), 0.)
    for id, fn, k in (('xicara', xicara, 1.), ('brinco', brinco, .95), ('luvas', luvas, 1.05), ('joia', joia, .95), ('joias', joias, 1.), ('sonifero', sonifero, .95), ('bloco', bloco, 1.), ('nota', nota, 1.), ('foto', fotoid, 1.), ('local', local, 1.), ('santo', santo, 1.05), ('santo4', lambda S: santo(S, 'santo_ficha4'), 1.05), ('bilhetes', lambda S: leafs(S, 'bilhetes', .20, .156, .05, (), seed=9), 1.), ('recorte', lambda S: leafs(S, 'recorte', .15, .20, .07, (0.,), ear=.06, seed=10), 1.), ('relogio_bolso', relogio_bolso, 1.05), ('gravata', gravata, 1.05), ('pratinho', pratinho, 1.), ('mata', lambda S: leafs(S, 'mata', .21, .145, .10, (), seed=8), 1.),
                      ('carta', lambda S: leafs(S, 'carta', .15, .20, .06, (-.17, .17), seed=1), 1.), ('metade', lambda S: leafs(S, 'metade', .15, .20, .08, (-.17, .17), seed=3), 1.), ('vale', lambda S: leafs(S, 'vale', .19, .125, .10, (0.,), seed=5), 1.), ('recibo', lambda S: leafs(S, 'recibo', .20, .15, .05, (0.,), ear=.08, seed=6), 1.)): R.item(id, fn, k)
    # chapter 2
    for id, tex, w, h, o in PAPERS2: R.item(id, lambda S, t=tex, w=w, h=h, o=o: leafs(S, t, w, h, **o), 1.)
    for id, fn in (('estrela', estrela), ('feijao', feijao), ('lenco', lenco)): R.item(id, fn, 1. if id != 'feijao' else .8)
    # chapter 3
    for id, tex, w, h, o in PAPERS3: R.item(id, lambda S, t=tex, w=w, h=h, o=o: leafs(S, t, w, h, **o), 1.)
    for id, fn in (('chapas3', chapas3), ('chinelos', chinelos), ('ampola', ampola)): R.item(id, fn, 1.)
    # chapter 4
    for id, tex, w, h, o in PAPERS4: R.item(id, lambda S, t=tex, w=w, h=h, o=o: leafs(S, t, w, h, **o), 1.)
    return R
