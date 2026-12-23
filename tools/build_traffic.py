"""
Builds the traffic vehicles (public/models/traffic/traffic.glb + decals.webp).

    pip install bpy numpy pillow
    python tools/build_traffic.py OUT_DIR [all|id,id,...]

This writes OUT_DIR/traffic_raw.glb (about 5 MB) and OUT_DIR/decals.webp. The
game loads a meshopt-compressed copy named traffic.glb (about 1.6 MB), made with
@gltf-transform: reorder({encoder, target: "size"}), then EXT_meshopt_compression
with the QUANTIZE method and KHR_mesh_quantization. Do not re-quantize, weld or
rename nodes: src/game/traffic.ts reads the custom attributes and node names.

Everything is modelled here from scratch with bmesh: a coarse control cage per
vehicle is subdivided (Catmull-Clark), window / lamp / door outlines are cut into
the smooth shell, and trims, wheels and lamps are added as parts. Ambient
occlusion is ray-traced into a vertex attribute. No real brand is reproduced;
all company names and plate numbers are invented.

Per-vertex data: _COL = sRGB colour + AO, _PRP = roughness, metalness, lamp id,
decal flag. Nodes are named <id>:<lod>:<paint|trim|axleN>.
"""
import json, math, os, struct, sys
import bpy, bmesh
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

OUT = sys.argv[1]
ONLY = sys.argv[2].split(",") if len(sys.argv) > 2 and sys.argv[2] != "all" else None
os.makedirs(OUT, exist_ok=True)

# --------------------------------------------------------------------------- decals
ATLAS = 1024
UV = {}


def build_atlas():
    from PIL import Image, ImageDraw, ImageFont
    img = Image.new("RGBA", (ATLAS, ATLAS), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    zen = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
    F = lambda s: ImageFont.truetype(zen, s)
    cur = [0, 0, 0]

    def cell(name, w, h):
        if cur[0] + w > ATLAS:
            cur[0], cur[1], cur[2] = 0, cur[1] + cur[2] + 4, 0
        x, y = cur[0], cur[1]
        cur[0] += w + 4
        cur[2] = max(cur[2], h)
        assert y + h <= ATLAS, name
        UV[name] = ((x + .5) / ATLAS, (y + .5) / ATLAS, (x + w - .5) / ATLAS, (y + h - .5) / ATLAS)
        return x, y

    def text(x, y, w, h, s, size, fill, stroke=0, spread=False):
        f = F(size)
        if spread:
            n = len(s)
            for i, c in enumerate(s):
                d.text((x + w * (i + .5) / n, y + h / 2), c, font=f, fill=fill, anchor="mm", stroke_width=stroke, stroke_fill=fill)
        else:
            d.text((x + w / 2, y + h / 2), s, font=f, fill=fill, anchor="mm", stroke_width=stroke, stroke_fill=fill)

    schemes = {"w": ("#f3f4ef", "#0f5b35"), "y": ("#f2c81e", "#141414"), "g": ("#0d5a37", "#f3f4ef"), "k": ("#121212", "#f0c52a")}
    towns = ["駿河", "遠江", "尾張", "浪花"]
    nums = [("302", "さ", "27-14"), ("581", "た", "60-38"), ("330", "は", "·8-51"), ("500", "み", "46-05")]
    for k, (bg, fg) in schemes.items():
        for i in range(4):
            x, y = cell(f"plate_{k}{i}", 128, 64)
            d.rounded_rectangle((x, y, x + 127, y + 63), 6, fill=bg, outline=fg, width=2)
            t, kana, n = towns[i], nums[i][1], nums[i][2]
            text(x + 24, y + 4, 80, 18, f"{t} {nums[i][0]}", 16, fg, 0)
            text(x + 3, y + 24, 20, 36, kana, 16, fg, 0)
            text(x + 22, y + 22, 104, 40, n, 38, fg, 1)
    x, y = cell("police", 320, 120); text(x, y, 320, 120, "警察", 108, "#ffffff", 4, True)
    x, y = cell("police_en", 320, 56); text(x, y, 320, 56, "POLICE", 48, "#ffffff", 2, True)
    x, y = cell("police_front", 160, 56); text(x, y, 160, 56, "POLICE", 34, "#16181c", 1)
    x, y = cell("taxi_lamp", 160, 64)
    d.rectangle((x, y, x + 160, y + 64), fill="#fff6dc"); text(x, y, 160, 64, "富士見", 46, "#12306e", 1)
    x, y = cell("vacant", 96, 40)
    d.rectangle((x, y, x + 96, y + 40), fill="#120404"); text(x, y, 96, 40, "空車", 32, "#ff3a22", 1)
    x, y = cell("taxi_door", 256, 64); text(x, y, 256, 64, "富士見タクシー", 34, "#f4f4f4", 1)
    x, y = cell("taxi_door_d", 256, 64); text(x, y, 256, 64, "みどり交通", 42, "#14432c", 1)
    for n, s in (("dest_h", "高速 名古屋駅"), ("dest_r", "12 市民病院")):
        x, y = cell(n, 288, 56)
        d.rectangle((x, y, x + 288, y + 56), fill="#0a0806"); text(x, y, 288, 56, s, 40, "#ffb23c", 0)
    x, y = cell("bus_side", 384, 96); text(x, y, 384, 96, "東海ライナー", 58, "#123a78", 2)
    x, y = cell("bus_city", 256, 64); text(x, y, 256, 64, "海道市営バス", 38, "#1d5a3a", 1)
    x, y = cell("liv_kyuhai", 512, 150)
    text(x + 130, y, 380, 100, "東海急配", 88, "#16407e", 3)
    text(x + 130, y + 100, 380, 44, "TOKAI KYUHAI EXPRESS", 28, "#16407e", 0)
    d.polygon([(x + 6, y + 110), (x + 60, y + 14), (x + 124, y + 14), (x + 70, y + 110)], fill="#e0482a")
    d.polygon([(x + 34, y + 110), (x + 76, y + 36), (x + 92, y + 36), (x + 50, y + 110)], fill="#ffffff")
    x, y = cell("liv_suisan", 460, 150)
    text(x + 120, y, 340, 110, "山清水産", 80, "#0f6d8c", 3)
    text(x + 120, y + 104, 340, 40, "鮮魚・冷凍  焼津港", 28, "#0f6d8c", 0)
    d.ellipse((x + 4, y + 30, x + 92, y + 90), fill="#0f6d8c"); d.polygon([(x + 84, y + 60), (x + 116, y + 34), (x + 116, y + 88)], fill="#0f6d8c")
    d.ellipse((x + 20, y + 48, x + 30, y + 58), fill="#ffffff")
    x, y = cell("liv_maru", 420, 150)
    d.ellipse((x + 6, y + 10, x + 126, y + 130), outline="#b3261e", width=12); text(x + 6, y + 10, 120, 120, "十", 84, "#b3261e", 4)
    text(x + 134, y, 286, 100, "丸十運送", 66, "#222222", 2)
    text(x + 134, y + 96, 286, 40, "名古屋・大阪・東京", 26, "#222222", 0)
    x, y = cell("liv_tofu", 200, 64); text(x, y, 200, 64, "松屋とうふ", 36, "#1e4f9c", 1)
    x, y = cell("hazard", 64, 64)
    d.rectangle((x, y, x + 64, y + 64), fill="#101010"); text(x, y, 64, 64, "危", 48, "#f4d21e", 2)
    x, y = cell("marker", 128, 24)
    for i in range(8): d.rectangle((x + i * 16, y, x + i * 16 + 15, y + 24), fill="#c8161a" if i % 2 else "#f4c21e")
    x, y = cell("tank", 420, 100); text(x, y, 420, 100, "東亜燃料輸送", 64, "#1a3f8a", 3)
    img.save(os.path.join(OUT, "decals.webp"), quality=88, method=6)
    img.save(os.path.join(OUT, "decals_preview.png"))


# --------------------------------------------------------------------------- materials
M = {
    "paint": (0xffffff, .3, 0, 0),
    "glass": (0x232c30, .04, 0, 0),
    "privacy": (0x14181a, .05, 0, 0),
    "windscreen": (0x262f33, .04, 0, 0),
    "rubber": (0x0c0c0d, .7, 0, 0),
    "gap": (0x050506, .9, 0, 0),
    "plastic": (0x17181a, .6, 0, 0),
    "grey": (0x55585b, .55, 0, 0),
    "piano": (0x040405, .25, 0, 0),
    "chrome": (0xe4e7ea, .12, 1, 0),
    "alu": (0xb9bec2, .38, .9, 0),
    "alupanel": (0xc9cdd0, .42, .75, 0),
    "steel": (0x8b8f92, .5, .8, 0),
    "chassis": (0x1c1d1f, .7, .2, 0),
    "tyre": (0x161617, .88, 0, 0),
    "disc": (0x54575a, .4, .9, 0),
    "wellblack": (0x060607, .95, 0, 0),
    "housing": (0x6c7278, .1, .85, 0),
    "housingd": (0x24272b, .15, .6, 0),
    "head": (0xeef3f7, .05, .3, 1),
    "tail": (0x780a0e, .08, 0, 2),
    "taildark": (0x4d070a, .1, 0, 0),
    "brake": (0x7a0a0d, .15, 0, 3),
    "amber": (0xd9741a, .12, 0, 4),
    "clear": (0xc9cfd3, .08, .4, 0),
    "sign": (0xffffff, .4, 0, 5),
    "marker": (0xe08a1e, .2, 0, 6),
    "redbar": (0xb00c12, .08, 0, 7),
    "cabin": (0x0d1114, .05, 0, 8),
    "white": (0xeef0ee, .32, 0, 0),
    "cream": (0xe9e2cc, .32, 0, 0),
    "black": (0x0b0c0e, .22, 0, 0),
    "green": (0x1c6b45, .3, 0, 0),
    "yellow": (0xe8b820, .3, 0, 0),
    "navy": (0x14305f, .3, 0, 0),
    "blue": (0x2a62a8, .35, 0, 0),
    "red": (0xa5191c, .3, 0, 0),
    "wood": (0x6d5338, .85, 0, 0),
    "tarp": (0x2e5b50, .8, 0, 0),
    "crate": (0x3f6fa8, .6, 0, 0),
    "decal": (0xffffff, .45, 0, 0),
    "decalref": (0xffffff, .35, 0, 0),
    "decallit": (0xffffff, .4, 0, 5),
}
MN = list(M)
MI = {n: i for i, n in enumerate(MN)}


class Geo:
    """Triangle soup with explicit normals; welded on export."""

    def __init__(s):
        s.p, s.n, s.m, s.uv, s.t, s.o = [], [], [], [], [], []
        s.open = False  # True: big flat panel, no ray-traced AO

    def v(s, p, n, m, uv=(0, 0)):
        s.p.append(tuple(p)); s.n.append(tuple(n)); s.m.append(MI[m]); s.uv.append(uv); s.o.append(s.open)
        return len(s.p) - 1

    def poly(s, pts, m, uvs=None, n=None):
        a, b, c = (Vector(pts[i]) for i in (0, 1, 2))
        n = n or (b - a).cross(c - a).normalized()
        ids = [s.v(p, n, m, uvs[i] if uvs else (0, 0)) for i, p in enumerate(pts)]
        for i in range(1, len(ids) - 1): s.t.append((ids[0], ids[i], ids[i + 1]))

    def box(s, c, size, m, r=.02, taper=None, rot=None, faces=None):
        """Chamfered box. taper=(sx,sz) scales the top; rot = about x."""
        hx, hy, hz = size[0] / 2, size[1] / 2, size[2] / 2
        flat = FAR[0] or sorted(size)[1] < .045 or max(size) < .06
        if flat: r = 0
        r = min(r, hx * .9, hy * .9, hz * .9)
        tx, tz = taper or (1, 1)

        def P(x, y, z):
            k = (y / hy + 1) / 2 if hy else 0
            x *= 1 + (tx - 1) * k; z *= 1 + (tz - 1) * k
            v = Vector((x, y, z))
            if rot:
                ca, sa = math.cos(rot), math.sin(rot)
                v = Vector((x, y * ca - z * sa, y * sa + z * ca))
            return v + Vector(c)

        def Nn(x, y, z):
            v = Vector((x, y, z))
            if rot:
                ca, sa = math.cos(rot), math.sin(rot)
                v = Vector((x, y * ca - z * sa, y * sa + z * ca))
            return v

        idx = {}
        h = (hx, hy, hz)
        for ax in range(3):
            for sg in (-1, 1):
                for a in (-1, 1):
                    for b in (-1, 1):
                        o = [(1), (1), (1)]
                        q = [0, 0, 0]
                        q[ax] = sg * h[ax]
                        u, w = (ax + 1) % 3, (ax + 2) % 3
                        q[u] = a * (h[u] - r); q[w] = b * (h[w] - r)
                        nn = [0, 0, 0]; nn[ax] = sg
                        k = [0, 0, 0]; k[ax] = sg; k[u] = a; k[w] = b
                        idx[(ax, tuple(k))] = s.v(P(*q), Nn(*nn), m)
        for ax in range(3):
            u, w = (ax + 1) % 3, (ax + 2) % 3
            for sg in (-1, 1):
                if faces and (ax, sg) in faces: continue
                q = []
                for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                    k = [0, 0, 0]; k[ax] = sg; k[u] = a; k[w] = b
                    q.append(idx[(ax, tuple(k))])
                if sg < 0: q.reverse()
                s.t += [(q[0], q[1], q[2]), (q[0], q[2], q[3])]
        if flat: return
        for ax in range(3):  # edges along axis ax between faces u,w
            u, w = (ax + 1) % 3, (ax + 2) % 3
            for a in (-1, 1):
                for b in (-1, 1):
                    def K(e):
                        k = [0, 0, 0]; k[ax] = e; k[u] = a; k[w] = b
                        return tuple(k)
                    q = [idx[(u, K(-1))], idx[(w, K(-1))], idx[(w, K(1))], idx[(u, K(1))]]
                    if a * b < 0: q.reverse()
                    q.reverse()
                    s.t += [(q[0], q[1], q[2]), (q[0], q[2], q[3])]
        for a in (-1, 1):
            for b in (-1, 1):
                for e in (-1, 1):
                    q = [idx[(i, (a, b, e))] for i in range(3)]
                    if a * b * e < 0: q.reverse()
                    s.t.append(tuple(q))

    def lathe(s, prof, m, c=(0, 0, 0), axis="x", seg=20, flip=False, mats=None, smooth=True, ang=(0, math.tau)):
        """prof: list of (axial, radius). Normals from the profile, split per segment if not smooth."""
        if FAR[0]: seg = max(6, seg * 5 // 9)
        full = abs(ang[1] - ang[0] - math.tau) < 1e-6
        for k in range(len(prof) - 1):
            (a0, r0), (a1, r1) = prof[k], prof[k + 1]
            nA, nR = -(r1 - r0), (a1 - a0)
            L = math.hypot(nA, nR) or 1
            nA /= L; nR /= L
            if flip: nA, nR = -nA, -nR

            def seg_n(j):
                if not smooth or j < 0 or j >= len(prof) - 1: return (nA, nR)
                (b0, q0), (b1, q1) = prof[j], prof[j + 1]
                x, y = -(q1 - q0), (b1 - b0); l = math.hypot(x, y) or 1
                x /= l; y /= l
                if flip: x, y = -x, -y
                return (x, y) if x * nA + y * nR > .6 else (nA, nR)

            pn, nx = seg_n(k - 1), seg_n(k + 1)
            n0 = Vector((nA + pn[0], nR + pn[1])).normalized(); n1 = Vector((nA + nx[0], nR + nx[1])).normalized()
            rows = []
            for i in range(seg + 1):
                t = ang[0] + (ang[1] - ang[0]) * i / seg
                co, si = math.cos(t), math.sin(t)

                def at(a, r, n):
                    if axis == "x": return (c[0] + a, c[1] + r * co, c[2] + r * si), (n[0], n[1] * co, n[1] * si)
                    if axis == "z": return (c[0] + r * co, c[1] + r * si, c[2] + a), (n[1] * co, n[1] * si, n[0])
                    return (c[0] + r * si, c[1] + a, c[2] + r * co), (n[1] * si, n[0], n[1] * co)
                mm = mats[k] if mats else m
                rows.append((s.v(*at(a0, r0, n0), mm), s.v(*at(a1, r1, n1), mm)))
            for i in range(seg):
                a, b = rows[i]; d, e = rows[i + 1]
                q = (a, b, e, d) if flip else (a, d, e, b)
                if r0 > 1e-5: s.t.append((q[0], q[1], q[2]) if not flip else (q[0], q[1], q[2]))
                if r1 > 1e-5 or True: s.t.append((q[0], q[2], q[3]))

    def tube(s, pts, r, m, seg=6):
        pts = [Vector(p) for p in pts]
        if FAR[0]: seg = 3
        rings = []
        for i, p in enumerate(pts):
            d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            u = d.cross(Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0))).normalized(); w = d.cross(u)
            ring = []
            for k in range(seg):
                a = math.tau * k / seg
                n = u * math.cos(a) + w * math.sin(a)
                ring.append(s.v(p + n * r, n, m))
            rings.append(ring)
        for a, b in zip(rings, rings[1:]):
            for k in range(seg):
                j = (k + 1) % seg
                s.t += [(a[k], a[j], b[j]), (a[k], b[j], b[k])]

    def quad_uv(s, c, right, up, w, h, name, m="decal"):
        c, r, u = Vector(c), Vector(right).normalized() * w / 2, Vector(up).normalized() * h / 2
        x0, y0, x1, y1 = UV[name]
        s.poly([c - r - u, c + r - u, c + r + u, c - r + u], m, [(x0, y1), (x1, y1), (x1, y0), (x0, y0)])

    def add(s, o, dx=0, dy=0, dz=0, mirror=False):
        b = len(s.p)
        s.o += o.o
        for p, n, m, uv in zip(o.p, o.n, o.m, o.uv):
            s.p.append(((-p[0] if mirror else p[0]) + dx, p[1] + dy, p[2] + dz))
            s.n.append((-n[0] if mirror else n[0], n[1], n[2])); s.m.append(m); s.uv.append(uv)
        s.t += [(a + b, d + b, c + b) if mirror else (a + b, c + b, d + b) for a, c, d in o.t]


# --------------------------------------------------------------------------- body shell
def lerp(a, b, t): return a + (b - a) * t


FR = (1, .82, .45, 0)


class Shell:
    def __init__(s, st, dzf, dzr, bowf=.12, bowr=.1, tuck=.05, crown=.06, square=False, level=1, waist=.55):
        """st rows: (z, yb, ybelt, halfwidth, ytop, halfwidth_top[, topz shift])."""
        s.st = st
        secs = []
        for q in st:
            z, yb, yl, hw, yt, ht = q[:6]
            sh = q[6] if len(q) > 6 else 0
            ed = min(crown, max(.012, (yt - yl) * .5))
            ye = yt - ed
            xb = hw - (.03 if square else .05)
            pts = [
                (hw - tuck - .025, yb, 0), (hw - tuck * .35, yb + min(.1, (yl - yb) * .2), 0), (hw, lerp(yb, yl, waist), 0),
                (hw - (.004 if square else .012), yl - min(.07, (yl - yb) * .25), 0), (xb, yl, 0),
                (lerp(xb, ht, .5) + .03 * min(1, (yt - yl) / .5), lerp(yl, ye, .5), sh * .5), (ht, ye, sh),
                (ht * FR[1], yt - ed * .3, sh), (ht * FR[2], yt - ed * .05, sh), (0, yt, sh)]
            secs.append([[x, y, z + d] for x, y, d in pts])
        for k, dz, bow, sg in ((0, dzf, bowf, -1), (len(st) - 1, dzr, bowr, 1)):
            for i, p in enumerate(secs[k]):
                p[2] += dz[min(i, 6)]
                if i > 6: p[2] += sg * bow * (1 - FR[i - 6] ** 2)
            nb = secs[1 if k == 0 else k - 1]
            for i in range(7, 10): nb[i][2] += sg * bow * .7 * (1 - FR[i - 6] ** 2)
        bm = bmesh.new()
        grid = []
        for sec in secs:
            L = [bm.verts.new((x, y, z)) for x, y, z in sec]
            R = [bm.verts.new((-x, y, z)) for x, y, z in sec[:9]]
            grid.append(L + R[::-1])  # 19 points, left (+x) sill → right sill
        for a, b in zip(grid, grid[1:]):
            for i in range(18): bm.faces.new((a[i], b[i], b[i + 1], a[i + 1]))
        for k, bow, sg in ((0, bowf, -1), (len(st) - 1, bowr, 1)):
            sec = secs[k]
            rows = []
            for r in range(6):
                x, y, z = sec[r]
                row = [grid[k][r]]
                for f in (FR[1], FR[2], 0, -FR[2], -FR[1]):
                    ty = (sec[6 + FR.index(abs(f))][1] - sec[6][1]) * (r / 6)
                    row.append(bm.verts.new((x * f, y + ty, z + sg * bow * (1 - f * f))))
                row.append(grid[k][18 - r])
                rows.append(row)
            rows.append([grid[k][i] for i in range(6, 13)])
            for a, b in zip(rows, rows[1:]):
                for i in range(6):
                    q = (a[i], b[i], b[i + 1], a[i + 1])
                    bm.faces.new(q if sg < 0 else q[::-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        if sum(f.normal.y * f.calc_area() for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
        s.bm = s.subdiv(bm, level)
        hi = s.subdiv(bm, 3)
        hi.verts.ensure_lookup_table()
        bmesh.ops.triangulate(hi, faces=hi.faces[:])
        hi.normal_update()
        s.hv = [v.co.copy() for v in hi.verts]; s.hn = [v.normal.copy() for v in hi.verts]
        s.hf = [[v.index for v in f.verts] for f in hi.faces]
        s.bvh = BVHTree.FromPolygons(s.hv, s.hf)
        for f in s.bm.faces: f.material_index = MI["paint"]
        bm.free(); hi.free()

    @staticmethod
    def subdiv(bm, lv):
        me = bpy.data.meshes.new("c"); bm.to_mesh(me)
        ob = bpy.data.objects.new("c", me); bpy.context.collection.objects.link(ob)
        md = ob.modifiers.new("s", "SUBSURF"); md.levels = lv; md.render_levels = lv; md.boundary_smooth = "ALL"
        dg = bpy.context.evaluated_depsgraph_get()
        o = bmesh.new(); o.from_mesh(ob.evaluated_get(dg).to_mesh())
        bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
        return o

    def val(s, z, i):
        st = s.st
        if z <= st[0][0]: return st[0][i]
        for a, b in zip(st, st[1:]):
            if z <= b[0]: return lerp(a[i], b[i], (z - a[0]) / (b[0] - a[0]))
        return st[-1][i]

    def ray(s, o, d):
        h = s.bvh.ray_cast(Vector(o), Vector(d))
        return h[0], s.nrm(h[0]) if h[0] else None

    def nrm(s, p):
        co, n, i, _ = s.bvh.find_nearest(p)
        a, b, c = s.hf[i]
        A, B, C = s.hv[a], s.hv[b], s.hv[c]
        v0, v1, v2 = B - A, C - A, co - A
        d00, d01, d11, d20, d21 = v0.dot(v0), v0.dot(v1), v1.dot(v1), v2.dot(v0), v2.dot(v1)
        de = d00 * d11 - d01 * d01
        if abs(de) < 1e-14: return s.hn[a]
        v = (d11 * d20 - d01 * d21) / de; w = (d00 * d21 - d01 * d20) / de
        return (s.hn[a] * (1 - v - w) + s.hn[b] * v + s.hn[c] * w).normalized()

    def cut(s, view, poly, mat, thr=.25, only=None, side=0, depth=None):
        """Cuts a convex outline into the shell. view: 'side' (z,y), 'front'/'rear' (x,y), 'top' (x,z)."""
        ar = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(poly, poly[1:] + poly[:1]))
        if ar < 0: poly = poly[::-1]
        runs = []
        if view == "side": runs = [((2, 1), (g, 0, 0)) for g in ((1, -1) if not side else (side,))]
        elif view == "front": runs = [((0, 1), (0, 0, -1))]
        elif view == "rear": runs = [((0, 1), (0, 0, 1))]
        elif view == "top": runs = [((0, 2), (0, 1, 0))]
        out = []
        s.bm.normal_update()  # faces made by earlier cuts have stale normals
        u0, u1 = min(p[0] for p in poly), max(p[0] for p in poly)
        w0, w1 = min(p[1] for p in poly), max(p[1] for p in poly)
        for (iu, iw), d in runs:
            D = Vector(d)
            act = []
            for f in s.bm.faces:
                if f.normal.dot(D) < thr: continue
                if depth and abs(f.normal.x) > .5 and f.normal.dot(D) < .12: continue
                if depth and (D * depth).dot(f.calc_center_median()) < abs(D.z) * depth * (abs(s.st[0 if D.z < 0 else -1][0]) - depth): continue
                if only and MN[f.material_index] not in only: continue
                us = [v.co[iu] for v in f.verts]; ws = [v.co[iw] for v in f.verts]
                if max(us) < u0 or min(us) > u1 or max(ws) < w0 or min(ws) > w1: continue
                act.append(f)
            for a, b in zip(poly, poly[1:] + poly[:1]):
                if not act: break
                nu, nw = b[1] - a[1], -(b[0] - a[0])  # outward
                l = math.hypot(nu, nw)
                if l < 1e-7: continue
                no = Vector((0, 0, 0)); no[iu] = nu / l; no[iw] = nw / l
                co = Vector((0, 0, 0)); co[iu] = a[0]; co[iw] = a[1]
                geom = set(act)
                for f in act: geom.update(f.edges); geom.update(f.verts)
                r = bmesh.ops.bisect_plane(s.bm, geom=list(geom), dist=1e-5, plane_co=co, plane_no=no)
                act = [f for f in r["geom"] if isinstance(f, bmesh.types.BMFace) and f.is_valid and (f.calc_center_median() - co).dot(no) < 0]
            if mat:
                for f in act: f.material_index = MI[mat]
            out += act
        return out

    def line(s, view, pts, mat="gap", w=.007, **k):
        for a, b in zip(pts, pts[1:]):
            dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy)
            nx, ny = -dy / l * w / 2, dx / l * w / 2; ex, ey = dx / l * w * .3, dy / l * w * .3
            s.cut(view, [(a[0] - nx - ex, a[1] - ny - ey), (b[0] - nx + ex, b[1] - ny + ey), (b[0] + nx + ex, b[1] + ny + ey), (a[0] + nx - ex, a[1] + ny - ey)], mat, **k)

    def arch(s, z, y, r, depth=.3, lip=None, seg=22):
        poly = [(z + r * math.cos(math.tau * k / seg), y + r * math.sin(math.tau * k / seg)) for k in range(seg)]
        if lip:
            R = r + lip[1]
            s.cut("side", [(z + R * math.cos(math.tau * k / seg), y + R * math.sin(math.tau * k / seg)) for k in range(seg)], lip[0], thr=-.2)
        fs = s.cut("side", poly, None, thr=-.6)
        bmesh.ops.delete(s.bm, geom=fs, context="FACES")
        es = [e for e in s.bm.edges if e.is_boundary and all(abs(math.hypot(v.co.z - z, v.co.y - y) - r) < .035 for v in e.verts) and abs(math.hypot((e.verts[0].co.z + e.verts[1].co.z) / 2 - z, (e.verts[0].co.y + e.verts[1].co.y) / 2 - y) - r) < .035]
        for sg in (1, -1):
            g = [e for e in es if e.verts[0].co.x * sg > 0]
            if not g: continue
            r2 = bmesh.ops.extrude_edge_only(s.bm, edges=g)
            for v in r2["geom"]:
                if isinstance(v, bmesh.types.BMVert): v.co.x = sg * (abs(v.co.x) - depth)
            for f in r2["geom"]:
                if isinstance(f, bmesh.types.BMFace): f.material_index = MI["wellblack"]
            for e in r2["geom"]:
                if isinstance(e, bmesh.types.BMEdge):
                    for f in e.link_faces:
                        if f.material_index == MI["wellblack"]: pass
            for e in g:
                for f in e.link_faces:
                    if all(abs(math.hypot(v.co.z - z, v.co.y - y) - r) < .05 for v in f.verts) and abs(f.normal.x) < .5: f.material_index = MI["wellblack"]

    def emit(s, paint, trim, far=False):
        vs = [v for v in s.bm.verts if not v.is_boundary]
        bmesh.ops.dissolve_limit(s.bm, angle_limit=math.radians(11 if far else 1.6), use_dissolve_boundaries=False, verts=vs, edges=[e for e in s.bm.edges if not e.is_boundary], delimit={"MATERIAL"})
        s.bm.normal_update()
        bmesh.ops.triangulate(s.bm, faces=[f for f in s.bm.faces if len(f.verts) > 3], quad_method="BEAUTY", ngon_method="BEAUTY")
        s.bm.normal_update()
        for f in s.bm.faces:
            if f.calc_area() < 1e-9: continue
            mn = MN[f.material_index]
            g = paint if mn == "paint" else trim
            ids = []
            for v in f.verts:
                n = f.normal if mn == "wellblack" else s.nrm(v.co)
                if n.dot(f.normal) < 0: n = f.normal
                ids.append(g.v(v.co, n, mn))
            g.t.append(tuple(ids))


def rounded(poly, r, k=3):
    """Rounds the corners of a convex outline."""
    out = []
    n = len(poly)
    rr = r if isinstance(r, (list, tuple)) else [r] * n
    for i in range(n):
        p, a, b = Vector(poly[i]), Vector(poly[i - 1]), Vector(poly[(i + 1) % n])
        if rr[i] <= 0: out.append(tuple(p)); continue
        da, db = (a - p), (b - p)
        q = min(rr[i], da.length * .45, db.length * .45)
        A, B = p + da.normalized() * q, p + db.normalized() * q
        for j in range(k + 1):
            t = j / k
            out.append(tuple(A * (1 - t) ** 2 + p * 2 * t * (1 - t) + B * t * t))
    return out


def grow(poly, d):
    ar = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(poly, poly[1:] + poly[:1]))
    if ar < 0: poly = poly[::-1]
    n = len(poly); out = []
    for i in range(n):
        p, a, b = Vector(poly[i]), Vector(poly[i - 1]), Vector(poly[(i + 1) % n])
        e0, e1 = (p - a).normalized(), (b - p).normalized()
        n0, n1 = Vector((e0.y, -e0.x)), Vector((e1.y, -e1.x))
        m = (n0 + n1); m = m / max(.35, m.dot(n0) if m.length else 1)
        out.append(tuple(p + m * d))
    return out


def hull(pts):
    pts = sorted(set(pts))
    def half(ps):
        h = []
        for p in ps:
            while len(h) > 1 and (h[-1][0] - h[-2][0]) * (p[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (p[0] - h[-2][0]) <= 0: h.pop()
            h.append(p)
        return h[:-1]
    return half(pts) + half(pts[::-1])


def mirx(poly): return [(-x, y) for x, y in poly]


# --------------------------------------------------------------------------- wheels
def wheel(r, w, style, far):
    """One right-hand (+x outside) wheel centred at the origin."""
    g = Geo()
    seg = 21 if far else 26
    rr = r * (.70 if style in ("sport", "alloy", "alloy2", "aero") else .60)
    h = w / 2
    if far:
        g.lathe([(-h, rr), (-h, r * .97), (h, r * .97), (h, rr)], "tyre", seg=seg, flip=False, smooth=False)
    else:
        g.lathe([(-h * .8, rr), (-h, lerp(rr, r, .45)), (-h * .92, r * .95), (-h * .72, r), (h * .72, r), (h * .92, r * .95), (h, lerp(rr, r, .45)), (h * .86, rr)], "tyre", seg=seg)
    if style in ("truckf", "truckr", "steel", "keisteel"):
        dp = {"truckf": .03, "truckr": -h * .9}.get(style, .015)
        col = "steel" if style != "steel" else "grey"
        if style == "keisteel": col = "steel"
        if far:
            g.lathe([(h * .86, rr), (dp, rr * .8), (dp, 0)], col, seg=seg, smooth=False)
            return g
        g.lathe([(h * .86, rr), (h * .9, rr * .97), (h * .7, rr * .9), (dp - .02, rr * .82), (dp, rr * .74), (dp + .01, rr * .45), (dp + .03, rr * .36), (dp + .035, 0)], col, seg=seg)
        nh = 8 if style.startswith("truck") else 10
        for k in range(nh):
            a = math.tau * (k + .5) / nh; q = rr * .64; e = rr * .085
            c = Vector((dp + .012, q * math.cos(a), q * math.sin(a)))
            u, v = Vector((0, math.cos(a), math.sin(a))), Vector((0, -math.sin(a), math.cos(a)))
            g.poly([c + u * e * math.cos(t) + v * e * math.sin(t) for t in [math.tau * i / 6 for i in range(6)]], "wellblack", n=Vector((1, 0, 0)))
        if style.startswith("truck"):
            for k in range(8):
                a = math.tau * k / 8; q = rr * .4
                g.lathe([(dp + .01, .016), (dp + .05, .014), (dp + .05, 0)], "chrome", c=(0, q * math.cos(a), q * math.sin(a)), seg=5)
            g.lathe([(dp, rr * .27), (dp + .09, rr * .24), (dp + .1, 0)], "steel", seg=12)
        else:
            g.lathe([(dp + .02, rr * .3), (dp + .045, rr * .26), (dp + .05, 0)], "alu", seg=12)
        return g
    # alloy
    if far:
        g.lathe([(h * .86, rr), (h * .3, rr * .92), (h * .3, 0)], "wellblack", seg=seg, smooth=False)
    else:
        g.lathe([(h * .86, rr), (h * .93, rr * .985), (h * .84, rr * .94), (-h * .3, rr * .9), (-h * .3, 0)], "alu", seg=seg, mats=["alu", "alu", "disc", "wellblack"])
        g.lathe([(-h * .1, rr * .66), (-h * .08, rr * .3), (-h * .08, 0)], "disc", seg=18)
    n, split = {"alloy": (5, .16), "alloy2": (7, 0), "sport": (10, 0), "aero": (6, 0)}[style]
    if far: split = 0
    x0, x1 = h * .5, h * .8
    for k in range(n):
        for o in ((-split, split) if split else (0,)):
            a = math.tau * k / n
            ai, ao = a + o * .35, a + o
            wi, wo = rr * (.13 if split else .17), rr * (.10 if split else .13)
            if style == "aero": wi, wo = rr * .24, rr * .36
            if style == "sport": wi, wo = rr * .10, rr * .075
            if far: wi *= 1.3; wo *= 1.4
            mk = "piano" if style == "aero" and k % 2 else "alu"

            def P(rad, an, off, x): return Vector((x, rad * math.cos(an) - off * math.sin(an), rad * math.sin(an) + off * math.cos(an)))
            A = [P(rr * .16, ai, -wi / 2, x0), P(rr * .16, ai, wi / 2, x0), P(rr * .95, ao, wo / 2, x1), P(rr * .95, ao, -wo / 2, x1)]
            g.poly(A, mk)
            if (Vector(g.n[-1])).x < 0:
                g.t[-2:] = [(a_, c_, b_) for a_, b_, c_ in g.t[-2:]]
                for i in range(4): g.n[-1 - i] = tuple(-q for q in g.n[-1 - i])
            if not far:
                B = [p - Vector((.035, 0, 0)) for p in A]
                for i, j in ((1, 2), (3, 0)):
                    q = [A[i], B[i], B[j], A[j]]
                    nn = (q[1] - q[0]).cross(q[2] - q[0])
                    mid = (A[i] + A[j]) / 2 - (A[0] + A[1] + A[2] + A[3]) / 4
                    g.poly(q if nn.dot(mid) > 0 else q[::-1], "disc")
    g.lathe([(x0 - .02, rr * .22), (x0 + .012, rr * .2), (x0 + .016, 0)], "alu", seg=6 if far else 14)
    if not far:
        g.lathe([(x0 + .016, rr * .1), (x0 + .024, rr * .09), (x0 + .025, 0)], "piano", seg=10)
    return g


# --------------------------------------------------------------------------- car assembly
class Car:
    def __init__(s, far):
        s.far = far
        s.paint, s.trim, s.axles = Geo(), Geo(), []
        s.decor = Geo()  # merged into trim, casts no AO

    def wheels(s, zs, r, w, track, style, rear=None):
        for i, z in enumerate(zs):
            st = rear if rear and i else style
            wh = wheel(r, w, st, s.far)
            a = Geo()
            a.add(wh, track - w / 2); a.add(wh, -(track - w / 2), mirror=True)
            if st == "truckr":
                t = wheel(r, w * .9, "truckf", True)
                a.add(t, track - w * 1.75); a.add(t, -(track - w * 1.75), mirror=True)
            s.axles.append((z, r, a))

    def both(s, fn):
        g = Geo(); fn(g)
        return g

    def pair(s, fn, tgt=None):
        g = Geo(); fn(g)
        t = tgt or s.trim
        t.add(g); t.add(g, mirror=True)


def plates(c, zf, yf, zr, yr, kind, tilt=0, w=.33, h=.165):
    c.decor.box((0, yf, zf + .012), (w + .02, h + .02, .016), "plastic", .004)
    c.decor.quad_uv((0, yf, zf), (-1, 0, 0), (0, 1, 0), w, h, f"plate_{kind}{PLATE[0] % 4}")
    c.decor.box((0, yr, zr - .012), (w + .02, h + .02, .016), "plastic", .004)
    c.decor.quad_uv((0, yr, zr), (1, 0, 0), (0, 1, 0), w, h, f"plate_{kind}{PLATE[0] % 4}")
    PLATE[0] += 1


PLATE = [0]
FAR = [False]  # building the light level


def passenger(far, p):
    """Generic passenger car from the parameter dictionary p."""
    c = Car(far)
    S = Shell(p["st"], p["dzf"], p["dzr"], p.get("bowf", .14), p.get("bowr", .1), p.get("tuck", .05), p.get("crown", .06), p.get("square", False), 1, p.get("waist", .55))
    zf, zr = p["st"][0][0], p["st"][-1][0]
    r = p["r"]; ax = p["axles"]
    clad = p.get("clad")
    if clad:
        S.cut("side", [(zf - .5, 0), (zr + .5, 0), (zr + .5, clad), (zf - .5, clad)], "plastic", thr=-.3)
        for v in ("front", "rear"): S.cut(v, [(-2, 0), (2, 0), (2, clad), (-2, clad)], "plastic", thr=.1)
    # ---- glass
    gl = p["side"]
    Yb = lambda z: S.val(z, 2) + p.get("sillup", .035)
    Yt = lambda z: S.val(z, 4) - p.get("crown", .06) - p.get("drop", .05)
    fr = p.get("frame", "gap")
    dlo = []
    for w in gl:
        for z0, z1, fn in ((w[0], w[3], Yb), (w[1], w[2], Yt)):
            for k in range(4):
                z = lerp(z0, z1, k / 3); dlo.append((z, fn(z)))
    dlo = grow(hull(dlo), .022)
    if p.get("chromeline") and not far: S.cut("side", grow(dlo, .012), "chrome")
    S.cut("side", dlo, "piano")
    for i, w in enumerate(gl):
        pts = [(w[0], Yb(w[0])), (w[3], Yb(w[3])), (w[2], Yt(w[2])), (lerp(w[1], w[2], .5), Yt(lerp(w[1], w[2], .5))), (w[1], Yt(w[1]))]
        S.cut("side", rounded(pts, [.03, .03, .05, 0, .05], 2) if not far else pts, "privacy" if i >= p.get("priv", 9) else "glass")
    for v, key, m in (("front", "ws", "windscreen"), ("rear", "rw", "privacy" if p.get("priv", 9) < 9 else "glass")):
        if key not in p: continue
        y0, y1, w0, w1 = p[key][:4]
        q = [(-w0, y0), (-w0 * .5, y0 - .012), (w0 * .5, y0 - .012), (w0, y0), (w1, y1), (0, y1 + .012), (-w1, y1)]
        S.cut(v, grow(q, .02), "piano", thr=p.get("wthr", .12))
        S.cut(v, rounded(q, .05, 2) if not far else q, m, thr=p.get("wthr", .12))
    # ---- lamps and grille
    for v, polys in (("side", p.get("sidecut", [])), ("front", p.get("front", [])), ("rear", p.get("rear", []))):
        for q in polys:
            poly, m = q[0], q[1]
            o = q[2] if len(q) > 2 else {}
            if far and o.get("near"): continue
            if o.get("r") and not far: poly = rounded(poly, o["r"], 2)
            for P in ([poly] if v == "side" or o.get("c") else [poly, mirx(poly)]):
                S.cut(v, P, m, **(dict(thr=.6) if v == "side" else dict(thr=o.get("thr", 0), depth=.55)))
    if not far:
        for v, pts, *o in p.get("lines", []):
            k = o[0] if o else {}
            for P in ([pts] if v == "side" or k.get("c") else [pts, mirx(pts)]): S.line(v, P, thr=.1, w=k.get("w", .007), mat=k.get("m", "gap"))
    for z in ax: S.arch(z, r + .005, r + p.get("gapw", .045), lip=("plastic", p["lip"]) if p.get("lip") else None, seg=12 if far else 24)
    for pre in p.get("twotone", []): pre(S)
    S.emit(c.paint, c.trim, far)
    # ---- underside, wheel tubs
    hw = max(q[3] for q in p["st"])
    yb = min(q[1] for q in p["st"])
    c.trim.box((0, yb + .22, (zf + zr) / 2), ((hw - .3) * 2, .44, zr - zf - .35), "wellblack", .02, faces={(1, 1)})
    c.trim.box((0, yb + .06, (ax[0] + ax[1]) / 2), ((hw - .08) * 2, .06, ax[1] - ax[0] - 2 * r - .12), "wellblack", .01, faces={(1, 1)})
    c.wheels(ax, r, p["tw"], hw - p.get("ti", .02), p["rim"])
    # ---- mirrors, handles, wipers, plates
    mz, my = p["mirror"]
    hit, _ = S.ray((3, my, mz), (-1, 0, 0))
    mx = hit.x if hit else hw

    def mir(g):
        g.box((mx + .1, my + .02, mz + .02), (.19, .125, .1), "paint" if p.get("mirpaint", 1) else "plastic", .035, taper=(.92, .8))
        if not far:
            g.box((mx + .1, my + .02, mz + .072), (.165, .1, .008), "chrome", .003)
            g.box((mx + .02, my - .035, mz + .02), (.09, .03, .05), "plastic", .01)
    g = Geo(); mir(g)
    for q in (0, 1):
        for i, m in enumerate(g.m): pass
        split(c, g, bool(q))
    if not far:
        for hz, hy, *k in p.get("handles", []):
            for sg in (1, -1):
                h, n = S.ray((3 * sg, hy, hz), (-sg, 0, 0))
                if h:
                    mm = p.get("handlem", "paint")
                    (c.paint if mm == "paint" else c.trim).box((h.x + sg * .012, hy, hz), (.03, .026, .17), mm, .01)
                    c.trim.box((h.x + sg * .001, hy - .004, hz), (.008, .04, .1), "gap", .003)
        if "ws" in p:
            y0, y1, w0, w1 = p["ws"][:4]
            for xa, xb in ((-.05, .52), (.55, w0 + .0)) if p.get("wipers", 1) else ():
                A, _ = S.ray((-(xa) , y0 + .015, zf - 2), (0, 0, 1)); B, _ = S.ray((-(xb) + (.1 if xb > .54 else 0), y0 + .05 + .0, zf - 2), (0, 0, 1))
                if A and B: c.trim.tube([A + Vector((0, .012, -.012)), B + Vector((0, .012, -.012))], .009, "rubber", 4)
    if p.get("ant", 1) and not far:
        za = p.get("antz")
        if za is not None:
            h, _ = S.ray((0, 5, za), (0, -1, 0))
            c.trim.box((0, h.y + .03, za), (.035, .07, .16), "piano", .015, taper=(.4, .5))
    fy, ry = p["platey"]
    f, _ = S.ray((0, fy, zf - 3), (0, 0, 1)); b, _ = S.ray((0, ry, zr + 3), (0, 0, -1))
    plates(c, f.z - .03, fy, b.z + p.get("platedz", .03), ry, p.get("plate", "w"))
    if p.get("extra"): p["extra"](c, S)
    return c


def split(c, g, mirror):
    """Adds g to the car, sending 'paint' triangles to the paint mesh."""
    a, b = Geo(), Geo()
    pi = MI["paint"]
    for t in g.t:
        o = a if g.m[t[0]] == pi else b
        o.t.append(tuple(o.v(g.p[i], g.n[i], MN[g.m[i]], g.uv[i]) for i in t))
    c.paint.add(a, mirror=mirror); c.trim.add(b, mirror=mirror)


# --------------------------------------------------------------------------- passenger car specs
def headl(x0, x1, y0, y1, slant=.03, drop=0, amber=True, r=.02):
    """Headlamp outline in front view with projector lens, plus its wrap on the wing."""
    q = [(x0, y0 + slant), (x1, y0), (x1 + .06, y1 - drop * .35), (x0 + .02, y1 - slant * .9 - .012 - drop)]
    out = [(q, "housing", {"r": r})]
    a, b = lerp(x0, x1, .12), lerp(x0, x1, .52)
    out.append(([(a, y0 + slant + .018), (b, y0 + .018 + slant * .4), (b, y1 - .035 - drop * .6), (a + .01, y1 - .045 - slant * .6 - drop * .5)], "head", {"r": .02}))
    out.append(([(b + .03, y0 + .025 + slant * .3), (b + .032, y1 - .035 - drop * .7), (b + .04, y1 - .035 - drop * .7), (b + .04, y0 + .025 + slant * .3)], "housingd", {"near": 1}))
    c = lerp(x0, x1, .60)
    out.append(([(c, y0 + .03 + slant * .2), (lerp(x0, x1, .84), y0 + .035), (lerp(x0, x1, .86), y1 - .03 - drop * .4), (c + .01, y1 - .034 - drop * .5)], "head", {"r": .02, "near": 1}))
    if amber: out.append(([(c, y0 + .008), (x1, y0 + .004), (x1 + .02, y0 + .024), (c, y0 + .026)], "amber", {"near": 1}))
    return out


def bars(x, y0, y1, n, m="chrome", x2=None, h=.012):
    return [([(-x, lerp(y0, y1, (k + .5) / n) - h / 2), (x, lerp(y0, y1, (k + .5) / n) - h / 2), ((x2 or x), lerp(y0, y1, (k + .5) / n) + h / 2), (-(x2 or x), lerp(y0, y1, (k + .5) / n) + h / 2)], m, {"c": 1, "near": 1}) for k in range(n)]


def sym(w0, y0, w1, y1): return [(-w0, y0), (w0, y0), (w1, y1), (-w1, y1)]


def doors(cuts, y0, S=None):
    return cuts


SPECS = {}

SPECS["sedan"] = dict(
    st=[(-2.31, .24, .60, .77, .655, .60), (-2.10, .20, .68, .865, .745, .68), (-1.80, .18, .76, .895, .835, .72), (-1.35, .18, .82, .90, .895, .74),
        (-.93, .18, .885, .90, .95, .74), (-.80, .18, .90, .90, 1.0, .72), (-.10, .18, .925, .90, 1.385, .60), (.15, .18, .93, .90, 1.435, .585),
        (.65, .18, .94, .90, 1.445, .58), (1.10, .18, .95, .90, 1.395, .565), (1.72, .18, .965, .89, 1.09, .62), (1.88, .19, .965, .88, 1.04, .66), (2.18, .22, .95, .86, 1.015, .66), (2.33, .28, .90, .78, .955, .60)],
    dzf=[.05, -.01, -.03, 0, .02, .03, .03], dzr=[-.07, 0, .02, 0, -.02, -.03, -.04], bowf=.20, bowr=.12, r=.325, axles=(-1.40, 1.37), tw=.215, rim="alloy",
    side=[(-.60, -.13, .30, .33), (.41, .38, .98, 1.10), (1.17, 1.05, 1.13, 1.38)], ws=(1.005, 1.335, .67, .52), rw=(1.095, 1.35, .60, .49), chromeline=1,
    front=[(sym(.47, .50, .53, .635), "gap", {"c": 1, "r": .03}), *bars(.50, .515, .63, 3), (sym(.60, .27, .56, .385), "gap", {"c": 1, "r": .03}),
           ([(.68, .33), (.79, .34), (.80, .43), (.69, .42)], "piano", {"r": .02}), ([(.70, .355), (.75, .355), (.75, .395), (.70, .395)], "clear", {"r": .015, "near": 1}), *headl(.56, .82, .555, .685, .02, drop=.045)],
    sidecut=[([(-2.30, .575), (-2.02, .645), (-1.93, .725), (-2.12, .70), (-2.30, .66)], "housing"), ([(-2.15, .625), (-2.04, .65), (-1.98, .705), (-2.12, .685)], "amber"),
             ([(2.40, .74), (2.12, .765), (2.02, .86), (2.10, .90), (2.40, .88)], "tail"), ([(-.95, .20), (.90, .20), (.90, .225), (-.95, .225)], "plastic", {"near": 1})],
    rear=[([(.46, .765), (.86, .74), (.88, .88), (.47, .87)], "tail", {"r": .03}), ([(.46, .80), (.60, .795), (.60, .84), (.46, .84)], "clear", {"r": .01}), ([(.62, .775), (.80, .765), (.80, .79), (.62, .80)], "amber"),
          (sym(.56, .28, .52, .37), "plastic", {"c": 1, "r": .03}), (sym(.46, .855, .46, .872), "chrome", {"c": 1})],
    lines=[("side", [(-.75, .87), (-.78, .55), (-.72, .24)]), ("side", [(.36, .93), (.37, .55), (.34, .24)]), ("side", [(1.20, .95), (1.10, .70), (.98, .48), (.96, .24)]), ("side", [(-.72, .245), (.96, .245)]),
           ("top", [(.62, -2.06), (.70, -1.75), (.735, -1.2), (.72, -.90)]), ("front", [(-.62, .70), (.62, .70)], {"c": 1}), ("rear", [(.64, .98), (.645, .58), (.60, .56)]), ("rear", [(-.60, .56), (.60, .56)], {"c": 1}),
           ("side", [(1.45, .82), (1.60, .82), (1.60, .70), (1.45, .70), (1.45, .82)], {"w": .005})],
    mirror=(-.58, .965), handles=[(.22, .83), (.98, .845)], platey=(.445, .66), antz=1.05)

SPECS["taxi"] = dict(  # tall hybrid cab
    st=[(-2.20, .24, .72, .72, .80, .58), (-2.08, .20, .82, .80, .90, .64), (-1.78, .18, .90, .84, .98, .68), (-1.45, .18, .95, .85, 1.04, .70), (-1.30, .18, .97, .85, 1.09, .69),
        (-.62, .18, .985, .85, 1.62, .60), (-.40, .18, .99, .85, 1.71, .59), (.30, .18, .99, .85, 1.745, .59), (1.20, .18, .99, .85, 1.735, .585), (1.78, .20, .99, .84, 1.69, .57), (2.05, .24, .98, .82, 1.62, .555), (2.17, .30, .95, .77, 1.55, .53)],
    dzf=[.03, -.02, -.03, 0, .02, .04, .06], dzr=[-.05, .02, .02, .0, -.02, -.12, -.24], bowf=.17, bowr=.08, r=.315, axles=(-1.36, 1.38), tw=.185, rim="aero", waist=.5,
    side=[(-1.08, -.60, -.12, -.10), (-.02, -.02, .92, .92), (1.02, 1.02, 1.66, 1.78)], priv=2, ws=(1.10, 1.60, .66, .54), rw=(1.10, 1.53, .62, .50),
    front=[(sym(.56, .28, .62, .50), "gap", {"c": 1, "r": .04}), *bars(.60, .30, .49, 4, "grey"), (sym(.50, .665, .52, .70), "chrome", {"c": 1}), *headl(.50, .76, .60, .785, .02),
           ([(.68, .32), (.76, .34), (.76, .42), (.68, .40)], "clear", {"r": .02})],
    sidecut=[([(-2.2, .60), (-1.95, .70), (-1.86, .82), (-2.02, .84), (-2.2, .78)], "housing"), ([(2.3, .74), (2.02, .74), (1.98, 1.02), (2.3, 1.02)], "tail")],
    rear=[([(.62, .72), (.84, .72), (.84, 1.04), (.64, 1.04)], "tail", {"r": .03}), ([(.64, .84), (.80, .84), (.80, .90), (.64, .90)], "clear", {"r": .01}), ([(.64, .75), (.80, .75), (.80, .81), (.64, .81)], "amber", {"r": .01}),
          (sym(.60, .92, .60, .955), "chrome", {"c": 1}), (sym(.62, .30, .60, .42), "plastic", {"c": 1, "r": .03}), (sym(.12, 1.555, .12, 1.575), "brake", {"c": 1})],
    lines=[("side", [(-1.12, .93), (-1.14, .5), (-1.02, .24)]), ("side", [(-.06, .98), (-.06, .24)]), ("side", [(.97, 1.60), (.97, .62), (.90, .5), (.88, .24)]), ("side", [(-1.02, .245), (.88, .245)]), ("side", [(.97, .90), (1.95, .90)], {"m": "plastic", "w": .02}),
           ("rear", [(.70, 1.50), (.725, .60), (.68, .56)]), ("rear", [(-.68, .56), (.68, .56)], {"c": 1}), ("front", [(-.62, .855), (.62, .855)], {"c": 1})],
    mirror=(-1.02, 1.05), handles=[(-.20, .87), (.10, .87)], handlem="chrome", platey=(.40, .66), plate="g", color=0x10182e)


def taxi_extra(c, S):
    h, _ = S.ray((0, 5, -.35), (0, -1, 0)); y = h.y
    c.trim.box((0, y + .02, -.35), (.52, .03, .16), "piano", .01)
    c.trim.box((0, y + .095, -.35), (.44, .13, .12), "sign", .03, taper=(.9, .7))
    c.trim.quad_uv((0, y + .092, -.415), (-1, 0, 0), (0, 1, .1), .32, .10, "taxi_lamp", "decallit")
    c.trim.quad_uv((0, y + .092, -.285), (1, 0, 0), (0, 1, -.1), .32, .10, "taxi_lamp", "decallit")
    if not c.far:
        for sg in (1, -1):
            h, n = S.ray((3 * sg, .74, .45), (-sg, 0, 0))
            if h: c.trim.quad_uv(h + Vector((sg * .004, 0, 0)), (0, 0, -sg), (0, 1, 0), .62, .155, "taxi_door", "decal")
        h, n = S.ray((.36, 1.17, -4), (0, 0, 1))
        if h: c.trim.quad_uv(h + Vector((0, .0, -.012)), (-1, 0, 0), (0, 1, .55), .20, .085, "vacant", "decallit")


SPECS["taxi"]["extra"] = taxi_extra

SPECS["comfort"] = dict(  # classic three-box taxi
    st=[(-2.33, .26, .70, .80, .76, .66), (-2.24, .22, .74, .835, .81, .71), (-1.80, .20, .79, .845, .86, .73), (-1.30, .20, .83, .845, .90, .735), (-1.02, .20, .86, .845, .93, .73), (-.92, .20, .87, .845, .97, .72),
        (-.36, .20, .885, .845, 1.43, .60), (-.18, .20, .89, .845, 1.49, .59), (.60, .20, .89, .845, 1.505, .59), (1.02, .20, .89, .845, 1.47, .58), (1.34, .20, .89, .845, 1.06, .66), (1.46, .20, .89, .845, .985, .72), (2.18, .22, .875, .835, .95, .71), (2.31, .28, .83, .79, .90, .66)],
    dzf=[.02, -.05, -.05, 0, 0, .0, .01], dzr=[-.02, .04, .04, 0, 0, -.01, -.02], bowf=.08, bowr=.05, r=.315, axles=(-1.42, 1.36), tw=.185, rim="steel", crown=.05,
    side=[(-.70, -.33, .06, .08), (.16, .14, .86, .92), (.98, .92, .97, 1.14)], ws=(.965, 1.40, .66, .54), rw=(1.045, 1.41, .62, .52), chromeline=1,
    front=[(sym(.44, .56, .44, .715), "chrome", {"c": 1, "r": .02}), (sym(.42, .575, .42, .70), "gap", {"c": 1, "r": .02}), *bars(.42, .58, .70, 5), ([(.47, .565), (.68, .565), (.68, .71), (.47, .71)], "clear", {"r": .02}), ([(.485, .58), (.655, .58), (.655, .695), (.485, .695)], "head", {"r": .03}),
           ([(.69, .565), (.86, .565), (.86, .71), (.69, .71)], "amber", {"r": .01}), (sym(.62, .32, .62, .40), "gap", {"c": 1, "r": .02}), (sym(.90, .425, .90, .47), "plastic", {"c": 1})],
    sidecut=[([(-2.4, .565), (-2.17, .565), (-2.17, .71), (-2.4, .71)], "amber"), ([(2.4, .60), (2.16, .60), (2.16, .80), (2.4, .80)], "tail"), ([(-2.4, .425), (2.4, .425), (2.4, .465), (-2.4, .465)], "plastic", {"near": 1})],
    rear=[([(.42, .60), (.88, .60), (.88, .80), (.42, .80)], "tail", {"r": .02}), ([(.44, .62), (.56, .62), (.56, .78), (.44, .78)], "clear", {"r": .01}), ([(.72, .70), (.86, .70), (.86, .79), (.72, .79)], "amber", {"r": .01}), (sym(.90, .425, .90, .47), "plastic", {"c": 1})],
    lines=[("side", [(-.84, .86), (-.86, .5), (-.80, .25)]), ("side", [(.11, .88), (.11, .25)]), ("side", [(1.02, .88), (.96, .62), (.86, .46), (.86, .25)]), ("side", [(-.80, .25), (.86, .25)]), ("top", [(.66, -2.24), (.70, -1.05)]),
           ("rear", [(.70, .93), (.70, .82)]), ("front", [(-.66, .765), (.66, .765)], {"c": 1}), ("rear", [(-.70, .55), (.70, .55)], {"c": 1})],
    mirror=(-.66, .93), handles=[(-.02, .78), (.76, .78)], handlem="chrome", platey=(.375, .70), plate="g", color=0x1f7a4c,
    twotone=[lambda S: S.cut("side", [(-2.6, .50), (2.6, .50), (2.6, .70), (-2.6, .70)], "yellow", thr=.3, only=("paint",))])


def comfort_extra(c, S):
    h, _ = S.ray((0, 5, -.05), (0, -1, 0)); y = h.y
    c.trim.box((0, y + .015, -.05), (.40, .03, .18), "chrome", .01)
    c.trim.lathe([(-.17, 0), (-.165, .05), (-.13, .075), (.13, .075), (.165, .05), (.17, 0)], "sign", (0, y + .075, -.05), "x", 12)
    c.trim.quad_uv((0, y + .08, -.128), (-1, 0, 0), (0, 1, 0), .20, .08, "taxi_lamp", "decallit")
    if not c.far:
        for sg in (1, -1):
            h, n = S.ray((3 * sg, .60, .50), (-sg, 0, 0))
            if h: c.trim.quad_uv(h + Vector((sg * .004, 0, 0)), (0, 0, -sg), (0, 1, 0), .56, .14, "taxi_door_d", "decal")
        h, n = S.ray((.34, 1.06, -4), (0, 0, 1))
        if h: c.trim.quad_uv(h + Vector((0, 0, -.012)), (-1, 0, 0), (0, 1, .7), .20, .085, "vacant", "decallit")


SPECS["comfort"]["extra"] = comfort_extra

SPECS["keiwagon"] = dict(
    st=[(-1.69, .24, .72, .64, .80, .53), (-1.61, .20, .86, .70, .94, .58), (-1.38, .18, .95, .735, 1.03, .61), (-1.14, .18, .985, .74, 1.10, .62), (-.70, .18, .995, .74, 1.64, .585), (-.52, .18, 1.0, .74, 1.745, .58),
        (0, .18, 1.0, .74, 1.785, .58), (.9, .18, 1.0, .74, 1.785, .58), (1.42, .19, 1.0, .74, 1.76, .575), (1.60, .22, .99, .725, 1.72, .565), (1.68, .28, .97, .69, 1.68, .545)],
    dzf=[.02, -.03, -.03, 0, .01, .02, .03], dzr=[-.03, .03, .02, 0, -.01, -.06, -.11], bowf=.10, bowr=.05, r=.275, axles=(-1.20, 1.25), tw=.155, rim="alloy2", crown=.05, tuck=.035,
    side=[(-.98, -.64, -.10, -.08), (.0, .0, .84, .84), (.93, .93, 1.42, 1.46)], priv=1, ws=(1.12, 1.63, .60, .53), rw=(1.10, 1.62, .55, .50),
    front=[(sym(.36, .60, .38, .72), "gap", {"c": 1, "r": .02}), *bars(.37, .61, .71, 2), (sym(.50, .28, .46, .42), "gap", {"c": 1, "r": .03}), *headl(.42, .64, .60, .79, .0, r=.03), ([(.56, .32), (.63, .32), (.63, .39), (.56, .39)], "clear", {"r": .03})],
    sidecut=[([(-1.8, .60), (-1.53, .62), (-1.45, .78), (-1.55, .82), (-1.8, .80)], "housing"), ([(1.8, .70), (1.60, .70), (1.585, 1.12), (1.8, 1.12)], "tail")],
    rear=[([(.575, .70), (.74, .70), (.74, 1.12), (.585, 1.12)], "tail", {"r": .02}), ([(.59, .74), (.70, .74), (.70, .82), (.59, .82)], "amber", {"r": .01}), ([(.59, .84), (.70, .84), (.70, .90), (.59, .90)], "clear", {"r": .01}), (sym(.10, 1.655, .10, 1.672), "brake", {"c": 1}), (sym(.34, .885, .34, .91), "chrome", {"c": 1})],
    lines=[("side", [(-1.02, .96), (-1.02, .5), (-.90, .24)]), ("side", [(-.045, 1.0), (-.045, .24)]), ("side", [(.885, 1.66), (.885, .60), (.80, .46), (.78, .24)]), ("side", [(-.90, .24), (.78, .24)]), ("side", [(.885, .92), (1.55, .92)], {"m": "gap", "w": .014}),
           ("rear", [(.60, 1.66), (.555, 1.10), (.56, .52)]), ("rear", [(-.56, .52), (.56, .52)], {"c": 1}), ("front", [(-.55, .86), (.55, .86)], {"c": 1})],
    mirror=(-.92, 1.06), handles=[(-.17, .89), (.09, .89)], platey=(.47, .64), plate="y")

SPECS["hatch"] = dict(
    st=[(-1.98, .24, .64, .70, .70, .56), (-1.79, .20, .74, .815, .81, .62), (-1.56, .18, .83, .845, .91, .67), (-1.22, .18, .89, .85, .97, .69), (-1.02, .18, .91, .85, 1.02, .68), (-.34, .18, .94, .85, 1.42, .59), (-.10, .18, .95, .85, 1.48, .575),
        (.40, .18, .965, .85, 1.505, .57), (1.0, .18, .98, .85, 1.475, .555), (1.52, .19, 1.0, .84, 1.42, .535), (1.80, .22, 1.0, .825, 1.36, .51), (1.96, .28, .96, .75, 1.26, .47)],
    dzf=[.04, -.02, -.03, 0, .02, .03, .03], dzr=[-.06, .03, .03, 0, -.05, -.17, -.28], bowf=.18, bowr=.10, r=.30, axles=(-1.26, 1.29), tw=.185, rim="alloy2",
    side=[(-.80, -.35, .08, .10), (.18, .17, .74, .84), (.92, .82, 1.12, 1.24)], ws=(1.035, 1.375, .64, .51), rw=(1.07, 1.30, .56, .43),
    front=[(sym(.46, .52, .50, .62), "gap", {"c": 1, "r": .02}), *bars(.48, .53, .615, 2), (sym(.58, .27, .52, .39), "gap", {"c": 1, "r": .03}), *headl(.50, .76, .565, .725, .02, drop=.055), ([(.64, .32), (.72, .33), (.72, .41), (.64, .40)], "clear", {"r": .035})],
    sidecut=[([(-2.0, .58), (-1.74, .66), (-1.62, .77), (-1.80, .76), (-2.0, .70)], "housing"), ([(2.1, .78), (1.80, .80), (1.72, 1.0), (1.82, 1.02), (2.1, 1.0)], "tail")],
    rear=[([(.50, .80), (.86, .78), (.86, 1.0), (.62, 1.0)], "tail", {"r": .03}), ([(.56, .83), (.68, .82), (.68, .87), (.59, .875)], "clear", {"r": .01}), ([(.70, .80), (.82, .80), (.82, .85), (.70, .85)], "amber", {"r": .01}), (sym(.58, .29, .54, .42), "plastic", {"c": 1, "r": .03}), (sym(.12, 1.325, .12, 1.342), "brake", {"c": 1})],
    lines=[("side", [(-.90, .90), (-.90, .5), (-.80, .24)]), ("side", [(.135, .96), (.135, .24)]), ("side", [(.88, 1.0), (.84, .62), (.74, .46), (.72, .24)]), ("side", [(-.80, .245), (.72, .245)]), ("rear", [(.60, 1.02), (.58, .60)]), ("rear", [(-.58, .60), (.58, .60)], {"c": 1}), ("front", [(-.58, .735), (.58, .735)], {"c": 1}), ("top", [(.56, -1.78), (.65, -1.45), (.68, -1.10)])],
    mirror=(-.76, 1.0), handles=[(0, .86), (.70, .875)], platey=(.45, .68), antz=1.30,
    extra=lambda c, S: c.trim.box((0, 1.40, 1.60), (.98, .02, .20), "piano", .008, rot=-.12))

SPECS["minivan"] = dict(
    st=[(-2.36, .24, .76, .76, .86, .60), (-2.26, .20, .90, .85, 1.0, .68), (-1.98, .18, .99, .885, 1.09, .72), (-1.72, .18, 1.03, .89, 1.16, .73), (-1.05, .18, 1.045, .89, 1.74, .66), (-.80, .18, 1.05, .89, 1.86, .65), (0, .18, 1.05, .89, 1.90, .65), (1.2, .18, 1.05, .89, 1.90, .645), (1.95, .19, 1.05, .885, 1.87, .635), (2.22, .22, 1.04, .87, 1.82, .62), (2.34, .28, 1.02, .82, 1.76, .59)],
    dzf=[.02, -.03, -.03, 0, .02, .03, .04], dzr=[-.05, .03, .03, 0, -.02, -.10, -.18], bowf=.15, bowr=.07, r=.325, axles=(-1.46, 1.46), tw=.205, rim="alloy", tuck=.04, crown=.055,
    side=[(-1.52, -1.0, -.52, -.50), (-.41, -.41, .82, .82), (.92, .92, 1.92, 2.0)], priv=1, ws=(1.18, 1.73, .72, .61), rw=(1.16, 1.70, .66, .57), chromeline=1,
    front=[(sym(.52, .50, .60, .84), "chrome", {"c": 1, "r": .03}), (sym(.50, .52, .575, .825), "gap", {"c": 1, "r": .03}), *bars(.51, .54, .82, 5, "chrome", .565, .018), (sym(.62, .27, .58, .40), "gap", {"c": 1, "r": .03}), *headl(.61, .80, .70, .855, .0), ([(.70, .34), (.80, .36), (.80, .54), (.70, .52)], "piano", {"r": .02}), ([(.72, .38), (.77, .38), (.77, .43), (.72, .43)], "clear", {"r": .02})],
    sidecut=[([(-2.4, .70), (-2.10, .74), (-1.98, .87), (-2.4, .87)], "housing"), ([(2.5, .82), (2.18, .82), (2.14, 1.22), (2.5, 1.22)], "tail"), ([(-1.0, .22), (1.0, .22), (1.0, .245), (-1.0, .245)], "chrome", {"near": 1})],
    rear=[([(.66, .82), (.90, .82), (.88, 1.24), (.69, 1.24)], "tail", {"r": .03}), ([(.68, .87), (.84, .87), (.84, .93), (.68, .93)], "clear", {"r": .01}), ([(.68, .95), (.84, .95), (.84, 1.0), (.68, 1.0)], "amber", {"r": .01}), (sym(.66, .93, .66, .975), "chrome", {"c": 1}), (sym(.14, 1.735, .14, 1.755), "brake", {"c": 1})],
    lines=[("side", [(-1.60, 1.02), (-1.58, .76)]), ("side", [(-1.06, .40), (-1.04, .24)]), ("side", [(-.455, 1.05), (-.455, .24)]), ("side", [(.87, 1.76), (.87, .24)]), ("side", [(-1.04, .24), (.87, .24)]), ("side", [(.87, .99), (2.15, .99)], {"w": .016}), ("rear", [(.74, 1.74), (.655, 1.12), (.66, .55)]), ("rear", [(-.66, .55), (.66, .55)], {"c": 1}), ("front", [(-.68, .92), (.68, .92)], {"c": 1})],
    mirror=(-1.44, 1.10), handles=[(-.62, .93), (-.28, .93)], handlem="chrome", platey=(.455, .74), antz=1.9)

SPECS["suv"] = dict(
    st=[(-2.20, .32, .80, .76, .88, .62), (-2.09, .27, .92, .86, 1.0, .70), (-1.76, .25, .99, .91, 1.07, .74), (-1.32, .25, 1.02, .92, 1.11, .755), (-1.0, .25, 1.04, .92, 1.16, .74), (-.36, .25, 1.06, .92, 1.56, .64), (-.10, .25, 1.07, .92, 1.63, .63), (.6, .25, 1.09, .92, 1.65, .62), (1.3, .25, 1.12, .92, 1.61, .605), (1.82, .27, 1.13, .91, 1.54, .58), (2.05, .30, 1.12, .885, 1.48, .56), (2.18, .36, 1.08, .81, 1.42, .52)],
    dzf=[.06, .0, -.03, 0, .02, .03, .05], dzr=[-.08, .02, .03, 0, -.05, -.17, -.29], bowf=.15, bowr=.09, r=.36, axles=(-1.32, 1.36), tw=.225, rim="sport", clad=.40, lip=.05, gapw=.05, waist=.6,
    side=[(-.76, -.34, .16, .18), (.27, .26, .92, 1.0), (1.09, 1.0, 1.42, 1.62)], priv=1, ws=(1.175, 1.51, .70, .57), rw=(1.20, 1.44, .62, .49),
    front=[(sym(.48, .62, .56, .82), "gap", {"c": 1, "r": .03}), *bars(.50, .635, .81, 4, "piano", .55, .02), (sym(.60, .34, .54, .46), "gap", {"c": 1, "r": .03}), (sym(.44, .33, .42, .37), "alu", {"c": 1}), *headl(.58, .84, .76, .87, .02), ([(.68, .47), (.82, .49), (.82, .62), (.70, .60)], "piano", {"r": .03}), ([(.71, .51), (.78, .51), (.78, .57), (.71, .57)], "clear", {"r": .03})],
    sidecut=[([(-2.3, .76), (-1.96, .80), (-1.84, .89), (-2.3, .88)], "housing"), ([(2.3, .92), (1.95, .95), (1.86, 1.07), (2.3, 1.08)], "tail")],
    rear=[([(.42, .97), (.90, .92), (.90, 1.08), (.44, 1.06)], "tail", {"r": .02}), ([(.46, .985), (.60, .97), (.60, 1.01), (.46, 1.025)], "clear", {"r": .01}), ([(.62, .965), (.80, .945), (.80, .98), (.62, 1.0)], "amber", {"r": .01}), (sym(.44, .36, .42, .43), "alu", {"c": 1}), (sym(.14, 1.465, .14, 1.485), "brake", {"c": 1})],
    lines=[("side", [(-.90, 1.02), (-.92, .6), (-.80, .42)]), ("side", [(.225, 1.06), (.225, .42)]), ("side", [(1.05, 1.12), (.98, .74), (.84, .56), (.82, .42)]), ("side", [(-.80, .425), (.82, .425)]), ("rear", [(.66, 1.12), (.64, .72)]), ("rear", [(-.64, .72), (.64, .72)], {"c": 1}), ("front", [(-.66, .92), (.66, .92)], {"c": 1})],
    mirror=(-.72, 1.12), handles=[(.08, .96), (.84, .985)], platey=(.545, .82), antz=1.4,
    extra=lambda c, S: [c.trim.tube([(s * .56, 1.63, -.05), (s * .56, 1.685, .06), (s * .555, 1.70, .7), (s * .54, 1.66, 1.38), (s * .53, 1.60, 1.48)], .016, "alu", 6) for s in (1, -1)])

SPECS["wagon"] = dict(
    st=[(-2.26, .23, .62, .74, .68, .58), (-2.05, .20, .71, .84, .775, .66), (-1.78, .18, .79, .865, .87, .70), (-1.35, .18, .85, .87, .925, .72), (-.98, .18, .895, .87, .965, .72), (-.85, .18, .91, .87, 1.02, .70), (-.16, .18, .93, .87, 1.40, .60), (.10, .18, .935, .87, 1.46, .59), (.8, .18, .945, .87, 1.475, .585), (1.5, .18, .955, .87, 1.45, .575), (1.98, .20, .96, .86, 1.41, .56), (2.18, .24, .95, .83, 1.36, .54), (2.29, .29, .91, .76, 1.30, .51)],
    dzf=[.05, -.01, -.03, 0, .02, .03, .03], dzr=[-.06, .03, .03, 0, -.03, -.17, -.30], bowf=.19, bowr=.10, r=.32, axles=(-1.36, 1.36), tw=.205, rim="alloy", crown=.055,
    side=[(-.66, -.18, .24, .27), (.35, .33, 1.02, 1.08), (1.16, 1.12, 1.74, 1.96)], ws=(1.03, 1.35, .66, .52), rw=(1.03, 1.29, .60, .49), priv=2,
    front=[(sym(.45, .52, .50, .65), "gap", {"c": 1, "r": .03}), *bars(.47, .53, .64, 4, "chrome", None, .008), (sym(.58, .27, .54, .38), "gap", {"c": 1, "r": .03}), *headl(.54, .79, .565, .70, .02, drop=.045), ([(.66, .33), (.76, .34), (.76, .42), (.67, .41)], "clear", {"r": .03})],
    sidecut=[([(-2.3, .59), (-1.99, .66), (-1.90, .745), (-2.3, .70)], "housing"), ([(2.4, .74), (2.10, .77), (2.04, .92), (2.4, .92)], "tail")],
    rear=[([(.50, .77), (.86, .74), (.86, .92), (.54, .92)], "tail", {"r": .03}), ([(.55, .80), (.66, .79), (.66, .85), (.56, .855)], "clear", {"r": .01}), ([(.68, .78), (.82, .77), (.82, .81), (.68, .82)], "amber", {"r": .01}), (sym(.55, .28, .52, .38), "plastic", {"c": 1, "r": .03}), (sym(.13, 1.32, .13, 1.337), "brake", {"c": 1})],
    lines=[("side", [(-.78, .88), (-.80, .55), (-.72, .24)]), ("side", [(.31, .94), (.31, .24)]), ("side", [(1.13, .95), (1.05, .66), (.92, .48), (.90, .24)]), ("side", [(-.72, .245), (.90, .245)]), ("rear", [(.64, .94), (.62, .58)]), ("rear", [(-.62, .58), (.62, .58)], {"c": 1}), ("front", [(-.60, .71), (.60, .71)], {"c": 1})],
    mirror=(-.62, .97), handles=[(.17, .84), (.94, .855)], platey=(.45, .66), antz=1.7,
    extra=lambda c, S: [c.trim.tube([(s * .54, 1.43, .1), (s * .545, 1.487, .22), (s * .54, 1.495, 1.0), (s * .525, 1.46, 1.62), (s * .52, 1.41, 1.72)], .013, "piano", 6) for s in (1, -1)])

SPECS["coupe"] = dict(
    st=[(-2.12, .20, .52, .72, .575, .56), (-1.93, .16, .61, .85, .665, .66), (-1.66, .14, .72, .885, .765, .70), (-1.28, .14, .785, .895, .83, .72), (-.72, .14, .835, .89, .895, .72), (-.58, .14, .85, .89, .945, .70), (.08, .14, .86, .885, 1.25, .56), (.30, .14, .865, .885, 1.29, .545), (.66, .14, .875, .895, 1.275, .535), (1.45, .14, .91, .905, 1.0, .60), (1.70, .16, .915, .895, .965, .66), (1.98, .20, .90, .87, .955, .66), (2.12, .26, .85, .78, .905, .60)],
    dzf=[.06, -.03, -.03, 0, .03, .04, .05], dzr=[-.06, .02, .03, 0, -.02, -.03, -.04], bowf=.24, bowr=.11, r=.325, axles=(-1.26, 1.31), tw=.235, rim="sport", tuck=.045, ti=.0,
    side=[(-.36, .05, .52, .60), (.69, .60, .72, 1.06)], ws=(.955, 1.20, .64, .48), rw=(1.0, 1.215, .56, .44),
    front=[(sym(.52, .24, .60, .42), "gap", {"c": 1, "r": .05}), *bars(.54, .26, .41, 3, "piano", None, .014), *headl(.52, .82, .475, .60, .015, drop=.045), ([(.66, .24), (.80, .26), (.80, .38), (.70, .36)], "piano", {"r": .03})],
    sidecut=[([(-2.2, .50), (-1.86, .56), (-1.74, .655), (-2.2, .62)], "housing"), ([(2.3, .73), (1.98, .74), (1.92, .83), (2.3, .84)], "tail"), ([(-.82, .16), (.88, .17), (.88, .21), (-.82, .20)], "piano")],
    rear=[([(.44, .735), (.90, .73), (.90, .84), (.46, .835)], "tail", {"r": .03}), ([(.46, .77), (.58, .765), (.58, .81), (.46, .81)], "clear", {"r": .01}), (sym(.62, .22, .58, .36), "plastic", {"c": 1, "r": .03}), (sym(.44, .765, .46, .81), "piano", {"c": 1})],
    lines=[("side", [(-.52, .83), (-.55, .5), (-.46, .20)]), ("side", [(.66, .87), (.76, .60), (.68, .42), (.64, .20)]), ("side", [(-.46, .205), (.64, .205)]), ("front", [(-.62, .625), (.62, .625)], {"c": 1}), ("rear", [(.66, .94), (.655, .85)]), ("rear", [(-.62, .52), (.62, .52)], {"c": 1})],
    mirror=(-.36, .92), handles=[(.55, .77)], platey=(.445, .58), antz=.62,
    extra=lambda c, S: (c.pair(lambda g: g.lathe([(0, .045), (.07, .045), (.07, .036), (-.05, .034)], "chrome", (.50, .275, 2.07), "z", 12)), c.trim.box((0, 1.085, 1.93), (1.42, .022, .20), "piano", .009, rot=.10), c.pair(lambda g: g.box((.48, 1.02, 1.92), (.025, .13, .10), "piano", .008))))

pol = dict(SPECS["sedan"])
pol["twotone"] = [lambda S: (S.cut("side", [(-2.6, 0), (2.6, 0), (2.6, .69), (2.05, .70), (-2.05, .60), (-2.6, .56)], "black", thr=-.2, only=("paint",)),
                             S.cut("front", [(-1, 0), (1, 0), (1, .47), (-1, .47)], "black", thr=.1, only=("paint",)), S.cut("rear", [(-1, 0), (1, 0), (1, .60), (-1, .60)], "black", thr=.1, only=("paint",)))]
pol["rim"] = "steel"; pol["color"] = 0xf2f3f1; pol["chromeline"] = 0


def police_extra(c, S):
    h, _ = S.ray((0, 5, .28), (0, -1, 0)); y = h.y
    c.trim.box((0, y + .035, .28), (.30, .05, .22), "piano", .015)
    for s in (1, -1):
        c.trim.box((s * .33, y + .10, .28), (.56, .105, .24), "redbar", .045, taper=(.96, .8))
        c.trim.box((s * .46, y + .025, .28), (.05, .07, .10), "chrome", .01)
    c.trim.box((0, y + .095, .28), (.12, .10, .20), "chrome", .02)
    if c.far: return
    for sg in (1, -1):
        h, n = S.ray((3 * sg, .54, -.20), (-sg, 0, 0))
        if h: c.trim.quad_uv(h + Vector((sg * .006, 0, 0)), (0, 0, -sg), (0, 1, 0), .74, .277, "police")
        h, n = S.ray((3 * sg, .56, .70), (-sg, 0, 0))
        if h: c.trim.quad_uv(h + Vector((sg * .006, 0, 0)), (0, 0, -sg), (0, 1, 0), .56, .10, "police_en")
    h, n = S.ray((-.3, 5, -1.6), (0, -1, 0))


pol["extra"] = police_extra
SPECS["police"] = pol


# --------------------------------------------------------------------------- kei truck / kei van
def kei_front():
    return [(sym(.30, .70, .30, .76), "gap", {"c": 1, "r": .01}), (sym(.60, .27, .60, .36), "gap", {"c": 1, "r": .02}), (sym(.80, .25, .80, .56), "grey", {"c": 1}) if 0 else (sym(.36, .285, .36, .345), "gap", {"c": 1}),
            ([(.44, .62), (.66, .62), (.68, .80), (.44, .78)], "housing", {"r": .03}), ([(.47, .645), (.58, .645), (.58, .765), (.47, .755)], "head", {"r": .04}), ([(.605, .645), (.655, .645), (.665, .775), (.605, .77)], "amber", {"r": .01})]


SPECS["keivan"] = dict(
    st=[(-1.69, .26, .86, .66, .98, .60), (-1.60, .22, .96, .725, 1.10, .63), (-1.34, .20, 1.0, .737, 1.36, .625), (-1.10, .20, 1.0, .74, 1.66, .61), (-.92, .20, 1.0, .74, 1.80, .605), (-.4, .20, 1.0, .74, 1.86, .605), (.8, .20, 1.0, .74, 1.865, .60), (1.46, .21, 1.0, .737, 1.85, .60), (1.62, .24, 1.0, .725, 1.82, .59), (1.68, .28, .99, .70, 1.79, .575)],
    dzf=[.02, -.02, -.02, 0, .02, .03, .05], dzr=[-.02, .03, .02, 0, 0, -.03, -.06], bowf=.07, bowr=.03, r=.28, axles=(-.92, 1.18), tw=.15, rim="keisteel", tuck=.03, crown=.05,
    side=[(-1.38, -.98, -.42, -.40), (-.29, -.29, .56, .56), (.67, .67, 1.50, 1.52)], priv=1, ws=(1.09, 1.70, .60, .555), rw=(1.12, 1.70, .58, .53), front=kei_front(),
    sidecut=[([(1.8, .60), (1.60, .60), (1.60, .98), (1.8, .98)], "tail")],
    rear=[([(.60, .60), (.74, .60), (.74, .98), (.61, .98)], "tail", {"r": .02}), ([(.615, .64), (.70, .64), (.70, .72), (.615, .72)], "clear", {"r": .01}), ([(.615, .74), (.70, .74), (.70, .82), (.615, .82)], "amber", {"r": .01}), (sym(.70, .27, .70, .46), "grey", {"c": 1})],
    lines=[("side", [(-1.36, 1.0), (-1.38, .66), (-1.30, .60)][:2] + [(-1.26, .56)]), ("side", [(-.345, 1.0), (-.345, .24)]), ("side", [(.615, 1.74), (.615, .24)]), ("side", [(-.56, .24), (.615, .24)]), ("side", [(.615, .92), (1.60, .92)], {"w": .016}), ("rear", [(.60, 1.76), (.585, 1.0), (.585, .50)]), ("rear", [(-.585, .50), (.585, .50)], {"c": 1}), ("front", [(-.62, .95), (.62, .95)], {"c": 1}), ("side", [(.0, .52), (.55, .52)], {"m": "gap", "w": .006})],
    mirror=(-1.28, 1.10), handles=[(-.50, .86), (-.18, .86)], handlem="plastic", mirpaint=0, platey=(.44, .62), plate="k", color=0xf3f3ef)


def kei_van_extra(c, S):
    if c.far: return
    for sg in (1, -1):
        h, n = S.ray((3 * sg, .72, 1.08), (-sg, 0, 0))
        if h: c.trim.quad_uv(h + Vector((sg * .005, 0, 0)), (0, 0, -sg), (0, 1, 0), .62, .20, "liv_tofu")


SPECS["keivan"]["extra"] = kei_van_extra


def kei_truck(far):
    p = dict(
        st=[(-1.69, .26, .86, .66, .96, .60), (-1.62, .22, .95, .725, 1.05, .64), (-1.42, .20, .99, .737, 1.32, .635), (-1.20, .20, 1.0, .74, 1.66, .615), (-1.05, .20, 1.0, .74, 1.755, .605), (-.80, .20, 1.0, .74, 1.785, .60), (-.55, .20, 1.0, .74, 1.775, .60), (-.44, .20, 1.0, .735, 1.75, .595), (-.40, .22, .99, .72, 1.73, .58)],
        dzf=[.02, -.02, -.02, 0, .02, .03, .04], dzr=[0, 0, 0, 0, 0, -.03, -.06], bowf=.07, bowr=.01, r=.27, axles=(-1.02, 1.02), tw=.145, rim="keisteel", tuck=.03, crown=.045,
        side=[(-1.40, -1.07, -.58, -.56)], ws=(1.06, 1.67, .60, .555), rw=(1.12, 1.62, .54, .52), front=kei_front(), sidecut=[], rear=[],
        lines=[("side", [(-1.40, 1.0), (-1.42, .66), (-1.36, .58)]), ("side", [(-.515, 1.68), (-.515, .30)]), ("front", [(-.62, .95), (.62, .95)], {"c": 1})],
        mirror=(-1.30, 1.10), handles=[(-.63, .87)], handlem="plastic", mirpaint=0, platey=(.44, .5), plate="y", ant=0)
    pp = dict(p); pp["axles"] = (-1.02, 9)
    c = Car(far)
    c = passenger_cab(far, pp, (-1.02, 1.02))
    T = c.trim; P = c.paint
    # ladder frame, bed and drop sides
    for s in (1, -1): T.box((s * .30, .43, .62), (.07, .12, 2.1), "chassis", .01)
    P.box((0, .665, .66), (1.42, .05, 2.02), "paint", .01)
    T.box((0, .692, .66), (1.36, .006, 1.98), "grey", .002)
    for s in (1, -1):
        P.box((s * .705, .80, .66), (.035, .28, 2.02), "paint", .01)
        if not far:
            for z in (-.05, .66, 1.36): T.box((s * .726, .78, z), (.012, .22, .05), "grey", .004)
            for k in range(9): T.box((s * .725, .70, -.28 + k * .23), (.012, .03, .02), "chassis", .004)
        T.box((s * .705, .946, .66), (.045, .018, 2.02), "grey", .006)
    for z in (-.335, 1.655): P.box((0, .80, z), (1.44, .28, .035), "paint", .01)
    # guard frame behind the cab
    for s in (1, -1): T.box((s * .62, 1.22, -.33), (.035, .60, .035), "grey", .008)
    for y in (1.30, 1.50): T.box((0, y, -.33), (1.26, .03, .03), "grey", .008)
    # load: crates under a tarp
    if True:
        for k, (x, z, h) in enumerate(((-.36, .05, .34), (.34, .05, .34), (-.36, .62, .34), (.34, .62, .52), (-.02, 1.18, .30))):
            T.box((x, .70 + h / 2, z), (.62, h, .48), "crate" if k % 2 else "wood", .02)
    # rear lamps, bumper, mud flaps
    T.box((0, .47, 1.66), (1.36, .07, .05), "chassis", .012)
    for s in (1, -1):
        T.box((s * .52, .555, 1.665), (.28, .10, .05), "plastic", .01)
        for x, m in ((.44, "clear"), (.52, "amber"), (.605, "tail")): T.box((s * x, .555, 1.692), (.075, .075, .016), m, .006)
        T.box((s * .60, .36, 1.36), (.18, .28, .012), "rubber", .004)
        T.box((s * .60, .58, 1.02), (.20, .03, .66), "chassis", .01)
    T.lathe([(-.55, 0), (-.55, .11), (.0, .11), (.0, 0)], "chassis", (.45, .42, .35), "z", 10, smooth=False)
    T.quad_uv((0, .56, 1.695), (1, 0, 0), (0, 1, 0), .33, .165, "plate_y1")
    return c


def passenger_cab(far, p, axles):
    """Cab only: like passenger() but the rear wheels stand under a separate chassis."""
    c = Car(far)
    S = Shell(p["st"], p["dzf"], p["dzr"], p["bowf"], p["bowr"], p["tuck"], p["crown"])
    zf, zr = p["st"][0][0], p["st"][-1][0]
    Yb = lambda z: S.val(z, 2) + .035
    Yt = lambda z: S.val(z, 4) - p["crown"] - .05
    for w in p["side"]:
        q = [(w[0], Yb(w[0])), (w[3], Yb(w[3])), (w[2], Yt(w[2])), (w[1], Yt(w[1]))]
        S.cut("side", grow(q, .022), "piano"); S.cut("side", rounded(q, .05, 2), "glass")
    for v, k in (("front", "ws"), ("rear", "rw")):
        if k not in p: continue
        y0, y1, w0, w1 = p[k]; q = sym(w0, y0, w1, y1)
        S.cut(v, grow(q, .022), "piano", thr=.12); S.cut(v, rounded(q, .06, 2), "windscreen" if v == "front" else "glass", thr=.12)
    for v, polys in (("side", p["sidecut"]), ("front", p["front"])):
        for q in polys:
            o = q[2] if len(q) > 2 else {}
            if far and o.get("near"): continue
            poly = rounded(q[0], o["r"], 2) if o.get("r") and not far else q[0]
            for P in ([poly] if v == "side" or o.get("c") else [poly, mirx(poly)]): S.cut(v, P, q[1], **(dict(thr=.6) if v == "side" else dict(thr=0, depth=.55)))
    if not far:
        for v, pts, *o in p["lines"]:
            k = o[0] if o else {}
            for P in ([pts] if v == "side" or k.get("c") else [pts, mirx(pts)]): S.line(v, P, thr=.1, w=k.get("w", .007), mat=k.get("m", "gap"))
    for f in p.get("twotone", []): f(S)
    r = p["r"]
    S.arch(axles[0], r + .005, r + p.get("gapw", .045), lip=("plastic", p["lip"]) if p.get("lip") else None, seg=12 if far else 24)
    S.emit(c.paint, c.trim, far)
    hw = max(q[3] for q in p["st"]); yb = min(q[1] for q in p["st"])
    c.trim.box((0, yb + .2, (zf + zr) / 2 + .03), ((hw - p.get("inner", .27)) * 2, .4, zr - zf - .16), "wellblack", .02, faces={(1, 1)})
    c.wheels(axles, r, p["tw"], hw - .02, p["rim"], p.get("rimr"))
    if p.get("kmirror", 1):
        mz, my = p["mirror"]
        h, _ = S.ray((3, my, mz), (-1, 0, 0)); mx = h.x if h else hw
        for s in (1, -1):
            c.trim.box((s * (mx + .12), my + .10, mz - .02), (.15, .22, .06), "plastic", .025)
            if not far:
                c.trim.box((s * (mx + .12), my + .10, mz + .013), (.13, .19, .006), "chrome", .002)
                c.trim.tube([(s * (mx - .01), my, mz), (s * (mx + .10), my + .02, mz - .02)], .012, "plastic", 5)
    if not far:
        for hz, hy in p["handles"]:
            for sg in (1, -1):
                h, n = S.ray((3 * sg, hy, hz), (-sg, 0, 0))
                if h: c.trim.box((h.x + sg * .01, hy, hz), (.03, .03, .16), "plastic", .01)
        y0, y1, w0, w1 = p["ws"]
        for xa, xb in p.get("wip", ((-.05, .50), (.5, w0 - .02))):
            A, _ = S.ray((-xa, y0 + .015, zf - 2), (0, 0, 1)); B, _ = S.ray((-xb, y0 + .06, zf - 2), (0, 0, 1))
            if A and B: c.trim.tube([A + Vector((0, 0, -.018)), B + Vector((0, 0, -.018))], .010, "rubber", 4)
    fy = p["platey"][0]
    f, _ = S.ray((0, fy, zf - 3), (0, 0, 1))
    k = p.get("plate", "w"); W, H = p.get("platesz", (.33, .165))
    c.decor.box((0, fy, f.z - .012), (W + .02, H + .02, .016), "plastic", .004)
    c.decor.quad_uv((0, fy, f.z - .024), (-1, 0, 0), (0, 1, 0), W, H, f"plate_{k}{PLATE[0] % 4}"); PLATE[0] += 1
    c.S = S
    return c


# --------------------------------------------------------------------------- trucks
def truck_cab(L, zf, cw, floor, belt, top, r, axf, **k):
    """Cab-over cab: hw half width; grille, bumper and lamps drawn in front view."""
    hw = cw / 2; zr = zf + k.get("cl", 1.75)
    b = floor
    st = [(zf, b, belt, hw - .06, belt + .22, hw - .12), (zf + .07, b, belt + .02, hw - .005, belt + .42, hw - .10), (zf + .16, b, belt + .03, hw, top - .42, hw - .10), (zf + .30, b, belt + .03, hw, top - .10, hw - .11), (zf + .50, b, belt + .03, hw, top - .02, hw - .115),
          (lerp(zf, zr, .6), b, belt + .03, hw, top, hw - .12), (zr - .16, b, belt + .03, hw, top - .01, hw - .12), (zr - .04, b, belt + .03, hw - .01, top - .03, hw - .13), (zr, b, belt + .02, hw - .04, top - .06, hw - .16)]
    gy0, gy1 = b + .42, belt - .10
    ly = b + .27
    p = dict(st=st, dzf=[0, -.04, -.03, 0, .02, .03, .05], dzr=[0] * 7, bowf=k.get("bow", .09), bowr=.01, r=r, tw=k.get("tw", .22), rim="truckf", rimr="truckr", tuck=.03, crown=.07, gapw=.075, inner=.33,
             side=[(zf + .28, zf + .42, zr - .30, zr - .28)], ws=(belt + .13, top - .20, hw - .15, hw - .19), rw=None, sidecut=[([(zf - .1, ly - .07), (zf + .16, ly - .07), (zf + .16, ly + .09), (zf - .1, ly + .09)], "amber")],
             front=[(sym(hw * .66, gy0, hw * .72, gy1), "gap", {"c": 1, "r": .04}), *bars(hw * .67, gy0 + .02, gy1 - .02, k.get("gb", 4), k.get("gm", "chrome"), hw * .70, .028),
                    ([(hw * .60, ly - .08), (hw * .97, ly - .08), (hw * .97, ly + .10), (hw * .62, ly + .10)], "housing", {"r": .03}), ([(hw * .64, ly - .055), (hw * .79, ly - .055), (hw * .79, ly + .075), (hw * .65, ly + .075)], "head", {"r": .05}),
                    ([(hw * .86, ly - .055), (hw * .95, ly - .055), (hw * .95, ly + .075), (hw * .86, ly + .075)], "amber", {"r": .015}), (sym(hw * .5, b + .06, hw * .5, b + .15), "gap", {"c": 1, "r": .02}), ([(hw * .62, b + .06), (hw * .78, b + .06), (hw * .78, b + .14), (hw * .62, b + .14)], "clear", {"r": .02})],
             lines=[("side", [(zf + .16, belt), (zf + .18, belt - .28), (zf + .30, b + .30)]), ("side", [(zr - .22, top - .16), (zr - .22, b + .10)]), ("front", [(-hw * .92, gy1 + .06), (hw * .92, gy1 + .06)], {"c": 1}), ("front", [(-hw * .96, b + .40), (hw * .96, b + .40)], {"c": 1, "w": .012}), ("side", [(zf - .1, b + .40), (zf + .22, b + .40)], {"w": .012})],
             mirror=(zf + .22, belt + .12), handles=[(zr - .36, belt - .10)], platey=(b + .22, 0), plate=k.get("plate", "g"), wip=((-.1, .55), (.5, hw - .22)), kmirror=0)
    del p["rw"]
    if k.get("bump"): p["twotone"] = [lambda S: (S.cut("front", [(-2, 0), (2, 0), (2, b + .395), (-2, b + .395)], k["bump"], thr=.05, only=("paint",)), S.cut("side", [(zf - .3, 0), (zf + .36, 0), (zf + .30, b + .395), (zf - .3, b + .395)], k["bump"], only=("paint",)))]
    c = passenger_cab(k["far"], p, k["axles"])
    T = c.trim
    # big square mirrors on arms
    for s in (1, -1):
        x = s * (hw + .17); z = zf + .02
        T.box((x, belt + .42, z), (.19, .40, .07), "plastic", .03)
        T.box((x, belt + .12, z), (.19, .16, .07), "plastic", .03)
        if not k["far"]:
            T.box((x, belt + .42, z + .038), (.16, .36, .006), "chrome", .002); T.box((x, belt + .12, z + .038), (.16, .13, .006), "chrome", .002)
            T.tube([(s * (hw - .04), belt + .66, zf + .28), (x, belt + .66, z), (x, belt + .02, z), (s * (hw - .02), belt + .0, zf + .22)], .013, "plastic", 5)
    # steps, visor, roof marker lamps
    if not k["far"]:
        T.box((0, top - .155, zf + .13), (cw - .42, .05, .16), "privacy", .02, rot=-.25)
        for s in (1, -1): T.box((s * (hw - .06), b + .07, axf - r - .20), (.14, .04, .16), "steel", .01)
    return c


def frame(T, z0, z1, y, w=.42, m="chassis"):
    for s in (1, -1): T.box((s * w, y, (z0 + z1) / 2), (.08, .22, z1 - z0), m, .01)
    n = max(2, int((z1 - z0) / 1.1))
    for k in range(n + 1): T.box((0, y, lerp(z0 + .05, z1 - .05, k / n)), (w * 2, .14, .08), m, .01)


def truck_rear(T, z, hw, y, far, plate="g", w=.44, h=.22):
    T.box((0, y - .18, z - .05), (hw * 1.86, .11, .07), "steel", .02)
    T.box((0, y - .18, z - .012), (hw * 1.80, .07, .006), "tail", .002) if False else None
    for s in (1, -1):
        T.box((s * (hw * .70), y, z - .03), (.44, .13, .06), "plastic", .015)
        for x, m in ((-.14, "clear"), (0, "amber"), (.14, "tail")): T.box((s * (hw * .70 + x), y, z + .004), (.125, .10, .016), m, .01)
        T.box((s * (hw * .70), y - .115, z - .02), (.05, .05, .03), "taildark", .01)
        for zz in (z - .16,):
            T.box((s * (hw - .30), y - .22, zz), (.42, .42, .015), "rubber", .004)
    T.box((0, y - .02, z - .012), (w + .03, h + .03, .02), "plastic", .005)
    T.quad_uv((0, y - .02, z + .002), (1, 0, 0), (0, 1, 0), w, h, f"plate_{plate}{PLATE[0] % 4}"); PLATE[0] += 1


def side_guard(T, z0, z1, hw, y0=.42, y1=.78, n=3, far=False):
    if far: n = 2
    for s in (1, -1):
        for k in range(n): T.box((s * (hw - .04), lerp(y0, y1, k / (n - 1)), (z0 + z1) / 2), (.025, .07, z1 - z0), "alu", .008)
        for z in (z0 + .12, z1 - .12): T.box((s * (hw - .07), (y0 + y1) / 2, z), (.03, y1 - y0 + .1, .05), "chassis", .006)


def tank(T, x, y, z, r, l, m="steel"):
    T.lathe([(-l / 2, 0), (-l / 2, r * .85), (-l / 2 + .03, r), (l / 2 - .03, r), (l / 2, r * .85), (l / 2, 0)], m, (x, y, z), "z", 14)


def cargo_box(c, z0, z1, y0, y1, w, m, ribs=0, frame_m="alu", far=False):
    G = c.paint if m == "paint" else c.trim
    T = c.trim
    G.open = True; G.box((0, (y0 + y1) / 2, (z0 + z1) / 2), (w - .03, y1 - y0 - .02, z1 - z0 - .02), m, .015); G.open = False
    e = .055
    for s in (1, -1):
        for y in (y0 + e / 2, y1 - e / 2): T.box((s * (w / 2 - e / 2 + .003), y, (z0 + z1) / 2), (e, e, z1 - z0), frame_m, .012)
        for z in (z0 + e / 2, z1 - e / 2): T.box((s * (w / 2 - e / 2 + .003), (y0 + y1) / 2, z), (e, y1 - y0, e), frame_m, .012)
        if ribs and not far:
            for k in range(1, ribs): T.box((s * (w / 2 - .008), (y0 + y1) / 2, lerp(z0, z1, k / ribs)), (.014, y1 - y0 - .10, .022), frame_m, .004)
    for z in (z0 + e / 2, z1 - e / 2):
        for y in (y0 + e / 2, y1 - e / 2): T.box((0, y, z), (w - .06, e, e), frame_m, .012)
    # rear doors: centre gap, lock rods, hinges, marker lamps
    zr = z1 + .002
    T.box((0, (y0 + y1) / 2, zr), (.014, y1 - y0 - .10, .008), "gap", .002)
    if not far:
        for s in (1, -1):
            for x in (.16, w / 2 - .28):
                T.box((s * x, (y0 + y1) / 2, zr + .022), (.028, y1 - y0 - .14, .028), "steel", .01)
                T.box((s * (x + .08), y0 + .52, zr + .03), (.20, .035, .02), "steel", .008)
            for k in range(4): T.box((s * (w / 2 - .06), lerp(y0 + .2, y1 - .2, k / 3), zr + .01), (.10, .05, .03), "steel", .01)
            T.box((s * (w / 2 - .14), y1 - .028, zr + .012), (.10, .035, .014), "taildark", .005)
        n = max(2, int((z1 - z0) / 1.3))
        for s in (1, -1):
            for k in range(n + 1): T.box((s * (w / 2 + .012), y0 + .028, lerp(z0 + .25, z1 - .25, k / n)), (.02, .035, .07), "marker", .006)


def decal_side(T, w, z, y, dw, dh, name):
    for s in (1, -1): T.quad_uv((s * (w / 2 + .004), y, z), (0, 0, -s), (0, 1, 0), dw, dh, name)


def box2t(far):
    zf = -3.05
    c = truck_cab(6.1, zf, 1.74, .36, 1.26, 2.12, .355, -2.40, cl=1.62, axles=(-2.38, 1.05), far=far, tw=.19, gb=3, plate="g", bump="white")
    T = c.trim
    frame(T, -1.5, 3.0, .66, .36)
    cargo_box(c, -1.32, 3.05, .90, 3.0, 2.02, "white", 0, "alu", far)
    for z in (0, 1.0, 2.0): T.box((0, .84, z), (1.9, .10, .08), "steel", .01)
    side_guard(T, -.95, .40, .94, .48, .72, 2, far); side_guard(T, 1.70, 2.75, .94, .48, .72, 2, far)
    T.box((-.62, .56, -.55), (.40, .34, .55), "chassis", .04); tank(T, .64, .58, -.45, .20, .80)
    for s in (1, -1): T.box((s * .74, .80, 1.05), (.44, .03, .98), "chassis", .01)
    truck_rear(T, 3.06, .96, .66, far, "g", .33, .165)
    decal_side(T, 2.02, .87, 2.15, 2.9, .85, "liv_kyuhai")
    if not far:
        T.quad_uv((.0, 2.45, 3.068), (1, 0, 0), (0, 1, 0), 1.4, .41, "liv_kyuhai")
    # wind deflector and refrigeration unit
    T.box((0, 2.63, -1.50), (1.34, .52, .34), "white", .05); T.box((0, 2.63, -1.68), (1.12, .36, .02), "gap", .005)
    return c


def wing4t(far):
    zf = -4.25
    c = truck_cab(8.6, zf, 2.28, .42, 1.62, 2.62, .43, -3.10, cl=2.05, axles=(-3.02, 2.05), far=far, tw=.245, gb=5, plate="g", bump="chrome" if False else "white")
    T = c.trim; w = 2.46
    frame(T, -2.3, 4.25, .82, .42)
    z0, z1, y0, y1 = -2.02, 4.30, 1.06, 3.42
    cargo_box(c, z0, z1, y0, y1, w, "alupanel", 0, "alu", far)
    # wing body: lower gates, hinge line, vertical ribs on the upper wing
    for s in (1, -1):
        T.box((s * (w / 2 + .004), y0 + .46, (z0 + z1) / 2), (.03, .03, z1 - z0 - .1), "steel", .01)
        T.box((s * (w / 2 + .004), y0 + .92, (z0 + z1) / 2), (.03, .035, z1 - z0 - .1), "steel", .01)
        T.box((s * (w / 2 - .20), y1 + .015, (z0 + z1) / 2), (.05, .04, z1 - z0 - .06), "steel", .01)
        if not far:
            for k in range(1, 9): T.box((s * (w / 2 - .004), y0 + 1.62, lerp(z0, z1, k / 9)), (.014, 1.28, .03), "alu", .004)
            for k in range(1, 4): T.box((s * (w / 2 + .004), y0 + .46, lerp(z0, z1, k / 4)), (.03, .86, .06), "steel", .01)
            for k in range(8): T.box((s * (w / 2 + .012), y0 + .07, lerp(z0 + .5, z1 - .5, k / 7)), (.03, .10, .05), "steel", .008)
    side_guard(T, -1.75, 1.20, 1.14, .52, .88, 3, far); side_guard(T, 2.90, 3.85, 1.14, .52, .88, 3, far)
    tank(T, .80, .72, -1.0, .27, 1.1, "alu"); T.box((-.82, .72, -.9), (.44, .44, .8), "chassis", .04); T.box((-.82, .74, .15), (.44, .42, .55), "steel", .04)
    for s in (1, -1): T.box((s * .92, .98, 2.05), (.56, .03, 1.18), "chassis", .01)
    truck_rear(T, 4.33, 1.14, .80, far)
    decal_side(T, w, .3, 2.62, 2.9, 1.03, "liv_maru")
    if not far: T.quad_uv((0, 2.78, 4.312), (1, 0, 0), (0, 1, 0), 1.7, .61, "liv_maru")
    # roof deflector
    T.box((0, 2.98, -2.95), (1.90, .66, .85), "white", .08, taper=(.86, .45))
    return c


def fridge(far):
    """4-ton refrigerated fish truck: painted cab, white box."""
    zf = -4.0
    c = truck_cab(8, zf, 2.20, .42, 1.58, 2.55, .43, -2.9, cl=1.95, axles=(-2.80, 1.85), far=far, tw=.24, gb=4, plate="g", bump="chrome")
    T = c.trim; w = 2.40
    frame(T, -2.1, 3.95, .82, .42)
    cargo_box(c, -1.90, 4.0, 1.04, 3.32, w, "white", 0, "alu", far)
    if not far:
        for s in (1, -1):
            for k in range(8): T.box((s * (w / 2 - .010), 1.32 + k * .055, 1.05), (.012, .018, 5.7), "alu", .004)
    T.box((0, 2.92, -2.14), (1.60, .66, .44), "white", .05); T.box((0, 2.94, -2.37), (1.30, .44, .02), "gap", .006)
    side_guard(T, -1.65, 1.0, 1.10, .52, .88, 3, far); side_guard(T, 2.70, 3.6, 1.10, .52, .88, 3, far)
    tank(T, .78, .72, -.9, .27, 1.1, "alu"); T.box((-.80, .72, -.8), (.44, .44, .8), "chassis", .04)
    for s in (1, -1): T.box((s * .88, .98, 1.85), (.56, .03, 1.18), "chassis", .01)
    truck_rear(T, 4.03, 1.12, .80, far)
    decal_side(T, w, .8, 2.45, 3.0, .98, "liv_suisan")
    if not far: T.quad_uv((0, 2.72, 4.012), (1, 0, 0), (0, 1, 0), 1.6, .52, "liv_suisan")
    return c


def tanker(far):
    zf = -4.1
    c = truck_cab(8.2, zf, 2.28, .42, 1.62, 2.62, .43, -2.9, cl=2.0, axles=(-2.88, 2.0), far=far, tw=.245, gb=5, plate="g", bump="chrome")
    T = c.trim
    frame(T, -2.1, 4.0, .82, .42)
    # elliptical tank
    seg = 14 if far else 28
    prof = [(-1.88, .0), (-1.86, .55), (-1.76, .92), (-1.70, 1.0), (4.0, 1.0), (4.06, .92), (4.16, .55), (4.18, 0)]
    g = Geo(); g.open = True; g.lathe(prof, "white", (0, 0, 0), "z", seg)
    sx, sy, cy = 1.14, .82, 1.92
    for i in range(len(g.p)):
        x, y, z = g.p[i]; n = Vector((g.n[i][0] / sx, g.n[i][1] / sy, g.n[i][2])).normalized()
        g.p[i] = (x * sx, y * sy + cy, z); g.n[i] = tuple(n)
    T.add(g)
    for z in (-1.70, .2, 2.1, 3.98):
        g = Geo(); g.lathe([(-.03, 1.0), (-.03, 1.015), (.03, 1.015), (.03, 1.0)], "alu", (0, 0, 0), "z", seg)
        for i in range(len(g.p)):
            x, y, zz = g.p[i]; g.p[i] = (x * sx, y * sy + cy, zz + z)
        T.add(g)
    T.box((0, 2.77, 1.1), (.62, .05, 4.6), "steel", .01)
    for s in (1, -1): T.tube([(s * .34, 2.78, -1.1), (s * .34, 2.92, -1.1), (s * .34, 2.92, 3.3), (s * .34, 2.78, 3.3)], .018, "alu", 5)
    for z in (-.4, 1.1, 2.6): T.lathe([(0, .22), (.10, .22), (.12, .18), (.12, 0)], "alu", (0, 2.78, z), "y", 14)
    T.box((0, 1.12, 1.15), (1.5, .14, 5.5), "chassis", .02)
    for s in (1, -1):
        T.box((s * 1.06, 1.05, 2.0), (.42, .04, 1.25), "white", .015)
        T.box((s * .95, .74, -.5), (.40, .5, 1.5), "steel", .03)
        T.box((s * .95, .74, .65), (.40, .46, .6), "white", .03)
        for k in range(6 if not far else 0): T.box((s * 1.158, 1.92 - .0, -1.5 + k * 1.05), (.012, .05, .09), "marker", .005)
    side_guard(T, 1.0, 1.4, 1.12, .5, .85, 3, far)
    truck_rear(T, 4.10, 1.12, .84, far)
    for s in (1, -1): T.quad_uv((s * 1.150, 1.95, 1.15), (0, 0, -s), (0, 1, 0), 2.4, .57, "tank")
    T.quad_uv((.62, 1.45, 4.19), (1, 0, 0), (0, 1, 0), .34, .34, "hazard")
    T.tube([(.46, .85, 4.15), (.46, 2.75, 4.15)], .018, "alu", 5); T.tube([(.80, .85, 4.15), (.80, 2.75, 4.15)], .018, "alu", 5)
    if not far:
        for k in range(8): T.tube([(.46, 1.0 + k * .24, 4.15), (.80, 1.0 + k * .24, 4.15)], .014, "alu", 4)
    return c


# --------------------------------------------------------------------------- buses
def bus(far, city):
    L, hw, H = (10.4, 1.235, 3.02) if city else (11.9, 1.245, 3.46)
    zf, zr = -L / 2, L / 2
    b = .30 if city else .34
    belt = 1.12 if city else 1.72
    edge = hw - .10
    st = [(zf, b, belt, hw - .10, H - .22, edge - .06), (zf + .10, b, belt, hw - .015, H - .07, edge), (zf + .30, b, belt, hw, H - .01, edge)]
    n = 7
    for k in range(1, n): st.append((lerp(zf + .3, zr - .3, k / n), b, belt, hw, H, edge))
    st += [(zr - .3, b, belt, hw, H - .01, edge), (zr - .10, b, belt, hw - .015, H - .05, edge), (zr, b + .06, belt, hw - .09, H - .16, edge - .06)]
    lean = .10 if city else .30
    S = Shell(st, [.0, -.03, -.03, 0, .02, lean * .45, lean], [-.05, .02, .02, 0, 0, -.04, -.09], .12, .05, .03, .13, waist=.5)
    c = Car(far); T = c.trim
    ax = (zf + (2.35 if city else 2.55), zr - (2.75 if city else 3.05)); r = .47
    y1 = H - (.42 if city else .40)
    y0 = belt - .02 if city else belt - .06
    # glazing band
    dl = "piano"
    S.cut("side", rounded([(zf + (.42 if city else .40), y0), (zr - .45, y0), (zr - .45, y1), (zf + (.50 if city else .62), y1)], .10, 3), dl)
    nw = 6 if city else 6
    za, zb = zf + (1.75 if city else 1.35), zr - .52
    for k in range(nw):
        a, d = lerp(za, zb, k / nw), lerp(za, zb, (k + 1) / nw)
        q = [(a + .03, y0 + .05), (d - .03, y0 + .05), (d - .03, y1 - .05), (a + .03, y1 - .05)]
        S.cut("side", rounded(q, .06, 2) if not far else q, "cabin")
        if city and not far: S.line("side", [(a + .03, y1 - .32), (d - .03, y1 - .32)], "plastic", .025)
    q = [(zf + .50, y0 + (-.25 if city else -.30)), (za - .10, y0 - (.25 if city else .30)), (za - .10, y1 - .05), (zf + (.55 if city else .70), y1 - .05)]
    S.cut("side", rounded(q, .08, 2), "glass", side=1)          # driver window (right)
    # doors on the left (kerb) side
    dz0, dz1 = zf + .45, zf + (1.62 if city else 1.28)
    dq = [(dz0, b + .10), (dz1, b + .10), (dz1, y1), (dz0 + (.08 if city else .26), y1)]
    S.cut("side", rounded(dq, .05, 2), "piano", side=-1)
    if city:
        m = (dz0 + dz1) / 2
        for u, v in ((dz0 + .07, m - .03), (m + .03, dz1 - .05)): S.cut("side", rounded([(u, b + .20), (v, b + .20), (v, y1 - .06), (u + .06, y1 - .06)], .05, 2), "cabin", side=-1)
        e0 = lerp(za, zb, 2 / 6); e1 = lerp(za, zb, 3 / 6)
        S.cut("side", [(e0 + .06, b + .10), (e1 - .06, b + .10), (e1 - .06, y1), (e0 + .06, y1)], "piano", side=-1)
        m = (e0 + e1) / 2
        for u, v in ((e0 + .11, m - .02), (m + .02, e1 - .11)): S.cut("side", rounded([(u, b + .2), (v, b + .2), (v, y1 - .06), (u, y1 - .06)], .05, 2), "cabin", side=-1)
    else:
        S.cut("side", rounded([(dz0 + .10, b + .95), (dz1 - .07, b + .95), (dz1 - .07, y1 - .07), (dz0 + .30, y1 - .07)], .06, 2), "glass", side=-1)
    # windscreen, destination display
    wy0, wy1 = (1.12, H - .50) if city else (1.30, H - .66)
    S.cut("front", rounded(sym(hw - .10, wy0 - .06, hw - .13, H - .16), .12, 3), "piano", thr=.1)
    S.cut("front", rounded(sym(hw - .16, wy0, hw - .19, wy1), .10, 3), "windscreen", thr=.1)
    if city: S.cut("rear", rounded(sym(hw - .30, 1.55, hw - .32, H - .55), .08, 3), "cabin", thr=.1)
    else: S.cut("rear", rounded(sym(hw - .24, 2.05, hw - .28, H - .45), .08, 3), "privacy", thr=.1)
    # livery
    if city:
        S.cut("side", [(zf - 1, .62), (zr + 1, .62), (zr + 1, .92), (zf - 1, .92)], "green", only=("paint",)); S.cut("side", [(zf - 1, .56), (zr + 1, .56), (zr + 1, .60), (zf - 1, .60)], "green", only=("paint",))
        for v in ("front", "rear"): S.cut(v, sym(3, .62, 3, .92), "green", thr=.1, only=("paint",))
        S.cut("side", [(zf - 1, 0), (zr + 1, 0), (zr + 1, .50), (zf - 1, .50)], "grey", only=("paint",), thr=.0)
    else:
        S.cut("side", [(zf - 1, .25), (1.2, .25), (3.4, 1.70), (2.4, 1.70), (0, .98), (zf - 1, .80)], "navy", only=("paint",), thr=-.1)
        S.cut("side", [(2.0, .25), (2.7, .25), (4.9, 1.70), (4.1, 1.70)], "red", only=("paint",), thr=-.1)
        S.cut("side", [(3.1, .25), (zr + 1, .25), (zr + 1, 1.70), (5.3, 1.70)], "navy", only=("paint",), thr=-.1)
        S.cut("front", sym(3, .2, 3, .80), "navy", thr=.05, only=("paint",)); S.cut("rear", sym(3, .2, 3, 1.70), "navy", thr=.05, only=("paint",))
        if not far:
            for k in range(3): z = lerp(ax[0] + .75, ax[1] - .75, k / 3); S.line("side", [(z, 1.50), (z, .45), (lerp(ax[0] + .75, ax[1] - .75, (k + 1) / 3), .45), (lerp(ax[0] + .75, ax[1] - .75, (k + 1) / 3), 1.50), (z, 1.50)], "gap", .012)
    # lamps
    ly = .72 if city else .74
    hp = [(hw - .52, ly - .10), (hw - .06, ly - .10), (hw - .06, ly + .10), (hw - .52, ly + .12)]
    for P in (hp, mirx(hp)): S.cut("front", rounded(P, .05, 2), "housing", thr=.05)
    for x, w, m in ((hw - .42, .075, "head"), (hw - .25, .075, "head"), (hw - .13, .035, "amber")):
        P = [(x - w, ly - .075), (x + w, ly - .075), (x + w, ly + .085), (x - w, ly + .085)]
        for q in (P, mirx(P)): S.cut("front", rounded(q, .05, 2), m, thr=.05)
    S.cut("front", rounded(sym(.52, .36, .52, .44), .03, 2), "gap")
    for y, hh, m in ((.98, .11, "tail"), (1.22, .09, "amber"), (.78, .07, "clear")):
        P = [(hw - .26, y - hh), (hw - .11, y - hh), (hw - .11, y + hh), (hw - .26, y + hh)]
        for q in (P, mirx(P)): S.cut("rear", rounded(q, .03, 2), m, thr=.05)
    if not far:
        S.line("rear", [(-.80, .55), (.80, .55), (.80, 1.42), (-.80, 1.42), (-.80, .55)], "gap", .012)
        for k in range(7): S.line("rear", [(-.62, .72 + k * .06), (.62, .72 + k * .06)], "gap", .02)
    for z in ax: S.arch(z, r, r + .085, .34, seg=12 if far else 24)
    S.emit(c.paint, c.trim, far)
    T.box((0, b + .28, 0), ((hw - .36) * 2, .5, L - .5), "wellblack", .02, faces={(1, 1)})
    T.box((0, b + .05, (ax[0] + ax[1]) / 2), ((hw - .06) * 2, .05, ax[1] - ax[0] - 1.25), "wellblack", .01, faces={(1, 1)})
    c.wheels(ax, r, .27, hw - .03, "truckf", "truckr")
    # mirrors, roof units, wipers
    for s in (1, -1):
        h, _ = S.ray((s * (hw - .22), y1 - .1, zf - 3), (0, 0, 1)); z = h.z if h else zf
        x = s * (hw + .08)
        T.tube([(s * (hw - .16), y1 + .05, z + .05), (x, y1 + .06, z - .22), (x, y1 - .12, z - .26)], .022, "plastic", 6)
        T.box((x, y1 - .36, z - .26), (.20, .44, .09), "plastic", .04)
        if not far: T.box((x, y1 - .36, z - .212), (.17, .40, .006), "chrome", .002)
    if city:
        T.box((0, H + .05, .8), (1.5, .16, 2.3), "white", .06, taper=(.92, .94)); T.box((0, H + .04, -2.2), (.7, .10, .7), "white", .04)
    else:
        T.box((0, H + .06, 1.5), (1.7, .17, 2.6), "white", .06, taper=(.92, .94)); T.box((0, H + .04, -2.0), (.7, .09, .7), "white", .04)
    if not far:
        for xa, xb in ((.1, .80), (-.82, -.12)):
            A, _ = S.ray((xa, wy0 + .02, zf - 2), (0, 0, 1)); B, _ = S.ray((xb, wy0 + .10, zf - 2), (0, 0, 1))
            if A and B: T.tube([A + Vector((0, 0, -.02)), B + Vector((0, 0, -.02))], .012, "rubber", 4)
    # displays and lettering
    y = H - .33
    h, n = S.ray((0, y if city else H - .47, zf - 3), (0, 0, 1))
    T.quad_uv(h + Vector((0, 0, -.02)), (-1, 0, 0), (0, 1, .12 if city else .25), 1.35, .24, "dest_r" if city else "dest_h", "decallit")
    if city: T.quad_uv((-(hw - .02) - .0, 0, 0), (0, 0, 1), (0, 1, 0), .001, .001, "dest_r", "decallit") if False else None
    for s in (1, -1):
        yy = .77 if city else 1.36
        T.quad_uv((s * (hw + .006), yy, -.9 if city else -1.75), (0, 0, -s), (0, 1, 0), 1.5 if city else 1.9, .30 if city else .475, "bus_city" if city else "bus_side")
    for zz, sg in ((zf, -1), (zr, 1)):
        yy = .54 if sg < 0 else (.62 if city else .44)
        h, _ = S.ray((0, yy, zz + sg * 3), (0, 0, -sg))
        T.box((0, yy, h.z + sg * .012), (.46, .24, .02), "plastic", .005)
        T.quad_uv((0, yy, h.z + sg * .026), (sg, 0, 0), (0, 1, 0), .44, .22, "plate_g2")
    return c


def motorcycle(far):
    """Commuter scooter with rider."""
    c = Car(far); T = c.trim
    P = c.paint
    for z in (-.62, .60):
        g = Geo(); wh = wheel(.25, .10, "alloy", far); g.add(wh); g.add(wh, mirror=True); c.axles.append((z, .25, g))
    P.box((0, .50, .42), (.30, .30, .74), "paint", .10, taper=(.8, .92)); P.box((0, .58, -.46), (.36, .56, .12), "paint", .055, taper=(.7, .8), rot=.30)
    P.box((0, .27, -.06), (.30, .10, .60), "paint", .045); P.box((0, .98, -.42), (.30, .20, .18), "paint", .07, taper=(.7, .7)); P.box((0, .49, -.62), (.12, .05, .30), "paint", .02)
    T.box((0, .72, .36), (.26, .11, .66), "rubber", .05); T.tube([(0, .95, -.42), (0, .30, -.62)], .03, "steel", 6)
    T.tube([(-.32, 1.08, -.28), (0, 1.05, -.40), (.32, 1.08, -.28)], .018, "piano", 6)
    T.box((0, .97, -.51), (.17, .11, .05), "head", .02); T.box((0, .62, .80), (.18, .08, .04), "tail", .015)
    for s in (1, -1): T.box((s * .27, 1.24, -.34), (.11, .07, .025), "plastic", .012); T.tube([(s * .24, 1.07, -.31), (s * .27, 1.22, -.34)], .008, "plastic", 4); T.box((s * .13, .60, .79), (.05, .05, .04), "amber", .015)
    T.box((0, .91, .80), (.38, .32, .36), "white", .04); T.quad_uv((0, .43, .86), (1, 0, 0), (0, 1, .2), .20, .10, "plate_w3")
    sg = 7 if far else 14
    g = Geo(); g.lathe([(-.32, 0), (-.31, .13), (-.20, .165), (.0, .165), (.16, .19), (.26, .17), (.31, .08), (.33, 0)], "navy", seg=sg, axis="y")
    for i in range(len(g.p)): x, y, z = g.p[i]; g.p[i] = (x * 1.12, y + 1.09, z * .72 + .20 - (y * .22 if y > 0 else 0)); g.n[i] = tuple(Vector((g.n[i][0], g.n[i][1], g.n[i][2] * 1.3)).normalized())
    T.add(g)
    for s in (1, -1):
        T.tube([(s * .17, 1.34, .14), (s * .25, 1.22, .08), (s * .29, 1.06, -.02), (s * .28, 1.09, -.26)], .05, "navy", 8); T.box((s * .28, 1.09, -.29), (.07, .07, .09), "rubber", .025)
        T.tube([(s * .10, .82, .24), (s * .14, .84, -.02), (s * .15, .78, -.17), (s * .14, .56, -.17), (s * .13, .36, -.12)], .066, "plastic", 8); T.box((s * .13, .35, -.17), (.09, .07, .25), "piano", .03)
    T.lathe([(-.15, 0), (-.145, .08), (-.08, .118), (.0, .125), (.06, .112), (.105, .07), (.125, 0)], "white", (0, 1.56, .10), "y", 16 if not far else 8)
    T.lathe([(-.045, .1255), (.0, .1285), (.045, .122)], "glass", (0, 1.555, .10), "y", 8, ang=(math.pi - 1.1, math.pi + 1.1))
    T.lathe([(-.05, .06), (.05, .06)], "rubber", (0, 1.41, .12), "y", 8)
    return c


BUILD = {k: (lambda far, k=k: passenger(far, SPECS[k])) for k in SPECS}
BUILD.update(keitruck=kei_truck, box2t=box2t, wing4t=wing4t, fridge=fridge, tanker=tanker, coach=lambda f: bus(f, False), citybus=lambda f: bus(f, True), scooter=motorcycle)


# --------------------------------------------------------------------------- AO + export
rng = np.random.default_rng(7)
RAYS = 40
_u = (np.arange(RAYS) + .5) / RAYS
_ph = np.arange(RAYS) * 2.399963
_dirs = np.stack([np.sqrt(_u) * np.cos(_ph), np.sqrt(_u) * np.sin(_ph), np.sqrt(1 - _u)], 1)


def occluder(c):
    v, f = [], []
    for g, dz, dy in [(c.paint, 0, 0), (c.trim, 0, 0)] + [(a[2], a[0], a[1]) for a in c.axles]:
        b = len(v); v += [(p[0], p[1] + dy, p[2] + dz) for p in g.p]; f += [(a + b, d + b, e + b) for a, d, e in g.t if not MN[g.m[a]].startswith("decal")]
    b = len(v); v += [(-9, 0, -12), (9, 0, -12), (9, 0, 12), (-9, 0, 12)]; f += [(b, b + 2, b + 1), (b, b + 3, b + 2)]
    return BVHTree.FromPolygons(v, f)


def ao_of(g, bvh, off=(0, 0), rng_len=1.1):
    out = np.ones(len(g.p)); cache = {}
    for i, (p, n) in enumerate(zip(g.p, g.n)):
        key = (round(p[0], 3), round(p[1], 3), round(p[2], 3), round(n[0], 1), round(n[1], 1), round(n[2], 1))
        if key in cache: out[i] = cache[key]; continue
        N = Vector(n)
        if N.length < .5: continue
        if g.o[i]: out[i] = .92; continue
        N.normalize()
        t = N.cross(Vector((0, 0, 1)) if abs(N.z) < .9 else Vector((1, 0, 0))).normalized(); bt = N.cross(t)
        o = Vector((p[0], p[1] + off[1], p[2] + off[0])) + N * .012
        occ = 0
        for d in _dirs:
            h = bvh.ray_cast(o, t * d[0] + bt * d[1] + N * d[2], rng_len)
            if h[0] is not None: occ += 1 - (h[3] / rng_len) * .7
        out[i] = cache[key] = max(.08, 1 - occ / RAYS) ** .9
    return out


def pack(g, ao):
    if not g.t: return None
    P = np.array(g.p, np.float32); N = np.array(g.n, np.float32); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-6)
    m = np.array(g.m); T = np.array(g.t, np.int64); UVs = np.array(g.uv, np.float32)
    pal = np.array([[(M[k][0] >> 16) & 255, (M[k][0] >> 8) & 255, M[k][0] & 255] for k in MN], np.uint8)
    prp = np.array([[round(M[k][1] * 255), round(M[k][2] * 255), M[k][3] * 20, 255 if k.startswith("decal") else 0] for k in MN], np.uint8)
    col = np.concatenate([pal[m], np.round(np.clip(ao, 0, 1) * 255).astype(np.uint8)[:, None]], 1)
    q = np.concatenate([np.round(P * 2000), np.round(N * 60), col, prp[m], np.round(UVs * 4096)], 1).astype(np.int64)
    # drop degenerate triangles, weld identical vertices
    a, b, c_ = P[T[:, 0]], P[T[:, 1]], P[T[:, 2]]
    bad = (np.cross(b - a, c_ - a) * (N[T[:, 0]] + N[T[:, 1]] + N[T[:, 2]])).sum(1) < 0
    T[bad] = T[bad][:, ::-1]
    T = T[np.linalg.norm(np.cross(b - a, c_ - a), axis=1) > 2e-8]
    _, first, inv = np.unique(q, axis=0, return_index=True, return_inverse=True)
    inv = inv.reshape(-1); T = inv[T]
    T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]
    used = np.unique(T); re = np.full(len(first), -1); re[used] = np.arange(len(used)); T = re[T]; f = first[used]
    return dict(P=P[f], N=N[f], C=col[f], R=prp[m][f], U=UVs[f], T=T.astype(np.uint16 if len(f) < 65535 else np.uint32))


def main():
    build_atlas()
    bin_, views, accs, meshes, nodes, stats = bytearray(), [], [], [], [], {}

    def acc(arr, ct, ty, norm=False, target=34962, mm=False):
        while len(bin_) % 4: bin_.append(0)
        views.append({"buffer": 0, "byteOffset": len(bin_), "byteLength": arr.nbytes, "target": target, **({"byteStride": arr.strides[0]} if target == 34962 else {})})
        bin_.extend(arr.tobytes())
        a = {"bufferView": len(views) - 1, "componentType": ct, "count": len(arr) if ty != "SCALAR" else arr.size, "type": ty}
        if norm: a["normalized"] = True
        if mm: a["min"], a["max"] = arr[:, :3].min(0).tolist(), arr[:, :3].max(0).tolist()
        accs.append(a); return len(accs) - 1

    for cid, fn in BUILD.items():
        if ONLY and cid not in ONLY: continue
        PLATE[0] = len(cid)
        dims = None
        for lod in ("near", "far"):
            FAR[0] = lod == "far"
            c = fn(FAR[0])
            bvh = occluder(c)
            c.trim.add(c.decor)
            parts = {"paint": (c.paint, (0, 0)), "trim": (c.trim, (0, 0))}
            if lod == "far":
                ao = {k: ao_of(g, bvh, o) for k, (g, o) in parts.items()}
                for z, r, a in c.axles:
                    w = ao_of(a, bvh, (z, r)); c.trim.add(a, dy=r, dz=z); ao["trim"] = np.concatenate([ao["trim"], w])
            else:
                ao = {k: ao_of(g, bvh, o) for k, (g, o) in parts.items()}
                for i, (z, r, a) in enumerate(c.axles):
                    parts[f"axle{i}"] = (a, (z, r)); w = ao_of(a, bvh, (z, r))
                    P = np.array(a.p); rr = np.hypot(P[:, 1], P[:, 2]); keys = np.round(np.stack([np.abs(P[:, 0]) * 60, rr * 60], 1))
                    _, inv = np.unique(keys, axis=0, return_inverse=True); inv = inv.reshape(-1)
                    ao[f"axle{i}"] = (np.bincount(inv, w) / np.bincount(inv))[inv]
            tri = 0
            allp = np.concatenate([np.array(g.p) for g, _ in parts.values() if g.p and _ == (0, 0)])
            if lod == "near": dims = [round(float(x), 2) for x in (allp.max(0) - allp.min(0))]
            for k, (g, (z, r)) in parts.items():
                d = pack(g, ao[k])
                if d is None: continue
                tri += len(d["T"])
                pos = np.concatenate([np.round(d["P"] * 2048).astype(np.int16)], 1)
                pos = np.concatenate([pos, np.zeros((len(pos), 1), np.int16)], 1)
                nor = np.concatenate([np.round(d["N"] * 127).astype(np.int8), np.zeros((len(pos), 1), np.int8)], 1)
                at = {"POSITION": acc(pos, 5122, "VEC3", mm=True), "NORMAL": acc(nor, 5120, "VEC3", True), "_COL": acc(d["C"], 5121, "VEC4", True)}
                if k != "paint": at["_PRP"] = acc(d["R"], 5121, "VEC4", True); at["TEXCOORD_0"] = acc(np.round(d["U"] * 65535).astype(np.uint16), 5123, "VEC2", True)
                meshes.append({"primitives": [{"attributes": at, "indices": acc(d["T"].reshape(-1), 5123 if d["T"].dtype == np.uint16 else 5125, "SCALAR", target=34963)}]})
                nodes.append({"name": f"{cid}:{lod}:{k}", "extras": {"name": f"{cid}:{lod}:{k}"}, "mesh": len(meshes) - 1, "translation": [0, r, z], "scale": [1 / 2048] * 3})
            stats.setdefault(cid, {})[lod] = tri
            if lod == "near": stats[cid]["dims"] = dims
        print(cid, stats[cid], flush=True)
    while len(bin_) % 4: bin_.append(0)
    js = json.dumps({"asset": {"version": "2.0", "generator": "tools/build_traffic.py"}, "extensionsUsed": ["KHR_mesh_quantization"], "extensionsRequired": ["KHR_mesh_quantization"], "scene": 0,
                     "scenes": [{"nodes": list(range(len(nodes)))}], "nodes": nodes, "meshes": meshes, "accessors": accs, "bufferViews": views, "buffers": [{"byteLength": len(bin_)}]}, separators=(",", ":")).encode()
    js += b" " * (-len(js) % 4)
    with open(os.path.join(OUT, "traffic_raw.glb"), "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, 28 + len(js) + len(bin_))); f.write(struct.pack("<II", len(js), 0x4E4F534A) + js); f.write(struct.pack("<II", len(bin_), 0x004E4942) + bytes(bin_))
    json.dump(stats, open(os.path.join(OUT, "stats.json"), "w"), indent=1)
    print("total", len(bin_) // 1024, "KB")


main()
