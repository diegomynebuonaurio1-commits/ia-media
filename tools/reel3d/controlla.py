"""Controllo finale: controlla.py cartella -> foglio.jpg con i fotogrammi, lampi isolati, livelli audio, durata"""
import subprocess as sp,sys,numpy as np,json
O=sys.argv[1]; f=f'{O}/reel.mp4'; tl=json.load(open(f'{O}/tl.json'))
p=sp.run(['ffmpeg','-loglevel','error','-i',f,'-vf','scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout; a=np.frombuffer(p,np.uint8).reshape(-1,96,54).astype(float)
print('fotogrammi',len(a),'attesi',tl['nf'],'OK' if len(a)==tl['nf'] else 'ERRORE'); print('fotogrammi neri:',int((a.mean((1,2))<3).sum()))
d=np.minimum(a[1:-1]-a[:-2],a[1:-1]-a[2:]); big=(d>60).sum((1,2)); print('fotogrammi con macchie isolate (guardali):',[int(i+1) for i in np.where(big>45)[0]][:12])
print(sp.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1].replace('\n',' ')[:330])
sp.run(['ffmpeg','-y','-loglevel','error','-i',f,'-vf',f"select='not(mod(n-7,{len(a)//24}))',scale=300:-1,tile=8x3",'-frames:v','1','-fps_mode','vfr',f'{O}/foglio.jpg'])
