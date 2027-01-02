import json,subprocess,os,re,sys
import numpy as np, soundfile as sf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from script import *
from kokoro_onnx import Kokoro
import librosa
K=Kokoro('/tmp/L2/kokoro-v1.0.onnx','/tmp/L2/voices-v1.0.bin'); SR=24000; O='/tmp/L2/v/'; os.makedirs(O,exist_ok=True)
subprocess.run('ffmpeg -v error -y -i dialogue.mp3 -ac 1 -ar 24000 /tmp/L2/dlg.wav',shell=True,check=True)
G,_=sf.read('/tmp/L2/dlg.wav')
T=[0,2.43,4.126,6.282,10.664,16.883,18.347,20.868,23.662,26.868,29.639,31.443,34.257,36.139,36.959,41.204,42.56,47.541,49.132,53.08]
NUM='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split()
V=dict(D='k:bm_george:1.0',N='k:af_heart:0.98',B='k:af_nicole:1.0',K='e:Laura:1:1.2',F='e:Bill')
def trim(a):
    m=np.abs(a)>.012; i=np.where(m)[0]; a=a[max(0,i[0]-400):i[-1]+1200].copy(); n=240; a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); return a
ei=0
def speak(v,t):
    global ei
    p=v.split(':'); pit=float(p[3]) if len(p)>3 else 1
    if p[0]=='e': a=G[int(T[ei]*SR):int(T[ei+1]*SR)]; ei+=1
    else: a,_=K.create(re.sub(r'\[.*?\] ?','',t),voice=p[1],speed=float(p[2]),lang='en-gb' if p[1][0]=='b' else 'en-us')
    a=trim(np.asarray(a,dtype=np.float64))
    if pit!=1: a=librosa.effects.pitch_shift(a,sr=SR,n_steps=12*np.log2(pit))
    act=a[np.abs(a)>.02]; return np.clip(a*.11/np.sqrt((act**2).mean()),-.97,.97)
out=[];t=.05;audio=[np.zeros(int(.05*SR))]
def add(who,text,v,item,pause,ss=None,num=False):
    global t
    a=speak(v,text); f=f'{len(out):03d}.wav'; sf.write(O+f,a,SR); d=len(a)/SR
    out.append(dict(who=who,text=re.sub(r'\[.*?\] ?','',text),start=round(t,3),dur=round(d,3),item=item,ss=ss,num=num)); audio.append(a); audio.append(np.zeros(int(pause*SR))); t+=d+int(pause*SR)/SR
for i,it in enumerate(ITEMS):
    L=INTRO if it.get('intro') else HALF if it.get('half') else FINAL if it.get('final') else it['lines']
    if 'n' in it and it['n'] not in (1,20): add('N',f"Number {NUM[it['n']]}.",V['N'],i,.12,num=True)
    for j,l in enumerate(L):
        last=j==len(L)-1; add(l[0],l[1],V.get(l[0]) or it['v'],i,l[2] if len(l)>2 else (.85 if last else .28),l[3] if len(l)>3 else None)
out[-1]['end']=True; audio.append(np.zeros(int(1.0*SR)))
a=np.concatenate(audio); sf.write('/tmp/L2/voice.wav',a,SR); json.dump(out,open('lines.json','w'),indent=0,ensure_ascii=False); print(ei,round(len(a)/SR,1),len(out))
if len(sys.argv)<2: sys.exit()
import sherpa_onnx
M='/tmp/L2/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',joiner=M+'joiner.int8.onnx',tokens=M+'tokens.txt',model_type='nemo_transducer',num_threads=4)
nz=lambda s:re.sub('[^a-z0-9 ]','',s.lower()).split()
for k,o in enumerate(out):
    w,_=sf.read(O+f'{k:03d}.wav'); s=R.create_stream(); s.accept_waveform(SR,np.concatenate([np.zeros(6000),w,np.zeros(6000)]).astype('float32')); R.decode_stream(s)
    if nz(s.result.text)!=nz(o['text']): print(k,o['who'],o['dur'],'|',o['text'],'|',s.result.text)
