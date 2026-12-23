# python gen.py ROOT jobs.json threads : [{out,text,instruct,(ref,ref_text)}], VoiceDesign, batched by length
import torch, time, sys, json, os, numpy as np, soundfile as sf
S,J,TH=sys.argv[1],sys.argv[2],int(sys.argv[3]); B=int(sys.argv[4]) if len(sys.argv)>4 else 6; torch.set_num_threads(TH)
from qwen_tts import Qwen3TTSModel; import fast
m=Qwen3TTSModel.from_pretrained(S+'/VoiceDesign',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa'); fast.install(m.model)
jobs=[j for j in json.load(open(J)) if not os.path.exists(j['out'])]; jobs.sort(key=lambda j:len(j['text'])); t0=time.time(); tot=0
for i in range(0,len(jobs),B):
    b=jobs[i:i+B]; torch.manual_seed(b[0].get('seed',0)+i); n=max(len(j['text']) for j in b)
    w,sr=m.generate_voice_design(text=[j['text'] for j in b],language=['Portuguese']*len(b),instruct=[j['instruct'] for j in b],max_new_tokens=int(50+n*1.35))
    for j,a in zip(b,w): sf.write(j['out']+'.tmp.wav',a,sr); os.replace(j['out']+'.tmp.wav',j['out']); tot+=len(a)/sr
    print(i+len(b),'/',len(jobs),'audio',round(tot),'s','wall',round(time.time()-t0),flush=True)
