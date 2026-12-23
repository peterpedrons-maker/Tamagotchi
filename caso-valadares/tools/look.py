"""Grey previews: python3 look.py OUT name name ..."""
import sys, time, traceback, warnings; warnings.filterwarnings('ignore')
import numpy as np, body, preview, people, drape
from outfit import Tailor
from multiprocessing import Pool
G={'skin':.95,'hair':.4,'sweater':.8,'trousers':.4,'coat':.55,'trim':.62,'satin':.5,'scarf':.9,'leather':.35,'sole':.5,'lace':.9,'metal':1,'button':1,'ink':.1,'lash':.1,'brow':.15,'whisker':.35,'shirt':1,'vest':.7,'dress':.6,'skirt':.6,'glove':1,'felt':.5,'tie':.3,'fur':.9,'mouth':.2}
def one(a):
    out,n=a
    try:
        t=time.time(); k,f=people.CAST[n]; B=body.build(k['spec']); T=Tailor(B,k['spec']); f(T); I=drape.drape(T,n.startswith('iris')); g=drape.hide(T, n.startswith('iris')); print(n,I,'hidden',g); M=[(p.v,p.f,G[p.mat]) for p in T.parts]; H=B.v[B.faces[0]] ; h=B.head[B.idx['head']]; top=max(p.v[:,1].max() for p in T.parts)
        s=preview.shot; preview.sheet([s(M,[0,.9,3],[0,.88,0],1.95),s(M,[2.5,1.2,1.6],[0,.88,0],1.95),s(M,[-1,.9,-3],[0,.88,0],1.95),s(M,[.35,h[1]+.12,2],[0,h[1]-.02,.05],.52),s(M,[-.5,h[1]+.12,-2],[0,h[1]-.02,.05],.52),s(M,[2,h[1]+.12,.5],[0,h[1]-.02,.05],.52)],f'{out}/{n}.png'); print(n,round(time.time()-t,1),'s verts',sum(len(p.v) for p in T.parts),'bones',len(T.bones),'top',round(top,2),flush=True)
    except Exception: print(n); traceback.print_exc()
if __name__=='__main__':
    with Pool(4) as p: p.map(one,[(sys.argv[1],n) for n in (sys.argv[2:] or people.CAST)],chunksize=1)
