# Cold Arctic bed: slow 3/4 waltz in D minor, accordion (reed) chords + melody, glass bells, low drone, wind
import numpy as np,soundfile as sf
SR=44100;BPM=84;beat=60/BPM;rng=np.random.default_rng(19)
DUR=620;N=int(DUR*SR);L=np.zeros(N,np.float32);R=np.zeros(N,np.float32)
hz=lambda m:440*2**((m-69)/12)
SC=[0,2,3,5,7,8,10];BASE=50
def deg(i):o,k=divmod(i,7);return BASE+SC[k]+12*o
def add(s,t,g=1,pan=0):
    a=int(t*SR);b=min(N,a+len(s))
    if a>=N:return
    s=s[:b-a]*g;L[a:b]+=s*(1-pan)/1.4;R[a:b]+=s*(1+pan)/1.4
def lp(x,fc):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+1j*f/fc),len(x))
C={}
def reed(m,d):
    k=('r',m,round(d,3))
    if k not in C:
        t=np.arange(int(SR*d))/SR;s=0
        for det in (1,1.0035):  # accordion musette detune
            ph=np.cumsum(np.full(len(t),hz(m)*det)*(1+.003*np.sin(2*np.pi*4.8*t)))/SR
            s=s+2*(ph%1)-1
        s=lp(s,1600)*np.clip(t/.08,0,1)*np.clip((d-t)/.12,0,1)*(.85+.15*np.sin(2*np.pi*.7*t))
        C[k]=(s*.22).astype(np.float32)
    return C[k]
def bell(m):
    k=('b',m)
    if k not in C:
        t=np.arange(int(SR*2.5))/SR;f=hz(m)
        C[k]=((np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*2)+.3*np.sin(2*np.pi*f*3.98*t)*np.exp(-t*4))*np.exp(-t*1.6)*.2).astype(np.float32)
    return C[k]
bar=3*beat;nb=int(DUR/bar)+1
CH=[0,0,5,5,3,3,4,4, 0,0,5,5,2,3,4,0]
MEL=[[4,None,3],[2,None,None],[3,4,5],[4,None,None],[2,None,1],[0,None,None],[1,2,1],[-1,None,None]]
for B in range(nb):
    T0=B*bar;sec=(B//16)%4;lv=[.7,.9,1.0,.8][sec];r=CH[B%16]
    # drone root (long, soft)
    if B%2==0:add(reed(deg(r)-12,bar*2),T0,.5*lv)
    # waltz: beat1 bass, beats 2-3 chord
    add(reed(deg(r)-12,beat*.7),T0,.45*lv,-.1)
    for q in (1,2):
        for dd in (0,2,4):add(reed(deg(r+dd),beat*.55),T0+q*beat,.16*lv,(dd-2)*.15)
    if sec in (1,2,3):
        for j,dd in enumerate(MEL[B%8]):
            if dd is not None:add(reed(deg(dd)+12,beat*(.95 if j<2 else .9)),T0+j*beat,.42*lv,.15)
    if B%4==0 or (sec==2 and B%2==1):
        for j,dd in enumerate([4,2,0][:2 if sec==0 else 3]):add(bell(deg(r+dd)+24),T0+j*beat+.03,.5*lv,-.35+.3*j)
# wind: filtered noise, slow swells
w=rng.normal(0,1,N).astype(np.float32);w=lp(w,500).astype(np.float32)
env=(.5+.5*np.sin(2*np.pi*np.arange(N)/SR/11))*(.6+.4*np.sin(2*np.pi*np.arange(N)/SR/27+1))
L+=w*env*.05;R+=np.roll(w,7000)*env*.05
m=np.stack([L,R],1);m=np.tanh(m*1.1);m/=np.max(np.abs(m))*1.1
rv=np.zeros_like(m)
for d,g in [(.031,.35),(.047,.3),(.071,.25),(.113,.2),(.167,.15),(.241,.1)]:
    k=int(d*SR);rv[k:]+=m[:-k]*g
m=m+rv*.6;m/=np.max(np.abs(m))*1.05
sf.write('/root/v19/music/arctic_bed.wav',m.astype(np.float32),SR);print('ok')
