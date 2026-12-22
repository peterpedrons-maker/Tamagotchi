"""Quick grey-shaded ray-cast preview used while tuning the meshes."""
import numpy as np, trimesh
from PIL import Image
def shot(meshes, eye, at, h, size=(420, 640)):
    """meshes: list of (verts, tris, grey). Orthographic, h = view height in metres."""
    V, F, C = [], [], []; o = 0
    for v, f, g in meshes: V.append(v); F.append(np.asarray(f) + o); C += [g] * len(f); o += len(v)
    m = trimesh.Trimesh(np.concatenate(V), np.concatenate(F), process=False); C = np.array(C)
    eye, at = np.array(eye, float), np.array(at, float); d = at - eye; d /= np.linalg.norm(d); r = np.cross(d, [0, 1, 0]); r /= np.linalg.norm(r); u = np.cross(r, d)
    W, H = size; w = h * W / H; X, Y = np.meshgrid(np.linspace(-w / 2, w / 2, W), np.linspace(h / 2, -h / 2, H))
    o = eye + X[..., None] * r + Y[..., None] * u; o = o.reshape(-1, 3); D = np.tile(d, (len(o), 1))
    tri = m.ray.intersects_first(o, D); img = np.full(len(o), .12); hit = tri >= 0
    n = m.face_normals[tri[hit]]; n = n * np.sign(-(n @ d))[:, None]; l = np.array([-.4, .7, .6]); l = l[0] * r + l[1] * u - l[2] * d; l /= np.linalg.norm(l)
    img[hit] = C[tri[hit]] * (.25 + .75 * np.clip(n @ l, 0, 1))
    return Image.fromarray((np.clip(img, 0, 1) * 255).astype('uint8').reshape(H, W))
def sheet(imgs, path):
    s = Image.new('L', (sum(i.width for i in imgs), max(i.height for i in imgs))); x = 0
    for i in imgs: s.paste(i, (x, 0)); x += i.width
    s.save(path)
