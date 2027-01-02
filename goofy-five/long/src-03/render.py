"""16:9 dialogue video from lines.json + script.py. render.py out.mp4 | render.py still t t t"""
import json,sys,os,subprocess
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from concurrent.futures import ProcessPoolExecutor
from script import *
W,H,FPS=1920,1080,30; Y='#FFD21F'; R='#FF4B3E'
AP='/tmp/L3/Anton.ttf'
F=lambda s:ImageFont.truetype(AP,s)
def emoji(ch,s):
    im=Image.new('RGBA',(136,128)); ImageDraw.Draw(im).text((0,0),ch,font=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109),embedded_color=True); return im.resize((s,int(s*128/136)),Image.LANCZOS)
# clip id: (centre x, centre y, zoom) inside its box; vertical clips sit in a 1040 px panel
VIEW={}; VIEW.update(globals().get('VIEWS',{}))
P=os.environ.get('OUTDIR','/tmp/L3/'); L=json.load(open('lines.json'))
import soundfile as sf
TOT=len(sf.read(P+'voice.wav')[0])/24000
def probe(c):
    o=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height:format=duration','-of','json',CLIPS+c+'.mp4'])); q=o['streams'][0]; return q['width'],q['height'],float(o['format']['duration'])
def fit(f,wd,sz): 
    while F(sz).getlength(wd)>f: sz-=4
    return F(sz)
def chunks(t,d):
    import re
    g=[]
    for q in re.findall(r'[^.?!]+(?:[.?!]+(?=\s|$)|[.](?=\S)|$)',re.sub(r'(?<=[.?!]) \.\.\. ?',' ',t).replace('... ','. ').replace('...','')):
        q=q.split()
        if not q: continue
        if len(' '.join(q))>44: m=min(range(1,len(q)),key=lambda k:abs(len(' '.join(q[:k]))-len(' '.join(q[k:])))); g+=[q[:m],q[m:]]
        else: g.append(q)
    n=[len(' '.join(x))+(4 if x[-1][-1] in '.?!' else 1) for x in g]; T=sum(n); o=[];c=0
    for x,k in zip(g,n): o.append((c/T*d,' '.join(x))); c+=k
    return o

def shots():
    """A new shot on every change of speaker (wide for the narrator, closer for the cat) and on every jump."""
    B=[0]+[l['start']-.04 for l in L[1:]]+[TOT]; S=[]; pos={}
    for i,l in enumerate(L):
        it=ITEMS[l['item']]; a,b=round(B[i]*FPS),round(B[i+1]*FPS); c=it['clip']; ss=l['ss']; s=dict(a=a,b=b,line=i,who=l['who'],n=it['n'])
        if ss=='grid': s['kind']='grid'; S.append(s); continue
        if isinstance(ss,str): c,ss=ss.split('@'); ss=float(ss)
        if ss is not None: pos[c]=ss
        pos.setdefault(c,it['ss']); last=(i+1==len(L) or L[i+1]['item']!=l['item'])
        s.update(kind='cat',clip=c,ss=pos[c],hold=it.get('hold'),punch=last and not l['num'],near=l['who']!='S',own=c==it['clip']); pos[c]+=(b-a)/FPS; S.append(s)
    return S
S=shots()
def label(it,vert):
    im=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(im); lab=it['label']; col={1:Y,2:'#C9D3DE',3:'#FF9440'}.get(it['n'],'white')
    if vert:
        d.text((60,300),f"#{it['n']}",font=F(330),fill=col,stroke_width=16,stroke_fill='black',anchor='lm')
        ls=lab.split(' '); m=min(range(1,len(ls)),key=lambda k:abs(len(' '.join(ls[:k]))-len(' '.join(ls[k:])))) if len(ls)>1 else 1
        for k,t in enumerate([' '.join(ls[:m]),' '.join(ls[m:])]):
            if t: d.text((62,585+k*150),t,font=fit(690,t,140),fill='white',stroke_width=10,stroke_fill='black',anchor='lm')
        im.alpha_composite(emoji(it['emoji'],190),(600,200))
    else:
        g=Image.new('L',(1,360)); g.putdata([int(170*(1-k/360)**1.3) for k in range(360)]); b=Image.new('RGBA',(W,360),'black'); b.putalpha(g.resize((W,360))); im.alpha_composite(b); d=ImageDraw.Draw(im)
        t=f"#{it['n']}"; d.text((50,120),t,font=F(190),fill=col,stroke_width=12,stroke_fill='black',anchor='lm'); x=50+F(190).getlength(t)+45
        d.text((x,128),lab,font=F(108),fill='white',stroke_width=9,stroke_fill='black',anchor='lm'); im.alpha_composite(emoji(it['emoji'],120),(int(x+F(108).getlength(lab)+30),68))
    return im
def capimg(t,who):
    c='#9AD4FF' if who=='S' else Y; im=Image.new('RGBA',(W,190)); ImageDraw.Draw(im).text((W/2,95),t,font=fit(1780,t,100),fill=c,stroke_width=11,stroke_fill='black',anchor='mm'); return im
def frame(c,ss,w,h):
    vw,vh,_=probe(c); cx,cy,z=VIEW.get(c,(.5,.45,1)); sc=max(w/vw,h/vh)*z; ow,oh=int(vw*sc),int(vh*sc); x=int(min(max(cx*ow-w/2,0),ow-w)); y=int(min(max(cy*oh-h/2,0),oh-h))
    b=subprocess.check_output(['ffmpeg','-nostdin','-v','error','-ss',str(ss),'-i',CLIPS+c+'.mp4','-vf',f'scale={ow}:{oh},crop={w}:{h}:{x}:{y}','-frames:v','1','-pix_fmt','rgb24','-f','rawvideo','-']); return Image.frombytes('RGB',(w,h),b)
def grid(final):
    im=Image.new('RGB',(W,H),'#101018'); d=ImageDraw.Draw(im); top=170; cw,ch=W//5,(H-top-(0 if final else 200))//4
    d.text((W/2,86),'WHO DO YOU SUSPECT?' if final else 'ONE OF THEM ATE MY SANDWICH',font=F(118),fill=Y,anchor='mm')
    for it in ITEMS:
        k=it['n']-1; x,y=k%5*cw,top+k//5*ch; im.paste(frame(it['clip'],it.get('face',it['ss']+.5),cw-8,ch-8),(x+4,y+4)); d.text((x+18,y+ch-44),f"#{it['n']}",font=F(64),fill='white',stroke_width=6,stroke_fill='black',anchor='lm')
    return im
def render(k,out=None,at=None):
    s=S[k]; l=L[s['line']]; nf=s['b']-s['a']; off=l['start']-s['a']/FPS; enc=None
    caps=[] if l['num'] else [(a,capimg(t,s['who'])) for a,t in chunks(l['text'],l['dur'])]
    if out: enc=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','13','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
    if s['kind']=='grid': fin=k>len(S)//2; G=grid(fin); SD=None; vert=False
    else:
        w,h,dur=probe(s['clip']); vert=h>w; cx,cy,z0=VIEW.get(s['clip'],(.5,.45,1)); bw=1040 if vert else W; BX=880 if vert else 0
        sc=max(bw/w,H/h)*z0; ow,oh=int(w*sc/2+.999)*2,int(h*sc/2+.999)*2; x=int(min(max(cx*ow-bw/2,0),ow-bw)); y=int(min(max(cy*oh-H/2,0),oh-H))
        hold=s['hold']; ss=s['ss']; 
        if hold: ss=min(ss,hold)
        else: ss=ss%max(dur-.3,.1)
        p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-ss',f'{ss:.3f}','-i',CLIPS+s['clip']+'.mp4','-vf',f"fps={FPS},scale={ow}:{oh}:flags=lanczos,crop={bw}:{H}:{x}:{y}",'-frames:v',str(nf),'-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE); SD=label(ITEMS[L[s['line']]['item']],vert) if s['own'] else None
    bg=None; hist=[]; ri=None
    for i in range(nf):
        t=i/FPS
        if s['kind']=='grid': fr=G
        else:
            b=p.stdout.read(bw*H*3) if ri is None else b''
            if hold and ss+t>hold and hist: b=hist[-1]
            if len(b)==bw*H*3: fr=Image.frombytes('RGB',(bw,H),b); hist.append(b); hist=hist[-90:]
            else:
                if ri is None: ri=0
                n=len(hist); m=ri%(2*n); q=n-1-m if m<n else m-n; fr=Image.frombytes('RGB',(bw,H),hist[q]); ri+=1
        if at is not None and i!=at: continue
        if s['kind']!='grid':
            z=1+.012*t+(.10 if s['near'] else 0)
            if s['punch']:
                q=t-off-l['dur']*.45
                if q>0: z+=.13*min(1,q/.12)
            a,c=bw/z,H/z; fx=min(max((cx*ow-x)-a/2,0),bw-a); fy=min(max((cy*oh-y)-c/2,0),H-c); fr=fr.resize((bw,H),Image.BILINEAR,box=(fx,fy,fx+a,fy+c))
        if vert:
            if bg is None: bg=fr.resize((W,int(H*W/bw))).crop((0,300,W,300+H)).filter(ImageFilter.GaussianBlur(40)); bg=Image.blend(bg,Image.new('RGB',(W,H),'#0B0B14'),.45)
            im=bg.copy(); im.paste(fr,(BX,0)); ImageDraw.Draw(im).rectangle((BX-10,0,BX,H),fill='white')
        else: im=fr.copy()
        if SD:
            if l['num'] and t<.24: g=1.5-.5*min(1,t/.2); o=SD.resize((int(W*g),int(H*g)),Image.BILINEAR).crop((0,0,W,H)); im.paste(o,(0,0),o)
            else: im.paste(SD,(0,0),SD)
        cur=None
        for a,c in caps:
            if t>=off+a-.02: cur=c
        if cur and not(s['kind']=='grid' and fin): im.paste(cur,(0,H-205),cur)
        if enc: enc.stdin.write(im.tobytes())
        else:
            if s['kind']!='grid': p.kill()
            return im
    if s['kind']!='grid': p.stdout.close(); p.wait()
    enc.stdin.close(); enc.wait(); return out
if __name__=='__main__':
    if sys.argv[1]=='still': # every line by default
        ks=list(map(int,sys.argv[3:])) or range(len(S)); 
        with ProcessPoolExecutor(4) as ex: ims=[m.resize((480,270)) for m in ex.map(render,ks,[None]*len(ks),[int((S[k]['b']-S[k]['a'])*.7) for k in ks])]
        o=Image.new('RGB',(480*4,270*((len(ims)+3)//4)))
        for i,m in enumerate(ims): o.paste(m,(i%4*480,i//4*270))
        o.save(sys.argv[2])
    else:
        os.makedirs(P+'seg',exist_ok=True); fs=[P+f'seg/{k:03d}.mp4' for k in range(len(S))]
        with ProcessPoolExecutor(4) as ex: list(ex.map(render,range(len(S)),fs))
        open(P+'seg.txt','w').write(''.join(f"file '{f}'\n" for f in fs))
