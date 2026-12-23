# rate.py ROOT list.json out.json threads : naturalness, voice likeness to the reference, words understood, pace, melody, and the accent: br = t/d before i said the Brazilian way, sh = s said as sh, pt = vowels swallowed as in Portugal
import sys,json,re,os,unicodedata,difflib,torch,numpy as np,soundfile as sf,librosa,sherpa_onnx as so
S=sys.argv[1]; TH=int(sys.argv[4]); torch.set_num_threads(TH); sys.path.insert(0,S+'/mos/SpeechMOS-1.2.0'); from tune import tune
from speechmos.utmos22.strong.model import UTMOS22Strong
U=UTMOS22Strong(); U.load_state_dict(torch.load(S+'/mos/utmos.pt',map_location='cpu',weights_only=True)); U.eval()
from transformers import Wav2Vec2ForCTC
W=Wav2Vec2ForCTC.from_pretrained(S+'/acc',torch_dtype=torch.float32).eval(); V={v:k for k,v in json.load(open(S+'/acc/vocab.json')).items()}
def accent(x,t):
    with torch.inference_mode(): i=W(torch.tensor((x-x.mean())/(x.std()+1e-7))[None]).logits.argmax(-1)[0].tolist()
    p=[V[k] for n,k in enumerate(i) if n==0 or i[n-1]!=k]; p=[k for k in p if k[0]!='<' and k!='|']; t=t.lower(); want=len(re.findall(r't[ií]|d[ií]|[td]es?\b',t)); ws=len(re.findall(r's\b|s[ptcqf]',t))
    return dict(want=want,br=round(sum('tʃ' in k or 'dʒ' in k for k in p)/max(1,want),2),sh=round(max(0,sum(k in ('ʃ','ʒ') for k in p)-len(re.findall(r'ch|j|g[eiéêí]|x',t)))/max(1,ws),2),pt=round(100*sum('ɨ' in k for k in p)/max(1,len(p)),1))
from qwen_tts import Qwen3TTSModel
E=Qwen3TTSModel.from_pretrained(S+'/Base',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa').model
src=open(os.path.dirname(os.path.abspath(__file__))+'/../voices.py').read(); ns=dict(re=re,unicodedata=unicodedata); exec(src[src.index("U = 'zero"):src.index('def init()')],ns); norm=ns['norm']
w=S+'/../asr/sherpa-onnx-whisper-small/small-'; R=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='pt',task='transcribe',num_threads=TH)
def emb(f):
    a,sr=sf.read(f,dtype='float32'); 
    with torch.inference_mode(): v=E.extract_speaker_embedding(audio=a,sr=sr).float().numpy().ravel()
    return v/np.linalg.norm(v)
refs={}; out=[]
for j in json.load(open(sys.argv[2])):
    if not os.path.exists(j['out']): continue
    a,sr=sf.read(j['out'],dtype='float32'); on=np.where(np.abs(a)>.008)[0]
    if len(on)<sr*.15: out.append({**j,'mos':0,'sim':0,'heard':0,'txt':'','sec':len(a)/sr,'cps':0,'span':0,'hz':0,'want':0,'br':0,'sh':0,'pt':0}); continue
    a=a[on[0]:on[-1]]; x=librosa.resample(a,orig_sr=sr,target_sr=16000)
    with torch.inference_mode(): u=float(U(torch.tensor(np.pad(x,(0,max(0,16000-len(x)))))[None],16000))
    s=R.create_stream(); s.set_option('max_tokens_per_second','14') if hasattr(s,'set_option') else 0; s.accept_waveform(16000,np.r_[np.zeros(3300,'f4'),x,np.zeros(3300,'f4')]); R.decode_stream(s); h=s.result.text
    if j['ref'] not in refs: refs[j['ref']]=emb(j['ref'])
    t=tune(a.astype(float),sr); out.append({**j,**accent(x,j['plain']),'mos':round(u,2),'sim':round(float(emb(j['out'])@refs[j['ref']]),3),'heard':round(difflib.SequenceMatcher(None,norm(j['plain']),norm(h),False).ratio(),3),'txt':h,'sec':round(len(a)/sr,2),'cps':round(len(j['plain'])/(len(a)/sr),1),'span':round(float(np.percentile(t,92)-np.percentile(t,8)),1) if len(t)>5 else 0,'hz':round(float(100*2**(np.median(t)/12))) if len(t) else 0})
json.dump(out,open(sys.argv[3],'w'),ensure_ascii=False)
