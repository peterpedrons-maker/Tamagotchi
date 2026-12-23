"""Builds public/models/driver/driver.glb and driver.webp, driver_n.webp: the truck driver.

Source: avatar Male_Adult_10 of the Microsoft Rocketbox library (MIT licence),
https://github.com/microsoft/Microsoft-Rocketbox, folder Assets/Avatars/Adults/Male_Adult_10.
The rig is posed on the seat, both hands closed round the steering wheel, then baked.
Coordinates are the game's canonical cab (src/game/truck.ts): metres, y up, nose at -z.

  python -I tools/build_driver.py AVATAR_FOLDER OUT_FOLDER      (pip install bpy numpy pillow)
"""
import math, os, sys
import bpy
import numpy as np
from mathutils import Matrix, Quaternion, Vector
from PIL import Image

SRC, OUT = sys.argv[-2:]
os.makedirs(OUT, exist_ok=True)

# seat and wheel, in game coordinates: keep in step with truck.ts
HIP = (0.55, 2.215, -3.94)
WHEEL = (0.55, 2.6, -4.37)
RADIUS = 0.235
TILT = 0.95

# game (x, y, z) <-> Blender (-x, z, y); the figure faces -y in Blender
def B(p): return Vector((-p[0], p[2], p[1]))

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=os.path.join(SRC, "Export", "Male_Adult_10.fbx"))
arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
mesh = next(o for o in bpy.data.objects if o.type == "MESH")
if arm.animation_data: arm.animation_data_clear()
pb = {b.name.replace("Bip01 ", ""): b for b in arm.pose.bones}

def upd(): bpy.context.view_layer.update()
def head(n): return arm.matrix_world @ pb[n].head

def turn(n, q):
    """Rotates a bone (and its children) by a world-space quaternion about its own joint."""
    upd()
    h = head(n)
    w = arm.matrix_world @ pb[n].matrix
    w = Matrix.Translation(h) @ q.to_matrix().to_4x4() @ Matrix.Translation(-h) @ w
    pb[n].matrix = arm.matrix_world.inverted() @ w
    upd()

def aim(n, child, d):
    upd()
    turn(n, (head(child) - head(n)).rotation_difference(Vector(d)))

X = Vector((1, 0, 0))
rot = lambda deg, ax=X: Quaternion(ax, math.radians(deg))

# whole figure onto the seat
upd()
arm.matrix_world = Matrix.Translation(B(HIP) - head("Pelvis")) @ arm.matrix_world
upd()
# the back leans on the seat, the upper back comes forward again, eyes on the road
for n, a in (("Spine", -7), ("Spine1", 5), ("Spine2", 7), ("Neck", 4), ("Head", -5)):
    turn(n, rot(a))
# legs: thighs forward and a little apart, right foot on the pedal
for s, k in (("L", 1), ("R", -1)):
    aim(f"{s} Thigh", f"{s} Calf", (k * 0.2, -1, 0.1))
    aim(f"{s} Calf", f"{s} Foot", (k * 0.04, -0.42 if s == "R" else -0.2, -1))
    turn(f"{s} Foot", rot(-28 if s == "R" else -10))

# steering wheel basis (Blender space): u across, v up the rim, n towards the driver
c = B(WHEEL)
v = B((0, math.cos(TILT), -math.sin(TILT)))
n = B((0, math.sin(TILT), math.cos(TILT)))

for s, k, ang in (("L", 1, 14), ("R", -1, 20)):
    u = Vector((k, 0, 0))  # outward for this hand
    a = math.radians(ang)
    out = (u * math.cos(a) + v * math.sin(a)).normalized()
    tan = (v * math.cos(a) - u * math.sin(a)).normalized()
    rim = c + out * RADIUS
    # the hand comes from behind the rim, fingers going over it and closing inwards
    f = (-n * 0.8 - out * 0.35 + tan * 0.35).normalized()
    t = (tan - f * tan.dot(f)).normalized()
    wrist = rim + out * 0.030 + n * 0.012 - f * 0.088
    # two-bone reach
    sh = head(f"{s} UpperArm")
    l1 = (head(f"{s} Forearm") - sh).length
    l2 = (head(f"{s} Hand") - head(f"{s} Forearm")).length
    d = wrist - sh
    L = min(d.length, (l1 + l2) * 0.995)
    print(s, "reach", round(d.length, 3), "of", round(l1 + l2, 3))
    dn = d.normalized()
    pole = Vector((k * 0.55, 0.15, -1))
    pole = (pole - dn * pole.dot(dn)).normalized()
    ca = (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L)
    el = sh + dn * l1 * ca + pole * l1 * math.sqrt(max(0, 1 - ca * ca))
    aim(f"{s} UpperArm", f"{s} Forearm", el - sh)
    aim(f"{s} Forearm", f"{s} Hand", wrist - head(f"{s} Forearm"))
    # hand frame: finger direction, thumb side, palm normal
    def frame(fd, td):
        fd = fd.normalized(); td = (td - fd * td.dot(fd)).normalized(); return Matrix((fd, td, fd.cross(td))).transposed()
    H = head(f"{s} Hand")
    F0 = frame(head(f"{s} Finger2") - H, head(f"{s} Finger1") - head(f"{s} Finger4"))
    turn(f"{s} Hand", (frame(f, t) @ F0.transposed()).to_quaternion())
    # curl: about the thumb-side axis, towards the palm (which faces the hub)
    palm = -out
    axis = f.cross(palm).normalized()
    for i, amt in ((1, (34, 62, 40)), (2, (40, 66, 42)), (3, (44, 68, 44)), (4, (48, 68, 44))):
        for j, deg in enumerate(amt):
            turn(f"{s} Finger{i}{j if j else ''}", rot(deg, axis))
    # thumb along the rim
    aim(f"{s} Finger0", f"{s} Finger01", (-n * 0.35 - out * 0.35 + tan * 0.9))
    aim(f"{s} Finger01", f"{s} Finger02", (-n * 0.35 - out * 0.15 + tan * 0.9))

# bake the pose
upd()
dg = bpy.context.evaluated_depsgraph_get()
ev = mesh.evaluated_get(dg)
me = ev.to_mesh()
mw = np.array(ev.matrix_world)
nl = len(me.loops)
P = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("co", P); P = P.reshape(-1, 3)
P = P @ mw[:3, :3].T + mw[:3, 3]
N = np.empty(nl * 3); me.corner_normals.foreach_get("vector", N); N = N.reshape(-1, 3) @ np.linalg.inv(mw[:3, :3])
N /= np.linalg.norm(N, axis=1, keepdims=True)
UV = np.empty(nl * 2); me.uv_layers[0].data.foreach_get("uv", UV); UV = UV.reshape(-1, 2)
me.calc_loop_triangles()
T = np.empty(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get("loops", T)
M = np.empty(len(me.loop_triangles), int); me.loop_triangles.foreach_get("material_index", M); M = np.repeat(M, 3)
VI = np.empty(nl, int); me.loops.foreach_get("vertex_index", VI)
names = [m.name for m in mesh.data.materials]
print(names, "uv", UV.min(0), UV.max(0))
G = lambda a: np.stack([-a[:, 0], a[:, 2], a[:, 1]], 1)
pos, nor, uv = G(P)[VI[T]], G(N)[T], UV[T] % 1.0000001
# atlas: head top left, body top right, cut-out hair bottom left (each half of the sheet)
cell = {"head": (0, 0), "body": (1, 0), "opacity": (0, 1)}
off = np.array([cell[names[m].split("_")[1]] for m in M], float)
uv = np.stack([(uv[:, 0] * 0.996 + 0.002 + off[:, 0]) / 2, (1 - uv[:, 1]) * 0.996 / 2 + 0.001 + off[:, 1] / 2], 1)
full = np.round(np.concatenate([pos, nor, uv], 1), 5).astype(np.float32)
uniq, ix = np.unique(full, axis=0, return_inverse=True)
print("vertices", len(uniq), "triangles", len(ix) // 3, "min", pos.min(0), "max", pos.max(0))

import json, struct
ix = ix.reshape(-1).astype(np.uint16)
blobs = [ix.tobytes(), uniq[:, :3].tobytes(), uniq[:, 3:6].tobytes(), uniq[:, 6:].tobytes()]
views, data = [], b""
for i, b in enumerate(blobs):
    b += b"\0" * (-len(b) % 4)
    views.append({"buffer": 0, "byteOffset": len(data), "byteLength": len(b), "target": 34963 if i == 0 else 34962})
    data += b
nv = len(uniq)
js = {"asset": {"version": "2.0", "generator": "tools/build_driver.py"}, "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"mesh": 0, "name": "driver"}],
      "meshes": [{"primitives": [{"attributes": {"POSITION": 1, "NORMAL": 2, "TEXCOORD_0": 3}, "indices": 0}]}],
      "accessors": [{"bufferView": 0, "componentType": 5123, "count": len(ix), "type": "SCALAR"},
                    {"bufferView": 1, "componentType": 5126, "count": nv, "type": "VEC3", "min": uniq[:, :3].min(0).tolist(), "max": uniq[:, :3].max(0).tolist()},
                    {"bufferView": 2, "componentType": 5126, "count": nv, "type": "VEC3"},
                    {"bufferView": 3, "componentType": 5126, "count": nv, "type": "VEC2"}],
      "bufferViews": views, "buffers": [{"byteLength": len(data)}]}
j = json.dumps(js, separators=(",", ":")).encode(); j += b" " * (-len(j) % 4)
with open(os.path.join(OUT, "driver.glb"), "wb") as fh:
    fh.write(struct.pack("<III", 0x46546C67, 2, 28 + len(j) + len(data)) + struct.pack("<II", len(j), 0x4E4F534A) + j + struct.pack("<II", len(data), 0x004E4942) + data)

C = 512
tex = lambda n: Image.open(os.path.join(SRC, "Textures", f"m024_{n}.tga"))
col = Image.new("RGBA", (C * 2, C * 2), (40, 30, 26, 0))
nrm = Image.new("RGB", (C * 2, C * 2), (128, 128, 255))
for part, (x, y) in cell.items():
    im = tex(f"{part}_color").convert("RGBA").resize((C, C), Image.LANCZOS)
    if part != "opacity":
        im.putalpha(255)
        nrm.paste(tex(f"{part}_normal").convert("RGB").resize((C, C), Image.LANCZOS), (x * C, y * C))
    col.paste(im, (x * C, y * C))
col.save(os.path.join(OUT, "driver.webp"), quality=88, method=6)
nrm.save(os.path.join(OUT, "driver_n.webp"), quality=86, method=6)
