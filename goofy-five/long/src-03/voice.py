import json,os,re,sys
import numpy as np, soundfile as sf, librosa
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from script import *
from kokoro_onnx import Kokoro
K=Kokoro('/tmp/L2/kokoro-v1.0.onnx','/tmp/L2/voices-v1.0.bin'); SR=24000; O=os.environ.get('OUT','/tmp/L3/v/'); os.makedirs(O,exist_ok=True)
NUM='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split()
V=dict(S='bm_george:1.0',A='am_fenrir:1.0:0.92',B='am_puck:1.0:1.12',C='am_fenrir:0.9'); V.update(globals().get('VX',{}))
def trim(a):
    i=np.where(np.abs(a)>.012)[0]; a=a[max(0,i[0]-400):i[-1]+1200].copy(); n=240; a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); return a
def speak(v,t):
    p=v.split(':'); pit=float(p[2]) if len(p)>2 else 1
    a,_=K.create(t,voice=p[0],speed=float(p[1]),lang='en-gb' if p[0][0]=='b' else 'en-us'); a=trim(np.asarray(a,dtype=np.float64))
    if pit!=1: a=librosa.effects.pitch_shift(a,sr=SR,n_steps=12*np.log2(pit))
    act=a[np.abs(a)>.02]; return np.clip(a*.11/np.sqrt((act**2).mean()),-.97,.97)
out=[];t=.05;audio=[np.zeros(int(.05*SR))]
def add(who,text,v,item,pause,ss=None,num=False):
    global t
    a=speak(v,text); d=len(a)/SR; sf.write(O+f'{len(out):03d}.wav',a,SR)
    out.append(dict(who=who,text=text,start=round(t,3),dur=round(d,3),item=item,ss=ss,num=num)); audio.append(a); audio.append(np.zeros(int(pause*SR))); t+=d+int(pause*SR)/SR
for i,it in enumerate(ITEMS):
    if not it.get('cold') and it.get('say',1): add('S',f"{globals().get('SAY','Suspect')} {NUM[it['n']]}.",V['S'],i,.14,num=True)
    for j,l in enumerate(it['lines']):
        last=j==len(it['lines'])-1; add(l[0],l[1],V.get(l[0]) or it['v'],i,l[2] if len(l)>2 else (.8 if last else .28),l[3] if len(l)>3 else None)
audio.append(np.zeros(int(.8*SR))); a=np.concatenate(audio); sf.write(os.environ.get('WAV','/tmp/L3/voice.wav'),a,SR); json.dump(out,open('lines.json','w'),indent=0,ensure_ascii=False); print(round(len(a)/SR,1),len(out))
import sherpa_onnx
M='/tmp/L2/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',joiner=M+'joiner.int8.onnx',tokens=M+'tokens.txt',model_type='nemo_transducer',num_threads=4)
nz=lambda s:re.sub('[^a-z0-9 ]','',s.lower()).split()
for k,o in enumerate(out):
    w,_=sf.read(O+f'{k:03d}.wav'); w=librosa.resample(np.concatenate([np.zeros(6000),w,np.zeros(6000)]),orig_sr=SR,target_sr=16000); s=R.create_stream(); s.accept_waveform(16000,w.astype('float32')); R.decode_stream(s)
    if nz(s.result.text)!=nz(o['text']) and not o['num']: print(k,o['who'],o['dur'],'|',o['text'],'|',s.result.text)
