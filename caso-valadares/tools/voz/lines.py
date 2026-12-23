"""lines.py ROOT : writes ROOT/full/g.json and h.json, two takes of every line, for dub.py ROOT guide.
(Its clone mode sounds a little smoother but drifts into the accent of Portugal: final s as sh, swallowed vowels. The guided one keeps the Brazilian accent of the reference.)
ROOT holds VoiceDesign/ and Base/ (Qwen3-TTS 1.7B) and refs.json: {who: [reference.wav, what it says as spelled by say.br]}. References were designed with gen.py from CAST."""
import json, re, sys, os, hashlib, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from cast import CAST, BR; from say import br
src=open(H+'/../voices.py').read(); ns={'re':re}; exec(src[src.index('SAY = ['):src.index('def acted(t)')],ns); exec(src[src.index('def acted(t)'):src.index("U = 'zero")],ns); acted,plain=ns['acted'],ns['plain']
MOOD={'neutral':'Relaxed and dry, everyday conversation.','happy':'Amused, smiling while speaking, playful and warm.','sad':'Quiet and hurt, the voice sinks, holding back emotion.','nervous':'Nervous and hurried, caught off guard, trying to hide it.','surprised':'Truly surprised, the voice jumps up.','suspicious':'Guarded and sly, lowered voice, choosing the words, insinuating.','angry':'Angry but controlled, sharp and cutting.'}
P=' Natural everyday conversational pace, relaxed and expressive, like a skilled actor in a Brazilian film, not reading aloud.'
def spoken(t): t=re.sub(r'\s*\|[\s|]*',' … ',acted(t)); return br(re.sub(r'\s+',' ',re.sub(r'^[ …]+|[ …]+$','',t)) or t)
instr=lambda w,m: CAST[w][0]+BR+P+' '+MOOD[m]

if __name__ == '__main__':
    S = sys.argv[1]; os.makedirs(S + '/full', exist_ok=True); R = json.load(open(S + '/refs.json')); L = json.loads(subprocess.run(['node', H + '/../lines.mjs', H + '/../../src/data/case1.js'], capture_output=True, check=True, text=True).stdout); G = []; H2 = []; seen = set()
    for p, w, m, t in L:
        if w == 'iris' or (w, t) in seen: continue
        seen.add((w, t)); k = hashlib.md5((w + '|' + t).encode()).hexdigest()[:14]; j = dict(who=w, mood=m, raw=t, plain=plain(acted(t)), text=spoken(t), ref=R[w][0], ref_text=R[w][1], instruct=instr(w, m)); G.append({**j, 'out': f'{S}/full/{k}_g.wav', 'seed': 23}); H2.append({**j, 'out': f'{S}/full/{k}_h.wav', 'seed': 57})
    json.dump(G, open(S + '/full/g.json', 'w')); json.dump(H2, open(S + '/full/h.json', 'w'))
