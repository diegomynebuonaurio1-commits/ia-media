"""Voce italiana (Supertonic 3) + tempi delle parole + controllo con trascrizione. Uso: voce.py spec.json cartella"""
import sherpa_onnx as so,numpy as np,soundfile as sf,json,re,sys,os
from math import gcd
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__)); spec=json.load(open(sys.argv[1])); O=sys.argv[2]; os.makedirs(O,exist_ok=True); SR=48000
D=H+'/model/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'; W=H+'/model/sherpa-onnx-whisper-turbo/turbo-'
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=2)))
asr=so.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',language='it',num_threads=2)
def rs(x,a,b): g=gcd(a,b); return resample_poly(x,b//g,a//g).astype(np.float32)
def hear(x):
    s=asr.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(4000,np.float32),rs(x,SR,16000),np.zeros(6000,np.float32)])); asr.decode_stream(s); return s.result.text.strip()
NUM={'1':'uno','2':'due','3':'tre','4':'quattro','5':'cinque','6':'sei','1000':'mille','1.000':'mille'}
def norm(s): return [NUM.get(w,w) for w in re.sub(r"[^a-zàèéìòù0-9 .]"," ",s.lower().replace("'"," ")).replace('. ',' ').strip(' .').split()]
def dist(a,b):
    a,b=norm(a),norm(b); d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p=d[:]; d[0]=i
        for j,y in enumerate(b,1): d[j]=min(p[j]+1,d[j-1]+1,p[j-1]+(x!=y))
    return d[-1]
def synth(t):
    g=so.GenerationConfig(); g.sid=spec.get('voce',8); g.num_steps=16; g.speed=spec.get('velocita',1.1); g.extra={'lang':'it'}
    a=tts.generate(t,g); return rs(np.array(a.samples,dtype=np.float32),a.sample_rate,SR)
h=480
def env(x): n=len(x)//h; return np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))
def quiet(e,th,mn):
    q=e<th; r=[]; s=None
    for i,v in enumerate(list(q)+[False]):
        if v and s is None: s=i
        if not v and s is not None:
            if i-s>=mn and s>0 and i<len(q): r.append((s,i))
            s=None
    return r
def clean(x,maxp=22):
    e=env(x); th=e.max()*.03; on=np.where(e>th)[0]; x=x[max(on[0]-2,0)*h:min(on[-1]+14,len(e))*h]
    e=env(x)
    for s,i in reversed(quiet(e,e.max()*.04,maxp+1)):   # pause troppo lunghe: accorciate
        c=(s+maxp//2)*h; d=(i-maxp//2)*h; f=240; y=x[c-f:c]*np.linspace(1,0,f)+x[d-f:d]*np.linspace(0,1,f); x=np.concatenate([x[:c-f],y,x[d:]])
    x=x.copy(); f=min(480,len(x)); x[-f:]*=np.linspace(1,0,f); return x
def words(x,cap):
    ch=[c.split() for c in re.findall(r'[^,.:?!]+[,.:?!»]*',cap) if c.strip()]; e=env(x); on=np.where(e>e.max()*.05)[0]; end=on[-1]+1
    r=sorted(sorted([(s,i) for s,i in quiet(e,e.max()*.06,5) if i<end],key=lambda z:z[0]-z[1])[:len(ch)-1])
    if len(r)<len(ch)-1: ch=[sum(ch,[])]; r=[]
    out=[]
    for c,(p,z) in zip(ch,zip([0]+[i for _,i in r],[s for s,_ in r]+[end])):
        w=[len(re.sub(r'\W','',k))+1.2 for k in c]; t=p/100; D=(z-p)/100
        for k,l in zip(c,w): dt=D*l/sum(w); out.append([k,round(t,3),round(t+dt,3)]); t+=dt
    return out
L=[('hook',spec['hook']),('raw',spec['raw']),('tip',spec['tip'])]+[(f's{i+1}',s) for i,s in enumerate(spec['steps'])]+[('end',spec['card'])]
res=[]; bad=0
for id,o in L:
    cap=o['say']; say=o.get('pron',cap); best=None
    for k in range(4):                                   # rigenera finche' la trascrizione torna
        x=clean(synth(say)); t=hear(x); d=dist(o.get('pron',cap),t)
        if best is None or d<best[0]: best=(d,x,t)
        if d==0: break
    d,x,t=best; bad+=d>1; sf.write(f'{O}/v_{id}.wav',x,SR); res.append(dict(id=id,dur=len(x)/SR,words=words(x,cap)))
    print(f"{'OK ' if d==0 else 'ERR'+str(d)} {id:5} {len(x)/SR:.2f}s | {t}",flush=True)
json.dump(res,open(f'{O}/voice.json','w'),ensure_ascii=False)
print('CONTROLLA: righe capite male, riscrivi la frase o aggiungi "pron"' if bad else 'voce a posto')
