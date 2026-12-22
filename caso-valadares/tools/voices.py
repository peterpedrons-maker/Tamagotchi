"""Dubs the case: every line of tools/lines.mjs read by a synthetic cast (Kokoro 82M, Apache 2.0), one mp3 pack per conversation.
usage: python3 voices.py <folder with kokoro-v1.0.onnx and voices-v1.0.bin> <cache folder> [folder with sherpa-onnx whisper, to check each line]
Each voice is a blend of Kokoro's styles; `pitch` also moves the formants, `mood` shades speed and tone."""
import sys, os, re, json, hashlib, subprocess, difflib, unicodedata, numpy as np, soundfile as sf
from multiprocessing import Pool
HERE = os.path.dirname(os.path.abspath(__file__)); D, CACHE = sys.argv[1:3]; ASR = sys.argv[3] if len(sys.argv) > 3 else None; SR = 24000; os.makedirs(CACHE, exist_ok=True)
CAST = {  # styles, speed, pitch, how much the mood moves it, eq
    'iris': ('pf_dora:.6,bf_emma:.4', 1.02, .975, .6), 'lia': ('pf_dora:.6,jf_alpha:.4', 1.12, 1.01, 1.2), 'celeste': ('pf_dora:.6,af_kore:.4', .93, .955, .9),
    'otavio': ('pm_alex:.65,am_puck:.35', 1.08, 1.05, 1.3), 'severino': ('pm_alex:.6,bm_george:.4', .95, .985, .5), 'barros': ('pm_santa:.6,am_onyx:.4', 1.04, .935, 1.1), 'augusto': ('pm_santa:.55,bm_daniel:.45', .92, .93, .9), 'narra': ('pm_alex:.5,bm_fable:.5', .94, .96, 0)}
MOOD = {'neutral': (0, 0), 'happy': (.05, .025), 'sad': (-.09, -.025), 'nervous': (.09, .02), 'surprised': (.05, .045), 'suspicious': (-.06, -.02), 'angry': (.05, .01)}
SAY = [(r'21h(\d\d)', r'vinte e uma e \1'), (r'22h(\d\d)', r'vinte e duas e \1'), (r'e 05\b', 'e cinco'), (r'e 10\b', 'e dez'), (r'e 15\b', 'e quinze'), (r'e 30\b', 'e trinta'), (r'e 35\b', 'e trinta e cinco'), (r'e 40\b', 'e quarenta'), (r'e 45\b', 'e quarenta e cinco'), (r'\b19(\d\d)', r'mil novecentos e \1'), (r'e 09\b', 'e nove'), (r'\b23\b', 'vinte e três'), (r'\b26\b', 'vinte e seis'), (r'\b39\b', 'trinta e nove'), (r'\b48\b', 'quarenta e oito'), (r'\b50\b', 'cinquenta'), (r'\b57\b', 'cinquenta e sete'),
       (r'\bDr\.', 'doutor'), (r'\bSr\.', 'senhor'), (r'\bV\. Valadares', 'Vê Valadares'), (r'\bV\.\?', 'Vê?'), (r'd’água', 'dágua'), (r'[“”]', ''), (r'^…', ''), (r'\.? ?… ?', '... '), (r'Cattleya', 'catléia'), (r'\?!', '?')]
def spoken(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return re.sub(r'\s+', ' ', t).strip()
norm = lambda s: re.sub(r'[^a-z0-9 ]', '', unicodedata.normalize('NFD', s.lower().replace('-', ' ')).encode('ascii', 'ignore').decode()).split()
def init():
    global K, R; import onnxruntime as ort; from kokoro_onnx import Kokoro
    o = ort.SessionOptions(); o.intra_op_num_threads = 1; K = Kokoro.from_session(ort.InferenceSession(D + '/kokoro-v1.0.onnx', o), D + '/voices-v1.0.bin'); R = None
    if ASR: import sherpa_onnx; m = ASR + '/small-'; R = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=m + 'encoder.int8.onnx', decoder=m + 'decoder.int8.onnx', tokens=m + 'tokens.txt', language='pt', task='transcribe', num_threads=1)
def hear(a, t):
    if not R: return 1, ''
    s = R.create_stream(); s.set_option('max_tokens_per_second', '12'); s.accept_waveform(SR, a); R.decode_stream(s); x, y = ''.join(norm(t)), ''.join(norm(s.result.text)); return difflib.SequenceMatcher(None, x, y, False).ratio(), s.result.text
def key(L):
    pack, who, mood, text = L; ds, dp = MOOD.get(mood, (0, 0)); feel = CAST[who][3]; return f'{CACHE}/' + hashlib.md5(json.dumps([spoken(text), CAST[who], ds * feel, dp * feel, TAKE.get(text, 1)]).encode()).hexdigest()[:16]
# very short lines come out mumbled on their own: they are read after another sentence, which is cut off. line -> [sentence before, speed factor]; chosen by takes()
TAKES = f'{HERE}/takes.json'; TAKE = json.load(open(TAKES)) if os.path.exists(TAKES) else {}
def read(lead, t, st, v):
    a, sr = K.create((lead + ' ' + t).strip(), voice=st, speed=v, lang='pt-br'); assert sr == SR
    if lead: # cut in the middle of the longest rest near where the first sentence ends
        w = 240; e = np.array([np.sqrt((a[i:i + w] ** 2).mean()) for i in range(0, len(a) - w, w)]); q = e < max(.004, e.max() * .035); on = np.where(~q)[0]; runs, i = [], on[0]
        while i < on[-1]:
            if q[i]:
                j = i
                while q[j]: j += 1
                runs.append((j - i, i, j)); i = j
            i += 1
        if runs: n, i, j = max(runs); a = a[max(0, j * w - 700):]
    return a
def takes(L):
    pack, who, mood, text = L; styles, speed, pitch, feel = CAST[who]; t = spoken(text); best = [0, '', 1, '']; st = sum(float(g) * K.get_voice_style(n) for n, g in (p.split(':') for p in styles.split(','))).astype('f4')
    for lead in ('Muito bem.', 'Está certo.', 'Eu entendi.', 'Boa noite.'):
        for k in (.88, 1.):
            a = read(lead, t, st, speed / pitch * k); d = len(a) / SR; q, h = hear(np.r_[np.zeros(4000, 'f4'), a, np.zeros(4000, 'f4')], t)
            if .25 + len(t) * .03 < d < 1.2 + len(t) * .10 and q > best[0]: best = [round(q, 2), lead, k, h]
            if best[0] > .97: return text, best
    return text, best
def one(L):
    pack, who, mood, text = L; styles, speed, pitch, feel = CAST[who]; ds, dp = MOOD.get(mood, (0, 0)); t = spoken(text); f = key(L)
    if os.path.exists(f + '.wav'): return f + '.wav'
    st = sum(float(g) * K.get_voice_style(n) for n, g in (p.split(':') for p in styles.split(','))).astype('f4'); p = pitch * (1 + dp * feel); lead, k = TAKE.get(text, ['', 1])
    a = read(lead, t, st, float(np.clip(speed * (1 + ds * feel) / p * k, .6, 1.6))); sf.write(f + '.raw.wav', a, SR)
    eq = 'highpass=f=75,equalizer=f=260:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1.2:g=1.5' + (',lowpass=f=7600' if who in ('augusto', 'narra') else '')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f + '.raw.wav', '-af', f'asetrate={int(SR * p)},aresample={SR},{eq},acompressor=threshold=-20dB:ratio=2.6:attack=8:release=140:makeup=1.5,deesser=i=.25', '-ar', str(SR), f + '.wav'], check=True); os.remove(f + '.raw.wav'); return f + '.wav'
def check(L):
    f = key(L)
    if not os.path.exists(f + '.json'): a, _ = sf.read(f + '.wav', dtype='float32'); q, h = hear(a, spoken(L[3])); json.dump([round(q, 3), h], open(f + '.json', 'w'))
    return json.load(open(f + '.json'))
def main():
    L = json.loads(subprocess.run(['node', HERE + '/lines.mjs', HERE + '/../src/data/case1.js'], capture_output=True, check=True, text=True).stdout)
    with Pool(4, init) as p:
        F = p.map(one, L, 4)
        if ASR: Q = p.map(check, L, 4); [print(q, l[1], '|', l[3], '|', h) for (q, h), l in sorted(zip(Q, L), key=lambda x: x[0][0])[:30]]; print('understood', np.mean([q for q, _ in Q]))
        if ASR and '--takes' in sys.argv:
            W = [l for (q, _), l in zip(Q, L) if q < .86 and len(l[3]) < 24 and not re.search(r'\d', l[3])]; T = dict(p.imap_unordered(takes, W)); [print(k, v) for k, v in T.items()]; old = {l[3]: q for (q, _), l in zip(Q, L)}
            TAKE.update({k: v[1:3] for k, v in T.items() if v[0] > old[k] + .04}); json.dump(TAKE, open(TAKES, 'w'), ensure_ascii=False, indent=0); return print('run again to use the new takes')
    idx, packs = {}, {}
    for (pack, who, mood, t), f in zip(L, F):
        a, _ = sf.read(f); on = np.where(np.abs(a) > .006)[0]; a = a[max(0, on[0] - 480):on[-1] + 1900]; w = int(.4 * SR); e = np.sqrt(np.convolve(a ** 2, np.ones(w) / w, 'same')); a = a * .135 / np.percentile(e, 80); a = np.tanh(a * 1.05); a[:240] *= np.linspace(0, 1, 240); a[-900:] *= np.linspace(1, 0, 900)
        y = packs.setdefault(pack, [np.zeros(int(.05 * SR)), np.r_[.95 * np.ones(5), -.95 * np.ones(5)], np.zeros(int(.25 * SR))]); pos = sum(map(len, y)); idx[f'{who}|{t}'] = [pack, round(pos / SR - .05, 3), round(len(a) / SR, 3)]; y += [a, np.zeros(int(.12 * SR))]
    for k, y in packs.items():
        y = np.concatenate(y); sf.write(CACHE + '/pack.wav', y, SR); o = f'{HERE}/../public/som/voz_{k}.mp3'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', CACHE + '/pack.wav', '-ac', '1', '-b:a', '56k', '-map_metadata', '-1', o], check=True); print(k, round(len(y) / SR), 's', os.path.getsize(o) // 1024, 'KB')
    with open(HERE + '/../src/gen/vox.js', 'w') as f: f.write('// made by tools/voices.py: "who|line" -> [pack, start, length] in seconds after the opening click\nexport const VOX = ' + json.dumps(idx, ensure_ascii=False, separators=(',', ':')) + ';\n')
if __name__ == '__main__': main()
