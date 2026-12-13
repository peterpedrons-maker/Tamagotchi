"""Bake a textured (Kenney colormap) GLB into a compact vertex-coloured GLB.
usage: python3 -I bake_glb.py <in.glb> <out.glb> [--keep-uv]
Samples the base-colour texture at each vertex UV (Kenney kits use flat swatches)."""
import json, struct, sys, os
import numpy as np
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
keep_uv = '--keep-uv' in sys.argv
b = open(src, 'rb').read()
l = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20 + l])
binoff = 20 + l + 8
binb = b[binoff:]
CT = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}

def acc(i):
    a = j['accessors'][i]
    bv = j['bufferViews'][a['bufferView']]
    n = NC[a['type']]
    off = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    stride = bv.get('byteStride')
    dt = np.dtype(CT[a['componentType']])
    if stride and stride != dt.itemsize * n:
        raw = np.frombuffer(binb, np.uint8, stride * a['count'], off).reshape(a['count'], stride)
        r = raw[:, :dt.itemsize * n].copy().view(dt).reshape(a['count'], n)
    else:
        r = np.frombuffer(binb, dt, a['count'] * n, off).reshape(a['count'], n)
    if a.get('normalized'):
        r = r.astype(np.float32) / np.iinfo(dt).max
    return r.astype(np.float32) if n > 1 else r.reshape(-1)

texcache = {}
def texture(mat_idx):
    m = j['materials'][mat_idx]
    pbr = m.get('pbrMetallicRoughness', {})
    fac = np.array(pbr.get('baseColorFactor', [1, 1, 1, 1])[:3], np.float32)
    t = pbr.get('baseColorTexture')
    if t is None:
        return None, fac
    img = j['images'][j['textures'][t['index']]['source']]
    path = os.path.join(os.path.dirname(src), img['uri'])
    if path not in texcache:
        texcache[path] = np.asarray(Image.open(path).convert('RGB'), np.float32) / 255
    return texcache[path], fac

def node_matrix(n):
    if 'matrix' in n:
        return np.array(n['matrix'], np.float32).reshape(4, 4).T
    M = np.eye(4, dtype=np.float32)
    if 'scale' in n:
        M = np.diag(list(n['scale']) + [1]).astype(np.float32) @ M
    if 'rotation' in n:
        x, y, z, w = n['rotation']
        R = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                      [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                      [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]], np.float32)
        R4 = np.eye(4, dtype=np.float32); R4[:3, :3] = R
        M = R4 @ M
    if 'translation' in n:
        T = np.eye(4, dtype=np.float32); T[:3, 3] = n['translation']
        M = T @ M
    return M

P_all, C_all, U_all, I_all = [], [], [], []
def visit(ni, parent):
    n = j['nodes'][ni]
    M = parent @ node_matrix(n)
    if 'mesh' in n:
        for p in j['meshes'][n['mesh']]['primitives']:
            P = acc(p['attributes']['POSITION'])
            P = (np.c_[P, np.ones(len(P))] @ M.T)[:, :3]
            I = acc(p['indices']).astype(np.uint32) if 'indices' in p else np.arange(len(P), dtype=np.uint32)
            tex, fac = texture(p['material']) if 'material' in p else (None, np.ones(3, np.float32))
            if tex is not None and 'TEXCOORD_0' in p['attributes']:
                UV = acc(p['attributes']['TEXCOORD_0'])
                h, w = tex.shape[:2]
                u = np.mod(UV[:, 0], 1.0); v = np.mod(UV[:, 1], 1.0)
                x = np.clip((u * w).astype(int), 0, w - 1); y = np.clip((v * h).astype(int), 0, h - 1)
                C = tex[y, x] * fac
            else:
                UV = np.zeros((len(P), 2), np.float32)
                C = np.tile(fac, (len(P), 1))
            base = sum(len(a) for a in P_all)
            P_all.append(P.astype(np.float32)); C_all.append(C.astype(np.float32)); U_all.append(UV.astype(np.float32))
            I_all.append(I + base)
    for c in n.get('children', []):
        visit(c, M)

for ni in j['scenes'][j.get('scene', 0)]['nodes']:
    visit(ni, np.eye(4, dtype=np.float32))
P = np.concatenate(P_all); C = np.concatenate(C_all); U = np.concatenate(U_all); I = np.concatenate(I_all)
C8 = np.clip(np.round(C * 255), 0, 255).astype(np.uint8)
C8 = np.c_[C8, np.full(len(C8), 255, np.uint8)]  # VEC4 for 4-byte alignment
idx = I.astype(np.uint16 if len(P) < 65536 else np.uint32)

chunks = [P.tobytes(), C8.tobytes()] + ([U.tobytes()] if keep_uv else []) + [idx.tobytes()]
views, accs, off, blob = [], [], 0, b''
for data in chunks:
    pad = (-len(blob)) % 4
    blob += b'\0' * pad
    views.append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': len(data)})
    blob += data
accs.append({'bufferView': 0, 'componentType': 5126, 'count': len(P), 'type': 'VEC3', 'min': P.min(0).tolist(), 'max': P.max(0).tolist()})
accs.append({'bufferView': 1, 'componentType': 5121, 'normalized': True, 'count': len(P), 'type': 'VEC4'})
attrs = {'POSITION': 0, 'COLOR_0': 1}
if keep_uv:
    accs.append({'bufferView': 2, 'componentType': 5126, 'count': len(P), 'type': 'VEC2'}); attrs['TEXCOORD_0'] = 2
accs.append({'bufferView': len(views) - 1, 'componentType': 5123 if idx.dtype == np.uint16 else 5125, 'count': len(idx), 'type': 'SCALAR'})
gj = {'asset': {'version': '2.0', 'generator': 'bake_glb.py'}, 'scene': 0, 'scenes': [{'nodes': [0]}],
      'nodes': [{'mesh': 0, 'name': os.path.splitext(os.path.basename(dst))[0]}],
      'meshes': [{'primitives': [{'attributes': attrs, 'indices': len(accs) - 1}]}],
      'buffers': [{'byteLength': len(blob)}], 'bufferViews': views, 'accessors': accs}
js = json.dumps(gj, separators=(',', ':')).encode()
js += b' ' * ((-len(js)) % 4)
blob += b'\0' * ((-len(blob)) % 4)
out = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(blob)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(blob)) + b'BIN\0' + blob
open(dst, 'wb').write(out)
sz = P.max(0) - P.min(0)
print(f"{os.path.basename(dst):32s} tris {len(I)//3:5d} size {sz[0]:.2f}x{sz[1]:.2f}x{sz[2]:.2f} {len(out)//1024}KB")
