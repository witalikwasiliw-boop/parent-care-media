import numpy as np,soundfile as sf
SR=44100;BPM=100;beat=60/BPM;rng=np.random.default_rng(7)
DUR=650;N=int(DUR*SR);L=np.zeros(N);Rr=np.zeros(N)
def hz(m):return 440*2**((m-69)/12)
# D Hijaz: D Eb F# G A Bb C
SC=[0,1,4,5,7,8,10];BASE=62
def deg(i):o,k=divmod(i,7);return BASE+SC[k]+12*o
cache={}
def pluck(m,d=1.6,br=.5):
    k=(m,br)
    if k not in cache:
        f=hz(m);n=int(SR*d);p=int(SR/f);buf=rng.uniform(-1,1,p);out=np.zeros(n)
        b=buf.copy();i=0
        for j in range(n):
            out[j]=b[i];nx=(i+1)%p;b[i]=.497*(b[i]+b[nx])*(1 if j<n else 1);i=nx
        env=np.exp(-np.arange(n)/SR*2.2);out*=env
        # body resonance: add octave-down sine
        t=np.arange(n)/SR;out+=.25*np.sin(2*np.pi*f/2*t)*np.exp(-t*4)
        cache[k]=out/np.max(np.abs(out))
    return cache[k]
def add(sig,t,g=1,pan=0):
    a=int(t*SR);b=min(N,a+len(sig));
    if a>=N:return
    s=sig[:b-a]*g;L[a:b]+=s*(1-pan)/1.4;Rr[a:b]+=s*(1+pan)/1.4
def dum():
    t=np.arange(int(SR*.35))/SR;f=110*np.exp(-t*9)+55;s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*11);return s
def tak():
    t=np.arange(int(SR*.09))/SR;s=rng.uniform(-1,1,len(t));s=np.diff(s,prepend=0);return s*np.exp(-t*60)*.6
def ka():
    t=np.arange(int(SR*.06))/SR;s=rng.uniform(-1,1,len(t));s=np.diff(np.diff(s,prepend=0),prepend=0);return s*np.exp(-t*80)*.25
DUM,TAK,KA=dum(),tak(),ka()
# ney: breathy sine with vibrato
def ney(m,d):
    t=np.arange(int(SR*d))/SR;f=hz(m)*(1+.006*np.sin(2*np.pi*5.2*t)*np.clip(t*2,0,1));ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph)+.18*np.sin(2*ph)+.06*np.sin(3*ph);noise=np.convolve(rng.normal(0,1,len(t)),np.ones(30)/30,'same')*.25
    env=np.clip(t/.25,0,1)*np.clip((d-t)/.4,0,1);return (s+noise)*env*.5
# drone D2 + A2
t=np.arange(N)/SR;dr=np.zeros(N)
for f,g in [(hz(38),1),(hz(45),.6),(hz(50),.35)]:
    ph=2*np.pi*f*t;dr+=g*(np.sin(ph)+.3*np.sin(2*ph)+.12*np.sin(3*ph))
dr*=.10*(1+.15*np.sin(2*np.pi*.11*t));L+=dr;Rr+=dr
bar=4*beat;nb=int(DUR/bar)+1
motifs=[[0,1,2,1,0],[4,3,2,1,2],[2,3,4,5,4,3],[7,6,5,4,3,2,1,0],[4,5,4,3,2,1,2,0],[0,2,1,3,2,4,3,2]]
for B in range(nb):
    T0=B*bar;sec=(B//16)%4
    # maqsum: D T - T D - T -  (8 eighths)
    pat=['D','T','','T','D','','T',''] if sec!=2 else ['D','','K','T','D','K','T','K']
    lvl=[.55,.8,.95,.75][sec]
    for k,p in enumerate(pat):
        tt=T0+k*beat/2
        if p=='D':add(DUM,tt,.9*lvl)
        elif p=='T':add(TAK,tt,.7*lvl,.3)
        elif p=='K':add(KA,tt,.6*lvl,-.3)
    # riq jingles on offbeats in busy sections
    if sec in(1,2):
        for k in range(8):add(KA*.5,T0+k*beat/2+beat/4,.35,.5)
    # oud melody: phrase every 2 bars
    if B%2==0:
        m=motifs[rng.integers(len(motifs))];o=int(rng.integers(0,2))*7;step=beat/2 if sec else beat
        for j,d in enumerate(m):
            add(pluck(deg(d+o)),T0+j*step,.32*(1 if sec else .8),-.2)
            if sec>=2 and j%2==0:add(pluck(deg(d+o)+12,1.0),T0+j*step+beat/4,.12,.2)
    else:
        # answer: bass oud
        add(pluck(deg(0)-12,2.0),T0,.35,-.1);add(pluck(deg(4)-12,1.6),T0+2*beat,.25,-.1)
    # ney long notes in calm sections
    if sec in(0,3) and B%4==1:
        d=deg([4,5,7,3][B//4%4]);add(ney(d,bar*1.6),T0,.22,.25)
mx=np.max(np.abs(np.stack([L,Rr])));y=np.stack([L,Rr],1)/mx*.85
# fade
f=int(SR*3);y[:f]*=np.linspace(0,1,f)[:,None];y[-f:]*=np.linspace(1,0,f)[:,None]
sf.write('/root/v14/music/egypt_bed.wav',y,SR);print('ok',y.shape)
