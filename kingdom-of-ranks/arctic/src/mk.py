import numpy as np,soundfile as sf
SR=44100;r=np.random.default_rng(5)
def lp(x,fc):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+1j*f/fc),len(x))
def bp(x,lo,hi):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X[(f<lo)|(f>hi)]=0;return np.fft.irfft(X,len(x))
def w(n,x):x=x/np.max(np.abs(x))*.8;sf.write(f'/root/v19/sfx/{n}.wav',x.astype(np.float32),SR)
# morse beeps
pat='.-- . .- - .... . .-.';o=[]
for c in pat:
    d={'.':.07,'-':.21,' ':0}[c]
    if d:t=np.arange(int(SR*d))/SR;o+=[np.sin(2*np.pi*780*t)*np.clip(t/.004,0,1)*np.clip((d-t)/.004,0,1),np.zeros(int(SR*.07))]
    else:o.append(np.zeros(int(SR*.2)))
x=np.concatenate(o);x=x+lp(r.normal(0,.05,len(x)),3000);w('morse',x)
# snow crunch steps
x=np.zeros(int(SR*3.2))
for i in range(6):
    a=int((.15+i*.5)*SR);n=int(SR*.22);t=np.arange(n)/SR
    g=np.zeros(n);idx=r.integers(0,n,900);g[idx]=r.normal(0,1,900)
    x[a:a+n]+=bp(g,700,7000)*np.exp(-t*12)*np.clip(t/.01,0,1)
w('snowsteps',x)
# polar bear growl
t=np.arange(int(SR*1.8))/SR;f=70+25*np.sin(2*np.pi*2.3*t)
ph=np.cumsum(f)/SR;s=(2*(ph%1)-1)*(1+.6*r.normal(0,1,len(t)))
w('growl',lp(s,700)*np.sin(np.pi*t/1.8)**.7)
# stove crackle (8 s)
x=lp(r.normal(0,.08,int(SR*8)),900)
for i in range(70):
    a=r.integers(0,len(x)-3000);n=int(SR*r.uniform(.003,.015));t=np.arange(n)/SR;x[a:a+n]+=r.normal(0,1,n)*np.exp(-t*400)*r.uniform(.3,1)
w('crackle',x)
# ping pong rally
x=np.zeros(int(SR*3))
for i,tt in enumerate([.1,.55,.95,1.4,1.8,2.25]):
    a=int(tt*SR);n=int(SR*.08);t=np.arange(n)/SR;x[a:a+n]+=np.sin(2*np.pi*(1900 if i%2 else 1500)*t)*np.exp(-t*90)
w('pingpong',x)
# tooth pop
t=np.arange(int(SR*.25))/SR;w('pop',np.sin(2*np.pi*np.cumsum(600*np.exp(-t*20)+120)/SR)*np.exp(-t*25)+r.normal(0,.3,len(t))*np.exp(-t*80))
# glass ding
t=np.arange(int(SR*1.5))/SR;w('glass',sum(np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,d in [(1760,3),(3520,5),(5280,7)]))
# small boat engine putt-putt
t=np.arange(int(SR*5))/SR;s=np.zeros(len(t)+SR)
for k in np.arange(0,5,.11):a=int(k*SR);n=int(SR*.06);tt=np.arange(n)/SR;s[a:a+n]+=np.sin(2*np.pi*55*tt)*np.exp(-tt*50)+r.normal(0,.2,n)*np.exp(-tt*80)
s=s[:len(t)];w("putt",lp(s,1200)*np.clip(t/1.5,0,1))
print('ok')
