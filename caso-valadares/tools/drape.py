"""Turns the smooth tailored shells into cloth: every garment is laid over the body and over the layers
beneath it with a position-based simulation, then whatever stays hidden is removed so it can never poke through."""
import numpy as np
import trimesh
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import cKDTree
from outfit import adjacency, vnormals, norm, sstep, subdiv, compact
SHEETS = ('sweater', 'shirt', 'dress', 'trousers', 'vest', 'coat', 'sleeve', 'skirt')
#          length, around, keep, gravity, bend  -- extra cloth along and around the body
CUT = dict(sweater=(.035, .030, .012, 1.0, .040), shirt=(.030, .040, .020, .6, .028), dress=(.035, .03, .020, .6, .026), trousers=(.028, .035, .010, 1.2, .046), vest=(.010, .012, .08, .3, .05), coat=(.012, .022, .035, 1.0, .055), sleeve=(.075, .040, .008, 1.0, .040), skirt=(.010, .040, .030, .5, .045))

class Collider:
    def __init__(s): s.P, s.N = [], []; s.tree = None
    def add(s, v, f, n=50000):
        m = trimesh.Trimesh(v, f, process=False); vn = vnormals(v, f); p, fi = trimesh.sample.sample_surface(m, n, seed=3); b = trimesh.triangles.points_to_barycentric(m.triangles[fi], p); s.P.append(p); s.N.append(norm(np.einsum('ij,ijk->ik', b, vn[f[fi]]))); s.tree = None
    def near(s, x):
        if s.tree is None: s.p, s.n = np.concatenate(s.P), np.concatenate(s.N); s.tree = cKDTree(s.p)
        d, i = s.tree.query(x, distance_upper_bound=.05); ok = np.isfinite(d); i = np.where(ok, i, 0); return s.p[i], s.n[i], ok
    def out(s, x, d, hit=None):
        p, n, ok = s.near(x) if hit is None else hit; h = ((x - p) * n).sum(1); push = np.where(ok & (h < d) & (h > -.045), d - h, 0); return x + n * push[:, None]

def simulate(T, p, C, d, iters=170):
    v0, f = p.v.copy(), p.f; n = len(v0); gl, gc, keep, grav, span = getattr(p, 'cut', None) or CUT[p.name]; e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1); u, inv, cnt = np.unique(e, axis=0, return_inverse=True, return_counts=True); inv = inv.ravel(); opp = np.concatenate([f[:, 2], f[:, 0], f[:, 1]]); o = np.argsort(inv, kind='stable'); st = np.r_[0, np.cumsum(cnt)[:-1]]; two = cnt == 2; bend = np.c_[opp[o[st[two]]], opp[o[st[two] + 1]]]
    # direction the cloth hangs along: the limb for sleeves, down for the rest
    ax = np.tile([0, 1., 0], (n, 1))
    if p.name != 'skirt':
        W = T.pad(p.W); ar = W[:, :T.wUp.shape[0]] if False else None
        for sd in 'LR':
            a, b, c = T.J('upperarm01.' + sd), T.J('lowerarm01.' + sd), T.J('wrist.' + sd); i1 = [T.B.idx[q + sd] for q in ('upperarm01.', 'upperarm02.')]; i2 = [T.B.idx[q + sd] for q in ('lowerarm01.', 'lowerarm02.', 'wrist.')]; w1, w2 = W[:, i1].sum(1)[:, None], W[:, i2].sum(1)[:, None]; ax = ax * (1 - w1 - w2).clip(0) + w1 * norm(b - a) + w2 * norm(c - b)
    ax = norm(ax); rng = np.random.default_rng(len(v0)); g = gl * np.ones(n)
    if p.name in ('sweater', 'dress'): g = g + .05 * W[:, [T.B.idx[q + sd] for q in ('lowerarm01.', 'lowerarm02.', 'upperarm02.') for sd in 'LR']].sum(1)
    if p.name == 'trousers': g = g * (1 + 1.3 * sstep(T.Y(.30), T.Y(.16), v0[:, 1]) + .5 * np.exp(-((v0[:, 1] - T.J('lowerleg01.L')[1]) / .07) ** 2))
    if p.name == 'sleeve': yy = np.linalg.norm(v0 - T.J('lowerarm01.' + ('L' if v0[:, 0].mean() > 0 else 'R')), axis=1); sy = np.linalg.norm(v0 - T.J('upperarm01.' + ('L' if v0[:, 0].mean() > 0 else 'R')), axis=1); g = g * (.8 + .7 * np.exp(-(yy / .10) ** 2)) * (.12 + .88 * sstep(.05, .17, sy))
    def rest(E, k=1.): q = v0[E[:, 0]] - v0[E[:, 1]]; L = np.linalg.norm(q, axis=1); c2 = ((q / (L[:, None] + 1e-9)) * ax[E[:, 0]]).sum(1) ** 2; return L * (1 + k * (gc + (g[E].mean(1) - gc) * c2))
    L, Lb = rest(u), rest(bend, .9); deg = np.bincount(u.ravel(), minlength=n); db = np.maximum(np.bincount(bend.ravel(), minlength=n), 1)
    def solve(x, E, L, deg, k, only=False):
        q = x[E[:, 0]] - x[E[:, 1]]; l = np.linalg.norm(q, axis=1) + 1e-9; c = (q * ((L - l) / l * .5)[:, None]); out = np.zeros_like(x)
        for a in range(3): out[:, a] = np.bincount(E[:, 0], c[:, a], n) - np.bincount(E[:, 1], c[:, a], n)
        return x + out / deg[:, None] * k
    edge = np.zeros(n); edge[u[cnt == 1].ravel()] = 1; A = adjacency(n, f)
    pin = edge.copy()
    if p.name in ('trousers', 'skirt', 'coat', 'vest'): pin *= (v0[:, 1] > T.J('root')[1] + .02) | (p.name in ('coat', 'vest'))
    for _ in range(3): pin = np.maximum(pin * .999, (A @ pin) * .9)
    K = (keep + (.35 - keep) * pin.clip(0, 1) ** 1.5)[:, None]; nn = vnormals(v0, f); nz = rng.normal(size=n)
    for _ in range(26): nz = A @ nz
    # stiffness of the weave: points a fold-width apart may not come closer than this
    pr = cKDTree(v0).query_pairs(span * 1.12, output_type='ndarray') if n < 9000 else None
    if pr is None: near = cKDTree(v0).query(v0, k=2)[0][:, 1]; ids = rng.choice(n, 9000, replace=False); t2 = cKDTree(v0[ids]); pr = ids[t2.query_pairs(span * 1.12, output_type='ndarray')]
    dl = np.linalg.norm(v0[pr[:, 0]] - v0[pr[:, 1]], axis=1); pr = pr[(dl > span * .86) & ((nn[pr[:, 0]] * nn[pr[:, 1]]).sum(1) > .2)]
    if len(pr) > n * 7: pr = pr[rng.choice(len(pr), n * 7, replace=False)]
    Ls = np.linalg.norm(v0[pr[:, 0]] - v0[pr[:, 1]], axis=1); ds = np.maximum(np.bincount(pr.ravel(), minlength=n), 1)
    def stiff(x):
        q = x[pr[:, 0]] - x[pr[:, 1]]; l = np.linalg.norm(q, axis=1) + 1e-9; c = q * (np.clip(Ls * .985 - l, 0, None) / l * .5)[:, None]; out = np.zeros_like(x)
        for a in range(3): out[:, a] = np.bincount(pr[:, 0], c[:, a], n) - np.bincount(pr[:, 1], c[:, a], n)
        return x + out / ds[:, None] * 1.5
    x = C.out(v0 + nn * (nz / (np.abs(nz).max() + 1e-9) * .009)[:, None], d); base = x.copy(); vel = np.zeros_like(x)
    for it in range(iters):
        if it % 6 == 0: hit = C.near(x)
        prev = x; x = x + vel * .82; x[:, 1] -= .00016 * grav; x = solve(x, u, L, deg, 1.5); x = solve(x, bend, Lb, db, .45); x = stiff(x); x = x + (v0 - x) * K; x = C.out(x, d, hit); vel = np.clip(x - prev, -.004, .004)
    for _ in range(9 if p.name in ('shirt', 'dress') else 6 if n > 12000 else 2): x = x + .5 * (A @ x - x) * (1 - .8 * pin)[:, None]
    x = C.out(x, d)
    if p.name == 'coat' and getattr(T, 'pressed', 0): # a well-pressed back: keep the long folds, iron out the dents
        w = (sstep(.02, -.05, v0[:, 2] - T.zc(1.0)) * sstep(.62, .80, v0[:, 1]))[:, None]
        for _ in range(2):
            dv = x - v0; s_ = dv
            for _ in range(60): s_ = .4 * s_ + .6 * (A @ s_)
            q = v0.copy()
            for _ in range(30): q = .5 * q + .5 * (A @ q)
            x = x + (q + s_ - x) * w * .92; x = C.out(x, d * .7)
        for _ in range(5): x = x + .5 * (A @ x - x) * w
    if p.name in ('dress', 'shirt', 'sweater', 'vest'): # a plain, slightly stretched front over the chest
        top = T.J('upperarm01.L')[1] - .03; cw = (sstep(top + .03, top - .02, v0[:, 1]) * sstep(top - .30, top - .24, v0[:, 1]) * sstep(.17, .13, np.abs(v0[:, 0])) * (v0[:, 2] > .0))[:, None]
        # measured on an even grid around the body, so knots in the mesh leave no trace
        from scipy.interpolate import griddata, RegularGridInterpolator; from scipy.ndimage import gaussian_filter
        arm = T.pad(p.W)[:, [i for i, b in enumerate(T.B.order) if b.startswith(('upperarm', 'lowerarm', 'wrist'))]].sum(1); cw = cw * sstep(.40, .10, arm)[:, None]
        zc = T.zc(top - .15); th = np.arctan2(x[:, 0], x[:, 2] - zc); r = np.hypot(x[:, 0], x[:, 2] - zc); m = (arm < .35) & (np.abs(th) < 1.9) & (x[:, 1] > top - .42) & (x[:, 1] < top + .10); gt, gy = np.linspace(-1.6, 1.6, 70), np.linspace(top - .38, top + .06, 60); Gt, Gy = np.meshgrid(gt, gy); G = griddata(np.c_[th[m] * .13, x[m, 1]], r[m], np.c_[Gt.ravel() * .13, Gy.ravel()], 'nearest').reshape(Gt.shape)
        F = RegularGridInterpolator((gy, gt), gaussian_filter(G, (3.6, 4.2), mode='nearest'), bounds_error=False, fill_value=None)(np.c_[x[:, 1].clip(gy[0], gy[-1]), th.clip(-1.6, 1.6)]); k = 1 + (np.maximum(F, 1e-3) / np.maximum(r, 1e-3) - 1) * cw[:, 0]; x[:, 0] *= k; x[:, 2] = zc + (x[:, 2] - zc) * k + .004 * cw[:, 0]; return x
    return x + .3 * (A @ x - x) * (1 - pin)[:, None]

def rest_on(T, names, moved, C=None):
    """Push loose accessories out of the cloth they rest on (and let the next layer feel them)."""
    if not moved: return
    own = Collider(); [own.add(q.v, q.f, 26000) for q, _, _ in moved]
    for p in T.parts:
        if p.name not in names: continue
        if hasattr(p, 'hold'):
            p.v0 = p.v; A = adjacency(len(p.v), p.f); q0, h = p.sewn, p.hold[:, None]; dv = 0 * q0
            for _ in range(4):
                dv = own.out(q0 + dv, .0055) - q0
                for _ in range(10): dv = .5 * dv + .5 * (A @ dv)
                dv = dv * h
            p.v = own.out(q0 + dv, .0035) * (h > .2) + (q0 + dv) * (h <= .2); continue
        p.v0 = p.v; A = adjacency(len(p.v), p.f); q0 = p.v; dv = own.out(p.v, .0045) - q0
        for _ in range(3):
            for _ in range(14 if p.name in ('coatcollar', 'lapel') else 4): dv = .5 * dv + .5 * (A @ dv)
            dv = own.out(q0 + dv, .0045) - q0
        if p.name in ('coatcollar', 'lapel'):  # a pressed edge stays a clean line
            for _ in range(22): dv = .4 * dv + .6 * (A @ dv)
            dv = dv + vnormals(q0, p.f) * (.0045 if p.name == 'lapel' else .002)
        p.v = q0 + dv
        if C is not None and p.name in ('belt', 'sash'): C.add(p.v, p.f, 6000)

def waistline(T, moved):
    """A dress is one piece: its skirt leaves the bodice at the waist, all the way round, and the sash lies on both."""
    sk = next((p for p in T.parts if p.name == 'skirt' and p.mat == 'dress'), None); bo = next((p for p in T.parts if p.name == 'dress'), None)
    if sk is None or bo is None: return
    arm = T.pad(bo.W)[:, [i for i, b in enumerate(T.B.order) if b.startswith(('upperarm', 'lowerarm', 'wrist', 'metacarpal', 'finger'))]].sum(1); trunk = trimesh.Trimesh(bo.v, bo.f[(arm[bo.f] < .4).all(1)], process=False)
    def polar(v): c = np.c_[0 * v[:, 0], v[:, 1], [T.zc(y) for y in v[:, 1]]]; d = (v - c) * [1, 0, 1]; r = np.linalg.norm(d, axis=1); return c, d / np.maximum(r, 1e-6)[:, None], r
    def hull(mesh, v): c, d, r = polar(v); q = T.cast(mesh, c, d); return c, d, r, q
    top = sk.v[:, 1].max(); low = bo.v[(arm < .1), 1].min(); near = np.nonzero(sk.v[:, 1] > top - .16)[0]; v = sk.v[near].copy(); probe = v.copy(); probe[:, 1] = np.maximum(probe[:, 1], low + .012); _, _, _, q = hull(trunk, probe); c, d, r = polar(v); fall = np.clip(top - v[:, 1], 0, 1)
    want = np.clip(r, q + .0035, q + .0035 + .20 * fall + 1.6 * fall ** 2); sk.v[near] = c + d * want[:, None]
    A = adjacency(len(sk.v), sk.f); w = (sk.v[:, 1] > top - .20)[:, None] * .5; lock = (sk.v[:, 1] > top - .012)[:, None]
    for _ in range(10): sk.v = sk.v + (A @ sk.v - sk.v) * w * ~lock
    for p in T.parts:
        if p.name != 'sash': continue
        both = trimesh.Trimesh(np.concatenate([trunk.vertices, sk.v]), np.concatenate([trunk.faces, sk.f + len(trunk.vertices)]), process=False); n = 90; V = p.v.reshape(-1, n, 3); mid = V[2]; c, d, r, q = hull(both, mid); up = V[:, :, 1] - mid[None, :, 1]; R = np.zeros((len(V), n))
        for j in range(len(V)): R[j] = hull(both, np.c_[mid[:, 0], V[j, :, 1], mid[:, 2]])[3]
        R = np.maximum(R.max(0), 0); R = np.maximum(gaussian_filter1d(R, 3, mode='wrap'), R)
        for j, e in enumerate((-.006, .0065, .0095, .0095, .0065, -.006)): V[j] = np.c_[0 * mid[:, 0], V[j, :, 1], c[:, 2]] + d * (R + e)[:, None]
        p.v = V.reshape(-1, 3); W = T.pad(sk.W); i = cKDTree(sk.v).query(V[2])[1]; ring = np.stack([gaussian_filter1d(W[i][:, k], 3, mode='wrap') for k in range(W.shape[1])], 1); p.W = np.tile(ring / ring.sum(1, keepdims=True), (len(V), 1))  # it moves with the waist it is tied round

def armhole(T):
    """The body of a coat is one closed shell that belongs to the trunk, and the sleeve turns in it like an arm in its socket. So a raised arm neither drags
    the side of the coat along nor opens a hole under the arm. Under the sleeve the shell lies a little deeper, out of sight."""
    sl = [p for p in T.parts if p.name == 'sleeve']; coats = [p for p in T.parts if p.group == 'coat' and p.name in ('coat', 'edgeL', 'edgeR', 'lapel', 'lapelE', 'flap', 'flapE', 'pocket', 'pocketE', 'halfbelt', 'halfbeltE', 'button', 'hole', 'collar', 'coatcollar')]
    if not sl: return
    ix = T.B.idx; k = T.kh
    for p in coats:
        W = T.pad(p.W).copy()
        if p.name in ('button', 'hole') and W[:, [ix['lowerarm01.L'], ix['lowerarm01.R'], ix['wrist.L'], ix['wrist.R']]].sum(1).mean() > .3:  # on a cuff
            sd = 'L' if p.v[:, 0].mean() > 0 else 'R'; W[:] = 0; W[:, ix['lowerarm01.' + sd]] = 1; p.W = W; continue
        for sd in 'LR':
            a = [i for b, i in ix.items() if b.startswith(('upperarm', 'lowerarm', 'wrist', 'metacarpal', 'finger')) and b.endswith(sd)]; q = W[:, a].sum(1); W[:, a] = 0; low = sstep(T.J('upperarm01.L')[1] - .05 * k, T.J('upperarm01.L')[1] + .03 * k, p.v[:, 1]); W[:, ix[f'shoulder01.{sd}']] += q * low * .92; W[:, ix['spine02']] += q * (1 - low * .92)
        if p.name == 'coat':
            A = adjacency(len(p.v), p.f)
            for _ in range(10): W = .5 * W + .5 * (A @ W)
            v = p.v; dv = np.zeros_like(v)
            for sd, g in (('L', 1), ('R', -1)):
                s_, e_ = T.J('upperarm01.' + sd), T.J('lowerarm01.' + sd); d = norm(e_ - s_); t = (v - s_) @ d; r = np.linalg.norm(v - s_ - t[:, None] * d, axis=1); w = sstep(-.02 * k, .03 * k, t) * sstep(.24 * k, .15 * k, t) * sstep(.105 * k, .085 * k, r) * (v[:, 0] * g > 0); x = v[:, 0] * g; a = s_[0] * g - .012 * k; over = np.maximum(x - a, 0); tgt = np.minimum(x, a + .030 * k * np.tanh(over / (.030 * k)))
                dv[:, 0] += (tgt - x) * g * w; ax = s_[2]; dv[:, 2] -= (v[:, 2] - ax) * .10 * w * sstep(.0, .03 * k, over)
            for _ in range(5): dv = .5 * dv + .5 * (A @ dv)
            p.v = v + dv
        p.W = W / W.sum(1, keepdims=True)
    coat = next((p for p in coats if p.name == 'coat'), None)
    if coat is not None:  # hem and front edges are sewn to the very threads they end
        tr = cKDTree(coat.v)
        for p in T.parts:
            if p.group == 'coat' and p.name in ('hem', 'edgeL', 'edgeR') and p.mat not in ('vest', 'dress', 'skirt') and len(p.v) % 2 == 0:
                n = len(p.v) // 2; dst, i = tr.query(p.v[:n])
                if np.median(dst) > .02: continue
                dv = coat.v[i] - p.v[:n]; p.v = p.v + np.tile(dv, (2, 1)); p.W = np.tile(coat.W[i], (2, 1))
        low = coat.v[:, 1].min(); sk = [p for p in T.parts if p.name == 'skirt' and p.mat != 'vest']
        if low > .74 * k and sk:  # under a short jacket the skirt goes with the jacket, and lies well inside it
            C = Collider(); C.add(coat.v, coat.f, 40000)
            for p in sk:
                w = sstep(low - .07 * k, low + .01 * k, p.v[:, 1]); near = w > 0; i = tr.query(p.v[near])[1]; W = T.pad(p.W).copy(); W[near] = W[near] * (1 - w[near])[:, None] + coat.W[i] * w[near][:, None]; p.W = W / W.sum(1, keepdims=True)
                q, n, ok = C.near(p.v); h = np.where(ok, ((p.v - q) * n).sum(1), -1); dv = -n * (np.clip(h + .008, 0, .03) * sstep(low - .05 * k, low - .005 * k, p.v[:, 1]))[:, None]; A = adjacency(len(p.v), p.f)
                for _ in range(8): dv = .5 * dv + .5 * (A @ dv)
                p.v = p.v + dv
    for p in sl:  # all of it is arm, from the cap down
        W = T.pad(p.W).copy(); sd = 'L' if p.v[:, 0].mean() > 0 else 'R'; a = [i for b, i in ix.items() if b.startswith(('upperarm', 'lowerarm')) and b.endswith(sd)]; h = [i for b, i in ix.items() if b.startswith(('wrist', 'metacarpal', 'finger')) and b.endswith(sd)]; own = np.zeros(W.shape[1], bool); own[a] = True; W[:, ix['lowerarm01.' + sd]] += W[:, h].sum(1); W[:, h] = 0; lost = W[:, ~own].sum(1); W[:, ~own] = 0; W[:, ix['upperarm01.' + sd]] += lost; p.W = W / W.sum(1, keepdims=True)

def drape(T, fine=False):
    B = T.B; body = Collider(); body.add(B.v, T.bt, 60000); C = body; info = []; sheets = [p for p in T.parts if p.name in SHEETS and len(p.v) > 500]; moved = []; under = False
    for p in sheets:
        if p.name in ('shirt', 'dress') and len(p.v) < 9000: p.v, p.f, p.W, t, nl, ik = subdiv(p.v, p.f, p.W, 1, (p.tone, p.nail, p.ink)); p.tone, p.nail, p.ink = t.ravel(), nl.ravel(), ik.ravel()
        if p.name in ('vest', 'coat', 'skirt') and not under: under = True; rest_on(T, ('belt', 'sash') if p.name != 'skirt' else (), moved, C)
        x = simulate(T, p, C, dict(sweater=.006, shirt=.004, dress=.004, trousers=.005).get(p.name, .0055))
        if getattr(p, 'tuck', None): w = sstep(p.tuck + .035, p.tuck, p.v[:, 1])[:, None]; x = x * (1 - w) + (p.v - vnormals(p.v, p.f) * .004) * w  # what goes into a skirt lies flat
        if getattr(p, 'cut', None): h = T.J('root')[1]; w = sstep(h - .06, h + .02, p.v[:, 1])[:, None]; x = x * (1 - w) + p.v * w  # and the band of the skirt lies flat on it
        if p.name == 'sleeve' and any(q.name == 'coat' for q in T.parts):  # the cap of the sleeve goes into the shoulder and stays round there, instead of lying on the coat
            sd = 'L' if p.v[:, 0].mean() > 0 else 'R'; s_, e_ = T.J('upperarm01.' + sd), T.J('lowerarm01.' + sd); a = norm(e_ - s_); t = (p.v - s_) @ a; o = p.v - s_ - t[:, None] * a; inner = np.clip(-o[:, 0] * (1 if sd == 'L' else -1) / (np.linalg.norm(o, axis=1) + 1e-6), -1, 1); end = (.050 + .095 * sstep(-.3, .6, inner)) * T.kh; w = sstep(end + .075 * T.kh, end - .015 * T.kh, t)[:, None]; k = T.kh; v = p.v.copy()
            ro = np.linalg.norm(o, axis=1); lim = (.060 + .32 * np.maximum(t / k, 0) + .02 * np.clip(-inner, 0, 1)) * k; o = o * np.minimum(1, lim / np.maximum(ro, 1e-6))[:, None]; q = o + t[:, None] * a; far = np.linalg.norm(q, axis=1); q = np.where((t < 0)[:, None], q * np.minimum(1, .060 * k / np.maximum(far, 1e-6))[:, None], q); x = x * (1 - w) + (s_ + q) * w; A = adjacency(len(x), p.f); y = (sstep(.0, .04 * k, t) * sstep(.17 * k, .11 * k, t))[:, None] * .5
            for _ in range(12): x = x + (A @ x - x) * y
            # behind the joint it is a ball, which looks the same however the arm turns
        moved.append((p, p.v.copy(), x - p.v)); info.append((p.name, round(float(np.linalg.norm(x - p.v, axis=1).mean()) * 1000, 1))); p.v = x
        C.add(p.v, p.f, 26000)
    # trimmings follow the cloth they are sewn to
    trees = [cKDTree(v) for _, v, _ in moved]; hard = ('skin', 'hair', 'brow', 'lash', 'whisker', 'felt', 'fur', 'glove', 'sole', 'metal', 'mouth')
    for p in T.parts:
        if any(p is q for q, _, _ in moved) or p.name in ('belt', 'sash') or (p.mat in hard and p.name != 'buckle') or p.group == 'boots' or not moved: continue
        sel = [k for k, (q, _, _) in enumerate(moved) if q.group == p.group] or range(len(moved)); d = [np.median(trees[k].query(p.v)[0]) for k in sel]; k = list(sel)[int(np.argmin(d))]
        if min(d) > .05: continue
        dist, i = trees[k].query(p.v, k=2 if p.name in ('hem', 'edgeL', 'edgeR') else 6); w = 1 / (dist + .002) ** 2; w /= w.sum(1, keepdims=True); mv = (moved[k][2][i] * w[..., None]).sum(1); p.v = p.v + (mv.mean(0) + ([0, 0, .0035] if p.group == 'base' else 0) if p.name in ('button', 'hole') else mv)
    rest_on(T, ('scarf', 'stole', 'fringe'), moved)
    waistline(T, moved)
    if not under or any(p.name == 'skirt' for p in sheets): rest_on(T, ('sash', 'belt'), [m for m in moved if m[0].name in ('dress', 'skirt', 'trousers', 'shirt', 'sweater')])
    body_ = [m for m in moved if m[0].name != 'sleeve']; rest_on(T, ('coatcollar',), body_); rest_on(T, ('lapel',), body_); laps = [p for p in T.parts if p.name == 'lapel']
    for p in T.parts:
        if p.name == 'lapelE' and laps: q = np.concatenate([a.v0 for a in laps]); dv = np.concatenate([a.v - a.v0 for a in laps]); i = cKDTree(q).query(p.v)[1]; p.v = p.v + dv[i]
    # folds: shade the valleys, lift the ridges
    for p, _, _ in moved:
        if fine or p.name in ('coat', 'sleeve', 'vest', 'skirt', 'sweater', 'trousers'):
            if len(p.v) < 12000: p.v, p.f, p.W, t, nl, ik = subdiv(p.v, p.f, p.W, 1, (p.tone, p.nail, p.ink)); p.tone, p.nail, p.ink = t.ravel(), nl.ravel(), ik.ravel()
        A = adjacency(len(p.v), p.f); vn = vnormals(p.v, p.f); s_ = p.v
        for _ in range(6): s_ = A @ s_
        h = ((s_ - p.v) * vn).sum(1); q = np.percentile(np.abs(h), 92) + 1e-6; p.tone = p.tone * (1 - np.clip(h / q, -1, 1) * .20)
    armhole(T)
    return info

LAYER = dict(skin=0, shirt=1, sweater=1, dress=1, glove=0, trousers=1, tie=1.5, vest=2, coat=3, trim=3, satin=3, scarf=4, fur=4)
def hide(T, open_side=False):
    """Delete what other cloth covers completely; note how covered the rest is (p.cover).
    open_side: keep what is under the left front of the coat, because that side can be opened."""
    def lay(p): return 1.6 if p.name in ('belt', 'sash', 'buckle') else 3 if p.group == 'coat' and p.mat not in ('vest', 'dress', 'skirt', 'fur') else 2 if p.name == 'skirt' else .5 if p.group == 'boots' else LAYER.get(p.mat, 1.2)
    k = np.arange(9) * 2.4; cone = np.r_[[[0, 0, 1.]], np.c_[np.cos(k) * .62, np.sin(k) * .62, np.full(9, .785)]]; gone = 0
    if any(p.name == 'coat' for p in T.parts):
        for p in T.parts:
            if p.name in ('sash', 'belt') or p.mat == 'vest' and p.name not in ('button', 'hole'): p.front = True
    for p in T.parts:
        if getattr(p, 'front', False):
            keep = (p.v[p.f][:, :, 2] > T.zc(T.Y(1.0)) - .045).any(1); u, i = np.unique(p.f[keep], return_inverse=True); p.f = i.reshape(-1, 3)
            for k in ('v', 'W', 'tone', 'nail', 'ink', 'shut', 'shutn'):
                if hasattr(p, k): setattr(p, k, getattr(p, k)[u])
    for p in T.parts: p.cover = np.zeros(len(p.v))
    for p in T.parts:
        L = lay(p)
        if p.name in ('head', 'haircap', 'hair', 'hole', 'button', 'brow', 'lash', 'whisker') and p.name != 'head': continue
        if p.name == 'coat': outer = [q for q in T.parts if q.name == 'sleeve']  # nothing of the armhole may show through the sleeve
        else: outer = [q for q in T.parts if q is not p and lay(q) > L and len(q.v) > 60 and q.name not in ('hair', 'haircap', 'buckle') and q.name not in ('halfbelt',)]
        if not outer: continue
        o, F = 0, []
        for q in outer: F.append(q.f + o); o += len(q.v)
        m = trimesh.Trimesh(np.concatenate([q.v for q in outer]), np.concatenate(F), process=False); n = vnormals(p.v, p.f); t = norm(np.cross(n, np.where(np.abs(n[:, 1:2]) < .9, [[0, 1, 0]], [[1, 0, 0]]))); b = np.cross(n, t); c = np.zeros(len(p.v))
        for q in cone:
            D = t * q[0] + n * q[1 + 1] + b * q[1]; O = p.v - n * .010; loc, ri, _ = m.ray.intersects_location(O, D, multiple_hits=False); h = np.zeros(len(p.v)); h[ri] = np.linalg.norm(loc - O[ri], axis=1) < .11; c += h
        c /= len(cone); A = adjacency(len(p.v), p.f); full = (c > .95).astype(float); r = max(2, int(round((.055 if p.name == 'coat' else .022) / (np.linalg.norm(p.v[p.f[:, 0]] - p.v[p.f[:, 1]], axis=1).mean() + 1e-6)))); e = full
        for _ in range(r): e = np.minimum(e, (A @ (e > .5) > .999).astype(float))
        s_ = c
        for _ in range(3): s_ = A @ s_
        p.cover = np.minimum(c, s_).clip(0, 1); keep = ~(e[p.f] > .5).all(1) | (p.group == 'coat' and p.name not in ('vest', 'skirt')); gone += (~keep).sum()
        if open_side and p.name in ('sweater', 'trousers', 'belt', 'sash', 'buckle', 'shirt', 'skirt', 'vest', 'dress', 'tie'): keep |= (p.v[p.f][:, :, 0] > -.03).all(1)
        if p.name == 'skirt' and p.mat != 'vest':  # sitting down, the lap comes out from under a jacket
            hem = [q.v[:, 1].min() for q in T.parts if q.name == 'coat' and q.mat != 'vest']; keep |= (p.v[p.f][:, :, 1] < (hem[0] if hem else 0) + .10 * T.kh).all(1)
        if p.mat == 'skin' and hasattr(T, 'shins'): keep |= (p.v[p.f][:, :, 1] < T.shins).all(1)  # a long step shows them
        if not keep.all() and keep.any():
            u, inv = np.unique(p.f[keep], return_inverse=True); p.f = inv.reshape(-1, 3); p.v, p.W, p.tone, p.nail, p.ink, p.cover = p.v[u], p.W[u], p.tone[u], p.nail[u], p.ink[u], p.cover[u]
            if p.morph is not None: p.morph = p.morph[u]
            if hasattr(p, 'shut'): p.shut, p.shutn = p.shut[u], p.shutn[u]
    return int(gone)
