"""Short 033: voices (Kokoro), word times and the spec for voiced.py"""
import json,re,sys
sys.path.insert(0,'/tmp/L3')
import numpy as np,soundfile as sf,librosa,sherpa_onnx
from kokoro_onnx import Kokoro
K=Kokoro('/tmp/L2/kokoro-v1.0.onnx','/tmp/L2/voices-v1.0.bin'); SR=24000; C='/tmp/clips/'
M='/tmp/L2/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',joiner=M+'joiner.int8.onnx',tokens=M+'tokens.txt',model_type='nemo_transducer',num_threads=4)
# text, voice, speed, pitch, tail pause, shot
G=dict(place='GORILLA',who='New year, new me, bro',emoji='🦍',rank=5,note='DIET: 1 CARROT')
B=dict(place='BEAR',who='Trainer wanted',emoji='🐻',rank=3,note='TRAINERS LEFT: 0')
S=dict(place='SEA LION',who='Gym member since January 1',emoji='🦭',rank=1,note='LEG DAY')
SH=[("Bro. I ate one carrot.",'am_onyx',1.05,.93,.12,dict(clip='8502274',ss=7.6,cx=.33,cy=.3,zoom=1.0,focus=[.5,.3],**G)),
 ("Look at my back!",'am_onyx',1.08,.93,.3,dict(clip='8502226',ss=4,cx=.22,cy=.5,zoom=1.0,punch=.35,focus=[.35,.5],**G)),
 ("Help! I don't know how to stop!",'am_puck',1.15,1.12,.4,dict(clip='15361076',ss=3.6,cx=.6,cy=.2,zoom=1.25,focus=[.5,.35],place='GIBBON',who='Been up here since Monday',emoji='🐒',rank=4,note='CARDIO: TOO MUCH')),
 ("My trainer said, lose weight.",'am_fenrir',.98,.86,.3,dict(clip='17301128',ss=12.2,cx=.5,cy=.9,focus=[.5,.55],**B)),
 ("So I lost the trainer.",'am_fenrir',.95,.86,.45,dict(clip='17368212',ss=13.2,cx=.5,cy=.6,punch=.5,focus=[.5,.4],**B)),
 ("I bought the outfit. That's enough for today.",'am_michael',1.05,1.05,.35,dict(clip='7515873',ss=5,cx=.5,cy=.85,zoom=1.35,punch=1.5,focus=[.5,.5],place='LABRADOR',who='Looks fast. Is not.',emoji='🐶',rank=2,note='WORKOUT: SHOPPING')),
 ("Today is leg day.",'bm_lewis',.85,.95,.6,dict(clip='2474636',ss=1.6,cx=.75,cy=.5,focus=[.5,.55],**S)),
 ("I don't have legs.",'bm_lewis',.85,.95,.5,dict(clip='2474636',ss=4.2,cx=.8,cy=.6,zoom=1.15,punch=.5,focus=[.5,.6],**S)),
 ("Which one are you, bro?",'am_onyx',1.05,.93,.45,dict(clip='8502274',ss=12.4,cx=.36,cy=.3,focus=[.5,.3],ask=['WHICH ONE','ARE YOU?']))]
A=[];t=0;shots=[]
for txt,v,sp,pi,tail,s in SH:
    a,_=K.create(txt,voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us'); a=np.asarray(a,dtype=float); i=np.where(abs(a)>.012)[0]; a=a[max(0,i[0]-300):i[-1]+1400]
    a=librosa.effects.pitch_shift(a,sr=SR,n_steps=12*np.log2(pi)) if pi!=1 else a
    w=librosa.resample(np.concatenate([np.zeros(4800),a,np.zeros(4800)]),orig_sr=SR,target_sr=16000); st=R.create_stream(); st.accept_waveform(16000,w.astype('float32')); R.decode_stream(st); r=st.result
    hear=[]
    for tk,ts in zip(r.tokens,r.timestamps):
        if tk.startswith(' ') or not hear: hear.append([tk.strip(),max(0,ts-.2)])
        else: hear[-1][0]+=tk
    W=txt.upper().split(); n=len(a)/SR; L=np.cumsum([0]+[len(x)+1 for x in W]); tm=[h[1] for h in hear] if len(hear)==len(W) else list(L[:-1]/L[-1]*n)
    print(txt,'|',r.text,'|',round(n,2)); s=dict(s); s['clip']=C+s['clip']+'.mp4'; d=round((n+tail)*30)/30
    s.update(vo=[t,t+n],dur=d,words=[[x,round(float(y),2)] for x,y in zip(W,tm)]); s['words'][0][1]=0; shots.append(s); A+=[a*.3/abs(a).max()*2,np.zeros(2400)]; t+=n+.1
sf.write('033.wav',np.concatenate(A),SR)
json.dump(dict(voice='/tmp/S33/033.wav',title=[[['ANIMALS AT ','#FFFFFF'],['THE GYM','#FFD21F']],[['IN ','#FFFFFF'],['JANUARY','#FF4B3E']]],shots=shots),open('033.json','w'),indent=1,ensure_ascii=False)
