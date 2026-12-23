# dub.py ROOT MODE jobs.json threads batch [temp]: MODE clone = Base; guide = VoiceDesign that goes on in the voice of the reference and also follows the stage direction
import torch,time,sys,json,os,types,numpy as np,soundfile as sf,fast
S,MODE,J,TH,B=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]); torch.set_num_threads(TH)
from qwen_tts import Qwen3TTSModel
load=lambda n: Qwen3TTSModel.from_pretrained(f'{S}/{n}',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
jobs=[j for j in json.load(open(J)) if not os.path.exists(j['out'])]; m=None; P={}
def cut(j): a,sr=sf.read(j['ref'],dtype='float32'); return a,sr
need={j['ref']:j for j in jobs if not os.path.exists(j['ref']+'.pt')}
if need:
    b=load('Base')
    for r,j in need.items(): torch.save(b.create_voice_clone_prompt(ref_audio=cut(j),ref_text=j['ref_text'])[0].__dict__,r+'.pt')
    if MODE=='clone': m=b
    else: del b
from qwen_tts.inference.qwen3_tts_model import VoiceClonePromptItem as It
for j in jobs: P.setdefault(j['ref'],It(**torch.load(j['ref']+'.pt',weights_only=False)))
m=m or load('Base' if MODE=='clone' else 'VoiceDesign'); fast.install(m.model); M=m.model
if MODE!='clone':
    M.tts_model_type='base'; g=M.generate; cur={}
    def gen(**k): return g(instruct_ids=[m._tokenize_texts([m._build_instruct_text(i)])[0] for i in cur['i']],**k)
    M.generate=gen; M.generate_speaker_prompt=lambda p:[None]*len(p['ref_code'])
T=M.speech_tokenizer; dec=T.decode
def one_by_one(L): r=[dec([c]) for c in L]; return [w[0] for w,_ in r],r[0][1]   # sixteen long lines at once would not fit in memory
T.decode=one_by_one
jobs.sort(key=lambda j:len(j['text'])); t0=time.time(); tot=0; i=0
while i<len(jobs):
    n=1
    while n<B and i+n<len(jobs) and (n+1)*(len(jobs[i+n]['text'])+90)<=2100: n+=1
    b=jobs[i:i+n]; torch.manual_seed(b[0].get('seed',0)+i)
    if MODE!='clone': cur['i']=[j['instruct'] for j in b]
    w,sr=m.generate_voice_clone(text=[j['text'] for j in b],language=['Portuguese']*len(b),voice_clone_prompt=[P[j['ref']] for j in b],max_new_tokens=int(50+max(len(j['text']) for j in b)*1.35),**({'temperature':float(sys.argv[6])} if len(sys.argv)>6 else {}))
    for j,a in zip(b,w): sf.write(j['out']+'.tmp.wav',a,sr); os.replace(j['out']+'.tmp.wav',j['out']); tot+=len(a)/sr
    i+=n; print(i,'/',len(jobs),'audio',round(tot),'s wall',round(time.time()-t0),flush=True)
