"""The score. One theme, "Estrela de Minas" (a samba-cancao in A minor), and what each place and person makes of it.
Written here as notes, played by sampled instruments (MuseScore General soundfont, MIT) through fluidsynth, mixed in numpy, saved as mp3.
usage: python3 score.py [track ...]"""
import os, subprocess, sys, tempfile, numpy as np, mido, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from scipy import signal
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'som'); FONT = '/usr/share/sounds/sf3/MuseScore_General_Full.sf3'; SR = 44100
N = {n: i for i, n in enumerate('C C# D D# E F F# G G# A A# B'.split())}
def p(s): return s if isinstance(s, (int, np.integer)) else N[s[:-1]] + 12 * (int(s[-1]) + 1)
PROG = dict(piano=0, celesta=8, vibes=11, marimba=12, guitar=24, jazzgtr=26, bass=32, pizz=45, harp=46, strings=48, slow=49, trumpet=59, violin=40, cello=42, oboe=68, bassoon=70, clarinet=71, flute=73, kit=40, timpani=47, horn=60, musicbox=10, accordion=21, trem=44)
Q = {'m9': [0, 3, 7, 10, 14], 'm7': [0, 3, 7, 10], 'm6': [0, 3, 7, 9], 'maj7': [0, 4, 7, 11], 'maj9': [0, 4, 7, 11, 14], '7b9': [0, 4, 7, 10, 13], '9': [0, 4, 7, 10, 14], '13': [0, 4, 10, 14, 21], 'm7b5': [0, 3, 6, 10], '7': [0, 4, 7, 10], '6': [0, 4, 7, 9], 'dim': [0, 3, 6, 9], 'sus': [0, 5, 7, 10, 14], 'm': [0, 3, 7, 12]}
def chord(name):
    b = None
    if '/' in name: name, b = name.split('/')
    r = name[:2] if len(name) > 1 and name[1] in '#b' else name[0]; q = name[len(r):]; R = N[r]; return R, [(R + i) % 12 for i in Q[q]], N[b] if b else R
def voice(name, lo, n=4, last=None, root=False):
    R, pcs, _ = chord(name); P = pcs if root or len(pcs) <= n else [pcs[1], pcs[3], pcs[4], pcs[2]][:n] if len(pcs) > 4 else pcs; best = None
    for s in range(lo, lo + 12):
        v, x = [], s
        for pc in sorted(P, key=lambda c: (c - s) % 12): x = s + (pc - s) % 12; v.append(x)
        v = sorted(v)[:n]; c = sum(min(abs(a - b) for b in last) for a in v) if last else abs(v[0] - lo - 4)
        if best is None or c < best[0]: best = (c, v)
    return best[1]

class Part:
    """One player: notes in beats, a little human in timing and touch."""
    def __init__(s, inst, vol=1., pan=0., wet=.25, seed=0, lo=60, hi=9000): s.inst, s.vol, s.pan, s.wet, s.n, s.g, s.lo, s.hi, s.cc = inst, vol, pan, wet, [], np.random.default_rng(seed), lo, hi, []
    def add(s, t, d, k, v=70, loose=.012): s.n.append((max(0, t + s.g.normal(0, loose)), max(.05, d), p(k), int(np.clip(v + s.g.normal(0, 4), 12, 118)))); return s
    def line(s, t0, L, v=72, leg=1.04, tr=0, swell=True):
        for (t, d, k) in L: s.add(t0 + t, d * leg, p(k) + tr, v + (5 if d >= 1.5 else 0) - (4 if t % 1 else 0), .016); swell and d >= 1.5 and s.cc.append((t0 + t, d))
        return s
def render(name, parts, bpm, beats, tail=5., swing=0., gain=-19., bits=112, curve=None, fade=False):
    tmp = tempfile.mkdtemp(); T = int(60 / bpm * 1e6)
    def sw(t): f = t % 1; b = t - f; return b + (f / .5 * (.5 + swing) if f < .5 else (.5 + swing) + (f - .5) / .5 * (.5 - swing))
    def one(i):
        P = parts[i]; m = mido.MidiFile(ticks_per_beat=960); tr = mido.MidiTrack(); m.tracks.append(tr); ch = 9 if P.inst == 'kit' else 0; E = [(0, 0, mido.MetaMessage('set_tempo', tempo=T)), (0, 1, mido.Message('program_change', channel=ch, program=PROG[P.inst])), (0, 1, mido.Message('control_change', channel=ch, control=11, value=108))]
        for t, d, k, v in P.n: a, b = sw(t), sw(t + d); E += [(int(a * 960), 3, mido.Message('note_on', channel=ch, note=int(k), velocity=v)), (int(b * 960), 2, mido.Message('note_off', channel=ch, note=int(k)))]
        for t, d in P.cc:
            for q in np.linspace(0, 1, 9): E.append((int(sw(t + d * q) * 960), 1, mido.Message('control_change', channel=ch, control=11, value=int(92 + 26 * np.sin(np.pi * q ** .8))))); E.append((int(sw(t + d * q) * 960), 1, mido.Message('control_change', channel=ch, control=1, value=int(46 * max(0, q - .25)))))
        E.sort(key=lambda e: (e[0], e[1])); last = 0
        for t, _, x in E: tr.append(x.copy(time=t - last)); last = t
        tr.append(mido.Message('control_change', channel=ch, control=11, value=100, time=960 * 8)); f = f'{tmp}/{i}'; m.save(f + '.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', '.5', '-r', str(SR), '-F', f + '.wav', FONT, f + '.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); return sf.read(f + '.wav')[0]
    with ThreadPoolExecutor(4) as ex: W = list(ex.map(one, range(len(parts))))
    n = int((beats * 60 / bpm + tail) * SR); dry, wet = np.zeros((n, 2)), np.zeros((n, 2))
    for P, w in zip(parts, W):
        x = np.zeros((n, 2)); k = min(n, len(w)); x[:k] = w[:k]; x = signal.sosfilt(signal.butter(2, [P.lo, P.hi], 'band', fs=SR, output='sos'), x, axis=0); mid = x.mean(1); sd = (x[:, 0] - x[:, 1]) / 2 * .6; a = (P.pan + 1) * np.pi / 4; x = np.c_[mid * np.cos(a) + sd * .7, mid * np.sin(a) - sd * .7] * 1.41 * P.vol; dry += x * (1 - P.wet * .5); wet += x * P.wet
    # a warm wooden room: decaying noise, darker as it dies
    g = np.random.default_rng(5); L = int(1.9 * SR); t = np.arange(L) / SR; ir = g.normal(0, 1, (L, 2)) * np.exp(-t * 3.6)[:, None]; dark = signal.sosfilt(signal.butter(2, 1500, 'low', fs=SR, output='sos'), ir, axis=0); m = np.clip(t * 2.2, 0, 1)[:, None]; ir = ir * (1 - m) * .5 + dark * (.5 + m); ir[:int(.018 * SR)] = 0; ir = signal.sosfilt(signal.butter(2, [180, 5200], 'band', fs=SR, output='sos'), ir, axis=0); ir /= np.sqrt((ir ** 2).sum(0)); y = dry + np.stack([signal.fftconvolve(wet[:, c], ir[:, c])[:n] for c in (0, 1)], 1) * .9
    if curve: y *= np.interp(np.arange(n) / SR, *zip(*curve))[:, None]
    if n > 25 * SR: # lift the quiet bars: a phone speaker swallows them
        h = SR // 2; e = np.array([(y[max(0, i - 3 * h):i + 4 * h] ** 2).mean() for i in range(0, n, h)]) ** .5; ref = np.sqrt((e[e > e.max() * .05] ** 2).mean()); end = int(beats * 60 / bpm * SR) // h; k = np.clip((ref / np.maximum(e, 1e-6)) ** .7, .75, 3.2); k[end - 4:] = k[max(0, end - 5)]; y *= np.interp(np.arange(n), np.arange(len(k)) * h, k)[:, None]
    e = int(.6 * SR); y[-e:] *= np.linspace(1, 0, e)[:, None] ** 2; act = y[np.abs(y).max(1) > .002] if len(y) else y; y *= 10 ** (gain / 20) / np.sqrt((act ** 2).mean()); pk = np.abs(y).max(); y = np.tanh(y * 1.05) / 1.05 if pk > .8 else y
    f = f'{tmp}/mix.wav'; sf.write(f, y, SR); return f, y
def save(name, f, bits=112, mono=False): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, *(['-ac', '1'] if mono else []), '-c:a', 'libmp3lame', '-b:a', f'{bits}k', f'{OUT}/{name}.mp3'], check=True)

# ---------- the theme ----------
A1 = [(.5, .5, 'E4'), (1, .5, 'A4'), (1.5, .5, 'C5'), (2, 2, 'B4'), (4.5, .5, 'A4'), (5, .5, 'B4'), (5.5, .5, 'C5'), (6, 1.5, 'E5'), (7.5, .5, 'D5'), (8, 1.5, 'C5'), (9.5, .5, 'B4'), (10, 1, 'A4'), (11, 1, 'C5'), (12, 3, 'B4'),
      (16.5, .5, 'E4'), (17, .5, 'A4'), (17.5, .5, 'C5'), (18, 2, 'E5'), (20.5, .5, 'F#5'), (21, .5, 'E5'), (21.5, .5, 'D5'), (22, 1, 'C5'), (23, 1, 'A4')]
END1 = [(24, 1.5, 'D5'), (25.5, .5, 'C5'), (26, 1, 'B4'), (27, 1, 'A4'), (28, 2.5, 'G#4'), (31, 1, 'B4')]; END2 = [(24, 1.5, 'D5'), (25.5, .5, 'C5'), (26, 1, 'B4'), (27, 1, 'G#4'), (28, 3.4, 'A4')]
B = [(0, 1.5, 'F5'), (1.5, .5, 'E5'), (2, 1, 'D5'), (3, 1, 'A4'), (4, 2, 'E5'), (6, 1, 'D5'), (7, 1, 'B4'), (8, 1, 'G4'), (9, 1, 'C5'), (10, 1, 'E5'), (11, 1, 'D5'), (12, 3, 'C5'), (15, 1, 'A4'), (16, 1.5, 'D5'), (17.5, .5, 'F5'), (18, 1, 'E5'), (19, 1, 'D5'), (20, 1, 'G#4'), (21, 1, 'B4'), (22, 1, 'D5'), (23, 1, 'F5'), (24, 3, 'E5'), (27, 1, 'C5'), (28, 3, 'B4')]
CA1 = 'Am9 Am7/G Fmaj7 E7b9 Am9 D9 Bm7b5 E7b9'.split(); CA2 = 'Am9 Am7/G Fmaj7 E7b9 Am9 D9 Bm7b5 Am6'.split(); CB = 'Dm9 G13 Cmaj9 Fmaj7 Bm7b5 E7b9 Am9 E7b9'.split()

def bossa(G, B_, chords, t0=0, v=52, lo=52, bassv=74):
    last = None
    for i, c in enumerate(chords):
        t = t0 + i * 4; R, _, b = chord(c); vo = voice(c, lo, 4, last); last = vo; low = 36 + (b - 0) % 12; low = low if low >= 38 else low + 0; fifth = low + 7 if low + 7 < 50 else low - 5
        for h in ([0, 1.5, 3] if i % 2 == 0 else [1, 2.5]): [G.add(t + h + j * .012, .9 if h != 1.5 else 1.2, k, v - j * 2) for j, k in enumerate(vo)]
        nx = chord(chords[(i + 1) % len(chords)])[2]; B_.add(t, 1.45, low, bassv).add(t + 1.5, .5, low, bassv - 20).add(t + 2, 1.4, fifth, bassv - 6).add(t + 3.5, .45, 36 + nx + (1 if i % 3 else -1), bassv - 16)
def brushes(K, t0, bars, v=40, busy=True):
    for i in range(bars):
        t = t0 + i * 4; [K.add(t + b, .4, 40, v - 8 + (6 if b % 2 else 0)) for b in range(4)]; [K.add(t + b, .2, 44, v - 2) for b in (1, 3)]
        if busy: [K.add(t + b, .2, 38, v - 6) for b in ((0, 1.5, 3) if i % 2 == 0 else (1, 2.5))]
        if i % 8 == 7: [K.add(t + 3 + q / 4, .2, 38, v - 6 + q * 3) for q in range(4)]
def pad(S, chords, t0=0, v=38, lo=55, per=4):
    last = None
    for i, c in enumerate(chords): vo = voice(c, lo, 4, last); last = vo; [S.add(t0 + i * per, per * 1.02, k, v, .02) for k in vo]

def titulo():
    P, C, G, Bs, K, S, V = Part('piano', .9, -.2, .3, 1), Part('clarinet', 1.05, .12, .34, 2), Part('guitar', .85, .38, .22, 3), Part('bass', 1.15, 0, .08, 4, 38, 4000), Part('kit', .55, -.1, .2, 5), Part('slow', .55, 0, .4, 6), Part('vibes', .55, -.45, .4, 7)
    # eight bars of piano alone, then the trio joins
    last = None
    for i, c in enumerate(CA1): R, _, b = chord(c); vo = voice(c, 53, 4, last); last = vo; P.add(i * 4, 3.8, 36 + b, 54).add(i * 4 + 1, 2.8, 43 + b if b < 5 else 31 + b + 12, 40); [P.add(i * 4 + 1.5 + j * .05, 2.3, k, 38) for j, k in enumerate(vo)]
    P.line(0, A1 + END1, 62, tr=0, swell=False)
    t = 32; C.line(t, A1 + END2, 74); bossa(G, Bs, CA2, t); brushes(K, t, 8, 38, False); pad(S, CA2, t, 34)
    t = 64; V.line(t, B, 58, swell=False); C.line(t, [(12, 3, 'E4'), (24, 3, 'C5'), (28, 3, 'G#4')], 56); bossa(G, Bs, CB, t); brushes(K, t, 8, 42); pad(S, CB, t, 40)
    t = 96; C.line(t, A1 + END2, 80); P.line(t, [(3, .5, 'E5'), (3.5, .5, 'G5'), (15, .5, 'D5'), (15.5, .5, 'F5'), (19.5, .5, 'B5'), (31, 1, 'E5')], 48, tr=0, swell=False); bossa(G, Bs, CA2, t); brushes(K, t, 8, 42); pad(S, CA2, t, 42, 60)
    return render('titulo', [P, C, G, Bs, K, S, V], 82, 128)

def casa():
    """The house on tiptoe: the theme cut into short steps."""
    Z, V, Bs, K, Fg, M, H = Part('pizz', .95, -.3, .3, 1), Part('vibes', .7, .35, .4, 2), Part('bass', 1.15, 0, .08, 3, 38, 4000), Part('kit', .5, 0, .2, 4), Part('bassoon', .8, .15, .3, 5), Part('marimba', .6, -.45, .3, 6), Part('clarinet', .75, .2, .35, 7)
    walk = {'Am': ['A2', 'B2', 'C3', 'E3'], 'Dm': ['D3', 'C3', 'A2', 'F2'], 'E7': ['E2', 'G#2', 'B2', 'D3'], 'F': ['F2', 'A2', 'C3', 'A2'], 'B7': ['B2', 'A2', 'F#2', 'D#2'], 'C': ['C3', 'B2', 'A2', 'G2'], 'G': ['G2', 'A2', 'B2', 'D3'], 'Am2': ['A2', 'G2', 'F#2', 'E2']}
    full = {'Am': 'Am6', 'Am2': 'Am7', 'Dm': 'Dm6', 'E7': 'E7b9', 'F': 'Fmaj7', 'B7': 'B7b9', 'C': 'C6', 'G': 'G9'}; form = 'Am Am Dm E7 Am Am2 B7 E7'.split(), 'Dm G C F B7 E7 Am E7'.split()
    steps = [(0, .3, 'E4'), (.5, .3, 'A4'), (1, .3, 'C5'), (1.5, .5, 'B4'), (3, .3, 'E4'), (4, .3, 'A4'), (4.5, .3, 'B4'), (5, .3, 'C5'), (5.5, .5, 'E5'), (7, .3, 'D#5'), (8, .3, 'D5'), (8.5, .3, 'C5'), (9, .3, 'A4'), (10, .3, 'F4'), (11, .3, 'A4'), (12, .3, 'G#4'), (12.5, .3, 'B4'), (13, .8, 'D5'), (16, .3, 'E4'), (16.5, .3, 'A4'), (17, .3, 'C5'), (17.5, .5, 'E5'), (20, .3, 'G5'), (20.5, .3, 'F#5'), (21, .3, 'E5'), (21.5, .3, 'C5'), (24, .3, 'D#5'), (24.5, .3, 'F#5'), (25, .3, 'A5'), (26, .3, 'F#5'), (28, .3, 'E5'), (29, .3, 'B4'), (30, .8, 'G#4')]
    for s, (f, mode) in enumerate([(form[0], 0), (form[0], 1), (form[1], 2), (form[0], 3), (form[1], 4), (form[0], 1)]):
        t = s * 32; last = None
        for i, c in enumerate(f):
            b = t + i * 4; [Bs.add(b + q, .75, k, 76 - 6 * (q % 2)) for q, k in enumerate(walk[c])]; vo = voice(full[c], 57, 3, last); last = vo
            [K.add(b + q, .2, 44, 40) for q in (1, 3)]; [K.add(b + q, .3, 40, 30) for q in range(4)]; i % 2 and K.add(b + 3.5, .2, 38, 34)
            if mode in (1, 3): [M.add(b + q, .25, k, 44) for q in (1, 2.5) for k in vo]
            if mode in (0, 2, 4): [V.add(b + 1.5, 1.8, k, 36) for k in vo]
        if mode in (0, 1): Z.line(t, steps, 74, .9, swell=False)
        if mode == 1: Fg.line(t, [(2, .4, 'A2'), (2.5, .4, 'C3'), (3, .8, 'E3'), (14, .4, 'E3'), (14.5, .4, 'D3'), (15, .8, 'B2'), (22, .4, 'E3'), (22.5, .4, 'G3'), (23, .8, 'F#3'), (31, .8, 'E2')], 66)
        if mode == 2: H.line(t, B, 62, tr=0)
        if mode == 3: Fg.line(t, [(a, d * .9, p(k) - 24) for a, d, k in steps], 68, 1, swell=False); Z.line(t, [(3, .3, 'A5'), (3.5, .3, 'E5'), (7, .3, 'C6'), (15, .3, 'B5'), (15.5, .3, 'G#5'), (23, .3, 'A5'), (31, .3, 'E6')], 60, 1, swell=False)
        if mode == 4: V.line(t, B, 60, tr=0, swell=False); Z.line(t, [(q * 4 + 2, .3, k) for q, k in enumerate(['A4', 'B4', 'G4', 'A4', 'F#4', 'G#4', 'E4', 'E4'])], 56, 1, swell=False)
    return render('casa', [Z, V, Bs, K, Fg, M, H], 112, 192, swing=.10)

def misterio():
    """Library and bedroom at night: harp, celesta, a cello that knows something."""
    H, Ce, Vc, S, V = Part('harp', .9, -.35, .42, 1), Part('celesta', .6, .4, .5, 2), Part('cello', .85, .1, .4, 3), Part('slow', .75, 0, .45, 4, 90, 5200), Part('vibes', .5, -.1, .5, 5)
    C1 = 'Am9 Fmaj7 Dm9 E7b9 Am9 Bdim Fmaj7 E7b9'.split(); C2 = 'Dm9 Am9 Bm7b5 E7b9 Fmaj7 Cmaj9 Bm7b5 Am9'.split()
    for s, C in enumerate([C1, C2, C1, C2]):
        t = s * 32; pad(S, C, t, 40 if s else 34, 52); last = None
        for i, c in enumerate(C): R, _, b = chord(c); vo = voice(c, 60, 4, last); last = vo; seq = [36 + b + (12 if b < 4 else 0), vo[0], vo[1], vo[2], vo[3], vo[2]]; [H.add(t + i * 4 + q * .5, 2.6, k, 58 - 3 * q) for q, k in enumerate(seq if s % 2 == 0 else seq[:4])]
        if s in (1, 3): Vc.line(t, [(a, d, p(k) - 12) for a, d, k in ([(0, 3, 'A4'), (3, 1, 'G4'), (4, 3, 'E4'), (8, 2, 'D4'), (10, 1, 'F4'), (11, 1, 'A4'), (12, 3.5, 'G#4'), (16, 3, 'C5'), (19, 1, 'B4'), (20, 3, 'G4'), (24, 1.5, 'F4'), (25.5, .5, 'E4'), (26, 2, 'D4'), (28, 3.6, 'E4')])], 70)
        if s in (0, 2): Ce.line(t, [(a * 2 % 32, .8, p(k) + 12) for a, d, k in A1[:4]] + [(12, .7, 'F6'), (12.5, .7, 'E6'), (13, 1.5, 'B5'), (20.5, .7, 'D6'), (21, .7, 'F6'), (21.5, 1.5, 'G#6'), (29, .6, 'E6'), (30, .6, 'D6'), (31, 1, 'B5')], 46, 1.3, swell=False)
        if s == 2: V.line(t, [(2, 2, 'E5'), (6, 2, 'C5'), (10, 2, 'A4'), (14, 2, 'G#4'), (18, 2, 'B4'), (22, 2, 'D5'), (26, 2, 'E5')], 44, 1.4, swell=False)
    return render('misterio', [H, Ce, Vc, S, V], 74, 128, gain=-20)

def jardim():
    """A slow waltz among orchids: guitar and flute, the theme in three."""
    G, F, Bs, S, H = Part('guitar', .95, .25, .28, 1), Part('flute', .8, -.2, .38, 2, 200), Part('bass', .85, 0, .1, 3, 38, 3500), Part('slow', .5, 0, .45, 4), Part('harp', .6, -.45, .4, 5)
    CC = 'Am9 D9 Fmaj7 E7b9 Am9 Am7/G Fmaj7 E7b9 Dm9 G13 Cmaj9 Fmaj7 Bm7b5 E7b9 Am9 Am6'.split()
    mel = [(0, 2, 'E5'), (2, 1, 'C5'), (3, 2.8, 'A4'), (6, 1, 'A4'), (7, 1, 'B4'), (8, 1, 'C5'), (9, 2.8, 'B4'), (12, 2, 'E5'), (14, 1, 'F#5'), (15, 2, 'G5'), (17, 1, 'E5'), (18, 1.5, 'C5'), (19.5, .5, 'B4'), (20, 1, 'A4'), (21, 2.8, 'G#4'), (24, 2, 'F5'), (26, 1, 'E5'), (27, 2, 'D5'), (29, 1, 'B4'), (30, 1, 'G4'), (31, 1, 'C5'), (32, 1, 'E5'), (33, 2.8, 'A5'), (36, 1.5, 'F5'), (37.5, .5, 'E5'), (38, 1, 'D5'), (39, 1, 'B4'), (40, 1, 'G#4'), (41, 1, 'B4'), (42, 5.4, 'A4')]
    for s in range(3):
        t = s * 48; last = None
        for i, c in enumerate(CC):
            b = t + i * 3; R, _, bb = chord(c); vo = voice(c, 55, 4, last); last = vo; low = 40 + (bb - 4) % 12; [G.add(b + q * .5, 1.8, k, 58 - (0 if q == 0 else 12)) for q, k in enumerate([low, vo[0], vo[2], vo[1], vo[3], vo[2]])]; s and Bs.add(b, 2.6, 28 + (bb - 4) % 12 + 0, 60)
        s and pad(S, CC, t, 34, 57, 3)
        if s != 1: F.line(t, mel, 68)
        else: H.line(t, [(a, d, p(k)) for a, d, k in mel], 52, 1.5, swell=False); F.line(t, [(33, 2.5, 'E5'), (42, 5, 'E5')], 50)
    return render('jardim', [G, F, Bs, S, H], 96, 144, gain=-20)

def conversa():
    """Under dialogue: a soft vamp that stays out of the way."""
    G, Bs, K, V, S = Part('guitar', .8, .3, .22, 1), Part('bass', 1.05, 0, .08, 2, 38, 3500), Part('kit', .45, -.15, .2, 3), Part('vibes', .5, -.35, .42, 4), Part('slow', .4, 0, .45, 5)
    C = 'Am9 D9 Am9 D9 Fmaj7 E7b9 Am9 E7b9 Dm9 E7b9 Am9 Am7/G Fmaj7 Bm7b5 E7b9 Am6'.split()
    for s in range(2): t = s * 64; bossa(G, Bs, C, t, 46, 52, 66); brushes(K, t, 16, 34, s == 1); s and pad(S, C, t, 32); V.line(t, [(6.5, 1.5, 'E5'), (7, 2, 'B5'), (22, 1, 'G#5'), (23, 2, 'D5'), (30.5, 2, 'E5'), (38, 1, 'F5'), (39, 2, 'B4'), (46.5, 2, 'G5'), (54, 1, 'A5'), (55, 2, 'F5'), (62, 2, 'C5')], 40, 1.6, swell=False)
    return render('conversa', [G, Bs, K, V, S], 92, 128, gain=-22)

def casaco():
    """Thinking with a needle: a ticking pizzicato and marimba, never quite settling."""
    Z, M, H, Bs, C = Part('pizz', .8, -.3, .3, 1), Part('marimba', .8, .3, .32, 2), Part('harp', .6, 0, .4, 3), Part('bass', .9, 0, .1, 4, 38, 3500), Part('clarinet', .55, .1, .4, 5)
    CC = 'Am9 Am9 Fmaj7 Fmaj7 Dm9 Dm9 E7b9 E7b9'.split()
    for s in range(3):
        t = s * 32; last = None
        for i, c in enumerate(CC):
            b = t + i * 4; R, _, bb = chord(c); vo = voice(c, 60, 4, last); last = vo; o = [vo[0], vo[2], vo[1], vo[3], vo[2], vo[1], vo[3], vo[2]]; [M.add(b + q * .5, .4, k, 46 + (8 if q % 4 == 0 else 0)) for q, k in enumerate(o)]; [Z.add(b + q, .3, k, 48) for q, k in ((1, vo[3] + 12), (3, vo[1] + 12))]; Bs.add(b, 1.6, 36 + bb if bb > 2 else 48 + bb, 60).add(b + 2.5, .8, 43 + bb if bb < 5 else 31 + bb, 46)
        if s == 1: H.line(t, [(a, d, k) for a, d, k in A1 if a < 16], 50, 1.4, swell=False)
        if s == 2: C.line(t, [(0, 3, 'E4'), (4, 3, 'C5'), (8, 3, 'A4'), (12, 2, 'C5'), (14, 2, 'E5'), (16, 3, 'F5'), (20, 3, 'D5'), (24, 3, 'B4'), (28, 2, 'G#4'), (30, 1.6, 'B4')], 54)
    return render('casaco', [Z, M, H, Bs, C], 100, 96, gain=-21)

def acusacao():
    """Everyone in the library."""
    S, T, Vc, P, K = Part('trem', .8, -.1, .4, 1, 90, 6000), Part('timpani', .7, 0, .35, 2), Part('cello', .9, .2, .35, 3), Part('piano', .7, -.3, .35, 4), Part('pizz', .8, .35, .3, 5)
    C = 'Am7 Bdim Fmaj7 E7b9 Am7 Dm6 Bm7b5 E7b9'.split()
    for s in range(2):
        t = s * 32; pad(S, C, t, 44 + 8 * s, 55)
        for i, c in enumerate(C): b = t + i * 4; R, _, bb = chord(c); [P.add(b, 3.6, k, 58) for k in (24 + bb + (12 if bb < 4 else 0), 36 + bb)]; [K.add(b + q, .3, 48 + bb if q % 2 == 0 else 55 + bb - (12 if bb > 6 else 0), 62 - 8 * (q % 2)) for q in range(4)]; i % 2 == 0 and T.add(b, 1, 45 if bb != 4 else 40, 58).add(b + .5, 1, 45, 44)
        Vc.line(t, [(0, 3, 'E3'), (3, 1, 'F3'), (4, 3, 'D3'), (8, 2, 'C3'), (10, 2, 'A3'), (12, 3.5, 'G#3'), (16, 3, 'C4'), (19, 1, 'B3'), (20, 3, 'A3'), (24, 2, 'F3'), (26, 2, 'D3'), (28, 3.6, 'E3')], 74)
    return render('acusacao', [S, T, Vc, P, K], 84, 64, gain=-19)

def final():
    """The same star, at last in a major key."""
    P, C, S, Bs, G, F, K = Part('piano', .85, -.25, .32, 1), Part('clarinet', .9, .15, .36, 2), Part('strings', .7, 0, .4, 3, 90, 7000), Part('bass', 1., 0, .08, 4, 38, 3500), Part('guitar', .75, .4, .25, 5), Part('flute', .6, -.1, .4, 6, 200), Part('kit', .5, 0, .2, 7)
    mj = {'C': 'C#', 'F': 'F#', 'G': 'G#'}; up = lambda L: [(a, d, (mj[k[0]] + k[-1]) if k[:-1] in mj else k) for a, d, k in L]
    C1 = 'Amaj9 F#m7 Dmaj7 E9 Amaj9 B9 Bm7 E9'.split(); C2 = 'Amaj9 F#m7 Dmaj7 E9 Amaj9 B9 E9 A6'.split(); C3 = 'Dmaj9 E13 C#m7 F#m7 Bm7 E9 Amaj9 E9'.split()
    BM = [(0, 1.5, 'F#5'), (1.5, .5, 'E5'), (2, 1, 'D5'), (3, 1, 'A4'), (4, 2, 'E5'), (6, 1, 'D5'), (7, 1, 'B4'), (8, 1, 'G#4'), (9, 1, 'C#5'), (10, 1, 'E5'), (11, 1, 'D#5'), (12, 3, 'C#5'), (15, 1, 'A4'), (16, 1.5, 'D5'), (17.5, .5, 'F#5'), (18, 1, 'E5'), (19, 1, 'D5'), (20, 1, 'G#4'), (21, 1, 'B4'), (22, 1, 'D5'), (23, 1, 'F#5'), (24, 3, 'E5'), (27, 1, 'C#5'), (28, 3, 'B4')]
    last = None
    for i, c in enumerate(C1): R, _, b = chord(c); vo = voice(c, 55, 4, last); last = vo; P.add(i * 4, 3.8, 36 + b, 52); [P.add(i * 4 + 1 + j * .5, 2.5, k, 40) for j, k in enumerate(vo)]
    P.line(0, up(A1 + END1), 60, swell=False); t = 32; C.line(t, up(A1 + END2), 74); bossa(G, Bs, C2, t); pad(S, C2, t, 44); brushes(K, t, 8, 36, False)
    t = 64; F.line(t, BM, 64); S.line(t, [(a, d, p(k) - 12) for a, d, k in BM if d >= 2], 46); bossa(G, Bs, C3, t); pad(S, C3, t, 44); brushes(K, t, 8, 40); t = 96; C.line(t, up(A1 + END2), 78); F.line(t, [(a, d, p(k) + 0) for a, d, k in [(2, 2, 'E5'), (6, 1.5, 'G#5'), (12, 3, 'G#5'), (18, 2, 'A5'), (28, 3.4, 'E5')]], 54); bossa(G, Bs, C2, t); pad(S, C2, t, 52); brushes(K, t, 8, 42)
    return render('final', [P, C, S, Bs, G, F, K], 84, 128)

# ---------- short pieces for the effects sheet: stings, and a voice for each person ----------
def short(inst, L, bpm=120, v=76, gain=-20, extra=(), tail=1.2, wet=.3): P = Part(inst, 1, 0, wet, 1); P.line(0, L, v, 1.); return render('x', [P, *extra], bpm, max(a + d for a, d, _ in L), tail, gain=gain)[1].mean(1)
def stings():
    o = {}; h = lambda L, v=70, i='harp', pan=0: Part(i, .8, pan, .4, 2).line(0, L, v, 1.3, swell=False)
    o['achado'] = short('vibes', [(0, .5, 'E5'), (.5, .5, 'A5'), (1, 2, 'B5')], 190, 74, -19, [h([(0, .4, 'A4'), (.5, .4, 'E5'), (1, 1.5, 'G#5')], 60)], 1.4, .4)
    o['anotado'] = short('vibes', [(0, .5, 'C5'), (.5, 1.5, 'E5')], 190, 64, -22, (), 1.1, .4)
    o['detalhe'] = short('celesta', [(0, .5, 'B5'), (.4, .5, 'E6'), (.8, 1.2, 'F#6')], 180, 68, -21, (), 1.1, .45)
    o['conclusao'] = short('clarinet', [(0, .5, 'E4'), (.5, .5, 'A4'), (1, .5, 'C5'), (1.5, 1, 'B4'), (2.5, 3, 'E5')], 104, 78, -18, [h([(0, 1, 'A2'), (0, 1, 'E3'), (1.5, .5, 'G#3'), (2.5, .2, 'A3'), (2.6, .2, 'E4'), (2.7, .2, 'A4'), (2.8, .2, 'C5'), (2.9, .2, 'E5'), (3, 2, 'A5')], 66), Part('strings', .6, 0, .4, 3).line(2.5, [(0, 3, 'A3'), (0, 3, 'C4'), (0, 3, 'E4')], 60), h([(2.5, 2, 'B5'), (3, 2, 'E6')], 60, 'vibes')], 2.2, .35)
    o['errado'] = short('bassoon', [(0, .45, 'E3'), (.5, .45, 'D#3'), (1, 1.4, 'D3')], 150, 74, -20, [h([(0, .3, 'E3'), (.5, .3, 'D#3'), (1, .3, 'D3')], 60, 'pizz')], 1.)
    o['novocaso'] = short('piano', [(0, .5, 'A3'), (.25, .5, 'E4'), (.5, .5, 'B4'), (.75, 3, 'C5')], 100, 64, -20, [Part('slow', .7, 0, .4, 4).line(0, [(0, 3.7, 'A3'), (0, 3.7, 'E4')], 50)], 2., .4)
    o['mistnota'] = short('harp', [(0, .4, 'E4'), (.25, .4, 'G#4'), (.5, .4, 'D5'), (.75, 2, 'F5')], 110, 60, -21, (), 1.4, .45)
    # everybody has an instrument, and says things the way they feel
    who = dict(lia=('flute', 0), barros=('bassoon', -24), celeste=('clarinet', -5), otavio=('trumpet', -5), severino=('cello', -17), augusto=('horn', -19), iris=('vibes', 0))
    mood = dict(neutral=[(0, .5, 'E5'), (.5, .9, 'A5')], happy=[(0, .3, 'E5'), (.33, .3, 'A5'), (.66, .3, 'B5'), (1, .8, 'C#6')], suspicious=[(0, .6, 'A5'), (.6, .4, 'G#5'), (1.1, .8, 'F5')], nervous=[(0, .22, 'E5'), (.25, .22, 'F5'), (.5, .22, 'E5'), (.75, .6, 'A#5')], sad=[(0, .8, 'C6'), (.8, .5, 'B5'), (1.3, 1.1, 'A5')], surprised=[(0, .18, 'A4'), (.2, .18, 'E5'), (.4, .9, 'D#6')])
    with ThreadPoolExecutor(3) as ex:
        J = {f'{w}_{m}': ex.submit(short, i, [(a, d, p(k) + tr) for a, d, k in L], 112, 62, -23, (), .7, .28) for w, (i, tr) in who.items() for m, L in mood.items() if w != 'iris'}
        for k, j in J.items(): o[k] = j.result()
    for i, k in enumerate('A3 C4 E4 A4 B4 C5 E5 A5'.split()): o[f'tecla{i + 1}'] = short('piano', [(0, 1.2, k)], 90, 74, -21, (), 1.2, .3)
    return o
TRACKS = dict(titulo=titulo, casa=casa, misterio=misterio, jardim=jardim, conversa=conversa, casaco=casaco, acusacao=acusacao, final=final)
LEN = lambda: {k: v for k, v in dict(titulo=(128, 82), casa=(192, 112), misterio=(128, 74), jardim=(144, 96), conversa=(128, 92), casaco=(96, 100), acusacao=(64, 84), final=(128, 84)).items()}
if __name__ == '__main__':
    for n in sys.argv[1:] or TRACKS:
        f, y = TRACKS[n](); save(n, f, 96); rms = [round(20 * np.log10(np.sqrt((c ** 2).mean()) + 1e-9), 1) for c in np.array_split(y.mean(1), 12)]; print(n, round(len(y) / SR, 1), 's peak', round(float(np.abs(y).max()), 2), 'rms', rms, flush=True)
