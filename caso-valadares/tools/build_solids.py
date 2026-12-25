"""Writes src/gen/solids.js: the outline of everything she can bump into, room by room. python3 build_solids.py
Run it after changing a set (seconds; the light does not have to be baked again)."""
import warnings; warnings.filterwarnings('ignore')
from multiprocessing import Pool
from build_people import Pack
import rooms, wing, office, hotel, wake, room7, sereno, leta, ward, clinic, chapel, gallery, train, cabins, cargo, tail, passages, school
NAMES = ['salao', 'jardim', 'hall', 'biblioteca', 'quarto', 'cozinha', 'jantar', 'lavabo', 'corredor', 'banheiro', 'adega', 'fachada', 'escritorio', 'praca', 'recepcao', 'velorio', 'quarto7', 'cozinhah', 'cartorio', 'quartoleta', 'capela', 'portaria', 'enfermaria', 'raiosx', 'farmacia', 'diretoria', 'capelas', 'varanda', 'rouparia', 'restaurante', 'carro', 'cabine9', 'cabine4', 'cabine5', 'copa', 'bagagem', 'varandat', 'plataforma', 'sala', 'musica', 'corredore', 'dormitorioe']
def one(name): return name, *rooms.ROOMS[name]().outline()
if __name__ == '__main__':
    P = Pack(); meta = {}
    with Pool(4) as p:
        for name, m, d, k in p.imap(one, NAMES): meta[name] = dict(m, d=P.push(d), k=P.push(k)); print(name, m['w'], m['h'], 'open m2', round(float((d > 20).sum()) * m['cell'] ** 2, 1), flush=True)
    print('MB', round(P.write('solids', meta), 2))
