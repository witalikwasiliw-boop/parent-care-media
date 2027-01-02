"""16:9 dialogue video from lines.json + script.py. render.py out.mp4 | render.py still t t t"""
import json,sys,os,subprocess
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from concurrent.futures import ProcessPoolExecutor
from script import *
W,H,FPS=1920,1080,30; Y='#FFD21F'; R='#FF4B3E'
AP='/mnt/project-files/goofy-five/pipeline/Anton-Regular.ttf'
F=lambda s:ImageFont.truetype(AP,s)
def emoji(ch,s):
    im=Image.new('RGBA',(136,128)); ImageDraw.Draw(im).text((0,0),ch,font=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109),embedded_color=True); return im.resize((s,int(s*128/136)),Image.LANCZOS)
# clip id: (centre x, centre y, zoom) inside its box; vertical clips sit in a 1040 px panel
VIEW={'10895820':(.33,.5,1.25),'8257296':(.62,.5,1.15),'17536779':(.75,.42,1),'16025652':(.5,.45,1),'12435233':(.5,.5,1.1),'7520032':(.66,.6,1.9),'6733515':(.5,.3,1),'12939732':(.62,.48,1.15),'6000433':(.6,.45,1),'7691960':(.45,.5,1),'19343292':(.5,.6,1),'4106998':(.75,.45,1.1),'6853319':(.45,.35,1),'36606406':(.5,.45,1),'7197982':(.55,.4,1),'991771':(.48,.25,1.15),'39646281':(.5,.5,2.0),'8730546':(.5,.55,1),'12344001':(.5,.62,1),
 '5729477':(.5,.27,1),'5729492':(.5,.45,1),'5730888':(.45,.42,1),'5729485':(.5,.4,1)}
DOC=[('5729492',0),('5729477',0),('5729492',2.6),('5729477',11),('5729492',4.6),('5729477',1.2),('5729492',1.3)]
GAGS=['0 years of experience','Went to Paw-vard','License: he ate it','Specialty: naps','Accepts treats as payment','Afraid of the vacuum','Was a good boy in 2026','Has never seen a human','Washes paws: sometimes','Also fixes squeaky toys','Been to the vet. Cried.','Rated 5 stars by his mom']
L=json.load(open('lines.json'))
import soundfile as sf
TOT=len(sf.read('/tmp/L2/voice.wav')[0])/24000
def shots():
    """One shot per speaker turn. A shot lasts until the next line by someone else starts."""
    S=[];pos={};dk=0;gk=0;bounds=[0]+[l['start']-.04 for l in L[1:]]+[TOT]
    for i,l in enumerate(L):
        a,b=round(bounds[i]*FPS),round(bounds[i+1]*FPS); it=ITEMS[l['item']]; w=l['who']; s=dict(a=a,b=b,line=i,who=w)
        if l['num'] or (w in 'PB' and 'clip' in it):
            s.update(kind='pat',clip=it['clip']); key=it['clip']
            if l['ss'] is not None: pos[key]=l['ss']
            pos.setdefault(key,it['ss']); s['ss']=pos[key]; pos[key]+=(b-a)/FPS
            j=i+1; s['punch']=w in 'PB' and not l['num'] and (j==len(L) or L[j]['item']!=l['item'])
        elif w=='D':
            if "Where's the ball" in l['text']: c=('5729477',5.3)
            else: c=DOC[dk%len(DOC)]; dk+=1
            s.update(kind='doc',clip=c[0],ss=c[1],gag=GAGS[gk%len(GAGS)]); gk+=1
        elif w=='N':
            s.update(kind='nurse',clip='5729485' if 'dog in a coat' in l['text'] else '5730888',ss=3.0 if 'dog in a coat' in l['text'] else 0.5,end=l.get('end'))
            if 'dog in a coat' in l['text']: s['kind']='off'
        elif w=='K': s.update(kind='cameo',clip='7520032',ss=12)
        elif w=='F': s.update(kind='cameo',clip='10895820',ss=27)
        S.append(s)
    # the narrator's number and the first patient line of an item keep one running clip
    return S
S=shots()
PAT1=[l['start'] for l in L if 'perfectly healthy' in l['text']][0]-.1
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
def side(s,vert):
    """Everything static on top of the picture."""
    im=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(im); it=ITEMS[L[s['line']]['item']]
    if s['kind'] in('doc','nurse','off'):
        x=1090; n,c={'doc':('DR. WAFFLES','#2F7BFF'),'nurse':('NURSE BISCUIT',R),'off':('DR. WAFFLES','#2F7BFF')}[s['kind']]
        if L[s['line']]['start']>PAT1 and s['kind']!='nurse': d.text((1085,190),'#1',font=F(240),fill=Y,stroke_width=14,stroke_fill='black',anchor='lm')
        g=s.get('gag') or {'nurse':'The only one working here','off':'Off duty'}[s['kind']]
        if s.get('end'):
            for k,(t,cc) in enumerate([('WHICH PATIENT','white'),('ARE YOU?',Y),('1 - 20',R)]): d.text((1500,250+k*190),t,font=fit(760,t,150),fill=cc,stroke_width=10,stroke_fill='black',anchor='mm')
            return im
        f=fit(740,n,120); d.rounded_rectangle((x,330,x+f.getlength(n)+70,505),26,fill=c); d.text((x+35,417),n,font=f,fill='white',anchor='lm')
        d.text((x+6,570),g,font=fit(760,g,66),fill='#1A1A1A',anchor='lm'); return im
    if s['kind']=='cameo': return im
    lab=it['label']; col={1:Y,2:'#C9D3DE',3:'#FF9440'}.get(it['n'],'white')
    if vert:
        d.text((60,300),f"#{it['n']}",font=F(330),fill=col,stroke_width=16,stroke_fill='black',anchor='lm')
        ls=lab.split(' '); m=min(range(1,len(ls)),key=lambda k:abs(len(' '.join(ls[:k]))-len(' '.join(ls[k:])))) if len(ls)>1 else 1
        for k,t in enumerate([' '.join(ls[:m]),' '.join(ls[m:])]): d.text((62,585+k*150),t,font=fit(690,t or 'A',140),fill='white',stroke_width=10,stroke_fill='black',anchor='lm')
        im.alpha_composite(emoji(it['emoji'],190),(590,200))
    else:
        g=Image.new('L',(1,360)); g.putdata([int(170*(1-k/360)**1.3) for k in range(360)]); b=Image.new('RGBA',(W,360),'black'); b.putalpha(g.resize((W,360))); im.alpha_composite(b); d=ImageDraw.Draw(im)
        t=f"#{it['n']}"; d.text((50,120),t,font=F(190),fill=col,stroke_width=12,stroke_fill='black',anchor='lm'); x=50+F(190).getlength(t)+45
        d.text((x,128),lab,font=F(108),fill='white',stroke_width=9,stroke_fill='black',anchor='lm'); im.alpha_composite(emoji(it['emoji'],120),(int(x+F(108).getlength(lab)+30),68))
    return im
def capimg(t,who):
    c={'D':'#7FC4FF','N':'#FF9C93'}.get(who,Y); im=Image.new('RGBA',(W,190)); ImageDraw.Draw(im).text((W/2,95),t,font=fit(1780,t,100),fill=c,stroke_width=11,stroke_fill='black',anchor='mm'); return im
def render(k,out=None,at=None):
    s=S[k]; l=L[s['line']]; w,h,dur=probe(s['clip']); vert=h>w; cx,cy,z0=VIEW[s['clip']]; nf=s['b']-s['a']
    left=s['kind'] in('doc','nurse','off'); BW,BX=(1040,0 if left else 880) if vert else (W,0)
    sc=max(BW/w,H/h)*z0*(1.0); ow,oh=int(w*sc/2)*2,int(h*sc/2)*2
    bw=BW; x=int(min(max(cx*ow-bw/2,0),ow-bw)); y=int(min(max(cy*oh-H/2,0),oh-H))
    def read(ss,n,rev=False):
        vf=f"fps={FPS},scale={ow}:{oh}:flags=lanczos,crop={bw}:{H}:{x}:{y}"
        return subprocess.Popen(['ffmpeg','-nostdin','-v','error','-ss',f'{ss:.3f}','-i',CLIPS+s['clip']+'.mp4','-vf',vf,'-frames:v',str(n),'-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE)
    ss=s['ss']%max(dur-.3,.1) if s['ss']<dur*1 else s['ss']%(dur-.3)
    SD=side(s,vert); caps=[(a,capimg(t,s['who'])) for a,t in chunks(l['text'],l['dur'])] if not l['num'] else []
    if l['num']: caps=[]
    enc=None
    if out: enc=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','13','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
    p=read(ss,nf); last=None; bg=None; off=l['start']-s['a']/FPS; hist=[]; ri=None
    for i in range(nf):
        b=p.stdout.read(bw*H*3) if ri is None else b''
        if len(b)==bw*H*3:
            fr=Image.frombytes('RGB',(bw,H),b); hist.append(b); hist=hist[-90:]
        else: # source ended: play the last seconds back and forth
            if ri is None: ri=0; hist=hist or [fr.tobytes()]
            n=len(hist); m=ri%(2*n); q=n-1-m if m<n else m-n; fr=Image.frombytes('RGB',(bw,H),hist[q]); ri+=1
        if at is not None and i!=at: continue
        t=i/FPS; z=1+.014*t
        if s.get('punch') : 
            q=t-off-l['dur']*.45
            if q>0: z+=.13*min(1,q/.12)
        if z>1.001:
            a,c=bw/z,H/z; fx=min(max((cx*ow-x)-a/2,0),bw-a); fy=min(max((cy*oh-y)-c/2,0),H-c); fr=fr.resize((bw,H),Image.BILINEAR,box=(fx,fy,fx+a,fy+c))
        if vert:
            if bg is None:
                if left: bg=Image.new('RGB',(W,H),tuple(int(v) for v in (np.asarray(fr)[10:60,-60:-5] if s['kind']=='off' else np.asarray(fr)[10:60,2:40]).reshape(-1,3).mean(0)))
                else:
                    bg=fr.resize((W,int(H*W/bw))).crop((0,300,W,300+H)).filter(ImageFilter.GaussianBlur(40)); bg=Image.blend(bg,Image.new('RGB',(W,H),'#0B0B14'),.45)
            im=bg.copy(); im.paste(fr,(BX,0)); 
            if left: # soft edge so the plain wall runs on
                e=bg.crop((0,0,140,H)); mk=Image.linear_gradient('L').rotate(90).resize((140,H)); im.paste(e,(BW-140,0),mk)
            else: ImageDraw.Draw(im).rectangle((BX-10,0,BX,H),fill='white')
        else: im=fr
        if l['num'] and t<.24: # number drops in
            g=1.5-.5*min(1,t/.2); o=SD.resize((int(W*g),int(H*g)),Image.BILINEAR).crop((0,0,W,H)); im.paste(o,(0,0),o)
        else: im.paste(SD,(0,0),SD)
        cur=None
        for a,c in caps:
            if t>=off+a-.02: cur=(a,c)
        if cur and not s.get('end'):
            im.paste(cur[1],(0,H-205),cur[1])
        if enc: enc.stdin.write(im.tobytes())
        else: p.kill(); return im
    p.stdout.close(); p.wait()
    if enc: enc.stdin.close(); enc.wait()
    return out
if __name__=='__main__':
    if sys.argv[1]=='still':
        ims=[]
        for t in map(float,sys.argv[2:]):
            f=int(t*FPS); k=[i for i,s in enumerate(S) if s['a']<=f<s['b']][0]; ims.append(render(k,at=f-S[k]['a']).resize((640,360)))
        n=len(ims); o=Image.new('RGB',(640*3,360*((n+2)//3)))
        for i,m in enumerate(ims): o.paste(m,(i%3*640,i//3*360))
        o.save('/tmp/L2/still.png')
    else:
        os.makedirs('/tmp/L2/seg',exist_ok=True); fs=[f'/tmp/L2/seg/{k:03d}.mp4' for k in range(len(S))]
        with ProcessPoolExecutor(4) as ex: list(ex.map(render,range(len(S)),fs))
        open('/tmp/L2/seg.txt','w').write(''.join(f"file '{f}'\n" for f in fs))
