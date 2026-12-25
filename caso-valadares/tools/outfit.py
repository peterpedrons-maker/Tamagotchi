"""Clothes, boots, scarf and hair, cut around the posed body. Every part returns verts, tris and bone weights."""
import numpy as np, trimesh
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter, gaussian_filter1d
from skimage.measure import marching_cubes
from body import tris

rng = np.random.default_rng(7)
norm = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-9)
sstep = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))

class Part:
    def __init__(s, name, mat, v, f, W, tone=None, ink=None, group='base'):
        s.name, s.mat, s.v, s.f, s.W, s.group = name, mat, np.asarray(v, float), np.asarray(f, int), W, group
        s.tone = np.ones(len(v)) if tone is None else np.broadcast_to(tone, len(v)).astype(float).copy()
        s.nail = np.zeros(len(v)); s.morph = None; s.ink = np.zeros(len(v)) if ink is None else np.broadcast_to(ink, len(v)).astype(float).copy()

def grid_f(nu, nv, wrap=False, flip=False):
    f = []
    for j in range(nv - 1):
        for i in range(nu if wrap else nu - 1):
            a, b = j * nu + i, j * nu + (i + 1) % nu; c, d = a + nu, b + nu
            f += [[a, b, d], [a, d, c]] if not flip else [[a, d, b], [a, c, d]]
    return np.array(f)

def adjacency(n, f):
    from scipy.sparse import coo_matrix, diags
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]])
    A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)).tocsr(); A.data[:] = 1
    return diags(1 / np.maximum(A.sum(1).A1, 1)) @ A

def compact(v, f, *attrs):
    u, inv = np.unique(f, return_inverse=True); return (v[u], inv.reshape(-1, 3), *[a[u] for a in attrs])

def vnormals(v, f):
    n = np.zeros_like(v); c = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    for k in range(3): np.add.at(n, f[:, k], c)
    return norm(n)

def orient(v, f, ref):
    f = np.asarray(f)
    """Flip the winding when normals point against the reference directions."""
    return f[:, ::-1] if (vnormals(np.asarray(v), f) * ref).sum() < 0 else f

def subdiv(v, f, W, times=1, extra=()):
    ex = [e.reshape(len(v), -1) for e in extra]
    for _ in range(times):
        e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1); u, inv = np.unique(e, axis=0, return_inverse=True); inv = inv.reshape(-1); m = len(f); n = len(v)
        # loop subdivision positions
        opp = np.concatenate([f[:, 2], f[:, 0], f[:, 1]]); so = np.zeros((len(u), 3)); cnt = np.zeros(len(u)); np.add.at(so, inv, v[opp]); np.add.at(cnt, inv, 1)
        mid = (v[u[:, 0]] + v[u[:, 1]]) / 2; inner = cnt == 2; ev = mid.copy(); ev[inner] = .75 * mid[inner] + .125 * so[inner]
        be = u[cnt == 1]; isb = np.zeros(n, bool); isb[be.ravel()] = True
        A = adjacency(n, f); nb = np.asarray((A > 0).sum(1)).ravel(); nv = v.copy(); beta = np.where(nb == 3, 3 / 16, 3 / (8 * np.maximum(nb, 1))) * nb; av = A @ v
        nv = v * (1 - beta[:, None]) + av * beta[:, None]
        bs = np.zeros((n, 3)); bc = np.zeros(n); np.add.at(bs, be[:, 0], v[be[:, 1]]); np.add.at(bs, be[:, 1], v[be[:, 0]]); np.add.at(bc, be.ravel(), 1)
        nv[isb] = v[isb] * .75 + bs[isb] / np.maximum(bc[isb], 1)[:, None] * .25
        nw = (W[u[:, 0]] + W[u[:, 1]]) / 2; ex = [np.concatenate([x, (x[u[:, 0]] + x[u[:, 1]]) / 2]) for x in ex]
        v = np.concatenate([nv, ev]); W = np.concatenate([W, nw]); a, b, c = inv[:m] + n, inv[m:2 * m] + n, inv[2 * m:] + n
        f = np.concatenate([np.c_[f[:, 0], a, c], np.c_[f[:, 1], b, a], np.c_[f[:, 2], c, b], np.c_[a, b, c]])
    return (v, f, W, *ex)

IRIS = [0, .068, .459, .827, .84, 1.059, 1.21, 1.265, 1.355, 1.463, 1.498]
MARKS = ['foot.L', 'lowerleg01.L', 'upperleg01.L', 'root', 'spine02', 'spine01', 'upperarm01.L', 'neck01', 'head', 'eye.L']
def soft_chest(B, tri, J):
    """Clothes hang over the chest as one plain surface: the front of the torso becomes a simple rounded barrel."""
    v = B.v; top = J('upperarm01.L')[1] - .015; lo = top - .34; arm = B.W[:, [i for i, b in enumerate(B.order) if b.startswith(('upperarm', 'lowerarm', 'wrist', 'metacarpal', 'finger'))]].sum(1); torso = arm < .12
    f = tri[torso[tri].all(1)]; m = trimesh.Trimesh(v, f, process=False); ys = np.linspace(lo - .04, top + .04, 36); a = np.linspace(-np.pi, np.pi, 72, endpoint=False); used = np.zeros(len(v), bool); used[f.ravel()] = True
    zc = np.array([np.mean([q.min(), q.max()]) for q in (v[used & (np.abs(v[:, 1] - y) < .02), 2] for y in ys)]); zc = gaussian_filter1d(zc, 4, mode='nearest'); C = np.cos(np.arange(3)[None] * a[:, None]); R = np.zeros((len(ys), 72))
    for n, y in enumerate(ys):
        O = np.tile([0, y, zc[n]], (72, 1)); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; loc, ri, _ = m.ray.intersects_location(O, D, multiple_hits=False); r = np.full(72, np.nan); r[ri] = np.linalg.norm(loc - O[ri], axis=1); ok = np.isfinite(r) & (np.cos(a) > -.5); k = np.linalg.lstsq(np.c_[C[ok]], r[ok], rcond=None)[0]; R[n] = C @ k
    R = gaussian_filter1d(R, 4.5, axis=0, mode='nearest') - .002; from scipy.interpolate import RegularGridInterpolator; I = RegularGridInterpolator((ys, np.r_[a, np.pi]), np.c_[R, R[:, 0]], bounds_error=False, fill_value=None)
    z0 = np.interp(v[:, 1], ys, zc); th = np.arctan2(v[:, 0], v[:, 2] - z0); w = sstep(-.10, .25, np.cos(th)) * sstep(lo - .02, lo + .05, v[:, 1]) * sstep(top + .02, top - .04, v[:, 1]) * used * sstep(.12, .02, arm); r = I(np.c_[v[:, 1].clip(ys[0], ys[-1]), th]); t = np.c_[np.sin(th) * r, v[:, 1], z0 + np.cos(th) * r]; z = v * (1 - w[:, None]) + t * w[:, None]; A = adjacency(len(v), tri); w2 = (np.maximum.reduce([w, A @ w]) * used)[:, None]
    for _ in range(12): z = z + (A @ z - z) * w2 * (4 * w * (1 - w))[:, None] * .6
    B.v = z

NODES = 10 # points along each lock of hair
class Tailor:
    def __init__(s, B, spec=None):
        s.spec = spec or {}; s.lo = s.spec.get('lowres', False); s.marks = [0] + [B.head[B.idx[m]][1] for m in MARKS]; s.kh = s.marks[-1] / IRIS[-1]; s.Y = lambda y: np.interp(y, IRIS, s.marks) + np.maximum(np.asarray(y, float) - IRIS[-1], 0) * s.kh
        s.unY = lambda y: np.interp(y, s.marks, IRIS); s.B = B; s.bt = tris([f for f, g in zip(B.faces, B.groups) if g == 'body']); s.nb = len(B.order); soft_chest(B, s.bt, s.J)
        s.bones = [(b, B.parent[i], B.head[i]) for i, b in enumerate(B.order)]   # extended with cloth bones
        s.parts = []; s.chains = []; s.hairBones = []
        o = np.array(B.order); s.names = o
        pick = lambda pred: B.W[:, [i for i, b in enumerate(o) if pred(b)]].sum(1)
        base = lambda b: b.split('.')[0]
        s.wHand = pick(lambda b: base(b).startswith(('wrist', 'finger', 'metacarpal'))); s.wFore = pick(lambda b: base(b).startswith('lowerarm')); s.wUp = pick(lambda b: base(b).startswith('upperarm'))
        s.wSh = pick(lambda b: base(b).startswith(('shoulder', 'clavicle'))); s.wLeg = pick(lambda b: base(b).startswith(('upperleg', 'lowerleg'))); s.wFoot = pick(lambda b: base(b).startswith(('foot', 'toe')))
        s.wHead = pick(lambda b: base(b).startswith(('head', 'jaw', 'neck', 'eye', 'orbic'))); s.wTorso = pick(lambda b: base(b).startswith(('spine', 'root', 'pelvis')))
        s.used = np.unique(s.bt); s.tree = cKDTree(B.v[s.used])
        s.N = np.zeros_like(B.v); s.N = vnormals(B.v, s.bt)
    J = lambda s, b: s.B.head[s.B.idx[b]]
    def pad(s, W): return np.c_[W, np.zeros((len(W), len(s.bones) - W.shape[1]))] if W.shape[1] < len(s.bones) else W
    def weights(s, p, mask=None, k=6):
        ids = s.used if mask is None else s.used[mask[s.used]]
        d, i = cKDTree(s.B.v[ids]).query(p, k=k); w = 1 / (d + .004) ** 2; w /= w.sum(1, keepdims=True); return np.einsum('pk,pkb->pb', w, s.B.W[ids[i]])
    def add(s, *a, **k): p = Part(*a, **k); s.parts.append(p); return p
    def bone(s, name, parent, head): s.bones.append((name, parent, np.array(head))); return len(s.bones) - 1

    # ---- skin that stays visible ----
    def skin(s, legs=None, neck=None, forearm=.10):
        """legs: show skin below this height; neck: show skin above this height."""
        B = s.B; y = B.v[:, 1]; dw = np.minimum(np.linalg.norm(B.v - s.J('wrist.L'), axis=1), np.linalg.norm(B.v - s.J('wrist.R'), axis=1)); nk = s.J('neck01')[1] - .03 if neck is None else neck
        up = (s.wHead > .4) & (y > nk); chest = (neck is not None) & (y > nk) & (s.wTorso + s.wSh + s.wHead > .5) & (s.wUp < .3)
        vis = up | chest | (s.wHand > .02) | (s.wFore + s.wUp * (forearm > .3) > .3) & (dw < forearm) | ((y < legs) & (s.wLeg + s.wFoot > .5) if legs else False)
        f = s.bt[vis[s.bt].all(1)]; A = adjacency(B.n, s.bt); lap = A @ B.v - B.v; cavity = np.clip((lap * s.N).sum(1) / .004, -1, 1)
        s.hands = 'skin' if not s.spec.get('gloves') else 'glove'
        for nm, sel, mat in (('head', s.wHead > .4, 'skin'), ('chest', (s.wHead <= .4) & (s.wHand <= .02) & (y > s.J('root')[1] + .2) & (s.wFore < .3), 'skin'), ('hands', (s.wHand + s.wFore > .02) | (s.wUp > .5), s.hands), ('feet', s.wLeg + s.wFoot > .5, s.spec.get('legmat', 'skin'))):
            ff = f[sel[f].all(1)] if nm != 'chest' else f[~(up[f].all(1) & (s.wHead > .4)[f].all(1)) & ((s.wHand + s.wFore)[f] < .02).all(1) & (y[f] > s.J('root')[1] + .2).all(1)]
            if not len(ff): continue
            hd = nm == 'head'; v, ff, W, lp, cv, mo = compact(B.v, ff, B.W, B.lips, cavity, B.morphs.reshape(B.n, -1)); times = 1 if hd or nm == 'chest' or (nm == 'hands' and not s.lo) else 0
            if times: v, ff, W, lp, cv, mo = subdiv(v, ff, W, times, (lp, cv, mo))
            lp, cv = lp.ravel(), cv.ravel()
            if hd:  # the rim of the lower lip that a smile brings to light is lip as well, all the way to the corners
                stay = mo.reshape(len(v), -1, 3)[:, B.morphNames.index('open'), 1] > -.006; q = v[(lp > .34) & stay]; qh = np.abs(q[:, 0]).max(); e = np.linspace(0, qh, 21); edge = np.array([np.percentile(q[np.abs(np.abs(q[:, 0]) - x) < .0025, 1], 4) for x in e]); ax = np.abs(v[:, 0]); y0 = np.interp(ax, e, edge)
                lp = np.maximum(lp, .62 * sstep(1.03, .97, ax / qh) * sstep(y0 - .0034, y0 - .0018, v[:, 1]) * (v[:, 1] < y0 + .001) * (v[:, 2] > q[:, 2].min() - .014))
            tone = 1 - .06 * sstep(.25, .7, lp) - .30 * np.clip(cv, 0, 1); p = s.add(nm, mat, v, ff, W, tone=tone)
            if hd:  # the skin that folds in behind the lips is in the dark
                q = v[lp > .3]; inside = sstep(.15, -.25, vnormals(v, ff)[:, 2]) * (cKDTree(q).query(v)[0] < .018) * (np.abs(v[:, 0]) < np.abs(q[:, 0]).max() * 1.04) * (v[:, 2] > q[:, 2].min() - .012); p.tone = tone * (1 - .78 * inside) * (1 - .42 * np.exp(-((np.abs(v[:, 0]) - qh * .99) / .0042) ** 2 - ((v[:, 1] - edge[-1]) / .0026) ** 2) * (v[:, 2] > q[:, 2].min() - .012))
            if hd: p.morph = mo.reshape(len(v), -1, 3); p.nail = sstep(.34, .68, lp)  # on the head this channel marks the lips
            elif nm == 'hands' and mat == 'skin': p.nail = s.nails(v, vnormals(v, ff))

    def nails(s, v, n):
        """0..1 field, .5 on the rim of each finger and toe nail."""
        B = s.B; out = np.zeros(len(v)); t = lambda b: B.tail[B.idx[b]]; h = s.J
        for side in 'LR':
            for kind, i in [('finger', i) for i in range(1, 6)] + [('toe', i) for i in range(1, 6)]:
                last = max(k for k in (1, 2, 3) if f'{kind}{i}-{k}.{side}' in B.idx); b = f'{kind}{i}-{last}.{side}'; a, e = h(b), t(b); d = norm(e - a); L = np.linalg.norm(e - a); near = np.linalg.norm(v - (a + e) / 2, axis=1) < (L * 1.1 + .006 if kind == 'finger' else L * .5 + .016)
                near &= np.abs((v - a) @ norm(np.cross(d, [0, 1, .01]))) < (.012 if kind == 'finger' else .0115 if i == 1 else .0058)
                if kind == 'toe': up = np.array([0, 1, 0.])
                elif i == 1: up = norm(h(f'finger1-2.{side}') - h(f'finger3-1.{side}')) * [1, 0, 1]
                else: up = norm(h(f'{kind}{i}-1.{side}') - a) - 0 * d; up = d * 0 + -(d - norm(h(f'{kind}{i}-2.{side}') - h(f'{kind}{i}-1.{side}')))
                up = norm(up - d * (up @ d)); sd = np.cross(d, up); q = v[near] - a; tip = (q @ d).max() if near.any() else L; al, sx = q @ d, q @ sd; mid = np.median(sx); half = {1: .0058}.get(i, .0043) if kind == 'finger' else {1: .0066}.get(i, .0036); ln = (.0062 if kind == 'finger' else .0052) * (1.2 if i == 1 else 1) * (.75 if kind == 'toe' and i > 1 else 1)
                r = ((np.abs(sx - mid) / half) ** 3 + (np.abs(al - (tip - ln * 1.02)) / ln) ** 3) ** (1 / 3); f = np.clip(1 - r * .5, 0, 1) * sstep(.05, .35, n[near] @ up); out[near] = np.maximum(out[near], f)
        return out

    # ---- body-following garments ----
    def shell(s, mask, offset, smooth, sub=1):
        B = s.B; f = s.bt[mask[s.bt].all(1)]; v, f, W, N = compact(B.v, f, B.W, s.N); A = adjacency(len(v), f)
        o = offset(v) if callable(offset) else offset; p = v + N * np.reshape(o, (-1, 1) if np.ndim(o) else ())
        for _ in range(smooth): p = p + .55 * (A @ p - p)
        n2 = vnormals(p, f); pen = ((v - p) * n2).sum(1); p += n2 * np.clip(pen + .004, 0, .03)[:, None]
        return subdiv(p, f, W, sub)

    def sweater(s, mat='sweater', sleeves=True, low=-.004, offset=.010, smooth=26, neck=True, top=None):
        y = s.B.v[:, 1]; hip = s.J('root')[1] + low; m = (s.wHand < .93) & (y > hip) & (s.wFoot < .01) & (y < (s.J('neck02')[1] + .03 if top is None else top)) & ((s.wTorso + s.wSh + s.wUp + s.wFore + s.wHead) > .5)
        if not sleeves: m &= (s.wFore < .02)
        yb = s.Y(1.14); v, f, W = s.shell(m, lambda v: offset + .006 * np.exp(-((v[:, 1] - yb) / .07) ** 2), smooth, 0 if s.lo and mat == 'shirt' else 1); n = vnormals(v, f)
        el = np.minimum(np.linalg.norm(v - s.J('lowerarm01.L'), axis=1), np.linalg.norm(v - s.J('lowerarm01.R'), axis=1)); amp = .0035 * np.exp(-(el / .07) ** 2)
        v = v + n * (amp * np.sin(v[:, 1] * 130 + v[:, 2] * 40))[:, None]; s.add(mat, mat, v, f, W)
        if neck:
            c = lambda t: s.J('neck01') * (1 - t) + s.J('neck03') * t; nu = 48; prof = [(.052, .15), (.0545, .5), (.056, .85), (.0585, .92), (.062, .85), (.064, .55), (.063, .3)]
            a = np.linspace(0, 2 * np.pi, nu, endpoint=False); V = np.concatenate([c(t) + np.c_[np.sin(a) * r, np.zeros(nu), np.cos(a) * r * 1.08 + .004] for r, t in prof]); s.add('turtleneck', mat, V, orient(V, grid_f(nu, len(prof), True), np.r_[(V - V.mean(0))[:nu * 5] * [1, 0, 1], np.zeros((nu * 2, 3))]), s.weights(V, s.wHead > .5))

    def trousers(s, long=False, belt=True):
        B = s.B; y = B.v[:, 1]; k = s.kh; m = (s.wLeg + s.wTorso > .5) & (y > (.05 if long else s.Y(.215))) & (y < s.J('root')[1] + .105 * k) & (s.wHand + s.wFore + s.wUp < .01)
        v, f, W = s.shell(m, .007, 8, 1 if s.lo else 2)
        for side, sg in (('L', 1), ('R', -1)):
            hipj, kn, an = s.J(f'upperleg01.{side}'), s.J(f'lowerleg01.{side}'), s.J(f'foot.{side}'); sel = (v[:, 0] * sg > -.002) & (v[:, 1] < hipj[1] - .03 * k)
            p = v[sel]; t = p[:, 1]; ax = np.where((t > kn[1])[:, None], kn + (hipj - kn) * ((t - kn[1]) / (hipj[1] - kn[1]))[:, None], an + (kn - an) * ((t - an[1]) / (kn[1] - an[1]))[:, None]); u = s.unY(t)
            d = (p - ax) * [1, 0, 1]; r = np.linalg.norm(d, axis=1); R = k * (np.interp(u, [.06, .12, .30, .47, .58, .70, .80], [.088, .084, .080, .080, .084, .088, .065]) if long else np.interp(u, [.22, .262, .30, .38, .47, .58, .70, .80], [.052, .057, .073, .074, .072, .076, .077, .06])); a = np.arctan2(d[:, 0], d[:, 2])
            blend = sstep(0, .06, hipj[1] - .03 * k - t); r2 = r + blend * (np.maximum(r + (.010 if long else .004), R) - r); back = .5 - .5 * np.cos(a)
            fold = (.0022 if long else .0045) * np.exp(-((u - .47) / .06) ** 2) * np.sin(u * 135 + 2.6 * np.cos(a)) * back + .0035 * np.exp(-((u - .73) / .06) ** 2) * np.sin(u * 80 - 4 * np.sin(a) * sg)
            fold += (.005 * np.exp(-((u - .11) / .035) ** 2) * np.sin(u * 150 + 2 * np.cos(a)) + .006 * np.exp(-(a / .16) ** 2) * sstep(.80, .70, u)) if long else .0060 * np.exp(-((u - .325) / .045) ** 2) * np.sin(u * 150 + 2.2 * np.sin(a * 2 + sg) + 1.2 * np.cos(a))
            q = ax + d / r[:, None] * (r2 + blend * fold)[:, None]
            if long: q[:, 1] = np.where(t < .20, .20 - (.20 - t) * (.20 - .028) / (.20 - max(t.min(), .05)), t); q[:, 2] += .012 * sstep(.12, .03, q[:, 1])
            v[sel] = q
        s.add('trousers', 'trousers', v, f, W)
        if not belt: return
        nu = 90; a = np.linspace(0, 2 * np.pi, nu, endpoint=False); yb = s.J('root')[1] + .068 * k; m = s.torso_mesh(); o = np.tile([0, yb, s.zc(yb)], (nu, 1)); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; r = s.cast(m, o, D); r = gaussian_filter1d(r, 2, mode='wrap') + .013
        prof = [(-.004, -.016), (.003, -.016), (.003, .016), (-.004, .016)]; V = np.concatenate([o + D * (r + dr)[:, None] + [0, dy, 0] for dr, dy in prof]); W = s.weights(V, s.wTorso > .5); s.add('belt', 'leather', V, orient(V, grid_f(nu, 4, True), np.tile(D, (4, 1))), W)
        z = r[0] + .004 + s.zc(yb); P = [(-.022, -.021), (.022, -.021), (.022, .021), (-.022, .021), (-.022, -.021)]; s.tube('buckle', 'metal', [[x, yb + y2, z] for x, y2 in P], .0028, W[0], 6)

    def tube(s, name, mat, path, r, w, k=6, group='base', tone=1., closed=False, squash=None):
        P = np.array(path, float); n = len(P); T = norm(np.gradient(P, axis=0)); up = np.array([0, 1, 0.]) if abs(T[0, 1]) < .9 else np.array([1., 0, 0]); r = np.broadcast_to(r, n); V = []; a = np.linspace(0, 2 * np.pi, k, endpoint=False); nn = np.cross(T[0], up); nn /= np.linalg.norm(nn)
        for i in range(n):
            nn = nn - T[i] * (nn @ T[i]); nn /= np.linalg.norm(nn); bn = np.cross(T[i], nn); q = 1 if squash is None else squash; V.append(P[i] + r[i] * (np.cos(a)[:, None] * nn + q * np.sin(a)[:, None] * bn))
        V = np.concatenate(V); W = np.repeat(np.atleast_2d(w), len(V) if np.ndim(w) == 1 else k, 0); return s.add(name, mat, V, orient(V, grid_f(k, n, True), V - np.repeat(P, k, 0)), W, group=group, tone=tone)

    # ---- coat: a surface sampled in polar rows around the torso ----
    def zc(s, y):
        if not hasattr(s, '_zc'):
            tv = s.B.v[(s.wTorso + s.wSh > .5)]; ys, zs = [.3], [.03]
            for yy in np.linspace(s.J('root')[1] - .02, s.J('upperarm01.L')[1] - .03, 9): q = tv[(np.abs(tv[:, 1] - yy) < .025) & (np.abs(tv[:, 0]) < .07)]; ys.append(yy); zs.append((q[:, 2].min() + q[:, 2].max()) / 2 if len(q) > 3 else zs[-1])
            s._zc = (ys, gaussian_filter1d(zs, 1, mode='nearest'))
        return np.interp(y, *s._zc)
    def torso_mesh(s):
        if not hasattr(s, '_tm'):
            m = (s.wTorso + s.wSh + s.wHead * (s.B.v[:, 1] < s.J('neck01')[1] + .05) > .3) | ((s.wLeg > .3) & (s.B.v[:, 1] > s.Y(.6))); s._tm = trimesh.Trimesh(s.B.v, s.bt[m[s.bt].all(1)], process=False)
        return s._tm
    def cast(s, m, o, D):
        loc, ri, _ = m.ray.intersects_location(o, D, multiple_hits=True); r = np.full(len(o), np.nan); d = ((loc - o[ri]) * D[ri]).sum(1)
        for i, x in zip(ri, d):
            if np.isnan(r[i]) or x > r[i]: r[i] = x
        bad = np.isnan(r)
        if bad.any() and (~bad).any(): ix = np.arange(len(r)); r[bad] = np.interp(ix[bad], ix[~bad], r[~bad], period=len(r))
        return r

    def surface(s, hem, ease=.024, flare=.046, fold=1., chains=True, neck=True, waist=None, lift=.030, slim=.93, straight=0.):
        """Polar cloth surface around the torso: a skirt below the hips and, for coats, rows up to the neck."""
        NT, k = 120, s.kh; hip, yc = max(s.J('root')[1] + .03 * k, hem + .045 * k), s.J('upperarm01.L')[1] - .10 * k; m = s.torso_mesh(); th = np.linspace(-np.pi, np.pi, NT, endpoint=False); nh = 26 if chains else max(6, int((hip - hem) / .014)); top = yc if neck else waist
        ys = np.concatenate([np.linspace(hem, hip, nh, endpoint=False), np.linspace(hip, top, 26, endpoint=False)]); el = np.radians(np.linspace(0, 74, 26)) if neck else []; O = []; D = []
        for y in ys: O.append(np.tile([0, y, s.zc(y)], (NT, 1))); D.append(np.c_[np.sin(th), 0 * th, np.cos(th)])
        for e in el: O.append(np.tile([0, yc, s.zc(yc)], (NT, 1))); D.append(np.c_[np.sin(th) * np.cos(e), np.full(NT, np.sin(e)), np.cos(th) * np.cos(e)])
        O, D = np.array(O), np.array(D); R = np.zeros(O.shape[:2])
        for j in range(nh, len(O)): R[j] = s.cast(m, O[j], D[j])
        R[nh:] = gaussian_filter(R[nh:], (1.6, 2.2), mode=('nearest', 'wrap')); R[nh:] += ease; w0 = R[nh].copy(); top_ = R[min(nh + 26, len(R) - 1)].copy()
        if slim:
            for j in range(nh, min(nh + 26, len(R))): t = (j - nh) / 26; R[j] = np.maximum(R[j], (w0 * (1 - t) + top_ * t) * slim)
        R[nh:] = gaussian_filter(R[nh:], (1.4, 1.2), mode=('nearest', 'wrap')); w0 = R[nh]; long = min(1., (hip - hem) / .3)
        for j in range(nh):
            t = 1 - j / nh; wave = np.sin(th * 6 + .6) * .6 + np.sin(th * 11 + 2 + t) * .4; R[j] = w0 + (lift * sstep(0, .22, t) + flare * t + .010 * t * t) * long + (.004 + .014 * t) * t * wave * fold * long
        if straight:  # the back hangs from the shoulder blades in one clean line: only as far out as the body needs, never a shelf over the hips
            wb = sstep(.30, -.45, np.cos(th)) * straight; Y_ = O[:, 0, 1]; top_j = min(nh + 26, len(O)); need = np.zeros((top_j, NT)); need[nh:] = R[nh:top_j]
            for j in range(nh):
                if Y_[j] > s.Y(.70): need[j] = s.cast(m, O[j], D[j]) + .017
            need[:nh] = gaussian_filter1d(need[:nh], 2.5, axis=1, mode='wrap'); off = O[:top_j, 0, 2][:, None] * np.cos(th)[None]; need = np.where(need > 0, need + off, 0); need[0] = need[:nh + 4].max(0) + .014 * k; H = np.zeros_like(need)  # measured from one upright line, because the middle of the body wanders
            for i in range(NT):  # upper hull of the side view
                hull = []
                for q in zip(Y_[:top_j], need[:, i]):
                    while len(hull) > 1 and (hull[-1][0] - hull[-2][0]) * (q[1] - hull[-2][1]) - (hull[-1][1] - hull[-2][1]) * (q[0] - hull[-2][0]) >= 0: hull.pop()
                    hull.append(q)
                H[:, i] = np.interp(Y_[:top_j], *zip(*hull))
            H = gaussian_filter(H, (4.5, 2.5), mode=('nearest', 'wrap')); dip = .012 * k * np.exp(-((Y_[:top_j] - s.Y(1.02)) / (.09 * k)) ** 2)[:, None]; t_ = (1 - np.arange(top_j) / nh).clip(0, 1)[:, None]; H = H - dip + .010 * t_ * (np.sin(th * 5 + .4) * .7 + np.sin(th * 9 + 1.) * .3) * long; fade = sstep(top_j, top_j - 9, np.arange(top_j))[:, None]; R[:top_j] += (np.maximum(H - off, np.where(need > 0, need - off - .006, 0)) - R[:top_j]) * wb * fade; soft = gaussian_filter(R, (5, 3), mode=('nearest', 'wrap')); R += (soft - R) * wb * np.exp(-((np.arange(len(R)) - top_j) / 7.) ** 2)[:, None]
        S = O + D * R[..., None]; NR = len(O); s.cS, s.cth, s.nh, s.NR = S, th, nh, NR; A = np.linspace(-np.pi, np.pi, 12, endpoint=False) + np.pi / 12; lev = [nh, int(nh * .62), int(nh * .28), 0]; mine = []
        if chains:
            for a in A:
                i = int(round((a + np.pi) / (2 * np.pi) * NT)) % NT; par = 0; ch = []
                for L in lev[:3]: par = s.bone(f'coat{len(s.chains)}-{len(ch)}', par, S[L, i]); ch.append(par)
                c = dict(bones=ch, tip=S[lev[3], i].tolist(), kind='coat'); s.chains.append(c); mine.append(c)
        nB = len(s.bones); Wt = np.zeros((NR, NT, nB)); lowm = (s.wTorso + s.wSh + s.wUp * .6 > .45); bodyw = s.weights(S[nh:].reshape(-1, 3), lowm, 10).reshape(NR - nh, NT, -1)
        for q in range(bodyw.shape[2]):
            if bodyw[..., q].any(): bodyw[..., q] = gaussian_filter(bodyw[..., q], (2, 2), mode=('nearest', 'wrap'))
        bodyw /= bodyw.sum(2, keepdims=True); Wt[nh:, :, :bodyw.shape[2]] = bodyw
        if chains:
            for j in range(nh + 6):
                cw = np.zeros((NT, nB))
                for i in range(NT):
                    u = (th[i] - A[0]) / (2 * np.pi) * 12; k0 = int(np.floor(u)); fu = u - k0
                    if j >= lev[1]: jj, t = 0, sstep(lev[1] + 4, lev[1] - 3, j)
                    else: jj, t = 1, sstep(lev[2] + 4, lev[2] - 3, j)
                    for q, wu in ((k0 % 12, 1 - fu), ((k0 + 1) % 12, fu)): cw[i, mine[q]['bones'][jj]] += wu * (1 - t); cw[i, mine[q]['bones'][jj + 1]] += wu * t
                b = 1 - sstep(nh - 5, nh + 6, j); base = Wt[max(j, nh)]; Wt[j] = cw * b + base * (1 - b)
        else:
            L, R_ = s.B.idx['upperleg01.L'], s.B.idx['upperleg01.R']
            for j in range(nh):
                t = 1 - j / nh; q = .45 * t * sstep(.12, .5, np.abs(np.sin(th))); Wt[j] = Wt[nh] * (1 - q)[:, None]; Wt[j, :, L] += q * (np.sin(th) > 0); Wt[j, :, R_] += q * (np.sin(th) <= 0)
        s.cW = Wt; return S, D, R, Wt

    def skirt(s, hem, waist, mat='dress', flare=.12, fold=1.6, ease=.012, lift=.03, chains=True):
        S, D, R, W = s.surface(hem, ease, flare, fold, chains, False, waist, lift, 0); nR, nT = S.shape[:2]; f = grid_f(nT, nR, True); V = S.reshape(-1, 3); s.add('skirt', mat, V, orient(V, f, D.reshape(-1, 3)), W.reshape(nR * nT, -1), group='coat')
        In = S[:2] - D[:2] * .006; V = np.concatenate([S[0], In[0]]); s.add('hem', mat, V, orient(V, grid_f(nT, 2, True), np.tile([0, -1., 0], (2 * nT, 1))), np.concatenate([W[0]] * 2), tone=.7)

    def under(s, make):
        """What Iris wears below her coat (a skirt, a waistcoat) never opens with it, and the coat keeps its own measures."""
        keep = {k: getattr(s, k, None) for k in ('cS', 'cW', 'cth', 'nh', 'NR', 'NR2', 'edge', 'edgeR', 'pressed')}; shut = getattr(s, 'closed', False); s.closed = False; n = len(s.parts); make(); new = s.parts[n:]; del s.parts[n:]; s.closed = shut
        if keep['cS'] is not None: [setattr(s, k, v) for k, v in keep.items()]
        for p in new:
            p.group = 'base'
            p.front = p.name == 'sash' or p.mat == 'vest'  # the coat always covers the back of it: see drape.hide
        i = next((i for i, p in enumerate(s.parts) if p.name == 'coat'), len(s.parts)); s.parts[i:i] = new; return new

    def underskirt(s, hem, waist, mat='skirt', flare=.06, fold=1.6, ease=.010, lift=.012):
        """A skirt that hangs from the same threads as the coat over it, so the two swing together and never meet."""
        S0, W0 = s.cS, s.cW; ys = S0[:, S0.shape[1] // 2, 1]; s.under(lambda: s.skirt(hem, waist, mat, flare, fold, ease, lift, chains=False)); 
        for q in [q for q in s.parts if q.group == 'base' and q.mat == mat and (q.name == 'skirt' or q.name == 'hem')]:
            q.cut = (.004, .010, .060, .5, .045); a = np.arctan2(q.v[:, 0], q.v[:, 2] - np.array([s.zc(y) for y in q.v[:, 1]])); keep = s.cS, s.cW; s.cS, s.cW = S0, W0; W = s.csample(np.interp(q.v[:, 1], ys[:s.nh + 26], np.arange(s.nh + 26)), a, 'w'); s.cS, s.cW = keep; q.W = W

    def rollneck(s):
        """Lets the collar of the coat close in on a bare neck or a turtleneck, the way it does on a shirt."""
        c = s.J('neck01') * .55 + s.J('neck03') * .45; s.nring = lambda e, dy, a: c + np.c_[np.sin(a), 0 * a, np.cos(a) * 1.06] * (.060 * s.kh + e) + np.c_[0 * a, dy + .012 * (1 - np.cos(a)) * .5 - .012, 0 * a + .004]

    def coat(s, hem=.50, gap=(.150, .105, .078, .070, .062, .052), mat='coat', trim='trim', ease=.024, chains=True, lapel=(.004, .034, .078, .084, .058, .046), buttons=((1.095, .16), (1.015, .16), (.935, .16)), pockets=True, belt=True, collar=True, sleeves=True, flare=.046, name='coat', slim=.93, from_row=15, both=True, straight=0.):
        if not straight and mat != 'vest': straight = .90  # every coat falls in one line at the back, without a shelf over the seat
        s.pressed = straight; hem = s.Y(hem); S, D, R, Wt = s.surface(hem, ease, flare, 1., chains, True, None, .030, slim, straight); nh, NR = s.nh, s.NR; NT = 120; nB = Wt.shape[2]
        g = np.interp(np.arange(NR), [0, nh * .5, nh, nh + 14, nh + 26, NR - 1], np.array(gap) * s.kh); nu = 100; V = np.zeros((NR, nu, 3)); W = np.zeros((NR, nu, nB)); s.edge, s.edgeR = [], []
        for j in range(NR):
            r = R[j, NT // 2] * np.linalg.norm(D[j, NT // 2] * [1, 0, 1]); a0 = min(np.arcsin(np.clip(g[j] / max(r, .03), 0, .92)), 1.15); a1 = a0
            if getattr(s, 'closed', False):  # buttoned up against the rain: the left front laps over the right one, the neck stays open for the scarf
                y_, up = V[j - 1, 50, 1] / s.kh if j else .5, 0.; up = sstep(1.10, 1.235, y_); a1 = (-.16 - .20 * sstep(.62, .80, y_)) * (1 - up) + a0 * .86 * up; a0, a1 = a1, -.10 * (1 - up) + a0 * .86 * up
            s.edge.append(a0); s.edgeR.append(a1); ang = np.linspace(a0, 2 * np.pi - a1, nu); V[j] = s.csample(j, ang); W[j] = s.csample(j, ang, 'w')
        NR2 = NR - 3; V, W = V[:NR2], W[:NR2]; s.NR2 = NR2; f = grid_f(nu, NR2); s.add(name, mat, V.reshape(-1, 3), f, W.reshape(-1, nB), group='coat')
        nrm = vnormals(V.reshape(-1, 3), f).reshape(V.shape); In = V - nrm * .005; w2 = lambda w: np.concatenate([w, w])
        s.add('edgeL', trim, np.concatenate([V[:, 0], In[:, 0]]), grid_f(NR2, 2), w2(W[:, 0]), group='coat'); s.add('edgeR', trim, np.concatenate([V[:, -1], In[:, -1]]), grid_f(NR2, 2, flip=True), w2(W[:, -1]), group='coat'); s.add('hem', trim, np.concatenate([V[0], In[0]]), grid_f(nu, 2, flip=True), w2(W[0]), group='coat')
        s.lapels(trim, lapel, buttons, pockets, belt, collar, from_row, both)
        if sleeves: s.sleeves(mat, trim)

    def csample(s, j, ang, what='p'):
        A = s.cS if what == 'p' else s.cW; NT = A.shape[1]; u = (np.asarray(ang) + np.pi) / (2 * np.pi) * NT; j = np.broadcast_to(np.clip(np.asarray(j, float), 0, A.shape[0] - 1), u.shape); i0 = np.floor(u).astype(int); fu = (u - i0)[..., None]; j0 = np.minimum(np.floor(j).astype(int), A.shape[0] - 2); fj = (j - j0)[..., None]
        g = lambda a, b: A[a, b % NT]; return (g(j0, i0) * (1 - fu) + g(j0, i0 + 1) * fu) * (1 - fj) + (g(j0 + 1, i0) * (1 - fu) + g(j0 + 1, i0 + 1) * fu) * fj

    def patch(s, name, J, A, lift=.006, mat='trim', thick=True, group='coat', tone=1.):
        """A cloth patch lying on the coat; J, A are (rows, cols) of coat coordinates."""
        J, A = np.asarray(J, float), np.asarray(A, float); nv, nu = J.shape; P = s.csample(J.ravel(), A.ravel()); W = s.csample(J.ravel(), A.ravel(), 'w'); e = .3
        n = np.cross(s.csample(J.ravel(), A.ravel() + .02) - s.csample(J.ravel(), A.ravel() - .02), s.csample(J.ravel() + e, A.ravel()) - s.csample(J.ravel() - e, A.ravel())); n = norm(n); lift = np.broadcast_to(lift, J.shape).ravel()[:, None]
        top = P + n * lift; f = grid_f(nu, nv); 
        if (vnormals(top, f) * n).sum() < 0: f = f[:, ::-1]
        s.add(name, mat, top, f, W, group=group, tone=tone)
        if thick:
            b = [i for i in range(nu)] + [j * nu + nu - 1 for j in range(1, nv)] + [(nv - 1) * nu + i for i in range(nu - 2, -1, -1)] + [j * nu for j in range(nv - 2, 0, -1)]; m = len(b); V = np.concatenate([top[b], P[b] - n[b] * .002]); s.add(name + 'E', mat, V, np.concatenate([grid_f(m, 2, True), grid_f(m, 2, True, True)]), np.concatenate([W[b]] * 2), group=group, tone=.8)
        return top, n, W

    def button(s, p, n, w, r=.010, mat='button', group='coat'):
        n = norm(n); t = norm(np.cross(n, [0, 1, .1])); b = np.cross(n, t); k = 16; a = np.linspace(0, 2 * np.pi, k, endpoint=False); C = np.cos(a)[:, None] * t + np.sin(a)[:, None] * b; prof = [(1, 0), (1, .28), (.86, .38), (.72, .3), (.001, .26)]
        V = np.concatenate([p + C * r * a1 + n * r * h for a1, h in prof]); s.add('button', mat, V, orient(V, grid_f(k, 5, True), np.repeat(n[None], len(V), 0)), np.repeat(w[None], len(V), 0), group=group, tone=1.)
        for x, y in ((-.28, -.28), (.28, -.28), (.28, .28), (-.28, .28)):
            c = p + (t * x + b * y) * r + n * r * .33; q = np.concatenate([[c], c + (np.cos(a[::3])[:, None] * t + np.sin(a[::3])[:, None] * b) * r * .13]); m = len(q) - 1; s.add('hole', 'ink', q, np.array([[0, i + 1, (i + 1) % m + 1] for i in range(m)]), np.repeat(w[None], len(q), 0), group=group)

    def lapels(s, trim, lapel, buttons, pockets, belt, collar, from_row, both):
        nh, NR = s.nh, s.NR2; edges = {1: np.array(s.edge), -1: np.array(s.edgeR)}; edge = edges[1]; y2row = lambda y: np.interp(y, s.cS[:, s.cS.shape[1] // 2, 1], np.arange(len(s.cS))); roww = lambda j: np.interp(j, np.arange(len(edge)), edge)  # follows `edge`, the front being sewn
        rad = lambda j: np.linalg.norm((s.csample(j, np.zeros_like(j) + .6) - np.c_[0 * j, 0 * j, s.zc(s.csample(j, np.zeros_like(j) + .6)[:, 1])])[:, [0, 2]], axis=1)
        def on(jj, a2): P, W = s.csample(np.array([jj]), np.array([a2]))[0], s.csample(np.array([jj]), np.array([a2]), 'w')[0]; return P, W, P - [0, P[1], s.zc(P[1])]
        j0, j1 = nh + from_row, NR - 5; n = 34; hug = collar and getattr(s, 'nring', None) is not None; t = np.linspace(0, 1, n); j = j0 + (j1 - j0) * t
        for sg in (1, -1):
            edge = edges[sg]
            if lapel:
                w = (np.interp(t, [0, .25, .62, 1], np.array(lapel)[[0, 1, 2, 3]] * s.kh * [1, 1, .95, .72]) if hug else np.interp(t, [0, .25, .62, .70, .71, 1], np.array(lapel) * s.kh)); u = np.linspace(0, 1, 9)[None]; A = sg * (roww(j)[:, None] - .02 + u * (w / np.maximum(rad(j), .05))[:, None]); s.patch('lapel', np.repeat(j[:, None], 9, 1) + (0 if hug else 1.4) * u * np.exp(-((t - .70) / .1) ** 2)[:, None], A, .004 + .010 * np.sin(np.pi * np.clip(u * .9 + .1, 0, 1)), trim)
            if pockets:
                c = y2row(s.Y(.86 if pockets is True else pockets)); a = np.linspace(sg * .92, sg * 1.50, 14); J = np.linspace(c, c - 4.6, 5)[:, None] + .5 * (np.linspace(0, 1, 14) - .5)[None] * sg; s.patch('flap', J, np.repeat(a[None], 5, 0), .009, trim); am = a.mean()
                if pockets is True:
                    J2 = np.linspace(c - 3, c - 15, 10)[:, None] * np.ones(14); rd = 1 - .12 * (np.linspace(0, 1, 10)[:, None] ** 8); s.patch('pocket', J2, am + (a - am)[None] * .92 * rd, .004, trim); P, W, nn = on(c - 3.4, am); s.button(P + norm(nn) * .009, nn, W, .009)
            for jy, off in buttons:
                if sg < 0 and not both: continue
                jj = y2row(s.Y(jy)); P, W, nn = on(jj, sg * (roww(jj) + off + ((-.34 if sg < 0 else .02) if getattr(s, 'closed', False) else 0))); s.button(P + norm(nn) * .002, nn, W, .0115 if both else .0085)
        if belt:
            c = y2row(s.Y(.965)); a = np.linspace(np.pi - .75, np.pi + .75, 30); s.patch('halfbelt', np.linspace(c - 1.6, c + 1.6, 4)[:, None] * np.ones(30), np.repeat(a[None], 4, 0), .006, trim)
            for x in (-.6, .6): P, W, nn = on(c, np.pi + x); s.button(P + norm(nn) * .007, nn, W, .010)
        if not collar: return
        # turned-down collar: stand, roll, fall
        a = np.linspace(.62, 2 * np.pi - .62, 70); fr = np.abs(np.cos(a / 2)); jt = NR - 2; base = s.csample(np.full(70, jt), a); W = s.csample(np.full(70, jt), a, 'w'); c = np.array([0, base[:, 1].mean(), s.zc(s.Y(1.3))]); d = norm((base - c) * [1, 0, 1]); up = np.array([0, 1, 0.]); H = (.040 - .008 * fr) * collar
        fall = s.csample(np.full(70, jt - (5.2 - 1.2 * fr) * collar), np.where(a < np.pi, a + .10 * fr, a - .10 * fr)); fo = norm((fall - c)); rowsC = [base - up * .012, base + up * (H * .5)[:, None] + d * .002, base + up * H[:, None] + d * .006, base + up * (H * 1.06)[:, None] + d * .014 * collar, base + up * (H * .8)[:, None] + d * .025 * collar, (base + up * (H * .8)[:, None] + d * .025 * collar) * .5 + (fall + fo * .014) * .5 + d * .004, fall + fo * .012, fall + fo * .006]
        if getattr(s, 'nring', None) is not None:
            m = 96; a = np.linspace(.40, 2 * np.pi - .40, m); ca = np.cos(a); fr = np.clip((ca + .15) / 1.07, 0, 1) ** 1.3; sg = np.where(a < np.pi, 1., -1.); d = np.c_[np.sin(a), 0 * a, ca]
            fold = s.nring(.013, 0, a) + np.c_[0 * a, -.004 - .046 * fr, 0 * a] + d * (.010 * fr)[:, None]; wd = (.040 + .034 * collar) * (1 - .10 * fr); ae = a + sg * .20 * fr
            js = np.linspace(NR - 2, nh + 8, 60); G = np.array([s.csample(np.full(m, q), ae) for q in js]); Wg = np.array([s.csample(np.full(m, q), ae, 'w') for q in js]); far = np.linalg.norm(G - fold, axis=2); pick = np.argmax(np.maximum.accumulate(far, 0) >= wd, axis=0); pick = gaussian_filter1d(pick.astype(float), 6, mode='nearest'); p0 = np.floor(pick).astype(int).clip(0, 58); pf = (pick - p0)[:, None]; ii = np.arange(m); hem = gaussian_filter1d(G[p0, ii] * (1 - pf) + G[p0 + 1, ii] * pf, 4, axis=0, mode='nearest'); We = Wg[p0, ii] * (1 - pf) + Wg[p0 + 1, ii] * pf
            nout = norm(np.cross(np.gradient(hem, axis=0), hem - fold)); nout *= np.sign((nout * (d + [0, .6, 0])).sum(1))[:, None]; nout = norm(gaussian_filter1d(nout, 5, axis=0, mode='nearest')); hem = hem + nout * .007; Wf = s.csample(np.full(m, NR - 2), a, 'w'); base = s.csample(np.full(m, NR - 2), a)
            top = fold + np.c_[0 * a, 0 * a + .003, 0 * a]; rows, Wr = [base * .6 + fold * .4 - d * .004, fold - d * .005, top], [Wf, Wf, Wf]
            for u in (.10, .25, .45, .65, .85, 1.): rows.append(top * (1 - u) + hem * u + nout * (.013 * np.sin(np.pi * u ** .7) * (.8 + .5 * collar))); Wr.append(Wf * (1 - u) + We * u)
            rows += [hem - nout * .004, hem * .75 + top * .25 - nout * .002]; Wr += [We, We]; V = np.concatenate(rows); f = grid_f(m, len(rows)); nn = vnormals(V, f).reshape(len(rows), m, 3); f = f if (nn[5] * nout).sum() > 0 else f[:, ::-1]
            p = s.add('coatcollar', trim, V, f, np.concatenate(Wr), group='coat')
            if getattr(s, 'neat', False): p.sewn, p.hold = V.copy(), np.repeat([0, 0, 0, .03, .15, .45, .8, 1, 1, 1, .8], m)  # how far each row may be moved by the cloth under it: the fold stays at the neck
            return
        V = np.concatenate(rowsC); s.add('collar', trim, V, orient(V, grid_f(70, 8), np.concatenate([d * (0 if i < 4 else 1) for i in range(8)])), np.concatenate([W] * 8), group='coat')

    def sleeves(s, mat='coat', trim='trim', cuff=True):
        for side, sg in (('L', 1), ('R', -1)):
            sh, el, wr = s.J(f'upperarm01.{side}'), s.J(f'lowerarm01.{side}'), s.J(f'wrist.{side}'); m = (s.wUp + s.wFore + s.wSh * .5 + s.wHand > .35) & (s.B.v[:, 0] * sg > 0); mesh = trimesh.Trimesh(s.B.v, s.bt[m[s.bt].all(1)], process=False)
            # smooth axis through shoulder, elbow, wrist
            top = sh + (sh - el) * .20 + np.array([-sg * .030, 0, 0]); wr2 = wr + (wr - el) * -.02; P = np.array([top, sh, sh * .5 + el * .5, el, el * .5 + wr2 * .5, wr2]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; ns, nu = 58, 44; t = np.linspace(0, L[-1], ns); ax = np.c_[[np.interp(t, L, P[:, k]) for k in range(3)]].T; ax = gaussian_filter1d(ax, 3, axis=0, mode='nearest'); T = norm(np.gradient(ax, axis=0)); fw = norm(np.array([0, 0, 1.]) - T * T[:, 2:3]); si = np.cross(fw, T); a = np.linspace(0, 2 * np.pi, nu, endpoint=False)
            D = np.cos(a)[None, :, None] * fw[:, None] + np.sin(a)[None, :, None] * si[:, None]; O = np.repeat(ax[:, None], nu, 1); r = np.array([s.cast(mesh, O[i], D[i]) for i in range(ns)]); r = np.clip(r, .02, .095); r = gaussian_filter(r, (2.5, 2), mode=('nearest', 'wrap')); u = t / L[-1]
            tgt = np.interp(u, [0, .08, .2, .5, .75, 1], np.array([.052, .062, .061, .053, .044, .0395]) * s.kh)[:, None]; r = np.maximum(r + .012, tgt); inner = .5 + .5 * np.cos(a)[None]; ue = L[3] / L[-1]
            r += .0040 * np.exp(-((u - ue) / .08) ** 2)[:, None] * np.sin(u[:, None] * 62 + 1.4 * np.sin(a)[None]) * inner + .0030 * np.sin(u[:, None] * 58 + 2.2 * np.sin(a)[None]) * np.exp(-((u - .86) / .07) ** 2)[:, None] + .0022 * np.sin(u[:, None] * 34 + 3 * np.cos(a)[None]) * np.exp(-((u - .28) / .09) ** 2)[:, None]
            r *= np.sqrt(np.clip(u / .11 + .05, 0, 1))[:, None]; V = ax[:, None] + D * r[..., None]; W = s.pad(s.weights(V.reshape(-1, 3), m & (s.wHand < .5), 10)); W3 = W.reshape(ns, nu, -1)
            for k in range(W3.shape[2]):
                if W3[..., k].any(): W3[..., k] = gaussian_filter(W3[..., k], (1.5, 2), mode=('nearest', 'wrap'))
            arm = [i for i, b in enumerate(s.B.order) if b.startswith(('upperarm', 'lowerarm', 'wrist', 'metacarpal', 'finger')) and b.endswith(side)]; own = np.zeros(W3.shape[2], bool); own[arm] = True; free = sstep(.06, .24, u)[:, None]  # past the shoulder seam a sleeve is all arm
            lost = (W3 * ~own).sum(2) * free; W3 = np.where(own, W3, W3 * (1 - free[..., None])); W3[..., s.B.idx[f'upperarm01.{side}']] += lost
            W3 /= W3.sum(2, keepdims=True); s.add('sleeve', mat, V.reshape(-1, 3), orient(V.reshape(-1, 3), grid_f(nu, ns, True), D.reshape(-1, 3)), W3.reshape(ns * nu, -1), group='coat')
            if cuff == 'shirt':
                Vc = np.concatenate([ax[-1] + T[-1] * q + D[-1] * (r[-1] - e2)[:, None] for q, e2 in ((-.01, .006), (.016, .008), (.016, .013), (-.01, .016))]); s.add('shirtcuff', 'shirt', Vc, orient(Vc, grid_f(nu, 4, True), np.tile(D[-1], (4, 1)) * np.repeat([1, 1, 0, 0], nu)[:, None]), np.concatenate([W3[-1]] * 4)); continue
            # turned cuff with strap and buttons
            pro = [(-7, .002), (-7, .0055), (-4, .0065), (-1, .0060), (.0, .0035), (.0, -.006), (-4, -.010)]; Vc, Wc = [], []
            for di, dr in pro: i = int(ns - 1 + di); Vc.append(ax[i] + D[i] * (r[i] + dr)[:, None]); Wc.append(W3[i])
            Vq = np.concatenate(Vc); s.add('cuff', trim, Vq, orient(Vq, grid_f(nu, len(pro), True), Vq - ax[ns - 5] - (Vq - ax[ns - 5]) @ T[-5][:, None] * T[-5]), np.concatenate(Wc), group='coat')
            if cuff == 'roll': continue
            for k in (0, 1, 2): i = ns - 3 - k * 2; ia = int(nu * .60); q = ax[i] + D[i, ia] * (r[i, ia] + .006); s.button(q, D[i, ia], W3[i, ia], .0065)

    # ---- scarf ----
    def scarf(s):
        n = 150; a = np.linspace(-.5, 4 * np.pi + .9, n); c = s.J('neck01') + np.array([0, .012, .004]); nape = sstep(.1, -.8, np.cos(a)); r = .083 + .010 * np.sin(a * 1.5) * (1 - nape) + np.where(a > 2 * np.pi, .010 - .005 * nape, 0) - .008 * nape; y = -.010 * nape + np.interp(a, [a[0], np.pi, 2 * np.pi, 3 * np.pi, a[-1]], [-.030, .012, -.012, .030, -.020]) - .020 * np.cos(a) * 1.1
        P = np.c_[c[0] + np.sin(a) * r * 1.04, c[1] + y, c[2] + np.cos(a) * r * 1.05 + .006]; k = 22; T = norm(np.gradient(P, axis=0)); out = norm((P - c) * [1, 0, 1]); up = np.cross(T, out); b = np.linspace(0, 2 * np.pi, k, endpoint=False); V = []
        for i in range(n): f = 1 + .13 * np.sin(b * 5 + 3 * np.sin(a[i] * 2.3)) + .06 * np.sin(b * 9 + a[i] * 5); V.append(P[i] + (.021 - .009 * nape[i]) * f[:, None] * np.cos(b)[:, None] * out[i] + .031 * f[:, None] * np.sin(b)[:, None] * up[i])
        V = np.concatenate(V); W = s.weights(V, (s.wTorso + s.wHead + s.wSh > .7), 24); s.add('scarf', 'scarf', V, orient(V, grid_f(k, n, True), V - np.repeat(P, k, 0)), W)
        # two hanging ends with fringe
        sp = s.B.idx['spine02']
        for x0, ln, z0, tw in ((.050, .36, .0, .3), (.004, .25, .020, -.5)):
            top = np.array([x0, c[1] - .035, c[2] + .108 + z0]); pts = [top, top + [.004, -ln * .33, .016], top + [.008, -ln * .67, .018], top + [.010, -ln, .016]]; ch = []; par = sp
            for q in pts[:3]: par = s.bone(f'scarf{len(s.chains)}-{len(ch)}', par, q); ch.append(par)
            s.chains.append(dict(bones=ch, tip=pts[3].tolist() if hasattr(pts[3], 'tolist') else list(pts[3]), kind='scarf')); nv, nu = 30, 12; t = np.linspace(0, 1, nv); C = np.c_[[np.interp(t, [0, 1 / 3, 2 / 3, 1], [q[k2] for q in pts]) for k2 in range(3)]].T; tm = s.torso_mesh(); zf = s.cast(tm, np.c_[C[:, 0], C[:, 1], np.zeros(nv)], np.tile([0, 0, 1.], (nv, 1))); zf = np.maximum.accumulate(zf) * .5 + zf * .5; C[:, 2] = gaussian_filter1d(np.where(t < .1, np.maximum(C[:, 2], zf + .03), zf + .030 + z0 * .6), 2, mode='nearest')
            wd = np.interp(t, [0, .12, .5, 1], [.024, .036, .046, .050]); u = np.linspace(-1, 1, nu); G = np.array([C[i] + np.c_[u * wd[i], np.zeros(nu), .007 * np.sin(u * 6 + tw * 6 + t[i] * 2) * (1.2 - t[i] * .5) - .010 * u ** 2] for i in range(nv)]); back = G - [0, 0, .008]; Wm = np.zeros((nv, len(s.bones))); x = t * 3
            for i in range(nv): 
                for q in range(3): Wm[i, ch[q]] = np.clip(1 - abs(np.clip(x[i], .5, 2.5) - q - .5), 0, 1)
            Wg = np.repeat(Wm[:, None], nu, 1).reshape(nv * nu, -1); s.add('scarfEnd', 'scarf', G.reshape(-1, 3), grid_f(nu, nv, flip=True), Wg); s.add('scarfEndB', 'scarf', back.reshape(-1, 3), grid_f(nu, nv), Wg, tone=.8)
            for i in range(15): u0 = -1 + 2 * i / 14; e = C[-1] + [u0 * wd[-1], 0, -.004 - .010 * u0 ** 2]; s.tube('fringe', 'scarf', [e + [0, .004, 0], e + [rng.normal(0, .002), -.013, 0], e + [rng.normal(0, .004), -.030, rng.normal(0, .002)]], [.0022, .002, .0008], Wm[-1], 5)

    # ---- shoes, shirts, small things ----
    def sole(s, V, bw, heel=True, thick=1.):
        from scipy.ndimage import binary_closing, binary_fill_holes; from skimage.measure import find_contours
        low = V[V[:, 1] < .05][:, [0, 2]]; res = .0015; gx = np.arange(low[:, 0].min() - .02, low[:, 0].max() + .02, res); gz = np.arange(low[:, 1].min() - .02, low[:, 1].max() + .02, res); mask = np.zeros((len(gx), len(gz))); mask[((low[:, 0] - gx[0]) / res).astype(int), ((low[:, 1] - gz[0]) / res).astype(int)] = 1
        mk = binary_fill_holes(binary_closing(np.pad(mask, 14), iterations=9)); ct = max(find_contours(gaussian_filter(mk.astype(float), 3), .35), key=len)[:-1] - 14; ct = np.c_[gx[0] + ct[:, 0] * res, gz[0] + ct[:, 1] * res]; cl = np.r_[ct, ct[:1]]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(cl, axis=0), axis=1))]; t = np.linspace(0, L[-1], 70, endpoint=False); ct = np.c_[np.interp(t, L, cl[:, 0]), np.interp(t, L, cl[:, 1])]; ct = gaussian_filter1d(ct, 1.5, axis=0, mode='wrap')
        on = norm(np.c_[np.roll(ct[:, 1], -1) - np.roll(ct[:, 1], 1), -(np.roll(ct[:, 0], -1) - np.roll(ct[:, 0], 1))]); on *= np.sign((on * (ct - ct.mean(0))).sum())
        def slab(C, prof):
            m = len(C); VV = np.concatenate([np.c_[C[:, 0] + on[:, 0] * a, np.full(m, y), C[:, 1] + on[:, 1] * a] for a, y in prof]); f = grid_f(m, len(prof), True); k0 = (len(prof) - 1) * m; VV = np.r_[VV, [[C[:, 0].mean(), prof[-1][1], C[:, 1].mean()]]]; f = np.r_[f, [[k0 + i, k0 + (i + 1) % m, len(VV) - 1] for i in range(m)]]
            s.add('sole', 'sole', VV, f if vnormals(VV, f)[-1, 1] < 0 else f[:, ::-1], bw(VV), group='boots')
        slab(ct, [(-.003, .008), (.0025, .007), (.0025, .002), (.001, .0), (.001, -.008), (-.002, -.009)])
        if heel: hc = ct.copy(); hc[:, 1] = np.minimum(hc[:, 1], ct[:, 1].min() + .062); slab(hc, [(.001, -.007), (.0, -.008), (0, -.020), (-.002, -.021)])

    def shoes(s, style='oxford', mat='leather'):
        B = s.B; h = .0052
        for side, sg in (('L', 1), ('R', -1)):
            an, toe = s.J(f'foot.{side}'), s.J(f'toe2-1.{side}'); m = (B.v[:, 0] * sg > 0) & (s.wFoot + s.wLeg > .5) & (B.v[:, 1] < .30); fm = trimesh.Trimesh(B.v, s.bt[m[s.bt].all(1)], process=False); pts, fi = trimesh.sample.sample_surface(fm, 40000, seed=1); nn = fm.face_normals[fi]; tr = cKDTree(pts); fv = B.v[m & (B.v[:, 1] < .07)]
            lo = np.array([fv[:, 0].min() - .03, -.01, fv[:, 2].min() - .03]); hi = np.array([fv[:, 0].max() + .03, .13, fv[:, 2].max() + .045]); G = np.stack(np.meshgrid(*[np.arange(lo[k], hi[k], h) for k in range(3)], indexing='ij'), -1); sh = G.shape[:3]; g = G.reshape(-1, 3); d, i = tr.query(g); sd = np.where(((g - pts[i]) * nn[i]).sum(1) < 0, -d, d) - (.0065 if style == 'oxford' else .0042)
            tip = fv[:, 2].max(); cx = fv[fv[:, 2] > tip - .07][:, 0].mean(); wd = np.ptp(fv[fv[:, 2] > tip - .09][:, 0]) / 2; q = (g - [cx, .022, tip - .030]) / [wd * .92, .026, .048 if style == 'oxford' else .040]; k1 = (np.linalg.norm(q, axis=1) - 1) * .026; hh = np.clip(.5 + .5 * (sd - k1) / .016, 0, 1); sd = sd * (1 - hh) + k1 * hh - .016 * hh * (1 - hh)
            vol = gaussian_filter(sd.reshape(sh), 1.25); zr = G[..., 2] - an[2]; top = np.interp(zr, [-.05, 0, .05, .085, .11], [.082, .080, .092, .10, .2]) if style == 'oxford' else np.interp(zr, [-.06, -.02, .03, .07, .098, .115], [.066, .046, .034, .034, .042, .2]); vol = np.maximum(vol, G[..., 1] - top); vol = np.maximum(vol, -(G[..., 1] - .002)); V, F, _, _ = marching_cubes(vol, 0, spacing=(h, h, h)); V += lo; F = orient(V, F, V - V.mean(0))
            tz, ft, si = B.idx[f'toe2-1.{side}'], B.idx[f'foot.{side}'], B.idx[f'lowerleg02.{side}']
            def bw(p, tz=tz, ft=ft, toe=toe): w = np.zeros((len(p), len(s.bones))); a = sstep(toe[2] - .025, toe[2] + .025, p[:, 2]); w[:, tz] = a; w[:, ft] = 1 - a; return w
            s.add('shoe', mat, V, F, bw(V), group='boots'); s.sole(V, bw)
            if style == 'oxford':
                bm = trimesh.Trimesh(V, F, process=False)
                for u in np.linspace(0, 1, 4):
                    z = an[2] + .050 + .040 * u; xs = np.linspace(-.016, .016, 7); mx = an[0] * (1 - u) + cx * u; y = s.cast(bm, np.c_[mx + xs, np.full(7, .02), np.full(7, z)], np.tile([0, 1., 0], (7, 1))) + .02; P = np.c_[mx + xs, y + .0015, np.full(7, z)]; s.tube('lace', 'lace', P, .0018, bw(P[3:4])[0], 5, group='boots')

    def neck(s, y=None):
        """Centre and radii of the neck."""
        y = s.J('neck01')[1] * .35 + s.J('neck02')[1] * .65 if y is None else y; nw = s.B.W[:, [s.B.idx[b] for b in ('neck01', 'neck02', 'neck03')]].sum(1); q = s.B.v[(np.abs(s.B.v[:, 1] - s.J('neck02')[1] - .012) < .012) & (nw > .55)]; lo, hi = np.percentile(q, 3, 0), np.percentile(q, 97, 0); g = max(0, s.J('neck02')[1] - y) * .16; cz = (lo[2] + hi[2]) / 2 - .004; rz = (hi[2] - lo[2]) / 2 + .004 + g; m = s.torso_mesh(); D = np.tile([0, 0, 1.], (3, 1)); f = np.nanmax(np.nan_to_num(s.cast(m, np.array([[0, y + q, cz] for q in (.0, -.015, -.03)]), D), nan=0)) + .010; back = cz - rz; front = cz + max(rz, f); return np.array([0, y, (front + back) / 2]), (hi[0] - lo[0]) / 2 + .004 + g, (front - back) / 2

    def shirt(s, placket=True, offset=.007):
        s.sweater('shirt', False, -.004, offset, 18, False, s.J('neck01')[1] + .025); s.shirt_collar()
        if placket:
            m = s.torso_mesh()
            for y in np.linspace(s.Y(1.27), s.Y(1.0), 6): z = s.cast(m, np.array([[0, y, .0]]), np.array([[0, 0, 1.]]))[0]; P = np.array([0, y, z + offset + .001]); s.button(P, np.array([0, 0, 1.]), s.weights(P[None], s.wTorso + s.wSh > .5)[0], .0055, group='base')

    def shirt_collar(s):
        c, rx, rz = s.neck(); nu = 48; a = np.linspace(0, 2 * np.pi, nu, endpoint=False); W0 = s.neckw(); prof = [(.004, -.024), (.004, .012), (.006, .018), (.010, .016), (.013, -.006), (.010, -.010)]
        nm = trimesh.Trimesh(s.B.v, s.bt[((s.wHead + s.wTorso + s.wSh) > .6)[s.bt].all(1) & (s.B.v[s.bt][:, :, 1].max(1) < s.J('head')[1] - .02)], process=False); aa = np.linspace(0, 2 * np.pi, 72, endpoint=False); DD = np.c_[np.sin(aa), 0 * aa, np.cos(aa)]; rr = []
        for q in (.0, .012): pp = np.tile(c + [0, q, 0], (72, 1)) + np.c_[0 * aa, .005 * (1 - np.cos(aa)), 0 * aa]; rr.append(np.clip(s.cast(nm, pp, DD), .03, max(rx, rz) + .012))
        rr = gaussian_filter1d(np.minimum(*rr), 2.2, mode='wrap') + .006
        ring = lambda e, dy, a: c + np.c_[np.sin(a), 0 * a, np.cos(a)] * (np.interp(np.mod(a, 2 * np.pi), np.r_[aa, 2 * np.pi], np.r_[rr, rr[0]]) + e)[:, None] + np.c_[0 * a, dy + .019 * (1 - np.cos(a)) * .5 - .009, 0 * a]; s.nr = (c, rr[0]); s.nring = ring; V = np.concatenate([ring(e, dy, a) for e, dy in prof]); s.add('collar', 'shirt', V, orient(V, grid_f(nu, 6, True), np.r_[np.zeros((nu * 3, 3)), (V - c)[nu * 3:] * [1, 0, 1]]), np.repeat(W0[None], len(V), 0))
        for sg in (1, -1):
            A, B_ = ring(.011, .016, np.array([sg * .10]))[0], ring(.011, .016, np.array([sg * 1.25]))[0]; C, D = ring(.016, -.012, np.array([sg * 1.25]))[0], ring(.024, -.034, np.array([sg * .42]))[0]; u, v = np.meshgrid(np.linspace(0, 1, 7), np.linspace(0, 1, 5)); P = ((1 - v) * (1 - u))[..., None] * A + ((1 - v) * u)[..., None] * B_ + (v * u)[..., None] * C + (v * (1 - u))[..., None] * D; mid = norm((P - c) * [1, 0, 1]); P = P + mid * (.005 * np.sin(np.pi * u))[..., None]; V = np.concatenate([P.reshape(-1, 3), (P - mid * .003).reshape(-1, 3)]); f = grid_f(7, 5); f = orient(P.reshape(-1, 3), f, mid.reshape(-1, 3)); s.add('wing', 'shirt', V, np.r_[f, f[:, ::-1] + 35], np.repeat(W0[None], 70, 0), tone=1.05)

    def neckw(s): W = np.zeros(len(s.B.order)); W[[s.B.idx[b] for b in ('neck01', 'neck02', 'neck03')]] = .35, .35, .30; return W  # what sits on the collar never follows the jaw

    def bowtie(s, loose=False, mat='tie'):
        c, rx, rz = s.neck(); rz = s.nr[1]; P0 = c + [0, -.018, rz + .020]; W = s.neckw()
        if not loose:
            for sg in (1, -1): s.tube('bow', mat, P0 + np.array([[sg * x, y, z] for x, y, z in ((.004, 0, .003), (.014, 0, .004), (.028, .001, .002), (.044, .002, -.004), (.050, .002, -.006))]), [.0035, .0052, .0075, .0092, .0085], W, 14, squash=2.3)
            s.tube('knot', mat, P0 + np.array([[-.007, 0, .003], [0, 0, .006], [.007, 0, .003]]), [.005, .0075, .005], W, 10, squash=1.3)
        else:
            m = s.torso_mesh()
            for sg in (1, -1): ys = np.linspace(0, -.17, 12); X = sg * (.017 + .010 * np.sin(np.linspace(0, 3, 12))); q = np.c_[X, P0[1] + ys, np.zeros(12)]; z = s.cast(m, q, np.tile([0, 0, 1.], (12, 1))); q[:, 2] = gaussian_filter1d(np.maximum(z + .016, 0), 1.5, mode='nearest'); s.tube('tail', mat, q, np.interp(np.linspace(0, 1, 12), [0, .6, 1], [.0026, .0038, .0042]), s.weights(q, s.wTorso + s.wSh > .5, 12), 10, squash=4.2)

    def necktie(s, mat='tie'):
        c, rx, rz = s.neck(); rz = s.nr[1]; m = s.torso_mesh(); W = s.neckw(); k = c + [0, -.020, rz + .019]; nk = 18; b = np.linspace(0, 2 * np.pi, nk, endpoint=False); Vk = np.concatenate([k + np.c_[np.cos(b) * hw, np.full(nk, y), z0 + np.sin(b) * hd] for y, hw, hd, z0 in ((.017, .010, .004, -.006), (.014, .0185, .0075, -.002), (.004, .0175, .0095, .001), (-.010, .0135, .0085, .001), (-.019, .0105, .006, -.001), (-.021, .006, .002, -.003))]); s.add('knot', mat, Vk, orient(Vk, grid_f(nk, 6, True), Vk - np.repeat(Vk.reshape(6, nk, 3).mean(1), nk, 0)), np.repeat(W[None], len(Vk), 0))
        ys = np.linspace(k[1] - .006, s.J('root')[1] + .10, 26); q = np.c_[0 * ys, ys, 0 * ys]; z = s.cast(m, q, np.tile([0, 0, 1.], (26, 1))); q[:, 2] = gaussian_filter1d(z + .017, 2, mode='nearest'); Wt = s.weights(q, s.wTorso + s.wSh > .5, 12); s.tube('tie', mat, q, np.interp(np.linspace(0, 1, 26), [0, .1, .9, 1], [.0034, .0046, .0068, .0008]), Wt, 10, squash=5.2)

    def stole(s, rows=13, lift=0.):
        """A fluffy collar resting on the shoulders."""
        k0 = s.NR - 3 - rows; r0 = np.random.default_rng(4); a = np.linspace(.30, 2 * np.pi - .30, 110); js = np.linspace(k0, s.NR - 3, 15); P = np.array([s.csample(np.full(110, j), a) for j in js]); W = np.array([s.csample(np.full(110, j), a, 'w') for j in js]); f = grid_f(110, 15); c = np.array([0, s.J('upperarm01.L')[1] - .08, s.zc(1.2)]); n = vnormals(P.reshape(-1, 3), orient(P.reshape(-1, 3), f, P.reshape(-1, 3) - c)).reshape(P.shape); u = np.linspace(0, 1, 15)[:, None]; v = np.linspace(0, 1, 110)[None]; th = .034 * np.sin(np.pi * np.clip(u * .96 + .02, 0, 1)) ** .5 * np.minimum(1, np.sin(np.pi * v) * 3.5) ** .6 * (1 + .05 * r0.normal(size=u.shape[:1] + v.shape[1:])); V = P + n * (th + lift * np.minimum(1, th / .012))[..., None]; s.add('stole', 'fur', V.reshape(-1, 3), orient(V.reshape(-1, 3), f, n.reshape(-1, 3)), W.reshape(1650, -1), group='coat', tone=(.9 + .25 * r0.random((15, 110))).ravel())

    def spectacles(s, r=.0205):
        hw = s.headw(); e = [s.J('eye.L'), s.J('eye.R')]; z = e[0][2] + .026; a = np.linspace(0, 2 * np.pi, 29)
        for p in e: s.tube('rim', 'metal', np.c_[p[0] * 1.05 + np.cos(a) * r, p[1] - .003 + np.sin(a) * r * .88, z - .004 * np.abs(np.cos(a)) * (np.sign(np.cos(a)) == np.sign(p[0]))], .0012, hw, 6)
        x = e[0][0] * 1.05 - r; s.tube('bridge', 'metal', [[-x, e[0][1], z], [0, e[0][1] + .004, z + .003], [x, e[0][1], z]], .0012, hw, 6)
        for sg in (1, -1): x = sg * (e[0][0] * 1.05 + r); s.tube('temple', 'metal', [[x, e[0][1], z - .003], [sg * .071, e[0][1] + .002, z - .035], [sg * .076, e[0][1] + .002, z - .085], [sg * .074, e[0][1] - .014, z - .105]], .0011, hw, 6)

    def fedora(s):
        hw = s.headw(); nu = 64; a = np.linspace(0, 2 * np.pi, nu, endpoint=False); c = s.J('head') + [0, .098, -.006]; q = s.B.v[(s.wHead > .4) & (np.abs(s.B.v[:, 1] - c[1]) < .012)]; rx, rz = np.abs(q[:, 0]).max() + .010, np.ptp(q[:, 2]) / 2 + .012; c[2] = (q[:, 2].min() + q[:, 2].max()) / 2; ex = lambda e: np.c_[np.sin(a) * (rx + e), 0 * a, np.cos(a) * (rz + e)]
        prof = [(.0, .0), (.058, -.004), (.062, .001), (.030, .008), (.004, .010), (.002, .030), (-.002, .070), (-.010, .092), (-.030, .102), (-.055, .096), (-.072, .086)]; V = []
        for i, (e, y) in enumerate(prof): P = ex(max(e, -rx + .004)); P[:, 1] = y + (.016 * np.abs(np.sin(a)) ** 2 - .010 * np.maximum(np.cos(a), 0) ** 2 if .02 < e else 0) - (.016 * np.exp(-(P[:, 0] / .018) ** 2) if i > 6 else 0); pinch = np.exp(-((np.abs(np.arctan2(P[:, 0], P[:, 2])) - .62) / .28) ** 2) * (.010 if i in (6, 7, 8) else 0); P[:, [0, 2]] *= 1 - (pinch / np.maximum(np.hypot(P[:, 0], P[:, 2]), .02))[:, None]; V.append(c + P)
        tilt = lambda V: (V - c) @ np.array([[1, 0, 0], [0, .995, .10], [0, -.10, .995]]) + c; V = tilt(np.concatenate(V)); f = grid_f(nu, len(prof), True); s.add('hat', 'felt', V, orient(V, f, V - c - [0, .02, 0]), np.repeat(hw[None], len(V), 0)); B_ = tilt(np.concatenate([c + ex(e) + [0, y, 0] for e, y in ((.006, .011), (.0065, .034), (.002, .036))])); s.add('band', 'tie', B_, orient(B_, grid_f(nu, 3, True), B_ - c), np.repeat(hw[None], len(B_), 0))

    def mantilla(s, mat='felt'):
        """A mourning veil: over the hair, open at the face, down to the shoulder blades."""
        n = 90; a = np.linspace(.74, 2 * np.pi - .74, n); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; hd = trimesh.Trimesh(s.B.v, s.bt[(s.wHead > .3)[s.bt].all(1)], process=False); ht = s.B.v[s.wHead > .5, 1].max(); c = s.J('head'); cz = np.median(s.B.v[(s.wHead > .5) & (s.B.v[:, 1] > ht - .09), 2]); chin = s.J('neck01')[1] + .075; end = s.J('upperarm01.L')[1] - .20; ys = np.r_[ht - np.array([-.046, -.045, -.041, -.032, -.018, .002, .030, .062, .098, .134]), np.linspace(ht - .165, end, 26)]; V, last = [], None; tm = s.torso_mesh(); back = np.clip(-np.cos(a), 0, 1)
        for i, y in enumerate(ys):
            o = np.tile([0, y, cz], (n, 1)); r = s.cast(hd, np.tile([0, min(y, ht - .045), cz], (n, 1)), D); r = np.where(np.isnan(r), 0, r) + .030 + .018 * back; u = np.clip((y - (ht - .060)) / .106, 0, 1); r = r * np.sqrt(max(1 - u * u, .0004))
            if y < chin: t = s.cast(tm, np.tile([0, y, s.zc(y)], (n, 1)), D); t = np.where(np.isnan(t), 0, np.minimum(t, .185)) + .026; r = np.maximum(r, t)
            r = gaussian_filter1d(r, 2.5, mode='nearest'); r = r if last is None or i < 7 else np.maximum(r, last - .010 + (0 if y > chin else .010)); last = r; f = sstep(ht - .10, end, y); V.append(np.c_[D[:, 0] * r, np.full(n, y), D[:, 2] * r + cz * (1 - f) + s.zc(y) * f] + D * (.009 * f * np.sin(a * 21 + 3 * f))[:, None])
        V = np.concatenate(V); g = V.reshape(len(ys), n, 3); [g.__setitem__(slice(2, None), .5 * g[2:] + .25 * np.concatenate([g[3:], g[-1:]]) + .25 * g[1:-1]) for _ in range(3)]; V = g.reshape(-1, 3); k = sstep(chin - .06, chin + .05, V[:, 1])[:, None]; W = s.weights(V, s.wTorso + s.wSh > .5, 20); W = s.headw()[None, :W.shape[1]] * k + W * (1 - k); s.add('veil', mat, V, orient(V, grid_f(n, len(ys)), V - [0, ht - .20, cz]), W)

    def necklace(s, n=46):
        c, rx, rz = s.neck(s.J('neck01')[1] + .012); m = s.torso_mesh(); a = np.linspace(0, 2 * np.pi, n, endpoint=False); ic = trimesh.creation.icosphere(1, .0052); P = c + np.c_[np.sin(a) * (rx + .016), -.030 * (1 + np.cos(a)) + .012, np.cos(a) * (rz + .014)]; z = s.cast(m, P * [1, 1, 0], np.tile([0, 0, 1.], (n, 1))); fr = np.cos(a) > .2; P[fr, 2] = np.maximum(P[fr, 2], z[fr] + .010); W = s.weights(P, (s.wTorso + s.wHead + s.wSh) > .5, 16); V = np.concatenate([p + ic.vertices for p in P]); s.add('pearls', 'button', V, np.concatenate([ic.faces + i * len(ic.vertices) for i in range(n)]), np.repeat(W, len(ic.vertices), 0))

    def cull(s, mats=('shirt', 'sweater')):
        """Remove inner layers that a coat hides, so they never poke through."""
        x0 = .108 * s.kh
        for p in s.parts:
            if p.mat in mats and p.name in ('shirt', 'sweater'):
                c = p.v[p.f].mean(1); keep = (np.abs(c[:, 0]) < x0) & (c[:, 2] > s.zc(c[:, 1]) - .02) | (c[:, 1] > s.J('neck01')[1] - .01); u, inv = np.unique(p.f[keep], return_inverse=True); p.v, p.W, p.f, p.tone, p.nail, p.ink = p.v[u], p.W[u], inv.reshape(-1, 3), p.tone[u], p.nail[u], p.ink[u]

    def sash(s, y, mat='satin', h=.026, ease=.016):
        nu = 90; a = np.linspace(0, 2 * np.pi, nu, endpoint=False); m = s.torso_mesh(); V = []; D = np.c_[np.sin(a), 0 * a, np.cos(a)]
        for dy, e in ((-h, -.004), (-h, .002), (-h * .4, .006), (h * .4, .005), (h, .002), (h, -.004)): o = np.tile([0, y + dy, s.zc(y)], (nu, 1)); V.append(o + D * (gaussian_filter1d(s.cast(m, o, D), 2, mode='wrap') + ease + e)[:, None])
        V = np.concatenate(V); s.add('sash', mat, V, orient(V, grid_f(nu, 6, True), np.tile(D, (6, 1))), s.weights(V, s.wTorso > .5))

    def headw(s): w = np.zeros(len(s.bones)); w[s.B.idx['head']] = 1; return w

    # ---- boots ----
    def boots(s):
        B = s.B
        for side, sg in (('L', 1), ('R', -1)):
            an, kn, toe = s.J(f'foot.{side}'), s.J(f'lowerleg01.{side}'), s.J(f'toe2-1.{side}'); m = (B.v[:, 0] * sg > 0) & (s.wFoot + s.wLeg > .5) & (B.v[:, 1] < .42); fm = trimesh.Trimesh(B.v, s.bt[m[s.bt].all(1)], process=False); pts, fi = trimesh.sample.sample_surface(fm, 60000, seed=1); nn = fm.face_normals[fi]; tr = cKDTree(pts)
            fv = B.v[m & (B.v[:, 1] < .06)]; lo = np.array([fv[:, 0].min() - .035, -.012, fv[:, 2].min() - .035]); hi = np.array([fv[:, 0].max() + .035, .300, fv[:, 2].max() + .045]); h = .0042; G = np.stack(np.meshgrid(*[np.arange(lo[k], hi[k], h) for k in range(3)], indexing='ij'), -1); sh = G.shape[:3]; g = G.reshape(-1, 3)
            d, i = tr.query(g, k=1); sd = np.where(((g - pts[i]) * nn[i]).sum(1) < 0, -d, d) - .0085
            # roomier toe box and shaft
            ft = B.v[m & (s.wFoot > .5)]; tip = ft[:, 2].max(); cx = fv[fv[:, 2] > tip - .07][:, 0].mean(); q = (g - [cx, .026, tip - .034]) / [.047, .031, .046]; k1 = (np.linalg.norm(q, axis=1) - 1) * .031; kk = .016; hh = np.clip(.5 + .5 * (sd - k1) / kk, 0, 1); sd = sd * (1 - hh) + k1 * hh - kk * hh * (1 - hh)
            axp = an + (kn - an) * ((g[:, 1] - an[1]) / (kn[1] - an[1]))[:, None]; rr = np.linalg.norm((g - axp) * [1, 0, 1.0], axis=1); Rs = np.interp(g[:, 1], [.07, .12, .20, .30], [.030, .045, .058, .066]); k2 = np.maximum(rr - Rs, .075 - g[:, 1]); hh = np.clip(.5 + .5 * (sd - k2) / .014, 0, 1); sd = sd * (1 - hh) + k2 * hh - .014 * hh * (1 - hh)
            vol = gaussian_filter(sd.reshape(sh), 1.5); yg = G[..., 1]; vol = np.maximum(vol, -(yg - .002)); vol = np.maximum(vol, yg - .262); V, F, _, _ = marching_cubes(vol, 0, spacing=(h, h, h)); V += lo; F = F[:, ::-1] if ((vnormals(V, F)) * (V - V.mean(0))).sum() < 0 else F
            # open the shaft on top, creases over the instep
            keep = ~(V[F][:, :, 1].min(1) > .2595); V, F = compact(V, F[keep]); N = vnormals(V, F); ins = np.exp(-(((V[:, 1] - .085) / .035) ** 2)) * np.exp(-(((V[:, 2] - an[2] - .05) / .05) ** 2)); V = V - N * (.0022 * ins * (np.sin((V[:, 2] * .6 + V[:, 1]) * 260 + V[:, 0] * 30) > .3))[:, None]; ak = np.exp(-(((V[:, 1] - .125) / .03) ** 2)); V = V + N * (.0022 * ak * np.sin(V[:, 1] * 330 + np.arctan2(V[:, 0] - an[0], V[:, 2] - an[2]) * 2))[:, None]
            tz, fi2, si = B.idx[f'toe2-1.{side}'], B.idx[f'foot.{side}'], B.idx[f'lowerleg02.{side}']
            def bw(p): 
                w = np.zeros((len(p), len(s.bones))); a = sstep(toe[2] - .025, toe[2] + .025, p[:, 2]) * (1 - sstep(.06, .10, p[:, 1])); b = sstep(.07, .135, p[:, 1] + .35 * (an[2] - p[:, 2]).clip(-.1, .02)); w[:, si] = b; w[:, tz] = a * (1 - b); w[:, fi2] = 1 - w[:, si] - w[:, tz]; return w
            s.add('boot', 'leather', V, F, bw(V), group='boots')
            # rim of the shaft
            c = an + (kn - an) * ((.262 - an[1]) / (kn[1] - an[1])); ed = V[V[:, 1] > .2555]; a = np.linspace(0, 2 * np.pi, 40, endpoint=False); ea = np.arctan2(ed[:, 0] - c[0], ed[:, 2] - c[2]); er = np.hypot(ed[:, 0] - c[0], ed[:, 2] - c[2]); o = np.argsort(ea); rr = gaussian_filter1d(np.interp(a, ea[o], er[o], period=2 * np.pi), 2, mode='wrap'); prof = [(.002, -.012), (.0055, -.006), (.0055, .004), (.001, .009), (-.005, .005), (-.007, -.02)]; Vr = np.concatenate([c + np.c_[np.sin(a) * (rr + dr), np.full(40, dy), np.cos(a) * (rr + dr)] for dr, dy in prof]); s.add('bootrim', 'leather', Vr, orient(Vr, grid_f(40, 6, True), np.r_[(Vr - c)[:160] * [1, 0, 1], np.zeros((80, 3))]), bw(Vr), group='boots', tone=.8)
            # sole, welt and heel from the outline of the boot
            low = V[V[:, 1] < .05][:, [0, 2]]; cc = np.array([(low[:, 0].min() + low[:, 0].max()) / 2, (low[:, 1].min() + low[:, 1].max()) / 2]); from scipy.spatial import ConvexHull
            res = .0015; gx = np.arange(low[:, 0].min() - .02, low[:, 0].max() + .02, res); gz = np.arange(low[:, 1].min() - .02, low[:, 1].max() + .02, res); mask = np.zeros((len(gx), len(gz))); mask[((low[:, 0] - gx[0]) / res).astype(int), ((low[:, 1] - gz[0]) / res).astype(int)] = 1
            from scipy.ndimage import binary_closing, binary_fill_holes; mk = binary_fill_holes(binary_closing(mask, iterations=8)); from skimage.measure import find_contours; ct = max(find_contours(gaussian_filter(mk.astype(float), 3), .35), key=len); ct = ct[:-1]; ct = np.c_[gx[0] + ct[:, 0] * res, gz[0] + ct[:, 1] * res]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.r_[ct, ct[:1]], axis=0), axis=1))]; t = np.linspace(0, L[-1], 90, endpoint=False); cl = np.r_[ct, ct[:1]]; ct = np.c_[np.interp(t, L, cl[:, 0]), np.interp(t, L, cl[:, 1])]; ct = gaussian_filter1d(ct, 1.5, axis=0, mode='wrap'); on = norm(np.c_[np.roll(ct[:, 1], -1) - np.roll(ct[:, 1], 1), -(np.roll(ct[:, 0], -1) - np.roll(ct[:, 0], 1))]); on *= np.sign((on * (ct - ct.mean(0))).sum())
            def slab(name, C, on, prof, tone=1.):
                m2 = len(C); VV = np.concatenate([np.c_[C[:, 0] + on[:, 0] * o1, np.full(m2, y1), C[:, 1] + on[:, 1] * o1] for o1, y1 in prof]); ff = grid_f(m2, len(prof), True); ctr = np.array([C[:, 0].mean(), prof[-1][1], C[:, 1].mean()]); k0 = (len(prof) - 1) * m2; VV = np.r_[VV, [ctr]]; ff = np.r_[ff, [[k0 + i, k0 + (i + 1) % m2, len(VV) - 1] for i in range(m2)]]; n0 = vnormals(VV, ff); 
                if n0[-1, 1] > 0: ff = ff[:, ::-1]
                s.add(name, 'sole', VV, ff, bw(VV), group='boots', tone=tone)
            slab('welt', ct, on, [(-.004, .012), (.0035, .011), (.0045, .007), (.0035, .003), (.002, .002), (.0025, -.002), (.002, -.013), (-.002, -.015)], 1.3); hz = ct[:, 1].min() + .072; hc = ct.copy(); hc[:, 1] = np.minimum(hc[:, 1], hz); slab('heel', hc, on * (ct[:, 1:] < hz), [(.003, -.012), (.003, -.016), (.0015, -.017), (.0015, -.030), (-.002, -.032)], .9)
            # tongue + laces: walk along the front midline by casting rays at the finished boot
            bm = trimesh.Trimesh(V, F, process=False); E = []
            pth = np.linspace(0, 1, 9)
            for k3, tt in enumerate(pth):
                y1 = np.interp(tt, [0, .35, 1], [.052, .098, .243]); ang = np.interp(tt, [0, .35, 1], [58, 32, 4]); o1 = np.array([an[0] * .5 + cx * .5, y1 - .045, toe[2] - .055]) if tt < .35 else an + (kn - an) * ((y1 - .02 - an[1]) / (kn[1] - an[1])); o1 = np.array([cx + (an[0] - cx) * min(1, .4 + tt), np.interp(tt, [0, .35, 1], [.02, .075, .238]), np.interp(tt, [0, .35, 1], [toe[2] - .075, an[2] + .01, (an + (kn - an) * .43)[2]])]); f0 = np.array([0, np.sin(np.radians(ang)), np.cos(np.radians(ang))]); row = []
                for x in (-.30, .30): d1 = norm(f0 + np.array([x * (1.25 if tt < .3 else 1), 0, 0])); r1 = s.cast(bm, o1[None], d1[None])[0]; row.append((o1 + d1 * r1, d1))
                E.append(row)
            w1 = lambda p: bw(np.atleast_2d(p))[0]
            def lace(a1, b1, n1, name='lace', r=.0027): t1 = np.linspace(0, 1, 7)[:, None]; pp = a1 * (1 - t1) + b1 * t1 + n1 * (.004 + .0035 * np.sin(np.pi * t1)); s.tube(name, 'lace', pp, r, bw(pp), 6, group='boots')
            for k3, row in enumerate(E):
                for p, d1 in row: a = np.linspace(0, 2 * np.pi, 11); t2 = norm(np.cross(d1, [0, 1, 0])); b2 = np.cross(d1, t2); s.tube('eyelet', 'metal', p + d1 * .0012 + (np.cos(a)[:, None] * t2 + np.sin(a)[:, None] * b2) * .0040, .0014, w1(p), 5, group='boots')
                nr = norm(row[0][1] + row[1][1])
                if k3 == 0: lace(row[0][0], row[1][0], nr)
                if k3 < len(E) - 1: lace(row[0][0], E[k3 + 1][1][0], nr); lace(row[1][0], E[k3 + 1][0][0], nr * 1.25)
            c1 = (E[-1][0][0] + E[-1][1][0]) / 2 + np.array([0, 0, .006]); wk = w1(c1); s.tube('knot', 'lace', [c1 + [-.006, 0, 0], c1 + [0, 0, .003], c1 + [.006, 0, 0]], [.003, .005, .003], wk, 8, group='boots')
            for x in (1, -1):
                t1 = np.linspace(0, 1, 16); loop = c1 + np.c_[x * (.030 * np.sin(np.pi * t1) ** .8 + .002), -.012 * t1 - .010 * np.sin(np.pi * t1) + .012 * np.sin(2 * np.pi * t1), .004 + .008 * np.sin(np.pi * t1)]; s.tube('bow', 'lace', loop, .0026, wk, 6, group='boots'); end = c1 + np.c_[x * .016 * t1, -.045 * t1 + .006 * np.sin(4 * t1), .005 + .004 * np.sin(3 * t1)]; s.tube('end', 'lace', end, .0026, wk, 6, group='boots')
            # pull tab
            ctop = np.array([c[0], .255, c[2] - rr[20] - .003]); t1 = np.linspace(0, np.pi, 12); s.tube('tab', 'trim', ctop + np.c_[0 * t1, .028 * np.sin(t1), -.005 * np.cos(t1)], .0045, w1(ctop), 8, group='boots')

    # ---- face ink: brows, lashes; hair ----
    def follow(s, p, V):
        """Give a face detail the same expression offsets as the skin beneath it."""
        ids = s.used[s.wHead[s.used] > .5]; d, i = cKDTree(s.B.v[ids]).query(V, k=4); w = 1 / (d + .001) ** 2; w /= w.sum(1, keepdims=True); p.morph = np.einsum('pk,pkmc->pmc', w, s.B.morphs[ids[i]]); return p

    def face(s, brow=1., lashes=True, drop=0., browlen=1.):
        B = s.B; hm = trimesh.Trimesh(B.v, s.bt[(s.wHead > .4)[s.bt].all(1)], process=False); hw = np.zeros(len(s.bones)); hw[B.idx['head']] = 1
        for side, sg in (('L', 1), ('R', -1)):
            e = s.J(f'eye.{side}'); V, F = [], []; r0 = np.random.default_rng(3)
            for k in range(64):
                t = k / 63; x = e[0] + sg * (-.0165 + .043 * t); y = e[1] + .0205 - drop + .0060 * np.sin(t * 2.35) - .0050 * t ** 3 + r0.normal(0, .0005); an = np.radians(np.interp(t, [0, .25, 1], [78, 42, -8]) + r0.normal(0, 6)); L = np.interp(t, [0, .3, 1], [.0055, .0085, .0065]) * r0.uniform(.8, 1.15) * browlen; th = np.interp(t, [0, .15, .6, 1], [.0008, .0010, .0009, .0005]) * brow
                y += np.interp(t, [0, .3, 1], [-.0015, -.001, 0]) * r0.uniform(-1, 1); d2 = np.array([sg * np.cos(an), np.sin(an)]); p2 = np.array([d2[1], -d2[0]]) * th; q = [np.array([x, y]) + p2 * a1 + d2 * L * b1 for a1, b1 in ((-1, 0), (1, 0), (.8, .5), (-.8, .5), (0, 1))]; r = s.cast(hm, np.array([[a1[0], a1[1], .05] for a1 in q]), np.tile([0, 0, 1.], (5, 1))); o = len(V); V += [[a1[0], a1[1], .05 + rr + .0010] for a1, rr in zip(q, r)]; F += [[o, o + 1, o + 2], [o, o + 2, o + 3], [o + 3, o + 2, o + 4]]
            s.follow(s.add('brow', 'brow', np.array(V), np.array(F), np.repeat(hw[None], len(V), 0)), np.array(V))
        for i, g in enumerate([] if not lashes else sorted({g for g in B.groups if 'eyelashes' in g})):
            f = tris([f for f, gg in zip(B.faces, B.groups) if gg == g]); v, f, W = compact(B.v, f, B.W); 
            if W.sum(1).min() < .5: W = W * 0; W[:, B.idx['head']] = 1
            s.follow(s.add('lash', 'lash', v, f, W), v)
        s.mouth()

    def mouth(s):
        """What an open mouth shows: a dark hollow, a tongue and two rows of teeth. The nail channel tells them apart (0, .5, 1)."""
        B = s.B; hw = s.headw(); hf = s.bt[(s.wHead > .4)[s.bt].all(1)]; hm = trimesh.Trimesh(B.v, hf, process=False); lips = B.lips > .25; lp = B.v[lips]; half = np.abs(lp[:, 0]).max()
        # the skin folds back inside the lips; the slit lies between what stays and what drops when the mouth opens
        near = np.zeros(B.n, bool); near[np.unique(hf)] = True; near &= (np.abs(B.v[:, 0]) < .004) & (B.v[:, 1] > lp[:, 1].min() - .012) & (B.v[:, 1] < lp[:, 1].max() + .008) & (B.v[:, 2] > lp[:, 2].min() - .012)
        ids = np.nonzero(near)[0]; OP = B.morphNames.index('open'); drop = B.morphs[ids, OP, 1] < -.012; yc = (B.v[ids[drop], 1].max() + np.min([y for y in B.v[ids[~drop], 1] if y > B.v[ids[drop], 1].max() - .001])) / 2; zf = B.v[ids, 2].min(); low = B.morphs[ids[drop]].mean(0); keep = np.zeros((len(low), 3)); keep[:, 2] = np.minimum(low[:, 2], 0); keep[OP] = low[OP]
        for q in ('smileL', 'smileR'): keep[B.morphNames.index(q), 2] -= .0032  # the corners travel back when she smiles: the teeth make room
        low = keep
        def behind(V, gap):  # nothing may come through the face
            o = np.c_[V[:, :2], np.full(len(V), zf - .035)]; loc, ri, _ = hm.ray.intersects_location(o, np.tile([0, 0, 1.], (len(o), 1)), multiple_hits=True); r = np.full(len(o), 9.); np.minimum.at(r, ri, loc[:, 2]); V[:, 2] = np.minimum(V[:, 2], r - gap); return V
        def widen(p, teeth):  # the hollow and the teeth grow as wide as the smile that shows them, each side with its own corner
            p.morph = p.morph.copy(); x = p.v[:, 0] / half
            for side in (1, -1):
                c = np.argmax(np.where(lips, B.v[:, 0] * side, -1)); m = np.clip(x * side, 0, 1.2)
                for i, q in enumerate(B.morphNames):  # whatever pulls the corner of the lips takes them along: a smile, an "ee", a sneer
                    d = B.morphs[c, i]; out = max(0, d[0] * side)
                    if q == 'open' or np.abs(d).max() < 2e-4: continue
                    p.morph[:, i, 0] += side * m * out * ((1.25 if teeth else 1.45) if q[:5] == 'smile' else (1.9 if teeth else 2.3)); p.morph[:, i, 1] += d[1] * m ** 2 * (.5 if teeth else .8)
                    if q in ('smileL', 'smileR') and q[-1] == 'LR'[side < 0]: p.morph[:, i, 2] += .0034 * (1 - .5 * m) if teeth else .0034 - .0062 * m
                    elif not teeth: p.morph[:, i, 2] -= .25 * out * m
        def put(V, F, k, move):
            p = s.add('hole', 'mouth', V, F, np.repeat(hw[None], len(V), 0)); p.nail = np.full(len(V), k); p.morph = np.repeat(np.asarray(move)[None], len(V), 0)
            widen(p, k == 1)
        a = np.linspace(-1.25, 1.25, 33); w = half * .98; zero = keep * [0, 0, 1.]; zero[OP] = 0
        for top, bot, back, move in ((.0100, -.0012, .0012, zero), (-.0040, -.0130, .0030, low)):
            rows = np.linspace(top, bot, 4); V = np.concatenate([np.c_[w * np.sin(a), yc + y - .0010 * np.cos(a) * (back < .002), zf - back - .018 * (1 - np.cos(a))] for y in rows]); V = behind(V, .0010); m = len(a)
            F = np.array([t for r in range(3) for c in range(m - 1) for t in ((r * m + c, (r + 1) * m + c, r * m + c + 1), (r * m + c + 1, (r + 1) * m + c, (r + 1) * m + c + 1))]); put(V, F, 1., move)
        b = trimesh.creation.icosphere(3); n = b.vertices; f = b.faces
        put(np.array([0, yc - .0085, zf - .016]) + n * [w * .62, .0050, .0125], f, .5, low * .72)
        f2 = f[n[f].mean(1)[:, 2] < .30]; v, f2, _ = compact(np.array([0, yc - .003, zf - .008]) + n * [half * 1.35, .021, .026], f2, n); v = behind(v, .0015); far = np.abs(v[:, 0]) / half; v[:, 2] -= .012 * np.clip(far - .85, 0, 1); v[:, 0] = np.clip(v[:, 0], -half * 1.12, half * 1.12); p = s.add('hole', 'mouth', v, f2, np.repeat(hw[None], len(v), 0)); sink = sstep(yc + .004, yc - .012, v[:, 1]); p.morph = sink[:, None, None] * low[None]; widen(p, False)

    def whiskers(s, style='thick'):
        B = s.B; hm = trimesh.Trimesh(B.v, s.bt[(s.wHead > .4)[s.bt].all(1)], process=False); hw = s.headw(); lp = B.v[B.lips > .25]; y0 = np.percentile(lp[:, 1], 92); half = np.abs(lp[:, 0]).max(); r0 = np.random.default_rng(5); n, L, w, up, lift = dict(thin=(26, .0085, .0015, .0100, .002), thick=(40, .019, .0030, .0110, .005), walrus=(46, .030, .0034, .0125, .007))[style]; Vs, Fs, k = [], [], 0
        for sg in (1, -1):
            for q in range(n):
                u = q / (n - 1); x0 = sg * (.001 + u * half * (.92 if style != 'thin' else .80)); yy = y0 + up * (1 - .45 * u) * r0.uniform(.55, 1.0) if style != 'thin' else y0 + up * (.9 - .5 * u) * r0.uniform(.9, 1.1); d = norm(np.array([sg * (.45 + .9 * u), -.62 - (.25 if style == 'walrus' else 0), 0])); t = np.linspace(0, 1, 6); P = np.c_[x0 + d[0] * L * t, yy + d[1] * L * t + .35 * L * t * t * u, np.full(6, .05)]; z = s.cast(hm, P, np.tile([0, 0, 1.], (6, 1))) + .05; P[:, 2] = np.maximum.accumulate(z[::-1])[::-1] + lift * np.sin(np.pi * (.25 + .6 * t)) + .001; T = norm(np.gradient(P, axis=0)); sd = norm(np.cross(T, [0, 0, 1.])); wd = w * np.interp(t, [0, .3, 1], [.7, 1, .15]); V = np.concatenate([[P[i] - sd[i] * wd[i], P[i] + [0, 0, wd[i] * .8], P[i] + sd[i] * wd[i], P[i] - [0, 0, wd[i] * .5]] for i in range(6)]); Vs.append(V); Fs.append(orient(V, grid_f(4, 6, True), V - np.repeat(P, 4, 0)) + k); k += len(V)
        V = np.concatenate(Vs); s.follow(s.add('whisker', 'whisker', V, np.concatenate(Fs), np.repeat(hw[None], len(V), 0), tone=np.repeat(r0.uniform(.75, 1.2, 2 * n), 24)), V)

    def hair(s, style='bob', cloth=None):
        from outfit import NODES
        B = s.B; hw = np.zeros(len(s.bones)); hw[B.idx['head']] = 1; hd = s.wHead > .4; hf = s.bt[hd[s.bt].all(1)]; hm = trimesh.Trimesh(B.v, hf, process=False); c = s.J('head') + np.array([0, .055, -.012]); eyeY = s.J('eye.L')[1]
        def dirs(az, el): return np.stack([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)], -1)
        def rad(D): return s.cast(hm, np.repeat(c[None], len(D), 0), D)
        # skull radius map
        na, ne = 72, 40; A = np.linspace(-np.pi, np.pi, na, endpoint=False); E = np.linspace(-1.15, np.pi / 2, ne); M = np.array([rad(dirs(A, np.full(na, e))) for e in E]); M = gaussian_filter(M, (1.2, 1.5), mode=('nearest', 'wrap')); from scipy.interpolate import RegularGridInterpolator; I = RegularGridInterpolator((E, np.r_[A, np.pi]), np.c_[M, M[:, 0]], bounds_error=False, fill_value=None)
        R = lambda D: I(np.c_[np.arcsin(np.clip(D[:, 1], -1, 1)), np.arctan2(D[:, 0], D[:, 2])]); HL = dict(wavy=[.66, .63, .38, .06, -.16, -.50, -.62], bob=[.62, .58, .30, .02, -.18, -.50, -.62], tail=[.66, .62, .36, .05, -.16, -.46, -.55], bun=[.62, .59, .40, .08, -.14, -.42, -.50], slick=[.60, .66, .44, .06, -.16, -.46, -.55], sides=[1.2, 1.2, .6, .05, -.16, -.46, -.55], crop=[.72, .70, .42, .05, -.16, -.44, -.52]); HL = HL.get(style, HL['wavy']); hl = lambda az: np.interp(np.abs(az), [0, .5, .95, 1.25, 1.6, 2.2, np.pi], HL); hh = lambda az: np.interp(np.abs(az), [0, 1.0, 1.35, 2.0, np.pi], [.0, .30, .42, .48, .52]) if style == 'sides' else 0 * az + np.pi / 2 - .001  # hairline elevation
        # cap
        nv = 22; a = np.linspace(-np.pi, np.pi, na, endpoint=False); V = []
        for t in np.linspace(0, 1, nv): e = np.minimum(hl(a), hh(a)) * (1 - t) + hh(a) * t; D = dirs(a, e); V.append(c + D * (R(D) + (.006 + .006 * t if style != 'sides' else np.where(hl(a) < hh(a), .005 * np.sin(np.pi * min(1, t + .1)) - .003 * (t > .95), -.010)))[:, None])
        V = np.concatenate(V); p = s.add('haircap', 'hair', V, orient(V, grid_f(na, nv, True), V - c), np.repeat(hw[None], len(V), 0), tone=.78); p.center = c; p.hair = np.c_[np.tile(np.abs((np.arange(na) % 8) - 4) / 4, nv), np.repeat(np.linspace(0, 1, nv), na)]
        r0 = np.random.default_rng(21); part = np.array([.030, 0, 0]); s.guides = []; s.skull = dict(c=c, el=[-1.15, np.pi / 2], r=M)
        def guide(P, width, free, kind, layer): # one lock: a curve, how wide it is, and how freely each point of it moves (0 = lies on the scalp, 1 = hangs)
            P = np.asarray(P); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; u = np.linspace(0, d[-1], dict(wavy=14, rabo=14, tranca=30).get(style, NODES)); f = np.broadcast_to(np.asarray(free, float), len(P)); s.guides.append(dict(p=np.stack([np.interp(u, d, P[:, k]) for k in range(3)], 1), free=np.interp(u, d, f).clip(0, 1), width=width, layer=layer, tone=r0.uniform(.88, 1.12) * (.86 + 12 * min(layer, .018)), kind=kind))
        hem = lambda q: eyeY - .134 - .10 * max(0, q[2] - c[2]) + .052 * sstep(c[2] - .005, c[2] - .075, q[2]) + r0.uniform(-.0035, .0035)  # a bob is cut in one line, short at the nape and longer towards the face
        brow = lambda x: eyeY + np.interp(abs(x + .004), [0, .030, .050, .064, .074], [.036, .032, .023, .008, -.020]) + r0.uniform(-.006, .005)  # and so is the fringe, just above the eyebrows
        def clump(az, el, length, width, layer, kind):
            D = dirs(np.array([az]), np.array([el])); p = c + D[0] * (R(D)[0] + .004); px = p[0] - part[0]; n = D[0]; 
            comb = np.array([np.sign(px) * (1.0 if abs(az) < 1.7 else max(.12, 1.0 - 1.1 * (abs(az) - 1.7))), -.15 if abs(az) < 1.7 else -.5, .25 if abs(az) < 1.3 else -.35]) if kind != 'fringe' else (np.array([-.55 if az < .35 else .35, -.4, 1.0]) if style != 'bob' else np.array([-.42 + .75 * sstep(.10, .60, az), -.4, 1.0])); d = norm(comb - n * (comb @ n)); d = norm(d + n * (.16 if el < 1. else .04)); st = .011; ns = max(5, int(length / st)); P = [p]; 
            for k in range(ns):
                t = k / ns; g = np.array([0, -1., 0]); curl = np.array([-np.sign(P[-1][0] - c[0]) * .55, 0, .18]) * sstep(.55, 1, t) if kind != 'fringe' else np.array([.35 * np.sign(az - .3), 0, .0]) * t; d = norm(d * .66 + g * (.34 + .10 * t) + curl * .34 + r0.normal(0, .035, 3)); q = P[-1] + d * st
                rel = q - c; l = np.linalg.norm(rel); DD = rel / l; mn = R(DD[None])[0] + layer * (.75 + .45 * np.sin(np.pi * min(1, t + .15))) + (.012 if q[1] < eyeY - .03 and kind != 'fringe' else 0)
                if q[1] < eyeY - .07: mn = max(mn, .074)
                if l < mn: q = c + DD * mn; d = norm(q - P[-1])
                if style == 'bob' and (q[1] < brow(q[0]) if kind == 'fringe' else q[1] < hem(q)): break
                if q[2] > c[2] + .045 and abs(q[0]) < .046 and q[1] < eyeY + .022 + .010 * np.sin(az * 23): break
                P.append(q)
            if len(P) < 5: return
            P = gaussian_filter1d(np.array(P), 1.0, axis=0, mode='nearest'); t = np.linspace(0, 1, len(P)); hang = sstep(eyeY + .075, eyeY - .045, P[:, 1])
            guide(P, width, .16 * t + .30 * t * layer / .018 + .62 * hang * t ** .7 if kind != 'fringe' else (.42 if style != 'bob' else .24) * t ** 1.4, kind, layer)
        def rib(P, width, out=None, q=None): guide(P, width, .0 if q is None else q, 'tail' if q is not None else 'held', .01)
        def comb(az, el, want, length, width, layer, stop=None):
            D = dirs(np.array([az]), np.array([el]))[0]; p = c + D * (R(D[None])[0] + .004); d = None; P = [p]; st = .010
            for k in range(int(length / st)):
                rel = P[-1] - c; n = norm(rel); g = want(P[-1]); g = norm(g - n * (g @ n) * .9); d = norm(g + n * .12) if d is None else norm(d * .6 + g * .4 + r0.normal(0, .03, 3)); q = P[-1] + d * st; rel = q - c; l = np.linalg.norm(rel); mn = R((rel / l)[None])[0] + layer * (.7 + .5 * np.sin(np.pi * min(1, k * st / length + .1)))
                q = c + rel / l * mn if l < mn or l > mn + .006 else q; P.append(q)
                if stop is not None and np.linalg.norm(q - stop) < .034: break
            if len(P) > 4: rib(gaussian_filter1d(np.array(P), 1.0, axis=0, mode='nearest'), width)
        def wave(az, el, length, width, layer, amp=.009, lam=.060, stop=None, kind='side'):
            """A lock of loose waves: combed away from a deep side parting, over the brow on one side and off the face on the other, then down."""
            D = dirs(np.array([az]), np.array([el]))[0]; p = c + D * (R(D[None])[0] + .004); big = p[0] > c[0] + part[0] * (1 - sstep(1.6, 2.4, abs(az))); front = sstep(1.5, .5, abs(az)); st = .010; P = [p]
            d = np.array([1., .10, .30 * front - .25 * (1 - front)]) if big else np.array([-1., -.10, -.12]); d = d * [1 - .85 * sstep(1.7, 2.7, abs(az)), 1, 1] + [0, -.6 * sstep(1.5, 2.4, abs(az)) - 1.2 * sstep(.45, .0, el), 0]; d = norm(d - D * (d @ D)); d = norm(d + D * (.26 * sstep(.5, 1.1, el) + .08))
            for k in range(int(length / st)):
                q = P[-1]; out = norm((q - c) * [1, 0, 1]); low = sstep(eyeY + .02, eyeY - .10, q[1]); d = norm(d * .74 + np.array([0, -1., 0]) * (.20 + .16 * min(1, k * st / .10)) + out * .055 * low + r0.normal(0, .02, 3)); q = q + d * st
                rel = q - c; l = np.linalg.norm(rel); mn = R((rel / l)[None])[0] + layer * (.55 + .60 * np.sin(np.pi * min(1, (k + 2) * st / .16))) + .006 * low; mn = max(mn, .078) if q[1] < eyeY - .07 and style != 'curto' else mn; q = c + rel / l * mn if l < mn else q
                if q[2] > c[2] + .02 and kind == 'side':  # it frames the face and stays off it
                    x = np.interp(q[1] - eyeY, [-.10, -.05, .0, .035, .065, .095], [.056, .061, .063, .050, .016, -.2]) if q[0] > c[0] else np.interp(q[1] - eyeY, [-.10, -.05, .0, .04, .075, .10], [.056, .060, .063, .064, .054, -.2]); sg = 1 if q[0] > c[0] else -1
                    if abs(q[0]) < x: q[0] = sg * (abs(q[0]) + min(.011, x - abs(q[0])))
                if stop is not None and q[1] < stop: break
                P.append(q)
            if len(P) < 6: return
            P = gaussian_filter1d(np.array(P), 1.1, axis=0, mode='nearest'); S = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; T = norm(np.gradient(P, axis=0)); o = norm((P - c) * [1, .3, 1]); o = norm(o - T * (o * T).sum(1)[:, None]); sd = np.cross(T, o)
            ph = 2 * np.pi * S / (lam * r0.uniform(.9, 1.15)) + 1.6 * np.sin(az * 2.5) + r0.uniform(-.6, .6); a = amp * sstep(.03, .13, S) * r0.uniform(.75, 1.25); e = sstep(S[-1] - .05, S[-1], S) ** 2; P = P + sd * (a * np.sin(ph) + e * r0.uniform(-.016, .016) * tips)[:, None] + o * (a * .75 * (1 + np.cos(ph)) + e * r0.uniform(-.002, .024) * tips)[:, None]
            t = np.linspace(0, 1, len(P)); hang = sstep(eyeY + .075, eyeY - .045, P[:, 1]); guide(P, width, .14 * t + .25 * t * layer / .02 + .60 * hang * t ** .7 if kind == 'side' else .30 * t ** 1.3, kind, layer)
        tips = .15 if style in ('rabo', 'coque', 'tranca', 'curto') else 1.  # how much the ends of the waves turn out
        if style == 'wavy':
            part[0] = -.032; end = lambda az: eyeY - .146 + .006 * sstep(2.0, 2.9, abs(az)) - .020 * (az > 0) * sstep(2.4, 1.6, az) + r0.uniform(-.018, .018)
            for e0, n, ln, wd, ly in ((-.45, 34, .12, .0090, .003), (-.15, 40, .18, .0090, .005), (.15, 42, .23, .0085, .0075), (.45, 46, .27, .0080, .010), (.78, 46, .31, .0078, .0125), (1.05, 38, .34, .0078, .015), (1.28, 26, .36, .0078, .017)):
                for k in range(n):
                    az = -np.pi + 2 * np.pi * (k + r0.uniform(-.35, .35)) / n; el = max(e0 + r0.uniform(-.07, .07), hl(az) + .02)
                    if abs(az) < 1.15 and e0 < .7: continue
                    wave(az, el, ln * 1.1, wd * r0.uniform(.85, 1.2), ly, .0105 * (.6 + .4 * (ly > .007)), .088, end(az))
            for x in np.linspace(-.30, 1.15, 26): wave(x + r0.uniform(-.02, .02), hl(x) + r0.uniform(.02, .10), .34, .0085 * r0.uniform(.85, 1.15), .008 + .010 * r0.random(), .011, .090, end(1.))  # what sweeps over the brow
            for x in np.linspace(-1.2, -.42, 14): wave(x + r0.uniform(-.02, .02), hl(x) + r0.uniform(.02, .10), .30, .0085, .006 + .007 * r0.random(), .010, .086, end(-1.))
            for x in np.linspace(-1.36, -1.0, 12): wave(x, min(.42, hl(x) + .06 + .2 * r0.random()), .26, .0085, .006 + .008 * r0.random(), .009, .086, end(-1.))  # in front of the ear
            for q, x in enumerate(np.linspace(np.pi - .62, np.pi + .62, 30)): wave((x + np.pi) % (2 * np.pi) - np.pi, (.10, .45, .80)[q % 3], .34, .0092, (.007, .011, .015)[q % 3], .008, .088, end(3.) + .004)  # enough of it at the nape
            for x in np.linspace(-1.27, -1.08, 7):  # and what hangs down along the cheek
                a = hl(x) - .02 + .10 * r0.random(); El = np.linspace(a, -.62, 11); D = dirs(np.linspace(x, x - .10, 11), El); Q = c + D * (R(D) + .007 + .008 * np.sin(np.linspace(0, np.pi, 11)))[:, None]; n = max(2, int((Q[-1, 1] - end(-1.)) / .012)); Q = np.r_[Q, Q[-1] + np.arange(1, n + 1)[:, None] * [-.0012, -.012, 0]]; f = np.linspace(0, 1, len(Q)); w0 = r0.uniform(0, 6)
                Q[:, 0] += -.0045 * f * (1 + np.sin(f * 11 + w0)); Q[:, 2] += .007 * f * np.cos(f * 11 + w0); guide(Q, .0080, .10 * f + .55 * sstep(eyeY + .06, eyeY - .06, Q[:, 1]) * f ** .7, 'side', .010)
            for a0, a1, y, w in ((-.24, .16, .030, .0040), (-.16, .30, .020, .0050), (-.08, .40, .026, .0045), (.02, .50, .012, .0050), (.12, .58, .018, .0045)):  # loose strands across the forehead
                t = np.linspace(0, 1, 16); e1 = np.arcsin(np.clip((eyeY + y - c[1]) / .105, -1, 1)); A = a0 + (a1 - a0) * (t ** 1.2 + .10 * np.sin(t * 5.5)); El = (hl(a0) + .03) * (1 - t) + e1 * t; D = dirs(A, El); guide(c + D * (R(D) + .004 + .010 * np.sin(np.pi * t ** .8) + .003 * t)[:, None], w, .22 * t ** 1.5, 'fringe', .010)
        elif style in ('rabo', 'coque', 'tranca', 'curto'):
            part[0] = -.032; j = lambda q: r0.uniform(-q, q); short = style == 'curto'
            tie = c + dict(rabo=np.array([.004, .070, -.104]), coque=np.array([0, -.012, -.118]), tranca=np.array([-.058, -.050, -.074]), curto=np.zeros(3))[style]
            if not short:
                tie = c + norm(tie - c) * (R(norm(tie - c)[None])[0] + dict(rabo=.018, coque=.004, tranca=.010)[style])
                # combed back loosely: up from the nape, back from the temples, with some height on the crown
                want = lambda q: norm(tie - q + np.array([0, .035, 0]) * (q[2] > c[2] - .02))
                for ly, sh, n in ((.005, .0, 64), (.010, .10, 64), (.015, .22, 60), (.018, .42, 44)):
                    for az in np.linspace(-np.pi, np.pi, n, endpoint=False): comb(az + j(.04), hl(az) + (.0 if ly < .007 else .03) + sh * 2.2, want, .34, .0085, ly * (1 + .25 * np.cos(az)), tie)
            else:
                nape = lambda az: eyeY + .050 - .080 * sstep(.80, 1.32, abs(az)) - .058 * sstep(1.7, 2.5, abs(az)) + j(.008)  # off the face, over the ear, long at the nape
                for e0, n, ln, wd, ly in ((-.45, 40, .055, .0080, .003), (-.20, 44, .075, .0080, .005), (.10, 46, .100, .0080, .0075), (.40, 48, .130, .0078, .0105), (.72, 48, .165, .0078, .0135), (1.02, 40, .190, .0078, .0165), (1.28, 26, .200, .0078, .0185)):
                    for k in range(n):
                        az = -np.pi + 2 * np.pi * (k + j(.35)) / n; el = max(e0 + j(.07), hl(az) + .02)
                        if abs(az) < 1.15 and e0 < .7: continue
                        wave(az, el, ln * r0.uniform(.9, 1.15), wd * r0.uniform(.85, 1.2), ly, .0075, .066, nape(az))
            # the fringe: from the parting down over the brow and on past the temple, where the comb takes it along
            def sweep(keys, width, layer, end): az, y = np.array(keys, float).T; t = np.linspace(0, 1, 22); k = np.linspace(0, 1, len(az)); from_ = __import__('scipy.interpolate', fromlist=['x']).PchipInterpolator; A, Yv = from_(k, az)(t), from_(k, y)(t); El = np.arcsin(np.clip((eyeY + Yv - c[1]) / .108, -.98, .98)); D = dirs(A, El); guide(c + D * (R(D) + .004 + layer * np.sin(np.pi * np.clip(.12 + t * .80, 0, 1)) ** .6)[:, None], width, end * sstep(.1, 1, t), 'fringe', layer)
            top = lambda x: eyeY * 0 + c[1] - eyeY + .108 * np.sin(hl(x) + r0.uniform(.03, .22))
            for q, u in enumerate(np.linspace(0, 1, 46)):  # u: 0 lies highest on the forehead, 1 comes down to the eyebrow
                x = -.30 + .75 * r0.random() * (1 - .55 * u); dy = .064 - .034 * u + j(.004); ly = .006 + .011 * r0.random()
                sweep([(x, top(x)), (x + .30, dy + .020), (.78 + .1 * u, dy - .004), (1.16, dy - .030)] + ([(1.60, .012 + j(.012)), (2.05, .034)] if not short else [(1.36, dy - .054)]), .0080 * r0.uniform(.85, 1.2), ly, .10)
            for q, u in enumerate(np.linspace(0, 1, 26)):
                x = -.34 - .30 * r0.random(); dy = .062 - .022 * u + j(.004)
                sweep([(x, top(x)), (-.76, dy + .012), (-1.12, dy - .026)] + ([(-1.60, .010 + j(.012)), (-2.05, .034)] if not short else [(-1.36, dy - .052)]), .0080 * r0.uniform(.85, 1.2), .006 + .010 * r0.random(), .08)
            if not short:  # and a few locks that got away, in front of the ears
                for sg, n, low in ((1, 3, -.100), (-1, 3, -.080)):
                    for q in range(n):
                        x = sg * (1.12 + .045 * q); a = hl(x) + .04; El = np.linspace(a, -.55, 11); D = dirs(np.linspace(x, x - sg * .06, 11), El); Q = c + D * (R(D) + .006 + .006 * np.sin(np.linspace(0, np.pi, 11)))[:, None]; m = max(2, int((Q[-1, 1] - (eyeY + low)) / .012)); Q = np.r_[Q, Q[-1] + np.arange(1, m + 1)[:, None] * [sg * .0006, -.012, .0004]]; f = np.linspace(0, 1, len(Q)); w0 = r0.uniform(0, 6); Q[:, 0] += sg * .0062 * f * (1 + np.sin(f * 9 + w0)); Q[:, 2] += .005 * f * np.cos(f * 9 + w0); guide(Q, .0036, .10 * f + .55 * sstep(eyeY + .06, eyeY - .06, Q[:, 1]) * f ** .7, 'side', .010)
            ax = norm(tie - c) if not short else None
            if style == 'rabo':
                x = norm(np.cross(ax, [1, 0, .001])); y = np.cross(ax, x); s.ribbon = dict(at=tie - ax * .003, ax=ax, r=.0215, g=-1, k=0)
                for q in range(64):
                    a0 = r0.uniform(0, 2 * np.pi); sp = r0.uniform(.2, 1.); L = r0.uniform(.24, .33); t = np.linspace(0, 1, 26); x0 = np.array([np.cos(a0) * sp, 0, np.sin(a0) * sp]); ph = .8 * np.sin(a0) + j(.4)
                    P = tie + np.outer(np.sin(np.minimum(t * 1.35, 1) * np.pi * .5), [x0[0] * .058, 0, -.052 + x0[2] * .032]) + np.outer(t ** 1.3 * -L, [0, 1, 0]) + np.outer(.034 * np.sin(np.pi * np.minimum(t * 2.4, 1)), [0, 1, -.3]) + .012 * np.c_[np.sin(t * 15 + ph), 0 * t, .7 * np.cos(t * 15 + ph)] * sstep(.15, .6, t)[:, None]; P[:, [0, 2]] -= np.outer(sstep(.6, 1, t), (P[-1] - tie)[[0, 2]] * .30); guide(P, .0098, .75 * sstep(.08, 1, t), 'tail', .012)
            elif style == 'coque':  # a low knot, wound twice, with an end or two sticking out
                x = norm(np.cross(ax, [1, 0, .001])); y = np.cross(ax, x); o = tie + ax * .012
                for q in range(56):
                    r1 = (.050, .036, .022)[q % 3]; h1 = (.004, .016, .025)[q % 3]; a0 = q * .73; tt = a0 + np.linspace(0, 2.9, 18); th = .011 * np.sin(q * 2.4 + tt * 1.6); rr = r1 + th * .8; P = o + rr[:, None] * (np.cos(tt)[:, None] * x * 1.12 + np.sin(tt)[:, None] * y * .92) + ax * (h1 + .009 * np.cos(q * 2.4 + tt * 1.6))[:, None]; rib(P, .0082)
                for q in range(5): a0 = -.6 + q * .5; d0 = np.cos(a0) * x + np.sin(a0) * y; t = np.linspace(0, 1, 10)[:, None]; guide(o + d0 * (.040 + .030 * t) + ax * .016 + np.array([0, -.022, 0]) * t ** 2, .0030, t[:, 0] * .5, 'wisp', .012)
            elif style == 'tranca':  # one plait, brought forward over the shoulder
                pts = c + np.array([[-.058, -.050, -.074], [-.070, -.085, -.066], [-.082, -.120, -.036], [-.088, -.150, .004], [-.086, -.182, .044], [-.080, -.222, .074], [-.076, -.270, .090], [-.074, -.330, .096]]); pts[0] = tie
                from scipy.interpolate import splprep, splev
                C = np.array(splev(np.linspace(0, 1, 60), splprep(pts.T, s=0)[0])).T
                if cloth is not None:  # it lies on the collar and on the chest
                    f = lambda P: cloth(P); e3 = np.eye(3) * .006
                    for _ in range(60):
                        d = f(C); N = norm(np.stack([f(C + a) - f(C - a) for a in e3], 1) + [0, 0, 1e-6]); C = C + N * np.clip(.0215 - d, 0, .006)[:, None] * sstep(0, .12, np.linspace(0, 1, 60))[:, None]; C[1:-1] = .6 * C[1:-1] + .2 * (C[:-2] + C[2:])
                L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; T = norm(np.gradient(C, axis=0)); O = norm((C - c) * [1, .2, 1] + [0, 0, .06]); O = norm(O - T * (O * T).sum(1)[:, None]); Sd = np.cross(T, O); u = L / L[-1]; body_ = sstep(.02, .14, u) * (1 - sstep(.86, .90, u)); thin = 1 - .30 * u; loose = sstep(.90, 1, u); fr = .60 * sstep(.10, 1, u)
                guide(C, .0050, fr, 'tail', .010); s.ribbon = dict(at=C[int(np.searchsorted(u, .885))], ax=T[int(np.searchsorted(u, .885))], r=.0092, g=len(s.guides) - 1, k=float(.885 * 29))
                for q in range(3):
                    w = 2 * np.pi * (L / .088 + q / 3); mid = C + (Sd * (np.sin(w) * .0125)[:, None] + O * (np.sin(2 * w) * .0068)[:, None]) * (body_ * thin)[:, None]
                    for m in range(16): a0 = m * 2.4; r1 = .0082 * np.sqrt((m + .5) / 16); guide(mid + (Sd * np.cos(a0) * 1.0 + O * np.sin(a0) * .9) * (r1 * (thin * (1 - .45 * np.exp(-((u - .885) / .03) ** 2)) + .5 * loose))[:, None], .0046, fr, 'tail', .010 + .004 * np.sin(a0))
        elif style == 'bob':
            for ring, (e0, n, ln, wd, ly) in enumerate([(-.45, 34, .085, .009, .005), (-.15, 40, .135, .009, .008), (.15, 42, .180, .0095, .011), (.45, 42, .215, .010, .014), (.78, 38, .245, .010, .0165), (1.05, 30, .270, .0105, .0185)]):
                for k in range(n):
                    az = -np.pi + 2 * np.pi * (k + .5 * (ring % 2) + r0.uniform(-.3, .3)) / n; el = max(e0 + r0.uniform(-.06, .06), hl(az) + .03)
                    if abs(az) < (1.12 if ring < 3 else .98): continue
                    clump(az, el, ln * r0.uniform(1.10, 1.22), wd * r0.uniform(.9, 1.2), ly, 'side')
            for e0, n, wide, ly in ((.70, 34, 1.06, .0045), (.84, 34, 1.04, .0070), (.99, 30, 1.00, .0095), (1.15, 26, .95, .0125)):
                for x in np.linspace(-wide, wide, n): clump(x + r0.uniform(-.02, .02), max(e0 + r0.uniform(-.03, .03), hl(x) + .02), .20, .0078 * r0.uniform(.9, 1.2), ly, 'fringe')
            for x in np.linspace(1.0, 1.4, 7):
                for sg in (1, -1): clump(sg * x, 1.16, .30, .0100, .0165, 'side'); clump(sg * x, .62, .30, .0095, .0080, 'side')
        elif style in ('tail', 'bun'):
            tie = c + (np.array([0, .078, -.098]) if style == 'tail' else np.array([0, .040, -.118])); tie = c + norm(tie - c) * (R(norm(tie - c)[None])[0] + (.018 if style == 'tail' else .002)); want = lambda q: norm(tie - q)
            for ly, sh in ((.006, .0), (.012, .10), (.017, .22)):
                for az in np.linspace(-np.pi, np.pi, 58, endpoint=False): comb(az + r0.uniform(-.04, .04), hl(az) + (.0 if ly < .007 else .03) + sh * 2.2, want, .30, .0085, ly, tie)
            if style == 'bun':
                ax = norm(tie - c); x = norm(np.cross(ax, [1, 0, .001])); y = np.cross(ax, x); o = tie + ax * .012
                for q in range(34): tt = np.linspace(0, 2.6, 16) + q * .83; ph = np.linspace(.15, 1.45, 16) if q % 2 else np.linspace(.35, 1.3, 16)[::-1]; rr = .041 * (1 + .04 * np.sin(q * 3)); P = o + rr * (np.cos(tt)[:, None] * x * np.sin(ph)[:, None] + np.sin(tt)[:, None] * y * np.sin(ph)[:, None] + ax * (np.cos(ph)[:, None] * .85 + .1)); rib(P, .0068, P - o)
            else:
                for q in range(46):
                    a0 = r0.uniform(0, 2 * np.pi); sp = r0.uniform(.2, 1.); L = r0.uniform(.17, .25); t = np.linspace(0, 1, 18); x0 = np.array([np.cos(a0) * sp, 0, np.sin(a0) * sp]); P = tie + np.outer(np.sin(t * np.pi * .5), [x0[0] * .055, 0, -.050 + x0[2] * .030]) + np.outer(t ** 1.35 * -L, [0, 1, 0]) + np.outer(.030 * np.sin(np.pi * np.minimum(t * 2.2, 1)), [0, 1, -.3]) + .009 * np.c_[np.sin(t * 13 + a0), 0 * t, np.cos(t * 13 + a0)] * t[:, None]; rib(P, .0095, P - tie + [0, .05, .02], sstep(.1, 1, t))
                a = np.linspace(0, 2 * np.pi, 22); ax = norm(tie - c); x = norm(np.cross(ax, [1, 0, .001])); y = np.cross(ax, x); s.tube('ribbon', 'tie', tie - ax * .004 + (np.cos(a)[:, None] * x + np.sin(a)[:, None] * y) * .023, .0085, hw, 8)
            if style == 'tail':
                for x in np.linspace(-.80, .80, 26): clump(x + r0.uniform(-.03, .03), .84 + r0.uniform(-.05, .05), np.interp(abs(x), [0, .45, .8], [.055, .072, .105]) * r0.uniform(.85, 1.1), .0062, .009, 'fringe')
                for sg in (1, -1):
                    for q in range(3): clump(sg * (1.08 + .06 * q), .45, .11, .0050, .004, 'side')
        elif style == 'slick':
            want = lambda q: norm(np.array([-(q[0] - c[0]) * 2.2 + .25 * np.sign(q[0] - .028) * (q[2] > c[2]), -.30, -1.]))
            for ly, sh in ((.006, 0), (.011, .12), (.015, .26)):
                for az in np.linspace(-np.pi, np.pi, 60, endpoint=False): comb(az + r0.uniform(-.03, .03), hl(az) + (.0 if ly < .007 else .03) + sh, want, r0.uniform(.17, .23) if abs(az) < 1.6 else .09, .0085, ly + .008 * max(0, np.cos(az)))
            for x in np.linspace(-.9, .9, 34): comb(x, 1.15 + r0.uniform(-.12, .12), want, r0.uniform(.15, .20), .0085, .016)
        else:
            want = lambda q: norm(np.array([0, -.45 if style == 'sides' else -.25, -1.])) if q[2] > c[2] - .06 else np.array([0, -1., -.1])
            for sh in np.linspace(0, 1, 7 if style == 'sides' else 9):
                for az in np.linspace(-np.pi, np.pi, 56, endpoint=False):
                    lo, hi = hl(az), hh(az) - .06
                    if lo > hi or (style == 'sides' and abs(az) < 1.08): continue
                    comb(az + r0.uniform(-.05, .05), lo + .02 + (hi - lo) * sh, want, .050 if style == 'sides' else .045, .0062, .008)
        s.wisps(guide, dirs, R, c, hl, style, r0)

    def wisps(s, guide, dirs, R, c, hl, style, r0):
        """Short loose hairs at the temples and the nape, the ones no comb ever holds."""
        for q in range(dict(bun=16, tail=20, slick=12, bob=0, rabo=12, coque=12, tranca=10, curto=0).get(style, 0)):
            sg = 1 if q % 2 else -1; az = sg * (r0.uniform(1.12, 1.42) if q % 3 else r0.uniform(2.3, 3.05)); el = hl(np.array([az]))[0] + r0.uniform(-.02, .05); D = dirs(np.array([az]), np.array([el]))[0]; L = r0.uniform(.028, .066) * (.55 if style == 'slick' else 1); P = [c + D * (R(D[None])[0] + .004)]; d = norm(np.array([0, -.8, .35 if abs(az) < 1.5 else -.2]) + D * .5)
            for k in range(9):
                d = norm(d + np.array([-.06 * sg * (k > 4), -.12, .05])); x = P[-1] + d * L / 9; rel = x - c; l = np.linalg.norm(rel); mn = R((rel / l)[None])[0] + .004; P.append(c + rel / l * max(l, mn))
            guide(P, .0016, np.linspace(0, 1, 10) ** .7, 'wisp', .012)

    def jewels(s):
        a = np.linspace(0, 2 * np.pi, 25); w = s.J('wrist.L'); e = s.J('lowerarm01.L')
        p, q = s.J('finger4-1.R'), s.J('finger4-2.R'); T = norm(q - p); c = p + (q - p) * .55; x = norm(np.cross(T, [0, 0, 1.])); y = np.cross(T, x); W = np.zeros(len(s.bones)); W[s.B.idx['finger4-1.R']] = 1
        s.tube('ring', 'metal', c + (np.cos(a)[:, None] * x + np.sin(a)[:, None] * y) * .0092, .0016, W, 7)

