"""Body: MakeHuman CC0 base mesh -> shaped, posed, with a reduced skeleton (metres, feet at y=0, facing +z)."""
import json, os
import numpy as np

MH = os.environ.get('MAKEHUMAN_DATA', '/home/user/makehumancommunity/makehuman/makehuman/data')

FAN = -.08           # how much of the model's spread between the fingers is kept
THUMB = (16, 14)     # degrees: the thumb towards the first finger, and round in front of the palm

def load_obj(path):
    v, vt, faces, groups = [], [], [], []
    g = None
    for line in open(path):
        p = line.split()
        if not p: continue
        if p[0] == 'v': v.append([float(x) for x in p[1:4]])
        elif p[0] == 'g': g = p[1]
        elif p[0] == 'f':
            faces.append([int(x.split('/')[0]) - 1 for x in p[1:]]); groups.append(g)
    return np.array(v), faces, groups

def target(v, name, w=1.0):
    for line in open(f'{MH}/targets/{name}.target'):
        if line.startswith('#') or not line.strip(): continue
        a = line.split(); v[int(a[0])] += w * np.array([float(a[1]), float(a[2]), float(a[3])])

def target_mask(n, name):
    m = np.zeros(n)
    for line in open(f'{MH}/targets/{name}.target'):
        if line.startswith('#') or not line.strip(): continue
        a = line.split(); m[int(a[0])] = np.linalg.norm([float(x) for x in a[1:4]])
    return m / max(m.max(), 1e-9)

def both(v, name, w):
    target(v, name.replace('@', 'l'), w); target(v, name.replace('@', 'r'), w)

SHAPE = [
    ('macrodetails/caucasian-female-young', .45), ('macrodetails/asian-female-young', .25), ('macrodetails/african-female-young', .30),
    ('macrodetails/universal-female-young-averagemuscle-averageweight', .75), ('macrodetails/universal-female-young-averagemuscle-minweight', .25),
    ('macrodetails/proportions/female-young-averagemuscle-averageweight-idealproportions', .3),
    ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .5),
    # an original face: soft square jaw, strong nose, full lips, slightly upturned eyes
    ('head/head-oval', .35), ('chin/chin-width-incr', .12), ('chin/chin-prominent-incr', .15),
    ('nose/nose-hump-incr', .22), ('nose/nose-point-up', .15), ('nose/nose-scale-horiz-decr', .25), ('nose/nose-width3-decr', .15),
    ('mouth/mouth-upperlip-volume-incr', .35), ('mouth/mouth-lowerlip-volume-incr', .4), ('mouth/mouth-cupidsbow-incr', .35),
    ('mouth/mouth-scale-horiz-incr', .1), ('mouth/mouth-angles-up', .15),
]
SHAPE_LR = [('eyes/@-eye-scale-incr', .55), ('eyes/@-eye-corner2-up', .35), ('eyes/@-eye-height2-incr', .25), ('eyes/@-eye-bag-incr', .12), ('cheek/@-cheek-bones-incr', .35), ('cheek/@-cheek-volume-decr', .2)]

KEEP = ['root', 'spine05', 'spine04', 'spine03', 'spine02', 'spine01', 'neck01', 'neck02', 'neck03', 'head', 'jaw']
for s in 'LR':
    KEEP += [f'{b}.{s}' for b in ['eye', 'orbicularis03', 'orbicularis04', 'clavicle', 'shoulder01', 'upperarm01', 'upperarm02', 'lowerarm01', 'lowerarm02', 'wrist',
             'metacarpal1', 'metacarpal2', 'metacarpal3', 'metacarpal4', 'pelvis', 'upperleg01', 'upperleg02', 'lowerleg01', 'lowerleg02', 'foot']]
    KEEP += [f'finger{i}-{j}.{s}' for i in range(1, 6) for j in range(1, 4)] + [f'toe1-{j}.{s}' for j in (1, 2)] + [f'toe{i}-{j}.{s}' for i in range(2, 6) for j in (1, 2)]

def rot(axis, deg):
    a = np.radians(deg); axis = np.array(axis, float) / np.linalg.norm(axis); K = np.array([[0, -axis[2], axis[1]], [axis[2], 0, -axis[0]], [-axis[1], axis[0], 0]])
    return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K

class Body: pass

# Expressions become morph targets on the head: name -> [(unit, weight)]
U = 'expression/units/caucasian/'
# '@' is a side of the face: such an expression becomes two, one for each half. Entries starting with '~' are soft pulls of our own, see PULL.
MORPHS = {
    'smile@': [('^smile', 1.), ('~cheek', .60)], 'open': [('mouth-open', .75)], 'sad': [('mouth-depression', 1.1)], 'frown': [('mouth-depression', 1.5), ('neck-platysma', .35), ('mouth-compression', .25)],
    'purse': [('mouth-pursing', .6), ('mouth-protusion', .3)], 'press': [('mouth-compression', .7), ('mouth-retraction', .5)], 'ee': [('mouth-retraction', 1.1), ('mouth-part-later', .40)], 'ooh': [('mouth-protusion', .55), ('mouth-pursing', .35)],
    'upper': [('mouth-elevation', 1.1), ('mouth-parling', .8)], 'sneer@': [('nose-left-elevation', 1.2), ('nose-right-elevation', 1.2), ('nose-left-dilatation', 1.), ('nose-right-dilatation', 1.), ('~sneer', 1.)], 'cheek@': [('~cheek', 1.)],
    'browUp@': [('~browUp', 1.)], 'browOut@': [('~browOut', 1.)], 'browIn@': [('~browIn', 1.)], 'browDown@': [('~browDown', 1.)], 'squeeze': [('~squeeze', 1.)],
    'wide@': [('eye-left-opened-up', 1.2), ('eye-right-opened-up', 1.2)], 'lid@': [('~lid', 1.)], 'squint@': [('eye-left-slit', 1.), ('eye-right-slit', 1.)], 'blink': [('eye-left-closure', 1.), ('eye-right-closure', 1.)],
}
# where a muscle pulls, how far around it the skin follows (out, down, up) and which way it goes; measured from the eye, in half eye distances, x outwards
PULL = {'browUp': ((.10, .70), (.75, .26, .75), (0, .25, .02)), 'browOut': ((.55, .72), (.42, .26, .65), (.03, .25, -.01)), 'browIn': ((-.50, .58), (.34, .26, .70), (-.03, .27, .03)), 'browDown': ((-.30, .60), (.52, .30, .60), (-.05, -.23, .03)),
        'squeeze': ((-.62, .55), (.30, .34, .40), (-.11, -.03, .05)), 'lid': ((.04, -.30), (.62, .26, .16), (0, .13, .015)), 'cheek': ((.12, -1.05), (.55, .55, .42), (.03, .17, .10)), 'sneer': ((-.55, -1.60), (.30, .30, .60), (.02, .10, .02))}
def smile(v, front):
    """Both corners of the mouth travel back, out and up, the lips stretch thin along the way and the cheeks make room.
    Measured in half mouths: x 0 in the middle, 1 at the corner."""
    e = np.zeros_like(v); target(e, U + 'mouth-corner-puller'); c = int(np.argmax(np.linalg.norm(e, axis=1) * (v[:, 0] > 0) * (front > .5))); h = v[c, 0]; o = np.zeros_like(v); target(o, U + 'mouth-open')
    x = np.abs(v[:, 0]) / h; y = (v[:, 1] - v[c, 1]) / h - .10 * (1 - np.clip(x, 0, 1) ** 2); out = np.exp(-(np.maximum(0, x - 1) / .62) ** 2); up = np.exp(-(y / np.where(y > 0, .95, .62)) ** 2) * front * (v[:, 2] > v[c, 2] - 1.3 * h)
    lip = np.exp(-(y / .42) ** 4) * out; d = np.zeros_like(v); m = np.clip(x, 0, 1)
    d[:, 0] = np.sign(v[:, 0]) * .17 * m ** 1.1 * out * up; d[:, 1] = (.36 * m ** 2.0 - .035) * out * up - .26 * y * lip * front; d[:, 2] = -(.03 + .10 * m ** 2) * out * up; return d * h

def morphs(v, eye, head):
    """names, (points, shapes, 3): every expression of the face as offsets"""
    n = len(v); q = np.c_[(np.abs(v[:, 0]) - eye[0]), v[:, 1] - eye[1], v[:, 2] - eye[2]] / eye[0]; front = np.clip((q[:, 2] + 1.6) / .9, 0, 1) * (head > .5); out = []; names = []; half = np.clip(.5 + v[:, 0] / (.30 * eye[0]), 0, 1); half = half * half * (3 - 2 * half)
    for name, parts in MORPHS.items():
        d = np.zeros((n, 3))
        for u, w in parts:
            if u[0] == '^': d += w * smile(v, front); continue
            if u[0] != '~': e = np.zeros((n, 3)); target(e, U + u, w * .1); d += e; continue
            (cx, cy), (sx, dn, up), mv = PULL[u[1:]]; y = q[:, 1] - cy; g = np.exp(-((q[:, 0] - cx) / sx) ** 2 - (y / np.where(y > 0, up, dn)) ** 2) * front * w * eye[0]; d += np.c_[g * mv[0] * np.sign(v[:, 0]), g * mv[1], g * mv[2]]
        if name[-1] == '@': names += [name[:-1] + 'L', name[:-1] + 'R']; out += [d * half[:, None], d * (1 - half)[:, None]]
        else: names.append(name); out.append(d)
    return names, np.stack(out, 1)

def build(spec=None):
    SHAPE, SHAPE_LR = (spec['shape'], spec['lr']) if spec and 'shape' in spec else (globals()['SHAPE'], globals()['SHAPE_LR'])
    v, faces, groups = load_obj(f'{MH}/3dobjs/base.obj'); n = len(v)
    for t, w in SHAPE: target(v, t, w)
    for t, w in SHAPE_LR: both(v, t, w)
    rig = json.load(open(f'{MH}/rigs/default.mhskel')); wj = json.load(open(f'{MH}/rigs/default_weights.mhw'))['weights']
    bones = rig['bones']; J = rig['joints']; jp = lambda k: v[J[k]].mean(0)
    # reduced skeleton: dropped bones give their weight to the nearest kept ancestor
    keep = set(KEEP)
    def anc(b):
        while b not in keep: b = bones[b]['parent']
        return b
    order = []
    def visit(b):
        if b in order: return
        p = bones[b]['parent']
        if p: visit(anc(p))
        order.append(b)
    for b in KEEP: visit(b)
    idx = {b: i for i, b in enumerate(order)}; parent = [idx[anc(bones[b]['parent'])] if bones[b]['parent'] else -1 for b in order]
    W = np.zeros((n, len(order)))
    for b, lst in wj.items():
        k = idx[anc(b)]
        for vi, w in lst: W[vi, k] += w
    s = W.sum(1, keepdims=True); W = np.divide(W, s, out=np.zeros_like(W), where=s > 0)
    head = np.array([jp(bones[b]['head']) for b in order]); tail = np.array([jp(bones[b]['tail']) for b in order])
    # metres, ground at 0
    body = np.unique(np.concatenate([f for f, g in zip(faces, groups) if g == 'body']))
    y0 = v[body, 1].min(); sc = .1
    f = lambda p: (p - [0, y0, 0]) * sc
    v, head, tail = f(v), f(head), f(tail)
    # relaxed rest pose (arms by the side); garments are cut in this pose
    M = [np.eye(4) for _ in order]
    local = {}
    for side, sg in (('L', 1), ('R', -1)):
        a = head[idx[f'upperarm01.{side}']]; b = head[idx[f'wrist.{side}']]; d = b - a
        cur = np.degrees(np.arctan2(abs(d[0]), -d[1])); local[f'shoulder01.{side}'] = rot([0, 0, 1], -sg * 5)
        local[f'upperarm01.{side}'] = rot([1, 0, 0], -4) @ rot([0, 0, 1], -sg * (cur - 5 - 13))
        local[f'lowerarm01.{side}'] = rot([1, 0, 0], 27) @ rot([0, 0, 1], -sg * 3)
        local[f'upperleg01.{side}'] = rot([0, 0, 1], -sg * 4.2); local[f'foot.{side}'] = rot([0, 0, 1], sg * 4.2)
        # a hand at rest: the fingers lie side by side, each a little more bent than the one before, the thumb beside the palm
        for i, a in ((2, (13, 20, 11)), (3, (17, 24, 13)), (4, (21, 27, 14)), (5, (25, 29, 15))):
            for j in (1, 2, 3): local[f'finger{i}-{j}.{side}'] = ('curl', a[j - 1])
        for j, a2 in ((1, 0), (2, 10), (3, 16)): local[f'finger1-{j}.{side}'] = ('curl1', a2)
    G = [None] * len(order)
    for i, b in enumerate(order):
        R = np.eye(3); L = local.get(b)
        P = G[parent[i]] if parent[i] >= 0 else np.eye(4)
        if isinstance(L, tuple):
            side = b[-1]; sg = 1 if side == 'L' else -1
            # curl axis in rest space: across the knuckles
            k = head[idx[f'finger5-1.{side}']] - head[idx[f'finger2-1.{side}']]; k /= np.linalg.norm(k); who = int(b[6]); lie = lambda i: tail[idx[f'finger{i}-3.{side}']] - head[idx[f'finger{i}-1.{side}']]
            pn = np.cross(k, lie(3)); pn /= np.linalg.norm(pn); flat = lambda q: (q - pn * (q @ pn)) / np.linalg.norm(q - pn * (q @ pn)); mid, own = flat(lie(3)), flat(lie(who)); fan = np.degrees(np.arctan2(np.cross(mid, own) @ pn, mid @ own)); first = b[7:9] == '-1'
            if L[0] == 'curl1':
                d = tail[idx[f'finger1-3.{side}']] - head[idx[f'finger1-1.{side}']]; c = head[idx[f'finger3-1.{side}']] - head[idx[f'finger1-1.{side}']]; k = np.cross(d, c)
                R = rot(k, L[1])
                if first: R = rot(mid, THUMB[1] * (1 if np.cross(mid, own) @ pn > 0 else -1)) @ rot(pn, -THUMB[0] * np.sign(fan)) @ R
            else:
                R = rot(np.cross(own, pn) * np.sign(np.cross(own, pn) @ k), sg * L[1])  # square to the finger itself
                if first: R = rot(pn, -fan * (1 - FAN)) @ R
        elif L is not None: R = L
        T = np.eye(4); T[:3, :3] = R; T[:3, 3] = head[i] - R @ head[i]; G[i] = P @ T
    G = np.array(G)
    def skin(p, w): h = np.c_[p, np.ones(len(p))]; return np.einsum('vb,bij,vj->vi', w, G, h)[:, :3]
    o = Body(); hw = W.copy(); un = W.sum(1) == 0
    o.v = v.copy(); o.v[~un] = skin(v[~un], W[~un])
    H = np.c_[head, np.ones(len(head))]; Tl = np.c_[tail, np.ones(len(tail))]
    o.head = np.einsum('bij,bj->bi', G, H)[:, :3]; o.tail = np.einsum('bij,bj->bi', G, Tl)[:, :3]
    o.W, o.order, o.parent, o.idx, o.faces, o.groups, o.n = W, order, parent, idx, faces, groups, n
    o.lips = np.maximum(target_mask(n, 'mouth/mouth-upperlip-volume-incr'), target_mask(n, 'mouth/mouth-lowerlip-volume-incr'))
    allb = np.unique(np.concatenate([f for f, g in zip(faces, groups) if g == 'body'])); dy = o.v[allb, 1].min(); o.v[:, 1] -= dy; o.head[:, 1] -= dy; o.tail[:, 1] -= dy
    # move so that x is centred and hips over the origin
    zc = o.head[idx['root'], 2]; o.v[:, 2] -= zc; o.head[:, 2] -= zc; o.tail[:, 2] -= zc
    eye = o.head[idx['eye.L']]; hw = W[:, [i for i, b in enumerate(order) if b.startswith(('head', 'jaw', 'eye', 'orbic'))]].sum(1); o.morphNames, o.morphs = morphs(o.v, eye, hw)
    # drawn people have slightly bigger heads: more face to read on a phone
    hs = (spec or {}).get('headscale', 1.075); c = o.head[idx['neck03']].copy(); hb = [i for i, b in enumerate(order) if b.startswith(('head', 'jaw', 'eye', 'orbic'))]; nk = [idx['neck02'], idx['neck03']]; k = (hs - 1) * np.clip(W[:, hb].sum(1) + .35 * W[:, nk].sum(1), 0, 1); o.v += k[:, None] * (o.v - c); o.morphs *= (1 + k)[:, None, None]
    for J_ in (o.head, o.tail): J_[hb] += (hs - 1) * (J_[hb] - c)
    return o

def tris(faces):
    t = []
    for f in faces:
        for i in range(1, len(f) - 1): t.append([f[0], f[i], f[i + 1]])
    return np.array(t)

