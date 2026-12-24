"""The birthday song of the opening scene, words and tune made for this game. The cast of voices.py reads each line; the reading is then
stretched syllable by syllable onto the notes (WORLD vocoder, BSD-like licence) and mixed: one voice after another falls silent.
usage: python3 sing.py <supertonic folder> <cache folder> <whisper small folder>     writes public/som/parabens.mp3 and prints the timing"""
import sys, os, subprocess, json, numpy as np, soundfile as sf, pyworld as pw
from multiprocessing import Pool
import voices as v
from scipy.ndimage import gaussian_filter1d as smooth
SR = v.SR; OUT = 32000; HERE = v.HERE; CACHE = v.CACHE; HOP = 5.
# words, how many syllables are sung, [semitones above the key, beats]
SONG = [
    ('Viva o doutor! Viva o doutor!', [(0, 1), (4, 1), (7, 1), (9, 3), (7, 1), (5, 1), (4, 1), (2, 3)]),
    ('Setenta velas, haja calor!', [(2, 1), (5, 1), (9, 1), (11, 2), (9, 1), (7, 1), (5, 1), (4, 1), (7, 3)]),
    ('Apague logo, faça um favor,', [(0, 1), (4, 1), (7, 1), (12, 2), (9, 1), (7, 1), (9, 1), (5, 1), (7, 3)]),
    ('que o bolo é grande, e a fome é maior!', [(9, 1), (7, 1), (5, 1), (4, 2), (7, 1), (5, 1), (4, 1), (2, 1), (2, 1), (0, 3.4)]),
]
BEAT = .268; SLOW = [1, 1, 1, 1.22]  # the last line drags: fewer and fewer people are singing it
# who sings, key, up to which note they sing (line, note), where they stand (pan), how loud, how far off the note (cents), how late
CHOIR = {
    'celeste': (57, (2, 3), -.35, .95, 6, .010), 'lia': (57, (3, 0), .45, 1., 12, .000), 'otavio': (45, (3, 5), -.6, 1.1, 24, .022), 'severino': (45, (2, 8), .6, .9, 5, .016),
    'jussara': (57, (2, 5), -.8, .6, 14, .030), 'narra': (45, (2, 5), .8, .6, 14, .034), 'leta': (57, (2, 1), .2, .5, 18, .026), 'vidal': (45, (2, 8), -.1, .5, 18, .040), 'barros': (45, (3, 9), .08, 1.15, 34, .030),
}
def nuclei(a, n):
    f0, t = pw.harvest(a, SR, f0_floor=65, f0_ceil=500, frame_period=HOP); sp = pw.cheaptrick(a, f0, t, SR); ap = pw.d4c(a, f0, t, SR); k = np.arange(sp.shape[1]) * SR / 2 / (sp.shape[1] - 1)
    E = 10 * np.log10(sp[:, (k > 250) & (k < 3200)].sum(1) + 1e-12); E = smooth(E, 3.) - E.max(); E = np.maximum(E, -45) - np.where(f0 > 0, 0, 14.); N = len(E); on = np.where(E > -26)[0]; A, B = on[0], on[-1]; gap = (B - A) / n
    C = [i for i in range(A, B + 1) if E[i] >= E[max(A, i - 6):i + 7].max() - .3]; best = {(0, c): (E[c] - 2.2 * abs(c - A - gap * .45) / gap * 4, None) for c in C if c < A + gap * 2.4}
    for i in range(1, n):
        for c in C:
            o = None
            for p in C:
                g = c - p
                if p >= c or g > gap * 3: continue
                if g < 9 or (i - 1, p) not in best: continue
                dip = min(E[c], E[p]) - E[p:c].min(); s = best[(i - 1, p)][0] + E[c] + 1.6 * min(dip, 9) - 9 * abs(np.log(g / gap))
                if o is None or s > o[0]: o = (s, p)
            if o: best[(i, c)] = o
    L = [(best[(n - 1, c)][0] - 9 * abs(B - c - gap * .5) / gap, c) for c in C if (n - 1, c) in best]
    if not L: return None
    c = max(L)[1]; P = [c]
    for i in range(n - 1, 0, -1): c = best[(i, c)][1]; P.append(c)
    P = P[::-1]; cut = [A] + [p + int(np.argmin(E[p:q])) for p, q in zip(P, P[1:])] + [B + 1]; return f0, sp, ap, E, P, cut
def sing(who, key, li, off, seed):
    """One line on its notes. Returns takes best first: how much whisper understood, the sound."""
    text, notes = SONG[li]; sid, sp_, *_ = v.CAST['iris' if who == 'jussara' else who]; out = []; rng = np.random.default_rng(seed)
    for take in range(9):
        if len(out) >= (5 if who == 'barros' and li == 3 else 3) or out and take > 3 and out[-1][0] > .95: break
        a = v.read(text.replace('!', ',').strip(','), sid, (.86 - .03 * (take % 4)) * sp_).astype('f8'); r = nuclei(a, len(notes))
        if r is None: continue
        f0, sp, ap, E, P, cut = r; src, pitch, voiced = [], [], []
        for i, (st, beats) in enumerate(notes):
            n = int(round(beats * BEAT * SLOW[li] * 1000 / HOP)); p, c0, c1 = P[i], cut[i], cut[i + 1]; top = E[p]; x = p
            while x > c0 and E[x - 1] > top - 5: x -= 1
            y = p
            while y < c1 - 1 and E[y + 1] > top - 5: y += 1
            head, tail = max(0, min(x - c0, int(n * .42))), max(0, min(c1 - 1 - y, int(n * .25))); mid = max(2, n - head - tail); src += list(np.linspace(c0, x, head, False)) + list(np.linspace(x, y, mid)) + list(np.linspace(y, c1 - 1, tail + 1)[1:]); pitch += [st] * (head + mid + tail)
            voiced += [False] * head + [True] * mid + [False] * tail
        src = np.array(src); p = smooth(np.array(pitch, float), 4.5); T = np.arange(len(p)) * HOP / 1000; drift = smooth(rng.normal(0, 1, len(p)), 60); drift = drift / (np.abs(drift).max() + 1e-9) * off / 100; long = smooth(np.array([b for _, b in notes for b in [b] * 1] and [1. if q else .3 for q in voiced]), 12); vib = .22 * long * np.sin(2 * np.pi * 5.3 * T + rng.uniform(0, 6)); scoop = np.zeros(len(p))
        if who == 'barros': # he aims for the note and lands beside it
            at = 0
            for st, beats in notes: n = int(round(beats * BEAT * SLOW[li] * 1000 / HOP)); m = min(n, 34); scoop[at:at + m] -= np.linspace(1.3, 0, m)[:len(scoop[at:at + m])]; at += n
            drift = drift * 1.6 - (.35 if li == 3 else .1)
        hz = 440 * 2 ** ((key + p + vib + drift + smooth(scoop, 3) - 69) / 12); i0 = np.clip(np.floor(src).astype(int), 0, len(f0) - 1); i1 = np.clip(i0 + 1, 0, len(f0) - 1); w = (src - i0)[:, None]
        S = np.exp(np.log(sp[i0] + 1e-16) * (1 - w) + np.log(sp[i1] + 1e-16) * w); A = np.clip(ap[i0] * (1 - w) + ap[i1] * w, 0, 1); V = (f0[np.round(src).astype(int).clip(0, len(f0) - 1)] > 0) | np.array(voiced); y = pw.synthesize(np.where(V, hz, 0.), S.copy(order='C'), A.copy(order='C'), SR, HOP)
        q, h = v.hear(y.astype('f4') / (np.abs(y).max() + 1e-9) * .5, text); out.append((q, h, y))
    out.sort(key=lambda o: -o[0]); return out[0]
def job(a):
    who, li = a; f = f'{CACHE}/song_{who}_{li}'; key, till, pan, g, off, late = CHOIR[who]
    q, h, y = sing(who, key, li, off, hash((who, li)) % 999); sf.write(f + '.wav', y.astype('f4'), SR); return who, li, round(q, 2), h
def main():
    J = [(w, li) for w, c in CHOIR.items() for li in range(4) if li <= c[1][0]]
    if '--mix' not in sys.argv:
        with Pool(4, v.init) as p:
            for r in p.imap_unordered(job, J): print(*r, flush=True)
    at = [0]; [at.append(at[-1] + sum(b for _, b in n) * BEAT * SLOW[i]) for i, (_, n) in enumerate(SONG)]; T = at[-1] + 2.2; lead = .30; M = np.zeros((int(T * SR), 2)); info = {}
    for who, (key, (tl, tn), pan, g, off, late) in CHOIR.items():
        for li in range(tl + 1):
            y, _ = sf.read(f'{CACHE}/song_{who}_{li}.wav'); y = y / np.sqrt((y ** 2)[np.abs(y) > .02 * np.abs(y).max()].mean()) * .09 * g
            if li == tl: n = int(sum(b for _, b in SONG[li][1][:tn + 1]) * BEAT * SLOW[li] * SR); y = y[:n].copy(); m = min(len(y), int(.12 * SR)); y[-m:] *= np.linspace(1, 0, m) ** 1.5
            if who != 'barros': y = smooth(y, .6)
            i = int((lead + at[li] + late) * SR); a = (pan + 1) * np.pi / 4; y = y[:len(M) - i]; M[i:i + len(y)] += np.c_[y * np.cos(a), y * np.sin(a)] * 1.25
        info[who] = round(lead + at[tl] + sum(b for _, b in SONG[tl][1][:tn + 1]) * BEAT * SLOW[tl], 2)
    rng = np.random.default_rng(3); beat = 0. # hands, on the first of every bar, fewer each time
    for li in range(3):
        for b in range(0, 12, 3):
            for h in range([9, 8, 5][li]):
                n = int(.09 * SR); c = rng.normal(0, 1, n) * np.exp(-np.arange(n) / SR * rng.uniform(70, 110)); c = np.diff(smooth(c, rng.uniform(1.2, 3)), prepend=0); c *= .055 / (np.abs(c).max() + 1e-9); i = int((lead + at[li] + b * BEAT + rng.normal(.01, .012)) * SR); a = rng.uniform(0, np.pi / 2); M[i:i + n] += np.c_[c * np.cos(a), c * np.sin(a)]
    n = int(1.5 * SR); ir = rng.normal(0, 1, (n, 2)) * np.exp(-np.arange(n) / SR * 4.6)[:, None]; ir = smooth(ir, 2.5, axis=0); ir[:400] = 0; ir /= np.sqrt((ir ** 2).sum(0)); from_ = np.stack([np.convolve(np.zeros(1), [0])] * 2, 1); F = lambda x: np.fft.rfft(x, 2 ** 21, axis=0); wet = np.fft.irfft(F(M) * F(ir), axis=0)[:len(M)]; M = M + wet * .32; M *= .62 / np.abs(M).max(); M[-4000:] *= np.linspace(1, 0, 4000)[:, None]
    sf.write(CACHE + '/parabens.wav', M, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', CACHE + '/parabens.wav', '-af', f'highpass=f=80,acompressor=threshold=-20dB:ratio=2:attack=15:release=200:makeup=1.6,aresample={OUT}', '-b:a', '96k', '-map_metadata', '-1', HERE + '/../public/som/parabens.mp3'], check=True)
    print('lines at', [round(lead + a, 2) for a in at], 'last sound of', info, 'length', round(T, 2))
def out(M, name, rate='80k'):
    M = M / np.abs(M).max() * .6; sf.write(CACHE + f'/{name}.wav', M, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', CACHE + f'/{name}.wav', '-af', f'highpass=f=70,aresample={OUT}', '-b:a', rate, '-map_metadata', '-1', f'{HERE}/../public/som/{name}.mp3'], check=True)
def party(lines, secs=16.):
    """Forty people talking at once: many lines of the cast over each other, none of them to be understood. Goes round without a seam."""
    import glob; rng = np.random.default_rng(11); F = sorted(glob.glob(lines + '/*.wav')); n = int(secs * SR); M = np.zeros((n, 2)); ir = rng.normal(0, 1, (int(1.2 * SR), 2)) * np.exp(-np.arange(int(1.2 * SR)) / SR * 5)[:, None]; ir = smooth(ir, 3, axis=0); ir /= np.sqrt((ir ** 2).sum(0))
    for k in range(78):
        a, _ = sf.read(F[rng.integers(len(F))]); a = a[:int(4.5 * SR)]; a = a / (np.sqrt((a ** 2).mean()) + 1e-9) * .05 * rng.uniform(.35, 1.); r = rng.uniform(.92, 1.10); a = np.interp(np.arange(0, len(a) - 1, r), np.arange(len(a)), a); a = smooth(a, rng.uniform(2.5, 9)); m = min(len(a) // 2, 3000); a[:m] *= np.linspace(0, 1, m); a[-m:] *= np.linspace(1, 0, m); i = (rng.integers(n) + np.arange(len(a))) % n; p = rng.uniform(.1, 1.47); np.add.at(M[:, 0], i, a * np.cos(p)); np.add.at(M[:, 1], i, a * np.sin(p))
    wet = np.fft.irfft(np.fft.rfft(M, axis=0) * np.fft.rfft(ir, n, axis=0), n, axis=0); out(M * .55 + wet * .7, 'festa', '72k')
def snore():
    """One long, honest snore: a rattle on the way in, a sigh on the way out."""
    rng = np.random.default_rng(5); T = np.arange(int(2.7 * SR)) / SR; N = rng.normal(0, 1, len(T)); f = 34 + 9 * np.sin(np.clip(T / 1.25, 0, 1) * np.pi) + smooth(rng.normal(0, 1, len(T)), 1500) * 60; ph = np.cumsum(f) / SR; pulse = np.exp(-((ph % 1) * 5.2)); body = np.zeros(len(T)); src = pulse * (.55 + .45 * N)
    def band(x, c, q): X = np.fft.rfft(x); k = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / (1 + ((k - c) / (c / q)) ** 2), len(x))
    body = 1.0 * band(src, 210, 2.2) + .8 * band(src, 520, 3) + .35 * band(src, 1250, 4); env = np.interp(T, [0, .12, .8, 1.18, 1.32, 2.7], [0, .5, 1, .85, 0, 0]); air = .30 * (band(N, 620, 1.6) + .6 * band(N, 1700, 2)) * np.interp(T, [0, 1.45, 1.7, 2.5, 2.7], [0, 0, 1, .15, 0]); y = body / np.abs(body).max() * env + air / np.abs(band(N, 620, 1.6)).max(); out(np.c_[y, y], 'ronco', '64k')
if __name__ == '__main__':
    if '--room' in sys.argv: party(sys.argv[sys.argv.index('--room') + 1]); snore()
    else: main()
