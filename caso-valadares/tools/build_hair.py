"""Writes src/gen/hair.js: the locks of every head as curves, and the shape of the clothes they rest on.
The game grows and moves the hairs (src/engine/hair.js). Run after build_people.py: python3 build_hair.py"""
import base64, gzip, json, os, re, sys, warnings; warnings.filterwarnings('ignore')
import numpy as np
from multiprocessing import Pool
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates
import body, people
from outfit import Tailor
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/gen/hair.js')
STYLE = dict(lia='tail', celeste='bun', otavio='slick', severino='sides', barros='crop', augusto='sides')
SERENO = dict(leta='bun', fausto='slick', tonico='crop', jussara='bun', vidal='sides', anacleto='slick')  # chapter 2 travels in a file of its own; IRIS = ['wavy', 'rabo', 'coque', 'bob', 'tranca', 'curto']  # every one of these is laid on every outfit of hers
SERRA = dict(aristeu='sides', norma='bob', heitor='slick', olimpia='curto', inacio='crop')  # chapter 3. The sister's hair is nobody's business; Barros keeps his own
NOTURNO = dict(abilio='sides', gloria='curto', pericles='slick', jovino='slick', quirino='sides', moca='bob', senhora='bun', viajante='slick', roceiro='sides', recruta='crop', menino='crop')  # chapter 4. What Filo and the widow have on their heads hides all of it
KINDS = ['side', 'fringe', 'tail', 'held', 'wisp']

CLOTH = ('sweater', 'coat', 'trim', 'scarf', 'shirt', 'vest', 'dress', 'fur', 'satin', 'tie', 'skin'); FINE, CELL, UNIT = .005, .010, .0005

def clothes(who):
    """How far every point around the neck is from the finished clothes, negative inside: a grid that travels with the chest."""
    s = open(os.path.join(os.path.dirname(OUT), who + '.js')).read(); M = json.loads(re.search(r'export const META = (.*?);\n', s)[1]); raw = gzip.decompress(base64.b64decode(re.search(r'DATA = "([^"]+)"', s)[1])); lo, hi = np.array(M['lo']), np.array(M['hi']); g = M['groups']['body']; at = lambda t, k, n: np.frombuffer(raw, t, g['n'] * n, g[k]).reshape(-1, n)
    v = lo + at('<u2', 'pos', 3) / 65535 * (hi - lo); mat = at('u1', 'att', 4)[:, 1]; f = np.frombuffer(raw, '<u4' if g['big'] else '<u2', g['t'] * 3, g['idx']).reshape(-1, 3).astype(int); ok = np.isin(mat, [M['mats'].index(m) for m in CLOTH]); J = {b[0]: np.array(b[2]) for b in M['bones']}; nk = J['neck01']
    o = nk + [-.27, -.22, -.25]; dim = np.array([108, 84, 100]); T = v[f[ok[f].all(1)]]; T = T[((T.max(1) > o) & (T.min(1) < o + dim * FINE)).all(1)]; r = np.random.default_rng(1); area = np.linalg.norm(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]), axis=1) / 2; n = np.ceil(area / .0016 ** 2).astype(int) + 1; i = np.repeat(np.arange(len(T)), n); a, b = r.random((2, len(i))); k = a + b > 1; a[k], b[k] = 1 - a[k], 1 - b[k]
    P = T[i, 0] + a[:, None] * (T[i, 1] - T[i, 0]) + b[:, None] * (T[i, 2] - T[i, 0]); q = np.floor((P - o) / FINE).astype(int); q = q[((q >= 0) & (q < dim)).all(1)]; S = np.zeros(dim, bool); S[tuple(q.T)] = True
    solid = np.maximum.accumulate(S[:, ::-1], axis=1)[:, ::-1]  # whatever has cloth above it
    X, Z = np.meshgrid(o[0] + (np.arange(dim[0]) + .5) * FINE - nk[0], o[2] + (np.arange(dim[2]) + .5) * FINE - nk[2] - .02, indexing='ij'); R = np.hypot(X, Z); A = ((np.arctan2(X, Z) / (2 * np.pi) + .5) * 90).astype(int) % 90
    for y in range(dim[1]):  # and whatever a collar or a scarf goes round
        m = np.zeros(90); np.maximum.at(m, A[S[:, y]], R[S[:, y]]); solid[:, y] |= R < m[A]
    D = gaussian_filter((distance_transform_edt(~solid) - distance_transform_edt(solid)) * FINE, .9)[::2, ::2, ::2];
    W = at('u1', 'bw', 4); I = at('u1', 'bi', 4); worn = np.isin(mat, [M['mats'].index(m) for m in ('scarf', 'coat', 'trim', 'fur', 'shirt')]) & (v[:, 2] < nk[2] + .03) & (np.abs(v[:, 0]) < .14); sets = []
    for a, b in ((-.05, .035), (.060, .12)):  # low down the clothes follow the chest, the rim of a collar follows the neck and the head
        k = worn & (v[:, 1] > nk[1] + a) & (v[:, 1] < nk[1] + b); w = np.zeros(len(M['bones'])); np.add.at(w, I[k].ravel(), W[k].ravel()); top = [q for q in np.argsort(-w)[:8] if w[q] > .03 * w.sum()]; sets.append([(M['bones'][q][0], round(float(w[q] / w[top].sum()), 4), M['bones'][q][2]) for q in top])
    if not sets[1]: sets[1] = sets[0]
    return dict(o=o + FINE / 2, d=D - .002, low=sets[0], rim=sets[1], y=[round(float(nk[1] + .035), 4), round(float(nk[1] + .070), 4)])

def drape(G, F, skull):
    """Lets the locks down on the clothes: what would pass through the cloth lies on top of it instead."""
    f = lambda P: map_coordinates(F['d'], ((P - F['o']) / CELL).T, order=1, mode='nearest'); e = np.eye(3) * .006; n = 0
    for g in G:
        if g['kind'] in ('fringe', 'held') or g.get('laid'): continue
        P0 = g['p']; P = P0.copy(); L = np.linalg.norm(np.diff(P, axis=0), axis=1); room = .0080 + .30 * min(g['layer'], .02); u = np.linspace(0, 1, len(P)); free = g['free'] > .03
        if (f(P) > room).all(): continue
        n += 1
        for it in range(70):
            D = P - P0; D[1:-1] += .30 * ((D[:-2] + D[2:]) / 2 - D[1:-1]); D[-1] += .3 * (D[-2] - D[-1]); D[free] *= .96; Q = P0 + D; Q[~free] = P0[~free]
            for k in range(1, len(P)):
                if not free[k]: continue
                d = Q[k] - Q[k - 1]; Q[k] = Q[k - 1] + d / np.linalg.norm(d) * L[k - 1]; s = f(Q[k][None])[0]
                if s < room: N = np.array([f((Q[k] + a)[None])[0] - f((Q[k] - a)[None])[0] for a in e]); o = (Q[k] - skull['c']) * [1, 0, 1]; N = N / max(1e-6, np.linalg.norm(N)) + (1.6 * o / max(1e-6, np.linalg.norm(o)) if s < .002 else 0); Q[k] += N / max(1e-6, np.linalg.norm(N)) * min(.012, room - s)
            P = Q
        a = np.array([1., 0, 1]); g['width'] *= np.clip(np.linalg.norm((P[-1] - skull['c']) * a) / max(.03, np.linalg.norm((P0[-1] - skull['c']) * a)), 1, 1.45); g['p'] = P; g['free'] = np.maximum(g['free'], np.where(np.linalg.norm(P - P0, axis=1) > .004, .30, 0))
    return n

def pack(T, F, style, who):
    G = T.guides; print(who, style, 'laid on the clothes:', drape(G, F, T.skull), 'of', len(G), flush=True); P = np.stack([g['p'] for g in G]); lo, hi = P.min((0, 1)) - .001, P.max((0, 1)) + .001; S = T.skull
    parts = [np.round((P - lo) / (hi - lo) * 65535).astype('<u2'), np.stack([np.round(g['free'] * 255) for g in G]).astype('u1'), np.array([[round(min(g['width'], .025) * 1e4), round(min(g['tone'], 2) * 127), KINDS.index(g['kind']), 0] for g in G], 'u1'), np.round(S['r'] / .25 * 255).clip(0, 255).astype('u1'), np.round(F['d'] / UNIT).clip(-127, 127).astype('i1')]
    raw, at = b'', []
    for a in parts: raw += b'\0' * (-len(raw) % 4); at.append(len(raw)); raw += a.tobytes()
    m = dict(style=style, n=len(G), k=P.shape[1], lo=lo.round(5).tolist(), hi=hi.round(5).tolist(), at=at, skull=dict(c=np.round(S['c'], 5).tolist(), el=[round(float(e), 5) for e in S['el']], n=list(S['r'].shape)), head=T.J('head').round(5).tolist(), cloth=dict(o=F['o'].round(5).tolist(), n=list(F['d'].shape), cell=CELL, unit=UNIT, low=F['low'], rim=F['rim'], y=F['y']))
    if getattr(T, 'ribbon', None): m['ribbon'] = {k: np.round(v, 5).tolist() for k, v in T.ribbon.items()}
    return style, m, base64.b64encode(gzip.compress(raw, 9)).decode()

def one(who):
    mine = who.startswith('iris'); k, _ = people.CAST[who]; B = body.build(k['spec']); F = clothes(who); far = lambda P: map_coordinates(F['d'], ((P - F['o']) / CELL).T, order=1, mode='nearest'); R = []
    for style in IRIS if mine else [{**STYLE, **SERENO, **SERRA, **NOTURNO}[who]]:
        T = Tailor(B, k['spec']); T.skin(); T.hair(style, far)
        if style == 'tranca': [g.update(laid=True) for g in T.guides if g['kind'] == 'tail']
        R.append(pack(T, F, style, who))
    if mine: save(who.replace('iris', 'hair_iris') + '.js', R)
    return who, R

def save(name, R):
    p = os.path.join(os.path.dirname(OUT), name); open(p, 'w').write('// Generated by tools/build_hair.py. Do not edit.\nexport const HAIR = {\n' + ''.join(f'  {w}: {{ META: {json.dumps(m, separators=(",", ":"))}, DATA: "{d}" }},\n' for w, m, d in R) + '};\n'); print(name, os.path.getsize(p) // 1024, 'kB', flush=True)

if __name__ == '__main__':
    want = [q for a in sys.argv[1:] for q in (SERENO if a == 'sereno' else SERRA if a == 'serra' else NOTURNO if a == 'noturno' else [a])] or [*STYLE, *SERENO, *SERRA, *NOTURNO, *[n for n in people.CAST if n.startswith('iris')]]
    with Pool(4) as p: R = p.map(one, want, chunksize=1)
    if set(SERENO) <= {w for w, _ in R}: save('hair_sereno.js', [(w, *r[0][1:]) for w, r in R if w in SERENO])
    if set(SERRA) <= {w for w, _ in R}: save('hair_serra.js', [(w, *r[0][1:]) for w, r in R if w in SERRA])
    if set(NOTURNO) <= {w for w, _ in R}: save('hair_noturno.js', [(w, *r[0][1:]) for w, r in R if w in NOTURNO])
    if not sys.argv[1:]: save('hair.js', [(w, *r[0][1:]) for w, r in R if w in STYLE])
