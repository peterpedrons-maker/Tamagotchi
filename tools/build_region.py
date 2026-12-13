"""
Builds a playable region from OpenStreetMap data (Overpass JSON dumps).

    python3 tools/build_region.py <osm-dir> public/world fuji

<osm-dir> holds roads.json, coast.json, rail.json, green.json, urban_*.json and
tiles/t_*.json (buildings + minor streets), all fetched with `out geom;`.

Writes <out>/<name>.json (road graph, buildings, spawn) and <out>/<name>-land.png
(10 m land-cover grid, class index = red channel / 20).

Map data © OpenStreetMap contributors, ODbL.
"""

import glob
import heapq
import json
import math
import os
import sys

import numpy as np
from PIL import Image, ImageDraw

SRC, OUT, NAME = sys.argv[1], sys.argv[2], sys.argv[3]
LAT0, LON0, LAT1, LON1 = 35.08, 138.55, 35.20, 138.80
LATC, LONC = (LAT0 + LAT1) / 2, (LON0 + LON1) / 2
KX = math.cos(math.radians(LATC)) * 111320.0
KZ = 110574.0
CELL = 10.0
# spawn near this point (metres from the centre): Route 1 bypass west of Tagonoura
SPAWN_AT = (-2500, 2300)

X0, X1 = (LON0 - LONC) * KX, (LON1 - LONC) * KX
Z0, Z1 = -(LAT1 - LATC) * KZ, -(LAT0 - LATC) * KZ
GW, GH = int(math.ceil((X1 - X0) / CELL)), int(math.ceil((Z1 - Z0) / CELL))


def proj(p):
    return ((p["lon"] - LONC) * KX, -(p["lat"] - LATC) * KZ)


def load(path):
    try:
        return json.load(open(path))["elements"]
    except (OSError, ValueError, KeyError):
        return []


# ---------------------------------------------------------------- roads
CLASSES = ["motorway", "trunk", "primary", "secondary", "tertiary", "residential"]
MINOR = {"residential", "unclassified", "living_street"}

raw = {}
for f in [f"{SRC}/roads.json"] + sorted(glob.glob(f"{SRC}/tiles/t_*.json")):
    for e in load(f):
        if e.get("type") == "way" and "highway" in e.get("tags", {}) and "geometry" in e:
            raw[e["id"]] = e

nodes_xy = {}
ways = []
for e in raw.values():
    t = e["tags"]
    hw = t["highway"]
    link = hw.endswith("_link")
    base = hw[:-5] if link else hw
    if base in MINOR:
        base = "residential"
    if base not in CLASSES:
        continue
    if t.get("area") == "yes" or t.get("access") in ("private", "no"):
        continue
    ids = e["nodes"]
    for nid, p in zip(ids, e["geometry"]):
        if p is not None:
            nodes_xy[nid] = proj(p)
    if any(n not in nodes_xy for n in ids):
        continue
    ow = t.get("oneway", "")
    oneway = 1 if ow in ("yes", "1", "true") else -1 if ow == "-1" else 0
    if base == "motorway" or t.get("junction") == "roundabout":
        oneway = oneway or 1
    if oneway == -1:
        ids = ids[::-1]
        oneway = 1
    try:
        lanes = int(str(t.get("lanes", "")).split(";")[0])
    except ValueError:
        lanes = 0
    if lanes <= 0:
        if link:
            lanes = 1
        elif oneway:
            lanes = 2 if base in ("motorway", "trunk") else 1
        else:
            lanes = 1 if base == "residential" else 2
    lanes = max(1, min(lanes, 6))
    bridge = t.get("bridge", "no") not in ("no", "") or t.get("man_made") == "bridge"
    tunnel = t.get("tunnel", "no") not in ("no", "")
    name = t.get("name", "")
    ref = t.get("ref", "")
    ways.append(dict(cls=CLASSES.index(base), link=link, lanes=lanes, oneway=oneway, bridge=bridge, tunnel=tunnel, name=name, ref=ref, ids=ids))

# node usage → junctions
use = {}
for w in ways:
    for k, n in enumerate(w["ids"]):
        use[n] = use.get(n, 0) + (1 if 0 < k < len(w["ids"]) - 1 else 2)
junction = {n for n, c in use.items() if c >= 2}


def dp(pts, tol):
    """Douglas-Peucker on a list of (x, z)."""
    if len(pts) < 3:
        return [0, len(pts) - 1]
    keep = {0, len(pts) - 1}
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        ax, az = pts[a]
        bx, bz = pts[b]
        dx, dz = bx - ax, bz - az
        L = math.hypot(dx, dz) or 1e-9
        best, bi = 0, -1
        for i in range(a + 1, b):
            px, pz = pts[i]
            d = abs((px - ax) * dz - (pz - az) * dx) / L
            if d > best:
                best, bi = d, i
        if best > tol:
            keep.add(bi)
            stack += [(a, bi), (bi, b)]
    return sorted(keep)


for w in ways:
    ids = w["ids"]
    pts = [nodes_xy[n] for n in ids]
    # split at junctions so they are always kept
    cut = [0] + [i for i in range(1, len(ids) - 1) if ids[i] in junction] + [len(ids) - 1]
    keep = []
    for a, b in zip(cut, cut[1:]):
        sub = dp(pts[a : b + 1], 0.35 if w["cls"] < 5 else 0.8)
        keep += [a + i for i in sub][: -1 if b != cut[-1] else None]
    w["ids"] = [ids[i] for i in sorted(set(keep))]

# node table and graph
index = {}
nx, nz = [], []
for w in ways:
    for n in w["ids"]:
        if n not in index:
            index[n] = len(nx)
            x, z = nodes_xy[n]
            nx.append(x)
            nz.append(z)
for w in ways:
    w["n"] = [index[n] for n in w["ids"]]
N = len(nx)
adj = [[] for _ in range(N)]
for w in ways:
    for a, b in zip(w["n"], w["n"][1:]):
        d = math.hypot(nx[a] - nx[b], nz[a] - nz[b])
        adj[a].append((b, d))
        adj[b].append((a, d))

# heights: bridges lifted, ramps falling away at 4.5 % along the network
hgt = [0.0] * N
heap = []
for w in ways:
    if w["bridge"]:
        H = 7.0 if w["cls"] <= 1 else 5.5
        for n in w["n"]:
            if H > hgt[n]:
                hgt[n] = H
for n in range(N):
    if hgt[n] > 0:
        heap.append((-hgt[n], n))
heapq.heapify(heap)
while heap:
    h, n = heapq.heappop(heap)
    h = -h
    if h < hgt[n]:
        continue
    for m, d in adj[n]:
        hm = h - d * 0.045
        if hm > hgt[m] + 0.05:
            hgt[m] = hm
            heapq.heappush(heap, (-hm, m))

# ---------------------------------------------------------------- land cover
GRASS, FARM, FOREST, WATER, SEA, SAND, URBAN, SCRUB, TEA = range(9)
land = Image.new("L", (GW, GH), GRASS)
dr = ImageDraw.Draw(land)


def gpx(p):
    x, z = proj(p)
    return ((x - X0) / CELL, (z - Z0) / CELL)


def poly(e, v):
    g = [q for q in e.get("geometry", []) if q]
    if len(g) > 2:
        dr.polygon([gpx(q) for q in g], fill=v)


for e in load(f"{SRC}/green.json"):
    t = e.get("tags", {})
    k = t.get("landuse") or t.get("natural")
    v = {"farmland": FARM, "meadow": GRASS, "orchard": TEA, "scrub": SCRUB, "wood": FOREST, "forest": FOREST, "sand": SAND, "beach": SAND}.get(k)
    if v is not None:
        poly(e, v)
for f in glob.glob(f"{SRC}/urban_*.json"):
    for e in load(f):
        poly(e, URBAN)
for e in load(f"{SRC}/green.json"):
    if (e.get("tags", {}).get("natural")) == "water":
        poly(e, WATER)
for e in load(f"{SRC}/rail.json"):
    if e.get("tags", {}).get("waterway") == "river":
        g = [gpx(q) for q in e.get("geometry", []) if q]
        if len(g) > 1:
            dr.line(g, fill=WATER, width=2)

a = np.array(land)
# urban where streets and buildings are dense
dens = np.zeros((GH, GW), np.float32)
bld_cells = np.zeros((GH, GW), np.float32)
for w in ways:
    if w["cls"] >= 3:
        for n in w["n"]:
            i, j = int((nz[n] - Z0) / CELL), int((nx[n] - X0) / CELL)
            if 0 <= i < GH and 0 <= j < GW:
                dens[i, j] += 1


def boxsum(m, r):
    c = np.pad(m, ((r + 1, r), (r + 1, r))).cumsum(0).cumsum(1)
    return c[2 * r + 1 :, 2 * r + 1 :] - c[: -2 * r - 1, 2 * r + 1 :] - c[2 * r + 1 :, : -2 * r - 1] + c[: -2 * r - 1, : -2 * r - 1]


# sea: flood fill from the south edge, coastline as the barrier
coast = Image.new("1", (GW, GH), 0)
cd = ImageDraw.Draw(coast)
for e in load(f"{SRC}/coast.json"):
    g = [gpx(q) for q in e.get("geometry", []) if q]
    if len(g) > 1:
        cd.line(g, fill=1, width=2)
barrier = np.array(coast, bool)
sea = np.zeros((GH, GW), bool)
stack = [(GH - 1, j) for j in range(0, GW, 7) if not barrier[GH - 1, j]]
while stack:
    i, j = stack.pop()
    if i < 0 or j < 0 or i >= GH or j >= GW or sea[i, j] or barrier[i, j]:
        continue
    sea[i, j] = True
    stack += [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]
a[sea] = SEA
beach = barrier & ~sea
a[beach] = SAND

# ---------------------------------------------------------------- buildings
def hull(pts):
    pts = sorted(set(pts))
    if len(pts) < 3:
        return pts

    def cross(o, p, q):
        return (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0])

    lo, up = [], []
    for p in pts:
        while len(lo) >= 2 and cross(lo[-2], lo[-1], p) <= 0:
            lo.pop()
        lo.append(p)
    for p in reversed(pts):
        while len(up) >= 2 and cross(up[-2], up[-1], p) <= 0:
            up.pop()
        up.append(p)
    return lo[:-1] + up[:-1]


def obb(pts):
    """Minimum-area oriented rectangle: centre, width (along angle), depth, angle."""
    h = hull(pts)
    best = None
    for i in range(len(h)):
        x0, z0 = h[i]
        x1, z1 = h[(i + 1) % len(h)]
        ang = math.atan2(z1 - z0, x1 - x0)
        c, s = math.cos(ang), math.sin(ang)
        us = [px * c + pz * s for px, pz in h]
        vs = [-px * s + pz * c for px, pz in h]
        area = (max(us) - min(us)) * (max(vs) - min(vs))
        if best is None or area < best[0]:
            cu, cv = (max(us) + min(us)) / 2, (max(vs) + min(vs)) / 2
            best = (area, cu * c - cv * s, cu * s + cv * c, max(us) - min(us), max(vs) - min(vs), ang)
    return best


# road segments on a 20 m grid, to drop "buildings" that sit on a road (canopies, covered parking)
SEG_GRID = {}
HALFW = [9.0, 5.5, 4.5, 4.0, 3.5, 2.4]
for w in ways:
    hw = HALFW[w["cls"]] if not w["link"] else 3.0
    for a0, b0 in zip(w["n"], w["n"][1:]):
        x0, x1 = sorted((nx[a0], nx[b0]))
        z0, z1 = sorted((nz[a0], nz[b0]))
        for gi in range(int((z0 - hw) // 20), int((z1 + hw) // 20) + 1):
            for gj in range(int((x0 - hw) // 20), int((x1 + hw) // 20) + 1):
                SEG_GRID.setdefault((gi, gj), []).append((nx[a0], nz[a0], nx[b0], nz[b0], hw))


def on_road(cx, cz, w, d, ang):
    c, s_ = math.cos(ang), math.sin(ang)
    r = max(w, d) / 2
    segs = set()
    for gi in range(int((cz - r) // 20), int((cz + r) // 20) + 1):
        for gj in range(int((cx - r) // 20), int((cx + r) // 20) + 1):
            segs.update(SEG_GRID.get((gi, gj), ()))
    for ax, az, bx, bz, hw in segs:
        L = math.hypot(bx - ax, bz - az)
        n = max(1, int(L / 1.5))
        for i in range(n + 1):
            px, pz = ax + (bx - ax) * i / n - cx, az + (bz - az) * i / n - cz
            u, v = px * c + pz * s_, -px * s_ + pz * c
            if abs(u) < w / 2 + hw * 0.6 - 0.5 and abs(v) < d / 2 + hw * 0.6 - 0.5:
                return True
    return False


blds = []
seen = set()
dropped = 0
for f in sorted(glob.glob(f"{SRC}/tiles/t_*.json")):
    for e in load(f):
        t = e.get("tags", {})
        if "building" not in t or e["id"] in seen:
            continue
        seen.add(e["id"])
        g = [proj(q) for q in e.get("geometry", []) if q]
        if len(g) < 4:
            continue
        r = obb(g)
        if not r:
            continue
        area, cx, cz, w, d, ang = r
        if area < 14 or w < 2.5 or d < 2.5 or max(w, d) > 220:
            continue
        kind_tag = t["building"]
        if kind_tag in ("roof", "carport", "canopy") or t.get("layer", "0").startswith("-"):
            continue
        if on_road(cx, cz, w, d, ang):
            dropped += 1
            continue
        try:
            lv = int(float(t.get("building:levels", 0)))
        except ValueError:
            lv = 0
        if kind_tag in ("industrial", "warehouse", "factory", "manufacture", "hangar", "greenhouse", "farm_auxiliary", "barn", "shed", "garage", "garages", "roof"):
            kind = 2
        elif kind_tag in ("temple", "shrine"):
            kind = 3
        elif lv >= 3 or kind_tag in ("apartments", "commercial", "retail", "office", "school", "hospital", "public", "hotel", "civic") or area > 260:
            kind = 1
        else:
            kind = 0
        if not lv:
            lv = 2 if kind == 0 else 1 if kind == 2 else max(2, min(6, int(area / 220) + 2))
        lv = max(1, min(lv, 15))
        blds.append((cx, cz, w, d, ang, lv, kind))
        i, j = int((cz - Z0) / CELL), int((cx - X0) / CELL)
        if 0 <= i < GH and 0 <= j < GW:
            bld_cells[i, j] += 1

urb = (boxsum(bld_cells, 4) > 14) | (boxsum(dens, 6) > 26)
a[(urb) & ((a == GRASS) | (a == SCRUB) | (a == FARM))] = URBAN

os.makedirs(OUT, exist_ok=True)
Image.fromarray((a * 20).astype(np.uint8), "L").save(f"{OUT}/{NAME}-land.png", optimize=True)

# ---------------------------------------------------------------- spawn: on Route 1 (trunk), heading east
spawn = None
best = 1e18
for w in ways:
    if w["cls"] == 1 and not w["link"] and not w["bridge"]:
        for k in range(len(w["n"]) - 1):
            a0, b0 = w["n"][k], w["n"][k + 1]
            L = math.hypot(nx[b0] - nx[a0], nz[b0] - nz[a0])
            if L < 120 or hgt[a0] > 0 or hgt[b0] > 0:
                continue
            cx, cz = (nx[a0] + nx[b0]) / 2, (nz[a0] + nz[b0]) / 2
            d = (cx - SPAWN_AT[0]) ** 2 + (cz - SPAWN_AT[1]) ** 2
            if d < best:
                best = d
                # start a quarter of the way along, facing the way's direction
                spawn = (nx[a0] + (nx[b0] - nx[a0]) * 0.25, nz[a0] + (nz[b0] - nz[a0]) * 0.25, nx[b0] - nx[a0], nz[b0] - nz[a0])

names = []
name_ix = {}


def nm(w):
    s = (w["ref"] + " " if w["ref"] else "") + w["name"]
    s = s.strip()
    if s not in name_ix:
        name_ix[s] = len(names)
        names.append(s)
    return name_ix[s]


q = lambda v: int(round(v * 10))
out = {
    "name": NAME,
    "attribution": "© OpenStreetMap contributors (ODbL)",
    "origin": [LATC, LONC],
    "bounds": [round(X0, 1), round(Z0, 1), round(X1, 1), round(Z1, 1)],
    "cell": CELL,
    "grid": [GW, GH],
    "classes": CLASSES,
    "nodes": [v for i in range(N) for v in (q(nx[i]), q(nz[i]), q(hgt[i]))],
    "ways": [[w["cls"], int(w["link"]), w["lanes"], w["oneway"], int(w["bridge"]), int(w["tunnel"]), nm(w), w["n"]] for w in ways],
    "names": names,
    "buildings": [v for b in blds for v in (q(b[0]), q(b[1]), q(b[2]), q(b[3]), int(round(math.degrees(b[4]))) % 180, b[5], b[6])],
    "spawn": [round(spawn[0], 1), round(spawn[1], 1), round(math.atan2(-spawn[2], -spawn[3]), 3)] if spawn else [0, 0, 0],
}
json.dump(out, open(f"{OUT}/{NAME}.json", "w"), separators=(",", ":"), ensure_ascii=False)
print("dropped on roads", dropped)
print("nodes", N, "ways", len(ways), "buildings", len(blds), "grid", GW, GH, "bytes", os.path.getsize(f"{OUT}/{NAME}.json"))
