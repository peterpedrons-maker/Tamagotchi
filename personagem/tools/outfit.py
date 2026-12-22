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
        s.nail = np.zeros(len(v)); s.ink = np.zeros(len(v)) if ink is None else np.broadcast_to(ink, len(v)).astype(float).copy()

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

class Tailor:
    def __init__(s, B):
        s.B = B; s.bt = tris([f for f, g in zip(B.faces, B.groups) if g == 'body']); s.nb = len(B.order)
        s.bones = [(b, B.parent[i], B.head[i]) for i, b in enumerate(B.order)]   # extended with cloth bones
        s.parts = []; s.reg = {}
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
    def skin(s):
        B = s.B; y = B.v[:, 1]; armt = s.wHand + s.wFore
        vis = ((s.wHead > .4) & (y > B.head[B.idx['neck01'], 1] - .03)) | (s.wHand > .02) | (s.wFore > .3) & (np.minimum(np.linalg.norm(B.v - s.J('wrist.L'), axis=1), np.linalg.norm(B.v - s.J('wrist.R'), axis=1)) < .10) | (y < .31) & (s.wLeg + s.wFoot > .5)
        f = s.bt[vis[s.bt].all(1)]; lips = B.lips
        # ambient cavity: concave places get darker
        A = adjacency(B.n, s.bt); lap = A @ B.v - B.v; cav = (lap * s.N).sum(1); ed = np.linalg.norm(lap, axis=1).clip(1e-4); size = .004
        cavity = np.clip(cav / size, -1, 1)
        foot = s.wFoot + (y < .31) * s.wLeg
        for nm, sel, grp in (('head', s.wHead > .4, 'base'), ('hands', armt > .02, 'base'), ('feet', foot > .5, 'bare')):
            ff = f[sel[f].all(1)]; v, ff, W, lp, cv = compact(B.v, ff, B.W, lips, cavity); v, ff, W, lp, cv = subdiv(v, ff, W, 1 if nm == 'head' else 2, (lp, cv))
            lp, cv = lp.ravel(), cv.ravel(); tone = 1 - .38 * sstep(.25, .7, lp) - .35 * np.clip(cv, 0, 1); s.add(nm, 'skin', v, ff, W, tone=tone, group=grp).nail = s.nails(v, vnormals(v, ff)) if nm != 'head' else np.zeros(len(v))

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

    def sweater(s):
        y = s.B.v[:, 1]; hip = s.J('root')[1] - .004
        m = (s.wHand < .93) & (y > hip) & (s.wFoot < .01) & (y < s.J('neck02')[1] + .03) & ((s.wTorso + s.wSh + s.wUp + s.wFore + s.wHead) > .5)
        v, f, W = s.shell(m, lambda v: .010 + .006 * np.exp(-((v[:, 1] - 1.14) / .07) ** 2), 26); n = vnormals(v, f); wr = min(s.J('wrist.L')[1], s.J('wrist.R')[1])
        # soft folds at elbows and waist
        el = np.minimum(np.linalg.norm(v - s.J('lowerarm01.L'), axis=1), np.linalg.norm(v - s.J('lowerarm01.R'), axis=1)); amp = .0035 * np.exp(-(el / .07) ** 2)
        v = v + n * (amp * np.sin(v[:, 1] * 130 + v[:, 2] * 40))[:, None]
        s.add('sweater', 'sweater', v, f, W)
        # turtleneck
        c = lambda t: s.J('neck01') * (1 - t) + s.J('neck03') * t; nu = 48; prof = [(.052, .15), (.0545, .5), (.056, .85), (.0585, .92), (.062, .85), (.064, .55), (.063, .3)]
        a = np.linspace(0, 2 * np.pi, nu, endpoint=False); V = np.concatenate([c(t) + np.c_[np.sin(a) * r, np.zeros(nu), np.cos(a) * r * 1.08 + .004] for r, t in prof]); s.add('turtleneck', 'sweater', V, orient(V, grid_f(nu, len(prof), True), np.r_[(V - V.mean(0))[:nu * 5] * [1, 0, 1], np.zeros((nu * 2, 3))]), s.weights(V, s.wHead > .5))

    def trousers(s):
        B = s.B; y = B.v[:, 1]; m = (s.wLeg + s.wTorso > .5) & (y > .215) & (y < s.J('root')[1] + .105) & (s.wHand + s.wFore + s.wUp < .01)
        v, f, W = s.shell(m, .007, 8, 2); 
        for side, sg in (('L', 1), ('R', -1)):
            hipj, kn, an = s.J(f'upperleg01.{side}'), s.J(f'lowerleg01.{side}'), s.J(f'foot.{side}'); sel = (v[:, 0] * sg > -.002) & (v[:, 1] < hipj[1] - .03)
            p = v[sel]; t = p[:, 1]; ax = np.where((t > kn[1])[:, None], kn + (hipj - kn) * ((t - kn[1]) / (hipj[1] - kn[1]))[:, None], an + (kn - an) * ((t - an[1]) / (kn[1] - an[1]))[:, None])
            d = (p - ax) * [1, 0, 1]; r = np.linalg.norm(d, axis=1); R = np.interp(t, [.22, .262, .30, .38, .47, .58, .70, .80], [.052, .057, .073, .074, .072, .076, .077, .06]); a = np.arctan2(d[:, 0], d[:, 2])
            blend = sstep(0, .06, hipj[1] - .03 - t); r2 = r + blend * (np.maximum(r + .004, R) - r)
            back = .5 - .5 * np.cos(a); fold = .0045 * np.exp(-((t - .47) / .06) ** 2) * np.sin(t * 135 + 2.6 * np.cos(a)) * back + .0060 * np.exp(-((t - .325) / .045) ** 2) * np.sin(t * 150 + 2.2 * np.sin(a * 2 + sg) + 1.2 * np.cos(a)) + .0035 * np.exp(-((t - .73) / .06) ** 2) * np.sin(t * 80 - 4 * np.sin(a) * sg)
            v[sel] = ax + d / r[:, None] * (r2 + blend * fold)[:, None]; 
        s.add('trousers', 'trousers', v, f, W)
        for side in 'LR':   # rolled cuff
            kn, an = s.J(f'lowerleg01.{side}'), s.J(f'foot.{side}'); nu = 40; a = np.linspace(0, 2 * np.pi, nu, endpoint=False); prof = [(.054, .262), (.0555, .243), (.060, .237), (.0655, .243), (.0672, .262), (.0665, .278), (.063, .286), (.056, .296)]; V = []
            for r, yy in prof: c = an + (kn - an) * ((yy - an[1]) / (kn[1] - an[1])); V.append(np.c_[c[0] + np.sin(a) * r, np.full(nu, yy) + .002 * np.sin(3 * a), c[2] + np.cos(a) * r])
            V = np.concatenate(V); s.add('cuff', 'trousers', V, orient(V, grid_f(nu, len(prof), True), (V - V.mean(0)) * [1, 0, 1]), s.weights(V, s.wLeg > .5), tone=1.25, group='bare')
        # belt
        nu = 90; a = np.linspace(0, 2 * np.pi, nu, endpoint=False); yb = s.J('root')[1] + .068; m = s.torso_mesh(); o = np.tile([0, yb, s.zc(yb)], (nu, 1)); D = np.c_[np.sin(a), 0 * a, np.cos(a)]; r = s.cast(m, o, D); r = gaussian_filter1d(r, 2, mode='wrap') + .013
        prof = [(-.004, -.016), (.003, -.016), (.003, .016), (-.004, .016)]; V = np.concatenate([o + D * (r + dr)[:, None] + [0, dy, 0] for dr, dy in prof]); W = s.weights(V, s.wTorso > .5); s.add('belt', 'leather', V, orient(V, grid_f(nu, 4, True), np.tile(D, (4, 1))), W)
        z = r[0] + .004 + s.zc(yb); P = [(-.022, -.021), (.022, -.021), (.022, .021), (-.022, .021), (-.022, -.021)]
        s.tube('buckle', 'metal', [[x, yb + y2, z] for x, y2 in P], .0028, W[0], 6)

    def tube(s, name, mat, path, r, w, k=6, group='base', tone=1., closed=False, squash=None):
        P = np.array(path, float); n = len(P); T = norm(np.gradient(P, axis=0)); up = np.array([0, 1, 0.]) if abs(T[0, 1]) < .9 else np.array([1., 0, 0]); r = np.broadcast_to(r, n); V = []; a = np.linspace(0, 2 * np.pi, k, endpoint=False); nn = np.cross(T[0], up); nn /= np.linalg.norm(nn)
        for i in range(n):
            nn = nn - T[i] * (nn @ T[i]); nn /= np.linalg.norm(nn); bn = np.cross(T[i], nn); q = 1 if squash is None else squash; V.append(P[i] + r[i] * (np.cos(a)[:, None] * nn + q * np.sin(a)[:, None] * bn))
        V = np.concatenate(V); W = np.repeat(np.atleast_2d(w), len(V) if np.ndim(w) == 1 else k, 0); return s.add(name, mat, V, orient(V, grid_f(k, n, True), V - np.repeat(P, k, 0)), W, group=group, tone=tone)

    # ---- coat: a surface sampled in polar rows around the torso ----
    def zc(s, y): return np.interp(y, [.3, s.J('root')[1], s.J('spine02')[1], s.J('spine01')[1]], [.0, .035, .055, .045]) if not hasattr(s, '_zc') else s._zc(y)
    def torso_mesh(s):
        if not hasattr(s, '_tm'):
            m = (s.wTorso + s.wSh + s.wHead * (s.B.v[:, 1] < s.J('neck01')[1] + .05) > .3) | ((s.wLeg > .3) & (s.B.v[:, 1] > .6)); s._tm = trimesh.Trimesh(s.B.v, s.bt[m[s.bt].all(1)], process=False)
        return s._tm
    def cast(s, m, o, D):
        loc, ri, _ = m.ray.intersects_location(o, D, multiple_hits=True); r = np.full(len(o), np.nan); d = ((loc - o[ri]) * D[ri]).sum(1)
        for i, x in zip(ri, d):
            if np.isnan(r[i]) or x > r[i]: r[i] = x
        bad = np.isnan(r)
        if bad.any() and (~bad).any(): ix = np.arange(len(r)); r[bad] = np.interp(ix[bad], ix[~bad], r[~bad], period=len(r))
        return r

    def coat(s):
        NT, hip, yc = 120, s.J('root')[1] + .03, s.J('upperarm01.L')[1] - .10; hem = .50; m = s.torso_mesh(); neck = s.J('neck01')
        th = np.linspace(-np.pi, np.pi, NT, endpoint=False)  # 0 = front
        ys = np.concatenate([np.linspace(hem, hip, 26, endpoint=False), np.linspace(hip, yc, 26, endpoint=False)]); el = np.radians(np.linspace(0, 74, 26)); rows = []; O = []; D = []
        for y in ys: O.append(np.tile([0, y, s.zc(y)], (NT, 1))); D.append(np.c_[np.sin(th), 0 * th, np.cos(th)])
        for e in el: O.append(np.tile([0, yc, s.zc(yc)], (NT, 1))); D.append(np.c_[np.sin(th) * np.cos(e), np.full(NT, np.sin(e)), np.cos(th) * np.cos(e)])
        O, D = np.array(O), np.array(D); nh = 26; R = np.zeros(O.shape[:2])
        for j in range(nh, len(O)): R[j] = s.cast(m, O[j], D[j])
        R[nh:] = gaussian_filter(R[nh:], (1.6, 2.2), mode=('nearest', 'wrap')); R[nh:] += .024
        # straighten the waist (outer garment does not hug), keep the back flowing
        w0 = R[nh + 0]; 
        for j in range(nh, nh + 26): t = (j - nh) / 26; R[j] = np.maximum(R[j], (w0 * (1 - t) + R[nh + 26] * t) * .93)
        R[nh:] = gaussian_filter(R[nh:], (1.4, 1.2), mode=('nearest', 'wrap')); w0 = R[nh]
        for j in range(nh):   # skirt: flares and falls in folds
            t = 1 - j / nh; wave = np.sin(th * 6 + .6) * .6 + np.sin(th * 11 + 2 + t) * .4; R[j] = w0 + .030 * sstep(0, .22, t) + .046 * t + .010 * t * t + (.004 + .014 * t) * t * wave
        S = O + D * R[..., None]; s.cS, s.cth, s.cys = S, th, len(O); NR = len(O)
        s.crow_y = S[..., 1]
        # drop chains (cloth bones) for the skirt
        s.chains = []; A = np.linspace(-np.pi, np.pi, 12, endpoint=False) + np.pi / 12; lev = [nh, int(nh * .62), int(nh * .28), 0]
        for a in A:
            i = int(round((a + np.pi) / (2 * np.pi) * NT)) % NT; par = 0; ch = []
            for L in lev[:3]: par = s.bone(f'coat{len(s.chains)}-{len(ch)}', par, S[L, i]); ch.append(par)
            s.chains.append(dict(bones=ch, tip=S[lev[3], i].tolist(), kind='coat'))
        nB = len(s.bones); Wt = np.zeros((NR, NT, nB)); bodyw = s.weights(S[nh:].reshape(-1, 3), (s.wTorso + s.wSh + s.wUp * .6 > .45), 10); bodyw = bodyw.reshape(NR - nh, NT, -1)
        for k in range(bodyw.shape[2]):
            if bodyw[..., k].any(): bodyw[..., k] = gaussian_filter(bodyw[..., k], (2, 2), mode=('nearest', 'wrap'))
        bodyw /= bodyw.sum(2, keepdims=True); Wt[nh:, :, :bodyw.shape[2]] = bodyw
        for j in range(nh + 6):
            cw = np.zeros((NT, nB)); L = j
            for i in range(NT):
                u = (th[i] - A[0]) / (2 * np.pi) * 12; k0 = int(np.floor(u)); fu = u - k0
                # position along the chain
                if L >= lev[1]: jj, t = 0, sstep(lev[1] + 4, lev[1] - 3, L)
                else: jj, t = 1, sstep(lev[2] + 4, lev[2] - 3, L)
                for k, wu in ((k0 % 12, 1 - fu), ((k0 + 1) % 12, fu)): cw[i, s.chains[k]['bones'][jj]] += wu * (1 - t); cw[i, s.chains[k]['bones'][jj + 1]] += wu * t
            b = 1 - sstep(nh - 5, nh + 6, j); base = Wt[max(j, nh)]; Wt[j] = cw * b + base * (1 - b)
        s.cW = Wt
        # front opening: half-width in metres by row -> angular mask with exact edge vertices
        yy = S[:, NT // 2, 1]; ytop = yy[-1]
        gap = np.interp(np.arange(NR), [0, nh * .5, nh, nh + 14, nh + 26, NR - 1], [.150, .105, .078, .070, .062, .052])
        nu = 100; V = np.zeros((NR, nu, 3)); W = np.zeros((NR, nu, nB)); s.edge = []
        for j in range(NR):
            r = R[j, NT // 2] * np.linalg.norm(D[j, NT // 2] * [1, 0, 1]); a0 = np.arcsin(np.clip(gap[j] / max(r, .03), 0, .92)); a0 = min(a0, 1.15); s.edge.append(a0); ang = np.linspace(a0, 2 * np.pi - a0, nu); V[j] = s.csample(j, ang); W[j] = s.csample(j, ang, 'w')
        NR2 = NR - 3; V, W = V[:NR2], W[:NR2]; s.NR2 = NR2; s.add('coat', 'coat', V.reshape(-1, 3), grid_f(nu, NR2), W.reshape(-1, nB), group='coat')
        # facing: an inner copy so the open front shows thickness
        nrm = vnormals(V.reshape(-1, 3), grid_f(nu, NR2)).reshape(V.shape); In = V - nrm * .005; E = np.concatenate([V[:, 0], In[:, 0]]); We = np.concatenate([W[:, 0], W[:, 0]]); s.add('edgeL', 'trim', E, grid_f(NR2, 2), We, group='coat')
        E = np.concatenate([V[:, -1], In[:, -1]]); We = np.concatenate([W[:, -1]] * 2); s.add('edgeR', 'trim', E, grid_f(NR2, 2, flip=True), We, group='coat'); E = np.concatenate([V[0], In[0]]); s.add('hem', 'trim', E, grid_f(nu, 2, flip=True), np.concatenate([W[0]] * 2), group='coat')
        s.nh = nh; s.lapels(); s.sleeves()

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

    def lapels(s):
        nh, NR = s.nh, s.NR2; edge = np.array(s.edge); y2row = lambda y: np.interp(y, s.cS[:, s.cS.shape[1] // 2, 1], np.arange(len(s.cS))); roww = lambda j: np.interp(j, np.arange(len(edge)), edge); rad = lambda j: np.linalg.norm(s.csample(j, np.zeros_like(j) + .6)[:, [0, 2]], axis=1)
        j0, j1 = nh + 15, NR - 5; n = 34; t = np.linspace(0, 1, n); j = j0 + (j1 - j0) * t
        w = np.interp(t, [0, .25, .62, .70, .71, 1], [.004, .034, .078, .084, .058, .046])  # peak lapel with notch
        for sg in (1, -1):
            u = np.linspace(0, 1, 9)[None]; A = sg * (roww(j)[:, None] - .02 + u * (w / np.maximum(rad(j), .05))[:, None]); s.patch('lapel', np.repeat(j[:, None], 9, 1) + 1.4 * u * np.exp(-((t - .70) / .1) ** 2)[:, None], A, .004 + .010 * np.sin(np.pi * np.clip(u * .9 + .1, 0, 1)))
            # pocket flap + pocket
            c = y2row(.86); a = np.linspace(sg * .92, sg * 1.50, 14); J = np.linspace(c, c - 4.6, 5)[:, None] + .5 * (np.linspace(0, 1, 14) - .5)[None] * sg; s.patch('flap', J, np.repeat(a[None], 5, 0), .009); J2 = np.linspace(c - 3, c - 15, 10)[:, None] * np.ones(14); rd = 1 - .12 * (np.linspace(0, 1, 10)[:, None] ** 8); am = a.mean(); s.patch('pocket', J2, am + (a - am)[None] * .92 * rd, .004)
            P, W = s.csample(np.array([c - 3.4]), np.array([am]))[0], s.csample(np.array([c - 3.4]), np.array([am]), 'w')[0]; nn = P - [0, P[1], s.zc(P[1])]; s.button(P + norm(nn) * .009, nn, W, .009)
            # double row of front buttons
            for jy in (1.095, 1.015, .935):
                jj = y2row(jy); a2 = sg * (roww(jj) + .16); P, W = s.csample(np.array([jj]), np.array([a2]))[0], s.csample(np.array([jj]), np.array([a2]), 'w')[0]; nn = P - [0, P[1], s.zc(P[1])]; s.button(P + norm(nn) * .002, nn, W, .0115)
        # half-belt on the back
        c = y2row(.965); a = np.linspace(np.pi - .75, np.pi + .75, 30); s.patch('halfbelt', np.linspace(c - 1.6, c + 1.6, 4)[:, None] * np.ones(30), np.repeat(a[None], 4, 0), .006)
        for x in (-.6, .6): P, W = s.csample(np.array([c]), np.array([np.pi + x]))[0], s.csample(np.array([c]), np.array([np.pi + x]), 'w')[0]; nn = P - [0, P[1], s.zc(P[1])]; s.button(P + norm(nn) * .007, nn, W, .010)
        # turned-down collar: stand, roll, fall
        a = np.linspace(.62, 2 * np.pi - .62, 70); fr = np.abs(np.cos(a / 2)); jt = NR - 2; base = s.csample(np.full(70, jt), a); W = s.csample(np.full(70, jt), a, 'w'); c = np.array([0, base[:, 1].mean(), s.zc(1.3)]); d = norm((base - c) * [1, 0, 1]); up = np.array([0, 1, 0.]); H = .040 - .008 * fr
        fall = s.csample(np.full(70, jt - 5.2 + 1.2 * fr), np.where(a < np.pi, a + .10 * fr, a - .10 * fr)); fo = norm((fall - c)); rowsC = [base - up * .012, base + up * (H * .5)[:, None] + d * .002, base + up * H[:, None] + d * .006, base + up * (H * 1.06)[:, None] + d * .014, base + up * (H * .8)[:, None] + d * .025, (base + up * (H * .8)[:, None] + d * .025) * .5 + (fall + fo * .014) * .5 + d * .004, fall + fo * .012, fall + fo * .006]
        V = np.concatenate(rowsC); s.add('collar', 'trim', V, orient(V, grid_f(70, 8), np.concatenate([d * (0 if i < 4 else 1) for i in range(8)])), np.concatenate([W] * 8), group='coat')

    def sleeves(s):
        for side, sg in (('L', 1), ('R', -1)):
            sh, el, wr = s.J(f'upperarm01.{side}'), s.J(f'lowerarm01.{side}'), s.J(f'wrist.{side}'); m = (s.wUp + s.wFore + s.wSh * .5 + s.wHand > .35) & (s.B.v[:, 0] * sg > 0); mesh = trimesh.Trimesh(s.B.v, s.bt[m[s.bt].all(1)], process=False)
            # smooth axis through shoulder, elbow, wrist
            top = sh + (sh - el) * .20 + np.array([-sg * .030, 0, 0]); wr2 = wr + (wr - el) * -.02; P = np.array([top, sh, sh * .5 + el * .5, el, el * .5 + wr2 * .5, wr2]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; ns, nu = 58, 44; t = np.linspace(0, L[-1], ns); ax = np.c_[[np.interp(t, L, P[:, k]) for k in range(3)]].T; ax = gaussian_filter1d(ax, 3, axis=0, mode='nearest'); T = norm(np.gradient(ax, axis=0)); fw = norm(np.array([0, 0, 1.]) - T * T[:, 2:3]); si = np.cross(fw, T); a = np.linspace(0, 2 * np.pi, nu, endpoint=False)
            D = np.cos(a)[None, :, None] * fw[:, None] + np.sin(a)[None, :, None] * si[:, None]; O = np.repeat(ax[:, None], nu, 1); r = np.array([s.cast(mesh, O[i], D[i]) for i in range(ns)]); r = np.clip(r, .02, .075); r = gaussian_filter(r, (2.5, 2), mode=('nearest', 'wrap')); u = t / L[-1]
            tgt = np.interp(u, [0, .08, .2, .5, .75, 1], [.052, .062, .061, .053, .047, .047])[:, None]; r = np.maximum(r + .012, tgt); inner = .5 + .5 * np.cos(a)[None]; ue = L[3] / L[-1]
            r += .0040 * np.exp(-((u - ue) / .08) ** 2)[:, None] * np.sin(u[:, None] * 62 + 1.4 * np.sin(a)[None]) * inner + .0030 * np.sin(u[:, None] * 58 + 2.2 * np.sin(a)[None]) * np.exp(-((u - .86) / .07) ** 2)[:, None] + .0022 * np.sin(u[:, None] * 34 + 3 * np.cos(a)[None]) * np.exp(-((u - .28) / .09) ** 2)[:, None]
            r *= np.sqrt(np.clip(u / .11 + .05, 0, 1))[:, None]; V = ax[:, None] + D * r[..., None]; W = s.pad(s.weights(V.reshape(-1, 3), m & (s.wHand < .5), 10)); W3 = W.reshape(ns, nu, -1)
            for k in range(W3.shape[2]):
                if W3[..., k].any(): W3[..., k] = gaussian_filter(W3[..., k], (1.5, 2), mode=('nearest', 'wrap'))
            W3 /= W3.sum(2, keepdims=True); s.add('sleeve', 'coat', V.reshape(-1, 3), orient(V.reshape(-1, 3), grid_f(nu, ns, True), D.reshape(-1, 3)), W3.reshape(ns * nu, -1), group='coat')
            # turned cuff with strap and buttons
            pro = [(-7, .003), (-7, .008), (-4, .0095), (-1, .0095), (.0, .006), (.0, -.006), (-4, -.010)]; Vc, Wc = [], []
            for di, dr in pro: i = int(ns - 1 + di); Vc.append(ax[i] + D[i] * (r[i] + dr)[:, None]); Wc.append(W3[i])
            Vq = np.concatenate(Vc); s.add('cuff', 'trim', Vq, orient(Vq, grid_f(nu, len(pro), True), Vq - ax[ns - 5] - (Vq - ax[ns - 5]) @ T[-5][:, None] * T[-5]), np.concatenate(Wc), group='coat')
            for k in (0, 1, 2): i = ns - 3 - k * 2; ia = int(nu * .60); q = ax[i] + D[i, ia] * (r[i, ia] + .009); s.button(q, D[i, ia], W3[i, ia], .0065)

    # ---- scarf ----
    def scarf(s):
        n = 150; a = np.linspace(-.5, 4 * np.pi + .9, n); c = s.J('neck01') + np.array([0, .012, .004]); r = .083 + .010 * np.sin(a * 1.5) + np.where(a > 2 * np.pi, .010, 0); y = np.interp(a, [a[0], np.pi, 2 * np.pi, 3 * np.pi, a[-1]], [-.030, .012, -.012, .030, -.020]) - .020 * np.cos(a) * 1.1
        P = np.c_[c[0] + np.sin(a) * r * 1.04, c[1] + y, c[2] + np.cos(a) * r * 1.05 + .006]; k = 22; T = norm(np.gradient(P, axis=0)); out = norm((P - c) * [1, 0, 1]); up = np.cross(T, out); b = np.linspace(0, 2 * np.pi, k, endpoint=False); V = []
        for i in range(n): f = 1 + .13 * np.sin(b * 5 + 3 * np.sin(a[i] * 2.3)) + .06 * np.sin(b * 9 + a[i] * 5); V.append(P[i] + .021 * f[:, None] * np.cos(b)[:, None] * out[i] + .031 * f[:, None] * np.sin(b)[:, None] * up[i])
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
    def face(s):
        B = s.B; hm = trimesh.Trimesh(B.v, s.bt[(s.wHead > .4)[s.bt].all(1)], process=False); hw = np.zeros(len(s.bones)); hw[B.idx['head']] = 1
        for side, sg in (('L', 1), ('R', -1)):
            e = s.J(f'eye.{side}'); V, F = [], []; r0 = np.random.default_rng(3)
            for k in range(64):
                t = k / 63; x = e[0] + sg * (-.0165 + .043 * t); y = e[1] + .0205 + .0060 * np.sin(t * 2.35) - .0050 * t ** 3 + r0.normal(0, .0005); an = np.radians(np.interp(t, [0, .25, 1], [78, 42, -8]) + r0.normal(0, 6)); L = np.interp(t, [0, .3, 1], [.0055, .0085, .0065]) * r0.uniform(.8, 1.15); th = np.interp(t, [0, .15, .6, 1], [.0008, .0010, .0009, .0005])
                y += np.interp(t, [0, .3, 1], [-.0015, -.001, 0]) * r0.uniform(-1, 1); d2 = np.array([sg * np.cos(an), np.sin(an)]); p2 = np.array([d2[1], -d2[0]]) * th; q = [np.array([x, y]) + p2 * a1 + d2 * L * b1 for a1, b1 in ((-1, 0), (1, 0), (.8, .5), (-.8, .5), (0, 1))]; r = s.cast(hm, np.array([[a1[0], a1[1], .05] for a1 in q]), np.tile([0, 0, 1.], (5, 1))); o = len(V); V += [[a1[0], a1[1], .05 + rr + .0010] for a1, rr in zip(q, r)]; F += [[o, o + 1, o + 2], [o, o + 2, o + 3], [o + 3, o + 2, o + 4]]
            s.add('brow', 'ink', np.array(V), np.array(F), np.repeat(hw[None], len(V), 0))
        for i, g in enumerate(sorted({g for g in B.groups if 'eyelashes' in g})):
            f = tris([f for f, gg in zip(B.faces, B.groups) if gg == g]); v, f, W = compact(B.v, f, B.W); 
            if W.sum(1).min() < .5: W = W * 0; W[:, B.idx['head']] = 1
            s.add('lash', 'lash', v, f, W)
            s.parts[-1].lash = g

    def hair(s):
        B = s.B; hw = np.zeros(len(s.bones)); hw[B.idx['head']] = 1; hd = s.wHead > .4; hf = s.bt[hd[s.bt].all(1)]; hm = trimesh.Trimesh(B.v, hf, process=False); c = s.J('head') + np.array([0, .055, -.012]); eyeY = s.J('eye.L')[1]
        def dirs(az, el): return np.stack([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)], -1)
        def rad(D): return s.cast(hm, np.repeat(c[None], len(D), 0), D)
        # skull radius map
        na, ne = 72, 40; A = np.linspace(-np.pi, np.pi, na, endpoint=False); E = np.linspace(-1.15, np.pi / 2, ne); M = np.array([rad(dirs(A, np.full(na, e))) for e in E]); M = gaussian_filter(M, (1.2, 1.5), mode=('nearest', 'wrap')); from scipy.interpolate import RegularGridInterpolator; I = RegularGridInterpolator((E, np.r_[A, np.pi]), np.c_[M, M[:, 0]], bounds_error=False, fill_value=None)
        R = lambda D: I(np.c_[np.arcsin(np.clip(D[:, 1], -1, 1)), np.arctan2(D[:, 0], D[:, 2])]); hl = lambda az: np.interp(np.abs(az), [0, .5, .95, 1.25, 1.6, 2.2, np.pi], [.62, .58, .30, .02, -.18, -.50, -.62])  # hairline elevation
        # cap
        nv = 22; a = np.linspace(-np.pi, np.pi, na, endpoint=False); V = []
        for t in np.linspace(0, 1, nv): e = hl(a) * (1 - t) + (np.pi / 2 - .001) * t; D = dirs(a, e); V.append(c + D * (R(D) + .006 + .006 * t)[:, None])
        V = np.concatenate(V); s.add('haircap', 'hair', V, orient(V, grid_f(na, nv, True), V - c), np.repeat(hw[None], len(V), 0), tone=.7)
        r0 = np.random.default_rng(21); part = np.array([.030, 0, 0]); Vs, Fs, Ts, Ws = [], [], [], []; hb = s.bone('hairL', B.idx['head'], s.J('head') + [.05, .05, 0]), s.bone('hairR', B.idx['head'], s.J('head') + [-.05, .05, 0]); s.hairBones = hb; nB = len(s.bones); hw = np.r_[hw, np.zeros(nB - len(hw))]
        def clump(az, el, length, width, layer, kind):
            D = dirs(np.array([az]), np.array([el])); p = c + D[0] * (R(D)[0] + .004); px = p[0] - part[0]; n = D[0]; 
            comb = np.array([np.sign(px) * 1.0, -.15, .25 if abs(az) < 1.3 else -.35]) if kind != 'fringe' else np.array([-.55 if az < .35 else .35, -.4, 1.0]); d = norm(comb - n * (comb @ n)); d = norm(d + n * (.16 if el < 1. else .04)); st = .011; ns = max(5, int(length / st)); P = [p]; 
            for k in range(ns):
                t = k / ns; g = np.array([0, -1., 0]); curl = np.array([-np.sign(P[-1][0] - c[0]) * .55, 0, .18]) * sstep(.55, 1, t) if kind != 'fringe' else np.array([.35 * np.sign(az - .3), 0, .0]) * t; d = norm(d * .66 + g * (.34 + .10 * t) + curl * .22 + r0.normal(0, .035, 3)); q = P[-1] + d * st
                rel = q - c; l = np.linalg.norm(rel); DD = rel / l; mn = R(DD[None])[0] + layer * (.75 + .45 * np.sin(np.pi * min(1, t + .15))) + (.012 if q[1] < eyeY - .03 and kind != 'fringe' else 0)
                if q[1] < eyeY - .07: mn = max(mn, .074)
                if l < mn: q = c + DD * mn; d = norm(q - P[-1])
                if q[2] > c[2] + .045 and abs(q[0]) < .046 and q[1] < eyeY + .022 + .010 * np.sin(az * 23): break
                P.append(q)
            if len(P) < 5: return
            P = gaussian_filter1d(np.array(P), 1.0, axis=0, mode='nearest'); m = len(P); T = norm(np.gradient(P, axis=0)); out = norm(P - c - np.outer((P[:, 1] - c[1]).clip(None, 0), [0, 1, 0])); out = norm(out - T * (out * T).sum(1, keepdims=True)); sd = np.cross(T, out); t = np.linspace(0, 1, m); w = width * np.interp(t, [0, .12, .55, .85, 1], [.55, 1, 1, .6, .06]); tk = .0045 * np.interp(t, [0, .5, 1], [.6, 1, .3]); cs = [(-1, -.2), (-.62, .75), (0, 1.15), (.62, .75), (1, -.2), (0, -.5)]; o = sum(len(x) for x in Vs); V = np.concatenate([[P[i] + sd[i] * w[i] * x + out[i] * tk[i] * y for x, y in cs] for i in range(m)]); Vs.append(V); Fs.append(orient(V, grid_f(6, m, True), V - np.repeat(P, 6, 0)) + o); Ts.append(np.repeat(.82 + .30 * np.sin(np.pi * t) + r0.uniform(-.12, .12), 6) * np.tile([.75, 1.05, 1.15, 1.05, .75, .5], m)); q = np.repeat(sstep(.25, 1, t) * (kind != 'fringe'), 6); W = np.outer(1 - q, hw); W[:, hb[0] if P[-1][0] > c[0] else hb[1]] += q; Ws.append(W)
        for ring, (e0, n, ln, wd, ly) in enumerate([(-.45, 34, .085, .009, .005), (-.15, 40, .135, .009, .008), (.15, 42, .180, .0095, .011), (.45, 42, .215, .010, .014), (.78, 38, .245, .010, .0165), (1.05, 30, .270, .0105, .0185)]):
            for k in range(n):
                az = -np.pi + 2 * np.pi * (k + .5 * (ring % 2) + r0.uniform(-.3, .3)) / n; el = max(e0 + r0.uniform(-.06, .06), hl(az) + .03)
                if abs(az) < (1.20 if ring < 3 else .92): continue
                clump(az, el, ln * r0.uniform(.9, 1.1), wd * r0.uniform(.85, 1.2), ly, 'side')
        for x in np.linspace(-.92, .92, 34): clump(x + r0.uniform(-.03, .03), .80 + .16 * np.cos(x * 1.3) + r0.uniform(-.05, .05), np.interp(abs(x - .12), [0, .35, .7, 1.05], [.066, .080, .100, .130]) * r0.uniform(.82, 1.12), .0058 * r0.uniform(.75, 1.3), .008, 'fringe')
        for x in np.linspace(-1.35, 1.35, 30): clump(x, 1.16 + r0.uniform(-.05, .05), .225 if abs(x) > .95 else np.interp(abs(x), [0, .95], [.085, .125]), .0095, .0165, 'side' if abs(x) > .95 else 'fringe')
        s.add('hair', 'hair', np.concatenate(Vs), np.concatenate(Fs), np.concatenate(Ws), tone=np.concatenate(Ts))

    def jewels(s):
        a = np.linspace(0, 2 * np.pi, 25); w = s.J('wrist.L'); e = s.J('lowerarm01.L')
        p, q = s.J('finger4-1.R'), s.J('finger4-2.R'); T = norm(q - p); c = p + (q - p) * .55; x = norm(np.cross(T, [0, 0, 1.])); y = np.cross(T, x); W = np.zeros(len(s.bones)); W[s.B.idx['finger4-1.R']] = 1
        s.tube('ring', 'metal', c + (np.cos(a)[:, None] * x + np.sin(a)[:, None] * y) * .0092, .0016, W, 7)

def dress(B):
    T = Tailor(B); T.skin(); T.sweater(); T.trousers(); T.coat(); T.scarf(); T.boots(); T.face(); T.hair(); T.jewels(); return T
