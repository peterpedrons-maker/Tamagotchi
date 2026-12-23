"""Doors: a real opening with its lining and casing, and panelled leaves that stay shut until she opens them. What is seen
through an open door is the next room itself (engine/doorway.js), so nothing is built behind it but a little darkness."""
import numpy as np
from kit import *
from props import *

def gap(q, w=1.06, h=2.25): return (q - w / 2, q + w / 2, 0, h)      # what the wall leaves open for a door at q

def leaf(w, h, glass=False, mat='darkwood', tone=1., veil=True):
    """One door leaf, hinged at x = 0 and reaching to x = w. Panelled on both faces."""
    st, t = .105, .046; cols = 2 if w > .85 and not glass else 1; L = []; A = lambda m, tn=1., mt=mat: L.append((mt, m, tn * tone))
    for x in (st / 2, w - st / 2): A(box(st, h, t, .004).t(x), 1.12)
    A(box(w - 2 * st, .21, t - .002, .004).t(w / 2), 1.08); A(box(w - 2 * st, .13, t - .002, .004).t(w / 2, .82), 1.08); A(box(w - 2 * st, .12, t - .002, .004).t(w / 2, h - .12), 1.08); R_ = [(.21, .82), (.95, h - .12)] if glass else [(.21, .82), (.95, 1.62), (1.72, h - .12)]
    if not glass: A(box(w - 2 * st, .10, t - .002, .004).t(w / 2, 1.62), 1.08)
    cw = (w - 2 * st - (cols - 1) * .09) / cols
    if cols == 2: A(box(.09, h - .3, t - .003, .004).t(w / 2, .15), 1.08)
    for i in range(cols):
        cx = st + cw / 2 + i * (cw + .09)
        for a, b in R_:
            if glass and a > .9:
                if veil: L.append(('cloth', pleats(cw - .004, b - a - .004).t(cx, (a + b) / 2, 0), 1.45))
                A(sheet(cw, b - a, .4).t(cx, (a + b) / 2, 0), 1., 'glass'); [A(box(.022, b - a, .026, .003).t(cx + (k - 1) * cw / 3 + cw / 6, a), 1.15) for k in (1, 2)] if cw > .5 else A(box(.022, b - a, .026, .003).t(cx, a), 1.15); n = max(2, round((b - a) / .30)); [A(box(cw, .020, .026, .003).t(cx, a + (b - a) * k / n), 1.15) for k in range(1, n)]
            else: A(box(cw, b - a, .016, .002).t(cx, a), .72); A(box(cw - .055, b - a - .055, .036, .013).t(cx, a + .0275), 1.02); [A(frame(cw - .024, b - a - .024, .012, .010).t(cx, (a + b) / 2, sg * .010, 0 if sg > 0 else 180), 1.3) for sg in (1, -1)]
    for sg in (1, -1):
        K = lambda m, tn=1.: A(m.t(ry=0 if sg > 0 else 180).t(w - .055, 1.0, sg * t / 2), tn / tone, 'gold'); K(box(.042, .20, .006, .003).t(0, -.12), .8); K(lathe([(0, 0), (.022, 0), (.020, .006), (.009, .010), (.009, .030), (.026, .040), (.030, .054), (.022, .068), (0, .072)], 18).t(rx=90)); K(ball(.006, 1).t(0, -.07, .006), .4)
    return L

def pleats(w, h, n=4):
    """The curtain stretched behind the panes of a glass door."""
    k = n * 8 + 1; u = np.linspace(0, 1, k); r = max(2, round(h / .30)); t = np.r_[0, .035, (np.arange(r) + .5) / r, .965, 1]; m = grid_f(k, len(t)); x, y = np.meshgrid((u - .5) * w, h * (.5 - t)); z = np.tile(-.004 * np.sin(u * n * 2 * np.pi), (len(t), 1)); # lit where the panes are, not behind the bars
    V = np.c_[x.ravel(), y.ravel(), z.ravel()]; return M(V, orient(V, m, np.tile([0, 0, 1.], (len(V), 1))))

def beyond(R, put, q, w, h, sky=False):
    """What is there when the next room is not: a dark passage, or the night outside the front door."""
    if sky: R.add('night', put(sheet(6.4, 4.4, .5), q, 1.6, -2.3), 1., cast=False, walk=False); R.add('stone', put(plane(w + 1.6, 2.1, .3), q, -.01, -1.29), .8, cast=False, walk=False); return
    W = w / 2 + .35; side = lambda *Q: R.add('plaster', put(quads([list(Q)], .3), 0, 0), .16, cast=False, walk=False, two=True); a, b, H = -.24, -1.9, h + .2; x0, x1 = q - W, q + W
    side([x0, 0, a], [x1, 0, a], [x1, 0, b], [x0, 0, b]); side([x0, H, a], [x1, H, a], [x1, H, b], [x0, H, b]); side([x0, 0, a], [x0, 0, b], [x0, H, b], [x0, H, a]); side([x1, 0, a], [x1, 0, b], [x1, H, b], [x1, H, a]); side([x0, 0, b], [x1, 0, b], [x1, H, b], [x0, H, b])

def doorway(R, put, q, to, w=1.06, h=2.25, mat='darkwood', glass=False, double=False, shut=False, theme=None, trim=None, spawn=None, key='', front=False, sky=False):
    """Fills the hole gap(q, w, h). shut: closed for good (service doors). front: the street door, whose marker stands elsewhere: gives back what R.door wants to know."""
    trim = trim or mat; T = .24
    for sg in (1, -1):
        R.add(trim, put(box(.026, h, T, .004), q + sg * (w / 2 - .013), 0, -T / 2), .95); R.add(trim, put(box(.125, h + .04, .036, .008), q + sg * (w / 2 + .050), 0, .016), 1.2); R.add(trim, put(box(.030, h + .03, .052, .010), q + sg * (w / 2 + .098), 0, .022), 1.35); R.add(trim, put(box(.150, .22, .058, .008), q + sg * (w / 2 + .052), 0, .026), 1.25)
        R.add('gold', put(ball(.020, 1), q + sg * (w / 2 + .052), h + .10, .055), .9, walk=False)
    R.add(trim, put(box(w, .026, T, .004), q, h - .026, -T / 2), .95); R.add(trim, put(box(w + .27, .15, .045, .010, s=.045), q, h + .02, .022), 1.2); R.add(trim, put(box(w + .33, .035, .085, .008), q, h + .005, .035), 1.35); R.add(trim, put(box(w + .42, .045, .15, .012), q, h + .17, .060), 1.35); R.add(trim, put(box(w + .34, .03, .10, .008), q, h + .145, .045), 1.2); R.add(trim, put(box(w, .020, T + .02, .006), q, 0, -T / 2), 1.2)
    leaves = []; off = -.075 if shut or front else -.105; lw = (w - .056) / (2 if double else 1); veil = not front
    for sg in ((1, -1) if double else (1,)):
        hx = q - sg * (w / 2 - .028); c = put(M([[0, 0, 0]], [[0, 0, 0]]), hx, 0, off).v[0]; name = f'porta_{to}{key}_{"ab"[sg < 0]}'
        if not shut: R.node(name, c); leaves.append([name, sg * 98.])
        for mt, m, tn in leaf(lw - .004, h - .045, glass, mat, veil=veil):
            if sg < 0: m = M(m.v * [-1, 1, 1], m.f[:, ::-1], m.flat, m.uv)
            R.add(mt, put(m, hx, .022, off), tn, cast=mt != 'glass')
        if not shut: R.end()
    if shut: return
    p, c = (put(M([[0, 0, z]], [[0, 0, 0]]), q, 0).v[0] for z in (.3, 0)); R.node(f'alem_{to}{key}', c); beyond(R, put, q, w, h, sky or front == 'sky'); R.end(); more = dict(sill=[float(x) for x in c], w=w, h=h)
    if front: return dict(leaves=leaves, **more)
    R.door(to, float(c[0]), float(c[2]), float(np.degrees(np.arctan2(*(p - c)[[0, 2]]))), spawn, leaves, **more)
