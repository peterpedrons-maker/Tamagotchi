"""Cuts the sound effects out of CC0 recordings (OpenGameArt) and packs them, with the little musical stings of score.py, into one mp3 sheet.
usage: python3 sounds.py <folder with the recordings, one sub-folder per pack>   (packs and authors: README)
A click opens the sheet: the game finds it to know how much silence the mp3 decoder put in front."""
import glob, json, os, subprocess, sys, tempfile, numpy as np, soundfile as sf
from scipy import signal
import score
SRC, SR, HERE = sys.argv[1], 44100, os.path.dirname(os.path.abspath(__file__))
def read(n):
    p, f = n.split('/'); F = sorted(glob.glob(f'{SRC}/{p}/x/**/{f}.*', recursive=True)); assert F, n
    r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', F[0], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; return np.frombuffer(r, 'f4').astype(float).copy()
def filt(x, lo=50, hi=12000): return signal.sosfilt(signal.butter(2, [lo, min(hi, 20000)], 'band', fs=SR, output='sos'), x)
def cut(x, a=None, b=None, lo=50, hi=12000, rate=1., level=-20, fade=.05, thr=.03):
    x = filt(x, lo, hi); e = np.abs(x); on = np.where(e > e.max() * thr)[0]; i = int(a * SR) if a is not None else max(0, on[0] - 120); j = int(b * SR) if b is not None else min(len(x), on[-1] + int(.04 * SR)); x = x[i:j]
    if rate != 1: x = np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x)
    n = min(len(x) // 3, int(fade * SR)); x[-n:] *= np.linspace(1, 0, n) ** 1.5; k = min(60, len(x)); x[:k] *= np.linspace(0, 1, k)
    w = int(.05 * SR); loud = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, 'same').max()); x = x * 10 ** (level / 20) / (loud + 1e-9) * 1.8; return np.tanh(x * 1.1) / 1.1
def mix(*L):
    n = max(int(t * SR) + len(x) for t, x, _ in L); y = np.zeros(n)
    for t, x, g in L: i = int(t * SR); y[i:i + len(x)] += x * g
    return y
K, M, W2, A, V, F, B = '50-rpg-sound-effects/', '100-cc0-metal-and-wood-sfx/', '100-cc0-sfx-2/', '100-cc0-sfx/', 'various-sound-effects/', 'fantozzis-footsteps-grasssand-stone/', '10-book-page-flips/'
c = lambda n, **k: cut(read(n), **k)
def brush(seed):
    """Soft bristles: three strokes of high noise."""
    g = np.random.default_rng(seed); n = int(.34 * SR); t = np.arange(n) / SR; x = filt(g.normal(0, 1, n), 2600, 9500) * np.sin(np.pi * np.clip(t / .32, 0, 1)) ** 1.4 * (1 + .5 * np.sin(t * 95 + seed)); return cut(x, level=-29, thr=.001)
def stitch():
    """Thread pulled through cloth four times, a little tighter each time."""
    p = c(K + 'handleSmallLeather2', level=-22); z = c(K + 'clothBelt2', a=.05, b=.34, level=-26, lo=500); return mix(*[(i * .17, np.interp(np.arange(0, len(q) - 1, 1 + i * .07), np.arange(len(q)), q), g) for i in range(4) for q, g in ((p, 1.), (z, .8))])
def main():
    O = {}; S = lambda k, *L: O.__setitem__(k, list(L))
    S('toque', c(K + 'handleSmallLeather', level=-22, lo=200), c(K + 'bookOpen', level=-23, lo=200)); S('botao', c(A + 'switch_01', level=-24, hi=6000), c(A + 'switch_02', level=-24, hi=6000))
    S('passo', *[c(K + f'footstep0{i}', level=-23, hi=3200) for i in (0, 1, 2, 3, 7, 8)]); S('pedra', *[c(F + f'Fantozzi-Stone{q}', level=-24, hi=5000) for q in ('L1', 'L2', 'L3', 'R1', 'R2', 'R3')]); S('terra', *[c(F + f'Fantozzi-Sand{q}', level=-20, hi=7000) for q in ('L1', 'L2', 'L3', 'R1', 'R2', 'R3')])
    S('porta', mix((0, c(A + 'door_open', level=-22), 1), (.16, c(V + 'door_creak_open', a=.1, b=1.0, level=-27), 1), (.95, c(K + 'doorClose_4', level=-20), 1))); S('portasai', mix((0, c(K + 'doorOpen_1', level=-22), 1), (.55, c(K + 'doorClose_4', level=-21), 1)))
    S('abrecasaco', mix((0, c(K + 'cloth1', level=-19), 1), (.18, c(K + 'clothBelt2', level=-24), .8), (.30, c(K + 'cloth3', level=-20), 1))); S('fechacasaco', mix((0, c(K + 'cloth2', level=-19), 1), (.16, c(K + 'cloth4', level=-22), 1)))
    S('bolso', mix((0, c(K + 'cloth4', level=-20), 1), (.05, c(K + 'handleSmallLeather', level=-22), .7)), mix((0, c(K + 'cloth2', level=-20, rate=1.12), 1), (.08, c(K + 'handleSmallLeather2', level=-23), .7)))
    S('agulha', c(K + 'metalClick', level=-27, lo=900)); S('costura', stitch()); S('solta', c(K + 'beltHandle1', level=-26, lo=500))
    S('papel', c(A + 'paper_01', level=-22), c(A + 'paper_02', level=-22), c(K + 'bookFlip2', level=-22)); S('vira', c(B + 'book_flip.5', level=-22), c(B + 'book_flip.6', level=-22), c(B + 'book_flip.8', level=-22)); S('livro', c(K + 'bookPlace1', level=-21)); S('mapa', c('opening-and-closing-a-map-sounds/snd_use_map', b=.95, level=-21)); S('jornal', c('opening-and-closing-a-map-sounds/snd_close_map', level=-20)); S('lapis', c('pencil-sounds/pencil_write', a=0, b=.62, level=-26))
    S('range', c(K + 'creak1', level=-24), c(K + 'creak3', level=-24), c(M + 'wood_squeak_01', level=-27), c(M + 'wood_squeak_02', level=-27)); S('arrasta', c(V + 'grind_stone', a=.05, b=.55, level=-28, rate=.9, hi=2600), c(V + 'grind_stone', a=.6, b=1.1, level=-28, rate=.9, hi=2600)); S('bate', c(M + 'wood_misc_08', level=-21), c(M + 'wood_close_02', level=-21))
    S('gaveta', c(V + 'drawer_open', level=-21, hi=6000)); S('vidro', c(A + 'glass_02', level=-25, hi=7000)); S('lata', c(V + 'clang_metal', level=-26, hi=8000), c(M + 'metal_open_01', level=-26, hi=8000)); S('caixa', c(A + 'wooded_box_open', level=-20)); S('louca', c(A + 'dishes_03', level=-24, hi=8000)); S('perola', c(A + 'glass_01', level=-28, lo=1200)); S('pano', c(K + 'cloth4', level=-20), c(K + 'cloth2', level=-20)); S('trinco', c(K + 'metalLatch', level=-24, hi=8000)); S('tranca', c('door-lock-sounds/LockedDoorHandleJiggle', level=-23)); S('pincel', *[brush(i) for i in range(4)]); S('carimbo', mix((0, c(M + 'wood_slam_04', level=-17), 1), (.02, c(K + 'bookPlace2', level=-19), 1)))
    S('miado', c('cat-purr-meow/cat_softmew', a=.3, b=2., level=-23, fade=.3)); r = read('rain-long-thunder/rain-thunder'); lowp = filt(r, 30, 300); w = int(.5 * SR); E = np.sqrt(np.convolve(lowp ** 2, np.ones(w) / w, 'same')); T = []
    for _ in range(3): i = int(E.argmax()); a = max(0, i - int(1.0 * SR)); T.append(cut(r[a:a + int(5.5 * SR)].copy(), a=0, b=5.4, lo=32, hi=1100, level=-17, fade=2.6)); E[max(0, i - 7 * SR):i + 7 * SR] = 0
    S('trovao', *T); g = np.random.default_rng(3); n = int(1.2 * SR); cr = np.zeros(n); q = g.integers(0, n, 26); cr[q] = g.normal(0, 1, 26); S('chiado', cut(filt(cr, 500, 6000) + filt(g.normal(0, .02, n), 300, 5000), a=0, b=1.2, level=-32))
    for k, x in score.stings().items(): x = np.asarray(x); on = np.where(np.abs(x) > .004)[0]; x = x[max(0, on[0] - 200):on[-1]]; k2, *m = k.split('_'); O[k] = [x]
    y, at = [np.zeros(int(.05 * SR)), np.r_[.95 * np.ones(6), -.95 * np.ones(6)], np.zeros(int(.25 * SR))], {}; pos = sum(map(len, y)); z = int(.05 * SR)
    for k, L in O.items():
        at[k] = []
        for x in L: at[k].append([round(pos / SR - .05, 4), round(len(x) / SR, 3)]); y += [x, np.zeros(z)]; pos += len(x) + z
    y = np.concatenate(y); tmp = tempfile.mktemp('.wav'); sf.write(tmp, np.clip(y, -1, 1), SR); score.save('efeitos', tmp, 80, True); os.remove(tmp)
    with open(f'{HERE}/../src/gen/fx.js', 'w') as f: f.write('// made by tools/sounds.py: [start, length] in seconds after the opening click\nexport const FX = ' + json.dumps(at, separators=(',', ':')) + ';\n')
    print('sheet', round(len(y) / SR, 1), 's', len(O), 'sounds')
    # loops: the clip wraps on itself, with a margin on both sides so that decoder padding never shows
    def loop(name, x, sec, level, **k):
        x = filt(x, **k); n = int(sec * SR); f = int(1.2 * SR); x = x[:n + f] if len(x) >= n + f else np.tile(x, 9)[:n + f]; t = np.linspace(0, 1, f); L = x[:n].copy(); L[:f] = x[:f] * np.sqrt(t) + x[n:n + f] * np.sqrt(1 - t); L *= 10 ** (level / 20) / np.sqrt((L ** 2).mean()); L = np.tanh(L); m = int(.25 * SR); y = np.r_[L[-m:], L, L[:m]]; tmp = tempfile.mktemp('.wav'); sf.write(tmp, y, SR); score.save(name, tmp, 72, True); os.remove(tmp); print(name, sec)
    loop('chuva', read('amb-rain-loop-1/amb_rain_loop_1'), 14, -22, lo=120, hi=14000); fr = read('fireplace-sound-loop/fire'); loop('fogo', fr, 12, -27, lo=280, hi=9000); loop('fonte', read(W2 + 'sfx100v2_loop_water_02'), 7.2, -26, lo=200, hi=8000); p = read('cat-purr-meow/cat_purrsleepy_loop'); loop('ronrom', p, 4.4, -22, lo=30, hi=2500)
main()
