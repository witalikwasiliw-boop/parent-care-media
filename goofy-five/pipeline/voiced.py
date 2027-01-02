"""Voice-only Short: animals "leave reviews". Usage: voiced.py spec.json out.mp4 [still_time ...]
The only sound is the recorded voice: no music, no effects, clips are muted.
Spec: title, voice (mp3), shots[]: clip, ss, dur, cx, cy, zoom, speed, vo [from,to] in the voice file,
words [[text, second in the shot], ...], place, who, emoji, rank, punch (second of the snap zoom), stars5 (second when five stars fill), ask."""
import json,sys,subprocess,os,tempfile
import numpy as np, soundfile as sf
from PIL import Image,ImageDraw,ImageFont
P=os.path.dirname(os.path.abspath(__file__))+'/'; S=json.load(open(sys.argv[1])); OUT=sys.argv[2]; ST=[float(x) for x in sys.argv[3:]]
W,H,TOP,FPS=1080,1920,330,30; CH=H-TOP; Y,R='#FFD21F','#FF4B3E'
F=lambda s:ImageFont.truetype(P+'Anton-Regular.ttf',s); U=lambda s,b='-Bold':ImageFont.truetype(f'/usr/share/fonts/truetype/dejavu/DejaVuSans{b}.ttf',s)
def emoji(ch,s):
    im=Image.new('RGBA',(136,128)); ImageDraw.Draw(im).text((0,0),ch,font=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109),embedded_color=True)
    return im.resize((s,int(s*128/136)),Image.LANCZOS)
def base(i):
    """Title bar and the review card with its place in the ranking (without stars)."""
    im=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(im); d.rectangle([0,0,W,TOP],fill='#0B0B0F'); y=62
    for line in S['title']:
        f=F(104); x=(W-sum(d.textlength(t,font=f) for t,_ in line))/2
        for t,c in line: d.text((x,y),t,font=f,fill=c); x+=d.textlength(t,font=f)
        y+=122
    s=S['shots'][i]
    if s.get('place'):
        a=(40,356,W-40,582); d.rounded_rectangle([a[0],a[1]+12,a[2],a[3]+12],36,fill=(0,0,0,170)); d.rounded_rectangle(a,36,fill='white')
        d.ellipse([68,392,222,546],fill='#E8ECF1'); im.alpha_composite(emoji(s['emoji'],112),(89,416))
        d.text((250,372),s['place'],font=F(62),fill='#111'); d.text((252,532),s['who'],font=U(27,''),fill='#555')
        d.text((W-76,469),f"#{s['rank']}",font=F(130),fill={1:'#F5A800',2:'#8A95A3',3:'#D0701C'}.get(s['rank'],'#111'),anchor='rm')
    return im
def star(d,x,y,r,c):
    a=[(-90+k*36)*np.pi/180 for k in range(10)]
    d.polygon([(x+(r if k%2==0 else r*.45)*np.cos(t),y+(r if k%2==0 else r*.45)*np.sin(t)) for k,t in enumerate(a)],fill=c)
def chunks(ws):
    """Groups of up to 3 words; a pause or a sentence end starts a new group."""
    if not ws: return []
    g=[[]]
    for k,w in enumerate(ws):
        if g[-1] and (len(g[-1])==3 or sum(len(q[0]) for q in g[-1])+len(w[0])>13 or w[1]-g[-1][-1][1]>.85 or g[-1][-1][0][-1] in '.!?…'): g.append([])
        g[-1].append(w)
    return g
capc={}
def caption(words,act,scale,cy):
    k=(tuple(w[0] for w in words),act,round(scale,2),cy)
    if k in capc: return capc[k]
    z=138; t=' '.join(w[0] for w in words)
    while F(z).getlength(t)>930: z-=4
    f=F(int(z*scale)); im=Image.new('RGBA',(W,300)); d=ImageDraw.Draw(im); x=(W-f.getlength(t))/2
    for j,w in enumerate(words): d.text((x,150),w[0],font=f,fill=Y if j==act else 'white',stroke_width=13,stroke_fill='black',anchor='lm'); x+=f.getlength(w[0]+' ')
    capc[k]=im; return im
def shotframe(i,arr,t):
    s=S['shots'][i]; im=Image.fromarray(arr); z=1.0
    if s.get('punch') is not None and t>=s['punch']: z=1.0+.22*min(1,(t-s['punch'])/.12)+.02*(t-s['punch'])
    else: z=1.0+.012*t
    if z>1.001:
        w,h=W/z,CH/z; fx,fy=s.get('focus',[.5,.4]); x=min(max(fx*W-w/2,0),W-w); y=min(max(fy*CH-h/2,0),CH-h); im=im.resize((W,CH),Image.BILINEAR,box=(x,y,x+w,y+h))
    fr=Image.new('RGB',(W,H)); fr.paste(im,(0,TOP)); fr.paste(B[i],(0,0),B[i]); d=ImageDraw.Draw(fr)
    if s.get('place'):
        n=1; q=s.get('stars5')
        if q is not None and t>=q: n=min(5,2+int((t-q)/.13))
        if s.get('note'): d.text((252,470),s['note'],font=F(44),fill='#E5261B')
        for k in range(0 if s.get('note') else 5):
            r=33
            if q is not None and k==n-1 and t>=q: r=44
            star(d,284+k*78,492,r,'#F5A800' if k<n else '#D9DEE4')
    G=C[i]; cur=[g for g in G if g[0][1]<=t+.04]
    if cur and not s.get('ask'):
        g=cur[-1]; act=max(k for k,w in enumerate(g) if w[1]<=t+.04); a=t-g[0][1]; sc=1.0 if a>.12 else .8+max(a,0)/.12*.2
        c=caption(g,act,sc,0); fr.paste(c,(0,1270),c)
    if s.get('ask'):
        k=min(1,.7+t/.15*.3); f=F(int(118*k)); L=s['ask']; h=len(L)*int(150*k)+40; y=1300
        d.rounded_rectangle([70,y+14,W-70,y+h+14],36,fill='black'); d.rounded_rectangle([70,y,W-70,y+h],36,fill=Y,outline='black',width=10)
        for j,l in enumerate(L): d.text((W/2,y+24+j*int(150*k)),l,font=f,fill='black',anchor='mt')
        e=emoji('👇',130); fr.paste(e,(W//2-65,y+h+24+int(10*np.sin(t*9))),e)
    return fr
B=[base(i) for i in range(len(S['shots']))]; C=[chunks(s['words']) for s in S['shots']]
def frames(s):
    z=s.get('zoom',1); n=round(s['dur']*FPS); cmd=['ffmpeg','-v','error','-ss',str(s['ss']),'-i',s['clip'],'-an','-vf',
     f"setpts=(PTS-STARTPTS)/{s.get('speed',1)},{'minterpolate=fps=30:mi_mode=blend,' if s.get('speed',1)<.6 else ''}fps={FPS},scale={int(W*z/2)*2}:{int(CH*z/2)*2}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{CH}:(iw-{W})*{s.get('cx',.5)}:(ih-{CH})*{s.get('cy',.5)},eq=saturation={s.get('sat',1.12)}:contrast=1.05:brightness={s.get('br',0)},format=rgb24",'-frames:v',str(n),'-f','rawvideo','-']
    p=subprocess.Popen(cmd,stdout=subprocess.PIPE); last=None
    for _ in range(n):
        b=p.stdout.read(W*CH*3)
        if len(b)==W*CH*3: last=np.frombuffer(b,np.uint8).reshape(CH,W,3)
        yield last
    p.stdout.close(); p.wait()
T0=np.cumsum([0]+[s['dur'] for s in S['shots']]); print('total',round(float(T0[-1]),2))
if ST:
    for i,s in enumerate(S['shots']):
        want={round((q-T0[i])*FPS):q for q in ST if T0[i]<=q<T0[i+1]}
        if want:
            for k,a in enumerate(frames(s)):
                if k in want: shotframe(i,a,k/FPS).save(f'{OUT}_{want[k]:05.2f}.jpg',quality=88)
    sys.exit()
T=tempfile.mkdtemp(); SR=44100; sr0=None; r=subprocess.run(['ffmpeg','-v','error','-i',S['voice'],'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout; V=np.frombuffer(r,np.float32); A=np.zeros(int(T0[-1]*SR)+1,np.float32)
for i,s in enumerate(S['shots']):
    a=V[int(s['vo'][0]*SR):int(s['vo'][1]*SR)].copy(); k=int(.008*SR); a[:k]*=np.linspace(0,1,k); a[-k:]*=np.linspace(1,0,k); m=np.abs(a); a*=s.get('gain',1)*.12/np.sqrt((a[m>.02]**2).mean())
    o=int((T0[i]+s.get('at',0))*SR); a=a[:len(A)-o]; A[o:o+len(a)]+=a
sf.write(T+'/a.wav',A,SR)
e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',T+'/a.wav','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-af','acompressor=threshold=-18dB:ratio=2.5:attack=5:release=120,loudnorm=I=-14:TP=-1.5:LRA=7','-ar','44100','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',OUT],stdin=subprocess.PIPE)
for i,s in enumerate(S['shots']):
    for k,a in enumerate(frames(s)): e.stdin.write(shotframe(i,a,k/FPS).tobytes())
e.stdin.close(); e.wait()
