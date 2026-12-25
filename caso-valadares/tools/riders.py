"""Chapter 4, O Noturno: who travels, and what they put on for it."""
import numpy as np, trimesh
from scipy.ndimage import gaussian_filter1d, gaussian_filter
from outfit import norm, sstep, grid_f, orient, vnormals
from uniforms import skull, two_faced, bib
from people import person, shape

VEST = dict(hem=.83, gap=(.045, .012, .005, .005, .035, .050), mat='vest', trim='vest', name='vest', ease=.013, chains=False, lapel=None, buttons=((1.10, .06), (1.05, .06), (1.0, .06), (.95, .06)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.88)

# ---- on the head ----
def crown(s, y, prof, mat, nu=60, tilt=(0, 0), extra=.0, tone=1.):
    """A hat turned round the skull at height y (from its top): prof = [(out, up)]. tilt = degrees forward, sideways. Returns what moves a point with it."""
    top, cz, r = skull(s); hw = s.headw(); a = np.linspace(0, 2 * np.pi, nu, endpoint=False); c = np.array([0, top - y, cz]); r0 = gaussian_filter1d(r(c[1], a), 4, mode='wrap') + extra; D = np.c_[np.sin(a), 0 * a, np.cos(a)]
    fx, fz = np.radians(tilt); M = np.array([[1, 0, 0], [0, np.cos(fx), -np.sin(fx)], [0, np.sin(fx), np.cos(fx)]]) @ np.array([[np.cos(fz), -np.sin(fz), 0], [np.sin(fz), np.cos(fz), 0], [0, 0, 1]]); put = lambda V: (V - c) @ M.T + c
    V = put(np.concatenate([c + D * np.maximum(r0 + (e(a) if callable(e) else e), .002)[:, None] + np.c_[0 * a, 0 * a + (h(a) if callable(h) else h), 0 * a] for e, h in prof])); s.add('hat', mat, V, orient(V, grid_f(nu, len(prof), True), V - c - [0, .01, 0]), np.repeat(hw[None], len(V), 0), tone=tone); return c, r0, a, D, put, hw

def ring(s, mat, c, r0, a, D, put, hw, prof, tone=1., name='band'):
    V = put(np.concatenate([c + D * (r0 + e)[:, None] + [0, y, 0] for e, y in prof])); s.add(name, mat, V, orient(V, grid_f(len(a), len(prof), True), V - c), np.repeat(hw[None], len(V), 0), tone=tone)

def kepi(s, side=False):
    """The cap of a man who has never been late: a hard band, a flat top, a peak that shines and a badge."""
    k = crown(s, .058, [(-.004, -.004), (.004, -.004), (.004, .034), (lambda a: .014 + .004 * np.cos(a), .050), (lambda a: .022 + .006 * np.cos(a), lambda a: .062 + .012 * np.cos(a)), (lambda a: .016 + .006 * np.cos(a), lambda a: .070 + .014 * np.cos(a)), (-.012, lambda a: .072 + .012 * np.cos(a)), (-.05, .072), (-.12, .070)], 'coat', tilt=(2, 0), extra=.013); c, r0, a, D, put, hw = k
    ring(s, 'trim', *k, [(.0045, .002), (.0070, .004), (.0070, .028), (.0045, .030)]); ring(s, 'button', *k, [(.0055, .034), (.0080, .036), (.0080, .039), (.0055, .041)])
    b = np.linspace(-1.08, 1.08, 40); rb = np.interp(b % (2 * np.pi), a, r0, period=2 * np.pi); Db = np.c_[np.sin(b), 0 * b, np.cos(b)]; w = np.sqrt(np.clip(1 - (b / 1.10) ** 2, 0, 1)); G = np.array([put(c + Db * (rb + .003 + .050 * t * w)[:, None] + np.c_[0 * b, .003 - .026 * t ** 1.3 * w - .004 * np.abs(b), 0 * b]) for t in np.linspace(0, 1, 9)]); two_faced(s, 'hat', 'leather', G, .003, hw[None], 1.1)
    m = trimesh.creation.icosphere(2, .012); q = put(c + [[0, .044, r0[0] + .014]])[0]; s.add('badge', 'button', q + m.vertices * [1, 1.2, .45], m.faces, np.repeat(hw[None], len(m.vertices), 0))
    for sg in (1, -1): V = q + m.vertices * [1.5, .35, .25] @ np.array([[.9, sg * .43, 0], [-sg * .43, .9, 0], [0, 0, 1]]) + [sg * .018, .002, -.002]; s.add('badge', 'button', V, m.faces, np.repeat(hw[None], len(V), 0), tone=.92)

def flatcap(s, mat='felt', side=8):
    """A cloth cap pulled down in front."""
    k = crown(s, .052, [(-.002, -.004), (.004, -.004), (.006, .004), (lambda a: .020 + .010 * np.cos(a), .013), (lambda a: .031 + .018 * np.cos(a), lambda a: .024 - .012 * np.cos(a)), (lambda a: .030 + .018 * np.cos(a), lambda a: .031 - .012 * np.cos(a)), (lambda a: .010 + .016 * np.cos(a), lambda a: .046 - .009 * np.cos(a)), (lambda a: -.022 + .008 * np.cos(a), lambda a: .057 - .004 * np.cos(a)), (-.06, .063), (-.12, .064)], mat, tilt=(3, -side * .5), extra=.013); c, r0, a, D, put, hw = k
    b = np.linspace(-.95, .95, 34); rb = np.interp(b % (2 * np.pi), a, r0, period=2 * np.pi); Db = np.c_[np.sin(b), 0 * b, np.cos(b)]; w = np.sqrt(np.clip(1 - (b / .97) ** 2, 0, 1)); G = np.array([put(c + Db * (rb + .004 + .042 * t * w)[:, None] + np.c_[0 * b, .004 - .018 * t ** 1.2 * w, 0 * b]) for t in np.linspace(0, 1, 7)]); two_faced(s, 'hat', mat, G, .006, hw[None], .9)
    m = trimesh.creation.icosphere(1, .007); V = put(c + [[0, .065, 0]]) + m.vertices * [1, .5, 1]; s.add('hat', mat, V, m.faces, np.repeat(hw[None], len(V), 0), tone=.8)

def straw(s, brim=.082, mat='felt', high=.075, tilt=(-3, 3), droop=.012, bow=False):
    """A wide hat: of straw for the fields, of felt for town."""
    wav = lambda k: lambda a: k * np.sin(a * 2 + .6) + .35 * k * np.sin(a * 3)
    k = crown(s, .048, [(-.002, -.002), (brim * .5, lambda a: -.004 + wav(.004)(a)), (brim, lambda a: -droop + wav(.009)(a)), (brim + .002, lambda a: -droop + .004 + wav(.009)(a)), (brim * .5, lambda a: .003 + wav(.004)(a)), (.006, .004), (.002, .022), (-.004, high * .72), (-.014, high * .95), (-.034, high), (-.07, high - .006), (-.12, high - .008)], mat, nu=84, tilt=tilt, extra=.012); ring(s, 'tie', *k, [(.0065, .006), (.0075, .009), (.0050, .026), (.0030, .029)])
    if bow: c, r0, a, D, put, hw = k; m = trimesh.creation.icosphere(2, 1.); [s.add('band', 'tie', put(c + D[n] * (r0[n] + .010) + [0, .018 + dy, 0] + m.vertices * sz), m.faces, np.repeat(hw[None], len(m.vertices), 0), tone=t_) for n, dy, sz, t_ in ((21, .004, [.012, .020, .024], 1.05), (24, -.004, [.012, .017, .022], .9), (22, 0, [.014, .010, .010], 1.2))]
    return k

def sidecap(s, mat='coat'):
    """The folded cap of a private, on one side as the regulation forbids."""
    top, cz, r = skull(s); hw = s.headw(); n = 56; a = np.linspace(0, 2 * np.pi, n, endpoint=False); c = np.array([0, top - .040, cz + .004]); r0 = gaussian_filter1d(r(c[1], a), 3, mode='wrap') + .012; tl = np.radians(-13); M = np.array([[np.cos(tl), -np.sin(tl), 0], [np.sin(tl), np.cos(tl), 0], [0, 0, 1]]); rows = []
    for t, e in ((0, -.003), (0, .003), (.25, .004), (.5, .004), (.5, .0), (.75, -.001), (1, -.002)): sq = 1 - .93 * t ** 1.6; rows.append(np.c_[np.sin(a) * (r0 + e) * sq, 0 * a + .088 * t + .010 * np.cos(a) ** 2 * t, np.cos(a) * (r0 + e) * (1 + .05 * t)])
    V = np.concatenate(rows) @ M.T + c + [.008, 0, 0]; s.add('hat', mat, V, orient(V, grid_f(n, 7, True), V - c), np.repeat(hw[None], len(V), 0), tone=1.02); b = trimesh.creation.icosphere(2, .008); P = np.array([[.022, .030, r0[0] + .004]]) @ M.T + c; s.add('badge', 'button', P + b.vertices * [1, 1, .5], b.faces, np.repeat(hw[None], len(b.vertices), 0))

def kerchief(s, mat='tie'):
    """A countrywoman's scarf over the hair, knotted under the chin."""
    top, cz, r = skull(s); hw = s.headw(); chin = s.J('neck01')[1] + .062; eye = s.J('eye.L')[1]; n = 80; ys = np.r_[top - np.array([-.026, -.025, -.020, -.008, .010, .032, .058]), np.linspace(top - .078, chin - .015, 20)]; V = []
    for i, y in enumerate(ys):
        o = np.interp(y, [chin, chin + .03, eye - .03, eye + .02, eye + .055, eye + .085, top], [.50, .92, 1.22, 1.20, .96, .30, .02]); a = np.linspace(o, 2 * np.pi - o, n); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; q = np.minimum(r(min(y, top - .032), a), .112) + .019 + .014 * np.clip(-np.cos(a), 0, 1) ** 2 * sstep(top - .06, chin + .04, y); k_ = np.clip((y - (top - .055)) / .083, 0, 1); V.append(D * (gaussian_filter1d(q, 3, mode='nearest') * np.sqrt(max(1 - k_ * k_, .0004)) + .003 * np.sin(a * 17 + i * .3) * sstep(top - .05, eye - .03, y))[:, None] + [0, y, cz])
    G = gaussian_filter(np.array(V), (.9, .8, 0), mode='nearest'); two_faced(s, 'coif', mat, G, .004, hw[None]); K = np.array([0, chin - .022, (G[-1][0, 2] + G[-1][-1, 2]) / 2 + .012]); b = trimesh.creation.icosphere(2, 1.); s.add('knot', mat, K + b.vertices * [.017, .013, .013], b.faces, np.repeat(hw[None], len(b.vertices), 0), tone=.95)
    from scipy.spatial import cKDTree; P_ = G.reshape(-1, 3); tr = cKDTree(P_)
    for p in s.parts:  # the bun is under the scarf, not through it
        if p.mat != 'hair' or p.name in ('brow', 'lash'): continue
        g = P_[tr.query(p.v)[1]]; ra = lambda q: np.linalg.norm((q - [0, 0, cz]) * [1, 0, 1], axis=1); out = (ra(p.v) > ra(g) - .004) & (p.v[:, 2] < cz + .02) | (p.v[:, 1] > g[:, 1] + .003); f = p.f[~out[p.f].any(1)]
        if len(f) > 4: p.f = f
    for e, sg in ((G[-1][0], 1), (G[-1][-1], -1)): s.tube('knot', mat, np.array([e, e * .5 + K * .5 + [0, -.004, .004], K]), [.013, .012, .010], hw, 8); t = np.linspace(0, 1, 9)[:, None]; q = np.linspace(-1, 1, 7); P = K + t * np.array([sg * .040, -.052, .016]); two_faced(s, 'knot', mat, P[:, None] + (q[None] * (.006 + .020 * t))[..., None] * np.array([.8, sg * .55, .1]) + np.array([0, 0, .004]) * np.cos(q * 5)[None, :, None], .003, hw[None], .92)

def widow(s):
    """Hat and crepe to the breast bone. Whoever is under it, nobody has seen."""
    k = straw(s, .066, 'felt', .058, (5, 0), .008); top, cz, r = skull(s); c, r0, a, D, put, hw = k; tm = s.torso_mesh(); chin = s.J('neck01')[1] + .070; sh = s.J('upperarm01.L')[1]; y0 = c[1] + .006; n = len(a); E = sh + .038 - .185 * np.abs(np.cos(a)) ** 1.6; rows = []; last = None
    for t in np.linspace(0, 1, 36):
        y = y0 + (E - y0) * t; q = s.cast(tm, np.c_[0 * a, np.minimum(y, chin - .032), [s.zc(v) for v in y]], D); q = gaussian_filter1d(np.minimum(q, .098 + .10 * np.cos(a) ** 2), 4, mode='wrap') + .034; low = sstep(chin + .050, chin - .060, y); want = r0 + .026 + .014 * sstep(y0, y0 - .07, y) + .010 * sstep(chin + .10, chin, y); want = want * (1 - low) + np.maximum(want, q) * low; last = want if last is None else np.maximum(want, last - .004); f = sstep(chin + .02, sh, y); rows.append(np.c_[D[:, 0] * last, y, D[:, 2] * last + cz * (1 - f) + np.array([s.zc(v) for v in y]) * f] + D * ((.0035 + .006 * f) * np.sin(a * 17 + 2 * f + .8 * np.sin(a * 4)))[:, None])
    G = gaussian_filter(np.array(rows), (1.6, .6, 0), mode=('nearest', 'wrap', 'nearest')); V = G.reshape(-1, 3); w = sstep(chin - .06, chin + .05, V[:, 1])[:, None]; W = s.weights(V, s.wTorso + s.wSh > .5, 20); W = s.headw()[None, :W.shape[1]] * w + W * (1 - w); F = orient(V, grid_f(n, 36, True), V - np.tile(np.c_[0 * a, 0 * a, 0 * a + cz], (36, 1)) - np.c_[0 * V[:, 0], V[:, 1], 0 * V[:, 0]]); s.add('veil', 'fur', V, F, W); s.add('veil', 'fur', V - vnormals(V, F) * .004, F[:, ::-1], W, tone=.7)
    o = vnormals(V, F)[-n:]; e = np.concatenate([G[-1] + o * .003, G[-1] + o * .003 + [0, .013, 0]]); s.add('veil', 'satin', e, orient(e, grid_f(n, 2, True), np.tile(o, (2, 1))), np.concatenate([W[-n:]] * 2))

# ---- in the arms, and round the body ----
def baby(s):
    """A bundle in an altar towel with a border of lace. It has never cried."""
    y = s.Y(1.105); m = s.torso_mesh(); z = s.zc(y) + float(np.nan_to_num(s.cast(m, np.array([[0, y, s.zc(y)]]), np.array([[0, 0, 1.]]))[0], nan=.14)) + .100; A = np.array([-.135, y - .055, z - .020]); B = np.array([.150, y + .060, z - .004]); t = np.linspace(0, 1, 30); ax = norm((B - A)[None])[0]; e1 = norm(np.cross(ax, [0, 0, 1.])[None])[0]; e2 = np.cross(ax, e1); a = np.linspace(0, 2 * np.pi, 44, endpoint=False); W = s.pad(np.zeros((1, len(s.bones)))); W = np.zeros(len(s.bones)); W[s.B.idx['spine02']] = .5; W[s.B.idx['spine01']] = .5
    rad = np.interp(t, [0, .06, .2, .5, .74, .80, .9, 1], [.018, .046, .062, .074, .068, .066, .070, .060]); V = np.concatenate([A + (B - A) * t[i] + (np.cos(a)[:, None] * e1 + np.sin(a)[:, None] * e2 * .86) * (rad[i] * (1 + .035 * np.sin(a * 3 + t[i] * 11) + .02 * np.sin(a * 7 - t[i] * 17)))[:, None] for i in range(30)]); s.add('bundle', 'lace', V, orient(V, grid_f(44, 30, True), V - np.repeat(A + (B - A) * t[:, None], 44, 0)), np.repeat(W[None], len(V), 0), group='front')
    # the hood of the towel, open in front, and the small shut face inside: porcelain, if anyone asked
    H = B - ax * .028; f = norm((np.array([-.25, .18, 1.]) - ax * np.dot([-.25, .18, 1.], ax))[None])[0]; g = np.cross(ax, f); u = np.linspace(-2.35, 2.35, 40); G = np.array([H + ax * (-.050 + .120 * q) - f * .006 + (-np.cos(u)[:, None] * f + np.sin(u)[:, None] * g) * (.064 * np.sqrt(max(1 - max(0, q - .35) ** 2 / .46, .02)) + .004 * np.sin(u * 5))[:, None] for q in np.linspace(0, 1, 16)]); two_faced(s, 'bundle', 'lace', G, .005, W[None], 1.02)
    b = trimesh.creation.icosphere(3, 1.); C = H + ax * .006 + f * .012; V = C + b.vertices @ np.array([g * .039, ax * .043, f * .040]); s.add('face', 'glove', V, b.faces, np.repeat(W[None], len(V), 0), group='front', tone=.97)
    for sg in (1, -1): q = np.linspace(-1, 1, 8); P = C + f * .0385 + g * (sg * .0155) + ax * .004 + g * (.0065 * q)[:, None] - ax * (.0028 * (1 - q ** 2))[:, None] - f * (.0022 * q ** 2)[:, None]; s.tube('face', 'ink', P, .0009, W, 5, group='front'); V = C + f * .0345 + g * (sg * .022) - ax * .010 + b.vertices * .0085; s.add('face', 'tie', V, b.faces, np.repeat(W[None], len(V), 0), group='front')
    V = C + f * .040 - ax * .006 + b.vertices * [.0045, .0050, .0045]; s.add('face', 'glove', V, b.faces, np.repeat(W[None], len(V), 0), group='front'); q = np.linspace(-1, 1, 7); s.tube('face', 'tie', C + f * .0378 - ax * (.0195 + .0016 * (1 - q ** 2))[:, None] + g * (.0070 * q)[:, None], .0014, W, 5, group='front')
    V = b.vertices; V = V[:, :] * (1 + .035 * np.sin(V[:, 0] * 9) * np.sin(V[:, 1] * 9))[:, None]; keep = (b.vertices[b.faces].mean(1)[:, 1] - .55 * b.vertices[b.faces].mean(1)[:, 2]) > .12; s.add('face', 'trim', C + V @ np.array([g * .0425, ax * .0465, f * .0435]), b.faces[keep], np.repeat(W[None], len(V), 0), group='front', tone=1.)
    # the lace hanging from the arm: scallops
    p0 = A + (B - A) * .30 + np.array([0, -.052, .036]); p1 = A + (B - A) * .72 + np.array([0, -.052, .036]); k = np.linspace(0, 1, 49); d = np.linspace(0, 1, 9)[:, None]; L = .105 + .016 * np.abs(np.sin(k * np.pi * 6)); G = (p0 + (p1 - p0) * k[:, None])[None] + np.stack([0 * d * k, -d * L[None], .010 * np.sin(k * 26)[None] * d + .012 * d], -1); two_faced(s, 'bundle', 'lace', G, .0025, W[None], 1.05); [s.tube('bundle', 'button', G[j], .0016, W, 5, group='front') for j in (5, 6)]

def apron(s, mat='shirt', waist=1.0, hem=.62, span=.92, bib_=False):
    """A cloth tied round the waist, over whatever hangs there. Needs s.surface(), a skirt or a coat."""
    ys = s.cS[:, s.cS.shape[1] // 2, 1]; row = lambda y: np.interp(y, ys, np.arange(len(ys))); n = 60; a = np.linspace(-span, span, n); Y = np.linspace(s.Y(hem), s.Y(waist), 26); P = np.array([s.csample(np.full(n, row(y)), a) for y in Y]); W = np.array([s.csample(np.full(n, row(y)), a, 'w') for y in Y]); o = norm((P - np.stack([0 * P[..., 0], P[..., 1], np.array([s.zc(y) for y in P[..., 1].ravel()]).reshape(P.shape[:2])], -1)).reshape(-1, 3)).reshape(P.shape); t = np.linspace(0, 1, 26)[:, None]; P = P + o * (.013 + .010 * (1 - t) + .004 * np.sin(a * 14)[None] * (1 - t))[..., None]; P = gaussian_filter(P, (1, 1, 0), mode='nearest'); two_faced(s, 'apron', mat, P, .003, W.reshape(-1, W.shape[-1])); s.sash(s.Y(waist), mat, .016, .021)

def goatee(s):
    """A pointed beard, trimmed every morning with nail scissors, and the moustache that goes with it."""
    s.whiskers('thin'); B = s.B; hm = trimesh.Trimesh(B.v, s.bt[(s.wHead > .4)[s.bt].all(1)], process=False); lp = B.v[B.lips > .25]; y0 = np.percentile(lp[:, 1], 6); g = np.random.default_rng(9); Vs, Fs, k = [], [], 0; n = 90; t = np.linspace(0, 1, 8); i_jaw = s.B.idx['jaw']; hw = s.headw() * 0; hw[i_jaw] = 1
    for q in range(n):
        x0 = g.normal(0, .0075); y = y0 - .012 - abs(g.normal(0, .009)); L = .046 * g.uniform(.75, 1.05); P = np.c_[x0 * (1 - .75 * t), y - L * t, 0 * t + .02]; z = s.cast(hm, P[:1], np.array([[0, 0, 1.]]))[0]; z = (0 if np.isnan(z) else z) + .02; P[:, 2] = z + .003 + .016 * t - .010 * t * t + g.uniform(0, .008) * np.sin(np.pi * (.15 + .7 * t)); T = norm(np.gradient(P, axis=0)); sd = norm(np.cross(T, [0, 0, 1.])); wd = .0030 * np.interp(t, [0, .3, 1], [.7, 1, .12]); V = np.concatenate([[P[i] - sd[i] * wd[i], P[i] + [0, 0, wd[i] * .8], P[i] + sd[i] * wd[i], P[i] - [0, 0, wd[i] * .5]] for i in range(8)]); Vs.append(V); Fs.append(orient(V, grid_f(4, 8, True), V - np.repeat(P, 4, 0)) + k); k += len(V)
    V = np.concatenate(Vs); s.follow(s.add('whisker', 'whisker', V, np.concatenate(Fs), np.repeat(s.headw()[None], len(V), 0), tone=np.repeat(g.uniform(.8, 1.15, n), 32)), V)

def mole(s, at=(.024, .013)):
    """The beauty spot the whole country knows."""
    B = s.B; hm = trimesh.Trimesh(B.v, s.bt[(s.wHead > .4)[s.bt].all(1)], process=False); lp = B.v[B.lips > .25]; x, y = at[0], lp[:, 1].mean() + at[1]; z = s.cast(hm, np.array([[x, y, .02]]), np.array([[0, 0, 1.]]))[0] + .02; b = trimesh.creation.icosphere(2, 1.); V = np.array([x, y, z]) + b.vertices * [.0021, .0021, .0010]; s.follow(s.add('mole', 'ink', V, b.faces, np.repeat(s.headw()[None], len(V), 0)), V)

def watchchain(s, y=.985, mat='button'):
    """From a buttonhole to the pocket where the time is kept."""
    ys = s.cS[:, s.cS.shape[1] // 2, 1]; row = lambda q: np.interp(q, ys, np.arange(len(ys))); t = np.linspace(0, 1, 40); a = .02 + .50 * t; Y = s.Y(y) - .050 * np.sin(np.pi * t) + .012 * t; J = row(Y); P = s.csample(J, a); W = s.csample(J, a, 'w'); o = norm((P - np.c_[0 * t, P[:, 1], [s.zc(q) for q in P[:, 1]]])); s.tube('chain', mat, P + o * .012, .0026 + .0011 * np.abs(np.sin(t * 60)), W, 6, group='coat')

def satchel(s, mat='leather'):
    """A strap across the chest: the ticket punch and the lists live at the other end of it."""
    ys = s.cS[:, s.cS.shape[1] // 2, 1]; t = np.linspace(0, 1, 50); Y = s.Y(1.22) + (s.Y(.80) - s.Y(1.22)) * t; a = -.62 + 1.75 * t; J = np.interp(Y, ys, np.arange(len(ys))); P = s.csample(J, a); W = s.csample(J, a, 'w'); o = norm(P - np.c_[0 * t, P[:, 1], [s.zc(q) for q in P[:, 1]]]); s.tube('strap', mat, P + o * .012, .0075, W, 8, group='coat', squash=None)

# ==== the people of the case ====
@person('abilio', spec=dict(lowres=True, **shape('male', dict(caucasian=.75, african=.25), .55, weight=dict(averageweight=.75, maxweight=.25), extra=[('maxheight', .12), ('head/head-rectangular', .4), ('chin/chin-height-incr', .2), ('nose/nose-scale-vert-incr', .25), ('nose/nose-hump-incr', .2)], lr=[('eyes/@-eye-scale-incr', .95), ('eyes/@-eye-bag-incr', .3), ('ears/@-ear-scale-incr', .3)])))
def abilio(T):  # brushed, buttoned and four minutes late
    T.skin(); T.shirt(); T.necktie(); T.trousers(long=True); T.closed = True; T.coat(hem=.70, gap=(.004, .004, .004, .006, .014, .032), mat='coat', trim='trim', ease=.024, chains=False, lapel=None, buttons=((1.12, .16), (1.04, .15), (.96, .14), (.88, .13)), pockets=.84, belt=False, both=True, flare=.016, slim=.92, collar=.40); T.closed = False
    watchchain(T); T.shoes(); T.face(1.5, False, .001, 1.05); T.whiskers('thick'); T.hair('sides'); kepi(T)

STAR = shape('female', dict(caucasian=.70, african=.20, asian=.10), .16, extra=[('head/head-oval', .45), ('nose/nose-scale-horiz-decr', .3), ('nose/nose-point-up', .2), ('mouth/mouth-upperlip-volume-incr', .5), ('mouth/mouth-lowerlip-volume-incr', .5), ('mouth/mouth-cupidsbow-incr', .5), ('chin/chin-prominent-incr', .15), ('maxheight', .10), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .3)], lr=[('eyes/@-eye-scale-incr', .9), ('eyes/@-eye-height2-incr', .3), ('eyes/@-eye-corner2-up', .5), ('cheek/@-cheek-bones-incr', .6)])

@person('gloria', spec=dict(lowres=True, legmat='skin', **STAR))
def gloria(T):  # incognito: a cream coat, a fur, pearls and a hat one can see from Rio
    T.skin(legs=T.Y(.52), neck=T.J('neck01')[1] - .07); T.sweater('dress', True, .03, .010, 60, False, T.J('neck01')[1] - .010); T.skirt(T.Y(.34), T.Y(1.01), 'dress', .055, 1.6, .010, .008); T.sash(T.Y(1.005))
    T.coat(hem=.36, gap=(.190, .165, .140, .130, .120, .070), mat='coat', trim='satin', ease=.030, chains=True, lapel=None, buttons=((1.02, .15),), pockets=.80, belt=False, flare=.085, slim=.95, collar=False); T.stole(9, .030); T.shoes('pump'); T.face(.85); T.hair('curto'); T.necklace(); T.jewels(); mole(T); straw(T, .088, 'felt', .066, (-8, -10), .022, True)

@person('eulalia', spec=dict(lowres=True, legmat='skin', **STAR))
def eulalia(T):  # the same steps, the same shoulders, and twenty metres of black
    T.skin(legs=.12, neck=T.J('neck01')[1] - .02); T.sweater('dress', True, .02, .011, 60, False, T.J('neck01')[1] + .040); T.skirt(T.Y(.07), T.Y(1.02), 'dress', .24, 2.4, .012, .005); T.sash(T.Y(1.015)); T.surface(T.Y(.80), .020, chains=False); T.shoes('pump'); T.face(.85); T.hair('bun'); widow(T)

@person('filo', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.35, african=.45, asian=.20), .40, weight=dict(averageweight=.45, maxweight=.55), extra=[('minheight', .20), ('head/head-round', .50), ('nose/nose-volume-incr', .15), ('mouth/mouth-lowerlip-volume-incr', .3), ('mouth/mouth-angles-up', .25)], lr=[('eyes/@-eye-scale-incr', 1.1), ('cheek/@-cheek-volume-incr', .5)])))
def filo(T):  # her Sunday dress, the scarf of Santa Rita, and arms that are never empty
    T.skin(legs=T.Y(.30), forearm=.10, neck=T.J('neck01')[1] - .03); T.sweater('dress', True, .03, .012, 60, False, T.J('neck01')[1] + .020); T.skirt(T.Y(.27), T.Y(1.02), 'dress', .17, 2.0, .010, .008); T.sash(T.Y(1.015), 'dress', .018); T.coat(hem=.90, gap=(.100, .092, .085, .082, .080, .070), mat='coat', trim='trim', ease=.022, chains=False, lapel=None, buttons=((.98, .10),), pockets=False, belt=False, collar=False, both=False, slim=.94)
    T.shoes('pump'); T.face(1.0); T.hair('bun'); kerchief(T); baby(T)

@person('pericles', spec=dict(lowres=True, **shape('male', dict(caucasian=.95, asian=.05), .74, weight=dict(averageweight=.55, minweight=.45), extra=[('maxheight', .22), ('head/head-rectangular', .35), ('nose/nose-volume-incr', .35), ('nose/nose-scale-vert-incr', .6), ('nose/nose-scale-depth-incr', .5), ('nose/nose-hump-incr', .5), ('chin/chin-prominent-incr', .2), ('neck/neck-scale-vert-incr', .2)], lr=[('eyes/@-eye-scale-incr', .80), ('eyes/@-eye-bag-incr', .45), ('cheek/@-cheek-bones-incr', .5)])))
def pericles(T):  # tweed, a bow tie, and the nose that signs for him
    T.skin(); T.shirt(); T.bowtie(loose=True); T.trousers(long=True, belt=False); T.coat(**VEST); T.coat(hem=.68, gap=(.130, .110, .088, .080, .076, .060), mat='coat', trim='trim', ease=.026, chains=False, lapel=(.004, .030, .066, .076, .068, .046), buttons=((.98, .14),), pockets=.86, belt=False, flare=.025, slim=.92, collar=.55); T.shoes(); T.face(1.35, False, .001, 1.15); goatee(T); T.hair('slick'); T.spectacles(.0200)

@person('jovino', spec=dict(lowres=True, **shape('male', dict(african=.60, caucasian=.25, asian=.15), 0., weight=dict(averageweight=.55, minweight=.45), extra=[('head/head-oval', .4), ('nose/nose-scale-horiz-decr', .15), ('mouth/mouth-angles-up', .5), ('chin/chin-width-decr', .2), ('maxheight', .05)], lr=[('eyes/@-eye-scale-incr', 1.0), ('ears/@-ear-scale-incr', .5)])))
def jovino(T):  # a waiter down to the waist; the sleeves are a size larger than they need be
    T.skin(); T.shirt(); T.bowtie(); T.trousers(long=True, belt=False); T.coat(**VEST); T.coat(hem=.845, gap=(.120, .100, .085, .080, .078, .060), mat='coat', trim='satin', ease=.026, chains=False, lapel=(.004, .030, .060, .068, .062, .044), buttons=((.99, .15),), pockets=False, belt=False, flare=.010, slim=.90, collar=.42); T.shoes(); T.face(1.15, False, .002, 1.0); T.hair('slick')

@person('quirino', spec=dict(lowres=True, **shape('male', dict(african=.45, caucasian=.45, asian=.10), .62, weight=dict(averageweight=.10, maxweight=.90), extra=[('head/head-square', .35), ('nose/nose-volume-incr', .7), ('neck/neck-double-incr', .5), ('mouth/mouth-angles-up', .2)], lr=[('eyes/@-eye-scale-incr', .90), ('cheek/@-cheek-volume-incr', .5), ('eyes/@-eye-bag-incr', .7), ('ears/@-ear-scale-incr', .5)])))
def quirino(T):  # forty years of trunks, and straw on every one of his sleeves
    T.skin(); T.shirt(); T.trousers(long=True); T.coat(hem=.80, gap=(.120, .085, .060, .055, .060, .056), mat='vest', trim='vest', name='vest', ease=.018, chains=False, lapel=None, buttons=((1.06, .10), (1.0, .10), (.94, .10)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.92); T.sleeves('shirt', 'shirt', 'roll'); T.shoes(); T.face(1.7, False, .001, 1.25); T.whiskers('walrus'); T.hair('sides')

# ==== and everybody else: the train is full ====
@person('moca', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.40, african=.35, asian=.25), 0., extra=[('head/head-oval', .3), ('mouth/mouth-angles-up', .2), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .4)], lr=[('eyes/@-eye-scale-incr', .7), ('cheek/@-cheek-volume-incr', .2)])))
def moca(T):
    T.skin(legs=T.Y(.52), neck=T.J('neck01')[1] - .06); T.sweater('dress', True, .02, .010, 60, False, T.J('neck01')[1] - .005); T.skirt(T.Y(.36), T.Y(1.01), 'dress', .16, 1.9, .010, .008); T.sash(T.Y(1.005), 'leather', .014); T.coat(hem=.90, gap=(.100, .092, .085, .082, .080, .070), mat='coat', trim='trim', ease=.022, chains=False, lapel=None, buttons=((1.0, .10),), pockets=False, belt=False, collar=False, both=False, slim=.94); T.shoes('pump'); T.face(.9); T.hair('bob')

@person('senhora', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.7, african=.2, asian=.1), .88, weight=dict(averageweight=.35, maxweight=.65), extra=[('minheight', .30), ('head/head-round', .4), ('nose/nose-volume-incr', .3)], lr=[('eyes/@-eye-scale-incr', .8), ('cheek/@-cheek-volume-incr', .4)])))
def senhora(T):
    T.skin(legs=T.Y(.24), neck=T.J('neck01')[1] - .02); T.sweater('dress', True, .02, .012, 60, False, T.J('neck01')[1] + .030); T.skirt(T.Y(.20), T.Y(1.02), 'dress', .17, 2.0, .010, .006); T.sash(T.Y(1.015), 'dress', .018); T.surface(T.Y(.80), .020, chains=False); bib(T, 'fur', 13); T.shoes('pump'); T.face(.9); T.hair('bun')

@person('viajante', spec=dict(lowres=True, **shape('male', dict(caucasian=.7, african=.2, asian=.1), .35, weight=dict(averageweight=.6, maxweight=.4), extra=[('head/head-square', .3), ('nose/nose-volume-incr', .2)], lr=[('eyes/@-eye-scale-incr', .85)])))
def viajante(T):
    T.skin(); T.shirt(); T.necktie(); T.trousers(long=True); T.coat(hem=.70, gap=(.110, .085, .060, .050, .060, .056), mat='coat', trim='trim', ease=.024, chains=False, lapel=(.004, .028, .062, .072, .064, .044), buttons=((1.0, .14), (.92, .13)), pockets=.86, belt=False, flare=.02, slim=.92, collar=.46); T.shoes(); T.face(1.3, False, .001, 1.); T.whiskers('thin'); T.hair('slick')

@person('roceiro', spec=dict(lowres=True, **shape('male', dict(caucasian=.4, african=.4, asian=.2), .62, weight=dict(averageweight=.4, minweight=.6), extra=[('head/head-rectangular', .3), ('chin/chin-prominent-incr', .2), ('nose/nose-scale-vert-incr', .2)], lr=[('eyes/@-eye-scale-incr', .85), ('cheek/@-cheek-bones-incr', .5)])))
def roceiro(T):
    T.skin(); T.shirt(); T.trousers(long=True); T.coat(hem=.80, gap=(.110, .080, .060, .055, .060, .056), mat='vest', trim='vest', name='vest', ease=.016, chains=False, lapel=None, buttons=((1.06, .10), (1.0, .10), (.94, .10)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.90); T.sleeves('shirt', 'shirt', 'roll'); T.shoes(); T.face(1.4, False, .001, 1.1); T.whiskers('thick'); T.hair('sides'); straw(T, .092, 'felt', .082, (-2, 3), .014)

@person('recruta', spec=dict(lowres=True, **shape('male', dict(caucasian=.45, african=.40, asian=.15), 0., weight=dict(averageweight=.7, minweight=.3), extra=[('head/head-oval', .2), ('mouth/mouth-angles-up', .2)], lr=[('eyes/@-eye-scale-incr', .9), ('ears/@-ear-scale-incr', .6)])))
def recruta(T):
    T.skin(); T.shirt(); T.necktie(); T.trousers(long=True); T.closed = True; T.coat(hem=.76, gap=(.050, .030, .010, .008, .014, .034), mat='coat', trim='trim', ease=.022, chains=False, lapel=(.004, .024, .045, .050, .046, .036), buttons=((1.08, .08), (1.0, .08), (.92, .08)), pockets=.86, belt=True, flare=.012, slim=.90, collar=.42); T.closed = False; T.shoes(); T.face(1.2, False, .002, 1.0); T.hair('crop'); sidecap(T)

KID = lambda sex, race: dict(shape=[(f'macrodetails/{r}-{sex}-child', w) for r, w in race.items()] + [(f'macrodetails/universal-{sex}-child-averagemuscle-averageweight', 1.)], lr=[('eyes/@-eye-scale-incr', .7)])
@person('menino', spec=dict(lowres=True, **KID('male', dict(african=.4, caucasian=.35, asian=.25))))
def menino(T):  # eight years old and in every carriage at once
    T.skin(); T.sweater('sweater', True, -.004, .008, 24, False, T.J('neck01')[1] + .020); T.trousers(long=True, belt=False); T.shoes(); T.face(.8, False, .0, .9); T.hair('crop'); flatcap(T)
