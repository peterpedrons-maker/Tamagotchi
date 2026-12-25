"""Dubs the case: every line of tools/lines.mjs acted by a synthetic cast (Supertonic 3, MIT code, OpenRAIL-M weights), one mp3 pack per conversation.
usage: [CASE=2] python3 voices.py <folder of sherpa-onnx-supertonic-3-tts-int8> <cache folder> <folder with sherpa-onnx whisper small> [--again] [--only <pack>]
Each person has a voice of their own. Every line is read a few times; the liveliest take that whisper still understands is kept. ACT holds the stage directions."""
import sys, os, re, json, hashlib, subprocess, difflib, unicodedata, numpy as np, soundfile as sf
from multiprocessing import Pool
HERE = os.path.dirname(os.path.abspath(__file__)); D, CACHE, ASR = sys.argv[1:4]; SR = 44100; OUT = 32000; TAKES = 3; STEPS = 12; CASE = os.environ.get('CASE', '1'); PRE = '' if CASE == '1' else f'c{CASE}_'; VOXF = HERE + '/../src/gen/vox' + ('' if CASE == '1' else CASE) + '.js'; os.makedirs(CACHE, exist_ok=True)
CAST = {  # voice, speed, how far the melody should move (semitones), eq
    'iris': (0, 1.10, 8, ''), 'lia': (1, 1.17, 12, ''), 'celeste': (4, 1.04, 9, ',equalizer=f=220:t=q:w=1:g=1.5'), 'otavio': (5, 1.10, 12, ''),
    # chapter 2: a voice heard before is made another person's by its size (pitch and throat together)
    'leta': (2, 1.02, 8, ',asetrate=42556,aresample=44100,atempo=1.0363'), 'jussara': (3, 1.03, 12, ''), 'tonico': (5, 1.13, 12, ',asetrate=47408,aresample=44100,atempo=0.9302'), 'vidal': (7, 1.05, 9, ',asetrate=46746,aresample=44100,atempo=0.9434'), 'anacleto': (9, 1.10, 11, ',asetrate=46305,aresample=44100,atempo=0.9524'), 'fausto': (8, 1.02, 11, ',asetrate=41895,aresample=44100,atempo=1.0526'),
    # chapter 3: the standing cast comes back, each a size larger or smaller
    'custodia': (4, 1.02, 9, ',asetrate=41013,aresample=44100,atempo=1.0753'), 'norma': (1, 1.09, 11, ',asetrate=42336,aresample=44100,atempo=1.0417'), 'olimpia': (3, .99, 11, ',asetrate=45864,aresample=44100,atempo=0.9615'), 'heitor': (9, 1.0, 12, ',asetrate=42116,aresample=44100,atempo=1.0471'), 'inacio': (5, 1.12, 12, ',asetrate=45423,aresample=44100,atempo=0.9709'), 'aristeu': (7, 1.02, 11, ',asetrate=41454,aresample=44100,atempo=1.0638'),
    # chapter 4: the star of the radio and the widow next door are the same voice, one of them a size larger and tired
    'gloria': (3, 1.05, 14, ',asetrate=45423,aresample=44100,atempo=0.9709'), 'eulalia': (3, .95, 8, ',asetrate=41895,aresample=44100,atempo=1.0526'), 'filo': (2, 1.06, 11, ',asetrate=46746,aresample=44100,atempo=0.9434'), 'abilio': (8, 1.06, 10, ',asetrate=42777,aresample=44100,atempo=1.0309'), 'pericles': (9, 1.0, 10, ',asetrate=41454,aresample=44100,atempo=1.0638'), 'jovino': (5, 1.14, 13, ',asetrate=46746,aresample=44100,atempo=0.9434'), 'quirino': (5, 1.0, 9, ',asetrate=40131,aresample=44100,atempo=1.0989'),
    'severino': (7, .98, 7, ',equalizer=f=180:t=q:w=1:g=1'), 'barros': (6, 1.10, 11, ',equalizer=f=160:t=q:w=1:g=1.5'), 'augusto': (9, .98, 9, ''), 'narra': (8, 1.0, 8, ''),
}
MOOD = {'neutral': (0, 0), 'iris': (0, 0), 'happy': (.04, 2), 'sad': (-.09, -1.5), 'nervous': (.06, 2), 'surprised': (.03, 4), 'suspicious': (-.04, -1), 'angry': (.03, 3)}  # speed, melody
SAY = [(r'21h(\d\d)', r'vinte e uma e \1'), (r'22h(\d\d)', r'vinte e duas e \1'), (r'e 05\b', 'e cinco'), (r'e 10\b', 'e dez'), (r'e 15\b', 'e quinze'), (r'e 30\b', 'e trinta'), (r'e 35\b', 'e trinta e cinco'), (r'e 40\b', 'e quarenta'), (r'e 45\b', 'e quarenta e cinco'), (r'\b19(\d\d)', r'mil novecentos e \1'), (r'e 09\b', 'e nove'), (r'\b23\b', 'vinte e três'), (r'\b26\b', 'vinte e seis'), (r'\b39\b', 'trinta e nove'), (r'\b48\b', 'quarenta e oito'), (r'\b50\b', 'cinquenta'), (r'\b57\b', 'cinquenta e sete'),
       (r'\b20h\b', 'vinte horas'), (r'\b13 de', 'treze de'), (r'\bo V\.', 'o Vê'), (r'\b[Ll]ote 6', 'lote seis'), (r'\b[Ll]ote 7', 'lote sete'), (r'\b[Ll]ote 8', 'lote oito'), (r'\b7\b', 'sete'), (r'\b8\b', 'oito'), (r'Seu V\.(?=$| [A-ZÀ-Ú])', 'Seu Vê.'), (r'Seu V\.', 'Seu Vê'), (r'Dona V\.', 'Dona Vê'), (r'\(\?\)', ''), (r'\bra…', 'ra,'), (r'novecentos e 12', 'novecentos e doze'), (r'novecentos e 40', 'novecentos e quarenta'), (r'novecentos e 60', 'novecentos e sessenta'),
       (r'\bDr\.', 'doutor'), (r'\bSr\.', 'senhor'), (r'\bV\. Valadares', 'Vê Valadares'), (r'\bV\.\?', 'Vê?'), (r'’', "'"), (r'[“”]', ''), (r'\bhall\b', 'ról'), (r'Cattleya', 'catléia'), (r'\?!', '?!')]
# stage directions: what is written -> how it is played. | is a beat, a fifth of a second (the model's own <sigh> and <breath> are read aloud by some voices, so they are not used)
ACT = [
    ('Chove como se', '| Chove como se'), ('E a Estrela de Minas, o diamante', '| E a Estrela de Minas, o diamante'), ('Sobrou a família.', '|| Sobrou a família.'),
    ('Ajudaria muito! …Isso', 'Ajudaria muito! || Isso'), ('soou? Risca. Risca isso', 'soou? | Risca. Risca isso'), ('Inteirinha. Ficou ótima', 'Inteirinha. | Ficou ótima'), ('Áries: evite', '| Áries: evite'), ('Ah. Essa carta.', 'Ah. || Essa carta.'), ('Não, me empresta dois', '| Não, me empresta dois'), ('E nada. Nunca vi', 'E nada. | Nunca vi'), ('Hoje está em dó maior.', '| Hoje está em dó maior. |'),
    ('E o mordomo, que é mordomo', '| E o mordomo, || que é mordomo'), ('Principalmente no bolo', '| Principalmente no bolo'), ('Não entendi, mas', '| Não entendi, mas'), ('Ou tarde. Meu', 'Ou tarde. | Meu'), ('O bolo vai ter que esperar. Eu', 'O bolo vai ter que esperar. || Eu'), ('Aí riu mais um pouco', '| Aí riu mais um pouco'), ('E não era eu.', '|| E não era eu.'), ('nenhum remorso… Faz', 'nenhum remorso. || Faz'), ('O delegado gente, não', '| O delegado gente, não'), ('Vou precisar de um formulário maior.', 'Vou precisar de um formulário maior. |'), ('É prova. Não', 'É prova. || Não'), ('A vítima?', 'A… vítima?'),
    ('Que dedicação. Que', 'Que dedicação. || Que'), ('o brinde. Às vinte', 'o brinde. | Às vinte'), ('Fica. Dá um', 'Fica. | Dá um'), ('…Eu arrumei', 'Eu arrumei'), ('Você teria coragem', '| Você teria coragem'), ('Então ele leu isso hoje.', 'Então ele leu isso hoje. ||'), ('Quatro? Mas eu… eu', 'Quatro? | Mas eu… || eu'), ('quarenta pessoas. Sim', 'quarenta pessoas. || Sim'), ('Onde você… Ah.', 'Onde você… || Ah. |'), ('consertar. Ou queimar', 'consertar. || Ou queimar'), ('Doze contos. Ah, meu filho.', 'Doze contos. Ah, meu filho. |'), ('inspetor. Por favor', 'inspetor. | Por favor'), ('Ou eram. Olhe', '| Ou eram. Olhe'), ('dormindo… pensei', 'dormindo… || pensei'), ('Setembro, detetive. Setembro', 'Setembro, detetive. | Setembro'), ('Disse que eu estava bonita', '|| Disse que eu estava bonita'), 
    ('o direito de… arejar', 'o direito de… || arejar'), ('Aos quarenta, é', '|| Aos quarenta, é'), ('Isso é… uma', 'Isso é… || uma'), ('De jogo! Isso.', 'De jogo! | Isso.'), ('Está bem. Às', 'Está bem. | Às'), ('Ele me levava', '| Ele me levava'), ('santa mãe? …Estou', 'santa mãe? ||| Estou'), ('Já tentei. Não', 'Já tentei. || Não'), ('Eu contei. Vinte e oito. Vinte', 'Eu contei. | Vinte e oito. || Vinte'), ('estou de luto. Pelo', 'estou de luto. || Pelo'), ('E, se eu souber', '| E, se eu souber'), ('Meio molhado', '| Meio molhado'),
    ('detetive. Limpou os pés', 'detetive. || Limpou os pés'), ('Se não for, também', '|| Se não for, também'), ('Alguém parou com ele', '|| Alguém parou com ele'), ('Do doutor. Estavam', 'Do doutor. | Estavam'), ('É uma técnica', '|| É uma técnica'), ('Ele ofereceu a porta', '|| Ele ofereceu a porta'), ('E, se vi, espanei', '|| E, se vi, espanei'), ('trovão. …Não. É', 'trovão. ||| Não. | É'), ('Se contar, eu nego', '| Se contar, eu nego'), ('Lá fora, eu', '|| Lá fora, eu'), ('Sempre chutou', '| Sempre chutou'), ('Estavam um horror', '|| Estavam um horror'), ('É o único nesta casa', '| É o único nesta casa'), ('O mundo está acabando', '|| O mundo está acabando'),
    ('…Já cortaram', 'Já cortaram'), ('Quatro doses. Eu', 'Quatro doses. | Eu'), ('Nunca disse que estava', '|| Nunca disse que estava'), ('Vê? Não faço', 'Vê? || Não faço'),
]
if CASE == '2': ACT = [
    ('Ele acaba de facilitar', '| Ele acaba de facilitar'), ('Está certo. Eu também contava', '|| Está certo. Eu também contava'), ('lote oito. …', 'lote oito. || '), ('sobre… reservas', 'sobre… || reservas'), ('Do ângulo! Eu', '| Do ângulo! Eu'), ('Um… cabide', 'Um… || cabide'), ('Não vou, não', '|| Não vou, não'), ('Uma… perdão… uma', 'Uma… | perdão… || uma'), ('Conheço essa… perdão', 'Conheço essa… || perdão'),
    ('Um homem… completo', 'Um homem… || completo'), ('Quer dizer… ninguém', 'Quer dizer… || ninguém'), ('Era grande?', '||| Era grande?'), ('Ele… treinava', 'Ele… || treinava'), ('Vou… ter uma', 'Vou… | ter uma'), ('Que horas são', '|| Que horas são'), ('É a emoção', '|| É a emoção'), ('Pronto. Quem tirou', '||| Pronto. Quem tirou'), ('Posso dizer de novo', '|| Posso dizer de novo'), ('e eu assinei. Detetive', 'e eu assinei. || Detetive'), ('Violeta. Pode', '| Violeta. | Pode'),
]
if CASE == '3':
    SAY = [(r'uma \.32', 'uma trinta e dois'), (r'E, F P, T O Z, L P E D', 'É. Éfe, pê. Tê, ó, zê. Éle, pê, é, dê'), (r'E, F P, T O Z', 'É. Éfe, pê. Tê, ó, zê'), (r'\bP, G e M\.', 'Pê, gê e eme.'), (r'dá M\.', 'dá eme.'), (r'\bB\. Prata', 'Bê Prata')] + SAY + [(r'\b\d\d?\b', lambda m: words(m[0]))]
    ACT = [('Ontem foi quinta. Eu', 'Ontem foi quinta. | Eu'), ('Deixe na bandeja', '|| Deixe na bandeja'), ('Eu disse chave? Eu disse fé', 'Eu disse chave? ||| Eu disse fé'), ('Está atrasado', '|| Está atrasado'), ('Uma unidade de paz', '|| Uma unidade de paz'), ('A casa.', '| A casa.'), ('Era o cunhado. Vinte minutos da minha vida, e', 'Era o cunhado. | Vinte minutos da minha vida, || e'), ('É uma blusa?', '||| É uma blusa?'), ('Um estoico', '| Um estoico'), ('Uma quantidade', '|| Uma quantidade'), ('Isto é uma luva', '| Isto é uma luva'), ('Estava de gravata', '|| Estava de gravata'), ('com mais fita', '|| com mais fita'), ('Só não vendi o nome', '|| Só não vendi o nome'), ('Até parado', '|| Até parado'), ('Fez bem. Trouxe?', 'Fez bem. ||| Trouxe?'), ('Então ainda não', '|| Então ainda não'), ('Era marmelada?', '||| Era marmelada?'), ('Até lá é quiabo', '|| Até lá é quiabo'), ('Menos pamonha', '|| Menos pamonha'), ('Milagre?', '|| Milagre?'), ('O senhor está de pé', '| O senhor está de pé'), ('É um cabide', '| É um cabide'), ('Eu lhe dei alta', '|| Eu lhe dei alta'), ('Nem eu.', '|| Nem eu.')]
if CASE == '4':
    SAY = [(r'CARRO FERVEU PT VOU ATRAS PELA ESTRADA PT SENHORITA JA COMEU INTERROGACAO BARROS\.', 'Carro ferveu. Ponto. Vou atrás pela estrada. Ponto. Senhorita já comeu? Barros.'), (r'\(tosse\. pausa\. tosse\.\)', 'Ai, ai.'), (r'\([^)]*\) ?', ''), (r'ROdolfo|RodOLfo', 'Rodolfo'), (r'menTIra', 'mentira'), (r'\bMIM\b', 'mim'), (r'\bQUATRO\b', 'Quatro'), (r'\bPONTO\b', 'Ponto'), (r'\bQUEM\b', 'Quem'), (r'\bPORTA\b', 'porta'), (r'três seg…', 'três segue.'), (r'\b(1[01])\d\b(?=)', lambda m: 'cento e ' + words(m[0][1:]))] + SAY + [(r'\b\d\d?\b', lambda m: words(m[0]))]
    ACT = [('Lã, hortelã', '| Lã, hortelã'), ('Batatas barrocas', '||| Batatas barrocas'), ('Por motivos técnicos', '|| Por motivos técnicos'), ('Quatro minutos.', 'Quatro minutos. ||'), ('Moderno. Lamento', 'Moderno. || Lamento')]
def acted(t):
    for a, b in SAY: t = re.sub(a, b, t)
    for a, b in ACT:
        if a in t: t = t.replace(a, b, 1)
    return re.sub(r'\s+', ' ', re.sub(r'^…|(?<=[.!?|>]) ?…', ' ', t)).strip()
plain = lambda t: re.sub(r'\s+', ' ', t.replace('|', ' ')).strip()
U = 'zero um dois três quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove'.split(); T10 = 'x x vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split()
def words(n):  # whisper writes numbers as digits
    n = int(n); return U[n] if n < 20 else T10[n // 10] + (' e ' + U[n % 10] if n % 10 else '') if n < 100 else 'mil novecentos' + (' e ' + words(n % 100) if n % 100 else '') if 1900 <= n < 2000 else str(n)
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', re.sub(r'\d+', lambda m: words(m[0]), s.lower()).replace('uma', 'um').replace('duas', 'dois')).encode('ascii', 'ignore').decode())
def init():
    global V, R, so; import sherpa_onnx as so; m = D + '/'
    V = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=m + 'duration_predictor.int8.onnx', text_encoder=m + 'text_encoder.int8.onnx', vector_estimator=m + 'vector_estimator.int8.onnx', vocoder=m + 'vocoder.int8.onnx', tts_json=m + 'tts.json', unicode_indexer=m + 'unicode_indexer.bin', voice_style=m + 'voice.bin'), num_threads=1)))
    w = ASR + '/small-'; R = so.OfflineRecognizer.from_whisper(encoder=w + 'encoder.int8.onnx', decoder=w + 'decoder.int8.onnx', tokens=w + 'tokens.txt', language='pt', task='transcribe', num_threads=1)
def hear(a, t):
    s = R.create_stream(); s.set_option('max_tokens_per_second', '14'); s.accept_waveform(SR, np.r_[np.zeros(9000, 'f4'), a, np.zeros(9000, 'f4')]); R.decode_stream(s); return difflib.SequenceMatcher(None, norm(plain(t)), norm(s.result.text), False).ratio(), s.result.text
def tune(a):  # pitch of the voiced parts, every 20 ms
    w, h, o = int(.04 * SR), int(.02 * SR), []
    for i in range(0, len(a) - w, h):
        x = a[i:i + w] * np.hanning(w)
        if np.sqrt((x ** 2).mean()) < .012: continue
        r = np.fft.irfft(np.abs(np.fft.rfft(x, 2 * w)) ** 2); lo, hi = int(SR / 420), int(SR / 65); k = lo + int(np.argmax(r[lo:hi]))
        if r[k] > .45 * r[0]: o.append(12 * np.log2(SR / k / 100))
    return np.array(o)
def trim(a):
    on = np.where(np.abs(a) > .006)[0]; return a[max(0, on[0] - 700):on[-1] + 2600] if len(on) else a
def read(t, sid, speed):  # a line is read whole, so its melody holds together, unless a beat cuts it
    y = []
    for p in re.split(r'(\|(?:\s*\|)*)', t):
        if not p.strip(): continue
        if p.strip()[0] == '|': y.append(np.zeros(int(.2 * SR * p.count('|')), 'f4')); continue
        g = so.GenerationConfig(); g.sid = sid; g.num_steps = STEPS; g.speed = speed; g.extra = {'lang': 'pt'}; y.append(trim(np.array(V.generate(p.strip(), g).samples, 'f4')))
    return np.concatenate(y)
key = lambda L: f'{CACHE}/' + hashlib.md5(json.dumps([acted(L[3]), CAST[L[1]][:3], MOOD[L[2]], TAKES, STEPS]).encode()).hexdigest()[:16]
def one(L):
    pack, who, mood, text = L; f = key(L)
    if os.path.exists(f + '.json') and not ('--again' in sys.argv and json.load(open(f + '.json'))[0] < .95): return
    sid, speed, want, eq = CAST[who]; ds, dm = MOOD[mood]; t = acted(text); ask = t.rstrip().endswith('?') and not re.search(r'\b(quem|que|onde|quando|como|quanto|qual)\b[^.!?]*\?$', t.lower()); C = []
    for _ in range(TAKES):
        a = read(t, sid, speed * (1 + ds)); o = tune(a); s = -9 if len(o) < 4 else -abs(np.percentile(o, 92) - np.percentile(o, 8) - want - dm)
        if ask and len(o) > 12: s += float(np.clip(np.median(o[-5:]) - np.median(o[-14:-5]), -3, 3))  # yes/no questions go up at the end
        C.append((s, a))
    C.sort(key=lambda c: -c[0]); best = None
    for s, a in C:
        q, h = hear(a, t)
        if best is None or q > best[0] + .03: best = (q, h, a, s)
        if q > .94: break
    for k in (.92, 1.05, .86, 1., .95, .9) if best[0] < .95 else ():  # not clear enough: more takes, some slower
        a = read(t, sid, speed * (1 + ds) * k); q, h = hear(a, t)
        if q > best[0]: best = (q, h, a, 0)
        if q > .97: break
    sf.write(f + '.wav', best[2], SR); json.dump([round(best[0], 3), best[1], round(float(best[3]), 1)], open(f + '.json', 'w'))
def finish(L):
    f = key(L); eq = CAST[L[1]][3] + (',highpass=f=420,lowpass=f=3300,equalizer=f=1500:t=q:w=1:g=4,acrusher=bits=11:mix=.25' if L[0] == 'escritorio' and L[1] != 'iris' else ''); r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f + '.wav', '-af', f'highpass=f=65{eq},acompressor=threshold=-18dB:ratio=1.8:attack=12:release=180,deesser=i=.2,aresample={OUT}', '-f', 'f32le', '-ac', '1', '-'], check=True, capture_output=True).stdout
    a = np.frombuffer(r, 'f4').astype('f8'); w = int(.4 * OUT); c = np.r_[0, np.cumsum(np.r_[np.zeros(w // 2), a ** 2, np.zeros(w - w // 2)])]; e = np.sqrt(np.maximum(0, c[w:] - c[:-w])[:len(a)] / w); a = a * .135 / np.percentile(e[e > e.max() * .1], 70); a = np.where(np.abs(a) < .7, a, np.sign(a) * (.7 + .28 * np.tanh((np.abs(a) - .7) / .28))); a[:320] *= np.linspace(0, 1, 320); a[-1200:] *= np.linspace(1, 0, 1200); return a
def main():
    L = json.loads(subprocess.run(['node', HERE + '/lines.mjs', HERE + f'/../src/data/case{CASE}.js'], capture_output=True, check=True, text=True).stdout)
    for a, _ in ACT: assert '--only' in sys.argv or sum(a in acted_raw(l[3]) for l in L), 'no line has: ' + a
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None; L = [l for l in L if not only or l[0] == only]
    with Pool(3 if only else 4, init) as p:
        for i, _ in enumerate(p.imap_unordered(one, sorted(L, key=lambda l: -len(l[3])))): i % 20 == 19 and print(i + 1, flush=True)
    Q = [json.load(open(key(l) + '.json')) for l in L]; [print(q, l[1], '|', plain(acted(l[3])), '|', h) for (q, h, _), l in sorted(zip(Q, L), key=lambda x: x[0][0])[:34]]; print('understood', np.mean([q[0] for q in Q]))
    idx, packs = {}, {}
    for l in L:
        pack, who, _, t = l; a = finish(l); y = packs.setdefault(pack, [np.zeros(int(.05 * OUT)), np.r_[.95 * np.ones(5), -.95 * np.ones(5)], np.zeros(int(.25 * OUT))]); pos = sum(map(len, y)); idx[f'{who}|{t}'] = [PRE + pack, round(pos / OUT - .05, 3), round(len(a) / OUT, 3)]; y += [a, np.zeros(int(.12 * OUT))]
    for k, y in packs.items():
        y = np.concatenate(y); sf.write(CACHE + '/pack.wav', y, OUT); o = f'{HERE}/../public/som/voz_{PRE}{k}.mp3'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', CACHE + '/pack.wav', '-ac', '1', '-b:a', '64k', '-map_metadata', '-1', o], check=True); print(k, round(len(y) / OUT), 's', os.path.getsize(o) // 1024, 'KB')
    if only: old = json.loads(re.sub(r'^[^{]*', '', open(VOXF).read()).rstrip().rstrip(';')); idx = {**{k: v for k, v in old.items() if v[0] != PRE + only}, **idx}
    with open(VOXF, 'w') as f: f.write('// made by tools/voices.py: "who|line" -> [pack, start, length] in seconds after the opening click\nexport const VOX = ' + json.dumps(idx, ensure_ascii=False, separators=(',', ':')) + ';\n')
def acted_raw(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
if __name__ == '__main__': main()
