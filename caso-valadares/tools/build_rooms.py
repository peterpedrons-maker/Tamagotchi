"""Writes src/gen/room_<name>.js. python3 build_rooms.py [names]"""
import sys, time, traceback, warnings; warnings.filterwarnings('ignore')
import numpy as np
from multiprocessing import Pool
from build_people import Pack
from kit import MATS
import rooms, wing, office, hotel, wake, room7, sereno, leta, ward, clinic, chapel, gallery, train, cabins, cargo, tail, passages, school, items
rooms.ROOMS['itens'] = items.itens; OUTDOORS = ('fachada', 'praca', 'varanda', 'plataforma', 'patio')
def one(name):
    try:
        t = time.time(); R = rooms.ROOMS[name](); V, N, ao, warm, cool, _ = R.bake(rays=16 if name in OUTDOORS else 24, soft=3 if name in OUTDOORS else 6); lo, hi = V.min(0) - .01, V.max(0) + .01; P = Pack(); k = 0; groups = {}
        for p in R.parts: n = len(p['m'].v); groups.setdefault(p['node'] or '', []).append((p, k)); k += n
        G = {}; enc = lambda x: np.round(255 * np.sqrt(np.clip(x / 2.0, 0, 1)))
        for g, ps in groups.items():
            ii = np.concatenate([np.arange(k0, k0 + len(p['m'].v)) for p, k0 in ps]); F = []; o = 0
            for p, _k in ps: F.append(p['m'].f + o); o += len(p['m'].v)
            F = np.concatenate(F); big = o > 65535; tone = np.concatenate([p['tone'] for p, _ in ps]); mat = np.concatenate([np.full(len(p['m'].v), p['mat']) for p, _ in ps]); oid = np.concatenate([np.full(len(p['m'].v), p['id']) for p, _ in ps]); uv = np.concatenate([p['m'].uv if p['m'].uv is not None else np.zeros((len(p['m'].v), 2)) for p, _ in ps])
            G[g] = dict(n=o, t=len(F), big=big, pos=P.push(np.round((V[ii] - lo) / (hi - lo) * 65535).astype('<u2')), nor=P.push(np.c_[np.round(N[ii] * 127), 0 * ii].astype('i1')), att=P.push(np.c_[np.round(tone.clip(0, 7.9) * 32).clip(0, 255), mat, np.round(ao[ii] * 255), oid].astype('u1')), lit=P.push(np.c_[enc(warm[ii]), enc(cool[ii]), 0 * ii, 0 * ii].astype('u1')), uv=P.push(np.round(uv.clip(0, 1) * 65535).astype('<u2')), idx=P.push(F.astype('<u4' if big else '<u2').ravel())); 
            if g: G[g]['pivot'] = [round(x, 4) for x in R.nodes[g]]
        r3 = lambda o: [r3(x) for x in o] if isinstance(o, (list, tuple)) else round(float(x), 3) if isinstance(o, (int, float, np.floating)) and (x := o) is not None and not isinstance(o, bool) else o
        meta = dict(name=name, size=[R.w, R.d, R.h], solids=r3(R.solids), mats=MATS, lo=lo.round(5).tolist(), hi=hi.round(5).tolist(), groups=G, doors=[{k: r3(v) for k, v in d.items()} for d in R.doors], **({'marks': R.marks, 'sheets': R.sheets} if name == 'itens' else {}), spots={i: {k: r3(v) for k, v in s.items()} for i, s in R.spots.items()}, people=[{k: r3(v) for k, v in d.items()} for d in R.people], lights=[{k: r3(v) for k, v in l.items()} for l in R.lights], **({'yard': dict(R.yard, roofs=R.yard['roofs'])} if getattr(R, 'yard', None) else {}))
        mb = P.write('room_' + name, meta); print(name, 'verts', len(V), 'MB', round(mb, 2), 'warm p50/p95', np.percentile(warm, [50, 95]).round(2), 'cool', np.percentile(cool, [50, 95]).round(2), round(time.time() - t, 1), 's', flush=True)
    except Exception: print(name); traceback.print_exc()
if __name__ == '__main__':
    order = ['fachada', 'jardim', 'salao', 'hall', 'biblioteca', 'jantar', 'quarto', 'cozinha', 'banheiro', 'corredor', 'adega', 'lavabo', 'escritorio', 'praca', 'recepcao', 'velorio', 'cozinhah', 'cartorio', 'quartoleta', 'capela', 'portaria', 'enfermaria', 'raiosx', 'farmacia', 'diretoria', 'capelas', 'varanda', 'rouparia', 'restaurante', 'carro', 'cabine9', 'cabine4', 'cabine5', 'copa', 'bagagem', 'varandat', 'plataforma', 'itens', 'cela', 'patio', 'sala', 'musica', 'corredore', 'dormitorioe']
    with Pool(4) as p: p.map(one, sys.argv[1:] or order, chunksize=1)
