"""What people wear in the sanatorium, on top of what the tailor already knows. Every function takes the Tailor."""
import numpy as np, trimesh
from scipy.ndimage import gaussian_filter1d, gaussian_filter
from outfit import norm, sstep, grid_f, orient, vnormals

def skull(s):
    """Top of the head, its middle, and the radius of the skull towards any side at a height."""
    hd = trimesh.Trimesh(s.B.v, s.bt[(s.wHead > .3)[s.bt].all(1)], process=False); h = s.B.v[s.wHead > .5]; top = h[:, 1].max(); cz = float(np.median(h[h[:, 1] > top - .09, 2]))
    def r(y, a):
        D = np.c_[np.sin(a), 0 * a, np.cos(a)]; q = s.cast(hd, np.tile([0, y, cz], (len(a), 1)), D); return np.where(np.isnan(q), 0, q)
    return top, cz, r

def two_faced(s, name, mat, G, th, W, tone=1., group='base'):
    """A stiff sheet with a thickness, from a grid of points (rows, cols, 3)."""
    nv, nu = G.shape[:2]; f = grid_f(nu, nv); V = G.reshape(-1, 3); n = vnormals(V, f); W = np.broadcast_to(W, (len(V), np.shape(W)[-1])); a = V + n * th / 2; b = V - n * th / 2; e = [i for i in range(nu)] + [j * nu + nu - 1 for j in range(1, nv)] + [(nv - 1) * nu + i for i in range(nu - 2, -1, -1)] + [j * nu for j in range(nv - 2, 0, -1)]
    s.add(name, mat, a, f, W, group=group, tone=tone); s.add(name, mat, b, f[:, ::-1], W, group=group, tone=tone * .92); m = len(e); rim = np.concatenate([a[e], b[e]]); s.add(name, mat, rim, orient(rim, grid_f(m, 2, True), rim - np.tile(V.mean(0), (2 * m, 1))), np.concatenate([W[e]] * 2), group=group, tone=tone * .85)

# ---- night clothes ----
def pyjama(s, hem=.735, ease=.030, collar=.62):
    """A striped jacket, buttoned, with a notch at the neck, over loose striped trousers."""
    s.trousers(long=True, belt=False); s.rollneck(); s.neat = True; s.closed = True
    s.coat(hem=hem, gap=(.004, .004, .004, .006, .040, .046), mat='coat', trim='trim', ease=ease, chains=False, lapel=None, buttons=((1.06, .10), (.98, .10), (.90, .10)), pockets=False, belt=False, both=False, flare=.020, slim=.95, collar=collar); s.closed = False

def nightcap(s, mat='felt', side=1):
    """A pointed cap that gave up standing: it folds over one ear, with a tassel."""
    top, cz, r = skull(s); hw = s.headw(); nu = 48; a = np.linspace(0, 2 * np.pi, nu, endpoint=False); C = np.array([0, top - .075, cz]); r0 = gaussian_filter1d(r(C[1], a), 3, mode='wrap') + .011
    ax = np.array([[0, -.004, 0], [0, .028, 0], [0, .062, -.002], [side * .007, .092, -.008], [side * .030, .114, -.018], [side * .064, .116, -.028], [side * .094, .092, -.034], [side * .112, .062, -.036], [side * .120, .028, -.034], [side * .122, -.002, -.030]]); from scipy.interpolate import splprep, splev
    P = np.array(splev(np.linspace(0, 1, 34), splprep(ax.T, s=0)[0])).T; u = np.linspace(0, 1, 34); T = norm(np.gradient(P, axis=0)); T[:3] = [0, 1, 0]; k = np.interp(u, [0, .10, .22, .36, .5, .7, .9, 1], [1, 1.02, .97, .78, .52, .32, .19, .10]); V = []
    for i in range(34):
        z = norm(np.array([0, 0, 1.]) - T[i] * T[i, 2]); x = np.cross(T[i], z); V.append(C + P[i] + (np.sin(a) * r0 * k[i])[:, None] * x + (np.cos(a) * r0 * k[i])[:, None] * z * (1 - .25 * sstep(.35, .7, u[i])) + T[i] * (.0030 * np.sin(a * 5 + u[i] * 9) * sstep(.15, .5, u[i]))[:, None])
    V = np.concatenate(V); s.add('hat', mat, V, orient(V, grid_f(nu, 34, True), V - np.repeat(C + P, nu, 0)), np.repeat(hw[None], len(V), 0))
    rim = [C + np.c_[np.sin(a) * (r0 + e), 0 * a + y, np.cos(a) * (r0 + e)] for e, y in ((-.003, -.020), (.006, -.021), (.010, -.012), (.010, .008), (.006, .016), (.0, .017))]; V = np.concatenate(rim); s.add('band', 'trim', V, orient(V, grid_f(nu, 6, True), V - C), np.repeat(hw[None], len(V), 0))
    b = trimesh.creation.icosphere(3); g = np.random.default_rng(3); V = C + P[-1] + [0, -.016, 0] + b.vertices * .020 * (1 + .10 * g.normal(size=len(b.vertices)))[:, None]; s.add('pompom', 'fur', V, b.faces, np.repeat(hw[None], len(V), 0), tone=.8 + .3 * g.random(len(V)))

def cord(s, y, mat='lace', r=.0085, side=.26, drop=.40, knots=3):
    """A rope round the waist with two ends hanging from a knot. Needs the skirt or the coat it lies on."""
    a = np.linspace(-np.pi, np.pi, 90); ys = s.cS[:, s.cS.shape[1] // 2, 1]; row = lambda q: np.interp(q, ys, np.arange(len(ys))); c = np.array([0, y, s.zc(y)]); out = lambda P: norm((P - [0, 0, s.zc(y)]) * [1, 0, 1])
    for dy in (0, -.017): J = np.full(90, row(y + dy)); P = s.csample(J, a); s.tube('rope', mat, P + out(P) * (r + .008), r, s.csample(J, a, 'w'), 8)
    J = np.array([row(y - .008)]); K = s.csample(J, np.array([side]))[0]; Kw = s.csample(J, np.array([side]), 'w')[0]; n = out(K[None])[0]; b = trimesh.creation.icosphere(2); V = K + n * (r * 2.6) + b.vertices * [.019, .017, .016]; s.add('knot', mat, V, b.faces, np.repeat(Kw[None], len(V), 0), group='coat')
    for k, (d, L) in enumerate(((-.05, drop), (.07, drop * .82))):
        t = np.linspace(0, 1, 26); Y = y - .012 - L * t; A = side + d * np.minimum(1, t * 4); J = row(Y); P = s.csample(J, A); P = P + out(P) * (r + .010 + .006 * (1 - t))[:, None]; P[0] = K + n * r * 2.4; W = s.csample(J, A, 'w'); rr = np.full(26, r * .92)
        for q in range(knots): rr = rr + r * .75 * np.exp(-((t - (.62 + .14 * q)) / .022) ** 2)
        s.tube('cordend', mat, P, rr, W, 8, group='coat')

# ---- the house ----
def coif(s, mat='shirt', gap=.010, rows=9):
    """White linen close round the face, over the neck and out on the shoulders. Needs s.surface() for the shoulders."""
    top, cz, r = skull(s); n = 84; chin = s.J('neck01')[1] + .070; eye = s.J('eye.L')[1]; V = []; ys = np.r_[top - np.array([-.012, -.011, -.006, .004, .018, .036, .056]), np.linspace(top - .072, chin - .010, 20)]
    for i, y in enumerate(ys):
        o = np.interp(y, [chin, eye - .045, eye, eye + .040, eye + .060, top], [.80, .94, 1.06, .98, .55, .02]); a = np.linspace(o, 2 * np.pi - o, n); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; q = r(min(y, top - .030), a); q = np.minimum(q, .105) + .003 + (gap - .003) * sstep(0, .30, np.minimum(a - o, 2 * np.pi - o - a)); k = np.clip((y - (top - .055)) / .070, 0, 1); V.append(D * (gaussian_filter1d(q, 3, mode='nearest') * np.sqrt(max(1 - k * k, .0004)))[:, None] + [0, y, cz])
    G = gaussian_filter(np.array(V), (.8, .8, 0), mode='nearest'); two_faced(s, 'coif', mat, G, .004, s.headw()[None])
    # the band across the forehead
    b = np.linspace(-1.14, 1.14, 40); yb = eye + .037; Vb = []
    for y, e in ((yb, -.001), (yb, .0055), (yb + .012, .0070), (yb + .026, .0075), (yb + .046, .0060)): Vb.append(np.c_[np.sin(b), 0 * b, np.cos(b)] * (gaussian_filter1d(r(y, b), 2, mode='nearest') + e)[:, None] + [0, y, cz])
    Vb = np.concatenate(Vb); s.add('coif', mat, Vb, orient(Vb, grid_f(40, 5), Vb - [0, yb, cz]), np.repeat(s.headw()[None], len(Vb), 0), tone=1.03)
    bib(s, mat, rows, chin)

def bib(s, mat, rows=9, chin=None):
    """A wide collar over the shoulders and round the neck; the short cape of a friar is the same thing in wool. Needs s.surface()."""
    chin = s.J('neck01')[1] + .070 if chin is None else chin
    m = 110; a = np.linspace(-np.pi, np.pi, m, endpoint=False); c, rx, rz = s.neck(); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; js = np.linspace(s.NR - 3 - rows - 2.2 * 0, s.NR - 4, 16); low = [s.csample(np.full(m, j) - 2.4 * np.clip(np.cos(a), 0, 1) ** 2 * (1 - i / 15), a) for i, j in enumerate(js)]; Wl = [s.csample(np.full(m, j), a, 'w') for j in js]; o = lambda P: norm(P - [0, s.J('upperarm01.L')[1] - .10, s.zc(s.Y(1.2))]); low = [P + o(P) * (.013 + .020 * np.sin(a) ** 4 * (1 - i / 15) ** .5)[:, None] for i, P in enumerate(low)]
    ring = lambda e, y: np.c_[np.sin(a) * (rx + e), 0 * a + y + .012 * np.cos(a) * -.8, np.cos(a) * (rz + e) + c[2]]; up = [ring(.012, c[1] - .004), ring(.008, c[1] + .012), ring(.009, c[1] + .028), ring(.014, c[1] + .042), ring(.018, chin - .012)]; G = np.array(low + up); G = gaussian_filter(G, (1.1, .8, 0), mode=('nearest', 'wrap', 'nearest')); nw = s.pad(np.repeat(s.neckw()[None], m, 0)); W = np.concatenate([w * (1 - k) + nw * k for w, k in zip(Wl + [Wl[-1]] * 5, np.r_[np.zeros(11), np.linspace(0, .5, 5), [.8, .9, 1, 1, 1]])])
    V = G.reshape(-1, 3); s.add('stole', mat, V, orient(V, grid_f(m, len(G), True), V - [0, s.J('upperarm01.L')[1] - .12, s.zc(s.Y(1.2))]), W, group='coat')
    E = np.concatenate([G[0], G[0] - o(G[0]) * .006]); s.add('stole', mat, E, orient(E, grid_f(m, 2, True), np.tile([0, -1., 0], (2 * m, 1))), np.concatenate([W[:m]] * 2), group='coat', tone=.8)

def cornette(s, mat='shirt', span=.265, rise=.105):
    """The great starched hat of the sisters of charity: one folded sheet, two wings."""
    top, cz, r = skull(s); hw = s.headw(); nu, nv = 61, 25; u = np.linspace(-1, 1, nu)[None]; v = np.linspace(-1, 1, nv)[:, None]; w = np.abs(u); x = np.sign(u) * span * (w * .92 + .08 * w ** 3)
    ridge = top + .030 - .012 * np.exp(-(w / .22) ** 2) + rise * w ** 1.7 - .062 * sstep(.74, 1, w); depth = .118 * (1 - .10 * w - .42 * w ** 3) + .012 * np.exp(-(w / .3) ** 2)
    y = ridge - (.030 + .050 * np.exp(-(w / .42) ** 2) + .020 * w) * np.abs(v) ** 1.8 + .010 * w * v; z = cz + .008 + v * depth - .050 * w ** 1.5
    x, z = np.broadcast_to(x, y.shape), np.broadcast_to(z, y.shape); d = np.hypot(x, z - cz); dome = top + .020 - (.108 - np.sqrt(np.clip(.108 ** 2 - np.minimum(d, .098) ** 2, 0, 1))); y = np.where(d < .10, np.maximum(y, dome), y); y = gaussian_filter(y, (.8, 1.0), mode='nearest'); two_faced(s, 'cornette', mat, np.stack([x, y, z], -1), .0045, hw[None], 1.05)
    # the back panel, folded down behind the neck
    end = s.J('neck01')[1] - .005; ys = np.r_[top + .022, top + .020, top + .012, top - .002, np.linspace(top - .022, end, 20)]; G = []; last = 0
    for i, yy in enumerate(ys):
        t = i / 23; a = np.pi + np.linspace(-1, 1, 27) * (1.02 - .22 * t); q = np.minimum(r(min(yy, top - .030), a), .105); last = np.maximum(np.maximum(q.max() * .5 + q * .5 + .024, last), .088) if i > 3 else np.full(27, (.030, .056, .078, .094)[i]); G.append(np.c_[np.sin(a) * (last + .020 * t), 0 * a + yy, np.cos(a) * (last + .030 * t) + cz])
    two_faced(s, 'cornette', mat, gaussian_filter(np.array(G), (1., 1., 0), mode='nearest'), .004, hw[None], 1.)

def cap(s, mat='shirt', stripe='tie'):
    """A nurse's cap: a folded band standing on the crown, with one stripe."""
    top, cz, r = skull(s); hw = s.headw(); n = 44; a = np.linspace(-1.42, 1.42, n); u = a / 1.42; C = np.array([0, top - .030, cz - .012]); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; r0 = gaussian_filter1d(r(C[1], a), 3, mode='nearest') + .034; h = .072 * (1 - .55 * np.abs(u) ** 2.2)
    G = np.array([C + D * (r0 + .014 * t - .012 * t * t)[:, None] + np.c_[0 * a, .012 * (1 - u ** 2) * 0 + h * t - .010 * np.abs(u) ** 2, -.026 * t + 0 * a] for t in np.linspace(0, 1, 12)]); two_faced(s, 'cap', mat, G, .004, hw[None], 1.05)
    k = np.array([G[8] + D * .0032, G[9] + D * .0032]); V = k.reshape(-1, 3); s.add('band', stripe, V, orient(V, grid_f(n, 2), V - C), np.repeat(hw[None], len(V), 0))
    t = np.linspace(0, 1, 10)[:, None, None]; crown = C + [0, .050, -.030]; back = G[-1][None] * (1 - t) + (crown + (G[-1] - crown)[None] * [.62, .55, .2] + [0, -.004, -.030]) * t; two_faced(s, 'cap', mat, back - [0, .003, 0], .003, hw[None], .98)

def stethoscope(s, mat='ink'):
    """Round the neck and down both sides of the coat, with the bell at one end."""
    n = 60; NR = s.NR2; y0 = s.Y(1.02); ys = s.cS[:, s.cS.shape[1] // 2, 1]; jl = np.interp(y0, ys, np.arange(len(ys))); jt = NR - 1.5; t = np.linspace(0, 1, n); J = np.interp(t, [0, .30, .40, .60, .70, 1], [jl, jt - 3.5, jt + .6, jt + .6, jt - 3.5, jl + 4]); A = np.interp(t, [0, .30, .40, .50, .60, .70, 1], [.34, .50, 1.15, np.pi, 2 * np.pi - 1.15, 2 * np.pi - .50, 2 * np.pi - .30]); J = gaussian_filter1d(J, 1.5, mode='nearest'); A = gaussian_filter1d(A, 1.5, mode='nearest')
    P = s.csample(J, A); W = s.csample(J, A, 'w'); o = norm((P - np.c_[0 * t, 0 * t, s.zc(P[:, 1])]) * [1, 0, 1]); up = np.exp(-((t - .5) / .10) ** 2)[:, None]; P = P + o * .015 + up * [0, .040, 0]; P = gaussian_filter1d(P, 1.2, axis=0, mode='nearest'); s.tube('steth', mat, P, .0048, W, 8, group='coat'); n0 = o[0]
    x = norm(np.cross(n0, [0, 1, .1])); y = np.cross(n0, x); b = np.linspace(0, 2 * np.pi, 28, endpoint=False); K = P[0] + [0, -.016, 0]; V = np.concatenate([K + (np.cos(b)[:, None] * x + np.sin(b)[:, None] * y) * q + n0 * h for q, h in ((.001, -.004), (.019, -.004), (.021, .0), (.021, .005), (.016, .008), (.001, .009))]); s.add('bell', 'metal', V, orient(V, grid_f(28, 6, True), V - K), np.repeat(W[:1], len(V), 0), group='coat')
    for sg in (1, -1):
        q = np.linspace(0, 1, 10); E = P[-1] + np.c_[sg * .016 * np.sin(q * 2.2), -.095 * q, 0 * q] + o[-1] * .002; s.tube('steth', 'metal', E, .0024, W[-1], 6, group='coat'); c = trimesh.creation.icosphere(1, .0055); s.add('steth', mat, E[-1] + c.vertices, c.faces, np.repeat(W[-1:], len(c.vertices), 0), group='coat')

# ---- the visitors ----
def hood(s, mat='dress'):
    """The hood of a friar, lying back on the shoulders."""
    c = s.J('neck01') + np.array([0, -.004, .002]); n, k = 96, 22; a = np.linspace(0, 2 * np.pi, n, endpoint=False); b = np.linspace(0, 2 * np.pi, k, endpoint=False); back = np.clip(-np.cos(a), 0, 1); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; R0 = .085 + .026 * back; y0 = -.034 + .036 * back + .004 * np.cos(a * 2); r1 = .017 + .026 * back ** 1.5; r2 = .030 + .040 * back ** 1.5; V = []
    for j in range(k): e = np.cos(b[j]); f = np.sin(b[j]); V.append(c + D * (R0 + r1 * e * (1 + .10 * np.sin(a * 7 + 2 * b[j])))[:, None] + np.c_[0 * a, y0 + r2 * f - .020 * back * (e > 0) * e, 0 * a])
    V = np.array(V).transpose(1, 0, 2).reshape(-1, 3); cen = np.repeat(c + D * R0[:, None] + np.c_[0 * a, y0, 0 * a], k, 0); f = np.array([t for i in range(n) for j in range(k) for t in ((i * k + j, ((i + 1) % n) * k + j, i * k + (j + 1) % k), (i * k + (j + 1) % k, ((i + 1) % n) * k + j, ((i + 1) % n) * k + (j + 1) % k))]); W = s.weights(V, (s.wTorso + s.wSh) > .6, 24); s.add('stole', mat, V, orient(V, f, V - cen), W)
    # and the point of it down the back
    m = s.torso_mesh(); t = np.linspace(0, 1, 18); q = np.linspace(-1, 1, 21); G = np.zeros((18, 21, 3))
    for i in range(18):
        y = c[1] - .010 - .215 * t[i]; x = q * (.098 * (1 - t[i] ** 1.7) + .004); z = s.cast(m, np.c_[x, 0 * x + y, 0 * x + s.zc(y)], np.tile([0, 0, -1.], (21, 1))); z = np.where(np.isnan(z), .10, z); G[i] = np.c_[x, 0 * x + y, s.zc(y) - z - .034 - .030 * np.sin(np.pi * np.clip(.18 + .72 * t[i], 0, 1)) * (1 - q ** 2) ** .6]
    G = gaussian_filter(G, (1.5, 1.5, 0), mode='nearest'); V = G.reshape(-1, 3); W = s.weights(V, (s.wTorso + s.wSh) > .6, 24); two_faced(s, 'hoodback', mat, G, .008, W)

def toque(s, mat='felt'):
    """A small round hat, worn a little to one side, with a pheasant's feather."""
    top, cz, r = skull(s); hw = s.headw(); nu = 56; a = np.linspace(0, 2 * np.pi, nu, endpoint=False); c = np.array([0, top - .036, cz - .010]); r0 = gaussian_filter1d(r(c[1], a), 4, mode='wrap') + .030; D = np.c_[np.sin(a), 0 * a, np.cos(a)]; tl = np.radians(-9); M = np.array([[np.cos(tl), -np.sin(tl), 0], [np.sin(tl), np.cos(tl), 0], [0, 0, 1]]); put = lambda V: (V - c) @ M.T + c
    prof = [(-.006, -.004), (.004, -.006), (.008, .002), (.008, .024), (.006, .046), (-.002, .056), (-.030, .062), (-.075, .064), (-.12, .063)]; V = put(np.concatenate([c + D * np.maximum(r0 + e, .002)[:, None] + [0, y, 0] for e, y in prof])); s.add('hat', mat, V, orient(V, grid_f(nu, len(prof), True), V - c - [0, .01, 0]), np.repeat(hw[None], len(V), 0))
    V = put(np.concatenate([c + D * (r0 + e)[:, None] + [0, y, 0] for e, y in ((.009, .004), (.0115, .008), (.0115, .018), (.009, .022))])); s.add('band', 'satin', V, orient(V, grid_f(nu, 4, True), V - c), np.repeat(hw[None], len(V), 0))
    t = np.linspace(0, 1, 26); A = c + [r0[14] + .010, .014, .010]; P = A + np.c_[.030 * np.sin(t * 1.9), .150 * t - .035 * t ** 2, -.170 * t ** 1.6]; T = norm(np.gradient(P, axis=0)); sd = norm(np.cross(T, [1., .1, .0])); q = np.linspace(-1, 1, 9); w = .019 * np.sin(np.pi * np.clip(.10 + .86 * t, 0, 1)) ** .7; G = P[:, None] + sd[:, None] * (q[None] * w[:, None])[..., None] + np.array([1., 0, 0]) * (-.006 * (q[None] ** 2))[..., None]; two_faced(s, 'feather', 'tie', G, .0015, hw[None], .9); s.tube('feather', 'trim', P + [.0015, 0, 0], np.interp(t, [0, 1], [.0020, .0006]), hw, 5)
    b = trimesh.creation.icosphere(2, .010); s.add('jewel', 'metal', A + b.vertices * [.5, 1, 1], b.faces, np.repeat(hw[None], len(b.vertices), 0))

def handlebar(s):
    """The moustache of a man who has had eleven years to look after it."""
    B = s.B; hm = trimesh.Trimesh(B.v, s.bt[(s.wHead > .4)[s.bt].all(1)], process=False); hw = s.headw(); lp = B.v[B.lips > .25]; y0 = np.percentile(lp[:, 1], 92); half = np.abs(lp[:, 0]).max(); g = np.random.default_rng(5); Vs, Fs, k = [], [], 0; n = 34; t = np.linspace(0, 1, 14)
    for sg in (1, -1):
        for q in range(n):
            u = g.random(); e = g.uniform(-1, 1); L = half * (1.62 + .22 * g.random()); x = sg * (.0015 + L * t * (.35 + .65 * (1 - .25 * u)) ); y = y0 + .0075 + e * .0062 * (1 - t ** 1.4) - .0095 * np.sin(np.pi * np.minimum(t * .95, 1)) + .026 * np.clip(t - .66, 0, 1) ** 1.4 * 1.9; P = np.c_[x, y, 0 * t + .05]; z = s.cast(hm, P, np.tile([0, 0, 1.], (14, 1))) + .05; z = np.where(np.isnan(z), np.nanmin(z), z); z = np.maximum(z, z[0] - .030 * t); P[:, 2] = gaussian_filter1d(z, 1.2, mode='nearest') + .0030 + .0080 * np.sin(np.pi * np.clip(.2 + .6 * t, 0, 1)) * (1 - .4 * e * e)
            T = norm(np.gradient(P, axis=0)); sd = norm(np.cross(T, [0, 0, 1.])); wd = .0034 * np.interp(t, [0, .25, .7, 1], [.7, 1, .7, .12]); V = np.concatenate([[P[i] - sd[i] * wd[i], P[i] + [0, 0, wd[i] * .8], P[i] + sd[i] * wd[i], P[i] - [0, 0, wd[i] * .5]] for i in range(14)]); Vs.append(V); Fs.append(orient(V, grid_f(4, 14, True), V - np.repeat(P, 4, 0)) + k); k += len(V)
    V = np.concatenate(Vs); s.follow(s.add('whisker', 'whisker', V, np.concatenate(Fs), np.repeat(hw[None], len(V), 0), tone=np.repeat(g.uniform(.8, 1.15, 2 * n), 56)), V)

def scar(s, at=(.012, -.036), to=(.026, -.020)):
    """An old cut on the chin, paler than the skin; it moves with the face. Offsets from the middle of the lips."""
    B = s.B; hm = trimesh.Trimesh(B.v, s.bt[(s.wHead > .4)[s.bt].all(1)], process=False); lp = B.v[B.lips > .25]; m = [0, lp[:, 1].mean()]; t = np.linspace(0, 1, 16); x = m[0] + at[0] + (to[0] - at[0]) * t + .0016 * np.sin(t * 5); y = m[1] + at[1] + (to[1] - at[1]) * t; d = norm(np.array([to[0] - at[0], to[1] - at[1]])); w = .0016 * np.sin(np.pi * np.clip(t * .92 + .04, 0, 1)) ** .6; V = []
    for k in (-1, 0, 1): q = np.c_[x - d[1] * w * k, y + d[0] * w * k, 0 * t + .02]; z = s.cast(hm, q, np.tile([0, 0, 1.], (16, 1))) + .02; V.append(np.c_[q[:, :2], z + (.0009 if k else .0014)])
    V = np.concatenate(V); s.follow(s.add('scar', 'skin', V, orient(V, grid_f(16, 3), np.tile([0, 0, 1.], (48, 1))), np.repeat(s.headw()[None], 48, 0), tone=1.45), V)
