"""Musica originale + voce + spettro per l'animazione. Uso: audio.py spec.json cartella"""
import numpy as np,soundfile as sf,json,sys,subprocess
from scipy.signal import butter,sosfilt,lfilter
spec=json.load(open(sys.argv[1])); O=sys.argv[2]; M=spec.get('musica',{}); SR=48000; bpm=M.get('bpm',120); B=60/bpm; BAR=4*B
rng=np.random.default_rng(M.get('seed',4)); tr=M.get('tono',0)
PROG={'am':[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],'dm':[[50,57,62,65],[58,62,65,69],[53,57,60,65],[48,55,60,64]],'em':[[52,59,64,67],[48,55,60,64],[55,59,62,67],[50,57,62,66]],'fm':[[53,56,60,63],[49,56,61,65],[56,60,63,68],[51,58,63,67]]}
ch=[[n+tr for n in c] for c in PROG[M.get('accordi','am')]]
ARP={'a':[0,3,2,1,0,3,2,1],'b':[0,2,1,3,2,0,3,1],'c':[0,0,2,0,3,0,1,2]}[M.get('arp','a')]; BASS={'a':[1]*8,'b':[1,0,1,1,0,1,1,0],'c':[1,0,0,1,0,0,1,0]}[M.get('basso','a')]
v={o['id']:o for o in json.load(open(f'{O}/voice.json'))}; ev=[]; T={}
def put(id,t): ev.append((id,t)); return t+v[id]['dur']
q=lambda x:float(np.ceil(x/B-1e-6)*B)
e=put('hook',.1); T['raw']=q(max(e-.05,4*B)); e=put('raw',T['raw']+.12); T['tip']=q(e+.05); e=put('tip',T['tip']+.05); t=q(e+.05); T['steps']=[]
for i in range(1,7): T['steps'].append(t); e=put(f's{i}',t+.08); t=max(q(t+2.4),q(e+.1))
T['drop']=t; T['card']=t+2*BAR; e=put('end',T['card']+.3); T['end']=max(q(T['card']+7),q(e+1.5))
N=int(T['end']*SR); tt=np.arange(N)/SR; D=T['drop']; C=T['card']; S=T['steps']; RAW=T['raw']
def filt(x,f,k,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
def add(b,x,t,g=1):
    i=int(round(t*SR))
    if i<0: x=x[-i:]; i=0
    if i>=len(b) or not len(x): return
    n=min(len(x),len(b)-i); b[i:i+n]+=x[:n]*g
n=int(.32*SR);k=np.arange(n)/SR; kick=np.sin(2*np.pi*(47*k+118*.032*(1-np.exp(-k/.032))))*np.exp(-k/.11)+.25*rng.normal(size=n)*np.exp(-k/.003)
n=int(.22*SR);k=np.arange(n)/SR; clap=filt(rng.normal(size=n),[900,6500],'band')*(np.exp(-k/.07)+.7*np.exp(-np.abs(k-.013)/.004))
n=int(.06*SR);k=np.arange(n)/SR; hat=filt(rng.normal(size=n),7500,'high')*np.exp(-k/.018)
f=lambda m:440*2**((m-69)/12)
def saw(fr,n):
    k=np.arange(n)/SR; return sum(2*((fr*(1+d)*k+rng.random())%1)-1 for d in(-.006,0,.007))/3
L=np.zeros(N);R=np.zeros(N);bass=np.zeros(N);dr=np.zeros(N);sc=np.ones(N); full=lambda t:t<RAW-1e-6 or D-1e-6<=t<C-1e-6; off=D%BAR; E8=B/2
for b in range(-1,int(T['end']/BAR)+2):
    t=b*BAR+off; c=ch[b%4]; n=int(BAR*SR); env=np.minimum(1,np.arange(n)/(.02*SR))*np.minimum(1,(n-np.arange(n))/(.05*SR))
    for j,m in enumerate(c): x=saw(f(m),n)*env; add(L,x,t,(.6 if j%2 else .4)*.2); add(R,x,t,(.4 if j%2 else .6)*.2)
    for s in range(8):
        tb=t+s*E8
        if tb<-1e-6: continue
        if BASS[s] and (full(tb) or S[1]-1e-6<=tb<D):
            k=np.arange(int(E8*.92*SR))/SR; m=c[0]; m-=24 if m>50 else 12; fr=f(m); add(bass,np.tanh(2.2*(np.sin(2*np.pi*fr*k)+.4*np.sin(4*np.pi*fr*k)))*np.minimum(1,k/.005)*np.exp(-k/.16),tb,.34 if full(tb) else .22)
        if full(tb) or S[2]-1e-6<=tb<D or tb>=C:
            m=c[ARP[s]]+12+(12 if s%4==3 else 0); k=np.arange(int(.3*SR))/SR; x=filt(saw(f(m),len(k)),3200 if full(tb) else 1500,'low')*np.exp(-k/.09); g=.3 if full(tb) else .17
            for r in range(4): add(L if r%2 else R,x,tb+r*B*.75,g*.5**r); add(R if r%2 else L,x,tb+r*B*.75,g*.35*.5**r)
cut=np.interp(tt,[0,RAW-.05,RAW,T['tip'],S[0],S[5],D-.01,D,C,C+.3,T['end']],[4200,4200,300,350,420,1500,3800,6000,6000,900,700])
def sweep(x):
    lo=[filt(x,c,'low') for c in(300,700,1600,3500,7000)]; g=np.log(cut/300)/np.log(7000/300)*4; return sum(lo[i]*np.clip(1-np.abs(g-i),0,1) for i in range(5))
L=sweep(L);R=sweep(R)
for i in range(int(T['end']/B)+1):
    t=i*B
    if full(t) or S[3]-1e-6<=t<D-B*.9:
        add(dr,kick,t,.75 if full(t) else .5); a=int(t*SR); m=min(N-a,int(.3*SR)); sc[a:a+m]*=1-.65*np.exp(-np.arange(m)/SR/.09)
    if (full(t) or S[4]-1e-6<=t<D-B*.9) and (i-round(D/B))%2: add(dr,clap,t,.5 if full(t) else .28)
    if full(t) or S[2]-1e-6<=t<D: add(dr,hat,t+B/2,.22)
    if full(t): add(dr,hat,t+B/4,.09);add(dr,hat,t+B*.75,.09)
for i in range(16): add(dr,clap,D-2*B+i*B/8,.05+.02*i)
n=int(BAR*SR);k=np.arange(n)/SR; add(dr,filt(rng.normal(size=n),[600,9000],'band')*(k/BAR)**3,D-BAR,.35)
n=int(1.6*SR);k=np.arange(n)/SR; imp=filt(rng.normal(size=n),5000,'low')*np.exp(-k/.35)*.35+np.sin(2*np.pi*(38*k+3*(1-np.exp(-k/.08))))*np.exp(-k/.5)*.7
add(dr,imp,D,.8);add(dr,imp,0,.4)
for x in S: add(dr,imp,x,.33)
n=int(.5*SR);k=np.arange(n)/SR; add(dr,np.sin(2*np.pi*(90*k-60*k*k))*np.exp(-k/.1),RAW,.8)
L=(L+bass)*sc+dr;R=(R+bass)*sc+dr; vo=np.zeros(N);Wd=[]
for id,t in ev:
    x,_=sf.read(f'{O}/v_{id}.wav'); x=filt(x,85,'high'); x=x/np.sqrt(np.mean(x[np.abs(x)>.02]**2))*.16; add(vo,x,t); Wd+=[[id,w,round(t+a,3),round(t+b,3)] for w,a,b in v[id]['words']]
a=np.exp(-1/(.12*SR)); e=np.clip(lfilter([1-a],[1,-a],np.abs(vo))*14,0,1); fade=np.interp(tt,[0,T['end']-1.2,T['end']],[1,1,0])
mx=np.tanh((np.stack([L,R],1)*((1-.7*e)*.5*fade)[:,None]+vo[:,None])*1.05); sf.write(f'{O}/raw.wav',mx,SR,subtype='FLOAT')
m=(L+R)/2; FR=30; nf=int(round(T['end']*FR)); ed=np.geomspace(45,12000,17); sp=[]; w=np.hanning(4096); fq=np.fft.rfftfreq(4096,1/SR)
for i in range(nf):
    c=int(i/FR*SR); s=m[max(0,c-1024):c+3072]; F=np.abs(np.fft.rfft(np.pad(s,(0,4096-len(s)))*w)); sp.append([F[(fq>=a)&(fq<max(b,a+12))].max() for a,b in zip(ed,ed[1:])])
sp=np.log1p(np.array(sp)); sp=np.clip((sp-1)/(np.percentile(sp,98,axis=0)-1),0,1)
json.dump(dict(T=T,words=Wd,spec=np.round(sp,2).tolist(),nf=nf,beat=B,testi=spec),open(f'{O}/tl.json','w'),ensure_ascii=False)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{O}/raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','48000',f'{O}/mix.wav'],check=True); print('durata',T['end'],'s, fotogrammi',nf,{k:np.round(x,2).tolist() for k,x in T.items()})
