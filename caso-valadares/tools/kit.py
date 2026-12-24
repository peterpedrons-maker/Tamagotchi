"""Small modelling kit for the house: primitives, a Room that collects them, and the light bake."""
import numpy as np, trimesh
from scipy.ndimage import binary_dilation, gaussian_filter, gaussian_filter1d
from outfit import grid_f, vnormals, orient, norm, sstep
MATS = ['plaster', 'paper', 'wood', 'darkwood', 'parquet', 'checker', 'stone', 'tile', 'rug', 'leather', 'velvet', 'cloth', 'metal', 'gold', 'iron', 'glass', 'book', 'tex', 'leaf', 'petal', 'soil', 'china', 'night', 'lamp', 'flame', 'water', 'lace', 'rubber', 'cat', 'eye', 'brick', 'roof', 'grass', 'cake', 'bottle', 'mirror', 'copper', 'ivory', 'ink', 'cobble', 'gem', 'runner', 'floral', 'balloon', 'damask', 'gilt', 'boiserie', 'planks', 'terracotta', 'azulejo', 'dye', 'straw', 'beam', 'ivy', 'bush', 'bloom', 'frost']
rng = np.random.default_rng(11)
SOFT = {'leaf', 'bush', 'bloom', 'petal', 'ivy', 'lace', 'balloon'}    # she brushes past these
FEEL = {**{m: 2 for m in ('leather', 'velvet', 'cloth', 'rug')}, **{m: 3 for m in ('iron', 'metal', 'copper', 'gold')}, **{m: 4 for m in ('stone', 'brick', 'plaster', 'terracotta', 'china', 'azulejo', 'tile', 'soil')}}    # bump sound: 1 wood, 2 cloth, 3 metal, 4 stone

def Rm(rx=0, ry=0, rz=0):
    a, b, c = np.radians([rx, ry, rz]); X = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]); Y = np.array([[np.cos(b), 0, np.sin(b)], [0, 1, 0], [-np.sin(b), 0, np.cos(b)]]); Z = np.array([[np.cos(c), -np.sin(c), 0], [np.sin(c), np.cos(c), 0], [0, 0, 1]]); return Y @ X @ Z

class M:
    """Mesh with optional uv. flat meshes get hard facets."""
    def __init__(s, v, f, flat=False, uv=None): s.v, s.f, s.flat, s.uv = np.asarray(v, float), np.asarray(f, int), flat, uv
    def t(s, x=0, y=0, z=0, ry=0, rx=0, rz=0, k=1.): return M((s.v * k) @ Rm(rx, ry, rz).T + [x, y, z], s.f, s.flat, s.uv)
    def __add__(s, o):
        uv = None if s.uv is None and o.uv is None else np.concatenate([m.uv if m.uv is not None else np.zeros((len(m.v), 2)) for m in (s, o)]); a, b = s, o
        if a.flat != b.flat: a, b = a.hard(), b.hard()
        uv = None if a.uv is None and b.uv is None else np.concatenate([m.uv if m.uv is not None else np.zeros((len(m.v), 2)) for m in (a, b)]); return M(np.concatenate([a.v, b.v]), np.concatenate([a.f, b.f + len(a.v)]), a.flat, uv)
    def hard(s): return M(s.v[s.f].reshape(-1, 3), np.arange(len(s.f) * 3).reshape(-1, 3), True, None if s.uv is None else s.uv[s.f].reshape(-1, 2)) if len(s.v) != len(s.f) * 3 else M(s.v, s.f, True, s.uv)

def bisect(v, f, size):
    """Split long triangles across their longest edge until none is longer than size."""
    T = v[f]
    for _ in range(14):
        L = np.linalg.norm(T - np.roll(T, -1, 1), axis=2); k = L.argmax(1); big = L[np.arange(len(T)), k] > size
        if not big.any(): break
        B = T[big]; k = k[big]; i = np.arange(len(B)); a, b, c = B[i, k], B[i, (k + 1) % 3], B[i, (k + 2) % 3]; m = (a + b) / 2; T = np.concatenate([T[~big], np.stack([a, m, c], 1), np.stack([m, b, c], 1)])
    return M(T.reshape(-1, 3), np.arange(len(T) * 3).reshape(-1, 3), True)
def join(*ms):
    r = ms[0]
    for m in ms[1:]: r = r + m
    return r
def quads(Q, size=.26):
    """Flat quads (each with its own corners) split along their length for the baked light."""
    V, F, k = [], [], 0
    for q in Q:
        q = np.asarray(q, float); nu = max(1, int(np.ceil(max(np.linalg.norm(q[1] - q[0]), np.linalg.norm(q[2] - q[3])) / size))) + 1; nv = max(1, int(np.ceil(max(np.linalg.norm(q[3] - q[0]), np.linalg.norm(q[2] - q[1])) / size))) + 1; u, v = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); u, v = u.reshape(-1, 1), v.reshape(-1, 1); V.append((1 - v) * ((1 - u) * q[0] + u * q[1]) + v * ((1 - u) * q[3] + u * q[2])); F.append(grid_f(nu, nv) + k); k += nu * nv
    return M(np.concatenate(V), np.concatenate(F))
def face_out(m, c):
    """Turn every triangle away from the point c."""
    t = m.v[m.f]; n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); bad = (n * (t.mean(1) - c)).sum(1) < 0; m.f[bad] = m.f[bad][:, ::-1]; return m
def box(w, h, d, b=.006, base=True, s=.26):
    """Bevelled box; origin at the bottom centre."""
    H = np.array([w, h, d]) / 2; b = min(b, w * .3, h * .3, d * .3); I = H - b; Q = []; e = np.eye(3)
    for a in range(3):
        u, v = (a + 1) % 3, (a + 2) % 3
        for sg in (1, -1): Q.append([e[a] * sg * H[a] + e[u] * x * I[u] + e[v] * y * I[v] for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
        if b > .0015:
            for su in (1, -1):
                for sv in (1, -1): Q.append([e[a] * x * I[a] + e[u] * su * p + e[v] * sv * q for x, p, q in ((-1, H[u], I[v]), (1, H[u], I[v]), (1, I[u], H[v]), (-1, I[u], H[v]))])
    m = face_out(quads(Q, s), np.zeros(3))
    if b > .0015:
        T = [[[sx * H[0], sy * I[1], sz * I[2]], [sx * I[0], sy * H[1], sz * I[2]], [sx * I[0], sy * I[1], sz * H[2]]] for sx in (1, -1) for sy in (1, -1) for sz in (1, -1)]; k = len(m.v); c = face_out(M(np.array(T).reshape(-1, 3), np.arange(24).reshape(-1, 3)), np.zeros(3)); m = M(np.r_[m.v, c.v], np.r_[m.f, c.f + k])
    return m.t(0, h / 2) if base else m
def lathe(prof, n=24, arc=1.):
    """Profile [(r, y)] turned around y; sharp corners stay sharp."""
    P = np.array(prof, float); d = norm(np.diff(P, axis=0)); rows = [[P[0]]]
    for i in range(1, len(P) - 1):
        if d[i - 1] @ d[i] < .8: rows[-1].append(P[i]); rows.append([P[i]])
        else: rows[-1].append(P[i])
    rows[-1].append(P[-1]); a = np.linspace(0, 2 * np.pi * arc, n, endpoint=arc < 1); V, F, k = [], [], 0
    for r in rows:
        r = np.array(r); v = np.concatenate([np.c_[np.sin(a) * max(q[0], 1e-4), np.full(n, q[1]), np.cos(a) * max(q[0], 1e-4)] for q in r]); f = grid_f(n, len(r), arc == 1); f = f if d[0][1] > -2 else f; V.append(v); F.append(f[:, ::1] + k); k += len(v)
    V, F = np.concatenate(V), np.concatenate(F)
    # outward: signed volume positive
    if (np.cross(V[F[:, 0]], V[F[:, 1]]) * V[F[:, 2]]).sum() < 0: F = F[:, ::-1]
    return M(V, F)
def tube(path, r, k=8, closed=False, caps=True):
    P = np.array(path, float); n = len(P); T = norm(np.gradient(P, axis=0)); r = np.broadcast_to(r, n).astype(float); a = np.linspace(0, 2 * np.pi, k, endpoint=False); nn = np.cross(T[0], [0, 1, 0] if abs(T[0, 1]) < .9 else [1, 0, 0]); nn = norm(nn); V = []
    for i in range(n): nn = norm(nn - T[i] * (nn @ T[i])); V.append(P[i] + r[i] * (np.cos(a)[:, None] * nn + np.sin(a)[:, None] * np.cross(T[i], nn)))
    if caps: V = [np.repeat(P[:1], k, 0)] + V + [np.repeat(P[-1:], k, 0)]; ref = np.repeat(np.r_[P[:1], P, P[-1:]], k, 0)
    else: ref = np.repeat(P, k, 0)
    V = np.concatenate(V); return M(V, orient(V, grid_f(k, len(V) // k, True), V - ref))
def curve(pts, n=20):
    """Smooth curve through points."""
    from scipy.interpolate import CubicSpline
    P = np.array(pts, float); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; return CubicSpline(L, P)(np.linspace(0, L[-1], n))
def plane(w, d, s=.09, uv=True):
    """Horizontal sheet facing up."""
    nu, nv = max(2, int(w / s) + 1), max(2, int(d / s) + 1); x, z = np.meshgrid(np.linspace(-w / 2, w / 2, nu), np.linspace(-d / 2, d / 2, nv)); V = np.c_[x.ravel(), 0 * x.ravel(), z.ravel()]; f = grid_f(nu, nv); return M(V, orient(V, f, np.tile([0, 1., 0], (len(V), 1))), False, np.c_[(V[:, 0] / w + .5), (V[:, 2] / d + .5)] if uv else None)
def sheet(w, h, s=.09): return plane(w, h, s).t(rx=90)    # vertical, facing +z, uv v runs downwards
def ball(r, sub=2): b = trimesh.creation.icosphere(sub, 1.); return M(b.vertices * r, b.faces)
def cushion(w, h, d, p=3.2, n=22):
    """Soft pillow-like block, origin at the centre."""
    u, v = np.meshgrid(np.linspace(-np.pi, np.pi, n * 2, endpoint=False), np.linspace(-np.pi / 2, np.pi / 2, n)); q = lambda x: np.sign(x) * np.abs(x) ** (2 / p); V = np.c_[(q(np.cos(v)) * q(np.cos(u))).ravel() * w / 2, (q(np.sin(v))).ravel() * h / 2, (q(np.cos(v)) * q(np.sin(u))).ravel() * d / 2]; return M(V, orient(V, grid_f(n * 2, n, True), V))
def extrude(poly, d, b=0.):
    """2D outline (x, y) extruded along z, centred."""
    from shapely.geometry import Polygon
    m = trimesh.creation.extrude_polygon(Polygon(poly), d); m.apply_translation([0, 0, -d / 2]); return M(m.vertices, m.faces).hard()
def blade(L, w, bend=.6, lift=1., n=8, fold=.25):
    """A leaf growing from the origin towards +z and drooping."""
    t = np.linspace(0, 1, n); c = np.c_[0 * t, L * (lift * t - bend * t * t), L * t * (1 - .25 * bend * t)]; wd = w * np.sin(np.pi * np.clip(t * .94 + .06, 0, 1)) ** .75; V = np.concatenate([[c[i] + [-wd[i], fold * wd[i], 0], c[i], c[i] + [wd[i], fold * wd[i], 0]] for i in range(n)]); return M(V, orient(V, grid_f(3, n), np.tile([0, 1., 0], (len(V), 1))))
def frame(w, h, t=.05, d=.04):
    """Moulded picture frame, vertical, facing +z, centred."""
    prof = np.array([(0, 0), (0, d * .6), (t * .2, d), (t * .45, d * .7), (t * .7, d * .85), (t, d * .3), (t, 0)]); C = [(-1, -1), (1, -1), (1, 1), (-1, 1)]; R = [[np.array([cx * (w / 2 + t - a), cy * (h / 2 + t - a), z]) for cx, cy in C] for a, z in prof]; m = quads([[R[i][j], R[i][(j + 1) % 4], R[i + 1][(j + 1) % 4], R[i + 1][j]] for i in range(len(prof) - 1) for j in range(4)]); return m

class Room:
    def __init__(s, name, w, d, h=3.4): s.name, s.w, s.d, s.h, s.parts, s.nodes, s.lights, s.spots, s.doors, s.people, s.tex = name, w, d, h, [], {}, [], {}, [], [], []; s.oid = 0; s.cur = None; s.solids = []
    def node(s, name, pivot): s.nodes[name] = [float(x) for x in pivot]; s.cur = name; return s
    def end(s): s.cur = None
    def add(s, mat, m, tone=1., x=0, y=0, z=0, ry=0, rx=0, rz=0, k=1., cast=True, two=False, tess=.24, walk=True):
        m = m.t(x, y, z, ry, rx, rz, k) if any((x, y, z, ry, rx, rz)) or k != 1. else m
        if m.flat and tess:
            e = np.linalg.norm(m.v[m.f] - np.roll(m.v[m.f], 1, 1), axis=2).max()
            if e > tess and m.uv is None: m = bisect(m.v, m.f, tess)
        n = vnormals(m.v, m.f)
        s.oid = s.oid % 250 + 1; s.parts.append(dict(m=m, n=n, mat=MATS.index(mat), tone=np.broadcast_to(tone, len(m.v)).astype(float), id=s.oid, node=s.cur, cast=cast, two=two, walk=walk)); return m
    def many(s, mat, ms, tones=None, **k): m = join(*ms); t = np.concatenate([np.full(len(q.v), 1. if tones is None else tones[i]) for i, q in enumerate(ms)]) ; s.add(mat, m, t if len(t) == len(m.v) else 1., tess=None, **k)
    def light(s, x, y, z, power, r=.08, kind='warm', key=False): s.lights.append(dict(p=[x, y, z], power=power, r=r, kind=kind, key=key))
    def moon(s, d, power): s.lights.append(dict(d=[float(q) for q in norm(np.array(d, float))], power=power, kind='moon'))
    def spot(s, id, at, eye, look=None, fov=30, stand=None): s.spots[id] = dict(at=list(map(float, at)), eye=list(map(float, eye)), look=list(map(float, at if look is None else look)), fov=fov, stand=stand)
    def door(s, to, x, z, ry, spawn=None, leaves=(), **more): s.doors.append(dict(to=to, at=[x, 1.25, z], yaw=ry, spawn=spawn, leaves=list(leaves), **more))

    # ---- shell ----
    def wall(s, a, b, holes=(), mat='paper', y0=0, y1=None, dado=1.0, dadomat='wood', trim='wood', step=.085, tone=1., skirt=True, corn=True):
        """Wall from a to b (x, z); q runs left to right as seen from inside the room. holes: (from, to, bottom, top) along the wall."""
        a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); u = (b - a) / L; nrm = np.array([-u[1], u[0]]); y1 = s.h if y1 is None else y1; ry = np.degrees(np.arctan2(nrm[0], nrm[1])); put = lambda m, q, y, off=0.: m.t(a[0] + u[0] * q + nrm[0] * off, y, a[1] + u[1] * q + nrm[1] * off, ry)
        DH = [h for h in holes if h[2] <= y0 + .01]; low_, up_ = [], []
        ys = sorted({y0, y1, *([dado] if dado else []), *[h[2] for h in holes], *[h[3] for h in holes]}); xs = sorted({0, L, *[h[0] for h in holes], *[h[1] for h in holes]}); inside = lambda x, y: any(h[0] < x < h[1] and h[2] < y < h[3] for h in holes)
        for i in range(len(xs) - 1):
            for j in range(len(ys) - 1):
                x0, x1, q0, q1 = xs[i], xs[i + 1], ys[j], ys[j + 1]
                if x1 - x0 < 1e-3 or q1 - q0 < 1e-3 or inside((x0 + x1) / 2, (q0 + q1) / 2): continue
                m = put(sheet(x1 - x0, q1 - q0, step), (x0 + x1) / 2, (q0 + q1) / 2); m.uv = None; (low_ if dado and q1 <= dado + 1e-6 else up_).append(m)
        # one mesh per finish, so no ink line shows where the sheets meet
        if low_: s.many(dadomat, low_, [tone] * len(low_))
        if up_: s.many(mat, up_, [tone] * len(up_))
        def rail(y, h_, d_, x0=0, x1=L): s.add(trim, put(box(x1 - x0, h_, d_, .008), (x0 + x1) / 2, y, d_ / 2), 1.05, tess=.2)
        def runs(y): 
            cuts = sorted([(h[0] - .13, h[1] + .13, *h[2:]) if h in DH else h for h in holes if h[2] <= y < h[3]]); q = 0
            for h in cuts: 
                if h[0] - q > .06: yield q, h[0]
                q = h[1]
            if L - q > .06: yield q, L
        if skirt:
            for r in runs(.02): rail(0, .13, .025, *r)
        if dado:
            for r in runs(dado): rail(dado - .03, .055, .035, *r)
            for r in runs(dado * .5):
                n = max(1, round((r[1] - r[0]) / .75)); w = (r[1] - r[0]) / n
                for i in range(n): fw = max(.10, w - .20); s.add(dadomat, put(frame(fw, dado - .42, .026, .016), r[0] + w * (i + .5), .09 + dado / 2, .0), 1.14); s.add(dadomat, put(box(fw - .07, dado - .49, .012, .008), r[0] + w * (i + .5), .09 + dado / 2 - (dado - .49) / 2, .004), 1.05)
        if corn: rail(y1 - .10, .10, .15); rail(y1 - .17, .075, .10); rail(y1 - .23, .045, .05); n = int(L / .16); s.many(trim, [put(box(.075, .055, .05, .004), L * (i + .5) / n, y1 - .165, .118) for i in range(n)], [1.25] * n, walk=False)
        return put
    def window(s, put, q, w, y, h, cols=2, rows=4, curtain='velvet', tone=1., mat='wood', pane='night', depth=.16, view=1.):
        for x in (-w / 2, w / 2): s.add(mat, put(box(.07, h + .14, depth, .006), q + x, y - .07, -depth / 2 + .04), 1.1)
        s.add(mat, put(box(w + .24, .09, .09, .01), q, y + h, .02), 1.15); s.add(mat, put(box(w + .24, .05, .16, .01), q, y - .06, .02), 1.2)
        for i in range(1, cols): s.add(mat, put(box(.035, h, .035, .004), q - w / 2 + w * i / cols, y, -.05), 1.1)
        for i in range(1, rows): s.add(mat, put(box(w, .028, .03, .004), q, y + h * i / rows, -.05), 1.1)
        s.add(pane, put(sheet(w, h, .3), q, y + h / 2, -.07), view, cast=False)
        if curtain:
            H = y + h + .28; nu, nv = 46, 26
            for sg in (1, -1):
                u, t = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); wd = (w * .30 + .16) * (1 - .42 * np.exp(-((t - .60) / .20) ** 2)); X = sg * (w / 2 + .24) - sg * u * wd; Z = .10 + .030 * np.sin(u * 34 + t * 2) * (.6 + .4 * t) + .012 * np.sin(u * 61); Y = H * (1 - t) + .02; V = np.c_[X.ravel(), Y.ravel(), Z.ravel()]; f = grid_f(nu, nv); s.add(curtain, put(M(V, orient(V, f, np.tile([0, 0, 1.], (len(V), 1)))), q, 0), tone, two=True)
                s.add('gold', put(tube([[sg * (w / 2 + .25), H * .40, .06], [sg * (w / 2 + .12), H * .385, .15], [sg * (w / 2 - .02), H * .40, .10]], .012), q, 0), 1.)
            s.add('gold', put(tube([[-w / 2 - .42, H + .02, .10], [w / 2 + .42, H + .02, .10]], .017, 10), q, 0)); s.many('gold', [put(ball(.036), q + x, H + .02, .10) for x in (-w / 2 - .43, w / 2 + .43)])
    def walls(s, holes=((), (), (), ()), **k):
        """Back, right, front, left. Returns the four placing functions."""
        W, D = s.w / 2, s.d / 2; C = [((-W, -D), (W, -D)), ((W, -D), (W, D)), ((W, D), (-W, D)), ((-W, D), (-W, -D))]; return [s.wall(a, b, h, **k) for (a, b), h in zip(C, holes)]
    def wspot(s, id, put, q, y, dist, fov=30, side=0., up=0., look=None):
        f = lambda *p: put(M([[0, 0, 0]], [[0, 0, 0]]), *p).v[0]; s.spot(id, f(q, y, .03), f(q + side, y + up, dist), None if look is None else f(*look), fov)
    def solid(s, x0, x1, y1, z0, z1): s.solids.append([x0, x1, y1, z0, z1])    # the camera stays out of these
    def person(s, id, x, z, yaw, pose='stand', y=0.): s.people.append(dict(id=id, at=[x, y, z], yaw=yaw, pose=pose))
    def shell(s, floor='parquet', ceil='plaster', tone=1., beams=0, ctone=.8, step=.075):
        m = plane(s.w, s.d, step); m.uv = None; s.add(floor, m, tone)
        if ceil:
            m = plane(s.w, s.d, .16).t(rx=180, y=s.h); m.uv = None; s.add(ceil, m, ctone)
            for i in range(beams): s.add('darkwood', box(s.w, .18, .16, .012), .9, y=s.h - .18, z=-s.d / 2 + s.d * (i + .5) / beams)

    # ---- bake ----
    def bake(s, rays=28, soft=8):
        P = s.parts; V = np.concatenate([p['m'].v for p in P]); N = np.concatenate([p['n'] for p in P]); k = 0; Fs = []
        for p in P:
            if p['cast']: Fs.append(p['m'].f + k)
            k += len(p['m'].v)
        occ = trimesh.Trimesh(V, np.concatenate(Fs), process=False); two = np.concatenate([np.full(len(p['m'].v), p['two']) for p in P]); tris, fn = occ.triangles, occ.face_normals
        kk = np.arange(rays) + .5; ph = np.arccos(np.sqrt(1 - kk / rays)); th = np.pi * (1 + 5 ** .5) * kk; d = np.c_[np.cos(th) * np.sin(ph), np.cos(ph), np.sin(th) * np.sin(ph)]; t = np.cross(N, np.where(np.abs(N[:, 1:2]) < .9, [[0, 1, 0]], [[1, 0, 0]])); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; b = np.cross(N, t); ao = np.zeros(len(V))
        for q in d:
            D = t * q[0] + N * q[1] + b * q[2]; O = V + N * .004 + D * .002; tri = occ.ray.intersects_first(O, D); hit = tri >= 0; f = np.zeros(len(V))
            if hit.any(): dd = np.abs(((tris[tri[hit], 0] - O[hit]) * fn[tri[hit]]).sum(1) / (np.abs((D[hit] * fn[tri[hit]]).sum(1)) + 1e-6)); f[hit] = np.clip(1 - dd / .7, 0, 1) ** 1.3
            ao += f
        ao = 1 - ao / rays; warm, cool = np.zeros(len(V)), np.zeros(len(V)); g = np.random.default_rng(1)
        for L in s.lights:
            acc = np.zeros(len(V)); n = soft
            for i in range(n):
                if L['kind'] == 'moon': D = np.tile(norm(-np.array(L['d']) + g.normal(0, .012, 3)), (len(V), 1)); dist = np.full(len(V), 1e3); att = 1.
                else: q = np.array(L['p']) + norm(g.normal(size=3)) * L['r']; D = q - V; dist = np.linalg.norm(D, axis=1); D = D / dist[:, None]; att = 1 / (dist ** 2 + .25)
                c = (D * N).sum(1); c = np.where(two, np.abs(c) * .8 + .1, c); lit = c > 0; O = V + N * .006 * np.where(two & ((D * N).sum(1) < 0), -1, 1)[:, None]; vis = np.zeros(len(V))
                if lit.any(): tri, ry, loc = occ.ray.intersects_id(O[lit], D[lit], multiple_hits=False, return_locations=True); blocked = np.zeros(lit.sum(), bool); dh = np.linalg.norm(loc - O[lit][ry], axis=1); blocked[ry[dh < dist[lit][ry] - .02 - L.get('r', 0)]] = True; vis[lit] = ~blocked
                acc += vis * np.clip(c, 0, 1) * att
            acc = acc / n * L['power']
            if L['kind'] == 'warm': dist = np.linalg.norm(np.array(L['p']) - V, axis=1); warm += acc + .10 * L['power'] / (dist ** 2 + 1.6) * ao
            else: cool += acc
        return V, N, ao, warm, cool, occ
    def outline(s, cell=.04, rad=.20, out=.64):
        """What a walking body meets: signed distance to the nearest solid on a fine grid, and what that solid is made of.
        Body height counts in full; things at head height (shelves, the stairs' underside) may come 10 cm closer. Leaves and
        light are not solid: they are only marked, so they can rustle."""
        from scipy.ndimage import distance_transform_edt as edt, label
        nx, nz = int(np.ceil((s.w + 2 * out) / cell)), int(np.ceil((s.d + 2 * out) / cell)); g = np.zeros((3, nz, nx), bool); of = np.zeros((nz, nx), np.uint8); r = np.random.default_rng(5); u = r.random((60, 2)); f = u.sum(1) > 1; u[f] = 1 - u[f]; u = np.r_[u, [[0, 0], [1, 0], [0, 1], [.5, 0], [0, .5], [.5, .5]]]
        for p in s.parts:
            mat = MATS[p['mat']]; soft = mat in SOFT
            if p['node'] == 'fx' or mat == 'beam' or not p['walk'] and not soft: continue
            t = p['m'].v[p['m'].f]; t = t[(t[:, :, 1].max(1) > .10) & (t[:, :, 1].min(1) < 1.72)]
            for t in np.array_split(t, len(t) // 60000 + 1) if len(t) else ():
                q = (t[:, None, 0] + (t[:, None, 1] - t[:, None, 0]) * u[None, :, :1] + (t[:, None, 2] - t[:, None, 0]) * u[None, :, 1:]).reshape(-1, 3); q = q[(q[:, 1] > .10) & (q[:, 1] < 1.72)]; i = ((q[:, 0] + s.w / 2 + out) / cell).astype(int); j = ((q[:, 2] + s.d / 2 + out) / cell).astype(int); ok = (i >= 0) & (i < nx) & (j >= 0) & (j < nz); i, j, y = i[ok], j[ok], q[ok, 1]; lay = np.full(len(i), 2) if soft else (y > 1.45).astype(int); g[lay, j, i] = True
                if not soft: of[j, i] = FEEL.get(mat, 1)
        for k in (0, 1): g[k, 0] = g[k, -1] = True; g[k, :, 0] = g[k, :, -1] = True
        d = np.minimum(edt(~g[0]) * cell, edt(~g[1]) * cell + .10) - cell / 2
        # only the part of the floor she can get to stays open: hollow furniture and shut nooks become solid
        lab, n = label(d >= rad); mid = np.zeros_like(g[0]); e = int(out / cell) + 4; mid[e:-e, e:-e] = True; best = 1 + np.argmax([((lab == i) & mid).sum() for i in range(1, n + 1)])
        if getattr(s, 'inside', None): best = lab[int((s.inside[1] + s.d / 2 + out) / cell), int((s.inside[0] + s.w / 2 + out) / cell)] or best # out of doors the street is larger than the garden
        room = edt(lab != best) * cell < rad; sd = edt(room) * cell - edt(~room) * cell
        near = edt(~(g[0] | g[1]), return_distances=False, return_indices=True); return dict(cell=cell, w=nx, h=nz, x=-s.w / 2 - out, z=-s.d / 2 - out), np.clip(np.round(sd * 100), -127, 127).astype('i1'), (of[near[0], near[1]] | g[2] * 128).astype('u1')
