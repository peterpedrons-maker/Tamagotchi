"""pack.py ROOT rated.json [more.json ...] : chooses the best take of every line, keeps Íris exactly as she already sounds, writes public/som/voz_*.mp3 and src/gen/vox.js
--weak FILE only lists the lines that deserve another take."""
import sys, os, re, json, subprocess, collections, numpy as np, soundfile as sf
from multiprocessing import Pool
A = [a for a in sys.argv[1:] if not a.startswith('--')]; WEAK = '--weak' in sys.argv; weakf = A.pop() if WEAK else None; ROOT = A[0]; G = os.path.normpath(os.path.dirname(os.path.abspath(__file__)) + '/../..'); OUT = 32000
KEEP = ('iris',); T = collections.defaultdict(list)
for f in A[1:]:
    for r in json.load(open(f)): T[r['who'] + '|' + r['raw']].append(r)
def score(r):
    n = len(r['plain']); s = r['mos'] + 6 * min(0, r['heard'] - (.95 if n > 24 else .8)) + 25 * min(0, r['sim'] - .965) + .10 * min(0, r['cps'] - 10.5) * (n > 14) - .10 * max(0, r['cps'] - 18.5) + .02 * min(r['span'], 12)
    s -= .50 * min(1, r['sh']) + .05 * max(0, r['pt'] - 2.5) + (.25 * (1 - min(1, r['br'])) if r['want'] else 0)  # no Portugal in the voice
    return s - 3 * (r['sec'] > n / 5 + 2.5)
best = {k: max(v, key=score) for k, v in T.items()}
def finish(r):
    a, sr = sf.read(r['out']); h = int(.02 * sr); e = np.array([np.sqrt((a[i:i + h] ** 2).mean()) for i in range(0, len(a) - h, h)]); on = np.where(e > max(.004, e.max() * .018))[0]; lo, hi = max(0, on[0] - 3), min(len(e), on[-1] + 7); q = np.zeros(len(e), bool); q[on] = True; keep = []; run = 0
    for i in range(lo, hi): run = 0 if q[i] else run + 1; run > 34 or keep.append(a[i * h:(i + 1) * h])  # no pause longer than 0.68 s
    f = f'{ROOT}/tmp_{os.getpid()}.wav'; sf.write(f, np.concatenate(keep), sr)
    b = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', f'highpass=f=65,acompressor=threshold=-18dB:ratio=1.8:attack=12:release=180,aresample={OUT}', '-f', 'f32le', '-ac', '1', '-'], check=True, capture_output=True).stdout, 'f4').astype('f8'); os.remove(f)
    w = int(.4 * OUT); c = np.r_[0, np.cumsum(np.pad(b ** 2, (w // 2, w // 2)))]; e = np.sqrt(np.maximum(0, c[w:] - c[:-w])[:len(b)] / w); b = b * .135 / np.percentile(e[e > e.max() * .1], 70); b = np.where(np.abs(b) < .7, b, np.sign(b) * (.7 + .28 * np.tanh((np.abs(b) - .7) / .28))); b[:320] *= np.linspace(0, 1, 320); b[-1600:] *= np.linspace(1, 0, 1600); return b
def main():
    if WEAK:
        w = [r for r in best.values() if score(r) < 3.95]; json.dump(w, open(weakf, 'w'), ensure_ascii=False); print(len(w), 'of', len(best), 'to read again'); [print(round(score(r), 2), r['who'], r['mos'], r['heard'], r['cps'], r['plain'][:60], '|', r['txt'][:60]) for r in sorted(w, key=score)[:25]]; return
    L = json.loads(subprocess.run(['node', G + '/tools/lines.mjs', G + '/src/data/case1.js'], capture_output=True, check=True, text=True).stdout); OLD = json.loads(re.search(r'VOX = (.*);', open(G + '/src/gen/vox.js').read())[1]); tape = {}
    def old(k):
        p, a, d = OLD[k]
        if p not in tape: x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{G}/public/som/voz_{p}.mp3', '-f', 'f32le', '-ac', '1', '-ar', str(OUT), '-'], check=True, capture_output=True).stdout, 'f4').astype('f8'); c = int(np.argmax(np.abs(x[:OUT]) > .5)); tape[p] = (x, c)
        x, c = tape[p]; return x[c + int(a * OUT):c + int((a + d) * OUT)].copy()
    todo = {f'{w}|{t}': best[f'{w}|{t}'] for p, w, m, t in L if w not in KEEP}
    with Pool(4) as po: made = dict(zip(todo, po.map(finish, todo.values(), 8)))
    idx, packs = {}, {}
    for p, w, m, t in L:
        k = f'{w}|{t}'; a = old(k) if w in KEEP else made[k]; y = packs.setdefault(p, [np.zeros(int(.05 * OUT)), np.r_[.95 * np.ones(5), -.95 * np.ones(5)], np.zeros(int(.25 * OUT))]); pos = sum(map(len, y)); idx[k] = [p, round(pos / OUT - .05, 3), round(len(a) / OUT, 3)]; y += [a, np.zeros(int(.12 * OUT))]
    new = {}
    for p, y in packs.items(): y = np.concatenate(y); f = f'{ROOT}/pack.wav'; sf.write(f, y, OUT); o = f'{ROOT}/voz_{p}.mp3'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f, '-ac', '1', '-b:a', '72k', '-map_metadata', '-1', o], check=True); print(p, round(len(y) / OUT), 's', os.path.getsize(o) // 1024, 'KB'); new[o] = f'{G}/public/som/voz_{p}.mp3'
    for a, b in new.items(): os.replace(a, b)
    open(G + '/src/gen/vox.js', 'w').write('// made by tools/voz/pack.py: "who|line" -> [pack, start, length] in seconds after the opening click\nexport const VOX = ' + json.dumps(idx, ensure_ascii=False, separators=(',', ':')) + ';\n'); b = [best[k] for k in todo]; print('mos', np.mean([r['mos'] for r in b]), 'heard', np.mean([r['heard'] for r in b]), 'sh', np.mean([r['sh'] for r in b]), 'swallowed', np.mean([r['pt'] for r in b]))
if __name__ == '__main__': main()
