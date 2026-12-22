"""A few sampled notes for things that play by themselves in the house (the piano keys, the harp), through fluidsynth and the MuseScore General soundfont (MIT). Used by sounds.py."""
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

def short(inst, L, bpm=120, v=76, gain=-20, extra=(), tail=1.2, wet=.3): P = Part(inst, 1, 0, wet, 1); P.line(0, L, v, 1.); return render('x', [P, *extra], bpm, max(a + d for a, d, _ in L), tail, gain=gain)[1].mean(1)
def stings():
    o = {}
    o['mistnota'] = short('harp', [(0, .4, 'E4'), (.25, .4, 'G#4'), (.5, .4, 'D5'), (.75, 2, 'F5')], 110, 60, -21, (), 1.4, .45)
    for i, k in enumerate('A3 C4 E4 A4 B4 C5 E5 A5'.split()): o[f'tecla{i + 1}'] = short('piano', [(0, 1.2, k)], 90, 74, -21, (), 1.2, .3)
    return o
